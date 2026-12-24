# Quiz: Two-State Systems and Magnetic Resonance

Test your understanding of two-state systems, spin precession and resonant pulses with these review questions.

---

#### 1. What is the Larmor frequency of a spin with gyromagnetic ratio \( \gamma \) in a static field \( B_0 \)?

<div class="upper-alpha" markdown>

1. \( |\gamma| B_0/2 \)
2. \( |\gamma| B_0 \)
3. \( |\gamma| / B_0 \)
4. \( |\gamma| B_0^{2} \)

</div>

??? question "Show Answer"
    The correct answer is **B**. The spin expectation vector sweeps around the field at \( \omega_0 = |\gamma| B_0 \), whatever the tilt angle. Option A is the phase rate of each energy eigenstate separately, but only the relative phase, twice that, is observable. Option C would make precession faster in a weaker field. Option D is not linear in the field, as the energy splitting is.

    **Concept Tested:** Larmor Precession

    **See:** [Larmor Precession](index.md#larmor-precession)

---

#### 2. What defines a two-state system?

<div class="upper-alpha" markdown>

1. Its Hamiltonian has two equal eigenvalues at all times
2. It contains two particles that interact with each other
3. Its dynamics stay within a two-dimensional state space
4. It can be found in only one of its two basis states

</div>

??? question "Show Answer"
    The correct answer is **C**. Any system whose evolution is confined to two dimensions qualifies, whether a spin, a molecule, neutrino flavors or a circuit. Option A describes degeneracy, which coupling removes. Option B confuses the number of states with the number of particles. Option D ignores superposition, without which there would be no oscillation between the basis states.

    **Concept Tested:** Two-State System

    **See:** [Two-State Systems](index.md#two-state-systems)

---

#### 3. A spin starts in a superposition of up and down in a static field along \( z \). What changes with time?

<div class="upper-alpha" markdown>

1. The probabilities of finding spin up and spin down along \( z \)
2. The angle between the spin expectation vector and the field
3. Only the overall phase, so no measurement result can change
4. Only the relative phase between the two basis amplitudes

</div>

??? question "Show Answer"
    The correct answer is **D**. Up and down are energy eigenstates, so each gains a phase while its modulus stays fixed; the relative phase turns the expectation vector about the field. Option A would require a transverse field. Option B is constant, which is why the motion is precession. Option C is false because the two phases differ, so \( S_x \) and \( S_y \) oscillate.

    **Concept Tested:** Spin in Magnetic Field

    **See:** [Spin in a Magnetic Field](index.md#spin-in-a-magnetic-field)

---

#### 4. Why can a transverse field much weaker than \( B_0 \) flip a spin completely?

<div class="upper-alpha" markdown>

1. On resonance the static field cancels in the frame turning with the drive
2. The weak field eventually grows until it is stronger than the static field
3. The drive supplies a single photon with more energy than the splitting
4. The static field is switched off by the spin whenever the drive acts

</div>

??? question "Show Answer"
    The correct answer is **A**. In the rotating frame the effective longitudinal term is the detuning, which vanishes on resonance, leaving only the transverse field to rotate the spin. Option B is wrong since the drive amplitude is constant. Option C contradicts resonance, where the photon energy matches the splitting. Option D is not physical: the cancellation comes from the change of frame.

    **Concept Tested:** Rotating Frame

    **See:** [The Rotating Frame](index.md#the-rotating-frame)

---

#### 5. What happens to Rabi oscillations when the drive is detuned from resonance?

<div class="upper-alpha" markdown>

1. They become faster and reach a smaller maximum transfer
2. They become slower and reach a smaller maximum transfer
3. They become faster and still reach complete transfer
4. They keep the same rate and take longer to reach the top

</div>

??? question "Show Answer"
    The correct answer is **A**. The oscillation rate is \( \Omega = \sqrt{\Delta^2 + \omega_1^2} \), larger than \( \omega_1 \), while the peak probability \( \omega_1^2/\Omega^2 \) drops below one. Option B gets the rate backward. Option C misses that the effective field is tilted, so the state never reaches the south pole. Option D assumes a longer wait can make up for detuning.

    **Concept Tested:** Rabi Oscillation

    **See:** [Rabi Oscillation](index.md#rabi-oscillation)

---

#### 6. A two-state system has \( \varepsilon = 6 \) µeV and coupling \( V = 4 \) µeV. What is the energy gap between its eigenstates?

<div class="upper-alpha" markdown>

1. \( 14 \) µeV
2. \( 8 \) µeV
3. \( 10 \) µeV
4. \( 5 \) µeV

</div>

??? question "Show Answer"
    The correct answer is **C**. The gap is \( E_+ - E_- = 2\sqrt{(\varepsilon/2)^2 + V^2} = 2\sqrt{9 + 16} = 10 \) µeV. Option A adds \( \varepsilon \) and \( 2V \) linearly instead of in quadrature. Option B is the minimum gap \( 2V \), reached only at \( \varepsilon = 0 \). Option D stops at the square root and forgets the factor of two.

    **Concept Tested:** Two-State System

    **See:** [Two-State Systems](index.md#two-state-systems)

---

#### 7. With a resonant Rabi frequency \( \omega_1/2\pi = 500 \) Hz, how long does a pi pulse last?

<div class="upper-alpha" markdown>

1. \( 2.0 \) ms
2. \( 1.0 \) ms
3. \( 0.5 \) ms
4. \( 0.32 \) ms

</div>

??? question "Show Answer"
    The correct answer is **B**. A pi pulse satisfies \( \omega_1\tau = \pi \), so \( \tau = 1/(2 \times 500) = 1.0 \) ms, half of the 2 ms rotation period. Option A is a full turn, which returns the spin to its start. Option C is a half-pi pulse. Option D treats 500 Hz as an angular frequency and omits the factor of \( 2\pi \).

    **Concept Tested:** Pi and Half-Pi Pulses

    **See:** [Pi and Half-Pi Pulses](index.md#pi-and-half-pi-pulses)

---

#### 8. A proton resonance is driven with \( \omega_1/2\pi = 100 \) Hz. What is the full width of the maximum-transfer curve at half height?

<div class="upper-alpha" markdown>

1. \( 100 \) Hz
2. \( 50 \) Hz
3. \( 628 \) Hz
4. \( 200 \) Hz

</div>

??? question "Show Answer"
    The correct answer is **D**. The maximum probability \( \omega_1^2/(\omega_1^2 + \Delta^2) \) falls to one half at \( \Delta = \pm\omega_1 \), so the full width is \( 2\omega_1 \), or 200 Hz. Option A is the half width. Option B halves in the wrong direction. Option C mixes units by quoting an angular frequency in hertz.

    **Concept Tested:** Resonance and Detuning

    **See:** [Resonance and Detuning](index.md#resonance-and-detuning)

---

#### 9. An experimenter sweeps \( \varepsilon \) through zero and finds that the two levels approach but never cross. What does the minimum gap reveal?

<div class="upper-alpha" markdown>

1. Twice the coupling between the two basis states
2. The mean energy of the two uncoupled basis states
3. The lifetime of the upper state against photon emission
4. The energy difference of the basis states far from zero

</div>

??? question "Show Answer"
    The correct answer is **A**. The eigenvalues are \( E_0 \pm \sqrt{(\varepsilon/2)^2 + V^2} \), closest at \( \varepsilon = 0 \) where the separation is \( 2|V| \). Option B is \( E_0 \), which cancels in the difference. Option C involves decay, absent from this Hamiltonian. Option D is the tunable \( \varepsilon \), which dominates the gap away from the crossing.

    **Concept Tested:** Avoided Level Crossing

    **See:** [Avoided Level Crossing](index.md#avoided-level-crossing)

---

#### 10. Electrons pass on both sides of a long solenoid where the magnetic field is zero. Why do the fringes shift when the flux changes?

<div class="upper-alpha" markdown>

1. Stray fields push the electrons sideways as they pass the coil
2. The solenoid absorbs some electrons more on one side than the other
3. The changing flux alters the de Broglie wavelength equally on both paths
4. The vector potential gives the two paths a relative phase set by the flux

</div>

??? question "Show Answer"
    The correct answer is **D**. The line integral of \( \mathbf{A} \) around the two paths equals the enclosed flux, giving \( \Delta\varphi = q\Phi/\hbar \) even though no force acts. Option A was excluded by shielding the flux. Option B would change contrast, not fringe position. Option C cannot move fringes, since only the difference between paths matters.

    **Concept Tested:** Aharonov-Bohm Effect

    **See:** [The Aharonov-Bohm Effect](index.md#the-aharonov-bohm-effect)

---
