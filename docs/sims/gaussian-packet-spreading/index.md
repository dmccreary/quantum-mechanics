---
title: "Gaussian Wave Packet Spreading"
description: "Calculate the width of a free Gaussian electron packet at a given time from its initial width"
status: built
---

# Gaussian Wave Packet Spreading

<iframe src="main.html" width="100%" height="646px" scrolling="no"></iframe>

[Run the Gaussian Wave Packet Spreading MicroSim Fullscreen](main.html){ .md-button .md-button--primary }

## How to Use

Work out the width for the case shown, type it in nanometers and select **Check**. You have two attempts. The controls then unlock. Press **Start** to run the packet, or drag **Time**. The orange dot marks the envelope peak and the dark blue dot marks one crest of the wave, which falls behind. The gray and red bars compare the starting width with the width now. **Initial width** and **Kinetic energy** change the packet, and **Run to** sets how long the run lasts. **Explore freely** unlocks every control at any time, and **Reset** returns the MicroSim to its paused starting state.

## Learning Objective

The learner will calculate the width of a free Gaussian electron packet at a given time from its initial width.

## Model and Limits

The packet is a free electron with mass \(9.109 \times 10^{-31}\) kg. Its width is \(\sigma(t) = \sigma_0\sqrt{1 + (\hbar t / 2m\sigma_0^2)^2}\), where \(\sigma\) is the standard deviation of the density. The view follows the packet and zooms out as the packet widens, and heights are rescaled to the peak. Each run is slowed to 8 seconds.

The value \(v_p = v_g/2\) is the phase velocity for the mean energy. The marked crest is a true crest of the curve. It starts at about this speed, then lags more as it reaches the slow tail of the spreading packet. When the waves are too close together to draw, a shaded band shows their range.

## Lesson Plan

1. Ask which electron packet will be wider after 1 ps: one that starts 1 nm wide or one that starts 2 nm wide. Many students expect the narrow packet to stay narrow.
2. Students calculate the characteristic time \(2m\sigma_0^2/\hbar\) first, then enter the width for each of the three cases.
3. Students run a case and explain why the crest falls behind the envelope. They then compare late-time widths for several initial widths.
4. **Check for mastery:** 3 of 3 widths correct, each within 5% and within two attempts.

## References

- [Chapter 6: Wave Packets, Scattering, and Tunneling](../../chapters/06-wave-packets-scattering-tunneling/index.md)
