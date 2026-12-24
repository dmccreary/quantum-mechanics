---
title: "Two-Amplitude Phasor Adder"
description: "Calculate the squared modulus of a sum of two complex amplitudes"
status: built
---

# Two-Amplitude Phasor Adder

<iframe src="main.html" width="100%" height="615px" scrolling="no"></iframe>

[Run the Two-Amplitude Phasor Adder MicroSim Fullscreen](main.html){ .md-button .md-button--primary }

## How to Use

Read the two arrows, type a value for the squared modulus of their sum, then select **Check**. You have two attempts. After that, arrow 2 slides to the tip of arrow 1, and the bars compare the separate squares, the interference term and the squared modulus of the sum.

In free exploration:

- **Modulus** sliders change the length of each arrow.
- **Phase** sliders turn each arrow by itself, which changes the interference term.
- **Global rotation** turns both arrows together and changes no readout.

**Explore freely** unlocks every control at any time, and **Reset** returns to the first question.

## Learning Objective

The learner will calculate the squared modulus of a sum of two complex amplitudes from their moduli and phases, to within 0.02.

## Model and Limits

The squared modulus is \( r_1^2 + r_2^2 + 2 r_1 r_2 \cos(\theta_2 - \theta_1) \). Amplitudes have no units. The sketch adds exactly two amplitudes and does not normalize the result, so with large moduli the sum can be more than 1 and is then not a probability. The plane changes scale when the arrows are long.

## Lesson Plan

1. Ask students what two alternatives with amplitudes 0.5 and 0.5 give together. Many will add 0.25 and 0.25. Record the answers.
2. Students work through the four challenges, writing the cross term on paper before typing each value.
3. In free exploration, students set moduli 0.3 and 0.4 and find the results 0.49, 0.25 and 0.01 at relative phases 0°, 90° and 180°. Then they turn the global rotation and explain why no readout changes.
4. **Check for mastery:** 4 of 4 challenges correct within two attempts each.

## References

- [Chapter 2: Complex Numbers, Probability, and Linear Algebra](../../chapters/02-complex-numbers-probability-linear-algebra/index.md)
