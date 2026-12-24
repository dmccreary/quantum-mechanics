// Choosing a Model Potential
// CANVAS_HEIGHT: 521
// MicroSim for Quantum Mechanics. In the p5.js editor, also add ../shared-libs/rich-text.js.

// Each model: V(x) for -1 <= x <= 1 drawn on a scale of -1 to 1, and its formula
const MODELS = [
  { name: 'Free', f: () => 0, formula: 'V = 0 everywhere' },
  { name: 'Infinite well', f: x => Math.abs(x) < 0.6 ? -0.7 : 9, formula: 'V = 0 for 0 < x < L, and V = ∞ outside' },
  { name: 'Harmonic', f: x => -0.8 + 2.2 * x * x, formula: 'V = ½mω^{2}x^{2}' },
  { name: 'Step or barrier', f: x => x < -0.15 ? -0.5 : x < 0.35 ? 0.6 : -0.5, step: x => x < 0 ? -0.5 : 0.6, formula: 'V is constant in each region: one jump (step, dashed) or two (barrier, solid)' },
  { name: 'Coulomb', f: x => -0.13 / Math.max(0.01, Math.abs(x)) + 0.35, formula: 'V = −Ze^{2}/(4πε_{0}r)' }
];
const NONE = 'Choose a model';
let placed = {};              // situation number -> model name chosen by the learner
let homeOf = {};              // situation number -> correct model name

const situation = (id, text0, bin, why) => {
  homeOf[id] = bin;
  return {
    id, ask: `Situation: ${text0}. Which model keeps what matters?`, answer: bin, why, ok: 'Correct.', bad: 'Not quite.', set: { bin: NONE },
    check() { const b = v('bin'); if (b === NONE) return { invalid: 'Click one of the five potentials, or use the menu, then press Check.' }; placed[id] = b; return { ok: b === bin }; },
    solve() { if (tries === 0) setv('bin', bin); }     // after a miss the learner moves the item
  };
};

const SIM = {
  title: 'Choosing a Model Potential', drawH: 340, mastery: 7,
  alt: 'Five sketched potentials: free, infinite well, harmonic, step or barrier, and Coulomb.',
  explore: 'Select each potential to compare its formula with its shape. What does each model leave out of the real situation?',
  items: [
    situation(1, 'an electron in an evacuated field-free tube, far from any surface', 'Free', 'No force acts.'),
    situation(2, 'two atoms in a molecule vibrating by a small amount about their bond length', 'Harmonic', 'Any smooth minimum is nearly parabolic.'),
    situation(3, 'an electron bound to a single proton', 'Coulomb', 'Central electrostatic attraction.'),
    situation(4, 'an electron meeting a thin insulating oxide between two metals', 'Step or barrier', 'A region of higher potential energy of finite width.'),
    situation(5, 'an ion held near the center of an electromagnetic trap', 'Harmonic', 'The restoring force grows linearly with displacement.'),
    situation(6, 'the lowest states of an electron held in a tiny region by very high walls', 'Infinite well', 'Strong confinement with negligible leakage.'),
    situation(7, 'an electron crossing the boundary between two materials where its potential energy jumps once', 'Step or barrier', 'One abrupt change in V.'),
    situation(8, 'an electron bound to a helium ion that has one electron', 'Coulomb', 'Same form with twice the nuclear charge.')
  ],
  build() { addSelect('bin', 'Selected model:', [NONE, ...MODELS.map(m => m.name)]); },
  reset() {                   // new order each time
    placed = {}; const a = SIM.items;
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  },
  changed() { moveMissed(); },
  draw() {
    MODELS.forEach((m, i) => drawCard(m, cardBox(i)));
    const m = MODELS.find(k => k.name === v('bin')), half = W * 0.46;
    push(); stroke('silver'); fill('white'); rect(12, 218, half - 8, 112, 6); rect(half + 12, 218, W - half - 24, 112, 6); pop();
    if (exploring || finished()) note('Numbered chips show where each situation was placed. Green is correct, red is not.', 22, 228, 'dimgray', 12, half - 28);
    else { note(`Situation ${cur().id}`, 20, 224, 'dimgray', 12); push(); translate(12 + (half - 8) / 2, 282); scale(Math.min(1, half / 290)); drawSituation(cur().id); pop(); }
    note(m ? `${m.name}` : 'Click a potential to see its formula.', half + 22, 226, m ? 'black' : 'dimgray', W < 500 ? 13 : 15, W - half - 42);
    if (m) note(m.formula, half + 22, 250, 'navy', W < 500 ? 13 : 16, W - half - 42);
    if (answered && !wasRight && !exploring && !finished()) note(placed[cur().id] === homeOf[cur().id] ? 'Moved. The score does not change.' : `Now click ${homeOf[cur().id]} to move the item there.`, half + 22, 306, 'firebrick', 12, W - half - 42);
  }
};
function cardBox(i) { const w = (W - 24) / 5; return { x: 12 + i * w + 3, y: 40, w: w - 6, h: 168 }; }
function drawCard(m, c) {
  const sel = v('bin') === m.name, X = t => c.x + c.w / 2 + t * (c.w / 2 - 6), Y = t => c.y + 80 - t * 42;
  push(); fill(sel ? 'lightyellow' : 'white'); stroke(sel ? 'darkorange' : 'silver'); strokeWeight(sel ? 3 : 1); rect(c.x, c.y, c.w, c.h, 6);
  stroke('gainsboro'); strokeWeight(1); line(X(-1), Y(-0.95), X(-1), Y(1)); line(X(-1), Y(-0.95), X(1), Y(-0.95));
  drawingContext.beginPath(); drawingContext.rect(c.x + 2, c.y + 34, c.w - 4, 90); drawingContext.clip();
  const curve = (f, col, dash) => { noFill(); stroke(col); strokeWeight(3); drawingContext.setLineDash(dash || []); beginShape(); for (let t = -1; t <= 1.0001; t += 0.01) vertex(X(t), Math.max(c.y + 20, Math.min(c.y + 140, Y(f(t))))); endShape(); drawingContext.setLineDash([]); };
  if (m.step) curve(m.step, 'orange', [5, 5]);
  curve(m.f, 'steelblue'); pop();
  noteCenter(m.name, c.x + c.w / 2, c.y + 7, 'black', W < 500 ? 10 : 13);
  note(m.name === 'Coulomb' ? 'V(r)' : 'V(x)', c.x + 5, c.y + 23, 'dimgray', 10);
  // Chips for the situations placed here
  const here = SIM.items.filter(it => placed[it.id] === m.name), per = Math.floor((c.w - 6) / 20);
  here.forEach((it, k) => { const x = c.x + 13 + (k % per) * 20, y = c.y + 135 + Math.floor(k / per) * 19; push(); noStroke(); fill(homeOf[it.id] === m.name ? 'seagreen' : 'firebrick'); circle(x, y, 18); pop(); noteCenter(String(it.id), x, y - 6, 'white', 12); });
}
// Small cartoons of the situations (not to scale)
function drawSituation(id) {
  const ball = (x, y, d, col, t) => { push(); noStroke(); fill(col); circle(x, y, d); pop(); if (t) noteCenter(t, x, y - 7, 'white', 13); };
  const slab = (x, w, col, t, tc) => { push(); noStroke(); fill(col); rect(x, -30, w, 60); pop(); noteCenter(t, x + w / 2, 14, tc || 'black', 11); };
  push(); noFill(); stroke('gray'); strokeWeight(2);
  if (id === 1) { rect(-120, -22, 240, 44, 20); ball(-50, 0, 14, 'royalblue', '−'); arrow(-38, 0, 30, 0, 'royalblue'); note('vacuum', 50, -8, 'dimgray', 11); }
  if (id === 2) { strokeWeight(5); line(-40, 0, 40, 0); ball(-45, 0, 38, 'indianred'); ball(45, 0, 38, 'indianred'); arrow(-68, 28, -88, 28, 'black'); arrow(-68, 28, -48, 28, 'black'); arrow(68, 28, 88, 28, 'black'); arrow(68, 28, 48, 28, 'black'); }
  if (id === 3 || id === 8) { drawingContext.setLineDash([4, 4]); circle(0, 0, id === 3 ? 84 : 60); drawingContext.setLineDash([]); ball(0, 0, 24, 'indianred', id === 3 ? '+' : '2+'); const r = id === 3 ? 42 : 30; ball(r * 0.8, -r * 0.6, 14, 'royalblue', '−'); note(id === 3 ? 'proton' : 'helium nucleus', 48, 8, 'dimgray', 11); }
  if (id === 4) { slab(-110, 95, 'lightsteelblue', 'metal'); slab(-15, 26, 'khaki', 'oxide'); slab(11, 99, 'lightsteelblue', 'metal'); ball(-80, -10, 14, 'royalblue', '−'); arrow(-70, -10, -22, -10, 'royalblue'); }
  if (id === 5) { fill('silver'); rect(-90, -34, 180, 9, 3); rect(-90, 25, 180, 9, 3); rect(-120, -14, 14, 28, 3); rect(106, -14, 14, 28, 3); ball(0, 0, 18, 'indianred', '+'); note('ion', 14, -8, 'dimgray', 11); }
  if (id === 6) { noStroke(); fill('dimgray'); rect(-50, -40, 22, 74); rect(28, -40, 22, 74); rect(-50, 26, 100, 8); ball(0, 6, 14, 'royalblue', '−'); note('high walls', 56, -8, 'dimgray', 11); }
  if (id === 7) { slab(-110, 110, 'lightsteelblue', 'material 1'); slab(0, 110, 'thistle', 'material 2'); ball(-60, -10, 14, 'royalblue', '−'); arrow(-50, -10, 30, -10, 'royalblue'); }
  pop();
}
function moveMissed() {       // after a scored miss, selecting the correct model moves the chip
  if (answered && !wasRight && !exploring && !finished() && v('bin') !== NONE) placed[cur().id] = v('bin');
}
function mousePressed() {
  MODELS.forEach((m, i) => { const c = cardBox(i); if (mouseX > c.x && mouseX < c.x + c.w && mouseY > c.y && mouseY < c.y + c.h) { setv('bin', m.name); moveMissed(); } });
}

// ==== Shared frame ====  (identical in every sim: do not edit below this line)
// Layout, top to bottom: title and drawing | question panel | buttons | sliders
let W = 700, running = false, clock = 0, controls = [], sliders = [];
let item = 0, tries = 0, answered = false, wasRight = false, exploring = false, score = 0;
let feedback = '', feedbackColor = 'black', fieldEls = [], checkBtn, nextBtn, exploreBtn, playBtn;
let panelH = 120, controlsTop = 0, awake = 30;
const PAD = 12;

// ---- State the sim can read ----
const cur = () => SIM.items[Math.min(item, SIM.items.length - 1)];   // current question
const finished = () => item >= SIM.items.length;
const revealed = () => answered || exploring || finished();          // may results be shown?
function wake(frames) { awake = Math.max(awake, frames || 30); }     // keep drawing while paused
function find(id) { return sliders.find(s => s.id === id) || controls.find(c => c.id === id); }
function v(id) { const c = find(id); return c.kind === 'check' ? c.el.checked() : c.kind === 'select' ? c.el.value() : Number(c.el.value()); }
function setv(id, val) { const c = find(id); if (c.kind === 'check') c.el.checked(val); else if (c.kind === 'select') c.el.selected(String(val)); else c.el.value(val); wake(); }

// ---- Controls: call these from SIM.build() ----
function addSlider(id, label, min, max, val, step, unit, fmt) { const el = createSlider(min, max, val, step); el.attribute('aria-label', plain(label)); el.input(() => { wake(); if (SIM.changed) SIM.changed(id); }); sliders.push({ id, kind: 'slider', label, unit: unit || '', el, init: val, step, fmt }); return el; }
function addButton(label, fn) { const el = createButton(label); el.mouseClicked(() => { wake(); fn(); }); controls.push({ kind: 'button', el, w: label.length * 7.5 + 26 }); return el; }
function addCheck(id, label, val) { const el = createCheckbox(label, !!val); el.changed(() => { wake(); if (SIM.changed) SIM.changed(id); }); controls.push({ id, kind: 'check', el, init: !!val, w: label.length * 7.2 + 34 }); return el; }
function addSelect(id, label, opts, val) { const el = createSelect(); opts.forEach(o => el.option(o)); el.selected(val || opts[0]); el.attribute('aria-label', plain(label)); el.changed(() => { wake(); if (SIM.changed) SIM.changed(id); }); controls.push({ id, kind: 'select', label, el, init: val || opts[0], w: Math.max(...opts.map(o => o.length)) * 7.2 + 36 }); return el; }
function addPlay() { playBtn = addButton('Start', () => setRunning(!running)); return playBtn; }
function setRunning(on) { running = on; if (playBtn) playBtn.html(on ? 'Pause' : 'Start'); wake(); }
function plain(s) { return String(s).replace(/[\^_]\{([^{}]*)\}/g, '$1'); }

// ---- Questions ----
const maxTries = () => cur().attempts || SIM.attempts || 1;
const num = x => typeof x === 'function' ? x() : x;
function parseNumber(s) {
  s = s.trim().replace(/[−–]/g, '-').replace(/,/g, '').replace(/\s*[x×*]\s*10\^?/i, 'e');
  const f = s.match(/^(-?[\d.]+)\s*\/\s*([\d.]+)$/);
  return s === '' ? NaN : f ? Number(f[1]) / Number(f[2]) : Number(s);
}
function answerText(it) { return it.answer || (it.fields || []).map(f => plainLabel(f) + (f.show || (num(f.ans) + (f.unit ? ' ' + f.unit : '')))).join(', '); }
function plainLabel(f) { return f.label && !/^(your )?answer\b/i.test(f.label) ? f.label.replace(/[:=]\s*$/, '').trim() + (f.options ? ': ' : ' = ') : ''; }
function startItem() {
  tries = 0; answered = false; wasRight = false; feedback = ''; clock = 0; setRunning(false);
  fieldEls.forEach(f => f.el.remove()); fieldEls = [];
  if (!finished()) {
    if (cur().set) Object.entries(cur().set).forEach(([id, val]) => setv(id, val));
    (cur().fields || []).forEach(f => {
      let el;
      if (f.options) { el = createSelect(); el.option('Choose...'); f.options.forEach(o => el.option(o)); }
      else { el = createInput('', 'text'); el.attribute('inputmode', 'decimal'); el.elt.addEventListener('keydown', e => { if (e.key === 'Enter' && !answered) checkAnswer(); }); }
      el.parent(document.querySelector('main')); el.attribute('aria-label', plain(f.label || cur().ask));
      fieldEls.push({ f, el, mark: '' });
    });
    if (SIM.onItem) SIM.onItem(item);
  }
  layout();
}
function checkAnswer() {
  const it = cur(); let ok, msg = '';
  if (it.check) { const r = it.check(); if (r.invalid) { say(r.invalid, 'darkorange'); return; } ok = r.ok; msg = r.msg || ''; }
  else {
    const vals = fieldEls.map(({ f, el }) => f.options ? (el.value() === 'Choose...' ? NaN : el.value()) : parseNumber(el.value()));
    if (vals.some(x => typeof x === 'number' && isNaN(x))) { say(it.fields.some(f => !f.options) ? 'Fill in every answer with a number or a choice first.' : 'Choose an answer first.', 'chocolate'); return; }
    const right = fieldEls.map(({ f }, i) => f.options ? vals[i] === num(f.ans) : Math.abs(vals[i] - num(f.ans)) <= (f.rel ? Math.abs(num(f.ans)) * f.rel : (f.tol || 0)) + 1e-9);
    right.forEach((r, i) => { fieldEls[i].mark = r ? ' ✓' : ' ✗'; });
    ok = right.every(r => r);
    if (!ok && it.fieldBad) { const i = right.indexOf(false); msg = it.fieldBad[i] || ''; }
    if (SIM.scoreBy === 'field' && (ok || tries + 1 >= maxTries())) score += right.filter(r => r).length;
  }
  tries++; const last = tries >= maxTries();
  if (ok) {
    if (SIM.scoreBy !== 'field' && !(SIM.scoreFirst && tries > 1)) score++;
    say(rightText(it), 'darkgreen');
  } else if (last) { say(wrongText(it, msg), 'firebrick'); if (it.solve) it.solve(); }
  else say((msg || it.bad || SIM.bad || 'Not yet.') + ' Try again.', 'firebrick');
  if (ok || last) { answered = true; wasRight = ok; if (SIM.onReveal) SIM.onReveal(item, ok); }
  layout();
}
const rightText = it => (it.ok || SIM.ok || 'Correct.') + (it.why ? ' ' + it.why : '');
const wrongText = (it, msg) => ((msg || it.bad || SIM.bad || 'Not quite.') + (answerText(it) ? ' Answer: ' + answerText(it) + '.' : '') + (it.why ? ' ' + it.why : ''));
function say(s, col) { feedback = s; feedbackColor = col; wake(); }
function total() { return SIM.scoreBy === 'field' ? SIM.items.reduce((n, it) => n + it.fields.length, 0) : SIM.items.length; }
function resetAll() {
  exploring = false; item = 0; score = 0;
  sliders.forEach(s => s.el.value(s.init));
  controls.forEach(c => { if (c.kind === 'check') c.el.checked(c.init); if (c.kind === 'select') c.el.selected(c.init); });
  if (SIM.reset) SIM.reset();
  startItem();
}

// ---- Layout: measures the text, so nothing is clipped at any width ----
function updateCanvasSize() { W = Math.max(300, Math.floor(document.querySelector('main').offsetWidth || 700)); }
const small = () => W < 500;
const askSize = () => small() ? 13 : 15;
const fbSize = () => small() ? 12 : 14;
function linesOf(s, size, w) { push(); textSize(size); const n = String(s).split('\n').reduce((k, p) => k + richLines(p, size, w).length, 0); pop(); return n; }
function flowFields(it, place) {   // flows labels, answer boxes and buttons; returns the number of rows
  const avail = W - 2 * PAD - 12; let x = 0, row = 0;
  push(); textSize(askSize());
  const boxes = (it ? it.fields || [] : []).map((f, i) => {
    const lw = f.label ? richTextWidth(f.label + ' ✓ ') + 6 : 0;
    const cw = f.options ? Math.min(Math.max(9, ...f.options.map(o => o.length)) * 7.2 + 36, avail - Math.min(lw, avail * 0.5)) : (f.w || 80);
    return { lw, cw, i };
  });
  const btns = [[checkBtn, 66], [nextBtn, 116]].filter(([b]) => b.shown).map(([b, w]) => ({ lw: 0, cw: w, b }));
  if (!place) btns.splice(0, 9, { lw: 0, cw: 116 });
  boxes.concat(btns).forEach(b => {
    if (x > 0 && x + b.lw + b.cw > avail) { x = 0; row++; }
    if (place) place(b, PAD + 8 + x, row);
    x += b.lw + b.cw + 14;
  });
  pop(); return row + 1;
}
function measurePanel() {
  const w = W - 2 * PAD - 16;
  let ask = 1, rows = 1, fb = 1;
  SIM.items.forEach(it => {
    ask = Math.max(ask, linesOf(it.ask, askSize(), w)); rows = Math.max(rows, flowFields(it));
    const retry = (it.bad || SIM.bad || '') + ' Try again.';
    [rightText(it), wrongText(it), retry, ...(it.fieldBad || []).flatMap(m => [m + ' Try again.', wrongText(it, m)])].forEach(t => { fb = Math.max(fb, linesOf(t, fbSize(), w)); });
  });
  fb = Math.max(fb, SIM.feedbackLines || 1, linesOf(SIM.explore || '', askSize(), w) - ask - rows);
  return { ask: ask * askSize() * 1.25, rows, fb: fb * fbSize() * 1.25 };
}
let panel = { ask: 20, rows: 1, fb: 20 };
function layout() {
  const done = finished();
  show(checkBtn, !answered && !exploring && !done); show(nextBtn, (answered || done) && !exploring);
  nextBtn.html(done ? 'Start over' : item === SIM.items.length - 1 ? 'See my score' : 'Next question');
  exploreBtn.html(exploring ? 'Back to questions' : 'Explore freely'); exploreBtn.elt.disabled = done;
  fieldEls.forEach(f => { show(f.el, !exploring); f.el.elt.disabled = answered; });
  panel = measurePanel(); panelH = 34 + panel.ask + panel.rows * 32 + panel.fb + 10;
  const rowY = SIM.drawH + 30 + panel.ask + 4;
  if (!exploring) flowFields(done ? null : cur(), (b, x, row) => {
    const el = b.b || fieldEls[b.i].el, y = rowY + row * 32;
    el.position(x + b.lw, y); if (!b.b) { el.size(b.cw - 8); fieldEls[b.i].x = x; fieldEls[b.i].y = y; }
  });
  controlsTop = SIM.drawH + panelH; let x = PAD, y = controlsTop + 10;
  push(); textSize(13);
  controls.forEach(c => { const lw = c.kind === 'select' && c.label ? richTextWidth(c.label) + 8 : 0; if (x > PAD && x + lw + c.w > W - PAD) { x = PAD; y += 32; } c.x = x; c.y = y; c.el.position(x + lw, y); x += lw + c.w + 10; });
  pop();
  y += 34; const cols = W >= 600 && sliders.length > 1 ? 2 : 1, cw = (W - 2 * PAD) / cols, lw = cols === 2 ? Math.round(cw * 0.56) : Math.min(300, Math.round(cw * 0.55));
  sliders.forEach((s, i) => { s.x = PAD + (i % cols) * cw; s.y = y + Math.floor(i / cols) * 30; s.el.position(s.x + lw, s.y); s.el.size(cw - lw - 14); });
  const h = y + Math.ceil(sliders.length / cols) * 30 + 6;
  const locked = !revealed() && (cur().lock !== undefined ? cur().lock : SIM.lock);
  sliders.concat(controls).forEach(c => { if (c.el === exploreBtn || c.free) return; const e = c.kind === 'check' ? c.el.elt.querySelector('input') : c.el.elt; e.disabled = !!locked && !(SIM.free || []).includes(c.id); });
  if (Math.abs(height - h) > 0.5 || Math.abs(width - W) > 0.5) resizeCanvas(W, Math.round(h));
  wake();
}
function show(el, on) { el.shown = on; el.style('display', on ? 'inline-block' : 'none'); }

// ---- p5.js entry points ----
function setup() {
  updateCanvasSize();
  const canvas = createCanvas(W, 100); canvas.parent(document.querySelector('main'));
  checkBtn = createButton('Check'); checkBtn.mouseClicked(checkAnswer);
  nextBtn = createButton('Next question'); nextBtn.mouseClicked(() => { if (finished()) resetAll(); else { item++; startItem(); } });
  if (SIM.build) SIM.build();
  addButton('Reset', resetAll); controls[controls.length - 1].free = true;
  exploreBtn = addButton('Explore freely', () => { exploring = !exploring; if (exploring) { setRunning(false); if (SIM.onExplore) SIM.onExplore(); layout(); } else if (!answered) { startItem(); } else layout(); });
  controls[controls.length - 1].w = 142;
  [checkBtn, nextBtn, ...controls.map(c => c.el), ...sliders.map(s => s.el)].forEach(el => el.parent(document.querySelector('main')));
  if (SIM.reset) SIM.reset();
  startItem();
  describe(plain(SIM.title + '. ' + (SIM.alt || '') + ' First question: ' + SIM.items[0].ask));
  ['pointermove', 'pointerdown', 'pointerup', 'input', 'change', 'click', 'keyup'].forEach(e => document.addEventListener(e, () => wake(12)));
  canvas.elt.addEventListener('contextrestored', () => { resizeCanvas(width, height); ['black', 'white'].forEach(c => { stroke(c); fill(c); }); wake(); });   // the browser dropped the drawing: redo it
}
function windowResized() { updateCanvasSize(); layout(); }
function draw() {
  if (!running && awake <= 0) return;             // nothing has changed: save the battery
  awake--; if (running) clock += Math.min(deltaTime, 50) / 1000;
  noStroke(); fill('aliceblue'); rect(0, 0, W, SIM.drawH); fill('white'); rect(0, SIM.drawH, W, height - SIM.drawH);
  push(); fill('black'); textAlign(LEFT, TOP); textSize(13); SIM.draw(); pop();
  push(); noStroke(); fill('black'); textAlign(CENTER, TOP); textStyle(BOLD); textSize(small() ? 15 : 19); text(SIM.title, W / 2, 8); pop();
  drawPanel(); drawLabels();
  noFill(); stroke('silver'); strokeWeight(1); rect(0, 0, W - 1, height - 1); noStroke();
}
function drawPanel() {
  const top = SIM.drawH + 4, x = PAD + 8, w = W - 2 * PAD - 16;
  push(); noStroke(); fill('cornsilk'); rect(PAD - 4, top, W - 2 * PAD + 8, panelH - 6, 6);
  fill('saddlebrown'); textStyle(BOLD); textSize(13); textAlign(LEFT, TOP);
  text(exploring ? 'Explore freely' : finished() ? 'Finished' : `Question ${item + 1} of ${SIM.items.length}`, x, top + 6);
  textAlign(RIGHT, TOP); text(`Score: ${score} of ${total()}`, W - x, top + 6); textStyle(NORMAL); textAlign(LEFT, TOP);
  fill('black'); textSize(askSize());
  if (exploring) richText(SIM.explore || 'Change any control and watch the result.', x, top + 26, w);
  else if (finished()) richText(`You scored ${score} of ${total()}. ` + (score >= SIM.mastery ? 'That is mastery.' : `Mastery is ${SIM.mastery} of ${total()}.`) + ' All controls are now unlocked for exploration.', x, top + 26, w);
  else {
    richText(cur().ask, x, top + 26, w);
    fieldEls.forEach(f => { fill(f.mark === ' ✓' ? 'darkgreen' : f.mark === ' ✗' ? 'firebrick' : 'black'); if (f.f.label) richText(f.f.label + (f.mark), f.x, f.y + 3); });
    fill(feedbackColor); textSize(fbSize()); richText(feedback, x, SIM.drawH + 34 + panel.ask + panel.rows * 32, w);
  }
  pop();
}
function drawLabels() {
  push(); noStroke(); fill('black'); textSize(small() ? 12 : 13); textAlign(LEFT, TOP);
  controls.forEach(c => { if (c.kind === 'select' && c.label) richText(c.label, c.x, c.y + 3); });
  sliders.forEach(s => { const val = v(s.id), d = [0, 1, 2, 3].find(k => Math.abs(s.step - Number(s.step.toFixed(k))) < 1e-9) ?? 3; richText(s.label + ': ' + (s.fmt ? s.fmt(val) : val.toFixed(d).replace('-', '−')) + (s.unit ? ' ' + s.unit : ''), s.x, s.y + 3); });
  pop();
}

// ---- Drawing helpers ----
function note(s, x, y, col, size, maxW) { push(); noStroke(); fill(col || 'black'); textSize(size || 13); richText(s, x, y, maxW || W - x - 8); pop(); }
function noteCenter(s, x, y, col, size) { push(); textSize(size || 13); const w = richTextWidth(s); pop(); note(s, x - w / 2, y, col, size, 9999); }
function arrow(x1, y1, x2, y2, col, wt) { const L = Math.hypot(x2 - x1, y2 - y1); if (L < 0.5) return; push(); stroke(col || 'black'); strokeWeight(wt || 2); const a = Math.atan2(y2 - y1, x2 - x1), h = Math.min(10, L * 0.45); line(x1, y1, x2 - h * 0.6 * Math.cos(a), y2 - h * 0.6 * Math.sin(a)); noStroke(); fill(col || 'black'); triangle(x2, y2, x2 - h * Math.cos(a - 0.42), y2 - h * Math.sin(a - 0.42), x2 - h * Math.cos(a + 0.42), y2 - h * Math.sin(a + 0.42)); pop(); }
function dashed(x1, y1, x2, y2, col, wt) { push(); stroke(col || 'gray'); strokeWeight(wt || 1); drawingContext.setLineDash([5, 4]); line(x1, y1, x2, y2); drawingContext.setLineDash([]); pop(); }
function niceTicks(a, b, n) { const raw = (b - a) / (n || 5), p = 10 ** Math.floor(Math.log10(raw)), s = [1, 2, 5, 10].map(k => k * p).find(k => k >= raw * 0.999), out = []; for (let t = Math.ceil(a / s - 1e-9) * s; t <= b + s * 1e-6; t += s) out.push(Math.abs(t) < s * 1e-6 ? 0 : t); out.step = s; return out; }
// Plot area. o: { x, y, w, h, x0, x1, y0, y1, xl, yl, xticks, yticks, xfmt, yfmt }. x, y, w, h is the inner box.
// Leave about 45 px on the left and 38 px below it for the labels. xticks/yticks: an array, a count, or 0 for none.
function plot(o) {
  const X = t => o.x + o.w * (t - o.x0) / (o.x1 - o.x0), Y = t => o.y + o.h * (o.y1 - t) / (o.y1 - o.y0);
  push(); fill('white'); stroke('gray'); strokeWeight(1); rect(o.x, o.y, o.w, o.h); textSize(11);
  const withStep = k => { const out = k.slice(); out.step = 10 ** -([0, 1, 2, 3].find(d => k.every(t => Math.abs(t - Number(t.toFixed(d))) < 1e-9)) ?? 3); return out; };
  const ticks = (k, a, b, n) => Array.isArray(k) ? withStep(k) : k === 0 ? [] : niceTicks(a, b, k || n);
  const lab = (t, f, s) => f ? f(t) : t.toFixed(Math.max(0, -Math.floor(Math.log10(s || 1) + 1e-9))).replace('-', '−');
  const xt = ticks(o.xticks, o.x0, o.x1, Math.max(3, Math.round(o.w / 70))), yt = ticks(o.yticks, o.y0, o.y1, Math.max(3, Math.round(o.h / 45)));
  xt.forEach(t => { stroke('gainsboro'); line(X(t), o.y, X(t), o.y + o.h); const s = lab(t, o.xfmt, xt.step); note(s, X(t) - richTextWidth(s) / 2, o.y + o.h + 4, 'dimgray', 11, 999); });
  yt.forEach(t => { stroke('gainsboro'); line(o.x, Y(t), o.x + o.w, Y(t)); const s = lab(t, o.yfmt, yt.step); note(s, o.x - 5 - richTextWidth(s), Y(t) - 6, 'dimgray', 11, 999); });
  noFill(); stroke('gray'); rect(o.x, o.y, o.w, o.h); pop();
  if (o.xl) noteCenter(o.xl, o.x + o.w / 2, o.y + o.h + 19, 'black', 12);
  if (o.yl) note(o.yl, o.x - 30, o.y - 18, 'black', 12, 999);
  const clipped = g => { push(); drawingContext.beginPath(); drawingContext.rect(o.x, o.y, o.w, o.h); drawingContext.clip(); g(); pop(); };   // push and pop also save and restore the clip
  return {
    x: o.x, y: o.y, w: o.w, h: o.h, X, Y, clipped,
    fn(f, col, wt, dash) { clipped(() => { noFill(); stroke(col); strokeWeight(wt || 2); if (dash) drawingContext.setLineDash(dash); let open = false; for (let i = 0; i <= o.w; i++) { const y = f(o.x0 + (o.x1 - o.x0) * i / o.w); if (Number.isFinite(y)) { if (!open) { beginShape(); open = true; } vertex(o.x + i, constrain(Y(y), o.y - 2000, o.y + o.h + 2000)); } else if (open) { endShape(); open = false; } } if (open) endShape(); drawingContext.setLineDash([]); }); },
    area(f, a, b, col) { clipped(() => { noStroke(); fill(col); beginShape(); vertex(X(a), Y(0)); const n = 200; for (let i = 0; i <= n; i++) { const t = a + (b - a) * i / n; vertex(X(t), Y(f(t))); } vertex(X(b), Y(0)); endShape(CLOSE); }); },
    vline(t, col) { dashed(X(t), o.y, X(t), o.y + o.h, col); }, hline(t, col) { dashed(o.x, Y(t), o.x + o.w, Y(t), col); },
    dot(a, b, col, d) { push(); noStroke(); fill(col); circle(X(a), Y(b), d || 9); pop(); },
    has(px, py) { return px >= o.x && px <= o.x + o.w && py >= o.y && py <= o.y + o.h; },
    inv(px, py) { return [o.x0 + (o.x1 - o.x0) * (px - o.x) / o.w, o.y1 - (o.y1 - o.y0) * (py - o.y) / o.h]; }
  };
}
