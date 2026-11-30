export const navItems = [
  { name: "About", link: "#about" },
  { name: "Projects", link: "#projects" },
  { name: "TechStack", short: "Stack", link: "#tech" },
  { name: "Experience", short: "Work", link: "#experience" },
  { name: "Coding Stats", short: "Stats", link: "#coding-stats" },
  { name: "Contact", link: "#contact" },
];

export const gridItems = [
  {
    id: 1,
    title: "SDE-1 at <span class='text-orange-300'>Humming Bird Web Solutions</span>, ex-Backend Intern at <span class='text-orange-300'>Akatsuki AI</span>",
    description: "Shipping LangGraph agentic workflows, 4-layer LLM guardrails, and FastAPI services on PostgreSQL/pgvector and Redis — from async document ingestion to idempotent billing webhooks.",
    className: "lg:col-span-3 md:col-span-6 md:row-span-4 lg:min-h-[60vh]",
    imgClassName: "w-full h-full object-cover",
    titleClassName: "justify-end",
    img: "/grid.svg",
    spareImg: "",
    link: "https://www.linkedin.com/in/karan-aggarwal-a13427276",
    linkText: "LinkedIn Profile"
  },
  {
    id: 2,
    // Title and description are rendered live from /api/leetcode (see components/LiveCpCard.tsx)
    title: "Competitive Programmer: <span class='text-emerald-300'>Codeforces Expert & LeetCode Knight</span>",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "",
    spareImg: "",
    link: "https://leetcode.com/u/aggarwalkaran241",
    linkText: "LeetCode Profile",
    link2: "https://codeforces.com/profile/KaranCipherKnight",
    linkText2: "Codeforces Profile"
  },
  {
    id: 3,
    title: "My <span class='text-violet-400'>tech stack</span>",
    description: "The core stack I ship with",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-center",
    img: "",
    spareImg: "",
  },
  {
    id: 4,
    title: "B.Tech in Computer Science & Engineering — <span class='text-sky-400'>PDPM IIITDM Jabalpur</span>",
    description: "Nov 2022 – May 2026 • Faridabad, Haryana. Coursework: DSA, System Design, DBMS, OS, Computer Networks.",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "w-full h-full",
    titleClassName: " flex flex-col justify-start",
    img: "/grid.svg",
    spareImg: "/b4.svg",
    link: "https://www.linkedin.com/in/karan-aggarwal-a13427276",
    linkText: "LinkedIn Profile"
  },
  {
    id: 5,
    title: "AI & Agentic Systems: <span class='text-rose-400'>Hybrid RAG, LLM Guardrails, FastAPI & Docker</span>",
    description: "LangGraph agents with hybrid RAG over PostgreSQL/pgvector, prompt-injection & PII guardrails, FastAPI services, and Dockerized deployments.",
    className: "md:col-span-3 md:row-span-2",
    imgClassName: "absolute right-0 bottom-0 md:w-96 w-60 ",
    titleClassName: "justify-center md:justify-start lg:justify-center",
    img: "/b5.svg",
    spareImg: "/grid.svg",
    link: "https://github.com/karanagg166",
    linkText: "GitHub Profile"
  },
  {
    id: 6,
    title: "Do you want to start a <span class='text-fuchsia-400'>project</span> together?",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-center md:max-w-full max-w-60 text-center",
    img: "",
    spareImg: "",
  },
];

export const projects = [
  {
    id: 2,
    title: "Quick Clinic — AI-Powered Telehealth & Care Platform (Aug 2025)",
    des: "Full-stack telehealth platform (Next.js, FastAPI, PostgreSQL, PostGIS) with geospatial clinic discovery, physician scheduling, and row-level locking for 0 double-bookings. LangGraph clinical assistant (pgvector, OCR) automates visit scheduling via schema-checked API tools and surfaces cited insights from lab reports, prescriptions, and vitals using hybrid RAG. Redis semantic caching plus real-time consultations and operational analytics over Socket.IO. HTTP-only JWT auth with RBAC across 3 portals (Admin, Doctor, Patient), clinician onboarding approvals, and compliance audit trails.",
    images: [
      "/images/projects/quick-clinic/01-overview.png",
      "/images/projects/quick-clinic/02-main-feature.png",
      "/images/projects/quick-clinic/03-secondary-feature.png",
    ],
    iconLists: ["/nextjs.svg", "/re.svg", "/Typescript.png", "/nojde.png", "/socketio.png", "/docker.png"],
    techStack: ["Next.js", "React", "TypeScript", "Node.js", "FastAPI", "PostgreSQL", "PostGIS", "pgvector", "Redis", "LangGraph", "OCR", "Socket.IO", "Docker"],
    link: "https://github.com/karanagg166/Quick-Clinic",
    color: "text-green-200"
  },
  {
    id: 1,
    title: "Exam-Arena — Proctored Online Examination System",
    des: "Proctored exam flow auto-flagging 100% of fullscreen-exit and tab-switch violations with auto-submit. Automated CI/CD GitHub Actions workflow for Docker images, teacher dashboard, and RBAC.",
    images: [
      "/images/projects/examarena/01-overview.png",
      "/images/projects/examarena/02-main-feature.png",
      "/images/projects/examarena/03-secondary-feature.png",
    ],
    iconLists: ["/nextjs.svg", "/re.svg", "/flask.svg", "/docker.png", "/github.png"],
    link: "https://github.com/karanagg166/ExamArena",
    color: "text-blue-200"
  },
  {
    id: 3,
    title: "Search Sphere — Hybrid RAG & Semantic Document Search",
    des: "Enterprise semantic document intelligence engine combining dense sentence embeddings and sparse BM25 retrieval via Reciprocal Rank Fusion (RRF) with Cohere reranking.",
    images: [
      "/images/projects/search-sphere/01-overview.png",
      "/images/projects/search-sphere/02-main-feature.png",
      "/images/projects/search-sphere/03-secondary-feature.png",
    ],
    iconLists: ["/nextjs.svg", "/Typescript.png", "/flask.svg", "/docker.png", "/github.png"],
    link: "https://github.com/karanagg166/search-sphere",
    color: "text-sky-200"
  },
  {
    id: 4,
    title: "Shop Sizzle — E-Commerce Browsing & Order Tracking System",
    des: "Product browsing and filtering system with category-based search. Secured 100% user sessions with JWT authentication and bcrypt hashing, featuring real-time order tracking.",
    images: [
      "/images/projects/shopsizzle/01-overview.png",
      "/images/projects/shopsizzle/02-main-feature.png",
      "/images/projects/shopsizzle/03-secondary-feature.png",
    ],
    iconLists: ["/re.svg", "/nojde.png", "/Express1.png", "/Mongod.png", "/Tailwindcs.png"],
    link: "https://github.com/karanagg166/ShopSizzle",
    color: "text-purple-200"
  },
  {
    id: 5,
    title: "Stellar Stocks — Real-Time Stock Market Analytics & Portfolio",
    des: "Financial analytics platform providing live candlestick charting, technical indicators, portfolio tracking, and market sector performance heatmaps.",
    images: [
      "/images/projects/stellar-stocks/01-overview.png",
      "/images/projects/stellar-stocks/02-main-feature.png",
      "/images/projects/stellar-stocks/03-secondary-feature.png",
    ],
    iconLists: ["/nextjs.svg", "/re.svg", "/Typescript.png", "/Tailwindcs.png", "/github.png"],
    link: "https://github.com/karanagg166/stellar-stocks",
    color: "text-amber-200"
  },
  {
    id: 6,
    title: "Wallet Track — Personal Financial Ledger & Spending Analytics",
    des: "Full-featured financial tracking suite with categorized income/expense transaction ledgers, cash flow summaries, and monthly spending analytics.",
    images: [
      "/images/projects/wallet-track/01-overview.png",
      "/images/projects/wallet-track/02-main-feature.png",
      "/images/projects/wallet-track/03-secondary-feature.png",
    ],
    iconLists: ["/re.svg", "/Typescript.png", "/Tailwindcs.png", "/Mongod.png", "/github.png"],
    link: "https://github.com/karanagg166/Wallet-Track",
    color: "text-emerald-200"
  },
  {
    id: 7,
    title: "URL Shortener — Dynamic Link Management & Click Analytics",
    des: "High-performance link redirection engine with customizable slugs, expiration dates, real-time click volume tracking, and geographic analytics.",
    images: [
      "/images/projects/url-shortener/01-overview.png",
      "/images/projects/url-shortener/02-main-feature.png",
      "/images/projects/url-shortener/03-secondary-feature.png",
    ],
    iconLists: ["/nextjs.svg", "/Typescript.png", "/docker.png", "/github.png"],
    link: "https://github.com/karanagg166/url-shortner",
    color: "text-indigo-200"
  },
  {
    id: 8,
    title: "PennySaver — Smart Budgeting & Savings Goal Tracker",
    des: "Personal budgeting assistant helping users establish savings targets, monitor spending velocities, and track category-by-category financial health.",
    images: [
      "/images/projects/pennysaver/01-overview.png",
      "/images/projects/pennysaver/02-main-feature.png",
      "/images/projects/pennysaver/03-secondary-feature.png",
    ],
    iconLists: ["/re.svg", "/Typescript.png", "/Tailwindcs.png", "/github.png"],
    link: "https://github.com/karanagg166/PennySaver",
    color: "text-teal-200"
  },
  {
    id: 9,
    title: "Tenkisense — Atmospheric Weather Intelligence & AI Advisor",
    des: "Multilingual weather platform delivering hyper-local atmospheric forecasts paired with an AI advisor for weather-driven activity recommendations.",
    images: [
      "/images/projects/tenkisense/01-overview.png",
      "/images/projects/tenkisense/02-main-feature.png",
      "/images/projects/tenkisense/03-secondary-feature.png",
    ],
    iconLists: ["/nextjs.svg", "/re.svg", "/Typescript.png", "/Tailwindcs.png", "/github.png"],
    link: "https://github.com/karanagg166/tenkisense",
    color: "text-cyan-200"
  },
];

export const workExperience = [
  {
    id: 1,
    title: "Software Development Engineer (SDE-1)",
    org: "Humming Bird Web Solutions",
    location: "Pune, India",
    date: "Jun 2026 – Sep 2026",
    bullets: [
      "Engineered an async document ingestion pipeline (FastAPI, PostgreSQL, pgvector, Redis) for enterprise PDFs with layout-aware OCR, structure-preserving chunking, SHA-256 deduplication, and 3-attempt DLQ retries.",
      "Designed a 4-layer LLM guardrail middleware enforcing prompt-injection defense, pre-inference PII redaction, tenant- and role-scoped tool allowlisting, and strict Pydantic schema checks.",
      "Established output groundedness verification against retrieved source chunks with fail-closed fallbacks, capping unsupported claims under 3%.",
      "Secured vector indexing with ingestion-time RAG-poisoning sanitization, versioned stale-chunk cleanup on document updates, and document-level ACLs, enforcing 0 cross-tenant retrieval leaks.",
      "Orchestrated stateful LangGraph extraction workflows with PostgreSQL checkpointing and confidence-gated branching, routing ambiguous records to a Next.js HITL review queue under step and token caps.",
    ],
    techStack: ["FastAPI", "Python", "LangGraph", "PostgreSQL", "pgvector", "Redis", "Next.js", "Pydantic"],
    thumbnail: "/exp3.svg",
  },
  {
    id: 2,
    title: "Backend Engineering Intern",
    org: "Akatsuki AI",
    location: "Remote",
    date: "Jan 2026 – Mar 2026",
    bullets: [
      "Developed idempotent Razorpay billing and subscription webhook handlers in FastAPI using HMAC-SHA256 verification, event-ID tracking, and atomic ledger commits, ensuring 0 duplicate credit grants.",
      "Hardened outbound third-party REST API integrations with per-request timeouts, bounded retries using exponential backoff with jitter, and automated failovers during upstream rate-limit surges.",
      "Decoupled 3 compute-intensive SaaS workflows (usage aggregation, billing reconciliation, report exports) from HTTP threads via Redis task queues and tenant sliding-window rate limits.",
      "Resolved concurrent credit overspend race conditions via atomic conditional PostgreSQL updates, enforcing 0 negative-balance anomalies at the row level.",
      "Deployed a Redis cache-aside layer with event-driven invalidation for workspace plan entitlements, eliminating redundant database lookups on authenticated API requests.",
    ],
    techStack: ["FastAPI", "Python", "PostgreSQL", "Redis", "Razorpay", "REST APIs"],
    thumbnail: "/exp4.svg",
  },
];

export const socialMedia = [
  {
    id: 1,
    img: "/git.svg",
    navigate: "https://github.com/karanagg166"
  },
  {
    id: 2,
    img: "/instagram.jpg",
    navigate: "https://www.instagram.com/karanagg166/"
  },
  {
    id: 3,
    img: "/link.svg",
    navigate: "https://www.linkedin.com/in/karan-aggarwal-a13427276"
  },
];

export const photowall = [
  { id: 1, img: "/p1.svg" },
  { id: 2, img: "/p2.svg" },
  { id: 3, img: "/p3.svg" },
  { id: 4, img: "/p4.svg" },
  { id: 5, img: "/p5.svg" },
  { id: 6, img: "/p6.svg" },
];

export const stack = [
  "/nextjs.svg",
  "/React.png",
  "/Typescript.png",
  "/Javascript.png",
  "/nojde.png",
  "/Express1.png",
  "/Mongod.png",
  "/Tailwindcs.png",
  "/socketio.png",
  "/docker.png",
  "/github.png",
  "/postman.png",
];

export const skillGroups = [
  {
    title: "Languages",
    accent: "text-sky-300",
    items: ["Python", "Java", "C++", "C", "TypeScript", "JavaScript", "SQL"],
  },
  {
    title: "AI & Agentic Systems",
    accent: "text-rose-300",
    items: ["LangGraph", "LangChain", "Hybrid RAG", "Document Ingestion", "OCR", "pgvector", "LLM Guardrails", "Prompt Injection & RAG-Poisoning Defense", "PII Redaction", "Incremental Indexing", "Pydantic", "Tool Calling", "HITL"],
  },
  {
    title: "Backend & Databases",
    accent: "text-emerald-300",
    items: ["FastAPI", "Node.js", "Express.js", "RESTful APIs", "Socket.IO", "PostgreSQL", "PostGIS", "Redis", "MongoDB", "Async Task Queues", "Semantic Caching", "Rate Limiting", "JWT", "RBAC", "Idempotent Webhooks"],
  },
  {
    title: "Frontend & DevOps",
    accent: "text-violet-300",
    items: ["Next.js", "React.js", "Tailwind CSS", "Docker", "Git", "GitHub Actions (CI/CD)", "Razorpay Integration"],
  },
  {
    title: "CS Fundamentals",
    accent: "text-amber-300",
    items: ["Data Structures & Algorithms", "System Design", "DBMS", "Operating Systems", "Computer Networks"],
  },
];

export const codingProfiles = [
  {
    id: "codeforces",
    name: "Codeforces",
    handle: "KaranCipherKnight",
    rank: "Expert",
    rankBadge: "Expert",
    rating: 1606,
    maxRating: 1606,
    solved: "810+",
    percentile: "Top 5%",
    link: "https://codeforces.com/profile/KaranCipherKnight",
    color: "#3b82f6",
    gradient: "from-blue-600/20 via-sky-500/10 to-transparent",
    borderColor: "border-blue-500/30 hover:border-blue-400",
    badgeColor: "bg-blue-500/15 text-blue-400 border-blue-500/30",
    glowColor: "rgba(59, 130, 246, 0.25)",
    tag: "Div. 1 / Div. 2 Contests",
    stats: [
      { label: "Rating", value: "1606" },
      { label: "Rank", value: "Expert" },
      { label: "Problems", value: "810+" },
      { label: "Global", value: "Top 5%" },
    ],
  },
  {
    // All LeetCode numbers are fetched live from /api/leetcode (see components/LeetCodeStatsProvider.tsx).
    id: "leetcode",
    name: "LeetCode",
    handle: "aggarwalkaran241",
    link: "https://leetcode.com/u/aggarwalkaran241",
    color: "#f59e0b",
    gradient: "from-amber-500/20 via-yellow-500/10 to-transparent",
    borderColor: "border-yellow-500/30 hover:border-yellow-400",
    badgeColor: "bg-amber-500/15 text-amber-400 border-amber-500/30",
    glowColor: "rgba(245, 158, 11, 0.25)",
  },
  {
    id: "codechef",
    name: "CodeChef",
    handle: "code_rush03",
    rank: "3★ Star",
    rankBadge: "3★ Division 2",
    rating: 1624,
    maxRating: 1624,
    solved: "200+",
    percentile: "Div 2",
    link: "https://www.codechef.com/users/code_rush03",
    color: "#8b5cf6",
    gradient: "from-purple-600/20 via-indigo-500/10 to-transparent",
    borderColor: "border-purple-500/30 hover:border-purple-400",
    badgeColor: "bg-purple-500/15 text-purple-400 border-purple-500/30",
    glowColor: "rgba(139, 92, 246, 0.25)",
    tag: "3-Star Rated",
    stats: [
      { label: "Rating", value: "1624" },
      { label: "Stars", value: "3★" },
      { label: "Division", value: "Div 2" },
      { label: "Global Rank", value: "#408" },
    ],
  },
  {
    id: "cses",
    name: "CSES Problem Set",
    handle: "KARANAGGARWAL",
    userId: "225098",
    rank: "Algorithm Solver",
    rankBadge: "Algorithms",
    rating: null,
    maxRating: null,
    solved: "110+",
    submissions: "354",
    percentile: "Core DSA",
    link: "https://cses.fi/user/225098",
    color: "#10b981",
    gradient: "from-emerald-600/20 via-teal-500/10 to-transparent",
    borderColor: "border-emerald-500/30 hover:border-emerald-400",
    badgeColor: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
    glowColor: "rgba(16, 185, 129, 0.25)",
    tag: "Advanced DSA",
    stats: [
      { label: "Solved", value: "110+" },
      { label: "Submissions", value: "354" },
      { label: "Language", value: "100% C++" },
      { label: "User ID", value: "225098" },
    ],
  },
  {
    id: "gfg",
    name: "GeeksforGeeks",
    handle: "aggarwalkaran241",
    rank: "Institute Rank #39",
    rankBadge: "Campus Rank #39",
    rating: 891,
    maxRating: 891,
    solved: "255+",
    percentile: "105 Days Streak",
    link: "https://www.geeksforgeeks.org/profile/aggarwalkaran241",
    color: "#2f8d46",
    gradient: "from-green-600/20 via-emerald-500/10 to-transparent",
    borderColor: "border-green-500/30 hover:border-green-400",
    badgeColor: "bg-green-500/15 text-green-400 border-green-500/30",
    glowColor: "rgba(47, 141, 70, 0.25)",
    tag: "Coding Score 891",
    stats: [
      { label: "Score", value: "891" },
      { label: "Solved", value: "255+" },
      { label: "POTD Streak", value: "105 Days" },
      { label: "Campus Rank", value: "#39" },
    ],
  },
];

export const githubOverview = {
  username: "karanagg166",
  profileUrl: "https://github.com/karanagg166",
  publicRepos: 37,
  keyLanguages: ["Python", "TypeScript", "C++", "Next.js", "Docker"],
};


