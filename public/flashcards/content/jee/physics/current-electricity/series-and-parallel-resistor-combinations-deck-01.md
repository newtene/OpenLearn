---
deckId: "jee-physics-current-electricity-series-and-parallel-resistor-combinations-deck-01"
lessonId: "jee-physics-current-electricity-series-and-parallel-resistor-combinations"
title: "Series and Parallel Combination of Resistors Deck 1"
subject: "Physics"
chapter: "Current Electricity"
description: "Core concepts, definitions, derivations, series and parallel formulas, voltage and current division, and introductory resistor networks."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [equivalent-resistance, definition, basics]
- **Source:** lesson-intro

**Front:** What is the physical definition of the equivalent resistance $R_{\text{eq}}$ of a complex network connected between two terminals $A$ and $B$?

**Hint:** Think about the ratio of total macro quantities entering and leaving the sealed black box.

**Solution:**
**Answer:** The equivalent resistance $R_{\text{eq}}$ is defined as the ratio of the total potential difference $V$ applied across terminals $A$ and $B$ to the total current $i$ entering the network from the source: \(R_{\text{eq}} = \frac{V}{i}\).

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [series-combination, definition]
- **Source:** series-section

**Front:** What is the primary defining characteristic of resistors connected in series in an electric circuit?

**Hint:** Consider whether branching paths exist between the consecutive components.

**Solution:**
**Answer:** Resistors are in series when they are connected end to end along a single continuous path with no junctions between them, ensuring that the exact same current $I$ passes through every resistor in the group.

---

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [series-combination, formula, equivalent-resistance]
- **Source:** series-section

**Front:** Write the general formula for the equivalent resistance $R_{\text{eq}}$ of $n$ resistors \(R_1, R_2, \dots, R_n\) connected in series.

**Hint:** Sum the individual potential drops across each resistor.

**Solution:**
**Answer:** The equivalent resistance of resistors in series is the direct algebraic sum of individual resistances: \(R_{\text{eq}} = R_1 + R_2 + R_3 + \dots + R_n\).

---

## Card 4
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [series-combination, derivation, ohms-law]
- **Source:** series-section

**Front:** Briefly outline the derivation of the series equivalent resistance formula using Ohm's law and potential drop additivity.

**Hint:** Express total voltage $V$ as the sum of individual voltage drops \(V_k = I R_k\).

**Solution:**
**Answer:** 
1. The total voltage across the series combination is the sum of individual drops: \(V = V_1 + V_2 + \dots + V_n\).
2. By Ohm's law, each drop is \(V_k = I R_k\) and \(V = I R_{\text{eq}}\).
3. Substituting gives \(I R_{\text{eq}} = I(R_1 + R_2 + \dots + R_n)\).
4. Dividing by common current $I$ yields \(R_{\text{eq}} = \sum R_k\).

---

## Card 5
- **Type:** application
- **Difficulty:** easy
- **Tags:** [series-combination, numerical, calculation]
- **Source:** worked-example-2

**Front:** Three resistors of \(1\ \Omega\), \(2\ \Omega\), and \(3\ \Omega\) are connected in series across a \(30\text{ V}\) battery. What is the total current in the circuit?

**Hint:** Find \(R_{\text{eq}}\) first, then apply Ohm's law with \(V = 30\text{ V}\).

**Solution:**
**Answer:** 
1. Equivalent resistance \(R_{\text{eq}} = 1 + 2 + 3 = 6\ \Omega\).
2. Total current \(i = \frac{V}{R_{\text{eq}}} = \frac{30\text{ V}}{6\ \Omega} = 5\text{ A}\).

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [voltage-division, series-combination, formula]
- **Source:** series-section

**Front:** State the voltage division formula for finding the potential difference \(V_k\) across the \(k\)-th resistor \(R_k\) in a series combination with total voltage $V$.

**Hint:** Use \(V_k = I R_k\) and substitute \(I = \frac{V}{\sum R_j}\).

**Solution:**
**Answer:** The voltage drop across resistor \(R_k\) is given by:
\[
V_k = \left(\frac{R_k}{R_1 + R_2 + \dots + R_n}\right) V
\]

---

## Card 7
- **Type:** application
- **Difficulty:** medium
- **Tags:** [voltage-division, series-combination, calculation]
- **Source:** quick-check-1

**Front:** Three resistors of \(2\ \Omega\), \(4\ \Omega\), and \(6\ \Omega\) are connected in series across a \(24\text{ V}\) battery. What is the potential difference across the \(4\ \Omega\) resistor?

**Hint:** Use the voltage division fraction for the \(4\ \Omega\) resistor over the total resistance.

**Solution:**
**Answer:** 
1. Total resistance \(R_{\text{eq}} = 2 + 4 + 6 = 12\ \Omega\).
2. Voltage across \(4\ \Omega\) resistor: \(V_2 = \left(\frac{4}{12}\right) \times 24\text{ V} = 8\text{ V}\).

---

## Card 8
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [parallel-combination, definition]
- **Source:** parallel-section

**Front:** What is the primary defining characteristic of resistors connected in parallel across two nodes $A$ and $B$?

**Hint:** Consider what electrical quantity is identical across all parallel branches.

**Solution:**
**Answer:** Resistors are connected in parallel when they share the exact same two terminal nodes, ensuring that the identical potential difference $V$ is applied across every resistor in the group.

---

## Card 9
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [parallel-combination, formula, equivalent-resistance]
- **Source:** parallel-section

**Front:** Write the general formula for the equivalent resistance \(R_{\text{eq}}\) of $n$ resistors \(R_1, R_2, \dots, R_n\) connected in parallel.

**Hint:** Start from conservation of charge at the junction: \(I = I_1 + I_2 + \dots + I_n\).

**Solution:**
**Answer:** The reciprocal of the equivalent resistance is the sum of the reciprocals of the individual resistances:
\[
\frac{1}{R_{\text{eq}}} = \frac{1}{R_1} + \frac{1}{R_2} + \dots + \frac{1}{R_n}
\]

---

## Card 10
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [parallel-combination, derivation, current-conservation]
- **Source:** parallel-section

**Front:** Outline the derivation of the parallel equivalent resistance formula using junction current conservation and Ohm's law.

**Hint:** Use \(I = \sum I_k\) where \(I_k = \frac{V}{R_k}\) and \(I = \frac{V}{R_{\text{eq}}}\).

**Solution:**
**Answer:** 
1. Total current entering the junction is \(I = I_1 + I_2 + \dots + I_n\).
2. By Ohm's law, each branch current is \(I_k = \frac{V}{R_k}\) and total current is \(I = \frac{V}{R_{\text{eq}}}\).
3. Substituting yields \(\frac{V}{R_{\text{eq}}} = V\left(\frac{1}{R_1} + \frac{1}{R_2} + \dots + \frac{1}{R_n}\right)\).
4. Canceling $V$ gives the parallel formula.

---

## Card 11
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [parallel-combination, formula, shortcut]
- **Source:** parallel-section

**Front:** Write the simplified formula for the equivalent resistance \(R_{\text{eq}}\) of exactly two resistors \(R_1\) and \(R_2\) connected in parallel.

**Hint:** Product over sum.

**Solution:**
**Answer:** For two resistors in parallel, the equivalent resistance is:
\[
R_{\text{eq}} = \frac{R_1 R_2}{R_1 + R_2}
\]

---

## Card 12
- **Type:** application
- **Difficulty:** easy
- **Tags:** [parallel-combination, calculation, numerical]
- **Source:** quick-check-2

**Front:** Two resistors of \(6\ \Omega\) and \(12\ \Omega\) are connected in parallel. Calculate their exact equivalent resistance \(R_{\text{eq}}\).

**Hint:** Use the product-over-sum formula for two resistors.

**Solution:**
**Answer:** 
1. Apply \(R_{\text{eq}} = \frac{R_1 R_2}{R_1 + R_2}\).
2. \(R_{\text{eq}} = \frac{6 \times 12}{6 + 12} = \frac{72}{18} = 4\ \Omega\).

---

## Card 13
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [current-division, parallel-combination, formula]
- **Source:** parallel-section

**Front:** State the current division formula for two parallel resistors \(R_1\) and \(R_2\) carrying total incoming current $I$ to find the branch current \(I_1\).

**Hint:** Current splits inversely with resistance; notice which resistor appears in the numerator.

**Solution:**
**Answer:** The current \(I_1\) through branch \(R_1\) is given by:
\[
I_1 = I \left(\frac{R_2}{R_1 + R_2}\right)
\]

---

## Card 14
- **Type:** application
- **Difficulty:** medium
- **Tags:** [current-division, parallel-combination, calculation]
- **Source:** quick-check-3

**Front:** A total current of \(10\text{ A}\) enters a parallel combination of \(R_1 = 2\ \Omega\) and \(R_2 = 3\ \Omega\). Find the current \(I_1\) through the \(2\ \Omega\) resistor.

**Hint:** Use the current division formula with the opposite resistor in the numerator.

**Solution:**
**Answer:** 
1. Use \(I_1 = I \left(\frac{R_2}{R_1 + R_2}\right)\).
2. \(I_1 = 10\text{ A} \times \left(\frac{3}{2 + 3}\right) = 10\text{ A} \times \frac{3}{5} = 6\text{ A}\).

---

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [series-combination, parallel-combination, comparison]
- **Source:** series-and-parallel-sections

**Front:** Compare how the equivalent resistance \(R_{\text{eq}}\) behaves relative to individual resistor values when adding components in series versus parallel.

**Hint:** Think about adding obstacles on a single lane versus opening additional highway lanes.

**Solution:**
**Answer:** 
- In **series**, \(R_{\text{eq}}\) is always greater than the largest individual resistor (\(R_{\text{eq}} > R_{\max}\)).
- In **parallel**, \(R_{\text{eq}}\) is always less than the smallest individual resistor (\(R_{\text{eq}} < R_{\min}\)).

---

## Card 16
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, conceptual-trap, current-equality]
- **Source:** common-mistakes-1

**Front:** Explain the common misconception: "If two resistors carry equal current in a circuit, they must be connected in series." Why is this false?

**Hint:** Consider two identical resistors connected in parallel across the same voltage source.

**Solution:**
**Answer:** 
1. Resistors in series *always* carry equal current, but the converse is false.
2. Two identical resistors connected in parallel across a voltage source also divide the total current equally, carrying equal currents even though they are in parallel. Always verify unbranched continuity.

---

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, calculation-trap, parallel-reciprocal]
- **Source:** common-mistakes-2

**Front:** What is the classic calculation trap when determining the equivalent resistance of parallel resistors, and how do you avoid it?

**Hint:** Look at what \(\sum \frac{1}{R_k}\) actually computes.

**Solution:**
**Answer:** 
1. **Trap:** Summing \(\frac{1}{R_1} + \frac{1}{R_2}\) and forgetting to take the reciprocal at the end to get \(R_{\text{eq}}\).
2. **Correction:** Always invert the final sum (e.g., if sum is \(\frac{2}{3}\), \(R_{\text{eq}} = \frac{3}{2}\)) and verify \(R_{\text{eq}}\) is smaller than the smallest branch resistor.

---

## Card 18
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [equipotential-nodes, node-identification, diagram]
- **Source:** worked-example-3

**Asset:** assets/resistors-in-parallel.webp
**Front:** How do ideal zero-resistance connecting wires help identify parallel resistors in a complex schematic diagram?

**Hint:** Think about electric potential at nodes connected by perfect conducting wires.

**Solution:**
**Answer:** 
1. Any points connected by an ideal zero-resistance wire are at the exact same electric potential.
2. Labeling equipotential nodes allows you to identify if every terminal of a group of resistors connects between the exact same two potential nodes, proving they are in parallel.

---

## Card 19
- **Type:** application
- **Difficulty:** hard
- **Tags:** [combined-circuits, series-parallel, calculation]
- **Source:** worked-example-4

**Front:** A \(3\ \Omega\) resistor is connected in series with a parallel pair of \(R_1 = 3\ \Omega\) and \(R_2 = 6\ \Omega\). If connected across a \(30\text{ V}\) source, what is the branch current \(I_1\) through \(R_1\)?

**Hint:** Reduce the parallel pair first, find total current, then apply current division.

**Solution:**
**Answer:** 
1. Parallel pair equivalent \(R' = \frac{3 \times 6}{3 + 6} = 2\ \Omega\).
2. Total resistance \(R_{\text{eq}} = 3 + 2 = 5\ \Omega\); total current \(I = \frac{30\text{ V}}{5\ \Omega} = 6\text{ A}\).
3. Branch current \(I_1 = 6\text{ A} \times \left(\frac{6}{3 + 6}\right) = 4\text{ A}\).

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-review, conceptual, equivalent-resistance]
- **Source:** quiz-comb-3

**Front:** Which of the following statements is unconditionally true regarding series and parallel resistor combinations?

**Hint:** Review how equivalent resistance compares to individual component values in both connection types.

**Solution:**
**Answer:** In a series combination, \(R_{\text{eq}}\) is always greater than any individual resistor, whereas in a parallel combination, \(R_{\text{eq}}\) is always less than any individual resistor.
