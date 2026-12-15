import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useMotion } from '../../../../app/providers/MotionProvider';
import { SectionLabel } from '../../../../components/common/SectionLabel/SectionLabel';
import { PROCESS_STEPS } from '../../data/homeData';
import './Process.css';

gsap.registerPlugin(ScrollTrigger);

function ProcessVisual({ type }) {
  switch (type) {
    case 'discover':
      return (
        <div className="tanvox-home-process-p-visual tanvox-home-process-v-discover">
          <span />
          <span />
          <span />
        </div>
      );
    case 'plan':
      return (
        <div className="tanvox-home-process-p-visual tanvox-home-process-v-plan">
          <span />
          <span />
          <span />
          <span />
        </div>
      );
    case 'design':
      return (
        <div className="tanvox-home-process-p-visual tanvox-home-process-v-design">
          <span />
          <span />
        </div>
      );
    case 'build':
      return (
        <div className="tanvox-home-process-p-visual tanvox-home-process-v-build">
          <code>git push origin main</code>
          <code className="tanvox-home-process-ok">✓ 248 tests passed</code>
        </div>
      );
    case 'secure':
      return (
        <div className="tanvox-home-process-p-visual tanvox-home-process-v-secure">
          <span />
        </div>
      );
    default:
      return (
        <div className="tanvox-home-process-p-visual tanvox-home-process-v-launch">
          <span />
        </div>
      );
  }
}

export function Process() {
  const sectionRef = useRef(null);
  const { motion } = useMotion();

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || !motion) return undefined;

    const ctx = gsap.context(() => {
      // Heading and lead text
      const reveals = el.querySelectorAll('.tanvox-home-process-reveal');
      if (reveals.length) {
        gsap.from(reveals, {
          opacity: 0,
          y: 40,
          duration: 1,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 75%', once: true },
        });
      }

      // Stacked cards
      const pCards = [...el.querySelectorAll('.tanvox-home-process-p-card')];
      pCards.forEach((card, i) => {
        gsap.set(card, { '--dim': 0 });

        gsap.from(card, {
          y: 100,
          duration: 1.2,
          scrollTrigger: { trigger: card, start: 'top 95%', once: true },
        });

        const next = pCards[i + 1];
        if (!next) return;

        gsap.to(card, {
          scale: 0.9 + i * 0.012,
          '--dim': 0.12,
          ease: 'none',
          scrollTrigger: {
            trigger: next,
            start: 'top bottom',
            end: () => `top ${parseFloat(getComputedStyle(next).top) || 110}px`,
            scrub: true,
            invalidateOnRefresh: true,
          },
        });
      });

      // Progress meter
      const meterBar = el.querySelector('.tanvox-home-process-process-meter i');
      const cardsWrap = el.querySelector('.tanvox-home-process-process-cards');
      if (meterBar && cardsWrap) {
        gsap.to(meterBar, {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: cardsWrap,
            start: 'top 60%',
            end: 'bottom 80%',
            scrub: true,
          },
        });
      }

      // Recalculate trigger positions after navigating between pages.
      requestAnimationFrame(() => ScrollTrigger.refresh());
    }, sectionRef);

    return () => ctx.revert();
  }, [motion]);

  return (
    <section
      ref={sectionRef}
      className="tanvox-home-process-process tanvox-home-process-section tanvox-home-process-light"
      id="process"
    >
      <div className="tanvox-home-process-container tanvox-home-process-process-grid">
        <div className="tanvox-home-process-process-side">
          <SectionLabel label="How we work" />
          <h2 className="tanvox-home-process-h2 tanvox-home-process-reveal">
            A clear path from <em className="tanvox-home-process-serif">idea</em> to impact.
          </h2>
          <p className="tanvox-home-process-process-lead tanvox-home-process-reveal">
            Six focused stages. Weekly demos. No black boxes — you see progress every step of the
            way.
          </p>
          <div className="tanvox-home-process-process-meter" aria-hidden="true">
            <i />
          </div>
        </div>

        <div className="tanvox-home-process-process-cards">
          {PROCESS_STEPS.map((step, i) => (
            <article key={step.num} className="tanvox-home-process-p-card" style={{ '--i': i }}>
              <div className="tanvox-home-process-p-card-head">
                <span className="tanvox-home-process-p-num">{step.num}</span>
                <span className="tanvox-home-process-p-time">{step.time}</span>
              </div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
              <ProcessVisual type={step.visual} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}