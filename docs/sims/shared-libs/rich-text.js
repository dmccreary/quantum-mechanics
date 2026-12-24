// rich-text.js - superscripts and subscripts on a p5.js canvas
//
// Write "^{...}" for a superscript and "_{...}" for a subscript:
//
//   richText('E = kA^{2}/2', 20, 40);
//   richText('E_{n} = -13.6 eV / n^{2}', 20, 70);
//
// Marked text is drawn in a smaller font, shifted up or down from the baseline.
// Markers cannot be nested. A marker without a closing brace is drawn as typed.
//
// richText() uses the current fill, textFont, textStyle and textSize. Like a
// left-top aligned text() call, (x, y) is the top left corner of the first line.
// It breaks lines at "\n" and, when maxWidth is given, wraps between words.
//
// In the p5.js editor, add this file to the sketch and load it in index.html
// before the sketch.

const RICH_SCALE = 0.7;     // size of superscripts and subscripts
const RICH_RAISE = 0.4;     // superscript shift up, as a fraction of text size
const RICH_DROP = 0.2;      // subscript shift down, as a fraction of text size
const RICH_LEADING = 1.25;  // line height, as a fraction of text size

// Split a string into runs: { t: text, m: 0 normal, 1 superscript, -1 subscript }
function parseRich(str) {
  const runs = [];
  const marker = /([\^_])\{([^{}]*)\}/g;
  let last = 0, found;
  while ((found = marker.exec(str)) !== null) {
    if (found.index > last) runs.push({ t: str.slice(last, found.index), m: 0 });
    runs.push({ t: found[2], m: found[1] === '^' ? 1 : -1 });
    last = marker.lastIndex;
  }
  if (last < str.length) runs.push({ t: str.slice(last), m: 0 });
  return runs;
}

// Advance width, including spaces. p5 2.x textWidth() trims them.
function richAdvance(t) {
  return typeof fontWidth === 'function' ? fontWidth(t) : textWidth(t);
}

function richRunWidth(run, size) {
  textSize(run.m === 0 ? size : size * RICH_SCALE);
  const w = richAdvance(run.t);
  textSize(size);
  return w;
}

// Width in pixels of a one-line rich string at the current text size
function richTextWidth(str) {
  const size = textSize();
  return parseRich(str).reduce((w, run) => w + richRunWidth(run, size), 0);
}

// Break one paragraph into lines of runs no wider than maxWidth
function richLines(paragraph, size, maxWidth) {
  // A word may hold several runs, such as "kA^{2}/2"
  const words = [[]];
  parseRich(paragraph).forEach(run => {
    run.t.split(' ').forEach((piece, i) => {
      if (i > 0) words.push([]);
      if (piece) words[words.length - 1].push({ t: piece, m: run.m });
    });
  });
  const space = richRunWidth({ t: ' ', m: 0 }, size);
  const lines = [[]];
  let lineWidth = 0;
  words.forEach((word, i) => {
    const w = word.reduce((sum, run) => sum + richRunWidth(run, size), 0);
    if (i > 0 && maxWidth && lineWidth + space + w > maxWidth && lineWidth > 0) {
      lines.push([]);
      lineWidth = 0;
    } else if (i > 0) {
      lines[lines.length - 1].push({ t: ' ', m: 0 });
      lineWidth += space;
    }
    lines[lines.length - 1].push(...word);
    lineWidth += w;
  });
  return lines;
}

// Draw a rich string with its top left corner at (x, y)
function richText(str, x, y, maxWidth) {
  push();
  const size = textSize();
  textAlign(LEFT, BASELINE);
  let baseline = y + size * 0.8;
  String(str).split('\n').forEach(paragraph => {
    richLines(paragraph, size, maxWidth).forEach(line => {
      let cx = x;
      line.forEach(run => {
        const shift = run.m === 1 ? -RICH_RAISE : run.m === -1 ? RICH_DROP : 0;
        textSize(run.m === 0 ? size : size * RICH_SCALE);
        text(run.t, cx, baseline + size * shift);
        cx += richAdvance(run.t);
      });
      textSize(size);
      baseline += size * RICH_LEADING;
    });
  });
  pop();
}
