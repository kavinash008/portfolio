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

export const PERSONAL_INFO = {
  name: 'KAVINASH K',
  identityLine: 'Computer Science Engineering Student | Developer | Technology Enthusiast',
  role: 'Computer Science Engineering Student & Developer',
  headline: 'Building Practical Solutions Through Technology.',
  description:
    "I'm a Computer Science Engineering student interested in software development and emerging technologies. I enjoy developing practical applications, exploring new tools and turning ideas into working projects.",
  supportingText:
    'Currently exploring web development, automation and AI-assisted application development.',
  about: [
    "I'm Kavinash, a Computer Science Engineering student who enjoys learning through building.",
    'My interests include software development, web technologies and intelligent applications. I enjoy experimenting with new tools, understanding how systems work and developing projects that solve practical problems.',
    "I'm continuously working to improve my technical abilities through hands-on projects and collaboration.",
  ],
  email: 'kavinashk008@gmail.com',
  githubUrl: 'https://github.com/kavinash008',
  linkedinUrl: 'https://www.linkedin.com/in/kavinash-k-859574380',
  instagramUrl: 'https://www.instagram.com/_kavin_201',
  location: 'Tamil Nadu, India',
  education: 'B.E. Computer Science and Engineering',
  footerQuote: 'Built with curiosity, code and practical experimentation.',
};

export const PROJECTS_DATA: Project[] = [
  {
    id: 'civicai',
    name: 'CIVICAI',
    shortDescription:
      'Prototype grievance classification and prioritization workflow designed to sort municipal complaints by urgency and department.',
    fullDescription:
      'CIVICAI is an application prototype that analyzes text-based citizen complaints, identifies the relevant municipal department, estimates urgency based on safety indicators, and assigns a priority score for routing.',
    problemAddressed:
      'Standard complaint portals often process submissions in chronological order, which can delay urgent safety hazards such as water main breaks or electrical faults behind routine maintenance requests.',
    myContribution:
      'Designed the 7-step triage workflow, implemented the classification rules and priority scoring logic, and built the interactive web interface to test different complaint scenarios.',
    techTags: ['Python', 'React', 'TypeScript', 'NLP Prompting', 'REST API'],
    status: 'Prototype',
    githubUrl: 'https://github.com/kavinash008',
    featured: true,
    category: 'AI / Civic System',
    statusNote:
      'In development as an architectural prototype and interactive demonstration. Not connected to live municipal infrastructure.',
    highlights: [
      'Automated categorization across municipal departments (water, roads, electrical, sanitation)',
      'Rule-and-keyword assisted severity scoring from 0 to 100',
      'Estimated response time assignment based on hazard level',
      'Interactive testing interface for evaluating custom complaint inputs',
    ],
    architecture: [
      'Complaint text input and preprocessing',
      'Category and hazard keyword extraction',
      'Department mapping module',
      'Priority score calculation (Urgency × Impact)',
      'Routing summary and escalation timeline view',
    ],
    systemFlow: [
      'Citizen Complaint',
      'AI Analysis',
      'Category Detection',
      'Severity Assessment',
      'Priority Score',
      'Department Routing',
      'Action / Escalation',
    ],
  },
  {
    id: 'campus-one-ai',
    name: 'Campus-one-ai',
    shortDescription:
      'Multi-role college web portal for students, faculty, and administrators with a module for campus sustainability tracking.',
    fullDescription:
      'A web portal that provides separate dashboard views for students, faculty members, and college administrators. It centralizes academic notices, resource access, and basic campus sustainability reporting.',
    problemAddressed:
      'Campus announcements, student requests, and resource tracking are often split across disconnected spreadsheets and notice boards, making coordination difficult for staff and students.',
    myContribution:
      'Built the frontend dashboard interfaces in React, structured the role-based navigation flows for student, faculty, and admin users, and connected the Express/MongoDB backend routes.',
    techTags: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS'],
    status: 'In Development',
    githubRepo: 'Campus-one-ai',
    githubUrl: 'https://github.com/kavinash008/Campus-one-ai',
    featured: true,
    category: 'Web Application',
    statusNote: 'In active development. Core role dashboards and repository structure are available on GitHub.',
    highlights: [
      'Separate views for student, faculty, and administrator roles',
      'Campus sustainability and resource usage tracking views',
      'Centralized academic announcements and schedule sections',
    ],
    architecture: [
      'React frontend with role-based component routing',
      'Node.js and Express REST API endpoints',
      'MongoDB document collections for user and notice records',
    ],
  },
  {
    id: 'college-portal',
    name: 'College-portal',
    shortDescription:
      'Campus service and complaint management web application where students can request services and track issue resolution.',
    fullDescription:
      'A web-based service desk for college students and staff to submit campus maintenance or administrative complaints and monitor their status from submission to closure.',
    problemAddressed:
      'Students lacked a transparent way to report hostel, laboratory, or classroom maintenance issues and check whether their complaint had been reviewed by staff.',
    myContribution:
      'Developed the complaint submission forms, status tracking tables, and backend route handlers for creating and updating service requests.',
    techTags: ['JavaScript', 'HTML5', 'CSS3', 'Node.js', 'Express', 'SQL'],
    status: 'Completed',
    githubRepo: 'College-portal',
    githubUrl: 'https://github.com/kavinash008/College-portal',
    featured: false,
    category: 'Web Application',
    statusNote: 'Completed academic project with full source code available on GitHub.',
    highlights: [
      'Structured ticket creation with department selection',
      'Status tracking (Pending, In Review, Resolved)',
      'Admin view for updating complaint status and adding remarks',
    ],
  },
  {
    id: 'pesticide-rover',
    name: 'Intelligent Pesticide Sprinkler Rover',
    shortDescription:
      'ESP32-based agricultural rover prototype designed for remote navigation and controlled pesticide spraying.',
    fullDescription:
      'A hardware rover prototype built around an ESP32 microcontroller, DC gear motors, ultrasonic sensors, and a relay-controlled pump to demonstrate targeted liquid spraying in agricultural test setups.',
    problemAddressed:
      'Manual backpack spraying exposes farm workers to chemical fumes and often results in uneven or excessive pesticide application.',
    myContribution:
      'Wrote the embedded C/C++ control firmware for the ESP32, wired the motor driver and ultrasonic sensor modules, and configured the relay trigger for the spray pump.',
    techTags: ['ESP32', 'C++', 'Ultrasonic Sensors', 'L298N Motor Driver', 'Relay Module'],
    status: 'Prototype',
    githubUrl: 'https://github.com/kavinash008',
    featured: true,
    category: 'IoT & Embedded',
    statusNote: 'Completed hardware prototype tested in college laboratory demonstrations.',
    highlights: [
      'ESP32 Wi-Fi control interface for directional movement',
      'Ultrasonic distance sensing for basic obstacle detection',
      'Relay-actuated micro-pump for on-demand spraying',
    ],
    architecture: [
      'ESP32 microcontroller running embedded C++ firmware',
      'Dual H-bridge motor driver controlling 4-wheel chassis',
      'Ultrasonic sensor module for front obstacle checks',
      '5V relay module switching the liquid pump circuit',
    ],
  },
  {
    id: 'e-commerce-website2',
    name: 'Tea Powder E-Commerce Website',
    shortDescription:
      'Online storefront for browsing tea powder varieties, selecting package weights, and managing a shopping cart.',
    fullDescription:
      'A frontend e-commerce web application built for ordering regional tea powder blends. Users can browse product listings, choose quantities, and review order totals in an interactive cart.',
    problemAddressed:
      'Small local tea sellers often rely on manual phone orders without a clear digital catalog showing available blends, weights, and pricing.',
    myContribution:
      'Designed the product catalog layout, implemented the client-side shopping cart logic and price calculation, and ensured responsive rendering across mobile and desktop screens.',
    techTags: ['React', 'JavaScript', 'HTML5', 'CSS3', 'LocalStorage'],
    status: 'Completed',
    githubRepo: 'e-commerce-website2',
    githubUrl: 'https://github.com/kavinash008/e-commerce-website2',
    featured: false,
    category: 'Web Application',
    statusNote: 'Completed frontend web application hosted in public GitHub repository (e-commerce-website2).',
    highlights: [
      'Product catalog with blend descriptions and weight options',
      'Interactive shopping cart with dynamic subtotal calculation',
      'Responsive layout for mobile and desktop browsing',
    ],
  },
  {
    id: 'tution-attendance-app',
    name: 'Tuition Attendance Application',
    shortDescription:
      'Lightweight web utility for private tutors to record daily student attendance and view monthly summaries.',
    fullDescription:
      'A browser-based attendance tracking tool designed for small coaching batches. It allows instructors to mark daily present/absent status and review individual student attendance records.',
    problemAddressed:
      'Private tuition teachers frequently track attendance in paper notebooks, making it tedious to calculate monthly attendance percentages or look up past dates.',
    myContribution:
      'Built the student roster interface, daily attendance toggle controls, and browser storage persistence using JavaScript, HTML, and CSS.',
    techTags: ['JavaScript', 'HTML5', 'CSS3', 'LocalStorage'],
    status: 'Completed',
    githubRepo: 'Tution-attendance-app',
    githubUrl: 'https://github.com/kavinash008/Tution-attendance-app',
    featured: false,
    category: 'Web Application',
    statusNote: 'Completed utility application available in public GitHub repository (Tution-attendance-app).',
    highlights: [
      'Quick present/absent marking for student batches',
      'Automatic calculation of attendance counts per student',
      'Client-side data persistence for immediate offline-friendly use',
    ],
  },
  {
    id: 'school-students-portal-app',
    name: 'School Students Portal',
    shortDescription:
      'Multi-user school portal connecting administrators, teachers, students, and parents for academic updates.',
    fullDescription:
      'A web portal structured around four user roles (admin, teacher, student, parent) to share class timetables, homework updates, and school announcements.',
    problemAddressed:
      'Communication between teachers and parents regarding daily homework and school notices often gets lost when relying solely on physical diaries.',
    myContribution:
      'Created the role-specific dashboard templates, navigation structure, and backend routes for posting and viewing academic updates.',
    techTags: ['JavaScript', 'Node.js', 'Express', 'HTML5', 'CSS3'],
    status: 'In Development',
    githubRepo: 'School-students-portal-app',
    githubUrl: 'https://github.com/kavinash008/School-students-portal-app',
    featured: false,
    category: 'Web Application',
    statusNote: 'In development. Core portal views and server routes are available on GitHub.',
    highlights: [
      'Role-based views for administrators, teachers, students, and parents',
      'Sections for timetable lookup and homework listings',
      'Notice board interface for school-wide circulars',
    ],
  },
  {
    id: 'photo-booth',
    name: 'College Event Photo Booth',
    shortDescription:
      'Browser-based webcam photo booth application with custom event frames and instant image download.',
    fullDescription:
      'A web application built for college symposiums and cultural events that accesses the device camera via WebRTC, applies event frame overlays on an HTML5 Canvas, and exports downloadable PNG snapshots.',
    problemAddressed:
      'Event organizers wanted a simple, zero-install digital photo booth that could run on any laptop with a webcam during college fests.',
    myContribution:
      'Implemented the WebRTC camera stream integration, HTML5 Canvas frame compositing, countdown timer, and client-side image download functionality.',
    techTags: ['HTML5 Canvas', 'WebRTC MediaStream', 'JavaScript', 'CSS3'],
    status: 'Completed',
    githubRepo: 'Photo-booth',
    githubUrl: 'https://github.com/kavinash008/Photo-booth',
    featured: false,
    category: 'Web Application',
    statusNote: 'Completed and used during a college symposium event. Source code on GitHub.',
    highlights: [
      'Live webcam preview using browser MediaStream API',
      'Custom frame overlay rendering on HTML5 Canvas',
      'Instant PNG snapshot generation and local download',
    ],
  },
  {
    id: 'weather-dashboard',
    name: 'Weather Information Dashboard',
    shortDescription:
      'Web dashboard that fetches and displays current weather conditions and short-term forecasts by city.',
    fullDescription:
      'A client-side web application that queries a public weather API to show temperature, humidity, wind speed, and upcoming forecast conditions for user-searched locations.',
    problemAddressed:
      'Built as a practical exercise in working with asynchronous REST APIs, JSON data parsing, and error handling for invalid city queries.',
    myContribution:
      'Wrote the asynchronous fetch logic, search input validation, and responsive metric cards displaying live weather parameters.',
    techTags: ['JavaScript', 'REST API', 'HTML5', 'CSS Grid'],
    status: 'Completed',
    githubUrl: 'https://github.com/kavinash008',
    featured: false,
    category: 'Web Application',
    statusNote: 'Completed frontend API integration project.',
    highlights: [
      'City search with live weather API fetching',
      'Display of temperature, humidity, and wind speed metrics',
      'Graceful error state handling for unknown locations',
    ],
  },
];

export const SKILLS_CATEGORIES: SkillCategory[] = [
  {
    title: 'Programming Languages',
    categoryKey: 'programming',
    description: 'Core languages used for coursework, data structures, and application logic.',
    skills: [
      { name: 'C', level: 'Comfortable', notes: 'Pointers, memory management, foundational data structures' },
      { name: 'C++', level: 'Comfortable', notes: 'Object-oriented programming, STL, embedded firmware' },
      { name: 'Python', level: 'Working Knowledge', notes: 'Scripting, data processing, API prototyping' },
      { name: 'JavaScript', level: 'Comfortable', notes: 'ES6+, async/await, DOM manipulation, fetch APIs' },
    ],
  },
  {
    title: 'Web Development',
    categoryKey: 'web',
    description: 'Frontend technologies for building responsive user interfaces.',
    skills: [
      { name: 'HTML5', level: 'Comfortable', notes: 'Semantic markup, forms, Canvas, and media elements' },
      { name: 'CSS3 / Tailwind CSS', level: 'Comfortable', notes: 'Responsive layouts, Flexbox, Grid, utility styling' },
      { name: 'JavaScript (Client)', level: 'Comfortable', notes: 'Event handling, browser storage, state updates' },
      { name: 'React', level: 'Working Knowledge', notes: 'Functional components, hooks, props, and state' },
      { name: 'Next.js', level: 'Learning', notes: 'App routing, server/client component patterns' },
    ],
  },
  {
    title: 'Backend & Databases',
    categoryKey: 'backend',
    description: 'Server-side runtimes and database systems used in full-stack projects.',
    skills: [
      { name: 'Node.js & Express', level: 'Working Knowledge', notes: 'REST API routes, middleware, request handling' },
      { name: 'Firebase', level: 'Working Knowledge', notes: 'Authentication and cloud database integration' },
      { name: 'Supabase', level: 'Learning', notes: 'Managed PostgreSQL and authentication workflows' },
      { name: 'MySQL', level: 'Working Knowledge', notes: 'Relational tables, SQL queries, and joins' },
      { name: 'MongoDB', level: 'Working Knowledge', notes: 'Document schemas and CRUD operations' },
    ],
  },
  {
    title: 'Developer Tools',
    categoryKey: 'tools',
    description: 'Version control, IDEs, and design tools used in daily development.',
    skills: [
      { name: 'Git & GitHub', level: 'Comfortable', notes: 'Repository management, branching, commits, pull requests' },
      { name: 'VS Code', level: 'Comfortable', notes: 'Primary code editor, debugging, and terminal workflow' },
      { name: 'Android Studio', level: 'Learning', notes: 'Mobile layout testing and emulator setup' },
      { name: 'Figma', level: 'Working Knowledge', notes: 'Interface wireframing and component layout planning' },
    ],
  },
  {
    title: 'AI & Development Tools',
    categoryKey: 'ai',
    description: 'Exploring AI APIs and modern AI-assisted workflows.',
    skills: [
      { name: 'Google AI Studio', level: 'Working Knowledge', notes: 'Prompt prototyping and structured output testing' },
      { name: 'Gemini API', level: 'Working Knowledge', notes: 'Integrating language model calls into web applications' },
      { name: 'AI-Assisted Workflows', level: 'Comfortable', notes: 'Using AI tools for debugging, code review, and iteration' },
    ],
  },
  {
    title: 'IoT & Hardware',
    categoryKey: 'iot',
    description: 'Microcontrollers and sensors used for embedded hardware prototypes.',
    skills: [
      { name: 'ESP32', level: 'Working Knowledge', notes: 'GPIO control, Wi-Fi communication, and C++ firmware' },
      { name: 'Sensors & Actuators', level: 'Working Knowledge', notes: 'Ultrasonic sensors, motor drivers, and relay modules' },
      { name: 'IoT Fundamentals', level: 'Working Knowledge', notes: 'Sensor data collection and remote device control' },
    ],
  },
];

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    year: '2023',
    phase: 'Core Programming Foundations',
    title: 'Starting Computer Science Engineering',
    description:
      'Began undergraduate studies in Computer Science Engineering. Focused on programming fundamentals in C and C++, data structures, and writing clean procedural and object-oriented code.',
    keyProjects: ['Data Structure Implementations', 'Console-Based Record Utilities'],
    technologies: ['C', 'C++', 'Data Structures', 'Linux CLI'],
  },
  {
    year: '2024',
    phase: 'Web Application Development',
    title: 'Building Practical Web Projects',
    description:
      'Transitioned from console programs to browser-based applications. Built campus utilities and client-side tools including the College Portal, Tuition Attendance App, Tea Powder E-Commerce storefront, and Event Photo Booth.',
    keyProjects: ['College-portal', 'Photo-booth', 'Tution-attendance-app', 'e-commerce-website2'],
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Node.js', 'Express', 'MySQL'],
  },
  {
    year: '2025',
    phase: 'Embedded Systems & Multi-Role Portals',
    title: 'Exploring IoT Hardware & Full-Stack Systems',
    description:
      'Combined software with hardware by building an ESP32-based pesticide sprinkler rover prototype. Continued developing multi-role web applications such as the School Students Portal.',
    keyProjects: ['Intelligent Pesticide Sprinkler Rover', 'School-students-portal-app'],
    technologies: ['ESP32', 'Embedded C++', 'Ultrasonic Sensors', 'Node.js', 'MongoDB'],
  },
  {
    year: '2026 (Present)',
    phase: 'Modern Web & AI-Assisted Applications',
    title: 'React, AI Integration & Continuous Learning',
    description:
      'Developing modern web interfaces with React and TypeScript while exploring AI-assisted application workflows through projects like CIVICAI and Campus-one-ai.',
    keyProjects: ['CIVICAI', 'Campus-one-ai', 'Personal Developer Portfolio'],
    technologies: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Gemini API'],
  },
];
