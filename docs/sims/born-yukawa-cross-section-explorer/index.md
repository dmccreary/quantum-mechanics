---
title: "Born Approximation for a Screened Potential"
description: "Predict how the Born cross section for a screened potential changes with beam momentum, screening and sign."
status: built
---

# Born Approximation for a Screened Potential

<iframe src="main.html" width="100%" height="615px" scrolling="no"></iframe>

[Run the Born Approximation for a Screened Potential MicroSim Fullscreen](main.html){ .md-button .md-button--primary }

## How to Use

Commit an answer about the shape of the curve and select **Check**. The curve then changes to show the result, and the old curve stays in orange. The sliders set the beam wave number k, the screening μ, the strength β and the marked angle θ. The triangle shows the momentum transfer q at that angle. **Hold this curve** keeps a copy for comparison, and **Clear held curve** removes it. **Explore freely** unlocks the controls at any time, and **Reset** returns to the starting state.

## Learning Objective

The learner will examine how the angular distribution of Born scattering depends on beam momentum and screening length.

## Model and Limits

Units are \( \hbar = m = 1 \). The potential is \( V(r) = \beta e^{-\mu r}/r \), and the first Born approximation gives

\[ \frac{d\sigma}{d\Omega} = \frac{4\beta^2}{(\mu^2 + q^2)^2}, \qquad q = 2k\sin(\theta/2) \]

The screening length is \( 1/\mu \). The first Born approximation is reliable for weak potentials and high energies, and the MicroSim does not test this. The momentum triangle is drawn at a fixed size, so its shape shows the angle but not the value of k.

## Lesson Plan

1. Ask students to sketch how a particle beam scatters from a screened charge at low and at high energy. Look for sketches that are the same in every direction.
2. Students answer the four questions, each time writing q in terms of θ first.
3. Students hold a curve with μ = 1, change to μ = 0.1 and compare small and large angles.
4. **Check for mastery:** at least 3 of 4 answers correct on the first attempt.

## References

- [Chapter 15: Transitions, Radiation, and Scattering Theory](../../chapters/15-transitions-radiation-scattering/index.md)
