
/* =========================================
   WHY WORK HERE
========================================= */

export const WHY_WORK_HERE = [
  {
    id: "Meaningful projects",
    title: "Meaningful projects",
    text: "Work that solves real business problems.",
    image: "/assets/Career/Meaningful-Projects.png",
    imageAlt: "Technology professionals working together",
    tag: "REAL IMPACT",
   
  },
  {
    id: "A collaborative culture",
    
    title: "A collaborative culture",
    text: "People first, with innovation, collaboration and integrity.",
    image: "/assets/Career/A collaborative culture.jpg",
    imageAlt: "Team collaborating in a modern workplace",
    tag: "ONE TEAM",
    
  },
  {
    id: "Continuous learning",
    
    title: "Continuous learning",
    text: "Time and support to build future-ready skills.",
    image: "/assets/Career/Continuous learning.jpg",
    imageAlt: "Professional learning and working with technology",
    tag: "KEEP GROWING",
  
  },
  {
    id: "New technology",
    
    title: "New technology",
    text: "Hands-on work with AI, cloud and modern engineering practices.",
    image: "/assets/Career/New Technology.png",
    imageAlt: "Artificial intelligence technology visualization",
    tag: "INNOVATION",
   
  },
  {
    id: "Mentorship and growth",
    
    title: "Mentorship and growth",
    text: "Guidance and a path to advance.",
    image: "/assets/Career/Mentorship and growth.jpg",
    imageAlt: "Colleagues sharing knowledge and learning",
    tag: "YOUR FUTURE",
   
  },

  // TODO(content owner):
  // Add "Flexibility and balance" once actual company options are confirmed.
];

/* =========================================
   CAREER AREAS
========================================= */

export const CAREER_AREAS = [
  "Software development",
  "Cloud",
  "DevOps",
  "AI and machine learning",
  "Cybersecurity",
  "Data analytics and BI",
  "QA and testing",
  "UI/UX",
  "Managed IT",
];

/* =========================================
   OPEN ROLES
========================================= */

/**
 * TODO(content owner):
 * Confirm each role is open before publishing.
 * Set the real location and employment type.
 *
 * Set OPEN_ROLES to [] to show the
 * "Send us your CV" state.
 */

export const OPEN_ROLES = [
  {
    id: 'full-stack-engineer',
    title: 'Full Stack Engineer',
    category: 'Technology',
    type: 'Full-time',
    location: 'Hyderabad',
    experience: '2-4 Years',
    summary: 'Build and ship end-to-end web applications, from responsive React interfaces to scalable Node.js APIs and relational databases.',
    skills: ['React', 'Node.js', 'TypeScript', 'PostgreSQL', 'REST APIs', 'Docker'],
    responsibilities: [
      'Develop and maintain full-stack features across frontend and backend services',
      'Design RESTful APIs and relational database schemas',
      'Write unit and integration tests and take part in code reviews',
      'Collaborate with designers, product managers, and QA to deliver features on schedule',
      'Improve application performance, security, and reliability',
    ],
    requirements: [
      '2-4 years of professional experience building production web applications',
      'Strong proficiency in JavaScript and TypeScript',
      'Hands-on experience with React and Node.js (Express or similar)',
      'Solid understanding of SQL and relational database design',
      'Familiarity with Git, REST API design, and basic cloud deployment',
    ],
    niceToHave: ['Next.js', 'GraphQL', 'AWS or Azure', 'Redis', 'CI/CD pipelines'],
  },
  {
    id: 'mern-stack-engineer',
    title: 'MERN Stack Engineer',
    category: 'Technology',
    type: 'Full-time',
    location: 'Hyderabad',
    experience: '1-3 Years',
    summary: 'Develop full-stack features using MongoDB, Express, React, and Node.js, with a focus on clean architecture and maintainable code.',
    skills: ['MongoDB', 'Express.js', 'React', 'Node.js', 'Redux', 'JWT'],
    responsibilities: [
      'Build reusable React components and manage application state',
      'Develop Node.js and Express APIs with authentication and authorization',
      'Design MongoDB schemas and write efficient queries and aggregations',
      'Write clean, tested code and document APIs and components',
      'Debug and resolve issues across the full stack',
    ],
    requirements: [
      '1-3 years of hands-on experience with the MERN stack',
      'Strong JavaScript (ES6+) skills and a good grasp of React hooks',
      'Experience building REST APIs with Express and Mongoose',
      'Understanding of JWT or OAuth-based authentication',
      'Ability to write responsive layouts with modern CSS',
    ],
    niceToHave: ['Next.js', 'TypeScript', 'Jest or Testing Library', 'Socket.io', 'Docker'],
  },
  {
    id: 'cloud-solutions-architect',
    title: 'Cloud Solutions Architect',
    category: 'Technology',
    type: 'Full-time',
    location: 'Hyderabad',
    experience: '6-10 Years',
    summary: 'Design secure, scalable, and cost-effective cloud architectures for client projects and guide engineering teams through migration and modernization.',
    skills: ['AWS', 'Azure', 'Terraform', 'Kubernetes', 'IAM', 'Networking'],
    responsibilities: [
      'Design cloud architectures for new and existing client workloads',
      'Lead cloud migration and modernization initiatives',
      'Define infrastructure-as-code standards and reusable architecture patterns',
      'Advise on security, compliance, high availability, and disaster recovery',
      'Review cloud spend and recommend cost optimizations',
      'Mentor engineers and present solutions to technical and business stakeholders',
    ],
    requirements: [
      '6-10 years of experience in software or infrastructure engineering',
      'Deep hands-on knowledge of at least one major cloud platform (AWS, Azure, or GCP)',
      'Experience with infrastructure as code (Terraform or CloudFormation)',
      'Strong understanding of networking (VPC, DNS, load balancing) and cloud security',
      'Experience designing containerized and microservices-based systems',
      'Excellent communication skills for client-facing discussions',
    ],
    niceToHave: ['AWS Solutions Architect Professional or equivalent certification', 'Multi-cloud experience', 'Kubernetes (EKS/AKS/GKE)', 'FinOps practices'],
  },
  {
    id: 'devops-platform-engineer',
    title: 'DevOps and Platform Engineer',
    category: 'Technology',
    type: 'Full-time',
    location: 'Hyderabad',
    experience: '3-5 Years',
    summary: 'Build and maintain CI/CD pipelines, container platforms, and monitoring systems that help development teams ship faster and more reliably.',
    skills: ['Docker', 'Kubernetes', 'Terraform', 'GitHub Actions', 'Linux', 'Prometheus'],
    responsibilities: [
      'Design, build, and maintain CI/CD pipelines for multiple services',
      'Manage containerized workloads and Kubernetes clusters',
      'Automate infrastructure provisioning and configuration management',
      'Set up monitoring, logging, and alerting for production systems',
      'Improve deployment reliability, security scanning, and release processes',
      'Support developers with tooling and internal platform documentation',
    ],
    requirements: [
      '3-5 years of experience in DevOps, SRE, or platform engineering',
      'Hands-on experience with Docker and Kubernetes',
      'Experience with CI/CD tools such as GitHub Actions, GitLab CI, or Jenkins',
      'Working knowledge of Terraform or a similar infrastructure-as-code tool',
      'Strong Linux administration skills and scripting ability in Bash or Python',
      'Familiarity with monitoring tools such as Prometheus, Grafana, or the ELK stack',
    ],
    niceToHave: ['AWS or Azure certification', 'Helm and ArgoCD', 'Ansible', 'Security tooling (Trivy, SonarQube)'],
  },
  {
    id: 'automation-qa-engineer',
    title: 'Automation QA Engineer',
    category: 'Technology',
    type: 'Full-time',
    location: 'Hyderabad',
    experience: '2-4 Years',
    summary: 'Design and maintain automated UI and API test suites that catch defects early and fit smoothly into the CI/CD pipeline.',
    skills: ['Playwright', 'Selenium', 'Cypress', 'TypeScript', 'Postman', 'API Testing'],
    responsibilities: [
      'Design, write, and maintain automated UI and API test suites',
      'Create test plans and test cases from requirements and user stories',
      'Integrate automated tests into CI/CD pipelines',
      'Log, track, and verify defects with clear reproduction steps',
      'Analyze test results and improve coverage and stability over time',
      'Work with developers to shift quality checks earlier in the development cycle',
    ],
    requirements: [
      '2-4 years of experience in software testing with a focus on automation',
      'Hands-on experience with Selenium, Playwright, or Cypress',
      'Programming skills in Java, JavaScript, or TypeScript',
      'Experience testing REST APIs using Postman, REST Assured, or similar tools',
      'Familiarity with Agile workflows and tools such as JIRA',
      'Understanding of the software development life cycle and test strategy',
    ],
    niceToHave: ['Performance testing (JMeter or k6)', 'Mobile test automation (Appium)', 'CI integration experience', 'ISTQB certification'],
  },
];

/* =========================================
   CAREER FORM FIELDS
========================================= */

export const CAREER_FORM_FIELDS = [
  {
    name: "name",
    label: "Full name",
    required: true,
    half: true,
    autoComplete: "name",
  },
  {
    name: "email",
    label: "Email",
    type: "email",
    required: true,
    half: true,
    autoComplete: "email",
  },
  {
    name: "phone",
    label: "Phone",
    type: "tel",
    required: true,
    half: true,
    autoComplete: "tel",
  },
  {
    name: "role",
    label: "Role you are applying for",
    type: "select",
    required: true,
    half: true,
    options: [
      ...OPEN_ROLES.map((role) => role.title),
      "General application",
    ],
  },
  {
    name: "experience",
    label: "Years of experience",
    required: true,
    half: true,
  },
  {
    name: "link",
    label: "LinkedIn or portfolio link",
    type: "url",
    half: true,
    placeholder: "https://",
  },
  {
    name: "cv",
    label: "Upload your CV (PDF, up to 5 MB)",
    type: "file",
    accept: ".pdf",
    maxMb: 5,
    required: true,
  },
  {
    name: "consent",
    label: "I agree to the privacy policy",
    type: "checkbox",
    required: true,
  },
];

/* =========================================
   CAREER FORM SUCCESS
========================================= */

export const CAREER_FORM_SUCCESS = {
  title: "Thank you.",
  text: "We have received your application and will be in touch if there is a match.",
};
