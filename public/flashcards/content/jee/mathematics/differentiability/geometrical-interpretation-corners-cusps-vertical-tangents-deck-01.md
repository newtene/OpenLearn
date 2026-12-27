---
deckId: "jee-mathematics-differentiability-geometrical-interpretation-corners-cusps-vertical-tangents-deck-01"
lessonId: "jee-mathematics-differentiability-geometrical-interpretation-corners-cusps-vertical-tangents"
title: "Geometrical Interpretation Corners Cusps and Vertical Tangents Deck 1"
subject: "Mathematics"
chapter: "Differentiability"
description: "Master geometrical meanings of differentiability, finite one-sided limits, smooth curves, corners, vertical tangents, and cusps."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [differentiability, geometry, tangent-line]
- **Source:** lesson notes introduction

**Front:** What is the geometrical interpretation of the derivative $f'(a)$ for a function $y = f(x)$ at the point $x = a$?

**Hint:** Think about secant lines rotating as two points on a graph get infinitely close.

**Solution:**
**Answer:** The derivative $f'(a)$ represents the exact slope of the tangent line drawn to the curve $y = f(x)$ at the point $P(a, f(a))$.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [one-sided-derivatives, LHD, RHD]
- **Source:** lesson notes prerequisites

**Front:** What are the limit definitions of the Right-Hand Derivative (RHD) $Rf'(a)$ and Left-Hand Derivative (LHD) $Lf'(a)$ at $x = a$?

**Hint:** Express them using a small positive increment $h \to 0^+$.

**Solution:**
**Answer:** 
1. $Rf'(a) = \lim_{h \to 0^+} \frac{f(a+h) - f(a)}{h}$
2. $Lf'(a) = \lim_{h \to 0^+} \frac{f(a-h) - f(a)}{-h}$

---

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [smoothness, continuity, finite-derivatives]
- **Source:** lesson notes Section: Finite One-Sided Derivatives

**Front:** If both one-sided derivatives $Rf'(a) = p$ and $Lf'(a) = q$ exist and are finite real numbers, what can be guaranteed regarding continuity at $x = a$?

**Hint:** Consider whether finite difference quotients from both sides allow any jump or break.

**Solution:**
**Answer:** 
1. The function is guaranteed to be **continuous** at $x = a$ because the difference quotients approach finite limits.
2. Differentiability depends solely on whether $p = q$ (smooth) or $p \neq q$ (corner).

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [differentiability-condition, finite-derivatives]
- **Source:** lesson notes Section: Finite One-Sided Derivatives

**Front:** State the exact condition on finite one-sided derivatives $p = Rf'(a)$ and $q = Lf'(a)$ for $f(x)$ to be differentiable at $x = a$.

**Hint:** Compare the left and right slopes at the junction point.

**Solution:**
**Answer:** 
1. The function $f(x)$ is differentiable at $x = a$ if and only if $p = q$ (both finite).
2. If $p \neq q$ (both finite), the function is continuous but non-differentiable (forms a corner).

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [vertical-tangent, infinite-derivatives]
- **Source:** lesson notes Section: Vertical Tangents

**Front:** What is the condition for a continuous function $y = f(x)$ at $x = a$ to possess a vertical tangent without a cusp?

**Hint:** Look at the sign and limit behavior of $f'(x)$ as $x \to a$ from both sides.

**Solution:**
**Answer:** 
1. The function must be continuous at $x = a$.
2. Both one-sided derivatives must approach infinity with the **same sign** ($\lim_{x \to a} f'(x) \to +\infty$ or both $\to -\infty$).

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [cusp, infinite-derivatives]
- **Source:** lesson notes Section: Cusps

**Front:** What is the defining limit condition on one-sided derivatives $Rf'(a)$ and $Lf'(a)$ for a function to have a sharp cusp at $x = a$?

**Hint:** Examine how the left and right slopes behave in opposite directions.

**Solution:**
**Answer:** 
1. The function is continuous at $x = a$.
2. One one-sided derivative approaches $+\infty$ while the other approaches $-\infty$ (opposite infinite signs).

---

## Card 7
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [greatest-integer-function, fractional-part, derivatives]
- **Source:** lesson notes Example 3

**Front:** When evaluating the left-hand derivative of $f(x) = [\cos(\pi x)]$ at $x = 1$, what is the exact value of $[\cos(\pi - \pi h)]$ for small $h > 0$?

**Hint:** Use the identity $\cos(\pi - \theta) = -\cos \theta$ and analyze the range of $\cos(\pi h)$ for $h > 0$.

**Solution:**
**Answer:** 
1. $\cos(\pi - \pi h) = -\cos(\pi h)$.
2. For small $h > 0$, $0 < \cos(\pi h) < 1$, so $-1 < -\cos(\pi h) < 0$.
3. The greatest integer of a number in $(-1, 0)$ is $-1$.

---

## Card 8
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [piecewise-parameters, continuity, differentiability]
- **Source:** lesson notes Example 2

**Front:** For $f(x) = \begin{cases} x, & x \le 1 \\ ax^2 + bx + c, & x > 1 \end{cases}$, what relation between $b$ and $a$ is enforced by equating $Lf'(1) = Rf'(1)$?

**Hint:** Differentiate the right branch and evaluate at $x = 1$.

**Solution:**
**Answer:** 
1. $Lf'(1) = 1$ from the linear branch $x$.
2. $Rf'(1) = \left.\frac{d}{dx}(ax^2 + bx + c)\right|_{x=1} = 2a + b$.
3. Setting $2a + b = 1$ yields $b = 1 - 2a$.

---

## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [cube-root-function, vertical-tangent, first-principles]
- **Source:** lesson notes Example 4

**Front:** Derive the Right-Hand Derivative $Rf'(0)$ from first principles for $f(x) = x^{1/3}$ at $x = 0$.

**Hint:** Substitute $f(0) = 0$ into the limit formula $\lim_{h \to 0^+} \frac{f(0+h) - f(0)}{h}$.

**Solution:**
**Answer:** 
1. Set up limit: $Rf'(0) = \lim_{h \to 0^+} \frac{h^{1/3} - 0}{h}$.
2. Simplify the exponent: $\frac{h^{1/3}}{h} = \frac{1}{h^{2/3}}$.
3. Evaluate limit: $\lim_{h \to 0^+} \frac{1}{h^{2/3}} = +\infty$.

---

## Card 10
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [cube-root-abs, cusp, first-principles]
- **Source:** lesson notes Section: Cusps & Example 4

**Front:** Derive the Left-Hand Derivative $Lf'(0)$ from first principles for $g(x) = x^{2/3}$ at $x = 0$.

**Hint:** Substitute $x = -h$ ($h > 0$) into the numerator and denominator.

**Solution:**
**Answer:** 
1. Set up limit: $Lf'(0) = \lim_{h \to 0^+} \frac{(-h)^{2/3} - 0}{-h}$.
2. Simplify: $\frac{h^{2/3}}{-h} = -\frac{1}{h^{1/3}}$.
3. Evaluate limit: $\lim_{h \to 0^+} \left(-\frac{1}{h^{1/3}}\right) = -\infty$.

---

## Card 11
- **Type:** application
- **Difficulty:** easy
- **Tags:** [absolute-value-function, corner]
- **Source:** lesson notes Section: Corners

**Front:** Determine the one-sided derivatives $Lf'(0)$ and $Rf'(0)$ for $f(x) = |x|$ at $x = 0$, and state the geometrical feature.

**Hint:** Write $|x|$ as $x$ for $x > 0$ and $-x$ for $x < 0$.

**Solution:**
**Answer:** 
1. $Rf'(0) = \lim_{h \to 0^+} \frac{h}{h} = 1$.
2. $Lf'(0) = \lim_{h \to 0^+} \frac{-(-h)}{-h} = -1$.
3. Since finite $p \neq q$, $f(x) = |x|$ has a sharp **corner** at $x = 0$.

---

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [piecewise-function, boundary-check]
- **Source:** lesson notes Example 1

**Front:** For $f(x) = \begin{cases} 1 - x, & x < 1 \\ (1 - x)(2 - x), & 1 \le x \le 2 \\ 3 - x, & x > 2 \end{cases}$, is $f(x)$ differentiable at $x = 1$?

**Hint:** Compute $Lf'(1)$ and $Rf'(1)$ using the adjacent function branches.

**Solution:**
**Answer:** 
1. $Lf'(1) = \lim_{h \to 0^+} \frac{(1 - (1-h)) - 0}{-h} = -1$.
2. $Rf'(1) = \lim_{h \to 0^+} \frac{(1 - (1+h))(2 - (1+h)) - 0}{h} = \lim_{h \to 0^+} \frac{-h(1-h)}{h} = -1$.
3. Since $Lf'(1) = Rf'(1) = -1$ (finite), $f(x)$ is **differentiable** at $x = 1$.

---

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [nested-modulus, corners]
- **Source:** lesson notes Example 6

**Front:** Find all points of non-differentiability for $f(x) = ||x| - 1|$.

**Hint:** Locate the critical points where inner or outer absolute values change sign ($x = -1, 0, 1$).

**Solution:**
**Answer:** 
1. Break into linear pieces across intervals: $x \le -1$, $[-1, 0]$, $[0, 1]$, and $x \ge 1$.
2. Check slopes at junction points: at $x = -1, 0, 1$, left and right slopes are finite and unequal ($\pm 1$).
3. Thus $f(x)$ is non-differentiable at **$x = -1, 0, 1$** (three corners).

---

## Card 14
- **Type:** application
- **Difficulty:** hard
- **Tags:** [implicit-modulus, corners]
- **Source:** lesson notes Example 5

**Front:** For the implicit relation $2x + 3|y| = 4y$, express $y$ as an explicit piecewise function of $x$ and determine its differentiability at $x = 0$.

**Hint:** Split into Case 1 ($y \ge 0$) and Case 2 ($y < 0$).

**Solution:**
**Answer:** 
1. For $y \ge 0$, $2x + 3y = 4y \implies y = 2x$ (valid for $x \ge 0$).
2. For $y < 0$, $2x - 3y = 4y \implies y = \frac{2x}{7}$ (valid for $x < 0$).
3. At $x = 0$, $Lf'(0) = \frac{2}{7}$ and $Rf'(0) = 2$. Since finite $p \neq q$, there is a **corner** at $x = 0$ (non-differentiable).

---

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [cube-root, vertical-tangent, cusp]
- **Source:** lesson notes Section: Vertical Tangent Without a Corner

**Front:** Contrast the geometric behavior at $x = 0$ between $f(x) = x^{1/3}$ and $g(x) = x^{2/3}$.

**Hint:** Compare the signs of their left-hand and right-hand derivative limits as $h \to 0^+$.

**Solution:**
**Answer:** 
1. For $f(x) = x^{1/3}$, both $Rf'(0)$ and $Lf'(0)$ approach $+\infty$ (same sign), forming a **vertical tangent without a corner or cusp**.
2. For $g(x) = x^{2/3}$, $Rg'(0) \to +\infty$ and $Lg'(0) \to -\infty$ (opposite signs), forming a **cusp**.

---

## Card 16
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [differentiability, continuity, logical-implication]
- **Source:** lesson notes Quick Formula Summary & Common Mistakes

**Front:** Explain the logical distinction between the statements "A function has a corner or vertical tangent at $x = a$" and "A function is non-differentiable at $x = a$".

**Hint:** Can a function be non-differentiable without having a corner or vertical tangent?

**Solution:**
**Answer:** 
1. **Forward implication:** If a function has a corner or vertical tangent at $x = a$, it is **always non-differentiable** there.
2. **Converse is false:** Non-differentiability does not imply a corner or vertical tangent; a function can also be non-differentiable due to a **discontinuity** (jump/break).

---

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, non-differentiability, discontinuity]
- **Source:** lesson notes Common Mistakes & Traps (Trap 1)

**Front:** What is the common JEE trap regarding points of non-differentiability on a graph?

**Hint:** Think beyond sharp bends and vertical lines.

**Solution:**
**Answer:** 
1. **Wrong assumption:** Believing every non-differentiable point must be a corner or vertical tangent.
2. **Correct fact:** Discontinuous functions (e.g., jump discontinuities) are also non-differentiable, even though they have no corner or vertical tangent.

---

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, modulus-multiplication, smoothing]
- **Source:** lesson notes Example 9 & Common Mistakes (Trap 3)

**Front:** Why is $f(x) = (x^2 - 1)|x^2 - 3x + 2|$ **differentiable** at $x = 1$, despite the presence of the absolute value term $|x - 1|$?

**Hint:** Factor the terms completely and check the power of $(x - 1)$ multiplying the absolute value.

**Solution:**
**Answer:** 
1. Factoring gives $(x-1)(x+1)|(x-1)(x-2)| = (x+1)|x-2| \cdot (x-1)|x-1|$.
2. Near $x = 1$, the factor $(x-1)|x-1|$ equals $\pm(x-1)^2$, whose derivative at $x = 1$ is $0$ from both sides.
3. The extra linear factor outside **smooths out** the corner at $x = 1$.

---

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [absolute-value, corner, graph-geometry]
- **Asset:** assets/absolute-value.webp
- **Source:** lesson notes Section: Corners

**Front:** Based on the geometric graph of $f(x) = |x|$ at the origin, explain why the left and right slopes prevent the existence of a unique tangent line.

**Hint:** Look at the angle formed by the incoming and outgoing rays at $(0,0)$.

**Solution:**
**Answer:** 
1. The incoming ray from the left has slope $q = -1$, and the outgoing ray to the right has slope $p = 1$.
2. Because $p \neq q$, no single tangent line can touch the curve smoothly at the vertex, creating a sharp **corner**.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [practice-mcq, differentiability, cusp-identification]
- **Source:** lesson notes Quick Check & Quiz Bank

**Front:** A continuous function $f(x)$ has one-sided derivatives at $x = a$ given by $Rf'(a) = \lim_{h \to 0^+} \frac{f(a+h)-f(a)}{h} = +\infty$ and $Lf'(a) = \lim_{h \to 0^+} \frac{f(a-h)-f(a)}{-h} = -\infty$. What geometrical shape does the curve form at $x = a$?

**Hint:** Review the definitions of vertical tangents with same-sign vs. opposite-sign infinite limits.

**Solution:**
**Answer:** 
1. Opposite infinite one-sided slopes ($+\infty$ and $-\infty$) indicate a vertical tangent where the curve reverses vertical direction sharply.
2. This geometrical feature is a **cusp**.
