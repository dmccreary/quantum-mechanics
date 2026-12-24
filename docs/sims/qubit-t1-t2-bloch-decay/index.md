---
title: "Qubit Decay on the Bloch Sphere"
description: "Infer the relative sizes of T1 and T2 from the path of a decaying Bloch vector"
status: built
---

# Qubit Decay on the Bloch Sphere

<iframe src="main.html" width="100%" height="639px" scrolling="no"></iframe>

[Run the Qubit Decay on the Bloch Sphere MicroSim Fullscreen](main.html){ .md-button .md-button--primary }

## How to Use

Press **Start** or move the time slider to play a hidden decay. Watch the blue vector and the two plots, then choose the case. You have one attempt. After you answer, the time constants are marked on the plots. In **Explore freely**, use the controls:

- **Time t** moves along the decay.
- **T₁** sets how fast z climbs toward state 0.
- **T₂** sets how fast the transverse length shrinks.

**Reset** returns to the first decay.

## Learning Objective

The learner will infer the relative sizes of T1 and T2 from the path of a decaying Bloch vector.

## Model and Limits

The qubit starts in the equal superposition on the +x axis and relaxes to state 0, the north pole. In the rotating frame \( x = e^{-t/T_2} \), \( y = 0 \) and \( z = 1 - e^{-t/T_1} \). The coherence is \( \rho_{01} = x/2 \). The time constants are illustrative values in µs, not measurements of a real device. The value of \( T_2 \) is never allowed above \( 2T_1 \), because relaxation alone removes coherence at the rate \( 1/(2T_1) \).

## Lesson Plan

1. Ask which part of the density matrix pure dephasing changes. Surface the idea that it changes the populations.
2. Students play each hidden decay, estimate where the transverse length reaches 0.37 and where z reaches 0.63, then choose a case.
3. In Explore, students try to set \( T_2 \) above \( 2T_1 \) and explain why it is not allowed.
4. **Check for mastery:** at least 3 of 4 decays identified.

## References

- [Chapter 13: Entanglement, Bell Inequalities, and Decoherence](../../chapters/13-entanglement-bell-decoherence/index.md)
