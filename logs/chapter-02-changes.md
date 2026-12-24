# Chapter 2 clarity review

[Complex Numbers, Probability, and Linear Algebra](../docs/chapters/02-complex-numbers-probability-linear-algebra/index.md)

## Changes made

### Multivariable Calculus

Distinguish the probability of a detector event from the density at a point before using a volume integral.

> In Chapter 1 we asked whether a particle hit a particular pixel. Now imagine a detector made of tiny volume elements. Near a point where the wavefunction varies little across one element, the probability of a hit in it is approximately \( |\psi|^2\,dV \). Adding up all those probabilities gives \( \int |\psi|^2\,dV=1 \).

### From Chance to Distributions

Connect interference with the addition rule for mutually exclusive detections.

> Suppose the screen has two pixels, left and right, and either slit can lead to either pixel. To find the probability of a left click, add the two indistinguishable path amplitudes leading there and square the magnitude. To find the probability of a click anywhere, add the left and right probabilities. A single detection can light up only one pixel.

### Linear Algebra in Complex Vector Spaces

Motivate vector notation with two preparations that have identical pixel counts.

> Two preparations give the same left and right probabilities of \( 1/2 \). Could you tell them apart? Their amplitude columns might be \( (1,1)^T/\sqrt 2 \) and \( (1,-1)^T/\sqrt 2 \), where \( T \) turns a row into a column. If we recombine the beams, the sign changes which output goes dark. Keeping the amplitudes together in a vector lets us predict the result of either experiment.

### Gram-Schmidt Procedure

Show what subtracting a projection accomplishes.

> Imagine a second vector that points partly along the first. Keeping that shared component would count the same direction twice. To isolate the new direction, first measure the overlap with the unit vector already chosen, then subtract that much of it.

### Matrix Exponential

Explain why exponentiating a matrix requires matrix products.

> Think of evolution over one second as many short steps. If each step acts on a column by \( I+A/N \), then \( N \) identical steps act by \( (I+A/N)^N \). As \( N \) grows this approaches \( e^A \). In particular, when \( A=0 \) the column stays unchanged, so the constant term in the series must be the identity matrix.

## Verification

The chapter passed mascot validation and both strict site builds. The [review index](chapters-02-20-review.md) describes the scope of the checks.
