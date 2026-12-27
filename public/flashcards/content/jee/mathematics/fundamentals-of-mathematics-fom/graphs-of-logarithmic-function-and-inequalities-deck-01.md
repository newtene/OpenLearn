---
deckId: "jee-mathematics-fundamentals-of-mathematics-fom-graphs-of-logarithmic-function-and-inequalities-deck-01"
lessonId: "jee-mathematics-fundamentals-of-mathematics-fom-graphs-of-logarithmic-function-and-inequalities"
title: "Graphs of Logarithmic Function and Logarithmic Inequalities - Deck 1"
subject: "Mathematics"
chapter: "Fundamentals of Mathematics (FOM)"
description: "Master foundational concepts, graph characteristics, domain constraints, monotonicity rules, and standard logarithmic inequalities for JEE."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [logarithm, domain, range, graphs]
- **Source:** lesson-notes

**Front:**
What are the domain, range, and the universal intercept point for the logarithmic function $f(x) = \log_a x$ (where $a > 0, a \neq 1$)?

**Hint:**
Think about what values of $x$ are allowed inside a logarithm and what power gives zero.

**Solution:**
**Answer:**
1. **Domain:** $(0, \infty)$ since the argument $x$ must be strictly positive.
2. **Range:** $(-\infty, \infty)$ as $y$ can take any real value.
3. **Universal Intercept:** $(1, 0)$ because $\log_a 1 = 0$ for all valid bases $a$.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [logarithm, monotonicity, base, graphs]
- **Source:** lesson-notes

**Front:**
How does the shape and behavior of the graph $y = \log_a x$ differ between $a > 1$ and $0 < a < 1$?

**Hint:**
Consider whether the curve rises or falls as $x$ increases from left to right.

**Solution:**
**Answer:**
1. **Base $a > 1$:** The function is **strictly increasing**. As $x \to 0^+$, $y \to -\infty$; as $x \to \infty$, $y \to \infty$.
2. **Base $0 < a < 1$:** The function is **strictly decreasing**. As $x \to 0^+$, $y \to \infty$; as $x \to \infty$, $y \to -\infty$.

---

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [logarithm, unity-rule, sign, inequality]
- **Source:** lesson-notes

**Front:**
State the "Unity Rule" for determining the sign of $\log_a N$ based on the relative positions of base $a$ and argument $N$ with respect to $1$.

**Hint:**
Compare whether $a$ and $N$ are on the same side or opposite sides of unity ($1$).

**Solution:**
**Answer:**
1. **Same Side of $1$:** If both $a > 1$ and $N > 1$, or both $0 < a < 1$ and $0 < N < 1$, then $\log_a N > 0$ (**positive**).
2. **Opposite Sides of $1$:** If one is greater than $1$ and the other is between $0$ and $1$, then $\log_a N < 0$ (**negative**).

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [logarithm, inequality, base-greater-than-one]
- **Source:** lesson-notes

**Front:**
For $a > 1$, how is the inequality $\log_a x < \log_a y$ simplified after removing the logarithm? State any required domain conditions.

**Hint:**
Since $a > 1$ means the function is strictly increasing, does the inequality sign stay the same or flip?

**Solution:**
**Answer:**
1. **Domain Constraint:** Both $x > 0$ and $y > 0$ must hold.
2. **Simplified Form:** Since $a > 1$ preserves order, $\log_a x < \log_a y \iff x < y$ (subject to $x > 0, y > 0$).

---

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [logarithm, inequality, base-fractional]
- **Source:** lesson-notes

**Front:**
For $0 < a < 1$, how is the inequality $\log_a x < \log_a y$ simplified after removing the logarithm? State any required domain conditions.

**Hint:**
Fractional bases mean the graph is strictly decreasing. What happens to inequality signs when applying a decreasing function?

**Solution:**
**Answer:**
1. **Domain Constraint:** Both $x > 0$ and $y > 0$ must hold.
2. **Simplified Form:** Since $0 < a < 1$ reverses order, $\log_a x < \log_a y \iff x > y$ (subject to $x > 0, y > 0$).

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [logarithm, inequality, constant, base-greater-than-one]
- **Source:** lesson-notes

**Front:**
Solve the inequality $\log_a x < p$ when the base $a > 1$. Include all necessary domain and range bounds.

**Hint:**
Write $p$ as $\log_a(a^p)$ and apply monotonicity for $a > 1$.

**Solution:**
**Answer:**
1. **Domain Constraint:** $x > 0$.
2. **Rewrite Constant:** $p = \log_a(a^p)$.
3. **Solution:** Since $a > 1$, $\log_a x < \log_a(a^p) \implies 0 < x < a^p$.

---

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [logarithm, inequality, constant, base-fractional]
- **Source:** lesson-notes

**Front:**
Solve the inequality $\log_a x > p$ when the base lies in $0 < a < 1$. Include all necessary domain constraints.

**Hint:**
Fractional bases flip inequality signs when dropping the logarithm.

**Solution:**
**Answer:**
1. **Domain Constraint:** $x > 0$.
2. **Rewrite Constant:** $p = \log_a(a^p)$.
3. **Solution:** Since $0 < a < 1$, $\log_a x > \log_a(a^p) \implies 0 < x < a^p$ (inequality sign is reversed).

---

## Card 8
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [logarithm, inequality, proof, monotonicity]
- **Source:** lesson-notes

**Front:**
Briefly derive why $\log_a x < \log_a y$ implies $x < y$ when $a > 1$, explicitly stating the monotonicity property used.

**Hint:**
Use the definition of a strictly increasing function $f(t) = \log_a t$.

**Solution:**
**Answer:**
1. **Property:** For $a > 1$, $f(t) = \log_a t$ is strictly increasing on $(0, \infty)$, meaning $t_1 < t_2 \iff f(t_1) < f(t_2)$.
2. **Application:** Applying the inverse function $f^{-1}(t) = a^t$ (which is also strictly increasing) to both sides of $\log_a x < \log_a y$ preserves the inequality sign.
3. **Result:** $a^{\log_a x} < a^{\log_a y} \implies x < y$, with domain $x > 0, y > 0$.

---

## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [logarithm, inequality, proof, base-reversal]
- **Source:** lesson-notes

**Front:**
Briefly derive why $\log_a x < \log_a y$ implies $x > y$ when $0 < a < 1$.

**Hint:**
Consider the behavior of exponential functions $a^t$ when $0 < a < 1$.

**Solution:**
**Answer:**
1. **Property:** For $0 < a < 1$, $f(t) = \log_a t$ is strictly decreasing on $(0, \infty)$.
2. **Application:** Applying the strictly decreasing exponential function $f^{-1}(t) = a^t$ to both sides reverses the inequality sign.
3. **Result:** $a^{\log_a x} > a^{\log_a y} \implies x > y$, with domain $x > 0, y > 0$.

---

## Card 10
- **Type:** application
- **Difficulty:** easy
- **Tags:** [logarithm, inequality, domain, solution-steps]
- **Source:** lesson-notes

**Front:**
Solve for $x$: $\log_3(2x + 1) < \log_3 5$.

**Hint:**
Find the domain of existence first, then use the fact that base $3 > 1$.

**Solution:**
**Answer:**
1. **Domain:** $2x + 1 > 0 \implies x > -\frac{1}{2}$.
2. **Inequality:** Since base $3 > 1$, $2x + 1 < 5 \implies 2x < 4 \implies x < 2$.
3. **Intersection:** Combining $x > -\frac{1}{2}$ and $x < 2$ gives $x \in \left(-\frac{1}{2}, 2\right)$.

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [logarithm, inequality, base-conversion, combination]
- **Source:** lesson-notes

**Front:**
Solve for $x$: $\log_3\big((x + 2)(x + 4)\big) + \log_{1/3}(x + 2) < \log_3 7$.

**Hint:**
Convert $\log_{1/3}(x + 2)$ to base $3$ using negative exponents, combine logarithms, and check domains.

**Solution:**
**Answer:**
1. **Domain:** $(x+2)(x+4) > 0$ and $x+2 > 0 \implies x > -2$.
2. **Conversion:** $\log_{1/3}(x+2) = -\log_3(x+2)$. The inequality becomes $\log_3(x+4) < \log_3 7$.
3. **Solution:** Since base $3 > 1$, $x + 4 < 7 \implies x < 3$. Intersecting with $x > -2$ gives $x \in (-2, 3)$.

---

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [logarithm, exponential, substitution, quadratic]
- **Source:** lesson-notes

**Front:**
Outline the standard strategy for solving exponential-logarithmic inequalities of the form $x^{\log_b x} > c$.

**Hint:**
Take $\log_b$ on both sides and let $u = \log_b x$.

**Solution:**
**Answer:**
1. **Domain:** Enforce $x > 0$ (and $b > 0, b \neq 1$).
2. **Logarithm on Both Sides:** Take $\log_b$ on both sides to bring the exponent down: $(\log_b x) \cdot (\log_b x) > \log_b c$.
3. **Substitution:** Let $u = \log_b x$, solve the resulting algebraic inequality in $u$, and convert back to $x$.

---

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [logarithm, quadratic-inequality, substitution]
- **Source:** lesson-notes

**Front:**
Solve for $x$: $x^{\log_5 x} > 5$.

**Hint:**
Take $\log_5$ on both sides and substitute $u = \log_5 x$.

**Solution:**
**Answer:**
1. **Domain:** $x > 0$.
2. **Log and Substitute:** Taking $\log_5$ gives $(\log_5 x)^2 > 1$. Let $u = \log_5 x \implies u^2 > 1$.
3. **Solve for $u$ and $x$:** $u < -1$ or $u > 1 \implies \log_5 x < -1$ or $\log_5 x > 1 \implies 0 < x < \frac{1}{5}$ or $x > 5$. Final set: $(0, \frac{1}{5}) \cup (5, \infty)$.

---

## Card 14
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [logarithm, comparison, monotonicity, base-two]
- **Source:** lesson-notes

**Front:**
Compare $\log_2 8$ and $\log_2 4$. Explain which is larger and why based on graph monotonicity.

**Hint:**
Base $2 > 1$ represents an increasing function.

**Solution:**
**Answer:**
1. **Values:** $\log_2 8 = 3$ and $\log_2 4 = 2$.
2. **Reasoning:** Since $8 > 4$ and the base $2 > 1$, the logarithmic function $y = \log_2 x$ is strictly increasing, so $\log_2 8 > \log_2 4$.

---

## Card 15
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [logarithm, comparison, fractional-base, monotonicity]
- **Source:** lesson-notes

**Front:**
Compare $\log_{1/2} 8$ and $\log_{1/2} 4$. Explain which is larger and why.

**Hint:**
Base $1/2$ is between $0$ and $1$ (decreasing function).

**Solution:**
**Answer:**
1. **Values:** $\log_{1/2} 8 = -3$ and $\log_{1/2} 4 = -2$.
2. **Reasoning:** Since $8 > 4$ but base $0 < \frac{1}{2} < 1$, the function is strictly decreasing, reversing the inequality: $-3 < -2 \implies \log_{1/2} 8 < \log_{1/2} 4$.

---

## Card 16
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [logarithm, domain-trap, common-mistakes, inequalities]
- **Source:** lesson-notes

**Front:**
What is the most common mistake students make when solving inequalities like $\log_a(f(x)) < \log_a(g(x))$?

**Hint:**
Think about what happens if you only equate arguments without checking where they are defined.

**Solution:**
**Answer:**
1. **The Trap:** Dropping logarithms and solving $f(x) < g(x)$ (or $f(x) > g(x)$ if base $< 1$) without enforcing the domain constraints $f(x) > 0$ and $g(x) > 0$.
2. **Correction:** Always write down and intersect with the domain conditions ($f(x) > 0, g(x) > 0$) *before* solving the algebraic inequality.

---

## Card 17
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [logarithm, base-inequality-trap, sign-flip]
- **Source:** lesson-notes

**Front:**
Why is it fatal to forget whether the base $a$ is greater than $1$ or between $0$ and $1$ when solving $\log_a A < \log_a B$?

**Hint:**
Inequality direction depends entirely on whether the function is increasing or decreasing.

**Solution:**
**Answer:**
1. **The Trap:** Keeping the inequality sign unchanged ($A < B$) when the base is a fraction ($0 < a < 1$).
2. **Correction:** When $0 < a < 1$, the logarithmic function is strictly decreasing, so $\log_a A < \log_a B \implies A > B$. Always check the base first.

---

## Card 18
- **Asset:** assets/logarithm-plots.webp
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [logarithm, graphs, visual, intercept]
- **Source:** lesson-notes

**Front:**
Based on the logarithmic graphs for bases $a > 1$ and $0 < a < 1$, what are the signs of $\log_a x$ for $x \in (0, 1)$ and $x \in (1, \infty)$ when $a > 1$?

**Hint:**
Look at which side of the $x$-axis the curve lies for $x < 1$ versus $x > 1$.

**Solution:**
**Answer:**
1. **For $a > 1$ and $x \in (0, 1)$:** The curve lies below the $x$-axis, so $\log_a x < 0$ (negative).
2. **For $a > 1$ and $x \in (1, \infty)$:** The curve lies above the $x$-axis, so $\log_a x > 0$ (positive).

---

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [logarithm, flowchart, algorithm, inequality-steps]
- **Source:** lesson-notes

**Front:**
According to the standard logarithmic inequality flowchart, what is the exact order of steps to solve $\log_a(f(x)) < p$?

**Hint:**
Domain comes first, base check comes second.

**Solution:**
**Answer:**
1. **Step 1:** Enforce domain condition $f(x) > 0$ (and base conditions $a > 0, a \neq 1$).
2. **Step 2:** Check base $a$. If $a > 1$, preserve sign ($f(x) < a^p$); if $0 < a < 1$, reverse sign ($f(x) > a^p$).
3. **Step 3:** Solve the resulting algebraic inequality.
4. **Step 4:** Take the intersection of the algebraic solution with the domain.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [logarithm, nested-logarithms, JEE-level, practice]
- **Source:** lesson-notes

**Front:**
Find the complete solution set of the nested logarithmic inequality: $\log_{1/3}\big(\log_4(x^2 - 5)\big) > 0$.

**Hint:**
Work from the outside in. First apply the outer base $1/3$ (remembering to flip the sign), then evaluate the inner base $4$.

**Solution:**
**Answer:**
1. **Domain:** $x^2 - 5 > 0$ and $\log_4(x^2 - 5) > 0 \implies x^2 - 5 > 1 \implies x^2 > 6 \implies x \in (-\infty, -\sqrt{6}) \cup (\sqrt{6}, \infty)$.
2. **Outer Inequality:** Since outer base $\frac{1}{3} \in (0, 1)$, $\log_{1/3}\big(\log_4(x^2 - 5)\big) > 0 \implies \log_4(x^2 - 5) < \left(\frac{1}{3}\right)^0 = 1$.
3. **Inner Inequality:** Since base $4 > 1$, $x^2 - 5 < 4^1 = 4 \implies x^2 < 9 \implies x \in (-3, 3)$.
4. **Intersection:** Intersecting $(-3, 3)$ with $x^2 > 6$ gives $x \in (-3, -\sqrt{6}) \cup (\sqrt{6}, 3)$.
