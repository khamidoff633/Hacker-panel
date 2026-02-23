const POOL = [
  "SYSTEM ONLINE",
  "SYNC: OK",
  "AUTH: PASS",
  "BUILD: SUCCESS",
  "PING 23ms",
  "CACHE WARM",
  "ROUTE /about 200",
  "ROUTE /projects 200",
  "TASKS: UPDATED",
  "TRACE: SIMULATED",
  "MODE: TRAINING",
  "DATA FLOW: ACTIVE",
  "INTEGRITY: OK",
  "SECURITY LAB: SIMULATION ONLY",
];

export function randomLog() {
  const t = new Date();
  const ts = t.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
  const msg = POOL[Math.floor(Math.random() * POOL.length)];
  return `[${ts}] ${msg}`;
}
