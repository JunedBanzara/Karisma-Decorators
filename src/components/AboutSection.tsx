import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArchitecturalPlate } from './ArchitecturalPlate';
import './AboutSection.css';

gsap.registerPlugin(ScrollTrigger);

export const AboutSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.about__reveal', {
        y: 36,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="about">
      <div className="container about__grid">
        <div className="about__left">
          <span className="eyebrow about__reveal">ABOUT KARISMA DECORATORS</span>

          <h2 className="heading-serif about__heading about__reveal">
            EXPERIENCE THAT SHAPES SPACES.
          </h2>

          <div className="about__year-block about__reveal">
            <span className="about__year-label">REGISTERED &amp; ESTABLISHED</span>
            <div className="about__year-display">SINCE 1990</div>
          </div>

          <div className="about__copy about__reveal">
            <p>
              Karisma Decorators is an established interior execution firm with a
              legacy dating back to 1990.
            </p>
            <p>
              Built on experience, craftsmanship and a commitment to quality, the
              firm focuses on transforming spaces through professional interior
              execution.
            </p>
            <p>
              From residential interiors to commercial spaces, every project is
              approached with attention to detail, material quality and execution
              standards.
            </p>
          </div>

          <div className="about__statement about__reveal">
            <span className="about__statement-line">
              Crafted with experience. Executed with precision.
            </span>
          </div>
        </div>

        <div className="about__right about__reveal">
          <div className="about__visual-frame">
            <ArchitecturalPlate
              variant="about"
              code="ARCHIVE STUDY · EST. 1990"
              label="From Empty Structure to Finished Interior"
              sublabel="Residential & Commercial Interior Execution"
            />
          </div>
          <p className="about__caption">
            Architectural Execution Dossier — Replaceable with firm studio or
            craftsmanship photography.
          </p>
        </div>
      </div>
    </section>
  );
};
