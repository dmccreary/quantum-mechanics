# Quiz: Entanglement, Bell Inequalities, and Decoherence

Test your understanding of entanglement, density matrices, Bell tests and decoherence with these review questions.

---

#### 1. What does the relaxation time \( T_1 \) of a two-level system describe?

<div class="upper-alpha" markdown>

1. The vanishing of coherences without any exchange of energy
2. The time a pi pulse needs to exchange the two populations
3. The return of populations to equilibrium by energy exchange
4. The loss of coherence caused by static differences between spins

</div>

??? question "Show Answer"
    The correct answer is **C**. \( T_1 \) sets how fast populations relax to their equilibrium values as the system trades energy with its environment. Option A describes pure dephasing, with time constant \( T_\phi \). Option B is a control duration set by drive strength, not a decay time. Option D belongs to \( T_2^* \), whose static part a spin echo can undo.

    **Concept Tested:** Relaxation and Dephasing Times

    **See:** [Relaxation and Dephasing Times](index.md#relaxation-and-dephasing-times)

---

#### 2. Which measurement distinguishes the state \( |{+}\rangle \) from an equal mixture of \( |0\rangle \) and \( |1\rangle \)?

<div class="upper-alpha" markdown>

1. A measurement in the \( z \) basis, which only the state \( |{+}\rangle \) answers with certainty
2. A measurement in the \( x \) basis, which only \( |{+}\rangle \) answers with certainty
3. A measurement in the \( z \) basis, repeated often enough to show a different ratio
4. No measurement, since their two density matrices have identical diagonal elements

</div>

??? question "Show Answer"
    The correct answer is **B**. In the \( x \) basis \( |{+}\rangle \) always gives plus, while the mixture gives plus half the time, because only the superposition has coherences. Option A and option C fail since both sources give 0 and 1 equally along \( z \). Option D stops at the populations and ignores the off-diagonal elements that other bases reveal.

    **Concept Tested:** Superposition Versus Mixture

    **See:** [Superposition Versus Mixture](index.md#superposition-versus-mixture)

---

#### 3. Why can Alice not use a shared singlet to send Bob a message by choosing her measurement axis?

<div class="upper-alpha" markdown>

1. Bob's reduced density matrix is the same whichever axis she chooses
2. Bob's particle only changes after a signal reaches it at light speed
3. Alice's measurement destroys the entanglement before Bob can act
4. Bob cannot measure along the same axis that Alice selected earlier

</div>

??? question "Show Answer"
    The correct answer is **A**. Averaged over Alice's unknown outcomes, Bob's state is \( I/2 \) for any axis, or for no measurement, so his statistics carry no information. Option B posits a physical signal that the theory does not contain. Option C is beside the point, since a single shot reveals nothing. Option D is false, as Bob may choose any axis.

    **Concept Tested:** No-Signaling Principle

    **See:** [No-Signaling Principle](index.md#no-signaling-principle)

---

#### 4. Alice holds qubit A of \( \cos 60^\circ|00\rangle + \sin 60^\circ|11\rangle \). What is the purity \( \mathrm{Tr}\,\rho_A^{2} \) of her reduced state?

<div class="upper-alpha" markdown>

1. \( 1.000 \)
2. \( 0.500 \)
3. \( 0.750 \)
4. \( 0.625 \)

</div>

??? question "Show Answer"
    The correct answer is **D**. The partial trace removes the cross terms, leaving \( \rho_A = \mathrm{diag}(0.25, 0.75) \), so the purity is \( 0.0625 + 0.5625 = 0.625 \). Option A is the purity of the joint state, not of the part. Option B applies only to maximal entanglement at \( 45^\circ \). Option C reports the larger population instead of the sum of squares.

    **Concept Tested:** Reduced Density Matrix

    **See:** [Reduced Density Matrix](index.md#reduced-density-matrix)

---

#### 5. A qubit has \( T_1 = 50 \) µs and pure dephasing time \( T_\phi = 100 \) µs. What is \( T_2 \)?

<div class="upper-alpha" markdown>

1. \( 33 \) µs
2. \( 150 \) µs
3. \( 100 \) µs
4. \( 50 \) µs

</div>

??? question "Show Answer"
    The correct answer is **D**. The rates add as \( 1/T_2 = 1/(2T_1) + 1/T_\phi = 1/100 + 1/100 \) per microsecond, so \( T_2 = 50 \) µs. Option A drops the factor of two on \( T_1 \). Option B adds the times instead of the rates. Option C is the value \( 2T_1 \), the ceiling reached only without pure dephasing.

    **Concept Tested:** Relaxation and Dephasing Times

    **See:** [Relaxation and Dephasing Times](index.md#relaxation-and-dephasing-times)

---

#### 6. Which of these two-qubit states is entangled?

<div class="upper-alpha" markdown>

1. \( (|00\rangle + |01\rangle + |10\rangle + |11\rangle)/2 \)
2. \( (|00\rangle - |01\rangle + |10\rangle - |11\rangle)/2 \)
3. \( (|00\rangle + |01\rangle + |10\rangle - |11\rangle)/2 \)
4. \( (|00\rangle + |01\rangle - |10\rangle - |11\rangle)/2 \)

</div>

??? question "Show Answer"
    The correct answer is **C**. A state is a product exactly when \( c_{00}c_{11} - c_{01}c_{10} = 0 \). For option C this equals \( -1/2 \), so it cannot be factored. The others give zero: option A is \( |{+}\rangle|{+}\rangle \), option B is \( |{+}\rangle|{-}\rangle \) and option D is \( |{-}\rangle|{+}\rangle \). Counting minus signs alone does not decide the question.

    **Concept Tested:** Product and Separable States

    **See:** [Product and Separable States](index.md#product-and-separable-states)

---

#### 7. A controlled-NOT copies \( |0\rangle \) and \( |1\rangle \) correctly. Why does it fail to copy \( |{+}\rangle \)?

<div class="upper-alpha" markdown>

1. Linearity produces an entangled pair instead of two copies of \( |{+}\rangle \)
2. The gate is not unitary when its input is a superposition of basis states
3. The gate measures the input first, which collapses it to \( |0\rangle \) or \( |1\rangle \)
4. The second qubit starts in a state orthogonal to every possible input

</div>

??? question "Show Answer"
    The correct answer is **A**. Applying the gate term by term gives \( (|00\rangle + |11\rangle)/\sqrt2 \), which is not \( |{+}\rangle|{+}\rangle \); a unitary can copy only mutually orthogonal states. Option B is false, since the gate is unitary on all inputs. Option C adds a measurement that never occurs. Option D is false and would not explain the failure.

    **Concept Tested:** No-Cloning Theorem

    **See:** [No-Cloning Theorem](index.md#no-cloning-theorem)

---

#### 8. An atom in \( \alpha|0\rangle + \beta|1\rangle \) scatters a photon that escapes uncollected. When does the atom behave as a mixture?

<div class="upper-alpha" markdown>

1. Only after an experimenter catches the photon and reads it
2. When the two possible photon states are nearly orthogonal
3. When the two possible photon states are nearly identical
4. Only if the scattering transfers energy from the atom

</div>

??? question "Show Answer"
    The correct answer is **B**. The atom's coherence is \( \alpha\beta^*\langle E_1|E_0\rangle \), which vanishes when the outgoing states distinguish the alternatives. Option A requires an observer, but the existence of the record is enough. Option C leaves the coherence almost intact. Option D confuses dephasing with relaxation, since coherence can be lost without energy exchange.

    **Concept Tested:** Decoherence

    **See:** [How Coherence Is Lost](index.md#how-coherence-is-lost)

---

#### 9. What does a source that emits \( |0\rangle \) or \( |1\rangle \) at random share with one half of a Bell pair, when only that qubit can be measured?

<div class="upper-alpha" markdown>

1. A pure state vector that the experimenter has not yet determined
2. Coherences of one half, which appear in the \( x \) basis alone
3. A density matrix of \( I/2 \), so no local measurement separates them
4. A Bloch vector of unit length pointing in an unknown direction

</div>

??? question "Show Answer"
    The correct answer is **C**. Both are described by \( \rho = I/2 \), and every prediction for one qubit follows from its density matrix. Option A assumes a definite vector exists, which is false for half of an entangled pair. Option B describes \( |{+}\rangle \), which has off-diagonal elements. Option D describes a pure state; this Bloch vector has zero length.

    **Concept Tested:** Density Matrix

    **See:** [Reduced Density Matrix](index.md#reduced-density-matrix)

---

#### 10. A group reports \( |S| = 2.30 \) with a standard error of \( 0.25 \) and claims to have refuted local hidden variables. How should the claim be judged?

<div class="upper-alpha" markdown>

1. Accept it, because any value of \( |S| \) above \( 2 \) violates the local bound
2. Reject it, because quantum mechanics predicts \( 2.83 \) at all detector angles
3. Accept it, because the excess is larger than the standard error itself
4. Withhold it, because the excess is only about \( 1.2 \) standard errors

</div>

??? question "Show Answer"
    The correct answer is **D**. The excess over the bound, \( 0.30 \), is just over one standard error, so chance scatter could produce it; more pairs are needed. Option A ignores statistical uncertainty. Option B is wrong because \( 2\sqrt2 \) arises only for particular settings. Option C sets far too weak a standard for overturning a whole class of theories.

    **Concept Tested:** CHSH Inequality

    **See:** [CHSH Inequality](index.md#chsh-inequality)

---
