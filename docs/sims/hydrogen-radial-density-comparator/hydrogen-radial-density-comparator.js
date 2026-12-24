// Radial Wavefunction Explorer (hydrogen)
// CANVAS_HEIGHT: 624
// MicroSim for Quantum Mechanics. Uses Plotly and ../shared-libs/dom-quiz.js.

// Normalized radial functions with r in units of a and R in units of a^(-3/2).
// peak = most probable r, mean = average r, zeros = radial nodes (r = 0 not counted)
const s3 = Math.sqrt(3), STATES = {
  '1s': { R: r => 2 * Math.exp(-r), zeros: [], peak: 1, mean: 1.5 },
  '2s': { R: r => (2 - r) * Math.exp(-r / 2) / (2 * Math.sqrt(2)), zeros: [2], peak: 3 + Math.sqrt(5), mean: 6 },
  '2p': { R: r => r * Math.exp(-r / 2) / (2 * Math.sqrt(6)), zeros: [], peak: 4, mean: 5 },
  '3s': { R: r => 2 / (81 * s3) * (27 - 18 * r + 2 * r * r) * Math.exp(-r / 3), zeros: [4.5 - 1.5 * s3, 4.5 + 1.5 * s3], peak: 13.074, mean: 13.5 },
  '3p': { R: r => 8 / (27 * Math.sqrt(6)) * r * (1 - r / 6) * Math.exp(-r / 3), zeros: [6], peak: 12, mean: 12.5 },
  '3d': { R: r => 4 / (81 * Math.sqrt(30)) * r * r * Math.exp(-r / 3), zeros: [], peak: 9, mean: 10.5 } };
const NAMES = Object.keys(STATES);

const LAB = {
  title: 'Radial Wavefunction Explorer', mastery: 3, lock: 'explore', stageH: w => w < 500 ? 330 : 350, readoutLines: w => w < 500 ? 4 : 2,
  alt: 'Top: radial wavefunction R against distance. Bottom: radial probability density P against distance. One or two hydrogen states are drawn.',
  intro: { ask: 'Why do these two curves peak in different places? View any one state in both plots before you compare states.', button: 'Compare states' },
  explore: 'Choose two states with the same n, then two with the same ℓ. Compare the nodes, the peaks and the mean radii.',
  items: [
    { ask: 'Which has the larger mean radius, 2s or 2p? Only 2s is drawn.', fields: [{ label: 'Larger mean radius:', options: ['2s', '2p', 'they are equal'], ans: '2s' }], why: 'At fixed n, the lower ℓ has the larger mean radius: 6.0a against 5.0a.', set: { A: '2s', B: '2p' } },
    { ask: 'Which has more radial nodes, 3s or 3d? Only 3d is drawn.', fields: [{ label: 'More radial nodes:', options: ['3s', '3d', 'they are equal'], ans: '3s' }], why: 'The number of radial nodes is n − ℓ − 1: 2 for 3s and 0 for 3d.', set: { A: '3d', B: '3s' } },
    { ask: 'For which state is R nonzero at r = 0, 2s or 2p? Only 2p is drawn.', fields: [{ label: 'R is nonzero at r = 0 for:', options: ['2s', '2p', 'both'], ans: '2s' }], why: 'Only ℓ = 0 states reach the nucleus.', set: { A: '2p', B: '2s' } },
    { ask: 'Where does P for 1s peak? Only R is drawn.', fields: [{ label: 'P peaks at:', options: ['r = 0', 'r = a', 'r = 1.5a'], ans: 'r = a' }], why: 'R is largest at the origin, but the r^{2} factor in P vanishes there.', set: { A: '1s', B: 'none' } }],
  build(stage) { const d = make('div', '', stage); d.id = 'radial'; d.style.height = '100%'; addChoice('A', 'State 1 (blue):', NAMES, '1s'); addChoice('B', 'State 2 (orange):', ['none', ...NAMES], 'none'); },
  onExplore() { if (val('B') === 'none') { setVal('A', '2s'); setVal('B', '2p'); } },
  onItem() { if (isDone()) { setVal('A', '2s'); setVal('B', '2p'); } },
  draw() {
    const show = isShown(), hideP = !inIntro() && !show && quizItem === 3, second = val('B'), traces = [], shapes = [], notes = [];
    const picks = [[val('A'), 'royalblue', 'solid']]; if ((show || inIntro()) && second !== 'none' && second !== val('A')) picks.push([second, 'darkorange', 'dash']);
    const rs = Array.from({ length: 601 }, (_, i) => i / 20); let top = 0, rMin = 0, rMax = 0;
    picks.forEach(([name, color, dash], k) => {
      const s = STATES[name], Rs = rs.map(s.R), Ps = rs.map((r, i) => (r * Rs[i]) ** 2); top = Math.max(top, ...Ps); rMin = Math.min(rMin, ...Rs); rMax = Math.max(rMax, ...Rs);
      traces.push({ x: rs, y: Rs, name, mode: 'lines', line: { color, width: 3, dash }, hovertemplate: name + ': R = %{y:.3f}<extra></extra>' });
      if (!hideP) traces.push({ x: rs, y: Ps, yaxis: 'y2', name, showlegend: false, mode: 'lines', line: { color, width: 3, dash }, hovertemplate: name + ': P = %{y:.3f}<extra></extra>' });
      if (show) {
        traces.push({ x: s.zeros, y: s.zeros.map(() => 0), mode: 'markers', showlegend: false, marker: { size: 10, color: 'white', line: { color, width: 3 } }, hovertemplate: 'node at r = %{x:.2f}a<extra></extra>' });
        traces.push({ x: [s.peak], y: [(s.peak * s.R(s.peak)) ** 2], yaxis: 'y2', mode: 'markers', showlegend: false, marker: { size: 11, color, line: { color: 'black', width: 1 } }, hovertemplate: 'peak at r = %{x:.2f}a<extra></extra>' });
        shapes.push({ type: 'line', x0: s.mean, x1: s.mean, yref: 'y2 domain', y0: 0, y1: 1, line: { color, width: 1.5, dash: 'dot' } });
      }
    });
    if (hideP) notes.push({ xref: 'paper', x: 0.5, yref: 'y2 domain', y: 0.5, text: 'P appears after you answer', showarrow: false, font: { color: 'dimgray', size: 14 } });
    const pad = (rMax - rMin) * 0.07;
    quizPlot('radial', traces, { shapes, annotations: notes, showlegend: true, legend: { x: 0.99, xanchor: 'right', y: 0.98, bgcolor: 'white', bordercolor: 'silver', borderwidth: 1, itemclick: false, itemdoubleclick: false }, margin: { l: 58, t: 8 },
      xaxis: { range: [0, 30], dtick: 5, anchor: 'y2', title: { text: 'Distance r/a', standoff: 6 } },
      yaxis: { domain: [0.54, 1], range: [rMin - pad, rMax + pad], title: { text: 'R (a<sup>−3/2</sup>)' } }, yaxis2: { domain: [0, 0.46], range: [0, (top || 0.55) * 1.12], showticklabels: !hideP, title: { text: 'P = r<sup>2</sup>R<sup>2</sup> (1/a)' } } });
    const say = n => `${n}: ${STATES[n].zeros.length} radial node${STATES[n].zeros.length === 1 ? '' : 's'}, most probable r = ${STATES[n].peak.toFixed(2)}a, mean r = ${STATES[n].mean.toFixed(1)}a.`;
    readout(show ? picks.map(p => say(p[0])).join('\n') + (picks.length < 2 ? '\n' : ' ') + 'Dotted line: mean radius.' : inIntro() ? 'Top: R, the radial wavefunction. Bottom: P = r^{2}R^{2}, the chance per unit distance of finding the electron at radius r.' : 'The second state, the nodes, the peaks and the mean radii appear after you answer.');
  }
};
startQuiz(LAB);
