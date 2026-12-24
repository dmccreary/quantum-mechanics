// Two-Source Wave Interference
// CANVAS_HEIGHT: 590
// MicroSim for Quantum Mechanics; paste into the p5.js editor to modify.
const SIM = { title: 'Two-Source Wave Interference', h: 450,
 q: { ask: 'At a point where the two path lengths differ by half a wavelength, what do you see?', options: ['A bright maximum', 'A dark minimum', 'The average of the two'], answer: 1, why: 'The waves arrive half a cycle apart and cancel.' },
 build() { addPlay(); addSlider('L', 'Wavelength', 20, 60, 34, 2, 'units'); addSlider('d', 'Source separation', 20, 160, 90, 5, 'units'); addSlider('y', 'Detector position', -130, 130, 0, 2, 'units'); },
 draw() { const L = v('L'), d = v('d'), top = 36, h = 290, sx = 30, mid = top + h / 2, dx = W * 0.62;
  noStroke(); for (let x = sx; x < dx; x += 6) for (let y = top; y < top + h; y += 6) { const r1 = dist(x, y, sx, mid - d / 2), r2 = dist(x, y, sx, mid + d / 2); const a = (Math.sin(TWO_PI * (r1 / L - clock)) + Math.sin(TWO_PI * (r2 / L - clock))) / 2; fill(128 + 120 * a, 128 + 120 * a, 180 + 70 * a); rect(x, y, 6, 6); }
  fill('red'); circle(sx, mid - d / 2, 9); circle(sx, mid + d / 2, 9); stroke('orange'); line(dx, top, dx, top + h);
  const I = y => Math.cos(PI * (dist(dx, y, sx, mid - d / 2) - dist(dx, y, sx, mid + d / 2)) / L) ** 2;
  noFill(); stroke('black'); beginShape(); for (let y = top; y <= top + h; y += 2) vertex(dx + 10 + I(y) * W * 0.12, y); endShape();
  const yd = mid + v('y'), pd = Math.abs(dist(dx, yd, sx, mid - d / 2) - dist(dx, yd, sx, mid + d / 2));
  fill('orange'); noStroke(); circle(dx, yd, 12);
  note(`path difference\n${(pd / L).toFixed(2)} wavelengths\n\nintensity\n${I(yd).toFixed(2)} of maximum`, W * 0.77, 80); } };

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
