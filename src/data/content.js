const ASSET_BASE = 'https://api.getlayers.ai/storage/v1/object/public/public/assets/lumora-e8b711fc68';

export const SITE = {
  name: 'Ilham Aly Abdillah',
  shortName: 'Ilham Aly Abdillah',
  title: 'AI & Software Engineering',
  description: 'Ilham Aly Abdillah — AI engineer and software developer crafting intelligent systems, robust products, and the code that powers them.',
  tagline: 'Bold ideas, shipped with quiet precision.',
  themeColor: '#0a0a0a',
};

export const HERO = {
  eyebrow: 'AI & Software Engineer',
  lines: ['Bold ideas,', 'shipped with', 'quiet precision'],
  subtext: "Hello, I'm Ilham — an AI & Software Engineer crafting intelligent systems, robust products, and scalable digital experiences.",
  rating: '200+ projects shipped',
  ratingCount: 5,
  cta: { primary: "Let's Talk", secondary: 'View Work' },
  status: {
    left: 'Working since 2020',
    center: 'Remote-first, worldwide',
    right: 'Scroll to explore',
  },
  images: {
    base: '/images/base.png',
    reveal: '/images/reveal.png',
  },
};

export const HERO_CARD_ITEMS = [
  { caption: 'AI Engineering', title: 'Intelligent by design.' },
  { caption: 'Software Dev', title: 'Built to scale.' },
  { caption: 'Problem Solving', title: 'Crafted to perform.' },
];

export const ABOUT = {
  eyebrow: 'About Me',
  text: 'I partner with ambitious teams to ship AI-driven products, scalable software, and the architecture that holds them together.',
  heading: 'I partner with ambitious teams to ship',
  headingMuted: 'AI-driven products, scalable software, and the architecture that holds them together.',
};

export const PORTFOLIO = [
  {
    name: 'AI Research Platform',
    category: 'AI / ML',
    year: '2025',
    description: 'An end-to-end machine learning platform with automated pipelines, model versioning, and real-time inference APIs.',
    tags: ['Python', 'TensorFlow', 'FastAPI'],
    githubUrl: '',
    liveUrl: '',
  },
  {
    name: 'Smart Analytics Dashboard',
    category: 'Product',
    year: '2024',
    description: 'A data analytics suite reimagined — clear visualizations, predictive insights, and effortless navigation.',
    tags: ['React', 'D3.js', 'Node.js'],
    githubUrl: '',
    liveUrl: '',
  },
  {
    name: 'CodeFlow IDE Extension',
    category: 'Developer Tools',
    year: '2024',
    description: 'An AI-powered code assistant that provides context-aware suggestions, refactoring, and automated documentation.',
    tags: ['TypeScript', 'VS Code API', 'LLM'],
    githubUrl: '',
    liveUrl: '',
  },
];

export const SERVICES = [
  { idx: '01', title: 'AI & Machine Learning', description: 'Intelligent systems from prototype to production-ready deployment.' },
  { idx: '02', title: 'Software Development', description: 'Scalable web & mobile products built with modern architecture.' },
  { idx: '03', title: 'System Design', description: 'Robust architecture for high-performance, distributed systems.' },
  { idx: '04', title: 'Technical Consulting', description: 'Strategy and direction for engineering teams and tech decisions.' },
];

export const STATS = [
  { value: 150, suffix: '+', label: 'Projects delivered' },
  { value: 98, suffix: '%', label: 'Client satisfaction' },
  { value: 5, suffix: '+', label: 'Years of craft' },
  { value: 20, suffix: '+', label: 'Technologies mastered' },
];

export const TECH_STACK = {
  eyebrow: 'Capabilities & Tools',
  heading: 'Technologies I master & build with',
  row1: [
    { name: 'Python', category: 'Language', highlight: true },
    { name: 'PyTorch', category: 'AI / ML', highlight: true },
    { name: 'TensorFlow', category: 'Deep Learning' },
    { name: 'LangChain', category: 'LLM Framework', highlight: true },
    { name: 'FastAPI', category: 'Backend / API' },
    { name: 'React', category: 'Frontend', highlight: true },
    { name: 'TypeScript', category: 'Language' },
    { name: 'Next.js', category: 'Full-Stack' },
    { name: 'Hugging Face', category: 'Model Hub', highlight: true },
    { name: 'OpenAI API', category: 'Generative AI' },
  ],
  row2: [
    { name: 'Docker', category: 'DevOps / Containers', highlight: true },
    { name: 'Kubernetes', category: 'Orchestration' },
    { name: 'PostgreSQL', category: 'Database', highlight: true },
    { name: 'Redis', category: 'Caching / Queue' },
    { name: 'AWS Cloud', category: 'Cloud Infrastructure', highlight: true },
    { name: 'Google Cloud', category: 'Cloud Platform' },
    { name: 'Node.js', category: 'Runtime' },
    { name: 'GraphQL', category: 'API Protocol' },
    { name: 'Git & GitHub', category: 'Version Control' },
    { name: 'Tailwind CSS', category: 'Styling' },
  ],
  categories: [
    {
      title: 'AI & Machine Learning',
      description: 'Architecting intelligent pipelines, fine-tuning neural architectures, and deploying high-throughput inference endpoints.',
      skills: ['PyTorch', 'TensorFlow', 'LLMs & RAG', 'LangChain', 'Computer Vision', 'NLP', 'Model Quantization', 'FastAPI'],
    },
    {
      title: 'Full-Stack Software Engineering',
      description: 'Building resilient web ecosystems with sub-second response times, clean modular architectures, and tactile user interfaces.',
      skills: ['React', 'TypeScript', 'Next.js', 'Node.js', 'State Management', 'REST / GraphQL', 'Microservices', 'WebSockets'],
    },
    {
      title: 'Cloud & Infrastructure',
      description: 'Designing distributed cloud systems, containerization, and continuous delivery pipelines built for enterprise reliability.',
      skills: ['Docker', 'Kubernetes', 'AWS', 'GCP', 'PostgreSQL', 'Redis', 'CI/CD Pipelines', 'Linux Systems'],
    },
  ],
};

export const WORK_EXPERIENCE = {
  eyebrow: 'Career Path',
  heading: 'Work Experience',
  subheading: 'Proven track record of architecting intelligent products and scalable software systems.',
  items: [
    {
      period: '2024 — Present',
      role: 'Lead AI & Software Engineer',
      company: 'Horizon Intelligence Labs',
      type: 'Full-Time',
      location: 'Remote',
      description: 'Directing the architecture of generative AI systems and high-concurrency cloud backends serving 150k+ active monthly users.',
      achievements: [
        'Engineered custom streaming LLM orchestration pipeline, reducing average latency by 42%.',
        'Spearheaded transition to Kubernetes-managed microservices, achieving 99.98% service uptime.',
        'Mentored an agile engineering unit of 6 developers across AI and full-stack development.',
      ],
      skills: ['Python', 'PyTorch', 'FastAPI', 'React', 'Docker', 'AWS', 'LangChain'],
    },
    {
      period: '2022 — 2024',
      role: 'Machine Learning Software Engineer',
      company: 'Nexus Data Technologies',
      type: 'Full-Time',
      location: 'Hybrid',
      description: 'Built computer vision models, predictive analytics engines, and asynchronous processing microservices.',
      achievements: [
        'Developed end-to-end distributed data pipelines handling over 5 million daily events.',
        'Implemented automated model retraining pipelines with MLflow and Docker containerization.',
        'Collaborated with product designers to ship responsive data visualization dashboards.',
      ],
      skills: ['TensorFlow', 'FastAPI', 'PostgreSQL', 'Redis', 'Python', 'TypeScript'],
    },
    {
      period: '2021 — 2022',
      role: 'Full-Stack Developer',
      company: 'Vertex Interactive Systems',
      type: 'Contract / Full-Time',
      location: 'On-site',
      description: 'Delivered web applications and robust backend APIs for modern SaaS platforms and enterprise clients.',
      achievements: [
        'Improved client web app loading speeds by 38% through code splitting and asset optimization.',
        'Built secure authentication and payment gateway integrations with automated test coverage.',
      ],
      skills: ['React', 'Node.js', 'TypeScript', 'GraphQL', 'Tailwind CSS', 'Git'],
    },
  ],
};

export const CERTIFICATIONS = {
  eyebrow: 'Verified Credentials',
  heading: 'Licenses & Certifications',
  subheading: 'Continuous mastery demonstrated through industry-recognized certifications and specializations.',
  items: [
    {
      title: 'AWS Certified Machine Learning – Specialty',
      issuer: 'Amazon Web Services (AWS)',
      year: '2024',
      badge: 'Specialty',
      credentialId: 'AWS-ML-SPEC-84920',
      skills: ['Cloud ML Pipelines', 'SageMaker', 'Data Engineering', 'Model Deployment'],
      link: '#',
    },
    {
      title: 'Deep Learning Specialization',
      issuer: 'DeepLearning.AI / Coursera',
      year: '2023',
      badge: 'Professional',
      credentialId: 'DLAI-DL-982134',
      skills: ['Neural Networks', 'CNNs', 'Sequence Models', 'Optimization'],
      link: '#',
    },
    {
      title: 'Google Cloud Professional Data Engineer',
      issuer: 'Google Cloud Platform',
      year: '2023',
      badge: 'Professional',
      credentialId: 'GCP-PDE-73019',
      skills: ['BigQuery', 'Dataflow', 'Cloud Architecture', 'Distributed Systems'],
      link: '#',
    },
    {
      title: 'Meta Certified Professional Backend Developer',
      issuer: 'Meta',
      year: '2022',
      badge: 'Certified',
      credentialId: 'META-BE-55102',
      skills: ['API Architecture', 'Databases', 'Django', 'System Performance'],
      link: '#',
    },
  ],
};

export const ACTIVITIES = {
  eyebrow: 'Leadership & Community',
  heading: 'Activities & Involvement',
  subheading: 'Beyond client work — driving community initiatives, hackathon solutions, and open innovation.',
  items: [
    {
      role: '1st Place Winner',
      event: 'National Generative AI Hackathon',
      year: '2024',
      badge: 'Champion',
      description: 'Built an autonomous AI document intelligence agent for multi-modal knowledge synthesis within 48 hours.',
      tags: ['Generative AI', 'Agentic Workflow', 'FastAPI'],
    },
    {
      role: 'Tech Speaker & Workshop Mentor',
      event: 'AI & Developer Meetups',
      year: '2023 — Present',
      badge: 'Community',
      description: 'Delivered sessions on practical LLM implementation, prompt engineering, and modern scalable React state patterns.',
      tags: ['Mentorship', 'Public Speaking', 'Community'],
    },
    {
      role: 'Open-Source Contributor',
      event: 'Developer Ecosystem & ML Tooling',
      year: 'Ongoing',
      badge: 'Open Source',
      description: 'Actively contributing code, documentation, and performance benchmarks to popular open-source AI and developer utilities.',
      tags: ['GitHub', 'Open Source', 'Python'],
    },
    {
      role: 'Lead Student Researcher',
      event: 'Computational Intelligence Lab',
      year: '2021 — 2022',
      badge: 'Research',
      description: 'Investigated model compression and parameter-efficient fine-tuning (PEFT) on low-resource hardware setups.',
      tags: ['Research', 'Deep Learning', 'PyTorch'],
    },
  ],
};

export const WRITING = {
  eyebrow: 'Thought Leadership',
  heading: 'Selected Writing & Insights',
  subheading: 'Technical essays, architectural breakdowns, and learnings from production engineering.',
  items: [
    {
      title: 'Architecting Low-Latency LLM Pipelines for Enterprise Production',
      readTime: '6 min read',
      date: 'January 2025',
      platform: 'Technical Article',
      summary: 'A deep-dive into streaming token architectures, KV-cache reuse, speculative decoding, and how to scale generative systems without breaking SLAs.',
      tags: ['AI Architecture', 'LLM', 'Performance'],
      link: '#',
    },
    {
      title: 'Building Resilient Frontends for Streaming AI Interfaces',
      readTime: '5 min read',
      date: 'November 2024',
      platform: 'Frontend Engineering',
      summary: 'Handling real-time token streams, backpressure, optimistic UI updates, and graceful degradations in React applications.',
      tags: ['React', 'UX', 'Streaming'],
      link: '#',
    },
    {
      title: 'From Fine-Tuning to RAG: Selecting the Right Path for AI Products',
      readTime: '8 min read',
      date: 'September 2024',
      platform: 'System Design',
      summary: 'A comprehensive decision framework comparing Retrieval-Augmented Generation, fine-tuning, and prompt caching across cost and precision metrics.',
      tags: ['RAG', 'Machine Learning', 'Guide'],
      link: '#',
    },
    {
      title: 'Modern Event-Driven Microservices with Redis and FastAPI',
      readTime: '5 min read',
      date: 'May 2024',
      platform: 'Backend Architecture',
      summary: 'Practical patterns for building decoupled, high-throughput asynchronous services using Redis Streams and asynchronous Python.',
      tags: ['FastAPI', 'Redis', 'Microservices'],
      link: '#',
    },
  ],
};

export const NAV_ITEMS = [
  { label: 'Home', target: 'home' },
  { label: 'About', target: 'about' },
  { label: 'Skills', target: 'tech-stack' },
  { label: 'Experience', target: 'experience' },
  { label: 'Work', target: 'works' },
  { label: 'Credentials', target: 'certifications' },
  { label: 'Writing', target: 'writing' },
  { label: 'Contact', target: 'contact' },
];

export const FOOTER = {
  cta: "Have a project in mind? Let's get to work.",
  tagline: 'An AI engineer and software developer crafting intelligent systems, robust products, and the code that powers them.',
  columns: {
    navigation: [
      { label: 'About', href: '#about' },
      { label: 'Tech Stack', href: '#tech-stack' },
      { label: 'Experience', href: '#experience' },
      { label: 'Projects', href: '#works' },
      { label: 'Certifications', href: '#certifications' },
      { label: 'Writing', href: '#writing' },
    ],
    expertise: [
      { label: 'AI & Machine Learning', href: '#tech-stack' },
      { label: 'Full-Stack Software', href: '#tech-stack' },
      { label: 'Cloud Infrastructure', href: '#tech-stack' },
      { label: 'LLMs & Agentic Systems', href: '#tech-stack' },
    ],
    social: [
      { label: 'GitHub', href: '#' },
      { label: 'LinkedIn', href: '#' },
      { label: 'X / Twitter', href: '#' },
      { label: 'Email', href: '#' },
    ],
  },
};

export const MODAL = {
  eyebrow: 'Start a project',
  heading: "Tell me what you're building.",
  note: 'I reply within one business day.',
  submitLabel: 'Send request',
  sendingLabel: 'Sending…',
  successTitle: 'Request received',
  successMessage: "Thanks for reaching out — I'll get back to you within one business day.",
};
