---
title: "Ladder Operator Matrix Element Trainer"
description: "Calculate the final level and coefficient when a product of ladder operators acts on an oscillator state."
status: built
---

# Ladder Operator Matrix Element Trainer

<iframe src="main.html" width="100%" height="596px" scrolling="no"></iframe>

[Run the Ladder Operator Matrix Element Trainer MicroSim Fullscreen](main.html){ .md-button .md-button--primary }

## How to Use

Read the expression from right to left. Choose the final level, or **none** if no state remains, and enter the square of the coefficient. Select **Check**. You have two attempts. The gold marker then climbs or descends one rung for each operator and shows each square-root factor.

- **Replay steps** repeats the motion.
- **Starting level n**, **Apply a**, **Apply a†** and **Clear operators** let you build your own product of up to six operators.
- **Reset** returns to the first question.

## Learning Objective

The learner will calculate the result of a product of ladder operators acting on an oscillator state, giving the final level and the numerical coefficient.

## Model and Limits

The rules are \( a|n\rangle=\sqrt{n}\,|n-1\rangle \), with \( a|0\rangle=0 \), and \( a^\dagger|n\rangle=\sqrt{n+1}\,|n+1\rangle \). The rightmost operator acts first.

The real ladder has no top. The drawing ends at level 6, so the sim ignores a raising operator there. The equal spacing of the rungs matches the equal spacing of the oscillator energies. The marker shows which state remains, not a motion in time.

## Lesson Plan

1. Write \( a a^\dagger|2\rangle \) and \( a^\dagger a|2\rangle \) on the board. Ask whether they are equal.
2. Students complete the eight items, writing each square-root factor before they multiply.
3. Discuss item 3. The result of \( a|0\rangle \) is the number zero, not the ground state. Then use items 5 and 6 to find the commutator.
4. **Check for mastery:** at least 7 of 8 items with both answers exact.

## References

- [Chapter 5: Bound States and the Harmonic Oscillator](../../chapters/05-bound-states-harmonic-oscillator/index.md)
