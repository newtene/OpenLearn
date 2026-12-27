## Introduction

When you learn how to compute a derivative algebraically, it is easy to forget what the derivative actually *looks like* on a graph. Geometrically, the derivative $f'(a)$ is the slope of the tangent line to the curve $y = f(x)$ at the point $P(a, f(a))$. If you zoom in very closely on a smooth curve at $x = a$, it looks almost like a straight line that straight line is the unique tangent.

But what happens when a curve refuses to flatten into a single non-vertical straight line as you zoom in? That failure of differentiability shows up on a graph in distinct visual ways: a **corner** (a sharp bend), a **cusp** (a sharp spike pointing straight up or down), a **vertical tangent** (a smooth curve that momentarily stands straight up), or a **break/discontinuity**. Understanding these shapes lets you spot points of non-differentiability immediately from a graph a skill tested heavily in JEE Main and Advanced.

**Prerequisites:** You should already know the limit definitions of the **Right-Hand Derivative (RHD)** and **Left-Hand Derivative (LHD)** at $x = a$:

$$
p = Rf'(a) = \lim_{h \to 0^+} \frac{f(a+h) - f(a)}{h}, \qquad q = Lf'(a) = \lim_{h \to 0^+} \frac{f(a-h) - f(a)}{-h}
$$

as well as basic continuity ($\text{LHL} = \text{RHL} = f(a)$) and the theorem that every differentiable function is continuous.

---

## Finite One-Sided Derivatives: Smoothness vs. Continuity

Suppose both one-sided derivatives at $x = a$ exist and are **finite** real numbers: let $Rf'(a) = p$ and $Lf'(a) = q$, where $p, q \in \mathbb{R}$. Because the difference quotients approach finite limits from both sides, the function cannot jump or blow up at $x = a$ it is automatically **continuous** at $x = a$. However, differentiability depends on whether those two finite slopes match:

1. **If $p = q$ (finite):** The left-hand and right-hand tangents have the exact same slope and meet smoothly. Therefore, $f$ is **differentiable** at $x = a$, and consequently $f$ is **continuous** at $x = a$.
2. **If $p \neq q$ (both finite):** The curve approaches $P(a, f(a))$ from the left with finite slope $q$ and leaves to the right with a different finite slope $p$. Therefore, $f$ is **not differentiable** at $x = a$, **but $f$ is continuous** at $x = a$.

| Condition on Finite $p = Rf'(a)$ and $q = Lf'(a)$ | Continuous at $x = a$? | Differentiable at $x = a$? | Visual Feature |
| :--- | :--- | :--- | :--- |
| $p = q$ (finite) | Yes | Yes | Smooth curve with unique non-vertical tangent |
| $p \neq q$ (both finite) | Yes | No | Sharp bend (corner) |

### Example 1: Checking Smoothness vs. Discontinuity in a Piecewise Function

Determine the values of $x$ for which the function fails to be continuous or differentiable:

$$
f(x) = \begin{cases} 1 - x, & x < 1 \\ (1 - x)(2 - x), & 1 \le x \le 2 \\ 3 - x, & x > 2 \end{cases}
$$

**Idea / Strategy:** Each piece is a polynomial, so $f$ is continuous and differentiable everywhere except possibly at the boundary points $x = 1$ and $x = 2$. Compute $q = Lf'(a)$ and $p = Rf'(a)$ at each boundary point.

**Step 1: Check differentiability at $x = 1$.**

Note that $f(1) = (1 - 1)(2 - 1) = 0$.

- **Left-Hand Derivative ($q$):** For $x = 1 - h < 1$ (with $h > 0$), $f(1 - h) = 1 - (1 - h) = h$.

$$
q = Lf'(1) = \lim_{h \to 0^+} \frac{f(1 - h) - f(1)}{-h} = \lim_{h \to 0^+} \frac{h - 0}{-h} = -1
$$

- **Right-Hand Derivative ($p$):** For $x = 1 + h \in (1, 2]$, $f(1 + h) = (1 - (1 + h))(2 - (1 + h)) = (-h)(1 - h)$.

$$
p = Rf'(1) = \lim_{h \to 0^+} \frac{f(1 + h) - f(1)}{h} = \lim_{h \to 0^+} \frac{(-h)(1 - h) - 0}{h} = \lim_{h \to 0^+} -(1 - h) = -1
$$

Since $p = q = -1$ (finite), $f(x)$ is **differentiable** at $x = 1$, and therefore also **continuous** at $x = 1$.

**Step 2: Check differentiability at $x = 2$.**

Note that $f(2) = (1 - 2)(2 - 2) = 0$.

- **Left-Hand Derivative ($q$):** For $x = 2 - h \in [1, 2)$, $f(2 - h) = (1 - (2 - h))(2 - (2 - h)) = (h - 1)h$.

$$
q = Lf'(2) = \lim_{h \to 0^+} \frac{f(2 - h) - f(2)}{-h} = \lim_{h \to 0^+} \frac{(h - 1)h - 0}{-h} = \lim_{h \to 0^+} (1 - h) = 1
$$

- **Right-Hand Derivative ($p$):** For $x = 2 + h > 2$, $f(2 + h) = 3 - (2 + h) = 1 - h$.

$$
p = Rf'(2) = \lim_{h \to 0^+} \frac{f(2 + h) - f(2)}{h} = \lim_{h \to 0^+} \frac{(1 - h) - 0}{h} \to \infty \quad (\text{not finite})
$$

Since $p$ is not finite (and $p \neq q$), $f(x)$ is **not differentiable** at $x = 2$.

**Step 3: Check continuity at $x = 2$.**

$$
\text{LHL} = \lim_{x \to 2^-} (1 - x)(2 - x) = (1 - 2)(2 - 2) = 0
$$

$$
\text{RHL} = \lim_{x \to 2^+} (3 - x) = 3 - 2 = 1
$$

Since $\text{LHL} \neq \text{RHL}$, $f(x)$ is **not continuous** at $x = 2$.

**Conclusion:** $f(x)$ fails to be both continuous and differentiable only at $x = 2$.

---

### Example 2: Finding Parameters for Everywhere Differentiability

For what triplets of real numbers $(a, b, c)$ with $a \neq 0$ is the function

$$
f(x) = \begin{cases} x, & x \le 1 \\ ax^2 + bx + c, & x > 1 \end{cases}
$$

differentiable for all real $x$?

**Idea / Strategy:** Both pieces are polynomials, so $f(x)$ is automatically differentiable for $x < 1$ and $x > 1$. For differentiability at $x = 1$, we must enforce **continuity** at $x = 1$ and **equality of finite one-sided derivatives** ($p = q$) at $x = 1$.

**Step 1: Enforce continuity at $x = 1$.**

$$
\text{LHL} = \lim_{x \to 1^-} x = 1, \qquad f(1) = 1
$$

$$
\text{RHL} = \lim_{x \to 1^+} (ax^2 + bx + c) = a + b + c
$$

For continuity, $\text{LHL} = \text{RHL} = f(1)$, which gives:

$$
a + b + c = 1
$$

**Step 2: Enforce $Lf'(1) = Rf'(1)$.**

- For $x < 1$, the derivative of $x$ is $1$, so $Lf'(1) = 1$.
- For $x > 1$, the derivative of $ax^2 + bx + c$ is $2ax + b$, so $Rf'(1) = 2a(1) + b = 2a + b$.

Setting $Lf'(1) = Rf'(1)$ gives:

$$
2a + b = 1 \implies b = 1 - 2a
$$

**Step 3: Solve for $c$ in terms of $a$.**

Substitute $b = 1 - 2a$ into $a + b + c = 1$:

$$
a + (1 - 2a) + c = 1 \implies -a + 1 + c = 1 \implies c = a
$$

**Conclusion:** The required triplets are $\{(a, 1 - 2a, a) \mid a \in \mathbb{R},\; a \neq 0\}$.

---

### Example 3: Derivability of a Greatest-Integer and Fractional-Part Function at $x = 1$

Comment on the derivability at $x = 1$ for

$$
f(x) = \begin{cases} [\cos(\pi x)], & x \le 1 \\ 2\{x\} - 1, & x > 1 \end{cases}
$$

where $[\cdot]$ denotes the greatest integer function and $\{\cdot\}$ denotes the fractional part function.

**Idea / Strategy:** Carefully evaluate $f(1)$ first, then simplify $[\cos(\pi - \pi h)]$ for small $h > 0$ (remembering that $\cos(\pi - \theta) = -\cos \theta$ is slightly greater than $-1$) and $\{1 + h\} = h$ for small $h > 0$.

**Step 1: Evaluate $f(1)$.**

Since $1 \le 1$, use the first branch:

$$
f(1) = [\cos(\pi \cdot 1)] = [-1] = -1
$$

**Step 2: Compute the Left-Hand Derivative $Lf'(1)$.**

For $h \to 0^+$, we have $1 - h < 1$, so:

$$
f(1 - h) = [\cos(\pi(1 - h))] = [\cos(\pi - \pi h)] = [-\cos(\pi h)]
$$

Since $h > 0$ is arbitrarily small, $0 < \cos(\pi h) < 1$, which means $-1 < -\cos(\pi h) < 0$. The greatest integer less than or equal to a number in $(-1, 0)$ is $-1$. Therefore, $f(1 - h) = -1$.

$$
Lf'(1) = \lim_{h \to 0^+} \frac{f(1 - h) - f(1)}{-h} = \lim_{h \to 0^+} \frac{-1 - (-1)}{-h} = \lim_{h \to 0^+} \frac{0}{-h} = 0
$$

**Step 3: Compute the Right-Hand Derivative $Rf'(1)$.**

For $h \to 0^+$ (with $0 < h < 1$), we have $1 + h > 1$ and $\{1 + h\} = h$. Thus:

$$
f(1 + h) = 2\{1 + h\} - 1 = 2h - 1
$$

$$
Rf'(1) = \lim_{h \to 0^+} \frac{f(1 + h) - f(1)}{h} = \lim_{h \to 0^+} \frac{(2h - 1) - (-1)}{h} = \lim_{h \to 0^+} \frac{2h}{h} = 2
$$

**Conclusion:** Both $Lf'(1) = 0$ and $Rf'(1) = 2$ are finite, and $Lf'(1) \neq Rf'(1)$. Hence $f(x)$ is **continuous** at $x = 1$ (with a corner), and is **not differentiable** at $x = 1$.

---

## Vertical Tangents

What if a function is continuous at $x = a$, yet the slope of its secant/tangent line grows without bound as $x \to a$? Geometrically, the curve becomes completely vertical right at $x = a$.

![Curve with a vertical tangent line at a point](assets/vertical-tangent.webp)
*Figure: A continuous curve with a vertical tangent line where the derivative grows without bound.*

**Rule for a Vertical Tangent:** If $y = f(x)$ is continuous at $x = a$ and $\lim_{x \to a} f'(x)$ approaches $\infty$ (or $\pm \infty$), then $y = f(x)$ has a **vertical tangent** at $x = a$. Because the slope of a vertical line is undefined (not finite), **if a function has a vertical tangent at $x = a$, then it is non-differentiable at $x = a$**.

Let us examine the two classic prototype functions from the chapter:

1. **$f(x) = x^{1/3}$ at $x = 0$:**
   - $f(x) = x^{1/3}$ is continuous at $x = 0$ with $f(0) = 0$.
   - For $x \neq 0$, $f'(x) = \frac{1}{3} x^{-2/3} = \frac{1}{3 x^{2/3}} > 0$.
   - As $x \to 0^+$, $f'_+(0) \to +\infty$. As $x \to 0^-$, $x^{2/3} = (x^2)^{1/3} > 0$, so $f'_-(0) \to +\infty$ as well.
   - Hence $f(x) = x^{1/3}$ has a **vertical tangent** at $x = 0$ and is **not differentiable** at $x = 0$.

2. **$g(x) = x^{2/3}$ at $x = 0$:**
   - $g(x) = x^{2/3}$ is continuous at $x = 0$ with $g(0) = 0$.
   - For $x \neq 0$, $g'(x) = \frac{2}{3} x^{-1/3} = \frac{2}{3 x^{1/3}}$.
   - As $x \to 0^+$, $g'_+(0) \to +\infty$. As $x \to 0^-$, $x^{1/3} < 0$, so $g'_-(0) \to -\infty$.
   - Hence $g(x) = x^{2/3}$ has a **vertical tangent** at $x = 0$ and is **not differentiable** at $x = 0$.

### Example 4: Verifying Vertical Tangents via One-Sided Derivative Limits

Verify using the first-principles limit definition that $f(x) = x^{1/3}$ and $g(x) = x^{2/3}$ both have vertical tangents at $x = 0$ and are non-differentiable there, and compare their left-hand and right-hand derivative behaviors.

![Graph of the cube root function with a vertical tangent at the origin](content/jee/mathematics/application-of-derivatives-aod/assets/vertical-tangent.webp)
*Figure: The cube root curve passing vertically through the origin with a vertical tangent line.*

**Idea / Strategy:** Compute $\lim_{h \to 0^+} \frac{f(0+h)-f(0)}{h}$ and $\lim_{h \to 0^+} \frac{f(0-h)-f(0)}{-h}$ directly for both functions.

**Step 1: Analyze $f(x) = x^{1/3}$ at $x = 0$.**

- **Right-Hand Derivative:**

$$
Rf'(0) = \lim_{h \to 0^+} \frac{h^{1/3} - 0}{h} = \lim_{h \to 0^+} \frac{1}{h^{2/3}} \to +\infty
$$

- **Left-Hand Derivative:**

$$
Lf'(0) = \lim_{h \to 0^+} \frac{(-h)^{1/3} - 0}{-h} = \lim_{h \to 0^+} \frac{-h^{1/3}}{-h} = \lim_{h \to 0^+} \frac{1}{h^{2/3}} \to +\infty
$$

Both one-sided derivatives tend to $+\infty$. The curve rises steeply from the left, passes vertically through $(0, 0)$, and continues rising steeply to the right.

**Step 2: Analyze $g(x) = x^{2/3}$ at $x = 0$.**

- **Right-Hand Derivative:**

$$
Rg'(0) = \lim_{h \to 0^+} \frac{h^{2/3} - 0}{h} = \lim_{h \to 0^+} \frac{1}{h^{1/3}} \to +\infty
$$

- **Left-Hand Derivative:**

$$
Lg'(0) = \lim_{h \to 0^+} \frac{(-h)^{2/3} - 0}{-h} = \lim_{h \to 0^+} \frac{h^{2/3}}{-h} = \lim_{h \to 0^+} \left(-\frac{1}{h^{1/3}}\right) \to -\infty
$$

Here $Rg'(0) \to +\infty$ while $Lg'(0) \to -\infty$. The curve drops steeply down to $(0, 0)$ from the left and rises steeply up from $(0, 0)$ to the right, forming a vertical tangent at $x = 0$ with opposite infinite slopes.

---

## Geometrical Interpretation: Unique Tangents, Corners, and Cusps

Let $p = Rf'(a)$ and $q = Lf'(a)$ for a function $y = f(x)$ that is continuous at $x = a$. We can classify every geometric behavior at $P(a, f(a))$ using the decision flow below:

```mermaid
flowchart TD
    A["Check continuity at x = a"] -->|Not continuous| B["Non-differentiable (Jump / Break)"]
    A -->|Continuous| C["Evaluate p = Rf'(a) and q = Lf'(a)"]
    C -->|"Both finite, p = q"| D["Differentiable: Unique non-vertical tangent"]
    C -->|"Both finite, p != q"| E["Non-differentiable: Corner at x = a"]
    C -->|"Both -> +inf (or both -> -inf)"| F["Non-differentiable: Vertical tangent (no corner)"]
    C -->|"One -> +inf, other -> -inf"| G["Non-differentiable: Cusp at x = a"]
```

### Unique Non-Vertical Tangent: Differentiable at $x = a$

If the function $y = f(x)$ is differentiable at $x = a$ (so $p = q$ is finite), then a **unique non-vertical tangent** can be drawn to the curve $y = f(x)$ at the point $P(a, f(a))$, and $f'(a)$ represents the slope of that tangent at point $P$.

### Corners: Finite but Unequal Derivatives

If a function $f(x)$ does not have a unique tangent because **$p$ and $q$ are both finite but unequal** ($p \neq q$), then $f$ is continuous at $x = a$, and geometrically this implies a **corner** at $x = a$.

![Graph of y = |x| showing a sharp corner at the origin](assets/absolute-value.webp)
*Figure: The absolute value function y = |x| is continuous at x = 0 but has a corner because its left and right slopes are -1 and +1.*

- **Classic Example:** $f(x) = |x|$ at $x = 0$. Here $Rf'(0) = 1$ and $Lf'(0) = -1$. Since $p = 1$ and $q = -1$ are finite and unequal, $f(x) = |x|$ is continuous at $x = 0$, has no unique tangent there, and forms a sharp corner at $(0, 0)$.

### Cusps: Opposite Infinite Derivatives

If **one of $p$ and $q$ tends to $+\infty$ and the other tends to $-\infty$** (where $p = Rf'(a)$ and $q = Lf'(a)$), then the curve has a **cusp** at $x = a$ (along with a vertical tangent).

![Graph of a cusp showing opposite infinite one-sided slopes](assets/cusp-function.webp)
*Figure: At a cusp, the left-hand and right-hand derivatives diverge to opposite infinities, forming a sharp point.*

- **Classic Example:** $f(x) = |x|^{1/3}$ at $x = 0$. Just like $x^{2/3}$, this function is continuous at $x = 0$, with $Rf'(0) \to +\infty$ and $Lf'(0) \to -\infty$. It has a vertical tangent and a sharp **cusp** at $x = 0$.

### Vertical Tangent Without a Corner

Contrast $f(x) = |x|^{1/3}$ with $f(x) = x^{1/3}$ at $x = 0$:

- For $f(x) = x^{1/3}$, both $Rf'(0) \to +\infty$ and $Lf'(0) \to +\infty$ (same sign!).
- Therefore, $f(x) = x^{1/3}$ is continuous but not differentiable at $x = 0$, and it has a **unique vertical tangent** at $x = 0$ **without a corner or cusp**.

**Important Logical Note:**
- $\text{Corner or vertical tangent} \implies \text{non-differentiable}$.
- $\text{Non-differentiable} \not\implies \text{corner or vertical tangent}$ (for example, a discontinuous function is non-differentiable even if it has no corner or vertical tangent).

### Example 5: Counting Corners in an Implicit Modulus Equation

If $2x + 3|y| = 4y$, determine the differentiability of $y$ as a function of $x$ (i.e., $y = f(x)$).

**Idea / Strategy:** Split the equation into two cases based on the sign of $y$ ($y \ge 0$ and $y < 0$) to write $y = f(x)$ explicitly as a piecewise function, then check $p$ and $q$ at the junction.

**Step 1: Case 1 ($y \ge 0$).**

When $y \ge 0$, $|y| = y$, so:

$$
2x + 3y = 4y \implies y = 2x
$$

For $y \ge 0$ to hold, we need $2x \ge 0 \implies x \ge 0$.

**Step 2: Case 2 ($y < 0$).**

When $y < 0$, $|y| = -y$, so:

$$
2x - 3y = 4y \implies 7y = 2x \implies y = \frac{2x}{7}
$$

For $y < 0$ to hold, we need $\frac{2x}{7} < 0 \implies x < 0$.

**Step 3: Combine and check at $x = 0$.**

$$
y = f(x) = \begin{cases} 2x, & x \ge 0 \\ \dfrac{2x}{7}, & x < 0 \end{cases}
$$

At $x = 0$: $q = Lf'(0) = \frac{2}{7}$ and $p = Rf'(0) = 2$. Both are finite and unequal, so $y = f(x)$ is **continuous everywhere** and **non-differentiable at one point** ($x = 0$, a corner).

---

### Example 6: Identifying Corners in a Nested Absolute-Value Graph

Find all points where $f(x) = ||x| - 1|$ is not differentiable.

**Idea / Strategy:** Remove the outer absolute value first by checking when $|x| - 1 \ge 0$ versus $|x| - 1 < 0$, then remove the inner $|x|$ to get four linear pieces and locate the corners.

**Step 1: Remove the outer modulus.**

$$
f(x) = \begin{cases} |x| - 1, & |x| - 1 \ge 0 \quad (\text{i.e., } x \le -1 \text{ or } x \ge 1) \\ -|x| + 1, & |x| - 1 < 0 \quad (\text{i.e., } -1 < x < 1) \end{cases}
$$

**Step 2: Remove the inner modulus $|x|$.**

$$
f(x) = \begin{cases} -x - 1, & x \le -1 \\ x + 1, & -1 < x < 0 \\ -x + 1, & 0 \le x < 1 \\ x - 1, & x \ge 1 \end{cases}
$$

**Step 3: Check slopes at the junction points $x = -1, 0, 1$.**

- At $x = -1$: $Lf'(-1) = -1$ and $Rf'(-1) = +1$ (corner at $(-1, 0)$).
- At $x = 0$: $Lf'(0) = +1$ and $Rf'(0) = -1$ (corner at $(0, 1)$).
- At $x = 1$: $Lf'(1) = -1$ and $Rf'(1) = +1$ (corner at $(1, 0)$).

**Conclusion:** $f(x) = ||x| - 1|$ is continuous everywhere, and is **not differentiable at $x = -1, 0, 1$** (three corners).

---

### Example 7: Sketching and Analyzing Continuity and Differentiability of $f(|x|)$ and $|f(x)|$

Given the piecewise function

$$f(x) = \begin{cases} x - 3, & x < 0 \\ x^2 - 3x + 2, & x \ge 0 \end{cases}$$

draw/describe the graphs of $y = f(|x|)$ and $y = |f(x)|$, and discuss their continuity and differentiability.

**Idea / Strategy:** First write out the explicit piecewise formulas for $f(|x|)$ (using $|x| \ge 0$ always!) and $|f(x)|$ (checking the sign of $x^2 - 3x + 2 = (x-1)(x-2)$ on $[0, \infty)$). Then test every junction point ($x = 0, 1, 2$) using LHD, RHD, LHL, and RHL.

**Part A: Analysis of $y = f(|x|)$**

**Step 1: Write $f(|x|)$ explicitly.**

Since $|x| \ge 0$ for all $x \in \mathbb{R}$, the condition $|x| < 0$ is impossible. Thus only the second branch of $f$ is ever used:

$$f(|x|) = |x|^2 - 3|x| + 2 = \begin{cases} x^2 + 3x + 2, & x < 0 \\ x^2 - 3x + 2, & x \ge 0 \end{cases}$$

**Step 2: Describe the graph of $y = f(|x|)$.**

- For $x \ge 0$, the graph is the parabola $y = (x - 1)(x - 2)$, passing through $(0, 2)$, $(1, 0)$, and $(2, 0)$, dipping below the $x$-axis on $(1, 2)$ and rising for $x > 2$.
- Since $f(|x|)$ is an even function, the graph for $x < 0$ is the mirror image across the $y$-axis: the parabola $y = (x + 1)(x + 2)$, passing through $(-2, 0)$, $(-1, 0)$, and $(0, 2)$.

**Step 3: Check continuity and differentiability at $x = 0$.**

Note that $f(|0|) = 2$.

- **Left-Hand Derivative ($q$):**

$$q = \lim_{h \to 0^+} \frac{((-h)^2 + 3(-h) + 2) - 2}{-h} = \lim_{h \to 0^+} \frac{h^2 - 3h}{-h} = 3$$

- **Right-Hand Derivative ($p$):**

$$
p = \lim_{h \to 0^+} \frac{(h^2 - 3h + 2) - 2}{h} = \lim_{h \to 0^+} \frac{h^2 - 3h}{h} = -3
$$

Since $p = -3$ and $q = 3$ are both finite and $p \neq q$, $y = f(|x|)$ is **continuous** at $x = 0$ (with a corner at $(0, 2)$) and **not differentiable** at $x = 0$. For all $x \neq 0$, it is a polynomial, hence continuous and differentiable.

---

**Part B: Analysis of $y = |f(x)|$**

**Step 1: Write $|f(x)|$ explicitly.**

- For $x < 0$, $x - 3 < 0$, so $|x - 3| = 3 - x$.
- For $x \ge 0$, $x^2 - 3x + 2 = (x - 1)(x - 2)$ is $\ge 0$ on $[0, 1) \cup (2, \infty)$ and $\le 0$ on $[1, 2]$.

$$|f(x)| = \begin{cases} 3 - x, & x < 0 \\ x^2 - 3x + 2, & 0 \le x < 1 \\ -(x^2 - 3x + 2), & 1 \le x \le 2 \\ x^2 - 3x + 2, & x > 2 \end{cases}$$

**Step 2: Check $x = 0$.**

Here $|f(0)| = 2$.

- **Continuity:**

$$\text{LHL} = \lim_{x \to 0^-} (3 - x) = 3, \qquad \text{RHL} = \lim_{x \to 0^+} (x^2 - 3x + 2) = 2$$

Since $\text{LHL} \neq \text{RHL}$, $|f(x)|$ is **not continuous** at $x = 0$, and therefore **not differentiable** at $x = 0$. (Indeed, $q = \lim_{h \to 0^+} \frac{(3 + h) - 2}{-h} = \lim_{h \to 0^+} \frac{1 + h}{-h} \to -\infty$, while $p = -3$.)

**Step 3: Check $x = 1$.**

Here $|f(1)| = 0$.

- **Left-Hand Derivative ($q$):**

$$q = \lim_{h \to 0^+} \frac{((1 - h)^2 - 3(1 - h) + 2) - 0}{-h} = \lim_{h \to 0^+} \frac{h^2 + h}{-h} = -1$$

- **Right-Hand Derivative ($p$):**

$$p = \lim_{h \to 0^+} \frac{-((1 + h)^2 - 3(1 + h) + 2) - 0}{h} = \lim_{h \to 0^+} \frac{-(h^2 - h)}{h} = 1$$

Since $p = 1$ and $q = -1$ are finite and $p \neq q$, $|f(x)|$ is **continuous** at $x = 1$ (corner at $(1, 0)$) and **not differentiable** at $x = 1$.

**Step 4: Check $x = 2$.**

Here $|f(2)| = 0$.

- **Left-Hand Derivative ($q$):**

$$q = \lim_{h \to 0^+} \frac{-((2 - h)^2 - 3(2 - h) + 2) - 0}{-h} = \lim_{h \to 0^+} \frac{-(h^2 - h)}{-h} = -1$$

- **Right-Hand Derivative ($p$):**

$$p = \lim_{h \to 0^+} \frac{((2 + h)^2 - 3(2 + h) + 2) - 0}{h} = \lim_{h \to 0^+} \frac{h^2 + h}{h} = 1$$

Since $p = 1$ and $q = -1$ are finite and $p \neq q$, $|f(x)|$ is **continuous** at $x = 2$ (corner at $(2, 0)$) and **not differentiable** at $x = 2$.

**Summary for $|f(x)|$:** Discontinuous and non-differentiable at $x = 0$; continuous but non-differentiable (corners) at $x = 1$ and $x = 2$.

---

### Example 8: Multi-Point Corner Analysis of Piecewise Exponentials

Discuss the continuity and differentiability of $f(x)$ in the interval $(-5, 4)$:

$$f(x) = \begin{cases} e^{-|x|}, & -5 < x < 0 \\ -e^{-|x-1|} + e^{-1} + 1, & 0 \le x < 2 \\ e^{-|x-2|}, & 2 \le x < 4 \end{cases}$$

**Idea / Strategy:** Remove all absolute values on each sub-interval to identify the critical points $x = 0, 1, 2$, then compute LHD and RHD at each.

**Step 1: Rewrite $f(x)$ without modulus signs.**

$$f(x) = \begin{cases} e^{x}, & -5 < x < 0 \\ -e^{x-1} + e^{-1} + 1, & 0 \le x \le 1 \\ -e^{-x+1} + e^{-1} + 1, & 1 < x < 2 \\ e^{-x+2}, & 2 \le x < 4 \end{cases}$$

**Step 2: Check $x = 0$ ($f(0) = -e^{-1} + e^{-1} + 1 = 1$).**

$$\text{LHD} = \lim_{h \to 0^+} \frac{e^{-h} - 1}{-h} = 1, \qquad \text{RHD} = \lim_{h \to 0^+} \frac{(-e^{h-1} + e^{-1} + 1) - 1}{h} = \lim_{h \to 0^+} \frac{-e^{-1}(e^h - 1)}{h} = -e^{-1}$$

Since both are finite and $\text{LHD} \neq \text{RHD}$, $f$ is **continuous** (corner) and **not differentiable** at $x = 0$.

**Step 3: Check $x = 1$ ($f(1) = -e^{0} + e^{-1} + 1 = e^{-1}$).**

$$\text{LHD} = \lim_{h \to 0^+} \frac{(-e^{-h} + e^{-1} + 1) - e^{-1}}{-h} = \lim_{h \to 0^+} \frac{1 - e^{-h}}{-h} = -1$$

$$\text{RHD} = \lim_{h \to 0^+} \frac{(-e^{-h} + e^{-1} + 1) - e^{-1}}{h} = \lim_{h \to 0^+} \frac{1 - e^{-h}}{h} = 1$$

Since both are finite and $\text{LHD} \neq \text{RHD}$, $f$ is **continuous** (corner) and **not differentiable** at $x = 1$.

**Step 4: Check $x = 2$ ($f(2) = e^{0} = 1$).**

$$\text{LHD} = \lim_{h \to 0^+} \frac{(-e^{-1+h} + e^{-1} + 1) - 1}{-h} = \lim_{h \to 0^+} \frac{-e^{-1}(e^h - 1)}{-h} = e^{-1}$$

$$\text{RHD} = \lim_{h \to 0^+} \frac{e^{-h} - 1}{h} = -1$$

Since both are finite and $\text{LHD} \neq \text{RHD}$, $f$ is **continuous** (corner) and **not differentiable** at $x = 2$.

**Conclusion:** $f(x)$ is continuous on $(-5, 4)$ and differentiable on $(-5, 4) \setminus \{0, 1, 2\}$, with corners at $x = 0, 1, 2$.

---

### Example 9: Eliminating Corners by Multiplication

Find the point(s) where the function $f(x) = (x^2 - 1)|x^2 - 3x + 2| + \cos(|x|)$ is NOT differentiable.

**Idea / Strategy:** Factor the quadratic inside the modulus, check whether any factor outside the modulus cancels a corner, and remember that $\cos(|x|) = \cos(x)$ is smooth everywhere.

**Step 1: Simplify each term.**

- Since $\cos(-x) = \cos(x)$, we have $\cos(|x|) = \cos(x)$, which is differentiable for all $x \in \mathbb{R}$ (including $x = 0$).
- Factor the first term:

$$(x^2 - 1)|x^2 - 3x + 2| = (x - 1)(x + 1)|(x - 1)(x - 2)|$$

**Step 2: Check candidate points $x = 1$ and $x = 2$.**

- Near $x = 1$: the factor $(x - 1)|x - 1|$ equals $(x - 1)^2$ for $x \ge 1$ and $-(x - 1)^2$ for $x < 1$. Both have derivative $0$ at $x = 1$, so $Lf'(1) = Rf'(1)$ and the corner at $x = 1$ is **smoothed out**.
- Near $x = 2$: the factor $|x - 2|$ is multiplied by $(x^2 - 1)|x - 1|$, which evaluates to $(4 - 1)|2 - 1| = 3 \neq 0$ at $x = 2$. Therefore, $Lf'(2) \neq Rf'(2)$ (finite), leaving a **corner** at $x = 2$.

**Conclusion:** $f(x)$ is not differentiable only at $x = 2$.

---

## Quick Formula Summary

| Concept | Formula / Condition | Geometrical Meaning |
| :--- | :--- | :--- |
| Differentiable at $x = a$ | $p = Rf'(a) = Lf'(a) = q$ (finite) | Unique non-vertical tangent at $P(a, f(a))$ with slope $f'(a)$ |
| Corner at $x = a$ | $p = Rf'(a)$ and $q = Lf'(a)$ are finite, $p \neq q$ | Continuous at $x = a$; no unique tangent; sharp bend |
| Vertical tangent (no cusp) | Continuous at $x = a$; $p \to +\infty$ and $q \to +\infty$ (or both $\to -\infty$) | Unique vertical tangent at $x = a$ (e.g., $x^{1/3}$ at $x = 0$); non-differentiable |
| Cusp at $x = a$ | Continuous at $x = a$; one of $p, q \to +\infty$ and the other $\to -\infty$ | Vertical tangent with a sharp spike (e.g., $x^{2/3}$, $|x|^{1/3}$ at $x = 0$); non-differentiable |
| Logical implication | Corner / vertical tangent $\implies$ non-differentiable | Converse is FALSE: non-differentiable $\not\implies$ corner / vertical tangent |

---

## Common Mistakes and JEE Traps

1. **Trap: "Non-differentiable means there must be a corner or vertical tangent."**
   - **Wrong:** Assuming every point of non-differentiability is either a corner or a vertical tangent.
   - **Right:** A function can also be non-differentiable because it is **discontinuous** (like $|f(x)|$ at $x = 0$ in Example 7, or $f(x)$ at $x = 2$ in Example 1).

2. **Trap: Confusing $x^{1/3}$ with $|x|^{1/3}$ or $x^{2/3}$ at $x = 0$.**
   - **Wrong:** Calling $x = 0$ a cusp for $f(x) = x^{1/3}$ just because $f'(x) \to \infty$.
   - **Right:** For $x^{1/3}$, both $Rf'(0) \to +\infty$ and $Lf'(0) \to +\infty$ (same sign), so it has a **unique vertical tangent without a corner or cusp**. For $x^{2/3}$ and $|x|^{1/3}$, $Rf'(0) \to +\infty$ and $Lf'(0) \to -\infty$ (opposite signs), so they form a **cusp**.

3. **Trap: Assuming $|g(x)|$ is always non-differentiable at every root of $g(x)$.**
   - **Wrong:** Saying $(x^2 - 1)|x^2 - 3x + 2|$ is non-differentiable at both $x = 1$ and $x = 2$.
   - **Right:** Always check the multiplicity/outside factors! Because $(x - 1)$ appears outside as well, $(x - 1)|x - 1|$ has LHD $= 0 =$ RHD at $x = 1$, so it is differentiable at $x = 1$.

4. **Trap: Skipping the continuity check before calling $p \neq q$ a corner.**
   - **Wrong:** Seeing two different slopes on either side of $x = a$ and immediately calling it a corner.
   - **Right:** A **corner** requires $f$ to be **continuous** at $x = a$ with finite $p \neq q$. If $\text{LHL} \neq \text{RHL}$, it is a jump discontinuity, not a corner.

---

## Quick Check (Try It Yourself)

### Question 1
Let $f(x) = x|x|$. Is $f(x)$ differentiable at $x = 0$, or does it have a corner there? Justify using $Rf'(0)$ and $Lf'(0)$.

<details>
<summary>Show Answer & Explanation</summary>

Write $f(x)$ piecewise:

$$f(x) = \begin{cases} x^2, & x \ge 0 \\ -x^2, & x < 0 \end{cases}$$

At $x = 0$, $f(0) = 0$:

$$Rf'(0) = \lim_{h \to 0^+} \frac{h^2 - 0}{h} = 0, \qquad Lf'(0) = \lim_{h \to 0^+} \frac{-(-h)^2 - 0}{-h} = \lim_{h \to 0^+} \frac{-h^2}{-h} = 0$$

Since $Rf'(0) = Lf'(0) = 0$ (finite), $f(x) = x|x|$ is **differentiable** at $x = 0$ with a unique horizontal tangent $y = 0$ (no corner).

</details>

### Question 2
Classify the point $x = 2$ for $h(x) = (x - 2)^{2/3}$ as a smooth point, corner, cusp, or vertical tangent without a cusp.

<details>
<summary>Show Answer & Explanation</summary>

Note that $h(x)$ is continuous at $x = 2$ with $h(2) = 0$.

$$Rh'(2) = \lim_{h \to 0^+} \frac{h^{2/3} - 0}{h} = \lim_{h \to 0^+} \frac{1}{h^{1/3}} \to +\infty$$

$$Lh'(2) = \lim_{h \to 0^+} \frac{(-h)^{2/3} - 0}{-h} = \lim_{h \to 0^+} \frac{h^{2/3}}{-h} = \lim_{h \to 0^+} \left(-\frac{1}{h^{1/3}}\right) \to -\infty$$

Since one one-sided derivative tends to $+\infty$ and the other tends to $-\infty$, $h(x)$ has a **cusp** (and a vertical tangent) at $x = 2$, and is non-differentiable there.

</details>

### Question 3
For $f(x) = \begin{cases} [\cos(\pi x)], & x \le 1 \\ 2\{x\} - 1, & x > 1 \end{cases}$, what is the value of $|Rf'(1) - Lf'(1)|$?

<details>
<summary>Show Answer & Explanation</summary>

From Example 3, $f(1) = [\cos \pi] = -1$.

- For $h \to 0^+$, $f(1 - h) = [\cos(\pi - \pi h)] = [-\cos(\pi h)] = -1$, so:

$$Lf'(1) = \lim_{h \to 0^+} \frac{-1 - (-1)}{-h} = 0$$

- For $h \to 0^+$, $f(1 + h) = 2\{1 + h\} - 1 = 2h - 1$, so:

$$Rf'(1) = \lim_{h \to 0^+} \frac{(2h - 1) - (-1)}{h} = 2$$

Therefore, $|Rf'(1) - Lf'(1)| = |2 - 0| = 2$.

</details>

