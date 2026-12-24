---
title: "Superposition Sloshing and Probability Current"
description: "Explain how the relative phase of two stationary states makes probability density and current oscillate."
status: built
---

# Superposition Sloshing and Probability Current

<iframe src="main.html" width="100%" height="653px" scrolling="no"></iframe>

[Run the Superposition Sloshing and Probability Current MicroSim Fullscreen](main.html){ .md-button .md-button--primary }

## How to Use

Answer each question, then use the unlocked controls to test your answer. **Start** runs the motion at 1 fs per second of real time and **Pause** stops it.

- **Time** moves by hand through two periods.
- **Weight of state 1** sets the mix. A weight of 1 is state 1 alone and 0 is state 2 alone.
- **Box width L** changes both energies, and so the period.

The two arrows show the phase of each term. The red arrow on the density shows the current through the midpoint. **Reset** returns to state 1 alone at time zero.

## Learning Objective

The learner will explain how the relative phase of two stationary states produces oscillating probability density and current.

## Model and Limits

The model is one electron in an infinite well with \( E_n = n^2 \times 0.376\ \text{eV} \times (1.00\ \text{nm}/L)^2 \). The amplitudes are \( \sqrt{w} \) and \( \sqrt{1-w} \). For equal weights the left-half probability is \( \tfrac12+\tfrac{4}{3\pi}\cos(2\pi t/T) \) and the midpoint current is \( \frac{2\pi\hbar}{mL^2}\sin(2\pi t/T) \), with \( T = h/(E_2-E_1) \). Other weights multiply both oscillating terms by \( 2\sqrt{w(1-w)} \).

The motion is slowed by a factor of \( 10^{15} \). The length of the current arrow is relative to the largest current at that box width. The purple phase arrow is drawn slightly short so that both arrows stay visible.

## Lesson Plan

1. Ask whether a sum of two stationary states is stationary. Collect a vote before opening the MicroSim.
2. Students answer question 1, press **Start** and see a turning arrow with a still density. They then answer question 2 and advance to a quarter period.
3. After questions 3 and 4, students change the box width and compare the new period with \( h/(E_2-E_1) \). Ask them to point to the moment when probability flows through the middle.
4. **Check for mastery:** at least 3 of 4 predictions correct.

## References

- [Chapter 4: The Wavefunction and the Schrödinger Equation](../../chapters/04-wavefunction-schrodinger-equation/index.md)
