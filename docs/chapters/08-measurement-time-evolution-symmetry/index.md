---
title: "Measurement, Time Evolution, and Symmetry"
description: "Quantum postulates, projective measurement, time evolution in three pictures, and symmetry, conservation laws, and Bloch bands."
generated_by: claude skill chapter-content-generator
date: "2026-12-23 20:59:52"
version: 1.11
---

# Measurement, Time Evolution, and Symmetry

## Summary

This chapter states the postulates, examines projective measurement and the measurement problem, and develops time evolution and symmetry. Students will be able to evolve a state, relate symmetries to conservation laws, and recover the classical limit.

## Concepts Covered

<details markdown="1">
<summary>20 concepts and their impact scores</summary>

| Concept | Concept Impact Score |
|---------|-----------------------|
| Quantum Postulates | 794 |
| Projective Measurement | 793 |
| State Collapse | 12 |
| Measurement Problem | 1 |
| Repeated Measurement | 2 |
| Time Evolution Operator | 185 |
| Energy Basis Time Evolution | 52 |
| Schrodinger Picture | 129 |
| Heisenberg Picture | 128 |
| Interaction Picture | 119 |
| Ehrenfest Theorem | 8 |
| Classical Limit | 5 |
| Symmetry Transformation | 152 |
| Generator of Transformations | 76 |
| Translation Symmetry | 18 |
| Rotational Symmetry | 56 |
| Parity Operator | 4 |
| Quantum Conservation Laws | 1 |
| Symmetry and Degeneracy | 2 |
| Bloch Theorem | 17 |

</details>

## Prerequisites

This chapter builds on concepts from:

- [Chapter 2: Complex Numbers, Probability, and Linear Algebra](../02-complex-numbers-probability-linear-algebra/index.md)
- [Chapter 3: Differential Equations, Fourier Analysis, and Hamiltonian Mechanics](../03-differential-equations-fourier-hamiltonian/index.md)
- [Chapter 4: The Wavefunction and the Schrödinger Equation](../04-wavefunction-schrodinger-equation/index.md)
- [Chapter 5: Bound States and the Harmonic Oscillator](../05-bound-states-harmonic-oscillator/index.md)
- [Chapter 6: Wave Packets, Scattering, and Tunneling](../06-wave-packets-scattering-tunneling/index.md)
- [Chapter 7: Hilbert Space, Operators, and Uncertainty](../07-hilbert-space-operators-uncertainty/index.md)

---

!!! mascot-welcome "Rules of the Game"
    ![Fermi waving welcome](../../img/mascot/welcome.png){ class="mascot-admonition-img" }
    Fellow investigators, a theory is only as good as its rules for what happens next, and quantum mechanics has two of them. Master both and you can predict how a state moves, what a detector will report, and which quantities stay put without solving anything. But does the math check out?

[Chapter 7](../07-hilbert-space-operators-uncertainty/index.md) supplied the language of states, operators and commutators. This chapter turns that language into a physical theory. We state the rules, look hard at the one that concerns measurement, and then follow states through time. The last part asks what can be learned from symmetry alone.

## The Rules and Measurement

Imagine a detector that flashes whenever an atom has a particular energy. Chapter 7 gave us the projector onto that energy's eigenspace. We can use it twice, first to predict how often the detector flashes and then to describe the atoms selected by a flash. To predict a second reading after a delay, we also need a rule for what happens during the wait.

### Quantum Postulates

The **quantum postulates** are the assumptions from which predictions follow. Textbooks number them differently; the content is the same.

1. **State.** An isolated system is described by a normalized vector \( |\psi\rangle \) in a Hilbert space, up to a global phase.
2. **Observables.** Each measurable quantity corresponds to a Hermitian operator with a complete set of eigenstates.
3. **Outcomes.** A measurement of \( A \) yields an eigenvalue \( a_n \), with probability \( \langle\psi|\hat{P}_n|\psi\rangle \), the Born rule.
4. **State after measurement.** An ideal measurement that yields \( a_n \) leaves the state \( \hat{P}_n|\psi\rangle \), renormalized.
5. **Evolution.** Between measurements, \( i\hbar\, \dfrac{d}{dt}|\psi\rangle = \hat{H}|\psi\rangle \).

A sixth rule, for combining systems by the tensor product, enters with spin and entanglement in later chapters.

Notice the division of labor. Postulate 5 is deterministic and linear: given \( |\psi(0)\rangle \), the later state is fixed. Postulates 3 and 4 are probabilistic, and the update in postulate 4 is not linear, because of the renormalization. No experiment has contradicted these rules, which underlie the design of lasers, transistors and atomic clocks. What remains disputed is why there appear to be two kinds of change.

**Worked example.** A two-level atom has energies \( 0 \) and \( \varepsilon \), with eigenstates \( |g\rangle, |e\rangle \). It is prepared in \( (|g\rangle + |e\rangle)/\sqrt2 \) (postulate 1). After a time \( t \), postulate 5 gives \( (|g\rangle + e^{-i\varepsilon t/\hbar}|e\rangle)/\sqrt2 \). Now measure the observable whose eigenstates are \( |\pm\rangle = (|g\rangle \pm |e\rangle)/\sqrt2 \) (postulate 2). The Born rule gives

\[ P_+ = \left|\frac{1 + e^{-i\varepsilon t/\hbar}}{2}\right|^2 = \cos^2\frac{\varepsilon t}{2\hbar}. \]

If the result is \( + \), the state is now \( |+\rangle \), and the clock restarts. That oscillating probability is the signal an atomic clock locks to, with \( \varepsilon/h \) as its reference frequency.

| Postulate | Mathematical object | In the example |
|---|---|---|
| State | unit ket | \( (\lvert g\rangle+\lvert e\rangle)/\sqrt2 \) |
| Observable | Hermitian operator | projects onto \( \lvert\pm\rangle \) |
| Outcome | Born probability | \( \cos^2(\varepsilon t/2\hbar) \) |
| Update | projection | \( \lvert+\rangle \) or \( \lvert-\rangle \) |
| Evolution | Schrödinger equation | relative phase \( \varepsilon t/\hbar \) |

### Projective Measurement

A **projective measurement** is the ideal measurement described by postulates 3 and 4. The observable is written as \( \hat{A} = \sum_n a_n\hat{P}_n \). Outcome \( a_n \) occurs with probability \( p_n \), and the state becomes

\[ |\psi_n\rangle = \frac{\hat{P}_n|\psi\rangle}{\sqrt{p_n}}, \qquad p_n = \langle\psi|\hat{P}_n|\psi\rangle . \]

When an eigenvalue is degenerate, \( \hat{P}_n \) projects onto the whole eigenspace. This keeps any relative phases inside it, so the measurement disturbs the state no more than it must. Projecting onto one arbitrarily chosen eigenvector would be a different, more invasive measurement.

**Worked example.** Return to the three-state system of Chapter 7, with \( |\psi\rangle = (1, 2i, 1)^T/\sqrt6 \), and measure two commuting observables:

\[ A = \mathrm{diag}(1,1,2), \qquad B = \begin{pmatrix}0&1&0\\1&0&0\\0&0&3\end{pmatrix}. \]

Result \( A = 1 \) has probability \( (1+4)/6 = 5/6 \) and leaves \( (1, 2i, 0)^T/\sqrt5 \). Result \( A = 2 \) has probability \( 1/6 \) and leaves \( (0,0,1)^T \). Suppose we got 1 and now measure \( B \). The eigenvalue \( B = 1 \) belongs to \( (1,1,0)^T/\sqrt2 \), so its probability is \( |1 + 2i|^2/10 = 1/2 \), and the other half goes to \( B = -1 \). In either case the final state is still in the \( A = 1 \) eigenspace, so measuring \( A \) again returns 1 with certainty. Compatible measurements do not undo one another.

Which fraction of the original preparations gives both \( A=1 \) and \( B=1 \)? The factor \( 1/2 \) applies only to the runs retained after the first reading. Out of 120 preparations, expect about 100 to pass the first test and 50 to pass both. The joint probability is \( (5/6)(1/2)=5/12 \).

Real detectors are often not projective. A photodetector absorbs the photon it counts, leaving nothing to project. Such cases need a more general measurement theory, but the projective rule is the core from which that theory is built.

!!! mascot-warning "Acting Is Not Measuring"
    ![Fermi warning you](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    It is tempting to read \( \hat{A}|\psi\rangle \) as "the state after measuring \( A \)", but applying an observable is not a physical measurement. Use the projector \( \hat{P}_n|\psi\rangle \) for the outcome you got, then divide by its norm.

#### Diagram: Sequential Measurement Bench

<iframe src="../../sims/sequential-projective-measurement-bench/main.html" width="100%" height="568px" scrolling="no"></iframe>

[Run the Sequential Measurement Bench MicroSim Fullscreen](../../sims/sequential-projective-measurement-bench/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Sequential Measurement Bench</summary>
Type: microsim
**sim-id:** sequential-projective-measurement-bench<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** calculate<br/>
**Learning Objective:** The learner will calculate the probability and post-measurement state for sequences of projective measurements on a three-state system.

**Prerequisites:** projector, Born rule, degenerate eigenvalue, compatible observables.

**Evidence of Mastery:** The learner predicts the probability of the final outcome in 4 sequences before running them. A prediction is correct within ±0.01. Mastery is 3 of 4.

**Misconceptions:** (1) A degenerate outcome collapses onto one basis vector. (2) Every second measurement disturbs the first result. (3) The order of measurements never matters.

**Instructional Rationale:** Predicting through a chain forces the learner to update the state at every step.

**Content:** Initial state (1, 2i, 1)/√6. Observables: A = diag(1, 1, 2); B with rows (0,1,0), (1,0,0), (0,0,3); C = diag(1, 2, 3).

| # | Sequence and outcomes obtained so far | Question | Answer | Why |
|---|---|---|---|---|
| 1 | Measure A | P(A=1) | 0.833 | Both degenerate components count |
| 2 | A gave 1, then B | P(B=1) | 0.500 | Projected state (1, 2i, 0)/√5 |
| 3 | A gave 1, B gave 1, then A | P(A=1) | 1.000 | A and B commute |
| 4 | A gave 1, C gave 1, then B | P(B=1) | 0.500 | State is (1,0,0), split equally between B = ±1 |

**Provenance:** Chapter section "Projective Measurement"; sequence 4 computed from the Rules.

**Rules:** Probability is the squared norm of the projected state; the state is then renormalized. Sampled runs use the Born rule, seed 11, and are labeled "simulated". Runs: min 1, max 1000, step 1, default 1.

**Learner Activity:**

1. The learner reads a sequence and types a probability.
2. The sim shows the state after each projection, then samples runs.
3. In free mode the learner chains measurements in any order and compares A, B, A with B, C, B, noticing that C, which does not commute with B, can change a later B result.

**Feedback:** One attempt per sequence, fixed order. The "Why" column is shown after each. A score out of 4 is shown.

**Starting State:** The initial state and sequence 1: "How likely is A = 1?"

**Chapter Anchors:** P(A=1) = 5/6, P(A=2) = 1/6, P(B=1 given A=1) = 1/2.
</details>

### State Collapse

**State collapse** is the abrupt replacement of \( |\psi\rangle \) by the projected state when an outcome is registered. It is not produced by the Schrödinger equation. For position measurements the projector simply keeps the part of the wavefunction inside the region where the detector fired.

**Worked example.** A particle is in the ground state of an infinite well of width \( a \). A detector reports only that the particle is in the left half, which happens with probability \( 1/2 \). Immediately afterward the wavefunction is \( \sqrt2\,\psi_1(x) \) for \( x < a/2 \) and zero elsewhere. Its energy is no longer definite. Expanding in the well states gives

| Level \( n \) | Amplitude | Probability |
|---|---|---|
| 1 | \( 1/\sqrt2 \) | 0.500 |
| 2 | \( 4\sqrt2/(3\pi) \) | 0.360 |
| 3 | 0 | 0 |
| 4 | \( -0.240 \) | 0.058 |

A question about position has changed the energy statistics, because the two do not commute with each other. The sharp edge at \( a/2 \) is an idealization: it gives an infinite mean energy, since the probabilities fall only as \( 1/n^2 \). A real detector with soft edges leaves a finite value.

Collapse does not send a usable signal and need not be read as a physical wave snapping shut. It is at least an update of what can be predicted. Whether it is more than that is the next question.

### Measurement Problem

The **measurement problem** is the tension between postulates 4 and 5. A measuring device is made of atoms, so it should obey the Schrödinger equation. Linear evolution then turns \( (c_1|1\rangle + c_2|2\rangle) \) times a ready detector into a superposition of "1 and detector reads 1" with "2 and detector reads 2". Yet each run shows one reading. Where does the single outcome come from?

Proposed answers include treating collapse as an update of knowledge, adding a physical collapse process, adding hidden variables, and denying that only one branch exists. Decoherence, treated in [Chapter 13](../13-entanglement-bell-decoherence/index.md), explains why interference between the branches becomes unobservable, but by itself it does not say why one outcome occurs. This book uses the postulates and leaves the interpretation open.

### Repeated Measurement

A **repeated measurement** of the same observable, made immediately, returns the same value, because the state is already in that eigenspace. This is how a quantum state is prepared in practice: measure, and keep only the runs that gave the value you want. If the system evolves in between, frequent measurement can hold it back, an effect named the **quantum Zeno effect**. Take a two-level system driven so that it would move fully from \( |g\rangle \) to \( |e\rangle \) in time \( T \). With \( N \) equally spaced ideal measurements, the chance of finding \( g \) every time is \( \cos^{2N}(\pi/2N) \): 0 for one measurement, 0.53 for four, 0.78 for ten and 0.98 for a hundred.

#### Diagram: Watched Pot Calculator

<iframe src="../../sims/quantum-zeno-survival-curve/main.html" width="100%" height="582px" scrolling="no"></iframe>

[Run the Watched Pot Calculator MicroSim Fullscreen](../../sims/quantum-zeno-survival-curve/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Watched Pot Calculator</summary>
Type: chart
**sim-id:** quantum-zeno-survival-curve<br/>
**Library:** Chart.js<br/>
**Status:** Built<br/>
**Bloom Level:** Understand<br/>
**Bloom Verb:** infer<br/>
**Learning Objective:** The learner will infer the trend of the survival probability as the number of intermediate measurements grows.

**Prerequisites:** projective measurement, state collapse, two-level oscillation.

**Evidence of Mastery:** Before each of 3 values of N is revealed, the learner picks the survival probability from three choices. Mastery is 2 of 3.

**Misconceptions:** Measurement is passive and cannot affect how often a transition occurs.

**Instructional Rationale:** Predict-then-reveal exposes the expectation that watching changes nothing.

**Content:** Points N = 1, 2, 4, 10, 100 with survival 0, 0.250, 0.531, 0.781, 0.976.

| Prediction at | Choices | Correct |
|---|---|---|
| N = 4 | 0.06, 0.53, 0.25 | 0.53 |
| N = 10 | 0.01, 0.50, 0.78 | 0.78 |
| N = 100 | 0.00, 0.98, 0.50 | 0.98 |

**Provenance:** Computed from cos^(2N)(π/(2N)); ideal instantaneous measurements (an idealized model).

**Rules:** N min 1, max 100, step 1, default 1. Survival means finding g at every measurement.

**Learner Activity:**

1. The learner sees N = 1 and 2 plotted.
2. The learner predicts, then reveals, N = 4, 10 and 100.
3. The learner varies N freely and notices the approach to 1.

**Feedback:** One attempt each. Feedback: "Each measurement resets the phase of the evolution while the lost probability is only of order 1/N² per interval." A score out of 3 is shown.

**Starting State:** Two points visible: "Will more looking help or hurt the transition?"

**Chapter Anchors:** 0, 0.53, 0.78, 0.98 for N = 1, 4, 10, 100.
</details>

## Time Evolution

Start the clock immediately after the first reading. Use the normalized state selected by that reading as the initial state. If the system is isolated for the next \( t \) seconds, evolve it for that interval before applying the projector for the second reading. Even a repeat of the same measurement can now give a different result.

### Time Evolution Operator

The **time evolution operator** \( \hat{U}(t) \) carries the state forward: \( |\psi(t)\rangle = \hat{U}(t)|\psi(0)\rangle \). Substituting into the Schrödinger equation gives \( i\hbar\, d\hat{U}/dt = \hat{H}\hat{U} \) with \( \hat{U}(0) = \hat{I} \). For a time-independent Hamiltonian,

\[ \hat{U}(t) = e^{-i\hat{H}t/\hbar} = \sum_n e^{-iE_nt/\hbar}\hat{P}_n . \]

It is unitary because \( \hat{H} \) is Hermitian, so total probability is conserved. It also composes, \( \hat{U}(t_1+t_2) = \hat{U}(t_1)\hat{U}(t_2) \). If \( \hat{H} \) depends on time and does not commute with itself at different times, this simple exponential is no longer valid.

**Worked example.** Take the two-level Hamiltonian of Chapter 7, with rows \( (2, 1-i) \) and \( (1+i, 3) \) in eV, eigenvalues 1 and 4 eV and projectors \( P_1, P_4 \). Start in \( (1,0)^T \). The amplitude to be found in \( (0,1)^T \) is the lower-left element of \( U \):

\[ U_{21}(t) = \frac{1+i}{3}\left(e^{-4it/\hbar} - e^{-it/\hbar}\right), \]

with energies in eV. Squaring,

\[ P(t) = \frac89\sin^2\!\frac{3t}{2\hbar}. \]

The probability sloshes with period \( 2\pi\hbar/(3\ \text{eV}) = 1.38 \) fs, set by the energy **difference**, and never exceeds 8/9.

### Energy Basis Time Evolution

In the energy eigenbasis, evolution is only a phase for each component. This **energy basis time evolution** reads

\[ |\psi(t)\rangle = \sum_n c_n e^{-iE_nt/\hbar}|n\rangle, \qquad c_n = \langle n|\psi(0)\rangle . \]

The recipe has three steps: expand, attach phases, recombine. The probabilities \( |c_n|^2 \) of energy results never change. Other observables change through the cross terms, at the **Bohr frequencies** \( \omega_{mn} = (E_m - E_n)/\hbar \).

**Worked example.** An electron in a 1 nm infinite well starts in \( (u_1+u_2)/\sqrt2 \). Here \( E_1 = 0.376 \) eV and \( E_2 = 4E_1 \). Using \( x_{12} = -16a/9\pi^2 \) from Chapter 7,

\[ \langle x\rangle(t) = \frac a2 - \frac{16a}{9\pi^2}\cos\omega_{21}t, \qquad \omega_{21} = \frac{3E_1}{\hbar}. \]

The charge oscillates with amplitude \( 0.180 \) nm and period \( h/3E_1 = 3.67 \) fs. An oscillating charge radiates at that frequency, a first glimpse of why spectral lines appear at energy differences. Engineered wells of this kind set the emission wavelength in quantum-cascade lasers.

| Quantity | Time dependence |
|---|---|
| \( c_n(t) \) | phase \( e^{-iE_nt/\hbar} \) |
| \( \lvert c_n\rvert^2 \), \( \langle H\rangle \) | constant |
| \( \langle x\rangle \) in the example | \( \cos(3E_1t/\hbar) \) |

!!! mascot-thinking "Only Differences Move"
    ![Fermi thinking](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    Shift every energy by the same constant and nothing observable changes, because the extra phase is global. Think of a superposition as a set of clock hands: physics reads the angles between the hands, not the angle of the dial.

#### Diagram: Superposition Slosh

<iframe src="../../sims/well-superposition-slosh-timer/main.html" width="100%" height="625px" scrolling="no"></iframe>

[Run the Superposition Slosh MicroSim Fullscreen](../../sims/well-superposition-slosh-timer/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Superposition Slosh</summary>
Type: microsim
**sim-id:** well-superposition-slosh-timer<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** calculate<br/>
**Learning Objective:** The learner will calculate the oscillation period of the probability density for a two-state superposition in an infinite well.

**Prerequisites:** energy eigenstate, relative phase, Bohr frequency.

**Evidence of Mastery:** For 3 pairs of levels the learner types the period in femtoseconds before the animation runs. Correct within 3%. Mastery is 2 of 3.

**Misconceptions:** (1) A single energy eigenstate's density oscillates. (2) The period depends on the individual energies rather than their difference.

**Instructional Rationale:** The calculation is committed first, and the animation then serves as a check.

**Content:** Electron, well width 1 nm, E_n = 0.376 n² eV, equal-weight superpositions.

| Levels | Energy difference (eV) | Period (fs) |
|---|---|---|
| 1, 2 | 1.128 | 3.67 |
| 1, 3 | 3.008 | 1.37 |
| 2, 3 | 1.880 | 2.20 |

A fourth, unscored case shows level 1 alone, with a stationary density.

**Provenance:** Computed from E_n = n²h²/(8mL²); first pair matches the chapter.

**Rules:** T = h/ΔE with h = 4.136 × 10⁻¹⁵ eV s. Time playback in fs: min 0, max 15, step 0.05, default 0. ⟨x⟩ is shown with the density.

**Learner Activity:**

1. The learner picks a pair and types a period.
2. The learner plays time and reads the measured period.
3. The learner compares pair 1,3, where ⟨x⟩ stays at the center although the density still oscillates.

**Feedback:** Two attempts per pair. Incorrect: "Use the difference of the two energies in T = h/ΔE." Value revealed after the second miss. A score out of 3 is shown.

**Starting State:** Pair 1,2 at t = 0: "How long until the density returns?"

**Chapter Anchors:** E_1 = 0.376 eV; period 3.67 fs; ⟨x⟩ amplitude 0.180 nm.
</details>

### Schrodinger Picture

In the **Schrodinger picture**, states carry the time dependence and operators are fixed (unless they depend on time explicitly). Every prediction is an expectation value or a probability, such as

\[ \langle A\rangle(t) = \langle\psi(t)|\hat{A}|\psi(t)\rangle = \langle\psi(0)|\hat{U}^\dagger\hat{A}\hat{U}|\psi(0)\rangle . \]

The second form shows that the time dependence can be assigned to either factor. A **picture** is such a choice, and all pictures give identical numbers.

**Worked example.** A spin in a magnetic field has \( \hat{H} = \hbar\omega\sigma_z/2 \). Start it along \( x \): \( |\psi(0)\rangle = (1,1)^T/\sqrt2 \). In this picture the state turns,

\[ |\psi(t)\rangle = \frac{1}{\sqrt2}\begin{pmatrix} e^{-i\omega t/2} \\ e^{i\omega t/2}\end{pmatrix}, \]

and applying the fixed matrices gives \( \langle\sigma_x\rangle = \cos\omega t \), \( \langle\sigma_y\rangle = \sin\omega t \) and \( \langle\sigma_z\rangle = 0 \). The average spin precesses in the plane. Magnetic resonance imaging detects the radio signal of this precession from hydrogen nuclei.

### Heisenberg Picture

In the **Heisenberg picture**, the state stays at \( |\psi(0)\rangle \) and the operators move: \( \hat{A}_H(t) = \hat{U}^\dagger\hat{A}\hat{U} \). Differentiating gives the **Heisenberg equation of motion**,

\[ \frac{d\hat{A}_H}{dt} = \frac{i}{\hbar}[\hat{H},\hat{A}_H] + \left(\frac{\partial\hat{A}}{\partial t}\right)_H . \]

It looks like Hamilton's equation with a commutator in place of a Poisson bracket.

**Worked example.** For the same spin, \( [\sigma_z,\sigma_x] = 2i\sigma_y \) and \( [\sigma_z,\sigma_y] = -2i\sigma_x \), so

\[ \dot\sigma_x = -\omega\,\sigma_y, \qquad \dot\sigma_y = \omega\,\sigma_x . \]

The solution is \( \sigma_x(t) = \sigma_x\cos\omega t - \sigma_y\sin\omega t \). Evaluate it in the unchanging state \( (1,1)^T/\sqrt2 \), where \( \langle\sigma_x\rangle = 1 \) and \( \langle\sigma_y\rangle = 0 \), to get \( \cos\omega t \) again. The same method gives the oscillator of [Chapter 5](../05-bound-states-harmonic-oscillator/index.md) in one line: \( \hat{x}(t) = \hat{x}\cos\omega t + (\hat{p}/m\omega)\sin\omega t \), exactly the classical form.

| Picture | State | Operator |
|---|---|---|
| Schrödinger | \( \hat{U}\lvert\psi(0)\rangle \) | \( \hat{A} \) |
| Heisenberg | \( \lvert\psi(0)\rangle \) | \( \hat{U}^\dagger\hat{A}\hat{U} \) |

#### Diagram: Two Pictures, One Prediction

<iframe src="../../sims/spin-precession-picture-switch/main.html" width="100%" height="599px" scrolling="no"></iframe>

[Run the Two Pictures, One Prediction MicroSim Fullscreen](../../sims/spin-precession-picture-switch/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Two Pictures, One Prediction</summary>
Type: microsim
**sim-id:** spin-precession-picture-switch<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** compare<br/>
**Learning Objective:** The learner will compare the Schrödinger and Heisenberg descriptions of spin precession and identify which objects move in each.

**Prerequisites:** state vector, Pauli matrices, expectation value, evolution operator.

**Evidence of Mastery:** The learner sorts 6 statements into "Schrödinger", "Heisenberg" or "both". Mastery is 5 of 6.

**Misconceptions:** The two pictures predict different physics.

**Instructional Rationale:** Side-by-side displays with identical readouts make the invariance visible; sorting tests it.

**Content:** Left view: state arrow on the Bloch equator turning with fixed axes. Right view: fixed arrow with operator axes turning the opposite way. Both show ⟨σx⟩ = cos ωt. The Bloch arrow is the vector of ⟨σ⟩ values.

| Statement | Answer |
|---|---|
| The ket depends on time | Schrödinger |
| σx depends on time | Heisenberg |
| ⟨σx⟩ equals cos ωt | both |
| The state stays (1,1)/√2 | Heisenberg |
| Operators are fixed matrices | Schrödinger |
| ⟨σz⟩ equals 0 | both |

**Provenance:** Chapter sections "Schrodinger Picture" and "Heisenberg Picture".

**Rules:** ω = 1 rad per time unit. Time: min 0, max 12.6, step 0.1, default 0.

**Learner Activity:**

1. The learner predicts which way the operator axes must turn, then plays time.
2. The learner checks that the two readouts agree at every instant.
3. The learner sorts the six statements.

**Feedback:** One attempt per statement. Incorrect: "Ask whether the object named is the state, the operator or a measurable number." A score out of 6 is shown.

**Starting State:** Both views at t = 0: "What must turn on the right to give the same readings?"

**Chapter Anchors:** ⟨σx⟩ = cos ωt, ⟨σy⟩ = sin ωt, ⟨σz⟩ = 0.
</details>

### Interaction Picture

The **interaction picture** splits \( \hat{H} = \hat{H}_0 + \hat{V} \), where \( \hat{H}_0 \) is solvable. Operators evolve with \( \hat{H}_0 \), and the state evolves only through \( \hat{V} \):

\[ |\psi_I(t)\rangle = e^{i\hat{H}_0t/\hbar}|\psi(t)\rangle, \qquad i\hbar\frac{d}{dt}|\psi_I\rangle = \hat{V}_I|\psi_I\rangle, \qquad \hat{V}_I = e^{i\hat{H}_0t/\hbar}\hat{V}e^{-i\hat{H}_0t/\hbar}. \]

The fast, understood motion is removed, leaving the slow change that the perturbation causes. It is the natural setting for the time-dependent perturbation theory of [Chapter 15](../15-transitions-radiation-scattering/index.md).

**Worked example.** Let \( \hat{H}_0 = \hbar\omega_0\sigma_z/2 \) and \( \hat{V} = \hbar\Omega\sigma_x/2 \). Using the Heisenberg result,

\[ \hat{V}_I = \frac{\hbar\Omega}{2}\begin{pmatrix} 0 & e^{i\omega_0 t} \\ e^{-i\omega_0 t} & 0 \end{pmatrix}. \]

Start in the lower state \( (0,1)^T \). To first order in \( \Omega \), the upper amplitude is \( -(i\Omega/2)\int_0^t e^{i\omega_0 t'}dt' \), so

\[ P_\uparrow \approx \frac{\Omega^2}{\omega_0^2}\sin^2\frac{\omega_0 t}{2}. \]

The exact result is \( \dfrac{\Omega^2}{\Omega^2+\omega_0^2}\sin^2\dfrac{t\sqrt{\Omega^2+\omega_0^2}}{2} \). For \( \Omega = 0.1\,\omega_0 \) the peaks are 0.0100 and 0.0099. A constant weak push barely moves a system with a large gap. A drive oscillating near \( \omega_0 \) does far better, as Chapter 11 shows.

!!! mascot-tip "Choose Your Picture by What Is Easy"
    ![Fermi giving a tip](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    To track one state, use the Schrödinger picture, and to get equations of motion for a few operators, use Heisenberg's. When the Hamiltonian is a solvable piece plus a small extra, reach for the interaction picture.

### Ehrenfest Theorem

Taking the expectation value of the Heisenberg equation gives the **Ehrenfest theorem**, \( d\langle A\rangle/dt = (i/\hbar)\langle[\hat{H},\hat{A}]\rangle + \langle\partial\hat{A}/\partial t\rangle \). For a particle with \( \hat{H} = \hat{p}^2/2m + V(\hat{x}) \) it yields

\[ \frac{d\langle x\rangle}{dt} = \frac{\langle p\rangle}{m}, \qquad \frac{d\langle p\rangle}{dt} = -\left\langle\frac{dV}{dx}\right\rangle . \]

The second is not quite Newton's law, since the average of the force need not equal the force at the average position. They agree exactly when \( V \) is at most quadratic.

For example, in a uniform field, \( V = -Fx \), the theorem gives \( \langle x\rangle = x_0 + v_0t + Ft^2/2m \) for every initial packet, however it is shaped or however widely it spreads. For \( V = \lambda x^4 \) the force term involves \( \langle x^3\rangle \), which is not determined by \( \langle x\rangle \), so the two equations no longer close.

### Classical Limit

The **classical limit** is the regime in which quantum predictions reproduce classical mechanics. Expanding the force about \( \langle x\rangle \) gives \( \langle V'(x)\rangle \approx V'(\langle x\rangle) + \tfrac12 V'''(\langle x\rangle)(\Delta x)^2 \). A packet follows a classical path while the second term is negligible, that is, while it is narrow on the scale over which the force curves. Large quantum numbers alone are not enough: a single energy eigenstate, however high, does not move. A 1 g bead moving at 1 cm/s in a 10 cm box has \( n \approx 3\times10^{27} \), and only superpositions of such levels look like a moving bead.

#### Diagram: When Does a Packet Behave Classically?

<iframe src="../../sims/ehrenfest-packet-versus-newton/main.html" width="100%" height="599px" scrolling="no"></iframe>

[Run the When Does a Packet Behave Classically? MicroSim Fullscreen](../../sims/ehrenfest-packet-versus-newton/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>When Does a Packet Behave Classically?</summary>
Type: microsim
**sim-id:** ehrenfest-packet-versus-newton<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Evaluate<br/>
**Bloom Verb:** judge<br/>
**Learning Objective:** The learner will judge whether a wave packet's mean position will track the Newtonian trajectory in a given potential.

**Prerequisites:** wave packet, expectation value, Ehrenfest theorem.

**Evidence of Mastery:** For 4 cases the learner answers "tracks" or "departs" before running. Mastery is 3 of 4.

**Misconceptions:** (1) Ehrenfest's theorem says averages always obey Newton. (2) Spreading alone makes the mean leave the classical path.

**Instructional Rationale:** Judging cases against the criterion V''' Δx² applies the condition rather than recalling it.

**Content:** Dimensionless units with m = 1 and ħ = 0.01.

| # | Potential | Initial packet width | Verdict | Reason |
|---|---|---|---|---|
| 1 | free, V = 0 | 0.07 | tracks | No force; spreading leaves the mean on a straight line |
| 2 | V = x²/2 | 0.5 | tracks | Quadratic potential, V''' = 0 |
| 3 | V = x⁴/4 | 0.07 | tracks | The correction is small while the packet is narrow |
| 4 | V = x⁴/4 | 0.5 | departs | The packet samples strongly differing forces |

**Provenance:** Illustrative parameters; trajectories computed numerically from the Rules.

**Rules:** Gaussian packet |ψ|² of standard deviation equal to the width, starting at x = 1 with zero mean momentum. "Tracks" means |⟨x⟩ − x_classical| < 0.2 for 0 <= t <= 2. Run time: min 0, max 20, step 0.1, default 0.

**Learner Activity:**

1. The learner reads a case and predicts.
2. The sim evolves the density and plots ⟨x⟩ and the classical x(t) together.
3. The learner extends the run for case 3 and notices the eventual departure.

**Feedback:** Fixed order, one attempt per case, reason shown afterward. A score out of 4 is shown.

**Starting State:** Case 1 at t = 0: "Will the average follow Newton?"

**Chapter Anchors:** Agreement is exact for potentials at most quadratic.
</details>

## Symmetry

Compare two procedures. Rotate a prepared state and then let it evolve for a second. On a fresh copy, wait a second and then apply the same rotation. If the rotation leaves the Hamiltonian unchanged, the two procedures give the same final state for every starting state and every waiting time. This is the physical meaning of commuting with time evolution.

### Symmetry Transformation

A **symmetry transformation** of a system is a change that preserves all transition probabilities and leaves the Hamiltonian unchanged. Wigner's theorem says such a change of states is represented by a unitary or an antiunitary operator; time reversal is the main antiunitary case. For a unitary \( \hat{U} \) the invariance condition is

\[ \hat{U}^\dagger\hat{H}\hat{U} = \hat{H} \quad\Longleftrightarrow\quad [\hat{H},\hat{U}] = 0 . \]

Then if \( |\psi(t)\rangle \) solves the Schrödinger equation, so does \( \hat{U}|\psi(t)\rangle \).

**Worked example.** An electron hops among three identical sites in a ring, with hopping energy \( -w \), where \( w > 0 \). The cyclic shift \( S \) moves site \( j \) to \( j+1 \). Since \( H = -w(S + S^\dagger) \), \( S \) commutes with \( H \) and they share eigenvectors. From \( S^3 = I \), the eigenvalues of \( S \) are \( e^{-ik} \) with \( k = 0, \pm 2\pi/3 \), and the eigenvectors are \( (1, e^{ik}, e^{2ik})^T/\sqrt3 \). The energies follow with no determinant:

\[ E_k = -2w\cos k = -2w,\; w,\; w . \]

Symmetry diagonalized the Hamiltonian. The same trick gives the orbitals of benzene and, on a long chain, energy bands.

### Generator of Transformations

A continuous family of unitaries with \( \hat{U}(\alpha)\hat{U}(\beta) = \hat{U}(\alpha+\beta) \) can be written

\[ \hat{U}(\alpha) = e^{-i\alpha\hat{G}/\hbar}, \]

where the Hermitian operator \( \hat{G} \) is the **generator of transformations**. For small \( \alpha \), \( \hat{U} \approx \hat{I} - i\alpha\hat{G}/\hbar \). The whole family is fixed by this first step. Invariance of \( \hat{H} \) under all \( \hat{U}(\alpha) \) is equivalent to \( [\hat{H},\hat{G}] = 0 \), so the generator is itself a conserved observable.

**Worked example.** Take \( \hat{G} = \hbar\sigma_y/2 \). Because \( \sigma_y^2 = I \), the series splits into even and odd terms:

\[ e^{-i\alpha\sigma_y/2} = \cos\frac\alpha2\, I - i\sin\frac\alpha2\,\sigma_y = \begin{pmatrix} \cos(\alpha/2) & -\sin(\alpha/2) \\ \sin(\alpha/2) & \cos(\alpha/2) \end{pmatrix}. \]

With \( \alpha = 90^\circ \) it sends \( (1,0)^T \) to \( (1,1)^T/\sqrt2 \), a spin along \( z \) turned to lie along \( x \). Time evolution is the same structure with \( \alpha = t \) and \( \hat{G} = \hat{H} \).

| Transformation | Parameter | Generator |
|---|---|---|
| Time evolution | \( t \) | \( \hat{H} \) |
| Translation | distance \( a \) | \( \hat{p} \) |
| Rotation | angle \( \varphi \) | angular momentum \( \hat{J}_n \) |

### Translation Symmetry

The translation operator shifts a wavefunction: \( \hat{T}(a)\psi(x) = \psi(x-a) \). A Taylor series shows that

\[ \hat{T}(a) = e^{-ia\hat{p}/\hbar}, \]

so momentum generates translations. A system has **translation symmetry** when \( [\hat{H},\hat{T}(a)] = 0 \). If this holds for every \( a \), the potential is constant and momentum is conserved.

**Worked example.** Apply \( \hat{T}(a) \) to the plane wave \( e^{ipx/\hbar} \). The result is \( e^{ip(x-a)/\hbar} = e^{-ipa/\hbar}e^{ipx/\hbar} \): momentum eigenstates only acquire a phase. For a Gaussian packet the same operator moves the center from \( x_0 \) to \( x_0 + a \) and leaves \( \langle p\rangle \) and the width unchanged. In the Heisenberg sense, \( \hat{T}^\dagger\hat{x}\hat{T} = \hat{x} + a \), which follows from \( [\hat{x},\hat{p}] = i\hbar \).

### Rotational Symmetry

A rotation by angle \( \varphi \) about the unit vector \( \mathbf{n} \) is generated by angular momentum: \( \hat{R} = e^{-i\varphi\,\mathbf{n}\cdot\hat{\mathbf{J}}/\hbar} \). A system has **rotational symmetry** when \( \hat{H} \) commutes with every rotation, and then all three components of \( \hat{\mathbf{J}} \) are conserved. A central potential \( V(r) \) is the standard case, solved in [Chapter 9](../09-three-dimensions-hydrogen-atom/index.md).

**Worked example.** For a particle's orbital motion, \( \hat{L}_z = -i\hbar\,\partial/\partial\phi \), where \( \phi \) is the angle around the \( z \) axis. Then \( \hat{R}_z(\varphi)\psi(\phi) = \psi(\phi - \varphi) \). Take \( \psi \propto \cos 2\phi = (e^{2i\phi} + e^{-2i\phi})/2 \). Its \( L_z \) values are \( \pm2\hbar \), each with probability 1/2. A rotation by \( 90^\circ \) gives \( \cos(2\phi - 180^\circ) = -\cos2\phi \), the same physical state. A rotation by \( 45^\circ \) gives \( \sin 2\phi \), a different one with identical \( L_z \) statistics.

!!! mascot-warning "Rotations Do Not Commute"
    ![Fermi warning you](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    Do not merge \( e^{A}e^{B} \) into \( e^{A+B} \) when the generators do not commute, as for rotations about different axes. Keep the factors in the order they happen; the merge is safe only when \( [A,B] = 0 \).

### Parity Operator

The **parity operator** inverts space: \( \hat{\Pi}\psi(x) = \psi(-x) \). It is both Hermitian and unitary, with \( \hat{\Pi}^2 = \hat{I} \), so its eigenvalues are \( +1 \) (even) and \( -1 \) (odd). It reverses position and momentum, \( \hat{\Pi}\hat{x}\hat{\Pi} = -\hat{x} \) and \( \hat{\Pi}\hat{p}\hat{\Pi} = -\hat{p} \). When \( V(-x) = V(x) \), nondegenerate bound states are even or odd, as found for the square well and oscillator. Parity also gives selection rules: \( \int \psi_m^* x\,\psi_n\,dx = 0 \) when \( \psi_m \) and \( \psi_n \) have the same parity, because the integrand is then odd. For the harmonic oscillator this is why \( x \) never connects the levels \( n = 0 \) and \( n = 2 \), and the same argument will forbid many atomic transitions.

### Quantum Conservation Laws

The **quantum conservation laws** state that if \( \hat{A} \) has no explicit time dependence and \( [\hat{H},\hat{A}] = 0 \), then every outcome probability of \( A \), not only its mean, is constant in time. The reason is that the projectors \( \hat{P}_n \) also commute with \( \hat{U}(t) \). Each symmetry with a Hermitian generator or a Hermitian unitary supplies one: momentum, angular momentum, energy and parity. A conserved quantity need not have a definite value; a superposition keeps its odds. For a free particle prepared as an equal mix of momenta \( +p \) and \( -p \), the mean momentum is zero and each result keeps probability 1/2 forever, while the interference pattern in position has a fixed spacing \( \pi\hbar/p \).

### Symmetry and Degeneracy

The link between **symmetry and degeneracy** is this: if two symmetries commute with \( \hat{H} \) but not with each other, some energy levels must be degenerate, since \( \hat{H} \) cannot have a common nondegenerate basis with both. In a square two-dimensional box, \( E \propto n_x^2 + n_y^2 \), and exchanging \( x \) and \( y \) maps state \( (1,2) \) to \( (2,1) \) at the same energy. Stretch one side and the pair splits. Degeneracy beyond what the obvious symmetry explains, such as \( (5,5) \), \( (1,7) \) and \( (7,1) \) all giving 50, is called accidental and often signals a hidden structure.

#### Diagram: Square Box Degeneracy Breaker

<iframe src="../../sims/box-symmetry-degeneracy-splitter/main.html" width="100%" height="595px" scrolling="no"></iframe>

[Run the Square Box Degeneracy Breaker MicroSim Fullscreen](../../sims/box-symmetry-degeneracy-splitter/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Square Box Degeneracy Breaker</summary>
Type: microsim
**sim-id:** box-symmetry-degeneracy-splitter<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** attribute<br/>
**Learning Objective:** The learner will attribute each degeneracy in a two-dimensional box to exchange symmetry or to an accidental coincidence.

**Prerequisites:** infinite well energies, degeneracy, symmetry transformation.

**Evidence of Mastery:** For 5 levels the learner chooses "nondegenerate", "symmetry pair" or "symmetry plus accidental". Mastery is 4 of 5.

**Misconceptions:** Every degeneracy comes from a visible symmetry.

**Instructional Rationale:** Deforming the box tests each attribution: a symmetry pair splits once the symmetry is removed.

**Content:**

| n_x² + n_y² (square) | States | Answer | Reason |
|---|---|---|---|
| 2 | (1,1) | nondegenerate | Maps to itself |
| 5 | (1,2), (2,1) | symmetry pair | Exchange of x and y |
| 8 | (2,2) | nondegenerate | Maps to itself |
| 10 | (1,3), (3,1) | symmetry pair | Exchange of x and y |
| 50 | (1,7), (7,1), (5,5) | symmetry plus accidental | (5,5) coincides by number theory |

**Provenance:** Computed from E ∝ n_x²/L_x² + n_y²/L_y².

**Rules:** Energy in units of h²/8mL_x². Side ratio L_y/L_x: min 1.00, max 1.20, step 0.01, default 1.00. E = n_x² + n_y²/r². Levels are degenerate when equal within 0.001.

**Learner Activity:**

1. The learner classifies each level of the square box.
2. The learner stretches the box and watches the levels split.
3. The learner compares the splitting pattern of the level at 50 with that at 5.

**Feedback:** One attempt per level, reason shown afterward. A score out of 5 is shown.

**Starting State:** The square box level list: "Which degeneracies does symmetry explain?"

**Chapter Anchors:** (1,2) and (2,1) degenerate; (5,5), (1,7), (7,1) give 50.
</details>

### Bloch Theorem

A crystal has only discrete translation symmetry, \( V(x+a) = V(x) \). Then \( \hat{H} \) commutes with \( \hat{T}(a) \), and they share eigenstates. The eigenvalues of a unitary are phases, which gives the **Bloch theorem**: energy eigenstates can be chosen as

\[ \psi_k(x) = e^{ikx}u_k(x), \qquad u_k(x+a) = u_k(x), \]

with \( -\pi/a < k \le \pi/a \). The **crystal momentum** \( \hbar k \) is conserved only up to multiples of \( 2\pi\hbar/a \), and it is not the particle's momentum.

**Worked example.** Model the crystal as delta barriers of strength \( \alpha \) spaced \( a \) apart. Matching across one cell and imposing Bloch's condition gives, with \( z = a\sqrt{2mE}/\hbar \) and \( \beta = m\alpha a/\hbar^2 \),

\[ \cos ka = \cos z + \beta\,\frac{\sin z}{z}. \]

Real \( k \) requires the right side to lie between \( -1 \) and \( 1 \). Energies that satisfy this form **bands**, and the rest form **gaps**. For an electron with \( a = 0.5 \) nm and \( \beta = 3 \):

| Band | Range of \( z \) | Energy (eV) |
|---|---|---|
| 1 | 1.98 to \( \pi \) | 0.60 to 1.50 |
| 2 | 4.35 to \( 2\pi \) | 2.88 to 6.02 |

Between them lies a 1.38 eV gap. Bands and gaps of this origin separate metals from semiconductors and insulators, the starting point for the transistor in [Chapter 16](../16-quantum-mechanics-at-work/index.md).

!!! mascot-encourage "Bands From Bare Symmetry"
    ![Fermi encouraging you](../../img/mascot/encouraging.png){ class="mascot-admonition-img" }
    If Bloch's theorem seems to arrive from nowhere, rerun the three-site ring with a million sites. The \( k \) values crowd together into a continuum, and you have already done that calculation.

#### Diagram: Band and Gap Finder

<iframe src="../../sims/delta-comb-band-gap-finder/main.html" width="100%" height="623px" scrolling="no"></iframe>

[Run the Band and Gap Finder MicroSim Fullscreen](../../sims/delta-comb-band-gap-finder/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Band and Gap Finder</summary>
Type: chart
**sim-id:** delta-comb-band-gap-finder<br/>
**Library:** Plotly<br/>
**Status:** Built<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** examine<br/>
**Learning Objective:** The learner will examine the Kronig-Penney condition to locate allowed bands and see how barrier strength changes them.

**Prerequisites:** Bloch theorem, crystal momentum, band, gap.

**Evidence of Mastery:** The learner marks 5 energies as "band" or "gap" using the plotted function. Mastery is 4 of 5.

**Misconceptions:** (1) Gaps mean the particle has too little energy to cross a barrier. (2) Stronger barriers narrow the gaps.

**Instructional Rationale:** Reading allowed regions from the function links the inequality to the band structure.

**Content:** Plot of f(z) = cos z + β sin z / z with the lines f = ±1, and the corresponding energy bands. Energies to classify at β = 3:

| Energy (eV) | Answer |
|---|---|
| 0.30 | gap |
| 1.00 | band |
| 2.00 | gap |
| 4.00 | band |
| 7.00 | gap |

**Provenance:** Chapter section "Bloch Theorem"; electron, a = 0.5 nm.

**Rules:** Allowed when |f(z)| <= 1; E = ħ²z²/(2ma²). β: min 0, max 10, step 0.5, default 3.

**Learner Activity:**

1. The learner classifies the five energies.
2. The learner raises and lowers β, noticing that gaps widen with β and close at β = 0.

**Feedback:** One attempt per energy. Incorrect: "Compare |f(z)| with 1 at this energy." A score out of 5 is shown.

**Starting State:** β = 3 with no shading: "Which energies can travel through the crystal?"

**Chapter Anchors:** Bands 0.60 to 1.50 eV and 2.88 to 6.02 eV.
</details>

## Key Takeaways

- Unitary evolution is deterministic; projective measurement is probabilistic, and how to reconcile them is the measurement problem.
- A degenerate outcome projects onto the whole eigenspace.
- In the energy basis, states evolve by phases, and only energy differences are observable.
- Schrödinger, Heisenberg and interaction pictures move the time dependence without changing predictions.
- Averages obey Newton's laws exactly for potentials up to quadratic order.
- Symmetry gives unitary operators, generators give conserved quantities, and noncommuting symmetries force degeneracy.
- Discrete translation symmetry gives Bloch states and, with them, energy bands.

!!! mascot-celebration "Motion and Invariance"
    ![Fermi celebrating](../../img/mascot/celebration.png){ class="mascot-admonition-img" }
    You can now evolve a state, update it after a measurement, and read conservation laws and degeneracies straight from symmetry. You even got energy bands out of one commutator, and the math checks out.

[Next: Three Dimensions and the Hydrogen Atom](../09-three-dimensions-hydrogen-atom/index.md)

[See Annotated References](./references.md)
