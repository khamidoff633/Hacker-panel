import React from "react";

export default function Panel({ title, right, children, className="" }) {
  return (
    <div className={`rounded-3xl bg-black/45 backdrop-blur-xl glow-border neon-strong ${className}`}>
      <div className="flex items-center justify-between px-5 py-4 border-b border-green-500/20">
        <div className="text-green-200/90 text-xs tracking-[0.35em] uppercase glow-text">{title}</div>
        {right}
      </div>
      <div className="p-5">{children}</div>
    </div>
  );
}
