---
title: "Entanglement, Bell Inequalities, and Decoherence"
description: "Entanglement, density matrices, the EPR argument, Bell tests, no-cloning and decoherence."
generated_by: claude skill chapter-content-generator
date: "2026-12-23 21:00:09"
version: 1.11
---

# Entanglement, Bell Inequalities, and Decoherence

## Summary

This chapter covers the EPR argument, Bell tests, the no-cloning theorem, density matrices, and decoherence. Students will be able to distinguish superposition from mixture and estimate how coherence decays.

## Concepts Covered

<details markdown="1">
<summary>16 concepts and their impact scores</summary>

| Concept | Concept Impact Score |
|---------|-----------------------|
| Entangled State | 120 |
| Product and Separable States | 3 |
| EPR Argument | 8 |
| Local Hidden Variables | 5 |
| Bell Inequality | 4 |
| CHSH Inequality | 2 |
| Bell Test Experiments | 1 |
| No-Signaling Principle | 2 |
| No-Cloning Theorem | 16 |
| Quantum Teleportation | 1 |
| Quantum Key Distribution | 1 |
| Density Matrix | 67 |
| Superposition Versus Mixture | 26 |
| Reduced Density Matrix | 26 |
| Decoherence | 25 |
| Relaxation and Dephasing Times | 24 |

</details>

## Prerequisites

This chapter builds on concepts from:

- [Chapter 1: Experiments That Broke Classical Physics](../01-classical-physics-breaks/index.md)
- [Chapter 2: Complex Numbers, Probability, and Linear Algebra](../02-complex-numbers-probability-linear-algebra/index.md)
- [Chapter 4: The Wavefunction and the Schrödinger Equation](../04-wavefunction-schrodinger-equation/index.md)
- [Chapter 7: Hilbert Space, Operators, and Uncertainty](../07-hilbert-space-operators-uncertainty/index.md)
- [Chapter 8: Measurement, Time Evolution, and Symmetry](../08-measurement-time-evolution-symmetry/index.md)
- [Chapter 10: Angular Momentum and Spin](../10-angular-momentum-spin/index.md)
- [Chapter 11: Two-State Systems and Magnetic Resonance](../11-two-state-systems-magnetic-resonance/index.md)
- [Chapter 12: Identical Particles and Atomic Structure](../12-identical-particles-atomic-structure/index.md)

---

!!! mascot-welcome "Spooky, Tested"
    ![Fermi waving welcome](../../img/mascot/welcome.png){ class="mascot-admonition-img" }
    Fellow investigators, here a philosophical quarrel turns into a number you can measure, and nature takes a side. The same physics protects cryptographic keys, sets the limit on quantum sensors and is the main enemy of quantum computers. But does the math check out?

[Chapter 12](../12-identical-particles-atomic-structure/index.md) built the tensor product space. This chapter asks what its stranger states imply, what an experimenter holding only part of a system can know, and why superpositions of large things are so hard to keep.

## Composite States

Chapter 12 gave us a basis of product states. Now imagine sending one particle to Alice and the other to Bob, so the two locations are clearly distinguishable. Can we specify the state of the pair by giving Alice one state vector and Bob another? Even for distinguishable systems, the answer depends on the joint amplitudes.

### Entangled State

Most vectors in \( \mathcal{H}_A\otimes\mathcal{H}_B \) cannot be written as a single product \( |a\rangle|b\rangle \). Such a vector is an **entangled state**. The standard examples are the four **Bell states** of two qubits (two-level systems with basis \( |0\rangle, |1\rangle \), such as spin up and down),

\[ |\Phi^\pm\rangle = \frac{|00\rangle \pm |11\rangle}{\sqrt2}, \qquad |\Psi^\pm\rangle = \frac{|01\rangle \pm |10\rangle}{\sqrt2}. \]

The singlet of [Chapter 10](../10-angular-momentum-spin/index.md) is \( |\Psi^-\rangle \). In \( |\Phi^+\rangle \), each particle alone gives 0 or 1 at random, yet the two results always agree. Correlation alone is not strange: put one glove of a pair in each of two boxes and the contents are correlated. What is new is that entangled particles stay correlated when measured in other bases too, in a pattern that no pre-assigned contents can reproduce, as the Bell inequality below will show.

**Worked example.** Measure \( |\Phi^+\rangle \) in the \( x \) basis, \( |\pm\rangle = (|0\rangle \pm |1\rangle)/\sqrt2 \). Substituting \( |0\rangle = (|+\rangle+|-\rangle)/\sqrt2 \) and \( |1\rangle = (|+\rangle - |-\rangle)/\sqrt2 \),

\[ |\Phi^+\rangle = \frac{|{++}\rangle + |{--}\rangle}{\sqrt2}. \]

The results agree in this basis as well. A classical 50-50 mixture of \( |00\rangle \) and \( |11\rangle \) would agree along \( z \) but be completely uncorrelated along \( x \).

### Product and Separable States

A pure state \( |a\rangle\otimes|b\rangle \) is a **product state**: each part has its own state vector. A mixed state is **separable** if it can be prepared as a random mixture of product states, \( \rho = \sum_k p_k\,\rho_A^{(k)}\otimes\rho_B^{(k)} \) (the notation \( \rho \) is defined in the next section). Product and separable states can be made by local operations and classical communication; entangled states cannot. For two qubits, \( c_{00}|00\rangle + c_{01}|01\rangle + c_{10}|10\rangle + c_{11}|11\rangle \) is a product exactly when \( c_{00}c_{11} - c_{01}c_{10} = 0 \). For example, \( (|00\rangle+|01\rangle+|10\rangle+|11\rangle)/2 \) passes and factors as \( |{+}\rangle|{+}\rangle \), whereas \( |\Phi^+\rangle \) gives \( 1/2 \).

## Density Matrices

Compare two sources. One emits \( |\Phi^+\rangle \) every time. The other flips a fair coin and emits either \( |00\rangle \) or \( |11\rangle \). Both sources give equal numbers of 00 and 11 in a long run. In the \( x \) basis the Bell pair still gives matching results, while each coin-selected product state gives a match only half the time. We need a way to keep track of which amplitudes can interfere.

### Density Matrix

A state vector describes a system about which we know as much as can be known. Often we know less: a source emits \( |\psi_k\rangle \) with probability \( p_k \), or the system is part of a larger one. The **density matrix** handles every case:

\[ \hat{\rho} = \sum_k p_k\,|\psi_k\rangle\langle\psi_k|, \qquad \langle\hat{A}\rangle = \mathrm{Tr}(\hat{\rho}\hat{A}). \]

It is Hermitian, has unit trace and no negative eigenvalues. A state is **pure** when \( \hat{\rho} = |\psi\rangle\langle\psi| \), equivalently \( \mathrm{Tr}\,\rho^2 = 1 \), and **mixed** when \( \mathrm{Tr}\,\rho^2 < 1 \). The diagonal elements in a chosen basis are **populations**, the probabilities of the basis outcomes. The off-diagonal elements are **coherences**, which carry the relative phases. The evolution is \( i\hbar\,d\hat{\rho}/dt = [\hat{H}, \hat{\rho}] \) for an isolated system. For one qubit, \( \rho = \tfrac12(I + \mathbf{r}\cdot\boldsymbol{\sigma}) \) with \( |\mathbf{r}| \le 1 \): pure states lie on the Bloch sphere and mixed states inside it.

**Worked example.** A source sends \( |0\rangle \) with probability 3/4 and \( |1\rangle \) with probability 1/4. Then \( \rho = \mathrm{diag}(0.75, 0.25) \), \( \langle\sigma_z\rangle = 0.5 \) and \( \mathrm{Tr}\,\rho^2 = 0.625 \). Its Bloch vector is \( (0,0,0.5) \), halfway from the center to the north pole.

### Superposition Versus Mixture

Compare **superposition versus mixture** directly. The superposition \( |{+}\rangle = (|0\rangle+|1\rangle)/\sqrt2 \) and an equal mixture of \( |0\rangle \) and \( |1\rangle \) have

\[ \rho_{\text{sup}} = \frac12\begin{pmatrix}1&1\\1&1\end{pmatrix}, \qquad \rho_{\text{mix}} = \frac12\begin{pmatrix}1&0\\0&1\end{pmatrix}. \]

Both give 0 or 1 with probability 1/2. Measure in the \( x \) basis and they separate completely: \( \rho_{\text{sup}} \) gives \( + \) with certainty, \( \rho_{\text{mix}} \) gives it half the time. A superposition can interfere; a mixture cannot. Ignorance about which state was prepared is not the same thing as being in both.

**Worked example.** For \( |\chi\rangle = (|0\rangle + e^{i\phi}|1\rangle)/\sqrt2 \) the probability of \( + \) is \( \cos^2(\phi/2) \). Average over an unknown, uniformly random \( \phi \) and every result is 1/2: the off-diagonal elements \( e^{\mp i\phi}/2 \) average to zero. Losing track of a phase turns a superposition into a mixture.

!!! mascot-tip "Test the Purity"
    ![Fermi giving a tip](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    To tell a superposition from a mixture, compute the trace of rho squared: 1 means some measurement has a certain outcome, less than 1 means none does. It takes one matrix multiplication.

### Reduced Density Matrix

Suppose Alice records 0 and Bob keeps his log private. For Alice's probability we add \( P(00)+P(01) \), since either entry in Bob's log is consistent with hers. The partial trace performs this sum over Bob's alternatives while retaining the information Alice needs to predict measurements in other bases too.

Suppose Alice holds only part A of a joint system. All her predictions come from the **reduced density matrix**, obtained by the **partial trace** over B:

\[ \rho_A = \mathrm{Tr}_B\,\rho_{AB} = \sum_j \langle j_B|\rho_{AB}|j_B\rangle. \]

It satisfies \( \mathrm{Tr}(\rho_A\hat{A}) = \mathrm{Tr}(\rho_{AB}\,\hat{A}\otimes I) \) for every observable \( \hat{A} \) on A. For a pure joint state, A has a pure reduced state if and only if the joint state is a product. Entanglement therefore means that the whole is known exactly while its parts are not.

**Worked example.** Take \( |\Psi\rangle = \cos\theta|00\rangle + \sin\theta|11\rangle \). The cross terms \( |00\rangle\langle11| \) vanish under the partial trace because \( \langle j|0\rangle\langle 1|j\rangle = 0 \) for \( j = 0, 1 \). So \( \rho_A = \mathrm{diag}(\cos^2\theta, \sin^2\theta) \). At \( \theta = 30^\circ \) this is \( \mathrm{diag}(0.75, 0.25) \) with purity 0.625, numerically the same as the source in the earlier example, and no measurement on A alone can tell the two apart. At \( \theta = 45^\circ \), \( \rho_A = I/2 \): maximal entanglement leaves each part completely random.

## Is Quantum Mechanics Local?

### The EPR Argument

In 1935 Einstein, Podolsky and Rosen argued that quantum mechanics is incomplete. In David Bohm's spin version, two particles in a singlet fly far apart. Measure A along \( z \), and B's \( z \) result is known with certainty without touching B. Had you chosen \( x \), B's \( x \) result would be known instead. If nothing done at A can disturb B (**locality**), and a quantity predictable with certainty without disturbance corresponds to something real (**realism**), then B must have had definite values of both all along. Since the state vector provides no such values, it is incomplete. This is the **EPR argument**. Its logic is valid; the question is whether its premises are true.

### Local Hidden Variables

A **local hidden-variable** theory completes the description as EPR suggested. Each pair carries shared information \( \lambda \), drawn from a distribution \( \rho(\lambda) \) when the pair is created. Alice's result \( A = \pm1 \) depends only on her setting \( a \) and on \( \lambda \), and Bob's \( B = \pm1 \) only on \( b \) and \( \lambda \). The measured correlation is

\[ E(a,b) = \int \rho(\lambda)\,A(a,\lambda)\,B(b,\lambda)\,d\lambda. \]

Such a model easily reproduces perfect anticorrelation at equal settings. For decades it seemed that no experiment could distinguish it from quantum mechanics.

### Bell Inequality

In 1964 John Bell showed that the models and quantum theory disagree at intermediate angles ([Wikipedia: Bell's theorem](https://en.wikipedia.org/wiki/Bell%27s_theorem), read 2026-12-23, which also dates the EPR paper to 1935). With perfect anticorrelation, \( B(b,\lambda) = -A(b,\lambda) \), Bell's algebra gives the **Bell inequality**

\[ |E(a,b) - E(a,c)| \le 1 + E(b,c). \]

For the singlet, quantum mechanics predicts \( E(a,b) = -\cos\theta_{ab} \). Choose coplanar directions \( a, b, c \) at \( 0^\circ, 60^\circ, 120^\circ \). Then \( E(a,b) = -0.5 \), \( E(a,c) = +0.5 \) and \( E(b,c) = -0.5 \). The left side is 1 and the right side 0.5. No local hidden-variable model can do this.

### CHSH Inequality

Real detectors are imperfect and perfect anticorrelation cannot be assumed. Clauser, Horne, Shimony and Holt gave a form that needs no such assumption. With two settings per side, form

\[ S = E(a,b) - E(a,b') + E(a',b) + E(a',b'). \]

For each \( \lambda \) the combination is \( A(B - B') + A'(B + B') \). One bracket is zero and the other \( \pm2 \), so the average obeys the **CHSH inequality** \( |S| \le 2 \). The singlet with \( a = 0^\circ, a' = 90^\circ, b = 45^\circ, b' = 135^\circ \) gives four terms of magnitude \( 1/\sqrt2 \) that all add, \( |S| = 2\sqrt2 \approx 2.83 \), the largest value quantum mechanics allows (Tsirelson's bound).

To calculate one entry in \( S \), assign each outcome the value \( +1 \) or \( -1 \). The product is positive for a match and negative for a disagreement. If 15 of 100 pairs match and 85 disagree, the estimated correlation is \( (15-85)/100=-0.70 \). Repeat with a fresh set of pairs for each of the other three settings, then combine the four estimates with the signs shown above.

A measured \( S \) comes from a finite number of pairs, so it carries a **standard error**, the typical size of its chance scatter, which shrinks as \( 1/\sqrt{N} \). Compare \( |S|-2 \) with the standard error. For example, \( |S|=2.10 \) exceeds the bound by five standard errors if the error is 0.02, but by only one if it is 0.10.

#### Diagram: CHSH Bell Test Laboratory

<iframe src="../../sims/chsh-bell-test-laboratory/main.html" width="100%" height="643px" scrolling="no"></iframe>

[Run the CHSH Bell Test Laboratory MicroSim Fullscreen](../../sims/chsh-bell-test-laboratory/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>CHSH Bell Test Laboratory</summary>
Type: microsim
**sim-id:** chsh-bell-test-laboratory<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Evaluate<br/>
**Bloom Verb:** judge<br/>
**Learning Objective:** The learner will judge whether a set of simulated coincidence data is compatible with a local hidden-variable model, using the CHSH bound and the statistical uncertainty.

**Prerequisites:** singlet state, correlation E, local hidden variables, CHSH inequality, standard error (all defined above).

**Evidence of Mastery:** For six simulated data sets the learner chooses "violates the local bound", "consistent with local model" or "inconclusive". Mastery is at least 5 of 6 on the first attempt.

**Misconceptions:** (1) Any S above 2 proves a violation, however few the trials. (2) Quantum mechanics exceeds 2 at every choice of angles. (3) A local model cannot produce any correlation.

**Instructional Rationale:** Judging against a criterion with uncertainty is an Evaluate task.

**Content:** Four angle settings, a choice of source model (quantum singlet or local sign model), trial count, the four measured correlations, S with its standard error, and the bound 2. Data sets:

| # | Source | Trials per setting pair | Angles a, a', b, b' | Correct verdict | Why |
|---|---|---|---|---|---|
| 1 | quantum | 10000 | 0, 90, 45, 135 | violates | &#124;S&#124; is near 2.83 with error near 0.014 |
| 2 | local | 10000 | 0, 90, 45, 135 | consistent | The sign model gives &#124;S&#124; = 2 |
| 3 | quantum | 4 | 0, 90, 45, 135 | inconclusive | Too few trials for the excess to mean anything |
| 4 | quantum | 10000 | 0, 90, 0, 90 | consistent | These angles give &#124;S&#124; = 2 even quantum mechanically |
| 5 | quantum | 1000 | 0, 90, 45, 135 | violates | Excess is many standard errors |
| 6 | local | 4 | 0, 90, 45, 135 | inconclusive | Scatter is larger than any meaningful excess |

**Provenance:** Chapter section "CHSH Inequality". All data are simulated and labeled so; random seed 11.

**Rules:** Quantum: each pair of results ±1 with E = -cos(a - b). Local sign model: E = -1 + 2θ/π, θ = the angle between a and b in radians from 0 to π. S = E(a,b) - E(a,b') + E(a',b) + E(a',b'). Standard error = sqrt(sum over the four pairs of (1 - E²)/N), using the model E. Verdict: violates if |S| - 2 >= 3 standard errors and the model standard error <= 0.2; inconclusive if the model standard error > 0.2; otherwise consistent. Angles 0 to 180 degrees, step 15, default 0, 90, 45, 135. N from 4 to 10000: choices 4, 100, 1000, 10000, default 1000.

**Learner Activity:**

1. The learner views each data set and records a verdict.
2. The sim reveals the source and the reason.
3. In free mode the learner searches for the angles giving the largest quantum |S| and compares the local model at the same angles.

**Feedback:** One attempt per data set, fixed order. Correct: "Correct" plus Why. Incorrect: "Compare |S| - 2 with the standard error" plus Why. Score out of 6.

**Starting State:** Data set 1 with the source hidden: "What do these counts allow you to conclude?"

**Chapter Anchors:** |S| = 2.83 at angles 0, 90, 45, 135; the local bound is 2.
</details>

### Bell Test Experiments

**Bell test experiments** send entangled pairs to two analyzers and measure \( S \) or a related quantity. Freedman and Clauser reported the first observed violation in 1972. In 1982 Alain Aspect's group switched analyzer settings while the photons were in flight, and in 1998 Weihs and colleagues used random choices with well-separated stations ([Wikipedia: Bell test](https://en.wikipedia.org/wiki/Bell_test), read 2026-12-23). Critics could still point to loopholes: undetected particles (detection) or signals between stations (locality). In 2015 three experiments closed both at once. A Delft group used electron spins 1.3 km apart and found \( S = 2.42 \pm 0.20 \) from 245 trials, with a p-value of 0.039 ([Hensen et al.](https://arxiv.org/abs/1508.05949)). Photon experiments in Vienna ([Giustina et al.](https://arxiv.org/abs/1511.03190)) and Boulder ([Shalm et al.](https://arxiv.org/abs/1511.03189)) reported far smaller p-values. (All three abstracts read 2026-12-23.)

The evidence is that local hidden-variable theories, under their stated assumptions, are wrong. It does not select an interpretation of quantum mechanics. Nonlocal hidden variables, and theories that reject the free choice of settings, are not excluded by this argument.

!!! mascot-thinking "Which Premise Fails?"
    ![Fermi thinking](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    EPR reasoned correctly from locality and realism, and experiment rejects the conclusion's consequences. So at least one premise is false, and the measurement does not tell you which one to give up.

### No-Signaling Principle

Can Alice use entanglement to send a message? Her choice of measurement changes the state she assigns to Bob's particle for each of her outcomes, but Bob does not know her outcome. Averaged over outcomes, his reduced density matrix is unchanged: for the singlet it is \( I/2 \) whether she measures along \( z \), along \( x \), or not at all. This is the **no-signaling principle**. Correlations appear only when the two records are compared, which requires ordinary communication at light speed or slower. Entanglement gives correlation without transmission, so relativity is not violated.

## Information in Quantum States

### No-Cloning Theorem

The **no-cloning theorem** states that no physical process copies an unknown quantum state. Suppose a unitary \( U \) did, for two states: \( U|\psi\rangle|0\rangle = |\psi\rangle|\psi\rangle \) and \( U|\phi\rangle|0\rangle = |\phi\rangle|\phi\rangle \). Unitaries preserve inner products, so

\[ \langle\psi|\phi\rangle = \langle\psi|\phi\rangle^2. \]

That requires \( \langle\psi|\phi\rangle = 0 \) or 1. Only states that are identical or orthogonal can be copied by the same device. (Including an environment or an apparatus in \( U \) does not rescue the argument, and measurement-based copying fails for the same reason.)

**Worked example.** A device copies \( |0\rangle \to |00\rangle \) and \( |1\rangle\to|11\rangle \), a controlled-NOT gate. Feed it \( |{+}\rangle \). Linearity gives \( (|00\rangle+|11\rangle)/\sqrt2 = |\Phi^+\rangle \), not \( |{+}\rangle|{+}\rangle = (|00\rangle+|01\rangle+|10\rangle+|11\rangle)/2 \). The overlap of the two is \( 1/\sqrt2 \), so the "copy" succeeds with probability only 1/2.

No-cloning explains why a quantum signal cannot simply be amplified in an optical fiber, why quantum error correction needs more subtle methods than making backups, and why eavesdropping leaves traces.

### Quantum Teleportation

**Quantum teleportation** transfers an unknown qubit state \( |\psi\rangle \) from Alice to Bob using a shared Bell pair and two ordinary bits. Alice measures her unknown qubit and her half of the pair jointly in the Bell basis. Her four outcomes are equally likely and leave Bob's qubit as \( |\psi\rangle \), \( \sigma_z|\psi\rangle \), \( \sigma_x|\psi\rangle \) or \( \sigma_x\sigma_z|\psi\rangle \) (up to phase). She tells Bob which, and he applies the matching correction. No matter or energy travels with the state, nothing is cloned (Alice's original is destroyed), and nothing exceeds light speed, since Bob has a random state until the bits arrive.

### Quantum Key Distribution

**Quantum key distribution** lets two parties create a shared secret random key and detect eavesdropping. In the BB84 protocol, Alice sends single photons, each encoding a bit in one of two bases chosen at random; Bob measures in a random basis; they publicly compare bases and keep the matching cases. An eavesdropper who intercepts and resends must guess the basis, guesses wrong half the time, and then causes an error half the time, giving a 25% error rate in the kept bits. Comparing a sample reveals it. Security proofs assume an authenticated classical channel and well-characterized hardware; real devices can have flaws that attacks exploit, so physics alone does not make a system secure. Transmission loss also limits distance.

## Decoherence

In the partial trace calculation we deliberately ignored Bob's part of the pair. Now let the second system be a photon scattered from an atom. If it escapes without being collected, our predictions for the atom again require a partial trace. The important question is how well the outgoing photon distinguishes the alternatives for the atom.

### How Coherence Is Lost

**Decoherence** is the loss of coherences in a system's reduced density matrix through entanglement with its environment. Let the system start in \( \alpha|0\rangle + \beta|1\rangle \) and interact with surroundings so that

\[ (\alpha|0\rangle+\beta|1\rangle)|E\rangle \;\to\; \alpha|0\rangle|E_0\rangle + \beta|1\rangle|E_1\rangle. \]

Tracing out the environment gives an off-diagonal element \( \alpha\beta^*\,\langle E_1|E_0\rangle \). Once the environment states are nearly orthogonal, the system behaves as a mixture. No observer is needed, and the information need not be read: it is enough that it exists. This is the which-path argument of [Chapter 1](../01-classical-physics-breaks/index.md) made quantitative.

**Worked example.** Suppose each of \( N \) scattered particles leaves environment states with overlap 0.99. The overlaps multiply, so coherence is \( 0.99^N \). After 100 scatterings it is 0.37; after 1000 it is \( 4\times10^{-5} \). Large objects scatter enormous numbers of air molecules and photons every second, which is why we do not see them in superpositions of places. Decoherence explains why interference disappears; it does not by itself explain why a single definite outcome occurs.

### Relaxation and Dephasing Times

For a two-level system, two time constants summarize the decay. The **relaxation time** \( T_1 \) describes how populations return to equilibrium, by exchanging energy with the environment. The **dephasing time** \( T_2 \) describes how coherences vanish. In the simplest model,

\[ \rho_{11}(t) - \rho_{11}^{\text{eq}} = [\rho_{11}(0) - \rho_{11}^{\text{eq}}]\,e^{-t/T_1}, \qquad \rho_{01}(t) = \rho_{01}(0)\,e^{-t/T_2} \]

(in the rotating frame), and

\[ \frac1{T_2} = \frac{1}{2T_1} + \frac1{T_\phi}, \]

where \( T_\phi \) covers pure dephasing, random shifts of the level spacing that exchange no energy. Hence \( T_2 \le 2T_1 \). Exponential decay assumes fast, memoryless noise; slowly varying noise gives other shapes, and static differences between spins (which produce a shorter \( T_2^* \)) can be undone with a pi pulse, the **spin echo**.

**Worked example.** For illustrative values \( T_1 = 100 \) µs and \( T_\phi = 200 \) µs, \( 1/T_2 = 1/200 + 1/200 \) per µs, so \( T_2 = 100 \) µs. After 20 µs the coherence is \( e^{-0.2} = 0.82 \) of its initial value. If a quantum sensor's phase grows as \( \omega t \) while its contrast falls as \( e^{-t/T_2} \), the best sensing time is of order \( T_2 \), which is why coherence time enters every sensitivity budget in [Chapter 17](../17-quantum-sensing-limits-methods/index.md).

#### Diagram: Qubit Decay on the Bloch Sphere

<iframe src="../../sims/qubit-t1-t2-bloch-decay/main.html" width="100%" height="639px" scrolling="no"></iframe>

[Run the Qubit Decay on the Bloch Sphere MicroSim Fullscreen](../../sims/qubit-t1-t2-bloch-decay/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Qubit Decay on the Bloch Sphere</summary>
Type: microsim
**sim-id:** qubit-t1-t2-bloch-decay<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Understand<br/>
**Bloom Verb:** infer<br/>
**Learning Objective:** The learner will infer the relative sizes of T1 and T2 from the path of a decaying Bloch vector.

**Prerequisites:** density matrix, populations, coherences, T1, T2, pure dephasing (defined above).

**Evidence of Mastery:** For four hidden-parameter decays the learner chooses which case produced it before values are shown. Mastery is at least 3 of 4.

**Misconceptions:** (1) T2 can be arbitrarily longer than T1. (2) Dephasing changes populations. (3) Relaxation leaves coherence intact.

**Instructional Rationale:** Inferring parameters from behavior requires connecting each time constant to one feature of the path.

**Content:** Bloch vector, plots of z and transverse length against time, and ρ entries. Cases: (1) T1 = 100, T2 = 200: relaxation only; (2) T1 = 100, T2 = 100; (3) T1 = 1000, T2 = 50: dephasing dominated; (4) T1 = 50, T2 = 20. All times in µs.

**Provenance:** Chapter section "Relaxation and Dephasing Times"; values illustrative and labeled so.

**Rules:** Equilibrium is the north pole (state 0). With initial state (|0> + |1>)/√2: x = exp(-t/T2), y = 0 (rotating frame), z = 1 - exp(-t/T1). T1 from 10 to 1000 µs, step 10, default 100. T2 from 10 µs to 2·T1, step 10, default 100. t from 0 to 500 µs, step 5, default 0. Coherence ρ01 = x/2.

**Learner Activity:**

1. The learner plays a hidden decay and picks one of the four cases.
2. The sim reveals T1 and T2.
3. In free mode the learner tries to set T2 above 2·T1, finds it is not allowed, and reads why.

**Feedback:** One attempt per decay, order shuffled with seed 5. Correct: "Correct". Incorrect: "The fall of the transverse length gives T2; the climb of z gives T1." Score out of 4.

**Starting State:** Vector at +x, decay 1 hidden: "Which time constants are these?"

**Chapter Anchors:** T2 is at most 2 T1.
</details>

!!! mascot-warning "Coherence Time Is Not a Promise"
    ![Fermi warning you](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    A quoted coherence time depends on what was measured: T2 star, echo T2 and T1 can differ by large factors for the same device. Ask which one it is, and under what pulse sequence, before comparing two numbers.

## Key Takeaways

- Entangled states cannot be factored; their parts have mixed reduced density matrices.
- Coherences distinguish a superposition from a mixture.
- Local hidden variables imply \( |S|\le 2 \); quantum mechanics reaches \( 2\sqrt2 \), and experiments, including three loophole-closing tests in 2015, violate the bound.
- Entanglement cannot send signals, and unknown states cannot be cloned.
- Decoherence is entanglement with the environment, summarized for two levels by \( T_1 \) and \( T_2 \le 2T_1 \).

!!! mascot-celebration "Entanglement Audited"
    ![Fermi celebrating](../../img/mascot/celebration.png){ class="mascot-admonition-img" }
    You can now tell a superposition from a mixture on paper, compute a CHSH value and estimate how coherence decays. Few ideas in physics have been tested this hard, and the math checks out.

[Next: Perturbation, Variational, and WKB Methods](../14-perturbation-variational-wkb/index.md)

[See Annotated References](./references.md)
