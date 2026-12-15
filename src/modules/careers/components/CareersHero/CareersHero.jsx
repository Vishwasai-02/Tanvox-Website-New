import { PageHero } from '../../../../components/shared/PageKit/PageKit';
import './CareersHero.css';

export function CareersHero() {
  return (
    <div className="tanvox-careers-careers-hero tanvox-module-hero">
      <PageHero
        eyebrow="Careers"
        title="Build the next generation of intelligent software with us"
        lead="Grow your skills on meaningful projects with people who care about engineering."
        actions={[{ label: 'View open roles', to: '/careers#roles' }]}
      />
    </div>
  );
}