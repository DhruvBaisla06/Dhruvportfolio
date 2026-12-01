"use client";

import React, { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { Award, Briefcase, CheckCircle2, Users } from "lucide-react";
import { EXPERIENCES, LEADERSHIP_ITEMS } from "@/data/experience";
import { Reveal, SectionHeading } from "@/components/ui/MotionPrimitives";

const GLASS_ROTATION = ["glass-frosted", "glass-clear", "glass-blur"];

export function ExperienceSection() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 70%"],
  });
  const spineScaleY = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <section id="experience" className="py-24 liquid-ambient-section">
      {/* Ambient Light Orbs */}
      <div
        aria-hidden="true"
        className="absolute top-24 left-1/6 w-[440px] h-[440px] rounded-full bg-amber-400/20 blur-[120px] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-20 right-1/6 w-[420px] h-[420px] rounded-full bg-teal-400/20 blur-[120px] pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          eyebrow="Experience & Journey"
          title="Professional Experience"
          subtitle="Hands-on engineering, AI product strategy, and technical execution across startups and internships."
        />

        <div ref={timelineRef} className="relative max-w-4xl mx-auto">
          <div
            aria-hidden="true"
            className="absolute left-5 sm:left-8 top-0 bottom-0 w-[2px] bg-white/15 rounded-full"
          />
          <motion.div
            aria-hidden="true"
            style={{ scaleY: spineScaleY }}
            className="absolute left-5 sm:left-8 top-0 bottom-0 w-[2px] origin-top rounded-full bg-gradient-to-b from-amber-300 via-white to-teal-300 shadow-[0_0_16px_rgba(255,255,255,0.5)]"
          />

          <div className="space-y-8">
            {EXPERIENCES.map((exp, idx) => {
              const glassClass = GLASS_ROTATION[idx % GLASS_ROTATION.length];
              return (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="relative pl-14 sm:pl-20"
                >
                  <div className="absolute left-2.5 sm:left-5.5 top-7 w-5 h-5 rounded-full bg-white/20 backdrop-blur-md border-2 border-white flex items-center justify-center shadow-lg">
                    <span className="w-2 h-2 rounded-full bg-amber-300" />
                  </div>

                  <div className={`${glassClass} p-6 sm:p-8 transition-transform duration-300 hover:-translate-y-1`}>
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-200 mb-1.5">
                          <Briefcase className="w-3.5 h-3.5" />
                          <span>{exp.employmentType}</span>
                        </div>
                        <h3 className="text-xl sm:text-2xl font-semibold text-white">
                          {exp.role}
                        </h3>
                        <p className="text-base font-medium text-white/80">
                          {exp.organization}
                        </p>
                      </div>
                      <span className="px-3.5 py-1.5 rounded-full text-xs font-mono bg-white/15 border border-white/25 text-white">
                        {exp.duration}
                      </span>
                    </div>

                    <p className="mt-4 text-sm sm:text-base text-white/80 leading-relaxed">
                      {exp.summary}
                    </p>

                    <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <h4 className="text-[11px] font-mono uppercase tracking-wider text-white/55 mb-2">
                          Key Responsibilities
                        </h4>
                        <ul className="space-y-1.5 text-sm text-white/85">
                          {exp.responsibilities.map((r) => (
                            <li key={r} className="flex items-start gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-amber-300 mt-2 shrink-0" />
                              <span>{r}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="text-[11px] font-mono uppercase tracking-wider text-white/55 mb-2">
                          Highlights &amp; Impact
                        </h4>
                        <ul className="space-y-1.5 text-sm text-white/85">
                          {exp.achievements.map((a) => (
                            <li key={a} className="flex items-start gap-2">
                              <CheckCircle2 className="w-4 h-4 text-teal-300 mt-0.5 shrink-0" />
                              <span>{a}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-5 pt-4 border-t border-white/15 flex flex-wrap gap-2">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 rounded-full text-xs font-mono bg-white/12 border border-white/20 text-white"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Leadership & Entrepreneurship */}
        <div className="mt-24">
          <SectionHeading
            eyebrow="Leadership & Entrepreneurship"
            title="Community & Venture Leadership"
            subtitle="Driving technical communities, student developer initiatives, and entrepreneurial product execution."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {LEADERSHIP_ITEMS.map((item, idx) => {
              const glassClass = GLASS_ROTATION[(idx + 1) % GLASS_ROTATION.length];
              return (
                <Reveal
                  key={item.id}
                  delay={idx * 0.08}
                  className={`${glassClass} p-7 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="px-3.5 py-1 rounded-full text-xs font-mono bg-white/15 border border-white/25 text-white">
                        {item.badge}
                      </span>
                      <Users className="w-5 h-5 text-amber-200" />
                    </div>

                    <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                    <p className="text-sm font-medium text-amber-200/90 mt-0.5">
                      {item.organization}
                    </p>
                    <p className="mt-3 text-sm text-white/75 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <ul className="mt-5 pt-4 border-t border-white/15 space-y-2">
                    {item.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2 text-xs sm:text-sm text-white/85"
                      >
                        <Award className="w-4 h-4 text-teal-300 shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
