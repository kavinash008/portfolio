export interface Project {
  id: string;
  name: string;
  shortDescription: string;
  fullDescription: string;
  problemAddressed: string;
  myContribution: string;
  techTags: string[];
  status: 'Completed' | 'In Development' | 'Prototype';
  githubRepo?: string;
  githubUrl: string;
  liveDemoUrl?: string;
  featured?: boolean;
  category: 'Web Application' | 'AI / Civic System' | 'IoT & Embedded';
  highlights: string[];
  architecture?: string[];
  systemFlow?: string[];
  statusNote: string;
}

export interface SkillCategory {
  title: string;
  categoryKey: string;
  description: string;
  skills: {
    name: string;
    level: 'Comfortable' | 'Working Knowledge' | 'Learning' | 'Exploring';
    notes?: string;
  }[];
}

export interface JourneyMilestone {
  year: string;
  title: string;
  phase: string;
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
  identityLine: 'Computer Science Engineering Student & Full-Stack Developer',
  role: 'Computer Science Engineering Student',
  headline: 'Building practical web applications and embedded hardware solutions.',
  description:
    'Third-year Computer Science Engineering student with hands-on experience building full-stack web applications, microcontroller firmware (ESP32), and structured AI workflows. I prioritize clean code architecture, real problem-solving, and dependable user experiences.',
  supportingText:
    'Focused on React, TypeScript, Node.js, and IoT sensor integration for campus and civic systems.',
  about: [
    'I am a Computer Science Engineering undergraduate who learns best by designing and building functional systems.',
    'My coursework and independent projects span modern web engineering, backend APIs, and hardware-software interfacing with ESP32 microcontrollers. Rather than working solely with theory, I build prototypes that address everyday friction—from campus maintenance reporting to agricultural spray automation.',
    'I focus on writing readable code, understanding full lifecycle system requirements, and steadily refining my software craftsmanship.',
  ],
  email: 'kavinashk008@gmail.com',
  githubUrl: 'https://github.com/kavinash008',
  linkedinUrl: 'https://www.linkedin.com/in/kavinash-k-859574380',
  instagramUrl: 'https://www.instagram.com/_kavin_201',
  location: 'Tamil Nadu, India',
  education: 'B.E. Computer Science and Engineering',
  footerQuote: 'Designed with architectural precision, grounded in practical software engineering.',
};

export const PROJECTS_DATA: Project[] = [
  {
    id: 'civicai',
    name: 'CIVICAI',
    shortDescription:
      'Municipal grievance classification and triage pipeline designed to prioritize citizen complaints by safety urgency and target department.',
    fullDescription:
      'CIVICAI is an architectural prototype that parses unstructured citizen grievances, identifies the relevant municipal department, computes urgency metrics from environmental and safety hazard tokens, and assigns algorithmic SLA response windows.',
    problemAddressed:
      'Standard grievance portals often queue submissions chronologically, delaying critical hazards like high-voltage line damage or main water bursts behind routine administrative maintenance.',
    myContribution:
      'Designed the 7-step triage pipeline, authored the severity and urgency classification heuristics, and developed the interactive simulation interface to evaluate custom inputs in real time.',
    techTags: ['TypeScript', 'React', 'Python', 'REST API', 'NLP Heuristics'],
    status: 'Prototype',
    githubUrl: 'https://github.com/kavinash008',
    featured: true,
    category: 'AI / Civic System',
    statusNote:
      'Architectural prototype and interactive demonstration. Not connected to active municipal dispatch systems.',
    highlights: [
      'Automated routing across municipal jurisdictions (Water, Electrical, Roads, Environmental)',
      'Algorithmic severity assessment (0–100 scale) based on hazard severity and proximity tokens',
      'Target SLA calculation ranging from 90 minutes to 5 working days',
      'Interactive testing harness with preset emergency scenarios and custom text evaluation',
    ],
    architecture: [
      'Unstructured citizen grievance input ingestion',
      'Semantic keyword and risk token extraction',
      'Department mapping matrix',
      'Severity assessment & Priority coefficient scoring (Urgency × Impact)',
      'SLA calculation and escalation routing output',
    ],
    systemFlow: [
      'Citizen Complaint',
      'Analysis Engine',
      'Category Detection',
      'Severity Assessment',
      'Priority Scoring',
      'Department Routing',
      'Action & SLA Target',
    ],
  },
  {
    id: 'campus-one-ai',
    name: 'Campus-one-ai',
    shortDescription:
      'Multi-role college portal connecting students, faculty, and administrators with modules for campus resource management.',
    fullDescription:
      'A full-stack web portal providing tailored dashboard views for students, faculty, and administrators. Consolidates academic notices, service tickets, and campus sustainability metrics into a unified interface.',
    problemAddressed:
      'Campus notices, equipment requests, and department inquiries are often fragmented across physical notice boards and disconnected spreadsheets, causing administrative delays.',
    myContribution:
      'Built the responsive React frontend interfaces, designed role-based access control flows, and connected Express REST endpoints backed by MongoDB document collections.',
    techTags: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS'],
    status: 'In Development',
    githubRepo: 'Campus-one-ai',
    githubUrl: 'https://github.com/kavinash008/Campus-one-ai',
    featured: true,
    category: 'Web Application',
    statusNote: 'Active repository on GitHub with working role-based views and modular backend routes.',
    highlights: [
      'Role-based dashboards for students, faculty, and college administrators',
      'Resource and sustainability tracking views',
      'Centralized academic notices and service request pipelines',
    ],
    architecture: [
      'React frontend with role-guarded views',
      'Node.js & Express RESTful API routing',
      'MongoDB schemas for users, announcements, and requests',
    ],
  },
  {
    id: 'college-portal',
    name: 'College-portal',
    shortDescription:
      'Campus service desk and facility maintenance tracking application with lifecycle issue resolution workflows.',
    fullDescription:
      'A web-based service desk enabling students and staff to submit facility, lab, or hostel maintenance requests and track resolution status through verifiable lifecycle states.',
    problemAddressed:
      'Lack of transparency in campus maintenance requests led to lost tickets and unclear accountability between students and facility managers.',
    myContribution:
      'Built the ticket submission forms, status progression tables, and backend SQL query handlers for status updates and administrative remarks.',
    techTags: ['JavaScript', 'HTML5', 'CSS3', 'Node.js', 'Express', 'SQL'],
    status: 'Completed',
    githubRepo: 'College-portal',
    githubUrl: 'https://github.com/kavinash008/College-portal',
    featured: false,
    category: 'Web Application',
    statusNote: 'Completed academic project with full source code available on GitHub.',
    highlights: [
      'Structured complaint filing with category and priority tags',
      'Three-stage issue lifecycle: Pending, Under Review, Resolved',
      'Staff administration panel for status remarks and ticket resolution',
    ],
  },
  {
    id: 'pesticide-rover',
    name: 'Intelligent Pesticide Sprinkler Rover',
    shortDescription:
      'ESP32-driven agricultural rover prototype for targeted pesticide application and remote obstacle-aware navigation.',
    fullDescription:
      'A hardware rover prototype integrating an ESP32 microcontroller, DC geared motors, an L298N dual H-bridge motor driver, ultrasonic distance sensors, and a 5V relay-switched diaphragm pump to demonstrate targeted agricultural spraying.',
    problemAddressed:
      'Manual chemical spraying exposes agricultural workers to toxic fumes and frequently causes overspraying, soil degradation, and chemical waste.',
    myContribution:
      'Wrote the embedded C++ control firmware for the ESP32, soldered sensor circuits, calibrated ultrasonic distance sensing thresholds, and wired the pump relay circuit.',
    techTags: ['ESP32', 'Embedded C++', 'Ultrasonic Sensors', 'L298N Driver', 'Relay Module'],
    status: 'Prototype',
    githubUrl: 'https://github.com/kavinash008',
    featured: true,
    category: 'IoT & Embedded',
    statusNote: 'Tested in laboratory demonstration environments with physical obstacle navigation.',
    highlights: [
      'ESP32 Wi-Fi remote directional drive interface',
      'Ultrasonic distance sensing for front obstruction detection',
      'Relay-actuated spray pump for measured liquid delivery',
      'Modular 4-wheel chassis with dual H-bridge motor driver',
    ],
    architecture: [
      'ESP32 microcontroller running real-time control loop',
      'L298N motor driver powering 4 DC geared motors',
      'HC-SR04 ultrasonic sensor for proximity boundary checking',
      'Optocoupled 5V relay module driving spray pump',
    ],
  },
  {
    id: 'e-commerce-website2',
    name: 'Tea Powder E-Commerce Website',
    shortDescription:
      'Responsive web storefront for browsing tea varieties, selecting packaging weights, and managing an active shopping cart.',
    fullDescription:
      'A frontend e-commerce web application created for regional tea suppliers, featuring a product catalog with blend descriptions, quantity adjustments, and persistent cart calculations.',
    problemAddressed:
      'Small regional producers required a clean, mobile-accessible online catalog to eliminate manual phone order errors.',
    myContribution:
      'Built the product listing interface, implemented client-side state management for the shopping cart with LocalStorage backup, and optimized layout responsiveness.',
    techTags: ['React', 'JavaScript', 'HTML5', 'CSS3', 'LocalStorage'],
    status: 'Completed',
    githubRepo: 'e-commerce-website2',
    githubUrl: 'https://github.com/kavinash008/e-commerce-website2',
    featured: false,
    category: 'Web Application',
    statusNote: 'Complete and published on GitHub.',
    highlights: [
      'Product catalog with weight-tier pricing options',
      'Dynamic shopping cart recalculating subtotals in real time',
      'Persistent cart state using browser LocalStorage',
    ],
  },
  {
    id: 'tution-attendance-app',
    name: 'Tuition Attendance Application',
    shortDescription:
      'Browser-based utility for private educators to record daily student attendance and inspect attendance records.',
    fullDescription:
      'A focused web application built for private tutoring centers to streamline student roll calls, compute monthly attendance ratios, and eliminate manual register calculations.',
    problemAddressed:
      'Paper attendance registers often cause calculation errors and require time-consuming manual aggregation at the end of each month.',
    myContribution:
      'Designed the student batch roster interface, toggle controls for present/absent markings, and browser storage persistence.',
    techTags: ['JavaScript', 'HTML5', 'CSS3', 'LocalStorage'],
    status: 'Completed',
    githubRepo: 'Tution-attendance-app',
    githubUrl: 'https://github.com/kavinash008/Tution-attendance-app',
    featured: false,
    category: 'Web Application',
    statusNote: 'Complete and available on GitHub.',
    highlights: [
      'One-tap attendance marking per student',
      'Automatic calculation of attendance percentage per student',
      'Client-side persistence for offline-first resilience',
    ],
  },
  {
    id: 'school-students-portal-app',
    name: 'School Students Portal',
    shortDescription:
      'Multi-user academic application providing tailored interfaces for school administrators, teachers, students, and parents.',
    fullDescription:
      'A modular school communication portal that organizes daily homework postings, timetable lookups, and official school circulars into dedicated role views.',
    problemAddressed:
      'Homework updates and school announcements sent via paper diaries frequently fail to reach parents reliably.',
    myContribution:
      'Structured the role-based navigation models, dashboard views, and backend Express endpoints for publishing notices.',
    techTags: ['JavaScript', 'Node.js', 'Express', 'HTML5', 'CSS3'],
    status: 'In Development',
    githubRepo: 'School-students-portal-app',
    githubUrl: 'https://github.com/kavinash008/School-students-portal-app',
    featured: false,
    category: 'Web Application',
    statusNote: 'Core server routes and dashboard layouts committed on GitHub.',
    highlights: [
      'Dedicated views for admin, teacher, student, and parent roles',
      'Daily homework board and timetable lookup modules',
      'Centralized school notice publication interface',
    ],
  },
  {
    id: 'photo-booth',
    name: 'College Event Photo Booth',
    shortDescription:
      'Webcam snapshot web application featuring custom symposium frame compositing and instant client-side PNG export.',
    fullDescription:
      'A zero-install web application developed for college technical symposiums. Captures live camera streams via WebRTC, blends custom graphic branding frames using HTML5 Canvas, and triggers instant client-side downloads.',
    problemAddressed:
      'Organizers needed an interactive, browser-native photo kiosk that could run on standard laptops during college fests without installing native desktop software.',
    myContribution:
      'Built the WebRTC camera stream handling, designed the countdown timer workflow, composite canvas graphics rendering, and PNG export function.',
    techTags: ['HTML5 Canvas', 'WebRTC MediaStream', 'JavaScript', 'CSS3'],
    status: 'Completed',
    githubRepo: 'Photo-booth',
    githubUrl: 'https://github.com/kavinash008/Photo-booth',
    featured: false,
    category: 'Web Application',
    statusNote: 'Successfully operated during campus symposium events. Source code available on GitHub.',
    highlights: [
      'Live camera preview using browser MediaStream API',
      'Composite graphic overlay rendering with HTML5 Canvas',
      'Instant local PNG generation and download without server uploads',
    ],
  },
  {
    id: 'weather-dashboard',
    name: 'Weather Information Dashboard',
    shortDescription:
      'Asynchronous weather dashboard querying public meteorological APIs to display current metrics and short-term forecasts.',
    fullDescription:
      'A client-side web utility that fetches and formats temperature, humidity, wind velocity, and forecast conditions for user-specified global cities.',
    problemAddressed:
      'Built as an exercise in robust asynchronous REST API handling, handling network timeouts, and providing informative error states for invalid location queries.',
    myContribution:
      'Wrote the asynchronous fetch requests, search input validation logic, and responsive metric presentation cards.',
    techTags: ['JavaScript', 'REST API', 'HTML5', 'CSS Grid'],
    status: 'Completed',
    githubUrl: 'https://github.com/kavinash008',
    featured: false,
    category: 'Web Application',
    statusNote: 'Complete and published on GitHub.',
    highlights: [
      'Asynchronous REST API querying with dynamic parameter parsing',
      'Visual weather metric cards (temperature, humidity, wind)',
      'Graceful fallbacks and descriptive error messaging for invalid searches',
    ],
  },
];

export const SKILLS_CATEGORIES: SkillCategory[] = [
  {
    title: 'Programming Languages',
    categoryKey: 'programming',
    description: 'Foundational languages used for core coursework, algorithms, and application backends.',
    skills: [
      { name: 'C', level: 'Comfortable', notes: 'Pointers, dynamic memory management, foundational data structures' },
      { name: 'C++', level: 'Comfortable', notes: 'Object-oriented programming, standard template library, embedded firmware' },
      { name: 'JavaScript (ES6+)', level: 'Comfortable', notes: 'Asynchronous patterns, DOM APIs, modern client frameworks' },
      { name: 'Python', level: 'Working Knowledge', notes: 'Scripting, backend utilities, data formatting, prototyping' },
      { name: 'TypeScript', level: 'Working Knowledge', notes: 'Static type checking, interfaces, strict configuration' },
    ],
  },
  {
    title: 'Web & Full-Stack',
    categoryKey: 'web',
    description: 'Technologies used to design and develop responsive frontend interfaces and servers.',
    skills: [
      { name: 'React', level: 'Working Knowledge', notes: 'Functional components, hooks, custom state management' },
      { name: 'Node.js & Express', level: 'Working Knowledge', notes: 'RESTful API routing, middleware, CORS, JSON parsing' },
      { name: 'HTML5 & CSS3', level: 'Comfortable', notes: 'Semantic markup, Flexbox, CSS Grid, responsive design' },
      { name: 'Tailwind CSS', level: 'Working Knowledge', notes: 'Utility-first styling, design system tokens, responsive modifiers' },
      { name: 'Next.js', level: 'Learning', notes: 'Server components, app router, static generation' },
    ],
  },
  {
    title: 'Backend & Databases',
    categoryKey: 'backend',
    description: 'Data storage engines and server-side utilities for persistent applications.',
    skills: [
      { name: 'MongoDB', level: 'Working Knowledge', notes: 'Document schemas, Mongoose ODM, CRUD operations' },
      { name: 'SQL & MySQL', level: 'Working Knowledge', notes: 'Relational queries, primary/foreign keys, joins, indexing' },
      { name: 'Firebase', level: 'Working Knowledge', notes: 'Firestore, Authentication, client SDK setup' },
      { name: 'Supabase', level: 'Learning', notes: 'PostgreSQL tables, row-level security, auth integration' },
    ],
  },
  {
    title: 'IoT & Hardware',
    categoryKey: 'iot',
    description: 'Microcontrollers, sensors, and electronic actuation circuits for physical computing.',
    skills: [
      { name: 'ESP32 Microcontroller', level: 'Working Knowledge', notes: 'GPIO management, Wi-Fi networking, PWM motor control' },
      { name: 'Ultrasonic Sensors (HC-SR04)', level: 'Comfortable', notes: 'Distance calculations, obstacle proximity triggers' },
      { name: 'Motor Drivers (L298N)', level: 'Comfortable', notes: 'H-bridge DC motor control, directional steering' },
      { name: 'Relay Modules', level: 'Comfortable', notes: 'Low-voltage digital switching of high-power liquid pumps' },
    ],
  },
  {
    title: 'Developer Tools',
    categoryKey: 'tools',
    description: 'Tooling, version control, and development environments used daily.',
    skills: [
      { name: 'Git & GitHub', level: 'Comfortable', notes: 'Branching, commits, pull requests, repository maintenance' },
      { name: 'VS Code', level: 'Comfortable', notes: 'Extensions, debugging, terminal integration' },
      { name: 'Vite', level: 'Working Knowledge', notes: 'Fast development server, rollup build configuration' },
      { name: 'Android Studio', level: 'Learning', notes: 'Android SDK, emulator configuration, Gradle builds' },
    ],
  },
  {
    title: 'Applied AI & Workflows',
    categoryKey: 'ai',
    description: 'Tools and methods for integrating AI capabilities into software solutions.',
    skills: [
      { name: 'Structured Prompting', level: 'Working Knowledge', notes: 'Deterministic output formatting, task decomposition' },
      { name: 'Gemini API Integration', level: 'Working Knowledge', notes: 'Text generation, structured JSON response schemas' },
      { name: 'Civic Grievance Triage', level: 'Exploring', notes: 'Heuristic keyword extraction and emergency classification' },
    ],
  },
];

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    year: '2023',
    title: 'Core Foundations & Programming Fundamentals',
    phase: 'Academic Foundations',
    description:
      'Began Computer Science and Engineering coursework. Focused on core programming foundations in C and C++, understanding memory pointers, fundamental data structures, algorithms, and modular procedural logic.',
    keyProjects: ['CLI Utilities', 'Data Structure Implementations', 'Coursework Projects'],
    technologies: ['C', 'C++', 'Algorithms', 'Data Structures', 'Linux Basics'],
  },
  {
    year: '2024',
    title: 'Web Engineering & Practical Utilities',
    phase: 'Client-Side & Full-Stack Prototyping',
    description:
      'Expanded from terminal programs to interactive web applications. Built practical solutions for immediate campus and local problems, including an attendance management utility, an e-commerce catalog, and a symposium camera kiosk.',
    keyProjects: ['Tuition Attendance App', 'Tea Powder Storefront', 'College Event Photo Booth'],
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'HTML5 Canvas', 'WebRTC', 'LocalStorage'],
  },
  {
    year: '2025',
    title: 'Hardware Interfacing & Multi-Role Systems',
    phase: 'Physical Computing & Architecture',
    description:
      'Combined software with physical microcontrollers. Built an ESP32-powered agricultural sprayer rover prototype. Concurrently developed multi-tier web applications featuring role-based dashboards and SQL/NoSQL databases.',
    keyProjects: ['Intelligent Pesticide Sprinkler Rover', 'College-portal', 'Campus-one-ai'],
    technologies: ['ESP32', 'Embedded C++', 'Node.js', 'Express', 'SQL', 'MongoDB'],
  },
  {
    year: '2026',
    title: 'Advanced Full-Stack, AI Workflows & Production Polish',
    phase: 'Current Focus',
    description:
      'Refining web applications with React, TypeScript, and modern styling architectures. Exploring AI-assisted application logic such as the CIVICAI emergency triage pipeline, with an emphasis on production performance, accessibility, and clean design.',
    keyProjects: ['CIVICAI Triage Pipeline', 'Portfolio Architecture', 'Campus-one-ai Refinements'],
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'REST APIs', 'Performance Tuning'],
  },
];
