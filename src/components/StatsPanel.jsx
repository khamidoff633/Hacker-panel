import React, { useMemo } from "react";

function Bar({ label, value }) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-[11px] tracking-widest text-green-200/80">
        <span>{label}</span>
        <span className="text-green-100/60">{value}%</span>
      </div>
      <div className="h-2 rounded-full bg-white/5 overflow-hidden glow-border">
        <div className="h-full bg-green-400/70" style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}

export default function StatsPanel({ seed=42 }) {
  const vals = useMemo(() => {
    // deterministic-ish for stable UI
    const base = [68, 41, 55];
    return base.map((v, i) => (v + (seed % (i+7))) % 100);
  }, [seed]);

  return (
    <div className="space-y-4">
      <Bar label="CPU LOAD" value={vals[0]} />
      <Bar label="GPU LOAD" value={vals[1]} />
      <Bar label="MEMORY" value={vals[2]} />
      <div className="mt-3 text-[10px] text-green-200/60 tracking-widest">
        * UI SIMULATION (NO REAL ACCESS)
      </div>
    </div>
  );
}
