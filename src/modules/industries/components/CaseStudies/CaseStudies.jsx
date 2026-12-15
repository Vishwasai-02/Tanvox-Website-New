import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useMotion } from '../../../../app/providers/MotionProvider';
import { CASE_STUDIES } from '../../data/CaseStudies';
import './CaseStudies.css';

gsap.registerPlugin(ScrollTrigger);

function CaseStudyIcon({ name }) {
  const paths = {
    grid: (
      <>
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
      </>
    ),
    pulse: <path d="M3 12h4l3-8 4 16 3-8h4" />,
    assistant: (
      <>
        <path d="M5 8.5a7 7 0 0 1 14 0v7a3 3 0 0 1-3 3h-2" />
        <path d="M5 11H4a2 2 0 0 0 0 4h1zm14 0h1a2 2 0 0 1 0 4h-1zM10 19h4" />
      </>
    ),
    cloud: <path d="M7.5 18h9a4.5 4.5 0 0 0 .4-9A6 6 0 0 0 5.2 8a5 5 0 0 0 2.3 10z" />,
    code: <path d="m8 5-6 7 6 7m8-14 6 7-6 7m-2-16-4 18" />,
  };

  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

export function CaseStudies() {
  const sectionRef = useRef(null);
  const dialogRef = useRef(null);
  const [selectedStudy, setSelectedStudy] = useState(null);
  const { motion, lenisRef } = useMotion();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedStudy && !dialog.open) {
      dialog.showModal();
    } else if (!selectedStudy && dialog.open) {
      dialog.close();
    }
  }, [selectedStudy]);

  useEffect(() => {
    if (!selectedStudy) return undefined;

    const lenis = lenisRef.current;
    lenis?.stop();
    return () => lenis?.start();
  }, [selectedStudy, lenisRef]);

  useEffect(() => {
    if (!selectedStudy || !motion) return undefined;

    const body = dialogRef.current?.querySelector('.tanvox-industries-case-study-dialog-body');
    if (!body) return undefined;

    const content = [...body.children];
    const context = gsap.context(() => {
      gsap.fromTo(
        content,
        { autoAlpha: 0, y: 24 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.65,
          delay: 0.12,
          stagger: 0.09,
          ease: 'power3.out',
          onComplete: () => gsap.set(content, { clearProps: 'transform,opacity,visibility' }),
        }
      );
    }, dialogRef);

    return () => context.revert();
  }, [selectedStudy, motion]);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!motion || !section) return undefined;

    const cards = section.querySelectorAll('.tanvox-industries-case-study-card');
    const isTwoColumnLayout = window.matchMedia('(min-width: 801px)').matches;
    const context = gsap.context(() => {
      cards.forEach((card, index) => {
        const fromX = isTwoColumnLayout && index % 2 === 1 ? 72 : -72;

        gsap.fromTo(
          card,
          { autoAlpha: 0, x: fromX },
          {
            autoAlpha: 1,
            x: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 88%',
              once: true,
            },
            onComplete: () => gsap.set(card, { clearProps: 'transform,opacity,visibility' }),
          }
        );
      });
    }, sectionRef);

    return () => context.revert();
  }, [motion]);

  return (
    <section
      ref={sectionRef}
      className="tanvox-industries-case-studies"
      id="case-studies"
      aria-labelledby="tanvox-industries-case-studies-title"
    >
      <div className="tanvox-industries-case-studies-container">
        <header className="tanvox-industries-case-studies-header">
          <h2 id="tanvox-industries-case-studies-title">Our Case Studies</h2>
          <p>Deep-dive implementation stories across industries — from concept to measurable impact.</p>
        </header>

        <div className="tanvox-industries-case-studies-list">
          {CASE_STUDIES.map((study, index) => (
            <article
              key={study.slug}
              className={`tanvox-industries-case-study-card${index % 2 ? ' tanvox-industries-case-study-reversed' : ''}`}
              role="button"
              tabIndex={0}
              aria-haspopup="dialog"
              aria-label={`View ${study.title} case study`}
              onClick={() => setSelectedStudy(study)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  setSelectedStudy(study);
                }
              }}
            >
              <div className="tanvox-industries-case-study-image">
                <img src={study.image} alt={study.imageAlt} loading="lazy" />
                <span className="tanvox-industries-case-study-category">{study.category}</span>
              </div>

              <div className="tanvox-industries-case-study-content">
                <div className="tanvox-industries-case-study-top">
                  <span className="tanvox-industries-case-study-icon">
                    <CaseStudyIcon name={study.icon} />
                  </span>
                  <ul className="tanvox-industries-case-study-metrics" aria-label="Project results">
                    {study.metrics.map((metric) => (
                      <li key={metric}>
                        <span aria-hidden="true">🎯</span> {metric}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="tanvox-industries-case-study-copy">
                  <h3>{study.title}</h3>
                  <p className="tanvox-industries-case-study-subtitle">{study.subtitle}</p>
                  <p className="tanvox-industries-case-study-description">{study.description}</p>
                </div>

                <ul className="tanvox-industries-case-study-technologies" aria-label="Technology stack">
                  {study.technologies.map((technology) => (
                    <li key={technology}>{technology}</li>
                  ))}
                </ul>

                <span className="tanvox-industries-case-study-link">
                  View Case Study <span aria-hidden="true">→</span>
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className="tanvox-industries-case-study-dialog"
        aria-labelledby={selectedStudy ? `case-study-dialog-title-${selectedStudy.slug}` : undefined}
        onCancel={() => setSelectedStudy(null)}
        onClose={() => setSelectedStudy(null)}
        onClick={(event) => {
          if (event.target === dialogRef.current) setSelectedStudy(null);
        }}
      >
        {selectedStudy && (
          <div className="tanvox-industries-case-study-dialog-content">
            <button
              type="button"
              className="tanvox-industries-case-study-dialog-close"
              aria-label="Close case study"
              autoFocus
              onClick={() => setSelectedStudy(null)}
            >
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="m6 6 12 12M18 6 6 18" />
              </svg>
            </button>

            <div className="tanvox-industries-case-study-dialog-image">
              <img src={selectedStudy.image} alt={selectedStudy.imageAlt} />
              <span>{selectedStudy.category}</span>
            </div>

            <div className="tanvox-industries-case-study-dialog-body" data-lenis-prevent>
              <p className="tanvox-industries-case-study-dialog-eyebrow">{selectedStudy.subtitle}</p>
              <h2 id={`case-study-dialog-title-${selectedStudy.slug}`}>{selectedStudy.title}</h2>
              <p className="tanvox-industries-case-study-dialog-description">{selectedStudy.description}</p>

              <section className="tanvox-industries-case-study-dialog-results">
                <h3>Project results</h3>
                <ul className="tanvox-industries-case-study-metrics">
                  {selectedStudy.metrics.map((metric) => (
                    <li key={metric}>{metric}</li>
                  ))}
                </ul>
                <p>{selectedStudy.outcome}</p>
              </section>

              <div className="tanvox-industries-case-study-dialog-details">
                <section>
                  <h3>Challenge</h3>
                  <p>{selectedStudy.challenge}</p>
                </section>
                <section>
                  <h3>Approach</h3>
                  <p>{selectedStudy.approach}</p>
                </section>
              </div>

              <section className="tanvox-industries-case-study-dialog-capabilities">
                <h3>Key capabilities</h3>
                <ul>
                  {selectedStudy.capabilities.map((capability) => (
                    <li key={capability}>{capability}</li>
                  ))}
                </ul>
              </section>

              <section className="tanvox-industries-case-study-dialog-workflow">
                <h3>Typical workflow</h3>
                <ol>
                  {selectedStudy.workflow.map((step, index) => (
                    <li key={step}>
                      <span>{String(index + 1).padStart(2, '0')}</span>
                      {step}
                    </li>
                  ))}
                </ol>
              </section>

              <section className="tanvox-industries-case-study-dialog-stack">
                <h3>Technology stack</h3>
                <ul className="tanvox-industries-case-study-technologies">
                  {selectedStudy.technologies.map((technology) => (
                    <li key={technology}>{technology}</li>
                  ))}
                </ul>
              </section>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
