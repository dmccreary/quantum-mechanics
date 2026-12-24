# Chapter 15 clarity review

[Transitions, Radiation, and Scattering Theory](../docs/chapters/15-transitions-radiation-scattering/index.md)

## Changes made

### Transitions

Relate time-dependent perturbations to the preceding energy corrections.

> In Chapter 14 we asked where the energy levels move when a field is applied. Now switch a field on for a finite time and remove it. The original levels are back in place, but the atom may occupy a different one. Prepare the same initial state repeatedly and count how often the final energy differs.

### Transition Probability

Explain the apparent division by zero at resonance and the change in detuning convention.

> At resonance both numerator and denominator vanish. Use \( \sin u\approx u \) near zero to see that the ratio tends to \( t^2/4 \). Here detuning is transition frequency minus drive frequency. Chapter 11 used the opposite order. Reversing the sign leaves this probability unchanged because both terms are squared.

### Light and Atoms

Give the abstract transition matrix element a physical meaning.

> Two beams can have exactly the same frequency and intensity yet drive different transitions. Rotate the electric field direction and you change which component of the atom's dipole couples to the light. Frequency tells us which energy gaps match. The matrix element tells us whether that polarization can connect the two states.

### Selection Rules

Demonstrate parity cancellation.

> Consider light polarized along \( z \) and an initial 1s state. For a final 2s state, both wavefunctions are even under inversion, while the factor \( z \) changes sign. Each volume element in the dipole integral cancels the element opposite it. For a final \( 2p_z \) state, the wavefunction changes sign too, so the two elements reinforce.

### Scattering Theory

Convert the rate calculation into effective area.

> Imagine a thin target with one scattering center. A beam delivers \( 10^8 \) particles per square meter per second and a detector counts two scattered particles per second. For perfect detection, the effective area feeding that detector is \( 2/10^8=2\times10^{-8} \) square meters. This illustrative ratio of rate to flux is the starting point for a cross section.

## Verification

The chapter passed mascot validation and both strict site builds. The [review index](chapters-02-20-review.md) describes the scope of the checks.
