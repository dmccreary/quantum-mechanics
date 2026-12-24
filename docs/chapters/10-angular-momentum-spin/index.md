---
title: "Angular Momentum and Spin"
description: "Ladder operators, Stern-Gerlach experiments, spin one-half, Pauli matrices, the Bloch sphere and the addition of angular momenta."
generated_by: claude skill chapter-content-generator
date: "2026-12-23 20:56:17"
version: 1.11
---

# Angular Momentum and Spin

## Summary

This chapter develops ladder operators for angular momentum, introduces spin through Stern-Gerlach experiments, and combines angular momenta. Students will be able to work with Pauli matrices and construct singlet and triplet states.

## Concepts Covered

<details markdown="1">
<summary>18 concepts and their impact scores</summary>

| Concept | Concept Impact Score |
|---------|-----------------------|
| Angular Momentum Commutators | 882 |
| Angular Momentum Ladder | 881 |
| Angular Momentum Eigenstates | 880 |
| Orbital Magnetic Moment | 785 |
| Stern-Gerlach Experiment | 734 |
| Electron Spin | 733 |
| Spin One-Half | 625 |
| Spinor | 478 |
| Pauli Matrices | 280 |
| Spin Along Arbitrary Axis | 178 |
| Sequential Stern-Gerlach | 1 |
| Bloch Sphere | 172 |
| Spin Rotation Operator | 55 |
| Spin Magnetic Moment | 50 |
| Addition of Angular Momenta | 146 |
| Singlet and Triplet States | 134 |
| Clebsch-Gordan Coefficients | 11 |
| Total Angular Momentum | 10 |

</details>

## Prerequisites

This chapter builds on concepts from:

- [Chapter 1: Experiments That Broke Classical Physics](../01-classical-physics-breaks/index.md)
- [Chapter 2: Complex Numbers, Probability, and Linear Algebra](../02-complex-numbers-probability-linear-algebra/index.md)
- [Chapter 4: The Wavefunction and the Schrödinger Equation](../04-wavefunction-schrodinger-equation/index.md)
- [Chapter 5: Bound States and the Harmonic Oscillator](../05-bound-states-harmonic-oscillator/index.md)
- [Chapter 7: Hilbert Space, Operators, and Uncertainty](../07-hilbert-space-operators-uncertainty/index.md)
- [Chapter 8: Measurement, Time Evolution, and Symmetry](../08-measurement-time-evolution-symmetry/index.md)
- [Chapter 9: Three Dimensions and the Hydrogen Atom](../09-three-dimensions-hydrogen-atom/index.md)

---

!!! mascot-welcome "Spin Up"
    ![Fermi waving welcome](../../img/mascot/welcome.png){ class="mascot-admonition-img" }
    Welcome back, fellow investigators: this chapter takes angular momentum, which you thought you knew, and shows that nature hides a version of it with no spinning object behind it. It is the physics inside MRI scanners, atomic clocks and every proposed spin qubit. By the end you will predict the output of a chain of Stern-Gerlach magnets before anyone builds it. But does the math check out?

In [Chapter 9](../09-three-dimensions-hydrogen-atom/index.md) the spherical harmonics \( Y_l^m \) appeared as solutions of a differential equation, labeled by two integers. Here we get the same labels a second way, from commutators alone. The algebraic route costs less calculation and delivers something the differential equation cannot: half-integer values, which nature uses.

## The Algebra of Angular Momentum

Chapter 9 used the angles of a point in space to find the allowed orbital angular momenta. Which results depended on having a position to rotate? We can test this by keeping only the rules for composing rotations. We use \( J \) for the general angular momentum and reserve \( L \) for orbital motion.

### Angular Momentum Commutators

Classically, orbital angular momentum is \( \mathbf{L} = \mathbf{r} \times \mathbf{p} \). In quantum mechanics the same expression defines three operators,

\[ \hat{L}_x = \hat{y}\hat{p}_z - \hat{z}\hat{p}_y, \qquad \hat{L}_y = \hat{z}\hat{p}_x - \hat{x}\hat{p}_z, \qquad \hat{L}_z = \hat{x}\hat{p}_y - \hat{y}\hat{p}_x. \]

Each is Hermitian, because each product contains only operators that commute with one another. The components do not commute among themselves, however. The **commutator** \( [\hat{A}, \hat{B}] = \hat{A}\hat{B} - \hat{B}\hat{A} \), from [Chapter 7](../07-hilbert-space-operators-uncertainty/index.md), measures the failure.

**Worked example: derive \( [\hat{L}_x, \hat{L}_y] \).** Write

\[ [\hat{L}_x, \hat{L}_y] = [\hat{y}\hat{p}_z - \hat{z}\hat{p}_y,\; \hat{z}\hat{p}_x - \hat{x}\hat{p}_z]. \]

Of the four cross terms, the only nonzero ones pair \( \hat{p}_z \) with \( \hat{z} \), since \( [\hat{z}, \hat{p}_z] = i\hbar \) and all other pairs commute. The first is \( [\hat{y}\hat{p}_z, \hat{z}\hat{p}_x] = \hat{y}\,[\hat{p}_z, \hat{z}]\,\hat{p}_x = -i\hbar\,\hat{y}\hat{p}_x \). The second is \( [\hat{z}\hat{p}_y, \hat{x}\hat{p}_z] = \hat{x}\,[\hat{z}, \hat{p}_z]\,\hat{p}_y = i\hbar\,\hat{x}\hat{p}_y \). Adding them,

\[ [\hat{L}_x, \hat{L}_y] = i\hbar(\hat{x}\hat{p}_y - \hat{y}\hat{p}_x) = i\hbar\hat{L}_z. \]

Cycling the labels \( x \to y \to z \to x \) gives the other two relations:

\[ [\hat{L}_y, \hat{L}_z] = i\hbar\hat{L}_x, \qquad [\hat{L}_z, \hat{L}_x] = i\hbar\hat{L}_y. \]

These three lines express a geometric fact: rotations about different axes do not commute. Turn a book 90 degrees about a vertical axis and then about a horizontal one, and it does not end where the reverse order leaves it. Angular momentum generates rotations, in the sense of [Chapter 8](../08-measurement-time-evolution-symmetry/index.md), so it inherits that property.

From now on we take these relations as the **definition**. Any three Hermitian operators \( \hat{J}_x, \hat{J}_y, \hat{J}_z \) with

\[ [\hat{J}_x, \hat{J}_y] = i\hbar\hat{J}_z \quad\text{(and cyclic permutations)} \]

are an angular momentum, whether or not they are built from \( \mathbf{r} \times \mathbf{p} \). Whatever we deduce from the algebra applies to all of them.

The squared magnitude \( \hat{J}^2 = \hat{J}_x^2 + \hat{J}_y^2 + \hat{J}_z^2 \) commutes with every component. To check one case, use \( [\hat{A}^2, \hat{B}] = \hat{A}[\hat{A},\hat{B}] + [\hat{A},\hat{B}]\hat{A} \):

\[ [\hat{J}_x^2, \hat{J}_z] = -i\hbar(\hat{J}_x\hat{J}_y + \hat{J}_y\hat{J}_x), \qquad [\hat{J}_y^2, \hat{J}_z] = +i\hbar(\hat{J}_y\hat{J}_x + \hat{J}_x\hat{J}_y), \]

and the two cancel. The consequences can be collected in one table.

| Pair | Commutator | Can both be sharp in one state? |
|------|------------|---------------------------------|
| \( \hat{J}^2, \hat{J}_z \) | 0 | Yes, and a complete set of joint eigenstates exists |
| \( \hat{J}_x, \hat{J}_y \) | \( i\hbar\hat{J}_z \) | Not generally; only special states with \( \langle J_z \rangle = 0 \) escape the bound |
| \( \hat{J}^2, \hat{J}_x \) | 0 | Yes, but then \( J_z \) is generally uncertain |

The uncertainty relation of Chapter 7 makes the second row quantitative:

\[ \sigma_{J_x}\,\sigma_{J_y} \ge \frac{\hbar}{2}\,|\langle \hat{J}_z\rangle|. \]

So we label states by \( J^2 \) and one component, by convention \( J_z \). The \( z \) axis is not special; it is whichever direction the experiment picks out.

### The Angular Momentum Ladder

The harmonic oscillator was solved with raising and lowering operators. The same trick works here. Define the **angular momentum ladder operators**

\[ \hat{J}_\pm = \hat{J}_x \pm i\hat{J}_y. \]

They are not Hermitian; each is the adjoint of the other. Two commutators follow directly from the defining relations:

\[ [\hat{J}_z, \hat{J}_\pm] = \pm\hbar\hat{J}_\pm, \qquad [\hat{J}^2, \hat{J}_\pm] = 0. \]

Let \( |\lambda, \mu\rangle \) be a joint eigenstate with \( \hat{J}^2 |\lambda,\mu\rangle = \lambda\hbar^2|\lambda,\mu\rangle \) and \( \hat{J}_z|\lambda,\mu\rangle = \mu\hbar|\lambda,\mu\rangle \). Then

\[ \hat{J}_z\left(\hat{J}_\pm|\lambda,\mu\rangle\right) = (\hat{J}_\pm\hat{J}_z \pm \hbar\hat{J}_\pm)|\lambda,\mu\rangle = (\mu \pm 1)\hbar\left(\hat{J}_\pm|\lambda,\mu\rangle\right). \]

So \( \hat{J}_+ \) raises the \( z \) component by one unit of \( \hbar \) and leaves \( J^2 \) alone. It tilts the angular momentum toward the \( z \) axis without changing its length.

The ladder cannot climb forever. Because \( \langle J_x^2\rangle + \langle J_y^2\rangle \ge 0 \), we need \( \mu^2 \le \lambda \). There is therefore a top rung \( \mu = j \) with \( \hat{J}_+|\lambda, j\rangle = 0 \), and a bottom rung \( \mu = j' \) with \( \hat{J}_-|\lambda, j'\rangle = 0 \). The product of the ladder operators is

\[ \hat{J}_\mp\hat{J}_\pm = \hat{J}^2 - \hat{J}_z^2 \mp \hbar\hat{J}_z. \]

Applying \( \hat{J}_-\hat{J}_+ \) to the top state gives \( 0 = \lambda - j^2 - j \), so \( \lambda = j(j+1) \). Applying \( \hat{J}_+\hat{J}_- \) to the bottom state gives \( \lambda = j'(j'-1) \). The only acceptable solution is \( j' = -j \). The ladder runs from \( -j \) to \( +j \) in unit steps, so \( 2j \) must be a non-negative integer.

The same product fixes the normalization. Since \( \|\hat{J}_\pm|j,m\rangle\|^2 = \langle j,m|\hat{J}_\mp\hat{J}_\pm|j,m\rangle \),

\[ \hat{J}_\pm|j,m\rangle = \hbar\sqrt{j(j+1) - m(m\pm1)}\;|j, m\pm1\rangle. \]

**Worked example: build \( \hat{J}_x \) for \( j = 1 \).** Order the basis as \( m = 1, 0, -1 \). The formula gives \( \hat{J}_+|1,0\rangle = \sqrt{2}\hbar|1,1\rangle \) and \( \hat{J}_+|1,-1\rangle = \sqrt{2}\hbar|1,0\rangle \). Since \( \hat{J}_x = (\hat{J}_+ + \hat{J}_-)/2 \),

\[ \hat{J}_x = \frac{\hbar}{\sqrt2}\begin{pmatrix} 0 & 1 & 0\\ 1 & 0 & 1\\ 0 & 1 & 0\end{pmatrix}. \]

Its eigenvalues are \( \hbar, 0, -\hbar \), the same as those of \( \hat{J}_z \), as they must be: no axis is preferred. Its eigenvector for \( +\hbar \) is \( (1, \sqrt2, 1)/2 \). A particle prepared with \( J_x = +\hbar \) and then measured along \( z \) therefore gives \( +\hbar, 0, -\hbar \) with probabilities 1/4, 1/2 and 1/4.

!!! mascot-tip "Test the Ends"
    ![Fermi giving a tip](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    Check any ladder coefficient at the ends of the ladder: raising from \( m = j \) and lowering from \( m = -j \) must both give exactly zero. If yours do not, a sign inside the square root is wrong.

### Angular Momentum Eigenstates

The joint states \( |j,m\rangle \) are the **angular momentum eigenstates**:

\[ \hat{J}^2|j,m\rangle = j(j+1)\hbar^2|j,m\rangle, \qquad \hat{J}_z|j,m\rangle = m\hbar|j,m\rangle, \]

with \( j = 0, \tfrac12, 1, \tfrac32, 2, \ldots \) and \( m = -j, -j+1, \ldots, j \). For fixed \( j \) there are \( 2j+1 \) states, called a **multiplet**.

| \( j \) | Allowed \( m \) | Number of states | \( \lvert\mathbf{J}\rvert = \sqrt{j(j+1)}\,\hbar \) |
|-----|-----------|------------------|----------------------|
| 0 | 0 | 1 | 0 |
| 1/2 | \( \pm 1/2 \) | 2 | \( 0.866\hbar \) |
| 1 | \( -1, 0, 1 \) | 3 | \( 1.414\hbar \) |
| 3/2 | \( -3/2, -1/2, 1/2, 3/2 \) | 4 | \( 1.936\hbar \) |
| 2 | \( -2, -1, 0, 1, 2 \) | 5 | \( 2.449\hbar \) |

For **orbital** angular momentum, the wavefunction in the azimuthal angle is \( e^{im\varphi} \). Requiring it to return to itself after a full turn forces \( m \), and therefore \( l \), to be an integer. In the position representation \( |l,m\rangle \) is the spherical harmonic \( Y_l^m(\theta,\varphi) \). The algebra allows half-integers, but \( \mathbf{r}\times\mathbf{p} \) cannot produce them. Something else must.

Note that the length \( \sqrt{j(j+1)}\hbar \) always exceeds the largest projection \( j\hbar \) when \( j > 0 \). The vector can never point exactly along \( z \), because that would give sharp values \( J_x = J_y = 0 \) together with a nonzero \( J_z \). In an eigenstate,

\[ \langle J_x\rangle = \langle J_y\rangle = 0, \qquad \langle J_x^2\rangle = \langle J_y^2\rangle = \frac{\hbar^2}{2}\left[j(j+1) - m^2\right]. \]

The common picture is a vector of fixed length lying somewhere on a cone about the \( z \) axis. It reproduces these averages, but the vector is not secretly at one azimuth waiting to be found.

**Worked example.** For \( j = 2, m = 2 \) the cone half-angle satisfies \( \cos\theta = m/\sqrt{j(j+1)} = 2/\sqrt6 \), so \( \theta = 35.3^\circ \). The transverse spread is \( \sigma_{J_x} = \hbar\sqrt{(6-4)/2} = \hbar \), and \( \sigma_{J_x}\sigma_{J_y} = \hbar^2 = (\hbar/2)(2\hbar) \). The top state saturates the uncertainty bound. As \( j \) grows, the half-angle of the top state shrinks to zero, and the classical arrow reappears.

**Check the end of the ladder.** Start from \( j=1,\ m=-1 \) and apply the raising operator three times. The first two applications take you to \( m=0 \) and then \( m=1 \). The third gives the zero vector because the coefficient contains \( j-m=0 \).

#### Diagram: Angular Momentum Ladder Explorer

<iframe src="../../sims/angular-momentum-ladder-explorer/main.html" width="100%" height="560px" scrolling="no"></iframe>

[Run the Angular Momentum Ladder Explorer MicroSim Fullscreen](../../sims/angular-momentum-ladder-explorer/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Angular Momentum Ladder Explorer</summary>
Type: microsim
**sim-id:** angular-momentum-ladder-explorer<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** calculate<br/>
**Learning Objective:** The learner will calculate the coefficient produced when a raising or lowering operator acts on a given angular momentum eigenstate.

**Prerequisites:** eigenstate, quantum numbers j and m, raising and lowering operators, multiplet, cone picture (all defined above).

**Evidence of Mastery:** For six challenges the learner enters the coefficient, in units of ħ, before it is revealed. An entry is correct when within ±0.01 of the model value. Mastery is at least 5 of 6 on the first attempt. Changing j or m in free exploration is not evidence.

**Misconceptions:** (1) The coefficient is m or m+1. (2) Raising the top state gives a new state with m = j+1. (3) The angular momentum vector can lie exactly along z.

**Instructional Rationale:** An Apply objective needs the learner to use the square-root formula on specific cases with immediate checking. Showing the cone for the resulting state ties each number to the geometry.

**Content:** A ladder of rungs m = -j to j for the chosen j, the current state marked, and a cone diagram with length sqrt(j(j+1)) and height m in units of ħ, with the half-angle printed. The formula J± |j,m> = ħ sqrt(j(j+1) - m(m±1)) |j,m±1>. Challenges, in order:

| # | State | Operator | Correct coefficient / ħ | Why (shown as feedback) |
|---|---|---|---|---|
| 1 | j=1, m=0 | raise | 1.414 | sqrt(2 - 0) = sqrt 2 |
| 2 | j=1, m=1 | raise | 0 | Top rung: sqrt(2 - 2) = 0, so there is no m=2 state |
| 3 | j=1/2, m=-1/2 | raise | 1.000 | sqrt(3/4 + 1/4) = 1 |
| 4 | j=3/2, m=1/2 | lower | 2.000 | sqrt(15/4 + 1/4) = 2 |
| 5 | j=2, m=-1 | lower | 2.000 | sqrt(6 - 2) = 2 |
| 6 | j=2, m=-2 | lower | 0 | Bottom rung: sqrt(6 - 6) = 0 |

**Provenance:** Chapter sections "The Angular Momentum Ladder" and "Angular Momentum Eigenstates".

**Rules:** j from 0.5 to 3, step 0.5, default 1. m from -j to j in steps of 1; if j changes, m resets to j. Coefficient = sqrt(j(j+1) - m(m±1)). Half-angle = arccos(m / sqrt(j(j+1))).

**Learner Activity:**

1. The learner reads a challenge, types a coefficient and submits it.
2. The sim shows the model value and moves the marker to the new rung, or shows that the state is annihilated.
3. After the six challenges, the learner chooses j and m freely, applies raise or lower, and notices that the cone never closes onto the z axis.

**Feedback:** One attempt per challenge, fixed order. Correct: "Correct" plus the Why text. Incorrect: "Use j(j+1) - m(m±1) inside the root." plus the Why text. A count "Correct: n of 6" is shown.

**Starting State:** Challenge 1, marker at j=1, m=0, question "What multiplies the new state?"

**Chapter Anchors:** For j=2, m=2 the half-angle is 35.3 degrees; J+ on |1,0> gives sqrt 2 ħ.
</details>

!!! mascot-thinking "Quantization Without a Box"
    ![Fermi thinking](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    No boundary condition and no potential entered the ladder argument. Discreteness came from how rotations compose, which is why the same numbers label electrons, nuclei, molecules and elementary particles.

## Magnets and Measurements

How could a detector count the allowed projections of angular momentum? A magnetic moment gives each projection an energy in an applied field. If the field also varies with position, that energy has a slope. Since force is the negative slope of potential energy, different projections can then follow different paths through a magnet.

### The Orbital Magnetic Moment

A circulating charge is a current loop, and a current loop is a magnet. For an electron of charge \( -e \) in a circular orbit of radius \( r \) with speed \( v \), the current is \( I = ev/2\pi r \) and the loop area is \( \pi r^2 \). The magnetic moment has magnitude \( IA = evr/2 = eL/2m_e \), and it points opposite to \( \mathbf{L} \) because the charge is negative. The operator statement is the **orbital magnetic moment**

\[ \hat{\boldsymbol{\mu}}_L = -\frac{e}{2m_e}\,\hat{\mathbf{L}} = -\mu_B\,\frac{\hat{\mathbf{L}}}{\hbar}, \qquad \mu_B = \frac{e\hbar}{2m_e} = 9.274 \times 10^{-24}\ \text{J/T}. \]

The constant \( \mu_B \), the **Bohr magneton**, equals \( 5.788 \times 10^{-5} \) eV/T and sets the scale of atomic magnetism.

In a uniform field \( B \) along \( z \) the interaction energy is \( \hat{H}' = -\hat{\boldsymbol{\mu}}\cdot\mathbf{B} = \mu_B B\,\hat{L}_z/\hbar \). The eigenstates of \( \hat{L}_z \) are already eigenstates of this term, with energies

\[ \Delta E = m_l\,\mu_B B. \]

A level with quantum number \( l \) splits into \( 2l+1 \) equally spaced levels. This is why \( m_l \) is called the magnetic quantum number. A uniform field exerts a torque \( \boldsymbol{\mu}\times\mathbf{B} \) but no net force, so the moment precesses about the field.

**Worked example.** A \( p \) electron (\( l = 1 \)) in a 1.0 T field splits into three levels at \( -57.9 \), 0 and \( +57.9\ \mu \)eV. Compared with the 10.2 eV spacing between \( n=1 \) and \( n=2 \) in hydrogen, the shift is about six parts in a million. Spectroscopy resolves it easily, and astronomers use this splitting, the Zeeman effect, to map magnetic fields on the Sun. Real atoms show more complicated patterns than this calculation predicts, and the missing ingredient is spin. [Chapter 14](../14-perturbation-variational-wkb/index.md) completes the story.

The factor \( e/2m \) that relates moment to angular momentum is the **gyromagnetic ratio** of orbital motion. Because it is inversely proportional to mass, the analogous unit for nuclei, the **nuclear magneton** \( e\hbar/2m_p \), is 1836 times smaller. That factor is why nuclear magnetism is weak and MRI needs large magnets.

| Quantity | Electron orbital value |
|----------|------------------------|
| Moment along \( z \) | \( -m_l\mu_B \) |
| Energy in field \( B\hat{z} \) | \( +m_l\mu_B B \) |
| Number of levels | \( 2l+1 \), always odd |

Keep that last row in mind.

### The Stern-Gerlach Experiment

A uniform field only twists a magnet. A field that varies in space also pushes it. If \( B_z \) increases with \( z \), the force on a moment is

\[ F_z = \mu_z\,\frac{\partial B_z}{\partial z}. \]

A beam of neutral atoms passing through such a magnet is deflected by an amount proportional to \( \mu_z \), so the screen at the end records the distribution of \( \mu_z \) values. This is the **Stern-Gerlach experiment**, performed in Frankfurt in 1922 by Otto Stern and Walther Gerlach with silver atoms from a furnace ([summary of the experiment](https://en.wikipedia.org/wiki/Stern%E2%80%93Gerlach_experiment), read 2026-12-23).

The three candidate predictions differ sharply:

- **Classical moments** point in random directions, so \( \mu_z \) takes every value between \( -\mu \) and \( +\mu \), and the screen shows a continuous smear.
- **Orbital angular momentum** allows \( 2l+1 \) values, an odd number of spots, including an undeflected one.
- **Observation:** two separated traces, and nothing in the middle.

Silver has one electron outside filled shells, and that electron is in an \( s \) state with \( l = 0 \). Orbital motion predicts no splitting at all. The result was repeated in 1927 by Phipps and Taylor with ground-state hydrogen, where \( l = 0 \) is beyond dispute.

**Worked example.** Take illustrative apparatus values: a gradient of \( 10^3 \) T/m, a magnet 3.5 cm long, and silver atoms (mass \( 1.79\times10^{-25} \) kg) moving at 633 m/s, typical of a 1300 K oven. With \( |\mu_z| = \mu_B \), the force is \( 9.3\times10^{-21} \) N and the acceleration is \( 5.2\times10^4 \) m/s². The transit time is 55 µs, so each component is displaced by \( \tfrac12 a t^2 = 0.079 \) mm at the magnet exit, a separation of 0.16 mm. The effect is small but visible, and the classical and quantum predictions differ in shape rather than in size.

!!! mascot-warning "The Magnet Does Not Line Atoms Up"
    ![Fermi warning you](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    It is tempting to say the field rotates each atomic moment until it points up or down, then pulls. It does not; atoms enter in an arbitrary spin state and the measurement returns one of two results with probabilities set by that state, so compute probabilities from amplitudes rather than from a story about alignment.

The experiment is our cleanest model of the measurement postulate from Chapter 8. The observable is \( \mu_z \), the outcomes are discrete, and an atom that has emerged in one beam is thereafter described by the corresponding eigenstate.

### Electron Spin

Two outcomes require \( 2j+1 = 2 \), so \( j = \tfrac12 \). George Uhlenbeck and Samuel Goudsmit proposed that the electron carries an intrinsic angular momentum, independent of any orbital motion. This is **electron spin**, with operators \( \hat{S}_x, \hat{S}_y, \hat{S}_z \) obeying the same commutation relations as any angular momentum:

\[ [\hat{S}_x, \hat{S}_y] = i\hbar\hat{S}_z \quad\text{(and cyclic permutations)}. \]

Its magnitude is a permanent property, like charge or mass. Every electron has \( s = \tfrac12 \), in every atom and in free flight. Only the direction, meaning the state within the two-dimensional spin space, can change.

The name invites a picture of a small ball rotating on its axis. Test it.

**Worked example.** Model the electron as a uniform solid sphere with the "classical electron radius" \( r = 2.82 \) fm. Its moment of inertia is \( \tfrac25 m_e r^2 \), so to carry \( S = \hbar/2 \) the equator must move at

\[ v = \omega r = \frac{S\,r}{\tfrac25 m_e r^2} = \frac{5\hbar}{4 m_e r} \approx 5\times10^{10}\ \text{m/s}, \]

about 170 times the speed of light. Scattering experiments limit the electron's size to far smaller values, which only makes this worse. Spin is angular momentum that does not come from anything moving through space. It has no wavefunction in \( \theta \) and \( \varphi \), and no \( \mathbf{r}\times\mathbf{p} \).

| Property | Orbital angular momentum | Spin |
|----------|--------------------------|------|
| Quantum number | \( l = 0, 1, 2, \ldots \) | Fixed for each particle species |
| Represented by | Functions of angle, \( Y_l^m \) | A finite column of complex numbers |
| Classical limit | Yes, at large \( l \) | None for a single electron |
| Moment to angular momentum | \( e/2m_e \) | About \( e/m_e \) |

Spin is not an optional decoration. It doubles the capacity of every atomic orbital and so shapes the periodic table, it produces ferromagnetism, and it supplies the signal in magnetic resonance. Relativistic quantum mechanics, outside the scope of this book, explains why the electron must have it. Here we take it as an experimental fact and add it to the postulates: the electron's state lives in the product of an orbital space and a two-dimensional spin space.

Other particles have other values. Protons and neutrons also have \( s = \tfrac12 \), photons have spin 1, and pions have spin 0.

## Spin One-Half

### The Spin One-Half System

For a **spin one-half** particle the multiplet has two states. We write them

\[ |{\uparrow}\rangle = |\tfrac12, +\tfrac12\rangle, \qquad |{\downarrow}\rangle = |\tfrac12, -\tfrac12\rangle, \]

"spin up" and "spin down" along \( z \), with \( \hat{S}_z = \pm\hbar/2 \) and \( \hat{S}^2 = \tfrac34\hbar^2 \) for both. The most general spin state is

\[ |\chi\rangle = a|{\uparrow}\rangle + b|{\downarrow}\rangle, \qquad |a|^2 + |b|^2 = 1. \]

By the Born rule, a measurement of \( S_z \) gives \( +\hbar/2 \) with probability \( |a|^2 \) and \( -\hbar/2 \) with probability \( |b|^2 \). This is the smallest nontrivial Hilbert space in physics, and every two-level system behaves like it, which is the theme of [Chapter 11](../11-two-state-systems-magnetic-resonance/index.md). A **qubit** is exactly this system viewed as an information carrier.

The ladder formula with \( j = \tfrac12 \) gives \( \hat{S}_+|{\downarrow}\rangle = \hbar|{\uparrow}\rangle \), \( \hat{S}_-|{\uparrow}\rangle = \hbar|{\downarrow}\rangle \), and zero for the other two combinations. From \( \hat{S}_x = (\hat{S}_+ + \hat{S}_-)/2 \) and \( \hat{S}_y = (\hat{S}_+ - \hat{S}_-)/2i \) we obtain the action of every component:

| Operator | On \( \lvert\uparrow\rangle \) | On \( \lvert\downarrow\rangle \) |
|----------|--------------------|----------------------|
| \( \hat{S}_x \) | \( (\hbar/2)\lvert\downarrow\rangle \) | \( (\hbar/2)\lvert\uparrow\rangle \) |
| \( \hat{S}_y \) | \( (i\hbar/2)\lvert\downarrow\rangle \) | \( (-i\hbar/2)\lvert\uparrow\rangle \) |
| \( \hat{S}_z \) | \( (\hbar/2)\lvert\uparrow\rangle \) | \( (-\hbar/2)\lvert\downarrow\rangle \) |

**Worked example.** Take \( |\chi\rangle = \tfrac35|{\uparrow}\rangle + \tfrac45 i\,|{\downarrow}\rangle \). The probability of spin up along \( z \) is \( 9/25 = 0.36 \), so

\[ \langle S_z\rangle = \frac{\hbar}{2}(0.36 - 0.64) = -0.14\hbar. \]

For the other components, the table gives \( \langle S_x\rangle = \hbar\,\mathrm{Re}(a^*b) = 0 \) and \( \langle S_y\rangle = \hbar\,\mathrm{Im}(a^*b) = +0.48\hbar \). Then

\[ \langle S_x\rangle^2 + \langle S_y\rangle^2 + \langle S_z\rangle^2 = (0.48^2 + 0.14^2)\hbar^2 = \left(\frac{\hbar}{2}\right)^2. \]

The expectation vector has length exactly \( \hbar/2 \), so there is one direction along which this state is certainly spin up. That is true of every pure spin one-half state, and it is special to \( j = \tfrac12 \). Notice also that the factor of \( i \) mattered. Replacing \( \tfrac45 i \) with \( \tfrac45 \) leaves the \( z \) probabilities unchanged but swaps the roles of \( \langle S_x\rangle \) and \( \langle S_y\rangle \). Relative phases are physical.

### Spinors

Choosing the basis \( \{|{\uparrow}\rangle, |{\downarrow}\rangle\} \) turns a spin state into a two-component column called a **spinor**:

\[ \chi = \begin{pmatrix} a \\ b\end{pmatrix}, \qquad \chi_\uparrow = \begin{pmatrix} 1\\0\end{pmatrix}, \qquad \chi_\downarrow = \begin{pmatrix}0\\1\end{pmatrix}. \]

Inner products become \( \chi_1^\dagger\chi_2 = a_1^*a_2 + b_1^*b_2 \), where the dagger denotes the conjugate transpose. An electron that also moves through space has a two-component wavefunction,

\[ \Psi(\mathbf{r}, t) = \begin{pmatrix} \psi_\uparrow(\mathbf{r},t) \\ \psi_\downarrow(\mathbf{r},t) \end{pmatrix}, \]

normalized by \( \int \left(|\psi_\uparrow|^2 + |\psi_\downarrow|^2\right) d^3r = 1 \). The quantity \( |\psi_\uparrow(\mathbf{r})|^2 d^3r \) is the probability of finding the electron near \( \mathbf{r} \) with spin up. In a Stern-Gerlach magnet the two components acquire opposite momenta and separate in space, so position becomes a record of spin.

If both components share the same spatial function, the wavefunction factors as \( \psi(\mathbf{r})\chi \), and spin and position can be treated separately. When they differ, as after the magnet, no factorization exists. That correlation between two degrees of freedom is a first glimpse of entanglement, studied in [Chapter 13](../13-entanglement-bell-decoherence/index.md).

**Worked example.** Normalize \( \chi \propto (1+i,\; 2)^T \) and find the outcome probabilities. The squared norm is \( |1+i|^2 + 4 = 6 \), so \( \chi = (1+i, 2)^T/\sqrt6 \). Spin up has probability \( 2/6 = 1/3 \) and spin down \( 2/3 \). Multiplying the whole spinor by a phase such as \( e^{-i\pi/4} \) gives \( (\sqrt2, 2e^{-i\pi/4})^T/\sqrt6 \), which describes the same physical state. Only the relative phase, here \( -45^\circ \), can be observed.

### Pauli Matrices

In the spinor basis the spin operators are \( 2\times2 \) matrices. Factoring out \( \hbar/2 \), \( \hat{S}_i = \tfrac{\hbar}{2}\sigma_i \), leaves the **Pauli matrices**:

\[ \sigma_x = \begin{pmatrix}0&1\\1&0\end{pmatrix}, \qquad \sigma_y = \begin{pmatrix}0&-i\\i&0\end{pmatrix}, \qquad \sigma_z = \begin{pmatrix}1&0\\0&-1\end{pmatrix}. \]

Each is Hermitian and unitary, has zero trace, and has eigenvalues \( \pm1 \). Their products are summarized by one identity,

\[ \sigma_i\sigma_j = \delta_{ij}\,I + i\sum_k \epsilon_{ijk}\,\sigma_k, \]

where \( \epsilon_{ijk} \) is the antisymmetric symbol, equal to \( +1 \) for cyclic orderings of \( xyz \). It contains both the commutator \( [\sigma_i,\sigma_j] = 2i\epsilon_{ijk}\sigma_k \) and the statement that different Pauli matrices anticommute. Contracting with two ordinary vectors gives

\[ (\boldsymbol{\sigma}\cdot\mathbf{a})(\boldsymbol{\sigma}\cdot\mathbf{b}) = (\mathbf{a}\cdot\mathbf{b})\,I + i\,\boldsymbol{\sigma}\cdot(\mathbf{a}\times\mathbf{b}). \]

Together with the identity \( I \), the three matrices span all \( 2\times2 \) Hermitian matrices. So every observable of any two-state system has the form \( c_0 I + \mathbf{c}\cdot\boldsymbol{\sigma} \) with real coefficients, and its eigenvalues are \( c_0 \pm |\mathbf{c}| \).

**Worked example.** Find the energies of \( H = \begin{pmatrix} 3 & 1-i\\ 1+i & 1\end{pmatrix} \) eV without a determinant. Matching entries gives \( c_0 = 2 \), \( c_x = 1 \), \( c_y = 1 \), \( c_z = 1 \). The eigenvalues are \( 2 \pm \sqrt3 \), that is 3.73 eV and 0.27 eV. The trace (4) and determinant (\( 3 - 2 = 1 \)) agree.

### Spin Along an Arbitrary Axis

Let \( \hat{\mathbf{n}} = (\sin\theta\cos\phi, \sin\theta\sin\phi, \cos\theta) \) be a unit vector. **Spin along an arbitrary axis** is the observable

\[ \hat{S}_n = \hat{\mathbf{n}}\cdot\hat{\mathbf{S}} = \frac{\hbar}{2}\begin{pmatrix}\cos\theta & e^{-i\phi}\sin\theta\\ e^{i\phi}\sin\theta & -\cos\theta\end{pmatrix}. \]

Because \( (\boldsymbol{\sigma}\cdot\hat{\mathbf{n}})^2 = I \), its eigenvalues are \( \pm\hbar/2 \) for every direction. Solving for the eigenvectors gives

\[ |{+}n\rangle = \begin{pmatrix}\cos(\theta/2)\\ e^{i\phi}\sin(\theta/2)\end{pmatrix}, \qquad |{-}n\rangle = \begin{pmatrix}\sin(\theta/2)\\ -e^{i\phi}\cos(\theta/2)\end{pmatrix}. \]

The half angle is the signature of spin one-half. Orthogonal states correspond to opposite directions in space, not perpendicular ones.

**Worked example.** An atom emerges spin up from a \( z \) analyzer and enters a second analyzer tilted by \( 60^\circ \). The probability of \( +\hbar/2 \) is

\[ |\langle{+}n|{\uparrow}\rangle|^2 = \cos^2 30^\circ = 0.75. \]

The average result is \( (\hbar/2)(0.75 - 0.25) = (\hbar/2)\cos60^\circ \), which is what a classical vector projection would give on average. Each individual atom, however, reports only \( +\hbar/2 \) or \( -\hbar/2 \), never a quarter of \( \hbar \).

### Sequential Stern-Gerlach

Start with 800 atoms already selected as up along \( z \). An \( x \) analyzer sends about 400 through its positive exit. Keep just those atoms and measure \( z \) again. About 200 pass the positive exit. That is half of the beam entering the final analyzer and one quarter of the original 800.

A **sequential Stern-Gerlach** experiment passes one output beam of an analyzer into another analyzer. Three cases show what measurement does:

- \( z \) then \( z \): every atom selected as up is found up again. The measurement is repeatable.
- \( z \) then \( x \): the up beam splits equally, since \( |\langle{+}x|{\uparrow}\rangle|^2 = 1/2 \).
- \( z \), then \( x \), then \( z \): selecting \( +x \) and remeasuring \( z \) gives up and down equally, even though all atoms were once up.

With 1000 atoms entering the second analyzer of the third case, about 500 pass the \( x \) selection and about 250 emerge in each final beam. The \( x \) measurement did not merely reveal a second property to be stored alongside the first. It replaced the state. No spin state has sharp values of both \( S_x \) and \( S_z \).

#### Diagram: Stern-Gerlach Analyzer Chain

<iframe src="../../sims/stern-gerlach-analyzer-chain/main.html" width="100%" height="650px" scrolling="no"></iframe>

[Run the Stern-Gerlach Analyzer Chain MicroSim Fullscreen](../../sims/stern-gerlach-analyzer-chain/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Stern-Gerlach Analyzer Chain</summary>
Type: microsim
**sim-id:** stern-gerlach-analyzer-chain<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** predict<br/>
**Learning Objective:** The learner will predict the fraction of spin one-half atoms reaching each output of a chain of up to three tilted Stern-Gerlach analyzers.

**Prerequisites:** Stern-Gerlach analyzer, spin up and down, spin along an arbitrary axis, half-angle rule (all defined above).

**Evidence of Mastery:** For five preset chains the learner enters the predicted fraction of the source atoms in a marked output before any atoms are sent. A prediction is correct within ±0.02. Mastery is at least 4 of 5 on the first attempt.

**Misconceptions:** (1) An atom keeps its earlier z result after an x measurement. (2) The probability is cos of the full angle, or varies linearly with angle. (3) Selecting a beam has no effect on the state.

**Instructional Rationale:** Predicting before sending atoms makes the learner apply the half-angle rule and confront the idea that earlier results persist.

**Content:** A source of unpolarized atoms, up to three analyzers each with a tilt angle in the x-z plane measured from z, a selector for which output (plus or minus) feeds the next analyzer, counters on every output, and the rule P = cos²(Δθ/2). Preset challenges:

| # | Chain (angle, selected output) | Marked output | Fraction of source | Why |
|---|---|---|---|---|
| 1 | 0° plus, then 0° | second plus | 0.500 | Half pass the first; a repeated measurement is certain |
| 2 | 0° plus, then 90° | second plus | 0.250 | cos²45° = 1/2 of the half |
| 3 | 0° plus, then 90° plus, then 0° | third minus | 0.125 | The x measurement erased the earlier z result |
| 4 | 0° plus, then 60° | second plus | 0.375 | cos²30° = 0.75 of the half |
| 5 | 0° plus, then 180° | second plus | 0.000 | Opposite direction is the orthogonal state |

**Provenance:** Chapter sections "Spin Along an Arbitrary Axis" and "Sequential Stern-Gerlach". Atom counts are random samples and labeled simulated.

**Rules:** The source is unpolarized, so half the atoms take each output of the first analyzer. For later analyzers the plus probability is cos²((θ_new - θ_previous)/2), where θ_previous is the direction of the selected state (add 180° if minus was selected). Each angle: 0 to 180 degrees, step 15, default 0. Batch sizes 1, 100 and 10000 atoms.

**Learner Activity:**

1. The learner reads a preset chain and enters a fraction.
2. The learner sends atoms; counters accumulate and the observed fraction approaches the model value.
3. After the presets, the learner builds chains freely and finds two different chains that leave no atoms in a final output.

**Feedback:** One attempt per preset, fixed order. Correct: "Correct" plus the Why text. Incorrect: "Multiply the probability at each stage, using half the angle between successive states." plus the Why text. Score shown as correct out of 5.

**Starting State:** Preset 1 with empty counters and the question "What fraction of source atoms reaches the marked output?"

**Chapter Anchors:** With 1000 atoms entering the second analyzer of z, x, z, about 500 pass and about 250 reach each final output. The 60 degree case gives probability 0.75.
</details>

### The Bloch Sphere

A normalized spinor has two complex numbers, four real parameters. Normalization removes one and the unobservable global phase removes another. The remaining two can be chosen as angles:

\[ |\chi\rangle = \cos\frac{\theta}{2}\,|{\uparrow}\rangle + e^{i\phi}\sin\frac{\theta}{2}\,|{\downarrow}\rangle. \]

This is just \( |{+}n\rangle \). Every pure state of a two-level system therefore corresponds to exactly one point on a unit sphere, the **Bloch sphere**, whose coordinates are the expectation values of the Pauli matrices:

\[ \mathbf{r} = (\langle\sigma_x\rangle, \langle\sigma_y\rangle, \langle\sigma_z\rangle) = (\sin\theta\cos\phi,\ \sin\theta\sin\phi,\ \cos\theta). \]

The north pole is \( |{\uparrow}\rangle \), the south pole \( |{\downarrow}\rangle \), and the equator holds the equal superpositions with different relative phases. Orthogonal states are antipodes. The overlap of two states with Bloch vectors \( \mathbf{r}_1, \mathbf{r}_2 \) is

\[ |\langle\chi_1|\chi_2\rangle|^2 = \frac{1 + \mathbf{r}_1\cdot\mathbf{r}_2}{2}. \]

**Worked example.** For the state \( \tfrac35|{\uparrow}\rangle + \tfrac45 i|{\downarrow}\rangle \) used earlier, \( \cos(\theta/2) = 0.6 \) gives \( \theta = 106.3^\circ \), and the factor \( i \) gives \( \phi = 90^\circ \). The Bloch vector is \( (0, 0.96, -0.28) \), which is \( 2\langle\mathbf{S}\rangle/\hbar \) as computed before.

#### Diagram: Bloch Sphere Spin State Explorer

<iframe src="../../sims/bloch-sphere-spin-state-explorer/main.html" width="100%" height="564px" scrolling="no"></iframe>

[Run the Bloch Sphere Spin State Explorer MicroSim Fullscreen](../../sims/bloch-sphere-spin-state-explorer/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Bloch Sphere Spin State Explorer</summary>
Type: microsim
**sim-id:** bloch-sphere-spin-state-explorer<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Understand<br/>
**Bloom Verb:** interpret<br/>
**Learning Objective:** The learner will interpret a point on the Bloch sphere as a spin state with stated measurement probabilities along x, y and z.

**Prerequisites:** spinor, global and relative phase, Pauli matrices, Bloch sphere angles (all defined above).

**Evidence of Mastery:** For six displayed points the learner chooses the matching spinor from four options before the amplitudes are shown. Mastery is at least 5 of 6 on the first attempt.

**Misconceptions:** (1) Orthogonal states are drawn at right angles. (2) Changing φ changes the z probabilities. (3) The equator is a single state.

**Instructional Rationale:** Translating between a geometric picture and amplitudes is an interpretation task; predicting before the reveal keeps it from being passive rotation of a globe.

**Content:** A sphere with labeled x, y and z axes, a state arrow, readouts of θ, φ, both amplitudes, and the probability of the plus result along x, y and z. Challenge points: (1) north pole, answer (1, 0); (2) south pole, answer (0, 1); (3) +x, answer (1, 1)/√2; (4) -x, answer (1, -1)/√2; (5) +y, answer (1, i)/√2; (6) θ = 60°, φ = 0°, answer (√3/2, 1/2). The distractors for each challenge are the other five answers, three chosen with seed 7.

**Provenance:** Chapter section "The Bloch Sphere".

**Rules:** θ from 0 to 180 degrees, step 15, default 0; φ from 0 to 345 degrees, step 15, default 0. Amplitudes: cos(θ/2) and e^{iφ} sin(θ/2). Probability of plus along axis k is (1 + r_k)/2.

**Learner Activity:**

1. The learner views a point and picks a spinor.
2. The sim reveals amplitudes and the three probabilities.
3. In free exploration the learner changes φ at fixed θ and records which probabilities change, then predicts which state is orthogonal to the current one and checks that it is the antipode.

**Feedback:** One attempt per challenge, fixed order. Correct: "Correct: this point has P(+z) = value." Incorrect: "Read θ from the north pole and halve it for the amplitudes; φ is the relative phase." Score out of 6.

**Starting State:** Challenge 1 with four options and the question "Which spin state is this?"

**Chapter Anchors:** The state (3/5, 4i/5) sits at θ = 106.3 degrees, φ = 90 degrees with Bloch vector (0, 0.96, -0.28).
</details>

!!! mascot-encourage "Two Kinds of Arrow"
    ![Fermi encouraging you](../../img/mascot/encouraging.png){ class="mascot-admonition-img" }
    Juggling a two-component complex column and a real arrow in ordinary space at once is hard, and the half angles make it harder. You already handled the same translation between amplitudes and pictures with interferometers, so work three states by hand in both languages before moving on.

### The Spin Rotation Operator

Angular momentum generates rotations. Rotating a spin by angle \( \alpha \) about the axis \( \hat{\mathbf{n}} \) is done by the unitary **spin rotation operator**

\[ \hat{R}_n(\alpha) = e^{-i\alpha\,\hat{\mathbf{n}}\cdot\hat{\mathbf{S}}/\hbar} = e^{-i\alpha\,\hat{\mathbf{n}}\cdot\boldsymbol{\sigma}/2}. \]

Because \( (\hat{\mathbf{n}}\cdot\boldsymbol{\sigma})^2 = I \), the power series splits into even and odd terms and sums exactly:

\[ \hat{R}_n(\alpha) = I\cos\frac{\alpha}{2} - i\,(\hat{\mathbf{n}}\cdot\boldsymbol{\sigma})\sin\frac{\alpha}{2}. \]

Setting \( \alpha = 2\pi \) gives \( \hat{R} = -I \). A full turn reverses the sign of a spinor, and only a turn of \( 4\pi \) restores it. For an isolated spin the sign is a global phase and invisible. In an interferometer it is not: rotate the spin in one arm only, using a magnetic field, and the relative sign shifts the fringes. Neutron interferometry has confirmed the \( 4\pi \) periodicity.

**Worked example.** Rotate \( |{\uparrow}\rangle \) by \( 90^\circ \) about \( y \):

\[ \hat{R}_y(\pi/2)\begin{pmatrix}1\\0\end{pmatrix} = \frac{1}{\sqrt2}\begin{pmatrix}1 & -1\\ 1 & 1\end{pmatrix}\begin{pmatrix}1\\0\end{pmatrix} = \frac{1}{\sqrt2}\begin{pmatrix}1\\1\end{pmatrix} = |{+}x\rangle. \]

The Bloch vector turned from \( +z \) to \( +x \), a quarter turn in the right-hand sense about \( y \). Rotations of this kind, driven by oscillating magnetic fields or laser pulses, are how every spin experiment manipulates its states. They are the single-qubit gates of quantum computing and the pulse sequences of MRI, and Chapter 11 shows how to produce them.

### The Spin Magnetic Moment

Spin carries its own magnet. The **spin magnetic moment** of the electron is

\[ \hat{\boldsymbol{\mu}}_s = -g_e\,\mu_B\,\frac{\hat{\mathbf{S}}}{\hbar}, \]

where the dimensionless **g-factor** \( g_e = 2.00232 \) is close to twice the orbital value. The Dirac equation predicts exactly 2; the small excess comes from quantum electrodynamics, and its agreement between theory and measurement is among the most precise in physics. The \( z \) component is therefore very nearly \( \mp\mu_B \), which explains why silver atoms split as if they had one full Bohr magneton despite having spin \( \tfrac12 \).

In a field \( B\hat{z} \) the Hamiltonian is \( \hat{H} = g_e\mu_B B\hat{S}_z/\hbar \), so spin down lies lowest for an electron, and the splitting is \( g_e\mu_B B \).

**Worked example.** At 1.0 T the splitting is \( 115.9\ \mu \)eV. The photon that drives the transition has frequency \( \Delta E/h = 28.0 \) GHz, in the microwave band. This is **electron spin resonance**. A proton, with \( g_p \approx 5.586 \) measured in nuclear magnetons, resonates at 42.58 MHz in the same field ([NIST CODATA value](https://physics.nist.gov/cgi-bin/cuu/Value?gammapbar), read 2026-12-23), about 660 times lower. Hospital MRI listens to those protons.

| Particle | Sign of moment relative to spin | Resonance frequency at 1 T |
|----------|---------------------------------|----------------------------|
| Electron | Antiparallel | 28.0 GHz |
| Proton | Parallel | 42.58 MHz |

The neutron, although neutral, also has a magnetic moment, a sign that it has internal charged constituents.

## Combining Angular Momenta

For two spins, a reading of zero for the total \( z \) component leaves two possibilities in the product basis, up-down and down-up. Their sum and difference also give zero. A measurement of the squared total angular momentum can distinguish those two combinations. That extra question motivates a new basis for the same four-dimensional space.

### Addition of Angular Momenta

An electron in a \( p \) orbital has both orbital and spin angular momentum. Two electrons have two spins. The **addition of angular momenta** asks: given \( \hat{\mathbf{J}}_1 \) and \( \hat{\mathbf{J}}_2 \), which act on different spaces and commute, what are the eigenvalues of \( \hat{\mathbf{J}} = \hat{\mathbf{J}}_1 + \hat{\mathbf{J}}_2 \)?

The combined space is spanned by products \( |j_1 m_1\rangle|j_2 m_2\rangle \), a total of \( (2j_1+1)(2j_2+1) \) states. The sum \( \hat{\mathbf{J}} \) satisfies the angular momentum algebra, so these states can be reorganized into multiplets \( |J M\rangle \). Two rules determine which:

- \( \hat{J}_z = \hat{J}_{1z} + \hat{J}_{2z} \), so \( M = m_1 + m_2 \) simply adds.
- \( J \) runs from \( |j_1 - j_2| \) to \( j_1 + j_2 \) in unit steps, each value appearing once.

The second rule follows by counting. The largest \( M \) is \( j_1+j_2 \), reached by one product state, so there is one multiplet with \( J = j_1+j_2 \). There are two states with \( M \) one lower; one belongs to that multiplet, so the other starts a multiplet with \( J = j_1+j_2-1 \). The process continues until \( J = |j_1-j_2| \).

**Worked example.** Combine \( l = 1 \) with \( s = \tfrac12 \). There are \( 3\times2 = 6 \) product states. The rules give \( J = \tfrac32 \) (four states) and \( J = \tfrac12 \) (two states), and \( 4+2 = 6 \). To find a state explicitly, start from the top, \( |\tfrac32,\tfrac32\rangle = |1,1\rangle|{\uparrow}\rangle \), and apply \( \hat{J}_- = \hat{L}_- + \hat{S}_- \):

\[ \hbar\sqrt3\,|\tfrac32,\tfrac12\rangle = \hbar\sqrt2\,|1,0\rangle|{\uparrow}\rangle + \hbar\,|1,1\rangle|{\downarrow}\rangle, \]

so

\[ |\tfrac32,\tfrac12\rangle = \sqrt{\tfrac23}\,|1,0\rangle|{\uparrow}\rangle + \sqrt{\tfrac13}\,|1,1\rangle|{\downarrow}\rangle. \]

The state \( |\tfrac12,\tfrac12\rangle \) is the orthogonal combination with the same \( M \): \( \sqrt{1/3}\,|1,0\rangle|{\uparrow}\rangle - \sqrt{2/3}\,|1,1\rangle|{\downarrow}\rangle \). In the \( J = \tfrac32 \) state, a measurement of the spin finds up with probability 2/3.

### Singlet and Triplet States

The most important case is two spin one-half particles. The four product states are \( |{\uparrow\uparrow}\rangle, |{\uparrow\downarrow}\rangle, |{\downarrow\uparrow}\rangle, |{\downarrow\downarrow}\rangle \), where the first arrow refers to particle 1. The rules give \( S = 1 \) and \( S = 0 \). Lowering the top state \( |{\uparrow\uparrow}\rangle \) twice produces the three **triplet states**:

\[ |1,1\rangle = |{\uparrow\uparrow}\rangle, \quad |1,0\rangle = \frac{|{\uparrow\downarrow}\rangle + |{\downarrow\uparrow}\rangle}{\sqrt2}, \quad |1,-1\rangle = |{\downarrow\downarrow}\rangle. \]

The remaining orthogonal combination is the **singlet state**:

\[ |0,0\rangle = \frac{|{\uparrow\downarrow}\rangle - |{\downarrow\uparrow}\rangle}{\sqrt2}. \]

Swapping the two particles leaves every triplet state unchanged and reverses the sign of the singlet. That symmetry will decide the structure of atoms in [Chapter 12](../12-identical-particles-atomic-structure/index.md). The singlet also has the same form in every basis: rewrite it using \( x \) eigenstates and it is still one up and one down, apart from an overall sign. Neither particle has a definite spin, yet the pair has a definite total spin of zero.

**Worked example.** Find \( \hat{\mathbf{S}}_1\cdot\hat{\mathbf{S}}_2 \) in each case. Squaring the sum,

\[ \hat{\mathbf{S}}_1\cdot\hat{\mathbf{S}}_2 = \tfrac12\left(\hat{S}^2 - \hat{S}_1^2 - \hat{S}_2^2\right). \]

With \( S_1^2 = S_2^2 = \tfrac34\hbar^2 \), a triplet (\( S^2 = 2\hbar^2 \)) gives \( +\hbar^2/4 \) and the singlet (\( S^2 = 0 \)) gives \( -3\hbar^2/4 \). An interaction proportional to \( \mathbf{S}_1\cdot\mathbf{S}_2 \) therefore splits the four states into a group of three and a group of one. In the hydrogen ground state, with the proton and electron as the two spins, that splitting produces the 21 cm radio line.

### Clebsch-Gordan Coefficients

The numbers that expand coupled states in product states are the **Clebsch-Gordan coefficients**:

\[ |J M\rangle = \sum_{m_1+m_2=M} \langle j_1 m_1\, j_2 m_2 | J M\rangle\; |j_1 m_1\rangle|j_2 m_2\rangle. \]

With the usual phase convention they are real, they vanish unless \( M = m_1+m_2 \), and they form an orthogonal matrix, so the same table converts in both directions. They are tabulated and built into computer algebra systems; the lowering method above generates any of them. For \( l\otimes\tfrac12 \) with \( J = l \pm \tfrac12 \):

\[ |l\pm\tfrac12, M\rangle = \pm\sqrt{\frac{l \pm M + \frac12}{2l+1}}\;|l, M-\tfrac12\rangle|{\uparrow}\rangle + \sqrt{\frac{l \mp M + \frac12}{2l+1}}\;|l, M+\tfrac12\rangle|{\downarrow}\rangle. \]

Setting \( l = 1, M = \tfrac12 \) reproduces \( \sqrt{2/3} \) and \( \sqrt{1/3} \). An overall sign of a whole multiplet is a convention, so tables from different sources can differ by one.

### Total Angular Momentum

For a single electron the **total angular momentum** is \( \hat{\mathbf{J}} = \hat{\mathbf{L}} + \hat{\mathbf{S}} \), with \( j = l \pm \tfrac12 \) (only \( j = \tfrac12 \) when \( l = 0 \)). It matters because the electron's spin couples to the magnetic field created by its own orbital motion. That **spin-orbit interaction**, proportional to \( \hat{\mathbf{L}}\cdot\hat{\mathbf{S}} \), does not commute with \( \hat{L}_z \) or \( \hat{S}_z \) separately, but it does commute with \( \hat{J}^2 \), \( \hat{J}_z \), \( \hat{L}^2 \) and \( \hat{S}^2 \). Hence the good quantum numbers are \( (l, s, j, m_j) \), and

\[ \hat{\mathbf{L}}\cdot\hat{\mathbf{S}} = \frac{\hbar^2}{2}\left[j(j+1) - l(l+1) - s(s+1)\right]. \]

Spectroscopists write a level as \( n\,l_j \), such as \( 2p_{3/2} \) and \( 2p_{1/2} \), for which the bracket times one half equals \( +\tfrac12 \) and \( -1 \) in units of \( \hbar^2 \). The familiar pair of yellow sodium lines comes from exactly such a split \( 3p \) level. Conservation of total angular momentum follows from rotational invariance: an isolated atom has no preferred direction, so \( J \) is conserved even when \( L \) and \( S \) individually are not.

## Key Takeaways

- The relations \( [\hat{J}_x,\hat{J}_y] = i\hbar\hat{J}_z \) alone give \( J^2 = j(j+1)\hbar^2 \) and \( J_z = m\hbar \), with \( j \) integer or half-integer.
- Ladder operators change \( m \) by one with coefficient \( \hbar\sqrt{j(j+1)-m(m\pm1)} \).
- Stern-Gerlach splitting into two beams reveals spin one-half, which is not rotation of anything.
- Spin states are spinors; observables are built from Pauli matrices; pure states are points on the Bloch sphere.
- A \( 2\pi \) rotation multiplies a spinor by \( -1 \).
- Adding \( j_1 \) and \( j_2 \) gives \( J = |j_1-j_2|, \ldots, j_1+j_2 \); two spins one-half give a symmetric triplet and an antisymmetric singlet.

!!! mascot-celebration "Spin Mastered"
    ![Fermi celebrating](../../img/mascot/celebration.png){ class="mascot-admonition-img" }
    You can now predict any chain of Stern-Gerlach analyzers and construct the singlet and triplet states from a ladder operator. Those two skills carry the whole second half of this book, and yes, the math checks out.

[Next: Two-State Systems and Magnetic Resonance](../11-two-state-systems-magnetic-resonance/index.md)

[See Annotated References](./references.md)
