import { usePageMeta } from '../../../hooks/usePageMeta';
import { ContactHero } from '../components/ContactHero/ContactHero';
import { ContactMain } from '../components/ContactMain/ContactMain';
// import { ContactMap } from '../components/ContactMap/ContactMap';
import './Contact.css';

export function Contact() {
  usePageMeta(
    'Contact Tanvox Technologies | Hyderabad',
    'Talk to Tanvox about a project, partnership or support request. Based in Madhapur, Hyderabad.'
  );

  return (
    <div className="tanvox-pg-page tanvox-contact-page-contact-page">
      <ContactHero />
      <ContactMain />
      {/* <ContactMap /> */}
    </div>
  );
}
