"use client";

import { useEffect, useRef } from "react";

// Little sparkles that follow the mouse. Off for touch screens and reduced motion.
type P = { x: number; y: number; vx: number; vy: number; life: number; size: number; color: string };
const COLORS = ["#7dd3fc", "#f9a8d4", "#fde68a", "#c4b5fd", "#ffffff"];

export default function SparkleCursor() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const parts: P[] = [];
    let raf = 0;
    let last = { x: 0, y: 0 };

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas!.width = innerWidth * dpr;
      canvas!.height = innerHeight * dpr;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function tick() {
      ctx!.clearRect(0, 0, innerWidth, innerHeight);
      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.03;
        p.life -= 0.025;
        if (p.life <= 0) {
          parts.splice(i, 1);
          continue;
        }
        const s = p.size * p.life;
        ctx!.globalAlpha = p.life;
        ctx!.fillStyle = p.color;
        ctx!.beginPath();
        ctx!.moveTo(p.x, p.y - s);
        ctx!.quadraticCurveTo(p.x, p.y, p.x + s, p.y);
        ctx!.quadraticCurveTo(p.x, p.y, p.x, p.y + s);
        ctx!.quadraticCurveTo(p.x, p.y, p.x - s, p.y);
        ctx!.quadraticCurveTo(p.x, p.y, p.x, p.y - s);
        ctx!.fill();
      }
      raf = parts.length ? requestAnimationFrame(tick) : 0;
    }

    function onMove(e: PointerEvent) {
      if (e.pointerType !== "mouse") return;
      if (Math.hypot(e.clientX - last.x, e.clientY - last.y) < 14) return;
      last = { x: e.clientX, y: e.clientY };
      parts.push({
        x: e.clientX,
        y: e.clientY,
        vx: (Math.random() - 0.5) * 1.2,
        vy: (Math.random() - 0.5) * 1.2,
        life: 1,
        size: 4 + Math.random() * 4,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
      });
      if (!raf) raf = requestAnimationFrame(tick);
    }

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <canvas ref={ref} className="sparkle-cursor" aria-hidden="true" />;
}
