# Clarity review for Chapters 2–20

Each log identifies the gap and quotes the revised passage. The links in the middle column open the chapter source.

| Change log | Chapter | Main teaching question |
|---|---|---|
| [2](chapter-02-changes.md) | [Complex Numbers, Probability, and Linear Algebra](../docs/chapters/02-complex-numbers-probability-linear-algebra/index.md) | When do we add amplitudes, and when do we add probabilities? |
| [3](chapter-03-changes.md) | [Differential Equations, Fourier Analysis, and Hamiltonian Mechanics](../docs/chapters/03-differential-equations-fourier-hamiltonian/index.md) | How does a discrete set of wave numbers become a continuum? |
| [4](chapter-04-changes.md) | [The Wavefunction and the Schrödinger Equation](../docs/chapters/04-wavefunction-schrodinger-equation/index.md) | How does a change of variables affect the normalization of a wavefunction? |
| [5](chapter-05-changes.md) | [Bound States and the Harmonic Oscillator](../docs/chapters/05-bound-states-harmonic-oscillator/index.md) | How do matching conditions select bound states at the edge of a finite well? |
| [6](chapter-06-changes.md) | [Wave Packets, Scattering, and Tunneling](../docs/chapters/06-wave-packets-scattering-tunneling/index.md) | Why can a finite barrier transmit when a step reflects everything below threshold? |
| [7](chapter-07-changes.md) | [Hilbert Space, Operators, and Uncertainty](../docs/chapters/07-hilbert-space-operators-uncertainty/index.md) | How can one state have different columns in two bases? |
| [8](chapter-08-changes.md) | [Measurement, Time Evolution, and Symmetry](../docs/chapters/08-measurement-time-evolution-symmetry/index.md) | Which trials count when we predict the result of a second measurement? |
| [9](chapter-09-changes.md) | [Three Dimensions and the Hydrogen Atom](../docs/chapters/09-three-dimensions-hydrogen-atom/index.md) | Why do the density at a point and the probability in a shell peak at different radii? |
| [10](chapter-10-changes.md) | [Angular Momentum and Spin](../docs/chapters/10-angular-momentum-spin/index.md) | What fraction of a beam passes a sequence of spin analyzers? |
| [11](chapter-11-changes.md) | [Two-State Systems and Magnetic Resonance](../docs/chapters/11-two-state-systems-magnetic-resonance/index.md) | How do the drive frequency and field strength set a pulse duration? |
| [12](chapter-12-changes.md) | [Identical Particles and Atomic Structure](../docs/chapters/12-identical-particles-atomic-structure/index.md) | How can identical electrons occupy the same spatial orbital? |
| [13](chapter-13-changes.md) | [Entanglement, Bell Inequalities, and Decoherence](../docs/chapters/13-entanglement-bell-decoherence/index.md) | How do we turn paired detector readings into a Bell correlation? |
| [14](chapter-14-changes.md) | [Perturbation, Variational, and WKB Methods](../docs/chapters/14-perturbation-variational-wkb/index.md) | When is an energy correction small enough for perturbation theory? |
| [15](chapter-15-changes.md) | [Transitions, Radiation, and Scattering Theory](../docs/chapters/15-transitions-radiation-scattering/index.md) | Why does the transition probability stay finite at resonance? |
| [16](chapter-16-changes.md) | [Quantum Mechanics at Work](../docs/chapters/16-quantum-mechanics-at-work/index.md) | What balances carrier diffusion in a junction at equilibrium? |
| [17](chapter-17-changes.md) | [Quantum Sensing: Limits and Methods](../docs/chapters/17-quantum-sensing-limits-methods/index.md) | How does counting noise turn into uncertainty in phase? |
| [18](chapter-18-changes.md) | [Quantum Sensors: Clocks, Atoms, and Products](../docs/chapters/18-quantum-sensors-clocks-products/index.md) | Which improvement would most reduce a magnetometer’s total noise? |
| [19](chapter-19-changes.md) | [Quantum Computing: Qubits, Algorithms, and Barriers](../docs/chapters/19-quantum-computing-qubits-barriers/index.md) | What do gate count, circuit depth and repeated measurements tell us about run time? |
| [20](chapter-20-changes.md) | [The Economics of Quantum Computing: Testing the Claims](../docs/chapters/20-economics-of-quantum-computing/index.md) | How much of a speedup survives preparation and verification? |

## Verification

Zensical and MkDocs both passed strict builds. The mascot validator passed all 19 chapters. Each chapter appears in the navigation. Every quoted revision was checked against its source, and the math in those excerpts was checked in the generated HTML. Relative links and iframe targets in the chapter articles resolved locally. Git reported no whitespace errors in the chapter edits.

The review focused on explanations and transitions. It did not include a browser test of the simulations or a fresh audit of existing external citations. The repository had no local scripts directory. MkDocs also listed two existing pages outside navigation, the mascot character sheet and the course description assessment.
