---
deckId: "jee-mathematics-probability-independent-events-deck-01"
lessonId: "jee-mathematics-probability-independent-events"
title: "Independent and Dependent Events - Deck 1"
subject: "Mathematics"
chapter: "Probability"
description: "Comprehensive flashcards covering foundational definitions, multiplication rules, and union formulas for independent and dependent events."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [independence, probability-basics, conditional-probability]
- **Source:** lesson-notes-sec-2

**Front:** What is the precise definition of independent events in probability?

**Hint:** Think about how the occurrence or non-occurrence of one event influences the conditional probability of the other.

**Solution:**
**Answer:** Two events $A$ and $B$ are independent if the occurrence of one does not affect the probability of occurrence of the other, mathematically expressed as $P(A \mid B) = P(A)$ (or equivalently $P(B \mid A) = P(B)$).

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [independence, multiplication-theorem]
- **Source:** lesson-notes-sec-2

**Front:** State the standard mathematical condition for two events $A$ and $B$ to be independent in terms of their intersection.

**Hint:** Combine the general multiplication theorem $P(A \cap B) = P(A)P(B \mid A)$ with the definition of conditional probability for independent events.

**Solution:**
**Answer:** Events $A$ and $B$ are independent if and only if $P(A \cap B) = P(A) P(B)$, provided $P(A) \neq 0$ and $P(B) \neq 0$.

---

## Card 3
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [mutual-independence, multiple-events]
- **Source:** lesson-notes-sec-2

**Front:** How many total conditions must be satisfied for $n$ events $A_1, A_2, \dots, A_n$ to be mutually independent?

**Hint:** Consider all pairwise products, triple products, up to the product of all $n$ events.

**Solution:**
**Answer:** There are $2^n - n - 1$ conditions required, comprising $\binom{n}{2}$ pairwise conditions, $\binom{n}{3}$ triple conditions, up to $\binom{n}{n} = 1$ condition for the full intersection $P(A_1 A_2 \dots A_n) = P(A_1)P(A_2)\cdots P(A_n)$.

---

## Card 4
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [complements, independence-proofs]
- **Source:** lesson-notes-sec-6

**Front:** Prove that if $A$ and $B$ are independent events, then $A$ and $\bar{B}$ are also independent.

**Hint:** Partition $A$ into $A \cap B$ and $A \cap \bar{B}$ using mutually exclusive sets, then substitute $P(A \cap B) = P(A)P(B)$.

**Solution:**
**Answer:** 
1. Write $A = (A \cap B) \cup (A \cap \bar{B})$, giving $P(A) = P(A \cap B) + P(A \cap \bar{B})$.
2. Rearrange: $P(A \cap \bar{B}) = P(A) - P(A \cap B)$.
3. Substitute $P(A \cap B) = P(A)P(B)$: $P(A \cap \bar{B}) = P(A) - P(A)P(B) = P(A)(1 - P(B)) = P(A)P(\bar{B})$.
4. Hence, $A$ and $\bar{B}$ are independent.

---

## Card 5
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [complements, independence-proofs]
- **Source:** lesson-notes-sec-6

**Front:** Prove that if $A$ and $B$ are independent, then their complements $\bar{A}$ and $\bar{B}$ are independent.

**Hint:** Expand $P(\bar{A})P(\bar{B})$ using De Morgan's connection and the addition theorem for unions.

**Solution:**
**Answer:**
1. Consider $P(\bar{A})P(\bar{B}) = (1 - P(A))(1 - P(B)) = 1 - P(A) - P(B) + P(A)P(B)$.
2. Since $A, B$ are independent, replace $P(A)P(B)$ with $P(A \cap B)$: $1 - (P(A) + P(B) - P(A \cap B))$.
3. Recognize the bracketed term as $P(A \cup B)$ and use $1 - P(A \cup B) = P(\bar{A} \cap \bar{B})$.
4. Thus $P(\bar{A} \cap \bar{B}) = P(\bar{A})P(\bar{B})$, proving independence.

---

## Card 6
- **Type:** application
- **Difficulty:** easy
- **Tags:** [dice, independence-test]
- **Source:** lesson-notes-ex-1

**Front:** A fair die is thrown. Let $E$ be "multiple of $3$" and $F$ be "even number". Are $E$ and $F$ independent? Show why.

**Hint:** Find $E$, $F$, and $E \cap F$ explicitly from sample space $S = \{1, 2, 3, 4, 5, 6\}$.

**Solution:**
**Answer:**
1. $E = \{3, 6\} \implies P(E) = \frac{2}{6} = \frac{1}{3}$.
2. $F = \{2, 4, 6\} \implies P(F) = \frac{3}{6} = \frac{1}{2}$.
3. $E \cap F = \{6\} \implies P(E \cap F) = \frac{1}{6}$.
4. Since $P(E)P(F) = \frac{1}{3} \times \frac{1}{2} = \frac{1}{6} = P(E \cap F)$, they are independent.

---

## Card 7
- **Type:** application
- **Difficulty:** medium
- **Tags:** [dice, set-theory, probability-properties]
- **Source:** lesson-notes-ex-2

**Front:** On throwing a fair die, let $A = \{1, 2, 3\}$, $B = \{3, 4\}$, and $C = \{3, 4, 5\}$. Are $A$ and $C$ independent?

**Hint:** Compute $P(A)$, $P(C)$, and $P(A \cap C)$ and test the product rule.

**Solution:**
**Answer:**
1. $P(A) = \frac{3}{6} = \frac{1}{2}$ and $P(C) = \frac{3}{6} = \frac{1}{2}$.
2. $A \cap C = \{3\} \implies P(A \cap C) = \frac{1}{6}$.
3. Product $P(A)P(C) = \frac{1}{2} \times \frac{1}{2} = \frac{1}{4}$.
4. Since $\frac{1}{6} \neq \frac{1}{4}$, $A$ and $C$ are dependent.

---

## Card 8
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [mutually-exclusive, independence, conceptual-trap]
- **Source:** lesson-notes-sec-4

**Front:** Contrast mutually exclusive events and independent events regarding their experimental origin and intersection formula.

**Hint:** Think about whether they belong to the same experiment or separate trials, and what $P(A \cap B)$ equals for each.

**Solution:**
**Answer:**
1. **Origin:** Mutually exclusive events belong to the same experiment (cannot happen together); independent events typically come from separate trials or experiments where one does not influence the other.
2. **Intersection:** Mutually exclusive $\implies P(A \cap B) = 0$. Independent $\implies P(A \cap B) = P(A)P(B)$.

---

## Card 9
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [edge-case, mutually-exclusive, independence]
- **Source:** lesson-notes-sec-4

**Front:** Can two events with non-zero probabilities ($P(A) > 0$ and $P(B) > 0$) be both mutually exclusive and independent? Explain why or why not.

**Hint:** Check the contradiction between $P(A \cap B) = 0$ and $P(A \cap B) = P(A)P(B)$.

**Solution:**
**Answer:**
1. No, they cannot.
2. If mutually exclusive, $P(A \cap B) = 0$.
3. If independent with positive probabilities, $P(A \cap B) = P(A)P(B) > 0$.
4. Since $0$ cannot equal a positive real number, no two non-impossible events can be both.

---

## Card 10
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [venn-diagram, mutually-exclusive]
- **Source:** lesson-notes-sec-4
- **Asset:** assets/mutually-exclusive-venn.webp

**Front:** Describe how a Venn diagram visually represents mutually exclusive events and what their intersection looks like.

**Hint:** Look at the asset image showing two circles inside sample space $S$.

**Solution:**
**Answer:**
1. The two circles representing events $A$ and $B$ are completely non-overlapping (disjoint).
2. The intersection region $A \cap B$ is empty ($\emptyset$), meaning $P(A \cap B) = 0$.

---

## Card 11
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [union-formula, independent-events]
- **Source:** lesson-notes-sec-5

**Front:** Write the formula for the probability of the union of three independent events $A, B, C$ in terms of their individual probabilities.

**Hint:** Expand using the general inclusion-exclusion principle and substitute $P(A \cap B) = P(A)P(B)$, etc.

**Solution:**
**Answer:**
$$P(A \cup B \cup C) = P(A) + P(B) + P(C) - P(A)P(B) - P(B)P(C) - P(C)P(A) + P(A)P(B)P(C)$$

---

## Card 12
- **Type:** application
- **Difficulty:** easy
- **Tags:** [union-calculation, independence]
- **Source:** lesson-notes-ex-4

**Front:** If $A$ and $B$ are independent with $P(A) = \frac{1}{2}$ and $P(B) = \frac{1}{3}$, calculate $P(A \cup B)$.

**Hint:** Use $P(A \cup B) = P(A) + P(B) - P(A)P(B)$.

**Solution:**
**Answer:**
1. $P(A \cap B) = \frac{1}{2} \times \frac{1}{3} = \frac{1}{6}$.
2. $P(A \cup B) = \frac{1}{2} + \frac{1}{3} - \frac{1}{6} = \frac{3}{6} + \frac{2}{6} - \frac{1}{6} = \frac{4}{6} = \frac{2}{3}$.

---

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [coin-tosses, pairwise-independence]
- **Source:** lesson-notes-ex-3

**Front:** Three fair coins are tossed. Let $E$ be "three heads or three tails" and $F$ be "at least two heads". Are $E$ and $F$ independent?

**Hint:** Find $P(E)$, $P(F)$, and $P(E \cap F)$ out of $n(S) = 8$.

**Solution:**
**Answer:**
1. $S$ has $8$ outcomes. $E = \{HHH, TTT\} \implies P(E) = \frac{2}{8} = \frac{1}{4}$.
2. $F = \{HHH, HHT, HTH, THH\} \implies P(F) = \frac{4}{8} = \frac{1}{2}$.
3. $E \cap F = \{HHH\} \implies P(E \cap F) = \frac{1}{8}$.
4. $P(E)P(F) = \frac{1}{4} \times \frac{1}{2} = \frac{1}{8} = P(E \cap F)$, so they are independent.

---

## Card 14
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [pairwise-vs-mutual, coin-tosses]
- **Source:** lesson-notes-ex-3

**Front:** True or False: If three events are pairwise independent, they are always mutually independent. Explain using a counterexample or reasoning.

**Hint:** Recall that pairwise independence only checks pairs, whereas mutual independence requires $P(E \cap F \cap G) = P(E)P(F)P(G)$ and all subset conditions.

**Solution:**
**Answer:**
1. **False.**
2. Pairwise independence means $P(A_i \cap A_j) = P(A_i)P(A_j)$ for all $i \neq j$, but mutual independence also requires the joint product of all events to equal the product of their individual probabilities. Many standard setups have pairwise independence without full mutual independence.

---

## Card 15
- **Type:** application
- **Difficulty:** medium
- **Tags:** [probability-word-problems, complement-method]
- **Source:** lesson-notes-ex-5

**Front:** An anti-aircraft gun has hit probabilities $0.6$, $0.7$, and $0.1$ on its $1\text{st}$, $2\text{nd}$, and $3\text{rd}$ shots. Find the probability that the plane is hit.

**Hint:** Use the complement method: $1 - P(\text{all three miss})$.

**Solution:**
**Answer:**
1. Miss probabilities: $P(\bar{A}) = 0.4$, $P(\bar{B}) = 0.3$, $P(\bar{C}) = 0.9$.
2. Probability all three miss = $0.4 \times 0.3 \times 0.9 = 0.108$.
3. Probability plane is hit = $1 - 0.108 = 0.892$.

---

## Card 16
- **Type:** application
- **Difficulty:** medium
- **Tags:** [surprise-test, independent-trials]
- **Source:** lesson-notes-ex-6

**Front:** The probability of a surprise test on any day is $\frac{1}{3}$. A student is absent for $2$ days. Find the probability that the student misses exactly one test.

**Hint:** Sum the mutually exclusive outcomes: Test on Day 1 & no test on Day 2, OR no test on Day 1 & test on Day 2.

**Solution:**
**Answer:**
1. $P(T) = \frac{1}{3}$, $P(\bar{T}) = \frac{2}{3}$.
2. Exactly one test = $P(T\bar{T}) + P(\bar{T}T) = (\frac{1}{3} \times \frac{2}{3}) + (\frac{2}{3} \times \frac{1}{3})$.
3. Sum = $\frac{2}{9} + \frac{2}{9} = \frac{4}{9}$.

---

## Card 17
- **Type:** application
- **Difficulty:** hard
- **Tags:** [target-shooting, exact-hits]
- **Source:** lesson-notes-ex-7

**Front:** Shooters $A, B, C$ independently hit targets with probabilities $\frac{1}{6}$, $\frac{1}{4}$, $\frac{1}{3}$. Find the probability that exactly one of them hits the target.

**Hint:** Sum the three disjoint cases: $A\bar{B}\bar{C}$, $\bar{A}B\bar{C}$, and $\bar{A}\bar{B}C$.

**Solution:**
**Answer:**
1. Miss probabilities: $P(\bar{A})=\frac{5}{6}, P(\bar{B})=\frac{3}{4}, P(\bar{C})=\frac{2}{3}$.
2. $A\bar{B}\bar{C} = \frac{1}{6} \times \frac{3}{4} \times \frac{2}{3} = \frac{6}{72}$.
3. $\bar{A}B\bar{C} = \frac{5}{6} \times \frac{1}{4} \times \frac{2}{3} = \frac{10}{72}$.
4. $\bar{A}\bar{B}C = \frac{5}{6} \times \frac{3}{4} \times \frac{1}{3} = \frac{15}{72}$. Total sum = $\frac{31}{72}$.

---

## Card 18
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [sampling-with-replacement, sampling-without-replacement]
- **Source:** lesson-notes-sec-2

**Front:** Compare drawing cards or balls *with replacement* versus *without replacement* in terms of event independence.

**Hint:** Consider whether the composition of the urn or deck changes after the first draw.

**Solution:**
**Answer:**
1. **With replacement:** The drawn item is put back, restoring the original sample space for subsequent draws. Successive draws are **independent**.
2. **Without replacement:** The drawn item is kept out, altering the total count and favorable counts for subsequent draws. Successive draws are **dependent**.

---

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [venn-diagram, conditional-probability, partition]
- **Source:** lesson-notes-sec-6
- **Asset:** content/jee/mathematics/permutation-combination/assets/venn-two-sets-regions.webp

**Front:** Explain how the asset Venn diagram illustrates partitioning set $A$ into $A \cap B$ and $A \cap \bar{B}$.

**Hint:** Look at the overlap region and the remaining crescent part of circle $A$.

**Solution:**
**Answer:**
1. Set $A$ is split into two disjoint parts: the common intersection $A \cap B$ and the remainder $A \cap \bar{B}$.
2. Thus $P(A) = P(A \cap B) + P(A \cap \bar{B})$, which is key to proving independence of complementary events.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [mcq-practice, independent-events]
- **Source:** lesson-notes-quiz

**Front:** If two independent events $X$ and $Y$ have $P(X) = 0.4$ and $P(X \cup Y) = 0.7$, what is the probability of $Y$?

**Hint:** Use the union formula $P(X \cup Y) = P(X) + P(Y) - P(X)P(Y)$ and solve for $P(Y)$.

**Solution:**
**Answer:**
1. Set up equation: $0.7 = 0.4 + P(Y) - 0.4 P(Y)$.
2. Simplify: $0.3 = 0.6 P(Y)$.
3. Solve: $P(Y) = \frac{0.3}{0.6} = 0.5$.
