# Quiz: Perturbation, Variational, and WKB Methods

Test your understanding of perturbation theory, the variational and WKB methods, and atomic level splittings with these review questions.

---

#### 1. What is the first order energy correction for a nondegenerate level under a perturbation \( \hat H' \)?

<div class="upper-alpha" markdown>

1. The expectation value of \( \hat H' \) in the unperturbed state
2. The expectation value of \( \hat H' \) in the first order corrected state
3. The largest eigenvalue of \( \hat H' \) over all the unperturbed states
4. The sum of squared couplings of \( \hat H' \) divided by the level gaps

</div>

??? question "Show Answer"
    The correct answer is **A**. Projecting the first order equation onto the unperturbed state gives \( E_n^{(1)} = \langle n^{(0)}|\hat H'|n^{(0)}\rangle \). Option B uses a corrected state, which only enters at higher order. Option C has no connection to a particular level. Option D is the form of the second order correction, not the first.

    **Concept Tested:** Nondegenerate Perturbation

    **See:** [Nondegenerate Perturbation](index.md#nondegenerate-perturbation)

---

#### 2. Why can the second order correction to a nondegenerate ground state never raise its energy?

<div class="upper-alpha" markdown>

1. Every small perturbation lowers the potential energy somewhere in all of space
2. The matrix elements of a Hermitian perturbation are all negative
3. Each term has a positive numerator and a negative energy denominator
4. The first order correction has already absorbed every positive shift

</div>

??? question "Show Answer"
    The correct answer is **C**. Each term is a squared modulus divided by \( E_0^{(0)} - E_m^{(0)} < 0 \), so the sum is zero or negative; coupled levels repel. Option A is false for perturbations such as \( \lambda x^4 \). Option B is wrong because matrix elements may have any sign or phase. Option D is wrong since the orders are independent.

    **Concept Tested:** Second-Order Energy Correction

    **See:** [Second-Order Energy Correction](index.md#second-order-energy-correction)

---

#### 3. Why must a degenerate level be treated by diagonalizing \( \hat H' \) within the degenerate subspace?

<div class="upper-alpha" markdown>

1. The perturbation is no longer small whenever two levels coincide
2. The unperturbed Hamiltonian no longer has any complete set of eigenstates at such a level
3. The first order shifts always cancel among states of equal energy
4. Vanishing denominators demand unperturbed states that \( \hat H' \) does not mix

</div>

??? question "Show Answer"
    The correct answer is **D**. Any combination of degenerate states is an eigenstate of \( \hat H_0 \), and only those that diagonalize \( W \) connect smoothly to the perturbed states without dividing by zero. Option A confuses degeneracy with the strength of the coupling. Option B is false, as there are several eigenstates. Option C is false in general.

    **Concept Tested:** Degenerate Perturbation Theory

    **See:** [Degenerate Perturbation Theory](index.md#degenerate-perturbation-theory)

---

#### 4. Two levels separated by \( 100 \) meV are coupled by a matrix element of \( 2 \) meV. What is the second order shift of the lower level?

<div class="upper-alpha" markdown>

1. \( -2.0 \) meV
2. \( -0.04 \) meV
3. \( +0.04 \) meV
4. \( -0.02 \) meV

</div>

??? question "Show Answer"
    The correct answer is **B**. The shift is \( |V|^2/(E_0 - E_1) = 4/(-100) = -0.04 \) meV. Option A is the size of the coupling, which would be the shift only for degenerate levels. Option C has the wrong sign, since the lower level is pushed down. Option D divides by the coupling ratio and inserts an extra factor of one half.

    **Concept Tested:** Second-Order Energy Correction

    **See:** [Second-Order Energy Correction](index.md#second-order-energy-correction)

---

#### 5. What is the Landé g-factor of the hydrogen \( 2p_{3/2} \) level?

<div class="upper-alpha" markdown>

1. \( 2/3 \)
2. \( 2 \)
3. \( 4/3 \)
4. \( 1 \)

</div>

??? question "Show Answer"
    The correct answer is **C**. With \( j = 3/2 \), \( s = 1/2 \), \( \ell = 1 \), the formula gives \( g_J = 1 + (15/4 + 3/4 - 2)/(15/2) = 4/3 \). Option A is the value for \( 2p_{1/2} \). Option B is the value for \( 2s_{1/2} \), where only spin contributes. Option D is the purely orbital value, which ignores spin altogether.

    **Concept Tested:** Zeeman Effect

    **See:** [Zeeman Effect](index.md#zeeman-effect)

---

#### 6. In a tunneling microscope with \( \kappa = 10.9 \) nm\(^{-1}\), by what factor does the current rise when the tip moves \( 0.2 \) nm closer?

<div class="upper-alpha" markdown>

1. About \( 80 \)
2. About \( 9 \)
3. About \( 18 \)
4. About \( 2 \)

</div>

??? question "Show Answer"
    The correct answer is **A**. Transmission varies as \( e^{-2\kappa d} \), so the factor is \( e^{2 \times 10.9 \times 0.2} = e^{4.36} \approx 80 \). Option B is the factor for a move of \( 0.1 \) nm. Option C doubles that factor, treating the dependence as linear in distance. Option D is essentially \( \kappa \times 0.2 \), leaving out the exponential.

    **Concept Tested:** WKB Tunneling Rate

    **See:** [WKB Tunneling Rate](index.md#wkb-tunneling-rate)

---

#### 7. Why is the hydrogen Stark shift linear in the field for \( n = 2 \) but quadratic for the ground state?

<div class="upper-alpha" markdown>

1. The \( n = 2 \) orbit is larger, so the same field does proportionally more work
2. The ground state has no angular momentum, so no electric field can couple to it
3. The \( n = 2 \) states have a fine structure that the ground state does not possess
4. Degenerate \( n = 2 \) states of opposite parity mix to give a dipole moment

</div>

??? question "Show Answer"
    The correct answer is **D**. The ground state has definite parity, so \( \langle z\rangle = 0 \) and the shift starts at second order; \( 2s \) and \( 2p \) share an energy and \( z \) couples them. Option A explains a larger shift, not its linear form. Option B is wrong, since the ground state does polarize. Option C does not produce a linear shift.

    **Concept Tested:** Stark Effect

    **See:** [Stark Effect](index.md#stark-effect)

---

#### 8. Two normalized trial states give energies of \( -11 \) eV and \( -12 \) eV for the same Hamiltonian. What follows?

<div class="upper-alpha" markdown>

1. The ground energy lies between \( -12 \) eV and \( -11 \) eV
2. The ground energy is at or below \( -12 \) eV
3. The ground energy is near the average, \( -11.5 \) eV
4. The second trial state is closer to the ground state at every point

</div>

??? question "Show Answer"
    The correct answer is **B**. Every trial energy is an upper bound on \( E_0 \), so the lower one is the tighter bound. Option A treats \( -12 \) eV as a lower bound, which the principle never supplies. Option C averages bounds as if they were measurements. Option D claims too much, since a lower energy does not guarantee a better wavefunction everywhere.

    **Concept Tested:** Variational Principle

    **See:** [Variational Principle](index.md#variational-principle)

---

#### 9. Why does the WKB wavefunction fail at a classical turning point?

<div class="upper-alpha" markdown>

1. The potential becomes infinite there, so the momentum is undefined
2. The particle cannot be found there, so no wavefunction is needed
3. The exact wavefunction is discontinuous wherever \( E \) equals \( V \)
4. The local wavelength diverges, so the potential does not vary slowly

</div>

??? question "Show Answer"
    The correct answer is **D**. At a turning point \( p = 0 \), so \( \lambda = h/p \) is unbounded and the condition of slow variation breaks down, while the amplitude \( 1/\sqrt p \) blows up; Airy functions join the two sides. Option A describes a hard wall. Option B is false. Option C is wrong, since the true wavefunction stays smooth there.

    **Concept Tested:** WKB Approximation

    **See:** [WKB Approximation](index.md#wkb-approximation)

---

#### 10. A student uses perturbation theory for two levels split by \( \varepsilon = 2 \) meV with coupling \( V = 1.8 \) meV. How should the plan be judged?

<div class="upper-alpha" markdown>

1. Sound, because the coupling of \( 1.8 \) meV is still smaller than the level splitting of \( 2 \) meV
2. Sound, because adding higher orders will always converge to the exact value
3. Unsound, because \( 2V/\varepsilon > 1 \), so the two-level matrix should be diagonalized
4. Unsound, because perturbation theory applies only to degenerate levels

</div>

??? question "Show Answer"
    The correct answer is **C**. The series for this problem converges only when \( |2V/\varepsilon| < 1 \), and here the ratio is \( 1.8 \); exact diagonalization of the \( 2 \times 2 \) block is easy. Option A applies too loose a test. Option B is false, since these series can diverge. Option D is wrong because nondegenerate theory works well for weak coupling.

    **Concept Tested:** Perturbation Expansion

    **See:** [Perturbation Expansion](index.md#perturbation-expansion)

---
