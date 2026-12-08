// @name Example: percent, hypotenuse and a Sunset theme
// Add it in Calc 84: Options → Plugins → Add from link, and paste
// https://github.com/tdyliu/Calc84/blob/main/plugins/example.js

// a function you can type or pick from Math → Plugins
calc.fn('pct', (part, whole) => part / whole * 100, 'pct(part, whole): percent');
calc.fn('hyp', (a, b) => Math.hypot(a, b), 'hyp(a, b): hypotenuse');

// a menu item that inserts text…
calc.menu('½', '1/2', 'one half');
// …or runs code
calc.menu('Random die', () => calc.insert(String(1 + Math.floor(Math.random() * 6))), 'types 1–6');

// a theme: any tokens you leave out come from the Paper theme
calc.theme('sunset', 'Sunset', {
  paper: '#fff4e8', grid: '#fde3c8', grid2: '#f6c99c', ink: '#3b1f10', graphite: '#7a5440', sheet: '#fffaf4',
  padbg: '#3b1f10', key: '#5a3220', keyink: '#fff4e8', edge: '#2a150b', op: '#e0703a', opink: '#fff', sci: '#f6c99c',
  hl: '#e0703a', hlink: '#fff', hlband: 'rgba(224,112,58,.3)',
});
