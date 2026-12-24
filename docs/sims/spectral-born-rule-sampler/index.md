---
title: "Spectral Decomposition and Measurement Statistics"
description: "Calculate outcome probabilities and the expectation value of a 2×2 observable from its eigenvalues and projectors"
status: built
---

# Spectral Decomposition and Measurement Statistics

<iframe src="main.html" width="100%" height="564px" scrolling="no"></iframe>

[Run the Spectral Decomposition and Measurement Statistics MicroSim Fullscreen](main.html){ .md-button .md-button--primary }

## How to Use

Type the probability of the 4 eV result and the expectation value, then select **Check**. You have two tries for each state. The red dashed lines then show the predictions, and the trials unlock.

- **Start** runs simulated measurements. **Pause** stops them.
- **Trials per run** sets the number of measurements, from 10 to 1000.
- **State ψ** picks another state.

**Explore freely** unlocks every control at any time, and **Reset** returns the MicroSim to its starting state.

## Learning Objective

The learner will calculate outcome probabilities and the expectation value of a 2×2 observable from its eigenvalues and projectors.

## Model and Limits

The observable is \( H = \begin{pmatrix} 2 & 1-i \\ 1+i & 3 \end{pmatrix} \) eV, with eigenvalues 1 eV and 4 eV. Probabilities follow the Born rule, \( P(E) = \langle\psi|P_E|\psi\rangle \).

The measurements are simulated with a random number generator that starts from seed 7, so every class sees the same first run. Each trial uses a fresh copy of the state. Detector errors are not included.

## Lesson Plan

1. Ask students what a single energy measurement on state (1, 0) can read. Many say 2 eV, the expectation value.
2. Students commit both numbers for each state, then run 100 trials.
3. Students compare runs of 10 and 1000 trials, and describe how the running mean settles while each result stays at 1 eV or 4 eV.
4. **Check for mastery:** at least 5 of 6 numbers correct.

## References

- [Chapter 7: Hilbert Space, Operators, and Uncertainty](../../chapters/07-hilbert-space-operators-uncertainty/index.md)
