# Chapter 20 clarity review

[The Economics of Quantum Computing: Testing the Claims](../docs/chapters/20-economics-of-quantum-computing/index.md)

## Changes made

### The Bar to Clear

Turn the preceding resource estimates into a fair comparison.

> Chapter 19 counted gates, repetitions and physical qubits. A customer usually has a different unit in mind, such as the cost of one molecular energy estimate accurate enough to choose between two candidates. Write down the input, required precision and deadline first. Those choices determine which classical and quantum results can fairly be compared.

### Commercial Quantum Advantage

Show how a speedup can shrink once fixed work is included.

> **Illustrative calculation.** A job takes 100 minutes, including 80 minutes for preparation and verification. Suppose a new processor cuts the remaining 20 minutes to 2. The calculation itself is ten times faster, but the complete job takes 82 minutes. The customer sees a speedup of \( 100/82\approx1.22 \). To compare costs we would also need the price of those two minutes on the new processor.

### Readiness, Revenue and Forecasts

Separate a measured result from demand for a service.

> Imagine a pilot that produces an accurate answer once. The next test is whether the team can repeat it on unfamiliar inputs, on schedule and at a known cost. A separate test is whether a customer will pay for the next run. Record the evidence for each question separately when reading a company announcement.

### Expected Value of Investment

Define the variables and the timing assumption in the investment example.

> Here \( C \) is paid today. Outcome \( i \) has probability \( p_i \) and pays \( V_i \) after \( t_i \) years. Dividing by \( (1+r)^{t_i} \) converts that payoff to today's money at annual discount rate \( r \). In the example below, failure pays zero and the initial cost is incurred either way. The probabilities are judgments, so report how the result changes when they change.

### Quantum Claim Audit

Distinguish missing evidence from a failed test.

> Use *not shown* when the evidence you would need is missing. For instance, a paper that omits loading time leaves the total speedup unresolved. Use *not met* when a comparable timing study includes loading and finds that the proposed method takes longer. The first finding calls for a measurement. The second calls for a change in the method or a narrower claim.

### Quantum Investment Memo

Connect the audit to a decision that can be revisited.

> Turn the most important missing piece of evidence into a test with a decision attached. For a chemistry pilot, agree on a set of unseen molecules, an error tolerance and a maximum cost per accepted result before running either method. State which result would justify expanding the pilot and which would end it.

## Verification

The chapter passed mascot validation and both strict site builds. The [review index](chapters-02-20-review.md) describes the scope of the checks.
