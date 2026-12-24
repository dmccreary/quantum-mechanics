// Interaction-Free Measurement: The Bomb Tester
// CANVAS_HEIGHT: 560
// MicroSim for Quantum Mechanics; paste into the p5.js editor to modify.
const SIM = { title: 'Interaction-Free Measurement: The Bomb Tester', h: 480,
 q: { ask: 'Which single result proves a bomb is live without setting it off?', options: ['D1 clicks', 'D2 clicks', 'Nothing clicks'], answer: 1, why: 'D2 never clicks with a dud. It can click only because a live bomb blocks one path.' },
 build() { addSelect('b', ['Live bomb', 'Dud']); addButton('Test once', () => this.send(1)); addButton('Test 400 bombs', () => this.send(400)); },
 reset() { this.n = [0, 0, 0]; this.last = -1; },
 send(k) { const P = v('b') === 'Dud' ? [1, 0, 0] : [0.25, 0.25, 0.5]; for (let i = 0; i < k; i++) { const r = Math.random(), j = r < P[0] ? 0 : r < P[0] + P[1] ? 1 : 2; this.n[j]++; this.last = j; } },
 draw() { if (this.key !== v('b')) { this.reset(); this.key = v('b'); }
  const a = 50, b = Math.min(W - 200, 330), t = 70, u = 180; stroke('crimson'); strokeWeight(2); line(10, u, a, u); line(a, u, a, t); line(a, t, b, t); line(b, t, b, u); line(a, u, b, u); line(b, u, b + 50, u); line(b, u, b, u + 45); strokeWeight(5); stroke('steelblue'); line(a - 12, u + 12, a + 12, u - 12); line(b - 12, u + 12, b + 12, u - 12); stroke(90); line(a - 12, t + 12, a + 12, t - 12); line(b - 12, t + 12, b + 12, t - 12); strokeWeight(1);
  noStroke(); fill(v('b') === 'Dud' ? 'gray' : 'black'); circle((a + b) / 2, t, 26); note(v('b'), (a + b) / 2 - 24, t - 32);
  fill('black'); rect(b + 50, u - 10, 20, 20); rect(b - 10, u + 45, 20, 20); note('D1', b + 74, u - 7); note('D2', b + 16, u + 48);
  const N = this.n[0] + this.n[1] + this.n[2], names = ['D1 (tells nothing)', 'D2 (live, not exploded)', 'exploded'];
  names.forEach((s, i) => { const y = 270 + i * 24; note(s, 14, y); fill(['gray', 'seagreen', 'firebrick'][i]); rect(190, y + 2, (W - 260) * (N ? this.n[i] / N : 0), 14); note(String(this.n[i]), 198 + (W - 260) * (N ? this.n[i] / N : 0), y); });
  note(`last result: ${this.last < 0 ? 'none yet' : names[this.last]}`, 14, 346, 'darkblue'); } };

// ---- Shared frame: responsive canvas, p5 controls, paused start, predict-and-check ----
let W = 700, controls = [], sliders = [], running = false, clock = 0, answerSel, feedback = '';
const BAND = 92;                       // height of the prediction band
function updateCanvasSize() { W = Math.max(300, Math.floor(document.querySelector('main').offsetWidth || 700)); }
function v(id) { const c = sliders.find(s => s.id === id) || controls.find(s => s.id === id); return c.el.checked ? c.el.checked() : (c.isSelect ? c.el.value() : Number(c.el.value())); }
function addSlider(id, label, min, max, val, step, unit) { sliders.push({ id, label, unit: unit || '', el: createSlider(min, max, val, step), init: val }); }
function addButton(label, fn) { const b = createButton(label); b.mousePressed(fn); controls.push({ el: b, w: label.length * 7.5 + 24 }); return b; }
function addPlay() { const b = addButton('Start', () => { running = !running; b.html(running ? 'Pause' : 'Start'); }); b.isPlay = true; controls[controls.length - 1].play = b; }
function addCheck(id, label) { const c = createCheckbox(label, false); controls.push({ id, el: c, w: label.length * 7.5 + 34 }); }
function addSelect(id, opts) { const s = createSelect(); opts.forEach(o => s.option(o)); controls.push({ id, el: s, isSelect: true, w: Math.max(...opts.map(o => o.length)) * 7.5 + 34 }); return s; }
function resetAll() { running = false; clock = 0; feedback = ''; answerSel.selected(answerSel.elt.options[0].value); sliders.forEach(s => s.el.value(s.init)); controls.forEach(c => { if (c.play) c.play.html('Start'); if (c.el.checked) c.el.checked(false); }); if (SIM.reset) SIM.reset(); }
let rowsOfControls = 1;
function place() {
  let x = 10, y = SIM.h + 8; rowsOfControls = 1;
  controls.forEach(c => { if (x + c.w > W - 10 && x > 10) { x = 10; y += 30; rowsOfControls++; } c.el.position(x, y); x += c.w + 8; });
  y += 34; const lw = W < 500 ? Math.round(W * 0.58) : 250;
  sliders.forEach(s => { s.el.position(lw, y); s.el.size(W - lw - 14); s.y = y; y += 30; });
}
function totalHeight() { return SIM.h + 8 + rowsOfControls * 30 + 4 + sliders.length * 30 + 8; }
function setup() {
  updateCanvasSize();
  const cnv = createCanvas(W, 100); cnv.parent(document.querySelector('main'));
  answerSel = createSelect(); answerSel.option('Choose your prediction...'); SIM.q.options.forEach(o => answerSel.option(o));
  answerSel.changed(() => { const a = answerSel.value(); if (a === answerSel.elt.options[0].value) { feedback = ''; return; } feedback = (a === SIM.q.options[SIM.q.answer] ? 'Correct. ' + SIM.q.why : 'Not yet. Explore the simulation, then try again.'); });
  answerSel.parent(document.querySelector('main'));
  addButton('Reset', resetAll);
  SIM.build();
  controls.forEach(c => c.el.parent(document.querySelector('main')));
  sliders.forEach(s => s.el.parent(document.querySelector('main')));
  place(); resizeCanvas(W, totalHeight()); place();
  if (SIM.reset) SIM.reset();
  describe(SIM.title + '. ' + SIM.q.ask);
}
function windowResized() { updateCanvasSize(); place(); resizeCanvas(W, totalHeight()); place(); }
function draw() {
  if (running) clock += Math.min(deltaTime, 50) / 1000;
  noStroke(); fill('aliceblue'); rect(0, 0, W, SIM.h); fill('white'); rect(0, SIM.h, W, height - SIM.h);
  stroke('silver'); noFill(); rect(0, 0, W - 1, height - 1); noStroke();
  fill('black'); textAlign(CENTER, TOP); textStyle(BOLD); textSize(W < 500 ? 14 : 18); text(SIM.title, W / 2, 8); textStyle(NORMAL);
  textAlign(LEFT, TOP); textSize(13);
  push(); SIM.draw(); pop();
  const top = SIM.h - BAND; noStroke(); fill(255, 248, 225); rect(6, top, W - 12, BAND - 4, 6);
  fill('black'); textAlign(LEFT, TOP); textSize(W < 500 ? 11 : 13); textWrap(WORD);
  textStyle(BOLD); text('Predict: ' + SIM.q.ask, 14, top + 6, W - 28); textStyle(NORMAL);
  answerSel.position(14, top + 38); answerSel.size(Math.min(W - 28, 460));
  fill(feedback.startsWith('Correct') ? 'darkgreen' : 'firebrick'); textSize(W < 500 ? 10 : 12); text(feedback, 14, top + 62, W - 28);
  fill('black'); textSize(W < 500 ? 11 : 13); textAlign(LEFT, CENTER);
  sliders.forEach(s => text(s.label + ': ' + nfs(v(s.id), 1, s.el.elt.step < 1 ? (s.el.elt.step < 0.1 ? 2 : 1) : 0).trim() + ' ' + s.unit, 10, s.y + 9));
}
// ---- Plot helpers ----
function arrow(x1, y1, x2, y2) { line(x1, y1, x2, y2); const a = atan2(y2 - y1, x2 - x1); line(x2, y2, x2 - 7 * cos(a - 0.4), y2 - 7 * sin(a - 0.4)); line(x2, y2, x2 - 7 * cos(a + 0.4), y2 - 7 * sin(a + 0.4)); }
function axes(x, y, w, h, xl, yl) { stroke(80); strokeWeight(1); line(x, y + h, x + w, y + h); line(x, y, x, y + h); noStroke(); fill(40); textSize(12); textAlign(RIGHT, TOP); text(xl, x + w, y + h + 4); textAlign(LEFT, BOTTOM); text(yl, x, y - 2); textAlign(LEFT, TOP); }
function curve2(x, y, w, h, x0, x1, ymax, f, col) { noFill(); stroke(col); strokeWeight(2); beginShape(); for (let i = 0; i <= w; i += 2) { const yy = f(x0 + (x1 - x0) * i / w); vertex(x + i, y + h - h * Math.min(yy / ymax, 1.0)); } endShape(); strokeWeight(1); noStroke(); }
function note(s, x, y, col) { noStroke(); fill(col || 'black'); textAlign(LEFT, TOP); textSize(13); text(s, x, y, W - x - 8); }
