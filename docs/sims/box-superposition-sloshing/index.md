---
title: "Two-State Sloshing in a Box"
description: "Explain why a superposition of two separated solutions has a time-dependent probability density while each solution alone does not"
status: built
---

# Two-State Sloshing in a Box

<iframe src="main.html" width="100%" height="550px" scrolling="no"></iframe>

[Run the Two-State Sloshing in a Box MicroSim Fullscreen](main.html){ .md-button .md-button--primary }

## How to Use

Commit an answer, then use the step buttons to test it.

- **Step forward T/4** and **Step back** move through the five times from 0 to T. After T, the next step starts the period again.
- **State** chooses state 1, state 2 or the equal superposition.

Watch the phase arrows, the density and the left-half probability together. The dashed curve is the density at t = 0. **Explore freely** unlocks every control at any time, and **Reset** returns to the first question.

## Learning Objective

The learner will explain why a superposition of two separated solutions has a time-dependent probability density while each solution alone does not.

## Model and Limits

The model is one electron in a 1 nm box with impenetrable walls. The energies are 0.376 eV and 1.504 eV, so the period is \( T = h/(E_2 - E_1) = 3.67 \) fs. The left-half probability of the equal superposition is \( 1/2 + (4/3\pi)\cos(2\pi t/T) \). The motion on screen is slowed by a very large factor. The phase arrows turn clockwise because each phase factor is \( e^{-iEt/\hbar} \).

## Lesson Plan

1. Ask whether the density of a single energy state oscillates, since its wavefunction has a time factor. Collect votes.
2. Students answer question 1, step state 1 through the period, and describe what turns and what stays fixed.
3. Students answer questions 2 and 3, then explain in two sentences how the relative phase moves the density.
4. **Check for mastery:** 3 of 3 questions correct.

## References

- [Chapter 3: Differential Equations, Fourier Analysis, and Hamiltonian Mechanics](../../chapters/03-differential-equations-fourier-hamiltonian/index.md)
