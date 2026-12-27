---
deckId: "jee-mathematics-probability-addition-theorem-and-venn-deck-01"
lessonId: "jee-mathematics-probability-addition-theorem-and-venn"
title: "Set Operations and Addition Theorem on Probability"
subject: "Mathematics"
chapter: "Probability"
description: "Master set-theoretic representations of events, Venn diagrams, basic and generalized addition theorems, mutually exclusive events, set differences, and De Morgan's laws for JEE."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [events, set-theory, complement]
- **Source:** lesson-intro

**Front:**
What does the complementary event $A'$ (or $\overline{A}$) represent in probability theory, and how is it defined in terms of the sample space $S$?

**Hint:**
Think of all outcomes in the sample space that do not belong to the given event $A$.

**Solution:**
**Answer:**
1. The complement $A'$ represents the event **"not $A$"**, meaning $A$ does not occur.
2. Formally, it is the set difference $S - A$, containing all outcomes in $S$ that are not elements of $A$:
$$
A' = \{\omega \in S \mid \omega \notin A\}
$$
3. By definition of complementary probabilities, $P(A) + P(A') = 1$, so $P(A') = 1 - P(A)$.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [union, events, set-operations]
- **Source:** lesson-section-1

**Front:**
In set operations on a sample space, how is the union $A \cup B$ defined, and what does it represent in plain English regarding events $A$ and $B$?

**Hint:**
Consider outcomes that belong to either set or to both simultaneously.

**Solution:**
**Answer:**
1. The union $A \cup B$ represents the compound event **"either $A$ or $B$ or both"** (at least one of $A$ and $B$ occurs).
2. Formally, it is the set of all outcomes belonging to $A$, $B$, or both:
$$
A \cup B = \{\omega \in S \mid \omega \in A \text{ or } \omega \in B\}
$$
3. In Venn diagrams, it corresponds to the entire shaded region covering both circles.

---

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [intersection, events, set-operations]
- **Source:** lesson-section-1

**Front:**
How is the intersection $A \cap B$ defined for two events in a sample space, and what does it signify in probability?

**Hint:**
Think about outcomes that are common to both events occurring together.

**Solution:**
**Answer:**
1. The intersection $A \cap B$ (also denoted $AB$) represents the simultaneous occurrence of both events **"both $A$ and $B$"**.
2. Formally, it is the set of all outcomes that belong to both $A$ and $B$:
$$
A \cap B = \{\omega \in S \mid \omega \in A \text{ and } \omega \in B\}
$$
3. In a Venn diagram, it corresponds to the overlapping region between circles $A$ and $B$.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [addition-theorem, probability, inclusion-exclusion]
- **Source:** lesson-section-2

**Front:**
State the General Addition Theorem of Probability for two arbitrary events $A$ and $B$, and explain why the intersection term is subtracted.

**Hint:**
Consider what happens when you sum $P(A)$ and $P(B)$ regarding the overlapping region.

**Solution:**
**Answer:**
1. The General Addition Theorem states:
$$
P(A \cup B) = P(A) + P(B) - P(A \cap B)
$$
2. Summing $P(A)$ and $P(B)$ counts the overlapping outcomes in $A \cap B$ twice.
3. Subtracting $P(A \cap B)$ corrects for this overcounting, giving the exact probability of at least one event occurring.

---

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [mutually-exclusive, addition-theorem]
- **Source:** lesson-section-2

**Front:**
How does the Addition Theorem simplify when events $A$ and $B$ are **mutually exclusive** (disjoint)?

**Hint:**
What is the intersection of two mutually exclusive events?

**Solution:**
**Answer:**
1. If $A$ and $B$ are mutually exclusive, they cannot occur simultaneously, so $A \cap B = \emptyset$.
2. Therefore, $P(A \cap B) = 0$.
3. The addition theorem simplifies to:
$$
P(A \cup B) = P(A) + P(B)
$$

---

## Card 6
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [set-difference, venn-diagrams]
- **Source:** lesson-section-1

**Front:**
Derive the probability of the set difference $A \setminus B$ ("$A$ but not $B$") in terms of $P(A)$ and $P(A \cap B)$.

**Hint:**
Express event $A$ as the disjoint union of two parts: $A \cap B$ and $A \cap B'$.

**Solution:**
**Answer:**
1. Any set $A$ can be written as the disjoint union of two parts: $A = (A \cap B) \cup (A \cap B')$, where $A \cap B'$ is $A \setminus B$.
2. Since these two components are mutually exclusive:
$$
P(A) = P(A \cap B) + P(A \setminus B)
$$
3. Rearranging yields:
$$
P(A \setminus B) = P(A) - P(A \cap B)
$$

---

## Card 7
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [addition-theorem, three-events, inclusion-exclusion]
- **Source:** lesson-section-2

**Front:**
Derive the Addition Theorem for three arbitrary events $A$, $B$, and $C$, i.e., $P(A \cup B \cup C)$.

**Hint:**
Treat $B \cup C$ as a single composite event and apply the two-event addition theorem twice along with distributive laws.

**Solution:**
**Answer:**
1. Group $B \cup C$ as one event: $P(A \cup (B \cup C)) = P(A) + P(B \cup C) - P(A \cap (B \cup C))$.
2. Expand $P(B \cup C) = P(B) + P(C) - P(B \cap C)$ and use distributive law $A \cap (B \cup C) = (A \cap B) \cup (A \cap C)$.
3. Applying the two-event formula to the intersection gives:
$$
P(A \cup B \cup C) = P(A) + P(B) + P(C) - P(A \cap B) - P(B \cap C) - P(C \cap A) + P(A \cap B \cap C)
$$

---

## Card 8
- **Type:** application
- **Difficulty:** medium
- **Tags:** [problems, addition-theorem]
- **Source:** lesson-section-2

**Front:**
If $P(A) = \frac{3}{5}$ and $P(B) = \frac{1}{3}$, and $A$ and $B$ are independent events, find $P(A \cup B)$.

**Hint:**
For independent events, what is $P(A \cap B)$ in terms of $P(A)$ and $P(B)$?

**Solution:**
**Answer:**
1. For independent events, $P(A \cap B) = P(A) \cdot P(B) = \frac{3}{5} \cdot \frac{1}{3} = \frac{1}{5}$.
2. Apply the addition theorem:
$$
P(A \cup B) = P(A) + P(B) - P(A \cap B)
$$
3. Substitute values:
$$
P(A \cup B) = \frac{3}{5} + \frac{1}{3} - \frac{1}{5} = \frac{2}{5} + \frac{1}{3} = \frac{6 + 5}{15} = \frac{11}{15}
$$

---

## Card 9
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [mutually-exclusive, independent, concepts]
- **Source:** lesson-section-2

**Front:**
Explain the crucial conceptual and mathematical difference between **mutually exclusive** events and **independent** events. Can two non-empty events be both mutually exclusive and independent?

**Hint:**
Look at what $P(A \cap B)$ equals in both definitions when $P(A) > 0$ and $P(B) > 0$.

**Solution:**
**Answer:**
1. **Mutually Exclusive:** $A \cap B = \emptyset \implies P(A \cap B) = 0$. They cannot occur together.
2. **Independent:** $P(A \cap B) = P(A) \cdot P(B)$. Knowing one occurs does not change the probability of the other.
3. If two non-empty events with positive probabilities are mutually exclusive, $P(A)P(B) > 0$ but $P(A \cap B) = 0$, so they **cannot** be independent.

---

## Card 10
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [bounds, probability, common-mistakes]
- **Source:** lesson-section-2

**Front:**
What is the common JEE trap regarding the minimum and maximum possible values of $P(A \cup B)$ when $P(A)$ and $P(B)$ are given, and how are bounds determined?

**Hint:**
Consider subset containment (one event inside another) and the upper bound condition where probabilities sum.

**Solution:**
**Answer:**
1. **Trap:** Assuming $P(A \cup B)$ is always $P(A) + P(B)$.
2. **Lower Bound:** Since $A \cup B$ contains both $A$ and $B$, $P(A \cup B) \ge \max(P(A), P(B))$.
3. **Upper Bound:** Since probabilities cannot exceed $1$, $P(A \cup B) \le \min(1, P(A) + P(B))$. Thus, $\max(P(A), P(B)) \le P(A \cup B) \le 1$.

---

## Card 11
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [de-morgan-laws, set-theory, complements]
- **Source:** lesson-section-1

**Front:**
State De Morgan's Laws for two sets $A$ and $B$, and explain how they translate the phrase **"neither $A$ nor $B$"** into set operations.

**Hint:**
Neither $A$ nor $B$ means outside the union $A \cup B$.

**Solution:**
**Answer:**
1. De Morgan's Laws:
   - $(A \cup B)' = A' \cap B'$
   - $(A \cap B)' = A' \cup B'$
2. "Neither $A$ nor $B$" means the outcome is in neither $A$ nor $B$, which is the complement of their union: $(A \cup B)'$.
3. By De Morgan's Law, $(A \cup B)' = A' \cap B'$, meaning neither occurs if and only if both $A'$ and $B'$ occur simultaneously.

---

## Card 12
- **Type:** application
- **Difficulty:** hard
- **Tags:** [de-morgan, word-problems]
- **Source:** lesson-section-1

**Front:**
If two students Anil ($E$) and Ashima ($F$) appear for an exam with $P(E) = 0.05$, $P(F) = 0.10$, and $P(E \cap F) = 0.02$, calculate the probability that **neither** qualifies.

**Hint:**
Find $P(E \cup F)$ first, then use De Morgan's Law to find $P(E' \cap F')$.

**Solution:**
**Answer:**
1. Compute union: $P(E \cup F) = P(E) + P(F) - P(E \cap F) = 0.05 + 0.10 - 0.02 = 0.13$.
2. Neither qualifies is $(E \cup F)'$, whose probability is $1 - P(E \cup F)$.
3. Calculation: $1 - 0.13 = 0.87$.

---

## Card 13
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [venn-diagrams, visualization]
- **Source:** lesson-section-1

**Front:**
What is the primary utility of **Venn diagrams** in solving probability problems involving set operations, and what do the rectangular boundary and interior circles represent?

**Hint:**
Think of the sample space as a universal set containing event regions.

**Solution:**
**Answer:**
1. Venn diagrams visually represent sample spaces and events, preventing double-counting in overlapping regions.
2. The enclosing rectangle represents the **sample space $S$** (total probability $1$).
3. The closed geometric figures (circles) inside represent individual events $A, B$, with intersection and union regions clearly mapped out.

---

## Card 14
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [venn-diagrams, exactly-one, regions]
- **Source:** lesson-section-1

**Front:**
In a Venn diagram for two events $A$ and $B$, which regions represent the event that **exactly one** of $A$ or $B$ occurs, and what is its algebraic formula in terms of probabilities?

**Hint:**
Exact one means $A$ happens without $B$, or $B$ happens without $A$ (symmetric difference).

**Solution:**
**Answer:**
1. Exactly one event occurs corresponds to $(A \setminus B) \cup (B \setminus A)$, represented by the non-overlapping crescent parts of circles $A$ and $B$.
2. In terms of union and intersection:
$$
P(\text{exactly one}) = P(A \cup B) - P(A \cap B)
$$
3. Equivalently:
$$
P(A) + P(B) - 2P(A \cap B)
$$

---

## Card 15
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [three-sets, principle-of-inclusion-exclusion]
- **Source:** lesson-section-2

**Front:**
State the Principle of Inclusion-Exclusion for three sets $A, B, C$ when calculating the number of elements $n(A \cup B \cup C)$ in finite set theory.

**Hint:**
Add single sets, subtract pairwise intersections, and add back the triple intersection.

**Solution:**
**Answer:**
1. The formula for the cardinality of the union of three finite sets is:
$$
n(A \cup B \cup C) = n(A) + n(B) + n(C) - n(A \cap B) - n(B \cap C) - n(C \cap A) + n(A \cap B \cap C)
$$
2. Dividing every term by the total sample space size $n(S)$ converts this directly into the three-event probability addition theorem.

---

## Card 16
- **Type:** application
- **Difficulty:** hard
- **Tags:** [survey-problems, clubs, venn]
- **Source:** lesson-section-2

**Front:**
A town has 3 clubs $A, B, C$ with $40, 50, 60$ members respectively. 10 people belong to all 3 clubs, and 70 belong to exactly 1 club. Find the total number of distinct members across all clubs.

**Hint:**
Use the relations between single-club members, two-club members, and three-club members.

**Solution:**
**Answer:**
1. Let $x, y, z$ be members in exactly one club ($x+y+z = 70$), and let $a, b, c$ be members in exactly two clubs.
2. The club size equations give: $(x+a+b) + (y+a+c) + (z+b+c) = 40 + 50 + 60 = 150$.
3. Since $x+y+z=70$ and each 3-club member ($10$) is counted 3 times in pairwise sums, solving yields sum of exactly-two members $a+b+c = 25$.
4. Total distinct members $= (\text{exactly 1}) + (\text{exactly 2}) + (\text{all 3}) = 70 + 25 + 10 = 105$.

---

## Card 17
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [exhaustive-events, sample-space]
- **Source:** lesson-intro

**Front:**
What does it mean for a collection of events $E_1, E_2, \dots, E_n$ in a sample space $S$ to be **exhaustive**?

**Hint:**
Together, do their outcomes cover the entire sample space?

**Solution:**
**Answer:**
1. A set of events $E_1, E_2, \dots, E_n$ is called **exhaustive** if their union covers the entire sample space:
$$
E_1 \cup E_2 \cup \dots \cup E_n = S
$$
2. In probability terms, the sum of their probabilities is $1$ if they are also mutually exclusive.

---

## Card 18
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [subsets, probability-monotonicity, traps]
- **Source:** lesson-section-1

**Front:**
If event $A$ is a subset of event $B$ ($A \subseteq B$), what is the relationship between $P(A)$ and $P(B)$, and what common mistake do students make with subset probabilities?

**Hint:**
If all outcomes of $A$ are inside $B$, can $P(A)$ exceed $P(B)$?

**Solution:**
**Answer:**
1. If $A \subseteq B$, then $P(A) \le P(B)$.
2. **Trap:** Students sometimes mistakenly assume $P(B \setminus A) = P(A) - P(B)$ instead of the correct relation $P(B \setminus A) = P(B) - P(A)$.
3. Monotonicity ensures probability increases or stays equal as the event set grows larger.

---

## Card 19
- **Type:** application
- **Difficulty:** medium
- **Tags:** [card-draw, set-difference, application]
- **Source:** lesson-section-1

**Front:**
A card is drawn from a standard deck of 52 cards. Let $A$ be the event of getting a red card and $B$ be a face card. Calculate $P(A \setminus B)$ (red cards that are not face cards).

**Hint:**
Count total red cards and subtract those red cards that are also face cards (J, Q, K of hearts and diamonds).

**Solution:**
**Answer:**
1. Total red cards $n(A) = 26$, so $P(A) = \frac{26}{52} = \frac{1}{2}$.
2. Red face cards are $3 \text{ (hearts)} + 3 \text{ (diamonds)} = 6$, so $P(A \cap B) = \frac{6}{52} = \frac{3}{26}$.
3. By the set difference formula:
$$
P(A \setminus B) = P(A) - P(A \cap B) = \frac{26}{52} - \frac{6}{52} = \frac{20}{52} = \frac{5}{13}
$$

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [exam-question, probability, inclusion-exclusion]
- **Source:** lesson-quiz-rephrased

**Front:**
If the probability that at least one of two events $A$ and $B$ occurs is $p$, and the probability that exactly one of them occurs is $q$, express $P(A') + P(B')$ in terms of $p$ and $q$.

**Hint:**
Relate $P(A) + P(B)$ to $P(A \cup B)$ and $P(A \cap B)$, noting that exactly one occurring is $P(A \cup B) - P(A \cap B)$.

**Solution:**
**Answer:**
1. Given $P(A \cup B) = p$ and $P(A \cup B) - P(A \cap B) = q$, we find $P(A \cap B) = p - q$.
2. We know $P(A) + P(B) = P(A \cup B) + P(A \cap B) = p + (p - q) = 2p - q$.
3. Therefore:
$$
P(A') + P(B') = (1 - P(A)) + (1 - P(B)) = 2 - [P(A) + P(B)] = 2 - 2p + q
$$
