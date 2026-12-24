---
title: "Spherical Volume Element"
description: "Calculate the size of a small spherical volume element at a given position"
status: built
---

# Spherical Volume Element

<iframe src="main.html" width="100%" height="603px" scrolling="no"></iframe>

[Run the Spherical Volume Element MicroSim Fullscreen](main.html){ .md-button .md-button--primary }

## How to Use

The reference cell sits at r = 1 on the equator. Read the new position and type how many times larger or smaller the new cell is. You have two attempts. After you answer, the cell moves and both cells are shown magnified at the same scale. Then use the sliders:

- **Radius r** moves the cell in or out.
- **Polar angle θ** moves it between the poles.
- **Azimuth φ** turns it around the z axis.

Drag the sphere to rotate it. **Reset** returns to the first question.

## Learning Objective

The learner will calculate the size of a small spherical volume element at a given position.

## Model and Limits

The cell always has the steps Δr = 0.1, Δθ = 10° and Δφ = 10°. Its volume is computed from \( \Delta V \approx r^2 \sin\theta \, \Delta r \, \Delta\theta \, \Delta\phi \), which is accurate for small cells. Lengths are in arbitrary units. The magnified cells are drawn as flat boxes, although real cells have slightly curved faces.

## Lesson Plan

1. Ask students whether equal coordinate steps always enclose equal volumes. Take a vote before opening the MicroSim.
2. Students predict the three factors and check each one.
3. Pairs name the three edges, Δr, r Δθ and r sin θ Δφ, and say which slider changes each edge. Ask why φ changes none of them.
4. **Check for mastery:** at least 2 of 3 factors within 0.05.

## References

- [Chapter 9: Three Dimensions and the Hydrogen Atom](../../chapters/09-three-dimensions-hydrogen-atom/index.md)
