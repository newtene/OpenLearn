---
deckId: "jee-mathematics-permutation-combination-grouping-and-distribution-deck-01"
lessonId: "jee-mathematics-permutation-combination-grouping-and-distribution"
title: "Division into Groups and Distribution Deck 1"
subject: "Mathematics"
chapter: "Permutation Combination"
description: "Core principles of grouping distinct objects into unequal and equal unlabelled sets, multinomial coefficients, and distribution among distinct recipients."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [grouping, distribution, fundamentals]
- **Source:** public/openlearn/content/jee/mathematics/permutation-combination/grouping-and-distribution.md

**Front:** What is the fundamental distinction between "grouping" (forming partitions) and "distribution" in combinatorics?

**Hint:** Think about whether the resulting collections of items have labels, names, or distinct recipients attached to them.

**Solution:**
**Answer:** Grouping refers to dividing a set of distinct objects into unlabelled subsets or partitions where order among groups of the same size does not matter. Distribution involves assigning those formed groups to distinct recipients, named entities, or labelled positions.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [unequal-groups, multinomial, combinations]
- **Source:** public/openlearn/content/jee/mathematics/permutation-combination/grouping-and-distribution.md

**Front:** What is the formula for dividing $(m + n)$ distinct objects into two unequal groups of sizes $m$ and $n$ ($m \neq n$)?

**Hint:** Consider selecting the first group of size $m$ from $(m+n)$ elements using a standard combination coefficient.

**Solution:**
**Answer:** The number of ways is given by:
$${}^{m+n}C_m = \frac{(m+n)!}{m! \, n!}$$
No division by $2!$ is needed because $m \neq n$ ensures the two groups can never be confused.

---

## Card 3
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [equal-groups, overcounting, partition]
- **Source:** public/openlearn/content/jee/mathematics/permutation-combination/grouping-and-distribution.md

**Front:** Why must we divide by $2!$ when dividing $2n$ distinct objects into **two equal groups** of size $n$?

**Hint:** Trace what happens if you form Team A (selection) and Team B (rejection) when both groups have the exact same size $n$.

**Solution:**
**Answer:** 
1. Blindly selecting $n$ objects gives ${}^{2n}C_n = \frac{(2n)!}{n! \, n!}$, which treats the two groups as ordered (Team A selected, Team B rejected).
2. Swapping the selected and rejected groups yields the exact same pair of unlabelled groups.
3. Every unlabelled partition is thus counted twice, so dividing by $2!$ corrects this overcounting to give $\frac{(2n)!}{(n!)^2 \, 2!}$.

---

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [equal-groups, multinomial, formula]
- **Source:** public/openlearn/content/jee/mathematics/permutation-combination/grouping-and-distribution.md

**Front:** State the general formula to divide $3n$ distinct objects into **three equal groups** of size $n$ (unlabelled).

**Hint:** Start with sequential selections and adjust for the number of ways 3 identical-sized groups can be permuted.

**Solution:**
**Answer:** The number of ways to form three equal unlabelled groups of size $n$ is:
$$\frac{(3n)!}{(n!)^3 \, 3!}$$
The factor of $3!$ in the denominator removes the duplicate counting of the 3 identical-sized groups.

---

## Card 5
- **Type:** application
- **Difficulty:** easy
- **Tags:** [worked-example, unequal-groups]
- **Source:** public/openlearn/content/jee/mathematics/permutation-combination/grouping-and-distribution.md

**Front:** In how many ways can 10 children be divided into two groups of 4 and 6 children?

**Hint:** Check whether the two group sizes are equal or unequal before applying the formula.

**Solution:**
**Answer:** 
1. The group sizes are $m = 4$ and $n = 6$, which are unequal ($m \neq n$).
2. Use the unequal-groups formula:
$$\text{Ways} = \frac{10!}{4! \, 6!} = \frac{10 \times 9 \times 8 \times 7}{4 \times 3 \times 2 \times 1} = 210$$

---

## Card 6
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [grouping, distribution, labelled-vs-unlabelled]
- **Source:** public/openlearn/content/jee/mathematics/permutation-combination/grouping-and-distribution.md

**Front:** How does the formula for dividing $2n$ distinct items into two equal groups change if the two groups are to be distributed among **two distinct persons**?

**Hint:** Think about what happens to the $2!$ denominator when you account for giving the groups to named recipients.

**Solution:**
**Answer:** 
1. Unlabelled groups of size $n$: $\frac{(2n)!}{(n!)^2 \, 2!}$.
2. Distributing to 2 distinct persons multiplies the unlabelled grouping by $2!$:
$$\frac{(2n)!}{(n!)^2 \, 2!} \times 2! = \frac{(2n)!}{(n!)^2}$$
The $2!$ cancels out because assigning named recipients makes the order of the two groups matter.

---

## Card 7
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [assets, visualization, partition]
- **Source:** public/openlearn/content/jee/mathematics/permutation-combination/grouping-and-distribution.md

**Asset:** assets/set-partition.webp

**Front:** What visual concept does the diagram in `assets/set-partition.webp` illustrate regarding combinatorics?

**Hint:** Look at how a single universal set is sliced into non-overlapping smaller subsets.

**Solution:**
**Answer:** The diagram illustrates the disjoint partitioning (grouping) of a set of distinct elements into smaller, mutually exclusive subsets without leaving any elements unassigned.

---

## Card 8
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, equal-groups, factorials]
- **Source:** public/openlearn/content/jee/mathematics/permutation-combination/grouping-and-distribution.md

**Front:** **JEE Trap:** A student writes $\frac{10!}{4! \, 4! \, 2!}$ to divide 10 objects into groups of sizes 4, 4, and 2. Is this correct? Why or why not?

**Hint:** Check whether all group size repetitions are properly accounted for in the denominator.

**Solution:**
**Answer:** No, it is incorrect. There are **two** groups of size 4. Therefore, their internal permutation $2!$ must be divided in the denominator. The correct expression is:
$$\frac{10!}{4! \, 4! \, 2! \, 2!}$$
Missing the second $2!$ leads to double-counting the two equal-sized groups.

---

## Card 9
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [multinomial, distribution, distinct-recipients]
- **Source:** public/openlearn/content/jee/mathematics/permutation-combination/grouping-and-distribution.md

**Front:** What is the formula for distributing $m$ **different** (distinct) toys among $n$ **distinct** children, where every child may receive any number of toys?

**Hint:** Analyze the independent choices available to each individual toy.

**Solution:**
**Answer:** The total number of ways is:
$$n^m$$
Each of the $m$ distinct toys independently has $n$ choices of recipient. (Do not confuse this with $m^n$).

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [toys-distribution, exponents, worked-example]
- **Source:** public/openlearn/content/jee/mathematics/permutation-combination/grouping-and-distribution.md

**Front:** In how many ways can 5 different toys be distributed among 3 children if any child can receive zero, some, or all of the toys?

**Hint:** Apply the $n^m$ rule where $m$ is the number of distinct objects and $n$ is the number of recipients.

**Solution:**
**Answer:** 
1. Here $m = 5$ (different toys) and $n = 3$ (children).
2. Using the formula $n^m$:
$$\text{Total ways} = 3^5 = 243$$

---

## Card 11
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [three-equal-group, derivation, overcounting]
- **Source:** public/openlearn/content/jee/mathematics/permutation-combination/grouping-and-distribution.md

**Front:** Derive why dividing $3n$ distinct objects into 3 equal groups of size $n$ requires dividing by $3!$.

**Hint:** Consider how many times an unlabelled partition of 3 equal groups is generated when selecting them sequentially as first, second, and third groups.

**Solution:**
**Answer:** 
1. Sequential selection gives $\frac{(3n)!}{(n!)^3}$, treating the 3 group slots as distinct positions (Group 1, Group 2, Group 3).
2. Since the 3 groups have identical size $n$, any specific collection of 3 subsets can be ordered among the 3 slots in $3!$ ways.
3. Dividing by $3!$ removes this permutation redundancy, yielding $\frac{(3n)!}{(n!)^3 \, 3!}$.

---

## Card 12
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [card-deck, playing-cards, fundamentals]
- **Source:** public/openlearn/content/jee/mathematics/permutation-combination/grouping-and-distribution.md

**Front:** What is the structure of a standard 52-card playing deck in terms of suits, ranks, and total cards?

**Hint:** Recall the standard deck composition taught in probability and combinatorics problems.

**Solution:**
**Answer:** A standard deck has 52 cards divided equally into 4 suits (Spades, Hearts, Diamonds, Clubs) of 13 cards each. Each suit contains ranks: Ace, 2, 3, 4, 5, 6, 7, 8, 9, 10, Jack, Queen, King.

---

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [card-dealing, equal-sets, playing-cards]
- **Source:** public/openlearn/content/jee/mathematics/permutation-combination/grouping-and-distribution.md

**Front:** In how many ways can a pack of 52 cards be divided **equally into four unlabelled sets** (hands)?

**Hint:** Use the equal-group formula with $3n = 52$ where $n = 13$ and $k = 4$ groups.

**Solution:**
**Answer:** 
1. We have 52 distinct cards divided into 4 equal sets of 13 cards.
2. The unlabelled grouping formula gives:
$$\frac{52!}{(13!)^4 \, 4!}$$

---

## Card 14
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [card-dealing, players-vs-sets]
- **Source:** public/openlearn/content/jee/mathematics/permutation-combination/grouping-and-distribution.md

**Front:** How does the number of ways to divide 52 cards into 4 unlabelled sets of 13 differ from distributing them among **4 distinct players**?

**Hint:** Think about whether the 4 hands are given to named bridge players.

**Solution:**
**Answer:** 
1. Unlabelled sets: $\frac{52!}{(13!)^4 \, 4!}$.
2. Distributing to 4 distinct players multiplies by $4!$:
$$\frac{52!}{(13!)^4 \, 4!} \times 4! = \frac{52!}{(13!)^4}$$
For distinct players, the $4!$ cancels out because each hand is assigned to a specific player.

---

## Card 15
- **Type:** application
- **Difficulty:** hard
- **Tags:** [card-problem, restricted-distribution, aces]
- **Source:** public/openlearn/content/jee/mathematics/permutation-combination/grouping-and-distribution.md

**Front:** Set up the expression for dividing 52 cards equally among 4 players such that **each player gets exactly one Ace**.

**Hint:** Separate the 4 Aces from the 48 non-Ace cards, group the 48 cards first, then distribute the Aces.

**Solution:**
**Answer:** 
1. Group the 48 non-Ace cards into 4 equal groups of 12: $\frac{48!}{(12!)^4 \, 4!}$.
2. Distribute 1 Ace to each of the 4 groups in $4!$ ways.
3. Assign the 4 completed hands to the 4 players in $4!$ ways:
$$\text{Total ways} = \frac{48!}{(12!)^4 \, 4!} \times 4! \times 4! = \frac{48!}{(12!)^4} \times 4!$$

---

## Card 16
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, player-assignment]
- **Source:** public/openlearn/content/jee/mathematics/permutation-combination/grouping-and-distribution.md

**Front:** **JEE Trap:** A student calculates $\frac{52!}{(13!)^4 \, 4!}$ as the number of ways to deal 52 cards to 4 bridge players. Why is this a trap?

**Hint:** Remember whether bridge players are distinct named individuals or anonymous slots.

**Solution:**
**Answer:** Bridge players are distinct, named individuals (Player A, B, C, D). When hands are dealt to distinct players, the order in which players receive the hands matters. Dividing by $4!$ is only for unlabelled sets; for named players, the correct count is $\frac{52!}{(13!)^4}$.

---

## Card 17
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [general-grouping, multinomial-coefficient]
- **Source:** public/openlearn/content/jee/mathematics/permutation-combination/grouping-and-distribution.md

**Front:** Write the general formula for dividing $(n_1 + n_2 + \dots + n_k)$ distinct objects into $k$ unlabelled groups of sizes $n_1, n_2, \dots, n_k$, where $p$ of these group sizes are equal to $s$.

**Hint:** Start with the multinomial coefficient and divide by the factorial of the frequency of each repeated size.

**Solution:**
**Answer:** 
$$\frac{(n_1 + n_2 + \dots + n_k)!}{n_1! \, n_2! \dots n_k! \times p!}$$
where $p!$ divides out the permutations of the $p$ groups that share the exact same size $s$.

---

## Card 18
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [unequal-groups, alternative-derivation]
- **Source:** public/openlearn/content/jee/mathematics/permutation-combination/grouping-and-distribution.md

**Front:** Prove that dividing 10 objects into sizes $(2, 3, 5)$ via two successive partitions ($\frac{10!}{2!8!} \times \frac{8!}{3!5!}$) yields the standard multinomial formula $\frac{10!}{2! \, 3! \, 5!}$.

**Hint:** Expand the factorials in both terms and cancel common terms.

**Solution:**
**Answer:** 
1. First partition into sizes 2 and 8: $\frac{10!}{2! \, 8!}$.
2. Partition the remaining 8 into sizes 3 and 5: $\frac{8!}{3! \, 5!}$.
3. Multiply them:
$$\frac{10!}{2! \, 8!} \times \frac{8!}{3! \, 5!} = \frac{10!}{2! \, 3! \, 5!}$$
The $8!$ terms cancel out cleanly.

---

## Card 19
- **Type:** application
- **Difficulty:** hard
- **Tags:** [taxis-problem, seats, worked-example]
- **Source:** public/openlearn/content/jee/mathematics/permutation-combination/grouping-and-distribution.md

**Front:** Find the number of ways to seat 8 persons in 3 different taxis, each having 3 numbered seats, if internal seat arrangements within each taxi matter.

**Hint:** Determine the passenger size split across the 3 taxis first, then account for interior seat permutations.

**Solution:**
**Answer:** 
1. The only valid passenger split for 8 persons across 3 taxis of capacity 3 is $(2, 3, 3)$.
2. Grouping and assigning to 3 taxis: $\left(\frac{8!}{2! \, 3! \, 3! \, 2!}\right) \times 3!$.
3. Arranging passengers in the numbered seats of each taxi multiplies by $3! \times 3! \times 3!$.
4. Simplifying gives $9!$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-adapter, self-test]
- **Source:** public/openlearn/content/jee/mathematics/permutation-combination/grouping-and-distribution.quiz.json

**Front:** A committee of 10 persons is to be divided into 3 unlabelled groups of sizes 4, 4, and 2. Which expression gives the exact number of ways?

**Hint:** Check the equal group size frequency and apply the appropriate factorial divisor.

**Solution:**
**Answer:** 
$$\frac{10!}{(4!)^2 \, 2! \, 2!}$$
(Since two groups have size 4, we divide $\frac{10!}{4!4!2!}$ by $2!$).
