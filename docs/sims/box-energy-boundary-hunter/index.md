---
title: "Boundary Conditions Select the Energy"
description: "Infer the rule for the allowed energies of a box by finding which trial energies satisfy both boundary conditions."
status: built
---

# Boundary Conditions Select the Energy

<iframe src="main.html" width="100%" height="598px" scrolling="no"></iframe>

[Run the Boundary Conditions Select the Energy MicroSim Fullscreen](main.html){ .md-button .md-button--primary }

## How to Use

Move the **Trial energy** slider and watch the right end of the curve. When the end lands on zero, select **Check** to record the energy. A miss does not count against you. Use the arrow keys for steps of 0.1.

After three energies are recorded, the slider locks and you predict the fourth. You have two attempts. Then move the slider to test the prediction. **Explore freely** opens the whole range at once, and **Reset** clears the recorded levels.

## Learning Objective

The learner will infer the rule for the allowed energies of a box from which trial energies satisfy both boundary conditions.

## Model and Limits

The curve is \( \psi(x)=\sin(\pi x\sqrt{E/E_1}) \), which starts at zero on the left wall for every energy. It is not normalized. The right wall condition counts as met when \( |\psi(1)| \le 0.02 \). On the slider grid this happens only at 1, 4, 9 and 16.

For an electron in a box of width 1.00 nm, \( E_1 = 0.376 \) eV. While you record the first three levels, the search stops at 12 so that the fourth level stays hidden.

## Lesson Plan

1. Ask whether the time-independent equation has a solution at \( E = 2.5E_1 \). Students open the MicroSim and see that a solution exists, but it fails at the right wall.
2. Students find and record the three lowest allowed energies and note the node count of each.
3. Before the prediction, ask students to compare the gaps between levels. Surface the ideas that levels are equally spaced and that \( n = 0 \) is a state.
4. **Check for mastery:** three energies recorded and the fourth predicted within 0.2 of 16.

## References

- [Chapter 4: The Wavefunction and the Schrödinger Equation](../../chapters/04-wavefunction-schrodinger-equation/index.md)
