---
title: "Oscillator Eigenstates and the Classical Limit"
description: "Compare quantum and classical position distributions of an oscillator at low and high quantum numbers"
status: built
---

# Oscillator Eigenstates and the Classical Limit

<iframe src="main.html" width="100%" height="584px" scrolling="no"></iframe>

[Run the Oscillator Eigenstates and the Classical Limit MicroSim Fullscreen](main.html){ .md-button .md-button--primary }

## How to Use

Answer each question before the quantum density appears, then use the unlocked controls to check your reasoning.

- **Level n** steps from 0 to 20.
- **Smoothed density** adds a running average of the quantum density.

The dashed gray curve is the classical density. The red regions lie beyond the classical turning points. The bar chart shows the probability of finding the particle there for every level. **Explore freely** unlocks everything, and **Reset** returns to the first question.

## Learning Objective

The learner will compare quantum and classical position distributions of an oscillator at low and high quantum numbers.

## Model and Limits

The eigenfunctions are \( \psi_n(\xi)=H_n(\xi)e^{-\xi^2/2}/\sqrt{2^n n!\sqrt{\pi}} \), where \( \xi \) is position in oscillator lengths. The turning points are at \( \pm\sqrt{2n+1} \). The classical density is \( 1/(\pi\sqrt{2n+1-\xi^2}) \), averaged over all starting times. It grows without limit at the turning points, so the plot cuts it off there.

The smoothed curve is a running average over a window of width 0.8. The axes rescale with n.

## Lesson Plan

1. Ask where a pendulum is most likely to be found in a photograph taken at a random time. Then ask the same question about the oscillator ground state.
2. Students answer the five questions, one attempt each, and inspect each view after answering.
3. At n = 20, students turn on the smoothed density. Discuss why the raw density never matches the classical curve point by point.
4. **Check for mastery:** at least 4 of 5 correct.

## References

- [Chapter 5: Bound States and the Harmonic Oscillator](../../chapters/05-bound-states-harmonic-oscillator/index.md)
