---
deckId: "jee-mathematics-definite-integration-sum-of-series-using-integration-deck-01"
lessonId: "jee-mathematics-definite-integration-sum-of-series-using-integration"
title: "Sum of Infinite Series Using Definite Integration - Deck 1"
subject: "Mathematics"
chapter: "Definite Integration"
description: "Core definitions, Riemann sum limits, unit-interval conversions, and standard first-principles integration of series."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [series, riemann-sum, fundamentals]
- **Source:** lesson-intro
- **Asset:** assets/riemann-left-sum.webp

**Front:**
What geometric concept does a Riemann sum approximate as the number of subintervals $n$ approaches infinity?

**Hint:**
Think about slicing a region bounded by a curve $y = f(x)$ and the $x$-axis into thin vertical strips.

**Solution:**
**Answer:**
1. The total area bounded by the curve $y = f(x)$, the $x$-axis, and the vertical lines $x = a$ and $x = b$.
2. As $n \to \infty$ and strip width $h \to 0$, the sum of rectangular strip areas converges exactly to the definite integral $\int_a^b f(x)\,dx$.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [formula, limit-of-sum, unit-interval]
- **Source:** standard-form

**Front:**
State the standard unit-interval definite integral formula for the limit of a sum as $n \to \infty$.

**Hint:**
Consider the interval $[0, 1]$ where width $h = \frac{1}{n}$ and the sum runs from $r=0$ to $n-1$.

**Solution:**
**Answer:**
1. $\int_0^1 f(x)\,dx = \lim_{n \to \infty} \frac{1}{n} \sum_{r=0}^{n-1} f\left(\frac{r}{n}\right)$.
2. Alternatively, the upper limit of the summation index can be $n$ without changing the limiting value for continuous functions.

---

## Card 3
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [derivation, first-principles, limits]
- **Source:** ab-initio-method

**Front:**
Explain how the step width $h$ and partition points $x_r$ are defined when dividing a general interval $[a, b]$ into $n$ equal parts for a limit of a sum.

**Hint:**
The total length of the interval is $b - a$, divided equally among $n$ strips.

**Solution:**
**Answer:**
1. Step width $h = \frac{b-a}{n}$.
2. Partition points are $x_r = a + rh$ for $r = 0, 1, 2, \dots, n$, so $x_0 = a$ and $x_n = b$.

---

## Card 4
- **Type:** application
- **Difficulty:** easy
- **Tags:** [application, harmonic-series, limits]
- **Source:** example-2

**Front:**
Evaluate the limit $\lim_{n \to \infty} \left( \frac{1}{n+1} + \frac{1}{n+2} + \dots + \frac{1}{3n} \right)$ using definite integration.

**Hint:**
Express the sum in sigma notation with index $r$ running from $1$ to $2n$ or $0$ to $2n$, then factor out $\frac{1}{n}$.

**Solution:**
**Answer:**
1. Write as $\lim_{n \to \infty} \sum_{r=1}^{2n} \frac{1}{n + r} = \lim_{n \to \infty} \frac{1}{n} \sum_{r=1}^{2n} \frac{1}{1 + r/n}$.
2. Lower limit is $0$, upper limit is $2$.
3. Evaluate $\int_0^2 \frac{dx}{1+x} = [\ln(1+x)]_0^2 = \ln 3$.

---

## Card 5
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [comparison, limits, endpoints]
- **Source:** unit-interval-form

**Front:**
Why does changing the summation index from $r=0$ to $n-1$ versus $r=1$ to $n$ yield the same definite integral limit $\int_0^1 f(x)\,dx$ as $n \to \infty$?

**Hint:**
Look at the difference between the two sums in terms of boundary terms divided by $n$.

**Solution:**
**Answer:**
1. The difference between the two index ranges consists of at most two boundary terms divided by $n$ (e.g., $\frac{f(1) - f(0)}{n}$).
2. As $n \to \infty$, this difference approaches $0$, so both index ranges converge to the exact same definite integral.

---

## Card 6
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [trap, limits, interval-bounds]
- **Source:** four-step-method

**Front:**
What is the most common mistake when determining the upper limit of integration for a series where the last term has numerator $kn$ instead of $n$?

**Hint:**
Check how $r_{\text{last}}$ scales with $n$ when taking $\lim_{n \to \infty} \frac{r_{\text{last}}}{n}$.

**Solution:**
**Answer:**
1. Mistake: Automatically assuming the upper limit is always $1$ regardless of the last term's index.
2. Correction: The upper limit is $\lim_{n \to \infty} \frac{r_{\text{last}}}{n}$. If the last term corresponds to $r = kn$, the upper limit is $k$, not $1$.

---

## Card 7
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [diagram, riemann-sum, geometry]
- **Source:** lesson-intro
- **Asset:** assets/riemann-left-sum.webp

**Front:**
What do the rectangular strips in `assets/riemann-left-sum.webp` represent when estimating the area under $y = f(x)$?

**Hint:**
Examine how the height of each strip is chosen relative to the subinterval endpoints.

**Solution:**
**Answer:**
1. Left-endpoint rectangular strips of equal width $h$.
2. Their combined area approximates $\int_a^b f(x)\,dx$, converging to the exact integral as strip width approaches zero.

---

## Card 8
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [quiz, multiple-choice, limits]
- **Source:** quiz-q1

**Front:**
For a continuous function $f$ on $[0, 1]$, what does $\lim_{n \to \infty} \frac{1}{n} \sum_{r=0}^{n-1} f\left(\frac{r}{n}\right)$ evaluate to?
A) $\int_0^1 f(x)\,dx$
B) $\int_1^n f(x)\,dx$
C) $\int_0^1 x f(x)\,dx$
D) $f(1) - f(0)$

**Hint:**
Identify the interval $[a, b]$ where $a = \lim(0/n) = 0$ and $b = \lim(n/n) = 1$.

**Solution:**
**Answer:**
1. Correct Option: A
2. Explanation: By definition of the definite integral as the limit of a Riemann sum on $[0, 1]$, the expression transforms directly into $\int_0^1 f(x)\,dx$.

---

## Card 9
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [definition, ab-initio, first-principles]
- **Source:** ab-initio-method

**Front:**
What is meant by evaluating a definite integral "by first principles" or the "ab-initio method" in the context of series limits?

**Hint:**
It involves evaluating the limit of the sum directly using algebraic summation formulas without antiderivatives.

**Solution:**
**Answer:**
1. Evaluating $\lim_{n \to \infty} h \sum f(a+rh)$ directly using series summation formulas (like $\sum k^2$) before taking the limit.
2. Verifies the fundamental connection between discrete summation and continuous integration.

---

## Card 10
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [formula, four-step-method, conversion]
- **Source:** four-step-method

**Front:**
List the four systematic steps required to convert a limit of a sum into a definite integral.

**Hint:**
Think about $\frac{1}{n}$, sigma notation, replacement of variables, and evaluation of limit boundaries.

**Solution:**
**Answer:**
1. Isolate $\frac{1}{n}$ and write general term as $f(r/n)$.
2. Express the series limit as $\lim_{n \to \infty} \sum \frac{1}{n} f(r/n)$.
3. Replace $\frac{r}{n} \to x$, $\frac{1}{n} \to dx$, and $\sum \to \int$.
4. Determine lower limit $\lim(r_{\text{first}}/n)$ and upper limit $\lim(r_{\text{last}}/n)$.

---

## Card 11
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [derivation, polynomial-series, squares]
- **Source:** example-1

**Front:**
When evaluating $\int_0^2 (x^2+1)\,dx$ from first principles, what standard algebraic summation formula is used for $\sum_{k=1}^{n-1} k^2$?

**Hint:**
Recall the sum of squares formula up to $n-1$ terms.

**Solution:**
**Answer:**
1. $\sum_{k=1}^{n-1} k^2 = \frac{(n-1)n(2n-1)}{6}$.
2. Substituting this into the expanded Riemann sum allows taking the limit as $n \to \infty$ to obtain $\frac{14}{3}$.

---

## Card 12
- **Type:** application
- **Difficulty:** easy
- **Tags:** [application, shifted-harmonic, logs]
- **Source:** example-3

**Front:**
Evaluate $\lim_{n \to \infty} \left( \frac{1}{2n+1} + \frac{1}{2n+2} + \dots + \frac{1}{6n} \right)$.

**Hint:**
Rewrite the last denominator $6n$ as $2n + 4n$ so the number of terms is $4n$.

**Solution:**
**Answer:**
1. Sum is $\sum_{r=1}^{4n} \frac{1}{2n+r} = \int_0^4 \frac{dx}{2+x}$.
2. Integrating gives $[\ln(2+x)]_0^4 = \ln 6 - \ln 2 = \ln 3$.

---

## Card 13
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [comparison, convergence, riemann]
- **Source:** unit-interval-form

**Front:**
Compare left-endpoint Riemann sums and right-endpoint Riemann sums in terms of limit convergence as $n \to \infty$.

**Hint:**
Do they yield different values for continuous functions on $[a, b]$?

**Solution:**
**Answer:**
1. Left-endpoint sums use $f(a+rh)$ while right-endpoint sums use $f(a+rh)$ with shifted indices.
2. For any continuous function, both converge to the exact same definite integral value $\int_a^b f(x)\,dx$ as $n \to \infty$.

---

## Card 14
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [trap, factoring, denominator]
- **Source:** example-5-hint

**Front:**
When evaluating $\lim_{n \to \infty} \sum_{r=1}^{n} \frac{n}{n^2 + r^2}$, what common error occurs if you fail to factor out $n$ or $n^2$ correctly?

**Hint:**
You need to create a $\frac{1}{n}$ factor outside the sum and $\frac{r}{n}$ inside the function.

**Solution:**
**Answer:**
1. Error: Leaving $n$ in the numerator and denominator without isolating $\frac{1}{n}$.
2. Correction: Divide numerator and denominator by $n^2$ to get $\frac{1}{n} \cdot \frac{1}{1 + (r/n)^2}$, cleanly isolating $\frac{1}{n}$ as $dx$.

---

## Card 15
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [diagram, convergence, strips]
- **Source:** unit-interval-form
- **Asset:** assets/riemann-sum-convergence.webp

**Front:**
What does `assets/riemann-sum-convergence.webp` illustrate regarding subinterval width reduction?

**Hint:**
Observe how approximation error changes as strip width shrinks.

**Solution:**
**Answer:**
1. As subinterval width shrinks toward zero, approximation error vanishes.
2. Riemann sums converge uniformly to the exact area under the curve defined by the definite integral.

---

## Card 16
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [quiz, multiple-choice, logs]
- **Source:** quiz-q2

**Front:**
Evaluate $\lim_{n \to \infty} \left( \frac{1}{3n+1} + \frac{1}{3n+2} + \dots + \frac{1}{6n} \right)$.
A) $\ln 3$
B) $\ln 2$
C) $\ln 6$
D) $\frac{1}{3}\ln 2$

**Hint:**
Express the last term as $3n + 3n$, giving an upper limit of $3$ and lower limit of $0$ for $\int_0^3 \frac{dx}{3+x}$.

**Solution:**
**Answer:**
1. Correct Option: B
2. Explanation: $\int_0^3 \frac{dx}{3+x} = [\ln(3+x)]_0^3 = \ln 6 - \ln 3 = \ln 2$.

---

## Card 17
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [definition, partition, mesh]
- **Source:** lesson-intro

**Front:**
What is a "partition" of a closed interval $[a, b]$ in the definition of definite integrals?

**Hint:**
It is a finite set of points dividing the interval into smaller subintervals.

**Solution:**
**Answer:**
1. A set of points $a = x_0 < x_1 < x_2 < \dots < x_n = b$ dividing $[a, b]$ into $n$ subintervals $[x_{r-1}, x_r]$.
2. The maximum subinterval width is called the mesh size of the partition.

---

## Card 18
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [formula, sigma-identities, cubes]
- **Source:** example-1

**Front:**
State the algebraic sum formula for $\sum_{k=1}^{n} k^3$ used in limits of polynomial series.

**Hint:**
It is the square of the sum of first $n$ natural numbers.

**Solution:**
**Answer:**
1. $\sum_{k=1}^{n} k^3 = \left( \frac{n(n+1)}{2} \right)^2$.
2. Used when evaluating limits of sums involving $r^3 / n^4$.

---

## Card 19
- **Type:** application
- **Difficulty:** medium
- **Tags:** [application, powers, limits]
- **Source:** example-4

**Front:**
Evaluate $\lim_{n \to \infty} \frac{1^3 + 2^3 + 3^3 + \dots + n^3}{n^4}$.

**Hint:**
Write as $\lim_{n \to \infty} \frac{1}{n} \sum_{r=1}^{n} \left(\frac{r}{n}\right)^3$.

**Solution:**
**Answer:**
1. Convert to integral $\int_0^1 x^3\,dx$.
2. Evaluate $\left[ \frac{x^4}{4} \right]_0^1 = \frac{1}{4}$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz, multiple-choice, trigonometry]
- **Source:** quiz-q3

**Front:**
Evaluate $\lim_{n \to \infty} \sum_{r=1}^{n} \frac{1}{n} \cos\left(\frac{\pi r}{2n}\right)$.
A) $\frac{\pi}{2}$
B) $1$
C) $\frac{2}{\pi}$
D) $0$

**Hint:**
Convert to $\int_0^1 \cos\left(\frac{\pi x}{2}\right)\,dx$ and integrate.

**Solution:**
**Answer:**
1. Correct Option: C
2. Explanation: $\int_0^1 \cos\left(\frac{\pi x}{2}\right)\,dx = \left[ \frac{2}{\pi}\sin\left(\frac{\pi x}{2}\right) \right]_0^1 = \frac{2}{\pi}(1 - 0) = \frac{2}{\pi}$.

