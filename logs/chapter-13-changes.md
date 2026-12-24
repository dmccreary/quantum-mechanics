# Chapter 13 clarity review

[Entanglement, Bell Inequalities, and Decoherence](../docs/chapters/13-entanglement-bell-decoherence/index.md)

## Changes made

### Composite States

Connect product spaces to the question of independent preparation.

> Chapter 12 gave us a basis of product states. Now imagine sending one particle to Alice and the other to Bob, so the two locations are clearly distinguishable. Can we specify the state of the pair by giving Alice one state vector and Bob another? Even for distinguishable systems, the answer depends on the joint amplitudes.

### Density Matrices

Provide an experimental reason to introduce a mixture.

> Compare two sources. One emits \( |\Phi^+\rangle \) every time. The other flips a fair coin and emits either \( |00\rangle \) or \( |11\rangle \). Both sources give equal numbers of 00 and 11 in a long run. In the \( x \) basis the Bell pair still gives matching results, while each coin-selected product state gives a match only half the time. We need a way to keep track of which amplitudes can interfere.

### Reduced Density Matrix

Explain what is summed over in a partial trace.

> Suppose Alice records 0 and Bob keeps his log private. For Alice's probability we add \( P(00)+P(01) \), since either entry in Bob's log is consistent with hers. The partial trace performs this sum over Bob's alternatives while retaining the information Alice needs to predict measurements in other bases too.

### CHSH Inequality

Connect raw coincidences to the four correlations.

> To calculate one entry in \( S \), assign each outcome the value \( +1 \) or \( -1 \). The product is positive for a match and negative for a disagreement. If 15 of 100 pairs match and 85 disagree, the estimated correlation is \( (15-85)/100=-0.70 \). Repeat with a fresh set of pairs for each of the other three settings, then combine the four estimates with the signs shown above.

### Decoherence

Relate environmental records to the earlier partial trace.

> In the partial trace calculation we deliberately ignored Bob's part of the pair. Now let the second system be a photon scattered from an atom. If it escapes without being collected, our predictions for the atom again require a partial trace. The important question is how well the outgoing photon distinguishes the alternatives for the atom.

### Give a numerical check of the uncertainty in a Bell test

> Compare \( |S|-2 \) with the standard error. For example, \( |S|=2.10 \) exceeds the bound by five standard errors if the error is 0.02, but by only one if it is 0.10.

## Verification

The chapter passed mascot validation and both strict site builds. The [review index](chapters-02-20-review.md) describes the scope of the checks.
