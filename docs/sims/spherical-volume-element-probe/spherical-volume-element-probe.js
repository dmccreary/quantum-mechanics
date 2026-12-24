// Spherical Volume Element
// CANVAS_HEIGHT: 599
// MicroSim for Quantum Mechanics. In the p5.js editor, also add ../shared-libs/rich-text.js.

// Cell volume: dV = r² sin(theta) dr dtheta dphi, with fixed steps
// ---- Small 3D view: a flat projection of (x, y, z), z up. Drag to rotate. ----
const eye = { yaw: 0.6, pitch: 0.35, cx: 0, cy: 0, R: 100, reach: 150, grab: null };   // angles in radians, the rest in pixels
function see(p) {        // 3D point -> screen x, y and depth d (positive is toward the viewer)
  const [x, y, z] = p, a = x * Math.cos(eye.yaw) + y * Math.sin(eye.yaw), b = y * Math.cos(eye.yaw) - x * Math.sin(eye.yaw);
  return { x: eye.cx + eye.R * b, y: eye.cy - eye.R * (z * Math.cos(eye.pitch) - a * Math.sin(eye.pitch)), d: a * Math.cos(eye.pitch) + z * Math.sin(eye.pitch) };
}
function mousePressed() { if (Math.hypot(mouseX - eye.cx, mouseY - eye.cy) < eye.reach && mouseY < SIM.drawH) eye.grab = [mouseX, mouseY]; }
function mouseReleased() { eye.grab = null; }
function mouseDragged() {
  if (!eye.grab) return;
  eye.yaw -= (mouseX - eye.grab[0]) * 0.01; eye.pitch = constrain(eye.pitch + (mouseY - eye.grab[1]) * 0.01, -1.5, 1.5);
  eye.grab = [mouseX, mouseY]; wake();
}
const O3 = [0, 0, 0], times = (p, k) => p.map(c => c * k);
const polar3 = (r, th, ph) => [r * Math.sin(th) * Math.cos(ph), r * Math.sin(th) * Math.sin(ph), r * Math.cos(th)];
function arrow3(p, q, col, wt) { const a = see(p), b = see(q); arrow(a.x, a.y, b.x, b.y, col, wt); }
function dashed3(p, q, col, wt) { const a = see(p), b = see(q); dashed(a.x, a.y, b.x, b.y, col, wt); }
function path3(pts, col, wt) {   // a curve; the parts behind the center plane are drawn faint
  push(); noFill(); strokeWeight(wt || 1); const s = pts.map(see);
  for (let i = 1; i < s.length; i++) { const c = color(col); if (s[i].d + s[i - 1].d < -0.01) c.setAlpha(70); stroke(c); line(s[i - 1].x, s[i - 1].y, s[i].x, s[i].y); }
  pop();
}
function arc3(f, a, b, col, wt) { const pts = []; for (let i = 0; i <= 60; i++) pts.push(f(a + (b - a) * i / 60)); path3(pts, col, wt); }
function ball3(r) {      // shaded sphere with an equator and two meridians
  const g = drawingContext.createRadialGradient(eye.cx - r * eye.R * 0.35, eye.cy - r * eye.R * 0.4, r * eye.R * 0.1, eye.cx, eye.cy, r * eye.R);
  g.addColorStop(0, 'white'); g.addColorStop(1, 'lightsteelblue');
  push(); noStroke(); fill('white'); drawingContext.fillStyle = g; circle(eye.cx, eye.cy, 2 * r * eye.R); noFill(); stroke('slategray'); strokeWeight(1); circle(eye.cx, eye.cy, 2 * r * eye.R); pop();
  arc3(t => polar3(r, HALF_PI, t), 0, TWO_PI, 'slategray'); arc3(t => polar3(r, t, 0), 0, TWO_PI, 'lightslategray'); arc3(t => polar3(r, t, HALF_PI), 0, TWO_PI, 'lightslategray');
}
function axes3(len, names) {
  [[1, 0, 0], [0, 1, 0], [0, 0, 1]].forEach((u, i) => { arrow3(times(u, -len), times(u, len), 'dimgray', 1); const s = see(times(u, len + 14 / eye.R)); noteCenter((names || ['x', 'y', 'z'])[i], s.x, s.y - 7, 'black', 14); });
}
function faces3(list, ctx) {  // list of { p: [corners], rgb, a }; the far faces are painted first, facing sides are lighter
  list.forEach(f => {
    f.s = f.p.map(see); f.d = f.s.reduce((k, q) => k + q.d, 0) / f.s.length;
    const [a, b] = [f.p[1], f.p[f.p.length - 1]].map(q => q.map((c, i) => c - f.p[0][i]));
    const n = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], L = Math.hypot(...n) || 1;
    const m = see(times(n, 1 / L)); f.lit = 0.5 + 0.5 * Math.abs(m.d);
  });
  list.sort((a, b) => a.d - b.d); const c = ctx || drawingContext; c.save();
  list.forEach(f => { c.fillStyle = `rgba(${f.rgb.map(k => Math.round(k * f.lit))},${f.a || 1})`; c.strokeStyle = f.line || c.fillStyle; c.lineWidth = f.line ? 1 : 0.7; c.beginPath(); f.s.forEach((q, i) => i ? c.lineTo(q.x, q.y) : c.moveTo(q.x, q.y)); c.closePath(); c.fill(); c.stroke(); });
  c.restore();
}
const DEG = Math.PI / 180, STEP_R = 0.1, STEP_A = 10 * DEG;
const cellVolume = (r, th) => r * r * Math.sin(th * DEG) * STEP_R * STEP_A * STEP_A, REF_V = cellVolume(1, 90);
eye.yaw = 1.2;
let seen = { r: 1, th: 90, ph: 40 };      // the position drawn now; it glides toward the sliders

function cellBox(x, y, wd, ht, dp, col) {  // magnified cell: width, height and depth in pixels, (x, y) is its lower left corner
  push(); stroke('black'); strokeWeight(1); const k = dp * 0.6;
  fill(col); rect(x, y - ht, wd, ht);
  fill(lerpColor(color(col), color('white'), 0.45)); quad(x, y - ht, x + k, y - ht - k, x + wd + k, y - ht - k, x + wd, y - ht);
  fill(lerpColor(color(col), color('black'), 0.25)); quad(x + wd, y, x + wd + k, y - k, x + wd + k, y - ht - k, x + wd, y - ht); pop();
}

const SIM = {
  title: 'Spherical Volume Element', drawH: 340, mastery: 2, attempts: 2, lock: true,
  alt: 'A small cell on a sphere of radius r, with a magnified view of the cell beside a reference cell.',
  explore: 'Move the cell. Which slider never changes the volume? Where does the cell shrink toward zero?',
  bad: 'Compare r^{2} sin θ here with r^{2} sin θ = 1 at the reference.',
  items: [
    [2, 90, 'How much bigger is the cell at twice the radius?', 'The factor is r^{2} = 4. Two edges double, and Δr stays the same.'],
    [1, 30, 'What happens to the volume nearer the pole?', 'The factor is sin 30° = 0.50. The φ edge is shorter near the pole.'],
    [3, 30, 'Now both change. What is the factor?', 'The factor is r^{2} sin θ = 9 × 0.5 = 4.50.']
  ].map(([r, th, q, why]) => ({
    ask: `The reference cell is at r = 1, θ = 90°. The new cell is at r = ${r}, θ = ${th}°, with the same steps Δr, Δθ and Δφ. ${q}`,
    fields: [{ label: 'New volume / reference volume =', ans: r * r * Math.sin(th * DEG), tol: 0.05, show: (r * r * Math.sin(th * DEG)).toFixed(2) }],
    why, set: { r: 1, th: 90, ph: 40 }, goal: { r, th }
  })),
  build() {
    addSlider('r', 'Radius r', 0.5, 3, 1, 0.5);
    addSlider('th', 'Polar angle θ', 10, 170, 90, 10, '', x => x + '°');
    addSlider('ph', 'Azimuth φ', 0, 350, 40, 10, '', x => x + '°');
  },
  onItem() { seen = { r: 1, th: 90, ph: 40 }; },
  onReveal() { setv('r', cur().goal.r); setv('th', cur().goal.th); wake(90); },
  draw() {
    ['r', 'th', 'ph'].forEach(k => { const d = v(k) - seen[k]; if (Math.abs(d) > 0.002) { seen[k] += d * 0.14; wake(4); } else seen[k] = v(k); });
    const { r } = seen, th = seen.th * DEG, ph = seen.ph * DEG, room = Math.min(W * (small() ? 0.2 : 0.23), 125);
    Object.assign(eye, { cx: W * 0.26, cy: 190, R: room / 3, reach: room + 20 });
    // Left: the cell on a sphere of radius r
    ball3(r); axes3(3.2);
    const p = polar3(r, th, ph);
    dashed3(O3, p, 'black', 1); dashed3(O3, [p[0], p[1], 0], 'seagreen', 1); dashed3([p[0], p[1], 0], p, 'seagreen', 1);
    arc3(t => polar3(Math.min(0.8, r), t, ph), 0, th, 'chocolate', 2.5);
    arc3(t => polar3(Math.min(0.8, r), HALF_PI, t), 0, ph, 'seagreen', 2.5);
    const c = (i, j, k) => polar3(r + (i - 0.5) * STEP_R, th + (j - 0.5) * STEP_A, ph + (k - 0.5) * STEP_A);
    faces3([[c(0, 0, 0), c(0, 1, 0), c(0, 1, 1), c(0, 0, 1)], [c(1, 0, 0), c(1, 1, 0), c(1, 1, 1), c(1, 0, 1)], [c(0, 0, 0), c(1, 0, 0), c(1, 0, 1), c(0, 0, 1)], [c(0, 1, 0), c(1, 1, 0), c(1, 1, 1), c(0, 1, 1)], [c(0, 0, 0), c(1, 0, 0), c(1, 1, 0), c(0, 1, 0)], [c(0, 0, 1), c(1, 0, 1), c(1, 1, 1), c(0, 1, 1)]].map(q => ({ p: q, rgb: [255, 140, 0], line: 'saddlebrown' })));
    if (!revealed()) { const s = see(polar3(cur().goal.r, cur().goal.th * DEG, ph)); push(); noFill(); stroke('firebrick'); strokeWeight(2); circle(s.x, s.y, 13); pop(); note('new', s.x + 9, s.y - 7, 'firebrick', 12); }
    note('θ is orange, φ is green. Drag to rotate.', 12, 322, 'dimgray', small() ? 10 : 12, W * 0.5);
    // Right: both cells magnified by the same amount
    const x0 = W * 0.54, k = (W * 0.44) / 1.22, base = 214, x1 = x0 + k * 0.42;
    note('Cells magnified, same scale', x0, 42, 'black', 13);
    cellBox(x0 + 4, base, k * STEP_A, k * STEP_A, k * STEP_R, 'lightsteelblue');
    note(`Reference\nr = 1, θ = 90°\nV = ${REF_V.toFixed(5)}`, x0, base + 10, 'black', small() ? 10 : 12);
    if (revealed()) {
      const wide = r * Math.sin(th) * STEP_A, tall = r * STEP_A, V = cellVolume(v('r'), v('th'));
      cellBox(x1, base, k * wide, k * tall, k * STEP_R, 'orange');
      note(`This cell\nr = ${v('r')}, θ = ${v('th')}°\nV = ${V.toFixed(5)}`, x1, base + 10, 'saddlebrown', small() ? 10 : 12);
      note(`Volume ratio = ${(V / REF_V).toFixed(2)}`, x0, base + 60, 'black', small() ? 13 : 16);
      note(`Edges: Δr = 0.10,  r Δθ = ${(v('r') * STEP_A).toFixed(2)},  r sin θ Δφ = ${(v('r') * Math.sin(v('th') * DEG) * STEP_A).toFixed(2)}`, x0, base + 84, 'dimgray', small() ? 10 : 12, W - x0 - 10);
    } else {
      push(); noFill(); stroke('firebrick'); drawingContext.setLineDash([5, 4]); rect(x1, base - k * 0.3, k * 0.3, k * 0.3); pop();
      noteCenter('?', x1 + k * 0.15, base - k * 0.15 - 13, 'firebrick', 24);
      note('New cell: size shown after you answer.', x1, base + 10, 'dimgray', small() ? 10 : 12, W - x1 - 8);
      note('Steps: Δr = 0.1, Δθ = 10°, Δφ = 10°', x0, base + 84, 'dimgray', small() ? 10 : 12, W - x0 - 10);
    }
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
