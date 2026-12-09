export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location?: string;
  isCurrent?: boolean;
  summary: string;
  responsibilities: string[];
  tools?: string[];
  link?: {
    label: string;
    url: string;
  };
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: string;
  status: string;
  statusType: 'live' | 'deployed' | 'concept' | 'prototype' | 'completed';
  layoutVariant: 'featured' | 'asymmetric' | 'reverse' | 'dark' | 'monograph';
  overview: string;
  problem: string;
  contribution: string;
  highlightsLabel: string;
  highlights: string[];
  plannedFeatures?: string[];
  technologies: string[];
  image?: string;
  imageAlt?: string;
  visualNote?: string;
  brandPlate?: {
    image: string;
    alt: string;
    bgColor: string;
    caption: string;
  };
  externalUrl?: string;
  externalLabel?: string;
  githubUrl?: string;
}

export interface SkillGroup {
  id: string;
  index: string;
  title: string;
  items: string[];
}

export const PROFILE = {
  name: 'Bhavy Dave',
  brandMark: 'BHAVY DAVE.',
  location: 'Vadodara, Gujarat, India',
  currentPosition: 'Database Executive at Beverage Trade Network',
  education: {
    degree: 'B.Tech in Information Technology',
    institution: 'Parul University',
    years: '2023–2027',
  },
  links: {
    linkedin: 'https://www.linkedin.com/in/bhavy-dave-4b5071239/',
    github: 'https://github.com/bhavy1910',
    email: 'bhavy2958@gmail.com',
    resume: '/assets/aistudio/Bhavy_cv_dev_66a1a094.pdf',
    akshayagyan: 'https://akshayagyan.vercel.app/',
    crunchywavez: 'https://www.crunchywavez.com/',
  },
};

export const HERO_CONTENT = {
  identityLabel: 'Data · Technology · Product Development',
  headline: 'Building at the intersection of data, technology and ideas.',
  introduction:
    "I'm Bhavy, a technology and data professional interested in turning complex information and ideas into useful products, systems and experiences.",
  metaNotes: [
    'Based in Vadodara, India',
    'Currently at Beverage Trade Network',
    'Working across data, technology and product development',
  ],
};

export const ABOUT_CONTENT = {
  heading: 'A little about what I do.',
  lead: 'My work sits between structured data and modern product engineering—combining analytical rigor with practical execution.',
  paragraphs: [
    'In my current work as a Database Executive, I focus on sourcing, cleaning, visualizing, and modeling data so raw datasets become clear, valuable insights.',
    'Outside of data workflows, I design and build web applications, experiment with AI-powered systems, and explore early-stage product concepts from initial ideation and prototypes through to deployed software.',
    'Whether evaluating a machine learning pipeline or structuring complex datasets, I care as much about the underlying problem as the technical architecture that solves it.',
  ],
  pillars: [
    {
      label: 'Data & Insights',
      detail: 'Sourcing, cleaning, visualizing, and modeling structured datasets for clear decision-making.',
    },
    {
      label: 'Product & Execution',
      detail: 'Ideation, user flows, prototyping, and translating concepts into testable interfaces.',
    },
    {
      label: 'Engineering & AI',
      detail: 'Full-stack web applications, RAG concepts, and applied computer vision workflows.',
    },
  ],
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'btn',
    role: 'Database Executive',
    company: 'Beverage Trade Network (BTN)',
    period: 'Current Position',
    location: 'Vadodara, Gujarat',
    isCurrent: true,
    summary:
      'Sourcing, cleaning, visualizing, and modeling structured data to uncover reliable, actionable insights.',
    responsibilities: [
      'Sourcing, cleaning, and structuring datasets to maintain accuracy and consistency.',
      'Visualizing and modeling data to surface patterns and valuable insights.',
    ],
    tools: ['Data Sourcing', 'Data Cleaning', 'Data Visualization', 'Data Modeling'],
  },
  {
    id: 'intel',
    role: 'Summer Intern',
    company: 'Intel Corporation',
    period: 'May 2023 – July 2023',
    summary:
      'Contributed to a computer vision road object detection project built around convolutional neural networks and YOLO.',
    responsibilities: [
      'Worked on road object detection pipelines utilizing CNN and YOLO architectures.',
      'Executed image preprocessing and dataset augmentation to improve training consistency.',
      'Participated in model evaluation cycles and iterative optimization.',
      'Collaborated with engineering professionals on practical machine learning workflows.',
    ],
    tools: ['Python', 'CNN', 'YOLO', 'Computer Vision'],
  },
  {
    id: 'seedtree',
    role: 'Product Management Intern',
    company: 'Seedtree',
    period: 'April 2023 – June 2023',
    summary:
      'Supported early-stage product conceptualization, visual prototyping, usability testing, and digital marketing efforts.',
    responsibilities: [
      'Participated in structured product ideation and feature conceptualization.',
      'Designed and iterated prototypes and conducted testing across Figma, FlutterFlow, and Webflow.',
      'Contributed to digital marketing initiatives aligned with product positioning.',
    ],
    tools: ['Figma', 'FlutterFlow', 'Webflow', 'Prototyping'],
  },
  {
    id: 'crunchywavez',
    role: 'Tech Lead Intern',
    company: 'Crunchy Wavezz',
    period: 'Internship',
    summary:
      'Contributed to building, configuring, and deploying the brand’s consumer ecommerce storefront.',
    responsibilities: [
      'Worked on developing and deploying a production ecommerce website for sun-dried roasted snacks.',
      'Contributed to core ecommerce functionality, storefront flows, and technical implementation.',
    ],
    tools: ['JavaScript', 'HTML', 'CSS', 'Ecommerce'],
    link: {
      label: 'crunchywavez.com',
      url: 'https://www.crunchywavez.com/',
    },
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'akshayagyan',
    number: '01',
    title: 'AkshayaGyan',
    subtitle: 'Digital spiritual knowledge platform & Sarthi AI assistant',
    category: 'Product & AI',
    status: 'Live Platform',
    statusType: 'live',
    layoutVariant: 'featured',
    overview:
      'An initiative focused on making ancient Indian spiritual knowledge accessible to younger generations through modern web technology and thoughtful product design.',
    problem:
      'Traditional spiritual literature, daily rituals, and philosophical teachings are often dispersed across dense sources that feel unapproachable to younger, digital-first audiences.',
    contribution:
      'Led product vision, user experience architecture, and web development—bringing together structured discovery tools, interactive learning formats, and Sarthi, an AI-powered spiritual knowledge assistant.',
    highlightsLabel: 'Platform Concepts & Features',
    highlights: [
      'Sarthi — AI-powered spiritual knowledge assistant',
      'Structured spiritual knowledge discovery',
      'Daily Mantra & guided reflection experiences',
      'Interactive scriptural and cultural quizzes',
      'Navgrah exploration & meditation resources',
      'Digital archive of spiritual guides',
    ],
    technologies: ['React', 'JavaScript', 'Node.js', 'AI Integration', 'Product Design'],
    brandPlate: {
      image: '/assets/aistudio/adaptive_icon_43359e88.jpg',
      alt: 'AkshayaGyan lotus and Om brand emblem',
      bgColor: '#1A406B',
      caption: 'Brand emblem · Live platform accessible via link',
    },
    externalUrl: 'https://akshayagyan.vercel.app/',
    externalLabel: 'Visit AkshayaGyan',
  },
  {
    id: 'crunchywavez',
    number: '02',
    title: 'Crunchy Wavezz',
    subtitle: 'Production ecommerce storefront for roasted snacking brand',
    category: 'Ecommerce & Web',
    status: 'Live Ecommerce Site',
    statusType: 'deployed',
    layoutVariant: 'asymmetric',
    overview:
      'An ecommerce web storefront built and deployed during my Tech Lead Intern engagement, bringing a consumer snack product line online.',
    problem:
      'Establishing a reliable, direct-to-consumer digital presence capable of presenting product varieties clearly and supporting end-to-end ecommerce browsing and checkout.',
    contribution:
      'Collaborated on storefront development, ecommerce functionality implementation, and production deployment at crunchywavez.com.',
    highlightsLabel: 'Delivered Scope',
    highlights: [
      'Production ecommerce website implementation',
      'Consumer product browsing and storefront layout',
      'Responsive cross-device shopping experience',
      'End-to-end technical execution and launch',
    ],
    technologies: ['JavaScript', 'HTML', 'CSS', 'Ecommerce Integration', 'Web Deployment'],
    brandPlate: {
      image: '/assets/aistudio/image_f42c2fce.png',
      alt: 'Crunchy Wavez — Desi Crunch, Unlimited Munch brand wordmark',
      bgColor: '#3F2C29',
      caption: 'Brand wordmark · Live storefront accessible via link',
    },
    externalUrl: 'https://www.crunchywavez.com/',
    externalLabel: 'Visit Crunchy Wavezz',
  },
  {
    id: 'medscope',
    number: '03',
    title: 'MedScope',
    subtitle: 'AI-assisted healthcare & continuity-of-care concept',
    category: 'Product Concept',
    status: 'Conceptual & Planned',
    statusType: 'concept',
    layoutVariant: 'reverse',
    overview:
      'An AI-powered healthcare platform concept designed to unify everyday patient guidance, medication adherence, and structured doctor review.',
    problem:
      'Patients managing chronic or multi-step recovery plans often piece together separate apps for pill reminders, nutrition guidance, and clinician check-ins.',
    contribution:
      'Defined the product architecture across patient and clinician views, mapping core guidance journeys while separating foundational interface concepts from future clinical integrations.',
    highlightsLabel: 'Conceptual Interface Scope',
    highlights: [
      'Unified patient experience & structured doctor dashboard',
      'Medicine guidance & scheduled dosage reminders',
      'Disease-specific nutrition & exercise guidance flows',
    ],
    plannedFeatures: [
      'Live tele-consultation room concepts',
      'Dedicated mental health support pathways',
    ],
    technologies: ['Product Strategy', 'Figma', 'React', 'AI UX Architecture'],
    brandPlate: {
      image: '/assets/aistudio/Medscope__Caring_Healthcare_Innovation_77124506.png',
      alt: 'Medscope — Your Health. Our Focus. brand identity',
      bgColor: '#F5F3EE',
      caption: 'Brand identity · Conceptual product architecture',
    },
  },
  {
    id: 'clearquery',
    number: '04',
    title: 'ClearQuery',
    subtitle: 'Omnichannel RAG customer support architecture',
    category: 'AI & Systems',
    status: 'Hackathon Project',
    statusType: 'prototype',
    layoutVariant: 'dark',
    overview:
      'An AI-powered omnichannel customer support platform built as a hackathon project, pairing retrieval-augmented generation with structured ticket escalation.',
    problem:
      'Support teams lose resolution speed and context when automated chat/voice responses operate separately from business knowledge bases and human escalation queues.',
    contribution:
      'Designed the end-to-end product architecture covering business onboarding, RAG-grounded response retrieval, ticket routing, and customer satisfaction feedback.',
    highlightsLabel: 'System Architecture & Workflow',
    highlights: [
      'RAG-based knowledge retrieval grounded in business documentation',
      'AI text and voice agent interaction concepts',
      'Self-serve business onboarding & knowledge ingestion',
      'Support ticket management with seamless human escalation',
      'Post-resolution customer satisfaction tracking',
    ],
    technologies: ['RAG', 'Python', 'React', 'Node.js', 'Express', 'AI Agents'],
    brandPlate: {
      image: '/assets/aistudio/ClearQuery_Support_Automation_Logo_c24a270c.png',
      alt: 'ClearQuery — Automate Support. Delight Customers. brand identity',
      bgColor: '#F5F3EE',
      caption: 'Brand identity · Hackathon prototype',
    },
  },
  {
    id: 'road-object-detection',
    number: '05',
    title: 'Road Object Detection',
    subtitle: 'CNN & YOLO computer vision pipeline developed at Intel',
    category: 'Computer Vision',
    status: 'Completed Internship Project',
    statusType: 'completed',
    layoutVariant: 'monograph',
    overview:
      'A machine learning and computer vision project developed during my Intel Corporation summer internship to identify vehicles, pedestrians, and traffic signage.',
    problem:
      'Automated road scene understanding depends on clean preprocessing, balanced augmentation, and disciplined evaluation across diverse object scales.',
    contribution:
      'Implemented image preprocessing and augmentation steps, trained and evaluated CNN and YOLO detection models, and collaborated on optimization experiments.',
    highlightsLabel: 'Detection Scope & ML Workflow',
    highlights: [
      'Detection classes: Cars, Pedestrians, and Traffic Signs',
      'Structured image preprocessing and dataset augmentation',
      'CNN & YOLO architecture experimentation',
      'Model evaluation and iterative optimization',
    ],
    technologies: ['Python', 'CNN', 'YOLO', 'Computer Vision', 'Machine Learning'],
    image: '/src/assets/images/project_road_detection_visual_1796667157257.jpg',
    imageAlt: 'Illustrative elevated street intersection scene showing vehicles, pedestrians, and road signs',
    visualNote: 'Illustrative scene study · Repository available on GitHub',
    githubUrl: 'https://github.com/bhavy1910/Road-object-decteion',
    externalLabel: 'View Repository',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'data-research',
    index: '01',
    title: 'Data & Research',
    items: [
      'Data Sourcing',
      'Data Enrichment',
      'Data Mining',
      'Data Cleaning',
      'Data Validation',
      'Business Research',
      'Lead Generation',
      'Database Management',
    ],
  },
  {
    id: 'tools-platforms',
    index: '02',
    title: 'Tools & Platforms',
    items: ['Apollo', 'FullEnrich', 'RockReach', 'Figma', 'FlutterFlow', 'Webflow'],
  },
  {
    id: 'development',
    index: '03',
    title: 'Development',
    items: ['JavaScript', 'React', 'Node.js', 'Express', 'HTML', 'CSS', 'Python', 'SQL', 'Firebase', 'Git'],
  },
  {
    id: 'ai-product',
    index: '04',
    title: 'AI & Product',
    items: [
      'Machine Learning',
      'Computer Vision',
      'CNN',
      'YOLO',
      'RAG',
      'AI Product Development',
      'Product Ideation',
      'Prototyping',
    ],
  },
];
