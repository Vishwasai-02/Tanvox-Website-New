import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useMotion } from '../../../../app/providers/MotionProvider';
import { cardReveal } from '../../../../hooks/useRevealBatch';
import { SectionLabel } from '../../../../components/common/SectionLabel/SectionLabel';
import { LEADERSHIP_TEAM } from '../../data/aboutData';
import './LeadershipTeam.css';

export function LeadershipTeam() {
  const sectionRef = useRef(null);
  const { motion } = useMotion();

  useEffect(() => {
    const el = sectionRef.current;
    if (!motion || !el) return undefined;

    const ctx = gsap.context(() => {
      cardReveal('.tanvox-about-leadership-team-member', el);
    }, sectionRef);

    return () => ctx.revert();
  }, [motion]);

  return (
    <section ref={sectionRef} className="tanvox-about-leadership-team-team tanvox-about-leadership-team-section">
      <div className="tanvox-about-leadership-team-container">
        <div className="tanvox-about-leadership-team-team-head">
          <div>
            <SectionLabel label="Leadership" />
            <h2 className="tanvox-about-leadership-team-h2 tanvox-about-leadership-team-reveal">
              The people <em className="tanvox-about-leadership-team-serif">behind the work.</em>
            </h2>
          </div>
          <p className="tanvox-about-leadership-team-team-note tanvox-about-leadership-team-reveal">
            Names and photos are placeholders. Replace them with your team.
          </p>
        </div>

        <div className="tanvox-about-leadership-team-team-grid">
          {LEADERSHIP_TEAM.map((member) => (
            <article key={member.initials} className="tanvox-about-leadership-team-member">
              <div className="tanvox-about-leadership-team-member-photo" style={{ '--a': member.accent }}>
                <span>{member.initials}</span>
              </div>
              <div className="tanvox-about-leadership-team-member-info">
                <b>{member.name}</b>
                <span>{member.role}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
