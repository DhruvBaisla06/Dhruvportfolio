import type { Metadata } from "next";
import { ExperienceSection } from "@/components/experience/ExperienceSection";
import { AchievementsSection } from "@/components/achievements/AchievementsSection";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Dhruv's professional experience at Kritivex Technology, Weblytech, and GAO Tek, plus leadership and achievements.",
};

export default function ExperiencePage() {
  return (
    <div className="pt-16">
      <ExperienceSection />
      <AchievementsSection />
    </div>
  );
}
