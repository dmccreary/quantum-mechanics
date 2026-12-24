// Stern-Gerlach Analyzer Chain
// CANVAS_HEIGHT: 646
// MicroSim for Quantum Mechanics. In the p5.js editor, also add ../shared-libs/rich-text.js.

// Half-angle rule: an atom prepared along angle a leaves the + output of an analyzer at angle b with P = cos²((b - a)/2)
const PLUS = '+ output', MINUS = '− output';
const stages = () => Number(v('count')), angleOf = i => v('a' + i), picksPlus = i => v('s' + i) === PLUS;
function plusChance(i) {        // chance of + at analyzer i, for an atom that reaches it
  if (i === 1) return 0.5;      // the source is unpolarized
  const before = angleOf(i - 1) + (picksPlus(i - 1) ? 0 : 180);
  return Math.cos((angleOf(i) - before) * Math.PI / 360) ** 2;
}
function modelFractions() {     // fraction of source atoms at each output: [plus, minus] for each analyzer
  let arrive = 1; const out = [];
  for (let i = 1; i <= stages(); i++) { const p = plusChance(i); out.push([arrive * p, arrive * (1 - p)]); arrive *= i < stages() ? (picksPlus(i) ? p : 1 - p) : 1; }
  return out;
}
let tally = [], sent = 0, flight = null;    // counters, atoms sent, and the batch now in the air
function clearCounts() { tally = [[0, 0], [0, 0], [0, 0]]; sent = 0; flight = null; }
function land() { if (!flight) return; flight.hits.forEach((h, i) => { tally[i][0] += h[0]; tally[i][1] += h[1]; }); sent += flight.n; flight = null; }
function sendAtoms(n) {
  land(); const hits = [[0, 0], [0, 0], [0, 0]], tracks = [], chance = [1, 2, 3].map(plusChance), many = stages();
  for (let k = 0; k < n; k++) {
    const track = [];
    for (let i = 1; i <= many; i++) { const up = Math.random() < chance[i - 1]; hits[i - 1][up ? 0 : 1]++; track.push(up); if (i < many && up !== picksPlus(i)) break; }
    if (tracks.length < 60) tracks.push(track);
  }
  flight = { n, hits, tracks, t: 0 }; wake(200);
}
const CHAINS = [   // angles, chosen outputs, marked output [analyzer, 0 for plus or 1 for minus]
  { a: [0, 0], s: [1], mark: [2, 0], why: 'Half pass the first analyzer, and a repeated measurement is certain.' },
  { a: [0, 90], s: [1], mark: [2, 0], why: 'cos^{2} 45° = 1/2 of the half that passed.' },
  { a: [0, 90, 0], s: [1, 1], mark: [3, 1], why: 'The x measurement erased the earlier z result, so half of 0.250 goes to minus.' },
  { a: [0, 60], s: [1], mark: [2, 0], why: 'cos^{2} 30° = 0.75 of the half that passed.' },
  { a: [0, 180], s: [1], mark: [2, 0], why: 'The opposite direction is the orthogonal state, so no atoms reach this output.' }
];
const ANSWERS = [0.5, 0.25, 0.125, 0.375, 0];

const SIM = {
  title: 'Stern-Gerlach Analyzer Chain', drawH: 338, mastery: 4, lock: true,
  alt: 'Atoms leave a source and pass up to three analyzers. Counters show how many atoms reach each output.',
  explore: 'Build your own chain and send atoms. Find two different chains that leave no atoms in a final output.',
  ok: 'Correct.', bad: 'Multiply the probability at each stage, using half the angle between successive states.',
  items: CHAINS.map((c, i) => ({
    ask: `Analyzer angles: ${c.a.map((a, k) => a + '°' + (k < c.a.length - 1 ? ', + output passes' : '')).join('; then ')}. What fraction of source atoms reaches the marked output (analyzer ${c.mark[0]}, ${c.mark[1] ? 'minus' : 'plus'})?`,
    fields: [{ label: 'Fraction of source =', ans: ANSWERS[i], tol: 0.02, show: ANSWERS[i].toFixed(3) }], why: c.why + ' Now send atoms and compare.', mark: c.mark,
    set: { count: c.a.length, a1: c.a[0], a2: c.a[1], a3: c.a[2] || 0, s1: PLUS, s2: PLUS }
  })),
  build() {
    [['Send 1', 1], ['Send 100', 100], ['Send 10 000', 10000]].forEach(([t, n]) => addButton(t, () => sendAtoms(n)));
    addSelect('count', 'Analyzers', ['1', '2', '3'], '2');
    addSelect('s1', 'Pass from 1', [PLUS, MINUS]); addSelect('s2', 'Pass from 2', [PLUS, MINUS]);
    [1, 2, 3].forEach(i => addSlider('a' + i, `Angle ${i}`, 0, 180, 0, 15, '', x => x + '°'));
  },
  reset() { clearCounts(); }, onItem() { clearCounts(); }, changed() { clearCounts(); },
  draw() {
    const many = stages(), dx = (W - 62) / 3, cy = 130, bw = dx * 0.36, bh = 56, rise = 42, bx = i => 58 + (i - 1) * dx, nodeX = i => bx(i) + bw + dx * 0.24;
    const nodeY = up => cy + (up ? -rise : rise), open = revealed(), fs = small() ? 10 : 12;
    if (flight) { flight.t += 1 / 150; if (flight.t >= 1) land(); wake(4); }
    // Beams
    push(); stroke('lightskyblue'); strokeWeight(4); line(36, cy, bx(1), cy);
    for (let i = 1; i <= many; i++) for (const up of [true, false]) {
      const goes = i < many && picksPlus(i) === up;
      stroke(i < many && !goes ? 'lightgray' : 'lightskyblue'); line(bx(i) + bw, cy, nodeX(i), nodeY(up)); if (goes) line(nodeX(i), nodeY(up), bx(i + 1), cy);
    } pop();
    push(); fill('dimgray'); noStroke(); rect(8, cy - 18, 30, 36, 4); pop(); noteCenter('Source', 27, cy + 22, 'black', fs);
    // Atoms in flight: each dot follows its own track
    if (flight) flight.tracks.forEach((tr, k) => {
      const pts = [[36, cy], [bx(1), cy]]; tr.forEach((up, n) => { if (n > 0) pts.push([bx(n + 1), cy]); pts.push([bx(n + 1) + bw, cy], [nodeX(n + 1), nodeY(up)]); });
      const t = (flight.t * 1.6 - 0.6 * k / flight.tracks.length) * 9; if (t < 0 || t > pts.length - 1) return;
      const n = Math.min(Math.floor(t), pts.length - 2), f = t - n; push(); noStroke(); fill('navy'); circle(lerp(pts[n][0], pts[n + 1][0], f), lerp(pts[n][1], pts[n + 1][1], f), 6); pop();
    });
    // Analyzers: the arrow is the analyzer direction in the x-z plane
    for (let i = 1; i <= many; i++) {
      const x = bx(i), a = angleOf(i) * Math.PI / 180, mx = x + bw / 2, r = Math.min(20, bw * 0.38);
      push(); fill('moccasin'); stroke('saddlebrown'); rect(x, cy - bh / 2, bw, bh, 4); pop();
      arrow(mx - r * Math.sin(a), cy + r * Math.cos(a), mx + r * Math.sin(a), cy - r * Math.cos(a), 'firebrick', 3);
      noteCenter(`${i}: ${angleOf(i)}°`, mx, cy - bh / 2 - 17, 'black', fs + 1);
      [true, false].forEach(up => {   // counters
        const ny = nodeY(up), stop = !(i < many && picksPlus(i) === up);
        push(); fill(stop ? 'slategray' : 'white'); stroke('slategray'); if (stop) rect(nodeX(i) - 2, ny - 8, 8, 16); else circle(nodeX(i), ny, 9); pop();
        const mk = !exploring && !finished() && cur().mark[0] === i && cur().mark[1] === (up ? 0 : 1);
        if (mk) { push(); noFill(); stroke('crimson'); strokeWeight(2.5); circle(nodeX(i) + 2, ny, 27); pop(); noteCenter('marked', nodeX(i), ny + (up ? -45 : 32), 'crimson', fs + 1); }
        noteCenter(`${up ? '+' : '−'} ${tally[i - 1][up ? 0 : 1]}`, nodeX(i), ny + (up ? -30 : 16), 'black', fs + 1);
      });
    }
    note('z', 14, 45, 'firebrick', 12); note('x', 40, 70, 'firebrick', 12); arrow(18, 78, 18, 60, 'firebrick', 1.5); arrow(18, 78, 36, 78, 'firebrick', 1.5);
    // Bottom: fraction of the source atoms at each output where atoms stop
    const ends = []; for (let i = 1; i <= many; i++) for (const up of [true, false]) if (!(i < many && picksPlus(i) === up)) ends.push([i, up]);
    const mod = modelFractions(), y0 = 316, h = 78, bars = (W - 60) / 4;
    note(small() ? `Simulated atoms sent: ${sent}. Bars: observed.${open ? ' Red: model.' : ''}` : `Simulated atoms sent: ${sent}. Bars: observed fraction at each end point.${open ? ' Red line: model.' : ''}`, 12, 219, 'black', small() ? 10 : 13, W - 20);
    push(); stroke('gray'); line(38, y0, W - 14, y0); stroke('gainsboro'); line(38, y0 - h, W - 14, y0 - h); pop(); note('0.5', 14, y0 - h - 6, 'dimgray', 11); note('0', 24, y0 - 7, 'dimgray', 11);
    ends.forEach(([i, up], k) => {
      const x = 48 + k * bars, w = bars * 0.32, f = sent ? tally[i - 1][up ? 0 : 1] / sent : 0, q = mod[i - 1][up ? 0 : 1], sc = p => Math.min(p, 0.56) * h / 0.5;
      push(); noStroke(); fill('steelblue'); rect(x, y0 - sc(f), w, sc(f)); if (open) { stroke('firebrick'); strokeWeight(2.5); line(x - 4, y0 - sc(q), x + w + 4, y0 - sc(q)); } pop();
      note(`${i} ${up ? '+' : '−'}`, x + w / 2 - 8, y0 + 4, 'black', 12);
      if (sent) note(f.toFixed(3), x + w + 7, y0 - 40, 'steelblue', fs); if (open) note((small() ? '' : 'model ') + q.toFixed(3), x + w + 7, y0 - 22, 'firebrick', fs);
    });
    if (!open) note('Send atoms after you commit a prediction.', small() ? 150 : 420, y0 - 50, 'dimgray', fs);
  }
};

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
