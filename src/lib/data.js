// src/lib/data.js

export const personalInfo = {
  firstName: "Asad",
  lastName: "Sayyed",
  logo: "AS",
  bio: "Engineer, tech founder, and diplomat. Building robust physical platforms and high-stakes consensus models.",
  tagline: "But only in their dreams can men be truely free.",
  roleEyebrow: "Engineer · Founder · Diplomat",
  credentials: [
    "B.Tech Cybersecurity & IoT · VIT Pune",
    "Founder, Aetherion Technologies ",
    "AI ML Research Intern, ELESPA HEV · Project Intern, CWPRS"
  ],
  availability: [
    "Open to Internships",
    "Open to Research Collabs",
    "Open to MUN Invitations"
  ],
  metadataTitle: "Asad Sayyed | Engineer · Founder · Diplomat",
  metadataDescription: "Cinematic Portfolio of Asad Sayyed — Cyber Security & IoT Engineer, Founder of Aetherion Technologies, and Diplomat.",
  socials: {
    email: "progasadsayyad@gmail.com",
    linkedin: "https://linkedin.com/in/asad-sayyed-1080a1334",
    github: "https://github.com/asadzdt",
    instagram: "https://instagram.com/progasadsayyad"
  }
};

export const identityStrip = [
  {
    title: "The Engineer",
    dotType: "amber",
    body: "I build things that run in the physical world."
  },
  {
    title: "The Founder",
    dotType: "blue",
    body: "I build companies, not just products."
  },
  {
    title: "The Diplomat",
    dotType: "split",
    body: "10+ MUN chairs.I argue for the world I want to see."
  }
];

export const projects = [
  {
    id: "kyc",
    title: "AI-Powered KYC & AML Compliance System",
    tag: "FINALIST · PICT TECHFIESTA · TOP 40 / 700+ TEAMS",
    categories: ["AI & ML", "Security"],
    description: "End-to-end automated identity verification pipeline. Built OCR with structured field extraction, multi-factor document fraud detection (edge/texture/FFT/color analysis), ensemble face verification using OpenCV, and real-time compliance logging with SSE. Delivered full verification in 16–40 seconds on a scalable Firebase-backed architecture.",
    tech: ["Python", "Dockling", "OpenCV", "Firebase", "Deep Learning", "SSE", "OCR"],
    accent: "blue"
  },
  {
    id: "surveillance",
    title: "Multi-Node ESP32 Aerial Surveillance & Intrusion Detection",
    tag: "R&D PROJECT",
    categories: ["IoT & Hardware", "AI & ML"],
    description: "Distributed aerial surveillance system across multiple ESP32 nodes. Custom dual-core flight controller with cascaded PID loops and complementary filter attitude estimation. Multi-sensor fusion (PIR, microwave radar, ultrasonic, GPS, IMU vibration). Achieved ~250 Hz control loop stability with <5% false positive rate.",
    tech: ["ESP32", "PID Control", "YOLOv8", "ESP-NOW", "Node.js", "WebSockets", "IMU"],
    accent: "blue"
  },
  {
    id: "behavioral",
    title: "Behavioral Risk Intelligence Framework (Edge Surveillance AI)",
    tag: "EDGE AI",
    categories: ["AI & ML", "Security"],
    description: "Modular, event-driven AI surveillance using YOLOv8 + SORT for real-time multi-object tracking. Temporal behavioral modelling engine with weighted threat scoring (0–100) for loitering and zone breach detection. CPU-optimized inference via frame skipping and multithreading. 60–80% false alert reduction over baseline.",
    tech: ["YOLOv8", "SORT", "Python", "Multithreading", "OpenCV", "Edge Inference"],
    accent: "blue"
  },
  {
    id: "securebox",
    title: "ESP32 Secure Box — IoT Security System",
    tag: "PATENT FILED",
    categories: ["IoT & Hardware", "Security"],
    description: "Blockchain-style immutable access ledger on ESP32 using SPIFFS. REST APIs, SHA-256 hashing, I²C, UART, SoftAP Wi-Fi. OTP-based access system with vibration tamper detection. Patent filed for system design & architecture.",
    tech: ["ESP32", "SPIFFS", "SHA-256", "REST API", "I²C", "UART", "SoftAP"],
    accent: "amber" // Patent accent
  },
  {
    id: "watch",
    title: "Smart Wearable Safety Watch",
    tag: "PATENT FILED",
    categories: ["IoT & Hardware"],
    description: "IoT wearable with automated distress detection. Multi-sensor analysis, GPS tracking, wireless emergency alerts, image capture on trigger. Silent SOS with concealed activation and haptic feedback.",
    tech: ["ESP32", "GPS", "Multi-sensor", "Haptic", "Wireless", "IoT"],
    accent: "amber" // Patent accent
  },
  {
    id: "quadcopter",
    title: "Custom ESP32 Quadcopter Drone & Flight Controller",
    tag: "HARDWARE BUILD",
    categories: ["IoT & Hardware"],
    description: "Designed and built from scratch — frame, propulsion, electronics. Custom ESP32 flight controller with dual-loop PID stabilization, IMU-based attitude estimation, ESC motor control, and flight calibration.",
    tech: ["ESP32", "PID", "IMU", "ESC", "FreeRTOS", "Hardware Design"],
    accent: "blue"
  },
  {
    id: "gnss",
    title: "GNSS Multi-Layer Security Framework",
    tag: "IN PROGRESS · GPS SPOOFING DETECTION",
    categories: ["Security", "In Progress"],
    description: "A multi-layer GNSS security framework for autonomous UAV and UGV systems. Spoofing detection via multi-sensor cross-validation. Currently in active development.",
    tech: ["Arduino", "GPS", "IMU", "Python", "GNSS", "UAV Systems"],
    accent: "amber",
    inProgress: true
  },
  {
    id: "laser",
    title: "Laser Vibration Monitoring System for Hydraulic Infrastructure",
    tag: "IN PROGRESS · CWPRS RESEARCH",
    categories: ["IoT & Hardware", "In Progress"],
    description: "High-precision, non-contact 2D laser vibration monitoring for hydraulic structure health assessment. Research project at Central Water & Power Research Station (GoI – Ministry of Jal Shakti).",
    tech: ["Laser Sensing", "IoT", "Signal Processing", "Research"],
    accent: "blue",
    inProgress: true
  }
];

export const chairs = [
  { conference: "Evolve MUN", role: "Chairperson", committee: "UNCSW", year: "2025", location: "Mumbai" },
  { conference: "BHISMUN", role: "Chairperson", committee: "WHO", year: "2025", location: "Mumbai" },
  { conference: "VIT Pune Youth Parliament", role: "Director", committee: "Joint Parliamentary Committee", year: "2025", location: "Pune" },
  { conference: "Flames MUN", role: "Co-Chair", committee: "European Union", year: "2025", location: "Pune" },
  { conference: "VIT Pune MUN 2026", role: "Rapporteur", committee: "UNSC", year: "2026", location: "Pune" },
  { conference: "Lexicon MUN 2025", role: "Chairperson", committee: "ECOSOC", year: "2025", location: "Pune" },
  { conference: "Lexicon Junior MUN 2026", role: "Chairperson", committee: "UNESCO", year: "2026", location: "Pune" },
  { conference: "MIT MUN 2026", role: "Vice Moderator", committee: "AIPPM", year: "2026", location: "Pune" },
  { conference: "Sankalpa MUN 2026", role: "Vice Chairperson", committee: "UNSC", year: "2026", location: "Pune" },
  { conference: "2× Skillsphere Mock MUNs", role: "Elpro International", committee: "Mock MUN", year: "2025", location: "Pune" }
];

export const awards = [
  { conference: "VIT Pune MUN", award: "High Commission", type: "amber" },
  { conference: "VLP MUN Mumbai", award: "High Commission", type: "amber" },
  { conference: "VIT Pune Youth Parliament", award: "Best Delegate", type: "amber" },
  { conference: "IPA MUN", award: "Verbal Mention", type: "blue" },
  { conference: "Sarvodaya MUN", award: "Verbal Mention", type: "blue" },
  { conference: "DPCOE MUN", award: "Verbal Mention", type: "blue" },
  { conference: "7+ Additional Conferences", award: "Various Committees", type: "none" }
];

export const experience = [
  {
    title: "Founder & CEO",
    company: "Aetherion Technologies",
    period: "2025 — Present",
    year: "2025",
    description: "Building a B2B OS-layer software portfolio for the Indian market. Flagship products: LogLens (intelligent log management), ComplianceOS, WinHindi. Currently developing LangChain-based LLM application infrastructure.",
    tags: ["Startup", "B2B", "AI/ML", "LangChain", "SaaS"],
    type: "leadership"
  },
  {
    title: "AI-ML Research Summer Intern",
    company: "ELESPA HEV Pvt. Ltd.",
    period: "Jun 2025 — Present",
    year: "2025",
    description: "Designing an ESP32-based ignition and mode-switching control system for a hybrid two-wheeler. Hardware: ESP32 DevKit V1, 7-inch Nextion touchscreen HMI, relay control, Hall effect speed sensing. Also developed a Notion-based HEV software monitoring workspace covering BMS, SOC/SOH, regenerative braking, and OTA updates.",
    tags: ["ESP32", "HEV", "IoT", "Hardware", "Nextion", "BMS"],
    type: "engineering"
  },
  {
    title: "Project Intern",
    company: "CWPRS, Pune",
    period: "Jan 2026 — Apr 2026",
    year: "2026",
    description: "Central Water & Power Research Station — Government of India, Ministry of Jal Shakti. Contributing to applied IoT research and computational analysis. Current focus: high-precision non-contact laser vibration monitoring for hydraulic infrastructure.",
    tags: ["GoI", "IoT", "Research", "Hydraulics", "Signal Processing"],
    type: "engineering"
  },
  {
    title: "Web Development Intern",
    company: "Protect Life Sciences",
    period: "Jan 2026 — Feb 2026",
    year: "2026",
    description: "Built healthcare-focused web applications using React.js and Node.js.",
    tags: ["React", "Node.js", "Healthcare", "Web Dev"],
    type: "engineering"
  },
  {
    title: "Trainer",
    company: "SkillSphere Education",
    period: "Oct 2025 — Present",
    year: "2025",
    description: "MUN and public speaking trainer. Conduct sessions at Elpro International School and Lexicon International School, Pune.",
    tags: ["MUN", "Training", "Public Speaking", "Diplomacy"],
    type: "leadership"
  },
  {
    title: "Contributor",
    company: "GSSoC (GirlScript Summer of Code)",
    period: "2025",
    year: "2025",
    description: "Contributed to various open source repositories under the GirlScript Summer of Code framework, focusing on web optimization and JavaScript algorithms.",
    tags: ["Open Source", "GSSoC"],
    type: "engineering"
  },
  {
    title: "Campus Leadership",
    company: "VIT Pune Student Bodies",
    period: "Ongoing",
    year: "2024",
    description: "Associate Department Head — I2IOC. Corporate Relations Secretary — CSI VIT Pune. Core Member — R&D Cell, VIT Pune. USG Delegate Affairs- VIT Pune MUN",
    tags: ["Campus", "Leadership", "CSI VIT", "R&D Cell", "I2IOC"],
    type: "leadership"
  }
];

export const education = [
  {
    institution: "VIT Pune",
    degree: "B.Tech — Cybersecurity, Blockchain & IoT",
    period: "2023 — 2027",
    score: "CGPA: 8.7",
    highlight: true
  },
  {
    institution: "Nirmala Memorial Foundation College",
    degree: "Class XII — Commerce & Science",
    period: "2021 — 2023",
    score: "84%",
    highlight: false
  },
  {
    institution: "Crescent High School & Junior College",
    degree: "Class X",
    period: "2020 — 2021",
    score: "93.99%",
    highlight: false
  }
];

export const certifications = [
  { name: "Foundations of Cybersecurity", issuer: "Google", date: "July 2025" }
];

export const hackathons = [
  { name: "PICT Techfiesta", rank: "Top 40 / 700+ teams", project: "AI-Powered KYC & AML Compliance System" },
  { name: "BlockseBlock Blockchain Hackathon", rank: "Finalist", project: "ESP32 Secure Box" }
];

export const patents = [
  {
    title: "IoT-Based Intelligent Secure Box and Access Management System",
    year: "2025",
    number: "Filing No: 20252108912A"
  },
  {
    title: "Smart Distress Detection Wearable Safety Watch",
    year: "2025",
    number: "Filing No: 20252109847B"
  }
];

export const skills = {
  LANGUAGES: ["Python", "C", "Java", "C++"],
  WEB: ["React.js", "Node.js", "Express.js", "HTML5", "CSS3", "Next.js"],
  DATABASE: ["MongoDB", "SQL", "PostgreSQL", "Firebase"],
  "IoT & SYSTEMS": ["ESP32", "Arduino", "FreeRTOS", "Communication Protocols", "Edge Computing", "Data Networking"],
  "AI & ML": ["YOLOv8", "SORT", "OpenCV", "TensorFlow", "LangChain", "LSTMs", "Markov Chain", "KMeans"],
  SECURITY: ["SHA-256", "Blockchain", "GNSS Security", "KYC/AML"],
  TOOLS: ["Git", "GitHub", "GSAP", "Three.js", "Notion", "Vercel", "Railway"]
};

export const tickerItems = [
  "ELESPA HEV - AI ML Research",
  "AETHERION — B2B OS-layer products for Indian market",
  "La Grande MUN — Chief Advisor"
];

export const munPhilosophy = {
  quote: "A resolution is only as strong as the argument behind it. I've learned to build both.",
  body: "Diplomacy requires structure; engineering requires logic. The ability to broker alignment between opposing parties is built on the same systemic rigor that debugs a complex asynchronous loop. High-stakes negotiation is simply a human compiler."
};

export const ocEntries = [
  { institution: "Pune Model United Nations", role: "Conference Director" },
  { institution: "VIT Pune MUN", role: "Under Secretary General, Delegate Affairs" },
  { institution: "Sahyadri MUN", role: "Secretary General" },
    { institution: "La Grande MUN", role: "Chief Advisor to the Secretary General" }
];

export const outreachSchools = [
  { name: "Elpro International School", location: "Chinchwad, Pune" },
  { name: "Lexicon International School", location: "Kalyani Nagar, Pune" },
  { name: "Vibgyor School", location: "Hadapsar, Pune" }
];

export const laGrandeProject = {
  tags: ["Chief Advisor to the SG", "In Production"],
  title: "La Grande MUN",
  body: "Founding and advising a new MUN conference in the Mumbai Circuit. Building a delegate experience structured on rigorous debate and premium materials.",
  link: "https://www.instagram.com/lagrande.mun/"
};

export const contactChannels = [
  {
    name: "Email",
    handle: "progasadsayyad@gmail.com",
    url: "mailto:progasadsayyad@gmail.com",
    responseTime: "< 24 hrs",
    descriptor: "Fastest response",
    accent: "amber"
  },
  {
    name: "LinkedIn",
    handle: "linkedin.com/in/asad-sayyed-1080a1334",
    url: "https://linkedin.com/in/asad-sayyed-1080a1334",
    responseTime: "< 12 hrs",
    descriptor: "Professional work & updates",
    accent: "blue"
  },
  {
    name: "GitHub",
    handle: "github.com/asadzdt",
    url: "https://github.com/asadzdt",
    responseTime: "2–3 days",
    descriptor: "Open source code repositories",
    accent: "purple"
  },
  {
    name: "Instagram",
    handle: "@progasadsayyad",
    url: "https://instagram.com/progasadsayyad",
    responseTime: "varies",
    descriptor: "Social updates & network",
    accent: "pink"
  }
];

export const homeHeroData = {
  signalStatus: [
    { label: "INTERNSHIPS", status: "ACCEPTING", accent: "amber" },
    { label: "RESEARCH COLLABS", status: "OPEN", accent: "blue" },
    { label: "MUN INVITATIONS", status: "INVITED", accent: "amber" }
  ],
  heroTagline: "Engineer. Founder. Diplomat.",
  heroBio: "Building secure physical platforms and high-stakes consensus models at the intersection of firmware, AI, and international policy."
};

export const currentlyBuilding = [
  {
    tag: "AETHERION TECHNOLOGIES",
    title: "LogLens — Intelligent Log Management",
    body: "B2B SaaS OS-layer software for the Indian market. LangChain-based LLM application infrastructure powering intelligent log analysis, ComplianceOS, and WinHindi.",
    accent: "amber",
    size: "large"
  },
  {
    tag: "CWPRS · GOI RESEARCH",
    title: "Laser Vibration Monitoring",
    body: "High-precision non-contact 2D laser vibration sensing for hydraulic infrastructure health assessment.",
    accent: "blue",
    size: "small"
  },
  {
    tag: "ELESPA HEV · R&D",
    title: "ESP32 Ignition Control System",
    body: "Designing ESP32-based ignition and mode-switching control for a hybrid electric two-wheeler with Nextion HMI.",
    accent: "blue",
    size: "small"
  }
];
