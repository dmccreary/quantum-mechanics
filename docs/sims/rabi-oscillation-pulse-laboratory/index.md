---
title: "Rabi Oscillation Pulse Laboratory"
description: "Demonstrate pulses that move a spin to three target states by choosing pulse duration, detuning and drive phase"
status: built
---

# Rabi Oscillation Pulse Laboratory

<iframe src="main.html" width="100%" height="594px" scrolling="no"></iframe>

[Run the Rabi Oscillation Pulse Laboratory MicroSim Fullscreen](main.html){ .md-button .md-button--primary }

## How to Use

Read the target, marked by a green ring on the sphere. Set the pulse with the three controls, then select **Check** to run it. You have three runs for each target:

- **Pulse duration** sets how long the drive is on.
- **Detuning Δf** is the distance of the drive from resonance. It tilts the orange effective field.
- **Drive phase φ** turns the effective field around the z axis.

In **Explore freely**, the path follows the sliders. **Start** plays the present pulse from the beginning.

## Learning Objective

The learner will demonstrate pulses that move a spin to three target states by choosing pulse duration, detuning and drive phase.

## Model and Limits

The spin starts up. The picture uses the rotating frame, with \( H/\hbar = 2\pi[\Delta f\,S_z - f_1(\cos\phi\,S_x + \sin\phi\,S_y)]/\hbar \) and \( f_1 = 250 \) Hz. The spin turns about the effective field at \( \sqrt{f_1^2 + \Delta f^2} \) turns per second. A target counts as reached when the fidelity is at least 0.99. There is no relaxation. The orange arrow shows the direction of the effective field but not its size. Pulses are played much more slowly than in real time.

## Lesson Plan

1. Ask whether a longer pulse always moves more spins down. Collect predictions.
2. Students reach the three targets. They compute the rotation angle \( 2\pi f_1 t \) before each run.
3. In Explore, students set Δf = 250 Hz and try every duration. P(down) never passes 0.5. They then explain why a longer pulse does not help.
4. **Check for mastery:** all three targets, each within three runs.

## References

- [Chapter 11: Two-State Systems and Magnetic Resonance](../../chapters/11-two-state-systems-magnetic-resonance/index.md)
