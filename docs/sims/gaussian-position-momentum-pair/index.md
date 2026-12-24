---
title: "Gaussian Position and Momentum Explorer"
description: "Calculate the mean momentum and momentum spread of a Gaussian wavefunction from its width and phase gradient."
status: built
---

# Gaussian Position and Momentum Explorer

<iframe src="main.html" width="100%" height="583px" scrolling="no"></iframe>

[Run the Gaussian Position and Momentum Explorer MicroSim Fullscreen](main.html){ .md-button .md-button--primary }

## How to Use

Read the width σ and the phase gradient, enter the mean momentum and the momentum spread, then select **Check**. You have two attempts. The momentum plot then appears and the sliders unlock.

- **Width σ** changes the spread of the position density.
- **Phase gradient** changes how fast the real part of ψ oscillates.
- **Explore freely** shows both plots at any time. **Reset** returns to the first question.

## Learning Objective

The learner will calculate the mean momentum and momentum spread of a Gaussian wavefunction from its width and phase gradient, to within 0.05 in units with hbar = 1.

## Model and Limits

The wavefunction is \( \psi(x)=(2\pi\sigma^2)^{-1/4}e^{-x^2/4\sigma^2}e^{ik_0x} \) in units with \( \hbar = 1 \). Its mean position is 0, its mean momentum is \( k_0 \) and its momentum spread is \( 1/(2\sigma) \).

The vertical scale of each plot changes with the width so that the peak stays in view. Compare the widths of the curves, not their heights. The spreads describe the state itself, not errors of an instrument. A Gaussian has the smallest possible product, \( \hbar/2 \). Other shapes give a larger product.

## Lesson Plan

1. Ask whether a narrower packet has a narrower or wider momentum distribution. Collect a vote.
2. Students calculate both numbers for the three packets before the momentum plot appears.
3. In exploration, students change the phase gradient and describe what happens to the position density. The orange curve changes, but the density does not.
4. **Check for mastery:** 3 of 3 packets with both entries within 0.05.

## References

- [Chapter 4: The Wavefunction and the Schrödinger Equation](../../chapters/04-wavefunction-schrodinger-equation/index.md)
