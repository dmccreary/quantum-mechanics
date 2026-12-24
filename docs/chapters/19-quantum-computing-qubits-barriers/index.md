---
title: "Quantum Computing: Qubits, Algorithms, and Barriers"
description: "The circuit model and main quantum algorithms, then data loading, decoherence, error correction overhead, connectivity and cryogenics."
generated_by: claude skill chapter-content-generator
date: "2026-12-23 21:03:11"
version: 1.11
---

# Quantum Computing: Qubits, Algorithms, and Barriers

## Summary

This chapter presents the circuit model and the main algorithms, then the physical barriers of decoherence, error correction overhead, connectivity, and cryogenics. Students will be able to explain where a speedup exists and what it costs.

## Concepts Covered

<details markdown="1">
<summary>25 concepts and their impact scores</summary>

| Concept | Concept Impact Score |
|---------|-----------------------|
| Qubit | 127 |
| Single-Qubit Gate | 45 |
| Multi-Qubit Register | 74 |
| Two-Qubit Entangling Gate | 68 |
| Quantum Circuit | 44 |
| Computational Complexity | 29 |
| Grover Search Algorithm | 3 |
| Quantum Fourier Transform | 11 |
| Shor Factoring Algorithm | 10 |
| Quantum Simulation | 2 |
| Quantum Annealing | 2 |
| Variational Quantum Algorithm | 3 |
| Data Loading Bottleneck | 3 |
| Readout and Sampling Cost | 2 |
| Gate Fidelity | 14 |
| Qubit Decoherence Budget | 12 |
| Quantum Error Correction | 13 |
| Error Correction Overhead | 11 |
| Fault-Tolerance Threshold | 1 |
| Qubit Connectivity | 9 |
| Superconducting Qubit | 4 |
| Trapped-Ion Qubit | 1 |
| Neutral-Atom Qubit | 1 |
| Photonic Qubit | 1 |
| Cryogenic Bottleneck | 3 |

</details>

## Prerequisites

This chapter builds on concepts from:

- [Chapter 1: Experiments That Broke Classical Physics](../01-classical-physics-breaks/index.md)
- [Chapter 2: Complex Numbers, Probability, and Linear Algebra](../02-complex-numbers-probability-linear-algebra/index.md)
- [Chapter 3: Differential Equations, Fourier Analysis, and Hamiltonian Mechanics](../03-differential-equations-fourier-hamiltonian/index.md)
- [Chapter 4: The Wavefunction and the Schrödinger Equation](../04-wavefunction-schrodinger-equation/index.md)
- [Chapter 8: Measurement, Time Evolution, and Symmetry](../08-measurement-time-evolution-symmetry/index.md)
- [Chapter 10: Angular Momentum and Spin](../10-angular-momentum-spin/index.md)
- [Chapter 11: Two-State Systems and Magnetic Resonance](../11-two-state-systems-magnetic-resonance/index.md)
- [Chapter 12: Identical Particles and Atomic Structure](../12-identical-particles-atomic-structure/index.md)
- [Chapter 13: Entanglement, Bell Inequalities, and Decoherence](../13-entanglement-bell-decoherence/index.md)
- [Chapter 14: Perturbation, Variational, and WKB Methods](../14-perturbation-variational-wkb/index.md)
- [Chapter 17: Quantum Sensing: Limits and Methods](../17-quantum-sensing-limits-methods/index.md)
- [Chapter 18: Quantum Sensors: Clocks, Atoms, and Products](../18-quantum-sensors-clocks-products/index.md)

---

!!! mascot-welcome "What the Machine Must Do"
    ![Fermi waving welcome](../../img/mascot/welcome.png){ class="mascot-admonition-img" }
    Fellow investigators, a quantum computer is built from physics you already own: spins, two-state dynamics, entanglement and decoherence. This chapter shows where a real speedup exists and then adds up what it costs to collect it. But does the math check out?

The physics here is not in doubt. Superposition and entanglement are confirmed, and small quantum processors run. The open questions are quantitative: which problems a quantum computer solves faster, by how much, and how much hardware and time the faster method needs once errors are included. [Chapter 20](../20-economics-of-quantum-computing/index.md) then asks who would pay for it.

We build the circuit model, survey the algorithms, and then meet the barriers in order: moving data in and out, gate errors, decoherence, error correction, wiring and cooling. Figures about hardware are dated, and many come from the groups that built the devices. For a longer skeptical treatment, see the companion book [A Skeptic's Guide to Quantum Computing](https://dmccreary.github.io/quantum-computing/).

## The Circuit Model

In a Ramsey sensor, the first pulse prepares a superposition, an unknown field changes its phase, and the final pulse turns that phase into a measurable population. A circuit uses the same sequence of preparation, controlled evolution and readout. Here we choose the operations to make the final probabilities reveal something about an input.

### Qubit

A **qubit** is a two-level quantum system used to carry information. Its two basis states are written \( |0\rangle \) and \( |1\rangle \), and its general pure state is

\[ |\psi\rangle = \cos\frac{\theta}{2}|0\rangle + e^{i\varphi}\sin\frac{\theta}{2}|1\rangle. \]

This is the spin-half state of [Chapter 10](../10-angular-momentum-spin/index.md) under a new name. The angles \( (\theta,\varphi) \) pick a point on the **Bloch sphere**, with \( |0\rangle \) at the north pole and \( |1\rangle \) at the south. Measurement in the standard basis returns 0 with probability \( \cos^2(\theta/2) \) and 1 with probability \( \sin^2(\theta/2) \), and leaves the qubit in the state observed.

Two real angles take infinitely many values, yet one measurement returns one bit, and an unknown state cannot be copied to measure again ([Chapter 13](../13-entanglement-bell-decoherence/index.md)). A qubit is not a container for unlimited data.

**Worked example.** For \( \theta = 60^\circ \), \( P(0) = \cos^2 30^\circ = 0.75 \). The states with \( \varphi = 0 \) and \( \varphi = 180^\circ \) give the same 75/25 statistics in this basis but differ physically: rotate the basis before measuring and their probabilities separate. Phase is invisible until interference turns it into population.

### Single-Qubit Gate

A **single-qubit gate** is a unitary \( 2\times2 \) operator, physically a controlled pulse such as the Rabi drive of [Chapter 11](../11-two-state-systems-magnetic-resonance/index.md). Every one is a rotation of the Bloch sphere, up to an overall phase. The ones met most often are

\[ X = \begin{pmatrix}0&1\\1&0\end{pmatrix},\quad Z = \begin{pmatrix}1&0\\0&-1\end{pmatrix},\quad H = \frac{1}{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix},\quad T = \begin{pmatrix}1&0\\0&e^{i\pi/4}\end{pmatrix}. \]

\( X \) swaps the basis states, \( Z \) flips the sign of \( |1\rangle \), the **Hadamard gate** \( H \) turns basis states into equal superpositions, and \( T \) adds an eighth of a turn of phase.

**Worked example.** \( H|0\rangle = |+\rangle = (|0\rangle+|1\rangle)/\sqrt2 \). Apply \( Z \) to get \( |-\rangle \), then \( H \) again to get \( |1\rangle \). So \( HZH = X \): a phase flip between two Hadamards is a bit flip. Applying \( H \) twice to \( |0\rangle \) returns \( |0\rangle \) with certainty, something a fair coin tossed twice cannot do. The two paths to \( |1\rangle \) cancel.

#### Diagram: Bloch Sphere Gate Predictor

<iframe src="../../sims/bloch-sphere-gate-predictor/main.html" width="100%" height="548px" scrolling="no"></iframe>

[Run the Bloch Sphere Gate Predictor MicroSim Fullscreen](../../sims/bloch-sphere-gate-predictor/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Bloch Sphere Gate Predictor</summary>
Type: microsim
**sim-id:** bloch-sphere-gate-predictor<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** calculate<br/>
**Learning Objective:** The learner will calculate the probability of measuring 0 after a sequence of single-qubit gates applied to the state 0.

**Prerequisites:** qubit, Bloch sphere, X, Z, H and T gates, measurement probability (all defined above).

**Evidence of Mastery:** For five gate sequences the learner chooses P(0) before the sequence is animated. Mastery is 4 of 5.

**Misconceptions:** (1) A superposition is a hidden definite value. (2) Phase never affects probabilities. (3) Two Hadamards randomize the qubit twice.

**Instructional Rationale:** Committing to a probability before seeing the rotations tests the use of the matrices.

**Content:** A Bloch sphere with the state vector, the two amplitudes and P(0).

| # | Sequence | P(0) | Reason shown |
|---|---|---|---|
| 1 | H | 0.50 | Equal superposition |
| 2 | H, H | 1.00 | The paths to state 1 cancel |
| 3 | H, Z, H | 0.00 | HZH equals X |
| 4 | H, T, H | 0.85 | The phase of 45 degrees gives cos squared of 22.5 degrees |
| 5 | X, H, Z, H | 1.00 | X flips to 1 and HZH flips back |

Choices for every item: 0.00, 0.15, 0.50, 0.85, 1.00.

**Provenance:** Gate matrices from the section "Single-Qubit Gate"; probabilities follow from them.

**Rules:** Gates act left to right in the listed order. Amplitudes are computed exactly from the matrices. In free exploration the learner builds any sequence of up to 10 gates from X, Z, H, T.

**Learner Activity:**

1. The learner reads a sequence and picks P(0).
2. The sim applies the gates one at a time on the sphere.
3. After five items the learner builds sequences freely.

**Feedback:** Five items in order, one attempt. Correct: "Correct" plus reason. Incorrect: "Not quite" plus reason. A score of n of 5 is shown.

**Starting State:** State 0 at the north pole, sequence 1 shown, asking "What is the chance of reading 0?"

**Chapter Anchors:** HZH equals X; two Hadamards return state 0 with certainty.
</details>

### Multi-Qubit Register

For two qubits, label the possible records \( 00,01,10,11 \). A preparation with equal amplitudes on \( 00 \) and \( 11 \) and zero elsewhere gives each qubit a 50% chance of being 1. Two independent fair bits have those same individual probabilities. The difference appears in the joint record, where the first preparation never produces \( 01 \) or \( 10 \).

A **multi-qubit register** is \( n \) qubits treated as one system. Its space is the tensor product of the single-qubit spaces, with basis states labeled by bit strings:

\[ |\psi\rangle = \sum_{x\in\{0,1\}^n} c_x|x\rangle, \qquad \sum_x |c_x|^2 = 1. \]

There are \( 2^n \) amplitudes. A **product state** can be written with only \( 2n \) numbers; a generic state cannot, and that is entanglement.

**Worked example.** For \( n = 50 \) there are \( 1.1\times10^{15} \) amplitudes. At 16 bytes each, storing them takes 18 petabytes. This is why brute-force simulation fails near 50 qubits, and it is also often misread. Measuring the register returns just \( n \) bits, and Holevo's theorem says \( n \) qubits cannot deliver more than \( n \) retrievable classical bits. Brute force is also not the only classical method: states with limited entanglement can be compressed far below \( 2^n \) numbers.

### Two-Qubit Entangling Gate

A **two-qubit entangling gate** can turn a product state into an entangled one. The standard example is controlled-NOT (**CNOT**), which flips the target if the control is 1:

\[ |00\rangle\to|00\rangle,\quad |01\rangle\to|01\rangle,\quad |10\rangle\to|11\rangle,\quad |11\rangle\to|10\rangle. \]

CNOT together with all single-qubit gates is **universal**: any unitary on any number of qubits can be built from them. Physically, the gate requires a controlled interaction between two particular qubits, which makes it slower and more error-prone than single-qubit gates on most hardware.

**Worked example.** Start in \( |00\rangle \), apply \( H \) to the first qubit to get \( (|00\rangle+|10\rangle)/\sqrt2 \), then CNOT:

\[ |\Phi^+\rangle = \frac{|00\rangle+|11\rangle}{\sqrt2}. \]

Each qubit alone reads 0 or 1 at random, but the two always agree. No choice of single-qubit amplitudes multiplies out to this state.

### Quantum Circuit

A **quantum circuit** is the program: initialize qubits, apply a sequence of gates, measure. In diagrams each qubit is a horizontal line and time runs to the right. Its **width** is the number of qubits, its **depth** the number of sequential gate layers, and its **gate count** the total. The result is a random bit string drawn from \( |c_x|^2 \), so circuits are usually run many times.

**Worked example.** To make the three-qubit state \( (|000\rangle+|111\rangle)/\sqrt2 \), apply \( H \) to qubit 1, CNOT from 1 to 2, then CNOT from 2 to 3: width 3, depth 3, three gates. For \( n \) qubits this chain has depth \( n \). With gates between any pair, a branching pattern doubles the entangled set at each layer, so depth falls to about \( \log_2 n + 1 \). Connectivity changes the run time of the same computation.

#### Diagram: Two-Qubit Circuit Predictor

<iframe src="../../sims/two-qubit-circuit-outcome-predictor/main.html" width="100%" height="589px" scrolling="no"></iframe>

[Run the Two-Qubit Circuit Predictor MicroSim Fullscreen](../../sims/two-qubit-circuit-outcome-predictor/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Two-Qubit Circuit Predictor</summary>
Type: microsim
**sim-id:** two-qubit-circuit-outcome-predictor<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** distinguish<br/>
**Learning Objective:** The learner will distinguish entangled from product output states of short two-qubit circuits by their amplitudes and outcome statistics.

**Prerequisites:** qubit, H, X, CNOT, product state, entangled state (all defined above).

**Evidence of Mastery:** For four circuits the learner classifies the output as product or entangled and picks the possible outcomes. Mastery is 3 of 4 fully correct.

**Misconceptions:** (1) CNOT always entangles. (2) Equal outcome probabilities imply entanglement.

**Instructional Rationale:** Sorting near-identical circuits forces attention to what CNOT does to a superposed or definite control.

**Content:** Circuit diagram, four amplitudes and a 100-shot histogram.

| # | Circuit (start 00; qubit 1 listed first) | Type | Possible outcomes |
|---|---|---|---|
| 1 | H on qubit 1, then CNOT 1 to 2 | entangled | 00, 11 |
| 2 | X on qubit 1, then CNOT 1 to 2 | product | 11 |
| 3 | H on qubit 1, H on qubit 2 | product | 00, 01, 10, 11 |
| 4 | H on both, then CNOT 1 to 2 | product | 00, 01, 10, 11 |

**Provenance:** Computed from the gate definitions in the chapter. Shot outcomes are synthetic random samples with seed 23, labeled "synthetic".

**Rules:** A two-qubit state is a product exactly when c00 c11 = c01 c10, tested with tolerance 1e-9. Item 4 is product because CNOT leaves the plus-plus state unchanged.

**Learner Activity:**

1. The learner chooses a type and outcome set for each circuit.
2. The sim shows amplitudes, the product test and the histogram.
3. The learner builds circuits freely and watches the product test.

**Feedback:** Four items, one attempt each. Correct: "Correct." Incorrect: "Compare c00 c11 with c01 c10; CNOT entangles only when the control is in superposition and the target is not an eigenstate of X." A score of n of 4 is shown.

**Starting State:** Circuit 1 shown with output hidden, asking "Is the output entangled?"

**Chapter Anchors:** The H then CNOT circuit gives outcomes 00 and 11 only.
</details>

## Where the Speedups Are

Four gates on four separate qubits might run simultaneously. Four successive gates on one qubit require four time slots. At an illustrative 100 ns per slot, those schedules take 100 ns and 400 ns even though both contain four gates. A claim about speed therefore needs to say which resource was counted and how it grows as the input grows.

### Computational Complexity

**Computational complexity** classifies problems by how the resources needed grow with input size \( n \). **P** holds problems solvable in polynomial time; **NP** those whose proposed solutions can be checked in polynomial time; **BQP** those a quantum computer solves in polynomial time with small error probability. BQP contains P. Factoring lies in NP and BQP but is not known to be NP-complete, and there is no known efficient quantum algorithm for NP-complete problems. [Bennett, Bernstein, Brassard and Vazirani](https://arxiv.org/abs/quant-ph/9701001) showed that with only black-box access, unstructured search cannot be done in fewer than about \( \sqrt N \) queries.

Asymptotic growth also hides constants, and they matter.

**Worked example (illustrative rates).** Search \( N \) items. A classical processor checks one item per nanosecond and you can run a million in parallel. The quantum computer performs one search step per 10 µs. Classical time is \( N/10^{15} \) seconds; quantum time is \( \sqrt N\times10^{-5} \) seconds. They are equal when \( \sqrt N = 10^{10} \), that is \( N = 10^{20} \), where both take \( 10^5 \) s, more than a day. A quadratic speedup pays only for problems larger than this.

**Worked example: factoring a 2048-bit number.** The best general classical method, the number field sieve, has a heuristic cost of about \( \exp\!\big[1.92\,(\ln M)^{1/3}(\ln\ln M)^{2/3}\big] \). With \( \ln M \approx 1420 \) this is roughly \( e^{81} \), or \( 10^{35} \), ignoring lower-order factors. Shor's method with schoolbook arithmetic needs on the order of \( n^3 = 2048^3 \approx 10^{10} \) logical operations. The gap of some 25 orders of magnitude is why this one problem survives large error correction costs.

### Grover Search Algorithm

The **Grover search algorithm** finds a marked item among \( N \) with about \( \tfrac{\pi}{4}\sqrt N \) queries. Each iteration flips the sign of the marked amplitude and then reflects all amplitudes about their mean, rotating the state toward the answer. After \( k \) iterations the success probability is \( \sin^2\big((2k+1)\theta\big) \) with \( \sin\theta = 1/\sqrt N \).

**Example.** For \( N = 4 \), \( \theta = 30^\circ \) and one iteration gives certainty. For \( N = 10^6 \), 785 iterations are needed, and running further *lowers* the success probability.

### Quantum Fourier Transform

The **quantum Fourier transform** (QFT) applies the discrete Fourier transform to the amplitudes of a register using about \( n^2 \) gates, against about \( n\,2^n \) operations for a classical fast Fourier transform of \( 2^n \) numbers. The catch is that the results are amplitudes, which cannot be read out. The QFT is useful when the transformed state is sharply peaked, so a few samples reveal a period. It is not a faster way to transform a data file.

### Shor Factoring Algorithm

The **Shor factoring algorithm** (1994) reduces factoring \( M \) to finding the period \( r \) of \( a^x \bmod M \), and finds that period with the QFT. The cost is polynomial in the number of digits, while the best known classical method is super-polynomial. This threatens RSA cryptography.

**Example.** For \( M = 15 \), \( a = 7 \): the powers cycle 7, 4, 13, 1, so \( r = 4 \). Then \( \gcd(7^2-1, 15) = 3 \) and \( \gcd(7^2+1,15) = 5 \). The classical steps are trivial here; the quantum part is finding \( r \) when \( M \) has hundreds of digits.

### Quantum Simulation

**Quantum simulation** uses a controllable quantum system to compute the behavior of another. Evolving under a Hamiltonian made of local terms can be done with resources polynomial in system size, by applying the terms in many short steps. This was Richard Feynman's motivation in 1981, and it remains the most natural application. Preparing a useful initial state, such as a molecule's ground state, is not guaranteed to be easy.

**Example.** When \( \hat H = \hat A + \hat B \) and the two parts do not commute, one uses the **Trotter** approximation \( e^{-i\hat Ht} \approx \big(e^{-i\hat At/r}e^{-i\hat Bt/r}\big)^r \), in units with \( \hbar = 1 \). Its error is at most about \( t^2\,\|[\hat A,\hat B]\|/2r \). With \( t = 10 \), a commutator norm of 2 and a tolerance of \( 10^{-3} \), this first-order bound asks for \( r = 10^5 \) steps. Better formulas need far fewer, but the gate count still grows with time and precision.

### Quantum Annealing

**Quantum annealing** encodes an optimization problem in the couplings of an interacting spin system and slowly changes the Hamiltonian from a simple one toward the problem one, hoping to end in a low-energy state. D-Wave sells machines of this kind. They are not gate-model universal computers, run at finite temperature with noise, and have no proven general speedup over good classical optimization heuristics.

**Example.** Take three spins with cost \( \hat H = Z_1Z_2 + Z_2Z_3 + Z_1Z_3 \), each pair preferring to disagree. Three spins cannot all disagree, so the minimum is \( -1 \), reached by six of the eight bit strings. Such **frustration**, repeated over thousands of spins, makes low-energy states hard to find.

### Variational Quantum Algorithm

A **variational quantum algorithm** runs a short parameterized circuit, measures an energy or cost, and lets a classical optimizer adjust the parameters. It is the variational method of [Chapter 14](../14-perturbation-variational-wkb/index.md) with a quantum trial state. It was designed for noisy hardware without error correction. Two difficulties are serious: measuring the energy precisely takes very many shots, and [McClean and coauthors](https://arxiv.org/abs/1803.11173) showed that for broad classes of random circuits the gradients become exponentially small with qubit number, a **barren plateau**.

## Getting Data In and Answers Out

Suppose a chemistry calculation needs one energy difference to a specified precision. List the work before the first gate, including preparing the molecular data, and the work after the last gate, including estimating that difference from repeated measurements. A fast middle step helps only in proportion to the time it saves across this whole calculation.

### Data Loading Bottleneck

The **data loading bottleneck** is the cost of encoding classical data into quantum states. Preparing a general state of \( N \) numbers takes of order \( N \) operations, even though it needs only \( \log_2 N \) qubits. Some algorithms assume a **quantum random-access memory** that loads data in superposition; we know of no large working one. If loading \( N \) numbers costs \( N \) steps, any claimed speedup beyond linear in \( N \) for processing them is gone. [Hoefler, Häner and Troyer](https://arxiv.org/abs/2307.00523) argued in 2023 that practical advantage needs small input data together with a better-than-quadratic speedup.

**Example (illustrative rates).** A dataset holds \( 10^9 \) numbers. Loading them at one logical operation each, 10 µs apiece, takes \( 10^4 \) s. A classical processor reading one per nanosecond has scanned them all in 1 s.

### Readout and Sampling Cost

The **readout and sampling cost** is the price of extracting an answer. Each run yields one bit string. Estimating a probability or expectation value to precision \( \epsilon \) by repetition takes about \( 1/\epsilon^2 \) runs, the projection noise of [Chapter 17](../17-quantum-sensing-limits-methods/index.md). For \( \epsilon = 0.001 \) that is about a million runs. Amplitude estimation improves this to about \( 1/\epsilon \), at the price of much deeper circuits. Algorithms whose output is a whole vector of \( N \) values must pay at least in proportion to \( N \) to read it.

**Worked example (illustrative values).** A variational energy calculation measures 1,000 separate groups of operators, each with \( 10^6 \) shots at 100 µs per shot. One energy evaluation takes \( 10^3\times10^6\times10^{-4} = 10^5 \) s, more than a day, and an optimizer needs many evaluations. Smarter grouping reduces the count, but the \( 1/\epsilon^2 \) scaling stays.

!!! mascot-warning "Exponential States Are Not Exponential Answers"
    ![Fermi warning you](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    "It tries all answers at once" is false, because measurement returns one of them at random. For any claimed speedup, ask how interference concentrates probability on the answer, and what loading and readout cost.

## The Error Problem

Imagine an ideal circuit that should return 1 half the time. If a miscalibrated pulse shifts the true output probability to 0.53, taking more shots makes the observed fraction cluster more tightly around 0.53. Repetition reduces sampling uncertainty while leaving this bias in place.

### Gate Fidelity

**Gate fidelity** measures how close an actual gate is to the intended one, averaged over input states. The **error rate** is about \( 1-F \). It is usually estimated by randomized benchmarking, and a value for one isolated pair in a laboratory can be much better than the average across a working processor.

Some dated, developer-reported figures:

| Source | Figure reported | Context |
|---|---|---|
| Harvard group, [April 2023](https://arxiv.org/abs/2304.05420) | 99.5% two-qubit fidelity | Neutral atoms, up to 60 in parallel |
| Quantinuum, [November 2025](https://arxiv.org/abs/2511.05465) | \( 7.9\times10^{-4} \) average two-qubit infidelity | 98 trapped-ion qubits, full processor |
| IonQ, [21 October 2025](https://www.ionq.com/news/ionq-achieves-landmark-result-setting-new-world-record-in-quantum-computing) | Above 99.99% two-qubit fidelity | Research-laboratory prototype |
| PsiQuantum, [April 2024](https://arxiv.org/abs/2404.17570) | 99.22% two-qubit fusion fidelity | Photonic, photon loss not included |

**Worked example.** If errors are independent, a circuit of \( G \) gates runs without any with probability about \( F^G \). At an error of \( 7.9\times10^{-4} \), a 1,000-gate circuit succeeds 45% of the time and a 10,000-gate circuit 0.04% of the time. Useful algorithms of the kind above need billions of gates or more. Better components help, but no plausible physical error rate reaches that alone.

**Randomized benchmarking** measures \( F \) by running ever longer random gate sequences that should return the initial state, and fitting the decay of the success probability. The decay rate is insensitive to errors in preparation and readout. It reports an average, and can understate correlated errors and crosstalk between gates run at the same time.

### Qubit Decoherence Budget

The **qubit decoherence budget** is the number of operations that fit within the coherence time. A gate or idle period of length \( t \) on a qubit with coherence time \( T \) suffers an error of roughly \( t/T \). The budget is consumed by waiting too: while some qubits are measured or moved, others decay.

**Worked example (illustrative values).** A superconducting qubit with \( T = 100 \) µs and a 50 ns gate has an error of \( 5\times10^{-4} \) per gate time, room for about 2,000 sequential gate times. A trapped ion with \( T = 10 \) s and a 100 µs gate has \( 10^{-5} \), room for 100,000. The ion has the larger budget but each operation is 2,000 times slower, so a long computation takes correspondingly longer. Compare platforms on both numbers.

### Quantum Error Correction

A useful check asks a limited question. If two bits are supposed to agree, learning that they disagree flags a fault without telling us whether the intended pair was 00 or 11. Preserving that ambiguity matters when both possibilities are present in a superposition.

**Quantum error correction** spreads one **logical qubit** across many physical qubits so that errors can be detected and undone. Three obstacles seemed to forbid it: states cannot be copied, measurement disturbs them, and errors are continuous. The resolutions are to entangle instead of copy, to measure only **stabilizers** (joint parities that reveal the error but not the encoded amplitudes), and to note that the parity measurement projects a small continuous error into either no error or a full flip.

**Worked example.** Encode \( \alpha|0\rangle+\beta|1\rangle \) as \( \alpha|000\rangle+\beta|111\rangle \). Measure whether qubits 1 and 2 agree, and whether 2 and 3 agree. The answers locate any single bit flip without revealing \( \alpha \) or \( \beta \). The code fails only if two or more flip, with probability \( 3p^2-2p^3 \). For \( p = 0.01 \) that is 0.0003, about 34 times better. This code ignores phase flips; full codes correct both.

!!! mascot-thinking "Learn the Error, Not the Data"
    ![Fermi thinking](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    Error correction works because you can ask a question whose answer says what went wrong while saying nothing about what is stored. That idea is one of the deepest in the subject, and it is real physics, demonstrated in hardware.

### Fault-Tolerance Threshold

The **fault-tolerance threshold** is the physical error rate below which enlarging the code reduces the logical error. Above it, more qubits make things worse. For the **surface code**, a two-dimensional code needing only nearest-neighbor interactions, [Fowler and coauthors](https://arxiv.org/abs/1208.0928) obtained 0.57% per operation in a 2012 simulation.

In August 2024 a Google team reported crossing it experimentally: with 101 physical qubits in a distance-7 surface code, the logical error per cycle was \( 0.143\% \), and it fell by a factor \( \Lambda = 2.14 \) each time the distance rose by two ([Google Quantum AI](https://arxiv.org/abs/2408.13687)). This is important contrary evidence against the view that scaling error correction is impossible. It demonstrates a memory, not a large computation, and the paper also reports rare correlated error bursts.

### Error Correction Overhead

**Error correction overhead** is the extra qubits and time that fault tolerance demands. A surface code of distance \( d \) uses about \( 2d^2-1 \) physical qubits per logical qubit, and its logical error falls roughly as \( (p/p_{th})^{(d+1)/2} \).

**Example.** With a prefactor of 0.1 and \( p/p_{th} = 0.1 \), a target of \( 10^{-12} \) needs \( d = 21 \), or 881 physical qubits. If instead the Google value \( \Lambda = 2.14 \) simply held, extrapolation from \( d = 7 \) gives \( 10^{-12} \) only near \( d = 63 \), about 7,900 qubits. Error rates well below threshold are worth far more than rates just below it. Operations such as the \( T \) gate need further resources, typically **magic state distillation**.

For scale, [Gidney's May 2025 estimate](https://arxiv.org/abs/2505.15917) for factoring a 2048-bit RSA key is under a million noisy qubits running for under a week. It assumes a square grid, a uniform 0.1% gate error, a 1 µs cycle and a 10 µs control reaction time. His 2019 estimate was 20 million qubits for eight hours. Estimates are falling, which is evidence worth tracking; the machines they describe do not yet exist.

#### Diagram: Surface Code Overhead Calculator

<iframe src="../../sims/surface-code-overhead-calculator/main.html" width="100%" height="610px" scrolling="no"></iframe>

[Run the Surface Code Overhead Calculator MicroSim Fullscreen](../../sims/surface-code-overhead-calculator/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Surface Code Overhead Calculator</summary>
Type: microsim
**sim-id:** surface-code-overhead-calculator<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** calculate<br/>
**Learning Objective:** The learner will calculate the code distance and physical qubit count needed to reach a target logical error rate.

**Prerequisites:** physical and logical qubit, threshold, code distance, logical error rate (all defined above).

**Evidence of Mastery:** For three targets the learner enters the smallest odd distance and the qubits per logical qubit. Both must be exact. Mastery is 3 of 3.

**Misconceptions:** (1) Error correction costs a few extra qubits. (2) Being barely below threshold is good enough. (3) Above threshold, adding qubits still helps.

**Instructional Rationale:** Calculating distance for several error rates exposes how steeply overhead depends on p over p_th.

**Content:** A grid of qubits of the chosen distance, the logical error on a log scale against d, and the totals for a chosen number of logical qubits.

| # | p/p_th | Target | Distance | Physical qubits per logical |
|---|---|---|---|---|
| 1 | 0.1 | 1e-6 | 9 | 161 |
| 2 | 0.1 | 1e-12 | 21 | 881 |
| 3 | 0.5 | 1e-12 | 73 | 10657 |

**Provenance:** The scaling law and count are the simplified model in the section "Error Correction Overhead"; the prefactor 0.1 is illustrative and labeled so.

**Rules:** p_L = 0.1 (p/p_th)^((d+1)/2). d: odd, min 3, max 99, step 2, default 3. Meet the target when p_L <= target times (1 + 1e-9). Qubits per logical = 2 d^2 − 1. p/p_th: min 0.05, max 1.50, step 0.05, default 0.10; at p/p_th >= 1 the sim states that no distance helps. Logical qubits: min 1, max 10000, default 1000. Factory qubits for magic states are excluded, and the sim says so.

**Learner Activity:**

1. The learner enters distance and count for each target.
2. The sim plots the curve and marks the first distance that meets the target.
3. The learner raises p/p_th and watches the qubit total for 1000 logical qubits.

**Feedback:** Three targets, two attempts. Correct: "Correct." Incorrect: "Solve 0.1 (p/p_th)^((d+1)/2) at or below the target, then use 2d squared minus 1." The answer is shown after the second miss. A score of n of 3 is shown.

**Starting State:** Target 1 with empty fields, asking "How many physical qubits make one good logical qubit?"

**Chapter Anchors:** p/p_th = 0.1 and target 1e-12 need d = 21 and 881 qubits.
</details>

## Hardware

### Qubit Connectivity

**Qubit connectivity** says which pairs can interact directly. On a fixed grid, distant qubits must be brought together with SWAP gates, each worth three CNOTs. On a square grid of 1,000 qubits, two random qubits are about 21 grid steps apart on average, so one long-range gate can cost dozens of operations, each with its own error. Moving atoms or ions gives flexible connectivity, paid for in transport time. Connectivity also limits which error-correcting codes can be used.

### Superconducting Qubit

A **superconducting qubit** is a circuit built around the Josephson junction of Chapter 17, whose nonlinearity makes the level spacings unequal so that one pair can be addressed by microwaves at a few gigahertz. The common design is the **transmon**. Gates take tens of nanoseconds and chips are made by lithography. Coherence times are far shorter than for atoms, fabricated qubits are not identical, connectivity is usually nearest-neighbor, and every qubit needs wiring into a refrigerator.

### Trapped-Ion Qubit

A **trapped-ion qubit** uses two internal levels of an ion held in an electromagnetic trap, manipulated with lasers or microwaves. Ions are identical, have long coherence and have reported the lowest two-qubit errors in the table above. Gates and ion shuttling are slow, and adding ions to one trap crowds the motional modes, so scaling needs modules or complex shuttling.

### Neutral-Atom Qubit

A **neutral-atom qubit** is held in optical tweezers and entangled by exciting to the Rydberg states of [Chapter 18](../18-quantum-sensors-clocks-products/index.md). A Caltech group trapped [over 6,100 atoms with 12.6 s coherence](https://arxiv.org/abs/2403.12021) (published 2025); that was a storage result, not 6,100 computing qubits. A Harvard-led team reported [error-correction building blocks with up to 448 atoms](https://arxiv.org/abs/2506.20661) in June 2025. Cycle times are slow, and atom loss must be detected and atoms replaced.

### Photonic Qubit

A **photonic qubit** encodes information in a photon, for instance in which of two waveguides it occupies. Photons hardly decohere and travel through fiber at room temperature. But they do not naturally interact, so entangling operations are probabilistic and rely on measurement, photons are easily lost, and efficient single-photon detectors are typically superconducting and cold.

Speed differences compound. A computation of \( 10^{10} \) sequential logical steps at 10 µs each takes \( 10^5 \) s, about a day. On hardware 1,000 times slower it takes over three years. These step times are illustrative, but the arithmetic is why cycle time belongs beside fidelity in every comparison.

### Cryogenic Bottleneck

The **cryogenic bottleneck** is the limit set by how much heat a refrigerator can remove at very low temperature. A 5 GHz qubit has \( hf/k = 0.24 \) K, so it must sit near 0.02 K to stay in its ground state. A dilution refrigerator has little cooling power there, and each control cable conducts heat and carries noise. An ETH Zurich group [reported in 2018](https://arxiv.org/abs/1806.07862) a setup for 50 superconducting qubits at 14 mK, estimated that the same refrigerator could run at least 150 ignoring space, and that improvements could allow up to about a thousand. Larger machines need more refrigerators linked together, much denser wiring, or control electronics moved into the cold, each an active engineering problem.

!!! mascot-tip "Ask for Four Numbers"
    ![Fermi giving a tip](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    For any processor claim, ask for the two-qubit error averaged over the whole device, the cycle time, the connectivity and the number of logical qubits demonstrated. A physical qubit count alone tells you almost nothing.

## Key Takeaways

- Qubits, gates and circuits are ordinary unitary quantum mechanics; measurement returns only \( n \) bits from \( n \) qubits.
- Proven or believed speedups are specific: super-polynomial for factoring and some simulation, quadratic for unstructured search.
- Loading data and reading answers can erase an algorithmic advantage.
- Physical error rates near \( 10^{-3} \) require error correction, at hundreds to thousands of physical qubits per logical qubit.
- Below-threshold operation has been demonstrated for a logical memory; large fault-tolerant computation has not, as of the sources cited here.
- Every platform trades speed, fidelity, connectivity and scalability.

!!! mascot-celebration "Costs Attached"
    ![Fermi celebrating](../../img/mascot/celebration.png){ class="mascot-admonition-img" }
    You can now say where a quantum speedup exists and price it in qubits, time, loading and readout. That is the hard part of judging any claim, and you have done it.

[Next: The Economics of Quantum Computing](../20-economics-of-quantum-computing/index.md)

[See Annotated References](./references.md)
