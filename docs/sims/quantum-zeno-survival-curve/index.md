---
title: "Watched Pot Calculator"
description: "Predict how the survival probability of a driven two-level system changes as more measurements are made."
status: built
---

# Watched Pot Calculator

<iframe src="main.html" width="100%" height="582px" scrolling="no"></iframe>

[Run the Watched Pot Calculator MicroSim Fullscreen](main.html){ .md-button .md-button--primary }

## How to Use

The right chart starts with two known points, for N = 1 and N = 2 measurements. The orange dashed line marks the next N. Choose a survival probability and select **Check**. The left chart then shows the same run in time: the gray dashed curve has one look at the end, the orange lines mark each measurement, and the blue curve restarts at every line. After the three questions, or at any time with **Explore freely**, the slider sets N from 1 to 100. **Reset** returns to the opening state.

## Learning Objective

The learner will infer the trend of the survival probability as the number of intermediate measurements grows.

## Model and Limits

The system starts in state \(g\) and is driven so that it would move fully to \(e\) in time \(T\). The N measurements are ideal, instantaneous and equally spaced, with the last one at \(T\). Survival means finding \(g\) at every measurement, with probability \( \cos^{2N}(\pi/2N) \). Real measurements take time and disturb the system, so the gain stops at some finite rate. The N axis is logarithmic.

## Lesson Plan

1. Ask students whether checking a system more often helps the transition, hurts it or changes nothing. Record the votes. Many expect that watching is passive.
2. Students answer the three questions alone and read the feedback.
3. In **Explore freely**, pairs compare the size of one step in the left chart at N = 4 and N = 10, then explain why more, smaller steps lose less in total.
4. **Check for mastery:** at least 2 of 3 predictions correct.

## References

- [Chapter 8: Measurement, Time Evolution, and Symmetry](../../chapters/08-measurement-time-evolution-symmetry/index.md)
