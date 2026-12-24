---
title: "Experiments That Broke Classical Physics"
description: "The experiments that classical physics cannot explain, from blackbody radiation to single-photon interference, with 18 interactive MicroSims."
generated_by: claude skill chapter-content-generator
date: "2026-12-23 17:13:35"
version: 1.11
---

# Experiments That Broke Classical Physics

## Summary

Why does a hot object glow across a broad range of colors while hydrogen gas emits sharp lines? How can opening a second slit make one spot on a screen go dark? In this chapter you will compare classical predictions with measurements, use energy differences to predict the color of light, and calculate where individual particles are likely to land.

## Concepts Covered

<details markdown="1">
<summary>23 concepts and their impact scores</summary>

| Concept | Concept Impact Score |
|---------|-----------------------|
| Classical Mechanics | 3438 |
| Electromagnetic Waves | 340521 |
| Classical Wave Interference | 80692 |
| Blackbody Radiation | 129500 |
| Ultraviolet Catastrophe | 129484 |
| Planck Quantization | 129483 |
| Planck Constant | 129482 |
| Photoelectric Effect | 129468 |
| Photon | 91846 |
| Compton Scattering | 1 |
| Atomic Spectral Lines | 15 |
| Rutherford Atomic Model | 15 |
| Classical Atomic Instability | 14 |
| Bohr Model | 13 |
| Franck-Hertz Experiment | 1 |
| De Broglie Wavelength | 70297 |
| Electron Diffraction | 59154 |
| Two-Slit Experiment | 59153 |
| Wave-Particle Duality | 37620 |
| Single-Photon Interference | 21537 |
| Mach-Zehnder Interferometer | 21534 |
| Which-Path Information | 21532 |
| Interaction-Free Measurement | 1 |

</details>

## Prerequisites

This chapter assumes only the prerequisites listed in the [course description](../../course-description.md).

---

!!! mascot-welcome "Meet Your Investigator"
    ![Fermi waving welcome](../../img/mascot/welcome.png){ class="mascot-admonition-img" }
    Hello, fellow investigators. I'm Fermi, a ferret who will not accept a claim until the evidence has been sniffed from both ends, and in this chapter the evidence dismantles two centuries of confident physics. But does the math check out? Here is when you will see me:

    1. **Welcome:** I open a chapter and say why it is worth your time.
    2. **Think:** I mark an idea that changes how you picture nature.
    3. **Tip:** I offer a shortcut or a sanity check.
    4. **Warning:** I flag a mistake that is easy to make.
    5. **Encourage:** I show up when the going is hard.
    6. **Celebrate:** I name what you have mastered.

    If I'm not doing one of those six things, I'm not in the chapter.

Quantum mechanics was not invented because someone wanted a stranger theory. It was forced on physicists by measurements that the existing theory could not reproduce, however cleverly it was applied. This chapter walks through those measurements in the order the logic requires. For each one, ask two questions: what did classical physics predict, and what exactly does the observation rule out?

Most sections end in a simulation. Each one asks you to commit to a prediction before you touch a control. Do it, because a wrong prediction that you have written down teaches more than a correct answer you merely read.

## The Classical Picture

### Classical Mechanics

**Classical mechanics** is the theory of motion built on Newton's laws and their later reformulations by Lagrange and Hamilton. Its central claim is that the **state** of a particle is a position \( x \) together with a momentum \( p = mv \). Given the state at one instant and the forces acting, the equation

\[ \frac{dp}{dt} = -\frac{dV}{dx} \]

fixes the state at every later instant, where \( V(x) \) is the potential energy. Nothing in the theory limits how precisely \( x \) and \( p \) may be known together, and energy can take any value allowed by the initial conditions.

The plane whose axes are \( x \) and \( p \) is called **phase space**. A state is one point in it, and the motion is a curve through it. This picture will matter later, because quantum mechanics replaces the sharp point with something that cannot be squeezed to a point at all.

#### Diagram: A Point in Phase Space

<iframe src="../../sims/phase-space-point/main.html" width="100%" height="444px" scrolling="no"></iframe>

[Run the A Point in Phase Space MicroSim Fullscreen](../../sims/phase-space-point/main.html){ .md-button .md-button--primary }

The blue point is one state. Imagine a mass passing through the center of its swing twice, once going right and once going left. Both times \( x = 0 \), but the sign of \( p \) tells you which way it will move next. What shape would a mass on a spring generate?

**Worked example.** A mass \( m = 1 \) kg sits on a spring with constant \( k = 4 \) N/m and is released from rest at \( x = A = 1 \) m. The angular frequency is \( \omega = \sqrt{k/m} = 2 \) rad/s, so \( x(t) = A\cos\omega t \) and \( p(t) = -m\omega A \sin\omega t \). The total energy

\[ E = \frac{p^2}{2m} + \frac{1}{2}kx^2 = \frac{1}{2}kA^2 = 2 \text{ J} \]

is constant, so the point \( (x, p) \) travels around an ellipse with semi-axes 1 m and 2 kg·m/s. Double the amplitude and the energy becomes 8 J. You could also choose any amplitude in between. The classical spring can store every energy from 2 J to 8 J without skipping a single value.

#### Diagram: Classical Oscillator and Phase Space

<iframe src="../../sims/phase-space-explorer/main.html" width="100%" height="554px" scrolling="no"></iframe>

[Run the Classical Oscillator and Phase Space MicroSim Fullscreen](../../sims/phase-space-explorer/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Classical Oscillator and Phase Space</summary>
Type: microsim
**sim-id:** phase-space-explorer<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** calculate<br/>
**Learning Objective:** The learner will calculate how position, momentum and energy of a classical oscillator depend on amplitude and stiffness.

**Predict first:** If you double the amplitude, what happens to the total energy?

**Try this:** Press Start and change the amplitude and spring constant while watching the ellipse.

**Model and limits:** Ideal frictionless mass of 1 kg on a spring.
</details>

Classical mechanics remains spectacularly good. It guides spacecraft and designs bridges. The failures in this chapter appear when the objects are atomic in size or when light exchanges energy with matter.

### Electromagnetic Waves

The second pillar of classical physics is Maxwell's theory of electricity and magnetism. Its equations predict that oscillating electric and magnetic fields sustain one another and travel through vacuum as **electromagnetic waves** at speed \( c = 2.998 \times 10^8 \) m/s. Light, radio, infrared, ultraviolet and X-rays are the same phenomenon at different frequencies.

A plane wave traveling in the \( z \) direction can be written

\[ E_x(z,t) = E_0 \cos(kz - \omega t), \]

where \( E_0 \) is the maximum electric field strength (the amplitude), \( k = 2\pi/\lambda \) is the wave number, \( \lambda \) is the wavelength, and \( \omega = 2\pi f \) is the angular frequency. Wavelength and frequency are locked together by \( c = \lambda f \). The magnetic field is perpendicular both to the electric field and to the direction of travel.

The angle \( kz-\omega t \) is the **phase**. It tells you where the field is in its cycle. At a fixed time, moving one wavelength along the beam advances the phase by \( 2\pi \) radians, a full turn. Moving half a wavelength changes a crest into a trough.

Two properties will help us predict what a detector measures.

- **Energy is continuous.** Intensity measures the power crossing a unit area perpendicular to the beam. For this wave, the average intensity is \( I = \tfrac{1}{2}\epsilon_0 c E_0^2 \). Here \( \epsilon_0 \) is the vacuum permittivity. Halving the amplitude reduces the intensity to one quarter.
- **Waves add.** Maxwell's equations are linear, so the sum of two solutions is a solution. This is **superposition**, and it is why waves interfere.

**Worked example.** Green light has \( \lambda = 550 \) nm, so \( f = c/\lambda = 5.45 \times 10^{14} \) Hz. A beam of intensity \( 100 \text{ W/m}^2 \) then has \( E_0 = \sqrt{2I/(\epsilon_0 c)} \approx 275 \) V/m. Classically, the frequency sets the color and the amplitude sets the brightness, and the two are independent. The photoelectric effect will show that this division of labor is incomplete.

#### Diagram: Electromagnetic Wave Explorer

<iframe src="../../sims/electromagnetic-wave-explorer/main.html" width="100%" height="534px" scrolling="no"></iframe>

[Run the Electromagnetic Wave Explorer MicroSim Fullscreen](../../sims/electromagnetic-wave-explorer/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Electromagnetic Wave Explorer</summary>
Type: microsim
**sim-id:** electromagnetic-wave-explorer<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Understand<br/>
**Bloom Verb:** explain<br/>
**Learning Objective:** The learner will explain how wavelength, frequency and field directions are related in a light wave.

**Predict first:** Green light has a shorter wavelength than red light. How do their frequencies compare?

**Try this:** Press Start and vary the wavelength and amplitude.

**Model and limits:** Schematic plane wave. The B field is drawn slanted to suggest the third dimension; lengths are not to scale.
</details>

Maxwell's theory is not wrong for radio antennas or optical fibers. What fails is its assumption about how that energy is handed to atoms.

### Classical Wave Interference

When two waves occupy the same place, their fields add. If crest meets crest, the result is large, which is **constructive interference**. When a crest meets a trough, the fields oppose each other. This **destructive interference** gives complete cancellation if the amplitudes are equal and the fields point in opposite directions. For two sources with the same polarization that oscillate in step, the outcome at a point depends only on the difference of the two path lengths, \( \Delta = r_2 - r_1 \):

- Constructive when \( \Delta = n\lambda \) for an integer \( n \).
- Destructive when \( \Delta = (n + \tfrac12)\lambda \).

Intensity is proportional to the square of the total field, not the sum of the separate squares. For two equal waves with phase difference \( \delta = 2\pi\Delta/\lambda \),

\[ I = 4 I_1 \cos^2\!\left(\frac{\delta}{2}\right). \]

The result ranges from zero to four times the single-source intensity, and it averages to \( 2I_1 \). Energy is not created or destroyed; it is redistributed.

**Worked example.** Two slits separated by \( d = 0.10 \) mm are lit by 500 nm light, and a screen stands \( L = 1.0 \) m away. Let \( y \) measure distance along the screen from its center. Near the center, \( \Delta \approx d\,y/L \), so bright fringes are spaced by \( \lambda L / d = 5.0 \) mm. Fringes you can measure with a ruler reveal a wavelength ten thousand times smaller. That leverage is why interferometers are the most sensitive measuring instruments ever built.

#### Diagram: Two-Source Wave Interference

<iframe src="../../sims/two-source-interference/main.html" width="100%" height="594px" scrolling="no"></iframe>

[Run the Two-Source Wave Interference MicroSim Fullscreen](../../sims/two-source-interference/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Two-Source Wave Interference</summary>
Type: microsim
**sim-id:** two-source-interference<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** compare<br/>
**Learning Objective:** The learner will compare the intensity at a point with the difference of its two path lengths.

**Predict first:** At a point where the two path lengths differ by half a wavelength, what do you see?

**Try this:** Move the detector to bright and dark places and read the path difference.

**Model and limits:** Equal-amplitude point sources; the fall-off of amplitude with distance is ignored. Lengths are in screen units.
</details>

!!! mascot-thinking "Add First, Then Square"
    ![Fermi thinking](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    Notice the order of operations: add the fields, then square. Quantum mechanics keeps exactly this rule and changes only what is being added, so if you hold on to one classical idea, hold on to that one.

## Light Delivers Energy in Packets

### Blackbody Radiation

Heat a metal bar and it glows red, then orange, then white. An ideal absorber that reflects nothing is called a **blackbody**, and the light it emits when held at temperature \( T \) is **blackbody radiation**. A small hole in a heated cavity is an excellent laboratory version, because light entering the hole almost never finds its way out again.

The remarkable experimental fact is that the spectrum depends only on temperature, not on what the cavity is made of. A universal curve cries out for a universal explanation. The quantity measured is the **spectral radiance**, the power emitted per unit area, per unit solid angle, per unit wavelength. Two empirical laws summarize it:

- **Wien's displacement law:** the peak wavelength is \( \lambda_{\max} = b/T \) with \( b = 2.898 \times 10^{-3} \) m·K.
- **Stefan-Boltzmann law:** the total power per unit area is \( \sigma T^4 \) with \( \sigma = 5.67 \times 10^{-8} \text{ W m}^{-2}\text{K}^{-4} \).

**Worked example.** The Sun's surface behaves approximately as a blackbody at 5772 K. Wien's law gives \( \lambda_{\max} = 502 \) nm, in the middle of the visible band. Stefan-Boltzmann gives \( 6.3 \times 10^7 \) W from every square meter. A person, with skin near 305 K, peaks at about 9.5 µm in the infrared, which is why thermal cameras see warm bodies in total darkness. The same reasoning lets astronomers read the temperature of a star from its color, and the spectrum of the Big Bang’s afterglow gives its present temperature of about 2.7 K.

### The Ultraviolet Catastrophe

So far we have measured light leaving the cavity. To explain the glow, look inside and count how much energy the waves store in each frequency band. The radiation inside is a collection of standing waves, or **modes**. Each mode is a distinct field pattern that fits the cavity, much as a vibrating string can fit one, two or more half-wavelengths between its ends. The number of modes per unit volume in the frequency interval \( df \) is

\[ g(f)\,df = \frac{8\pi f^2}{c^3}\,df. \]

Classical statistical mechanics, through the **equipartition theorem**, assigns each mode an average energy \( kT \), where \( k = 1.381 \times 10^{-23} \) J/K is Boltzmann's constant. Multiplying the two gives the **Rayleigh-Jeans law** for energy density per unit frequency:

\[ u(f,T) = \frac{8\pi f^2}{c^3}\,kT. \]

At low frequencies this agrees with experiment. At high frequencies it is a disaster. The number of modes grows without bound, each demands its share \( kT \), and the total energy

\[ \int_0^\infty u(f,T)\,df \]

is infinite. This divergence is called the **ultraviolet catastrophe**. Every finite band contributes a finite amount. The sum grows without limit as we include ever higher frequencies, even at the temperature of a cup of coffee.

**Worked example.** Compare two frequency bands of equal width in a cavity, one at \( f \) and one at \( 10f \). The higher band contains 100 times as many modes, so equipartition gives it 100 times the energy. The measured spectrum does the opposite: far above the peak, the energy falls exponentially. No adjustment of the cavity can repair this, because both ingredients, mode counting and equipartition, follow directly from classical theory. Mode counting is just wave geometry. The faulty part must be the assumption about energy.

**Reading the graph.** The simulation plots radiance per unit wavelength. Since \( f=c/\lambda \), look at the **left** edge for high frequencies. Equal steps in wavelength span wider frequency bands there than they do on the right. That is why converting a spectrum from “per hertz” to “per nanometer” also changes the vertical scale.

#### Diagram: Blackbody Spectrum and the Ultraviolet Catastrophe

<iframe src="../../sims/blackbody-radiation/main.html" width="100%" height="534px" scrolling="no"></iframe>

[Run the Blackbody Spectrum and the Ultraviolet Catastrophe MicroSim Fullscreen](../../sims/blackbody-radiation/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Blackbody Spectrum and the Ultraviolet Catastrophe</summary>
Type: microsim
**sim-id:** blackbody-radiation<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** compare<br/>
**Learning Objective:** The learner will compare the classical and Planck predictions for blackbody radiation.

**Predict first:** As wavelength gets very short, what does the classical Rayleigh-Jeans law predict?

**Try this:** Change the temperature, then show the classical law.

**Model and limits:** Planck and Rayleigh-Jeans spectral radiance with standard constants. The vertical scale is fixed, so the classical curve leaves the plot.
</details>

### Planck Quantization

In 1900 Max Planck found a formula that fit the data perfectly, and then found the assumption that produces it. Suppose an oscillator of frequency \( f \) cannot hold any energy it likes, but only whole multiples of a step:

\[ E_n = n h f, \qquad n = 0, 1, 2, \ldots \]

This restriction is **Planck quantization**. The constant \( h \) sets the energy scale. We measure energy from the lowest level, so the first step costs \( hf \). In thermal equilibrium, the probability of level \( n \) is proportional to the **Boltzmann factor** \( e^{-E_n/kT} \). The ratio \( x = hf/(kT) \) compares the cost of one step with the thermal energy scale. Each successive level is \( e^{-x} \) times as likely as the one below it. At \( x=5 \), for instance, the first excited level is only about 0.7% as likely as the lowest level.

To find the average, multiply each energy by its weight and divide the sum by the total weight. With \( q=e^{-x} \), the denominator is the geometric series \( 1+q+q^2+\cdots=1/(1-q) \). Differentiating this series and multiplying by \( q \) gives \( \sum_{n=0}^{\infty} n q^n=q/(1-q)^2 \). Taking the ratio gives

\[ \langle E \rangle = \frac{\sum_n n h f\, e^{-nx}}{\sum_n e^{-nx}} = \frac{hf}{e^{x} - 1}. \]

Look at the two limits. When \( x \ll 1 \), the steps are tiny compared with thermal energy, \( e^x - 1 \approx x \), and \( \langle E\rangle \approx kT \): equipartition returns. When \( x \gg 1 \), \( \langle E\rangle \approx hf\,e^{-x} \), which is nearly zero. The oscillator cannot afford even its first step. High-frequency modes exist, but they sit empty, and the catastrophe disappears. Replacing \( kT \) with this average gives **Planck's law**:

\[ u(f,T) = \frac{8\pi h f^3}{c^3}\,\frac{1}{e^{hf/kT} - 1}. \]

For atomic energies we use the **electron volt** (eV), the energy an electron gains when accelerated through a potential difference of one volt. One eV is about \( 1.602\times10^{-19} \) J. To compare the quantum and classical predictions, divide the mean energy by \( kT \) to get \( \langle E\rangle/(kT)=x/(e^x-1) \).

**Worked example.** At \( T = 5000 \) K, \( kT = 0.431 \) eV. For an infrared mode at 30 THz, \( hf = 0.124 \) eV and \( x = 0.29 \), so the mode holds 86% of its classical share. For a mode at 600 THz, in the visible, \( hf = 2.48 \) eV and \( x = 5.76 \), so it holds only 1.8%. The same temperature treats the two modes completely differently, purely because of the size of the step.

#### Diagram: Why Energy Steps Silence High Frequencies

<iframe src="../../sims/planck-quantization/main.html" width="100%" height="564px" scrolling="no"></iframe>

[Run the Why Energy Steps Silence High Frequencies MicroSim Fullscreen](../../sims/planck-quantization/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Why Energy Steps Silence High Frequencies</summary>
Type: microsim
**sim-id:** planck-quantization<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Understand<br/>
**Bloom Verb:** explain<br/>
**Learning Objective:** The learner will explain why discrete energy levels suppress high-frequency oscillators.

**Predict first:** When the energy step hf is much larger than kT, the average energy of the oscillator is...

**Try this:** Raise the frequency until the step is much larger than kT.

**Model and limits:** Boltzmann probabilities for a single oscillator with levels n h f.
</details>

!!! mascot-encourage "This Step Is Strange"
    ![Fermi encouraging you](../../img/mascot/encouraging.png){ class="mascot-admonition-img" }
    If discrete energies feel like a trick, you are in good company: Planck himself hoped for years that it was one. You already know how to sum a geometric series, so derive the average energy yourself and watch the catastrophe vanish under your own pencil.

### The Planck Constant

The number \( h \) that sets the size of the energy step is the **Planck constant**:

\[ h = 6.62607015 \times 10^{-34} \text{ J·s}. \]

Since 2019 this value has been exact by definition, and it is used to define the kilogram. It often appears in the reduced form \( \hbar = h/(2\pi) \approx 1.055 \times 10^{-34} \) J·s. Its units, energy times time, are those of **action**, which are also the units of angular momentum and of momentum times position.

To estimate whether wave effects matter for motion over a distance \( L \), compare \( pL \) with \( h \). When \( pL \) is comparable to \( h \), a particle’s wavelength is comparable to \( L \), as we will see later in the chapter. When \( pL \) is much larger, a classical trajectory often works well on that scale.

**Worked example.** A 1 kg mass swinging with speed 1 m/s over 1 m has an action scale near 1 J·s, about \( 10^{33} \) times \( h \). Its energy steps are far too fine to detect. An electron in hydrogen has momentum about \( 2 \times 10^{-24} \) kg·m/s in a region of radius \( 5 \times 10^{-11} \) m, giving \( 10^{-34} \) J·s, which is \( \hbar \). Classical physics has no chance.

Two conversions save a great deal of arithmetic:

| Quantity | Value |
|----------|-------|
| \( h \) in electron volts | \( 4.136 \times 10^{-15} \) eV·s |
| \( hc \) | 1239.84 eV·nm |

!!! mascot-tip "Use 1240"
    ![Fermi giving a tip](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    Photon energy in electron volts is very nearly 1240 divided by the wavelength in nanometers. Visible light therefore runs from about 1.7 to 3.3 eV, so an answer of 300 eV for a green photon means something has gone wrong.

### The Photoelectric Effect

Shine light on a clean metal in vacuum and, under the right conditions, electrons come out. This is the **photoelectric effect**. A collector plate catches them, and a reverse voltage can be raised until even the fastest electron is turned back. That **stopping voltage** \( V_s \) measures the maximum kinetic energy, \( K_{\max} = eV_s \).

Suppose an electron could store the energy delivered continuously by a classical wave until it had enough to escape. Compare that prediction with measurements at ordinary intensities, where an electron absorbs one photon at a time.

| Question | Wave theory predicts | Experiment shows |
|----------|----------------------|------------------|
| What does brighter light do? | Faster electrons | Above threshold, more electrons per second with the same maximum energy |
| Does color matter? | Any color works if bright enough | Nothing below a **threshold frequency** |
| How long is the wait? | Time to accumulate energy | No long wait to accumulate energy |

In 1905 Einstein proposed that light itself delivers energy in quanta of size \( hf \). One quantum is absorbed by one electron. The electron spends at least the **work function** \( \phi \), the minimum energy needed to leave the metal, and keeps the rest:

\[ K_{\max} = hf - \phi. \]

At the threshold, \( hf_0=\phi \). Below it, the formula would give a negative kinetic energy. That signals that one photon cannot free an electron. Since \( f=c/\lambda \), the lowest usable frequency corresponds to the *longest* usable wavelength.

A graph of \( K_{\max} \) against \( f \) is therefore a straight line whose slope is \( h \) for every metal and whose intercept depends on the metal. Millikan set out to disprove this and ended up confirming it, measuring \( h \) in the process.

**Worked example.** Sodium has \( \phi \approx 2.36 \) eV. For 400 nm light, \( hf = 1239.84/400 = 3.10 \) eV, so \( K_{\max} = 0.74 \) eV and the stopping voltage is 0.74 V. The threshold wavelength is \( 1239.84/2.36 = 525 \) nm, so a single red photon at 650 nm falls short.

**How long would energy collection take?** At an intensity of \( 10^{-2} \text{ W/m}^2 \), an atom with cross-section \( 10^{-19} \text{ m}^2 \) intercepts \( 10^{-21} \) W and would need about six minutes to collect 2.36 eV. To check the time, convert the energy to joules and divide by the power. The result is \( (3.78\times10^{-19}\text{ J})/(10^{-21}\text{ J/s})=378 \) s. In the experiment, a weak beam can leave long gaps between detections, but an electron can escape as soon as a photon of sufficient energy arrives.

#### Diagram: Photoelectric Effect Laboratory

<iframe src="../../sims/photoelectric-effect/main.html" width="100%" height="644px" scrolling="no"></iframe>

[Run the Photoelectric Effect Laboratory MicroSim Fullscreen](../../sims/photoelectric-effect/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Photoelectric Effect Laboratory</summary>
Type: microsim
**sim-id:** photoelectric-effect<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** determine<br/>
**Learning Objective:** The learner will determine the maximum electron kinetic energy from frequency and work function.

**Predict first:** With light below the threshold frequency, you make the light 10 times brighter. What happens?

**Try this:** Pick a metal, set the frequency, then raise the stopping voltage until the current stops.

**Model and limits:** Work functions are typical textbook values and vary with surface condition. Current units are arbitrary.
</details>

Photodiodes, camera sensors, night-vision tubes and solar cells all rest on light delivering energy one quantum at a time.

### The Photon

A quantum of the electromagnetic field is a **photon**. It has no mass, moves at \( c \), and carries

\[ E = hf = \hbar\omega, \qquad p = \frac{E}{c} = \frac{h}{\lambda}. \]

Intensity now has a new reading. A beam of frequency \( f \) and power \( P \) delivers \( P/hf \) photons per second. Brightness counts photons; color sets the energy of each.

**Worked example.** A 1 mW laser pointer at 532 nm emits photons of energy 2.33 eV, or \( 3.7 \times 10^{-19} \) J. It therefore sends out about \( 2.7 \times 10^{15} \) photons each second. That is why light seems continuous: the grain is far too fine to see. Turn the power down by a factor of \( 10^{12} \), however, and a detector registers separate clicks.

A photon is not a tiny bullet with a definite path. The word names the unit in which the field exchanges energy and momentum. Careful experiments later in this chapter show that a single photon can still interfere, which no bullet can do.

The photon also has a practical consequence for measurement. For independent photon arrivals at a steady average rate, a detector that counts an average of \( N \) photons in a fixed interval sees a typical fluctuation of \( \sqrt{N} \). At 100 counts that is about 10%, while at 10,000 counts it is only 1%. This **shot noise** limits the precision of optical instruments. Gravitational-wave observatories now use specially prepared "squeezed" light to beat it, one of the clearest cases of quantum mechanics earning its keep in sensing.

!!! mascot-warning "Brightness Is Not Photon Energy"
    ![Fermi warning you](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    A common slip is to say that a brighter beam gives each electron more energy. It does not: brightness changes how many photons arrive, so check the frequency when the question is about energy and the power when it is about rate.

### Compton Scattering

When a photon transfers energy to a recoiling electron, the photon’s remaining energy is smaller. Since \( E=hc/\lambda \), we can look for that loss as an increase in wavelength. In 1923 Arthur Compton scattered X-rays from graphite and found that the scattered radiation had a **longer** wavelength than the incoming beam, by an amount that depended on the angle. A classical wave would shake the electron at the incoming frequency and re-radiate at that frequency. This change of wavelength is **Compton scattering**.

Conserving relativistic energy and momentum for a photon striking a free electron at rest gives

\[ \lambda' - \lambda = \frac{h}{m_e c}\,(1 - \cos\theta), \]

where \( \theta \) is the photon's scattering angle and \( h/m_e c = 2.426 \) pm is the **Compton wavelength** of the electron.

**Example.** X-rays of 71.1 pm scattered through \( 90^\circ \) emerge at 73.5 pm, a change of 3.4%. For 500 nm visible light, the same shift is less than five parts in a million, which is why nobody noticed it with ordinary light.

#### Diagram: Compton Scattering

<iframe src="../../sims/compton-scattering/main.html" width="100%" height="564px" scrolling="no"></iframe>

[Run the Compton Scattering MicroSim Fullscreen](../../sims/compton-scattering/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Compton Scattering</summary>
Type: microsim
**sim-id:** compton-scattering<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** calculate<br/>
**Learning Objective:** The learner will calculate the wavelength shift of a scattered photon as a function of angle.

**Predict first:** At which scattering angle is the wavelength shift largest?

**Try this:** Sweep the angle and compare short and long incoming wavelengths.

**Model and limits:** Scattering from a free electron at rest. The drawn wavelengths are not to scale.
</details>

## Why Classical Atoms Would Collapse

### Atomic Spectral Lines

Pass an electric discharge through hydrogen gas and examine the light with a prism. Instead of a continuous rainbow you see a few sharp **spectral lines** at fixed wavelengths. Each element has its own set, which is how helium was found in sunlight before it was found on Earth. Johannes Balmer noticed a numerical pattern in 1885, later generalized as the **Rydberg formula**:

\[ \frac{1}{\lambda} = R\left(\frac{1}{n_1^2} - \frac{1}{n_2^2}\right), \qquad R \approx 1.097 \times 10^7 \text{ m}^{-1}, \]

with integers \( n_2 > n_1 \). Lines sharing a value of \( n_1 \) form a series: Lyman (\( n_1 = 1 \), ultraviolet), Balmer (\( n_1 = 2 \), mostly visible), Paschen (\( n_1 = 3 \), infrared).

**Example.** For \( n_1 = 2 \) and \( n_2 = 3 \), \( 1/\lambda = R(1/4 - 1/9) \), giving \( \lambda = 656 \) nm, the red H-alpha line that colors images of nebulae.

#### Diagram: Hydrogen Spectral Lines

<iframe src="../../sims/hydrogen-spectral-lines/main.html" width="100%" height="554px" scrolling="no"></iframe>

[Run the Hydrogen Spectral Lines MicroSim Fullscreen](../../sims/hydrogen-spectral-lines/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Hydrogen Spectral Lines</summary>
Type: microsim
**sim-id:** hydrogen-spectral-lines<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** predict<br/>
**Learning Objective:** The learner will predict which hydrogen transitions give visible, ultraviolet or infrared lines.

**Predict first:** In which series does hydrogen emit visible light?

**Try this:** Choose the lower and upper levels and read the wavelength.

**Model and limits:** Rydberg formula for hydrogen; line brightness is not modeled. If the upper level is not above the lower one, the next level is used.
</details>

The formula predicts where to look for a line, but what do the two integers count? To answer that, we need a model of the atom that emitted the light.

### The Rutherford Atomic Model

In 1909 Geiger and Marsden, working with Rutherford, fired alpha particles at gold foil. Each alpha particle is a positively charged helium nucleus. Nearly all the particles passed through with small deflections, but a few came almost straight back. Positive charge spread throughout the atom would exert too weak a force to reverse a fast alpha particle in one encounter. Rutherford concluded in 1911 that the positive charge and almost all the mass of an atom sit in a tiny **nucleus**, with electrons occupying the far larger space around it. This is the **Rutherford atomic model**.

The deflection of an alpha particle of kinetic energy \( K \) depends on its **impact parameter** \( b \), the distance by which it would miss the nucleus if there were no force:

\[ \tan\frac{\theta}{2} = \frac{d}{2b}, \qquad d = \frac{2Z e^2}{4\pi\epsilon_0 K}, \]

where \( d \) is the closest approach in a head-on collision and \( Z = 79 \) for gold.

**Example.** For \( K = 5 \) MeV, \( d = 45.5 \) fm, thousands of times smaller than the atom. A particle with \( b = 30 \) fm is deflected by \( 74^\circ \).

#### Diagram: Rutherford Scattering from a Gold Nucleus

<iframe src="../../sims/rutherford-scattering/main.html" width="100%" height="574px" scrolling="no"></iframe>

[Run the Rutherford Scattering from a Gold Nucleus MicroSim Fullscreen](../../sims/rutherford-scattering/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Rutherford Scattering from a Gold Nucleus</summary>
Type: microsim
**sim-id:** rutherford-scattering<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** relate<br/>
**Learning Objective:** The learner will relate the deflection of an alpha particle to how close it passes to a nucleus.

**Predict first:** A few alpha particles bounce almost straight back. What must the atom contain?

**Try this:** Press Start and reduce the impact parameter.

**Model and limits:** Numerically integrated Coulomb repulsion from a fixed gold nucleus, without screening by electrons or nuclear forces.
</details>

### Classical Atomic Instability

Rutherford's atom has a fatal flaw. Even at constant speed, an orbiting electron accelerates because its velocity changes direction, and Maxwell's theory says an accelerating charge radiates. The power is given by the **Larmor formula**, \( P = e^2 a^2 / (6\pi\epsilon_0 c^3) \), where \( a \) is the acceleration. Radiating energy, the electron must spiral inward, orbiting ever faster and emitting a continuous sweep of frequencies. This **classical atomic instability** contradicts both the existence of matter and the sharpness of spectral lines.

**Example.** Applying the Larmor formula to an orbit starting at 52.9 pm gives a lifetime of about \( 1.6 \times 10^{-11} \) s. Every hydrogen atom in your body should have collapsed long ago. That you are reading this is experimental evidence against the classical atom.

#### Diagram: The Classical Atom Collapses

<iframe src="../../sims/classical-atom-collapse/main.html" width="100%" height="494px" scrolling="no"></iframe>

[Run the The Classical Atom Collapses MicroSim Fullscreen](../../sims/classical-atom-collapse/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>The Classical Atom Collapses</summary>
Type: microsim
**sim-id:** classical-atom-collapse<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Understand<br/>
**Bloom Verb:** explain<br/>
**Learning Objective:** The learner will explain why classical physics predicts that atoms are unstable.

**Predict first:** According to classical electromagnetism, how long should a hydrogen atom last?

**Try this:** Press Start and watch the radius shrink.

**Model and limits:** Larmor radiation with an almost circular orbit; the orbital motion is drawn far slower than the true rate.
</details>

### The Bohr Model

In 1913 Niels Bohr simply postulated a way out. Electrons occupy certain **stationary states** that do not radiate; radiation occurs only in a jump between two of them, with \( hf = E_i - E_f \). For circular orbits he required the angular momentum to be \( L = n\hbar \). Combined with Coulomb's law, this gives

\[ r_n = n^2 a_0, \qquad E_n = -\frac{13.6 \text{ eV}}{n^2}, \]

where \( a_0 = 52.9 \) pm is the **Bohr radius**. The energy differences reproduce the Rydberg formula, constant and all. This is the **Bohr model**.

The minus sign tells us the electron is bound. We set zero energy at a free electron at rest far from the nucleus. The lowest level, \( n=1 \), lies 13.6 eV below that reference, so freeing an electron from this level requires 13.6 eV.

**Worked example.** Return to the red hydrogen line. At \( n=3 \) the atom has energy \( -1.51 \) eV. At \( n=2 \) it has energy \( -3.40 \) eV. The photon carries away the difference

\[ E_i-E_f=(-1.51)-(-3.40)=1.89 \quad \text{(in eV)}. \]

Its wavelength is \( hc/(E_i-E_f)\approx 656 \) nm. The two integers in the Rydberg formula label the final and initial energy levels of the emitting atom.

#### Diagram: Bohr Model of Hydrogen

<iframe src="../../sims/bohr-model-transitions/main.html" width="100%" height="574px" scrolling="no"></iframe>

[Run the Bohr Model of Hydrogen MicroSim Fullscreen](../../sims/bohr-model-transitions/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Bohr Model of Hydrogen</summary>
Type: microsim
**sim-id:** bohr-model-transitions<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** calculate<br/>
**Learning Objective:** The learner will calculate the photon energy and wavelength for a transition between Bohr levels.

**Predict first:** Which jump releases the photon with the most energy?

**Try this:** Choose start and end levels, then press Start to watch the jump.

**Model and limits:** Bohr model of hydrogen. Orbit radii and the orbital motion are schematic. If the end level is not below the start level, the level just below is used.
</details>

The model is a stepping stone, not the answer. It gets the hydrogen ground state's angular momentum wrong (it is zero, not \( \hbar \)), fails for helium, and offers no reason why stationary states should not radiate. Chapter by chapter we will replace it.

!!! mascot-warning "Do Not Believe the Little Orbits"
    ![Fermi warning you](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    The planetary picture is so vivid that it sticks, but electrons in atoms do not follow circular tracks. Keep Bohr's energy levels, which survive, and treat the orbits as scaffolding to be removed.

### The Franck-Hertz Experiment

Are energy levels real, or merely a feature of light emission? In 1914 James Franck and Gustav Hertz sent electrons through mercury vapor and measured the current reaching a collector as they raised the accelerating voltage. The current climbed, then dropped sharply about every 4.9 V. This is the **Franck-Hertz experiment**.

A small opposing voltage just before the collector turns back slow electrons. Near 4.9 eV an electron can transfer 4.9 eV to a mercury atom in an **inelastic collision**, leaving the atom excited. If that happens just before the collector, the electron has too little energy left to reach it, so the current drops.

Raise the accelerating voltage further and the electron can excite an atom earlier in its flight. It then has room to speed up again, and the current recovers. The next dip occurs when there is enough energy for a second excitation near the collector. This is why the *spacing* between dips measures the excitation energy.

**Example.** At 10 V an electron can do this twice. The excited mercury then emits light at \( 1239.84/4.9 = 253 \) nm, and that ultraviolet line was observed. Discrete levels show up even when no light is used to probe them.

#### Diagram: Franck-Hertz Experiment (Mercury Vapor)

<iframe src="../../sims/franck-hertz/main.html" width="100%" height="544px" scrolling="no"></iframe>

[Run the Franck-Hertz Experiment (Mercury Vapor) MicroSim Fullscreen](../../sims/franck-hertz/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Franck-Hertz Experiment (Mercury Vapor)</summary>
Type: microsim
**sim-id:** franck-hertz<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** interpret<br/>
**Learning Objective:** The learner will interpret dips in collector current as evidence for discrete atomic energy levels.

**Predict first:** Why does the current drop sharply near 4.9 V, 9.8 V and 14.7 V?

**Try this:** Press Start to sweep the voltage, or drag it yourself.

**Model and limits:** A simplified model curve that reproduces the 4.9 V spacing; it is not measured data.
</details>

## Matter Behaves Like a Wave

### The De Broglie Wavelength

In 1924 Louis de Broglie reversed Einstein's argument. If light, long considered a wave, carries momentum \( h/\lambda \), perhaps matter, long considered particles, has a wavelength:

\[ \lambda = \frac{h}{p}. \]

This is the **de Broglie wavelength**. It applies to every object, and for a slow particle \( p = mv = \sqrt{2mK} \). For an electron accelerated from rest through \( V \) volts, a convenient form is

\[ \lambda \approx \frac{1.226 \text{ nm}}{\sqrt{V}}. \]

The idea also gives Bohr's mysterious condition a meaning. A wave wrapped around a circle only matches itself if a whole number of wavelengths fits, \( 2\pi r = n\lambda \). Substituting \( \lambda = h/p \) gives \( pr = n\hbar \), which is Bohr's rule. Discreteness now looks like the discreteness of a vibrating string.

**Worked example.** An electron at 100 eV has \( \lambda = 0.123 \) nm, comparable to the spacing between atoms in a solid, so a crystal should diffract it. A 0.145 kg baseball at 40 m/s has \( \lambda = 1.1 \times 10^{-34} \) m, some \( 10^{19} \) times smaller than a proton. The baseball is not exempt from wave behavior; there is simply no slit or grating fine enough to reveal it. Matter waves hide in daily life because \( h \) is small and ordinary momenta are large.

#### Diagram: De Broglie Wavelength Comparator

<iframe src="../../sims/de-broglie-calculator/main.html" width="100%" height="524px" scrolling="no"></iframe>

[Run the De Broglie Wavelength Comparator MicroSim Fullscreen](../../sims/de-broglie-calculator/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>De Broglie Wavelength Comparator</summary>
Type: microsim
**sim-id:** de-broglie-calculator<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** calculate<br/>
**Learning Objective:** The learner will calculate matter wavelengths and judge when diffraction is observable.

**Predict first:** At the same speed, which has the longer wavelength?

**Try this:** Switch particles and change the speed.

**Model and limits:** Non-relativistic momentum p = m v.
</details>

!!! mascot-thinking "One Relation, Two Worlds"
    ![Fermi thinking](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    The same pair of rules, energy equals h times frequency and momentum equals h over wavelength, now covers light and matter alike. Stop asking which things are waves and which are particles, and start asking what one theory could produce both behaviors.

### Electron Diffraction

A hypothesis this bold needs a test. In 1927 Clinton Davisson and Lester Germer reflected electrons from a nickel crystal and found a strong peak at a particular angle. Independently, G. P. Thomson passed faster electrons through thin films and photographed concentric rings. Both are **electron diffraction**: the interference of waves scattered by a regular array of atoms.

For a row of atoms or a set of planes spaced by \( d \), strong scattering occurs when the path difference is a whole number of wavelengths. For transmission through a crystalline film, **Bragg's law** reads

\[ 2 d \sin\theta = n\lambda, \]

where \( \theta \) is the angle between the beam and the planes, and the beam is deflected by \( 2\theta \). The factor of two arises because a wave scattered by the next plane travels an extra \( d\sin\theta \) on the way in and another \( d\sin\theta \) on the way out. In a polycrystalline film, many tiny crystals scatter at the same deflection angle in different directions around the beam. The resulting cone meets the screen in a ring.

**Worked example.** Davisson and Germer used 54 eV electrons, so de Broglie predicts \( \lambda = 1.226/\sqrt{54} = 0.167 \) nm. Here we use a surface grating with the beam perpendicular to the nickel surface. The wave reaches neighboring rows at the same time, so only the outgoing paths differ. The peak appeared at \( 50^\circ \) from the outward surface normal, and the surface rows are spaced \( d = 0.215 \) nm apart. The grating condition gives \( \lambda = d \sin 50^\circ = 0.165 \) nm. Two completely independent routes to the wavelength agree to about 1%.

**Try the film geometry.** At 3000 V the simulation gives \( \lambda=0.0224 \) nm. For planes spaced 0.213 nm apart, the first ring has \( \sin\theta=0.0224/(2\times0.213) \), so \( \theta\approx3.0^\circ \). The screen is 13.5 cm away. Check that the inner ring radius is about \( 13.5\tan(6.0^\circ)\approx1.42 \) cm.

#### Diagram: Electron Diffraction Through Graphite

<iframe src="../../sims/electron-diffraction/main.html" width="100%" height="534px" scrolling="no"></iframe>

[Run the Electron Diffraction Through Graphite MicroSim Fullscreen](../../sims/electron-diffraction/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Electron Diffraction Through Graphite</summary>
Type: microsim
**sim-id:** electron-diffraction<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** predict<br/>
**Learning Objective:** The learner will predict how electron diffraction ring radii change with accelerating voltage.

**Predict first:** You raise the accelerating voltage. What happens to the diffraction rings?

**Try this:** Press Start, watch the rings build up, then change the voltage.

**Model and limits:** Graphite spacings 0.213 nm and 0.123 nm, screen 13.5 cm from the target. Dot positions are randomly sampled around the calculated radii.
</details>

Electron diffraction is now routine. Electron microscopes use short matter wavelengths to image individual atoms, and materials scientists identify crystal structures from ring and spot patterns. Neutron diffraction does the same for magnetic materials and for locating hydrogen atoms.

!!! mascot-tip "Check the Speed First"
    ![Fermi giving a tip](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    Before using the 1.226 shortcut, compare the kinetic energy with the electron's rest energy of 511 keV. Below about 10 keV the shortcut is good to better than 1%, while a 200 keV electron microscope needs the relativistic momentum.

### The Two-Slit Experiment

The cleanest version of the puzzle sends particles, one kind at a time, through two narrow slits toward a screen. This is the **two-slit experiment**. Claus Jönsson performed it with electrons in 1961, and in 1989 Akira Tonomura's group recorded electrons arriving singly.

Three observations must be explained together:

- Each particle arrives at one spot, like a particle.
- Spots accumulate into fringes, like a wave.
- Closing one slit removes the fringes and lets particles land where none arrived before.

The explanation uses a **probability amplitude** \( \psi \), a complex number attached to each way an event can happen. The probability of the event is the squared magnitude \( |\psi|^2 \). When there are two indistinguishable ways, add the amplitudes first:

\[ P = |\psi_1 + \psi_2|^2 = |\psi_1|^2 + |\psi_2|^2 + 2\,\mathrm{Re}(\psi_1^* \psi_2). \]

Picture each amplitude as an arrow. Its length squared gives the probability for that route alone, and its direction represents phase. Place the tail of the second arrow at the tip of the first. The arrow from the starting point to the final tip gives the combined amplitude.

In the equation, the star means complex conjugation and \( \mathrm{Re} \) picks out the real part. If the angle between the arrows is \( \delta \), the last term equals \( 2|\psi_1||\psi_2|\cos\delta \). This is the **interference term**. It can be negative, so opening a second path can lower the probability of arriving at a point.

**Worked example.** Choose a small detector pixel. Suppose each slit alone gives a 1% chance of a hit there per incident electron. Each amplitude then has length \( \sqrt{0.01}=0.1 \). With both slits open, arrows pointing the same way give \( |0.1+0.1|^2=0.04 \), or about 40 hits per 1,000 electrons. Opposite arrows give \( |0.1-0.1|^2=0 \). At that dark pixel, closing one slit restores about 10 hits per 1,000 electrons.

#### Diagram: Two Slits, One Particle at a Time

<iframe src="../../sims/two-slit-single-particle/main.html" width="100%" height="544px" scrolling="no"></iframe>

[Run the Two Slits, One Particle at a Time MicroSim Fullscreen](../../sims/two-slit-single-particle/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Two Slits, One Particle at a Time</summary>
Type: microsim
**sim-id:** two-slit-single-particle<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** compare<br/>
**Learning Objective:** The learner will compare the two-slit pattern with and without which-slit information.

**Predict first:** A detector records which slit each particle uses. What happens to the fringes?

**Try this:** Press Start and accumulate hits, then record which slit.

**Model and limits:** Far-field (Fraunhofer) pattern; detections are random samples from the predicted probability.
</details>

!!! mascot-thinking "Ways, Not Objects"
    ![Fermi thinking](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    The amplitudes belong to the alternatives, not to two particles bumping into each other, which is why the pattern survives when only one electron is in flight. Think of one event with two unrecorded routes.

### Wave-Particle Duality

**Wave-particle duality** is the name for the fact that quantum objects propagate in a way described by waves and are detected in discrete, localized events. The phrase is often presented as a paradox, as if an electron switched identities. The theory is less dramatic and more precise: one object, one rule for computing amplitudes, and probabilities obtained by squaring.

| Stage of the experiment | What the description uses | What is observed |
|-------------------------|---------------------------|------------------|
| Between source and screen | An amplitude that spreads and interferes | Nothing directly |
| At detection | The squared magnitude as a probability | One localized event |
| After many repetitions | The probability distribution | Fringes |

**Worked example.** In Tonomura's experiment the electrons were so sparse that there was almost never more than one in the apparatus. Early images with a few dozen dots looked random. After tens of thousands, fringes were unmistakable. Neither a wave alone, which would give a faint complete pattern at once, nor a particle alone, which would give no fringes, fits this sequence.

The behavior is not limited to tiny things. In 1999 a Vienna group observed interference of \( \mathrm{C}_{60} \) molecules with de Broglie wavelengths of a few picometers, and later experiments reached molecules of more than 25,000 atomic mass units. What destroys interference is not size by itself but the leaking of information into the surroundings, the subject of the next sections.

## Interference With One Quantum

### Single-Photon Interference

Dim a light source until, on average, only one photon is in the apparatus at a time, and the interference pattern still builds up. G. I. Taylor tried this with very feeble light in 1909. Even a weak beam can occasionally send two or more photons through the apparatus together, so the decisive test came in 1986, when Grangier, Roger and Aspect used a source that emits photons one at a time.

Their apparatus relied on a **beam splitter**, a partially reflecting mirror that divides an incoming wave into a transmitted part and a reflected part. When single photons hit a 50/50 beam splitter with a detector in each output, the two detectors essentially never click together. The photon is not split in half. Yet when the two outputs are recombined, the counts show interference. Both results together are **single-photon interference**.

**Example.** Send exactly 10,000 single photons through a 50/50 beam splitter. Each trial is like a fair coin toss. For either detector, the expected count is 5,000 and the standard deviation is \( \sqrt{10{,}000(1/2)(1/2)}=50 \). Here the total count is fixed, so every extra click at one detector means one fewer at the other. Which detector fires for a given photon cannot be predicted, only the probability.

### The Mach-Zehnder Interferometer

The **Mach-Zehnder interferometer** is the cleanest place to practice amplitude reasoning, because there are exactly two paths and two outputs. A first beam splitter creates the paths, two mirrors bring them together, and a second beam splitter recombines them. Detectors \( D_1 \) and \( D_2 \) watch the outputs. A **phase shifter** in one arm, for instance a thin piece of glass, multiplies that path's amplitude by \( e^{i\phi} \).

The factor \( e^{i\phi} \) rotates the amplitude arrow by \( \phi \) without changing its length. A 50/50 splitter multiplies the transmitted amplitude by \( 1/\sqrt2 \) and the reflected amplitude by \( i/\sqrt2 \). Each output can be reached two ways. Adding the two amplitudes for each output and squaring gives

\[ P(D_1) = \cos^2\frac{\phi}{2}, \qquad P(D_2) = \sin^2\frac{\phi}{2}. \]

You can check the zero-phase case using arrows alone. Each route passes through two splitters, so its amplitude has length \( (1/\sqrt{2})^2=1/2 \). Multiplication by \( i \) turns an arrow by a quarter-turn. At \( D_1 \) each route includes one splitter reflection. The arrows line up, giving \( (1/2+1/2)^2=1 \). At \( D_2 \) one route has two splitter reflections and the other has none. Two quarter-turns from the reflections give a half-turn, so the arrows cancel.

**Worked example.** At \( \phi = 0 \), every photon goes to \( D_1 \) and none to \( D_2 \). At \( \phi = 60^\circ \), \( P(D_2) = \sin^2 30^\circ = 0.25 \). At \( \phi = 180^\circ \) the roles are fully exchanged. Block one arm, and a surviving photon meets the second splitter with only one amplitude, so it reaches either detector with equal chance. Removing a path made a previously impossible outcome possible.

#### Diagram: Mach-Zehnder Interferometer, One Photon at a Time

<iframe src="../../sims/mach-zehnder-interferometer/main.html" width="100%" height="594px" scrolling="no"></iframe>

[Run the Mach-Zehnder Interferometer, One Photon at a Time MicroSim Fullscreen](../../sims/mach-zehnder-interferometer/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Mach-Zehnder Interferometer, One Photon at a Time</summary>
Type: microsim
**sim-id:** mach-zehnder-interferometer<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** predict<br/>
**Learning Objective:** The learner will predict detector probabilities for single photons from the phase difference and path information.

**Predict first:** With zero phase difference and both paths open, how often does detector D2 click?

**Try this:** Send single photons, then batches, at several phases.

**Model and limits:** Ideal lossless 50/50 beam splitters and perfect detectors.
</details>

**Check the counts.** Set the phase to 60° and press **Send 500**. Expect about 125 clicks at \( D_2 \). Turn on **Detect path** and repeat. Why does the count move toward 250? Try changing the phase with the detector still on.

This device is more than a teaching aid. Phase differences convert directly into count differences, so anything that changes a path length or a refractive index can be measured. Optical gyroscopes, the integrated modulators that drive fiber-optic links, and the kilometer-scale detectors of gravitational waves are all interferometers.

!!! mascot-tip "Count the Routes"
    ![Fermi giving a tip](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    For any interference problem, list every route to the outcome, write an amplitude for each, then ask whether anything in the universe records which route was taken. If nothing does, add amplitudes; if something does, add probabilities.

### Which-Path Information

Now add a device that records which arm each photon took, without absorbing it. The interference disappears, and \( D_2 \) clicks half the time even at \( \phi = 0 \). Such a record is **which-path information**.

The reason is that the two alternatives now end in different states of the world: "upper path and recorder says upper" versus "lower path and recorder says lower." Alternatives with distinguishable final states do not interfere:

\[ P = |\psi_1|^2 + |\psi_2|^2. \]

No person needs to read the record. It is enough that the information exists, for instance in the polarization of the photon or in a single stray particle that bounced off it. The record can also be partial, in which case the fringes are merely fainter.

**Worked example.** Let the fringe **visibility** be \( \mathcal{V} = (P_{\max} - P_{\min})/(P_{\max} + P_{\min}) \), and let \( \mathcal{D} \) measure how reliably the paths can be told apart, from 0 to 1. These obey

\[ \mathcal{V}^2 + \mathcal{D}^2 \le 1. \]

A recorder that identifies the path with \( \mathcal{D} = 0.8 \) limits visibility to 0.6. Full knowledge, \( \mathcal{D} = 1 \), forces \( \mathcal{V} = 0 \).

This is why large warm objects do not show interference: air molecules and thermal photons constantly record their positions. It is also the central engineering obstacle in quantum computing, where information leaking into the environment can weaken the interference a calculation depends on. Note also what superposition does not mean. A detector yields one outcome per photon, so a device in superposition does not hand you the results of all its paths. Any useful algorithm must arrange for interference to favor the right answer, which is possible only for special problems.

### Interaction-Free Measurement

Suppose some bombs have a trigger so sensitive that a single photon sets it off, while duds let light pass untouched. Can you identify a live bomb without exploding it? Avshalom Elitzur and Lev Vaidman showed in 1993 that sometimes you can. This is **interaction-free measurement**.

Place the bomb in one arm of a Mach-Zehnder interferometer set so that \( D_2 \) never clicks. A dud changes nothing. A live bomb acts as a which-path detector, with these results:

- Probability 1/2: the photon takes the bomb's arm and it explodes.
- Probability 1/4: the photon reaches \( D_1 \), which is inconclusive because a dud can also give this result.
- Probability 1/4: the photon reaches \( D_2 \), proving the bomb is live, although it did not explode.

**Worked example.** Imagine testing 100 live bombs. About 50 absorb the photon. Of the 50 surviving photons, the second splitter sends about 25 to each detector. Thus the chance of a successful \( D_2 \) click per trial is \( (1/2)(1/2)=1/4 \).

If you retry every inconclusive result, let \( S \) be the eventual chance of success for a live bomb. You succeed immediately with probability \( 1/4 \) and start over with probability \( 1/4 \). Thus \( S=1/4+S/4 \), giving \( S=1/3 \). More elaborate arrangements using many weak passes push the success rate toward 100%, and Paul Kwiat's group demonstrated the principle with photons in 1995.

#### Diagram: Interaction-Free Measurement: The Bomb Tester

<iframe src="../../sims/interaction-free-bomb-tester/main.html" width="100%" height="564px" scrolling="no"></iframe>

[Run the Interaction-Free Measurement: The Bomb Tester MicroSim Fullscreen](../../sims/interaction-free-bomb-tester/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Interaction-Free Measurement: The Bomb Tester</summary>
Type: microsim
**sim-id:** interaction-free-bomb-tester<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** analyze<br/>
**Learning Objective:** The learner will analyze which detector outcomes show that a bomb is live without exploding it.

**Predict first:** Which single result proves a bomb is live without setting it off?

**Try this:** Test a dud many times, then a live bomb.

**Model and limits:** Ideal Elitzur-Vaidman device: a live bomb in one arm gives probabilities 1/4, 1/4 and 1/2.
</details>

## Summary of the Evidence

Each experiment removes a specific classical assumption:

| Experiment or fact | What it rules out |
|--------------------|-------------------|
| Blackbody spectrum | Classical equipartition at all frequencies |
| Photoelectric effect | An electron accumulating energy from any color until it escapes |
| Compton scattering | Re-emission at the incident frequency for every scattering angle |
| Spectral lines and Franck-Hertz | Arbitrarily small electronic excitation energies in ground-state atoms |
| Stability of atoms | Orbiting point charges obeying classical electrodynamics |
| Electron diffraction | Matter as particles with trajectories only |
| Single-particle interference | Adding probabilities for coherent, indistinguishable paths |

What survives is **superposition** of complex amplitudes, together with a rule that turns amplitudes into probabilities. To work with these we need the mathematics of complex numbers, probability and linear vector spaces, which is the business of the next chapter.

!!! mascot-celebration "The Case for Quantum Theory"
    ![Fermi celebrating](../../img/mascot/celebration.png){ class="mascot-admonition-img" }
    You can now say what each classic experiment rules out, and you can compute interference probabilities for one photon at a time. That amplitude rule is the engine of everything that follows, and yes, the math checks out.

[Next: Complex Numbers, Probability, and Linear Algebra](../02-complex-numbers-probability-linear-algebra/index.md)

[See Annotated References](./references.md)
