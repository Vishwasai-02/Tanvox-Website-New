import { useEffect, useRef } from 'react';
import { useRevealBatch } from '../../../hooks/useRevealBatch';
import { MarqueeBand } from '../../../components/shared/MarqueeBand/MarqueeBand';
import { TAGLINE_MARQUEE } from '../data/aboutData';
import { AboutHero } from '../components/AboutHero/AboutHero';
import { OurStory } from '../components/OurStory/OurStory';
import { MissionVision } from '../components/MissionVision/MissionVision';
import { CoreValues } from '../components/CoreValues/CoreValues';
import { AboutStats } from '../components/AboutStats/AboutStats';
import { LeadershipTeam } from '../components/LeadershipTeam/LeadershipTeam';
import { AboutCta } from '../components/AboutCta/AboutCta';
import './About.css';
import { ContactMap } from '../components/ContactMap/ContactMap';

export function About() {
  const pageRef = useRef(null);
  useRevealBatch(pageRef);

  useEffect(() => {
    document.title = 'About us · Tanvox Technologies';
    document.body.classList.add('page-about');
    return () => {
      document.body.classList.remove('page-about');
    };
  }, []);

  return (
    <div ref={pageRef} className="tanvox-about-page-about-page">
      <AboutHero />
      <OurStory />
      <MissionVision />
      <CoreValues />
      <AboutStats />
      <LeadershipTeam />
      <MarqueeBand items={TAGLINE_MARQUEE} ariaLabel="Tagline" speed={0.8} />
      <ContactMap />
      <AboutCta />
    </div>
  );
}
