---
title: "The Economics of Quantum Computing: Testing the Claims"
description: "A very skeptical, evidence-based test of quantum computing's economics: baselines, pilots, revenue, forecasts and claim audits."
generated_by: claude skill chapter-content-generator
date: "2026-12-23 21:07:40"
version: 1.11
---

# The Economics of Quantum Computing: Testing the Claims

## Summary

This chapter takes a very skeptical, pro-evidence view of the economics of quantum computing. Students will be able to audit a claim of advantage, separate engineering barriers from physical limits, and write an investment memo that states what would change its conclusion.

## Concepts Covered

<details markdown="1">
<summary>22 concepts and their impact scores</summary>

| Concept | Concept Impact Score |
|---------|-----------------------|
| Resource Estimation | 8 |
| Post-Quantum Cryptography | 1 |
| Technology Readiness Level | 8 |
| Lab-to-Market Gap | 3 |
| General Purpose Technology | 1 |
| Expected Value of Investment | 3 |
| Opportunity Cost | 2 |
| Classical Computing Baseline | 12 |
| Quantum Supremacy Benchmark | 10 |
| Commercial Quantum Advantage | 6 |
| Independent Reproduction | 3 |
| Quantum Chemistry Pilot | 1 |
| Optimization Pilot | 1 |
| Finance Pilot | 1 |
| Machine Learning Pilot | 1 |
| Quantum Revenue Sources | 3 |
| Vendor Roadmap Analysis | 1 |
| Engineering Versus Physics Limit | 2 |
| Technology Hype Cycle | 2 |
| Cognitive Bias in Forecasting | 1 |
| Quantum Claim Audit | 2 |
| Quantum Investment Memo | 1 |

</details>

## Prerequisites

This chapter builds on concepts from:

- [Chapter 2: Complex Numbers, Probability, and Linear Algebra](../02-complex-numbers-probability-linear-algebra/index.md)
- [Chapter 16: Quantum Mechanics at Work](../16-quantum-mechanics-at-work/index.md)
- [Chapter 18: Quantum Sensors: Clocks, Atoms, and Products](../18-quantum-sensors-clocks-products/index.md)
- [Chapter 19: Quantum Computing: Qubits, Algorithms, and Barriers](../19-quantum-computing-qubits-barriers/index.md)

---

!!! mascot-welcome "Follow the Value"
    ![Fermi waving welcome](../../img/mascot/welcome.png){ class="mascot-admonition-img" }
    Fellow investigators, you now know enough physics to ask what most headlines skip: compared with what, at what cost, and who pays? You will finish this book able to audit a claim of quantum advantage and write a recommendation that says what would change your mind. But does the math check out?

This chapter takes a **very skeptical** view of the economic prospects of quantum computing: it may never become economically viable. That is a judgment about costs, competitors and customers. It is not doubt about quantum mechanics, which the previous nineteen chapters have used without reservation, and it is not certainty. The evidence can change, and we say below what would change our view.

Proponents make a serious case. Shor's algorithm gives a super-polynomial speedup over the best known classical method. Simulating quantum matter is a natural task for a quantum machine. Error correction has worked below threshold in hardware, and estimated resource needs for some problems have fallen sharply. In October 2026 the US Defense Advanced Research Projects Agency (DARPA) stated that it expects someone to build a **utility-scale** quantum computer, one whose computational value exceeds its cost, by 2033, without knowing who ([DARPA, 7 October 2026](https://www.darpa.mil/news/2026/four-more-teams-enter-quantum-benchmarking-initiative-final-stage)). We test the case rather than dismiss it. The companion book [A Skeptic's Guide to Quantum Computing](https://dmccreary.github.io/quantum-computing/) goes further into investment risk, bias and hype.

Dated facts here were read in December 2026. Expect some to be out of date when you read them.

## The Bar to Clear

Chapter 19 counted gates, repetitions and physical qubits. A customer usually has a different unit in mind, such as the cost of one molecular energy estimate accurate enough to choose between two candidates. Write down the input, required precision and deadline first. Those choices determine which classical and quantum results can fairly be compared.

### Classical Computing Baseline

The **classical computing baseline** is the best classical method for the same problem, at the same accuracy, on current hardware, with comparable effort spent on tuning it. A comparison with an untuned program, an outdated algorithm or a brute-force simulation is not a baseline. The baseline also moves, and a new quantum result often prompts a better classical one.

**Worked example.** On [23 October 2019](https://research.google/blog/quantum-supremacy-using-a-programmable-superconducting-processor/), Google reported that its 53 working qubits sampled random circuit outputs in 200 s, a task it estimated would take a classical supercomputer 10,000 years. In 2021, [Pan, Chen and Zhang](https://arxiv.org/abs/2111.03011) used a better tensor-network contraction to generate a million samples from the 20-cycle circuit, at a fidelity of about 0.0037, in about 15 hours on 512 graphics processors. The ratio of the original estimate to the later run is

\[ \frac{10^4 \times 8766 \text{ hours}}{15 \text{ hours}} \approx 6\times10^{6}. \]

The quantum experiment did not change. The baseline improved by a factor of millions in about two years. When you see a speedup number, write the date of the classical method beside it.

### Quantum Supremacy Benchmark

A **quantum supremacy benchmark** is a task chosen to be hard for classical computers and feasible for a quantum one, with no requirement that the answer be useful. **Random circuit sampling** is the usual choice. It is a legitimate physics test of whether a large, controlled quantum state has been produced.

**Example.** Announcing its Willow chip on [9 December 2024](https://blog.google/technology/research/google-willow-quantum-chip/), Google estimated that a leading supercomputer would need \( 10^{25} \) years for a sampling task that Willow finished in under five minutes. The same post said the benchmark had no demonstrated commercial application and expected classical methods to improve.

### Commercial Quantum Advantage

**Illustrative calculation.** A job takes 100 minutes, including 80 minutes for preparation and verification. Suppose a new processor cuts the remaining 20 minutes to 2. The calculation itself is ten times faster, but the complete job takes 82 minutes. The customer sees a speedup of \( 100/82\approx1.22 \). To compare costs we would also need the price of those two minutes on the new processor.

**Commercial quantum advantage** means a paying user gets an answer they need, better or cheaper than by any classical route, after all costs of the quantum computation are counted. It is a much higher bar than supremacy. The evidence we would want is a named customer task, a current baseline, the full cost, and repeat purchases.

**Example.** A sampling experiment can beat every supercomputer and still be worth nothing commercially. Conversely, a modest speedup on a valuable problem still loses if the quantum hour costs more than the classical week. In the sources gathered for this book we found no documented case that meets all four conditions.

!!! mascot-thinking "Two Different Finish Lines"
    ![Fermi thinking](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    "Can it do something classical computers cannot?" is a physics question. "Is that something worth more than it costs?" is an economic one, and a yes to the first says almost nothing about the second.

### Independent Reproduction

**Independent reproduction** means people without a stake in the result obtain it, or try and fail to beat it, using their own methods. Vendor announcements and preprints are a starting point. In computing claims, the most informative test is often an outside group attacking the classical side.

**Example.** In 2023 an experiment on a 127-qubit IBM processor drew wide attention as a sign of near-term usefulness. [Tindall and coauthors](https://arxiv.org/abs/2306.14887) then reported a tensor-network simulation of the same system that was more accurate than the hardware results. A 2025 claim of beyond-classical simulation on a D-Wave annealer was challenged by [Mauron and Carleo](https://arxiv.org/abs/2503.08247), whose classical variational method reached up to 128 spins with correlation errors below 7%. D-Wave scientists [replied](https://arxiv.org/abs/2508.15759) that their processor's data contradicted earlier classical scaling predictions. That dispute was open in the papers we read. A claim under live dispute is neither established nor refuted.

## Testing the Proposed Applications

The next four concepts are the areas where value is most often promised. The McKinsey consultancy's April 2026 [Quantum Technology Monitor](https://conteudos.meo.pt/empresarial/Documentos/Outros/quantum-technology-monitor-2026.pdf), read here from a mirrored copy, projected a potential use-case opportunity of 1.3 to 2.7 trillion dollars from quantum computing by 2035. That is a forecast of what might be affected if machines work, not a measurement, and we do not treat it as evidence that they will.

### Resource Estimation

**Resource estimation** computes what a proposed computation would actually require: logical qubits, gate counts (especially the expensive **Toffoli** and \( T \) gates), code distance, physical qubits and run time. It turns "a quantum computer could solve this" into a number that can be checked.

**Example.** A [March 2026 study by Google and academic coauthors](https://arxiv.org/abs/2603.28846) estimated that breaking 256-bit elliptic curve cryptography needs under 1,200 logical qubits and 90 million Toffoli gates, or under 1,450 logical qubits and 70 million Toffoli gates: under half a million superconducting physical qubits running for minutes, assuming a physical error rate of \( 10^{-3} \) and planar connectivity. Estimates of this kind have fallen substantially, which counts in proponents' favor. They remain designs for machines that have not been built.

### Quantum Chemistry Pilot

A **quantum chemistry pilot** tries quantum algorithms on molecular or materials energies. This is the most physically natural application: the problem is quantum, the input is small and the output can be a single number.

**Example.** A standard hard target is FeMoco, the iron-molybdenum cofactor that lets bacteria fix nitrogen. [Lee and coauthors](https://arxiv.org/abs/2011.03494) estimated about four million physical qubits and under four days, with 1 µs cycles and 0.1% gate error. A larger team including two of the same authors then asked whether exponential advantage exists for ground-state chemistry at all. Their [2023 paper](https://arxiv.org/abs/2208.02199) concluded that such evidence had yet to be found. Speedups may still exist for particular molecules, but the value of each must be shown against density functional theory and the other methods of [Chapter 16](../16-quantum-mechanics-at-work/index.md).

### Optimization Pilot

An **optimization pilot** applies annealing or gate-model heuristics to scheduling, routing or portfolio problems. These problems are valuable and classical solvers for them are very good.

**Example.** Grover-type methods give at best a quadratic speedup on unstructured search. [Babbush and coauthors](https://arxiv.org/abs/2011.04149) estimated in 2021 that quadratic speedups are unlikely to pay off on early error-corrected machines, because each logical operation is so slow. A [2024 survey by 46 authors](https://arxiv.org/abs/2312.02279) lays out where advantage might still be found and calls for careful benchmarking. We read it as a research program, not a demonstrated business.

### Finance Pilot

A **finance pilot** typically proposes faster Monte Carlo pricing or risk estimation using amplitude estimation, which improves error scaling from \( 1/\sqrt{N} \) to \( 1/N \) in the number of samples.

**Example.** [Chakrabarti and coauthors](https://arxiv.org/abs/2012.03819) estimated that pricing certain derivatives would need about 8,000 logical qubits and a \( T \)-depth of 54 million, finished in about one second to be useful. That demands a \( T \) layer every 19 ns. If a logical layer instead took 10 µs (an illustrative figure), the run would take 540 s. The authors stated that the requirements were out of reach of existing systems.

### Machine Learning Pilot

A **machine learning pilot** uses quantum circuits as models or speeds up linear algebra inside learning algorithms. It faces the data loading and readout costs of [Chapter 19](../19-quantum-computing-qubits-barriers/index.md) head on, since learning usually involves large classical datasets.

**Example.** A quantum recommendation algorithm was considered one of the strongest candidates for exponential speedup until [Ewin Tang](https://arxiv.org/abs/1807.04271) found, in 2018, a classical algorithm under comparable input assumptions that is only polynomially slower. This "dequantization" shows that some apparent speedups came from the assumed data access rather than from quantum mechanics.

!!! mascot-warning "A Pilot Is Not a Product"
    ![Fermi warning you](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    A press release saying a company "used" a quantum computer on a business problem usually leaves out whether a classical solver did it better. Look for that comparison, and if it is missing, record the claim as untested.

## Readiness, Revenue and Forecasts

Imagine a pilot that produces an accurate answer once. The next test is whether the team can repeat it on unfamiliar inputs, on schedule and at a known cost. A separate test is whether a customer will pay for the next run. Record the evidence for each question separately when reading a company announcement.

### Technology Readiness Level

The **technology readiness level** (TRL) is a nine-step scale developed at NASA. In [NASA's description](https://www.nasa.gov/directorates/somd/space-communications-navigation-program/technology-readiness-levels/), level 1 is basic research, level 3 an early proof of concept, level 6 a working prototype, and level 9 a system proven in actual operation. Assign a level to a specific capability, not to a field.

**Example (our judgment).** A chip-scale atomic clock in commercial use is at TRL 9. A surface-code logical memory shown in the laboratory is around TRL 4. A fault-tolerant computer running an industrially useful algorithm is near TRL 2 to 3: the principle and algorithm exist, the integrated system does not.

### Lab-to-Market Gap

The **lab-to-market gap** is everything between a demonstration and a sustainable business: reliability, cost, manufacturing, integration, standards and demand. Many sound physical effects never cross it.

**Example.** In quantum computing a single logical qubit improvement is a laboratory milestone. A market requires thousands of logical qubits working together for hours, at a price below the value of the answer. [Chapter 18](../18-quantum-sensors-clocks-products/index.md) showed that even simpler quantum sensors cross this gap slowly.

### Vendor Roadmap Analysis

**Vendor roadmap analysis** treats a company's plan as a set of testable predictions. Record each milestone with its date, then check it later.

**Example.** IBM's [roadmap of 10 June 2025](https://www.ibm.com/quantum/blog/large-scale-ftqc) targets a system called Starling in 2029, running 100 million gates on 200 logical qubits. That is specific enough to check, which is to its credit. It is also not sized for the factoring or elliptic-curve computations above, which need more than 1,000 logical qubits. Ask what paying task 200 logical qubits would perform better than a classical machine.

### Quantum Revenue Sources

**Quantum revenue sources** must be separated before revenue is read as demand for solved problems. Money can come from research grants and government contracts, cloud access for experiments, hardware sold to laboratories, consulting, or business lines that have nothing to do with quantum computation.

**Example.** McKinsey's April 2026 monitor estimated quantum computing company revenue for 2025 at 1.1 to 1.4 billion dollars, and start-up investment in quantum technology that year at 12.6 billion dollars, over 90% of it in computing. Its 2025 "market size" of about 15 billion dollars for computing adds investment and large companies' internal funding to revenue, so most of that "market" is money going in.

IonQ, a publicly traded vendor, reported [2025 revenue](https://investors.ionq.com/news/news-details/2026/IonQ-Announces-Fourth-Quarter-and-Full-Year-2025-Financial-Results/default.aspx) of 130.0 million dollars, with more than 60% from commercial customers, a net loss attributable to the company of 510.4 million and an adjusted EBITDA loss of 186.8 million. For the [quarter ending 30 September 2026](https://investors.ionq.com/news/news-details/2026/IonQ-Announces-Record-3Q26-Revenues-and-Raises-FY2026-Guidance-to-505---515-Million-as-Backlog-Grows-to-1-2-Billion/) it reported 173.8 million in revenue, of which 83.5 million came from SkyWater, a semiconductor foundry it had acquired. It also reported an operating loss of 433.1 million and a net *profit* of 564.0 million, produced by an 896.2 million non-cash gain on warrants. Rapid revenue growth and commercial customers are real contrary evidence. Neither line item shows a customer's problem solved more cheaply than classically.

!!! mascot-tip "Read Below the Headline"
    ![Fermi giving a tip](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    For any revenue figure, find the operating line and the segment table. Ask how much arrived through acquisitions and accounting gains before asking how much came from computation.

### Technology Hype Cycle

The **technology hype cycle**, popularized by the Gartner consultancy, describes a pattern: a trigger, a peak of inflated expectations, a trough of disillusionment, a slope of recovery and a plateau of productivity. It is a descriptive sketch, not a law. It does not say how long each phase lasts or that every technology recovers.

**Example.** The jump in quantum start-up investment from 2.0 billion dollars in 2024 to 12.6 billion in 2025, reported in the McKinsey monitor, is consistent with rising expectations. It cannot by itself tell you whether a peak has been reached.

### Cognitive Bias in Forecasting

**Cognitive bias in forecasting** is systematic error in judging the future. **Optimism bias** underestimates time and cost. The **conjunction fallacy** treats a long chain of steps as nearly as likely as any one of them. **Sunk cost** reasoning continues a project because of money already spent. **Confirmation bias** notices the milestones met and forgets those missed. Skeptics are not immune: it is equally easy to dismiss each advance as irrelevant.

**Example (illustrative probabilities).** Suppose success needs five developments, each with an optimistic 70% chance, treated as independent. The joint probability is \( 0.7^5 = 0.17 \). Each step sounds likely and the whole does not. If success with one step makes the others likelier, the figure is higher, so the independence assumption must be argued, not assumed.

## Physics, Value and Money

### Engineering Versus Physics Limit

An **engineering versus physics limit** distinction asks whether an obstacle could in principle be removed by better design, or follows from a law or theorem.

| Obstacle | Kind |
|---|---|
| Unstructured search needs about \( \sqrt N \) queries | Mathematical limit within quantum theory |
| \( n \) qubits deliver at most \( n \) bits (Holevo) | Physics limit |
| Unknown states cannot be copied | Physics limit, sidestepped by encoding |
| Gate errors near \( 10^{-3} \) | Engineering, progress measured |
| Wiring and cooling for millions of qubits | Engineering, very hard, unsolved |

We know of no established physical law that forbids a large fault-tolerant quantum computer, so "it is impossible" is not a claim this book makes. The skeptical case rests on cost and on the narrowness of the speedups. "Only engineering" can still mean decades, or a cost no customer will bear.

### General Purpose Technology

A **general purpose technology** is one like steam power, electricity or the computer: used across much of the economy, improving steadily over time, and spawning further inventions. The test matters because very large economic forecasts implicitly assume it.

**Example.** The transistor passes all three. On present knowledge quantum computing fails the first: its large speedups apply to a narrow set of problems (factoring and related number theory, simulation of quantum systems), with modest ones elsewhere. It could be a valuable *specialized* instrument. New broadly useful algorithms would change this assessment.

### Post-Quantum Cryptography

**Post-quantum cryptography** (PQC) is classical cryptography designed to resist quantum attack. It runs on ordinary computers. NIST approved the standards [FIPS 203, 204 and 205](https://csrc.nist.gov/news/2024/postquantum-cryptography-fips-approved) in August 2024. Its [final transition report of October 2026](https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf) deprecates quantum-vulnerable public-key algorithms after 2030 and disallows them under NIST guidance after 2035.

**Example.** Encrypted traffic recorded today can be stored and decrypted later, so data that must stay secret for 20 years is exposed now if a capable machine arrives within that time. Migration is therefore sensible even for a skeptic. It also shrinks the prize: the most clearly proven quantum speedup loses its targets as systems move to PQC, and codebreaking is not a commercial market for most buyers.

### Expected Value of Investment

The **expected value of an investment** weighs discounted payoffs by their probabilities and subtracts the cost:

\[ EV = \sum_i p_i\,\frac{V_i}{(1+r)^{t_i}} - C. \]

Here \( C \) is paid today. Outcome \( i \) has probability \( p_i \) and pays \( V_i \) after \( t_i \) years. Dividing by \( (1+r)^{t_i} \) converts that payoff to today's money at annual discount rate \( r \). In the example below, failure pays zero and the initial cost is incurred either way. The probabilities are judgments, so report how the result changes when they change.

**Worked example (all numbers illustrative).** A firm can spend 10 million on a quantum computing program with a 2% chance of 200 million in year 10. At a discount rate of 10%, the payoff is worth \( 200/1.1^{10} = 77.1 \) million today, so \( EV = 0.02\times77.1 - 10 = -8.5 \) million. Break-even requires \( p = 10/77.1 = 13\% \). A sensing project costing the same, with a 50% chance of 30 million in year 4, is worth \( 0.5\times 30/1.1^4 - 10 = +0.2 \) million. Change the quantum probability to 20% and the ranking reverses. The argument is really about \( p \), so state your evidence for it.

#### Diagram: Expected Value Break-Even Explorer

<iframe src="../../sims/quantum-program-breakeven-explorer/main.html" width="100%" height="614px" scrolling="no"></iframe>

[Run the Expected Value Break-Even Explorer MicroSim Fullscreen](../../sims/quantum-program-breakeven-explorer/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Expected Value Break-Even Explorer</summary>
Type: microsim
**sim-id:** quantum-program-breakeven-explorer<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Evaluate<br/>
**Bloom Verb:** judge<br/>
**Learning Objective:** The learner will judge which of two projects to fund by comparing expected values and the probability at which the ranking reverses.

**Template:** https://github.com/dmccreary/statistics-course/tree/main/docs/sims/expected-value-calculator<br/>

**Prerequisites:** expected value, discount rate, present value, opportunity cost (defined in the sections "Expected Value of Investment" and "Opportunity Cost").

**Evidence of Mastery:** The learner answers three questions with a number or choice before the values are revealed. Mastery is 3 of 3.

**Misconceptions:** (1) A large enough payoff justifies any probability. (2) A positive expected value is enough, whatever the alternative. (3) Delay does not change value.

**Instructional Rationale:** A judgment with a stated criterion, checked against break-even, is an Evaluate-level act.

**Content:** Two project cards (quantum computing and sensing), expected value of each, a line of expected value against quantum success probability, and the break-even points. All values labeled "illustrative".

| # | Question | Answer | Feedback |
|---|---|---|---|
| 1 | With defaults, which project has the higher expected value? | Sensing | +0.2 against −8.5 million |
| 2 | What quantum probability gives zero expected value? (nearest percent) | 13 | 10 divided by 77.1 |
| 3 | At 20% quantum probability, which ranks higher? | Quantum | 0.2 × 77.1 − 10 = +5.4 million |

**Provenance:** The chapter's worked example; all inputs are illustrative.

**Rules:** EV = p V / (1 + r)^t − C. Cost: fixed 10 million each. Quantum: p min 0, max 0.50, step 0.01, default 0.02; V min 50, max 1000, step 50, default 200 million; t min 3, max 25, step 1, default 10 years. Sensing: p 0.50, V 30 million, t 4 years, fixed. r: min 0, max 0.30, step 0.01, default 0.10. Ties are reported as "equal".

**Learner Activity:**

1. The learner answers the three questions in order.
2. After each, the chart marks the computed value.
3. The learner varies payoff, delay and discount rate and sees the break-even move.

**Feedback:** Three questions, one attempt each; an answer to question 2 is correct at 13. Correct: "Correct" plus feedback text. Incorrect: "Not quite" plus feedback text. A score of n of 3 is shown.

**Starting State:** Both cards with defaults, expected values hidden, asking question 1.

**Chapter Anchors:** Present value 77.1 million; EV −8.5 and +0.2 million; break-even 13%.
</details>

### Opportunity Cost

**Opportunity cost** is the value of the best alternative you give up. Money, physicists and engineering time spent on one program are unavailable for another, so a positive expected value is not enough; it must beat the alternatives.

**Example.** A laboratory's budget can buy quantum computing research, an atomic sensor program, or more classical computing and algorithm work. The last two have shorter paths to measurable results. Curiosity-driven research is a different purpose and can be worth funding, but it should be described as research, not as a near-term return.

### Quantum Claim Audit

Use *not shown* when the evidence you would need is missing. For instance, a paper that omits loading time leaves the total speedup unresolved. Use *not met* when a comparable timing study includes loading and finds that the proposed method takes longer. The first finding calls for a measurement. The second calls for a change in the method or a narrower claim.

A **quantum claim audit** applies five questions to a specific claim. Answer each with *met*, *not met* or *not shown*.

1. Is the problem one that a business pays to have solved?
2. Is the comparison with the best classical method on current hardware?
3. Does the speedup survive error correction, data loading and readout costs?
4. Is the result independently reproduced, or only announced by its authors or vendor?
5. Is the related revenue from solving problems, rather than contracts, hardware or other businesses?

**Example.** On [22 October 2025](https://blog.google/technology/research/quantum-echoes-willow-verifiable-quantum-advantage/), Google announced that its "Quantum Echoes" algorithm ran about 13,000 times faster on Willow than the best classical algorithm on a leading supercomputer, with a result checkable on another quantum computer of similar quality. It also reported experiments on two molecules that matched conventional NMR and added information. Verifiability is a genuine advance over sampling benchmarks. Our audit: question 1 *not shown* (no paying task stated), question 2 *not shown* (the developer's own comparison), question 3 *met* for the run as performed, since it needed no large data loading, question 4 *not shown* (we have not read an outside reproduction or refutation), question 5 *not shown*.

#### Diagram: Quantum Claim Audit Bench

<iframe src="../../sims/quantum-claim-audit-bench/main.html" width="100%" height="591px" scrolling="no"></iframe>

[Run the Quantum Claim Audit Bench MicroSim Fullscreen](../../sims/quantum-claim-audit-bench/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Quantum Claim Audit Bench</summary>
Type: microsim
**sim-id:** quantum-claim-audit-bench<br/>
**Library:** p5.js<br/>
**Status:** Built<br/>
**Bloom Level:** Evaluate<br/>
**Bloom Verb:** assess<br/>
**Learning Objective:** The learner will assess three dated quantum computing claims against five evidence questions, rating each as met, not met or not shown.

**Prerequisites:** classical baseline, resource estimate, independent reproduction, revenue sources, the five audit questions (all defined above).

**Evidence of Mastery:** The learner rates 15 claim-question pairs before the reference ratings are shown. Mastery is at least 12 of 15.

**Misconceptions:** (1) "Not shown" means false. (2) A large speedup number settles the matter. (3) A resource estimate is a demonstration.

**Instructional Rationale:** Rating real claims against fixed criteria and justifying the difference between "not met" and "not shown" is the judgment the chapter teaches.

**Content:**

Claim A: "Google, October 2019: a 53-qubit processor did in 200 seconds what would take a supercomputer 10,000 years." Additional fact shown: in 2021 an outside group produced the samples in about 15 hours on 512 GPUs.

Claim B: "Google, October 2025: Quantum Echoes runs about 13,000 times faster than the best classical algorithm." Additional fact shown: the comparison is Google's; no paying task is named.

Claim C: "2021 estimate: FeMoco energies with about four million physical qubits in under four days." Additional fact shown: no such machine exists; this is a calculation.

| Claim | Question | Rating | Reason shown |
|---|---|---|---|
| A | 1 paid problem | not met | Random sampling is a benchmark |
| A | 2 current baseline | not met | Later classical methods cut the estimate by millions |
| A | 3 costs survive | met | The sampling ran on real hardware with no data loading |
| A | 4 reproduced | not met | Outside work overturned the runtime comparison |
| A | 5 revenue from problems | not shown | No revenue from the task is reported |
| B | 1 paid problem | not shown | A scientific quantity; no customer named |
| B | 2 current baseline | not shown | Developer's comparison, not yet tested outside in what we read |
| B | 3 costs survive | met | The run needed no large data loading |
| B | 4 reproduced | not shown | No outside reproduction read |
| B | 5 revenue from problems | not shown | None reported |
| C | 1 paid problem | not shown | Scientifically important; value of the answer not established |
| C | 2 current baseline | not shown | The estimate does not settle what classical methods achieve |
| C | 3 costs survive | not shown | Error correction is counted, but no speedup over the best classical method is established |
| C | 4 reproduced | not shown | No run exists to reproduce |
| C | 5 revenue from problems | not shown | No machine, so no revenue |

**Provenance:** Sections "Classical Computing Baseline", "Quantum Chemistry Pilot" and "Quantum Claim Audit" and the sources they cite; ratings are the authors' judgment as of December 2026 and labeled so.

**Rules:** Rating choices are met, not met, not shown. One point per match. "Not met" requires evidence against; "not shown" means the evidence is absent.

**Learner Activity:**

1. The learner reads claim A and rates all five questions.
2. The sim reveals reference ratings and reasons beside the learner's.
3. The learner repeats for claims B and C, then states what new evidence would change one rating.

**Feedback:** One attempt per claim. Each rating is marked matching or different, with the reason. The final score of n of 15 is shown. The free-text statement in step 3 is stored but not graded.

**Starting State:** Claim A with five unrated questions, asking "What has actually been shown?"

**Chapter Anchors:** 200 seconds, 10,000 years, 15 hours, 512 GPUs, 13,000 times, four million qubits, four days.
</details>

### Quantum Investment Memo

Turn the most important missing piece of evidence into a test with a decision attached. For a chemistry pilot, agree on a set of unseen molecules, an error tolerance and a maximum cost per accepted result before running either method. State which result would justify expanding the pilot and which would end it.

A **quantum investment memo** is a short recommendation that a skeptic and an enthusiast could both check. It states the decision, the evidence, and the conditions for reversing it.

**Worked example (a hypothetical chemical company, December 2026).**

*Recommendation:* Do not fund an in-house quantum computing program. Fund one scientist part-time to track resource estimates for our two hardest molecular problems, and begin the PQC migration.

*Reasons:* No commercial advantage is documented in the evidence reviewed. Chemistry estimates call for millions of physical qubits that do not exist. Current classical methods have not been exhausted on our problems.

*Strongest case against:* Error correction has worked below threshold, resource estimates keep falling, DARPA expects a utility-scale machine by 2033, and a late start could cost us expertise.

*What would change our recommendation:*

- An independently reproduced computation on a problem we would pay to solve, beating our best classical method on cost
- A machine sustaining hundreds of logical qubits with errors low enough for our estimated gate counts
- New algorithms with large speedups for a broad class of industrial problems
- Vendor revenue dominated by customers who return because the answers save them money

Write the last section first. If you cannot name evidence that would change your view, you hold a belief rather than an assessment, whether you are for or against.

## Key Takeaways

- Compare with the best current classical method, and date the comparison.
- Supremacy benchmarks test physics; commercial advantage requires a paying task and full costs.
- Resource estimates have improved, and they describe machines not yet built.
- Separate revenue from investment, and problem-solving revenue from grants, hardware and unrelated businesses.
- No physical law we know forbids large quantum computers; the doubt concerns cost and breadth of use.
- Skepticism is a position held on evidence, with stated conditions for changing it.

Across twenty chapters, quantum mechanics earned its place through transistors, lasers, imaging and clocks. It did so by producing numbers that experiments confirmed and customers could use. Every newer technology, including quantum computing, should be asked to do the same.

!!! mascot-celebration "Audit Complete"
    ![Fermi celebrating](../../img/mascot/celebration.png){ class="mascot-admonition-img" }
    You can now solve the Schrödinger equation and also ask what a quantum claim is worth, with a baseline, a cost and a test that could prove you wrong. Keep asking whether the math checks out, especially when you want the answer to be yes.

[See Annotated References](./references.md)
