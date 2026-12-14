import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROCESS_STAGES } from '../data/siteContent';
import './ProcessSection.css';

gsap.registerPlugin(ScrollTrigger);

export const ProcessSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.process__header-reveal', {
        y: 34,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true
        }
      });

      gsap.utils.toArray<HTMLElement>('.process-stage').forEach((stage) => {
        gsap.from(stage, {
          y: 36,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: stage,
            start: 'top 84%',
            once: true
          }
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="process" ref={sectionRef} className="process">
      <div className="container">
        <div className="process__layout">
          <div className="process__sticky">
            <span className="eyebrow eyebrow--light process__header-reveal">
              OUR EXECUTION PROCESS
            </span>
            <h2 className="heading-serif process__heading process__header-reveal">
              FROM PLANNING TO PERFECTION.
            </h2>
            <p className="process__intro process__header-reveal">
              Every interior execution follows a disciplined six-stage sequence—keeping
              civil foundations, concealed services, bespoke woodwork, and final
              finishes aligned from day one to handover.
            </p>
            <div className="process__rule process__header-reveal" aria-hidden="true" />
            <p className="process__footnote process__header-reveal">
              Crafted with experience. Executed with precision.
            </p>
          </div>

          <ol className="process__timeline">
            {PROCESS_STAGES.map((stage) => (
              <li key={stage.number} className="process-stage">
                <div className="process-stage__marker" aria-hidden="true">
                  <span className="process-stage__dot" />
                </div>
                <div className="process-stage__number">{stage.number}</div>
                <div className="process-stage__body">
                  <span className="process-stage__phase">{stage.phaseNote}</span>
                  <h3 className="heading-serif process-stage__title">
                    {stage.number} — {stage.title}
                  </h3>
                  <p className="process-stage__desc">{stage.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};
