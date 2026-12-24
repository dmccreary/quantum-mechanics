// Perturbative Versus Exact Driven Transition
// CANVAS_HEIGHT: 646
// MicroSim for Quantum Mechanics. Uses Plotly and ../shared-libs/dom-quiz.js.

const exactP = (w, d, t) => { const o2 = w * w + d * d; return w * w / o2 * Math.sin(Math.sqrt(o2) * t / 2) ** 2; };     // Rabi formula
const firstP = (w, d, t) => d === 0 ? (w * t / 2) ** 2 : (w * Math.sin(d * t / 2) / d) ** 2;                         // first order theory
function verdict(w, d, t) {     // valid when the relative difference is at most 10 percent
  const x = exactP(w, d, t), f = firstP(w, d, t);
  return x < 1e-12 ? { x, f, rel: null, ok: Math.abs(f - x) <= 0.001 } : { x, f, rel: Math.abs(f - x) / x, ok: Math.abs(f - x) / x <= 0.1 };
}
const DRIVES = [[0.1, 1, 3, 'Weak drive compared with detuning.'], [1, 0, 0.5, 'Short time: the rotation angle is only 0.5.'], [1, 0, 3, 'First order gives 2.25, above 1.'], [1, 1, 3, 'The drive is comparable with the detuning.'], [0.2, 2, 1, 'The ratio ω_{1}/Δ is 0.1.'], [0.1, 0, 30, 'The drive is weak, but the long time makes the angle 3.']];

const LAB = {
  title: 'Perturbative Versus Exact Driven Transition', mastery: 5, lock: 'explore', stageH: w => w < 500 ? 270 : 310, readoutLines: w => w < 500 ? 3 : 2,
  alt: 'Transition probability against time from first order theory and from the exact two-level formula, with the chosen time marked.',
  explore: 'On resonance (Δ = 0) with ω_{1} = 0.2 rad/s, find the longest time for which first order theory is valid. Then add detuning. Does it make the theory better or worse?',
  bad: 'Check both ω_{1}t and ω_{1}/Δ.',
  items: DRIVES.map(([w, d, t, why], i) => ({ ask: (i ? '' : 'Can first order theory be trusted here? ') + `Case ${i + 1}: ω_{1} = ${w} rad/s, Δ = ${d} rad/s, t = ${t} s. Is it within 10 percent of the exact result?`, fields: [{ label: 'First order theory is:', options: ['valid', 'not valid'], ans: verdict(w, d, t).ok ? 'valid' : 'not valid' }], why, set: { w, d, t } })),
  build(stage) { const e = make('div', '', stage); e.id = 'rabi'; e.style.height = '100%'; addRange('w', 'Drive strength ω_{1}', 0.1, 2, 0.1, 0.1, 'rad/s'); addRange('d', 'Detuning Δ', 0, 3, 1, 0.1, 'rad/s'); addRange('t', 'Time t', 0, 30, 3, 0.5, 's'); },
  draw() {
    const w = val('w'), d = val('d'), t = val('t'), show = isShown(), q = verdict(w, d, t);
    const tMax = isFree() || t > 6 ? 30 : t > 1.5 ? 12 : 4, ts = Array.from({ length: 1201 }, (_, i) => tMax * i / 1200);
    const traces = [], shapes = [{ type: 'line', x0: t, x1: t, yref: 'paper', y0: 0, y1: 1, line: { color: 'black', width: 1.5, dash: 'dot' } }], notes = []; let top = 1;
    if (show) {
      const X = ts.map(s => exactP(w, d, s)), F = ts.map(s => firstP(w, d, s)); top = Math.min(2.6, Math.max(...X, ...F) * 1.12);
      const line = (y, name, color, dash) => ({ x: ts, y, name, mode: 'lines', line: { color, width: 3, dash }, hovertemplate: 't = %{x:.1f} s<br>P = %{y:.4f}<extra></extra>' });
      traces.push(line(X, 'exact (Rabi)', 'royalblue', 'solid'), line(F.map(y => Math.min(y, 50)), 'first order', 'darkorange', 'dash'));
      const dot = (y, color) => ({ x: [t], y: [y], mode: 'markers', showlegend: false, marker: { size: 11, color, line: { color: 'black', width: 1 } }, hoverinfo: 'skip' });
      traces.push(dot(q.x, 'royalblue')); if (q.f <= top) traces.push(dot(q.f, 'darkorange'));
      if (top > 1.05) { shapes.push({ type: 'rect', layer: 'below', x0: 0, x1: tMax, y0: 1, y1: top, fillcolor: 'mistyrose', line: { width: 0 } }); notes.push({ x: tMax, xanchor: 'right', y: top, yanchor: 'top', text: 'Impossible: probability above 1', showarrow: false, font: { color: 'firebrick' } }); }
    } else { traces.push({ x: [0], y: [-1], mode: 'markers', showlegend: false, hoverinfo: 'skip' }); notes.push({ xref: 'paper', yref: 'paper', x: 0.5, y: 0.55, text: 'Both curves appear after you commit a verdict.', showarrow: false, bgcolor: 'white', font: { size: 14, color: 'dimgray' } }); }
    quizPlot('rabi', traces, { shapes, annotations: notes, showlegend: show, legend: { orientation: 'h', x: 0, y: 1.02, yanchor: 'bottom', itemclick: false, itemdoubleclick: false }, margin: { l: 74, t: 30 }, xaxis: { range: [0, tMax], title: { text: 'Time t (s)', standoff: 6 } }, yaxis: { range: [0, top], showticklabels: show, title: { text: 'Transition probability P', standoff: 12 } } });
    const f = x => x.toFixed(x < 0.1 ? 4 : 3);
    readout(show ? `At t = ${t.toFixed(1)} s: exact ${f(q.x)}, first order ${f(q.f)}. ` + (q.rel === null ? 'The exact value is zero.' : `Relative difference ${q.rel > 10 ? 'above 1000' : (q.rel * 100).toFixed(1)} percent.`) + ` Verdict: ${q.ok ? 'valid' : 'not valid'}.\nω_{1}t = ${(w * t).toFixed(2)} and ω_{1}/Δ = ${d ? (w / d).toFixed(2) : 'infinite (on resonance)'}.` : 'The dotted line marks the time t. The rule: valid when |first order − exact| / exact is at most 0.10.');
  }
};
startQuiz(LAB);
