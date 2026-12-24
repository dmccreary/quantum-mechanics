---
title: "CHSH Bell Test Laboratory"
description: "Judge whether simulated coincidence counts violate the CHSH bound, agree with a local model or are inconclusive."
status: built
---

# CHSH Bell Test Laboratory

<iframe src="main.html" width="100%" height="643px" scrolling="no"></iframe>

[Run the CHSH Bell Test Laboratory MicroSim Fullscreen](main.html){ .md-button .md-button--primary }

## How to Use

Each data set shows the angles, the coincidence counts and the correlations E for four pairs of settings. The scale at the bottom shows |S| with bars of 1 and 3 standard errors, next to the local bound of 2. Choose a verdict and select **Check**. The source is then revealed. **Source**, **Trials N** and the four angle sliders set up a new experiment, and **New sample** repeats it with new random numbers. **Explore freely** unlocks the controls at any time, and **Reset** returns to the starting state.

## Learning Objective

The learner will judge whether a set of simulated coincidence data is compatible with a local hidden-variable model, using the CHSH bound and the statistical uncertainty.

## Model and Limits

All data are simulated with random seed 11. The quantum source uses \( E = -\cos(a - b) \). In the local sign model each pair carries a shared hidden angle, and each side answers with the sign of a cosine that depends only on its own setting. This gives \( E = -1 + 2\theta/\pi \), where \( \theta \) is the angle between a and b.

The quantity tested is \( S = E(a,b) - E(a,b') + E(a',b) + E(a',b') \). The standard error uses the correlations of the model. A violation needs an excess over 2 of at least 3 standard errors. A result is inconclusive when the standard error is above 0.2. Detectors are perfect and every pair is counted.

## Lesson Plan

1. Show data set 3, where |S| = 3.5 with only 4 trials per setting. Ask whether this proves a violation. The misconception to surface is that any value above 2 is proof.
2. Students judge all six data sets alone, writing down |S| − 2 divided by the standard error each time.
3. In pairs, students search for the angles with the largest quantum |S|, then for angles where quantum mechanics stays below 2.
4. **Check for mastery:** at least 5 of 6 verdicts correct on the first attempt.

## References

- [Chapter 13: Entanglement, Bell Inequalities, and Decoherence](../../chapters/13-entanglement-bell-decoherence/index.md)
