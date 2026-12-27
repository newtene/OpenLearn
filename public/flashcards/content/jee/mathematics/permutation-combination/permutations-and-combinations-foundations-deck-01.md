---
deckId: "jee-mathematics-permutation-combination-permutations-and-combinations-foundations-deck-01"
lessonId: "jee-mathematics-permutation-combination-permutations-and-combinations-foundations"
title: "Permutations and Combinations Foundations Deck 1"
subject: "Mathematics"
chapter: "Permutation Combination"
description: "Foundational concepts, fundamental principles of counting, factorial properties, and permutations of distinct objects."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [permutation, combination, counting]
- **Source:** Permutations and Combinations Foundations Notes

**Front:** What is the fundamental difference in core meaning and order requirement between a permutation and a combination?
**Hint:** Think about whether swapping elements creates a distinct outcome or leaves it identical.
**Solution:**
**Answer:** 
1. Core meaning: A permutation is an arrangement in a definite order, whereas a combination is a selection or collection of items without regard to order.
2. Order requirement: In permutations, order matters ($AB \neq BA$). In combinations, order does not matter ($AB = BA$).

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [factorial, notation, number-theory]
- **Source:** Permutations and Combinations Foundations Notes

**Front:** Define factorial notation ($n!$) for any natural number $n$, and explain how $0!$ is derived from the recursive relation.
**Hint:** Consider the recursive property $n! = n(n-1)!$ evaluated at $n = 1$.
**Solution:**
**Answer:** 
1. Definition: $n!$ is the continued product of the first $n$ natural numbers, $n! = n(n-1)(n-2)\cdots 3 \times 2 \times 1$.
2. Derivation of $0!$: Using the recursive relation $n! = n(n-1)!$, substituting $n = 1$ gives $1! = 1 \times 0!$, which implies $0! = 1$.

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [counting, multiplication-principle, addition-principle]
- **Source:** Permutations and Combinations Foundations Notes

**Front:** State the Fundamental Principle of Counting (Multiplication and Addition Principles).
**Hint:** One principle involves sequential independent choices (product), while the other involves mutually exclusive alternatives (sum).
**Solution:**
**Answer:** 
1. Multiplication Principle: If an event $E$ occurs in $m$ ways and a second event $F$ occurs in $n$ ways independently, both occur in $m \times n$ ways.
2. Addition Principle: If event $E$ occurs in $m$ ways and $F$ in $n$ ways, and both cannot occur simultaneously, then $E$ or $F$ occurs in $m + n$ ways.

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [permutation, distinct-objects, theorem]
- **Source:** Permutations and Combinations Foundations Notes

**Front:** What is the formula for the number of permutations of $n$ distinct objects taken all at a time ($^nP_n$)?
**Hint:** Think of filling $n$ distinct positions sequentially using the multiplication principle.
**Solution:**
**Answer:** 
1. Formula: $^nP_n = n!$.
2. Explanation: The first position can be filled in $n$ ways, the second in $(n-1)$ ways, down to the last position in $1$ way, giving $n \times (n-1) \times \cdots \times 1 = n!$.

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [permutation, partial-permutation, formula]
- **Source:** Permutations and Combinations Foundations Notes

**Front:** State the general formula for the number of permutations of $n$ distinct objects taken $r$ at a time ($^nP_r$), where $0 \le r \le n$.
**Hint:** Consider filling $r$ successive places from $n$ distinct items and multiplying/dividing by $(n-r)!$.
**Solution:**
**Answer:** 
1. Formula: $^nP_r = \frac{n!}{(n-r)!}$.
2. Explanation: This represents arranging $r$ items chosen from $n$ distinct objects where order matters, equivalent to a product of $r$ decreasing factors starting from $n$.

## Card 6
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [permutation, proof, factorial]
- **Source:** Permutations and Combinations Foundations Notes

**Front:** Derive the formula $^nP_r = \frac{n!}{(n-r)!}$ using slot-filling and factorial cancellation.
**Hint:** Write down the number of choices for each of the $r$ places and multiply them together.
**Solution:**
**Answer:** 
1. Place 1 has $n$ choices, place 2 has $(n-1)$ choices, ..., place $r$ has $(n - r + 1)$ choices.
2. The product is $n(n-1)\cdots(n-r+1)$.
3. Multiplying and dividing by $(n-r)!$ yields $\frac{n(n-1)\cdots(n-r+1)(n-r)!}{(n-r)!} = \frac{n!}{(n-r)!}$.

## Card 7
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [permutation, proof, tree-diagram]
- **Source:** Permutations and Combinations Foundations Notes

**Front:** Explain the combinatorial logic behind $^nP_n = n!$ using a decision tree for 3 distinct items $\{A, B, C\}$.
**Hint:** Count the branches at each successive level of selection.
**Solution:**
**Answer:** 
1. Level 1: Choose the first item in $3$ ways ($A$, $B$, or $C$).
2. Level 2: For each branch, choose the second item from the remaining $2$ items.
3. Level 3: Choose the final remaining item in $1$ way.
4. Total leaves = $3 \times 2 \times 1 = 3! = 6$.

## Card 8
- **Type:** application
- **Difficulty:** easy
- **Tags:** [permutation, word-formation, distinct-letters]
- **Source:** Permutations and Combinations Foundations Notes

**Front:** Find the number of 10-letter words (with or without meaning) that can be formed using all letters of the word `GANESHPURI`.
**Hint:** Check whether all 10 letters are distinct and apply the all-objects permutation theorem.
**Solution:**
**Answer:** 
1. Count letters in `GANESHPURI`: 10 distinct letters (G, A, N, E, S, H, P, U, R, I).
2. Since all letters are distinct and used all at a time, apply $^nP_n = n!$.
3. Answer: $^{10}P_{10} = 10! = 3628800$.

## Card 9
- **Type:** application
- **Difficulty:** easy
- **Tags:** [permutation, seating-arrangement, chairs]
- **Source:** Permutations and Combinations Foundations Notes

**Front:** In how many ways can 5 persons be made to occupy 3 different chairs?
**Hint:** Use the partial permutation formula $^nP_r$ with $n=5$ and $r=3$.
**Solution:**
**Answer:** 
1. Total persons $n = 5$, chairs to fill $r = 3$.
2. Order matters because chairs are different.
3. Calculation: $^5P_3 = 5 \times 4 \times 3 = 60$.

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [permutation, prize-distribution, ranking]
- **Source:** Permutations and Combinations Foundations Notes

**Front:** In how many ways can the first three prizes ($P_1, P_2, P_3$) be distributed among 7 athletes?
**Hint:** Prizes are distinct (1st $\neq$ 2nd $\neq$ 3rd), so order matters.
**Solution:**
**Answer:** 
1. Total athletes $n = 7$, distinct prizes $r = 3$.
2. Slot method: 7 choices for 1st, 6 for 2nd, 5 for 3rd.
3. Calculation: $^7P_3 = 7 \times 6 \times 5 = 210$.

## Card 11
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [permutation, combination, object-convention]
- **Source:** Permutations and Combinations Foundations Notes

**Front:** Compare the object convention for God-made (natural) versus man-made things in counting problems.
**Hint:** Consider how people, athletes, and flowers are treated compared to chairs or balls.
**Solution:**
**Answer:** 
1. God-made (natural) things (e.g., people, athletes, flowers, letters) are treated as distinct (different) by default.
2. Man-made things (e.g., chairs, balls, prizes) must be explicitly specified as alike or distinct in the problem statement.

## Card 12
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [permutation, combination, keywords]
- **Source:** Permutations and Combinations Foundations Notes

**Front:** Contrast the typical problem keywords that signal a permutation versus a combination.
**Hint:** Look for arrangement/order words versus selection/grouping words.
**Solution:**
**Answer:** 
1. Permutation keywords: Arrange, order, rank, number plate, seating, prizes, schedule.
2. Combination keywords: Select, choose, group, team, committee, subset, geometry (triangles/lines from points).

## Card 13
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [permutation, domain-check, quadratic-equation]
- **Source:** Permutations and Combinations Foundations Notes

**Front:** Solve $5 \, {}^4P_r = 6 \, {}^5P_{r-1}$ for $r$, and explain why $r=8$ must be rejected.
**Hint:** Expand using factorials and check the domain restriction $0 \le r \le 4$ for $^4P_r$.
**Solution:**
**Answer:** 
1. Equation simplifies to $(6-r)(5-r) = 6 \implies r^2 - 11r + 24 = 0 \implies (r-8)(r-3) = 0$.
2. Roots are $r = 3$ and $r = 8$.
3. Domain check: $^4P_r$ requires $r \le 4$, so $r = 8$ is invalid. Only $r = 3$ is valid.

## Card 14
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [factorial, negative-numbers, undefined]
- **Source:** Permutations and Combinations Foundations Notes

**Front:** Why are factorials of negative integers undefined, and what is the exact value of $0!$?
**Hint:** Use the backward recurrence relation $(n-1)! = \frac{n!}{n}$ with $n=0$.
**Solution:**
**Answer:** 
1. Value of $0!$: Equals $1$ (derived from $1! = 1 \times 0!$).
2. Negative factorials: Using $(n-1)! = \frac{n!}{n}$, substituting $n=0$ gives $(-1)! = \frac{0!}{0}$, which involves division by zero and is undefined.

## Card 15
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [permutation, tree-diagram, visualization]
- **Source:** Permutations and Combinations Foundations Notes
- **Asset:** assets/permutation-tree-abc.webp

**Front:** Referring to the decision tree for arranging 3 distinct items ($A, B, C$) shown in `assets/permutation-tree-abc.webp`, what does each path represent?
**Hint:** Each branch level corresponds to filling a specific position in the arrangement.
**Solution:**
**Answer:** 
1. Each complete path from root to leaf represents one unique ordered arrangement (permutation) of the 3 items.
2. There are 3 branches at the root, 2 sub-branches each, and 1 leaf each, totaling $3 \times 2 \times 1 = 6$ permutations.

## Card 16
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [permutation, practice, evaluation]
- **Source:** Permutations and Combinations Foundations Notes

**Front:** In how many ways can 5 persons be seated in 5 different chairs?
**Hint:** Use $^nP_n = n!$ with $n=5$.
**Solution:**
**Answer:** 
1. Number of persons $n = 5$ and chairs $n = 5$.
2. Calculation: $^5P_5 = 5! = 120$ ways.

## Card 17
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [permutation, special-values, formula]
- **Source:** Permutations and Combinations Foundations Notes

**Front:** What are the values of $^nP_0$ and $^nP_1$ for any positive integer $n$?
**Hint:** Apply the formula $\frac{n!}{(n-r)!}$ with $r=0$ and $r=1$.
**Solution:**
**Answer:** 
1. For $r = 0$: $^nP_0 = \frac{n!}{n!} = 1$ (1 way to arrange zero items).
2. For $r = 1$: $^nP_1 = \frac{n!}{(n-1)!} = n$ ($n$ ways to choose and arrange 1 item).

## Card 18
- **Type:** application
- **Difficulty:** medium
- **Tags:** [permutation, algebraic-equation, solving-n]
- **Source:** Permutations and Combinations Foundations Notes

**Front:** Find the value of $n$ given the equation $^nP_5 = 42 \, {}^nP_3$ where $n > 4$.
**Hint:** Expand both sides in factorial/product form and divide by the common non-zero terms.
**Solution:**
**Answer:** 
1. Expand: $n(n-1)(n-2)(n-3)(n-4) = 42n(n-1)(n-2)$.
2. Since $n > 4$, divide by $n(n-1)(n-2)$ to get $(n-3)(n-4) = 42$.
3. Solve $n^2 - 7n - 30 = 0 \implies (n-10)(n+3) = 0 \implies n = 10$ (rejecting $n = -3$).

## Card 19
- **Type:** application
- **Difficulty:** medium
- **Tags:** [permutation, ratio, algebraic-solving]
- **Source:** Permutations and Combinations Foundations Notes

**Front:** Find $n$ if $\frac{^nP_4}{^{n-1}P_4} = \frac{5}{3}$ for $n > 4$.
**Hint:** Express both permutations in expanded form and cancel common factors.
**Solution:**
**Answer:** 
1. Cross-multiply: $3 \, {}^nP_4 = 5 \, {}^{n-1}P_4$.
2. Expand: $3n(n-1)(n-2)(n-3) = 5(n-1)(n-2)(n-3)(n-4)$.
3. Divide by common terms (since $n > 4$): $3n = 5(n-4) \implies 2n = 20 \implies n = 10$.

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [permutation, evaluation, numerical]
- **Source:** Permutations and Combinations Foundations Notes

**Front:** Evaluate $^{10}P_2$ using both factorial formula and direct multiplication.
**Hint:** Multiply two decreasing factors starting from 10.
**Solution:**
**Answer:** 
1. Direct method: $10 \times 9 = 90$.
2. Formula method: $\frac{10!}{8!} = \frac{10 \times 9 \times 8!}{8!} = 90$.
