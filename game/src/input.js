// Mouse + keyboard wiring. Canvas is letterboxed; map client coords to 1280x720.
import { W, H } from './config.js';
export function attachInput(canvas, app) {
  const toGame = (e) => {
    const r = canvas.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width) * W, y: ((e.clientY - r.top) / r.height) * H };
  };
  canvas.addEventListener('pointermove', (e) => { app.mouse = toGame(e); });
  canvas.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    const p = toGame(e); app.mouse = p; app.click(p.x, p.y);
  });
  canvas.addEventListener('pointerleave', () => { app.mouse = { x: -99, y: -99 }; });
  window.addEventListener('keydown', (e) => {
    if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Tab', ' '].includes(e.key)) e.preventDefault();
    if (!e.repeat) app.key(e.key);
  });
}
