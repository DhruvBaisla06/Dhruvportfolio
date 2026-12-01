"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { ArrowDown, ArrowRight, Download, X } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { buildContourDataUrl } from "./contourSvg";
import "./hero.css";

const LAYER_A_URL = "/images/hero-masked.webp";
const LAYER_B_URL = "/images/hero-unmasked.jpg";

interface KitSpec {
  id: string;
  name: string;
  specs: [string, string, string];
}

const KIT_SPECS: Record<string, KitSpec> = {
  visor: {
    id: "visor",
    name: "NEURAL VISOR // AI CORE",
    specs: [
      "Generative AI & Multi-Agent Systems",
      "Prompt Engineering & LLM Orchestration",
      "Eduvex AI Buddy & Smart Grader",
    ],
  },
  mask: {
    id: "mask",
    name: "VOICE MODULE // VAANI AI",
    specs: [
      "Flutter & Dart Voice Assistant",
      "Conversational AI API Integration",
      "Hands-Free Intelligent Workflows",
    ],
  },
  hood: {
    id: "hood",
    name: "INTERFACE // FRONTEND",
    specs: [
      "Next.js, React.js & TypeScript",
      "Tailwind CSS & Motion Choreography",
      "Responsive 320px–2560px Craft",
    ],
  },
  sling: {
    id: "sling",
    name: "EDGE SLING // CLOUD",
    specs: [
      "Cloudflare Workers & Hono APIs",
      "Cloudflare D1 SQL & R2 Storage",
      "Supabase & PostgreSQL Backends",
    ],
  },
  shell: {
    id: "shell",
    name: "SYSTEM SHELL // BUILDS",
    specs: [
      "Eduvex ERP & Nyaya Legal Tech",
      "LivePulse Finance & InviteTrack",
      "Kritivex Co-Founder · Weblytech Dev",
    ],
  },
};

function hitTestPiece(fx: number, fy: number): KitSpec | null {
  if (fx >= 592 && fx <= 818 && fy >= 200 && fy <= 300) return KIT_SPECS.visor;
  if (fx >= 624 && fx <= 792 && fy >= 300 && fy <= 420) return KIT_SPECS.mask;
  const ex = (fx - 705) / 150;
  const ey = (fy - 235) / 180;
  if (ex * ex + ey * ey <= 1) return KIT_SPECS.hood;

  const inBag = fx >= 585 && fx <= 915 && fy >= 590 && fy <= 900;
  const inStrap = fx >= 505 && fx <= 640 && fy >= 470 && fy <= 640;
  if (inBag || inStrap) return KIT_SPECS.sling;

  if (fy > 420 && fx >= 270 && fx <= 1125) {
    const sx = (fx - 697) / 440;
    const sy = (fy - 930) / 520;
    if (sx * sx + sy * sy <= 1) return KIT_SPECS.shell;
  }
  return null;
}

const VERT_SRC = `
attribute vec2 a_pos;
varying vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  v_uv.y = 1.0 - v_uv.y;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

const FRAG_SRC = `
precision mediump float;
uniform sampler2D u_a;
uniform sampler2D u_b;
uniform sampler2D u_trail;
uniform float u_t;
varying vec2 v_uv;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

void main() {
  vec4 texA = texture2D(u_a, v_uv);
  vec4 texB = texture2D(u_b, v_uv);
  float a = texA.a;
  if (a < 0.005) {
    gl_FragColor = vec4(0.0);
    return;
  }

  float nz = vnoise(v_uv * vec2(14.0, 9.3) + u_t * vec2(0.35, -0.2)) * 0.55
           + vnoise(v_uv * vec2(34.0, 22.0) - u_t * 0.5) * 0.45;
  float rawTr = texture2D(u_trail, v_uv).r;
  float tr = rawTr + (nz - 0.5) * 0.16;

  float m = smoothstep(0.40, 0.47, tr);
  vec3 rgb = mix(texA.rgb, texB.rgb, m);

  vec2 px = vec2(1.6 / 360.0, 0.0);
  vec2 py = vec2(0.0, 1.6 / 239.0);
  float gx = texture2D(u_trail, v_uv + px).r - texture2D(u_trail, v_uv - px).r;
  float gy = texture2D(u_trail, v_uv + py).r - texture2D(u_trail, v_uv - py).r;
  float grad = length(vec2(gx, gy));
  float edge = smoothstep(0.012, 0.07, grad);

  float glow = edge * (1.0 - smoothstep(0.0, 0.2, abs(tr - 0.43)));
  float line = edge * smoothstep(0.405, 0.43, tr) * (1.0 - smoothstep(0.43, 0.455, tr));

  vec3 red = vec3(0.878, 0.192, 0.247);
  rgb = mix(rgb, red, glow * 0.78);
  rgb = mix(rgb, vec3(1.0, 0.86, 0.87), line * 0.9);
  rgb += red * glow * glow * 0.25;

  gl_FragColor = vec4(rgb * a, a);
}
`;

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const modelWrapRef = useRef<HTMLDivElement>(null);
  const glCanvasRef = useRef<HTMLCanvasElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);

  // Parallax layer refs
  const texRef = useRef<HTMLDivElement>(null);
  const chevTRRef = useRef<SVGSVGElement>(null);
  const chevLRef = useRef<SVGSVGElement>(null);
  const wmRef = useRef<HTMLDivElement>(null);
  const g1Ref = useRef<HTMLDivElement>(null);
  const g2Ref = useRef<HTMLDivElement>(null);
  const decoRef = useRef<SVGSVGElement>(null);
  const tagsRef = useRef<HTMLDivElement>(null);

  const [tier, setTier] = useState<"L" | "S" | "P">("L");
  const [hideTags, setHideTags] = useState(false);
  const [wmStyle, setWmStyle] = useState<{
    fontSize?: string;
    left?: string;
    top?: string;
  }>({});

  // Loader & opening sequence state
  const reducedMotion = useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false
  );
  const [loaderDoneState, setLoaderDone] = useState(false);
  const [wiping, setWiping] = useState(false);
  const [barScale, setBarScale] = useState(0);
  const [slicesActiveState, setSlicesActive] = useState(true);
  const [solidWmVisibleState, setSolidWmVisible] = useState(false);
  const [hudReadyState, setHudReady] = useState(false);
  const [glReady, setGlReady] = useState(false);

  const loaderDone = loaderDoneState || reducedMotion;
  const slicesActive = slicesActiveState && !reducedMotion;
  const solidWmVisible = solidWmVisibleState || reducedMotion;
  const hudReady = hudReadyState || reducedMotion;

  // Hover tip & Spec card state
  const [hoveredTip, setHoveredTip] = useState<{
    spec: KitSpec;
    x: number;
    y: number;
  } | null>(null);
  const [activeSpec, setActiveSpec] = useState<{
    spec: KitSpec;
    x: number;
    y: number;
  } | null>(null);

  const contourUrl = useMemo(() => {
    if (typeof window === "undefined") return "";
    return buildContourDataUrl();
  }, []);

  const scaleRef = useRef({ s: 1, fx: 0, fy: 0, k: 1 });
  const pointerTargetRef = useRef({ tx: 0, ty: 0 });
  const pointerCurrRef = useRef({ cx: 0, cy: 0, raf: 0 });
  const trailRef = useRef<{
    canvas: HTMLCanvasElement | null;
    ctx: CanvasRenderingContext2D | null;
    lastX: number | null;
    lastY: number | null;
    energy: number;
    raf: number;
    lastTime: number;
  }>({
    canvas: null,
    ctx: null,
    lastX: null,
    lastY: null,
    energy: 0,
    raf: 0,
    lastTime: 0,
  });

  // Compute 3-tier scaling (L, S, P)
  const computeLayout = useCallback(() => {
    const hero = heroRef.current;
    if (!hero) return;

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const aspect = vw / Math.max(1, vh);

    let nextTier: "L" | "S" | "P" = "L";
    let s = 1;
    let fx = 0;
    let fy = 0;
    let k = 1;
    let colw = 280;
    let winL = 0;
    let winR = 1440;
    let shouldHideTags = false;

    if (aspect >= 1.05 && vh >= 560) {
      nextTier = "L";
      s = vw / 1440;
      fx = 0;
      fy = aspect > 1.6 ? 0 : vh - 900 * s;
      k = Math.min(vw / 1440, vh / 900);
      setWmStyle({});
    } else if (aspect >= 1.05 && vh < 560) {
      nextTier = "S";
      s = vh / 900;
      fx = 0.64 * vw - 700 * s;
      fy = 0;
      k = s;
      colw = Math.max(190, Math.min(330, fx + 300 * s - 32));
      winL = (colw + 24 - fx) / s;
      winR = (vw - fx) / s;
      shouldHideTags = vw < 700;
    } else {
      nextTier = "P";
      const cardH = cardRef.current?.offsetHeight || 160;
      const hintH = hintRef.current?.offsetHeight || 72;
      const stackBottom = 74 + cardH + 10 + hintH + 12;
      if (hintRef.current) {
        hintRef.current.style.top = `${74 + cardH + 10}px`;
      }
      s = Math.min(vw / 420, Math.max(0.32, (vh - stackBottom) / 780), (vw / 900) * 1.9);
      fx = vw / 2 - 705 * s;
      fy = vh - 900 * s;
      k = Math.min(1, vw / 900);
      winL = -fx / s;
      winR = (vw - fx) / s;
      shouldHideTags = vw < 640;
    }

    if (nextTier !== "L") {
      const avail = Math.max(240, winR - winL - 40);
      const font = 326 * Math.min(1, avail / 1280);
      const wmLeft = winL + (winR - winL) / 2 - font * 2.0 - 0.0755 * font;
      const wmTop = 131 - 0.107 * font;
      setWmStyle({
        fontSize: `${font.toFixed(1)}px`,
        left: `${wmLeft.toFixed(1)}px`,
        top: `${wmTop.toFixed(1)}px`,
      });
    } else if (hintRef.current) {
      hintRef.current.style.top = "";
    }

    const clx = -fx / s;
    const crx = winR - 1440;
    const colR = nextTier === "S" ? colw + 16 : 0;
    const tagx = Math.max(0, (colR - fx) / s + 16 / s - 255);

    hero.style.setProperty("--s", String(s));
    hero.style.setProperty("--fx", `${fx}px`);
    hero.style.setProperty("--fy", `${fy}px`);
    hero.style.setProperty("--k", String(k));
    hero.style.setProperty("--colw", `${colw}px`);
    hero.style.setProperty("--clx", `${clx}px`);
    hero.style.setProperty("--crx", `${crx}px`);
    hero.style.setProperty("--tagx", `${tagx}px`);

    scaleRef.current = { s, fx, fy, k };
    setTier(nextTier);
    setHideTags(shouldHideTags);
  }, []);

  useEffect(() => {
    const rafId = requestAnimationFrame(computeLayout);
    window.addEventListener("resize", computeLayout);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", computeLayout);
    };
  }, [computeLayout]);

  // WebGL + Loader Opening Sequence
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const isReduced = mq.matches;

    let cancelled = false;
    const minTimer = new Promise<void>((res) => setTimeout(res, isReduced ? 0 : 420));
    if (!isReduced) {
      requestAnimationFrame(() => setBarScale(0.8));
    }

    const loadImg = (src: string) =>
      new Promise<HTMLImageElement>((resolve, reject) => {
        const img = new Image();
        img.crossOrigin = "anonymous";
        img.onload = () => resolve(img);
        img.onerror = reject;
        img.src = src;
      });

    const failsafe = setTimeout(() => {
      if (!cancelled) {
        setLoaderDone(true);
        setSolidWmVisible(true);
        setSlicesActive(false);
        setHudReady(true);
      }
    }, 5000);

    let glCleanup: (() => void) | undefined;

    Promise.all([
      loadImg(LAYER_A_URL).catch(() => null),
      loadImg(LAYER_B_URL).catch(() => null),
      document.fonts?.ready ?? Promise.resolve(),
      minTimer,
    ]).then(([imgA, imgB]) => {
      if (cancelled) return;
      clearTimeout(failsafe);

      // Initialize WebGL Unmask Trail if both images loaded & reduced motion is off
      const canvas = glCanvasRef.current;
      if (canvas && imgA && imgB && !isReduced) {
        const gl = canvas.getContext("webgl", {
          alpha: true,
          premultipliedAlpha: true,
          antialias: true,
        });
        if (gl) {
          const compile = (type: number, src: string) => {
            const sh = gl.createShader(type)!;
            gl.shaderSource(sh, src);
            gl.compileShader(sh);
            return sh;
          };
          const prog = gl.createProgram()!;
          gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT_SRC));
          gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG_SRC));
          gl.linkProgram(prog);
          gl.useProgram(prog);

          const buf = gl.createBuffer();
          gl.bindBuffer(gl.ARRAY_BUFFER, buf);
          gl.bufferData(
            gl.ARRAY_BUFFER,
            new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
            gl.STATIC_DRAW
          );
          const loc = gl.getAttribLocation(prog, "a_pos");
          gl.enableVertexAttribArray(loc);
          gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

          const makeTex = (unit: number, source: TexImageSource) => {
            const tex = gl.createTexture();
            gl.activeTexture(gl.TEXTURE0 + unit);
            gl.bindTexture(gl.TEXTURE_2D, tex);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
            gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
            return tex;
          };

          const trailCanvas = document.createElement("canvas");
          trailCanvas.width = 360;
          trailCanvas.height = 239;
          const trailCtx = trailCanvas.getContext("2d")!;
          trailCtx.fillStyle = "#000";
          trailCtx.fillRect(0, 0, 360, 239);
          trailRef.current.canvas = trailCanvas;
          trailRef.current.ctx = trailCtx;

          const texA = makeTex(0, imgA);
          const texB = makeTex(1, imgB);
          const texTrail = makeTex(2, trailCanvas);

          gl.uniform1i(gl.getUniformLocation(prog, "u_a"), 0);
          gl.uniform1i(gl.getUniformLocation(prog, "u_b"), 1);
          gl.uniform1i(gl.getUniformLocation(prog, "u_trail"), 2);
          const uTLoc = gl.getUniformLocation(prog, "u_t");

          const sizeGl = () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            const w = Math.min(2048, Math.round(1440 * scaleRef.current.s * dpr));
            const h = Math.round((w * 956) / 1440);
            if (canvas.width !== w || canvas.height !== h) {
              canvas.width = w;
              canvas.height = h;
              gl.viewport(0, 0, w, h);
            }
          };
          sizeGl();

          const renderGl = (now: number) => {
            sizeGl();
            gl.uniform1f(uTLoc, now * 0.001);
            gl.activeTexture(gl.TEXTURE2);
            gl.bindTexture(gl.TEXTURE_2D, texTrail);
            gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, trailCanvas);
            gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
          };

          // Initial static render
          renderGl(performance.now());
          setGlReady(true);

          // Store render callback for trail loop
          (canvas as HTMLCanvasElement & { _renderGl?: (now: number) => void })._renderGl =
            renderGl;

          glCleanup = () => {
            gl.deleteTexture(texA);
            gl.deleteTexture(texB);
            gl.deleteTexture(texTrail);
            gl.deleteProgram(prog);
          };
        }
      }

      if (!isReduced) {
        setBarScale(1);
        setTimeout(() => {
          if (cancelled) return;
          setWiping(true);
          setTimeout(() => {
            if (cancelled) return;
            setSolidWmVisible(true);
            setHudReady(true);
          }, 440);
          setTimeout(() => {
            if (cancelled) return;
            setSlicesActive(false);
          }, 520);
          setTimeout(() => {
            if (cancelled) return;
            setLoaderDone(true);
          }, 700);
        }, 90);
      }
    });

    return () => {
      cancelled = true;
      clearTimeout(failsafe);
      glCleanup?.();
    };
  }, []);

  // Magnetic repel parallax loop
  const startParallaxLoop = useCallback(() => {
    if (reducedMotion || pointerCurrRef.current.raf) return;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(50, now - last);
      last = now;
      const alpha = 1 - Math.exp(-dt / 220);

      const p = pointerCurrRef.current;
      const t = pointerTargetRef.current;
      p.cx += (t.tx - p.cx) * alpha;
      p.cy += (t.ty - p.cy) * alpha;

      const applyShift = (el: HTMLElement | SVGElement | null, d: number) => {
        if (!el) return;
        el.style.translate = `${(-p.cx * d).toFixed(2)}px ${(-p.cy * d * 0.7).toFixed(2)}px`;
      };

      const k = scaleRef.current.k;
      applyShift(chevTRRef.current, 24);
      applyShift(chevLRef.current, 24);
      applyShift(tagsRef.current, 20);
      applyShift(decoRef.current, 18);
      applyShift(wmRef.current, 14);
      applyShift(g1Ref.current, 9);
      applyShift(g2Ref.current, 9);
      applyShift(texRef.current, 8 * k);
      applyShift(cardRef.current, 7 * k);
      applyShift(hintRef.current, 7 * k);

      if (Math.abs(t.tx - p.cx) > 0.001 || Math.abs(t.ty - p.cy) > 0.001) {
        p.raf = requestAnimationFrame(tick);
      } else {
        p.raf = 0;
      }
    };

    pointerCurrRef.current.raf = requestAnimationFrame(tick);
  }, [reducedMotion]);

  // Trail decay & WebGL render loop
  const startTrailLoop = useCallback(() => {
    const tr = trailRef.current;
    if (reducedMotion || tr.raf || !tr.ctx || !tr.canvas) return;
    tr.lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(50, now - tr.lastTime);
      tr.lastTime = now;

      const ctx = tr.ctx!;
      const fade = 1 - Math.pow(0.05, dt / 850);
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = `rgba(0,0,0,${fade.toFixed(4)})`;
      ctx.fillRect(0, 0, 360, 239);

      const canvas = glCanvasRef.current as
        | (HTMLCanvasElement & { _renderGl?: (now: number) => void })
        | null;
      canvas?._renderGl?.(now);

      tr.energy *= Math.pow(0.05, dt / 900);
      if (tr.energy > 0.004) {
        tr.raf = requestAnimationFrame(tick);
      } else {
        ctx.fillStyle = "#000";
        ctx.fillRect(0, 0, 360, 239);
        canvas?._renderGl?.(now);
        tr.raf = 0;
      }
    };

    tr.raf = requestAnimationFrame(tick);
  }, [reducedMotion]);

  const stampTrail = useCallback(
    (fx: number, fy: number) => {
      const tr = trailRef.current;
      if (!tr.ctx || reducedMotion) return;

      const tx = (fx / 1440) * 360;
      const ty = ((fy + 28) / 956) * 239;
      if (tx < -40 || tx > 400 || ty < -40 || ty > 279) return;

      const ctx = tr.ctx;
      ctx.globalCompositeOperation = "lighter";

      const stampBlob = (bx: number, by: number, r: number) => {
        const g = ctx.createRadialGradient(bx, by, 0, bx, by, r);
        g.addColorStop(0, "rgba(255,255,255,0.9)");
        g.addColorStop(0.6, "rgba(255,255,255,0.55)");
        g.addColorStop(1, "rgba(255,255,255,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(bx, by, r, 0, Math.PI * 2);
        ctx.fill();
      };

      if (tr.lastX !== null && tr.lastY !== null) {
        const dx = tx - tr.lastX;
        const dy = ty - tr.lastY;
        const d = Math.hypot(dx, dy);
        if (d > 70) {
          stampBlob(tx, ty, 24);
        } else {
          const r = 24 + 10 * Math.min(1, d / 18);
          const step = r * 0.25;
          const count = Math.max(1, Math.ceil(d / step));
          for (let i = 1; i <= count; i++) {
            const u = i / count;
            stampBlob(tr.lastX + dx * u, tr.lastY + dy * u, r);
          }
        }
      } else {
        stampBlob(tx, ty, 24);
      }

      tr.lastX = tx;
      tr.lastY = ty;
      tr.energy = 1;
      startTrailLoop();
    },
    [reducedMotion, startTrailLoop]
  );

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;

    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    pointerTargetRef.current = {
      tx: Math.max(-1, Math.min(1, nx)),
      ty: Math.max(-1, Math.min(1, ny)),
    };
    startParallaxLoop();

    const { s, fx, fy } = scaleRef.current;
    const frameX = (e.clientX - rect.left - fx) / s;
    const frameY = (e.clientY - rect.top - fy) / s;

    if (e.pointerType === "mouse" || e.buttons > 0) {
      stampTrail(frameX, frameY);
    }

    if (e.pointerType === "mouse") {
      const hit = hitTestPiece(frameX, frameY);
      if (hit) {
        setHoveredTip({ spec: hit, x: e.clientX, y: e.clientY });
      } else {
        setHoveredTip(null);
      }
    }
  };

  const handlePointerLeave = () => {
    pointerTargetRef.current = { tx: 0, ty: 0 };
    trailRef.current.lastX = null;
    trailRef.current.lastY = null;
    setHoveredTip(null);
    startParallaxLoop();
  };

  const handlePointerUp = () => {
    trailRef.current.lastX = null;
    trailRef.current.lastY = null;
    pointerTargetRef.current = { tx: 0, ty: 0 };
    startParallaxLoop();
  };

  const handleStageClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest("a, button")) return;

    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const { s, fx, fy } = scaleRef.current;
    const frameX = (e.clientX - rect.left - fx) / s;
    const frameY = (e.clientY - rect.top - fy) / s;

    const hit = hitTestPiece(frameX, frameY);
    if (hit) {
      setActiveSpec({ spec: hit, x: e.clientX, y: e.clientY });
    } else {
      setActiveSpec(null);
    }
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveSpec(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const wordmarkText = "DHRUV";
  const sliceConfigs = [
    { sx: "-90px", delay: "60ms" },
    { sx: "110px", delay: "95ms" },
    { sx: "-65px", delay: "130ms" },
    { sx: "85px", delay: "165ms" },
    { sx: "-120px", delay: "200ms" },
    { sx: "55px", delay: "235ms" },
  ];

  // Tip position clamped to viewport
  const tipPos = hoveredTip
    ? {
        left:
          hoveredTip.x + 190 > (typeof window !== "undefined" ? window.innerWidth : 1440)
            ? hoveredTip.x - 175
            : hoveredTip.x + 18,
        top:
          hoveredTip.y + 70 > (typeof window !== "undefined" ? window.innerHeight : 900)
            ? hoveredTip.y - 58
            : hoveredTip.y + 16,
      }
    : null;

  // Spec card position clamped to viewport
  const specPos = activeSpec
    ? typeof window !== "undefined" && window.innerWidth < 640
      ? { left: "50%", bottom: "18px", transform: "translateX(-50%)" }
      : {
          left: `${Math.min(
            (typeof window !== "undefined" ? window.innerWidth : 1440) - 276,
            Math.max(16, activeSpec.x + 20)
          )}px`,
          top: `${Math.min(
            (typeof window !== "undefined" ? window.innerHeight : 900) - 210,
            Math.max(72, activeSpec.y - 90)
          )}px`,
        }
    : null;

  return (
    <section
      id="home"
      ref={heroRef}
      data-tier={tier}
      className="mons-hero relative w-full overflow-hidden"
    >
      {/* Opening Loader + Slice-Glitch Wipe */}
      {!loaderDone && (
        <div className="mons-loader" aria-hidden="true">
          {Array.from({ length: 10 }).map((_, i) => {
            const dir = i % 2 === 0 ? "-104%" : "104%";
            const delay = `${((i * 37) % 170)}ms`;
            return (
              <div
                key={i}
                className="mons-loader-strip"
                style={{
                  top: `${i * 10}%`,
                  height: "10.5%",
                  transform: wiping ? `translateX(${dir})` : "translateX(0%)",
                  transitionDelay: wiping ? delay : "0ms",
                }}
              />
            );
          })}

          <div
            className="mons-loader-word transition-opacity duration-75"
            style={{ opacity: wiping ? 0 : 1 }}
          >
            {wordmarkText.split("").map((ch, idx) => (
              <span
                key={idx}
                className="relative inline-block"
                style={{
                  animation: `letterFlicker 200ms steps(4) ${40 + idx * 70}ms both`,
                }}
              >
                {idx === 0 && (
                  <span
                    aria-hidden="true"
                    className="absolute pointer-events-none"
                    style={{
                      left: "-0.32em",
                      top: "-0.18em",
                      color: "rgba(224,49,63,0.35)",
                    }}
                  >
                    {ch}
                  </span>
                )}
                {ch}
              </span>
            ))}
          </div>

          <div
            className="mons-loader-bar transition-transform duration-300"
            style={{
              opacity: wiping ? 0 : 1,
              transform: `scaleX(${barScale})`,
            }}
          />
        </div>
      )}

      {/* Main Stage */}
      <div
        ref={stageRef}
        className="mons-stage"
        aria-label="Dhruv Full Stack and AI Portfolio Hero"
        style={{ cursor: hoveredTip ? "pointer" : "crosshair" }}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onPointerUp={handlePointerUp}
        onClick={handleStageClick}
      >
        {/* 5.1 Contour Texture */}
        <div
          ref={texRef}
          className="mons-tex"
          style={contourUrl ? { backgroundImage: `url("${contourUrl}")` } : undefined}
        />

        {/* 1440x900 Design Frame */}
        <div ref={frameRef} className="mons-frame">
          {/* 5.2 Chevrons */}
          <svg
            ref={chevTRRef}
            className="mons-chev transition-transform duration-500"
            viewBox="0 0 1440 900"
            style={{
              transform: hudReady ? "translateX(var(--crx))" : "translateX(420px)",
              clipPath:
                tier === "L" ? undefined : "inset(0 -2000px -2000px -2000px)",
            }}
          >
            <polygon points="560,-400 723,-400 1515,195 1352,195" />
          </svg>

          <svg
            ref={chevLRef}
            className="mons-chev transition-transform duration-500"
            viewBox="0 0 1440 900"
            style={{
              transform: hudReady ? "translateX(var(--clx))" : "translateX(-420px)",
            }}
          >
            <polygon points="-54,462 101,462 281,642 281,660 -60,926 -60,792 134,636" />
          </svg>

          {/* 5.3 Wordmark DHRUV + Frosted Glass Panels */}
          <div ref={wmRef} className="mons-wm" style={wmStyle}>
            <span
              className="band"
              style={{ opacity: solidWmVisible ? 1 : 0 }}
            >
              {wordmarkText}
            </span>

            {slicesActive &&
              sliceConfigs.map((cfg, j) => (
                <span
                  key={j}
                  aria-hidden="true"
                  className="slice mons-slice-anim"
                  style={
                    {
                      clipPath: `inset(${(j / 6) * 100}% 0 ${(1 - (j + 1) / 6) * 100}% 0)`,
                      "--sx": cfg.sx,
                      animationDelay: cfg.delay,
                    } as React.CSSProperties
                  }
                >
                  {wordmarkText}
                </span>
              ))}

            <div
              ref={g1Ref}
              className="mons-glass g1 transition-opacity duration-700"
              style={{ opacity: hudReady ? 1 : 0 }}
            />
            <div
              ref={g2Ref}
              className="mons-glass g2 transition-opacity duration-700"
              style={{ opacity: hudReady ? 1 : 0 }}
            />
          </div>

          {/* 5.4 Model + WebGL Unmask Trail */}
          <div
            ref={modelWrapRef}
            className={`mons-model ${glReady ? "gl" : ""}`}
            style={{
              filter: hudReady ? "brightness(1) contrast(1)" : "brightness(1.9) contrast(0.6)",
              transition: "filter 420ms cubic-bezier(0.2, 0.7, 0.2, 1)",
            }}
          >
            <img
              src={LAYER_A_URL}
              crossOrigin="anonymous"
              alt="Model in a hooded rain shell, smoked visor and face mask, with a black sling bag"
            />
            <canvas ref={glCanvasRef} />
          </div>

          {/* 5.5 Decorative SVG (Leader lines, hairline, crosshairs) */}
          {!hideTags && (
            <svg
              ref={decoRef}
              className="mons-deco transition-opacity duration-700"
              viewBox="0 0 1440 900"
              style={{ opacity: hudReady ? 1 : 0 }}
            >
              <g
                stroke="#4D4A4E"
                strokeWidth="1"
                fill="none"
                vectorEffect="non-scaling-stroke"
              >
                <g style={{ transform: "translateX(var(--tagx))" }}>
                  <path d="M403 411 H447 L527 448" strokeOpacity="0.75" />
                  <path d="M430 465 H462 L498 486" strokeOpacity="0.75" />
                </g>
                <line x1="282" y1="626" x2="462" y2="497" strokeOpacity="0.55" />
                {[
                  [265, 83],
                  [980, 433],
                  [1188, 578],
                ].map(([cx, cy]) => (
                  <g key={`${cx}-${cy}`} strokeWidth="1.2" strokeOpacity="0.8">
                    <circle cx={cx} cy={cy} r="7" />
                    <line x1={cx - 13} y1={cy} x2={cx + 13} y2={cy} />
                    <line x1={cx} y1={cy - 13} x2={cx} y2={cy + 13} />
                  </g>
                ))}
              </g>
            </svg>
          )}

          {/* 5.6 Kit Tags (Dhruv's AI & Full Stack Modules) */}
          {!hideTags && (
            <div
              ref={tagsRef}
              className="mons-tags transition-opacity duration-700"
              style={{
                opacity: hudReady ? 1 : 0,
                transform: "translateX(var(--tagx))",
              }}
            >
              <div className="mons-bracket tl" style={{ left: 281, top: 393 }} />
              <div className="mons-tag" style={{ left: 288, top: 401 }}>
                TRK 01 / AI CORE
              </div>
              <div className="mons-bracket br" style={{ left: 396, top: 419 }} />

              <div className="mons-bracket tl" style={{ left: 255, top: 447 }} />
              <div className="mons-tag" style={{ left: 262, top: 455 }}>
                TRK 02 / FULL STACK + EDGE
              </div>
              <div className="mons-bracket br" style={{ left: 423, top: 473 }} />
            </div>
          )}
        </div>

        {/* 5.8 Copy Card (Bottom-Right, Dhruv's Content) */}
        <div
          ref={cardRef}
          className="mons-card transition-all duration-700"
          style={{
            opacity: hudReady ? 1 : 0,
            transform: hudReady ? "translateY(0)" : "translateY(14px)",
          }}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="#4D4A4E"
            strokeWidth="1.2"
            className="absolute top-3.5 right-3.5"
            style={{
              width: "max(16px, calc(24px * var(--k)))",
              height: "max(16px, calc(24px * var(--k)))",
            }}
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="7" />
            <line x1="2" y1="12" x2="22" y2="12" />
            <line x1="12" y1="2" x2="12" y2="22" />
          </svg>

          <p
            className="font-mono font-medium uppercase tracking-[0.12em] text-[#4D4A4E]"
            style={{
              fontSize: "max(11px, calc(10.5px * var(--k)))",
              marginBottom: "max(8px, calc(10px * var(--k)))",
            }}
          >
            {PROFILE.subheadline}
          </p>

          <h1
            className="font-semibold tracking-[-0.025em] leading-[1.09] text-[#111012]"
            style={{ fontSize: "max(17px, calc(31px * var(--k)))" }}
          >
            Engineering the Future
            <br />
            with Code &amp; AI.
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            <a
              href="#projects"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#111012] text-white font-mono text-[11px] uppercase tracking-wider hover:bg-[#E0313F] transition-colors"
            >
              Explore Work
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
            <a
              href={PROFILE.resumePath}
              download="Dhruv_Resume.pdf"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#111012]/25 text-[#111012] font-mono text-[11px] uppercase tracking-wider hover:border-[#E0313F] hover:text-[#E0313F] transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              Resume
            </a>
          </div>
        </div>

        {/* 5.9 Hint Panel (Bottom-Left) */}
        <div
          ref={hintRef}
          className="mons-hint transition-all duration-700"
          style={{
            opacity: hudReady ? 1 : 0,
            transform: hudReady ? "translateY(0)" : "translateY(14px)",
          }}
        >
          <div className="mons-hint-hatch" aria-hidden="true" />
          <div
            className="font-mono font-medium uppercase tracking-[0.1em] leading-[1.7] text-[#E9EAEC]"
            style={{ fontSize: "max(11px, calc(10.5px * var(--k)))" }}
          >
            <p className="sm:whitespace-nowrap">Hover to unmask / click a piece to view</p>
            <a
              href="#about"
              className="inline-flex items-center gap-1.5 text-[#E0313F] hover:underline"
            >
              Scroll <ArrowDown className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* 5.10 Hover Tip */}
        {hoveredTip && tipPos && !activeSpec && (
          <div
            className="fixed z-50 pointer-events-none transition-opacity duration-150"
            style={{ left: tipPos.left, top: tipPos.top }}
          >
            <div className="inline-block bg-[#E0313F] text-white font-mono font-bold text-[11px] px-2 py-1 uppercase tracking-wider">
              {hoveredTip.spec.name}
            </div>
            <div className="bg-[#1B1C1F] text-[#E9EAEC] font-mono text-[11px] px-2 py-1 uppercase tracking-wider">
              CLICK TO VIEW <span className="text-[#E0313F]">[SPECS]</span>
            </div>
          </div>
        )}

        {/* 5.10 Spec Card */}
        {activeSpec && specPos && (
          <div
            role="dialog"
            aria-label={activeSpec.spec.name}
            onClick={(e) => e.stopPropagation()}
            className="fixed z-50 w-[260px] bg-[#1B1C1F] text-[#E9EAEC] p-4 shadow-2xl"
            style={{
              ...specPos,
              clipPath:
                "polygon(12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 0 12px)",
            }}
          >
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-[#E0313F] shrink-0" />
                <span className="font-mono font-bold text-[12px] tracking-[0.12em] uppercase">
                  {activeSpec.spec.name}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setActiveSpec(null)}
                aria-label="Close specs"
                className="w-7 h-7 flex items-center justify-center text-zinc-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="font-mono text-[11px] uppercase leading-relaxed">
              {activeSpec.spec.specs.map((line, i) => (
                <div
                  key={line}
                  className={`py-2 ${i > 0 ? "border-t border-white/12" : ""}`}
                >
                  {line}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
