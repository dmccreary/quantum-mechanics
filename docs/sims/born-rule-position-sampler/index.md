---
title: "Born Rule Position Sampler"
description: "Calculate the probability of finding a particle in a stated interval from its wavefunction, to within 0.01"
status: built
---

# Born Rule Position Sampler

<iframe src="main.html" width="100%" height="643px" scrolling="no"></iframe>

[Run the Born Rule Position Sampler MicroSim Fullscreen](main.html){ .md-button .md-button--primary }

## How to Use

Read the state and the shaded interval, enter the probability, then select **Check**. You have two attempts. After you answer, the controls unlock.

- **Sample particles** draws simulated position measurements from the density and builds the histogram. Each run adds one orange dot to the plot of observed fractions.
- **Sample size** sets the number of particles in a run, from 10 to 10000.
- **State**, **Interval start** and **Interval end** change the wavefunction and the shaded region.
- **Explore freely** unlocks everything at any time. **Reset** returns to the first question with no particles.

## Learning Objective

The learner will calculate the probability of finding a particle in a stated interval from its wavefunction, to within 0.01.

## Model and Limits

The box has width 1, so position has no unit and the density is per box width. State A is \( \sqrt{2}\sin(\pi x) \), state B is \( \sqrt{2}\sin(2\pi x) \) and state C is \( \sqrt{30}\,x(1-x) \). The model probability is the exact integral of \( \psi^2 \) over the interval.

The particles are simulated. Each position is drawn independently from the density, as if a newly prepared particle were measured once. Real detectors also have finite resolution and noise, which are left out. The blue band shows one standard deviation of the expected scatter, \( \sqrt{P(1-P)/N} \).

## Lesson Plan

1. Before opening the MicroSim, ask what fraction of measurements of state A lands in the first quarter of the box. Collect the answers of students who say 0.25. They are treating probability as a fraction of the width.
2. Students work through the three questions. They integrate \( \psi^2 \), not \( \psi \), and enter a number before sampling.
3. After each answer, students sample 100 particles five times and then 10000 particles. Ask why no run of 100 gives the model value exactly.
4. **Check for mastery:** 3 of 3 probabilities within 0.01 of the model value.

## References

- [Chapter 4: The Wavefunction and the Schrödinger Equation](../../chapters/04-wavefunction-schrodinger-equation/index.md)
