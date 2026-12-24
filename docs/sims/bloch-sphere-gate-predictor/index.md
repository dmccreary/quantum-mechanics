---
title: "Bloch Sphere Gate Predictor"
description: "Calculate the probability of measuring 0 after a sequence of single-qubit gates applied to the state 0"
status: built
---

# Bloch Sphere Gate Predictor

<iframe src="main.html" width="100%" height="548px" scrolling="no"></iframe>

[Run the Bloch Sphere Gate Predictor MicroSim Fullscreen](main.html){ .md-button .md-button--primary }

## How to Use

Read the gate sequence, choose the chance of reading 0 and select **Check**. The gates then act one at a time on the sphere. The purple line is the axis of the current gate.

- **Start** repeats the sequence, and **Pause** stops it.
- **Add X**, **Add Z**, **Add H** and **Add T** append a gate, up to 10 gates.
- **Clear gates** returns the qubit to state 0.

**Explore freely** unlocks every control at any time, and **Reset** returns the MicroSim to its starting state.

## Learning Objective

The learner will calculate the probability of measuring 0 after a sequence of single-qubit gates applied to the state 0.

## Model and Limits

The amplitudes are computed from the gate matrices. The sphere shows the same steps as rotations: 180 degrees for X, Z and H, and 45 degrees for T. During a turn, the amplitudes and probabilities show the last completed gate.

The probability \( P(0) \) depends only on the height of the arrow. The sphere does not show the global phase. The gates are perfect, with no noise.

## Lesson Plan

1. Ask students what two Hadamard gates in a row do. Many expect the qubit to become more random.
2. Students predict \( P(0) \) for the five sequences and check each one with matrices.
3. Compare H, Z, H with H, T, H. Have students explain how a phase in the middle changes the final probability.
4. **Check for mastery:** at least 4 of 5 sequences correct on the single attempt.

## References

- [Chapter 19: Quantum Computing: Qubits, Algorithms, and Barriers](../../chapters/19-quantum-computing-qubits-barriers/index.md)
