import { useRef } from 'react';
import { Section } from '../../../../components/shared/PageKit/PageKit';
import { useSectionReveal } from '../../../../hooks/useSectionReveal';
import { SITE_META } from '../../../../data/siteData';
import './ContactMap.css';

export function ContactMap() {
  const sectionRef = useRef(null);
  useSectionReveal(sectionRef);

  return (
    <div ref={sectionRef} className="tanvox-contact-contact-map">
      <Section tone="alt" eyebrow="Find us" title="Madhapur, Hyderabad">
        <iframe className="tanvox-pg-map" title="Tanvox Technologies office location" src={SITE_META.mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        <div className="tanvox-pg-actions">
          <a className="tanvox-pg-card-link" href={SITE_META.mapLink} target="_blank" rel="noopener noreferrer">
            Get directions ↗
          </a>
        </div>
      </Section>
    </div>
  );
}
