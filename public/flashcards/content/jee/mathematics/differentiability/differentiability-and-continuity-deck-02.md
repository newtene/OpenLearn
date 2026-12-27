---
deckId: "jee-mathematics-differentiability-differentiability-and-continuity-deck-02"
lessonId: "jee-mathematics-differentiability-differentiability-and-continuity"
title: "Differentiability and Continuity - Deck 2: Piecewise, Modulus & Advanced Problems"
subject: "Mathematics"
chapter: "Differentiability"
description: "Covers advanced piecewise function parameter solving, nested modulus sharp corners, algebraic identity simplification, and JEE-level problems."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [modulus-functions, sharp-corners, points-of-non-differentiability]
- **Source:** section-2

**Front:** Why do absolute value functions like $f(x) = |x - c|$ typically fail to be differentiable at $x = c$?

**Hint:** Examine the left-hand slope versus the right-hand slope as $x$ passes through $c$.

**Solution:**
**Answer:** 
1. At $x = c$, the graph makes a sharp V-shaped corner.
2. The left-hand derivative ($\text{LHD} = -1$) differs from the right-hand derivative ($\text{RHD} = +1$), so the limit of the difference quotient does not exist.

---

## Card 2
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [parameters, continuity-equations, piecewise]
- **Source:** section-3

**Front:** When finding unknown parameters $a$ and $b$ to ensure a piecewise function is differentiable at a boundary point $x = 1$, what two independent equations must be solved simultaneously?

**Hint:** One comes from continuity ($\text{LHL} = \text{RHL}$) and the other from smooth transitions ($Lf'(1) = Rf'(1)$).

**Solution:**
**Answer:** 
1. **Continuity condition:** $\lim_{x \to 1^-} f(x) = \lim_{x \to 1^+} f(x)$ (ensuring no jump).
2. **Differentiability condition:** $Lf'(1) = Rf'(1)$ (ensuring equal left and right slopes).

---

## Card 3
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [nested-modulus, w-shape, absolute-value]
- **Source:** section-2

**Front:** How many points of non-differentiability does $f(x) = ||x| - 1|$ have on $\mathbb{R}$, and where are they located?

**Hint:** Expand the nested modulus into four linear pieces across $x = -1, 0, 1$.

**Solution:**
**Answer:** 
1. **Points:** Exactly $3$ points located at **$x = -1, 0,$ and $1$**.
2. **Reasoning:** The graph is W-shaped with sharp corners (vertices) at each of these three critical points where slopes abruptly flip sign.

---

## Card 4
- **Type:** application
- **Difficulty:** hard
- **Tags:** [implicit-functions, piecewise-conversion, differentiability]
- **Source:** section-2

**Front:** For the implicit relation $2x + 3|y| = 4y$, express $y$ as an explicit piecewise function of $x$ and determine its point of non-differentiability.

**Hint:** Split into Case 1 ($y \ge 0$) and Case 2 ($y < 0$), then check $x = 0$.

**Solution:**
**Answer:** 
1. **Piecewise form:** $y = \begin{cases} 2x, & x \ge 0 \\ \frac{2x}{7}, & x < 0 \end{cases}$.
2. **Analysis:** Continuous at $x = 0$ ($\text{LHL} = \text{RHL} = 0$), but $Lf'(0) = \frac{2}{7} \neq Rf'(0) = 2$.
3. **Conclusion:** Non-differentiable at **$x = 0$**.

---

## Card 5
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [polynomials, piecewise, intervals]
- **Source:** section-3

**Front:** In Example 1 of the lesson, why is $f(x) = (1 - x)(2 - x)$ automatically differentiable on the open interval $(1, 2)$ without checking limits?

**Hint:** Expand the product into standard polynomial form.

**Solution:**
**Answer:** 
1. $(1 - x)(2 - x) = x^2 - 3x + 2$, which is a quadratic **polynomial**.
2. All polynomials are continuous and differentiable across their entire domain, requiring limit checks only at boundary junction points ($x = 1$ and $x = 2$).

---

## Card 6
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [greatest-integer, fractional-part, simplification-trap]
- **Source:** section-3

**Front:** Why is it dangerous to test differentiability term-by-term on $g(x) = [x^2]\{\cos^2 4x\} + \{x^2\}[\cos^2 4x] + \dots$ without simplifying first?

**Hint:** Both $[t]$ and $\{t\}$ have infinite jump discontinuities everywhere $t$ is an integer.

**Solution:**
**Answer:** 
1. Term-by-term analysis would lead to a massive, intractable sum of infinite jump discontinuities.
2. Algebraic simplification using $t = [t] + $\{t\}$ reveals the function collapses identically to $g(x) = x^2$, which is smooth everywhere.

---

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [algebraic-identity, fractional-part, integer-part]
- **Source:** section-3

**Front:** State the fundamental identity connecting a real number $t$, its greatest integer part $[t]$, and its fractional part $\{t\}$.

**Hint:** Think about splitting a number into its integer floor and remaining decimal fraction.

**Solution:**
**Answer:** 
$$t = [t] + \{t\}$$
for any real number $t$, where $0 \le \{t\} < 1$ and $[t] \in \mathbb{Z}$.

---

## Card 8
- **Type:** application
- **Difficulty:** hard
- **Tags:** [parameter-solving, quadratic-boundaries, differentiability]
- **Source:** quick-check

**Front:** Find the values of $a$ and $b$ such that $f(x) = \begin{cases} x^2 + 3x + a, & x \le 1 \\ bx + 2, & x > 1 \end{cases}$ is differentiable at $x = 1$.

**Hint:** Set $4 + a = b + 2$ (continuity) and $5 = b$ (differentiability).

**Solution:**
**Answer:** 
1. **Continuity at $x = 1$:** $1 + 3 + a = b + 2 \implies a - b = -2$.
2. **Differentiability at $x = 1$:** $Lf'(1) = 2(1) + 3 = 5$, and $Rf'(1) = b \implies b = 5$.
3. **Solving:** $a - 5 = -2 \implies a = 3$. Thus $a = 3, b = 5$.

---

## Card 9
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [absolute-value-graph, visual-representation, sidecar]
- **Source:** section-2

**Front:** What geometric shape does the graph of $y = ||x| - 1|$ take, and how many sharp corners does it possess?

**Hint:** Think about reflecting the V-shaped graph $y = |x| - 1$ across the $x$-axis.

**Solution:**
**Answer:** 
1. The graph forms a **W-shape**.
2. It possesses exactly **3 sharp corners** (at $x = -1, 0, 1$).
3. Sidecar reference: See `assets/absolute-value.webp` for the underlying V-shape geometry.

---

## Card 10
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [practice, multiple-choice, piecewise-analysis]
- **Source:** quick-check

**Front:** For the function $f(x) = \begin{cases} 1 - x, & x < 1 \\ (1 - x)(2 - x), & 1 \le x \le 2 \\ 3 - x, & x > 2 \end{cases}$, which point features a discontinuity?
(A) $x = 1$
(B) $x = 2$
(C) $x = 0$
(D) Nowhere

**Hint:** Evaluate $\text{LHL}$ and $\text{RHL}$ at $x = 1$ and $x = 2$.

**Solution:**
**Answer:** **(B)**
1. At $x = 1$, $\text{LHL} = \text{RHL} = 0$ (continuous).
2. At $x = 2$, $\text{LHL} = 0$ while $\text{RHL} = 3 - 2 = 1$. Since $\text{LHL} \neq \text{RHL}$, $f(x)$ is discontinuous at $x = 2$.

---

## Card 11
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [parameters, global-differentiability, cubic-quadratic]
- **Source:** section-3

**Front:** When a piecewise function involves arbitrary constants like $(a, b, c)$, why is the condition $a \neq 0$ often specified when matching quadratic and linear pieces?

**Hint:** What happens to a quadratic term if $a = 0$?

**Solution:**
**Answer:** 
1. If $a = 0$, the quadratic expression $ax^2 + bx + c$ degenerates into a linear function $bx + c$.
2. Preserving $a \neq 0$ ensures the right-hand piece remains genuinely quadratic (second-degree curve).

---

## Card 12
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [triplet-derivation, parameters, smooth-junction]
- **Source:** section-3

**Front:** For $f(x) = \begin{cases} x, & x \le 1 \\ ax^2 + bx + c, & x > 1 \end{cases}$ to be differentiable for all real $x$, what relation must hold between $b$, $a$, and $c$?

**Hint:** Enforce continuity ($a + b + c = 1$) and slope equality ($2a + b = 1$).

**Solution:**
**Answer:** 
1. Continuity at $x = 1 \implies a + b + c = 1$.
2. Differentiability at $x = 1 \implies 2a + b = 1 \implies b = 1 - 2a$.
3. Substituting gives $c = a$, yielding the triplet $(a, 1 - 2a, a)$.

---

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [nested-modulus, intervals, piecewise-expansion]
- **Source:** section-2

**Front:** In which interval of $x$ does the inner expression $|x| - 1$ become negative when analyzing $f(x) = ||x| - 1|$?

**Hint:** Solve $|x| - 1 < 0 \implies |x| < 1$.

**Solution:**
**Answer:** 
1. The inner expression is negative when $|x| < 1$, which corresponds to the open interval **$(-1, 1)$**.
2. Within this interval, the outer modulus negates the inner expression, giving $f(x) = -(|x| - 1) = 1 - |x|$.

---

## Card 14
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, absolute-value, differentiability]
- **Source:** common-mistakes

**Front:** True or False: If a function has a continuous graph with no breaks, it has a derivative at every point. Justify your answer.

**Hint:** Think about corners and cusps on continuous curves.

**Solution:**
**Answer:** 
1. **False.**
2. **Justification:** Continuity guarantees no breaks or jumps, but sharp corners (like $|x|$ at $x = 0$) and vertical tangents can still exist on unbroken curves, causing the derivative to fail.

---

## Card 15
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [limit-formula, derivative-at-junction, calculus]
- **Source:** section-1

**Front:** How is the right-hand derivative $Rf'(1)$ evaluated directly from the limit definition for a function defined piecewise at $x = 1$?

**Hint:** Use $\lim_{h \to 0^+} \frac{f(1 + h) - f(1)}{h}$ with $h > 0$.

**Solution:**
**Answer:** 
$$Rf'(1) = \lim_{h \to 0^+} \frac{f(1 + h) - f(1)}{h}$$
where $f(1 + h)$ uses the formula valid for $x > 1$.

---

## Card 16
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [w-shape, v-shape, absolute-value-comparison]
- **Source:** section-2

**Front:** Compare the points of non-differentiability between $f(x) = |x - 1|$ and $g(x) = ||x| - 1|$. How many points does each have?

**Hint:** Count the vertices on the V-shaped graph vs. the W-shaped graph.

**Solution:**
**Answer:** 
1. $f(x) = |x - 1|$ is a V-shaped graph with exactly **1 point** of non-differentiability at $x = 1$.
2. $g(x) = ||x| - 1|$ is a W-shaped graph with exactly **3 points** of non-differentiability at $x = -1, 0, 1$.

---

## Card 17
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [domain, rational-functions, differentiability-rules]
- **Source:** section-3

**Front:** What is the primary rule for determining where a rational function $\frac{P(x)}{Q(x)}$ is differentiable?

**Hint:** Look at the numerator and denominator polynomials separately.

**Solution:**
**Answer:** 
1. Both $P(x)$ and $Q(x)$ are differentiable everywhere on $\mathbb{R}$.
2. Therefore, the rational function is differentiable everywhere **except where the denominator vanishes ($Q(x) = 0$)**.

---

## Card 18
- **Type:** application
- **Difficulty:** hard
- **Tags:** [trigonometric-simplification, identities, polynomial-reduction]
- **Source:** section-3

**Front:** What does the expression $g(x) = x^2\{\cos^2 4x\} + x^2[\cos^2 4x] + x^2\sin^2 4x$ simplify to after factoring?

**Hint:** Factor out $x^2$ and use $\{\cos^2 4x\} + [\cos^2 4x] = \cos^2 4x$, then $\sin^2 + \cos^2 = 1$.

**Solution:**
**Answer:** 
1. Factoring $x^2$: $x^2(\{\cos^2 4x\} + [\cos^2 4x] + \sin^2 4x) = x^2(\cos^2 4x + \sin^2 4x)$.
2. Since $\cos^2 4x + \sin^2 4x = 1$, the expression simplifies entirely to **$x^2$**.

---

## Card 19
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, continuity-sufficiency, trap]
- **Source:** common-mistakes

**Front:** A student claims: "If $\text{LHL} = \text{RHL} = f(a)$ for a piecewise function, the function is smooth at $x = a$." What is the flaw in this statement?

**Hint:** Distinguish between continuity and smoothness (differentiability).

**Solution:**
**Answer:** 
1. **Flaw:** $\text{LHL} = \text{RHL} = f(a)$ only establishes **continuity** (no breaks).
2. Smoothness requires the additional condition that $Lf'(a) = Rf'(a)$ (finite equal derivatives), which rules out sharp corners.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [practice, multiple-choice, review]
- **Source:** quick-check

**Front:** Let $f(x) = ||x| - 2|$. At how many points in $\mathbb{R}$ is $f(x)$ continuous but NOT differentiable?
(A) 1
(B) 2
(C) 3
(D) 4

**Hint:** Use the exact same W-shape logic as $||x| - 1|$, shifted by 2 units.

**Solution:**
**Answer:** **(C)**
1. The graph of $y = ||x| - 2|$ is W-shaped with $x$-intercepts and vertices where $|x| - 2 = 0$, occurring at $x = -2$ and $x = 2$, plus the central vertex at $x = 0$.
2. This gives exactly **3 points** of non-differentiability.
