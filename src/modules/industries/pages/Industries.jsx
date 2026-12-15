import { usePageMeta } from '../../../hooks/usePageMeta';
import { IndustriesHero } from '../components/IndustriesHero/IndustriesHero';
import { AlsoServing } from '../components/AlsoServing/AlsoServing';
import { CrossIndustryCapabilities } from '../components/CrossIndustryCapabilities/CrossIndustryCapabilities';
import { IndustriesCta } from '../components/IndustriesCta/IndustriesCta';
import { AllIndustries } from '../components/Industries/AllIndustries';
import { CaseStudies } from '../components/CaseStudies/CaseStudies';
import './Industries.css';

export function Industries() {
  usePageMeta(
    'Industries we serve | Tanvox Technologies',
    'Software, AI and cloud for fintech, education, healthcare, real estate, enterprise and startups.'
  );

  return (
    <div className="tanvox-pg-page tanvox-industries-page-industries-page">
      {/* <IndustriesHero /> */}
      <AllIndustries/>
      <CaseStudies />
      <AlsoServing />
      <CrossIndustryCapabilities />
      <IndustriesCta />
    </div>
  );
}
