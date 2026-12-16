import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useMotion } from '../../../../app/providers/MotionProvider';
import { cardReveal } from '../../../../hooks/useRevealBatch';
import { SectionLabel } from '../../../../components/common/SectionLabel/SectionLabel';
import { LEADERSHIP_TEAM } from '../../data/aboutData';
import './LeadershipTeam.css';

// Where the face should sit inside every photo card (percent of the card).
const TARGET = { x: 50, y: 45 };

// Zooms in on the face (photoFocus = where the face is now, in % of the card) and moves it to TARGET.
// With no photoZoom the photo is simply cropped to fill the card.
function photoStyle(member) {
  const zoom = member.photoZoom || 1;
  const focus = member.photoFocus || TARGET;
  if (zoom <= 1) return { objectPosition: `${focus.x}% ${focus.y}%` };
  return {
    transformOrigin: `${focus.x}% ${focus.y}%`,
    transform: `translate(${TARGET.x - focus.x}%, ${TARGET.y - focus.y}%) scale(${zoom})`,
  };
}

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
        </div>

        <div className="tanvox-about-leadership-team-team-grid">
          {LEADERSHIP_TEAM.map((member) => (
            <article key={member.name} className="tanvox-about-leadership-team-member">
              <div
                className={`tanvox-about-leadership-team-member-photo${
                  member.photo ? ' tanvox-about-leadership-team-member-photo--image' : ''
                }`}
                style={{ '--a': member.accent }}
              >
                {member.photo ? (
                  <img
                    className="tanvox-about-leadership-team-member-img"
                    src={member.photo}
                    alt={`${member.name}, ${member.role}`}
                    style={photoStyle(member)}
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <span>{member.initials}</span>
                )}
              </div>
              {member.linkedin && (
                <a
                  className="tanvox-about-leadership-team-member-social"
                  href={member.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${member.name} on LinkedIn`}
                >
                  in
                </a>
              )}
              <div className="tanvox-about-leadership-team-member-info">
                <b>{member.name}</b>
                <span className="tanvox-about-leadership-team-member-role">{member.role}</span>
                {member.bio && <p className="tanvox-about-leadership-team-member-bio">{member.bio}</p>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}