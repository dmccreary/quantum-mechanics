# Quiz: The Wavefunction and the Schrödinger Equation

Test your understanding of the wavefunction, the Born rule and the Schrödinger equation with these review questions.

---

#### 1. According to the Born rule, what is \( |\Psi(x,t)|^2 \) for a particle moving in one dimension?

<div class="upper-alpha" markdown>

1. A probability that the particle is exactly at the point \( x \)
2. A probability density for finding the particle near \( x \)
3. A density of the particle's material spread along the line
4. A probability amplitude for finding the particle near \( x \)

</div>

??? question "Show Answer"
    The correct answer is **B**. The Born rule makes \( |\Psi|^2\,dx \) the probability of a result between \( x \) and \( x + dx \), so \( |\Psi|^2 \) is a density. Option A is wrong because the probability at one exact point is zero. Option C treats the wavefunction as a smeared material object, which no experiment supports. Option D describes \( \Psi \) itself, before the squared modulus is taken.

    **Concept Tested:** Born Rule

    **See:** [Born Rule](index.md#born-rule)

---

#### 2. Which operator represents momentum in the position representation?

<div class="upper-alpha" markdown>

1. \( -\hbar^2\,d^2/dx^2 \)
2. \( -\hbar\,d/dx \)
3. \( -i\hbar\,d/dx \)
4. \( i\hbar\,d/dt \)

</div>

??? question "Show Answer"
    The correct answer is **C**. The momentum operator is \( -i\hbar\,d/dx \), which returns \( \hbar k \) when applied to the plane wave \( e^{ikx} \). Option A is the square of momentum. Option B omits the factor \( i \), so it would not be Hermitian and would give imaginary averages. Option D is the time derivative appearing in the Schrödinger equation, which is associated with energy.

    **Concept Tested:** Momentum Operator

    **See:** [Momentum Operator](index.md#momentum-operator)

---

#### 3. Why can two states with the same position probabilities in one basis still be physically different?

<div class="upper-alpha" markdown>

1. Their amplitudes may differ in relative phase, visible in another basis
2. Their amplitudes may differ in global phase, visible in some other basis
3. Their moduli may change once a second observer repeats the readings
4. Their difference is only our ignorance of which basis state is occupied

</div>

??? question "Show Answer"
    The correct answer is **A**. Probabilities depend only on moduli in the chosen basis, but a different basis adds the amplitudes before squaring, so their relative phase matters. Option B is wrong because a global phase never changes any probability. Option C attributes the difference to the observer. Option D describes a statistical mixture, which has no interference term.

    **Concept Tested:** Probability Amplitude

    **See:** [Probability Amplitude](index.md#probability-amplitude)

---

#### 4. Why does a normalized wavefunction stay normalized as it evolves in a real potential?

<div class="upper-alpha" markdown>

1. The Born rule rescales the wavefunction again after each instant of time
2. The density at each point stays constant for every solution of the equation
3. The potential holds the particle inside one fixed region for all later times
4. The density obeys a continuity equation and the current vanishes far away

</div>

??? question "Show Answer"
    The correct answer is **D**. The Schrödinger equation with real \( V \) gives \( \partial_t\rho + \partial_x j = 0 \). Integrating over the line leaves only the current at infinity, which vanishes for normalizable states. Option A invents a rescaling that the theory never performs. Option B holds only for stationary states. Option C is false because a free packet spreads indefinitely yet remains normalized.

    **Concept Tested:** Conservation of Probability

    **See:** [Conservation of Probability](index.md#conservation-of-probability)

---

#### 5. Why is the probability density of a stationary state constant in time, even though \( \Psi \) changes?

<div class="upper-alpha" markdown>

1. Its whole time dependence is a phase factor of unit modulus
2. Its energy is zero, so the phase of the state cannot rotate
3. Its real part and imaginary part are each separately constant in time
4. Its current always carries probability in from both edges

</div>

??? question "Show Answer"
    The correct answer is **A**. A stationary state is \( \psi_E(x)\,e^{-iEt/\hbar} \), and the exponential has modulus one, so it cancels in \( |\Psi|^2 \). Option B is wrong because a stationary state can have any allowed energy, and the phase rotates at \( E/\hbar \). Option C is false since the rotation mixes the real and imaginary parts. Option D contradicts conservation of probability.

    **Concept Tested:** Time-Independent Equation

    **See:** [Stationary State](index.md#stationary-state)

---

#### 6. A box wavefunction is \( \psi = A\,x(L-x) \) for \( 0 \le x \le L \). Given \( \int_0^L x^2(L-x)^2\,dx = L^5/30 \), what is \( A \)?

<div class="upper-alpha" markdown>

1. \( 30/L^5 \)
2. \( \sqrt{30/L^5} \)
3. \( \sqrt{L^5/30} \)
4. \( \sqrt{2/L} \)

</div>

??? question "Show Answer"
    The correct answer is **B**. Normalization requires \( |A|^2 L^5/30 = 1 \), so \( A = \sqrt{30/L^5} \). Its units make \( \psi \) a length to the power \( -1/2 \), as required. Option A is \( |A|^2 \), with the square root omitted. Option C inverts the ratio. Option D is the normalization constant of the box sine functions, not of this parabola.

    **Concept Tested:** Wavefunction Normalization

    **See:** [Wavefunction Normalization](index.md#wavefunction-normalization)

---

#### 7. A particle is in \( c_1\psi_1 + c_2\psi_2 \), with orthonormal energy eigenfunctions, \( c_1 = 3/5 \) and \( c_2 = 4i/5 \). If \( E_2 = 4E_1 \), what is \( \langle H \rangle \)?

<div class="upper-alpha" markdown>

1. \( 2.50\,E_1 \)
2. \( 3.80\,E_1 \)
3. \( 2.08\,E_1 \)
4. \( 2.92\,E_1 \)

</div>

??? question "Show Answer"
    The correct answer is **D**. The mean is \( |c_1|^2 E_1 + |c_2|^2 E_2 = 0.36 E_1 + 0.64(4E_1) = 2.92 E_1 \). Option A averages the two levels with equal weights. Option B weights with \( |c_1| \) and \( |c_2| \) instead of their squares, giving \( 0.6 + 3.2 \). Option C swaps the two probabilities, attaching 0.64 to the lower level and 0.36 to the upper one.

    **Concept Tested:** Energy Eigenfunction

    **See:** [Expectation Value](index.md#expectation-value)

---

#### 8. An electron in a box has ground-state energy \( 0.376 \) eV. What photon energy is emitted in the transition from \( n = 3 \) to \( n = 2 \)?

<div class="upper-alpha" markdown>

1. About \( 1.88 \) eV
2. About \( 0.376 \) eV
3. About \( 3.38 \) eV
4. About \( 1.13 \) eV

</div>

??? question "Show Answer"
    The correct answer is **A**. Box energies are \( E_n = n^2 E_1 \), so the difference is \( (9 - 4)E_1 = 5 \times 0.376 = 1.88 \) eV. Option B assumes equally spaced levels with a spacing of \( E_1 \). Option C is the energy of the \( n = 3 \) level itself, not a difference. Option D is the energy of the \( n = 2 \) to \( n = 1 \) transition.

    **Concept Tested:** Energy Quantization

    **See:** [Energy Quantization](index.md#energy-quantization)

---

#### 9. The wavefunction \( f(x)e^{ik_0x} \), with \( f \) real and normalized, is replaced by \( f(x)e^{-ik_0x} \). What changes?

<div class="upper-alpha" markdown>

1. The position density changes, but the mean momentum stays the same
2. Both the position density and the sign of the mean momentum change
3. The mean momentum reverses, but the position density is unchanged
4. Neither changes, since the two differ only by an overall phase factor

</div>

??? question "Show Answer"
    The correct answer is **C**. The density is \( f^2 \) in both cases, because the phase factor has unit modulus. The mean momentum follows the phase gradient and goes from \( \hbar k_0 \) to \( -\hbar k_0 \). Options A and B wrongly let a pure phase alter the density. Option D is wrong because a phase that varies with \( x \) is not a global phase.

    **Concept Tested:** Wavefunction

    **See:** [Momentum Operator](index.md#momentum-operator)

---

#### 10. A nonlinear term \( g|\Psi|^2\Psi \) is added to the Schrödinger equation. What happens to the method of evolving each eigenfunction and adding the results?

<div class="upper-alpha" markdown>

1. It works only if the added coefficient \( g \) is a purely real number
2. It fails, because a sum of solutions is generally no longer a solution
3. It works unchanged, since every derivative still distributes over sums
4. It fails only for those states whose total probability is not equal to one

</div>

??? question "Show Answer"
    The correct answer is **B**. Superposition rests on linearity. The term \( g|\Psi|^2\Psi \) does not distribute over sums, as doubling \( \Psi \) multiplies it by eight, so evolved pieces cannot simply be added. Option A is wrong because a real \( g \) leaves the term nonlinear. Option C overlooks that only the derivative and potential terms are linear. Option D ties the failure to normalization, which is unrelated.

    **Concept Tested:** Schrodinger Equation

    **See:** [Linearity of Quantum Mechanics](index.md#linearity-of-quantum-mechanics)

---
