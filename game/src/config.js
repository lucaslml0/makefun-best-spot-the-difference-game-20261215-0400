// The Twin Conservatories — layout, palette and tuning shared by every module.
export const W = 1280, H = 720;
export const PANEL = { y: 106, w: 600, h: 438, leftX: 20, rightX: 660 };
export const SETS = [
  { id: 'glasshouse', name: 'Glasshouse Dawn', sub: 'SET 1 · EASY', diffs: 8, time: 240,
    blurb: 'Lanterns, a cat and dawn light under glass.' },
  { id: 'harbor', name: 'Harbor Market', sub: 'SET 2 · MEDIUM', diffs: 10, time: 300,
    blurb: 'Stalls, sailboats and gulls at the quay.' },
  { id: 'observatory', name: 'Observatory Library', sub: 'SET 3 · HARD', diffs: 12, time: 360,
    blurb: 'Books, brass and a very watchful owl.' },
];
export const PAL = {
  ink: '#2b2135', paper: '#f7ecd2', brass: '#c9973f', brassDark: '#8a5f22',
  deep: '#1d2b3a', deep2: '#274156', cream: '#fff6df', red: '#d64541',
  green: '#3f9d63', teal: '#2a9d8f', gold: '#f2c14e',
};
export const FONT = '"Trebuchet MS", "Segoe UI", system-ui, sans-serif';
export const SCORE = { base: 100, comboWindow: 12, wrongSeconds: 5, hintCost: 150, hintSeconds: 10 };
export const HINTS_PER_SET = 3;
export const MARKER_R = 32; // found-ring radius in panel space, same on both panels
