---
deckId: "jee-mathematics-permutation-combination-divisors-and-prime-factorization-deck-02"
lessonId: "jee-mathematics-permutation-combination-divisors-and-prime-factorization"
title: "Divisors and Prime Factorization Factorization and Equation Solving"
subject: "Mathematics"
chapter: "Permutation Combination"
description: "Advanced counting methods for resolving numbers into two factors, coprime factorizations, and finding positive and total integral solutions to multi-variable product equations."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [factorization-pairs, divisors]
- **Source:** Divisors and Prime Factorization Counting - Section: Resolving N as a Product of Two Positive Factors

**Front:**
What is the fundamental relationship between any divisor $d$ of a positive integer $N$ and its complementary factor $\frac{N}{d}$ when resolving $N$ into two factors?

**Hint:**
Consider the product of the two factors that yields $N$.

**Solution:**
**Answer:** Every positive divisor $d$ of $N$ pairs with a unique complementary divisor $\frac{N}{d}$ such that their product equals $N$ ($d \times \frac{N}{d} = N$).

---

## Card 2
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [two-factor-resolutions, non-square]
- **Source:** Divisors and Prime Factorization Counting - Section: Resolving N as a Product of Two Positive Factors

**Front:**
Given that $N$ is **not** a perfect square and has $T$ total positive divisors, what is the formula for the number of ways to resolve $N$ as a product of two positive factors?

**Hint:**
Since no divisor equals its square root, all $T$ divisors form distinct pairs. Divide $T$ by what number?

**Solution:**
**Answer:** The number of ways is $\frac{T}{2} = \frac{1}{2}(a + 1)(b + 1)(c + 1)\dots$, because unordered pairs $(d, \frac{N}{d})$ are distinct without self-pairing.

---

## Card 3
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [two-factor-resolutions, perfect-square]
- **Source:** Divisors and Prime Factorization Counting - Section: Resolving N as a Product of Two Positive Factors

**Front:**
If $N$ **is** a perfect square with $T$ total positive divisors, why must the formula for resolving $N$ into two positive factors include a $+ 1$ term?

**Hint:**
Think about the square root divisor $\sqrt{N}$ and how it pairs with itself.

**Solution:**
**Answer:** When $N$ is a perfect square, $T$ is odd because $\sqrt{N}$ pairs with itself $(\sqrt{N} \times \sqrt{N} = N)$. The remaining $T - 1$ divisors form $\frac{T-1}{2}$ pairs, yielding the formula $\frac{T + 1}{2} = \frac{1}{2}\left[(a+1)(b+1)\dots + 1\right]$.

---

## Card 4
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [coprime-factors, number-theory]
- **Source:** Divisors and Prime Factorization Counting - Section: Resolving Composite N into Two Coprime Factors

**Front:**
What does it mean to resolve a composite number $N$ into two **coprime** factors $A$ and $B$, and what condition must $\text{HCF}(A, B)$ satisfy?

**Hint:**
Check the highest common factor condition between the two factors $A$ and $B$.

**Solution:**
**Answer:** Resolving $N$ into two coprime factors means writing $N = A \times B$ such that their Highest Common Factor is $\text{HCF}(A, B) = 1$, meaning they share no common prime factors.

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [coprime-factor-formula, prime-factors]
- **Source:** Divisors and Prime Factorization Counting - Section: Resolving Composite N into Two Coprime Factors

**Front:**
If a composite number $N$ has $n$ distinct prime factors, what is the formula for the number of ways to resolve $N$ into two coprime factors?

**Hint:**
Consider assigning each distinct prime power entirely to $A$ or entirely to $B$, then account for order.

**Solution:**
**Answer:** The number of ways is $2^{n - 1}$, where $n$ is the number of distinct prime factors of $N$.

---

## Card 6
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [coprime-factor-proof, prime-factors]
- **Source:** Divisors and Prime Factorization Counting - Section: Resolving Composite N into Two Coprime Factors

**Front:**
Derive why the number of coprime factorizations of $N = p_1^{a_1} p_2^{a_2} \dots p_n^{a_n}$ is $2^{n-1}$.

**Hint:**
For each of the $n$ distinct prime powers, how many choices do you have for its placement in factor $A$ versus factor $B$?

**Solution:**
**Answer:**
1. For $A$ and $B$ to be coprime, each prime power $p_i^{a_i}$ must go entirely into $A$ or entirely into $B$ (it cannot be split).
2. There are $2$ choices for each of the $n$ prime powers, giving $2^n$ ordered pairs $(A, B)$.
3. Since order does not matter ($A \times B$ vs $B \times A$), divide by $2$ to get $\frac{2^n}{2} = 2^{n-1}$.

---

## Card 7
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [ordered-solutions, multi-variable-equations]
- **Source:** Divisors and Prime Factorization Counting - Section: Positive Integral Solutions of Product Equations ($xyz = N$)

**Front:**
Why does finding positive integral solutions to an equation like $xyz = N$ differ from finding unordered factors of $N$?

**Hint:**
Consider whether $(x, y, z) = (2, 3, 6)$ and $(3, 2, 6)$ are considered distinct or identical solutions.

**Solution:**
**Answer:** In equations like $xyz = N$, $(x, y, z)$ represents an **ordered tuple**. Permutations of distinct values count as separate solutions, whereas factors in a product factorization are unordered.

---

## Card 8
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [stars-and-bars, positive-solutions]
- **Source:** Divisors and Prime Factorization Counting - Section: Positive Integral Solutions of Product Equations ($xyz = N$)

**Front:**
State the formula for the number of positive integral solutions to $x_1 x_2 \dots x_r = N$, given the prime factorization of $N$ with prime exponent $e_i$ for prime $p_i$.

**Hint:**
Use the distribution of exponents formula $\binom{e_i + r - 1}{r - 1}$ for each prime factor independently.

**Solution:**
**Answer:** The number of positive integral solutions is the product over all prime factors:
$$\prod_{i=1}^{k} \binom{e_i + r - 1}{r - 1}$$
where $r$ is the number of variables and $e_i$ is the exponent of prime $p_i$ in $N$.

---

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [two-factor-resolutions, calculation]
- **Source:** Divisors and Prime Factorization Counting - Section: Example 4

**Front:**
Find the number of ways to resolve $360 = 2^3 \times 3^2 \times 5^1$ into two positive factors.

**Hint:**
Check if $360$ is a perfect square, find total divisors $T$, and apply the appropriate formula.

**Solution:**
**Answer:**
1. Exponents $3$ and $1$ are odd, so $360$ is not a perfect square.
2. Total divisors $T = (3+1)(2+1)(1+1) = 4 \times 3 \times 2 = 24$.
3. Number of ways $= \frac{24}{2} = 12$.

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [perfect-square-resolutions, calculation]
- **Source:** Divisors and Prime Factorization Counting - Section: Example 4

**Front:**
Find the number of ways to resolve $36 = 2^2 \times 3^2$ into two positive factors.

**Hint:**
Check if $36$ is a perfect square, compute $T$, and use $\frac{T+1}{2}$.

**Solution:**
**Answer:**
1. All exponents are even, so $36$ is a perfect square.
2. Total divisors $T = (2+1)(2+1) = 9$.
3. Number of ways $= \frac{9 + 1}{2} = 5$.

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [coprime-factorization, calculation]
- **Source:** Divisors and Prime Factorization Counting - Section: Example 5

**Front:**
Calculate the number of ways to resolve $38808 = 2^3 \times 3^2 \times 7^2 \times 11^1$ into two coprime factors.

**Hint:**
Count the number of distinct prime factors $n$ and evaluate $2^{n-1}$.

**Solution:**
**Answer:**
1. The distinct prime factors are $2, 3, 7, 11$, so $n = 4$.
2. Number of coprime factorizations $= 2^{4-1} = 2^3 = 8$.

---

## Card 12
- **Type:** application
- **Difficulty:** hard
- **Tags:** [equation-solutions, calculation]
- **Source:** Divisors and Prime Factorization Counting - Section: Example 6

**Front:**
Find the number of positive integral solutions $(x, y, z)$ to the equation $xyz = 360$, where $360 = 2^3 \times 3^2 \times 5^1$.

**Hint:**
Apply $\binom{e_i + 3 - 1}{3 - 1}$ for each prime factor exponent ($3, 2, 1$) and multiply the results.

**Solution:**
**Answer:**
1. For $2$ ($e_1=3$): $\binom{3+2}{2} = 10$.
2. For $3$ ($e_2=2$): $\binom{2+2}{2} = 6$.
3. For $5$ ($e_3=1$): $\binom{1+2}{2} = 3$.
4. Total solutions $= 10 \times 6 \times 3 = 180$.

---

## Card 13
- **Type:** application
- **Difficulty:** hard
- **Tags:** [integral-solutions, negative-integers]
- **Source:** Divisors and Prime Factorization Counting - Section: Example 7

**Front:**
How many **all-integer** solutions $(x, y, z)$ exist for $xyz = 360$ (allowing negative integers)?

**Hint:**
Consider the two sign cases: all three variables positive vs one positive and two negative.

**Solution:**
**Answer:**
1. All three positive: $180$ solutions.
2. One positive, two negative: $\binom{3}{2} \times 180 = 540$ solutions.
3. Total integer solutions $= 180 + 540 = 720$.

---

## Card 14
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [ordered-vs-unordered, factorization]
- **Source:** Divisors and Prime Factorization Counting - Section: Resolving N as a Product of Two Positive Factors / Equation Solving

**Front:**
Contrast the counting method for resolving $N$ into two unordered factors versus finding positive integral solutions to $xy = N$.

**Hint:**
Check whether order matters and whether $N$ is divided by $2$.

**Solution:**
**Answer:** 
1. Resolving $N$ into two factors treats the factors as unordered ($A \times B = B \times A$), requiring division by $2$ (with square adjustments).
2. Solving $xy = N$ for ordered pairs $(x,y)$ counts every divisor as a distinct ordered solution, equalling the total divisor count $T$ without halving.

---

## Card 15
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, perfect-square]
- **Source:** Divisors and Prime Factorization Counting - Section: Common Mistakes and JEE Traps

**Front:**
What error occurs if you apply the formula $\frac{T}{2}$ to find the number of two-factor resolutions of a perfect square like $36$?

**Hint:**
Check whether $T$ is odd for a perfect square and what happens when you divide an odd number by $2$.

**Solution:**
**Answer:** Since $36$ is a perfect square, its total divisors $T = 9$ is odd. Dividing $T$ by $2$ gives $4.5$ (a half-integer), which is impossible. You must use $\frac{T+1}{2} = 5$ to correctly account for the self-pairing $(\sqrt{N}, \sqrt{N})$.

---

## Card 16
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [lattice, divisibility, visual-aid]
- **Source:** Divisors and Prime Factorization Counting - Section: Resolving N as a Product of Two Positive Factors
- **Asset:** assets/divisibility-lattice-60-svg.webp

**Front:**
How does a divisibility lattice diagram (such as for $60$) help visualize complementary factor pairs like $d$ and $\frac{60}{d}$?

**Hint:**
Observe how elements at opposite vertical heights in the lattice relate to each other.

**Solution:**
**Answer:** 
1. In a divisibility lattice, divisors are ordered vertically from $1$ at the bottom to $N$ at the top.
2. Complementary factor pairs sit symmetrically across the middle level, directly illustrating how each divisor pairs with its counterpart to multiply to $N$.

---

## Card 17
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [coprime-factors, distinct-primes]
- **Source:** Divisors and Prime Factorization Counting - Section: Resolving Composite N into Two Coprime Factors

**Front:**
Why does the formula for coprime factorizations $2^{n-1}$ depend strictly on the number of *distinct* prime factors $n$ rather than the prime exponents?

**Hint:**
Think about whether splitting a prime power $p^a$ between two coprime factors is permitted.

**Solution:**
**Answer:** Because an entire prime power $p^a$ cannot be split between coprime factors (otherwise they would share the prime factor $p$), each distinct prime power acts as a binary choice (either entirely in factor $A$ or entirely in factor $B$), regardless of its exponent size.

---

## Card 18
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [stars-and-bars, exponent-distribution]
- **Source:** Divisors and Prime Factorization Counting - Section: Positive Integral Solutions of Product Equations ($xyz = N$)

**Front:**
Explain why the number of non-negative integer solutions to $a + b + c = e$ is given by $\binom{e + 2}{2}$.

**Hint:**
Use the standard stars-and-bars combinatorial formula for distributing $e$ identical items into $3$ distinct bins.

**Solution:**
**Answer:** 
1. Distributing $e$ identical units into $3$ distinct variables requires $3 - 1 = 2$ dividers (bars).
2. The number of arrangements of $e$ stars and $2$ bars is $\binom{e + 3 - 1}{3 - 1} = \binom{e + 2}{2}$.

---

## Card 19
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-practice, coprime-resolutions]
- **Source:** Divisors and Prime Factorization Counting - Section: Quick Check Q2

**Front:**
In how many ways can $1800 = 2^3 \times 3^2 \times 5^2$ be resolved into two factors that are coprime to each other?

**Hint:**
Count the number of distinct prime factors $n$ in $1800$ and evaluate $2^{n-1}$.

**Solution:**
**Answer:**
1. Distinct prime factors are $2, 3, 5$, so $n = 3$.
2. Number of coprime factorizations $= 2^{3-1} = 2^2 = 4$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-practice, equation-solutions]
- **Source:** Divisors and Prime Factorization Counting - Section: Quick Check Q3 / Notes

**Front:**
Find the number of positive integral solutions to $xy = 144$, given that $144 = 2^4 \times 3^2$.

**Hint:**
For $xy = N$, the number of positive integral solutions equals the total number of positive divisors of $N$.

**Solution:**
**Answer:**
1. Total positive divisors of $144$ $= (4+1)(2+1) = 5 \times 3 = 15$.
2. Therefore, there are $15$ positive integral solutions.
