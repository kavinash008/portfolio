export interface Project {
  id: string;
  name: string;
  overview: string;
  purpose: string;
  implementation: string;
  techTags: string[];
  status: 'Completed' | 'In Progress' | 'Prototype';
  githubRepo?: string;
  githubUrl: string;
  liveDemoUrl?: string;
  thumbnailUrl?: string;
  thumbnailAlt?: string;
  featured?: boolean;
  category: 'Web Application' | 'AI / Civic Concept' | 'Embedded Systems';
  highlights: string[];
  architecture?: string[];
  systemFlow?: string[];
  statusNote: string;
}

export interface SkillCategory {
  title: string;
  categoryKey: string;
  stage: 'Currently Working With' | 'Learning' | 'Exploring';
  description: string;
  skills: {
    name: string;
    context: string;
  }[];
}

export interface Achievement {
  title: string;
  category: 'Competition' | 'Certification';
  context: string;
  durationOrYear: string;
  details: string;
  topics: string[];
}

export interface JourneyMilestone {
  year: string;
  title: string;
  stage: string;
  description: string;
  keyProjects: string[];
  technologies: string[];
}

export const RESUME_CONFIG = {
  fileName: 'Kavinash_K_Resume.pdf',
  path: '/Kavinash_K_Resume.pdf',
  isAvailable: true,
  lastUpdated: 'November 2026',
};

export const PERSONAL_INFO = {
  name: 'Kavinash K',
  shortName: 'Kavinash',
  identityLine: 'B.E. Computer Science & Engineering · Software & Web Development',
  role: 'Computer Science Engineering Student',
  college: 'Karpaga Vinayaga College of Engineering and Technology',
  collegeShort: 'KVCET',
  year: 'Second Year',
  headline: 'Building dependable web applications and practical software systems.',
  description:
    'I am a second-year Computer Science and Engineering student at Karpaga Vinayaga College of Engineering and Technology. My work focuses on full-stack web development, structured AI workflows, and microcontroller-based automation.',
  supportingText:
    'Focused on writing clean, maintainable code and turning real-world requirements into working applications.',
  about: [
    'I am a second-year B.E. Computer Science and Engineering student developing foundational software engineering skills through coursework and hands-on projects.',
    'Rather than stopping at classroom theory, I build applications that address everyday operational needs—including an e-commerce storefront with order management, a multi-centre attendance tracker, and an ESP32-controlled agricultural rover.',
    'My current focus is strengthening my command of React, Node.js, and Python while learning how AI tools and prompt engineering can be integrated reliably into everyday software.',
  ],
  phone: '+91 6383050287',
  phoneFormatted: '+91 63830 50287',
  phoneTel: 'tel:+916383050287',
  whatsappUrl: 'https://wa.me/916383050287?text=Hello%20Kavinash,%20I%20visited%20your%20portfolio.',
  email: 'kavinashk008@gmail.com',
  githubUrl: 'https://github.com/kavinash008',
  linkedinUrl: 'https://www.linkedin.com/in/kavinash-k-859574380',
  instagramUrl: 'https://www.instagram.com/_kavin_201',
  location: 'Tamil Nadu, India',
  education: 'B.E. Computer Science and Engineering',
  footerQuote: 'Computer Science & Engineering Student · Focused on practical software development.',
};

export const CORE_STRENGTHS = [
  {
    title: 'Communication',
    description: 'Explaining technical choices and project status clearly to teammates and reviewers.',
  },
  {
    title: 'Team Collaboration',
    description: 'Working steadily within student project groups on shared repositories and task splits.',
  },
  {
    title: 'Problem Solving',
    description: 'Breaking down functional requirements into structured, testable steps.',
  },
  {
    title: 'Creative Thinking',
    description: 'Designing straightforward interfaces and practical workflows for everyday tools.',
  },
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    title: '1st Place — Website Creation',
    category: 'Competition',
    context: 'Web Design & Development Event',
    durationOrYear: '2025',
    details:
      'Awarded first place for building a responsive, structured web interface within event time constraints.',
    topics: ['HTML', 'CSS', 'JavaScript', 'Responsive Layout'],
  },
  {
    title: 'ADPP — C, C++, and Python',
    category: 'Certification',
    context: 'Advanced Diploma in Professional Programming',
    durationOrYear: '3 Months · 2024',
    details:
      'Completed a three-month structured programming course covering procedural C, object-oriented C++, and Python fundamentals.',
    topics: ['C', 'C++', 'Python', 'Data Structures'],
  },
];

export const PROJECTS_DATA: Project[] = [
  {
    id: 'kvn-tea-powder',
    name: 'KVN Tea Powder',
    overview:
      'An e-commerce web application with a customer storefront and an administrative order management panel.',
    purpose:
      'Replaces manual phone and paper order tracking for a regional tea seller with a structured online catalog and order queue.',
    implementation:
      'Built the product catalog with weight selection, client-side cart calculation, and an admin view for updating order fulfillment stages.',
    techTags: ['React', 'JavaScript', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS'],
    status: 'Completed',
    githubRepo: 'KVN-tea-powder',
    githubUrl: 'https://github.com/kavinash008/KVN-tea-powder',
    featured: true,
    category: 'Web Application',
    statusNote: 'Completed project; source code available in kavinash008/KVN-tea-powder.',
    highlights: [
      'Product catalog with package weight selection and pricing',
      'Shopping cart with live subtotal and quantity updates',
      'Admin panel for reviewing incoming orders and updating status',
    ],
    architecture: [
      'React frontend for storefront and admin views',
      'Express REST routes for products and order records',
      'MongoDB collections for persistent order storage',
    ],
  },
  {
    id: 'civicai',
    name: 'CIVICAI',
    overview:
      'A prototype workflow for classifying municipal complaints and estimating urgency before department routing.',
    purpose:
      'Addresses the delay caused when standard civic portals process safety hazards in simple chronological order behind routine maintenance.',
    implementation:
      'Designed the seven-stage triage flow, wrote the keyword-based severity scoring rules, and built the interactive simulator shown above.',
    techTags: ['React', 'TypeScript', 'Python', 'Prompt Engineering', 'REST API'],
    status: 'Prototype',
    githubUrl: 'https://github.com/kavinash008',
    featured: true,
    category: 'AI / Civic Concept',
    statusNote: 'Interactive concept prototype; not connected to live municipal infrastructure.',
    highlights: [
      'Automated department mapping across water, electrical, roads, and sanitation',
      'Rule-assisted severity scoring from 0 to 100',
      'Suggested response window assignment based on hazard indicators',
    ],
    architecture: [
      'Complaint text ingestion and keyword extraction',
      'Department classification mapping',
      'Severity scoring and suggested SLA calculation',
    ],
  },
  {
    id: 'laia-foundation',
    name: 'LAIA Foundation',
    overview:
      'A multi-centre attendance management web application built for tracking student presence across tutoring batches.',
    purpose:
      'Eliminates manual paper register calculations for private tutors managing multiple student groups.',
    implementation:
      'Developed the batch roster interface, daily present/absent toggle controls, and browser storage persistence for immediate use.',
    techTags: ['JavaScript', 'HTML', 'CSS', 'LocalStorage'],
    status: 'Completed',
    githubRepo: 'Tution-attendance-app',
    githubUrl: 'https://github.com/kavinash008/Tution-attendance-app',
    featured: true,
    category: 'Web Application',
    statusNote: 'Completed utility; source code available in kavinash008/Tution-attendance-app.',
    highlights: [
      'Quick daily present/absent marking by batch',
      'Automatic attendance count summaries per student',
      'Client-side persistence for offline-friendly operation',
    ],
  },
  {
    id: 'campus-one-ai',
    name: 'CampusOne AI',
    overview:
      'A multi-role campus management platform providing separate views for students, faculty, and administrators.',
    purpose:
      'Centralizes campus announcements, student requests, and sustainability tracking in one web interface.',
    implementation:
      'Created the role-based dashboard layouts in React and connected Express API routes to MongoDB collections.',
    techTags: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS'],
    status: 'In Progress',
    githubRepo: 'Campus-one-ai',
    githubUrl: 'https://github.com/kavinash008/Campus-one-ai',
    featured: true,
    category: 'Web Application',
    statusNote: 'In active development; core role views are available on GitHub.',
    highlights: [
      'Distinct navigation flows for student, faculty, and admin accounts',
      'Campus resource and sustainability tracking views',
      'Centralized academic notices section',
    ],
    architecture: [
      'React frontend with role-guarded routes',
      'Node.js and Express REST API endpoints',
      'MongoDB schemas for user and notice records',
    ],
  },
  {
    id: 'pesticide-rover',
    name: 'Intelligent Pesticide Sprinkler Rover',
    overview:
      'An ESP32-controlled agricultural rover prototype built for remote movement and controlled liquid spraying.',
    purpose:
      'Demonstrates how low-cost microcontrollers can reduce direct chemical exposure during manual spraying.',
    implementation:
      'Wrote the C++ control firmware for the ESP32, wired the L298N motor driver and ultrasonic sensor, and configured the 5V relay pump switch.',
    techTags: ['ESP32', 'C++', 'Ultrasonic Sensor', 'L298N Driver', 'Relay Module'],
    status: 'Prototype',
    githubUrl: 'https://github.com/kavinash008',
    featured: false,
    category: 'Embedded Systems',
    statusNote: 'Hardware prototype tested in college laboratory demonstrations.',
    highlights: [
      'ESP32 Wi-Fi directional control interface',
      'Front obstacle checks via HC-SR04 ultrasonic sensor',
      'Relay-switched micro-pump for on-demand spraying',
    ],
  },
  {
    id: 'college-portal',
    name: 'College Portal',
    overview:
      'A campus service and maintenance complaint tracking application for students and staff.',
    purpose:
      'Provides a transparent record of submitted hostel and laboratory maintenance issues from filing to resolution.',
    implementation:
      'Built the complaint submission forms, status tracking table, and Express/SQL backend handlers for staff remarks.',
    techTags: ['JavaScript', 'HTML', 'CSS', 'Node.js', 'Express', 'SQL'],
    status: 'Completed',
    githubRepo: 'College-portal',
    githubUrl: 'https://github.com/kavinash008/College-portal',
    featured: false,
    category: 'Web Application',
    statusNote: 'Completed academic project; source code available on GitHub.',
    highlights: [
      'Structured ticket filing by department',
      'Three-stage tracking: Pending, In Review, Resolved',
      'Admin interface for updating status and adding remarks',
    ],
  },
  {
    id: 'photo-booth',
    name: 'College Event Photo Booth',
    overview:
      'A browser-based webcam photo booth with custom event frame overlays and instant PNG downloads.',
    purpose:
      'Gave college symposium organizers a zero-install photo kiosk that runs directly in a laptop browser.',
    implementation:
      'Implemented the WebRTC MediaStream camera preview, countdown timer, HTML5 Canvas frame compositing, and client-side PNG export.',
    techTags: ['JavaScript', 'HTML5 Canvas', 'WebRTC', 'CSS'],
    status: 'Completed',
    githubRepo: 'Photo-booth',
    githubUrl: 'https://github.com/kavinash008/Photo-booth',
    featured: false,
    category: 'Web Application',
    statusNote: 'Completed and used during a college symposium event.',
    highlights: [
      'Live webcam feed via browser MediaStream API',
      'Custom graphic frame compositing on HTML5 Canvas',
      'Direct local PNG download without server uploads',
    ],
  },
  {
    id: 'weather-dashboard',
    name: 'Weather Information Dashboard',
    overview:
      'A client-side weather dashboard that fetches current conditions and forecasts by city name.',
    purpose:
      'Built to practice asynchronous REST API requests, JSON parsing, and graceful error handling for invalid city queries.',
    implementation:
      'Wrote the fetch logic, input validation, and responsive metric cards displaying temperature, humidity, and wind speed.',
    techTags: ['JavaScript', 'REST API', 'HTML', 'CSS Grid'],
    status: 'Completed',
    githubUrl: 'https://github.com/kavinash008',
    featured: false,
    category: 'Web Application',
    statusNote: 'Completed frontend API integration exercise.',
    highlights: [
      'City search querying a public weather REST API',
      'Display of temperature, humidity, and wind metrics',
      'Clear error messaging for unknown locations',
    ],
  },
];

export const SKILLS_CATEGORIES: SkillCategory[] = [
  {
    title: 'Core Programming',
    categoryKey: 'programming',
    stage: 'Currently Working With',
    description: 'Languages used in coursework, programming certifications, and logic implementation.',
    skills: [
      { name: 'C Programming', context: 'Pointers, memory allocation, foundational data structures (ADPP)' },
      { name: 'C++ Programming', context: 'Object-oriented programming, STL, ESP32 firmware' },
      { name: 'Python', context: 'Scripting, basic data processing, prototype logic (ADPP)' },
      { name: 'JavaScript', context: 'DOM manipulation, async fetch requests, client state' },
    ],
  },
  {
    title: 'Web Development',
    categoryKey: 'web',
    stage: 'Currently Working With',
    description: 'Frontend and backend technologies used across personal and academic web projects.',
    skills: [
      { name: 'HTML & CSS', context: 'Semantic page structure, Flexbox, Grid, responsive layouts' },
      { name: 'React', context: 'Component composition, hooks, conditional views' },
      { name: 'Node.js & Express', context: 'REST route handlers, JSON APIs, basic middleware' },
      { name: 'Tailwind CSS', context: 'Utility styling and responsive layout spacing' },
      { name: 'MongoDB & SQL', context: 'Storing and querying application records' },
    ],
  },
  {
    title: 'AI Tools & Prompting',
    categoryKey: 'ai',
    stage: 'Currently Working With',
    description: 'Practical use of AI tools and structured prompting in development workflows.',
    skills: [
      { name: 'AI Tools', context: 'Code exploration, debugging assistance, rapid prototyping' },
      { name: 'Prompt Engineering', context: 'Structuring clear, deterministic instructions and schemas' },
    ],
  },
  {
    title: 'Embedded & Tools',
    categoryKey: 'tools',
    stage: 'Learning',
    description: 'Developer tools and hardware components I am actively building with and learning.',
    skills: [
      { name: 'Automation', context: 'Learning workflow scripting and API-driven task automation' },
      { name: 'Git & GitHub', context: 'Version control, branching, and repository management' },
      { name: 'ESP32 & Sensors', context: 'Ultrasonic sensors, L298N motor drivers, and relay switching' },
      { name: 'TypeScript', context: 'Learning static typing in React and Vite projects' },
    ],
  },
  {
    title: 'Areas of Interest',
    categoryKey: 'exploring',
    stage: 'Exploring',
    description: 'Topics I am currently studying and evaluating for upcoming projects.',
    skills: [
      { name: 'Civic Triage Systems', context: 'Exploring rule-based and AI-assisted complaint routing' },
      { name: 'Next.js & Supabase', context: 'Exploring server-rendered React and PostgreSQL tooling' },
    ],
  },
];

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    year: '2024',
    title: 'Programming Foundations & ADPP Certification',
    stage: 'Core Languages',
    description:
      'Completed the three-month ADPP certification in C, C++, and Python. Focused on data structures, procedural logic, and object-oriented fundamentals.',
    keyProjects: ['CLI Exercises', 'Data Structure Implementations'],
    technologies: ['C', 'C++', 'Python'],
  },
  {
    year: '2025',
    title: 'Web Applications & Symposium Recognition',
    stage: 'Applied Development',
    description:
      'Won 1st Place in the Website Creation competition. Built practical web utilities including the LAIA Foundation attendance tracker, KVN Tea Powder storefront, and the College Event Photo Booth.',
    keyProjects: ['KVN Tea Powder', 'LAIA Foundation', 'Photo Booth'],
    technologies: ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js'],
  },
  {
    year: '2025–2026',
    title: 'Hardware Prototyping & Multi-Role Systems',
    stage: 'Current Studies (II Year)',
    description:
      'Built the ESP32 Pesticide Sprinkler Rover for lab demonstration and started developing CampusOne AI and the CIVICAI triage concept while learning automation workflows.',
    keyProjects: ['Pesticide Sprinkler Rover', 'CampusOne AI', 'CIVICAI'],
    technologies: ['ESP32', 'C++', 'MongoDB', 'TypeScript', 'Prompt Engineering'],
  },
];
