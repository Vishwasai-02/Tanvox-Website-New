import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useMotion } from '../../../../app/providers/MotionProvider';
import { SectionLabel } from '../../../../components/common/SectionLabel/SectionLabel';
import { ALLINDUSTRIES } from '../../data/industriesData';
import { IndustryMockupUI } from './IndustryMockupUI';
import './AllIndustries.css';

export function AllIndustries() {
  const sectionRef = useRef(null);
  const rowRefs = useRef([]);
  const screenRefs = useRef([]);
  const activeIdxRef = useRef(-1);

  const [activeIdx, setActiveIdx] = useState(0);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 961px)').matches : true
  );

  const { motion } = useMotion();

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 961px)');
    const onChange = (e) => setIsDesktop(e.matches);
    setIsDesktop(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const activateIndustry = useCallback(
    (i, instant = false) => {
      if (i === activeIdxRef.current) return;
      const prev = activeIdxRef.current;
      activeIdxRef.current = i;
      setActiveIdx(i);

      const screens = screenRefs.current;
      if (motion && !instant) {
        if (prev > -1 && screens[prev]) {
          const prevEl = screens[prev];
          gsap.to(prevEl, {
            opacity: 0,
            y: -24,
            scale: 0.98,
            duration: 0.45,
            ease: 'power3.in',
            onComplete: () => prevEl.classList.remove('tanvox-home-industries-on'),
          });
        }
        const s = screens[i];
        if (s) {
          s.classList.add('tanvox-home-industries-on');
          gsap.fromTo(
            s,
            { opacity: 0, y: 30, scale: 0.98 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.8,
              delay: prev > -1 ? 0.2 : 0,
              ease: 'expo.out',
              overwrite: true,
            }
          );
          gsap.fromTo(
            s.querySelectorAll('.tanvox-home-industries-ui-top, .tanvox-home-industries-ui-card, .tanvox-home-industries-ui-ccard'),
            { y: 18, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.7,
              stagger: 0.06,
              delay: 0.3,
              ease: 'expo.out',
              overwrite: true,
            }
          );
          gsap.fromTo(
            s.querySelectorAll('.tanvox-home-industries-ui-bar i'),
            { scaleX: 0 },
            { scaleX: 1, duration: 1.1, stagger: 0.08, delay: 0.45, ease: 'expo.out' }
          );
        }
      } else {
        screens.forEach((sc, k) => {
          if (!sc) return;
          sc.classList.toggle('tanvox-home-industries-on', k === i);
          sc.style.opacity = '';
        });
      }
    },
    [motion]
  );

  // Initialize first screen immediately and bind ScrollTrigger
  useEffect(() => {
    activateIndustry(0, true);
  }, [activateIndustry]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!motion || !section) return undefined;

    const ctx = gsap.context(() => {
      // The heading and SectionLabel ship with a CSS-hidden reveal state, but
      // this component owns its own GSAP scope instead of the page-level
      // useRevealBatch hook. Animate them here so they never stay at opacity 0.
      const head = section.querySelector('.tanvox-home-industries-ind-head');
      const headReveals = head
        ? head.querySelectorAll('.tanvox-home-industries-reveal, .tanvox-common-section-label-reveal')
        : [];
      if (head && headReveals.length) {
        gsap.fromTo(
          headReveals,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 1.1,
            stagger: 0.08,
            ease: 'power3.out',
            overwrite: true,
            scrollTrigger: { trigger: head, start: 'top 88%', once: true },
            onComplete: () => gsap.set(headReveals, { clearProps: 'transform' }),
          }
        );
      }

      gsap.from(section.querySelectorAll('.tanvox-home-industries-ind-row'), {
        y: 50,
        opacity: 0,
        duration: 1.1,
        stagger: 0.07,
        scrollTrigger: {
          trigger: section.querySelector('.tanvox-home-industries-ind-list'),
          start: 'top 85%',
          once: true,
        },
      });

      const mm = gsap.matchMedia();
      mm.add('(min-width: 961px)', () => {
        rowRefs.current.forEach((row, i) => {
          if (!row) return;
          ScrollTrigger.create({
            trigger: row,
            start: 'top 55%',
            end: 'bottom 55%',
            onToggle: (self) => {
              if (self.isActive) activateIndustry(i);
            },
          });
        });
      });

      mm.add('(max-width: 960px)', () => {
        section.querySelectorAll('.tanvox-home-industries-ind-row .tanvox-home-industries-ind-ui').forEach((ui) => {
          gsap.from(ui.querySelectorAll('.tanvox-home-industries-ui-card, .tanvox-home-industries-ui-ccard'), {
            y: 24,
            opacity: 0,
            duration: 0.9,
            stagger: 0.06,
            scrollTrigger: { trigger: ui, start: 'top 88%', once: true },
          });
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [motion, activateIndustry]);

  const currentIndustry = ALLINDUSTRIES[activeIdx] || ALLINDUSTRIES[0];

  return (
    <section ref={sectionRef} className="tanvox-home-industries-industries tanvox-home-industries-section tanvox-home-industries-ind-enhanced" id="industries">
      <div className="tanvox-home-industries-container">
        <div className="tanvox-home-industries-ind-head">
          <SectionLabel  label="Industries" />
          <h2 className="tanvox-home-industries-h2 tanvox-home-industries-reveal">
            Built for the sectors <em className="tanvox-home-industries-serif">where trust matters.</em>
          </h2>
        </div>

        <div className="tanvox-home-industries-ind-wrap">
          <ul className="tanvox-home-industries-ind-list">
            {ALLINDUSTRIES.map((ind, i) => {
              const isActive = i === activeIdx && isDesktop;
              return (
                <li
                  key={ind.slug}
                  ref={(el) => {
                    rowRefs.current[i] = el;
                  }}
                  className={`tanvox-home-industries-ind-row${isActive ? ' tanvox-home-industries-is-active' : ''}`}
                  data-color={ind.color}
                  data-slug={ind.slug}
                  style={{ '--rc': ind.color }}
                  tabIndex={0}
                  onMouseEnter={() => activateIndustry(i)}
                  onFocus={() => activateIndustry(i)}
                  onClick={() => activateIndustry(i)}
                >
                  <span className="tanvox-home-industries-ind-num">{ind.num}</span>
                  <div className="tanvox-home-industries-ind-text">
                    <span className="tanvox-home-industries-ind-name">{ind.name}</span>
                    <span className="tanvox-home-industries-ind-desc">{ind.desc}</span>
                  </div>
                  <span className="tanvox-home-industries-ind-arrow" aria-hidden="true">
                    ↗
                  </span>
                  <div className="tanvox-home-industries-ind-ui" aria-label={ind.ariaLabel}>
                    <IndustryMockupUI slug={ind.slug} />
                  </div>
                </li>
              );
            })}
          </ul>

          <div
            className="tanvox-home-industries-ind-stage"
            aria-hidden="true"
            style={{ '--c': currentIndustry.color }}
          >
            <div className="tanvox-home-industries-ind-device">
              <div className="tanvox-home-industries-dev-bar">
                <i />
                <i />
                <i />
                <span className="tanvox-home-industries-dev-url">
                  tanvox.app/<b>{currentIndustry.slug}</b>
                </span>
              </div>
              <div className="tanvox-home-industries-dev-screens">
                {ALLINDUSTRIES.map((ind, i) => (
                  <div
                    key={ind.slug}
                    ref={(el) => {
                      screenRefs.current[i] = el;
                    }}
                    className={`tanvox-home-industries-dev-screen${i === 0 ? ' tanvox-home-industries-on' : ''}`}
                  >
                    <IndustryMockupUI slug={ind.slug} />
                  </div>
                ))}
              </div>
            </div>
            <p className="tanvox-home-industries-dev-caption">
              Sample interface · <span>{currentIndustry.name}</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
