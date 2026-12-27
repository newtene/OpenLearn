## Introduction

Suppose you are given a quadratic equation with a parameter, such as $x^2 - (m - 3)x + m = 0$, and asked: *For what values of $m$ are both roots greater than $2$?*

![Graph of a quadratic function y = ax^2 + bx + c with a > 0 showing real roots, vertex, y-intercept, and axis of symmetry](assets/quadratic-key-values.webp)
*Figure: Key features of an upward-opening parabola y = ax^2 + bx + c (a > 0): real roots on the x-axis, turning point (vertex), and axis of symmetry.*

If you try to solve this by computing the roots directly with the quadratic formula, you immediately run into square roots like $\sqrt{(m - 3)^2 - 4m}$, turning a clean question into messy radical inequalities. **Location of roots** lets you bypass solving for the roots altogether. Instead, you use the **geometry of the parabola** $y = f(x) = ax^2 + bx + c$ to translate root-position requirements into simple algebraic inequalities involving the discriminant $D$, the function values at boundary points, and the vertex.

Think of the parabola $y = ax^2 + bx + c$ ($a > 0$) as a U-shaped valley dipping toward sea level ($y = 0$). Even without knowing the exact coordinates where the valley crosses sea level, you can tell whether both crossings lie to the right of a marker $x_0$ just by checking three things: whether the valley actually dips down to sea level ($D \ge 0$), whether the ground at $x_0$ is above sea level ($f(x_0) > 0$), and whether the lowest point of the valley lies to the right of $x_0$ ($-\frac{b}{2a} > x_0$).

Before we begin, make sure you are comfortable with these foundational facts for $f(x) = ax^2 + bx + c$ ($a, b, c \in \mathbb{R}$, $a \ne 0$):
- **Discriminant:** $D = b^2 - 4ac$. Real roots exist if and only if $D \ge 0$ (distinct if $D > 0$, equal if $D = 0$).
- **Vertex and Axis of Symmetry:** The parabola's vertex is at $\left(-\frac{b}{2a}, -\frac{D}{4a}\right)$, and its axis of symmetry is the vertical line $x = -\frac{b}{2a}$.
- **Concavity:** When $a > 0$, the parabola opens **upwards**. (If a problem gives $a < 0$, you can multiply the entire equation $f(x) = 0$ by $-1$ first so that $a > 0$ always holds.)

```mermaid
flowchart TD
    A["Rewrite f(x) = ax^2 + bx + c = 0 with a > 0"] --> B{"Where are the roots relative to x0 or (x1, x2)?"}
    B -->|"Both > x0"| C["D >= 0, f(x0) > 0, -b/(2a) > x0"]
    B -->|"Both < x0"| D["D >= 0, f(x0) > 0, -b/(2a) < x0"]
    B -->|"x0 between roots"| E["f(x0) < 0 only"]
    B -->|"Both inside (x1, x2)"| F["D > 0 (or >= 0), f(x1) > 0, f(x2) > 0, x1 < -b/(2a) < x2"]
    B -->|"Exactly one in (x1, x2)"| G["f(x1) * f(x2) < 0, plus check endpoints"]
```

---

## Case 1: Both Roots Greater Than a Number $x_0$ ($\alpha, \beta > x_0$)

Consider $f(x) = ax^2 + bx + c$ with $a > 0$, and let $\alpha, \beta$ be its real roots ($\alpha \le \beta$). We want both roots to lie strictly to the right of a given real number $x_0$.

Because $a > 0$, the parabola opens upwards. For both $x$-intercepts $\alpha$ and $\beta$ to sit to the right of $x_0$, three geometric facts must hold simultaneously:

1. **Real roots must exist:** The parabola must touch or cross the $x$-axis, so

$$
D = b^2 - 4ac \ge 0
$$

2. **The parabola must be above the $x$-axis at $x_0$:** Since both roots are to the right of $x_0$ and $a > 0$, the curve has already risen above the $x$-axis at $x = x_0$, so

$$
f(x_0) > 0
$$

3. **The vertex must lie to the right of $x_0$:** Notice that $D \ge 0$ and $f(x_0) > 0$ alone are **not enough** a parabola with both roots *less* than $x_0$ also satisfies $D \ge 0$ and $f(x_0) > 0$! To ensure the roots are on the right side of $x_0$, the axis of symmetry (and vertex) must be to the right of $x_0$:

$$
-\frac{b}{2a} > x_0
$$

All three conditions together are both necessary and sufficient for $\alpha, \beta > x_0$.

### Example 1: Both Roots Positive in $x^2 - (m - 3)x + m = 0$

Find all real values of $m$ for which both roots of $x^2 - (m - 3)x + m = 0$ are positive.

**Idea / Strategy:** "Both roots are positive" means both roots are strictly greater than $x_0 = 0$. Here $a = 1 > 0$, so we apply the three conditions of Case 1 with $x_0 = 0$.

1. **Condition I ($D \ge 0$):**

$$
D = (m - 3)^2 - 4(1)(m) \ge 0
$$

$$
m^2 - 6m + 9 - 4m \ge 0 \implies m^2 - 10m + 9 \ge 0
$$

$$
(m - 1)(m - 9) \ge 0 \implies m \in (-\infty, 1] \cup [9, \infty)
$$

2. **Condition II ($f(0) > 0$):**

$$
f(0) = 0^2 - (m - 3)(0) + m = m > 0
$$

3. **Condition III ($-\frac{b}{2a} > 0$):**

$$
-\frac{-(m - 3)}{2(1)} = \frac{m - 3}{2} > 0 \implies m > 3
$$

Taking the intersection of $m \in (-\infty, 1] \cup [9, \infty)$, $m > 0$, and $m > 3$, we get:

$$
m \in [9, \infty)
$$

### Example 2: Both Roots Greater Than $2$ in $x^2 - (m - 3)x + m = 0$

Find all real values of $m$ for which both roots of $x^2 - (m - 3)x + m = 0$ are greater than $2$.

**Idea / Strategy:** Apply Case 1 with $x_0 = 2$ and $a = 1 > 0$. We already computed $D \ge 0$ in Example 1.

1. **Condition I ($D \ge 0$):**

$$
(m - 1)(m - 9) \ge 0 \implies m \in (-\infty, 1] \cup [9, \infty)
$$

2. **Condition II ($f(2) > 0$):**

$$
f(2) = 2^2 - (m - 3)(2) + m > 0
$$

$$
4 - 2m + 6 + m > 0 \implies 10 - m > 0 \implies m < 10
$$

3. **Condition III ($-\frac{b}{2a} > 2$):**

$$
\frac{m - 3}{2} > 2 \implies m - 3 > 4 \implies m > 7
$$

Taking the intersection of $m \in (-\infty, 1] \cup [9, \infty)$, $m < 10$, and $m > 7$:

$$
m \in [9, 10)
$$

---

## Case 2: Both Roots Less Than a Number $x_0$ ($\alpha, \beta < x_0$)

This case is the exact mirror image of Case 1. For an upward-opening parabola ($a > 0$), both roots $\alpha$ and $\beta$ lie strictly to the left of $x_0$ if and only if:

1. **Real roots exist:**

$$
D = b^2 - 4ac \ge 0
$$

2. **The parabola is above the $x$-axis at $x_0$:**

$$
f(x_0) > 0
$$

3. **The vertex lies to the left of $x_0$:**

$$
-\frac{b}{2a} < x_0
$$

Notice that the only difference between Case 1 ($\alpha, \beta > x_0$) and Case 2 ($\alpha, \beta < x_0$) is the direction of the inequality on the vertex $x$-coordinate $-\frac{b}{2a}$.

---

## Case 3: A Number $x_0$ Lies Between the Two Roots ($\alpha < x_0 < \beta$)

When $x_0$ lies strictly between the two roots $\alpha$ and $\beta$ of $f(x) = ax^2 + bx + c = 0$ ($a > 0$), only **one** condition is needed:

$$
f(x_0) < 0
$$

Why do we not need to check $D > 0$ or the vertex position? Because $a > 0$ guarantees that $f(x) \to +\infty$ as $x \to -\infty$ and as $x \to +\infty$. Since the quadratic polynomial is continuous everywhere, if $f(x_0) < 0$ at some point $x_0$, the graph must cross the $x$-axis once to the left of $x_0$ and once to the right of $x_0$. That automatically forces $D > 0$ and $\alpha < x_0 < \beta$.

**Two-point extension ($\alpha < x_1 < x_2 < \beta$):** If one root is smaller than $x_1$ and the other root is larger than $x_2$ (with $x_1 < x_2$), then both $x_1$ and $x_2$ lie in the valley between $\alpha$ and $\beta$, so the necessary and sufficient conditions are simply:

$$
f(x_1) < 0 \quad \text{and} \quad f(x_2) < 0
$$

### Example 3: One Root Positive and One Root Negative in $x^2 - (m - 3)x + m = 0$

Find all real values of $m$ for which one root of $x^2 - (m - 3)x + m = 0$ is positive and the other is negative.

**Idea / Strategy:** "One root positive and one root negative" means $0$ lies strictly between the two roots ($\alpha < 0 < \beta$). With $a = 1 > 0$, Case 3 requires only $f(0) < 0$.

$$
f(0) = 0^2 - (m - 3)(0) + m = m < 0
$$

Therefore:

$$
m \in (-\infty, 0)
$$

### Example 4: Roots Equal in Magnitude and Opposite in Sign in $x^2 - (m - 3)x + m = 0$

Find all real values of $m$ for which the roots of $x^2 - (m - 3)x + m = 0$ are equal in magnitude and opposite in sign.

**Idea / Strategy:** Non-zero real roots that are equal in magnitude and opposite in sign satisfy $\alpha + \beta = 0$ and $\alpha < 0 < \beta$ (so $f(0) < 0$).

1. **Sum of roots equals zero:**

$$
\alpha + \beta = m - 3 = 0 \implies m = 3
$$

2. **Opposite signs ($f(0) < 0$):**

$$
f(0) = m < 0
$$

Since $m = 3$ and $m < 0$ cannot hold simultaneously, there is no such value of $m$:

$$
m \in \phi
$$

(Indeed, at $m = 3$, the equation becomes $x^2 + 3 = 0$, which has imaginary roots.)

### Example 5: One Root Exceeds $2$ and the Other Is Less Than $2$

Find the values of $k$ for which one root of the equation $x^2 - (k + 1)x + k^2 + k - 8 = 0$ exceeds $2$ and the other is less than $2$.

**Idea / Strategy:** Here $x_0 = 2$ lies strictly between the two roots ($\alpha < 2 < \beta$), and $a = 1 > 0$. By Case 3, we only need $f(2) < 0$.

$$
f(2) = 2^2 - (k + 1)(2) + k^2 + k - 8 < 0
$$

$$
4 - 2k - 2 + k^2 + k - 8 < 0
$$

$$
k^2 - k - 6 < 0
$$

$$
(k - 3)(k + 2) < 0
$$

Using the sign chart on $(k - 3)(k + 2) < 0$, $k$ lies between $-2$ and $3$:

$$
k \in (-2, 3)
$$

### Example 6: One Root Less Than $1$ and the Other Greater Than $2$

If $\alpha, \beta$ are the roots of the quadratic equation $x^2 - 2p(x - 4) - 15 = 0$, find the set of values of $p$ for which one root is less than $1$ and the other root is greater than $2$.

**Idea / Strategy:** Let $f(x) = x^2 - 2p(x - 4) - 15$. Since $a = 1 > 0$ and we need $\alpha < 1 < 2 < \beta$, both $1$ and $2$ must lie below the $x$-axis on the parabola. Thus we require $f(1) < 0$ and $f(2) < 0$.

1. **Condition I ($f(1) < 0$):**

$$
1^2 - 2p(1 - 4) - 15 < 0
$$

$$
1 + 6p - 15 < 0 \implies 6p < 14 \implies p < \frac{7}{3}
$$

2. **Condition II ($f(2) < 0$):**

$$
2^2 - 2p(2 - 4) - 15 < 0
$$

$$
4 + 4p - 15 < 0 \implies 4p < 11 \implies p < \frac{11}{4}
$$

Taking the intersection of $p < \frac{7}{3}$ and $p < \frac{11}{4}$ (since $\frac{7}{3} \approx 2.33 < \frac{11}{4} = 2.75$):

$$
p \in \left(-\infty, \frac{7}{3}\right)
$$

### Example 7: One Root Greater Than $2$ and the Other Smaller Than $1$ in $x^2 - (m - 3)x + m = 0$

Find all real values of $m$ for which one root of $x^2 - (m - 3)x + m = 0$ is greater than $2$ and the other is smaller than $1$.

**Idea / Strategy:** Here $\alpha < 1 < 2 < \beta$ with $a = 1 > 0$, so we require both $f(1) < 0$ and $f(2) < 0$.

1. **Condition I ($f(1) < 0$):**

$$
f(1) = 1^2 - (m - 3)(1) + m = 1 - m + 3 + m = 4 < 0
$$

Since $4 < 0$ is impossible, no value of $m$ satisfies Condition I ($m \in \phi$).

2. **Condition II ($f(2) < 0$):**

$$
f(2) = 4 - 2(m - 3) + m = 10 - m < 0 \implies m > 10
$$

Taking the intersection of $m \in \phi$ and $m > 10$:

$$
m \in \phi
$$

---

## Case 4: Both Roots Lie Inside an Open Interval $(x_1, x_2)$ ($x_1 < \alpha < \beta < x_2$)

Now suppose we want both roots $\alpha$ and $\beta$ ($\alpha < \beta$) of $f(x) = ax^2 + bx + c = 0$ ($a > 0$) to lie strictly inside the open interval $(x_1, x_2)$.

Geometrically, the parabola must dip below the $x$-axis somewhere inside $(x_1, x_2)$ while staying above the $x$-axis at both endpoints $x_1$ and $x_2$. That requires **four** conditions:

1. **Real (distinct) roots exist:**

$$
D = b^2 - 4ac > 0
$$

(Use $D \ge 0$ if equal roots $\alpha = \beta$ inside $(x_1, x_2)$ are also permitted.)

2. **The parabola is above the $x$-axis at $x_1$:**

$$
f(x_1) > 0
$$

3. **The parabola is above the $x$-axis at $x_2$:**

$$
f(x_2) > 0
$$

4. **The vertex lies strictly between $x_1$ and $x_2$:**

$$
x_1 < -\frac{b}{2a} < x_2
$$

Why is condition 4 essential? Because if $f(x_1) > 0$, $f(x_2) > 0$, and $D > 0$, both roots could still lie to the left of $x_1$ or both to the right of $x_2$. Restricting the vertex $-\frac{b}{2a}$ to $(x_1, x_2)$ traps both roots inside $(x_1, x_2)$.

### Example 8: Both Roots Lying in $(1, 2)$ for $x^2 - (m - 3)x + m = 0$

Find all real values of $m$ for which both roots of $x^2 - (m - 3)x + m = 0$ lie in the interval $(1, 2)$.

**Idea / Strategy:** Apply all four conditions of Case 4 with $x_1 = 1$, $x_2 = 2$, and $a = 1 > 0$.

1. **Condition I ($D \ge 0$):**

$$
(m - 3)^2 - 4m \ge 0 \implies m \in (-\infty, 1] \cup [9, \infty)
$$

2. **Condition II ($f(1) > 0$):**

$$
f(1) = 1 - (m - 3) + m = 4 > 0
$$

This holds for all $m \in \mathbb{R}$.

3. **Condition III ($f(2) > 0$):**

$$
f(2) = 4 - 2(m - 3) + m = 10 - m > 0 \implies m < 10
$$

4. **Condition IV ($1 < -\frac{b}{2a} < 2$):**

$$
1 < \frac{m - 3}{2} < 2
$$

Multiply through by $2$:

$$
2 < m - 3 < 4 \implies 5 < m < 7
$$

Now intersect all four conditions: $(-\infty, 1] \cup [9, \infty)$ has **no overlap** with $(5, 7)$. Therefore:

$$
m \in \phi
$$

---

## Case 5: Exactly One Root Lies in an Open Interval $(x_1, x_2)$

Suppose we want **exactly one** root of $f(x) = ax^2 + bx + c = 0$ to lie in the open interval $(x_1, x_2)$ meaning either $x_1 < \alpha < x_2 < \beta$ or $\alpha < x_1 < \beta < x_2$.

In either configuration, one endpoint of $(x_1, x_2)$ is inside the valley (negative $f$-value) and the other endpoint is outside the valley (positive $f$-value). So their product must be negative:

$$
f(x_1) \cdot f(x_2) < 0
$$

**Critical edge-case check (check endpoints!):** What if $f(x_1) = 0$ or $f(x_2) = 0$?
If one root lands *on* an endpoint (say $\alpha = x_1$), then $f(x_1) \cdot f(x_2) = 0$, which is not $< 0$ yet the *other* root $\beta$ might still lie strictly inside $(x_1, x_2)$! That would still give **exactly one root** in $(x_1, x_2)$. On the other hand, if $\alpha = x_1$ and $\beta$ lies outside $(x_1, x_2)$, then *zero* roots lie in $(x_1, x_2)$. Therefore, **always check the boundary values where $f(x_1) = 0$ and $f(x_2) = 0$ separately**.

### Example 9: Exactly One Root in $(0, 3)$ for $x^2 - (a + 1)x + 2a = 0$

Find all possible values of $a$ for which exactly one root of $x^2 - (a + 1)x + 2a = 0$ lies in the interval $(0, 3)$.

**Idea / Strategy:** First solve $f(0) \cdot f(3) < 0$, then separately test the endpoint values of $a$ that make $f(0) = 0$ or $f(3) = 0$.

1. **Main condition ($f(0) \cdot f(3) < 0$):**

Compute $f(0)$ and $f(3)$:

$$
f(0) = 2a, \qquad f(3) = 9 - 3(a + 1) + 2a = 6 - a
$$

So:

$$
2a(6 - a) < 0 \implies a(a - 6) > 0 \implies a < 0 \text{ or } a > 6
$$

2. **Check endpoints ($f(0) = 0$ and $f(3) = 0$):**

- **At $a = 0$:** The equation becomes $x^2 - x = 0 \implies x(x - 1) = 0$, so the roots are $x = 0$ and $x = 1$. Since $0 \notin (0, 3)$ and $1 \in (0, 3)$, **exactly one root** lies in $(0, 3)$. Thus $a = 0$ is **included**.
- **At $a = 6$:** The equation becomes $x^2 - 7x + 12 = 0 \implies (x - 3)(x - 4) = 0$, so the roots are $x = 3$ and $x = 4$. Neither $3$ nor $4$ lies in $(0, 3)$. Thus $a = 6$ is **excluded**.

Combining both steps, the complete solution set is:

$$
a \in (-\infty, 0] \cup (6, \infty)
$$

---

## Quick Formula Summary

Assume $f(x) = ax^2 + bx + c$ with $a > 0$, real roots $\alpha, \beta$ ($\alpha < \beta$), and discriminant $D = b^2 - 4ac$.

| Concept | Formula / Conditions | Condition / Domain |
| :--- | :--- | :--- |
| Both roots $> x_0$ ($\alpha, \beta > x_0$) | $D \ge 0$, $f(x_0) > 0$, $-\frac{b}{2a} > x_0$ | $a > 0$ (multiply by $-1$ if $a < 0$) |
| Both roots $< x_0$ ($\alpha, \beta < x_0$) | $D \ge 0$, $f(x_0) > 0$, $-\frac{b}{2a} < x_0$ | $a > 0$ (multiply by $-1$ if $a < 0$) |
| $x_0$ between roots ($\alpha < x_0 < \beta$) | $f(x_0) < 0$ | $a > 0$ ($D > 0$ is automatic) |
| Both roots in $(x_1, x_2)$ ($x_1 < \alpha < \beta < x_2$) | $D > 0$, $f(x_1) > 0$, $f(x_2) > 0$, $x_1 < -\frac{b}{2a} < x_2$ | $a > 0$ (use $D \ge 0$ if $\alpha = \beta$ allowed) |
| Exactly one root in $(x_1, x_2)$ | $f(x_1) \cdot f(x_2) < 0$ | Also check $f(x_1) = 0$ and $f(x_2) = 0$ separately |

---

## Common Mistakes and JEE Traps

| Trap | Wrong Approach | Right Approach |
| :--- | :--- | :--- |
| Forgetting the vertex condition in Case 1 or Case 2 | Checking only $D \ge 0$ and $f(x_0) > 0$ for $\alpha, \beta > x_0$ | Always include $-\frac{b}{2a} > x_0$ (for $> x_0$) or $-\frac{b}{2a} < x_0$ (for $< x_0$), otherwise roots on the wrong side of $x_0$ also satisfy $f(x_0) > 0$. |
| Applying $f(x_0) < 0$ when $a < 0$ | Using $f(x_0) < 0$ for $\alpha < x_0 < \beta$ without checking the sign of $a$ | Always make $a > 0$ first (multiply the equation by $-1$ if $a < 0$), or use $a \cdot f(x_0) < 0$. |
| Skipping endpoint checks in Case 5 | Writing only $f(x_1) \cdot f(x_2) < 0$ for "exactly one root in $(x_1, x_2)$" | Test the parameter values where $f(x_1) = 0$ or $f(x_2) = 0$ directly in the original quadratic to see if the second root falls inside $(x_1, x_2)$. |
| Over-constraining Case 3 | Adding $D > 0$ and vertex conditions when $x_0$ is between the roots | For $a > 0$, $f(x_0) < 0$ alone already implies $D > 0$ and $\alpha < x_0 < \beta$. |

---

## Quick Check (Try It Yourself)

1. Find all real values of $k$ for which both roots of $x^2 - 6x + k = 0$ are strictly greater than $1$.

<details>
<summary>Show Answer & Explanation</summary>

Here $a = 1 > 0$ and $x_0 = 1$. Apply Case 1:
- $D \ge 0 \implies 36 - 4k \ge 0 \implies k \le 9$.
- $f(1) > 0 \implies 1 - 6 + k > 0 \implies k > 5$.
- $-\frac{b}{2a} = \frac{6}{2} = 3 > 1$, which is always true.

Intersecting these gives:

$$k \in (5, 9]$$

</details>

2. Find all real values of $m$ for which $1$ lies strictly between the roots of $x^2 - (m + 2)x + 2m = 0$.

<details>
<summary>Show Answer & Explanation</summary>

Since $a = 1 > 0$ and $x_0 = 1$ lies between the roots ($\alpha < 1 < \beta$), Case 3 requires only $f(1) < 0$:

$$f(1) = 1 - (m + 2) + 2m < 0 \implies m - 1 < 0 \implies m < 1$$

Thus:

$$m \in (-\infty, 1)$$

</details>

3. Find all real values of $a$ for which both roots of $x^2 - 2ax + a^2 - 1 = 0$ lie in the open interval $(-2, 4)$.

<details>
<summary>Show Answer & Explanation</summary>

Here the leading coefficient is $1 > 0$, and we apply Case 4 on $(x_1, x_2) = (-2, 4)$:
- $D = 4a^2 - 4(a^2 - 1) = 4 > 0$ (always true).
- $f(-2) > 0 \implies 4 + 4a + a^2 - 1 > 0 \implies (a + 1)(a + 3) > 0 \implies a \in (-\infty, -3) \cup (-1, \infty)$.
- $f(4) > 0 \implies 16 - 8a + a^2 - 1 > 0 \implies (a - 3)(a - 5) > 0 \implies a \in (-\infty, 3) \cup (5, \infty)$.
- $-2 < -\frac{-2a}{2} < 4 \implies -2 < a < 4$.

Taking the intersection of all conditions gives:

$$a \in (-1, 3)$$

</details>

