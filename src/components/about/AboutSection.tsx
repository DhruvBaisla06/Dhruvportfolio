"use client";

import React from "react";
import { Cpu, GraduationCap, Rocket, Sparkles, Target, Compass } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { Reveal, SectionHeading } from "@/components/ui/MotionPrimitives";

const HIGHLIGHT_ICONS = [GraduationCap, Cpu, Compass, Target];

export function AboutSection() {
  return (
    <section id="about" className="py-24 liquid-ambient-section">
      {/* Ambient Light Orbs for Liquid Glass Refraction */}
      <div
        aria-hidden="true"
        className="absolute -top-24 left-1/4 w-[420px] h-[420px] rounded-full bg-amber-500/25 blur-[110px] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 right-1/5 w-[380px] h-[380px] rounded-full bg-teal-400/20 blur-[110px] pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          eyebrow="About Me"
          title={PROFILE.about.heading}
          subtitle={PROFILE.tagline}
        />

        {/* Bento Grid with Frosted, Clear & Blur Glass Surfaces */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main Frosted Glass Card */}
          <Reveal className="lg:col-span-7 glass-frosted p-7 sm:p-10 flex flex-col justify-between">
            <div className="space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-200/90">
                <Sparkles className="w-4 h-4" />
                <span>Software Engineering • Artificial Intelligence • Product Innovation</span>
              </div>

              {PROFILE.about.paragraphs.map((p, idx) => (
                <p
                  key={idx}
                  className="text-base sm:text-lg text-white/85 leading-relaxed"
                >
                  {p}
                </p>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="glass-clear !rounded-2xl p-4">
                <p className="text-[11px] font-mono text-white/65">01 / ENGINEERING</p>
                <p className="mt-1 font-semibold text-white">Full Stack Systems</p>
              </div>
              <div className="glass-blur !rounded-2xl p-4">
                <p className="text-[11px] font-mono text-white/65">02 / INTELLIGENCE</p>
                <p className="mt-1 font-semibold text-white">Applied GenAI</p>
              </div>
              <div className="glass-clear !rounded-2xl p-4">
                <p className="text-[11px] font-mono text-white/65">03 / INNOVATION</p>
                <p className="mt-1 font-semibold text-white">Product Execution</p>
              </div>
            </div>
          </Reveal>

          {/* Right Highlights alternating Clear & Blur Glass */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {PROFILE.about.highlights.map((item, idx) => {
              const Icon = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
              const glassVariant = idx % 2 === 0 ? "glass-clear" : "glass-blur";
              return (
                <Reveal
                  key={item.label}
                  delay={0.07 * idx}
                  className={`${glassVariant} p-5 transition-transform duration-300 hover:-translate-y-1`}
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-2xl bg-white/15 border border-white/25 text-white shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[11px] font-mono uppercase tracking-wider text-white/60">
                        {item.label}
                      </p>
                      <h3 className="mt-0.5 font-semibold text-white text-base">
                        {item.value}
                      </h3>
                      <p className="mt-1 text-sm text-white/75">{item.detail}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* Bottom Frosted Banner */}
        <Reveal delay={0.15} className="mt-8">
          <div className="glass-frosted p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Rocket className="w-5 h-5 text-amber-300 shrink-0" />
              <p className="text-sm sm:text-base font-medium text-white/90">
                &ldquo;{PROFILE.brandStatement}&rdquo;
              </p>
            </div>
            <a
              href="#contact"
              className="px-5 py-2.5 rounded-full glass-clear text-xs font-mono uppercase tracking-wider text-white hover:bg-white/20 transition-colors shrink-0"
            >
              Open for Internships &amp; Roles →
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
