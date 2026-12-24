# Chapter 7 clarity review

[Hilbert Space, Operators, and Uncertainty](../docs/chapters/07-hilbert-space-operators-uncertainty/index.md)

## Changes made

### States as Vectors

Ground the abstract state in two familiar calculations.

> In Chapter 6 we used a packet's complex position wavefunction to locate its center and its Fourier amplitudes to predict its motion. If we saved both descriptions, would we have twice as much information? Either one lets us reconstruct the other. A state vector gives us a name for what both descriptions share.

### Outer Product and Projector

Give a quick way to check which product is needed.

> Read the symbols from right to left. In \( |u\rangle\langle v|\psi\rangle \), the bra first extracts the number \( \langle v|\psi\rangle \). That number scales the output vector \( |u\rangle \). Leaving the input slot empty gives an operator that accepts any vector and always returns a multiple of \( |u\rangle \).

### Change of Basis

Explain the order of the three factors in a basis change.

> To apply \( A' \) to a column in the new basis, first use \( S \) to express the column in the old basis. Apply the familiar matrix \( A \) there. Finally, \( S^\dagger \) returns the answer to the new basis. Reading the product from right to left gives \( S^\dagger A S \).

### General Uncertainty Relation

Introduce the vectors used in the proof.

> Subtract the mean from an observable and apply the result to the state. The vector \( |f\rangle=(\hat A-\langle A\rangle I)|\psi\rangle \) has squared length \( \langle A^2\rangle-\langle A\rangle^2 \). Its length is therefore \( \Delta A \). Doing this for two observables turns a question about their spreads into a question about the lengths and overlap of two vectors.

### Carry the same vector notation into the proof

> Pair the vector \( |f\rangle \) above with \( |g\rangle=(\hat B-\langle B\rangle I)|\psi\rangle \), whose length is \( \Delta B \).

## Verification

The chapter passed mascot validation and both strict site builds. The [review index](chapters-02-20-review.md) describes the scope of the checks.
