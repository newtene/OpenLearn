---
deckId: "jee-mathematics-sequences-and-series-arithmetico-geometric-progression-deck-01"
lessonId: "jee-mathematics-sequences-and-series-arithmetico-geometric-progression"
title: "Arithmetico Geometric Progression Deck 1"
subject: "Mathematics"
chapter: "Sequences and Series"
description: "Foundational concepts, definition, finite sum formula, and convergence of Arithmetico-Geometric Progressions."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** agp, sequences-and-series, definition
- **Source:** lesson notes introduction

**Front:** What is an Arithmetico-Geometric Progression (AGP)?
**Hint:** Think about how the terms are formed by combining two standard progressions term-by-term.
**Solution:**
**Answer:** An AGP is a sequence in which each term is formed by the product of the corresponding terms of an Arithmetic Progression (A.P.) and a Geometric Progression (G.P.).

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** agp, general-term, standard-form
- **Source:** lesson notes introduction

**Front:** What is the general or $n$-th term of a standard Arithmetico-Geometric Progression?
**Hint:** Multiply the $n$-th term of an A.P. by the $n$-th term of a G.P.
**Solution:**
**Answer:** The $n$-th term is given by $T_n = [a + (n-1)d]r^{n-1}$, where $a + (n-1)d$ is the $n$-th term of the A.P. and $r^{n-1}$ is the $n$-th term of the G.P.

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** agp, standard-series, general-representation
- **Source:** lesson notes section 1

**Front:** What is the standard expanded representation of the sum of the first $n$ terms ($S_n$) of an AGP?
**Hint:** Write out the sum by multiplying each A.P. term by successive powers of $r$ starting from $r^0$.
**Solution:**
**Answer:** $S_n = a + (a+d)r + (a+2d)r^2 + \dots + [a + (n-1)d]r^{n-1}$.

## Card 4
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** agp, shift-and-subtract, sum-formula
- **Source:** lesson notes section 2

**Front:** What algebraic technique is universally used to sum a finite Arithmetico-Geometric Progression?
**Hint:** Multiplying the series by $r$ shifts terms and allows algebraic cancellation upon subtraction.
**Solution:**
**Answer:** The shift-and-subtract method: multiply $S_n$ by common ratio $r$, subtract $rS_n$ from $S_n$, isolate the resulting pure G.P. in the middle, and solve for $S_n$.

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** agp, finite-sum, formula
- **Source:** lesson notes section 2

**Front:** What is the closed-form formula for the sum of the first $n$ terms ($S_n$) of an AGP when $r \neq 1$?
**Hint:** It contains three distinct terms involving $a$, $d$, $r$, and $n$.
**Solution:**
**Answer:** $S_n = \frac{a}{1-r} + \frac{dr(1-r^{n-1})}{(1-r)^2} - \frac{[a + (n-1)d]r^n}{1-r}$ for $r \neq 1$.

## Card 6
- **Type:** trap
- **Difficulty:** medium
- **Tags:** agp, edge-case, common-ratio
- **Source:** lesson notes section 2

**Front:** What happens to the standard finite sum formula $S_n$ of an AGP when the common ratio $r = 1$?
**Hint:** Division by $1-r$ becomes invalid; examine what the series reduces to.
**Solution:**
**Answer:** When $r = 1$, the G.P. terms become $1$, and the AGP reduces identically to a standard Arithmetic Progression with sum $S_n = \frac{n}{2}[2a + (n-1)d]$.

## Card 7
- **Type:** application
- **Difficulty:** easy
- **Tags:** agp, basic-sum, substitution
- **Source:** lesson notes Example 1

**Front:** For the series $1 + 3x + 5x^2 + 7x^3 + \dots$ up to $n$ terms, what are the values of first term $a$, common difference $d$, and common ratio $r$?
**Hint:** Separate the coefficients and powers by inspecting the first two terms.
**Solution:**
**Answer:** Here $a = 1$, common difference $d = 3 - 1 = 2$, and common ratio $r = x$.

## Card 8
- **Type:** application
- **Difficulty:** medium
- **Tags:** agp, sum-to-n, algebraic-simplification
- **Source:** lesson notes Example 1

**Front:** What is the sum of the first $n$ terms of the series $1 + 3x + 5x^2 + \dots + (2n-1)x^{n-1}$ for $x \neq 1$?
**Hint:** Substitute $a=1$, $d=2$, and $r=x$ into the standard $S_n$ formula and simplify.
**Solution:**
**Answer:** $S_n = \frac{1 + x - (2n+1)x^n + (2n-1)x^{n+1}}{(1-x)^2}$ for $x \neq 1$.

## Card 9
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** ap, gp, agp, comparison
- **Source:** lesson notes introduction

**Front:** How does an AGP differ structurally from a pure A.P. or a pure G.P.?
**Hint:** Look at how the general terms are combined.
**Solution:**
**Answer:** A pure A.P. has terms in linear progression ($a + nd$), a pure G.P. has terms in exponential progression ($ar^n$), whereas an AGP combines both by multiplying corresponding terms of an A.P. and a G.P.

## Card 10
- **Type:** definition
- **Difficulty:** medium
- **Tags:** agp, infinite-series, convergence
- **Source:** lesson notes section 3

**Front:** What condition on the common ratio $r$ is mandatory for an infinite Arithmetico-Geometric Progression to converge?
**Hint:** The exponential terms must vanish as $n \to \infty$.
**Solution:**
**Answer:** The absolute value of the common ratio must be strictly less than one ($|r| < 1$).

## Card 11
- **Type:** formula
- **Difficulty:** medium
- **Tags:** agp, sum-to-infinity, formula
- **Source:** lesson notes section 3

**Front:** What is the formula for the sum to infinity ($S_\infty$) of an AGP when $|r| < 1$?
**Hint:** Take the limit as $n \to \infty$ of the finite sum formula, noting that $r^n \to 0$.
**Solution:**
**Answer:** $S_\infty = \frac{a}{1-r} + \frac{dr}{(1-r)^2}$ for $|r| < 1$.

## Card 12
- **Type:** application
- **Difficulty:** easy
- **Tags:** agp, infinite-sum, numerical
- **Source:** lesson notes Quiz Q3

**Front:** Find the sum to infinity of the infinite AGP $1 + \frac{3}{2} + \frac{5}{4} + \frac{7}{8} + \dots$.
**Hint:** Identify $a=1$, $d=2$, and $r=\frac{1}{2}$, then apply the $S_\infty$ formula.
**Solution:**
**Answer:** $S_\infty = \frac{1}{1 - 1/2} + \frac{2(1/2)}{(1 - 1/2)^2} = 2 + \frac{1}{1/4} = 2 + 4 = 6$.

## Card 13
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** agp, limit, convergence
- **Source:** lesson notes section 3 derivation

**Front:** In the derivation of $S_\infty$ from $S_n$, why do the terms containing $r^n$ vanish as $n \to \infty$ for $|r| < 1$?
**Hint:** Recall standard limits of exponential sequences like $\lim_{n\to\infty} n r^n = 0$ for $|r| < 1$.
**Solution:**
**Answer:** Because $|r| < 1$, both $r^n \to 0$ and $n r^n \to 0$ as $n \to \infty$, causing the tail terms $-[a + (n-1)d]r^n$ to approach zero.

## Card 14
- **Type:** trap
- **Difficulty:** hard
- **Tags:** agp, domain-error, divergence
- **Source:** lesson notes trap warning

**Front:** Why is applying the formula $S_\infty = \frac{a}{1-r} + \frac{dr}{(1-r)^2}$ to the series $1 + 2x + 3x^2 + \dots$ with $x = 2$ mathematically invalid?
**Hint:** Check the common ratio convergence criterion.
**Solution:**
**Answer:** Here $r = x = 2$, which violates the convergence condition $|r| < 1$; the terms grow unboundedly and the infinite sum diverges.

## Card 15
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** agp, flowchart, method
- **Source:** lesson notes flowchart

**Front:** According to the AGP workflow flowchart, what is the first decision step when given an arbitrary series to sum?
**Hint:** Inspect the structure of coefficients and powers.
**Solution:**
**Answer:** Determine whether the coefficients form an A.P. and the powers form a G.P.; if yes, identify whether the series is finite or infinite.

## Card 16
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** agp, identification, mcq-style
- **Source:** lesson notes Quiz Q1

**Front:** Which of the following expressions represents a valid Arithmetico-Geometric Progression?
**Hint:** Look for linear coefficients multiplying exponential powers.
**Solution:**
**Answer:** $1 + 3x + 5x^2 + 7x^3 + \dots$, where coefficients $1, 3, 5, 7$ form an A.P. and powers $1, x, x^2, x^3$ form a G.P.

## Card 17
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** agp, finite-sum, evaluation
- **Source:** lesson notes Quiz Q4

**Front:** What is the sum of the first $n$ terms of $1 + 2x + 3x^2 + \dots + n x^{n-1}$ when $x = 1$?
**Hint:** The standard formula has $1-x$ in the denominator; evaluate the series directly at $x=1$.
**Solution:**
**Answer:** At $x = 1$, the series reduces to $1 + 2 + 3 + \dots + n$, which sums to $\frac{n(n+1)}{2}$.

## Card 18
- **Type:** application
- **Difficulty:** hard
- **Tags:** agp, complex-ratio, substitution
- **Source:** lesson notes Example 2

**Front:** When summing finite AGPs where the common ratio is a rational function of $n$ (such as $x = \frac{2n+1}{2n-1}$), why is algebraic substitution recommended?
**Hint:** Carrying bulky rational expressions during shift-and-subtract leads to heavy algebra errors.
**Solution:**
**Answer:** Substituting a temporary variable $x$ simplifies the shift-and-subtract algebra, allowing $x^n$ cancellation before plugging back the exact expression for $x$.

## Card 19
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** agp, double-shift, higher-order
- **Source:** lesson notes Example 5

**Front:** How do you sum an arithmetico-geometric series whose coefficients form a quadratic progression (e.g., $1^2, 3^2, 5^2$) instead of a linear A.P.?
**Hint:** A single shift-and-subtract leaves linear differences; repeat the process.
**Solution:**
**Answer:** Apply the shift-and-subtract method twice (double shift), multiplying by $(1-r)^2$, to reduce quadratic coefficients down to constant second differences.

## Card 20
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** agp, gp, summation-technique
- **Source:** lesson notes summary

**Front:** Contrast the method of summing a pure G.P. versus summing an AGP.
**Hint:** Pure G.P. requires only one multiplication by $r$, whereas AGP requires an extra step.
**Solution:**
**Answer:** A pure G.P. is summed by multiplying by $r$ once and subtracting to eliminate middle terms directly, whereas an AGP requires shift-and-subtract to convert linear A.P. coefficients into constant differences, yielding a G.P. that must be summed separately.
