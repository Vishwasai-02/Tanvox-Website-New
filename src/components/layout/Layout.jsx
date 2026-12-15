import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useMotion } from '../../app/providers/MotionProvider';
import { Loader } from '../common/Loader/Loader';
import { Toast } from '../common/Toast/Toast';
import { Navbar } from './Navbar/Navbar';
import { Footer } from './Footer/Footer';
import '../shared/PageKit/PageKit.css';

export function Layout({ children }) {
  const location = useLocation();
  const progressBarRef = useRef(null);
  const { motion } = useMotion();

  // Scroll progress bar & document fonts / load refresh
  useEffect(() => {
    if (!motion || !progressBarRef.current) return undefined;

    const tween = gsap.to(progressBarRef.current, {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: {
        start: 0,
        end: 'max',
        scrub: 0.3,
      },
    });

    const onRefresh = () => ScrollTrigger.refresh();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(onRefresh);
    }
    window.addEventListener('load', onRefresh);

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
      window.removeEventListener('load', onRefresh);
    };
  }, [motion, location.pathname]);

  return (
    <>
    
      <Loader />
      <div className="tanvox-app-scroll-progress" aria-hidden="true">
        <i ref={progressBarRef} />
      </div>
      <div className="tanvox-app-grain" aria-hidden="true" />

      <Navbar />

      <div className="tanvox-app-smooth">
        <main id="main-content">{children}</main>
        <Footer />
      </div>

      <Toast />
    </>
  );
}
