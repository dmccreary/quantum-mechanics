---
title: "Ket, Bra, and Bracket Lab"
description: "Calculate bras, brackets and transition probabilities for two-component complex state vectors"
status: built
---

# Ket, Bra, and Bracket Lab

<iframe src="main.html" width="100%" height="570px" scrolling="no"></iframe>

[Run the Ket, Bra, and Bracket Lab MicroSim Fullscreen](main.html){ .md-button .md-button--primary }

## How to Use

Read the two vectors, choose an answer and select **Check**. The first try is scored. After a wrong answer you may try again as often as you like, without a score.

The first two circles show each vector component as an arrow in the complex plane. After a correct answer, the third circle adds the two products head to tail to build the bracket.

When a question is answered, two sliders unlock:

- **Relative phase** turns only the second component of A.
- **Global phase** turns both components of A together.

**Explore freely** unlocks every control at any time, and **Reset** returns the MicroSim to its starting state.

## Learning Objective

The learner will calculate bras, brackets and transition probabilities for two-component complex state vectors.

## Model and Limits

The inner product is conjugate-linear in the first vector and linear in the second. The vectors are \( A = (3, 4i)/5 \) and \( B = (1, 1)/\sqrt{2} \), chosen for easy arithmetic. They do not describe a specific experiment.

Each circle has radius 1. With relative phase \( \phi \), the probability is \( |\langle B|A\rangle|^2 = (25 + 24\cos\phi)/50 \). It does not depend on the global phase.

## Lesson Plan

1. Ask students to write the bra of \( (3, 4i)/5 \). Collect the answers that forget to conjugate.
2. Students answer the six items in order and read the row-times-column line after each one.
3. In **Explore freely**, pairs turn each phase slider and explain why only one of them changes the probability.
4. **Check for mastery:** at least 5 of 6 items correct on the first attempt.

## References

- [Chapter 7: Hilbert Space, Operators, and Uncertainty](../../chapters/07-hilbert-space-operators-uncertainty/index.md)
