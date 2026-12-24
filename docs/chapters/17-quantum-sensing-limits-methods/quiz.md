# Quiz: Quantum Sensing: Limits and Methods

Test your understanding of sensitivity, quantum noise limits and the methods that approach them with these review questions.

---

#### 1. What is the standard quantum limit on phase uncertainty with \( N \) independent probes and \( \nu \) repetitions?

<div class="upper-alpha" markdown>

1. \( 1/(N\sqrt{\nu}) \)
2. \( 1/(N\nu) \)
3. \( \sqrt{N/\nu} \)
4. \( 1/\sqrt{N\nu} \)

</div>

??? question "Show Answer"
    The correct answer is **D**. Uncorrelated probes average like independent trials, so uncertainty falls as the square root of the total number, \( N\nu \). Option A is the Heisenberg limit, which needs entanglement among the probes. Option B assumes both probes and repetitions scale linearly. Option C would make the measurement worse as more probes are added.

    **Concept Tested:** Standard Quantum Limit

    **See:** [Standard Quantum Limit](index.md#standard-quantum-limit)

---

#### 2. Why does quantum projection noise remain even with a perfect detector?

<div class="upper-alpha" markdown>

1. Each atom drifts in frequency while the detector is reading it out
2. A superposition does not fix the outcome of each individual trial
3. The detector's photons follow a Poisson distribution in every run
4. The atoms exchange excitations with one another during the readout

</div>

??? question "Show Answer"
    The correct answer is **B**. Each measurement gives one of two results with probability set by the Born rule, so the excited count is binomial, with fraction spread \( \sqrt{p(1-p)/N} \). Option A is a technical imperfection that engineering could reduce. Option C describes photon shot noise in a light source. Option D assumes interactions absent from the model.

    **Concept Tested:** Quantum Projection Noise

    **See:** [Quantum Projection Noise](index.md#quantum-projection-noise)

---

#### 3. Why does a Ramsey measurement work halfway up a fringe rather than at its peak?

<div class="upper-alpha" markdown>

1. The excited probability is largest at that point, so many more atoms can be counted
2. The projection noise vanishes there, so a single trial is sufficient
3. The slope is steepest there, so a small phase change moves the count most
4. The contrast is restored there, so decoherence no longer has any effect

</div>

??? question "Show Answer"
    The correct answer is **C**. At \( P_e = 1/2 \) the slope with respect to phase is \( C/2 \), its largest value, while at a peak it is zero. Option A is wrong, since the probability is largest at the peak. Option B is false, because the noise \( \sqrt{p(1-p)/N} \) is greatest at one half. Option D has no physical basis.

    **Concept Tested:** Ramsey Interferometry

    **See:** [Ramsey Interferometry](index.md#ramsey-interferometry)

---

#### 4. A sensor has noise density \( 20 \) fT/√Hz with white noise. What is its uncertainty after averaging for \( 100 \) s?

<div class="upper-alpha" markdown>

1. \( 2 \) fT
2. \( 0.2 \) fT
3. \( 200 \) fT
4. \( 20 \) fT

</div>

??? question "Show Answer"
    The correct answer is **A**. For white noise \( \delta B \approx \eta/\sqrt{\tau} = 20/\sqrt{100} = 2 \) fT. Option B divides by the averaging time itself rather than its square root. Option C multiplies by the square root, which would make averaging harmful. Option D quotes the noise density, which is the value for one second only.

    **Concept Tested:** Measurement Sensitivity

    **See:** [Measurement Sensitivity](index.md#measurement-sensitivity)

---

#### 5. With \( N = 400 \) atoms each excited with probability \( 0.5 \), what is the standard deviation of the measured excited fraction?

<div class="upper-alpha" markdown>

1. \( 0.025 \)
2. \( 0.050 \)
3. \( 10 \)
4. \( 0.0025 \)

</div>

??? question "Show Answer"
    The correct answer is **A**. The fraction has \( \sigma_p = \sqrt{p(1-p)/N} = \sqrt{0.25/400} = 0.025 \). Option B is \( 1/\sqrt{N} \), which omits the factor \( \sqrt{p(1-p)} \). Option C is the standard deviation of the number of excited atoms, not of the fraction. Option D is off by a factor of ten.

    **Concept Tested:** Quantum Projection Noise

    **See:** [Quantum Projection Noise](index.md#quantum-projection-noise)

---

#### 6. About what oscillation frequency does a constant \( 2 \) µV across a Josephson junction produce?

<div class="upper-alpha" markdown>

1. \( 484 \) MHz
2. \( 242 \) MHz
3. \( 1934 \) MHz
4. \( 967 \) MHz

</div>

??? question "Show Answer"
    The correct answer is **D**. The frequency is \( f = 2eV/h \), and one microvolt gives \( 483.6 \) MHz, so two microvolts give about \( 967 \) MHz. Option A is the value for one microvolt. Option B takes half the one-microvolt value, as if frequency fell with voltage. Option C doubles the charge of a Cooper pair, using \( 4e \).

    **Concept Tested:** Josephson Junction

    **See:** [Josephson Junction](index.md#josephson-junction)

---

#### 7. Why may a maximally entangled state of \( N \) atoms fail to beat independent atoms in frequency measurement?

<div class="upper-alpha" markdown>

1. Entanglement makes the fringes slower, so the phase takes longer to build
2. Under independent dephasing it loses coherence about \( N \) times faster too
3. The Heisenberg limit applies only to photons, never to trapped atoms
4. Projection noise grows as \( N \) once the atoms are entangled together

</div>

??? question "Show Answer"
    The correct answer is **B**. The state gains phase \( N \) times faster but also dephases faster, and Huelga and coauthors found no net frequency gain when each scheme uses its best interrogation time. Option A reverses the fringe rate. Option C is false, since the limit is general. Option D misstates how counting noise behaves.

    **Concept Tested:** Heisenberg Limit

    **See:** [Heisenberg Limit](index.md#heisenberg-limit)

---

#### 8. An experimenter adds a spin echo to measure a constant magnetic field. What is the result?

<div class="upper-alpha" markdown>

1. The field signal doubles in size, since both halves of the sequence add the same phase
2. The field is measured with less noise, since static spread is removed
3. The signal from the constant field cancels along with the static spread
4. The signal is unchanged, since a pi pulse does not affect phases

</div>

??? question "Show Answer"
    The correct answer is **C**. The pi pulse reverses accumulated phase, so anything constant during both halves cancels, whether it is unwanted spread or the field of interest. Option A would apply only to a signal that changes sign at the pulse. Option B overlooks the loss of the signal itself. Option D is false.

    **Concept Tested:** Spin Echo

    **See:** [Spin Echo](index.md#spin-echo)

---

#### 9. A source gives \( 10 \) dB of squeezing, but the optical path has efficiency \( 0.8 \). Why is only about \( 5.5 \) dB observed?

<div class="upper-alpha" markdown>

1. The mirrors rotate the squeezed quadrature into the noisy one entirely
2. Lost photons lower the laser power, which raises the shot noise by half
3. The squeezed state decays into a number state with no phase at all
4. Each lost photon is replaced by ordinary vacuum noise in the output

</div>

??? question "Show Answer"
    The correct answer is **D**. The observed variance is \( V = \eta V_{sq} + (1-\eta) = 0.08 + 0.2 = 0.28 \), so vacuum admitted by loss dominates. Option A would remove the benefit altogether. Option B concerns the bright beam, not the squeezed vacuum at the dark port. Option C is not what loss does.

    **Concept Tested:** Squeezed Light Sensing

    **See:** [Squeezed Light Sensing](index.md#squeezed-light-sensing)

---

#### 10. A new magnetometer is three times more sensitive, but a task needs only what the old one reaches in \( 0.09 \) s with a second to spare. How should the claim of value be judged?

<div class="upper-alpha" markdown>

1. The sensitivity adds no value to this task, so compare size, cost and robustness
2. The new sensor is three times as valuable, since value scales with sensitivity
3. The new sensor is nine times as valuable, since the time saved is squared
4. The old sensor should be retired, since any quantum gain justifies replacement

</div>

??? question "Show Answer"
    The correct answer is **A**. Both instruments meet the requirement in time, so the ninefold saving in averaging buys nothing here; any case must rest on other factors against the baseline. Option B equates specification with value. Option C counts time nobody lacks. Option D ignores price, ruggedness and whether the task benefits at all.

    **Concept Tested:** Classical Sensor Baseline

    **See:** [Classical Sensor Baseline](index.md#classical-sensor-baseline)

---
