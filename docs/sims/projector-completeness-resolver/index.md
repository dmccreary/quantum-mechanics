---
title: "Projectors and Completeness"
description: "Infer whether a set of projectors resolves the identity from the way the projected pieces add"
status: built
---

# Projectors and Completeness

<iframe src="main.html" width="100%" height="558px" scrolling="no"></iframe>

[Run the Projectors and Completeness MicroSim Fullscreen](main.html){ .md-button .md-button--primary }

## How to Use

Read the set of directions and decide whether the projected pieces will rebuild the state for every angle. Select **Check** to commit. The colored pieces then appear head to tail, with their green sum beside the wide gray state.

- **State angle θ** turns the state.
- **Directions** picks another set after you answer.

**Explore freely** unlocks every control at any time, and **Reset** returns the MicroSim to its starting state.

## Learning Objective

The learner will infer whether a set of projectors resolves the identity from the way the projected pieces add.

## Model and Limits

The state is a real unit vector in a plane. The projector onto direction \( \varphi \) gives a piece of length \( \cos(\theta - \varphi) \) along that direction, and the sign can be negative. A set resolves the identity when its projector matrices add to \( I \).

Quantum states have complex components, which this plane cannot show. The same rule holds for them.

## Lesson Plan

1. Ask students whether any two projectors in a plane add to the identity.
2. Students predict each of the five sets before the pieces are drawn.
3. Students turn the state for set 3 and set 5. For set 5, have them explain why the sum points along the state but is too long.
4. **Check for mastery:** at least 4 of 5 sets correct on the single attempt.

## References

- [Chapter 7: Hilbert Space, Operators, and Uncertainty](../../chapters/07-hilbert-space-operators-uncertainty/index.md)
