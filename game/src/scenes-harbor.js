// Scene 2 — Harbor Market. One painter, twin flag toggles the 10 differences.
import { circ, ell, poly, line, rect, grad, hatch, cloud, rr, fillStroke, text } from './paint.js';
import { mulberry } from './rng.js';

function gull(c, x, y, s = 1) {
  ell(c, x, y, 16 * s, 8 * s, '#ffffff');
  circ(c, x + 15 * s, y - 6 * s, 7 * s, '#ffffff', 1.8);
  poly(c, [[x + 21 * s, y - 7 * s], [x + 31 * s, y - 4 * s], [x + 21 * s, y - 2 * s]], '#f2a03d', 1.4);
  c.beginPath(); c.arc(x - 4 * s, y - 6 * s, 13 * s, Math.PI * 1.05, Math.PI * 1.8);
  c.strokeStyle = '#2b2135'; c.lineWidth = 3 * s; c.stroke();
  circ(c, x + 17 * s, y - 8 * s, 1.8 * s, '#2b2135', 0.8);
}
function boat(c, x, y, s, sailCol) {
  line(c, x, y - 92 * s, x, y, '#5d3a22', 4 * s);
  poly(c, [[x + 4 * s, y - 90 * s], [x + 4 * s, y - 12 * s], [x + 52 * s, y - 12 * s]], sailCol);
  poly(c, [[x - 4 * s, y - 78 * s], [x - 4 * s, y - 12 * s], [x - 38 * s, y - 12 * s]], '#fff6df');
  poly(c, [[x - 48 * s, y], [x + 58 * s, y], [x + 40 * s, y + 20 * s], [x - 30 * s, y + 20 * s]], '#8a4a3a');
  rect(c, x - 48 * s, y - 6 * s, 106 * s, 8 * s, '#c9973f');
  poly(c, [[x, y - 92 * s], [x + 22 * s, y - 86 * s], [x, y - 79 * s]], '#d64541', 1.6);
}
function barrel(c, x, y, col = '#a06a3c') {
  ell(c, x, y, 24, 30, col); ell(c, x, y - 28, 20, 8, '#c08a4e');
  [-16, 2, 20].forEach((dy) => { c.beginPath(); c.ellipse(x, y + dy, 23, 7, 0, 0, Math.PI); c.strokeStyle = '#5d3a22'; c.lineWidth = 3.4; c.stroke(); });
}
function crate(c, x, y, fruit) {
  rect(c, x - 42, y - 16, 84, 40, '#b07a45');
  line(c, x - 42, y - 2, x + 42, y - 2, '#7a4a2b', 3); line(c, x - 42, y + 12, x + 42, y + 12, '#7a4a2b', 3);
  [-28, -9, 10, 29].forEach((dx, i) => { circ(c, x + dx, y - 22 - (i % 2) * 7, 11, fruit, 1.8); line(c, x + dx, y - 32 - (i % 2) * 7, x + dx + 4, y - 40 - (i % 2) * 7, '#2f7d4f', 2.4); });
}

export function drawHarbor(c, twin) {
  grad(c, 0, 0, 600, 438, [[0, '#a8dcf0'], [0.5, '#e8f3d8'], [1, '#f7e3b0']]);
  circ(c, 70, 58, 28, '#ffd95e'); cloud(c, 252, 44, 0.85); cloud(c, 424, 36, 0.66);
  // sea
  grad(c, 0, 196, 600, 92, [[0, '#3a9ad9'], [1, '#2a6ea8']]);
  const rnd = mulberry(11);
  c.strokeStyle = 'rgba(255,255,255,.65)'; c.lineWidth = 2.4;
  for (let i = 0; i < 22; i++) { const x = rnd() * 580, y = 206 + rnd() * 72; c.beginPath(); c.arc(x, y, 10 + rnd() * 8, Math.PI * 1.1, Math.PI * 1.7); c.stroke(); }
  // lighthouse (difference: stripe colour)
  poly(c, [[500, 210], [512, 66], [544, 66], [556, 210]], '#fff6df');
  poly(c, [[506, 158], [550, 158], [553, 188], [503, 188]], twin ? '#2a9d8f' : '#d64541');
  poly(c, [[510, 104], [546, 104], [548, 128], [508, 128]], twin ? '#2a9d8f' : '#d64541');
  rect(c, 508, 44, 40, 24, '#2b2135'); circ(c, 528, 56, 9, '#ffe97a', 1.8);
  poly(c, [[502, 44], [554, 44], [528, 24]], '#d64541');
  rect(c, 520, 182, 16, 28, '#5d3a22');
  poly(c, [[470, 214], [586, 214], [600, 238], [452, 238]], '#7d7468');
  // boats (difference: big sail colour)
  boat(c, 404, 244, 0.82, twin ? '#f2845c' : '#fff6df');
  boat(c, 138, 250, 0.5, '#a8dcf0'); boat(c, 262, 236, 0.42, '#f7c873');
  // gulls (difference: extra)
  gull(c, 330, 82); gull(c, 452, 60, 0.8);
  if (twin) gull(c, 150, 74, 0.95);
  // quay
  grad(c, 0, 288, 600, 150, [[0, '#c9b18c'], [1, '#a68a5f']]);
  for (let x = 0; x < 600; x += 52) line(c, x, 288, x - 18, 438, 'rgba(43,33,53,.28)', 2);
  line(c, 0, 288, 600, 288, '#2b2135', 3); hatch(c, 0, 392, 600, 46, 'rgba(43,33,53,.14)', 13);
  // bunting (difference: one flag colour) strung between poles
  line(c, 60, 92, 60, 300, '#5d3a22', 5); line(c, 540, 92, 540, 300, '#5d3a22', 5);
  const flagCols = ['#d64541', '#f2c14e', '#2a9d8f', '#ef6aa5', '#3a9ad9'];
  for (let i = 0; i < 13; i++) {
    const t = i / 12, x = 66 + t * 468, y = 96 + Math.sin(t * Math.PI) * 34;
    const col = twin && i === 6 ? '#8e6cc8' : flagCols[i % 5];
    poly(c, [[x - 13, y], [x + 13, y], [x, y + 30]], col, 1.8);
  }
  c.beginPath(); c.moveTo(60, 94); c.quadraticCurveTo(300, 150, 540, 94);
  c.strokeStyle = '#2b2135'; c.lineWidth = 2.4; c.stroke();
  // fish sign (difference: flipped)
  line(c, 96, 238, 96, 330, '#5d3a22', 6);
  c.save(); c.translate(96, 206); if (twin) c.scale(-1, 1);
  ell(c, 0, 0, 40, 21, '#3a9ad9');
  poly(c, [[-36, 0], [-58, -18], [-58, 18]], '#2a6ea8');
  circ(c, 24, -5, 4.5, '#ffffff', 1.4); circ(c, 24, -5, 2, '#2b2135', 0.8);
  c.beginPath(); c.arc(6, 0, 12, -1.1, 1.1); c.strokeStyle = '#2b2135'; c.lineWidth = 2.4; c.stroke();
  c.restore();
  rr(c, 62, 234, 68, 26, 6); fillStroke(c, '#f7ecd2', 2.2);
  text(c, 'FISH', 96, 248, 16, '#5d3a22');
  // lamp post (difference: lit or out)
  line(c, 216, 330, 216, 252, '#2b2135', 6);
  if (!twin) { const g = c.createRadialGradient(216, 238, 4, 216, 238, 46); g.addColorStop(0, 'rgba(255,233,122,.85)'); g.addColorStop(1, 'rgba(255,233,122,0)'); c.fillStyle = g; c.beginPath(); c.arc(216, 238, 46, 0, Math.PI * 2); c.fill(); }
  circ(c, 216, 238, 15, twin ? '#9aa5ad' : '#ffe97a', 3);
  poly(c, [[198, 226], [234, 226], [216, 208]], '#2b2135');
  // market stall (difference: awning stripes)
  rect(c, 282, 292, 104, 62, '#8a5a35'); rect(c, 282, 292, 104, 12, '#6b4630');
  line(c, 288, 354, 288, 268, '#5d3a22', 5); line(c, 380, 354, 380, 268, '#5d3a22', 5);
  for (let i = 0; i < 6; i++) {
    const col = twin ? '#2a9d8f' : (i % 2 ? '#fff6df' : '#d64541');
    poly(c, [[272 + i * 21, 270], [293 + i * 21, 270], [289 + i * 21, 240], [276 + i * 21, 240]], col, 1.8);
    c.beginPath(); c.arc(282 + i * 21, 270, 10.5, 0, Math.PI); fillStroke(c, col, 1.8);
  }
  [-30, 0, 30].forEach((dx, i) => circ(c, 334 + dx, 318, 13, ['#f2845c', '#f2c14e', '#ef6aa5'][i], 1.8));
  text(c, 'FRUIT', 334, 344, 14, '#fff6df');
  // second stall, identical
  rect(c, 420, 306, 76, 48, '#7a6a8a'); line(c, 426, 354, 426, 284, '#5d3a22', 5); line(c, 490, 354, 490, 284, '#5d3a22', 5);
  for (let i = 0; i < 4; i++) {
    const col = i % 2 ? '#fff6df' : '#3a9ad9';
    poly(c, [[412 + i * 22, 286], [434 + i * 22, 286], [430 + i * 22, 262], [416 + i * 22, 262]], col, 1.8);
    c.beginPath(); c.arc(423 + i * 22, 286, 11, 0, Math.PI); fillStroke(c, col, 1.8);
  }
  text(c, 'POTS', 458, 330, 14, '#fff6df');
  // crates (difference: apple colour)
  crate(c, 118, 360, twin ? '#7bc47f' : '#d64541');
  crate(c, 196, 392, '#f2845c');
  // barrels (difference: one missing)
  barrel(c, 420, 386); if (!twin) barrel(c, 468, 356); else { ell(c, 468, 382, 26, 9, 'rgba(43,33,53,.25)', 0, 1.2); }
  barrel(c, 548, 392, '#8a5a35');
  // jars (difference: extra jar)
  const jar = (x, y, col) => {
    ell(c, x, y + 4, 16, 19, col); rect(c, x - 8, y - 22, 16, 12, col, 1.8);
    rect(c, x - 11, y - 28, 22, 8, '#c9973f', 1.6);
    line(c, x - 13, y + 2, x + 13, y + 2, 'rgba(255,246,223,.75)', 2.4);
  };
  jar(238, 376, '#c96f4a'); jar(286, 382, '#2a9d8f');
  if (twin) jar(262, 368, '#ef6aa5');
  // rope coil + cat silhouette on quay, identical
  [20, 14, 8].forEach((r) => { c.beginPath(); c.ellipse(352, 404, r + 8, r * 0.55, 0, 0, Math.PI * 2); c.strokeStyle = '#8a6a45'; c.lineWidth = 4; c.stroke(); });
  ell(c, 60, 408, 24, 13, '#2b2135'); circ(c, 38, 398, 12, '#2b2135', 1.6);
  poly(c, [[30, 390], [32, 378], [40, 388]], '#2b2135', 1.2); poly(c, [[42, 388], [48, 378], [50, 390]], '#2b2135', 1.2);
}
