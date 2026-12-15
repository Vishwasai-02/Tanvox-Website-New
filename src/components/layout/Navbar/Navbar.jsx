import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useMotion } from '../../../app/providers/MotionProvider';
import { useScramble } from '../../../hooks/useScramble';
import { MOBILE_MENU_LINKS, PRIMARY_NAV_LINKS, SITE_META, SOCIAL_LINKS, START_PROJECT } from '../../../data/siteData';
import { Button } from '../../common/Button/Button';
import './Navbar.css';

const MENU_OPEN_CLASS = 'tanvox-layout-navbar-menu-open';
const MOBILE_MENU_MAX = 1024; // must match the max-width breakpoint in Navbar.css

// The menu opens as a circle growing from the burger button (top right)
const CLIP_CLOSED = 'circle(0% at calc(100% - 42px) 36px)';
const CLIP_OPEN = 'circle(150% at calc(100% - 42px) 36px)';

export function Navbar() {
  const location = useLocation();
  const isActivePath = (item) =>
    item.match === 'exact'
      ? location.pathname === item.to
      : location.pathname === item.to || location.pathname.startsWith(`${item.to}/`);
  const navRef = useRef(null);
  const menuRef = useRef(null);

  const { motion, navigateWithCurtain, toggleMenu, menuTlRef, menuOpen } = useMotion();
  useScramble(navRef);

  // Scroll hide/scrolled & active section tracking
  useEffect(() => {
    if (!motion || !navRef.current) return undefined;

    const navEl = navRef.current;
    const triggers = [];

    triggers.push(
      ScrollTrigger.create({
        start: 0,
        end: 'max',
        onUpdate: (self) => {
          const y = self.scroll();
          navEl.classList.toggle('tanvox-layout-navbar-is-scrolled', y > 40);
          if (!document.body.classList.contains('tanvox-layout-navbar-menu-open')) {
            navEl.classList.toggle('tanvox-layout-navbar-is-hidden', self.direction === 1 && y > 400);
          }
        },
      })
    );

    const links = [...navEl.querySelectorAll('.tanvox-layout-navbar-nav-links a[data-hash]')];
    links.forEach((link) => {
      const hashId = link.getAttribute('data-hash');
      const sec = hashId ? document.getElementById(hashId) : null;
      if (!sec) {
        link.classList.remove('tanvox-layout-navbar-is-active');
        return;
      }
      triggers.push(
        ScrollTrigger.create({
          trigger: sec,
          start: 'top 50%',
          end: 'bottom 50%',
          onToggle: (self) => link.classList.toggle('tanvox-layout-navbar-is-active', self.isActive),
        })
      );
    });

    return () => {
      triggers.forEach((t) => t.kill());
    };
  }, [motion, location.pathname]);

  // Mobile menu timeline.
  // The circle reveal is applied to the whole menu (not only its background), so the links can never
  // show up over the page before the circle covers them. Everything uses explicit fromTo() values and
  // a gsap.context, so React StrictMode (which runs effects twice in development) cannot leave the
  // numbers, the Start Project button, the email and the social links stuck at opacity 0.
  useEffect(() => {
    if (!motion || !menuRef.current) {
      menuTlRef.current = null;
      return undefined;
    }

    const menuEl = menuRef.current;
    const ctx = gsap.context(() => {
      menuTlRef.current = gsap
        .timeline({ paused: true })
        .fromTo(menuEl, { clipPath: CLIP_CLOSED }, { clipPath: CLIP_OPEN, duration: 0.8, ease: 'power3.inOut' }, 0)
        .fromTo(
          menuEl.querySelectorAll('.tanvox-layout-navbar-menu-links span'),
          { yPercent: 110 },
          { yPercent: 0, duration: 0.8, stagger: 0.05, ease: 'expo.out' },
          0.38
        )
        .fromTo(
          menuEl.querySelectorAll('.tanvox-layout-navbar-menu-links small, .tanvox-layout-navbar-menu-foot'),
          { opacity: 0 },
          { opacity: 1, duration: 0.5, stagger: 0.04, ease: 'power2.out' },
          0.5
        );
    }, menuEl);

    return () => {
      ctx.revert();
      menuTlRef.current = null;
    };
  }, [motion, menuTlRef]);

  // Close the menu if the screen grows into the desktop layout (e.g. rotating a tablet),
  // otherwise the page would stay locked behind a menu that no longer exists.
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > MOBILE_MENU_MAX && document.body.classList.contains(MENU_OPEN_CLASS)) {
        toggleMenu(false);
      }
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [toggleMenu]);

  // Close the menu whenever the route changes (covers the browser back / forward buttons too)
  useEffect(() => {
    if (document.body.classList.contains(MENU_OPEN_CLASS)) toggleMenu(false);
  }, [location.pathname, toggleMenu]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && document.body.classList.contains('tanvox-layout-navbar-menu-open')) {
        toggleMenu(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [toggleMenu]);

  const handleLinkClick = (e, to) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    navigateWithCurtain(to);
  };

  return (
    <>
      <header ref={navRef} className="tanvox-layout-navbar-nav">
        <div className="tanvox-layout-navbar-nav-inner tanvox-layout-navbar-container">
          <a
            href="/"
            className="tanvox-layout-navbar-brand"
            aria-label="Tanvox Technologies home"
            onClick={(e) => handleLinkClick(e, '/')}
          >
            <img
              className="tanvox-layout-navbar-brand-logo"
              src={SITE_META.logo}
              alt={SITE_META.name}
              width="914"
              height="387"
            />
          </a>

          <nav className="tanvox-layout-navbar-nav-links" aria-label="Primary">
            {PRIMARY_NAV_LINKS.map((item) => {
              const active = isActivePath(item);
              return (
                <a
                  key={item.label}
                  href={item.to}
                  className={active ? 'tanvox-layout-navbar-is-active' : undefined}
                  aria-current={active ? 'page' : undefined}
                  data-scramble=""
                  onClick={(e) => handleLinkClick(e, item.to)}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="tanvox-layout-navbar-nav-right">
            <Button to={START_PROJECT.to} variant="primary" size="sm">
              {START_PROJECT.label}
            </Button>
            <button
              type="button"
              className="tanvox-layout-navbar-burger"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="menu"
              onClick={() => toggleMenu()}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div ref={menuRef} className="tanvox-layout-navbar-menu" id="menu" aria-hidden="true">
        <div className="tanvox-layout-navbar-menu-bg" />
        <div className="tanvox-layout-navbar-menu-inner tanvox-layout-navbar-container" data-lenis-prevent>
          <nav className="tanvox-layout-navbar-menu-links" aria-label="Mobile">
            {MOBILE_MENU_LINKS.map((item) => (
              <a
                key={item.num}
                href={item.to}
                aria-current={location.pathname === item.to ? 'page' : undefined}
                onClick={(e) => handleLinkClick(e, item.to)}
              >
                <small>{item.num}</small>
                <span>{item.label}</span>
              </a>
            ))}
          </nav>
          <div className="tanvox-layout-navbar-menu-foot">
            <a
              href={START_PROJECT.to}
              className="tanvox-layout-navbar-menu-cta"
              onClick={(e) => handleLinkClick(e, START_PROJECT.to)}
            >
              {START_PROJECT.label}
            </a>
            <a href={`mailto:${SITE_META.email}`}>{SITE_META.email}</a>
            <div className="tanvox-layout-navbar-menu-social">
              {SOCIAL_LINKS.map((social) => (
                <a key={social.label} href={social.href}>
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}