---
title: "PN Junction Bias Predictor"
description: "Predict the power of ten of the ideal diode current at three bias voltages, then watch the barrier and the current respond."
status: built
---

# PN Junction Bias Predictor

<iframe src="main.html" width="100%" height="566px" scrolling="no"></iframe>

[Run the PN Junction Bias Predictor MicroSim Fullscreen](main.html){ .md-button .md-button--primary }

## How to Use

Calculate the current for the stated bias and choose its size. After you select **Check**, the barrier moves and the current appears on the graph. The **Bias voltage** slider then changes the voltage in steps of 0.05 V. **Linear current axis** switches the graph from a logarithmic scale to milliamperes, where the current seems to start suddenly. **Explore freely** unlocks the controls at any time, and **Reset** returns to the starting state.

## Learning Objective

The learner will calculate how the ideal diode current changes with bias voltage, to the correct power of ten.

## Model and Limits

The current follows the ideal diode law \( I = I_s(e^{V/V_T} - 1) \) with \( V_T = 0.02585 \) V at 300 K. The saturation current \( I_s = 1.0 \) pA is illustrative. Series resistance and breakdown are omitted, so real diodes carry less current at high forward bias.

The barrier height is \( e(V_{bi} - V) \) with an illustrative built-in potential of 0.80 V. The depletion width follows \( \sqrt{V_{bi} - V} \) but is not drawn to scale.

## Lesson Plan

1. Ask students to predict the current at 0.60 V when the current at 0.30 V is 110 nA. Students who use Ohm's law answer 220 nA. This is the misconception to surface.
2. Students answer the three challenges alone, with a calculator.
3. Students compare the logarithmic and linear axes and discuss whether the diode really has a threshold voltage.
4. **Check for mastery:** 3 of 3 challenges correct.

## References

- [Chapter 16: Quantum Mechanics at Work](../../chapters/16-quantum-mechanics-at-work/index.md)
