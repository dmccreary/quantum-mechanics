---
title: "Shooting for Allowed Wave Numbers"
description: "Solve a two-point eigenvalue problem by adjusting a trial wave number until the far boundary condition is met"
status: built
---

# Shooting for Allowed Wave Numbers

<iframe src="main.html" width="100%" height="526px" scrolling="no"></iframe>

[Run the Shooting for Allowed Wave Numbers MicroSim Fullscreen](main.html){ .md-button .md-button--primary }

## How to Use

Move the wave number until the far end of the curve sits on zero, then select **Check**. Attempts are unlimited. After two accepted values, predict the number of interior zeros for the third state, then find it.

- **Wave number k** changes the curve. The **k − 0.01** and **k + 0.01** buttons, or the arrow keys, make fine steps.
- **Scale** multiplies the whole curve. The dashed gray curve is the same solution at scale 1.

**Explore freely** unlocks every control at any time, and **Reset** returns to the first question.

## Learning Objective

The learner will solve a two-point eigenvalue problem by adjusting a trial wave number until the far boundary condition is met to within 0.02.

## Model and Limits

The curve solves \( y'' = -k^2 y \) with \( y(0) = 0 \) and starting slope 1, so \( y = \sin(kx)/k \). Energies are for an electron in a box with L = 1 nm: \( E = 0.0381\,k^2 \) in eV. A value of k is accepted within 0.02 of \( n\pi \). The vertical axis rescales so that the curve stays easy to see, so read its numbers when you compare heights.

## Lesson Plan

1. Ask whether a wrong wave number could be fixed by making the wave taller or shorter. Collect predictions.
2. Students find the first two allowed wave numbers and write down k, E and the number of interior zeros for each.
3. Students predict the zeros of the third state from the pattern, test it, then use the scale slider at a wrong k to answer the opening question.
4. **Check for mastery:** all three wave numbers found, with the zero count for n = 3 predicted correctly before solving.

## References

- [Chapter 3: Differential Equations, Fourier Analysis, and Hamiltonian Mechanics](../../chapters/03-differential-equations-fourier-hamiltonian/index.md)
