// Divergence and Curl Field Probe
// CANVAS_HEIGHT: 531
// MicroSim for Quantum Mechanics. In the p5.js editor, also add ../shared-libs/rich-text.js.

// Each field: value at (x, y), then its constant divergence and curl
const FIELDS = [
  { name: '(x, y)', f: (x, y) => [x, y], div: 2, curl: 0, why: 'Arrows spread apart but do not turn the wheel.' },
  { name: '(−y, x)', f: (x, y) => [-y, x], div: 0, curl: 2, why: 'Rigid rotation turns the wheel without changing area.' },
  { name: '(y, 0)', f: (x, y) => [y, 0], div: 0, curl: -1, why: 'A shear has curl even though every field line is straight.' },
  { name: '(x, −y)', f: (x, y) => [x, -y], div: 0, curl: 0, why: 'Stretching in x exactly cancels squeezing in y.' },
  { name: '(−x, −y)', f: (x, y) => [-x, -y], div: -2, curl: 0, why: 'Arrows converge and the circle shrinks.' },
  { name: '(x − y, x + y)', f: (x, y) => [x - y, x + y], div: 2, curl: 2, why: 'Outflow and rotation occur together.' }
];
const SIGNS = ['positive', 'zero', 'negative'];
const signOf = n => n > 0 ? SIGNS[0] : n < 0 ? SIGNS[2] : SIGNS[1];
const show2 = n => String(n).replace('-', '−');
let probe = { x: 1, y: 1 };

const SIM = {
  title: 'Divergence and Curl Field Probe', drawH: 350, mastery: 5,
  alt: 'Arrows show a plane vector field. A ring of markers and a paddle wheel show its divergence and curl.',
  explore: 'Pick a field, click the plot to move the probe, then press Start. Does either value depend on where the probe is?',
  lock: true,       // controls stay locked until the learner commits an answer
  items: FIELDS.map(q => ({
    ask: `Field F = ${q.name}. Will the circle of markers change area? Will the wheel turn? Commit a sign for each.`,
    fields: [
      { label: 'Divergence:', options: SIGNS, ans: signOf(q.div) },
      { label: 'Curl:', options: SIGNS, ans: signOf(q.curl) }],
    answer: `divergence ${show2(q.div)}, curl ${show2(q.curl)}`,
    ok: `Correct: divergence ${show2(q.div)}, curl ${show2(q.curl)}.`, bad: 'Not quite.', why: q.why,
    set: { field: q.name }
  })),
  build() { addPlay(); addSelect('field', 'Field F =', FIELDS.map(q => q.name)); },
  reset() { probe = { x: 1, y: 1 }; },
  onItem() { probe = { x: 1, y: 1 }; },
  changed() { clock = 0; },
  draw() {
    const q = FIELDS.find(k => k.name === v('field'));
    const s = Math.min(300, W * 0.52), x0 = 36, y0 = 40, c = s / 6;   // plot covers -3 to 3
    const X = x => x0 + s / 2 + x * c, Y = y => y0 + s / 2 - y * c;
    plot({ x: x0, y: y0, w: s, h: s, x0: -3, x1: 3, y0: -3, y1: 3, xticks: [], yticks: [] });
    for (let x = -2.5; x <= 2.5; x++) for (let y = -2.5; y <= 2.5; y++) {
      const [fx, fy] = q.f(x, y); arrow(X(x), Y(y), X(x + fx * 0.2), Y(y + fy * 0.2), 'steelblue', 1.5);
    }
    if (clock > 2) { clock = 2; setRunning(false); }        // one release lasts 2 time units
    const t = clock * 0.4, grow = Math.exp(q.div * t / 2), px = X(probe.x), py = Y(probe.y);
    // Marker ring: each marker follows the field relative to the probe
    let ring = [];
    for (let i = 0; i < 16; i++) {
      let a = TWO_PI * i / 16, m = [0.55 * Math.cos(a), 0.55 * Math.sin(a)];
      for (let k = 0; k < 40; k++) { const o = q.f(0, 0), d = q.f(m[0], m[1]); m = [m[0] + (d[0] - o[0]) * t / 40, m[1] + (d[1] - o[1]) * t / 40]; }
      ring.push(m);
    }
    noFill(); stroke('silver'); circle(px, py, 1.1 * c);
    stroke('darkorange'); strokeWeight(2); beginShape(); ring.forEach(m => vertex(px + m[0] * c, py - m[1] * c)); endShape(CLOSE);
    noStroke(); fill('darkorange'); ring.forEach(m => circle(px + m[0] * c, py - m[1] * c, 5));
    // Paddle wheel turns at half the curl, counterclockwise positive
    push(); translate(px, py); rotate(-q.curl / 2 * clock * 0.8); stroke('firebrick'); strokeWeight(3);
    for (let k = 0; k < 2; k++) { line(-c * 0.35, 0, c * 0.35, 0); rotate(HALF_PI); }
    noStroke(); fill('firebrick'); circle(c * 0.35, 0, 7); pop();
    const tx = x0 + s + 18;
    note(`F = ${q.name}`, tx, 44, 'black', 16);
    note('Orange ring: fluid markers.\nIts area change shows divergence.', tx, 76, 'chocolate');
    note('Red paddle wheel:\nits rotation shows curl.', tx, 146, 'firebrick');
    note(revealed() ? `div F = ${show2(q.div)}\ncurl F = ${show2(q.curl)}\nRing area × ${(grow * grow).toFixed(2)}` : 'Values appear after you\ncommit your answer.', tx, 206, revealed() ? 'black' : 'dimgray', 14);
    if (revealed()) note(`Probe at (${show2(probe.x.toFixed(1))}, ${show2(probe.y.toFixed(1))}).\n${running ? 'Running.' : 'Paused: press Start.'} Click the plot to move it.`, tx, 270, 'dimgray');
  }
};

function mousePressed() {   // move the probe once results may be seen
  const s = Math.min(300, W * 0.52), x = (mouseX - 36) / s * 6 - 3, y = 3 - (mouseY - 40) / s * 6;
  if (revealed() && Math.abs(x) < 2.4 && Math.abs(y) < 2.4) { probe = { x, y }; clock = 0; }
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
