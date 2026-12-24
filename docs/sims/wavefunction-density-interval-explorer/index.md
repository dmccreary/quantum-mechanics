---
title: "Wavefunction Density Interval Explorer"
description: "Calculate the probability that a position lies in an interval, as an area under a probability density"
status: built
---

# Wavefunction Density Interval Explorer

<iframe src="main.html" width="100%" height="545px" scrolling="no"></iframe>

[Run the Wavefunction Density Interval Explorer MicroSim Fullscreen](main.html){ .md-button .md-button--primary }

## How to Use

Estimate the area under the curve between the two dashed lines, type the probability, then select **Check**. The area is shaded and the gauge on the right shows its value. Point at the plot at any time to read the height of the curve.

In free exploration:

- **Density** switches between the box ground state and a Gaussian.
- **Interval start a** and **Interval end b** move the limits. If a is larger than b, the two are swapped.

**Explore freely** unlocks every control at any time, and **Reset** returns to the first question.

## Learning Objective

The learner will calculate the probability that a position lies in an interval, as an area under a probability density, to within 0.02.

## Model and Limits

The box density is \( (2/L)\sin^2(\pi x/L) \) for \( 0 \le x \le L \) and zero outside, drawn with x in units of L. The Gaussian has mean 0 and standard deviation 1 nm. Areas are found by numerical integration. The two densities use different vertical scales, so compare their areas on the gauge and not their heights.

## Lesson Plan

1. Show the box density and ask whether a height of 2 breaks a rule of probability. Discuss what the vertical axis measures.
2. Students estimate each area as average height times width, then commit an answer.
3. Pairs compare challenges 1 and 2 with equal widths in mind: move an interval of width 0.25 L across the box and record how the probability changes.
4. **Check for mastery:** at least 3 of 4 probabilities correct within 0.02 on the first attempt.

## References

- [Chapter 2: Complex Numbers, Probability, and Linear Algebra](../../chapters/02-complex-numbers-probability-linear-algebra/index.md)
