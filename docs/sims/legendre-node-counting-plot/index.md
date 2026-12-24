---
title: "Legendre Polynomial Explorer"
description: "Relate the degree ℓ of a Legendre polynomial to its number of nodes and its parity."
status: built
---

# Legendre Polynomial Explorer

<iframe src="main.html" width="100%" height="594px" scrolling="no"></iframe>

[Run the Legendre Polynomial Explorer MicroSim Fullscreen](main.html){ .md-button .md-button--primary }

## How to Use

Move the ℓ slider from 0 to 5 and count how often the curve on the left crosses zero. The purple shape on the right is the squared function drawn around the z axis. Select **Identify three curves** when you are ready. The slider then hides its value while you name each curve. After you answer, orange dots mark the nodes. **Explore freely** reopens the slider, and **Reset** returns to ℓ = 1.

## Learning Objective

The learner will examine plots of Legendre polynomials to relate ℓ to the number of nodes and the parity.

## Model and Limits

The curves come from the standard recursion for Legendre polynomials on \( -1 \le u \le 1 \), where \( u = \cos\theta \) and \( P_\ell(1) = 1 \). The polar plot shows \( |P_\ell(\cos\theta)|^2 \) without the normalization factor, so its size does not compare probabilities between different ℓ.

## Lesson Plan

1. Show \(P_2\) and ask students for ℓ. Listen for students who count peaks instead of zero crossings.
2. Students step through ℓ and record the number of nodes and the parity for each value.
3. Students identify the three unlabeled curves alone, then explain which feature decided each answer.
4. **Check for mastery:** 3 of 3 curves correct.

## References

- [Chapter 9: Three Dimensions and the Hydrogen Atom](../../chapters/09-three-dimensions-hydrogen-atom/index.md)
