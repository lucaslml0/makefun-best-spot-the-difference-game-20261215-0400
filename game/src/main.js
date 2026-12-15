// Bootstrap: canvas sizing, main loop, ?shot= staging, test hooks.
import { W, H } from './config.js';
import { createApp, stageShot } from './game.js';
import { attachInput } from './input.js';
import { draw } from './render.js';
import { tick } from './hunt.js';
import { sfxTick, sfxTimeUp } from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
canvas.width = W; canvas.height = H;
function fit() {
  const s = Math.min(window.innerWidth / W, window.innerHeight / H);
  canvas.style.width = `${Math.floor(W * s)}px`;
  canvas.style.height = `${Math.floor(H * s)}px`;
}
window.addEventListener('resize', fit); fit();
document.addEventListener('visibilitychange', () => {
  if (document.hidden && app.g.screen === 'play' && !app.g.shotMode) app.g.paused = true;
});

const app = createApp();
const params = new URLSearchParams(location.search);
const shot = params.get('shot');
if (shot) stageShot(app, shot);
attachInput(canvas, app);

let last = performance.now(), simT = app.g.elapsed;
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  if (!app.g.shotMode) {
    const ev = tick(app.g, dt);
    if (ev === 'tick') sfxTick();
    if (ev === 'timeup') sfxTimeUp();
    simT = app.g.elapsed;
  } else {
    simT += dt; // markers/hint still animate in staged shots; clock stays fixed
    if (app.g.screen === 'play') app.g.elapsed = simT;
  }
  draw(ctx, app.g, app.g.shotMode ? simT : app.g.elapsed, app.mouse);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// Hooks for headless play-tests (no effect on normal play).
window.__twin = { app, g: app.g };
const status = document.getElementById('status');
if (status) status.textContent = 'The Twin Conservatories loaded. Pick a set to start hunting differences.';
