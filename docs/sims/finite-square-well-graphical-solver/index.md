---
title: "Finite Square Well Graphical Solver"
description: "Calculate the number of bound states of a finite square well from its depth and width"
status: built
---

# Finite Square Well Graphical Solver

<iframe src="main.html" width="100%" height="623px" scrolling="no"></iframe>

[Run the Finite Square Well Graphical Solver MicroSim Fullscreen](main.html){ .md-button .md-button--primary }

## How to Use

Read the depth and half width, enter \( z_0 \) and the number of bound states, then select **Check**. You have two attempts. The curves, crossings and energy levels then appear.

- **Depth** and **Half width a** change the well. A deeper or wider well has a larger \( z_0 \) and more crossings.
- **Show infinite-well levels** adds the levels of an infinite well of the same width as purple dashes.
- **Explore freely** unlocks the sliders. **Reset** returns to the first well.

## Learning Objective

The learner will calculate the number of bound states of a finite square well from its depth and width.

## Model and Limits

The model is one electron in a one-dimensional well of depth \( V_0 \) between \( -a \) and \( a \), with \( m = 9.109\times10^{-31} \) kg and \( z_0 = a\sqrt{2mV_0}/\hbar \). The sim solves \( \tan z = \sqrt{(z_0/z)^2-1} \) for even states and \( -\cot z = \sqrt{(z_0/z)^2-1} \) for odd states by bisection. Each energy is \( \hbar^2z^2/2ma^2 \) above the bottom of the well.

The energy axis is rescaled to the depth of the well. Curves above 6 are cut off, so the crossing of the lowest state can lie above the plot in a deep well. An orange arrow at the top marks it, and its level is still listed.

## Lesson Plan

1. Ask whether a well can be too shallow to hold any bound state. Collect a vote.
2. Students calculate \( z_0 \) for the three wells with SI units and count the intervals of width \( \pi/2 \) that begin below it.
3. In exploration, students find the smallest \( z_0 \) that gives a second state. They then show the infinite-well levels and explain why every finite-well level lies lower.
4. **Check for mastery:** 3 of 3 wells with \( z_0 \) within 0.1 and the exact count.

## References

- [Chapter 5: Bound States and the Harmonic Oscillator](../../chapters/05-bound-states-harmonic-oscillator/index.md)
