# Chapter 14 clarity review

[Perturbation, Variational, and WKB Methods](../docs/chapters/14-perturbation-variational-wkb/index.md)

## Changes made

### Perturbation Theory

Introduce a way to judge whether a correction is small.

> Return to the avoided crossing of Chapter 11. A coupling of 1 meV barely mixes two levels separated by 1 eV, yet the same coupling can completely change the eigenvectors at a crossing. Compare the coupling with the spacing of the levels it connects. That comparison will explain when we need a separate method for degenerate states.

### Nondegenerate Perturbation

Show why the unknown first-order state drops out.

> Since \( \hat H_0 \) is Hermitian, taking the adjoint of its eigenvalue equation gives \( \langle n^{(0)}|\hat H_0=E_n^{(0)}\langle n^{(0)}| \). Multiply the first-order equation from the left by this bra. The two terms on the left cancel for any \( |n^{(1)}\rangle \). On the right the unperturbed state's norm is one, leaving

### The Variational Method

Explain what an upper bound means for negative energies.

> Suppose two trial states give energies of \( -11 \) eV and \( -12 \) eV for the same Hamiltonian. If both estimates are upper bounds, the true ground energy must be at or below \( -12 \) eV. We can choose the tighter bound without knowing the exact answer. Why does a trial state give a bound in the first place?

### Semiclassical and Slow Changes

Separate two meanings of slow variation.

> There are two different comparisons ahead. For a particle moving through a fixed potential, ask how much the local wavelength changes over one wavelength. For a Hamiltonian that changes in time, ask whether the system can follow a changing eigenstate. A potential can be perfectly static and still have a spatial edge too abrupt for the first approximation.

## Verification

The chapter passed mascot validation and both strict site builds. The [review index](chapters-02-20-review.md) describes the scope of the checks.
