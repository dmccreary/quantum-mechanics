---
title: "Shooting Method Eigenvalue Lab"
description: "Execute a bracketing search with the shooting method to find the three lowest energies of a symmetric potential."
status: built
---

# Shooting Method Eigenvalue Lab

<iframe src="main.html" width="100%" height="699px" scrolling="no"></iframe>

[Run the Shooting Method Eigenvalue Lab MicroSim Fullscreen](main.html){ .md-button .md-button--primary }

## How to Use

Raise the **Trial energy** slowly and watch the tail of the trial solution. When the tail flips from positive to negative, or back, an eigenvalue lies between the two energies.

1. Select **Set low end** on one side of the flip and **Set high end** on the other side.
2. Select **Try midpoint**. Compare the sign of the tail with the two ends, then move the end that has the same sign.
3. Repeat until the bracket is narrower than 0.01.
4. Change **Start** to odd to find the odd states.

Enter three energies with their parity and select **Check**. You have two submissions for each potential. The two colored rows record the sign of the tail at every energy you have tried. With the slider selected, each arrow key press moves the energy by 0.001.

## Learning Objective

The learner will execute a bracketing search with the shooting method to find the three lowest energies of a symmetric potential to within 0.01.

## Model and Limits

The sim steps \( \psi'' = (2V(x)-\varepsilon)\psi \) from \( x=0 \) to \( x=5 \) in 1000 equal steps with a three-point formula. Even solutions start with \( \psi(0)=1 \) and \( \psi'(0)=0 \). Odd solutions start with \( \psi(0)=0 \) and \( \psi'(0)=1 \). The curves are not normalized and are clipped at 5.

Answers are compared with values computed by the same method with 4000 steps. The wall at \( x=5 \) replaces infinity, which shifts levels near \( \varepsilon=15 \) by up to about 0.01.

## Lesson Plan

1. Ask whether the equation has a solution at \( \varepsilon=0.5 \). Students see that it does, but that its tail diverges.
2. Demonstrate one bracket of the oscillator between 0.9 and 1.1. Students then bisect it themselves.
3. Students finish the oscillator, then the quartic and double wells. Ask why an even start alone skips states and how the node count shows it.
4. **Check for mastery:** all three energies within 0.01, with the correct parity, for each of the three potentials. For a short class, use one potential.

## References

- [Chapter 5: Bound States and the Harmonic Oscillator](../../chapters/05-bound-states-harmonic-oscillator/index.md)
