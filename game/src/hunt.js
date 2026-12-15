// Hunt rules: marking, combo, penalties, hints, win/lose. Pure state, no drawing.
import { SETS, SCORE, HINTS_PER_SET } from './config.js';
import { diffsFor } from './differences.js';

export function createGame() {
  return {
    screen: 'title', // title | play | complete | timeup
    setIndex: 0, found: new Set(), foundOrder: [], log: [],
    timeLeft: 0, timeTotal: 0, score: 0, totalScore: 0, best: 0,
    combo: 0, lastFindAt: -99, elapsed: 0, mistakes: 0, hintsLeft: HINTS_PER_SET,
    hintsUsed: 0, paused: false, cursor: { x: 300, y: 219, panel: 0, visible: false },
    markers: [], // {id,x,y,born}
    wrongFlash: null, hintPulse: null, message: '', messageUntil: 0,
    completed: [false, false, false], stars: [0, 0, 0], shotMode: false,
    lastGain: null,
  };
}
export const setOf = (g) => SETS[g.setIndex];
export const diffsOf = (g) => diffsFor(setOf(g).id);
export const remaining = (g) => diffsOf(g).length - g.found.size;

export function startSet(g, index) {
  g.setIndex = index; g.screen = 'play'; g.paused = false;
  g.found = new Set(); g.foundOrder = []; g.log = []; g.markers = [];
  g.timeTotal = SETS[index].time; g.timeLeft = g.timeTotal;
  g.score = 0; g.combo = 0; g.lastFindAt = -99; g.elapsed = 0;
  g.mistakes = 0; g.hintsLeft = HINTS_PER_SET; g.hintsUsed = 0;
  g.wrongFlash = null; g.hintPulse = null; g.lastGain = null;
  g.cursor = { x: 300, y: 219, panel: 0, visible: false };
  say(g, `Find ${SETS[index].diffs} differences — click either picture!`);
}
export function say(g, msg) { g.message = msg; g.messageUntil = g.elapsed + 4; }

// Mark a point in panel space. Returns 'found' | 'wrong' | 'already' | 'ignored'.
export function markAt(g, x, y, panel) {
  if (g.screen !== 'play' || g.paused) return 'ignored';
  const hit = diffsOf(g).find((d) => Math.hypot(d.x - x, d.y - y) <= d.r);
  if (hit && g.found.has(hit.id)) { say(g, `Already found: ${hit.label.toLowerCase()}.`); return 'already'; }
  if (!hit) {
    g.mistakes++; g.combo = 0;
    g.timeLeft = Math.max(0, g.timeLeft - SCORE.wrongSeconds);
    g.wrongFlash = { x, y, panel, born: g.elapsed };
    say(g, `Not there — minus ${SCORE.wrongSeconds} seconds.`);
    if (g.timeLeft <= 0) finishTimeUp(g);
    return 'wrong';
  }
  g.found.add(hit.id); g.foundOrder.push(hit.id);
  g.markers.push({ id: hit.id, x: hit.x, y: hit.y, born: g.elapsed });
  g.combo = g.elapsed - g.lastFindAt <= SCORE.comboWindow ? g.combo + 1 : 1;
  g.lastFindAt = g.elapsed;
  const gain = SCORE.base * g.combo;
  g.score += gain;
  g.lastGain = { x: hit.x, y: hit.y, panel, amount: gain, born: g.elapsed };
  g.log.unshift(hit.label);
  say(g, remaining(g) ? `${hit.label}  (+${gain})` : 'That was the last one!');
  if (remaining(g) === 0) finishComplete(g);
  return 'found';
}
export function useHint(g, rand = Math.random) {
  if (g.screen !== 'play' || g.paused || g.hintsLeft <= 0) return null;
  const open = diffsOf(g).filter((d) => !g.found.has(d.id));
  if (!open.length) return null;
  const pick = open[Math.floor(rand() * open.length) % open.length];
  g.hintsLeft--; g.hintsUsed++;
  g.score = Math.max(0, g.score - SCORE.hintCost);
  g.timeLeft = Math.max(1, g.timeLeft - SCORE.hintSeconds);
  g.combo = 0;
  g.hintPulse = { x: pick.x, y: pick.y, born: g.elapsed };
  say(g, `Hint: look in the glowing quarter. (-${SCORE.hintCost} pts, -${SCORE.hintSeconds}s)`);
  return pick;
}
export function starsFor(g) {
  const frac = g.timeLeft / g.timeTotal;
  if (g.mistakes <= 2 && g.hintsUsed === 0 && frac > 0.35) return 3;
  if (g.mistakes <= 6 && frac > 0.12) return 2;
  return 1;
}
export function finishComplete(g) {
  g.screen = 'complete';
  const bonus = Math.round(g.timeLeft) * 5;
  g.score += bonus; g.timeBonus = bonus;
  g.completed[g.setIndex] = true;
  g.stars[g.setIndex] = Math.max(g.stars[g.setIndex], starsFor(g));
  g.totalScore = Math.max(g.totalScore, g.score);
  g.best = Math.max(g.best, g.score);
}
export function finishTimeUp(g) { g.screen = 'timeup'; g.timeLeft = 0; }
export function tick(g, dt) {
  if (g.screen !== 'play' || g.paused || g.shotMode) return null;
  g.elapsed += dt;
  const before = Math.ceil(g.timeLeft);
  g.timeLeft -= dt;
  if (g.timeLeft <= 0) { finishTimeUp(g); return 'timeup'; }
  if (Math.ceil(g.timeLeft) !== before && g.timeLeft <= 10) return 'tick';
  return null;
}
