---
deckId: "jee-mathematics-continuity-important-properties-and-composite-continuity-deck-01"
lessonId: "jee-mathematics-continuity-important-properties-and-composite-continuity"
title: "Important Properties and Composite Function Continuity Deck 1"
subject: "Mathematics"
chapter: "Continuity"
description: "Core concepts, formulas, derivations, applications, comparisons, traps, and diagrams covering product and sum properties of continuous and discontinuous functions, closed-interval ranges, and composite function continuity."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [continuity, product-property, limits]
- **Source:** lesson-1

**Front:**
What does the standard algebraic theorem on continuity state about the product of two functions $f(x)$ and $g(x)$ that are both continuous at $x = a$?

**Hint:**
Think about the basic algebra of continuous functions regarding sums, products, and quotients.

**Solution:**
**Answer:**
1. If $f(x)$ and $g(x)$ are both continuous at $x = a$, their product $\phi(x) = f(x)g(x)$ is guaranteed to be continuous at $x = a$.
2. This follows directly from the limit product law: $\lim_{x \to a} [f(x)g(x)] = \lim_{x \to a} f(x) \cdot \lim_{x \to a} g(x) = f(a)g(a)$.

---

## Card 2
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [continuity, product-property, discontinuous-functions]
- **Source:** lesson-1

**Front:**
If $f(x)$ is continuous at $x = a$ and $g(x)$ is discontinuous at $x = a$, is the product $\phi(x) = f(x)g(x)$ necessarily discontinuous at $x = a$? Explain why or why not.

**Hint:**
Consider what happens when the continuous factor evaluates to zero at $x = a$.

**Solution:**
**Answer:**
1. No, the product $\phi(x) = f(x)g(x)$ is **not necessarily discontinuous** at $x = a$.
2. If $f(a) = 0$ and $g(x)$ is bounded near $x = a$, the continuous factor $f(x)$ forces the product to approach $0$, "healing" the discontinuity of $g(x)$.

---

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [continuity, composite-functions, domain]
- **Source:** lesson-5

**Front:**
State the primary condition required for the composite function $(g \circ f)(x) = g[f(x)]$ to be continuous at a given point $x = a$.

**Hint:**
It involves the continuity of the inner function at $a$ and the outer function at $f(a)$.

**Solution:**
**Answer:**
1. The inner function $f(x)$ must be continuous at $x = a$.
2. The outer function $g(u)$ must be continuous at the point $u = f(a)$. Under these conditions, $g[f(x)]$ is continuous at $x = a$.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [continuity, sandwich-theorem, oscillating-discontinuity]
- **Source:** lesson-1

**Front:**
What mathematical theorem is typically used to evaluate the limit of a product like $f(x)g(x)$ where $f(x) = x$ and $g(x) = \sin(1/x)$ as $x \to 0$?

**Hint:**
It bounds a function between two simpler functions whose limits converge to the same value.

**Solution:**
**Answer:**
1. The **Sandwich Theorem** (or Squeeze Theorem).
2. For $x \neq 0$, since $-1 \le \sin\left(\frac{1}{x}\right) \le 1$, we bound $x \sin\left(\frac{1}{x}\right)$ by $-|x| \le x \sin\left(\frac{1}{x}\right) \le |x|$ and take the limit as $x \to 0$.

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [continuity, composite-functions, domain-exclusions]
- **Source:** lesson-5

**Front:**
When determining the domain of continuity for a composite function $h(x) = f[g(x)]$, what two sets of points must be explicitly excluded?

**Hint:**
Think about where the inner function fails and where the outer function fails.

**Solution:**
**Answer:**
1. Exclude all $x$ where the inner function $g(x)$ is undefined or discontinuous.
2. Exclude all $x$ for which the output $g(x)$ lands on a value where the outer function $f(u)$ is undefined or discontinuous (i.e., solve $g(x) = u_{\text{excluded}}$).

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [continuity, closed-interval, range]
- **Source:** lesson-4

**Front:**
What does the Extreme Value Theorem and Intermediate Value Theorem guarantee about the range of a function $f(x)$ whose domain is a closed interval $[a, b]$ and which is continuous on $[a, b]$?

**Hint:**
Think about the image set of a compact connected domain under a continuous mapping.

**Solution:**
**Answer:**
1. The range of $f(x)$ on $[a, b]$ is guaranteed to be another **closed interval** $[m, M]$, where $m$ is the absolute minimum and $M$ is the absolute maximum of $f(x)$ on $[a, b]$.
2. If $f(x)$ is constant, the range is a degenerate closed interval $[c, c]$.

---

## Card 7
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [continuity, product-property, removable-discontinuity]
- **Source:** lesson-1

**Front:**
Show step-by-step why $\phi(x) = x \cdot \frac{\sin x}{x}$ for $x \neq 0$ and $0$ for $x = 0$ is continuous at $x = 0$, even though $g(x) = \frac{\sin x}{x}$ is discontinuous at $x = 0$.

**Hint:**
Check $f(0)$, $\lim_{x \to 0} g(x)$, and then simplify $\phi(x)$ for $x \neq 0$.

**Solution:**
**Answer:**
1. $f(x) = x$ is continuous with $f(0) = 0$. $g(x)$ has $\lim_{x \to 0} g(x) = 1 \neq g(0) = 0$, so $g$ is discontinuous at $0$.
2. For $x \neq 0$, $\phi(x) = x \cdot \frac{\sin x}{x} = \sin x$. For $x = 0$, $\phi(0) = 0$.
3. $\lim_{x \to 0} \phi(x) = \lim_{x \to 0} \sin x = 0 = \phi(0)$, proving continuity at $x = 0$.

---

## Card 8
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [continuity, composite-functions, rational-functions]
- **Source:** lesson-5

**Front:**
Derive the set of points of continuity for $h(x) = f[g(x)]$ given $f(x) = \frac{x + 1}{x - 1}$ and $g(x) = \frac{1}{x - 2}$.

**Hint:**
Find where $g$ is undefined, then find where $g(x)$ equals the vertical asymptote of $f$.

**Solution:**
**Answer:**
1. Inner function $g(x) = \frac{1}{x - 2}$ is undefined at $x = 2$.
2. Outer function $f(u) = \frac{u + 1}{u - 1}$ is undefined at $u = 1$.
3. Solve $g(x) = 1 \implies \frac{1}{x - 2} = 1 \implies x = 3$.
4. Excluding $x = 2$ and $x = 3$, $h(x)$ is continuous on $\mathbb{R} - \{2, 3\}$.

---

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [continuity, step-functions, cancellation]
- **Source:** lesson-3

**Front:**
If $f(x)$ and $g(x)$ are both discontinuous at $x = a$, can their sum $h(x) = f(x) + g(x)$ be continuous at $x = a$? Provide supporting reasoning.

**Hint:**
Consider how two jumps of equal magnitude and opposite sign combine.

**Solution:**
**Answer:**
1. Yes, the sum of two discontinuous functions can be continuous at $x = a$.
2. If $f(x)$ and $g(x)$ have equal and opposite jump discontinuities at $x = a$ (e.g., $f(x) = -g(x)$), their sum evaluates to a constant across $x = a$, resulting in a continuous sum.

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [continuity, product-property, jump-discontinuities]
- **Source:** lesson-2

**Front:**
Let $f(x) = \begin{cases} x + 1, & x \ge 0 \\ x - 1, & x < 0 \end{cases}$ and $g(x) = \begin{cases} x - 1, & x \ge 0 \\ x + 1, & x < 0 \end{cases}$. Show that their product $\phi(x) = f(x)g(x)$ is continuous at $x = 0$.

**Hint:**
Multiply the branches for $x \ge 0$ and $x < 0$ separately.

**Solution:**
**Answer:**
1. For $x \ge 0$, $\phi(x) = (x + 1)(x - 1) = x^2 - 1$.
2. For $x < 0$, $\phi(x) = (x - 1)(x + 1) = x^2 - 1$.
3. Thus $\phi(x) = x^2 - 1$ for all $x$, which is a continuous polynomial on $\mathbb{R}$.

---

## Card 11
- **Type:** application
- **Difficulty:** hard
- **Tags:** [continuity, composite-functions, multi-point-discontinuity]
- **Source:** lesson-5

**Front:**
Let $f(x) = \frac{1}{x - 1}$ and $g(x) = \frac{1}{x^2 - 4}$. Find all points of discontinuity of $h(x) = g[f(x)]$.

**Hint:**
Find where $f$ is undefined, and solve $f(x) = \pm 2$ (the discontinuities of $g$).

**Solution:**
**Answer:**
1. $f(x)$ is undefined at $x = 1$.
2. $g(u)$ is undefined at $u = 2$ and $u = -2$.
3. Setting $f(x) = 2 \implies \frac{1}{x - 1} = 2 \implies x = \frac{3}{2}$.
4. Setting $f(x) = -2 \implies \frac{1}{x - 1} = -2 \implies x = \frac{1}{2}$.
5. Discontinuities are at $x = \frac{1}{2}, 1, \frac{3}{2}$.

---

## Card 12
- **Type:** application
- **Difficulty:** easy
- **Tags:** [continuity, closed-interval, range]
- **Source:** lesson-4

**Front:**
Find the range of $f(x) = x^2$ on the closed interval $[-1, 2]$ and state whether it forms a closed interval.

**Hint:**
Check critical points inside $(-1, 2)$ and evaluate $f(-1)$ and $f(2)$.

**Solution:**
**Answer:**
1. $f(x) = x^2$ is continuous on $[-1, 2]$.
2. Minimum value is $0$ at $x = 0$; maximum value is $4$ at $x = 2$.
3. The range is $[0, 4]$, which is a closed interval.

---

## Card 13
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [continuity, product-property, non-zero-value-trap]
- **Source:** lesson-1

**Front:**
Compare the continuity at $x = 0$ of $\phi_1(x) = x \cdot [x]$ versus $\phi_2(x) = (x + 1) \cdot [x]$, where $[\cdot]$ is the greatest integer function. Why does one heal while the other fails?

**Hint:**
Evaluate the continuous factor $f(x)$ at $x = 0$ for each product.

**Solution:**
**Answer:**
1. For $\phi_1(x) = x[x]$, the continuous factor evaluates to $f(0) = 0$, which successfully multiplies the jump of $[x]$ to zero on both sides, making $\phi_1$ continuous at $0$.
2. For $\phi_2(x) = (x + 1)[x]$, the continuous factor evaluates to $f(0) = 1 \neq 0$, failing to cancel the jump of $[x]$ ($LHL = -1, RHL = 0$), so $\phi_2$ is discontinuous at $0$.

---

## Card 14
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [continuity, open-vs-closed-interval, range]
- **Source:** lesson-4

**Front:**
Contrast the range of $f(x) = x$ on the open interval $(0, 1)$ with its range on the closed interval $[0, 1]$. Why does the domain type matter?

**Hint:**
Check whether the endpoints are included in the domain and range.

**Solution:**
**Answer:**
1. On open interval $(0, 1)$, the range is open $(0, 1)$.
2. On closed interval $[0, 1]$, the range is closed $[0, 1]$.
3. A continuous function on a compact closed interval achieves its bounds, guaranteeing a closed interval range.

---

## Card 15
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [continuity, algebraic-simplification-trap, composite-functions]
- **Source:** lesson-6

**Front:**
**JEE Trap:** A student simplifies $f(g(x))$ for $f(x) = \frac{x+1}{x-1}$ and $g(x) = \frac{1}{x-2}$ into $\frac{x-1}{3-x}$ and concludes it is continuous at $x = 2$. What is the flaw in this reasoning?

**Hint:**
When must domain restrictions be evaluated in composite functions?

**Solution:**
**Answer:**
1. **Flaw:** Simplifying algebraic expressions can cancel out inner-function domain restrictions.
2. $x = 2$ makes the inner function $g(x)$ undefined, so $2$ is never in the domain of $f(g(x))$ regardless of algebraic cancellation.

---

## Card 16
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [continuity, zero-factor-misconception, product-property]
- **Source:** lesson-6

**Front:**
**JEE Trap:** Why is the statement "If $f(x)g(x)$ is continuous at $x = a$, then both $f(x)$ and $g(x)$ must be continuous at $x = a$" completely false? Give a counterexample.

**Hint:**
Think of two functions with matching jump discontinuities whose product is constant.

**Solution:**
**Answer:**
1. False. Two discontinuous functions can multiply to a continuous product.
2. **Counterexample:** Let $f(x) = -g(x) = 1$ for $x \ge 0$ and $-1$ for $x < 0$. Both are discontinuous at $x = 0$, but $f(x)g(x) = -1$ everywhere, which is continuous.

---

## Card 17
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [continuity, composite-functions, flowchart]
- **Source:** lesson-5

**Front:**
Describe the decision flowchart for testing whether a composite function $h(x) = g[f(x)]$ is continuous at $x = a$.

**Hint:**
List the successive checks required for inner and outer functions.

**Solution:**
**Answer:**
1. **Check 1:** Is $a$ in the domain of $f$ and is $f$ continuous at $x = a$? If no, discontinuous/undefined.
2. **Check 2:** Is $f(a)$ in the domain of $g$ and is $g$ continuous at $u = f(a)$? If yes, $g[f(x)]$ is continuous at $x = a$.

---

## Card 18
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [continuity, sandwich-theorem, graph-visualization]
- **Source:** lesson-1

**Front:**
Describe how the graph of $f(x) = x \sin(1/x)$ illustrates the Sandwich Theorem near the origin in relation to continuity.

**Hint:**
What bounding curves enclose the oscillation?

**Solution:**
**Answer:**
1. The oscillating curve $y = x \sin(1/x)$ is bounded above by $y = |x|$ and below by $y = -|x|$.
2. As $x \to 0$, both bounding curves converge to $0$, forcing the oscillation to pinch down to $0$, ensuring continuity at the origin.

---

## Card 19
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [continuity, composite-functions, quiz-derived]
- **Source:** lesson-1

**Front:**
Let $f(x) = \frac{x+1}{x-1}$ and $g(x) = \frac{1}{x-2}$. What is the exact set of points where $f(g(x))$ is **discontinuous** (or undefined)?

**Hint:**
Review the inner function exclusion and outer function asymptote condition ($g(x) = 1$).

**Solution:**
**Answer:**
1. Inner function $g(x)$ is undefined at $x = 2$.
2. Outer function $f(u)$ is undefined at $u = 1$, which occurs when $\frac{1}{x - 2} = 1 \implies x = 3$.
3. Thus, the points of discontinuity/undefinedness are $x \in \{2, 3\}$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [continuity, product-property, theorem-verification]
- **Source:** lesson-1

**Front:**
Which of the following conditions is **sufficient** to guarantee that the product $\phi(x) = f(x)g(x)$ is continuous at $x = a$ when $g(x)$ is discontinuous at $x = a$?

**Hint:**
Look at the value of $f(a)$ and the behavior of $g(x)$ near $a$.

**Solution:**
**Answer:**
1. $f(x)$ is continuous at $x = a$ with $f(a) = 0$, AND $g(x)$ is bounded in a neighborhood of $x = a$.
2. This ensures $\lim_{x \to a} f(x)g(x) = 0 \cdot (\text{bounded value}) = 0 = \phi(a)$.
