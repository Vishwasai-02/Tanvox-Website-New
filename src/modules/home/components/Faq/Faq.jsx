import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useMotion } from '../../../../app/providers/MotionProvider';
import { SectionLabel } from '../../../../components/common/SectionLabel/SectionLabel';
import { FAQS } from '../../data/homeData';
import './Faq.css';

export function Faq() {
  const [openIdx, setOpenIdx] = useState(null);
  const panelRefs = useRef([]);
  const { motion, navigateWithCurtain } = useMotion();

  const animatePanel = (idx, open) => {
    const panel = panelRefs.current[idx];
    if (!panel) return;
    if (motion) {
      gsap.to(panel, {
        height: open ? 'auto' : 0,
        duration: 0.7,
        ease: 'expo.inOut',
        onComplete: () => ScrollTrigger.refresh(),
      });
      if (open && panel.firstElementChild) {
        gsap.fromTo(
          panel.firstElementChild,
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, delay: 0.15, ease: 'expo.out' }
        );
      }
    } else {
      panel.style.height = open ? 'auto' : '0';
    }
  };

  const handleToggle = (idx) => {
    const isOpening = openIdx !== idx;
    if (openIdx !== null && openIdx !== idx) {
      animatePanel(openIdx, false);
    }
    animatePanel(idx, isOpening);
    setOpenIdx(isOpening ? idx : null);
  };

  const handleTalkClick = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    navigateWithCurtain('/#contact');
  };

  return (
    <section className="tanvox-home-faq-faq tanvox-home-faq-section" id="faq">
      <div className="tanvox-home-faq-container tanvox-home-faq-faq-grid">
        <div>
          <SectionLabel label="FAQ" />
          <h2 className="tanvox-home-faq-h2 tanvox-home-faq-reveal">
            Questions, <em className="tanvox-home-faq-serif">answered.</em>
          </h2>
          <p className="tanvox-home-faq-faq-lead tanvox-home-faq-reveal">
            Can&apos;t find what you&apos;re looking for?{' '}
            <a href="/#contact" className="tanvox-home-faq-link" onClick={handleTalkClick}>
              Talk to us
            </a>
            .
          </p>
        </div>

        <div className="tanvox-home-faq-acc">
          {FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={item.question} className="tanvox-home-faq-acc-item tanvox-home-faq-reveal">
                <button
                  type="button"
                  className="tanvox-home-faq-acc-btn"
                  aria-expanded={isOpen}
                  onClick={() => handleToggle(idx)}
                >
                  <span>{item.question}</span>
                  <i />
                </button>
                <div
                  ref={(el) => {
                    panelRefs.current[idx] = el;
                  }}
                  className="tanvox-home-faq-acc-panel"
                >
                  <p>{item.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
