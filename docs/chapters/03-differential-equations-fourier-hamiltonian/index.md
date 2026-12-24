---
title: "Differential Equations, Fourier Analysis, and Hamiltonian Mechanics"
description: "Differential equations, series solutions, special functions, Fourier analysis, delta and Gaussian integrals, and Hamiltonian mechanics for quantum mechanics."
generated_by: claude skill chapter-content-generator
date: "2026-12-23 20:58:54"
version: 1.11
---

# Differential Equations, Fourier Analysis, and Hamiltonian Mechanics

## Summary

This chapter covers the differential equations, series methods, Fourier analysis, and special functions used later, followed by Hamiltonian mechanics and Poisson brackets. Students will be able to solve boundary value problems and move between a function and its Fourier transform.

## Concepts Covered

<details markdown="1">
<summary>15 concepts and their impact scores</summary>

| Concept | Concept Impact Score |
|---------|-----------------------|
| Phase Space and Trajectories | 6 |
| Hamiltonian Mechanics | 2073 |
| Poisson Brackets | 1882 |
| Ordinary Differential Equations | 13583 |
| Boundary Value Problem | 1259 |
| Power Series Solution | 436 |
| Partial Differential Equations | 11776 |
| Separation of Variables | 3624 |
| Fourier Series | 109 |
| Fourier Transform | 108 |
| Dirac Delta Function | 21 |
| Gaussian Integrals | 13386 |
| Even and Odd Functions | 6 |
| Special Functions | 159 |
| Numerical Integration of ODEs | 2 |

</details>

## Prerequisites

This chapter builds on concepts from:

- [Chapter 1: Experiments That Broke Classical Physics](../01-classical-physics-breaks/index.md)
- [Chapter 2: Complex Numbers, Probability, and Linear Algebra](../02-complex-numbers-probability-linear-algebra/index.md)

---

!!! mascot-welcome "Equations That Pick Numbers"
    ![Fermi waving welcome](../../img/mascot/welcome.png){ class="mascot-admonition-img" }
    Fellow investigators, this chapter shows how an ordinary differential equation with two walls can refuse almost every energy you offer it. You will leave able to solve such problems, trade a function for its spectrum, and read classical mechanics in the form quantum mechanics borrows. But does the math check out? Bring a pencil and find out.

Chapter 1 showed that atoms accept only certain energies, and [Chapter 2](../02-complex-numbers-probability-linear-algebra/index.md) showed that allowed values are the eigenvalues of operators. When the vector is a function and the operator involves derivatives, finding eigenvalues means solving a differential equation. This chapter collects the methods, then ends with the formulation of classical mechanics from which quantum mechanics takes its Hamiltonian and its commutation rules.

## Equations in One Variable

In Chapter 2 we looked for a column that a matrix sends to a multiple of itself. Now the input can be a function. For example, \( -d^2/dx^2 \) sends \( \sin kx \) to \( k^2\sin kx \). Which values of \( k \) survive if the function has to vanish at two walls?

### Ordinary Differential Equations

An **ordinary differential equation** (ODE) relates an unknown function of one variable to its derivatives. Its **order** is that of the highest derivative. An equation is **linear** if the unknown function and its derivatives appear only to the first power and are not multiplied together, and **homogeneous** if every term contains them. We write \( y' \) for \( dy/dx \).

For a linear homogeneous equation, any linear combination of solutions is again a solution, so the solutions form a vector space. Its dimension equals the order of the equation. A second-order equation therefore has a general solution \( y = c_1 y_1 + c_2 y_2 \) with two independent \( y_1, y_2 \), and two extra conditions fix the constants.

With constant coefficients, try \( y = e^{rx} \). The derivatives become powers of \( r \), and the differential equation becomes an algebraic one. Three cases cover most of the one-dimensional problems in this book:

| Equation (with \( k, \kappa > 0 \)) | General solution | Behavior | Quantum setting, met later |
|---|---|---|---|
| \( y' = -i\omega y \) | \( C e^{-i\omega x} \) | Phase rotation (here \( x \) is time) | Time dependence of a state of definite energy |
| \( y'' = -k^2 y \) | \( A\sin kx + B\cos kx \) | Oscillates | Energy above the potential |
| \( y'' = \kappa^2 y \) | \( Ce^{\kappa x} + De^{-\kappa x} \) | Grows or decays | Energy below the potential |

The exponential solutions \( e^{\pm ikx} \) can replace sine and cosine, by the Euler formula.

The sign of \( y''/y \) decides everything. When it is negative the curve bends back toward the axis and oscillates. When it is positive the curve bends away. Sketching solutions by their curvature is a skill that pays off repeatedly.

**Worked example.** Solve \( y'' + 4y = 0 \) with \( y(0) = 1 \) and \( y'(0) = 2 \). The trial solution gives \( r^2 = -4 \), so \( r = \pm 2i \) and \( y = A\sin 2x + B\cos 2x \). The first condition gives \( B = 1 \). The second gives \( 2A = 2 \), so \( A = 1 \). Thus \( y = \sin 2x + \cos 2x = \sqrt2\cos(2x - \pi/4) \).

Conditions given at a single point, as here, define an **initial value problem**. For a well-behaved linear equation it always has exactly one solution. Nothing is quantized. That changes when the conditions are split between two places.

### Boundary Value Problem

A **boundary value problem** imposes conditions at two or more separate points. It may have no solution, one, or many. The important case for us is homogeneous:

\[ -y'' = k^2 y, \qquad y(0) = 0, \quad y(L) = 0. \]

The function \( y = 0 \) always works and is of no interest. Nontrivial solutions exist only for special values of \( k^2 \). This is an **eigenvalue problem**: the operator \( -d^2/dx^2 \) is acting, \( k^2 \) is the eigenvalue and \( y \) the **eigenfunction**.

**Worked example.** The condition \( y(0)=0 \) eliminates the cosine, leaving \( y = A\sin kx \). Then \( y(L) = 0 \) demands \( \sin kL = 0 \), so

\[ k_n = \frac{n\pi}{L}, \qquad y_n(x) = \sqrt{\frac{2}{L}}\,\sin\frac{n\pi x}{L}, \qquad n = 1, 2, 3, \ldots \]

The value \( n = 0 \) gives the zero function, and negative \( n \) repeats the positive solutions with a sign change. The constant \( \sqrt{2/L} \) normalizes each one, and different ones are orthogonal under the inner product \( \int_0^L y_m y_n\,dx = \delta_{mn} \), where \( \delta_{mn} \) is the Kronecker delta of Chapter 2.

We will show later that an electron confined between walls has energy \( E = \hbar^2 k^2/2m \). For \( L = 1 \) nm this gives the following.

| \( n \) | Half-wavelengths in the box | Interior zeros | \( E_n \) (eV) |
|---|---|---|---|
| 1 | 1 | 0 | 0.376 |
| 2 | 2 | 1 | 1.50 |
| 3 | 3 | 2 | 3.38 |

The energies grow as \( n^2 \), and shrinking the box raises all of them as \( 1/L^2 \). Semiconductor **quantum dots** use this trend: smaller particles of the same material emit bluer light.

!!! mascot-thinking "Boundaries Do the Quantizing"
    ![Fermi thinking](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    The differential equation is perfectly happy with any energy; it is the demand to fit both ends that rejects all but a discrete set. Whenever you meet quantum numbers later, look for the boundary condition that produced them.

### Numerical Integration of ODEs

**Numerical integration of ODEs** replaces the continuous variable by points spaced \( h \) apart (here \( h \) is a step size, not the Planck constant) and advances the solution one step at a time. The simplest scheme, **Euler's method** for \( y' = f(x,y) \), is \( y_{n+1} = y_n + h f(x_n, y_n) \). Its accumulated error is proportional to \( h \). The fourth-order **Runge-Kutta** method samples the slope four times per step, with error proportional to \( h^4 \), and the **Numerov method** is specialized to equations of the form \( y'' = g(x)\,y \).

Accuracy is not the only concern. Applied to an oscillator of angular frequency \( \omega \), Euler's method multiplies the energy by \( 1 + \omega^2h^2 \) at every step, so it grows without physical cause. **Symplectic** methods keep the energy error bounded. To solve a boundary value problem numerically, one integrates from one end with a trial eigenvalue and adjusts it until the other condition holds. This is the **shooting method**.

#### Diagram: Shooting for Allowed Wave Numbers

<iframe src="../../sims/boundary-value-shooting-method/main.html" width="100%" height="526px" scrolling="no"></iframe>

[Run the Shooting for Allowed Wave Numbers MicroSim Fullscreen](../../sims/boundary-value-shooting-method/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Shooting for Allowed Wave Numbers</summary>
Type: microsim
**sim-id:** boundary-value-shooting-method<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** solve<br/>
**Learning Objective:** The learner will solve a two-point eigenvalue problem by adjusting a trial wave number until the far boundary condition is met to within 0.02.

**Prerequisites:** ordinary differential equation, boundary value problem, eigenvalue, shooting method (defined in the sections above).

**Evidence of Mastery:** The learner submits a wave number for each of the first three eigenvalues. A submission is correct when it is within ±0.02 of nπ (in units of 1/L). Mastery is all three, with the interior zero count predicted correctly for n = 3 before solving.

**Misconceptions:** (1) Every wave number gives an acceptable solution. (2) The amplitude can be adjusted to satisfy the far wall. (3) Higher states have fewer zeros.

**Instructional Rationale:** Steering the end value to zero by hand makes the learner apply the boundary condition that selects the eigenvalue.

**Content:** The curve y(x) on 0 ≤ x ≤ 1 (x in units of L), starting with y(0) = 0 and slope 1; the end value y(1); the trial wave number k; the energy E for an electron with L = 1 nm; a count of interior sign changes; a list of accepted eigenvalues. An optional scale control multiplies the curve by a constant to show that a zero stays a zero and a nonzero end value stays nonzero.

**Provenance:** The chapter's boundary value problem. Energy uses 0.0381 eV × k², for L = 1 nm.

**Rules:** y'' = −k² y, integrated from x = 0 with y = 0 and y' = 1; the exact curve is sin(kx)/k. k: min 0.5, max 10.0, step 0.01, default 2.00, units 1/L. Scale: min 0.5, max 3.0, step 0.5, default 1. Accepted eigenvalue when |k − nπ| <= 0.02. A sign change counts only for 0 < x < 0.99.

**Learner Activity:**

1. The learner changes k and watches the far end of the curve move.
2. When the end appears to sit on zero, the learner submits k.
3. After two accepted values, the learner predicts the number of interior zeros for n = 3, then finds it.
4. The learner should notice that scaling never rescues a wrong k.

**Feedback:** Three eigenvalues in any order, unlimited attempts. Correct: "Accepted: k = <value>, E = <energy> eV." Incorrect: "y(1) = <value>. The far end must be zero; change k, not the amplitude." For the zero-count prediction, one attempt: correct answer 2, reason "state n has n − 1 interior zeros." A submission repeating an accepted value is reported as already found.

**Starting State:** k = 2.00, y(1) = 0.45, and the question "Which wave numbers bring the far end back to zero?"

**Chapter Anchors:** k = nπ/L; energies 0.376, 1.50 and 3.38 eV for L = 1 nm; n − 1 interior zeros.
</details>

### Power Series Solution

When coefficients depend on \( x \), trying \( e^{rx} \) often leaves an equation for \( r \) that still depends on \( x \). A single constant \( r \) may then fail to work across the interval. A **power series solution** assumes \( y = \sum_{j=0}^{\infty} a_j x^j \), substitutes it into the equation, and requires the coefficient of every power to vanish. The result is a **recursion relation** that generates later coefficients from earlier ones.

**Worked example.** The **Hermite equation** is

\[ y'' - 2x y' + 2\nu y = 0, \]

where \( \nu \) is a constant. Differentiating the series term by term and collecting the coefficient of \( x^j \) gives

\[ a_{j+2} = \frac{2(j - \nu)}{(j+1)(j+2)}\,a_j. \]

The two starting values \( a_0 \) and \( a_1 \) are free, matching the order of the equation. For large \( j \) the ratio \( a_{j+2}/a_j \) approaches \( 2/j \), which is the behavior of \( e^{x^2} \). Such growth is unacceptable for a wavefunction of the oscillator, where this equation arises after a factor \( e^{-x^2/2} \) is removed. The only escape is for the series to stop. It stops if \( \nu = n \), a non-negative integer, and the series of the other parity is set to zero.

Follow the indices. Starting with \( j=0 \) gives \( a_0\to a_2\to a_4\to\cdots \), while \( j=1 \) starts the separate chain \( a_1\to a_3\to a_5\to\cdots \). For \( \nu=4 \) the even chain stops at \( a_4 \). The odd chain never encounters \( j=4 \), so we choose \( a_1=0 \) to remove it.

For \( n = 4 \) and \( a_0 = 1 \): \( a_2 = -4 \), \( a_4 = \tfrac{-4}{12}(-4) = \tfrac43 \) and \( a_6 = 0 \). Multiplying by 12 gives the standard **Hermite polynomial** \( H_4(x) = 16x^4 - 48x^2 + 12 \).

Quantization has appeared again, now from requiring acceptable behavior at infinity.

### Special Functions

Certain ODEs recur so often that their solutions have names and tabulated properties. These are the **special functions**. You do not need to memorize them. You need to know which equation each solves, what its index counts, and that each family is orthogonal with respect to a suitable **weight** function inside the integral.

| Family | Equation | Low-order members | Appears in |
|---|---|---|---|
| Hermite \( H_n \) | \( y'' - 2xy' + 2ny = 0 \) | \( 1,\ 2x,\ 4x^2 - 2 \) | Harmonic oscillator |
| Legendre \( P_l \) | \( (1-x^2)y'' - 2xy' + l(l+1)y = 0 \) | \( 1,\ x,\ (3x^2-1)/2 \) | Angular dependence, \( x = \cos\theta \) |
| Laguerre \( L_n \) | \( xy'' + (1-x)y' + ny = 0 \) | \( 1,\ 1-x,\ (x^2 - 4x + 2)/2 \) | Hydrogen radial functions (in associated form) |
| Spherical Bessel \( j_l \) | \( x^2y'' + 2xy' + [x^2 - l(l+1)]y = 0 \) | \( j_0 = \sin x/x \) | Spherical well, scattering |

**Worked example.** The Legendre polynomials have weight 1 on \( [-1, 1] \). Check \( P_0 \) against \( P_2 \):

\[ \int_{-1}^{1} 1\cdot\frac{3x^2-1}{2}\,dx = \frac12\left[x^3 - x\right]_{-1}^{1} = 0. \]

They are orthogonal, as Chapter 2 would lead you to expect: both are eigenfunctions of one Hermitian operator with different eigenvalues, \( l(l+1) = 0 \) and 6. In fact, applying Gram-Schmidt to \( 1, x, x^2, \ldots \) on this interval produces the Legendre polynomials, up to normalization.

### Even and Odd Functions

An **even function** satisfies \( f(-x) = f(x) \), like \( \cos x \); an **odd function** satisfies \( f(-x) = -f(x) \), like \( \sin x \). The property of being one or the other is called **parity**. A product of two functions of equal parity is even, and of opposite parity is odd. Over a symmetric interval \( [-a, a] \), an odd integrand gives exactly zero, while an even one gives twice the integral from 0 to \( a \). Every function splits uniquely into even and odd parts, \( [f(x) \pm f(-x)]/2 \). When a potential is symmetric, \( V(-x) = V(x) \), the non-degenerate eigenfunctions of its Hamiltonian are each even or odd, which halves the work and explains why many transitions cannot occur.

!!! mascot-tip "Check Parity Before Integrating"
    ![Fermi giving a tip](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    Before starting an integral over a symmetric interval, look at the parity of the integrand. If it is odd you are done, and the answer is zero.

## Equations in Space and Time

### Partial Differential Equations

A **partial differential equation** (PDE) involves partial derivatives with respect to two or more variables. Its solution is a function of all of them, and it needs both **initial conditions** in time and **boundary conditions** in space. Where an ODE's general solution has a few arbitrary constants, a PDE's contains arbitrary functions, so there are infinitely many independent solutions.

Three equations in one space dimension are worth comparing. In them \( v \) is a wave speed and \( D \) a diffusion constant.

| Equation | Form | Time order | Plane wave \( e^{i(kx-\omega t)} \) requires | A localized pulse |
|---|---|---|---|---|
| Wave | \( \partial_t^2 u = v^2\partial_x^2 u \) | 2 | \( \omega = \pm vk \) | Keeps its shape if it moves one way |
| Diffusion | \( \partial_t u = D\,\partial_x^2 u \) | 1 | \( \omega = -iDk^2 \) | Decays and spreads |
| Free Schrödinger | \( i\hbar\,\partial_t\Psi = -\dfrac{\hbar^2}{2m}\partial_x^2\Psi \) | 1 | \( \omega = \hbar k^2/2m \) | Oscillates and spreads |

A relation \( \omega(k) \) between frequency and wave number is a **dispersion relation**. When \( \omega \) is not proportional to \( k \), different wavelengths travel at different speeds and a pulse changes shape.

**Worked example.** Substitute \( \Psi = e^{i(kx - \omega t)} \) into the Schrödinger equation. The time derivative gives \( i\hbar(-i\omega)\Psi = \hbar\omega\Psi \). The two space derivatives give \( \hbar^2k^2\Psi/2m \). Equating them,

\[ \hbar\omega = \frac{\hbar^2 k^2}{2m}. \]

With \( E = \hbar\omega \) and \( p = \hbar k \), this is just \( E = p^2/2m \). For an electron with \( k = 10^{10} \text{ m}^{-1} \), the energy is 3.81 eV.

Because the equation is first order in time, the initial function \( \Psi(x,0) \) determines the whole future, and the factor \( i \) makes the evolution unitary instead of dissipative. Both points will return when we study the time-dependent Schrödinger equation.

### Separation of Variables

**Separation of variables** looks for solutions that are products of single-variable functions. For a particle between walls at \( 0 \) and \( L \), with no potential inside, try \( \Psi(x,t) = \psi(x)\,T(t) \). Substituting and dividing by \( \psi T \),

\[ i\hbar\,\frac{T'(t)}{T(t)} = -\frac{\hbar^2}{2m}\frac{\psi''(x)}{\psi(x)}. \]

The left side depends only on \( t \) and the right only on \( x \). Two such expressions can be equal for all \( x \) and \( t \) only if both equal a constant, called \( E \). One PDE has become two ODEs:

\[ -\frac{\hbar^2}{2m}\psi'' = E\psi, \qquad i\hbar T' = ET. \]

The first, with \( \psi(0) = \psi(L) = 0 \), is the boundary value problem solved above. The second gives \( T = e^{-iEt/\hbar} \). Linearity then allows any superposition:

\[ \Psi(x,t) = \sum_{n=1}^{\infty} c_n\,\psi_n(x)\,e^{-iE_n t/\hbar}, \qquad c_n = \int_0^L \psi_n^*(x)\,\Psi(x,0)\,dx. \]

The coefficient formula is the expansion in an orthonormal basis from Chapter 2.

**Worked example.** Take equal parts of the two lowest states, \( c_1 = c_2 = 1/\sqrt2 \). Then

\[ |\Psi|^2 = \tfrac12\left[\psi_1^2 + \psi_2^2 + 2\psi_1\psi_2\cos\frac{(E_2 - E_1)t}{\hbar}\right]. \]

Each state alone has a density that never changes. Their sum sloshes from side to side, because the relative phase rotates. Integrating over the left half gives \( \tfrac12 + \tfrac{4}{3\pi}\cos[(E_2-E_1)t/\hbar] \), which swings between 0.924 and 0.076. For the 1 nm box, \( E_2 - E_1 = 1.128 \) eV and the period is \( h/(E_2 - E_1) = 3.67 \) fs.

!!! mascot-warning "Products Are Not the Whole Story"
    ![Fermi warning you](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    It is tempting to conclude that every solution is a product of a space part and a time part. The products are only basis states; a general solution is a sum of them, and the sum usually cannot be factored.

#### Diagram: Two-State Sloshing in a Box

<iframe src="../../sims/box-superposition-sloshing/main.html" width="100%" height="550px" scrolling="no"></iframe>

[Run the Two-State Sloshing in a Box MicroSim Fullscreen](../../sims/box-superposition-sloshing/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Two-State Sloshing in a Box</summary>
Type: microsim
**sim-id:** box-superposition-sloshing<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Understand<br/>
**Bloom Verb:** explain<br/>
**Learning Objective:** The learner will explain why a superposition of two separated solutions has a time-dependent probability density while each solution alone does not.

**Prerequisites:** separation of variables, eigenfunction, superposition, relative phase, probability density (defined above and in Chapter 2).

**Evidence of Mastery:** The learner answers three prediction questions before the corresponding state is shown, and on the third selects the correct explanation. Mastery is 3 of 3.

**Misconceptions:** (1) Because each term has a time factor, a single state's density oscillates. (2) The particle bounces at a speed unrelated to the energy difference. (3) The two densities simply add.

**Instructional Rationale:** Predict-then-step through fixed times keeps the phase arrows and the density visible together, so the learner can trace cause to effect.

**Content:** The density on 0 to L, the two phase factors drawn as arrows, the relative-phase angle, the time in femtoseconds and the probability in the left half. Three states: state 1 alone, state 2 alone, and the equal superposition. Steps at t = 0, T/4, T/2, 3T/4, T with T = 3.67 fs. Left-half probability for the superposition at these steps: 0.92, 0.50, 0.08, 0.50, 0.92. For either single state it is 0.50 at all steps.

| # | Question | Choices | Correct | Reason |
|---|---|---|---|---|
| 1 | State 1 alone: does the density change between t = 0 and T/2? | yes, no | no | The single phase factor has modulus 1 |
| 2 | Superposition: left-half probability at T/2 | 0.92, 0.50, 0.08 | 0.08 | The relative phase is π, so the cross term changes sign |
| 3 | What sets the period? | E1 alone, E2 − E1, E2 + E1 | E2 − E1 | Only the relative phase enters the density |

**Provenance:** The chapter's worked example, electron in a 1 nm box.

**Rules:** ψn = √(2/L) sin(nπx/L). E1 = 0.376 eV, E2 = 1.504 eV. Relative phase = 2πt/T. Left-half probability = 1/2 + (4/(3π)) cos(2πt/T).

**Learner Activity:**

1. The learner answers question 1, then steps state 1 through the five times.
2. The learner answers question 2, then steps the superposition and compares.
3. The learner answers question 3.
4. The learner should notice that the arrows of the two terms turn at different rates.

**Feedback:** Three questions, fixed order, one attempt each. Correct: "Correct." with the reason. Incorrect: the correct choice with the reason.

**Starting State:** State 1 at t = 0, with question 1 posed.

**Chapter Anchors:** Left-half probability swings between 0.924 and 0.076; period 3.67 fs; energy difference 1.128 eV.
</details>

## Fourier Analysis

### Fourier Series

A **Fourier series** expands a function of period \( \ell \) in the orthogonal waves of that period:

\[ f(x) = \sum_{m=-\infty}^{\infty} C_m\, e^{2\pi i m x/\ell}, \qquad C_m = \frac{1}{\ell}\int_{\text{one period}} f(x)\, e^{-2\pi i m x/\ell}\,dx. \]

The coefficient formula is again a projection onto a basis vector. For a real function it can be rewritten with sines and cosines; an odd function needs only sines and an even one only cosines. **Parseval's theorem**, \( \frac1\ell\int |f|^2\,dx = \sum_m |C_m|^2 \), says that no "length" is lost in the change of basis. If \( f \) is piecewise smooth, the series converges to it wherever it is continuous and to the midpoint of each jump.

**Worked example.** The square wave of period \( 2\pi \) equals \( +1 \) on \( (0,\pi) \) and \( -1 \) on \( (-\pi, 0) \). It is odd, and integrating gives

\[ f(x) = \frac{4}{\pi}\left(\sin x + \frac{\sin 3x}{3} + \frac{\sin 5x}{5} + \cdots\right). \]

| Highest harmonic | Partial sum at \( x = \pi/2 \) | Mean square error |
|---|---|---|
| 1 | 1.273 | 0.189 |
| 3 | 0.849 | 0.099 |
| 5 | 1.103 | 0.067 |

The average error falls steadily, yet near each jump the partial sums overshoot to about 1.18 however many terms are kept. The overshoot grows narrower but not lower, the **Gibbs phenomenon**. Sharp features in position require many short wavelengths, and in quantum mechanics short wavelength means high momentum.

#### Diagram: Square Wave Harmonic Builder

<iframe src="../../sims/square-wave-harmonic-builder/main.html" width="100%" height="645px" scrolling="no"></iframe>

[Run the Square Wave Harmonic Builder MicroSim Fullscreen](../../sims/square-wave-harmonic-builder/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Square Wave Harmonic Builder</summary>
Type: microsim
**sim-id:** square-wave-harmonic-builder<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Template:** https://github.com/dmccreary/microsims/tree/main/docs/sims/fourier<br/>
**Bloom Level:** Create<br/>
**Bloom Verb:** construct<br/>
**Learning Objective:** The learner will construct an approximation to a square wave by setting sine amplitudes so that the mean square error is at most 0.08.

**Prerequisites:** Fourier series, harmonic, coefficient, mean square error (the average of the squared difference over one period).

**Evidence of Mastery:** The learner submits amplitudes for harmonics 1 through 6. The submission succeeds when the mean square error is <= 0.08 and each even amplitude is 0.

**Misconceptions:** (1) All harmonics are needed, including even ones for this wave. (2) Higher harmonics should have larger amplitudes to sharpen edges. (3) More terms remove the overshoot.

**Instructional Rationale:** Building the sum amplitude by amplitude, with the error visible, makes the learner construct the pattern of coefficients instead of reading it.

**Content:** The target square wave, the current sum, six amplitudes b1 to b6 and the mean square error. After success, a comparison view shows partial sums with highest harmonic 1, 3, 5, 25 and 99 and the peak value of each near the jump.

**Provenance:** The chapter's worked example; errors follow from the Rules.

**Rules:** Sum = Σ b_m sin(mx), m = 1 to 6. Target sign(sin x), period 2π. Mean square error = 1 − (4/π) Σ_odd b_m/m + (1/2) Σ b_m². Each amplitude: min −1.50, max 1.50, step 0.01, default 0. Best values: b1 = 1.27, b3 = 0.42, b5 = 0.25, even ones 0.

**Learner Activity:**

1. The learner adjusts amplitudes and watches the sum and the error.
2. The learner presses Check.
3. After success, the learner steps through the comparison view.
4. The learner should notice that even harmonics only raise the error and that the peak near the jump stays near 1.18.

**Feedback:** Unlimited attempts. Success: "Error <value>: within target. Compare your amplitudes with 4/(πm)." Failure with a nonzero even amplitude: "Harmonic <m> only raises the error: the target has no even harmonics." Other failure: "Error <value>: tune harmonic <m>," naming the odd harmonic farthest from 4/(πm).

**Starting State:** All amplitudes 0, error 1.000, and the question "Which sines, and how much of each, make a square?"

**Chapter Anchors:** Errors 0.189, 0.099, 0.067 for highest harmonic 1, 3, 5; overshoot to about 1.18.
</details>

### Fourier Transform

Imagine placing a localized pulse in a periodic interval of length \( \ell \). The copies of the pulse are \( \ell \) apart, while adjacent wave numbers are only \( \Delta k=2\pi/\ell \) apart. Double the interval and the copies move farther away while the wave numbers crowd closer together. In the limit, the sum over modes becomes an integral over \( k \).

For a function on the whole line that falls off suitably, let the period grow without limit. The sum becomes an integral over a continuous wave number, giving the **Fourier transform** \( \phi(k) \) and its inverse:

\[ \phi(k) = \frac{1}{\sqrt{2\pi}}\int_{-\infty}^{\infty} \psi(x)\,e^{-ikx}\,dx, \qquad \psi(x) = \frac{1}{\sqrt{2\pi}}\int_{-\infty}^{\infty} \phi(k)\,e^{ikx}\,dk. \]

This symmetric convention is used throughout the book. **Plancherel's theorem** states that \( \int|\psi|^2 dx = \int |\phi|^2 dk \), so a normalized function has a normalized transform. Since momentum is \( p = \hbar k \), \( |\phi(k)|^2 \) will be the probability density for momentum in units of wave number. Two properties do most of the work: differentiating \( \psi \) multiplies \( \phi \) by \( ik \), and shifting \( \psi \) by \( a \) multiplies \( \phi \) by \( e^{-ika} \).

**Worked example.** Let \( \psi = 1/\sqrt{2a} \) for \( |x| < a \) and 0 elsewhere, which is normalized. Then

\[ \phi(k) = \frac{1}{\sqrt{2\pi}\sqrt{2a}}\int_{-a}^{a} e^{-ikx}\,dx = \frac{\sin ka}{k\sqrt{\pi a}}. \]

The central peak stretches between its first zeros at \( k = \pm\pi/a \). Halving the width in \( x \) doubles the width in \( k \). This reciprocal behavior is a property of Fourier pairs, and it is the mathematical root of the position-momentum uncertainty relation. The same transform turns a recorded time signal into a frequency spectrum, which is how magnetic resonance and much modern spectroscopy read their data.

!!! mascot-encourage "Two Pictures, One Object"
    ![Fermi encouraging you](../../img/mascot/encouraging.png){ class="mascot-admonition-img" }
    Signs and factors of \( 2\pi \) trip up nearly everyone at first. You already know how to expand a vector in a basis, so read the transform as exactly that, with one basis wave for every \( k \).

### Dirac Delta Function

Insert the first transform into the inverse and swap the integrals. The result requires an object \( \delta(x - x') \) that picks out one value of a function. The **Dirac delta function** is defined by what it does under an integral:

\[ \int_{-\infty}^{\infty} \delta(x - a)\, f(x)\,dx = f(a), \]

for continuous \( f \). It is zero away from \( a \) and has total area 1. It is not an ordinary function but a **distribution**, meaningful inside integrals; think of it as the limit of ever narrower, taller Gaussians of unit area. Its key properties are

\[ \delta(cx) = \frac{\delta(x)}{|c|} \quad (c\ne0), \qquad \delta(x) = \frac{1}{2\pi}\int_{-\infty}^{\infty} e^{ikx}\,dk. \]

The second is to be read, like all statements about \( \delta \), as holding inside further integrals. It expresses the orthogonality of plane waves, the continuous version of \( \delta_{mn} \). Note that \( \delta(x) \) has units of inverse length.

**Worked example.** First, \( \int_{-2}^{3} x^2\,\delta(x-1)\,dx = 1 \), since the spike lies inside the range. Second, \( \delta(2x - 4) = \tfrac12\delta(x - 2) \), so \( \int x^2\delta(2x-4)\,dx = 2 \). Third, integrate \( \psi'' = c\,\delta(x)\,\psi \), with \( c \) constant, across a tiny interval around 0: the slope \( \psi' \) jumps by \( c\,\psi(0) \). That jump condition will solve the delta-function potential.

### Gaussian Integrals

**Gaussian integrals** are integrals of \( e^{-ax^2} \), possibly multiplied by powers of \( x \). The basic one is evaluated by squaring it and using the polar area element \( r\,dr\,d\phi \) of Chapter 2:

\[ \left(\int_{-\infty}^{\infty} e^{-ax^2}dx\right)^2 = \int_0^{2\pi}\!\!\int_0^\infty e^{-ar^2}\,r\,dr\,d\phi = \frac{\pi}{a}. \]

Differentiating with respect to \( a \) then generates the higher powers, and completing the square handles a linear term.

| Integral over the whole line | Value (\( a > 0 \)) |
|---|---|
| \( \int e^{-ax^2}dx \) | \( \sqrt{\pi/a} \) |
| \( \int x\,e^{-ax^2}dx \) | 0 (odd integrand) |
| \( \int x^2 e^{-ax^2}dx \) | \( \sqrt{\pi}/(2a^{3/2}) \) |
| \( \int x^4 e^{-ax^2}dx \) | \( 3\sqrt{\pi}/(4a^{5/2}) \) |
| \( \int e^{-ax^2 + bx}dx \) | \( \sqrt{\pi/a}\;e^{b^2/4a} \) |

The last formula remains valid for complex \( b \), and for complex \( a \) with positive real part using the principal square root. That is what makes Fourier transforms of wave packets easy.

**Worked example.** Take the Gaussian wave packet

\[ \psi(x) = A\exp\!\left(-\frac{x^2}{4\sigma^2} + ik_0x\right). \]

The phase drops out of \( |\psi|^2 \), so the first table entry with \( a = 1/2\sigma^2 \) gives \( |A|^2 = 1/(\sigma\sqrt{2\pi}) \), and the third gives \( \langle x^2\rangle = \sigma^2 \). For the transform, use the last entry with \( a = 1/4\sigma^2 \) and \( b = -i(k - k_0) \):

\[ \phi(k) = \left(\frac{2\sigma^2}{\pi}\right)^{1/4} e^{-\sigma^2 (k - k_0)^2}. \]

The density \( |\phi|^2 \) is a Gaussian centered at \( k_0 \) with standard deviation \( \sigma_k = 1/(2\sigma) \). Therefore

\[ \sigma\,\sigma_k = \tfrac12, \qquad \Delta x\,\Delta p = \frac{\hbar}{2}. \]

This is the smallest product any state can have, as a later chapter proves. For an electron localized with \( \sigma = 0.1 \) nm, the spread in velocity is \( \hbar/(2m\sigma) = 5.8 \times 10^5 \) m/s.

#### Diagram: Wave Packet Width Trade-Off

<iframe src="../../sims/gaussian-packet-width-tradeoff/main.html" width="100%" height="576px" scrolling="no"></iframe>

[Run the Wave Packet Width Trade-Off MicroSim Fullscreen](../../sims/gaussian-packet-width-tradeoff/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Wave Packet Width Trade-Off</summary>
Type: microsim
**sim-id:** gaussian-packet-width-tradeoff<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Understand<br/>
**Bloom Verb:** infer<br/>
**Learning Objective:** The learner will infer how the width and center of a Fourier transform change when a Gaussian packet's width and carrier wave number change.

**Prerequisites:** Fourier transform, Gaussian, standard deviation, wave number (defined above and in Chapter 2).

**Evidence of Mastery:** For four changes the learner predicts the effect on the momentum-space density before it is redrawn. Mastery is 4 of 4.

**Misconceptions:** (1) A narrower packet has a narrower transform. (2) Changing the carrier wave number changes the width. (3) Shifting the packet in position moves the peak in wave number.

**Instructional Rationale:** Committing a prediction before each redraw makes the learner infer the reciprocal rule from paired pictures.

**Content:** The position-space real part and envelope, the density in k, and readouts of σ, σk and their product. Four items:

| # | Change | Choices for the k-density | Correct | Reason |
|---|---|---|---|---|
| 1 | σ halves from 1.0 to 0.5 | narrower, unchanged, twice as wide | twice as wide | σk = 1/(2σ) |
| 2 | k0 rises from 5 to 10 | moves right, widens, unchanged | moves right | k0 sets only the center |
| 3 | The packet center moves from 0 to 2 | moves right, widens, unchanged | unchanged | A shift multiplies φ by a phase factor |
| 4 | σ doubles from 1.0 to 2.0 | half as wide, unchanged, twice as wide | half as wide | The product stays 1/2 |

**Provenance:** The chapter's worked example; values follow from the Rules.

**Rules:** ψ = A exp(−(x − x0)²/(4σ²) + i k0 x). |φ(k)|² is Gaussian with mean k0 and standard deviation 1/(2σ). σ: min 0.25, max 3.0, step 0.25, default 1.0. k0: min 0, max 10, step 1, default 5. x0: min −3, max 3, step 1, default 0. Arbitrary length unit, with k in its inverse.

**Learner Activity:**

1. The learner reads an item, chooses a prediction and then applies the change.
2. Both pictures update and the readouts are compared with the prediction.
3. After four items the three parameters can be changed freely.
4. The learner should notice that the product σσk never leaves 0.50.

**Feedback:** Four items, fixed order, one attempt each, each starting from the default values. Correct: "Correct." with the reason. Incorrect: the correct choice with the reason.

**Starting State:** Default packet with σ = 1.0 and k0 = 5, and item 1 posed.

**Chapter Anchors:** σσk = 1/2.
</details>

## Hamiltonian Mechanics

Fourier analysis tells us how much of each wave number a packet contains. To predict how those components evolve for a free particle, we also need their energies. The link is momentum, \( p=\hbar k \). We will start with the classical expression for energy in terms of position and momentum, then use it to build the operator that evolves the wavefunction.

### Hamiltonian Mechanics

**Hamiltonian mechanics** describes a system by **generalized coordinates** \( q_j \) and their **conjugate momenta** \( p_j \), treated as independent variables. All the dynamics is stored in one function, the **Hamiltonian** \( H(q,p,t) \), through **Hamilton's equations**:

\[ \dot q_j = \frac{\partial H}{\partial p_j}, \qquad \dot p_j = -\frac{\partial H}{\partial q_j}, \]

where a dot means a time derivative. For one particle in a potential with no explicit time dependence,

\[ H = \frac{p^2}{2m} + V(x), \]

and \( H \) is the total energy. The first equation gives \( \dot x = p/m \) and the second \( \dot p = -dV/dx \), which together are Newton's second law.

| Formulation | Variables | Equations per degree of freedom | Central function |
|---|---|---|---|
| Newtonian | \( x, \dot x \) | One, second order | Force |
| Hamiltonian | \( q, p \) | Two, first order | \( H(q,p,t) \) |

Conjugate momentum need not be mass times velocity. For a particle of charge \( Q \) in a magnetic field with vector potential \( \mathbf{A} \), the canonical momentum is \( \mathbf{p} = m\mathbf{v} + Q\mathbf{A} \). This matters when quantum mechanics treats atoms in magnetic fields.

**Worked example.** For the oscillator of Chapter 1, with \( m = 1 \) kg and spring constant 4 N/m, \( H = p^2/2 + 2x^2 \) in SI units. Hamilton's equations give \( \dot x = p \) and \( \dot p = -4x \). Differentiating the first and using the second, \( \ddot x = -4x \). Starting from \( x = 1 \) m and \( p = 0 \), the solution is \( x = \cos 2t \), \( p = -2\sin 2t \), and \( H = 2 \) J at all times.

The recipe for quantization starts here. Write the classical \( H \), then replace \( x \) and \( p \) by operators. For a particle on a line, \( \hat{x} \) multiplies by \( x \) and \( \hat{p} = -i\hbar\,\partial_x \), giving the Hamiltonian operator \( \hat{H} \) of the Schrödinger equation. The recipe can be ambiguous when \( H \) contains products of \( x \) and \( p \), and it is justified finally by experiment.

### Phase Space and Trajectories

**Phase space** is the space whose coordinates are all the \( q_j \) and \( p_j \); a system with \( n \) degrees of freedom has a phase space of dimension \( 2n \). One point is one complete classical state, and the curve it traces as time runs is its **trajectory**. Because Hamilton's equations are first order, one point fixes the whole motion, so trajectories of a time-independent \( H \) never cross. They lie on surfaces of constant energy, which are the ellipses you saw for the oscillator. A cloud of initial points may stretch and twist as it moves, but its volume stays the same, a result called **Liouville's theorem**. Quantum states cannot be points here, since \( x \) and \( p \) cannot both be sharp.

### Poisson Brackets

Let \( f(q,p,t) \) be any quantity of the system. By the chain rule and Hamilton's equations,

\[ \frac{df}{dt} = \sum_j\left(\frac{\partial f}{\partial q_j}\frac{\partial H}{\partial p_j} - \frac{\partial f}{\partial p_j}\frac{\partial H}{\partial q_j}\right) + \frac{\partial f}{\partial t}. \]

The sum is the **Poisson bracket** of \( f \) with \( H \). In general,

\[ \{f, g\} = \sum_j\left(\frac{\partial f}{\partial q_j}\frac{\partial g}{\partial p_j} - \frac{\partial f}{\partial p_j}\frac{\partial g}{\partial q_j}\right), \qquad \frac{df}{dt} = \{f, H\} + \frac{\partial f}{\partial t}. \]

A quantity without explicit time dependence is **conserved** exactly when \( \{f,H\} = 0 \). The bracket is antisymmetric, linear, obeys the product rule, and satisfies the **fundamental brackets** \( \{q_j, p_k\} = \delta_{jk} \), \( \{q_j,q_k\} = \{p_j,p_k\} = 0 \).

**Worked example.** Angular momentum \( \mathbf{L} = \mathbf{r}\times\mathbf{p} \) has components \( L_x = yp_z - zp_y \) and \( L_y = zp_x - xp_z \). Only the pairs involving \( z \) and \( p_z \) survive in the bracket, giving

\[ \{L_x, L_y\} = x p_y - y p_x = L_z. \]

If \( L_x \) and \( L_y \) are both conserved, \( L_z \) must be too. In general the bracket of two conserved quantities is conserved.

Dirac noticed the pattern that quantum mechanics follows: the commutator of Chapter 2 plays the role of the bracket, with a factor \( i\hbar \).

| Classical | Quantum |
|---|---|
| \( \{x, p\} = 1 \) | \( [\hat{x},\hat{p}] = i\hbar \) |
| \( \{L_x, L_y\} = L_z \) | \( [\hat{L}_x,\hat{L}_y] = i\hbar\hat{L}_z \) |
| \( \{f, H\} = 0 \) means conserved | \( [\hat{f},\hat{H}] = 0 \) means conserved |

You can verify the first quantum entry now: \( \hat{x}\hat{p}\psi - \hat{p}\hat{x}\psi = -i\hbar x\psi' + i\hbar(x\psi)' = i\hbar\psi \). The correspondence is not exact for every pair of complicated functions, but it holds for those in the table.

!!! mascot-thinking "Structure Survives"
    ![Fermi thinking](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    Quantum mechanics discards sharp trajectories but keeps the algebra that says which quantities generate change and which stay fixed. That is why a little classical bracket practice makes the quantum commutators feel familiar.

#### Diagram: Poisson Bracket Conservation Probe

<iframe src="../../sims/poisson-bracket-conservation-probe/main.html" width="100%" height="570px" scrolling="no"></iframe>

[Run the Poisson Bracket Conservation Probe MicroSim Fullscreen](../../sims/poisson-bracket-conservation-probe/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Poisson Bracket Conservation Probe</summary>
Type: microsim
**sim-id:** poisson-bracket-conservation-probe<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** examine<br/>
**Learning Objective:** The learner will examine six phase-space functions of a harmonic oscillator and determine from their Poisson brackets with H which are conserved.

**Prerequisites:** Hamiltonian, phase space, trajectory, Poisson bracket, conserved quantity (defined in the sections above).

**Evidence of Mastery:** For each function the learner chooses "conserved" or "changes" before the motion runs. Mastery is 5 of 6 on the first attempt.

**Misconceptions:** (1) Anything built from x and p of a periodic motion is conserved. (2) Only H itself can be conserved. (3) Returning to the same value once per period counts as conserved.

**Instructional Rationale:** Deciding from the bracket and then checking against the moving point ties the algebraic test to what stays fixed along a trajectory.

**Content:** A point moving on its phase-space ellipse, a selectable starting point, a graph of f against time and the expression for the bracket. H = p²/2 + 2x².

| # | f | {f, H} | Conserved | Reason shown |
|---|---|---|---|---|
| 1 | x | p | no | Position changes whenever momentum is nonzero |
| 2 | p | −4x | no | The spring force changes momentum |
| 3 | p²/2 + 2x² | 0 | yes | A quantity has zero bracket with itself |
| 4 | p² + 4x² | 0 | yes | It equals 2H |
| 5 | xp | p² − 4x² | no | It vanishes at turning points but not between them |
| 6 | (p² + 4x²)² | 0 | yes | Any function of H is conserved |

**Provenance:** The chapter's oscillator; brackets follow from the Rules.

**Rules:** {f, H} = (∂f/∂x)(∂H/∂p) − (∂f/∂p)(∂H/∂x). Motion: x = X cos 2t + (P/2) sin 2t, p = P cos 2t − 2X sin 2t. Starting X: min −1.5, max 1.5, step 0.5, default 1.0 (m). Starting P: min −3, max 3, step 0.5, default 0 (kg·m/s). If X = P = 0 the point does not move and the sim says so, noting that this does not make any f conserved in general.

**Learner Activity:**

1. The learner reads f, chooses "conserved" or "changes", and runs the motion.
2. The graph of f is drawn and the bracket is shown.
3. The learner may change the starting point and rerun.
4. The learner should notice that conserved graphs are flat for every starting point.

**Feedback:** Six items, fixed order, one attempt each. Correct: "Correct." with the reason. Incorrect: the bracket and the reason.

**Starting State:** Function 1 with the point at (1 m, 0) and the question "Will x stay fixed along the motion?"

**Chapter Anchors:** H = p²/2 + 2x², energy 2 J at the default start.
</details>

## Key Takeaways

- Initial conditions give one solution of an ODE; boundary conditions can restrict a parameter to discrete eigenvalues.
- Power series produce recursion relations, and demanding acceptable behavior turns them into special polynomials. Parity often removes half the work.
- Separation of variables turns a linear PDE into ODEs; the general solution is a superposition of the products.
- A Fourier series or transform is a change to a basis of plane waves. Narrow in position means wide in wave number, and \( \delta(x) \) expresses the orthogonality of the continuous basis.
- Gaussian integrals evaluate wave packets exactly; a Gaussian packet gives \( \Delta x\,\Delta p = \hbar/2 \).
- Hamilton's equations evolve points in phase space, \( df/dt = \{f,H\} + \partial_t f \), and quantization replaces \( \{\,,\} \) by \( [\,,]/i\hbar \) for the basic quantities.

!!! mascot-celebration "Math Review Complete"
    ![Fermi celebrating](../../img/mascot/celebration.png){ class="mascot-admonition-img" }
    You can now solve a two-wall eigenvalue problem, build its time-dependent superpositions and move between position and wave-number pictures. Those are the working moves of one-dimensional quantum mechanics, and the math checks out.

[Next: The Wavefunction and the Schrödinger Equation](../04-wavefunction-schrodinger-equation/index.md)

[See Annotated References](./references.md)
