---
deckId: "jee-mathematics-sequences-and-series-geometric-progression-and-properties-deck-01"
lessonId: "jee-mathematics-sequences-and-series-geometric-progression-and-properties"
title: "Geometric Progression and Its Properties - Deck 1"
subject: "Mathematics"
chapter: "Sequences and Series"
description: "Covers definitions, nth term formulas, finite sums, infinite sums, and fundamental properties of geometric progressions."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [geometric-progression, common-ratio, fundamental]
- **Source:** lesson notes (Geometric Progression: Definition and nth Term)

**Front:**
What is the fundamental defining characteristic of a Geometric Progression (G.P.), and how is the common ratio $r$ calculated?

**Hint:**
Think about how you move from one term to the next compared to an Arithmetic Progression.

**Solution:**
**Answer:**
1. A G.P. is a sequence of non-zero numbers where each succeeding term is obtained by multiplying the preceding term by a fixed non-zero constant.
2. The common ratio $r$ is calculated by dividing any term by its immediately preceding term: $r = \frac{T_{k+1}}{T_k}$.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [nth-term, formula, general-term]
- **Source:** lesson notes (Deriving the nth Term)

**Front:**
State the formula for the $n^{\text{th}}$ term ($T_n$) of a Geometric Progression with first term $a$ and common ratio $r$.

**Hint:**
Look at the pattern of exponents of $r$ in $T_1 = a$, $T_2 = ar$, $T_3 = ar^2$.

**Solution:**
**Answer:**
1. The $n^{\text{th}}$ term is given by $T_n = a r^{n-1}$.
2. Both $a$ and $r$ must be non-zero for the sequence to be a valid G.P.

---

## Card 3
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [sum-formula, derivation, finite-series]
- **Source:** lesson notes (Sum of First n Terms of a G.P.)

**Front:**
Briefly outline the algebraic derivation for the sum of the first $n$ terms ($S_n$) of a G.P. where $r \neq 1$.

**Hint:**
Write out $S_n$, multiply the entire equation by $r$, and subtract the two equations.

**Solution:**
**Answer:**
1. Write $S_n = a + ar + \dots + ar^{n-1}$ and multiply by $r$ to get $r S_n = ar + ar^2 + \dots + ar^n$.
2. Subtracting the two equations cancels intermediate terms (telescoping sum): $(r - 1)S_n = ar^n - a$.
3. Divide by $(r - 1)$ to yield $S_n = \frac{a(r^n - 1)}{r - 1}$.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [infinite-sum, convergence, formula]
- **Source:** lesson notes (Sum of an Infinite G.P.)

**Front:**
What is the formula for the sum to infinity ($S_\infty$) of a G.P., and what condition must the common ratio satisfy for this sum to exist?

**Hint:**
Consider what happens to $r^n$ as $n \to \infty$ when $|r| < 1$.

**Solution:**
**Answer:**
1. The sum to infinity is $S_\infty = \frac{a}{1 - r}$.
2. This formula is valid strictly when $|r| < 1$ (i.e., $-1 < r < 1$). If $|r| \ge 1$, the infinite series diverges.

---

## Card 5
- **Type:** application
- **Difficulty:** medium
- **Tags:** [problem-solving, computation, nth-term]
- **Source:** lesson notes (Example 1)

**Front:**
Calculate the $8^{\text{th}}$ term of the G.P. $3, 6, 12, 24, \dots$

**Hint:**
Determine $a$ and $r$, then apply the $n^{\text{th}}$ term formula with $n = 8$.

**Solution:**
**Answer:**
1. Identify first term $a = 3$ and common ratio $r = \frac{6}{3} = 2$.
2. Apply $T_n = a r^{n-1}$: $T_8 = 3 \times 2^{8-1} = 3 \times 2^7$.
3. Compute $3 \times 128 = 384$.

---

## Card 6
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, edge-cases, divergence]
- **Source:** lesson notes (Common Mistakes and JEE Traps)

**Front:**
Why is it incorrect to evaluate the sum to infinity of the geometric series $1 + 2 + 4 + 8 + \dots$ using $S_\infty = \frac{a}{1 - r}$?

**Hint:**
Check the common ratio $r$ against the convergence condition for infinite geometric series.

**Solution:**
**Answer:**
1. Here $a = 1$ and $r = 2$.
2. The formula $S_\infty = \frac{a}{1 - r}$ requires $|r| < 1$.
3. Since $r = 2 \ge 1$, the terms grow without bound ($r^n \to \infty$), so the series diverges and has no finite sum.

---

## Card 7
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [symmetric-terms, product-property, problem-solving]
- **Source:** lesson notes (Key Properties - Choosing Symmetric Terms)

**Front:**
When solving a problem where the product of consecutive terms in a G.P. is given, why is it advantageous to choose symmetric terms like $\frac{a}{r}, a, ar$ instead of $a, ar, ar^2$?

**Hint:**
Observe what happens when you multiply $\frac{a}{r}$, $a$, and $ar$ together.

**Solution:**
**Answer:**
1. Multiplying $\frac{a}{r} \times a \times ar$ yields $a^3$, immediately eliminating the common ratio $r$.
2. This allows you to solve for the first variable $a$ directly without dealing with simultaneous equations in two unknowns.

---

## Card 8
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [properties, equidistant-terms, product]
- **Source:** lesson notes (Key Properties - Middle-Term Square and Equidistant Products)

**Front:**
In a finite G.P. of $n$ terms with first term $a$ and last term $\ell$, what is the product of two terms equidistant from the beginning and the end, $T_k T_{n-k+1}$?

**Hint:**
Express both $T_k$ and $T_{n-k+1}$ in terms of $a$, $r$, and $n$.

**Solution:**
**Answer:**
1. $T_k = a r^{k-1}$ and $T_{n-k+1} = a r^{n-k}$.
2. Their product is $(a r^{k-1})(a r^{n-k}) = a^2 r^{n-1} = a(a r^{n-1})$.
3. Since $a r^{n-1} = \ell$, the product equals $a\ell$.

---

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [algebra, unknowns, substitution]
- **Source:** lesson notes (Example 2)

**Front:**
If $x - 2$, $x$, and $x + 3$ form consecutive terms of a G.P., what equation connects them, and what is the value of $x$?

**Hint:**
Use the property that the ratio of consecutive terms is constant ($\frac{T_2}{T_1} = \frac{T_3}{T_2}$).

**Solution:**
**Answer:**
1. Equate ratios: $\frac{x}{x - 2} = \frac{x + 3}{x}$.
2. Cross-multiply to get $x^2 = (x - 2)(x + 3) = x^2 + x - 6$.
3. Simplifying gives $x - 6 = 0$, so $x = 6$ (yielding terms $4, 6, 9$).

---

## Card 10
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [logarithms, ap-gp-connection, proof]
- **Source:** lesson notes (Key Properties - Logarithms)

**Front:**
If $a_1, a_2, a_3, \dots, a_n$ is a G.P. of positive terms with common ratio $r$, prove that $\log a_1, \log a_2, \dots, \log a_n$ form an Arithmetic Progression.

**Hint:**
Write $a_k$ in terms of $a_1$ and $r$, then apply logarithm product rules.

**Solution:**
**Answer:**
1. Any term is given by $a_k = a_1 r^{k-1}$ with $a_1 > 0$ and $r > 0$.
2. Take the logarithm of $a_k$: $\log a_k = \log(a_1 r^{k-1}) = \log a_1 + (k - 1)\log r$.
3. Since $\log a_1$ is constant and $(k - 1)\log r$ increases by a constant difference $\log r$ for each step in $k$, the sequence of logs forms an A.P. with common difference $\log r$.

---

## Card 11
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [visuals, infinite-series, convergence-geometry]
- **Source:** lesson notes (Sum of an Infinite G.P. - Nested Squares)

**Front:**
`- **Asset:** assets/geometric-squares.webp`
Describe how nested geometric squares visually illustrate the convergence of an infinite geometric series.

**Hint:**
Think about partitioning a total area (like a unit square) into smaller fractional pieces.

**Solution:**
**Answer:**
1. Each successive nested square takes a fraction (such as $\frac{1}{4}$) of the remaining area.
2. The sum of all shaded inner regions approaches the total area of the original outer container as the number of subdivisions goes to infinity.

---

## Card 12
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [self-test, infinite-sum, calculation]
- **Source:** lesson notes (Quick Check Question 2)

**Front:**
Find the sum to infinity of the geometric series $4 + \frac{4}{5} + \frac{4}{25} + \frac{4}{125} + \dots$

**Hint:**
Identify $a$ and $r$, verify that $|r| < 1$, and apply $S_\infty = \frac{a}{1 - r}$.

**Solution:**
**Answer:**
1. Here $a = 4$ and $r = \frac{1}{5} = 0.2$.
2. Since $|r| < 1$, apply $S_\infty = \frac{4}{1 - \frac{1}{5}}$.
3. Simplify denominator to $\frac{4}{5}$, giving $S_\infty = \frac{4}{4/5} = 5$.

---

## Card 13
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [ap-vs-gp, definitions, contrasts]
- **Source:** lesson notes (Introduction)

**Front:**
Compare the fundamental rule of progression between an Arithmetic Progression (A.P.) and a Geometric Progression (G.P.).

**Hint:**
Consider the operation used to generate the next term in each sequence type.

**Solution:**
**Answer:**
1. In an A.P., each term is generated by **adding** a fixed constant (common difference $d$) to the preceding term ($T_{k} = T_{k-1} + d$).
2. In a G.P., each term is generated by **multiplying** the preceding term by a fixed non-zero constant (common ratio $r$, $T_k = T_{k-1} \cdot r$).

---

## Card 14
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [properties, scaling, powers]
- **Source:** lesson notes (Key Properties - Scaling and Raising to Powers)

**Front:**
If each term of a G.P. with common ratio $r$ is raised to the same power $p$, what is the common ratio of the new sequence?

**Hint:**
Consider $(ar^k)^p = a^p (r^p)^k$.

**Solution:**
**Answer:**
1. The new sequence has terms $a^p, (ar)^p, (ar^2)^p, \dots$.
2. The common ratio of this new sequence is $r^p$.

---

## Card 15
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [edge-cases, domain-checks, zero-terms]
- **Source:** lesson notes (Common Mistakes and JEE Traps)

**Front:**
Why does the sequence $0, 0, 0, 0$ fail to be a valid Geometric Progression despite satisfying $b^2 = ac$?

**Hint:**
Check the definition regarding non-zero terms and denominators in common ratio formulas.

**Solution:**
**Answer:**
1. A G.P. is formally defined as a sequence of **non-zero** numbers.
2. If terms are zero, division by a term ($r = \frac{T_2}{T_1}$) becomes division by zero, making the common ratio undefined.

---

## Card 16
- **Type:** application
- **Difficulty:** hard
- **Tags:** [recurring-decimals, infinite-gp, rational-form]
- **Source:** lesson notes (Example 7)

**Front:**
Express the recurring decimal $0.32\overline{58}$ as a rational fraction using the infinite G.P. method.

**Hint:**
Split the decimal into $0.32 + \frac{58}{10^4} + \frac{58}{10^6} + \dots$ and sum the repeating tail.

**Solution:**
**Answer:**
1. Separate parts: $0.32 + \frac{58}{10^4}\left(1 + \frac{1}{100} + \frac{1}{10000} + \dots\right)$.
2. Sum the infinite G.P. inside parentheses: $\frac{1}{1 - 1/100} = \frac{100}{99}$.
3. Combine terms: $\frac{32}{100} + \frac{58}{9900} = \frac{3168 + 58}{9900} = \frac{3226}{9900} = \frac{1613}{4950}$.

---

## Card 17
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [properties, term-product, equidistant]
- **Source:** lesson notes (Key Properties - Generalized Middle Term)

**Front:**
State the relationship between any term $T_r$ and two terms equidistant from it, $T_{r-k}$ and $T_{r+k}$, in a G.P.

**Hint:**
Expand both terms using $T_m = ar^{m-1}$ and multiply them.

**Solution:**
**Answer:**
1. $T_{r-k} T_{r+k} = (a r^{r-k-1})(a r^{r+k-1}) = a^2 r^{2r-2}$.
2. Since $(a r^{r-1})^2 = T_r^2$, we have $T_r^2 = T_{r-k} T_{r+k}$.

---

## Card 18
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [edge-cases, sum-formulas, r-equals-one]
- **Source:** lesson notes (Sum of First n Terms - Edge Case)

**Front:**
Why must the standard formula $S_n = \frac{a(r^n - 1)}{r - 1}$ be modified when $r = 1$, and what is the correct formula for $S_n$ in that case?

**Hint:**
Substitute $r = 1$ directly into the algebraic sum formula denominator.

**Solution:**
**Answer:**
1. Substituting $r = 1$ into $r - 1$ gives a denominator of zero, resulting in an indeterminate form $\frac{0}{0}$.
2. When $r = 1$, every term in the G.P. is equal to $a$, so the sum of $n$ terms is simply $S_n = na$.

---

## Card 19
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [visuals, sequences, partial-sums]
- **Source:** lesson notes (Sum of First n Terms - Figure)

**Front:**
`- **Asset:** assets/geometric-sequences.webp`
What do geometric sequences with different common ratios demonstrate regarding their partial sums in the accompanying diagram?

**Hint:**
Consider how varying $r$ affects whether partial sums grow indefinitely or stabilize.

**Solution:**
**Answer:**
1. They illustrate how partial sums accumulate for different growth and decay behaviors.
2. When $|r| < 1$, partial sums converge toward a finite limiting value, whereas for $|r| > 1$, sums grow exponentially without bound.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [properties, index-manipulation, advanced]
- **Source:** lesson notes (Quick Check Question 3)

**Front:**
If $a_1, a_2, a_3, \dots$ is a G.P. of positive terms such that $a_2 a_8 = 64$, determine the exact numerical value of $a_5$.

**Hint:**
Apply the index property $T_r^2 = T_{r-k} T_{r+k}$ with $r = 5$ and $k = 3$.

**Solution:**
**Answer:**
1. Using the equidistant term product property with $r = 5, k = 3$: $a_5^2 = a_{5-3} a_{5+3} = a_2 a_8 = 64$.
2. Since all terms are positive, $a_5 = \sqrt{64} = 8$.
