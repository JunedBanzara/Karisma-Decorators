import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SERVICES } from '../data/siteContent';
import { ArchitecturalPlate } from './ArchitecturalPlate';
import './ServicesSection.css';

gsap.registerPlugin(ScrollTrigger);

export const ServicesSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.services__header-reveal', {
        y: 32,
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

      gsap.utils.toArray<HTMLElement>('.service-row').forEach((row) => {
        gsap.from(row, {
          y: 40,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: row,
            start: 'top 84%',
            once: true
          }
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="services" ref={sectionRef} className="services">
      <div className="container">
        <div className="services__header">
          <div>
            <span className="eyebrow services__header-reveal">
              CORE EXECUTION DISCIPLINES
            </span>
            <h2 className="heading-serif services__heading services__header-reveal">
              EXECUTION BEYOND EXPECTATIONS.
            </h2>
          </div>
          <p className="services__intro services__header-reveal">
            Six specialized execution disciplines coordinated under one roof—from
            structural civil readiness to bespoke joinery and architectural
            finishing.
          </p>
        </div>

        <div className="services__list">
          {SERVICES.map((service, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <article
                key={service.number}
                className={`service-row ${isReversed ? 'service-row--reversed' : ''}`}
              >
                <div className="service-row__visual">
                  <div className="service-row__plate-wrap">
                    <ArchitecturalPlate
                      variant={service.visualTheme}
                      code={`DISCIPLINE ${service.number}`}
                      label={service.materialTag}
                      sublabel="Karisma Decorators Execution"
                    />
                  </div>
                </div>

                <div className="service-row__content">
                  <div className="service-row__index">{service.number}</div>
                  <h3 className="heading-serif service-row__title">
                    {service.title}
                  </h3>
                  <p className="service-row__description">
                    {service.description}
                  </p>

                  <div className="service-row__scope">
                    <span className="service-row__scope-label">
                      Key Execution Scope
                    </span>
                    <ul className="service-row__deliverables">
                      {service.deliverables.map((item) => (
                        <li key={item} className="service-row__deliverable">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
