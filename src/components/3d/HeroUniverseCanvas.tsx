"use client";

import React, { useEffect, useRef, useSyncExternalStore } from "react";
import * as THREE from "three";
import { Cpu, Sparkles, Code2 } from "lucide-react";

const emptySubscribe = () => () => {};

function checkWebGLSupport(): boolean {
  if (typeof window === "undefined") return true;
  try {
    const canvas = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

export function HeroUniverseCanvas() {
  const mountRef = useRef<HTMLDivElement>(null);
  const webglSupported = useSyncExternalStore(emptySubscribe, checkWebGLSupport, () => true);

  useEffect(() => {
    if (!webglSupported) return;

    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const width = container.clientWidth || 480;
    const height = container.clientHeight || 480;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0.15, 6.2);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.65);
    scene.add(ambientLight);

    const blueLight = new THREE.PointLight(0x3b82f6, 3.5, 18);
    blueLight.position.set(3, 2.5, 4);
    scene.add(blueLight);

    const violetLight = new THREE.PointLight(0x8b5cf6, 3.2, 18);
    violetLight.position.set(-3.5, -1.5, 3);
    scene.add(violetLight);

    const cyanLight = new THREE.PointLight(0x06b6d4, 2.5, 15);
    cyanLight.position.set(0, 3.2, -2);
    scene.add(cyanLight);

    // Root Avatar Group (Interactive 3D Developer Avatar)
    const avatarGroup = new THREE.Group();
    scene.add(avatarGroup);

    // Stylized Developer Head / Core Helmet
    const headGeo = new THREE.IcosahedronGeometry(0.88, 2);
    const headMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      metalness: 0.72,
      roughness: 0.22,
      emissive: 0x1e1b4b,
      emissiveIntensity: 0.4,
    });
    const headMesh = new THREE.Mesh(headGeo, headMat);
    headMesh.position.y = 0.55;
    avatarGroup.add(headMesh);

    // Wireframe Neural Mesh overlay on head
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      wireframe: true,
      transparent: true,
      opacity: 0.25,
    });
    const headWire = new THREE.Mesh(new THREE.IcosahedronGeometry(0.92, 1), wireMat);
    headWire.position.y = 0.55;
    avatarGroup.add(headWire);

    // Futuristic Cyber Visor
    const visorGeo = new THREE.BoxGeometry(1.18, 0.3, 0.52);
    const visorMat = new THREE.MeshStandardMaterial({
      color: 0x06b6d4,
      emissive: 0x3b82f6,
      emissiveIntensity: 1.35,
      metalness: 0.9,
      roughness: 0.1,
    });
    const visorMesh = new THREE.Mesh(visorGeo, visorMat);
    visorMesh.position.set(0, 0.6, 0.58);
    avatarGroup.add(visorMesh);

    // Stylized Shoulders / Torso
    const torsoGeo = new THREE.CylinderGeometry(0.62, 1.08, 1.15, 8);
    const torsoMat = new THREE.MeshStandardMaterial({
      color: 0x111827,
      metalness: 0.65,
      roughness: 0.3,
      emissive: 0x1e3a8a,
      emissiveIntensity: 0.25,
    });
    const torsoMesh = new THREE.Mesh(torsoGeo, torsoMat);
    torsoMesh.position.y = -0.68;
    avatarGroup.add(torsoMesh);

    // Glowing AI Chest Core
    const coreGeo = new THREE.OctahedronGeometry(0.28, 0);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x22d3ee,
      emissive: 0x06b6d4,
      emissiveIntensity: 1.8,
      metalness: 0.4,
      roughness: 0.15,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    coreMesh.position.set(0, -0.58, 0.72);
    avatarGroup.add(coreMesh);

    // Orbiting Rings
    const ring1Geo = new THREE.TorusGeometry(1.75, 0.022, 16, 100);
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: 0x3b82f6,
      transparent: true,
      opacity: 0.65,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.x = Math.PI / 2.6;
    ring1.rotation.y = Math.PI / 8;
    avatarGroup.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(2.15, 0.018, 16, 100);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: 0x8b5cf6,
      transparent: true,
      opacity: 0.5,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.x = -Math.PI / 3;
    ring2.rotation.y = -Math.PI / 5;
    avatarGroup.add(ring2);

    // Floating Tech Satellites
    const satellites: { mesh: THREE.Mesh; radius: number; speed: number; offset: number; yAmp: number }[] = [];
    const satColors = [0x3b82f6, 0x06b6d4, 0x8b5cf6, 0x38bdf8];
    const satGeos = [
      new THREE.OctahedronGeometry(0.16, 0),
      new THREE.TetrahedronGeometry(0.18, 0),
      new THREE.BoxGeometry(0.22, 0.22, 0.22),
      new THREE.IcosahedronGeometry(0.15, 0),
    ];

    for (let i = 0; i < 4; i++) {
      const mat = new THREE.MeshStandardMaterial({
        color: satColors[i],
        emissive: satColors[i],
        emissiveIntensity: 0.85,
        metalness: 0.5,
        roughness: 0.2,
      });
      const mesh = new THREE.Mesh(satGeos[i], mat);
      avatarGroup.add(mesh);
      satellites.push({
        mesh,
        radius: 1.9 + (i % 2) * 0.45,
        speed: 0.45 + i * 0.12,
        offset: (i * Math.PI) / 2,
        yAmp: 0.35 + i * 0.08,
      });
    }

    // Particle Starfield
    const particleCount = 260;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const palette = [
      new THREE.Color(0x3b82f6),
      new THREE.Color(0x06b6d4),
      new THREE.Color(0x8b5cf6),
    ];

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10 - 2;
      const c = palette[i % palette.length];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    const particleMat = new THREE.PointsMaterial({
      size: 0.05,
      vertexColors: true,
      transparent: true,
      opacity: 0.75,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Mouse / Pointer interaction
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      pointer.targetX = Math.max(-1, Math.min(1, nx));
      pointer.targetY = Math.max(-1, Math.min(1, ny));
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 480;
      const h = container.clientHeight || 480;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    let frameId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      pointer.x += (pointer.targetX - pointer.x) * 0.06;
      pointer.y += (pointer.targetY - pointer.y) * 0.06;

      if (!prefersReducedMotion) {
        avatarGroup.rotation.y = pointer.x * 0.45 + Math.sin(elapsed * 0.5) * 0.14;
        avatarGroup.rotation.x = -pointer.y * 0.22 + Math.cos(elapsed * 0.4) * 0.05;
        avatarGroup.position.y = Math.sin(elapsed * 1.4) * 0.12;

        coreMesh.rotation.y = elapsed * 1.8;
        coreMesh.rotation.x = elapsed * 1.1;
        headWire.rotation.y = -elapsed * 0.25;

        ring1.rotation.z = elapsed * 0.35;
        ring2.rotation.z = -elapsed * 0.28;

        satellites.forEach((sat) => {
          const angle = elapsed * sat.speed + sat.offset;
          sat.mesh.position.x = Math.cos(angle) * sat.radius;
          sat.mesh.position.z = Math.sin(angle) * sat.radius;
          sat.mesh.position.y = Math.sin(angle * 1.5) * sat.yAmp;
          sat.mesh.rotation.x = elapsed * 0.9;
          sat.mesh.rotation.y = elapsed * 1.2;
        });

        particles.rotation.y = elapsed * 0.03 + pointer.x * 0.08;
        particles.rotation.x = pointer.y * 0.05;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
      headGeo.dispose();
      headMat.dispose();
      wireMat.dispose();
      visorGeo.dispose();
      visorMat.dispose();
      torsoGeo.dispose();
      torsoMat.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      satGeos.forEach((g) => g.dispose());
      particleGeo.dispose();
      particleMat.dispose();
    };
  }, [webglSupported]);

  if (!webglSupported) {
    return (
      <div className="relative w-full h-[360px] sm:h-[440px] flex items-center justify-center">
        <div className="glass-card rounded-3xl p-8 max-w-sm text-center border border-blue-500/30 shadow-2xl shadow-blue-500/10">
          <div className="w-24 h-24 mx-auto mb-5 rounded-2xl bg-gradient-to-br from-blue-500 via-cyan-400 to-violet-600 p-0.5">
            <div className="w-full h-full rounded-2xl bg-slate-950 flex items-center justify-center">
              <Cpu className="w-11 h-11 text-cyan-400" />
            </div>
          </div>
          <p className="text-lg font-semibold text-slate-900 dark:text-white">
            Dhruv — AI & Full Stack Core
          </p>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            Interactive 3D fallback active. Engineering intelligent digital products with Next.js,
            Cloudflare, Flutter & Generative AI.
          </p>
          <div className="mt-4 flex justify-center gap-3 text-xs font-mono text-cyan-500">
            <span className="inline-flex items-center gap-1">
              <Code2 className="w-3.5 h-3.5" /> Full Stack
            </span>
            <span className="inline-flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" /> AI Systems
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-[360px] sm:h-[460px] lg:h-[520px]">
      <div
        ref={mountRef}
        className="w-full h-full cursor-grab active:cursor-grabbing"
        aria-label="Interactive 3D developer avatar and orbiting tech universe"
        role="img"
      />
    </div>
  );
}
