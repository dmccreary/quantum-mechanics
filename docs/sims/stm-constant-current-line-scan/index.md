---
title: "Scanning Tunneling Microscope Line Scan"
description: "Interpret STM traces in constant-height and constant-current modes as information about surface height."
status: built
---

# Scanning Tunneling Microscope Line Scan

<iframe src="main.html" width="100%" height="612px" scrolling="no"></iframe>

[Run the Scanning Tunneling Microscope Line Scan MicroSim Fullscreen](main.html){ .md-button .md-button--primary }

## How to Use

In the practice step, press **Start** to sweep the tip over surface A in constant-current mode. Then change **Mode** to constant height and sweep again. Select **Check** to begin the four rounds. In each round the surface is hidden and the trace is shown. Decide which of the three candidate surfaces made it. The surface then appears above the trace. **Explore freely** unlocks everything at any time, and **Reset** returns to the paused starting state.

## Learning Objective

The learner will interpret an STM trace, in both constant-height and constant-current modes, as information about surface height.

## Model and Limits

The surfaces are synthetic rows of ten bumps, 0.30 nm apart. The tunneling current is \( I = I_0 e^{-2\kappa(d - d_0)} \) with \( I_0 = 1.0 \) nA, \( d_0 = 0.50 \) nm and \( \kappa = 10.9 \) per nm. In constant-height mode the tip stays 0.55 nm above the flat baseline.

The gap d is measured straight down, so the finite width of a real tip is ignored. A real STM image depends on electron states near the surface as well as height. The height axis is stretched compared with the horizontal axis.

## Lesson Plan

1. Ask what the tip touches. The misconception to surface is that the tip rides on the atoms.
2. Students run the practice scans and measure the current at the top and at the bottom of a bump. The ratio is about 3.
3. Students complete the four rounds alone. For each one they say whether a larger gap or a lower tip explains position 5.
4. **Check for mastery:** at least 3 of 4 rounds correct on the first attempt.

## References

- [Chapter 16: Quantum Mechanics at Work](../../chapters/16-quantum-mechanics-at-work/index.md)
