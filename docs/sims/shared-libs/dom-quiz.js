// dom-quiz.js - question panel and controls for MicroSims built with Plotly, Chart.js or Mermaid
//
// The p5.js sims carry their own canvas frame. This file gives chart sims the same behavior:
// predict first, then see the result. Load it before the sim's script. The sim defines one object
// and calls startQuiz(LAB):
//
//   title, alt      page title and a text description of the picture
//   stageH          height of the drawing area in px, or a function of the width
//   mastery         number of correct answers that counts as mastery
//   intro           optional { ask, button }: a look-around step before question 1
//   explore         prompt shown in free exploration
//   items           [{ ask, fields: [{ label, options, ans }], ok, bad, why, set: { controlId: value } }]
//   attempts        tries per question (default 1)
//   lock            'item': controls open after each answer. 'explore': only in free exploration.
//   readoutLines    lines kept free for readout() below the picture
//   build(stage)    create the chart containers and the controls
//   draw()          redraw the picture from the current state
//   onItem(i), onExplore(), onReset(), hideValue(id)   optional hooks
//
// In any text, write ^{...} for a superscript and _{...} for a subscript.

let LAB_ = null, quizItem = 0, quizScore = 0, quizTries = 0, quizAnswered = false, quizRight = false, quizFree = false;
let quizFields = [], quizEl = {}, quizControls = [];

// ---- State the sim can read ----
const inIntro = () => quizItem < 0;
const isDone = () => quizItem >= LAB_.items.length;
const isFree = () => quizFree || isDone();                       // free exploration
const isShown = () => quizAnswered || isFree();                  // may this question's result be shown?
const quizNow = () => LAB_.items[Math.max(0, Math.min(quizItem, LAB_.items.length - 1))];
const quizWide = () => quizEl.main.clientWidth;
function val(id) { const c = quizControls.find(k => k.id === id); return c.kind === 'range' ? Number(c.el.value) : c.kind === 'checkbox' ? c.el.checked : c.el.value; }
function setVal(id, x) { const c = quizControls.find(k => k.id === id); if (c.kind === 'checkbox') c.el.checked = x; else c.el.value = String(x); }

// ---- Text helpers ----
function rich(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\^\{([^{}]*)\}/g, '<sup>$1</sup>').replace(/_\{([^{}]*)\}/g, '<sub>$1</sub>').replace(/\n/g, '<br>'); }
const minus = x => String(x).replace('-', '−');
function make(tag, cls, parent, html) { const e = document.createElement(tag); if (cls) e.className = cls; if (html !== undefined) e.innerHTML = html; if (parent) parent.appendChild(e); return e; }
function readout(s) { quizEl.readout.innerHTML = rich(s); }

const QUIZ_CSS = `
main{box-sizing:border-box;border:1px solid silver;background:white;overflow:hidden}
.q-top{background:aliceblue;padding:6px 8px 4px}
.q-title{font-size:19px;font-weight:bold;text-align:center;margin:2px 0 4px}
.q-stage{position:relative;overflow:hidden}
.q-readout{font-size:13px;line-height:18px;padding:3px 6px 2px;overflow:hidden}
.q-panel{background:cornsilk;border-radius:6px;margin:6px 8px;padding:6px 12px 8px;box-sizing:border-box;overflow:hidden}
.q-head{display:flex;justify-content:space-between;font-size:13px;font-weight:bold;color:saddlebrown;margin-bottom:4px}
.q-ask{font-size:15px;line-height:19px}
.q-row{display:flex;flex-wrap:wrap;gap:6px 14px;align-items:center;font-size:15px;padding:5px 0;box-sizing:border-box}
.q-row label{display:inline-flex;align-items:center;gap:6px;max-width:100%}
.q-fb{font-size:14px;line-height:18px;padding-bottom:3px}
.q-controls{display:flex;flex-wrap:wrap;gap:6px 12px;align-items:center;padding:2px 12px 6px;font-size:13px}
.q-sliders{display:grid;grid-template-columns:1fr 1fr;gap:2px 20px;padding:0 12px 8px;font-size:13px}
.q-sliders.one{grid-template-columns:1fr}
.q-sliders label{display:flex;align-items:center;min-height:26px}
.q-sliders label span{flex:0 0 56%}.q-sliders input{flex:1;min-width:0}
.q-sliders.one label span{flex-basis:32%}
sup,sub{line-height:0;font-size:72%}
main button,main select{height:25px}
@media(max-width:500px){.q-title{font-size:15px}.q-ask,.q-row{font-size:13px;line-height:17px}.q-fb{font-size:12px;line-height:16px}.q-sliders{grid-template-columns:1fr}.q-sliders label span,.q-sliders.one label span{flex-basis:52%}}`;

// ---- Controls: call these from LAB.build() ----
function addRange(id, label, min, max, init, step, unit) {
  const box = make('label', '', quizEl.sliders), text = make('span', '', box), el = make('input', '', box);
  Object.assign(el, { type: 'range', min, max, step, value: init }); el.setAttribute('aria-label', label.replace(/[\^_]\{([^{}]*)\}/g, '$1'));
  const digits = step >= 1 ? 0 : step >= 0.1 ? 1 : 2;
  const c = { id, kind: 'range', el, init, show() { text.innerHTML = rich(label + ': ' + (LAB_.hideValue && LAB_.hideValue(id) ? '?' : minus(Number(el.value).toFixed(digits)) + (unit ? ' ' + unit : ''))); } };
  el.addEventListener('input', () => { c.show(); LAB_.draw(); }); quizControls.push(c);
}
function addChoice(id, label, options, init) {
  const box = make('label', '', quizEl.controls, rich(label) + ' '), el = make('select', '', box);
  options.forEach(o => { const p = make('option', '', el); p.textContent = o; p.value = o; });
  el.value = init || options[0]; el.addEventListener('change', () => LAB_.draw());
  quizControls.push({ id, kind: 'select', el, init: el.value, show() {} });
}
function addToggle(id, label, init) {
  const box = make('label', '', quizEl.controls), el = make('input', '', box); el.type = 'checkbox'; el.checked = init; box.append(' ' + label);
  el.addEventListener('change', () => LAB_.draw()); quizControls.push({ id, kind: 'checkbox', el, init, show() {} });
}
function quizButton(parent, label, fn) { const b = make('button', '', parent, label); b.type = 'button'; b.addEventListener('click', fn); return b; }

// ---- Questions ----
const okText = it => (it.ok || LAB_.ok || 'Correct.') + (it.why ? ' ' + it.why : '');
const badText = it => (it.bad || LAB_.bad || 'Not quite.') + ' Answer: ' + it.fields.map(f => (f.label ? f.label.replace(/\s*:\s*$/, ':') + ' ' : '') + f.ans).join(', ') + '.' + (it.why ? ' ' + it.why : '');
const doneText = n => `You scored ${n} of ${LAB_.items.length}. ` + (n >= LAB_.mastery ? 'That is mastery.' : `Mastery is ${LAB_.mastery} of ${LAB_.items.length}.`) + ' All controls are now unlocked for exploration.';
function fillRow(row, it) {      // answer menus for one question
  return it.fields.map(f => {
    const box = make('label', '', row, f.label ? rich(f.label) : ''), el = make('select', '', box);
    el.setAttribute('aria-label', (f.label || it.ask).replace(/[\^_]\{([^{}]*)\}/g, '$1'));
    ['Choose...', ...f.options].forEach(o => { const p = make('option', '', el); p.textContent = o; p.value = o; });
    const mark = make('span', '', box); return { f, el, mark };
  });
}
function startItem_() {
  quizTries = 0; quizAnswered = quizRight = false; quizEl.fb.innerHTML = ''; quizEl.fields.innerHTML = ''; quizFields = [];
  if (!inIntro() && !isDone()) {
    Object.entries(quizNow().set || {}).forEach(([k, x]) => setVal(k, x));
    quizFields = fillRow(quizEl.fields, quizNow());
  }
  if (LAB_.onItem) LAB_.onItem(quizItem);
  refresh();
}
function checkQuiz() {
  const it = quizNow(), say = (s, col) => { quizEl.fb.innerHTML = rich(s); quizEl.fb.style.color = col; };
  if (quizFields.some(q => q.el.value === 'Choose...')) { say('Choose an answer first.', 'saddlebrown'); return; }
  const right = quizFields.map(q => q.el.value === q.f.ans), ok = right.every(r => r), last = ++quizTries >= (LAB_.attempts || 1);
  quizFields.forEach((q, i) => { q.mark.textContent = right[i] ? '✓' : '✗'; q.mark.style.color = right[i] ? 'darkgreen' : 'firebrick'; });
  if (ok) { quizScore++; say(okText(it), 'darkgreen'); } else say(last ? badText(it) : (it.bad || LAB_.bad) + ' Try again.', 'firebrick');
  if (ok || last) { quizAnswered = true; quizRight = ok; if (LAB_.onReveal) LAB_.onReveal(quizItem, ok); }
  refresh();
}
function nextQuiz() { if (isDone()) resetQuiz(); else { quizItem++; startItem_(); } }
function resetQuiz() {
  quizItem = LAB_.intro ? -1 : 0; quizScore = 0; quizFree = false;
  quizControls.forEach(c => setVal(c.id, c.init));
  if (LAB_.onReset) LAB_.onReset();
  startItem_();
}
function toggleFree() {
  quizFree = !quizFree;
  if (quizFree) { if (LAB_.onExplore) LAB_.onExplore(); refresh(); } else if (!quizAnswered) startItem_(); else refresh();
}
function refresh() {
  const e = quizEl, n = LAB_.items.length, asking = !quizFree && !inIntro() && !isDone(), on = (el, x) => { el.style.display = x ? '' : 'none'; };
  e.count.textContent = quizFree ? 'Explore freely' : inIntro() ? 'Look first' : isDone() ? 'Finished' : `Question ${quizItem + 1} of ${n}`;
  e.score.textContent = `Score: ${quizScore} of ${n}`;
  e.ask.innerHTML = rich(quizFree ? LAB_.explore : inIntro() ? LAB_.intro.ask : isDone() ? doneText(quizScore) : quizNow().ask);
  on(e.row, !quizFree); on(e.fb, asking); on(e.fields, asking); on(e.check, asking && !quizAnswered); on(e.next, !asking || quizAnswered);
  e.next.textContent = inIntro() ? LAB_.intro.button || 'Start questions' : isDone() ? 'Start over' : quizItem === n - 1 ? 'See my score' : 'Next question';
  e.free.textContent = quizFree ? 'Back to questions' : 'Explore freely'; e.free.disabled = isDone();
  quizFields.forEach(q => { q.el.disabled = quizAnswered; });
  const open = isFree() || inIntro() || (quizAnswered && LAB_.lock !== 'explore');
  quizControls.forEach(c => { c.el.disabled = !open; c.show(); });
  sizeQuiz(); LAB_.draw();
}
// Measures every question and every feedback text, so the page never changes height
function sizeQuiz() {
  const e = quizEl; e.stage.style.height = (typeof LAB_.stageH === 'function' ? LAB_.stageH(quizWide()) : LAB_.stageH) + 'px';
  const w = Math.max(100, e.panel.clientWidth - 24), t = make('div', '', e.main); t.style.cssText = `position:absolute;visibility:hidden;left:0;top:0;width:${w}px`;
  const tall = (cls, s) => { const d = make('div', cls, t, rich(s)), h = d.offsetHeight; d.remove(); return h; };
  let ask = 0, row = 0, fb = 0;
  LAB_.items.forEach(it => {
    ask = Math.max(ask, tall('q-ask', it.ask)); fb = Math.max(fb, tall('q-fb', okText(it)), tall('q-fb', badText(it)));
    const r = make('div', 'q-row', t); const f = make('span', 'q-row', r); f.style.padding = 0; fillRow(f, it).forEach(q => { q.mark.textContent = '✓'; }); make('button', '', r, 'Next question'); row = Math.max(row, r.offsetHeight); r.remove();
  });
  if (LAB_.intro) ask = Math.max(ask, tall('q-ask', LAB_.intro.ask));
  ask = Math.max(ask, tall('q-ask', doneText(0))); const free = tall('q-ask', LAB_.explore); t.remove();
  e.ask.style.minHeight = ask + 'px'; e.row.style.minHeight = row + 'px';
  e.panel.style.height = 36 + Math.max(ask + row + fb, free) + 'px';
}

// ---- Plotly helper: fixed axes, no mode bar, white plot on a light page ----
function quizPlot(div, traces, layout) {
  const small = quizWide() < 500;
  const base = { font: { family: 'Arial, Helvetica, sans-serif', size: small ? 11 : 12, color: 'black' }, paper_bgcolor: 'aliceblue', plot_bgcolor: 'white', margin: { l: 52, r: 14, t: 24, b: 42 }, dragmode: false, showlegend: false, hovermode: 'closest' };
  Object.keys(layout).filter(k => /^[xy]axis/.test(k)).forEach(k => { layout[k] = { fixedrange: true, gridcolor: 'gainsboro', zerolinecolor: 'gray', linecolor: 'gray', mirror: k[0] === 'x' ? 'all' : true, showline: true, ...layout[k] }; });
  return Plotly.react(div, traces, { ...base, ...layout, margin: { ...base.margin, ...layout.margin } }, { displayModeBar: false, responsive: true, scrollZoom: false, doubleClick: false });
}

// ---- Start ----
function startQuiz(lab) {
  LAB_ = lab; make('style', '', document.head, QUIZ_CSS);
  const e = quizEl; e.main = document.querySelector('main');
  const top = make('div', 'q-top', e.main); make('div', 'q-title', top, rich(lab.title)).setAttribute('role', 'heading');
  e.stage = make('div', 'q-stage', top); e.stage.setAttribute('role', 'group'); e.stage.setAttribute('aria-label', lab.alt);
  e.readout = make('div', 'q-readout', top); e.readout.style.height = 18 * (typeof lab.readoutLines === 'function' ? lab.readoutLines(quizWide()) : lab.readoutLines || 1) + 'px';
  e.panel = make('div', 'q-panel', e.main); const head = make('div', 'q-head', e.panel); e.count = make('span', '', head); e.score = make('span', '', head);
  e.ask = make('div', 'q-ask', e.panel); e.row = make('div', 'q-row', e.panel); e.fields = make('span', 'q-row', e.row); e.fields.style.padding = 0;
  e.check = quizButton(e.row, 'Check', checkQuiz); e.next = quizButton(e.row, 'Next question', nextQuiz);
  e.fb = make('div', 'q-fb', e.panel); e.fb.setAttribute('aria-live', 'polite');
  e.controls = make('div', 'q-controls', e.main); e.sliders = make('div', 'q-sliders', e.main);
  lab.build(e.stage);
  quizButton(e.controls, 'Reset', resetQuiz); e.free = quizButton(e.controls, 'Explore freely', toggleFree);
  const ranges = quizControls.filter(c => c.kind === 'range').length; e.sliders.classList.toggle('one', ranges === 1); if (!ranges) e.sliders.remove();
  resetQuiz();
  let last = quizWide();
  window.addEventListener('resize', () => { if (quizWide() !== last) { last = quizWide(); e.readout.style.height = 18 * (typeof lab.readoutLines === 'function' ? lab.readoutLines(last) : lab.readoutLines || 1) + 'px'; sizeQuiz(); lab.draw(); } });
}
