# Quiz: Angular Momentum and Spin

Test your understanding of angular momentum ladder operators, spin one-half and the addition of angular momenta with these review questions.

---

#### 1. What did the Stern-Gerlach experiment observe when a beam of silver atoms passed through the magnet?

<div class="upper-alpha" markdown>

1. A continuous smear spread between two outer limits
2. Three traces, with the middle one left undeflected
3. Two separated traces with no atoms in the middle
4. One trace, shifted to one side by the field gradient

</div>

??? question "Show Answer"
    The correct answer is **C**. Silver's outer electron has \( l = 0 \), so orbital motion predicts no splitting, yet two traces appear, the signature of spin one-half. Option A is the classical prediction for randomly oriented moments. Option B is what \( l = 1 \) would give. Option D would require every atom to have the same moment along the field.

    **Concept Tested:** Stern-Gerlach Experiment

    **See:** [The Stern-Gerlach Experiment](index.md#the-stern-gerlach-experiment)

---

#### 2. Which state of two spin one-half particles is the singlet?

<div class="upper-alpha" markdown>

1. \( (|{\uparrow\downarrow}\rangle - |{\downarrow\uparrow}\rangle)/\sqrt{2} \)
2. \( (|{\uparrow\downarrow}\rangle + |{\downarrow\uparrow}\rangle)/\sqrt{2} \)
3. \( (|{\uparrow\uparrow}\rangle - |{\downarrow\downarrow}\rangle)/\sqrt{2} \)
4. \( (|{\uparrow\uparrow}\rangle + |{\downarrow\downarrow}\rangle)/\sqrt{2} \)

</div>

??? question "Show Answer"
    The correct answer is **A**. The singlet is the antisymmetric combination of up-down and down-up, with total spin zero. Option B is the \( m = 0 \) member of the triplet, which also has zero total \( z \) component but \( S = 1 \). Options C and D combine states with \( M = \pm 1 \), so they have no definite value of the total \( S_z \).

    **Concept Tested:** Singlet and Triplet States

    **See:** [Singlet and Triplet States](index.md#singlet-and-triplet-states)

---

#### 3. Why can orbital angular momentum not take half-integer values although the commutation relations allow them?

<div class="upper-alpha" markdown>

1. The ladder of states would fail to end at a highest and lowest rung
2. The components of orbital angular momentum commute with one another
3. The squared magnitude would no longer commute with the z component
4. The azimuthal wavefunction must return to itself after a full turn

</div>

??? question "Show Answer"
    The correct answer is **D**. The dependence \( e^{im\varphi} \) must be single-valued under \( \varphi \to \varphi + 2\pi \), which forces \( m \), and hence \( l \), to be integers. Option A is wrong because a half-integer ladder also terminates properly. Option B contradicts the defining commutators. Option C is wrong since \( \hat J^2 \) commutes with every component for any \( j \).

    **Concept Tested:** Angular Momentum Eigenstates

    **See:** [Angular Momentum Eigenstates](index.md#angular-momentum-eigenstates)

---

#### 4. Why is the picture of an electron as a small spinning ball rejected?

<div class="upper-alpha" markdown>

1. Its spin magnitude changes whenever the electron enters a new atom
2. The equator would have to move far faster than the speed of light
3. A spinning charged ball could not produce any magnetic moment at all
4. Its angular momentum would have to vanish for an electron at rest

</div>

??? question "Show Answer"
    The correct answer is **B**. Giving a sphere of the classical electron radius angular momentum \( \hbar/2 \) requires an equatorial speed near \( 5\times 10^{10} \) m/s, and a smaller radius only makes it worse. Option A is false, since \( s = 1/2 \) is permanent. Option C is wrong because rotating charge does make a moment. Option D confuses spin with orbital motion.

    **Concept Tested:** Electron Spin

    **See:** [Electron Spin](index.md#electron-spin)

---

#### 5. What happens when a spin one-half state is rotated through an angle of \( 2\pi \)?

<div class="upper-alpha" markdown>

1. The state vector is exchanged with the state orthogonal to it
2. The state vector returns multiplied by a factor of minus one
3. The state vector returns unchanged, as any vector in space would
4. The state vector acquires a factor of the imaginary unit \( i \)

</div>

??? question "Show Answer"
    The correct answer is **B**. Since \( \hat R = I\cos(\alpha/2) - i(\hat{\mathbf n}\cdot\boldsymbol\sigma)\sin(\alpha/2) \), a full turn gives \( -I \). The sign shows up in interference when only one arm is rotated. Option A describes a half turn about a perpendicular axis. Option C treats a spinor like an ordinary vector. Option D does not follow from the half angle.

    **Concept Tested:** Spin Rotation Operator

    **See:** [The Spin Rotation Operator](index.md#the-spin-rotation-operator)

---

#### 6. What is the result of applying \( \hat J_- \) to the state \( |j=2, m=-1\rangle \)?

<div class="upper-alpha" markdown>

1. \( \sqrt{6}\,\hbar\,|2,-2\rangle \)
2. \( \hbar\,|2,-2\rangle \)
3. \( 2\hbar\,|2,0\rangle \)
4. \( 2\hbar\,|2,-2\rangle \)

</div>

??? question "Show Answer"
    The correct answer is **D**. The coefficient is \( \hbar\sqrt{j(j+1) - m(m-1)} = \hbar\sqrt{6-2} = 2\hbar \), and lowering reduces \( m \) by one. Option A omits the \( m(m-1) \) term. Option B uses the size of \( m \) as the coefficient. Option C has the right number but raises the state, which is the job of \( \hat J_+ \).

    **Concept Tested:** Angular Momentum Ladder

    **See:** [The Angular Momentum Ladder](index.md#the-angular-momentum-ladder)

---

#### 7. An atom leaves a \( z \) analyzer spin up and enters a second analyzer tilted by \( 60^\circ \). What is the probability of the plus result?

<div class="upper-alpha" markdown>

1. \( 0.75 \)
2. \( 0.50 \)
3. \( 0.25 \)
4. \( 0.87 \)

</div>

??? question "Show Answer"
    The correct answer is **A**. The probability is \( \cos^2(\theta/2) = \cos^2 30^\circ = 0.75 \). Option B is \( \cos 60^\circ \), the average result in units of \( \hbar/2 \) and also the value of \( \cos^2 45^\circ \). Option C uses \( \cos^2 \) of the full angle. Option D is \( \cos 30^\circ \) left unsquared, an amplitude and not a probability.

    **Concept Tested:** Spin Along Arbitrary Axis

    **See:** [Spin Along an Arbitrary Axis](index.md#spin-along-an-arbitrary-axis)

---

#### 8. Which total angular momentum values arise from combining \( j_1 = 2 \) with \( j_2 = 1 \)?

<div class="upper-alpha" markdown>

1. \( J = 2, 3 \)
2. \( J = 3 \) only
3. \( J = 1, 2, 3 \)
4. \( J = 0, 1, 2, 3 \)

</div>

??? question "Show Answer"
    The correct answer is **C**. \( J \) runs from \( |j_1 - j_2| = 1 \) to \( j_1 + j_2 = 3 \) in unit steps, giving \( 3 + 5 + 7 = 15 = 5 \times 3 \) states. Option A leaves out three states. Option B treats the two vectors as always parallel. Option D starts at zero, which requires \( j_1 = j_2 \) and would overcount the product space.

    **Concept Tested:** Addition of Angular Momenta

    **See:** [Addition of Angular Momenta](index.md#addition-of-angular-momenta)

---

#### 9. A beam of spin-up atoms passes an \( x \) analyzer, the positive output is kept, and \( z \) is measured again. What does the final result show?

<div class="upper-alpha" markdown>

1. The \( x \) measurement revealed a second property stored beside the first
2. The \( x \) magnet randomly flips a fixed fraction of the atoms' \( z \) values
3. The atoms were never all spin up, and the first analyzer only sorted them
4. The \( x \) selection replaced the state, so \( z \) up and down are equally likely

</div>

??? question "Show Answer"
    The correct answer is **D**. Selecting \( +x \) leaves each atom in an equal superposition of \( z \) up and down, so half now give spin down. Option A would keep every atom up in \( z \). Option B tells a mechanical disturbance story instead of using the state. Option C contradicts the fact that repeating a \( z \) measurement directly gives up every time.

    **Concept Tested:** Sequential Stern-Gerlach

    **See:** [Sequential Stern-Gerlach](index.md#sequential-stern-gerlach)

---

#### 10. Why are \( (l, s, j, m_j) \) rather than \( m_l \) and \( m_s \) the good quantum numbers when spin-orbit coupling acts?

<div class="upper-alpha" markdown>

1. \( \hat{\mathbf L}\cdot\hat{\mathbf S} \) commutes with \( \hat J_z \) but not with \( \hat L_z \) or \( \hat S_z \) alone
2. \( \hat{\mathbf L}\cdot\hat{\mathbf S} \) commutes with \( \hat L_z \) and \( \hat S_z \) but not with \( \hat J^2 \) itself
3. The coupling destroys rotational invariance, so only the energy stays conserved
4. The coupling forces the orbital angular momentum to zero in every bound state

</div>

??? question "Show Answer"
    The correct answer is **A**. The interaction can exchange angular momentum between orbit and spin while keeping their total fixed, so \( j \) and \( m_j \) label the eigenstates. Option B reverses the commutation facts. Option C is wrong because an isolated atom still has no preferred direction. Option D is false, as levels such as \( 2p_{3/2} \) have \( l = 1 \).

    **Concept Tested:** Total Angular Momentum

    **See:** [Total Angular Momentum](index.md#total-angular-momentum)

---
