# Meaning and Existence of Derivative at a Point

## Introduction

When a car speeds up on a highway, its speedometer does not show its average speed over the last hour it shows how fast the car is moving at that exact instant. When you zoom in closely on a smooth curve like a parabola, it begins to look like a straight line, and the steepness of that line tells you which way the curve is heading at that exact point. Both of these ideas **instantaneous rate of change** and **slope of the tangent line** are captured by a single mathematical tool: the **derivative**.

Understanding what a derivative means and when it actually exists at a point is the foundation of all differential calculus. In JEE Mathematics, questions on differentiability frequently test whether you truly understand the limit definition of a derivative, how to compute left-hand and right-hand derivatives from first principles, and how to spot sharp corners, jumps, or vertical tangents where a derivative fails to exist.

**Prerequisites:** Before starting this lesson, you should be comfortable with:
- Evaluating limits of functions (especially $0/0$ indeterminate forms and one-sided limits).
- Basic properties of modulus ($|x|$), greatest integer ($[x]$), and fractional part ($\{x\}$) functions.
- Continuity of a function at a point.

---

## Section 1: Meaning of Derivative

The derivative of a function carries a **two-fold meaning** one coming from geometry and the other from physics and rates of change:

1. **Geometrical Meaning:** The derivative of a function $y = f(x)$ at a point is the **slope of the tangent** drawn to the curve at that point (provided such a tangent exists and is non-vertical).
2. **Physical Meaning:** The derivative is the **instantaneous rate of change** of a function with respect to the independent variable.

### Change Notation and the Derivative Formula

Let $f$ be a given function of one variable $x$, and let $\Delta x$ denote a small change (positive or negative) added to $x$. The corresponding change in the function value, denoted by $\Delta f$, is:

$$
\Delta f = f(x + \Delta x) - f(x)
$$

Dividing the change in $f$ by the change in $x$ gives the **average rate of change** of $f$ over the interval between $x$ and $x + \Delta x$:

$$
\frac{\Delta f}{\Delta x} = \frac{f(x + \Delta x) - f(x)}{\Delta x}
$$

Now, if the ratio $\frac{\Delta f}{\Delta x}$ approaches a finite limit as $\Delta x$ approaches $0$, that limit is called the **derivative** of $f$ at $x$.

The derivative of $f$ is itself a function of $x$, and it is written using several standard notations:

$$
f'(x), \quad \frac{df}{dx}, \quad \frac{d}{dx} f(x), \quad \text{or} \quad \frac{df(x)}{dx}
$$

Putting this together, we get the fundamental definition of the derivative:

$$
\frac{df(x)}{dx} = \lim_{\Delta x \to 0} \frac{\Delta f}{\Delta x} = \lim_{\Delta x \to 0} \frac{f(x + \Delta x) - f(x)}{\Delta x}
$$

When we evaluate the derivative at a specific point $x = a$, we write it as:

$$
f'(a), \quad \left.\frac{df(x)}{dx}\right|_{x=a}, \quad \text{or} \quad f'(x)_{x=a}
$$

### Example 1: Evaluating a Limit Using the Definition of Derivative (Easy)

Let $f$ be differentiable at $x = 0$ and $f'(0) = 1$. Find the value of:

$$
\lim_{h \to 0} \frac{f(h) - f(-2h)}{h}
$$

**Idea / Strategy:** Rewrite the numerator by subtracting and adding $f(0)$ so that each piece matches the difference quotient $\frac{f(0 + \Delta x) - f(0)}{\Delta x}$ at $x = 0$.

**Solution:**

Start with the given limit and introduce $f(0)$ in the numerator:

$$
\lim_{h \to 0} \frac{f(h) - f(-2h)}{h} = \lim_{h \to 0} \frac{[f(0 + h) - f(0)] - [f(0 - 2h) - f(0)]}{h}
$$

Split the fraction into two separate terms:

$$
= \lim_{h \to 0} \left[ \frac{f(0 + h) - f(0)}{h} - \frac{f(0 - 2h) - f(0)}{h} \right]
$$

In the second term, adjust the denominator to $-2h$ so that it matches the increment inside $f(0 - 2h)$:

$$
= \lim_{h \to 0} \frac{f(0 + h) - f(0)}{h} + 2 \lim_{h \to 0} \frac{f(0 - 2h) - f(0)}{-2h}
$$

Since $f$ is differentiable at $x = 0$, both limits exist and equal $f'(0)$:

$$
= f'(0) + 2f'(0) = 3f'(0)
$$

Given $f'(0) = 1$:

$$
= 3(1) = 3
$$

---

### Example 2: Combining Trigonometric Limits with Derivative Definition (Medium)

If $\lim_{x \to 0} \frac{f(3 - \sin x) - f(3 + x)}{x} = 8$, find $|f'(3)|$ (assuming $f$ is differentiable at $x = 3$).

**Idea / Strategy:** Subtract and add $f(3)$ in the numerator, then match each increment ($-\sin x$ and $x$) in the denominator to extract $f'(3)$.

**Solution:**

Rewrite the limit by inserting $f(3)$:

$$
\lim_{x \to 0} \frac{f(3 - \sin x) - f(3 + x)}{x} = \lim_{x \to 0} \frac{[f(3 - \sin x) - f(3)] - [f(3 + x) - f(3)]}{x}
$$

Split into two limits:

$$
= \lim_{x \to 0} \left[ \frac{f(3 - \sin x) - f(3)}{-\sin x} \left( -\frac{\sin x}{x} \right) \right] - \lim_{x \to 0} \frac{f(3 + x) - f(3)}{x}
$$

As $x \to 0$, we have $-\sin x \to 0$ and $\frac{\sin x}{x} \to 1$. Because $f$ is differentiable at $x = 3$:

$$
= f'(3)(-1) - f'(3) = -2f'(3)
$$

We are given that this limit equals $8$:

$$
-2f'(3) = 8 \implies f'(3) = -4
$$

Therefore:

$$
|f'(3)| = |-4| = 4
$$

---

### Example 3: Proving a Function is Constant via Inequality and Limit Definition (JEE Level)

Let $f : \mathbb{R} \to \mathbb{R}$ be a differentiable function such that $|f(x) - f(y)| \le |x - y|^3$ for all $x, y \in \mathbb{R}$. If $f(10) = 100$, find the value of $f(20)$.

**Idea / Strategy:** Substitute $x \to x + h$ and $y \to x$ ($h \ne 0$), divide by $|h|$ to form the difference quotient, and let $h \to 0$ using the Sandwich Theorem to find $f'(x)$.

**Solution:**

For any $x \in \mathbb{R}$ and $h \ne 0$, replace $x$ with $x + h$ and $y$ with $x$ in the given inequality:

$$
|f(x + h) - f(x)| \le |(x + h) - x|^3 = |h|^3
$$

Divide both sides by $|h|$ (which is strictly positive since $h \ne 0$):

$$
0 \le \left| \frac{f(x + h) - f(x)}{h} \right| \le |h|^2
$$

Now take the limit as $h \to 0$. Since $f$ is differentiable, $\lim_{h \to 0} \frac{f(x + h) - f(x)}{h} = f'(x)$, and $\lim_{h \to 0} |h|^2 = 0$:

$$
0 \le |f'(x)| \le 0 \implies f'(x) = 0 \quad \forall \, x \in \mathbb{R}
$$

A function whose derivative is $0$ everywhere on $\mathbb{R}$ must be a constant function:

$$
f(x) = C \quad (\text{constant})
$$

Since $f(10) = 100$, we have $C = 100$. Therefore:

$$
f(20) = 100
$$

---

## Section 2: Existence of Derivative at a Point

When we say $\lim_{\Delta x \to 0} \frac{f(a + \Delta x) - f(a)}{\Delta x}$ exists, remember from limits that a two-sided limit exists if and only if both the **right-hand limit** and the **left-hand limit** exist, are **finite**, and are **equal**.

![Sequence of secant lines approaching the tangent line at a point on a curve](content/jee/mathematics/differentiation/assets/lim-secant.webp)
*Figure: Secant lines approaching the tangent line at a point as the horizontal increment shrinks toward zero.*

Geometrically, consider a curve $y = f(x)$ and a fixed point $P(a, f(a))$ on it. Take two neighboring points on either side of $P$ using a small positive quantity $h > 0$:
- $Q(a + h, f(a + h))$ to the **right** of $P$, and
- $R(a - h, f(a - h))$ to the **left** of $P$.

As $h \to 0$ ($h > 0$):
- Point $Q$ slides along the curve toward $P$ from the right. The slope of the secant line $PQ$ is $\frac{f(a + h) - f(a)}{h}$, and its limiting position gives the **right-hand tangent** at $P$.
- Point $R$ slides along the curve toward $P$ from the left. The slope of the secant line $PR$ is $\frac{f(a - h) - f(a)}{-h}$, and its limiting position gives the **left-hand tangent** at $P$.

For a **unique non-vertical tangent** to exist at $P(a, f(a))$, both secants $PQ$ and $PR$ must approach the exact same finite-slope line as $h \to 0$.

### Right-Hand Derivative and Left-Hand Derivative

1. **Right-Hand Derivative ($Rf'(a)$):**
   The right-hand derivative of $f(x)$ at $x = a$, denoted by $Rf'(a)$, is defined as:

$$
Rf'(a) = \lim_{h \to 0} \frac{f(a + h) - f(a)}{h} \quad (h > 0)
$$

   provided the limit exists and is finite.

2. **Left-Hand Derivative ($Lf'(a)$):**
   The left-hand derivative of $f(x)$ at $x = a$, denoted by $Lf'(a)$, is defined as:

$$
Lf'(a) = \lim_{h \to 0} \frac{f(a - h) - f(a)}{-h} \quad (h > 0)
$$

   provided the limit exists and is finite.

### Condition for Derivability (Differentiability) at $x = a$

A function $f(x)$ is said to be **derivable or differentiable at $x = a$** if and only if:

$$
Rf'(a) = Lf'(a) = \text{finite quantity} = f'(a)
$$

Here, $f'(a)$ is called the **derivative** or **differential coefficient** of $f(x)$ at $x = a$.

Let $p = Rf'(a)$ and $q = Lf'(a)$. The table below summarizes every possible case at $x = a$:

| Case | Condition on $p = Rf'(a)$ and $q = Lf'(a)$ | Differentiability at $x = a$ | Continuity & Geometry at $x = a$ |
| :--- | :--- | :--- | :--- |
| **Smooth point** | $p = q$ (both finite) | Differentiable | Continuous; unique non-vertical tangent at $P(a, f(a))$ |
| **Sharp corner** | $p \ne q$ (both finite) | Not differentiable | Continuous; corner at $x = a$ (no unique tangent) |
| **Vertical tangent / Cusp** | $p$ or $q$ is $\pm \infty$ (not finite) | Not differentiable | May be continuous with a vertical tangent or cusp, or discontinuous |

### Example 4: Piecewise Polynomial Function (Easy)

Determine the values of $x$ for which the following function fails to be continuous or differentiable:

$$
f(x) = \begin{cases} 1 - x, & x < 1 \\ (1 - x)(2 - x), & 1 \le x \le 2 \\ 3 - x, & x > 2 \end{cases}
$$

**Idea / Strategy:** Each piece is a polynomial, so $f(x)$ is continuous and differentiable everywhere except possibly at the boundary points $x = 1$ and $x = 2$. Compute $Lf'$ and $Rf'$ at both points.

**Solution:**

**Step 1: Check differentiability at $x = 1$.**

Here $f(1) = (1 - 1)(2 - 1) = 0$.

- Left-hand derivative at $x = 1$:

$$
Lf'(1) = \lim_{h \to 0} \frac{f(1 - h) - f(1)}{-h} = \lim_{h \to 0} \frac{[1 - (1 - h)] - 0}{-h} = \lim_{h \to 0} \frac{h}{-h} = -1
$$

- Right-hand derivative at $x = 1$:

$$
Rf'(1) = \lim_{h \to 0} \frac{f(1 + h) - f(1)}{h} = \lim_{h \to 0} \frac{[1 - (1 + h)][2 - (1 + h)] - 0}{h}
$$

$$
= \lim_{h \to 0} \frac{(-h)(1 - h)}{h} = \lim_{h \to 0} -(1 - h) = -1
$$

Since $Lf'(1) = Rf'(1) = -1$ (finite), $f(x)$ is **differentiable at $x = 1$** (and hence continuous at $x = 1$).

**Step 2: Check differentiability at $x = 2$.**

Here $f(2) = (1 - 2)(2 - 2) = 0$.

- Left-hand derivative at $x = 2$:

$$
Lf'(2) = \lim_{h \to 0} \frac{f(2 - h) - f(2)}{-h} = \lim_{h \to 0} \frac{[1 - (2 - h)][2 - (2 - h)] - 0}{-h}
$$

$$
= \lim_{h \to 0} \frac{(-1 + h)(h)}{-h} = \lim_{h \to 0} (1 - h) = 1
$$

- Right-hand derivative at $x = 2$:

$$
Rf'(2) = \lim_{h \to 0} \frac{f(2 + h) - f(2)}{h} = \lim_{h \to 0} \frac{[3 - (2 + h)] - 0}{h} = \lim_{h \to 0} \frac{1 - h}{h} \to +\infty
$$

Since $Rf'(2)$ is not finite (and $Lf'(2) \ne Rf'(2)$), $f(x)$ is **not differentiable at $x = 2$**.

**Step 3: Check continuity at $x = 2$.**

$$
\text{LHL} = \lim_{x \to 2^-} (1 - x)(2 - x) = (1 - 2)(2 - 2) = 0
$$

$$
\text{RHL} = \lim_{x \to 2^+} (3 - x) = 3 - 2 = 1
$$

Since $\text{LHL} \ne \text{RHL}$, $f(x)$ is **not continuous at $x = 2$** either.

**Conclusion:** $f(x)$ fails to be both continuous and differentiable at $x = 2$ only.

---

### Example 5: Greatest Integer and Fractional Part Functions (Medium)

Comment on the derivability of $f(x)$ at $x = 1$, where $[\cdot]$ denotes the greatest integer function and $\{\cdot\}$ denotes the fractional part function:

$$
f(x) = \begin{cases} [\cos \pi x], & x \le 1 \\ 2\{x\} - 1, & x > 1 \end{cases}
$$

**Idea / Strategy:** Evaluate $f(1)$ carefully, then compute $Lf'(1)$ and $Rf'(1)$ for small $h > 0$ using the exact behavior of $[\cos(\pi - \pi h)]$ and $\{1 + h\}$.

**Solution:**

First, find $f(1)$:

$$
f(1) = [\cos \pi] = [-1] = -1
$$

Now compute the left-hand derivative at $x = 1$:

$$
Lf'(1) = \lim_{h \to 0} \frac{f(1 - h) - f(1)}{-h} = \lim_{h \to 0} \frac{[\cos(\pi - \pi h)] - (-1)}{-h}
$$

Since $\cos(\pi - \pi h) = -\cos(\pi h)$, and for small $h > 0$ we have $0 < \cos(\pi h) < 1$, it follows that $-1 < -\cos(\pi h) < 0$. Therefore, $[\cos(\pi - \pi h)] = -1$.

$$
Lf'(1) = \lim_{h \to 0} \frac{-1 + 1}{-h} = \lim_{h \to 0} 0 = 0
$$

Next, compute the right-hand derivative at $x = 1$:

$$
Rf'(1) = \lim_{h \to 0} \frac{f(1 + h) - f(1)}{h} = \lim_{h \to 0} \frac{(2\{1 + h\} - 1) - (-1)}{h}
$$

For $0 < h < 1$, $\{1 + h\} = h$, so:

$$
Rf'(1) = \lim_{h \to 0} \frac{2h - 1 + 1}{h} = \lim_{h \to 0} \frac{2h}{h} = 2
$$

Since $Lf'(1) = 0 \ne 2 = Rf'(1)$, **$f(x)$ is not differentiable at $x = 1$** (though both one-sided derivatives are finite, so $f(x)$ is continuous at $x = 1$ with a corner).

---

### Example 6: Nested Modulus Function (Medium)

Find all points where $f(x) = ||x| - 1|$ is not differentiable.

**Idea / Strategy:** Remove the inner and outer modulus signs step by step to write $f(x)$ as a piecewise linear function, then check $Lf'$ and $Rf'$ at each transition point ($x = -1, 0, 1$).

**Solution:**

First, split the outer modulus:

$$
f(x) = \begin{cases} |x| - 1, & |x| - 1 \ge 0 \\ -|x| + 1, & |x| - 1 < 0 \end{cases} = \begin{cases} |x| - 1, & x \le -1 \text{ or } x \ge 1 \\ -|x| + 1, & -1 < x < 1 \end{cases}
$$

Now split $|x|$ at $x = 0$:

$$
f(x) = \begin{cases} -x - 1, & x \le -1 \\ x + 1, & -1 < x < 0 \\ -x + 1, & 0 \le x < 1 \\ x - 1, & x \ge 1 \end{cases}
$$

Each piece is linear, so $f(x)$ is differentiable everywhere except possibly at $x = -1$, $x = 0$, and $x = 1$.

- **At $x = -1$:** $f(-1) = 0$.
  $Lf'(-1) = \lim_{h \to 0} \frac{-(-1 - h) - 1 - 0}{-h} = \lim_{h \to 0} \frac{h}{-h} = -1$, while $Rf'(-1) = \lim_{h \to 0} \frac{(-1 + h) + 1 - 0}{h} = 1$. Since $-1 \ne 1$, not differentiable at $x = -1$.
- **At $x = 0$:** $f(0) = 1$.
  $Lf'(0) = \lim_{h \to 0} \frac{(-h + 1) - 1}{-h} = 1$, while $Rf'(0) = \lim_{h \to 0} \frac{(-h + 1) - 1}{h} = -1$. Since $1 \ne -1$, not differentiable at $x = 0$.
- **At $x = 1$:** $f(1) = 0$.
  $Lf'(1) = \lim_{h \to 0} \frac{-(1 - h) + 1 - 0}{-h} = -1$, while $Rf'(1) = \lim_{h \to 0} \frac{(1 + h) - 1 - 0}{h} = 1$. Since $-1 \ne 1$, not differentiable at $x = 1$.

Thus, $f(x)$ is not differentiable at **$x = -1, 0, 1$**.

---

### Example 7: Finding Parameters for Global Differentiability (JEE Level)

For what triplets of real numbers $(a, b, c)$ with $a \ne 0$ is the function

$$
f(x) = \begin{cases} x, & x \le 1 \\ ax^2 + bx + c, & x > 1 \end{cases}
$$

differentiable for all real $x$?

**Idea / Strategy:** Both $x$ and $ax^2 + bx + c$ are polynomials, so they are differentiable on $(-\infty, 1)$ and $(1, \infty)$ respectively. For differentiability at $x = 1$, we need two conditions: continuity at $x = 1$ and $Lf'(1) = Rf'(1)$.

**Solution:**

**Step 1: Continuity at $x = 1$.**

For $f(x)$ to be differentiable at $x = 1$, it must first be continuous at $x = 1$:

$$
\lim_{x \to 1^-} f(x) = 1, \quad \lim_{x \to 1^+} f(x) = a(1)^2 + b(1) + c = a + b + c, \quad f(1) = 1
$$

Equating these gives:

$$
a + b + c = 1 \quad \text{...(1)}
$$

**Step 2: Equate $Lf'(1)$ and $Rf'(1)$.**

- Left-hand derivative at $x = 1$:

$$
Lf'(1) = \lim_{h \to 0} \frac{f(1 - h) - f(1)}{-h} = \lim_{h \to 0} \frac{(1 - h) - 1}{-h} = \lim_{h \to 0} \frac{-h}{-h} = 1
$$

- Right-hand derivative at $x = 1$:

$$
Rf'(1) = \lim_{h \to 0} \frac{f(1 + h) - f(1)}{h} = \lim_{h \to 0} \frac{a(1 + h)^2 + b(1 + h) + c - 1}{h}
$$

Substitute $1 = a + b + c$ from equation (1):

$$
Rf'(1) = \lim_{h \to 0} \frac{a(1 + 2h + h^2) + b(1 + h) + c - (a + b + c)}{h}
$$

$$
= \lim_{h \to 0} \frac{(2a + b)h + ah^2}{h} = \lim_{h \to 0} (2a + b + ah) = 2a + b
$$

Set $Lf'(1) = Rf'(1)$:

$$
2a + b = 1 \implies b = 1 - 2a
$$

Substitute $b = 1 - 2a$ back into equation (1):

$$
a + (1 - 2a) + c = 1 \implies c = a
$$

Therefore, the required triplets are:

$$
\{(a, 1 - 2a, a) \mid a \in \mathbb{R}, \, a \ne 0\}
$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| **Change in function** | $\Delta f = f(x + \Delta x) - f(x)$ | $\Delta x$ positive or negative |
| **Average rate of change** | $\frac{\Delta f}{\Delta x} = \frac{f(x + \Delta x) - f(x)}{\Delta x}$ | $\Delta x \ne 0$ |
| **Derivative at $x$** | $f'(x) = \frac{df(x)}{dx} = \lim_{\Delta x \to 0} \frac{f(x + \Delta x) - f(x)}{\Delta x}$ | Limit must exist and be finite |
| **Right-hand derivative** | $Rf'(a) = \lim_{h \to 0} \frac{f(a + h) - f(a)}{h}$ | $h > 0$; limit must exist and be finite |
| **Left-hand derivative** | $Lf'(a) = \lim_{h \to 0} \frac{f(a - h) - f(a)}{-h}$ | $h > 0$; limit must exist and be finite |
| **Derivability at $x = a$** | $Rf'(a) = Lf'(a) = \text{finite quantity} = f'(a)$ | Ensures a unique non-vertical tangent at $(a, f(a))$ |

---

## Common Mistakes and JEE Traps

1. **Forgetting the "finite" requirement in $Rf'(a) = Lf'(a)$**
   - **Wrong:** Concluding $f(x) = x^{1/3}$ is differentiable at $x = 0$ because $Rf'(0) = +\infty$ and $Lf'(0) = +\infty$ match.
   - **Right:** Both $Rf'(a)$ and $Lf'(a)$ must equal the same **finite** real number. An infinite limit indicates a vertical tangent, so the function is **not** differentiable at $x = 0$.

2. **Wrong sign in the denominator of $Lf'(a)$**
   - **Wrong:** Writing $Lf'(a) = \lim_{h \to 0} \frac{f(a - h) - f(a)}{h}$ ($h > 0$).
   - **Right:** The change in $x$ from $a$ to $a - h$ is $(a - h) - a = -h$, so $Lf'(a) = \lim_{h \to 0} \frac{f(a - h) - f(a)}{-h}$. Dropping the minus sign flips the sign of $Lf'(a)$!

3. **Differentiating piecewise formulas directly without checking continuity**
   - **Wrong:** Finding $b$ in a piecewise problem by only equating the derivatives of the two branches at $x = a$, while ignoring continuity at $x = a$.
   - **Right:** Differentiability at $x = a$ requires **both** continuity ($f(a^-) = f(a^+) = f(a)$) and $Lf'(a) = Rf'(a)$. Always check continuity first.

---

## Quick Check (Try It Yourself)

1. If $f$ is differentiable at $x = 2$ with $f'(2) = 5$, evaluate $\lim_{h \to 0} \frac{f(2 + 3h) - f(2 - h)}{h}$.

<details>
<summary>Show Answer & Explanation</summary>

Rewrite the numerator by subtracting and adding $f(2)$:

$$\lim_{h \to 0} \frac{[f(2 + 3h) - f(2)] - [f(2 - h) - f(2)]}{h} = \lim_{h \to 0} \left[ 3 \cdot \frac{f(2 + 3h) - f(2)}{3h} + \frac{f(2 - h) - f(2)}{-h} \right]$$

Since $f$ is differentiable at $x = 2$, this equals:

$$3f'(2) + f'(2) = 4f'(2) = 4(5) = 20$$

</details>

2. Check whether $f(x) = |x - 3|$ is differentiable at $x = 3$ using $Lf'(3)$ and $Rf'(3)$.

<details>
<summary>Show Answer & Explanation</summary>

Here $f(3) = |3 - 3| = 0$.

- Right-hand derivative:

$$Rf'(3) = \lim_{h \to 0} \frac{|(3 + h) - 3| - 0}{h} = \lim_{h \to 0} \frac{h}{h} = 1$$

- Left-hand derivative:

$$Lf'(3) = \lim_{h \to 0} \frac{|(3 - h) - 3| - 0}{-h} = \lim_{h \to 0} \frac{h}{-h} = -1$$

Since $Rf'(3) = 1 \ne -1 = Lf'(3)$, $f(x) = |x - 3|$ is **not differentiable** at $x = 3$.

</details>

3. For $f(x) = \begin{cases} x^2, & x \le 1 \\ 2x - 1, & x > 1 \end{cases}$, determine whether $f(x)$ is differentiable at $x = 1$.

<details>
<summary>Show Answer & Explanation</summary>

Here $f(1) = 1^2 = 1$.

- Left-hand derivative:

$$Lf'(1) = \lim_{h \to 0} \frac{(1 - h)^2 - 1}{-h} = \lim_{h \to 0} \frac{1 - 2h + h^2 - 1}{-h} = \lim_{h \to 0} (2 - h) = 2$$

- Right-hand derivative:

$$Rf'(1) = \lim_{h \to 0} \frac{[2(1 + h) - 1] - 1}{h} = \lim_{h \to 0} \frac{2h}{h} = 2$$

Since $Lf'(1) = Rf'(1) = 2$ (finite), $f(x)$ **is differentiable** at $x = 1$, and $f'(1) = 2$.

</details>

