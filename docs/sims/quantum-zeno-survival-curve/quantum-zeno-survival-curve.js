// Watched Pot Calculator (quantum Zeno effect)
// CANVAS_HEIGHT: 578
// MicroSim for Quantum Mechanics. Uses Chart.js and ../shared-libs/dom-quiz.js.

// Chance of finding g at all N measurements, equally spaced over the full transition time T
const survival = N => Math.max(0, Math.cos(Math.PI / (2 * N)) ** (2 * N));
// Chance of having survived so far at time x = t/T: each measurement restarts the cosine
function survivalAt(x, N) { const k = Math.min(N - 1, Math.floor(x * N + 1e-9)); return Math.cos(Math.PI / (2 * N)) ** (2 * k) * Math.cos(Math.PI / 2 * (x - k / N)) ** 2; }
const WHY = 'Each measurement resets the phase of the evolution while the lost probability is only of order 1/N^{2} per interval.';
const ASKED = [4, 10, 100];
let timeChart, countChart;

const LAB = {
  title: 'Watched Pot Calculator', mastery: 2, lock: 'explore', readoutLines: w => w < 500 ? 3 : 2,
  alt: 'Left: chance of still being in state g against time, with the measurement times marked. Right: final survival probability against the number of measurements.',
  stageH: w => w < 500 ? 380 : 270,
  explore: 'Move N from 1 to 100. How quickly does the survival probability approach 1, and what happens to each step in the left chart?',
  items: [
    { ask: 'Will more looking help or hurt the transition? Predict the survival probability for N = 4 measurements.', fields: [{ label: 'Survival:', options: ['0.06', '0.53', '0.25'], ans: '0.53' }], why: WHY },
    { ask: 'Predict the survival probability for N = 10 measurements.', fields: [{ label: 'Survival:', options: ['0.01', '0.50', '0.78'], ans: '0.78' }], why: WHY },
    { ask: 'Predict the survival probability for N = 100 measurements.', fields: [{ label: 'Survival:', options: ['0.00', '0.98', '0.50'], ans: '0.98' }], why: WHY }],
  build(stage) {
    const boxes = [0, 1].map(() => { const d = make('div', 'zeno', stage); return make('canvas', '', d); });
    make('style', '', document.head, '.zeno{position:relative;float:left;width:50%;height:100%}@media(max-width:500px){.zeno{width:100%;height:50%}}');
    const axis = (text, more) => ({ title: { display: true, text, color: 'black' }, ticks: { color: 'dimgray', maxRotation: 0 }, ...more });
    const opts = (title, x) => ({ responsive: true, maintainAspectRatio: false, animation: false, plugins: { legend: { display: false }, tooltip: { filter: i => i.dataset.tip }, title: { display: true, text: title, color: 'black', font: { size: 13 } } }, scales: { x, y: axis('Survival probability', { min: 0, max: 1 }) } });
    timeChart = new Chart(boxes[0], { type: 'line', data: { datasets: [] }, options: opts('During one run', axis('Time t / T', { type: 'linear', min: 0, max: 1 })) });
    countChart = new Chart(boxes[1], { type: 'scatter', data: { datasets: [] }, options: opts('At the end of the run', axis('Number of measurements N (log scale)', { type: 'logarithmic', min: 0.9, max: 110, afterBuildTicks: a => { a.ticks = [1, 2, 4, 10, 20, 50, 100].map(value => ({ value })); }, ticks: { color: 'dimgray', callback: x => String(x) } })) });
    addRange('N', 'Measurements N', 1, 100, 1, 1);
  },
  draw() {
    const free = isFree(), N = free ? val('N') : ASKED[quizItem], shown = isShown();
    // Left: survival during the run. Pale vertical lines are the measurements.
    const curve = n => Array.from({ length: 1001 }, (_, i) => ({ x: i / 1000, y: survivalAt(i / 1000, n) }));
    const line = (data, borderColor, borderWidth, borderDash) => ({ data, borderColor, borderWidth, borderDash, pointRadius: 0, showLine: true, tension: 0 });
    const ticks = []; for (let k = 1; k <= N; k++) ticks.push({ x: k / N, y: 0 }, { x: k / N, y: 1 }, { x: NaN, y: NaN });
    timeChart.data.datasets = [line(curve(1), 'gray', 1.5, [6, 4]), line(ticks, 'navajowhite', N > 40 ? 0.6 : 1.5)];
    if (shown) timeChart.data.datasets.unshift(line(curve(N), 'royalblue', 2.5));
    timeChart.update();
    // Right: only the values already revealed
    const known = [1, 2, ...ASKED.filter((n, i) => free || i < quizItem || (i === quizItem && shown))];
    const sets = [{ data: known.map(n => ({ x: n, y: survival(n) })), backgroundColor: 'royalblue', pointRadius: 6, tip: true, clip: 8 }];
    if (free) {
      sets.unshift({ data: [{ x: N, y: survival(N) }], backgroundColor: 'white', borderColor: 'firebrick', borderWidth: 3, pointRadius: 9, clip: 12, tip: true });
      sets.push(line(Array.from({ length: 100 }, (_, i) => ({ x: i + 1, y: survival(i + 1) })), 'lightsteelblue', 2));
    } else {
      sets.push(line([{ x: N, y: 0 }, { x: N, y: 1 }], 'darkorange', 2, [5, 4]));
      if (shown && !quizRight) sets.push({ data: [{ x: N, y: Number(quizFields[0].el.value) }], pointStyle: 'crossRot', borderColor: 'firebrick', borderWidth: 3, pointRadius: 7, clip: 8 });
    }
    countChart.data.datasets = sets; countChart.update();
    const q = 1 - Math.cos(Math.PI / (2 * N)) ** 2;
    readout('Gray dashed: one look, at the end only. Orange lines: measurement times.' + (shown
      ? ` Blue: N = ${N}, survival ${survival(N).toFixed(3)}. Chance of leaving g in one interval: ${q.toFixed(q < 0.01 ? 5 : 3)}.`
      : ` The orange dashed line marks N = ${N}. Its value appears after you answer.`));
  }
};
startQuiz(LAB);
