# Chapter 18 clarity review

[Quantum Sensors: Clocks, Atoms, and Products](../docs/chapters/18-quantum-sensors-clocks-products/index.md)

## Changes made

### Preparing the Atoms

Explain the role of preparation in an atomic measurement.

> Chapter 17 showed why a longer observation can reveal a smaller frequency shift. But a moving atom may leave the laser beam before the observation ends. If the illuminated region is 1 cm wide, an atom crossing at 100 m/s spends only 0.1 ms there. At 1 m/s it spends 10 ms. Cooling and trapping give us control over that observation time.

### Atomic Clock

Explain the feedback behind the term lock.

> Picture a clock probing the two sides of a symmetric resonance peak. If the probe frequencies are equally far from the center, the two readings agree. If the oscillator drifts, one reading rises while the other falls. Their difference tells the clock which way to correct the oscillator. Counting the corrected oscillator's cycles gives elapsed time.

### Gravity and Motion

Explain why acceleration produces a squared time.

> A clock compares an oscillator with an internal atomic transition. An accelerometer can instead compare an atom's motion with the positions of laser wavefronts at three successive pulses. For \( x(t)=x_0+v_0t+at^2/2 \), form the combination
>
> \[ x(2T)-2x(T)+x(0)=aT^2. \]
>
> The starting position and constant velocity cancel. Multiplying the remaining displacement by the laser's effective wave number converts it to phase.

### Fields

Connect the instruments by the signal each reports.

> A magnetic field can change how fast a spin turns. We could time that rotation directly or scan a drive frequency to find the shifted resonance. As you compare the instruments below, identify which quantity the detector actually records and what converts that reading into field strength.

### Sensor Sensitivity Budget

Show the arithmetic and distinguish a hypothetical noise bound from an achievable improvement.

> The unrounded sum of squares is \( 5^2+8^2+20^2+12^2=633 \), giving \( \sqrt{633}\approx25.2 \) fT/√Hz. As a best-case test, set the projection term to zero. Even that would give \( \sqrt{608}\approx24.7 \) fT/√Hz. Halving the vibration term instead replaces \( 20^2 \) with \( 10^2 \), giving \( \sqrt{333}\approx18.2 \) fT/√Hz.

## Verification

The chapter passed mascot validation and both strict site builds. The [review index](chapters-02-20-review.md) describes the scope of the checks.
