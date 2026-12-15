import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useMotion } from '../../../../app/providers/MotionProvider';
import { SectionLabel } from '../../../../components/common/SectionLabel/SectionLabel';
import { Marquee } from '../../../../components/shared/MarqueeBand/Marquee';
import { TECH_STACK_ROW_1, TECH_STACK_ROW_2 } from '../../data/homeData';
import './TechStack.css';

export function TechStack() {
  const sectionRef = useRef(null);
  const { motion } = useMotion();

  useEffect(() => {
    const el = sectionRef.current;
    if (!motion || !el) return undefined;

    const ctx = gsap.context(() => {
      gsap.from(el.querySelectorAll('.tanvox-shared-marquee-band-marquee'), {
        opacity: 0,
        y: 30,
        duration: 1.2,
        stagger: 0.12,
        scrollTrigger: { trigger: el, start: 'top 85%', once: true },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [motion]);

  return (
    <section ref={sectionRef} className="tanvox-home-tech-stack-stack tanvox-home-tech-stack-section-sm" aria-label="Technologies">
      <div className="tanvox-home-tech-stack-container">
        <SectionLabel label="Technologies we trust" center />
      </div>

      <Marquee className="tanvox-home-tech-stack-chips" speed={0.6}>
        {TECH_STACK_ROW_1.map((tech) => (
          <span key={tech} className="tanvox-home-tech-stack-chip">
            {tech}
          </span>
        ))}
      </Marquee>

      <Marquee className="tanvox-home-tech-stack-chips" speed={-0.6}>
        {TECH_STACK_ROW_2.map((tech) => (
          <span key={tech} className="tanvox-home-tech-stack-chip">
            {tech}
          </span>
        ))}
      </Marquee>
    </section>
  );
}
