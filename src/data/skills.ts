import { SkillCategory } from "@/types/portfolio";

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "languages",
    title: "Programming Languages",
    description: "Core languages powering full-stack web, mobile, and AI systems.",
    accent: "from-blue-500 to-cyan-400",
    skills: [
      { name: "JavaScript", level: "Core" },
      { name: "TypeScript", level: "Core" },
      { name: "Python", level: "Core" },
      { name: "Dart", level: "Mobile" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend Development",
    description: "Responsive, accessible, and animated interfaces across web and mobile.",
    accent: "from-cyan-400 to-violet-500",
    skills: [
      { name: "React.js", level: "Core" },
      { name: "Next.js", level: "Core" },
      { name: "HTML5", level: "Core" },
      { name: "CSS3", level: "Core" },
      { name: "Tailwind CSS", level: "Core" },
      { name: "Flutter", level: "Cross-Platform" },
    ],
  },
  {
    id: "backend",
    title: "Backend Development",
    description: "Low-latency edge services, RESTful APIs, and scalable server runtimes.",
    accent: "from-violet-500 to-blue-500",
    skills: [
      { name: "Node.js", level: "Core" },
      { name: "REST APIs", level: "Core" },
      { name: "Cloudflare Workers", level: "Edge" },
      { name: "Hono", level: "Edge" },
    ],
  },
  {
    id: "databases",
    title: "Databases & Cloud",
    description: "Relational persistence, edge SQLite, and distributed object storage.",
    accent: "from-blue-600 to-indigo-400",
    skills: [
      { name: "Supabase", level: "BaaS" },
      { name: "PostgreSQL", level: "Relational" },
      { name: "Cloudflare D1", level: "Edge SQL" },
      { name: "Cloudflare R2", level: "Storage" },
    ],
  },
  {
    id: "ai",
    title: "AI & Machine Learning",
    description: "Applied generative AI, agentic orchestration, and intelligent workflows.",
    accent: "from-purple-500 to-cyan-400",
    skills: [
      { name: "Generative AI", level: "Applied" },
      { name: "Prompt Engineering", level: "Applied" },
      { name: "AI API Integration", level: "Production" },
      { name: "Multi-Agent AI Systems", level: "Architecture" },
      { name: "Machine Learning Fundamentals", level: "Foundation" },
    ],
  },
  {
    id: "tools",
    title: "Developer Tools",
    description: "Version control, API testing, and cloud deployment workflows.",
    accent: "from-sky-400 to-blue-600",
    skills: [
      { name: "Git", level: "Workflow" },
      { name: "GitHub", level: "Collaboration" },
      { name: "VS Code", level: "IDE" },
      { name: "Vercel", level: "Deployment" },
      { name: "Postman", level: "API Testing" },
    ],
  },
];
