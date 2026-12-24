---
title: "Unitary Evolution from a Matrix Exponential"
description: "Compare truncated series approximations of a matrix exponential with the exact unitary matrix"
status: built
---

# Unitary Evolution from a Matrix Exponential

<iframe src="main.html" width="100%" height="581px" scrolling="no"></iframe>

[Run the Unitary Evolution from a Matrix Exponential MicroSim Fullscreen](main.html){ .md-button .md-button--primary }

## How to Use

Set the angle and the series order named in the question, commit an answer, then select **Check**. The curves, the table and the bars then compare the exact matrix with the series.

- **Angle θ** sets how far the state has evolved, from 0 to 4π.
- **Series order N** sets the last term kept in the series.

The total probability bars have a scale from 0 to 4. A larger total is marked as off scale, and the table still gives its value. **Explore freely** unlocks every control at any time, and **Reset** returns to the first question.

## Learning Objective

The learner will compare truncated series approximations of exp(−iθσx/2) with the exact unitary matrix, judging which preserve total probability.

## Model and Limits

The exact matrix is \( \cos(\theta/2) I - i \sin(\theta/2) \sigma_x \), acting on the starting state (1, 0). The series keeps the terms \( (-i\theta\sigma_x/2)^n/n! \) up to order N. Its total probability is shown as calculated and is not rescaled to 1. A total other than 1 is an error of the truncated series, not a physical effect.

## Lesson Plan

1. Ask students to sketch the flip probability against the angle. Look for straight lines that rise without limit.
2. Students answer the four questions, setting the angle and the order each time.
3. At θ = 2π, students raise N from 1 to 12 and record when the series total rounds to 1.00. They explain why the exact total never needs this check.
4. **Check for mastery:** at least 3 of 4 questions correct.

## References

- [Chapter 2: Complex Numbers, Probability, and Linear Algebra](../../chapters/02-complex-numbers-probability-linear-algebra/index.md)
