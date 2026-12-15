// Rendering: framed twin panels, markers, title / complete / time-up screens.
import { W, H, PANEL, PAL, SETS } from './config.js';
import { rr, fillStroke, circ, text, rect, grad, line } from './paint.js';
import { drawGlasshouse } from './scenes-glasshouse.js';
import { drawHarbor } from './scenes-harbor.js';
import { drawObservatory } from './scenes-observatory.js';
import { drawHud, buttonsFor, drawButton, fmtTime } from './hud.js';
import { remaining, setOf } from './hunt.js';

const PAINTERS = { glasshouse: drawGlasshouse, harbor: drawHarbor, observatory: drawObservatory };
export const painterFor = (id) => PAINTERS[id];

function panel(c, g, px, twin, label, t) {
  // brass frame
  rr(c, px - 6, PANEL.y - 6, PANEL.w + 12, PANEL.h + 12, 14); fillStroke(c, PAL.brassDark, 3);
  rr(c, px - 2, PANEL.y - 2, PANEL.w + 4, PANEL.h + 4, 11); fillStroke(c, PAL.brass, 2);
  c.save(); rr(c, px, PANEL.y, PANEL.w, PANEL.h, 8); c.clip();
  c.translate(px, PANEL.y);
  PAINTERS[setOf(g).id](c, twin);
  // hint quadrant glow on both panels
  if (g.hintPulse && t - g.hintPulse.born < 3.2) {
    const qx = g.hintPulse.x < 300 ? 0 : 300, qy = g.hintPulse.y < 219 ? 0 : 219;
    const pulse = 0.16 + 0.13 * Math.sin(t * 7);
    c.fillStyle = `rgba(255,217,94,${pulse})`; c.fillRect(qx, qy, 300, 219);
    c.strokeStyle = 'rgba(255,217,94,.9)'; c.lineWidth = 4; c.strokeRect(qx + 3, qy + 3, 294, 213);
  }
  // found markers on BOTH panels: double ring + check, pop-in
  for (const m of g.markers) {
    const age = Math.min(1, (t - m.born) * 3.2);
    const pop = 1 + Math.sin(age * Math.PI) * 0.45;
    const r = 32 * pop;
    c.beginPath(); c.arc(m.x, m.y, r, 0, Math.PI * 2); c.fillStyle = 'rgba(63,157,99,.16)'; c.fill();
    c.beginPath(); c.arc(m.x, m.y, r, 0, Math.PI * 2); c.strokeStyle = '#ffffff'; c.lineWidth = 9; c.stroke();
    c.beginPath(); c.arc(m.x, m.y, r, 0, Math.PI * 2); c.strokeStyle = '#2f7d4f'; c.lineWidth = 5; c.stroke();
    c.beginPath(); c.arc(m.x, m.y, r - 8, 0, Math.PI * 2); c.strokeStyle = 'rgba(255,217,94,.95)'; c.lineWidth = 2.6; c.stroke();
    circ(c, m.x + r * 0.72, m.y - r * 0.72, 13, PAL.green, 2.4);
    text(c, '✓', m.x + r * 0.72, m.y - r * 0.72 + 1, 15, '#ffffff');
  }
  // wrong-click X flash (only the clicked panel)
  const wf = g.wrongFlash;
  if (wf && wf.panel === (twin ? 1 : 0) && t - wf.born < 0.8) {
    const a = 1 - (t - wf.born) / 0.8;
    c.strokeStyle = `rgba(214,69,65,${a})`; c.lineWidth = 7; c.lineCap = 'round';
    c.beginPath(); c.moveTo(wf.x - 18, wf.y - 18); c.lineTo(wf.x + 18, wf.y + 18);
    c.moveTo(wf.x + 18, wf.y - 18); c.lineTo(wf.x - 18, wf.y + 18); c.stroke();
  }
  // keyboard crosshair (bright on active panel, mirrored faint on the other)
  if (g.cursor.visible && g.screen === 'play') {
    const active = g.cursor.panel === (twin ? 1 : 0);
    const { x, y } = g.cursor;
    c.strokeStyle = active ? '#ffffff' : 'rgba(255,255,255,.45)'; c.lineWidth = active ? 3.4 : 2;
    c.beginPath(); c.arc(x, y, 20, 0, Math.PI * 2); c.stroke();
    c.strokeStyle = active ? PAL.red : 'rgba(214,69,65,.5)';
    [[-30, 0, -12, 0], [12, 0, 30, 0], [0, -30, 0, -12], [0, 12, 0, 30]].forEach(([a, b, d, e]) => {
      c.beginPath(); c.moveTo(x + a, y + b); c.lineTo(x + d, y + e); c.stroke();
    });
  }
  c.restore();
  // brass nameplate
  const pw = 150;
  rr(c, px + PANEL.w / 2 - pw / 2, PANEL.y - 17, pw, 32, 9); fillStroke(c, PAL.brass, 2.6);
  text(c, label, px + PANEL.w / 2, PANEL.y - 1, 17, PAL.ink);
  // floating +points on the clicked panel
  const lg = g.lastGain;
  if (lg && lg.panel === (twin ? 1 : 0) && t - lg.born < 1.3) {
    const rise = (t - lg.born) * 42;
    text(c, `+${lg.amount}`, px + lg.x, PANEL.y + lg.y - 44 - rise, 30, '#ffe97a');
  }
}

function drawPlay(c, g, t, mouse) {
  grad(c, 0, 0, W, H, [[0, '#22364a'], [1, '#16222f']]);
  const shake = g.wrongFlash && t - g.wrongFlash.born < 0.3 ? Math.sin(t * 90) * 4 : 0;
  c.save(); c.translate(shake, 0);
  panel(c, g, PANEL.leftX, false, 'ORIGINAL', t);
  panel(c, g, PANEL.rightX, true, 'TWIN', t);
  c.restore();
  text(c, '≠', W / 2, PANEL.y + PANEL.h / 2, 34, PAL.gold);
  drawHud(c, g, mouse);
  if (g.paused) {
    c.fillStyle = 'rgba(20,26,38,.72)'; c.fillRect(0, 0, W, H);
    rr(c, 440, 250, 400, 210, 20); fillStroke(c, PAL.paper, 4);
    text(c, 'PAUSED', 640, 312, 46, PAL.ink);
    text(c, 'The paintings wait patiently.', 640, 358, 19, '#5a4a6a', 'center', 600);
    text(c, 'Press P or PAUSE to resume', 640, 402, 18, PAL.brassDark);
  }
}

function drawTitle(c, g, t, mouse) {
  grad(c, 0, 0, W, H, [[0, '#1d2b3a'], [0.6, '#274156'], [1, '#3d3a5c']]);
  text(c, 'THE TWIN CONSERVATORIES', 640, 52, 52, PAL.gold);
  text(c, 'A spot-the-difference hunt in three paired paintings', 640, 94, 21, PAL.cream, 'center', 600);
  // live preview pair
  [[170, false, 'ORIGINAL'], [680, true, 'TWIN']].forEach(([px, twin, label]) => {
    rr(c, px - 5, 121, 440, 322, 12); fillStroke(c, PAL.brass, 3);
    c.save(); rr(c, px, 126, 430, 312, 8); c.clip(); c.translate(px, 126); c.scale(430 / 600, 312 / 438);
    PAINTERS.glasshouse(c, twin); c.restore();
    rr(c, px + 140, 112, 150, 30, 9); fillStroke(c, PAL.brass, 2.4);
    text(c, label, px + 215, 128, 16, PAL.ink);
  });
  text(c, '≠', 640, 282, 36, PAL.gold);
  // set cards
  buttonsFor(g).forEach((b, i) => {
    const s = SETS[i];
    const hot = mouse && mouse.x >= b.x && mouse.x <= b.x + b.w && mouse.y >= b.y && mouse.y <= b.y + b.h;
    rr(c, b.x, b.y, b.w, b.h, 16); fillStroke(c, hot ? '#fff0c4' : PAL.paper, 3.4);
    text(c, s.sub, b.x + b.w / 2, b.y + 28, 15, PAL.brassDark);
    text(c, s.name, b.x + b.w / 2, b.y + 58, 27, PAL.ink);
    text(c, `${s.diffs} differences · ${fmtTime(s.time)}`, b.x + b.w / 2, b.y + 90, 19, '#a34a4a');
    text(c, s.blurb, b.x + b.w / 2, b.y + 116, 15, '#5a4a6a', 'center', 600);
    if (g.completed[i]) text(c, '★'.repeat(g.stars[i]) + '☆'.repeat(3 - g.stars[i]) + '  restored!', b.x + b.w / 2, b.y + 138, 16, PAL.green);
  });
  text(c, 'How to play: click a difference in EITHER picture (or arrows + Enter). Wrong clicks cost 5s. H = hint (3 per set). P pause · R restart · 1/2/3 pick set · M mute',
    640, 638, 17, PAL.cream, 'center', 600);
  text(c, g.best ? `Best set score so far: ${g.best}` : 'Find them all before the clock runs out — quick finds build your combo!',
    640, 672, 16, 'rgba(255,246,223,.7)', 'center', 600);
}

function overlayCard(c, g, t, mouse, title, titleCol) {
  drawPlay(c, g, t, null);
  c.fillStyle = 'rgba(20,26,38,.66)'; c.fillRect(0, 0, W, H);
  rr(c, 390, 108, 500, 560, 22); fillStroke(c, PAL.paper, 4);
  text(c, title, 640, 158, 42, titleCol);
}
function drawComplete(c, g, t, mouse) {
  overlayCard(c, g, t, mouse, 'SET RESTORED!', '#2f7d4f');
  text(c, setOf(g).name, 640, 198, 22, '#5a4a6a', 'center', 600);
  const stars = g.stars[g.setIndex];
  for (let i = 0; i < 3; i++)
    text(c, i < stars ? '★' : '☆', 580 + i * 60, 248, 54, i < stars ? PAL.gold : '#c9bfa8');
  const rows = [
    ['Differences found', `${g.found.size} / ${setOf(g).diffs}`],
    ['Time remaining', fmtTime(g.timeLeft)],
    ['Time bonus', `+${g.timeBonus || 0}`],
    ['Mistakes', String(g.mistakes)],
    ['Hints used', String(g.hintsUsed)],
    ['SCORE', String(g.score)],
  ];
  rows.forEach(([k, v], i) => {
    const y = 302 + i * 38;
    text(c, k, 470, y, 19, '#5a4a6a', 'left', 600);
    text(c, v, 810, y, i === rows.length - 1 ? 30 : 21, PAL.ink, 'right');
    if (i < rows.length - 1) line(c, 470, y + 18, 810, y + 18, 'rgba(90,74,106,.25)', 1.6);
  });
  buttonsFor(g).forEach((b) => drawButton(c, b,
    mouse && mouse.x >= b.x && mouse.x <= b.x + b.w && mouse.y >= b.y && mouse.y <= b.y + b.h));
}
function drawTimeUp(c, g, t, mouse) {
  overlayCard(c, g, t, mouse, "TIME'S UP", PAL.red);
  text(c, `${remaining(g)} difference${remaining(g) === 1 ? '' : 's'} still hiding in ${setOf(g).name}`, 640, 220, 21, '#5a4a6a', 'center', 600);
  text(c, `Found ${g.found.size} of ${setOf(g).diffs} · Score ${g.score}`, 640, 268, 24, PAL.ink);
  g.log.slice(0, 5).forEach((entry, i) => text(c, '✓  ' + entry, 640, 322 + i * 32, 18, '#2f7d4f', 'center', 600));
  if (!g.log.length) text(c, 'No finds this time — start with the big shapes!', 640, 330, 18, '#5a4a6a', 'center', 600);
  buttonsFor(g).forEach((b) => drawButton(c, b,
    mouse && mouse.x >= b.x && mouse.x <= b.x + b.w && mouse.y >= b.y && mouse.y <= b.y + b.h));
}

export function draw(c, g, t, mouse) {
  if (g.screen === 'title') drawTitle(c, g, t, mouse);
  else if (g.screen === 'complete') drawComplete(c, g, t, mouse);
  else if (g.screen === 'timeup') drawTimeUp(c, g, t, mouse);
  else drawPlay(c, g, t, mouse);
}
