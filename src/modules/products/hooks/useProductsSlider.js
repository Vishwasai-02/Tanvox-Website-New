import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { Observer } from 'gsap/Observer';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { SplitText } from 'gsap/SplitText';
import { useMotion } from '../../../app/providers/MotionProvider';

gsap.registerPlugin(Observer, ScrollTrigger, ScrollToPlugin, SplitText);

const SEL = {
  slide: '.tanvox-products-product-slide',
  outer: '.tanvox-products-product-slide-outer',
  inner: '.tanvox-products-product-slide-inner',
  bg: '.tanvox-products-product-slide-bg',
  heading: '.tanvox-products-product-slide-heading',
  reveal: '[data-reveal]',
};

/**
 * Full-viewport animated product slides (GSAP Observer + SplitText), embedded in a normal page.
 *
 * Behaviour vs. the CodePen reference:
 *  - Same transition: outer/inner wrappers slide in opposite directions, the background
 *    parallaxes by 15%, and the heading characters stagger in from random positions.
 *  - Sections do NOT wrap around. Scrolling past the last (or first) slide releases the page,
 *    so the hero above and the sections below stay reachable.
 *  - Observer only runs while the stage is snapped into view (ScrollTrigger engages it).
 *  - prefers-reduced-motion: no GSAP at all, slides render as a plain stacked list (CSS).
 */
export function useProductsSlider(stageRef, count) {
  const { lenisRef } = useMotion();
  const [active, setActive] = useState(0);
  const goToRef = useRef(() => {});
  const goTo = useCallback((index) => goToRef.current(index), []);

  useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage || count < 1) return undefined;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const slides = gsap.utils.toArray(SEL.slide, stage);
      const images = gsap.utils.toArray(SEL.bg, stage);
      const headings = gsap.utils.toArray(SEL.heading, stage);
      const outerWrappers = gsap.utils.toArray(SEL.outer, stage);
      const innerWrappers = gsap.utils.toArray(SEL.inner, stage);
      const reveals = slides.map((s) => gsap.utils.toArray(SEL.reveal, s));
      const splitHeadings = headings.map(
        (h) => new SplitText(h, { type: 'chars,words,lines', linesClass: 'tanvox-products-clip-text' })
      );
      const last = slides.length - 1;

      let currentIndex = -1;
      let animating = false;
      let snapping = false;
      let releasing = false;
      let engaged = false;
      let scrollTimer = null;

      stage.classList.add('is-animated');

      // Reference: hide every section behind its wrappers...
      gsap.set(slides, { autoAlpha: 0, zIndex: 0 });
      gsap.set(outerWrappers, { yPercent: 100 });
      gsap.set(innerWrappers, { yPercent: -100 });
      // ...but show slide 0 already settled, so the stage is never an empty block while scrolling in.
      gsap.set([outerWrappers[0], innerWrappers[0]], { yPercent: 0 });
      gsap.set(slides[0], { autoAlpha: 1, zIndex: 1 });
      currentIndex = 0;

      function clearScrollTimer() {
        if (scrollTimer !== null) {
          clearTimeout(scrollTimer);
          scrollTimer = null;
        }
      }

      function scrollPageTo(y, duration, onComplete, lock = false) {
        clearScrollTimer();
        let done = false;
        const finish = () => {
          if (done) return;
          done = true;
          clearScrollTimer();
          onComplete?.();
        };

        scrollTimer = setTimeout(finish, Math.round(duration * 1000) + 120);

        const lenis = lenisRef.current;
        if (lenis) {
          lenis.scrollTo(y, {
            force: true,
            duration,
            lock,
            onComplete: finish,
          });
        } else {
          gsap.to(window, {
            scrollTo: { y, autoKill: false },
            duration,
            ease: 'power2.inOut',
            overwrite: true,
            onComplete: finish,
          });
        }
      }

      function gotoSection(index, direction) {
        animating = true;
        const fromTop = direction === -1;
        const dFactor = fromTop ? -1 : 1;
        const prevIndex = currentIndex;
        const tl = gsap.timeline({
          defaults: { duration: 1.15, ease: 'power1.inOut' },
          onComplete: () => {
            if (prevIndex >= 0 && prevIndex !== index) {
              gsap.set(slides[prevIndex], { autoAlpha: 0, zIndex: 0 });
            }
            animating = false;
          },
        });

        if (prevIndex >= 0 && prevIndex !== index) {
          gsap.set(slides[prevIndex], { zIndex: 0 });
          tl.to(images[prevIndex], { yPercent: -15 * dFactor }, 0);
        }

        gsap.set(slides[index], { autoAlpha: 1, zIndex: 1 });
        tl.fromTo(
          [outerWrappers[index], innerWrappers[index]],
          { yPercent: (i) => (i ? -100 * dFactor : 100 * dFactor) },
          { yPercent: 0 },
          0
        )
          .fromTo(images[index], { yPercent: 15 * dFactor }, { yPercent: 0 }, 0)
          .fromTo(
            splitHeadings[index].chars,
            { autoAlpha: 0, yPercent: 150 * dFactor },
            {
              autoAlpha: 1,
              yPercent: 0,
              duration: 0.95,
              ease: 'power2',
              stagger: { each: 0.02, from: 'random' },
            },
            0.2
          )
          .fromTo(
            reveals[index],
            { autoAlpha: 0, y: 28 * dFactor },
            { autoAlpha: 1, y: 0, duration: 0.75, ease: 'power2.out', stagger: 0.08 },
            0.48
          );

        currentIndex = index;
        setActive(index);
      }

      const isBusy = () => animating || snapping || releasing;

      function step(direction) {
        if (isBusy()) return;
        const next = currentIndex + direction;
        if (next < 0 || next > last) {
          release(direction);
          return;
        }
        gotoSection(next, direction);
      }

      goToRef.current = (index) => {
        if (isBusy() || index === currentIndex || index < 0 || index > last) return;
        gotoSection(index, index > currentIndex ? 1 : -1);
      };

      const observer = Observer.create({
        target: window,
        type: 'wheel,touch,pointer',
        wheelSpeed: -1,
        onDown: () => step(-1),
        onUp: () => step(1),
        tolerance: 10,
        preventDefault: true,
      });
      observer.disable();

      const stageTop = () => stage.getBoundingClientRect().top + window.scrollY;

      function engage(direction) {
        if (engaged || releasing) return;
        engaged = true;
        stage.classList.add('is-engaged');
        lenisRef.current?.lock();
        observer.enable();
        snapping = true;
        const target = direction > 0 ? 0 : last;
        if (currentIndex !== target) {
          gsap.set(slides, { autoAlpha: 0, zIndex: 0 });
          gsap.set([outerWrappers[target], innerWrappers[target], images[target]], { yPercent: 0 });
          gsap.set([splitHeadings[target].chars, reveals[target]], { autoAlpha: 1, yPercent: 0, y: 0 });
          gsap.set(slides[target], { autoAlpha: 1, zIndex: 1 });
          currentIndex = target;
          setActive(target);
        }
        scrollPageTo(stageTop(), 0.55, () => {
          snapping = false;
        });
      }

      function disengage() {
        if (!engaged) return;
        engaged = false;
        snapping = false;
        observer.disable();
        lenisRef.current?.unlock();
        stage.classList.remove('is-engaged');
      }

      function release(direction) {
        if (releasing) return;
        releasing = true;
        disengage();
        const y = direction > 0 ? stageTop() + stage.offsetHeight : Math.max(0, stageTop() - window.innerHeight);
        scrollPageTo(
          y,
          0.7,
          () => {
            releasing = false;
          },
          true
        );
      }

      // Snap zone: engage symmetrically from top or bottom so scrolling back up starts cleanly at the last product.
      const trigger = ScrollTrigger.create({
        trigger: stage,
        start: 'top 20%',
        end: 'bottom 20%',
        onEnter: () => engage(1),
        onEnterBack: () => engage(-1),
        onLeave: disengage,
        onLeaveBack: disengage,
      });

      const onKey = (e) => {
        if (!engaged) return;
        if (e.key === 'ArrowDown' || e.key === 'PageDown') {
          e.preventDefault();
          step(1);
        } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
          e.preventDefault();
          step(-1);
        }
      };
      window.addEventListener('keydown', onKey);

      return () => {
        clearScrollTimer();
        window.removeEventListener('keydown', onKey);
        observer.kill();
        trigger.kill();
        lenisRef.current?.unlock();
        splitHeadings.forEach((s) => s.revert());
        gsap.set([...slides, ...images, ...outerWrappers, ...innerWrappers, ...reveals.flat()], { clearProps: 'all' });
        stage.classList.remove('is-animated', 'is-engaged');
        goToRef.current = () => {};
      };
    });

    return () => mm.revert();
  }, [stageRef, count, lenisRef]);

  return { active, goTo };
}
