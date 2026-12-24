---
title: "Complex Numbers, Probability, and Linear Algebra"
description: "Calculus review, complex numbers, probability distributions, and linear algebra in complex vector spaces: the notation used throughout the book."
generated_by: claude skill chapter-content-generator
date: "2026-12-23 20:56:25"
version: 1.11
---

# Complex Numbers, Probability, and Linear Algebra

## Summary

This chapter reviews calculus tools and then develops complex numbers, probability distributions, and linear algebra in complex vector spaces. After this chapter, students can compute inner products, diagonalize Hermitian matrices, and work with unitary transformations.

## Concepts Covered

<details markdown="1">
<summary>23 concepts and their impact scores</summary>

| Concept | Concept Impact Score |
|---------|-----------------------|
| Multivariable Calculus | 59707 |
| Vector Calculus | 2648 |
| Complex Numbers | 140340 |
| Euler Formula | 652 |
| Complex Conjugate and Modulus | 45603 |
| Probability Basics | 43860 |
| Probability Distribution | 43827 |
| Probability Density Function | 29475 |
| Mean and Variance | 14351 |
| Standard Deviation | 13435 |
| Gaussian Distribution | 13387 |
| Vector Space | 56465 |
| Basis and Dimension | 30674 |
| Inner Product | 25790 |
| Orthonormal Basis | 14224 |
| Gram-Schmidt Procedure | 1 |
| Matrix Algebra | 16449 |
| Determinant and Trace | 2578 |
| Eigenvalues and Eigenvectors | 2462 |
| Hermitian Matrix | 3724 |
| Unitary Matrix | 828 |
| Matrix Diagonalization | 476 |
| Matrix Exponential | 262 |

</details>

## Prerequisites

This chapter assumes only the prerequisites listed in the [course description](../../course-description.md).

---

!!! mascot-welcome "Sharpen the Tools"
    ![Fermi waving welcome](../../img/mascot/welcome.png){ class="mascot-admonition-img" }
    Welcome back, fellow investigators: the experiments left us with complex amplitudes that add and then get squared, and now we build the machinery that handles them. By the end you will be able to take an abstract state, ask it a question, and compute the odds of each answer. But does the math check out? In this chapter you get to check every line of it yourself.

The closing result of [Chapter 1](../01-classical-physics-breaks/index.md) was a rule: attach a complex number to each unrecorded way an outcome can happen, add those numbers, and square the magnitude of the sum. Each part of that sentence needs mathematics. This chapter supplies it in four steps: calculus over space, complex numbers, probability, and linear algebra in complex vector spaces. Later chapters use the notation defined here without redefining it.

If parts of this are familiar, read those quickly, but do not skip the complex inner product. It differs from the real dot product in one small way that matters everywhere.

## Calculus in Several Dimensions

### Multivariable Calculus

A wavefunction in three dimensions is a function \( \psi(x,y,z) \), one number (possibly complex) at every point of space. The **partial derivative** \( \partial f/\partial x \) of a function \( f(x,y,z) \) is its rate of change with \( x \) while \( y \) and \( z \) are held fixed. **Multivariable calculus** is the body of rules for such derivatives and for integrals over areas and volumes.

Three facts are used constantly. First, a small change in \( f \) is the sum of the changes caused by each variable:

\[ df = \frac{\partial f}{\partial x}dx + \frac{\partial f}{\partial y}dy + \frac{\partial f}{\partial z}dz. \]

Second, mixed partial derivatives of smooth functions can be taken in either order. Third, an integral over a volume is three nested one-dimensional integrals, and the shape of the small volume element \( dV \) depends on the coordinates. In **spherical coordinates**, \( r \) is the distance from the origin, \( \theta \) is the angle from the \( z \) axis and \( \phi \) is the azimuthal angle around that axis.

| Coordinates | Variables and ranges | Volume or area element |
|-------------|----------------------|------------------------|
| Cartesian | \( x, y, z \in (-\infty, \infty) \) | \( dx\,dy\,dz \) |
| Plane polar | \( r \ge 0,\ 0 \le \phi < 2\pi \) | \( r\,dr\,d\phi \) |
| Cylindrical | \( r \ge 0,\ 0 \le \phi < 2\pi,\ z \) | \( r\,dr\,d\phi\,dz \) |
| Spherical | \( r \ge 0,\ 0 \le \theta \le \pi,\ 0 \le \phi < 2\pi \) | \( r^2 \sin\theta\,dr\,d\theta\,d\phi \) |

The extra factors are not decoration. A shell of radius \( r \) and thickness \( dr \) has volume \( 4\pi r^2\,dr \), so there is more room far from the origin than near it.

**Worked example.** The ground state of hydrogen, derived later in the book, has the form \( \psi(r) = A e^{-r/a} \), where \( a \) is a length. In Chapter 1 we asked whether a particle hit a particular pixel. Now imagine a detector made of tiny volume elements. Near a point where the wavefunction varies little across one element, the probability of a hit in it is approximately \( |\psi|^2\,dV \). Adding up all those probabilities gives \( \int |\psi|^2\,dV=1 \). The angular integrals give \( 4\pi \), and \( \int_0^\infty r^n e^{-\alpha r}\,dr = n!/\alpha^{n+1} \) does the rest:

\[ 1 = |A|^2\, 4\pi \int_0^\infty r^2 e^{-2r/a}\,dr = |A|^2\,4\pi\,\frac{2}{(2/a)^3} = |A|^2 \pi a^3 . \]

So \( |A| = 1/\sqrt{\pi a^3} \). The probability of finding the electron within the radius \( a \) is then

\[ P(r<a) = \frac{4}{a^3}\int_0^a r^2 e^{-2r/a}\,dr = 1 - 5e^{-2} \approx 0.323 . \]

Although \( |\psi|^2 \) is largest at the origin, about two thirds of the probability lies farther out than \( a \), because the volume element grows as \( r^2 \).

### Vector Calculus

A **scalar field** assigns a number to each point, such as a temperature. A **vector field** \( \mathbf{F}(\mathbf{r}) \) assigns a vector to each point, such as a flow velocity; here \( \mathbf{r} = (x,y,z) \) is the position vector. **Vector calculus** describes how these fields change, using the operator \( \nabla = (\partial_x, \partial_y, \partial_z) \), where \( \partial_x \) is shorthand for \( \partial/\partial x \).

- The **gradient** \( \nabla f \) is a vector pointing in the direction of steepest increase of \( f \). A conservative force is \( \mathbf{F} = -\nabla V \), where \( V \) is the potential energy.
- The **divergence** \( \nabla\cdot\mathbf{F} = \partial_x F_x + \partial_y F_y + \partial_z F_z \) measures the net outflow from a point per unit volume.
- The **curl** \( \nabla\times\mathbf{F} \) measures local circulation. For a field in the plane its only component is \( \partial_x F_y - \partial_y F_x \).
- The **Laplacian** \( \nabla^2 f = \nabla\cdot\nabla f = \partial_x^2 f + \partial_y^2 f + \partial_z^2 f \) compares the value of \( f \) at a point with its average nearby.

The **divergence theorem** states that the integral of \( \nabla\cdot\mathbf{F} \) over a volume equals the flux of \( \mathbf{F} \) out through its closed surface:

\[ \int_V \nabla\cdot\mathbf{F}\,dV = \oint_S \mathbf{F}\cdot d\mathbf{A}. \]

It turns a local statement into a global one. If a density \( \rho \) flows with current density \( \mathbf{J} \) and nothing is created or destroyed, then \( \partial\rho/\partial t + \nabla\cdot\mathbf{J} = 0 \). This **continuity equation** will express the conservation of probability.

**Worked example.** Take \( \mathbf{F} = \mathbf{r} \). Its divergence is 3, so the volume integral over a ball of radius \( R \) is \( 3 \times \tfrac43\pi R^3 = 4\pi R^3 \). On the surface, \( \mathbf{F} \) points radially with magnitude \( R \), so the flux is \( R \times 4\pi R^2 = 4\pi R^3 \). The two sides agree.

A second example matters more. For the plane wave \( f = e^{i\mathbf{k}\cdot\mathbf{r}} \), with constant wave vector \( \mathbf{k} \), each derivative \( \partial_x \) brings down a factor \( ik_x \). Therefore \( \nabla^2 f = -k^2 f \). (The symbol \( i \), with \( i^2 = -1 \), is reviewed in the next section.) The Laplacian of a wave measures the square of its wave number, which is why it will represent kinetic energy.

#### Diagram: Divergence and Curl Field Probe

<iframe src="../../sims/divergence-curl-field-probe/main.html" width="100%" height="535px" scrolling="no"></iframe>

[Run the Divergence and Curl Field Probe MicroSim Fullscreen](../../sims/divergence-curl-field-probe/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Divergence and Curl Field Probe</summary>
Type: microsim
**sim-id:** divergence-curl-field-probe<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** differentiate<br/>
**Learning Objective:** The learner will differentiate the divergence of a plane vector field from its curl by predicting, for each of six fields, whether each quantity is positive, zero or negative.

**Prerequisites:** vector field, divergence, curl (defined in the section above).

**Evidence of Mastery:** For each field the learner commits a sign for the divergence and a sign for the curl before the probe is released. A field counts as correct when both signs match the table. Mastery is 5 of 6 on the first attempt. Moving the probe afterward is exploration.

**Misconceptions:** (1) Any field whose arrows grow or bend has curl. (2) Field lines that are straight and parallel cannot have curl. (3) Curl requires closed circular field lines.

**Instructional Rationale:** Separating the two quantities requires examining how neighboring arrows differ, and predicting before the probe moves forces that examination.

**Content:** A plane field is drawn with arrows. A probe consists of a small circle of fluid markers, whose area change shows divergence, and a small paddle wheel, whose rotation shows curl. The six fields, in this order:

| # | Field (F_x, F_y) | Divergence | Curl (z component) | Reason shown as feedback |
|---|---|---|---|---|
| 1 | (x, y) | 2 | 0 | Arrows spread apart but do not turn the wheel |
| 2 | (−y, x) | 0 | 2 | Rigid rotation turns the wheel without changing area |
| 3 | (y, 0) | 0 | −1 | A shear has curl even though every field line is straight |
| 4 | (x, −y) | 0 | 0 | Stretching in x exactly cancels squeezing in y |
| 5 | (−x, −y) | −2 | 0 | Arrows converge and the circle shrinks |
| 6 | (x − y, x + y) | 2 | 2 | Outflow and rotation occur together |

**Provenance:** Standard textbook fields; values follow from the Rules.

**Rules:** Divergence = ∂F_x/∂x + ∂F_y/∂y. Curl = ∂F_y/∂x − ∂F_x/∂y. Coordinates x and y range from −3 to 3 (dimensionless). The probe can be placed anywhere in that square; both values are the same at every point for these linear fields. Curl sign is positive for counterclockwise paddle rotation. The paddle turns at half the curl, in radians per unit time.

**Learner Activity:**

1. The learner studies field 1 and chooses a sign for divergence and for curl.
2. The learner releases the probe and watches the circle of markers and the paddle wheel.
3. The learner moves the probe to another place and notices that neither value changes.
4. The learner goes to the next field.

**Feedback:** Six fields, fixed order, one attempt each. Correct: "Correct: divergence <value>, curl <value>." Incorrect: the correct values followed by the reason in the table. A final count "Fields correct: n of 6" is shown.

**Starting State:** Field 1 with the probe at rest at (1, 1) and the question "Will the circle change area? Will the wheel turn?"

**Chapter Anchors:** The chapter states that the divergence of the position field is 3 in three dimensions; field 1 is its two-dimensional analog with divergence 2.
</details>

## The Arithmetic of Amplitudes

### Complex Numbers

A **complex number** is \( z = x + iy \), where \( x \) and \( y \) are real and \( i^2 = -1 \). We call \( x = \mathrm{Re}\,z \) the **real part** and \( y = \mathrm{Im}\,z \) the **imaginary part**. The set of all complex numbers is written \( \mathbb{C} \). Each \( z \) is a point, or an arrow from the origin, in the **complex plane** with real part horizontal and imaginary part vertical.

Addition works componentwise, so it is ordinary vector addition of arrows. Multiplication follows the usual distributive law with \( i^2 \) replaced by \( -1 \):

\[ (a+ib)(c+id) = (ac - bd) + i(ad + bc). \]

The arrow can equally be described by its length \( r \ge 0 \) and its angle \( \theta \) from the positive real axis, called the **phase** or **argument**:

\[ z = r(\cos\theta + i\sin\theta). \]

Multiplying two complex numbers multiplies their lengths and adds their phases. In particular, multiplication by \( i \) rotates any arrow by \( 90^\circ \) without stretching it, and doing that twice reverses the arrow. That is all \( i^2 = -1 \) says. Nothing about it is more "imaginary" than a rotation.

| Operation | Algebra | Picture |
|-----------|---------|---------|
| Add | Add real and imaginary parts | Place arrows head to tail |
| Multiply | \( r_1 r_2 \), phase \( \theta_1 + \theta_2 \) | Stretch and rotate |
| Divide (\( z_2 \ne 0 \)) | \( r_1/r_2 \), phase \( \theta_1 - \theta_2 \) | Shrink and rotate back |

**Worked example.** Let \( z = 3 + 4i \) and \( w = 1 - 2i \). The product is \( zw = 3 - 6i + 4i - 8i^2 = 11 - 2i \). To divide, multiply numerator and denominator by \( 1 + 2i \), which makes the denominator real:

\[ \frac{z}{w} = \frac{(3+4i)(1+2i)}{(1-2i)(1+2i)} = \frac{-5 + 10i}{5} = -1 + 2i. \]

Why should physics need such numbers? A wave has both a size and a position within its cycle, and a complex amplitude carries both in one object. Classical electrical engineering uses complex numbers as a convenience and takes the real part at the end. In quantum mechanics the Schrödinger equation itself contains \( i \), and the wavefunction is complex from start to finish. Only the final probabilities are required to be real.

### Euler Formula

The **Euler formula** ties exponentials to rotations:

\[ e^{i\theta} = \cos\theta + i\sin\theta. \]

It follows from the power series \( e^u = \sum_{n=0}^\infty u^n/n! \) with \( u = i\theta \). The powers of \( i \) cycle through \( 1, i, -1, -i \), so the even terms assemble into the series for \( \cos\theta \) and the odd terms into \( i \) times the series for \( \sin\theta \). Every complex number therefore has the **polar form** \( z = r e^{i\theta} \), and the rule "multiply lengths, add phases" becomes ordinary algebra of exponents.

A number \( e^{i\theta} \) of unit length is called a **phase factor**. Solving for sine and cosine gives two identities used throughout:

\[ \cos\theta = \frac{e^{i\theta} + e^{-i\theta}}{2}, \qquad \sin\theta = \frac{e^{i\theta} - e^{-i\theta}}{2i}. \]

| \( \theta \) | \( 0 \) | \( \pi/2 \) | \( \pi \) | \( 3\pi/2 \) | \( 2\pi \) |
|---|---|---|---|---|---|
| \( e^{i\theta} \) | \( 1 \) | \( i \) | \( -1 \) | \( -i \) | \( 1 \) |

**Worked example.** To compute \( (1+i)^8 \), write \( 1 + i = \sqrt2\, e^{i\pi/4} \). Then \( (1+i)^8 = 2^4 e^{2\pi i} = 16 \), with no binomial expansion. In the same way, comparing the real and imaginary parts of \( (e^{i\theta})^2 = e^{2i\theta} \) yields \( \cos 2\theta = \cos^2\theta - \sin^2\theta \) and \( \sin 2\theta = 2\sin\theta\cos\theta \).

A traveling wave with angular frequency \( \omega \) and wave number \( k \) is written compactly as \( e^{i(kx - \omega t)} \). As \( x \) advances at fixed \( t \), the arrow turns counterclockwise; as \( t \) advances at fixed \( x \), it turns clockwise. The wavefunction of a free particle of definite momentum will be exactly this.

### Complex Conjugate and Modulus

The **complex conjugate** of \( z = x+iy = re^{i\theta} \) is \( z^* = x - iy = re^{-i\theta} \), the mirror image in the real axis. To conjugate any expression, replace every \( i \) by \( -i \). The **modulus** \( |z| \) is the length of the arrow:

\[ |z|^2 = z^* z = x^2 + y^2 = r^2. \]

Conjugation respects arithmetic, \( (z+w)^* = z^* + w^* \) and \( (zw)^* = z^* w^* \), and it extracts parts: \( \mathrm{Re}\,z = (z+z^*)/2 \) and \( \mathrm{Im}\,z = (z - z^*)/(2i) \). Also \( |zw| = |z||w| \), while for sums only the **triangle inequality** \( |z+w| \le |z| + |w| \) holds.

For two amplitudes, expanding \( (\psi_1+\psi_2)^*(\psi_1+\psi_2) \) gives the interference formula of Chapter 1:

\[ |\psi_1+\psi_2|^2 = |\psi_1|^2 + |\psi_2|^2 + 2|\psi_1||\psi_2|\cos(\theta_2 - \theta_1). \]

Only the **relative phase** \( \theta_2 - \theta_1 \) appears. Multiplying both amplitudes by the same phase factor, a **global phase**, changes no modulus and hence no probability.

**Worked example.** Take \( |\psi_1| = 0.3 \) and \( |\psi_2| = 0.4 \). Three choices of relative phase give three different results from the same two magnitudes.

| Relative phase | Sum | \( \lvert\psi_1+\psi_2\rvert^2 \) |
|----------------|-----|------|
| \( 0 \) | \( 0.3 + 0.4 \) | 0.49 |
| \( \pi/2 \) | \( 0.3 + 0.4i \) | 0.25 |
| \( \pi \) | \( 0.3 - 0.4 \) | 0.01 |

Adding the separate probabilities would give \( 0.09 + 0.16 = 0.25 \) every time. That classical answer appears only in the middle row, where the interference term vanishes.

!!! mascot-warning "Modulus Squared Is Not the Square"
    ![Fermi warning you](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    A common slip is to write \( |\psi|^2 = \psi^2 \), which gives a negative or complex "probability" as soon as \( \psi \) has an imaginary part. Always conjugate one factor first: \( |\psi|^2 = \psi^*\psi \).

#### Diagram: Two-Amplitude Phasor Adder

<iframe src="../../sims/two-amplitude-phasor-adder/main.html" width="100%" height="615px" scrolling="no"></iframe>

[Run the Two-Amplitude Phasor Adder MicroSim Fullscreen](../../sims/two-amplitude-phasor-adder/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Two-Amplitude Phasor Adder</summary>
Type: microsim
**sim-id:** two-amplitude-phasor-adder<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** calculate<br/>
**Learning Objective:** The learner will calculate the squared modulus of a sum of two complex amplitudes from their moduli and phases, to within 0.02.

**Prerequisites:** complex plane, modulus, phase, polar form, relative phase, global phase (defined in the sections above).

**Evidence of Mastery:** For each of four challenges the learner types a value of the squared modulus before the arrows are added. A value is correct within ±0.02. Mastery is 4 of 4 within two attempts each.

**Misconceptions:** (1) Probabilities of the two alternatives simply add. (2) Rotating both arrows together changes the result. (3) The square of a sum of complex numbers equals its squared modulus.

**Instructional Rationale:** Calculation practice with an immediate geometric check links the algebraic cross term to the head-to-tail picture.

**Content:** Two arrows in the complex plane, their head-to-tail sum, and three readouts: the sum of the separate squared moduli, the interference term, and the squared modulus of the sum. Challenges:

| # | Modulus 1 | Phase 1 | Modulus 2 | Phase 2 | Answer | Feedback when wrong |
|---|---|---|---|---|---|---|
| 1 | 0.5 | 0° | 0.5 | 0° | 1.00 | Parallel arrows: add lengths, then square: (0.5 + 0.5)² = 1.00 |
| 2 | 0.5 | 0° | 0.5 | 180° | 0.00 | Opposite arrows cancel before anything is squared |
| 3 | 0.3 | 0° | 0.4 | 90° | 0.25 | Perpendicular arrows: cos 90° = 0, so 0.09 + 0.16 = 0.25 |
| 4 | 0.5 | 30° | 0.5 | 150° | 0.25 | Relative phase is 120°: 0.25 + 0.25 + 0.5 cos 120° = 0.25 |

**Provenance:** Computed from the Rules; challenge 3 matches the chapter's worked example.

**Rules:** Squared modulus = r1² + r2² + 2 r1 r2 cos(θ2 − θ1). Moduli: min 0, max 1, step 0.1, default 0.5, dimensionless. Phases: min 0°, max 360°, step 15°, default 0°. A global rotation control adds the same angle to both phases: min 0°, max 360°, step 15°, default 0°.

**Learner Activity:**

1. The learner reads a challenge, types a predicted value and presses Check.
2. The arrows join head to tail and the three readouts appear.
3. After all four challenges, free exploration opens: the learner changes moduli, phases and global rotation.
4. The learner should notice that global rotation turns the whole figure without changing any readout.

**Feedback:** Four challenges, fixed order, two attempts each. Correct: "Correct: <value>." Incorrect: the feedback text in the table. After the second wrong attempt the answer is shown and the challenge counts as missed.

**Starting State:** Challenge 1 with both arrows drawn from the origin, not yet added, and the question "How long will the sum be, squared?"

**Chapter Anchors:** Magnitudes 0.3 and 0.4 give 0.49, 0.25 and 0.01 at relative phases 0, π/2 and π.
</details>

!!! mascot-thinking "Phase Is Physical, but Only Differences"
    ![Fermi thinking](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    Think of each amplitude as a clock hand: no experiment can tell what time a lone hand shows, but every interference pattern reads the angle between two of them. Much of quantum sensing is the art of letting a small force or field advance one hand relative to the other.

## From Chance to Distributions

Suppose the screen has two pixels, left and right, and either slit can lead to either pixel. To find the probability of a left click, add the two indistinguishable path amplitudes leading there and square the magnitude. To find the probability of a click anywhere, add the left and right probabilities. A single detection can light up only one pixel.

### Probability Basics

An **experiment** here means any procedure with an uncertain result, and each possible result is an **outcome**. An **event** \( A \) is a set of outcomes. The **probability** \( P(A) \) is a number from 0 to 1 that, over many independent repetitions, the fraction of trials in which \( A \) occurs approaches. **Probability basics** come down to a few rules:

- **Normalization:** the probabilities of all the distinct outcomes add to 1.
- **Complement:** \( P(\text{not } A) = 1 - P(A) \).
- **Addition:** \( P(A \text{ or } B) = P(A) + P(B) - P(A \text{ and } B) \). The last term vanishes if the events are **mutually exclusive**, meaning they cannot both happen.
- **Conditional probability:** \( P(B \mid A) = P(A \text{ and } B)/P(A) \) is the probability of \( B \) among trials where \( A \) occurred, for \( P(A) > 0 \).
- **Independence:** \( A \) and \( B \) are independent when \( P(A \text{ and } B) = P(A)\,P(B) \).

**Worked example.** Roll two fair dice. There are 36 equally likely ordered pairs, and six of them sum to 7, so \( P(\text{sum} = 7) = 1/6 \). Given that the first die shows 3, only the second die matters and it must show 4, so \( P(\text{sum}=7 \mid \text{first}=3) = 1/6 \) as well. These two events are independent. For a sum of 8 the situation differs: \( P = 5/36 \) overall, but \( 1/6 \) given a first die of 3.

| Event | Outcomes counted | Probability |
|-------|------------------|-------------|
| Sum is 7 | 6 of 36 | 0.167 |
| Sum is 8 | 5 of 36 | 0.139 |
| First die is 3 | 6 of 36 | 0.167 |
| First die is 3 and sum is 8 | 1 of 36 | 0.028 |

Dice probabilities reflect ignorance of details: in principle, knowing the throw precisely would predict the result. Quantum probabilities, as far as any experiment has shown, are not of this kind. Identically prepared systems give different outcomes, and the theory assigns only their probabilities. The bookkeeping rules above still apply to the outcomes actually recorded. What changes is how the probabilities are calculated, from amplitudes, when alternatives are not recorded.

### Probability Distribution

A **random variable** \( X \) is a numerical quantity whose value depends on the outcome of an experiment. A **probability distribution** for a discrete random variable lists each possible value \( x_j \) with its probability \( p_j \), where

\[ p_j \ge 0, \qquad \sum_j p_j = 1. \]

A distribution is a property of the preparation procedure, not of any single trial. One run gives one value. Only the histogram of many runs, each starting from a fresh and identical preparation, approaches the \( p_j \). The collection of identically prepared systems is called an **ensemble**.

**Worked example.** Suppose measuring the energy of a certain atom-like system can give 1 eV, 4 eV or 9 eV, with these probabilities. We reuse this example below.

| Value \( E_j \) (eV) | 1 | 4 | 9 |
|---|---|---|---|
| Probability \( p_j \) | 0.5 | 0.3 | 0.2 |
| Expected count in 1000 trials | 500 | 300 | 200 |

The probabilities sum to 1. The probability of an energy below 5 eV is \( 0.5 + 0.3 = 0.8 \), since the outcomes are mutually exclusive.

Often one is given relative weights \( w_j \) instead. Dividing by their total, \( p_j = w_j/\sum_k w_k \), is called **normalizing**. You did this for the Boltzmann factors in Chapter 1, and you will do it for wavefunctions in nearly every problem from now on.

A second distribution appears whenever a two-outcome trial is repeated. If single photons meet a beam splitter \( N \) times and each is transmitted with probability \( p \), the number \( n \) transmitted follows the **binomial distribution**

\[ P(n) = \binom{N}{n} p^n (1-p)^{N-n}, \]

where the binomial coefficient counts the orders in which \( n \) successes can occur. For \( N = 2 \) and \( p = 1/2 \), the probabilities of 0, 1 and 2 transmissions are \( 1/4, 1/2, 1/4 \).

### Mean and Variance

The **mean** of a random variable, also called its **expectation value** and written \( \langle X\rangle \), is the probability-weighted average

\[ \langle X \rangle = \sum_j x_j p_j. \]

More generally \( \langle g(X) \rangle = \sum_j g(x_j)\, p_j \) for any function \( g \). The mean need not be a possible value: a fair die has mean 3.5.

The **variance** measures spread as the mean squared deviation from the mean:

\[ \mathrm{Var}(X) = \left\langle (X - \langle X\rangle)^2 \right\rangle = \langle X^2\rangle - \langle X\rangle^2. \]

The second form follows by expanding the square and using linearity, \( \langle aX + b\rangle = a\langle X\rangle + b \). Since the variance is an average of squares, \( \langle X^2\rangle \ge \langle X \rangle^2 \), with equality only if \( X \) always takes the same value. Note that \( \mathrm{Var}(aX+b) = a^2 \mathrm{Var}(X) \): shifting all values leaves the spread unchanged.

**Worked example.** For the energy distribution above:

| \( E_j \) (eV) | \( p_j \) | \( E_j p_j \) (eV) | \( E_j^2 p_j \) (eV²) |
|---|---|---|---|
| 1 | 0.5 | 0.5 | 0.5 |
| 4 | 0.3 | 1.2 | 4.8 |
| 9 | 0.2 | 1.8 | 16.2 |
| Total | 1.0 | 3.5 | 21.5 |

So \( \langle E\rangle = 3.5 \) eV and \( \mathrm{Var}(E) = 21.5 - 3.5^2 = 9.25 \text{ eV}^2 \). No single measurement ever returns 3.5 eV.

The name "expectation value" misleads for exactly this reason. It is not the value to expect on the next trial but the average that the record of many trials approaches.

### Standard Deviation

The variance has the square of the units of \( X \). Its square root, the **standard deviation**, restores them:

\[ \sigma_X = \sqrt{\langle X^2\rangle - \langle X\rangle^2}. \]

It gives the typical distance of an outcome from the mean. In quantum mechanics it is written \( \Delta x \) or \( \Delta p \) and called the **uncertainty**. The uncertainty relations of later chapters are statements about these standard deviations for a single prepared state. They are not statements about clumsy instruments.

A rigorous, distribution-free bound is **Chebyshev's inequality**: the probability of landing at least \( k\sigma \) from the mean is at most \( 1/k^2 \).

Two kinds of spread must be kept apart. The standard deviation \( \sigma \) describes single outcomes and does not shrink when you collect more data. The **standard error of the mean** describes how well the average of \( N \) independent trials is known:

\[ \sigma_{\bar{X}} = \frac{\sigma}{\sqrt{N}}. \]

It follows because variances of independent quantities add, so the sum of \( N \) trials has variance \( N\sigma^2 \), and dividing by \( N \) divides the variance by \( N^2 \).

**Worked example.** For the energy distribution, \( \sigma_E = \sqrt{9.25} = 3.04 \) eV. After \( N = 1000 \) measurements the average is known to about \( 3.04/\sqrt{1000} = 0.096 \) eV, while each individual result is still 1, 4 or 9 eV.

| Trials \( N \) | Spread of single outcomes (eV) | Standard error of the mean (eV) |
|---|---|---|
| 10 | 3.04 | 0.96 |
| 1000 | 3.04 | 0.096 |
| 100,000 | 3.04 | 0.0096 |

The \( 1/\sqrt{N} \) scaling is the shot noise of Chapter 1 in general dress. It sets the **standard quantum limit** for sensors that use independent particles, and much of quantum sensing is the search for legitimate ways to do better.

#### Diagram: Energy Outcome Moment Lab

<iframe src="../../sims/energy-outcome-moment-lab/main.html" width="100%" height="639px" scrolling="no"></iframe>

[Run the Energy Outcome Moment Lab MicroSim Fullscreen](../../sims/energy-outcome-moment-lab/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Energy Outcome Moment Lab</summary>
Type: microsim
**sim-id:** energy-outcome-moment-lab<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Template:** https://github.com/dmccreary/statistics-course/tree/main/docs/sims/expected-value-calculator<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** calculate<br/>
**Learning Objective:** The learner will calculate the mean and standard deviation of a three-outcome energy distribution to within 0.05 eV.

**Prerequisites:** probability distribution, mean, variance, standard deviation, standard error (defined in the sections above).

**Evidence of Mastery:** For four given distributions the learner types the mean and the standard deviation before sampling. Both must be within ±0.05 eV. Mastery is 3 of 4 on the first attempt.

**Misconceptions:** (1) The mean is the most probable value. (2) The mean must be a possible outcome. (3) The standard deviation shrinks as more trials are taken.

**Instructional Rationale:** Calculating first and then watching samples accumulate separates the predicted moments from the noisy estimates of them.

**Content:** Three outcomes at 1, 4 and 9 eV shown as bars of probability; a histogram of sampled outcomes; the running sample mean, sample standard deviation and standard error. Challenges:

| # | p(1 eV), p(4 eV), p(9 eV) | Mean (eV) | Standard deviation (eV) | Feedback when wrong |
|---|---|---|---|---|
| 1 | 0.5, 0.3, 0.2 | 3.50 | 3.04 | Average of squares 21.5 minus square of average 12.25 is 9.25 |
| 2 | 0.0, 1.0, 0.0 | 4.00 | 0.00 | A certain outcome has no spread |
| 3 | 0.5, 0.0, 0.5 | 5.00 | 4.00 | The mean 5 eV never occurs, and every outcome is 4 eV from it |
| 4 | 0.2, 0.6, 0.2 | 4.40 | 2.58 | Average of squares 26.0 minus 19.36 is 6.64 |

**Provenance:** Challenge 1 is the chapter's worked example; the rest are illustrative and computed from the Rules. Samples are synthetic, pseudorandom with seed 2024.

**Rules:** Mean = Σ E p. Variance = Σ E² p − mean². Standard error = sample standard deviation / √N. In free mode each probability has min 0, max 1, step 0.1; the three are rescaled to sum to 1; if all three are 0, sampling is disabled. Sample sizes offered: 1, 10, 100, 1000 trials, added cumulatively. Changing a probability clears the histogram.

**Learner Activity:**

1. The learner reads the distribution for challenge 1 and types a mean and a standard deviation, then presses Check.
2. The learner draws 10, then 100, then 1000 samples and watches the estimates settle.
3. After four challenges, free mode opens.
4. The learner should notice that the standard error falls with N while the standard deviation does not.

**Feedback:** Four challenges, fixed order, two attempts each. Correct: "Correct: mean <m> eV, standard deviation <s> eV." Incorrect: the feedback text in the table. After two misses the values are shown.

**Starting State:** Challenge 1 bars with an empty histogram and the question "What average will a long run give?"

**Chapter Anchors:** Mean 3.5 eV, variance 9.25 eV², standard deviation 3.04 eV, standard error 0.096 eV at N = 1000.
</details>

### Probability Density Function

A position can take any real value, so the probability of one exact value is zero. We describe a continuous random variable instead with a **probability density function** \( \rho(x) \ge 0 \), defined so that

\[ P(a \le x \le b) = \int_a^b \rho(x)\,dx, \qquad \int_{-\infty}^{\infty} \rho(x)\,dx = 1. \]

For a small interval, \( P \approx \rho(x)\,dx \). A density is probability *per unit length*, so it carries units of 1/length and may exceed 1. Moments are the same as before with sums replaced by integrals:

\[ \langle x\rangle = \int x\,\rho\,dx, \qquad \sigma^2 = \int (x - \langle x\rangle)^2 \rho\,dx. \]

In quantum mechanics the position density of a particle is \( \rho(x) = |\psi(x)|^2 \). This statement, the **Born rule**, is developed in a later chapter.

**Worked example.** A particle confined to \( 0 \le x \le L \) has, in its lowest energy state (derived later), the density \( \rho(x) = (2/L)\sin^2(\pi x/L) \), and zero density outside. The density peaks at \( 2/L \) in the middle. Using \( \sin^2 u = (1 - \cos 2u)/2 \),

\[ P\!\left(0 \le x \le \tfrac{L}{4}\right) = \frac14 - \frac{1}{2\pi} \approx 0.091. \]

A classical ball bouncing at constant speed would spend 25% of its time in that quarter. By symmetry the mean is \( L/2 \), and integration gives

\[ \sigma^2 = L^2\left(\frac{1}{12} - \frac{1}{2\pi^2}\right) \approx 0.0327\,L^2, \qquad \sigma \approx 0.181\,L. \]

| Interval | Quantum ground state | Classical uniform |
|----------|----------------------|-------------------|
| \( 0 \) to \( L/4 \) | 0.091 | 0.25 |
| \( L/4 \) to \( 3L/4 \) | 0.818 | 0.50 |
| \( 3L/4 \) to \( L \) | 0.091 | 0.25 |

!!! mascot-tip "Let Units Audit the Density"
    ![Fermi giving a tip](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    Because \( \rho\,dx \) is a pure number, a one-dimensional wavefunction must have units of one over the square root of length. If your normalization constant does not, you have found an error before evaluating a single integral.

### Gaussian Distribution

The most important density in physics is the **Gaussian distribution**, or normal distribution:

\[ \rho(x) = \frac{1}{\sigma\sqrt{2\pi}}\exp\!\left[-\frac{(x-\mu)^2}{2\sigma^2}\right]. \]

The parameter \( \mu \) is the mean and \( \sigma \) is the standard deviation. The prefactor normalizes the curve; [Chapter 3](../03-differential-equations-fourier-hamiltonian/index.md) shows how to evaluate the integral that produces it.

The Gaussian appears often for two reasons. The **central limit theorem** says that the sum of many independent random contributions with finite variance tends toward a Gaussian, which is why measurement noise is so often modeled this way. In quantum mechanics, Gaussian wavefunctions are the ground state of the harmonic oscillator and the wave packets that saturate the position-momentum uncertainty relation.

| Interval about the mean | Probability inside |
|-------------------------|--------------------|
| \( \pm 0.5\sigma \) | 0.383 |
| \( \pm 1\sigma \) | 0.683 |
| \( \pm 2\sigma \) | 0.954 |
| \( \pm 3\sigma \) | 0.997 |

The full width at half maximum, often what an experimenter reads from a plot, is \( 2\sqrt{2\ln 2}\,\sigma \approx 2.355\,\sigma \).

**Worked example.** Suppose \( \psi(x) = A\,e^{-x^2/(4\sigma^2)} \) with \( \sigma = 1 \) nm. Then \( |\psi|^2 = |A|^2 e^{-x^2/(2\sigma^2)} \), a Gaussian of standard deviation \( \sigma \), so \( |A|^2 = 1/(\sigma\sqrt{2\pi}) \). Note the 4 in the wavefunction and the 2 in the density. The probability of finding the particle within 0.5 nm of the origin is 0.383, and within 2 nm it is 0.954.

#### Diagram: Wavefunction Density Interval Explorer

<iframe src="../../sims/wavefunction-density-interval-explorer/main.html" width="100%" height="545px" scrolling="no"></iframe>

[Run the Wavefunction Density Interval Explorer MicroSim Fullscreen](../../sims/wavefunction-density-interval-explorer/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Wavefunction Density Interval Explorer</summary>
Type: microsim
**sim-id:** wavefunction-density-interval-explorer<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** calculate<br/>
**Learning Objective:** The learner will calculate the probability that a position lies in an interval, as an area under a probability density, to within 0.02.

**Prerequisites:** probability density function, Gaussian distribution, standard deviation (defined in the sections above).

**Evidence of Mastery:** For four challenges the learner types a probability before the area is shaded and evaluated. An answer is correct within ±0.02. Mastery is 3 of 4 on the first attempt.

**Misconceptions:** (1) The height of the density is a probability. (2) A density can never exceed 1. (3) Equal interval widths always hold equal probability.

**Instructional Rationale:** Estimating an area before it is computed makes the learner reason about density times width rather than reading a height.

**Content:** Two densities. Box: (2/L) sin²(πx/L) on 0 to L, x shown in units of L. Gaussian: mean 0, standard deviation 1 nm. A selectable interval from a to b, its shaded area, and the density at any pointed location. Challenges:

| # | Density | Interval | Probability | Feedback when wrong |
|---|---|---|---|---|
| 1 | Box | 0 to 0.25 L | 0.09 | The density is small near the wall: 1/4 − 1/(2π) |
| 2 | Box | 0.25 L to 0.75 L | 0.82 | Both outer quarters hold 0.091, so the middle half holds the rest |
| 3 | Gaussian | −1 nm to 1 nm | 0.68 | One standard deviation either side holds 0.683 |
| 4 | Gaussian | 1 nm to 3 nm | 0.16 | Half of (0.997 − 0.683) |

**Provenance:** The chapter's worked examples and table; values follow from the Rules.

**Rules:** Probability = integral of the density from a to b. Box: a and b from 0 to 1 L, step 0.05 L, defaults 0 and 0.25 L. Gaussian: a and b from −4 to 4 nm, step 0.5 nm, defaults −1 and 1 nm. If a > b the two are swapped. If a = b the probability is 0.

**Learner Activity:**

1. The learner reads a challenge, types a probability and presses Check.
2. The area is shaded and its value shown.
3. In free mode after the challenges, the learner moves a and b and points at places on the curve.
4. The learner should notice that the box density reaches 2 per unit L while every probability stays at or below 1.

**Feedback:** Four challenges, fixed order, two attempts each. Correct: "Correct: <p>." Incorrect: the feedback text in the table. After two misses the value is shown.

**Starting State:** Challenge 1 with the box density drawn, no shading, and the question "Is it more or less than 0.25?"

**Chapter Anchors:** 0.091, 0.818, 0.683, and a box density peak of 2/L.
</details>

## Linear Algebra in Complex Vector Spaces

Two preparations give the same left and right probabilities of \( 1/2 \). Could you tell them apart? Their amplitude columns might be \( (1,1)^T/\sqrt 2 \) and \( (1,-1)^T/\sqrt 2 \), where \( T \) turns a row into a column. If we recombine the beams, the sign changes which output goes dark. Keeping the amplitudes together in a vector lets us predict the result of either experiment.

!!! mascot-encourage "A New Language"
    ![Fermi encouraging you](../../img/mascot/encouraging.png){ class="mascot-admonition-img" }
    The notation that follows looks abstract, and most people need to work with it before it feels natural. You have already added arrows and taken dot products, so try every definition on two-component columns first; the two-dimensional case shows nearly everything.

### Vector Space

A **vector space** over \( \mathbb{C} \) is a set of objects, called vectors, that can be added to one another and multiplied by complex numbers, called **scalars**, with the result always remaining in the set. We write a vector as \( |v\rangle \), the **ket** notation introduced by Dirac, where \( v \) is just a label. The defining rules are the familiar ones:

- Addition is commutative and associative.
- There is a zero vector \( 0 \), and each \( |v\rangle \) has a negative \( -|v\rangle \).
- \( a(|v\rangle + |w\rangle) = a|v\rangle + a|w\rangle \) and \( (a+b)|v\rangle = a|v\rangle + b|v\rangle \).
- \( a(b|v\rangle) = (ab)|v\rangle \) and \( 1|v\rangle = |v\rangle \).

A sum \( a|v\rangle + b|w\rangle \) is a **linear combination**, which physicists call a **superposition**. A subset that is itself closed under linear combinations is a **subspace**.

| Space | Elements | Where it appears |
|-------|----------|------------------|
| \( \mathbb{C}^n \) | Columns of \( n \) complex numbers | Spin, two-level atoms, qubits |
| Polynomials of degree at most 2 | \( c_0 + c_1 x + c_2 x^2 \) | Series solutions |
| Square-integrable functions \( L^2 \) | \( \psi(x) \) with \( \int\lvert\psi\rvert^2 dx \) finite | Wavefunctions |

The last row shows that functions are vectors too: add them point by point. A space with infinitely many independent directions needs care with limits, which the formalism chapter on **Hilbert space** will supply.

**Worked example.** In \( \mathbb{C}^2 \), let \( |v\rangle = (1+i,\ 2)^T \) and \( |w\rangle = (i,\ -1)^T \), where the superscript \( T \) turns a row into a column. Then

\[ 2|v\rangle - i|w\rangle = \begin{pmatrix} 2+2i - i\cdot i \\ 4 - i(-1) \end{pmatrix} = \begin{pmatrix} 3 + 2i \\ 4 + i \end{pmatrix}. \]

The set of vectors of length 1 is *not* a vector space, since twice a unit vector is not a unit vector. Physical states are represented by unit vectors inside a vector space: superposition takes place in the space, and normalization is imposed afterward.

### Basis and Dimension

Vectors \( |v_1\rangle, \ldots, |v_n\rangle \) are **linearly independent** if the only way to get \( \sum_j c_j |v_j\rangle = 0 \) is to set every \( c_j = 0 \). In other words, none of them is a combination of the others. A set **spans** the space if every vector is a linear combination of its members. A **basis** is a set that is both independent and spanning.

Every basis of a given space has the same number of members, the **dimension**. Given a basis, each vector has exactly one list of **components** \( c_j \):

\[ |v\rangle = \sum_{j=1}^{n} c_j |v_j\rangle. \]

Once a basis is fixed, the abstract vector can be represented by the column of its components. The column depends on the basis; the vector does not.

**Worked example.** Express \( |v\rangle = (2,\ 4i)^T \) in the basis \( |b_1\rangle = (1,\ i)^T \), \( |b_2\rangle = (1,\ -i)^T \). We need \( c_1 + c_2 = 2 \) and \( i(c_1 - c_2) = 4i \). Hence \( c_1 = 3 \) and \( c_2 = -1 \).

| Basis | Components of the same vector \( \lvert v\rangle \) |
|-------|------------------------------------------------|
| Standard: \( (1,0)^T, (0,1)^T \) | \( (2,\ 4i) \) |
| \( \lvert b_1\rangle, \lvert b_2\rangle \) above | \( (3,\ -1) \) |

The space \( \mathbb{C}^n \) has dimension \( n \) over the complex numbers. The functions \( \{1, x, x^2\} \) form a basis for a three-dimensional space. The waves \( e^{2\pi i m x/L} \), for all integers \( m \), build up periodic functions; that basis is infinite and is the subject of Fourier series. Choosing a basis well is often the whole trick of a calculation.

### Inner Product

To get numbers, and eventually probabilities, out of vectors we need an **inner product**. It assigns to two vectors a complex number \( \langle u | v\rangle \) with these properties:

- **Linear in the second argument:** \( \langle u | (a v + b w)\rangle = a\langle u|v\rangle + b\langle u|w\rangle \).
- **Conjugate symmetric:** \( \langle v|u\rangle = \langle u|v\rangle^* \).
- **Positive:** \( \langle v|v\rangle \ge 0 \), with equality only for the zero vector.

It follows that the inner product is *conjugate*-linear in the first argument: \( \langle a u | v\rangle = a^*\langle u|v\rangle \). This is the physics convention, used throughout the book; many mathematics texts choose the opposite. For columns and for functions,

\[ \langle u|v\rangle = \sum_{j} u_j^* v_j, \qquad \langle f|g\rangle = \int f^*(x)\,g(x)\,dx. \]

The object \( \langle u| \), called a **bra**, is the conjugated row \( (u_1^*, u_2^*, \ldots) \), so that bra times ket makes the "bracket". The **norm** is \( \|v\| = \sqrt{\langle v|v\rangle} \), and a vector of norm 1 is **normalized**. Vectors with \( \langle u|v\rangle = 0 \) are **orthogonal**. Every inner product obeys the **Cauchy-Schwarz inequality**, \( |\langle u|v\rangle|^2 \le \langle u|u\rangle\langle v|v\rangle \), with equality only when one vector is a multiple of the other.

**Worked example.** Let \( u = (1,\ i)^T \) and \( v = (2,\ 1+i)^T \).

| Quantity | Calculation | Value |
|----------|-------------|-------|
| \( \langle u\vert v\rangle \) | \( 1\cdot 2 + (-i)(1+i) \) | \( 3 - i \) |
| \( \langle v\vert u\rangle \) | \( 2\cdot 1 + (1-i)(i) \) | \( 3 + i \) |
| \( \langle u\vert u\rangle \) | \( 1 + 1 \) | \( 2 \) |
| \( \langle v\vert v\rangle \) | \( 4 + 2 \) | \( 6 \) |

Cauchy-Schwarz checks out: \( |3-i|^2 = 10 \le 2 \times 6 = 12 \).

!!! mascot-warning "Conjugate the First Slot"
    ![Fermi warning you](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    Using the real dot product on complex columns gives \( (1, i)\cdot(1, i) = 1 + i^2 = 0 \), a nonzero vector with zero length. Conjugate the components of whatever sits in the bra before multiplying.

### Orthonormal Basis

An **orthonormal basis** \( \{|e_j\rangle\} \) consists of normalized, mutually orthogonal basis vectors:

\[ \langle e_j | e_k\rangle = \delta_{jk}, \]

where the **Kronecker delta** \( \delta_{jk} \) equals 1 if \( j = k \) and 0 otherwise. The great advantage is that components require no simultaneous equations. Take the inner product of \( |\psi\rangle = \sum_k c_k |e_k\rangle \) with \( |e_j\rangle \), and only one term survives:

\[ c_j = \langle e_j|\psi\rangle, \qquad \langle\psi|\psi\rangle = \sum_j |c_j|^2. \]

So for a normalized state the numbers \( |c_j|^2 \) are non-negative and sum to 1. They form a probability distribution, and quantum mechanics says it is the distribution of outcomes for a measurement whose distinct results correspond to the \( |e_j\rangle \). The object \( |e_j\rangle\langle e_j| \), a column times a conjugated row, is a **projector**: it picks out the part of a vector along \( |e_j\rangle \). Summed over a full basis, the projectors give the identity operator \( I \), a property called **completeness**:

\[ \sum_j |e_j\rangle\langle e_j| = I. \]

**Worked example.** Take \( |\psi\rangle = (3/5,\ 4i/5)^T \), which is normalized. Compare three orthonormal bases of \( \mathbb{C}^2 \).

| Basis vectors | Coefficients \( c_j = \langle e_j\vert\psi\rangle \) | Probabilities |
|---------------|------------------------------------------------|---------------|
| \( (1,0)^T,\ (0,1)^T \) | \( 3/5,\ 4i/5 \) | 0.36, 0.64 |
| \( (1,\pm1)^T/\sqrt2 \) | \( (3 \pm 4i)/(5\sqrt2) \) | 0.50, 0.50 |
| \( (1,\pm i)^T/\sqrt2 \) | \( 7/(5\sqrt2),\ -1/(5\sqrt2) \) | 0.98, 0.02 |

One state gives very different statistics depending on the question asked. For the third row the bra conjugates \( i \) to \( -i \), so \( c_+ = (3/5 + (-i)(4i/5))/\sqrt2 \).

#### Diagram: Complex Basis Expansion Explorer

<iframe src="../../sims/complex-basis-expansion-explorer/main.html" width="100%" height="550px" scrolling="no"></iframe>

[Run the Complex Basis Expansion Explorer MicroSim Fullscreen](../../sims/complex-basis-expansion-explorer/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Complex Basis Expansion Explorer</summary>
Type: microsim
**sim-id:** complex-basis-expansion-explorer<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Template:** https://github.com/dmccreary/linear-algebra/tree/main/docs/sims/orthonormal-basis-finder<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** calculate<br/>
**Learning Objective:** The learner will calculate the outcome probabilities of a two-component complex state in three orthonormal bases, to within 0.02.

**Prerequisites:** ket, bra, inner product, orthonormal basis, expansion coefficient (defined in the sections above).

**Evidence of Mastery:** For each of nine state-basis pairs the learner types the probability of the first basis vector before it is revealed. Correct within ±0.02. Mastery is 7 of 9 on the first attempt.

**Misconceptions:** (1) Probabilities belong to the state alone, independent of basis. (2) The bra needs no complex conjugation. (3) Equal probabilities in one basis mean equal probabilities in all.

**Instructional Rationale:** Repeating one calculation over states and bases shows which quantity changes with the basis (the coefficients) and which does not (their total).

**Content:** Basis Z is (1,0), (0,1). Basis X is (1,1)/√2, (1,−1)/√2. Basis Y is (1,i)/√2, (1,−i)/√2. For the selected state and basis the sim shows both coefficients as arrows in the complex plane, both probabilities and their sum.

| State (components) | Basis Z | Basis X | Basis Y |
|---|---|---|---|
| A: (3/5, 4i/5) | 0.36, 0.64 | 0.50, 0.50 | 0.98, 0.02 |
| B: (1, 0) | 1.00, 0.00 | 0.50, 0.50 | 0.50, 0.50 |
| C: (1, 1)/√2 | 0.50, 0.50 | 1.00, 0.00 | 0.50, 0.50 |

**Provenance:** State A is the chapter's worked example; all values follow from the Rules.

**Rules:** Coefficient c = conj(e1) ψ1 + conj(e2) ψ2; probability = |c|². Items run A, B, C, and within each state Z, X, Y.

**Learner Activity:**

1. The learner sees state A and basis Z, types the first probability and presses Check.
2. The coefficients and both probabilities appear.
3. The learner advances through the nine pairs.
4. The learner should notice that the sum is 1 in every basis.

**Feedback:** Nine items, fixed order, two attempts each. Correct: "Correct: <p>." Incorrect: "Conjugate the basis vector's components, add the two products, then take the modulus squared." After two misses the coefficient and probability are shown.

**Starting State:** State A, basis Z, coefficients hidden, with the question "What is the probability of the first outcome?"

**Chapter Anchors:** State (3/5, 4i/5) gives (0.36, 0.64), (0.50, 0.50) and (0.98, 0.02).
</details>

### Gram-Schmidt Procedure

Imagine a second vector that points partly along the first. Keeping that shared component would count the same direction twice. To isolate the new direction, first measure the overlap with the unit vector already chosen, then subtract that much of it.

The **Gram-Schmidt procedure** turns any linearly independent set \( |v_1\rangle, |v_2\rangle, \ldots \) into an orthonormal set spanning the same space. Normalize the first vector to get \( |e_1\rangle \). For each later vector, subtract its projections onto those already built, then normalize what remains:

\[ |y_k\rangle = |v_k\rangle - \sum_{j<k} |e_j\rangle\langle e_j|v_k\rangle, \qquad |e_k\rangle = \frac{|y_k\rangle}{\|y_k\|}. \]

For \( v_1 = (1,1,0)^T \) and \( v_2 = (1,0,1)^T \), this gives \( e_1 = v_1/\sqrt2 \) and \( e_2 = (1,-1,2)^T/\sqrt6 \). The order of the input vectors affects the result. We will need the procedure when several states share the same energy.

### Matrix Algebra

A **linear operator** \( \hat{A} \) maps vectors to vectors and respects superposition:

\[ \hat{A}(a|v\rangle + b|w\rangle) = a\hat{A}|v\rangle + b\hat{A}|w\rangle. \]

The hat marks an operator. In an orthonormal basis it is represented by a **matrix** with **matrix elements** \( A_{mn} = \langle e_m|\hat{A}|e_n\rangle \), the component along \( |e_m\rangle \) of the image of \( |e_n\rangle \). **Matrix algebra** is the arithmetic of these arrays:

\[ (AB)_{mn} = \sum_k A_{mk} B_{kn}. \]

The product \( AB \) means "apply \( B \), then \( A \)", and in general \( AB \ne BA \). The difference \( [A,B] = AB - BA \) is the **commutator**. The **adjoint** \( A^\dagger \) is the conjugate transpose, \( (A^\dagger)_{mn} = A_{nm}^* \). It is the matrix that moves an operator across an inner product, \( \langle u|A v\rangle = \langle A^\dagger u|v\rangle \), and it reverses order: \( (AB)^\dagger = B^\dagger A^\dagger \). The **inverse** \( A^{-1} \), when it exists, satisfies \( A^{-1}A = I \).

**Worked example.** Three \( 2 \times 2 \) matrices, the **Pauli matrices**, will describe electron spin:

\[ \sigma_x = \begin{pmatrix}0&1\\1&0\end{pmatrix}, \quad \sigma_y = \begin{pmatrix}0&-i\\i&0\end{pmatrix}, \quad \sigma_z = \begin{pmatrix}1&0\\0&-1\end{pmatrix}. \]

Multiplying rows into columns gives the following.

| Product | Result |
|---------|--------|
| \( \sigma_x\sigma_z \) | \( \begin{pmatrix}0&-1\\1&0\end{pmatrix} \) |
| \( \sigma_z\sigma_x \) | \( \begin{pmatrix}0&1\\-1&0\end{pmatrix} \) |
| \( [\sigma_x,\sigma_z] \) | \( \begin{pmatrix}0&-2\\2&0\end{pmatrix} = -2i\sigma_y \) |

The order of operations matters. In physical terms, measuring one spin component and then another is a different experiment from doing so in the reverse order, and the nonzero commutator is the algebraic record of that fact.

### Determinant and Trace

The **trace** of a square matrix is the sum of its diagonal entries, \( \mathrm{tr}A = \sum_j A_{jj} \). The **determinant** \( \det A \) is the factor by which the matrix scales oriented volume. For two dimensions,

\[ \det\begin{pmatrix}a&b\\c&d\end{pmatrix} = ad - bc. \]

Larger determinants are expanded along a row: each entry is multiplied by the determinant of the matrix left after deleting its row and column, with alternating signs. A matrix is invertible exactly when \( \det A \ne 0 \); a zero determinant means some nonzero vector is sent to zero.

Both numbers are properties of the operator, not of the basis, because of the rules below.

| Property | Trace | Determinant |
|----------|-------|-------------|
| Sum | \( \mathrm{tr}(A+B) = \mathrm{tr}A + \mathrm{tr}B \) | No simple rule |
| Product | \( \mathrm{tr}(AB) = \mathrm{tr}(BA) \) | \( \det(AB) = \det A\,\det B \) |
| Change of basis | \( \mathrm{tr}(S^{-1}AS) = \mathrm{tr}A \) | \( \det(S^{-1}AS) = \det A \) |

**Worked example.** Let

\[ M = \begin{pmatrix} 2 & 1-i \\ 1+i & 3 \end{pmatrix}. \]

Then \( \mathrm{tr}\,M = 5 \) and \( \det M = 6 - (1-i)(1+i) = 6 - 2 = 4 \). Because \( \det M \ne 0 \), the inverse exists:

\[ M^{-1} = \frac14\begin{pmatrix} 3 & -1+i \\ -1-i & 2\end{pmatrix}. \]

We will find the eigenvalues of \( M \) next, and these two numbers will check them.

### Eigenvalues and Eigenvectors

An operator usually changes the direction of a vector. A nonzero vector that it only rescales is an **eigenvector**, and the scale factor \( \lambda \) is the **eigenvalue**:

\[ A|v\rangle = \lambda |v\rangle. \]

(Here \( \lambda \) is a number, not a wavelength.) Rewriting gives \( (A - \lambda I)|v\rangle = 0 \), which has a nonzero solution only if the **characteristic equation** holds:

\[ \det(A - \lambda I) = 0. \]

For an \( n\times n \) matrix this is a polynomial of degree \( n \), with \( n \) complex roots counted with multiplicity. Their sum is the trace and their product is the determinant. The eigenvectors for one eigenvalue, together with zero, form its **eigenspace**. If that space has dimension greater than 1, the eigenvalue is **degenerate**. Any nonzero multiple of an eigenvector is again an eigenvector, so we normalize.

**Worked example.** For \( M \) above,

\[ (2-\lambda)(3-\lambda) - 2 = \lambda^2 - 5\lambda + 4 = (\lambda - 1)(\lambda - 4) = 0. \]

The eigenvalues are 1 and 4, with sum 5 and product 4 as required. For \( \lambda = 1 \), the first row reads \( a + (1-i)b = 0 \). For \( \lambda = 4 \), it reads \( -2a + (1-i)b = 0 \). Normalized solutions are

\[ |v_1\rangle = \frac{1}{\sqrt3}\begin{pmatrix}-1+i\\1\end{pmatrix}, \qquad |v_4\rangle = \frac{1}{\sqrt3}\begin{pmatrix}1\\1+i\end{pmatrix}. \]

Check the overlap: \( \langle v_1|v_4\rangle = \tfrac13[(-1-i)(1) + (1)(1+i)] = 0 \). The two are orthogonal, which the next section shows is no accident.

Eigenvalue problems are the backbone of quantum mechanics. The allowed energies of an atom are the eigenvalues of its energy operator, the **Hamiltonian** \( \hat{H} \), and the spectral lines of Chapter 1 are differences between them.

#### Diagram: Eigenvector Direction Hunt

<iframe src="../../sims/eigenvector-direction-hunt/main.html" width="100%" height="605px" scrolling="no"></iframe>

[Run the Eigenvector Direction Hunt MicroSim Fullscreen](../../sims/eigenvector-direction-hunt/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Eigenvector Direction Hunt</summary>
Type: microsim
**sim-id:** eigenvector-direction-hunt<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Template:** https://github.com/dmccreary/linear-algebra/tree/main/docs/sims/eigenvector-transformation<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** examine<br/>
**Learning Objective:** The learner will examine how a real 2×2 matrix acts on unit vectors to locate its real eigenvector directions and decide whether they are orthogonal.

**Prerequisites:** linear operator, matrix, eigenvector, eigenvalue (defined in the sections above); symmetric matrix means equal to its transpose.

**Evidence of Mastery:** For each of six matrices the learner marks every real eigenvector direction (or declares that there is none) and then answers whether two independent directions are orthogonal: yes, no, or there are not two. A marked direction is correct within ±2°. A matrix is mastered when all directions and the answer are correct. Mastery is 5 of 6.

**Misconceptions:** (1) Every matrix has two real eigenvector directions. (2) Eigenvectors are always orthogonal. (3) A negative eigenvalue does not count because the vector flips.

**Instructional Rationale:** Searching for directions where input and output line up makes the defining equation visible, and comparing matrices exposes the role of symmetry.

**Content:** A unit input vector at a chosen angle, its image under the matrix, and the angle between them.

| # | Matrix rows | Eigenvalue: direction | Orthogonal? | Reason shown |
|---|---|---|---|---|
| 1 | (3, 0), (0, 1) | 3: 0°; 1: 90° | yes | Diagonal matrices stretch the axes |
| 2 | (2, 1), (1, 2) | 3: 45°; 1: 135° | yes | Symmetric matrix |
| 3 | (2, 2), (2, −1) | 3: 26.6°; −2: 116.6° | yes | A negative eigenvalue reverses the vector along the same line |
| 4 | (1, 2), (0, 3) | 1: 0°; 3: 45° | no | Not symmetric |
| 5 | (1, 1), (0, 1) | 1: 0° only | not two | A shear has a repeated eigenvalue but one direction |
| 6 | (0, −1), (1, 0) | none (eigenvalues ±i) | not two | A rotation by 90° moves every real vector off its line |

**Provenance:** Standard textbook matrices; values follow from the Rules.

**Rules:** Input vector (cos α, sin α), α from 0° to 179°, step 1°, default 20°. A direction is a line, so α and α + 180° are the same. The vectors count as aligned when the image is parallel or antiparallel to the input. The eigenvalue shown is the dot product of input and image.

**Learner Activity:**

1. The learner rotates the input vector while watching its image.
2. When the two line up, the learner marks the direction.
3. The learner declares the search finished, answers the orthogonality question and presses Check.
4. The learner should notice that only the symmetric and diagonal cases guarantee two perpendicular directions.

**Feedback:** Six matrices, fixed order, one check each. Correct: "Correct." followed by the reason. Incorrect: the true directions are displayed with the reason. A count of matrices correct is shown.

**Starting State:** Matrix 1 with the input vector at 20° and the question "Along which directions does this matrix only stretch?"

**Chapter Anchors:** none
</details>

### Hermitian Matrix

A **Hermitian matrix** equals its own adjoint, \( A^\dagger = A \), so \( A_{mn} = A_{nm}^* \). Its diagonal entries are real and entries mirrored across the diagonal are complex conjugates. The matrix \( M \) above and the three Pauli matrices are examples. A real Hermitian matrix is just a symmetric one.

Three properties make Hermitian operators the representatives of measurable quantities, called **observables**.

1. **Eigenvalues are real.** If \( A|v\rangle = \lambda|v\rangle \) with \( \|v\| = 1 \), then \( \lambda = \langle v|Av\rangle = \langle Av|v\rangle = \lambda^* \).
2. **Eigenvectors with different eigenvalues are orthogonal.** Evaluating \( \langle u|Av\rangle \) both ways, with eigenvalues \( \mu \) for \( u \) and \( \lambda \) for \( v \), gives \( (\lambda - \mu)\langle u|v\rangle = 0 \).
3. **The eigenvectors can be chosen to form an orthonormal basis.** This is the **spectral theorem**, stated here for finite dimensions.

The expectation value of the observable in a normalized state is \( \langle\hat{A}\rangle = \langle\psi|\hat{A}|\psi\rangle \). Expanding \( |\psi\rangle \) in eigenvectors turns this into \( \sum_j \lambda_j |c_j|^2 \), exactly the mean of a probability distribution.

**Worked example.** For the state \( |\psi\rangle = (1, 0)^T \), the direct calculation gives \( \langle\psi|M|\psi\rangle = M_{11} = 2 \). Via the eigenvectors:

| Eigenvalue | \( \lvert\langle v_\lambda\vert\psi\rangle\rvert^2 \) | Contribution |
|------------|------|------|
| 1 | \( 2/3 \) | \( 2/3 \) |
| 4 | \( 1/3 \) | \( 4/3 \) |
| Total | 1 | 2 |

The two routes agree. In physical language: a measurement of \( M \) on this state returns 1 with probability \( 2/3 \) and 4 with probability \( 1/3 \), and never returns 2.

!!! mascot-thinking "An Observable Is a Question"
    ![Fermi thinking](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    A Hermitian matrix packages a whole experiment: its eigenvalues are the possible readings and its eigenvectors are the states that give each reading with certainty. The state you feed it only decides the odds.

### Unitary Matrix

A **unitary matrix** \( U \) satisfies \( U^\dagger U = I \), so its inverse is its adjoint. It preserves every inner product:

\[ \langle Uu|Uv\rangle = \langle u|U^\dagger U v\rangle = \langle u|v\rangle. \]

Lengths and orthogonality survive, so a normalized state stays normalized and total probability stays 1. Unitary matrices are the complex counterparts of rotations and reflections. Their columns form an orthonormal basis, their eigenvalues are phase factors \( e^{i\theta} \), and \( |\det U| = 1 \). Physically, the evolution of an isolated system in time is unitary, as are changes from one orthonormal basis to another and the logic gates of a quantum computer.

| Matrix type | Defining condition | Eigenvalues | Role |
|-------------|--------------------|-------------|------|
| Hermitian | \( A^\dagger = A \) | Real | Observables |
| Unitary | \( U^\dagger U = I \) | Modulus 1 | Evolution, basis change |

**Worked example.** The 50/50 beam splitter of Chapter 1 and a phase shift in the first arm are

\[ B = \frac{1}{\sqrt2}\begin{pmatrix}1 & i\\ i & 1\end{pmatrix}, \qquad P = \begin{pmatrix}e^{i\phi} & 0 \\ 0 & 1\end{pmatrix}. \]

One checks \( B^\dagger B = I \) directly: the off-diagonal entries are \( (i - i)/2 = 0 \). The Mach-Zehnder interferometer is the product \( BPB \). Acting on a photon entering in the first port,

\[ BPB\begin{pmatrix}1\\0\end{pmatrix} = \frac12\begin{pmatrix} e^{i\phi} - 1 \\ i\,(e^{i\phi}+1)\end{pmatrix}. \]

The squared moduli are \( \sin^2(\phi/2) \) and \( \cos^2(\phi/2) \), with the second component feeding detector \( D_1 \). At \( \phi = 60^\circ \) they are 0.25 and 0.75, as found in Chapter 1. An entire interferometer is three matrix multiplications.

Real beam splitters and atoms lose some light or couple to their surroundings. The description of the system alone is then no longer unitary, a point that becomes central when we discuss **decoherence**.

### Matrix Diagonalization

To **diagonalize** a matrix is to write it in a basis of its own eigenvectors, where it becomes diagonal. For a Hermitian matrix \( A \), put the orthonormal eigenvectors in the columns of \( U \). Then \( U \) is unitary and

\[ U^\dagger A U = D = \mathrm{diag}(\lambda_1, \ldots, \lambda_n), \qquad A = \sum_j \lambda_j |v_j\rangle\langle v_j|. \]

The second form is the **spectral decomposition**. It makes functions of a matrix easy: \( f(A) = \sum_j f(\lambda_j)|v_j\rangle\langle v_j| \). A non-Hermitian matrix may lack enough eigenvectors to be diagonalized; the shear \( \begin{pmatrix}1&1\\0&1\end{pmatrix} \) is the standard example. Two Hermitian matrices can be diagonalized by the same basis exactly when they commute, which is why commuting observables can have definite values together.

**Worked example.** Find a square root of \( M \). The projectors onto its eigenvectors are

\[ P_1 = \frac13\begin{pmatrix}2 & -1+i\\ -1-i & 1\end{pmatrix}, \qquad P_4 = \frac13\begin{pmatrix}1 & 1-i \\ 1+i & 2\end{pmatrix}. \]

Note that \( P_1 + P_4 = I \) and \( P_1 + 4P_4 = M \). Replacing each eigenvalue by its square root,

\[ \sqrt{M} = P_1 + 2P_4 = \frac13\begin{pmatrix}4 & 1-i \\ 1+i & 5\end{pmatrix}. \]

Squaring this matrix returns \( M \). The same three steps, diagonalize, apply the function to each eigenvalue, transform back, will propagate any quantum state forward in time.

### Matrix Exponential

Think of evolution over one second as many short steps. If each step acts on a column by \( I+A/N \), then \( N \) identical steps act by \( (I+A/N)^N \). As \( N \) grows this approaches \( e^A \). In particular, when \( A=0 \) the column stays unchanged, so the constant term in the series must be the identity matrix.

The **matrix exponential** is defined by the same series as the ordinary one:

\[ e^{A} = \sum_{n=0}^{\infty}\frac{A^n}{n!}. \]

For a diagonalizable matrix, apply the exponential to each eigenvalue. Unlike numbers, \( e^{A+B} = e^A e^B \) is guaranteed only when \( [A,B] = 0 \). If \( H \) is Hermitian, then \( U(t) = e^{-iHt/\hbar} \) is unitary, with eigenphases \( e^{-iE_j t/\hbar} \), and it solves

\[ i\hbar\,\frac{dU}{dt} = H U. \]

This is the Schrödinger equation in matrix form, for a Hamiltonian that does not change with time.

**Worked example.** Let \( H = (\hbar\omega/2)\,\sigma_x \) and write \( \theta = \omega t \). Since \( \sigma_x^2 = I \), even powers give \( I \) and odd powers give \( \sigma_x \), and the series splits as in the Euler formula:

\[ U = e^{-i\theta\sigma_x/2} = \cos\frac{\theta}{2}\,I - i\sin\frac{\theta}{2}\,\sigma_x. \]

A system starting in \( (1,0)^T \) is found in \( (0,1)^T \) with probability \( \sin^2(\theta/2) \). At \( \theta = \pi/3 \) that is 0.25, and at \( \theta = \pi \) the transfer is complete. This oscillation underlies magnetic resonance imaging, where radio-frequency pulses of chosen duration turn nuclear spins by chosen angles.

#### Diagram: Unitary Evolution from a Matrix Exponential

<iframe src="../../sims/matrix-exponential-spin-rotation/main.html" width="100%" height="581px" scrolling="no"></iframe>

[Run the Unitary Evolution from a Matrix Exponential MicroSim Fullscreen](../../sims/matrix-exponential-spin-rotation/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Unitary Evolution from a Matrix Exponential</summary>
Type: microsim
**sim-id:** matrix-exponential-spin-rotation<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** compare<br/>
**Learning Objective:** The learner will compare truncated series approximations of exp(−iθσx/2) with the exact unitary matrix, judging which preserve total probability.

**Prerequisites:** unitary matrix, matrix exponential, Pauli matrix, amplitude, probability (defined in the sections above).

**Evidence of Mastery:** The learner answers four questions, each committed before the values are revealed. A question is correct when it matches the key in Content. Mastery is 3 of 4.

**Misconceptions:** (1) The flip probability grows in proportion to θ without limit. (2) Truncating the series keeps the state normalized. (3) The exact evolution loses probability over time.

**Instructional Rationale:** Comparing truncation orders against the exact result shows that unitarity is a property of the whole series, not of its first terms.

**Content:** The starting state (1, 0). For a chosen θ the sim shows both amplitudes of the evolved state, both probabilities and their total, for the exact matrix and for the series truncated after order N.

| # | Question | Answer key | Reason shown |
|---|---|---|---|
| 1 | At θ = π/3, what is the exact probability of (0, 1)? | 0.25 (±0.02) | sin²(30°) |
| 2 | At θ = π, what is the exact probability of (0, 1)? | 1.00 (±0.02) | sin²(90°) |
| 3 | At θ = π with N = 1, is the total probability less than, equal to, or greater than 1? | greater | The state is (1, −iπ/2), total 3.47 |
| 4 | At which θ above 0 does the exact state first return to probability 1 of (1, 0): π, 2π or 4π? | 2π | The amplitude is then −1, a global phase |

**Provenance:** Computed from the Rules; question 1 matches the chapter's worked example.

**Rules:** Exact: U = cos(θ/2) I − i sin(θ/2) σx. Truncated: sum of (−iθσx/2)^n / n! for n from 0 to N. θ: min 0, max 4π, step π/12, default 0, radians. N: min 1, max 12, step 1, default 1. Total probability is the sum of the squared moduli and is not renormalized.

**Learner Activity:**

1. The learner answers the four questions in order, setting θ and N as each states.
2. After each answer the exact and truncated values appear side by side.
3. The learner raises N at fixed θ and watches the total approach 1.
4. The learner should notice that the exact total is 1 at every θ.

**Feedback:** Four questions, fixed order, one attempt each. Correct: "Correct." with the reason. Incorrect: the keyed answer with the reason.

**Starting State:** θ = 0, N = 1, state (1, 0), with question 1 posed.

**Chapter Anchors:** Flip probability sin²(θ/2); 0.25 at π/3; complete transfer at π.
</details>

## Key Takeaways

- Integrals over space carry a coordinate-dependent volume element; divergence, curl and the Laplacian describe how fields vary, and the continuity equation expresses local conservation.
- A complex amplitude has a modulus and a phase. Probabilities are \( |z|^2 = z^*z \), and only relative phases are observable.
- A distribution has a mean and a standard deviation; a continuous variable needs a density, with \( \rho = |\psi|^2 \) for position. The Gaussian is the standard example.
- The inner product \( \langle u|v\rangle = \sum u_j^* v_j \) is linear in the second argument. In an orthonormal basis, \( c_j = \langle e_j|\psi\rangle \) and \( |c_j|^2 \) are probabilities.
- Hermitian operators have real eigenvalues and orthonormal eigenvectors, and represent observables. Unitary operators preserve probability, and \( e^{-iHt/\hbar} \) is unitary.

??? question "Check yourself: is (1, i)/√2 orthogonal to (1, −i)/√2?"
    Yes. The bra of the first is \( (1, -i)/\sqrt2 \), so the inner product is \( (1 + (-i)(-i))/2 = (1 - 1)/2 = 0 \).

!!! mascot-celebration "The Toolkit Is Yours"
    ![Fermi celebrating](../../img/mascot/celebration.png){ class="mascot-admonition-img" }
    You can now expand a state in any orthonormal basis, diagonalize a Hermitian matrix and read off the odds of each result. That is the computational core of quantum mechanics, and yes, the math checks out.

[Next: Differential Equations, Fourier Analysis, and Hamiltonian Mechanics](../03-differential-equations-fourier-hamiltonian/index.md)

[See Annotated References](./references.md)
