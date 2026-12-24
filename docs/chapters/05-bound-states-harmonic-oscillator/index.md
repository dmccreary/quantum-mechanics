---
title: "Bound States and the Harmonic Oscillator"
description: "Square wells, rings, delta and double wells, the shooting method, and the harmonic oscillator solved by series and ladder operators."
generated_by: claude skill chapter-content-generator
date: "2026-12-23 20:58:46"
version: 1.11
---

# Bound States and the Harmonic Oscillator

## Summary

This chapter solves the standard one-dimensional bound-state problems analytically and numerically, and introduces ladder operators. Students will be able to find energy levels, use parity and the node theorem, and apply zero-point energy arguments.

## Concepts Covered

<details markdown="1">
<summary>17 concepts and their impact scores</summary>

| Concept | Concept Impact Score |
|---------|-----------------------|
| Bound and Scattering States | 101 |
| Infinite Square Well | 94 |
| Zero-Point Energy | 2 |
| Particle on a Ring | 73 |
| Degeneracy | 72 |
| Finite Square Well | 31 |
| Classically Forbidden Region | 15 |
| Delta-Function Potential | 19 |
| Double-Well Potential | 2 |
| Parity of Eigenstates | 5 |
| Node Theorem | 2 |
| Shooting Method | 1 |
| Quantum Harmonic Oscillator | 893 |
| Hermite Polynomials | 1 |
| Ladder Operators | 888 |
| Number Operator | 2 |
| Oscillator Energy Spectrum | 1 |

</details>

## Prerequisites

This chapter builds on concepts from:

- [Chapter 2: Complex Numbers, Probability, and Linear Algebra](../02-complex-numbers-probability-linear-algebra/index.md)
- [Chapter 3: Differential Equations, Fourier Analysis, and Hamiltonian Mechanics](../03-differential-equations-fourier-hamiltonian/index.md)
- [Chapter 4: The Wavefunction and the Schrödinger Equation](../04-wavefunction-schrodinger-equation/index.md)

---

!!! mascot-welcome "Trapped Particles, Sharp Energies"
    ![Fermi waving welcome](../../img/mascot/welcome.png){ class="mascot-admonition-img" }
    Fellow investigators, this is where quantum mechanics starts handing out numbers: the energies of electrons in thin layers, of vibrating molecules, of anything that is held in place. You will solve a handful of potentials that physicists reuse for the rest of their careers, and you will learn an algebraic trick that does integrals for free. But does the math check out?

[Chapter 4](../04-wavefunction-schrodinger-equation/index.md) showed that for a time-independent potential the work is to solve \( \hat H\psi = E\psi \) with the right boundary conditions. This chapter does that work, first exactly for piecewise-constant potentials, then numerically for any potential, and finally for the harmonic oscillator, both by power series and by algebra.

## The Shape of the Problem

Sketch a horizontal line at the trial energy \( E \) across the potential. Mark the regions where \( E>V \) and where \( E<V \). Now look at the two far ends of the sketch. If the wavefunction must decay at both ends, a solution started at one end has a second test to pass at the other.

### Bound and Scattering States

Whether a state is bound depends on how its energy compares with the potential far away. A **bound state** has \( E \) below the value of \( V \) in both distant directions. Its wavefunction decays on both sides, is normalizable, and exists only for discrete energies. A **scattering state** has \( E \) above \( V \) in at least one distant direction. Its wavefunction keeps oscillating there, is not normalizable by itself, and \( E \) takes a continuum of values. Scattering states are the subject of [Chapter 6](../06-wave-packets-scattering-tunneling/index.md).

**Worked example.** A well has \( V = 0 \) far away and \( V = -10 \) eV inside a small region. A solution with \( E = -3 \) eV has, outside the well, \( \psi'' = \kappa^2\psi \) with \( \kappa = \sqrt{2m\lvert E\rvert}/\hbar \). Only the decaying exponential is acceptable on each side, and both demands can be met only at special energies. A solution with \( E = +3 \) eV has \( \psi'' = -k^2\psi \) outside, both sinusoids are bounded, and every positive energy is allowed. One potential can therefore have a discrete ladder below zero and a continuum above it, as the hydrogen atom does.

### Infinite Square Well

The **infinite square well** (particle in a box) has \( V = 0 \) for \( 0 < x < L \) and \( V = \infty \) elsewhere. Chapter 4 obtained its solutions:

\[ \psi_n(x) = \sqrt{\frac{2}{L}}\sin\frac{n\pi x}{L}, \qquad E_n = \frac{n^2\pi^2\hbar^2}{2mL^2}, \qquad n = 1,2,3,\ldots \]

The eigenfunctions are orthonormal, \( \int_0^L\psi_m\psi_n\,dx = \delta_{mn} \), and complete, so any state in the box is a Fourier sine series. All energies in this well are bound-state energies; there is no continuum.

**Worked example.** For an electron with \( L = 0.50 \) nm, \( E_1 = 1.50 \) eV, \( E_2 = 6.02 \) eV and \( E_3 = 13.5 \) eV. The transition \( 2 \to 1 \) emits \( 3E_1 = 4.51 \) eV, a wavelength of 275 nm in the ultraviolet. Halving \( L \) from 1 nm to 0.5 nm has multiplied every energy by four.

For large \( n \), \( \lvert\psi_n\rvert^2 \) oscillates so rapidly that any detector of finite resolution records its average, \( 1/L \). That is the classical result for a ball bouncing at constant speed, an example of the **correspondence principle**: quantum predictions approach classical ones at large quantum numbers.

### Zero-Point Energy

The lowest energy of a confined particle is above the bottom of the potential. This minimum is the **zero-point energy**. For the box it is \( E_1 > 0 \). The reason is the uncertainty principle: confinement fixes a finite \( \sigma_x \), so \( \sigma_p \ge \hbar/2\sigma_x \), and \( \langle p^2\rangle/2m \) cannot vanish. For an oscillator, \( \langle H\rangle \ge \hbar^2/8m\sigma_x^2 + \tfrac12 m\omega^2\sigma_x^2 \), which is minimized at \( \sigma_x^2 = \hbar/2m\omega \) with value \( \hbar\omega/2 \), the exact ground energy. The energy cannot be extracted, because there is no lower state to go to. It has visible consequences: liquid helium does not freeze at atmospheric pressure even near absolute zero, because its light, weakly attracting atoms have too much zero-point motion to stay on lattice sites.

### Particle on a Ring

A **particle on a ring** of radius \( R \) has one coordinate, the angle \( \varphi \), and no walls. With moment of inertia \( I = mR^2 \),

\[ -\frac{\hbar^2}{2I}\frac{d^2\psi}{d\varphi^2} = E\psi, \qquad \psi(\varphi + 2\pi) = \psi(\varphi). \]

The boundary condition is now periodicity: the wavefunction must match itself after one turn. The solutions are

\[ \psi_n = \frac{e^{in\varphi}}{\sqrt{2\pi}}, \qquad E_n = \frac{n^2\hbar^2}{2mR^2}, \qquad n = 0, \pm1, \pm2, \ldots \]

Here \( n = 0 \) is allowed, since a constant is normalizable on a ring, and the angular momentum is \( L_z = n\hbar \). Quantized angular momentum appears for the first time.

**Worked example.** The six mobile \( \pi \) electrons of benzene are crudely modeled as moving on a ring with \( R = 0.139 \) nm. Each level holds two electrons of opposite spin (the exclusion principle of [Chapter 12](../12-identical-particles-atomic-structure/index.md)), so they fill \( n = 0 \) and \( n = \pm1 \). The lowest excitation, \( \lvert n\rvert = 1 \to 2 \), costs \( 3\hbar^2/2mR^2 = 5.9 \) eV, or 210 nm. Benzene does absorb in the ultraviolet, so a model with one adjustable length gets the scale right. It cannot get the detailed spectrum, since it ignores the repulsion between electrons.

### Degeneracy

An energy level is **degenerate** when two or more linearly independent eigenstates share it. The number of them is the **degree of degeneracy**. On the ring, every level with \( n \ne 0 \) is twofold degenerate: \( e^{in\varphi} \) and \( e^{-in\varphi} \) describe circulation in opposite senses at the same energy. Any linear combination of degenerate eigenstates is again an eigenstate with that energy, so \( \cos n\varphi \) and \( \sin n\varphi \) serve equally well as a basis.

Degeneracy usually signals a symmetry, here the equivalence of the two directions of rotation. Break the symmetry, for instance with a magnetic field through a charged ring, and the level splits. Bound states on a line are never degenerate, because two solutions that both vanish at infinity must be proportional to each other. The ring escapes that theorem by having no infinity.

**Worked example.** In a square two-dimensional box of side \( L \), \( E = (n_x^2 + n_y^2)E_1 \) with \( E_1 = \pi^2\hbar^2/2mL^2 \). The states \( (1,2) \) and \( (2,1) \) share \( E = 5E_1 \). The value \( 50E_1 \) belongs to \( (1,7) \), \( (7,1) \) and \( (5,5) \): threefold degeneracy, one part of it not explained by swapping \( x \) and \( y \).

!!! mascot-tip "Count States, Not Energies"
    ![Fermi giving a tip](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    Before filling levels with electrons or averaging over a thermal population, write the degeneracy next to every energy. A missed factor of two on the ring is the commonest way to get the benzene calculation wrong.

## Finite and Sharp Potentials

### Finite Square Well

Real walls have finite height. The **finite square well** is \( V = -V_0 \) for \( \lvert x\rvert < a \) and zero outside. For a bound state, \( -V_0 < E < 0 \). Define

\[ k = \frac{\sqrt{2m(E + V_0)}}{\hbar}, \qquad \kappa = \frac{\sqrt{-2mE}}{\hbar}. \]

For an even state use \( A\cos kx \) inside and \( B e^{-\kappa(x-a)} \) to the right. At \( x=a \), continuity of the value and slope gives

\[ A\cos(ka)=B,\qquad -Ak\sin(ka)=-\kappa B. \]

Divide the slope equation by the value equation. Both amplitudes drop out, leaving \( \kappa=k\tan(ka) \). For an odd state the interior sine gives \( \kappa=-k\cot(ka) \) by the same division. Reflect the right tail to obtain the left tail, reversing its sign for the odd state. In the dimensionless variables \( z = ka \) and \( z_0 = a\sqrt{2mV_0}/\hbar \), these become

\[ \tan z = \sqrt{(z_0/z)^2 - 1}\quad\text{(even)}, \qquad -\cot z = \sqrt{(z_0/z)^2 - 1}\quad\text{(odd)}. \]

These **transcendental equations** have no closed-form solution but are easy to solve graphically or numerically. One new branch appears each time \( z_0 \) passes a multiple of \( \pi/2 \), so the number of bound states is \( \lceil 2z_0/\pi\rceil \) for a well of positive depth. The ceiling rounds up to the nearest integer. Exactly at a threshold the candidate new state has \( E=0 \) and its tail fails to decay, so it enters the count only as the well deepens further. There is always at least one.

**Worked example.** An electron, \( V_0 = 10 \) eV, width \( 2a = 1.0 \) nm. Then \( z_0 = 8.10 \) and there are 6 bound states. Solving numerically:

| \( n \) | Parity | Energy above well bottom (eV) | Infinite well, same width (eV) | Decay length \( 1/\kappa \) (nm) |
|------|--------|------|------|------|
| 1 | even | 0.30 | 0.38 | 0.063 |
| 2 | odd | 1.19 | 1.50 | 0.066 |
| 3 | even | 2.65 | 3.38 | 0.072 |
| 4 | odd | 4.66 | 6.02 | 0.084 |
| 5 | even | 7.14 | 9.40 | 0.116 |
| 6 | odd | 9.77 | 13.5 | 0.41 |

Every level lies below its infinite-well partner, because the wavefunction leaks into the walls and so has a longer effective wavelength. The highest state is barely bound and leaks furthest. A thin layer of one semiconductor between two others is this potential (with an effective electron mass and much smaller \( V_0 \)), the **quantum well** used in laser diodes to set the emission wavelength.

#### Diagram: Finite Square Well Graphical Solver

<iframe src="../../sims/finite-square-well-graphical-solver/main.html" width="100%" height="623px" scrolling="no"></iframe>

[Run the Finite Square Well Graphical Solver MicroSim Fullscreen](../../sims/finite-square-well-graphical-solver/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Finite Square Well Graphical Solver</summary>
Type: microsim
**sim-id:** finite-square-well-graphical-solver<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** calculate<br/>
**Learning Objective:** The learner will calculate the number of bound states of a finite square well from its depth and width.

**Prerequisites:** bound state, parity (even or odd), transcendental equation, z and z0 as defined above.

**Evidence of Mastery:** For three wells the learner enters z0 to within 0.1 and the number of bound states exactly, before the intersections are shown. Mastery is 3 of 3.

**Misconceptions:** (1) A shallow enough well has no bound state. (2) A finite well holds infinitely many states. (3) Finite-well energies lie above infinite-well energies.

**Instructional Rationale:** Computing z0 and counting branches, then checking against the intersections, applies the graphical method.

**Content:** A plot of the right side sqrt((z0/z)² - 1) with the branches of tan z and -cot z, their intersections marked, a sketch of the well with its levels, and a table of level energies above the bottom.

| # | Depth V0 (eV) | Half width a (nm) | z0 | Bound states |
|---|---|---|---|---|
| 1 | 10 | 0.50 | 8.10 | 6 |
| 2 | 1 | 0.20 | 1.02 | 1 |
| 3 | 5 | 0.30 | 3.44 | 3 |

**Provenance:** Chapter section "Finite Square Well"; values computed from the Rules for an electron.

**Rules:** z0 = a sqrt(2 m V0)/hbar with m = 9.109e-31 kg. Number of states = ceil(2 z0/pi) for positive depth. Energy above bottom = hbar² z²/(2 m a²). Free exploration: V0 0.5 to 20 eV, step 0.5, default 10; a 0.1 to 1.0 nm, step 0.05, default 0.50.

**Learner Activity:**

1. The learner reads a depth and half width and enters z0 and a count.
2. The sim reveals the curves and intersections.
3. In exploration, the learner increases the depth and watches new intersections appear at multiples of pi/2.

**Feedback:** Two attempts per well. Wrong z0: "Convert V0 to joules and a to meters." Wrong count: "Count one branch for each interval of width pi/2 that begins below z0." The answer is shown after the second attempt, and a score out of 3 is kept.

**Starting State:** Well 1 with the curves hidden and the question "How many states are trapped?"

**Chapter Anchors:** For V0 = 10 eV and width 1.0 nm, z0 = 8.10, 6 states, energies 0.30, 1.19, 2.65, 4.66, 7.14 and 9.77 eV above the bottom.
</details>

### Classically Forbidden Region

A **classically forbidden region** is where \( E < V(x) \). A classical particle cannot be there, since its kinetic energy would be negative. A wavefunction can: it does not vanish there but falls off roughly as \( e^{-\int\kappa\,dx} \), with \( \kappa = \sqrt{2m(V-E)}/\hbar \). The **penetration depth** \( 1/\kappa \) is the distance over which the amplitude falls by \( 1/e \).

A position measurement can find the particle in this region. No negative kinetic energy is ever observed, because kinetic energy and position do not have simultaneous sharp values, and localizing the particle outside the well requires supplying it with momentum spread and energy.

**Worked example.** For an electron short of the barrier top by \( V - E = 1.0 \) eV, \( \kappa = 5.12 \text{ nm}^{-1} \) and \( 1/\kappa = 0.195 \) nm, about one atomic diameter. This exponential tail across a vacuum gap is the source of the current in the scanning tunneling microscope: the current varies as \( e^{-2\kappa d} \), so moving the tip 0.1 nm changes it by a factor of \( e^{1.02} \approx 2.8 \). For a typical 4 eV work function the factor is about 7.8, which is why the instrument resolves single atoms.

### Delta-Function Potential

The **delta-function potential** \( V(x) = -\alpha\,\delta(x) \), with \( \alpha > 0 \), is the limit of a very narrow, very deep well with fixed area \( \alpha \). It models a short-range attractive center. The wavefunction is continuous, and integrating the equation across the spike gives a jump in slope,

\[ \psi'(0^+) - \psi'(0^-) = -\frac{2m\alpha}{\hbar^2}\,\psi(0). \]

The bound solution \( \psi = \sqrt\kappa\,e^{-\kappa\lvert x\rvert} \) has a jump of \( -2\kappa\,\psi(0) \). Hence there is exactly one bound state, with

\[ \kappa = \frac{m\alpha}{\hbar^2}, \qquad E = -\frac{m\alpha^2}{2\hbar^2}. \]

**Worked example.** For an electron and \( \alpha = 0.50 \) eV·nm, \( \kappa = 6.56 \text{ nm}^{-1} \) and \( E = -1.64 \) eV. The probability of finding the electron within \( 1/\kappa = 0.15 \) nm of the center is \( 1 - e^{-2} = 0.86 \), although the potential itself has zero width. All of that probability sits in the classically forbidden region.

### Double-Well Potential

A **double-well potential** has two attractive regions separated by a barrier. When the wells are identical and far apart, each would hold a state of the same energy. Tunneling between them splits that level into two: a symmetric combination, slightly lower, and an antisymmetric one, slightly higher. For two delta wells a distance \( d \) apart, \( \kappa = \kappa_0(1 \pm e^{-\kappa d}) \), where \( \kappa_0 \) belongs to a single well. With \( \alpha = 0.50 \) eV·nm and \( d = 0.61 \) nm (so \( \kappa_0 d = 4 \)), the two levels differ by 0.12 eV, and an electron started in one well moves to the other and back every \( h/\Delta E = 34 \) fs. This is the simplest model of a chemical bond, and the ammonia molecule of [Chapter 11](../11-two-state-systems-magnetic-resonance/index.md) behaves the same way.

!!! mascot-thinking "Sharing Lowers the Energy"
    ![Fermi thinking](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    Why do atoms bond at all? Give an electron two places to be and its lowest state spreads over both, with a gentler curvature and a lower energy than either atom offers alone.

## General Properties and Numerics

### Parity of Eigenstates

The **parity** operation replaces \( x \) by \( -x \). If \( V(-x) = V(x) \), the Hamiltonian is unchanged by it, and every non-degenerate bound state is either **even**, \( \psi(-x) = \psi(x) \), or **odd**, \( \psi(-x) = -\psi(x) \). In a one-dimensional well the ground state is even and parity alternates up the ladder, as the finite-well table shows. Parity halves the work of solving a symmetric problem, since only \( x \ge 0 \) is needed with \( \psi'(0) = 0 \) (even) or \( \psi(0) = 0 \) (odd). It also makes integrals vanish: \( \langle x\rangle = 0 \) in any state of definite parity.

### Node Theorem

A **node** is a point, other than a boundary, where the wavefunction crosses zero. The **node theorem** states that for a one-dimensional potential, the \( n \)th bound state in order of energy, counting from \( n = 1 \), has exactly \( n - 1 \) nodes. The ground state has none. More nodes mean more curvature and therefore more kinetic energy. The theorem is a practical check: if a numerical search returns levels whose states have 0, 1 and 3 nodes, the state with 2 nodes was skipped. In two or three dimensions the simple counting no longer holds, although the ground state is still free of nodes.

### Shooting Method

Most potentials have no analytic solution. The **shooting method** finds bound states numerically: guess an energy, integrate the differential equation from a known starting condition, see whether the far boundary condition is met, and adjust the guess. In units where \( x \) is measured in \( \sqrt{\hbar/m\omega} \) and \( \varepsilon = 2E/\hbar\omega \), the oscillator reads \( \psi'' = (x^2 - \varepsilon)\psi \). The function below starts an even solution at the origin, steps outward with a three-point formula, and returns the value of \( \psi \) at \( x = X \). Here `eps` is the trial energy and `N` the number of steps.

```python
def end_value(eps, X=5.0, N=1000):
    dx = X / N
    prev, cur = 1.0, 1.0 - 0.5 * dx * dx * eps   # psi'(0) = 0
    for i in range(1, N):
        x = i * dx
        prev, cur = cur, 2 * cur - prev + dx * dx * (x * x - eps) * cur
    return cur
```

At a wrong energy the solution blows up at large \( x \), upward on one side of an eigenvalue and downward on the other. So `end_value(0.9)` is positive, `end_value(1.1)` is negative, and bisection between them converges to \( \varepsilon = 1.0000 \). Two cautions apply. Do not make \( X \) very large, because round-off feeds the growing solution. For production work use the more accurate Numerov formula or diagonalize the Hamiltonian as a matrix.

#### Diagram: Shooting Method Eigenvalue Lab

<iframe src="../../sims/shooting-method-eigenvalue-lab/main.html" width="100%" height="699px" scrolling="no"></iframe>

[Run the Shooting Method Eigenvalue Lab MicroSim Fullscreen](../../sims/shooting-method-eigenvalue-lab/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Shooting Method Eigenvalue Lab</summary>
Type: microsim
**sim-id:** shooting-method-eigenvalue-lab<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** execute<br/>
**Learning Objective:** The learner will execute a bracketing search with the shooting method to find the three lowest energies of a symmetric potential to within 0.01.

**Prerequisites:** eigenvalue, parity, node, node theorem, the dimensionless equation psi'' = (2V(x) - eps) psi.

**Evidence of Mastery:** The learner submits three energies with their parity. Each is correct when within 0.01 of the model value and the parity matches. Mastery is 3 of 3.

**Misconceptions:** (1) A numerical solution exists only at eigenvalues. (2) The energy can be judged without looking at the far boundary. (3) Even starting conditions find all states.

**Instructional Rationale:** Carrying out the sign-change and bisection procedure by hand is execution of the algorithm; parity and node counts give built-in checks.

**Content:** A plot of V and of the trial solution from x = 0 to X = 5, a choice of even or odd start, readouts of eps, the end value sign, and the node count on the full line. Potentials: oscillator 2V = x²; quartic 2V = x⁴; double well 2V = (x² - 4)²/4.

**Provenance:** Chapter section "Shooting Method". The oscillator eigenvalues 1, 3, 5 are analytic; values for the other two potentials are computed by the sim with the same method at N = 4000.

**Rules:** psi'' = (2V(x) - eps) psi. Even: psi(0) = 1, psi'(0) = 0. Odd: psi(0) = 0, psi'(0) = 1. Three-point stepping with N = 1000. eps: min 0, max 15, step 0.001, default 0.5. An eigenvalue is bracketed when the end value changes sign. The plot is clipped where psi exceeds 5 times its starting scale.

**Learner Activity:**

1. The learner selects the oscillator and an even start, raises eps and watches the tail flip sign.
2. The learner brackets the flip and halves the interval, with a button that evaluates the midpoint.
3. The learner switches to an odd start for the next state, then submits three values.
4. The learner repeats on the double well and compares the spacing of the lowest pair.

**Feedback:** Unlimited trials before submission, two submissions per potential. Each submitted value is marked correct or incorrect; an incorrect one reports whether it is high or low. A skipped state produces "Check the node count: a state is missing."

**Starting State:** Oscillator, even start, eps = 0.5, tail diverging, question "Which energy keeps the tail at zero?"

**Chapter Anchors:** For the oscillator, eps = 1.0000 is found between 0.9 and 1.1.
</details>

## The Harmonic Oscillator

Near a smooth minimum \( x_* \), the slope vanishes and the first correction to the minimum energy is usually \( \tfrac12 V''(x_*)(x-x_*)^2 \). Measure displacement from the minimum and set its energy to zero. The curvature now plays the role of a spring constant, which is why the same calculation describes a vibrating bond and a trapped atom.

### Quantum Harmonic Oscillator

Near any smooth minimum at \( x_0 \), a Taylor expansion gives \( V(x) \approx V(x_0) + \tfrac12 V''(x_0)(x - x_0)^2 \). Small motions about equilibrium are therefore harmonic, which makes the **quantum harmonic oscillator** perhaps the most used model in physics: molecular vibrations, lattice vibrations, ions in traps and each mode of the electromagnetic field. Its Hamiltonian is

\[ \hat H = \frac{\hat p^2}{2m} + \frac12 m\omega^2\hat x^2 . \]

The natural length is \( x_0 = \sqrt{\hbar/m\omega} \), and the natural energy \( \hbar\omega \). With \( \xi = x/x_0 \) and \( \varepsilon = 2E/\hbar\omega \), the eigenvalue equation is \( \psi'' = (\xi^2 - \varepsilon)\psi \). At large \( \xi \) the solutions behave as \( e^{\pm\xi^2/2} \), and only the decaying one is acceptable. Factor it out, \( \psi = h(\xi)e^{-\xi^2/2} \), to get

\[ h'' - 2\xi h' + (\varepsilon - 1)h = 0 . \]

Insert the **series solution** \( h = \sum_j a_j\xi^j \) and match powers:

\[ a_{j+2} = \frac{2j + 1 - \varepsilon}{(j+1)(j+2)}\,a_j . \]

If the series never ends, \( h \) grows like \( e^{\xi^2} \) and overwhelms the decaying factor. It must terminate, which happens only when \( \varepsilon = 2n + 1 \) for a non-negative integer \( n \). That single condition quantizes the oscillator.

**Worked example.** The carbon monoxide molecule vibrates at a wavenumber of about 2143 cm\(^{-1}\), with reduced mass 6.86 u. Then \( \hbar\omega = 0.266 \) eV, \( x_0 = 4.79 \) pm, and the root-mean-square bond stretch in the ground state is \( x_0/\sqrt2 = 3.4 \) pm, about 3% of the 113 pm bond length. The harmonic approximation is justified for the low levels. At room temperature the Boltzmann factor \( e^{-\hbar\omega/k_BT} \approx 3\times10^{-5} \) says that almost no molecules are vibrationally excited. That frozen-out motion is why the heat capacity of diatomic gases falls short of the classical prediction, and the vibrational frequency itself is the fingerprint read by infrared spectroscopy.

A classical oscillator with energy \( E \) stays between turning points \( \pm\sqrt{2E/m\omega^2} \) and spends most time near them, where it is slow. The quantum ground state does the opposite: it peaks at the center and has probability 0.157 of being found beyond the turning points. Only for large \( n \) does the average of \( \lvert\psi_n\rvert^2 \) approach the classical distribution.

#### Diagram: Oscillator Eigenstates and the Classical Limit

<iframe src="../../sims/oscillator-eigenstate-classical-limit/main.html" width="100%" height="584px" scrolling="no"></iframe>

[Run the Oscillator Eigenstates and the Classical Limit MicroSim Fullscreen](../../sims/oscillator-eigenstate-classical-limit/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Oscillator Eigenstates and the Classical Limit</summary>
Type: microsim
**sim-id:** oscillator-eigenstate-classical-limit<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** compare<br/>
**Learning Objective:** The learner will compare quantum and classical position distributions of an oscillator at low and high quantum numbers.

**Prerequisites:** eigenfunction, node, probability density, turning point, classically forbidden region.

**Evidence of Mastery:** The learner answers five questions from the plots; an answer is correct when it matches Content. Mastery is 4 of 5.

**Misconceptions:** (1) The quantum particle is most likely near the turning points in every state. (2) It is never outside them. (3) The quantum density becomes identical point by point to the classical one at large n.

**Instructional Rationale:** Side-by-side comparison at several n exposes both the differences and the sense in which they shrink.

**Content:** The density of level n over its classical density, the turning points, the forbidden region marked, and a toggle for a smoothed quantum density.

| # | Question | Choices | Correct | Reason |
|---|---|---|---|---|
| 1 | For n = 0, where is the particle most likely? | center, turning points | center | The ground state is a Gaussian |
| 2 | How many nodes does n = 3 have? | 2, 3, 4 | 3 | Level n counted from zero has n nodes |
| 3 | For n = 0, is the chance of being beyond the turning points zero? | yes, no | no | It is 0.157 |
| 4 | As n grows from 1 to 10, the forbidden-region probability | grows, shrinks, is constant | shrinks | The tails become a smaller share |
| 5 | At n = 20, what matches the classical curve? | the raw density, its local average | its local average | Zeros persist at every n |

**Provenance:** Chapter sections "Quantum Harmonic Oscillator" and "Hermite Polynomials".

**Rules:** psi_n(xi) = H_n(xi) exp(-xi²/2)/sqrt(2^n n! sqrt(pi)). Turning points at xi = plus or minus sqrt(2n + 1). Classical density 1/(pi sqrt(2n + 1 - xi²)) inside them, zero outside. n: 0 to 20, step 1, default 0. Smoothed density = running average over a window of width 0.8 in xi.

**Learner Activity:**

1. The learner predicts the answer to question 1, then views n = 0.
2. The learner steps n upward, answering each question before the relevant view is revealed.
3. The learner turns on smoothing at n = 20.

**Feedback:** Five questions in order, one attempt each, reason shown after each, score out of 5.

**Starting State:** n = 0 with only the classical curve shown and question 1.

**Chapter Anchors:** Ground-state probability beyond the turning points is 0.157.
</details>

### Hermite Polynomials

The terminating series \( h(\xi) \), normalized so that the leading coefficient is \( 2^n \), are the **Hermite polynomials** \( H_n \):

| \( n \) | \( H_n(\xi) \) | Parity |
|------|-------------|--------|
| 0 | \( 1 \) | even |
| 1 | \( 2\xi \) | odd |
| 2 | \( 4\xi^2 - 2 \) | even |
| 3 | \( 8\xi^3 - 12\xi \) | odd |
| 4 | \( 16\xi^4 - 48\xi^2 + 12 \) | even |

They obey \( H_{n+1} = 2\xi H_n - 2nH_{n-1} \), and the normalized eigenfunctions are

\[ \psi_n(x) = \frac{1}{\sqrt{2^n n!\,x_0\sqrt{\pi}}}\,H_n(x/x_0)\,e^{-x^2/2x_0^2}. \]

### Ladder Operators

There is a second route to the spectrum that uses no differential equations. Define the dimensionless combinations

\[ \hat a = \frac{1}{\sqrt2}\left(\frac{\hat x}{x_0} + \frac{i x_0\hat p}{\hbar}\right), \qquad \hat a^\dagger = \frac{1}{\sqrt2}\left(\frac{\hat x}{x_0} - \frac{i x_0\hat p}{\hbar}\right). \]

The second is the **adjoint** of the first: \( \langle\phi\vert\hat a\psi\rangle = \langle\hat a^\dagger\phi\vert\psi\rangle \). These are the **ladder operators**. From \( [\hat x,\hat p] = i\hbar \) follow two identities:

\[ [\hat a, \hat a^\dagger] = 1, \qquad \hat H = \hbar\omega\left(\hat a^\dagger\hat a + \tfrac12\right). \]

Now suppose \( \hat H\psi = E\psi \). The commutator gives \( \hat H(\hat a^\dagger\psi) = (E + \hbar\omega)(\hat a^\dagger\psi) \) and \( \hat H(\hat a\psi) = (E - \hbar\omega)(\hat a\psi) \). So \( \hat a^\dagger \) raises the energy by one step and \( \hat a \) lowers it. Lowering cannot go on forever, because \( \langle H\rangle \ge 0 \). There must be a lowest state with \( \hat a\psi_0 = 0 \). Written out, that is the first-order equation \( x_0\psi_0' = -(x/x_0)\psi_0 \), solved at once by the Gaussian, with energy \( \hbar\omega/2 \). Writing \( \lvert n\rangle \) for the \( n \)th state above it,

\[ \hat a\lvert n\rangle = \sqrt n\,\lvert n-1\rangle, \qquad \hat a^\dagger\lvert n\rangle = \sqrt{n+1}\,\lvert n+1\rangle, \qquad \lvert n\rangle = \frac{(\hat a^\dagger)^n}{\sqrt{n!}}\lvert 0\rangle . \]

The square roots come from norms: \( \lVert\hat a\lvert n\rangle\rVert^2 = \langle n\vert\hat a^\dagger\hat a\vert n\rangle = n \). Matrix elements now need only counting. Inverting the definitions,

\[ \hat x = \frac{x_0}{\sqrt2}(\hat a + \hat a^\dagger), \qquad \hat p = \frac{i\hbar}{\sqrt2\,x_0}(\hat a^\dagger - \hat a). \]

**Worked example.** Find \( \langle x^2\rangle \) in state \( \lvert n\rangle \). In \( (\hat a + \hat a^\dagger)^2 \), the terms \( \hat a\hat a \) and \( \hat a^\dagger\hat a^\dagger \) change \( n \) by two and have zero expectation by orthogonality. The others give \( \hat a\hat a^\dagger + \hat a^\dagger\hat a \to (n+1) + n \). Hence

\[ \langle x^2\rangle = x_0^2\left(n+\tfrac12\right), \qquad \sigma_x\sigma_p = \left(n+\tfrac12\right)\hbar . \]

Only the ground state is a minimum-uncertainty state. Off-diagonal elements are just as quick: \( \langle 2\vert x^2\vert 0\rangle = x_0^2/\sqrt2 \), and \( \langle m\vert x\vert n\rangle = 0 \) unless \( m = n \pm 1 \). That last statement is the oscillator's **selection rule**: light absorbed or emitted by an ideal vibrating dipole changes \( n \) by one only.

!!! mascot-encourage "Algebra Instead of Integrals"
    ![Fermi encouraging you](../../img/mascot/encouraging.png){ class="mascot-admonition-img" }
    Operators that act on abstract labels can feel unreal on first meeting. Check \( \hat a^\dagger\psi_0 \) against \( \psi_1 \) from the Hermite table by direct differentiation once, and the machinery will feel like the calculus you already know.

#### Diagram: Ladder Operator Matrix Element Trainer

<iframe src="../../sims/ladder-operator-matrix-trainer/main.html" width="100%" height="596px" scrolling="no"></iframe>

[Run the Ladder Operator Matrix Element Trainer MicroSim Fullscreen](../../sims/ladder-operator-matrix-trainer/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Ladder Operator Matrix Element Trainer</summary>
Type: microsim
**sim-id:** ladder-operator-matrix-trainer<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** calculate<br/>
**Learning Objective:** The learner will calculate the result of a product of ladder operators acting on an oscillator state, giving the final level and the numerical coefficient.

**Prerequisites:** ladder operators, commutator, eigenstate, orthogonality.

**Evidence of Mastery:** For eight items the learner gives the final level and the square of the coefficient. Both must be exact. Mastery is 7 of 8.

**Misconceptions:** (1) The order of operators does not matter. (2) Lowering the ground state gives the ground state. (3) Coefficients are 1.

**Instructional Rationale:** Each item requires applying the two rules in sequence, and the ladder picture shows each step.

**Content:** A ladder of levels 0 to 6 with a marker that moves one rung per operator, applied right to left.

| # | Expression | Final level | Coefficient squared | Why |
|---|---|---|---|---|
| 1 | a-dagger on state 0 | 1 | 1 | sqrt(0 + 1) |
| 2 | a on state 3 | 2 | 3 | sqrt(3) |
| 3 | a on state 0 | none | 0 | The ground state is annihilated |
| 4 | a-dagger twice on state 0 | 2 | 2 | sqrt(1) times sqrt(2) |
| 5 | a then a-dagger on state 2 (a-dagger a) | 2 | 4 | The number operator gives 2, squared 4 |
| 6 | a-dagger then a on state 2 (a a-dagger) | 2 | 9 | a a-dagger gives n + 1 = 3 |
| 7 | a twice on state 4 | 2 | 12 | sqrt(4) times sqrt(3) |
| 8 | a-dagger twice on state 3 | 5 | 20 | sqrt(4) times sqrt(5) |

**Provenance:** Chapter section "Ladder Operators".

**Rules:** a on n gives sqrt(n) times state n - 1, zero if n = 0. a-dagger on n gives sqrt(n + 1) times state n + 1. In the product notation the rightmost operator acts first.

**Learner Activity:**

1. The learner reads an expression and enters a level (or "none") and a number.
2. The sim steps the marker rung by rung, showing each square-root factor.

**Feedback:** Fixed order, two attempts, correct answer and the Why text after success or the second miss, score out of 8.

**Starting State:** Item 1 with the marker on rung 0 and the question "Where does the state go, and with what weight?"

**Chapter Anchors:** a gives sqrt(n), a-dagger gives sqrt(n + 1).
</details>

### Number Operator

The **number operator** is \( \hat N = \hat a^\dagger\hat a \), with \( \hat N\lvert n\rangle = n\lvert n\rangle \) and \( \hat H = \hbar\omega(\hat N + \tfrac12) \). It is Hermitian, and its eigenvalues cannot be negative since \( \langle\psi\vert\hat N\psi\rangle = \lVert\hat a\psi\rVert^2 \ge 0 \). That is why they are integers: repeated lowering of a non-integer eigenvalue would reach a negative one. When the oscillator is a mode of light, \( n \) is the number of photons in the mode, and \( \hat a^\dagger \), \( \hat a \) describe emission and absorption.

### Oscillator Energy Spectrum

The **oscillator energy spectrum** is

\[ E_n = \hbar\omega\left(n + \tfrac12\right), \qquad n = 0, 1, 2, \ldots \]

The levels are equally spaced, so every allowed \( n \to n-1 \) transition emits the same frequency \( \omega \), the classical one. Planck's assumption from [Chapter 1](../01-classical-physics-breaks/index.md) is now derived, with an added half quantum. Compare the spacing of the models solved here:

| System | Energies | Spacing as \( n \) grows |
|--------|----------|--------------------|
| Infinite well | \( \propto n^2 \), \( n \ge 1 \) | Widens |
| Ring | \( \propto n^2 \), twofold for \( n \ne 0 \) | Widens |
| Oscillator | \( \propto n + \tfrac12 \) | Constant |
| Finite well | Below infinite-well values | Ends in a continuum |
| Delta well | One level | Not applicable |

!!! mascot-warning "Real Bonds Are Not Perfect Springs"
    ![Fermi warning](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    Do not extend the equal spacing to high vibrational levels. A real molecular potential flattens toward dissociation, so the gaps shrink; when a spectrum shows that, add an anharmonic correction using [Chapter 14](../14-perturbation-variational-wkb/index.md).

## Key Takeaways

- Bound states are normalizable and discrete; scattering states form a continuum.
- Confinement forces a nonzero ground energy. Smaller regions mean larger energies and spacings.
- Periodic boundary conditions give the ring its degenerate pairs \( \pm n \) and quantized angular momentum.
- Finite walls let wavefunctions into forbidden regions, lowering every level; a delta well holds one state, and coupled wells split levels.
- Parity and the node theorem check any solution, and the shooting method finds levels of any one-dimensional potential.
- The oscillator has \( E_n = \hbar\omega(n+\tfrac12) \), found by terminating a series or by ladder operators, which turn matrix elements into counting.

!!! mascot-celebration "Ladders Climbed"
    ![Fermi celebrating](../../img/mascot/celebration.png){ class="mascot-admonition-img" }
    You can now find bound levels by matching, by shooting and by algebra, and you can evaluate oscillator matrix elements without a single integral. That ladder trick returns for angular momentum, and the math checks out.

[Next: Wave Packets, Scattering, and Tunneling](../06-wave-packets-scattering-tunneling/index.md)

[See Annotated References](./references.md)
