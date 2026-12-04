"use client";

import { useEffect, useRef } from "react";

// Night sky behind the hero.
// - Stars twinkle and drift slightly with the cursor (parallax)
// - Moving the cursor draws constellation lines to nearby stars
// - Clicking the sky places a new star, fires a shooting star and shows a little wish
type Star = { x: number; y: number; r: number; phase: number; speed: number; depth: number; mine?: boolean };
type Shooting = { x: number; y: number; vx: number; vy: number; life: number };
type Wish = { x: number; y: number; text: string; life: number };

const WISHES = ["wish granted ✦", "fighting! ✦", "semoga berjaya ✦", "shine bright ✦", "you got this ✦", "see you at sea ✦"];

export default function StarSky() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const host = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !host || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let t = 0;
    let raf = 0;
    let running = false;
    let stars: Star[] = [];
    const mine: Star[] = [];
    const shooting: Shooting[] = [];
    const wishes: Wish[] = [];
    const mouse = { x: 0, y: 0, active: false };

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = host!.clientWidth;
      h = host!.clientHeight;
      canvas!.width = w * dpr;
      canvas!.height = h * dpr;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(260, Math.round((w * h) / 4800));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h * 0.82,
        r: Math.random() * 1.3 + 0.3,
        phase: Math.random() * Math.PI * 2,
        speed: 0.6 + Math.random() * 1.6,
        depth: 0.2 + Math.random() * 0.8,
      }));
      if (!running) draw();
    }

    function sparkle(x: number, y: number, size: number) {
      ctx!.beginPath();
      ctx!.moveTo(x, y - size);
      ctx!.quadraticCurveTo(x, y, x + size, y);
      ctx!.quadraticCurveTo(x, y, x, y + size);
      ctx!.quadraticCurveTo(x, y, x - size, y);
      ctx!.quadraticCurveTo(x, y, x, y - size);
      ctx!.fill();
    }

    function draw() {
      t += 1 / 60;
      ctx!.clearRect(0, 0, w, h);
      const ox = mouse.active ? (mouse.x - w / 2) / w : 0;
      const oy = mouse.active ? (mouse.y - h / 2) / h : 0;

      // background stars + constellation lines
      ctx!.lineWidth = 0.7;
      for (const s of stars) {
        const x = s.x - ox * 24 * s.depth;
        const y = s.y - oy * 16 * s.depth;
        const twinkle = 0.45 + 0.55 * Math.sin(t * s.speed + s.phase);
        let near = 0;
        if (mouse.active) {
          const d = Math.hypot(x - mouse.x, y - mouse.y);
          near = Math.max(0, 1 - d / 150);
          if (near > 0) {
            ctx!.globalAlpha = near * 0.55;
            ctx!.strokeStyle = "#9ad9ff";
            ctx!.beginPath();
            ctx!.moveTo(mouse.x, mouse.y);
            ctx!.lineTo(x, y);
            ctx!.stroke();
          }
        }
        ctx!.globalAlpha = Math.min(1, twinkle * 0.75 + near);
        ctx!.fillStyle = "#eaf6ff";
        ctx!.beginPath();
        ctx!.arc(x, y, s.r + near * 1.2, 0, Math.PI * 2);
        ctx!.fill();
      }

      // stars placed by visitors
      for (const s of mine) {
        const pulse = 0.7 + 0.3 * Math.sin(t * 2 + s.phase);
        ctx!.globalAlpha = 0.35 * pulse;
        ctx!.fillStyle = "#f9c6e3";
        ctx!.beginPath();
        ctx!.arc(s.x, s.y, 10 * pulse, 0, Math.PI * 2);
        ctx!.fill();
        ctx!.globalAlpha = 1;
        ctx!.fillStyle = "#fff6d6";
        sparkle(s.x, s.y, 7 * pulse);
      }

      // shooting stars
      for (let i = shooting.length - 1; i >= 0; i--) {
        const s = shooting[i];
        const tail = ctx!.createLinearGradient(s.x, s.y, s.x - s.vx * 14, s.y - s.vy * 14);
        tail.addColorStop(0, "rgba(255,255,255,.95)");
        tail.addColorStop(1, "rgba(125,211,252,0)");
        ctx!.globalAlpha = Math.min(1, s.life);
        ctx!.strokeStyle = tail;
        ctx!.lineWidth = 2;
        ctx!.beginPath();
        ctx!.moveTo(s.x, s.y);
        ctx!.lineTo(s.x - s.vx * 14, s.y - s.vy * 14);
        ctx!.stroke();
        s.x += s.vx;
        s.y += s.vy;
        s.life -= 0.02;
        if (s.life <= 0) shooting.splice(i, 1);
      }

      // wishes floating up
      ctx!.font = "700 20px Gaegu, 'Comic Sans MS', cursive";
      ctx!.textAlign = "center";
      for (let i = wishes.length - 1; i >= 0; i--) {
        const wsh = wishes[i];
        ctx!.globalAlpha = Math.min(1, wsh.life);
        ctx!.fillStyle = "#ffe7f4";
        ctx!.fillText(wsh.text, wsh.x, wsh.y);
        wsh.y -= 0.5;
        wsh.life -= 0.012;
        if (wsh.life <= 0) wishes.splice(i, 1);
      }
      ctx!.globalAlpha = 1;

      if (!reduce && Math.random() < 0.004) launch(Math.random() * w, Math.random() * h * 0.3);
      if (running) raf = requestAnimationFrame(draw);
    }

    function launch(x: number, y: number) {
      const dir = Math.random() < 0.5 ? -1 : 1;
      shooting.push({ x, y, vx: dir * (5 + Math.random() * 3), vy: 2.5 + Math.random() * 2, life: 1.2 });
    }

    function start() {
      if (running || reduce) return;
      running = true;
      raf = requestAnimationFrame(draw);
    }
    function stop() {
      running = false;
      cancelAnimationFrame(raf);
    }

    function onMove(e: PointerEvent) {
      const r = host!.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
      mouse.active = e.pointerType === "mouse";
      if (!running) draw();
    }
    function onLeave() {
      mouse.active = false;
      if (!running) draw();
    }
    function onClick(e: MouseEvent) {
      if ((e.target as Element).closest("a, button")) return;
      const r = host!.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      mine.push({ x, y, r: 2, phase: Math.random() * 6, speed: 1, depth: 0, mine: true });
      if (mine.length > 30) mine.shift();
      launch(x + (Math.random() - 0.5) * 120, Math.max(10, y - 140));
      wishes.push({ x, y: y - 18, text: WISHES[Math.floor(Math.random() * WISHES.length)], life: 1.6 });
      if (!running) draw();
    }

    const io = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()));
    io.observe(host);
    const ro = new ResizeObserver(resize);
    ro.observe(host);
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);
    host.addEventListener("click", onClick);
    resize();

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      host.removeEventListener("click", onClick);
    };
  }, []);

  return <canvas ref={ref} className="sky" aria-hidden="true" />;
}
