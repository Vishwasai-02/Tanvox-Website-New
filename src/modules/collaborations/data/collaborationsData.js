export const PARTNER_TYPES = [
  'Government organizations',
  'Enterprise solution providers',
  'Cybersecurity firms',
  'AI and data analytics companies',
];

// NEW: one-line description for each partnership type card.
// Keys must match PARTNER_TYPES exactly. Placeholder copy, please review.
export const PARTNER_TYPE_DETAILS = {
  'Government organizations': 'Public-sector programmes that need secure, compliant digital platforms.',
  'Enterprise solution providers': 'Integrators and software vendors extending their own products with our engineering.',
  'Cybersecurity firms': 'Security teams pairing their expertise with our delivery capacity.',
  'AI and data analytics companies': 'Data and AI specialists building intelligent products on shared infrastructure.',
};

// TODO(content owner): keep only the resources that exist today.
export const PARTNER_GETS = [
  {
    title: 'Sales enablement',
    text: 'Access ready-to-use pitch decks, sales presentations, battlecards, proposal templates, and co-branded marketing materials to communicate your solutions effectively, strengthen customer relationships, and accelerate sales opportunities.'
  },
  {
    title: 'Product documentation',
    text: 'Get access to detailed product documentation, integration guides, API references, technical specifications, implementation resources, and sandbox environments to simplify development and ensure seamless integration.'
  },
  {
    title: 'Technical training',
    text: 'Participate in instructor-led training sessions, hands-on workshops, technical demonstrations, and practical coding labs designed to enhance your team’s technical knowledge and development capabilities.'
  },
  {
    title: 'Solution architecture support',
    text: 'Collaborate with our technical experts to design, evaluate, and validate solutions, plan integrations, overcome technical challenges, and build scalable architectures that align with your business requirements.'
  },
  {
    title: 'Marketing support',
    text: 'Leverage strategic campaign playbooks, brand assets, promotional content, co-branded resources, and marketing guidance to strengthen brand visibility, reach new audiences, and generate business opportunities.'
  },
  {
    title: 'Business development',
    text: 'Explore new growth opportunities through qualified lead sharing, target-account mapping, strategic introductions, joint proposals, and collaborative go-to-market initiatives that expand your business reach.'
  },
  {
    title: 'Joint webinars',
    text: 'Expand your industry presence through co-hosted webinars, live product demonstrations, expert discussions, technical sessions, and interactive knowledge-sharing events that engage potential customers.'
  }
];
// NEW: the four steps shown beside the enquiry form. Placeholder copy, please review.
export const PARTNER_PROCESS = [
  { title: 'Introduce', text: 'Tell us about your organization and the customers you serve.' },
  { title: 'Align', text: 'We agree on shared goals, responsibilities and the first joint opportunity.' },
  { title: 'Build', text: 'Pilot together with clear milestones and shared delivery.' },
  { title: 'Launch', text: 'Go to market with co-branded material and joint support.' },
];

export const PARTNER_FORM_FIELDS = [
  { name: 'company', label: 'Company name', required: true, half: true, autoComplete: 'organization' },
  { name: 'name', label: 'Your name', required: true, half: true, autoComplete: 'name' },
  { name: 'email', label: 'Work email', type: 'email', required: true, autoComplete: 'email' },
  { name: 'type', label: 'Type of partnership', type: 'select', required: true, options: [...PARTNER_TYPES, 'Technology', 'Academic', 'Reseller', 'Other'] },
  { name: 'message', label: 'Message', type: 'textarea', required: true, maxLength: 1000 },
  { name: 'consent', label: 'I agree to the privacy policy', type: 'checkbox', required: true },
];

export const PARTNER_FORM_SUCCESS = {
  title: 'Thank you.',
  text: 'Our partnerships team will be in touch.',
};