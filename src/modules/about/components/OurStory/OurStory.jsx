import { SectionLabel } from '../../../../components/common/SectionLabel/SectionLabel';
import { ABOUT_FACTS } from '../../data/aboutData';
import './OurStory.css';

export function OurStory() {
  return (
    <section className="tanvox-about-our-story-story tanvox-about-our-story-section">
      <div className="tanvox-about-our-story-container tanvox-about-our-story-story-grid">
        <div className="tanvox-about-our-story-story-text">
          <SectionLabel label="Our story" />
          <h2 className="tanvox-about-our-story-h2 tanvox-about-our-story-reveal">
            We started Tanvox to build software that{' '}
            <em className="tanvox-about-our-story-serif">doesn&apos;t break.</em>
          </h2>
          <p className="tanvox-about-our-story-reveal">
            Too many businesses were stuck with products that looked good at launch and then slowed
            down, leaked data or became impossible to change. We set out to do the opposite: build
            carefully, test everything and treat security as part of the product, not an add-on.
          </p>
          <p className="tanvox-about-our-story-reveal">
            Today we help startups, growing companies and large organisations design, build and run
            web platforms, mobile apps, AI systems and business software. AI makes our engineers
            faster, but every decision still comes from people who understand what should be built
            and why.
          </p>
        </div>

        <ul className="tanvox-about-our-story-facts">
          {ABOUT_FACTS.map((fact) => (
            <li key={fact.k} className="tanvox-about-our-story-reveal">
              <span className="tanvox-about-our-story-k">{fact.k}</span>
              <span className="tanvox-about-our-story-v">{fact.v}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
