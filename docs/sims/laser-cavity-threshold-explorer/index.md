---
title: "Laser Threshold Explorer"
description: "Calculate the threshold gain of a laser cavity from its mirrors, length and internal loss, then test it."
status: built
---

# Laser Threshold Explorer

<iframe src="main.html" width="100%" height="607px" scrolling="no"></iframe>

[Run the Laser Threshold Explorer MicroSim Fullscreen](main.html){ .md-button .md-button--primary }

## How to Use

Calculate the threshold gain, type it in and select **Check**. You have two attempts within 0.002 per meter. The sliders then unlock. Set the **Gain** just below and just above threshold and press **Start** to follow the light for 1000 round trips. **Output mirror** and **Internal loss** move the threshold. **Explore freely** unlocks everything at any time, and **Reset** returns to the paused starting state.

## Learning Objective

The learner will calculate the threshold gain of a laser cavity from its mirror reflectivities, length and internal loss.

## Model and Limits

The round-trip factor is \( F = R_1 R_2\, e^{2(g - \alpha)L} \) with \( L = 0.30 \) m and \( R_1 = 0.999 \). The intensity after n trips is \( F^n \), and the laser is above threshold when \( F > 1 \).

In a real laser the gain falls as the light uses up the inversion. The MicroSim shows this by leveling the curve off at 100 times the starting intensity, which is an illustrative value. The pulse that moves between the mirrors is far slower than light. The brightness of the beam follows the logarithm of the intensity.

## Lesson Plan

1. Ask whether any population inversion is enough to make a laser beam. The misconception to surface is that it always is.
2. Students calculate the threshold for cavity 1, then test gains of 0.018 and 0.019 per meter.
3. Students repeat for cavities 2 and 3 and explain which change raised the threshold most.
4. **Check for mastery:** 3 of 3 thresholds within 0.002 per meter, using at most two attempts each.

## References

- [Chapter 16: Quantum Mechanics at Work](../../chapters/16-quantum-mechanics-at-work/index.md)
