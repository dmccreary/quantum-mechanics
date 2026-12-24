# Chapter 8 clarity review

[Measurement, Time Evolution, and Symmetry](../docs/chapters/08-measurement-time-evolution-symmetry/index.md)

## Changes made

### The Rules and Measurement

Connect projectors with the sequence of events in a measurement.

> Imagine a detector that flashes whenever an atom has a particular energy. Chapter 7 gave us the projector onto that energy's eigenspace. We can use it twice, first to predict how often the detector flashes and then to describe the atoms selected by a flash. To predict a second reading after a delay, we also need a rule for what happens during the wait.

### Projective Measurement

Separate conditional and joint probabilities.

> Which fraction of the original preparations gives both \( A=1 \) and \( B=1 \)? The factor \( 1/2 \) applies only to the runs retained after the first reading. Out of 120 preparations, expect about 100 to pass the first test and 50 to pass both. The joint probability is \( (5/6)(1/2)=5/12 \).

### Time Evolution

Explain how to decide which rule applies between readings.

> Start the clock immediately after the first reading. Use the normalized state selected by that reading as the initial state. If the system is isolated for the next \( t \) seconds, evolve it for that interval before applying the projector for the second reading. Even a repeat of the same measurement can now give a different result.

### Symmetry

Motivate the commutator test operationally.

> Compare two procedures. Rotate a prepared state and then let it evolve for a second. On a fresh copy, wait a second and then apply the same rotation. If the rotation leaves the Hamiltonian unchanged, the two procedures give the same final state for every starting state and every waiting time. This is the physical meaning of commuting with time evolution.

## Verification

The chapter passed mascot validation and both strict site builds. The [review index](chapters-02-20-review.md) describes the scope of the checks.
