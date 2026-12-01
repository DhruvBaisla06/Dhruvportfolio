import React from "react";
import Link from "next/link";
import { Mail, Terminal } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { PROFILE } from "@/data/profile";

export function Footer() {
  return (
    <footer className="liquid-ambient-section border-t border-white/15 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="glass-frosted p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-center md:items-start gap-2">
            <Link href="/#home" className="flex items-center gap-2.5 font-semibold text-lg text-white">
              <span className="w-8 h-8 rounded-xl bg-white/15 border border-white/30 flex items-center justify-center text-white">
                <Terminal className="w-4 h-4" />
              </span>
              <span>Dhruv.</span>
            </Link>
            <p className="text-sm text-white/75 text-center md:text-left">
              {PROFILE.brandStatement}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-white/80">
            <Link href="/about" className="hover:text-white transition-colors">
              About
            </Link>
            <Link href="/projects" className="hover:text-white transition-colors">
              Projects
            </Link>
            <Link href="/experience" className="hover:text-white transition-colors">
              Experience
            </Link>
            <Link href="/contact" className="hover:text-white transition-colors">
              Contact
            </Link>
            <a
              href={PROFILE.resumePath}
              download="Dhruv_Resume.pdf"
              className="hover:text-white transition-colors"
            >
              Resume
            </a>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="p-2.5 rounded-full bg-white/12 border border-white/25 text-white hover:bg-white/25 transition-colors"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="p-2.5 rounded-full bg-white/12 border border-white/25 text-white hover:bg-white/25 transition-colors"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email"
              className="p-2.5 rounded-full bg-white/12 border border-white/25 text-white hover:bg-white/25 transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="mt-6 text-center text-xs text-white/55">
          © 2026 Dhruv. Full Stack Developer &amp; AI Engineer.
        </div>
      </div>
    </footer>
  );
}
