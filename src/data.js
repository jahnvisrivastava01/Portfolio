import resumeUrl from "./assets/JahnviSrivastava_Resume.pdf?url";

const cert = (file) => new URL(`./assets/certs/${file}`, import.meta.url).href;

// All portfolio content lives here — edit this file to update the site.

export const profile = {
  name: "Jahnvi Srivastava",
  role: "Full Stack Developer",
  location: "Navi Mumbai, Maharashtra",
  email: "jahnvisrivastava0104@gmail.com",
  github: "https://github.com/jahnvisrivastava01",
  linkedin: "https://www.linkedin.com/in/jahnvisrivastava20",
  resume: resumeUrl,
  summary:
    "Final-year B.Tech Computer Science student with hands-on experience in full-stack development, backend system design and data analytics. Completed 3 software internships, including engineering an enterprise Title Deed Management System at State Bank of India with ASP.NET Core MVC, C# and SQL Server. Proficient in Python, SQL, React, FastAPI, Node.js, PostgreSQL, Power BI and ML-driven text classification.",
};

export const buildPhrases = [
  "enterprise bank software",
  "job-market analytics",
  "fintech expense tools",
  "ML products end to end",
];

export const stats = [
  { value: "3", label: "Internships" },
  { value: "8.59", label: "CGPA" },
  { value: "140+", label: "LeetCode problems solved" },
];

export const experience = [
  {
    company: "State Bank of India (SBI)",
    role: "Full Stack Developer Intern",
    period: "Jun 2026 – Aug 2026",
    points: [
      "Engineered an enterprise-grade Title Deed Management System (TDMS) using ASP.NET Core MVC, C#, SQL Server, Entity Framework Core, Razor Views, Bootstrap, JavaScript and AJAX to digitise and manage property legal records.",
      "Implemented secure authentication, role-based access control modules, full CRUD workflows, normalised relational database schemas, server-side validation and document tracking.",
      "Followed layered MVC architecture and clean-code standards to keep the internal banking application maintainable, auditable and scalable.",
    ],
    stack: ["ASP.NET Core MVC", "C#", "SQL Server", "EF Core", "Razor", "AJAX"],
    certificates: [{ label: "Completion letter", href: cert("sbi-completion-letter.jpg") }],
  },
  {
    company: "Ibtidaa Tech",
    role: "Frontend Developer & Graphic Design Intern",
    period: "Jul 2025 – Sep 2025",
    points: [
      "Developed a responsive company portfolio website in React.js with modular, reusable UI components and interactive navigation across Home, Skills, Projects, Achievements and Contact sections.",
      "Designed the corporate logo, business cards and promotional graphics, maintaining a consistent brand identity across digital and print assets.",
    ],
    stack: ["React", "JavaScript", "CSS", "Branding", "Graphic Design"],
    certificates: [
      { label: "Front-end certificate", href: cert("ibtidaa-frontend-internship.jpg") },
      { label: "Design certificate", href: cert("ibtidaa-graphic-design-internship.jpg") },
    ],
  },
  {
    company: "StaxTech",
    role: "Software Development Intern",
    period: "May 2025 – Jun 2025",
    points: [
      "Built a responsive Weather Dashboard in HTML5, CSS3 and JavaScript that integrates external REST APIs to fetch, parse and visualise real-time meteorological data for user-searched cities.",
    ],
    stack: ["HTML", "CSS", "JavaScript", "REST API"],
    certificates: [{ label: "Internship certificate", href: cert("staxtech-internship.jpg") }],
  },
];

// Set `github` / `live` to the exact repo or deployment URL when available.
export const projects = [
  {
    title: "KeyGuard — Password Generator & Breach Audit",
    visual: "drive",
    category: ["fullstack","backend"],
    tagline: "Secure password generation, strength scoring and breach checks",
    points: [
      "Cryptographically secure passwords and Diceware passphrases using Python's secrets module.",
      "Entropy and zxcvbn strength analysis with estimated crack times.",
      "Have I Been Pwned breach check using k-anonymity, so the plaintext password is never sent to that service.",
    ],
    stack: ["React", "FastAPI", "Python", "zxcvbn"],
    github: "https://github.com/jahnvisrivastava01/password_generator",
    live: "https://password-generator-omega-ashy-38.vercel.app/",
  },
  {
    title: "Quick-Commerce — Delay & Inventory Analysis",
    visual: "market",
    category: ["data"],
    tagline: "Why 10-minute grocery orders arrive late and what runs out of stock",
    points: [
      "Cleaned four tables in pandas and split delivery time into store packing and rider travel using DuckDB SQL.",
      "Ranked dark stores by late-order rate and compared ratings for on-time and late deliveries.",
      "Calculated category reorder points and exported results for Power BI.",
    ],
    stack: ["Python", "Pandas", "DuckDB", "SQL", "Power BI"],
    github: "https://github.com/jahnvisrivastava01/Quick-Commerce-Delivery-Delay-Inventory-Analysis",
  },
  {
    title: "Indian Job Market Intelligence",
    visual: "market",
    category: ["data","fullstack"],
    tagline: "Full-stack analytics on ~98K Indian job listings",
    points: [
      "Seven pages — overview, market heatmaps, salary percentiles, skill lookup across 42K skills, skill-gap check and full-text job explorer — sharing one URL-based filter set.",
      "Cleaning pipeline in pandas: city normalisation, exact skill matching, salary outlier removal and a 21-family role classifier.",
      "ML salary predictor with P10/P50/P90 quantile models (scikit-learn), 21% median absolute error on held-out data.",
    ],
    stack: ["React", "TypeScript", "Tailwind", "Recharts", "FastAPI", "pandas", "scikit-learn"],
    github: "https://github.com/jahnvisrivastava01/Indian_Job_Market_Dashboard",
    live: "https://indian-job-market-dashboard.vercel.app",
  },
  {
    title: "Drive — Google Drive Clone",
    visual: "drive",
    category: ["fullstack"],
    tagline: "Full-stack cloud storage application",
    points: [
      "Email/password and Google Sign-In using JWT, bcrypt and Firebase Authentication.",
      "File upload, dashboard, recent, starred and delete flows built with Multer and MongoDB.",
      "Responsive EJS + Tailwind interface, deployed on Render.",
    ],
    stack: ["Node.js", "Express.js", "MongoDB", "Firebase", "JWT", "EJS", "Tailwind CSS"],
    github: "https://github.com/jahnvisrivastava01",
    live: "https://drive-iykg.onrender.com",
  },
  {
    title: "ResumeIQ — AI Resume Analyzer",
    visual: "resume",
    category: ["data","fullstack"],
    tagline: "ML-powered resume classification",
    points: [
      "React frontend and FastAPI backend with resume upload and text extraction.",
      "TF-IDF feature extraction and a Naive Bayes model to analyse and classify resume text.",
      "Deployed on Render for online access.",
    ],
    stack: ["React", "FastAPI", "Python", "TF-IDF", "Naive Bayes"],
    github: "https://github.com/jahnvisrivastava01/resume-analyzer",
    live: "https://resume-scanner-ai-363o.onrender.com",
  },
  {
    title: "SettleWise — Shared Expense Splitter",
    visual: "settle",
    category: ["fullstack","backend"],
    tagline: "Multi-tenant bill splitting with a paise-exact financial engine",
    points: [
      "Equal, exact, percentage and itemised splits, with GST and delivery shared in proportion to each member's items. All maths runs in integer paise and is covered by a node --test suite.",
      "Receipt OCR with Tesseract.js, IQR outlier flags on unusual expenses, and minimum-cash-flow debt simplification with UPI QR payouts.",
      "Firebase Auth with PostgreSQL workspaces and Admin / Member / Viewer roles, live multi-tab sync over SSE, idempotency keys, rate limiting and an append-only audit log enforced by database triggers.",
    ],
    stack: ["React", "Vite", "Node.js", "Express", "PostgreSQL", "Firebase Auth", "Tesseract.js", "SSE"],
    github: "https://github.com/jahnvisrivastava01",
    live: "https://settlewise-theta.vercel.app/",
  },
  {
    title: "FinSight — DS Workbench",
    visual: "finsight",
    category: ["data"],
    tagline: "Upload any dataset, get statistics and explainable ML in one workbench",
    points: [
      "Auto-detects binary, multi-class and continuous targets, strips ID and leakage columns, and audits missingness, skew and IQR outliers per feature.",
      "Hypothesis testing lab: Welch's t-test, one-way ANOVA and chi-square, with exact p-values and significance verdicts.",
      "Random Forest vs Logistic Regression benchmarks with ROC-AUC, permutation importance, tunable confusion matrices and a live inference simulator.",
    ],
    stack: ["Python", "Streamlit", "Pandas", "SciPy", "scikit-learn", "Plotly"],
    github: "https://github.com/jahnvisrivastava01/finsight",
    live: "https://jahnvisrivastava01-finsight-app-qikqq3.streamlit.app/",
  },
  {
    title: "Relay62 — URL Shortener & Click Analytics",
    visual: "relay",
    category: ["backend","fullstack"],
    tagline: "High-throughput URL shortener with privacy-safe click analytics",
    points: [
      "Generates compact Base62 slugs and custom aliases with optional expiry, validates destination URLs and serves fast 302 redirects backed by PostgreSQL and a cache layer, with load-testing scripts to benchmark redirect latency.",
      "Sliding-window rate limiting and URL safety checks guard against abuse. Clicks are logged asynchronously through background tasks, capturing device, browser, referrer, country and bot-versus-human classification.",
      "Daily unique visitors are counted with a salted SHA-256 hash, so raw IP addresses are never stored. The dashboard charts human vs bot clicks, cache hit rate and redirect latency, with light and dark themes and a pytest suite.",
    ],
    stack: ["Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "Base62", "Caching", "Rate limiting", "Render"],
    github: "https://github.com/jahnvisrivastava01/relay62",
    live: "https://relay62.onrender.com",
  },
  {
    title: "Smart Translator",
    visual: "translate",
    category: ["backend"],
    tagline: "Desktop multilingual translator with built-in pronunciation",
    points: [
      "Translates words, sentences and paragraphs between English, French, Hindi, Spanish, German and Italian using deep-translator.",
      "Text-to-speech pronunciation playback with gTTS and pygame, plus instant language swap and one-click copy of the translation.",
      "Dark CustomTkinter interface with threaded audio playback so the UI stays responsive while speech is generated.",
    ],
    stack: ["Python", "CustomTkinter", "deep-translator", "gTTS", "pygame", "Threading"],
    github: "https://github.com/jahnvisrivastava01/smart-translator",
  },
  {
    title: "Mumbai AQI Forecaster",
    visual: "aqi",
    category: ["data"],
    tagline: "Station-level air-quality dashboard with 48–72 hour forecasts",
    points: [
      "Tracks AQI across monitoring stations covering most of the Mumbai region, including Navi Mumbai, using live data from the OpenAQ API.",
      "Forecasts air quality 48 to 72 hours ahead and presents observed and predicted values together in an interactive dashboard.",
      "Deployed as a static site on Render, with a GitHub Actions workflow that refreshes the data every day.",
    ],
    stack: ["OpenAQ API", "Time-series forecasting", "Data dashboard", "GitHub Actions", "Render"],
    github: "https://github.com/jahnvisrivastava01/Mumbai_AQI_Forecaster",
    live: "https://mumbai-aqi-forecaster.onrender.com/",
  },
];


export const skills = [
  { group: "Languages", items: ["Python", "SQL", "C#", "JavaScript", "Dart", "C++"] },
  {
    group: "Data Analytics & ML",
    items: ["Power BI", "TF-IDF", "Naive Bayes", "Data Modeling", "Exploratory Data Analysis (EDA)", "Pandas", "Data Cleaning", "ETL Pipelines", "Text Classification", "Clickstream Analytics"],
  },
  {
    group: "Backend & Systems",
    items: ["FastAPI", "Node.js", "Express.js", "ASP.NET Core MVC", "Entity Framework Core", "REST APIs", "Caching", "Rate Limiting", "JWT & Firebase Auth"],
  },
  {
    group: "Frontend & Mobile",
    items: ["React.js", "Vite", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap", "Razor Views", "AJAX", "Flutter"],
  },
  { group: "Databases & Cloud", items: ["PostgreSQL", "SQL Server", "MongoDB", "SQLite", "Firebase Firestore", "Render", "Vercel"] },
  {
    group: "Core Concepts & Tools",
    items: ["Data Structures & Algorithms", "System Design", "OOP", "MVC Architecture", "Git", "GitHub", "Docker", "Postman", "Unit Testing (pytest)"],
  },
];

export const education = [
  {
    school: "Amity University Mumbai",
    degree: "B.Tech, Computer Science & Engineering",
    period: "2023 – 2027",
    detail: "CGPA: 8.59 / 10.0",
  },
  {
    school: "Ryan International School, Navi Mumbai",
    degree: "Senior Secondary (CBSE Class XII)",
    period: "2022 – 2023",
    detail: "72%",
  },
];

export const leadership = {
  title: "Technical Lead",
  org: "Google Developer Groups (GDG) On Campus, Amity University Mumbai",
  period: "2024 – 2025",
  points: [
    "Coordinated technical events — documentation, presentations and event logistics.",
    "Created presentation materials and maintained documentation for workshops and community activities.",
    "Worked with the organising team on running and promoting developer-focused campus events.",
  ],
};

export const achievements = [
  "Shortlisted among the top 72 of 1500+ teams at HackCelestial 2.0",
  "Solved 140+ problems on LeetCode, and earned the 100 Days Badge 2026",
];

export const hackathons = [
  {
    name: "NASA Space Apps Challenge 2026",
    date: "Nov 14–15, 2026",
    org: "NASA, in partnership with international space agencies",
    note: "Took part in the global hackathon, building solutions to challenges we face on Earth and in space.",
    badge: "Galactic Problem Solver certificate",
    image: cert("nasa-space-apps-2026.jpg"),
    size: [1000, 750],
  },
  {
    name: "Vibe2Ship",
    org: "Coding Ninjas in collaboration with Google for Developers",
    note: "Participated in India's biggest vibe-coding hackathon, building AI-powered solutions.",
    image: cert("vibe2ship.jpg"),
    size: [1000, 690],
  },
  {
    name: "GDG on Campus Solution Challenge",
    org: "Google Developer Groups on Campus, powered by Hack2skill",
    note: "Submitted an idea to the Solution Challenge, using AI to address real-world problems, and received a Certificate of Achievement for the initiative and contribution.",
    image: cert("gdg-solution-challenge.jpg"),
    size: [905, 599],
  },
  {
    name: "HackCelestial 2.0",
    date: "Sep 19–20, 2025",
    org: "Tech Alegria 2025, Pillai College of Engineering, New Panvel",
    note: "Competed at Tech Alegria 2025 and was shortlisted in the top 72 teams out of 1500+ teams.",
    badge: "Top 72 of 1500+ teams",
    image: cert("hackcelestial-2.jpg"),
    size: [1000, 702],
  },
  {
    name: "REALMS XR Hackathon",
    date: "Feb 19–20, 2025",
    org: "VISION KJSSE, sponsored by Parallax and SIIF",
    note: "Participated in a two-day extended-reality (XR) hackathon.",
    image: cert("realms-xr.jpg"),
    size: [1000, 694],
  },
];

export const certifications = [
  {
    name: "Full Stack Generative and Agentic AI with Python",
    issuer: "Udemy",
    date: "Oct 2026",
    category: "data",
    url: "https://ude.my/UC-59b8d6ce-ef61-468d-acb1-0e8f9fe0b4c8",
  },
  {
    name: "Power BI Masterclass from Scratch in 90 minutes",
    issuer: "Udemy",
    date: "Sep 2026",
    category: "data",
    url: "https://ude.my/UC-c8289877-2ba0-4a7f-8378-b7bb1c472394",
  },
  {
    name: "Backend Bootcamp 2026: Python, Flask, REST API, Docker, SQL",
    issuer: "Udemy",
    date: "Sep 2026",
    category: "dev",
    url: "https://ude.my/UC-adee775c-fd1b-47d8-bd75-70b127bb617c",
  },
  {
    name: "The Complete Flutter Development Bootcamp with Dart",
    issuer: "Udemy",
    date: "Sep 2026",
    category: "dev",
    url: "https://ude.my/UC-669134a0-80be-48c3-9c34-218d98d4cf70",
  },
  {
    name: "Full Stack Developer Intern: Project Completion Letter",
    issuer: "State Bank of India",
    date: "Aug 2026",
    category: "internship",
    image: cert("sbi-completion-letter.jpg"),
  },
  {
    name: "Discover Data Analysis",
    issuer: "Microsoft",
    date: "Jun 2026",
    category: "data",
    badge: cert("ms-discover-data-analysis.jpg"),
    url: "https://learn.microsoft.com/en-us/users/jahnvisrivastava-8098/achievements/wmmfq85n",
  },
  {
    name: "Explore Microsoft 365 Security Foundations",
    issuer: "Microsoft",
    date: "Jun 2026",
    category: "security",
    badge: cert("ms-365-security.jpg"),
    url: "https://learn.microsoft.com/en-gb/users/JahnviSrivastava-8098/achievements/3Z7SPXWH",
  },
  {
    name: "The Complete Full-Stack Web Development Bootcamp",
    issuer: "Udemy",
    date: "Jan 2026",
    category: "dev",
    url: "https://ude.my/UC-e452a0dd-17f2-47c0-b83b-225283c0380e",
  },
  {
    name: "GfG 160: 160 Days of Problem Solving",
    issuer: "GeeksforGeeks",
    category: "dev",
    url: "https://media.geeksforgeeks.org/courses/certificates/bebd11368f704a8f75634a22c2cff0e5.pdf",
  },
  {
    name: "Graphic Design & Media Intern",
    issuer: "Ibtidaa Tech",
    date: "Sep 2025",
    category: "internship",
    image: cert("ibtidaa-graphic-design-internship.jpg"),
  },
  {
    name: "Front-End Development Intern",
    issuer: "Ibtidaa Tech",
    date: "Aug 2025",
    category: "internship",
    image: cert("ibtidaa-frontend-internship.jpg"),
  },
  {
    name: "Front-End Developer Intern",
    issuer: "StaxTech",
    date: "Jun 2025",
    category: "internship",
    image: cert("staxtech-internship.jpg"),
  },
  {
    name: "Internship & Job Preparation Training",
    issuer: "Internshala",
    date: "Mar 2025",
    category: "security",
    image: cert("internshala-job-prep.jpg"),
  },
  { name: "Web Development Training", issuer: "Internshala", date: "Feb 2025", category: "dev", image: cert("internshala-web-dev.jpg") },
  { name: "Power BI Workshop", issuer: "OfficeMaster", date: "Feb 2025", category: "data", image: cert("officemaster-powerbi.jpg") },
  {
    name: "Introduction to Cybersecurity Awareness",
    issuer: "HP LIFE",
    date: "Oct 2024",
    category: "security",
    image: cert("hp-life-cybersecurity.jpg"),
  },
];

export const navLinks = [
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "hackathons", label: "Hackathons" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
];
