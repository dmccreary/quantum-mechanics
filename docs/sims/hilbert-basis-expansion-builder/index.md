---
title: "Functions as Vectors"
description: "Calculate the probability captured by the first N sine-basis components of a state in an infinite square well"
status: built
---

# Functions as Vectors

<iframe src="main.html" width="100%" height="559px" scrolling="no"></iframe>

[Run the Functions as Vectors MicroSim Fullscreen](main.html){ .md-button .md-button--primary }

## How to Use

Read the coefficient formula for the state, square the coefficients with \( n \le 3 \), and type the sum. Select **Check** to commit it. You have two tries for each state, and only the first try counts toward the score.

After you answer, these controls unlock:

- **State** picks the parabola, the equal mix or the flat state.
- **Highest term N** sets how many sine functions are added. The red curve is the partial sum, and each red bar is the probability \( |c_n|^2 \) of one basis function.
- **Log scale for bars** shows small probabilities that are invisible on the plain scale.

**Explore freely** unlocks every control at any time, and **Reset** returns the MicroSim to its starting state.

## Learning Objective

The learner will calculate the probability captured by the first N sine-basis components of a state in an infinite square well.

## Model and Limits

The well has width \( a = 1 \) and basis functions \( u_n = \sqrt{2}\sin(n\pi x) \). The coefficients come from exact formulas, not from numerical fitting. N takes odd values only.

The flat state is not zero at the walls, but every sine function is. Its partial sums therefore overshoot near \( x = 0 \) and \( x = 1 \), even as the norm of the error falls toward zero.

The checker accepts answers within 0.002. For the parabola, the first term alone falls inside this range, so ask students to show both terms.

## Lesson Plan

1. Ask students to guess how many sine functions are needed to copy a parabola. Many expect a large number.
2. Students work through the three states. Watch for students who add the coefficients instead of their squares.
3. Students raise N for each state and compare how fast the error norm falls. Discuss why the flat state is slowest.
4. **Check for mastery:** at least 2 of 3 states correct on the first attempt.

## References

- [Chapter 7: Hilbert Space, Operators, and Uncertainty](../../chapters/07-hilbert-space-operators-uncertainty/index.md)
