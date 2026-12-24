---
title: "Surface Code Overhead Calculator"
description: "Calculate the code distance and physical qubit count needed to reach a target logical error rate."
status: built
---

# Surface Code Overhead Calculator

<iframe src="main.html" width="100%" height="610px" scrolling="no"></iframe>

[Run the Surface Code Overhead Calculator MicroSim Fullscreen](main.html){ .md-button .md-button--primary }

## How to Use

Read the error ratio and the target. Enter the smallest odd distance that meets the target and the physical qubits for one logical qubit, then select **Check**. You have two attempts. The error curve then appears and the controls unlock.

- **Code distance d** changes the size of the qubit grid and moves the orange dot.
- **Error ratio** sets the physical error rate divided by the threshold. The distance moves to the first one that meets the target, if there is one.
- **Target error** moves the red line and updates the distance in the same way. **Go to smallest d** jumps to the first distance that meets it.
- **Logical qubits** sets the size of the computer for the total count.
- **Reset** returns to the first target.

## Learning Objective

The learner will calculate the code distance and physical qubit count needed to reach a target logical error rate.

## Model and Limits

The model is \( p_L = 0.1\,(p/p_{th})^{(d+1)/2} \), and each logical qubit uses \( 2d^2-1 \) physical qubits. The prefactor 0.1 is illustrative. Real devices have their own prefactor and scaling, and errors that are linked across many qubits break the model.

The totals leave out the factory qubits that make magic states, and the space needed to move logical qubits. The distance stops at 99. At an error ratio of 1 or more the formula no longer describes protection, and the sim says that no distance helps.

## Lesson Plan

1. Ask students to guess how many physical qubits make one good logical qubit. Record the range of guesses.
2. Students solve the three targets with a calculator and round the distance up to the next odd integer.
3. Compare targets 2 and 3. Ask why running at half the threshold costs about twelve times more qubits than running at one tenth. Then raise the ratio past 1.
4. **Check for mastery:** 3 of 3 targets with the exact distance and count.

## References

- [Chapter 19: Quantum Computing: Qubits, Algorithms, and Barriers](../../chapters/19-quantum-computing-qubits-barriers/index.md)
