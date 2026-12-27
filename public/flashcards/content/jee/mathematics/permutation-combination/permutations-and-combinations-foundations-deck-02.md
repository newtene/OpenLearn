---
deckId: "jee-mathematics-permutation-combination-permutations-and-combinations-foundations-deck-02"
lessonId: "jee-mathematics-permutation-combination-permutations-and-combinations-foundations"
title: "Permutations and Combinations Foundations Deck 2"
subject: "Mathematics"
chapter: "Permutation Combination"
description: "Combinations, binomial coefficients, properties of nCr, Pascal's identity, and playing card combinatorics."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [combination, selection, committee]
- **Source:** Permutations and Combinations Foundations Notes

**Front:** Define a combination (selection) in mathematics and give two practical examples where order does not matter.
**Hint:** Think about selecting committee members or forming geometric shapes from points.
**Solution:**
**Answer:** 
1. Definition: A combination is a selection of one or more things out of $n$ available items where the order of occurrence is not important.
2. Examples: Selecting a cricket team of 11 from 16 players; choosing 3 points to form a triangle (where triangle $ABC$ equals triangle $BAC$).

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [combination, formula, nCr]
- **Source:** Permutations and Combinations Foundations Notes

**Front:** State the formula for the number of combinations of $n$ distinct things taken $r$ at a time ($^nC_r$), where $0 \le r \le n$.
**Hint:** Relate permutations ($^nP_r$) to combinations by dividing out the arrangement factor ($r!$).
**Solution:**
**Answer:** 
1. Formula: $^nC_r = \frac{n!}{r!(n-r)!} = \frac{^nP_r}{r!}$.
2. Explanation: Since each combination of $r$ objects can be arranged in $r!$ ways to form permutations, dividing the permutation count by $r!$ yields the number of unique combinations.

## Card 3
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [combination, proof, relation]
- **Source:** Permutations and Combinations Foundations Notes

**Front:** Derive the formula $^nC_r = \frac{^nP_r}{r!}$ using the principle of equivalent counting.
**Hint:** Let $x$ be the number of combinations of $n$ items taken $r$ at a time. How many ways can each selection be permuted?
**Solution:**
**Answer:** 
1. Let $x = {}^nC_r$ be the number of ways to select $r$ items from $n$.
2. For each selection of $r$ items, the items can be arranged among themselves in $r!$ ways.
3. Thus, the total permutations of $n$ items taken $r$ at a time is $x \times r! = {}^nP_r$, giving $x = \frac{^nP_r}{r!}$.

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [combination, properties, boundary]
- **Source:** Permutations and Combinations Foundations Notes

**Front:** State the boundary values of $^nC_r$ for $^nC_0$, $^nC_1$, and $^nC_n$, and give their intuitive meanings.
**Hint:** Think about how many ways you can choose 0 items, 1 item, or all $n$ items from a set of $n$.
**Solution:**
**Answer:** 
1. Formulas: $^nC_0 = 1$, $^nC_1 = n$, $^nC_n = 1$.
2. Intuition: 1 way to select nothing; $n$ ways to select a single item; 1 way to select the entire set.

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [combination, complementary-property, symmetry]
- **Source:** Permutations and Combinations Foundations Notes

**Front:** State the complementary property of combinations ($^nC_r = ?$) and explain its combinatorial logic.
**Hint:** Selecting $r$ items out of $n$ leaves how many items behind?
**Solution:**
**Answer:** 
1. Property: $^nC_r = {}^nC_{n-r}$.
2. Logic: Selecting $r$ objects to keep is identical to selecting $(n-r)$ objects to reject or leave behind.

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [combination, equality-property, indices]
- **Source:** Permutations and Combinations Foundations Notes

**Front:** State the condition for the equality of two combinations, $^nC_x = {}^nC_y$.
**Hint:** Two combinations with the same upper index $n$ are equal when they select the same number of items or complementary numbers.
**Solution:**
**Answer:** 
1. Condition: If $^nC_x = {}^nC_y$, then either $x = y$ or $x + y = n$.
2. Explanation: By symmetry ($^nC_x = {}^nC_{n-x}$), $y$ can either equal $x$ or equal its complement $n-x$.

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [combination, absorption-identity, reduction]
- **Source:** Permutations and Combinations Foundations Notes

**Front:** State the absorption / reduction identity relating $^nC_r$ to ${}^{n-1}C_{r-1}$ for $r \ge 1$.
**Hint:** Factor out $\frac{n}{r}$ from the factorial expression.
**Solution:**
**Answer:** 
1. Identity: $^nC_r = \frac{n}{r} \cdot {}^{n-1}C_{r-1}$.
2. Usage: Helpful for simplifying products involving binomial coefficients and indices.

## Card 8
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [combination, pascals-identity, recurrence]
- **Source:** Permutations and Combinations Foundations Notes

**Front:** State Pascal's Identity for binomial coefficients ($^nC_r + {}^nC_{r-1} = ?$).
**Hint:** Combining two adjacent combinations of $n$ items gives a combination of how many items?
**Solution:**
**Answer:** 
1. Identity: $^nC_r + {}^nC_{r-1} = {}^{n+1}C_r$ for $1 \le r \le n$.
2. Application: Forms the algebraic basis of Pascal's Triangle and telescoping coefficient sums.

## Card 9
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [combination, proof, pascals-identity]
- **Source:** Permutations and Combinations Foundations Notes

**Front:** Prove Pascal's Identity algebraically: $^nC_r + {}^nC_{r-1} = {}^{n+1}C_r$.
**Hint:** Expand both terms using $\frac{n!}{r!(n-r)!}$, factor out $\frac{n!}{(r-1)!(n-r)!}$, and simplify.
**Solution:**
**Answer:** 
1. LHS $= \frac{n!}{r!(n-r)!} + \frac{n!}{(r-1)!(n-r+1)!}$.
2. Factor out $\frac{n!}{(r-1)!(n-r)!} \left[ \frac{1}{r} + \frac{1}{n-r+1} \right]$.
3. Combine inside: $\frac{n+1}{r(n-r+1)}$, yielding $\frac{(n+1)!}{r!(n+1-r)!} = {}^{n+1}C_r$.

## Card 10
- **Type:** application
- **Difficulty:** easy
- **Tags:** [combination, evaluation, numerical]
- **Source:** Permutations and Combinations Foundations Notes

**Front:** Evaluate $^{10}C_2$ and $^{10}C_3$.
**Hint:** Use $\frac{10 \times 9}{2}$ and $\frac{10 \times 9 \times 8}{6}$.
**Solution:**
**Answer:** 
1. $^{10}C_2 = \frac{10 \times 9}{2 \times 1} = 45$.
2. $^{10}C_3 = \frac{10 \times 9 \times 8}{3 \times 2 \times 1} = 120$.

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [combination, symmetry, simplification]
- **Source:** Permutations and Combinations Foundations Notes

**Front:** Evaluate $^{52}C_{15} + {}^{52}C_{36}$ as a single binomial coefficient.
**Hint:** Use the complementary property $^nC_r = {}^nC_{n-r}$ on the first term first.
**Solution:**
**Answer:** 
1. Convert $^{52}C_{15}$ using symmetry: $^{52}C_{15} = {}^{52}C_{52-15} = {}^{52}C_{37}$.
2. Apply Pascal's identity: $^{52}C_{37} + {}^{52}C_{36} = {}^{53}C_{37}$.

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [playing-cards, suits, deck-structure]
- **Source:** Permutations and Combinations Foundations Notes

**Front:** Describe the structure of a standard 52-card playing deck in terms of suits, colors, and ranks.
**Hint:** How many suits are there, what are their colors, and how many cards are in each suit?
**Solution:**
**Answer:** 
1. Suits: 4 suits (Spades $\spadesuit$, Clubs $\clubsuit$, Hearts $\heartsuit$, Diamonds $\diamondsuit$), 13 cards each.
2. Colors: 2 black suits (Spades, Clubs, 26 cards) and 2 red suits (Hearts, Diamonds, 26 cards).

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [playing-cards, face-cards, counting]
- **Source:** Permutations and Combinations Foundations Notes

**Front:** How many face cards and how many Aces are there in a standard 52-card deck?
**Hint:** Face cards include Kings, Queens, and Jacks. Are Aces face cards?
**Solution:**
**Answer:** 
1. Face (court) cards: 3 per suit ($K, Q, J$) $\times 4$ suits = 12 face cards.
2. Aces: 1 per suit $\times 4$ suits = 4 Aces (Aces are not counted as face cards).

## Card 14
- **Type:** application
- **Difficulty:** medium
- **Tags:** [playing-cards, combination, selection]
- **Source:** Permutations and Combinations Foundations Notes

**Front:** In how many ways can you select 3 cards from a 52-card deck such that all 3 are face cards of the same rank (e.g., three Kings)?
**Hint:** First choose 1 of the 3 face-card ranks ($K, Q, J$), then choose 3 out of the 4 cards of that rank.
**Solution:**
**Answer:** 
1. Choose 1 rank out of 3 ($K, Q, J$) in $^3C_1 = 3$ ways.
2. Choose 3 cards out of the 4 available for that rank in $^4C_3 = 4$ ways.
3. Total ways: $3 \times 4 = 12$.

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [permutation, combination, relationship]
- **Source:** Permutations and Combinations Foundations Notes

**Front:** Compare $^nP_r$ and $^nC_r$ by stating their algebraic relationship and combinatorial interpretation.
**Hint:** How many steps are involved in forming an ordered arrangement versus an unordered selection?
**Solution:**
**Answer:** 
1. Relationship: $^nP_r = {}^nC_r \times r!$.
2. Interpretation: A permutation is a two-step process: first **select** $r$ items ($^nC_r$), then **arrange** them ($r!$).

## Card 16
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [combination, equation-solving, index-check]
- **Source:** Permutations and Combinations Foundations Notes

**Front:** If $^{15}C_{3r} = {}^{15}C_{r+3}$, find all valid integer values of $r$.
**Hint:** Use the equality property $^nC_x = {}^nC_y \implies x = y$ or $x + y = n$, and check domain constraints.
**Solution:**
**Answer:** 
1. Case 1: $3r = r + 3 \implies 2r = 3 \implies r = 1.5$ (reject, must be integer).
2. Case 2: $3r + (r + 3) = 15 \implies 4r = 12 \implies r = 3$.
3. Valid solution: $r = 3$ (satisfies $0 \le 3r, r+3 \le 15$).

## Card 17
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [combination, pascals-triangle, visualization]
- **Source:** Permutations and Combinations Foundations Notes
- **Asset:** content/jee/mathematics/binomial-theorem/assets/pascals-triangle.webp

**Front:** Referring to Pascal's triangle shown in `content/jee/mathematics/binomial-theorem/assets/pascals-triangle.webp`, how is any entry in row $n$ related to the two entries in row $n-1$ directly above it?
**Hint:** This graphical property mirrors Pascal's algebraic identity $^nC_r + {}^nC_{r-1} = {}^{n+1}C_r$.
**Solution:**
**Answer:** 
1. Each entry in row $n$ equals the sum of the two adjacent entries immediately above it in row $n-1$.
2. For example, $^3C_1 + {}^3C_2 = 3 + 3 = 6 = {}^4C_2$.

## Card 18
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [combination, summation, pascals-identity]
- **Source:** Permutations and Combinations Foundations Notes

**Front:** Evaluate the sum $^{20}C_5 + {}^{20}C_4 + {}^{21}C_6$ using Pascal's identity.
**Hint:** Combine $^{20}C_5 + {}^{20}C_4$ first.
**Solution:**
**Answer:** 
1. Combine $^{20}C_5 + {}^{20}C_4 = {}^{21}C_5$ (by Pascal's identity).
2. Add the remaining term: ${}^{21}C_5 + {}^{21}C_6 = {}^{22}C_6$.

## Card 19
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [combination, committee, selection]
- **Source:** Permutations and Combinations Foundations Notes

**Front:** In how many ways can a committee of 4 people be selected from 7 people?
**Hint:** Use $^nC_r$ where $n=7$ and $r=4$ (order does not matter).
**Solution:**
**Answer:** 
1. Formula: $^7C_4 = {}^7C_3$.
2. Calculation: $\frac{7 \times 6 \times 5}{3 \times 2 \times 1} = 35$ ways.

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [combination, telescoping-sum, pascals-identity]
- **Source:** Permutations and Combinations Foundations Notes

**Front:** Evaluate the telescoping sum $^rC_r + {}^{r+1}C_r + {}^{r+2}C_r + \dots + {}^nC_r$.
**Hint:** Replace $^rC_r$ with ${}^{r+1}C_{r+1}$ and apply Pascal's identity repeatedly.
**Solution:**
**Answer:** 
1. Replace $^rC_r = 1 = {}^{r+1}C_{r+1}$.
2. Iteratively combine using Pascal's identity: ${}^{r+1}C_{r+1} + {}^{r+1}C_r = {}^{r+2}C_{r+1}$, and so on.
3. Final result: ${}^{n+1}C_{r+1}$ (or ${}^{n+1}C_{n-r}$).
