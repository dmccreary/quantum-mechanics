---
title: "Quantum Mechanics at Work"
description: "How bands, tunneling, stimulated emission and spin become transistors, lasers, microscopes and MRI scanners."
generated_by: claude skill chapter-content-generator
date: "2026-12-23 20:53:42"
version: 1.11
---

# Quantum Mechanics at Work

## Summary

This chapter traces working technologies back to the physics of earlier chapters. Students will be able to explain the quantum principle behind transistors, flash memory, lasers, tunneling microscopes, and MRI.

## Concepts Covered

<details markdown="1">
<summary>25 concepts and their impact scores</summary>

| Concept | Concept Impact Score |
|---------|-----------------------|
| Molecular Rotor | 2 |
| Molecular Vibration | 2 |
| Energy Band | 16 |
| Band Gap | 14 |
| Metals Insulators Semiconductors | 12 |
| Semiconductor Doping | 11 |
| PN Junction | 10 |
| Transistor | 4 |
| Flash Memory | 1 |
| Tunnel Diode | 1 |
| Light-Emitting Diode | 1 |
| Solar Cell | 1 |
| Quantum Well and Quantum Dot | 1 |
| Population Inversion | 14 |
| Laser | 13 |
| Semiconductor Laser | 2 |
| Optical Fiber Communication | 1 |
| Scanning Tunneling Microscope | 1 |
| Nuclear Magnetic Resonance | 4 |
| Magnetic Resonance Imaging | 3 |
| Molecular Spectroscopy | 1 |
| Quantum Chemistry | 4 |
| Density Functional Theory | 3 |
| Materials Design | 1 |
| Value of Quantum Technologies | 2 |

</details>

## Prerequisites

This chapter builds on concepts from:

- [Chapter 1: Experiments That Broke Classical Physics](../01-classical-physics-breaks/index.md)
- [Chapter 3: Differential Equations, Fourier Analysis, and Hamiltonian Mechanics](../03-differential-equations-fourier-hamiltonian/index.md)
- [Chapter 5: Bound States and the Harmonic Oscillator](../05-bound-states-harmonic-oscillator/index.md)
- [Chapter 6: Wave Packets, Scattering, and Tunneling](../06-wave-packets-scattering-tunneling/index.md)
- [Chapter 8: Measurement, Time Evolution, and Symmetry](../08-measurement-time-evolution-symmetry/index.md)
- [Chapter 9: Three Dimensions and the Hydrogen Atom](../09-three-dimensions-hydrogen-atom/index.md)
- [Chapter 11: Two-State Systems and Magnetic Resonance](../11-two-state-systems-magnetic-resonance/index.md)
- [Chapter 12: Identical Particles and Atomic Structure](../12-identical-particles-atomic-structure/index.md)
- [Chapter 13: Entanglement, Bell Inequalities, and Decoherence](../13-entanglement-bell-decoherence/index.md)
- [Chapter 14: Perturbation, Variational, and WKB Methods](../14-perturbation-variational-wkb/index.md)
- [Chapter 15: Transitions, Radiation, and Scattering Theory](../15-transitions-radiation-scattering/index.md)

---

!!! mascot-welcome "The Theory Goes to Work"
    ![Fermi waving welcome](../../img/mascot/welcome.png){ class="mascot-admonition-img" }
    Fellow investigators, the chip in your phone, the fiber under your street and the scanner in the hospital all run on results you have already derived. This chapter follows each machine back to its Schrödinger equation, so you can say exactly which piece of quantum mechanics is earning the money. But does the math check out?

Fifteen chapters have built a toolkit: energy levels, tunneling, spin, exchange symmetry, perturbation theory and transition rates. None of it was developed to build products, yet much of modern technology depends on it. The pattern in this chapter is always the same. A quantum calculation fixes a number, such as an energy gap, a tunneling length or a resonance frequency, and engineers then design around that number.

We start with molecules, where the oscillator and rotor give sharp spectra. We then pack atoms into solids and get bands, which leads to the semiconductor devices. Light and matter together give the laser, tunneling gives a microscope, spin gives medical imaging, and many-electron theory gives computational chemistry.

## Molecules: Rotation and Vibration

An isolated atom can change its electronic state. Bind two atoms together and the pair can also turn or stretch while remaining in the same electronic state. Chapter 15 tells us to look for a photon whose energy matches a level difference. To interpret a molecular spectrum we first need to identify which motion produced that difference.

### Molecular Rotor

A diatomic molecule turning about its center of mass is well described as a **molecular rotor**: two masses at a fixed separation \( r \), with moment of inertia \( I = \mu r^2 \), where \( \mu = m_1 m_2/(m_1+m_2) \) is the reduced mass. Its Hamiltonian is \( \hat{H} = \hat{L}^2/2I \), so the angular momentum eigenvalues of [Chapter 9](../09-three-dimensions-hydrogen-atom/index.md) give the spectrum at once:

\[ E_J = \frac{\hbar^2}{2I}J(J+1), \qquad J = 0,1,2,\ldots \]

Each level is \( (2J+1) \)-fold degenerate. A molecule with a permanent electric dipole moment can absorb radiation with \( \Delta J = +1 \).

**Example.** Carbon monoxide has a bond length of 112.8 pm and \( \mu = 6.86 \) u. The lowest transition, \( J = 0 \to 1 \), comes out near 116 GHz, or 0.48 meV. Radio astronomers use this line, observed close to 115 GHz, to map cold molecular gas. The rigid model is good to better than 1% because the bond barely stretches at low \( J \).

### Molecular Vibration

Near its minimum, the potential that binds two atoms is nearly a parabola, so **molecular vibration** is the harmonic oscillator of [Chapter 5](../05-bound-states-harmonic-oscillator/index.md) with mass \( \mu \) and frequency \( \omega = \sqrt{k/\mu} \):

\[ E_v = \left(v + \tfrac{1}{2}\right)\hbar\omega, \qquad v = 0,1,2,\ldots \]

The selection rule is \( \Delta v = \pm 1 \) in the harmonic approximation; anharmonicity permits weak overtones.

**Example.** CO absorbs in the infrared at a wavenumber of 2143 cm\(^{-1}\) (wavelength 4.67 µm). That is \( \hbar\omega = 0.266 \) eV and an effective spring constant \( k \approx 1.86 \) kN/m, typical of a stiff triple bond. Since \( \hbar\omega \) is about ten times \( kT \) at room temperature, almost every molecule sits in \( v = 0 \), while many rotational levels are occupied.

### Molecular Spectroscopy

**Molecular spectroscopy** identifies molecules and measures their structure from the frequencies they absorb, emit or scatter. The three energy scales separate cleanly, which is why different instruments see different things.

| Motion | Typical spacing | Radiation | What is learned |
|---|---|---|---|
| Rotation | 0.1 to 10 meV | Microwave, far infrared | Bond lengths, gas temperature |
| Vibration | 0.05 to 0.5 eV | Infrared | Bond stiffness, functional groups |
| Electronic | 1 to 10 eV | Visible, ultraviolet | Electronic structure |

Breath analyzers, atmospheric monitors and telescopes that read the chemistry of distant gas clouds all rest on this table. Each molecule's line pattern is a fingerprint fixed by its Hamiltonian.

## From Levels to Bands

### Energy Band

Bring two identical atoms together and each atomic level splits in two, just as the two-state systems of [Chapter 11](../11-two-state-systems-magnetic-resonance/index.md) do. Bring \( N \) atoms into a crystal and each level splits into \( N \) closely spaced levels. For macroscopic \( N \) these form a quasi-continuous **energy band**.

The simplest model is a chain of atoms spaced by \( a \), each with one orbital of energy \( E_0 \), and a coupling \( -t \) between neighbors. Try a state with amplitude \( e^{ikna} \) on atom \( n \), which is what translation symmetry demands. The Schrödinger equation on site \( n \) reads

\[ E\,e^{ikna} = E_0 e^{ikna} - t\left(e^{ik(n-1)a} + e^{ik(n+1)a}\right), \]

At site \( n \), the two neighboring amplitudes differ from the local one by factors \( e^{-ika} \) and \( e^{ika} \). Their sum relative to the local amplitude is \( 2\cos(ka) \). In phase, the neighbors contribute equally with the same sign. Half a cycle out of phase with the central site, they reverse the sign of the energy shift.

Dividing the site equation by \( e^{ikna} \) therefore gives

\[ E(k) = E_0 - 2t\cos ka. \]

The wave number runs over \( -\pi/a \lt k \le \pi/a \), and a periodic chain allows exactly \( N \) values of it. With two spin states, one band holds \( 2N \) electrons.

**Worked example.** Take \( t = 1 \) eV and \( a = 0.30 \) nm. The bandwidth is \( 4t = 4 \) eV. Near the bottom, \( \cos ka \approx 1 - (ka)^2/2 \), so \( E \approx E_0 - 2t + ta^2k^2 \). Compare this with the free-particle form \( \hbar^2 k^2/2m^* \):

\[ m^* = \frac{\hbar^2}{2ta^2} = 0.42\,m_e. \]

The electron moves through the lattice as if it had a different **effective mass** \( m^* \), set by the coupling. Strong overlap means wide bands and light carriers. A perfect periodic lattice does not scatter the electron at all; resistance comes from impurities and thermal vibrations.

### Band Gap

A range of energies with no allowed states is a **band gap**, of width \( E_g \). Gaps survive when bands formed from different atomic levels do not overlap. There is a second view from [Chapter 14](../14-perturbation-variational-wkb/index.md): treat a weak periodic potential as a perturbation on free electrons. At \( k = \pm\pi/a \) two plane waves are degenerate, the potential mixes them, and degenerate perturbation theory splits them by twice the matrix element \( |V_G| \) that couples them. The gap is Bragg reflection seen from the energy side.

A gap sets an optical threshold. A photon with \( hf \lt E_g \) cannot lift an electron across and passes through a pure crystal.

**Worked example.** The absorption edge is at \( \lambda_g = 1240 \text{ eV·nm}/E_g \).

| Material | \( E_g \) at 300 K (eV) | \( \lambda_g \) (nm) | Appearance |
|---|---|---|---|
| Germanium | 0.66 | 1880 | Opaque, metallic luster |
| Silicon | 1.12 | 1110 | Opaque, transparent in infrared |
| Gallium arsenide | 1.42 | 873 | Opaque to visible light |
| Gallium nitride | 3.4 | 365 | Clear |
| Diamond | 5.47 | 227 | Clear |

A silicon camera sensor therefore sees nothing beyond about 1.1 µm, and thermal cameras need other materials.

In silicon the highest valence state and the lowest conduction state sit at different \( k \), an **indirect gap**. In gallium arsenide they coincide, a **direct gap**. A photon carries almost no momentum, so silicon emits light poorly and gallium arsenide emits it well.

### Metals, Insulators and Semiconductors

Filling bands with electrons, subject to the exclusion principle of [Chapter 12](../12-identical-particles-atomic-structure/index.md), classifies solids. This is the division into **metals, insulators and semiconductors**.

- A **metal** has a partly filled band. Empty states lie arbitrarily close above filled ones, so any electric field shifts electrons into them.
- An **insulator** has a filled valence band, an empty conduction band and a large gap. A filled band carries no net current.
- A **semiconductor** is an insulator with a small enough gap that heat or light moves a useful number of electrons across.

An electron lifted to the conduction band leaves behind an empty state in the valence band. That vacancy moves like a positive particle called a **hole**.

**Worked example.** In a pure crystal the number of thermally excited electrons is controlled by the factor \( e^{-E_g/2kT} \). At 300 K, \( kT = 25.9 \) meV. For silicon the factor is \( 3.9\times10^{-10} \); for diamond it is \( 1.1\times10^{-46} \). A gap ratio of five becomes a carrier ratio of more than \( 10^{36} \) before prefactors. Warming germanium or silicon raises their conductivity steeply, while a metal's conductivity falls on warming because scattering increases.

#### Diagram: Band Gap and Carrier Excitation Explorer

<iframe src="../../sims/band-gap-carrier-excitation-explorer/main.html" width="100%" height="605px" scrolling="no"></iframe>

[Run the Band Gap and Carrier Excitation Explorer MicroSim Fullscreen](../../sims/band-gap-carrier-excitation-explorer/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Band Gap and Carrier Excitation Explorer</summary>
Type: microsim
**sim-id:** band-gap-carrier-excitation-explorer<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** compare<br/>
**Learning Objective:** The learner will compare the thermal excitation factor and the absorption edge of five solids from their band gaps and the temperature.

**Template:** https://github.com/dmccreary/semiconductor-physics-course/tree/main/docs/sims/energy-band-diagram-explorer<br/>

**Prerequisites:** energy band, band gap, hole, semiconductor, insulator, absorption edge (all defined above).

**Evidence of Mastery:** The learner answers four comparison questions before the values are revealed. An answer is correct when it matches the answer column below. Mastery is 3 of 4 on the first attempt.

**Misconceptions:** (1) Carrier number falls linearly with gap. (2) Insulators have no electrons. (3) A transparent crystal has a small gap.

**Instructional Rationale:** Committing to a comparison before seeing numbers exposes the belief in linear dependence, which the exponential values then contradict.

**Content:** A filled valence band, a gap and an empty conduction band for the selected material, with the factor exp(−Eg/2kT) and the absorption edge 1240/Eg in nm. Materials and gaps at 300 K: germanium 0.66 eV, silicon 1.12 eV, gallium arsenide 1.42 eV, gallium nitride 3.4 eV, diamond 5.47 eV.

| # | Question | Correct answer | Reason shown |
|---|---|---|---|
| 1 | At 300 K, which has the larger excitation factor, silicon or germanium? | Germanium | 2.9e-6 against 3.9e-10: a smaller gap wins exponentially |
| 2 | Silicon's gap is about one fifth of diamond's. Is its factor about 5 times larger, or more than 1e30 times larger? | More than 1e30 times | 3.9e-10 against 1.1e-46 |
| 3 | Which of the five materials passes all visible light (400 to 700 nm)? | Gallium nitride and diamond | Their edges, 365 nm and 227 nm, are shorter than 400 nm |
| 4 | Silicon warms from 300 K to 400 K. Does its factor rise by less than 2 times or more than 10 times? | More than 10 times | exp(−Eg/2kT) rises from 3.9e-10 to 8.8e-8 |

**Provenance:** Gap values from the chapter table under "Band Gap"; factors computed from the Rules.

**Rules:** factor = exp(−Eg/(2 k T)), k = 8.617e-5 eV/K. Edge wavelength = 1239.84/Eg nm. Temperature: min 100, max 600, step 25, default 300 K. Gaps are held fixed as temperature changes, and the sim states this simplification. The factor omits the density-of-states prefactor and is labeled "exponential factor only".

**Learner Activity:**

1. The learner selects a material and reads the gap picture.
2. The learner answers the four questions in order, then sees the computed values.
3. The learner changes temperature and watches how differently the five factors respond.

**Feedback:** Four questions, one attempt each, fixed order. Correct: "Correct" plus the reason. Incorrect: "Not quite" plus the reason. A score of n of 4 is shown.

**Starting State:** Silicon at 300 K, question 1 showing, factors hidden until answered.

**Chapter Anchors:** At 300 K silicon's factor is 3.9e-10 and diamond's is 1.1e-46. Edges: germanium 1880 nm, silicon 1110 nm, gallium arsenide 873 nm, gallium nitride 365 nm, diamond 227 nm.
</details>

!!! mascot-thinking "One Rule Sorts All Solids"
    ![Fermi thinking](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    Copper conducts and diamond does not, and the difference is not that one has electrons to spare in some vague sense. It is where the filling stops: inside a band, or exactly at the edge of a gap.

## Semiconductor Devices

### Semiconductor Doping

**Semiconductor doping** replaces a small fraction of host atoms with impurities to set the carrier density. Silicon has four bonding electrons. A phosphorus atom brings five; the extra one is weakly bound to its **donor** ion, giving **n-type** material. Boron brings three and accepts an electron from the valence band, leaving a mobile hole in **p-type** material.

The donor is a hydrogen atom in disguise, with the Coulomb force weakened by silicon's relative permittivity \( \varepsilon_r = 11.7 \) and the mass replaced by \( m^* \):

\[ E_b \approx 13.6 \text{ eV}\times\frac{m^*/m_e}{\varepsilon_r^2}. \]

With \( m^* \approx 0.26\,m_e \) this gives about 26 meV, comparable to \( kT \) at room temperature, so most donors are ionized. The measured value for phosphorus is near 45 meV: the estimate has the right scale but misses details near the impurity core.

### PN Junction

Join p-type and n-type regions and you have a **PN junction**. Electrons diffuse into the p side and holes into the n side, where they recombine. They leave a **depletion region** with exposed positive donor ions on the n side and negative acceptor ions on the p side. The field points from n to p, pushing electrons back toward n and holes toward p. At equilibrium this drift current balances the diffusion current for each carrier type, so the net current vanishes. The resulting **built-in voltage** is

\[ V_{bi} = \frac{kT}{e}\ln\frac{N_A N_D}{n_i^2}, \]

where \( N_A \) and \( N_D \) are the acceptor and donor densities and \( n_i \) is the carrier density of the pure crystal.

Forward bias (p side positive) lowers the barrier, and reverse bias raises it. The fraction of carriers able to cross follows a Boltzmann factor, which gives the ideal diode law:

\[ I = I_s\left(e^{eV/kT} - 1\right). \]

**Example.** For silicon with \( N_A = 10^{16} \), \( N_D = 10^{17} \) and \( n_i \approx 10^{10} \) cm\(^{-3}\), \( V_{bi} = 0.77 \) V. Each extra 60 mV of forward bias multiplies the current by about ten, while reverse bias leaks only \( I_s \). That one-way behavior turns alternating current into direct current.

#### Diagram: PN Junction Bias Predictor

<iframe src="../../sims/pn-junction-bias-predictor/main.html" width="100%" height="566px" scrolling="no"></iframe>

[Run the PN Junction Bias Predictor MicroSim Fullscreen](../../sims/pn-junction-bias-predictor/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>PN Junction Bias Predictor</summary>
Type: microsim
**sim-id:** pn-junction-bias-predictor<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** calculate<br/>
**Learning Objective:** The learner will calculate how the ideal diode current changes with bias voltage, to the correct power of ten.

**Template:** https://github.com/dmccreary/semiconductor-physics-course/tree/main/docs/sims/pn-junction<br/>

**Prerequisites:** n-type, p-type, hole, depletion region, forward and reverse bias, ideal diode law (all defined above).

**Evidence of Mastery:** For three challenges the learner picks the power of ten of the current before it is revealed. Mastery is 3 of 3 correct.

**Misconceptions:** (1) A diode obeys Ohm's law. (2) Reverse bias gives a current equal and opposite to forward bias. (3) Current begins abruptly at a threshold voltage.

**Instructional Rationale:** Predicting an order of magnitude forces the learner to use the exponential, and the answer cannot be read from a linear intuition.

**Content:** A junction showing p region, n region, depletion region and a barrier that lowers or raises with bias, plus the current value. Ideal diode with saturation current 1.0 pA at 300 K, labeled "illustrative". Challenges:

| # | Bias | Correct choice | Feedback |
|---|---|---|---|
| 1 | +0.30 V | about 100 nA | exp(0.30/0.02585) = 1.1e5, times 1 pA is about 110 nA |
| 2 | +0.60 V | about 10 mA | Doubling the voltage squares the exponential: about 12 mA |
| 3 | −0.50 V | about 1 pA, reversed | The exponential vanishes and only −Is remains |

Choices offered for each challenge: about 1 pA, about 100 nA, about 10 mA, about 1 A.

**Provenance:** Ideal diode law from the section "PN Junction"; the saturation current is illustrative.

**Rules:** I = Is (exp(V/VT) − 1), VT = 0.02585 V, Is = 1.0e-12 A. Voltage: min −0.50, max 0.70, step 0.05, default 0.00 V. Series resistance and breakdown are omitted, and the sim says so.

**Learner Activity:**

1. The learner answers challenge 1 and sees the barrier move and the current appear.
2. The learner repeats for challenges 2 and 3.
3. The learner then varies the voltage freely and notices that 60 mV steps multiply the current by about ten.

**Feedback:** Three challenges, one attempt each. The feedback column is shown after each answer, preceded by "Correct" or "Not quite".

**Starting State:** Zero bias, zero current, challenge 1 asking "What current flows at +0.30 V?"

**Chapter Anchors:** Each extra 60 mV of forward bias multiplies the current by about ten.
</details>

### Transistor

A **transistor** is a three-terminal device in which one signal controls another current, so it can amplify or switch. In the field-effect transistor used in digital logic, a **gate** electrode sits over a thin insulating layer above a silicon channel between source and drain. Gate voltage bends the bands and sets the height of the barrier that electrons must cross.

Because carriers cross that barrier with Boltzmann probability, the current below threshold can fall no faster than a factor of ten per \( (kT/e)\ln 10 \approx 60 \) mV of gate voltage at 300 K. This limit comes from statistical mechanics plus band structure, and it is one reason supply voltages have stopped falling quickly. As channels shrink to a few tens of atoms, electrons also tunnel where they should not.

### Flash Memory

**Flash memory** stores bits as charge trapped on a layer completely surrounded by insulator, called a **floating gate** (or a charge-trap layer). The stored charge shifts the voltage at which the transistor turns on. No power is needed to keep it.

Writing and erasing push electrons through the oxide by tunneling. The electron mass and an oxide barrier of about \( \Phi = 3.1 \) eV give a decay constant \( \kappa = \sqrt{2m_e\Phi}/\hbar = 9.0 \) nm\(^{-1}\), so direct transmission through 8 nm is about \( e^{-2\kappa d} = e^{-144} \). The charge stays put. A field of \( F = 10^9 \) V/m tilts the barrier into a triangle only about 3 nm thick. The WKB result of [Chapter 14](../14-perturbation-variational-wkb/index.md) for that shape is

\[ T \approx \exp\left(-\frac{4\sqrt{2m}\,\Phi^{3/2}}{3\hbar e F}\right) = e^{-37} \]

with the free-electron mass, larger than \( e^{-144} \) by a factor of about \( 10^{46} \). This is **Fowler-Nordheim tunneling**. The exact number depends on the effective mass in the oxide, but the on-off contrast is the point.

### Tunnel Diode

A **tunnel diode**, first made by Leo Esaki in the late 1950s, is a PN junction doped so heavily that the depletion region is only about 10 nm wide. At small forward bias, electrons tunnel from filled states on the n side into empty states of the same energy on the p side. More bias pulls those two sets of states out of alignment, and the current *falls*. This region of **negative differential resistance** can sustain very fast oscillations. The device is a niche product today, but it was early, direct evidence of tunneling in solids.

### Light-Emitting Diode

In a forward-biased junction of direct-gap material, injected electrons and holes recombine and emit photons with \( hf \approx E_g \). This is a **light-emitting diode** (LED). The color is chosen by choosing the alloy: \( \lambda \approx 1240/E_g \) nm with \( E_g \) in eV, so 2.7 eV gives blue light near 460 nm. Efficient blue LEDs, built from gallium nitride alloys, completed the set needed for white lighting and earned the 2014 Nobel Prize in Physics for Isamu Akasaki, Hiroshi Amano and Shuji Nakamura. Because the photon energy comes from a transition rather than from a hot filament, little power is wasted as infrared.

### Solar Cell

A **solar cell** is an LED run backward. A photon with \( hf \ge E_g \) creates an electron-hole pair, and the junction's field separates the two before they recombine. The gap sets a trade-off: a small gap absorbs more photons but keeps only \( E_g \) from each, the excess becoming heat; a large gap keeps more per photon but misses most of the spectrum. Shockley and Queisser showed that this balance, together with unavoidable radiative recombination, limits a single-junction cell in unfocused sunlight to about one third efficiency. Stacking junctions with different gaps raises the limit at higher cost.

### Quantum Well and Quantum Dot

Sandwich a thin layer of small-gap semiconductor between larger-gap layers and carriers are confined in one direction: a **quantum well**. Confine them in all three and you have a **quantum dot**. Either way the particle-in-a-box energies add to the gap, so *size* becomes a design variable. For a spherical dot of radius \( R \),

\[ E(R) \approx E_g + \frac{\hbar^2\pi^2}{2\mu R^2}, \qquad \frac{1}{\mu} = \frac{1}{m_e^*} + \frac{1}{m_h^*}. \]

For cadmium selenide (\( E_g = 1.74 \) eV, \( \mu \approx 0.10\,m_e \)), a radius of 3 nm gives about 2.15 eV (orange-yellow) and 2.5 nm gives about 2.34 eV (green). The estimate omits the electron-hole attraction and treats the wall as infinite, so real dots differ, but the trend is how dot-based displays tune color.

!!! mascot-tip "Scale With One Over L Squared"
    ![Fermi giving a tip](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    To estimate a confinement energy fast, remember that an electron of free mass in a 1 nm box has a ground energy of about 0.38 eV. Divide by the effective mass ratio and by the width in nanometers squared.

## Light: Inversion and Lasers

An LED shows that a junction can emit photons. Now send a weak beam through the emitting material. Some photons are absorbed and others stimulate emission into the beam. To build a laser we need the beam to gain enough power on each trip through the material to make up for losses in the cavity.

### Population Inversion

[Chapter 15](../15-transitions-radiation-scattering/index.md) showed that radiation drives absorption and **stimulated emission** between two levels with equal rate coefficients (for equal degeneracies), and that excited states also decay by **spontaneous emission**. A beam passing through atoms with \( N_1 \) in the lower state and \( N_2 \) in the upper therefore grows only if \( N_2 \gt N_1 \). That non-equilibrium condition is **population inversion**.

Heating cannot produce it. In thermal equilibrium \( N_2/N_1 = e^{-hf/kT} \lt 1 \) at every temperature.

**Worked example.** For a 2.0 eV transition at 300 K, \( hf/kT = 77 \), so \( N_2/N_1 = 2.5\times10^{-34} \). A mole of atoms would have no thermally excited member. Inversion needs a **pump** and at least three levels:

- **Three-level scheme:** pump from the ground state to a high level, which decays quickly to a long-lived upper laser level. The lower laser level is the ground state, so more than half of all atoms must be lifted.
- **Four-level scheme:** the lower laser level lies above the ground state and empties quickly. It is nearly vacant, so even a small upper population is an inversion.

A strong pump on a plain two-level system only approaches \( N_2 = N_1 \), since it stimulates downward as fast as upward.

### Laser

A **laser** (light amplification by stimulated emission of radiation) places an inverted medium between two mirrors. A stimulated photon joins the same mode as the one that stimulated it, with the same frequency, direction, polarization and phase. Each round trip amplifies the mode, and the output leaks through one mirror.

Oscillation starts when round-trip gain exceeds round-trip loss. With mirror reflectivities \( R_1, R_2 \), cavity length \( L \), gain per unit length \( g \) and internal loss \( \alpha \), the **threshold condition** is

\[ R_1R_2\,e^{2(g-\alpha)L} = 1 \quad\Rightarrow\quad g_{th} = \alpha + \frac{1}{2L}\ln\frac{1}{R_1R_2}. \]

**Worked example.** A helium-neon tube with \( L = 0.30 \) m, \( R_1 = 0.999 \), \( R_2 = 0.99 \) and no internal loss needs \( g_{th} = 0.018 \) m\(^{-1}\), a gain of under 2% per meter. The mirrors also allow only standing waves, spaced in frequency by \( c/2L = 500 \) MHz. A few such modes fit under the atomic line, which is why the output is so nearly a single color.

#### Diagram: Laser Threshold Explorer

<iframe src="../../sims/laser-cavity-threshold-explorer/main.html" width="100%" height="607px" scrolling="no"></iframe>

[Run the Laser Threshold Explorer MicroSim Fullscreen](../../sims/laser-cavity-threshold-explorer/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Laser Threshold Explorer</summary>
Type: microsim
**sim-id:** laser-cavity-threshold-explorer<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** calculate<br/>
**Learning Objective:** The learner will calculate the threshold gain of a laser cavity from its mirror reflectivities, length and internal loss.

**Prerequisites:** stimulated emission, population inversion, gain, mirror reflectivity, threshold condition (all defined above).

**Evidence of Mastery:** For three cavities the learner enters a threshold gain before testing it. A value is correct within 0.002 per meter. Mastery is 3 of 3.

**Misconceptions:** (1) Any inversion at all produces a laser beam. (2) A better output mirror always gives more output. (3) Threshold does not depend on internal loss.

**Instructional Rationale:** The learner must compute the balance of gain and loss, then sees the intracavity light grow or die according to that number.

**Content:** Two mirrors, a gain medium, and light intensity tracked over successive round trips, with the round-trip factor shown. Cavity length 0.30 m and R1 = 0.999 in all challenges.

| # | R2 | Internal loss (per m) | Threshold gain (per m) |
|---|---|---|---|
| 1 | 0.990 | 0.000 | 0.018 |
| 2 | 0.950 | 0.000 | 0.087 |
| 3 | 0.990 | 0.005 | 0.023 |

**Provenance:** Threshold formula and the first case from the section "Laser"; cases 2 and 3 computed from the Rules.

**Rules:** Round-trip factor F = R1 R2 exp(2 (g − α) L). Intensity after n trips = F^n. The laser is "above threshold" when F > 1. Gain g: min 0.000, max 0.120, step 0.001, default 0.010 per m. R2: min 0.900, max 0.999, step 0.001, default 0.990. Loss α: min 0.000, max 0.010, step 0.001, default 0.000 per m. Growth without limit is shown as saturating, with a note that real gain falls as inversion is used up.

**Learner Activity:**

1. The learner types a threshold gain for cavity 1 and presses Check.
2. The learner sets the gain just below and just above threshold and watches the intensity over round trips.
3. The learner repeats for cavities 2 and 3, then explores freely.

**Feedback:** Two attempts per cavity. Correct: "Correct: threshold is <value> per m." Incorrect: "Set the round-trip factor to 1 and solve: g = α + ln(1/(R1 R2)) / (2L)." The value is revealed after the second miss. A score of n of 3 is shown.

**Starting State:** Cavity 1 with gain 0.010 per m, intensity decaying, asking "How much gain is needed to sustain the light?"

**Chapter Anchors:** For L = 0.30 m, R1 = 0.999, R2 = 0.99 and zero loss, the threshold is 0.018 per meter.
</details>

### Semiconductor Laser

A **semiconductor laser** is a heavily forward-biased diode whose injection current is the pump. A thin quantum well traps electrons and holes together so inversion is reached at low current, and the cleaved crystal faces can act as mirrors. With 32% reflectivity per face and a 300 µm chip, the formula above gives \( g_{th} \approx 38 \) cm\(^{-1}\): the mirrors are poor, but the gain is thousands of times that of a gas. Millions of these sand-grain-sized devices are the light sources of fiber networks, barcode readers and laser printers.

### Optical Fiber Communication

**Optical fiber communication** sends pulses of laser light along glass fibers, guided by total internal reflection in a high-index core. Photodiodes, which are solar cells optimized for speed, turn the pulses back into current. The transmission wavelength near 1550 nm is chosen where glass absorbs and scatters least. Corning's product sheet for its SMF-28 Ultra fiber, issued in July 2025, specifies a maximum attenuation of 0.18 dB/km at 1550 nm ([Corning PI1424](https://www.corning.com/media/worldwide/coc/documents/Fiber/product-information-sheets/PI-1424-AEN.pdf)). Over 100 km that is 18 dB, so at least 1.6% of the light arrives. Erbium-doped fiber amplifiers, themselves inverted three-level media, restore the signal without converting it to electricity.

## Tunneling and Spin as Instruments

### Scanning Tunneling Microscope

A **scanning tunneling microscope** (STM), invented by Gerd Binnig and Heinrich Rohrer in the early 1980s, holds a sharp metal tip less than a nanometer above a conducting surface. A small voltage drives a tunneling current across the vacuum gap \( d \):

\[ I \propto e^{-2\kappa d}, \qquad \kappa = \frac{\sqrt{2m_e\phi}}{\hbar}, \]

with \( \phi \) the work function. For \( \phi = 4.5 \) eV, \( \kappa = 10.9 \) nm\(^{-1}\), so moving the tip 0.1 nm farther away cuts the current by a factor of about 8.8. A feedback loop raises and lowers the tip to hold the current fixed, and the recorded height traces the surface. A 2% stability in current corresponds to a height change under 1 pm in this ideal model. The extreme sensitivity of tunneling, a nuisance in a transistor, is here the whole instrument.

#### Diagram: Scanning Tunneling Microscope Line Scan

<iframe src="../../sims/stm-constant-current-line-scan/main.html" width="100%" height="612px" scrolling="no"></iframe>

[Run the Scanning Tunneling Microscope Line Scan MicroSim Fullscreen](../../sims/stm-constant-current-line-scan/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Scanning Tunneling Microscope Line Scan</summary>
Type: microsim
**sim-id:** stm-constant-current-line-scan<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Understand<br/>
**Bloom Verb:** interpret<br/>
**Learning Objective:** The learner will interpret an STM trace, in both constant-height and constant-current modes, as information about surface height.

**Prerequisites:** tunneling, work function, decay constant, feedback loop (defined above and in Chapter 6).

**Evidence of Mastery:** Shown a current trace or a height trace from a hidden surface, the learner picks which of three surface profiles produced it. Mastery is 3 of 4 correct.

**Misconceptions:** (1) The tip touches the atoms. (2) Current varies in proportion to gap. (3) The STM sees nuclei rather than electron states near the surface.

**Instructional Rationale:** Matching a signal to its source requires the learner to invert the exponential relation, which shows understanding beyond recall.

**Content:** A tip above a row of bumps, the current trace and the tip-height trace. Three candidate profiles, all with atom spacing 0.30 nm: A, ten equal bumps of height 0.05 nm; B, the same with bump 5 missing; C, the same with bump 5 raised to 0.10 nm. Four rounds use profiles B (constant current), C (constant height), A (constant current) and B (constant height).

**Provenance:** The surfaces are synthetic and labeled "synthetic". The current law is from the section "Scanning Tunneling Microscope".

**Rules:** I = I0 exp(−2κ(d − d0)), I0 = 1.0 nA, d0 = 0.50 nm, κ = 10.9 per nm. Surface height between bumps follows a raised cosine. Constant height: tip fixed 0.55 nm above the flat baseline; d is tip height minus local surface height. Constant current: tip height = surface height + 0.50 nm.

**Learner Activity:**

1. The learner scans a visible practice surface in each mode and notes that a 0.05 nm bump changes the constant-height current by a factor of about 3.
2. For each round the surface is hidden, the trace is drawn, and the learner picks A, B or C.
3. The surface is then revealed under the trace.

**Feedback:** Four rounds in fixed order, one attempt. Correct: "Correct: profile <letter>." Incorrect: "Look at position 5. In constant-height mode less current means a larger gap, so a lower surface; in constant-current mode a lower tip means a lower surface." A score of n of 4 is shown.

**Starting State:** Practice surface A in constant-current mode, tip at the left, asking "What does the tip's height record?"

**Chapter Anchors:** κ = 10.9 per nm; a 0.1 nm increase in gap cuts current by a factor of about 8.8.
</details>

### Nuclear Magnetic Resonance

**Nuclear magnetic resonance** (NMR) is the Rabi problem of [Chapter 11](../11-two-state-systems-magnetic-resonance/index.md) applied to nuclear spins. A spin-half nucleus in a field \( B_0 \) has two levels separated by \( \hbar\gamma B_0 \), where \( \gamma \) is the gyromagnetic ratio. A radio-frequency field at the **Larmor frequency** \( f = \gamma B_0/2\pi \) rotates the spins, and their precession then induces a voltage in a coil.

**Example.** For protons \( \gamma/2\pi = 42.58 \) MHz/T, so at 3 T the resonance is at 127.7 MHz. The two levels are nearly equally populated: at body temperature the fractional excess is about \( 1\times10^{-5} \). The signal exists only because a cubic millimeter of water holds nearly \( 10^{20} \) protons. Electrons around each nucleus shift its frequency by parts per million, and chemists read molecular structure from these **chemical shifts**.

### Magnetic Resonance Imaging

**Magnetic resonance imaging** (MRI) adds a field gradient \( G \) so that the resonance frequency depends on position, \( f(x) = (\gamma/2\pi)(B_0 + Gx) \). A Fourier transform of the received signal, the tool of [Chapter 3](../03-differential-equations-fourier-hamiltonian/index.md), then sorts signal by location.

With a gradient along \( x \), two points with the same \( x \) coordinate have the same resonance frequency. A single frequency spectrum therefore combines signals from many locations. Additional gradients encode the other coordinates, allowing the scanner to separate contributions that overlap in the first readout.

**Example.** A gradient of 10 mT/m shifts the proton frequency by 425.8 Hz per millimeter. Contrast between tissues comes mostly from two relaxation times: \( T_1 \), for spins to return to equilibrium, and \( T_2 \), for their phases to scramble. These are decoherence times of the kind introduced in [Chapter 13](../13-entanglement-bell-decoherence/index.md). MRI uses no ionizing radiation; the price is a large superconducting magnet.

#### Diagram: MRI Gradient Position Decoder

<iframe src="../../sims/mri-gradient-position-decoder/main.html" width="100%" height="583px" scrolling="no"></iframe>

[Run the MRI Gradient Position Decoder MicroSim Fullscreen](../../sims/mri-gradient-position-decoder/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>MRI Gradient Position Decoder</summary>
Type: microsim
**sim-id:** mri-gradient-position-decoder<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** calculate<br/>
**Learning Objective:** The learner will calculate the position of a water sample from its resonance frequency offset in a known field gradient.

**Prerequisites:** Larmor frequency, gradient, Fourier transform, spectrum (defined above and in Chapter 3).

**Evidence of Mastery:** For three hidden samples the learner reads the spectrum and enters each position. An answer is correct within 1 mm. Mastery is all positions correct.

**Misconceptions:** (1) The scanner aims radio waves at one spot. (2) Peak height gives position. (3) A stronger gradient moves the sample.

**Instructional Rationale:** Decoding position from frequency is the central idea of imaging, and calculating it makes the mapping explicit.

**Content:** A line from −100 mm to +100 mm holding small water samples, and a spectrum of signal against frequency offset from 127.73 MHz. Challenge sets, positions in mm with relative amounts: set 1: (+20, 1); set 2: (−50, 1), (+30, 2); set 3: (−80, 2), (0, 1), (+60, 1).

**Provenance:** Synthetic positions, labeled "synthetic". Gyromagnetic ratio and gradient example from the section "Magnetic Resonance Imaging".

**Rules:** Offset in Hz = 42.577e6 x G x position, with G in T/m and position in m. G: min 5, max 30, step 5, default 10 mT/m. B0 = 3.0 T. Peak height is proportional to amount. Peaks have a small fixed width. At 10 mT/m the offset is 425.8 Hz per mm.

**Learner Activity:**

1. In practice mode the learner drags one sample and watches its peak move.
2. The learner changes the gradient and sees the peaks spread or close up while samples stay put.
3. In the three challenges the samples are hidden; the learner enters positions and amounts are shown after checking.

**Feedback:** Three sets in order, two attempts each. Correct: "Correct." Incorrect: "Divide the offset by 425.8 Hz per mm times (G / 10 mT/m); the sign gives the side." Positions are revealed after the second miss. The count of sets solved is shown.

**Starting State:** One visible sample at 0 mm with its peak at zero offset, asking "How will the peak move if the sample moves right?"

**Chapter Anchors:** At 3 T the proton frequency is 127.7 MHz; a 10 mT/m gradient gives 425.8 Hz per mm.
</details>

## Computing Molecules and Materials

We used a band gap to estimate the color of an LED. A designer faces the reverse problem. Which combination of atoms might produce the desired gap? To compare materials before making samples, we need a practical way to estimate the energies of many interacting electrons.

### Quantum Chemistry

**Quantum chemistry** solves the many-electron Schrödinger equation to predict molecular structure, energies and reaction rates. The Born-Oppenheimer approximation holds the heavy nuclei fixed while solving for the electrons, giving an energy surface on which the nuclei then move.

The difficulty is dimensional. Distributing 25 spin-up and 25 spin-down electrons among 50 spatial orbitals allows \( \binom{50}{25}^2 \approx 1.6\times10^{28} \) determinants. No computer stores that, so chemists use controlled approximations built on the variational principle and perturbation theory. These work very well for most stable molecules and struggle when many configurations contribute comparably, a regime called **strong correlation**. [Chapter 20](../20-economics-of-quantum-computing/index.md) examines the claim that quantum computers will take over there.

### Density Functional Theory

**Density functional theory** (DFT) replaces the wavefunction of \( 3N \) coordinates with the electron density \( n(\mathbf{r}) \), a function of three. Hohenberg and Kohn proved in 1964 that the ground-state energy is determined by the density. Kohn and Sham then showed how to compute it using fictitious non-interacting electrons moving in an effective potential, solved self-consistently. The theorem is exact, but one term, the **exchange-correlation functional**, is unknown and must be approximated. DFT routinely handles hundreds to thousands of atoms on ordinary clusters. It can badly misjudge band gaps and strongly correlated solids, so its results are checked against experiment.

### Materials Design

**Materials design** uses these calculations to screen candidate compounds before anyone makes them. A typical study computes formation energy, band gap or ion migration barrier for thousands of structures, then sends a short list to the laboratory. Battery electrodes, catalysts, magnets and LED phosphors are all studied this way. Computation narrows the search; synthesis and measurement still decide. A predicted crystal that cannot be grown, or that degrades in air, is not a material.

!!! mascot-warning "Approximate Is Not Useless"
    ![Fermi warning you](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    It is tempting to argue that because exact many-electron solutions are intractable, classical computers cannot do chemistry. They do it every day, so judge any new method against the best approximate one, on the quantity somebody needs, at the accuracy they need.

## The Value of Quantum Technologies

The **value of quantum technologies** is the difference they make to what people can do, net of what they cost. The devices in this chapter pass that test in the plainest way: they are bought repeatedly, by customers who do not care that the explanation is quantum mechanical. The Semiconductor Industry Association reported worldwide semiconductor sales of 791.7 billion US dollars for 2025, as relayed by [DQ India on 12 February 2026](https://www.dqindia.com/esdm/global-annual-semiconductor-sales-increase-256-to-7917-billion-in-2025-11097609). Not all of that value can be credited to physics, which shares it with a great deal of engineering and manufacturing.

These technologies are sometimes called the **first quantum revolution**. They exploit quantization, tunneling and spin in enormous numbers of particles. Proposals for a **second** one control individual quantum states and entanglement. The newer proposals do not inherit the commercial record of the older ones merely by sharing the word "quantum". Each needs its own evidence, which is the task of the last four chapters.

## Key Takeaways

- Rotor and oscillator energies give molecules their microwave and infrared fingerprints.
- Periodic lattices turn atomic levels into bands; where the filling stops decides whether a solid conducts.
- Doping, junctions and gate fields control carriers, and tunneling both stores bits in flash memory and images atoms.
- Lasers need population inversion and gain above the threshold set by cavity losses.
- MRI is spin precession plus a gradient plus a Fourier transform.
- Computational chemistry is powerful and approximate, and its approximations are the baseline for any competitor.
- Commercial success of established quantum devices is evidence about those devices, not about every technology labeled quantum.

!!! mascot-celebration "Physics on the Payroll"
    ![Fermi celebrating](../../img/mascot/celebration.png){ class="mascot-admonition-img" }
    You can now trace a transistor, a flash cell, a laser, an STM and an MRI scanner back to the specific result that makes each work. That is a claim you can defend with a calculation, which is the best kind.

[Next: Quantum Sensing: Limits and Methods](../17-quantum-sensing-limits-methods/index.md)

[See Annotated References](./references.md)
