---
title: "Transitions, Radiation, and Scattering Theory"
description: "Time-dependent perturbation theory, emission and absorption of light, selection rules and scattering cross sections."
generated_by: claude skill chapter-content-generator
date: "2026-12-23 21:02:43"
version: 1.11
---

# Transitions, Radiation, and Scattering Theory

## Summary

This chapter computes transition rates between states and applies them to absorption, emission, and scattering. Students will be able to derive selection rules and estimate cross sections.

## Concepts Covered

<details markdown="1">
<summary>14 concepts and their impact scores</summary>

| Concept | Concept Impact Score |
|---------|-----------------------|
| Time-Dependent Perturbation | 101 |
| Sudden Approximation | 1 |
| Transition Probability | 55 |
| Fermi Golden Rule | 14 |
| Light-Atom Interaction | 45 |
| Electric Dipole Approximation | 44 |
| Stimulated Emission | 40 |
| Spontaneous Emission | 11 |
| Einstein Coefficients | 15 |
| Selection Rules | 3 |
| Natural Linewidth | 9 |
| Scattering Cross Section | 3 |
| Born Approximation | 2 |
| Rutherford Scattering | 1 |

</details>

## Prerequisites

This chapter builds on concepts from:

- [Chapter 1: Experiments That Broke Classical Physics](../01-classical-physics-breaks/index.md)
- [Chapter 4: The Wavefunction and the Schrödinger Equation](../04-wavefunction-schrodinger-equation/index.md)
- [Chapter 6: Wave Packets, Scattering, and Tunneling](../06-wave-packets-scattering-tunneling/index.md)
- [Chapter 7: Hilbert Space, Operators, and Uncertainty](../07-hilbert-space-operators-uncertainty/index.md)
- [Chapter 8: Measurement, Time Evolution, and Symmetry](../08-measurement-time-evolution-symmetry/index.md)
- [Chapter 9: Three Dimensions and the Hydrogen Atom](../09-three-dimensions-hydrogen-atom/index.md)
- [Chapter 12: Identical Particles and Atomic Structure](../12-identical-particles-atomic-structure/index.md)
- [Chapter 14: Perturbation, Variational, and WKB Methods](../14-perturbation-variational-wkb/index.md)

---

!!! mascot-welcome "Quantum Jumps"
    ![Fermi waving welcome](../../img/mascot/welcome.png){ class="mascot-admonition-img" }
    Fellow investigators, atoms glow, lasers lase and particles bounce off each other, and one calculation technique covers all three. By the end you can work out from first principles how long an excited hydrogen atom waits before it emits. But does the math check out?

The methods of [Chapter 14](../14-perturbation-variational-wkb/index.md) found energy levels. Now the Hamiltonian depends on time, \( \hat{H} = \hat{H}_0 + \hat{H}'(t) \), and the question is how often a system that starts in one eigenstate of \( \hat{H}_0 \) ends in another.

## Transitions

In Chapter 14 we asked where the energy levels move when a field is applied. Now switch a field on for a finite time and remove it. The original levels are back in place, but the atom may occupy a different one. Prepare the same initial state repeatedly and count how often the final energy differs.

### Time-Dependent Perturbation

Expand the state in unperturbed eigenstates with the free phases factored out, \( |\psi(t)\rangle = \sum_n c_n(t)\,e^{-iE_nt/\hbar}|n\rangle \). The Schrödinger equation becomes, exactly,

\[ i\hbar\,\dot c_f = \sum_n \langle f|\hat{H}'(t)|n\rangle\, e^{i\omega_{fn}t}\,c_n, \qquad \omega_{fn} = \frac{E_f - E_n}{\hbar}. \]

**Time-dependent perturbation** theory solves this by iteration. To zeroth order the system stays in its initial state, \( c_n = \delta_{ni} \). Feeding that into the right side gives the first order amplitude for \( f \neq i \):

\[ c_f(t) = -\frac{i}{\hbar}\int_{t_0}^{t}\langle f|\hat{H}'(t')|i\rangle\,e^{i\omega_{fi}t'}\,dt'. \]

It is valid while \( |c_f| \ll 1 \). The integral is a Fourier transform: a perturbation drives a transition to the extent that its time dependence contains the frequency \( \omega_{fi} \).

**Worked example.** A charged oscillator in its ground state feels a field pulse \( \hat{H}' = -qE_0\hat{x}\,e^{-t^2/\tau^2} \) from \( t = -\infty \) to \( \infty \). Only \( f = 1 \) has a nonzero matrix element, \( \langle 1|x|0\rangle = \sqrt{\hbar/2m\omega} \), and the Gaussian integral gives

\[ P_{0\to1} = |c_1|^2 = \frac{\pi q^2E_0^2\tau^2}{2m\hbar\omega}\,e^{-\omega^2\tau^2/2}. \]

A very short pulse delivers little impulse, and a very long one has almost no Fourier weight at \( \omega \). The excitation is largest at \( \tau = \sqrt2/\omega \).

### Transition Probability

The **transition probability** is \( P_{i\to f}(t) = |c_f(t)|^2 \). For a harmonic perturbation \( \hat{H}' = \hat{V}e^{-i\omega t} + \hat{V}^\dagger e^{i\omega t} \), switched on at \( t = 0 \), near resonance \( \omega \approx \omega_{fi} \) only the first term matters, and

\[ P_{i\to f}(t) = \frac{4|V_{fi}|^2}{\hbar^2}\,\frac{\sin^2(\Delta t/2)}{\Delta^2}, \qquad \Delta = \omega_{fi} - \omega. \]

At resonance both numerator and denominator vanish. Use \( \sin u\approx u \) near zero to see that the ratio tends to \( t^2/4 \). Here detuning is transition frequency minus drive frequency. Chapter 11 used the opposite order. Reversing the sign leaves this probability unchanged because both terms are squared.

Compare the exact Rabi formula of [Chapter 11](../11-two-state-systems-magnetic-resonance/index.md), with \( \omega_1 = 2|V_{fi}|/\hbar \): the perturbative result is what remains when \( \omega_1 \) is small compared with the detuning, or when \( t \) is short.

**Worked example.** Take \( \omega_1 = 0.1\Delta \). The largest first order probability is \( (\omega_1/\Delta)^2 = 0.0100 \), and Rabi gives \( \omega_1^2/(\omega_1^2+\Delta^2) = 0.0099 \). On exact resonance, first order gives \( (\omega_1t/2)^2 \), which exceeds 1 for \( t > 2/\omega_1 \), a clear sign that it has been pushed too far.

#### Diagram: Perturbative Versus Exact Driven Transition

<iframe src="../../sims/perturbative-versus-exact-transition-probability/main.html" width="100%" height="650px" scrolling="no"></iframe>

[Run the Perturbative Versus Exact Driven Transition MicroSim Fullscreen](../../sims/perturbative-versus-exact-transition-probability/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Perturbative Versus Exact Driven Transition</summary>
Type: chart
**sim-id:** perturbative-versus-exact-transition-probability<br/>
**Library:** Plotly<br/>
**Status:** Built<br/>
**Bloom Level:** Evaluate<br/>
**Bloom Verb:** judge<br/>
**Learning Objective:** The learner will judge for which drive strengths, detunings and times first order perturbation theory agrees with the exact two-level result within 10 percent.

**Prerequisites:** transition probability, detuning, Rabi formula (defined above and in Chapter 11).

**Evidence of Mastery:** For six parameter cases the learner answers "valid" or "not valid" before both curves are drawn. Mastery is at least 5 of 6.

**Misconceptions:** (1) First order theory is valid whenever the drive is weak, for any time. (2) Probabilities from it can never exceed 1. (3) Detuning makes it worse.

**Instructional Rationale:** Judging validity against a stated criterion is an Evaluate task.

**Content:** Both curves P(t), with the relative difference at the chosen time. Cases (ω1 and Δ in rad/s, t in s):

| # | ω1 | Δ | t | Verdict | Why |
|---|---|---|---|---|---|
| 1 | 0.1 | 1 | 3 | valid | Weak drive compared with detuning |
| 2 | 1 | 0 | 0.5 | valid | Short time, rotation angle 0.5 |
| 3 | 1 | 0 | 3 | not valid | First order gives 2.25, above 1 |
| 4 | 1 | 1 | 3 | not valid | Drive is comparable with detuning |
| 5 | 0.2 | 2 | 1 | valid | Ratio ω1/Δ is 0.1 |
| 6 | 0.1 | 0 | 30 | not valid | Weak drive, but the long time makes the angle 3 |

**Provenance:** Chapter section "Transition Probability".

**Rules:** Exact: P = ω1²/(ω1²+Δ²)·sin²(sqrt(ω1²+Δ²)t/2). First order: ω1² sin²(Δt/2)/Δ², and (ω1 t/2)² at Δ = 0. Relative difference = |first - exact|/exact; valid if <= 0.10; if exact = 0, compare absolute difference <= 0.001. ω1 from 0.1 to 2.0, step 0.1, default 0.1; Δ from 0 to 3.0, step 0.1, default 1.0; t from 0 to 30, step 0.5, default 3.0.

**Learner Activity:**

1. The learner reads a case and commits a verdict.
2. The curves and the relative difference appear.
3. In free mode the learner finds, on resonance, the longest time for which the result is valid at ω1 = 0.2.

**Feedback:** One attempt per case, fixed order. Correct: "Correct" plus Why. Incorrect: "Check both ω1 t and ω1/Δ." plus Why. Score out of 6.

**Starting State:** Case 1 with curves hidden: "Can first order theory be trusted here?"

**Chapter Anchors:** At ω1 = 0.1Δ the maxima are 0.0100 and 0.0099.
</details>

### Sudden Approximation

If the Hamiltonian changes in a time much shorter than \( \hbar \) divided by the relevant energy spacings, the state has no time to respond. In the **sudden approximation** the wavefunction immediately after equals the one immediately before, and transition probabilities are overlaps, \( P = |\langle f_{\text{new}}|i_{\text{old}}\rangle|^2 \). It is the opposite limit from the adiabatic theorem. A square well that doubles in width instantly leaves the particle in the new ground state with probability \( (4\sqrt2/3\pi)^2 = 0.36 \). When tritium beta decays, the nuclear charge jumps from 1 to 2, and the atomic electron is found in the helium ion's \( 1s \) state with probability \( 512/729 = 0.70 \).

### Fermi Golden Rule

Often the final state belongs to a continuum, described by a density of states \( \rho(E) \). As \( t \) grows, the function \( \sin^2(\Delta t/2)/\Delta^2 \) becomes a narrow peak of height \( t^2/4 \) and width of order \( 1/t \), with area \( \pi t/2 \). The total probability therefore grows linearly in time, and the rate is constant:

\[ R_{i\to f} = \frac{2\pi}{\hbar}\,|V_{fi}|^2\,\rho(E_f), \qquad E_f = E_i + \hbar\omega. \]

This is the **Fermi golden rule**. It holds for times long enough to resolve energy conservation, yet short enough that the initial state is not much depleted. A constant perturbation is the case \( \omega = 0 \).

**Worked example.** Suppose a discrete state couples to a continuum with \( |V_{fi}| = 1 \) µeV for a normalization in which \( \rho = 10^{4} \) states per eV. Then \( |V|^2\rho = 10^{-8} \) eV, and \( R = 2\pi\times10^{-8}\ \text{eV}/6.58\times10^{-16}\ \text{eV·s} = 9.5\times10^7 \) s⁻¹, a lifetime of about 10 ns. Changing the normalization volume changes \( |V|^2 \) and \( \rho \) in opposite directions, leaving the rate unchanged. The product, not either factor, is physical.

!!! mascot-tip "Count Final States"
    ![Fermi giving a tip](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    When a rate surprises you, look at the density of final states before the matrix element. No available states means no decay, which is why cavities and photonic crystals can speed up or suppress emission.

## Light and Atoms

Two beams can have exactly the same frequency and intensity yet drive different transitions. Rotate the electric field direction and you change which component of the atom's dipole couples to the light. Frequency tells us which energy gaps match. The matrix element tells us whether that polarization can connect the two states.

### Light-Atom Interaction

For an atom in an electromagnetic wave, the leading **light-atom interaction** couples the electron charge to the electric field. Magnetic forces are weaker by about \( v/c \approx \alpha \). We treat the field classically, \( \mathbf{E} = \mathbf{E}_0\cos(\mathbf{k}\cdot\mathbf{r} - \omega t) \), and the atom quantum mechanically, the **semiclassical approximation**. It accounts for absorption and stimulated emission but not for spontaneous emission.

**Worked example.** How strong is the perturbation? Sunlight at Earth has intensity of order \( 10^3 \) W/m², so \( E_0 = \sqrt{2I/\epsilon_0c} \approx 870 \) V/m. Across a Bohr radius that is \( eE_0a_0 \approx 4.6\times10^{-8} \) eV, against level spacings of several eV. Even intense ordinary light is a tiny perturbation, which justifies everything that follows.

### Electric Dipole Approximation

Visible and ultraviolet wavelengths are thousands of times larger than an atom, so \( e^{i\mathbf{k}\cdot\mathbf{r}} \approx 1 \) over the orbital. The atom feels a uniform, oscillating field,

\[ \hat{H}' = -\hat{\mathbf{d}}\cdot\mathbf{E}_0\cos\omega t, \qquad \hat{\mathbf{d}} = -e\hat{\mathbf{r}}. \]

This is the **electric dipole approximation**, and every rate follows from the **dipole matrix element** \( \mathbf{d}_{fi} = \langle f|\hat{\mathbf{d}}|i\rangle \). Keeping the next terms of the exponential gives magnetic dipole and electric quadrupole transitions, which are far slower.

**Worked example.** For Lyman alpha, \( \lambda = 121.6 \) nm, \( ka_0 = 2\pi a_0/\lambda = 2.7\times10^{-3} \). The first neglected term changes amplitudes by parts in a thousand and rates, when it is the only contribution, by parts in \( 10^5 \). For X-rays with \( \lambda \) comparable to the atom, the approximation fails.

### Stimulated Emission

The harmonic perturbation has two resonances. If \( E_f > E_i \), the atom absorbs energy \( \hbar\omega \). If \( E_f < E_i \), the field drives the atom downward and gains \( \hbar\omega \): **stimulated emission**. The two have identical matrix elements. For unpolarized light with energy density per unit angular frequency \( u(\omega) \), averaging over directions gives the rate, in either direction,

\[ R = B\,u(\omega_0), \qquad B = \frac{\pi\,|\mathbf{d}_{fi}|^2}{3\epsilon_0\hbar^2}. \]

A stimulated photon joins the driving mode with the same frequency, direction, polarization and phase (a statement that needs the quantized field to prove). That is amplification, and with more atoms in the upper level than the lower, a **population inversion**, it is the principle of the laser ([Chapter 16](../16-quantum-mechanics-at-work/index.md)). No-cloning is not violated: the amplification is inevitably accompanied by spontaneous emission noise.

**Worked example.** For \( |\mathbf{d}| = ea_0 = 8.5\times10^{-30} \) C·m, \( B = \pi d^2/3\epsilon_0\hbar^2 = 7.7\times10^{20} \) m³ J⁻¹ s⁻². A spectral energy density of \( 10^{-14} \) J·s/m³ then drives about \( 8\times10^6 \) transitions per second, up if the atom is in the lower state, down if it is in the upper.

### Spontaneous Emission

An excited atom in complete darkness still decays: **spontaneous emission**. With a classical field, an energy eigenstate would be stationary forever. Quantizing the electromagnetic field shows that each mode has zero-point fluctuations, like the oscillator's ground state, and these couple to the atom. Applying the golden rule with the density of photon modes gives the rate

\[ A = \frac{\omega_0^3\,|\mathbf{d}_{fi}|^2}{3\pi\epsilon_0\hbar c^3}. \]

The \( \omega_0^3 \) factor makes radio and microwave transitions extraordinarily slow. For hydrogen \( 2p\to1s \), \( |\mathbf{d}|^2 = (2^{15}/3^{10})\,e^2a_0^2 = 0.555\,e^2a_0^2 \), giving \( A = 6.26\times10^8 \) s⁻¹ and a lifetime of 1.60 ns.

!!! mascot-thinking "The Vacuum Is Busy"
    ![Fermi thinking](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    An excited state is stationary only for the atom alone. Include the field's ground state and it is one level coupled to a continuum, so it decays by the golden rule like anything else.

### Einstein Coefficients

Before quantum field theory, Einstein related these rates by a thermodynamic argument. Let \( N_1, N_2 \) be populations of a lower and upper level. In equilibrium the upward and downward rates balance,

\[ N_1B_{12}u = N_2\left(A_{21} + B_{21}u\right). \]

The \( A_{21}, B_{21}, B_{12} \) are the **Einstein coefficients**. Demanding that \( N_2/N_1 = (g_2/g_1)e^{-\hbar\omega/kT} \), with degeneracies \( g \), and that \( u \) be Planck's law at every temperature forces

\[ g_1B_{12} = g_2B_{21}, \qquad \frac{A_{21}}{B_{21}} = \frac{\hbar\omega^3}{\pi^2c^3}. \]

Without the stimulated term, Planck's law cannot be recovered. The two formulas above for \( A \) and \( B \) satisfy the ratio.

**Worked example.** In thermal light the ratio of stimulated to spontaneous emission is the mean photon number per mode, \( \bar n = 1/(e^{\hbar\omega/kT}-1) \). For the 656 nm H-alpha line at 5772 K, \( \bar n = 0.023 \); at room temperature it is \( 2\times10^{-32} \). Ordinary light sources are dominated by spontaneous emission, and a laser has to work to reverse that.

### Selection Rules

Consider light polarized along \( z \) and an initial 1s state. For a final 2s state, both wavefunctions are even under inversion, while the factor \( z \) changes sign. Each volume element in the dipole integral cancels the element opposite it. For a final \( 2p_z \) state, the wavefunction changes sign too, so the two elements reinforce.

A dipole matrix element often vanishes by symmetry. The **selection rules** say which survive. The operator \( \mathbf{r} \) is odd under parity, so initial and final states must have opposite parity. Its angular behavior is that of \( l = 1 \), so for one electron

\[ \Delta l = \pm1, \qquad \Delta m_l = 0, \pm1, \qquad \Delta m_s = 0. \]

With fine structure, \( \Delta j = 0, \pm1 \). Each rule is a conservation law: the photon carries one unit of angular momentum and odd parity. "Forbidden" means forbidden in the dipole approximation, not impossible. Hydrogen's \( 2s \) state cannot reach \( 1s \) this way and lives far longer than \( 2p \), mainly decaying by emitting two photons. Long-lived forbidden transitions make excellent clocks.

!!! mascot-warning "Zero Is Not Never"
    ![Fermi warning you](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    A vanishing dipole element tells you one approximation gives zero, not that the transition cannot happen. State which order you checked, and look for magnetic dipole, quadrupole, two-photon or collisional routes.

### Natural Linewidth

A state with lifetime \( \tau \) has a population \( e^{-t/\tau} \) and an amplitude \( e^{-t/2\tau} \). The Fourier transform of a decaying oscillation is a Lorentzian, so the emitted line has a full width at half maximum \( \Delta\omega = 1/\tau \), the **natural linewidth** (for decay to a stable ground state). In energy, \( \Gamma = \hbar/\tau \), an instance of the energy-time uncertainty relation. For hydrogen Lyman alpha, \( \Delta\nu = 1/2\pi\tau = 99.6 \) MHz out of \( 2.5\times10^{15} \) Hz. Motion broadens the line far more: the Doppler width for hydrogen at 300 K is about 30 GHz. Laser cooling and Doppler-free methods exist to remove that, and the narrowest atomic lines underpin optical clocks ([Chapter 18](../18-quantum-sensors-clocks-products/index.md)).

!!! mascot-encourage "From Matrix Element to Lifetime"
    ![Fermi encouraging you](../../img/mascot/encouraging.png){ class="mascot-admonition-img" }
    The chain from a dipole integral to a lifetime has many factors, and dropping a \( 2\pi \) somewhere is a rite of passage. You have handled every ingredient already, so check units at each step and compare with the 1.6 ns benchmark.

## Scattering Theory

Imagine a thin target with one scattering center. A beam delivers \( 10^8 \) particles per square meter per second and a detector counts two scattered particles per second. For perfect detection, the effective area feeding that detector is \( 2/10^8=2\times10^{-8} \) square meters. This illustrative ratio of rate to flux is the starting point for a cross section.

### Scattering Cross Section

A beam with flux \( J \) (particles per unit area per second) strikes a target. The number scattered into solid angle \( d\Omega \) per second is \( J\,(d\sigma/d\Omega)\,d\Omega \). The proportionality constant is the differential **scattering cross section**, with units of area per steradian; its integral is the total cross section \( \sigma \). Far from a short-range target the wavefunction is

\[ \psi \approx e^{ikz} + f(\theta,\phi)\,\frac{e^{ikr}}{r}, \]

a plane wave plus an outgoing spherical wave, and \( d\sigma/d\Omega = |f|^2 \), where \( f \) is the **scattering amplitude**. A classical hard sphere of radius \( R \) has \( \sigma = \pi R^2 \); a quantum one at very low energy has \( 4\pi R^2 \). Nuclear cross sections are quoted in barns, \( 10^{-28} \) m².

### Born Approximation

Treat the potential as a perturbation taking momentum \( \hbar\mathbf{k} \) to \( \hbar\mathbf{k}' \) and apply the golden rule. The result is the first **Born approximation**: the amplitude is the Fourier transform of the potential,

\[ f(\mathbf{q}) = -\frac{m}{2\pi\hbar^2}\int e^{-i\mathbf{q}\cdot\mathbf{r}}\,V(\mathbf{r})\,d^3r, \qquad q = |\mathbf{k}'-\mathbf{k}| = 2k\sin\frac{\theta}{2}. \]

For a central potential this is \( f = -(2m/\hbar^2q)\int_0^\infty rV(r)\sin qr\,dr \). It is reliable when the potential is weak or the energy high. Small features of the target appear only at large \( q \), so resolving them needs high momentum transfer. The same Fourier relation underlies X-ray, electron and neutron structure determination.

For the screened (Yukawa) potential \( V = \beta e^{-\mu r}/r \), the integral is elementary:

\[ f(q) = -\frac{2m\beta}{\hbar^2(\mu^2+q^2)}. \]

#### Diagram: Born Approximation for a Screened Potential

<iframe src="../../sims/born-yukawa-cross-section-explorer/main.html" width="100%" height="615px" scrolling="no"></iframe>

[Run the Born Approximation for a Screened Potential MicroSim Fullscreen](../../sims/born-yukawa-cross-section-explorer/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Born Approximation for a Screened Potential</summary>
Type: microsim
**sim-id:** born-yukawa-cross-section-explorer<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** examine<br/>
**Learning Objective:** The learner will examine how the angular distribution of Born scattering depends on beam momentum and screening length.

**Prerequisites:** differential cross section, momentum transfer q, Born approximation, Yukawa potential (defined above).

**Evidence of Mastery:** For four questions the learner commits an answer before the curve updates. Mastery is 3 of 4.

**Misconceptions:** (1) Scattering is isotropic for any potential. (2) Higher energy gives more large-angle scattering. (3) Removing screening changes nothing.

**Instructional Rationale:** Relating two parameters to a curve shape is analysis, supported by prediction.

**Content:** Plot of dσ/dΩ against θ on a logarithmic vertical axis, with q shown for a chosen angle, in units ħ = m = 1. Questions:

| # | Question | Answer | Why |
|---|---|---|---|
| 1 | Raising k: does scattering become more forward peaked? | Yes | A given q is reached at a smaller angle |
| 2 | Very long screening length (μ near 0): what law appears? | 1/sin⁴(θ/2) | f becomes proportional to 1/q² |
| 3 | Large μ compared with k: what is the shape? | Nearly isotropic | q² is negligible against μ² |
| 4 | Does the sign of β change the cross section in first Born? | No | It depends on the squared amplitude |

**Provenance:** Chapter section "Born Approximation".

**Rules:** dσ/dΩ = 4β²/(μ² + q²)², q = 2k sin(θ/2). k from 0.5 to 10, step 0.5, default 2. μ from 0.1 to 10, step 0.1, default 1. β from -1 to 1, step 0.1, default 0.5. θ from 1 to 180 degrees. When β = 0 the sim states that there is no scattering and hides the logarithmic curve.

**Learner Activity:**

1. The learner answers a question.
2. The learner changes the parameter and watches the curve.
3. In free mode the learner compares two screening lengths at fixed k.

**Feedback:** One attempt per question, fixed order. Correct: "Correct" plus Why. Incorrect: "Write q in terms of θ and compare it with μ." plus Why. Score out of 4.

**Starting State:** k = 2, μ = 1, β = 0.5, question 1.

**Chapter Anchors:** f = -2mβ/(ħ²(μ² + q²)).
</details>

### Rutherford Scattering

Let \( \mu \to 0 \) with \( \beta = Z_1Z_2e^2/4\pi\epsilon_0 \), turning the Yukawa into the Coulomb potential. With \( E = \hbar^2k^2/2m \) the Born result becomes

\[ \frac{d\sigma}{d\Omega} = \left(\frac{Z_1Z_2e^2}{16\pi\epsilon_0E}\right)^2\frac{1}{\sin^4(\theta/2)}. \]

This is the **Rutherford scattering** formula, which [Chapter 1](../01-classical-physics-breaks/index.md) met through classical orbits. By a happy accident of the \( 1/r \) potential, classical mechanics, first order Born and the exact quantum solution agree for distinguishable particles. For 5 MeV alpha particles on gold at \( 90^\circ \), \( d\sigma/d\Omega = 5.2 \) barn/sr. The total cross section diverges, because the Coulomb force has infinite range; screening by atomic electrons makes it finite. For identical particles the amplitudes for \( \theta \) and \( \pi-\theta \) must be added or subtracted, as [Chapter 12](../12-identical-particles-atomic-structure/index.md) requires, and the classical formula fails.

The Chapter 1 simulation shows the orbits behind this formula.

#### Diagram: Rutherford Scattering from a Gold Nucleus

<iframe src="../../sims/rutherford-scattering/main.html" width="100%" height="574px" scrolling="no"></iframe>

[Run the Rutherford Scattering from a Gold Nucleus MicroSim Fullscreen](../../sims/rutherford-scattering/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Rutherford Scattering from a Gold Nucleus (reused MicroSim)</summary>
Type: microsim
**sim-id:** rutherford-scattering<br/>
**Library:** p5.js<br/>
**Status:** Reused<br/>
**Source:** https://dmccreary.github.io/quantum-mechanics/sims/rutherford-scattering/<br/>
**Source Repo:** https://github.com/dmccreary/quantum-mechanics/tree/main/docs/sims/rutherford-scattering<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** attribute<br/>
**Learning Objective:** The learner will attribute large-angle deflections to close approaches to the nucleus.

Reused from this book (built for Chapter 1).
</details>

## Key Takeaways

- First order amplitudes are Fourier transforms of the perturbation at the transition frequency; sudden changes give overlaps.
- Coupling to a continuum gives a constant rate, the golden rule \( (2\pi/\hbar)|V|^2\rho \).
- In the dipole approximation, absorption and stimulated emission have equal strength, and spontaneous emission scales as \( \omega^3 \).
- Selection rules follow from parity and angular momentum; lifetimes set natural linewidths.
- Cross sections are \( |f|^2 \); in the Born approximation \( f \) is the Fourier transform of the potential.

!!! mascot-celebration "Rates From First Principles"
    ![Fermi celebrating](../../img/mascot/celebration.png){ class="mascot-admonition-img" }
    You can now derive selection rules, compute an atomic lifetime and estimate a cross section. That completes the core theory of the course, and the math checks out.

[Next: Quantum Mechanics at Work](../16-quantum-mechanics-at-work/index.md)

[See Annotated References](./references.md)
