/**
 * Centralized Portfolio Data for Tirthraj Shewale
 * ------------------------------------------------
 * Update your email, resume PDF path, profile photo, or add new
 * projects and certificates here without touching component logic.
 */

export const PERSONAL_INFO = {
  name: "Tirthraj Shewale",
  shortName: "Tirthraj",
  title: "Web Developer | Full Stack Developer | MERN Stack Developer",
  roles: ["Web Developer", "Full Stack Developer", "MERN Stack Developer"],
  location: "Chhatrapati Sambhajinagar, Maharashtra, India",
  availability: "Open to Opportunities",
  introduction:
    "I am a passionate Computer Engineering student and Web Developer with practical experience in building modern, responsive, and user-friendly web applications. I enjoy solving real-world problems through technology and developing scalable solutions using modern web technologies. I am continuously improving my skills in Full Stack Development and looking for opportunities to contribute to innovative software development teams.",
  careerObjective:
    "To build a successful career as a Web Developer / Full Stack Developer and contribute to real-world software products while continuously learning modern technologies.",

  // Dedicated asset paths (replace files in public/assets/ anytime)
  profilePhoto: "/assets/profile.jpg",
  resumePdf: "/assets/Tirthraj_Shewale_Resume.pdf",

  email: "tirthrajshevale19@gmail.com",
  phone: "7028697240",
  emailPlaceholder: "[ADD YOUR ACTUAL EMAIL ADDRESS]",

  // Optional: Add a Formspree or Web3Forms endpoint URL for live contact form submissions
  contactFormEndpoint: "",

  social: {
    linkedin: "https://linkedin.com/in/tirthraj-shewale-986072342/",
    github: "https://github.com/tirth409",
  },
};

export const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "achievements", label: "Achievements" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export const SKILL_CATEGORIES = [
  {
    id: "frontend",
    title: "Frontend",
    icon: "Layout",
    description: "Building responsive, accessible, and interactive user interfaces.",
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React.js",
      "Responsive Web Design",
    ],
  },
  {
    id: "backend",
    title: "Backend",
    icon: "Server",
    description: "Server-side application logic, routing, and API architecture.",
    skills: ["Node.js", "Express.js", "PHP"],
  },
  {
    id: "database",
    title: "Database",
    icon: "Database",
    description: "Structured and document-oriented data modeling and querying.",
    skills: ["MongoDB", "SQL"],
  },
  {
    id: "programming",
    title: "Programming",
    icon: "Code2",
    description: "Core programming languages for web and problem solving.",
    skills: ["Python", "JavaScript"],
  },
  {
    id: "tools",
    title: "Tools & Platforms",
    icon: "Wrench",
    description: "Version control, API testing, UI design, and deployment workflows.",
    skills: ["Git", "GitHub", "VS Code", "Figma", "Postman", "Vercel"],
  },
];

export const CORE_CAPABILITIES = [
  {
    title: "REST API Development",
    icon: "Webhook",
    detail: "Designing structured endpoints with clean request/response handling.",
  },
  {
    title: "Authentication",
    icon: "ShieldCheck",
    detail: "Implementing secure user login, session, and access workflows.",
  },
  {
    title: "CRUD Operations",
    icon: "Layers",
    detail: "End-to-end create, read, update, and delete data flows.",
  },
  {
    title: "Full Stack Development",
    icon: "Workflow",
    detail: "Connecting frontend interfaces with backend services and databases.",
  },
  {
    title: "Database Integration",
    icon: "HardDrive",
    detail: "Integrating MongoDB and SQL databases into web applications.",
  },
];

export const PROJECTS = [
  {
    id: "citizen-ai",
    name: "CitizenAI – AI-Powered Citizen Complaint Management System",
    shortName: "CitizenAI",
    badge: "Major Final-Year Project",
    featured: true,
    thumbnail: "/assets/projects/citizenai.svg",
    description:
      "A smart civic complaint management platform that helps citizens report public infrastructure problems such as potholes, damaged roads, garbage, water leakage, drainage and streetlight issues.",
    features: [
      "Citizen complaint submission",
      "Complaint categorization",
      "Location-based complaint reporting",
      "Worker assignment",
      "Complaint status tracking",
      "Admin dashboard",
      "AI-assisted complaint processing",
    ],
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Gemini API",
      "Android Kotlin",
    ],
    liveUrl: null,
    githubUrl: null,
    linkedinUrl: null,
    team: null,
  },
  {
    id: "serveit",
    name: "ServeIt – Home Service Booking Platform",
    shortName: "ServeIt",
    badge: "Team Project",
    featured: true,
    thumbnail: "/assets/projects/serveit.svg",
    description:
      "A home service booking platform that connects customers with service providers for convenient home services.",
    features: [
      "Service browsing",
      "Service booking",
      "User-friendly interface",
      "Service management",
      "Responsive web design",
    ],
    technologies: ["Web Development", "Node.js", "MongoDB"],
    team: ["Tirthraj Shewale", "Karan Bankar", "Sakshi Randhave"],
    liveUrl: "https://serveit.app/",
    githubUrl: null,
    linkedinUrl: null,
  },
  {
    id: "campus-market",
    name: "Campus Market",
    shortName: "Campus Market",
    badge: "Live Project",
    featured: false,
    thumbnail: "/assets/projects/campus-market.svg",
    description:
      "A campus-focused marketplace project designed to help students discover and exchange products and services.",
    features: [
      "Student-focused product & service discovery",
      "Campus marketplace exchange workflow",
      "Responsive web interface",
    ],
    technologies: ["Web Development", "Frontend", "Vercel"],
    team: null,
    liveUrl: "https://campus-market-pink.vercel.app/",
    githubUrl: null,
    linkedinUrl: "https://lnkd.in/dT8GUA7K",
  },
  {
    id: "ecommerce",
    name: "E-Commerce Website",
    shortName: "E-Commerce Website",
    badge: "Web Application",
    featured: false,
    thumbnail: "/assets/projects/ecommerce.svg",
    description:
      "An e-commerce web development project demonstrating product browsing and online shopping interface functionality.",
    features: [
      "Product catalog browsing",
      "Online shopping interface functionality",
      "Responsive layout",
    ],
    technologies: ["HTML5", "CSS3", "JavaScript", "Web Development"],
    team: null,
    liveUrl: null,
    githubUrl: "https://github.com/tirth409/E_Commerce",
    linkedinUrl: null,
  },
  {
    id: "personal-portfolio",
    name: "Personal Portfolio",
    shortName: "Personal Portfolio",
    badge: "Portfolio",
    featured: false,
    thumbnail: "/assets/projects/portfolio.svg",
    description:
      "A personal developer portfolio website built to showcase technical skills, projects, internship experience, and achievements.",
    features: [
      "Responsive developer showcase",
      "Project & skill presentation",
      "Clean, recruiter-focused navigation",
    ],
    technologies: ["React.js", "JavaScript", "CSS3", "Web Development"],
    team: null,
    liveUrl: null,
    githubUrl: "https://github.com/tirth409/portfolio",
    linkedinUrl: null,
  },
];

export const INTERNSHIPS = [
  {
    id: "zidio",
    organization: "Zidio Development",
    role: "Web Development Intern",
    description:
      "Worked on assigned development tasks, completed assignments and participated in daily learning sessions and evaluation activities.",
  },
  {
    id: "codenova",
    organization: "CodeNova",
    role: "Web Development / Frontend Development Intern",
    description:
      "Completed Web Development and Frontend Development internship.",
  },
];

export const ACHIEVEMENTS = [
  {
    id: "codecraft-2k26",
    competition: "CODECRAFT 2K26 – Startup Pitch Competition",
    achievement: "Runner-Up / Second Prize",
    organization: "Team: Syntax Coders",
    badge: "2nd Prize",
  },
  {
    id: "ignite-2026",
    competition: "IGNITE 2026 – Project Expo",
    achievement: "Runner-Up",
    organization: "Organized by: CSMSS Chhatrapati Shahu College of Engineering",
    badge: "Runner-Up",
  },
  {
    id: "mind-your-business",
    competition: "MIND YOUR BUSINESS – Startup Pitch",
    achievement: "1st Runner-Up",
    organization: "Organized by: Code Craft, CSMSS",
    badge: "1st Runner-Up",
  },
];

export const EDUCATION = [
  {
    id: "btech",
    degree: "B.Tech – Computer Engineering",
    institution:
      "Chhatrapati Shahu College of Engineering, Chhatrapati Sambhajinagar",
    university: "Dr. Babasaheb Ambedkar Technological University (DBATU)",
    status: "Final Year Pursuing",
  },
];

export const CERTIFICATIONS = [
  {
    id: "amcat-shl",
    title: "AMCAT Assessment",
    issuer: "SHL",
    date: "22 October 2026",
    profiles: [
      "Software Engineer – IT Services",
      "Software Engineer – IT Product",
      "Technical Operations",
      "Technical Content Developer",
    ],
    // Optional: place your AMCAT certificate PDF/image in public/assets/certificates/ and set the path here
    fileUrl: null,
  },
];
