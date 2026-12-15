import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { countUpElement, formatCount, useMotion } from '../../../../app/providers/MotionProvider';
import { SectionLabel } from '../../../../components/common/SectionLabel/SectionLabel';
import { TERMINAL_LINES } from '../../data/homeData';
import './WhyTanvox.css';

const BAR_HEIGHTS = [22, 30, 28, 44, 52, 61, 74, 92];
const PRICING_MODES = ['Fixed', 'Dedicated', 'Hybrid'];

export function WhyTanvox() {
  const sectionRef = useRef(null);
  const pillRef = useRef(null);
  const terminalRef = useRef(null);
  const supportCountRef = useRef(null);

  const [priceIdx, setPriceIdx] = useState(0);
  const { motion, reduce } = useMotion();

  // Pricing pill cycler
  useEffect(() => {
    const pill = pillRef.current;
    if (!pill) return undefined;

    const updateIndicator = (idx) => {
      const items = [...pill.querySelectorAll('span')];
      if (!items[idx]) return;
      pill.style.setProperty('--pl', `${items[idx].offsetLeft}px`);
      pill.style.setProperty('--pw', `${items[idx].offsetWidth}px`);
    };

    updateIndicator(priceIdx);
    const onResize = () => updateIndicator(priceIdx);
    window.addEventListener('resize', onResize);

    if (reduce) {
      return () => window.removeEventListener('resize', onResize);
    }

    const interval = setInterval(() => {
      setPriceIdx((prev) => (prev + 1) % PRICING_MODES.length);
    }, 2200);

    return () => {
      clearInterval(interval);
      window.removeEventListener('resize', onResize);
    };
  }, [priceIdx, reduce]);

  // Terminal typing loop
  useEffect(() => {
    const box = terminalRef.current;
    if (!box) return undefined;

    if (reduce) {
      box.innerHTML = TERMINAL_LINES.map(([t, c]) => `<div class="${c}">${t}</div>`).join('');
      return undefined;
    }

    let running = false;
    let disposed = false;
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

    async function run() {
      if (running || disposed) return;
      running = true;
      while (running && !disposed) {
        box.innerHTML = '';
        for (const [text, cls] of TERMINAL_LINES) {
          if (!running || disposed) break;
          const div = document.createElement('div');
          div.className = cls;
          box.appendChild(div);
          const isCmd = text.startsWith('$');
          for (let k = 0; k < text.length; k++) {
            if (!running || disposed) break;
            div.textContent = text.slice(0, k + 1);
            await sleep(isCmd ? 38 : 12);
          }
          await sleep(isCmd ? 420 : 260);
        }
        await sleep(2600);
      }
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          run();
        } else {
          running = false;
        }
      },
      { threshold: 0.2 }
    );
    io.observe(box);

    return () => {
      disposed = true;
      running = false;
      io.disconnect();
    };
  }, [reduce]);

  // GSAP batch card reveal, bars animation, and 24/7 counter
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;

    if (!motion) {
      if (supportCountRef.current) {
        supportCountRef.current.textContent = formatCount(
          supportCountRef.current,
          parseFloat(supportCountRef.current.dataset.count || '24')
        );
      }
      return undefined;
    }

    const ctx = gsap.context(() => {
      ScrollTrigger.batch(el.querySelectorAll('.tanvox-home-why-tanvox-b-card'), {
        start: 'top 90%',
        once: true,
        onEnter: (batch) =>
          gsap.fromTo(
            batch,
            { y: 70, opacity: 0, scale: 0.96 },
            { y: 0, opacity: 1, scale: 1, duration: 1.2, stagger: 0.1 }
          ),
      });

      gsap.to(el.querySelectorAll('.tanvox-home-why-tanvox-bars i'), {
        height: (i) => `${BAR_HEIGHTS[i]}%`,
        duration: 1.6,
        stagger: 0.07,
        scrollTrigger: {
          trigger: el.querySelector('.tanvox-home-why-tanvox-b-scale'),
          start: 'top 85%',
          once: true,
        },
      });

      if (supportCountRef.current) {
        ScrollTrigger.create({
          trigger: supportCountRef.current,
          start: 'top 90%',
          once: true,
          onEnter: () => countUpElement(supportCountRef.current),
        });
      }
    }, sectionRef);

    const supportEl = supportCountRef.current;
    return () => {
      ctx.revert();
      if (supportEl) supportEl._counted = false;
    };
  }, [motion]);

  const handleCardPointerMove = (e) => {
    const card = e.currentTarget;
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - r.left}px`);
    card.style.setProperty('--my', `${e.clientY - r.top}px`);
  };

  return (
    <section ref={sectionRef} className="tanvox-home-why-tanvox-why tanvox-home-why-tanvox-section" id="why">
      <div className="tanvox-home-why-tanvox-container">
        <div className="tanvox-home-why-tanvox-why-head">
          <SectionLabel label="Why Tanvox" />
          <h2 className="tanvox-home-why-tanvox-h2 tanvox-home-why-tanvox-reveal">
            Engineering you can <em className="tanvox-home-why-tanvox-serif">depend on.</em>
          </h2>
        </div>

        <div className="tanvox-home-why-tanvox-bento">
          <article className="tanvox-home-why-tanvox-b-card tanvox-home-why-tanvox-b-security" onPointerMove={handleCardPointerMove}>
            <div className="tanvox-home-why-tanvox-b-copy">
              <h3>Security by default</h3>
              <p>
                Threat modelling, secure coding standards and continuous scanning come standard on
                every engagement.
              </p>
            </div>
            <div className="tanvox-home-why-tanvox-shield-viz" aria-hidden="true">
              <div className="tanvox-home-why-tanvox-ring tanvox-home-why-tanvox-r1" />
              <div className="tanvox-home-why-tanvox-ring tanvox-home-why-tanvox-r2" />
              <div className="tanvox-home-why-tanvox-ring tanvox-home-why-tanvox-r3" />
              <svg viewBox="0 0 24 24">
                <path d="M12 3l7 3v6c0 4.5-3 8-7 9-4-1-7-4.5-7-9V6z" />
                <path d="M9 12l2 2 4-4" />
              </svg>
              <div className="tanvox-home-why-tanvox-scan" />
            </div>
          </article>

          <article className="tanvox-home-why-tanvox-b-card tanvox-home-why-tanvox-b-ai" onPointerMove={handleCardPointerMove}>
            <div className="tanvox-home-why-tanvox-b-copy">
              <h3>AI-accelerated delivery</h3>
              <p>Senior engineers direct AI tooling — you get speed without losing quality.</p>
            </div>
            <div className="tanvox-home-why-tanvox-terminal" aria-hidden="true">
              <div className="tanvox-home-why-tanvox-t-bar">
                <i />
                <i />
                <i />
                <span>tanvox — build</span>
              </div>
              <div className="tanvox-home-why-tanvox-t-body">
                <div ref={terminalRef} className="tanvox-home-why-tanvox-t-lines" />
                <span className="tanvox-home-why-tanvox-t-caret" />
              </div>
            </div>
          </article>

          <article className="tanvox-home-why-tanvox-b-card tanvox-home-why-tanvox-b-team" onPointerMove={handleCardPointerMove}>
            <h3>Senior-led teams</h3>
            <p>The people in your kickoff are the people writing your code.</p>
            <div className="tanvox-home-why-tanvox-avatars" aria-hidden="true">
              <span>AK</span>
              <span>RS</span>
              <span>PM</span>
              <span>+12</span>
            </div>
          </article>

          <article className="tanvox-home-why-tanvox-b-card tanvox-home-why-tanvox-b-price" onPointerMove={handleCardPointerMove}>
            <h3>Transparent pricing</h3>
            <p>Fixed-scope or dedicated-team models. No surprise invoices.</p>
            <div ref={pillRef} className="tanvox-home-why-tanvox-price-pill" aria-hidden="true">
              {PRICING_MODES.map((mode, idx) => (
                <span key={mode} className={idx === priceIdx ? 'tanvox-home-why-tanvox-on' : undefined}>
                  {mode}
                </span>
              ))}
            </div>
          </article>

          <article className="tanvox-home-why-tanvox-b-card tanvox-home-why-tanvox-b-support" onPointerMove={handleCardPointerMove}>
            <div className="tanvox-home-why-tanvox-big-num">
              <span ref={supportCountRef} data-count="24">
                0
              </span>
              <small>/7</small>
            </div>
            <h3>Support &amp; monitoring</h3>
            <p>Proactive alerts and a real human on call.</p>
          </article>

          <article className="tanvox-home-why-tanvox-b-card tanvox-home-why-tanvox-b-scale" onPointerMove={handleCardPointerMove}>
            <div className="tanvox-home-why-tanvox-b-scale-copy">
              <h3>Built to scale</h3>
              <p>Architecture that grows from your first 100 users to your first million.</p>
            </div>
            <div className="tanvox-home-why-tanvox-bars" aria-hidden="true">
              {BAR_HEIGHTS.map((_, idx) => (
                <i key={idx} />
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
