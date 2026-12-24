---
title: "The Wavefunction and the Schrödinger Equation"
description: "Probability amplitudes, the Born rule, the Schrödinger equation, stationary states and the first operators, with worked examples and MicroSim specifications."
generated_by: claude skill chapter-content-generator
date: "2026-12-23 20:56:44"
version: 1.11
---

# The Wavefunction and the Schrödinger Equation

## Summary

This chapter introduces probability amplitudes, the Schrödinger equation, stationary states, and the first operators. After this chapter, students can normalize a wavefunction, compute expectation values, and explain the uncertainty principle as a property of states.

## Concepts Covered

<details markdown="1">
<summary>24 concepts and their impact scores</summary>

| Concept | Concept Impact Score |
|---------|-----------------------|
| Wavefunction | 37619 |
| Probability Amplitude | 16088 |
| Born Rule | 16087 |
| Wavefunction Normalization | 13379 |
| Superposition Principle | 21530 |
| Relative and Global Phase | 207 |
| Quantum Interference | 30 |
| Schrodinger Equation | 8151 |
| Linearity of Quantum Mechanics | 18 |
| Potential Energy Function | 1185 |
| Probability Current | 53 |
| Conservation of Probability | 1 |
| Time-Independent Equation | 1370 |
| Stationary State | 53 |
| Energy Eigenfunction | 1063 |
| Energy Quantization | 1062 |
| Boundary Conditions | 196 |
| Position Operator | 849 |
| Momentum Operator | 2988 |
| Hamiltonian Operator | 190 |
| Expectation Value | 848 |
| Quantum Uncertainty | 21 |
| Momentum-Space Wavefunction | 10 |
| Heisenberg Uncertainty Principle | 8 |

</details>

## Prerequisites

This chapter builds on concepts from:

- [Chapter 1: Experiments That Broke Classical Physics](../01-classical-physics-breaks/index.md)
- [Chapter 2: Complex Numbers, Probability, and Linear Algebra](../02-complex-numbers-probability-linear-algebra/index.md)
- [Chapter 3: Differential Equations, Fourier Analysis, and Hamiltonian Mechanics](../03-differential-equations-fourier-hamiltonian/index.md)

---

!!! mascot-welcome "Now We Get an Equation"
    ![Fermi waving welcome](../../img/mascot/welcome.png){ class="mascot-admonition-img" }
    Fellow investigators, the experiments have made their case, and now we owe them a theory that can be calculated with. By the end of this chapter you will predict where an electron is likely to be found, how that prediction changes in time, and why a confined electron can only have certain energies. But does the math check out?

[Chapter 1](../01-classical-physics-breaks/index.md) ended with a rule: add complex amplitudes for alternatives that nothing records, then square. That rule was applied to a handful of paths through an apparatus. A particle moving along a line has a continuum of places it could be, so it needs a continuum of amplitudes, and those amplitudes need an equation of motion. This chapter supplies both, using the complex numbers and vector spaces of [Chapter 2](../02-complex-numbers-probability-linear-algebra/index.md) and the differential equations of [Chapter 3](../03-differential-equations-fourier-hamiltonian/index.md).

## Amplitudes and Probabilities

Chapter 3 gave us two ways to write a packet, one as a function of position and one as a set of wave amplitudes. Imagine preparing that packet over and over and recording a single position each time. Our first task is to predict the histogram of these readings. Our second is to predict how the histogram changes if we wait longer before measuring.

### Wavefunction

The **wavefunction** \( \Psi(x,t) \) is a complex-valued function that specifies the state of a particle moving in one dimension. In classical mechanics the state is two real numbers, \( x \) and \( p \). In quantum mechanics it is a whole function: one complex number for every position \( x \) at each time \( t \). When we freeze the time or study a state that does not need it, we write \( \psi(x) \).

A wavefunction is not a material wave spread through space like a water wave. No experiment finds a fraction of an electron at one place and the rest elsewhere. What the function encodes is the statistics of every measurement that could be made on a system prepared in that state. Position statistics come from \( \Psi \) directly, and momentum, energy and everything else come from operations on the same function. Nothing further is needed, and the theory offers nothing further: two particles with the same wavefunction are prepared identically, even though their measurement results will usually differ.

| Question | Classical particle | Quantum particle |
|----------|--------------------|------------------|
| What is the state? | The pair \( (x, p) \) | The function \( \Psi(x,t) \) |
| What evolves it? | Newton's or Hamilton's equations | The Schrödinger equation |
| What does a position measurement give? | The value \( x \) | A random value with a distribution fixed by \( \Psi \) |
| Can identical preparations give different results? | No | Yes |

**Worked example.** Consider the state

\[ \psi(x) = \frac{1}{\sqrt{a}}\, e^{-\lvert x\rvert/a} e^{ik_0 x}, \]

with \( a = 1.0 \) nm and \( k_0 = 5.0 \text{ nm}^{-1} \). Three things can be read off. The modulus \( \lvert\psi\rvert = e^{-\lvert x\rvert/a}/\sqrt a \) is largest at the origin and falls to \( 1/e \) of that value at \( \lvert x\rvert = 1 \) nm, so the particle is likely to be found within a nanometer or so of the origin. The phase \( k_0 x \) winds through \( 2\pi \) every \( 2\pi/k_0 = 1.26 \) nm. That winding has no effect on where the particle is found, yet it is what makes the particle move: we will see that it carries an average momentum \( \hbar k_0 \). The units of \( \psi \) are \( \text{length}^{-1/2} \), which tells us that \( \psi \) itself is not a probability.

The wavefunction must be **single-valued** and continuous, and it must fall off fast enough that the total probability is finite. In three dimensions it becomes \( \Psi(\mathbf r,t) \), and for two particles it is a function \( \Psi(x_1, x_2, t) \) on a two-dimensional space, not two separate waves in ordinary space. That last fact is the source of entanglement, taken up in [Chapter 13](../13-entanglement-bell-decoherence/index.md).

### Probability Amplitude

A **probability amplitude** is a complex number whose squared modulus is a probability, or a probability density. The value \( \Psi(x,t) \) is the amplitude for finding the particle at \( x \). The coefficient of a state in an expansion, such as \( c_1 \) in \( \lvert\psi\rangle = c_1\lvert 1\rangle + c_2\lvert 2\rangle \), is the amplitude for obtaining the result that labels that basis state.

Amplitudes are not probabilities with a decoration attached. Probabilities are non-negative real numbers, so adding two of them can only give something larger. Amplitudes have a **modulus** (size) and a **phase** (angle in the complex plane), so two of them can reinforce, partly cancel or cancel completely. The order of operations is the whole content of the theory:

1. Assign an amplitude to each alternative.
2. Add the amplitudes of alternatives that lead to the same, indistinguishable final outcome.
3. Take the squared modulus of the sum.

**Worked example.** A two-state system (think of the two arms of an interferometer) is prepared with amplitudes \( c_1 = 3/5 \) and \( c_2 = 4/5 \). A measurement that asks "which state?" gives 1 with probability 0.36 and 2 with probability 0.64. Now prepare a second system with \( c_1 = 3/5 \) and \( c_2 = 4i/5 \). It gives exactly the same 36 and 64 percent. Are the two states the same?

To find out, measure in a different basis, \( \lvert \pm\rangle = (\lvert 1\rangle \pm \lvert 2\rangle)/\sqrt 2 \), whose amplitudes are \( c_\pm = (c_1 \pm c_2)/\sqrt 2 \). The results are very different:

| Preparation | \( P(1) \) | \( P(2) \) | \( P(+) \) | \( P(-) \) |
|-------------|------|------|------|------|
| \( c_2 = 4/5 \) | 0.36 | 0.64 | 0.98 | 0.02 |
| \( c_2 = 4i/5 \) | 0.36 | 0.64 | 0.50 | 0.50 |
| Classical mixture, 36% in 1 and 64% in 2 | 0.36 | 0.64 | 0.50 | 0.50 |

The first state almost always answers "+", which neither the second state nor the mixture does. The phase of \( c_2 \) is physical. Notice also the third row: one measurement basis cannot tell the second preparation from a mere coin toss between states 1 and 2, but a further basis \( (\lvert 1\rangle \pm i\lvert 2\rangle)/\sqrt2 \) can. Probabilities in one basis never determine a quantum state.

!!! mascot-thinking "Add First, Square Second"
    ![Fermi thinking](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    Notice where the square sits. Classical probability adds the chances of separate routes, while quantum theory adds something more primitive and only then turns it into a chance. Every strange result in this book lives in the gap between those two orders of operation.

### Born Rule

The **Born rule** says how the wavefunction connects to measurement. Max Born proposed it in 1926: if a particle is in the state \( \Psi(x,t) \), the probability that a position measurement at time \( t \) finds it between \( x \) and \( x + dx \) is

\[ P(x, x+dx) = \lvert\Psi(x,t)\rvert^2\, dx . \]

The quantity \( \rho(x,t) = \lvert\Psi(x,t)\rvert^2 = \Psi^*\Psi \) is the **probability density**. For a finite interval the probability is an integral,

\[ P(a \le x \le b) = \int_a^b \lvert\Psi(x,t)\rvert^2\, dx . \]

Two cautions follow from the word *density*. The probability of finding the particle at one exact point is zero, and \( \rho \) can exceed 1 (in units of inverse length) without anything being wrong. Only integrals of \( \rho \) are probabilities.

The rule is statistical. It does not say where a particular particle will appear. It says what histogram builds up when the same preparation is repeated many times and each copy is measured once. The single-electron buildup of a two-slit pattern in [Chapter 1](../01-classical-physics-breaks/index.md) is the Born rule made visible. It is a postulate: it is tested by experiment, not derived from the other rules used in this book.

**Worked example.** Take the exponential state above, \( \rho(x) = e^{-2\lvert x\rvert/a}/a \). The probability of finding the particle within one decay length of the origin is

\[ P(-a \le x \le a) = 2\int_0^a \frac{e^{-2x/a}}{a}\,dx = 1 - e^{-2} = 0.865 . \]

In 10,000 repetitions, expect about 8,650 results inside the interval. The statistical scatter is roughly \( \sqrt{10000 \times 0.865 \times 0.135} \approx 34 \) counts, so 8,600 would be unremarkable and 8,000 would mean the preparation or the theory is wrong. Note that the factor \( e^{ik_0x} \) dropped out entirely.

**Check by symmetry.** For each of the three states below, predict the probability of finding the particle in the left half of the box \( 0\le x\le L \). Compare \( |\psi(L-x)|^2 \) with \( |\psi(x)|^2 \) before integrating. The states are \( \sqrt{2/L}\sin(\pi x/L) \), \( \sqrt{2/L}\sin(2\pi x/L) \) and \( \sqrt{30/L^5}\,x(L-x) \), and each vanishes outside the interval.

#### Diagram: Born Rule Position Sampler

<iframe src="../../sims/born-rule-position-sampler/main.html" width="100%" height="643px" scrolling="no"></iframe>

[Run the Born Rule Position Sampler MicroSim Fullscreen](../../sims/born-rule-position-sampler/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Born Rule Position Sampler</summary>
Type: microsim
**sim-id:** born-rule-position-sampler<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** calculate<br/>
**Learning Objective:** The learner will calculate the probability of finding a particle in a stated interval from its wavefunction, to within 0.01.

**Prerequisites:** wavefunction, probability density, Born rule, definite integral (defined in the sections above).

**Evidence of Mastery:** For each of three challenges the learner enters a probability before any particles are sampled. An entry is correct when it is within 0.01 of the model value. Mastery is 3 of 3 correct.

**Misconceptions:** (1) The wavefunction itself is the probability. (2) The probability of an interval equals its fraction of the box width. (3) A small sample reproduces the probability exactly.

**Instructional Rationale:** Calculation is shown by committing a number that can be checked; the sampled histogram then connects the integral to repeated measurements.

**Content:**

States, on a box of width L = 1: (A) psi = sqrt(2) sin(pi x); (B) psi = sqrt(2) sin(2 pi x); (C) psi = sqrt(30) x (1 - x). Each plot shows psi and the probability density, labeled.

| # | State | Interval | Model probability | Feedback when wrong |
|---|---|---|---|---|
| 1 | A | 0 to 0.25 | 0.091 | Integrate 2 sin²(pi x): the result is 0.25 - 1/(2 pi) = 0.091. The density is small near the wall, so the answer is well below 0.25. |
| 2 | B | 0 to 0.25 | 0.250 | State B has two equal lobes, and a quarter of the box holds half of one lobe, so the probability is 0.25. |
| 3 | C | 0.25 to 0.75 | 0.793 | Integrate 30 x²(1 - x)² from 0.25 to 0.75, or subtract twice 0.104 from 1. The density is concentrated in the middle. |

**Provenance:** Chapter section "Born Rule"; model probabilities computed from the Rules.

**Rules:** Density = psi². Interval probability = integral of the density over the interval. Positions are sampled independently from the density. Sample size: min 10, max 10000, step 10, default 100, unit particles. The observed fraction is the count in the interval divided by the sample size.

**Learner Activity:**

1. The learner reads the state and interval and enters a probability.
2. The learner checks the answer, then samples particles and watches the histogram build.
3. The learner samples 100 and then 10000 particles and compares the scatter of the observed fraction.
4. After the three challenges, the learner chooses any state and interval freely.

**Feedback:** Fixed order, two attempts per challenge. Correct: "Correct: P = (model value)." Incorrect: the text in the table. After the second wrong entry the model value and its derivation are shown and the challenge counts as missed. A count "Correct: n of 3" is shown.

**Starting State:** Challenge 1 is shown with no particles sampled and the question "What fraction of measurements will land in the shaded interval?"

**Chapter Anchors:** The states are sqrt(2/L) sin(pi x/L), sqrt(2/L) sin(2 pi x/L) and sqrt(30/L^5) x(L - x). The chapter states that state C has probability about 0.104 in the first quarter of the box.
</details>

### Wavefunction Normalization

The particle must be found somewhere. The total probability is therefore 1:

\[ \int_{-\infty}^{\infty} \lvert\Psi(x,t)\rvert^2\, dx = 1 . \]

A wavefunction that satisfies this is **normalized**. A function whose integral of \( \lvert\psi\rvert^2 \) is finite but not equal to 1 is **normalizable**: divide it by the square root of the integral and it describes the same state properly. In the language of [Chapter 2](../02-complex-numbers-probability-linear-algebra/index.md), a normalized state is a unit vector, \( \langle\psi\vert\psi\rangle = 1 \), where

\[ \langle\phi\vert\psi\rangle = \int_{-\infty}^{\infty} \phi^*(x)\,\psi(x)\,dx \]

is the inner product, linear in its second argument. Functions with a finite integral of \( \lvert\psi\rvert^2 \) are called **square-integrable**. A constant or a pure plane wave \( e^{ikx} \) on the whole line is not square-integrable. Such functions remain useful as building blocks, as [Chapter 6](../06-wave-packets-scattering-tunneling/index.md) explains, but no particle can be in exactly that state.

The procedure is short:

1. Write \( \psi(x) = A f(x) \), with \( A \) unknown.
2. Compute \( N = \int \lvert f\rvert^2 dx \).
3. Set \( \lvert A\rvert = 1/\sqrt{N} \). The phase of \( A \) is arbitrary, so choose \( A \) real and positive.

**Worked example.** Normalize \( \psi(x) = A\,x(L-x) \) on \( 0 \le x \le L \), zero elsewhere. Then

\[ \int_0^L x^2 (L-x)^2\, dx = L^5\left(\tfrac13 - \tfrac12 + \tfrac15\right) = \frac{L^5}{30}, \]

so \( A = \sqrt{30/L^5} \). Check the units: \( A x^2 \) has units \( \text{length}^{-5/2}\,\text{length}^{2} = \text{length}^{-1/2} \), as required. The probability of finding the particle in the first quarter of the box is

\[ P = 30\int_0^{1/4} u^2(1-u)^2\,du = 0.104, \]

far below the 0.25 that a uniform distribution would give.

The following normalized functions recur throughout the book. Verify each one as practice; the Gaussian integral \( \int e^{-x^2/2\sigma^2}dx = \sqrt{2\pi}\,\sigma \) is all that the last row needs.

| Name | \( \psi(x) \) | Domain |
|------|-------------|--------|
| Box sine | \( \sqrt{2/L}\,\sin(n\pi x/L) \) | \( 0 \le x \le L \) |
| Box parabola | \( \sqrt{30/L^5}\,x(L-x) \) | \( 0 \le x \le L \) |
| Exponential | \( e^{-\lvert x\rvert/a}/\sqrt{a} \) | all \( x \) |
| Gaussian | \( (2\pi\sigma^2)^{-1/4}\, e^{-x^2/4\sigma^2} \) | all \( x \) |

One question remains. If we normalize at \( t = 0 \), does the state stay normalized? It would be a disaster otherwise, and we will prove below that the Schrödinger equation preserves normalization automatically.

!!! mascot-tip "Check the Units First"
    ![Fermi giving a tip](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    A one-dimensional wavefunction always carries units of one over the square root of length. If your normalization constant for a box of width \( L \) does not produce that, find the error before doing any more integrals.

## Superposition and Phase

### Superposition Principle

The **superposition principle** states that if \( \psi_1 \) and \( \psi_2 \) are possible states of a system, then so is

\[ \psi = c_1\psi_1 + c_2\psi_2 \]

for any complex numbers \( c_1, c_2 \) not both zero, after normalization. The space of states is a vector space. This is a much stronger statement than it looks: there is no classical state "partly moving left and partly moving right" for a single billiard ball, but there is such a state for an electron, and it has observable consequences.

If \( \psi_1 \) and \( \psi_2 \) are orthonormal, \( \langle\psi_i\vert\psi_j\rangle = \delta_{ij} \), then

\[ \langle\psi\vert\psi\rangle = \lvert c_1\rvert^2 + \lvert c_2\rvert^2, \]

so normalization requires the squared coefficients to sum to 1. The probability density of the superposition is

\[ \lvert\psi\rvert^2 = \lvert c_1\rvert^2\lvert\psi_1\rvert^2 + \lvert c_2\rvert^2\lvert\psi_2\rvert^2 + 2\,\mathrm{Re}\left(c_1^* c_2\,\psi_1^*\psi_2\right). \]

The first two terms are what you would get from a coin toss between the two states. The third, the **interference term**, is what distinguishes a superposition from such a statistical mixture.

**Worked example.** Take the two lowest box sines, \( \phi_n(x) = \sqrt{2/L}\sin(n\pi x/L) \), and form \( \psi = (\phi_1 + \phi_2)/\sqrt 2 \). The functions are orthonormal, so \( \psi \) is normalized. The probability of finding the particle in the left half is

\[ P_{\text{left}} = \tfrac12\int_0^{L/2}\phi_1^2\,dx + \tfrac12\int_0^{L/2}\phi_2^2\,dx + \int_0^{L/2}\phi_1\phi_2\,dx = \tfrac14 + \tfrac14 + \frac{4}{3\pi} = 0.924 . \]

Each function alone gives exactly one half. A 50-50 mixture of them gives one half. The superposition puts the particle on the left 92% of the time, because the two functions add on the left and nearly cancel on the right. Replace the plus sign with a minus sign and the particle moves to the right with the same probability.

| State | \( P_{\text{left}} \) |
|-------|------|
| \( \phi_1 \) alone, or \( \phi_2 \) alone | 0.500 |
| 50-50 mixture of the two | 0.500 |
| \( (\phi_1 + \phi_2)/\sqrt2 \) | 0.924 |
| \( (\phi_1 - \phi_2)/\sqrt2 \) | 0.076 |

!!! mascot-warning "Not Both, and Not Unknown"
    ![Fermi warning](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    Do not read a superposition as "the particle is really in one state and we do not know which": that is a mixture, and it has no interference term. The opposite slogan, "it is in both at once", misleads too, so say what the theory says: one state, with amplitudes on two basis states.

### Relative and Global Phase

Multiply a whole state by \( e^{i\alpha} \), with \( \alpha \) real. Every amplitude in every basis picks up the same factor, and every probability is a squared modulus, so nothing observable changes. Such a factor is a **global phase**, and \( \psi \) and \( e^{i\alpha}\psi \) are the same physical state.

A phase applied to only one term of a superposition is a **relative phase**, and it is observable. In

\[ \psi_\theta = \frac{\phi_1 + e^{i\theta}\phi_2}{\sqrt 2} \]

the interference term is proportional to \( \mathrm{Re}\,e^{i\theta} = \cos\theta \).

**Worked example.** For the box sines, repeating the integral above gives

\[ P_{\text{left}}(\theta) = \frac12 + \frac{4}{3\pi}\cos\theta . \]

This runs from 0.924 at \( \theta = 0 \), through 0.500 at \( \theta = \pi/2 \), down to 0.076 at \( \theta = \pi \). By contrast, \( i\psi_0 = (i\phi_1 + i\phi_2)/\sqrt2 \) has \( P_{\text{left}} = 0.924 \), identical to \( \psi_0 \), because both terms were rotated together.

**Try a sign change.** Multiply both terms by \( -1 \), then try multiplying only the second term by \( -1 \). The first change leaves the density alone. The second adds \( \pi \) to the relative phase and swaps the probabilities of the two halves.

#### Diagram: Relative and Global Phase Explorer

<iframe src="../../sims/relative-global-phase-explorer/main.html" width="100%" height="536px" scrolling="no"></iframe>

[Run the Relative and Global Phase Explorer MicroSim Fullscreen](../../sims/relative-global-phase-explorer/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Relative and Global Phase Explorer</summary>
Type: microsim
**sim-id:** relative-global-phase-explorer<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** distinguish<br/>
**Learning Objective:** The learner will distinguish phase changes that alter position probabilities from phase changes that do not, for a two-term superposition.

**Template:** https://github.com/dmccreary/intro-to-physics-course/tree/main/docs/sims/wave-interference<br/>

**Prerequisites:** complex phase, superposition, probability density, global phase, relative phase (defined above).

**Evidence of Mastery:** For each of six transformed states the learner commits "density changes" or "density unchanged" before the new density is drawn. Mastery is 5 of 6 correct on the first attempt.

**Misconceptions:** (1) Any phase factor changes the probabilities. (2) No phase factor changes the probabilities, because its modulus is 1.

**Instructional Rationale:** Sorting transformations by their effect requires separating the phase shared by all terms from the difference between terms.

**Content:** The reference state is (phi1 + phi2)/sqrt(2) with phi_n = sqrt(2) sin(n pi x) on 0 to 1. Its density and left-half probability 0.924 are always shown.

| # | New state | Correct answer | Left-half probability | Reason shown as feedback |
|---|---|---|---|---|
| 1 | -(phi1 + phi2)/sqrt(2) | unchanged | 0.924 | An overall minus sign is a global phase of pi |
| 2 | (phi1 - phi2)/sqrt(2) | changes | 0.076 | Only the second term flipped: relative phase pi |
| 3 | i (phi1 + phi2)/sqrt(2) | unchanged | 0.924 | Both terms carry the same factor i |
| 4 | (phi1 + i phi2)/sqrt(2) | changes | 0.500 | Relative phase pi/2 removes the net interference in each half |
| 5 | (i phi1 - i phi2)/sqrt(2) | changes | 0.076 | The global factor i hides a relative phase of pi |
| 6 | (-phi1 + phi2)/sqrt(2) | changes | 0.076 | This is -1 times state 2 |

**Provenance:** Chapter section "Relative and Global Phase".

**Rules:** Left-half probability = 1/2 + (4/(3 pi)) cos(theta), where theta is the phase of the second coefficient minus the phase of the first. After the six items, theta and the global phase alpha can each be varied from 0 to 360 degrees in steps of 15, default 0.

**Learner Activity:**

1. The learner reads a new state and predicts whether the density changes.
2. The new density is drawn over the reference and the left-half probability is shown.
3. In exploration, the learner varies alpha and theta and notices that only theta moves probability.

**Feedback:** Six items in the order listed, one attempt each. Correct or incorrect is stated, followed by the reason in the table. A score out of 6 is shown.

**Starting State:** The reference density and item 1, with the question "Will the probability density change?"

**Chapter Anchors:** Left-half probability is 1/2 + (4/(3 pi)) cos(theta): 0.924, 0.500 and 0.076 at theta = 0, pi/2 and pi.
</details>

### Quantum Interference

**Quantum interference** is the appearance of cross terms in a probability when amplitudes are added before squaring. The mathematics is that of classical waves, with one change in meaning: what oscillates in space is a probability, and the pattern is assembled from individual detections.

Write two amplitudes in polar form, \( a_1 = r_1 e^{i\delta_1} \) and \( a_2 = r_2 e^{i\delta_2} \). Then

\[ \lvert a_1 + a_2\rvert^2 = r_1^2 + r_2^2 + 2 r_1 r_2 \cos(\delta_1 - \delta_2). \]

The result lies between \( (r_1 - r_2)^2 \) and \( (r_1 + r_2)^2 \). Complete cancellation requires equal moduli and a phase difference of \( \pi \).

**Worked example.** Superpose right-moving and left-moving waves of equal weight, \( \psi \propto (e^{ikx} + e^{-ikx})/\sqrt2 \). The density is

\[ \rho \propto \tfrac12\left\lvert e^{ikx} + e^{-ikx}\right\rvert^2 = 2\cos^2 kx . \]

A mixture of the two directions would give a flat density of 1. The superposition has fringes spaced \( \pi/k = \lambda/2 \) apart, with exact zeros between them. For an electron with 1 eV of kinetic energy, \( \lambda = 1.23 \) nm, so the fringes are 0.61 nm apart. Fringes of exactly this kind, produced by electrons reflecting off steps and impurities on metal surfaces, are imaged with scanning tunneling microscopes.

Interference is also the working principle of the measuring instruments that are quantum mechanics' clearest commercial and scientific successes. Atomic clocks and atom interferometers convert a tiny relative phase into a change in the number of atoms detected in one state, as [Chapter 17](../17-quantum-sensing-limits-methods/index.md) describes.

## The Schrödinger Equation

### Schrodinger Equation

We now need the rule that takes \( \Psi(x,0) \) to \( \Psi(x,t) \). It cannot be derived from classical physics, but it can be motivated. Matter waves obey the de Broglie and Planck relations \( p = \hbar k \) and \( E = \hbar\omega \). A free particle of definite momentum should then be a plane wave \( \Psi = A e^{i(kx - \omega t)} \). Differentiation pulls out the physical quantities:

\[ i\hbar\frac{\partial\Psi}{\partial t} = \hbar\omega\,\Psi = E\Psi, \qquad -\hbar^2\frac{\partial^2\Psi}{\partial x^2} = \hbar^2k^2\,\Psi = p^2\Psi . \]

A nonrelativistic free particle has \( E = p^2/2m \), so the plane wave satisfies \( i\hbar\,\partial_t\Psi = -(\hbar^2/2m)\,\partial_x^2\Psi \). Erwin Schrödinger's proposal of 1926 was that for a particle in a potential \( V(x,t) \), the energy \( p^2/2m + V \) enters the same way:

\[ i\hbar\,\frac{\partial\Psi}{\partial t} = -\frac{\hbar^2}{2m}\frac{\partial^2\Psi}{\partial x^2} + V(x,t)\,\Psi . \]

This is the **time-dependent Schrödinger equation**. It is the basic law of nonrelativistic quantum mechanics, justified by the agreement of its predictions with experiment. Three features deserve attention:

- It is **first order in time**, so \( \Psi(x,0) \) alone fixes the future. No separate initial velocity is needed.
- The factor \( i \) makes the wavefunction necessarily complex. It turns what would be a diffusion equation, in which lumps decay, into one with wavelike motion that preserves total probability.
- It is **deterministic**. Randomness enters only through the Born rule, when a measurement is made.

**Worked example.** Confirm the dispersion relation and put in numbers. Substituting the plane wave into the free equation gives \( \hbar\omega A e^{i(kx-\omega t)} = (\hbar^2k^2/2m) A e^{i(kx-\omega t)} \), so

\[ \omega = \frac{\hbar k^2}{2m}. \]

For an electron with \( E = 1.00 \) eV: \( \omega = E/\hbar = 1.52\times 10^{15} \) rad/s, \( k = \sqrt{2mE}/\hbar = 5.12 \times 10^9 \text{ m}^{-1} \), and \( \lambda = 2\pi/k = 1.23 \) nm. Notice that a real wave such as \( \cos(kx - \omega t) \) does *not* satisfy the equation: one time derivative turns the cosine into a sine, two space derivatives return a cosine, and they cannot match at all \( x \) and \( t \).

| Trial function (with \( \omega = \hbar k^2/2m \)) | Solves the free equation? |
|-------|------|
| \( e^{i(kx-\omega t)} \), moving right | Yes |
| \( e^{i(-kx-\omega t)} \), moving left | Yes |
| \( e^{i(kx+\omega t)} \) | No, the time dependence has the wrong sign |
| \( \cos(kx-\omega t) \) | No |

!!! mascot-encourage "A Postulate Can Feel Like a Trick"
    ![Fermi encouraging you](../../img/mascot/encouraging.png){ class="mascot-admonition-img" }
    If "motivated, not derived" leaves you uneasy, that is a reasonable reaction, and Newton's second law deserves the same one. Judge the equation the way you judged \( F = ma \): solve it and compare with measurements, which is what the rest of this book does.

### Linearity of Quantum Mechanics

The Schrödinger equation is **linear**: \( \Psi \) and its derivatives appear only to the first power and never multiply one another. Therefore, if \( \Psi_1 \) and \( \Psi_2 \) are solutions, so is \( c_1\Psi_1 + c_2\Psi_2 \). **Linearity of quantum mechanics** is what makes the superposition principle consistent with time evolution. A superposition now remains, later, the same superposition of the evolved pieces.

This gives a powerful strategy, used in almost every problem that follows: expand the initial state in solutions whose evolution is simple, evolve each one, and add them again.

**Worked example.** Let \( \mathcal{S}[\Psi] = i\hbar\,\partial_t\Psi + (\hbar^2/2m)\partial_x^2\Psi - V\Psi \), so that solutions satisfy \( \mathcal{S}[\Psi] = 0 \). Derivatives and multiplication by \( V \) distribute over sums, hence \( \mathcal{S}[c_1\Psi_1 + c_2\Psi_2] = c_1\mathcal{S}[\Psi_1] + c_2\mathcal{S}[\Psi_2] = 0 \). Now add a hypothetical term \( g\lvert\Psi\rvert^2\Psi \). Doubling a solution multiplies the linear terms by 2 but this term by 8, so \( 2\Psi \) is no longer a solution and superposition fails.

Equations of that nonlinear form do appear, for example as approximate descriptions of Bose-Einstein condensates, where one function stands for the average behavior of many interacting atoms. They do not replace the linear equation for the full many-atom state. Linearity has a famous consequence too: an unknown quantum state cannot be copied, the **no-cloning theorem** of [Chapter 13](../13-entanglement-bell-decoherence/index.md).

### Potential Energy Function

The **potential energy function** \( V(x) \) is the energy the particle has by virtue of its position. It is where all the information about the physical situation enters the Schrödinger equation: a molecule, a transistor channel and a trapped ion differ, at this level, in their potentials and masses. It is an ordinary real function, related to the classical force by \( F = -dV/dx \).

Real potentials are often replaced by idealized ones that keep the essential feature and permit exact solution. Adding a constant \( V_0 \) to \( V \) changes every energy by \( V_0 \) and multiplies \( \Psi \) by the global phase \( e^{-iV_0t/\hbar} \), so only differences in potential energy matter.

| Model | \( V(x) \) | Physical situation | Where solved |
|-------|---------|--------------------|--------------|
| Free | 0 | Electron in field-free vacuum | Chapter 6 |
| Infinite well | 0 inside \( (0, L) \), infinite outside | Strongly confined electron | Chapter 5 |
| Harmonic | \( \tfrac12 m\omega^2 x^2 \) | Vibrating bond, atom in a trap | Chapter 5 |
| Step or barrier | Piecewise constant | Junctions, thin oxide layers | Chapter 6 |
| Coulomb (radial) | \( -e^2/4\pi\epsilon_0 r \) | Hydrogen atom | Chapter 9 |

**Worked example.** How deep is the potential energy of an electron one Bohr radius, \( a_0 = 0.0529 \) nm, from a proton? With \( e^2/4\pi\epsilon_0 = 1.440 \) eV·nm,

\[ V = -\frac{1.440 \text{ eV·nm}}{0.0529 \text{ nm}} = -27.2 \text{ eV}. \]

This sets the energy scale of chemistry: a few to a few tens of electron volts, compared with about 0.026 eV of thermal energy at room temperature.

Why do sharp-edged models work at all? A wavefunction cannot resolve features much finer than its own wavelength. If a real potential changes over a distance far smaller than \( \lambda \), a vertical step is an excellent approximation. If it changes slowly compared with \( \lambda \), the particle behaves nearly classically, the regime treated by the WKB method in [Chapter 14](../14-perturbation-variational-wkb/index.md).

#### Diagram: Choosing a Model Potential

<iframe src="../../sims/model-potential-gallery/main.html" width="100%" height="525px" scrolling="no"></iframe>

[Run the Choosing a Model Potential MicroSim Fullscreen](../../sims/model-potential-gallery/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Choosing a Model Potential</summary>
Type: infographic
**sim-id:** model-potential-gallery<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Understand<br/>
**Bloom Verb:** classify<br/>
**Learning Objective:** The learner will classify physical situations by the model potential that captures their essential behavior.

**Prerequisites:** potential energy function and the five models in the chapter table above.

**Evidence of Mastery:** The learner assigns each of eight situations to one of five potentials. An assignment is correct when it matches the table in Content. Mastery is 7 of 8 on the first attempt.

**Misconceptions:** (1) A potential must be an exact copy of nature to be useful. (2) The potential is a physical wall that the particle touches.

**Instructional Rationale:** Classification forces the learner to identify which feature of a situation (confinement, restoring force, abrupt change, central attraction) determines the model.

**Content:** Five bins: Free, Infinite well, Harmonic, Step or barrier, Coulomb. Each bin shows a sketch of V(x) and reveals its formula when selected.

| # | Situation | Correct bin | Why |
|---|---|---|---|
| 1 | Electron in an evacuated field-free tube, far from any surface | Free | No force acts |
| 2 | Two atoms in a molecule vibrating by a small amount about their bond length | Harmonic | Any smooth minimum is nearly parabolic |
| 3 | Electron bound to a single proton | Coulomb | Central electrostatic attraction |
| 4 | Electron meeting a thin insulating oxide between two metals | Step or barrier | A region of higher potential energy of finite width |
| 5 | Ion held near the center of an electromagnetic trap | Harmonic | The restoring force grows linearly with displacement |
| 6 | Lowest states of an electron held in a tiny region by very high walls | Infinite well | Strong confinement with negligible leakage |
| 7 | Electron crossing the boundary between two materials where its potential energy jumps once | Step or barrier | One abrupt change in V |
| 8 | Electron bound to a helium ion with one electron | Coulomb | Same form with twice the nuclear charge |

**Provenance:** Chapter section "Potential Energy Function"; idealized textbook situations.

**Rules:** Each situation has exactly one correct bin. Items are presented in shuffled order.

**Learner Activity:**

1. The learner inspects the five sketches.
2. The learner places each situation in a bin and reads the feedback.

**Feedback:** One scored attempt per item, followed by the reason in the table; a wrong item may be moved afterwards without changing the score. The score out of 8 is shown at the end.

**Starting State:** Five sketched potentials and the first situation, with the question "Which model keeps what matters?"

**Chapter Anchors:** The five models are those in the chapter table.
</details>

## Probability Flow

Focus on an interval \( a<x<b \). If probability enters through the left edge at 0.08 per second and leaves through the right edge at 0.03 per second, the probability inside rises at 0.05 per second. With rightward flow counted as positive, the balance is \( dP(a<x<b)/dt=j(a,t)-j(b,t) \).

### Probability Current

If the probability in one region falls, it must rise elsewhere. To track the flow, differentiate the density, \( \partial_t\rho = \Psi^*\partial_t\Psi + \Psi\,\partial_t\Psi^* \), and substitute the Schrödinger equation and its complex conjugate. For real \( V \) the potential terms cancel, leaving the **continuity equation**

\[ \frac{\partial\rho}{\partial t} + \frac{\partial j}{\partial x} = 0, \qquad j(x,t) = \frac{\hbar}{m}\,\mathrm{Im}\left(\Psi^*\frac{\partial\Psi}{\partial x}\right). \]

The function \( j \) is the **probability current**: the net probability per unit time crossing the point \( x \) toward positive \( x \). A real wavefunction has \( j = 0 \). Flow requires a phase that varies with position, and for \( \Psi = \sqrt\rho\, e^{iS(x,t)} \) the current is \( j = \rho\,(\hbar/m)\,\partial_x S \), a density times a velocity.

**Worked example 1.** For \( \Psi = Ae^{i(kx-\omega t)} + Be^{-i(kx + \omega t)} \) the cross terms cancel and

\[ j = \frac{\hbar k}{m}\left(\lvert A\rvert^2 - \lvert B\rvert^2\right), \]

the incoming flow minus the returning flow. If \( B = A/2 \), the net current is 75% of the incident current. This is the bookkeeping of reflection and transmission in [Chapter 6](../06-wave-packets-scattering-tunneling/index.md).

**Worked example 2.** The box superposition \( (\phi_1 + \phi_2)/\sqrt2 \) starts mostly on the left. As shown in the next section, each term rotates at its own rate, and the current through the midpoint is

\[ j\!\left(\tfrac{L}{2}, t\right) = \frac{2\pi\hbar}{mL^2}\sin\!\left(\frac{(E_2 - E_1)t}{\hbar}\right). \]

It is positive during the first half period, when probability sloshes to the right, and negative during the second half, when it returns.

### Conservation of Probability

**Conservation of probability** is the statement that the total probability stays equal to 1 for all time. It follows by integrating the continuity equation over the whole line:

\[ \frac{d}{dt}\int_{-\infty}^{\infty}\rho\,dx = -\bigl[\,j\,\bigr]_{-\infty}^{\infty} = 0, \]

because a normalizable wavefunction and its current vanish far away. A state normalized once therefore stays normalized. The argument used a real potential. A complex \( V \) would break conservation, and physicists use that deliberately to model particles that are absorbed or removed from the system being described.

## Energies and Stationary States

### Time-Independent Equation

When \( V \) does not depend on time, try a product solution \( \Psi(x,t) = \psi(x)\,f(t) \). Substituting and dividing by \( \psi f \) gives

\[ i\hbar\frac{f'(t)}{f(t)} = -\frac{\hbar^2}{2m}\frac{\psi''(x)}{\psi(x)} + V(x). \]

The left side depends only on \( t \) and the right only on \( x \), so both equal a constant, which has units of energy and is called \( E \). This **separation of variables** splits one partial differential equation into two ordinary ones. The first gives \( f(t) = e^{-iEt/\hbar} \). The second is the **time-independent Schrödinger equation**:

\[ -\frac{\hbar^2}{2m}\frac{d^2\psi}{dx^2} + V(x)\,\psi = E\,\psi . \]

Rearranged, it reads \( \psi'' = (2m/\hbar^2)(V - E)\,\psi \), which tells you the shape of the solution before you solve anything:

| Region | Curvature | Behavior of \( \psi \) |
|--------|-----------|---------------------|
| \( E > V \) | Bends toward the axis | Oscillates, faster when \( E - V \) is larger |
| \( E < V \) | Bends away from the axis | Grows or decays roughly exponentially |
| \( E = V \) | Zero | Linear over an interval of equality. An inflection requires a change in curvature sign. |

**Worked example.** Usually one is given \( V \) and seeks \( \psi \). Running the equation backwards is instructive. Suppose \( \psi = A e^{-x^2/2a^2} \). Then \( \psi'' = (x^2/a^4 - 1/a^2)\psi \), and solving the equation for the potential gives

\[ V(x) = E + \frac{\hbar^2}{2m}\left(\frac{x^2}{a^4} - \frac{1}{a^2}\right). \]

Choosing \( V(0) = 0 \) fixes \( E = \hbar^2/2ma^2 \) and leaves \( V = \hbar^2x^2/2ma^4 \). This is a parabola, \( \tfrac12 m\omega^2x^2 \) with \( \omega = \hbar/ma^2 \), and \( E = \hbar\omega/2 \). We have found the ground state of the harmonic oscillator. For an electron with \( a = 0.10 \) nm, \( E = 3.81 \) eV.

The time-independent equation does not describe all states. It describes a special set from which all others can be built.

### Stationary State

A separated solution

\[ \Psi_E(x,t) = \psi_E(x)\,e^{-iEt/\hbar} \]

is a **stationary state**. Its wavefunction is not constant: the phase rotates with angular frequency \( E/\hbar \). But that factor is a global phase at each instant, so \( \rho = \lvert\psi_E\rvert^2 \), the current and every expectation value of a time-independent quantity are constant. An atom in an exact stationary state has nothing oscillating that could radiate.

Time dependence appears when stationary states of different energy are superposed. For

\[ \Psi = c_1\psi_1 e^{-iE_1t/\hbar} + c_2\psi_2 e^{-iE_2t/\hbar} \]

the relative phase is \( (E_2 - E_1)t/\hbar \), and the density oscillates with period

\[ T = \frac{h}{\lvert E_2 - E_1\rvert}. \]

Only energy differences appear, consistent with the freedom to shift the zero of potential energy.

**Worked example.** For an electron in a box of width 1.00 nm, the two lowest energies (derived below) are \( E_1 = 0.376 \) eV and \( E_2 = 4E_1 = 1.504 \) eV. The superposition \( (\phi_1 + \phi_2)/\sqrt2 \) therefore has \( P_{\text{left}}(t) = \tfrac12 + (4/3\pi)\cos(2\pi t/T) \) with \( T = h/(E_2 - E_1) = 3.67 \) fs. The probability moves from the left side to the right and back about \( 2.7\times10^{14} \) times each second.

#### Diagram: Superposition Sloshing and Probability Current

<iframe src="../../sims/superposition-sloshing-current/main.html" width="100%" height="653px" scrolling="no"></iframe>

[Run the Superposition Sloshing and Probability Current MicroSim Fullscreen](../../sims/superposition-sloshing-current/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Superposition Sloshing and Probability Current</summary>
Type: microsim
**sim-id:** superposition-sloshing-current<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Understand<br/>
**Bloom Verb:** explain<br/>
**Learning Objective:** The learner will explain how the relative phase of two stationary states produces oscillating probability density and current.

**Prerequisites:** stationary state, superposition, probability density, probability current (defined above).

**Evidence of Mastery:** The learner answers four prediction questions before running the motion; each answer is correct when it matches Content. Mastery is 3 of 4.

**Misconceptions:** (1) A superposition of two stationary states is stationary. (2) The oscillation frequency is set by the energy of one state. (3) Probability jumps across the box without flowing through the middle.

**Instructional Rationale:** Predicting and then observing density, current and the two rotating phases together requires a causal account linking them.

**Content:** Electron, box width L = 1.00 nm, E1 = 0.376 eV, E2 = 1.504 eV. The display shows the density, the current at the midpoint with its direction, the two complex phase factors as rotating arrows, and the left-half probability.

| # | Question | Choices | Correct | Reason |
|---|---|---|---|---|
| 1 | State 1 alone: does the density change in time? | yes, no | no | Its only time dependence is a global phase |
| 2 | Equal superposition at one quarter period: which way is the current at the midpoint? | left, zero, right | right | Probability is moving from the left half to the right half |
| 3 | What sets the period? | E1, E2, E2 - E1 | E2 - E1 | Only the relative phase affects the density |
| 4 | If the box width doubles, what happens to the period? | halves, doubles, quadruples | quadruples | All energies scale as 1/L², so the difference is 4 times smaller |

**Provenance:** Chapter sections "Probability Current" and "Stationary State".

**Rules:** E_n = n² × 0.376 eV × (1.00 nm / L)². T = h/(E2 - E1) = 3.67 fs at L = 1.00 nm. P_left(t) = 1/2 + (4/(3 pi)) cos(2 pi t/T). j(L/2, t) = (2 pi hbar/(m L²)) sin(2 pi t/T). Time: 0 to 2 periods, step 0.01 period, default 0. Mixing weight of state 1: 0 to 1, step 0.05, default 0.5, with amplitudes sqrt(w) and sqrt(1 - w). Box width: 0.50 to 2.00 nm, step 0.25, default 1.00.

**Learner Activity:**

1. The learner answers question 1 and then advances time with state 1 alone.
2. The learner answers question 2, then sets equal weights and advances to a quarter period.
3. The learner answers questions 3 and 4 and tests them by changing the box width.

**Feedback:** Four questions in order, one attempt each, with the reason shown after each answer and a score out of 4.

**Starting State:** Weight 1 (state 1 only), time 0, question 1.

**Chapter Anchors:** E1 = 0.376 eV, E2 = 1.504 eV, T = 3.67 fs; left-half probability starts at 0.924.
</details>

### Energy Eigenfunction

The time-independent equation can be written \( \hat H\psi = E\psi \), where \( \hat H \) stands for the operation "apply \( -(\hbar^2/2m)\,d^2/dx^2 \), then add \( V \) times the function". This has the form of the matrix eigenvalue problem from [Chapter 2](../02-complex-numbers-probability-linear-algebra/index.md). A normalizable solution \( \psi_n \) is an **energy eigenfunction** (also called an energy eigenstate), and \( E_n \) is its **eigenvalue**. A system in the state \( \psi_n \) has a definite energy: every energy measurement returns \( E_n \).

Eigenfunctions belonging to different eigenvalues are orthogonal, and for the potentials in this book the full set is **complete**: any state can be expanded as

\[ \psi(x) = \sum_n c_n\,\psi_n(x), \qquad c_n = \langle\psi_n\vert\psi\rangle . \]

(Potentials with unbound states need an integral over a continuum in addition to the sum.) The coefficient \( c_n \) is the amplitude for an energy measurement to give \( E_n \), and the full solution of the time-dependent equation is immediate:

\[ \Psi(x,t) = \sum_n c_n\,\psi_n(x)\,e^{-iE_nt/\hbar}. \]

This is Fourier analysis with the basis chosen to suit the potential. For the box, it is exactly the Fourier sine series of [Chapter 3](../03-differential-equations-fourier-hamiltonian/index.md).

**Worked example.** Expand the parabolic state \( \psi = \sqrt{30/L^5}\,x(L-x) \) in box sines. Two integrations by parts give

\[ c_n = \int_0^L \phi_n\,\psi\,dx = \begin{cases} \dfrac{8\sqrt{15}}{n^3\pi^3}, & n \text{ odd} \\[1ex] 0, & n \text{ even.} \end{cases} \]

The even coefficients vanish because the parabola is symmetric about the middle of the box and the even sines are antisymmetric. The energy probabilities are:

| \( n \) | 1 | 3 | 5 | all others |
|------|---|---|---|------------|
| \( \lvert c_n\rvert^2 \) | 0.998555 | 0.001370 | 0.000064 | 0.000011 |

The parabola is 99.86% ground state. Two curves that look alike on a graph have nearly the same statistics, but not identical ones, and later we will see that their energy uncertainties differ sharply.

### Energy Quantization

**Energy quantization** is the restriction of a bound system's energy to a discrete set of values. Nothing in the differential equation forbids any particular \( E \): it has solutions for every value. The restriction comes from demanding that the solution be an acceptable state.

**Worked example.** For a particle in a box of width \( L \) with impenetrable walls, \( V = 0 \) inside and the wavefunction vanishes at both walls. Inside, the equation is \( \psi'' = -k^2\psi \) with \( k = \sqrt{2mE}/\hbar \), solved by \( \psi = A\sin kx + B\cos kx \). The condition \( \psi(0) = 0 \) forces \( B = 0 \). The condition \( \psi(L) = 0 \) then requires \( \sin kL = 0 \), so \( k = n\pi/L \) and

\[ E_n = \frac{n^2\pi^2\hbar^2}{2mL^2}, \qquad n = 1, 2, 3, \ldots \]

The value \( n = 0 \) gives \( \psi = 0 \), no particle at all, and negative \( n \) repeats the same states. For an electron with \( L = 1.00 \) nm, \( E_1 = 0.376 \) eV, and a transition from \( n = 2 \) to \( n = 1 \) emits a photon of energy \( 3E_1 = 1.13 \) eV, wavelength 1.10 µm.

The \( 1/L^2 \) dependence has practical weight. Shrinking a structure that confines electrons raises its energy levels, so the color of light it absorbs and emits can be chosen by choosing its size. Semiconductor quantum dots and the quantum wells inside laser diodes are engineered this way, though real devices need finite walls and the electron's effective mass in the material.

Try a wave number halfway between the first two allowed values, \( k=3\pi/(2L) \). The trial function \( \sin(kx) \) vanishes at the left wall but reaches \( -1 \) at the right wall. No nonzero scale factor can fix that boundary value.

#### Diagram: Boundary Conditions Select the Energy

<iframe src="../../sims/box-energy-boundary-hunter/main.html" width="100%" height="598px" scrolling="no"></iframe>

[Run the Boundary Conditions Select the Energy MicroSim Fullscreen](../../sims/box-energy-boundary-hunter/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Boundary Conditions Select the Energy</summary>
Type: microsim
**sim-id:** box-energy-boundary-hunter<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Understand<br/>
**Bloom Verb:** infer<br/>
**Learning Objective:** The learner will infer the rule for the allowed energies of a box from which trial energies satisfy both boundary conditions.

**Prerequisites:** time-independent equation, boundary condition, eigenfunction, node (a point inside the box where psi crosses zero).

**Evidence of Mastery:** The learner finds the three lowest allowed energies, then predicts the fourth before searching for it. The prediction is correct when it is within 0.2 E1 of 16 E1.

**Misconceptions:** (1) The equation has no solution at other energies. (2) Allowed energies are equally spaced. (3) n = 0 is a state.

**Instructional Rationale:** Seeing a solution exist at every energy but satisfy the right wall only at special ones lets the learner infer where quantization comes from.

**Content:** A box from x = 0 to 1 with the solution started at psi(0) = 0, a readout of E/E1, the value of psi at the right wall, and the number of interior nodes. Messages: "Right wall condition met" and "Right wall condition not met: this is a solution of the equation but not an allowed state."

**Provenance:** Chapter section "Energy Quantization".

**Rules:** psi(x) = sin(pi x sqrt(E/E1)). E/E1: min 0.1, max 20.0, step 0.1, default 2.5. The condition is met when the absolute value of sin(pi sqrt(E/E1)) is <= 0.02; this holds only at 1.0, 4.0, 9.0 and 16.0 on this grid. Interior nodes at an allowed energy = n - 1.

**Learner Activity:**

1. The learner changes the energy and watches the end of the curve move.
2. The learner records each energy that meets the condition, until three are recorded.
3. The learner enters a predicted fourth value, then tests it.

**Feedback:** Each recorded energy is confirmed with its node count. For the prediction, two attempts. Correct: "Correct: 16 E1, since E_n = n² E1." Incorrect: "Compare 1, 4 and 9 with n = 1, 2 and 3." The value is revealed after the second attempt.

**Starting State:** E/E1 = 2.5, curve missing zero at the right wall, question "Which energies make the curve land on zero?"

**Chapter Anchors:** E_n = n² E1 for n = 1, 2, 3, ...; E1 = 0.376 eV for an electron with L = 1.00 nm.
</details>

### Boundary Conditions

**Boundary conditions** are the requirements a solution must meet at special places: at infinity and wherever the potential changes abruptly. They follow from the equation itself together with normalizability.

- \( \psi \) is continuous everywhere.
- \( d\psi/dx \) is continuous wherever \( V \) is finite, even if \( V \) jumps.
- \( \psi = 0 \) in, and at the edge of, a region where \( V \) is infinite. There the derivative may jump.
- \( \psi \to 0 \) as \( x \to \pm\infty \) for a bound state.

The second condition comes from integrating the time-independent equation across a point \( x_0 \):

\[ \psi'(x_0 + \epsilon) - \psi'(x_0 - \epsilon) = \frac{2m}{\hbar^2}\int_{x_0-\epsilon}^{x_0+\epsilon} (V - E)\,\psi\,dx . \]

If \( V \) is finite, the right side vanishes as \( \epsilon \to 0 \).

**Worked example.** A particle meets a jump from \( V = 0 \) to a higher value at \( x = 0 \), with \( E \) below that value. On the left \( \psi = \cos kx + C\sin kx \). On the right the bounded solution is \( \psi = D e^{-\kappa x} \). Continuity of \( \psi \) gives \( D = 1 \), and continuity of \( \psi' \) gives \( kC = -\kappa D \), so \( C = -\kappa/k \). Both constants are fixed for any \( E \), with no quantization yet. Add a second wall or a second jump and there are more conditions than free constants, so only special energies work. That is the finite square well of [Chapter 5](../05-bound-states-harmonic-oscillator/index.md).

!!! mascot-warning "Admissible Is Not Eigen"
    ![Fermi warning](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    A function can obey every boundary condition and still not be an energy eigenfunction, like the parabola in the box. Eigenfunctions must also satisfy \( \hat H\psi = E\psi \) with one constant \( E \) at every point, so test that separately.

## Operators and Measurable Quantities

In the box, \( c_n \) measures the overlap with the energy eigenfunction \( \phi_n \). Its squared magnitude answers a question about **energy**. To ask whether the particle is in the left half, we must first reconstruct the wavefunction, then integrate its squared magnitude over that half. The choice of measurement determines which amplitudes we need.

### Position Operator

The Born rule tells us the average of position. To treat position on the same footing as other quantities, we represent each measurable quantity by a **linear operator**, a rule that turns one function into another. The **position operator** \( \hat x \) multiplies by \( x \):

\[ \hat x\,\psi(x) = x\,\psi(x). \]

Any function of position acts the same way, \( V(\hat x)\psi = V(x)\psi \). The operator by itself is not a measurement and does not collapse anything. It is a bookkeeping device whose eigenvalues are the possible results and which, placed inside an inner product, produces averages:

\[ \langle x\rangle = \langle\psi\vert\hat x\,\psi\rangle = \int_{-\infty}^{\infty} x\,\lvert\psi(x)\rvert^2\,dx . \]

A state with a definite position \( x_0 \) would satisfy \( \hat x\psi = x_0\psi \), which requires \( \psi \) to vanish everywhere except at \( x_0 \). The solution is the Dirac delta function \( \delta(x - x_0) \) of [Chapter 3](../03-differential-equations-fourier-hamiltonian/index.md). It is not normalizable, so no physical state has an exactly sharp position.

**Worked example.** For the box superposition \( \psi = (\phi_1 + \phi_2)/\sqrt2 \), each \( \phi_n \) alone has \( \langle x\rangle = L/2 \) by symmetry. The cross term gives

\[ \int_0^L x\,\phi_1\phi_2\,dx = -\frac{16L}{9\pi^2}, \]

so \( \langle x\rangle = L\,(1/2 - 16/9\pi^2) = 0.320\,L \). With the time factors included, \( \langle x\rangle(t) = L/2 - (16L/9\pi^2)\cos(2\pi t/T) \), an oscillation of amplitude \( 0.180\,L \). An oscillating charge radiates, and integrals of this form will decide which atomic transitions can emit light in [Chapter 15](../15-transitions-radiation-scattering/index.md).

The table below collects the four operators this chapter needs. The last three are developed next.

| Quantity | Operator | Action on \( \psi(x) \) |
|----------|----------|----------------------|
| Position | \( \hat x \) | \( x\,\psi \) |
| Momentum | \( \hat p \) | \( -i\hbar\,d\psi/dx \) |
| Kinetic energy | \( \hat p^2/2m \) | \( -(\hbar^2/2m)\,d^2\psi/dx^2 \) |
| Total energy | \( \hat H \) | \( -(\hbar^2/2m)\,d^2\psi/dx^2 + V(x)\,\psi \) |

### Momentum Operator

A plane wave \( e^{ikx} \) carries momentum \( \hbar k \), by de Broglie. The operation that extracts that number is differentiation, which motivates the **momentum operator**

\[ \hat p = -i\hbar\,\frac{d}{dx}, \qquad \hat p\,e^{ikx} = \hbar k\,e^{ikx}. \]

Plane waves are its eigenfunctions and \( \hbar k \) its eigenvalues. Superpositions of plane waves, which by Fourier analysis means essentially all wavefunctions, contain a spread of momenta.

The factor \( -i \) is required. An observable must have real averages, which holds if the operator is **Hermitian**: \( \langle\phi\vert\hat p\,\psi\rangle = \langle\hat p\,\phi\vert\psi\rangle \). Integration by parts shows this for \( -i\hbar\,d/dx \) acting on functions that vanish at infinity; the sign from integration by parts is cancelled by the sign from conjugating \( i \). The bare derivative \( d/dx \) would give imaginary averages.

Position and momentum do not commute. Acting on any differentiable \( \psi \),

\[ (\hat x\hat p - \hat p\hat x)\psi = -i\hbar x\psi' + i\hbar(x\psi)' = i\hbar\,\psi . \]

This is the **canonical commutation relation** \( [\hat x, \hat p] = i\hbar \). It is studied systematically in [Chapter 7](../07-hilbert-space-operators-uncertainty/index.md).

**Worked example.** Find \( \langle p\rangle \) for \( \psi = f(x)\,e^{ik_0x} \) with \( f \) real and normalized:

\[ \langle p\rangle = \int f e^{-ik_0x}(-i\hbar)\left(f' + ik_0 f\right)e^{ik_0x}\,dx = -i\hbar\int f f'\,dx + \hbar k_0\int f^2\,dx = \hbar k_0 . \]

The first integral is half of \( \int (f^2)' dx = 0 \). So every real wavefunction has zero mean momentum, and multiplying by \( e^{ik_0x} \) boosts the average by \( \hbar k_0 \) without moving the probability density. For the exponential state of the first section, with \( k_0 = 5.0 \text{ nm}^{-1} \), \( \langle p\rangle = 5.3\times10^{-25} \) kg·m/s, a speed of \( 5.8 \times 10^5 \) m/s for an electron.

With \( f \) real and normalized, the sign of the phase gradient sets the direction of the mean motion:

| Wavefunction | \( \langle p\rangle \) |
|-------|------|
| \( f \) | 0 |
| \( f e^{ik_0x} \) | \( \hbar k_0 \) |
| \( f e^{-ik_0x} \) | \( -\hbar k_0 \) |

!!! mascot-thinking "Momentum Lives in the Wiggles"
    ![Fermi thinking](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    The density tells you where the particle may be found and says nothing by itself about how it is moving. Motion is stored in how the phase turns from point to point, which is why the wavefunction has to be complex.

### Hamiltonian Operator

The **Hamiltonian operator** is the energy operator, obtained from the classical Hamiltonian \( H = p^2/2m + V(x) \) of [Chapter 3](../03-differential-equations-fourier-hamiltonian/index.md) by replacing variables with operators:

\[ \hat H = \frac{\hat p^2}{2m} + V(\hat x) = -\frac{\hbar^2}{2m}\frac{d^2}{dx^2} + V(x). \]

Both Schrödinger equations are now one line each: \( i\hbar\,\partial_t\Psi = \hat H\Psi \) and \( \hat H\psi = E\psi \). The Hamiltonian plays two roles, as the observable "energy" and as the generator of motion in time. Where a classical expression contains a product such as \( xp \), the order of the operators matters and the symmetric form \( (\hat x\hat p + \hat p\hat x)/2 \) is used; the Hamiltonians here have no such ambiguity.

**Worked example.** Apply \( \hat H \) (with \( V = 0 \) inside the box) to the parabola \( \psi = \sqrt{30/L^5}\,x(L-x) \):

\[ \hat H\psi = -\frac{\hbar^2}{2m}\sqrt{\frac{30}{L^5}}\,(-2) = \frac{\hbar^2}{m}\sqrt{\frac{30}{L^5}} . \]

The result is a constant, not a multiple of \( x(L-x) \), so the parabola is not an energy eigenfunction. By contrast, \( \hat H\phi_1 = (\pi^2\hbar^2/2mL^2)\,\phi_1 \).

### Expectation Value

The **expectation value** of an observable with operator \( \hat Q \) in a normalized state is

\[ \langle Q\rangle = \langle\psi\vert\hat Q\,\psi\rangle = \int \psi^*\,\hat Q\psi\,dx . \]

It is the mean of the results of measuring \( Q \) on a large collection of identically prepared systems. It need not be a possible result of any single measurement: an energy average can fall between two levels. The order matters, with \( \hat Q \) sandwiched so that it acts on \( \psi \) and not on \( \psi^* \).

If the state is expanded in eigenfunctions of \( \hat Q \) with eigenvalues \( q_n \), then \( \langle Q\rangle = \sum_n \lvert c_n\rvert^2 q_n \), an ordinary weighted average. For energy,

\[ \langle H\rangle = \sum_n \lvert c_n\rvert^2 E_n, \]

which is independent of time, a form of energy conservation.

**Worked example.** Compute the mean energy of the parabolic state two ways. Directly,

\[ \langle H\rangle = \int_0^L \sqrt{\tfrac{30}{L^5}}\,x(L-x)\,\frac{\hbar^2}{m}\sqrt{\tfrac{30}{L^5}}\,dx = \frac{30\hbar^2}{mL^5}\cdot\frac{L^3}{6} = \frac{5\hbar^2}{mL^2}. \]

The ground-state energy is \( E_1 = \pi^2\hbar^2/2mL^2 = 4.935\,\hbar^2/mL^2 \), so \( \langle H\rangle = 1.013\,E_1 \). The series gives the same number, but notice how: the \( n = 3 \) term carries only 0.137% of the probability and yet has nine times the energy of \( n = 1 \). That the average lies above \( E_1 \) is no accident. No state can have mean energy below the ground state, which is the basis of the variational method of [Chapter 14](../14-perturbation-variational-wkb/index.md).

Collecting results for the parabolic state shows how consistent they are, since \( \langle p^2\rangle/2m \) reproduces the mean energy:

| Quantity | \( \langle x\rangle \) | \( \langle p\rangle \) | \( \langle p^2\rangle \) | \( \langle H\rangle \) |
|----------|------|------|------|------|
| Value | \( L/2 \) | 0 | \( 10\hbar^2/L^2 \) | \( 5\hbar^2/mL^2 \) |

Expectation values also obey classical-looking laws. Using the Schrödinger equation one can show \( d\langle x\rangle/dt = \langle p\rangle/m \) and \( d\langle p\rangle/dt = -\langle dV/dx\rangle \), the content of **Ehrenfest's theorem** in [Chapter 8](../08-measurement-time-evolution-symmetry/index.md).

### Quantum Uncertainty

An average alone hides the spread. The **quantum uncertainty** of \( Q \) in a given state is the standard deviation of measurement results:

\[ \sigma_Q = \sqrt{\langle Q^2\rangle - \langle Q\rangle^2}. \]

It is a property of the state. It is not an error bar from a clumsy instrument: with perfect detectors, identically prepared systems still give results scattered by \( \sigma_Q \). It vanishes exactly when the state is an eigenstate of \( \hat Q \).

**Worked example.** For the parabolic state, \( \hat H \) is Hermitian, so \( \langle H^2\rangle = \int (\hat H\psi)^2 dx = 30\,\hbar^4/m^2L^4 \). Then

\[ \sigma_H = \sqrt{30 - 25}\,\frac{\hbar^2}{mL^2} = 2.24\,\frac{\hbar^2}{mL^2} = 0.45\,E_1 . \]

A state that is 99.86% ground state has an energy spread of almost half the ground energy, because the rare results are far from the mean. For \( \phi_1 \) itself, \( \sigma_H = 0 \).

### Momentum-Space Wavefunction

A wave-number interval \( dk \) corresponds to a momentum interval \( dp=\hbar\,dk \). Both intervals describe the same outcomes. If \( F(k) \) is the normalized Fourier amplitude from Chapter 3, we need \( |\phi(p)|^2dp=|F(k)|^2dk \). Thus we can take \( \phi(p)=F(p/\hbar)/\sqrt{\hbar} \).

The **momentum-space wavefunction** \( \phi(p) \) is the Fourier transform of \( \psi(x) \):

\[ \phi(p) = \frac{1}{\sqrt{2\pi\hbar}}\int_{-\infty}^{\infty}\psi(x)\,e^{-ipx/\hbar}\,dx . \]

Its squared modulus \( \lvert\phi(p)\rvert^2 \) is the probability density for momentum, and it is normalized whenever \( \psi \) is (Parseval's theorem). It is the same state written in a different basis, not additional information. For the exponential state with \( k_0 = 0 \), \( \phi(p) = \sqrt{2a/\pi\hbar}\,/(1 + p^2a^2/\hbar^2) \), and the probability that \( \lvert p\rvert < \hbar/a \) is \( 1/2 + 1/\pi = 0.82 \). Making \( a \) smaller narrows \( \psi \) and widens \( \phi \).

### Heisenberg Uncertainty Principle

That trade-off is general. A function and its Fourier transform cannot both be narrow, and for position and momentum the precise statement is the **Heisenberg uncertainty principle**:

\[ \sigma_x\,\sigma_p \ge \frac{\hbar}{2}. \]

It limits which states exist. No preparation yields a small spread in both quantities, however good the apparatus. It is not a statement that measuring one quantity disturbs the other, although disturbance by measurement is a real and separate subject. [Chapter 7](../07-hilbert-space-operators-uncertainty/index.md) derives the general form for any pair of operators. The states of this chapter all respect the bound:

| State | \( \sigma_x \) | \( \sigma_p \) | \( \sigma_x\sigma_p/\hbar \) |
|-------|-----------|-----------|--------------------|
| Gaussian of width \( \sigma \) | \( \sigma \) | \( \hbar/2\sigma \) | 0.500 |
| Box ground state | \( 0.181\,L \) | \( \pi\hbar/L \) | 0.568 |
| Box parabola | \( 0.189\,L \) | \( \sqrt{10}\,\hbar/L \) | 0.598 |
| Exponential | \( 0.707\,a \) | \( \hbar/a \) | 0.707 |

The bound is why confinement costs energy. An electron held to \( \sigma_x = 0.1 \) nm has \( \sigma_p \ge \hbar/2\sigma_x \), so its mean kinetic energy is at least \( \hbar^2/8m\sigma_x^2 = 0.95 \) eV. For a minimum-uncertainty Gaussian with zero mean momentum, halving the width doubles the momentum spread. Its mean kinetic energy therefore rises by a factor of four.

#### Diagram: Gaussian Position and Momentum Explorer

<iframe src="../../sims/gaussian-position-momentum-pair/main.html" width="100%" height="583px" scrolling="no"></iframe>

[Run the Gaussian Position and Momentum Explorer MicroSim Fullscreen](../../sims/gaussian-position-momentum-pair/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Gaussian Position and Momentum Explorer</summary>
Type: microsim
**sim-id:** gaussian-position-momentum-pair<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** calculate<br/>
**Learning Objective:** The learner will calculate the mean momentum and momentum spread of a Gaussian wavefunction from its width and phase gradient, to within 0.05 in units with hbar = 1.

**Prerequisites:** expectation value, standard deviation, momentum operator, momentum-space wavefunction, uncertainty principle (defined above).

**Evidence of Mastery:** For three challenges the learner enters the mean momentum and the momentum spread before the momentum-space density is revealed. Both entries must be within 0.05 of the model values. Mastery is 3 of 3.

**Misconceptions:** (1) The phase factor exp(i k0 x) changes the position density. (2) A narrower wavefunction has a narrower momentum distribution. (3) Uncertainty is instrument error.

**Instructional Rationale:** Calculating before the reveal makes the learner apply the two formulas, and the paired plots show the reciprocal widths.

**Content:** Two plots, position density and momentum density, plus readouts of mean x, mean p, sigma_x, sigma_p and the product. The real part of psi is shown with the position density.

| # | sigma | k0 | Mean p | sigma_p |
|---|---|---|---|---|
| 1 | 1.0 | 0.0 | 0.00 | 0.50 |
| 2 | 0.5 | 2.0 | 2.00 | 1.00 |
| 3 | 2.0 | -3.0 | -3.00 | 0.25 |

**Provenance:** Chapter sections "Momentum Operator" and "Heisenberg Uncertainty Principle".

**Rules:** psi(x) = (2 pi sigma²)^(-1/4) exp(-x²/(4 sigma²)) exp(i k0 x), hbar = 1. Mean x = 0, sigma_x = sigma, mean p = k0, sigma_p = 1/(2 sigma). sigma: 0.25 to 3.0, step 0.25, default 1.0. k0: -5.0 to 5.0, step 0.5, default 0.0.

**Learner Activity:**

1. The learner reads sigma and k0 and enters two numbers.
2. The momentum density is revealed and compared with the entries.
3. After the challenges the learner varies sigma and k0 and notices that the product stays 0.5.

**Feedback:** Fixed order, two attempts. Incorrect mean p: "The phase gradient sets the mean momentum: mean p = hbar k0." Incorrect spread: "sigma_p = hbar/(2 sigma): a narrower packet has a wider spread." Values are shown after the second attempt, and a score out of 3 is kept.

**Starting State:** Challenge 1 with the momentum plot hidden and the question "Where is the momentum distribution centered, and how wide is it?"

**Chapter Anchors:** The Gaussian has sigma_x sigma_p = hbar/2.
</details>

## Key Takeaways

- The state of a particle is a wavefunction. Its values are probability amplitudes, and \( \lvert\Psi\rvert^2 \) is the probability density (Born rule), which must integrate to 1.
- Amplitudes are added before squaring. A global phase is unobservable; a relative phase controls interference.
- The Schrödinger equation \( i\hbar\,\partial_t\Psi = \hat H\Psi \) is linear, first order in time, and conserves probability, with flow described by the current \( j \).
- For a time-independent potential, solve \( \hat H\psi = E\psi \), expand the initial state in eigenfunctions, and attach a factor \( e^{-iE_nt/\hbar} \) to each.
- Quantization comes from boundary conditions and normalizability, not from the differential equation alone.
- Observables are Hermitian operators. Their expectation values and spreads are properties of the state, and \( \sigma_x\sigma_p \ge \hbar/2 \).

!!! mascot-celebration "You Can Run the Machine"
    ![Fermi celebrating](../../img/mascot/celebration.png){ class="mascot-admonition-img" }
    You can now normalize a state, extract probabilities, averages and spreads from it, and push it forward in time through its energy eigenfunctions. That is the complete working cycle of wave mechanics, and the math checks out.

[Next: Bound States and the Harmonic Oscillator](../05-bound-states-harmonic-oscillator/index.md)

[See Annotated References](./references.md)
