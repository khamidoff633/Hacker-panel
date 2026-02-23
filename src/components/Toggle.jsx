import React from "react";

export default function Toggle({ label, on, setOn }) {
  return (
    <button
      type="button"
      onClick={() => setOn(!on)}
      className="flex items-center gap-3 px-4 py-3 rounded-2xl glow-border neon-hover neon-strong bg-black/45 hover:bg-black/55"
    >
      <span className={"relative w-12 h-7 rounded-full glow-border " + (on ? "bg-green-500/25" : "bg-white/5")}>
        <span className={"absolute top-1 left-1 w-5 h-5 rounded-full bg-green-400/90 transition " + (on ? "translate-x-5" : "")}/>
      </span>
      <span className="text-green-200/90 tracking-widest text-xs glow-text">{label}</span>
    </button>
  );
}
