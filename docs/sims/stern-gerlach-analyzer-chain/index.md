---
title: "Stern-Gerlach Analyzer Chain"
description: "Predict the fraction of spin one-half atoms reaching each output of a chain of up to three tilted Stern-Gerlach analyzers"
status: built
---

# Stern-Gerlach Analyzer Chain

<iframe src="main.html" width="100%" height="650px" scrolling="no"></iframe>

[Run the Stern-Gerlach Analyzer Chain MicroSim Fullscreen](main.html){ .md-button .md-button--primary }

## How to Use

Read the chain and predict the fraction of source atoms that reaches the marked output. You have one attempt. Then send atoms and compare the counters with the red model lines:

- **Send 1**, **Send 100** and **Send 10 000** add atoms to the counters.
- **Analyzers** sets the number of analyzers in the chain.
- **Pass from 1** and **Pass from 2** choose which output feeds the next analyzer.
- **Angle sliders** tilt each analyzer in the x-z plane.

Changing the chain clears the counters. **Reset** returns to the first chain.

## Learning Objective

The learner will predict the fraction of spin one-half atoms reaching each output of a chain of up to three tilted Stern-Gerlach analyzers.

## Model and Limits

The source is unpolarized, so half the atoms take each output of the first analyzer. At later analyzers the chance of plus is \( \cos^2(\Delta\theta/2) \), where Δθ is the angle from the direction of the state that was passed on. The atom counts are simulated with random numbers, so they differ from run to run. Analyzers are ideal and lose no atoms. The beam splitting is not to scale, and at most 60 moving dots are drawn for each batch.

## Lesson Plan

1. Describe the chain z, x, z. Ask whether an atom that was up along z must still be up at the end. Collect predictions.
2. Students commit a prediction for each of the five chains, then send atoms.
3. Compare 1, 100 and 10 000 atoms. Discuss why the observed fraction settles near the model.
4. Pairs find two different chains that leave no atoms in a final output. **Check for mastery:** at least 4 of 5 predictions within 0.02.

## References

- [Chapter 10: Angular Momentum and Spin](../../chapters/10-angular-momentum-spin/index.md)
