import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useMotion } from '../../../../app/providers/MotionProvider';
import { SectionLabel } from '../../../../components/common/SectionLabel/SectionLabel';
import { Marquee } from '../../../../components/shared/MarqueeBand/Marquee';
import { TESTIMONIAL_ROWS } from '../../data/homeData';
import './Testimonials.css';

export function Testimonials() {
  const sectionRef = useRef(null);
  const { motion } = useMotion();

  useEffect(() => {
    const el = sectionRef.current;
    if (!motion || !el) return undefined;

    const ctx = gsap.context(() => {
      const tRows = [...el.querySelectorAll('.tanvox-home-testimonials-testi-rows .tanvox-home-testimonials-testi-marquee')];
      if (!tRows.length) return;

      gsap.from(tRows, {
        x: (i) => (i % 2 ? -160 : 160),
        opacity: 0,
        duration: 1.4,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el.querySelector('.tanvox-home-testimonials-testi-rows'),
          start: 'top 88%',
          once: true,
        },
      });

      tRows.forEach((row, i) => {
        gsap.fromTo(
          row,
          { xPercent: i % 2 ? -4 : 4 },
          {
            xPercent: i % 2 ? 4 : -4,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [motion]);

  return (
    <section ref={sectionRef} className="tanvox-home-testimonials-testimonials tanvox-home-testimonials-section" aria-label="Client testimonials">
      <div className="tanvox-home-testimonials-container">
        <div className="tanvox-home-testimonials-testi-head">
          <div>
            <SectionLabel label="Client voices" />
            <h2 className="tanvox-home-testimonials-h2 tanvox-home-testimonials-reveal">
              Partners, <em className="tanvox-home-testimonials-serif">not vendors.</em>
            </h2>
          </div>
          <div className="tanvox-home-testimonials-testi-score tanvox-home-testimonials-reveal">
            <span className="tanvox-home-testimonials-stars" aria-hidden="true">
              ★★★★★
            </span>
            <b>4.9/5</b>
            <small>Average client rating · placeholder</small>
          </div>
        </div>
      </div>

      <div className="tanvox-home-testimonials-testi-rows">
        {TESTIMONIAL_ROWS.map((row, rowIdx) => (
          <Marquee key={rowIdx} className="tanvox-home-testimonials-testi-marquee" speed={row.speed} pauseOnHover>
            {row.items.map((item) => (
              <figure key={item.role + item.initials} className="tanvox-home-testimonials-testi">
                <div className="tanvox-home-testimonials-stars" aria-label="5 out of 5 stars">
                  ★★★★★
                </div>
                <blockquote>{item.quote}</blockquote>
                <figcaption>
                  <span className="tanvox-home-testimonials-ava">{item.initials}</span>
                  <div>
                    <b>{item.role}</b>
                    <small>{item.company}</small>
                  </div>
                </figcaption>
              </figure>
            ))}
          </Marquee>
        ))}
      </div>

      <p className="tanvox-home-testimonials-testi-hint">Hover over a row to pause it</p>
    </section>
  );
}
