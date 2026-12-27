---
deckId: "jee-mathematics-differentiability-functional-equations-and-derivative-limits-deck-01"
lessonId: "jee-mathematics-differentiability-functional-equations-and-derivative-limits"
title: "Functional Equations and Derivative Limit Problems Deck 1"
subject: "Mathematics"
chapter: "Differentiability"
description: "Master derivative limit identities, shifted difference quotients, power-bound squeeze, two-sided inequalities, and functional equations."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [derivative, definition, slope]
- **Source:** lesson notes introduction

**Front:** How is the derivative of a function $f(x)$ at a point $x$ geometrically and analytically defined?

**Hint:** Think of the limit of secant slopes as the second point approaches the first.

**Solution:**
**Answer:** Analytically, $f'(x) = \lim_{h \to 0} \frac{f(x+h) - f(x)}{h}$. Geometrically, it represents the exact slope of the tangent line at $(x, f(x))$.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [two-point-limit, derivative-identity]
- **Source:** lesson notes Section: Derivative Limit Identities and Difference Quotients

**Front:** What is the two-point derivative limit identity expressed in terms of points $x$ and $y$ as $y \to x$?

**Hint:** Set $y = x + h$ in the first-principles definition and take the limit as $y \to x$.

**Solution:**
**Answer:** 
1. The identity is $\lim_{y \to x} \frac{f(x) - f(y)}{x - y} = f'(x)$.
2. It expresses the derivative as the limiting slope of secants between two distinct points on the curve.

---

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [functional-equation, calculus]
- **Source:** lesson notes introduction

**Front:** What is the primary purpose of studying functional equations and derivative limits in JEE calculus?

**Hint:** Consider how functions are given when you do not have an explicit algebraic formula like $f(x) = x^2$.

**Solution:**
**Answer:** 
1. To recover unknown functions $f(x)$ or their derivatives $f'(x)$ when only relational properties, inequalities, or limit expressions are given.
2. It bridges abstract algebraic relations with differential calculus.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [difference-quotient, shifted-limit]
- **Source:** lesson notes Section: Derivative Limit Identities and Difference Quotients

**Front:** Evaluate the general shifted difference quotient limit $\lim_{h \to 0} \frac{f(a + \alpha h) - f(a + \beta h)}{h}$ assuming $f$ is differentiable at $x = a$.

**Hint:** Add and subtract $f(a)$ in the numerator and split into two standard derivative definitions.

**Solution:**
**Answer:** 
1. Insert $-f(a) + f(a)$ to split: $\lim_{h \to 0} \left[ \alpha \cdot \frac{f(a+\alpha h)-f(a)}{\alpha h} - \beta \cdot \frac{f(a+\beta h)-f(a)}{\beta h} \right]$.
2. Result: $(\alpha - \beta)f'(a)$.

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [trig-limits, shifted-difference]
- **Source:** lesson notes Example 2

**Front:** Evaluate $\lim_{x \to 0} \frac{f(3 - \sin x) - f(3 + x)}{x}$ given that $f$ is differentiable at $x = 3$.

**Hint:** Add and subtract $f(3)$, then multiply and divide by $-\sin x$ for the first term.

**Solution:**
**Answer:** 
1. Rewrite as $\lim_{x \to 0} \left[ \frac{f(3-\sin x)-f(3)}{-\sin x} \cdot \left(-\frac{\sin x}{x}\right) - \frac{f(3+x)-f(3)}{x} \right]$.
2. Evaluating limits yields $f'(3)(-1) - f'(3) = -2f'(3)$.

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [power-bound, squeeze, lipschitz]
- **Source:** lesson notes Section: Functional Inequalities and Squeeze-to-Derivative Problems

**Front:** If a function $f: \mathbb{R} \to \mathbb{R}$ satisfies $|f(x) - f(y)| \le C|x - y|^p$ with $p > 1$, what does this imply about $f'(x)$?

**Hint:** Replace $y$ with $x$ and $x$ with $x+h$, divide by $|h|$, and take $h \to 0$.

**Solution:**
**Answer:** 
1. Dividing by $|h|$ gives $\left| \frac{f(x+h)-f(x)}{h} \right| \le C|h|^{p-1}$.
2. Since $p > 1$, taking $h \to 0$ forces $|f'(x)| \le 0$, so $f'(x) = 0$ everywhere ($f(x)$ is constant).

---

## Card 7
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [two-sided-inequality, derivative-bounds]
- **Source:** lesson notes Example 4

**Front:** When given a two-sided inequality $f(x) - f(y) \ge \phi(x, y)$ for $x, y > 0$, how do you establish both lower and upper bounds for $f'(x)$?

**Hint:** Substitute $x = y + h$ ($h > 0$) for one bound, and $y = x + h$ ($h > 0$) for the other.

**Solution:**
**Answer:** 
1. Set $x = y+h$ ($h>0$), divide by $h$, and take $h \to 0^+$ to get $f'(y) \ge \lim \frac{\phi(y+h, y)}{h}$.
2. Set $y = x+h$ ($h>0$), rearrange, divide by $h$, and take $h \to 0^+$ to get the matching upper bound $f'(x) \le \dots$.

---

## Card 8
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [functional-equation, partial-derivative]
- **Source:** lesson notes Section: The Five-Step Method for Solving Functional Equations

**Front:** In the partial differentiation shortcut for a functional equation in $x$ and $y$, how do you find $f'(x)$ from $E(x, y) = 0$?

**Hint:** Differentiate with respect to one variable while treating the other as constant, then substitute $y = 0$.

**Solution:**
**Answer:** 
1. Differentiate the functional equation partially with respect to $y$ keeping $x$ constant.
2. Substitute $y = 0$ and use $f'(0)$ or boundary values to express $f'(x)$ explicitly.

---

## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [functional-equation, integration, five-step-method]
- **Source:** lesson notes Example 5

**Front:** Outline the steps to solve $2f(x+y) + f(x-y) = 3f(x) + 3f(y) + 2xy$ with $f'(0) = 0$ to find $f(x)$.

**Hint:** Find $f(0)$, partially differentiate w.r.t $y$, set $y=0$, and integrate.

**Solution:**
**Answer:** 
1. Set $x=y=0 \implies f(0)=0$. Differentiate w.r.t $y$ to get $2f'(x+y)-f'(x-y)=3f'(y)+2x$.
2. Set $y=0 \implies f'(x)=2x$. Integrating yields $f(x)=x^2 + \lambda$, and $f(0)=0 \implies \lambda=0$, so $f(x)=x^2$.

---

## Card 10
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [implicit-relation, absolute-value, LHD-RHD]
- **Source:** lesson notes Example 6

**Front:** How do you determine the differentiability of an implicit absolute-value relation like $2x + 3|y| = 4y$ at $x = 0$?

**Hint:** Split into cases $y \ge 0$ and $y < 0$, express $y$ as a piecewise function of $x$, and evaluate LHD and RHD at $x=0$.

**Solution:**
**Answer:** 
1. Case $y \ge 0 \implies y = 2x$ ($x \ge 0$). Case $y < 0 \implies y = \frac{2x}{7}$ ($x < 0$).
2. Continuity holds at $x=0$ (both pieces give 0). LHD is $\frac{2}{7}$ and RHD is $2$, so it is non-differentiable at $x=0$.

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [difference-quotient, evaluation]
- **Source:** lesson notes Example 1

**Front:** Given $f'(0) = 4$, evaluate $\lim_{h \to 0} \frac{f(2h) - f(-h)}{h}$.

**Hint:** Add and subtract $f(0)$, then adjust denominators for $2h$ and $-h$.

**Solution:**
**Answer:** 
1. Rewrite as $\frac{f(2h)-f(0)}{h} + \frac{f(0)-f(-h)}{h} = 2 \cdot \frac{f(2h)-f(0)}{2h} + \frac{f(0)-f(-h)}{-(-h)}$.
2. Value = $2f'(0) + f'(0) = 3f'(0) = 3(4) = 12$.

---

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [functional-inequality, constant-function]
- **Source:** lesson notes Example 3

**Front:** If $f: \mathbb{R} \to \mathbb{R}$ is differentiable with $|f(x) - f(y)| \le |x - y|^3$ and $f(5) = 42$, what is $f(50)$?

**Hint:** Apply the power-bound squeeze theorem with $p = 3 > 1$.

**Solution:**
**Answer:** 
1. Dividing by $|h|$ and taking limit $h \to 0$ gives $|f'(x)| \le 0 \implies f'(x) = 0$.
2. Thus $f(x)$ is constant, so $f(50) = f(5) = 42$.

---

## Card 13
- **Type:** application
- **Difficulty:** hard
- **Tags:** [derivative-inequality, summation]
- **Source:** lesson notes Example 4

**Front:** If $f(x) - f(y) \ge \ln(x/y) + x - y$ for $x, y > 0$ and $g = f'$, what is $\sum_{n=1}^{50} g(1/n)$?

**Hint:** Establish $f'(x) = \frac{1}{x} + 1$ using two-sided inequalities, then evaluate the sum.

**Solution:**
**Answer:** 
1. By two-sided limits, $f'(x) = \frac{1}{x} + 1$, so $g(1/n) = n + 1$.
2. Sum = $\sum_{n=1}^{50}(n+1) = \frac{50 \times 51}{2} + 50 = 1275 + 50 = 1325$.

---

## Card 14
- **Type:** application
- **Difficulty:** hard
- **Tags:** [functional-equation, differential-equation]
- **Source:** lesson notes Example 5 variant

**Front:** If a differentiable function satisfies $f(x+y) = f(x)f(y)$ for all $x, y \in \mathbb{R}$ with $f(0) = 1$ and $f'(0) = k$, find $f(x)$.

**Hint:** Use first principles for $f'(x) = \lim_{h \to 0} \frac{f(x)f(h) - f(x)}{h}$.

**Solution:**
**Answer:** 
1. $f'(x) = f(x) \lim_{h \to 0} \frac{f(h)-1}{h} = f(x) f'(0) = k f(x)$.
2. Solving $\frac{df}{dx} = kf$ with $f(0)=1$ gives $f(x) = e^{kx}$.

---

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [power-bound, exponent-comparison]
- **Source:** lesson notes Common Mistakes & JEE Traps 1

**Front:** Compare the conclusions for $|f(x) - f(y)| \le C|x - y|^p$ when $p = 1$ versus when $p > 1$.

**Hint:** Check what bound is placed on the difference quotient $\left|\frac{f(x+h)-f(x)}{h}\right|$ in each case as $h \to 0$.

**Solution:**
**Answer:** 
1. For $p = 1$, the difference quotient is bounded by $C$, yielding $|f'(x)| \le C$ (Lipschitz, not necessarily constant).
2. For $p > 1$, the difference quotient is bounded by $C|h|^{p-1} \to 0$, forcing $f'(x) = 0$ (constant function).

---

## Card 16
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [limit-methods, L'Hopital-vs-definition]
- **Source:** lesson notes Section: Derivative Limit Identities

**Front:** Contrast using L'Hôpital's Rule versus adding and subtracting $f(a)$ when evaluating limits like $\lim_{h \to 0} \frac{f(a+2h)-f(a-h)}{h}$.

**Hint:** Consider whether you know the explicit formula for $f(x)$ in functional limit problems.

**Solution:**
**Answer:** 
1. L'Hôpital's rule requires knowing $f'(x)$ analytically and is prone to errors with shifted composite arguments.
2. Adding/subtracting $f(a)$ uses the derivative definition directly and works even when $f(x)$ is completely unknown.

---

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [integration-constant, boundary-condition]
- **Source:** lesson notes Common Mistakes & JEE Traps 3

**Front:** What is the most common error when integrating $f'(x)$ derived from a functional equation, and how is it avoided?

**Hint:** Think about what happens to constants of integration and boundary points like $x = 0$.

**Solution:**
**Answer:** 
1. Error: Dropping the integration constant $\lambda$ or assuming $f(0) = 0$ without proof.
2. Prevention: Always substitute $x = y = 0$ into the original functional equation first to determine $f(0)$ rigorously.

---

## Card 18
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [inequality-manipulation, sign-errors]
- **Source:** lesson notes Common Mistakes & JEE Traps 2

**Front:** Why must you be extremely careful when dividing or multiplying inequalities by $h$ while taking limits in derivative inequalities?

**Hint:** Recall how multiplying by negative numbers or variable step sizes affects inequality symbols.

**Solution:**
**Answer:** 
1. Dividing by negative $h$ or multiplying by $-1$ reverses inequality directions.
2. Always enforce $h > 0$ when building one-sided limit bounds to prevent reversing inequalities incorrectly.

---

## Card 19
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [geometry, tangent-line, derivative-geometric]
- **Source:** lesson notes introduction
- **Asset:** assets/derivative-tangent-slope.webp

**Front:** According to the geometric diagram accompanying the derivative introduction, what does the tangent line represent on a curve?

**Hint:** Look at the geometric meaning of instantaneous slope at a point.

**Solution:**
**Answer:** 
1. The tangent line captures the instantaneous rate of change and slope of the curve at that exact point.
2. It serves as the linear approximation of the curve in a microscopic neighborhood.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [practice, limit-derivative]
- **Source:** lesson notes Quick Check 1 rephrased

**Front:** Let $f$ be differentiable at $x = 3$ with $f'(3) = 4$. Evaluate $\lim_{h \to 0} \frac{f(3 + 2h) - f(3 - h)}{h}$.

**Hint:** Add and subtract $f(3)$ and split into two terms adjusted for $2h$ and $-h$.

**Solution:**
**Answer:** 
1. Rewrite as $\lim_{h \to 0} \left[ 2 \cdot \frac{f(3+2h)-f(3)}{2h} + \frac{f(3-h)-f(3)}{-h} \right]$.
2. Value = $2f'(3) + f'(3) = 3f'(3) = 3(4) = 12$.
