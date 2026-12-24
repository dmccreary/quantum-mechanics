# Quantum Mechanics FAQ

Answers to common questions about this book and the ideas in it. For one-line definitions, see the [Glossary](glossary.md).

## Getting Started Questions

### What is this book about?

This book is an upper-division course in quantum mechanics, covering the framework behind atoms, molecules, solids, lasers, semiconductors, and quantum information. It takes a **wavefunctions-first** path. You begin with the experiments that classical physics cannot explain, solve the Schrödinger equation in one dimension, build the general formalism, and then apply it to three dimensions, spin, many-particle systems, and approximation methods.

The last five chapters turn to use: established quantum devices, quantum sensing, and quantum computing. See the [Course Description](course-description.md) for the full topic list and the [chapter overview](chapters/index.md) for the order.

### Who is this book written for?

It is written for **college undergraduates majoring in physics**, typically in the third or fourth year. You should be comfortable with calculus and with introductory mechanics, electromagnetism, and waves.

Instructors can use it for a two-semester sequence, and self-learners with the same background can read it in order. It is not a graduate text: relativistic quantum mechanics, quantum field theory, path integrals, and advanced scattering theory are deliberately left out. The [About](about.md) page summarizes the intended audience.

### What do I need to know before I start?

The required background is:

- A strong grounding in calculus, including multivariable and vector calculus
- Introductory physics: mechanics, electromagnetism, and waves

Linear algebra, ordinary differential equations, complex numbers, and an earlier modern physics course are helpful but **not assumed**. The book reviews the mathematics where it is first needed, mostly in [Chapter 2](chapters/02-complex-numbers-probability-linear-algebra/index.md) and [Chapter 3](chapters/03-differential-equations-fourier-hamiltonian/index.md).

For example, if you can evaluate a volume integral in spherical coordinates but have never met a Hermitian matrix, you are ready: the first skill is expected, and the second is taught.

### What will I be able to do after finishing the book?

You will be able to solve the Schrödinger equation for standard potentials, calculate probabilities, expectation values, and uncertainties, and translate between wavefunction, Dirac, and matrix descriptions of a state. You will add angular momenta, apply perturbation theory and the variational principle, and compute transition rates with Fermi's golden rule.

The book also asks you to judge claims. For example, given a proposed quantum sensor, you should be able to estimate its noise floor and compare it with the classical instrument a buyer would otherwise choose. Given a claim of quantum computing value, you should be able to name the baseline, the full cost, and the evidence that would change your mind. The full list of outcomes is in the [Course Description](course-description.md).

### How is the book organized?

There are twenty chapters in dependency order, so each concept appears after the concepts it rests on.

- **Chapters 1–3:** experimental foundations and mathematical tools
- **Chapters 4–6:** the wavefunction, bound states, wave packets, and tunneling
- **Chapters 7–8:** Hilbert space, measurement, time evolution, and symmetry
- **Chapters 9–15:** hydrogen, spin, two-state systems, many particles, entanglement, and approximation methods
- **Chapters 16–20:** quantum mechanics at work, quantum sensing, and quantum computing

Roughly, the first eight or nine chapters suit a first semester and the rest a second. Start with [Chapter 1](chapters/01-classical-physics-breaks/index.md), or browse the [chapter overview](chapters/index.md).

### How much time and effort does the book take?

Plan on a two-semester course. The twenty chapters hold roughly 130,000 words plus a large amount of mathematics, so reading speed for prose is a poor guide: a page with a derivation can take far longer than a page of text.

A practical approach is to read a section, redo its worked example on paper without looking, and only then move on. Chapters differ in density. For example, [Chapter 7](chapters/07-hilbert-space-operators-uncertainty/index.md) introduces the abstract formalism in a compact space and usually needs a second pass, while [Chapter 16](chapters/16-quantum-mechanics-at-work/index.md) applies results you already have. If a chapter feels opaque, check its Prerequisites section and revisit the listed material first.

### What is a MicroSim and how do I use one?

A **MicroSim** is a small interactive simulation that runs in your browser. You change a potential, a state, or a measurement with sliders and buttons and watch what happens to the probabilities.

Use one as an experiment, not a video. Predict the result first, then change one control and see whether you were right. For example, in [Two Slits, One Particle at a Time](sims/two-slit-single-particle/index.md), decide what pattern you expect before particles accumulate, then watch individual detections build it up. In the [Mach-Zehnder Interferometer](sims/mach-zehnder-interferometer/index.md) sim, predict which detector fires before changing the paths.

The [list of MicroSims](sims/index.md) is the place to browse what has been published.

### What is the learning graph and why should I care?

The learning graph is a map of the book's concepts, with a link from each concept to the concepts it directly depends on. It has no cycles, so it defines a valid order for learning.

It is useful when you are stuck. For example, if the hydrogen atom is not making sense, the graph shows that it rests on the Coulomb potential, power series solutions, and spherical harmonics, and you can trace any of those further back. Instead of rereading the whole book, you can find the specific gap. Start with the [Learning Graph introduction](learning-graph/index.md), browse the [concept list](learning-graph/concept-list.md), or explore the [graph viewer](sims/graph-viewer/index.md).

### Who is Fermi the Ferret?

Fermi the Ferret is the book's learning mascot: curious, direct, and fond of the question "But does the math check out?" Fermi appears in colored callout boxes, and each pose is a signal about what kind of help is in the box:

- **Welcome:** why the chapter is worth your time
- **Thinking:** a shift in mental model worth pausing over
- **Tip:** a shortcut or sanity check
- **Warning:** a common mistake and how to avoid it
- **Encouragement:** a passage that many readers find hard
- **Celebration:** what you have just mastered

When reviewing before an exam, skimming the warning and tip boxes is a quick way to find the traps. Fermi introduces themselves in [Chapter 1](chapters/01-classical-physics-breaks/index.md).

### Why does the book take a skeptical view of quantum computing?

The book takes a **very skeptical** view of the *economic* prospects of quantum computing: it may never become economically viable. This is a judgment about costs, competitors, and customers. It is not doubt about quantum mechanics, which the book uses without reservation, and it is not certainty.

A quantum computer can do something physically interesting and still fail to earn more than it costs. The book therefore tests each claim against a current classical baseline, the full cost of error correction, loading, and readout, and independent reproduction. It also presents proponents' evidence, and states what would change the conclusion. See [Chapter 20](chapters/20-economics-of-quantum-computing/index.md). The companion book [A Skeptic's Guide to Quantum Computing](https://dmccreary.github.io/quantum-computing/) goes further.

### Where can I find definitions and search the book?

Three tools help you find things:

- The [Glossary](glossary.md) gives a short definition of every concept in the learning graph.
- The search box at the top of each page finds a term anywhere in the book.
- The [Learning Graph](learning-graph/index.md) shows what a concept depends on.

For example, if a chapter uses "projector" and you have forgotten the meaning, the glossary gives the one-line definition, and searching takes you to [Chapter 7](chapters/07-hilbert-space-operators-uncertainty/index.md), where it is developed. Each chapter also begins with a table of the concepts it covers and ends with Key Takeaways, which make a fast review.

### Can I teach from this book or reuse its material?

Yes, within the terms on the [License](license.md) page, which you should read before copying or adapting anything.

For teaching, the dependency ordering makes it straightforward to assign chapters in sequence. You can use MicroSims as lecture demonstrations by asking students to predict an outcome before you change a control. For example, project a double-well or tunneling simulation, take a vote on what will happen, and then run it. The [Course Description](course-description.md) lists learning outcomes by Bloom's Taxonomy level and several capstone project ideas, including a simulated Bell test and an audit of a published quantum computing claim.

## Core Concepts

### Why does classical physics fail to explain atoms and light?

Several observations contradict classical predictions:

- **Blackbody radiation:** classical theory predicts ever more power at short wavelengths, the ultraviolet catastrophe.
- **Atomic stability:** an orbiting electron accelerates, so it should radiate and spiral into the nucleus almost instantly.
- **Spectral lines:** atoms emit only sharp, specific wavelengths, while a spiraling electron would emit a continuum.
- **Photoelectric effect:** the maximum electron energy depends on light frequency, not intensity.

No single patch fixes all of these. They point toward energy exchanged in discrete amounts and matter with wave properties. [Chapter 1](chapters/01-classical-physics-breaks/index.md) walks through the evidence.

### What is the Planck constant and where does it show up?

The **Planck constant** \( h \approx 6.626\times10^{-34} \) J s sets the scale of quantum effects. Its reduced form is \( \hbar = h/2\pi \).

It links particle-like and wave-like quantities: a photon of frequency \( f \) has energy \( E = hf \), and a particle of momentum \( p \) has wavelength \( \lambda = h/p \). It also appears in the Schrödinger equation and in every commutation relation.

For example, a photon's energy in electron volts is very nearly 1240 divided by its wavelength in nanometers, so green light near 530 nm carries about 2.3 eV. See [Chapter 1](chapters/01-classical-physics-breaks/index.md).

### What is wave-particle duality?

**Wave-particle duality** is the observation that light and matter show interference, as waves do, yet are detected in localized, countable events, as particles are.

In a two-slit experiment run one electron at a time, each electron makes a single dot, but thousands of dots build up interference fringes. Quantum mechanics does not say the electron switches between two natures. It assigns amplitudes to the alternatives, adds them, and squares the result to get the probability of each detection.

The de Broglie relation \( \lambda = h/p \) sets the fringe spacing. For example, electrons accelerated through 100 V have a wavelength of about 0.12 nm, comparable to atomic spacings, which is why crystals diffract them. See [Chapter 1](chapters/01-classical-physics-breaks/index.md).

### What is a wavefunction?

A **wavefunction** \( \Psi(x,t) \) is a complex-valued function that describes the state of a particle. Its value is a probability amplitude, not a probability.

The **Born rule** turns it into predictions: \( |\Psi(x,t)|^2\,dx \) is the probability of finding the particle between \( x \) and \( x+dx \). Because the particle must be somewhere, the wavefunction is normalized so that \( \int |\Psi|^2 dx = 1 \).

For example, the ground state of a box of width \( L \) is \( \sqrt{2/L}\,\sin(\pi x/L) \). The prefactor is what normalization requires, and it carries units of one over the square root of length. See [Chapter 4](chapters/04-wavefunction-schrodinger-equation/index.md).

### What is the superposition principle?

The **superposition principle** says that if two wavefunctions are possible states, any normalized complex combination of them is also a possible state. It follows from the linearity of the Schrödinger equation.

The important consequence is interference. For \( \Psi = c_1\psi_1 + c_2\psi_2 \), the probability density contains cross terms that depend on the **relative phase** between \( c_1 \) and \( c_2 \). A global phase multiplying the whole state changes nothing observable.

For example, \( (\psi_1+\psi_2)/\sqrt2 \) and \( (\psi_1-\psi_2)/\sqrt2 \) assign the same probability to each component, yet their densities in space differ. See [Chapter 4](chapters/04-wavefunction-schrodinger-equation/index.md).

### What does the Schrödinger equation do?

The **Schrödinger equation** tells you how a state changes in time:

\[ i\hbar\,\frac{\partial\Psi}{\partial t} = \hat{H}\Psi \]

The Hamiltonian operator \( \hat H \) represents the total energy. For one particle in one dimension it is \( -(\hbar^2/2m)\,\partial^2/\partial x^2 + V(x,t) \), a kinetic term plus the potential energy function.

It plays the role that Newton's second law plays classically: given the potential and the initial state, it determines the state at later times. The evolution is deterministic. Probability enters when you measure. For example, choosing \( V = 0 \) gives a free particle, while \( V = \tfrac12 m\omega^2x^2 \) gives the harmonic oscillator. See [Chapter 4](chapters/04-wavefunction-schrodinger-equation/index.md).

### Why are bound-state energies quantized?

Energies are quantized because a bound-state wavefunction must satisfy conditions at **both** ends. The differential equation can be solved for any energy, but only special energies give a solution that is continuous, normalizable, and well behaved everywhere.

For example, in an infinite square well of width \( L \), the wavefunction must vanish at both walls. That allows only a whole number of half wavelengths, giving \( E_n = n^2\pi^2\hbar^2/(2mL^2) \) for \( n = 1, 2, 3, \dots \)

A free particle has no such pair of conditions, so its energy is continuous. Whenever you meet a quantum number, look for the condition that produced it. See [Chapter 5](chapters/05-bound-states-harmonic-oscillator/index.md).

### What is a stationary state?

A **stationary state** is a solution \( \Psi(x,t) = \psi(x)\,e^{-iEt/\hbar} \), where \( \psi \) is an energy eigenfunction satisfying the time-independent equation \( \hat H\psi = E\psi \).

The state does evolve, but only by a global phase, so the probability density and the probability of every measurement outcome stay constant.

Stationary states are also the building blocks for general motion. Expand any initial state in energy eigenstates, attach \( e^{-iE_nt/\hbar} \) to each term, and you have the solution. For example, an equal mix of two box states sloshes back and forth at frequency \( (E_2-E_1)/h \). See [Chapter 4](chapters/04-wavefunction-schrodinger-equation/index.md) and [Chapter 8](chapters/08-measurement-time-evolution-symmetry/index.md).

### What is the Heisenberg uncertainty principle?

The **Heisenberg uncertainty principle** states that \( \sigma_x\sigma_p \ge \hbar/2 \), where each \( \sigma \) is the standard deviation of outcomes over many identically prepared systems.

It is a property of the state, not a flaw in instruments. Position and momentum wavefunctions are Fourier transforms of each other, so squeezing one spreads the other. More generally, \( \sigma_A\sigma_B \ge \tfrac12|\langle[\hat A,\hat B]\rangle| \).

For example, confining an electron to about 0.1 nm forces a momentum spread of at least \( \hbar/(2\times 0.1\text{ nm}) \), which implies kinetic energy of order an electron volt. That is the scale of atomic physics. See [Chapter 4](chapters/04-wavefunction-schrodinger-equation/index.md) and [Chapter 7](chapters/07-hilbert-space-operators-uncertainty/index.md).

### What is an operator and how does it relate to a measurement?

An **operator** maps states to states. Each measurable quantity, or observable, is represented by a Hermitian operator. Its eigenvalues are the possible results, and they are real. Its eigenstates are the states that give a particular result with certainty.

For example, in position space the position operator multiplies by \( x \), and the momentum operator is \( -i\hbar\,d/dx \). A plane wave \( e^{ikx} \) is an eigenfunction of momentum with eigenvalue \( \hbar k \).

Applying an operator to a state is a mathematical step, not the physical act of measuring. Measurement is described with projectors. See [Chapter 7](chapters/07-hilbert-space-operators-uncertainty/index.md).

### What happens when you measure a quantum system?

For an ideal **projective measurement** of an observable:

1. The result is one of the operator's eigenvalues.
2. The probability of result \( a_n \) is \( \langle\psi|\hat P_n|\psi\rangle \), where \( \hat P_n \) projects onto that eigenvalue's subspace.
3. Immediately afterward the state is \( \hat P_n|\psi\rangle \), renormalized.

An immediate repeat of the same measurement gives the same result. For example, if a spin in the \( +x \) state is measured along \( z \), each outcome has probability one half. If you get up, a second \( z \) measurement gives up with certainty, but a following \( x \) measurement is random again. See [Chapter 8](chapters/08-measurement-time-evolution-symmetry/index.md).

### How does a superposition of energy states change in time?

For a time-independent Hamiltonian, follow three steps:

1. Expand the initial state in energy eigenstates, with \( c_n = \langle n|\psi(0)\rangle \).
2. Multiply each coefficient by \( e^{-iE_nt/\hbar} \).
3. Recombine.

This is the action of the time evolution operator \( \hat U(t) = e^{-i\hat Ht/\hbar} \).

For example, start with \( (|1\rangle + |2\rangle)/\sqrt2 \). The probabilities of measuring \( E_1 \) and \( E_2 \) stay at one half forever, but the relative phase advances at \( (E_2-E_1)/\hbar \), so quantities such as \( \langle x\rangle \) can oscillate. If your energy probabilities change with time, something has gone wrong. See [Chapter 8](chapters/08-measurement-time-evolution-symmetry/index.md).

### Why is the harmonic oscillator so important?

Almost any potential looks parabolic near a stable minimum, so the **quantum harmonic oscillator** is the first approximation for small vibrations of many systems.

Its energies are \( E_n = \hbar\omega(n+\tfrac12) \): equally spaced, with a nonzero ground-state (zero-point) energy. It can be solved by power series, giving Hermite polynomials, or algebraically with ladder operators that move one rung up or down.

For example, molecular vibrations are nearly harmonic at low excitation, which is why molecules absorb characteristic infrared frequencies. The equal spacing fails at high levels, where the real potential flattens toward dissociation. See [Chapter 5](chapters/05-bound-states-harmonic-oscillator/index.md) and [Chapter 16](chapters/16-quantum-mechanics-at-work/index.md).

### What is quantum tunneling?

**Quantum tunneling** is transmission through a region where the particle's energy is below the potential energy, which classical mechanics forbids.

Inside the barrier the wavefunction decays roughly as \( e^{-\kappa x} \), with \( \kappa = \sqrt{2m(V_0-E)}/\hbar \). If the barrier is thin enough, a nonzero amplitude emerges on the far side. For a thick barrier, transmission scales approximately as \( e^{-2\kappa a} \), so it is extremely sensitive to the width \( a \).

For example, that sensitivity lets a scanning tunneling microscope detect height changes far smaller than an atom. Tunneling also explains alpha decay and stores charge in flash memory. See [Chapter 6](chapters/06-wave-packets-scattering-tunneling/index.md).

### What is Dirac notation?

**Dirac notation** writes a state as a ket \( |\psi\rangle \), a vector in Hilbert space, independent of any basis. The corresponding bra \( \langle\psi| \) lives in the dual space, and \( \langle\phi|\psi\rangle \) is the inner product.

Familiar functions are components of the ket. For example, \( \psi(x) = \langle x|\psi\rangle \) is the position representation, \( \phi(p) = \langle p|\psi\rangle \) the momentum representation, and \( c_n = \langle n|\psi\rangle \) the energy representation. They all describe one state.

Remember that bras carry complex conjugates: the bra of \( i|\phi\rangle \) is \( -i\langle\phi| \). See [Chapter 7](chapters/07-hilbert-space-operators-uncertainty/index.md).

### How is the hydrogen atom solved?

The strategy exploits symmetry:

1. Replace the electron and proton with one particle of **reduced mass** in a Coulomb potential.
2. Because the potential depends only on \( r \), write \( \psi = R(r)\,Y(\theta,\phi) \).
3. The angular equation gives spherical harmonics, labeled \( \ell \) and \( m_\ell \).
4. The radial equation behaves like a one-dimensional problem in an effective potential that includes a centrifugal barrier.
5. Requiring a normalizable solution quantizes the energy.

The result is \( E_n \approx -13.6\ \text{eV}/n^2 \). The same method applies to any central potential; only the radial equation changes. See [Chapter 9](chapters/09-three-dimensions-hydrogen-atom/index.md).

### What do the hydrogen quantum numbers mean?

A hydrogen orbital is labeled by three integers, plus a spin label:

- **Principal number** \( n = 1,2,3,\dots \) sets the energy and overall size.
- **Orbital number** \( \ell = 0,1,\dots,n-1 \) sets the magnitude of orbital angular momentum, \( \sqrt{\ell(\ell+1)}\,\hbar \).
- **Magnetic number** \( m_\ell = -\ell,\dots,\ell \) gives its \( z \) component, \( m_\ell\hbar \).
- **Spin projection** \( m_s = \pm\tfrac12 \).

Ignoring fine structure, level \( n \) holds \( 2n^2 \) states. For example, \( n=2 \) includes one 2s and three 2p orbitals, each with two spin states, for eight in all. See [Chapter 9](chapters/09-three-dimensions-hydrogen-atom/index.md).

### What is spin and how do we know it exists?

**Spin** is intrinsic angular momentum that a particle carries regardless of its motion through space. It is not a small ball rotating.

The evidence includes the Stern-Gerlach experiment: a beam of silver atoms passing through an inhomogeneous magnetic field splits into two spots, not a continuous smear. Orbital angular momentum gives an odd number of components, \( 2\ell+1 \), so two components require a half-integer value.

An electron has spin one-half. Its state is a two-component **spinor**, and its spin operators are \( \hbar/2 \) times the Pauli matrices. For example, \( (1,0)^T \) is spin up along \( z \). See [Chapter 10](chapters/10-angular-momentum-spin/index.md).

### How do two angular momenta combine?

Two angular momenta \( j_1 \) and \( j_2 \) combine into total values \( J = |j_1-j_2|, \dots, j_1+j_2 \) in integer steps. The \( z \) components simply add: \( M = m_1+m_2 \). The coefficients that express the coupled states in terms of product states are the Clebsch-Gordan coefficients.

For example, two spin one-half particles give:

- A **triplet** with \( J=1 \), symmetric under exchange
- A **singlet** with \( J=0 \), \( (|\uparrow\downarrow\rangle - |\downarrow\uparrow\rangle)/\sqrt2 \), antisymmetric

Check your count: \( 3 + 1 = 4 = 2\times2 \) states. See [Chapter 10](chapters/10-angular-momentum-spin/index.md).

### What is the Pauli exclusion principle?

The **Pauli exclusion principle** says that two identical fermions cannot occupy the same single-particle state.

It follows from exchange symmetry. Identical particles cannot be labeled, and the joint state of fermions must change sign when two are exchanged, while that of bosons stays the same. If two fermions were in the same state, swapping them would leave the state unchanged and also flip its sign, so it must be zero. A Slater determinant enforces this automatically.

For example, each atomic orbital holds at most two electrons, with opposite spins. That filling rule produces the shell structure behind the periodic table. See [Chapter 12](chapters/12-identical-particles-atomic-structure/index.md).

### What is entanglement?

A pure state of two systems is **entangled** if it cannot be written as a product of one state for each. The parts then have no individual pure states of their own.

For example, the singlet \( (|\uparrow\downarrow\rangle - |\downarrow\uparrow\rangle)/\sqrt2 \) is entangled. Measuring either spin alone gives a random result, yet the two results along a common axis are always opposite. Each particle's reduced density matrix is completely mixed, although the pair is in a definite state.

The correlations cannot be used to send a message, because neither side controls its outcomes. See [Chapter 13](chapters/13-entanglement-bell-decoherence/index.md).

### What is decoherence?

**Decoherence** is the loss of observable interference when a system becomes entangled with an environment that is not tracked. Its reduced density matrix loses off-diagonal terms in a basis selected by the interaction, and comes to resemble a classical mixture.

Two time scales are common: \( T_1 \) for relaxation of populations and \( T_2 \) for loss of phase coherence.

For example, a spin prepared along \( x \) in a fluctuating magnetic field accumulates an unknown phase. Averaged over runs, its \( x \) polarization decays. This limits both quantum sensors, which need phase to build up, and quantum computers, which need it preserved. See [Chapter 13](chapters/13-entanglement-bell-decoherence/index.md).

### What is perturbation theory?

**Perturbation theory** finds approximate solutions when \( \hat H = \hat H_0 + \lambda\hat H' \), where \( \hat H_0 \) is already solved and the extra term is small. Energies and states are expanded in powers of \( \lambda \).

The first-order energy shift is just the average of the perturbation in the unperturbed state, \( E_n^{(1)} = \langle n|\hat H'|n\rangle \). The second-order term sums over couplings to other states, divided by energy differences.

For example, when a level is degenerate those denominators vanish, so you must first diagonalize \( \hat H' \) inside the degenerate subspace. See [Chapter 14](chapters/14-perturbation-variational-wkb/index.md).

### How do atoms absorb and emit light?

An oscillating electromagnetic field acts as a time-dependent perturbation. Because light's wavelength is far larger than an atom, the field is nearly uniform across it, which gives the **electric dipole approximation**.

Three processes follow:

- **Absorption:** a photon raises the atom to a higher level.
- **Stimulated emission:** an incoming photon triggers emission of another into the same mode.
- **Spontaneous emission:** an excited atom decays with no applied field.

Selection rules say which dipole transitions are allowed. For example, \( \Delta\ell = \pm1 \), so hydrogen's 2s state cannot decay to 1s by a single dipole photon. See [Chapter 15](chapters/15-transitions-radiation-scattering/index.md).

### What is a band gap and why does it matter?

In a crystal, the periodic potential turns discrete atomic levels into **energy bands**, ranges of allowed energy. A **band gap** is a range with no allowed states.

Where the electrons stop filling determines the behavior. If the highest occupied level falls inside a band, the material conducts like a metal. If a band is completely full and a gap separates it from the next, the material is an insulator, or a semiconductor when the gap is small enough for heat, light, or doping to supply carriers.

For example, silicon's gap of about 1.1 eV underlies transistors and most solar cells, while diamond's much larger gap makes it insulating. See [Chapter 16](chapters/16-quantum-mechanics-at-work/index.md).

### How does a laser work?

A **laser** amplifies light by stimulated emission inside a cavity. Stimulated photons match the triggering photons in frequency, phase, and direction.

Net gain requires **population inversion**: more atoms in the upper level of the transition than in the lower one. Thermal equilibrium never gives this, so energy must be pumped in, usually through a three- or four-level scheme. Lasing begins when gain exceeds the cavity losses.

For example, a semiconductor laser pumps a PN junction with electric current, and its light carries data through optical fiber. See [Chapter 16](chapters/16-quantum-mechanics-at-work/index.md).

### What is a quantum sensor?

A **quantum sensor** uses a controllable quantum system to convert a physical quantity into a measurable change, typically a phase that is then read out as counts.

Examples include:

- Atomic clocks, which measure frequency and hence time
- SQUIDs, optically pumped magnetometers, and nitrogen-vacancy centers, which measure magnetic fields
- Atom-interferometer gravimeters, which measure acceleration due to gravity

A common method is Ramsey interferometry: prepare a superposition, let phase accumulate, then convert the phase into a population difference. Sensitivity is only one figure of merit; size, cost, stability, and accuracy also matter. See [Chapter 17](chapters/17-quantum-sensing-limits-methods/index.md) and [Chapter 18](chapters/18-quantum-sensors-clocks-products/index.md).

### What is a qubit?

A **qubit** is a two-state quantum system used to carry information. Its pure state is \( \alpha|0\rangle + \beta|1\rangle \), with \( |\alpha|^2 + |\beta|^2 = 1 \). Up to a global phase, it can be drawn as a point on the Bloch sphere, and single-qubit gates rotate that point.

A qubit is not a way to read out unlimited information. Measuring it gives one classical bit, and \( n \) qubits deliver at most \( n \) bits.

For example, an electron spin in a magnetic field is a qubit: a resonant pulse of the right length takes spin up to an equal superposition. See [Chapter 19](chapters/19-quantum-computing-qubits-barriers/index.md).

### What linear algebra do I need for quantum mechanics?

You need linear algebra over **complex** numbers:

- A vector space with an inner product, and an orthonormal basis in it
- Matrix algebra, including the determinant and trace
- Eigenvalues and eigenvectors, and matrix diagonalization
- The matrix exponential, which turns a Hamiltonian into time evolution
- The Gram-Schmidt procedure, for building an orthonormal basis from independent vectors

For example, the matrix \( \sigma_x \) has trace 0, determinant -1, and eigenvalues +1 and -1, with eigenvectors \( (1,\pm1)/\sqrt2 \). Since its square is the identity, \( e^{-i\theta\sigma_x} = \cos\theta - i\sigma_x\sin\theta \). If that calculation feels comfortable, you are well prepared. If not, work through [Chapter 2](chapters/02-complex-numbers-probability-linear-algebra/index.md).

### How do orbital angular momentum and three-dimensional problems fit together?

The 3D Schrodinger equation replaces the second derivative with the Laplacian. How you solve it depends on the shape of the potential.

A rectangular 3D infinite box separates in Cartesian coordinates into three one-dimensional problems. A spherically symmetric potential calls for angular and radial separation. The angular solutions are spherical harmonics, built from associated Legendre polynomials and a phase \( e^{im\phi} \). They are the eigenfunctions of orbital angular momentum.

For example, every central potential shares these angular functions. The infinite spherical well and hydrogen differ only in the radial equation. See [Chapter 9](chapters/09-three-dimensions-hydrogen-atom/index.md).

### How does a magnetic field act on a spin?

Angular momentum carries a magnetic moment: an orbital magnetic moment from orbital motion, and a spin magnetic moment from spin. The energy in a field is \( -\boldsymbol\mu\cdot\mathbf B \).

For a spin in a magnetic field that is static, the two energy states differ by \( \hbar\omega_L \), and the average spin direction rotates about the field. This is Larmor precession. A much weaker field oscillating near that frequency can flip the spin, which is magnetic resonance.

For example, nuclear magnetic resonance of protons is the basis of magnetic resonance imaging: a field gradient makes the frequency depend on position, and a Fourier transform recovers the image. See [Chapter 11](chapters/11-two-state-systems-magnetic-resonance/index.md) and [Chapter 16](chapters/16-quantum-mechanics-at-work/index.md).

### How does a PN junction lead to transistors, LEDs, and solar cells?

**Semiconductor doping** adds impurities that supply electrons (n-type) or holes (p-type). Where the two meet, a PN junction forms: carriers diffuse across, leaving a built-in electric field that lets current pass far more easily one way than the other.

Devices exploit that control:

- A transistor uses a voltage to switch or amplify current.
- A light-emitting diode emits photons when electrons and holes recombine.
- A solar cell runs the process in reverse, separating carriers created by light.
- A tunnel diode uses tunneling through a very thin junction.

For example, flash memory, a relative of the transistor, stores a bit as charge that tunnels onto an isolated gate. See [Chapter 16](chapters/16-quantum-mechanics-at-work/index.md).

### What is a quantum circuit?

A **quantum circuit** is a sequence of gates applied to qubits, followed by measurement. A multi-qubit register lives in the tensor product space of its qubits, so \( n \) qubits need \( 2^n \) amplitudes to describe.

A single-qubit gate is a unitary rotation. A two-qubit entangling gate, such as CNOT, creates correlations that no product state has. Together they can approximate any unitary operation. Computational complexity asks how the number of gates grows with problem size.

For example, a Hadamard gate followed by a CNOT turns two qubits in the zero state into a Bell state. The large state space does not mean large readout: measurement returns only \( n \) bits. See [Chapter 19](chapters/19-quantum-computing-qubits-barriers/index.md).

## Technical Detail Questions

### What is the difference between a probability amplitude and a probability?

A **probability amplitude** is a complex number. A **probability** is a real number from 0 to 1, obtained as the squared modulus of an amplitude, \( |c|^2 = c^*c \).

The difference matters because of the order of operations. When alternatives are indistinguishable, you add amplitudes first and then square. Classical probability adds probabilities.

For example, two routes with amplitudes \( \tfrac12 \) and \( -\tfrac12 \) give total probability zero, although each alone would give one quarter. No addition of nonnegative probabilities can cancel like that. Also note that \( |c|^2 \) is not \( c^2 \): for \( c = i/2 \), \( c^2 \) is negative. See [Chapter 4](chapters/04-wavefunction-schrodinger-equation/index.md).

### What is the difference between Hermitian and unitary operators?

Both are defined using the adjoint \( \hat A^\dagger \), the conjugate transpose in a matrix basis.

- A **Hermitian** operator satisfies \( \hat A^\dagger = \hat A \). It has real eigenvalues and represents observables.
- A **unitary** operator satisfies \( \hat U^\dagger\hat U = \hat U\hat U^\dagger = 1 \). It preserves inner products and represents reversible changes such as time evolution and rotations.

They are connected by the exponential: if \( \hat H \) is Hermitian, then \( e^{-i\hat Ht/\hbar} \) is unitary. For example, the Pauli matrix \( \sigma_x \) happens to be both, which is possible because its eigenvalues are \( \pm1 \). See [Chapter 7](chapters/07-hilbert-space-operators-uncertainty/index.md).

### What is an expectation value?

The **expectation value** \( \langle A\rangle = \langle\psi|\hat A|\psi\rangle \) is the mean result of measuring \( A \) on many systems prepared in the same state. The spread is the standard deviation, \( \sigma_A = \sqrt{\langle A^2\rangle - \langle A\rangle^2} \).

It need not be a possible outcome. For example, a spin in an equal superposition of up and down has \( \langle S_z\rangle = 0 \), but every measurement gives \( +\hbar/2 \) or \( -\hbar/2 \). Ask first which results are possible, and only then what they average to. See [Chapter 4](chapters/04-wavefunction-schrodinger-equation/index.md).

### What does it mean for a level to be degenerate?

An energy level is **degenerate** when two or more linearly independent states share that energy. The number of such states is its degeneracy.

Degeneracy often signals symmetry. For example, in a cubical box the states with quantum numbers (2,1,1), (1,2,1), and (1,1,2) all have the same energy, so the level is three-fold degenerate. Stretch one side and the symmetry is reduced and the level splits. A particle on a ring has pairs of states circulating in opposite directions with equal energy.

Count degeneracies before filling levels with electrons or averaging over a thermal population. See [Chapter 5](chapters/05-bound-states-harmonic-oscillator/index.md) and [Chapter 9](chapters/09-three-dimensions-hydrogen-atom/index.md).

### What is the difference between a bound state and a scattering state?

A **bound state** is normalizable and localized: its probability dies off far from the potential, and its energy lies in a discrete set. A **scattering state** extends to infinity, has energy in a continuum, and cannot be normalized to one in the usual way.

For a potential that vanishes far away, bound states have \( E<0 \) and scattering states have \( E>0 \).

For example, a finite square well supports a limited number of bound states, while a particle arriving from far away is partly reflected and partly transmitted. Plane waves are normalized to a delta function and combined into packets. See [Chapter 5](chapters/05-bound-states-harmonic-oscillator/index.md) and [Chapter 6](chapters/06-wave-packets-scattering-tunneling/index.md).

### What is a commutator and why does it matter?

The **commutator** of two operators is \( [\hat A,\hat B] = \hat A\hat B - \hat B\hat A \). It measures whether the order matters.

Commuting observables are **compatible**: they share a complete set of eigenstates, so both can have definite values. Enough of them label every state uniquely, forming a complete set. Noncommuting observables are bound by an uncertainty relation.

For example, \( [\hat x,\hat p] = i\hbar \), the canonical commutation relation, while for hydrogen \( \hat H \), \( \hat L^2 \), and \( \hat L_z \) commute with one another. The structure parallels the classical Poisson bracket. See [Chapter 7](chapters/07-hilbert-space-operators-uncertainty/index.md).

### What is the difference between the Schrödinger and Heisenberg pictures?

They distribute time dependence differently but give identical predictions.

- **Schrödinger picture:** states evolve, and operators without explicit time dependence are fixed.
- **Heisenberg picture:** states are fixed, and operators evolve as \( \hat A_H(t) = \hat U^\dagger\hat A\hat U \).
- **Interaction picture:** operators carry the evolution from the solvable part \( \hat H_0 \), and states carry the effect of the perturbation.

For example, in the Heisenberg picture the oscillator's \( \hat x(t) \) and \( \hat p(t) \) obey equations that look just like the classical ones, which connects directly to the Ehrenfest theorem. See [Chapter 8](chapters/08-measurement-time-evolution-symmetry/index.md).

### What is the difference between a superposition and a mixture?

A **superposition** is a single pure state with definite relative phases. A **statistical mixture** describes uncertainty about which state was prepared, and has no interference between the alternatives.

The density matrix separates them. Compare \( (|0\rangle+|1\rangle)/\sqrt2 \) with a 50-50 mixture of \( |0\rangle \) and \( |1\rangle \). Both give each result half the time in the 0/1 basis. The difference is in the off-diagonal elements. Measured in the \( \pm \) basis, the superposition gives \( + \) every time, while the mixture is still 50-50.

A quick test is \( \text{Tr}(\rho^2) \): it equals 1 for a pure state and is less than 1 for a mixture. See [Chapter 13](chapters/13-entanglement-bell-decoherence/index.md).

### What are phase velocity and group velocity?

For a wave with frequency \( \omega(k) \), the **phase velocity** \( \omega/k \) is the speed of an individual crest, and the **group velocity** \( d\omega/dk \) is the speed of the envelope of a wave packet.

For a free nonrelativistic particle, \( \omega = \hbar k^2/2m \). The group velocity is \( \hbar k/m = p/m \), matching the classical particle, while the phase velocity is half that.

Because different momentum components move at different speeds, a packet spreads. For example, a narrower initial Gaussian packet contains a wider range of momenta, so it spreads faster. See [Chapter 6](chapters/06-wave-packets-scattering-tunneling/index.md).

### What are coherent and squeezed states?

A **minimum-uncertainty state** saturates \( \sigma_x\sigma_p = \hbar/2 \). A **coherent state** of the oscillator is one whose two quadrature uncertainties match those of the ground state. It is an eigenstate of the lowering operator, and its center follows the classical trajectory without changing shape.

A **squeezed state** reduces the noise in one quadrature below the ground-state level at the cost of more in the other.

For example, gravitational-wave detectors inject squeezed light so that the noise is lowered in the quadrature that carries the signal. See [Chapter 6](chapters/06-wave-packets-scattering-tunneling/index.md) and [Chapter 17](chapters/17-quantum-sensing-limits-methods/index.md).

### What is Fermi's golden rule?

**Fermi's golden rule** gives the rate of transitions from an initial state into a continuum of final states under a weak perturbation:

\[ \Gamma = \frac{2\pi}{\hbar}\,|\langle f|\hat H'|i\rangle|^2\,\rho(E_f) \]

The two ingredients are the matrix element, which says how strongly the states are coupled, and the density of final states \( \rho \), which says how many are available.

For example, if there are no states to decay into, there is no decay even with a large matrix element. A finite decay rate also gives the upper level an energy width, seen as the natural linewidth. See [Chapter 15](chapters/15-transitions-radiation-scattering/index.md).

### What are the standard quantum limit and the Heisenberg limit?

Both describe how phase uncertainty scales with the number \( N \) of particles used.

- **Standard quantum limit:** \( 1/\sqrt N \), the result for uncorrelated probes. It arises from projection noise in atoms and shot noise in light.
- **Heisenberg limit:** \( 1/N \), achievable in principle with suitably entangled states.

For example, with \( 10^6 \) independent atoms the standard limit is \( 10^{-3} \) rad per shot, while the ideal entangled limit is \( 10^{-6} \) rad. That gap is rarely realized in full, because entangled states are often more fragile and decoherence can erase the advantage. See [Chapter 17](chapters/17-quantum-sensing-limits-methods/index.md).

### What is the variational principle?

The **variational principle** states that for any normalized trial state \( \psi \),

\[ \langle\psi|\hat H|\psi\rangle \ge E_0 \]

where \( E_0 \) is the true ground-state energy. You may therefore choose a trial wavefunction with adjustable parameters and minimize the energy; every value you obtain is an upper bound.

For example, for helium, using hydrogen-like orbitals with an effective nuclear charge as the parameter lowers the estimate, and the best value near 27/16 reflects partial screening of one electron by the other. The bound says nothing about how close you are. See [Chapter 14](chapters/14-perturbation-variational-wkb/index.md).

### When is the WKB approximation used?

The **WKB approximation** applies when the potential changes slowly on the scale of the local de Broglie wavelength. The wavefunction is then written with a slowly varying amplitude and a phase built from the classical momentum \( p(x) = \sqrt{2m(E-V(x))} \).

It gives two widely used results: a quantization condition on \( \int p\,dx \) between turning points, and a tunneling estimate \( T \approx \exp\left(-2\int\kappa\,dx\right) \) through a smooth barrier.

For example, the tunneling formula explains why alpha-decay lifetimes change by many orders of magnitude for modest changes in the emitted energy. It fails near turning points, where connection formulas are needed. See [Chapter 14](chapters/14-perturbation-variational-wkb/index.md).

### What is the no-cloning theorem?

The **no-cloning theorem** says that no physical process can copy an arbitrary unknown quantum state. A device that copies \( |0\rangle \) and \( |1\rangle \) correctly will, by linearity, turn a superposition into an entangled state, not two copies.

It has practical consequences. Quantum key distribution relies on the fact that an eavesdropper cannot duplicate the transmitted states without risk of detectable disturbance. Quantum teleportation moves a state to another system, but destroys the original and needs a classical message, so nothing travels faster than light. Error correction must encode information without copying it. See [Chapter 13](chapters/13-entanglement-bell-decoherence/index.md).

### What is a symmetry in quantum mechanics?

A **symmetry** is a transformation, represented by a unitary operator (time reversal is the antiunitary exception), that leaves the Hamiltonian unchanged.

Continuous transformations have Hermitian **generators**: momentum generates translations and angular momentum generates rotations. If the Hamiltonian is invariant, the generator commutes with it, and its probability distribution is constant in time.

For example, a central potential is rotationally symmetric, so angular momentum is conserved and states differing only in \( m_\ell \) are degenerate. Parity is a discrete example: in a symmetric one-dimensional well, bound states are either even or odd. See [Chapter 8](chapters/08-measurement-time-evolution-symmetry/index.md).

### What are the Zeeman and Stark effects?

Both are shifts and splittings of atomic levels in external fields.

- **Zeeman effect:** a magnetic field couples to the orbital and spin magnetic moments, splitting states by their angular momentum projection.
- **Stark effect:** an electric field couples to the electric dipole. It is usually quadratic in the field, but degenerate hydrogen levels with \( n \ge 2 \) can shift linearly.

These sit alongside internal splittings. Fine structure comes from relativistic kinetic energy and spin-orbit coupling, and the much smaller hyperfine structure from the nuclear spin. For example, the cesium clock transition is a hyperfine transition. See [Chapter 14](chapters/14-perturbation-variational-wkb/index.md).

### What are bosons and fermions?

**Bosons** have integer spin and states that are symmetric under exchange of identical particles. **Fermions** have half-integer spin and antisymmetric states.

The difference shows up dramatically at low temperature. Any number of bosons can share one state, so below a critical temperature a gas can undergo Bose-Einstein condensation, with a large fraction in the lowest state. Fermions instead fill states one at a time up to the Fermi energy.

For example, the conduction electrons in a metal form a Fermi gas whose Fermi energy is several electron volts, far above room-temperature thermal energy. See [Chapter 12](chapters/12-identical-particles-atomic-structure/index.md).

### Which differential equation methods does the book use?

The Schrödinger equation is a partial differential equation. Separation of variables breaks it into ordinary differential equations, each with its own boundary conditions, which together form a boundary value problem.

When the coefficients are not constant, a power series solution is used, and requiring acceptable behavior makes the series terminate. The resulting special functions include Hermite, Legendre, and Laguerre polynomials.

For example, separating time from space gives \( e^{-iEt/\hbar} \) and the energy eigenvalue equation. For a box, the space part is then solved by sines. The products are basis states; a general solution is a sum of them. See [Chapter 3](chapters/03-differential-equations-fourier-hamiltonian/index.md).

### What are the Fourier transform and the Dirac delta function used for?

A Fourier series builds a periodic function from discrete waves; a Fourier transform does the same for a non-periodic function with a continuum of them. Euler's formula, \( e^{ikx} = \cos kx + i\sin kx \), makes the complex form compact.

In quantum mechanics the transform converts between position and momentum wavefunctions. The Dirac delta function is zero away from one point yet integrates to one. It normalizes plane waves and models very narrow potentials.

For example, a Gaussian integral shows that a Gaussian wavefunction transforms into another Gaussian, with the widths inversely related. See [Chapter 3](chapters/03-differential-equations-fourier-hamiltonian/index.md).

### How do laser cooling and trapping improve clocks and sensors?

Fast atoms cross an instrument quickly and have Doppler-shifted frequencies. **Laser cooling** uses momentum from scattered photons to slow them, and atom trapping holds them with fields or light. Both allow longer interrogation and so finer frequency resolution.

An atomic clock locks an oscillator to an atomic transition. An optical lattice clock holds many atoms in a standing light wave and uses an optical transition. Atom interferometry uses cold atoms to measure acceleration, with a phase that grows as the square of the pulse separation time.

For example, GPS timing relies on atomic clocks, since light travels about 30 cm in a nanosecond. See [Chapter 18](chapters/18-quantum-sensors-clocks-products/index.md).

### How do SQUIDs and other magnetometers work?

**Superconductivity** is a state with zero resistance in which the electrons share a coherent quantum phase. A Josephson junction is a weak link between two superconductors through which pairs tunnel.

A SQUID magnetometer places junctions in a loop, so that its electrical response varies periodically with the magnetic flux through it. An optically pumped magnetometer instead polarizes an atomic vapor with light and watches the spins precess in the field.

For example, magnetoencephalography records the faint magnetic fields of brain activity. SQUID systems need cryogenic cooling, while optically pumped sensors can sit closer to the scalp. See [Chapter 17](chapters/17-quantum-sensing-limits-methods/index.md) and [Chapter 18](chapters/18-quantum-sensors-clocks-products/index.md).

### How is quantum mechanics used to compute molecules and materials?

**Quantum chemistry** solves the Schrödinger equation approximately for electrons in molecules. Exact solutions for many electrons are intractable, so approximate methods do the work.

Density functional theory recasts the ground-state problem in terms of the electron density, a function of only three coordinates. It is exact in principle, but the required exchange-correlation functional must be approximated. Materials design uses such calculations to screen candidates before making them.

For example, a covalent bond depends on antisymmetry and the exchange interaction as well as electrostatics. Any new computing method should be judged against these established ones. See [Chapter 12](chapters/12-identical-particles-atomic-structure/index.md) and [Chapter 16](chapters/16-quantum-mechanics-at-work/index.md).

## Common Challenge Questions

### Is a particle in a superposition really in two states at once?

That slogan misleads, and so does its opposite. A superposition is **one** state with amplitudes on two basis states.

It is not ignorance about which one the particle is "really" in. That would be a mixture, with no interference. It is also not two particles, or two outcomes both observed: a measurement in that basis gives one result.

For example, a spin state that is an equal superposition of up and down along \( z \) is simply spin up along \( x \). Seen in the \( x \) basis, there is no superposition at all. Whether something is a superposition depends on the basis you expand in. What the amplitudes "are" is a matter of interpretation; what they predict is not. See [Chapter 4](chapters/04-wavefunction-schrodinger-equation/index.md).

### Does the uncertainty principle just mean measurements disturb things?

No. The relation \( \sigma_x\sigma_p \ge \hbar/2 \) is about the spread of results for a given **state**. No single particle needs to be measured twice, and no instrument needs to be clumsy.

To see it experimentally, prepare many particles identically, measure position on half and momentum on the other half, and compute each standard deviation. The product cannot fall below the bound even with perfect detectors.

The reason is structural: a narrow wavefunction requires a broad range of wavelengths. For example, a short sound pulse similarly lacks a sharp pitch. Measurement disturbance is a real and related topic, but it is a different statement. See [Chapter 4](chapters/04-wavefunction-schrodinger-equation/index.md) and [Chapter 7](chapters/07-hilbert-space-operators-uncertainty/index.md).

### Does a conscious observer cause wavefunction collapse?

Nothing in the formalism or in experiment requires a conscious observer. What destroys interference is the existence of a physical record that could distinguish the alternatives, whether or not anyone reads it.

For example, in a two-slit experiment, if a stray photon or a detector carries away which-path information, the fringes disappear even if that information is never looked at.

Decoherence explains why such records make interference practically unrecoverable. It does not, by itself, settle why one particular outcome occurs. That question is the measurement problem, and interpretations differ on it. The book does not compare them in detail. See [Chapter 8](chapters/08-measurement-time-evolution-symmetry/index.md) and [Chapter 13](chapters/13-entanglement-bell-decoherence/index.md).

### How can an electron pass through two slits if it is detected as a single point?

Quantum mechanics does not assign the electron a trajectory between source and screen. It assigns an amplitude to each route, adds them, and squares the sum to get the probability of a detection at each point.

A practical method works for any interference problem:

1. List every route to the outcome.
2. Write an amplitude for each.
3. Ask whether anything records which route was taken.

If nothing does, add amplitudes. If something does, add probabilities. For example, a Mach-Zehnder interferometer with equal arms can send every photon to one output, one photon at a time. Block an arm, and both outputs fire. See [Chapter 1](chapters/01-classical-physics-breaks/index.md).

### Why does my transmission coefficient come out greater than one?

You probably computed the squared **amplitude ratio** and called it a probability. Transmission is a ratio of probability **currents**, and current involves speed as well as density.

For a step where the wave number changes from \( k_1 \) to \( k_2 \),

\[ T = \frac{k_2}{k_1}|t|^2, \qquad R = |r|^2 \]

For example, \( |t|^2 = 16/9 \) looks alarming, but it describes a density in a region where the particle moves at half speed. Then \( T = \tfrac12\times\tfrac{16}{9} = \tfrac89 \), and with \( R = \tfrac19 \) the two sum to one. Always check \( R + T = 1 \). See [Chapter 6](chapters/06-wave-packets-scattering-tunneling/index.md).

### Why is my normalization or integral in spherical coordinates wrong?

The most common cause is a missing volume element. In spherical coordinates,

\[ d^3r = r^2\sin\theta\,dr\,d\theta\,d\phi \]

Write \( r^2\sin\theta \) before doing anything else, and check that \( |\psi|^2 d^3r \) has no units.

The same factor explains another puzzle. The hydrogen ground-state density \( |\psi|^2 \) is largest at the nucleus, yet the most probable **radius** is the Bohr radius. For example, the radial probability density is \( r^2|R(r)|^2 \), which vanishes at \( r=0 \) because a shell of zero radius has no volume. See [Chapter 9](chapters/09-three-dimensions-hydrogen-atom/index.md).

### Why does nondegenerate perturbation theory give infinite answers?

The formulas divide by \( E_n^{(0)} - E_m^{(0)} \). If two states share an unperturbed energy and the perturbation couples them, that denominator is zero. The method assumed the state would change only slightly, but within a degenerate subspace even a tiny perturbation selects a particular combination.

The fix:

1. List **every** state with the same unperturbed energy.
2. Build the matrix of \( \hat H' \) among them.
3. Diagonalize it. The eigenvalues are the first-order shifts.

For example, the \( n=2 \) Stark effect in hydrogen requires mixing the 2s state with a 2p state. Nearly degenerate levels need the same care. See [Chapter 14](chapters/14-perturbation-variational-wkb/index.md).

### How do I avoid mistakes with complex conjugates and bras?

Conjugate everything that sits in a bra: numbers as well as components.

For example, the real dot product of \( (1,i) \) with itself is \( 1 + i^2 = 0 \), which would give a nonzero vector zero length. The correct inner product is \( 1\cdot1 + (-i)(i) = 2 \).

Three quick checks catch most errors:

- \( \langle\psi|\psi\rangle \) must be real and positive.
- \( \langle\phi|\psi\rangle = \langle\psi|\phi\rangle^* \)
- Every probability must be between 0 and 1.

If a probability comes out negative or complex, look for a missing conjugate first. See [Chapter 2](chapters/02-complex-numbers-probability-linear-algebra/index.md) and [Chapter 7](chapters/07-hilbert-space-operators-uncertainty/index.md).

### Do electrons travel in circular orbits as in the Bohr model?

No. The **Bohr model** gets the hydrogen energy levels right, and the Franck-Hertz experiment confirms that atoms absorb energy in discrete amounts, but the circular tracks are not part of modern quantum mechanics.

An orbital is a wavefunction, a distribution of amplitude in three dimensions. For example, the hydrogen ground state is spherically symmetric and has zero orbital angular momentum, whereas Bohr's lowest orbit is a flat circle with angular momentum \( \hbar \).

Keep the energy levels and treat the orbits as scaffolding to be removed. Phrases such as "electron shell" refer to groups of states, not to physical rings. See [Chapter 1](chapters/01-classical-physics-breaks/index.md) and [Chapter 9](chapters/09-three-dimensions-hydrogen-atom/index.md).

### Can entanglement be used to send messages faster than light?

No. Whatever measurement one party chooses, the other party's local outcome statistics are unchanged. Their reduced density matrix is the same.

The correlations become visible only when the two records are compared, which requires an ordinary signal. For example, with a shared singlet, each side sees a random string of ups and downs. Only side by side do the strings show that results along the same axis are opposite.

The correlations are still remarkable: they are stronger than any local hidden-variable model allows. Nonclassical correlation and controllable communication are different things. See [Chapter 13](chapters/13-entanglement-bell-decoherence/index.md).

### Why does a tunneling or packet result seem to contradict my classical intuition?

Usually because a classical picture attaches one position and one path to the particle, while the theory gives a distribution.

Two cases cause trouble:

- A spreading packet does not mean a growing particle. Each detection is still a point-like event; the range of possible outcomes has widened.
- A stationary state with a density spread across a region is not a particle moving back and forth. Motion requires changing densities or a nonzero probability current.

For classical behavior, look at a narrow packet. The Ehrenfest theorem shows that \( \langle x\rangle \) obeys a Newton-like law involving the **average** force, which matches the classical path when the force varies little across the packet. See [Chapter 8](chapters/08-measurement-time-evolution-symmetry/index.md).

### I am stuck on the abstract formalism. What should I try?

This is a common sticking point, and difficulty here says little about your ability. The fix is usually to make the abstraction concrete.

- Work in **two dimensions** first. Write states as column vectors and operators as \( 2\times2 \) matrices.
- Treat \( |\psi\rangle \) as an arrow, and \( \psi(x) \) or \( c_n \) as its coordinates in a chosen basis.
- When a bracket looks stuck, insert the completeness relation \( \sum_n |n\rangle\langle n| = 1 \).

For example, compute the matrix of \( |+\rangle\langle+| \) by hand and check that applying it twice changes nothing. That is what "projector" means. Then reread [Chapter 7](chapters/07-hilbert-space-operators-uncertainty/index.md), using [Chapter 2](chapters/02-complex-numbers-probability-linear-algebra/index.md) for the linear algebra.

## Best Practice Questions

### How should I approach a one-dimensional potential problem?

Use a consistent procedure:

1. Sketch \( V(x) \) and mark the energy, identifying allowed and forbidden regions.
2. Decide whether you want bound or scattering states.
3. In each region write the general solution: oscillatory where \( E>V \), exponential where \( E<V \).
4. Discard terms that grow without bound.
5. Match \( \psi \) and \( \psi' \) at each boundary. At a delta function, \( \psi' \) jumps by a calculable amount.
6. If the potential is symmetric, solve even and odd states separately.

For example, parity cuts the finite square well to one matching condition per family. See [Chapter 5](chapters/05-bound-states-harmonic-oscillator/index.md).

### How can I check that my answer is right?

Run these checks before trusting a result:

- **Units:** a one-dimensional wavefunction has units of length to the power \( -1/2 \).
- **Normalization and bounds:** probabilities lie between 0 and 1 and sum to 1.
- **Boundary conditions:** verify continuity where required.
- **Nodes:** the \( n \)th bound state in one dimension, counting from 1, has \( n-1 \) interior nodes.
- **Limiting cases:** let a barrier height go to zero, or a perturbation strength vanish.
- **Symmetry:** an odd integrand over a symmetric range gives zero.

For example, if your barrier transmission does not approach 1 as the barrier disappears, the algebra has an error. No single check proves correctness, but together they catch a great deal. See [Chapter 5](chapters/05-bound-states-harmonic-oscillator/index.md).

### Which approximation method should I choose?

Match the method to what is small or simple in the problem.

| Situation | Method |
|---|---|
| Solvable Hamiltonian plus a weak term | Perturbation theory |
| Ground state, good guess at its shape | Variational principle |
| Potential slowly varying compared with the wavelength | WKB |
| Hamiltonian changing very slowly | Adiabatic theorem |
| Hamiltonian changing very quickly | Sudden approximation |

For perturbation theory, compare the coupling with the level spacing; if the ratio is near 1, choose another method. Use the first neglected term as an error estimate. For example, a weak electric field on the hydrogen ground state is a natural perturbation problem. See [Chapter 14](chapters/14-perturbation-variational-wkb/index.md).

### How do I choose a good basis for a calculation?

Pick the basis in which the most important operator is simplest, usually diagonal.

- For time evolution, use the **energy** basis.
- For a potential given as a function of \( x \), use **position**.
- For free motion, use **momentum**.
- With rotational symmetry, use angular momentum eigenstates.
- With a perturbation on a degenerate level, choose states that diagonalize it, often found from a symmetry.

For example, spin-orbit coupling is not diagonal in separate orbital and spin projections, but it is diagonal in the total angular momentum basis, so changing basis removes the need to diagonalize by hand. See [Chapter 7](chapters/07-hilbert-space-operators-uncertainty/index.md) and [Chapter 14](chapters/14-perturbation-variational-wkb/index.md).

### How do I solve for bound states numerically?

The **shooting method** is a good first solver.

1. Rescale to dimensionless variables.
2. Guess an energy.
3. Integrate the equation from one side with a small initial value.
4. Check the behavior at the far boundary.
5. Adjust the energy, for instance by bisection, until the boundary condition is met.

Count nodes to identify which level you found. For example, test the code on the harmonic oscillator first: you should recover \( (n+\tfrac12)\hbar\omega \). Solutions blow up easily in forbidden regions, so integrating from both ends and matching in the middle is often more stable. See [Chapter 5](chapters/05-bound-states-harmonic-oscillator/index.md) and [Chapter 3](chapters/03-differential-equations-fourier-hamiltonian/index.md).

### When should I use ladder operators instead of integrals?

Use them for matrix elements of the oscillator or of angular momentum. They replace integrals over Hermite polynomials or spherical harmonics with a few lines of algebra.

Express the operator in terms of raising and lowering operators, then apply orthogonality. For the oscillator, \( \hat x \propto \hat a + \hat a^\dagger \), so \( \langle m|\hat x|n\rangle \) is nonzero only when \( m = n\pm1 \).

For example, \( \langle x^2\rangle \) in state \( n \) follows at once as \( (2n+1)\hbar/2m\omega \). Check ladder coefficients at the ends: raising the top angular momentum state must give zero. Use integrals when you need the spatial shape. See [Chapter 5](chapters/05-bound-states-harmonic-oscillator/index.md) and [Chapter 10](chapters/10-angular-momentum-spin/index.md).

### How do I analyze a two-state system?

Ask three questions: which two states matter, what splits them, and what couples them? Then write the \( 2\times2 \) Hamiltonian.

For a static problem, diagonalize it. Coupling pushes the levels apart, giving an avoided crossing. For a resonant drive, move to the rotating frame, where the state rotates about a fixed axis.

For example, the excited-state probability under detuning \( \Delta \) and Rabi frequency \( \Omega \) is

\[ P = \frac{\Omega^2}{\Omega^2+\Delta^2}\sin^2\left(\tfrac12\sqrt{\Omega^2+\Delta^2}\,t\right) \]

On resonance, a pulse with \( \Omega t = \pi \) swaps the states. See [Chapter 11](chapters/11-two-state-systems-magnetic-resonance/index.md).

### How should I compare a quantum sensor with a classical one?

Start from the task, not the technology.

1. State the quantity, bandwidth, accuracy, size, and cost the user needs.
2. Name the best classical instrument a buyer would otherwise choose.
3. Build a sensitivity budget for the quantum device, using the coherence time of the pulse sequence actually used.
4. Compare **measured** field performance, not only the projection-noise limit.
5. Convert any sensitivity advantage into averaging time saved, by squaring the ratio.

For example, a sensor three times more sensitive reaches the same precision about nine times faster under white noise. Then ask whether anyone is short of that time. See [Chapter 17](chapters/17-quantum-sensing-limits-methods/index.md) and [Chapter 18](chapters/18-quantum-sensors-clocks-products/index.md).

### How do I evaluate a claim of quantum advantage?

Ask five questions and rate each *met*, *not met*, or *not shown*:

1. Is this a problem a business pays to have solved?
2. Is the comparison with the best classical method on current hardware?
3. Does the speedup survive error correction, data loading, and readout?
4. Is the result independently reproduced?
5. Does related revenue come from solving problems?

"Not shown" means the evidence is absent, not that the claim is false. For example, in 2019 Google estimated 10,000 years for a classical computer to match a sampling task; a 2021 outside study did it in about 15 hours on 512 graphics processors. Date every classical baseline. See [Chapter 20](chapters/20-economics-of-quantum-computing/index.md).

### What should a quantum technology investment memo contain?

A memo that a skeptic and an enthusiast could both check includes:

- A clear recommendation
- The dated evidence for it
- The strongest case against it
- The observations that would change it

Add an expected value estimate with stated probabilities, the alternative use of the money, and the technology readiness level of each specific capability. Multiply the probabilities of the steps success requires: five steps at 70% each, if independent, give only about 17%.

For example, "revisit when an outside group reproduces a result beating our best solver on cost" is a testable condition. Write that section first. See [Chapter 20](chapters/20-economics-of-quantum-computing/index.md).

### How would I design a sequence of operations to prepare a chosen spin state?

Work backward from the target on the Bloch sphere. Any pure spin one-half state is

\[ |\psi\rangle = \cos\tfrac{\theta}{2}\,|\uparrow\rangle + e^{i\phi}\sin\tfrac{\theta}{2}\,|\downarrow\rangle \]

Start by selecting spin up with a Stern-Gerlach analyzer. Then rotate by \( \theta \) about \( y \), and by \( \phi \) about \( z \). Verify by computing probabilities along several axes, since one axis cannot fix the phase.

For example, \( \theta = \pi/2 \) and \( \phi = \pi/2 \) prepares spin up along \( y \). An analyzer set along \( y \) would also prepare it, but it discards half the atoms. See [Chapter 10](chapters/10-angular-momentum-spin/index.md).

### How do I calculate probabilities and averages from a distribution?

First decide whether the outcomes are discrete or continuous. A discrete probability distribution assigns a number to each outcome. A probability density function must be integrated over an interval.

Then:

1. Check that the total is 1.
2. Compute the mean, \( \langle x\rangle \).
3. Compute the variance, \( \langle x^2\rangle - \langle x\rangle^2 \).
4. Take the square root for the standard deviation.

For example, a quantity equal to +1 or -1 with equal probability has mean 0, variance 1, and standard deviation 1. In a Gaussian distribution, about 68% of outcomes lie within one standard deviation of the mean. See [Chapter 2](chapters/02-complex-numbers-probability-linear-algebra/index.md).

### How do I calculate a scattering cross section?

A **scattering cross section** is the effective target area: the rate of scattered particles divided by the incoming flux. The differential version resolves it by direction.

In the first Born approximation, valid when the potential disturbs the incoming wave only weakly, the scattering amplitude is proportional to the Fourier transform of the potential, evaluated at the momentum transfer. So:

1. Find the momentum transfer for your angle.
2. Transform the potential.
3. Square the magnitude of the amplitude.

For example, treating the Coulomb potential as a screened one and then removing the screening gives the Rutherford scattering formula, with its steep \( 1/\sin^4(\theta/2) \) dependence. See [Chapter 15](chapters/15-transitions-radiation-scattering/index.md).

## Advanced Topic Questions

### What do Bell test experiments actually rule out?

They rule out **local hidden-variable** theories that satisfy the assumptions of Bell's theorem, including that measurement settings can be chosen independently of the hidden variables.

In the CHSH form, any such theory obeys \( |S| \le 2 \), while quantum mechanics allows up to \( 2\sqrt2 \approx 2.83 \). Experiments observe violations in agreement with quantum predictions, including tests designed to close the locality and detection loopholes.

They do not show that signals travel faster than light, and they do not pick an interpretation. For example, nonlocal hidden-variable theories remain possible. At least one EPR premise fails; the experiments alone do not say which. See [Chapter 13](chapters/13-entanglement-bell-decoherence/index.md).

### Can the Aharonov-Bohm effect really detect a field the particle never touches?

Yes, in the sense that interference between two paths shifts by \( \Delta\varphi = q\Phi/\hbar \), where \( \Phi \) is the magnetic flux enclosed, even if the field is confined to a region the particle cannot enter.

The vector potential outside is not zero, and its integral around the loop fixes the flux. Only that gauge-invariant integral matters, not the potential at any one point.

It is one of a family of geometric phases. For example, the Berry phase arises when a system's parameters are carried slowly around a closed loop. The same magnetic coupling produces the discrete Landau levels of a charge in a uniform field. See [Chapter 11](chapters/11-two-state-systems-magnetic-resonance/index.md) and [Chapter 14](chapters/14-perturbation-variational-wkb/index.md).

### Why does fault-tolerant quantum computing need so many physical qubits?

Physical error rates near \( 10^{-3} \) are far too high for long computations, so each **logical** qubit is encoded across many physical ones and checked repeatedly. Below a threshold error rate, a larger code suppresses logical errors; above it, more qubits make things worse.

The overhead is typically hundreds to thousands of physical qubits per logical qubit, plus extra resources for certain gates. For example, a May 2025 estimate for factoring a 2048-bit RSA key called for under a million noisy qubits for under a week. Such estimates have fallen, which favors proponents, but they describe machines not yet built. See [Chapter 19](chapters/19-quantum-computing-qubits-barriers/index.md).

### Which limits on quantum computing are engineering problems and which are physics?

Separate what a law forbids from what is merely hard.

- **Limits within quantum theory:** unstructured search needs about \( \sqrt N \) queries, \( n \) qubits deliver at most \( n \) bits, and unknown states cannot be copied.
- **Engineering:** lowering gate errors, connecting qubits, and wiring and cooling very large machines.

No established physical law is known to forbid a large fault-tolerant computer, so the book does not claim it is impossible. The skeptical case rests on cost and on the narrowness of the speedups. Platforms trade off differently; for example, superconducting qubits are fast but need millikelvin cooling, while trapped ions offer high fidelity at slower speed. See [Chapter 19](chapters/19-quantum-computing-qubits-barriers/index.md) and [Chapter 20](chapters/20-economics-of-quantum-computing/index.md).

### How do Shor's and Grover's algorithms differ in what they offer?

**Shor's algorithm** factors integers super-polynomially faster than the best known classical method, using the quantum Fourier transform to find a period. **Grover's algorithm** searches unstructured data with about \( \sqrt N \) queries instead of about \( N \), a quadratic gain.

Neither "tries all answers at once": measurement returns one result, and the algorithm must use interference to concentrate probability on useful ones.

For example, a quadratic speedup can be swamped by slow error-corrected logical operations. Shor's gain is large but narrow, and migration to post-quantum cryptography shrinks its targets. See [Chapter 19](chapters/19-quantum-computing-qubits-barriers/index.md) and [Chapter 20](chapters/20-economics-of-quantum-computing/index.md).

### How would I design a study of a quantum sensor for an industrial problem?

Build it around a decision a user has to make. For example, can a gravimeter locate an underground void of a given size in a working day?

1. Turn the task into a required signal size and measurement time.
2. Choose a sensing method and estimate the signal it produces.
3. List every noise source, including vibration and field drifts, not just projection noise.
4. Compare with the classical instrument on the same task.
5. State the cost, the readiness level, and what field test would falsify your design.

A negative conclusion is a successful study if the evidence supports it. See [Chapter 17](chapters/17-quantum-sensing-limits-methods/index.md) and [Chapter 18](chapters/18-quantum-sensors-clocks-products/index.md).

### What would change the book's view of quantum computing?

The book names observable conditions, such as:

- An independently reproduced computation on a problem someone would pay to solve, beating the best classical method on cost
- A machine sustaining hundreds of logical qubits with errors low enough for the estimated gate counts
- New algorithms with large speedups for a broad class of industrial problems
- Vendor revenue dominated by returning customers because the answers save them money

This is what separates skepticism from a fixed belief. Proponents have real evidence on their side, including error correction below threshold and falling resource estimates. For example, a paying, reproduced chemistry result would force a revision. See [Chapter 20](chapters/20-economics-of-quantum-computing/index.md).

### How can I adapt a MicroSim or build my own to test an idea?

Start with a question that has a checkable answer, then make the smallest simulation that tests it.

- Use a case with a known analytic result to validate the code.
- Expose one or two parameters as controls.
- Ask the user to predict before showing the outcome.

For example, to study the double well, solve for the two lowest states with a shooting method, show how their splitting shrinks as the central barrier grows, and check the single-well limit. A barrier simulation can likewise compare numerical transmission with the analytic formula and locate resonances. The [list of MicroSims](sims/index.md) shows existing examples, and [Chapter 5](chapters/05-bound-states-harmonic-oscillator/index.md) and [Chapter 6](chapters/06-wave-packets-scattering-tunneling/index.md) supply the physics.

### Which industrial applications of quantum computing have been proposed?

Four areas are promoted most:

- **Chemistry pilot:** quantum simulation of molecular energies, the most physically natural case
- **Optimization pilot:** quantum annealing or gate-model heuristics for scheduling and routing
- **Finance pilot:** faster Monte Carlo estimates of price and risk
- **Machine learning pilot:** quantum circuits as models, including the variational quantum algorithm

Each faces a specific test. For example, machine learning usually involves large classical datasets, so the data loading bottleneck can erase the gain. Optimization and finance often offer only quadratic speedups, which slow logical operations can swamp. The book found no documented case of commercial advantage in the sources it gathered. See [Chapter 20](chapters/20-economics-of-quantum-computing/index.md).
