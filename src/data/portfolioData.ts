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

export interface Certification {
  title: string;
  type: 'Award' | 'Certification';
  issuer: string;
  duration?: string;
  highlight: string;
  skillsCovered: string[];
  date: string;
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
  identityLine: 'Second-Year Computer Science Engineering Student | Web, AI & Automation',
  role: 'Computer Science Engineering Student',
  college: 'Karpaga Vinayaga College of Engineering and Technology',
  collegeShort: 'KVCET',
  year: 'II Year (Second Year)',
  headline: 'Building Practical Solutions in Web Development, AI & Automation.',
  description:
    'Second-year Computer Science Engineering student at Karpaga Vinayaga College of Engineering and Technology. Passionate about building functional web applications, exploring embedded IoT systems, and experimenting with AI-driven workflows to solve real-world problems.',
  supportingText:
    'Dedicated to hands-on software development: creating full-stack portals, sensor-actuated hardware prototypes, and intelligent automation systems.',
  about: [
    'I am a second-year Computer Science Engineering student at Karpaga Vinayaga College of Engineering and Technology with a passion for learning through building.',
    'My core interests span modern web development (React, Node.js, Express), intelligent AI-driven applications, and embedded automation (ESP32 microcontrollers). Rather than focusing purely on abstract theory, I turn ideas into working software—ranging from production e-commerce portals and multi-centre attendance systems to civic grievance classification pipelines.',
    'I believe in strong communication, cross-functional team collaboration, and creative problem solving to develop software that is resilient, accessible, and practical.',
  ],
  phone: '+91 6383050287',
  phoneFormatted: '+91 63830 50287',
  phoneTel: 'tel:+916383050287',
  whatsappUrl: 'https://wa.me/916383050287?text=Hi%20Kavinash,%20I%20came%20across%20your%20portfolio!',
  email: 'kavinashk008@gmail.com',
  githubUrl: 'https://github.com/kavinash008',
  linkedinUrl: 'https://www.linkedin.com/in/kavinash-k-859574380',
  instagramUrl: 'https://www.instagram.com/_kavin_201',
  location: 'Tamil Nadu, India',
  education: 'B.E. Computer Science and Engineering',
  educationFull: 'B.E. Computer Science and Engineering — Karpaga Vinayaga College of Engineering and Technology (II Year)',
  footerQuote: 'Passionate about building practical projects and learning emerging technologies.',
};

export const CORE_STRENGTHS = [
  {
    title: 'Communication',
    description: 'Articulating technical concepts clearly to both technical teammates and non-technical stakeholders.',
    icon: 'MessageSquare',
  },
  {
    title: 'Team Collaboration',
    description: 'Active contributor in group sprints, peer code reviews, and cross-functional student project teams.',
    icon: 'Users',
  },
  {
    title: 'Problem Solving',
    description: 'Decomposing complex requirements into modular, step-by-step algorithms and maintainable software architecture.',
    icon: 'Sparkles',
  },
  {
    title: 'Creative Thinking',
    description: 'Approaching real-world pain points with novel UI interactions, intelligent heuristics, and hardware prototypes.',
    icon: 'Lightbulb',
  },
];

export const CERTIFICATIONS: Certification[] = [
  {
    title: '1st Place — Website Creation',
    type: 'Award',
    issuer: 'Web Design & Development Symposium',
    highlight: 'Awarded First Place for superior responsive UI engineering, clean architecture, and creative visual identity.',
    skillsCovered: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design', 'UI/UX'],
    date: '2025',
  },
  {
    title: 'ADPP — Advanced Diploma in Professional Programming',
    type: 'Certification',
    issuer: 'Professional Programming Institute',
    duration: '3 Months Intensive',
    highlight: 'Mastered programming paradigms in C, C++, and Python, emphasizing memory management, OOP, and data structures.',
    skillsCovered: ['C Programming', 'C++', 'Python', 'Data Structures', 'Algorithms'],
    date: '2024',
  },
];

export const PROJECTS_DATA: Project[] = [
  {
    id: 'kvn-tea-powder',
    name: 'KVN Tea Powder E-Commerce',
    shortDescription:
      'Full-featured online storefront with a dedicated administrative control panel and persistent customer order management system.',
    fullDescription:
      'A complete e-commerce web platform engineered for regional tea producers. Includes an interactive customer storefront for browsing premium blend varieties and package weights, paired with an administrative management portal for inventory updates and order fulfillment.',
    problemAddressed:
      'Small regional producers previously handled customer orders through unstructured phone messages and paper slips, leading to missed shipments and zero inventory visibility.',
    myContribution:
      'Designed and developed the responsive shopping catalog, implemented persistent shopping cart recalculation, built the password-protected admin dashboard, and structured order state tracking.',
    techTags: ['React', 'JavaScript', 'Node.js', 'Express', 'Tailwind CSS', 'MongoDB'],
    status: 'Completed',
    githubRepo: 'KVN-tea-powder',
    githubUrl: 'https://github.com/kavinash008/KVN-tea-powder',
    featured: true,
    category: 'Web Application',
    statusNote: 'Complete and published on GitHub (kavinash008/KVN-tea-powder).',
    highlights: [
      'Interactive customer storefront with weight-tier options (250g, 500g, 1kg)',
      'Secure Administrative Panel for order status progression (Pending → Packed → Dispatched)',
      'Real-time subtotal, GST, and delivery charge calculation',
      'Customer order history and persistent cart recovery',
    ],
    architecture: [
      'React frontend with customer catalog and administrator portal views',
      'REST API route handlers for catalog items and order lifecycle states',
      'MongoDB database persistence for orders, inventory, and addresses',
    ],
  },
  {
    id: 'civicai',
    name: 'CIVICAI — Grievance Triage Pipeline',
    shortDescription:
      'AI-powered municipal grievance classification and automated triage pipeline prioritizing citizen complaints by hazard severity and SLA.',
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
      'Flagship interactive prototype with custom scenario evaluation.',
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
    name: 'CampusOne AI',
    shortDescription:
      'Smart AI-powered campus management platform connecting students, faculty, and administrators with sustainability tracking.',
    fullDescription:
      'An integrated institutional portal built to coordinate academic notices, student grievance resolution, laboratory equipment requisitions, and campus sustainability metrics across role-specific dashboards.',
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
    id: 'laia-foundation',
    name: 'LAIA Foundation Attendance Portal',
    shortDescription:
      'Multi-centre educational attendance management and tutor operation portal with automated record aggregation.',
    fullDescription:
      'A specialized browser-based application engineered for educational foundations and tutoring centres. Enables instructors across multiple branch centres to mark student attendance rapidly, manage batch schedules, and review automated monthly percentage summaries.',
    problemAddressed:
      'Multi-branch educational initiatives relied on paper roll-call registers, resulting in misplaced records and hours spent compiling monthly attendance ratios.',
    myContribution:
      'Designed the multi-centre roster interface, implemented student roll-call toggle switches, created local data caching, and generated automated monthly statistical views.',
    techTags: ['JavaScript', 'HTML5', 'CSS3', 'React', 'LocalStorage'],
    status: 'Completed',
    githubRepo: 'Tution-attendance-app',
    githubUrl: 'https://github.com/kavinash008/Tution-attendance-app',
    featured: true,
    category: 'Web Application',
    statusNote: 'Complete and available on GitHub (Tution-attendance-app).',
    highlights: [
      'Multi-batch roll call interface with instant Present/Absent toggles',
      'Automatic monthly attendance ratio calculations per student',
      'Zero-latency offline-first local data persistence',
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
    featured: false,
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
    description: 'Core languages used for algorithms, coursework, and system logic.',
    skills: [
      { name: 'C Programming', level: 'Comfortable', notes: 'Pointers, memory management, foundational data structures' },
      { name: 'C++ Programming', level: 'Comfortable', notes: 'Object-oriented design, STL, embedded microcontroller firmware' },
      { name: 'Python', level: 'Working Knowledge', notes: 'Data handling, scripting, automated workflows, prototyping' },
      { name: 'JavaScript (ES6+)', level: 'Comfortable', notes: 'Asynchronous fetch, DOM manipulation, component state' },
      { name: 'HTML5 & CSS3', level: 'Comfortable', notes: 'Semantic markup, Flexbox, responsive layouts, modern CSS' },
    ],
  },
  {
    title: 'AI, Prompting & Automation',
    categoryKey: 'ai',
    description: 'Tools, prompting techniques, and automation workflows.',
    skills: [
      { name: 'AI Tools', level: 'Working Knowledge', notes: 'Assisted development, prototyping, and code refinement' },
      { name: 'Prompt Engineering', level: 'Working Knowledge', notes: 'Structured deterministic prompting, few-shot examples' },
      { name: 'Automation', level: 'Learning', notes: 'Workflow automation, API chaining, batch script orchestration' },
      { name: 'Civic Grievance Triage', level: 'Exploring', notes: 'Heuristic keyword parsing and emergency escalation' },
    ],
  },
  {
    title: 'Web & Frameworks',
    categoryKey: 'web',
    description: 'Technologies used to engineer responsive frontends and APIs.',
    skills: [
      { name: 'React', level: 'Working Knowledge', notes: 'Functional components, hooks, modular UI architecture' },
      { name: 'Node.js & Express', level: 'Working Knowledge', notes: 'RESTful API routing, JSON endpoints, middleware' },
      { name: 'Tailwind CSS', level: 'Working Knowledge', notes: 'Utility styling, design system tokens, responsive modifiers' },
      { name: 'MongoDB', level: 'Working Knowledge', notes: 'Document collections, schema modeling, CRUD routes' },
    ],
  },
  {
    title: 'IoT & Hardware',
    categoryKey: 'iot',
    description: 'Microcontrollers, sensors, and electronic actuation circuits.',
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
    ],
  },
];

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    year: '2023',
    title: 'Core Foundations & Programming Fundamentals',
    phase: 'Academic Foundations',
    description:
      'Commenced Computer Science and Engineering coursework at Karpaga Vinayaga College of Engineering and Technology. Built strong foundations in C and C++, understanding pointers, memory allocation, and algorithmic problem-solving.',
    keyProjects: ['CLI Programs', 'Data Structure Implementations', 'ADPP Coursework'],
    technologies: ['C Programming', 'C++', 'Algorithms', 'Data Structures'],
  },
  {
    year: '2024',
    title: 'Web Development & Certification Milestones',
    phase: 'Prototyping & Competitions',
    description:
      'Earned ADPP Certification (3 Months) in C, C++, and Python. Won 1st Place in the Inter-College Website Creation Competition. Built practical utilities including KVN Tea Powder storefront and the LAIA Foundation attendance portal.',
    keyProjects: ['KVN Tea Powder', 'LAIA Foundation Attendance', 'Award-Winning Web Project'],
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'React', 'LocalStorage'],
  },
  {
    year: '2025',
    title: 'Embedded Hardware & Multi-Role Web Platforms',
    phase: 'Systems Engineering',
    description:
      'Engineered the Intelligent Pesticide Sprinkler Rover combining an ESP32 microcontroller with sensors and relays. Concurrently architected CampusOne AI and campus service portals with role-based routing.',
    keyProjects: ['Intelligent Pesticide Sprinkler Rover', 'CampusOne AI', 'College-portal'],
    technologies: ['ESP32', 'Embedded C++', 'Node.js', 'Express', 'MongoDB'],
  },
  {
    year: '2026',
    title: 'CIVICAI Triage, AI Workflows & Modern Engineering',
    phase: 'Current Focus (II Year)',
    description:
      'Deepening expertise in full-stack web engineering, AI prompting, and automation pipelines. Developed the flagship CIVICAI grievance triage prototype, focusing on production polish, performance, and clean code architecture.',
    keyProjects: ['CIVICAI Triage Pipeline', 'Portfolio Architecture', 'Automation Workflows'],
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'AI Prompting', 'Automation'],
  },
];
