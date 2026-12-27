---
deckId: "jee-mathematics-definite-integration-splitting-and-piecewise-properties-deck-01"
lessonId: "jee-mathematics-definite-integration-splitting-and-piecewise-properties"
title: "Basic Properties and Splitting Intervals - Deck 1"
subject: "Mathematics"
chapter: "Definite Integration"
description: "Core properties of definite integrals including dummy variables, reversing limits, interval splitting, and fundamental evaluations."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [definite-integral, geometry, signed-area]
- **Source:** lesson-intro

**Front:** What geometric quantity does a definite integral $\int_{a}^{b} f(x)\,dx$ fundamentally represent on the interval $[a, b]$?

**Hint:** Think about regions above and below the horizontal axis.

**Solution:**
**Answer:** The net signed area under the curve $y = f(x)$ from $x = a$ to $x = b$, where areas above the $x$-axis are counted positive and areas below are counted negative.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [dummy-variable, integration-property]
- **Source:** property-p1

**Front:** Why is the variable of integration in $\int_{a}^{b} f(x)\,dx$ referred to as a "dummy variable"?

**Hint:** Consider whether changing the symbol affects the evaluated numerical value.

**Solution:**
**Answer:** Because the evaluated numerical value depends solely on the function $f$ and the limits $a$ and $b$; the variable name disappears once integration limits are substituted.

---

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [dummy-variable, property-p1]
- **Source:** property-p1

**Front:** State Property P-1 concerning the change of dummy variable in a definite integral.

**Hint:** Relate $\int_{a}^{b} f(x)\,dx$ to an integral using variable $t$.

**Solution:**
**Answer:** $\int_{a}^{b} f(x)\,dx = \int_{a}^{b} f(t)\,dt$

---

## Card 4
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [fundamental-theorem, dummy-variable, proof]
- **Source:** property-p1

**Front:** Using the Fundamental Theorem of Calculus, prove that $\int_{a}^{b} f(x)\,dx = \int_{a}^{b} f(t)\,dt$.

**Hint:** Let $F$ be an antiderivative where $F'(x) = f(x)$ and $F'(t) = f(t)$.

**Solution:**
**Answer:** 
1. By FTC, $\int_{a}^{b} f(x)\,dx = F(b) - F(a)$.
2. Similarly, $\int_{a}^{b} f(t)\,dt = F(b) - F(a)$.
3. Since both equal $F(b) - F(a)$, the two integrals are equal.

---

## Card 5
- **Type:** application
- **Difficulty:** medium
- **Tags:** [substitution, ftc, derivative]
- **Source:** example-1

**Front:** If $\frac{d}{dx} f(x) = \frac{e^{\sin x}}{x}$ for $x > 0$, evaluate $\int_{1}^{4} \frac{2e^{\sin(x^2)}}{x}\,dx$ in terms of function $f$.

**Hint:** Multiply numerator and denominator by $x$ and use substitution $t = x^2$.

**Solution:**
**Answer:** 
1. Rewrite as $\int_{1}^{4} \frac{2x e^{\sin(x^2)}}{x^2}\,dx$.
2. Substitute $t = x^2 \implies dt = 2x\,dx$, changing limits to $1$ and $16$.
3. Result is $\int_{1}^{16} \frac{e^{\sin t}}{t}\,dt = f(16) - f(1)$.

---

## Card 6
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [reversing-limits, property-p2]
- **Source:** property-p2

**Front:** What happens to the value of a definite integral when you interchange its upper and lower limits of integration?

**Hint:** Think about reversing the direction of integration along the $x$-axis.

**Solution:**
**Answer:** The integral is negated: $\int_{a}^{b} f(x)\,dx = -\int_{b}^{a} f(x)\,dx$.

---

## Card 7
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [zero-width, limits]
- **Source:** property-p2

**Front:** What is the value of $\int_{a}^{a} f(x)\,dx$ for any function $f$ defined at $x = a$?

**Hint:** Use Property P-2 where upper and lower limits are identical.

**Solution:**
**Answer:** $\int_{a}^{a} f(x)\,dx = 0$, because $\int_{a}^{a} f(x)\,dx = -\int_{a}^{a} f(x)\,dx \implies 2\int_{a}^{a} f(x)\,dx = 0$.

---

## Card 8
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [property-p2, proof]
- **Source:** property-p2

**Front:** Prove Property P-2 ($\int_{a}^{b} f(x)\,dx = -\int_{b}^{a} f(x)\,dx$) using antiderivatives.

**Hint:** Use FTC with $F(b) - F(a)$ and factor out a negative sign.

**Solution:**
**Answer:** 
1. Let $F$ be an antiderivative of $f$. By FTC, $\int_{a}^{b} f(x)\,dx = F(b) - F(a)$.
2. Rewrite as $-\big(F(a) - F(b)\big)$.
3. By FTC, $F(a) - F(b) = \int_{b}^{a} f(x)\,dx$, yielding $-\int_{b}^{a} f(x)\,dx$.

---

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [signed-area, reversing-limits]
- **Source:** example-3

**Front:** If a curve has signed regions between $a$ and $b$ with total left-to-right area equal to $10$, what is $\int_{b}^{a} f(x)\,dx$?

**Hint:** Apply Property P-2.

**Solution:**
**Answer:** $\int_{b}^{a} f(x)\,dx = -\int_{a}^{b} f(x)\,dx = -10$.

---

## Card 10
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [dummy-variable, limits, substitution]
- **Source:** example-2

**Front:** Compare the role of dummy variables in P-1 with limit reversal in P-2 when transforming integrals.

**Hint:** Dummy variables rename the axis without changing limits; limit reversal swaps endpoints and negates the result.

**Solution:**
**Answer:** P-1 changes the integration variable without altering bounds or value, whereas P-2 swaps the lower and upper limits, introducing a negative sign.

---

## Card 11
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, limits]
- **Source:** common-mistakes

**Front:** What is the most common error when applying substitution to definite integrals like $\int_{1}^{4} g(x^2)\,dx$?

**Hint:** Think about what happens to the boundaries $1$ and $4$.

**Solution:**
**Answer:** Failing to update the limits of integration ($1$ and $4$) to match the new variable $t = x^2$ (which becomes $1$ and $16$).

---

## Card 12
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [interval-splitting, property-p3]
- **Source:** property-p3

**Front:** State Property P-3 regarding the splitting of an interval of integration into sub-intervals.

**Hint:** Express $\int_{a}^{b} f(x)\,dx$ as the sum of two integrals meeting at $c$.

**Solution:**
**Answer:** $\int_{a}^{b} f(x)\,dx = \int_{a}^{c} f(x)\,dx + \int_{c}^{b} f(x)\,dx$ for any real number $c$.

---

## Card 13
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [splitting-intervals, proof]
- **Source:** property-p3

**Front:** Prove Property P-3 using antiderivatives $F(x)$ where $F'(x) = f(x)$.

**Hint:** Write out $F(c) - F(a)$ plus $F(b) - F(c)$.

**Solution:**
**Answer:** 
1. $\int_{a}^{c} f(x)\,dx + \int_{c}^{b} f(x)\,dx = (F(c) - F(a)) + (F(b) - F(c))$.
2. The $F(c)$ terms cancel out.
3. Leaves $F(b) - F(a) = \int_{a}^{b} f(x)\,dx$.

---

## Card 14
- **Type:** application
- **Difficulty:** medium
- **Tags:** [piecewise-function, interval-splitting]
- **Source:** example-4

**Front:** If $f(x) = \begin{cases} x + 3, & x < 3 \\ 3x^2 + 1, & x \ge 3 \end{cases}$, how do you evaluate $\int_{2}^{5} f(x)\,dx$?

**Hint:** The formula switches at $x = 3$. Split the integral at $c = 3$.

**Solution:**
**Answer:** 
1. Split at $x = 3$: $\int_{2}^{3} (x + 3)\,dx + \int_{3}^{5} (3x^2 + 1)\,dx$.
2. Evaluate first part: $\left[\frac{x^2}{2} + 3x\right]_{2}^{3} = \frac{5}{2} + 3$.
3. Evaluate second part: $[x^3 + x]_{3}^{5} = 130 - 30 = 100$. Sum gives $\frac{211}{2}$.

---

## Card 15
- **Type:** application
- **Difficulty:** medium
- **Tags:** [absolute-value, interval-splitting]
- **Source:** example-5

**Front:** What is the standard strategy for evaluating $\int_{2}^{8} |x - 5|\,dx$?

**Hint:** Find where the expression inside the modulus changes sign.

**Solution:**
**Answer:** 
1. The inner expression $x - 5 = 0$ at $x = 5$.
2. Split the integral at $x = 5$: $\int_{2}^{5} -(x - 5)\,dx + \int_{5}^{8} (x - 5)\,dx$.
3. Evaluate both pieces to get $9/2 + 9/2 = 9$.

---

## Card 16
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [interval-splitting, external-split, limits]
- **Source:** example-6

**Front:** Does Property P-3 ($\int_{a}^{b} = \int_{a}^{c} + \int_{c}^{b}$) hold if the intermediate point $c$ lies outside the interval $[a, b]$? Explain briefly.

**Hint:** Think about how Property P-2 handles reversed integration limits.

**Solution:**
**Answer:** Yes, it holds because if $c > b$, the second integral $\int_{c}^{b}$ has reversed limits and automatically acts as $-\int_{b}^{c}$, preserving algebraic cancellation.

---

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [isolated-points, continuity]
- **Source:** common-mistakes

**Front:** Does changing the value of a piecewise function at a single isolated point (e.g., $f(0) = 2$ instead of $0$) change the value of its definite integral?

**Hint:** What is the area of a vertical line segment of nonzero height and zero width?

**Solution:**
**Answer:** No. Changing a function's value at finitely many isolated points has zero effect on the definite integral because a single point has zero width.

---

## Card 18
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [visualization, piecewise-linear]
- **Source:** lesson-intro

**Front:** When a function graph consists of multiple straight-line segments joining at specific breakpoints, what graphical feature dictates where you must split your integration interval?

**Hint:** Look at where corners or formula changes occur.

**Solution:**
**Answer:** The breakpoints (vertices or corners) where the defining analytical formula or slope of the function changes.

---

## Card 19
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [greatest-integer, decreasing-functions, inequalities]
- **Source:** common-mistakes

**Front:** When solving $[\cot^{-1} x] = n$, why must you be careful when taking the cotangent of inequalities?

**Hint:** $\cot \theta$ is a strictly decreasing function on $(0, \pi)$.

**Solution:**
**Answer:** Because $\cot \theta$ is strictly decreasing on $(0, \pi)$, applying the cotangent function reverses all inequality signs (e.g., $2 \le \cot^{-1} x < 3 \implies \cot 3 < x \le \cot 2$).

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [practice, evaluation, property-p3]
- **Source:** quick-check-2

**Front:** Evaluate $\int_{0}^{3} f(x)\,dx$ where $f(x) = \begin{cases} x^2, & 0 < x < 2 \\ 3x - 4, & 2 \le x < 3 \end{cases}$.

**Hint:** Split at $x = 2$ and integrate each polynomial branch separately.

**Solution:**
**Answer:** 
1. Split at $x = 2$: $\int_{0}^{2} x^2\,dx + \int_{2}^{3} (3x - 4)\,dx$.
2. First integral: $\left[\frac{x^3}{3}\right]_{0}^{2} = \frac{8}{3}$.
3. Second integral: $\left[\frac{3x^2}{2} - 4x\right]_{2}^{3} = \left(\frac{27}{2} - 12\---(6 - 8)\right) = \frac{3}{2} + 2 = \frac{7}{2}$.
4. Sum: $\frac{8}{3} + \frac{7}{2} = \frac{16 + 21}{6} = \frac{37}{6}$.
