# Quiz: Hilbert Space, Operators, and Uncertainty

Test your understanding of Hilbert space, operators, commutators and uncertainty relations with these review questions.

---

#### 1. What is a Hilbert space?

<div class="upper-alpha" markdown>

1. A finite vector space in which every vector has unit length
2. A set of operators that all commute with one another
3. A complete vector space equipped with an inner product
4. A space of continuous functions with no inner product defined

</div>

??? question "Show Answer"
    The correct answer is **C**. A Hilbert space has vector addition, complex scalar multiplication, an inner product, and completeness, meaning that convergent sequences stay inside it. Option A is wrong because it may be infinite dimensional, and unit vectors alone do not form a vector space. Option B describes commuting operators. Option D omits the inner product, which supplies probabilities.

    **Concept Tested:** Hilbert Space

    **See:** [Hilbert Space](index.md#hilbert-space)

---

#### 2. Which bra corresponds to the ket \( \alpha|\psi\rangle \)?

<div class="upper-alpha" markdown>

1. \( \alpha\langle\psi| \)
2. \( \alpha^*\langle\psi| \)
3. \( -\alpha\langle\psi| \)
4. \( \langle\psi|/\alpha \)

</div>

??? question "Show Answer"
    The correct answer is **B**. The correspondence between kets and bras is antilinear, so scalars are conjugated when they cross over. Option A is the common slip, which can give negative or complex probabilities. Option C agrees with conjugation only when \( \alpha \) is purely imaginary. Option D inverts the scalar, which equals the conjugate only if \( |\alpha| = 1 \).

    **Concept Tested:** Dual Space and Bras

    **See:** [Dual Space and Bras](index.md#dual-space-and-bras)

---

#### 3. What is the value of the canonical commutator \( [\hat x, \hat p] \)?

<div class="upper-alpha" markdown>

1. \( -i\hbar \)
2. \( \hbar/2 \)
3. \( 0 \)
4. \( i\hbar \)

</div>

??? question "Show Answer"
    The correct answer is **D**. Acting on a test function, the product rule leaves \( (\hat x\hat p - \hat p\hat x)\psi = i\hbar\psi \), so the commutator is \( i\hbar \) times the identity. Option A is the value for the reversed order, \( [\hat p, \hat x] \). Option B is the lower bound on \( \Delta x\,\Delta p \) that follows from it. Option C would make position and momentum compatible.

    **Concept Tested:** Canonical Commutation Relation

    **See:** [Canonical Commutation Relation](index.md#canonical-commutation-relation)

---

#### 4. What does the operator \( |\chi\rangle\langle\chi| \), with \( |\chi\rangle \) normalized, do to a state \( |\psi\rangle \)?

<div class="upper-alpha" markdown>

1. It keeps the part of the state along \( |\chi\rangle \) and drops the rest
2. It returns the number giving the probability of finding \( |\chi\rangle \)
3. It rotates the state onto \( |\chi\rangle \) while keeping its length
4. It removes the part of the state along \( |\chi\rangle \) and keeps the rest

</div>

??? question "Show Answer"
    The correct answer is **A**. This projector returns \( |\chi\rangle \) multiplied by \( \langle\chi|\psi\rangle \), and applying it twice changes nothing more. Option B is \( \langle\psi|\hat P|\psi\rangle \), a number, whereas the projector is an operator. Option C describes a unitary transformation, but projection generally shortens the vector. Option D is the action of the complementary operator, identity minus the projector.

    **Concept Tested:** Outer Product and Projector

    **See:** [Outer Product and Projector](index.md#outer-product-and-projector)

---

#### 5. Why can \( \sum_n |n\rangle\langle n| \) be inserted anywhere in an expression, when the \( |n\rangle \) form an orthonormal basis?

<div class="upper-alpha" markdown>

1. It equals zero, because the basis states are mutually orthogonal
2. It commutes with every operator, because each term is Hermitian
3. It equals the identity, because the projectors leave nothing out
4. It equals one number, the total probability of the chosen state

</div>

??? question "Show Answer"
    The correct answer is **C**. Every state can be written as \( \sum_n |n\rangle\langle n|\psi\rangle \), so the operator in front is the identity, which is the completeness relation. Option A confuses orthogonality of the states with a vanishing sum. Option B is wrong because Hermitian terms need not commute with every operator. Option D treats an operator built from outer products as a scalar.

    **Concept Tested:** Completeness Relation

    **See:** [Completeness Relation](index.md#completeness-relation)

---

#### 6. Why are physical quantities represented by Hermitian operators?

<div class="upper-alpha" markdown>

1. Their entries are all real numbers in every choice of basis states
2. Their eigenvalues are real and their eigenstates can form a basis
3. Their products with one another are always Hermitian operators too
4. Their action on a state never changes the length of that state vector

</div>

??? question "Show Answer"
    The correct answer is **B**. Measurement results must be real numbers, and the eigenstates of an observable give an orthonormal basis in which any state can be expanded. Option A is false because Hermitian matrices can have complex off-diagonal entries. Option C is false, since \( \hat x\hat p \) is not Hermitian. Option D describes unitary operators instead.

    **Concept Tested:** Hermitian Operator

    **See:** [Hermitian Operator](index.md#hermitian-operator)

---

#### 7. For \( |\psi\rangle = (|1\rangle + 2i|2\rangle + |3\rangle)/\sqrt{6} \), with an orthonormal basis, what is the probability of finding the system in \( |2\rangle \)?

<div class="upper-alpha" markdown>

1. \( 2/3 \)
2. \( 1/3 \)
3. \( 2/\sqrt{6} \)
4. \( -2/3 \)

</div>

??? question "Show Answer"
    The correct answer is **A**. The amplitude is \( \langle 2|\psi\rangle = 2i/\sqrt{6} \), and its squared magnitude is \( 4/6 = 2/3 \). Option B treats all three states as equally weighted. Option C is the magnitude of the amplitude, not yet squared. Option D comes from squaring \( i \) without conjugating, which gives a negative number that cannot be a probability.

    **Concept Tested:** State Vector

    **See:** [State Vector](index.md#state-vector)

---

#### 8. Given \( [\hat x, \hat p] = i\hbar \), what is \( [\hat x, \hat p^2] \)?

<div class="upper-alpha" markdown>

1. \( i\hbar\,\hat p \)
2. \( -\hbar^2 \)
3. \( 2i\hbar\,\hat x \)
4. \( 2i\hbar\,\hat p \)

</div>

??? question "Show Answer"
    The correct answer is **D**. The product rule gives \( [\hat x, \hat p]\hat p + \hat p[\hat x, \hat p] = 2i\hbar\hat p \). Option A keeps only one of the two terms. Option B squares the basic commutator, which is not how commutators of products work. Option C has the correct numerical factor but the wrong operator, as it would arise from commuting \( \hat x^2 \) with \( \hat p \).

    **Concept Tested:** Commutator

    **See:** [Canonical Commutation Relation](index.md#canonical-commutation-relation)

---

#### 9. For \( A = \begin{pmatrix} 1 & i \\ 2 & 0 \end{pmatrix} \), what is the adjoint \( A^\dagger \)?

<div class="upper-alpha" markdown>

1. \( \begin{pmatrix} 1 & 2 \\ -i & 0 \end{pmatrix} \)
2. \( \begin{pmatrix} 1 & 2 \\ i & 0 \end{pmatrix} \)
3. \( \begin{pmatrix} 1 & -i \\ 2 & 0 \end{pmatrix} \)
4. \( \begin{pmatrix} 0 & -i \\ -2 & 1 \end{pmatrix} \)

</div>

??? question "Show Answer"
    The correct answer is **A**. The adjoint is the conjugate transpose: rows become columns, and each entry is conjugated, so the \( i \) moves to the lower left as \( -i \). Option B transposes without conjugating. Option C conjugates without transposing. Option D is closer to the adjugate used in computing an inverse, which is a different construction.

    **Concept Tested:** Adjoint Operator

    **See:** [Adjoint Operator](index.md#adjoint-operator)

---

#### 10. Observables \( A \) and \( B \) commute, and one eigenvalue of \( A \) is doubly degenerate. What can be said about an eigenvector of \( A \) with that eigenvalue?

<div class="upper-alpha" markdown>

1. It must also be an eigenvector of \( B \), since the operators commute
2. It can never be an eigenvector of \( B \), since there is degeneracy
3. It gives a sharp value of \( B \) only if that value equals that of \( A \)
4. It need not be one of \( B \), but a shared basis can still be chosen

</div>

??? question "Show Answer"
    The correct answer is **D**. Commuting operators share a complete eigenbasis, but within a degenerate eigenspace of \( A \) only certain combinations also diagonalize \( B \). Option A holds only for nondegenerate eigenvalues. Option B is too strong, since suitably chosen combinations are shared eigenvectors. Option C is wrong because joint eigenstates can carry unrelated values of the two quantities.

    **Concept Tested:** Compatible Observables

    **See:** [Compatible Observables](index.md#compatible-observables)

---
