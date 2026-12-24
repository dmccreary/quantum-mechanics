---
title: "Quantum Sensors: Clocks, Atoms, and Products"
description: "Laser cooling, atomic clocks, atom interferometers, magnetometers and Rydberg sensors, with budgets and evidence for each product."
generated_by: claude skill chapter-content-generator
date: "2026-12-23 20:59:54"
version: 1.11
---

# Quantum Sensors: Clocks, Atoms, and Products

## Summary

This chapter examines laser cooling, atom trapping, and the main sensor types, along with their path to market. Students will be able to prepare a sensitivity budget and judge whether a quantum sensor justifies its cost.

## Concepts Covered

<details markdown="1">
<summary>15 concepts and their impact scores</summary>

| Concept | Concept Impact Score |
|---------|-----------------------|
| Rydberg Atoms | 3 |
| Laser Cooling | 8 |
| Atom Trapping | 4 |
| Atomic Clock | 3 |
| Optical Lattice Clock | 1 |
| GPS Timing | 1 |
| Atom Interferometry | 3 |
| Quantum Gravimeter | 1 |
| Inertial Navigation Sensor | 1 |
| Optically Pumped Magnetometer | 2 |
| Nitrogen-Vacancy Center | 1 |
| Magnetoencephalography | 1 |
| Rydberg Electric Field Sensor | 1 |
| Sensor Sensitivity Budget | 5 |
| Lab-to-Product Path | 4 |

</details>

## Prerequisites

This chapter builds on concepts from:

- [Chapter 1: Experiments That Broke Classical Physics](../01-classical-physics-breaks/index.md)
- [Chapter 9: Three Dimensions and the Hydrogen Atom](../09-three-dimensions-hydrogen-atom/index.md)
- [Chapter 11: Two-State Systems and Magnetic Resonance](../11-two-state-systems-magnetic-resonance/index.md)
- [Chapter 14: Perturbation, Variational, and WKB Methods](../14-perturbation-variational-wkb/index.md)
- [Chapter 15: Transitions, Radiation, and Scattering Theory](../15-transitions-radiation-scattering/index.md)
- [Chapter 16: Quantum Mechanics at Work](../16-quantum-mechanics-at-work/index.md)
- [Chapter 17: Quantum Sensing: Limits and Methods](../17-quantum-sensing-limits-methods/index.md)

---

!!! mascot-welcome "From Bench to Box"
    ![Fermi waving welcome](../../img/mascot/welcome.png){ class="mascot-admonition-img" }
    Fellow investigators, this chapter is where atoms held still by light become clocks, gravity meters and brain scanners. You will learn what each one measures, how far it has traveled from the laboratory, and how to tell whether it is worth its price. But does the math check out?

[Chapter 17](../17-quantum-sensing-limits-methods/index.md) gave the limits. Real instruments add a practical requirement: hold the quantum system still, isolate it, interrogate it for as long as possible and do it again, reliably, outside a physics laboratory. Atoms are attractive for this because every atom of a given isotope is identical, so a measurement made with them needs no artifact to calibrate against.

We first build the tools for preparing atoms and then visit the main instruments. Statements about performance and products carry dates and sources. Where the only source is the maker or developer, we say so.

## Preparing the Atoms

Chapter 17 showed why a longer observation can reveal a smaller frequency shift. But a moving atom may leave the laser beam before the observation ends. If the illuminated region is 1 cm wide, an atom crossing at 100 m/s spends only 0.1 ms there. At 1 m/s it spends 10 ms. Cooling and trapping give us control over that observation time.

### Laser Cooling

Room-temperature atoms fly past at hundreds of meters per second, leaving almost no time to measure them. **Laser cooling** removes that motion with light. An atom that absorbs a photon from a laser beam receives a kick \( h/\lambda \) along the beam. The spontaneously emitted photon goes in a random direction, so those kicks average to zero.

Tune the laser slightly *below* the atomic resonance. Because of the Doppler shift, an atom moving toward a beam sees it closer to resonance and scatters more from that beam than from the opposing one. The net force opposes the velocity. With beams along all three axes this is **optical molasses**. Random recoil sets a floor called the **Doppler temperature**, \( T_D = \hbar\Gamma/2k \), where \( \Gamma \) is the decay rate of the excited state.

**Example.** For rubidium-87 at 780 nm with \( \Gamma/2\pi = 6.07 \) MHz, one photon changes the velocity by 5.9 mm/s. Stopping an atom moving at 300 m/s takes about 51,000 photons. At the maximum scattering rate the deceleration is about \( 1.1\times10^5 \) m/s², so the atom stops in 0.40 m. The Doppler temperature is 146 µK, and further techniques reach a few microkelvin. Steven Chu, Claude Cohen-Tannoudji and William Phillips shared the 1997 Nobel Prize in Physics for these methods.

### Atom Trapping

Cooled atoms still fall and drift. **Atom trapping** confines them.

- A **magneto-optical trap** adds a magnetic field gradient to the molasses, so that the light force also pushes atoms toward the center.
- An **optical dipole trap** uses intense off-resonant light, whose AC Stark shift creates a potential well. A standing wave makes a periodic array of wells, an **optical lattice**, and tightly focused beams make movable **optical tweezers**.
- **Ion traps** hold charged atoms with oscillating and static electric fields.

**Example.** A lattice well 10 µK deep holds an atom at a few microkelvin but not one at room temperature, about 30 million times hotter than the depth. That is why trapping follows cooling. Trapping light also shifts the atomic levels, so clock makers choose a **magic wavelength** at which both clock states shift equally and the transition frequency is unchanged.

### Rydberg Atoms

A **Rydberg atom** has an electron excited to a large principal quantum number \( n \). Hydrogenic scaling from [Chapter 9](../09-three-dimensions-hydrogen-atom/index.md) makes these atoms enormous and delicate: the radius grows as \( n^2 \), the lifetime roughly as \( n^3 \), and the polarizability roughly as \( n^7 \). Dipole matrix elements between neighboring levels grow as \( n^2 \), so these atoms respond strongly to microwave fields and interact strongly with one another.

**Example.** At \( n = 50 \) the orbital scale \( n^2a_0 \) is 132 nm, about 2500 times the ground state. That strong response is used both in the sensor described below and in the neutral-atom processors of [Chapter 19](../19-quantum-computing-qubits-barriers/index.md).

## Time

### Atomic Clock

Picture a clock probing the two sides of a symmetric resonance peak. If the probe frequencies are equally far from the center, the two readings agree. If the oscillator drifts, one reading rises while the other falls. Their difference tells the clock which way to correct the oscillator. Counting the corrected oscillator's cycles gives elapsed time.

An **atomic clock** locks an oscillator to an atomic transition and counts its cycles. The SI second is defined by the microwave hyperfine transition of cesium-133, at exactly 9,192,631,770 Hz. The interrogation is the Ramsey sequence of Chapter 17. A clock is judged by two numbers: **stability**, how much its frequency scatters over a given averaging time, and **systematic uncertainty**, how well all shifts of the atomic frequency are known.

**Example.** Miniature atomic clocks are commercial products. NIST reports that it demonstrated the first chip-scale atomic clock in 2004 and that the first commercial version followed in January 2011, at about \( 10^{-11} \) uncertainty ([NIST program slides](https://www.nist.gov/document/vcat-nist-csademopdf)). DARPA, which funded the program, states that it achieved roughly a 100-fold reduction in size and 50-fold reduction in power ([DARPA timeline](https://www.darpa.mil/about/innovation-timeline/chip-scale-atomic-clock)).

### Optical Lattice Clock

A transition at optical frequency ticks tens of thousands of times faster than cesium's, which divides time much more finely. An **optical lattice clock** holds thousands of neutral atoms, often strontium or ytterbium, in a magic-wavelength lattice and probes them with an ultrastable laser. Many atoms reduce projection noise. The competing design holds a single ion.

As of the sources we read, fractional systematic uncertainties were below \( 10^{-18} \). A JILA group reported \( 8.1\times10^{-19} \) for a strontium lattice clock ([Aeppli et al., 2024](https://arxiv.org/abs/2403.10664)), and NIST announced \( 5.5\times10^{-19} \) for an aluminum-ion clock on [14 July 2025](https://www.nist.gov/node/1886246). Records move quickly.

**Example.** A fractional error of \( 10^{-18} \) is one second in about 32 billion years. Gravity changes a clock's rate by \( g\,\Delta h/c^2 = 1.1\times10^{-16} \) per meter of height near Earth's surface. A comparison at \( 5.5\times10^{-19} \) could therefore resolve a height difference of about 5 mm, which turns a clock into a surveying instrument.

!!! mascot-thinking "A Clock Is a Sensor"
    ![Fermi thinking](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    Anything that shifts an atomic frequency is either an error to be controlled or a signal to be measured. Gravity, electric fields and magnetic fields switch roles depending on what you set out to learn.

### GPS Timing

A receiver finds its position from the travel times of signals sent by satellites that carry atomic clocks. **GPS timing** is also a product in itself: power grids, telecom networks and financial systems take their time from the signal. The US government's performance standard states a time transfer accuracy relative to UTC as kept by the US Naval Observatory of 30 nanoseconds or better, 95% of the time, with a specialized receiver at a fixed site ([GPS.gov archive](https://archive.gps.gov/systems/gps/performance/accuracy/), read December 2026).

**Example.** Light travels 9 m in 30 ns. Relativity is not optional either: a satellite clock gains about 45.7 µs per day from weaker gravity and loses 7.2 µs per day from its orbital speed, a net gain of 38.5 µs per day. Uncorrected, this would amount to kilometers of ranging error each day.

## Gravity and Motion

A clock compares an oscillator with an internal atomic transition. An accelerometer can instead compare an atom's motion with the positions of laser wavefronts at three successive pulses. For \( x(t)=x_0+v_0t+at^2/2 \), form the combination

\[ x(2T)-2x(T)+x(0)=aT^2. \]

The starting position and constant velocity cancel. Multiplying the remaining displacement by the laser's effective wave number converts it to phase.

### Atom Interferometry

**Atom interferometry** uses the matter waves of [Chapter 1](../01-classical-physics-breaks/index.md) as the two arms of an interferometer. Laser pulses act as beam splitters and mirrors. A \( \pi/2 \) pulse puts each atom in a superposition of two momenta, a \( \pi \) pulse a time \( T \) later swaps them, and a final \( \pi/2 \) pulse recombines the paths. For uniform acceleration \( a \) along the laser beams, the phase difference is

\[ \Delta\phi = k_{\text{eff}}\,a\,T^2, \]

where \( \hbar k_{\text{eff}} \) is the momentum transferred by the light. The \( T^2 \) is valuable: a tenfold longer free fall gives a hundredfold larger phase.

**Example.** With two counter-propagating 780 nm photons, \( k_{\text{eff}} = 4\pi/\lambda = 1.6\times10^7 \) m\(^{-1}\). For \( a = 9.81 \) m/s² and \( T = 60 \) ms, \( \Delta\phi = 5.7\times10^5 \) rad. The difficulty is that the instrument cannot tell its own vibration from gravity, and it gives a phase only modulo \( 2\pi \).

### Quantum Gravimeter

A **quantum gravimeter** drops cold atoms and reads \( g \) from the interferometer phase. It has no moving mechanical test mass to wear out. In 2018 a team including the manufacturer reported a transportable instrument with a sensitivity of 500 nm s\(^{-2}\)/√Hz and long-term stability below 10 nm s\(^{-2}\), about \( 10^{-9}g \) ([Ménoret et al.](https://arxiv.org/abs/1809.04908)).

**Example.** Averaging white noise of 500 nm s\(^{-2}\)/√Hz down to 10 nm s\(^{-2}\) takes \( (500/10)^2 = 2500 \) s, about 40 minutes. Patient geophysical monitoring can afford that; a fast survey cannot. Gravity *gradient* instruments compare two atom clouds, cancelling much of the common vibration. A University of Birmingham team announced in [February 2022](https://www.birmingham.ac.uk/news-archive/2022/sensor-breakthrough-paves-way-for-groundbreaking-map-of-world-under-earth-surface) that one had detected a tunnel buried about a meter deep outdoors. The same announcement's forecast of surveys ten times faster was a projection, not a measurement.

#### Diagram: Atom Interferometer Gravimeter

<iframe src="../../sims/atom-interferometer-gravimeter-phase/main.html" width="100%" height="605px" scrolling="no"></iframe>

[Run the Atom Interferometer Gravimeter MicroSim Fullscreen](../../sims/atom-interferometer-gravimeter-phase/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Atom Interferometer Gravimeter</summary>
Type: microsim
**sim-id:** atom-interferometer-gravimeter-phase<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** calculate<br/>
**Learning Objective:** The learner will calculate the interferometer phase and the smallest detectable change in gravity from the free-fall time and phase noise.

**Prerequisites:** pi/2 and pi pulses, momentum kick, interferometer phase, k_eff (defined above and in Chapter 17).

**Evidence of Mastery:** For three settings the learner enters the phase before it is shown. A value is correct within 5 percent. Mastery is 3 of 3.

**Misconceptions:** (1) Phase grows linearly with free-fall time. (2) The atoms' mass appears in the phase. (3) Vibration does not matter because atoms are in free fall.

**Instructional Rationale:** Calculating at several values of T makes the quadratic dependence concrete.

**Content:** Space-time paths of one atom through the three pulses, the phase value, the output population, and the resolvable fraction of g.

| # | T (ms) | Phase (rad) | Single-shot dg/g at 0.017 rad phase noise |
|---|---|---|---|
| 1 | 10 | 1.58e4 | 1.1e-6 |
| 2 | 60 | 5.7e5 | 3.0e-8 |
| 3 | 120 | 2.28e6 | 7.5e-9 |

**Provenance:** Formula from the section "Atom Interferometry". The phase noise of about 1/60 rad follows the signal-to-noise example in Ménoret et al. (arXiv:1809.04908); the space-time paths are schematic.

**Rules:** phase = k_eff g T^2, k_eff = 4 pi / 780e-9 per m, g = 9.81 m/s^2. dg/g = sigma_phi / phase. T: min 10, max 200, step 10, default 60 ms. Phase noise sigma_phi: default 0.017 rad, min 0.005, max 0.100, step 0.001. A vibration switch adds 0.5 rad of random phase per shot, labeled "illustrative".

**Learner Activity:**

1. The learner enters a phase for each of the three settings.
2. The learner varies T and watches dg/g fall as 1 over T squared.
3. The learner switches vibration on and sees the fringe readings scatter.

**Feedback:** Three settings, two attempts each. Correct: "Correct." Incorrect: "Use k_eff g T squared with T in seconds." The value is shown after the second miss. A score of n of 3 is shown.

**Starting State:** T = 10 ms, paths drawn, phase hidden, asking "What phase does gravity write on the atom?"

**Chapter Anchors:** k_eff is 1.6e7 per m; at T = 60 ms the phase is 5.7e5 rad.
</details>

### Inertial Navigation Sensor

An **inertial navigation sensor** measures acceleration or rotation; integrating them gives position with no external signal, which matters when GPS is jammed or unavailable. Errors accumulate. A constant accelerometer bias \( b \) produces a position error \( \tfrac12 bt^2 \).

**Example.** A bias of \( 10^{-6}g \) gives 64 m of error after one hour, ignoring the Earth-curvature effects that a full navigation solution includes. Cold-atom accelerometers promise very low drift, but they measure in separated shots with dead time between, so designs pair them with fast conventional sensors.

A different approach matches measured magnetic anomalies to a map. In an April 2025 preprint, developers at the company Q-CTRL reported airborne trials with a best final position error of 22 m and at least 11 times lower error than the inertial system they compared against ([Muradoglu et al.](https://arxiv.org/abs/2504.08167)). This is a company's test of its own product, needs a magnetic map, and we found no independent replication.

## Fields

A magnetic field can change how fast a spin turns. We could time that rotation directly or scan a drive frequency to find the shifted resonance. As you compare the instruments below, identify which quantity the detector actually records and what converts that reading into field strength.

### Optically Pumped Magnetometer

An **optically pumped magnetometer** (OPM) polarizes the spins of atoms in a small glass cell with laser light and watches, optically, how a magnetic field rotates them. Near zero field, with a dense vapor, rapid collisions stop causing decoherence (the spin-exchange relaxation-free regime), which gives very high sensitivity at the cost of a narrow operating range. No cryogenics are needed.

**Example.** The maker QuSpin specifies its dual-axis sensor at better than 15 fT/√Hz from 3 to 100 Hz ([product page](https://quspin.com/qzfm-gen-3), read December 2026). Because such sensors work only near zero field, they are used inside magnetic shielding.

### Magnetoencephalography

**Magnetoencephalography** (MEG) records the magnetic fields produced by currents in the brain. Established systems use SQUIDs in a rigid liquid-helium dewar, with sensors about 2 to 3 cm from the scalp. OPMs can sit on the scalp in a wearable helmet and move with the head.

**Example.** The [University College London review](https://arxiv.org/pdf/2110.02913) reports up to five times more sensitivity to cortical sources for on-scalp OPMs than for conventional SQUID systems, from modeling studies, with a higher sensor noise floor. Regulatory status is a separate question. The maker MAG4Health described its helium OPM-MEG system as a research system with no medical or regulatory approvals ([product page](https://www.mag4health.com/product/), read December 2026).

### Nitrogen-Vacancy Center

A **nitrogen-vacancy center** (NV center) is a defect in diamond: a nitrogen atom next to a missing carbon atom. Its electron spin can be initialized and read with green light and driven with microwaves, at room temperature. The spin-1 ground state has a zero-field splitting of 2.87 GHz, and a magnetic field along the defect axis shifts the two upper levels by \( \pm(\gamma_e/2\pi)B \).

**Example.** In Earth's field of 50 µT aligned with the axis, the two resonances are separated by \( 2\times 28.0 \text{ GHz/T}\times 50 \) µT, or 2.8 MHz. A single NV center can sit nanometers from a sample, so its strength is spatial resolution rather than record sensitivity: imaging magnetism in materials and circuits.

### Rydberg Electric Field Sensor

A **Rydberg electric field sensor** shines lasers through a vapor cell to prepare atoms near a Rydberg state. A resonant radio field couples two Rydberg levels and splits a transparency window in the laser transmission by the Rabi frequency \( \Omega = dE/\hbar \). Because \( d \) is an atomic constant, the field amplitude follows from a frequency measurement.

**Example.** For a dipole moment of \( 1000\,ea_0 \), a field of 1 V/m gives \( \Omega/2\pi = 12.8 \) MHz. The traceability is attractive; sensitivity is another matter. A 2024 study with several US government and laboratory authors concluded that Rydberg sensor designs of the time were less sensitive than small antennas with active amplifiers, although idealized ones could do much better ([Backes et al.](https://arxiv.org/abs/2408.14704)).

!!! mascot-warning "Ideal Is Not Delivered"
    ![Fermi warning you](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    A projection-noise limit describes what a perfect device could do. Quote it beside the measured figure, never in place of it, and check which of the two a headline is using.

## Judging an Instrument

### Sensor Sensitivity Budget

A **sensor sensitivity budget** lists every noise source, expressed in the units of the measured quantity, and combines the independent ones in quadrature:

\[ \eta_{\text{total}} = \sqrt{\sum_i \eta_i^2}. \]

**Worked example (illustrative numbers).** A field magnetometer has the following budget.

| Source | Noise (fT/√Hz) |
|---|---|
| Spin projection | 5 |
| Readout light and electronics | 8 |
| Vibration | 20 |
| Magnetic interference left after shielding | 12 |
| Total | 25 |

The unrounded sum of squares is \( 5^2+8^2+20^2+12^2=633 \), giving \( \sqrt{633}\approx25.2 \) fT/√Hz. As a best-case test, set the projection term to zero. Even that would give \( \sqrt{608}\approx24.7 \) fT/√Hz. Halving the vibration term instead replaces \( 20^2 \) with \( 10^2 \), giving \( \sqrt{333}\approx18.2 \) fT/√Hz. A quantum enhancement aimed at a term that does not dominate buys almost nothing.

!!! mascot-tip "Attack the Largest Term"
    ![Fermi giving a tip](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    Square every entry before comparing them. The largest square usually decides the total, so that is where the next month of engineering belongs.

#### Diagram: Sensitivity Budget Workbench

<iframe src="../../sims/sensor-sensitivity-budget-workbench/main.html" width="100%" height="625px" scrolling="no"></iframe>

[Run the Sensitivity Budget Workbench MicroSim Fullscreen](../../sims/sensor-sensitivity-budget-workbench/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Sensitivity Budget Workbench</summary>
Type: microsim
**sim-id:** sensor-sensitivity-budget-workbench<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Evaluate<br/>
**Bloom Verb:** prioritize<br/>
**Learning Objective:** The learner will prioritize noise-reduction projects by their effect on total noise per unit cost.

**Prerequisites:** noise density, quadrature sum, projection noise, readout noise (defined above and in Chapter 17).

**Evidence of Mastery:** For three budgets the learner ranks four projects by the reduction in total noise per cost unit before totals are recomputed. Mastery is the correct first choice in all three.

**Misconceptions:** (1) Noise terms add linearly. (2) The most sophisticated improvement matters most. (3) Halving any term halves the total.

**Instructional Rationale:** Ranking under a cost constraint requires judging by a criterion, which is the Evaluate level.

**Content:** A bar for each of four noise terms (projection, readout, vibration, interference) and the total. Each project halves one term. Costs: projection 8 units, readout 3, vibration 2, interference 4.

| # | Terms (projection, readout, vibration, interference) fT/√Hz | Total before | Best project per cost |
|---|---|---|---|
| 1 | 5, 8, 20, 12 | 25.2 | vibration |
| 2 | 5, 25, 4, 3 | 26.0 | readout |
| 3 | 4, 3, 4, 30 | 30.7 | interference |

**Provenance:** Budget 1 is the chapter's worked example; all values are illustrative and labeled "illustrative".

**Rules:** Total = square root of the sum of squares. Merit of a project = (total before − total after) / cost. Ties are not present in the three budgets. In free exploration each term: min 0, max 50, step 1, default the values of budget 1, unit fT/√Hz.

**Learner Activity:**

1. The learner ranks the four projects for budget 1.
2. The sim applies each in turn and shows the new total and merit.
3. The learner repeats for budgets 2 and 3, then edits terms freely.

**Feedback:** One ranking per budget. Correct first choice: "Correct: <project> gives the largest reduction per cost." Otherwise: "Square the terms first; halving a small term barely moves the total." A score of n of 3 is shown.

**Starting State:** Budget 1 with total 25.2 and the question "Which project should be funded first?"

**Chapter Anchors:** Budget 1 totals 25.2; removing projection noise gives 24.7; halving vibration gives 18.2.
</details>

### Lab-to-Product Path

The **lab-to-product path** is the sequence from a demonstrated effect to something customers buy and rely on: proof of principle, laboratory prototype, field trial, engineered product, then repeat sales. Each step adds requirements that physics papers do not report.

| Instrument | Evidence cited in this chapter | What is still to be shown |
|---|---|---|
| Chip-scale atomic clock | Commercial since 2011 | Established |
| Optically pumped magnetometer | Catalog sensors | Clinical approval and demand for MEG |
| Cold-atom gravimeter | Field-capable instrument, 2018 | Advantage in cost and time for surveys |
| Magnetic-map navigation | Developer's flight trials, 2025 | Independent trials and certification |
| Rydberg field sensor | Laboratory sensitivity | A task where it beats antennas |

To judge whether an instrument justifies its cost, write down the task, the classical baseline, the measured (not projected) performance in the field, the total cost of ownership, and who pays repeatedly. A negative answer today names the measurement that would reverse it. Quantum sensing has a clear advantage over quantum computing on one point: it has products that do a job now. That does not make every sensor a business.

## Key Takeaways

- Laser cooling and trapping give long interrogation times with identical atoms.
- Clocks are the most mature quantum sensors, from chip-scale products to laboratory optical clocks below \( 10^{-18} \).
- Atom interferometers turn acceleration into a phase that grows as \( T^2 \), and must fight vibration.
- OPMs, NV centers and Rydberg atoms serve different niches: sensitivity without cryogenics, spatial resolution, and traceability.
- A sensitivity budget shows which noise term is worth attacking.
- Judge each product by measured field performance against the alternative a buyer would choose.

!!! mascot-celebration "Budget Built"
    ![Fermi celebrating](../../img/mascot/celebration.png){ class="mascot-admonition-img" }
    You can now write a sensitivity budget, rank the fixes and ask what evidence separates a demonstration from a product. Those are exactly the tools the next two chapters turn on computing.

[Next: Quantum Computing: Qubits, Algorithms, and Barriers](../19-quantum-computing-qubits-barriers/index.md)

[See Annotated References](./references.md)
