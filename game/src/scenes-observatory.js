// Scene 3 — Observatory Library. One painter, twin flag toggles the 12 differences.
import { circ, ell, poly, line, rect, grad, leaf, hatch, text, rr, fillStroke } from './paint.js';
import { mulberry } from './rng.js';

function bookshelf(c, x, y, w, rows, twin, goldAt) {
  rect(c, x, y, w, rows * 52 + 14, '#4a3226');
  const cols = ['#a34a4a', '#2a6ea8', '#2f7d4f', '#c9973f', '#7a4a8a', '#c96f4a', '#2a9d8f', '#8a5a35'];
  const rnd = mulberry(x * 3 + y);
  for (let r = 0; r < rows; r++) {
    let bx = x + 8; const by = y + 10 + r * 52;
    while (bx < x + w - 18) {
      const bw = 11 + rnd() * 9, bh = 34 + rnd() * 8;
      const isGold = goldAt && r === goldAt[0] && Math.abs(bx - goldAt[1]) < 14;
      rect(c, bx, by + 42 - bh, bw, bh, isGold && twin ? '#f2c14e' : cols[Math.floor(rnd() * cols.length)], 1.4);
      line(c, bx + 2, by + 42 - bh + 7, bx + bw - 2, by + 42 - bh + 7, 'rgba(255,246,223,.7)', 1.6);
      bx += bw + 2.5;
    }
    rect(c, x + 4, by + 42, w - 8, 7, '#6b4630', 1.4);
  }
}
function candle(c, x, y, lit) {
  rect(c, x - 7, y, 14, 34, '#f7ecd2', 1.8);
  ell(c, x, y + 36, 16, 5, '#c9973f', 0, 1.6);
  line(c, x, y, x, y - 7, '#2b2135', 2);
  if (lit) {
    const g = c.createRadialGradient(x, y - 16, 2, x, y - 16, 34);
    g.addColorStop(0, 'rgba(255,201,71,.8)'); g.addColorStop(1, 'rgba(255,201,71,0)');
    c.fillStyle = g; c.beginPath(); c.arc(x, y - 16, 34, 0, Math.PI * 2); c.fill();
    ell(c, x, y - 16, 6, 11, '#ffb03a', 0, 1.4); ell(c, x, y - 12, 3, 6, '#fff3b0', 0, 1);
  } else {
    c.beginPath(); c.moveTo(x, y - 8); c.quadraticCurveTo(x + 8, y - 20, x + 2, y - 30);
    c.strokeStyle = 'rgba(200,200,210,.8)'; c.lineWidth = 2.4; c.stroke();
  }
}

export function drawObservatory(c, twin) {
  grad(c, 0, 0, 600, 438, [[0, '#2c3550'], [0.6, '#3d3a5c'], [1, '#54406b']]);
  const rnd = mulberry(5);
  for (let i = 0; i < 40; i++) circ(c, rnd() * 600, rnd() * 200, 1.4 + rnd() * 1.6, 'rgba(255,246,223,.75)', 0.6);
  // arched window with moon (difference: phase) + star (difference: extra)
  rr(c, 452, 26, 116, 150, 52); fillStroke(c, '#16203c', 4);
  c.save(); rr(c, 452, 26, 116, 150, 52); c.clip();
  const r2 = mulberry(9);
  for (let i = 0; i < 26; i++) circ(c, 456 + r2() * 108, 30 + r2() * 140, 1.6, '#fff6df', 0.6);
  circ(c, 508, 92, 30, '#f7ecd2', 2.4);
  if (twin) { circ(c, 526, 82, 26, '#16203c', 0.8); }
  else { circ(c, 496, 82, 6, 'rgba(180,160,120,.6)', 1); circ(c, 518, 104, 8, 'rgba(180,160,120,.6)', 1); }
  if (twin) {
    poly(c, [[472, 36], [477, 49], [491, 49], [480, 57], [484, 71], [472, 63], [461, 71], [465, 57], [454, 49], [468, 49]], '#ffe97a', 1.6);
  }
  poly(c, [[452, 176], [500, 128], [540, 158], [568, 140], [568, 176]], '#24304f', 1.6);
  c.restore();
  line(c, 510, 26, 510, 176, '#8a5f22', 4); line(c, 452, 104, 568, 104, '#8a5f22', 4);
  // star chart (difference: extra constellation line)
  rect(c, 58, 56, 120, 118, '#f7ecd2', 3); rect(c, 66, 64, 104, 102, '#efe0bd', 1.4);
  const pts = [[84, 140], [104, 108], [128, 124], [146, 88], [162, 110]];
  pts.forEach(([x, y]) => circ(c, x, y, 4, '#c9973f', 1.2));
  for (let i = 0; i < pts.length - 1; i++) line(c, pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], '#7a6a9a', 1.8);
  if (twin) line(c, 84, 140, 162, 110, '#d64541', 2.4);
  circ(c, 118, 116, 40, 'rgba(0,0,0,0)', 0.8);
  c.beginPath(); c.arc(118, 116, 40, 0, Math.PI * 2); c.strokeStyle = 'rgba(122,106,154,.55)'; c.lineWidth = 1.6; c.stroke();
  text(c, 'CHART', 118, 70, 12, '#7a6a9a');
  // fern (difference: extra frond)
  const fronds = twin ? 8 : 7;
  for (let i = 0; i < fronds; i++) leaf(c, 210, 206, 46, -Math.PI / 2 + (i - (fronds - 1) / 2) * 0.42, i % 2 ? '#2f7d4f' : '#43a35f');
  poly(c, [[188, 204], [232, 204], [224, 238], [196, 238]], '#a34a4a');
  rect(c, 184, 196, 52, 11, '#c96f4a');
  // bookshelves (difference: one gold spine, lower-left shelf)
  bookshelf(c, 16, 238, 150, 3, twin, [1, 62]);
  bookshelf(c, 238, 40, 128, 2, false, null);
  // candles (difference: one flame out)
  candle(c, 176, 268, !twin); candle(c, 214, 282, true);
  rect(c, 156, 306, 84, 9, '#6b4630'); rect(c, 164, 315, 8, 30, '#4a3226'); rect(c, 224, 315, 8, 30, '#4a3226');
  // telescope (difference: tube colour)
  const tube = twin ? '#b03a3a' : '#c9973f';
  c.save(); c.translate(300, 252); c.rotate(-0.62);
  rect(c, -14, -96, 28, 118, tube, 3); rect(c, -18, -104, 36, 16, '#8a5f22', 2.4);
  rect(c, -10, 20, 20, 26, '#5d3a22', 2.2); circ(c, 0, -96, 9, '#a8dcf0', 1.8);
  [-60, -20, 8].forEach((y) => rect(c, -16, y, 32, 7, '#8a5f22', 1.4));
  c.restore();
  line(c, 300, 268, 258, 356, '#5d3a22', 7); line(c, 300, 268, 344, 356, '#5d3a22', 7); line(c, 300, 268, 300, 360, '#4a3226', 6);
  circ(c, 300, 268, 11, '#8a5f22', 2.4);
  // owl on perch (difference: eyes closed)
  line(c, 404, 252, 500, 252, '#6b4630', 7);
  ell(c, 452, 216, 27, 34, '#8a6a9a'); ell(c, 452, 228, 17, 22, '#e8dcf5', 0, 1.6);
  poly(c, [[430, 192], [436, 172], [446, 188]], '#8a6a9a'); poly(c, [[474, 192], [468, 172], [458, 188]], '#8a6a9a');
  if (twin) { line(c, 434, 206, 446, 206, '#2b2135', 3.4); line(c, 458, 206, 470, 206, '#2b2135', 3.4); }
  else { circ(c, 440, 206, 8, '#ffffff', 1.8); circ(c, 464, 206, 8, '#ffffff', 1.8); circ(c, 440, 206, 3.6, '#2b2135', 1); circ(c, 464, 206, 3.6, '#2b2135', 1); }
  poly(c, [[446, 216], [458, 216], [452, 226]], '#f2a03d', 1.4);
  ell(c, 424, 220, 9, 22, '#6b4a8a', 0.25, 1.6); ell(c, 480, 220, 9, 22, '#6b4a8a', -0.25, 1.6);
  // ladder (difference: missing rung)
  line(c, 522, 196, 512, 392, '#8a5a35', 6); line(c, 562, 196, 556, 392, '#8a5a35', 6);
  for (let i = 0; i < 6; i++) {
    if (twin && i === 2) continue;
    const y = 222 + i * 32;
    line(c, 520 - i * 1.6, y, 561 - i, y, '#a06a3c', 5);
  }
  // floor + rug (difference: diamond colour)
  grad(c, 0, 360, 600, 78, [[0, '#4a3226'], [1, '#33231a']]);
  line(c, 0, 360, 600, 360, '#2b2135', 3);
  ell(c, 262, 404, 168, 30, '#6b3a5c'); ell(c, 262, 404, 140, 22, '#7a4a8a', 0, 1.6);
  poly(c, [[262, 386], [292, 404], [262, 422], [232, 404]], twin ? '#2a9d8f' : '#f2c14e', 2);
  [-110, -70, 70, 110].forEach((dx) => poly(c, [[262 + dx, 394], [276 + dx, 404], [262 + dx, 414], [248 + dx, 404]], '#c9973f', 1.4));
  // globe (difference: continent colour)
  circ(c, 392, 330, 34, '#3a9ad9', 3);
  ell(c, 378, 318, 16, 11, twin ? '#ef6aa5' : '#43a35f', -0.4, 1.6);
  ell(c, 406, 344, 13, 9, '#43a35f', 0.4, 1.6); ell(c, 398, 312, 9, 6, '#7bc47f', 0.2, 1.4);
  c.beginPath(); c.arc(392, 330, 40, Math.PI * 0.15, Math.PI * 0.95); c.strokeStyle = '#c9973f'; c.lineWidth = 4; c.stroke();
  poly(c, [[376, 376], [408, 376], [400, 362], [384, 362]], '#6b4630');
  // hourglass (difference: sand drained)
  rect(c, 486, 300, 52, 9, '#8a5f22'); rect(c, 486, 374, 52, 9, '#8a5f22');
  poly(c, [[492, 309], [532, 309], [512, 342]], 'rgba(200,230,245,.55)', 2);
  poly(c, [[492, 374], [532, 374], [512, 342]], 'rgba(200,230,245,.55)', 2);
  if (twin) { poly(c, [[496, 374], [528, 374], [512, 352]], '#f2c14e', 1.4); }
  else {
    poly(c, [[498, 316], [526, 316], [512, 340]], '#f2c14e', 1.4);
    poly(c, [[502, 374], [522, 374], [512, 362]], '#f2c14e', 1.4);
    line(c, 512, 340, 512, 362, '#f2c14e', 2.4);
  }
  // stacked books + teacup, identical
  rect(c, 96, 384, 62, 15, '#a34a4a', 1.8); rect(c, 104, 369, 50, 15, '#2a6ea8', 1.8); rect(c, 112, 355, 38, 14, '#2f7d4f', 1.8);
  hatch(c, 16, 404, 150, 34, 'rgba(255,246,223,.08)', 11);
  text(c, '· est. 1893 ·', 300, 428, 12, 'rgba(255,246,223,.55)');
}
