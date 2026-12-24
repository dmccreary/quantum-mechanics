---
title: "Bloch Sphere Spin State Explorer"
description: "Interpret a point on the Bloch sphere as a spin state with stated measurement probabilities along x, y and z"
status: built
---

# Bloch Sphere Spin State Explorer

<iframe src="main.html" width="100%" height="564px" scrolling="no"></iframe>

[Run the Bloch Sphere Spin State Explorer MicroSim Fullscreen](main.html){ .md-button .md-button--primary }

## How to Use

Look at the arrow on the sphere and choose the matching spinor. You have one attempt. After you answer, the amplitudes and the three probabilities appear. In **Explore freely**, use the controls:

- **Polar angle θ** moves the state between the poles.
- **Azimuth φ** turns the state around the z axis.
- **Show orthogonal state** draws the state with zero overlap in red.

Drag the sphere to rotate it.

## Learning Objective

The learner will interpret a point on the Bloch sphere as a spin state with stated measurement probabilities along x, y and z.

## Model and Limits

The state is \( \cos(\theta/2)|\uparrow\rangle + e^{i\phi}\sin(\theta/2)|\downarrow\rangle \). The probability of the plus result along axis k is \( (1 + r_k)/2 \), where \( r_k \) is the component of the arrow. Only pure states are shown, so the arrow always has length 1. The global phase is not shown, because it changes no measurement. The answer options use a fixed shuffle, so every student sees the same set.

## Lesson Plan

1. Ask students to draw two orthogonal spin states. Many will draw arrows at right angles.
2. Students match the six points to spinors.
3. In Explore, students fix θ, change φ and record which probabilities change. They then predict the orthogonal state and check that it is on the opposite side of the sphere.
4. **Check for mastery:** at least 5 of 6 correct on the first attempt.

## References

- [Chapter 10: Angular Momentum and Spin](../../chapters/10-angular-momentum-spin/index.md)
