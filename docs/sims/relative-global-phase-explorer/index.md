---
title: "Relative and Global Phase Explorer"
description: "Predict which phase changes alter the position probabilities of a two-term superposition."
status: built
---

# Relative and Global Phase Explorer

<iframe src="main.html" width="100%" height="536px" scrolling="no"></iframe>

[Run the Relative and Global Phase Explorer MicroSim Fullscreen](main.html){ .md-button .md-button--primary }

## How to Use

Read the new state and predict whether its probability density differs from the gray reference, then select **Check**. The new density, the left-half probability and the two coefficient arrows then appear.

- **Global phase α** turns both coefficient arrows together.
- **Relative phase θ** turns the red arrow away from the blue one.
- **Explore freely** unlocks both phases, in steps of 15°. **Reset** returns to the first question.

## Learning Objective

The learner will distinguish phase changes that alter position probabilities from phase changes that do not, for a two-term superposition.

## Model and Limits

The reference state is \( (\phi_1+\phi_2)/\sqrt{2} \) with \( \phi_n=\sqrt{2}\sin(n\pi x) \) on a box of width 1. The sim draws the state \( (e^{i\alpha}\phi_1+e^{i(\alpha+\theta)}\phi_2)/\sqrt{2} \) at one instant. The left-half probability is \( \tfrac12+\tfrac{4}{3\pi}\cos\theta \).

The two coefficients have equal size. The red arrow is drawn shorter only so that both arrows stay visible when they point the same way.

## Lesson Plan

1. Ask students whether multiplying a state by \( i \) changes any probability. Then ask whether multiplying only the second term by \( i \) does. Record both votes.
2. Students work alone through the six states, one attempt each. They should first factor out any phase shared by both terms.
3. Discuss states 5 and 6. Two misconceptions meet here: that any phase factor changes the probabilities, and that none does because its modulus is 1.
4. **Check for mastery:** at least 5 of 6 correct on the first attempt.

## References

- [Chapter 4: The Wavefunction and the Schrödinger Equation](../../chapters/04-wavefunction-schrodinger-equation/index.md)
