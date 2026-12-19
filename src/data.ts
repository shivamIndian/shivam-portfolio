export interface Project {
  number: string;
  name: string;
  category: string;
  badge: string;
  description: string;
  highlights: string[];
  stack: string[];
  image: string;
  liveUrl: string;
  githubUrl?: string;
  featured?: boolean;
}

export interface SkillCategory {
  title: string;
  category: string;
  description: string;
  skills: string[];
}

export interface ExperienceItem {
  period: string;
  title: string;
  company: string;
  location: string;
  description: string;
  responsibilities: string[];
  tags: string[];
}

export interface CertificationItem {
  name: string;
  issuer: string;
  url?: string;
}

export interface MetricItem {
  value: string;
  label: string;
  sublabel: string;
}

export const profile = {
  name: 'Shivam Sharma',
  shortName: 'SS',
  professionalTitle: 'Full-Stack Software Engineer | React | Node.js | TypeScript | AI Systems',
  availabilityBadge: 'OPEN TO FULL-TIME & FULL-STACK ROLES',
  availabilityBadgeShort: 'OPEN TO FULL-TIME ROLES',
  heroHeading: "Hi, I'm Shivam Sharma",
  heroTitle: 'Full-Stack Engineer building scalable web applications and AI-powered systems.',
  heroDescription:
    'I design and develop end-to-end full-stack architectures, modern web applications, and intelligent automation platforms using React, Node.js, TypeScript, cloud technologies, and AI.',
  summary:
    'I am a Full-Stack Software Engineer with 5.3 years of experience and 4+ years of hands-on experience building production web applications with React, Node.js, and TypeScript. I specialize in architecting end-to-end full-stack platforms, responsive frontend interfaces, scalable REST/GraphQL APIs, distributed systems, and AI-powered applications. My primary expertise includes React, Next.js, Node.js, Express.js, NestJS, TypeScript, PostgreSQL, MongoDB, Redis, Kafka, BullMQ, AWS, and Docker. I enjoy solving complex engineering problems, designing scalable architectures, improving application performance, and delivering reliable software products.',
  location: 'Noida, India · Open to Full-Time & Global Relocation',
  email: '333sshivam333@gmail.com',
  github: 'https://github.com/shivamIndian',
  linkedin: 'https://www.linkedin.com/in/shivam-dev-in/',
  resumeUrl: '/shivam-sharma-resume.pdf',
  photoUrl: '/shivam-profile.png',
  yearsOverall: '5.3',
  yearsNode: '4+',
};

export const metrics: MetricItem[] = [
  {
    value: '5.3 Years',
    label: 'Experience',
    sublabel: 'Full-stack software engineering',
  },
  {
    value: '4+ Years',
    label: 'Full-Stack & Node.js',
    sublabel: 'End-to-end apps & high-throughput APIs',
  },
  {
    value: '3',
    label: 'Featured Projects',
    sublabel: 'Live production & AI platforms',
  },
  {
    value: 'Multiple',
    label: 'Full-Stack & AI Tech',
    sublabel: 'React, distributed queues & LLM pipelines',
  },
];

export const projects: Project[] = [
  {
    number: '01',
    name: 'OpsPilot AI — Autonomous Operations & Incident Management Platform',
    badge: 'FEATURED PROJECT / AI ENGINEERING',
    category: 'Agentic AI & Incident Orchestration',
    description:
      'Architected an autonomous multi-agent operations and incident triage engine using LangGraph and OpenAI GPT-4o, automating complex diagnostic and remediation workflows.',
    highlights: [
      'Multi-agent AI orchestration using LangGraph.',
      'Automated incident diagnostics and remediation workflows.',
      'Enterprise-grade security and governance.',
      'Human-in-the-Loop (HITL) Maker-Checker dual authorization policy engine.',
      'Role-Based Access Control (RBAC).',
      'PostgreSQL, pgvector, Redis, and BullMQ integration.',
    ],
    stack: [
      'TypeScript',
      'React',
      'Vite',
      'Node.js',
      'Express.js',
      'LangGraph',
      'OpenAI GPT-4o',
      'pgvector',
      'PostgreSQL',
      'BullMQ',
      'Redis',
    ],
    image: '/projects/opspilot.png',
    liveUrl: 'https://opspilot-ai-vert.vercel.app',
    featured: true,
  },
  {
    number: '02',
    name: 'Auto Tasker AI — AI-Powered Project Management',
    badge: 'AI PRODUCTIVITY & AUTOMATION',
    category: 'Meeting Intelligence & Task Planning',
    description:
      'Built an AI-powered project management tool that analyzes meeting transcripts and automatically generates prioritized tasks with dependency mapping.',
    highlights: [
      'AI-based meeting transcript analysis.',
      'Automated task generation.',
      'Prioritized task management.',
      'Dependency mapping.',
      'Backend API integration with OpenAI.',
      'Application deployment using Vercel.',
    ],
    stack: [
      'Python',
      'Node.js',
      'NestJS',
      'Express.js',
      'OpenAI API',
      'Docker',
      'Kubernetes',
      'AWS',
    ],
    image: '/projects/autotasker.png',
    liveUrl: 'https://meet-board-tawny.vercel.app/',
    featured: false,
  },
  {
    number: '03',
    name: 'Hotel Management System — Scalable Booking Platform',
    badge: 'HIGH-CONCURRENCY BACKEND SERVICE',
    category: 'E-Commerce & High-Traffic Architecture',
    description:
      'Engineered a scalable backend booking service featuring secure OAuth2/JWT authentication, role-based access control, and Stripe payment processor integration.',
    highlights: [
      'Secure OAuth2/JWT authentication.',
      'Role-Based Access Control.',
      'Stripe payment integration.',
      'Room inventory availability management.',
      'Redis caching for faster room availability lookups.',
      'PostgreSQL indexing and query optimization.',
      'Booking race-condition prevention under high traffic.',
    ],
    stack: [
      'Node.js',
      'Express.js',
      'PostgreSQL',
      'MongoDB',
      'Redis',
      'AWS',
      'Stripe',
    ],
    image: '/projects/hotel.png',
    liveUrl: 'https://hotel-haridwari.vercel.app/',
    featured: false,
  },
];

export const skillCategories: SkillCategory[] = [
  {
    category: 'Backend',
    title: 'Core Backend & API Engineering',
    description: 'High-performance microservices, REST/GraphQL APIs, and server architecture.',
    skills: ['Node.js', 'Express.js', 'NestJS', 'Fastify', 'TypeScript', 'JavaScript', 'REST APIs', 'GraphQL'],
  },
  {
    category: 'Frontend',
    title: 'Modern Frontend & Web Systems',
    description: 'Reactive user interfaces, server-side rendering, and performance tuning.',
    skills: ['React.js', 'Next.js', 'HTML5', 'CSS3', 'Tailwind CSS', 'Vite'],
  },
  {
    category: 'Databases',
    title: 'Databases & Vector Storage',
    description: 'Relational data modeling, ACID transactions, caching layers, and vector search.',
    skills: ['MongoDB', 'PostgreSQL', 'MySQL', 'Redis', 'pgvector'],
  },
  {
    category: 'Message Queues',
    title: 'Queues & Distributed Systems',
    description: 'Event-driven streaming, asynchronous job pipelines, and worker topologies.',
    skills: ['Kafka', 'RabbitMQ', 'BullMQ', 'AWS SQS/SNS', 'Microservices'],
  },
  {
    category: 'AI Engineering',
    title: 'AI Platforms & Agentic Systems',
    description: 'Autonomous multi-agent orchestration, HITL workflows, and LLM integrations.',
    skills: ['OpenAI API', 'Claude API', 'GPT-4o', 'LangGraph', 'AI Agents', 'RAG', 'Vector DBs'],
  },
  {
    category: 'Cloud & DevOps',
    title: 'Cloud Infrastructure & Delivery',
    description: 'Serverless architectures, container orchestration, CI/CD pipelines, and cloud platforms.',
    skills: ['AWS Lambda', 'API Gateway', 'AWS EC2/S3/RDS', 'Docker', 'Kubernetes', 'GitHub Actions', 'CI/CD'],
  },
];

export const experiences: ExperienceItem[] = [
  {
    period: 'Sep 2025 — Present',
    title: 'Senior Full Stack Developer & Tech Lead',
    company: 'Cargosite Venture Pvt Ltd',
    location: 'Noida, India',
    description:
      'Architect and lead enterprise platform services, backend infrastructure, and event-driven microservices across GCP and AWS environments.',
    responsibilities: [
      'Architect and manage core platform services and backend infrastructure on GCP and AWS using Docker, Kubernetes, and automated CI/CD pipelines, ensuring 99.99% availability and robust security standards.',
      'Engineered event-driven microservices architectures utilizing RabbitMQ, Redis, and Azure Service Bus for high-throughput message queuing, distributed job handling, and resilient workflow automation.',
      'Drive production support and troubleshooting for mission-critical microservices, performing root-cause analysis on complex system incidents to maximize service uptime and performance.',
      'Leverage AI coding tools (Cursor, Claude Code, Copilot) alongside structured Git workflows to accelerate feature development, test coverage, and code review rigor.',
    ],
    tags: ['Node.js', 'TypeScript', 'GCP', 'AWS', 'Docker', 'Kubernetes', 'RabbitMQ', 'Redis', 'CI/CD'],
  },
  {
    period: 'Jun 2023 — Aug 2025',
    title: 'Senior Full Stack Engineer',
    company: 'Chetu India Pvt Ltd',
    location: 'Noida, India',
    description:
      'Designed low-latency RESTful APIs and microservices coupled with interactive React web interfaces using TypeScript, Express, and optimized PostgreSQL models.',
    responsibilities: [
      'Designed low-latency RESTful APIs and microservices coupled with interactive React web interfaces using TypeScript, Express, and optimized PostgreSQL relational database models.',
      'Designed queue-based background message processing systems with RabbitMQ and Redis to handle concurrent business workflows and real-time operations seamlessly.',
      'Managed team Git workflows, feature branching strategies, and CI/CD releases across AWS EC2, Docker, and Kubernetes environments.',
    ],
    tags: ['Node.js', 'Express.js', 'TypeScript', 'PostgreSQL', 'RabbitMQ', 'Redis', 'AWS EC2', 'Docker'],
  },
  {
    period: 'Aug 2021 — May 2023',
    title: 'Backend & Software Engineer',
    company: 'Pearl Organisation',
    location: 'Dehradun, India',
    description:
      'Developed responsive full-stack web and mobile application services using React, React Native, Node.js, Express.js, TypeScript, and MongoDB.',
    responsibilities: [
      'Developed responsive full-stack web and mobile application prototypes using React, React Native, Node.js, Express.js, TypeScript, and MongoDB.',
      'Implemented robust JWT/OAuth 2.0 authentication flows, fine-grained RBAC, and background queue processors (BullMQ) adhering to secure data handling standards.',
      'Supported continuous integration and continuous deployment (CI/CD) pipelines and managed production release cycles in Agile sprints.',
    ],
    tags: ['Node.js', 'TypeScript', 'MongoDB', 'BullMQ', 'OAuth 2.0', 'React', 'Agile/Scrum'],
  },
  {
    period: 'Jun 2018 — May 2020',
    title: 'Web Development & SEO Intern',
    company: 'Pearl Organisation',
    location: 'Dehradun, India',
    description:
      'Developed responsive web applications using HTML5, CSS3, JavaScript, and PHP/Laravel while conducting technical audits.',
    responsibilities: [
      'Developed responsive web applications using HTML5, CSS3, JavaScript, and PHP/Laravel.',
      'Conducted technical web audits, optimized application load times, and improved cross-browser compatibility and web accessibility.',
    ],
    tags: ['JavaScript', 'HTML5', 'CSS3', 'PHP/Laravel', 'Web Performance', 'SEO'],
  },
];

export const education = {
  degree: 'BCA (Bachelor of Computer Applications)',
  institution: 'Omkarananda Institute of Management & Technology (O.I.M.T)',
  location: 'Rishikesh, India',
  period: 'Jun 2015 — May 2018',
};

export const certifications: CertificationItem[] = [
  {
    name: 'AWS Knowledge: Serverless — Training Badge',
    issuer: 'Amazon Web Services · Credly',
    url: 'https://www.credly.com/badges/62f324fc-8a57-4724-b211-57531fae70b2/public_url',
  },
  {
    name: 'Google Certified in AI',
    issuer: 'Coursera',
    url: 'https://www.coursera.org/account/accomplishments/verify/K0WQATG0XGOT?utm_source=link&utm_medium=certificate&utm_content=cert_image&utm_campaign=sharing_cta&utm_product=course',
  },
  { name: 'Infosys Certified in JavaScript', issuer: 'Infosys' },
  { name: 'Infosys Certified in React.js', issuer: 'Infosys' },
  { name: 'Google Certified in SEO', issuer: 'Coursera' },
];

export const architecturalPillars = [
  {
    number: '01',
    title: 'Resilient Distributed Systems',
    description:
      'Asynchronous task processing, idempotency, event streams, and message queue backpressure to prevent systemic failures.',
  },
  {
    number: '02',
    title: 'Database & Query Optimization',
    description:
      'Indexed relational schemas, connection pooling, Redis caching patterns, and race-condition elimination for ACID reliability.',
  },
  {
    number: '03',
    title: 'Intelligent AI Agent Workflows',
    description:
      'Stateful multi-agent execution with LangGraph, pgvector semantic retrieval, and Human-in-the-Loop dual authorization safeguards.',
  },
  {
    number: '04',
    title: 'Production-Grade Observability',
    description:
      'Structured logging, health endpoints, graceful degradation, and automated container CI/CD deployments.',
  },
];
