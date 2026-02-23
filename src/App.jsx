import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import CodeRainCanvas from "./components/CodeRainCanvas.jsx";
import Panel from "./components/Panel.jsx";
import Toggle from "./components/Toggle.jsx";
import StatsPanel from "./components/StatsPanel.jsx";
import Terminal from "./components/Terminal.jsx";
import Sections from "./components/Sections.jsx";
import { profile } from "./data/profile.js";

const TABS = ["ABOUT", "PROJECTS", "ROADMAP", "LAB", "CONTACT"];

function Chip({ children }) {
  return (
    <span className="px-3 py-1 rounded-full bg-green-500/14 glow-border neon-strong text-[10px] tracking-widest text-green-200/80">
      {children}
    </span>
  );
}

export default function App() {
  const [tab, setTab] = useState("ABOUT");
  const [autoRotate, setAutoRotate] = useState(true);
  const [dataFlow, setDataFlow] = useState(true);
  const [trails, setTrails] = useState(true);
  const [terminalOn, setTerminalOn] = useState(true);

  const seed = useMemo(() => {
    const s = profile.name.split("").reduce((a,c)=>a+c.charCodeAt(0), 0);
    return s % 97;
  }, []);

  return (
    <div className="min-h-screen relative overflow-hidden scanlines vignette">
      <CodeRainCanvas enabled={true} trails={trails} flow={dataFlow} />

      {/* faint gradient */}
      <div className="fixed inset-0 -z-10 bg-gradient-to-b from-black/60 via-black/25 to-black/80" />

      <div className="max-w-6xl mx-auto px-4 py-6 md:py-10">
        {/* top row */}
        <div className="grid md:grid-cols-12 gap-4 md:gap-6 items-start">
          {/* left: system card */}
          <div className="md:col-span-4">
            <Panel
              title="SYSTEM"
              right={<Chip className="animate-flicker">ONLINE</Chip>}
              className="animate-flicker"
            >
              <div className="space-y-3 text-green-100/80 text-sm">
                <div className="flex justify-between"><span>FPS:</span><span className="text-green-200/80">60</span></div>
                <div className="flex justify-between"><span>NODES:</span><span className="text-green-200/80">24000</span></div>
                <div className="flex justify-between"><span>MODE:</span><span className="text-green-200/80">DATA STREAM</span></div>
                <div className="flex justify-between"><span>TRAILS:</span><span className="text-green-200/80">{trails ? "ACTIVE" : "OFF"}</span></div>
                <div className="mt-4 rounded-2xl bg-black/55 glow-border p-4">
                  <div className="text-[11px] tracking-[0.35em] text-green-200/90 glow-text">IDENTITY</div>
                  <div className="mt-2 text-green-100/90">{profile.name}</div>
                  <div className="text-green-200/70 text-xs mt-1">{profile.role}</div>
                  <div className="text-green-200/60 text-xs mt-1">{profile.location}</div>
                </div>
              </div>
            </Panel>
          </div>

          {/* center: main visual */}
          <div className="md:col-span-5">
            <div className="rounded-3xl bg-black/45 backdrop-blur-xl glow-border p-6 relative overflow-hidden">
              <div className="absolute inset-0 opacity-40 pointer-events-none"
                   style={{ background: "radial-gradient(circle at 30% 30%, rgba(34,197,94,.18), rgba(0,0,0,0) 55%)" }} />
              <motion.div
                animate={autoRotate ? { rotate: 360 } : { rotate: 0 }}
                transition={autoRotate ? { duration: 18, repeat: Infinity, ease: "linear" } : { duration: 0.2 }}
                className="mx-auto w-72 h-72 md:w-80 md:h-80 rounded-full relative"
              >
                <div className="absolute inset-0 rounded-full glow-border opacity-80" />
                <div className="absolute inset-6 rounded-full glow-border opacity-60" />
                <div className="absolute inset-12 rounded-full glow-border opacity-45" />
                <div className="absolute inset-0 rounded-full"
                  style={{ boxShadow: "0 0 120px rgba(34,197,94,.22), inset 0 0 60px rgba(34,197,94,.08)" }} />
              </motion.div>

              <div className="mt-6">
                <div className="text-green-200/90 tracking-[0.35em] text-xs glow-text">MISSION BRIEF</div>
                <div className="mt-2 text-green-100/80 leading-6 text-sm">
                  {profile.tagline}
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Chip>SIMULATED PANEL</Chip>
                  <Chip>REACT</Chip>
                  <Chip>TAILWIND</Chip>
                  <Chip>CANVAS FX</Chip>
                </div>
              </div>
            </div>
          </div>

          {/* right: stats */}
          <div className="md:col-span-3">
            <Panel title="DIAGNOSTICS">
              <StatsPanel seed={seed} />
            </Panel>

            <div className="mt-4">
              <button
                onClick={() => setTerminalOn((v)=>!v)}
                className="w-full px-5 py-3 rounded-2xl glow-border bg-black/45 hover:bg-black/55 text-green-200/90 text-xs tracking-[0.35em]"
              >
                {terminalOn ? "HIDE_TERMINAL" : "SHOW_TERMINAL"}
              </button>
            </div>
          </div>
        </div>

        {/* tabs + content */}
        <div className="mt-6 md:mt-8 grid md:grid-cols-12 gap-4 md:gap-6">
          <div className="md:col-span-8">
            <div className="flex flex-wrap gap-2 mb-4">
              {TABS.map((t) => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  className={
                    "px-4 py-2 rounded-2xl glow-border neon-hover neon-strong text-xs tracking-[0.35em] " +
                    (tab === t ? "bg-green-500/18 text-green-200/95 neon-pulse" : "bg-black/45 text-green-200/65 hover:text-green-200/85")
                  }
                >
                  {t}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={tab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
              >
                <Sections tab={tab} profile={profile} />
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="md:col-span-4 space-y-4">
            {terminalOn && <Terminal running={dataFlow} />}

            <Panel title="CONTROLS">
              <div className="grid gap-3">
                <Toggle label="AUTO_ROTATE" on={autoRotate} setOn={setAutoRotate} />
                <Toggle label="DATA_FLOW" on={dataFlow} setOn={setDataFlow} />
                <Toggle label="TRAILS" on={trails} setOn={setTrails} />
              </div>

              <button
                onClick={() => setTab("ROADMAP")}
                className="mt-4 w-full px-5 py-4 rounded-2xl glow-border bg-green-500/10 hover:bg-green-500/14 text-green-200/90 text-xs tracking-[0.35em]"
              >
                EXECUTE_NEXT
              </button>

              <div className="mt-4 text-[10px] tracking-widest text-green-200/50">
                * PRANK UI. No illegal instructions included.
              </div>
            </Panel>
          </div>
        </div>

        <div className="mt-8 text-center text-[11px] text-green-200/35 tracking-widest">
          © {new Date().getFullYear()} • Hacker Panel Portfolio (Simulated)
        </div>
      </div>
    </div>
  );
}
