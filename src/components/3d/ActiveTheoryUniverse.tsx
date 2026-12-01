"use client";

import React, { useEffect, useRef, useSyncExternalStore } from "react";
import * as THREE from "three";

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

export function ActiveTheoryUniverse() {
  const mountRef = useRef<HTMLDivElement>(null);
  const webglSupported = useSyncExternalStore(emptySubscribe, checkWebGLSupport, () => true);

  useEffect(() => {
    if (!webglSupported) return;
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const width = window.innerWidth;
    const height = window.innerHeight;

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
    scene.fog = new THREE.FogExp2(0x06060a, 0.032);

    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 160);
    camera.position.set(0, 0.4, 8.5);

    // Cyber-Industrial Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.55);
    scene.add(ambientLight);

    const electricVioletLight = new THREE.PointLight(0xa970ff, 5.5, 35);
    electricVioletLight.position.set(-5, 4, 6);
    scene.add(electricVioletLight);

    const electricBlueLight = new THREE.PointLight(0x3b82f6, 5.0, 35);
    electricBlueLight.position.set(5, 2, 5);
    scene.add(electricBlueLight);

    const cyanLight = new THREE.PointLight(0x06b6d4, 4.0, 30);
    cyanLight.position.set(0, -3, 2);
    scene.add(cyanLight);

    // =========================================================
    // ZONE 1: Interactive 3D Developer Cyber-Avatar (Hero Anchor)
    // =========================================================
    const avatarGroup = new THREE.Group();
    avatarGroup.position.set(2.3, 0.1, 1.5);
    scene.add(avatarGroup);

    const headGeo = new THREE.IcosahedronGeometry(0.95, 2);
    const headMat = new THREE.MeshStandardMaterial({
      color: 0x0b0b14,
      metalness: 0.85,
      roughness: 0.18,
      emissive: 0x1e1b4b,
      emissiveIntensity: 0.55,
    });
    const headMesh = new THREE.Mesh(headGeo, headMat);
    headMesh.position.y = 0.58;
    avatarGroup.add(headMesh);

    const headWireMat = new THREE.MeshBasicMaterial({
      color: 0xa970ff,
      wireframe: true,
      transparent: true,
      opacity: 0.35,
    });
    const headWire = new THREE.Mesh(new THREE.IcosahedronGeometry(1.01, 1), headWireMat);
    headWire.position.y = 0.58;
    avatarGroup.add(headWire);

    const visorGeo = new THREE.BoxGeometry(1.26, 0.28, 0.56);
    const visorMat = new THREE.MeshStandardMaterial({
      color: 0x06b6d4,
      emissive: 0x3b82f6,
      emissiveIntensity: 1.7,
      metalness: 0.95,
      roughness: 0.08,
    });
    const visorMesh = new THREE.Mesh(visorGeo, visorMat);
    visorMesh.position.set(0, 0.62, 0.62);
    avatarGroup.add(visorMesh);

    const torsoGeo = new THREE.CylinderGeometry(0.65, 1.18, 1.25, 8);
    const torsoMat = new THREE.MeshStandardMaterial({
      color: 0x090d1a,
      metalness: 0.78,
      roughness: 0.24,
      emissive: 0x1e3a8a,
      emissiveIntensity: 0.3,
    });
    const torsoMesh = new THREE.Mesh(torsoGeo, torsoMat);
    torsoMesh.position.y = -0.75;
    avatarGroup.add(torsoMesh);

    const coreGeo = new THREE.OctahedronGeometry(0.3, 0);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x22d3ee,
      emissive: 0xa970ff,
      emissiveIntensity: 2.0,
      metalness: 0.4,
      roughness: 0.1,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    coreMesh.position.set(0, -0.62, 0.78);
    avatarGroup.add(coreMesh);

    const ring1Geo = new THREE.TorusGeometry(1.95, 0.02, 16, 120);
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: 0xa970ff,
      transparent: true,
      opacity: 0.7,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.x = Math.PI / 2.5;
    ring1.rotation.y = Math.PI / 7;
    avatarGroup.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(2.45, 0.015, 16, 120);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: 0x06b6d4,
      transparent: true,
      opacity: 0.55,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.x = -Math.PI / 3;
    ring2.rotation.y = -Math.PI / 5;
    avatarGroup.add(ring2);

    // =========================================================
    // ZONE 2: Wireframe Cyber-Terrain (Flows beneath scroll path)
    // =========================================================
    const terrainGeo = new THREE.PlaneGeometry(64, 90, 48, 64);
    terrainGeo.rotateX(-Math.PI / 2);
    const posAttr = terrainGeo.attributes.position;
    const baseTerrainY = new Float32Array(posAttr.count);
    for (let i = 0; i < posAttr.count; i++) {
      const vx = posAttr.getX(i);
      const vz = posAttr.getZ(i);
      const wave = Math.sin(vx * 0.25) * Math.cos(vz * 0.22) * 1.35;
      posAttr.setY(i, wave);
      baseTerrainY[i] = wave;
    }
    terrainGeo.computeVertexNormals();

    const terrainMat = new THREE.MeshBasicMaterial({
      color: 0x3b82f6,
      wireframe: true,
      transparent: true,
      opacity: 0.16,
    });
    const terrainMesh = new THREE.Mesh(terrainGeo, terrainMat);
    terrainMesh.position.set(0, -4.2, -28);
    scene.add(terrainMesh);

    // =========================================================
    // ZONE 3: Spatial Polyhedra Monoliths along the Z-Corridor
    // =========================================================
    const monoliths: { mesh: THREE.Mesh; speed: number; baseY: number }[] = [];
    const monoGeos = [
      new THREE.OctahedronGeometry(0.9, 0),
      new THREE.TetrahedronGeometry(1.1, 0),
      new THREE.IcosahedronGeometry(0.85, 0),
    ];
    const monoMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      emissive: 0xa970ff,
      emissiveIntensity: 0.45,
      wireframe: true,
    });

    for (let i = 0; i < 14; i++) {
      const mesh = new THREE.Mesh(monoGeos[i % monoGeos.length], monoMat);
      const side = i % 2 === 0 ? -1 : 1;
      const baseY = (Math.random() - 0.5) * 6;
      mesh.position.set(
        side * (4.5 + Math.random() * 5.5),
        baseY,
        -4 - i * 4.2
      );
      scene.add(mesh);
      monoliths.push({ mesh, speed: 0.25 + (i % 4) * 0.1, baseY });
    }

    // =========================================================
    // ZONE 4: Deep-Space Volumetric Particle Tunnel
    // =========================================================
    const particleCount = 1400;
    const pPositions = new Float32Array(particleCount * 3);
    const pColors = new Float32Array(particleCount * 3);
    const palette = [
      new THREE.Color(0xa970ff),
      new THREE.Color(0x3b82f6),
      new THREE.Color(0x06b6d4),
    ];

    for (let i = 0; i < particleCount; i++) {
      pPositions[i * 3] = (Math.random() - 0.5) * 34;
      pPositions[i * 3 + 1] = (Math.random() - 0.5) * 20;
      pPositions[i * 3 + 2] = 8 - Math.random() * 75;
      const c = palette[i % palette.length];
      pColors[i * 3] = c.r;
      pColors[i * 3 + 1] = c.g;
      pColors[i * 3 + 2] = c.b;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(pPositions, 3));
    particleGeo.setAttribute("color", new THREE.BufferAttribute(pColors, 3));
    const particleMat = new THREE.PointsMaterial({
      size: 0.085,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Responsive avatar placement on smaller viewports
    const updateLayoutForViewport = () => {
      const isMobile = window.innerWidth < 1024;
      avatarGroup.position.x = isMobile ? 0 : 2.35;
      avatarGroup.position.y = isMobile ? 0.85 : 0.1;
      avatarGroup.scale.setScalar(isMobile ? 0.72 : 1.0);
    };
    updateLayoutForViewport();

    // Pointer + Scroll tracking
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const scrollState = { progress: 0, targetProgress: 0, velocity: 0 };

    const onPointerMove = (e: PointerEvent) => {
      pointer.targetX = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.targetY = -((e.clientY / window.innerHeight) * 2 - 1);
    };

    const onScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const next = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      scrollState.velocity = Math.abs(next - scrollState.targetProgress);
      scrollState.targetProgress = next;
    };

    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      updateLayoutForViewport();
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    onScroll();

    let frameId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      pointer.x += (pointer.targetX - pointer.x) * 0.06;
      pointer.y += (pointer.targetY - pointer.y) * 0.06;
      scrollState.progress += (scrollState.targetProgress - scrollState.progress) * 0.07;

      const sp = scrollState.progress;

      if (!prefersReducedMotion) {
        // Scroll-driven 3D camera path along Z-corridor with subtle curve
        camera.position.z = 8.5 - sp * 46;
        camera.position.x = Math.sin(sp * Math.PI * 2) * 1.4 + pointer.x * 0.65;
        camera.position.y = 0.4 - sp * 1.2 + pointer.y * 0.45;
        camera.lookAt(pointer.x * 0.4, -sp * 1.1 + pointer.y * 0.25, camera.position.z - 10);

        // Hero Cyber-Avatar kinetic motion
        avatarGroup.rotation.y = pointer.x * 0.55 + Math.sin(elapsed * 0.55) * 0.16;
        avatarGroup.rotation.x = -pointer.y * 0.24 + Math.cos(elapsed * 0.4) * 0.05;
        coreMesh.rotation.y = elapsed * 2.1;
        coreMesh.rotation.x = elapsed * 1.3;
        headWire.rotation.y = -elapsed * 0.3;
        ring1.rotation.z = elapsed * 0.42;
        ring2.rotation.z = -elapsed * 0.32;

        // Animate terrain wave
        const tPos = terrainGeo.attributes.position;
        for (let i = 0; i < tPos.count; i++) {
          const vx = tPos.getX(i);
          const vz = tPos.getZ(i);
          tPos.setY(
            i,
            baseTerrainY[i] + Math.sin(vx * 0.3 + elapsed * 1.1) * Math.cos(vz * 0.25 + elapsed * 0.8) * 0.45
          );
        }
        tPos.needsUpdate = true;

        // Rotate spatial monoliths
        monoliths.forEach((m, idx) => {
          m.mesh.rotation.x = elapsed * m.speed;
          m.mesh.rotation.y = elapsed * (m.speed * 1.2);
          m.mesh.position.y = m.baseY + Math.sin(elapsed * 0.9 + idx) * 0.4;
        });

        particles.rotation.z = elapsed * 0.02 + sp * 0.4;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      headGeo.dispose();
      headMat.dispose();
      headWireMat.dispose();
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
      terrainGeo.dispose();
      terrainMat.dispose();
      monoGeos.forEach((g) => g.dispose());
      monoMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
    };
  }, [webglSupported]);

  if (!webglSupported) {
    return (
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none bg-[radial-gradient(ellipse_at_top_right,rgba(169,112,255,0.22),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(59,130,246,0.2),transparent_55%)]"
      />
    );
  }

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none opacity-85 dark:opacity-100"
    />
  );
}
