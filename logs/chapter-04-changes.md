# Chapter 4 clarity review

[The Wavefunction and the Schrödinger Equation](../docs/chapters/04-wavefunction-schrodinger-equation/index.md)

## Changes made

### Amplitudes and Probabilities

Connect Fourier analysis to a measurement.

> Chapter 3 gave us two ways to write a packet, one as a function of position and one as a set of wave amplitudes. Imagine preparing that packet over and over and recording a single position each time. Our first task is to predict the histogram of these readings. Our second is to predict how the histogram changes if we wait longer before measuring.

### Probability Flow

Establish the signs in the continuity equation.

> Focus on an interval \( a<x<b \). If probability enters through the left edge at 0.08 per second and leaves through the right edge at 0.03 per second, the probability inside rises at 0.05 per second. With rightward flow counted as positive, the balance is \( dP(a<x<b)/dt=j(a,t)-j(b,t) \).

### Time-Independent Equation

Distinguish zero curvature from a change in curvature.

> | \( E = V \) | Zero | Linear over an interval of equality. An inflection requires a change in curvature sign. |

### Operators and Measurable Quantities

Contrast two measurements on the same box state.

> In the box, \( c_n \) measures the overlap with the energy eigenfunction \( \phi_n \). Its squared magnitude answers a question about **energy**. To ask whether the particle is in the left half, we must first reconstruct the wavefunction, then integrate its squared magnitude over that half. The choice of measurement determines which amplitudes we need.

### Momentum-Space Wavefunction

Derive the extra normalization factor.

> A wave-number interval \( dk \) corresponds to a momentum interval \( dp=\hbar\,dk \). Both intervals describe the same outcomes. If \( F(k) \) is the normalized Fourier amplitude from Chapter 3, we need \( |\phi(p)|^2dp=|F(k)|^2dk \). Thus we can take \( \phi(p)=F(p/\hbar)/\sqrt{\hbar} \).

### Give a self-contained interval exercise while the simulation is still a specification

> **Check by symmetry.** For each of the three states below, predict the probability of finding the particle in the left half of the box \( 0\le x\le L \). Compare \( |\psi(L-x)|^2 \) with \( |\psi(x)|^2 \) before integrating.

### Make the phase check possible on paper

> **Try a sign change.** Multiply both terms by \( -1 \), then try multiplying only the second term by \( -1 \). The first change leaves the density alone. The second adds \( \pi \) to the relative phase and swaps the probabilities of the two halves.

### Give a trial wave number that fails the boundary test

> Try a wave number halfway between the first two allowed values, \( k=3\pi/(2L) \). The trial function \( \sin(kx) \) vanishes at the left wall but reaches \( -1 \) at the right wall. No nonzero scale factor can fix that boundary value.

### Connect the uncertainty bound to the cost of confinement

> For a minimum-uncertainty Gaussian with zero mean momentum, halving the width doubles the momentum spread. Its mean kinetic energy therefore rises by a factor of four.

## Verification

The chapter passed mascot validation and both strict site builds. The [review index](chapters-02-20-review.md) describes the scope of the checks.
