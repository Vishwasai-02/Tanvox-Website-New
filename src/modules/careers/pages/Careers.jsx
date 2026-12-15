import { useState } from 'react';
import { usePageMeta } from '../../../hooks/usePageMeta';
import { CareersHero } from '../components/CareersHero/CareersHero';
import { WhyWorkHere } from '../components/WhyWorkHere/WhyWorkHere';
import { CareerDisciplines } from '../components/CareerDisciplines/CareerDisciplines';
import { OpenRoles } from '../components/OpenRoles/OpenRoles';
import { CareerApplication } from '../components/CareerApplication/CareerApplication';
import './Careers.css';

export function Careers() {
  usePageMeta(
    'Careers at Tanvox Technologies | Hyderabad',
    'Join a team building AI, cloud and enterprise software. See open roles in engineering, cloud, DevOps and QA.'
  );
  const [role, setRole] = useState('');

  const apply = (title) => {
    setRole(title);
    document.getElementById('apply')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="tanvox-pg-page tanvox-careers-page-careers-page">
      <CareersHero />
      <WhyWorkHere />
      
      <OpenRoles onApply={apply} />
      <CareerApplication role={role} />
    </div>
  );
}
