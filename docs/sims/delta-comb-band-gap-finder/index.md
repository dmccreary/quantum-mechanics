---
title: "Band and Gap Finder"
description: "Use the Kronig-Penney condition to locate allowed bands and see how barrier strength changes them."
status: built
---

# Band and Gap Finder

<iframe src="main.html" width="100%" height="623px" scrolling="no"></iframe>

[Run the Band and Gap Finder MicroSim Fullscreen](main.html){ .md-button .md-button--primary }

## How to Use

The curve is \( f(z) = \cos z + \beta \sin z / z \), drawn against energy. An orange dot marks one energy. Compare its height with the red dashed lines at +1 and −1, choose **band** or **gap**, and select **Check**. The strip below the plot fills in as you answer. After five energies the full bands are shaded and the β slider opens. **Explore freely** opens it at any time. **Reset** returns to β = 3 with no shading.

## Learning Objective

The learner will examine the Kronig-Penney condition to locate allowed bands and see how barrier strength changes them.

## Model and Limits

An electron moves in one dimension through an endless row of delta-function barriers with spacing \(a = 0.5\) nm. An energy is allowed when \( |f(z)| \le 1 \), where \( E = \hbar^2 z^2 / 2ma^2 \). The plot stops at 8 eV, although the bands continue. Real crystals are three-dimensional, and their atoms are not delta functions.

## Lesson Plan

1. Ask whether a gap means that the electron has too little energy to cross a barrier. The gap at 7 eV lies above two bands, so energy alone cannot be the reason.
2. Students classify the five energies alone.
3. In **Explore freely**, pairs measure the gap above the first band at β = 1, 3 and 10, then set β = 0. Do stronger barriers narrow the gaps or widen them?
4. **Check for mastery:** at least 4 of 5 energies correct.

## References

- [Chapter 8: Measurement, Time Evolution, and Symmetry](../../chapters/08-measurement-time-evolution-symmetry/index.md)
