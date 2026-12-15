// Scene 1 — Glasshouse Dawn. One painter, twin flag toggles the 8 differences.
import { circ, ell, poly, line, rect, grad, leaf, flower, hatch, cloud, bush, text } from './paint.js';
import { mulberry } from './rng.js';

function lantern(c, x, y, col) {
  line(c, x, y - 58, x, y - 24, '#2b2135', 2.5);
  poly(c, [[x - 16, y - 24], [x + 16, y - 24], [x + 10, y - 34], [x - 10, y - 34]], '#8a5f22');
  ell(c, x, y, 21, 27, col);
  ell(c, x, y, 10, 27, 'rgba(255,255,255,.28)', 0, 1.4);
  line(c, x - 21, y, x + 21, y, 'rgba(43,33,53,.5)', 1.6);
  poly(c, [[x - 4, y + 27], [x + 4, y + 27], [x, y + 42]], '#c9973f');
  circ(c, x, y, 6, '#fff3b0', 1.4);
}
function potPlant(c, x, y, s, cols, extra) {
  for (let i = 0; i < 7; i++) leaf(c, x, y - 18 * s, 52 * s, -Math.PI / 2 + (i - 3) * 0.38, i % 2 ? '#2f7d4f' : '#43a35f');
  poly(c, [[x - 30 * s, y - 22 * s], [x + 30 * s, y - 22 * s], [x + 22 * s, y + 26 * s], [x - 22 * s, y + 26 * s]], '#b45f3c');
  rect(c, x - 34 * s, y - 32 * s, 68 * s, 13 * s, '#cf7648');
  cols.forEach(([dx, dy, col], i) => flower(c, x + dx * s, y + dy * s, 11 * s, col));
  if (extra) flower(c, x + 4 * s, y - 58 * s, 13 * s, '#ef6aa5');
}
function butterfly(c, x, y, col) {
  ell(c, x - 13, y - 7, 15, 10, col, -0.6, 1.8); ell(c, x + 13, y - 7, 15, 10, col, 0.6, 1.8);
  ell(c, x - 10, y + 9, 11, 8, col, 0.5, 1.8); ell(c, x + 10, y + 9, 11, 8, col, -0.5, 1.8);
  ell(c, x, y, 4, 15, '#2b2135', 0, 1.2);
  line(c, x, y - 13, x - 9, y - 24, '#2b2135', 1.8); line(c, x, y - 13, x + 9, y - 24, '#2b2135', 1.8);
}
function cat(c, x, y) {
  ell(c, x, y, 40, 20, '#e8913a'); circ(c, x - 38, y - 14, 19, '#f0a04b');
  poly(c, [[x - 52, y - 26], [x - 46, y - 44], [x - 34, y - 28]], '#f0a04b');
  poly(c, [[x - 34, y - 30], [x - 24, y - 46], [x - 18, y - 26]], '#f0a04b');
  line(c, x + 36, y - 4, x + 62, y - 34, '#e8913a', 9); circ(c, x + 62, y - 34, 7, '#f7c873', 1.6);
  [-18, -2, 14].forEach((dx) => line(c, x + dx, y - 17, x + dx - 4, y + 12, '#b45f1e', 4));
  line(c, x - 48, y - 14, x - 40, y - 14, '#2b2135', 2.6); line(c, x - 32, y - 14, x - 24, y - 14, '#2b2135', 2.6);
  circ(c, x - 36, y - 5, 3.4, '#d64541', 1);
  ell(c, x - 24, y + 18, 13, 7, '#f7c873'); ell(c, x + 22, y + 18, 13, 7, '#f7c873');
}

export function drawGlasshouse(c, twin) {
  grad(c, 0, 0, 600, 438, [[0, '#ffe9b8'], [0.45, '#cdeac0'], [1, '#7fb069']]);
  // arched glass roof
  c.save(); c.strokeStyle = 'rgba(70,110,90,.55)'; c.lineWidth = 3;
  for (let i = 0; i < 7; i++) { c.beginPath(); c.arc(300, 470, 300 - i * 8, Math.PI * 1.08, Math.PI * 1.92); c.stroke(); }
  for (let i = -4; i <= 4; i++) line(c, 300 + i * 66, 26 + Math.abs(i) * 14, 300 + i * 82, 300, 'rgba(70,110,90,.4)', 2.4);
  c.restore();
  // sun (difference: rays)
  if (!twin) for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    line(c, 302 + Math.cos(a) * 38, 78 + Math.sin(a) * 38, 302 + Math.cos(a) * 54, 78 + Math.sin(a) * 54, '#e8a13a', 5);
  }
  circ(c, 302, 78, 34, '#ffd95e'); circ(c, 290, 70, 4, '#2b2135', 1); circ(c, 314, 70, 4, '#2b2135', 1);
  c.beginPath(); c.arc(302, 82, 13, 0.15 * Math.PI, 0.85 * Math.PI); c.strokeStyle = '#2b2135'; c.lineWidth = 3; c.stroke();
  cloud(c, 168, 46, 0.72); cloud(c, 442, 38, 0.6);
  // distant hills, trees, fence and a stone path fill the middle ground
  poly(c, [[0, 300], [120, 238], [260, 292], [400, 232], [600, 296], [600, 438], [0, 438]], '#5d9c59', 2);
  [[64, 268, 30], [168, 282, 24], [330, 272, 28], [560, 276, 26]].forEach(([x, y, r]) => {
    rect(c, x - 5, y, 10, 34, '#6b4630', 1.8); bush(c, x, y - 12, r, '#2f7d4f');
    flower(c, x - 12, y - 20, 6, '#ef6aa5'); flower(c, x + 14, y - 6, 6, '#f2c14e');
  });
  for (let x = 14; x < 600; x += 42) { rect(c, x, 296, 7, 34, '#8a5a35', 1.4); poly(c, [[x - 2, 296], [x + 9, 296], [x + 3, 286]], '#a06a3c', 1.2); }
  line(c, 0, 306, 600, 306, '#7a4a2b', 4); line(c, 0, 322, 600, 322, '#7a4a2b', 4);
  bush(c, 252, 318, 22, '#43a35f'); bush(c, 470, 320, 20, '#43a35f'); bush(c, 96, 322, 18, '#43a35f');
  [[150, 150], [196, 128], [452, 150]].forEach(([x, y]) => {
    c.beginPath(); c.arc(x - 9, y, 9, Math.PI * 1.15, Math.PI * 1.85); c.strokeStyle = '#2b2135'; c.lineWidth = 2.6; c.stroke();
    c.beginPath(); c.arc(x + 9, y, 9, Math.PI * 1.15, Math.PI * 1.85); c.stroke();
  });
  // floor
  grad(c, 0, 330, 600, 108, [[0, '#8a5f43'], [1, '#6b4630']]);
  for (let x = 0; x < 600; x += 60) line(c, x, 330, x - 26, 438, 'rgba(43,33,53,.35)', 2);
  line(c, 0, 330, 600, 330, '#2b2135', 3);
  ell(c, 300, 410, 190, 24, '#a34a4a'); ell(c, 300, 410, 150, 16, '#c96f4a', 0, 1.6);
  // lanterns (difference: left colour)
  lantern(c, 118, 104, twin ? '#3a7bd5' : '#d64541');
  lantern(c, 216, 84, '#f2c14e'); lantern(c, 404, 84, '#7bc47f');
  // clock (difference: time)
  circ(c, 502, 96, 34, '#fff6df', 4); circ(c, 502, 96, 27, '#f7ecd2', 1.6);
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; line(c, 502 + Math.cos(a) * 21, 96 + Math.sin(a) * 21, 502 + Math.cos(a) * 25, 96 + Math.sin(a) * 25, '#2b2135', 2); }
  const hourA = (twin ? 3 : 9) / 12 * Math.PI * 2 - Math.PI / 2;
  line(c, 502, 96, 502 + Math.cos(hourA) * 15, 96 + Math.sin(hourA) * 15, '#2b2135', 4.5);
  line(c, 502, 96, 502, 96 - 21, '#d64541', 3); circ(c, 502, 96, 4, '#c9973f', 1.4);
  // butterflies (difference: extra)
  butterfly(c, 150, 210, '#8e6cc8'); butterfly(c, 500, 196, '#ef6aa5');
  if (twin) butterfly(c, 392, 168, '#3a9ad9');
  // plants
  potPlant(c, 206, 368, 1, [[-26, -46, '#ef6aa5'], [24, -40, '#f2c14e'], [0, -30, '#ffffff']], twin);
  potPlant(c, 540, 386, 0.8, [[-20, -44, '#f2845c'], [20, -38, '#ef6aa5']], false);
  potPlant(c, 40, 300, 0.62, [[-18, -42, '#ffffff'], [18, -36, '#f2c14e']], false);
  // hanging vines
  const rnd = mulberry(7);
  for (let i = 0; i < 26; i++) leaf(c, 20 + rnd() * 560, 18 + rnd() * 70, 20 + rnd() * 16, rnd() * 3, i % 2 ? '#43a35f' : '#2f7d4f');
  // bench + cat (difference: cat gone)
  rect(c, 386, 352, 150, 13, '#7a4a2b'); rect(c, 386, 318, 150, 11, '#8a5a35');
  [398, 452, 506].forEach((x) => rect(c, x, 329, 9, 24, '#7a4a2b'));
  rect(c, 396, 365, 11, 42, '#5d3a22'); rect(c, 514, 365, 11, 42, '#5d3a22');
  if (!twin) cat(c, 452, 330); else { ell(c, 452, 344, 34, 9, '#c96f4a'); flower(c, 452, 338, 9, '#ffffff'); }
  // teapot table (difference: teapot colour)
  rect(c, 306, 382, 92, 10, '#7a4a2b'); rect(c, 316, 392, 9, 34, '#5d3a22'); rect(c, 380, 392, 9, 34, '#5d3a22');
  ell(c, 348, 362, 30, 21, twin ? '#8e6cc8' : '#2a9d8f');
  poly(c, [[374, 356], [398, 344], [376, 368]], twin ? '#8e6cc8' : '#2a9d8f');
  c.beginPath(); c.arc(322, 360, 13, Math.PI * 0.5, Math.PI * 1.5); c.strokeStyle = '#2b2135'; c.lineWidth = 5; c.stroke();
  circ(c, 348, 340, 7, '#f2c14e', 1.8);
  ell(c, 310, 376, 11, 7, '#ffffff'); ell(c, 392, 376, 11, 7, '#ffffff');
  // watering can (difference: colour)
  const canCol = twin ? '#e87c2a' : '#2a9d8f';
  poly(c, [[58, 352], [108, 352], [102, 398], [64, 398]], canCol);
  poly(c, [[104, 362], [142, 338], [148, 350], [108, 378]], canCol);
  ell(c, 148, 344, 11, 7, '#c9973f', -0.5);
  c.beginPath(); c.arc(83, 350, 24, Math.PI, Math.PI * 2); c.strokeStyle = '#2b2135'; c.lineWidth = 5; c.stroke();
  hatch(c, 62, 356, 42, 38, 'rgba(255,255,255,.35)', 8);
  // stepping stones across the deck + a small birdhouse on the fence line
  [[150, 420], [196, 428], [420, 424], [468, 416]].forEach(([x, y]) => ell(c, x, y, 22, 8, '#c9b18c', 0, 1.6));
  rect(c, 246, 252, 34, 38, '#c96f4a', 2); poly(c, [[240, 254], [286, 254], [263, 232]], '#8a4a3a', 2);
  circ(c, 263, 268, 8, '#2b2135', 1.6); line(c, 263, 290, 263, 330, '#6b4630', 5);
  // scattered floor flowers, identical both panels
  const r2 = mulberry(21);
  for (let i = 0; i < 14; i++) flower(c, 24 + r2() * 552, 404 + r2() * 26, 6 + r2() * 4, ['#ef6aa5', '#f2c14e', '#ffffff'][i % 3]);
  text(c, '· dawn ·', 300, 424, 13, 'rgba(255,246,223,.75)');
}
