# Chapter 5 clarity review

[Bound States and the Harmonic Oscillator](../docs/chapters/05-bound-states-harmonic-oscillator/index.md)

## Changes made

### The Shape of the Problem

Reuse the curvature test from Chapter 4.

> Sketch a horizontal line at the trial energy \( E \) across the potential. Mark the regions where \( E>V \) and where \( E<V \). Now look at the two far ends of the sketch. If the wavefunction must decay at both ends, a solution started at one end has a second test to pass at the other.

### Finite Square Well

Supply the matching calculation and preserve the sign of the odd tail.

> For an even state use \( A\cos kx \) inside and \( B e^{-\kappa(x-a)} \) to the right. At \( x=a \), continuity of the value and slope gives
>
> \[ A\cos(ka)=B,\qquad -Ak\sin(ka)=-\kappa B. \]
>
> Divide the slope equation by the value equation. Both amplitudes drop out, leaving \( \kappa=k\tan(ka) \). For an odd state the interior sine gives \( \kappa=-k\cot(ka) \) by the same division. Reflect the right tail to obtain the left tail, reversing its sign for the odd state.

### Finite Square Well

Exclude a non-normalizable threshold state.

> \( \lceil 2z_0/\pi\rceil \) for a well of positive depth. The ceiling rounds up to the nearest integer. Exactly at a threshold the candidate new state has \( E=0 \) and its tail fails to decay, so it enters the count only as the well deepens further.

### The Harmonic Oscillator

Explain the origin of a quadratic potential.

> Near a smooth minimum \( x_* \), the slope vanishes and the first correction to the minimum energy is usually \( \tfrac12 V''(x_*)(x-x_*)^2 \). Measure displacement from the minimum and set its energy to zero. The curvature now plays the role of a spring constant, which is why the same calculation describes a vibrating bond and a trapped atom.

### Align the simulation specification with the finite-well threshold rule

> Number of states = ceil(2 z0/pi) for positive depth.

## Verification

The chapter passed mascot validation and both strict site builds. The [review index](chapters-02-20-review.md) describes the scope of the checks.
