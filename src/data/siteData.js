export const SITE_META = {
  name: 'Tanvox Technologies',
  tagline: 'People · Technology · Safer Tomorrow',
  statusText: 'Taking projects for Q1 2027',
  email: 'info@tanvox.in',
  phone: '+91 96765 07387',
  phoneHref: 'tel:+919676507387',
  address:
    '3rd Floor, Plot No. 305, Ayyappa Society Main Road, SBH Officers Colony, Mega Hills, Madhapur, Hyderabad, Telangana 500081',
 mapEmbed:
  'https://www.google.com/maps?q=Tanvox+Technologies%2C+3rd+Floor%2C+Plot+No.+305%2C+Ayyappa+Society+Main+Road%2C+SBH+Officers+Colony%2C+Mega+Hills%2C+Madhapur%2C+Hyderabad%2C+Telangana+500081&z=17&output=embed',
mapLink:
  'https://www.google.com/maps/search/?api=1&query=Tanvox+Technologies%2C+3rd+Floor%2C+Plot+No.+305%2C+Ayyappa+Society+Main+Road%2C+SBH+Officers+Colony%2C+Mega+Hills%2C+Madhapur%2C+Hyderabad%2C+Telangana+500081',
  logo: '/assets/tanvox-logo.png',
};

/**
 * Navbar order is fixed by the Website Development Document:
 * Home > About > Industries > Products > Services > Careers > Collaborations > Contact
 * Process and Why Tanvox are homepage sections only and must NOT be here.
 */
export const PRIMARY_NAV_LINKS = [
 
  { label: 'About', to: '/about' },
  { label: 'Industries', to: '/industries' },
  { label: 'Products', to: '/products' },
  { label: 'Services', to: '/services' },
  { label: 'Careers', to: '/careers' },
  { label: 'Collaborations', to: '/collaborations' },
  
];

export const START_PROJECT = { label: 'Start Project', to: '/get-a-quote' };

export const MOBILE_MENU_LINKS = PRIMARY_NAV_LINKS.map((item, i) => ({
  num: String(i + 1).padStart(2, '0'),
  label: item.label,
  to: item.to,
}));

export const SOCIAL_LINKS = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/company/tanvox-technologies',
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/tanvox_technologies',
  },
  {
    label: 'X',
    href: 'https://x.com/tanvox2025',
  },
];

export const FOOTER_COLUMNS = [
  {
    title: 'Services',
    links: [
      { label: 'AI and Agents', to: '/services/ai-and-agents' },
      { label: 'AI Security', to: '/services/ai-security' },
      { label: 'Software and SaaS', to: '/services/software-and-saas' },
      { label: 'Enterprise Platforms', to: '/services/enterprise-platforms' },
      { label: 'Cloud, DevOps and FinOps', to: '/services/cloud-devops-finops' },
      { label: 'Managed Services and AMC', to: '/services/managed-services-amc' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About us', to: '/about' },
      { label: 'Industries', to: '/industries' },
      { label: 'Products', to: '/products' },
      { label: 'Careers', to: '/careers' },
      { label: 'Collaborations', to: '/collaborations' },
      { label: 'Contact', to: '/contact' },
      { label: 'Start Project', to: '/get-a-quote' },
    ],
  },
];
