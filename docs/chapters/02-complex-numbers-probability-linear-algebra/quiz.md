# Quiz: Complex Numbers, Probability, and Linear Algebra

Test your understanding of complex numbers, probability distributions and linear algebra in complex vector spaces with these review questions.

---

#### 1. What is the volume element \( dV \) in spherical coordinates \( (r, \theta, \phi) \)?

<div class="upper-alpha" markdown>

1. \( r \sin\theta\,\cos\theta\,dr\,d\theta\,d\phi \)
2. \( r^2 \cos\theta\,dr\,d\theta\,d\phi \)
3. \( r^2 \sin\theta\,dr\,d\theta\,d\phi \)
4. \( r\,dr\,d\theta\,d\phi \)

</div>

??? question "Show Answer"
    The correct answer is **C**. Spherical coordinates carry the factor \( r^2 \sin\theta \), which reflects the greater room available far from the origin and near the equator. Option A has only one power of \( r \), so it lacks the units of volume. Option B uses the cosine, which would turn negative for \( \theta > \pi/2 \). Option D copies the factor from plane polar and cylindrical coordinates.

    **Concept Tested:** Multivariable Calculus

    **See:** [Multivariable Calculus](index.md#multivariable-calculus)

---

#### 2. Which expression gives \( |z|^2 \) for a complex number \( z = x + iy \)?

<div class="upper-alpha" markdown>

1. \( z^* z = x^2 + y^2 \)
2. \( z z = x^2 - y^2 + 2ixy \)
3. \( z + z^* = 2x \)
4. \( z^* z = x^2 - y^2 \)

</div>

??? question "Show Answer"
    The correct answer is **A**. The squared modulus is the product of \( z \) with its conjugate, which gives the real, non-negative number \( x^2 + y^2 \). Option B is the ordinary square \( z^2 \), which is generally complex. Option C extracts twice the real part and can be negative. Option D starts correctly but mishandles \( i^2 = -1 \) when expanding \( (x - iy)(x + iy) \).

    **Concept Tested:** Complex Conjugate and Modulus

    **See:** [Complex Conjugate and Modulus](index.md#complex-conjugate-and-modulus)

---

#### 3. Which pair of conditions defines a basis of a vector space?

<div class="upper-alpha" markdown>

1. The vectors are all normalized and have equal components
2. The vectors are linearly dependent and span the space
3. The vectors are orthogonal and include the zero vector
4. The vectors are linearly independent and span the space

</div>

??? question "Show Answer"
    The correct answer is **D**. A basis is a set that is both linearly independent and spanning, so every vector has exactly one list of components. Option A is not required, since basis vectors need not be normalized. Option B allows redundant vectors, which would make components ambiguous. Option C is impossible because any set containing the zero vector is linearly dependent.

    **Concept Tested:** Basis and Dimension

    **See:** [Basis and Dimension](index.md#basis-and-dimension)

---

#### 4. Under the physics convention, how does the inner product treat its two arguments?

<div class="upper-alpha" markdown>

1. Linear in the first argument and conjugate-linear in the second
2. Linear in the second argument and conjugate-linear in the first
3. Linear in both arguments, exactly like the real dot product
4. Conjugate-linear in both arguments, so both scalars are conjugated

</div>

??? question "Show Answer"
    The correct answer is **B**. This book uses the physics convention, in which \( \langle au|v\rangle = a^* \langle u|v\rangle \) and \( \langle u|av\rangle = a\langle u|v\rangle \). Option A is the convention of many mathematics texts, which the chapter does not adopt. Option C would let a nonzero complex vector have zero length. Option D contradicts linearity in the ket, which superposition depends on.

    **Concept Tested:** Inner Product

    **See:** [Inner Product](index.md#inner-product)

---

#### 5. Why does multiplying two amplitudes \( \psi_1 \) and \( \psi_2 \) by the same phase factor leave every probability unchanged?

<div class="upper-alpha" markdown>

1. Each modulus and the relative phase between them stay the same
2. Each amplitude keeps its own real part and its imaginary part
3. The phase factor equals one for every possible choice of angle
4. The interference term drops out whenever a phase is applied

</div>

??? question "Show Answer"
    The correct answer is **A**. A global phase factor \( e^{i\alpha} \) has unit modulus and rotates both arrows together, so lengths and the angle between them are preserved. Option B is false because rotation changes real and imaginary parts. Option C is wrong since \( e^{i\alpha} \) equals one only for multiples of \( 2\pi \). Option D is wrong because the interference term survives unchanged.

    **Concept Tested:** Complex Conjugate and Modulus

    **See:** [Complex Conjugate and Modulus](index.md#complex-conjugate-and-modulus)

---

#### 6. Why can a probability density \( \rho(x) \) exceed \( 1 \) at some points?

<div class="upper-alpha" markdown>

1. It is a probability that has not yet been divided by the total weight
2. It may exceed one because normalization applies only to discrete values
3. It counts repeated trials, so large values record many observed hits
4. It is probability per unit length, and only its area is a probability

</div>

??? question "Show Answer"
    The correct answer is **D**. A density has units of inverse length, and \( \rho(x)\,dx \) is the probability for a small interval. A tall, narrow density can exceed one while its total area equals one. Option A confuses the density with unnormalized weights. Option B is false since \( \int \rho\,dx = 1 \) is required. Option C confuses a theoretical density with a histogram of counts.

    **Concept Tested:** Probability Density Function

    **See:** [Probability Density Function](index.md#probability-density-function)

---

#### 7. What happens to the standard deviation and the standard error of the mean as the number of independent trials grows?

<div class="upper-alpha" markdown>

1. The standard deviation shrinks, but the standard error stays fixed
2. Both quantities shrink in proportion to one over the trial number
3. The standard error shrinks, but the standard deviation stays fixed
4. Both quantities stay fixed, since each trial uses one preparation

</div>

??? question "Show Answer"
    The correct answer is **C**. The standard deviation describes the spread of single outcomes and is set by the preparation. The standard error \( \sigma/\sqrt{N} \) describes how well the average is known. Option A swaps the two roles. Option B is doubly wrong, since even the standard error falls only as \( 1/\sqrt{N} \). Option D ignores that averaging more data sharpens the estimate of the mean.

    **Concept Tested:** Standard Deviation

    **See:** [Standard Deviation](index.md#standard-deviation)

---

#### 8. Why is an orthonormal basis so convenient for expanding a state \( |\psi\rangle \)?

<div class="upper-alpha" markdown>

1. Each component is real, so no complex conjugation is ever needed
2. Each component is a single inner product, \( c_j = \langle e_j|\psi\rangle \)
3. Each component is equal in size, so that all outcomes are equally likely
4. Each component is independent of which basis vectors are chosen

</div>

??? question "Show Answer"
    The correct answer is **B**. Because \( \langle e_j|e_k\rangle = \delta_{jk} \), taking the inner product with \( |e_j\rangle \) leaves only one term, so no simultaneous equations are needed. Option A is false because components are generally complex. Option C describes only special states. Option D is wrong since the column of components changes with the basis, although the vector itself does not.

    **Concept Tested:** Orthonormal Basis

    **See:** [Orthonormal Basis](index.md#orthonormal-basis)

---

#### 9. A measurement returns \( 2 \) with probability \( 0.25 \) and \( 6 \) with probability \( 0.75 \). What are the mean and standard deviation?

<div class="upper-alpha" markdown>

1. Mean \( 4 \) and standard deviation \( 2 \)
2. Mean \( 5 \) and standard deviation \( 3 \)
3. Mean \( 5 \) and standard deviation \( \sqrt{3} \)
4. Mean \( 5 \) and standard deviation \( \sqrt{28} \)

</div>

??? question "Show Answer"
    The correct answer is **C**. The mean is \( 0.25(2) + 0.75(6) = 5 \), and \( \langle X^2 \rangle = 0.25(4) + 0.75(36) = 28 \). The variance is \( 28 - 25 = 3 \). Option A averages the two values without weighting them. Option B reports the variance in place of its square root. Option D takes the root of \( \langle X^2 \rangle \) without subtracting the squared mean.

    **Concept Tested:** Mean and Variance

    **See:** [Mean and Variance](index.md#mean-and-variance)

---

#### 10. Two preparations have amplitude columns \( (1, 1)^T/\sqrt{2} \) and \( (1, -1)^T/\sqrt{2} \). Both give equal probabilities at two outputs. What can distinguish them?

<div class="upper-alpha" markdown>

1. Recombining the two components, so that their relative sign matters
2. Repeating the same measurement many more times to reduce the noise
3. Multiplying one whole column by a phase factor before measuring it
4. Nothing, because states with equal probabilities are identical states

</div>

??? question "Show Answer"
    The correct answer is **A**. The two states differ in relative phase, which is invisible in this basis but decides which output goes dark after recombination. Option B only sharpens the estimate of the same equal probabilities. Option C applies a global phase, which has no observable effect. Option D fails because probabilities depend on the question asked, so another basis separates them.

    **Concept Tested:** Vector Space

    **See:** [Linear Algebra in Complex Vector Spaces](index.md#linear-algebra-in-complex-vector-spaces)

---
