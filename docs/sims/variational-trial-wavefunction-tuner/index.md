---
title: "Variational Trial Wavefunction Tuner"
description: "Judge which trial wavefunction gives the best ground-state bound for the quartic oscillator and estimate its remaining error"
status: built
---

# Variational Trial Wavefunction Tuner

<iframe src="main.html" width="100%" height="583px" scrolling="no"></iframe>

[Run the Variational Trial Wavefunction Tuner MicroSim Fullscreen](main.html){ .md-button .md-button--primary }

## How to Use

Move **Parameter β** to find the lowest energy of the Gaussian family. Then switch **Trial family** and do the same for the Lorentzian family. The right plot keeps every value you have tried, and the best energies are listed below. Question 1 opens for checking once both searches are done. Then judge the bounds in the last two questions. The exact ground state appears at the end. **Explore freely** unlocks every control at any time, and **Reset** returns the MicroSim to its paused starting state.

## Learning Objective

The learner will judge which trial wavefunction gives the best ground-state bound for the quartic oscillator and estimate its remaining error.

## Model and Limits

The potential is \(V = x^2/2 + 0.1x^4\) in units with \(\hbar = m = \omega = 1\). The Gaussian energy uses the exact formula. The Lorentzian energy is integrated numerically from -20 to 20. The exact state is found on a fine grid and gives 0.559. Wavefunctions are normalized, then drawn on their energy lines with a stretched height. The state error is the length of the difference between the two normalized wavefunctions.

## Lesson Plan

1. Ask whether a clever trial wavefunction could give an energy below the true ground energy. Students defend their answer.
2. Students minimize both families and record the best β and energy for each.
3. Students answer the three questions, then compare the energy error with the state error of the best Gaussian: about 0.2% against 1.4%.
4. **Check for mastery:** 3 of 3 judgment questions correct.

## References

- [Chapter 14: Perturbation, Variational, and WKB Methods](../../chapters/14-perturbation-variational-wkb/index.md)
