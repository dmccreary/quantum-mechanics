---
title: "Quantum Sensing: Limits and Methods"
description: "Sensitivity, projection and shot noise, the standard and Heisenberg limits, Ramsey and echo methods, SQUIDs and squeezed light."
generated_by: claude skill chapter-content-generator
date: "2026-12-23 20:56:43"
version: 1.11
---

# Quantum Sensing: Limits and Methods

## Summary

This chapter defines measurement sensitivity and the standard and Heisenberg limits, then presents the methods that approach them. Students will be able to estimate a sensor's sensitivity and compare it with a classical baseline.

## Concepts Covered

<details markdown="1">
<summary>15 concepts and their impact scores</summary>

| Concept | Concept Impact Score |
|---------|-----------------------|
| Superconductivity | 8 |
| Josephson Junction | 7 |
| Quantum Sensor | 46 |
| Measurement Sensitivity | 26 |
| Quantum Projection Noise | 10 |
| Shot Noise | 10 |
| Standard Quantum Limit | 7 |
| Heisenberg Limit | 1 |
| Coherence Time | 6 |
| Ramsey Interferometry | 7 |
| Spin Echo | 1 |
| SQUID Magnetometer | 2 |
| Squeezed Light Sensing | 2 |
| Gravitational Wave Detection | 1 |
| Classical Sensor Baseline | 5 |

</details>

## Prerequisites

This chapter builds on concepts from:

- [Chapter 1: Experiments That Broke Classical Physics](../01-classical-physics-breaks/index.md)
- [Chapter 2: Complex Numbers, Probability, and Linear Algebra](../02-complex-numbers-probability-linear-algebra/index.md)
- [Chapter 4: The Wavefunction and the Schrödinger Equation](../04-wavefunction-schrodinger-equation/index.md)
- [Chapter 6: Wave Packets, Scattering, and Tunneling](../06-wave-packets-scattering-tunneling/index.md)
- [Chapter 7: Hilbert Space, Operators, and Uncertainty](../07-hilbert-space-operators-uncertainty/index.md)
- [Chapter 8: Measurement, Time Evolution, and Symmetry](../08-measurement-time-evolution-symmetry/index.md)
- [Chapter 11: Two-State Systems and Magnetic Resonance](../11-two-state-systems-magnetic-resonance/index.md)
- [Chapter 12: Identical Particles and Atomic Structure](../12-identical-particles-atomic-structure/index.md)
- [Chapter 13: Entanglement, Bell Inequalities, and Decoherence](../13-entanglement-bell-decoherence/index.md)

---

!!! mascot-welcome "How Small Can You Measure?"
    ![Fermi waving welcome](../../img/mascot/welcome.png){ class="mascot-admonition-img" }
    Fellow investigators, the fragility that makes quantum states hard to protect also makes them superb detectors. By the end you will be able to estimate what a sensor can resolve from a handful of numbers, and to say whether it beats the instrument already on the shelf. But does the math check out?

[Chapter 13](../13-entanglement-bell-decoherence/index.md) described decoherence as the leak of information from a system into its surroundings. Turn that around. If a magnetic field, an acceleration or a passing gravitational wave changes the phase of a quantum state, then reading the phase measures the disturbance. This chapter builds the arithmetic of such measurements: the noise set by counting, the limits it implies, the pulse sequences that approach them, and two hardware examples that have been working for years.

We apply the same evidence standard here as we will to quantum computing. Sensing has a long record of working instruments, but a new quantum sensor still has to beat a named alternative on a named task.

## What a Sensor Is Judged By

Chapter 16 used a magnetic field gradient to convert position into a frequency. At 425.8 Hz per millimeter, a frequency uncertainty of 42.58 Hz corresponds to a position uncertainty of 0.10 mm along the gradient. We divided the noise in the reading by the change in reading per millimeter. The same calculation works for a sensor that reports a voltage, a phase or a fraction of excited atoms.

### Quantum Sensor

A **quantum sensor** is a device that uses a quantum system, or a quantum property such as coherence or entanglement, to measure a physical quantity. The review by [Degen, Reinhard and Cappellaro](https://arxiv.org/abs/1611.02427) (2016 preprint) surveys the field and counts long-established instruments, such as atomic clocks, atomic vapor magnetometers and superconducting magnetometers, among its examples.

Most of them follow the same four steps:

1. **Prepare** the system in a known state.
2. **Expose** it to the quantity of interest for a time \( T \), during which the state evolves.
3. **Read out** by a measurement that converts the accumulated change into counts.
4. **Repeat** and average.

For a two-level system with states separated by \( \hbar\omega_0 \), a perturbation that shifts the splitting by \( \Delta\omega \) adds a relative phase \( \phi = \Delta\omega\,T \). The sensor is as good as its ability to resolve \( \phi \) and the size of the shift per unit of the quantity measured.

**Worked example.** An electron spin in a magnetic field precesses at \( \gamma_e/2\pi = 28.0 \) GHz/T. An extra field of 1 nT acting for \( T = 100 \) µs adds

\[ \phi = 2\pi \times 28.0\times10^{9} \times 10^{-9} \times 10^{-4} = 1.8\times10^{-2} \text{ rad}. \]

To measure that field you must resolve a phase of about one degree. Whether you can is a question about noise.

### Measurement Sensitivity

**Measurement sensitivity** is the smallest change in a quantity that can be distinguished from noise. It depends on how long you average, so it is quoted as a noise density \( \eta \) with units such as T/√Hz. For white noise, the uncertainty after averaging for a time \( \tau \) is about

\[ \delta B \approx \frac{\eta}{\sqrt{\tau}}. \]

A smaller \( \eta \) is better. Sensitivity is not the same as **accuracy**, the closeness to the true value, or **resolution** in space. It also holds only over a stated **bandwidth**, the range of signal frequencies the sensor follows. Averaging does not remove a systematic offset, and at long times drifts usually stop the \( 1/\sqrt{\tau} \) improvement.

**Worked example.** A [review from University College London](https://arxiv.org/pdf/2110.02913) (2021 preprint) reports that commercial optically pumped magnetometers of that generation reached 7 to 15 fT/√Hz between 1 and 100 Hz, and that fields from the brain outside the head are typically 10 to 1000 fT. Take \( \eta = 10 \) fT/√Hz and a signal of 100 fT recorded in a 100 Hz bandwidth. The root-mean-square noise is roughly \( \eta\sqrt{100 \text{ Hz}} = 100 \) fT, a signal-to-noise ratio of 1 for a single event. Averaging 100 repeated events raises it to 10. This counts sensor noise only; interference from the surroundings can be far larger.

## The Noise Set by Counting

Imagine repeating a measurement on 10,000 fresh atoms each time. If half are excited on average, the count fluctuates around 5,000. A fluctuation of 50 atoms means a change of \( 50/10{,}000=0.005 \) in the measured fraction. To decide whether a small shift is detectable, we need to know how typical a fluctuation of that size is.

### Quantum Projection Noise

Measure a two-level system once and you get one of two results. Prepare it with probability \( p \) of being found excited, and repeat with \( N \) independent systems. The number found excited is binomial, so the estimated fraction has standard deviation

\[ \sigma_p = \sqrt{\frac{p(1-p)}{N}}. \]

This is **quantum projection noise**. It is not a flaw in the detector. It comes from the Born rule of [Chapter 4](../04-wavefunction-schrodinger-equation/index.md): a superposition does not determine the outcome of each trial.

**Example.** With \( N = 10^4 \) atoms at \( p = 0.5 \), the excited fraction fluctuates by 0.005. No amount of engineering on the readout removes this scatter.

### Shot Noise

Light arrives as photons. For laser light the number counted in a fixed time follows a Poisson distribution, with standard deviation \( \sqrt{N} \) about a mean \( N \). This **shot noise** gives a fractional intensity uncertainty of \( 1/\sqrt{N} \). In an interferometer operated with laser light, the phase uncertainty is of order \( 1/\sqrt{N} \) radians.

**Example.** A 1 mW beam at 1064 nm delivers \( 5.4\times10^{15} \) photons per second, so in one second an ideal interferometer resolves about \( 1.4\times10^{-8} \) rad. More power helps only as its square root, and eventually radiation pressure jostles the mirrors.

### Standard Quantum Limit

Atoms and photons above share one scaling. With \( N \) independent particles and \( \nu \) repetitions, the phase uncertainty obeys

\[ \delta\phi_{\text{SQL}} = \frac{1}{\sqrt{N\nu}}. \]

This is the **standard quantum limit** (SQL): the best that uncorrelated probes can do. The name is slightly misleading, because it is not a law of nature. It is a limit for one class of states.

### Heisenberg Limit

Entangle the \( N \) probes and you can do better in principle. In the state \( (|00\ldots0\rangle + |11\ldots1\rangle)/\sqrt2 \), every excited particle adds its phase to the same branch, so the relative phase is \( N\phi \). The fringes come \( N \) times faster and

\[ \delta\phi_{\text{HL}} = \frac{1}{N\sqrt{\nu}}, \]

the **Heisenberg limit**. For \( N = 10^4 \) and one repetition, the SQL is 0.01 rad and the Heisenberg limit is 0.0001 rad.

The catch is decoherence. A state that accumulates phase \( N \) times faster can also lose its coherence \( N \) times faster. [Huelga and coauthors](https://arxiv.org/abs/quant-ph/9707014) showed in 1997 that under independent dephasing, a maximally entangled state gives no better frequency resolution than independent atoms when each is used with its own best interrogation time. Partially entangled states can still give a modest gain. The advantage you can realize depends on the noise, not only on \( N \).

#### Diagram: Sensor Noise Scaling Challenge

<iframe src="../../sims/quantum-sensor-noise-scaling/main.html" width="100%" height="568px" scrolling="no"></iframe>

[Run the Sensor Noise Scaling Challenge MicroSim Fullscreen](../../sims/quantum-sensor-noise-scaling/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Sensor Noise Scaling Challenge</summary>
Type: microsim
**sim-id:** quantum-sensor-noise-scaling<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** calculate<br/>
**Learning Objective:** The learner will calculate phase uncertainty at the standard quantum limit and the Heisenberg limit for a given number of probes and repetitions.

**Prerequisites:** phase, projection noise, standard quantum limit, Heisenberg limit, repetition (all defined above).

**Evidence of Mastery:** The learner enters an uncertainty for four cases before the simulation shows the scatter of estimates. A value is correct within 5 percent. Mastery is 3 of 4.

**Misconceptions:** (1) Doubling the probes halves the uncertainty. (2) Entanglement always gives the Heisenberg limit. (3) The standard quantum limit cannot be beaten.

**Instructional Rationale:** Calculating then seeing a histogram of repeated estimates ties the formula to what "uncertainty" means.

**Content:** A histogram of 200 simulated phase estimates, its standard deviation, and a log-log plot of uncertainty against N for both limits.

| # | N | Repetitions | Strategy | Answer (rad) |
|---|---|---|---|---|
| 1 | 100 | 1 | independent | 0.1 |
| 2 | 10000 | 1 | independent | 0.01 |
| 3 | 10000 | 100 | independent | 0.001 |
| 4 | 10000 | 1 | fully entangled, no noise | 0.0001 |

**Provenance:** Formulas from the sections "Standard Quantum Limit" and "Heisenberg Limit". Simulated estimates are synthetic with seed 17 and labeled "synthetic".

**Rules:** Independent: sigma = 1/sqrt(N nu). Entangled: sigma = 1/(N sqrt(nu)). Estimates are drawn from a normal distribution with that sigma, which assumes many repetitions and a phase near the steepest point of the fringe. In free exploration N: 1 to 1000000 in powers of ten, default 100; nu: min 1, max 1000, step 1, default 1. A switch adds "independent dephasing", under which the entangled curve is drawn equal to the independent curve, with a note citing Huelga et al. 1997.

**Learner Activity:**

1. The learner reads case 1, enters an uncertainty and checks it against the histogram.
2. The learner completes cases 2 to 4.
3. The learner turns on dephasing and sees the entangled advantage vanish.

**Feedback:** Four cases, fixed order, two attempts. Correct: "Correct." Incorrect: "Independent probes improve as the square root of N times repetitions; entangled probes as N times the square root of repetitions." The answer is shown after the second miss. A score of n of 4 is shown.

**Starting State:** Case 1 with an empty answer field, asking "How precisely can 100 independent atoms fix the phase?"

**Chapter Anchors:** For N = 10^4 and one repetition the limits are 0.01 rad and 0.0001 rad.
</details>

!!! mascot-thinking "Noise Is Part of the State"
    ![Fermi thinking](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    Counting noise is not dirt on the measurement; it follows from the state you prepared. Change the state and you change the noise, which is the whole idea behind entangled and squeezed sensing.

## Pulses That Read a Phase

### Coherence Time

The **coherence time** is how long a superposition keeps a usable relative phase. Following the notation of [Chapter 13](../13-entanglement-bell-decoherence/index.md), \( T_1 \) is the time for populations to relax, \( T_2 \) the decay time of an individual system's coherence, and \( T_2^* \) the faster apparent decay of an ensemble whose members see slightly different fields. In the simplest model the fringe contrast after a time \( T \) is \( C = e^{-T/T_2} \).

**Example.** A longer exposure builds more phase but loses contrast. Each shot resolves an angular frequency to about \( 1/(CT\sqrt N) \), and a total time \( \tau \) allows \( \tau/T \) shots. The averaged uncertainty therefore goes as \( e^{T/T_2}/\sqrt{T} \), which is smallest at \( T = T_2/2 \). This assumes exponential decay and no dead time.

### Ramsey Interferometry

**Ramsey interferometry** is the standard way to measure \( \phi \):

1. A \( \pi/2 \) pulse puts the system in an equal superposition.
2. The system evolves freely for time \( T \), while the drive oscillator keeps its own time.
3. A second \( \pi/2 \) pulse converts the phase difference into a population difference.

If the oscillator is detuned from the transition by \( \Delta f \),

\[ P_e = \frac{1}{2}\left[1 + C\cos(2\pi\,\Delta f\,T)\right]. \]

The fringes are spaced by \( 1/T \) in frequency, so longer waits give finer lines. Why work halfway up a fringe? At a peak the slope vanishes, so a small change of phase barely changes the count. Halfway up, \( P_e=1/2 \) and the magnitude of the slope with respect to phase is \( C/2 \). Divide the projection noise by this slope to obtain

\[ \delta\phi=\frac{1/(2\sqrt N)}{C/2}=\frac{1}{C\sqrt N}. \]

Since a full cycle is \( 2\pi \) radians, the corresponding frequency uncertainty in one shot is \( \delta f=\delta\phi/(2\pi T) \). Norman Ramsey received a share of the 1989 Nobel Prize in Physics for this method and its use in atomic clocks.

**Worked example.** A strontium clock transition is at 429 THz. With \( N = 10^4 \) atoms, \( T = 0.5 \) s, \( C \approx 1 \), and \( \tau = 1000 \) s of back-to-back cycles, the fractional frequency uncertainty at the projection-noise limit is

\[ \sigma_y = \frac{1}{2\pi \nu \sqrt{N T \tau}} \approx 1.7\times10^{-19}. \]

Real clocks do worse because of dead time between cycles and noise in the laser. The estimate shows where the floor lies.

### Spin Echo

Often the ensemble dephases only because each member sees a slightly different but constant field. The **spin echo**, discovered by Erwin Hahn in 1950, inserts a \( \pi \) pulse halfway through. The pulse reverses each accumulated phase, so what was gained in the first half is cancelled in the second, and the ensemble rephases.

**Example.** A Gaussian spread of 100 Hz in resonance frequencies gives \( T_2^* = \sqrt2/(2\pi\sigma_f) = 2.3 \) ms. An echo removes this static part completely. Only fluctuations during the sequence remain. For sensing this cuts both ways: the echo also cancels any constant field you wanted to measure. It is used to detect signals that change sign near the \( \pi \) pulse, and longer pulse trains turn the sensor into a tunable frequency filter.

#### Diagram: Ramsey Fringes and Spin Echo

<iframe src="../../sims/ramsey-fringe-spin-echo-lab/main.html" width="100%" height="608px" scrolling="no"></iframe>

[Run the Ramsey Fringes and Spin Echo MicroSim Fullscreen](../../sims/ramsey-fringe-spin-echo-lab/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Ramsey Fringes and Spin Echo</summary>
Type: microsim
**sim-id:** ramsey-fringe-spin-echo-lab<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** differentiate<br/>
**Learning Objective:** The learner will differentiate the effects of free evolution time, decoherence and a spin echo pulse on an ensemble's fringe signal.

**Prerequisites:** pi/2 pulse, pi pulse, detuning, contrast, T2, T2* (see Chapter 13 for relaxation and the discussion above for ensemble dephasing).

**Evidence of Mastery:** For four changes to the experiment, the learner predicts the effect before running it. Mastery is 3 of 4 correct.

**Misconceptions:** (1) An echo restores coherence lost to random fluctuations. (2) A longer wait always improves the measurement. (3) Ensemble dephasing means each spin has lost its phase.

**Instructional Rationale:** Predicting each change separates reversible static spread from irreversible decay.

**Content:** A set of 50 spin phase arrows, their average, and the fringe curve Pe against detuning.

| # | Change | Correct prediction | Reason shown |
|---|---|---|---|
| 1 | Double T from 1 ms to 2 ms | Fringe spacing halves | Spacing is 1/T: 1000 Hz becomes 500 Hz |
| 2 | Add static spread of 100 Hz | Contrast falls but echo restores it | Each phase is reversed by the pi pulse |
| 3 | Shorten T2 to 2 ms | Contrast falls and echo does not restore it | Random decay is not reversed |
| 4 | Apply echo with a constant detuning | Fringe no longer depends on detuning | The two halves cancel |

**Provenance:** Formulas from the sections "Ramsey Interferometry" and "Spin Echo". Spin frequencies are synthetic, Gaussian with seed 5, labeled "synthetic".

**Rules:** Pe = 0.5 (1 + exp(−T/T2) average of cos(2π (Δf + δ_i) T)) without echo; with echo the term (Δf + δ_i) T is replaced by zero. T: min 0.1, max 10, step 0.1, default 1.0 ms. T2: min 1, max 50, step 1, default 20 ms. Static spread sigma: min 0, max 500, step 50, default 0 Hz. Detuning: min −2000, max 2000, step 50, default 0 Hz.

**Learner Activity:**

1. The learner runs a single Ramsey sequence and watches the arrows fan out and the final population appear.
2. For each of the four changes, the learner chooses a prediction, then applies the change.
3. The learner compares the curves with and without echo.

**Feedback:** Four items in order, one attempt each. Correct: "Correct" plus the reason. Incorrect: "Not quite" plus the reason. A score of n of 4 is shown.

**Starting State:** T = 1.0 ms, no spread, fringe curve visible, question 1 showing.

**Chapter Anchors:** Fringe spacing is 1/T; a 100 Hz spread gives T2* of 2.3 ms.
</details>

!!! mascot-warning "Know Which T Is Quoted"
    ![Fermi warning you](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    A coherence time measured with a long pulse train can be far longer than \( T_2^* \). Use the time that belongs to the pulse sequence that actually senses your signal, or your estimate will be optimistic by orders of magnitude.

## Superconducting Sensors

A Ramsey experiment compares two phases after a wait. In a superconducting loop we can compare phases along two paths around the loop instead. Magnetic flux changes their relative phase, and interference changes how much current the device can carry.

### Superconductivity

Below a critical temperature, many materials lose all electrical resistance and expel magnetic flux from their interior. This is **superconductivity**. In conventional superconductors, lattice vibrations produce an effective attraction that binds electrons into **Cooper pairs**, which behave collectively as bosons and share a single macroscopic wavefunction \( \psi = \sqrt{n_s}\,e^{i\theta} \). As in the two-path experiment, a common phase shift has no observable effect. A junction lets us measure the effect of a phase difference between two superconductors.

**Example.** The wavefunction must return to itself around a ring. As a result, the magnetic flux through a thick superconducting ring is restricted to multiples of the **flux quantum**

\[ \Phi_0 = \frac{h}{2e} = 2.07\times10^{-15} \text{ Wb}. \]

The \( 2e \) is direct evidence that the carriers are pairs. Niobium becomes superconducting near 9 K and aluminum near 1 K, so most devices need liquid helium or a refrigerator.

### Josephson Junction

A **Josephson junction** is two superconductors separated by a thin weak link, often an insulating layer about a nanometer thick. Cooper pairs tunnel through it. With \( \delta \) the difference of the two phases, Brian Josephson predicted in 1962 that

\[ I = I_c\sin\delta, \qquad \frac{d\delta}{dt} = \frac{2eV}{\hbar}. \]

A supercurrent up to \( I_c \) flows with no voltage. A constant voltage \( V \) makes the current oscillate at \( f = 2eV/h \).

**Example.** One microvolt gives 483.6 MHz. Because frequency is measured so precisely, arrays of junctions serve as voltage standards. The junction is also a nonlinear, lossless inductor, which [Chapter 19](../19-quantum-computing-qubits-barriers/index.md) uses to build qubits.

### SQUID Magnetometer

A **SQUID magnetometer** (superconducting quantum interference device) is a superconducting loop interrupted by one or two junctions. In the two-junction version, the two paths interfere like the two slits of [Chapter 1](../01-classical-physics-breaks/index.md), and the maximum supercurrent oscillates with the flux \( \Phi \) through the loop:

\[ I_{\max} = 2I_c\left|\cos\frac{\pi\Phi}{\Phi_0}\right|. \]

One period corresponds to one flux quantum, and electronics can resolve a tiny fraction of a period.

**Worked example.** Suppose a device resolves \( 10^{-6}\,\Phi_0 \) in one second and has an effective pickup area of 1 mm² (both illustrative). The field resolution is \( 10^{-6}\times 2.07\times10^{-15}/10^{-6} \) T, about 2 fT/√Hz. Real systems are in this range: an Italian group reported a white-noise level of about 5 fT/√Hz for a multichannel SQUID system for brain imaging ([Rombetto et al., 2013](https://arxiv.org/abs/1310.4619)). The price is cryogenics, which also forces the sensors to sit a few centimeters from the head.

## Beating the Counting Limit With Light

### Squeezed Light Sensing

A light mode behaves as a harmonic oscillator with two **quadratures** \( \hat X_1 \) and \( \hat X_2 \), the analogs of position and momentum. They obey an uncertainty relation, and the vacuum has equal noise in both. A **squeezed state** reduces the noise in one below the vacuum value and increases it in the other, keeping the product allowed. **Squeezed light sensing** puts the quiet quadrature where the signal is. In an interferometer, squeezed vacuum is injected into the normally dark output port.

Squeezing is quoted in decibels, \( -10\log_{10}(V/V_{\text{vac}}) \), where \( V \) is the noise variance. Optical loss is its enemy, because every lost photon is replaced by ordinary vacuum noise.

**Worked example.** With total efficiency \( \eta \), the observed variance is \( V = \eta V_{\text{sq}} + (1-\eta) \) in vacuum units. A source with 10 dB of squeezing (\( V_{\text{sq}} = 0.1 \)) through a path with \( \eta = 0.8 \) gives \( V = 0.28 \), only 5.5 dB. No source, however good, can exceed \( -10\log_{10}(0.2) = 7 \) dB through that path.

### Gravitational Wave Detection

A passing gravitational wave stretches one arm of an interferometer and squeezes the other. The **strain** \( h = \Delta L/L \) is tiny. The first **gravitational wave detection**, on 14 September 2015, had a peak strain of \( 1.0\times10^{-21} \) ([LIGO and Virgo, 2016](https://arxiv.org/abs/1602.03837)). Over LIGO's 4 km arms this is a length change of about \( 4\times10^{-18} \) m, far smaller than a proton.

Squeezing is now part of routine operation. For the fourth observing run, which began in May 2023, the LIGO team reported quantum noise reduced by up to 5.2 dB at Hanford and 6.1 dB at Livingston, using a 300 m filter cavity that rotates the squeezing angle with frequency ([Capote et al., 2024 preprint](https://arxiv.org/abs/2411.14607)). The rotation matters because high frequencies are limited by shot noise and low frequencies by radiation pressure, which want opposite quadratures. This is a clear, documented case of a quantum-state technique improving a working instrument.

## Comparing With What Exists

Suppose the signal lasts only a tenth of a second. Averaging for ten seconds could make a steady calibration field easy to see while washing out the event of interest. Decide how quickly the instrument must respond before comparing the quoted noise levels.

### Classical Sensor Baseline

A **classical sensor baseline** is the best available alternative that does the same job without the quantum technique under evaluation, compared at equal conditions. State the baseline before judging the sensor. "Quantum" instruments are often compared with each other, and "classical" alternatives may themselves rest on quantum physics, so what matters is the alternative a buyer would otherwise choose.

A fair comparison fixes the task and then checks:

- Sensitivity over the needed bandwidth, measured in the field rather than in a shielded laboratory
- Accuracy and drift over the needed time
- Size, weight, power, cooling and price
- Tolerance of vibration, temperature and stray fields

**Worked example (illustrative numbers).** A new magnetometer offers 10 fT/√Hz where the incumbent offers 30 fT/√Hz. To reach the same uncertainty, the incumbent needs \( (30/10)^2 = 9 \) times the averaging. If the task has a second to spare and needs only 100 fT, both reach it, the incumbent in \( (30/100)^2 = 0.09 \) s, and the threefold sensitivity buys nothing. If environmental noise of 500 fT/√Hz dominates, neither sensor's specification matters until the noise is removed.

!!! mascot-tip "Square the Ratio"
    ![Fermi giving a tip](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    Convert a sensitivity advantage into time saved by squaring the ratio. Then ask whether anyone is short of that time; if not, look for the advantage in size, standoff distance or cost instead.

## Key Takeaways

- A quantum sensor converts a disturbance into a phase and the phase into counts.
- Sensitivity is a noise density over a bandwidth; it is neither accuracy nor resolution.
- Projection noise and shot noise give the \( 1/\sqrt N \) standard quantum limit for uncorrelated probes.
- Entanglement permits \( 1/N \) scaling in principle, but decoherence can remove the gain.
- Ramsey sequences read phase; echoes cancel static spread along with static signals.
- SQUIDs turn superconducting phase into a magnetometer, and squeezed light measurably improves gravitational-wave detectors.
- Every performance claim needs a task and a baseline.

!!! mascot-celebration "You Can Estimate a Sensor"
    ![Fermi celebrating](../../img/mascot/celebration.png){ class="mascot-admonition-img" }
    Given a particle number, a coherence time and an averaging time, you can now compute a noise floor and compare it with a rival instrument. That single calculation filters out a surprising number of claims.

[Next: Quantum Sensors: Clocks, Atoms, and Products](../18-quantum-sensors-clocks-products/index.md)

[See Annotated References](./references.md)
