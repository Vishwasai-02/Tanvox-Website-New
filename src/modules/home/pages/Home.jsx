import { useEffect, useRef } from 'react';
import { useRevealBatch } from '../../../hooks/useRevealBatch';
import { MarqueeBand } from '../../../components/shared/MarqueeBand/MarqueeBand';
import { CAPABILITIES_MARQUEE } from '../data/homeData';
import { Hero } from '../components/Hero/Hero';
import { WhoWeAre } from '../components/WhoWeAre/WhoWeAre';
import { Services } from '../components/Services/Services';
import { ProductsShowcase } from '../components/ProductsShowcase/ProductsShowcase';
import { WhyTanvox } from '../components/WhyTanvox/WhyTanvox';
import { TechStack } from '../components/TechStack/TechStack';
import { Testimonials } from '../components/Testimonials/Testimonials';
import { Faq } from '../components/Faq/Faq';
import { Contact } from '../components/Contact/Contact';
import './Home.css';

export function Home() {
  const pageRef = useRef(null);
  useRevealBatch(pageRef);

  useEffect(() => {
    document.title = 'Tanvox Technologies';
    document.body.classList.remove('page-about');
  }, []);

  return (
    <div ref={pageRef} className="tanvox-home-page-home-page">
      <Hero />
      <MarqueeBand items={CAPABILITIES_MARQUEE} ariaLabel="Capabilities" speed={1} />
      <WhoWeAre />
      <Services />
      <WhyTanvox />
      <ProductsShowcase />
      <TechStack />
      <Testimonials />
      <Faq />
      <Contact />
    </div>
  );
}
