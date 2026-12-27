---
deckId: "jee-mathematics-definite-integration-sum-of-series-using-integration-deck-02"
lessonId: "jee-mathematics-definite-integration-sum-of-series-using-integration"
title: "Sum of Infinite Series Using Definite Integration - Deck 2"
subject: "Mathematics"
chapter: "Definite Integration"
description: "Advanced algebraic, trigonometric, inverse-tangent, and square-root series conversions to definite integrals."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [definition, inverse-trig, series]
- **Source:** advanced-series

**Front:**
What substitution pattern is typically used when a series involves terms of the form $\frac{n}{n^2 + r^2}$ or $\frac{1}{n}\left(1 + \frac{r^2}{n^2}\right)^{-1}$?

**Hint:**
Think of the standard integral that yields $\tan^{-1}(x)$.

**Solution:**
**Answer:**
1. The general term converts to $\frac{1}{1+x^2}$, integrating to $\tan^{-1}(x)$ between appropriate limits.
2. It arises from factoring $n^2$ out of the denominator.

---

## Card 2
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [formula, algebraic-manipulation, general-term]
- **Source:** example-6

**Front:**
How do you determine the upper and lower limits of integration when the summation index runs from $r = n$ to $r = 3n$?

**Hint:**
Evaluate $\lim_{n \to \infty} \frac{r_{\text{first}}}{n}$ and $\lim_{n \to \infty} \frac{r_{\text{last}}}{n}$.

**Solution:**
**Answer:**
1. Lower limit: $\lim_{n \to \infty} \frac{n}{n} = 1$.
2. Upper limit: $\lim_{n \to \infty} \frac{3n}{n} = 3$.
3. Resulting integral: $\int_1^3 f(x)\,dx$.

---

## Card 3
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [derivation, inverse-tangent, limits]
- **Source:** example-6

**Front:**
Derive the integral form for $\lim_{n \to \infty} \sum_{r=1}^{2n} \frac{n}{n^2 + r^2}$.

**Hint:**
Divide numerator and denominator by $n^2$, then identify $\frac{1}{n}$ as $dx$ and $\frac{r}{n}$ as $x$.

**Solution:**
**Answer:**
1. Rewrite as $\lim_{n \to \infty} \sum_{r=1}^{2n} \frac{1}{n} \cdot \frac{1}{1 + (r/n)^2}$.
2. Limits are $0$ to $\lim(2n/n) = 2$.
3. Integral is $\int_0^2 \frac{dx}{1+x^2} = \tan^{-1}(2)$.

---

## Card 4
- **Type:** application
- **Difficulty:** medium
- **Tags:** [application, square-root, radical]
- **Source:** radical-series

**Front:**
Evaluate $\lim_{n \to \infty} \frac{1}{n} \sum_{r=1}^{n} \sqrt{1 + \frac{r}{n}}$.

**Hint:**
Identify $f(x) = \sqrt{1+x}$ over the interval $[0, 1]$.

**Solution:**
**Answer:**
1. Convert to integral $\int_0^1 \sqrt{1+x}\,dx$.
2. Compute antiderivative: $\left[ \frac{2}{3}(1+x)^{3/2} \right]_0^1 = \frac{2}{3}(2^{3/2} - 1) = \frac{2}{3}(2\sqrt{2} - 1)$.

---

## Card 5
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [comparison, limits, bounds]
- **Source:** interval-scaling

**Front:**
Compare the integration limits for $\sum_{r=1}^{n} f\left(\frac{r}{n}\right)$ versus $\sum_{r=n}^{2n} f\left(\frac{r}{n}\right)$.

**Hint:**
Evaluate $\frac{r}{n}$ at the start and end of each summation range as $n \to \infty$.

**Solution:**
**Answer:**
1. For $r = 1 \dots n$, limits are $0$ to $1$, yielding $\int_0^1 f(x)\,dx$.
2. For $r = n \dots 2n$, limits are $1$ to $2$, yielding $\int_1^2 f(x)\,dx$.

---

## Card 6
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [trap, index-shift, limits]
- **Source:** shifted-limits

**Front:**
What is the error in setting the lower limit to $0$ when evaluating $\lim_{n \to \infty} \sum_{r=n}^{3n} \frac{1}{n + r}$?

**Hint:**
Check the first term's index $r = n$, not $r = 0$.

**Solution:**
**Answer:**
1. Error: Assuming lower limit is always $0$ because the summation starts with some $n$.
2. Correction: Lower limit is $\lim_{n \to \infty} \frac{n}{n} = 1$, while upper limit is $\lim_{n \to \infty} \frac{3n}{n} = 3$. The integral is $\int_1^3$.

---

## Card 7
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [diagram, riemann-sum, visualization]
- **Source:** lesson-intro
- **Asset:** assets/riemann-sum-convergence.webp

**Front:**
How does `assets/riemann-sum-convergence.webp` demonstrate the transition from discrete summation to continuous integration?

**Hint:**
Look at how stair-step rectangle boundaries smooth out into a curve.

**Solution:**
**Answer:**
1. As partition count $n$ increases, stair-step rectangle tops merge closer to the continuous curve $y = f(x)$.
2. The discrete sum formula transitions smoothly into the Riemann integral operator.

---

## Card 8
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz, multiple-choice, powers]
- **Source:** quiz-q4

**Front:**
Evaluate $\lim_{n \to \infty} \frac{1^2 + 2^2 + \dots + (2n)^2}{n^3}$.
A) $\frac{1}{3}$
B) $\frac{4}{3}$
C) $\frac{8}{3}$
D) $\frac{16}{3}$

**Hint:**
Rewrite as $\int_0^2 x^2\,dx$ with upper limit $\lim(2n/n) = 2$.

**Solution:**
**Answer:**
1. Correct Option: C
2. Explanation: $\int_0^2 x^2\,dx = \left[ \frac{x^3}{3} \right]_0^2 = \frac{8}{3}$.

---

## Card 9
- **Type:** definition
- **Difficulty:** hard
- **Tags:** [definition, general-term, substitution]
- **Source:** advanced-series

**Front:**
What is the general strategy for converting a series whose $T_r$ contains products of $r$ and $n$ powers into a definite integral?

**Hint:**
Ensure every $r$ is paired with $n$ to form $\frac{r}{n}$, and an extra $\frac{1}{n}$ is factored out for $dx$.

**Solution:**
**Answer:**
1. Homogenize degree of $n$ in numerator and denominator.
2. Factor out $\frac{1}{n}$ to represent $dx$, and express remaining ratios as powers of $x = \frac{r}{n}$.

---

## Card 10
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [formula, sine-series, trigonometry]
- **Source:** trig-series

**Front:**
State the definite integral equivalent for $\lim_{n \to \infty} \frac{1}{n} \sum_{r=1}^{n} \sin\left(\frac{r\pi}{n}\right)$.

**Hint:**
Identify $f(x) = \sin(\pi x)$ over $[0, 1]$.

**Solution:**
**Answer:**
1. $\int_0^1 \sin(\pi x)\,dx$.
2. Evaluating gives $\left[ -\frac{\cos(\pi x)}{\pi} \right]_0^1 = \frac{2}{\pi}$.

---

## Card 11
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [derivation, product-series, logarithmic]
- **Source:** product-limit

**Front:**
How are infinite product limits of the form $\lim_{n \to \infty} \left( 1 + \frac{1}{n} \right)^{1/n}$ or similar evaluated using integration?

**Hint:**
Take the natural logarithm of the expression to convert products into sums before applying Riemann integration.

**Solution:**
**Answer:**
1. Let $P_n$ be the product, take $\ln P_n$ to transform products into sums of logarithms.
2. Evaluate the resulting limit of a sum as a definite integral, then exponentiate back to find the limit.

---

## Card 12
- **Type:** application
- **Difficulty:** hard
- **Tags:** [application, arctan, advanced]
- **Source:** example-6

**Front:**
Evaluate $\lim_{n \to \infty} \sum_{r=1}^{4n} \frac{n}{n^2 + r^2}$.

**Hint:**
Convert to $\int_0^4 \frac{dx}{1+x^2}$ and evaluate.

**Solution:**
**Answer:**
1. Integral is $\int_0^4 \frac{dx}{1+x^2} = [\tan^{-1} x]_0^4 = \tan^{-1}(4) - 0 = \tan^{-1}(4)$.

---

## Card 13
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [comparison, finite-vs-infinite, sums]
- **Source:** lesson-intro

**Front:**
Why do standard algebraic formulas (like AP/GP sum formulas) fail for sums like $\sum_{r=1}^{n} \frac{1}{n+r}$ as $n \to \infty$?

**Hint:**
Check if the number of terms depends on $n$ and whether the terms form a standard progression.

**Solution:**
**Answer:**
1. The number of terms grows with $n$, and the denominators change in a way that does not form a simple arithmetic or geometric progression.
2. Definite integration bridges this gap by treating the sum as a continuous limit.

---

## Card 14
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [trap, differential, missing-factor]
- **Source:** four-step-method

**Front:**
What happens if you replace $\frac{r}{n}$ by $x$ in a series but forget to include the $\frac{1}{n}$ factor as $dx$?

**Hint:**
An integral cannot be evaluated without its differential dx.

**Solution:**
**Answer:**
1. The expression remains a discrete sum multiplied by $\frac{1}{n}$, or if $\frac{1}{n}$ was missing entirely, the limit evaluates to $0$ or diverges incorrectly.
2. Every $\frac{1}{n}$ factor is mandatory as the integration differential $dx$.

---

## Card 15
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [diagram, riemann-sum, geometry]
- **Source:** lesson-intro
- **Asset:** assets/riemann-left-sum.webp

**Front:**
In `assets/riemann-left-sum.webp`, what happens to the uncovered triangular slivers above the left-endpoint rectangles as $n \to \infty$?

**Hint:**
Consider the limit of rectangle height mismatch as strip width approaches zero.

**Solution:**
**Answer:**
1. The slivers shrink in area to zero.
2. The sum of rectangle areas converges precisely to the area under the curve $\int_a^b f(x)\,dx$.

---

## Card 16
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [quiz, multiple-choice, arctan]
- **Source:** quiz-q5

**Front:**
Evaluate $\lim_{n \to \infty} \sum_{r=1}^{n} \frac{r}{n^2 + r^2}$.
A) $\ln 2$
B) $\frac{1}{2}\ln 2$
C) $\frac{\pi}{4}$
D) $\frac{1}{2}\ln 5$

**Hint:**
Factor $n^2$ to get $\int_0^1 \frac{x}{1+x^2}\,dx$ and use $u = 1+x^2$.

**Solution:**
**Answer:**
1. Correct Option: B
2. Explanation: $\int_0^1 \frac{x}{1+x^2}\,dx = \left[ \frac{1}{2}\ln(1+x^2) \right]_0^1 = \frac{1}{2}\ln 2 - 0 = \frac{1}{2}\ln 2$.

---

## Card 17
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [definition, definite-integral, bounds]
- **Source:** lesson-intro

**Front:**
What are the integration bounds $a$ and $b$ representing geometrically in $\int_a^b f(x)\,dx$?

**Hint:**
They are vertical lines bounding the region of integration along the $x$-axis.

**Solution:**
**Answer:**
1. $x = a$ is the lower bound (starting vertical line).
2. $x = b$ is the upper bound (ending vertical line).

---

## Card 18
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [formula, exponential-series, limits]
- **Source:** exp-series

**Front:**
State the definite integral for $\lim_{n \to \infty} \frac{1}{n} \sum_{r=1}^{n} e^{r/n}$.

**Hint:**
Identify $f(x) = e^x$ on $[0, 1]$.

**Solution:**
**Answer:**
1. $\int_0^1 e^x\,dx$.
2. Evaluating gives $[e^x]_0^1 = e - 1$.

---

## Card 19
- **Type:** application
- **Difficulty:** hard
- **Tags:** [application, inverse-tangent, limits]
- **Source:** quiz-q6

**Front:**
Evaluate $\lim_{n \to \infty} \left( \frac{n}{n^2+1^2} + \frac{n}{n^2+2^2} + \dots + \frac{n}{5n^2} \right)$.

**Hint:**
Recognize the last term as $\frac{n}{n^2 + (2n)^2}$ so the upper limit is $2$.

**Solution:**
**Answer:**
1. Series is $\sum_{r=1}^{2n} \frac{n}{n^2+r^2} = \int_0^2 \frac{dx}{1+x^2}$.
2. Evaluating gives $[\tan^{-1} x]_0^2 = \tan^{-1}(2)$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [quiz, multiple-choice, advanced-series]
- **Source:** quiz-q6-options

**Front:**
What is the exact value of $\lim_{n \to \infty} \sum_{r=1}^{2n} \frac{n}{n^2 + r^2}$?
A) $\frac{\pi}{4}$
B) $\tan^{-1}(2)$
C) $\tan^{-1}(4)$
D) $\frac{1}{2}\ln 5$

**Hint:**
Integrate $\frac{1}{1+x^2}$ from $0$ to $2$.

**Solution:**
**Answer:**
1. Correct Option: B
2. Explanation: $\int_0^2 \frac{dx}{1+x^2} = \tan^{-1}(2) - \tan^{-1}(0) = \tan^{-1}(2)$.

