import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FormKit } from '../../../../components/shared/PageKit/FormKit';
import { Section } from '../../../../components/shared/PageKit/PageKit';
import { useMotion } from '../../../../app/providers/MotionProvider';
import { useSectionReveal } from '../../../../hooks/useSectionReveal';
import {
  PARTNER_FORM_FIELDS,
  PARTNER_FORM_SUCCESS,
  PARTNER_PROCESS,
} from '../../data/collaborationsData';
import './PartnerEnquiry.css';

export function PartnerEnquiry() {
  const sectionRef = useRef(null);
  const { motion } = useMotion();

  // Form fields are revealed by the shared project reveal (revealForm)
  useSectionReveal(sectionRef);

  useLayoutEffect(() => {
    const el = sectionRef.current;
    if (!motion || !el) return undefined;

    const ctx = gsap.context(() => {
      // 1. Intro: eyebrow, heading, lead and timeline label rise in one after another
      const intro = el.querySelector('.tanvox-collaborations-enquiry-intro');
      const introItems = intro
        ? [...intro.querySelectorAll(':scope > :not(.tanvox-collaborations-enquiry-steps)')]
        : [];
      if (introItems.length) {
        gsap.set(introItems, { opacity: 0, y: 28 });
        ScrollTrigger.create({
          trigger: intro,
          start: 'top 85%',
          once: true,
          onEnter: () =>
            gsap.to(introItems, {
              opacity: 1,
              y: 0,
              duration: 1,
              stagger: 0.1,
              ease: 'power3.out',
              clearProps: 'transform',
            }),
        });
      }

      // 2. Timeline: each step slides in, its number pops, and the connector grows down to the next step
      const steps = [...el.querySelectorAll('.tanvox-collaborations-enquiry-step')];
      const nums = steps.map((s) => s.querySelector('.tanvox-collaborations-enquiry-step-num'));
      const connectors = steps.map((s) => s.querySelector('.tanvox-collaborations-enquiry-connector'));
      const timeline = el.querySelector('.tanvox-collaborations-enquiry-steps');

      if (steps.length && timeline) {
        gsap.set(steps, { opacity: 0, x: -24 });
        gsap.set(nums, { scale: 0.4 });
        gsap.set(connectors.filter(Boolean), { scaleY: 0, transformOrigin: 'top center' });

        ScrollTrigger.create({
          trigger: timeline,
          start: 'top 80%',
          once: true,
          onEnter: () => {
            const tl = gsap.timeline({
              defaults: { ease: 'power3.out' },
              onComplete: () =>
                gsap.set([...steps, ...nums, ...connectors.filter(Boolean)], { clearProps: 'transform' }),
            });

            steps.forEach((step, i) => {
              const at = i * 0.35;
              tl.to(step, { opacity: 1, x: 0, duration: 0.9 }, at);
              tl.to(nums[i], { scale: 1, duration: 0.6, ease: 'back.out(1.8)' }, at + 0.15);
              if (connectors[i]) {
                tl.to(connectors[i], { scaleY: 1, duration: 0.7, ease: 'power2.inOut' }, at + 0.35);
              }
            });
          },
        });
      }

      // 3. Form card rises in as one panel (its fields are revealed separately)
      const card = el.querySelector('.tanvox-collaborations-enquiry-card');
      if (card) {
        gsap.set(card, { opacity: 0, y: 48 });
        ScrollTrigger.create({
          trigger: card,
          start: 'top 88%',
          once: true,
          onEnter: () =>
            gsap.to(card, {
              opacity: 1,
              y: 0,
              duration: 1.1,
              ease: 'power3.out',
              clearProps: 'transform',
            }),
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [motion]);

  return (
    <div ref={sectionRef} className="tanvox-collaborations-partner-enquiry">
      <Section id="partner-form">
        <div className="tanvox-collaborations-enquiry-layout">
          <div className="tanvox-collaborations-enquiry-intro">
            <span className="tanvox-collaborations-enquiry-eyebrow">Partner with us</span>

            <h2 className="tanvox-collaborations-enquiry-heading">
              Build and sell <span className="accent">together.</span>
            </h2>

            <p className="tanvox-collaborations-enquiry-lead">
              Tell us about your organization and the customers you serve. We will reply
              with a clear next step.
            </p>

            <h3 className="tanvox-collaborations-enquiry-steps-label">How partnership works</h3>

            <ol className="tanvox-collaborations-enquiry-steps">
              {PARTNER_PROCESS.map((step, index) => (
                <li key={step.title} className="tanvox-collaborations-enquiry-step">
                  <span className="tanvox-collaborations-enquiry-step-num">
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <div>
                    <h4>{step.title}</h4>
                    <p>{step.text}</p>
                  </div>

                  {index < PARTNER_PROCESS.length - 1 && (
                    <span className="tanvox-collaborations-enquiry-connector" aria-hidden="true" />
                  )}
                </li>
              ))}
            </ol>
          </div>

          <div className="tanvox-collaborations-enquiry-card">
            <header className="tanvox-collaborations-enquiry-card-header">
              <h3>Partner enquiry</h3>
              <p>Tell us about your organization</p>
            </header>

            <FormKit
              kind="partner"
              submitLabel="Become a partner"
              steps={[{ title: 'Partner enquiry', fields: PARTNER_FORM_FIELDS }]}
              success={PARTNER_FORM_SUCCESS}
            />
          </div>
        </div>
      </Section>
    </div>
  );
}

export default PartnerEnquiry;