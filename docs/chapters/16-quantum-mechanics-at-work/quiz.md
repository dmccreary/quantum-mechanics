# Quiz: Quantum Mechanics at Work

Test your understanding of energy bands, semiconductor devices, lasers, tunneling instruments and magnetic resonance with these review questions.

---

#### 1. What distinguishes a metal from an insulator in band theory?

<div class="upper-alpha" markdown>

1. A metal has a filled valence band separated by a large gap from an empty one
2. A metal has more electrons in each atom than any insulating solid contains
3. A metal has a partly filled band with empty states just above filled ones
4. A metal has no band gap anywhere in its spectrum of allowed energy states

</div>

??? question "Show Answer"
    The correct answer is **C**. In a metal the filling stops inside a band, so any field can shift electrons into nearby empty states. Option A describes an insulator. Option B is wrong, since what matters is where the filling stops, not the raw electron count. Option D is too strong, because a metal may have gaps at other energies.

    **Concept Tested:** Metals Insulators Semiconductors

    **See:** [Metals, Insulators and Semiconductors](index.md#metals-insulators-and-semiconductors)

---

#### 2. Why does warming a pure semiconductor raise its conductivity while warming a metal lowers it?

<div class="upper-alpha" markdown>

1. Far more carriers cross the semiconductor gap, while a metal mainly scatters more
2. The semiconductor gap closes completely near room temperature, unlike a metal
3. Lattice vibrations scatter electrons in metals but never in semiconductors
4. Heating a metal empties its partly filled band into the conduction band above

</div>

??? question "Show Answer"
    The correct answer is **A**. The carrier factor \( e^{-E_g/2kT} \) rises steeply with temperature, while a metal already has its carriers and only gains scattering. Option B is false, since silicon keeps a gap far above \( kT \). Option C is wrong because vibrations scatter carriers in both. Option D invents a loss of carriers that does not occur.

    **Concept Tested:** Metals Insulators Semiconductors

    **See:** [Metals, Insulators and Semiconductors](index.md#metals-insulators-and-semiconductors)

---

#### 3. Why can a strong pump on a two-level system not produce a population inversion?

<div class="upper-alpha" markdown>

1. Spontaneous emission stops entirely once the pump becomes intense
2. The upper level is pushed away, so the pump falls out of resonance
3. The pump photons carry less energy than the gap between the levels
4. The pump drives atoms down as readily as it drives them upward

</div>

??? question "Show Answer"
    The correct answer is **D**. Absorption and stimulated emission have equal rate coefficients, so a strong pump only approaches \( N_2 = N_1 \); three or four levels are needed. Option A is false, as excited atoms keep decaying. Option B describes no effect in this analysis. Option C contradicts the assumption of a resonant pump.

    **Concept Tested:** Population Inversion

    **See:** [Population Inversion](index.md#population-inversion)

---

#### 4. A direct-gap alloy has \( E_g = 2.0 \) eV. At about what wavelength does its light-emitting diode emit?

<div class="upper-alpha" markdown>

1. \( 2480 \) nm
2. \( 620 \) nm
3. \( 414 \) nm
4. \( 1240 \) nm

</div>

??? question "Show Answer"
    The correct answer is **B**. The photon energy is close to the gap, so \( \lambda \approx 1240/E_g = 1240/2.0 = 620 \) nm, in the red. Option A multiplies by the gap instead of dividing. Option C corresponds to a \( 3 \) eV gap. Option D quotes the conversion constant itself, which is the wavelength for a \( 1 \) eV gap.

    **Concept Tested:** Light-Emitting Diode

    **See:** [Light-Emitting Diode](index.md#light-emitting-diode)

---

#### 5. An ideal diode carries \( 1 \) µA at some forward bias at 300 K. About what current flows after the bias rises by \( 120 \) mV?

<div class="upper-alpha" markdown>

1. \( 100 \) µA
2. \( 2 \) µA
3. \( 20 \) µA
4. \( 10^{3} \) µA

</div>

??? question "Show Answer"
    The correct answer is **A**. Each extra \( 60 \) mV multiplies the forward current by about ten, so \( 120 \) mV gives a factor near \( 100 \). Option B treats the junction as if current doubled with the added step. Option C adds two factors of ten instead of multiplying them. Option D counts three steps of \( 40 \) mV, which is not the \( 60 \) mV rule.

    **Concept Tested:** PN Junction

    **See:** [PN Junction](index.md#pn-junction)

---

#### 6. A chain of identical atoms has nearest-neighbor coupling \( t = 1.5 \) eV. What is the width of the band \( E(k) = E_0 - 2t\cos ka \)?

<div class="upper-alpha" markdown>

1. \( 3.0 \) eV
2. \( 1.5 \) eV
3. \( 12 \) eV
4. \( 6.0 \) eV

</div>

??? question "Show Answer"
    The correct answer is **D**. The cosine runs from \( +1 \) to \( -1 \), so the energy spans \( E_0 - 2t \) to \( E_0 + 2t \), a width of \( 4t = 6.0 \) eV. Option A is \( 2t \), only half the range. Option B is the coupling itself. Option C doubles \( 4t \), perhaps by counting spin, which affects capacity but not width.

    **Concept Tested:** Energy Band

    **See:** [Energy Band](index.md#energy-band)

---

#### 7. Why does silicon emit light poorly while gallium arsenide emits it well?

<div class="upper-alpha" markdown>

1. Silicon's gap is too large for electrons and holes ever to recombine
2. Gallium arsenide is a metal, so its electrons radiate without a gap
3. Silicon's gap is indirect, and a photon supplies almost no momentum
4. Silicon has no holes, so injected electrons have nowhere to go

</div>

??? question "Show Answer"
    The correct answer is **C**. In silicon the band edges sit at different \( k \), so emitting a photon alone cannot conserve momentum; in gallium arsenide they coincide. Option A is wrong, since silicon's \( 1.12 \) eV gap is smaller than that of gallium arsenide. Option B is false because gallium arsenide is a semiconductor. Option D ignores p-type silicon.

    **Concept Tested:** Band Gap

    **See:** [Band Gap](index.md#band-gap)

---

#### 8. Why does a tunneling oxide hold flash memory charge for years yet pass it quickly during writing?

<div class="upper-alpha" markdown>

1. The writing voltage lowers the oxide barrier height to zero for electrons
2. A strong field thins the barrier into a triangle, raising transmission greatly
3. Electrons gain mass in storage and lose it while the cell is being written
4. The floating gate is connected to a wire only while a voltage is applied

</div>

??? question "Show Answer"
    The correct answer is **B**. With no field, transmission through 8 nm is near \( e^{-144} \); a field of \( 10^{9} \) V/m leaves a barrier about 3 nm thick, raising it to near \( e^{-37} \). Option A overstates the change, since the height stays finite and electrons tunnel. Option C has no physical basis. Option D contradicts the fact that the gate is completely insulated.

    **Concept Tested:** Flash Memory

    **See:** [Flash Memory](index.md#flash-memory)

---

#### 9. Why can a single frequency spectrum from one field gradient not produce a two-dimensional image?

<div class="upper-alpha" markdown>

1. The gradient changes the gyromagnetic ratio from place to place in tissue
2. The spins precess at one common frequency wherever the gradient is applied
3. The Fourier transform cannot separate signals that have different frequencies
4. Points sharing the same coordinate along the gradient share one frequency

</div>

??? question "Show Answer"
    The correct answer is **D**. With \( f(x) = (\gamma/2\pi)(B_0 + Gx) \), all points at one \( x \) add into the same frequency, so more gradients must encode other directions. Option A is false, since \( \gamma \) belongs to the nucleus. Option B ignores what a gradient does. Option C reverses the purpose of the transform.

    **Concept Tested:** Magnetic Resonance Imaging

    **See:** [Magnetic Resonance Imaging](index.md#magnetic-resonance-imaging)

---

#### 10. A vendor argues that exact chemistry is intractable, so classical computers cannot do useful chemistry. How should this be judged?

<div class="upper-alpha" markdown>

1. Accept it, since \( 1.6 \times 10^{28} \) determinants cannot be stored on any machine
2. Reject it, since controlled approximations serve many molecules well
3. Accept it, since density functional theory is exact only in principle
4. Reject it, since exact solutions are now routine for thousands of atoms

</div>

??? question "Show Answer"
    The correct answer is **B**. Exactness is not the test: variational, perturbative and density functional methods work well for most stable molecules, though strong correlation is hard. Option A draws a false conclusion from a true count. Option C confuses an approximate functional with uselessness. Option D is wrong, since large calculations rely on approximations.

    **Concept Tested:** Quantum Chemistry

    **See:** [Quantum Chemistry](index.md#quantum-chemistry)

---
