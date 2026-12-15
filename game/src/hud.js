// HUD: remaining counter, pips, timer bar, score, found log, buttons.
import { W, PAL, SETS } from './config.js';
import { rr, fillStroke, circ, text, rect } from './paint.js';
import { remaining, diffsOf, setOf } from './hunt.js';

export function buttonsFor(g) {
  if (g.screen === 'title') return SETS.map((s, i) => ({
    id: 'set' + i, x: 90 + i * 380, y: 452, w: 340, h: 150, label: s.name,
  }));
  if (g.screen === 'play') return [
    { id: 'hint', x: 880, y: 596, w: 118, h: 46, label: `HINT ×${g.hintsLeft}` },
    { id: 'pause', x: 1010, y: 596, w: 118, h: 46, label: g.paused ? 'RESUME' : 'PAUSE' },
    { id: 'restart', x: 880, y: 652, w: 118, h: 42, label: 'RESTART' },
    { id: 'menu', x: 1010, y: 652, w: 118, h: 42, label: 'MENU' },
  ];
  if (g.screen === 'complete') return [
    { id: 'next', x: 470, y: 548, w: 340, h: 56, label: g.setIndex < 2 ? 'NEXT SET →' : 'BACK TO MENU' },
    { id: 'replay', x: 470, y: 616, w: 164, h: 44, label: 'REPLAY' },
    { id: 'menu', x: 646, y: 616, w: 164, h: 44, label: 'MENU' },
  ];
  if (g.screen === 'timeup') return [
    { id: 'retry', x: 470, y: 520, w: 340, h: 56, label: 'TRY AGAIN' },
    { id: 'menu', x: 555, y: 590, w: 170, h: 44, label: 'MENU' },
  ];
  return [];
}
export function drawButton(c, b, hot) {
  rr(c, b.x, b.y, b.w, b.h, 12); fillStroke(c, hot ? PAL.gold : PAL.brass, 3);
  rr(c, b.x + 4, b.y + 4, b.w - 8, b.h - 8, 9);
  c.strokeStyle = 'rgba(255,246,223,.55)'; c.lineWidth = 1.6; c.stroke();
  text(c, b.label, b.x + b.w / 2, b.y + b.h / 2 + 1, b.h > 50 ? 24 : 19, PAL.ink);
}
export const fmtTime = (s) => `${Math.floor(Math.max(0, s) / 60)}:${String(Math.floor(Math.max(0, s) % 60)).padStart(2, '0')}`;

export function drawHud(c, g, mouse) {
  // top bar
  rect(c, 0, 0, W, 96, PAL.deep, 0);
  rect(c, 0, 92, W, 4, PAL.brass, 0);
  text(c, 'THE TWIN CONSERVATORIES', 24, 26, 19, PAL.gold, 'left');
  text(c, `${setOf(g).name} · ${setOf(g).sub}`, 24, 56, 17, PAL.cream, 'left', 600);
  text(c, 'click either picture · arrows + Enter · H hint · P pause · R restart', 24, 80, 13, 'rgba(255,246,223,.65)', 'left', 600);
  // REMAINING — the counter the whole game is about
  const rem = remaining(g);
  rr(c, 470, 8, 340, 80, 14); fillStroke(c, rem <= 3 && g.screen === 'play' ? '#5c2b2b' : PAL.deep2, 3);
  text(c, 'REMAINING', 640, 28, 17, PAL.gold);
  text(c, String(rem), 640, 64, 44, rem === 0 ? '#7bc47f' : PAL.cream);
  // found pips
  const total = diffsOf(g).length;
  for (let i = 0; i < total; i++) {
    const x = 640 - (total - 1) * 13 + i * 26;
    circ(c, x, 96, 8, i < g.found.size ? PAL.green : '#33475c', 2);
    if (i < g.found.size) text(c, '✓', x, 97, 11, '#ffffff');
  }
  // timer
  const frac = Math.max(0, g.timeLeft / (g.timeTotal || 1));
  const low = g.timeLeft <= 30 && g.screen === 'play';
  text(c, 'TIME', 852, 24, 15, PAL.gold, 'left');
  text(c, fmtTime(g.timeLeft), 852, 56, 38, low ? '#ff7a6b' : PAL.cream, 'left');
  rr(c, 852, 76, 190, 12, 6); fillStroke(c, 'rgba(255,246,223,.18)', 1.6);
  if (frac > 0) { rr(c, 854, 78, 186 * frac, 8, 4); c.fillStyle = low ? PAL.red : PAL.teal; c.fill(); }
  // score + combo
  text(c, 'SCORE', 1072, 24, 15, PAL.gold, 'left');
  text(c, String(g.score), 1072, 54, 34, PAL.cream, 'left');
  if (g.combo >= 2) text(c, `COMBO ×${g.combo} 🔥`, 1072, 80, 16, '#ffb03a', 'left');
  else text(c, `best ${g.best}`, 1072, 80, 14, 'rgba(255,246,223,.6)', 'left', 600);
  // bottom bar: found log + message + buttons
  rect(c, 0, 556, W, 164, PAL.deep, 0);
  rect(c, 0, 556, W, 4, PAL.brass, 0);
  text(c, `FOUND LOG  ${g.found.size}/${total}`, 24, 580, 16, PAL.gold, 'left');
  if (!g.log.length) text(c, 'Nothing found yet — compare the two pictures closely…', 24, 612, 16, 'rgba(255,246,223,.6)', 'left', 600);
  g.log.slice(0, 3).forEach((entry, i) => {
    circ(c, 36, 608 + i * 30, 9, PAL.green, 1.6); text(c, '✓', 36, 609 + i * 30, 11, '#fff');
    text(c, entry, 56, 608 + i * 30, 17, PAL.cream, 'left', 600);
  });
  if (g.message && (g.shotMode || g.elapsed < g.messageUntil))
    text(c, g.message, 452, 580, 16, '#ffe97a', 'left', 700);
  text(c, `mistakes ${g.mistakes} · hints used ${g.hintsUsed}`, 452, 700, 14, 'rgba(255,246,223,.55)', 'left', 600);
  buttonsFor(g).forEach((b) => drawButton(c, b,
    mouse && mouse.x >= b.x && mouse.x <= b.x + b.w && mouse.y >= b.y && mouse.y <= b.y + b.h));
}
