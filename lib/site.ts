export const site = {
  name: "Ruby Hoseinzadeh",
  role: "Software Developer & AI Engineer",
  metaDescription:
    "Portfolio of Ruby Hoseinzadeh — software developer and AI engineer focused on production systems, LLM applications, and durable product engineering.",
  tagline:
    "Shipping reliable systems and thoughtful models — from APIs to production ML.",
  email: "ruby.hoseinzadeh@gmail.com",
  location: "Fresno, CA",
  social: {
    github: "https://github.com/Ruby1517",
    linkedin: "https://www.linkedin.com/in/ruby-hoseinzadeh/",
  },
  availability: "Open to selective collaborations — Q2 2026",
} as const;

/** First-screen landing: headline, proof points, CTAs */
export const hero = {
  kicker: "Full-stack · applied AI · data you can trust",
  titleBefore: "I ship software and models",
  titleHighlight: "built for production—not demos.",
  subtitle:
    "Ten-plus years in tech: from enterprise infrastructure to React, Node, and Python stacks; from multi-tenant AI SaaS and LLM agents to computer vision, MLOps, and platforms where data quality decides success.",
  pills: [
    "10+ years in technology",
    "AI SaaS · CV · MLOps",
    "PostgreSQL · FastAPI · Node · AWS",
  ] as const,
  ctaPrimary: "View flagship work",
  ctaSecondary: "Read my story",
  ctaEmail: "Email me",
} as const;

export const nav = [
  { href: "#about", label: "About" },
  { href: "#expertise", label: "Expertise" },
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
] as const;

export const about = {
  headline:
    "Production software, disciplined data, and AI that survives real users.",
  lead:
    "I bring ten-plus years in technology—from enterprise infrastructure to full-stack development and applied AI—to products where raw inputs, models, and business rules have to line up or the whole system fails.",
  body: [
    "Most recently at Granville Homes I built and evolved a full-stack inspection platform: React and Node.js, PostgreSQL at the center, ingestion and cleanup across SQL Server and CRM sources into one coherent model, and RBAC and validation so analytics and workflows stayed accurate. That role is where I cemented schema design, query performance, and data quality as non-negotiable before any AI layer or report goes live.",
    "On my own I’ve shipped GrowthPilot (multi-tenant AI marketing SaaS with billing and dashboards), GeoInspection-Pro (FastAPI, PostgreSQL, PostGIS, and spatial reporting), and vehicle damage detection with CV stacks, annotations, and training-to-inference discipline. The rest of my portfolio stretches into LLM agents—with routing, validation, and human escalation—healthcare risk scoring, streaming backends, and full MLOps pipelines with experiment tracking and model serving. I optimize for clarity, measurable behavior, and systems you can operate—not slide decks.",
  ],
};

export const expertise = {
  engineering: [
    "TypeScript / Node",
    "React & Next.js",
    "Python",
    "PostgreSQL & Redis",
    "AWS / GCP",
    "System design",
  ],
  ai: [
    "LLM applications",
    "RAG & embeddings",
    "Evals & monitoring",
    "Fine-tuning workflows",
    "MLOps basics",
    "Python ML stack",
  ],
};

export const projects = [
  {
    title: "AI-powered vehicle damage detection",
    subtitle: "Computer vision & MLOps",
    description:
      "AI-powered vehicle damage detection using computer vision to identify and classify damage from images. Includes annotation pipelines, model training workflows, and inference APIs spanning the full training-to-serving lifecycle.",
    tech: ["YOLO / CV", "Annotation", "FastAPI", "Training", "Inference"],
    href: "#",
  },
  {
    title: "MLOps Readmission",
    subtitle: "Hospital readmission · end-to-end MLOps",
    description:
      "End-to-end MLOps for predicting hospital readmissions: preprocessing, training, experiment tracking, and model deployment behind APIs with reproducible pipelines and CI/CD for ML.",
    tech: ["ML pipelines", "MLflow", "FastAPI", "CI/CD", "Model serving"],
    href: "#",
  },
  {
    title: "AI Inspection App",
    subtitle: "Construction & customer care inspections",
    description:
      "Production inspection management: inspectors log deficiencies with images, approval workflows, and AI-assisted damage detection and classification. Built for construction and post-sale use cases with strong system design.",
    tech: [
      "React",
      "Node.js",
      "MongoDB",
      "Box / S3",
      "RBAC",
      "AI pipeline",
    ],
    href: "#",
  },
  {
    title: "GrowthPilot",
    subtitle: "AI marketing platform · LLM & SaaS",
    description:
      "Multi-tenant AI marketing platform that automates content for small businesses using large language models: social posts, ad copy, SEO content, and email campaigns from business inputs and brand voice. Includes Stripe subscription billing, media storage, and a scalable API-driven architecture.",
    tech: [
      "LLM pipelines",
      "Next.js",
      "Node.js",
      "Multi-tenant",
      "Stripe",
      "Vercel",
      "S3",
    ],
    href: "https://www.use-growthpilot.ai/",
  },
  {
    title: "CardioMetrix",
    subtitle: "Cardio health · vitals & risk scoring",
    description:
      "Health analytics app for vitals, labs, and symptoms with daily risk scores and insights: anomaly detection, explainability-oriented outputs, and scheduled background processing with API and client integration.",
    tech: [
      "Time-series",
      "Risk engine",
      "Background jobs",
      "API",
    ],
    href: "#",
  },
  {
    title: "CareFlow AI",
    subtitle: "Healthcare analytics & risk insights",
    description:
      "Healthcare analytics platform that processes patient data for anomaly detection, risk prediction, and actionable insights—backend APIs, scoring, and automated notifications.",
    tech: [
      "Risk scoring",
      "APIs",
      "Data pipelines",
      "Notifications",
    ],
    href: "#",
  },
  {
    title: "Royal AI Assistant",
    subtitle: "Auto body shop · business AI agent",
    description:
      "AI assistant for an auto body business: customer interaction, damage estimation, and workflow automation. Combines image-aware workflows with LLM-driven communication and operational process integration via an API-driven backend.",
    tech: [
      "LLM",
      "CV hybrid",
      "Workflow automation",
      "API backend",
    ],
    href: "#",
  },
  {
    title: "AI Support Ticket Triage Agent",
    subtitle: "LLM agent · classification, routing & validation",
    description:
      "Intelligent system that classifies, prioritizes, and routes support tickets using LLMs: analyzes content, detects intent, assigns severity, and routes to the right team with validation, fallback logic, and human-in-the-loop review. Built for scale with event-driven, asynchronous processing and observability—suited to IT helpdesks and customer support in production.",
    tech: [
      "LLM APIs",
      "Node.js / FastAPI",
      "BullMQ / SQS",
      "Redis",
      "PostgreSQL / MongoDB",
      "AWS",
      "React (optional UI)",
    ],
    href: "#",
  },
  {
    title: "BTC Scanner",
    subtitle: "Real-time Bitcoin monitoring & analytics",
    description:
      "Real-time monitoring across multiple price sources to surface anomalies, latency differences, and arbitrage-style opportunities, with alerting and streaming-oriented data processing.",
    tech: [
      "Streaming data",
      "Event-driven",
      "API aggregation",
      "Alerting",
    ],
    href: "#",
  },
  {
    title: "Car Dealership App",
    subtitle: "Inventory, customers & sales workflows",
    description:
      "Full-stack dealership tool for inventory, customer interactions, and sales workflows with CRUD flows, role-based access, and a clean API-driven architecture.",
    tech: ["REST APIs", "CRUD", "RBAC", "Database modeling", "UI + API"],
    href: "#",
  },
];

export const experience = [
  {
    period: "2022 — Present",
    title: "Freelance Software Developer & Product Engineer",
    company: "Independent projects",
    detail:
      "Shipped GrowthPilot (use-growthpilot.ai), a multi-tenant AI marketing SaaS with backend APIs, billing, auth, and campaign analytics. Built GeoInspection-Pro: geospatial platform with FastAPI, PostgreSQL, PostGIS, spatial queries, and reporting. Delivered vehicle damage CV work—TensorFlow, PyTorch, OpenCV—with annotation pipelines and training datasets.",
  },
  {
    period: "Jun 2024 — Dec 2025",
    title: "Software Developer",
    company: "Granville Homes",
    detail:
      "Full-stack inspection management with React, Node.js, and PostgreSQL: ingestion pipelines for inspection data, images, and reports; integration from SQL Server and CRM into a unified model; schema design and query tuning for large datasets; validation, RBAC, and secure handling; features for trends, recurring issues, and cross-team data requirements.",
  },
  {
    period: "2002 — 2014",
    title: "Network & System Administrator",
    company: "GT Corporation — Iran",
    detail:
      "Ran Windows Server estates: Active Directory, DNS, DHCP, GPO, TCP/IP (IPv4/IPv6), firewalls, VPNs; provisioned accounts and workstations; shared resources, upgrades, and end-user support—strong foundation in production infrastructure before moving into software engineering.",
  },
];
