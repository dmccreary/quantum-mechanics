---
title: "Two-Qubit Circuit Predictor"
description: "Distinguish entangled from product output states of short two-qubit circuits by their amplitudes and outcome statistics"
status: built
---

# Two-Qubit Circuit Predictor

<iframe src="main.html" width="100%" height="589px" scrolling="no"></iframe>

[Run the Two-Qubit Circuit Predictor MicroSim Fullscreen](main.html){ .md-button .md-button--primary }

## How to Use

Read the circuit, choose the type of the output state and the set of possible outcomes, and select **Check**. The amplitudes, the product test and a histogram then appear.

- The gate buttons append a gate to the circuit, up to 8 gates.
- **Clear gates** empties the circuit.
- **New 100 shots** repeats the 100 measurements.

**Explore freely** unlocks every control at any time, and **Reset** returns the MicroSim to its starting state.

## Learning Objective

The learner will distinguish entangled from product output states of short two-qubit circuits by their amplitudes and outcome statistics.

## Model and Limits

Outcomes list qubit 1 first. A state is a product exactly when \( c_{00}c_{11} = c_{01}c_{10} \), tested to within \( 10^{-9} \).

The histogram holds synthetic data from a random number generator that starts from seed 23. The gates and measurements have no errors.

## Lesson Plan

1. Ask students whether CNOT always entangles two qubits. Collect examples.
2. Students classify the four circuits, and compute the four amplitudes by hand before each choice.
3. Compare circuits 3 and 4. All four outcomes are equally likely in both, yet neither state is entangled.
4. **Check for mastery:** at least 3 of 4 circuits with both answers correct.

## References

- [Chapter 19: Quantum Computing: Qubits, Algorithms, and Barriers](../../chapters/19-quantum-computing-qubits-barriers/index.md)
