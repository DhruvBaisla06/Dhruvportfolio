"use client";

import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  X,
} from "lucide-react";
import { ProjectItem, ProjectStatus } from "@/types/portfolio";
import { GithubIcon } from "@/components/ui/BrandIcons";
import {
  BACK_PETALS,
  FRONT_PETALS,
  MOTES,
  RING_SLOTS,
  SEA_STILL_URL,
  SEA_VIDEO_URL,
  WORLDS,
  WorldKey,
} from "./seaRingData";
import "./seaRing.css";

const STATUS_STYLES: Record<ProjectStatus, string> = {
  Completed: "text-emerald-400 border-emerald-400/30 bg-emerald-400/10",
  Ongoing: "text-[#3AA8D0] border-[#3AA8D0]/40 bg-[#3AA8D0]/10",
  Prototype: "text-[#9ED8E4] border-[#9ED8E4]/30 bg-[#9ED8E4]/10",
  Concept: "text-amber-300 border-amber-400/30 bg-amber-400/10",
};

const GRAIN_SVG = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;

export function ProjectsSection() {
  const reducedMotion = useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false
  );

  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeWorld, setActiveWorld] = useState<WorldKey | null>(null);
  const [seaPlaying, setSeaPlaying] = useState(false);
  const [isGrabbing, setIsGrabbing] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const worldFrameRef = useRef<HTMLDivElement>(null);
  const wallRef = useRef<HTMLDivElement>(null);
  const lensRef = useRef<HTMLDivElement>(null);
  const ringCenterRef = useRef<HTMLDivElement>(null);
  const seaVideoRef = useRef<HTMLVideoElement>(null);

  // Parallax layer refs
  const sceneLayerRef = useRef<HTMLDivElement>(null);
  const backPetalsRef = useRef<HTMLDivElement>(null);
  const mistRef = useRef<HTMLDivElement>(null);
  const motesRef = useRef<HTMLDivElement>(null);
  const frontPetalsRef = useRef<HTMLDivElement>(null);

  // Card DOM refs
  const slotRefs = useRef<(HTMLDivElement | null)[]>([]);
  const tiltRefs = useRef<(HTMLDivElement | null)[]>([]);
  const faceRefs = useRef<(HTMLDivElement | null)[]>([]);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const chipRefs = useRef<(HTMLDivElement | null)[]>([]);
  const titleRefs = useRef<(HTMLDivElement | null)[]>([]);
  const worldLabelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const posterImgRefs = useRef<(HTMLImageElement | null)[]>([]);
  const slotSiteIndexRef = useRef<number[]>(RING_SLOTS.map((_, i) => i));

  // Ring physics state
  const ringStateRef = useRef({
    targetRot: 0,
    currRot: 0,
    velRot: 0,
    easeE: 1,
    dragging: false,
    dragStartX: 0,
    dragStartY: 0,
    dragStartRot: 0,
    wasDrag: false,
    lastDragEnd: 0,
    hoveredSlot: -1,
    frameTick: 0,
  });

  // Card hover tilt springs
  const cardTiltStateRef = useRef(
    RING_SLOTS.map(() => ({
      tx: 0,
      ty: 0,
      tz: 0,
      cx: 0,
      cy: 0,
      cz: 0,
      vx: 0,
      vy: 0,
      vz: 0,
    }))
  );

  // Pointer parallax spring
  const parallaxRef = useRef({ tx: 0, ty: 0, cx: 0, cy: 0, vx: 0, vy: 0 });

  // Preview card spring & flip state
  const previewRef = useRef<HTMLDivElement>(null);
  const previewVideoRef = useRef<HTMLVideoElement>(null);
  const previewStateRef = useRef({
    px: 0,
    py: 0,
    cx: 0,
    cy: 0,
    vx: 0,
    vy: 0,
    flipX: false,
    flipY: false,
  });

  // Load sea video when section enters viewport
  useEffect(() => {
    const el = sectionRef.current;
    const vid = seaVideoRef.current;
    if (!el || !vid || reducedMotion) return;

    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          if (!vid.src) {
            vid.src = SEA_VIDEO_URL;
            vid.play().catch(() => {});
          }
          obs.disconnect();
        }
      },
      { rootMargin: "200px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [reducedMotion]);

  // Main 60fps ring + parallax + tilt + preview animation loop
  useEffect(() => {
    let rafId = 0;
    let last = performance.now();

    const stepSpring = (
      curr: number,
      target: number,
      vel: number,
      stiffness: number,
      damping: number,
      mass: number,
      dtSec: number
    ): [number, number] => {
      const force = -stiffness * (curr - target) - damping * vel;
      const acc = force / mass;
      const nextVel = vel + acc * dtSec;
      const nextCurr = curr + nextVel * dtSec;
      return [nextCurr, nextVel];
    };

    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick);
      const dtMs = Math.min(50, now - last);
      last = now;
      const dtSec = dtMs / 1000;
      const k = Math.min(3, dtMs / 16.67);

      const rs = ringStateRef.current;
      rs.frameTick++;

      // Check hovered card every 3rd frame
      if (rs.frameTick % 3 === 0 && !rs.dragging) {
        const isOverCard = rs.hoveredSlot !== -1;
        const targetE = isOverCard ? 0.2 : 1;
        rs.easeE += (targetE - rs.easeE) * Math.min(1, 0.08 * k);
      }

      if (!rs.dragging && !reducedMotion) {
        rs.targetRot += 0.3 * rs.easeE * k;
      }

      if (reducedMotion) {
        rs.currRot = rs.targetRot;
        rs.velRot = 0;
      } else {
        const [nc, nv] = stepSpring(rs.currRot, rs.targetRot, rs.velRot, 150, 27, 1, dtSec);
        rs.currRot = nc;
        rs.velRot = nv;
      }

      // Compute ring camera geometry (expanded state e = 1)
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const wallScale = vw <= 820 ? 0.8 : vh <= 760 ? 0.9 : 1.1;
      const radius = 1800;
      const perspective = 760;
      const cardScale = 2.3;

      if (lensRef.current) {
        lensRef.current.style.perspective = `${(perspective * wallScale).toFixed(1)}px`;
      }
      if (ringCenterRef.current) {
        ringCenterRef.current.style.transform = `translate3d(0, 0, 0) scale3d(${wallScale}, ${wallScale}, ${wallScale})`;
      }

      const N = RING_SLOTS.length;
      const tabVisible = document.visibilityState === "visible";

      for (let e = 0; e < N; e++) {
        const slotEl = slotRefs.current[e];
        if (!slotEl) continue;

        const r = ((((360 * e) / N + rs.currRot + 180) % 360) + 360) % 360 - 180;
        const a = Math.floor(((360 * e) / N + rs.currRot + 180) / 360);
        const siteIdx = (((e - a * 16 + 3) % N) + N) % N;

        // Swap site data on slot if it wrapped around
        if (slotSiteIndexRef.current[e] !== siteIdx) {
          slotSiteIndexRef.current[e] = siteIdx;
          const site = RING_SLOTS[siteIdx];
          const wInfo = WORLDS[site.world];

          slotEl.style.width = `${Math.round(160 * site.ratio)}px`;
          slotEl.style.left = `${-Math.round(80 * site.ratio)}px`;
          slotEl.style.setProperty("--world", wInfo.color);
          slotEl.style.setProperty("--on", wInfo.onColor);

          const imgEl = posterImgRefs.current[e];
          if (imgEl) imgEl.src = site.posterUrl;

          const chipEl = chipRefs.current[e];
          if (chipEl) {
            const numSpan = chipEl.querySelector("[data-num]");
            if (numSpan) numSpan.textContent = `No. ${String(siteIdx + 1).padStart(2, "0")}`;
          }

          const titleEl = titleRefs.current[e];
          if (titleEl) titleEl.textContent = site.title;

          const wlEl = worldLabelRefs.current[e];
          if (wlEl) wlEl.textContent = wInfo.label;

          const vidEl = videoRefs.current[e];
          if (vidEl) {
            vidEl.pause();
            vidEl.removeAttribute("src");
            vidEl.classList.remove("is-playing");
            vidEl.load();
          }
        }

        const rad = (r * Math.PI) / 180;
        const x = -Math.sin(rad) * radius;
        const z = -Math.cos(rad) * radius;

        const hidden = z >= perspective - 70 || Math.abs(r) > 96;
        if (hidden) {
          slotEl.style.opacity = "0";
          slotEl.style.pointerEvents = "none";
        } else {
          slotEl.style.opacity = "1";
          slotEl.style.pointerEvents = "auto";
          slotEl.style.transform = `translate3d(${x.toFixed(1)}px, 0px, ${z.toFixed(1)}px) rotateY(${r.toFixed(2)}deg) scale(${cardScale})`;
        }

        const faceEl = faceRefs.current[e];
        if (faceEl) {
          const flip = z > (radius * radius) / perspective;
          faceEl.style.transform = flip ? "rotateY(180deg)" : "";
        }

        // Video playback check
        const vidEl = videoRefs.current[e];
        if (vidEl) {
          const shouldPlay = !hidden && Math.abs(r) <= 78 && tabVisible && !reducedMotion;
          const site = RING_SLOTS[slotSiteIndexRef.current[e]];
          if (shouldPlay) {
            if (!vidEl.src) {
              vidEl.src = site.videoUrl;
            }
            if (vidEl.paused) {
              vidEl.play().catch(() => {});
            }
          } else if (!vidEl.paused) {
            vidEl.pause();
          }
        }

        // Card hover tilt spring
        const ts = cardTiltStateRef.current[e];
        const tiltEl = tiltRefs.current[e];
        if (tiltEl) {
          if (reducedMotion) {
            tiltEl.style.transform = "";
          } else {
            const [nx, nvx] = stepSpring(ts.cx, ts.tx, ts.vx, 180, 24, 1, dtSec);
            const [ny, nvy] = stepSpring(ts.cy, ts.ty, ts.vy, 180, 24, 1, dtSec);
            const [nz, nvz] = stepSpring(ts.cz, ts.tz, ts.vz, 180, 24, 1, dtSec);
            ts.cx = nx;
            ts.vx = nvx;
            ts.cy = ny;
            ts.vy = nvy;
            ts.cz = nz;
            ts.vz = nvz;
            tiltEl.style.transform = `rotateX(${ts.cx.toFixed(2)}deg) rotateY(${ts.cy.toFixed(2)}deg) translateZ(${ts.cz.toFixed(1)}px)`;
          }
        }
      }

      // Pointer parallax spring
      const pr = parallaxRef.current;
      if (!reducedMotion) {
        const [px, pvx] = stepSpring(pr.cx, pr.tx, pr.vx, 40, 18, 1, dtSec);
        const [py, pvy] = stepSpring(pr.cy, pr.ty, pr.vy, 40, 18, 1, dtSec);
        pr.cx = px;
        pr.vx = pvx;
        pr.cy = py;
        pr.vy = pvy;

        const applyP = (el: HTMLElement | null, depth: number) => {
          if (!el) return;
          el.style.transform = `translate3d(${(-pr.cx * depth).toFixed(2)}px, ${(-pr.cy * depth * 0.5).toFixed(2)}px, 0)`;
        };
        applyP(sceneLayerRef.current, 10);
        applyP(backPetalsRef.current, 22);
        applyP(mistRef.current, 34);
        applyP(motesRef.current, 40);
        applyP(frontPetalsRef.current, 48);
      }

      // Preview card spring
      const pv = previewStateRef.current;
      const pvEl = previewRef.current;
      if (pvEl && !reducedMotion) {
        const [pcx, pcvx] = stepSpring(pv.cx, pv.px, pv.vx, 260, 28, 0.6, dtSec);
        const [pcy, pcvy] = stepSpring(pv.cy, pv.py, pv.vy, 260, 28, 0.6, dtSec);
        pv.cx = pcx;
        pv.vx = pcvx;
        pv.cy = pcy;
        pv.vy = pcvy;
        pvEl.style.transform = `translate3d(${pv.cx.toFixed(1)}px, ${pv.cy.toFixed(1)}px, 0)`;
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [reducedMotion]);

  // Drag & touch handlers on the 3D wall
  const handleWallPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    const rs = ringStateRef.current;
    rs.dragging = true;
    rs.dragStartX = e.clientX;
    rs.dragStartY = e.clientY;
    rs.dragStartRot = rs.targetRot;
    rs.wasDrag = false;
    setIsGrabbing(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleWallPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rs = ringStateRef.current;
    if (!rs.dragging) return;
    const dx = e.clientX - rs.dragStartX;
    const dy = e.clientY - rs.dragStartY;
    if (Math.hypot(dx, dy) > 4) {
      rs.wasDrag = true;
    }
    const delta = Math.abs(dx) >= Math.abs(dy) ? dx : dy;
    rs.targetRot = rs.dragStartRot + 0.2 * delta;
  };

  const handleWallPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const rs = ringStateRef.current;
    if (!rs.dragging) return;
    rs.dragging = false;
    setIsGrabbing(false);
    if (rs.wasDrag) {
      rs.lastDragEnd = performance.now();
    }
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {}
  };

  // Pointer parallax & preview card tracking
  const handleSectionPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const nx = (e.clientX / window.innerWidth) * 2 - 1;
    const ny = (e.clientY / window.innerHeight) * 2 - 1;
    parallaxRef.current.tx = nx;
    parallaxRef.current.ty = ny;

    if (activeWorld) {
      const pv = previewStateRef.current;
      const cardW = 260;
      const cardH = activeWorld === "ai" ? 175 : 235;
      const vw = window.innerWidth;
      const vh = window.innerHeight;

      if (!pv.flipX && e.clientX + 18 + cardW > vw - 12) pv.flipX = true;
      else if (pv.flipX && e.clientX + 18 + cardW + 24 < vw - 12) pv.flipX = false;

      if (!pv.flipY && e.clientY - 22 - cardH < 12) pv.flipY = true;
      else if (pv.flipY && e.clientY - 22 - cardH - 24 > 12) pv.flipY = false;

      const rawX = pv.flipX ? e.clientX - 18 - cardW : e.clientX + 18;
      const rawY = pv.flipY ? e.clientY + 22 : e.clientY - 22 - cardH;

      pv.px = Math.max(12, Math.min(vw - cardW - 12, rawX));
      pv.py = Math.max(12, Math.min(vh - cardH - 12, rawY));
    }
  };

  const handleSentenceChoiceEnter = (
    world: WorldKey,
    e: React.MouseEvent<HTMLElement>
  ) => {
    setActiveWorld(world);
    const pv = previewStateRef.current;
    pv.cx = e.clientX + 18;
    pv.cy = Math.max(12, e.clientY - 240);
    pv.px = pv.cx;
    pv.py = pv.cy;

    const vid = previewVideoRef.current;
    if (vid && world !== "ai" && !reducedMotion) {
      vid.src = WORLDS[world].previewVideo;
      vid.play().catch(() => {});
    }
  };

  const handleSentenceChoiceLeave = () => {
    setActiveWorld(null);
    const vid = previewVideoRef.current;
    if (vid) {
      vid.pause();
    }
  };

  const renderChoice = (
    world: WorldKey,
    label: string,
    sup: string,
    punct: string,
    href?: string
  ) => {
    const isActive = activeWorld === world;
    const wInfo = WORLDS[world];
    return (
      <a
        href={href || "#projects"}
        onMouseEnter={(e) => handleSentenceChoiceEnter(world, e)}
        onMouseLeave={handleSentenceChoiceLeave}
        onClick={(e) => {
          if (!href) e.preventDefault();
        }}
        className={`sea-choice font-semibold ${isActive ? "is-active" : ""}`}
        style={{ color: isActive ? wInfo.onColor : undefined }}
      >
        <span
          className="sea-choice-marker"
          style={{ backgroundColor: wInfo.color }}
          aria-hidden="true"
        />
        <span>{label}</span>
        <span
          className="sea-sup"
          style={{ color: isActive ? wInfo.onColor : undefined }}
        >
          {sup}
        </span>
        <span>{punct}</span>
        <span className="sea-choice-underline" aria-hidden="true" />
      </a>
    );
  };

  const renderPetals = (
    list: [number, number, number, number, number][],
    layerOffset: number
  ) =>
    list.map(([left, top, width, dur, delay], idx) => {
      const isWhite = (idx + layerOffset) % 2 === 0;
      const mirrored = idx % 3 === 0;
      return (
        <span
          key={`${layerOffset}-${idx}`}
          className="sea-petal"
          style={{
            left: `${left}%`,
            top: `${top}%`,
            width: `${width}px`,
            height: `${(width * 0.62).toFixed(1)}px`,
            backgroundColor: isWhite ? "#FFFFFF" : "#D6EEF3",
            animationName: mirrored ? "seaPetalDriftMirror" : "seaPetalDrift",
            animationDuration: `${dur}s`,
            animationDelay: `${delay}s`,
          }}
        />
      );
    });

  const spinBy = useCallback((deg: number) => {
    ringStateRef.current.targetRot += deg;
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      onPointerMove={handleSectionPointerMove}
      onPointerLeave={() => {
        parallaxRef.current.tx = 0;
        parallaxRef.current.ty = 0;
      }}
      className="sea-ring-section py-6"
    >
      <div className="sea-stage">
        {/* 6a. Top Row: Serif Sentence + Stats */}
        <div className="sea-top-row">
          <div
            className={`sea-sentence ${activeWorld ? "is-hovering" : ""}`}
          >
            <span className="sea-plain-word">I craft </span>
            {renderChoice("build", "full-stack systems", "01", ",")}
            <br className="hidden md:inline" />
            <span className="sea-plain-word">{" "}</span>
            {renderChoice("brand", "mobile & SaaS apps", "02", "")}
            <span className="sea-plain-word"> and intelligent</span>
            <br className="hidden md:inline" />
            <span className="sea-plain-word">{" "}</span>
            {renderChoice("learn", "AI products", "03", ".")}
            <span className="sea-plain-word"> Or just </span>
            {renderChoice("ai", "chat with Dhruv", "04", ".", "#contact")}
          </div>

          <dl className="sea-stats">
            <div className="sea-stat-col">
              <dt className="sea-stat-num">10+</dt>
              <dd className="sea-stat-label">BUILDS</dd>
            </div>
            <div className="sea-stat-col">
              <dt className="sea-stat-num">6</dt>
              <dd className="sea-stat-label">STACKS</dd>
            </div>
            <div className="sea-stat-col">
              <dt className="sea-stat-num">3+</dt>
              <dd className="sea-stat-label">ROLES</dd>
            </div>
          </dl>
        </div>

        {/* 6b. Rounded World Frame */}
        <div ref={worldFrameRef} className="sea-world-frame">
          {/* Layer 1: Sea Still + Looping Video + Grain */}
          <div ref={sceneLayerRef} className="sea-scene-layer">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={SEA_STILL_URL} alt="Sunlit turquoise sea with white flowers" />
            <video
              ref={seaVideoRef}
              muted
              loop
              playsInline
              preload="none"
              onPlaying={() => setSeaPlaying(true)}
              className={seaPlaying ? "is-playing" : ""}
            />
            <div className="sea-grain" style={{ backgroundImage: GRAIN_SVG }} />
          </div>

          {/* Layer 2: Back Petals */}
          <div ref={backPetalsRef} className="sea-petals-back">
            {renderPetals(BACK_PETALS, 0)}
          </div>

          {/* Layer 3: 3D Cylindrical Ring Wall */}
          <div
            ref={wallRef}
            className={`sea-wall ${isGrabbing ? "is-grabbing" : ""}`}
            onPointerDown={handleWallPointerDown}
            onPointerMove={handleWallPointerMove}
            onPointerUp={handleWallPointerUp}
            onPointerCancel={handleWallPointerUp}
          >
            <div ref={lensRef} className="sea-lens">
              <div ref={ringCenterRef} className="sea-ring-center">
                {RING_SLOTS.map((slot, e) => {
                  const wInfo = WORLDS[slot.world];
                  const width = Math.round(160 * slot.ratio);
                  const isDimmed =
                    activeWorld !== null &&
                    activeWorld !== "ai" &&
                    slot.world !== activeWorld;

                  return (
                    <div
                      key={e}
                      ref={(el) => {
                        slotRefs.current[e] = el;
                      }}
                      className={`sea-card-slot ${isDimmed ? "is-dimmed" : ""}`}
                      style={
                        {
                          width: `${width}px`,
                          left: `${-Math.round(width / 2)}px`,
                          "--world": wInfo.color,
                          "--on": wInfo.onColor,
                        } as React.CSSProperties
                      }
                      onMouseEnter={() => {
                        ringStateRef.current.hoveredSlot = e;
                      }}
                      onMouseLeave={() => {
                        if (ringStateRef.current.hoveredSlot === e) {
                          ringStateRef.current.hoveredSlot = -1;
                        }
                        const ts = cardTiltStateRef.current[e];
                        ts.tx = 0;
                        ts.ty = 0;
                        ts.tz = 0;
                      }}
                      onMouseMove={(ev) => {
                        if (reducedMotion) return;
                        const rect = ev.currentTarget.getBoundingClientRect();
                        const x = (ev.clientX - rect.left) / rect.width - 0.5;
                        const y = (ev.clientY - rect.top) / rect.height - 0.5;
                        const ts = cardTiltStateRef.current[e];
                        ts.tx = -20 * y;
                        ts.ty = 24 * x;
                        ts.tz = 45;
                      }}
                      onClick={() => {
                        if (performance.now() - ringStateRef.current.lastDragEnd < 50) {
                          return;
                        }
                        const currentSite =
                          RING_SLOTS[slotSiteIndexRef.current[e]] ?? slot;
                        setSelectedProject(currentSite.project);
                      }}
                    >
                      <div
                        ref={(el) => {
                          tiltRefs.current[e] = el;
                        }}
                        className="sea-card-tilt"
                      >
                        <div className="sea-card-frame" />
                        <div
                          ref={(el) => {
                            faceRefs.current[e] = el;
                          }}
                          className="sea-card-face"
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            ref={(el) => {
                              posterImgRefs.current[e] = el;
                            }}
                            src={slot.posterUrl}
                            alt={slot.title}
                            loading="lazy"
                          />
                          <video
                            ref={(el) => {
                              videoRefs.current[e] = el;
                            }}
                            muted
                            loop
                            playsInline
                            preload="none"
                            onPlaying={(ev) =>
                              ev.currentTarget.classList.add("is-playing")
                            }
                          />
                          <div className="sea-card-dim" />
                          <div
                            ref={(el) => {
                              chipRefs.current[e] = el;
                            }}
                            className="sea-card-chip"
                          >
                            <span
                              className="w-1.5 h-1.5 rounded-full"
                              style={{ backgroundColor: wInfo.color }}
                            />
                            <span data-num>
                              No. {String(e + 1).padStart(2, "0")}
                            </span>
                          </div>
                          <div className="sea-card-label">
                            <div className="min-w-0">
                              <div
                                ref={(el) => {
                                  worldLabelRefs.current[e] = el;
                                }}
                                className="font-mono text-[10px] font-medium tracking-[0.12em] uppercase opacity-80"
                              >
                                {wInfo.label}
                              </div>
                              <div
                                ref={(el) => {
                                  titleRefs.current[e] = el;
                                }}
                                className="font-serif text-[20px] leading-tight truncate"
                                style={{ fontFamily: '"Newsreader", Georgia, serif' }}
                              >
                                {slot.title}
                              </div>
                            </div>
                            <span className="sea-card-arrow text-lg">↗</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Layer 4: Mist & Front Petals */}
          <div ref={mistRef} className="sea-mist" />
          <div ref={frontPetalsRef} className="sea-petals-front">
            {renderPetals(FRONT_PETALS, 1)}
          </div>

          {/* Layer 5: Light Motes */}
          <div ref={motesRef} className="sea-motes">
            {MOTES.map(([left, top, size, dur, delay], idx) => (
              <span
                key={idx}
                className="sea-mote"
                style={{
                  left: `${left}%`,
                  top: `${top}%`,
                  width: `${size}px`,
                  height: `${size}px`,
                  animationName: "seaMoteFloat",
                  animationDuration: `${dur}s`,
                  animationDelay: `${delay}s`,
                }}
              />
            ))}
          </div>

          {/* Ring Controls Overlay */}
          <div className="absolute bottom-4 right-4 z-10 flex items-center gap-2">
            <span className="hidden sm:inline-block px-3 py-1.5 rounded-full bg-[#0A0E11]/70 backdrop-blur-md text-[11px] font-mono uppercase tracking-widest text-[#EEF4F6]">
              Drag Ring · Click Card for Specs
            </span>
            <button
              type="button"
              onClick={() => spinBy(-28)}
              aria-label="Spin ring left"
              className="p-2 rounded-full bg-[#0A0E11]/75 text-[#EEF4F6] hover:bg-[#1E86AC] transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => spinBy(28)}
              aria-label="Spin ring right"
              className="p-2 rounded-full bg-[#0A0E11]/75 text-[#EEF4F6] hover:bg-[#1E86AC] transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Floating Sentence Preview Card */}
      <div
        ref={previewRef}
        className={`fixed top-0 left-0 z-50 w-[260px] rounded-2xl overflow-hidden pointer-events-none transition-opacity duration-200 ${
          activeWorld ? "opacity-100 scale-100" : "opacity-0 scale-90"
        }`}
        style={{
          backgroundColor: activeWorld === "ai" ? "#05090C" : "#141C22",
          boxShadow: "0 30px 60px -28px #000, 0 0 0 1px rgba(238,244,246,0.1)",
        }}
      >
        {activeWorld && activeWorld !== "ai" && (
          <div
            className="relative h-[146px] bg-cover bg-center"
            style={{ backgroundImage: `url("${WORLDS[activeWorld].previewPoster}")` }}
          >
            <video
              ref={previewVideoRef}
              muted
              loop
              playsInline
              poster={WORLDS[activeWorld].previewPoster}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {activeWorld === "ai" && (
          <div className="px-4 pt-5 pb-2">
            <p
              className="text-[28px] leading-tight text-white"
              style={{ fontFamily: '"Newsreader", Georgia, serif' }}
            >
              Ask me anything
              <span className="inline-block w-[2px] h-[24px] bg-[#9ED8E4] ml-1 align-middle animate-pulse" />
            </p>
          </div>
        )}

        {activeWorld && (
          <div className="p-3.5 space-y-1.5">
            <div className="flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.1em] uppercase text-[#EEF4F6]">
              <span
                className="w-2 h-2 shrink-0"
                style={{ backgroundColor: WORLDS[activeWorld].color }}
              />
              <span>
                {WORLDS[activeWorld].label}
                {activeWorld !== "ai" ? ` · ${WORLDS[activeWorld].previewSite}` : ""}
              </span>
            </div>
            <p className="text-[12px] leading-[1.5] text-[#9FB4BF]">
              {WORLDS[activeWorld].blurb}
            </p>
          </div>
        )}
      </div>

      {/* Dhruv Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-[#0A0E11]/85 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 14 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              className="bg-[#141C22] text-[#EEF4F6] rounded-2xl max-w-2xl w-full max-h-[88vh] overflow-y-auto p-6 sm:p-8 border border-white/15 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span
                    className={`inline-block px-3 py-1 rounded-full font-mono text-[10px] uppercase tracking-widest border mb-3 ${STATUS_STYLES[selectedProject.status]}`}
                  >
                    Status: {selectedProject.status}
                  </span>
                  <h3
                    id="project-modal-title"
                    className="text-3xl sm:text-4xl font-normal text-white"
                    style={{ fontFamily: '"Newsreader", Georgia, serif' }}
                  >
                    {selectedProject.name}
                  </h3>
                  <p className="font-mono text-xs uppercase tracking-wider text-[#3AA8D0] mt-1">
                    {selectedProject.subtitle}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="p-2 rounded-full border border-white/15 text-[#9FB4BF] hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <p className="mt-5 text-[#9FB4BF] leading-relaxed">
                {selectedProject.longDescription}
              </p>

              <div className="mt-6">
                <h4 className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#647C8A] mb-3">
                  Key Capabilities &amp; Scope
                </h4>
                <ul className="space-y-2">
                  {selectedProject.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-sm text-[#EEF4F6]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#3AA8D0] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {selectedProject.plannedFeatures &&
                selectedProject.plannedFeatures.length > 0 && (
                  <div className="mt-5 p-4 rounded-xl bg-amber-500/10 border border-amber-500/25">
                    <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-amber-300 mb-1.5">
                      Roadmap / Future Scope (Not Yet Shipped)
                    </p>
                    <ul className="space-y-1 text-sm text-[#9FB4BF]">
                      {selectedProject.plannedFeatures.map((pf) => (
                        <li key={pf}>• {pf}</li>
                      ))}
                    </ul>
                  </div>
                )}

              <div className="mt-6">
                <h4 className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#647C8A] mb-2.5">
                  Technology Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full font-mono text-xs border border-white/15 text-[#EEF4F6]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-5 border-t border-white/10 flex flex-wrap gap-3">
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-mono text-xs uppercase tracking-widest bg-[#1E86AC] hover:bg-[#2597C0] text-white transition-colors"
                >
                  <GithubIcon className="w-4 h-4" />
                  View on GitHub
                </a>
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-mono text-xs uppercase tracking-widest border border-white/20 text-white hover:border-[#3AA8D0]"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Live Demo
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
