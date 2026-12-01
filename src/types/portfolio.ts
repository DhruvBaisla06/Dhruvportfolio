export type ProjectStatus = "Completed" | "Ongoing" | "Prototype" | "Concept";

export type ProjectCategory =
  | "All Projects"
  | "AI & Machine Learning"
  | "Full Stack Development"
  | "Mobile Applications"
  | "SaaS & ERP"
  | "Management Systems";

export interface ProjectItem {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  longDescription: string;
  categories: Exclude<ProjectCategory, "All Projects">[];
  stack: string[];
  status: ProjectStatus;
  features: string[];
  plannedFeatures?: string[];
  githubUrl: string;
  liveUrl?: string;
  accentColor: string;
  iconKey:
    | "graduation"
    | "mic"
    | "scale"
    | "wallet"
    | "mail-check"
    | "coffee"
    | "building"
    | "layers"
    | "briefcase"
    | "globe";
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  accent: string;
  skills: {
    name: string;
    level: string;
  }[];
}

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  employmentType: string;
  duration: string;
  summary: string;
  responsibilities: string[];
  technologies: string[];
  achievements: string[];
}

export interface LeadershipItem {
  id: string;
  title: string;
  organization: string;
  badge: string;
  description: string;
  highlights: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  issuer: string;
  category:
    | "Internship"
    | "Certification"
    | "Hackathon"
    | "Research"
    | "Technical Event"
    | "Leadership";
  dateLabel: string;
  description: string;
  credentialSummary: string;
  documentUrl?: string;
}
