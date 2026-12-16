import { useRef } from 'react';
import { CtaBand } from '../../../../components/shared/PageKit/PageKit';
import { useSectionReveal } from '../../../../hooks/useSectionReveal';
import './IndustriesCta.css';

export function IndustriesCta() {
  const sectionRef = useRef(null);
  useSectionReveal(sectionRef);

  return (
    <div ref={sectionRef} className="tanvox-industries-industries-cta">
      <CtaBand
        title="Tell us about your sector"
        primary={{ label: 'Start Project', to: '/get-a-quote' }}
       
      />
    </div>
  );
}
