/**
 * Content from "Page-wise Content" section 3. Naming rule: RennTO, TX-Pathwing, Uniflue.
 */
export const PRODUCTS = [
  {
    slug: 'rennto',
    name: 'RennTO',
    image: '/assets/Products/RennTO_Rental_App_Showcase.png',
    line: 'Smart rental management for owners and tenants.',
    site: { label: 'Visit rennto.in', href: 'https://www.rennto.in' },
    searchTitle: 'RennTO: rental and PG management software | Tanvox',
    searchDescription:
      'A smart rental management platform that connects property owners and tenants for hostels, PGs and commercial spaces.',
    promise: 'Smart rental management that connects property owners and tenants.',
    forWho: [
      'Owners of hostels, PGs and rental properties',
      'Managers of commercial spaces',
      'Tenants looking for a clear, secure rental experience',
    ],
    features: ['Property listings and property search', 'Tenant management', 'Rental tracking', 'Secure access for owners, tenants and staff'],
    how: ['List your property', 'Onboard tenants', 'Track rent and manage day to day'],
    hood: 'Multi-tenant platform, so each owner’s data stays separate.',
  },
  {
    slug: 'txpathwing',
    name: 'TX-Pathwing',
    image: '/assets/Products/TXPathwing.jpg',
    line: 'A learning and career ecosystem for courses, training and internships.',
    status: 'Live',
    site: { label: 'Visit txpathwing.com', href: 'https://www.txpathwing.com' },
    searchTitle: 'TX-Pathwing: learning and career platform | Tanvox',
    searchDescription: 'An LMS and LXP ecosystem for courses, training, internships and learner progress, by Tanvox Technologies.',
    promise: 'A connected learning and career ecosystem for institutions, trainers and learners.',
    forWho: [
      'Educational institutions that want connected digital learning',
      'Training organizations that run courses and cohorts',
      'Learners looking for structured paths and internships',
    ],
    features: ['Courses and learning paths', 'Assessments and examinations', 'Internships and training programs', 'Learner progress and learning analytics', 'Certificates'],
    how: ['Set up your organization', 'Add courses and learners', 'Learn, assess and track progress'],
    hood: 'Cloud-hosted with secure access for each role.',
  },
  {
    slug: 'uniflue',
    name: 'Uniflue',
    image: '/assets/Products/Uniflue.png',
    line: 'Where influencers and brands grow together.',
    status: 'comming soon...',
    site: { label: 'Visit uniflue.in', href: 'https://www.uniflue.in' },
    searchTitle: 'Uniflue: influencer and brand marketing platform | Tanvox',
    searchDescription: 'Uniflue connects social media influencers and businesses to run campaigns and grow together.',
    promise: 'Connect influencers and brands for growth that both sides can measure.',
    forWho: [
      'Brands and businesses that want to reach audiences through creators',
      'Social media influencers who want to find paid collaborations',
    ],
    features: ['Influencer profiles and discovery', 'Campaign creation and applications', 'Collaboration management', 'Payments and reporting'],
    how: ['Brands post a campaign', 'Influencers apply', 'Collaborate and report results'],
    hood: 'Cloud-hosted with secure access for brands and creators.',
  },
];

export const CUSTOM_PRODUCT_OFFER = [
  'Product strategy',
  'Discovery and validation',
  'MVP development',
  'SaaS and enterprise product engineering',
  'Cloud architecture and DevOps',
  'AI integration',
  'Scaling and optimization',
  'Maintenance and support',
];

export const getProduct = (slug) => PRODUCTS.find((p) => p.slug === slug);
