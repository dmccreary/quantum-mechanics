---
title: "Uncertainty Product Explorer"
description: "Judge claimed values of position and momentum spread against the Heisenberg bound"
status: built
---

# Uncertainty Product Explorer

<iframe src="main.html" width="100%" height="635px" scrolling="no"></iframe>

[Run the Uncertainty Product Explorer MicroSim Fullscreen](main.html){ .md-button .md-button--primary }

## How to Use

Start with the sliders and try to push the product \( \Delta x\,\Delta p \) below 0.5. Then judge each claim, pick a reason and select **Check**.

- **Gaussian σ** sets the width of a Gaussian state.
- **Well width a** sets the width of an infinite well and shows its ground state.
- **State** switches between the two.

The upper plots show the position and momentum densities, with bands one uncertainty wide on each side. On the map, the black dot is the current state. A purple ring marks the claim after you answer. **Explore freely** unlocks every control at any time, and **Reset** returns the MicroSim to its starting state.

## Learning Objective

The learner will judge claimed values of position and momentum spread against the Heisenberg bound.

## Model and Limits

The MicroSim uses units with \( \hbar = 1 \). A claim is possible when \( \Delta x\,\Delta p \ge 0.5 \). The Gaussian has \( \Delta x = \sigma \) and \( \Delta p = 1/(2\sigma) \), so it sits exactly on the limit. The well ground state has \( \Delta x = 0.181a \) and \( \Delta p = \pi/a \), so its product is always 0.568.

The vertical scale of the density plots adjusts to the tallest point. The map uses logarithmic scales on both axes.

## Lesson Plan

1. Ask students whether a perfect detector could beat the uncertainty limit. Collect reasons on both sides.
2. Students change both widths and describe how the two densities respond.
3. Students judge the five claims. Discuss claim 3 to show that the limit has no upper partner, and claim 5 to show that the spreads belong to the state.
4. **Check for mastery:** at least 4 of 5 claims with both the verdict and the reason correct.

## References

- [Chapter 7: Hilbert Space, Operators, and Uncertainty](../../chapters/07-hilbert-space-operators-uncertainty/index.md)
