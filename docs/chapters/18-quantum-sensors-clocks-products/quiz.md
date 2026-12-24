# Quiz: Quantum Sensors: Clocks, Atoms, and Products

Test your understanding of laser cooling, atomic clocks, atom interferometers, magnetometers and sensor budgets with these review questions.

---

#### 1. In laser cooling, how is the laser tuned relative to the atomic resonance?

<div class="upper-alpha" markdown>

1. Slightly below resonance, so atoms moving toward a beam scatter more
2. Slightly above resonance, so that atoms moving toward a beam scatter more strongly
3. Exactly on resonance, so atoms at rest scatter as often as possible
4. Far below resonance, so no photons are absorbed by any moving atom

</div>

??? question "Show Answer"
    The correct answer is **A**. With red detuning the Doppler shift brings an approaching atom closer to resonance, so it scatters more from the opposing beam and slows. Option B would accelerate atoms. Option C gives no velocity-selective force toward rest. Option D describes the off-resonant light of a dipole trap, which confines but relies on little scattering.

    **Concept Tested:** Laser Cooling

    **See:** [Laser Cooling](index.md#laser-cooling)

---

#### 2. Why do optical lattice clocks use light at a magic wavelength?

<div class="upper-alpha" markdown>

1. It cools the atoms below the Doppler limit without extra lasers
2. It drives the clock transition and also traps the atoms using one single laser beam
3. It removes all projection noise from the ensemble of trapped atoms
4. It shifts both clock states equally, leaving their frequency unchanged

</div>

??? question "Show Answer"
    The correct answer is **D**. Trapping light causes AC Stark shifts; at the magic wavelength the two clock levels move by the same amount, so the transition frequency is not disturbed. Option A is not its purpose. Option B is wrong, since a separate ultrastable laser probes the clock transition. Option C is false, as counting noise remains.

    **Concept Tested:** Atom Trapping

    **See:** [Atom Trapping](index.md#atom-trapping)

---

#### 3. Why does a constant accelerometer bias become more serious the longer an inertial system runs without correction?

<div class="upper-alpha" markdown>

1. The accelerometer bias itself keeps growing larger in proportion to the elapsed time
2. The integration averages the bias away until only noise remains
3. Integrating it twice gives a position error that grows as time squared
4. The error stays fixed, but the vehicle's true position becomes unknown

</div>

??? question "Show Answer"
    The correct answer is **C**. Position comes from two integrations of acceleration, so a bias \( b \) yields \( \tfrac12 bt^2 \) of error. Option A is wrong because the bias is stated to be constant. Option B applies to zero-mean noise, not to a systematic offset. Option D ignores that the error accumulates with every second of integration.

    **Concept Tested:** Inertial Navigation Sensor

    **See:** [Inertial Navigation Sensor](index.md#inertial-navigation-sensor)

---

#### 4. In an atom interferometer, the free-fall time \( T \) is tripled. By what factor does the gravitational phase change?

<div class="upper-alpha" markdown>

1. \( 3 \)
2. \( 9 \)
3. \( 6 \)
4. \( 27 \)

</div>

??? question "Show Answer"
    The correct answer is **B**. The phase is \( \Delta\phi = k_{\text{eff}} a T^2 \), so tripling \( T \) multiplies it by \( 9 \). Option A assumes a linear dependence on time, as for a precessing spin in a Ramsey sequence. Option C doubles the linear factor without reason. Option D assumes a cubic dependence, which no term in the three-pulse combination has.

    **Concept Tested:** Atom Interferometry

    **See:** [Atom Interferometry](index.md#atom-interferometry)

---

#### 5. Independent noise terms of \( 30 \) and \( 40 \) fT/√Hz act on a magnetometer. What is the total?

<div class="upper-alpha" markdown>

1. \( 70 \) fT/√Hz
2. \( 35 \) fT/√Hz
3. \( 40 \) fT/√Hz
4. \( 50 \) fT/√Hz

</div>

??? question "Show Answer"
    The correct answer is **D**. Independent terms combine in quadrature, \( \sqrt{30^2 + 40^2} = 50 \). Option A adds them linearly, which would apply to perfectly correlated offsets rather than independent noise. Option B averages the two, as if a second source could reduce noise. Option C keeps only the largest term and ignores the other.

    **Concept Tested:** Sensor Sensitivity Budget

    **See:** [Sensor Sensitivity Budget](index.md#sensor-sensitivity-budget)

---

#### 6. A gravimeter has white noise of \( 100 \) nm s\(^{-2}\)/√Hz. How long must it average to reach \( 5 \) nm s\(^{-2}\)?

<div class="upper-alpha" markdown>

1. \( 400 \) s
2. \( 20 \) s
3. \( 4.5 \) s
4. \( 8000 \) s

</div>

??? question "Show Answer"
    The correct answer is **A**. The uncertainty is \( \eta/\sqrt{\tau} \), so \( \tau = (100/5)^2 = 400 \) s. Option B uses the ratio without squaring it. Option C takes the square root of the ratio, inverting the relation. Option D multiplies the correct time by the noise ratio once more. Real drifts would limit still longer averaging.

    **Concept Tested:** Quantum Gravimeter

    **See:** [Quantum Gravimeter](index.md#quantum-gravimeter)

---

#### 7. A team claims a quantum enhancement that halves spin projection noise, but vibration dominates its budget. What is the effect?

<div class="upper-alpha" markdown>

1. The total noise halves, because the quantum term sets the floor
2. The total noise falls by one quarter, since there are four terms
3. The total noise barely changes, since the largest square remains
4. The total noise rises, because entangled states shake more easily

</div>

??? question "Show Answer"
    The correct answer is **C**. With terms of 5, 8, 20 and 12, even removing the projection term only lowers the total from 25.2 to 24.7, because squares of large terms dominate. Option A assumes the small term controls the sum. Option B treats all terms as equal. Option D invents an effect that is not in the budget.

    **Concept Tested:** Sensor Sensitivity Budget

    **See:** [Sensor Sensitivity Budget](index.md#sensor-sensitivity-budget)

---

#### 8. Why can a Rydberg sensor give a traceable field measurement and still be a poor choice for detecting weak radio signals?

<div class="upper-alpha" markdown>

1. Its atomic dipole moment changes from one vapor cell to the next
2. Its frequency readout is exact, yet its sensitivity can trail antennas
3. Its response vanishes for any field that oscillates at radio frequency
4. Its atoms must be held near absolute zero inside a large cryostat

</div>

??? question "Show Answer"
    The correct answer is **B**. The splitting \( \Omega = dE/\hbar \) converts field to frequency with an atomic constant, but a 2024 study found designs of the time less sensitive than small active antennas. Option A contradicts the constancy of atomic properties. Option C is wrong, since radio fields drive the transition. Option D is false for vapor cells.

    **Concept Tested:** Rydberg Electric Field Sensor

    **See:** [Rydberg Electric Field Sensor](index.md#rydberg-electric-field-sensor)

---

#### 9. Why are optically pumped magnetometers for brain recording operated inside magnetic shielding?

<div class="upper-alpha" markdown>

1. Their high sensitivity relies on an operating range close to zero field
2. Their vapor cells must be cooled by the shield to liquid-helium temperature
3. Their pump lasers would otherwise be deflected by the field of the Earth
4. Their own emitted fields would disturb the brain unless a shield held them in

</div>

??? question "Show Answer"
    The correct answer is **A**. In the spin-exchange relaxation-free regime, sensitivity is very high but only near zero field, so the ambient field must be excluded. Option B describes SQUIDs, not OPMs, which need no cryogenics. Option C is false, since light is not bent by these fields. Option D reverses the concern, since the shield is there to keep outside fields away.

    **Concept Tested:** Optically Pumped Magnetometer

    **See:** [Optically Pumped Magnetometer](index.md#optically-pumped-magnetometer)

---

#### 10. In an April 2025 preprint, a company reported that its magnetic-map navigator beat an inertial system in flight trials. How should this be judged?

<div class="upper-alpha" markdown>

1. As proof of a mature product, since the trials were flown on real aircraft
2. As worthless, since any result published by a company must be discarded
3. As promising but unconfirmed, pending independent trials and certification
4. As settled, since an eleven-fold lower error is far beyond any chance effect

</div>

??? question "Show Answer"
    The correct answer is **C**. The result is a developer's test of its own product, needs a magnetic map, and the chapter found no independent replication. Option A confuses a field trial with repeat sales and certification. Option B discards evidence that is informative. Option D treats a large reported ratio as if it removed the need for outside checks.

    **Concept Tested:** Lab-to-Product Path

    **See:** [Inertial Navigation Sensor](index.md#inertial-navigation-sensor)

---
