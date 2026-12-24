---
title: "Energy Outcome Moment Lab"
description: "Calculate the mean and standard deviation of a three-outcome energy distribution"
status: built
---

# Energy Outcome Moment Lab

<iframe src="main.html" width="100%" height="639px" scrolling="no"></iframe>

[Run the Energy Outcome Moment Lab MicroSim Fullscreen](main.html){ .md-button .md-button--primary }

## How to Use

Read the three probabilities, type the mean and the standard deviation, then select **Check**. The red line and arrows then show the calculated mean and spread, and the **Draw** buttons unlock.

- **Draw 1, 10, 100 or 1000** adds that many simulated trials to the histogram and to the lower graph.
- **Weight** sliders, in free exploration, set a new distribution. The weights are rescaled to add to 1, and a change clears the samples.

**Explore freely** unlocks every control at any time, and **Reset** returns to the first question.

## Learning Objective

The learner will calculate the mean and standard deviation of a three-outcome energy distribution to within 0.05 eV.

## Model and Limits

The mean is \( \sum E\,p \), the variance is \( \sum E^2 p \) minus the squared mean, and the standard error is the sample standard deviation divided by \( \sqrt{N} \). The sample standard deviation divides by \( N - 1 \). The samples are synthetic: a pseudorandom generator with seed 2024 makes them, so the same steps give the same samples. If all three weights are 0, nothing can be drawn.

## Lesson Plan

1. Ask whether the mean energy must be one of the three possible energies, and whether more trials make the standard deviation smaller. Collect predictions.
2. Students calculate both values for each of the four distributions before they draw samples.
3. For challenge 1, students draw 10, 100 and 1000 trials and record the standard deviation and the standard error each time. They explain why only the standard error keeps falling.
4. **Check for mastery:** at least 3 of 4 distributions correct on the first attempt.

## References

- [Chapter 2: Complex Numbers, Probability, and Linear Algebra](../../chapters/02-complex-numbers-probability-linear-algebra/index.md)
