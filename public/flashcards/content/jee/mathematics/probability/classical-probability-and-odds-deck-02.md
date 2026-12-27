---
deckId: "jee-mathematics-probability-classical-probability-and-odds-deck-02"
lessonId: "jee-mathematics-probability-classical-probability-and-odds"
title: "Classical Definition of Probability, Odds and Combinatorial Problems Deck 2"
subject: "Mathematics"
chapter: "Probability"
description: "Covers advanced combinatorial probability, fruit line arrangements, parity sums of natural numbers, committee selections, and geometric polygon vertices."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [combinatorics, block-method, identical-items]
- **Source:** example-8

**Front:**
Explain the block (string) method in combinatorial probability and how identical versus distinct object treatments affect probability calculations.

**Hint:**
Grouping items together into a single unit and ensuring consistency between numerator and denominator.

**Solution:**
**Answer:**
1. The block method groups several adjacent items required to be together into a single composite unit.
2. When calculating probability, whether objects of the same kind are treated as all alike or all distinct does not change the final probability, **provided** the exact same assumption is consistently used in both numerator $n(E)$ and denominator $n(S)$.

---

## Card 2
- **Type:** application
- **Difficulty:** medium
- **Tags:** [combinatorics, fruit-arrangement, line]
- **Source:** example-8

**Front:**
Four apples and three oranges are randomly placed in a line. What is the probability that the extreme ends are both occupied by oranges?

**Hint:**
Fix oranges at both ends and arrange the remaining 5 fruits in the middle.

**Solution:**
**Answer:**
1. Treating like fruits as identical, total arrangements of 7 fruits is $n(S) = \frac{7!}{4!\,3!} = 35$.
2. Fixing 2 oranges at the extreme ends leaves 5 positions in between to be filled by 4 apples and 1 orange, giving $n(E) = \frac{5!}{4!\,1!} = 5$.
3. The required probability is $P(E) = \frac{5}{35} = \frac{1}{7}$.

---

## Card 3
- **Type:** application
- **Difficulty:** hard
- **Tags:** [combinatorics, apples-together, line]
- **Source:** example-8

**Front:**
Four apples and three oranges are placed in a line at random. What is the probability that all four apples come together?

**Hint:**
Bundle the 4 apples into 1 block unit alongside the 3 oranges, and account for internal apple arrangements.

**Solution:**
**Answer:**
1. Treating all 7 fruits as distinct for counting, $n(S) = 7! = 5040$.
2. Bundling the 4 apples into 1 block unit gives 4 units total, arranged in $4!$ ways, with internal arrangements of the 4 apples in $4!$ ways, so $n(E) = 4! \times 4! = 576$.
3. The probability is $P(E) = \frac{576}{5040} = \frac{4}{35}$.

---

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [combinatorics, natural-numbers, parity]
- **Source:** example-9

**Front:**
When two numbers are randomly selected from the first $n$ natural numbers, state the combinatorial condition for their sum to be odd versus even.

**Hint:**
Parity rules: odd + even = odd, while odd + odd or even + even = even.

**Solution:**
**Answer:**
1. A sum of two integers is **odd** if and only if one number is odd and the other is even.
2. A sum of two integers is **even** if and only if both numbers are odd or both numbers are even.
3. For the first $20$ natural numbers ($10$ odd, $10$ even), total pairs is ${}^{20}C_2 = 190$.

---

## Card 5
- **Type:** application
- **Difficulty:** medium
- **Tags:** [probability, parity, natural-numbers]
- **Source:** example-9

**Front:**
Two natural numbers are randomly selected from the first $20$ natural numbers. What is the probability that their sum is odd?

**Hint:**
Choose one odd number from 10 and one even number from 10.

**Solution:**
**Answer:**
1. Total sample space size is $n(S) = {}^{20}C_2 = 190$.
2. Favorable selections (one odd, one even) number $n(E) = {}^{10}C_1 \times {}^{10}C_1 = 10 \times 10 = 100$.
3. The probability is $P(E) = \frac{100}{190} = \frac{10}{19}$.

---

## Card 6
- **Type:** application
- **Difficulty:** medium
- **Tags:** [probability, parity, even-sum]
- **Source:** example-9

**Front:**
Two natural numbers are randomly selected from the first $20$ natural numbers. What is the probability that their sum is even?

**Hint:**
Both numbers must be odd or both must be even. Use complementation or direct addition.

**Solution:**
**Answer:**
1. Favorable selections require either both odd (${}^{10}C_2$) or both even (${}^{10}C_2$).
2. Total favorable ways $n(E) = 2 \times \frac{10 \times 9}{2} = 90$.
3. The probability is $P(E) = \frac{90}{190} = \frac{9}{19}$ (which equals $1 - \frac{10}{19}$ since odd and even sums are complementary).

---

## Card 7
- **Type:** application
- **Difficulty:** hard
- **Tags:** [number-theory, twin-primes, probability]
- **Source:** example-9

**Front:**
Two natural numbers are randomly selected from the first $20$ natural numbers. What is the probability that the selected pair is a twin prime?

**Hint:**
Identify twin prime pairs in $\{1, 2, \dots, 20\}$ that differ by 2.

**Solution:**
**Answer:**
1. Twin primes in the first 20 natural numbers are $(3, 5), (5, 7), (11, 13),$ and $(17, 19)$, giving $4$ favorable pairs.
2. Total selections is $n(S) = {}^{20}C_2 = 190$.
3. The probability is $P(E) = \frac{4}{190} = \frac{2}{95}$.

---

## Card 8
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [combinatorics, committee, partition]
- **Source:** example-10

**Front:**
How do you determine the sample space and favorable outcome counts when selecting a committee of $k$ members from disjoint professional categories containing at least one member from each category?

**Hint:**
Use total combinations for $n(S)$ and partition $n(E)$ into mutually exclusive case distributions summing to $k$.

**Solution:**
**Answer:**
1. The sample space size $n(S)$ is given by choosing $k$ total persons from the grand total group using ${}^{\text{Total}}C_k$.
2. Favorable outcomes $n(E)$ are partitioned into mutually exclusive cases representing all valid distributions of category counts that sum to $k$ with each category count $\ge 1$, multiplying individual category combinations per case.

---

## Card 9
- **Type:** application
- **Difficulty:** hard
- **Tags:** [combinatorics, committee, categories]
- **Source:** example-10

**Front:**
From $10$ persons ($5$ lawyers, $3$ doctors, $2$ engineers), $4$ persons are selected at random. What is the probability that the selection contains at least one person from each category?

**Hint:**
Possible category distributions summing to 4 with each $\ge 1$ are $(2,1,1), (1,2,1),$ and $(1,1,2)$.

**Solution:**
**Answer:**
1. Total ways to select 4 persons is $n(S) = {}^{10}C_4 = 210$.
2. Favorable cases:
   - Case 1 (2L, 1D, 1E): ${}^5C_2 \times {}^3C_1 \times {}^2C_1 = 60$.
   - Case 2 (1L, 2D, 1E): ${}^5C_1 \times {}^3C_2 \times {}^2C_1 = 30$.
   - Case 3 (1L, 1D, 2E): ${}^5C_1 \times {}^3C_1 \times {}^2C_2 = 15$.
3. Total favorable outcomes $n(E) = 60 + 30 + 15 = 105$, giving $P(E) = \frac{105}{210} = \frac{1}{2}$.

---

## Card 10
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [geometry, triangles, vertices]
- **Source:** example-11

**Front:**
When selecting $3$ vertices randomly from a regular polygon of $n$ vertices, how do you find the total number of triangles $n(S)$, and what condition defines an equilateral triangle?

**Hint:**
Use ${}^nC_r$ for combinations and vertex spacing for equilateral geometry.

**Solution:**
**Answer:**
1. Any 3 non-collinear vertices form a triangle, so $n(S) = {}^nC_3 = \frac{n(n-1)(n-2)}{6}$.
2. For a regular $n$-gon where $n$ is a multiple of $3$, equilateral triangles are formed by choosing vertices spaced equally apart by skipping $\frac{n}{3} - 1$ vertices.

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [geometry, regular-hexagon, triangles]
- **Source:** example-11

**Front:**
Three vertices are chosen randomly from the six vertices of a regular hexagon $ABCDEF$. What is the probability that they form an equilateral triangle?

**Hint:**
Total triangles is ${}^6C_3 = 20$. Count how many symmetric equilateral triangles fit inside a regular hexagon.

**Solution:**
**Answer:**
1. Total number of ways to choose 3 vertices from 6 is $n(S) = {}^6C_3 = 20$.
2. In a regular hexagon, exactly 2 triangles are equilateral ($\triangle ACE$ and $\triangle BDF$), so $n(E) = 2$.
3. The required probability is $P(E) = \frac{2}{20} = \frac{1}{10}$.

---

## Card 12
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, combinatorial, identical-objects]
- **Source:** common-mistakes

**Front:**
What is the primary conceptual trap when mixing distinct and identical item assumptions in combinatorial probability numerator and denominator?

**Hint:**
Inconsistency in treating items as distinguishable versus indistinguishable.

**Solution:**
**Answer:**
1. **Wrong:** Counting $n(S)$ assuming objects are identical (e.g., $\frac{7!}{4!3!}$) while counting $n(E)$ assuming objects are distinct ($4! \times 4!$).
2. **Right:** You must maintain strict consistency: either treat all items of the same type as identical throughout both $n(E)$ and $n(S)$, or treat all items as distinct throughout both.

---

## Card 13
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [combinations, formula, review]
- **Source:** lesson-intro

**Front:**
State the formula for combinations ${}^nC_r$ and explain what it counts in probability problems.

**Hint:**
Factorial ratio representing unordered subsets of size $r$ from $n$ items.

**Solution:**
**Answer:**
1. The formula is ${}^nC_r = \frac{n!}{r!(n-r)!}$.
2. It counts the number of ways to select an unordered subset of $r$ items out of a collection of $n$ distinct items, ignoring the order of selection.

---

## Card 14
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [permutations, formula, review]
- **Source:** lesson-intro

**Front:**
State the formula for permutations ${}^nPr$ and explain how it differs from combinations.

**Hint:**
Arrangements where order matters versus selections where order does not matter.

**Solution:**
**Answer:**
1. The formula is ${}^nP_r = \frac{n!}{(n-r)!}$.
2. Permutations count **ordered** sequences or arrangements of $r$ items chosen from $n$ items, whereas combinations ignore order.

---

## Card 15
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [probability, axioms, properties]
- **Source:** classical-definition

**Front:**
List the three primary axiomatic properties of probability for any event $E$ in a sample space $S$.

**Hint:**
Non-negativity, sure event normalization, and additivity for mutually exclusive events.

**Solution:**
**Answer:**
1. **Non-negativity:** For any event $E$, $0 \le P(E) \le 1$.
2. **Normalization:** The probability of the sure event is $P(S) = 1$.
3. **Additivity:** If $A$ and $B$ are mutually exclusive ($A \cap B = \phi$), then $P(A \cup B) = P(A) + P(B)$.

---

## Card 16
- **Type:** application
- **Difficulty:** medium
- **Tags:** [probability, deck-of-cards, combinations]
- **Source:** combinatorial-methods

**Front:**
From a standard deck of $52$ playing cards, $2$ cards are drawn at random. What is the probability that both cards are aces?

**Hint:**
Use combinations: choose 2 aces out of 4 and 2 cards out of 52 total.

**Solution:**
**Answer:**
1. Total ways to draw 2 cards from 52 is $n(S) = {}^{52}C_2 = \frac{52 \times 51}{2} = 1326$.
2. Favorable ways to draw 2 aces from 4 is $n(E) = {}^4C_2 = \frac{4 \times 3}{2} = 6$.
3. The probability is $P(E) = \frac{6}{1326} = \frac{1}{221}$.

---

## Card 17
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [probability, permutations, combinations, comparison]
- **Source:** combinatorial-methods

**Front:**
Compare when to use permutations versus combinations in combinatorial probability problems with concrete examples.

**Hint:**
Keywords like "arranged in a line" vs "selected or drawn simultaneously".

**Solution:**
**Answer:**
1. **Permutations** are used when arrangement, seating order, or word creation matters (e.g., forming telephone numbers or arranging letters in `PEACE`).
2. **Combinations** are used when objects are chosen simultaneously, forming committees, or drawing card hands where internal order is irrelevant.

---

## Card 18
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [probability, impossible-sure, events]
- **Source:** lesson-intro

**Front:**
Define an impossible event and a sure event in probability, and give their exact probability values.

**Hint:**
Empty set versus entire sample space.

**Solution:**
**Answer:**
1. An **impossible event** corresponds to the empty set ($\phi$), meaning it can never occur; its probability is $P(\phi) = 0$.
2. A **sure event** corresponds to the entire sample space ($S$), meaning it is guaranteed to occur; its probability is $P(S) = 1$.

---

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [venn-diagram, mutually-exclusive, probability]
- **Source:** lesson-intro

**Front:**
How does a Venn diagram visually demonstrate mutually exclusive events $A$ and $B$?

**Hint:**
Overlap region between two circles.

**Solution:**
**Answer:**
1. In a Venn diagram, mutually exclusive events $A$ and $B$ are represented by **non-intersecting (disjoint) circles**.
2. Their intersection area is empty ($A \cap B = \phi$), visually confirming that they cannot occur simultaneously.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [quiz, practice, combinatorial-probability]
- **Source:** quiz-adaptation

**Front:**
From a group of $10$ persons consisting of $5$ lawyers, $3$ doctors, and $2$ engineers, four persons are selected at random. What is the probability that the selection contains at least one person from each category? (Adapted from chapter quiz)

**Hint:**
Sum the combinations for cases (2,1,1), (1,2,1), and (1,1,2) divided by ${}^{10}C_4$.

**Solution:**
**Answer:**
1. Total ways to select 4 persons from 10 is ${}^{10}C_4 = 210$.
2. Favorable selections containing at least one of each category total $60 + 30 + 15 = 105$ ways.
3. The required probability is $\frac{105}{210} = \frac{1}{2}$.
