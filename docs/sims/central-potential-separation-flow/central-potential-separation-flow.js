// Separation of the Central-Force Problem
// CANVAS_HEIGHT: 604
// MicroSim for Quantum Mechanics. Uses Mermaid and ../shared-libs/dom-quiz.js.

const NODES = {      // id: [label, infobox text]
  full: ['Full equation', 'Hψ = Eψ in three variables: r, θ and φ.'],
  radial: ['Radial equation', 'Depends on V(r), ℓ and E.'],
  angular: ['Angular equation', 'Independent of V(r) and E.'],
  azimuthal: ['Azimuthal equation', 'Φ″ = −m^{2}Φ'],
  polar: ['Polar equation', 'Depends on ℓ and m.'],
  condn: ['Condition on n', 'Normalizability as r → ∞ gives discrete E.'],
  condm: ['Condition on m', 'Single-valuedness in φ gives integer m.'],
  condl: ['Condition on ℓ', 'Finiteness at θ = 0 and π gives ℓ ≥ |m|.'] };
const FLOW = `flowchart TD
full --> radial & angular
angular --> azimuthal & polar
radial --> condn
azimuthal --> condm
polar --> condl
` + Object.entries(NODES).map(([id, n]) => `${id}${id.startsWith('cond') ? `(["${n[0]}"])` : `["${n[0]}"]`}`).join('\n');
const RULES_FOR = ['single-valuedness', 'finiteness at the poles', 'normalizability at infinity', 'none: it is simply assumed'], INPUTS = ['potential, ℓ, E', 'ℓ, m', 'm only', 'potential, ℓ, m'];
// Matching item, correct partner, nodes to light up afterward
const PAIRS = [['m', RULES_FOR[0], ['azimuthal', 'condm']], ['ℓ', RULES_FOR[1], ['polar', 'condl']], ['n', RULES_FOR[2], ['radial', 'condn']], ['Radial equation', INPUTS[0], ['radial']], ['Polar equation', INPUTS[1], ['polar']], ['Azimuthal equation', INPUTS[2], ['azimuthal']]];
let openNode = 'full', seen = new Set(['full']);

const LAB = {
  title: 'Separation of the Central-Force Problem', mastery: 5, stageH: w => w < 500 ? 280 : 330, readoutLines: w => w < 500 ? 3 : 2,
  alt: 'Flowchart. The full equation splits into a radial and an angular equation. The angular equation splits into azimuthal and polar equations. Each condition is attached to its equation.',
  intro: { ask: 'Which parts of this problem depend on the force? Select each box to read what it depends on, then start the matching.', button: 'Start matching' },
  explore: 'Select any box to read it. Which boxes would change if the force changed from Coulomb to a spring?',
  bad: 'Ask which variable the boundary condition refers to.',
  items: PAIRS.map(([name, ans], i) => i < 3
    ? { ask: `Which condition quantizes ${name}?`, fields: [{ label: `${name}:`, options: RULES_FOR, ans }], why: NODES[PAIRS[i][2][1]][1] }
    : { ask: `What does the ${name.toLowerCase()} depend on?`, fields: [{ label: `${name}:`, options: INPUTS, ans }], why: i === 3 ? 'It is the only one of the three that contains the force.' : i === 4 ? 'No potential and no energy appear in it.' : 'Φ″ = −m^{2}Φ contains only m.' }),
  build(stage) {
    make('style', '', document.head, `#flow{height:100%} #flow svg{height:100%;width:100%;max-width:100%!important} #flow .node{cursor:pointer} #flow .node :is(rect,path){fill:white!important;stroke:steelblue!important;stroke-width:1.5px!important}
#flow .node.cond :is(rect,path){fill:honeydew!important;stroke:seagreen!important} #flow .node.seen :is(rect,path){stroke-width:3px!important} #flow .node.on :is(rect,path){fill:gold!important;stroke:darkorange!important;stroke-width:3px!important}
#flow .node:focus{outline:none} #flow .node:focus-visible :is(rect,path){stroke:black!important}`);
    const box = make('div', '', stage); box.id = 'flow';
    mermaid.initialize({ startOnLoad: false, theme: 'base', flowchart: { htmlLabels: true, nodeSpacing: 34, rankSpacing: 38, padding: 10, curve: 'linear' }, themeVariables: { fontFamily: 'Arial, Helvetica, sans-serif', fontSize: '16px', lineColor: 'dimgray', primaryTextColor: 'black' } });
    mermaid.render('flowsvg', FLOW).then(({ svg }) => {
      box.innerHTML = svg;
      box.querySelectorAll('.node').forEach(g => {
        const id = Object.keys(NODES).find(k => new RegExp(`-${k}-\\d+$`).test(g.id)); g.dataset.node = id; g.classList.toggle('cond', id.startsWith('cond'));
        g.setAttribute('tabindex', '0'); g.setAttribute('role', 'button'); g.setAttribute('aria-label', NODES[id][0]);
        const open = () => { if (!inIntro() && !isShown()) return; openNode = id; seen.add(id); LAB.draw(); };
        g.addEventListener('click', open); g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
      });
      LAB.draw();
    });
  },
  onReset() { openNode = 'full'; seen = new Set(['full']); },
  onItem(i) { if (i >= 0) openNode = isDone() ? 'full' : null; },
  onExplore() { openNode = openNode || 'full'; },
  draw() {
    const free = inIntro() || isFree(), lit = openNode ? [openNode] : quizAnswered ? PAIRS[quizItem][2] : [];
    document.querySelectorAll('#flow .node').forEach(g => { g.classList.toggle('on', lit.includes(g.dataset.node)); g.classList.toggle('seen', seen.has(g.dataset.node)); });
    readout(openNode ? `${NODES[openNode][0]}: ${NODES[openNode][1]}` + (free ? `\nOpened ${seen.size} of 8 boxes. Thick borders mark boxes you have read.` : '')
      : quizAnswered ? 'The gold color shows where this match comes from. Select any box to read it again.' : 'The boxes are closed while you decide. They open again after you answer.');
  }
};
startQuiz(LAB);
