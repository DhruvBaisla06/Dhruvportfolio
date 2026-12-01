import { ProjectCategory, ProjectItem } from "@/types/portfolio";

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "All Projects",
  "AI & Machine Learning",
  "Full Stack Development",
  "Mobile Applications",
  "SaaS & ERP",
  "Management Systems",
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "eduvex",
    name: "Eduvex",
    subtitle: "Education ERP & AI Learning Platform",
    description:
      "An education management platform designed to simplify institutional operations with integrated AI workflows.",
    longDescription:
      "Eduvex centralizes academic, administrative, and financial workflows for educational institutions while introducing intelligent assistance for students and faculty.",
    categories: ["SaaS & ERP", "AI & Machine Learning", "Full Stack Development"],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL", "AI API Integration"],
    status: "Ongoing",
    features: [
      "Student & Faculty management modules",
      "HR, Finance & Examination management",
      "Attendance & Assignment tracking",
      "AI Buddy & AI Smart Grader modules (in active development)",
    ],
    plannedFeatures: ["Institution-wide analytics dashboard & automated report generation"],
    githubUrl: "https://github.com/DhruvBaisla06",
    accentColor: "#3B82F6",
    iconKey: "graduation",
  },
  {
    id: "vaani-ai",
    name: "Vaani AI",
    subtitle: "Conversational AI Voice Assistant",
    description:
      "A voice-based AI assistant application built with Flutter and Dart focused on natural conversational interaction.",
    longDescription:
      "Vaani AI explores low-latency voice interfaces and conversational AI workflows on mobile, designed for hands-free assistance and smart query resolution.",
    categories: ["AI & Machine Learning", "Mobile Applications"],
    stack: ["Flutter", "Dart", "AI API Integration", "Generative AI"],
    status: "Prototype",
    features: [
      "Conversational voice interaction interface",
      "AI-powered natural language assistance",
      "Cross-platform Flutter mobile architecture",
    ],
    plannedFeatures: ["Future device-level integrations & OS action triggers"],
    githubUrl: "https://github.com/DhruvBaisla06",
    accentColor: "#8B5CF6",
    iconKey: "mic",
  },
  {
    id: "nyaya",
    name: "Nyaya",
    subtitle: "Legal Technology Platform",
    description:
      "A digital legal assistance application designed to connect users with accessible legal services and workflows.",
    longDescription:
      "Nyaya pairs a responsive Flutter client with an edge-first backend powered by Cloudflare Workers, Hono, D1, and R2 for fast document handling and legal service discovery.",
    categories: ["Mobile Applications", "Full Stack Development"],
    stack: ["Flutter", "Cloudflare Workers", "Hono", "Cloudflare D1", "Cloudflare R2"],
    status: "Ongoing",
    features: [
      "Edge API architecture with Hono on Cloudflare Workers",
      "Relational data persistence with Cloudflare D1",
      "Document storage integration via Cloudflare R2",
      "Mobile-first legal service discovery interface",
    ],
    githubUrl: "https://github.com/DhruvBaisla06",
    accentColor: "#06B6D4",
    iconKey: "scale",
  },
  {
    id: "livepulse",
    name: "LivePulse",
    subtitle: "Multi-User Personal Finance & Expense Tracker",
    description:
      "A multi-user personal finance management application with budget alerts, analytics charts, and data export.",
    longDescription:
      "LivePulse helps individuals and shared households track income and expenses in real time with visual breakdowns, threshold alerts, and portable exports.",
    categories: ["Full Stack Development", "Management Systems"],
    stack: ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "Supabase"],
    status: "Completed",
    features: [
      "Income tracking & categorized expense management",
      "Automated budget alerts & threshold monitoring",
      "Interactive financial analytics charts & visualizations",
      "Structured data export for reporting",
    ],
    githubUrl: "https://github.com/DhruvBaisla06",
    accentColor: "#10B981",
    iconKey: "wallet",
  },
  {
    id: "invitetrack",
    name: "InviteTrack",
    subtitle: "Centralized Invitation & Follow-Up System",
    description:
      "A centralized invitation, visit, and follow-up management platform with role-based access and exports.",
    longDescription:
      "InviteTrack streamlines event and outreach coordination by uniting contact directories, invitation statuses, visit logs, and structured team follow-ups.",
    categories: ["Management Systems", "Full Stack Development"],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL", "REST APIs"],
    status: "Completed",
    features: [
      "Contact & invitation lifecycle management",
      "Visit tracking & follow-up scheduling",
      "Role-based access control for teams",
      "Downloadable reports and data exports",
    ],
    githubUrl: "https://github.com/DhruvBaisla06",
    accentColor: "#6366F1",
    iconKey: "mail-check",
  },
  {
    id: "pickmate",
    name: "Pickmate",
    subtitle: "Collaborative Office Ordering Concept",
    description:
      "A collaborative office ordering application concept designed to simplify group-based ordering workflows.",
    longDescription:
      "Pickmate models a streamlined group-ordering experience for workplaces, reducing coordination overhead during team meal and supply orders.",
    categories: ["Mobile Applications", "SaaS & ERP"],
    stack: ["Flutter", "Dart", "REST APIs"],
    status: "Concept",
    features: [
      "Group cart & collaborative order pooling",
      "Team member item selection workflow",
      "Order summary & split coordination",
    ],
    githubUrl: "https://github.com/DhruvBaisla06",
    accentColor: "#F59E0B",
    iconKey: "coffee",
  },
  {
    id: "mohalla",
    name: "Mohalla",
    subtitle: "Community & Society Management Concept",
    description:
      "A society and neighborhood community management application concept for local coordination.",
    longDescription:
      "Mohalla is a product concept focused on digitizing residential society communication, announcements, and community member coordination.",
    categories: ["Mobile Applications", "Management Systems"],
    stack: ["Flutter", "Supabase", "Tailwind CSS"],
    status: "Concept",
    features: [
      "Resident directory & community announcements",
      "Issue reporting & notice board concept",
      "Digital society coordination workflows",
    ],
    githubUrl: "https://github.com/DhruvBaisla06",
    accentColor: "#EC4899",
    iconKey: "building",
  },
  {
    id: "trioloom",
    name: "Trioloom",
    subtitle: "Collaborative Business & Product Initiative",
    description:
      "A collaborative business and product initiative focused on building practical digital solutions.",
    longDescription:
      "Trioloom represents an ongoing collaborative product venture centered on rapid software execution, client problem-solving, and modern web architecture.",
    categories: ["Full Stack Development", "SaaS & ERP"],
    stack: ["Next.js", "TypeScript", "Node.js", "Tailwind CSS"],
    status: "Ongoing",
    features: [
      "Collaborative product architecture & prototyping",
      "Modern full-stack web delivery",
      "Iterative user feedback & product refinement",
    ],
    githubUrl: "https://github.com/DhruvBaisla06",
    accentColor: "#0EA5E9",
    iconKey: "layers",
  },
  {
    id: "weblytech-crm",
    name: "Weblytech CRM",
    subtitle: "Customer Relationship & Workflow Platform",
    description:
      "A CRM development initiative focused on customer relationship tracking and business workflow management.",
    longDescription:
      "Built as part of Weblytech engineering work, Weblytech CRM organizes client pipelines, interaction history, and internal team workflows.",
    categories: ["SaaS & ERP", "Management Systems", "Full Stack Development"],
    stack: ["React.js", "Node.js", "PostgreSQL", "REST APIs", "Tailwind CSS"],
    status: "Ongoing",
    features: [
      "Lead & client pipeline management",
      "Business workflow tracking & status updates",
      "Structured customer interaction records",
    ],
    githubUrl: "https://github.com/DhruvBaisla06",
    accentColor: "#8B5CF6",
    iconKey: "briefcase",
  },
  {
    id: "client-web-solutions",
    name: "Client & Business Web Solutions",
    subtitle: "Production Websites & Custom Business Apps",
    description:
      "Verified client websites and custom business software delivered with responsive UI and SEO optimization.",
    longDescription:
      "A collection of production-ready web applications and business websites engineered for speed, accessibility, and conversion.",
    categories: ["Full Stack Development"],
    stack: ["Next.js", "React.js", "Tailwind CSS", "Vercel"],
    status: "Completed",
    features: [
      "Responsive, mobile-first business interfaces",
      "SEO-optimized metadata & fast page loads",
      "Custom contact & enquiry integrations",
    ],
    githubUrl: "https://github.com/DhruvBaisla06",
    accentColor: "#3B82F6",
    iconKey: "globe",
  },
];
