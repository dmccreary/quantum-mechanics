# Chapter 1 clarity review

[Experiments That Broke Classical Physics](../docs/chapters/01-classical-physics-breaks/index.md)

The revisions follow two questions through the chapter. What can a detector measure? Which prediction can we test with that measurement? The chapter retains all 23 concepts and 18 embedded MicroSims.

## Changes made

| Section | Where a reader could get stuck | Revision |
| --- | --- | --- |
| Summary | The experiment names are unfamiliar at the start. | Opened with the colors of glowing matter and a dark spot on a two-slit screen. |
| Classical mechanics | A position can seem sufficient to specify motion. | Compared two passes through the same position with opposite momenta. Used the interval from 2 to 8 J to illustrate continuous energy. |
| Waves and interference | Phase appears in the interference formula without a physical interpretation. | Connected phase to a crest and a trough half a wavelength apart. Defined intensity and explained the conditions for complete cancellation. |
| Blackbody radiation | The equations count modes per hertz while the graph shows radiance per unit wavelength. | Explained what a cavity mode is, why the high-frequency end appears on the left, and why equal wavelength intervals cover unequal frequency intervals. Clarified that 2.7 K is a temperature. |
| Planck quantization | The weighted sum jumps straight to its result. | Compared adjacent level probabilities, differentiated the geometric series, and showed how to calculate the fraction of the classical mean energy. Defined the electron volt before the first numerical use. |
| Photoelectric effect | The threshold inequality reverses when switching from frequency to wavelength. | Derived the longest usable wavelength for single-photon emission. Worked out the 378-second classical energy collection estimate and distinguished it from waiting between detections. |
| Photons and scattering | Readers encounter two different count fluctuation formulas. | Distinguished independent arrivals during a fixed time from splitting a fixed total between detectors. Linked electron recoil to the increase in photon wavelength. |
| Atomic structure | The connection between a measured spectral line and negative atomic energies is easy to miss. | Explained large deflections, acceleration at constant speed, and the energy reference for bound states. Revisited the 656 nm line by subtracting two negative energies. |
| Franck–Hertz | Losing energy does not by itself explain why current recovers. | Traced where a collision occurs relative to the collector and how much room the electron has to accelerate again. |
| Electron diffraction | The nickel and graphite calculations use different path differences. | Distinguished surface rows from crystal planes. Added a graphite calculation students can compare with the 1.42 cm inner ring at 3000 V. Checked the nickel geometry against the [University of Maryland lecture diagram](https://physics.umd.edu/courses/Phys401/AnlageSpring21/Davisson-Germer%20Experiment%20on%20electron%20diffraction.pdf#page=3). |
| Two slits and Mach–Zehnder | The complex notation precedes Chapter 2. | Introduced amplitude arrows, converted pixel probabilities into hits per 1,000 electrons, and traced the splitter reflections. Added a 500-photon comparison with path detection off and on. |
| Interaction-free measurement | A one-trial success rate of one quarter becomes one third without a calculation. | Separated absorbed photons from surviving photons and solved the retry equation. Explained why an ordinary detector click leaves the result inconclusive. |
| Evidence summary | Some claims ruled out more than the measurements established. | Named the specific failed predictions for equipartition, electron emission, scattering, atomic excitation, and interference. |

## Suggested follow-up

Consider making the concept scores collapsible so readers can reach the opening experiment sooner. The table is part of the book’s shared chapter structure, so this edit leaves it in place. A useful classroom check would be to ask students to predict what happens at a dark pixel when one slit closes, then explain the result with two arrows.

## Verification

- Zensical strict build, chapter mascot validation, and Git whitespace checks passed.
- Confirmed the chapter is in the navigation and all 18 iframe targets exist in the built site. Inspected the generated HTML for equation markup.
- Recalculated the Planck energy fractions, sodium collection time, graphite ring radius, and expected detector count. Compared the graphite and interferometer examples with the simulation code. Interactive controls were not exercised in a browser.
- The repository has no local scripts directory. The mascot validator came from the book installer.
