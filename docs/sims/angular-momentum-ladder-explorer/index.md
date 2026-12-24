---
title: "Angular Momentum Ladder Explorer"
description: "Calculate the coefficient produced when a raising or lowering operator acts on a given angular momentum eigenstate"
status: built
---

# Angular Momentum Ladder Explorer

<iframe src="main.html" width="100%" height="560px" scrolling="no"></iframe>

[Run the Angular Momentum Ladder Explorer MicroSim Fullscreen](main.html){ .md-button .md-button--primary }

## How to Use

Read the state and the operator, then type the number that multiplies the new state, in units of ħ. You have one attempt. The marker then moves to the new rung, or shows that no such state exists. In **Explore freely**, use the controls:

- **Quantum number j** sets the number of rungs and resets m to j.
- **Quantum number m** picks the rung.
- **Raise** and **Lower** apply J₊ or J₋ to the present state.

Drag the sphere to rotate it.

## Learning Objective

The learner will calculate the coefficient produced when a raising or lowering operator acts on a given angular momentum eigenstate.

## Model and Limits

The rule is \( J_\pm |j,m\rangle = \hbar\sqrt{j(j+1) - m(m\pm1)}\,|j,m\pm1\rangle \). The coefficient multiplies a normalized state. In Explore, each step starts again from a normalized state, so earlier coefficients are not multiplied together. The sphere is always drawn at the same size. The cone shows allowed directions, not a motion.

## Lesson Plan

1. Ask students what they expect when the top state is raised. Surface the idea that a state with m = j + 1 appears.
2. Students work through the six challenges with the formula in view.
3. In Explore, students climb a whole ladder and record the coefficients. They note where the coefficient is zero and that the cone never closes onto the z axis.
4. **Check for mastery:** at least 5 of 6 correct on the first attempt.

## References

- [Chapter 10: Angular Momentum and Spin](../../chapters/10-angular-momentum-spin/index.md)
