import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useMotion } from '../../../../app/providers/MotionProvider';
import { cardReveal } from '../../../../hooks/useRevealBatch';
import { SectionLabel } from '../../../../components/common/SectionLabel/SectionLabel';
import { CORE_VALUES } from '../../data/aboutData';
import './CoreValues.css';

function ValueIcon({ id }) {
  switch (id) {
    case 'people':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="9" cy="8" r="3.2" />
          <path d="M3.5 19c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5" />
          <circle cx="17" cy="9" r="2.4" />
          <path d="M15.8 14.2c2.3.1 4.1 1.7 4.7 4.8" />
        </svg>
      );
    case 'security':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 3l7 3v6c0 4.5-3 8-7 9-4-1-7-4.5-7-9V6z" />
          <path d="M9 12l2 2 4-4" />
        </svg>
      );
    case 'transparency':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="3" />
          <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" />
        </svg>
      );
    case 'craft':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 20l4-1L19 8l-3-3L5 16z" />
          <path d="M14 7l3 3" />
        </svg>
      );
    case 'learning':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 3v3M12 18v3M3 12h3M18 12h3" />
          <rect x="7" y="7" width="10" height="10" rx="2" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M7 12l3 3 7-7" />
          <path d="M21 12a9 9 0 1 1-6.2-8.6" />
        </svg>
      );
  }
}

export function CoreValues() {
  const sectionRef = useRef(null);
  const { motion } = useMotion();

  useEffect(() => {
    const el = sectionRef.current;
    if (!motion || !el) return undefined;

    const ctx = gsap.context(() => {
      cardReveal('.tanvox-about-core-values-value', el);
    }, sectionRef);

    return () => ctx.revert();
  }, [motion]);

  return (
    <section ref={sectionRef} className="tanvox-about-core-values-values tanvox-about-core-values-section tanvox-about-core-values-light">
      <div className="tanvox-about-core-values-container">
        <div className="tanvox-about-core-values-values-head">
          <SectionLabel label="Our values" />
          <h2 className="tanvox-about-core-values-h2 tanvox-about-core-values-reveal">
            Six principles behind <em className="tanvox-about-core-values-serif">every project.</em>
          </h2>
        </div>

        <div className="tanvox-about-core-values-values-grid">
          {CORE_VALUES.map((val) => (
            <article key={val.id} className="tanvox-about-core-values-value">
              <ValueIcon id={val.id} />
              <h3>{val.title}</h3>
              <p>{val.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
