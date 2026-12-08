export const profile = {
  name: "Yoseph Getahun",
  title: "Full Stack Developer | Scalable Systems & Secure Delivery",
  shortTitle: "Full Stack Developer",
  location: "Moorhead, Minnesota",
  email: "josephgetahun67@gmail.com",
  phoneDisplay: "[redacted — see resume PDF]",
  status: "Available for work",
  yearsExperience: "3+",
  focus: "Backend, mobile, and cloud",
  tagline:
    "I build production backends and mobile apps — lottery platforms, sports products, payments, and telehealth that have to work when the network doesn’t.",
  summary:
    "Full stack developer with 3+ years shipping production software across fintech, sports & media, e-commerce, education, and healthtech. I’ve worked on Ethiopia’s national lottery platform (3M+ registered users), cut MongoDB infrastructure cost by 55%, and helped launch a telehealth product that supported 500+ mothers in its first month.",
  resumePath: "/Yoseph_Getahun_Full_Stack_Developer_Resume.pdf",
  differentiators: [
    {
      title: "Work that scales",
      detail:
        "Backend and Flutter work on Ethiopia’s national lottery platform serving 3M+ registered users.",
    },
    {
      title: "Cost that actually dropped",
      detail:
        "Brought MongoDB infrastructure spend down 55% with indexing, query work, and leaner resource use.",
    },
    {
      title: "Healthtech that shipped",
      detail:
        "AI-assisted maternity telehealth that reached 500+ mothers in the first month after launch.",
    },
    {
      title: "Comfortable across the stack",
      detail:
        "Node.js, TypeScript, Go, React/Next.js, and Flutter — APIs through production UI.",
    },
  ],
} as const;

export const socials = {
  email: "mailto:josephgetahun67@gmail.com",
  linkedin: "https://linkedin.com/in/yoseph-getahun-3623b534a",
  github: "https://github.com/josephgetahun",
} as const;

export const navLinks = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
] as const;

export type SkillCategory = {
  id: string;
  label: string;
  skills: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    label: "Languages",
    skills: [
      "TypeScript",
      "JavaScript",
      "Go",
      "Java",
      "Dart",
      "SQL",
      "Kotlin",
    ],
  },
  {
    id: "frontend",
    label: "Frontend & Mobile",
    skills: [
      "React",
      "Next.js",
      "Flutter",
      "React Native",
      "HTML/CSS",
      "Responsive UI",
      "Figma-to-UI",
    ],
  },
  {
    id: "backend",
    label: "Backend & APIs",
    skills: [
      "Node.js",
      "Express.js",
      "Gin",
      "REST APIs",
      "Microservices",
      "OpenAPI/Swagger",
      "Request validation",
    ],
  },
  {
    id: "data",
    label: "Data & Caching",
    skills: [
      "PostgreSQL",
      "MongoDB",
      "Firestore",
      "Redis",
      "Mongoose",
      "Hive",
    ],
  },
  {
    id: "cloud",
    label: "Cloud & DevOps",
    skills: [
      "AWS EC2",
      "Amazon S3",
      "Route 53",
      "Docker",
      "CI/CD",
      "Git",
      "Automated deploy",
    ],
  },
  {
    id: "security",
    label: "Security & Payments",
    skills: [
      "JWT",
      "OAuth",
      "Firebase Auth",
      "Chapa",
      "ArifPay",
      "Telebirr",
      "Payment gateways",
    ],
  },
  {
    id: "messaging",
    label: "Messaging & Observability",
    skills: [
      "RabbitMQ",
      "Apache Kafka",
      "NATS",
      "Prometheus",
      "Grafana",
      "Crashlytics",
      "Firebase Analytics",
    ],
  },
  {
    id: "architecture",
    label: "Architecture",
    skills: [
      "MVVM",
      "Clean Architecture",
      "Repository Pattern",
      "BLoC",
      "GetX",
      "Provider",
      "Agile/Scrum",
    ],
  },
];

export type ExperienceItem = {
  id: string;
  company: string;
  role: string;
  dates: string;
  bullets: string[];
};

export const experience: ExperienceItem[] = [
  {
    id: "tamcon",
    company: "Tamcon Software Solutions",
    role: "Full Stack Developer – Backend & Mobile",
    dates: "Feb 2025 – Aug 2026",
    bullets: [
      "Built Node.js/Express/MongoDB services for Ethiopia’s national lottery platform (3M+ registered users).",
      "Reduced MongoDB infrastructure costs by 55% via indexing, query tuning, and resource efficiency.",
      "Shipped payment and third-party lottery integrations with transaction safeguards plus sales/ops APIs.",
      "Migrated messaging from Kafka to RabbitMQ and added promotional SMS for higher reliability.",
      "Led Flutter ticket-purchase and payment flows from Figma to production using MVVM.",
    ],
  },
  {
    id: "ereality",
    company: "E-Reality",
    role: "Full Stack Developer (Contract, Part-time)",
    dates: "May 2025 – Jul 2026",
    bullets: [
      "Delivered Kuas24 sports & news across mobile, web, APIs, and AWS deployment.",
      "Built REST APIs in Node.js, then rebuilt the backend in Go with Redis, OAuth, and JWT.",
      "Containerized services on AWS EC2 with Route 53 and S3; Flutter client with Hive, Cloudinary, Dio, BLoC.",
      "Supported Firebase Auth/Firestore/Crashlytics/Analytics for Abeba (500+ monthly users).",
    ],
  },
  {
    id: "unfpa",
    company: "UNFPA – United Nations Population Fund",
    role: "Flutter Developer (Contract)",
    dates: "Oct 2025 – Jul 2026",
    bullets: [
      "Built the Digital Maternity Package — AI-assisted ultrasound/telehealth supporting 500+ mothers in month one.",
      "Integrated native Android telemedicine SDK via MethodChannel, EventChannel, and Platform Views.",
      "Implemented offline-first storage for low-connectivity rural clinics with Flutter, Java, and BLoC.",
    ],
  },
  {
    id: "fantech",
    company: "FanTech ICT Solutions",
    role: "Flutter Developer",
    dates: "Nov 2024 – Feb 2025",
    bullets: [
      "Developed Derby Fantasy with real-time stats, team management, and payment flows.",
      "Integrated Chapa, ArifPay, and Telebirr using Flutter with BLoC, Provider, and GetX.",
    ],
  },
  {
    id: "avetol-backend",
    company: "Avetol ICT Solutions",
    role: "Backend Developer",
    dates: "Apr 2024 – Apr 2025",
    bullets: [
      "Delivered Java backend and REST endpoints for MariaandSons e-commerce against relational SQL storage.",
    ],
  },
  {
    id: "avetol-mobile",
    company: "Avetol ICT Solutions",
    role: "Mobile Application Developer",
    dates: "Apr 2024 – Apr 2025",
    bullets: [
      "Shipped React Native/Flutter apps for streaming, e-learning, and e-commerce with Firebase state stacks.",
      "Implemented cart, Chapa payments, location-aware content, personalized feeds, and live order tracking.",
    ],
  },
  {
    id: "trust",
    company: "Trust ICT Solutions",
    role: "Flutter Developer (Intern → Full-Time)",
    dates: "Aug 2023 – Mar 2024",
    bullets: [
      "Progressed from intern to full-time; shipped cross-platform apps with Provider and BLoC in a team setting.",
    ],
  },
];

export type Project = {
  id: string;
  title: string;
  impact: string;
  tags: string[];
  href?: string;
  objective: string;
  approach: string;
  tools: string[];
  outcome: string;
  lessons: string;
  metric: string;
  metricLabel: string;
};

export const projects: Project[] = [
  {
    id: "ethiolottery",
    title: "Ethiolottery",
    impact:
      "National lottery platform — backend services and Flutter purchase flows at 3M+ user scale.",
    tags: ["Node.js", "MongoDB", "Flutter", "Payments", "RabbitMQ"],
    href: "https://www.ethiolottery.et/am",
    objective:
      "Support reliable ticket purchase, payments, and operations for a national-scale lottery product.",
    approach:
      "Delivered Express/MongoDB services with payment and third-party integrations, analytics APIs, messaging migration, and Flutter MVVM client flows.",
    tools: [
      "Node.js",
      "Express",
      "MongoDB",
      "Redis",
      "OAuth/JWT",
      "RabbitMQ",
      "Flutter",
    ],
    outcome:
      "Contributed to a platform with 3M+ registered users and a 55% reduction in MongoDB infrastructure cost.",
    lessons:
      "Index and query discipline compound at scale; messaging reliability is part of the payment path, not an afterthought.",
    metric: "3M+",
    metricLabel: "registered users",
  },
  {
    id: "kuas24",
    title: "Kuas24",
    impact:
      "Sports and news product shipped end-to-end across mobile, web, APIs, and AWS.",
    tags: ["Go", "Node.js", "Flutter", "AWS", "Redis"],
    objective:
      "Deliver fixtures and content across clients with a durable API and cloud footprint.",
    approach:
      "Started with Node REST APIs, rebuilt backend in Go, containerized on EC2 with Route 53/S3, and built the Flutter client with offline-friendly local storage.",
    tools: [
      "Go",
      "Node.js",
      "Redis",
      "OAuth/JWT",
      "Docker",
      "AWS EC2",
      "Flutter",
      "Hive",
    ],
    outcome:
      "Full-stack sports & news delivery with auth, caching, and AWS deployment in place.",
    lessons:
      "A clean API contract lets mobile and web move in parallel; Go rebuild paid off for service clarity.",
    metric: "E2E",
    metricLabel: "web · mobile · API · AWS",
  },
  {
    id: "maternity",
    title: "Digital Maternity Package",
    impact:
      "AI-assisted telehealth and ultrasound — 500+ mothers supported in the first month.",
    tags: ["Flutter", "Java", "Telehealth", "Offline-first"],
    objective:
      "Bring ultrasound/telehealth workflows to clinics with unreliable connectivity.",
    approach:
      "Integrated native Android telemedicine SDK through Flutter platform channels and designed offline-first local storage for rural clinics.",
    tools: ["Flutter", "Java", "BLoC", "MethodChannel", "EventChannel"],
    outcome:
      "Launched with UNFPA partnership context; supported 500+ mothers in month one.",
    lessons:
      "Offline-first is a product requirement in low-connectivity settings, not an optimization.",
    metric: "500+",
    metricLabel: "mothers in month one",
  },
  {
    id: "loche",
    title: "Loche / Derby Fantasy",
    impact:
      "Fantasy football product — 30,000+ downloads and 2,500+ weekly active users (Loche).",
    tags: ["Flutter", "Payments", "BLoC", "Real-time stats"],
    objective:
      "Ship engaging fantasy football experiences with live stats, teams, and local payment rails.",
    approach:
      "Built cross-platform Flutter clients with real-time player statistics, team management, and Chapa/ArifPay/Telebirr integrations.",
    tools: ["Flutter", "BLoC", "Provider", "GetX", "Chapa", "ArifPay", "Telebirr"],
    outcome:
      "Loche reached 30,000+ downloads and 2,500+ weekly active users; Derby Fantasy delivered full fantasy + payment flows.",
    lessons:
      "Local payment gateway coverage is table stakes for consumer apps in the markets we served.",
    metric: "30k+",
    metricLabel: "downloads",
  },
];

export const education = {
  degree: "Bachelor of Science in Cybersecurity",
  school: "Southern New Hampshire University",
  dates: "Expected Nov 2026",
  note: "Degree in progress — complements production engineering work with security fundamentals.",
} as const;

export const certificationsPlaceholder =
  "No certifications listed on the resume yet. I’ll add them here as I earn them.";

export const lastUpdated = "December 2026";
