---
title: "Three Dimensions and the Hydrogen Atom"
description: "Separation of variables, angular momentum, spherical harmonics, the radial equation, and the exact solution of the hydrogen atom."
generated_by: claude skill chapter-content-generator
date: "2026-12-23 21:03:54"
version: 1.11
---

# Three Dimensions and the Hydrogen Atom

## Summary

This chapter extends the Schrödinger equation to three dimensions and solves the hydrogen atom. Students will be able to identify quantum numbers, plot orbitals and radial probabilities, and predict the spectrum of hydrogen-like ions.

## Concepts Covered

<details markdown="1">
<summary>25 concepts and their impact scores</summary>

| Concept | Concept Impact Score |
|---------|-----------------------|
| 3D Schrodinger Equation | 2535 |
| 3D Infinite Box | 52 |
| Spherical Coordinates | 2415 |
| Central Potential | 2411 |
| Angular and Radial Separation | 2253 |
| Orbital Angular Momentum | 1880 |
| Legendre Polynomials | 157 |
| Spherical Harmonics | 156 |
| Radial Equation | 215 |
| Effective Potential | 213 |
| Infinite Spherical Well | 1 |
| Two-Body Reduced Mass | 157 |
| Coulomb Potential | 152 |
| Hydrogen Atom | 150 |
| Principal Quantum Number | 72 |
| Orbital and Magnetic Numbers | 56 |
| Hydrogen Energy Levels | 11 |
| Radial Wavefunction | 60 |
| Atomic Orbital | 54 |
| Radial Probability Density | 5 |
| Bohr Radius | 4 |
| Hydrogen Degeneracy | 1 |
| Hydrogen Spectrum | 1 |
| Hydrogen-Like Ions | 4 |
| Virial Theorem | 1 |

</details>

## Prerequisites

This chapter builds on concepts from:

- [Chapter 1: Experiments That Broke Classical Physics](../01-classical-physics-breaks/index.md)
- [Chapter 2: Complex Numbers, Probability, and Linear Algebra](../02-complex-numbers-probability-linear-algebra/index.md)
- [Chapter 3: Differential Equations, Fourier Analysis, and Hamiltonian Mechanics](../03-differential-equations-fourier-hamiltonian/index.md)
- [Chapter 4: The Wavefunction and the Schrödinger Equation](../04-wavefunction-schrodinger-equation/index.md)
- [Chapter 5: Bound States and the Harmonic Oscillator](../05-bound-states-harmonic-oscillator/index.md)
- [Chapter 7: Hilbert Space, Operators, and Uncertainty](../07-hilbert-space-operators-uncertainty/index.md)
- [Chapter 8: Measurement, Time Evolution, and Symmetry](../08-measurement-time-evolution-symmetry/index.md)

---

!!! mascot-welcome "Into Three Dimensions"
    ![Fermi waving welcome](../../img/mascot/welcome.png){ class="mascot-admonition-img" }
    Fellow investigators, atoms do not live on a line, so it is time to give the wavefunction all three directions. The prize is the hydrogen atom, solved exactly, with a spectrum you can check against starlight. But does the math check out?

Everything so far carries over: states, operators, commutators and the [symmetry arguments of Chapter 8](../08-measurement-time-evolution-symmetry/index.md). What is new is that one differential equation now has three variables. The strategy is to let symmetry cut it into three equations in one variable each, most of which you will solve once and reuse for every spherical problem.

## Schrödinger in Three Dimensions

A box has walls facing particular directions. A hydrogen atom in isolation has no preferred direction. In the box, ask how far the particle is from each wall. In the atom, ask how far it is from the nucleus and in which direction. The symmetry we studied in Chapter 8 guides our choice of coordinates before we take a single derivative.

### 3D Schrodinger Equation

In three dimensions the wavefunction is \( \Psi(\mathbf{r},t) \), and \( |\Psi|^2 d^3r \) is the probability of finding the particle in the volume element \( d^3r \). Its units are therefore length to the power \( -3/2 \). The momentum operator becomes the vector \( \hat{\mathbf{p}} = -i\hbar\nabla \), so the **3D Schrodinger equation** is

\[ i\hbar\frac{\partial\Psi}{\partial t} = -\frac{\hbar^2}{2m}\nabla^2\Psi + V(\mathbf{r})\,\Psi, \qquad \nabla^2 = \frac{\partial^2}{\partial x^2} + \frac{\partial^2}{\partial y^2} + \frac{\partial^2}{\partial z^2}. \]

For a time-independent potential, stationary states \( \Psi = \psi(\mathbf{r})e^{-iEt/\hbar} \) satisfy \( -(\hbar^2/2m)\nabla^2\psi + V\psi = E\psi \), exactly as in [Chapter 4](../04-wavefunction-schrodinger-equation/index.md). Normalization is \( \int|\psi|^2 d^3r = 1 \), and probability conservation reads \( \partial|\Psi|^2/\partial t + \nabla\cdot\mathbf{j} = 0 \).

When the potential is a sum, \( V = V_1(x) + V_2(y) + V_3(z) \), the Hamiltonian is a sum of three commuting one-dimensional Hamiltonians. The solutions are then products and the energies add. This is **separation of variables**, and it turns every one-dimensional result into a three-dimensional one.

**Worked example.** An isotropic harmonic oscillator has \( V = \tfrac12 m\omega^2(x^2+y^2+z^2) \). Using the [oscillator levels](../05-bound-states-harmonic-oscillator/index.md) in each direction,

\[ \psi = \psi_{n_x}(x)\,\psi_{n_y}(y)\,\psi_{n_z}(z), \qquad E = \left(N + \tfrac32\right)\hbar\omega, \quad N = n_x+n_y+n_z . \]

The ground energy is \( \tfrac32\hbar\omega \), one half-quantum per direction. The first excited level \( N=1 \) holds three states, and \( N=2 \) holds six: three of type \( (2,0,0) \) and three of type \( (1,1,0) \). In general the count is \( (N+1)(N+2)/2 \). Atoms held in a laser trap realize this spectrum closely near the bottom of the trap.

| Feature | One dimension | Three dimensions |
|---|---|---|
| Units of \( \psi \) | length\( ^{-1/2} \) | length\( ^{-3/2} \) |
| Momentum | \( -i\hbar\, d/dx \) | \( -i\hbar\nabla \) |
| Bound-state labels | one number | three numbers |
| Degeneracy of bound states | none | common |

!!! mascot-thinking "Sums Make Products"
    ![Fermi thinking](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    Watch for a Hamiltonian that splits into pieces acting on different variables. Whenever it does, energies add and wavefunctions multiply, whether the variables are three coordinates, two particles, or position and spin.

### 3D Infinite Box

The **3D infinite box** confines a particle to \( 0<x<L_x \), \( 0<y<L_y \), \( 0<z<L_z \) with infinite walls. Separation gives

\[ \psi = \sqrt{\frac{8}{L_xL_yL_z}}\sin\frac{n_x\pi x}{L_x}\sin\frac{n_y\pi y}{L_y}\sin\frac{n_z\pi z}{L_z}, \qquad E = \frac{\pi^2\hbar^2}{2m}\left(\frac{n_x^2}{L_x^2}+\frac{n_y^2}{L_y^2}+\frac{n_z^2}{L_z^2}\right), \]

with each \( n \ge 1 \).

**Worked example.** For an electron in a cube of side 1 nm, the one-dimensional unit is \( E_1 = 0.376 \) eV. The levels are \( E_1 \) times the sum of squares:

| Sum \( n_x^2+n_y^2+n_z^2 \) | States | Degeneracy | Energy (eV) |
|---|---|---|---|
| 3 | (111) | 1 | 1.13 |
| 6 | (211), (121), (112) | 3 | 2.26 |
| 9 | (221), (212), (122) | 3 | 3.38 |
| 11 | (311), (131), (113) | 3 | 4.14 |
| 12 | (222) | 1 | 4.51 |

All energies scale as \( 1/L^2 \), so shrinking the box raises them. This is the essential physics of **quantum dots**, semiconductor crystals a few nanometers across whose emission color is tuned by size. A real dot needs the effective masses of its material, but the trend is the one above.

#### Diagram: Box Levels and Degeneracy

<iframe src="../../sims/cuboid-box-degeneracy-ladder/main.html" width="100%" height="600px" scrolling="no"></iframe>

[Run the Box Levels and Degeneracy MicroSim Fullscreen](../../sims/cuboid-box-degeneracy-ladder/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Box Levels and Degeneracy</summary>
Type: microsim
**sim-id:** cuboid-box-degeneracy-ladder<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Template:** https://github.com/dmccreary/semiconductor-physics-course/tree/main/docs/sims/particle-in-a-box-explorer<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** calculate<br/>
**Learning Objective:** The learner will calculate the energy and degeneracy of low-lying levels of a rectangular box.

**Prerequisites:** 3D infinite box energies, degeneracy.

**Evidence of Mastery:** For 4 levels of the cubic box the learner types the degeneracy before the states are listed. Mastery is 3 of 4.

**Misconceptions:** (1) The lowest state has some n equal to zero. (2) Degeneracy always grows steadily with energy.

**Instructional Rationale:** Counting triples by hand is the procedure; the ladder then confirms it.

**Content:** Levels of the cube in units of E_1 with degeneracy.

| Level | Degeneracy | Reason |
|---|---|---|
| 6 | 3 | Permutations of (2,1,1) |
| 9 | 3 | Permutations of (2,2,1) |
| 12 | 1 | Only (2,2,2) |
| 14 | 6 | Permutations of (3,2,1) |

**Provenance:** Computed from the box energy formula; E_1 = 0.376 eV for an electron at L = 1 nm, from the chapter.

**Rules:** n values are integers >= 1. Side lengths: each min 1.00, max 1.50, step 0.05, default 1.00 nm. Degenerate when energies agree within 0.001 eV.

**Learner Activity:**

1. The learner reads a level and types its degeneracy.
2. The sim lists the states on an energy ladder.
3. The learner stretches one side, then two, and watches the levels split.

**Feedback:** Two attempts per level. Incorrect: "List every ordering of the three quantum numbers, none of which can be zero." Answer and states are revealed after the second miss. A score out of 4 is shown.

**Starting State:** Cubic box ladder with the level 6 label: "How many states sit here?"

**Chapter Anchors:** E_1 = 0.376 eV; ground energy 1.13 eV; first excited 2.26 eV with degeneracy 3.
</details>

### Spherical Coordinates

Atoms are spheres, not boxes, so we use **spherical coordinates** \( (r,\theta,\phi) \): the distance from the origin, the polar angle measured from the \( +z \) axis (0 to \( \pi \)) and the azimuthal angle around that axis (0 to \( 2\pi \)). They are related to Cartesian coordinates by

\[ x = r\sin\theta\cos\phi, \quad y = r\sin\theta\sin\phi, \quad z = r\cos\theta . \]

The volume element is \( d^3r = r^2\sin\theta\,dr\,d\theta\,d\phi \). The factor \( r^2 \) records that a spherical shell grows with radius, and \( \sin\theta \) records that circles of latitude shrink toward the poles. The Laplacian is

\[ \nabla^2 = \frac{1}{r^2}\frac{\partial}{\partial r}\left(r^2\frac{\partial}{\partial r}\right) + \frac{1}{r^2\sin\theta}\frac{\partial}{\partial\theta}\left(\sin\theta\frac{\partial}{\partial\theta}\right) + \frac{1}{r^2\sin^2\theta}\frac{\partial^2}{\partial\phi^2}. \]

It looks forbidding, but it has only two parts: a radial part and an angular part divided by \( r^2 \). That structure is what makes separation possible.

**Worked example.** A trial state is \( \psi = Ce^{-r/a} \). Normalize it:

\[ 1 = |C|^2\int_0^\infty e^{-2r/a}r^2\,dr\int_0^\pi\sin\theta\,d\theta\int_0^{2\pi}d\phi = |C|^2\cdot\frac{a^3}{4}\cdot 2\cdot 2\pi . \]

So \( C = 1/\sqrt{\pi a^3} \). The probability of \( r<a \) follows from the same radial integral with limit \( a \), giving \( 1 - 5e^{-2} = 0.323 \). Only about one third of the probability lies inside the radius \( a \), although the density peaks at the origin.

| Coordinate | Range | Volume factor |
|---|---|---|
| \( r \) | \( 0 \) to \( \infty \) | \( r^2\,dr \) |
| \( \theta \) | \( 0 \) to \( \pi \) | \( \sin\theta\,d\theta \) |
| \( \phi \) | \( 0 \) to \( 2\pi \) | \( d\phi \) |

!!! mascot-warning "Do Not Drop the Volume Factor"
    ![Fermi warning you](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    Integrating \( |\psi|^2 \) with just \( dr\,d\theta\,d\phi \) is the most common error in this chapter, because the coordinates look as innocent as \( x,y,z \). Write \( r^2\sin\theta \) before anything else, and check that \( |\psi|^2 d^3r \) has no units.

#### Diagram: Spherical Volume Element

<iframe src="../../sims/spherical-volume-element-probe/main.html" width="100%" height="603px" scrolling="no"></iframe>

[Run the Spherical Volume Element MicroSim Fullscreen](../../sims/spherical-volume-element-probe/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Spherical Volume Element</summary>
Type: microsim
**sim-id:** spherical-volume-element-probe<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Template:** https://github.com/dmccreary/geometry-course/tree/main/docs/sims/volume-explorer<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** calculate<br/>
**Learning Objective:** The learner will calculate the size of a small spherical volume element at a given position.

**Prerequisites:** spherical coordinates, volume element.

**Evidence of Mastery:** For 3 positions the learner predicts by what factor the cell volume differs from a reference cell. Correct within ±0.05. Mastery is 2 of 3.

**Misconceptions:** Equal coordinate steps enclose equal volumes.

**Instructional Rationale:** Comparing cells numerically makes the r² and sin θ factors concrete.

**Content:** A cell with steps Δr = 0.1, Δθ = 10°, Δφ = 10°, drawn in three dimensions. Reference position r = 1, θ = 90°.

| # | Position | Factor relative to reference | Reason |
|---|---|---|---|
| 1 | r = 2, θ = 90° | 4.00 | Factor r² |
| 2 | r = 1, θ = 30° | 0.50 | Factor sin 30° |
| 3 | r = 3, θ = 30° | 4.50 | 9 × 0.5 |

**Provenance:** Computed from dV ≈ r² sin θ Δr Δθ Δφ; r in arbitrary length units.

**Rules:** r min 0.5, max 3, step 0.5, default 1. θ min 10°, max 170°, step 10°, default 90°. φ min 0°, max 350°, step 10°, default 40°.

**Learner Activity:**

1. The learner types the factor for a given position.
2. The sim moves the cell and shows its volume and ratio.
3. The learner moves the cell freely and notices that φ never changes the volume.

**Feedback:** Two attempts per position; the reason is shown after a correct answer or the second miss. A score out of 3 is shown.

**Starting State:** Reference cell with position 1 posed: "How much bigger is the cell at twice the radius?"

**Chapter Anchors:** Volume element r² sin θ dr dθ dφ.
</details>

### Central Potential

A **central potential** \( V(r) \) depends only on distance from a fixed center. The force it produces points along the radius, and nothing distinguishes one direction from another. By [rotational symmetry](../08-measurement-time-evolution-symmetry/index.md), the Hamiltonian commutes with every component of angular momentum, so angular momentum is conserved, as in Kepler's planetary problem.

Writing the angular part of the Laplacian as \( -\hat{L}^2/\hbar^2 \), where \( \hat{L}^2 \) is the squared angular momentum defined below, gives

\[ \hat{H} = -\frac{\hbar^2}{2m}\frac{1}{r^2}\frac{\partial}{\partial r}\left(r^2\frac{\partial}{\partial r}\right) + \frac{\hat{L}^2}{2mr^2} + V(r). \]

This is the quantum form of the classical split of kinetic energy into radial motion plus \( L^2/2mr^2 \). All angle dependence sits in \( \hat{L}^2 \). Therefore \( \hat{H} \), \( \hat{L}^2 \) and \( \hat{L}_z \) commute with one another and can be given definite values together: they form the [complete set of observables](../07-hilbert-space-operators-uncertainty/index.md) for a spinless particle's bound states in a central potential.

**Worked example.** Which of these potentials are central, and what survives when they are not? \( V = -k/r \) and \( V = \tfrac12 m\omega^2 r^2 \) are central, so \( L_x, L_y, L_z \) are all conserved. Add a uniform electric field, \( V = -k/r + e\mathcal{E}z \). The potential now singles out the \( z \) axis: rotations about \( z \) remain a symmetry, so \( L_z \) is conserved, but \( L^2 \) is not. Stretch the oscillator to \( \tfrac12 m(\omega_1^2x^2 + \omega_2^2y^2 + \omega_3^2z^2) \) with three different frequencies, and no component is conserved.

| Potential | Conserved angular momentum |
|---|---|
| \( V(r) \) | \( L^2, L_x, L_y, L_z \) |
| \( V(r) + e\mathcal{E}z \) | \( L_z \) |
| Three unequal frequencies | none |

Conserved \( L_x, L_y, L_z \) do not commute with each other. As Chapter 8 showed, that forces degeneracy: in any central potential, the energy cannot depend on the orientation of the angular momentum. Each level with angular momentum number \( \ell \) is at least \( (2\ell+1) \)-fold degenerate before any equation is solved. Many-electron atoms are often modeled by an effective central potential, which is why their shells carry the labels developed here.

### Angular and Radial Separation

Try a product, \( \psi(r,\theta,\phi) = R(r)\,Y(\theta,\phi) \). Because \( \hat{L}^2 \) touches only \( Y \), and \( Y \) may be chosen as an eigenfunction, \( \hat{L}^2 Y = \lambda\hbar^2 Y \), the equation \( \hat{H}\psi = E\psi \) splits. This is **angular and radial separation**:

\[ \hat{L}^2 Y = \lambda\hbar^2 Y, \]

\[ -\frac{\hbar^2}{2m}\frac{1}{r^2}\frac{d}{dr}\left(r^2\frac{dR}{dr}\right) + \left[V(r) + \frac{\lambda\hbar^2}{2mr^2}\right]R = ER . \]

The first equation contains no potential and no energy. It is solved once, for all central potentials. The second contains everything specific to the force, and it is one-dimensional.

The angular equation separates again with \( Y = \Theta(\theta)\Phi(\phi) \). The azimuthal factor obeys \( \Phi'' = -m_\ell^2\Phi \), so \( \Phi = e^{im_\ell\phi} \). Requiring the wavefunction to be single-valued, \( \Phi(\phi+2\pi) = \Phi(\phi) \), forces \( m_\ell \) to be an integer. The polar equation then has solutions finite at both poles only if \( \lambda = \ell(\ell+1) \) with \( \ell = 0,1,2,\ldots \) and \( |m_\ell| \le \ell \). Quantization again comes from boundary conditions.

**Worked example.** Test \( Y = \sin\theta\,e^{i\phi} \). Here \( \partial^2Y/\partial\phi^2 = -Y \). The polar operator gives

\[ \frac{1}{\sin\theta}\frac{\partial}{\partial\theta}\left(\sin\theta\cos\theta\right)e^{i\phi} = \frac{\cos^2\theta - \sin^2\theta}{\sin\theta}e^{i\phi}. \]

Adding the \( \phi \) term, \( -e^{i\phi}/\sin\theta \), the sum is \( (\cos^2\theta - \sin^2\theta - 1)e^{i\phi}/\sin\theta = -2\sin\theta\,e^{i\phi} \). Since \( \hat{L}^2 = -\hbar^2\times \) (this angular operator), \( \hat{L}^2Y = 2\hbar^2Y \), so \( \ell = 1 \) and \( m_\ell = 1 \).

#### Diagram: Separation of the Central-Force Problem

<iframe src="../../sims/central-potential-separation-flow/main.html" width="100%" height="608px" scrolling="no"></iframe>

[Run the Separation of the Central-Force Problem MicroSim Fullscreen](../../sims/central-potential-separation-flow/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Separation of the Central-Force Problem</summary>
Type: workflow
**sim-id:** central-potential-separation-flow<br/>
**Library:** Mermaid<br/>
**Status:** Built<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** organize<br/>
**Learning Objective:** The learner will organize the steps of separating the central-potential Schrödinger equation and the condition that quantizes each quantum number.

**Prerequisites:** spherical coordinates, central potential, boundary condition.

**Evidence of Mastery:** The learner matches each of 3 quantum numbers to the condition that quantizes it, and each of 3 equations to what it depends on. Mastery is 5 of 6.

**Misconceptions:** (1) The angular solutions depend on the potential. (2) Quantization is assumed rather than derived.

**Instructional Rationale:** Arranging the chain of equations exposes which inputs affect which outputs.

**Content:** Nodes, each with its infobox text:

| Node | Infobox |
|---|---|
| Full equation | Hψ = Eψ in three variables |
| Radial equation | Depends on V(r), ℓ and E |
| Angular equation | Independent of V(r) and E |
| Azimuthal equation | Φ'' = −m²Φ |
| Polar equation | Depends on ℓ and m |
| Condition on m | Single-valuedness in φ gives integer m |
| Condition on ℓ | Finiteness at θ = 0 and π gives ℓ >= \|m\| |
| Condition on n | Normalizability as r → ∞ gives discrete E |

| Matching item | Correct partner |
|---|---|
| m | single-valuedness |
| ℓ | finiteness at the poles |
| n | normalizability at infinity |
| Radial equation | potential, ℓ, E |
| Polar equation | ℓ, m |
| Azimuthal equation | m only |

**Provenance:** Chapter section "Angular and Radial Separation".

**Rules:** The flow runs from the full equation to radial and angular equations, then from angular to azimuthal and polar; each condition attaches to its equation.

**Learner Activity:**

1. The learner opens each node to read what it depends on.
2. The learner completes the six matches.

**Feedback:** One attempt per match. Incorrect: "Ask which variable the boundary condition refers to." A score out of 6 is shown.

**Starting State:** The top node alone is highlighted: "Which parts of this problem depend on the force?"

**Chapter Anchors:** Angular equation contains no potential and no energy.
</details>

## Angular Momentum and the Angular Solutions

Imagine replacing the electric attraction in hydrogen by a spherical confining wall. At any fixed radius the potential is still the same in every direction. We can keep the same angular functions in both problems. Their separation constants will determine which radial equation each function accompanies.

### Orbital Angular Momentum

**Orbital angular momentum** is the operator version of \( \mathbf{r}\times\mathbf{p} \):

\[ \hat{\mathbf{L}} = \hat{\mathbf{r}}\times\hat{\mathbf{p}}, \qquad \hat{L}_z = -i\hbar\left(x\frac{\partial}{\partial y} - y\frac{\partial}{\partial x}\right) = -i\hbar\frac{\partial}{\partial\phi}. \]

Using \( [\hat{x},\hat{p}_x] = i\hbar \), one finds

\[ [\hat{L}_x,\hat{L}_y] = i\hbar\hat{L}_z \quad(\text{and cyclic}), \qquad [\hat{L}^2,\hat{L}_z] = 0, \]

where \( \hat{L}^2 = \hat{L}_x^2+\hat{L}_y^2+\hat{L}_z^2 \). So we may know the magnitude and one component together, but not two components. The joint eigenvalues are

\[ L^2 = \ell(\ell+1)\hbar^2, \qquad L_z = m_\ell\hbar, \qquad m_\ell = -\ell,\ldots,\ell . \]

A useful picture is a cone: the vector of length \( \sqrt{\ell(\ell+1)}\,\hbar \) with a definite \( z \) projection and no definite azimuth. It is only a picture, since the components \( L_x, L_y \) do not have hidden values.

**Worked example.** For \( \ell = 2 \), the magnitude is \( \sqrt6\,\hbar \approx 2.45\hbar \), and there are five states, \( m_\ell = -2,\ldots,2 \). The angle between the cone and the \( z \) axis is \( \cos\theta = m_\ell/\sqrt6 \):

| \( m_\ell \) | 2 | 1 | 0 |
|---|---|---|---|
| Angle | \( 35.3^\circ \) | \( 65.9^\circ \) | \( 90^\circ \) |

The angle never reaches zero. In the \( m_\ell = 2 \) state, \( \langle L_x^2 + L_y^2\rangle = (6 - 4)\hbar^2 = 2\hbar^2 \), shared equally as \( \hbar^2 \) each. Check this against the [uncertainty relation](../07-hilbert-space-operators-uncertainty/index.md): \( \Delta L_x\Delta L_y = \hbar^2 \ge \tfrac{\hbar}{2}|\langle L_z\rangle| = \hbar^2 \). The bound is saturated.

The algebra of these commutators alone also permits half-integer values. Single-valued spatial wavefunctions exclude them for orbital motion, and [Chapter 10](../10-angular-momentum-spin/index.md) finds them realized as spin. Orbital angular momentum also carries a magnetic moment, which is why magnetic fields split spectral lines.

!!! mascot-tip "Count the Projections"
    ![Fermi giving a tip](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    To sanity-check an angular momentum calculation, count states: a given \( \ell \) must supply \( 2\ell+1 \) of them, and \( \langle L_x^2\rangle + \langle L_y^2\rangle + \langle L_z^2\rangle \) must equal \( \ell(\ell+1)\hbar^2 \).

#### Diagram: Angular Momentum Cones

<iframe src="../../sims/angular-momentum-cone-model/main.html" width="100%" height="583px" scrolling="no"></iframe>

[Run the Angular Momentum Cones MicroSim Fullscreen](../../sims/angular-momentum-cone-model/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Angular Momentum Cones</summary>
Type: microsim
**sim-id:** angular-momentum-cone-model<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** calculate<br/>
**Learning Objective:** The learner will calculate the angle between the angular momentum cone and the z axis from ℓ and m.

**Prerequisites:** orbital angular momentum eigenvalues, cone picture.

**Evidence of Mastery:** For 4 (ℓ, m) pairs the learner types the angle. Correct within ±1°. Mastery is 3 of 4.

**Misconceptions:** (1) The vector can point exactly along z. (2) The magnitude is ℓħ. (3) The cone is a real precession with a definite position in time.

**Instructional Rationale:** Computing before drawing separates magnitude from projection.

**Content:**

| ℓ | m | Angle | Reason |
|---|---|---|---|
| 1 | 1 | 45.0° | cos θ = 1/√2 |
| 2 | 2 | 35.3° | cos θ = 2/√6 |
| 2 | 1 | 65.9° | cos θ = 1/√6 |
| 3 | −3 | 150.0° | cos θ = −3/√12 |

A note reads: "The cone shows allowed directions, not a motion."

**Provenance:** Computed from cos θ = m/√(ℓ(ℓ+1)).

**Rules:** ℓ min 0, max 5, step 1, default 2. m min −ℓ, max ℓ, step 1, default ℓ. For ℓ = 0 no direction is shown.

**Learner Activity:**

1. The learner types an angle for a given pair.
2. The sim draws the cone and vector length.
3. The learner raises ℓ with m = ℓ and notices the angle shrinking but never vanishing.

**Feedback:** Two attempts per pair; the reason is shown afterward. A score out of 4 is shown.

**Starting State:** ℓ = 2 with no cone drawn: "How close can the vector get to the z axis?"

**Chapter Anchors:** For ℓ = 2: angles 35.3°, 65.9°, 90°.
</details>

### Legendre Polynomials

For \( m_\ell = 0 \), the polar equation in the variable \( u = \cos\theta \) is Legendre's equation,

\[ \frac{d}{du}\left[(1-u^2)\frac{dP}{du}\right] + \ell(\ell+1)P = 0 . \]

A power series solution stays finite at \( u = \pm1 \) only if it terminates, which requires integer \( \ell \). The results are the **Legendre polynomials** \( P_\ell(u) \), normalized by \( P_\ell(1) = 1 \):

| \( \ell \) | \( P_\ell(u) \) |
|---|---|
| 0 | 1 |
| 1 | \( u \) |
| 2 | \( (3u^2-1)/2 \) |
| 3 | \( (5u^3-3u)/2 \) |

They are orthogonal, \( \int_{-1}^{1}P_\ell P_{\ell'}du = 2\delta_{\ell\ell'}/(2\ell+1) \), and have parity \( (-1)^\ell \). For \( m_\ell\ne0 \) one uses the associated functions \( P_\ell^{m}(u) \), built from the \( |m| \)th derivative times \( (1-u^2)^{|m|/2} \).

**Worked example.** Expand \( \cos^2\theta = u^2 \). From \( P_2 \), \( u^2 = \tfrac13 P_0 + \tfrac23 P_2 \). So a state with angular dependence \( \cos^2\theta \) mixes \( \ell = 0 \) and \( \ell = 2 \). The probabilities are proportional to coefficient squared times the integral of \( P_\ell^2 \): \( (1/9)(2) = 2/9 \) and \( (4/9)(2/5) = 8/45 \). Normalized, \( \ell = 0 \) has probability \( 5/9 \) and \( \ell = 2 \) has \( 4/9 \).

#### Diagram: Legendre Polynomial Explorer

<iframe src="../../sims/legendre-node-counting-plot/main.html" width="100%" height="594px" scrolling="no"></iframe>

[Run the Legendre Polynomial Explorer MicroSim Fullscreen](../../sims/legendre-node-counting-plot/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Legendre Polynomial Explorer</summary>
Type: chart
**sim-id:** legendre-node-counting-plot<br/>
**Library:** Plotly<br/>
**Status:** Built<br/>
**Template:** https://github.com/dmccreary/functions/tree/main/docs/sims/polynomial-graph-explorer<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** examine<br/>
**Learning Objective:** The learner will examine plots of Legendre polynomials to relate ℓ to the number of nodes and the parity.

**Prerequisites:** Legendre polynomial, parity, node.

**Evidence of Mastery:** For 3 unlabeled curves the learner identifies ℓ. Mastery is 3 of 3.

**Misconceptions:** ℓ counts the peaks of the curve.

**Instructional Rationale:** Identification from features requires reading structure, not recall of formulas.

**Content:** P_0 to P_5 on −1 <= u <= 1, each with a polar plot of |P_ℓ(cos θ)|². Quiz curves in order: P_3, P_2, P_4, with answers 3 (three nodes, odd), 2 (two nodes, even), 4 (four nodes, even).

**Provenance:** Standard Legendre polynomials, generated by the recursion in Rules.

**Rules:** (ℓ+1)P_{ℓ+1} = (2ℓ+1)u P_ℓ − ℓ P_{ℓ−1}. ℓ min 0, max 5, step 1, default 1. Nodes equal ℓ; parity is (−1)^ℓ.

**Learner Activity:**

1. The learner steps through ℓ and counts zeros.
2. The learner identifies the three quiz curves.

**Feedback:** One attempt per curve. Incorrect: "Count the crossings of zero, not the peaks." A score out of 3 is shown.

**Starting State:** P_1 with the question "What changes each time ℓ goes up by one?"

**Chapter Anchors:** P_ℓ(1) = 1; parity (−1)^ℓ.
</details>

### Spherical Harmonics

The normalized angular eigenfunctions are the **spherical harmonics** \( Y_\ell^{m}(\theta,\phi) \propto P_\ell^{|m|}(\cos\theta)e^{im\phi} \), where \( m \) is short for \( m_\ell \). They satisfy \( \hat{L}^2Y = \ell(\ell+1)\hbar^2Y \), \( \hat{L}_zY = m\hbar Y \), are orthonormal on the sphere and are complete: any function of direction can be expanded in them. With the usual sign convention,

| State | Function |
|---|---|
| \( Y_0^0 \) | \( 1/\sqrt{4\pi} \) |
| \( Y_1^0 \) | \( \sqrt{3/4\pi}\,\cos\theta \) |
| \( Y_1^{\pm1} \) | \( \mp\sqrt{3/8\pi}\,\sin\theta\,e^{\pm i\phi} \) |
| \( Y_2^0 \) | \( \sqrt{5/16\pi}\,(3\cos^2\theta-1) \) |

Under inversion, \( Y_\ell^m \) picks up \( (-1)^\ell \). Since \( e^{im\phi} \) has unit magnitude, \( |Y_\ell^m|^2 \) is always symmetric about the \( z \) axis.

**Worked example.** Decompose \( f = \sqrt{3/4\pi}\,\sin\theta\cos\phi \), the angular part of \( x/r \). Using \( \cos\phi = (e^{i\phi}+e^{-i\phi})/2 \),

\[ f = \frac{Y_1^{-1} - Y_1^{1}}{\sqrt2}. \]

A measurement of \( L_z \) gives \( \pm\hbar \), each with probability 1/2, never 0, while \( L^2 = 2\hbar^2 \) with certainty.

#### Diagram: Spherical Harmonic Shapes

<iframe src="../../sims/spherical-harmonic-shape-viewer/main.html" width="100%" height="600px" scrolling="no"></iframe>

[Run the Spherical Harmonic Shapes MicroSim Fullscreen](../../sims/spherical-harmonic-shape-viewer/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Spherical Harmonic Shapes</summary>
Type: microsim
**sim-id:** spherical-harmonic-shape-viewer<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** deconstruct<br/>
**Learning Objective:** The learner will deconstruct a spherical harmonic shape into its values of ℓ and |m|.

**Prerequisites:** spherical harmonics, node, ℓ and m.

**Evidence of Mastery:** For 4 shapes the learner picks ℓ and |m|. Both must be right. Mastery is 3 of 4.

**Misconceptions:** (1) The surfaces are electron orbits. (2) |Y|² depends on φ.

**Instructional Rationale:** Reading nodal cones backward to quantum numbers tests the structure.

**Content:** A rotatable surface with radius |Y_ℓ^m(θ,φ)|², labeled "angular probability density, not an orbit".

| # | Shape | ℓ | \|m\| | Why |
|---|---|---|---|---|
| 1 | Sphere | 0 | 0 | No angular dependence |
| 2 | Two lobes along z | 1 | 0 | One nodal plane, the equator |
| 3 | Torus around z | 1 | 1 | Vanishes only on the axis |
| 4 | Two polar lobes and an equatorial ring | 2 | 0 | Two nodal cones |

**Provenance:** Chapter table of spherical harmonics.

**Rules:** Radius proportional to |Y|². ℓ min 0, max 3, step 1, default 0; m from −ℓ to ℓ in steps of 1. Number of nodal cones or planes in θ (excluding the axis) is ℓ − |m|.

**Learner Activity:**

1. The learner examines a shape from several directions.
2. The learner selects ℓ and |m|.
3. In free mode the learner compares m and −m, which look identical.

**Feedback:** Two attempts per shape; the "Why" text follows. A score out of 4 is shown.

**Starting State:** Shape 1 without labels: "Which quantum numbers make this?"

**Chapter Anchors:** |Y|² is symmetric about z.
</details>

## The Radial Problem

### Radial Equation

Set \( u(r)=rR(r) \). Substituting \( R=u/r \) gives \( r^2R'=ru'-u \). Differentiate once more and the two first derivatives cancel, leaving \( (r^2R')'=ru'' \). Thus the radial part of the Laplacian becomes \( u''/r \). Multiply the equation by \( r \), and with \( \lambda = \ell(\ell+1) \) the **radial equation** becomes

\[ -\frac{\hbar^2}{2m}\frac{d^2u}{dr^2} + \left[V(r) + \frac{\ell(\ell+1)\hbar^2}{2mr^2}\right]u = Eu . \]

This is a one-dimensional Schrödinger equation on \( r>0 \) with two conditions: \( u(0)=0 \), so that \( R \) stays finite, and \( \int_0^\infty|u|^2dr = 1 \). The quantity \( |u|^2 \) is a probability per unit radius.

**Worked example.** Near the origin, for \( \ell>0 \) and \( V \) less singular than \( 1/r^2 \), the centrifugal term dominates and \( u'' \approx \ell(\ell+1)u/r^2 \). Trying \( u = r^s \) gives \( s(s-1) = \ell(\ell+1) \), so \( s = \ell+1 \) or \( -\ell \). The second is rejected, leaving \( R \approx r^\ell \). For \( \ell=0 \) the centrifugal term vanishes. In hydrogen the regular solution begins with \( u(r)\propto r \), so \( R=u/r \) approaches a finite nonzero value. Only these s states have nonzero density at the nucleus. That fact controls hyperfine structure, including the hydrogen 21 cm line and the cesium clock transition, and nuclear capture of atomic electrons.

### Effective Potential

The bracket in the radial equation is the **effective potential**,

\[ V_{\text{eff}}(r) = V(r) + \frac{\ell(\ell+1)\hbar^2}{2mr^2}. \]

The added term is the **centrifugal barrier**. It pushes probability outward as \( \ell \) grows, and it lets us use one-dimensional intuition: turning points, tunneling, node counting.

**Worked example.** For hydrogen, write \( \rho = r/a_0 \), where \( a_0 \) is the Bohr radius defined below. Then

\[ V_{\text{eff}} = 13.6\ \text{eV}\left(-\frac{2}{\rho} + \frac{\ell(\ell+1)}{\rho^2}\right). \]

For \( \ell\ge1 \), setting the derivative to zero gives a minimum at \( \rho = \ell(\ell+1) \) with depth \( -13.6\ \text{eV}/\ell(\ell+1) \). For \( \ell=1 \) that is \( -6.8 \) eV at \( 2a_0 \), so no \( \ell=1 \) level can lie below \( -6.8 \) eV. The lowest one is at \( -3.4 \) eV.

#### Diagram: Effective Potential and Turning Points

<iframe src="../../sims/centrifugal-barrier-turning-points/main.html" width="100%" height="642px" scrolling="no"></iframe>

[Run the Effective Potential and Turning Points MicroSim Fullscreen](../../sims/centrifugal-barrier-turning-points/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Effective Potential and Turning Points</summary>
Type: chart
**sim-id:** centrifugal-barrier-turning-points<br/>
**Library:** Plotly<br/>
**Status:** Built<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** examine<br/>
**Learning Objective:** The learner will examine the hydrogen effective potential to determine which energies are possible for a given ℓ and where the classical turning points lie.

**Prerequisites:** effective potential, turning point, Bohr radius.

**Evidence of Mastery:** For 4 (ℓ, E) cases the learner answers "no bound state possible" or "has a classically allowed region". Mastery is 3 of 4.

**Misconceptions:** (1) The centrifugal barrier is a new physical force. (2) Any ℓ can have the ground-state energy.

**Instructional Rationale:** Comparing a level with the curve applies one-dimensional reasoning to the radial problem.

**Content:**

| ℓ | E (eV) | Answer | Reason |
|---|---|---|---|
| 0 | −13.6 | allowed region | No barrier for ℓ = 0 |
| 1 | −13.6 | no bound state | Below the minimum of −6.8 eV |
| 1 | −3.4 | allowed region | Above −6.8 eV |
| 2 | −3.4 | no bound state | Below the minimum of −2.27 eV |

**Provenance:** V_eff formula and values from "Effective Potential".

**Rules:** V_eff/13.6 eV = −2/ρ + ℓ(ℓ+1)/ρ². ρ from 0.1 to 40. ℓ min 0, max 4, step 1, default 1. E min −15, max −0.5, step 0.1, default −3.4 eV. Turning points are where E = V_eff.

**Learner Activity:**

1. The learner moves the energy line and reads the turning points.
2. The learner answers the four cases.

**Feedback:** One attempt per case, reason shown after. A score out of 4 is shown.

**Starting State:** ℓ = 1, E = −3.4 eV: "Where could a classical particle of this energy be?"

**Chapter Anchors:** Minimum at ρ = ℓ(ℓ+1), depth −13.6/ℓ(ℓ+1) eV.
</details>

### Infinite Spherical Well

The **infinite spherical well** has \( V = 0 \) for \( r<a \) and infinite outside. Regular solutions of the radial equation are spherical Bessel functions, \( R = j_\ell(kr) \), with \( j_0(x) = \sin x/x \). The wall requires \( j_\ell(ka)=0 \), so \( E = \hbar^2z^2/2ma^2 \), where \( z \) is a zero of \( j_\ell \). The lowest zeros are 3.142 (\( \ell=0 \)), 4.493 (\( \ell=1 \)), 5.763 (\( \ell=2 \)) and 6.283 (second \( \ell=0 \)). For an electron with \( a = 0.5 \) nm these give 1.50, 3.08, 5.06 and 6.02 eV. Each level has degeneracy \( 2\ell+1 \), so the first three hold 1, 3 and 5 states. This model is a first approximation for an electron in a spherical nanocrystal and, with nucleons in place of electrons, for shells in a nucleus.

## Hydrogen

### Two-Body Reduced Mass

A hydrogen atom is two particles, a proton and an electron. For a potential that depends only on their separation \( \mathbf{r} = \mathbf{r}_e - \mathbf{r}_p \), changing variables to \( \mathbf{r} \) and the center of mass splits the Hamiltonian into a free particle of mass \( M = m_e+m_p \) and one particle moving in \( V(r) \) with the **two-body reduced mass**

\[ \mu = \frac{m_em_p}{m_e+m_p}. \]

Every one-particle result then holds with \( m\to\mu \). Energies are proportional to \( \mu \), and lengths to \( 1/\mu \).

**Worked example.** For hydrogen \( m_p/m_e = 1836.15 \), so \( \mu = 0.999456\,m_e \). Deuterium, with a heavier nucleus, has a slightly larger \( \mu \). The red line from level 3 to level 2 lies at 656.47 nm in vacuum for hydrogen and 656.29 nm for deuterium, a shift of 0.18 nm that a good spectrograph resolves; this isotope shift is how deuterium was identified. In positronium, an electron bound to a positron, \( \mu = m_e/2 \), so all binding energies are half those of hydrogen. In semiconductors the same formula, with effective masses and a dielectric constant, describes excitons.

### Coulomb Potential

Electrostatics gives the potential energy of an electron and a nucleus of charge \( Ze \), the **Coulomb potential**:

\[ V(r) = -\frac{Ze^2}{4\pi\epsilon_0 r}, \qquad \frac{e^2}{4\pi\epsilon_0} = 1.440\ \text{eV nm}. \]

It is central, attractive and long-ranged. Because it falls off so slowly it supports infinitely many bound states, crowding toward \( E=0 \); positive energies form a continuum of scattering states.

**Worked example.** At \( r = 0.0529 \) nm with \( Z=1 \), \( V = -1.440/0.0529 = -27.2 \) eV. An estimate from the uncertainty principle explains why the atom does not collapse. Confine the electron within \( r \), so \( p\sim\hbar/r \). Then \( E(r)\approx \hbar^2/2\mu r^2 - e^2/4\pi\epsilon_0 r \). The first term wins at small \( r \). The minimum lies at \( r = 4\pi\epsilon_0\hbar^2/\mu e^2 \) with \( E = -13.6 \) eV. The exact agreement is fortunate, but the scaling is the real lesson: kinetic cost \( 1/r^2 \) beats potential gain \( 1/r \), resolving the [classical instability](../01-classical-physics-breaks/index.md).

### Hydrogen Atom

The **hydrogen atom** problem is the radial equation with the Coulomb potential. For \( E<0 \), define \( \kappa = \sqrt{-2\mu E}/\hbar \). The asymptotic behavior suggests

\[ u(r) = r^{\ell+1}e^{-\kappa r}\,v(r). \]

Substituting a power series \( v = \sum_j c_j r^j \) yields the recursion

\[ c_{j+1} = \frac{2\kappa\,(j+\ell+1) - 2/a}{(j+1)(j+2\ell+2)}\,c_j, \qquad a = \frac{4\pi\epsilon_0\hbar^2}{Z\mu e^2}. \]

If the series never ends, \( v \) grows like \( e^{2\kappa r} \) and ruins normalization. It must therefore terminate at some \( j_{\max} \), which requires \( \kappa = 1/na \) with \( n = j_{\max}+\ell+1 \). The energy is quantized by this one requirement. The polynomials \( v \) are the associated Laguerre polynomials.

**Worked example.** Take \( n=2, \ell=0 \). Then \( \kappa = 1/2a \) and \( j_{\max}=1 \). The recursion gives \( c_1 = (2\kappa - 2/a)c_0/2 = -c_0/2a \), and \( c_2 = 0 \). So

\[ R_{20}\propto\left(1-\frac{r}{2a}\right)e^{-r/2a}, \]

with one radial node at \( r=2a \).

| Step | Condition | Outcome |
|---|---|---|
| Small \( r \) | finite \( R \) | \( u\sim r^{\ell+1} \) |
| Large \( r \) | normalizable | \( u\sim e^{-\kappa r} \) |
| Series | must terminate | \( \kappa = 1/na \) |

!!! mascot-encourage "A Long Derivation"
    ![Fermi encouraging you](../../img/mascot/encouraging.png){ class="mascot-admonition-img" }
    This is the longest calculation in the book so far, and losing the thread is normal. It is the oscillator's series method from Chapter 5 again: peel off the asymptotic behavior, find the recursion, and force it to stop.

### Principal Quantum Number

The **principal quantum number** \( n = 1,2,3,\ldots \) is the integer that fixes the energy and the overall size of a hydrogen state. It equals \( j_{\max}+\ell+1 \), so for a given \( n \) only \( \ell = 0,1,\ldots,n-1 \) are possible. The number of radial nodes is \( n-\ell-1 \). The mean radius is

\[ \langle r\rangle = \frac a2\left[3n^2 - \ell(\ell+1)\right]. \]

**Worked example.** For \( n=1 \) the mean radius is \( 1.5a \). For the 2s and 2p states it is \( 6a \) and \( 5a \). For \( n=100, \ell=99 \), it is \( 10{,}050a \), about half a micrometer. Such **Rydberg atoms** are enormous and easily disturbed by electric fields, which makes them useful as field sensors. Note that states with the same \( n \) but different \( \ell \) have the same energy and different sizes.

### Orbital and Magnetic Numbers

The **orbital and magnetic numbers** are \( \ell \) and \( m_\ell \). The orbital number \( \ell = 0,\ldots,n-1 \) sets the magnitude of angular momentum; the magnetic number \( m_\ell = -\ell,\ldots,\ell \) sets its \( z \) component. Spectroscopists write \( \ell = 0,1,2,3 \) as s, p, d, f, so "3d" means \( n=3, \ell=2 \).

**Worked example.** The \( n=3 \) shell contains:

| Subshell | \( \ell \) | \( m_\ell \) values | States | Radial nodes |
|---|---|---|---|---|
| 3s | 0 | 0 | 1 | 2 |
| 3p | 1 | \(-1,0,1\) | 3 | 1 |
| 3d | 2 | \(-2\) to \(2\) | 5 | 0 |

That is nine states. Each has \( L^2 = \ell(\ell+1)\hbar^2 \). Contrast this with the Bohr model of [Chapter 1](../01-classical-physics-breaks/index.md), which assigned the ground state one unit \( \hbar \) of angular momentum; the correct value is zero. A magnetic field splits states of different \( m_\ell \), which is the origin of the name.

!!! mascot-warning "Three Labels, Different Jobs"
    ![Fermi warning you](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    A state such as \( n=2, \ell=2 \) does not exist, and neither does \( \ell=1, m_\ell=2 \). Before computing, check \( \ell \le n-1 \) and \( |m_\ell|\le\ell \).

### Hydrogen Energy Levels

The **hydrogen energy levels** follow from \( \kappa = 1/na \):

\[ E_n = -\frac{\mu}{2\hbar^2}\left(\frac{Ze^2}{4\pi\epsilon_0}\right)^{\!2}\frac{1}{n^2} = -\frac{13.6\ \text{eV}}{n^2}\quad(Z=1). \]

They are \( -13.6, -3.40, -1.51, -0.85 \) eV for \( n = 1 \) to 4. These are the Bohr values, now derived. The ionization energy from the ground state is therefore 13.6 eV, and raising an atom from \( n=1 \) to \( n=2 \) costs \( 13.6 - 3.40 = 10.2 \) eV, the Lyman-alpha photon at about 122 nm. The spacing shrinks rapidly: levels crowd together just below \( E=0 \), where the continuum begins. Fine structure, hyperfine structure and the Lamb shift add small corrections treated in [Chapter 14](../14-perturbation-variational-wkb/index.md).

### Radial Wavefunction

The **radial wavefunction** \( R_{n\ell}(r) = u_{n\ell}/r \) carries the size and radial nodes of a state. The full state is \( \psi_{n\ell m} = R_{n\ell}(r)\,Y_\ell^m(\theta,\phi) \). The first three are:

| State | \( R_{n\ell}(r) \) |
|---|---|
| 1s | \( 2a^{-3/2}e^{-r/a} \) |
| 2s | \( \dfrac{a^{-3/2}}{\sqrt2}\left(1-\dfrac{r}{2a}\right)e^{-r/2a} \) |
| 2p | \( \dfrac{a^{-3/2}}{\sqrt{24}}\,\dfrac{r}{a}\,e^{-r/2a} \) |

**Worked example.** Check the orthogonality of 1s and 2s. With \( x = r/a \), the overlap is proportional to

\[ \int_0^\infty\left(1-\frac x2\right)e^{-3x/2}x^2\,dx = \frac{16}{27} - \frac12\cdot\frac{32}{27} = 0 . \]

The sign change of 2s at \( x=2 \) is what allows this. The 1s and 2p states are orthogonal for a different reason: their angular parts differ, so the angular integral vanishes whatever the radial overlap.

### Radial Probability Density

Imagine moving a tiny detector of fixed volume away from the nucleus. Then imagine covering an entire spherical shell with copies of that detector. Twice the radius takes four times as many copies at the same shell thickness. The count in one detector can fall while the combined count rises.

The **radial probability density** \( P(r) = r^2|R_{n\ell}(r)|^2 \) gives the probability per unit radius of finding the electron between \( r \) and \( r+dr \), in any direction. For 1s, \( P = 4r^2e^{-2r/a}/a^3 \), which vanishes at the origin and peaks at \( r=a \). The volume density \( |\psi_{100}|^2 \), by contrast, is largest at the origin. The 2p density peaks at \( 4a \), and the outer, larger peak of 2s lies at \( 5.24a \).

To find a probability, integrate \( P \). For 1s the chance of \( r<a \) is 0.323, as computed earlier for the same function, so two thirds of the time the electron is found beyond the most probable radius.

### Bohr Radius

The **Bohr radius** is the natural length of hydrogen,

\[ a_0 = \frac{4\pi\epsilon_0\hbar^2}{m_ee^2} = 0.0529\ \text{nm}. \]

It is defined with the electron mass; the length \( a \) used above is \( a_0 m_e/\mu Z \), which for hydrogen differs from \( a_0 \) by 0.05%. In the 1s state \( a \) is the most probable radius, though not the mean radius (\( 1.5a \)) and not a sharp orbit. It sets the scale of chemistry: atomic sizes and bond lengths are a few \( a_0 \). The corresponding energy unit, the **hartree**, is \( e^2/4\pi\epsilon_0a_0 = 27.2 \) eV.

#### Diagram: Radial Wavefunction Explorer

<iframe src="../../sims/hydrogen-radial-density-comparator/main.html" width="100%" height="628px" scrolling="no"></iframe>

[Run the Radial Wavefunction Explorer MicroSim Fullscreen](../../sims/hydrogen-radial-density-comparator/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Radial Wavefunction Explorer</summary>
Type: chart
**sim-id:** hydrogen-radial-density-comparator<br/>
**Library:** Plotly<br/>
**Status:** Built<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** compare<br/>
**Learning Objective:** The learner will compare radial wavefunctions and radial probability densities of hydrogen states by node count and peak position.

**Prerequisites:** radial wavefunction, radial probability density, quantum numbers.

**Evidence of Mastery:** The learner answers 4 comparison questions before the second curve is drawn. Mastery is 3 of 4.

**Misconceptions:** (1) The electron is most likely found at the nucleus in radius. (2) States of equal energy have equal sizes.

**Instructional Rationale:** Paired comparison isolates the effect of one quantum number at a time.

**Content:** States 1s, 2s, 2p, 3s, 3p, 3d, with R and P plotted against r/a.

| State | Radial nodes | Most probable r/a | Mean r/a |
|---|---|---|---|
| 1s | 0 | 1.00 | 1.5 |
| 2s | 1 | 5.24 | 6.0 |
| 2p | 0 | 4.00 | 5.0 |
| 3s | 2 | 13.07 | 13.5 |
| 3p | 1 | 12.00 | 12.5 |
| 3d | 0 | 9.00 | 10.5 |

| Question | Answer | Why |
|---|---|---|
| Which has the larger mean radius, 2s or 2p? | 2s | Lower ℓ, larger mean at fixed n |
| Which has more radial nodes, 3s or 3d? | 3s | Nodes number n − ℓ − 1 |
| Which is nonzero at r = 0 in R, 2s or 2p? | 2s | Only ℓ = 0 reaches the nucleus |
| Where does P for 1s peak? | r = a | The r² factor vanishes at the origin |

**Provenance:** Table values computed from the hydrogen radial functions; formulas in "Radial Wavefunction".

**Rules:** P = r²R². r/a from 0 to 30. Nodes counted excluding r = 0.

**Learner Activity:**

1. The learner views one state.
2. The learner predicts an answer, then overlays the other state.

**Feedback:** One attempt per question, the "Why" text shown after. A score out of 4 is shown.

**Starting State:** 1s with R and P both shown: "Why do these two curves peak in different places?"

**Chapter Anchors:** 1s peak at a; 2p at 4a; 2s outer peak at 5.24a; mean radii 1.5a, 6a, 5a.
</details>

### Atomic Orbital

An **atomic orbital** is a one-electron spatial wavefunction of an atom. It is not a path. The states \( \psi_{n\ell m} \) with \( m\ne0 \) are complex; chemists usually combine \( \pm m \) pairs into real orbitals. Because the combined states share \( n \) and \( \ell \), they are still energy and \( L^2 \) eigenstates, though no longer \( L_z \) eigenstates.

**Worked example.** The **p orbitals** are

\[ p_z = \psi_{n10}, \qquad p_x = \frac{\psi_{n,1,-1}-\psi_{n,1,1}}{\sqrt2}\propto\frac{x}{r}, \qquad p_y = \frac{i(\psi_{n,1,-1}+\psi_{n,1,1})}{\sqrt2}\propto\frac{y}{r}. \]

Each is a two-lobed shape along its axis with a nodal plane through the nucleus, and the two lobes have opposite sign. That sign matters when orbitals of neighboring atoms overlap: equal signs build up charge between the nuclei and bond, opposite signs cancel. Summing \( |p_x|^2+|p_y|^2+|p_z|^2 \) gives a spherically symmetric density, so a filled subshell has no preferred direction. Quantum chemistry builds molecular wavefunctions from such orbitals.

#### Diagram: Orbital Cross Sections

<iframe src="../../sims/hydrogen-orbital-slice-identifier/main.html" width="100%" height="573px" scrolling="no"></iframe>

[Run the Orbital Cross Sections MicroSim Fullscreen](../../sims/hydrogen-orbital-slice-identifier/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Orbital Cross Sections</summary>
Type: microsim
**sim-id:** hydrogen-orbital-slice-identifier<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Template:** https://github.com/dmccreary/chemistry/tree/main/docs/sims/orbital-shape-visualizer<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** differentiate<br/>
**Learning Objective:** The learner will differentiate hydrogen orbitals by their radial and angular nodes in a plane cross section.

**Prerequisites:** atomic orbital, radial node, angular node.

**Evidence of Mastery:** The learner names n and ℓ for 4 unlabeled cross sections. Mastery is 3 of 4.

**Misconceptions:** (1) Orbitals are solid objects with sharp edges. (2) Every node is a plane.

**Instructional Rationale:** Counting both node types links the picture to n and ℓ.

**Content:** Probability density in the x-z plane, with the sign of the real wavefunction available as a toggle.

| # | Orbital | Radial nodes | Angular nodes | Why |
|---|---|---|---|---|
| 1 | 2s | 1 | 0 | A ring of zero density |
| 2 | 2p_z | 0 | 1 | The plane z = 0 |
| 3 | 3p_z | 1 | 1 | Plane and ring |
| 4 | 3d_z² | 0 | 2 | Two nodal cones |

**Provenance:** Computed from the hydrogen radial functions and spherical harmonics.

**Rules:** Total nodes n − 1; angular nodes ℓ; radial nodes n − ℓ − 1. The plane shown extends to 20a. Brightness scaled to each orbital's own maximum, and labeled so.

**Learner Activity:**

1. The learner inspects a slice and counts nodes.
2. The learner selects n and ℓ.
3. The learner turns on the sign display and compares neighboring lobes.

**Feedback:** Two attempts per slice; "Why" text shown after. A score out of 4 is shown.

**Starting State:** Slice 1 unlabeled: "Where does the density vanish?"

**Chapter Anchors:** A p orbital has a nodal plane and lobes of opposite sign.
</details>

### Hydrogen Degeneracy

The **hydrogen degeneracy** is the count of states sharing \( E_n \):

\[ \sum_{\ell=0}^{n-1}(2\ell+1) = n^2 \]

spatial states, or \( 2n^2 \) including the electron's spin. The \( 2\ell+1 \) part follows from rotational symmetry. The equality of different \( \ell \) is extra, special to the \( 1/r \) potential, and comes from a hidden conserved quantity, the quantum Laplace-Runge-Lenz vector. Any deviation from \( 1/r \), such as screening by other electrons, splits s from p from d, which shapes the periodic table. For \( n=3 \), rotational symmetry alone would predict separate levels of 1, 3 and 5 states; the Coulomb potential merges them into one level of 9, or 18 with spin.

### Hydrogen Spectrum

The **hydrogen spectrum** consists of photons emitted or absorbed in transitions, with

\[ \frac1\lambda = R_H\left(\frac{1}{n_f^2}-\frac{1}{n_i^2}\right), \qquad R_H = 1.0968\times10^{7}\ \text{m}^{-1}. \]

Transitions ending on \( n_f = 1 \) (Lyman) are ultraviolet, those ending on 2 (Balmer) include the visible lines, and those ending on 3 (Paschen) are infrared. The \( 3\to2 \) line is at 656.47 nm in vacuum (656.28 nm in air). Astronomers read these lines to find the composition and motion of gas. Each series has a short-wavelength limit at \( n_i\to\infty \), equal to \( n_f^2/R_H \): 91.2 nm for Lyman and 365 nm for Balmer.

#### Diagram: Hydrogen Spectral Lines

<iframe src="../../sims/hydrogen-spectral-lines/main.html" width="100%" height="554px" scrolling="no"></iframe>

[Run the Hydrogen Spectral Lines MicroSim Fullscreen](../../sims/hydrogen-spectral-lines/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Hydrogen Spectral Lines (reused MicroSim)</summary>
Type: microsim
**sim-id:** hydrogen-spectral-lines<br/>
**Library:** p5.js<br/>
**Status:** Reused<br/>
**Source:** https://dmccreary.github.io/quantum-mechanics/sims/hydrogen-spectral-lines/<br/>
**Source Repo:** https://github.com/dmccreary/quantum-mechanics/tree/main/docs/sims/hydrogen-spectral-lines<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** calculate<br/>
**Learning Objective:** The learner will calculate which hydrogen transitions give visible, ultraviolet or infrared lines.

Reused from this book's Chapter 1.
</details>

### Hydrogen-Like Ions

**Hydrogen-like ions** have one electron and nuclear charge \( Ze \): He\(^+\), Li\(^{2+}\) and so on. Replace \( e^2 \) by \( Ze^2 \): energies scale as \( Z^2 \) and sizes as \( 1/Z \),

\[ E_n \approx -13.6\ \text{eV}\,\frac{Z^2}{n^2}, \qquad a = \frac{m_e}{\mu}\frac{a_0}{Z}. \]

He\(^+\) therefore has an ionization energy of 54.4 eV. Its \( 6\to4 \) line, at 656.20 nm in vacuum, falls close to hydrogen's 656.47 nm; the difference is due to reduced mass. For large \( Z \), relativistic corrections become important, since the electron's speed is of order \( Z\alpha c \), with \( \alpha\approx1/137 \).

### Virial Theorem

For a stationary state, the time derivative of \( \langle\mathbf{r}\cdot\mathbf{p}\rangle \) vanishes, and the [Ehrenfest theorem](../08-measurement-time-evolution-symmetry/index.md) then gives the **virial theorem**, \( 2\langle T\rangle = \langle\mathbf{r}\cdot\nabla V\rangle \), where \( T \) is kinetic energy. For \( V\propto r^k \) this is \( 2\langle T\rangle = k\langle V\rangle \). The Coulomb case, \( k=-1 \), gives \( \langle T\rangle = -E_n \) and \( \langle V\rangle = 2E_n \): for 1s, 13.6 eV and \( -27.2 \) eV. It also yields \( \langle 1/r\rangle = 1/n^2a \) with no integral.

!!! mascot-thinking "One Atom, Solved Exactly"
    ![Fermi thinking](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    Hydrogen is less a special case than the reference frame for everything harder. Ask of any other atom or ion: what changes the charge, the mass or the shape of \( 1/r \)?

## Key Takeaways

- Separable potentials give product states and additive energies.
- In a central potential \( \hat{H}, \hat{L}^2, \hat{L}_z \) commute, and the angular solutions \( Y_\ell^m \) are universal.
- The radial problem is one-dimensional in \( u = rR \) with a centrifugal barrier.
- Hydrogen has \( E_n = -13.6\ \text{eV}/n^2 \), with \( n^2 \) spatial states per level.
- \( |\psi|^2 \) is a density per volume, while \( r^2R^2 \) is a density per radius.
- Reduced mass and nuclear charge rescale the results to deuterium, positronium and one-electron ions.

!!! mascot-celebration "Hydrogen Conquered"
    ![Fermi celebrating](../../img/mascot/celebration.png){ class="mascot-admonition-img" }
    You separated a three-dimensional equation, built the spherical harmonics, and derived the hydrogen spectrum from a series that had to stop. The math checks out, to the accuracy that fine structure will soon sharpen.

[Next: Angular Momentum and Spin](../10-angular-momentum-spin/index.md)

[See Annotated References](./references.md)
