---
deckId: "jee-mathematics-differentiability-differentiability-and-continuity-deck-01"
lessonId: "jee-mathematics-differentiability-differentiability-and-continuity"
title: "Differentiability and Continuity - Deck 1: Fundamentals & Theorems"
subject: "Mathematics"
chapter: "Differentiability"
description: "Covers the fundamental theorem relating differentiability and continuity, logical implications, standard functions, and basic piecewise verification."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [differentiability, continuity, core-concept]
- **Source:** lesson-intro

**Front:** What is the geometric distinction between a continuous function and a differentiable function at a point $x = a$?

**Hint:** Think about unbroken curves versus smooth curves with no sharp corners or vertical tangents.

**Solution:**
**Answer:** Continuity means the graph has no breaks, jumps, or holes at $x = a$, whereas differentiability means the graph is smooth with a unique, non-vertical tangent line at $x = a$ (no sharp corners, cusps, or vertical tangents).

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [differentiability, limits, derivative-definition]
- **Source:** section-1

**Front:** What is the formal limit definition of the derivative $f'(a)$ using $h \to 0$?

**Hint:** Express the slope of the secant line passing through $(a, f(a))$ and $(a + h, f(a + h))$ as $h$ approaches zero.

**Solution:**
**Answer:** 
$$f'(a) = \lim_{h \to 0} \frac{f(a + h) - f(a)}{h}$$
provided the limit exists finitely.

---

## Card 3
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [theorem, limit-proof, continuity]
- **Source:** section-1

**Front:** State the Fundamental Theorem relating differentiability and continuity, and outline its algebraic proof.

**Hint:** Express $f(a + h) - f(a)$ as $\left(\frac{f(a + h) - f(a)}{h}\right) h$ for $h \neq 0$ and take the limit as $h \to 0$.

**Solution:**
**Answer:** 
1. **Theorem:** If $f(x)$ is differentiable at $x = a$, it is continuous at $x = a$.
2. **Proof:** For $h \neq 0$, write $f(a + h) - f(a) = \left(\frac{f(a + h) - f(a)}{h}\right) h$.
3. Taking limits as $h \to 0$: $\lim_{h \to 0} [f(a + h) - f(a)] = f'(a) \times 0 = 0$.
4. Hence $\lim_{h \to 0} f(a + h) = f(a)$, proving continuity at $x = a$.

---

## Card 4
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [logical-implications, true-false, trap]
- **Source:** section-2

**Front:** If a function $f(x)$ is continuous at $x = a$, does it necessarily follow that $f(x)$ is differentiable at $x = a$? Provide a counterexample if false.

**Hint:** Consider the absolute value function $f(x) = |x|$ at $x = 0$.

**Solution:**
**Answer:** 
1. **No, continuity does not imply differentiability.**
2. **Counterexample:** $f(x) = |x|$ is continuous at $x = 0$, but has a sharp corner at the origin where $\text{LHD} = -1 \neq \text{RHD} = +1$.

---

## Card 5
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [contrapositive, logic, common-mistakes]
- **Source:** section-2

**Front:** What can be definitively concluded about the differentiability of a function at $x = a$ if it is **not continuous** at $x = a$?

**Hint:** Use the contrapositive of the fundamental theorem of differentiability and continuity.

**Solution:**
**Answer:** 
1. **Conclusion:** The function is **guaranteed to be non-differentiable** at $x = a$.
2. **Reasoning:** This is the exact contrapositive of the theorem: Differentiable $\implies$ Continuous translates to Not Continuous $\implies$ Not Differentiable.

---

## Card 6
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [standard-functions, polynomials, domains]
- **Source:** section-3

**Front:** What is the domain of differentiability for any polynomial function $P(x) = a_n x^n + a_{n-1} x^{n-1} + \dots + a_0$?

**Hint:** Polynomials are smooth everywhere with no denominators or radicals.

**Solution:**
**Answer:** Every polynomial function is continuous and differentiable for **all real numbers $x \in \mathbb{R}$** (i.e., on $(-\infty, \infty)$).

---

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [algebra-of-derivatives, quotients, conditions]
- **Source:** section-3

**Front:** If $f(x)$ and $g(x)$ are both differentiable at $x = a$, what conditions are required for their quotient $\frac{f(x)}{g(x)}$ to be differentiable at $x = a$?

**Hint:** Think about what makes a rational expression undefined or non-differentiable in the denominator.

**Solution:**
**Answer:** 
1. Both $f(x)$ and $g(x)$ must be differentiable at $x = a$.
2. The denominator must be non-zero at the point: **$g(a) \neq 0$**.

---

## Card 8
- **Type:** application
- **Difficulty:** medium
- **Tags:** [piecewise-functions, continuity-check, differentiability-check]
- **Source:** section-1

**Front:** When testing the differentiability of a piecewise function at a boundary point $x = a$, why must you always verify continuity at $x = a$ *before* evaluating $\text{LHD}$ and $\text{RHD}$?

**Hint:** What does discontinuity imply about differentiability according to the contrapositive?

**Solution:**
**Answer:** 
1. If a function is discontinuous at $x = a$, the contrapositive guarantees it is automatically non-differentiable at $x = a$.
2. Checking continuity first saves unnecessary limit calculations for $\text{LHD}$ and $\text{RHD}$ when a jump or hole is present.

---

## Card 9
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [geometric-interpretation, tangent-line, sidecar]
- **Source:** section-1

**Front:** What does the existence of a finite derivative $f'(a)$ represent geometrically on the curve $y = f(x)$?

**Hint:** Think about secant lines rotating as the distance $h$ shrinks to zero.

**Solution:**
**Answer:** 
1. It represents the **slope of the unique non-vertical tangent line** to the curve at the point $(a, f(a))$.
2. Sidecar reference: See `content/jee/mathematics/application-of-derivatives-aod/assets/derivative-tangent.webp` in the biomolecular structure viewer or notes.

---

## Card 10
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [practice, multiple-choice, core-theorem]
- **Source:** quick-check

**Front:** If $f(x)$ is continuous at $x = 3$, which condition is necessarily satisfied?
(A) $f'(3)$ exists and is finite
(B) $\lim_{x \to 3} f(x) = f(3)$
(C) $Lf'(3) = Rf'(3)$
(D) $f(x)$ is differentiable on $\mathbb{R}$

**Hint:** Recall the definition of continuity at a point.

**Solution:**
**Answer:** **(B)**
1. Continuity at $x = 3$ is defined strictly by the limit condition $\lim_{x \to 3} f(x) = f(3)$.
2. Options (A) and (C) require differentiability, which is not guaranteed by continuity.

---

## Card 11
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, derivatives, piecewise]
- **Source:** common-mistakes

**Front:** Why is it incorrect to conclude that $f(x) = \begin{cases} x + 1, & x < 0 \\ x, & x \ge 0 \end{cases}$ is differentiable at $x = 0$ just because the derivative of each piece is $1$?

**Hint:** Evaluate the left-hand limit ($\text{LHL}$) and right-hand limit ($\text{RHL}$) at $x = 0$.

**Solution:**
**Answer:** 
1. $\text{LHL} = \lim_{x \to 0^-} (x + 1) = 1$, while $\text{RHL} = \lim_{x \to 0^+} x = 0$.
2. Since $\text{LHL} \neq \text{RHL}$, $f(x)$ is **discontinuous** at $x = 0$, making it non-differentiable regardless of the formal derivative formulas.

---

## Card 12
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [squeeze-theorem, constant-function, advanced]
- **Source:** section-1

**Front:** Given a differentiable function $f: \mathbb{R} \to \mathbb{R}$ satisfying $|f(x) - f(y)| \le |x - y|^3$ for all $x, y \in \mathbb{R}$, what is the derivative $f'(x)$ everywhere?

**Hint:** Set $y = x + h$, divide by $|h|$, and take the limit as $h \to 0$.

**Solution:**
**Answer:** 
1. Set $y = x$: $|f(x + h) - f(x)| \le |h|^3$.
2. Divide by $|h| > 0$: $\left|\frac{f(x + h) - f(x)}{h}\right| \le |h|^2$.
3. Take $\lim_{h \to 0}$: $|f'(x)| \le 0 \implies f'(x) = 0$ for all $x \in \mathbb{R}$.

---

## Card 13
- **Type:** application
- **Difficulty:** hard
- **Tags:** [constant-function, function-equations, application]
- **Source:** section-1

**Front:** Continuing from Card 12, if $f(10) = 100$ and $f'(x) = 0$ for all $x \in \mathbb{R}$, what is the value of $f(20)$?

**Hint:** What kind of function has a derivative of zero everywhere on the real line?

**Solution:**
**Answer:** 
1. A function with $f'(x) = 0$ everywhere on $\mathbb{R}$ is a **constant function**.
2. Since $f(10) = 100$, $f(x) = 100$ for all real $x$.
3. Therefore, $f(20) = 100$.

---

## Card 14
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [trigonometric-functions, domains, calculus]
- **Source:** section-3

**Front:** What are the domains of continuity and differentiability for the basic trigonometric functions $\sin x$ and $\cos x$?

**Hint:** Think about the graphs of sine and cosine waves.

**Solution:**
**Answer:** Both $\sin x$ and $\cos x$ are continuous and differentiable for **all real numbers $x \in \mathbb{R}$**.

---

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [implications, logic-table, summary]
- **Source:** section-2

**Front:** Complete the truth values for these two statements:
1. Differentiable at $x = a \implies$ Continuous at $x = a$ ($\text{True / False}$)
2. Continuous at $x = a \implies$ Differentiable at $x = a$ ($\text{True / False}$)

**Hint:** Review the fundamental theorem vs. the counterexample of $|x|$ at $x = 0$.

**Solution:**
**Answer:** 
1. Statement 1 is **True** (Fundamental Theorem).
2. Statement 2 is **False** (Continuity does not guarantee smoothness or absence of corners).

---

## Card 16
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [lhd-rhd, formula, left-right-derivatives]
- **Source:** prerequisites

**Front:** How are the left-hand derivative ($\text{LHD}$ or $Lf'(a)$) and right-hand derivative ($\text{RHD}$ or $Rf'(a)$) defined as limits using $h > 0$?

**Hint:** Use $a - h$ for the left side and $a + h$ for the right side.

**Solution:**
**Answer:**
$$Lf'(a) = \lim_{h \to 0^+} \frac{f(a - h) - f(a)}{-h}$$
$$Rf'(a) = \lim_{h \to 0^+} \frac{f(a + h) - f(a)}{h}$$
For $f$ to be differentiable at $x = a$, both limits must exist and be finite and equal.

---

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [logical-fallacy, common-mistakes, non-differentiable]
- **Source:** common-mistakes

**Front:** Why is the statement "If $f(x)$ is not differentiable at $x = a$, then $f(x)$ must be discontinuous at $x = a$" completely false?

**Hint:** Can a function be unbroken yet fail to have a derivative? Give a visual example.

**Solution:**
**Answer:** 
1. **False** because non-differentiability can be caused by a sharp corner or vertical tangent on an otherwise unbroken curve.
2. **Example:** $f(x) = |x|$ is continuous at $x = 0$ (unbroken), but non-differentiable at $x = 0$.

---

## Card 18
- **Type:** application
- **Difficulty:** medium
- **Tags:** [rational-functions, domains, differentiability]
- **Source:** section-3

**Front:** Where is the rational function $f(x) = \frac{x^2 - 1}{x^2 - 4}$ continuous and differentiable?

**Hint:** Find the points where the denominator becomes zero.

**Solution:**
**Answer:** 
1. The denominator $x^2 - 4 = 0$ when $x = \pm 2$.
2. The function is continuous and differentiable on its entire natural domain: **$\mathbb{R} \setminus \{-2, 2\}$** (i.e., $(-\infty, -2) \cup (-2, 2) \cup (2, \infty)$).

---

## Card 19
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [exponential-logarithmic, standard-functions, calculus]
- **Source:** section-3

**Front:** What are the intervals of differentiability for the natural exponential function $f(x) = e^x$ and the natural logarithmic function $f(x) = \ln x$?

**Hint:** Consider the valid input domains for exponents and logarithms.

**Solution:**
**Answer:** 
1. $f(x) = e^x$ is differentiable for **all real numbers $x \in \mathbb{R}$**.
2. $f(x) = \ln x$ is differentiable on the open interval **$(0, \infty)$**.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [practice, review, logical-implications]
- **Source:** quick-check

**Front:** Which of the following statements about continuity and differentiability is CORRECT?
(A) Every continuous function is differentiable
(B) Every differentiable function is continuous
(C) Discontinuity guarantees differentiability
(D) Differentiability requires infinite one-sided limits

**Hint:** Recall the fundamental theorem of differentiability and continuity.

**Solution:**
**Answer:** **(B)**
1. By the fundamental theorem, if $f(x)$ is differentiable at $x = a$, it is always continuous there.
2. Options (A), (C), and (D) contradict established calculus theorems and counterexamples.
