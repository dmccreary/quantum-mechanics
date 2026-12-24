# Quiz: Identical Particles and Atomic Structure

Test your understanding of composite state spaces, exchange symmetry, atomic structure and quantum gases with these review questions.

---

#### 1. What is the dimension of the tensor product of two state spaces with dimensions \( d_1 \) and \( d_2 \)?

<div class="upper-alpha" markdown>

1. \( d_1 + d_2 \)
2. \( d_1^{d_2} \)
3. \( 2(d_1 + d_2) \)
4. \( d_1 d_2 \)

</div>

??? question "Show Answer"
    The correct answer is **D**. The products of basis states form a basis of the combined space, so dimensions multiply, which is why \( N \) spins need \( 2^N \) amplitudes. Option A is the rule for stacking two separate spaces side by side, not for combining two particles. Option B raises one dimension to the other. Option C has no basis in the construction.

    **Concept Tested:** Tensor Product Space

    **See:** [Tensor Product Space](index.md#tensor-product-space)

---

#### 2. Which statement describes bosons?

<div class="upper-alpha" markdown>

1. Their states are antisymmetric under exchange and they have integer spin
2. Their states are symmetric under exchange and they have integer spin
3. Their states are symmetric under exchange and they have half-integer spin
4. Their states have no exchange symmetry and they have half-integer spin

</div>

??? question "Show Answer"
    The correct answer is **B**. Bosons have integer spin and states unchanged by swapping any pair; photons and helium-4 atoms are examples. Option A pairs the boson spin with the fermion symmetry. Option C pairs the boson symmetry with the fermion spin. Option D is excluded by the symmetrization postulate, which allows no species without a definite exchange sign.

    **Concept Tested:** Bosons and Fermions

    **See:** [Bosons and Fermions](index.md#bosons-and-fermions)

---

#### 3. Why does a state of identical fermions that starts antisymmetric remain antisymmetric?

<div class="upper-alpha" markdown>

1. The exchange operator commutes with a label-symmetric Hamiltonian
2. The exchange operator commutes only with a non-interacting Hamiltonian
3. The fermions repel each other with a force that keeps the sign fixed
4. The wavefunction is real, so its phase cannot change during evolution

</div>

??? question "Show Answer"
    The correct answer is **A**. Identical particles require \( \hat H \) to be unchanged by relabeling, so \( [\hat P_{12}, \hat H] = 0 \) and the eigenvalue of exchange is conserved. Option B is too narrow, since the result holds for any interaction. Option C invents a force, while the correlation is built into the allowed states. Option D is false, as wavefunctions are complex.

    **Concept Tested:** Exchange Operator

    **See:** [Exchange Operator](index.md#exchange-operator)

---

#### 4. Why do non-interacting fermions tend to be found farther apart than distinguishable particles in the same two states?

<div class="upper-alpha" markdown>

1. A repulsive potential between them appears in the Hamiltonian
2. Their half-integer spins repel each other through magnetic forces
3. The antisymmetric spatial state vanishes where the positions coincide
4. Each occupies a region that the other's wavefunction never enters

</div>

??? question "Show Answer"
    The correct answer is **C**. With \( \psi_-(x,x) = 0 \), the joint density is suppressed near equal positions, so the mean square separation grows although nothing pushes the particles. Option A is wrong because no such potential exists here. Option B relies on a weak interaction that was not included. Option D describes non-overlapping states, for which symmetrization has no effect.

    **Concept Tested:** Symmetrized States

    **See:** [Symmetrized States](index.md#symmetrized-states)

---

#### 5. Why does a Slater determinant embody the Pauli exclusion principle?

<div class="upper-alpha" markdown>

1. Two equal spin-orbitals give equal columns, so it doubles
2. Exchanging two particles leaves every row of it unchanged
3. The factor of \( 1/\sqrt{N!} \) forbids repeated spin-orbitals
4. Two equal spin-orbitals give equal columns, so it vanishes

</div>

??? question "Show Answer"
    The correct answer is **D**. A determinant with two identical columns is zero, so no state exists with two fermions in one spin-orbital. Option A describes the behavior of a permanent, the bosonic sum with all plus signs. Option B is wrong since exchange swaps two rows and reverses the sign. Option C concerns normalization only and forbids nothing.

    **Concept Tested:** Slater Determinant

    **See:** [Slater Determinant](index.md#slater-determinant)

---

#### 6. How many electrons can a single \( d \) subshell hold, and how many can the whole \( n = 3 \) shell hold?

<div class="upper-alpha" markdown>

1. \( 10 \) and \( 18 \)
2. \( 5 \) and \( 9 \)
3. \( 10 \) and \( 32 \)
4. \( 14 \) and \( 18 \)

</div>

??? question "Show Answer"
    The correct answer is **A**. A subshell holds \( 2(2\ell+1) \), which is 10 for \( \ell = 2 \), and a shell holds \( 2n^2 = 18 \). Option B counts orbitals and forgets the two spin states. Option C uses the capacity of the \( n = 4 \) shell. Option D assigns the capacity of an \( f \) subshell, which has \( \ell = 3 \).

    **Concept Tested:** Pauli Exclusion Principle

    **See:** [Pauli Exclusion Principle](index.md#pauli-exclusion-principle)

---

#### 7. A metal's conduction electron density increases by a factor of \( 8 \). By what factor does its Fermi energy change?

<div class="upper-alpha" markdown>

1. \( 8 \)
2. \( 2 \)
3. \( 4 \)
4. \( 32 \)

</div>

??? question "Show Answer"
    The correct answer is **C**. \( E_F \) scales as \( n^{2/3} \), so the factor is \( 8^{2/3} = 4 \). Option A assumes a linear dependence on density. Option B is \( 8^{1/3} \), the factor for the Fermi wave number or speed. Option D is \( 8^{5/3} \), the factor by which the degeneracy pressure rises, since it goes as \( n E_F \).

    **Concept Tested:** Fermi Energy

    **See:** [Fermi Energy](index.md#fermi-energy)

---

#### 8. In a three-dimensional box, how does the density of states change when the energy is multiplied by \( 4 \)?

<div class="upper-alpha" markdown>

1. It quadruples
2. It doubles
3. It is unchanged
4. It is halved

</div>

??? question "Show Answer"
    The correct answer is **B**. In three dimensions \( g(E) \) is proportional to \( \sqrt{E} \), so four times the energy gives twice the density of states. Option A assumes a linear dependence. Option C is the two-dimensional result, where \( g \) is constant. Option D is the one-dimensional case, where \( g \) falls as \( 1/\sqrt{E} \).

    **Concept Tested:** Density of States

    **See:** [Density of States](index.md#density-of-states)

---

#### 9. In helium's \( 1s2s \) configuration, why does the triplet lie below the singlet?

<div class="upper-alpha" markdown>

1. The magnetic coupling of the two parallel spins strongly lowers the energy
2. Its antisymmetric spatial state keeps the electrons apart, reducing repulsion
3. Its symmetric spatial state keeps the electrons close, raising the attraction
4. The Pauli principle moves one of its electrons down into the lowest orbital

</div>

??? question "Show Answer"
    The correct answer is **B**. Triplet spins force an antisymmetric spatial state, whose repulsion energy is \( J - K \) rather than \( J + K \). Option A names the magnetic interaction, which is far weaker than this electrostatic effect. Option C reverses the spatial symmetry. Option D would change the configuration, and both levels remain \( 1s2s \).

    **Concept Tested:** Exchange Interaction

    **See:** [Exchange Interaction](index.md#exchange-interaction)

---

#### 10. Why do only a small fraction of a metal's conduction electrons contribute to its heat capacity at room temperature?

<div class="upper-alpha" markdown>

1. Only those near the Fermi energy have empty states within reach
2. Most electrons are bound tightly to ions and cannot move at all
3. At room temperature the electrons condense into one ground state
4. Electrons have no kinetic energy until heated past \( T_F \)

</div>

??? question "Show Answer"
    The correct answer is **A**. Exclusion blocks electrons deep in the Fermi sea, so only those within about \( k_B T \) of \( E_F \), a fraction near \( T/T_F \), can absorb heat. Option B concerns core electrons, not the conduction gas. Option C describes bosons. Option D is wrong because the gas has large kinetic energy even at zero temperature.

    **Concept Tested:** Fermi Gas

    **See:** [Fermi Energy](index.md#fermi-energy)

---
