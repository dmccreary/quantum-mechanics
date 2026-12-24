---
title: "Sensor Noise Scaling Challenge"
description: "Calculate phase uncertainty at the standard quantum limit and the Heisenberg limit."
status: built
---

# Sensor Noise Scaling Challenge

<iframe src="main.html" width="100%" height="568px" scrolling="no"></iframe>

[Run the Sensor Noise Scaling Challenge MicroSim Fullscreen](main.html){ .md-button .md-button--primary }

## How to Use

Read the number of probes, the repetitions and the strategy, then enter the uncertainty in radians. You have two attempts. After the answer, the left plot shows 200 synthetic estimates and the right plot marks your case on the line for its limit. Then the controls open: N moves in powers of ten, ν sets the repetitions, and the checkbox adds independent dephasing. **Explore freely** opens everything at any time, and **Reset** returns to case 1.

## Learning Objective

The learner will calculate phase uncertainty at the standard quantum limit and the Heisenberg limit for a given number of probes and repetitions.

## Model and Limits

Independent probes give \( \sigma = 1/\sqrt{N\nu} \) and fully entangled probes give \( \sigma = 1/(N\sqrt{\nu}) \). The estimates are synthetic: they are drawn from a normal distribution with a fixed seed, which assumes many repetitions and a phase near the steepest point of the fringe. The histogram axis zooms with the spread, so read its labels. With dephasing on, the entangled line is drawn equal to the independent line, following Huelga and coauthors (1997). At most 40 probes are drawn.

## Lesson Plan

1. Ask what happens to the uncertainty when the number of atoms doubles. Many students say that it halves.
2. Students calculate the four cases alone, on paper, before entering each value.
3. In **Explore freely**, students switch to entangled probes and then turn on dephasing. Discuss why entanglement does not always reach the Heisenberg limit.
4. **Check for mastery:** at least 3 of 4 cases correct within 5 percent.

## References

- [Chapter 17: Quantum Sensing: Limits and Methods](../../chapters/17-quantum-sensing-limits-methods/index.md)
