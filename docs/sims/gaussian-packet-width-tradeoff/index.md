---
title: "Wave Packet Width Trade-Off"
description: "Infer how the width and center of a Fourier transform change when a Gaussian packet changes"
status: built
---

# Wave Packet Width Trade-Off

<iframe src="main.html" width="100%" height="576px" scrolling="no"></iframe>

[Run the Wave Packet Width Trade-Off MicroSim Fullscreen](main.html){ .md-button .md-button--primary }

## How to Use

Read the change, choose its effect on the density in k, then select **Check**. The change is then applied to both pictures. Dashed gray curves show the packet before the change.

In free exploration:

- **Width σ** stretches or squeezes the packet.
- **Carrier k₀** changes how fast the real part oscillates.
- **Center x₀** slides the packet along x.

**Explore freely** unlocks every control at any time, and **Reset** returns to the first question.

## Learning Objective

The learner will infer how the width and center of a Fourier transform change when a Gaussian packet's width and carrier wave number change.

## Model and Limits

The packet is \( \psi = A\,e^{-(x-x_0)^2/4\sigma^2 + i k_0 x} \). Its density in k is a Gaussian with center \( k_0 \) and standard deviation \( 1/(2\sigma) \). Lengths are in arbitrary units, with k in the inverse unit. The vertical axes rescale to fit both the old and the new curve. The product of 1/2 is the smallest possible and belongs to Gaussian packets. Other shapes give larger products.

## Lesson Plan

1. Ask whether a narrower packet has a narrower transform. Record the votes.
2. Students make the four predictions, giving a reason aloud to a partner before each check.
3. In free exploration, students record σ and its partner width for four settings and state the rule that links them.
4. **Check for mastery:** 4 of 4 predictions correct.

## References

- [Chapter 3: Differential Equations, Fourier Analysis, and Hamiltonian Mechanics](../../chapters/03-differential-equations-fourier-hamiltonian/index.md)
