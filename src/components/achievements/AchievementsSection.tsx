"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Award, BadgeCheck, FileText, X } from "lucide-react";
import { ACHIEVEMENTS } from "@/data/achievements";
import { AchievementItem } from "@/types/portfolio";
import { Reveal, SectionHeading } from "@/components/ui/MotionPrimitives";

const GLASS_VARIANTS = ["glass-frosted", "glass-clear", "glass-blur"];

export function AchievementsSection() {
  const [selected, setSelected] = useState<AchievementItem | null>(null);

  return (
    <section id="achievements" className="py-24 liquid-ambient-section">
      {/* Ambient Light Orbs */}
      <div
        aria-hidden="true"
        className="absolute top-10 left-1/3 w-[420px] h-[420px] rounded-full bg-amber-500/20 blur-[120px] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-10 right-1/4 w-[380px] h-[380px] rounded-full bg-sky-400/20 blur-[120px] pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          eyebrow="Credentials & Milestones"
          title="Achievements & Certifications"
          subtitle="Internships, technical certifications, hackathon builds, research explorations, and leadership recognition."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ACHIEVEMENTS.map((item, idx) => {
            const glassClass = GLASS_VARIANTS[idx % GLASS_VARIANTS.length];
            return (
              <Reveal
                key={item.id}
                delay={idx * 0.05}
                className={`${glassClass} p-7 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="px-3.5 py-1 rounded-full text-xs font-mono bg-white/15 border border-white/25 text-white">
                      {item.category}
                    </span>
                    <Award className="w-5 h-5 text-amber-200" />
                  </div>

                  <h3 className="text-lg font-semibold text-white leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs font-mono text-white/60 mt-1">
                    {item.issuer} • {item.dateLabel}
                  </p>
                  <p className="mt-3 text-sm text-white/80 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-white/15">
                  <button
                    type="button"
                    onClick={() => setSelected(item)}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/12 border border-white/25 text-xs font-medium text-white hover:bg-white/20 transition-colors"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    Preview Credential
                  </button>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Frosted Credential Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="achievement-modal-title"
              className="glass-frosted max-w-lg w-full p-7 sm:p-8 text-white"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-2xl bg-white/15 border border-white/25 text-amber-200">
                    <BadgeCheck className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs font-mono uppercase tracking-wider text-amber-200">
                      {selected.category}
                    </span>
                    <h3
                      id="achievement-modal-title"
                      className="text-xl font-semibold text-white"
                    >
                      {selected.title}
                    </h3>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close credential preview"
                  className="p-2 rounded-full bg-white/15 border border-white/25 text-white hover:bg-white/25"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="mt-5 p-4 rounded-2xl bg-white/10 border border-white/20 space-y-1.5">
                <p className="text-[11px] font-mono text-white/60">
                  ISSUING ORGANIZATION
                </p>
                <p className="font-semibold text-white">{selected.issuer}</p>
                <p className="text-xs font-mono text-teal-200">
                  Status: {selected.dateLabel}
                </p>
              </div>

              <p className="mt-4 text-sm text-white/85 leading-relaxed">
                {selected.credentialSummary}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
