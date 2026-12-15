import { useRef, useState } from 'react';
import { Section } from '../../../../components/shared/PageKit/PageKit';
import { useSectionReveal } from '../../../../hooks/useSectionReveal';
import { WHY_WORK_HERE } from '../../data/careersData';
import './WhyWorkHere.css';

// Controls scroll speed: higher values mean slower movement
const SECONDS_PER_CARD = 6;

function WhyCard({ item, index, hidden = false }) {
  return (
    <article
      className="tanvox-careers-why-card"
      aria-hidden={hidden || undefined}
    >
      <div className="tanvox-careers-why-image">
        <img
          src={item.image}
          alt={hidden ? '' : item.imageAlt || item.title}
          loading="lazy"
          draggable="false"
        />
        <div className="tanvox-careers-why-image-overlay" />
      </div>

      <div className="tanvox-careers-why-content">
        <div className="tanvox-careers-why-card-top">
          <span className="tanvox-careers-why-index">
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>

        <h3>{item.title}</h3>
        <p>{item.text}</p>

        <div className="tanvox-careers-why-line" />
      </div>
    </article>
  );
}

export function WhyWorkHere() {
  const sectionRef = useRef(null);
  useSectionReveal(sectionRef);

  const [paused, setPaused] = useState(false);

  const count = WHY_WORK_HERE.length;
  const trackStyle = {
    '--tanvox-why-duration': `${Math.max(count, 1) * SECONDS_PER_CARD}s`,
  };

  return (
    <div ref={sectionRef} className="tanvox-careers-why-work-here">
      <Section eyebrow="WHY TANVOX" title="Why work here">
        <div
          className={`tanvox-careers-why-marquee${paused ? ' is-paused' : ''}`}
          data-reveal
          onPointerEnter={() => setPaused(true)}
          onPointerLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <div className="tanvox-careers-why-track" style={trackStyle}>
            <div className="tanvox-careers-why-group">
              {WHY_WORK_HERE.map((item, index) => (
                <WhyCard
                  key={item.id || item.title}
                  item={item}
                  index={index}
                />
              ))}
            </div>

            {/* Duplicate group for a seamless loop */}
            <div className="tanvox-careers-why-group" aria-hidden="true">
              {WHY_WORK_HERE.map((item, index) => (
                <WhyCard
                  key={`dup-${item.id || item.title}`}
                  item={item}
                  index={index}
                  hidden
                />
              ))}
            </div>
          </div>
        </div>

        <div className="tanvox-careers-why-footer" data-reveal>
          <span className="tanvox-careers-why-footer-dot" />

          <p>Great work happens when people have room to grow.</p>

          <span className="tanvox-careers-why-footer-label">
            GROW WITH TANVOX
          </span>
        </div>
      </Section>
    </div>
  );
}

export default WhyWorkHere;