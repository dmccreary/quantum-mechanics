---
title: "Expected Value Break-Even Explorer"
description: "Judge which of two projects to fund by comparing expected values and the probability at which the ranking reverses."
status: built
---

# Expected Value Break-Even Explorer

<iframe src="main.html" width="100%" height="614px" scrolling="no"></iframe>

[Run the Expected Value Break-Even Explorer MicroSim Fullscreen](main.html){ .md-button .md-button--primary }

## How to Use

Read the two project cards and answer the three questions in order. The values stay hidden until you answer, and the chart then marks them. After each answer the four sliders open: the quantum success chance, payoff and delay, and the discount rate that applies to both projects. The red dot marks zero expected value and the orange line marks where the ranking reverses. **Reset** returns to the starting inputs.

## Learning Objective

The learner will judge which of two projects to fund by comparing expected values and the probability at which the ranking reverses.

## Model and Limits

Expected value is \( pV/(1+r)^t - C \), with a cost of 10 million for each project. All inputs are illustrative. The model has one payoff at one time and no partial success, and it ignores the spread of outcomes. The sensing project has a fixed chance of 50%, payoff of 30 million and delay of 4 years. Values that differ by less than 0.05 million are reported as equal.

## Lesson Plan

1. Ask whether a payoff of 200 million justifies a 2% chance. Collect reasons before any calculation.
2. Students answer the three questions alone.
3. In **Explore freely**, pairs change the delay from 10 to 15 years and record how the break-even moves. Then they compare break-even with the point where the ranking reverses. Why is a positive expected value not enough?
4. **Check for mastery:** 3 of 3 correct.

## References

- [Chapter 20: The Economics of Quantum Computing: Testing the Claims](../../chapters/20-economics-of-quantum-computing/index.md)
