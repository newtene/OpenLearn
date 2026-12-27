# Graphs, Sign, Extremum, and Range of Quadratic Expressions

## Introduction

A quadratic expression $f(x) = ax^2 + bx + c$ (with $a, b, c \in \mathbb{R}$ and $a \neq 0$) is the simplest non-linear polynomial, yet it powers a huge share of JEE Algebra and Calculus problems. Whether you are testing if an expression stays strictly positive for all real $x$, finding the maximum height of a projectile, or determining the range of a rational function, you are really asking one geometric question: **where does the parabola sit relative to the $x$-axis, and where is its turning point?**

Think of the graph of $y = ax^2 + bx + c$ as a U-shaped (or inverted U-shaped) valley or hill. Knowing the direction it opens, the coordinates of its lowest or highest point (the vertex), and whether it crosses the $x$-axis lets you read off its sign and range almost instantly.

**Prerequisites:**
- Standard quadratic formula $x = \frac{-b \pm \sqrt{D}}{2a}$ and discriminant $D = b^2 - 4ac$
- Nature of roots ($D > 0$ real and distinct, $D = 0$ real and equal, $D < 0$ imaginary)
- Completing the square and basic interval notation

---

## 1. Graph of a Quadratic Expression (The Parabola)

![Graph of a concave-upward parabola y = ax^2 + bx + c showing the vertex, axis of symmetry, y-intercept, and x-intercepts.](assets/quadratic-key-values.webp)
*Figure: Key geometric features of a parabola y = ax^2 + bx + c (a > 0): vertex, axis of symmetry, y-intercept (0, c), and real roots as x-intercepts.*

### Intuition and Derivation

To see why every quadratic expression $y = f(x) = ax^2 + bx + c$ ($a \neq 0$) graphs as a parabola, we complete the square to isolate $x$ inside a single squared term:

$$
y = ax^2 + bx + c = a\left(x^2 + \frac{b}{a}x\right) + c
$$

Add and subtract $\frac{b^2}{4a^2}$ inside the parentheses:

$$
y = a\left(x^2 + \frac{b}{a}x + \frac{b^2}{4a^2}\right) + c - \frac{b^2}{4a}
$$

$$
y = a\left(x + \frac{b}{2a}\right)^2 - \frac{b^2 - 4ac}{4a}
$$

Substituting $D = b^2 - 4ac$, we obtain the **vertex form of the parabola**:

$$
\left(y + \frac{D}{4a}\right) = a\left(x + \frac{b}{2a}\right)^2
$$

From this equation, we can read off every geometric feature of the graph:

1. **Shape and Concavity:** Because $\left(x + \frac{b}{2a}\right)^2 \ge 0$ for all real $x$:
   - If $a > 0$, the parabola opens **concave upwards** (U-shape).
   - If $a < 0$, the parabola opens **concave downwards** (inverted U-shape).
2. **Vertex:** The squared term vanishes when $x = -\frac{b}{2a}$, which gives $y = -\frac{D}{4a}$. Thus, the **vertex** (turning point) is at:

$$
\text{Vertex} = \left(-\frac{b}{2a}, -\frac{D}{4a}\right)
$$

3. **Axis of Symmetry:** The vertical line $x = -\frac{b}{2a}$ divides the parabola into two symmetric halves.
4. **$y$-intercept:** Setting $x = 0$ gives $y = c$, so the parabola always crosses the $y$-axis at $(0, c)$.
5. **$x$-intercepts:** Setting $y = 0$ gives $ax^2 + bx + c = 0$. Therefore, the $x$-coordinates of the intersection points with the $x$-axis are the **real roots** of $f(x) = 0$. Depending on $D$, the parabola may cross the $x$-axis twice, touch it once, or miss it completely.

---

## 2. Sign of a Quadratic Expression

![Three upward-opening parabolas illustrating D > 0 (two x-intercepts), D = 0 (one tangent point on the x-axis), and D < 0 (entirely above the x-axis).](assets/quadratic-discriminant-cases.webp)
*Figure: Effect of the discriminant D on the position of an upward-opening parabola (a > 0) relative to the x-axis: D > 0 (two real roots), D = 0 (one repeated root), and D < 0 (no real roots, always positive).*

### Intuition and the Six Cases

The value of $f(x) = ax^2 + bx + c$ at any $x = x_0$ is simply the $y$-coordinate of the point on the parabola $y = ax^2 + bx + c$ at $x = x_0$.
- If the curve lies **above** the $x$-axis at $x_0$, then $f(x_0) > 0$.
- If the curve lies **on** the $x$-axis at $x_0$, then $f(x_0) = 0$.
- If the curve lies **below** the $x$-axis at $x_0$, then $f(x_0) < 0$.

Combining the two choices for $a$ ($a > 0$ or $a < 0$) with the three choices for $D$ ($D > 0$, $D = 0$, or $D < 0$) gives **six possible positions** of the parabola relative to the $x$-axis (where $\alpha < \beta$ denote real roots when they exist):

| Case | Coefficients & Discriminant | Nature of Roots | Graph Position Relative to $x$-axis | Sign Conclusions |
| :--- | :--- | :--- | :--- | :--- |
| **(i)** | $a > 0$, $D > 0$ | Real and distinct ($\alpha < \beta$) | Concave upward; crosses $x$-axis at $\alpha$ and $\beta$ | $f(x) > 0$ for $x \in (-\infty, \alpha) \cup (\beta, \infty)$; $f(x) < 0$ for $x \in (\alpha, \beta)$ |
| **(ii)** | $a > 0$, $D = 0$ | Real and equal ($\alpha = \beta$) | Concave upward; touches $x$-axis at $(\alpha, 0)$ | $f(x) > 0$ for all $x \in \mathbb{R} - \{\alpha\}$; $f(\alpha) = 0$ |
| **(iii)** | $a > 0$, $D < 0$ | Imaginary | Concave upward; lies completely above $x$-axis | $f(x) > 0$ for all $x \in \mathbb{R}$ |
| **(iv)** | $a < 0$, $D > 0$ | Real and distinct ($\alpha < \beta$) | Concave downward; crosses $x$-axis at $\alpha$ and $\beta$ | $f(x) < 0$ for $x \in (-\infty, \alpha) \cup (\beta, \infty)$; $f(x) > 0$ for $x \in (\alpha, \beta)$ |
| **(v)** | $a < 0$, $D = 0$ | Real and equal ($\alpha = \beta$) | Concave downward; touches $x$-axis at $(\alpha, 0)$ | $f(x) < 0$ for all $x \in \mathbb{R} - \{\alpha\}$; $f(\alpha) = 0$ |
| **(vi)** | $a < 0$, $D < 0$ | Imaginary | Concave downward; lies completely below $x$-axis | $f(x) < 0$ for all $x \in \mathbb{R}$ |

### Always-Positive and Always-Negative Quadratics

Cases **(iii)** and **(vi)** are among the most frequently tested facts in JEE Mathematics:
- **Always Positive:** $ax^2 + bx + c > 0$ for all $x \in \mathbb{R} \iff a > 0$ and $D < 0$.
- **Always Negative:** $ax^2 + bx + c < 0$ for all $x \in \mathbb{R} \iff a < 0$ and $D < 0$.
- **Non-Negative:** $ax^2 + bx + c \ge 0$ for all $x \in \mathbb{R} \iff a > 0$ and $D \le 0$.
- **Non-Positive:** $ax^2 + bx + c \le 0$ for all $x \in \mathbb{R} \iff a < 0$ and $D \le 0$.

### Example 1: Proving Sign Inequalities Using Always-Negative Quadratics (Easy)

**Problem:** If $a < 0$ and $ax^2 + bx + c = 0$ does not have any real roots, prove that:
1. $a - b + c < 0$
2. $9a + 3b + c < 0$

**Idea / Strategy:** Since $a < 0$ and the equation has no real roots ($D < 0$), the quadratic $f(x) = ax^2 + bx + c$ falls in Case (vi), meaning $f(x) < 0$ for every real $x$. Simply evaluate $f(x)$ at well-chosen values of $x$.

**Solution:**
Let $f(x) = ax^2 + bx + c$. Because $a < 0$ and $ax^2 + bx + c = 0$ has no real roots, we have $D = b^2 - 4ac < 0$.

By Case (vi) of the sign table, the parabola lies entirely below the $x$-axis:

$$
f(x) = ax^2 + bx + c < 0 \quad \text{for all } x \in \mathbb{R}
$$

1. Substitute $x = -1$:

$$
f(-1) = a(-1)^2 + b(-1) + c = a - b + c < 0
$$

2. Substitute $x = 3$:

$$
f(3) = a(3)^2 + b(3) + c = 9a + 3b + c < 0
$$

Both inequalities are proved.

---

### Example 2: Parameter Bounds for Rational Quadratic Inequalities (JEE Level)

**Problem:** Find the values of $m$ so that the inequality

$$
\left|\frac{x^2 + mx + 1}{x^2 + x + 1}\right| < 3
$$

holds for all $x \in \mathbb{R}$.

**Idea / Strategy:** Rewrite $|A| < 3$ as $-3 < A < 3$. Check the sign of the denominator $x^2 + x + 1$ first; since it is always positive, we can clear the denominator without flipping inequality signs and apply the always-positive quadratic condition ($a > 0, D < 0$) to both resulting inequalities.

**Solution:**
Using $|A| < b \iff -b < A < b$ (for $b > 0$), the given inequality is equivalent to:

$$
-3 < \frac{x^2 + mx + 1}{x^2 + x + 1} < 3
$$

First, examine the denominator $x^2 + x + 1$:

$$
x^2 + x + 1 = \left(x + \frac{1}{2}\right)^2 + \frac{3}{4} > 0 \quad \text{for all } x \in \mathbb{R}
$$

(Alternatively, leading coefficient $1 > 0$ and $D = 1^2 - 4(1)(1) = -3 < 0$.) Because the denominator is strictly positive everywhere, we can split the compound inequality into two cases and multiply both sides by $x^2 + x + 1$.

**Case I:** Upper bound $\frac{x^2 + mx + 1}{x^2 + x + 1} < 3$

$$
\frac{x^2 + mx + 1}{x^2 + x + 1} - 3 < 0 \implies \frac{(x^2 + mx + 1) - 3(x^2 + x + 1)}{x^2 + x + 1} < 0
$$

$$
\frac{-2x^2 + (m - 3)x - 2}{x^2 + x + 1} < 0
$$

Since $x^2 + x + 1 > 0$, the numerator must be negative for all $x \in \mathbb{R}$:

$$
-2x^2 + (m - 3)x - 2 < 0 \iff 2x^2 - (m - 3)x + 2 > 0
$$

For this quadratic to be always positive, its leading coefficient must be positive ($2 > 0$, already true) and its discriminant $D_1 < 0$:

$$
(m - 3)^2 - 4(2)(2) < 0 \implies (m - 3)^2 - 4^2 < 0
$$

$$
(m - 3 - 4)(m - 3 + 4) < 0 \implies (m - 7)(m + 1) < 0
$$

$$
m \in (-1, 7)
$$

**Case II:** Lower bound $-3 < \frac{x^2 + mx + 1}{x^2 + x + 1}$

$$
\frac{x^2 + mx + 1}{x^2 + x + 1} + 3 > 0 \implies \frac{(x^2 + mx + 1) + 3(x^2 + x + 1)}{x^2 + x + 1} > 0
$$

$$
\frac{4x^2 + (m + 3)x + 4}{x^2 + x + 1} > 0
$$

Since $x^2 + x + 1 > 0$, we need $4x^2 + (m + 3)x + 4 > 0$ for all $x \in \mathbb{R}$. The leading coefficient $4 > 0$, so we require $D_2 < 0$:

$$
(m + 3)^2 - 4(4)(4) < 0 \implies (m + 3)^2 - 8^2 < 0
$$

$$
(m + 3 - 8)(m + 3 + 8) < 0 \implies (m - 5)(m + 11) < 0
$$

$$
m \in (-11, 5)
$$

**Combining Case I and Case II:** Both conditions must hold simultaneously, so we take the intersection:

$$
m \in (-1, 7) \cap (-11, 5) = (-1, 5)
$$

---

## 3. Extremum and Range of a Quadratic Expression

### Unrestricted Domain ($x \in \mathbb{R}$)

From the vertex form $y = a\left(x + \frac{b}{2a}\right)^2 - \frac{D}{4a}$:
- If $a > 0$, then $a\left(x + \frac{b}{2a}\right)^2 \ge 0$, so the **minimum value** of $f(x)$ is $-\frac{D}{4a}$, attained at the vertex $x = -\frac{b}{2a}$. There is no finite maximum ($f(x) \to \infty$ as $x \to \pm\infty$). Thus:

$$
f(x) \in \left[-\frac{D}{4a}, \infty\right)
$$

- If $a < 0$, then $a\left(x + \frac{b}{2a}\right)^2 \le 0$, so the **maximum value** of $f(x)$ is $-\frac{D}{4a}$, attained at the vertex $x = -\frac{b}{2a}$. There is no finite minimum ($f(x) \to -\infty$ as $x \to \pm\infty$). Thus:

$$
f(x) \in \left(-\infty, -\frac{D}{4a}\right]
$$

### Range in a Restricted Domain ($x \in [x_1, x_2]$)

When $x$ is restricted to a closed interval $[x_1, x_2]$, check whether the vertex $x_v = -\frac{b}{2a}$ lies inside $[x_1, x_2]$:
1. **Vertex outside $[x_1, x_2]$** ($-\frac{b}{2a} \notin [x_1, x_2]$): The function is strictly monotonic on $[x_1, x_2]$, so the extrema occur at the endpoints:

$$
f(x) \in \left[\min\{f(x_1), f(x_2)\}, \max\{f(x_1), f(x_2)\}\right]
$$

2. **Vertex inside $[x_1, x_2]$** ($-\frac{b}{2a} \in [x_1, x_2]$): The vertex value $-\frac{D}{4a}$ must also be included among the candidates:

$$
f(x) \in \left[\min\left\{f(x_1), f(x_2), -\frac{D}{4a}\right\}, \max\left\{f(x_1), f(x_2), -\frac{D}{4a}\right\}\right]
$$

### Example 3: Minimum Value and Range of a Quadratic (Easy)

**Problem:** Find the maximum and minimum values of $f(x) = x^2 - 5x + 6$, and state its range for $x \in \mathbb{R}$.

**Idea / Strategy:** Identify $a, b, c$ and compute the discriminant $D = b^2 - 4ac$. Since $a > 0$, the parabola opens upward and attains its minimum at $x = -\frac{b}{2a}$.

**Solution:**
Here $a = 1 > 0$, $b = -5$, and $c = 6$.

Compute the discriminant:

$$
D = b^2 - 4ac = (-5)^2 - 4(1)(6) = 25 - 24 = 1
$$

Since $a = 1 > 0$, $f(x)$ has a **minimum value** at $x = -\frac{b}{2a} = -\frac{-5}{2(1)} = \frac{5}{2}$:

$$
f_{\min} = -\frac{D}{4a} = -\frac{1}{4(1)} = -\frac{1}{4}
$$

As $x \to \pm\infty$, $f(x) \to \infty$, so there is no finite maximum value.

Therefore, the range of $f(x)$ is:

$$
f(x) \in \left[-\frac{1}{4}, \infty\right)
$$

---

## 4. Range of Rational Quadratic Expressions

### Intuition and Method

To find the range of a rational expression of the form

$$
y = \frac{a_1 x^2 + b_1 x + c_1}{a_2 x^2 + b_2 x + c_2}, \quad x \in \mathbb{R}
$$

(where $a_2 x^2 + b_2 x + c_2 \neq 0$ for the valid domain of $x$), we ask: **for which real numbers $y$ does there exist at least one real $x$ satisfying the equation?**

Cross-multiplying rearranges the relation into a quadratic equation in $x$ whose coefficients depend on $y$:

$$
(a_2 y - a_1)x^2 + (b_2 y - b_1)x + (c_2 y - c_1) = 0
$$

1. **Check the leading coefficient:** If $a_2 y - a_1 = 0$ (i.e., $y = \frac{a_1}{a_2}$), the equation becomes **linear** in $x$, not quadratic! You must test $y = \frac{a_1}{a_2}$ separately to see if it yields a valid real $x$ in the domain.
2. **Apply $D \ge 0$ for $a_2 y - a_1 \neq 0$:** For $x$ to be real, the discriminant with respect to $x$ must satisfy $D \ge 0$. Solving this inequality in $y$ gives the candidate range.
3. **Check for common factors:** If the numerator and denominator share a common linear factor $(x - r)$ for a specific parameter value, $x = r$ is excluded from the domain, which creates a "hole" in the graph and can remove a $y$-value from the range.

### Example 4: Range of a Rational Expression with Leading-Coefficient Check (Medium)

**Problem:** Find the range of the rational expression

$$
y = \frac{x^2 + x + 1}{x^2 + 1}
$$

if $x$ is real.

**Idea / Strategy:** Note that $x^2 + 1 > 0$ for all $x \in \mathbb{R}$. Cross-multiply to form a quadratic in $x$, handle the special case $y = 1$ (where the $x^2$ term vanishes), and use $D \ge 0$ for $y \neq 1$.

**Solution:**
Since $x^2 + 1 \neq 0$ for all $x \in \mathbb{R}$, we can cross-multiply:

$$
y(x^2 + 1) = x^2 + x + 1 \implies (y - 1)x^2 - x + (y - 1) = 0 \quad \text{...(i)}
$$

**Case I:** $y \neq 1$

Equation (i) is a quadratic in $x$. Since $x$ is real, its discriminant must satisfy $D \ge 0$:

$$
(-1)^2 - 4(y - 1)(y - 1) \ge 0 \implies 1 - 4(y - 1)^2 \ge 0
$$

$$
(y - 1)^2 \le \frac{1}{4} \implies -\frac{1}{2} \le y - 1 \le \frac{1}{2}
$$

$$
\frac{1}{2} \le y \le \frac{3}{2}
$$

Thus, for $y \neq 1$, we get $y \in \left[\frac{1}{2}, \frac{3}{2}\right] - \{1\}$.

**Case II:** $y = 1$

Substituting $y = 1$ into equation (i) gives:

$$
0 \cdot x^2 - x + 0 = 0 \implies -x = 0 \implies x = 0
$$

Since $x = 0$ is a valid real number, $y = 1$ is indeed attained.

Combining Case I and Case II, the range of $y$ is:

$$
y \in \left[\frac{1}{2}, \frac{3}{2}\right]
$$

---

### Example 5: Least Value of a Rational Quadratic Expression (Medium)

**Problem:** Find the least value of

$$
y = \frac{6x^2 - 22x + 21}{5x^2 - 18x + 17}
$$

for real $x$.

**Idea / Strategy:** Verify that the denominator has no real roots so the expression is defined for all $x \in \mathbb{R}$. Cross-multiply, apply $D \ge 0$, and also verify the value where the $x^2$ coefficient vanishes.

**Solution:**
First, check the denominator $5x^2 - 18x + 17$: its discriminant is $(-18)^2 - 4(5)(17) = 324 - 340 = -16 < 0$, and its leading coefficient is $5 > 0$, so $5x^2 - 18x + 17 > 0$ for all $x \in \mathbb{R}$.

Cross-multiplying $y = \frac{6x^2 - 22x + 21}{5x^2 - 18x + 17}$ gives:

$$
(6 - 5y)x^2 - 2(11 - 9y)x + (21 - 17y) = 0
$$

If $y = \frac{6}{5}$, the equation becomes $-2\left(11 - \frac{54}{5}\right)x + \left(21 - \frac{102}{5}\right) = 0 \implies -\frac{2}{5}x + \frac{3}{5} = 0 \implies x = \frac{3}{2} \in \mathbb{R}$, so $y = \frac{6}{5}$ is attained.

For $y \neq \frac{6}{5}$, $x \in \mathbb{R}$ requires $D \ge 0$:

$$
4(11 - 9y)^2 - 4(6 - 5y)(21 - 17y) \ge 0
$$

Divide by $4$ and expand:

$$
(121 - 198y + 81y^2) - (126 - 102y - 105y + 85y^2) \ge 0
$$

$$
(121 - 198y + 81y^2) - (126 - 207y + 85y^2) \ge 0
$$

$$
-4y^2 + 9y - 5 \ge 0 \implies 4y^2 - 9y + 5 \le 0
$$

Factoring the quadratic in $y$:

$$
4(y - 1)\left(y - \frac{5}{4}\right) \le 0 \implies y \in \left[1, \frac{5}{4}\right]
$$

Note that $\frac{6}{5} = 1.2$ already lies inside $[1, 1.25]$. Therefore, the complete range is $\left[1, \frac{5}{4}\right]$, and the **least value** is $1$.

---

### Example 6: Condition for a Rational Quadratic to Take All Real Values (JEE Level)

**Problem:** Find the values of $a$ for which the expression

$$y = \frac{ax^2 + 3x - 4}{3x - 4x^2 + a}$$

assumes all real values for real values of $x$.

**Idea / Strategy:** Cross-multiply to get a quadratic in $x$, enforce $D_x \ge 0$ for all $y \in \mathbb{R}$ (which gives a quadratic in $y$ that must be always non-negative), and **critically check the boundary values** of $a$ for common factors between the numerator and denominator that would exclude a value of $y$.

**Solution:**
Let $y = \frac{ax^2 + 3x - 4}{3x - 4x^2 + a}$. Cross-multiplying:

$$
y(3x - 4x^2 + a) = ax^2 + 3x - 4
$$

$$
(a + 4y)x^2 + 3(1 - y)x - (4 + ay) = 0
$$

For $x$ to be real, we require $D_x \ge 0$ for all $y \in \mathbb{R}$:

$$
9(1 - y)^2 + 4(a + 4y)(4 + ay) \ge 0
$$

Expand both terms:

$$
9(1 - 2y + y^2) + 4(4a + a^2y + 16y + 4ay^2) \ge 0
$$

$$
(9 + 16a)y^2 + (4a^2 + 46)y + (9 + 16a) \ge 0 \quad \text{for all } y \in \mathbb{R}
$$

For a quadratic in $y$ to be $\ge 0$ for all $y \in \mathbb{R}$, its leading coefficient must be positive (note that $9 + 16a = 0$ would leave $4a^2 + 46 \neq 0$, a linear expression in $y$ that cannot stay $\ge 0$ for all $y$) and its discriminant $D_y \le 0$:

1. **Leading coefficient condition:**

$$
9 + 16a > 0 \implies a > -\frac{9}{16}
$$

2. **Discriminant condition ($D_y \le 0$):**

$$
(4a^2 + 46)^2 - 4(9 + 16a)(9 + 16a) \le 0
$$

Use $A^2 - B^2 = (A - B)(A + B)$ with $A = 4a^2 + 46$ and $B = 2(9 + 16a) = 18 + 32a$:

$$
(4a^2 + 46 - 18 - 32a)(4a^2 + 46 + 18 + 32a) \le 0
$$

$$
(4a^2 - 32a + 28)(4a^2 + 32a + 64) \le 0
$$

$$
16(a^2 - 8a + 7)(a^2 + 8a + 16) \le 0
$$

$$
16(a - 1)(a - 7)(a + 4)^2 \le 0
$$

Since $(a + 4)^2 \ge 0$ for all $a$, this gives $1 \le a \le 7$ (along with $a = -4$, which fails $9 + 16a > 0$).

Taking the intersection with $a > -\frac{9}{16}$ gives $a \in [1, 2]$.

**Checking the boundary values of $a$ for common factors:**

- **For $a = 1$:**

$$
y = \frac{x^2 + 3x - 4}{3x - 4x^2 + 1} = \frac{(x - 1)(x + 4)}{-(x - 1)(4x + 1)}
$$

Because $x = 1$ makes the denominator zero, $x \neq 1$, so we can cancel $(x - 1)$ to get $y = -\frac{x + 4}{4x + 1}$ for $x \neq 1$. Notice that $-\frac{x + 4}{4x + 1} = -1 \implies x + 4 = 4x + 1 \implies x = 1$, which is not in the domain. Thus, $y \neq -1$, so $a = 1$ is **not possible**.

- **For $a = 7$:**

$$
y = \frac{7x^2 + 3x - 4}{3x - 4x^2 + 7} = \frac{(7x - 4)(x + 1)}{(7 - 4x)(x + 1)}
$$

Because $x = -1$ makes the denominator zero, $x \neq -1$, so $y = \frac{7x - 4}{7 - 4x}$ for $x \neq -1$. Setting $\frac{7x - 4}{7 - 4x} = -1$ gives $7x - 4 = 4x - 7 \implies x = -1$, which is excluded from the domain. Thus, $y \neq -1$, so $a = 7$ is **also not possible**.

Therefore, $y$ assumes all real values for real $x$ when:

$$
a \in (1, 7)
$$

---

## Quick Formula Summary

| Concept | Formula / Condition | Condition / Domain |
| :--- | :--- | :--- |
| **Vertex Form of Parabola** | $\left(y + \frac{D}{4a}\right) = a\left(x + \frac{b}{2a}\right)^2$ | $a \neq 0$, $D = b^2 - 4ac$ |
| **Vertex & Axis of Symmetry** | $\text{Vertex} = \left(-\frac{b}{2a}, -\frac{D}{4a}\right)$, Axis: $x = -\frac{b}{2a}$ | $a \neq 0$ |
| **Intercepts** | $y$-intercept: $(0, c)$; $x$-intercepts: real roots of $f(x) = 0$ | Real roots exist iff $D \ge 0$ |
| **Always Positive Quadratic** | $ax^2 + bx + c > 0 \ \forall x \in \mathbb{R}$ | $a > 0$ and $D < 0$ |
| **Always Negative Quadratic** | $ax^2 + bx + c < 0 \ \forall x \in \mathbb{R}$ | $a < 0$ and $D < 0$ |
| **Unrestricted Range ($a > 0$)** | $f_{\min} = -\frac{D}{4a}$ at $x = -\frac{b}{2a}$; Range $\left[-\frac{D}{4a}, \infty\right)$ | $x \in \mathbb{R}$ |
| **Unrestricted Range ($a < 0$)** | $f_{\max} = -\frac{D}{4a}$ at $x = -\frac{b}{2a}$; Range $\left(-\infty, -\frac{D}{4a}\right]$ | $x \in \mathbb{R}$ |
| **Restricted Range ($x \in [x_1, x_2]$)** | Compare $f(x_1), f(x_2)$ (and $-\frac{D}{4a}$ if $-\frac{b}{2a} \in [x_1, x_2]$) | Closed interval $[x_1, x_2]$ |

---

## Common Mistakes and JEE Traps

1. **Forgetting to check $a > 0$ (or $a < 0$) when forcing a quadratic to be always positive or negative:**
   - **Wrong:** Checking only $D < 0$ for $ax^2 + bx + c > 0$.
   - **Right:** Both $a > 0$ AND $D < 0$ are required. If $a < 0$ and $D < 0$, the quadratic is always *negative*, not positive.

2. **Ignoring the leading coefficient vanishing in rational quadratics:**
   - **Wrong:** Cross-multiplying $y = \frac{a_1 x^2 + b_1 x + c_1}{a_2 x^2 + b_2 x + c_2}$ and blindly applying $D \ge 0$ without checking $y = \frac{a_1}{a_2}$.
   - **Right:** When $a_2 y - a_1 = 0$, the equation in $x$ is linear, not quadratic. Always substitute $y = \frac{a_1}{a_2}$ separately to see if a real $x$ in the domain exists (as in Example 4 with $y = 1$).

3. **Skipping boundary common-factor checks in "all real values" problems:**
   - **Wrong:** Concluding $a \in [1, 2]$ in Example 6 directly from $D_y \le 0$.
   - **Right:** At the boundary values $a = 1$ and $a = 7$, the numerator and denominator share a linear factor, which cancels and creates a hole at $y = -1$. Always test boundary values of the parameter by substituting them back into the original rational expression.

---

## Quick Check (Try It Yourself)

### Question 1
Find the range of $f(x) = -2x^2 + 4x + 1$ for $x \in \mathbb{R}$.

<details>
<summary>Show Answer & Explanation</summary>

Here $a = -2 < 0$, $b = 4$, and $c = 1$.

$$D = b^2 - 4ac = 4^2 - 4(-2)(1) = 16 + 8 = 24$$

Since $a < 0$, the parabola opens downward and attains its maximum value at $x = -\frac{b}{2a} = -\frac{4}{2(-2)} = 1$:

$$f_{\max} = -\frac{D}{4a} = -\frac{24}{4(-2)} = 3$$

Therefore, the range is $(-\infty, 3]$.

</details>

### Question 2
For what values of $k$ is the quadratic expression $kx^2 + 2(k + 1)x + (9k + 4)$ strictly negative for all $x \in \mathbb{R}$?

<details>
<summary>Show Answer & Explanation</summary>

For $kx^2 + 2(k + 1)x + (9k + 4) < 0$ for all $x \in \mathbb{R}$, we require:
1. $k < 0$
2. $D < 0$:

$$4(k + 1)^2 - 4k(9k + 4) < 0 \implies (k^2 + 2k + 1) - (9k^2 + 4k) < 0$$

$$-8k^2 - 2k + 1 < 0 \implies 8k^2 + 2k - 1 > 0 \implies (4k - 1)(2k + 1) > 0$$

This gives $k \in \left(-\infty, -\frac{1}{2}\right) \cup \left(\frac{1}{4}, \infty\right)$.

Intersecting with $k < 0$, we get $k \in \left(-\infty, -\frac{1}{2}\right)$.

</details>

### Question 3
Find the range of $f(x) = x^2 - 4x + 5$ on the restricted domain $x \in [3, 4]$.

<details>
<summary>Show Answer & Explanation</summary>

Here $a = 1 > 0$ and the vertex is at $x_v = -\frac{b}{2a} = -\frac{-4}{2(1)} = 2$.

Since $2 \notin [3, 4]$, $f(x)$ is strictly increasing on $[3, 4]$:

$$f(3) = 3^2 - 4(3) + 5 = 2$$

$$f(5) = 5^2 - 4(5) + 5 = 10$$

Therefore, the range on $[3, 4]$ is $[5, 6]$.

</details>

