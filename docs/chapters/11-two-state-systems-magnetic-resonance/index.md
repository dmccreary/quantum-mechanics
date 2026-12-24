---
title: "Two-State Systems and Magnetic Resonance"
description: "Spins in magnetic fields and other two-level systems: Larmor precession, avoided crossings, Rabi oscillations and resonant pulses."
generated_by: claude skill chapter-content-generator
date: "2026-12-23 20:57:37"
version: 1.11
---

# Two-State Systems and Magnetic Resonance

## Summary

This chapter studies spins in magnetic fields and other two-level systems, from the ammonia molecule to neutrino oscillation. Students will be able to predict Rabi oscillations and design resonant pulses, which later chapters on sensing and computing use.

## Concepts Covered

<details markdown="1">
<summary>13 concepts and their impact scores</summary>

| Concept | Concept Impact Score |
|---------|-----------------------|
| Spin in Magnetic Field | 46 |
| Larmor Precession | 44 |
| Two-State System | 197 |
| Avoided Level Crossing | 5 |
| Ammonia Molecule | 1 |
| Neutrino Oscillation | 1 |
| Rotating Frame | 17 |
| Rabi Oscillation | 16 |
| Resonance and Detuning | 6 |
| Pi and Half-Pi Pulses | 9 |
| Magnetic Resonance | 5 |
| Landau Levels | 1 |
| Aharonov-Bohm Effect | 3 |

</details>

## Prerequisites

This chapter builds on concepts from:

- [Chapter 1: Experiments That Broke Classical Physics](../01-classical-physics-breaks/index.md)
- [Chapter 2: Complex Numbers, Probability, and Linear Algebra](../02-complex-numbers-probability-linear-algebra/index.md)
- [Chapter 4: The Wavefunction and the Schrödinger Equation](../04-wavefunction-schrodinger-equation/index.md)
- [Chapter 5: Bound States and the Harmonic Oscillator](../05-bound-states-harmonic-oscillator/index.md)
- [Chapter 8: Measurement, Time Evolution, and Symmetry](../08-measurement-time-evolution-symmetry/index.md)
- [Chapter 10: Angular Momentum and Spin](../10-angular-momentum-spin/index.md)

---

!!! mascot-welcome "Wobble and Flip"
    ![Fermi waving welcome](../../img/mascot/welcome.png){ class="mascot-admonition-img" }
    Fellow investigators, this is the chapter where quantum states start doing things on command. Two levels and one oscillating field give you MRI images, atomic clocks, a molecule that turns itself inside out, and every qubit anyone has built. But does the math check out?

[Chapter 10](../10-angular-momentum-spin/index.md) described spin states. Now we make them evolve, using the time-evolution operator \( \hat{U}(t) = e^{-i\hat{H}t/\hbar} \) from [Chapter 8](../08-measurement-time-evolution-symmetry/index.md).

## Spins in Static Fields

In Chapter 10 we chose a rotation axis and angle. In the laboratory we choose a field direction, a field strength and a time. Our first task is to translate between those descriptions. Watch for the energy difference between spin up and spin down, since it determines how fast their relative phase changes.

### Spin in a Magnetic Field

A particle whose magnetic moment is \( \hat{\boldsymbol{\mu}} = \gamma\hat{\mathbf{S}} \), with **gyromagnetic ratio** \( \gamma \), has in a field \( \mathbf{B} \) the Hamiltonian

\[ \hat{H} = -\gamma\,\hat{\mathbf{S}}\cdot\mathbf{B}. \]

This is the **spin in a magnetic field** problem. For \( \mathbf{B} = B_0\hat{\mathbf{z}} \), define \( \omega_0 = \gamma B_0 \), so that \( \hat{H} = -\omega_0\hat{S}_z \). The energies are \( \mp\hbar\omega_0/2 \) for spin up and down, separated by \( \hbar\omega_0 \). Throughout this chapter we take \( \gamma > 0 \), as for a proton, so spin up is the ground state. For an electron \( \gamma \) is negative: the ground state is spin down and every sense of rotation below reverses.

Because the basis states are energy eigenstates, evolving a general state is only a matter of attaching phases:

\[ |\chi(t)\rangle = \cos\frac{\theta}{2}\,e^{+i\omega_0 t/2}|{\uparrow}\rangle + \sin\frac{\theta}{2}\,e^{-i\omega_0 t/2}|{\downarrow}\rangle. \]

The populations \( \cos^2(\theta/2) \) and \( \sin^2(\theta/2) \) never change. Only the relative phase does.

**Worked example.** A proton in \( B_0 = 3.0 \) T has \( \gamma/2\pi = 42.577 \) MHz/T ([NIST CODATA](https://physics.nist.gov/cgi-bin/cuu/Value?gammapbar), read 2026-12-23), so \( f_0 = 127.7 \) MHz. The level spacing is \( hf_0 = 0.53\ \mu \)eV. Compare that with the thermal energy at body temperature, \( kT = 26.7 \) meV: the spacing is fifty thousand times smaller. Keep that ratio in mind for MRI.

### Larmor Precession

Compute the expectation values in the state above:

\[ \langle S_x\rangle = \frac{\hbar}{2}\sin\theta\cos\omega_0 t, \qquad \langle S_y\rangle = -\frac{\hbar}{2}\sin\theta\sin\omega_0 t, \qquad \langle S_z\rangle = \frac{\hbar}{2}\cos\theta. \]

The spin expectation vector keeps its angle \( \theta \) to the field and sweeps around it at angular frequency \( \omega_0 \). This is **Larmor precession**, and \( \omega_0 \) is the **Larmor frequency**. It matches the classical equation \( d\boldsymbol{\mu}/dt = \gamma\,\boldsymbol{\mu}\times\mathbf{B} \) for a gyroscopic magnet, as Ehrenfest's theorem requires. On the Bloch sphere, the state point circles the \( z \) axis at fixed latitude.

The precession frequency is proportional to the field and independent of the tilt angle. Measuring a frequency is something physicists do extraordinarily well, so Larmor precession is the basis of precision magnetometry: count the oscillations of protons or atomic spins, divide by \( \gamma \), and you have the field.

**Worked example.** A proton starts in \( |{+}x\rangle \) (\( \theta = 90^\circ \)) in Earth's field of roughly 50 µT. Then \( f_0 = 42.577\times10^6 \times 50\times10^{-6} = 2.13 \) kHz, an audio frequency. The probability of finding \( +x \) again is \( \cos^2(\omega_0 t/2) \), which returns to 1 every 470 µs. Detecting a field change of one part in 50,000 (1 nT) means resolving 0.043 Hz, which needs an observation time of order 20 s, or many spins measured repeatedly.

!!! mascot-tip "Phases Turn, Populations Stay"
    ![Fermi giving a tip](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    In any time-independent problem, expand in energy eigenstates first and only then attach \( e^{-iE_nt/\hbar} \). If a probability of an energy outcome changes with time in your answer, something went wrong.

## The General Two-State System

Suppose we prepare the first of two basis states. A diagonal Hamiltonian can only multiply that state by a phase. To build up amplitude in the second state we need a nonzero second entry in the first column of the Hamiltonian. This is where the physics of a transition appears in a two-by-two matrix.

### Two-State Systems

A **two-state system** is any system whose dynamics stays within a two-dimensional space: a spin, two nearly degenerate molecular configurations, two neutrino flavors, or the two lowest levels of a superconducting circuit. By the Pauli decomposition of Chapter 10, its Hamiltonian in a chosen basis \( |1\rangle, |2\rangle \) is

\[ H = \begin{pmatrix} E_0 + \varepsilon/2 & V \\ V & E_0 - \varepsilon/2\end{pmatrix} = E_0 I + \frac{\varepsilon}{2}\sigma_z + V\sigma_x, \]

where \( \varepsilon \) is the energy difference of the basis states, and \( V \), the **coupling**, is taken real (a phase can be absorbed into the basis). So every such system is a spin in an effective field with components \( (2V, 0, \varepsilon) \), and all of the spin results carry over. The eigenvalues are

\[ E_\pm = E_0 \pm \sqrt{\left(\frac{\varepsilon}{2}\right)^2 + V^2}, \]

and the eigenstates are the spin-along-\( n \) states with **mixing angle** \( \tan\Theta = 2V/\varepsilon \). A system prepared in \( |1\rangle \), which is not an eigenstate, oscillates:

\[ P_{1\to2}(t) = \sin^2\Theta\;\sin^2\!\left(\frac{(E_+-E_-)t}{2\hbar}\right). \]

**Worked example.** Let \( \varepsilon = 6 \) µeV and \( V = 4 \) µeV. Then \( E_+ - E_- = 2\sqrt{3^2+4^2} = 10 \) µeV and \( \sin^2\Theta = 64/(36+64) = 0.64 \). The population moves to \( |2\rangle \) and back with period \( h/(10\ \mu\text{eV}) = 0.414 \) ns, never exceeding 64%. Full transfer requires \( \varepsilon = 0 \).

### Avoided Level Crossing

Plot \( E_\pm \) against \( \varepsilon \), a quantity an experimenter can often tune with a field. With \( V = 0 \) the two levels are straight lines that cross at \( \varepsilon = 0 \). With \( V \neq 0 \) they repel, approaching no closer than \( 2|V| \), and the eigenstates exchange character as \( \varepsilon \) sweeps through zero. This is an **avoided level crossing**. Far to one side the lower state is essentially \( |1\rangle \), far to the other it is essentially \( |2\rangle \), and at the center it is an equal superposition. Measuring the minimum gap measures the coupling directly. Avoided crossings govern chemical reaction paths, electron transfer, and the control of superconducting and semiconductor qubits.

As a check, set \( \varepsilon=0 \) while keeping \( V=4 \) µeV. The gap is now 8 µeV and the two basis states mix equally. The population can reach 100% in the second state even though the gap never closes.

#### Diagram: Two-Level Avoided Crossing Explorer

<iframe src="../../sims/two-level-avoided-crossing-explorer/main.html" width="100%" height="605px" scrolling="no"></iframe>

[Run the Two-Level Avoided Crossing Explorer MicroSim Fullscreen](../../sims/two-level-avoided-crossing-explorer/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Two-Level Avoided Crossing Explorer</summary>
Type: microsim
**sim-id:** two-level-avoided-crossing-explorer<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** examine<br/>
**Learning Objective:** The learner will examine how the coupling V and detuning ε of a two-level system determine its energy gap and the composition of its eigenstates.

**Prerequisites:** two-state system, coupling, mixing angle, avoided level crossing (defined above).

**Evidence of Mastery:** The learner answers four questions, each committed before the relevant readout is revealed. Mastery is at least 3 of 4 on the first attempt.

**Misconceptions:** (1) Levels cross even when coupled. (2) The lower eigenstate is always the same basis state. (3) Transfer is complete for any ε if one waits long enough.

**Instructional Rationale:** Analysis means relating two parameters to two outcomes; predicting then sweeping ε lets the learner separate their effects.

**Content:** Plot of the two eigenvalues against ε with the uncoupled lines shown for reference, a marker at the chosen ε, the weight of basis state 1 in the lower eigenstate, the gap, and the maximum transfer probability. Questions:

| # | Question | Correct answer | Why |
|---|---|---|---|
| 1 | With V = 4 µeV, what is the smallest gap? | 8 µeV | Gap is 2V, at ε = 0 |
| 2 | With ε = 6 µeV and V = 4 µeV, what is the gap? | 10 µeV | 2 sqrt(9 + 16) |
| 3 | For the same values, what is the largest transfer probability? | 0.64 | 4V² / (ε² + 4V²) |
| 4 | Far at positive ε, which basis state is the lower eigenstate? | State 2 | State 1 has energy +ε/2, so it is the upper one there |

**Provenance:** Chapter sections "Two-State Systems" and "Avoided Level Crossing".

**Rules:** E± = ±sqrt((ε/2)² + V²) with E0 = 0. ε from -20 to 20 µeV, step 1, default 6. V from 0 to 8 µeV, step 1, default 4. Weight of state 1 in the lower state = (1 - (ε/2)/sqrt((ε/2)² + V²))/2; at ε = 0 and V = 0 the sim states that the eigenstates are not unique. Maximum transfer = 4V²/(ε² + 4V²), defined as 0 when V = 0.

**Learner Activity:**

1. The learner answers question 1, then sweeps ε and reads the gap.
2. The learner answers questions 2 and 3 before the readouts appear.
3. The learner answers question 4, then watches the state-1 weight as ε sweeps from -20 to 20.
4. Setting V to 0, the learner observes a true crossing.

**Feedback:** One attempt each, fixed order, numeric answers within ±0.01 (±0.1 µeV for energies). Correct: "Correct" plus Why. Incorrect: the correct value plus Why. Score out of 4.

**Starting State:** ε = 6, V = 4, readouts hidden, question 1.

**Chapter Anchors:** For ε = 6 and V = 4 µeV the gap is 10 µeV and the maximum transfer is 0.64.
</details>

### The Ammonia Molecule

In NH₃ the nitrogen can sit on either side of the plane of the three hydrogens. Call these configurations \( |1\rangle \) and \( |2\rangle \). By symmetry they have equal energy, and tunneling through the barrier between them supplies a coupling. Writing \( V = -A \), the eigenstates of the **ammonia molecule** are the symmetric combination \( (|1\rangle+|2\rangle)/\sqrt2 \) with energy \( E_0 - A \) and the antisymmetric one with \( E_0 + A \). The splitting \( 2A \) corresponds to a microwave frequency of about 23.79 GHz ([Wikipedia: Ammonia](https://en.wikipedia.org/wiki/Ammonia), read 2026-12-23), or 98 µeV. A molecule started "umbrella up" flips and returns 23.8 billion times per second. An electric field gives the two configurations opposite dipole energies, which is the \( \varepsilon \) of the avoided crossing. The inhomogeneous version of that field sorts upper-state from lower-state molecules, which is how the first maser obtained its population inversion.

### Neutrino Oscillation

Neutrinos are produced and detected as **flavor states** (electron, muon, tau) that are superpositions of states with definite mass. Each mass component accumulates its own phase, so the flavor changes in flight: **neutrino oscillation**. For two flavors with mixing angle \( \theta \), mass-squared difference \( \Delta m^2 \), energy \( E \) and distance \( L \),

\[ P_{\text{change}} = \sin^2 2\theta\; \sin^2\!\left(1.267\,\frac{\Delta m^2[\text{eV}^2]\; L[\text{km}]}{E[\text{GeV}]}\right). \]

With the global-fit values \( \sin^2\theta_{12} \approx 0.31 \) and \( \Delta m^2_{21} \approx 7.5\times10^{-5} \) eV² ([NuFit 6.0](https://arxiv.org/abs/2410.05380), 2024, revised 2025), a 4 MeV reactor antineutrino reaches its first maximum of disappearance near 66 km, with amplitude about 0.85 (ignoring the small third mixing). Oscillation shows that neutrinos have mass, which the original Standard Model did not include.

!!! mascot-thinking "One Matrix, Many Worlds"
    ![Fermi thinking](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    A molecule, a neutrino and a spin share one \( 2\times2 \) Hamiltonian, so solving it once solves all of them. When you meet a new system, ask which two states matter, what splits them and what couples them.

## Driving a Two-State System

A weak push can accumulate if each push arrives at the same point in a cycle. To see whether the drive keeps pace with the spin, imagine watching the spin from axes that turn with the drive. A spin and drive turning together have zero relative angular speed, even if both turn millions of times per second in the laboratory.

### The Rotating Frame

A static field only makes a spin precess at fixed latitude. To flip it, add a weak field \( B_1 \) rotating in the transverse plane in the same sense as the precession, at angular frequency \( \omega \):

\[ \hat{H}(t) = -\omega_0\hat{S}_z - \omega_1\left(\hat{S}_x\cos\omega t - \hat{S}_y\sin\omega t\right), \qquad \omega_1 = \gamma B_1. \]

This Hamiltonian depends on time, so \( e^{-i\hat{H}t/\hbar} \) does not solve it. The remedy is to watch from the **rotating frame**, a coordinate system turning with the drive. Set \( |\chi\rangle = e^{+i\omega t\hat{S}_z/\hbar}|\phi\rangle \). The operator \( e^{+i\omega t\hat{S}_z/\hbar} \) rotates \( \hat{S}_x \) into the combination in parentheses, so substituting into the Schrödinger equation gives, for \( |\phi\rangle \),

\[ i\hbar\frac{d}{dt}|\phi\rangle = \hat{H}_{\text{rot}}|\phi\rangle, \qquad \hat{H}_{\text{rot}} = \Delta\,\hat{S}_z - \omega_1\hat{S}_x, \qquad \Delta = \omega - \omega_0. \]

The time dependence is gone. In this frame the spin precesses about a fixed effective field tilted from the \( z \) axis, at rate

\[ \Omega = \sqrt{\Delta^2 + \omega_1^2}. \]

When \( \Delta = 0 \) the large static field cancels completely, and only the weak transverse field remains. A field thousands of times weaker than \( B_0 \) can then turn the spin all the way over, given enough time. Real laboratory fields oscillate along one axis; such a field is the sum of two counter-rotating halves, and keeping only the co-rotating half, the **rotating-wave approximation**, is accurate when \( \omega_1 \ll \omega_0 \).

**Worked example.** A proton in 3 T with \( B_1 = 5.87 \) µT has \( \omega_1/2\pi = 250 \) Hz against \( \omega_0/2\pi = 127.7 \) MHz, a ratio of 500,000. Exactly on resonance the effective field in the rotating frame points along \( x \). If the drive is 500 Hz high, \( \Delta/2\pi = 500 \) Hz and the effective field sits \( \arctan(250/500) = 26.6^\circ \) from the \( z \) axis: the spin can barely be tipped.

### Rabi Oscillation

Start in \( |{\uparrow}\rangle \) and evolve with \( \hat{H}_{\text{rot}} \) using the rotation formula from Chapter 10. The frame change only adds phases to \( |{\uparrow}\rangle \) and \( |{\downarrow}\rangle \), so probabilities are the same in both frames:

\[ P_{\uparrow\to\downarrow}(t) = \frac{\omega_1^2}{\omega_1^2 + \Delta^2}\,\sin^2\!\left(\frac{\Omega t}{2}\right). \]

This periodic exchange of population is **Rabi oscillation**. On resonance the population transfers completely and returns at the **Rabi frequency** \( \omega_1 \), set by the drive strength, not by the level spacing. It is emission and absorption seen coherently: the field first pumps energy into the spin and then takes it back.

**Worked example.** With \( \omega_1/2\pi = 250 \) Hz and \( \Delta = 0 \), \( P = \sin^2(\pi \times 250\,t) \): complete inversion at 2.0 ms, return at 4.0 ms. With \( \Delta/2\pi = 250 \) Hz, the maximum drops to \( 1/2 \), and the oscillation speeds up to \( \Omega/2\pi = 354 \) Hz. Detuning makes the oscillation faster and shallower at once.

### Resonance and Detuning

The difference \( \Delta = \omega - \omega_0 \) between drive and natural frequency is the **detuning**, and **resonance** is the condition \( \Delta = 0 \). The maximum transfer probability, \( \omega_1^2/(\omega_1^2+\Delta^2) \), is a Lorentzian curve in \( \Delta \) that falls to one half at \( \Delta = \pm\omega_1 \). Its full width is therefore \( 2\omega_1 \): a gentle drive gives a sharp resonance, and locating its center measures \( \omega_0 \) precisely. A weak drive needs a long time to act, so sharp frequency resolution costs observation time. That trade is central to atomic clocks ([Chapter 17](../17-quantum-sensing-limits-methods/index.md)). For the proton example, the full width is 500 Hz out of 127.7 MHz, about four parts in a million.

### Pi and Half-Pi Pulses

On resonance, a drive applied for time \( \tau \) rotates the Bloch vector through the angle \( \omega_1\tau \). A **pi pulse** has \( \omega_1\tau = \pi \) and exchanges up and down. A **half-pi pulse** has \( \omega_1\tau = \pi/2 \) and turns a definite state into an equal superposition. The phase of the drive chooses the rotation axis in the transverse plane. With \( \omega_1/2\pi = 250 \) Hz these pulses last 2.0 ms and 1.0 ms.

A useful unit check is to turn 250 Hz into a period first. One full rotation takes \( 1/250 \) s, or 4 ms. A rotation through \( \pi \) uses half a turn and a rotation through \( \pi/2 \) uses a quarter. Doubling the rotating field strength halves both pulse durations.

Two half-pi pulses separated by a waiting time make the **Ramsey sequence**. During the wait the spin precesses relative to the drive by \( \Delta\,T \), and the second pulse converts that phase into a population, \( P_\downarrow = \cos^2(\Delta T/2) \) for short pulses. Fringe spacing is set by the wait \( T \), not by the pulse length. It is an interferometer built in time.

#### Diagram: Rabi Oscillation Pulse Laboratory

<iframe src="../../sims/rabi-oscillation-pulse-laboratory/main.html" width="100%" height="594px" scrolling="no"></iframe>

[Run the Rabi Oscillation Pulse Laboratory MicroSim Fullscreen](../../sims/rabi-oscillation-pulse-laboratory/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Rabi Oscillation Pulse Laboratory</summary>
Type: microsim
**sim-id:** rabi-oscillation-pulse-laboratory<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** demonstrate<br/>
**Learning Objective:** The learner will demonstrate pulses that move a spin to three target states by choosing pulse duration, detuning and drive phase.

**Prerequisites:** rotating frame, Rabi frequency, detuning, pi and half-pi pulses, Bloch sphere (all defined above or in Chapter 10).

**Evidence of Mastery:** For three targets the learner sets the pulse and runs it. A target is met when the fidelity |<target|state>|² >= 0.99. Mastery is all three targets, each within three runs.

**Misconceptions:** (1) A longer pulse always transfers more population. (2) A detuned drive still inverts the spin if long enough. (3) Drive phase has no effect.

**Instructional Rationale:** Applying the Rabi formula means choosing parameters to reach a goal and seeing whether the result matches.

**Content:** Bloch sphere in the rotating frame with the effective field arrow and the state path; a plot of P(down) against time with the pulse end marked; readouts of Ω and fidelity. Targets: (1) spin down; (2) the equal superposition on the +y axis; (3) the equal superposition on the +x axis. Rabi frequency fixed at 250 Hz.

**Provenance:** Chapter sections "The Rotating Frame" and "Rabi Oscillation".

**Rules:** Initial state up (+z). H_rot/ħ = 2π[Δf Sz - f1 (cos φ Sx + sin φ Sy)]/ħ, with f1 = 250 Hz. Pulse duration from 0 to 8.0 ms, step 0.1, default 0. Detuning Δf from -1000 to 1000 Hz, step 50, default 0. Drive phase φ from 0 to 270 degrees, step 90, default 0. At Δf = 0, φ = 0: a 1.0 ms pulse takes +z to +y and a 2.0 ms pulse takes +z to -z. With φ = 90 degrees a 1.0 ms pulse takes +z to -x, and with φ = 270 degrees to +x.

**Learner Activity:**

1. The learner reads target 1, chooses duration, detuning and phase, and runs the pulse.
2. The state traces its path; the fidelity is reported.
3. After the three targets, the learner sets Δf = 250 Hz and finds that P(down) never exceeds 0.5.

**Feedback:** Fixed order, three runs per target. Success: "Target reached, fidelity value." Failure: if detuned, "Off resonance the effective field is tilted and full transfer is impossible"; otherwise "Compare the rotation angle 2π f1 t with the angle you need, and the axis set by the drive phase". After three failed runs the settings are shown.

**Starting State:** Spin up, zero duration, target 1: "Flip the spin completely."

**Chapter Anchors:** At 250 Hz, inversion takes 2.0 ms; at 250 Hz detuning the maximum probability is 1/2.
</details>

!!! mascot-warning "Which Frame Are You In?"
    ![Fermi warning you](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    A state "on the y axis" in the rotating frame is still precessing at the Larmor frequency in the laboratory. Do the pulse algebra in the rotating frame, and transform back before predicting any laboratory signal that depends on \( S_x \) or \( S_y \).

### Magnetic Resonance

**Magnetic resonance** is the detection and control of magnetic moments by driving them at their Larmor frequency. With nuclei it is NMR, the chemist's standard tool for determining molecular structure, because electrons shield each nucleus slightly differently and shift its frequency by parts per million. With electrons it is ESR. With spatial field gradients, which make frequency depend on position, it becomes magnetic resonance imaging, treated in [Chapter 16](../16-quantum-mechanics-at-work/index.md).

The signal comes from the small excess of spins in the lower level. For \( hf_0 \ll kT \) the fractional excess is about \( hf_0/2kT \). For protons at 3 T and 310 K this is \( 9.9\times10^{-6} \), about ten spins in a million. Imaging works anyway because a cubic millimeter of water holds nearly \( 7\times10^{19} \) protons. After a half-pi pulse the net magnetization precesses in the transverse plane and induces a measurable voltage in a coil, which decays on time scales explained in [Chapter 13](../13-entanglement-bell-decoherence/index.md).

!!! mascot-encourage "Rotations Upon Rotations"
    ![Fermi encouraging you](../../img/mascot/encouraging.png){ class="mascot-admonition-img" }
    A spinning frame, a tilted field and a state on a sphere make three rotations to track, and nearly everyone loses one the first time. You already solved the static case, and the rotating frame turns the hard problem back into exactly that one.

## Charges in Magnetic Fields

So far the field has acted on an intrinsic magnetic moment. A charged particle also moves through space, and a magnetic field can bend that motion. Set spin aside for a moment to isolate what the field does to the orbital state.

The last two effects concern orbital motion. A charge \( q \) in a field described by a vector potential \( \mathbf{A} \), with \( \mathbf{B} = \nabla\times\mathbf{A} \), has \( \hat{H} = (\hat{\mathbf{p}} - q\mathbf{A})^2/2m \).

### Landau Levels

For a uniform field, a suitable choice of \( \mathbf{A} \) turns the transverse Hamiltonian into a harmonic oscillator ([Chapter 5](../05-bound-states-harmonic-oscillator/index.md)) at the **cyclotron frequency** \( \omega_c = |q|B/m \). The quantized energies

\[ E_n = \hbar\omega_c\left(n + \tfrac12\right) \]

are the **Landau levels**. Each is hugely degenerate, holding \( |q|B/h \) states per unit area (per spin), one for each possible orbit center. For a free electron at 10 T the spacing is 1.16 meV and the degeneracy \( 2.4\times10^{15} \) m⁻². In clean two-dimensional electron systems at low temperature, filling these levels produces the quantum Hall effect, whose plateaus in resistance at \( h/\nu e^2 \), for integer \( \nu \), now underpin resistance standards.

### The Aharonov-Bohm Effect

Send electrons along two paths that pass on either side of a long solenoid. The field is zero wherever they travel, yet \( \mathbf{A} \) is not, and the two paths acquire a relative phase

\[ \Delta\varphi = \frac{q}{\hbar}\oint\mathbf{A}\cdot d\boldsymbol{\ell} = \frac{q\,\Phi}{\hbar}, \]

where \( \Phi \) is the enclosed magnetic flux. The fringes shift although no force ever acts: the **Aharonov-Bohm effect**. The pattern repeats each time \( \Phi \) changes by \( h/e = 4.14\times10^{-15} \) Wb. Akira Tonomura and colleagues confirmed it in 1986 with the flux sealed inside a superconducting shield ([Wikipedia: Aharonov-Bohm effect](https://en.wikipedia.org/wiki/Aharonov%E2%80%93Bohm_effect), read 2026-12-23). The same flux sensitivity, with paired electrons, is what makes SQUID magnetometers so precise ([Chapter 18](../18-quantum-sensors-clocks-products/index.md)).

## Key Takeaways

- A spin in a static field precesses at \( \omega_0 = |\gamma|B_0 \) with fixed populations.
- Any two-state system is \( E_0 I + (\varepsilon/2)\sigma_z + V\sigma_x \); coupling produces a gap of at least \( 2|V| \) and oscillation between basis states.
- In the rotating frame a resonant drive becomes a static transverse field, giving Rabi oscillations \( (\omega_1^2/\Omega^2)\sin^2(\Omega t/2) \).
- Pi pulses invert, half-pi pulses create superpositions, and resonance width scales with drive strength.
- In a magnetic field orbital motion forms Landau levels, and enclosed flux alone can shift interference fringes.

!!! mascot-celebration "Pulses Under Control"
    ![Fermi celebrating](../../img/mascot/celebration.png){ class="mascot-admonition-img" }
    You can now design a pulse that puts a spin wherever you like on the Bloch sphere. That is the control language of magnetic resonance, atomic clocks and qubits, and the math checks out.

[Next: Identical Particles and Atomic Structure](../12-identical-particles-atomic-structure/index.md)

[See Annotated References](./references.md)
