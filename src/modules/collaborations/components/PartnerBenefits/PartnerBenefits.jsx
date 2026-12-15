import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Section } from '../../../../components/shared/PageKit/PageKit';
import { useMotion } from '../../../../app/providers/MotionProvider';
import { useSectionReveal } from '../../../../hooks/useSectionReveal';
import { PARTNER_GETS } from '../../data/collaborationsData';
import './PartnerBenefits.css';

// How long each benefit stays on the card before it moves to the next
const CYCLE_MS = 3200;

// One image per benefit, keyed by the exact title in PARTNER_GETS.
// A benefit without an entry gets a placeholder.
const BENEFIT_IMAGES = {
  'Sales enablement': '/assets/img/crm.jpg',
  'Product documentation': '/assets/img/web.jpg',
  'Technical training': '/assets/Career/Continuous%20learning.jpg',
  'Solution architecture support': '/assets/img/cloud.jpg',
  'Marketing support': '/assets/img/data.jpg',
  'Business development': '/assets/Collabration/Enterprise.jpg',
  'Joint webinars': '/assets/Career/A%20collaborative%20culture.jpg',
};

const pad = (n) => String(n).padStart(2, '0');

// One card that shows the selected benefit.
// Everything inside is keyed by index, so changing benefit replays the content animation.
function BenefitCard({ index, item }) {
  const image = BENEFIT_IMAGES[item.title];

  return (
    <div className="tvx-card-stage" aria-hidden="true">
      <div className="tvx-card">
        <div className={`tvx-card-media${image ? '' : ' is-placeholder'}`}>
          {image && <img key={`img-${index}`} src={image} alt="" decoding="async" />}

          <svg key={`zig-${index}`} className="tvx-card-zig" viewBox="0 0 150 70">
            <defs>
             
            </defs>
            <path pathLength="100" d="M2 62 L40 28 L70 50 L146 8" />
          </svg>
        </div>

        <span key={`title-${index}`} className="tvx-card-title">
          {item.title}
        </span>

        <p key={`desc-${index}`} className="tvx-card-desc">
          {item.text}
        </p>
      </div>
    </div>
  );
}

export function PartnerBenefits() {
  const sectionRef = useRef(null);
  const { motion } = useMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  // Header reveal comes from the shared project reveal (.tanvox-pg-head)
  useSectionReveal(sectionRef);

  // Step through the benefits. Pauses while the reader is on the content, and never runs with reduced motion.
  useEffect(() => {
    if (!motion || paused) return undefined;
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % PARTNER_GETS.length);
    }, CYCLE_MS);
    return () => clearInterval(id);
  }, [motion, paused]);

  useLayoutEffect(() => {
    const el = sectionRef.current;
    if (!motion || !el) return undefined;

    const ctx = gsap.context(() => {
      // 1. Card: rises and fades in when it enters view
      const stage = el.querySelector('.tvx-card-stage');
      if (stage) {
        gsap.set(stage, { opacity: 0, y: 48 });
        ScrollTrigger.create({
          trigger: stage,
          start: 'top 85%',
          once: true,
          onEnter: () =>
            gsap.to(stage, {
              opacity: 1,
              y: 0,
              duration: 1,
              ease: 'power3.out',
              clearProps: 'transform',
            }),
        });
      }

      // 2. Benefit rows: each slides in from the left as it enters view
      const items = [...el.querySelectorAll('.tvx-benefit-item')];
      if (items.length) {
        gsap.set(items, { opacity: 0, x: -24 });
        ScrollTrigger.batch(items, {
          start: 'top 88%',
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              opacity: 1,
              x: 0,
              duration: 0.9,
              stagger: 0.08,
              ease: 'power3.out',
              clearProps: 'transform',
            }),
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [motion]);

  return (
    <div ref={sectionRef} className="tanvox-collaborations-partner-benefits">
      <Section tone="alt">
        <div
          className="tvx-benefits-layout"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <div className="tvx-benefits-content">
            <div className="tanvox-pg-head">
              <span className="tanvox-pg-eyebrow">What partners can expect</span>
              <h2 className="tanvox-pg-h2">What partners get</h2>
            </div>

            <ol className="tvx-benefit-list">
              {PARTNER_GETS.map((item, i) => (
                <li key={item.title} className="tvx-benefit-item">
                  <button
                    type="button"
                    className={`tvx-benefit-btn${i === index ? ' is-active' : ''}`}
                    aria-pressed={i === index}
                    onClick={() => setIndex(i)}
                  >
                    <span className="tvx-benefit-num">{pad(i + 1)}</span>
                    <span className="tvx-benefit-copy">
                      <span className="tvx-benefit-title">{item.title}</span>
                      
                    </span>
                  </button>
                </li>
              ))}
            </ol>
          </div>

          <div className="tvx-benefits-visual">
            <BenefitCard index={index} item={PARTNER_GETS[index]} />
          </div>
        </div>
      </Section>
    </div>
  );
}

export default PartnerBenefits;