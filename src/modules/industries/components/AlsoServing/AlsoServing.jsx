import { useRef } from 'react';
import { Section } from '../../../../components/shared/PageKit/PageKit';
import { useIndustriesReveal } from '../../hooks/useIndustriesReveal';
import { ALSO_SERVING } from '../../data/industriesData';
import './AlsoServing.css';

function SectorGlyph({ sector }) {
  switch (sector) {
    case 'Manufacturing':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3 20V10l5 3V9l5 3V7l5 3v10z" />
          <path d="M7 20v-3M12 20v-3M17 20v-3" />
        </svg>
      );
    case 'Logistics and transportation':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3 6h11v10H3zM14 10h4l3 3v3h-7z" />
          <circle cx="7" cy="18" r="2" />
          <circle cx="17" cy="18" r="2" />
        </svg>
      );
    case 'Government and public sector':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3 9l9-5 9 5" />
          <path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18" />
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

export function AlsoServing() {
  const sectionRef = useRef(null);
  useIndustriesReveal(
    sectionRef,
    '.tanvox-industries-also-serving-card',
    '.tanvox-industries-also-serving-index, .tanvox-industries-also-serving-icon, h3, .tanvox-industries-also-serving-rule'
  );

  return (
    <div ref={sectionRef} className="tanvox-industries-also-serving">
      <Section tone="alt" eyebrow="Also serving" title="More sectors">
        <div className="tanvox-industries-also-serving-grid">
          {ALSO_SERVING.map((sector, index) => (
            <article key={sector} className="tanvox-pg-card tanvox-industries-also-serving-card">
              <div className="tanvox-industries-also-serving-top">
                <span className="tanvox-industries-also-serving-index">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="tanvox-industries-also-serving-icon">
                  <SectorGlyph sector={sector} />
                </span>
              </div>
              <h3>{sector}</h3>
              <span className="tanvox-industries-also-serving-rule" aria-hidden="true" />
            </article>
          ))}
        </div>
      </Section>
    </div>
  );
}
