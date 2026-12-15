import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useMotion } from '../../../../app/providers/MotionProvider';
import { cardReveal } from '../../../../hooks/useRevealBatch';
import { SectionLabel } from '../../../../components/common/SectionLabel/SectionLabel';
import { MVV_CARDS } from '../../data/aboutData';
import './MissionVision.css';

export function MissionVision() {
  const sectionRef = useRef(null);
  const { motion } = useMotion();

  useEffect(() => {
    const el = sectionRef.current;
    if (!motion || !el) return undefined;

    const ctx = gsap.context(() => {
      cardReveal('.tanvox-about-mission-vision-mvv-card', el);
    }, sectionRef);

    return () => ctx.revert();
  }, [motion]);

  return (
    <section ref={sectionRef} className="tanvox-about-mission-vision-mvv-section tanvox-about-mission-vision-section-sm">
      <div className="tanvox-about-mission-vision-container">
        <SectionLabel label="What drives us" />
        <div className="tanvox-about-mission-vision-mvv">
          {MVV_CARDS.map((card) => (
            <article
              key={card.k}
              className={`tanvox-about-mission-vision-mvv-card${card.featured ? ' tanvox-about-mission-vision-featured' : ''}`}
            >
              <span className="tanvox-about-mission-vision-k">{card.k}</span>
              <p>{card.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
