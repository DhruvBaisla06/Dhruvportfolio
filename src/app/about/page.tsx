import type { Metadata } from "next";
import { AboutSection } from "@/components/about/AboutSection";
import { SkillsSection } from "@/components/skills/SkillsSection";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Dhruv, B.Tech CSE (AI Specialization) student at Lingaya's Vidyapeeth, Full Stack Developer, and AI Engineer.",
};

export default function AboutPage() {
  return (
    <div className="pt-16">
      <AboutSection />
      <SkillsSection />
    </div>
  );
}
