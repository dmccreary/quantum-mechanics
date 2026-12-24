// Bohr Model of Hydrogen
// CANVAS_HEIGHT: 570
// MicroSim for Quantum Mechanics; paste into the p5.js editor to modify.
const SIM = { title: 'Bohr Model of Hydrogen', h: 460,
 q: { ask: 'Which jump releases the photon with the most energy?', options: ['n = 2 to n = 1', 'n = 3 to n = 2', 'n = 6 to n = 3'], answer: 0, why: 'Levels crowd together as n rises, so the gap down to n = 1 (10.2 eV) is the largest of the three.' },
 build() { addPlay(); addSlider('ni', 'Start level', 2, 6, 3, 1, ''); addSlider('nf', 'End level', 1, 5, 2, 1, ''); },
 draw() { const ni = v('ni'), nf = Math.min(v('nf'), ni - 1), E = n => -13.606 / n / n, dE = E(ni) - E(nf), cx = W * 0.3, cy = 190, rr = n => 14 + 3.9 * n * n;
  noFill(); for (let n = 1; n <= 6; n++) { stroke(n === ni ? 'crimson' : n === nf ? 'royalblue' : 200); circle(cx, cy, 2 * rr(n)); }
  noStroke(); fill('black'); circle(cx, cy, 9); const u = running ? (clock % 3) / 3 : 0, n = u < 0.5 ? ni : nf, r = rr(n); fill('blue'); circle(cx + r * Math.cos(clock * 4 / n), cy + r * Math.sin(clock * 4 / n), 10);
  if (u >= 0.5) { stroke('orange'); noFill(); beginShape(); const s0 = r + (u - 0.5) * 220; for (let s = s0; s < s0 + 40; s += 2) vertex(cx + s, cy + 7 * Math.sin(s / 3)); endShape(); }
  const lx = W * 0.64, ly = e => 60 - e * 18; for (let n = 1; n <= 6; n++) { stroke(100); line(lx, ly(E(n)), lx + 70, ly(E(n))); if (n <= 3) note(`n=${n}  ${E(n).toFixed(2)} eV`, lx + 76, ly(E(n)) - 7); }
  stroke('orange'); strokeWeight(2); arrow(lx + 35, ly(E(ni)), lx + 35, ly(E(nf))); strokeWeight(1);
  note(`${ni} to ${nf}: photon ${dE.toFixed(2)} eV, ${(1239.84 / dE).toFixed(1)} nm`, 14, 345); } };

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
