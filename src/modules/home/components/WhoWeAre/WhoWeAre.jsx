import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useMotion } from '../../../../app/providers/MotionProvider';
import { cardReveal } from '../../../../hooks/useRevealBatch';
import { Button } from '../../../../components/common/Button/Button';
import { SectionLabel } from '../../../../components/common/SectionLabel/SectionLabel';
import { StatsBand } from '../../../../components/shared/StatsBand/StatsBand';
import { HOME_STATS, PILLARS } from '../../data/homeData';
import './WhoWeAre.css';

function PillarIcon({ id }) {
  if (id === 'people') {
    return (
      <svg viewBox="0 0 24 24">
        <circle cx="9" cy="8" r="3.2" />
        <path d="M3.5 19c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5" />
        <circle cx="17" cy="9" r="2.4" />
        <path d="M15.8 14.2c2.3.1 4.1 1.7 4.7 4.8" />
      </svg>
    );
  }
  if (id === 'technology') {
    return (
      <svg viewBox="0 0 24 24">
        <rect x="5" y="5" width="14" height="14" rx="3" />
        <path d="M9.5 9.5h5v5h-5zM9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24">
      <path d="M12 3l7 3v6c0 4.5-3 8-7 9-4-1-7-4.5-7-9V6z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  );
}

export function WhoWeAre() {
  const sectionRef = useRef(null);
  const { motion } = useMotion();

  useEffect(() => {
    const el = sectionRef.current;
    if (!motion || !el) return undefined;

    const ctx = gsap.context(() => {
      const lines = el.querySelectorAll('.tanvox-home-who-we-are-pillar-line');
      if (lines.length) gsap.set(lines, { scaleX: 0 });
      cardReveal('.tanvox-home-who-we-are-pillar', el, (batch) => {
        gsap.to(
          batch.map((p) => p.querySelector('.tanvox-home-who-we-are-pillar-line')),
          { scaleX: 1, duration: 1.4, stagger: 0.09, delay: 0.25, ease: 'power3.inOut' }
        );
        gsap.from(
          batch.map((p) => p.querySelector('.tanvox-home-who-we-are-pillar-icon')),
          { scale: 0.6, opacity: 0, duration: 0.9, stagger: 0.09, delay: 0.15, ease: 'back.out(1.6)' }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [motion]);

  return (
    <section ref={sectionRef} className="tanvox-home-who-we-are-who tanvox-home-who-we-are-section" id="about">
      <div className="tanvox-home-who-we-are-container">
        <div className="tanvox-home-who-we-are-who-top">
          <div className="tanvox-home-who-we-are-who-intro">
            <SectionLabel  label="Who we are" /> 
            <h2 className="tanvox-home-who-we-are-h2 S-home-who-we-are-reveal">
              A technology partner built on <em className="tanvox-home-who-we-are-serif">people, craft and security.</em>
            </h2>
          </div>
          <div className="tanvox-home-who-we-are-who-copy">
            <p className="tanvox-home-who-we-are-lead tanvox-home-who-we-are-reveal">
              Tanvox Technologies is a software and security company. We design, build and protect
              web platforms, mobile apps, AI systems and business software for teams that can&apos;t
              afford downtime or data leaks.
            </p>
            <p className="tanvox-home-who-we-are-reveal">
              Our senior engineers use AI-accelerated workflows to move fast, and every release goes
              through code review, testing and security checks before it reaches your users.
            </p>
            <Button to="/about" variant="ghost" arrow className="tanvox-home-who-we-are-reveal">
              More about us
            </Button>
          </div>
        </div>

        <div className="tanvox-home-who-we-are-pillars">
          {PILLARS.map((pillar) => (
            <article key={pillar.id} className="tanvox-home-who-we-are-pillar">
              <span className="tanvox-home-who-we-are-pillar-line" aria-hidden="true" />
              <div className="tanvox-home-who-we-are-pillar-icon">
                <PillarIcon id={pillar.id} />
              </div>
              <span className="tanvox-home-who-we-are-pillar-tag">{pillar.tag}</span>
              <h3>{pillar.title}</h3>
              <p>{pillar.description}</p>
            </article>
          ))}
        </div>

        <StatsBand items={HOME_STATS} />
      </div>
    </section>
  );
}
