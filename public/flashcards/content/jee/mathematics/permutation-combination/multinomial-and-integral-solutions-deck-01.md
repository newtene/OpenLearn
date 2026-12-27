---
deckId: "jee-mathematics-permutation-combination-multinomial-and-integral-solutions-deck-01"
lessonId: "jee-mathematics-permutation-combination-multinomial-and-integral-solutions"
title: "Multinomial Theorem and Integral Solutions Deck 1"
subject: "Mathematics"
chapter: "Permutation Combination"
description: "Core principles, formulas, derivations, applications, and traps in multinomial distribution and integral solutions."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [multinomial, identical-objects, partition-walls]
- **Source:** lesson-intro

**Front:** What core combinatorial problem does the partition wall (stars and bars) method solve in permutations and combinations?
**Hint:** Think about distributing indistinguishable items among distinct recipients.
**Solution:**
**Answer:** It counts the number of ways to distribute $n$ identical (indistinguishable) objects among $r$ distinct persons or groups with zero or more items allowed per recipient.

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [formula, identical-objects, unrestricted]
- **Source:** distribution-identical-zero-or-more

**Front:** What is the formula for distributing $n$ identical objects among $r$ distinct persons when each person can receive any number of objects ($\ge 0$)?
**Hint:** Uses a combination symbol with $n$ and $r - 1$.
**Solution:**
**Answer:** $^{n+r-1}C_{r-1} = \frac{(n + r - 1)!}{(r - 1)!\,n!}$

## Card 3
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [derivation, partition-walls, stars-and-bars]
- **Source:** distribution-identical-zero-or-more

**Front:** Explain the partition wall logic that yields $^{n+r-1}C_{r-1}$ for distributing $n$ identical objects among $r$ persons.
**Hint:** Consider lining up objects and inserting separators.
**Solution:**
**Answer:** 
1. Line up $n$ identical objects and introduce $r - 1$ partition walls to divide them into $r$ groups.
2. Total positions in the row = $n$ objects + $(r - 1)$ walls = $n + r - 1$ positions.
3. Choosing which $r - 1$ positions hold the partition walls gives $^{n+r-1}C_{r-1}$.

## Card 4
- **Type:** application
- **Difficulty:** easy
- **Tags:** [application, coins, beggar-problem]
- **Source:** example-1

**Front:** In how many ways can $10$ identical coins be distributed among $4$ beggars if each beggar can receive any number of coins?
**Hint:** Apply the unrestricted identical distribution formula with $n=10, r=4$.
**Solution:**
**Answer:** 
1. Set $n = 10$ and $r = 4$.
2. Formula: $^{10+4-1}C_{4-1} = {}^{13}C_{3}$.
3. Evaluation: $\frac{13 \times 12 \times 11}{3 \times 2 \times 1} = 286$ ways.

## Card 5
- **Type:** application
- **Difficulty:** medium
- **Tags:** [application, multi-type-objects, independent]
- **Source:** example-2

**Front:** Find the number of ways to distribute $15$ identical apples and $10$ identical oranges among $3$ persons with unrestricted shares.
**Hint:** Distribute apples and oranges independently, then multiply using the multiplication principle.
**Solution:**
**Answer:** 
1. Apples ($n=15, r=3$): $^{15+3-1}C_{3-1} = {}^{17}C_{2} = 136$.
2. Oranges ($n=10, r=3$): $^{10+3-1}C_{3-1} = {}^{12}C_{2} = 66$.
3. Total ways: $136 \times 66 = 8976$.

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [formula, dice-rolls, identical-dice]
- **Source:** example-3

**Front:** If $n$ identical dice are rolled, how many possible outcomes exist?
**Hint:** Set up the equation for the count of each face $1$ through $6$.
**Solution:**
**Answer:** 
1. Let $a_i \ge 0$ be the number of dice showing face $i$, with $\sum_{i=1}^{6} a_i = n$.
2. This is non-negative integral solutions with $r=6$ variables: $^{n+6-1}C_{6-1} = {}^{n+5}C_{5}$.

## Card 7
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [definition, at-least-one, non-empty]
- **Source:** distribution-at-least-one

**Front:** How does the distribution formula change when $n$ identical objects are distributed among $r$ distinct persons such that *every* person receives at least one object?
**Hint:** Pre-allocate one object to each person first.
**Solution:**
**Answer:** 
1. Give $1$ object to each of the $r$ persons first (1 way).
2. Distribute remaining $n - r$ objects freely among $r$ persons: $^{n-1}C_{r-1}$.

## Card 8
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [formula, at-least-one, restricted]
- **Source:** distribution-at-least-one

**Front:** State the exact formula for distributing $n$ identical objects among $r$ persons with each recipient getting $\ge 1$ object ($n \ge r$).
**Hint:** Replace $n$ with $n-r$ in the unrestricted formula.
**Solution:**
**Answer:** 
$$^{n-1}C_{r-1}$$

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [application, balls-in-boxes, non-empty]
- **Source:** example-5

**Front:** Find the number of ways in which $5$ identical balls can be placed into $3$ different boxes so that no box remains empty.
**Hint:** Pre-allocate $1$ ball to each of the $3$ boxes.
**Solution:**
**Answer:** 
1. Remaining balls = $5 - 3 = 2$.
2. Distribute $n=2$ identical balls into $r=3$ boxes freely: $^{2+3-1}C_{3-1} = {}^{4}C_{2} = 6$.

## Card 10
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [comparison, identical-vs-distinct, dice]
- **Source:** example-3-comparison

**Front:** Compare the number of outcomes when $n$ identical dice are rolled versus when $n$ distinct dice are rolled.
**Hint:** One uses combinations with repetition, the other uses the fundamental counting principle ($6^n$).
**Solution:**
**Answer:** 
1. Identical dice: Order does not matter, counted via faces summing to $n$, giving $^{n+5}C_{5}$.
2. Distinct dice: Each die has $6$ independent choices, giving $6^n$.

## Card 11
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [trap, feasibility, pre-allocation]
- **Source:** distribution-at-least-one-trap

**Front:** What happens if you attempt to apply the "at least one" formula $^{n-1}C_{r-1}$ when $n < r$ (fewer objects than recipients)?
**Hint:** Check the upper number in the binomial coefficient.
**Solution:**
**Answer:** 
1. Pre-allocating $1$ object to each of $r$ recipients requires $n \ge r$.
2. If $n < r$, it is physically impossible to give every recipient at least one object, so the number of ways is $0$ (and the formula yields a negative top index).

## Card 12
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [definition, integral-solutions, non-negative]
- **Source:** integral-solutions-intro

**Front:** What is the combinatorial equivalence between finding the number of non-negative integral solutions to $x_1 + x_2 + \dots + x_r = n$ and distributing identical objects?
**Hint:** Each variable $x_i$ represents the count assigned to person $i$.
**Solution:**
**Answer:** 
Finding non-negative integer solutions ($x_i \ge 0$) to $x_1 + x_2 + \dots + x_r = n$ is identically equivalent to distributing $n$ identical objects among $r$ distinct persons, yielding $^{n+r-1}C_{r-1}$ solutions.

## Card 13
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [formula, positive-integral-solutions]
- **Source:** positive-integral-solutions

**Front:** What is the formula for the number of *positive* integral solutions ($x_i \ge 1$) to $x_1 + x_2 + \dots + x_r = n$?
**Hint:** Equivalent to distributing $n$ identical objects with each getting $\ge 1$.
**Solution:**
**Answer:** 
$$^{n-1}C_{r-1}$$

## Card 14
- **Type:** application
- **Difficulty:** medium
- **Tags:** [application, integral-solutions, lower-bounds]
- **Source:** quiz-mlt-3

**Front:** Find the number of integral solutions to $x + y + z = 20$ subject to $x \ge 0, y \ge 0, z \ge 4$.
**Hint:** Substitute $z = z' + 4$ where $z' \ge 0$.
**Solution:**
**Answer:** 
1. Let $z = z' + 4$ with $z' \ge 0$.
2. Equation becomes $x + y + z' + 4 = 20 \implies x + y + z' = 16$.
3. Non-negative solutions for 3 variables summing to 16: $^{16+3-1}C_{3-1} = {}^{18}C_{2} = \frac{18 \times 17}{2} = 153$.

## Card 15
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [derivation, odd-integral-solutions]
- **Source:** quiz-mlt-4

**Front:** Outline the substitution method to find the number of non-negative *odd* integral solutions to $x + y + z = 21$.
**Hint:** Set $x = 2p + 1$, where $p \ge 0$.
**Solution:**
**Answer:** 
1. Let $x = 2p+1$, $y = 2q+1$, $z = 2r+1$ with $p, q, r \ge 0$.
2. Substitute into sum: $(2p+1) + (2q+1) + (2r+1) = 21 \implies 2(p+q+r) + 3 = 21$.
3. Simplify to $p + q + r = 9$, giving $^{9+3-1}C_{3-1} = {}^{11}C_{2} = 55$.

## Card 16
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [trap, strict-inequality, substitution]
- **Source:** inequality-trap

**Front:** When solving equations with lower bounds like $x_i \ge a_i$, what is the most common beginner error regarding the transformed variables?
**Hint:** Forgetting to check if the new variables are non-negative.
**Solution:**
**Answer:** 
Beginners often fail to verify that the substituted variables (e.g., $x'_i = x_i - a_i$) satisfy $x'_i \ge 0$. If any lower bound constraint is missed or incorrectly assigned, the resulting sum and combination index will be wrong.

## Card 17
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [diagram, stars-and-bars, visualization]
- **Source:** lesson-diagram

**Front:** In the stars and bars graphical representation for $^{n+r-1}C_{r-1}$, what do the "stars" and "bars" represent?
**Hint:** One represents indistinguishable items, the other represents partition dividers.
**Solution:**
**Answer:** 
1. Stars (or coins): Represent the $n$ identical objects being distributed.
2. Bars (or partition walls): Represent the $r - 1$ dividers separating the objects into $r$ distinct recipient shares.

## Card 18
- **Type:** application
- **Difficulty:** hard
- **Tags:** [application, range-sum, hockey-stick]
- **Source:** quiz-mlt-6

**Front:** State the method to evaluate $\sum_{t=0}^{k} {}^{n-t}C_{r}$ using combinatorial identities.
**Hint:** Use the hockey-stick identity (summation of upper index).
**Solution:**
**Answer:** 
1. The hockey-stick identity states $\sum_{i=r}^{m} {}^{i}C_{r} = {}^{m+1}C_{r+1}$.
2. Reversing or adjusting indices transforms range sums of combinations into a difference of two binomial coefficients, e.g., $^{n+1}C_{r+1} - {}^{n-k}C_{r+1}$.

## Card 19
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [comparison, distinct-objects-vs-identical]
- **Source:** grouping-comparison

**Front:** Compare the algebraic method for distributing $n$ *distinct* objects into $r$ distinct groups versus $n$ *identical* objects into $r$ distinct groups.
**Hint:** Distinct objects use $r^n$ or Stirling numbers; identical objects use stars and bars.
**Solution:**
**Answer:** 
1. Distinct objects (unrestricted): Each object has $r$ choices, giving $r^n$ (or Stirling numbers of the second kind if groups cannot be empty).
2. Identical objects: Order doesn't matter; solved via stars and bars $^{n+r-1}C_{r-1}$.

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz, practice, multinomial]
- **Source:** review-quiz-card

**Front:** In how many ways can $12$ identical coins be distributed among $4$ persons if each person receives zero or more coins?
**Hint:** Use $n=12$ and $r=4$ in the unrestricted identical distribution formula.
**Solution:**
**Answer:** 
1. Identify $n = 12$ and $r = 4$.
2. Formula: $^{n+r-1}C_{r-1} = {}^{12+4-1}C_{4-1} = {}^{15}C_{3}$.
3. Evaluation: $\frac{15 \times 14 \times 13}{3 \times 2 \times 1} = 455$.
