// Game orchestration: actions from input, staged screenshot scenes.
import { PANEL } from './config.js';
import { createGame, startSet, markAt, useHint, remaining } from './hunt.js';
import { buttonsFor } from './hud.js';
import * as audio from './audio.js';

export function createApp() {
  const g = createGame();
  const app = {
    g, mouse: { x: -99, y: -99 },
    click(x, y) {
      audio.ensureAudio(); audio.startPad();
      const b = buttonsFor(g).find((btn) => x >= btn.x && x <= btn.x + btn.w && y >= btn.y && y <= btn.y + btn.h);
      if (b) { app.button(b.id); return; }
      if (g.screen !== 'play' || g.paused) return;
      const panel = x >= PANEL.rightX ? 1 : 0;
      const px = panel ? PANEL.rightX : PANEL.leftX;
      if (x < px || x > px + PANEL.w || y < PANEL.y || y > PANEL.y + PANEL.h) return;
      app.mark(x - px, y - PANEL.y, panel);
    },
    mark(x, y, panel) {
      const before = remaining(g);
      const res = markAt(g, x, y, panel);
      if (res === 'found') { audio.sfxFind(g.combo); if (remaining(g) === 0) audio.sfxComplete(); }
      else if (res === 'wrong') { audio.sfxWrong(); if (g.screen === 'timeup') audio.sfxTimeUp(); }
      return res;
    },
    button(id) {
      audio.sfxClick();
      if (id.startsWith('set')) startSet(g, Number(id.slice(3)));
      else if (id === 'hint') { if (useHint(g)) audio.sfxHint(); }
      else if (id === 'pause') { if (g.screen === 'play') g.paused = !g.paused; }
      else if (id === 'restart' || id === 'retry' || id === 'replay') startSet(g, g.setIndex);
      else if (id === 'menu') { g.screen = 'title'; g.paused = false; }
      else if (id === 'next') { if (g.setIndex < 2) startSet(g, g.setIndex + 1); else g.screen = 'title'; }
    },
    key(k) {
      audio.ensureAudio();
      const cur = g.cursor;
      if (k === 'm' || k === 'M') { audio.toggleMute(); return; }
      if (g.screen === 'title') {
        if (['1', '2', '3'].includes(k)) startSet(g, Number(k) - 1);
        if (k === 'Enter' || k === ' ') startSet(g, 0);
        return;
      }
      if (g.screen === 'complete' && (k === 'Enter' || k === ' ')) { app.button('next'); return; }
      if (g.screen === 'timeup' && (k === 'Enter' || k === ' ')) { app.button('retry'); return; }
      if (k === 'p' || k === 'P' || k === 'Escape') { g.paused = !g.paused; return; }
      if (k === 'r' || k === 'R') { startSet(g, g.setIndex); return; }
      if (['1', '2', '3'].includes(k)) { startSet(g, Number(k) - 1); return; }
      if (g.paused) return;
      if (k === 'h' || k === 'H') { if (useHint(g)) audio.sfxHint(); return; }
      const step = 22;
      if (k === 'ArrowLeft') { cur.x = Math.max(8, cur.x - step); cur.visible = true; }
      else if (k === 'ArrowRight') { cur.x = Math.min(PANEL.w - 8, cur.x + step); cur.visible = true; }
      else if (k === 'ArrowUp') { cur.y = Math.max(8, cur.y - step); cur.visible = true; }
      else if (k === 'ArrowDown') { cur.y = Math.min(PANEL.h - 8, cur.y + step); cur.visible = true; }
      else if (k === 'Tab') { cur.panel = 1 - cur.panel; cur.visible = true; }
      else if (k === 'Enter' || k === ' ') { cur.visible = true; app.mark(cur.x, cur.y, cur.panel); }
    },
  };
  return app;
}

// Deterministic staged scenes for screenshots: ?shot=play|start|harbor|end&seed=1
export function stageShot(app, shot) {
  const g = app.g;
  g.shotMode = true;
  if (shot === 'start') { g.screen = 'title'; g.best = 1850; g.completed = [true, false, false]; g.stars = [3, 0, 0]; return; }
  if (shot === 'harbor') {
    startSet(g, 1); g.shotMode = true;
    [[528, 128], [300, 118], [118, 344]].forEach(([x, y], i) => { g.elapsed = i * 4; markAt(g, x, y, i % 2); });
    g.elapsed = 96; g.timeLeft = 204; g.cursor = { x: 432, y: 212, panel: 1, visible: true };
    g.message = 'The apples turned green  (+300)'; g.messageUntil = 999;
    return;
  }
  if (shot === 'observatory') {
    startSet(g, 2); g.shotMode = true;
    [[508, 92], [452, 212], [300, 252], [262, 398]].forEach(([x, y], i) => { g.elapsed = i * 6; markAt(g, x, y, i % 2); });
    g.elapsed = 132; g.timeLeft = 228; g.mistakes = 2;
    g.cursor = { x: 392, y: 344, panel: 0, visible: true };
    g.message = 'The rug diamond changed colour  (+400)'; g.messageUntil = 999;
    return;
  }
  if (shot === 'end') {
    startSet(g, 0); g.shotMode = true;
    const pts = [[118, 104], [302, 78], [502, 96], [392, 168], [452, 330], [348, 356], [206, 348], [84, 372]];
    pts.forEach(([x, y], i) => { g.elapsed = i * 9; markAt(g, x, y, i % 2); });
    g.timeLeft = 137; g.mistakes = 2; g.hintsUsed = 0;
    // recompute score/bonus deterministically for the card
    g.score = 2900; g.timeBonus = 685; g.score += g.timeBonus;
    g.stars[0] = 3; g.completed[0] = true; g.best = g.score;
    return;
  }
  // play (cover): Glasshouse mid-hunt, 4 found, 4 remaining
  startSet(g, 0); g.shotMode = true;
  [[118, 104], [502, 96], [348, 356], [84, 372]].forEach(([x, y], i) => { g.elapsed = i * 5; markAt(g, x, y, i % 2); });
  g.elapsed = 74; g.timeLeft = 166; g.mistakes = 1;
  g.cursor = { x: 452, y: 330, panel: 0, visible: true };
  g.message = 'The watering can turned orange  (+400)'; g.messageUntil = 999;
}
