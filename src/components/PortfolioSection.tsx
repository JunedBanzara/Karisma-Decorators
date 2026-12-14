import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, X } from 'lucide-react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
  PortfolioProject,
  ProjectCategory
} from '../data/siteContent';
import { ArchitecturalPlate } from './ArchitecturalPlate';
import './PortfolioSection.css';

gsap.registerPlugin(ScrollTrigger);

export const PortfolioSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] =
    useState<PortfolioProject | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return PORTFOLIO_PROJECTS;
    return PORTFOLIO_PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.portfolio__reveal', {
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

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject]);

  return (
    <section id="projects" ref={sectionRef} className="portfolio">
      <div className="container">
        <div className="portfolio__header">
          <div>
            <span className="eyebrow portfolio__reveal">PROJECT PORTFOLIO</span>
            <h2 className="heading-serif portfolio__heading portfolio__reveal">
              SPACES WE&apos;VE BROUGHT TO LIFE.
            </h2>
          </div>

          <div className="portfolio__notice portfolio__reveal">
            <span className="portfolio__notice-badge">PORTFOLIO ARCHIVE</span>
            <p className="portfolio__notice-text">
              Project slots below use clearly identified temporary architectural
              placeholders and are structured to receive verified Karisma
              Decorators site photography.
            </p>
          </div>
        </div>

        <div
          className="portfolio__filters portfolio__reveal"
          role="tablist"
          aria-label="Project categories"
        >
          {PORTFOLIO_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={activeCategory === category}
              className={`portfolio__filter-btn ${
                activeCategory === category ? 'is-active' : ''
              }`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="portfolio__grid">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className={`portfolio__item portfolio__item--${project.layoutSpan}`}
            >
              <button
                type="button"
                className="portfolio__card-trigger"
                onClick={() => setSelectedProject(project)}
                aria-label={`Open project details for ${project.title}`}
              >
                <div
                  className="portfolio__visual"
                  style={{ aspectRatio: project.aspectRatio }}
                >
                  <ArchitecturalPlate
                    variant="portfolio"
                    code={project.placeholderCode}
                    sublabel={`${project.category} · Execution Dossier`}
                    isPlaceholder
                  />
                  <span className="portfolio__hover-pill">
                    <span>VIEW PROJECT DOSSIER</span>
                    <ArrowUpRight size={14} />
                  </span>
                </div>

                <div className="portfolio__caption">
                  <div className="portfolio__caption-meta">
                    <span className="portfolio__category">{project.category}</span>
                    <span className="portfolio__code">{project.placeholderCode}</span>
                  </div>
                  <h3 className="heading-serif portfolio__title">
                    {project.title}
                  </h3>
                  <p className="portfolio__location">{project.locationLabel}</p>
                </div>
              </button>
            </article>
          ))}
        </div>
      </div>

      {/* Detailed Project Gallery Modal */}
      {selectedProject && (
        <div
          className="project-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="project-modal__panel"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="project-modal__close"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project dossier"
            >
              <X size={20} />
            </button>

            <div className="project-modal__grid">
              <div className="project-modal__gallery">
                <div className="project-modal__main-shot">
                  <ArchitecturalPlate
                    variant="portfolio"
                    code={`${selectedProject.placeholderCode} — PRIMARY VIEW`}
                    sublabel="Replace with completed wide-angle project photograph"
                    isPlaceholder
                  />
                </div>
                <div className="project-modal__sub-shots">
                  <div className="project-modal__sub-shot">
                    <ArchitecturalPlate
                      variant="carpentry"
                      code="DETAIL VIEW 01"
                      sublabel="Joinery & Finish Photograph Slot"
                      isPlaceholder
                    />
                  </div>
                  <div className="project-modal__sub-shot">
                    <ArchitecturalPlate
                      variant="ceiling"
                      code="DETAIL VIEW 02"
                      sublabel="Lighting & Surface Photograph Slot"
                      isPlaceholder
                    />
                  </div>
                </div>
              </div>

              <div className="project-modal__details">
                <span className="eyebrow">{selectedProject.category}</span>
                <h3
                  id="project-modal-title"
                  className="heading-serif project-modal__title"
                >
                  {selectedProject.title}
                </h3>
                <p className="project-modal__location">
                  {selectedProject.locationLabel}
                </p>

                <div className="project-modal__section">
                  <h4>Execution Scope</h4>
                  <p>{selectedProject.scopeSummary}</p>
                </div>

                <div className="project-modal__section">
                  <h4>Key Works Executed</h4>
                  <ul>
                    {selectedProject.executionHighlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="project-modal__section">
                  <h4>Material &amp; Finish Direction</h4>
                  <p>{selectedProject.materialsNote}</p>
                </div>

                <div className="project-modal__cta">
                  <a
                    href="#contact"
                    className="btn btn--primary-dark"
                    onClick={(e) => {
                      e.preventDefault();
                      setSelectedProject(null);
                      const target = document.querySelector('#contact');
                      target?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    DISCUSS A SIMILAR PROJECT
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
