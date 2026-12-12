/** ROMDECK synth — every sound generated live with Web Audio. */
let ctx: AudioContext | null = null;
const audio = (): AudioContext => {
  if (!ctx) ctx = new AudioContext();
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
};

/** tiny plastic clack — the cartridge seating */
export function cartClick(): void {
  const a = audio(); const t = a.currentTime;
  const o = a.createOscillator(); const g = a.createGain();
  o.type = "square";
  o.frequency.setValueAtTime(220, t);
  o.frequency.exponentialRampToValueAtTime(140, t + 0.06);
  g.gain.setValueAtTime(0.25, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + 0.09);
  o.connect(g).connect(a.destination); o.start(t); o.stop(t + 0.1);
}

/** spin-up hum while the BIOS runs */
export function hum(): void {
  const a = audio(); const t = a.currentTime;
  const o = a.createOscillator(); const g = a.createGain();
  o.type = "sawtooth";
  o.frequency.setValueAtTime(38, t);
  o.frequency.linearRampToValueAtTime(62, t + 1.2);
  g.gain.setValueAtTime(0.001, t);
  g.gain.linearRampToValueAtTime(0.06, t + 0.3);
  g.gain.linearRampToValueAtTime(0.0001, t + 2.4);
  o.connect(g).connect(a.destination); o.start(t); o.stop(t + 2.5);
}

/** rising two-note power-on chime */
export function powerChime(): void {
  const a = audio();
  [[392, 0], [587.33, 0.09]].forEach(([f, dt]) => {
    const t = a.currentTime + dt;
    const o = a.createOscillator(); const g = a.createGain();
    o.type = "triangle";
    o.frequency.setValueAtTime(f, t);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.2, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.35);
    o.connect(g).connect(a.destination); o.start(t); o.stop(t + 0.4);
  });
}