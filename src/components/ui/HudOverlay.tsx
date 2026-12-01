"use client";

import React, { useEffect, useState } from "react";

const SECTORS = [
  { id: "home", code: "01", label: "IDENTITY" },
  { id: "about", code: "02", label: "ARCHITECTURE" },
  { id: "skills", code: "03", label: "CAPABILITIES" },
  { id: "projects", code: "04", label: "BUILDS" },
  { id: "experience", code: "05", label: "TRAJECTORY" },
  { id: "achievements", code: "06", label: "CREDENTIALS" },
  { id: "contact", code: "07", label: "TRANSMISSION" },
];

export function HudOverlay() {
  const [activeId, setActiveId] = useState("home");
  const [scrollDepth, setScrollDepth] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setScrollDepth(Math.round((window.scrollY / max) * 100));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const elements = SECTORS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0.05 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const currentSector = SECTORS.find((s) => s.id === activeId) ?? SECTORS[0];

  return (
    <>
      {/* Subtle Scanline & Vignette HUD Layer */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-[1] pointer-events-none cyber-scanlines opacity-20 dark:opacity-30"
      />

      {/* Right Spatial Index Rail (Active Theory HUD) */}
      <aside
        aria-label="Section Telemetry Navigation"
        className="hidden xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-3"
      >
        <div className="text-[10px] font-mono tracking-[0.2em] text-slate-500 dark:text-violet-300/80 mb-1">
          SECTOR [{currentSector.code} {"//"} 07]
        </div>

        {SECTORS.map((sector) => {
          const isActive = sector.id === activeId;
          return (
            <a
              key={sector.id}
              href={`/#${sector.id}`}
              className="group flex items-center gap-2.5 py-0.5 focus:outline-none"
            >
              <span
                className={`text-[10px] font-mono tracking-widest transition-all ${
                  isActive
                    ? "opacity-100 text-blue-600 dark:text-cyan-300 translate-x-0"
                    : "opacity-0 group-hover:opacity-80 text-slate-500 dark:text-slate-400 translate-x-2 group-hover:translate-x-0"
                }`}
              >
                {sector.code} {sector.label}
              </span>
              <span
                className={`h-[2px] transition-all duration-300 ${
                  isActive
                    ? "w-7 bg-gradient-to-r from-cyan-400 to-violet-500 shadow-[0_0_10px_rgba(169,112,255,0.8)]"
                    : "w-3 bg-slate-400/50 dark:bg-slate-600 group-hover:w-5 group-hover:bg-cyan-400"
                }`}
              />
            </a>
          );
        })}

        <div className="mt-2 pt-2 border-t border-slate-300/40 dark:border-slate-800 text-[10px] font-mono text-slate-500 dark:text-slate-400">
          Z_DEPTH: {String(scrollDepth).padStart(3, "0")}%
        </div>
      </aside>
    </>
  );
}
