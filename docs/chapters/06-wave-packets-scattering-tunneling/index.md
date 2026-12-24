---
title: "Wave Packets, Scattering, and Tunneling"
description: "Wave packets and spreading, coherent and squeezed states, reflection, tunneling, resonances, the S-matrix and energy bands."
generated_by: claude skill chapter-content-generator
date: "2026-12-23 21:01:01"
version: 1.11
---

# Wave Packets, Scattering, and Tunneling

## Summary

This chapter follows wave packets and their spreading, then treats coherent states, reflection, transmission, tunneling, and periodic potentials. Students will be able to compute transmission coefficients and explain alpha decay and resonance.

## Concepts Covered

<details markdown="1">
<summary>19 concepts and their impact scores</summary>

| Concept | Concept Impact Score |
|---------|-----------------------|
| Wave Packet | 62 |
| Phase and Group Velocity | 2 |
| Wave Packet Spreading | 1 |
| Gaussian Wave Packet | 6 |
| Minimum-Uncertainty State | 5 |
| Coherent State | 4 |
| Squeezed State | 3 |
| Free Particle | 53 |
| Plane-Wave Normalization | 1 |
| Potential Step | 51 |
| Reflection and Transmission | 50 |
| Quantum Tunneling | 14 |
| Rectangular Barrier | 2 |
| Alpha Decay | 1 |
| Scattering from a Square Well | 13 |
| Transmission Resonance | 12 |
| Resonance Lifetime | 11 |
| Scattering Matrix | 1 |
| Periodic Potential | 18 |

</details>

## Prerequisites

This chapter builds on concepts from:

- [Chapter 2: Complex Numbers, Probability, and Linear Algebra](../02-complex-numbers-probability-linear-algebra/index.md)
- [Chapter 3: Differential Equations, Fourier Analysis, and Hamiltonian Mechanics](../03-differential-equations-fourier-hamiltonian/index.md)
- [Chapter 4: The Wavefunction and the Schrödinger Equation](../04-wavefunction-schrodinger-equation/index.md)
- [Chapter 5: Bound States and the Harmonic Oscillator](../05-bound-states-harmonic-oscillator/index.md)

---

!!! mascot-welcome "Things in Motion"
    ![Fermi waving welcome](../../img/mascot/welcome.png){ class="mascot-admonition-img" }
    Fellow investigators, so far our particles have mostly stayed home; now they travel, collide with barriers and sometimes turn up on the other side. You will be able to compute how often that happens, and why it governs radioactive half-lives and the existence of band gaps. But does the math check out?

[Chapter 5](../05-bound-states-harmonic-oscillator/index.md) dealt with states that are trapped and energies that are discrete. When a particle can escape to infinity, every energy above the threshold is allowed, and the useful questions change from "what are the levels?" to "where does the packet go, and with what probability?" We start with free motion, then add obstacles.

## Free Motion and Wave Packets

In Chapter 5 we chose a solution by requiring it to decay at both ends. To study a collision we want a particle far to the left of the target and moving toward it. A single traveling wave fixes the momentum but extends across the whole line. How can we give the particle a starting location?

### Free Particle

A **free particle** has \( V = 0 \) everywhere. The time-independent equation \( -(\hbar^2/2m)\psi'' = E\psi \) is solved by plane waves \( e^{\pm ikx} \) with

\[ E = \frac{\hbar^2k^2}{2m}, \qquad p = \pm\hbar k . \]

Every \( E > 0 \) is allowed, and each is doubly degenerate, one state moving each way. With the time factor, \( e^{i(kx - \omega t)} \), where \( \omega = \hbar k^2/2m \). Let \( k \) run over both signs and one label covers both directions.

**Worked example.** An electron with 100 eV of kinetic energy has \( \lambda = h/\sqrt{2mE} = 0.123 \) nm, comparable with the spacing of atoms in a crystal. That is why low-energy electron diffraction is a standard way to determine the arrangement of atoms on a surface.

### Plane-Wave Normalization

A plane wave has \( \lvert\psi\rvert^2 \) constant, so its integral over the whole line diverges, and no particle can be in that state. Two conventions make plane waves usable. In **box normalization**, use \( e^{ikx}/\sqrt L \) on a length \( L \) with periodic boundary conditions, and let \( L \to\infty \) at the end. In **delta normalization**, use \( \psi_k = e^{ikx}/\sqrt{2\pi} \), for which

\[ \langle\psi_k\vert\psi_{k'}\rangle = \delta(k - k'). \]

In both cases ratios such as transmission probabilities come out independent of the convention.

### Wave Packet

A **wave packet** is a normalizable superposition of plane waves:

\[ \Psi(x,t) = \frac{1}{\sqrt{2\pi}}\int_{-\infty}^{\infty}\tilde\psi(k)\,e^{i(kx - \omega(k)t)}\,dk, \qquad \tilde\psi(k) = \frac{1}{\sqrt{2\pi}}\int_{-\infty}^{\infty}\Psi(x,0)\,e^{-ikx}\,dx . \]

The second formula is the Fourier transform of [Chapter 3](../03-differential-equations-fourier-hamiltonian/index.md), and it fixes the weights from the initial state. The waves reinforce where their phases agree and cancel elsewhere, producing a localized lump. Real particles in beams and accelerators are described this way.

**Worked example.** Give equal weight to all wave numbers within \( \Delta k/2 \) of \( k_0 \): \( \tilde\psi = 1/\sqrt{\Delta k} \) there, zero elsewhere. At \( t = 0 \),

\[ \Psi(x,0) = \sqrt{\frac{\Delta k}{2\pi}}\;e^{ik_0x}\,\frac{\sin(\Delta k\,x/2)}{\Delta k\,x/2}. \]

A carrier wave \( e^{ik_0x} \) sits under an envelope whose first zeros are at \( x = \pm 2\pi/\Delta k \). With \( \Delta k = 0.5 \text{ nm}^{-1} \) the central lobe is 25 nm wide. Doubling the range of wave numbers halves it: localization is bought with momentum spread.

### Phase and Group Velocity

Consider two nearby components. Their crests reinforce wherever the phase difference \( \Delta k\,x-\Delta\omega\,t \) is zero. Follow one such maximum for a time \( \Delta t \). It moves by \( (\Delta\omega/\Delta k)\Delta t \), even as individual crests move through it. Bringing the wave numbers closer turns that ratio into a derivative.

The **phase velocity** \( v_p = \omega/k \) is the speed of an individual crest. The **group velocity** \( v_g = d\omega/dk \), evaluated at \( k_0 \), is the speed of the envelope, and therefore of the particle's probable location. For a free matter wave \( v_p = \hbar k/2m \) while \( v_g = \hbar k/m = p/m \), the classical velocity. A 1 eV electron has \( v_g = 593 \) km/s and \( v_p = 297 \) km/s, so crests slide backward through the moving envelope. Only \( v_g \) affects position measurements.

### Gaussian Wave Packet

The **Gaussian wave packet** has a bell-shaped envelope:

\[ \Psi(x,0) = (2\pi\sigma_0^2)^{-1/4}\,\exp\!\left(-\frac{x^2}{4\sigma_0^2} + ik_0x\right). \]

Here \( \sigma_0 \) is the standard deviation of position. Its Fourier transform is again Gaussian, centered on \( k_0 \) with standard deviation \( 1/2\sigma_0 \). The integral for later times can be done exactly: the density stays Gaussian, centered at \( \hbar k_0t/m \).

### Wave Packet Spreading

Because \( v_g \) depends on \( k \), the components of a packet move at different speeds, and the packet widens. **Wave packet spreading** for the Gaussian follows

\[ \sigma(t) = \sigma_0\sqrt{1 + \left(\frac{\hbar t}{2m\sigma_0^2}\right)^2}. \]

An electron localized to \( \sigma_0 = 1 \) nm has a characteristic time \( 2m\sigma_0^2/\hbar = 17 \) fs, and after 1 ps it is 58 nm wide. A dust grain of \( 10^{-15} \) kg localized to 1 µm needs about \( 1.9\times10^7 \) s, some seven months, to widen by a factor of \( \sqrt2 \). Narrower packets spread faster, since they contain more momenta.

!!! mascot-thinking "Spreading Is Not Splitting"
    ![Fermi thinking](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    A packet 58 nm wide does not mean a 58 nm electron: every detection is still a single point-like event. What has grown is our range of possible outcomes, for the same reason a crowd of runners with different speeds stretches out.

#### Diagram: Gaussian Wave Packet Spreading

<iframe src="../../sims/gaussian-packet-spreading/main.html" width="100%" height="646px" scrolling="no"></iframe>

[Run the Gaussian Wave Packet Spreading MicroSim Fullscreen](../../sims/gaussian-packet-spreading/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Gaussian Wave Packet Spreading</summary>
Type: microsim
**sim-id:** gaussian-packet-spreading<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** calculate<br/>
**Learning Objective:** The learner will calculate the width of a free Gaussian electron packet at a given time from its initial width.

**Prerequisites:** wave packet, group velocity, standard deviation, spreading formula.

**Evidence of Mastery:** For three cases the learner enters the width before the motion runs; an entry is correct within 5%. Mastery is 3 of 3.

**Misconceptions:** (1) A packet keeps its shape. (2) A narrower packet spreads more slowly. (3) The phase velocity is the particle velocity.

**Instructional Rationale:** Calculation committed before the animation applies the formula and confronts the narrow-packet intuition.

**Content:** A plot of the real part of psi, its envelope and the density, with a marker on one crest and one on the envelope peak, and readouts of time, center and width.

| # | Initial width (nm) | Time (fs) | Width (nm) |
|---|---|---|---|
| 1 | 1.0 | 17.3 | 1.41 |
| 2 | 1.0 | 1000 | 57.9 |
| 3 | 2.0 | 1000 | 29.0 |

**Provenance:** Chapter section "Wave Packet Spreading"; values from the Rules.

**Rules:** sigma(t) = sigma0 sqrt(1 + (hbar t/(2 m sigma0²))²), m = 9.109e-31 kg. Center = v_g t; v_p = v_g/2. Initial width 0.5 to 3.0 nm, step 0.5, default 1.0. Kinetic energy 0.1 to 2.0 eV, step 0.1, default 1.0. The view follows the packet, and the time scale is slowed as needed.

**Learner Activity:**

1. The learner enters the predicted width for a case.
2. The learner runs time forward and watches the crest marker fall behind the envelope marker.
3. After the cases, the learner varies the initial width and compares late-time widths.

**Feedback:** Two attempts per case. Wrong: "First compute the characteristic time 2 m sigma0²/hbar, then use the square root formula." The value is shown after the second attempt; score out of 3.

**Starting State:** Case 1 at t = 0 with the question "How wide will it be?"

**Chapter Anchors:** Width 1 nm has characteristic time 17 fs and is 58 nm wide after 1 ps.
</details>

## Special Packets in an Oscillator

### Minimum-Uncertainty State

A **minimum-uncertainty state** satisfies \( \sigma_x\sigma_p = \hbar/2 \) exactly. Only Gaussian wavefunctions, possibly shifted and with a linear phase, do this. The free packet above is one at \( t = 0 \) only: \( \sigma_p \) stays fixed while \( \sigma_x \) grows. In an oscillator of the right width, the ground state is one at all times.

### Coherent State

A **coherent state** \( \lvert\alpha\rangle \) is an eigenstate of the lowering operator, \( \hat a\lvert\alpha\rangle = \alpha\lvert\alpha\rangle \), with \( \alpha \) any complex number. It is the oscillator ground state displaced in position and momentum:

\[ \lvert\alpha\rangle = e^{-\lvert\alpha\rvert^2/2}\sum_{n=0}^{\infty}\frac{\alpha^n}{\sqrt{n!}}\lvert n\rangle . \]

Its density is a Gaussian of fixed width \( \sigma_x = x_0/\sqrt2 \) that oscillates exactly like a classical particle, without spreading, since \( \alpha(t) = \alpha e^{-i\omega t} \). The number of quanta follows a Poisson distribution with mean and variance \( \lvert\alpha\rvert^2 \); for \( \alpha = 3 \) that is \( 9 \pm 3 \). The light of a stabilized laser is well described by a coherent state, and the \( \sqrt{\text{mean}} \) scatter in its photon count is the **shot noise** that limits many optical measurements.

### Squeezed State

A **squeezed state** has one quadrature (position or momentum, in suitable units) with less spread than the ground state and the other with correspondingly more:

\[ \sigma_x = \frac{x_0}{\sqrt2}e^{-r}, \qquad \sigma_p = \frac{\hbar}{\sqrt2\,x_0}e^{r}, \]

where \( r \) is the squeeze parameter. In an oscillator the widths exchange roles every quarter period. Squeezing does not beat the uncertainty principle; it moves the noise to the quantity you are not measuring. The LIGO gravitational-wave detectors use squeezed light for this purpose. LIGO began doing so in 2019, and a frequency-dependent version went into operation in May 2023 ([LIGO Laboratory, 23 October 2023](https://www.ligo.caltech.edu/news/ligo20231023)). This is quantum sensing in working service, treated further in [Chapter 17](../17-quantum-sensing-limits-methods/index.md).

#### Diagram: Coherent and Squeezed State Explorer

<iframe src="../../sims/coherent-squeezed-state-explorer/main.html" width="100%" height="629px" scrolling="no"></iframe>

[Run the Coherent and Squeezed State Explorer MicroSim Fullscreen](../../sims/coherent-squeezed-state-explorer/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Coherent and Squeezed State Explorer</summary>
Type: microsim
**sim-id:** coherent-squeezed-state-explorer<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Understand<br/>
**Bloom Verb:** contrast<br/>
**Learning Objective:** The learner will contrast how the position and momentum widths of coherent and squeezed states behave during one oscillator period.

**Prerequisites:** oscillator ground state, coherent state, squeezed state, uncertainty product, phase space.

**Evidence of Mastery:** The learner answers four prediction questions before animating; each is correct when it matches Content. Mastery is 3 of 4.

**Misconceptions:** (1) Squeezing reduces both uncertainties. (2) A coherent state spreads like a free packet. (3) A squeezed state keeps the same quadrature narrow at all times.

**Instructional Rationale:** Predicting then watching the density and the phase-space ellipse together makes the learner contrast the two behaviors.

**Content:** Position density and a phase-space ellipse.

| # | Question | Choices | Correct | Reason |
|---|---|---|---|---|
| 1 | Does a coherent state's width change in time? | yes, no | no | It is a displaced ground state |
| 2 | With r = 1, is the product of the widths below hbar/2? | yes, no | no | One shrinks by e, the other grows by e |
| 3 | A state starts narrow in x. After a quarter period it is | narrow in x, narrow in p, narrow in both | narrow in p | The ellipse rotates |
| 4 | How many times per period does the x width reach its minimum? | 1, 2, 4 | 2 | The ellipse looks the same after half a turn |

**Provenance:** Chapter sections "Coherent State" and "Squeezed State".

**Rules:** Units hbar = m = omega = 1. Center x = sqrt(2) A cos t, p = -sqrt(2) A sin t. Variance in x = (e^(-2r) cos² t + e^(2r) sin² t)/2; variance in p = (e^(2r) cos² t + e^(-2r) sin² t)/2. A: 0 to 4, step 0.5, default 2. r: 0 to 1.5, step 0.25, default 0.

**Learner Activity:**

1. The learner answers a question.
2. The learner animates one period with the matching r and checks the answer.

**Feedback:** One attempt per question, reason shown, score out of 4.

**Starting State:** r = 0, A = 2, paused, question 1.

**Chapter Anchors:** Coherent state width is constant; squeezed widths are scaled by e^(-r) and e^(r).
</details>

## Steps and Barriers

### Potential Step

A **potential step** is \( V = 0 \) for \( x < 0 \) and \( V = V_0 > 0 \) for \( x > 0 \). Send a wave of energy \( E \) from the left. A wave of definite energy describes a steady beam, and a packet built from such waves gives the time-dependent story. For \( E > V_0 \),

\[ \psi = \begin{cases} e^{ik_1x} + r\,e^{-ik_1x}, & x<0 \\ t\,e^{ik_2x}, & x>0 \end{cases} \qquad k_1 = \frac{\sqrt{2mE}}{\hbar},\quad k_2 = \frac{\sqrt{2m(E - V_0)}}{\hbar}. \]

At the step, all three exponentials equal one. Matching values gives \( 1+r=t \). Differentiating first gives \( ik_1(1-r)=ik_2t \), because the reflected wave travels to the left. Substitute \( t=1+r \) in the second equation to obtain \( r = (k_1 - k_2)/(k_1 + k_2) \) and \( t = 2k_1/(k_1 + k_2) \).

**Worked example.** An electron with \( E = 4 \) eV meets a step of \( V_0 = 3 \) eV. Then \( k_1 = 10.2 \text{ nm}^{-1} \) and \( k_2 = 5.12 \text{ nm}^{-1} \), so the wavelength doubles from 0.61 nm to 1.23 nm on crossing, with \( r = 1/3 \) and \( t = 4/3 \).

### Reflection and Transmission

The **reflection** coefficient \( R \) and **transmission** coefficient \( T \) are ratios of probability currents, reflected or transmitted to incident:

\[ R = \lvert r\rvert^2, \qquad T = \frac{k_2}{k_1}\lvert t\rvert^2 = \frac{4k_1k_2}{(k_1+k_2)^2}, \qquad R + T = 1. \]

The factor \( k_2/k_1 \) accounts for the change in speed. For \( E < V_0 \) the wave on the right is \( e^{-\kappa x} \), which carries no current, so \( R = 1 \), though the particle penetrates a distance of order \( 1/\kappa \).

**Worked example.** Let \( E = 4V_0/3 \). Then \( k_2/k_1 = \sqrt{1 - V_0/E} = 1/2 \), giving \( R = 1/9 \) and \( T = 8/9 \). A classical particle would pass every time. Running the step downward with the same wave numbers reflects the same fraction, so a particle can bounce off a drop.

!!! mascot-warning "Current, Not Amplitude"
    ![Fermi warning](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    Here \( \lvert t\rvert^2 = 16/9 \), which exceeds 1 and alarms people. It is a density in a region where the particle moves at half speed; multiply by \( k_2/k_1 \) before calling anything a probability.

## Tunneling

The step extends forever, so a growing exponential on its right would diverge. Now end the elevated region at a second edge. Over a finite distance both exponential solutions remain finite, and matching the wave at that edge generally requires both. Their relative phase allows a current through the barrier even though either exponential alone would carry zero current.

### Quantum Tunneling

**Quantum tunneling** is transmission through a region where \( E < V \). The wavefunction decays inside the region but is not zero at the far side if the region is finite, so a traveling wave of reduced amplitude emerges. The energy of the transmitted particle is unchanged, and it did not borrow energy to get over the top.

**Worked example.** For a thick barrier the transmission is dominated by the decay, \( T \approx 16\frac{E}{V_0}\left(1 - \frac{E}{V_0}\right)e^{-2\kappa a} \). An electron with \( E = 1 \) eV meeting \( V_0 = 4 \) eV has \( \kappa = 8.87 \text{ nm}^{-1} \). The results are:

| Width \( a \) (nm) | 0.3 | 0.5 | 1.0 |
|------|-----|-----|-----|
| \( T \) | \( 1.5\times10^{-2} \) | \( 4.2\times10^{-4} \) | \( 5.9\times10^{-8} \) |

Exponential sensitivity is the point. Flash memory writes and erases by using a voltage to make an insulating oxide effectively thinner, so that electrons tunnel through, and holds its data because without that voltage the rate is tiny. Tunnel diodes and Josephson junctions, the sensing element in SQUID magnetometers, rely on the same effect.

### Rectangular Barrier

The **rectangular barrier**, \( V = V_0 \) for \( 0 < x < a \) and zero elsewhere, can be solved exactly by matching at both faces:

\[ T = \left[1 + \frac{V_0^2\sinh^2\kappa a}{4E(V_0 - E)}\right]^{-1} \quad (E < V_0). \]

For \( E > V_0 \), replace \( \sinh^2\kappa a/(V_0 - E) \) by \( \sin^2 k_2a/(E - V_0) \). Then \( T = 1 \) whenever \( k_2a = n\pi \), and is otherwise less than 1 even though the particle has energy to spare.

### Alpha Decay

**Alpha decay**, explained by George Gamow and by Gurney and Condon in 1928, is tunneling out of a nucleus. The alpha particle is held by the nuclear force and faces a Coulomb barrier beyond the nuclear radius \( R \), extending to the radius \( b \) where the repulsion equals the decay energy \( Q \). For a smooth barrier, \( T \approx \exp\!\left(-2\int_R^b\kappa(r)\,dr\right) \), and the decay rate is \( T \) times the number of times per second the alpha strikes the barrier. Uranium-238 releases 4.270 MeV and has a half-life of 4.463 billion years ([Wikipedia](https://en.wikipedia.org/wiki/Uranium-238), read 23 December 2026). Polonium-212 releases 8.954 MeV and has a half-life of 294 ns ([Wikipedia](https://en.wikipedia.org/wiki/Decay_chain), read the same day). Twice the energy gives a rate about \( 10^{23} \) times larger.

A simple estimate with \( R = 1.2\,(A_d^{1/3} + 4^{1/3}) \) fm, where \( A_d \) is the mass number of the daughter, gives \( 4.6\times10^9 \) years for uranium and 63 ns for polonium. The agreement is rougher than it looks: changing the radius coefficient by 0.1 changes the uranium answer by a factor of 20 or more. What the model explains securely is the enormous range.

!!! mascot-tip "Estimate the Exponent First"
    ![Fermi giving a tip](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    Before computing any tunneling rate, evaluate \( 2\kappa a \) alone. It tells you the order of magnitude, and if it is near 1 or less, the thick-barrier formula is not valid and you need the exact one.

## Wells, Resonances and Periodicity

Lower the region between the two edges below the incoming energy. Now the wave accumulates phase as it crosses the region. Waves returning from the far edge can cancel the reflection from the near edge. The width of the region therefore matters even when the particle can travel classically throughout it.

### Scattering from a Square Well

**Scattering from a square well** of depth \( V_0 \) and width \( w \) with \( E > 0 \) follows from the barrier formula with \( V_0 \to -V_0 \):

\[ T = \left[1 + \frac{V_0^2\sin^2 k'w}{4E(E+V_0)}\right]^{-1}, \qquad k' = \frac{\sqrt{2m(E+V_0)}}{\hbar}. \]

Classically an attractive region never turns a particle back; quantum mechanically each edge reflects.

**Worked example.** Take the well of Chapter 5: \( V_0 = 10 \) eV, \( w = 1.0 \) nm. At \( E = 1 \) eV, \( T = 0.32 \), so about two electrons in three are reflected. As \( E \to 0 \), \( T \to 0 \).

### Transmission Resonance

A **transmission resonance** is an energy at which \( T \) peaks, here reaching 1. It occurs when \( k'w = n\pi \), a whole number of half wavelengths fitting inside. The waves reflected from the two edges then cancel, as in an antireflection coating. The resonant energies are

\[ E_n = \frac{n^2\pi^2\hbar^2}{2mw^2} - V_0 > 0, \]

the infinite-well levels measured from the bottom of the well.

**Worked example.** With \( \pi^2\hbar^2/2mw^2 = 0.376 \) eV, the first positive values come from \( n = 6, 7, 8 \): \( E = 3.54 \), 8.43 and 14.1 eV. Noble-gas atoms show a related effect, the Ramsauer-Townsend minimum, in which slow electrons pass through almost unscattered.

#### Diagram: Barrier and Well Transmission Explorer

<iframe src="../../sims/barrier-well-transmission-resonance/main.html" width="100%" height="593px" scrolling="no"></iframe>

[Run the Barrier and Well Transmission Explorer MicroSim Fullscreen](../../sims/barrier-well-transmission-resonance/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Barrier and Well Transmission Explorer</summary>
Type: microsim
**sim-id:** barrier-well-transmission-resonance<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** examine<br/>
**Learning Objective:** The learner will examine how transmission through a rectangular barrier or well depends on energy and width, identifying tunneling and resonance regimes.

**Template:** https://github.com/dmccreary/semiconductor-physics-course/tree/main/docs/sims/quantum-tunneling-explorer<br/>

**Prerequisites:** transmission coefficient, tunneling, rectangular barrier, square well scattering, resonance.

**Evidence of Mastery:** The learner answers four questions using the curve. Mastery is 3 of 4.

**Misconceptions:** (1) Above a barrier T is always 1. (2) Tunneled particles lose energy. (3) A well can never reflect.

**Instructional Rationale:** Locating features on the whole T(E) curve and linking each to the wavefunction is an analysis of regimes.

**Content:** The potential with the energy line, the real part of the stationary wavefunction from the exact matching solution, and a plot of T against E.

| # | Question | Correct | Reason |
|---|---|---|---|
| 1 | Barrier 4 eV, width 0.5 nm: is T = 1 at E = 4.5 eV? (yes, no) | no | T = 0.37 there |
| 2 | Same barrier: what is the lowest E above 4 eV with T = 1, within 0.1 eV? | 5.5 eV | A half wavelength fits in the barrier |
| 3 | Well 10 eV, width 1.0 nm: what is the lowest positive resonance, within 0.1 eV? | 3.5 eV | Six half wavelengths fit |
| 4 | Does the transmitted wave below the barrier top have a longer wavelength than the incident one? (yes, no) | no | The energy is unchanged |

**Provenance:** Chapter sections "Rectangular Barrier" and "Scattering from a Square Well"; values from the Rules for an electron.

**Rules:** Exact T: for E < V, T = 1/(1 + V² sinh²(kappa w)/(4E(V - E))); for E > V, T = 1/(1 + V² sin²(k w)/(4E(E - V))); at E = V, T = 1/(1 + m w² V/(2 hbar²)). V is positive for a barrier and negative for a well. Height or depth: 1 to 10 eV, step 1, default 4. Width: 0.1 to 1.0 nm, step 0.1, default 0.5. E: 0.05 to 12.00 eV, step 0.05, default 1.00.

**Learner Activity:**

1. The learner predicts the answer to question 1, then moves the energy to check.
2. The learner searches the curve for the two resonances.
3. The learner compares wavelengths on the two sides below the barrier top.

**Feedback:** One attempt for yes/no, two for numeric answers. The reason from the table is shown; score out of 4.

**Starting State:** Barrier, 4 eV, 0.5 nm, E = 1 eV, curve hidden until question 1 is answered.

**Chapter Anchors:** Resonances at 5.50 eV (barrier) and 3.54 eV (well).
</details>

### Resonance Lifetime

A sharp resonance marks a **quasi-bound state**: the particle rattles inside for many round trips before leaving. If \( T(E) \) or the decay spectrum has a peak of full width \( \Gamma \) at half maximum, the **resonance lifetime** is

\[ \tau = \frac{\hbar}{\Gamma}. \]

A width of 10 meV corresponds to 66 fs. The relation holds for narrow, isolated peaks; the broad maxima of a single square well are only loosely lifetimes. Double-barrier semiconductor structures make sharp resonances on purpose, for resonant tunneling diodes, and alpha decay is the extreme case of an immensely long-lived, immensely narrow resonance.

### Scattering Matrix

For any localized potential, the outgoing amplitudes \( (B, C) \) depend linearly on the incoming ones \( (A, D) \), with \( A, B \) on the left and \( C, D \) on the right. The **scattering matrix** (S-matrix) records that dependence:

\[ \begin{pmatrix} B\\ C\end{pmatrix} = \begin{pmatrix} r & t'\\ t & r'\end{pmatrix}\begin{pmatrix} A\\ D\end{pmatrix}. \]

When the potential is the same far to the left and right, conservation of probability makes this matrix **unitary**, so \( \lvert r\rvert^2 + \lvert t\rvert^2 = 1 \). For the delta well of Chapter 5, \( t = ik/(ik + \kappa_0) \) and \( T = 1/(1 + \lvert E_b\rvert/E) \), where \( E_b \) is the bound energy. The pole of \( t \) at \( k = i\kappa_0 \) is exactly that bound state: scattering data carry information about binding.

### Periodic Potential

A **periodic potential** repeats, \( V(x + d) = V(x) \), as for an electron in a crystal. **Bloch's theorem** says the eigenfunctions can be chosen so that \( \psi(x + d) = e^{iqd}\psi(x) \) with real \( q \): the density has the period of the lattice. For repulsive delta barriers of strength \( \alpha \) spaced \( d \) apart, the Kronig-Penney model, matching across one cell gives

\[ \cos qd = \cos kd + P\,\frac{\sin kd}{kd}, \qquad P = \frac{m\alpha d}{\hbar^2}, \quad E = \frac{\hbar^2k^2}{2m}. \]

The left side lies between \( -1 \) and \( 1 \). Energies where the right side falls outside that range have no solution: they form **band gaps**. The allowed ranges are **energy bands**.

**Worked example.** Take \( d = 0.50 \) nm and \( P = 3\pi/2 \). Solving for where the right side equals \( \pm1 \):

| Band | Range of \( kd/\pi \) | Energy (eV) |
|------|------|-------------|
| 1 | 0.716 to 1 | 0.77 to 1.50 |
| 2 | 1.5 to 2 | 3.38 to 6.02 |
| 3 | 2.36 to 3 | 8.38 to 13.5 |

Gaps narrow as energy rises, because a fast particle barely notices the barriers. Whether the highest occupied band is full or partly full decides whether a solid insulates or conducts, and a modest gap makes a semiconductor. [Chapter 16](../16-quantum-mechanics-at-work/index.md) builds transistors, LEDs and solar cells on this.

!!! mascot-encourage "From One Cell to a Crystal"
    ![Fermi encouraging you](../../img/mascot/encouraging.png){ class="mascot-admonition-img" }
    Jumping from a single barrier to endlessly many feels like a big step, but you only match one cell and let Bloch's phase handle the rest. If it blurs, redo the delta-well slope condition from Chapter 5 and add the phase.

#### Diagram: Kronig-Penney Band Finder

<iframe src="../../sims/kronig-penney-band-finder/main.html" width="100%" height="576px" scrolling="no"></iframe>

[Run the Kronig-Penney Band Finder MicroSim Fullscreen](../../sims/kronig-penney-band-finder/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Kronig-Penney Band Finder</summary>
Type: microsim
**sim-id:** kronig-penney-band-finder<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** examine<br/>
**Learning Objective:** The learner will examine how allowed bands and gaps arise from the Kronig-Penney condition as barrier strength changes.

**Template:** https://github.com/dmccreary/semiconductor-physics-course/tree/main/docs/sims/ek-band-structure-explorer<br/>

**Prerequisites:** Bloch's theorem, energy band, band gap, Kronig-Penney condition.

**Evidence of Mastery:** The learner classifies six values of kd/pi as allowed or forbidden at P = 3 pi/2 before the shading is shown. Mastery is 5 of 6.

**Misconceptions:** (1) Gaps are places in space. (2) Every energy above the barriers is allowed. (3) Stronger barriers widen the bands.

**Instructional Rationale:** Deciding from the curve whether it lies within plus or minus 1 examines the structure of the condition.

**Content:** The right side of the condition plotted against kd/pi with lines at plus and minus 1, and a band diagram of E against energy range.

| # | kd/pi | Answer | Reason |
|---|---|---|---|
| 1 | 0.50 | forbidden | Right side is 3.0, above 1 |
| 2 | 0.90 | allowed | Right side is -0.44 |
| 3 | 1.25 | forbidden | Right side is below -1 |
| 4 | 1.75 | allowed | Right side is within range |
| 5 | 2.20 | forbidden | Right side is above 1 |
| 6 | 2.70 | allowed | Right side is within range |

**Provenance:** Chapter section "Periodic Potential"; values from the Rules.

**Rules:** f(z) = cos z + P sin z/z with z = kd. Allowed if the absolute value of f is <= 1. P in exploration: 0 to 10, step 0.1, default 4.7. The six items use P = 3 pi/2 = 4.712 exactly. kd/pi runs from 0 to 4.

**Learner Activity:**

1. The learner classifies the six values.
2. The shading of bands appears.
3. The learner changes P from 0 to 10 and watches gaps open and bands narrow.

**Feedback:** One attempt each, reason shown, score out of 6.

**Starting State:** The curve without shading, item 1, question "Is there a state at this energy?"

**Chapter Anchors:** With d = 0.50 nm and P = 3 pi/2 the bands are kd/pi from 0.716 to 1, 1.5 to 2 and 2.36 to 3.
</details>

## Key Takeaways

- Free-particle plane waves are not normalizable; physical states are packets, which move at the group velocity and spread.
- Gaussians minimize \( \sigma_x\sigma_p \); coherent states oscillate without spreading, and squeezed states trade noise between quadratures.
- Reflection and transmission are ratios of currents. Waves reflect from any change in potential, up or down.
- Tunneling probability falls roughly as \( e^{-2\kappa a} \), which explains both device behavior and the huge range of alpha-decay half-lives.
- Resonances occur where waves fit inside a region; their widths give lifetimes, and the S-matrix links scattering to bound states.
- Periodicity produces energy bands and gaps.

!!! mascot-celebration "Through the Wall"
    ![Fermi celebrating](../../img/mascot/celebration.png){ class="mascot-admonition-img" }
    You can now compute transmission through steps, barriers and wells and explain why crystals have band gaps. That finishes one-dimensional wave mechanics, and the math checks out.

[Next: Hilbert Space, Operators, and Uncertainty](../07-hilbert-space-operators-uncertainty/index.md)

[See Annotated References](./references.md)
