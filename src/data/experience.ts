import { ExperienceItem, LeadershipItem } from "@/types/portfolio";

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "kritivex",
    organization: "Kritivex Technology",
    role: "Co-Founder – Product & AI",
    employmentType: "Entrepreneurial / Leadership",
    duration: "Ongoing (Dates Verified Upon Publication)",
    summary:
      "Leading product strategy, AI system architecture, and full-stack software execution for digital products and client solutions.",
    responsibilities: [
      "Define product roadmaps, technical architecture, and AI integration strategies.",
      "Architect multi-agent AI workflows and full-stack web applications.",
      "Coordinate cross-functional development, prototyping, and product launches.",
    ],
    technologies: ["Next.js", "TypeScript", "Generative AI", "Multi-Agent AI Systems", "Cloudflare Workers"],
    achievements: [
      "Established product & AI engineering workflows from concept to prototype.",
      "Led technical scoping and solution design for multiple software initiatives.",
    ],
  },
  {
    id: "weblytech",
    organization: "Weblytech",
    role: "Software Developer",
    employmentType: "Software Development",
    duration: "Verified Role",
    summary:
      "Engineered full-stack web applications and internal business tools including CRM workflow modules.",
    responsibilities: [
      "Develop responsive frontend interfaces and RESTful backend services.",
      "Build and iterate on Weblytech CRM features for customer and workflow tracking.",
      "Collaborate on code quality, API integration, and deployment pipelines.",
    ],
    technologies: ["React.js", "Next.js", "Node.js", "REST APIs", "PostgreSQL", "Tailwind CSS"],
    achievements: [
      "Delivered core CRM workflow modules and client-facing web interfaces.",
      "Improved UI consistency and responsiveness across desktop and mobile views.",
    ],
  },
  {
    id: "gaotek",
    organization: "GAO Tek",
    role: "AI Content Writer Intern",
    employmentType: "Internship",
    duration: "Verified Internship",
    summary:
      "Researched and authored technical and AI-focused content, translating complex technology topics into clear documentation.",
    responsibilities: [
      "Produce structured technical articles and AI product documentation.",
      "Research emerging software, IoT, and artificial intelligence use cases.",
      "Collaborate with editorial and technical teams to meet publication standards.",
    ],
    technologies: ["Generative AI", "Prompt Engineering", "Technical Research"],
    achievements: [
      "Completed internship deliverables on schedule with high editorial accuracy.",
      "Strengthened technical communication and AI domain research skills.",
    ],
  },
];

export const LEADERSHIP_ITEMS: LeadershipItem[] = [
  {
    id: "codeforge-vp",
    title: "Vice President",
    organization: "Developer Club / CodeForge",
    badge: "Student Tech Leadership",
    description:
      "Guiding student developer initiatives, mentoring peers in full-stack and AI engineering, and driving technical community growth.",
    highlights: [
      "Technical event coordination & coding workshops",
      "Student community leadership & peer mentorship",
      "Project and team coordination across club builds",
    ],
  },
  {
    id: "kritivex-cofounder",
    title: "Co-Founder – Product & AI",
    organization: "Kritivex Technology",
    badge: "Entrepreneurship",
    description:
      "Spearheading product ideation, AI-driven engineering, and collaborative venture execution.",
    highlights: [
      "Product strategy & technical architecture",
      "AI integration & rapid MVP execution",
      "Team & stakeholder coordination",
    ],
  },
  {
    id: "event-coordination",
    title: "Technical Event & Team Coordinator",
    organization: "University & Developer Initiatives",
    badge: "Community & Execution",
    description:
      "Organizing hackathons, technical sessions, and collaborative engineering sprints for student builders.",
    highlights: [
      "End-to-end event planning & speaker coordination",
      "Cross-team project management & sprint reviews",
      "Fostering hands-on AI & software engineering culture",
    ],
  },
];
