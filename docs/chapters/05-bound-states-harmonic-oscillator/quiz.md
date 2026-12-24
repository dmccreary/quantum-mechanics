# Quiz: Bound States and the Harmonic Oscillator

Test your understanding of bound states, square wells and the harmonic oscillator with these review questions.

---

#### 1. Which property characterizes a bound state?

<div class="upper-alpha" markdown>

1. Its energy lies below the potential in both distant directions
2. Its energy lies above the potential in at least one distant direction
3. Its wavefunction keeps oscillating with the same size far away
4. Its energy can take any value within a continuous positive range

</div>

??? question "Show Answer"
    The correct answer is **A**. A bound state has \( E \) below \( V \) far away on both sides, so the wavefunction decays, is normalizable and exists only at discrete energies. Option B defines a scattering state. Option C describes the behavior of a scattering state in the region where its energy exceeds the potential. Option D is the continuum, which belongs to scattering states.

    **Concept Tested:** Bound and Scattering States

    **See:** [Bound and Scattering States](index.md#bound-and-scattering-states)

---

#### 2. What is the energy spectrum of the one-dimensional harmonic oscillator, with \( n = 0, 1, 2, \ldots \)?

<div class="upper-alpha" markdown>

1. \( E_n = \hbar\omega\,n^2 \)
2. \( E_n = \hbar\omega\,n \)
3. \( E_n = \hbar\omega\,(n + 1/2) \)
4. \( E_n = \hbar\omega\,(n^2 + 1/2) \)

</div>

??? question "Show Answer"
    The correct answer is **C**. The oscillator levels are equally spaced by \( \hbar\omega \) and start half a step above the bottom of the well. Option A has the quadratic dependence of the box and the ring, not the oscillator. Option B omits the zero-point energy, as in Planck's original assumption. Option D mixes the zero-point term with a quadratic spacing that no model here has.

    **Concept Tested:** Quantum Harmonic Oscillator

    **See:** [Oscillator Energy Spectrum](index.md#oscillator-energy-spectrum)

---

#### 3. What is the result of the ladder operator \( \hat a \) acting on the oscillator state \( |n\rangle \)?

<div class="upper-alpha" markdown>

1. \( \sqrt{n+1}\,|n+1\rangle \)
2. \( n\,|n\rangle \)
3. \( \sqrt{n+1}\,|n-1\rangle \)
4. \( \sqrt{n}\,|n-1\rangle \)

</div>

??? question "Show Answer"
    The correct answer is **D**. The lowering operator takes \( |n\rangle \) down one level with coefficient \( \sqrt{n} \), so it gives zero on the ground state. Option A is the action of the raising operator \( \hat a^\dagger \). Option B is the action of the number operator \( \hat a^\dagger\hat a \). Option C has the correct final level but borrows the coefficient of the raising operator.

    **Concept Tested:** Ladder Operators

    **See:** [Ladder Operators](index.md#ladder-operators)

---

#### 4. Why is the lowest energy of a particle in a box greater than zero?

<div class="upper-alpha" markdown>

1. Collisions with the walls keep feeding energy into the particle
2. Confinement limits the position spread, forcing a momentum spread
3. The walls have infinite potential, which raises the floor inside
4. Thermal motion of the particle remains even at a temperature of zero

</div>

??? question "Show Answer"
    The correct answer is **B**. A finite position spread requires \( \sigma_p \ge \hbar/2\sigma_x \), so the mean of \( p^2 \) cannot vanish. Option A imagines a classical ball being driven, although a stationary state exchanges no energy. Option C is wrong because \( V = 0 \) inside the box. Option D confuses zero-point motion with thermal motion, which does disappear at absolute zero.

    **Concept Tested:** Infinite Square Well

    **See:** [Zero-Point Energy](index.md#zero-point-energy)

---

#### 5. Why are the ring levels with \( n \neq 0 \) twofold degenerate?

<div class="upper-alpha" markdown>

1. Each level can hold two electrons, one in each of the opposite spin states
2. The wavefunction must vanish at two points on opposite sides
3. Circulation in either sense around the ring gives the same energy
4. The angular momentum of each of these states is exactly zero

</div>

??? question "Show Answer"
    The correct answer is **C**. The states \( e^{in\varphi} \) and \( e^{-in\varphi} \) are independent, carry opposite angular momentum and share the energy \( n^2\hbar^2/2mR^2 \), reflecting the equivalence of the two directions. Option A concerns filling levels with electrons, not the number of spatial eigenstates. Option B invents a boundary condition, since a ring has only periodicity. Option D is false because \( L_z = n\hbar \).

    **Concept Tested:** Particle on a Ring

    **See:** [Degeneracy](index.md#degeneracy)

---

#### 6. Why does each level of a finite square well lie below the matching level of an infinite well of the same width?

<div class="upper-alpha" markdown>

1. The wavefunction is squeezed inward, shortening its wavelength
2. The walls absorb part of the energy each time the particle hits
3. The finite well holds more states, so each one is pushed downward
4. The wavefunction leaks into the walls, lengthening its wavelength

</div>

??? question "Show Answer"
    The correct answer is **D**. Exponential tails extend beyond the walls, so the wave inside has a longer effective wavelength, less curvature and less kinetic energy. Both energies are measured from the well bottom. Option A reverses the effect and would raise the energies. Option B treats a stationary state as losing energy. Option C is wrong because a finite well holds fewer states, not more.

    **Concept Tested:** Finite Square Well

    **See:** [Finite Square Well](index.md#finite-square-well)

---

#### 7. An electron in a box of width \( 0.50 \) nm has \( E_1 = 1.50 \) eV. What photon energy is emitted in the \( n = 2 \) to \( n = 1 \) transition?

<div class="upper-alpha" markdown>

1. About \( 4.50 \) eV
2. About \( 1.50 \) eV
3. About \( 6.00 \) eV
4. About \( 3.00 \) eV

</div>

??? question "Show Answer"
    The correct answer is **A**. Box energies scale as \( n^2 \), so \( E_2 = 4E_1 \) and the photon carries \( E_2 - E_1 = 3E_1 = 4.50 \) eV, in the ultraviolet. Option B assumes the levels are spaced by \( E_1 \). Option C is the energy of the upper level rather than the difference between levels. Option D assumes \( E_n \) is proportional to \( n \), giving \( E_2 = 2E_1 \) and overstating the difference.

    **Concept Tested:** Infinite Square Well

    **See:** [Infinite Square Well](index.md#infinite-square-well)

---

#### 8. What is \( \langle x^2 \rangle \) in the oscillator state \( |2\rangle \), with \( x_0 = \sqrt{\hbar/m\omega} \)?

<div class="upper-alpha" markdown>

1. \( 2\,x_0^2 \)
2. \( 5x_0^2/2 \)
3. \( x_0^2/2 \)
4. \( 5x_0^2 \)

</div>

??? question "Show Answer"
    The correct answer is **B**. With \( \hat x = x_0(\hat a + \hat a^\dagger)/\sqrt{2} \), only the mixed terms survive, giving \( \langle x^2\rangle = x_0^2(n + 1/2) = 5x_0^2/2 \) for \( n = 2 \). Option A drops the half from the commutator. Option C is the ground-state value. Option D forgets the factor \( 1/2 \) that comes from squaring the \( 1/\sqrt{2} \) in the definition of \( \hat x \).

    **Concept Tested:** Ladder Operators

    **See:** [Ladder Operators](index.md#ladder-operators)

---

#### 9. A particle of mass \( m \) is bound by \( V(x) = -\alpha\,\delta(x) \). If \( \alpha \) is doubled, what happens to the bound-state energy?

<div class="upper-alpha" markdown>

1. Its magnitude doubles, and a second bound state appears
2. Its magnitude doubles, and there is still one bound state
3. Its magnitude is halved, and there is still one bound state
4. Its magnitude quadruples, and there is still one bound state

</div>

??? question "Show Answer"
    The correct answer is **D**. The delta potential has exactly one bound state, with \( E = -m\alpha^2/2\hbar^2 \), so doubling \( \alpha \) makes the binding four times as strong. Options A and B assume the energy is linear in \( \alpha \), and option A also adds a state the slope condition cannot support. Option C inverts the dependence, although a stronger attraction binds more tightly.

    **Concept Tested:** Delta-Function Potential

    **See:** [Delta-Function Potential](index.md#delta-function-potential)

---

#### 10. A numerical search in a one-dimensional well returns bound states with \( 0 \), \( 1 \) and \( 3 \) nodes. What should be concluded?

<div class="upper-alpha" markdown>

1. The third level is degenerate and therefore carries an extra node
2. The well has no even states above the ground state of the system
3. The state with two nodes was skipped between the last two levels
4. The well must be asymmetric, so the node counting does not apply

</div>

??? question "Show Answer"
    The correct answer is **C**. The node theorem says the \( n \)th bound state has exactly \( n - 1 \) nodes, so a level with two nodes must lie between those with one and three. Option A is impossible because bound states on a line are never degenerate. Option B would make parity fail to alternate. Option D is wrong because the theorem holds for any one-dimensional potential, symmetric or not.

    **Concept Tested:** Node Theorem

    **See:** [Node Theorem](index.md#node-theorem)

---
