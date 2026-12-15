import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useMotion } from '../../../../app/providers/MotionProvider';
import './ProductsHero.css';

gsap.registerPlugin(ScrollTrigger);

const ORBIT_CARDS = [
  {
    id: 'rennto-metrics',
    angleDeg: -146,
    rxFactor: 0.92,
    ryFactor: 0.95,
    deckX: -54,
    deckY: 132,
    deckRot: -11,
    deckZ: 1,
    type: 'metric',
    eyebrow: 'Rental Operations',
    value: '99.4%',
    label: 'On-time rent tracking',
    accent: 'purple',
  },
  {
    id: 'txpathwing-brand',
    angleDeg: -34,
    rxFactor: 0.95,
    ryFactor: 0.95,
    deckX: -27,
    deckY: 126,
    deckRot: -5.5,
    deckZ: 2,
    type: 'image',
    image: '/assets/Products/TXPathwing.jpg',
    tag: 'LMS · LXP · Live',
    title: 'TXpathwing',
    accent: 'blue',
  },
  {
    id: 'uniflue-brand',
    angleDeg: 90,
    rxFactor: 0.92,
    ryFactor: 1.08,
    deckX: 0,
    deckY: 122,
    deckRot: 0,
    deckZ: 5,
    type: 'dark-image',
    image: '/assets/img/AI_ASSIST.png',
    tag: 'Creators × Brands',
    title: 'Uniflue',
    accent: 'red',
  },
  {
    id: 'rennto-brand',
    angleDeg: 152,
    rxFactor: 1.04,
    ryFactor: 0.88,
    deckX: 27,
    deckY: 126,
    deckRot: 5.5,
    deckZ: 4,
    type: 'image',
    image: '/assets/Products/Rennto.jpeg',
    tag: 'Owners & Tenants',
    title: 'Rennto',
    accent: 'violet',
  },
  {
    id: 'tx-outcomes',
    angleDeg: 28,
    rxFactor: 1.02,
    ryFactor: 0.88,
    deckX: 54,
    deckY: 132,
    deckRot: 11,
    deckZ: 3,
    type: 'pill-card',
    eyebrow: 'Built & Run by Tanvox',
    headline: 'Multi-tenant & Cloud Ready',
    pills: ['Courses', 'Rentals', 'Campaigns'],
    accent: 'emerald',
  },
];

const HERO_PILLS = [
  { label: 'Rennto', target: '#product-rennto' },
  { label: 'TXpathwing', target: '#product-txpathwing' },
  { label: 'Uniflue', target: '#product-uniflue' },
  { label: 'Custom products', target: '#custom-products' },
];

export function ProductsHero() {
  const heroRef = useRef(null);
  const { scrollToTarget } = useMotion();

  useLayoutEffect(() => {
    const hero = heroRef.current;
    if (!hero) return undefined;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 901px) and (prefers-reduced-motion: no-preference)', () => {
      const cards = gsap.utils.toArray('.tanvox-products-hero-card', hero);
      const header = hero.querySelector('.tanvox-products-hero-center');
      const dock = hero.querySelector('.tanvox-products-hero-pills');

      const getRadii = () => ({
        rx: Math.min(window.innerWidth * 0.36, 510),
        ry: Math.min(window.innerHeight * 0.31, 250),
      });

      const applyOrbitState = (progress) => {
        const { rx, ry } = getRadii();
        const orbitEase = gsap.parseEase('power2.inOut')(Math.min(1, progress / 0.84));
        const deckBlend = gsap.parseEase('power2.out')(Math.max(0, Math.min(1, (progress - 0.5) / 0.38)));

        cards.forEach((card, i) => {
          const cfg = ORBIT_CARDS[i];
          const baseRad = (cfg.angleDeg * Math.PI) / 180;
          const sweepRad = baseRad + orbitEase * Math.PI * 1.1; // smooth clockwise spiral (~200 deg)
          const radiusScale = 1 - orbitEase;

          const orbitX = Math.cos(sweepRad) * rx * cfg.rxFactor * radiusScale;
          const orbitY = Math.sin(sweepRad) * ry * cfg.ryFactor * radiusScale;

          const x = gsap.utils.interpolate(orbitX, cfg.deckX, deckBlend);
          const y = gsap.utils.interpolate(orbitY, cfg.deckY, deckBlend);
          const scale = gsap.utils.interpolate(1, 0.68, orbitEase);
          const rotation = gsap.utils.interpolate(0, cfg.deckRot, deckBlend);

          gsap.set(card, {
            left: '50%',
            top: '50%',
            xPercent: -50,
            yPercent: -50,
            x,
            y,
            scale,
            rotation,
            zIndex: progress > 0.45 ? cfg.deckZ : 3,
          });
        });
      };

      applyOrbitState(0);
      gsap.set(header, { y: -16 });
      gsap.set(dock, { autoAlpha: 0, y: 18 });

      const floatTweens = cards.map((card, i) =>
        gsap.to(card.querySelector('.tanvox-products-hero-card-inner'), {
          y: i % 2 === 0 ? -7 : 7,
          duration: 2.5 + i * 0.3,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        })
      );

      const proxy = { p: 0 };
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: hero,
          start: 'top top',
          end: '+=1050',
          pin: true,
          pinType: 'fixed',
          scrub: 0.65,
          invalidateOnRefresh: true,
          onRefresh: () => applyOrbitState(proxy.p),
        },
      });

      tl.to(
        proxy,
        {
          p: 1,
          duration: 1,
          ease: 'none',
          onUpdate: () => applyOrbitState(proxy.p),
        },
        0
      )
        .to(header, { y: -108, duration: 0.45, ease: 'power2.inOut' }, 0.42)
        .to(dock, { autoAlpha: 1, y: 0, duration: 0.32, ease: 'power2.out' }, 0.68);

      return () => {
        floatTweens.forEach((t) => t.kill());
        tl.kill();
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section ref={heroRef} className="tanvox-products-products-hero tanvox-module-hero">
      <div className="tanvox-products-hero-backdrop" aria-hidden="true">
        <div className="tanvox-products-hero-glow tanvox-products-hero-glow-left" />
        <div className="tanvox-products-hero-glow tanvox-products-hero-glow-right" />
        <svg className="tanvox-products-hero-arcs" viewBox="0 0 1440 820" preserveAspectRatio="none">
          <path d="M-80 260 Q 720 -60 1520 260" fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="1.2" />
          <path d="M-80 580 Q 720 860 1520 580" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1.2" />
        </svg>
      </div>

      <div className="tanvox-products-hero-stage">
        <div className="tanvox-products-hero-center">
          <span className="tanvox-pg-eyebrow">Products</span>
          <h1 className="tanvox-pg-h1 tanvox-products-hero-title">
            Products we build
            <br />
            and own.
          </h1>
          <p className="tanvox-pg-lead tanvox-products-hero-lead">
            We run what we build, so our clients get engineers who know products from the inside.
          </p>
        </div>

        <div className="tanvox-products-hero-orbit" aria-hidden="true">
          {ORBIT_CARDS.map((card) => (
            <div
              key={card.id}
              className={`tanvox-products-hero-card tanvox-products-hero-card--${card.accent}`}
            >
              <div className="tanvox-products-hero-card-inner">
                {card.type === 'image' && (
                  <div className="tanvox-products-hero-card-media-light">
                    <img src={card.image} alt="" loading="eager" decoding="async" />
                    <span className="tanvox-products-hero-card-chip">{card.tag}</span>
                  </div>
                )}

                {card.type === 'dark-image' && (
                  <div className="tanvox-products-hero-card-media-dark">
                    <img src={card.image} alt="" loading="eager" decoding="async" />
                    <div className="tanvox-products-hero-card-overlay">
                      <span className="tanvox-products-hero-card-dot" />
                      <div>
                        <strong>{card.title}</strong>
                        <small>{card.tag}</small>
                      </div>
                    </div>
                  </div>
                )}

                {card.type === 'metric' && (
                  <div className="tanvox-products-hero-card-stat">
                    <span className="tanvox-products-hero-card-eyebrow">{card.eyebrow}</span>
                    <strong>{card.value}</strong>
                    <p>{card.label}</p>
                    <svg className="tanvox-products-hero-sparkline" viewBox="0 0 180 54" preserveAspectRatio="none">
                      <path
                        d="M0 44 C 30 40, 45 20, 75 24 C 105 28, 125 10, 155 12 C 168 13, 174 8, 180 6 L 180 54 L 0 54 Z"
                        fill="rgba(167, 139, 250, 0.22)"
                      />
                      <path
                        d="M0 44 C 30 40, 45 20, 75 24 C 105 28, 125 10, 155 12 C 168 13, 174 8, 180 6"
                        fill="none"
                        stroke="#a78bfa"
                        strokeWidth="2.5"
                      />
                    </svg>
                  </div>
                )}

                {card.type === 'pill-card' && (
                  <div className="tanvox-products-hero-card-summary">
                    <span className="tanvox-products-hero-card-eyebrow">{card.eyebrow}</span>
                    <strong>{card.headline}</strong>
                    <div className="tanvox-products-hero-card-tags">
                      {card.pills.map((pill) => (
                        <span key={pill}>{pill}</span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        <nav className="tanvox-products-hero-pills" aria-label="Jump to product">
          {HERO_PILLS.map((item) => (
            <button
              key={item.target}
              type="button"
              className="tanvox-products-hero-pill"
              onClick={() => scrollToTarget(item.target)}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </div>
    </section>
  );
}
