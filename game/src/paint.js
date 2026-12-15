// Shared canvas paint primitives: storybook shapes with ink outlines.
import { PAL } from './config.js';
export function rr(c, x, y, w, h, r) {
  c.beginPath();
  c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
}
export function fillStroke(c, fill, lw = 2.5) {
  if (fill) { c.fillStyle = fill; c.fill(); }
  c.strokeStyle = PAL.ink; c.lineWidth = lw; c.lineJoin = 'round'; c.stroke();
}
export function circ(c, x, y, r, fill, lw = 2.5) { c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); fillStroke(c, fill, lw); }
export function ell(c, x, y, rx, ry, fill, rot = 0, lw = 2.5) {
  c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); fillStroke(c, fill, lw);
}
export function poly(c, pts, fill, lw = 2.5) {
  c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); fillStroke(c, fill, lw);
}
export function line(c, x1, y1, x2, y2, col = PAL.ink, lw = 2.5) {
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2);
  c.strokeStyle = col; c.lineWidth = lw; c.lineCap = 'round'; c.stroke();
}
export function rect(c, x, y, w, h, fill, lw = 2.5) { c.beginPath(); c.rect(x, y, w, h); fillStroke(c, fill, lw); }
export function text(c, s, x, y, size, col = PAL.ink, align = 'center', weight = 800) {
  c.fillStyle = col; c.font = `${weight} ${size}px "Trebuchet MS","Segoe UI",system-ui,sans-serif`;
  c.textAlign = align; c.textBaseline = 'middle'; c.fillText(s, x, y);
}
export function grad(c, x, y, w, h, stops) {
  const g = c.createLinearGradient(x, y, x, y + h);
  stops.forEach(([t, col]) => g.addColorStop(t, col));
  c.fillStyle = g; c.fillRect(x, y, w, h);
}
export function leaf(c, x, y, len, ang, col) {
  c.save(); c.translate(x, y); c.rotate(ang);
  c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(len * 0.5, -len * 0.32, len, 0);
  c.quadraticCurveTo(len * 0.5, len * 0.32, 0, 0); fillStroke(c, col, 1.8);
  line(c, 2, 0, len - 3, 0, 'rgba(43,33,53,.45)', 1.2);
  c.restore();
}
export function flower(c, x, y, r, petal, centre = '#f2c14e') {
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    ell(c, x + Math.cos(a) * r * 0.75, y + Math.sin(a) * r * 0.75, r * 0.62, r * 0.42, petal, a, 1.6);
  }
  circ(c, x, y, r * 0.42, centre, 1.6);
}
export function cloud(c, x, y, s = 1) {
  ell(c, x, y, 42 * s, 15 * s, 'rgba(255,255,255,.92)', 0, 1.6);
  ell(c, x - 26 * s, y + 4 * s, 26 * s, 11 * s, 'rgba(255,255,255,.92)', 0, 1.6);
  ell(c, x + 28 * s, y + 4 * s, 28 * s, 12 * s, 'rgba(255,255,255,.92)', 0, 1.6);
  ell(c, x + 2 * s, y - 9 * s, 24 * s, 13 * s, 'rgba(255,255,255,.95)', 0, 1.6);
}
export function bush(c, x, y, r, col = '#3d8b57') {
  circ(c, x - r * 0.7, y + r * 0.25, r * 0.62, col, 2);
  circ(c, x + r * 0.7, y + r * 0.25, r * 0.62, col, 2);
  circ(c, x, y - r * 0.2, r * 0.78, col, 2);
  circ(c, x - r * 0.3, y - r * 0.45, r * 0.16, 'rgba(255,255,255,.35)', 1);
}
export function hatch(c, x, y, w, h, col, gap = 9) {
  c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
  c.strokeStyle = col; c.lineWidth = 1.4;
  for (let i = -h; i < w; i += gap) { c.beginPath(); c.moveTo(x + i, y + h); c.lineTo(x + i + h, y); c.stroke(); }
  c.restore();
}
