// Photoelectric Effect Laboratory
// CANVAS_HEIGHT: 640
// MicroSim for Quantum Mechanics; paste into the p5.js editor to modify.
// Superscripts need ../shared-libs/rich-text.js; add it to the editor project too.
const SIM = { title: 'Photoelectric Effect Laboratory', h: 470,
 q: { ask: 'With light below the threshold frequency, you make the light 10 times brighter. What happens?', options: ['Electrons now come out', 'Still no electrons come out', 'Electrons come out after a delay'], answer: 1, why: 'Each electron absorbs one photon. A brighter beam has more photons, but none carries enough energy.' },
 build() { addPlay(); this.m = addSelect('m', ['Cesium (2.14 eV)', 'Sodium (2.36 eV)', 'Zinc (4.33 eV)']); addSlider('f', 'Light frequency', 4, 16, 7, 0.1, '× 10^{14} Hz'); addSlider('I', 'Light intensity', 1, 10, 4, 1, ''); addSlider('V', 'Stopping voltage', 0, 5, 0, 0.05, 'V'); },
 draw() { const phi = { C: 2.14, S: 2.36, Z: 4.33 }[v('m')[0]], f = v('f'), K = 4.1357e-15 * f * 1e14 - phi, V = v('V'), I = v('I');
  fill(150); noStroke(); rect(30, 60, 18, 130); rect(W * 0.55, 60, 8, 130);
  const col = f < 4.5 ? 'darkred' : f < 6 ? 'orange' : f < 7.5 ? 'deepskyblue' : 'blueviolet';
  stroke(col); strokeWeight(1 + I / 4); for (let i = 0; i < 4; i++) arrow(150 + i * 25, 40, 56 + i * 3, 80 + i * 30); strokeWeight(1); noStroke(); fill('black');
  if (K > 0) for (let i = 0; i < I * 3; i++) { const u = (clock * 0.45 * (0.5 + Math.sqrt(K)) + i / (I * 3)) % 1, reach = V > 0 ? Math.min(1, K / V) : 1; const pos = reach >= 1 ? u : reach * Math.sin(PI * u); fill('blue'); circle(50 + pos * (W * 0.55 - 52), 70 + (i * 37) % 112, 7); }
  note(K > 0 ? `K_{max} = hf - work function\n= ${K.toFixed(2)} eV` : 'Below threshold:\nno electrons', W * 0.6, 62, K > 0 ? 'black' : 'firebrick');
  note(`threshold = ${(phi / 4.1357e-15 / 1e14).toFixed(2)} × 10^{14} Hz\ncurrent: ${K > 0 && V < K ? (I * 10) + ' units' : 'zero'}`, W * 0.6, 120);
  const x = 40, y = 225, w = W - 70, h = 100; axes(x, y, w, h, 'frequency (× 10^{14} Hz)', 'K_{max} (eV)');
  stroke('crimson'); const f0 = phi / 0.41357, px = q => x + w * (q - 4) / 12, py = e => y + h - h * e / 4.6; if (f0 < 16) line(px(Math.max(4, f0)), py(Math.max(0, 0.41357 * 4 - phi)), px(16), py(0.41357 * 16 - phi)); noStroke(); fill('black'); circle(px(f), py(Math.max(0, K)), 10);
  note('slope = Planck constant h for every metal', x + 10, 342, 'crimson'); } };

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
  sliders.forEach(s => richText(s.label + ': ' + nfs(v(s.id), 1, s.el.elt.step < 1 ? (s.el.elt.step < 0.1 ? 2 : 1) : 0).trim() + ' ' + s.unit, 10, s.y + 9 - textSize() * 0.45));
}
// ---- Plot helpers ----
function arrow(x1, y1, x2, y2) { line(x1, y1, x2, y2); const a = atan2(y2 - y1, x2 - x1); line(x2, y2, x2 - 7 * cos(a - 0.4), y2 - 7 * sin(a - 0.4)); line(x2, y2, x2 - 7 * cos(a + 0.4), y2 - 7 * sin(a + 0.4)); }
function axes(x, y, w, h, xl, yl) { stroke(80); strokeWeight(1); line(x, y + h, x + w, y + h); line(x, y, x, y + h); noStroke(); fill(40); textSize(12); richText(xl, x + w - richTextWidth(xl), y + h + 4); richText(yl, x, y - 2 - textSize()); textAlign(LEFT, TOP); }
function curve2(x, y, w, h, x0, x1, ymax, f, col) { noFill(); stroke(col); strokeWeight(2); beginShape(); for (let i = 0; i <= w; i += 2) { const yy = f(x0 + (x1 - x0) * i / w); vertex(x + i, y + h - h * Math.min(yy / ymax, 1.0)); } endShape(); strokeWeight(1); noStroke(); }
function note(s, x, y, col) { noStroke(); fill(col || 'black'); textSize(13); richText(s, x, y, W - x - 8); }
