import type {
  PaymentMethod,
  PaymentMilestone,
  PaymentStatusStage,
  ProjectItem,
  ServicePackage,
  TechCategory,
} from "@/types";

export const BRAND = {
  name: "Thyagaraaj",
  fullBrand: "Thyagaraaj | AI & Digital Solutions",
  owner: "Thyagaraaj D.S.",
  title: "AI Engineer | Full-Stack Developer | AI Agent Developer | Cloud & Data Solutions",
  shortRole: "AI Engineer & Full-Stack Developer",
  tagline: "Building Intelligent Digital Experiences for Businesses Worldwide.",
  education: "B.Tech Information Technology, Jerusalem College of Engineering, Chennai",
  about:
    "I specialize in developing AI-powered applications, intelligent automation systems, full-stack websites, cloud infrastructure, and data-driven business solutions. I enjoy helping businesses transform their ideas into practical digital products using modern technologies.",
  pricingPolicyMessage:
    "Every business has different requirements. Share your project details with us to receive a customized quotation. Final pricing and payment milestones will be confirmed through mutual agreement before development begins.",
  contact: {
    phoneDisplay: "+91 7338904742",
    phoneHref: "tel:+917338904742",
    whatsappHref: "https://wa.me/917338904742",
    email: "thyagaraaj124@gmail.com",
    emailHref: "mailto:thyagaraaj124@gmail.com",
    github: "https://github.com/thyagaraaj-oss",
    linkedin: "https://www.linkedin.com/in/thyaga-raaj-458b89340/",
  },
  indicativeInrRate: 84,
};

export const TARGET_MARKETS = [
  "USA",
  "United Kingdom",
  "Canada",
  "Australia",
  "Germany",
  "Europe",
  "India",
  "Worldwide",
];

export const COUNTRIES = [
  "United States",
  "United Kingdom",
  "Canada",
  "Australia",
  "Germany",
  "India",
  "France",
  "Netherlands",
  "Singapore",
  "United Arab Emirates",
  "Ireland",
  "New Zealand",
  "Sweden",
  "Switzerland",
  "Japan",
  "Other Country",
];

export const SERVICES: ServicePackage[] = [
  {
    id: "starter-website",
    shortTitle: "Starter Website",
    title: "Starter Business Website",
    badge: "Indicative Starting Price",
    pricingLabel: "Starting from $1,000 USD",
    pricingType: "starting",
    indicativeUsd: 1000,
    mutuallyExclusiveGroup: "website",
    summary:
      "A clean, mobile-first business website engineered for credibility, speed, and international enquiry conversion.",
    idealFor: "Startups, consultants, and small businesses launching online.",
    features: [
      "Professional business website",
      "Responsive mobile-first design",
      "Essential website pages",
      "Validated contact & enquiry form",
      "Basic SEO configuration",
      "Production website deployment",
    ],
  },
  {
    id: "full-website",
    shortTitle: "Full Website",
    title: "Full Website Development",
    badge: "Most Popular",
    pricingLabel: "Starting from $2,000 USD",
    pricingType: "starting",
    indicativeUsd: 2000,
    highlighted: true,
    mutuallyExclusiveGroup: "website",
    summary:
      "A custom full-stack web platform with advanced UI/UX, backend APIs, database architecture, and business workflows.",
    idealFor: "Growing companies needing custom functionality and scalability.",
    features: [
      "Complete custom website",
      "Advanced UI/UX design",
      "Multiple custom pages & flows",
      "Backend API integration",
      "Database integration where required",
      "Tailored business functionality",
      "Production deployment",
    ],
  },
  {
    id: "ai-agents-cloud-crm",
    shortTitle: "AI Agents + Cloud + CRM",
    title: "AI Agents + Cloud + CRM",
    badge: "Custom Quotation",
    pricingLabel: "Custom Quotation",
    pricingType: "custom",
    indicativeUsd: 1500,
    summary:
      "Intelligent AI assistants, lead qualification bots, CRM automation, and scalable AWS cloud infrastructure.",
    idealFor: "Teams automating customer support, enquiries, and sales pipelines.",
    features: [
      "AI customer support agent",
      "AI chatbot integration",
      "Automated customer enquiries",
      "AI lead qualification",
      "CRM integration & follow-ups",
      "AWS cloud integration",
      "Business workflow automation",
    ],
  },
  {
    id: "cybersecurity",
    shortTitle: "Cybersecurity",
    title: "Cybersecurity",
    badge: "Custom Quotation",
    pricingLabel: "Custom Quotation",
    pricingType: "custom",
    indicativeUsd: 1000,
    summary:
      "Hardened application security covering HTTPS/SSL, authentication, RBAC, API protection, and proactive monitoring.",
    idealFor: "Businesses handling sensitive customer data, APIs, or cloud apps.",
    features: [
      "Website security configuration",
      "HTTPS and SSL setup",
      "API protection & rate limiting",
      "Authentication and authorization",
      "Role-based access control (RBAC)",
      "Security testing & review",
      "Monitoring configuration",
    ],
  },
  {
    id: "data-analytics",
    shortTitle: "Data Analytics",
    title: "Data Analytics",
    badge: "Custom Quotation",
    pricingLabel: "Custom Quotation",
    pricingType: "custom",
    indicativeUsd: 1000,
    summary:
      "End-to-end data pipelines, KPI dashboards, sales and customer analytics, and automated executive reporting.",
    idealFor: "Decision-makers turning raw business data into clear insights.",
    features: [
      "Data collection pipelines",
      "Data cleaning & processing",
      "Business analytics dashboard",
      "Sales analytics",
      "Customer analytics",
      "KPI visualization",
      "Automated reporting & Power BI",
    ],
  },
];

export const PAYMENT_MILESTONES: PaymentMilestone[] = [
  {
    step: 1,
    percentage: 50,
    title: "Project Advance",
    timing: "Before project development begins",
    quote:
      "Your project officially starts after the 50% advance payment and scope approval.",
    process: [
      "Customer submits requirements",
      "We discuss the project scope",
      "Finalize customized quotation",
      "Customer approves the project agreement",
      "Customer pays 50% advance",
      "Project development starts",
    ],
    deliverableNote: "Kickoff, architecture plan, and active development begins.",
  },
  {
    step: 2,
    percentage: 30,
    title: "Demo Approval",
    timing: "After development of the agreed demo",
    quote: "Review your working project demo and approve the next milestone.",
    process: [
      "Share a working demo or staging link",
      "Customer reviews the implementation",
      "Customer provides feedback",
      "Complete agreed demo-stage corrections",
      "Customer pays 30% milestone",
    ],
    deliverableNote:
      "Staging/demo environment access only — final production handover occurs after Milestone 3.",
  },
  {
    step: 3,
    percentage: 20,
    title: "Final Delivery",
    timing: "Before final production handover",
    quote:
      "Complete the final payment to receive production deployment and project handover.",
    process: [
      "Complete final development",
      "Perform end-to-end testing",
      "Complete agreed corrections",
      "Prepare production deployment",
      "Customer pays remaining 20%",
      "Final production launch and ownership handover",
    ],
    deliverableNote:
      "Full production deployment, repository/access handover, and agreed documentation.",
  },
];

export const PAYMENT_METHODS: PaymentMethod[] = [
  {
    id: "stripe",
    name: "Stripe",
    subtitle: "Cards & Global Checkout",
    description:
      "Secure hosted checkout supporting major international debit/credit cards once the merchant gateway is configured.",
    regions: "USA, UK, CA, AU, EU & Global",
    currencies: "USD (primary)",
    integrationType: "Hosted Checkout",
    configuredEnvKey: "NEXT_PUBLIC_STRIPE_ENABLED",
  },
  {
    id: "paypal",
    name: "PayPal",
    subtitle: "International Wallet & Cards",
    description:
      "Widely trusted global checkout for overseas clients with hosted payment links and server-side verification.",
    regions: "Global (200+ markets)",
    currencies: "USD, EUR, GBP, AUD, CAD",
    integrationType: "Hosted Checkout",
    configuredEnvKey: "NEXT_PUBLIC_PAYPAL_ENABLED",
  },
  {
    id: "wise",
    name: "Wise",
    subtitle: "Low-Fee Bank Transfers",
    description:
      "Multi-currency international transfers using verified merchant bank details or approved Wise payment links.",
    regions: "USA, UK, EU, AU, CA, SG & more",
    currencies: "USD, EUR, GBP, AUD, CAD, INR",
    integrationType: "Approved Payment Link",
    configuredEnvKey: "NEXT_PUBLIC_WISE_PAYMENT_LINK",
  },
  {
    id: "payoneer",
    name: "Payoneer",
    subtitle: "B2B Global Payments",
    description:
      "Convenient receiving account option for agencies and corporate clients preferring B2B invoice settlements.",
    regions: "Worldwide Businesses",
    currencies: "USD, EUR, GBP",
    integrationType: "Approved Payment Link",
    configuredEnvKey: "NEXT_PUBLIC_PAYONEER_PAYMENT_LINK",
  },
  {
    id: "gpay",
    name: "Google Pay (GPay)",
    subtitle: "Fast UPI Payments",
    description:
      "Instant mobile UPI settlement option available for Indian clients using verified merchant UPI instructions.",
    regions: "India",
    currencies: "INR",
    integrationType: "Merchant Instructions",
    configuredEnvKey: "NEXT_PUBLIC_GPAY_UPI_ID",
  },
  {
    id: "paytm",
    name: "Paytm",
    subtitle: "India Digital Payments",
    description:
      "Domestic payment option for India-based projects via approved merchant payment link or UPI instructions.",
    regions: "India",
    currencies: "INR",
    integrationType: "Approved Payment Link",
    configuredEnvKey: "NEXT_PUBLIC_PAYTM_PAYMENT_LINK",
  },
];

export const PAYMENT_STATUS_STAGES: {
  stage: PaymentStatusStage;
  description: string;
}[] = [
  {
    stage: "Payment Pending",
    description: "Quotation approved and invoice issued; awaiting 50% advance.",
  },
  {
    stage: "Advance Received",
    description: "50% advance confirmed. Project kickoff & development active.",
  },
  {
    stage: "Demo Payment Received",
    description: "30% milestone confirmed after working demo review & approval.",
  },
  {
    stage: "Final Payment Received",
    description: "Final 20% confirmed. Preparing production launch & handover.",
  },
  {
    stage: "Project Completed",
    description: "Production deployed, ownership transferred, and project closed.",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "healthcare-multi-agent",
    title: "Healthcare AI Multi-Agent Platform",
    category: "Healthcare AI",
    status: "Prototype",
    description:
      "Multi-agent orchestration concept combining triage routing, knowledge retrieval, and structured summary agents to assist healthcare workflows responsibly.",
    features: [
      "Supervisor + specialist agent routing with LangGraph",
      "Retrieval-Augmented Generation (RAG) for reference medical guidelines",
      "Structured intake summaries and human-in-the-loop escalation",
      "Role-aware API access control design",
    ],
    techStack: ["Python", "FastAPI", "LangGraph", "LangChain", "OpenAI / Gemini", "PostgreSQL", "Next.js"],
    architecture: [
      "Next.js Frontend → FastAPI Gateway (JWT + RBAC)",
      "LangGraph Supervisor → Triage, RAG Knowledge, and Summary Agents",
      "Vector Store + PostgreSQL Audit Logs + Human Review Queue",
    ],
    githubUrl: "https://github.com/thyagaraaj-oss",
    liveDemoLabel: "Live Demo Coming Soon",
  },
  {
    id: "ai-customer-support",
    title: "AI Customer Support Assistant",
    category: "AI & Agents",
    status: "Prototype",
    description:
      "Omnichannel AI assistant designed to answer business FAQs, capture customer enquiries, qualify leads, and hand off complex tickets to human agents.",
    features: [
      "Context-aware RAG answering grounded in business documentation",
      "Automated lead qualification and structured enquiry capture",
      "CRM webhook integration for follow-up workflows",
      "Guardrails for fallback responses and escalation",
    ],
    techStack: ["TypeScript", "Next.js", "Python", "FastAPI", "OpenAI API", "Gemini API", "RAG"],
    architecture: [
      "Embeddable Chat Widget → Streaming API Route",
      "Retriever (Chunked Business Docs) → LLM Response Generator",
      "Lead Qualification Classifier → CRM API Webhook",
    ],
    githubUrl: "https://github.com/thyagaraaj-oss",
    liveDemoLabel: "Live Demo Placeholder",
  },
  {
    id: "banking-fraud-detection",
    title: "Banking Fraud Detection",
    category: "Security & FinTech",
    status: "Concept Project",
    description:
      "Anomaly detection and risk scoring workflow built to flag suspicious transaction patterns and surface explainable alerts for analyst review.",
    features: [
      "Transaction feature engineering and anomaly scoring pipeline",
      "Configurable risk thresholds and alert prioritization",
      "Analyst dashboard concept with audit trail views",
      "API-first scoring endpoint design",
    ],
    techStack: ["Python", "Pandas", "Scikit-Learn", "SQL", "FastAPI", "Power BI"],
    architecture: [
      "Transaction Stream / Batch CSV → Preprocessing & Feature Pipeline",
      "ML Risk Scoring Model → Threshold Rules Engine",
      "SQL Alert Store → Analyst Review Dashboard",
    ],
    githubUrl: "https://github.com/thyagaraaj-oss",
    liveDemoLabel: "Architecture Preview Only",
  },
  {
    id: "ai-diet-nutrition",
    title: "AI Diet & Nutrition Assistant",
    category: "Healthcare AI",
    status: "Prototype",
    description:
      "Personalized meal planning and nutrition guidance assistant using user preferences, dietary constraints, and structured goal tracking.",
    features: [
      "Conversational preference & allergy intake flow",
      "Structured meal plan generation with macro summaries",
      "Progress logging and daily habit check-ins",
      "Clean responsive mobile-first dashboard UI",
    ],
    techStack: ["React", "TypeScript", "Tailwind CSS", "Python", "FastAPI", "Gemini API"],
    architecture: [
      "Responsive React Client → FastAPI Profile & Planner Service",
      "Prompt-Structured LLM Engine → Dietary Constraint Validator",
      "PostgreSQL User Profile & Meal History",
    ],
    githubUrl: "https://github.com/thyagaraaj-oss",
    liveDemoLabel: "Live Demo Placeholder",
  },
  {
    id: "hybrid-dl-healthcare",
    title: "Hybrid Deep Learning Healthcare Monitoring",
    category: "Healthcare AI",
    status: "Concept Project",
    description:
      "Research-oriented architecture combining sequence and spatial deep learning models to analyze multi-signal health monitoring data.",
    features: [
      "Hybrid model design combining temporal and feature-level signals",
      "Automated preprocessing and signal normalization pipeline",
      "Alert threshold visualization for prototype evaluation",
      "Modular experiment tracking structure",
    ],
    techStack: ["Python", "Pandas", "Deep Learning", "FastAPI", "SQL", "Visualization"],
    architecture: [
      "Sensor / Sample Dataset → Signal Cleaning & Windowing",
      "Hybrid Deep Learning Pipeline → Risk Classification Output",
      "Monitoring Dashboard → Threshold Notification Layer",
    ],
    githubUrl: "https://github.com/thyagaraaj-oss",
    liveDemoLabel: "Research Concept",
  },
  {
    id: "business-crm-automation",
    title: "Business CRM Automation Platform",
    category: "Automation & CRM",
    status: "Concept Project",
    description:
      "Unified lead intake, AI qualification, automated follow-up scheduling, and executive pipeline reporting for service businesses.",
    features: [
      "Multi-source lead capture (web forms, email, chat)",
      "AI-assisted lead scoring and intent tagging",
      "Automated follow-up sequences and reminders",
      "Sales pipeline & conversion KPI dashboards",
    ],
    techStack: ["Next.js", "TypeScript", "Python", "FastAPI", "PostgreSQL", "AWS Lambda", "Power BI"],
    architecture: [
      "Web Forms & Chat → API Gateway → Lead Queue",
      "AWS Lambda Workers → AI Enrichment & CRM Sync",
      "PostgreSQL Warehouse → Analytics & Automated Reports",
    ],
    githubUrl: "https://github.com/thyagaraaj-oss",
    liveDemoLabel: "Live Demo Placeholder",
  },
];

export const TECH_STACK: TechCategory[] = [
  {
    title: "Frontend",
    subtitle: "Fast, accessible, mobile-first interfaces",
    items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion", "Responsive UI/UX"],
  },
  {
    title: "Backend",
    subtitle: "Reliable APIs & structured databases",
    items: ["Python", "FastAPI", "PostgreSQL", "REST APIs", "Pydantic Validation", "Webhook Handlers"],
  },
  {
    title: "AI & Agents",
    subtitle: "Practical LLM & multi-agent workflows",
    items: ["OpenAI API", "Gemini API", "LangChain", "LangGraph", "RAG Pipelines", "Multi-Agent Architecture"],
  },
  {
    title: "Cloud Infrastructure",
    subtitle: "Right-sized AWS deployment & monitoring",
    items: ["AWS S3", "AWS RDS", "AWS Lambda", "CloudWatch", "Vercel Hosting", "HTTPS / SSL"],
  },
  {
    title: "CRM & Automation",
    subtitle: "Streamlined lead & customer pipelines",
    items: ["CRM API Integrations", "Lead Management", "Lead Qualification", "Automated Follow-Ups", "Workflow Automation"],
  },
  {
    title: "Cybersecurity",
    subtitle: "Defense-in-depth application security",
    items: ["Authentication", "Authorization", "RBAC", "API Protection", "Signed Webhooks", "Secure Env Variables"],
  },
  {
    title: "Data Analytics",
    subtitle: "Decision-ready business intelligence",
    items: ["Python", "Pandas", "SQL", "Power BI", "KPI Dashboards", "Automated Reporting"],
  },
];

export const COMPARISON_ROWS = [
  {
    feature: "Primary Goal",
    starter: "Credible online presence",
    full: "Custom web platform",
    addons: "AI, Security & Analytics",
  },
  {
    feature: "Pricing Policy",
    starter: "From $1,000 USD",
    full: "From $2,000 USD",
    addons: "Custom quotation",
  },
  {
    feature: "Responsive UI/UX",
    starter: "Essential design",
    full: "Advanced custom UI/UX",
    addons: "Dashboard / chat UI",
  },
  {
    feature: "Backend & Database",
    starter: "Contact form only",
    full: "Custom API + DB",
    addons: "AI / CRM / Data pipelines",
  },
  {
    feature: "AI Agents & CRM",
    starter: "Optional add-on",
    full: "Optional add-on",
    addons: "Included in AI package",
  },
  {
    feature: "Security Hardening",
    starter: "HTTPS / SSL basics",
    full: "Auth + core hardening",
    addons: "RBAC + security testing",
  },
  {
    feature: "Payment Structure",
    starter: "50% / 30% / 20%",
    full: "50% / 30% / 20%",
    addons: "50% / 30% / 20%",
  },
];

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Calculator", href: "#calculator" },
  { label: "Projects", href: "#projects" },
  { label: "Tech Stack", href: "#tech-stack" },
  { label: "About", href: "#about" },
  { label: "Payments", href: "#payments" },
  { label: "Contact", href: "#contact" },
];
