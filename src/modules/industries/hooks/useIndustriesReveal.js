import { useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useMotion } from '../../../app/providers/MotionProvider';

gsap.registerPlugin(ScrollTrigger);

const EASE = 'power3.out';

/**
 * Industries card reveal, tuned to the reference recording:
 * cards arrive in a left-to-right sequence with a fade and a lateral settle,
 * followed by a short stagger of their inner content.
 *
 * The card shell still uses the shared `.tanvox-pg-card` visuals; only the
 * entrance is owned here so both Industries card sections move identically.
 */
export function useIndustriesReveal(sectionRef, cardSelector, contentSelector) {
  const { motion } = useMotion();

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!motion || !section || !cardSelector) return undefined;

    const ctx = gsap.context(() => {
      // Section heading: soft fade + rise, matching the rest of the site.
      const head = section.querySelector('.tanvox-pg-head');
      const headItems = head ? head.children : [];
      if (head && headItems.length) {
        gsap.from(headItems, {
          opacity: 0,
          y: 32,
          duration: 1.1,
          stagger: 0.08,
          ease: EASE,
          scrollTrigger: { trigger: head, start: 'top 88%', once: true },
        });
      }

      const cards = [...section.querySelectorAll(cardSelector)];
      if (!cards.length) return;

      // On wide screens the cards travel in from further left, like the
      // reference; on narrow screens the offset shrinks so a single-column
      // card never shoots across the whole viewport.
      const isCompact = window.matchMedia('(max-width: 900px)').matches;
      const cardOffset = isCompact ? -72 : -150;

      gsap.set(cards, { opacity: 0, x: cardOffset, transition: 'none' });

      const contents = contentSelector
        ? cards.map((card) => [...card.querySelectorAll(contentSelector)])
        : [];
      if (contentSelector) {
        contents.forEach((items) => {
          if (items.length) gsap.set(items, { opacity: 0, x: -20 });
        });
      }

      ScrollTrigger.batch(cards, {
        start: 'top 88%',
        once: true,
        onEnter: (batch) => {
          gsap.to(batch, {
            opacity: 1,
            x: 0,
            duration: 1.15,
            stagger: 0.11,
            ease: EASE,
            overwrite: true,
            onComplete: () => gsap.set(batch, { clearProps: 'transform,transition' }),
          });

          if (!contentSelector) return;
          batch.forEach((card, index) => {
            const items = contents[cards.indexOf(card)] || card.querySelectorAll(contentSelector);
            if (!items.length) return;
            gsap.to(items, {
              opacity: 1,
              x: 0,
              duration: 0.85,
              stagger: 0.06,
              delay: 0.26 + index * 0.11,
              ease: EASE,
              overwrite: true,
              onComplete: () => gsap.set(items, { clearProps: 'transform' }),
            });
          });
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [motion, sectionRef, cardSelector, contentSelector]);
}
