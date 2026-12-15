import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Section } from '../../../../components/shared/PageKit/PageKit';
import { useMotion } from '../../../../app/providers/MotionProvider';
import { useSectionReveal } from '../../../../hooks/useSectionReveal';
import { PARTNER_TYPES, PARTNER_TYPE_DETAILS } from '../../data/collaborationsData';
import './PartnershipTypes.css';

// One image per partnership type, using the files in public/assets/Collabration.
// Keys must match PARTNER_TYPES exactly. A type without an entry gets a placeholder.
const PARTNER_IMAGES = {
  'Government organizations': '/assets/Collabration/Government.jpg',
  'Enterprise solution providers': '/assets/Collabration/Enterprise%20solution.jpg',
  'Cybersecurity firms': '/assets/Collabration/Cybersecurity.jpg',
  'AI and data analytics companies': '/assets/Collabration/AI%20and%20data%20analytics.jpg',
};

export function PartnershipTypes() {
  const sectionRef = useRef(null);
  const { motion } = useMotion();

  // Heading and cards fade up in a staggered sequence (shared project reveal)
  useSectionReveal(sectionRef);

  // Image wipe: each card's image opens from top to bottom as its card reveals.
  // Same technique as the home services grid, and it follows the same reduced-motion rule.
  useLayoutEffect(() => {
    const el = sectionRef.current;
    if (!motion || !el) return undefined;

    const ctx = gsap.context(() => {
      const medias = [...el.querySelectorAll('.tanvox-collaborations-type-media')];
      if (!medias.length) return;

      gsap.set(medias, { clipPath: 'inset(0% 0% 100% 0%)' });

      ScrollTrigger.batch(medias, {
        start: 'top 90%',
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.2,
            stagger: 0.09,
            delay: 0.15,
            ease: 'power4.inOut',
          }),
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [motion]);

  return (
    <div ref={sectionRef} className="tanvox-collaborations-partnership-types">
      <Section
        eyebrow="Who we partner with"
        title="Partnership types"
        lead="Organizations we build and grow with, and the ways we work together."
      >
        <div className="tanvox-pg-grid tanvox-pg-grid-4">
          {PARTNER_TYPES.map((type, index) => {
            const image = PARTNER_IMAGES[type];

            return (
              <article key={type} className="tanvox-pg-card tanvox-collaborations-type-card">
                <div
                  className={`tanvox-collaborations-type-media${image ? '' : ' is-placeholder'}`}
                >
                  {image && (
                    <img src={image} alt="" decoding="async" />
                  )}
                  <span className="tanvox-collaborations-type-num">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                <div className="tanvox-collaborations-type-body">
                  <h3>{type}</h3>
                  <p>{PARTNER_TYPE_DETAILS[type]}</p>

                  <a className="tanvox-collaborations-type-link" href="#partner-form">
                    Start a conversation
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </Section>
    </div>
  );
}

export default PartnershipTypes;