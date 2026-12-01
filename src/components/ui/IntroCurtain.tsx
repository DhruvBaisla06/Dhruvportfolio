"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";

export function IntroCurtain() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(!prefersReduced);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (prefersReduced) return;

    const start = performance.now();
    const duration = 680;
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        frameId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setVisible(false), 120);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [prefersReduced]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ y: "-100%", transition: { duration: 0.55, ease: [0.76, 0, 0.24, 1] } }}
          className="fixed inset-0 z-[100] bg-[#0B0B0B] text-white flex flex-col justify-between p-6 sm:p-10 pointer-events-none"
        >
          <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.25em] text-zinc-400">
            <span>DHRUV // DIGITAL UNIVERSE</span>
            <span>SYS.BOOT</span>
          </div>

          <div className="flex items-baseline justify-between border-t border-white/10 pt-6">
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#A970FF]">
              INITIALIZING WEBGL CORE
            </span>
            <span className="text-5xl sm:text-7xl font-black font-mono tracking-tighter tabular-nums">
              {String(progress).padStart(3, "0")}
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
