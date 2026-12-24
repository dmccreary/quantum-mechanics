# Quiz: Wave Packets, Scattering, and Tunneling

Test your understanding of wave packets, scattering, tunneling and periodic potentials with these review questions.

---

#### 1. What is a wave packet?

<div class="upper-alpha" markdown>

1. A single plane wave of definite momentum confined to a finite box
2. A stationary state of definite energy that decays on both sides
3. A sum of degenerate bound states that all share one single energy value
4. A normalizable superposition of plane waves with a range of \( k \)

</div>

??? question "Show Answer"
    The correct answer is **D**. A wave packet adds plane waves over a range of wave numbers so that they reinforce in one region and cancel elsewhere, giving a normalizable localized state. Option A keeps a single momentum, and box normalization does not localize it within the box. Option B describes a bound state. Option C cannot travel, because all its terms share one time factor.

    **Concept Tested:** Wave Packet

    **See:** [Wave Packet](index.md#wave-packet)

---

#### 2. For a potential step with \( E > V_0 \), how is the transmission coefficient \( T \) related to the amplitude \( t \)?

<div class="upper-alpha" markdown>

1. \( T = (k_2/k_1)\,|t|^2 \)
2. \( T = |t|^2 \)
3. \( T = (k_1/k_2)\,|t|^2 \)
4. \( T = 1 + |r|^2 \)

</div>

??? question "Show Answer"
    The correct answer is **A**. Transmission is a ratio of probability currents, and current is proportional to speed times density, which introduces \( k_2/k_1 \). Option B compares densities only and can exceed one. Option C inverts the speed ratio. Option D has the wrong sign, since conservation of probability requires \( R + T = 1 \), so \( T = 1 - |r|^2 \).

    **Concept Tested:** Reflection and Transmission

    **See:** [Reflection and Transmission](index.md#reflection-and-transmission)

---

#### 3. Why does a free Gaussian wave packet spread as time passes?

<div class="upper-alpha" markdown>

1. Its particle is gradually splitting into many smaller fragments
2. Its components have different wave numbers and so different speeds
3. Its total probability grows as the packet moves farther from the start
4. Its momentum spread increases steadily while it travels freely

</div>

??? question "Show Answer"
    The correct answer is **B**. The group velocity \( \hbar k/m \) depends on \( k \), so the parts of the packet with larger wave number run ahead. Option A is wrong because each detection still finds a whole particle. Option C violates conservation of probability. Option D is false, since with no forces the momentum distribution stays fixed while the position spread grows.

    **Concept Tested:** Wave Packet

    **See:** [Wave Packet Spreading](index.md#wave-packet-spreading)

---

#### 4. A particle tunnels through a barrier of height \( V_0 > E \). What is true of the transmitted particle?

<div class="upper-alpha" markdown>

1. Its energy is lowered by the amount spent in crossing the barrier
2. Its energy is briefly raised above the barrier top and then returned
3. Its energy is unchanged, although the wave amplitude is reduced
4. Its wavelength is longer, because it has lost kinetic energy inside

</div>

??? question "Show Answer"
    The correct answer is **C**. The stationary state has a single energy \( E \) everywhere, so the emerging wave has the same wave number with a smaller amplitude. Option A imagines a dissipative process inside the barrier. Option B repeats the common picture of borrowed energy, which the chapter rejects. Option D is wrong because the potential is the same on both sides, so the wavelength is unchanged.

    **Concept Tested:** Quantum Tunneling

    **See:** [Quantum Tunneling](index.md#quantum-tunneling)

---

#### 5. Why can an electron with \( E > 0 \) pass over a square well with \( T = 1 \) at certain energies?

<div class="upper-alpha" markdown>

1. Waves reflected from the two edges cancel when \( k'w = n\pi \)
2. Neither edge reflects at all once the energy exceeds the depth
3. The electron is trapped and then released in the forward direction
4. An attractive well can never turn a particle back at any energy

</div>

??? question "Show Answer"
    The correct answer is **A**. When a whole number of half wavelengths fits across the well, the reflections from the two faces interfere destructively, as in an antireflection coating. Option B is wrong because each edge still reflects partially. Option C describes no conservation law or mechanism that forces forward release. Option D is the classical statement, which fails here since \( T \) is often below one.

    **Concept Tested:** Transmission Resonance

    **See:** [Transmission Resonance](index.md#transmission-resonance)

---

#### 6. An electron wave with \( k_1 \) meets a step where the wave number becomes \( k_2 = k_1/2 \). What fraction of the incident probability is reflected?

<div class="upper-alpha" markdown>

1. \( 1/3 \)
2. \( 1/2 \)
3. \( 1/9 \)
4. \( 0 \)

</div>

??? question "Show Answer"
    The correct answer is **C**. The reflection amplitude is \( r = (k_1 - k_2)/(k_1 + k_2) = 1/3 \), and the coefficient is \( R = |r|^2 = 1/9 \), leaving \( T = 8/9 \). Option A is the amplitude, not the probability. Option B assumes reflection equals the fractional change in wave number. Option D is the classical answer for a particle with energy above the step.

    **Concept Tested:** Potential Step

    **See:** [Reflection and Transmission](index.md#reflection-and-transmission)

---

#### 7. A transmission resonance has a full width at half maximum of \( 20 \) meV. A width of \( 10 \) meV corresponds to \( 66 \) fs. What is this resonance lifetime?

<div class="upper-alpha" markdown>

1. About \( 132 \) fs
2. About \( 66 \) fs
3. About \( 264 \) fs
4. About \( 33 \) fs

</div>

??? question "Show Answer"
    The correct answer is **D**. The lifetime is \( \tau = \hbar/\Gamma \), inversely proportional to the width, so doubling \( \Gamma \) from 10 meV to 20 meV halves the lifetime to about 33 fs. Option A assumes that a broader peak means a longer-lived state. Option B ignores the change in width altogether. Option C assumes an inverse-square relation in the wrong direction.

    **Concept Tested:** Resonance Lifetime

    **See:** [Resonance Lifetime](index.md#resonance-lifetime)

---

#### 8. For a thick barrier, \( T \) is approximately proportional to \( e^{-2\kappa a} \) with \( \kappa = 8.87 \) nm\(^{-1}\). By what factor does \( T \) fall when \( a \) grows by \( 0.20 \) nm?

<div class="upper-alpha" markdown>

1. About \( 6 \)
2. About \( 35 \)
3. About \( 1.8 \)
4. About \( 1200 \)

</div>

??? question "Show Answer"
    The correct answer is **B**. The extra width multiplies \( T \) by \( e^{-2(8.87)(0.20)} = e^{-3.55} \), a reduction by a factor of about 35. Option A omits the factor of two in the exponent, giving \( e^{1.77} \). Option C is the value of \( \kappa \) times the added width, not its exponential. Option D doubles the exponent once too often, using \( e^{7.1} \).

    **Concept Tested:** Quantum Tunneling

    **See:** [Quantum Tunneling](index.md#quantum-tunneling)

---

#### 9. In the Kronig-Penney condition, \( \cos qd \) equals a function \( f(kd) \). At one energy \( f = 3.0 \). What follows?

<div class="upper-alpha" markdown>

1. The energy lies in an allowed band, with a larger Bloch wave number
2. The energy lies in an allowed band, with three separate states in each cell
3. The energy is a bound state trapped inside one cell of the lattice
4. The energy lies in a band gap, since no real \( q \) can satisfy it

</div>

??? question "Show Answer"
    The correct answer is **D**. For real \( q \), \( \cos qd \) must lie between \( -1 \) and \( 1 \). A right side of 3.0 cannot be matched, so no Bloch state exists at that energy. Option A assumes \( q \) can grow without limit while its cosine grows too. Option B reads the value as a state count. Option C invents a localized solution in a perfectly periodic lattice.

    **Concept Tested:** Periodic Potential

    **See:** [Periodic Potential](index.md#periodic-potential)

---

#### 10. A well reflects strongly at \( 1 \) eV but transmits perfectly at \( 3.54 \) eV and again at \( 8.43 \) eV. Which explanation fits this pattern?

<div class="upper-alpha" markdown>

1. The particle's energy changes inside the well at those two values
2. The phase gathered across the well hits whole multiples of \( \pi \)
3. The depth of the well vanishes whenever the energy takes those values
4. The higher energies lie above the well, where nothing can reflect

</div>

??? question "Show Answer"
    The correct answer is **B**. Perfect transmission requires \( k'w = n\pi \), which occurs only at separated energies, here for \( n = 6 \) and \( n = 7 \), so reflection returns between them. Option A contradicts the fixed energy of a stationary scattering state. Option C treats the potential as energy dependent. Option D fails because 1 eV is also above the well yet reflects strongly.

    **Concept Tested:** Scattering from a Square Well

    **See:** [Scattering from a Square Well](index.md#scattering-from-a-square-well)

---
