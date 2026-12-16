import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { useMotion } from '../../../app/providers/MotionProvider';
import { useMagnetic } from '../../../hooks/useMagnetic';
import { FOOTER_COLUMNS, SITE_META, SOCIAL_LINKS } from '../../../data/siteData';
import './Footer.css';

const LETTERS = ['T', 'A', 'N', 'V', 'O', 'X'];

// Clean, minimal icons for the social links, picked by the link's label in SOCIAL_LINKS
const SOCIAL_ICONS = {
  LinkedIn: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  ),
  Instagram: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <path d="M16 11.4a4 4 0 1 1-3.4-3.4 4 4 0 0 1 3.4 3.4z" />
      <path d="M17.5 6.5h.01" />
    </svg>
  ),
  X: (
    <svg viewBox="0 0 24 24" className="is-solid" aria-hidden="true">
      <path d="M18.2 2.3h3.3l-7.2 8.3L22.8 21.7h-6.6l-5.2-6.8-5.9 6.8H1.8l7.7-8.8L1.4 2.3h6.8l4.7 6.2 5.3-6.2zm-1.2 17.4h1.8L7.1 4.2H5.1L17 19.7z" />
    </svg>
  ),
};

export function Footer() {
  const location = useLocation();
  const footWordRef = useRef(null);
  const toTopRef = useRef(null);
  const { motion, navigateWithCurtain, scrollToTarget } = useMotion();

  useMagnetic(toTopRef, true);

  // Wordmark exact width scaling
  useEffect(() => {
    const footWord = footWordRef.current;
    if (!footWord) return undefined;

    const fitFootWord = () => {
      footWord.style.fontSize = '100px';
      const spans = [...footWord.querySelectorAll('span')];
      const natural = spans.reduce((w, sp) => w + sp.getBoundingClientRect().width, 0);
      if (natural > 0) {
        footWord.style.fontSize = `${Math.floor((footWord.clientWidth / natural) * 100 * 0.985)}px`;
      }
    };

    fitFootWord();
    window.addEventListener('resize', fitFootWord);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(fitFootWord);
    }

    return () => {
      window.removeEventListener('resize', fitFootWord);
    };
  }, []);

  // GSAP wordmark reveal
  useEffect(() => {
    const footWord = footWordRef.current;
    if (!motion || !footWord) return undefined;

    const ctx = gsap.context(() => {
      gsap.from(footWord.querySelectorAll('span'), {
        yPercent: 100,
        duration: 1.4,
        stagger: 0.06,
        scrollTrigger: {
          trigger: footWord,
          start: 'top 95%',
          once: true,
        },
      });
    }, footWordRef);

    return () => ctx.revert();
  }, [motion, location.pathname]);

  const handleNavClick = (e, to) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    navigateWithCurtain(to);
  };

  const year = new Date().getFullYear();

  return (
    <footer className="tanvox-layout-footer-footer">
      <div className="tanvox-layout-footer-container">
        <div className="tanvox-layout-footer-foot-top">
          {/* Column 1: branding */}
          <div className="tanvox-layout-footer-foot-brand">
            <img
              className="tanvox-layout-footer-foot-logo"
              src={SITE_META.logo}
              alt={SITE_META.name}
              width="914"
              height="387"
              loading="lazy"
            />
            <p className="tanvox-layout-footer-foot-tag">
              People <i>·</i> Technology <i>·</i> Safer Tomorrow
            </p>
            <p className="tanvox-layout-footer-foot-about">
              Secure software, AI and digital products for ambitious teams.
            </p>
          </div>

          {/* Column 2: connect */}
          <div className="tanvox-layout-footer-foot-col">
            <h4>Connect</h4>
            <div className="tanvox-layout-footer-foot-social">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  title={social.label}
                  {...(social.href && social.href !== '#'
                    ? { target: '_blank', rel: 'noopener noreferrer' }
                    : {})}
                >
                  {SOCIAL_ICONS[social.label] || social.label.charAt(0)}
                </a>
              ))}
            </div>
            <a href={`mailto:${SITE_META.email}`}>{SITE_META.email}</a>
            <a href={SITE_META.phoneHref}>{SITE_META.phone}</a>
            <a href={SITE_META.mapLink} target="_blank" rel="noopener noreferrer">
             3rd Floor, Plot No. 305, Ayyappa Society Main Road, SBH Officers Colony, Mega Hills, Madhapur, Hyderabad, Telangana 500081
            </a>
          </div>

          {/* Columns 3 and 4: Services and Company, from FOOTER_COLUMNS */}
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title} className="tanvox-layout-footer-foot-col">
              <h4>{col.title}</h4>
              {col.links.map((item) => (
                <a
                  key={item.label}
                  href={item.to}
                  onClick={(e) => handleNavClick(e, item.to)}
                >
                  {item.label}
                </a>
              ))}
            </div>
          ))}
        </div>

        <div ref={footWordRef} className="tanvox-layout-footer-foot-word" aria-hidden="true">
          {LETTERS.map((ch, idx) => (
            <span key={idx}>{ch}</span>
          ))}
        </div>

        <div className="tanvox-layout-footer-foot-bottom">
          <span>
            © <span className="tanvox-layout-footer-year">{year}</span> {SITE_META.name}. All rights reserved.
          </span>
          <span className="tanvox-layout-footer-foot-links">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
          </span>
          <a
            ref={toTopRef}
            href="#top"
            className="tanvox-layout-footer-to-top tanvox-layout-footer-magnetic"
            aria-label="Back to top"
            onClick={(e) => {
              e.preventDefault();
              scrollToTarget(document.querySelector('#home') || document.querySelector('#top') || document.body);
            }}
          >
            <svg viewBox="0 0 24 24">
              <path d="M12 19V5M6 11l6-6 6 6" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}