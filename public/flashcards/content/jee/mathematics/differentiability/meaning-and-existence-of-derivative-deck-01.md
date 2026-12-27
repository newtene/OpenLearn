---
deckId: "jee-mathematics-differentiability-meaning-and-existence-of-derivative-deck-01"
lessonId: "jee-mathematics-differentiability-meaning-and-existence-of-derivative"
title: "Meaning and Existence of Derivative at a Point Deck 1"
subject: "Mathematics"
chapter: "Differentiability"
description: "Master the definition of derivatives, physical and geometrical meanings, right-hand and left-hand derivatives, and existence criteria at a point."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [derivative-meaning, geometry, tangent-slope]
- **Source:** lesson notes Introduction

**Front:** What is the fundamental geometrical meaning of the derivative $f'(a)$ for a function $y = f(x)$ at $x = a$?

**Hint:** Think about the limiting position of secant lines as two points on a curve merge.

**Solution:**
**Answer:** 
1. The derivative $f'(a)$ represents the exact **slope of the tangent line** drawn to the curve $y = f(x)$ at the point $(a, f(a))$, provided a unique non-vertical tangent exists.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [derivative-meaning, physics, instantaneous-rate]
- **Source:** lesson notes Introduction

**Front:** What is the physical meaning of the derivative of a position function $s(t)$ with respect to time $t$?

**Hint:** Contrast average speed over an interval with speed registered at a specific instant.

**Solution:**
**Answer:** 
1. The derivative represents the **instantaneous rate of change** of the function.
2. For position $s(t)$, $\frac{ds}{dt}$ is the instantaneous velocity of the moving object at time $t$.

---

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [limit-definition, derivative, difference-quotient]
- **Source:** lesson notes Section 1: Change Notation and the Derivative Formula

**Front:** State the standard limit definition of the derivative $f'(x)$ using a small increment $\Delta x$.

**Hint:** Express it as the limit of the ratio of change in function value to change in variable.

**Solution:**
**Answer:** 
1. Formula: $f'(x) = \lim_{\Delta x \to 0} \frac{f(x + \Delta x) - f(x)}{\Delta x}$.
2. The limit must exist and be finite for the derivative to be well-defined.

---

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [derivative-notations, differential-calculus]
- **Source:** lesson notes Section 1: Change Notation and the Derivative Formula

**Front:** List four common alternative notations used in calculus to denote the derivative of $y = f(x)$.

**Hint:** Think of notations introduced by Leibniz, Lagrange, and Euler.

**Solution:**
**Answer:** 
1. Lagrange's notation: $f'(x)$
2. Leibniz's notations: $\frac{dy}{dx}$ or $\frac{d}{dx}f(x)$
3. Alternative Leibniz notation: $\frac{df(x)}{dx}$

---

## Card 5
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [limit-evaluation, derivative-definition]
- **Source:** lesson notes Example 1

**Front:** If $f$ is differentiable at $x = 0$ with $f'(0) = 1$, evaluate $\lim_{h \to 0} \frac{f(h) - f(-2h)}{h}$ using first principles.

**Hint:** Subtract and add $f(0)$ in the numerator, then split into two distinct difference quotients.

**Solution:**
**Answer:** 
1. Rewrite: $\lim_{h \to 0} \frac{[f(0+h) - f(0)] - [f(0-2h) - f(0)]}{h}$.
2. Split: $\lim_{h \to 0} \frac{f(0+h)-f(0)}{h} + 2 \lim_{h \to 0} \frac{f(0-2h)-f(0)}{-2h}$.
3. Evaluate: $f'(0) + 2f'(0) = 3f'(0) = 3(1) = 3$.

---

## Card 6
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [trigonometric-limits, derivative-definition]
- **Source:** lesson notes Example 2

**Front:** Given $\lim_{x \to 0} \frac{f(3 - \sin x) - f(3 + x)}{x} = 8$ where $f$ is differentiable at $x = 3$, what is the value of $f'(3)$?

**Hint:** Insert $f(3)$ and separate into two terms involving $-\sin x$ and $x$ in the denominators.

**Solution:**
**Answer:** 
1. Insert $f(3)$: $\lim_{x \to 0} \left[ \frac{f(3-\sin x)-f(3)}{-\sin x}\left(-\frac{\sin x}{x}\right) - \frac{f(3+x)-f(3)}{x} \right]$.
2. Apply limits: $f'(3)(-1) - f'(3) = -2f'(3)$.
3. Equate: $-2f'(3) = 8 \implies f'(3) = -4$.

---

## Card 7
- **Type:** application
- **Difficulty:** hard
- **Tags:** [inequality, sandwich-theorem, constant-function]
- **Source:** lesson notes Example 3

**Front:** Let $f : \mathbb{R} \to \mathbb{R}$ satisfy $|f(x) - f(y)| \le |x - y|^3$ for all $x, y \in \mathbb{R}$. Prove that $f(x)$ must be a constant function.

**Hint:** Set $y = x + h$, divide by $|h|$, and take the limit as $h \to 0$.

**Solution:**
**Answer:** 
1. Substitute $y = x + h$: $|f(x+h) - f(x)| \le |h|^3$.
2. Divide by $|h|$ ($h \neq 0$): $0 \le \left|\frac{f(x+h) - f(x)}{h}\right| \le |h|^2$.
3. Take limit $h \to 0$: $0 \le |f'(x)| \le 0 \implies f'(x) = 0$ everywhere, so $f(x)$ is constant.

---

## Card 8
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [right-hand-derivative, RHD, definition]
- **Source:** lesson notes Section 2: Right-Hand Derivative and Left-Hand Derivative

**Front:** State the exact limit definition of the Right-Hand Derivative (RHD) $Rf'(a)$ at $x = a$ for $h > 0$.

**Hint:** Consider the limit of secant slopes approaching from the right side ($a + h$).

**Solution:**
**Answer:** 
1. Definition: $Rf'(a) = \lim_{h \to 0^+} \frac{f(a + h) - f(a)}{h}$ (or $\lim_{h \to 0} \frac{f(a+h)-f(a)}{h}$ with $h > 0$).
2. The limit must exist and be finite.

---

## Card 9
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [left-hand-derivative, LHD, definition]
- **Source:** lesson notes Section 2: Right-Hand Derivative and Left-Hand Derivative

**Front:** State the exact limit definition of the Left-Hand Derivative (LHD) $Lf'(a)$ at $x = a$ for $h > 0$.

**Hint:** Note the denominator sign when the point approaches from $a - h$.

**Solution:**
**Answer:** 
1. Definition: $Lf'(a) = \lim_{h \to 0^+} \frac{f(a - h) - f(a)}{-h}$.
2. The limit must exist and be finite.

---

## Card 10
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [differentiability-condition, finite-limits]
- **Source:** lesson notes Section 2: Condition for Derivability at $x = a$

**Front:** What is the necessary and sufficient condition for a function $f(x)$ to be differentiable (derivable) at a point $x = a$?

**Hint:** Relate $Rf'(a)$ and $Lf'(a)$.

**Solution:**
**Answer:** 
1. Condition: $Rf'(a) = Lf'(a) = \text{finite real number} = f'(a)$.
2. Both one-sided derivatives must exist, be finite, and be strictly equal.

---

## Card 11
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [smooth-point, corner, differentiability-geometry]
- **Source:** lesson notes Section 2 summary table

**Front:** Contrast the geometrical shape and differentiability at $x = a$ when finite one-sided derivatives satisfy $p = q$ versus $p \neq q$.

**Hint:** Think about whether a unique tangent line exists at the point.

**Solution:**
**Answer:** 
1. If $p = q$ (both finite): The function is differentiable, forming a **smooth point** with a unique non-vertical tangent.
2. If $p \neq q$ (both finite): The function is continuous but non-differentiable, forming a **sharp corner**.

---

## Card 12
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [infinite-derivative, vertical-tangent, cusp]
- **Source:** lesson notes Section 2 summary table

**Front:** What is the geometric conclusion when one-sided derivatives $p$ or $q$ approach $\pm \infty$ at $x = a$?

**Hint:** Consider vertical tangent lines and cusps.

**Solution:**
**Answer:** 
1. The function is **not differentiable** at $x = a$ because the derivative limit is not finite.
2. The curve exhibits a **vertical tangent** or a **sharp cusp** (or discontinuity).

---

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [piecewise-function, differentiability-check]
- **Source:** lesson notes Example 4

**Front:** Test the continuity and differentiability of $f(x) = \begin{cases} 1 - x, & x < 1 \\ (1 - x)(2 - x), & 1 \le x \le 2 \\ 3 - x, & x > 2 \end{cases}$ at $x = 1$.

**Hint:** Compute $Lf'(1)$ and $Rf'(1)$ using the respective function branches.

**Solution:**
**Answer:** 
1. $Lf'(1) = \lim_{h \to 0} \frac{[1 - (1-h)] - 0}{-h} = -1$.
2. $Rf'(1) = \lim_{h \to 0} \frac{(-h)(1-h) - 0}{h} = -1$.
3. Since $Lf'(1) = Rf'(1) = -1$ (finite), $f(x)$ is **differentiable** at $x = 1$.

---

## Card 14
- **Type:** application
- **Difficulty:** medium
- **Tags:** [greatest-integer, fractional-part, differentiability]
- **Source:** lesson notes Example 5

**Front:** Find $Lf'(1)$ and $Rf'(1)$ for $f(x) = \begin{cases} [\cos \pi x], & x \le 1 \\ 2\{x\} - 1, & x > 1 \end{cases}$ at $x = 1$.

**Hint:** Evaluate $[\cos(\pi - \pi h)]$ for small $h > 0$ and $\{1 + h\}$.

**Solution:**
**Answer:** 
1. $Lf'(1) = \lim_{h \to 0} \frac{-1 - (-1)}{-h} = 0$ (since $[\cos(\pi - \pi h)] = -1$).
2. $Rf'(1) = \lim_{h \to 0} \frac{(2h - 1) - (-1)}{h} = 2$.
3. Since $0 \neq 2$, $f(x)$ is not differentiable at $x = 1$.

---

## Card 15
- **Type:** application
- **Difficulty:** medium
- **Tags:** [nested-modulus, non-differentiable-points]
- **Source:** lesson notes Example 6

**Front:** Determine all points of non-differentiability for the function $f(x) = ||x| - 1|$.

**Hint:** Express $f(x)$ piecewise by analyzing intervals where $|x| \ge 1$ and $|x| < 1$.

**Solution:**
**Answer:** 
1. Piecewise form: $-x-1$ ($x \le -1$), $x+1$ ($-1 < x < 0$), $-x+1$ ($0 \le x < 1$), $x-1$ ($x \ge 1$).
2. Checking corner points where branch definitions change yields non-differentiability at **$x = -1, 0, 1$**.

---

## Card 16
- **Type:** application
- **Difficulty:** hard
- **Tags:** [parameter-determination, differentiability, continuity]
- **Source:** lesson notes Example 7

**Front:** Find all real values of $a, b, c$ ($a \neq 0$) such that $f(x) = \begin{cases} x, & x \le 1 \\ ax^2 + bx + c, & x > 1 \end{cases}$ is differentiable for all $x$.

**Hint:** Enforce continuity at $x = 1$ and equality of $Lf'(1)$ and $Rf'(1)$.

**Solution:**
**Answer:** 
1. Continuity at $x = 1$: $a + b + c = 1$.
2. Derivatives: $Lf'(1) = 1$ and $Rf'(1) = 2a + b \implies 2a + b = 1 \implies b = 1 - 2a$.
3. Substituting gives $c = a$. Solution triplet: $(a, 1 - 2a, a)$ with $a \neq 0$.

---

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistake, infinite-derivative, non-differentiable]
- **Source:** lesson notes Common Mistakes & JEE Traps 1

**Front:** True or False: If $Rf'(a) = +\infty$ and $Lf'(a) = +\infty$, then $f(x)$ is differentiable at $x = a$. Explain briefly.

**Hint:** Recall the requirement that one-sided limits must be finite real numbers.

**Solution:**
**Answer:** 
1. **False.**
2. Both one-sided derivatives must be **finite** numbers. Infinite limits indicate a vertical tangent, meaning the function is **not** differentiable.

---

## Card 18
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistake, LHD-formula, minus-sign]
- **Source:** lesson notes Common Mistakes & JEE Traps 2

**Front:** Identify the error in writing the Left-Hand Derivative as $Lf'(a) = \lim_{h \to 0} \frac{f(a - h) - f(a)}{h}$ (with $h > 0$).

**Hint:** Check the change in the independent variable $\Delta x$ when moving from $a$ to $a - h$.

**Solution:**
**Answer:** 
1. The denominator should be $-h$, because $\Delta x = (a - h) - a = -h$.
2. Omitting the minus sign flips the sign of the resulting derivative incorrectly.

---

## Card 19
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [secant-lines, tangent-line, geometry-diagram]
- **Source:** lesson notes Section 2: Existence of Derivative at a Point

**Asset:** content/jee/mathematics/differentiation/assets/lim-secant.webp

**Front:** What geometric entity is formed when secant lines $PQ$ and $PR$ approach the fixed point $P$ from both sides as $h \to 0$?

**Hint:** Observe the limiting position of secants on a smooth curve.

**Solution:**
**Answer:** 
1. They approach the **unique tangent line** at point $P(a, f(a))$.
2. The slopes of these secants define the right-hand and left-hand derivatives at $P$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-derivative, limit-definition, JEE-practice]
- **Source:** lesson notes Quick Check 1

**Front:** If $f$ is differentiable at $x = 2$ with $f'(2) = 5$, what is the value of $\lim_{h \to 0} \frac{f(2 + 3h) - f(2 - h)}{h}$?

**Hint:** Add and subtract $f(2)$, then split into two limits involving $3h$ and $-h$.

**Solution:**
**Answer:** 
1. Rewrite: $\lim_{h \to 0} \left[ 3 \frac{f(2+3h)-f(2)}{3h} + \frac{f(2-h)-f(2)}{-h} \right]$.
2. Evaluate: $3f'(2) + f'(2) = 4f'(2)$.
3. Calculation: $4(5) = 20$.

