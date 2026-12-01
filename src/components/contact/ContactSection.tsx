"use client";

import React, { useState } from "react";
import { CheckCircle2, Mail, Send, AlertCircle, Download } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { PROFILE } from "@/data/profile";
import { Reveal, SectionHeading } from "@/components/ui/MotionPrimitives";

interface FormState {
  fullName: string;
  email: string;
  subject: string;
  message: string;
  website: string;
}

export function ContactSection() {
  const [form, setForm] = useState<FormState>({
    fullName: "",
    email: "",
    subject: "",
    message: "",
    website: "",
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error || "Something went wrong. Please try again.");
        return;
      }

      setStatus("success");
      setFeedback(data.message || "Thank you! Your message has been received.");
      setForm({ fullName: "", email: "", subject: "", message: "", website: "" });
    } catch {
      setStatus("error");
      setFeedback("Network error while sending your message. Please email directly.");
    }
  };

  return (
    <section id="contact" className="py-24 liquid-ambient-section">
      {/* Ambient Light Orbs */}
      <div
        aria-hidden="true"
        className="absolute top-16 right-1/5 w-[440px] h-[440px] rounded-full bg-amber-400/20 blur-[120px] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-10 left-1/4 w-[400px] h-[400px] rounded-full bg-teal-400/20 blur-[120px] pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          eyebrow="Contact & Collaboration"
          title="Let's Build Something Meaningful."
          subtitle="Have an interesting idea, software project, or AI-powered solution? Let's connect and create something impactful."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Direct Channels using Clear & Blur Glass */}
          <Reveal className="lg:col-span-5 space-y-4">
            <a
              href={`mailto:${PROFILE.email}`}
              className="glass-clear p-5 flex items-center gap-4 group transition-transform hover:-translate-y-1"
            >
              <div className="p-3 rounded-2xl bg-white/15 border border-white/25 text-white group-hover:scale-105 transition-transform">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[11px] font-mono uppercase tracking-wider text-white/60">
                  Email
                </p>
                <p className="font-semibold text-white">{PROFILE.email}</p>
              </div>
            </a>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-blur p-5 flex items-center gap-4 group transition-transform hover:-translate-y-1"
            >
              <div className="p-3 rounded-2xl bg-white/15 border border-white/25 text-white group-hover:scale-105 transition-transform">
                <LinkedinIcon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[11px] font-mono uppercase tracking-wider text-white/60">
                  LinkedIn
                </p>
                <p className="font-semibold text-white">
                  linkedin.com/in/dhruv-baisla-991201343
                </p>
              </div>
            </a>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-clear p-5 flex items-center gap-4 group transition-transform hover:-translate-y-1"
            >
              <div className="p-3 rounded-2xl bg-white/15 border border-white/25 text-white group-hover:scale-105 transition-transform">
                <GithubIcon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[11px] font-mono uppercase tracking-wider text-white/60">
                  GitHub
                </p>
                <p className="font-semibold text-white">github.com/DhruvBaisla06</p>
              </div>
            </a>

            <div className="glass-frosted p-6 space-y-3">
              <p className="text-base font-semibold text-white">
                Looking for Dhruv&apos;s Resume?
              </p>
              <p className="text-sm text-white/75">
                Download the ATS-friendly PDF resume covering projects, internships,
                skills, and leadership.
              </p>
              <a
                href={PROFILE.resumePath}
                download="Dhruv_Resume.pdf"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold bg-white text-slate-950 hover:bg-white/90 transition-colors"
              >
                <Download className="w-4 h-4" />
                Download PDF Resume
              </a>
            </div>
          </Reveal>

          {/* Frosted Contact Form */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="glass-frosted p-7 sm:p-9 space-y-5"
              noValidate
            >
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input
                  id="website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={(e) => setForm({ ...form, website: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-[11px] font-mono uppercase tracking-wider text-white/70 mb-2"
                  >
                    Full Name
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    required
                    minLength={2}
                    placeholder="Your full name"
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl bg-white/10 border border-white/25 text-white placeholder:text-white/45 focus:outline-none focus:ring-2 focus:ring-white/60"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-[11px] font-mono uppercase tracking-wider text-white/70 mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@company.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl bg-white/10 border border-white/25 text-white placeholder:text-white/45 focus:outline-none focus:ring-2 focus:ring-white/60"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="block text-[11px] font-mono uppercase tracking-wider text-white/70 mb-2"
                >
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  required
                  minLength={3}
                  placeholder="Internship Opportunity / AI Project / Collaboration"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl bg-white/10 border border-white/25 text-white placeholder:text-white/45 focus:outline-none focus:ring-2 focus:ring-white/60"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-[11px] font-mono uppercase tracking-wider text-white/70 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  minLength={10}
                  placeholder="Tell me about your project, role, or idea..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl bg-white/10 border border-white/25 text-white placeholder:text-white/45 focus:outline-none focus:ring-2 focus:ring-white/60 resize-y"
                />
              </div>

              {status === "success" && (
                <div
                  role="status"
                  className="flex items-center gap-2.5 p-4 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 text-sm"
                >
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                  <span>{feedback}</span>
                </div>
              )}

              {status === "error" && (
                <div
                  role="alert"
                  className="flex items-center gap-2.5 p-4 rounded-2xl bg-rose-500/20 border border-rose-400/40 text-rose-200 text-sm"
                >
                  <AlertCircle className="w-5 h-5 shrink-0" />
                  <span>{feedback}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={status === "submitting"}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-semibold text-slate-950 bg-white hover:bg-white/90 shadow-xl shadow-black/25 disabled:opacity-60 transition-all"
              >
                <Send className="w-4 h-4" />
                {status === "submitting" ? "Sending Message..." : "Send Message"}
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
