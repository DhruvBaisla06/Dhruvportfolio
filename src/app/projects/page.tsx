import type { Metadata } from "next";
import { ProjectsSection } from "@/components/projects/ProjectsSection";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore Dhruv's software engineering and AI projects including Eduvex, Vaani AI, Nyaya, LivePulse, InviteTrack, and more.",
};

export default function ProjectsPage() {
  return (
    <div className="pt-16">
      <ProjectsSection />
    </div>
  );
}
