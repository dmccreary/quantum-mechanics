# Quiz: Quantum Computing: Qubits, Algorithms, and Barriers

Test your understanding of the circuit model, quantum algorithms and the physical barriers to using them with these review questions.

---

#### 1. What is the result of measuring an \( n \)-qubit register once in the standard basis?

<div class="upper-alpha" markdown>

1. A complete list of all the \( 2^{n} \) complex amplitudes stored in the register
2. The string whose amplitude is largest, returned every time
3. A string of \( n \) bits drawn with probability \( |c_x|^{2} \)
4. A string of \( 2^{n} \) bits, one bit for each basis state

</div>

??? question "Show Answer"
    The correct answer is **C**. Measurement returns one \( n \)-bit string at random, weighted by \( |c_x|^2 \), so circuits are run many times. Option A is impossible, since amplitudes cannot be read out. Option B is true only when one amplitude has unit modulus. Option D contradicts Holevo's bound of \( n \) retrievable bits.

    **Concept Tested:** Multi-Qubit Register

    **See:** [Multi-Qubit Register](index.md#multi-qubit-register)

---

#### 2. Why does applying two Hadamard gates to \( |0\rangle \) return \( |0\rangle \) with certainty?

<div class="upper-alpha" markdown>

1. The two computational paths leading to \( |1\rangle \) cancel by interference
2. The first gate measures the qubit, and the second gate then simply reports back that value
3. Two random coin tosses always restore the value that the coin started with
4. The second gate copies the initial state, which was held in a second qubit

</div>

??? question "Show Answer"
    The correct answer is **A**. The amplitudes reaching \( |1\rangle \) have opposite signs and cancel, while those reaching \( |0\rangle \) add; \( H \) is its own inverse. Option B would make the outcome random, because \( H \) is unitary and measures nothing. Option C is false for coins. Option D invents a second qubit and a forbidden copy.

    **Concept Tested:** Single-Qubit Gate

    **See:** [Single-Qubit Gate](index.md#single-qubit-gate)

---

#### 3. Why is it wrong to say that a quantum computer tries all answers at once and reads out the right one?

<div class="upper-alpha" markdown>

1. A register of \( n \) qubits cannot hold a superposition of many inputs
2. The answers are computed one at a time, in the order of their bit strings
3. Entanglement is destroyed by the first gate of any useful computation
4. One measurement returns a random string unless interference favors it

</div>

??? question "Show Answer"
    The correct answer is **D**. A superposition can involve all inputs, but measuring it gives only one, so a useful algorithm must arrange interference that concentrates probability on the answer. Option A is false, since superpositions are routine. Option B describes no quantum process at all. Option C contradicts the way two-qubit gates create entanglement.

    **Concept Tested:** Readout and Sampling Cost

    **See:** [Readout and Sampling Cost](index.md#readout-and-sampling-cost)

---

#### 4. A processor has average two-qubit error \( 10^{-3} \). Assuming independent errors, what fraction of runs of a \( 2000 \)-gate circuit are error free?

<div class="upper-alpha" markdown>

1. About \( 0.98 \)
2. About \( 0.14 \)
3. About \( 0.50 \)
4. About \( 0.002 \)

</div>

??? question "Show Answer"
    The correct answer is **B**. The success probability is about \( F^{G} = (0.999)^{2000} \approx e^{-2} \approx 0.14 \). Option A subtracts \( 2000 \times 10^{-5} \) from one, misplacing the error rate. Option C assumes that half the runs fail whatever the size. Option D quotes \( 2000 \times 10^{-6} \) as though it were a probability of success.

    **Concept Tested:** Gate Fidelity

    **See:** [Gate Fidelity](index.md#gate-fidelity)

---

#### 5. A surface code has distance \( d = 11 \). About how many physical qubits does one logical qubit use?

<div class="upper-alpha" markdown>

1. \( 121 \)
2. \( 22 \)
3. \( 241 \)
4. \( 1331 \)

</div>

??? question "Show Answer"
    The correct answer is **C**. The count is \( 2d^2 - 1 = 2 \times 121 - 1 = 241 \). Option A is \( d^2 \), which covers the data qubits and leaves out the ancillas that measure stabilizers. Option B grows only linearly with distance, as a repetition code might. Option D is \( d^3 \), which no two-dimensional layout requires.

    **Concept Tested:** Error Correction Overhead

    **See:** [Error Correction Overhead](index.md#error-correction-overhead)

---

#### 6. A trapped-ion qubit has coherence time \( 5 \) s and gate time \( 50 \) µs. About how many sequential gate times fit its budget?

<div class="upper-alpha" markdown>

1. \( 10^{5} \)
2. \( 10^{3} \)
3. \( 10^{7} \)
4. \( 250 \)

</div>

??? question "Show Answer"
    The correct answer is **A**. The error per gate time is about \( t/T = 50\,\mu s / 5\,s = 10^{-5} \), so roughly \( 10^{5} \) operations fit. Option B and option C are off by factors of a hundred from unit slips. Option D multiplies the two numbers. A large budget still says nothing about how long each slow gate makes the run.

    **Concept Tested:** Qubit Decoherence Budget

    **See:** [Qubit Decoherence Budget](index.md#qubit-decoherence-budget)

---

#### 7. An algorithm needs one pass over \( N \) classical numbers, loaded one at a time, then a quadratically faster search. What limits its advantage?

<div class="upper-alpha" markdown>

1. The search, which still needs about \( N \) queries after any loading
2. The qubit count, which must grow as \( N \) to hold the loaded numbers
3. The measurement, which needs \( 2^{N} \) runs to confirm one marked item
4. The loading, whose cost of order \( N \) removes any gain beyond linear

</div>

??? question "Show Answer"
    The correct answer is **D**. Loading \( N \) numbers costs of order \( N \) operations, as much as a classical scan, so a \( \sqrt N \) search stage cannot bring the total below linear. Option A forgets the quadratic speedup of the search. Option B is wrong, since about \( \log_2 N \) qubits can hold the state. Option C has no basis.

    **Concept Tested:** Data Loading Bottleneck

    **See:** [Data Loading Bottleneck](index.md#data-loading-bottleneck)

---

#### 8. Classically checking \( 10^{15} \) items per second, against one quantum search step per \( 10 \) µs, when does quadratic search start to win?

<div class="upper-alpha" markdown>

1. At any size, because the square root always beats the linear count
2. Only above about \( 10^{20} \) items, where both take more than a day
3. Above about \( 10^{10} \) items, where the query counts first differ
4. Never, because a quadratic speedup cannot offset a slower clock at all

</div>

??? question "Show Answer"
    The correct answer is **B**. Setting \( N/10^{15} = \sqrt N \times 10^{-5} \) gives \( \sqrt N = 10^{10} \), so \( N = 10^{20} \) and each takes \( 10^5 \) s. Option A ignores the constant factors that asymptotic notation hides. Option C confuses \( \sqrt N \) with \( N \). Option D is too strong, since large enough problems do cross over.

    **Concept Tested:** Computational Complexity

    **See:** [Computational Complexity](index.md#computational-complexity)

---

#### 9. Why does factoring remain a candidate for quantum advantage despite large error correction overhead?

<div class="upper-alpha" markdown>

1. The problem has been proven to lie outside every classical complexity class
2. Shor's method needs no error correction because its output is one period
3. Factoring needs no loading of data, so its quantum gates run at classical clock rates
4. The gap between classical and quantum operation counts is about \( 10^{25} \)

</div>

??? question "Show Answer"
    The correct answer is **D**. For a 2048-bit number the number field sieve needs roughly \( 10^{35} \) steps and Shor's method about \( 10^{10} \) logical operations, a margin large enough to absorb slow, redundant hardware. Option A claims a proof nobody has. Option B is false, since billions of gates require protection. Option C invents fast gates.

    **Concept Tested:** Shor Factoring Algorithm

    **See:** [Computational Complexity](index.md#computational-complexity)

---

#### 10. A vendor cites a Google result of August 2024 as proof that useful fault-tolerant computers now exist. How should this be judged?

<div class="upper-alpha" markdown>

1. Reject it entirely, since error correction has never been shown in any hardware
2. Overstated, since it showed a memory below threshold, not a large computation
3. Accept it, since a logical error that shrinks with distance ensures any algorithm
4. Accept it, since 101 physical qubits are enough to factor a 2048-bit key

</div>

??? question "Show Answer"
    The correct answer is **B**. The experiment reported a distance-7 logical memory whose error fell with distance, important evidence, yet far from running large algorithms. Option A denies a documented result. Option C skips the gates, magic states and many logical qubits still needed. Option D ignores a May 2025 estimate of under a million noisy physical qubits.

    **Concept Tested:** Fault-Tolerance Threshold

    **See:** [Fault-Tolerance Threshold](index.md#fault-tolerance-threshold)

---
