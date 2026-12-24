---
title: "Square Wave Harmonic Builder"
description: "Construct an approximation to a square wave by setting sine amplitudes"
status: built
---

# Square Wave Harmonic Builder

<iframe src="main.html" width="100%" height="645px" scrolling="no"></iframe>

[Run the Square Wave Harmonic Builder MicroSim Fullscreen](main.html){ .md-button .md-button--primary }

## How to Use

Set the six amplitude sliders so that the blue sum follows the orange square wave. The arrow keys make steps of 0.01. Watch the mean square error, then select **Check**. Attempts are unlimited, and each miss names a harmonic to work on.

After success, the **Show** menu compares partial sums with highest harmonic 1, 3, 5, 25 and 99, and labels the peak beside the jump. **Explore freely** unlocks every control at any time, and **Reset** returns to the first question.

## Learning Objective

The learner will construct an approximation to a square wave by setting sine amplitudes so that the mean square error is at most 0.08.

## Model and Limits

The target is the sign of sin x with period 2π. The mean square error is \( 1 - \frac{4}{\pi}\sum_{odd} b_m/m + \frac{1}{2}\sum b_m^2 \). With only harmonics 1 to 6 the smallest possible error is 0.067. Only sines are offered, because the target is an odd function. The peak beside the jump stays near 1.18 for every long partial sum.

## Lesson Plan

1. Ask students to sketch which sine waves they would add to make a square wave, and whether they need even harmonics.
2. Students tune harmonic 1 first, then the others one at a time, and record the amplitude that gives the least error for each.
3. After success, students step through the comparison view and describe what happens to the error and to the peak beside the jump.
4. **Check for mastery:** a submitted set of amplitudes with error at most 0.08 and every even amplitude 0.

## References

- [Chapter 3: Differential Equations, Fourier Analysis, and Hamiltonian Mechanics](../../chapters/03-differential-equations-fourier-hamiltonian/index.md)
