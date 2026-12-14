import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { WHY_HIGHLIGHTS } from '../data/siteContent';
import { ArchitecturalPlate } from './ArchitecturalPlate';
import './WhySection.css';

gsap.registerPlugin(ScrollTrigger);

export const WhySection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.why__reveal', {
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
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="why-karisma" ref={sectionRef} className="why">
      <div className="container">
        <div className="why__top">
          <div>
            <span className="eyebrow why__reveal">WHY KARISMA DECORATORS</span>
            <h2 className="heading-serif why__heading why__reveal">
              BUILT ON EXPERIENCE. DEFINED BY EXECUTION.
            </h2>
          </div>

          <div className="why__top-visual why__reveal">
            <ArchitecturalPlate
              variant="why"
              code="STANDARD OF WORK"
              label="Material & Finishing Discipline"
              sublabel="Residential & Commercial Execution Since 1990"
            />
          </div>
        </div>

        <div className="why__grid">
          {WHY_HIGHLIGHTS.map((item) => (
            <article key={item.number} className="why-item why__reveal">
              <div className="why-item__head">
                <span className="why-item__num">{item.number}</span>
                <span className="why-item__line" aria-hidden="true" />
              </div>
              <h3 className="heading-serif why-item__title">{item.title}</h3>
              <p className="why-item__desc">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
