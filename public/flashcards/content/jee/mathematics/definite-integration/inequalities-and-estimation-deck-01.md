---
deckId: "jee-mathematics-definite-integration-inequalities-and-estimation-deck-01"
lessonId: "jee-mathematics-definite-integration-inequalities-and-estimation"
title: "Inequalities and Estimation of Definite Integrals - Deck 1"
subject: "Mathematics"
chapter: "Definite Integration"
description: "Core foundational flashcards covering non-negativity, comparison properties, triangle inequalities, and bounding integrals via min-max values."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [non-negativity, definite-integral, fundamentals]
- **Source:** lesson-1

**Front:** 
What does the non-negativity property of definite integrals state for a continuous function $f(x)$ on $[a, b]$ where $a < b$?

**Hint:** 
Think about the geometric interpretation of a definite integral as algebraic area under a curve. If the curve never dips below the $x$-axis, what must its area be?

**Solution:**
**Answer:**
1. If $f(x) \ge 0$ for all $x \in [a, b]$ with $a < b$, then $\int_a^b f(x)\,dx \ge 0$.
2. Geometrically, the region lies entirely on or above the $x$-axis, meaning the net area cannot be negative.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [zero-integral, continuity, non-negativity]
- **Source:** lesson-1

**Front:** 
Under what condition does $\int_a^b f(x)\,dx = 0$ imply that $f(x) = 0$ for all $x \in [a, b]$, given $a < b$?

**Hint:** 
Consider what happens to the integral if a continuous function is positive at even a single point in the interval.

**Solution:**
**Answer:**
1. The function $f(x)$ must be **continuous** and satisfy $f(x) \ge 0$ on $[a, b]$.
2. If $f(x) > 0$ at any point, continuity ensures a positive integral over a small neighborhood, contradicting a total integral of zero.

---

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [comparison-property, inequalities, integrands]
- **Source:** lesson-1

**Front:** 
State the comparison property for two integrable functions $f(x)$ and $g(x)$ on $[a, b]$ where $a < b$.

**Hint:** 
If every point on curve $y = f(x)$ lies on or below curve $y = g(x)$, how do their respective net areas compare?

**Solution:**
**Answer:**
1. If $f(x) \le g(x)$ for all $x \in [a, b]$ with $a < b$, then $\int_a^b f(x)\,dx \le \int_a^b g(x)\,dx$.
2. If $f(x) < g(x)$ strictly on $(a, b)$, then $\int_a^b f(x)\,dx < \int_a^b g(x)\,dx$.

---

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [triangle-inequality, absolute-value, integrals]
- **Source:** lesson-1

**Front:** 
What is the triangle inequality for definite integrals of an integrable function $f(x)$ on $[a, b]$ ($a < b$)?

**Hint:** 
Relate the absolute value of a sum/integral to the integral of the absolute values, similar to $|a+b| \le |a|+|b|$.

**Solution:**
**Answer:**
1. The inequality states that $\left|\int_a^b f(x)\,dx\right| \le \int_a^b |f(x)|\,dx$.
2. This follows from bounding $f(x)$ between $-|f(x)|$ and $|f(x)|$ and integrating across $[a, b]$.

---

## Card 5
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [comparison-property, proof, linearity]
- **Source:** lesson-1

**Front:** 
Outline the step-by-step proof of the comparison property $\int_a^b f(x)\,dx \le \int_a^b g(x)\,dx$ given $f(x) \le g(x)$ on $[a, b]$.

**Hint:** 
Define a auxiliary difference function $h(x) = g(x) - f(x)$ and apply the non-negativity property.

**Solution:**
**Answer:**
1. Let $h(x) = g(x) - f(x) \ge 0$ on $[a, b]$.
2. By non-negativity, $\int_a^b h(x)\,dx \ge 0$.
3. By linearity, $\int_a^b g(x)\,dx - \int_a^b f(x)\,dx \ge 0$, which yields the result.

---

## Card 6
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [triangle-inequality, proof, absolute-value]
- **Source:** lesson-1

**Front:** 
How is the triangle inequality for definite integrals $\left|\int_a^b f(x)\,dx\right| \le \int_a^b |f(x)|\,dx$ formally derived?

**Hint:** 
Use the double inequality $-|f(x)| \le f(x) \le |f(x)|$ and integrate all three parts.

**Solution:**
**Answer:**
1. Note that $-|f(x)| \le f(x) \le |f(x)|$ for all $x$.
2. Integrate across $[a, b]$: $-\int_a^b |f(x)|\,dx \le \int_a^b f(x)\,dx \le \int_a^b |f(x)|\,dx$.
3. This compound inequality directly implies the absolute value bound.

---

## Card 7
- **Type:** application
- **Difficulty:** medium
- **Tags:** [estimating-integrals, exponential, comparison]
- **Source:** lesson-1

**Front:** 
By comparing $e^{x^2}$ with $1$ and $e^x$ on $(0, 1)$, what standard integral bounds are established for $\int_0^1 e^{x^2}\,dx$?

**Hint:** 
Use $0 < x^2 < x$ on $(0, 1)$ and exponentiate.

**Solution:**
**Answer:**
1. On $(0, 1)$, $0 < x^2 < x \implies 1 < e^{x^2} < e^x$.
2. Integrating from $0$ to $1$ gives $\int_0^1 1\,dx < \int_0^1 e^{x^2}\,dx < \int_0^1 e^x\,dx$.
3. Evaluating yields $1 < \int_0^1 e^{x^2}\,dx < e - 1$.

---

## Card 8
- **Type:** application
- **Difficulty:** hard
- **Tags:** [triangle-inequality, bounds, algebraic-inequality]
- **Source:** lesson-1

**Front:** 
If $|f(x) - f(a)| < |x^2 - a^2|$ for $x \in [a, b]$ ($0 < a < b$), evaluate the upper bound for $\left|\int_a^b \frac{f(x) - f(a)}{x + a}\,dx\right|$.

**Hint:** 
Move the absolute value inside the integral and factor $|x^2 - a^2|$.

**Solution:**
**Answer:**
1. Using triangle inequality, integral magnitude $\le \int_a^b \frac{|f(x) - f(a)|}{x + a}\,dx$.
2. Substitute $|f(x) - f(a)| < |x - a|(x + a)$: integrand simplifies to $|x - a| = x - a$.
3. Integrating $x - a$ from $a$ to $b$ gives $\frac{(b-a)^2}{2} = \frac{(a-b)^2}{2}$.

---

## Card 9
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [integrand-comparison, powers, interval-0-1]
- **Source:** lesson-1

**Front:** 
Without evaluating, determine which integral is larger: $\int_0^{\pi/2} \sin^2 x\,dx$ or $\int_0^{\pi/2} \sin x\,dx$.

**Hint:** 
Compare $\sin^2 x$ and $\sin x$ on the interval $\left(0, \frac{\pi}{2}\right)$.

**Solution:**
**Answer:**
1. For $x \in \left(0, \frac{\pi}{2}\right)$, $0 < \sin x < 1$, so multiplying by $\sin x$ gives $\sin^2 x < \sin x$.
2. By the comparison property, $\int_0^{\pi/2} \sin^2 x\,dx < \int_0^{\pi/2} \sin x\,dx$.

---

## Card 10
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [inequality-ordering, denominators, reciprocals]
- **Source:** lesson-quiz

**Front:** 
For $x \in (0, 1)$, order the functions $f_1(x) = \frac{1}{9 - x^2}$, $f_2(x) = \frac{1}{9 - 2x^2}$, and $f_3(x) = \frac{1}{9 - x^2 - x^3}$ from smallest to largest.

**Hint:** 
Compare $x^2$, $x^2 + x^3$, and $2x^2$ for $x \in (0, 1)$, then subtract from $9$ and take reciprocals.

**Solution:**
**Answer:**
1. For $x \in (0, 1)$, $x^2 < x^2 + x^3 < 2x^2$.
2. Subtracting from $9$ reverses inequality: $9 - 2x^2 < 9 - x^2 - x^3 < 9 - x^2$.
3. Taking reciprocals reverses again: $\frac{1}{9 - x^2} < \frac{1}{9 - x^2 - x^3} < \frac{1}{9 - 2x^2}$, so $f_1 < f_3 < f_2$.

---

## Card 11
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, net-area, non-negativity]
- **Source:** lesson-1

**Front:** 
Why is the deduction "$\int_a^b f(x)\,dx > 0 \implies f(x) > 0$ for all $x \in [a, b]$" logically incorrect?

**Hint:** 
Consider what a definite integral actually computes (net algebraic area vs. total geometric area).

**Solution:**
**Answer:**
1. A definite integral measures *net* algebraic area.
2. A function can dip below the $x$-axis on part of $[a, b]$ and still yield a positive integral if the positive area above the axis outweighs the negative area below.

---

## Card 12
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, critical-points, endpoints]
- **Source:** lesson-2

**Front:** 
What is the primary danger when finding the global minimum $m$ and maximum $M$ of an integrand $f(x)$ on $[a, b]$ by only checking endpoints $x = a$ and $x = b$?

**Hint:** 
Think about interior local extrema or critical points where $f'(x) = 0$.

**Solution:**
**Answer:**
1. The global extrema can occur at interior critical points where $f'(x) = 0$ or where $f'(x)$ is undefined.
2. Checking only endpoints misses interior peaks or valleys, leading to incorrect bounding values $m$ and $M$.

---

## Card 13
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [darboux-bounds, rectangles, geometric-estimation]
- **Source:** lesson-2
- **Asset:** assets/darboux-bounds-svg.webp

**Front:** 
In the Darboux rectangle bounding diagram (`assets/darboux-bounds-svg.webp`), how are the lower and upper bounds geometrically constructed?

**Hint:** 
Look at how rectangle heights relate to the minimum and maximum function values on subintervals.

**Solution:**
**Answer:**
**Asset:** assets/darboux-bounds-svg.webp
1. Lower rectangles use the minimum function height on each subinterval to underestimate the area.
2. Upper rectangles use the maximum function height on each subinterval to overestimate the area, trapping the curve.

---

## Card 14
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-question, estimation, bounds]
- **Source:** lesson-quiz

**Front:** 
What lower and upper bounds are obtained for $I = \int_0^1 \frac{dx}{1 + x^2}$ using the min-max rectangle method on $[5]$?

**Hint:** 
Find the global min $m$ and max $M$ of $f(x) = \frac{1}{1 + x^2}$ on $[0, 1]$ and multiply by interval width $(1-0)$.

**Solution:**
**Answer:**
1. $f(x) = \frac{1}{1 + x^2}$ is decreasing on $[0, 1]$, so $m = f(1) = \frac{1}{2}$ and $M = f(0) = 1$.
2. Applying $m(b-a) < I < M(b-a)$ yields $\frac{1}{2} < \int_0^1 \frac{dx}{1 + x^2} < 1$.

---

## Card 15
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [min-max-bounds, least-value, greatest-value]
- **Source:** lesson-2

**Front:** 
What does the min-max theorem (rectangle bound) state for a continuous function $f(x)$ on $[a, b]$ with least value $m$ and greatest value $M$?

**Hint:** 
Trap the integral between the area of a rectangle of height $m$ and width $(b-a)$ and one of height $M$.

**Solution:**
**Answer:**
1. $m(b - a) \le \int_a^b f(x)\,dx \le M(b - a)$.
2. If $f(x)$ is non-constant, strict inequalities hold: $m(b - a) < \int_a^b f(x)\,dx < M(b - a)$.

---

## Card 16
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [rectangle-bound, min-max, integration]
- **Source:** lesson-2

**Front:** 
How do you prove the basic min-max integral bound $m(b-a) \le \int_a^b f(x)\,dx \le M(b-a)$?

**Hint:** 
Start with the definition of global extrema $m \le f(x) \le M$ and integrate across $[a, b]$.

**Solution:**
**Answer:**
1. By definition, $m \le f(x) \le M$ for all $x \in [a, b]$.
2. Integrate each term from $a$ to $b$: $\int_a^b m\,dx \le \int_a^b f(x)\,dx \le \int_a^b M\,dx$.
3. Since $m$ and $M$ are constants, evaluating gives $m(b-a) \le \int_a^b f(x)\,dx \le M(b-a)$.

---

## Card 17
- **Type:** application
- **Difficulty:** medium
- **Tags:** [rational-integral, critical-points, bounding]
- **Source:** lesson-2

**Front:** 
What are the exact bounds proven for $I = \int_0^2 \frac{5 - x}{9 - x^2}\,dx$ using critical point analysis?

**Hint:** 
Differentiate $f(x) = \frac{5 - x}{9 - x^2}$, find critical point $x=1$, evaluate at $0, 1, 2$, and apply interval width $2 - 0 = 2$.

**Solution:**
**Answer:**
1. Critical point $x=1$ yields $m = f(1) = \frac{1}{2}$; endpoint $x=2$ yields $M = f(2) = \frac{3}{5}$.
2. Multiplying by $(b-a) = 2$ gives $2 \cdot \frac{1}{2} < I < 2 \cdot \frac{3}{5}$.
3. Thus, $1 < \int_0^2 \frac{5 - x}{9 - x^2}\,dx < \frac{6}{5}$.

---

## Card 18
- **Type:** application
- **Difficulty:** hard
- **Tags:** [trigonometric-integral, polynomial-denominator, upper-bound]
- **Source:** lesson-2

**Front:** 
Prove that $\int_{10}^{19} \frac{\sin x}{1 + x^8}\,dx < 10^{-7}$ without evaluating the integral.

**Hint:** 
Bound $|\sin x| \le 1$ and $1 + x^8 > 10^8$ on the interval of integration, then integrate the upper bound.

**Solution:**
**Answer:**
1. For $x \in [10, 19]$, $\frac{\sin x}{1 + x^8} \le \frac{1}{1 + 10^8} < \frac{1}{10^8} = 10^{-8}$.
2. Integrating this upper bound from $10$ to $19$ gives $(19 - 10) \cdot 10^{-8} = 9 \times 10^{-8}$.
3. Since $9 \times 10^{-8} < 10 \times 10^{-8} = 10^{-7}$, the inequality holds.

---

## Card 19
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [decreasing-functions, inverse-trig, bounds]
- **Source:** lesson-1

**Front:** 
How does the direction of integral inequalities change if $f(x) \ge g(x)$ on $[a, b]$ ($a < b$)?

**Hint:** 
Apply the comparison property to $g(x) \le f(x)$.

**Solution:**
**Answer:**
1. If $f(x) \ge g(x)$ on $[a, b]$, then $\int_a^b f(x)\,dx \ge \int_a^b g(x)\,dx$.
2. Reversing the pointwise inequality reverses the integrated inequality in the exact same direction.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [quiz-question, absolute-value, triangle-inequality]
- **Source:** lesson-quiz

**Front:** 
If $|f(x) - f(a)| < |x^2 - a^2|$ for all $x \in [a, b]$ ($0 < a < b$), what is the maximum upper bound established for $\left|\int_a^b \frac{f(x) - f(a)}{x + a}\,dx\right|$?

**Hint:** 
Use the integral triangle inequality and factor the quadratic difference in the numerator.

**Solution:**
**Answer:**
1. Magnitude $\le \int_a^b \frac{|f(x) - f(a)|}{x + a}\,dx < \int_a^b \frac{|x^2 - a^2|}{x + a}\,dx$.
2. Since $x \ge a$, $\frac{|x^2 - a^2|}{x + a} = x - a$.
3. Integrating $x - a$ from $a$ to $b$ evaluates to $\frac{(b-a)^2}{2} = \frac{(a-b)^2}{2}$.
