---
title: "Identical Particles and Atomic Structure"
description: "Composite state spaces and exchange symmetry applied to atoms, molecules and quantum gases."
generated_by: claude skill chapter-content-generator
date: "2026-12-23 20:58:53"
version: 1.11
---

# Identical Particles and Atomic Structure

## Summary

This chapter builds composite state spaces and applies exchange symmetry to atoms, molecules, and quantum gases. Students will be able to construct symmetrized states and explain atomic structure and degeneracy pressure.

## Concepts Covered

<details markdown="1">
<summary>17 concepts and their impact scores</summary>

| Concept | Concept Impact Score |
|---------|-----------------------|
| Density of States | 50 |
| Tensor Product Space | 269 |
| Multiparticle Wavefunction | 71 |
| Indistinguishable Particles | 70 |
| Exchange Operator | 69 |
| Bosons and Fermions | 68 |
| Symmetrized States | 58 |
| Slater Determinant | 48 |
| Pauli Exclusion Principle | 47 |
| Exchange Interaction | 9 |
| Helium Atom | 2 |
| Electron Configuration | 2 |
| Periodic Table Structure | 1 |
| Fermi Gas | 26 |
| Fermi Energy | 22 |
| Bose-Einstein Condensation | 9 |
| Covalent Bond | 6 |

</details>

## Prerequisites

This chapter builds on concepts from:

- [Chapter 2: Complex Numbers, Probability, and Linear Algebra](../02-complex-numbers-probability-linear-algebra/index.md)
- [Chapter 7: Hilbert Space, Operators, and Uncertainty](../07-hilbert-space-operators-uncertainty/index.md)
- [Chapter 8: Measurement, Time Evolution, and Symmetry](../08-measurement-time-evolution-symmetry/index.md)
- [Chapter 9: Three Dimensions and the Hydrogen Atom](../09-three-dimensions-hydrogen-atom/index.md)
- [Chapter 10: Angular Momentum and Spin](../10-angular-momentum-spin/index.md)

---

!!! mascot-welcome "No Name Tags"
    ![Fermi waving welcome](../../img/mascot/welcome.png){ class="mascot-admonition-img" }
    Welcome, fellow investigators: nature refuses to put serial numbers on electrons, and that refusal builds the periodic table, holds up white dwarf stars and lets metals conduct. This is where one-particle quantum mechanics starts explaining the stuff you can hold. But does the math check out?

Until now each problem had one particle. Matter has many, and two new ideas are needed: a state space for combined systems, and a rule for particles that cannot be told apart. The first is mathematics. The second is a fact about nature with enormous consequences.

## Many Particles

Give each of two atoms its own two-level system from Chapter 11. If the atoms occupy separate traps, we can label a reading by its trap. The possible records are ground-ground, ground-excited, excited-ground and excited-excited. A state of the pair needs an amplitude for each record. Later we will ask what changes when we cannot attach physical meaning to particle labels.

### Tensor Product Space

If particle 1 has states in a Hilbert space \( \mathcal{H}_1 \) and particle 2 in \( \mathcal{H}_2 \), the pair lives in the **tensor product space** \( \mathcal{H}_1\otimes\mathcal{H}_2 \). If \( \{|a_i\rangle\} \) and \( \{|b_j\rangle\} \) are bases, the products \( |a_i\rangle\otimes|b_j\rangle \), usually written \( |a_i b_j\rangle \), form a basis of the combined space. Dimensions multiply, \( d = d_1 d_2 \). A general state is any superposition

\[ |\Psi\rangle = \sum_{ij} c_{ij}\,|a_i\rangle|b_j\rangle, \]

and inner products factor on basis states: \( \langle a b | a' b'\rangle = \langle a|a'\rangle\langle b|b'\rangle \). An operator on particle 1 alone acts as \( \hat{A}\otimes\hat{I} \), leaving the second label untouched.

The four spin states \( |{\uparrow\uparrow}\rangle, \ldots, |{\downarrow\downarrow}\rangle \) of [Chapter 10](../10-angular-momentum-spin/index.md) were an example. In components, \( (a_1, a_2)^T\otimes(b_1,b_2)^T = (a_1b_1, a_1b_2, a_2b_1, a_2b_2)^T \).

**Worked example.** Apply \( \sigma_x\otimes I \) to \( |\Psi\rangle = (|{\uparrow\uparrow}\rangle + |{\downarrow\downarrow}\rangle)/\sqrt2 \). Only the first arrow flips, giving \( (|{\downarrow\uparrow}\rangle + |{\uparrow\downarrow}\rangle)/\sqrt2 \), which is orthogonal to the original. Now count dimensions for \( N \) spins: \( 2^N \). Fifty spins need about \( 1.1\times10^{15} \) complex amplitudes. This exponential growth makes many-body quantum mechanics hard to simulate exactly, though clever approximations often do far better than brute force. [Chapter 19](../19-quantum-computing-qubits-barriers/index.md) returns to that distinction.

### Multiparticle Wavefunction

In position space the state of two particles is one function of both coordinates, the **multiparticle wavefunction** \( \psi(x_1, x_2, t) \), with \( |\psi|^2 dx_1\,dx_2 \) the joint probability of finding particle 1 in \( dx_1 \) and particle 2 in \( dx_2 \). It does not live in ordinary space: for \( N \) particles it is a function on \( 3N \) dimensions. The Schrödinger equation is

\[ i\hbar\frac{\partial\psi}{\partial t} = \left[-\frac{\hbar^2}{2m_1}\frac{\partial^2}{\partial x_1^2} - \frac{\hbar^2}{2m_2}\frac{\partial^2}{\partial x_2^2} + V(x_1,x_2)\right]\psi. \]

When there is no interaction, \( V = V_1(x_1) + V_2(x_2) \), product functions \( \psi_a(x_1)\psi_b(x_2) \) are energy eigenstates with \( E = E_a + E_b \).

**Worked example.** Two particles of equal mass in an infinite square well of width \( L \) have \( E = (n_1^2 + n_2^2)E_1 \), where \( E_1 \) is the one-particle ground energy. The ground state \( (1,1) \) has energy \( 2E_1 \) and the first excited level, \( 5E_1 \), is shared by \( (1,2) \) and \( (2,1) \). The probability that both ground-state particles are in the left half is \( \tfrac12\times\tfrac12 = \tfrac14 \), since the function factors and the particles are uncorrelated. An interaction \( V(x_1-x_2) \) would destroy that factorization.

### Indistinguishable Particles

Put one identical atom in each of two traps. Exchanging the numbers you wrote beside the atoms changes no detector reading. Moving both atoms into the left trap does change a reading. We can still label traps, orbitals and spin directions even when the labels of the particles themselves have no observable meaning.

Two billiard balls with identical paint can still be tracked: follow their trajectories. Electrons have no trajectories, and when their wavefunctions overlap there is no fact about which one arrived where. All electrons have exactly the same mass, charge and spin. Particles with identical intrinsic properties are **indistinguishable particles**, and every observable, including \( \hat{H} \), must be unchanged when their labels are swapped.

This changes how states are counted. Put two particles in two one-particle states \( a \) and \( b \):

| Kind of particle | Allowed two-particle states | Count | Probability both in \( a \), if all states are equally likely |
|------------------|------------------------------|-------|-----------------------------------------------|
| Distinguishable | \( aa, ab, ba, bb \) | 4 | 1/4 |
| Identical, symmetric | \( aa \), \( (ab+ba)/\sqrt2 \), \( bb \) | 3 | 1/3 |
| Identical, antisymmetric | \( (ab-ba)/\sqrt2 \) | 1 | 0 |

**Worked example.** The table is a measurable prediction, not a bookkeeping convention. With ten states instead of two, distinguishable particles have 100 two-particle states, the symmetric kind 55 and the antisymmetric kind 45. Statistical mechanics counts states, so the three kinds of particle have different entropies, pressures and heat capacities.

### Exchange Operator

The **exchange operator** \( \hat{P}_{12} \) swaps the labels:

\[ \hat{P}_{12}\,\psi(x_1,x_2) = \psi(x_2,x_1). \]

Applying it twice restores the function, \( \hat{P}_{12}^2 = I \), so its eigenvalues are \( +1 \) and \( -1 \), with **symmetric** and **antisymmetric** eigenfunctions. It is Hermitian and unitary. For identical particles \( \hat{H} \) is symmetric in the labels, hence \( [\hat{P}_{12}, \hat{H}] = 0 \), and exchange symmetry is conserved: a state that starts antisymmetric stays so under any interaction.

**Worked example.** Any function splits into the two symmetry types, \( \psi = \psi_S + \psi_A \) with \( \psi_{S,A} = \tfrac12(1 \pm \hat{P}_{12})\psi \). For \( \psi = x_1^2 x_2 \) (on a finite interval), \( \psi_S = \tfrac12 x_1x_2(x_1+x_2) \) and \( \psi_A = \tfrac12 x_1x_2(x_1-x_2) \). The antisymmetric part vanishes on the line \( x_1 = x_2 \), as every antisymmetric function must, since \( \psi_A(x,x) = -\psi_A(x,x) \).

### Bosons and Fermions

Nature does not use mixtures of the two symmetries. The **symmetrization postulate** states that each particle species is one of two kinds:

- **Bosons** have states symmetric under exchange of any pair. They have integer spin: photons (1), pions (0), helium-4 atoms (0).
- **Fermions** have states antisymmetric under exchange. They have half-integer spin: electrons, protons, neutrons (all \( \tfrac12 \)), helium-3 atoms.

These two families are the **bosons and fermions**. The link between spin and symmetry, the spin-statistics theorem, is proved in relativistic quantum field theory; here it is an experimental postulate. The exchange sign applies to the whole state, spin and space together.

A composite object behaves as a boson if it contains an even number of fermions, as long as it is never pulled apart.

**Worked example.** A neutral helium-4 atom has 2 protons, 2 neutrons and 2 electrons: six fermions, so exchanging two atoms gives \( (-1)^6 = +1 \), a boson. Helium-3 has five and is a fermion. The two are chemically identical, yet liquid helium-4 becomes a superfluid near 2 K while helium-3 does so only at millikelvin temperatures, after its atoms pair up.

### Symmetrized States

To build allowed states from one-particle states \( \psi_a \neq \psi_b \), use **symmetrized states**

\[ \psi_\pm(x_1,x_2) = \frac{1}{\sqrt2}\left[\psi_a(x_1)\psi_b(x_2) \pm \psi_b(x_1)\psi_a(x_2)\right], \]

with the plus sign for bosons. (Two bosons in the same state are simply \( \psi_a(x_1)\psi_a(x_2) \).) Symmetrization changes where the particles are found relative to each other. For orthonormal real states, a short calculation gives

\[ \langle(x_1-x_2)^2\rangle_\pm = \langle(x_1-x_2)^2\rangle_{\text{dist}} \mp 2\,|\langle x\rangle_{ab}|^2, \qquad \langle x\rangle_{ab} = \int\psi_a\, x\,\psi_b\,dx. \]

Bosons are found closer together and fermions farther apart than distinguishable particles, although nothing pushes or pulls them. The effect requires overlap: if \( \psi_a \) and \( \psi_b \) occupy separate regions, \( \langle x\rangle_{ab} = 0 \), and symmetrization can be ignored. That is why you need not antisymmetrize your electrons with those on the Moon.

**Worked example.** For \( n = 1, 2 \) in an infinite well, \( \langle x\rangle_{12} = -16L/9\pi^2 = -0.180L \). The root-mean-square separation is \( 0.321L \) for distinguishable particles, \( 0.196L \) for bosons and \( 0.410L \) for fermions.

#### Diagram: Exchange Symmetry in a Two-Particle Well

<iframe src="../../sims/exchange-symmetry-two-particle-well/main.html" width="100%" height="655px" scrolling="no"></iframe>

[Run the Exchange Symmetry in a Two-Particle Well MicroSim Fullscreen](../../sims/exchange-symmetry-two-particle-well/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Exchange Symmetry in a Two-Particle Well</summary>
Type: microsim
**sim-id:** exchange-symmetry-two-particle-well<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** compare<br/>
**Learning Objective:** The learner will compare the joint position probability of distinguishable, bosonic and fermionic pairs in an infinite square well.

**Prerequisites:** multiparticle wavefunction, symmetrized states, bosons and fermions, infinite square well (defined above and in Chapter 5).

**Evidence of Mastery:** For three unlabeled density maps the learner identifies which of the three kinds of pair produced it, then ranks the three by rms separation before values are shown. Mastery is all three maps correct and the correct ranking on the first attempt.

**Misconceptions:** (1) Fermions avoid each other because of a repulsive force. (2) Symmetrization matters even for states that do not overlap. (3) Bosons always sit at the same point.

**Instructional Rationale:** Reading the diagonal of a joint density is the analytic skill; identification from unlabeled maps tests it.

**Content:** A map of |ψ(x1, x2)|² over the square 0 to L for each axis with the line x1 = x2 marked, the two one-particle states, and the rms separation. Kinds: distinguishable ψa(x1)ψb(x2); boson symmetric; fermion antisymmetric.

| Kind | Feature on the line x1 = x2 | rms separation for a=1, b=2 |
|---|---|---|
| Distinguishable | ordinary product, no special feature | 0.321 L |
| Boson | twice the average of the two product terms | 0.196 L |
| Fermion | zero everywhere | 0.410 L |

**Provenance:** Chapter section "Symmetrized States".

**Rules:** ψn = sqrt(2/L) sin(nπx/L). States a and b: integers 1 to 4, step 1, defaults 1 and 2. If a = b the fermion state does not exist and the sim says so; the boson and distinguishable states are then both the product. rms separation = sqrt(∫∫(x1-x2)²|ψ|²), in units of L.

**Learner Activity:**

1. The learner studies three unlabeled maps (order shuffled with seed 3) and labels each.
2. The learner ranks the kinds by rms separation, then sees the values.
3. The learner changes a and b and notes that the fermion line stays dark.

**Feedback:** One attempt per map and one ranking. Correct map: "Correct". Incorrect: "Look at the line x1 = x2: it is empty only for fermions, and enhanced for bosons." Ranking feedback gives the three values.

**Starting State:** Three unlabeled maps for a=1, b=2: "Which pair made each map?"

**Chapter Anchors:** rms separations 0.321 L, 0.196 L and 0.410 L.
</details>

!!! mascot-thinking "A Force That Is Not a Force"
    ![Fermi thinking](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    No potential in the Hamiltonian pushes fermions apart; the correlation is built into which states exist at all. Ask what symmetry permits before you ask what interactions do.

### Slater Determinant

For \( N \) fermions the antisymmetric combination of \( N \) one-particle states is a determinant, the **Slater determinant**:

\[ \Psi(1,\ldots,N) = \frac{1}{\sqrt{N!}}\begin{vmatrix}\chi_a(1) & \chi_b(1) & \cdots\\ \chi_a(2) & \chi_b(2) & \cdots\\ \vdots & \vdots & \ddots\end{vmatrix}. \]

Here each \( \chi \) is a **spin-orbital** (a spatial function times a spin state) and the number stands for all coordinates of one particle. Exchanging two particles swaps two rows, which reverses the sign. If two orbitals are identical, two columns are equal and the determinant vanishes. The corresponding bosonic sum, with all signs positive, is called a permanent.

**Worked example.** For helium's ground state, \( \chi_a = \psi_{1s}\uparrow \) and \( \chi_b = \psi_{1s}\downarrow \). Expanding the \( 2\times2 \) determinant,

\[ \Psi = \psi_{1s}(\mathbf{r}_1)\psi_{1s}(\mathbf{r}_2)\;\frac{|{\uparrow\downarrow}\rangle - |{\downarrow\uparrow}\rangle}{\sqrt2}. \]

The spatial part is symmetric and the spins form the antisymmetric singlet. A three-fermion determinant already has \( 3! = 6 \) terms. A single determinant is an approximation to an interacting atom or molecule; exact states are superpositions of many, and finding efficient ones is the core problem of quantum chemistry.

### Pauli Exclusion Principle

The vanishing determinant gives the **Pauli exclusion principle**: no two identical fermions can occupy the same one-particle state. For electrons in an atom, no two share all four quantum numbers \( (n, l, m_l, m_s) \). Wolfgang Pauli proposed the rule before the antisymmetry principle that explains it was understood.

**Worked example.** Count the states available for a given \( n \). There are \( n^2 \) orbitals, one for each allowed \( (l, m_l) \), and two spin states each, so \( 2n^2 \): 2, 8, 18, 32. A subshell of given \( l \) holds \( 2(2l+1) \): 2 (s), 6 (p), 10 (d), 14 (f). Without exclusion every electron in uranium would sit in the \( 1s \) orbital, and there would be no chemistry as we know it. Exclusion, together with the uncertainty principle, is also why ordinary matter has volume and does not collapse.

## Atoms and Bonds

Two electrons in the same spatial orbital have a symmetric spatial wavefunction. To make the full state antisymmetric, their spin state must be the singlet from Chapter 10. Put one electron in a different orbital and both symmetric and antisymmetric spatial combinations become possible. We can now look for the energy difference between them in helium.

### Exchange Interaction

Add a repulsion \( V(r_{12}) \) between two electrons. In a symmetrized or antisymmetrized spatial state its average energy is \( J \pm K \), where

\[ J = \iint |\psi_a(1)|^2 V |\psi_b(2)|^2, \qquad K = \iint \psi_a^*(1)\psi_b^*(2)\,V\,\psi_b(1)\psi_a(2). \]

\( J \) is the classical repulsion of two charge clouds. \( K \), the **exchange integral**, has no classical counterpart. The upper sign goes with the symmetric spatial state and therefore the spin singlet; the lower with the antisymmetric spatial state and the triplet. For Coulomb repulsion \( K > 0 \), so the triplet lies lower by \( 2K \): its electrons stay apart. This spin-dependent energy is the **exchange interaction**. It is electrostatic in origin, far stronger than the magnetic interaction between the two spins, and it is responsible for ferromagnetism.

### Helium Atom

The **helium atom** has

\[ \hat{H} = \hat{h}(1) + \hat{h}(2) + \frac{e^2}{4\pi\epsilon_0 r_{12}}, \qquad \hat{h} = -\frac{\hbar^2}{2m}\nabla^2 - \frac{2e^2}{4\pi\epsilon_0 r}. \]

Ignore the last term and each electron is hydrogen-like with \( Z = 2 \), giving \( 2\times(-54.4) = -108.8 \) eV. The measured ground energy is \( -79.0 \) eV, so the repulsion is worth about 30 eV and is anything but small. [Chapter 14](../14-perturbation-variational-wkb/index.md) recovers most of it.

The excited \( 1s2s \) configuration shows exchange directly. The triplet (**orthohelium**) lies 19.82 eV above the ground state and the singlet (**parahelium**) 20.62 eV ([NIST helium levels](https://physics.nist.gov/PhysRefData/Handbook/Tables/heliumtable5.htm), read 2026-12-23). The 0.80 eV difference is \( 2K \).

### Electron Configuration

In a many-electron atom each electron is treated as moving in an average, central field of the nucleus and the other electrons. Orbitals keep the labels \( n, l \), but the hydrogen degeneracy is lifted: low-\( l \) electrons penetrate close to the nucleus, feel less screening, and lie lower. The list of occupied subshells is the **electron configuration**. Filling usually follows increasing \( n+l \), then increasing \( n \): \( 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p, \ldots \). Within a subshell, **Hund's first rule** says to maximize total spin, an exchange effect. Carbon is \( 1s^2 2s^2 2p^2 \) with two parallel \( 2p \) spins. The filling order is a rule of thumb: chromium is \( [\mathrm{Ar}]\,3d^5 4s^1 \), not \( 3d^4 4s^2 \).

### Periodic Table Structure

The **periodic table structure** is the configuration rule written as a chart. Elements in a column have the same outer configuration and therefore similar chemistry. The blocks have widths 2, 6, 10 and 14, the capacities of \( s, p, d, f \) subshells, and the row lengths 2, 8, 8, 18, 18, 32, 32 follow from the filling order. Noble gases close a \( p \) subshell (helium closes \( 1s \)). Alkali metals have one loosely bound \( s \) electron outside a closed shell, and halogens are one short.

#### Diagram: Subshell Filling and the Periodic Table

<iframe src="../../sims/subshell-filling-periodic-table-builder/main.html" width="100%" height="583px" scrolling="no"></iframe>

[Run the Subshell Filling and the Periodic Table MicroSim Fullscreen](../../sims/subshell-filling-periodic-table-builder/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Subshell Filling and the Periodic Table</summary>
Type: microsim
**sim-id:** subshell-filling-periodic-table-builder<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** use<br/>
**Learning Objective:** The learner will use the Pauli principle, the n+l filling order and Hund's first rule to build ground-state configurations of light elements.

**Prerequisites:** subshell, spin, Pauli exclusion principle, filling order, Hund's first rule (defined above).

**Evidence of Mastery:** For six elements the learner places electrons in orbital boxes. An answer is correct when every subshell occupancy and the number of unpaired spins match the table. Mastery is 5 of 6.

**Misconceptions:** (1) An orbital holds any number of electrons. (2) p electrons pair before all three orbitals are singly occupied. (3) 3d fills before 4s in potassium.

**Instructional Rationale:** Building configurations applies all three rules together, with each violation named.

**Content:** Boxes for 1s, 2s, 2p, 3s, 3p, 4s, 3d; a small periodic table highlighting the current element. Elements in order:

| # | Element (Z) | Configuration | Unpaired | Why |
|---|---|---|---|---|
| 1 | Li (3) | 1s2 2s1 | 1 | 1s is full after two electrons |
| 2 | C (6) | 1s2 2s2 2p2 | 2 | Hund: separate 2p orbitals, parallel |
| 3 | O (8) | 1s2 2s2 2p4 | 2 | Fourth p electron must pair |
| 4 | Ne (10) | 1s2 2s2 2p6 | 0 | Closed shell |
| 5 | K (19) | 1s2 2s2 2p6 3s2 3p6 4s1 | 1 | 4s has n+l = 4, 3d has 5 |
| 6 | Fe (26) | 1s2 2s2 2p6 3s2 3p6 4s2 3d6 | 4 | Five d orbitals singly filled, then one pair |

**Provenance:** Chapter sections "Electron Configuration" and "Periodic Table Structure".

**Rules:** Each box holds 0, 1 or 2 electrons; two must have opposite spins. Total electrons must equal Z before checking. Unpaired = number of boxes with one electron.

**Learner Activity:**

1. The learner places and flips electrons in boxes, then submits.
2. The sim reports the first violated rule or confirms.
3. After element 6 the learner is shown chromium, 3d5 4s1, as an exception the rules do not predict.

**Feedback:** Two attempts per element, fixed order. Correct: "Correct" plus Why. Incorrect: "Pauli", "filling order" or "Hund" with the Why text. After the second miss the answer is shown.

**Starting State:** Empty boxes for lithium: "Place 3 electrons."

**Chapter Anchors:** Carbon has two parallel 2p spins; chromium is an exception.
</details>

### Covalent Bond

In H₂⁺ and H₂, electrons shared between two protons lower the energy. Combine a \( 1s \) orbital on each nucleus: \( \phi_A + \phi_B \) piles charge between the nuclei (**bonding**), while \( \phi_A - \phi_B \) has a node there (**antibonding**). This is the two-state problem of [Chapter 11](../11-two-state-systems-magnetic-resonance/index.md). In neutral hydrogen both electrons occupy the bonding orbital, which Pauli permits only if their spins form a singlet. That shared pair is the **covalent bond**. It releases about 4.52 eV (435.7 kJ/mol, [Wikipedia: Hydrogen](https://en.wikipedia.org/wiki/Hydrogen), read 2026-12-23). Two helium atoms would need to put two electrons in the antibonding orbital as well, cancelling the gain, so helium does not form a covalent molecule. The stability gain comes from a balance of lowered kinetic and potential energy, not from electrons acting as classical glue.

!!! mascot-tip "Count Before You Bond"
    ![Fermi giving a tip](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    For a quick bonding estimate, take (bonding electrons minus antibonding electrons) and divide by two. A result of zero, as for He₂, predicts no ordinary covalent bond.

## Quantum Gases

Filling atomic orbitals required two pieces of information. Which states are available, and how many particles can occupy each one? In a large solid we group nearby states into energy intervals. Counting the states in each interval answers the first question. Exchange symmetry still controls the second.

### Density of States

With huge numbers of particles, levels are too close to list. The **density of states** \( g(E) \) counts one-particle states per unit energy: \( g(E)\,dE \) is the number between \( E \) and \( E+dE \). For a particle in a box of volume \( V \) the allowed wave vectors form a grid with one point per volume \( (2\pi)^3/V \) (using periodic boundary conditions). For one spin orientation, divide the volume of a sphere of radius \( k \) by the volume per grid point. This gives \( (4\pi k^3/3)/[(2\pi)^3/V]=Vk^3/(6\pi^2) \) states. Substituting \( E = \hbar^2k^2/2m \), including two spin states, and differentiating gives

\[ g(E) = \frac{V}{2\pi^2}\left(\frac{2m}{\hbar^2}\right)^{3/2}\sqrt{E}. \]

The \( \sqrt{E} \) shape belongs to three dimensions. In two dimensions \( g \) is constant and in one it falls as \( 1/\sqrt{E} \), which is why thin films, nanowires and quantum dots have adjustable optical properties.

**Worked example.** For electrons in a cube 1 nm on a side, at \( E = 7 \) eV, \( g \approx 18 \) states per eV. In a cube 1 mm on a side the volume is \( 10^{18} \) times larger, and so is \( g \): the levels form a continuum for every practical purpose.

### Fermi Gas

A collection of noninteracting identical fermions is a **Fermi gas**. At zero temperature they cannot all take the lowest state, so they fill states from the bottom, two per \( \mathbf{k} \) point, until all are placed. The filled region in \( k \)-space is the **Fermi sphere**. The total number and energy are

\[ N = \int_0^{E_F} g(E)\,dE, \qquad U = \int_0^{E_F} E\,g(E)\,dE = \tfrac35 N E_F. \]

Because \( E_F \) rises when the volume shrinks, squeezing the gas costs energy, and it exerts a **degeneracy pressure** even at zero temperature,

\[ P = -\frac{\partial U}{\partial V} = \tfrac25\,n E_F, \qquad n = N/V. \]

The free-electron gas is a surprisingly good first model of a metal, and degenerate electrons support white dwarf stars against gravity, as degenerate neutrons help support neutron stars.

**Worked example.** Copper has about \( n = 8.49\times10^{28} \) conduction electrons per m³. With \( E_F = 7.04 \) eV (computed below), \( P = 3.8\times10^{10} \) Pa, nearly 400,000 atmospheres. The electrons do not fly apart because the positive ions hold them. The model's bulk modulus, \( \tfrac23 nE_F = 64 \) GPa, has the same order of magnitude as the measured 140 GPa ([Wikipedia: Copper](https://en.wikipedia.org/wiki/Copper), read 2026-12-23), good for a model with no ions in it.

### Fermi Energy

The energy of the highest occupied state at zero temperature is the **Fermi energy**. Solving \( N = \int_0^{E_F} g\,dE \),

\[ E_F = \frac{\hbar^2}{2m}\left(3\pi^2 n\right)^{2/3}. \]

It depends only on density. The associated **Fermi temperature** is \( T_F = E_F/k_B \) and the Fermi speed is \( v_F = \sqrt{2E_F/m} \).

**Worked example.** For copper, \( E_F = 7.04 \) eV, \( T_F = 8.2\times10^4 \) K and \( v_F = 1.57\times10^6 \) m/s. Room temperature is far below \( T_F \), so only electrons within about \( k_BT \) of \( E_F \) can find empty states to move into, a fraction of order \( T/T_F \approx 0.4\% \). That resolves an old puzzle: classical physics expected the electrons of a metal to contribute a large heat capacity, and measurement finds almost none. The Fermi level also controls which states conduct, the starting point for semiconductors in [Chapter 16](../16-quantum-mechanics-at-work/index.md).

#### Diagram: Fermi Sea Filling Explorer

<iframe src="../../sims/fermi-sea-filling-explorer/main.html" width="100%" height="571px" scrolling="no"></iframe>

[Run the Fermi Sea Filling Explorer MicroSim Fullscreen](../../sims/fermi-sea-filling-explorer/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Fermi Sea Filling Explorer</summary>
Type: microsim
**sim-id:** fermi-sea-filling-explorer<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** calculate<br/>
**Learning Objective:** The learner will calculate the Fermi energy and degeneracy pressure of a three-dimensional electron gas from its number density.

**Prerequisites:** density of states, Fermi gas, Fermi energy, degeneracy pressure (defined above).

**Evidence of Mastery:** For three densities the learner enters E_F in eV before it is revealed; correct within 3 percent. Mastery is 3 of 3.

**Misconceptions:** (1) At zero temperature all electrons have zero energy. (2) E_F is proportional to density. (3) A bigger sample at the same density has a higher E_F.

**Instructional Rationale:** Calculation with a check, followed by filling the curve, links the formula to the picture.

**Content:** g(E) curve with occupied area shaded up to E_F, readouts of E_F, T_F and P. Challenges:

| # | n (per m³) | E_F (eV) | Why |
|---|---|---|---|
| 1 | 8.49e28 | 7.04 | The chapter's copper value |
| 2 | 6.79e29 | 28.2 | Eight times the density gives 8^(2/3) = 4 times E_F |
| 3 | 1.06e28 | 1.76 | One eighth the density gives one quarter E_F |

**Provenance:** Chapter sections "Fermi Gas" and "Fermi Energy"; challenges 2 and 3 are synthetic rescalings.

**Rules:** E_F = (ħ²/2m)(3π²n)^(2/3), m = 9.109e-31 kg; P = 0.4 n E_F. n from 0.1e29 to 8.0e29 per m³, step 0.1e29, default 0.8e29; challenge values are set exactly. Thermal occupation is not modeled.

**Learner Activity:**

1. The learner calculates E_F for a challenge and submits it.
2. The sim fills the curve from zero to the model E_F.
3. In free mode the learner doubles n and predicts the factor in E_F and in P.

**Feedback:** Two attempts each, fixed order. Correct: "Correct" plus Why. Incorrect: "E_F scales as n to the 2/3 power." After two misses the value is shown.

**Starting State:** Challenge 1, empty curve: "What is the highest occupied energy?"

**Chapter Anchors:** Copper: n = 8.49e28 per m³, E_F = 7.04 eV, P = 3.8e10 Pa.
</details>

### Bose-Einstein Condensation

Bosons face no exclusion. In a uniform three-dimensional gas, the excited states can hold only a limited number of particles at a given temperature. Cool below a critical temperature \( T_c \) and the remainder must all occupy the single ground state: **Bose-Einstein condensation**. For density \( n \) of spinless bosons of mass \( m \),

\[ k_B T_c = \frac{2\pi\hbar^2}{m}\left(\frac{n}{\zeta(3/2)}\right)^{2/3}, \qquad \frac{N_0}{N} = 1 - \left(\frac{T}{T_c}\right)^{3/2}, \]

where \( \zeta(3/2) \approx 2.612 \). Condensation sets in roughly when the thermal de Broglie wavelength reaches the particle spacing. For an illustrative \( n = 10^{19} \) m⁻³ of rubidium-87, \( T_c \approx 86 \) nK, and at half that temperature about 65% of the atoms are condensed. Eric Cornell, Carl Wieman and coworkers first produced a dilute-gas condensate of rubidium-87 in June 1995, below 170 nK ([Wikipedia: Bose-Einstein condensate](https://en.wikipedia.org/wiki/Bose%E2%80%93Einstein_condensate), read 2026-12-23). Trapped gases are not uniform, so their formula differs in detail. Condensates are now used in atom interferometry research.

!!! mascot-encourage "Counting Without Labels"
    ![Fermi encouraging you](../../img/mascot/encouraging.png){ class="mascot-admonition-img" }
    Unlearning the habit of numbering particles is hard, even though the formulas keep writing 1 and 2. You have already handled basis states that are superpositions, and a symmetrized state is just one of those, so check each one by swapping the labels and reading off the sign.

## Key Takeaways

- Composite systems live in tensor product spaces whose dimension grows exponentially with particle number.
- Identical particles are bosons (symmetric states, integer spin) or fermions (antisymmetric states, half-integer spin).
- Antisymmetry gives Slater determinants and the Pauli exclusion principle, and hence shells, the periodic table and covalent bonds.
- Exchange makes Coulomb energy depend on spin.
- Fermions fill states up to \( E_F \) and exert degeneracy pressure; bosons can condense into one state.

!!! mascot-celebration "Matter Explained"
    ![Fermi celebrating](../../img/mascot/celebration.png){ class="mascot-admonition-img" }
    You can now build symmetrized states, derive the exclusion principle from them and compute a metal's Fermi energy from its density. Atoms, bonds and metals in one chapter, and the math checks out.

[Next: Entanglement, Bell Inequalities, and Decoherence](../13-entanglement-bell-decoherence/index.md)

[See Annotated References](./references.md)
