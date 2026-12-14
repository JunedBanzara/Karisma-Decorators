import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowRight, ChevronDown } from 'lucide-react';
import './HeroSection.css';

export const HeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from('.hero__media-img', {
        scale: 1.08,
        duration: 1.6,
        ease: 'power2.out'
      })
        .from(
          '.hero__eyebrow',
          {
            y: 22,
            opacity: 0,
            duration: 0.85
          },
          '-=1.2'
        )
        .from(
          '.hero__title-line',
          {
            y: 44,
            opacity: 0,
            duration: 0.95,
            stagger: 0.14
          },
          '-=0.95'
        )
        .from(
          '.hero__subtitle',
          {
            y: 24,
            opacity: 0,
            duration: 0.85
          },
          '-=0.65'
        )
        .from(
          '.hero__actions',
          {
            y: 20,
            opacity: 0,
            duration: 0.75
          },
          '-=0.55'
        )
        .from(
          '.hero__scroll-cue',
          {
            y: 14,
            opacity: 0,
            duration: 0.7
          },
          '-=0.4'
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollToTarget = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="home" ref={sectionRef} className="hero">
      <div className="hero__media" aria-hidden="true">
        <img
          src="/images/hero-completed-living.webp"
          alt="Completed luxury residential living room executed by Karisma Decorators"
          className="hero__media-img"
        />
        <div className="hero__scrim-left" />
        <div className="hero__scrim-bottom" />
      </div>

      <div className="container hero__content">
        <div className="hero__copy">
          <p className="hero__eyebrow">KARISMA DECORATORS | EST. 1990</p>

          <h1 className="heading-serif hero__title">
            <span className="hero__title-line">FROM STRUCTURE</span>
            <span className="hero__title-line">TO SIGNATURE.</span>
          </h1>

          <p className="hero__subtitle">
            Transforming spaces through precision, craftsmanship and exceptional
            interior execution.
          </p>

          <div className="hero__actions">
            <button
              type="button"
              className="btn btn--primary-light"
              onClick={() => scrollToTarget('#projects')}
            >
              <span>EXPLORE OUR WORK</span>
              <ArrowRight size={15} />
            </button>

            <button
              type="button"
              className="btn btn--outline-light"
              onClick={() => scrollToTarget('#contact')}
            >
              <span>DISCUSS YOUR PROJECT</span>
            </button>
          </div>
        </div>
      </div>

      <button
        type="button"
        className="hero__scroll-cue"
        onClick={() => scrollToTarget('#transformation')}
        aria-label="Scroll to structure-to-signature transformation"
      >
        <span className="hero__scroll-text">
          SCROLL TO WITNESS THE TRANSFORMATION
        </span>
        <span className="hero__scroll-line">
          <ChevronDown size={16} />
        </span>
      </button>
    </section>
  );
};
