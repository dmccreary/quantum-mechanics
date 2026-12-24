# Quiz: The Economics of Quantum Computing: Testing the Claims

Test your understanding of the evidence behind economic claims for quantum computing with these review questions.

---

#### 1. What is the classical computing baseline for judging a quantum computation?

<div class="upper-alpha" markdown>

1. The brute-force classical simulation of the whole quantum circuit on current hardware
2. The best classical method for the same task and accuracy, tuned on current hardware
3. The classical method that was best when the quantum experiment was first proposed
4. The fastest quantum processor that was previously built by a competing company

</div>

??? question "Show Answer"
    The correct answer is **B**. A fair baseline is the best current classical method for the same problem and accuracy, with comparable tuning effort. Option A can exaggerate the gap greatly, since much smarter classical methods often exist. Option C goes stale, as baselines move. Option D compares two quantum machines and says nothing about classical alternatives.

    **Concept Tested:** Classical Computing Baseline

    **See:** [Classical Computing Baseline](index.md#classical-computing-baseline)

---

#### 2. How does commercial quantum advantage differ from a quantum supremacy benchmark?

<div class="upper-alpha" markdown>

1. It requires a larger number of physical qubits running a random circuit
2. It requires only that the sampling task defeat every known supercomputer
3. It requires a proof that no classical method could ever solve the problem
4. It requires a needed answer, delivered better or cheaper after all costs

</div>

??? question "Show Answer"
    The correct answer is **D**. Advantage in the commercial sense needs a paying user with a needed answer that beats every classical route once full costs are counted. Option A only enlarges a benchmark. Option B describes supremacy, which need not be useful. Option C sets a strict mathematical bar that economics does not require.

    **Concept Tested:** Commercial Quantum Advantage

    **See:** [Commercial Quantum Advantage](index.md#commercial-quantum-advantage)

---

#### 3. Why does the chapter count post-quantum cryptography as shrinking the economic prize of quantum computing?

<div class="upper-alpha" markdown>

1. It runs on quantum hardware, taking machine time away from other tasks
2. It makes Shor's algorithm run much more slowly on any future fault-tolerant machine
3. Migrated systems no longer offer targets to the proven codebreaking speedup
4. It proves that factoring large numbers is impossible on a quantum computer

</div>

??? question "Show Answer"
    The correct answer is **C**. PQC is classical cryptography designed to resist quantum attack, so as systems adopt it the most clearly proven speedup loses its targets. Option A is false, since it runs on ordinary computers. Option B confuses new problems with slower algorithms. Option D is false, since Shor's method itself is entirely unaffected.

    **Concept Tested:** Post-Quantum Cryptography

    **See:** [Post-Quantum Cryptography](index.md#post-quantum-cryptography)

---

#### 4. A firm can spend 10 million now for a chance of 300 million in 5 years, at a 0% discount rate. Using illustrative numbers, what success probability breaks even?

<div class="upper-alpha" markdown>

1. About \( 3.3\% \)
2. About \( 30\% \)
3. About \( 0.3\% \)
4. About \( 17\% \)

</div>

??? question "Show Answer"
    The correct answer is **A**. With no discounting, break-even means \( p \times 300 = 10 \), so \( p \approx 0.033 \). Option B slips one decimal place upward. Option C slips one decimal place downward. Option D divides the payoff by the five years first and then by the cost, mixing time with probability.

    **Concept Tested:** Expected Value of Investment

    **See:** [Expected Value of Investment](index.md#expected-value-of-investment)

---

#### 5. A project needs four independent developments, each with an illustrative \( 80\% \) chance. What is the chance of overall success?

<div class="upper-alpha" markdown>

1. About \( 0.80 \)
2. About \( 0.95 \)
3. About \( 0.20 \)
4. About \( 0.41 \)

</div>

??? question "Show Answer"
    The correct answer is **D**. Independent requirements multiply, giving \( 0.8^4 \approx 0.41 \). Option A treats the chain as no harder than one link, the conjunction fallacy. Option B exceeds every individual chance, which a joint requirement cannot do. Option C is the chance that any one step fails, \( 1 - 0.8 \).

    **Concept Tested:** Cognitive Bias in Forecasting

    **See:** [Cognitive Bias in Forecasting](index.md#cognitive-bias-in-forecasting)

---

#### 6. A pricing algorithm needs a \( T \)-depth of \( 54 \) million, and each logical layer takes an illustrative \( 10 \) µs. How long is one run?

<div class="upper-alpha" markdown>

1. About \( 1 \) s
2. About \( 540 \) s
3. About \( 54 \) s
4. About \( 5400 \) s

</div>

??? question "Show Answer"
    The correct answer is **B**. Run time is depth times layer time, \( 5.4 \times 10^{7} \times 10^{-5} = 540 \) s. Option A is the time the application would need to be useful, which demands a layer every 19 ns. Option C and option D are off by a factor of ten in opposite directions.

    **Concept Tested:** Finance Pilot

    **See:** [Finance Pilot](index.md#finance-pilot)

---

#### 7. A company reports rapid revenue growth, much of it from an acquired chip foundry. What can be concluded about solved problems?

<div class="upper-alpha" markdown>

1. Little, since that line shows no problem solved more cheaply than classically
2. Much, since any revenue from a quantum firm measures demand for its answers
3. Much, since a net profit proves that customers found the computations valuable
4. Nothing at all can ever be learned from the financial reports of a company

</div>

??? question "Show Answer"
    The correct answer is **A**. Revenue must be split by source: foundry sales, grants and hardware are not evidence that a computation beat classical methods. Option B ignores the segment table. Option C overlooks that a profit can come from non-cash accounting gains. Option D is too strong, since commercial customers are real contrary evidence.

    **Concept Tested:** Quantum Revenue Sources

    **See:** [Quantum Revenue Sources](index.md#quantum-revenue-sources)

---

#### 8. Google estimated 10,000 years for a classical computer in October 2019, and an outside group needed about 15 hours in 2021. What is the lesson?

<div class="upper-alpha" markdown>

1. The quantum experiment had been faulty, so its samples should be discarded
2. Classical hardware improved millions of times in speed between the two dates
3. A speedup figure holds only against the classical method of its own date
4. Random circuit sampling became a commercially valuable task during 2021

</div>

??? question "Show Answer"
    The correct answer is **C**. The experiment did not change; a better tensor-network contraction cut the classical time by a factor of millions, so every comparison needs the date of its classical method written beside it. Option A has no support. Option B credits hardware for what was mainly an algorithmic advance. Option D is unrelated to the runtime.

    **Concept Tested:** Quantum Supremacy Benchmark

    **See:** [Classical Computing Baseline](index.md#classical-computing-baseline)

---

#### 9. Why does the chapter rate Quantum Echoes (22 October 2025) as not shown, rather than not met, on independent reproduction?

<div class="upper-alpha" markdown>

1. An outside group had overturned the result, so the question is closed
2. The result is checkable in principle, which already counts as reproduction
3. No outside reproduction or refutation had been read, so evidence is absent
4. The vendor's own repeat runs on Willow agreed with the first set of runs

</div>

??? question "Show Answer"
    The correct answer is **C**. Not shown means the needed evidence is missing; not met means evidence counts against the claim. Option A would justify not met and did not happen. Option B confuses the possibility of checking with a check actually done. Option D is only internal repetition, carried out by the same interested parties.

    **Concept Tested:** Quantum Claim Audit

    **See:** [Quantum Claim Audit](index.md#quantum-claim-audit)

---

#### 10. A memo says: fund no quantum program, and nothing could change this view. How should it be judged?

<div class="upper-alpha" markdown>

1. Flawed, because an assessment must name evidence that would reverse it
2. Sound, because a firm skeptical stance protects against hype in the market
3. Flawed, because every company should fund an in-house quantum program
4. Sound, because physical law forbids large fault-tolerant quantum computers

</div>

??? question "Show Answer"
    The correct answer is **A**. A memo states the decision, the evidence and what would change it; without that it is a belief. Option B treats firmness as rigor, although skeptics also show bias. Option C does not follow from the flaw. Option D is false, since the chapter says it knows of no such physical law.

    **Concept Tested:** Quantum Investment Memo

    **See:** [Quantum Investment Memo](index.md#quantum-investment-memo)

---
