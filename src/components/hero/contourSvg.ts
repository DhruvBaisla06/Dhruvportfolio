function hash2(ix: number, iy: number): number {
  const n = Math.sin(ix * 127.1 + iy * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

function vnoise(x: number, y: number): number {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);
  const a = hash2(ix, iy);
  const b = hash2(ix + 1, iy);
  const c = hash2(ix, iy + 1);
  const d = hash2(ix + 1, iy + 1);
  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
}

function fbmField(x: number, y: number): number {
  return (
    vnoise(x / 260, y / 260) * 0.65 +
    vnoise(x / 120 + 13.7, y / 120 + 7.3) * 0.25 +
    vnoise(x / 55 + 31.1, y / 55 + 19.9) * 0.1
  );
}

function edgeWeight(x: number, y: number): number {
  const dx = (x - 720) / 720;
  const dy = (y - 450) / 450;
  const raw = (Math.max(Math.abs(dx) * 1.05, Math.abs(dy) * 0.6) - 0.35) / 0.5;
  return Math.max(0, Math.min(1, raw));
}

export function buildContourDataUrl(): string {
  const W = 1440;
  const H = 900;
  const step = 12;
  const cols = Math.floor(W / step);
  const rows = Math.floor(H / step);

  const grid = new Float32Array((cols + 1) * (rows + 1));
  for (let r = 0; r <= rows; r++) {
    for (let c = 0; c <= cols; c++) {
      grid[r * (cols + 1) + c] = fbmField(c * step, r * step);
    }
  }

  const groupPaths = ["", "", "", ""];
  const opacities = [0.18, 0.36, 0.55, 0.75];

  const interp = (a: number, b: number, va: number, vb: number, iso: number) => {
    const denom = vb - va;
    if (Math.abs(denom) < 1e-6) return (a + b) * 0.5;
    return a + ((iso - va) / denom) * (b - a);
  };

  for (let iso = 0.3; iso <= 0.8001; iso += 0.03) {
    for (let r = 0; r < rows; r++) {
      const y0 = r * step;
      const y1 = (r + 1) * step;
      for (let c = 0; c < cols; c++) {
        const x0 = c * step;
        const x1 = (c + 1) * step;

        const v0 = grid[r * (cols + 1) + c];
        const v1 = grid[r * (cols + 1) + (c + 1)];
        const v2 = grid[(r + 1) * (cols + 1) + (c + 1)];
        const v3 = grid[(r + 1) * (cols + 1) + c];

        const idx =
          (v0 >= iso ? 8 : 0) |
          (v1 >= iso ? 4 : 0) |
          (v2 >= iso ? 2 : 0) |
          (v3 >= iso ? 1 : 0);

        if (idx === 0 || idx === 15) continue;

        const pts: [number, number][] = [];
        // top: v0 -> v1
        if ((idx & 8) !== (idx & 4 ? 8 : 0)) {
          pts.push([interp(x0, x1, v0, v1, iso), y0]);
        }
        // right: v1 -> v2
        if ((idx & 4) !== (idx & 2 ? 4 : 0)) {
          pts.push([x1, interp(y0, y1, v1, v2, iso)]);
        }
        // bottom: v3 -> v2
        if ((idx & 1) !== (idx & 2 ? 1 : 0)) {
          pts.push([interp(x0, x1, v3, v2, iso), y1]);
        }
        // left: v0 -> v3
        if ((idx & 8) !== (idx & 1 ? 8 : 0)) {
          pts.push([x0, interp(y0, y1, v0, v3, iso)]);
        }

        const addSeg = (pA: [number, number], pB: [number, number]) => {
          const mx = (pA[0] + pB[0]) * 0.5;
          const my = (pA[1] + pB[1]) * 0.5;
          const w = edgeWeight(mx, my);
          if (w <= 0.05) return;
          const gIdx = Math.min(3, Math.floor(w * 4));
          groupPaths[gIdx] += `M${pA[0].toFixed(1)} ${pA[1].toFixed(1)}L${pB[0].toFixed(1)} ${pB[1].toFixed(1)}`;
        };

        if (pts.length >= 2) {
          addSeg(pts[0], pts[1]);
        }
        if (pts.length === 4) {
          addSeg(pts[2], pts[3]);
        }
      }
    }
  }

  const groupsSvg = groupPaths
    .map((d, i) =>
      d
        ? `<g stroke="#9AA0A6" stroke-width="1" stroke-linecap="round" fill="none" stroke-opacity="${opacities[i]}"><path d="${d}"/></g>`
        : ""
    )
    .join("");

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 900" preserveAspectRatio="none">${groupsSvg}</svg>`;

  if (typeof window !== "undefined" && typeof window.btoa === "function") {
    return `data:image/svg+xml;base64,${window.btoa(svg)}`;
  }
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}
