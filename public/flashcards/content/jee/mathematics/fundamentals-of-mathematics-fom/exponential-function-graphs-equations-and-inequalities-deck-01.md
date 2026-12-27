---
deckId: "jee-mathematics-fundamentals-of-mathematics-fom-exponential-function-graphs-equations-and-inequalities-deck-01"
lessonId: "jee-mathematics-fundamentals-of-mathematics-fom-exponential-function-graphs-equations-and-inequalities"
title: "Exponential Functions Graphs Equations and Inequalities Deck 1"
subject: "Mathematics"
chapter: "Fundamentals of Mathematics (FOM)"
description: "Master exponential function graphs, domain, range, monotonicity, basic equations, and fundamental inequalities for JEE Mathematics."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [exponential-functions, domain, range, graphs]
- **Source:** lesson-notes-sec-1
- **Asset:** assets/exp-graph.webp

**Front:**
What is the standard definition of an exponential function $y = a^x$, and what are the strict restrictions placed on its base $a$?

**Hint:**
Think about why bases like $1$ or negative numbers are excluded from defining a proper exponential growth or decay curve.

**Solution:**
**Answer:** An exponential function is defined as $y = a^x$ where the base $a$ must satisfy $a > 0$ and $a \neq 1$. Base $a = 1$ gives a constant horizontal line $y = 1$, and negative bases result in non-real or undefined fractional powers (e.g. $(-2)^{1/2}$).

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [exponential-functions, intercept, graphs]
- **Source:** lesson-notes-sec-1
- **Asset:** assets/exp-graph.webp

**Front:**
Regardless of whether $a > 1$ or $0 < a < 1$, what fixed point does every exponential graph $y = a^x$ pass through, and what is its algebraic reason?

**Hint:**
Evaluate $a^x$ when the input variable $x$ equals zero.

**Solution:**
**Answer:** Every exponential graph $y = a^x$ passes through the fixed point $(0, 1)$. Algebraically, substituting $x = 0$ gives $y = a^0 = 1$ for any valid base $a > 0, a \neq 1$.

---

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [exponential-functions, domain, range]
- **Source:** lesson-notes-sec-1

**Front:**
What are the exact domain and range of the standard exponential function $f(x) = a^x$ for any valid base $a$?

**Hint:**
Consider what real inputs can be raised to power $a$, and whether $a^x$ can ever be zero or negative.

**Solution:**
**Answer:** 
1. **Domain:** $x \in \mathbb{R}$ (all real numbers).
2. **Range:** $y \in (0, \infty)$ (strictly positive real numbers, never touching zero or negative values).

---

## Card 4
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [exponential-functions, monotonicity, graphs]
- **Source:** lesson-notes-sec-1

**Front:**
How does the monotonicity (increasing or decreasing behavior) of $y = a^x$ differ between the case where $a > 1$ and the case where $0 < a < 1$?

**Hint:**
Think of compound growth ($2^x$) versus exponential decay ($(1/2)^x$) as $x$ increases.

**Solution:**
**Answer:** 
1. When $a > 1$, $y = a^x$ is strictly **increasing** on $\mathbb{R}$ (as $x \to \infty$, $y \to \infty$).
2. When $0 < a < 1$, $y = a^x$ is strictly **decreasing** on $\mathbb{R}$ (as $x \to \infty$, $y \to 0^+$).

---

## Card 5
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [exponential-functions, one-to-one, equations]
- **Source:** lesson-notes-sec-1

**Front:**
State and justify the one-to-one equivalence property used to solve basic exponential equations of the form $a^u = a^v$.

**Hint:**
Use the strict monotonicity property of exponential functions with valid base $a$.

**Solution:**
**Answer:** 
Property: For $a > 0, a \neq 1$, $a^u = a^v \iff u = v$. 
Justification: Because $y = a^x$ is strictly monotonic (either strictly increasing or decreasing across its entire domain), it is a one-to-one function, meaning each output value corresponds to exactly one unique input exponent.

---

## Card 6
- **Type:** application
- **Difficulty:** easy
- **Tags:** [exponential-functions, monotonicity, inequalities]
- **Source:** lesson-notes-sec-1

**Front:**
Compare $\left(\frac{3}{4}\right)^{-2}$ and $\left(\frac{3}{4}\right)^3$ using exponential monotonicity.

**Hint:**
Identify the base $a = 3/4$, check if $0 < a < 1$, and apply the exponent inequality rule.

**Solution:**
**Answer:** 
1. Base $a = \frac{3}{4}$ satisfies $0 < a < 1$, so $y = \left(\frac{3}{4}\right)^x$ is strictly decreasing.
2. Since $-2 < 3$, reversing the inequality gives $\left(\frac{3}{4}\right)^{-2} > \left(\frac{3}{4}\right)^3$.

---

## Card 7
- **Type:** application
- **Difficulty:** easy
- **Tags:** [exponential-functions, monotonicity, inequalities]
- **Source:** lesson-notes-sec-1

**Front:**
Compare $2^{\sqrt{5}}$ and $2^2$ without computing decimal approximations.

**Hint:**
Examine the base $a = 2 > 1$ and compare the exponent values $\sqrt{5}$ and $2$.

**Solution:**
**Answer:** 
1. Base $a = 2 > 1$, so $y = 2^x$ is strictly increasing.
2. Since $\sqrt{5} > \sqrt{4} = 2$, the inequality is preserved: $2^{\sqrt{5}} > 2^2$.

---

## Card 8
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [exponential-equations, mixed-bases, root-loss]
- **Source:** lesson-notes-sec-2

**Front:**
Why can blindly equating exponents in mixed-base equations like $3^x \cdot 8^{\frac{x}{x+2}} = 3^1 \cdot 2^1$ lead to **root loss** in JEE problems?

**Hint:**
Consider whether products of different prime bases can match through multiple exponent combinations other than term-by-term equality.

**Solution:**
**Answer:** 
1. Equating term-by-term ($x = 1$ and $\frac{3x}{x+2} = 1$) only yields a sufficient condition, not a necessary one.
2. Different combinations of exponents can produce the exact same product because $3^p \cdot 2^q = 3^r \cdot 2^s$ does not require $p=r$ and $q=s$. Taking logarithms to form a polynomial equation is required to find all roots.

---

## Card 9
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [exponential-equations, vieta, quadratic]
- **Source:** lesson-notes-sec-2

**Front:**
Describe the systematic algebraic strategy for solving exponential equations with different prime bases (such as base $2$ and base $3$) that cannot be simplified to a single base.

**Hint:**
What logarithmic operation converts products and powers into linear combinations of variables?

**Solution:**
**Answer:** 
1. Check domain restrictions for any variable denominators.
2. Take logarithms (e.g., $\log_{10}$) on both sides.
3. Clear denominators to form a quadratic equation in $x$.
4. Solve using quadratic formula or Vieta's theorem if one root is found by inspection.

---

## Card 10
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [exponential-equations, vieta, logarithms]
- **Source:** lesson-notes-sec-2

**Front:**
Outline the derivation of the roots of $3^x \cdot 8^{\frac{x}{x+2}} = 6$ using logarithms and Vieta's product of roots.

**Hint:**
Rewrite $8 = 2^3$, take $\log_{10}$, multiply by $(x+2)$, and apply Vieta's theorem knowing $x_1 = 1$.

**Solution:**
**Answer:** 
1. Equation rewrites as $3^x \cdot 2^{\frac{3x}{x+2}} = 3^1 \cdot 2^1$.
2. Taking $\log_{10}$ and multiplying by $(x+2)$ yields $x(x+2)\log_10 3 + 3x\log_{10} 2 = (x+2)\log_{10} 6$.
3. This forms a quadratic $A x^2 + B x + C = 0$ with $x_1 = 1$. By Vieta's product formula, $x_1 x_2 = \frac{-2\log_{10} 6}{\log_{10} 3} = -2\log_3 6$.

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [exponential-systems, substitution, domain]
- **Source:** lesson-notes-sec-2

**Front:**
When solving coupled exponential systems like $2^{y-x}(x+y) = 1$ and $(x+y)^{x-y} = 2$, what is the vital initial domain check on $x$ and $y$?

**Hint:**
Look at $(x+y)$ acting as the base of an exponential term in the second equation.

**Solution:**
**Answer:** 
The base of an exponential term must be strictly positive, so we must enforce the domain condition $x + y > 0$ before accepting any solution pair.

---

## Card 12
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [exponential-systems, substitution]
- **Source:** lesson-notes-sec-2

**Front:**
Explain how to reduce the coupled system $2^{y-x}(x+y) = 1$ and $(x+y)^{x-y} = 2$ into a single equation in terms of $(x-y)$.

**Hint:**
Express $(x+y)$ from the first equation as a power of $2$ and substitute it into the second equation.

**Solution:**
**Answer:** 
1. From $2^{y-x}(x+y) = 1$, isolate $x+y$: $x+y = \frac{1}{2^{y-x}} = 2^{x-y}$.
2. Substitute into $(x+y)^{x-y} = 2$ to get $\left(2^{x-y}\right)^{x-y} = 2^1$, which simplifies to $2^{(x-y)^2} = 2^1 \implies (x-y)^2 = 1$.

---

## Card 13
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [exponential-inequalities, monotonicity]
- **Source:** lesson-notes-sec-3

**Front:**
State the core inequality rule for $a^{f(x)} > b$ when the base $a > 1$, and explain how the inequality sign behaves.

**Hint:**
Consider whether an increasing function preserves or reverses the order of inequalities.

**Solution:**
**Answer:** 
When $a > 1$, the function $y = a^x$ is strictly increasing. Therefore, for $b > 0$:
$$a^{f(x)} > b \iff f(x) > \log_a b$$
The inequality sign is **preserved**.

---

## Card 14
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [exponential-inequalities, monotonicity]
- **Source:** lesson-notes-sec-3

**Front:**
State the core inequality rule for $a^{f(x)} > b$ when the base satisfies $0 < a < 1$, and explain how the inequality sign behaves.

**Hint:**
Consider whether a decreasing function preserves or reverses the order of inequalities.

**Solution:**
**Answer:** 
When $0 < a < 1$, the function $y = a^x$ is strictly decreasing. Therefore, for $b > 0$:
$$a^{f(x)} > b \iff f(x) < \log_a b$$
The inequality sign is **reversed**.

---

## Card 15
- **Type:** trap
- **Difficulty:** easy
- **Tags:** [exponential-inequalities, edge-cases]
- **Source:** lesson-notes-sec-3

**Front:**
What is the solution to the exponential inequality $a^{f(x)} > b$ when $b \le 0$ and $a > 0, a \neq 1$?

**Hint:**
Recall the range of any exponential function $a^{f(x)}$.

**Solution:**
**Answer:** 
The solution is **all real numbers $x$ in the domain of $f(x)$**. Because the range of $y = a^{f(x)}$ is always strictly positive $(0, \infty)$, it is always greater than any non-positive number $b \le 0$.

---

## Card 16
- **Type:** application
- **Difficulty:** medium
- **Tags:** [exponential-inequalities, rational-inequality]
- **Source:** lesson-notes-sec-3

**Front:**
When solving $x + 2 > -\frac{2}{x}$ derived from $2^{x+2} > \left(\frac{1}{4}\right)^{\frac{1}{x}}$, why must you never cross-multiply by $x$?

**Hint:**
What happens to an inequality sign when multiplying or dividing by an unknown variable whose sign is not fixed?

**Solution:**
**Answer:** 
Cross-multiplying by $x$ is forbidden because $x$ can be positive or negative; multiplying by a negative number reverses inequality signs while multiplying by a positive number preserves them. Instead, bring all terms to one side over a common denominator: $\frac{x^2+2x+2}{x} > 0$.

---

## Card 17
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [radical-inequalities, domain, squaring-trap]
- **Source:** lesson-notes-sec-3

**Front:**
When solving a radical inequality of the form $\frac{x-5}{4} > \sqrt{x}$, why is enforcing $\frac{x-5}{4} > 0$ **before squaring** mandatory in JEE?

**Hint:**
Think about what happens to negative numbers when squared, and what range $\sqrt{x}$ always produces.

**Solution:**
**Answer:** 
Since $\sqrt{x} \ge 0$ for all real $x$ in its domain, the left-hand side must also be strictly positive for the inequality to hold. Squaring blindly without this condition introduces extraneous solutions from negative values where squaring turns them positive but the original inequality fails.

---

## Card 18
- **Type:** application
- **Difficulty:** hard
- **Tags:** [radical-inequalities, wave-curve]
- **Source:** lesson-notes-sec-3

**Front:**
Summarize the final solution set and key steps for solving $(1.25)^{1-x} < (0.64)^{2(1+\sqrt{x})}$.

**Hint:**
Convert bases to $\frac{4}{5}$, reverse inequality, isolate radical, enforce positivity condition, and square.

**Solution:**
**Answer:** 
1. Convert to base $\frac{4}{5}$, yielding $x - 1 > 4(1+\sqrt{x}) \implies \frac{x-5}{4} > \sqrt{x}$.
2. Enforce $\frac{x-5}{4} > 0 \implies x > 5$.
3. Square both sides to get $(x-25)(x-1) > 0 \implies x \in (-\infty, 1) \cup (25, \infty)$.
4. Intersecting with $x > 5$ yields final solution $x \in (25, \infty)$.

---

## Card 19
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [exponential-graphs, visual-analysis]
- **Source:** lesson-notes-sec-1
- **Asset:** assets/exp-graph.webp

**Front:**
Based on the graph of $y = e^x$, describe the asymptotic behavior of $y = a^x$ (for $a > 1$) as $x$ approaches negative infinity and positive infinity.

**Hint:**
Look at the horizontal asymptote on the left and the rapid upward surge on the right.

**Solution:**
**Answer:** 
1. As $x \to -\infty$, the curve approaches the x-axis ($y = 0$) asymptotically from above ($y \to 0^+$).
2. As $x \to +\infty$, the curve increases without bound ($y \to +\infty$) at an exponential rate.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [exponential-inequalities, practice-mcq]
- **Source:** lesson-notes-quick-check

**Front:**
Find the complete solution set for the exponential inequality $\left(\frac{1}{3}\right)^{x^2 - 2x} \ge \frac{1}{27}$.

**Hint:**
Rewrite $\frac{1}{27}$ as $\left(\frac{1}{3}\right)^3$, note the base is between $0$ and $1$, and solve the resulting quadratic inequality.

**Solution:**
**Answer:** 
1. Rewrite as $\left(\frac{1}{3}\right)^{x^2 - 2x} \ge \left(\frac{1}{3}\right)^3$.
2. Since base $\frac{1}{3} \in (0, 1)$, reverse the inequality: $x^2 - 2x \le 3$.
3. Form quadratic $x^2 - 2x - 3 \le 0 \implies (x-3)(x+1) \le 0$.
4. Solution set is $x \in [-1, 3]$.
