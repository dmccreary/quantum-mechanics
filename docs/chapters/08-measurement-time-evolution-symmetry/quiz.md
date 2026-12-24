# Quiz: Measurement, Time Evolution, and Symmetry

Test your understanding of projective measurement, time evolution and symmetry with these review questions.

---

#### 1. In an ideal projective measurement that yields \( a_n \), what is the state immediately afterward?

<div class="upper-alpha" markdown>

1. \( \hat A|\psi\rangle \), divided by the value of the result that was measured
2. \( \hat P_n|\psi\rangle \), divided by the square root of its probability
3. \( \hat H|\psi\rangle \), divided by the energy of the measured system
4. \( |\psi\rangle \), left unchanged apart from an overall phase factor

</div>

??? question "Show Answer"
    The correct answer is **B**. The state is projected onto the eigenspace of the observed eigenvalue and renormalized by \( \sqrt{p_n} \). Option A applies the observable itself, which is not a physical measurement. Option C involves the Hamiltonian, which governs evolution between measurements. Option D is correct only if the state was already an eigenstate with that value.

    **Concept Tested:** Projective Measurement

    **See:** [Projective Measurement](index.md#projective-measurement)

---

#### 2. What is the time evolution operator for a time-independent Hamiltonian?

<div class="upper-alpha" markdown>

1. \( e^{-i\hat H t/\hbar} \)
2. \( e^{-\hat H t/\hbar} \)
3. \( e^{-i\hat p^{2} t/\hbar} \)
4. \( 1 - \hat H t/\hbar \)

</div>

??? question "Show Answer"
    The correct answer is **A**. Solving \( i\hbar\,d\hat U/dt = \hat H\hat U \) with \( \hat U(0) = \hat I \) gives the unitary exponential \( e^{-i\hat H t/\hbar} \). Option B lacks the factor \( i \), so it would shrink states and lose probability. Option C uses momentum, whose powers do not describe evolution in a potential. Option D is neither unitary nor exact, and it also lacks the factor \( i \).

    **Concept Tested:** Time Evolution Operator

    **See:** [Time Evolution Operator](index.md#time-evolution-operator)

---

#### 3. In the Heisenberg picture, which objects carry the time dependence?

<div class="upper-alpha" markdown>

1. The state, while all the operators stay at their initial values
2. Both the state and the operators, each with half the phase
3. The operators due to the perturbation, and the state the rest
4. The operators, while the state stays at its initial value

</div>

??? question "Show Answer"
    The correct answer is **D**. In the Heisenberg picture \( \hat A_H(t) = \hat U^\dagger\hat A\hat U \) and the state is fixed at \( |\psi(0)\rangle \). Option A describes the Schrödinger picture. Option B is not one of the pictures, and splitting a phase in half has no role. Option C is a garbled interaction picture, where operators follow \( \hat H_0 \) and the state follows the perturbation.

    **Concept Tested:** Heisenberg Picture

    **See:** [Heisenberg Picture](index.md#heisenberg-picture)

---

#### 4. Why do different pictures of quantum dynamics give the same predictions?

<div class="upper-alpha" markdown>

1. They each solve a different Hamiltonian that has the very same spectrum
2. They agree only on average, since single probabilities can differ
3. They only reassign one unitary factor within each expectation value
4. They apply only to stationary states, where nothing depends on time

</div>

??? question "Show Answer"
    The correct answer is **C**. The quantity \( \langle\psi(0)|\hat U^\dagger\hat A\hat U|\psi(0)\rangle \) can group \( \hat U \) with the state or with the operator, so every number is identical. Option A is false because one physical Hamiltonian is used. Option B is wrong since probabilities are expectation values of projectors. Option D is too narrow, as the pictures hold for any state.

    **Concept Tested:** Schrodinger Picture

    **See:** [Schrodinger Picture](index.md#schrodinger-picture)

---

#### 5. Why is momentum conserved when a system is symmetric under every translation?

<div class="upper-alpha" markdown>

1. Momentum commutes with position, so it cannot be changed by \( \hat H \)
2. Momentum generates translations, so it must commute with \( \hat H \)
3. Every momentum eigenstate stays fixed in space as time passes by
4. Every translation leaves each wavefunction exactly as it was before

</div>

??? question "Show Answer"
    The correct answer is **B**. Since \( \hat T(a) = e^{-ia\hat p/\hbar} \), invariance for all \( a \) requires \( [\hat H, \hat p] = 0 \), which makes momentum conserved. Option A is false, as \( [\hat x, \hat p] = i\hbar \). Option C misdescribes plane waves, which extend everywhere. Option D is wrong because translation shifts wavefunctions, leaving only the Hamiltonian unchanged.

    **Concept Tested:** Generator of Transformations

    **See:** [Translation Symmetry](index.md#translation-symmetry)

---

#### 6. For \( |\psi\rangle = (1, 2i, 1)^T/\sqrt{6} \) and \( A = \mathrm{diag}(1,1,2) \), what is the probability of obtaining \( A = 1 \)?

<div class="upper-alpha" markdown>

1. \( 5/6 \)
2. \( 2/3 \)
3. \( 1/6 \)
4. \( 1/2 \)

</div>

??? question "Show Answer"
    The correct answer is **A**. The eigenvalue 1 is degenerate, so both of the first two components count: \( (1 + 4)/6 = 5/6 \). Option B keeps only the second component, as if the measurement projected onto one basis vector. Option C is the probability of the other result, \( A = 2 \). Option D divides the outcomes equally between the two distinct eigenvalues.

    **Concept Tested:** Projective Measurement

    **See:** [Projective Measurement](index.md#projective-measurement)

---

#### 7. A two-level system with energies \( 1 \) eV and \( 4 \) eV is in a superposition. With \( h = 4.136\times10^{-15} \) eV·s, what is the period of its oscillating probabilities?

<div class="upper-alpha" markdown>

1. About \( 4.14 \) fs
2. About \( 1.03 \) fs
3. About \( 1.38 \) fs
4. About \( 0.83 \) fs

</div>

??? question "Show Answer"
    The correct answer is **C**. Only the energy difference of 3 eV sets the relative phase, so \( T = h/\Delta E = 4.136\times10^{-15}/3 \approx 1.38 \) fs. Option A divides by the lower energy alone. Option B divides by the upper energy alone. Option D divides by the sum of the two energies, which would depend on the chosen zero of energy.

    **Concept Tested:** Energy Basis Time Evolution

    **See:** [Time Evolution Operator](index.md#time-evolution-operator)

---

#### 8. A spin with \( \hat H = \hbar\omega\sigma_z/2 \) starts in \( (1,1)^T/\sqrt{2} \). What is \( \langle\sigma_x\rangle \) at time \( t = \pi/(3\omega) \)?

<div class="upper-alpha" markdown>

1. \( \sqrt{3}/2 \)
2. \( 1 \)
3. \( 0 \)
4. \( 1/2 \)

</div>

??? question "Show Answer"
    The correct answer is **D**. The average spin precesses with \( \langle\sigma_x\rangle = \cos\omega t \), so at \( \omega t = \pi/3 \) it equals \( 1/2 \). Option A is the value of \( \langle\sigma_y\rangle = \sin\omega t \). Option B assumes the expectation is conserved, although \( \sigma_x \) does not commute with \( \hat H \). Option C is the constant value of \( \langle\sigma_z\rangle \).

    **Concept Tested:** Schrodinger Picture

    **See:** [Schrodinger Picture](index.md#schrodinger-picture)

---

#### 9. A particle in the potential \( V = \lambda x^4 \) starts in a broad wave packet. Why might \( \langle x\rangle \) depart from the classical trajectory?

<div class="upper-alpha" markdown>

1. Ehrenfest's theorem fails for every potential that is not a constant
2. The mean force differs from the force at the mean position
3. The packet spreads, and spreading always deflects the mean position
4. The momentum is no longer related to the velocity of the mean

</div>

??? question "Show Answer"
    The correct answer is **B**. Ehrenfest gives \( d\langle p\rangle/dt = -\langle V'(x)\rangle \), and for a quartic potential this involves \( \langle x^3\rangle \), which differs from \( \langle x\rangle^3 \) when the packet is broad. Option A is false, since the theorem always holds. Option C is wrong because free and quadratic cases spread without deflection. Option D contradicts \( d\langle x\rangle/dt = \langle p\rangle/m \).

    **Concept Tested:** Ehrenfest Theorem

    **See:** [Ehrenfest Theorem](index.md#ehrenfest-theorem)

---

#### 10. A detector finds a particle, in the ground state of an infinite well, to be in the left half. What can be said about a later energy measurement?

<div class="upper-alpha" markdown>

1. It must give the ground energy, since no energy was added to the box
2. It gives the ground energy, since position and energy are compatible
3. It can give only odd levels, since the original state was symmetric
4. It can give several levels, since the collapsed state is a superposition

</div>

??? question "Show Answer"
    The correct answer is **D**. The projected wavefunction is nonzero only on the left, so it is no longer an energy eigenstate. Its expansion includes levels such as \( n = 2 \), with probability 0.360. Option A assumes a measurement cannot change the energy statistics. Option B is false because position and energy do not commute. Option C overlooks that collapse destroys the symmetry.

    **Concept Tested:** State Collapse

    **See:** [State Collapse](index.md#state-collapse)

---
