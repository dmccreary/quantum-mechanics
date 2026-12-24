// Effective Potential and Turning Points (hydrogen)
// CANVAS_HEIGHT: 638
// MicroSim for Quantum Mechanics. Uses Plotly and ../shared-libs/dom-quiz.js.

const RYD = 13.6;                                        // eV
const vEff = (rho, l) => RYD * (-2 / rho + l * (l + 1) / rho ** 2);
// Solve E = V_eff: e ρ² + 2ρ − l(l+1) = 0 with e = E/13.6 < 0. Returns [inner, outer] or null.
function turningPoints(E, l) { const e = -E / RYD, d = 1 - e * l * (l + 1); return d < -1e-9 ? null : [(1 - Math.sqrt(Math.max(0, d))) / e, (1 + Math.sqrt(Math.max(0, d))) / e]; }
const YES = 'has a classically allowed region', NO = 'no bound state possible';
const LEVELS = [[0, -13.6, YES, 'There is no barrier for ℓ = 0.'], [1, -13.6, NO, 'The energy is below the minimum of −6.8 eV.'], [1, -3.4, YES, 'The energy is above the minimum of −6.8 eV.'], [2, -3.4, NO, 'The energy is below the minimum of −2.27 eV.']];

const LAB = {
  title: 'Effective Potential and Turning Points', mastery: 3, lock: 'explore', stageH: w => w < 500 ? 290 : 330, readoutLines: w => w < 500 ? 4 : 2,
  alt: 'Hydrogen effective potential against distance, with a movable energy line. The classically allowed region is shaded where the line lies above the curve.',
  intro: { ask: 'Where could a classical particle of this energy be? Move the energy line and change ℓ. Watch the turning points, where the line meets the curve.', button: 'Judge four cases' },
  explore: 'For each ℓ, lower E until the allowed region disappears. Compare that energy with −13.6/ℓ(ℓ+1) eV.',
  items: LEVELS.map(([l, E, ans, why]) => ({ ask: `ℓ = ${l}, E = ${minus(E.toFixed(1))} eV. Compare the energy line with the curve. What does it tell you?`, fields: [{ label: 'This case:', options: [YES, NO], ans }], why, set: { l, E } })),
  build(stage) { const d = make('div', '', stage); d.id = 'veff'; d.style.height = '100%'; addRange('l', 'Angular momentum ℓ', 0, 4, 1, 1); addRange('E', 'Energy E', -15, -0.5, -3.4, 0.1, 'eV'); },
  draw() {
    const l = val('l'), E = val('E'), L = l * (l + 1), show = inIntro() || isShown(), tp = turningPoints(E, l);
    const rs = Array.from({ length: 500 }, (_, i) => 0.1 * 400 ** (i / 499)), inside = y => Math.max(-20, Math.min(12, y));
    const line = (f, name, color, width, dash) => ({ x: rs, y: rs.map(r => inside(f(r))), name, mode: 'lines', line: { color, width, dash }, hoverinfo: 'skip' });
    const traces = [line(r => -2 * RYD / r, 'Coulomb energy', 'seagreen', 1.5, 'dot')];
    if (l) traces.push(line(r => RYD * L / r ** 2, 'centrifugal term', 'purple', 1.5, 'dash'));
    traces.push(line(r => vEff(r, l), 'V<sub>eff</sub>, their sum', 'royalblue', 3));
    traces.push({ x: [0.1, 40], y: [E, E], name: 'energy E', mode: 'lines', line: { color: 'firebrick', width: 2.5 }, hoverinfo: 'skip' });
    const shapes = [], notes = [];
    if (show && tp) {
      const a = Math.max(0.1, tp[0]), b = Math.min(40, tp[1]);
      shapes.push({ type: 'rect', layer: 'below', x0: a, x1: b, yref: 'paper', y0: 0, y1: 1, fillcolor: 'moccasin', line: { width: 0 } });
      const pts = tp.filter((r, i) => r >= 0.1 && r <= 40 && (i || l));
      traces.push({ x: pts, y: pts.map(() => E), mode: 'markers', showlegend: false, marker: { size: 11, color: 'darkorange', line: { color: 'black', width: 1 } }, hovertemplate: 'turning point ρ = %{x:.2f}<extra></extra>' });
    }
    if (l && show) notes.push({ x: Math.log10(L), y: -RYD / L, text: `minimum ${minus((-RYD / L).toFixed(2))} eV at ρ = ${L}`, showarrow: true, arrowhead: 2, ax: 0, ay: 34, bgcolor: 'white', font: { color: 'royalblue' } });
    quizPlot('veff', traces, { shapes, annotations: notes, showlegend: true, legend: { orientation: 'h', x: 0, y: 1.02, yanchor: 'bottom', font: { size: 11 }, itemclick: false, itemdoubleclick: false }, margin: { t: quizWide() < 500 ? 44 : 28 },
      xaxis: { type: 'log', range: [-1, Math.log10(40)], tickvals: [0.1, 0.2, 0.5, 1, 2, 5, 10, 20, 40], title: { text: 'Distance ρ = r/a<sub>0</sub> (log scale)', standoff: 6 } }, yaxis: { range: [-17, 9], title: { text: 'Energy (eV)' } } });
    const f = r => r.toFixed(2);
    readout(!show ? 'A bound state needs some region where E lies above V_{eff}. The shading appears after you answer.'
      : !tp ? `No turning points: E = ${minus(E.toFixed(1))} eV is below the minimum of V_{eff}, ${minus((-RYD / L).toFixed(2))} eV. No bound state with ℓ = ${l} can have this energy.`
      : `Shaded: classically allowed, where E ≥ V_{eff}. ` + (l ? `Turning points at ρ = ${f(tp[0])} and ${f(tp[1])}` : `ℓ = 0 has no inner turning point. The outer one is at ρ = ${f(tp[1])}`) + (tp[1] > 40 ? ', beyond the right edge.' : '.') + (l ? ' The purple term is kinetic energy of angular motion, not a new force.' : ''));
  }
};
startQuiz(LAB);
