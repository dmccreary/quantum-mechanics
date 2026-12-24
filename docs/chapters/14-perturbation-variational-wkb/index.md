---
title: "Perturbation, Variational, and WKB Methods"
description: "Perturbation theory, the variational and WKB methods, and the fine, hyperfine, Zeeman and Stark splittings of atoms."
generated_by: claude skill chapter-content-generator
date: "2026-12-23 21:01:32"
version: 1.11
---

# Perturbation, Variational, and WKB Methods

## Summary

This chapter develops time-independent approximation methods and applies them to fine structure, hyperfine structure, and the Zeeman and Stark effects. Students will be able to choose a method and judge its error.

## Concepts Covered

<details markdown="1">
<summary>19 concepts and their impact scores</summary>

| Concept | Concept Impact Score |
|---------|-----------------------|
| Perturbation Expansion | 126 |
| Nondegenerate Perturbation | 24 |
| Second-Order Energy Correction | 1 |
| Degenerate Perturbation Theory | 16 |
| Relativistic Kinetic Correction | 6 |
| Spin-Orbit Coupling | 6 |
| Fine Structure | 5 |
| Hyperfine Structure | 4 |
| Zeeman Effect | 3 |
| Stark Effect | 6 |
| Variational Principle | 11 |
| Trial Wavefunction | 3 |
| Helium Ground State Estimate | 1 |
| Hydrogen Molecule Ion | 1 |
| WKB Approximation | 4 |
| WKB Quantization Condition | 1 |
| WKB Tunneling Rate | 2 |
| Adiabatic Theorem | 4 |
| Berry Phase | 1 |

</details>

## Prerequisites

This chapter builds on concepts from:

- [Chapter 2: Complex Numbers, Probability, and Linear Algebra](../02-complex-numbers-probability-linear-algebra/index.md)
- [Chapter 3: Differential Equations, Fourier Analysis, and Hamiltonian Mechanics](../03-differential-equations-fourier-hamiltonian/index.md)
- [Chapter 4: The Wavefunction and the Schrödinger Equation](../04-wavefunction-schrodinger-equation/index.md)
- [Chapter 5: Bound States and the Harmonic Oscillator](../05-bound-states-harmonic-oscillator/index.md)
- [Chapter 6: Wave Packets, Scattering, and Tunneling](../06-wave-packets-scattering-tunneling/index.md)
- [Chapter 7: Hilbert Space, Operators, and Uncertainty](../07-hilbert-space-operators-uncertainty/index.md)
- [Chapter 8: Measurement, Time Evolution, and Symmetry](../08-measurement-time-evolution-symmetry/index.md)
- [Chapter 9: Three Dimensions and the Hydrogen Atom](../09-three-dimensions-hydrogen-atom/index.md)
- [Chapter 10: Angular Momentum and Spin](../10-angular-momentum-spin/index.md)
- [Chapter 11: Two-State Systems and Magnetic Resonance](../11-two-state-systems-magnetic-resonance/index.md)
- [Chapter 12: Identical Particles and Atomic Structure](../12-identical-particles-atomic-structure/index.md)

---

!!! mascot-welcome "Nearly Solvable"
    ![Fermi waving welcome](../../img/mascot/welcome.png){ class="mascot-admonition-img" }
    Fellow investigators, exact solutions ran out some time ago, and almost every real system from here on has to be estimated. These methods give the fine structure of atoms, the frequency that defines the second and the physics of a tunneling microscope. The skill is not only getting a number but knowing how wrong it can be. But does the math check out?

Three families of approximation cover most of time-independent quantum mechanics. Perturbation theory starts from a solved problem nearby. The variational method guesses a state and improves it. The WKB method exploits potentials that change slowly. Time dependence that is slow is treated at the end; fast time dependence belongs to [Chapter 15](../15-transitions-radiation-scattering/index.md).

## Perturbation Theory

Return to the avoided crossing of Chapter 11. A coupling of 1 meV barely mixes two levels separated by 1 eV, yet the same coupling can completely change the eigenvectors at a crossing. Compare the coupling with the spacing of the levels it connects. That comparison will explain when we need a separate method for degenerate states.

### Perturbation Expansion

Write \( \hat{H} = \hat{H}_0 + \lambda\hat{H}' \), where \( \hat{H}_0|n^{(0)}\rangle = E_n^{(0)}|n^{(0)}\rangle \) is solved and the extra term is small. The **perturbation expansion** assumes that energies and states are power series in the bookkeeping parameter \( \lambda \):

\[ E_n = E_n^{(0)} + \lambda E_n^{(1)} + \lambda^2 E_n^{(2)} + \cdots, \qquad |n\rangle = |n^{(0)}\rangle + \lambda|n^{(1)}\rangle + \cdots. \]

Substituting into \( \hat{H}|n\rangle = E_n|n\rangle \) and collecting powers of \( \lambda \) gives a hierarchy. The first order equation is

\[ (\hat{H}_0 - E_n^{(0)})|n^{(1)}\rangle = (E_n^{(1)} - \hat{H}')|n^{(0)}\rangle. \]

"Small" means that matrix elements of \( \hat{H}' \) are much smaller than the spacings between the unperturbed levels they connect. The series need not converge; even when it diverges, its first few terms are often excellent.

**Worked example.** For the two-level Hamiltonian of [Chapter 11](../11-two-state-systems-magnetic-resonance/index.md), \( H_0 = \mathrm{diag}(\varepsilon/2, -\varepsilon/2) \) and \( H' = V\sigma_x \), the exact upper energy expands as

\[ \sqrt{\tfrac{\varepsilon^2}{4} + V^2} = \frac{\varepsilon}{2} + \frac{V^2}{\varepsilon} - \frac{V^4}{\varepsilon^3} + \cdots. \]

The expansion parameter is \( V/\varepsilon \), and the series converges only for \( |2V/\varepsilon| < 1 \). For \( \varepsilon = 6 \), \( V = 1 \): \( 3 + 0.1667 - 0.0046 = 3.1620 \), against the exact 3.1623.

### Nondegenerate Perturbation

For a level with no degeneracy, **nondegenerate perturbation** theory follows from taking inner products of the first order equation. Since \( \hat H_0 \) is Hermitian, taking the adjoint of its eigenvalue equation gives \( \langle n^{(0)}|\hat H_0=E_n^{(0)}\langle n^{(0)}| \). Multiply the first-order equation from the left by this bra. The two terms on the left cancel for any \( |n^{(1)}\rangle \). On the right the unperturbed state's norm is one, leaving

\[ E_n^{(1)} = \langle n^{(0)}|\hat{H}'|n^{(0)}\rangle. \]

The first order energy is the expectation value of the perturbation in the unperturbed state. Projecting onto another state \( \langle m^{(0)}| \) gives the correction to the state,

\[ |n^{(1)}\rangle = \sum_{m\ne n}\frac{\langle m^{(0)}|\hat{H}'|n^{(0)}\rangle}{E_n^{(0)} - E_m^{(0)}}\,|m^{(0)}\rangle. \]

**Worked example.** Add \( \lambda x^4 \) to the harmonic oscillator. In the ground state \( \langle x^2\rangle = \hbar/2m\omega \), and for a Gaussian \( \langle x^4\rangle = 3\langle x^2\rangle^2 \), so \( E_0^{(1)} = 3\lambda\hbar^2/4m^2\omega^2 \). In units \( \hbar = m = \omega = 1 \) with \( \lambda = 0.1 \), first order gives 0.575 and numerical diagonalization gives 0.559: a 3% error. With \( \lambda = 0.01 \) the values are 0.5075 and 0.5073.

### Second-Order Energy Correction

Carrying the hierarchy one step further gives the **second-order energy correction**,

\[ E_n^{(2)} = \sum_{m\ne n}\frac{|\langle m^{(0)}|\hat{H}'|n^{(0)}\rangle|^2}{E_n^{(0)} - E_m^{(0)}}. \]

For the ground state every denominator is negative, so \( E_0^{(2)} \le 0 \). Coupled levels repel. For an oscillator pushed by a constant force, \( \hat{H}' = -F\hat{x} \), only \( m = 1 \) contributes, \( |\langle 1|x|0\rangle|^2 = \hbar/2m\omega \), and \( E_0^{(2)} = -F^2/2m\omega^2 \). Completing the square shows this is exact. For the \( x^4 \) example the second order term is \( -\tfrac{21}{8}\lambda^2 = -0.026 \) at \( \lambda = 0.1 \), giving 0.549: closer to 0.559, but it overshoots.

!!! mascot-tip "Estimate the Error"
    ![Fermi giving a tip](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    Use the first neglected term as your error bar, and check the ratio of coupling to level spacing before computing anything. If that ratio is near 1, choose another method.

### Degenerate Perturbation Theory

If several states share \( E_n^{(0)} \), the denominators above vanish. Any combination of them is an equally good unperturbed state, and the perturbation picks out particular ones. **Degenerate perturbation theory** says: form the matrix \( W_{ij} = \langle i|\hat{H}'|j\rangle \) within the degenerate subspace and diagonalize it. Its eigenvalues are the first order shifts, and its eigenvectors are the correct starting states. If some other Hermitian operator commutes with both \( \hat{H}_0 \) and \( \hat{H}' \) and has distinct values on the degenerate states, its eigenstates already diagonalize \( W \), with no work at all.

**Worked example.** A two-dimensional isotropic oscillator has a doubly degenerate first excited level, \( |10\rangle \) and \( |01\rangle \), at \( 2\hbar\omega \). Add \( H' = \lambda xy \). The diagonal elements vanish and \( \langle 10|xy|01\rangle = \hbar/2m\omega \). The eigenvalues of \( W \) are \( \pm\lambda\hbar/2m\omega \), with eigenstates \( (|10\rangle \pm |01\rangle)/\sqrt2 \), the excitations along the diagonals of the plane. Rotating coordinates by \( 45^\circ \) solves the problem exactly and agrees to this order.

## Atoms in Detail

The Coulomb solution of [Chapter 9](../09-three-dimensions-hydrogen-atom/index.md) omits effects smaller by about \( \alpha^2 \), where \( \alpha = e^2/4\pi\epsilon_0\hbar c \approx 1/137 \) is the **fine-structure constant**.

### Relativistic Kinetic Correction

Expanding the relativistic energy \( \sqrt{p^2c^2 + m^2c^4} - mc^2 \) gives \( p^2/2m - p^4/8m^3c^2 \). The second term is the **relativistic kinetic correction**. Using \( \hat{p}^2|n\rangle = 2m(E_n - V)|n\rangle \) and known averages of \( 1/r \) and \( 1/r^2 \),

\[ E_{\text{rel}} = -\frac{E_n^2}{2mc^2}\left[\frac{4n}{l+\frac12} - 3\right]. \]

The degenerate states of given \( n \) are not mixed, because \( p^4 \) commutes with \( \hat{L}^2 \) and \( \hat{L}_z \). For the hydrogen ground state the shift is \( -0.91 \) meV.

### Spin-Orbit Coupling

In the electron's rest frame the orbiting proton produces a magnetic field that acts on the electron's moment. Including the relativistic (Thomas precession) factor of one half, **spin-orbit coupling** is

\[ \hat{H}_{\text{so}} = \frac{1}{2m^2c^2}\,\frac1r\frac{dV}{dr}\,\hat{\mathbf{L}}\cdot\hat{\mathbf{S}}. \]

It is diagonal in the \( |n\,l\,j\,m_j\rangle \) basis of [Chapter 10](../10-angular-momentum-spin/index.md), which is therefore the correct degenerate basis. It grows steeply with nuclear charge, so it is a minor correction in hydrogen and a major one in heavy atoms and in semiconductors.

### Fine Structure

Adding the relativistic and spin-orbit terms (with a further contact term for \( l = 0 \)) gives the **fine structure**, which depends only on \( n \) and \( j \):

\[ E_{nj} = -\frac{13.6\ \text{eV}}{n^2}\left[1 + \frac{\alpha^2}{n^2}\left(\frac{n}{j+\frac12} - \frac34\right)\right]. \]

For \( n = 2 \) the \( j = 3/2 \) level lies above \( j = 1/2 \) by \( 45\ \mu \)eV, or 10.9 GHz. The \( 2s_{1/2} \) and \( 2p_{1/2} \) states remain degenerate in this formula; a small measured splitting between them, the **Lamb shift**, comes from quantum electrodynamics.

### Hyperfine Structure

The proton has its own magnetic moment, roughly 660 times weaker than the electron's. Its interaction with the electron, the **hyperfine structure**, couples nuclear spin \( \mathbf{I} \) to electron angular momentum, so the good quantum number is \( F \) with \( \mathbf{F} = \mathbf{J} + \mathbf{I} \). In the hydrogen ground state the singlet and triplet of Chapter 10 are split by 5.87 µeV, emitting at 1420.405752 MHz, the 21 cm line used to map galactic hydrogen ([Wikipedia: Hydrogen line](https://en.wikipedia.org/wiki/Hydrogen_line), read 2026-12-23). The corresponding splitting in cesium-133 defines the SI second: exactly 9,192,631,770 Hz ([BIPM](https://www.bipm.org/en/si-base-units/second), read 2026-12-23).

### Zeeman Effect

An external field splits levels: the **Zeeman effect**, with \( \hat{H}_Z = \mu_B B(\hat{L}_z + 2\hat{S}_z)/\hbar \). Which basis is correct depends on size. In a **weak field** (compared with fine structure), \( j, m_j \) remain good and

\[ E_Z = g_J\,\mu_B B\,m_j, \qquad g_J = 1 + \frac{j(j+1) + s(s+1) - l(l+1)}{2j(j+1)}. \]

This **Landé g-factor** is 2 for \( 2s_{1/2} \), 2/3 for \( 2p_{1/2} \) and 4/3 for \( 2p_{3/2} \), so spectral lines split unevenly. In a **strong field** (the Paschen-Back limit) \( \mathbf{L} \) and \( \mathbf{S} \) decouple and \( E_Z = \mu_B B(m_l + 2m_s) \). For hydrogen \( n=2 \) the crossover, where \( \mu_B B \) equals the 45 µeV fine structure, is about 0.8 T.

### Stark Effect

An electric field \( \mathcal{E} \) adds \( H' = e\mathcal{E}z \), producing the **Stark effect**. The ground state of hydrogen has definite parity, so \( \langle z\rangle = 0 \) and the shift is second order, \( -\tfrac12\alpha_p\mathcal{E}^2 \), with polarizability \( \alpha_p = \tfrac92(4\pi\epsilon_0)a_0^3 \). At \( 10^7 \) V/m it is only \( -2.3\times10^{-8} \) eV. The \( n = 2 \) level behaves differently: \( 2s \) and \( 2p \) with \( m = 0 \) are degenerate and \( \langle 200|z|210\rangle = -3a_0 \), so the shifts are linear, \( \pm 3ea_0\mathcal{E} = \pm 1.6 \) meV at the same field, while \( m = \pm1 \) are unshifted at first order.

| Splitting in hydrogen | Cause | Typical size |
|-----------------------|-------|--------------|
| Gross structure | Coulomb attraction | eV |
| Fine structure | Relativity and spin-orbit | \( 10^{-5} \) to \( 10^{-4} \) eV |
| Lamb shift | Quantum electrodynamics | \( 10^{-6} \) eV |
| Hyperfine | Nuclear moment | \( 10^{-6} \) eV |
| Zeeman at 1 T | External magnetic field | \( 10^{-4} \) eV |

!!! mascot-warning "Check Degeneracy First"
    ![Fermi warning you](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    The most common error in this chapter is using the nondegenerate formula on a degenerate level and then dividing by zero, or worse, silently skipping the offending terms. List every state with the same unperturbed energy before you start.

## The Variational Method

Suppose two trial states give energies of \( -11 \) eV and \( -12 \) eV for the same Hamiltonian. If both estimates are upper bounds, the true ground energy must be at or below \( -12 \) eV. We can choose the tighter bound without knowing the exact answer. Why does a trial state give a bound in the first place?

### Variational Principle

Expand any normalized state in exact eigenstates, \( |\psi\rangle = \sum c_n|n\rangle \). Then \( \langle\psi|\hat{H}|\psi\rangle = \sum|c_n|^2E_n \ge E_0 \). This is the **variational principle**: every trial state gives an upper bound on the ground energy. No small parameter is required. The bound also tells you which of two guesses is better, the lower one. It applies to an excited state only if the trial is orthogonal to all states below it.

### Trial Wavefunction

A **trial wavefunction** \( \psi_\beta \) is a guess with adjustable parameters. Minimize \( E(\beta) = \langle H\rangle \) over them. A good trial respects the boundary conditions, symmetry and node count of the true state. For example, try a Gaussian \( e^{-\beta r^2} \) on hydrogen. Minimizing gives \( E = -(8/3\pi)\times13.6 = -11.5 \) eV, 15% above the exact \( -13.6 \) eV, because the Gaussian lacks the cusp at the nucleus and decays too fast. The energy error is second order in the wavefunction error, so energies are far better than the state or other expectation values computed from it.

### Helium Ground State Estimate

The **helium ground state estimate** uses the product of two hydrogen-like \( 1s \) orbitals with an effective charge \( Z \) as parameter. Each electron partly screens the nucleus from the other. The energy is

\[ E(Z) = \left(-2Z^2 + \tfrac{27}{4}Z\right)\times13.6\ \text{eV}, \]

minimized at \( Z = 27/16 = 1.69 \), giving \( -77.5 \) eV. First order perturbation theory (\( Z = 2 \)) gives \( -74.8 \) eV. The measured value is \( -79.0 \) eV, so one physical parameter reduces the error from 5% to 2%.

### Hydrogen Molecule Ion

The **hydrogen molecule ion** H₂⁺ is one electron bound to two protons. In the **Born-Oppenheimer approximation** the heavy protons are held at separation \( R \). The trial state is \( \psi \propto \phi_{1s}(r_A) + \phi_{1s}(r_B) \), and \( E(R) \), including proton repulsion, has a minimum: a bond. This simple trial gives a binding energy of 1.76 eV at \( R = 2.49\,a_0 \). Accurate calculation gives 2.79 eV at \( 2.00\,a_0 \). The bound is respected, and the sizeable error shows that the atomic orbitals need to contract and polarize as the protons approach.

#### Diagram: Variational Trial Wavefunction Tuner

<iframe src="../../sims/variational-trial-wavefunction-tuner/main.html" width="100%" height="583px" scrolling="no"></iframe>

[Run the Variational Trial Wavefunction Tuner MicroSim Fullscreen](../../sims/variational-trial-wavefunction-tuner/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Variational Trial Wavefunction Tuner</summary>
Type: microsim
**sim-id:** variational-trial-wavefunction-tuner<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Evaluate<br/>
**Bloom Verb:** judge<br/>
**Learning Objective:** The learner will judge which trial wavefunction gives the best ground-state bound for the quartic oscillator and estimate its remaining error.

**Prerequisites:** variational principle, trial wavefunction, upper bound, harmonic oscillator (defined above).

**Evidence of Mastery:** The learner minimizes each of two trial families, then answers three judgment questions. Mastery is 3 of 3.

**Misconceptions:** (1) A variational energy can fall below the true ground energy. (2) A better-looking shape always means a lower energy. (3) The state is as accurate as the energy.

**Instructional Rationale:** Judging bounds against each other is an Evaluate task that needs committed comparisons.

**Content:** Potential V = x²/2 + 0.1 x⁴ (units ħ = m = ω = 1), the trial curve, the numerically exact ground state hidden until the end, and E(β). Families: A, Gaussian exp(-βx²); B, Lorentzian 1/(1 + βx²)². Questions: (1) Which family gives the lower minimum? Answer: A. (2) Can either family give less than 0.559? Answer: no, by the variational principle. (3) Is the Gaussian minimum within 1% of 0.559? Answer: yes, it is about 0.560.

**Provenance:** Chapter sections "Variational Principle" and "Trial Wavefunction"; exact value from the chapter's numerical diagonalization.

**Rules:** Family A: E(β) = β/2 + 1/(8β) + 3·0.1/(16β²). Family B: E computed by numerical integration of ∫(ψ'²/2 + Vψ²)dx / ∫ψ²dx on x from -20 to 20; B's x⁴ integral converges because ψ² falls as x^-8. β from 0.1 to 2.0, step 0.01, default 0.5 for both.

**Learner Activity:**

1. The learner adjusts β for family A to find the minimum.
2. The learner repeats for family B.
3. The learner answers the three questions; then the exact curve and energy appear.

**Feedback:** One attempt per question, fixed order. Correct: "Correct". Incorrect: "The variational energy is always an upper bound; compare the two minima." Score out of 3.

**Starting State:** Family A at β = 0.5 showing E = 0.575: "Can you do better?"

**Chapter Anchors:** Exact energy 0.559; first order perturbation theory 0.575 equals the Gaussian at β = 0.5.
</details>

## Semiclassical and Slow Changes

There are two different comparisons ahead. For a particle moving through a fixed potential, ask how much the local wavelength changes over one wavelength. For a Hamiltonian that changes in time, ask whether the system can follow a changing eigenstate. A potential can be perfectly static and still have a spatial edge too abrupt for the first approximation.

### WKB Approximation

If the potential changes little over one wavelength, the wavefunction is nearly a plane wave with a slowly varying local momentum \( p(x) = \sqrt{2m(E - V(x))} \). The **WKB approximation** (Wentzel, Kramers, Brillouin) is

\[ \psi(x) \approx \frac{C_\pm}{\sqrt{p(x)}}\exp\left[\pm\frac{i}{\hbar}\int p(x)\,dx\right]. \]

The \( 1/\sqrt p \) factor says the particle is less likely to be found where it moves fast. In forbidden regions \( p \) is imaginary and the solutions grow or decay. Validity requires \( |d\lambda/dx| \ll 2\pi \), where \( \lambda = h/p \); it fails at **turning points**, where \( p = 0 \), and connection formulas built from Airy functions join the two sides.

### WKB Quantization Condition

Matching across two soft turning points yields the **WKB quantization condition**,

\[ \int_{x_1}^{x_2} p(x)\,dx = \left(n+\tfrac12\right)\pi\hbar, \qquad n = 0, 1, 2, \ldots, \]

which is exact for the harmonic oscillator. Each hard wall changes the \( \tfrac14 \) phase contributed by a soft turning point. For a particle bouncing on a perfect floor under gravity, one hard wall and one soft point give \( \int p\,dx = (n - \tfrac14)\pi\hbar \), \( n = 1, 2, \ldots \), and

\[ E_n = \left[\tfrac{3\pi}{2}\left(n - \tfrac14\right)\right]^{2/3}\left(\frac{mg^2\hbar^2}{2}\right)^{1/3}. \]

For a neutron, \( n = 1 \) gives 1.40 peV against the exact Airy-function value 1.41 peV.

### WKB Tunneling Rate

Through a forbidden region the amplitude decays, giving the transmission probability

\[ T \approx \exp\left[-\frac{2}{\hbar}\int_{x_1}^{x_2}\sqrt{2m(V(x) - E)}\,dx\right]. \]

For a trapped particle, the **WKB tunneling rate** is the number of barrier hits per second times \( T \). Because the dependence is exponential, modest changes in barrier width or height change rates by orders of magnitude: this explains the enormous range of alpha-decay half-lives. In a scanning tunneling microscope with a 4.5 eV barrier, \( \kappa = \sqrt{2m(V-E)}/\hbar = 10.9 \) nm⁻¹, so moving the tip 0.1 nm closer multiplies the current by about 9. That sensitivity is what resolves single atoms. The formula refines the rectangular barrier of [Chapter 6](../06-wave-packets-scattering-tunneling/index.md) and drops its prefactor.

### Adiabatic Theorem

The **adiabatic theorem** says that if \( \hat{H}(t) \) changes slowly enough, a system starting in the \( n \)th eigenstate stays in the instantaneous \( n \)th eigenstate, provided that level stays separated from others. "Slowly" means compared with \( \hbar \) divided by the gap. At an avoided crossing swept at rate \( \alpha = d\varepsilon/dt \), the probability of jumping across the gap is given by the **Landau-Zener formula**, \( P = \exp(-2\pi V^2/\hbar\alpha) \). With \( V = 1 \) µeV and \( \alpha = 10 \) µeV/ns, \( P = 0.38 \); ten times slower, \( P < 10^{-4} \).

### Berry Phase

Carry the parameters of \( \hat{H} \) slowly around a closed loop. The state returns to itself multiplied by the expected dynamical phase \( -\frac1\hbar\int E_n\,dt \) and by an extra **Berry phase** that depends only on the geometry of the loop, not on how fast it was traversed. For a spin one-half following a magnetic field whose direction traces a loop subtending solid angle \( \Omega \), the Berry phase of the aligned state is \( -\Omega/2 \). A field precessing on a cone of half-angle \( 60^\circ \) has \( \Omega = 2\pi(1-\cos 60^\circ) = \pi \), so the phase is \( -\pi/2 \). The Aharonov-Bohm phase of Chapter 11 is a special case.

!!! mascot-thinking "Geometry in the Phase"
    ![Fermi thinking](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    A phase that records the shape of a path and ignores the schedule is a new kind of memory. It appears in molecules, solids and proposals for error-resistant control, wherever parameters are cycled slowly.

#### Diagram: WKB Phase Area Quantization

<iframe src="../../sims/wkb-phase-area-quantization/main.html" width="100%" height="625px" scrolling="no"></iframe>

[Run the WKB Phase Area Quantization MicroSim Fullscreen](../../sims/wkb-phase-area-quantization/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>WKB Phase Area Quantization</summary>
Type: microsim
**sim-id:** wkb-phase-area-quantization<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** solve<br/>
**Learning Objective:** The learner will solve for bound energies by adjusting E until the classical phase-space integral meets the WKB condition.

**Prerequisites:** local momentum, turning points, WKB quantization condition (defined above).

**Evidence of Mastery:** For three targets the learner sets E so that the integral matches; correct within 1 percent of the model energy. Mastery is 3 of 3.

**Misconceptions:** (1) The right-hand side is nπħ for every well. (2) Levels are equally spaced in every potential.

**Instructional Rationale:** Solving by adjusting the energy makes the integral condition operational.

**Content:** Potential with turning points, the closed curve p(x) in phase space with its area, and the value of ∫p dx/(πħ). Two wells: harmonic (ħ = m = ω = 1), and bouncer (scaled units m = g = ħ = 1). Targets:

| # | Well | Level | ∫p dx / πħ | E (model units) |
|---|---|---|---|---|
| 1 | harmonic | n = 0 | 0.5 | 0.500 |
| 2 | harmonic | n = 2 | 2.5 | 2.500 |
| 3 | bouncer | n = 1 | 0.75 | 1.842 |

**Provenance:** Chapter section "WKB Quantization Condition"; scaled energies follow from the Rules.

**Rules:** Harmonic: ∫p dx = πE. Bouncer (wall at x = 0, V = x): ∫p dx = (2√2/3) E^(3/2). E from 0.1 to 6.0, step 0.001, default 1.000.

**Learner Activity:**

1. The learner reads the target and changes E until the displayed integral matches.
2. The learner submits E.
3. The learner lists three successive levels in each well and compares spacings.

**Feedback:** Two attempts per target, fixed order. Correct: "Correct: E = value." Incorrect: "Check the right-hand side: hard walls change the 1/2." After two misses the value is shown.

**Starting State:** Target 1, E = 1.000: "Which energy satisfies the ground state condition?"

**Chapter Anchors:** Harmonic condition (n + 1/2)πħ; bouncer (n - 1/4)πħ.
</details>

!!! mascot-encourage "Choosing the Method"
    ![Fermi encouraging you](../../img/mascot/encouraging.png){ class="mascot-admonition-img" }
    Facing a fresh Hamiltonian and three methods can feel like guessing, and at first it partly is. You already know how to check limits and units, so ask what is small, what is slow and what shape the ground state must have, and the choice usually makes itself.

## Key Takeaways

| Method | Needs | Gives | Watch for |
|--------|-------|-------|-----------|
| Perturbation theory | A solved \( H_0 \) and weak coupling compared with spacings | Systematic corrections | Degeneracy |
| Variational | A sensible trial state | Upper bound on the ground energy | No error bar from the method itself |
| WKB | Slowly varying potential | Levels and tunneling rates | Turning points, low \( n \) |
| Adiabatic | Slow change and a gap | Final state and geometric phase | Level crossings |

!!! mascot-celebration "Estimates With Error Bars"
    ![Fermi celebrating](../../img/mascot/celebration.png){ class="mascot-admonition-img" }
    You can now trace every splitting in hydrogen to a term in its Hamiltonian, bound a ground energy and price a tunneling barrier. You have graduated from solvable problems to real ones, and the math checks out.

[Next: Transitions, Radiation, and Scattering Theory](../15-transitions-radiation-scattering/index.md)

[See Annotated References](./references.md)
