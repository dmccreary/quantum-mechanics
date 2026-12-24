---
title: "MRI Gradient Position Decoder"
description: "Calculate the positions of hidden water samples from their resonance frequency offsets in a field gradient."
status: built
---

# MRI Gradient Position Decoder

<iframe src="main.html" width="100%" height="583px" scrolling="no"></iframe>

[Run the MRI Gradient Position Decoder MicroSim Fullscreen](main.html){ .md-button .md-button--primary }

## How to Use

In the practice step, drag the sample along the line and watch its peak move. Then select **Check** to begin. In each of the three sets the samples are hidden. Read the frequency offset above each peak, divide it by the hertz per millimeter, and enter the positions from left to right. The **Gradient** slider spreads or squeezes the peaks, and it stays available during the questions. **Add sample** adds up to three samples in free exploration. **Explore freely** unlocks the controls at any time, and **Reset** returns to the starting state.

## Learning Objective

The learner will calculate the position of a water sample from its resonance frequency offset in a known field gradient.

## Model and Limits

The offset in hertz is \( 42.577 \times 10^6 \times G \times x \), with G in tesla per meter and x in meters. The main field is 3.0 T, so the center frequency is 127.73 MHz. At 10 mT/m the offset is 425.8 Hz per mm.

The sample positions are synthetic. Peak height is proportional to the amount of water. Peaks have a small fixed width that is drawn wider than in a real scan. Relaxation and noise are not modeled. The purple ramp shows the slope of the added field and is not to scale against 3.0 T.

## Lesson Plan

1. Ask how a scanner knows where a signal comes from. The misconception to surface is that it aims radio waves at one spot.
2. Students drag the practice sample, then change the gradient. They state which change moves the water and which moves only the peak.
3. Students decode the three sets alone. In set 2, ask what the taller peak tells them.
4. **Check for mastery:** all six positions within 1 mm, using at most two attempts for each set.

## References

- [Chapter 16: Quantum Mechanics at Work](../../chapters/16-quantum-mechanics-at-work/index.md)
