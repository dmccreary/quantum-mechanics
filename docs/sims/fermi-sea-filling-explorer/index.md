---
title: "Fermi Sea Filling Explorer"
description: "Calculate the Fermi energy of an electron gas from its number density, then watch the density of states fill to that level."
status: built
---

# Fermi Sea Filling Explorer

<iframe src="main.html" width="100%" height="571px" scrolling="no"></iframe>

[Run the Fermi Sea Filling Explorer MicroSim Fullscreen](main.html){ .md-button .md-button--primary }

## How to Use

Read the electron density n, calculate the Fermi energy in eV and type it in. You have two attempts within 3 percent. After you commit, the density of states curve fills from zero to \( E_F \), and the readouts show the Fermi temperature \( T_F \) and the degeneracy pressure P. The slider changes the density. **Double n** doubles it and prints the factors for \( E_F \) and P. **Explore freely** unlocks the controls at any time, and **Reset** returns to the starting state.

## Learning Objective

The learner will calculate the Fermi energy and degeneracy pressure of a three-dimensional electron gas from its number density.

## Model and Limits

The model is a free electron gas in three dimensions at zero temperature:

\[ E_F = \frac{\hbar^2}{2m}\left(3\pi^2 n\right)^{2/3}, \qquad P = \tfrac{2}{5}\, n E_F \]

with \( m = 9.109 \times 10^{-31} \) kg. The case with \( n = 8.49 \times 10^{28} \) per m³ is copper. The other two densities are rescaled from it and do not describe real metals. Thermal occupation and the crystal lattice are not modeled.

## Lesson Plan

1. Ask students what energy electrons in a metal have at absolute zero. The misconception to surface is that they all have zero energy.
2. Students calculate \( E_F \) for the copper density alone, then for the other two cases. Encourage scaling from the first answer.
3. Students predict the factors in \( E_F \) and P for a doubled density, then test them with **Double n**. The factors are 1.59 and 3.17.
4. **Check for mastery:** 3 of 3 Fermi energies within 3 percent.

## References

- [Chapter 12: Identical Particles and Atomic Structure](../../chapters/12-identical-particles-atomic-structure/index.md)
