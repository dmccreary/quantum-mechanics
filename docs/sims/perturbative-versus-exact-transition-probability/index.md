---
title: "Perturbative Versus Exact Driven Transition"
description: "Judge when first order perturbation theory agrees with the exact two-level result within 10 percent."
status: built
---

# Perturbative Versus Exact Driven Transition

<iframe src="main.html" width="100%" height="650px" scrolling="no"></iframe>

[Run the Perturbative Versus Exact Driven Transition MicroSim Fullscreen](main.html){ .md-button .md-button--primary }

## How to Use

Each case gives a drive strength, a detuning and a time. Decide whether first order theory is valid and select **Check**. Both curves then appear with the relative difference at the marked time. The pink region holds probabilities above 1, which are impossible. After six cases, or with **Explore freely**, the three sliders open. **Reset** returns to case 1.

## Learning Objective

The learner will judge for which drive strengths, detunings and times first order perturbation theory agrees with the exact two-level result within 10 percent.

## Model and Limits

The exact curve is the Rabi formula for a two-level system with no decay, in the rotating-wave approximation. First order theory gives \( \omega_1^2 \sin^2(\Delta t/2)/\Delta^2 \), or \( (\omega_1 t/2)^2 \) on resonance. "Valid" means a relative difference of at most 0.10 at the chosen time, so a verdict can change from one moment to the next. The axes rescale between cases, and values above 2.6 are cut off.

## Lesson Plan

1. Ask whether a weak drive is enough to make first order theory safe. Case 6 has a weak drive and still fails.
2. Students judge the six cases alone and compare \( \omega_1 t \) with \( \omega_1/\Delta \) in each.
3. In **Explore freely**, pairs find the longest valid time on resonance at \( \omega_1 = 0.2 \) rad/s. The slider steps give 5.0 s. Then they add detuning and see whether it helps.
4. **Check for mastery:** at least 5 of 6 verdicts correct.

## References

- [Chapter 15: Transitions, Radiation, and Scattering Theory](../../chapters/15-transitions-radiation-scattering/index.md)
