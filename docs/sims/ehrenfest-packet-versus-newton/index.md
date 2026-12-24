---
title: "When Does a Packet Behave Classically?"
description: "Judge whether a wave packet's mean position will track the Newtonian trajectory in a given potential"
status: built
---

# When Does a Packet Behave Classically?

<iframe src="main.html" width="100%" height="599px" scrolling="no"></iframe>

[Run the When Does a Packet Behave Classically? MicroSim Fullscreen](main.html){ .md-button .md-button--primary }

## How to Use

Read the potential and the initial packet width, choose **tracks** or **departs**, and select **Check**. Then press **Start** or drag **Run time**. The top plot shows the packet, with a triangle at its mean and an orange dot for a Newtonian particle. The lower graph shows both positions against time, and the gold region is the judged time from 0 to 2. **Potential** and **Width** set up other cases. **Explore freely** unlocks every control at any time, and **Reset** returns the MicroSim to its paused starting state.

## Learning Objective

The learner will judge whether a wave packet's mean position will track the Newtonian trajectory in a given potential.

## Model and Limits

The units have \(m = 1\) and \(\hbar = 0.01\). The packet is a Gaussian centered at \(x = 1\) with zero mean momentum. The width is the standard deviation of the density. The browser solves the Schrödinger equation step by step on a grid of 4096 points. **Tracks** means that the gap stays below 0.2 up to \(t = 2\). The height of the density is rescaled at each moment, and the potential is not drawn to scale.

## Lesson Plan

1. Ask whether Ehrenfest's theorem says that averages always obey Newton's law. Collect answers without comment.
2. Students judge the four cases, using the size of \(V''' \Delta x^2\) as the test, and run each case afterward.
3. Students run case 3 past \(t = 11\) and explain why the agreement ends. Contrast this with the free packet, which spreads and still tracks.
4. **Check for mastery:** at least 3 of 4 cases judged correctly.

## References

- [Chapter 8: Measurement, Time Evolution, and Symmetry](../../chapters/08-measurement-time-evolution-symmetry/index.md)
