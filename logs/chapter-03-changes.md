# Chapter 3 clarity review

[Differential Equations, Fourier Analysis, and Hamiltonian Mechanics](../docs/chapters/03-differential-equations-fourier-hamiltonian/index.md)

## Changes made

### Equations in One Variable

Connect eigenvectors to boundary conditions.

> In Chapter 2 we looked for a column that a matrix sends to a multiple of itself. Now the input can be a function. For example, \( -d^2/dx^2 \) sends \( \sin kx \) to \( k^2\sin kx \). Which values of \( k \) survive if the function has to vanish at two walls?

### Power Series Solution

Explain why variable coefficients can require a new method.

> When coefficients depend on \( x \), trying \( e^{rx} \) often leaves an equation for \( r \) that still depends on \( x \). A single constant \( r \) may then fail to work across the interval.

### Power Series Solution

Explain termination of both coefficient sequences.

> Follow the indices. Starting with \( j=0 \) gives \( a_0\to a_2\to a_4\to\cdots \), while \( j=1 \) starts the separate chain \( a_1\to a_3\to a_5\to\cdots \). For \( \nu=4 \) the even chain stops at \( a_4 \). The odd chain never encounters \( j=4 \), so we choose \( a_1=0 \) to remove it.

### Fourier Transform

Explain the change from a sum to an integral.

> Imagine placing a localized pulse in a periodic interval of length \( \ell \). The copies of the pulse are \( \ell \) apart, while adjacent wave numbers are only \( \Delta k=2\pi/\ell \) apart. Double the interval and the copies move farther away while the wave numbers crowd closer together. In the limit, the sum over modes becomes an integral over \( k \).

### Hamiltonian Mechanics

Motivate the return to classical mechanics.

> Fourier analysis tells us how much of each wave number a packet contains. To predict how those components evolve for a free particle, we also need their energies. The link is momentum, \( p=\hbar k \). We will start with the classical expression for energy in terms of position and momentum, then use it to build the operator that evolves the wavefunction.

## Verification

The chapter passed mascot validation and both strict site builds. The [review index](chapters-02-20-review.md) describes the scope of the checks.
