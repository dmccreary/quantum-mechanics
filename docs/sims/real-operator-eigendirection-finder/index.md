---
title: "Linear Operator and Eigenvector Explorer"
description: "Examine how a 2×2 real operator moves unit vectors in order to locate its eigendirections and eigenvalues"
status: built
---

# Linear Operator and Eigenvector Explorer

<iframe src="main.html" width="100%" height="634px" scrolling="no"></iframe>

[Run the Linear Operator and Eigenvector Explorer MicroSim Fullscreen](main.html){ .md-button .md-button--primary }

## How to Use

Turn the blue input vector with **Input angle θ** and watch the orange output. When both arrows lie on one line, select **Record this angle**. Opposite directions count too. If no such angle exists, select **No real eigenvector**. **Clear list** empties your list.

Select **Check** to submit the list. You have one retry for each operator. The eigendirections, eigenvalues and a note then appear, and the **Operator** menu unlocks. **Explore freely** unlocks every control at any time, and **Reset** returns the MicroSim to its starting state.

## Learning Objective

The learner will examine how a 2×2 real operator moves unit vectors in order to locate its eigendirections and eigenvalues.

## Model and Limits

The input is always a unit vector and turns in steps of 1 degree. An answer is correct when every direction is found within 3 degrees. Directions that differ by 180 degrees lie on the same line, so record each line once.

The matrices have real entries and act in a real plane. The rotation has the complex eigenvalues \( \pm i \), whose eigenvectors cannot be drawn here. The plot scale changes from one operator to the next.

## Lesson Plan

1. Ask students whether every matrix has a direction that it only stretches. Record the class prediction.
2. Students search each operator. Remind them that an output pointing backward is still on the same line.
3. Discuss the rotation, which has no real eigendirection, and the reflection, which has a negative eigenvalue.
4. **Check for mastery:** at least 3 of 4 operators solved within two tries.

## References

- [Chapter 7: Hilbert Space, Operators, and Uncertainty](../../chapters/07-hilbert-space-operators-uncertainty/index.md)
