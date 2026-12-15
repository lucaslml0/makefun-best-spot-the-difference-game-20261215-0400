// Synthesised WebAudio: chimes, buzzes and a soft pad. No audio files.
let ctx = null, master = null, muted = false, padNodes = null;
export function ensureAudio() {
  if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
  try {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    master = ctx.createGain(); master.gain.value = 0.5; master.connect(ctx.destination);
  } catch { ctx = null; }
}
export const isMuted = () => muted;
export function toggleMute() { muted = !muted; if (master) master.gain.value = muted ? 0 : 0.5; return muted; }
function tone(freq, t0, dur, type = 'sine', vol = 0.22) {
  if (!ctx || muted) return;
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type; o.frequency.value = freq;
  g.gain.setValueAtTime(0, t0);
  g.gain.linearRampToValueAtTime(vol, t0 + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(g); g.connect(master); o.start(t0); o.stop(t0 + dur + 0.05);
}
export function sfxFind(combo = 1) {
  if (!ctx) return; const t = ctx.currentTime, base = 523 * Math.pow(2, Math.min(combo - 1, 7) / 12);
  [1, 1.25, 1.5, 2].forEach((m, i) => tone(base * m, t + i * 0.07, 0.42, 'triangle', 0.2));
}
export function sfxWrong() {
  if (!ctx) return; const t = ctx.currentTime;
  tone(146, t, 0.28, 'sawtooth', 0.12); tone(110, t + 0.05, 0.3, 'square', 0.07);
}
export function sfxHint() {
  if (!ctx) return; const t = ctx.currentTime;
  [1568, 2093, 2637].forEach((f, i) => tone(f, t + i * 0.09, 0.5, 'sine', 0.08));
}
export function sfxTick() { if (ctx) tone(1180, ctx.currentTime, 0.07, 'square', 0.05); }
export function sfxClick() { if (ctx) tone(740, ctx.currentTime, 0.09, 'triangle', 0.1); }
export function sfxComplete() {
  if (!ctx) return; const t = ctx.currentTime;
  [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, t + i * 0.13, 0.55, 'triangle', 0.2));
}
export function sfxTimeUp() {
  if (!ctx) return; const t = ctx.currentTime;
  [392, 330, 262].forEach((f, i) => tone(f, t + i * 0.22, 0.5, 'triangle', 0.18));
}
export function startPad() {
  if (!ctx || padNodes || muted) return;
  const g = ctx.createGain(); g.gain.value = 0.035; g.connect(master);
  const oscs = [196, 294, 392].map((f) => {
    const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = f; o.connect(g); o.start(); return o;
  });
  padNodes = { g, oscs };
}
