---
title: "Sequential Measurement Bench"
description: "Calculate the probability and post-measurement state for sequences of projective measurements on a three-state system"
status: built
---

# Sequential Measurement Bench

<iframe src="main.html" width="100%" height="568px" scrolling="no"></iframe>

[Run the Sequential Measurement Bench MicroSim Fullscreen](main.html){ .md-button .md-button--primary }

## How to Use

Read the sequence at the top, work out the probability asked for and select **Check**. The states after each projection and the outcome probabilities then appear. Raise **Simulated runs** to compare the counts with the Born rule. In free mode, build your own chain with **Measure A**, **Measure B** and **Measure C**. **Clear chain** goes back to the initial state. **Explore freely** unlocks every control at any time, and **Reset** returns the MicroSim to its paused starting state.

## Learning Objective

The learner will calculate the probability and post-measurement state for sequences of projective measurements on a three-state system.

## Model and Limits

The system has three states and starts in \((1, 2i, 1)/\sqrt{6}\). Each measurement is ideal: the state is projected, then renormalized. The overall phase has no effect, so it is removed from the numbers shown. Runs are simulated with a random number generator that starts from seed 11, so Reset gives the same results again. The orange bars repeat only the last measurement, given the earlier outcomes. The bench shows the three latest measurements of a longer chain.

## Lesson Plan

1. Ask what the state becomes when a measurement gives a degenerate eigenvalue. Surface the idea that it must drop to one basis vector.
2. Students calculate each of the four probabilities on paper, updating the state at every step, before entering them.
3. Students compare the chains A, B, A and B, C, B in free mode and link the difference to which observables commute.
4. **Check for mastery:** at least 3 of 4 probabilities correct within 0.01.

## References

- [Chapter 8: Measurement, Time Evolution, and Symmetry](../../chapters/08-measurement-time-evolution-symmetry/index.md)
