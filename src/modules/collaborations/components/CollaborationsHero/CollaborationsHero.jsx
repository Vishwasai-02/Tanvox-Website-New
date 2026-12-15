import { PageHero } from '../../../../components/shared/PageKit/PageKit';
import './CollaborationsHero.css';

export function CollaborationsHero() {
  return (
    <div className="tanvox-collaborations-collaborations-hero tanvox-module-hero">
      <PageHero
        eyebrow="Collaborations"
        title={
          <>
            Build with  
            <span className="tvx-hero-accent">Tanvox</span>
          </>
        }
        lead="We work with organizations that want to deliver better technology together."
        actions={[{ label: 'Become a partner', to: '/collaborations#partner-form' }]}
      />
    </div>
  );
}

export default CollaborationsHero;