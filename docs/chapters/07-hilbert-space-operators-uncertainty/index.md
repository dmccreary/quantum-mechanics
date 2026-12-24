---
title: "Hilbert Space, Operators, and Uncertainty"
description: "Wave mechanics restated as linear algebra: Dirac notation, operators, spectral decomposition, commutators, and uncertainty relations."
generated_by: claude skill chapter-content-generator
date: "2026-12-23 20:57:32"
version: 1.11
---

# Hilbert Space, Operators, and Uncertainty

## Summary

This chapter restates wave mechanics as linear algebra in Hilbert space. After this chapter, students can translate between wavefunction, Dirac, and matrix descriptions and derive uncertainty relations from commutators.

## Concepts Covered

<details markdown="1">
<summary>22 concepts and their impact scores</summary>

| Concept | Concept Impact Score |
|---------|-----------------------|
| Hilbert Space | 13377 |
| State Vector | 13107 |
| Dirac Notation | 11565 |
| Dual Space and Bras | 3880 |
| Linear Operator | 7684 |
| Outer Product and Projector | 913 |
| Completeness Relation | 845 |
| Adjoint Operator | 2966 |
| Hermitian Operator | 2615 |
| Observable | 807 |
| Operator Eigenvalue Problem | 1807 |
| Spectral Decomposition | 794 |
| Unitary Operator | 350 |
| Matrix Representation | 14 |
| Change of Basis | 12 |
| Position and Momentum Bases | 1 |
| Commutator | 3790 |
| Canonical Commutation Relation | 1881 |
| Compatible Observables | 886 |
| Complete Set of Observables | 1 |
| General Uncertainty Relation | 12 |
| Energy-Time Uncertainty | 10 |

</details>

## Prerequisites

This chapter builds on concepts from:

- [Chapter 2: Complex Numbers, Probability, and Linear Algebra](../02-complex-numbers-probability-linear-algebra/index.md)
- [Chapter 3: Differential Equations, Fourier Analysis, and Hamiltonian Mechanics](../03-differential-equations-fourier-hamiltonian/index.md)
- [Chapter 4: The Wavefunction and the Schrödinger Equation](../04-wavefunction-schrodinger-equation/index.md)
- [Chapter 5: Bound States and the Harmonic Oscillator](../05-bound-states-harmonic-oscillator/index.md)
- [Chapter 6: Wave Packets, Scattering, and Tunneling](../06-wave-packets-scattering-tunneling/index.md)

---

!!! mascot-welcome "One Theory, Many Costumes"
    ![Fermi waving welcome](../../img/mascot/welcome.png){ class="mascot-admonition-img" }
    Fellow investigators, so far you have solved one differential equation at a time, and now you get the machine behind all of them. By the end you can move a state between wavefunctions, kets and matrices, and predict what a measurement can and cannot pin down. But does the math check out?

The wave mechanics of [Chapter 4](../04-wavefunction-schrodinger-equation/index.md) works, but it hides its own structure. Expansion in energy eigenstates, the orthogonality of the [square-well solutions](../05-bound-states-harmonic-oscillator/index.md) and the Fourier link between position and momentum are all one idea: a quantum state is a vector, and \( \psi(x) \) is only one list of its components. The vector algebra of [Chapter 2](../02-complex-numbers-probability-linear-algebra/index.md) now carries the whole theory, extended to infinitely many dimensions.

## States as Vectors

In Chapter 6 we used a packet's complex position wavefunction to locate its center and its Fourier amplitudes to predict its motion. If we saved both descriptions, would we have twice as much information? Either one lets us reconstruct the other. A state vector gives us a name for what both descriptions share.

### Hilbert Space

A **vector space** is any set whose members can be added and multiplied by complex numbers without leaving the set. An **inner product** assigns a complex number \( \langle f|g\rangle \) to each ordered pair of members. In this book it is linear in the second argument, it satisfies \( \langle f|g\rangle = \langle g|f\rangle^* \), and \( \langle f|f\rangle \ge 0 \), with equality only for the zero vector. A **Hilbert space** is a vector space with an inner product that is also **complete**: every sequence whose members crowd ever closer together converges to a member of the space.

Completeness matters only in infinite dimensions, where it guarantees that an infinite series of states with shrinking tails really is a state. Two Hilbert spaces cover most of this course:

- \( \mathbb{C}^N \), columns of \( N \) complex numbers, with \( \langle a|b\rangle = \sum_n a_n^* b_n \). Spin and qubits live here.
- \( L^2 \), the square-integrable functions, with

\[ \langle f|g\rangle = \int f^*(x)\, g(x)\, dx, \qquad \int |f(x)|^2 dx < \infty . \]

The squared **norm** \( \|f\|^2 = \langle f|f\rangle \) is the total probability, so physical states have norm 1. A set \( \{u_n\} \) is **orthonormal** when \( \langle u_m|u_n\rangle = \delta_{mn} \), and it is an **orthonormal basis** when every member of the space can be written \( f = \sum_n c_n u_n \) with \( c_n = \langle u_n|f\rangle \). Convergence here means that the norm of the error goes to zero, not that the series matches at every point.

**Worked example.** In an infinite well of width \( a \), take \( \psi(x) = \sqrt{30/a^5}\,x(a-x) \) and the basis \( u_n(x) = \sqrt{2/a}\sin(n\pi x/a) \). Two integrations by parts give

\[ c_n = \langle u_n|\psi\rangle = \frac{8\sqrt{15}}{n^3\pi^3} \quad (n \text{ odd}), \qquad c_n = 0 \quad (n \text{ even}). \]

Then \( c_1 = 0.99928 \), \( c_3 = 0.03701 \) and \( c_5 = 0.00799 \). The ground state alone carries \( |c_1|^2 = 0.99856 \) of the probability. The function is an infinite-component vector that points almost along one axis. Because \( \sum_{\text{odd } n} n^{-6} = \pi^6/960 \), the squares add exactly to 1, as they must.

#### Diagram: Functions as Vectors

<iframe src="../../sims/hilbert-basis-expansion-builder/main.html" width="100%" height="559px" scrolling="no"></iframe>

[Run the Functions as Vectors MicroSim Fullscreen](../../sims/hilbert-basis-expansion-builder/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Functions as Vectors</summary>
Type: microsim
**sim-id:** hilbert-basis-expansion-builder<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** calculate<br/>
**Learning Objective:** The learner will calculate the probability captured by the first N sine-basis components of a state in an infinite square well.

**Prerequisites:** orthonormal basis, expansion coefficient, norm, infinite square well (defined above).

**Evidence of Mastery:** For each of three states, the learner types the captured probability for N = 3 before it is shown. An answer is correct within ±0.002. Mastery is 2 of 3 on the first attempt.

**Misconceptions:** (1) Every basis function is needed to get close to a state. (2) Probabilities are the coefficients rather than their squared magnitudes.

**Instructional Rationale:** Committing a sum of squared coefficients before seeing it makes the learner execute the expansion rule rather than watch a curve fit.

**Content:** Well width a = 1. Basis u_n = √2 sin(nπx). The sim plots the chosen state, the partial sum through n = N, and a bar for each |c_n|².

| State | Formula | Coefficients | Captured at N = 3 |
|---|---|---|---|
| Parabola | √30 x(1−x) | c_n = 8√15/(nπ)³ for odd n, else 0 | 0.999925 |
| Equal mix | (u_1 + u_2)/√2 | c_1 = c_2 = 1/√2, else 0 | 1.000 |
| Flat | 1 for 0 < x < 1 | c_n = 2√2/(nπ) for odd n, else 0 | 0.901 |

Displayed quantities: Σ|c_n|² through N, and the norm of the error, √(1 − Σ|c_n|²).

**Provenance:** Parabola values from the worked example in "Hilbert Space"; the other states are computed from the Rules.

**Rules:** N has min 1, max 25, step 2, default 1 (odd values only). Captured probability is the sum of |c_n|² for n <= N. The flat state does not vanish at the walls, so its partial sums overshoot near x = 0 and x = 1 while the norm of the error still tends to zero.

**Learner Activity:**

1. The learner chooses a state and reads the coefficient formula.
2. The learner types the captured probability for N = 3 and checks it.
3. The learner raises N and compares how fast the three states converge, noticing that the flat state is slowest and never matches at the walls.

**Feedback:** Two attempts per state. Correct: "Correct: the first components carry <value>." Incorrect: "Square each coefficient, then add the terms with n <= 3." The value is revealed after the second miss. The score counts first-attempt successes out of 3.

**Starting State:** Parabola selected, N = 1, one bar shown, with the question "How much probability do n = 1 and n = 3 carry together?"

**Chapter Anchors:** c_1 = 0.99928, c_3 = 0.03701, c_5 = 0.00799, |c_1|² = 0.99856 for the parabola.
</details>

### State Vector

The **state vector** \( |\psi\rangle \) is the normalized member of Hilbert space that represents everything that can be predicted about a system. The wavefunction is its set of components along the position axis. The numbers \( c_n \) above are components of the same vector along the energy axes. Neither list is more fundamental than the other.

Two rules make the description precise. First, the state is normalized, \( \langle\psi|\psi\rangle = 1 \). Second, \( |\psi\rangle \) and \( e^{i\theta}|\psi\rangle \) describe the same physical state, because every probability has the form \( |\langle\phi|\psi\rangle|^2 \) and the **global phase** \( e^{i\theta} \) cancels. A **relative phase** between components does not cancel.

The probability of finding a system prepared in \( |\psi\rangle \) to be in the state \( |\phi\rangle \) is \( |\langle\phi|\psi\rangle|^2 \). The inner product itself is the **probability amplitude**.

**Worked example.** A three-state system, such as an atom with three relevant levels, has basis states \( |1\rangle, |2\rangle, |3\rangle \) and is prepared in

\[ |\psi\rangle = \frac{1}{\sqrt6}\bigl(|1\rangle + 2i\,|2\rangle + |3\rangle\bigr). \]

The norm is \( (1+4+1)/6 = 1 \). Compare it with two other states:

| Test state \( \lvert\phi\rangle \) | Amplitude \( \langle\phi\vert\psi\rangle \) | Probability |
|---|---|---|
| \( \lvert 2\rangle \) | \( 2i/\sqrt6 \) | 2/3 |
| \( (\lvert1\rangle + \lvert3\rangle)/\sqrt2 \) | \( 1/\sqrt3 \) | 1/3 |
| \( (\lvert1\rangle + i\lvert2\rangle)/\sqrt2 \) | \( \sqrt3/2 \) | 3/4 |

The last amplitude is \( (1\cdot 1 + (-i)(2i))/\sqrt{12} = 3/\sqrt{12} \). Flip the sign of the \( i \) in the test state and the probability falls to \( 1/12 \). The relative phase is physical.

!!! mascot-thinking "The Vector Is Not the List"
    ![Fermi thinking](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    An arrow on the floor does not change when you rotate the floor tiles, although its two coordinates do. Treat \( |\psi\rangle \) as the arrow, and \( \psi(x) \), \( \phi(p) \) and \( c_n \) as coordinates read off three different sets of tiles.

### Dirac Notation

**Dirac notation** writes a vector as a **ket** \( |\psi\rangle \) and an inner product as a **bracket** \( \langle\phi|\psi\rangle \). The label inside the ket is only a name: a quantum number, as in \( |n\rangle \); a position, as in \( |x\rangle \); or a description, as in \( |\text{up}\rangle \). The rules you need are few:

- Kets add and scale: \( |\chi\rangle = \alpha|\psi\rangle + \beta|\phi\rangle \).
- The bracket is linear in the ket: \( \langle\phi|\chi\rangle = \alpha\langle\phi|\psi\rangle + \beta\langle\phi|\phi\rangle \).
- Swapping the order conjugates: \( \langle\psi|\phi\rangle = \langle\phi|\psi\rangle^* \).

The payoff is that calculations can be done without choosing a representation. The wavefunction itself is a bracket, \( \psi(x) = \langle x|\psi\rangle \), and the energy coefficients are \( c_n = \langle n|\psi\rangle \).

**Worked example.** Let \( |1\rangle \) and \( |2\rangle \) be the two lowest states of a harmonic oscillator and \( |\psi\rangle = (3|1\rangle + 4i|2\rangle)/5 \), \( |\phi\rangle = (|1\rangle + |2\rangle)/\sqrt2 \). Using only orthonormality,

\[ \langle\phi|\psi\rangle = \frac{1}{5\sqrt2}\bigl(3\langle1|1\rangle + 4i\langle2|2\rangle\bigr) = \frac{3+4i}{5\sqrt2}, \qquad |\langle\phi|\psi\rangle|^2 = \frac12 . \]

No integral or Hermite polynomial appeared. The same line holds for any two orthonormal states of any system.

| Object | Dirac | Components | Wavefunction |
|---|---|---|---|
| State | \( \lvert\psi\rangle \) | column \( c_n \) | \( \psi(x) \) |
| Overlap | \( \langle\phi\vert\psi\rangle \) | \( \sum_n d_n^* c_n \) | \( \int \phi^*\psi\,dx \) |
| Coefficient | \( \langle n\vert\psi\rangle \) | \( c_n \) | \( \int u_n^*\psi\,dx \) |

### Dual Space and Bras

The symbol \( \langle\phi| \) has a meaning of its own. It is a **bra**: a linear function that accepts a ket and returns the number \( \langle\phi|\psi\rangle \). The set of all such continuous linear functions is the **dual space** of the Hilbert space. It is itself a vector space, and the **Riesz representation theorem** states that each of its members comes from exactly one ket. So kets and bras are in one-to-one correspondence.

The correspondence is **antilinear**, meaning that scalars are conjugated on the way across:

\[ \alpha|\psi\rangle + \beta|\phi\rangle \;\longleftrightarrow\; \alpha^*\langle\psi| + \beta^*\langle\phi| . \]

In components, a ket is a column and its bra is the **conjugate transpose**, a row of complex conjugates. In function language, \( \langle\phi| \) is the instruction "multiply by \( \phi^* \) and integrate".

**Worked example.** For \( |\psi\rangle = (1, 2i, 1)^T/\sqrt6 \) the bra is \( \langle\psi| = (1, -2i, 1)/\sqrt6 \). Row times column gives \( (1 + 4 + 1)/6 = 1 \). Had you transposed without conjugating, you would get \( (1 - 4 + 1)/6 = -1/3 \), a negative "length squared".

The dual space also holds a trap. The object \( \langle x_0| \), which returns \( \psi(x_0) \), is linear but not continuous on \( L^2 \), and no square-integrable ket corresponds to it. We use it anyway, with the care described under position and momentum bases below.

!!! mascot-warning "Conjugate on the Way to the Bra"
    ![Fermi warning you](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    A common slip is to turn \( i|\phi\rangle \) into \( i\langle\phi| \). The bra is \( -i\langle\phi| \), and forgetting this produces negative or complex probabilities, so check that \( \langle\psi|\psi\rangle \) comes out real and positive.

#### Diagram: Ket, Bra, and Bracket Lab

<iframe src="../../sims/ket-bra-inner-product-lab/main.html" width="100%" height="570px" scrolling="no"></iframe>

[Run the Ket, Bra, and Bracket Lab MicroSim Fullscreen](../../sims/ket-bra-inner-product-lab/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Ket, Bra, and Bracket Lab</summary>
Type: microsim
**sim-id:** ket-bra-inner-product-lab<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** calculate<br/>
**Learning Objective:** The learner will calculate bras, brackets and transition probabilities for two-component complex state vectors.

**Prerequisites:** ket, bra, complex conjugate, probability amplitude (defined above).

**Evidence of Mastery:** The learner answers 6 items, committing an answer before it is checked. Mastery is 5 of 6 on the first attempt.

**Misconceptions:** (1) A bra is the transpose without conjugation. (2) A global phase changes probabilities. (3) The bracket is symmetric.

**Instructional Rationale:** Repeated small computations with immediate, specific feedback expose conjugation errors that reading does not.

**Content:** Vectors: A = (3, 4i)/5, B = (1, 1)/√2.

| # | Question | Answer | Reason shown as feedback |
|---|---|---|---|
| 1 | Bra of A | (3, −4i)/5 | Transpose and conjugate every component |
| 2 | ⟨B\|A⟩ | (3+4i)/(5√2) | B is real, so its bra has the same entries |
| 3 | ⟨A\|B⟩ | (3−4i)/(5√2) | Swapping the order conjugates the bracket |
| 4 | \|⟨B\|A⟩\|² | 1/2 | (9+16)/50 |
| 5 | \|⟨B\|C⟩\|² where C = iA | 1/2 | A global phase has unit magnitude and cancels |
| 6 | \|⟨B\|D⟩\|² where D = (3, 4)/5 | 49/50 | Changing a relative phase changes the probability |

Each item offers four choices. Distractors: item 1 (3, 4i)/5, (3, 4)/5, (−3, 4i)/5; item 2 (3−4i)/(5√2), 7/(5√2), 7i/(5√2); item 3 (3+4i)/(5√2), −(3+4i)/(5√2), 7/(5√2); item 4 1, 49/50, 7/50; item 5 −1/2, i/2, 1; item 6 1/2, 7/5, 1.

**Provenance:** From "Dirac Notation" and "Dual Space and Bras"; vectors are illustrative.

**Rules:** Inner product is conjugate-linear in the first argument and linear in the second. Probability is the squared magnitude.

**Learner Activity:**

1. The learner reads the two vectors and picks an answer to item 1.
2. After checking, the sim shows the row-times-column arithmetic.
3. The learner completes items 2 to 6 in order, then may vary the relative phase of A from 0 to 360 degrees (step 15, default 90) and watch the probability change, while a global phase control with the same range leaves it fixed.

**Feedback:** Fixed order, one scored attempt per item, unlimited unscored retries. The reason column is the feedback text for right and wrong answers. A score out of 6 is shown.

**Starting State:** Vectors A and B with item 1: "Which row is the bra of A?"

**Chapter Anchors:** The bracket (3+4i)/(5√2) and probability 1/2; the probability 49/50 appears under "Outer Product and Projector".
</details>

## Operators

### Linear Operator

An **operator** \( \hat{A} \) is a rule that turns a ket into another ket. It is a **linear operator** when

\[ \hat{A}\bigl(\alpha|\psi\rangle + \beta|\phi\rangle\bigr) = \alpha\hat{A}|\psi\rangle + \beta\hat{A}|\phi\rangle . \]

Linearity is what makes superposition survive: act on a sum and you get the sum of the actions. Multiplication by \( x \), differentiation, any matrix and the Hamiltonian of [Chapter 3](../03-differential-equations-fourier-hamiltonian/index.md) are linear. Squaring a function is not, since \( (f+g)^2 \ne f^2 + g^2 \). Operators compose, \( \hat{A}\hat{B}|\psi\rangle = \hat{A}(\hat{B}|\psi\rangle) \), and the order generally matters.

A linear operator is completely determined by what it does to a basis. That is why a matrix can stand for it.

**Worked example.** Take \( D = d/dx \) acting on the space spanned by \( 1, x, x^2 \). Its action is \( D1 = 0 \), \( Dx = 1 \), \( Dx^2 = 2x \). Writing each result as a column of coefficients gives

\[ D = \begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 2 \\ 0 & 0 & 0 \end{pmatrix}. \]

To differentiate \( 5 + 3x - 4x^2 \), multiply \( D \) by the column \( (5, 3, -4)^T \) and obtain \( (3, -8, 0)^T \), which is \( 3 - 8x \). Calculus has become matrix arithmetic. The third derivative of anything in this space vanishes, and indeed \( D^3 = 0 \).

| Operator | Action | Linear? |
|---|---|---|
| Position \( \hat{x} \) | \( x\,\psi(x) \) | Yes |
| Momentum \( \hat{p} \) | \( -i\hbar\, d\psi/dx \) | Yes |
| Hamiltonian \( \hat{H} \) | \( \hat{p}^2\psi/2m + V\psi \) | Yes |
| Squaring | \( \psi^2 \) | No |
| Complex conjugation | \( \psi^* \) | No (antilinear) |

#### Diagram: Linear Operator and Eigenvector Explorer

<iframe src="../../sims/real-operator-eigendirection-finder/main.html" width="100%" height="634px" scrolling="no"></iframe>

[Run the Linear Operator and Eigenvector Explorer MicroSim Fullscreen](../../sims/real-operator-eigendirection-finder/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Linear Operator and Eigenvector Explorer</summary>
Type: microsim
**sim-id:** real-operator-eigendirection-finder<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Template:** https://github.com/dmccreary/linear-algebra/tree/main/docs/sims/eigenvector-transformation<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** examine<br/>
**Learning Objective:** The learner will examine how a 2×2 real operator moves unit vectors in order to locate its eigendirections and eigenvalues.

**Prerequisites:** linear operator, matrix action on a column (defined above), eigenvalue and eigenvector from Chapter 2.

**Evidence of Mastery:** For each of four matrices the learner submits the direction or directions, in degrees, at which the output is parallel to the input, or declares that there are none. Correct within ±3 degrees. Mastery is 3 of 4 matrices.

**Misconceptions:** (1) Every operator has two real eigendirections. (2) Eigenvalues must be positive. (3) The output is always a rotated copy of the input.

**Instructional Rationale:** Searching for parallel output turns the eigenvalue equation into a structural property the learner must detect.

**Content:**

| Matrix (rows) | Eigendirections (degrees, modulo 180) | Eigenvalues | Note shown after submission |
|---|---|---|---|
| (2, 0), (0, 1) | 0 and 90 | 2 and 1 | A stretch along the axes |
| (0, 1), (1, 0) | 45 and 135 | 1 and −1 | A reflection; negative eigenvalue reverses the vector |
| (0, −1), (1, 0) | none | ±i | A rotation by 90 degrees leaves no real direction fixed |
| (3, 1), (1, 3) | 45 and 135 | 4 and 2 | Symmetric matrix, orthogonal eigenvectors |

**Provenance:** Illustrative matrices; eigenvalues follow from det(A − λI) = 0.

**Rules:** Input is a unit vector at angle θ: min 0, max 359, step 1, default 20 degrees. Output is A applied to the input. The two are parallel when the cross product of input and output is zero within the tolerance above.

**Learner Activity:**

1. The learner turns the input vector and watches the output vector move.
2. At each parallel position the learner records the angle.
3. The learner submits the list, or "no real eigenvector", and then sees the eigenvalues and note.

**Feedback:** One submission plus one retry per matrix. Correct: the note. Incorrect on first try: "Look for input and output on the same line, including opposite directions." Answers are revealed after the second try. A score out of 4 is shown.

**Starting State:** The first matrix with the input at 20 degrees and the question "At which angles does the operator only rescale?"

**Chapter Anchors:** none.
</details>

### Outer Product and Projector

Read the symbols from right to left. In \( |u\rangle\langle v|\psi\rangle \), the bra first extracts the number \( \langle v|\psi\rangle \). That number scales the output vector \( |u\rangle \). Leaving the input slot empty gives an operator that accepts any vector and always returns a multiple of \( |u\rangle \).

Writing a ket to the left of a bra, \( |\phi\rangle\langle\chi| \), gives an **outer product**. It is an operator: fed a ket \( |\psi\rangle \), it returns \( |\phi\rangle \) multiplied by the number \( \langle\chi|\psi\rangle \). In components it is a column times a row, which is a matrix.

When the same normalized state appears on both sides, the result is a **projector**,

\[ \hat{P}_\chi = |\chi\rangle\langle\chi| . \]

It keeps the part of a vector along \( |\chi\rangle \) and discards the rest. Projecting twice changes nothing more, so \( \hat{P}^2 = \hat{P} \), and therefore the only eigenvalues are 1 and 0. The probability of passing the test "is the system in \( |\chi\rangle \)?" is

\[ \langle\psi|\hat{P}_\chi|\psi\rangle = |\langle\chi|\psi\rangle|^2 . \]

A sum of projectors onto orthonormal states projects onto the subspace they span. This is how degenerate outcomes are handled.

**Worked example.** Take a two-state system with \( |\psi\rangle = (3, 4i)^T/5 \) and \( |\chi\rangle = (1, i)^T/\sqrt2 \). Then

\[ \hat{P}_\chi = \frac12\begin{pmatrix} 1 \\ i \end{pmatrix}\begin{pmatrix} 1 & -i \end{pmatrix} = \frac12\begin{pmatrix} 1 & -i \\ i & 1 \end{pmatrix}. \]

Squaring the matrix returns it, as required. Applying it gives \( \hat{P}_\chi|\psi\rangle = \tfrac{7}{10}(1, i)^T \), a vector along \( |\chi\rangle \) with squared length \( 2 \times 0.49 = 0.98 \). That is the probability \( 49/50 \). Note that the projected vector is not normalized. [Chapter 8](../08-measurement-time-evolution-symmetry/index.md) shows that rescaling it gives the state after a successful measurement.

| Product | Type | Example use |
|---|---|---|
| \( \langle\chi\vert\psi\rangle \) | number | probability amplitude |
| \( \vert\phi\rangle\langle\chi\vert \) | operator | maps one state onto another |
| \( \vert\chi\rangle\langle\chi\vert \) | projector | yes-or-no measurement |

### Completeness Relation

Expand any state in an orthonormal basis and substitute \( c_n = \langle n|\psi\rangle \):

\[ |\psi\rangle = \sum_n |n\rangle\langle n|\psi\rangle . \]

This holds for every \( |\psi\rangle \), so the operator in front must be the identity:

\[ \sum_n |n\rangle\langle n| = \hat{I} . \]

This is the **completeness relation**, or resolution of the identity. It says the projectors onto the basis states leave nothing out. For a continuous basis the sum becomes an integral, \( \int |x\rangle\langle x|\,dx = \hat{I} \).

Its power is that you may insert \( \hat{I} \) anywhere. Inserting it into \( \langle\phi|\psi\rangle \) gives \( \sum_n \langle\phi|n\rangle\langle n|\psi\rangle \), the component formula. Inserting it in position space turns the same bracket into the overlap integral. Every change of representation in this chapter is one or two such insertions.

**Worked example.** Define \( |\pm x\rangle = (1, \pm1)^T/\sqrt2 \). Their projectors are \( \tfrac12\begin{pmatrix}1 & \pm1 \\ \pm1 & 1\end{pmatrix} \), and the off-diagonal terms cancel in the sum, leaving \( \hat{I} \). For \( |\psi\rangle = (3, 4i)^T/5 \) the coefficients are \( \langle \pm x|\psi\rangle = (3 \pm 4i)/(5\sqrt2) \), each with squared magnitude \( 1/2 \). The same state in the basis \( |\pm y\rangle = (1, \pm i)^T/\sqrt2 \) has probabilities \( 0.98 \) and \( 0.02 \). Both pairs add to 1 because both bases are complete.

!!! mascot-tip "Insert the Identity"
    ![Fermi giving a tip](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    When a bracket looks stuck, slip \( \sum_n |n\rangle\langle n| \) between the pieces, choosing the basis in which the operator is simplest. Most formalism proofs in this book are that one move.

#### Diagram: Projectors and Completeness

<iframe src="../../sims/projector-completeness-resolver/main.html" width="100%" height="558px" scrolling="no"></iframe>

[Run the Projectors and Completeness MicroSim Fullscreen](../../sims/projector-completeness-resolver/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Projectors and Completeness</summary>
Type: microsim
**sim-id:** projector-completeness-resolver<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Template:** https://github.com/dmccreary/linear-algebra/tree/main/docs/sims/projection-subspace<br/>
**Bloom Level:** Understand<br/>
**Bloom Verb:** infer<br/>
**Learning Objective:** The learner will infer whether a set of projectors resolves the identity from the way the projected pieces add.

**Prerequisites:** projector, orthonormal basis, completeness relation (defined above).

**Evidence of Mastery:** For 5 sets the learner answers "resolves the identity" or "does not" before the sum is drawn. Mastery is 4 of 5.

**Misconceptions:** (1) Any two vectors give projectors that add to the identity. (2) Projected vectors are normalized.

**Instructional Rationale:** Predicting the sum before seeing it requires the learner to reason from orthogonality and count.

**Content:** A real two-dimensional state vector at an adjustable angle, shown with its projections onto the chosen directions and their vector sum.

| # | Directions (degrees) | Resolves identity? | Reason |
|---|---|---|---|
| 1 | 0, 90 | Yes | Two orthogonal unit vectors span the plane |
| 2 | 45, 135 | Yes | Also orthonormal |
| 3 | 0, 45 | No | Not orthogonal, so the overlap is counted twice |
| 4 | 30 only | No | One projector keeps only one direction |
| 5 | 0, 60, 120 | No | The sum is 3/2 times the identity |

**Provenance:** Computed from the Rules; illustrative sets.

**Rules:** Projector onto direction φ applied to a unit vector at θ gives cos(θ − φ) along φ. The set resolves the identity when the sum of projector matrices equals I. State angle: min 0, max 355, step 5, default 20 degrees.

**Learner Activity:**

1. The learner reads a set of directions and predicts yes or no.
2. The sim draws each projection and their head-to-tail sum next to the original vector.
3. The learner turns the state and notices that for yes-sets the sum always lands on the vector.

**Feedback:** Fixed order, one attempt per set. The reason column is shown after each answer. A score out of 5 is shown.

**Starting State:** Set 1 with the state at 20 degrees: "Will the two pieces rebuild the arrow for every angle?"

**Chapter Anchors:** none.
</details>

### Adjoint Operator

The **adjoint** \( \hat{A}^\dagger \) of an operator \( \hat{A} \) is the operator that does the same job when moved to the other side of an inner product:

\[ \langle\phi|\hat{A}\psi\rangle = \langle\hat{A}^\dagger\phi|\psi\rangle \quad \text{for all } \phi, \psi . \]

Equivalently, \( \langle\phi|\hat{A}|\psi\rangle^* = \langle\psi|\hat{A}^\dagger|\phi\rangle \). The bra that corresponds to the ket \( \hat{A}|\psi\rangle \) is \( \langle\psi|\hat{A}^\dagger \). For a matrix the adjoint is the conjugate transpose. The rules to memorize are:

- \( (\alpha\hat{A})^\dagger = \alpha^*\hat{A}^\dagger \)
- \( (\hat{A}\hat{B})^\dagger = \hat{B}^\dagger\hat{A}^\dagger \), with the order reversed
- \( (|\phi\rangle\langle\chi|)^\dagger = |\chi\rangle\langle\phi| \)
- \( (\hat{A}^\dagger)^\dagger = \hat{A} \)

**Worked example, matrices.** If

\[ A = \begin{pmatrix} 1 & i \\ 2 & 0 \end{pmatrix}, \quad\text{then}\quad A^\dagger = \begin{pmatrix} 1 & 2 \\ -i & 0 \end{pmatrix}. \]

With \( \phi = (1,0)^T \) and \( \psi = (0,1)^T \), the left side is \( \langle\phi|A\psi\rangle = i \). On the right, \( A^\dagger\phi = (1, -i)^T \), and its bra \( (1, i) \) applied to \( \psi \) gives \( i \). They agree.

**Worked example, derivatives.** For wavefunctions that vanish at infinity, integration by parts gives

\[ \int \phi^* \frac{d\psi}{dx}\,dx = \bigl[\phi^*\psi\bigr]_{-\infty}^{\infty} - \int \frac{d\phi^*}{dx}\psi\,dx = \int\Bigl(-\frac{d\phi}{dx}\Bigr)^{\!*}\psi\,dx . \]

So \( (d/dx)^\dagger = -d/dx \). The same step shows that the oscillator's ladder operators from Chapter 5, \( a = (\xi + d/d\xi)/\sqrt2 \) and \( a^\dagger = (\xi - d/d\xi)/\sqrt2 \) in the dimensionless position \( \xi \), really are adjoints of each other. The notation was honest all along.

| Object | Adjoint |
|---|---|
| number \( \alpha \) | \( \alpha^* \) |
| ket \( \lvert\psi\rangle \) | bra \( \langle\psi\vert \) |
| \( d/dx \) | \( -d/dx \) |
| \( a \) | \( a^\dagger \) |

To take the adjoint of a long expression, reverse the order of everything and replace each item by its partner in this table.

### Hermitian Operator

A **Hermitian operator** equals its own adjoint, \( \hat{A}^\dagger = \hat{A} \), so that \( \langle\phi|\hat{A}\psi\rangle = \langle\hat{A}\phi|\psi\rangle \). Two consequences make these operators the carriers of physical quantities.

**Eigenvalues are real.** Suppose \( \hat{A}|a\rangle = a|a\rangle \) with \( \langle a|a\rangle = 1 \). Then \( a = \langle a|\hat{A}a\rangle = \langle\hat{A}a|a\rangle = a^* \).

**Eigenvectors with different eigenvalues are orthogonal.** With a second eigenvector \( |b\rangle \), evaluating \( \langle a|\hat{A}|b\rangle \) both ways gives \( (a - b)\langle a|b\rangle = 0 \).

The same argument shows that \( \langle\psi|\hat{A}|\psi\rangle \) is real for every state.

**Worked example.** The momentum operator \( \hat{p} = -i\hbar\, d/dx \) is a product of \( -i\hbar \) and \( d/dx \). Taking the adjoint conjugates the number and negates the derivative: \( (+i\hbar)(-d/dx) = -i\hbar\, d/dx \). So \( \hat{p}^\dagger = \hat{p} \). Neither factor is Hermitian on its own, yet the product is. By contrast, \( \hat{x}\hat{p} \) is not Hermitian, because \( (\hat{x}\hat{p})^\dagger = \hat{p}\hat{x} \). The symmetrized form \( (\hat{x}\hat{p} + \hat{p}\hat{x})/2 \) is Hermitian, and it is the right quantum version of the classical product \( xp \).

A technical warning applies in infinite dimensions. The integration by parts needs the boundary term to vanish, so whether an operator is truly **self-adjoint** depends on the functions it is allowed to act on. On the whole line \( \hat{p} \) is self-adjoint. On a half line it cannot be made so.

| Matrix | Hermitian? | Why |
|---|---|---|
| \( \begin{pmatrix} 2 & 1-i \\ 1+i & 3 \end{pmatrix} \) | Yes | real diagonal, conjugate pairs off it |
| \( \begin{pmatrix} 0 & i \\ i & 0 \end{pmatrix} \) | No | the pair is not conjugate |
| \( \begin{pmatrix} i & 0 \\ 0 & 1 \end{pmatrix} \) | No | a diagonal entry is not real |

!!! mascot-warning "Real Entries Are Not the Test"
    ![Fermi warning you](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    Hermitian does not mean "real", and a product of two Hermitian operators is usually not Hermitian. Conjugate and transpose before you decide, and use \( (\hat{A}\hat{B} + \hat{B}\hat{A})/2 \) when you need a Hermitian product.

#### Diagram: Hermitian, Unitary, or Neither

<iframe src="../../sims/hermitian-unitary-matrix-sorter/main.html" width="100%" height="536px" scrolling="no"></iframe>

[Run the Hermitian, Unitary, or Neither MicroSim Fullscreen](../../sims/hermitian-unitary-matrix-sorter/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Hermitian, Unitary, or Neither</summary>
Type: microsim
**sim-id:** hermitian-unitary-matrix-sorter<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** differentiate<br/>
**Learning Objective:** The learner will differentiate Hermitian, unitary, both and neither among ten 2×2 operators by inspecting their adjoints.

**Prerequisites:** adjoint, Hermitian operator (defined above); unitary operator (A†A = I, introduced under "Unitary Operator").

**Evidence of Mastery:** The learner places each of 10 matrices in one of four bins. Mastery is 8 of 10 on the first attempt.

**Misconceptions:** (1) Hermitian and unitary exclude each other. (2) A real matrix is automatically Hermitian. (3) Projectors are unitary.

**Instructional Rationale:** Classifying close cases forces attention to the defining relations instead of surface features.

**Content:** Matrices are written row by row; s = 1/√2.

| # | Matrix | Bin | Why |
|---|---|---|---|
| 1 | (0, 1), (1, 0) | Both | Equals its adjoint and squares to I |
| 2 | (0, −i), (i, 0) | Both | Conjugate pair off the diagonal, squares to I |
| 3 | (2, 1−i), (1+i, 3) | Hermitian only | Self-adjoint, but A†A is not I |
| 4 | (1, 0), (0, 0) | Hermitian only | A projector loses length, so it is not unitary |
| 5 | (1, 0), (0, i) | Unitary only | Preserves length, diagonal entry is not real |
| 6 | (0, −1), (1, 0) | Unitary only | A rotation is not symmetric |
| 7 | (s, s), (is, −is) | Unitary only | Columns are orthonormal; adjoint differs |
| 8 | (s, s), (s, −s) | Both | Real symmetric with orthonormal columns |
| 9 | (1, 1), (0, 1) | Neither | A shear changes lengths and is not symmetric |
| 10 | (0, i), (i, 0) | Unitary only | Orthonormal columns, but the pair is not conjugate |

**Provenance:** Computed from the definitions.

**Rules:** Hermitian when A† = A. Unitary when A†A = I. "Both" when the two hold together.

**Learner Activity:**

1. The learner sees one matrix and chooses a bin.
2. The sim reveals A† and A†A.
3. The learner continues through all ten in shuffled order.

**Feedback:** One scored attempt per matrix. The "Why" text is shown after every answer. A score out of 10 is shown.

**Starting State:** One matrix and four empty bins: "Where does this operator belong?"

**Chapter Anchors:** Matrix 3 is the worked example used for eigenvalues; matrix 7 is the unitary example.
</details>

### Observable

An **observable** is a Hermitian operator whose eigenvectors form a complete basis, taken to represent a measurable physical quantity. In finite dimensions every Hermitian operator qualifies. The measurement rule, known as the **Born rule**, is:

1. The only possible results are the eigenvalues \( a_n \).
2. In state \( |\psi\rangle \), result \( a_n \) occurs with probability \( \langle\psi|\hat{P}_n|\psi\rangle \), where \( \hat{P}_n \) projects onto the eigenvectors with eigenvalue \( a_n \).

The average over many identically prepared systems is the **expectation value**, and the spread is the **uncertainty**:

\[ \langle A\rangle = \langle\psi|\hat{A}|\psi\rangle, \qquad \Delta A = \sqrt{\langle A^2\rangle - \langle A\rangle^2} . \]

The uncertainty is zero exactly when \( |\psi\rangle \) is an eigenstate of \( \hat{A} \). It is a property of the state, not a measure of how poor the instrument is.

**Worked example.** A two-level system has energy observable, in units of eV,

\[ H = \begin{pmatrix} 2 & 1-i \\ 1+i & 3 \end{pmatrix}, \]

and is prepared in \( |\psi\rangle = (1, 0)^T \). Direct matrix multiplication gives \( \langle H\rangle = H_{11} = 2 \) eV and \( \langle H^2\rangle = (H^2)_{11} = |2|^2 + |1+i|^2 = 6 \) eV². So \( \Delta H = \sqrt{2} \) eV. Yet no single measurement returns 2 eV. The possible results are 1 eV and 4 eV, found below, with probabilities 2/3 and 1/3.

| Quantity | Value | Meaning |
|---|---|---|
| Possible results | 1 eV, 4 eV | eigenvalues |
| Probabilities | 2/3, 1/3 | squared amplitudes |
| Expectation value | 2 eV | long-run average |
| Uncertainty | 1.41 eV | spread of results |

!!! mascot-thinking "The Average Need Not Occur"
    ![Fermi thinking](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    An expectation value is like the average number of children per family: a fine statistic that no family has to match. Ask first which results are possible, and only then what they average to.

### Operator Eigenvalue Problem

The **operator eigenvalue problem** is to find the kets and numbers for which

\[ \hat{A}|a\rangle = a|a\rangle . \]

The number \( a \) is an **eigenvalue**, the ket is an **eigenstate**, and the set of eigenvalues is the **spectrum**. The time-independent Schrödinger equation is this problem for \( \hat{H} \). In a finite basis it reads \( (A - aI)\mathbf{c} = 0 \), which has a nonzero solution only when

\[ \det(A - aI) = 0 . \]

An eigenvalue shared by several independent eigenvectors is **degenerate**. Within that subspace any combination is again an eigenvector, and you choose an orthonormal set.

**Worked example.** For the matrix \( H \) above,

\[ \det\begin{pmatrix} 2-E & 1-i \\ 1+i & 3-E \end{pmatrix} = (2-E)(3-E) - 2 = E^2 - 5E + 4 = 0, \]

so \( E = 1 \) or \( 4 \) eV. For \( E = 1 \) the first row reads \( c_1 + (1-i)c_2 = 0 \). For \( E = 4 \) it reads \( -2c_1 + (1-i)c_2 = 0 \). Normalizing,

\[ |v_1\rangle = \frac{1}{\sqrt3}\begin{pmatrix} -1+i \\ 1 \end{pmatrix}, \qquad |v_4\rangle = \frac{1}{\sqrt6}\begin{pmatrix} 1-i \\ 2 \end{pmatrix}. \]

Check orthogonality: \( \langle v_1|v_4\rangle \propto (-1-i)(1-i) + 2 = 0 \). The state \( (1,0)^T \) has \( |\langle v_1|\psi\rangle|^2 = 2/3 \) and \( |\langle v_4|\psi\rangle|^2 = 1/3 \), the probabilities quoted above. Two quick checks catch most errors: the eigenvalues sum to the trace (5) and multiply to the determinant (4).

This is also how much of practical quantum chemistry and materials physics runs. The Hamiltonian is written in a large but finite basis, and a computer diagonalizes the matrix, or extracts only its lowest eigenvalues.

| Spectrum | Eigenstates | Example |
|---|---|---|
| Discrete | normalizable | bound states of a well |
| Continuous | not normalizable | momentum, free particle |
| Mixed | both | finite square well |

### Spectral Decomposition

The **spectral theorem** says that a Hermitian matrix has an orthonormal basis of eigenvectors. Combining this with completeness gives the **spectral decomposition**,

\[ \hat{A} = \sum_n a_n \hat{P}_n, \qquad \sum_n \hat{P}_n = \hat{I}, \qquad \hat{P}_m\hat{P}_n = \delta_{mn}\hat{P}_n . \]

The operator is nothing more than its possible results, each attached to the subspace where it is certain. A continuous spectrum replaces the sum with an integral. The decomposition also defines a **function of an operator**: apply the function to the eigenvalues,

\[ f(\hat{A}) = \sum_n f(a_n)\,\hat{P}_n . \]

**Worked example.** From the eigenvectors of \( H \),

\[ P_1 = \frac13\begin{pmatrix} 2 & -1+i \\ -1-i & 1 \end{pmatrix}, \qquad P_4 = \frac13\begin{pmatrix} 1 & 1-i \\ 1+i & 2 \end{pmatrix}. \]

Their sum is the identity, and \( 1\cdot P_1 + 4\cdot P_4 \) rebuilds \( H \) exactly. Now any function is immediate. The square root is

\[ \sqrt{H} = P_1 + 2P_4 = \frac13\begin{pmatrix} 4 & 1-i \\ 1+i & 5 \end{pmatrix}, \]

which you can square to recover \( H \). The function that matters most is \( e^{-i\hat{H}t/\hbar} = \sum_n e^{-iE_nt/\hbar}\hat{P}_n \), the engine of time evolution in the next chapter.

#### Diagram: Spectral Decomposition and Measurement Statistics

<iframe src="../../sims/spectral-born-rule-sampler/main.html" width="100%" height="564px" scrolling="no"></iframe>

[Run the Spectral Decomposition and Measurement Statistics MicroSim Fullscreen](../../sims/spectral-born-rule-sampler/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Spectral Decomposition and Measurement Statistics</summary>
Type: microsim
**sim-id:** spectral-born-rule-sampler<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** calculate<br/>
**Learning Objective:** The learner will calculate outcome probabilities and the expectation value of a 2×2 observable from its eigenvalues and projectors.

**Prerequisites:** observable, eigenvalue, projector, Born rule, expectation value (defined above).

**Evidence of Mastery:** For three states the learner types the probability of the 4 eV result and the expectation value before sampling. Each is correct within ±0.01. Mastery is 5 of 6 numbers.

**Misconceptions:** (1) A single measurement returns the expectation value. (2) Probabilities follow the squared components in the original basis.

**Instructional Rationale:** A committed prediction followed by simulated trials ties the algebra to frequencies.

**Content:** The observable H = (2, 1−i), (1+i, 3) in eV, with eigenvalues 1 eV and 4 eV and the two projectors from the worked example.

| State | P(1 eV) | P(4 eV) | Expectation (eV) |
|---|---|---|---|
| (1, 0) | 0.667 | 0.333 | 2.00 |
| (0, 1) | 0.333 | 0.667 | 3.00 |
| (1, 1)/√2 | 0.167 | 0.833 | 3.50 |

The sim shows a histogram of sampled results, the running mean, and the predicted probabilities. Sampled data are labeled "simulated".

**Provenance:** Chapter section "Spectral Decomposition"; samples are synthetic, generated from the Born rule with seed 7.

**Rules:** P(E) = ⟨ψ|P_E|ψ⟩. Expectation = ⟨ψ|H|ψ⟩. Number of trials per run: min 10, max 1000, step 10, default 100.

**Learner Activity:**

1. The learner selects a state and enters P(4 eV) and the expectation value.
2. After checking, the learner runs trials and watches the histogram and running mean.
3. The learner notices that every trial reads 1 or 4, while the mean approaches the predicted value.

**Feedback:** Two attempts per state. Correct: "Confirmed: <values>." Incorrect: "Project the state onto each eigenvector and square the magnitude." Values are revealed after the second miss. A count of correct numbers out of 6 is shown.

**Starting State:** State (1, 0), empty histogram: "What fraction of runs will give 4 eV?"

**Chapter Anchors:** For (1, 0): probabilities 2/3 and 1/3, expectation 2 eV, uncertainty 1.41 eV.
</details>

### Unitary Operator

A **unitary operator** satisfies \( \hat{U}^\dagger\hat{U} = \hat{U}\hat{U}^\dagger = \hat{I} \). It preserves every inner product, since \( \langle U\phi|U\psi\rangle = \langle\phi|U^\dagger U\psi\rangle = \langle\phi|\psi\rangle \). Norms and probabilities therefore survive, and an orthonormal basis goes to another orthonormal basis. Unitaries are the rotations of Hilbert space. Their eigenvalues have the form \( e^{i\theta} \), and every one can be written \( e^{i\hat{G}} \) with \( \hat{G} \) Hermitian, as the spectral decomposition shows. Time evolution, rotations, translations and quantum logic gates are all unitary.

**Worked example.** Take

\[ U = \frac{1}{\sqrt2}\begin{pmatrix} 1 & 1 \\ i & -i \end{pmatrix}. \]

Then

\[ U^\dagger U = \frac12\begin{pmatrix} 1 & -i \\ 1 & i \end{pmatrix}\begin{pmatrix} 1 & 1 \\ i & -i \end{pmatrix} = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}. \]

It carries \( (1,0)^T \) to \( (1, i)^T/\sqrt2 \) and \( (0,1)^T \) to \( (1,-i)^T/\sqrt2 \), mapping the original basis onto the \( y \) basis. Applied to the eigenvalue problem, \( \hat{U}\hat{A}\hat{U}^\dagger \) has the same spectrum as \( \hat{A} \), so a unitary transformation never changes which results are possible.

## Representations

### Matrix Representation

Choose an orthonormal basis \( \{|u_n\rangle\} \). The **matrix representation** of \( \hat{A} \) is the array

\[ A_{mn} = \langle u_m|\hat{A}|u_n\rangle . \]

A ket becomes the column \( c_n = \langle u_n|\psi\rangle \), and inserting completeness turns \( |\phi\rangle = \hat{A}|\psi\rangle \) into \( d_m = \sum_n A_{mn}c_n \). A Hermitian operator has \( A_{mn} = A_{nm}^* \). In its own eigenbasis an operator is diagonal.

**Worked example.** Represent \( \hat{x} \) in the two lowest states of the infinite well of width \( a \). The diagonal elements are the mean positions, \( a/2 \). The off-diagonal element is

\[ x_{12} = \frac{2}{a}\int_0^a x\sin\frac{\pi x}{a}\sin\frac{2\pi x}{a}\,dx = -\frac{16a}{9\pi^2} \approx -0.180\,a . \]

So, truncated to this subspace,

\[ x \approx a\begin{pmatrix} 0.500 & -0.180 \\ -0.180 & 0.500 \end{pmatrix}. \]

Its eigenvalues \( 0.320a \) and \( 0.680a \) correspond to the combinations \( (u_1 \pm u_2)/\sqrt2 \), which bunch toward the left and right walls. The truncation is an approximation: the true \( \hat{x} \) has a continuous spectrum from 0 to \( a \), which appears only as the basis grows.

### Change of Basis

Let \( \{|u_n\rangle\} \) and \( \{|v_n\rangle\} \) be two orthonormal bases. A **change of basis** is carried by the unitary matrix with entries \( S_{mn} = \langle u_m|v_n\rangle \), whose columns are the new basis vectors written in the old one. Components and operators transform as

\[ \mathbf{c}' = S^\dagger\mathbf{c}, \qquad A' = S^\dagger A S . \]

The state and the operator are unchanged. Only their descriptions move. Trace, determinant and eigenvalues are the same in every basis. **Diagonalizing** an operator means finding the \( S \) that makes \( A' \) diagonal.

To apply \( A' \) to a column in the new basis, first use \( S \) to express the column in the old basis. Apply the familiar matrix \( A \) there. Finally, \( S^\dagger \) returns the answer to the new basis. Reading the product from right to left gives \( S^\dagger A S \).

**Worked example.** Put the eigenvectors of \( H \) into the columns:

\[ S = \begin{pmatrix} (-1+i)/\sqrt3 & (1-i)/\sqrt6 \\ 1/\sqrt3 & 2/\sqrt6 \end{pmatrix}, \qquad S^\dagger H S = \begin{pmatrix} 1 & 0 \\ 0 & 4 \end{pmatrix}. \]

The trace is 5 and the determinant 4 both before and after. The state \( (1,0)^T \) becomes \( \mathbf{c}' = \bigl((-1-i)/\sqrt3,\; (1+i)/\sqrt6\bigr)^T \), whose squared magnitudes are 2/3 and 1/3. In the energy basis you read the probabilities straight from the components, which is why choosing the basis well is half of solving a problem.

#### Diagram: One State, Two Bases

<iframe src="../../sims/two-basis-component-rotator/main.html" width="100%" height="558px" scrolling="no"></iframe>

[Run the One State, Two Bases MicroSim Fullscreen](../../sims/two-basis-component-rotator/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>One State, Two Bases</summary>
Type: microsim
**sim-id:** two-basis-component-rotator<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Template:** https://github.com/dmccreary/linear-algebra/tree/main/docs/sims/change-of-basis<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** calculate<br/>
**Learning Objective:** The learner will calculate the components of a fixed state vector in a rotated orthonormal basis.

**Prerequisites:** orthonormal basis, component, unitary change of basis (defined above).

**Evidence of Mastery:** In four challenges the learner types both new components. Each pair is correct when both are within ±0.01. Mastery is 3 of 4.

**Misconceptions:** (1) Rotating the basis changes the state. (2) Probabilities are independent of basis.

**Instructional Rationale:** A fixed arrow with movable axes separates the object from its coordinates, and typed components test the rule.

**Content:** Real unit state at angle θ; new basis rotated by angle α, so the new components are cos(θ − α) and sin(θ − α).

| # | θ (degrees) | α (degrees) | New components | Squared |
|---|---|---|---|---|
| 1 | 30 | 30 | 1.000, 0.000 | 1.000, 0.000 |
| 2 | 60 | 15 | 0.707, 0.707 | 0.500, 0.500 |
| 3 | 0 | 45 | 0.707, −0.707 | 0.500, 0.500 |
| 4 | 90 | 30 | 0.500, 0.866 | 0.250, 0.750 |

**Provenance:** Computed from the Rules.

**Rules:** θ and α each have min 0, max 180, step 5, default 30 and 0 degrees. The sum of squared components is always 1.

**Learner Activity:**

1. The learner reads θ and α for a challenge and types the two new components.
2. The sim drops perpendiculars onto the rotated axes and shows old and new columns side by side.
3. In free mode the learner turns α and notices that the arrow stays put.

**Feedback:** Two attempts per challenge. Incorrect: "Take the inner product of each new basis vector with the state." Values are revealed after the second miss. A score out of 4 is shown.

**Starting State:** Challenge 1 with both basis pairs drawn: "What are the components along the tilted axes?"

**Chapter Anchors:** none.
</details>

### Position and Momentum Bases

The **position basis** \( \{|x\rangle\} \) and **momentum basis** \( \{|p\rangle\} \) are the generalized eigenstates of \( \hat{x} \) and \( \hat{p} \). They are not normalizable and so lie outside \( L^2 \). They are normalized to the Dirac delta function and are complete:

\[ \langle x|x'\rangle = \delta(x-x'), \qquad \langle p|p'\rangle = \delta(p-p'), \qquad \langle x|p\rangle = \frac{e^{ipx/\hbar}}{\sqrt{2\pi\hbar}} . \]

The wavefunctions are \( \psi(x) = \langle x|\psi\rangle \) and \( \phi(p) = \langle p|\psi\rangle \). Inserting \( \int |x\rangle\langle x|\,dx \) into the second recovers the Fourier transform of Chapter 3, which is therefore just another change of basis. The position basis suits potentials, which act by multiplication there, while the momentum basis suits free motion, where the kinetic energy is a number for each \( p \).

## Commutators and Uncertainty

### Commutator

The **commutator** of two operators measures the effect of their order:

\[ [\hat{A},\hat{B}] = \hat{A}\hat{B} - \hat{B}\hat{A} . \]

When it vanishes the operators **commute**. Three identities do most of the work:

- \( [\hat{A},\hat{B}] = -[\hat{B},\hat{A}] \)
- \( [\hat{A},\hat{B}+\hat{C}] = [\hat{A},\hat{B}] + [\hat{A},\hat{C}] \)
- \( [\hat{A},\hat{B}\hat{C}] = [\hat{A},\hat{B}]\hat{C} + \hat{B}[\hat{A},\hat{C}] \)

The third is a product rule, and it keeps the order of \( \hat{B} \) and \( \hat{C} \). Noncommutation is not exotic. Turn a book 90 degrees about a horizontal axis and then 90 degrees about a vertical one, and it ends up oriented differently than if you reverse the order.

If \( \hat{A} \) and \( \hat{B} \) are Hermitian, then \( [\hat{A},\hat{B}]^\dagger = -[\hat{A},\hat{B}] \). The commutator is **anti-Hermitian**, so it can be written \( i\hat{C} \) with \( \hat{C} \) Hermitian.

**Worked example.** The **Pauli matrices**, which describe spin one-half, are

\[ \sigma_x = \begin{pmatrix} 0&1\\1&0 \end{pmatrix}, \quad \sigma_y = \begin{pmatrix} 0&-i\\i&0 \end{pmatrix}, \quad \sigma_z = \begin{pmatrix} 1&0\\0&-1 \end{pmatrix}. \]

Multiplying out, \( \sigma_x\sigma_y = i\sigma_z \) and \( \sigma_y\sigma_x = -i\sigma_z \), so \( [\sigma_x,\sigma_y] = 2i\sigma_z \). Cycling the labels gives the other two. The result is not a number but another operator, a structure that returns in the theory of angular momentum.

| Pair | Commutator |
|---|---|
| \( \hat{x}, \hat{V}(x) \) | 0 |
| \( \hat{p}, \hat{p}^2 \) | 0 |
| \( \sigma_x, \sigma_y \) | \( 2i\sigma_z \) |
| \( \hat{x}, \hat{p} \) | \( i\hbar \) |

#### Diagram: Does Order Matter?

<iframe src="../../sims/operator-order-commutator-lab/main.html" width="100%" height="548px" scrolling="no"></iframe>

[Run the Does Order Matter? MicroSim Fullscreen](../../sims/operator-order-commutator-lab/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Does Order Matter?</summary>
Type: microsim
**sim-id:** operator-order-commutator-lab<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** distinguish<br/>
**Learning Objective:** The learner will distinguish commuting from noncommuting operator pairs by comparing the results of the two orders.

**Prerequisites:** linear operator, commutator, Pauli matrices (defined above).

**Evidence of Mastery:** For 6 pairs the learner predicts "commute" or "do not commute" before both orders are applied. Mastery is 5 of 6.

**Misconceptions:** (1) All rotations commute. (2) Two Hermitian matrices always commute. (3) Noncommuting operators disagree on every input.

**Instructional Rationale:** Side-by-side results of the two orders make the commutator a visible difference vector.

**Content:** A test vector in the plane or in C², the result of AB and of BA, and their difference.

| # | A | B | Commute? | Why |
|---|---|---|---|---|
| 1 | Rotation by 30° | Rotation by 45° | Yes | Plane rotations only add angles |
| 2 | Rotation by 90° | Reflection across x axis | No | Reflection reverses the sense of rotation |
| 3 | Stretch x by 2 | Stretch y by 3 | Yes | Both are diagonal |
| 4 | σx | σz | No | The commutator is −2iσy |
| 5 | σz | Projector (1,0),(0,0) | Yes | Both are diagonal |
| 6 | (2,1),(1,2) | (0,1),(1,0) | Yes | The first is 2I plus the second |

**Provenance:** Computed from the definitions.

**Rules:** Result difference = (AB − BA)v. A pair commutes when AB − BA is the zero matrix. Test vector angle: min 0, max 355, step 5, default 25 degrees.

**Learner Activity:**

1. The learner reads a pair and predicts.
2. The sim applies B then A, and A then B, step by step, and shows the difference.
3. The learner turns the test vector and notices that a noncommuting pair can still agree on special vectors.

**Feedback:** Fixed order, one attempt per pair; the "Why" text follows each answer. A score out of 6 is shown.

**Starting State:** Pair 1 with the test vector at 25 degrees: "Will the two orders land in the same place?"

**Chapter Anchors:** [σx, σy] = 2iσz in the prose; pair 4 is the cyclic partner [σz, σx] = 2iσy with the order reversed.
</details>

### Canonical Commutation Relation

Position and momentum obey the **canonical commutation relation**

\[ [\hat{x},\hat{p}] = i\hbar . \]

The right side means \( i\hbar\hat{I} \). To verify it, act on an arbitrary smooth function, because operator identities must be tested on something:

\[ [\hat{x},\hat{p}]\psi = -i\hbar\left( x\frac{d\psi}{dx} - \frac{d}{dx}(x\psi)\right) = i\hbar\,\psi . \]

The surviving term comes from the product rule. In three dimensions, \( [\hat{x}_j,\hat{p}_k] = i\hbar\,\delta_{jk} \), while coordinates commute among themselves and so do momenta. This relation is often taken as the starting point of the theory: given it, the form \( \hat{p} = -i\hbar\,d/dx \) follows in the position basis, up to a choice of phases.

**Worked example.** Evaluate \( [\hat{x},\hat{p}^2] \) with the product rule:

\[ [\hat{x},\hat{p}^2] = [\hat{x},\hat{p}]\hat{p} + \hat{p}[\hat{x},\hat{p}] = 2i\hbar\,\hat{p} . \]

Hence \( [\hat{x},\hat{H}] = i\hbar\,\hat{p}/m \) for \( \hat{H} = \hat{p}^2/2m + V(\hat{x}) \), since \( \hat{x} \) commutes with \( V \). The next chapter turns this into the statement that \( d\langle x\rangle/dt = \langle p\rangle/m \).

**A second example, and a limit.** No finite matrices can satisfy the relation. The trace of any commutator of finite matrices is zero, while the trace of \( i\hbar I \) is \( i\hbar N \). Truncate the oscillator operators of Chapter 5 to three states and compute:

\[ \frac{[x,p]}{i\hbar} = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & -2 \end{pmatrix}. \]

The first two entries are right, and the last absorbs the whole deficit so that the trace vanishes. The canonical relation needs an infinite-dimensional space, and numerical work must keep enough basis states that the corrupted edge does not matter.

| Relation | Value |
|---|---|
| \( [\hat{x},\hat{p}] \) | \( i\hbar \) |
| \( [\hat{x},\hat{p}^2] \) | \( 2i\hbar\hat{p} \) |
| \( [\hat{p}, f(\hat{x})] \) | \( -i\hbar f'(\hat{x}) \) |
| \( [a, a^\dagger] \) | 1 |

!!! mascot-tip "Give the Operator Something to Eat"
    ![Fermi giving a tip](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    When a differential-operator commutator goes wrong, it is almost always a missing product-rule term. Write a test function \( \psi \) to the right of every expression and erase it only at the end.

### Compatible Observables

Two observables are **compatible observables** when they commute. The central theorem says that Hermitian \( \hat{A} \) and \( \hat{B} \) commute if and only if there is an orthonormal basis of states that are eigenvectors of both. In such a state both quantities have definite values.

The reason is short when the eigenvalue \( a \) is nondegenerate. If \( \hat{A}|a\rangle = a|a\rangle \) and the operators commute, then \( \hat{A}(\hat{B}|a\rangle) = \hat{B}\hat{A}|a\rangle = a\,\hat{B}|a\rangle \). So \( \hat{B}|a\rangle \) lies in the same one-dimensional eigenspace and must be a multiple of \( |a\rangle \). When \( a \) is degenerate, \( \hat{B} \) maps the eigenspace into itself, and you diagonalize \( \hat{B} \) inside it.

**Worked example.** Let

\[ A = \begin{pmatrix}1&0&0\\0&1&0\\0&0&2\end{pmatrix}, \qquad B = \begin{pmatrix}0&1&0\\1&0&0\\0&0&3\end{pmatrix}. \]

Then \( AB = BA \). The eigenvalue 1 of \( A \) is doubly degenerate, so \( (1,0,0)^T \) is an eigenvector of \( A \) but not of \( B \). Diagonalizing \( B \) within that two-dimensional subspace gives the common basis:

| State | Value of \( A \) | Value of \( B \) |
|---|---|---|
| \( (1,1,0)^T/\sqrt2 \) | 1 | 1 |
| \( (1,-1,0)^T/\sqrt2 \) | 1 | \(-1\) |
| \( (0,0,1)^T \) | 2 | 3 |

Physically, compatible quantities can be measured in either order without the second spoiling the first. Free-particle momentum and kinetic energy are compatible. Position and momentum are not. Noncommuting operators may share an occasional eigenvector, but they cannot share a whole basis.

### Complete Set of Observables

A **complete set of commuting observables** is a collection of mutually commuting observables whose joint eigenvalues pick out each basis state uniquely, up to a phase. In the example above, \( A \) alone leaves two states labeled 1, but the pairs \( (a,b) = (1,1), (1,-1), (2,3) \) are all different, so \( \{A, B\} \) is complete. The joint eigenvalues serve as **quantum numbers**. [Chapter 9](../09-three-dimensions-hydrogen-atom/index.md) uses energy, \( L^2 \) and \( L_z \) in this role for hydrogen.

Completeness can be tested by looking for repeats. A list of joint eigenvalues with a repeated entry signals that some degeneracy is unresolved and that another commuting observable is needed. The set is not unique: in the example, \( B \) happens to have the distinct eigenvalues \( 1, -1, 3 \), so it is complete by itself.

### General Uncertainty Relation

Subtract the mean from an observable and apply the result to the state. The vector \( |f\rangle=(\hat A-\langle A\rangle I)|\psi\rangle \) has squared length \( \langle A^2\rangle-\langle A\rangle^2 \). Its length is therefore \( \Delta A \). Doing this for two observables turns a question about their spreads into a question about the lengths and overlap of two vectors.

For any two observables and any state in the appropriate domain, the **general uncertainty relation** (Robertson's inequality) is

\[ \Delta A\,\Delta B \ge \frac12\bigl|\langle[\hat{A},\hat{B}]\rangle\bigr| . \]

Pair the vector \( |f\rangle \) above with \( |g\rangle=(\hat B-\langle B\rangle I)|\psi\rangle \), whose length is \( \Delta B \). The Cauchy-Schwarz inequality gives \( \|f\|^2\|g\|^2 \ge |\langle f|g\rangle|^2 \ge (\mathrm{Im}\langle f|g\rangle)^2 \), and \( \mathrm{Im}\langle f|g\rangle = \langle[\hat{A},\hat{B}]\rangle/2i \). Setting \( [\hat{x},\hat{p}] = i\hbar \) gives Heisenberg's relation \( \Delta x\,\Delta p \ge \hbar/2 \).

**Worked example.** For the ground state of the infinite well, \( \Delta x = a\sqrt{1/12 - 1/(2\pi^2)} = 0.181\,a \) and \( \Delta p = \pi\hbar/a \). The product is \( 0.568\,\hbar \), above the bound of \( 0.5\,\hbar \). A Gaussian wave packet reaches the bound exactly. For spin state \( (1,0)^T \), \( \Delta\sigma_x = \Delta\sigma_y = 1 \), and the bound \( |\langle\sigma_z\rangle| = 1 \) is saturated.

!!! mascot-encourage "Two Different Spreads"
    ![Fermi encouraging you](../../img/mascot/encouraging.png){ class="mascot-admonition-img" }
    If uncertainty still feels like a clumsy instrument bumping the particle, that is normal, since popular accounts tell it that way. Picture instead a thousand identical preparations, half used to measure \( x \) and half to measure \( p \): no particle is measured twice, and the two histograms still obey the inequality.

#### Diagram: Uncertainty Product Explorer

<iframe src="../../sims/uncertainty-product-state-explorer/main.html" width="100%" height="635px" scrolling="no"></iframe>

[Run the Uncertainty Product Explorer MicroSim Fullscreen](../../sims/uncertainty-product-state-explorer/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Uncertainty Product Explorer</summary>
Type: microsim
**sim-id:** uncertainty-product-state-explorer<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Evaluate<br/>
**Bloom Verb:** judge<br/>
**Learning Objective:** The learner will judge claimed values of position and momentum spread against the Heisenberg bound.

**Prerequisites:** uncertainty, wavefunction, Fourier transform, general uncertainty relation (defined above).

**Evidence of Mastery:** The learner labels 5 claims "possible" or "impossible" and picks a reason. Mastery is 4 of 5.

**Misconceptions:** (1) The product is always exactly ħ/2. (2) The limit comes from instrument quality. (3) Narrowing x narrows p as well.

**Instructional Rationale:** Judging claims requires applying the inequality as a criterion, and the live plots supply the cases.

**Content:** Exploration panel: |ψ(x)|² and |φ(p)|² for a Gaussian and for the infinite-well ground state, with the product Δx Δp in units of ħ.

| # | Claim (Δx, Δp in matching units where ħ = 1) | Verdict | Reason |
|---|---|---|---|
| 1 | Δx = 1.0, Δp = 0.5 | Possible | The product equals 0.5, reached by a Gaussian |
| 2 | Δx = 0.5, Δp = 0.5 | Impossible | The product 0.25 is below 0.5 |
| 3 | Δx = 2.0, Δp = 3.0 | Possible | The inequality sets no upper limit |
| 4 | Δx = 0.01, Δp = 40 | Impossible | The product 0.4 is below 0.5 |
| 5 | Better detectors let one preparation reach Δx Δp = 0.1 | Impossible | The spreads belong to the state, not the detector |

**Provenance:** Illustrative claims; well-state values from "General Uncertainty Relation".

**Rules:** A claim is possible when Δx Δp >= 0.5. Gaussian: width σ min 0.25, max 4.00, step 0.25, default 1.00; Δx = σ and Δp = 1/(2σ). Well ground state: width a min 1, max 5, step 0.5, default 2; Δx = 0.181a, Δp = π/a, product 0.568.

**Learner Activity:**

1. The learner changes the width and watches one distribution narrow while the other widens.
2. The learner judges each claim and selects a reason.
3. The learner notices that the well state never reaches 0.5.

**Feedback:** Five claims in fixed order, one attempt each; the reason column is shown after each answer. A score out of 5 is shown.

**Starting State:** Gaussian with σ = 1.00 and product 0.50: "Can you make the product smaller?"

**Chapter Anchors:** Well state Δx = 0.181a, Δp = πħ/a, product 0.568ħ; Gaussian saturates ħ/2.
</details>

### Energy-Time Uncertainty

The **energy-time uncertainty relation**, \( \Delta E\,\tau_A \ge \hbar/2 \), is not Robertson's inequality with a time operator, since time is a parameter here. Instead \( \tau_A = \Delta A/|d\langle A\rangle/dt| \) is the time needed for the mean of some observable \( A \) to shift by one standard deviation. A state with sharp energy changes slowly. For an unstable level with lifetime \( \tau \), the energy width is \( \Gamma \approx \hbar/\tau \). With \( \tau = 1.6 \) ns, as for the hydrogen 2p state, \( \Gamma \approx 4.1\times10^{-7} \) eV. The same trade-off is why atomic clocks prefer long-lived states and long interrogation times: both give narrower lines.

## Key Takeaways

- A state is a unit vector \( |\psi\rangle \) in Hilbert space; wavefunctions and columns are its components in chosen bases.
- Bras are the duals of kets, and crossing between them conjugates scalars.
- \( \sum_n |n\rangle\langle n| = \hat{I} \) is the tool for changing representation.
- Observables are Hermitian, with real results, orthogonal eigenstates and the decomposition \( \sum_n a_n\hat{P}_n \).
- Unitary operators preserve inner products and therefore probabilities.
- Commuting observables share an eigenbasis; \( [\hat{x},\hat{p}] = i\hbar \) forbids sharp position and momentum together.
- Uncertainty bounds describe states, not instruments.

!!! mascot-celebration "You Speak Hilbert"
    ![Fermi celebrating](../../img/mascot/celebration.png){ class="mascot-admonition-img" }
    You can now move one state between wavefunction, ket and matrix form, diagonalize an observable, and derive an uncertainty bound from a commutator. Those three skills carry the rest of the book, and the math checks out.

[Next: Measurement, Time Evolution, and Symmetry](../08-measurement-time-evolution-symmetry/index.md)

[See Annotated References](./references.md)
