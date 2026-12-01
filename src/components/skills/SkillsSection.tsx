"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import { Code2, Cpu, Database, Globe, Server, Wrench } from "lucide-react";
import { SKILL_CATEGORIES } from "@/data/skills";
import { Reveal, SectionHeading } from "@/components/ui/MotionPrimitives";

const CATEGORY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  languages: Code2,
  frontend: Globe,
  backend: Server,
  databases: Database,
  ai: Cpu,
  tools: Wrench,
};

const CARD_VARIANTS = ["glass-frosted", "glass-clear", "glass-blur"];

export function SkillsSection() {
  const [selectedId, setSelectedId] = useState<string>("all");

  const visibleCategories =
    selectedId === "all"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedId);

  return (
    <section id="skills" className="py-24 liquid-ambient-section">
      {/* Ambient Light Orbs */}
      <div
        aria-hidden="true"
        className="absolute top-12 right-1/4 w-[440px] h-[440px] rounded-full bg-orange-400/20 blur-[120px] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-10 left-1/5 w-[400px] h-[400px] rounded-full bg-cyan-400/20 blur-[120px] pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          eyebrow="Technical Stack"
          title="Skills & Capabilities"
          subtitle="Verified technologies across full-stack web, cross-platform mobile, edge APIs, and applied AI systems."
        />

        {/* Glass Pill Filter */}
        <Reveal className="flex flex-wrap justify-center gap-2.5 mb-12">
          <button
            type="button"
            onClick={() => setSelectedId("all")}
            className={`px-5 py-2.5 rounded-full text-xs font-mono uppercase tracking-wider transition-all ${
              selectedId === "all"
                ? "bg-white text-slate-950 font-bold shadow-lg shadow-white/20"
                : "glass-clear text-white/85 hover:text-white"
            }`}
          >
            All Categories
          </button>
          {SKILL_CATEGORIES.map((cat) => {
            const Icon = CATEGORY_ICONS[cat.id] || Code2;
            const active = selectedId === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedId(cat.id)}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-mono uppercase tracking-wider transition-all ${
                  active
                    ? "bg-white text-slate-950 font-bold shadow-lg shadow-white/20"
                    : "glass-clear text-white/85 hover:text-white"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {cat.title}
              </button>
            );
          })}
        </Reveal>

        {/* Liquid Glass Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleCategories.map((cat, idx) => {
            const Icon = CATEGORY_ICONS[cat.id] || Code2;
            const variant = CARD_VARIANTS[idx % CARD_VARIANTS.length];
            return (
              <motion.div
                key={cat.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                whileHover={{ y: -6 }}
                className={`${variant} p-7 transition-transform`}
              >
                <div className="flex items-center gap-3.5 mb-3">
                  <div className="w-11 h-11 rounded-2xl bg-white/15 border border-white/30 flex items-center justify-center text-white shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-semibold text-xl text-white tracking-tight">
                    {cat.title}
                  </h3>
                </div>

                <p className="text-sm text-white/75 mb-6 leading-relaxed">
                  {cat.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill.name}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium bg-white/12 border border-white/25 text-white backdrop-blur-md"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-300" />
                      {skill.name}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
