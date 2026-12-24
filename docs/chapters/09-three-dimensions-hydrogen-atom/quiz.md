# Quiz: Three Dimensions and the Hydrogen Atom

Test your understanding of three-dimensional quantum mechanics and the hydrogen atom with these review questions.

---

#### 1. What is the volume element in spherical coordinates?

<div class="upper-alpha" markdown>

1. \( r^2\sin\theta\,dr\,d\theta\,d\phi \)
2. \( r\sin^{2}\theta\,dr\,d\theta\,d\phi \)
3. \( r^2\sin\phi\,dr\,d\theta\,d\phi \)
4. \( dr\,d\theta\,d\phi \)

</div>

??? question "Show Answer"
    The correct answer is **A**. The volume element is \( r^2\sin\theta\,dr\,d\theta\,d\phi \): shells grow with radius and circles of latitude shrink toward the poles. Option B exchanges the powers of \( r \) and the sine. Option C puts the sine on the azimuthal angle, whose value never changes the cell size. Option D drops the factor altogether, the most common error in this chapter.

    **Concept Tested:** Spherical Coordinates

    **See:** [Spherical Coordinates](index.md#spherical-coordinates)

---

#### 2. What are the eigenvalues of \( \hat L^2 \) and \( \hat L_z \) for quantum numbers \( \ell \) and \( m_\ell \)?

<div class="upper-alpha" markdown>

1. \( \ell^{2}\hbar^{2} \) and \( m_{\ell}\hbar \)
2. \( \ell(\ell+1)\hbar \) and \( m_{\ell}\hbar^{2} \)
3. \( \ell(\ell+1)\hbar^2 \) and \( \ell\hbar \)
4. \( \ell(\ell+1)\hbar^2 \) and \( m_\ell\hbar \)

</div>

??? question "Show Answer"
    The correct answer is **D**. The joint eigenvalues are \( L^2 = \ell(\ell+1)\hbar^2 \) and \( L_z = m_\ell\hbar \), with \( m_\ell \) running from \( -\ell \) to \( \ell \). Option A treats the magnitude as \( \ell\hbar \), which would let the vector point exactly along \( z \). Option B swaps the powers of \( \hbar \). Option C fixes the projection at its largest value.

    **Concept Tested:** Orbital Angular Momentum

    **See:** [Orbital Angular Momentum](index.md#orbital-angular-momentum)

---

#### 3. What defines a central potential?

<div class="upper-alpha" markdown>

1. It depends only on the polar angle measured from the axis
2. It depends only on the distance from a fixed center
3. It is largest at the center and vanishes beyond a radius
4. It can be written as a sum of terms in \( x \), \( y \) and \( z \)

</div>

??? question "Show Answer"
    The correct answer is **B**. A central potential \( V(r) \) depends only on radial distance, so no direction is preferred and angular momentum is conserved. Option A singles out an axis, the opposite of central symmetry. Option C describes a particular short-range shape, which is not required. Option D is the condition for Cartesian separation, which a potential such as Coulomb's does not satisfy.

    **Concept Tested:** Central Potential

    **See:** [Central Potential](index.md#central-potential)

---

#### 4. Why can the angular functions \( Y_\ell^m \) be reused for every central potential?

<div class="upper-alpha" markdown>

1. The potential is nearly constant on every sphere around the center
2. The radial equation has the same solutions for every potential shape
3. The angular equation contains neither the potential nor the energy
4. The angular momentum is zero in every bound state of a central force

</div>

??? question "Show Answer"
    The correct answer is **C**. After separation, \( \hat L^2 Y = \lambda\hbar^2 Y \) involves only angles, so it is solved once and everything specific to the force goes into the radial equation. Option A is inexact, since \( V(r) \) is exactly constant on a sphere and that is why it drops out, not an approximation. Option B is false, as radial solutions depend on the potential. Option D holds only for \( \ell = 0 \).

    **Concept Tested:** Angular and Radial Separation

    **See:** [Angular and Radial Separation](index.md#angular-and-radial-separation)

---

#### 5. What is the role of the term \( \ell(\ell+1)\hbar^2/2mr^2 \) in the radial equation?

<div class="upper-alpha" markdown>

1. It is a new physical force exerted by the nucleus on the electron
2. It acts as a barrier that pushes probability away from the center
3. It lowers the energy of states with large angular momentum values
4. It accounts for the magnetic field that is produced by the orbiting charge

</div>

??? question "Show Answer"
    The correct answer is **B**. This is the centrifugal barrier, the part of the angular kinetic energy that appears in the effective potential. It is positive and grows as \( r \) shrinks. Option A mistakes kinetic energy for an interaction with the nucleus. Option C reverses its sign. Option D introduces magnetism, which plays no part in this equation.

    **Concept Tested:** Effective Potential

    **See:** [Effective Potential](index.md#effective-potential)

---

#### 6. Why does the volume density of the 1s state peak at the origin while \( r^2R^2 \) peaks at \( r = a \)?

<div class="upper-alpha" markdown>

1. The first uses a different wavefunction from the second for this state
2. The second includes the proton's charge, which repels at short range
3. The first is normalized to one while the second is left unnormalized
4. The second counts a whole shell, whose volume grows as \( r^2 \)

</div>

??? question "Show Answer"
    The correct answer is **D**. \( |\psi|^2 \) is probability per unit volume, while \( r^2R^2 \) is probability per unit radius, adding up all directions. Near the origin the shell volume vanishes, although the density per volume is largest there. Option A is wrong, since both come from one state. Option B invents a repulsion. Option C is wrong because both are normalized.

    **Concept Tested:** Radial Probability Density

    **See:** [Radial Probability Density](index.md#radial-probability-density)

---

#### 7. An electron is in a cubical box where \( E_1 = 0.376 \) eV is the one-dimensional unit. What are the energy and degeneracy of the first excited level?

<div class="upper-alpha" markdown>

1. \( 1.50 \) eV with degeneracy \( 1 \)
2. \( 2.26 \) eV with degeneracy \( 1 \)
3. \( 2.26 \) eV with degeneracy \( 3 \)
4. \( 1.13 \) eV with degeneracy \( 3 \)

</div>

??? question "Show Answer"
    The correct answer is **C**. The first excited states are (211), (121) and (112), each with squared quantum numbers adding to 6, so \( E = 6 \times 0.376 = 2.26 \) eV. Option A is the one-dimensional second level. Option B has the right energy but misses the three orderings. Option D gives the ground energy, which belongs to the single state (111).

    **Concept Tested:** 3D Infinite Box

    **See:** [3D Infinite Box](index.md#3d-infinite-box)

---

#### 8. A He\(^+\) ion has one electron and \( Z = 2 \). What is its approximate ionization energy from the ground state?

<div class="upper-alpha" markdown>

1. \( 54.4 \) eV
2. \( 27.2 \) eV
3. \( 13.6 \) eV
4. \( 3.40 \) eV

</div>

??? question "Show Answer"
    The correct answer is **A**. Hydrogen-like energies scale as \( Z^2 \), so the ground state lies at \( -13.6 \times 4 = -54.4 \) eV. Option B scales linearly with \( Z \). Option C is the hydrogen value, ignoring the larger nuclear charge. Option D is hydrogen's \( n = 2 \) energy, which would arise from confusing the nuclear charge with the principal quantum number.

    **Concept Tested:** Hydrogen-Like Ions

    **See:** [Hydrogen-Like Ions](index.md#hydrogen-like-ions)

---

#### 9. How many spatial states share the hydrogen energy level \( n = 3 \), ignoring spin?

<div class="upper-alpha" markdown>

1. \( 5 \)
2. \( 9 \)
3. \( 18 \)
4. \( 3 \)

</div>

??? question "Show Answer"
    The correct answer is **B**. The allowed values are \( \ell = 0, 1, 2 \), giving \( 1 + 3 + 5 = 9 = n^2 \) states. Option A counts only the 3d subshell. Option C includes the two spin states, which the question excludes. Option D counts the three values of \( \ell \), as if each had a single state instead of \( 2\ell + 1 \).

    **Concept Tested:** Hydrogen Degeneracy

    **See:** [Hydrogen Degeneracy](index.md#hydrogen-degeneracy)

---

#### 10. A uniform electric field along \( z \) is added to a central potential. Which angular momentum quantity remains conserved?

<div class="upper-alpha" markdown>

1. \( L^2 \), because the field is uniform in every region
2. All of \( L^2 \), \( L_x \), \( L_y \) and \( L_z \), as before
3. \( L_z \), because rotations about \( z \) remain a symmetry
4. None, because any external field destroys all the symmetry

</div>

??? question "Show Answer"
    The correct answer is **C**. The added term \( e\mathcal{E}z \) is unchanged by rotations about the \( z \) axis but not by rotations about other axes, so only \( L_z \) survives. Option A overlooks that a uniform field still picks out a direction. Option B ignores the broken symmetry entirely. Option D goes too far, since one rotational symmetry is left.

    **Concept Tested:** Central Potential

    **See:** [Central Potential](index.md#central-potential)

---
