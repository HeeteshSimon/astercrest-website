"use client";

import { useEffect, useRef } from "react";

type Vec = [number, number, number];

const VIOLET: [number, number, number] = [167, 139, 250];
const TEAL: [number, number, number] = [85, 214, 190];
const WHITE: [number, number, number] = [248, 250, 252];

function fibonacciSphere(n: number): Vec[] {
  const pts: Vec[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const t = golden * i;
    pts.push([Math.cos(t) * r, y, Math.sin(t) * r]);
  }
  return pts;
}

function mix(a: number[], b: number[], t: number) {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
}

/**
 * Abstract "neural sphere": a rotating point lattice with a static neighbour
 * graph, travelling data pulses and an orbital ring. Canvas 2D, DPR-capped,
 * paused off-screen and when the tab is hidden, static under reduced motion.
 */
export function HeroVisual({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.matchMedia("(max-width: 768px)").matches;
    const N = small ? 260 : 420;
    const pts = fibonacciSphere(N);

    // Static neighbour graph (rigid rotation keeps it valid).
    const edges: [number, number][] = [];
    const threshold = small ? 0.26 : 0.2;
    for (let i = 0; i < N; i++) {
      let count = 0;
      for (let j = i + 1; j < N && count < 3; j++) {
        const dx = pts[i][0] - pts[j][0];
        const dy = pts[i][1] - pts[j][1];
        const dz = pts[i][2] - pts[j][2];
        if (dx * dx + dy * dy + dz * dz < threshold * threshold) {
          edges.push([i, j]);
          count++;
        }
      }
    }

    // Data pulses travelling along random edges.
    const pulses = Array.from({ length: small ? 10 : 18 }, () => ({
      e: Math.floor(Math.random() * edges.length),
      t: Math.random(),
      speed: 0.004 + Math.random() * 0.008,
    }));

    let w = 0;
    let h = 0;
    let dpr = 1;
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    let tiltX = -0.32;
    let tiltTarget = -0.32;
    let yawOffset = 0;
    let yawTarget = 0;
    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      yawTarget = nx * 0.5;
      tiltTarget = -0.32 + ny * 0.3;
    };
    window.addEventListener("pointermove", onPointer, { passive: true });

    const projected = new Float32Array(N * 3); // x, y, depth(0..1)

    const draw = (time: number) => {
      ctx.clearRect(0, 0, w, h);
      const cx = w / 2;
      const cy = h / 2;
      const R = Math.min(w, h) * 0.36;
      const yaw = time * 0.00012 + yawOffset;
      tiltX += (tiltTarget - tiltX) * 0.04;
      yawOffset += (yawTarget - yawOffset) * 0.04;

      const cyw = Math.cos(yaw), syw = Math.sin(yaw);
      const ctl = Math.cos(tiltX), stl = Math.sin(tiltX);
      const fov = 3.2;

      for (let i = 0; i < N; i++) {
        const [x0, y0, z0] = pts[i];
        // breathing deformation
        const b = 1 + Math.sin(time * 0.0009 + y0 * 3.2) * 0.025;
        const x1 = x0 * cyw - z0 * syw;
        const z1 = x0 * syw + z0 * cyw;
        const y2 = y0 * ctl - z1 * stl;
        const z2 = y0 * stl + z1 * ctl;
        const s = fov / (fov + z2);
        projected[i * 3] = cx + x1 * R * b * s;
        projected[i * 3 + 1] = cy + y2 * R * b * s;
        projected[i * 3 + 2] = (1 - z2) / 2; // 1 = nearest
      }

      // Edges
      ctx.lineWidth = 0.6;
      for (let k = 0; k < edges.length; k++) {
        const [a, c] = edges[k];
        const d = (projected[a * 3 + 2] + projected[c * 3 + 2]) / 2;
        if (d < 0.18) continue;
        const col = mix(VIOLET, TEAL, (pts[a][1] + 1) / 2);
        ctx.strokeStyle = `rgba(${col[0] | 0},${col[1] | 0},${col[2] | 0},${0.05 + d * d * 0.32})`;
        ctx.beginPath();
        ctx.moveTo(projected[a * 3], projected[a * 3 + 1]);
        ctx.lineTo(projected[c * 3], projected[c * 3 + 1]);
        ctx.stroke();
      }

      // Points
      for (let i = 0; i < N; i++) {
        const d = projected[i * 3 + 2];
        const col = mix(VIOLET, TEAL, (pts[i][1] + 1) / 2);
        const c2 = d > 0.85 ? mix(col, WHITE, (d - 0.85) * 3) : col;
        ctx.fillStyle = `rgba(${c2[0] | 0},${c2[1] | 0},${c2[2] | 0},${0.12 + d * 0.85})`;
        const r = 0.5 + d * 1.5;
        ctx.beginPath();
        ctx.arc(projected[i * 3], projected[i * 3 + 1], r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Pulses
      for (const p of pulses) {
        if (!reduce) p.t += p.speed;
        if (p.t > 1) {
          // hop to an edge connected to the end node, or anywhere
          const end = edges[p.e][1];
          const next = edges.findIndex((e, idx) => idx !== p.e && e[0] === end);
          p.e = next >= 0 ? next : Math.floor(Math.random() * edges.length);
          p.t = 0;
        }
        const [a, c] = edges[p.e];
        const d = (projected[a * 3 + 2] + projected[c * 3 + 2]) / 2;
        if (d < 0.45) continue;
        const x = projected[a * 3] + (projected[c * 3] - projected[a * 3]) * p.t;
        const y = projected[a * 3 + 1] + (projected[c * 3 + 1] - projected[a * 3 + 1]) * p.t;
        const g = ctx.createRadialGradient(x, y, 0, x, y, 7);
        g.addColorStop(0, `rgba(85,214,190,${0.9 * d})`);
        g.addColorStop(1, "rgba(85,214,190,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, y, 7, 0, Math.PI * 2);
        ctx.fill();
      }

      // Orbital ring with satellites
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-0.42);
      const rx = R * 1.42;
      const ry = R * 0.36;
      ctx.strokeStyle = "rgba(167,139,250,0.22)";
      ctx.lineWidth = 1;
      ctx.setLineDash([2, 6]);
      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      for (let k = 0; k < 3; k++) {
        const ang = time * 0.00035 + (k * Math.PI * 2) / 3;
        const sx = Math.cos(ang) * rx;
        const sy = Math.sin(ang) * ry;
        const front = Math.sin(ang) > 0;
        ctx.fillStyle = k === 1 ? "rgba(85,214,190,0.95)" : "rgba(248,250,252,0.9)";
        ctx.globalAlpha = front ? 1 : 0.35;
        ctx.beginPath();
        ctx.arc(sx, sy, front ? 2.6 : 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      ctx.restore();
    };

    let raf = 0;
    let running = false;
    let visible = true;
    const loop = (t: number) => {
      draw(t);
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (running || reduce || !visible || document.hidden) return;
      running = true;
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    if (reduce) {
      draw(4000);
    } else {
      start();
    }

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(canvas);
    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVis);

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onPointer);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden className={className} />;
}
