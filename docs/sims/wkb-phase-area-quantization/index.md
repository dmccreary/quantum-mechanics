---
title: "WKB Phase Area Quantization"
description: "Solve for bound energies by adjusting E until the classical phase-space integral meets the WKB condition"
status: built
---

# WKB Phase Area Quantization

<iframe src="main.html" width="100%" height="625px" scrolling="no"></iframe>

[Run the WKB Phase Area Quantization MicroSim Fullscreen](main.html){ .md-button .md-button--primary }

## How to Use

Drag **Energy E** until the integral shown in red meets the WKB condition for the target level, then select **Check**. The buttons **E − 0.005** and **E + 0.005** make fine changes, and the arrow keys move the slider by 0.001. You have two attempts for each target. The upper plot shows the potential and its turning points. The lower plot shows the classical curve in phase space, with the area \(\int p\,dx\) in gold. After the targets, **Well** switches between the two wells and three levels are listed for each. **Explore freely** unlocks every control at any time, and **Reset** returns the MicroSim to its paused starting state.

## Learning Objective

The learner will solve for bound energies by adjusting E until the classical phase-space integral meets the WKB condition.

## Model and Limits

The harmonic well uses \(\hbar = m = \omega = 1\), and the bouncer uses \(\hbar = m = g = 1\) with a hard wall at \(x = 0\). The conditions are \((n + \tfrac12)\pi\hbar\) with n from 0, and \((n - \tfrac14)\pi\hbar\) with n from 1. WKB gives the exact energies for the harmonic well. For the bouncer it is an approximation: the lowest exact energy is 1.856, and WKB gives 1.842.

## Lesson Plan

1. Ask what goes on the right-hand side of the condition when one turning point is a hard wall. Surface the idea that it is \(n\pi\hbar\) for every well.
2. Students write the condition for each target first, then adjust E until the integral matches.
3. Students list three levels for each well and compare the spacings: equal in the harmonic well, shrinking in the bouncer.
4. **Check for mastery:** 3 of 3 energies correct within 1%.

## References

- [Chapter 14: Perturbation, Variational, and WKB Methods](../../chapters/14-perturbation-variational-wkb/index.md)
