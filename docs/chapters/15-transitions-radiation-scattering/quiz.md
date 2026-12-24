# Quiz: Transitions, Radiation, and Scattering Theory

Test your understanding of time-dependent perturbation theory, the emission and absorption of light, and scattering with these review questions.

---

#### 1. What does the electric dipole approximation assume about the light wave and the atom?

<div class="upper-alpha" markdown>

1. The field is too weak to move any population, so \( |c_f|^{2} \approx 0 \) for all final states at all times
2. The field is nearly uniform across the atom, so \( e^{i\mathbf{k}\cdot\mathbf{r}} \approx 1 \)
3. The atom is much larger than the wavelength, so phases average to zero
4. The magnetic force on the electron is as large as the electric force

</div>

??? question "Show Answer"
    The correct answer is **B**. Visible and ultraviolet wavelengths are thousands of atomic diameters, so the atom feels a uniform oscillating field and couples through \( \mathbf{d}_{fi} \). Option A confuses it with the weak-field condition of perturbation theory. Option C reverses the size comparison. Option D is false, since magnetic forces are smaller by about \( \alpha \).

    **Concept Tested:** Electric Dipole Approximation

    **See:** [Electric Dipole Approximation](index.md#electric-dipole-approximation)

---

#### 2. Why does a semiclassical treatment, with a classical field and a quantum atom, fail to give spontaneous emission?

<div class="upper-alpha" markdown>

1. A classical electric field cannot exchange any energy at all with a quantum mechanical atom
2. An atom with a single electron is unable to radiate without a neighbor
3. The dipole matrix element vanishes whenever no external field acts
4. With zero applied field, an excited eigenstate stays stationary forever

</div>

??? question "Show Answer"
    The correct answer is **D**. Without a field the classical treatment leaves no perturbation, so nothing couples the eigenstate to others; quantizing the field supplies zero-point fluctuations that do. Option A is false, since the method gives absorption and stimulated emission. Option B is wrong, as hydrogen radiates. Option C confuses a property of the atomic states with the applied field.

    **Concept Tested:** Spontaneous Emission

    **See:** [Spontaneous Emission](index.md#spontaneous-emission)

---

#### 3. On resonance the first order probability grows as \( t^{2} \). Why does coupling to a continuum give a constant rate?

<div class="upper-alpha" markdown>

1. The resonance peak narrows as \( 1/t \), so its area grows only as \( t \)
2. The matrix element itself decreases as \( 1/t \) for as long as the perturbation stays switched on
3. The initial state is strongly depleted, which slows the growth to a line
4. The continuum states interfere and cancel except at the single resonance

</div>

??? question "Show Answer"
    The correct answer is **A**. The peak has height \( t^2/4 \) and width of order \( 1/t \), with area \( \pi t/2 \), so summing over final states gives a total probability linear in time. Option B is false, since \( V_{fi} \) is a fixed quantity. Option C contradicts the rule's condition of little depletion. Option D describes no real cancellation.

    **Concept Tested:** Fermi Golden Rule

    **See:** [Fermi Golden Rule](index.md#fermi-golden-rule)

---

#### 4. Two dipole transitions have equal matrix elements, but one has twice the frequency. How do their spontaneous emission rates compare?

<div class="upper-alpha" markdown>

1. The higher frequency one is \( 2 \) times faster
2. The higher frequency one is \( 4 \) times faster
3. The higher frequency one is \( 8 \) times faster
4. The two rates are equal to one another, as before

</div>

??? question "Show Answer"
    The correct answer is **C**. The rate \( A \) is proportional to \( \omega_0^{3} |\mathbf{d}_{fi}|^2 \), so doubling the frequency gives \( 2^3 = 8 \). Option A assumes a linear dependence. Option B assumes a square law. Option D applies to the coefficient \( B \), which depends on the matrix element alone and is the same for absorption and stimulated emission.

    **Concept Tested:** Spontaneous Emission

    **See:** [Spontaneous Emission](index.md#spontaneous-emission)

---

#### 5. An excited state decays only to the ground state with lifetime \( 16 \) ns. What is the natural linewidth \( \Delta\nu \)?

<div class="upper-alpha" markdown>

1. About \( 63 \) MHz
2. About \( 10 \) MHz
3. About \( 31 \) MHz
4. About \( 5 \) MHz

</div>

??? question "Show Answer"
    The correct answer is **B**. The full width is \( \Delta\omega = 1/\tau \), so \( \Delta\nu = 1/(2\pi\tau) = 1/(2\pi \times 16\,\mathrm{ns}) \approx 10 \) MHz. Option A is \( 1/\tau \) read as a frequency in hertz. Option C divides by \( 2 \) rather than \( 2\pi \). Option D treats the result as a half width and halves it again.

    **Concept Tested:** Natural Linewidth

    **See:** [Natural Linewidth](index.md#natural-linewidth)

---

#### 6. A harmonic drive has \( \omega_1 = 0.2\,\Delta \), where \( \Delta \) is the detuning. What is the largest first order transition probability?

<div class="upper-alpha" markdown>

1. \( 0.20 \)
2. \( 0.01 \)
3. \( 0.04 \)
4. \( 0.16 \)

</div>

??? question "Show Answer"
    The correct answer is **C**. With \( \omega_1 = 2|V_{fi}|/\hbar \), first order theory gives \( (\omega_1^2/\Delta^2)\sin^2(\Delta t/2) \), whose maximum is \( (0.2)^2 = 0.04 \). Option A forgets to square the ratio. Option B inserts an extra factor of one quarter. Option D multiplies the correct value by four, as if \( \omega_1 \) were \( 4|V_{fi}|/\hbar \).

    **Concept Tested:** Transition Probability

    **See:** [Transition Probability](index.md#transition-probability)

---

#### 7. Which hydrogen transition is allowed in the electric dipole approximation?

<div class="upper-alpha" markdown>

1. \( 3d \to 2p \)
2. \( 2s \to 1s \)
3. \( 3d \to 1s \)
4. \( 3p \to 2p \)

</div>

??? question "Show Answer"
    The correct answer is **A**. Dipole transitions need \( \Delta \ell = \pm 1 \) and opposite parity, which \( 3d \to 2p \) satisfies. Option B has \( \Delta \ell = 0 \), so \( 2s \) is long lived and decays mainly by two photons. Option C changes \( \ell \) by two. Option D keeps both \( \ell \) and parity unchanged, so its matrix element vanishes.

    **Concept Tested:** Selection Rules

    **See:** [Selection Rules](index.md#selection-rules)

---

#### 8. A very slow Gaussian pulse barely excites an oscillator. What explains this?

<div class="upper-alpha" markdown>

1. The oscillator's matrix element vanishes for slowly varying fields
2. The first order formula fails, since slow pulses always saturate it
3. The pulse delivers no impulse because its peak field is very small
4. The pulse has almost no Fourier weight at the transition frequency

</div>

??? question "Show Answer"
    The correct answer is **D**. The amplitude is the Fourier transform of the pulse at \( \omega \), which carries the factor \( e^{-\omega^2\tau^2/4} \), negligible for long \( \tau \). Option A is false, since \( \langle 1|x|0\rangle \) does not depend on timing. Option B contradicts the small probability. Option C is wrong because the peak field \( E_0 \) is unchanged.

    **Concept Tested:** Time-Dependent Perturbation

    **See:** [Time-Dependent Perturbation](index.md#time-dependent-perturbation)

---

#### 9. In Born scattering from a Yukawa potential, what is the angular shape when \( \mu \) is much larger than \( k \)?

<div class="upper-alpha" markdown>

1. Sharply peaked forward, following \( 1/\sin^4(\theta/2) \)
2. Sharply peaked backward, since \( q \) is largest at \( 180^\circ \)
3. Nearly isotropic, since \( q^{2} \) is negligible beside \( \mu^{2} \)
4. Zero at all angles, since a strongly screened force cannot deflect the beam at all

</div>

??? question "Show Answer"
    The correct answer is **C**. The amplitude goes as \( 1/(\mu^2 + q^2) \) with \( q \leq 2k \), so for large \( \mu \) it hardly depends on angle. Option A is the Coulomb limit \( \mu \to 0 \). Option B has the trend backward, as the amplitude falls with growing \( q \). Option D overstates a small cross section as none.

    **Concept Tested:** Born Approximation

    **See:** [Born Approximation](index.md#born-approximation)

---

#### 10. First order theory gives a probability of \( 2.25 \) for a resonant drive with \( \omega_1 t = 3 \). What is the right judgment?

<div class="upper-alpha" markdown>

1. Replace it with the Rabi result, since the condition \( |c_f| \ll 1 \) is violated
2. Keep it, reading the excess above one as the number of photons absorbed
3. Keep it after dividing by \( 2.25 \), which restores a normalized probability
4. Reject quantum theory for this drive, since unitary time evolution has evidently broken down

</div>

??? question "Show Answer"
    The correct answer is **A**. First order theory assumes the initial state is barely depleted; here the exact two-level result \( \sin^2(\omega_1 t/2) \) should be used. Option B assigns a meaning that a probability cannot carry. Option C rescales an invalid formula. Option D blames the theory, although the exact evolution remains unitary and only the approximation fails.

    **Concept Tested:** Transition Probability

    **See:** [Transition Probability](index.md#transition-probability)

---
