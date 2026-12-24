# Chapter 19 clarity review

[Quantum Computing: Qubits, Algorithms, and Barriers](../docs/chapters/19-quantum-computing-qubits-barriers/index.md)

## Changes made

### The Circuit Model

Tie the circuit model to the preceding sensor chapters.

> In a Ramsey sensor, the first pulse prepares a superposition, an unknown field changes its phase, and the final pulse turns that phase into a measurable population. A circuit uses the same sequence of preparation, controlled evolution and readout. Here we choose the operations to make the final probabilities reveal something about an input.

### Multi-Qubit Register

Explain the distinction between amplitudes and independent bits.

> For two qubits, label the possible records \( 00,01,10,11 \). A preparation with equal amplitudes on \( 00 \) and \( 11 \) and zero elsewhere gives each qubit a 50% chance of being 1. Two independent fair bits have those same individual probabilities. The difference appears in the joint record, where the first preparation never produces \( 01 \) or \( 10 \).

### Where the Speedups Are

Give an example separating gate count, depth and elapsed time.

> Four gates on four separate qubits might run simultaneously. Four successive gates on one qubit require four time slots. At an illustrative 100 ns per slot, those schedules take 100 ns and 400 ns even though both contain four gates. A claim about speed therefore needs to say which resource was counted and how it grows as the input grows.

### Getting Data In and Answers Out

Define the complete task before comparing algorithms.

> Suppose a chemistry calculation needs one energy difference to a specified precision. List the work before the first gate, including preparing the molecular data, and the work after the last gate, including estimating that difference from repeated measurements. A fast middle step helps only in proportion to the time it saves across this whole calculation.

### The Error Problem

Distinguish sampling uncertainty from systematic error.

> Imagine an ideal circuit that should return 1 half the time. If a miscalibrated pulse shifts the true output probability to 0.53, taking more shots makes the observed fraction cluster more tightly around 0.53. Repetition reduces sampling uncertainty while leaving this bias in place.

### Quantum Error Correction

Show how a parity check protects amplitudes.

> A useful check asks a limited question. If two bits are supposed to agree, learning that they disagree flags a fault without telling us whether the intended pair was 00 or 11. Preserving that ambiguity matters when both possibilities are present in a superposition.

## Verification

The chapter passed mascot validation and both strict site builds. The [review index](chapters-02-20-review.md) describes the scope of the checks.
