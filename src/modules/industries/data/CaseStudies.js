export const CASE_STUDIES = [
  {
    slug: 'tx-pms',
    title: 'TX-PMS',
    subtitle: 'Unified Business Operations Platform',
    description:
      'An intelligent, unified business management platform engineered to automate day-to-day operations, task tracking, and cross-team collaboration.',
    challenge:
      'Operational work was spread across separate tools, making task ownership, handoffs, and day-to-day status difficult to follow.',
    approach:
      'TX-PMS brings project tracking, repeatable workflows, and team updates into one shared operations workspace.',
    capabilities: ['Task and project tracking', 'Workflow automation', 'Cross-team activity'],
    workflow: [
      'Create and assign work to a team or project.',
      'Track tasks, owners, and progress in one workspace.',
      'Review updates and coordinate the next handoff.',
    ],
    outcome: 'Reported project results include a 35% decrease and 140% ROI.',
    category: 'Operations',
    image: '/assets/img/PMS.png',
    imageAlt: 'Business analytics dashboard displayed on a laptop',
    icon: 'grid',
    metrics: ['35% Decrease', '140% ROI'],
    technologies: ['React', 'Node.js', 'Express', 'PostgreSQL'],
  },
  {
    slug: 'tx-health',
    title: 'TX-Health',
    subtitle: 'Healthcare Analytics Platform',
    description:
      'A secure, enterprise-grade healthcare analytics platform designed for automated audit reporting, medical records visibility, and compliance tracking.',
    challenge:
      'Audit reporting and medical-record visibility required healthcare teams to work across disconnected information sources.',
    approach:
      'TX-Health organizes analytics, audit reporting, record visibility, and compliance tracking in a secure platform.',
    capabilities: ['Automated audit reports', 'Medical-record visibility', 'Compliance tracking'],
    workflow: [
      'Bring relevant healthcare records into a unified view.',
      'Generate audit reports from organized analytics.',
      'Review compliance status and follow up on exceptions.',
    ],
    outcome: 'Reported project results include zero faults and an 85% reduction.',
    category: 'Healthcare',
    image: '/assets/img/HEALTH.png',
    imageAlt: 'Secure digital interface with illuminated circuit patterns',
    icon: 'pulse',
    metrics: ['Zero Faults', '85% Reduction'],
    technologies: ['React', 'Python', 'Django', 'PostgreSQL'],
  },
  {
    slug: 'tx-ai-assist',
    title: 'TX-AI Assist',
    subtitle: 'AI-Powered Customer Assistant',
    description:
      'An advanced conversational agent that automates customer inquiries, routing, and ticket resolution using custom LLMs.',
    challenge:
      'High volumes of repeat customer questions can slow response times and leave support teams spending time on routine requests.',
    approach:
      'TX-AI Assist uses custom LLM-powered conversations to answer inquiries, route requests, and resolve support tickets.',
    capabilities: ['Conversational responses', 'Request routing', 'Ticket resolution'],
    workflow: [
      'Receive a customer question through the assistant.',
      'Understand the request and provide a relevant response.',
      'Resolve the ticket or route it to the right support team.',
    ],
    outcome: 'Reported project results include 80% auto-solved inquiries and a 10-second average.',
    category: 'Artificial Intelligence',
    image: '/assets/img/AI_ASSIST.png',
    imageAlt: 'Abstract artificial intelligence network visualization',
    icon: 'assistant',
    metrics: ['80% Auto-Solved', '10s Average'],
    technologies: ['React', 'FastAPI', 'Python', 'MongoDB'],
  },
  {
    slug: 'tx-cloud-manager',
    title: 'TX-Cloud Manager',
    subtitle: 'Cloud Governance & Operations Platform',
    description:
      'A centralized cloud monitoring console built to automate cost optimization, access policies, and compliance dashboards.',
    challenge:
      'Cloud costs, access policies, and compliance status were difficult to monitor together across environments.',
    approach:
      'TX-Cloud Manager provides a centralized view for cloud monitoring, cost optimization, policy management, and compliance.',
    capabilities: ['Cloud cost monitoring', 'Access-policy management', 'Compliance dashboards'],
    workflow: [
      'Review cloud resources and spend from a central console.',
      'Identify optimization opportunities and policy gaps.',
      'Track compliance status and monitor changes over time.',
    ],
    outcome: 'Reported project results include 30% saved and 3.2x ROI.',
    category: 'Cloud Computing',
    image: '/assets/img/CLOUD.png',
    imageAlt: 'Cloud infrastructure and server equipment',
    icon: 'cloud',
    metrics: ['30% Saved', '3.2x ROI'],
    technologies: ['React', 'Go', 'Docker', 'Kubernetes'],
  },
  {
    slug: 'tx-devops-suite',
    title: 'TX-DevOps Suite',
    subtitle: 'End-to-End DevOps Automation Platform',
    description:
      'A unified platform built to automate continuous delivery pipelines, monitor server health, and enforce release gates.',
    challenge:
      'Manual delivery steps and separate health checks made releases harder to coordinate and consistently govern.',
    approach:
      'TX-DevOps Suite automates delivery pipelines, monitors server health, and applies release gates in one workflow.',
    capabilities: ['Continuous delivery automation', 'Server-health monitoring', 'Release gates'],
    workflow: [
      'Build and validate changes through an automated pipeline.',
      'Monitor service health as a release progresses.',
      'Apply release gates before promoting changes.',
    ],
    outcome: 'Reported project results include 12x faster delivery and 99.99% uptime.',
    category: 'DevOps',
    image: '/assets/img/DEVOPS.png',
    imageAlt: 'Developer workspace with code displayed on a laptop',
    icon: 'code',
    metrics: ['12x Faster', '99.99% Uptime'],
    technologies: ['React', 'Node.js', 'Docker', 'GitLab CI'],
  },
];
