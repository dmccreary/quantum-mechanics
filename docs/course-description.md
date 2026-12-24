---
title: Course Description for Course Quantum Mechanics
description: A detailed course description for Quantum Mechanics including overview, topics covered and learning objectives in the format of the 2001 Bloom Taxonomy
quality_score: 98
---

# Course Description

**Title:** Quantum Mechanics

**Target Audience:** College undergraduates majoring in physics, typically in the third or fourth year.

**Prerequisites:**

- A strong background in Calculus, including multivariable and vector calculus
- Introductory physics: mechanics, electromagnetism, and waves

Linear algebra, ordinary differential equations, complex numbers, and an earlier modern physics course are helpful but not assumed. The book reviews the mathematics where it is first needed.

## Course Overview

Quantum mechanics is the framework behind atoms, molecules, solids, lasers, semiconductors, and quantum information. It is also the first course in which many physics majors must reason about a theory whose basic objects, state vectors and probability amplitudes, cannot be observed directly.

This book covers a two-semester upper-division sequence. It takes a wavefunctions-first path: it starts from the experiments that classical physics cannot explain, solves the Schrödinger equation in one dimension, builds the general formalism, and then applies it to three dimensions, spin, many-particle systems, and approximation methods. Interactive MicroSims let students change a potential, a state, or a measurement and see what happens to the probabilities.

The book puts the value of quantum mechanics where it is already proven: chemistry, materials, semiconductors, lasers, medical imaging, timekeeping, and measurement. Quantum sensing receives particular attention.

## Position on Quantum Computing

This book takes a **very skeptical** view of the economic prospects of quantum computing: it may never become economically viable. The stance is pro-evidence, not anti-quantum, and the arguments of proponents are presented accurately before they are tested. A quantum computer that does something physically interesting is not the same as one that earns more than it costs. Every claim of industrial value is tested against these questions:

- Is the problem one that a business pays to have solved?
- Is the comparison with the best classical method on current hardware?
- Does the speedup survive error correction, data loading, and readout costs?
- Is the result independently reproduced, or only announced by a vendor?
- Is the revenue from solving problems, or from research contracts, hardware sales, and unrelated business lines?

Skepticism about the economics is not doubt about the physics. The book states what evidence would change its position, and dates each claim about the state of the field. The companion book [A Skeptic's Guide to Quantum Computing](https://dmccreary.github.io/quantum-computing/) treats investment risk, cognitive bias, and technology hype in depth.

- **First semester:** topics 1 through 9
- **Second semester:** topics 10 through 20

## Main Topics Covered

1. **Experimental foundations:** blackbody radiation, photoelectric and Compton effects, atomic spectra, matter waves, two-slit and Mach-Zehnder interference, superposition
2. **Mathematical tools:** complex numbers, probability, linear algebra in complex vector spaces, Fourier transforms, and the differential equations used in the course
3. **The wavefunction and the Schrödinger equation:** Born rule, normalization, probability current, time-dependent and time-independent equations, stationary states, wave packets
4. **One-dimensional bound states:** infinite and finite square wells, delta-function potentials, node theorem, numerical solution by the shooting method
5. **The harmonic oscillator:** series solution, Hermite polynomials, raising and lowering operators, coherent states
6. **Unbound states and tunneling:** free particle, reflection and transmission, tunneling, resonances
7. **Formalism:** Hilbert space, Dirac notation, Hermitian and unitary operators, eigenvalue problems, commutators, matrix representation, uncertainty relations
8. **Postulates, measurement, and time evolution:** measurement postulate, expectation values, Ehrenfest theorem, Schrödinger and Heisenberg pictures
9. **Three dimensions and the hydrogen atom:** separation of variables, infinite spherical well, central potentials, spherical harmonics, radial equation, hydrogen energy levels and orbitals
10. **Angular momentum and spin:** ladder operators, Stern-Gerlach experiments, spin one-half, Pauli matrices, electrons in magnetic fields, addition of angular momenta
11. **Two-state systems:** Larmor and Rabi oscillations, magnetic resonance, the ammonia molecule, qubits
12. **Identical particles:** bosons and fermions, exchange symmetry and exchange interaction, Pauli exclusion principle, helium, the periodic table
13. **Entanglement and nonlocality:** composite systems, the EPR argument, Bell's inequalities, the no-cloning theorem
14. **Symmetries and conservation laws:** translations, rotations, parity, degeneracy, selection rules
15. **Time-independent approximation methods:** nondegenerate and degenerate perturbation theory, fine structure, Zeeman effect, variational principle, WKB approximation
16. **Time-dependent perturbation theory:** transitions, Fermi's golden rule, emission and absorption of radiation, selection rules for atomic transitions
17. **Introduction to scattering:** cross sections and the Born approximation
18. **Quantum mechanics at work:** band gaps and semiconductors, transistors and flash memory, LEDs and solar cells, lasers, scanning tunneling microscopy, magnetic resonance imaging, quantum chemistry and materials
19. **Quantum sensing:** atomic clocks, atom interferometry and gravimeters, magnetometers (SQUIDs, optically pumped, nitrogen-vacancy centers), squeezed light, standard quantum limit and Heisenberg limit, decoherence and coherence times, path from laboratory to product
20. **Applied quantum computing in industry:** qubits and gates, what Shor's and Grover's algorithms can and cannot do, physics barriers (decoherence, error correction overhead, qubit connectivity, cryogenics), hardware platforms, technology readiness levels, the general purpose technology test, expected value of an investment, industrial pilots in chemistry, optimization, finance, and machine learning, classical competitors, quantum revenue and investment, post-quantum cryptography

## Topics Not Covered

These are left to graduate courses or specialized courses:

- Relativistic quantum mechanics (Klein-Gordon and Dirac equations)
- Quantum field theory and second quantization
- Path integral formulation
- Partial-wave analysis and advanced scattering theory
- Hartree-Fock and computational quantum chemistry
- The Wigner-Eckart theorem, tensor operators, and formal group theory
- Advanced theory of open quantum systems (master equations)
- Condensed matter theory beyond a simple model of band gaps
- Quantum algorithm design, the theory of error-correcting codes, hardware engineering, and vendor programming toolkits
- Detailed comparison of the interpretations of quantum mechanics

## Learning Outcomes

After completing this course, students will be able to:

### Remember
*Retrieving, recognizing, and recalling relevant knowledge from long-term memory.*

- State the postulates of quantum mechanics
- Write the time-dependent and time-independent Schrödinger equations
- Recall the energy levels of the infinite square well, the harmonic oscillator, and the hydrogen atom
- List the canonical commutation relations and the angular momentum commutation relations
- Name the main types of quantum sensors and the quantity each one measures
- Identify the quantum numbers of hydrogen and their allowed values
- Define Hilbert space, Hermitian operator, unitary operator, eigenstate, and degeneracy

### Understand
*Constructing meaning from instructional messages, including oral, written, and graphic communication.*

- Explain the Born rule and the role of normalization
- Describe why boundary conditions lead to quantized energies
- Interpret the uncertainty principle as a property of states, not a flaw in instruments
- Summarize what the Stern-Gerlach experiments show about spin and measurement
- Distinguish a superposition from a statistical mixture
- Explain how exchange symmetry leads to the Pauli exclusion principle
- Explain the quantum principle behind lasers, transistors, magnetic resonance imaging, and atomic clocks
- Explain why decoherence limits both sensors and quantum computers
- Translate between wavefunction, Dirac, and matrix descriptions of the same state

### Apply
*Carrying out or using a procedure in a given situation.*

- Solve the Schrödinger equation for piecewise-constant potentials
- Calculate probabilities, expectation values, and uncertainties for a given state
- Use ladder operators to evaluate matrix elements for the oscillator and angular momentum
- Compute the time evolution of a superposition of energy eigenstates
- Add two angular momenta and construct the coupled states
- Apply perturbation theory and the variational principle to estimate energies
- Compute transition rates with Fermi's golden rule
- Estimate the sensitivity of a quantum sensor from its particle number and coherence time
- Estimate the physical qubits and run time an industrial quantum computation would need
- Classify quantum computing and quantum sensing technologies by technology readiness level
- Compare the expected value of an investment in quantum computing with one in quantum sensing

### Analyze
*Breaking material into constituent parts and determining how the parts relate to one another and to an overall structure or purpose.*

- Separate the three-dimensional Schrödinger equation into radial and angular parts
- Use symmetry to predict degeneracies and forbidden transitions
- Decompose a wave packet into momentum components and explain how it spreads
- Trace which terms in the hydrogen Hamiltonian produce each level splitting
- Compare the predictions of entangled and separable states
- Break a claim of quantum advantage into its problem, classical baseline, hardware cost, and evidence
- Distinguish quantum computing revenue from research funding, hardware sales, and unrelated business lines
- Separate the engineering barriers to large-scale quantum computing from the limits set by physics
- Examine limiting cases to connect quantum results with classical mechanics

### Evaluate
*Making judgments based on criteria and standards through checking and critiquing.*

- Judge whether an approximation method is valid for a given problem and estimate its error
- Check solutions using units, normalization, boundary conditions, and limiting cases
- Critique common misconceptions about measurement, uncertainty, and wave-particle duality
- Assess the evidence that Bell test experiments give against local hidden-variable theories
- Judge the economic case for a proposed industrial use of quantum computing against the best classical alternative
- Assess whether a quantum sensor offers enough over a classical one to justify its cost
- Defend the choice of basis or representation for a calculation
- Evaluate the accuracy of a numerical solution by comparing it with analytic results

### Create
*Putting elements together to form a coherent or functional whole; reorganizing elements into a new pattern or structure.*

- Design a potential well that produces a chosen set of bound-state properties
- Construct a trial wavefunction for the variational method and improve it
- Build a numerical solver for bound states in an arbitrary one-dimensional potential
- Design a sequence of Stern-Gerlach analyzers or qubit operations that prepares a target state
- Write an evidence-based investment or research memo on a quantum technology, stating what would change the recommendation
- **Capstone ideas:**
    - A simulation of wave packet tunneling through a designed barrier, with a comparison to the analytic transmission coefficient
    - A numerical and perturbative study of the Stark or Zeeman effect in hydrogen
    - A simulated Bell test that compares quantum predictions with a local hidden-variable model
    - A magnetic resonance model that predicts Rabi oscillations under realistic detuning
    - A design study of a quantum sensor for an industrial problem, with a sensitivity budget and a classical comparison
    - An audit of a published claim of quantum computing value
