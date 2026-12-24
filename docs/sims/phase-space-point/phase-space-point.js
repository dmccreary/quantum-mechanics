// A Point in Phase Space
// CANVAS_HEIGHT: 440
// MicroSim for Quantum Mechanics; paste into the p5.js editor to modify.

let canvasWidth = 700;
const drawHeight = 400;
const controlHeight = 40;
const canvasHeight = drawHeight + controlHeight;

// Same oscillator as the Chapter 1 worked example: m = 1 kg, k = 4 N/m, A = 1 m
const X_MAX = 1;          // amplitude in m
const P_MAX = 2;          // momentum amplitude in kg m/s
const STATE_X = 0.6;      // the plotted state lies on the ellipse:
const STATE_P = 1.6;      // (0.6/1)^2 + (1.6/2)^2 = 1

let motionButton;
let showMotion = false;

function updateCanvasSize() {
  const main = document.querySelector('main');
  canvasWidth = Math.max(300, Math.floor(main.offsetWidth || 700));
}

function setup() {
  updateCanvasSize();
  const canvas = createCanvas(canvasWidth, canvasHeight);
  canvas.parent(document.querySelector('main'));

  motionButton = createButton('Show Motion');
  motionButton.parent(document.querySelector('main'));
  motionButton.position(10, drawHeight + 7);
  motionButton.mousePressed(toggleMotion);

  describePicture();
}

function toggleMotion() {
  showMotion = !showMotion;
  motionButton.html(showMotion ? 'Hide Motion' : 'Show Motion');
  describePicture();
}

function describePicture() {
  let msg = 'Phase space with position x on the horizontal axis and momentum p ' +
    'on the vertical axis. One point at x = 0.6 m, p = 1.6 kg m/s marks the state.';
  if (showMotion) {
    msg += ' The motion is an ellipse through the point, traversed clockwise.';
  }
  describe(msg);
}

function windowResized() {
  updateCanvasSize();
  resizeCanvas(canvasWidth, canvasHeight);
}

function draw() {
  stroke('silver');
  strokeWeight(1);
  fill('aliceblue');
  rect(0, 0, canvasWidth - 1, drawHeight);
  fill('white');
  rect(0, drawHeight, canvasWidth - 1, controlHeight - 1);

  noStroke();
  fill('black');
  textAlign(CENTER, TOP);
  textStyle(BOLD);
  textSize(20);
  text('A Point in Phase Space', canvasWidth / 2, 10);
  textStyle(NORMAL);

  const cx = canvasWidth / 2;
  const cy = 220;
  const halfW = Math.min(canvasWidth / 2 - 30, 260);
  const halfH = 155;
  const sx = halfW / 1.5;     // pixels per m
  const sp = halfH / 2.6;     // pixels per kg m/s

  drawAxes(cx, cy, halfW, halfH, sx, sp);
  if (showMotion) drawMotion(cx, cy, sx, sp);
  drawState(cx + STATE_X * sx, cy - STATE_P * sp, cx, cy);

  noStroke();
  fill('black');
  textSize(canvasWidth < 500 ? 12 : 14);
  textAlign(LEFT, CENTER);
  text(showMotion ? 'The motion is a curve through phase space.'
                  : 'What shape would a mass on a spring generate?',
       125, drawHeight + 2, canvasWidth - 130, controlHeight - 4);
}

function drawAxes(cx, cy, halfW, halfH, sx, sp) {
  stroke('black');
  strokeWeight(1.5);
  fill('black');
  line(cx - halfW, cy, cx + halfW, cy);
  line(cx, cy + halfH, cx, cy - halfH);
  noStroke();
  triangle(cx + halfW + 8, cy, cx + halfW - 2, cy - 5, cx + halfW - 2, cy + 5);
  triangle(cx, cy - halfH - 8, cx - 5, cy - halfH + 2, cx + 5, cy - halfH + 2);

  // tick marks and numbers
  textSize(12);
  for (const v of [-1, 1]) {
    stroke('black');
    line(cx + v * sx, cy - 4, cx + v * sx, cy + 4);
    noStroke();
    textAlign(CENTER, TOP);
    text(v, cx + v * sx + v * 9, cy + 7);
  }
  for (const v of [-2, 2]) {
    stroke('black');
    line(cx - 4, cy - v * sp, cx + 4, cy - v * sp);
    noStroke();
    textAlign(RIGHT, CENTER);
    text(v, cx - 8, cy - v * sp - Math.sign(v) * 9);
  }

  textSize(14);
  textAlign(RIGHT, BOTTOM);
  text('position x (m)', cx + halfW + 8, cy - 8);
  textAlign(LEFT, TOP);
  text('momentum p (kg·m/s)', cx + 10, cy - halfH - 8);
}

function drawMotion(cx, cy, sx, sp) {
  noFill();
  stroke('crimson');
  strokeWeight(3);
  ellipse(cx, cy, 2 * X_MAX * sx, 2 * P_MAX * sp);

  // Arrowheads show the clockwise direction of travel
  noStroke();
  fill('crimson');
  for (const t of [0.25 * PI, 0.75 * PI, 1.25 * PI, 1.75 * PI]) {
    // state at phase t: x = X sin t, p = P cos t
    const px = cx + X_MAX * sin(t) * sx;
    const py = cy - P_MAX * cos(t) * sp;
    const heading = atan2(P_MAX * sin(t) * sp, X_MAX * cos(t) * sx);
    push();
    translate(px, py);
    rotate(heading);
    triangle(9, 0, -6, -7, -6, 7);
    pop();
  }
}

function drawState(px, py, cx, cy) {
  // dashed guides from the point to its two coordinates
  stroke('gray');
  strokeWeight(1);
  drawingContext.setLineDash([5, 5]);
  line(px, py, px, cy);
  line(px, py, cx, py);
  drawingContext.setLineDash([]);

  stroke('white');
  strokeWeight(2);
  fill('blue');
  circle(px, py, 16);

  noStroke();
  fill('blue');
  textSize(14);
  textAlign(LEFT, BOTTOM);
  text('state (x, p)', px + 12, py - 16);
  textSize(12);
  text('(0.6, 1.6)', px + 12, py - 2);
}
