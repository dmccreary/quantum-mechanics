---
title: "Ramsey Fringes and Spin Echo"
description: "Differentiate the effects of free evolution time, decoherence and a spin echo on a fringe signal."
status: built
---

# Ramsey Fringes and Spin Echo

<iframe src="main.html" width="100%" height="608px" scrolling="no"></iframe>

[Run the Ramsey Fringes and Spin Echo MicroSim Fullscreen](main.html){ .md-button .md-button--primary }

## How to Use

Press **Start** to run one sequence. The arrows show the phase of 50 spins, the red arrow is their average, and the marker on the time line shows the pulses. Choose a prediction for each change and select **Check**. The change is then applied and the old fringe stays as a gray dotted line. The dashed curve shows the same experiment with the echo switched. **Explore freely** opens all sliders, and **Reset** returns to T = 1 ms with no spread.

## Learning Objective

The learner will differentiate the effects of free evolution time, decoherence and a spin echo pulse on an ensemble's fringe signal.

## Model and Limits

The final population is \( P_e = \tfrac12\left(1 + e^{-T/T_2}\langle\cos 2\pi(\Delta f + \delta_i)T\rangle\right) \). With an echo the phase term is zero. The 50 frequency offsets \( \delta_i \) are synthetic Gaussian values with a fixed seed, scaled to mean zero and unit spread. The pulses are ideal and take no time. Arrow length shows the coherence that random decay has left, as an average. A real spin does not shrink. Changes 2 and 3 use T = 2 ms so that the loss of contrast is easy to see.

## Lesson Plan

1. Ask whether spins that point in different directions have lost their phase. In ensemble dephasing each spin still has a definite phase.
2. Students run the first sequence, then predict the four changes alone.
3. In **Explore freely**, pairs set a spread of 100 Hz and then T₂ = 2 ms, and try the echo on each. Which loss is reversible, and why?
4. **Check for mastery:** at least 3 of 4 predictions correct.

## References

- [Chapter 17: Quantum Sensing: Limits and Methods](../../chapters/17-quantum-sensing-limits-methods/index.md)
