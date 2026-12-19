export type DisciplineId =
  | 'web-dev'
  | 'app-dev'
  | 'ai-automation'
  | 'ui-ux'
  | 'graphic-design';

export interface DisciplineDoor {
  id: DisciplineId;
  doorNumber: string;
  title: string;
  plateTitle: string;
  subtitle: string;
  description: string;
  capabilities: string[];
  colorVar: string;
  relatedProjectIds: string[];
}

export interface Project {
  id: string;
  number: string;
  name: string;
  discipline: DisciplineId;
  category: string;
  overview: string;
  purpose: string;
  implementation: string;
  contribution: string;
  techTags: string[];
  status: 'Completed' | 'In Progress' | 'Prototype';
  githubRepo?: string;
  githubUrl?: string;
  liveDemoUrl?: string;
  thumbnailUrl?: string;
  thumbnailAlt?: string;
  highlights: string[];
  architecture?: string[];
  statusNote: string;
}

export interface Achievement {
  title: string;
  year: string;
  category: string;
  description: string;
}

export interface JourneyMilestone {
  period: string;
  title: string;
  focus: string;
  points: string[];
  technologies: string[];
}

export const RESUME_CONFIG = {
  fileName: 'KAVINASH_K_RESUME.pdf',
  path: '/assets/KAVINASH%20K%20RESUME.pdf',
  isAvailable: true,
  lastUpdated: 'November 2026',
};

export const AVAILABILITY_CONFIG = {
  isAvailable: true,
  statusLabel: 'Available for opportunities',
  location: 'India',
  timezone: 'Asia/Kolkata',
  opportunities: [
    { label: 'Internship opportunities', active: true },
    { label: 'Software development opportunities', active: true },
    { label: 'Collaborations', active: true },
    { label: 'Freelance projects', active: true },
  ],
};

export const PERSONAL_INFO = {
  name: 'KAVINASH K',
  displayName: 'Kavinash K',
  roleTitle: 'Software Developer',
  identityLine: 'Computer Science Engineering Student | Software Developer | Founder of ORYNEX',
  heroHeadline: 'Building Digital Experiences & Intelligent Solutions.',
  positioning:
    'I build digital experiences, intelligent applications and practical solutions that connect technology with real-world problems.',
  education: {
    degree: 'B.E. Computer Science and Engineering',
    institution: 'Karpaga Vinayaga College of Engineering and Technology',
    shortInstitution: 'KVCET',
    expectedGraduation: '2029',
    location: 'Tamil Nadu, India',
  },
  careerDirection: [
    'Software Development',
    'Artificial Intelligence',
    'Generative AI',
    'Automation Engineering',
    'Full-stack Development',
    'Mobile Application Development',
    'Entrepreneurship',
  ],
  aboutHeading: 'Curiosity Started It. Building Is What Drives Me.',
  aboutStory: [
    'My interest in technology started with wanting to understand how the websites and apps I used every day actually worked underneath. Studying Computer Science and Engineering at Karpaga Vinayaga College of Engineering and Technology gave me a structured foundation in C, C++, and Python, and showed me how much more you learn when you build real software.',
    'Over the past year, I moved from writing classroom exercises to shipping working applications—building an e-commerce store with MongoDB and an admin dashboard for KVN Tea Powder, creating a multi-centre attendance system with Firebase for LAIA Foundation, and experimenting with Android apps like FitPulse and Civic AI.',
    'Alongside my studies, I am exploring AI and business automation and co-founded ORYNEX with Shivaguru as a developing digital solutions venture. My long-term goal is to grow into a disciplined software developer who builds reliable, thoughtfully designed products.',
  ],
  phone: '+91 6383050287',
  phoneFormatted: '+91 63830 50287',
  phoneTel: 'tel:+916383050287',
  email: 'kavinashk008@gmail.com',
  githubUrl: 'https://github.com/kavinash008',
  linkedinUrl: 'https://www.linkedin.com/in/kavinash-k-859574380',
  instagramUrl: 'https://www.instagram.com/_kavin_201',
  footerQuote: 'Building practical software, intelligent workflows, and digital products.',
};

export const DISCIPLINE_DOORS: DisciplineDoor[] = [
  {
    id: 'web-dev',
    doorNumber: '01',
    title: 'Web Development',
    plateTitle: 'WEB DEVELOPER',
    subtitle: 'End to end, from structure to live deployment',
    description:
      'Building responsive websites and full-stack web applications using HTML, CSS, JavaScript, React, Node.js, MongoDB, and Vercel.',
    capabilities: [
      'Responsive Web Development',
      'HTML, CSS & JavaScript',
      'React & TypeScript Frontends',
      'Node.js, Express & MongoDB',
      'Vercel & Netlify Deployment',
    ],
    colorVar: 'var(--door-1)',
    relatedProjectIds: ['kvn-tea-powder', 'urban-air-quality', 'laia-foundation'],
  },
  {
    id: 'app-dev',
    doorNumber: '02',
    title: 'App Development',
    plateTitle: 'APP DEVELOPER',
    subtitle: 'From concept to Android & cross-platform apps',
    description:
      'Developing Android and mobile-first applications using React, Capacitor, Firebase, and native device sensors.',
    capabilities: [
      'Android Applications',
      'Capacitor Native Bridges',
      'React & JavaScript Architecture',
      'Firebase Auth & Realtime Sync',
      'Native Sensor Integration',
    ],
    colorVar: 'var(--door-2)',
    relatedProjectIds: ['fitpulse', 'civic-ai', 'laia-foundation'],
  },
  {
    id: 'ai-automation',
    doorNumber: '03',
    title: 'AI & Automation',
    plateTitle: 'AI & AUTOMATION',
    subtitle: 'Practical AI workflows & voice systems',
    description:
      'Exploring generative AI, voice synthesis, and business automation to streamline enquiries, civic reporting, and daily workflows.',
    capabilities: [
      'AI-Powered Applications',
      'Gemini & ElevenLabs Integrations',
      'Virtual Receptionist Systems',
      'Business Workflow Automation',
      'Structured Prompt Engineering',
    ],
    colorVar: 'var(--door-3)',
    relatedProjectIds: ['orynex-receptionist', 'civic-ai', 'urban-air-quality'],
  },
  {
    id: 'ui-ux',
    doorNumber: '04',
    title: 'UI/UX Design',
    plateTitle: 'UI/UX DESIGNER',
    subtitle: 'Clarity first, pixels second',
    description:
      'Designing intuitive user flows, responsive storefronts, and accessible interfaces recognized with 1st Place at the 2026 Website Development Event.',
    capabilities: [
      'User Flow & Wireframing',
      'Responsive Interface Systems',
      'Component & Typography Hierarchy',
      'Interactive Prototype Testing',
      '1st Place — Website Development (2026)',
    ],
    colorVar: 'var(--door-4)',
    relatedProjectIds: ['kvn-tea-powder', 'orynex-receptionist', 'civic-ai'],
  },
  {
    id: 'graphic-design',
    doorNumber: '05',
    title: 'Graphic Design',
    plateTitle: 'GRAPHIC DESIGNER',
    subtitle: 'Visual identity, posters & presentations',
    description:
      'Creating cohesive digital branding, technical presentation decks, and event posters—awarded 2nd Place in Poster Making and 3rd Place at Loyola Paper Presentation.',
    capabilities: [
      'Event & Symposium Posters',
      'Technical & Pitch Presentations',
      'ORYNEX Brand & Visual Identity',
      '2nd Place — Poster Making',
      '3rd Place — Loyola Paper Presentation',
    ],
    colorVar: 'var(--door-5)',
    relatedProjectIds: ['orynex-receptionist', 'kvn-tea-powder'],
  },
];

export const PROJECTS_DATA: Project[] = [
  {
    id: 'civic-ai',
    number: '01',
    name: 'CIVIC AI',
    discipline: 'ai-automation',
    category: 'AI & Mobile Application',
    overview:
      'An AI-powered civic reporting application designed to help citizens report local infrastructure issues clearly and quickly.',
    purpose:
      'Traditional municipal portals rely on rigid text forms that create friction for residents and delay urgent safety issues.',
    implementation:
      'Built an interactive reporting flow combining AI-assisted issue categorization, voice interaction, location-based context, and multilingual support for mobile use.',
    contribution:
      'Designed the reporting workflow, implemented AI-assisted classification logic, and built the mobile-ready interface.',
    techTags: ['AI Integration', 'Voice Interaction', 'Geolocation', 'Multilingual UI', 'Mobile App'],
    status: 'Prototype',
    githubUrl: 'https://github.com/kavinash008',
    thumbnailUrl: '/assets/projects/civic-ai-cover.png.png',
    thumbnailAlt: 'CIVIC AI — AI-powered civic issue reporting cover',
    highlights: [
      'AI-assisted civic reporting and urgency triage',
      'Voice interaction for accessible complaint submission',
      'Location-based functionality for accurate issue tagging',
      'Multilingual experience for broader civic reach',
      'Mobile application development workflow',
    ],
    architecture: [
      'Voice & text complaint capture layer',
      'AI categorization and severity scoring module',
      'Geolocation tagging and routing summary',
    ],
    statusNote: 'Active prototype; interface and triage workflow built for demonstration.',
  },
  {
    id: 'fitpulse',
    number: '02',
    name: 'FITPULSE',
    discipline: 'app-dev',
    category: 'Android Application',
    overview:
      'An Android fitness tracking application focused on daily movement, workouts, hydration reminders, and activity analytics.',
    purpose:
      'Provides a focused, lightweight mobile companion for tracking daily physical activity without bloated social feeds.',
    implementation:
      'Developed the Android application interface with native sensor integration for step and distance calculation alongside workout and hydration logging.',
    contribution:
      'Built the mobile UI, connected native device sensors for step tracking, and structured the workout, hydration, and analytics views.',
    techTags: ['Android', 'Capacitor', 'React', 'Native Sensors', 'Activity Analytics'],
    status: 'In Progress',
    githubUrl: 'https://github.com/kavinash008',
    thumbnailUrl: '/assets/projects/fitpulse-cover.png.png',
    thumbnailAlt: 'FITPULSE fitness tracking application cover',
    highlights: [
      'Step tracking and distance calculation using native sensors',
      'Workout session logging and daily progress tracking',
      'Hydration tracking reminders and intake history',
      'Clean activity analytics dashboard for daily habits',
    ],
    architecture: [
      'React & Capacitor mobile application shell',
      'Native sensor integration bridge for step metrics',
      'Local state and analytics calculation views',
    ],
    statusNote: 'In active development for Android devices.',
  },
  {
    id: 'orynex-receptionist',
    number: '03',
    name: 'ORYNEX AI Virtual Receptionist',
    discipline: 'ai-automation',
    category: 'AI & Business Automation',
    overview:
      'An intelligent business enquiry management system combining conversational voice AI with structured lead capture.',
    purpose:
      'Helps small businesses answer customer questions around the clock and organize incoming enquiries without missing leads.',
    implementation:
      'Integrated Gemini for reasoning over a custom business knowledge base, ElevenLabs for natural voice responses, and an enquiry management flow.',
    contribution:
      'Architected the knowledge-base prompting pipeline, connected ElevenLabs and Gemini APIs, and designed the enquiry handling flow.',
    techTags: ['Gemini API', 'ElevenLabs', 'Knowledge Base', 'Business Automation', 'Enquiry System'],
    status: 'Prototype',
    githubUrl: 'https://github.com/kavinash008',
    thumbnailUrl: '/assets/projects/orynex-cover.png.png',
    thumbnailAlt: 'ORYNEX AI virtual receptionist and digital solutions cover',
    highlights: [
      'AI voice receptionist with natural conversational flow',
      'ElevenLabs voice synthesis and Gemini reasoning integration',
      'Custom business knowledge base for accurate answers',
      'Structured enquiry management and summary capture',
    ],
    architecture: [
      'Voice input and ElevenLabs speech synthesis pipeline',
      'Gemini API grounded on structured business knowledge base',
      'Enquiry extraction and follow-up routing',
    ],
    statusNote: 'Developed under ORYNEX as an AI automation solution prototype.',
  },
  {
    id: 'kvn-tea-powder',
    number: '04',
    name: 'KVN Tea Powder',
    discipline: 'web-dev',
    category: 'Full-Stack E-Commerce',
    overview:
      'An e-commerce website featuring product presentation, an admin dashboard, inventory tracking, and persistent order management.',
    purpose:
      'Replaces manual phone and paper order handling for a regional tea business with an organized online storefront and admin portal.',
    implementation:
      'Built the customer storefront, administrative dashboard for inventory and order status updates, MongoDB persistence, and Vercel deployment.',
    contribution:
      'Designed and built the storefront UI, admin order/inventory dashboard, MongoDB backend integration, and Vercel deployment setup.',
    techTags: ['React', 'Node.js', 'MongoDB', 'Tailwind CSS', 'Vercel'],
    status: 'Completed',
    githubRepo: 'KVN-tea-powder',
    githubUrl: 'https://github.com/kavinash008/KVN-tea-powder',
    liveDemoUrl: 'https://kvnteapowder.vercel.app/',
    thumbnailUrl: '/assets/projects/kvn-tea-powder-cover.png.png',
    thumbnailAlt: 'KVN Tea Powder authentic tea e-commerce cover',
    highlights: [
      'Clean product presentation with package weight options',
      'Dedicated admin dashboard for daily operations',
      'Inventory management and real-time stock controls',
      'Order management workflow backed by MongoDB on Vercel',
    ],
    architecture: [
      'React frontend for customer catalog and admin panel',
      'Express / serverless API routes with MongoDB database',
      'Deployed on Vercel with persistent order tracking',
    ],
    statusNote: 'Completed and deployed live on Vercel.',
  },
  {
    id: 'laia-foundation',
    number: '05',
    name: 'LAIA Foundation',
    discipline: 'app-dev',
    category: 'Web & Mobile Operations App',
    overview:
      'A real-world attendance management application built for multi-centre tutoring operations, teachers, and coordinators.',
    purpose:
      'Replaces paper attendance registers across multiple centres with synchronized tracking, role-based access, and instant spreadsheet exports.',
    implementation:
      'Built with Firebase for real-time data sync and authentication, role-specific teacher/coordinator workflows, and Excel report generation.',
    contribution:
      'Developed the multi-centre attendance UI, Firebase integration, role-based access flows, and Excel reporting exports.',
    techTags: ['React', 'Firebase', 'Role-Based Access', 'Excel Exports', 'Capacitor'],
    status: 'Completed',
    githubRepo: 'Tution-attendance-app',
    githubUrl: 'https://github.com/kavinash008/Tution-attendance-app',
    thumbnailUrl: '/assets/projects/laia-foundation-cover.png.png',
    thumbnailAlt: 'LAIA Foundation multi-centre attendance management cover',
    highlights: [
      'Firebase integration for real-time attendance records',
      'Multi-centre attendance tracking across batches',
      'Role-based access for teachers and coordinators',
      'Structured reporting and downloadable Excel exports',
    ],
    architecture: [
      'React interface with role-based teacher and coordinator views',
      'Firebase backend for multi-centre synchronization',
      'Client-side spreadsheet export module',
    ],
    statusNote: 'Completed and actively maintained in repository.',
  },
  {
    id: 'urban-air-quality',
    number: '06',
    name: 'Urban Air Quality Assistant',
    discipline: 'web-dev',
    category: 'Deployed Web Application',
    overview:
      'A deployed web application providing clear air quality readings and actionable environmental guidance.',
    purpose:
      'Makes local air quality metrics easy to inspect and understand through a clean, responsive web interface.',
    implementation:
      'Built and deployed a live web interface that surfaces air quality indicators and practical guidance on Vercel.',
    contribution:
      'Designed the interface, integrated environmental data views, and deployed the production build on Vercel.',
    techTags: ['React', 'TypeScript', 'REST API', 'Tailwind CSS', 'Vercel'],
    status: 'Completed',
    githubUrl: 'https://github.com/kavinash008',
    liveDemoUrl: 'https://urbanairquality.vercel.app',
    thumbnailUrl: '/assets/projects/urban-air-quality-cover.png.png',
    thumbnailAlt: 'Urban Air Quality Assistant environmental intelligence cover',
    highlights: [
      'Live deployed web application on Vercel',
      'Clear presentation of air quality levels and guidance',
      'Responsive layout built for both desktop and mobile screens',
    ],
    statusNote: 'Live deployment available at urbanairquality.vercel.app.',
  },
];

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    period: '2024–2025',
    title: 'Academic Foundation & Programming Start',
    focus: 'Core Fundamentals',
    points: [
      'Began B.E. Computer Science and Engineering studies at Karpaga Vinayaga College of Engineering and Technology.',
      'Built foundational programming fluency in C, C++, Python, HTML, and CSS.',
    ],
    technologies: ['C', 'C++', 'Python', 'HTML', 'CSS'],
  },
  {
    period: '2025–2026',
    title: 'Technical Skill Growth & College Participation',
    focus: 'Applied Learning',
    points: [
      'Expanded from coursework into JavaScript, React, and full-stack web fundamentals.',
      'Participated actively in college technical events, paper presentations, and design competitions.',
    ],
    technologies: ['JavaScript', 'React', 'Node.js', 'UI/UX Design'],
  },
  {
    period: '2026',
    title: 'Practical Products, AI Apps & Founding ORYNEX',
    focus: 'Building & Entrepreneurship',
    points: [
      'Built practical software projects including KVN Tea Powder, LAIA Foundation, FitPulse, and Urban Air Quality Assistant.',
      'Developed AI-powered applications and prototypes such as Civic AI and the ORYNEX AI Virtual Receptionist.',
      'Started ORYNEX with co-founder Shivaguru to build websites, apps, automation, and digital design solutions.',
    ],
    technologies: ['React', 'Firebase', 'MongoDB', 'Capacitor', 'Gemini API', 'ElevenLabs'],
  },
  {
    period: '2027 onwards',
    title: 'Software Engineering, AI & Scalable Products',
    focus: 'Future Direction',
    points: [
      'Deepening expertise in software development, AI engineering, and mobile application architecture.',
      'Targeting software development internships and building reliable, scalable digital products.',
    ],
    technologies: ['Full-Stack Systems', 'AI Engineering', 'Android / Mobile', 'Automation'],
  },
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    title: '1st Place — Website Development Event',
    year: '2026',
    category: 'Competition',
    description:
      'Won first place for designing and building a responsive, well-structured website during the 2026 technical event.',
  },
  {
    title: '3rd Place — Loyola Paper Presentation',
    year: '2026',
    category: 'Technical Presentation',
    description:
      'Awarded third place at the Loyola Paper Presentation for presenting technical concepts with clarity and structure.',
  },
  {
    title: '2nd Place — Poster Making',
    year: '2025–2026',
    category: 'Design',
    description:
      'Earned second place in poster making for visual hierarchy, composition, and clear communication.',
  },
  {
    title: 'Prompt War — Top 10/20, Round 2',
    year: '2026',
    category: 'AI & Prompting',
    description:
      'Advanced to Round 2 and placed among the Top 10/20 participants in the Prompt War competitive AI prompting event.',
  },
];

export const ORYNEX_INFO = {
  name: 'ORYNEX',
  tagline: 'A developing digital solutions venture building practical web, mobile, AI, and design systems.',
  founder: 'Kavinash K',
  coFounder: 'Shivaguru',
  services: [
    {
      title: 'Website Development',
      description: 'Custom, responsive websites and storefronts tailored for clarity, speed, and mobile usability.',
    },
    {
      title: 'Application Development',
      description: 'Web and Android applications built with React, Capacitor, Firebase, and structured backends.',
    },
    {
      title: 'Business Automation',
      description: 'Practical workflow automation that reduces repetitive manual data entry and enquiry handling.',
    },
    {
      title: 'AI Integrations',
      description: 'Focused generative AI tools and virtual receptionist prototypes grounded in real business data.',
    },
    {
      title: 'Presentations and Digital Design',
      description: 'Clean pitch decks, event posters, UI/UX concepts, and cohesive digital brand assets.',
    },
  ],
  selectedWork: [
    {
      title: 'KVN Tea Powder Storefront',
      category: 'E-Commerce & Admin System',
      url: 'https://kvnteapowder.vercel.app/',
    },
    {
      title: 'ORYNEX AI Virtual Receptionist',
      category: 'AI Voice & Enquiry Prototype',
      url: '#projects',
    },
    {
      title: 'LAIA Foundation Attendance App',
      category: 'Multi-Centre Operations Tool',
      url: 'https://github.com/kavinash008/Tution-attendance-app',
    },
  ],
};

export const ENQUIRY_CONFIG = {
  projectTypes: [
    'Website',
    'Web Application',
    'Android Application',
    'AI Integration',
    'Business Automation',
    'UI/UX Design',
    'Presentation / Creative Design',
    'Other',
  ],
  budgetRangesINR: [
    { label: 'Under ₹10,000', note: 'Small landing page, poster, or presentation' },
    { label: '₹10,000 – ₹25,000', note: 'Custom website or focused utility' },
    { label: '₹25,000 – ₹50,000', note: 'Full-stack web app or mobile prototype' },
    { label: '₹50,000+', note: 'Multi-module application or AI automation' },
    { label: 'Flexible / Let’s discuss', note: 'Open to scoping based on requirements' },
  ],
  timelines: [
    'Immediately',
    'Within one month',
    '1–3 months',
    'Flexible',
    'Just exploring',
  ],
  clientTypes: [
    'Individual',
    'Startup',
    'Small business',
    'Established company',
    'College / Institution',
  ],
};
