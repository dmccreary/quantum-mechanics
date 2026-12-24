// Legendre Polynomial Explorer
// CANVAS_HEIGHT: 590
// MicroSim for Quantum Mechanics. Uses Plotly and ../shared-libs/dom-quiz.js.

// Recursion: (l+1) P(l+1) = (2l+1) u P(l) - l P(l-1)
function legendre(l, u) { let a = 1, b = u; if (l === 0) return 1; for (let k = 1; k < l; k++) [a, b] = [b, ((2 * k + 1) * u * b - k * a) / (k + 1)]; return b; }
function legendreNodes(l) {      // sign changes, refined by bisection
  const out = [];
  for (let i = 0; i < 999; i++) { let a = -1 + 2 * i / 999, b = a + 2 / 999; if (legendre(l, a) * legendre(l, b) < 0) { for (let k = 0; k < 40; k++) { const m = (a + b) / 2; if (legendre(l, a) * legendre(l, m) <= 0) b = m; else a = m; } out.push((a + b) / 2); } }
  return out;
}
const QUIZ_L = [3, 2, 4], FORMULA = ['1', 'u', '(3u^{2} − 1)/2', '(5u^{3} − 3u)/2', '(35u^{4} − 30u^{2} + 3)/8', '(63u^{5} − 70u^{3} + 15u)/8'];
const COUNT = ['no nodes', 'one node', 'two nodes', 'three nodes', 'four nodes', 'five nodes'];
const parityOf = l => l % 2 ? 'odd' : 'even';

const LAB = {
  title: 'Legendre Polynomial Explorer', mastery: 3, lock: 'explore', stageH: w => w < 500 ? 420 : 300, readoutLines: w => w < 500 ? 3 : 2,
  alt: 'Left: a Legendre polynomial against u from minus one to one. Right: a polar plot of its square against the angle theta.',
  intro: { ask: 'What changes each time ℓ goes up by one? Step ℓ from 0 to 5. Count the zero crossings and compare the left half of the curve with the right half.', button: 'Identify three curves' },
  explore: 'Step through ℓ. Check that the number of nodes equals ℓ, and that the parity alternates between even and odd.',
  bad: 'Count the crossings of zero, not the peaks.',
  items: QUIZ_L.map((l, i) => ({ ask: `Unlabeled curve ${i + 1}: which ℓ is this?`, fields: [{ label: 'ℓ =', options: ['0', '1', '2', '3', '4', '5'], ans: String(l) }], why: `It has ${COUNT[l]} and ${parityOf(l)} parity.` })),
  build(stage) {
    ['line', 'polar'].forEach(id => { const d = make('div', 'leg', stage); d.id = 'leg-' + id; });
    make('style', '', document.head, '#leg-line{float:left;width:58%;height:100%}#leg-polar{float:left;width:42%;height:100%}@media(max-width:500px){.leg{width:100%!important;height:50%!important}}');
    addRange('l', 'Degree ℓ', 0, 5, 1, 1);
  },
  onItem(i) { if (i >= 0 && !isDone()) setVal('l', 0); },               // the parked slider must not hint at the answer
  onReveal(i) { setVal('l', QUIZ_L[i]); },
  hideValue() { return !inIntro() && !isShown(); },
  draw() {
    const hidden = this.hideValue(), l = hidden ? QUIZ_L[quizItem] : val('l'), name = hidden ? 'P_{?}' : `P_{${l}}`;
    const us = Array.from({ length: 401 }, (_, i) => -1 + i / 200);
    const traces = [{ x: us, y: us.map(u => legendre(l, u)), mode: 'lines', line: { color: 'royalblue', width: 3 }, hovertemplate: 'u = %{x:.2f}<br>P = %{y:.2f}<extra></extra>' }];
    if (isShown()) traces.push({ x: legendreNodes(l), y: legendreNodes(l).map(() => 0), mode: 'markers', marker: { size: 11, color: 'darkorange', line: { color: 'black', width: 1 } }, hovertemplate: 'node at u = %{x:.3f}<extra></extra>' });
    quizPlot('leg-line', traces, { title: { text: rich(name + '(u)'), font: { size: 14 }, y: 0.98, yanchor: 'top' }, xaxis: { title: { text: 'u = cos θ', standoff: 6 }, range: [-1.03, 1.03], dtick: 0.5 }, yaxis: { range: [-1.1, 1.1], dtick: 0.5, title: { text: rich(name) } } });
    // Polar plot: distance from the center is |P(cos θ)|², with θ measured from the z axis at the top
    const deg = Array.from({ length: 721 }, (_, i) => i / 2);
    quizPlot('leg-polar', [{ type: 'scatterpolar', theta: deg, r: deg.map(d => legendre(l, Math.cos(d * Math.PI / 180)) ** 2), mode: 'lines', fill: 'toself', fillcolor: 'rgba(218,112,214,0.3)', line: { color: 'purple', width: 2 }, hovertemplate: 'r = %{r:.2f}<extra></extra>' }],
      { title: { text: rich(`|${name}(cos θ)|^{2}`), font: { size: 14 }, y: 0.98, yanchor: 'top' }, margin: { l: 30, r: 30, t: 48, b: 22 }, polar: { bgcolor: 'white', radialaxis: { range: [0, 1], tickvals: [0.5, 1], tickfont: { size: 9 }, angle: 45, tickangle: 45 }, angularaxis: { rotation: 90, direction: 'clockwise', tickvals: [0, 90, 180, 270], ticktext: ['θ = 0', '90°', '180°', '90°'] } } });
    readout(isShown() ? `P_{${l}}(u) = ${FORMULA[l]}. Orange dots: ${COUNT[l]}. Parity: ${parityOf(l)}, (−1)^{${l}} = ${l % 2 ? '−1' : '+1'}. P_{${l}}(1) = 1.`
      : inIntro() ? `P_{${l}}(u) = ${FORMULA[l]}. Every curve ends at 1 when u = 1. How many times does this one cross zero?` : 'A node is a place where the curve crosses zero. The purple shape is the same function, squared and drawn around the z axis.');
  }
};
startQuiz(LAB);
