---
title: "Atom Interferometer Gravimeter"
description: "Calculate the phase that gravity writes on a falling atom, and see how free-fall time and noise set the smallest detectable change."
status: built
---

# Atom Interferometer Gravimeter

<iframe src="main.html" width="100%" height="605px" scrolling="no"></iframe>

[Run the Atom Interferometer Gravimeter MicroSim Fullscreen](main.html){ .md-button .md-button--primary }

## How to Use

Calculate the phase for the stated free-fall time T and type it in, for example as `2500` or `2.5e3`. You have two attempts within 5 percent. The phase graph, the fringe and the value of \( \delta g/g \) then appear. **Free-fall time** changes T, **Phase noise** scatters the shots, and **Vibration** adds 0.5 rad of random phase to each shot. **Explore freely** unlocks the controls at any time, and **Reset** returns to the starting state.

## Learning Objective

The learner will calculate the interferometer phase and the smallest detectable change in gravity from the free-fall time and phase noise.

## Model and Limits

The phase is \( \phi = k_{\text{eff}}\, g\, T^2 \) with \( k_{\text{eff}} = 4\pi/(780 \text{ nm}) \) and \( g = 9.81 \) m/s². The smallest change detected in one shot is \( \delta g/g = \sigma_\phi/\phi \).

The paths are schematic. The real separation of the arms is far smaller than the fall. The 40 shots are simulated, and the vibration size is illustrative. With vibration on, the MicroSim combines both noise sources as the square root of the sum of squares. The mass of the atom cancels, so it does not appear.

## Lesson Plan

1. Ask how the phase changes when T doubles. The misconception to surface is that it doubles.
2. Students calculate the phase for the three settings alone. Encourage scaling from the first value.
3. Students switch on vibration and explain why free-falling atoms still need a quiet mirror: the laser phase is measured against it.
4. **Check for mastery:** 3 of 3 phases within 5 percent.

## References

- [Chapter 18: Quantum Sensors: Clocks, Atoms, and Products](../../chapters/18-quantum-sensors-clocks-products/index.md)
