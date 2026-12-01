"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { Download, Moon, Sun, X, ArrowUpRight } from "lucide-react";
import { useTheme } from "@/components/providers/ThemeProvider";
import { PROFILE } from "@/data/profile";

const NAV_ITEMS = [
  { id: "home", code: "01", label: "Home", href: "/#home" },
  { id: "about", code: "02", label: "About", href: "/#about" },
  { id: "skills", code: "03", label: "Skills", href: "/#skills" },
  { id: "projects", code: "04", label: "Projects", href: "/#projects" },
  { id: "experience", code: "05", label: "Experience", href: "/#experience" },
  { id: "achievements", code: "06", label: "Achievements", href: "/#achievements" },
  { id: "contact", code: "07", label: "Contact", href: "/#contact" },
];

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0.05 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* 5.7 Header (Viewport HUD) */}
      <header className="fixed top-0 inset-x-0 z-40 pointer-events-none">
        <nav
          className="relative w-full h-16 px-4 sm:px-8 flex items-center justify-between"
          aria-label="Primary Navigation"
        >
          {/* Top-Left Dark Panel Chip with 3 Skewed Red Bars */}
          <Link
            href="/#home"
            onClick={() => setMenuOpen(false)}
            aria-label="Dhruv home"
            className="pointer-events-auto inline-flex items-center justify-center bg-[#1B1C1F] hover:brightness-110 transition-all"
            style={{
              width: "58px",
              height: "26px",
              clipPath:
                "polygon(5px 0, 100% 0, 100% calc(100% - 5px), calc(100% - 5px) 100%, 0 100%, 0 5px)",
            }}
          >
            <span className="flex items-center gap-[3px]">
              <span className="w-[5px] h-[9px] bg-[#E0313F] -skew-x-[20deg]" />
              <span className="w-[5px] h-[9px] bg-[#E0313F] -skew-x-[20deg]" />
              <span className="w-[5px] h-[9px] bg-[#E0313F] -skew-x-[20deg]" />
            </span>
          </Link>

          {/* Center Frosted Nav Pill (Desktop) */}
          <div
            className="pointer-events-auto hidden md:flex items-center gap-6 lg:gap-9 px-5 h-8 rounded-b-[8px] border border-t-0 border-[#111012]/16"
            style={{
              background: "rgba(240, 241, 242, 0.65)",
              backdropFilter: "blur(8px)",
              WebkitBackdropFilter: "blur(8px)",
            }}
          >
            {NAV_ITEMS.filter((i) => i.id !== "home").map((item) => {
              const isActive = activeSection === item.id;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className={`font-mono text-[11px] font-medium uppercase tracking-[0.12em] py-[7px] transition-colors ${
                    isActive
                      ? "text-[#E0313F] font-bold"
                      : "text-[#111012] hover:text-[#E0313F]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          {/* Top-Right Actions (Resume + Theme + Menu) */}
          <div className="pointer-events-auto flex items-center gap-2">
            <a
              href={PROFILE.resumePath}
              download="Dhruv_Resume.pdf"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#1B1C1F] text-[#E9EAEC] font-mono text-[11px] uppercase tracking-[0.12em] hover:bg-[#E0313F] transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              Resume
            </a>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              className="p-1.5 bg-[#1B1C1F] text-[#E9EAEC] hover:text-[#E0313F] transition-colors"
            >
              {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              className="md:hidden inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#E0313F] text-white font-mono text-[11px] font-bold uppercase tracking-[0.14em]"
            >
              {menuOpen ? <X className="w-3.5 h-3.5" /> : "MENU"}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Full-Screen Overlay Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-30 bg-[#1B1C1F]/95 backdrop-blur-xl text-[#E9EAEC] flex flex-col justify-between pt-24 pb-10 px-6 overflow-y-auto"
          >
            <div className="space-y-2">
              <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#E0313F] mb-4">
                NAVIGATION // INDEX
              </p>
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-baseline gap-4 py-2 border-b border-white/10 hover:text-[#E0313F] transition-colors"
                >
                  <span className="font-mono text-xs text-zinc-500">{item.code}</span>
                  <span className="text-2xl font-bold uppercase tracking-tight">{item.label}</span>
                </Link>
              ))}
            </div>

            <div className="space-y-3 font-mono text-xs text-zinc-400 pt-6">
              <a href={`mailto:${PROFILE.email}`} className="block text-white hover:text-[#E0313F]">
                {PROFILE.email}
              </a>
              <div className="flex gap-4">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-white hover:text-[#E0313F]"
                >
                  GitHub <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-white hover:text-[#E0313F]"
                >
                  LinkedIn <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
              <a
                href={PROFILE.resumePath}
                download="Dhruv_Resume.pdf"
                className="inline-flex items-center gap-1.5 text-[#E0313F] pt-1"
              >
                <Download className="w-3.5 h-3.5" /> Download Resume (PDF)
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
