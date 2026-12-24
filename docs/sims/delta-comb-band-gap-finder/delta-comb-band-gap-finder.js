// Band and Gap Finder (delta-function Kronig-Penney model)
// CANVAS_HEIGHT: 619
// MicroSim for Quantum Mechanics. Uses Plotly and ../shared-libs/dom-quiz.js.

// E = ħ²z²/(2ma²) for an electron with a = 0.5 nm gives E = 0.1524 z² eV
const E_UNIT = 0.0762 / 0.5 ** 2 / 2 * 0.99999;            // ħ²/m = 0.0762 eV nm²
const E_MAX = 8;                                          // plotted range, eV
const kpValue = (E, beta) => { const z = Math.sqrt(E / E_UNIT); return Math.cos(z) + (z < 1e-9 ? beta : beta * Math.sin(z) / z); };
const kpAllowed = (E, beta) => Math.abs(kpValue(E, beta)) <= 1 + 1e-9;
const CASES = [[0.3, 'gap'], [1, 'band'], [2, 'gap'], [4, 'band'], [7, 'gap']];

function bandsFor(beta) {      // allowed energy ranges, by a fine scan
  const out = []; let from = null; const n = 8000;
  for (let i = 0; i <= n; i++) {
    const E = E_MAX * i / n, ok = kpAllowed(E, beta);
    if (ok && from === null) from = E;
    if (from !== null && (!ok || i === n)) { out.push([from, E]); from = null; }
  }
  return out;
}

const LAB = {
  title: 'Band and Gap Finder', mastery: 4, lock: 'explore', stageH: w => w < 500 ? 300 : 330, readoutLines: w => w < 500 ? 3 : 2,
  alt: 'The Kronig-Penney function plotted against energy with lines at plus and minus one, above a strip that shows allowed bands and gaps.',
  explore: 'Raise and lower β. Watch the gaps widen as the barriers get stronger. What happens at β = 0?',
  bad: 'Compare |f(z)| with 1 at this energy.',
  items: CASES.map(([E, ans], i) => ({
    ask: (i ? '' : 'Which energies can travel through the crystal? ') + `Is E = ${E.toFixed(2)} eV in a band or a gap at β = 3?`,
    fields: [{ label: 'This energy is in a:', options: ['band', 'gap'], ans }],
    why: `f = ${minus(kpValue(E, 3).toFixed(2))}, so |f| is ${ans === 'band' ? 'at most 1 and a Bloch wave exists' : 'greater than 1 and no Bloch wave exists'}.`, set: { beta: 3 }
  })),
  build(stage) { const d = make('div', '', stage); d.id = 'kp'; d.style.height = '100%'; addRange('beta', 'Barrier strength β', 0, 10, 3, 0.5); },
  draw() {
    const beta = val('beta'), free = isFree(), xs = [], ys = [];
    for (let i = 0; i <= 800; i++) { xs.push(E_MAX * i / 800); ys.push(kpValue(E_MAX * i / 800, beta)); }
    const traces = [{ x: xs, y: ys, mode: 'lines', line: { color: 'royalblue', width: 3 }, hovertemplate: 'E = %{x:.2f} eV<br>f = %{y:.2f}<extra></extra>' }, { x: [0], y: [-1], yaxis: 'y2', mode: 'markers', hoverinfo: 'skip' }];
    const shapes = [1, -1].map(y => ({ type: 'line', x0: 0, x1: E_MAX, y0: y, y1: y, line: { color: 'firebrick', width: 1.5, dash: 'dash' } }));
    const box = (a, b, color, axis, y0, y1) => ({ type: 'rect', layer: 'below', x0: a, x1: b, yref: axis, y0, y1, fillcolor: color, line: { width: 0 } });
    const notes = [{ x: E_MAX, y: 1, xanchor: 'right', yanchor: 'bottom', text: 'f = +1' }, { x: E_MAX, y: -1, xanchor: 'right', yanchor: 'top', text: 'f = −1' }].map(a => ({ ...a, showarrow: false, font: { color: 'firebrick' } }));
    if (free) {        // full band structure, only once the questions are done or in exploration
      const bands = bandsFor(beta); shapes.push(box(0, E_MAX, 'lightgray', 'y2', 0, 1));
      bands.forEach(([a, b]) => { shapes.push(box(a, b, 'palegreen', 'y', -3.4, 4.4), box(a, b, 'mediumseagreen', 'y2', 0, 1)); if (b - a > 0.6) notes.push({ x: (a + b) / 2, y: 0.5, yref: 'y2', text: 'band', showarrow: false }); });
      let edge = 0; bands.concat([[E_MAX, E_MAX]]).forEach(([a, b]) => { if (a - edge > 0.5) notes.push({ x: (a + edge) / 2, y: 0.5, yref: 'y2', text: 'gap', showarrow: false }); edge = b; });
      const gap = bands.length > 1 ? bands[1][0] - bands[0][1] : 0;
      readout(`Green: allowed bands. Gray: gaps. ` + (gap > 0.002 ? `At β = ${beta.toFixed(1)} the first band runs from ${bands[0][0].toFixed(2)} to ${bands[0][1].toFixed(2)} eV, and the gap above it is ${gap.toFixed(2)} eV wide.` : 'With no barriers there are no gaps: every energy above zero is allowed.'));
    } else {
      CASES.forEach(([E, ans], i) => {
        if (i < quizItem || (i === quizItem && quizAnswered)) { shapes.push(box(E - 0.09, E + 0.09, ans === 'band' ? 'mediumseagreen' : 'darkgray', 'y2', 0, 1)); notes.push({ x: E + 0.12, y: 0.5, yref: 'y2', xanchor: 'left', text: ans, showarrow: false }); }
      });
      const E = CASES[quizItem][0]; shapes.push({ type: 'line', x0: E, x1: E, y0: -3.4, y1: 4.4, line: { color: 'darkorange', width: 2, dash: 'dot' } });
      traces.push({ x: [E], y: [kpValue(E, beta)], mode: 'markers', marker: { size: 11, color: 'darkorange', line: { color: 'black', width: 1 } }, hoverinfo: 'skip' });
      readout(`The orange dot marks E = ${E.toFixed(2)} eV on the curve. The strip below fills in as you answer. Full band shading appears at the end.`);
    }
    quizPlot('kp', traces, { shapes, annotations: notes, margin: { t: 8 },
      xaxis: { title: { text: 'Energy E (eV)', standoff: 6 }, range: [0, E_MAX], anchor: 'y2', zeroline: false },
      yaxis: { title: { text: 'f(z) = cos z + β sin z / z' }, range: [-3.4, 4.4], domain: [0.2, 1] },
      yaxis2: { range: [0, 1], domain: [0, 0.13], showticklabels: false, showgrid: false, title: { text: 'Energies', font: { size: 11 } } } });
  }
};
startQuiz(LAB);
