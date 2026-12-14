import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  TRANSFORMATION_OVERLAYS,
  TRANSFORMATION_STAGES
} from '../data/siteContent';
import './ScrollTransformation.css';

gsap.registerPlugin(ScrollTrigger);

const TOTAL_FRAMES = 180;
const CANVAS_WIDTH = 1920;
const CANVAS_HEIGHT = 1080;

function getFramePath(index: number): string {
  const num = String(index + 1).padStart(3, '0');
  return `/frames/frame-${num}.webp`;
}

export const ScrollTransformation: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const imagesRef = useRef<(HTMLImageElement | null)[]>(
    new Array(TOTAL_FRAMES).fill(null)
  );
  const statusRef = useRef<('idle' | 'loading' | 'loaded' | 'error')[]>(
    new Array(TOTAL_FRAMES).fill('idle')
  );

  const targetFrameRef = useRef(0);
  const renderedFrameRef = useRef(-1);
  const rafIdRef = useRef<number | null>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const [initialReady, setInitialReady] = useState(false);
  const [loadedCount, setLoadedCount] = useState(0);
  const [currentFrame, setCurrentFrame] = useState(0);
  const [activeOverlayId, setActiveOverlayId] = useState<string>('opening');

  // Find nearest successfully loaded frame so scrubbing never flashes blank
  const findNearestLoadedFrame = (desired: number): number => {
    if (statusRef.current[desired] === 'loaded' && imagesRef.current[desired]) {
      return desired;
    }
    for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
      const prev = desired - offset;
      if (prev >= 0 && statusRef.current[prev] === 'loaded' && imagesRef.current[prev]) {
        return prev;
      }
      const next = desired + offset;
      if (
        next < TOTAL_FRAMES &&
        statusRef.current[next] === 'loaded' &&
        imagesRef.current[next]
      ) {
        return next;
      }
    }
    return -1;
  };

  const drawFrame = (frameIndex: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const validIndex = findNearestLoadedFrame(frameIndex);
    if (validIndex === -1) return;

    const img = imagesRef.current[validIndex];
    if (!img || !img.complete || img.naturalWidth === 0) return;

    ctx.drawImage(img, 0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    renderedFrameRef.current = frameIndex;
  };

  // Progressive frame loader: priority frames first, then batched background load
  useEffect(() => {
    let cancelled = false;

    const loadSingleFrame = (index: number): Promise<void> => {
      if (
        statusRef.current[index] === 'loaded' ||
        statusRef.current[index] === 'loading'
      ) {
        return Promise.resolve();
      }
      statusRef.current[index] = 'loading';

      return new Promise((resolve) => {
        const img = new Image();
        img.decoding = 'async';

        const finishSuccess = () => {
          if (cancelled) return;
          imagesRef.current[index] = img;
          statusRef.current[index] = 'loaded';
          setLoadedCount((c) => c + 1);

          if (index === 0) {
            setInitialReady(true);
            drawFrame(targetFrameRef.current);
          } else if (Math.abs(index - targetFrameRef.current) <= 2) {
            drawFrame(targetFrameRef.current);
          }
          resolve();
        };

        img.onload = () => {
          if (typeof img.decode === 'function') {
            img.decode().then(finishSuccess).catch(finishSuccess);
          } else {
            finishSuccess();
          }
        };

        img.onerror = () => {
          if (cancelled) return;
          statusRef.current[index] = 'error';
          resolve();
        };

        img.src = getFramePath(index);
      });
    };

    const runProgressiveLoad = async () => {
      // Priority 1: Opening frames (0..14), final frame (179), and every 10th keyframe
      const prioritySet = new Set<number>();
      for (let i = 0; i <= 14; i++) prioritySet.add(i);
      for (let i = 0; i < TOTAL_FRAMES; i += 10) prioritySet.add(i);
      prioritySet.add(TOTAL_FRAMES - 1);

      const priorityIndices = Array.from(prioritySet);
      await Promise.all(priorityIndices.map((idx) => loadSingleFrame(idx)));

      if (cancelled) return;
      setInitialReady(true);
      drawFrame(targetFrameRef.current);

      // Priority 2: Load remaining frames in batches of 8 to avoid network contention
      const remaining: number[] = [];
      for (let i = 0; i < TOTAL_FRAMES; i++) {
        if (!prioritySet.has(i)) remaining.push(i);
      }

      const BATCH_SIZE = 8;
      for (let i = 0; i < remaining.length; i += BATCH_SIZE) {
        if (cancelled) return;
        const batch = remaining.slice(i, i + BATCH_SIZE);
        await Promise.all(batch.map((idx) => loadSingleFrame(idx)));
      }
    };

    runProgressiveLoad();

    return () => {
      cancelled = true;
    };
  }, []);

  // GSAP ScrollTrigger + rAF Canvas Renderer
  useEffect(() => {
    const section = sectionRef.current;
    const pinEl = pinRef.current;
    if (!section || !pinEl) return;

    const renderLoop = () => {
      if (renderedFrameRef.current !== targetFrameRef.current) {
        drawFrame(targetFrameRef.current);
      }
      rafIdRef.current = requestAnimationFrame(renderLoop);
    };

    rafIdRef.current = requestAnimationFrame(renderLoop);

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: '+=3800',
        pin: pinEl,
        scrub: 0.35,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const p = Math.min(1, Math.max(0, self.progress));
          if (progressBarRef.current) {
            progressBarRef.current.style.width = `${Math.max(1, p * 100)}%`;
          }

          const frameIdx = Math.min(
            TOTAL_FRAMES - 1,
            Math.max(0, Math.round(p * (TOTAL_FRAMES - 1)))
          );
          if (frameIdx !== targetFrameRef.current) {
            targetFrameRef.current = frameIdx;
            setCurrentFrame(frameIdx);
          }

          const matchedOverlay = TRANSFORMATION_OVERLAYS.find(
            (o) => p >= o.startProgress && p <= o.endProgress
          );
          setActiveOverlayId(matchedOverlay ? matchedOverlay.id : '');
        }
      });
    }, sectionRef);

    return () => {
      ctx.revert();
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, []);

  const activeStage = useMemo(() => {
    return (
      TRANSFORMATION_STAGES.find(
        (s) => currentFrame >= s.startFrame && currentFrame <= s.endFrame
      ) || TRANSFORMATION_STAGES[0]
    );
  }, [currentFrame]);

  const activeOverlay = useMemo(() => {
    return TRANSFORMATION_OVERLAYS.find((o) => o.id === activeOverlayId);
  }, [activeOverlayId]);

  const loadPercent = Math.round((loadedCount / TOTAL_FRAMES) * 100);

  return (
    <section
      id="transformation"
      ref={sectionRef}
      className="transformation"
      aria-label="Structure to Signature Interior Transformation"
    >
      <div ref={pinRef} className="transformation__pin">
        <div className="transformation__stage">
          <canvas
            ref={canvasRef}
            width={CANVAS_WIDTH}
            height={CANVAS_HEIGHT}
            className="transformation__canvas"
            aria-label="Scroll-controlled renovation transformation from unfinished concrete structure to luxury living room"
          />

          {/* Subtle non-obstructive corner & edge vignettes for legible typography */}
          <div className="transformation__vignette" aria-hidden="true" />

          {/* Initial Loading Indicator */}
          {!initialReady && (
            <div className="transformation__loader" role="status" aria-live="polite">
              <div className="transformation__loader-box">
                <span className="transformation__loader-eyebrow">
                  KARISMA DECORATORS — EST. 1990
                </span>
                <p className="transformation__loader-title">
                  Preparing Architectural Sequence
                </p>
                <div className="transformation__loader-bar">
                  <div
                    className="transformation__loader-fill"
                    style={{ width: `${Math.max(8, loadPercent)}%` }}
                  />
                </div>
                <span className="transformation__loader-meta">
                  Loading frames ({loadedCount} / {TOTAL_FRAMES})
                </span>
              </div>
            </div>
          )}

          {/* Top-Left / Brand Reveal Narrative Overlay */}
          <div className="transformation__hud">
            <div className="container transformation__hud-inner">
              {activeOverlay && !activeOverlay.isBrandReveal && (
                <div
                  key={activeOverlay.id}
                  className="transformation__callout"
                >
                  {activeOverlay.eyebrow && (
                    <span className="transformation__callout-eyebrow">
                      {activeOverlay.eyebrow}
                    </span>
                  )}
                  <h2 className="heading-serif transformation__callout-title">
                    {activeOverlay.title}
                  </h2>
                </div>
              )}

              {activeOverlay && activeOverlay.isBrandReveal && (
                <div
                  key={activeOverlay.id}
                  className="transformation__brand-reveal"
                >
                  <span className="transformation__callout-eyebrow">
                    {activeOverlay.eyebrow}
                  </span>
                  <h2 className="heading-serif transformation__brand-title">
                    {activeOverlay.title}
                  </h2>
                  {activeOverlay.subtitle && (
                    <span className="transformation__brand-since">
                      {activeOverlay.subtitle}
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Bottom Architectural Stage Rail */}
          <div className="transformation__rail">
            <div className="container transformation__rail-inner">
              <div className="transformation__rail-top">
                <div className="transformation__rail-status">
                  <span className="transformation__stage-index">
                    PHASE 0{activeStage.id} / 0{TRANSFORMATION_STAGES.length}
                  </span>
                  <span className="transformation__stage-name">
                    {activeStage.label}
                  </span>
                </div>

                <div className="transformation__rail-meta">
                  {loadedCount < TOTAL_FRAMES && (
                    <span className="transformation__preload-pill">
                      Buffering {loadPercent}%
                    </span>
                  )}
                  <span className="transformation__frame-counter">
                    FRAME {String(currentFrame + 1).padStart(3, '0')} /{' '}
                    {TOTAL_FRAMES}
                  </span>
                </div>
              </div>

              <div className="transformation__progress-track" aria-hidden="true">
                <div
                  ref={progressBarRef}
                  className="transformation__progress-fill"
                  style={{ width: '1%' }}
                />
              </div>

              <div className="transformation__stages-list" aria-hidden="true">
                {TRANSFORMATION_STAGES.map((stage) => {
                  const isActive = stage.id === activeStage.id;
                  const isDone = currentFrame > stage.endFrame;
                  return (
                    <div
                      key={stage.id}
                      className={`transformation__stage-pill ${
                        isActive ? 'is-active' : ''
                      } ${isDone ? 'is-done' : ''}`}
                    >
                      <span className="transformation__stage-dot" />
                      <span className="transformation__stage-text">
                        {stage.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
