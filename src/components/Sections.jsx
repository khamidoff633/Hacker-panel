import React from "react";
import Panel from "./Panel.jsx";

function Badge({ children }) {
  return <span className="px-3 py-1 rounded-full bg-green-500/12 glow-border neon-strong text-[11px] text-green-200/80">{children}</span>;
}

export default function Sections({ tab, profile }) {
  if (tab === "ABOUT") {
    return (
      <Panel title="ABOUT ME">
        <div className="space-y-3 text-green-100/80 text-sm leading-6">
          {profile.about.map((p, i) => <p key={i}>{p}</p>)}
        </div>
        <div className="mt-5 flex flex-wrap gap-2">
          {profile.skills.map((s) => <Badge key={s}>{s}</Badge>)}
        </div>
      </Panel>
    );
  }

  if (tab === "PROJECTS") {
    return (
      <Panel title="PROJECTS">
        <div className="grid md:grid-cols-2 gap-4">
          {profile.projects.map((p) => (
            <div key={p.title} className="rounded-2xl bg-black/55 glow-border p-4">
              <div className="text-green-200/90 tracking-widest text-xs glow-text">{p.title}</div>
              <div className="mt-2 text-sm text-green-100/75 leading-6">{p.desc}</div>
              <div className="mt-3 flex flex-wrap gap-2">
                {p.tags.map((t) => <Badge key={t}>{t}</Badge>)}
              </div>
              <div className="mt-4 flex gap-2 flex-wrap">
                {p.links.map((l) => (
                  <a key={l.label} href={l.href} className="px-4 py-2 rounded-xl glow-border bg-black/45 hover:bg-black/55 text-green-200/85 text-xs tracking-widest">
                    {l.label}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Panel>
    );
  }

  if (tab === "ROADMAP") {
    return (
      <Panel title="ROADMAP / PLANS">
        <div className="space-y-3">
          {profile.plans.map((p, i) => (
            <div key={i} className="flex items-center justify-between rounded-2xl bg-black/55 glow-border p-4">
              <div className="text-green-100/80">{p.title}</div>
              <span className={"text-[11px] tracking-widest px-3 py-1 rounded-full glow-border " + (p.status === "IN_PROGRESS" ? "text-green-200/90 bg-green-500/10" : "text-green-200/60 bg-white/5")}>
                {p.status}
              </span>
            </div>
          ))}
        </div>
      </Panel>
    );
  }

  if (tab === "LAB") {
    return (
      <Panel title="SECURITY LAB (SIMULATION)">
        <div className="text-sm text-green-100/75 leading-6 space-y-3">
          <p>
            This section is a *prank-style* training dashboard. It does <b>not</b> include any real hacking steps or illegal content.
          </p>
          <div className="rounded-2xl bg-black/55 glow-border p-4">
            <div className="text-xs tracking-widest text-green-200/90 glow-text">MODULES</div>
            <ul className="mt-3 list-disc pl-5 space-y-2">
              <li><b>Wi‑Fi Security Awareness</b> — safe checklist: strong password, WPA2/WPA3, router updates.</li>
              <li><b>Phishing Spotter</b> — how to recognize suspicious links and fake messages.</li>
              <li><b>Password Hygiene</b> — passphrases, MFA, password manager basics.</li>
              <li><b>Device Hardening</b> — lock screen, updates, backups, permissions review.</li>
            </ul>
          </div>
          <div className="rounded-2xl bg-black/55 glow-border p-4">
            <div className="text-xs tracking-widest text-green-200/90 glow-text">DISCLAIMER</div>
            <p className="mt-2">
              This UI is for fun + learning. Anything that looks “scary” is simulated text only 😄
            </p>
          </div>
        </div>
      </Panel>
    );
  }

  // CONTACT
  return (
    <Panel title="CONTACT">
      <div className="space-y-3">
        {profile.socials.map((s) => (
          <a key={s.label} href={s.href} className="block rounded-2xl bg-black/55 glow-border p-4 hover:bg-black/60 transition">
            <div className="text-[11px] tracking-widest text-green-200/80">{s.label}</div>
            <div className="mt-1 text-green-100/80">{s.value}</div>
          </a>
        ))}
      </div>
    </Panel>
  );
}
