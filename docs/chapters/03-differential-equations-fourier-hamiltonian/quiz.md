# Quiz: Differential Equations, Fourier Analysis, and Hamiltonian Mechanics

Test your understanding of differential equations, Fourier analysis and Hamiltonian mechanics with these review questions.

---

#### 1. What determines the order of an ordinary differential equation?

<div class="upper-alpha" markdown>

1. The highest power of the unknown function that appears
2. The number of separate points where conditions are imposed
3. The number of terms that contain the unknown function
4. The highest derivative of the unknown function that appears

</div>

??? question "Show Answer"
    The correct answer is **D**. The order is that of the highest derivative, and for a linear homogeneous equation it also equals the dimension of the solution space. Option A concerns linearity, which requires the unknown to appear only to the first power. Option B distinguishes initial value from boundary value problems. Option C has no standard meaning in classifying differential equations.

    **Concept Tested:** Ordinary Differential Equations

    **See:** [Ordinary Differential Equations](index.md#ordinary-differential-equations)

---

#### 2. What is the value of the integral \( \int_{-\infty}^{\infty} e^{-ax^2}\,dx \) for \( a > 0 \)?

<div class="upper-alpha" markdown>

1. \( \sqrt{a/\pi} \)
2. \( \sqrt{\pi/a} \)
3. \( \pi/a \)
4. \( \sqrt{\pi}/(2a^{3/2}) \)

</div>

??? question "Show Answer"
    The correct answer is **B**. The basic Gaussian integral equals \( \sqrt{\pi/a} \). It follows from squaring the integral and evaluating in plane polar coordinates. Option A inverts the ratio, so a wider Gaussian would wrongly have less area. Option C is the square of the integral, before the root is taken. Option D is the integral of \( x^2 e^{-ax^2} \), the second moment.

    **Concept Tested:** Gaussian Integrals

    **See:** [Gaussian Integrals](index.md#gaussian-integrals)

---

#### 3. Which pair of equations are Hamilton's equations for a coordinate \( q \) and momentum \( p \)?

<div class="upper-alpha" markdown>

1. \( \dot q = \partial H/\partial q \) and \( \dot p = -\partial H/\partial p \)
2. \( \dot q = -\partial H/\partial p \) and \( \dot p = -\partial H/\partial q \)
3. \( \dot q = \partial H/\partial p \) and \( \dot p = -\partial H/\partial q \)
4. \( \dot q = \partial H/\partial t \) and \( \dot p = -\partial H/\partial t \)

</div>

??? question "Show Answer"
    The correct answer is **C**. The coordinate changes at the rate \( \partial H/\partial p \), and the momentum at \( -\partial H/\partial q \), which reproduces \( \dot x = p/m \) and \( \dot p = -dV/dx \). Option A differentiates each variable's equation with respect to itself. Option B carries a wrong minus sign, giving velocity opposite to momentum. Option D uses time derivatives, which vanish when \( H \) has no explicit time dependence.

    **Concept Tested:** Hamiltonian Mechanics

    **See:** [Hamiltonian Mechanics](index.md#hamiltonian-mechanics)

---

#### 4. What are the values of the fundamental Poisson brackets \( \{q_j, p_k\} \)?

<div class="upper-alpha" markdown>

1. \( \delta_{jk} \), the Kronecker delta
2. Zero for every choice of \( j \) and \( k \)
3. \( i\hbar\,\delta_{jk} \), as for operators
4. \( q_j p_k \), the product of the two

</div>

??? question "Show Answer"
    The correct answer is **A**. The classical bracket gives \( \{q_j, p_k\} = \delta_{jk} \), while brackets among coordinates alone, or momenta alone, vanish. Option B is true only for those latter two families. Option C is the quantum commutator, which carries the extra factor \( i\hbar \) and is not the classical bracket. Option D multiplies the variables instead of differentiating them.

    **Concept Tested:** Poisson Brackets

    **See:** [Poisson Brackets](index.md#poisson-brackets)

---

#### 5. Why do the two-wall conditions \( y(0) = y(L) = 0 \) restrict \( k \) in \( -y'' = k^2 y \) to discrete values?

<div class="upper-alpha" markdown>

1. The equation itself has no solutions unless \( k \) is a whole number
2. A second-order equation can accept only whole-number constants
3. The normalization constant can be chosen only for certain \( k \)
4. Only certain \( k \) let a nonzero sine vanish at both of the walls

</div>

??? question "Show Answer"
    The correct answer is **D**. The condition at \( x = 0 \) leaves \( A\sin kx \), and the condition at \( L \) requires \( \sin kL = 0 \), so \( k = n\pi/L \). Option A is false because the differential equation has solutions for every \( k \). Option B confuses order with quantization. Option C reverses the logic, since rescaling the amplitude cannot make a nonzero end value vanish.

    **Concept Tested:** Boundary Value Problem

    **See:** [Boundary Value Problem](index.md#boundary-value-problem)

---

#### 6. Why can each side of a separated equation be set equal to the same constant?

<div class="upper-alpha" markdown>

1. Both sides are derivatives, and derivatives are always constant
2. The wavefunction has a modulus that never changes with time
3. One side depends only on \( x \) and the other only on \( t \)
4. The initial condition fixes both sides at the first instant

</div>

??? question "Show Answer"
    The correct answer is **C**. If an expression in \( t \) alone equals an expression in \( x \) alone for all \( x \) and \( t \), then changing one variable cannot change either side, so both equal a constant \( E \). Option A is false for general derivatives. Option B holds only for single separated states, and is a consequence rather than the reason. Option D concerns one instant, whereas the equality holds at all times.

    **Concept Tested:** Separation of Variables

    **See:** [Separation of Variables](index.md#separation-of-variables)

---

#### 7. Why does the free Schrödinger equation cause a localized pulse to change shape?

<div class="upper-alpha" markdown>

1. Its frequency grows in proportion to \( k \), so the speeds are all equal
2. Its frequency grows as \( k^2 \), so wavelengths travel at different speeds
3. Its imaginary factor makes every plane wave decay steadily with time
4. Its second time derivative splits each pulse into two opposite halves

</div>

??? question "Show Answer"
    The correct answer is **B**. Substituting a plane wave gives \( \omega = \hbar k^2/2m \). Because \( \omega \) is not proportional to \( k \), the components drift apart and the pulse spreads. Option A describes the wave equation, whose one-way pulses keep their shape. Option C describes diffusion, not the Schrödinger equation, whose evolution is unitary. Option D is wrong since the equation is first order in time.

    **Concept Tested:** Partial Differential Equations

    **See:** [Partial Differential Equations](index.md#partial-differential-equations)

---

#### 8. What does a vanishing Poisson bracket \( \{f, H\} = 0 \) tell us about a quantity \( f \) with no explicit time dependence?

<div class="upper-alpha" markdown>

1. Its value stays constant along every trajectory of the system
2. Its value is zero at every point of the whole phase space
3. Its value returns to the starting number once in each period
4. Its value is the same on all of the surfaces of constant energy

</div>

??? question "Show Answer"
    The correct answer is **A**. Since \( df/dt = \{f, H\} + \partial f/\partial t \), a vanishing bracket means \( f \) does not change as the system moves. Option B confuses the bracket with the quantity itself. Option C is true of any function of state in periodic motion, conserved or not. Option D is wrong because a conserved quantity such as \( H \) can differ between trajectories.

    **Concept Tested:** Poisson Brackets

    **See:** [Poisson Brackets](index.md#poisson-brackets)

---

#### 9. An electron in a box of width \( L \) has ground-state energy \( 0.376 \) eV at \( L = 1 \) nm. What is it at \( L = 0.5 \) nm?

<div class="upper-alpha" markdown>

1. About \( 0.752 \) eV
2. About \( 1.50 \) eV
3. About \( 0.094 \) eV
4. About \( 3.38 \) eV

</div>

??? question "Show Answer"
    The correct answer is **B**. Energies scale as \( 1/L^2 \), so halving the width multiplies them by four, giving \( 4 \times 0.376 \approx 1.50 \) eV. Option A assumes a \( 1/L \) dependence and only doubles the energy. Option C divides by four, as if a narrower box lowered the energy. Option D is nine times the original value, the third level of the wider box.

    **Concept Tested:** Boundary Value Problem

    **See:** [Boundary Value Problem](index.md#boundary-value-problem)

---

#### 10. A packet's position width \( \sigma \) is halved, while its carrier wave number \( k_0 \) is unchanged. How does the momentum-space density of this Gaussian change?

<div class="upper-alpha" markdown>

1. It becomes half as wide and stays centered at \( k_0 \)
2. It becomes twice as wide and moves its center to \( 2k_0 \)
3. It keeps the same width and moves its center to \( 2k_0 \)
4. It becomes twice as wide and stays centered at \( k_0 \)

</div>

??? question "Show Answer"
    The correct answer is **D**. For a Gaussian packet \( \sigma_k = 1/(2\sigma) \), so halving \( \sigma \) doubles \( \sigma_k \), while the center is set only by the phase factor \( e^{ik_0x} \). Option A assumes the two widths change together, contrary to the reciprocal property of Fourier pairs. Options B and C move the peak, which would require changing the carrier wave number.

    **Concept Tested:** Fourier Transform

    **See:** [Gaussian Integrals](index.md#gaussian-integrals)

---
