export interface Project {
  id: string;
  name: string;
  shortDescription: string;
  fullDescription: string;
  techTags: string[];
  status: 'COMPLETED' | 'IN PROGRESS' | 'PROTOTYPE' | 'EXPERIMENTAL' | 'CONCEPT';
  githubRepo?: string; // repo name under kavinash008
  githubUrl: string;
  liveDemoUrl?: string; // Only provided when real deployment exists
  featured?: boolean;
  category: 'web' | 'ai' | 'iot' | 'mobile';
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
  role: 'Computer Science Engineering Student & Developer',
  headline: 'I BUILD DIGITAL SOLUTIONS FOR REAL-WORLD PROBLEMS.',
  subheading:
    'Computer Science Engineering student building and exploring web applications, AI-powered solutions, IoT systems and digital products.',
  about: `I'm Kavinash, a Computer Science Engineering student interested in building practical digital solutions.

I enjoy exploring web development, AI, IoT and modern development tools while turning ideas into working projects.

Most of my learning happens by building — experimenting with interfaces, solving problems, understanding how systems work and continuously improving my technical skills.`,
  email: 'kavinashk008@gmail.com',
  githubUrl: 'https://github.com/kavinash008',
  linkedinUrl: 'https://www.linkedin.com/in/kavinash-k-859574380',
  instagramUrl: 'https://www.instagram.com/_kavin_201',
  location: 'Tamil Nadu, India',
  education: 'B.E. Computer Science and Engineering',
  footerQuote: 'Built with curiosity, code and a lot of experimentation.',
};

export const PROJECTS_DATA: Project[] = [
  {
    id: 'civicai',
    name: 'CIVICAI',
    shortDescription:
      'AI-Powered Intelligent Government Grievance Prioritization & Resource Allocation System prototype.',
    fullDescription:
      'A civic intelligence framework engineered to solve the bottleneck in civic grievance management. When citizens report urgent municipal issues, standard portals treat them as flat tickets. CIVICAI leverages natural language processing to extract urgency vectors, detect critical department categories (water supply, road hazards, structural risks), calculate an objective severity and risk-escalation score, and route directly to the responsible municipal engineer with estimated SLAs.',
    techTags: ['Python', 'AI/NLP', 'React', 'FastAPI', 'Data Analytics', 'Civic Tech'],
    status: 'PROTOTYPE',
    githubUrl: 'https://github.com/kavinash008',
    featured: true,
    category: 'ai',
    statusNote: 'Interactive architecture prototype simulating algorithmic civic dispatch. Not integrated with real municipal databases.',
    highlights: [
      'Multi-factor grievance scoring based on safety risk, population density, and public disruption',
      'Automated semantic category extraction for 14+ municipal departments',
      'Urgency-based SLA calculation preventing high-danger issues from languishing in queue',
      'Transparent audit log showing algorithmic decision factors'
    ],
    architecture: [
      'Natural Language Input Ingestion & Sanitization',
      'Severity & Entity Extraction (Gemini / Transformer NLP)',
      'Department Classification Matrix',
      'Priority Scoring Engine (Impact × Urgency ÷ Available Units)',
      'Automated Dispatch & Escalation Workflow'
    ],
    systemFlow: [
      'Citizen Complaint',
      'AI Analysis',
      'Category Detection',
      'Severity Assessment',
      'Priority Score',
      'Department Routing',
      'Action / Escalation'
    ]
  },
  {
    id: 'campus-one-ai',
    name: 'Campus-one-ai',
    shortDescription:
      'Integrated college portal for students, faculty, and administration with dedicated sustainability tracking.',
    fullDescription:
      'A comprehensive institutional portal platform unifying student resource hubs, faculty grading and announcement channels, and administrative workflows. Includes an integrated sustainability module for tracking campus energy consumption, waste audits, and green initiative participation.',
    techTags: ['React', 'Node.js', 'Express', 'MongoDB', 'REST API', 'Tailwind CSS'],
    status: 'IN PROGRESS',
    githubRepo: 'Campus-one-ai',
    githubUrl: 'https://github.com/kavinash008/Campus-one-ai',
    featured: true,
    category: 'web',
    statusNote: 'Active ongoing repository under active development on GitHub.',
    highlights: [
      'Role-based permissions for students, instructors, and campus administrators',
      'Sustainability and resource efficiency reporting dashboard',
      'Centralized circulars and academic event calendars'
    ],
    architecture: [
      'Client-side Single Page Application with React',
      'Modular RESTful API endpoints for multi-role user groups',
      'Document database with normalized student records',
      'JWT-authenticated session governance'
    ]
  },
  {
    id: 'college-portal',
    name: 'College-portal',
    shortDescription:
      'Campus service hub enabling students to access departmental services and raise tracked complaints.',
    fullDescription:
      'A dedicated service and complaint redressal system designed to eliminate bureaucratic delays in college campus administration. Students can file grievances regarding hostel amenities, laboratory equipment, or library access and track resolution status in real-time.',
    techTags: ['JavaScript', 'HTML5', 'CSS3', 'Node.js', 'Express', 'SQL'],
    status: 'COMPLETED',
    githubRepo: 'College-portal',
    githubUrl: 'https://github.com/kavinash008/College-portal',
    featured: false,
    category: 'web',
    statusNote: 'Completed campus utility prototype with functional grievance lifecycle tracking.',
    highlights: [
      'Structured ticketing workflow with status checkpoints',
      'Departmental routing for lab, infrastructure, and academic complaints',
      'Admin resolution feedback and closure confirmation'
    ]
  },
  {
    id: 'pesticide-rover',
    name: 'Intelligent Pesticide Sprinkler Rover',
    shortDescription:
      'IoT agricultural rover prototype with sensor array and targeted precision pesticide dispersion.',
    fullDescription:
      'An embedded hardware and robotics project aimed at reducing chemical runoff and labor exposure in agricultural fields. Built around an ESP32 microcontroller with motor drivers, obstacle detection sensors, and a controlled liquid pumping mechanism that activates only over identified crop clusters rather than blanket spraying.',
    techTags: ['ESP32', 'C++', 'IoT Sensors', 'Motor Drivers', 'Embedded C', 'Robotics'],
    status: 'PROTOTYPE',
    githubUrl: 'https://github.com/kavinash008',
    featured: true,
    category: 'iot',
    statusNote: 'Physical hardware prototype built and tested in laboratory agricultural testbeds.',
    highlights: [
      'ESP32 microcontroller with Wi-Fi telemetry for remote override',
      'Precision solenoid nozzle control saving pesticide liquid volume',
      'Ultrasonic obstacle avoidance for uneven field navigation',
      'Low-power battery management circuit'
    ],
    architecture: [
      'ESP32 Core Microcontroller running FreeRTOS tasks',
      'Dual H-Bridge DC Motor Driver subsystem',
      'Ultrasonic distance & infrared target sensors',
      'High-pressure micro-diaphragm pump with relay relay trigger',
      'Web-based telemetry dashboard for real-time status'
    ]
  },
  {
    id: 'e-commerce-website2',
    name: 'e-commerce-website2',
    shortDescription:
      'Specialized e-commerce storefront for ordering premium tea powder and regional blends.',
    fullDescription:
      'A responsive e-commerce web platform for artisanal tea growers, featuring product catalogs of single-estate tea powders, dynamic shopping cart calculation, customer checkout workflow, and clean tea-grade filtering.',
    techTags: ['React', 'JavaScript', 'HTML/CSS', 'Responsive Design', 'Web Storage'],
    status: 'COMPLETED',
    githubRepo: 'e-commerce-website2',
    githubUrl: 'https://github.com/kavinash008/e-commerce-website2',
    featured: false,
    category: 'web',
    statusNote: 'Completed frontend commerce application with interactive cart state.',
    highlights: [
      'Interactive cart with live weight-based price calculation',
      'Filterable tea varieties (Black, Green, CTC, Premium Dust)',
      'Mobile-optimized product detail cards and checkout summary'
    ]
  },
  {
    id: 'tution-attendance-app',
    name: 'Tution-attendance-app',
    shortDescription:
      'Daily student attendance tracker tailored for coaching centers and private tuition tutors.',
    fullDescription:
      'A practical administrative utility built to replace paper registers for local tuition tutors. Allows instructors to take quick batch-wise attendance, record fee payment dates, and generate attendance percentage summaries.',
    techTags: ['JavaScript', 'HTML5', 'CSS3', 'Local Database', 'DOM Manipulation'],
    status: 'COMPLETED',
    githubRepo: 'Tution-attendance-app',
    githubUrl: 'https://github.com/kavinash008/Tution-attendance-app',
    featured: false,
    category: 'web',
    statusNote: 'Completed utility application focused on real local educator workflows.',
    highlights: [
      'One-tap roll call interface with instant absent/present toggles',
      'Monthly attendance rate generation per student',
      'Offline-capable local storage for instant data saving'
    ]
  },
  {
    id: 'school-students-portal-app',
    name: 'School-students-portal-app',
    shortDescription:
      'Multi-tier school management portal connecting administrators, teachers, students, and parents.',
    fullDescription:
      'A 4-tier educational institution management system enabling transparent communication between school leadership, teaching staff, pupils, and parents. Handles timetable viewing, homework assignments, and disciplinary notices.',
    techTags: ['JavaScript', 'Node.js', 'Express', 'HTML5', 'CSS3'],
    status: 'IN PROGRESS',
    githubRepo: 'School-students-portal-app',
    githubUrl: 'https://github.com/kavinash008/School-students-portal-app',
    featured: false,
    category: 'web',
    statusNote: 'Active project refining parent-teacher notification channels.',
    highlights: [
      'Granular dashboard views for 4 distinct user roles',
      'Homework upload and review workflow',
      'Parent notification channel for announcements'
    ]
  },
  {
    id: 'photo-booth',
    name: 'Photo-booth',
    shortDescription:
      'Interactive digital photo booth web application built for college cultural festivals and technical symposiums.',
    fullDescription:
      'A browser-based camera capture application developed for campus events. Features custom event branding frames, instant snapshot capture with webcam stream, color filters, and one-click photo download for attendees.',
    techTags: ['HTML5 Canvas', 'WebRTC MediaStream', 'JavaScript', 'CSS3 Animations'],
    status: 'COMPLETED',
    githubRepo: 'Photo-booth',
    githubUrl: 'https://github.com/kavinash008/Photo-booth',
    featured: false,
    category: 'web',
    statusNote: 'Deployed and used during campus symposium event.',
    highlights: [
      'Zero-dependency WebRTC camera integration',
      'Canvas overlay rendering custom symposium watermark templates',
      'Direct client-side PNG generation and download'
    ]
  },
  {
    id: 'weather-dashboard',
    name: 'Weather Information Dashboard',
    shortDescription:
      'Real-time atmospheric metrics visualizer querying live meteorological APIs with hourly projections.',
    fullDescription:
      'A modern weather analysis dashboard presenting current humidity, wind velocity, UV index, and 5-day predictive forecasts through clean tabular and gauge interfaces.',
    techTags: ['JavaScript', 'REST API', 'CSS Grid', 'Async/Await', 'OpenWeather API'],
    status: 'COMPLETED',
    githubUrl: 'https://github.com/kavinash008',
    featured: false,
    category: 'web',
    statusNote: 'Completed API integration project demonstrating asynchronous client architecture.',
    highlights: [
      'Geo-location search with dynamic city geocoding',
      'Hourly temperature curve and precipitation probability',
      'Dynamic day/night dark theme adapting to local solar time'
    ]
  }
];

export const SKILLS_CATEGORIES: SkillCategory[] = [
  {
    title: 'PROGRAMMING',
    categoryKey: 'programming',
    description: 'Core languages learned through computer science coursework and problem-solving.',
    skills: [
      { name: 'C', level: 'Comfortable', notes: 'Pointers, memory management, core data structures' },
      { name: 'C++', level: 'Comfortable', notes: 'Object-oriented programming, STL, algorithmic logic' },
      { name: 'Python', level: 'Working Knowledge', notes: 'Data manipulation, scripts, AI prototyping' },
      { name: 'JavaScript', level: 'Comfortable', notes: 'ES6+, async/await, DOM APIs, event loop' },
    ]
  },
  {
    title: 'WEB DEVELOPMENT',
    categoryKey: 'web',
    description: 'Frontend and modern full-stack development tooling.',
    skills: [
      { name: 'HTML5', level: 'Comfortable', notes: 'Semantic markup, accessibility, audio/video APIs' },
      { name: 'CSS3 / Tailwind', level: 'Comfortable', notes: 'Flexbox, Grid, custom styling, responsive math' },
      { name: 'JavaScript (Modern)', level: 'Comfortable', notes: 'Modular code, state management, promises' },
      { name: 'React', level: 'Working Knowledge', notes: 'Hooks, component lifecycles, state flows' },
      { name: 'Next.js', level: 'Learning', notes: 'Server components, file-system routing, SSR' },
    ]
  },
  {
    title: 'BACKEND / DATABASE',
    categoryKey: 'backend',
    description: 'Server runtimes, data storage, and authentication paradigms.',
    skills: [
      { name: 'Node.js', level: 'Working Knowledge', notes: 'Express middleware, REST APIs, JSON handling' },
      { name: 'Firebase', level: 'Working Knowledge', notes: 'Auth, Firestore schemas, real-time sync' },
      { name: 'Supabase', level: 'Learning', notes: 'PostgreSQL relational schemas and auth' },
      { name: 'MySQL', level: 'Working Knowledge', notes: 'Relational queries, joins, foreign keys, normalization' },
      { name: 'MongoDB', level: 'Working Knowledge', notes: 'Document collections, Mongoose schemas' },
    ]
  },
  {
    title: 'TOOLS & ENVIRONMENTS',
    categoryKey: 'tools',
    description: 'Day-to-day developer productivity tools and workflows.',
    skills: [
      { name: 'Git', level: 'Comfortable', notes: 'Branching, commits, merge resolution, rebase' },
      { name: 'GitHub', level: 'Comfortable', notes: 'Repo management, PRs, version history' },
      { name: 'VS Code', level: 'Comfortable', notes: 'Extensions, terminal integration, debugging' },
      { name: 'Android Studio', level: 'Learning', notes: 'App emulation, Gradle configs' },
      { name: 'Figma', level: 'Working Knowledge', notes: 'Layout drafting, wireframing, component mockups' },
    ]
  },
  {
    title: 'AI & MODERN DEV TOOLS',
    categoryKey: 'ai',
    description: 'Leveraging next-generation AI models and assisted developer tooling.',
    skills: [
      { name: 'Google AI Studio', level: 'Working Knowledge', notes: 'Prompt tuning, multimodal models, testing' },
      { name: 'Gemini API', level: 'Working Knowledge', notes: 'Structured output, semantic categorization' },
      { name: 'AI-Assisted Dev Tools', level: 'Comfortable', notes: 'Pair programming, code auditing, workflow speed' },
    ]
  },
  {
    title: 'INTERNET OF THINGS (IoT)',
    categoryKey: 'iot',
    description: 'Embedded microcontrollers and physical computing systems.',
    skills: [
      { name: 'ESP32', level: 'Working Knowledge', notes: 'Wi-Fi/Bluetooth stacks, GPIO pins, PWM control' },
      { name: 'Sensors Interfacing', level: 'Working Knowledge', notes: 'Ultrasonic, DHT, IR, soil moisture' },
      { name: 'IoT Concepts', level: 'Working Knowledge', notes: 'MQTT protocol, telemetry, actuator relays' },
    ]
  }
];

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    year: '2023',
    phase: 'Foundations & Problem Solving',
    title: 'The First Spark of Code',
    description:
      'Began Computer Science Engineering studies. Focused on fundamental principles: procedural programming in C, pointers, memory allocation, algorithm efficiency, and object-oriented design in C++. Developed discipline around logic and debugging.',
    keyProjects: ['Algorithm Implementations', 'Console Student Record Systems'],
    technologies: ['C', 'C++', 'Data Structures', 'Linux Terminal']
  },
  {
    year: '2024',
    phase: 'Building for the Web',
    title: 'Moving to Interactive Systems',
    description:
      'Discovered the power of building software people can actually interact with on any screen. Built full-stack prototypes, campus utilities, and event tools including the College Portal and symposium Photo Booth. Learned how client and server coordinate.',
    keyProjects: ['College-portal', 'Photo-booth', 'Tution-attendance-app', 'e-commerce-website2'],
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Node.js', 'Express', 'MySQL']
  },
  {
    year: '2025',
    phase: 'Bridging Hardware & Software',
    title: 'IoT & Embedded Engineering',
    description:
      'Stepped beyond the browser screen to connect code with physical hardware. Designed and prototyped the Intelligent Pesticide Sprinkler Rover using the ESP32 microcontroller, sensory feedback loops, and motorized chassis to solve agricultural labor safety problems.',
    keyProjects: ['Intelligent Pesticide Sprinkler Rover', 'School-students-portal-app'],
    technologies: ['ESP32', 'Sensors', 'Relay Actuators', 'Embedded C++', 'WebSockets']
  },
  {
    year: '2026 (Present)',
    phase: 'AI Prototyping & Scalable Web',
    title: 'CIVICAI & Modern Application Design',
    description:
      'Integrating advanced AI and language models into real-world civic systems with CIVICAI. Exploring modern reactive frameworks like React 19, Next.js, and Google AI Studio to architect systems that are fast, intuitive, and solve meaningful everyday problems.',
    keyProjects: ['CIVICAI', 'Campus-one-ai', 'Modern Developer Portfolio'],
    technologies: ['React', 'Next.js', 'Google AI Studio', 'Gemini API', 'Tailwind CSS']
  }
];
