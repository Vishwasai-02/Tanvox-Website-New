import { useRef } from 'react';
import { FormKit } from '../../../../components/shared/PageKit/FormKit';
import { Section } from '../../../../components/shared/PageKit/PageKit';
import { useSectionReveal } from '../../../../hooks/useSectionReveal';
import { CAREER_FORM_FIELDS, CAREER_FORM_SUCCESS } from '../../data/careersData';
import './CareerApplication.css';



export function CareerApplication({ role }) {
  const sectionRef = useRef(null);
  useSectionReveal(sectionRef);

  return (
    <div ref={sectionRef} className="tanvox-careers-career-application">
      <Section id="apply" tone="alt">
        <div className="tanvox-careers-apply-layout">
          {/* Left column */}
          <div className="tanvox-careers-apply-intro">
            <span className="tanvox-careers-apply-eyebrow">Careers</span>

            <h2 className="tanvox-careers-apply-heading">
              Apply to <span className="accent">join</span>
              <br />
              <span className="accent">our team.</span>
            </h2>

            <p className="tanvox-careers-apply-lead">
              We are building the future of software, cloud infrastructure, and AI
              engineering. Submit your application below to explore opportunities with us.
            </p>

          </div>

          {/* Right column */}
          <div className="tanvox-careers-apply-card">
            <header className="tanvox-careers-apply-card-header">

              <p>Application form</p>
            </header>

            <FormKit
              key={role}
              kind="career-application"
              initial={{ role }}
              submitLabel="Submit application"
              steps={[{ title: 'Application', fields: CAREER_FORM_FIELDS }]}
              success={CAREER_FORM_SUCCESS}
            />
          </div>
        </div>
      </Section>
    </div>
  );
}

export default CareerApplication;