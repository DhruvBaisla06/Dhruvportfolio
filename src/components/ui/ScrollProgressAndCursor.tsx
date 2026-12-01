"use client";

import React, { useEffect, useState } from "react";
import { motion, useScroll, useSpring, useReducedMotion } from "motion/react";
import { ArrowUp } from "lucide-react";

export function ScrollProgressAndCursor() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const prefersReduced = useReducedMotion();
  const [showTop, setShowTop] = useState(false);
  const [cursor, setCursor] = useState({ x: -200, y: -200, visible: false });

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 420);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (prefersReduced) return;
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    if (isTouch) return;

    const onMove = (e: MouseEvent) => {
      setCursor({ x: e.clientX, y: e.clientY, visible: true });
    };
    const onLeave = () => setCursor((prev) => ({ ...prev, visible: false }));

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [prefersReduced]);

  return (
    <>
      {/* Scroll progress indicator */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[3px] origin-left bg-gradient-to-r from-blue-500 via-cyan-400 to-violet-500 z-50 pointer-events-none"
      />

      {/* Subtle desktop cursor glow */}
      {!prefersReduced && cursor.visible && (
        <div
          className="fixed pointer-events-none z-30 hidden lg:block -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full opacity-25 dark:opacity-20 blur-3xl transition-transform duration-75"
          style={{
            left: cursor.x,
            top: cursor.y,
            background:
              "radial-gradient(circle, rgba(59,130,246,0.45) 0%, rgba(139,92,246,0.22) 50%, transparent 75%)",
          }}
        />
      )}

      {/* Back to top button */}
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" })}
          aria-label="Back to top"
          className="fixed bottom-6 right-6 z-40 p-3 rounded-full glass-card border border-blue-500/30 text-blue-600 dark:text-cyan-300 shadow-lg shadow-blue-500/20 hover:scale-110 transition-transform"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </>
  );
}
