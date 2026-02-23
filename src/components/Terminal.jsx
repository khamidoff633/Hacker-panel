import React, { useEffect, useRef, useState } from "react";
import { randomLog } from "../lib/fakeLogs.js";

export default function Terminal({ running=true }) {
  const [lines, setLines] = useState(() => Array.from({ length: 8 }, () => randomLog()));
  const boxRef = useRef(null);

  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => {
      setLines((prev) => {
        const next = [...prev, randomLog()].slice(-18);
        return next;
      });
    }, 650);
    return () => clearInterval(t);
  }, [running]);

  useEffect(() => {
    if (!boxRef.current) return;
    boxRef.current.scrollTop = boxRef.current.scrollHeight;
  }, [lines]);

  return (
    <div className="rounded-2xl bg-black/55 glow-border neon-strong p-4">
      <div className="flex items-center justify-between mb-3">
        <div className="text-[11px] tracking-[0.35em] text-green-200/90 glow-text">TERMINAL</div>
        <div className={"text-[10px] tracking-widest " + (running ? "text-green-300/80" : "text-green-200/40")}>
          {running ? "LIVE" : "PAUSED"}
        </div>
      </div>
      <div ref={boxRef} className="h-40 overflow-auto pr-1">
        {lines.map((l, idx) => (
          <div key={idx} className="text-[11px] text-green-200/70 leading-5">
            <span className="text-green-300/80">$ </span>{l}
          </div>
        ))}
      </div>
      <div className="mt-3 text-[10px] text-green-200/50">
        Everything here is simulated UI text — no hacking instructions.
      </div>
    </div>
  );
}
