import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useMotion } from '../../../../app/providers/MotionProvider';
import { cardReveal } from '../../../../hooks/useRevealBatch';
import { ArrowRightIcon, Button } from '../../../../components/common/Button/Button';
import { SectionLabel } from '../../../../components/common/SectionLabel/SectionLabel';
import { SERVICES } from '../../data/homeData';
import './Services.css';

function ServiceIcon({ id }) {
  switch (id) {
    case 'web':
      return (
        <svg className="tanvox-home-services-svc-icon" aria-hidden="true" viewBox="0 0 24 24">
          <rect x="3" y="4" width="18" height="13" rx="2" />
          <path d="M8 21h8M12 17v4M9.5 8.5 7.5 10.5l2 2M14.5 8.5l2 2-2 2" />
        </svg>
      );
    case 'mobile':
      return (
        <svg className="tanvox-home-services-svc-icon" aria-hidden="true" viewBox="0 0 24 24">
          <rect x="6" y="2.5" width="12" height="19" rx="2.5" />
          <path d="M10.5 18.5h3" />
        </svg>
      );
    case 'ai':
      return (
        <svg className="tanvox-home-services-svc-icon" aria-hidden="true" viewBox="0 0 24 24">
          <path d="M12 3v3M12 18v3M3 12h3M18 12h3" />
          <rect x="7" y="7" width="10" height="10" rx="2" />
          <path d="M10 12l1.5 1.5L14 11" />
        </svg>
      );
    case 'security':
      return (
        <svg className="tanvox-home-services-svc-icon" aria-hidden="true" viewBox="0 0 24 24">
          <path d="M12 3l7 3v6c0 4.5-3 8-7 9-4-1-7-4.5-7-9V6z" />
          <path d="M9 12l2 2 4-4" />
        </svg>
      );
    case 'crm':
      return (
        <svg className="tanvox-home-services-svc-icon" aria-hidden="true" viewBox="0 0 24 24">
          <circle cx="6" cy="6" r="2.5" />
          <circle cx="18" cy="6" r="2.5" />
          <circle cx="12" cy="18" r="2.5" />
          <path d="M8.5 6h7M7.2 8.2l3.6 7.6M16.8 8.2l-3.6 7.6" />
        </svg>
      );
    case 'uiux':
      return (
        <svg className="tanvox-home-services-svc-icon" aria-hidden="true" viewBox="0 0 24 24">
          <path d="M4 20l4-1L19 8l-3-3L5 16z" />
          <path d="M14 7l3 3M4 20h16" />
        </svg>
      );
    case 'cloud':
      return (
        <svg className="tanvox-home-services-svc-icon" aria-hidden="true" viewBox="0 0 24 24">
          <path d="M7 18a4.5 4.5 0 0 1-.6-9A6 6 0 0 1 18 9.5a4 4 0 0 1-.5 8.5z" />
          <path d="M12 11v5M10 14l2 2 2-2" />
        </svg>
      );
    default:
      return (
        <svg className="tanvox-home-services-svc-icon" aria-hidden="true" viewBox="0 0 24 24">
          <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
        </svg>
      );
  }
}

export function Services() {
  const sectionRef = useRef(null);
  const { motion, navigateWithCurtain } = useMotion();

  useEffect(() => {
    const el = sectionRef.current;
    if (!motion || !el) return undefined;

    const ctx = gsap.context(() => {
      const medias = el.querySelectorAll('.tanvox-home-services-svc-media');
      if (medias.length) gsap.set(medias, { clipPath: 'inset(0% 0% 100% 0%)' });
      cardReveal('.tanvox-home-services-svc-card', el, (batch) => {
        gsap.to(
          batch.map((c) => c.querySelector('.tanvox-home-services-svc-media')),
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.2,
            stagger: 0.09,
            delay: 0.1,
            ease: 'power4.inOut',
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [motion]);

  const handleContactClick = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    navigateWithCurtain('/#contact');
  };

  return (
    <section ref={sectionRef} className="tanvox-home-services-services tanvox-home-services-section" id="services">
      <div className="tanvox-home-services-container">
        <div className="tanvox-home-services-svc-head">
          <div>
            <SectionLabel label="What we do" />
            <h2 className="tanvox-home-services-h2 tanvox-home-services-reveal">
              Every service your product needs, <em className="tanvox-home-services-serif">under one roof.</em>
            </h2>
          </div>
          <div className="tanvox-home-services-svc-head-copy tanvox-home-services-reveal">
            <p>
              From the first sketch to 24/7 monitoring, one accountable team covers design,
              engineering, AI, security and growth.
            </p>
            <Button to="/#contact" variant="primary" arrow>
              Book a free consult
            </Button>
          </div>
        </div>

        <div className="tanvox-home-services-svc-grid">
          {SERVICES.map((svc) => (
            <article key={svc.id} className="tanvox-home-services-svc-card">
              <div className="tanvox-home-services-svc-media">
                <img
                  src={svc.image}
                  alt={svc.alt}
                  width="900"
                  height="600"
                  decoding="async"
                />
                <span className="tanvox-home-services-svc-num">{svc.num}</span>
              </div>
              <div className="tanvox-home-services-svc-body">
                <div className="tanvox-home-services-svc-title">
                  <ServiceIcon id={svc.id} />
                  <h3>{svc.title}</h3>
                </div>
                <p>{svc.description}</p>
                <ul className="tanvox-home-services-tags">
                  {svc.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
                <a href="/#contact" className="tanvox-home-services-svc-link" onClick={handleContactClick}>
                  Discuss your project <ArrowRightIcon />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
