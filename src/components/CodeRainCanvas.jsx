import React, { useEffect, useRef } from "react";

/**
 * CodeRainCanvas (safe UI effect)
 * - Renders green "code" streams (not instructions)
 * - Toggle props to change speed/trails
 */
export default function CodeRainCanvas({ enabled=true, trails=true, flow=true }) {
  const ref = useRef(null);
  const stateRef = useRef({
    w: 0, h: 0, cols: [], raf: 0,
  });

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const fontSize = 16;
      const colCount = Math.ceil(w / fontSize);
      const cols = Array.from({ length: colCount }, () => ({
        y: Math.random() * h,
        speed: 0.8 + Math.random() * 2.4,
        burst: Math.random() < 0.1
      }));

      stateRef.current = { ...stateRef.current, w, h, cols, fontSize };
    };

    resize();
    window.addEventListener("resize", resize);

    const glyphs = "01{}[]()<>/=+-*#@$_:;.,|\\^~";
    const words = [
      "AUTH_OK", "SYNC_OK", "BUILD_OK", "PING", "ROUTE", "TRACE_SIM", "SAFE_LAB", "UI_SIM", "DEPLOY", "CACHE"
    ];

    const step = () => {
      const { w, h, cols, fontSize } = stateRef.current;

      if (!enabled) {
        ctx.clearRect(0,0,w,h);
        stateRef.current.raf = requestAnimationFrame(step);
        return;
      }

      if (trails) {
        ctx.fillStyle = "rgba(0,0,0,0.08)";
        ctx.fillRect(0, 0, w, h);
      } else {
        ctx.clearRect(0,0,w,h);
      }

      ctx.font = `${fontSize}px ui-monospace, Menlo, Monaco, Consolas, monospace`;
      const prevComp = ctx.globalCompositeOperation;
      ctx.globalCompositeOperation = "lighter";

      // glow pass
      ctx.shadowColor = "rgba(34,255,120,0.95)";
      ctx.shadowBlur = 22;

      cols.forEach((c, i) => {
        const x = i * fontSize;

        const useWord = Math.random() < 0.08;
        const text = useWord ? words[Math.floor(Math.random() * words.length)] : glyphs[Math.floor(Math.random() * glyphs.length)];

        // gradient-ish alpha
        const alpha = 0.60 + Math.random() * 0.40;
        ctx.fillStyle = `rgba(34,197,94,${alpha})`;

        ctx.fillText(text, x, c.y);

        const baseSpeed = flow ? c.speed : 0.35;
        c.y += fontSize * baseSpeed;

        // occasional burst
        if (c.burst && Math.random() < 0.02) c.y += fontSize * 6;

        if (c.y > h + 50) {
          c.y = -Math.random() * 200;
          c.speed = 0.8 + Math.random() * 2.4;
          c.burst = Math.random() < 0.1;
        }
      });

      ctx.shadowBlur = 0;
      ctx.globalCompositeOperation = prevComp;
      stateRef.current.raf = requestAnimationFrame(step);
    };

    stateRef.current.raf = requestAnimationFrame(step);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(stateRef.current.raf);
    };
  }, [enabled, trails, flow]);

  return <canvas ref={ref} className="fixed inset-0 -z-10" />;
}
