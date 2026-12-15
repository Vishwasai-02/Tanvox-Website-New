import { useRef } from 'react';
import { Section } from '../../../../components/shared/PageKit/PageKit';
import { useIndustriesReveal } from '../../hooks/useIndustriesReveal';
import { CROSS_INDUSTRY } from '../../data/industriesData';
import './CrossIndustryCapabilities.css';

function CapabilityGlyph({ title }) {
  switch (title) {
    case 'AI and automation':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 3l1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6z" />
          <path d="M18 15l.8 2.2L21 18l-2.2.8L18 21l-.8-2.2L15 18l2.2-.8z" />
        </svg>
      );
    case 'Cloud and DevOps':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M7 18a4.5 4.5 0 0 1-.6-9A6 6 0 0 1 18 9.5a4 4 0 0 1-.5 8.5z" />
          <path d="M12 11v5M10 14l2 2 2-2" />
        </svg>
      );
    case 'Security and compliance':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 3l7 3v6c0 4.5-3 8-7 9-4-1-7-4.5-7-9V6z" />
          <path d="M9 12l2 2 4-4" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="8" />
          <path d="M12 4v16M4 12h16" />
        </svg>
      );
  }
}

export function CrossIndustryCapabilities() {
  const sectionRef = useRef(null);
  useIndustriesReveal(
    sectionRef,
    '.tanvox-industries-cap-card',
    '.tanvox-industries-cap-index, .tanvox-industries-cap-icon, h3, p, .tanvox-industries-cap-rule'
  );

  return (
    <div ref={sectionRef} className="tanvox-industries-cross-industry-capabilities">
      <Section eyebrow="Across every industry" title="Capabilities that travel with us">
        <div className="tanvox-industries-cap-grid">
          {CROSS_INDUSTRY.map((capability, index) => (
            <article key={capability.title} className="tanvox-pg-card tanvox-industries-cap-card">
              <div className="tanvox-industries-cap-top">
                <span className="tanvox-industries-cap-index">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="tanvox-industries-cap-icon">
                  <CapabilityGlyph title={capability.title} />
                </span>
              </div>
              <h3>{capability.title}</h3>
              <p>{capability.text}</p>
              <span className="tanvox-industries-cap-rule" aria-hidden="true" />
            </article>
          ))}
        </div>
      </Section>
    </div>
  );
}
