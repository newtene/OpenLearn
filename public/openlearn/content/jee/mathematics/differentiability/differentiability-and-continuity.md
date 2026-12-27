# Differentiability and Continuity

## Introduction

When you look at a curve on a graph, two natural questions arise: Is the curve unbroken, and is it smooth? **Continuity** answers whether the curve has any breaks, jumps, or holes. **Differentiability** answers whether the curve has a unique, non-vertical tangent line at a point meaning it has no sharp corners, cusps, or vertical tangents.

Think of driving along a road. If the road has a sudden cliff or gap, you cannot drive smoothly across it that is a **discontinuity**. Even if the road is completely connected with no gaps, if it makes a sudden, razor-sharp $90^\circ$ turn, your steering wheel would have to snap instantaneously that is a **continuous but non-differentiable** corner. However, if you can steer smoothly through a point with a well-defined direction, the road must be connected there first.

**Prerequisites:** Before starting this lesson, make sure you are comfortable with:
- Evaluating left-hand limits ($\text{LHL}$) and right-hand limits ($\text{RHL}$) at a point $x = a$.
- The definition of continuity at $x = a$: $\lim_{x \to a} f(x) = f(a)$.
- Left-hand derivative ($\text{LHD}$ or $Lf'(a)$) and right-hand derivative ($\text{RHD}$ or $Rf'(a)$) at $x = a$.

---

## 1. The Fundamental Theorem: Differentiability Implies Continuity

**Theorem:** If a function $f(x)$ is derivable (differentiable) at $x = a$, then $f(x)$ is necessarily continuous at $x = a$.

![Visual representation of the derivative of a function as the slope of the tangent line at a point](content/jee/mathematics/application-of-derivatives-aod/assets/derivative-tangent.webp)
*Figure: Geometric meaning of a derivative: at a differentiable point, the curve has a unique non-vertical tangent line.*

In plain English, existence of a finite derivative at $x = a$ forces the function values $f(a + h)$ to approach $f(a)$ as $h \to 0$. If the height of the curve did not approach $f(a)$, the secant slope $\frac{f(a + h) - f(a)}{h}$ would blow up to infinity instead of settling to a finite number $f'(a)$.

### Step-by-Step Limit Proof

Suppose $f(x)$ is differentiable at $x = a$. By definition, its derivative $f'(a)$ exists and is a finite real number:

$$
f'(a) = \lim_{h \to 0} \frac{f(a + h) - f(a)}{h}
$$

For $h \neq 0$, we can write the change in function value $f(a + h) - f(a)$ as:

$$
f(a + h) - f(a) = \left(\frac{f(a + h) - f(a)}{h}\right) h
$$

Now take the limit as $h \to 0$ on both sides:

$$
\lim_{h \to 0} [f(a + h) - f(a)] = \lim_{h \to 0} \left(\frac{f(a + h) - f(a)}{h}\right) \times \lim_{h \to 0} h
$$

Since $\lim_{h \to 0} \frac{f(a + h) - f(a)}{h} = f'(a)$ (finite) and $\lim_{h \to 0} h = 0$, both limits exist finitely, so:

$$
\lim_{h \to 0} [f(a + h) - f(a)] = f'(a) \times 0 = 0
$$

Rearranging gives:

$$
\lim_{h \to 0} f(a + h) = f(a)
$$

This is the exact definition of continuity at $x = a$. Hence, $f(x)$ is continuous at $x = a$.

### Example 1 (Easy): Testing Continuity and Differentiability of a Piecewise Polynomial

Find the values of $x$ where the function

$$
f(x) = \begin{cases} 1 - x, & x < 1 \\ (1 - x)(2 - x), & 1 \le x \le 2 \\ 3 - x, & x > 2 \end{cases}
$$

fails to be continuous or differentiable.

**Idea / Strategy:** Each individual piece is a polynomial, so it is continuous and differentiable on its open interval. We only need to check the boundary points $x = 1$ and $x = 2$ using $\text{LHL}$, $\text{RHL}$, $\text{LHD}$, and $\text{RHD}$.

**Step 1: Check open intervals**
- For $x < 1$: $f(x) = 1 - x$ is a polynomial, hence continuous and differentiable on $(-\infty, 1)$.
- For $1 < x < 2$: $f(x) = (1 - x)(2 - x) = x^2 - 3x + 2$ is a polynomial, hence continuous and differentiable on $(1, 2)$.
- For $x > 2$: $f(x) = 3 - x$ is a polynomial, hence continuous and differentiable on $(2, \infty)$.

**Step 2: Check at $x = 1$**
- **Function value:** $f(1) = (1 - 1)(2 - 1) = 0$.
- **Continuity:**

$$
\text{LHL} = \lim_{x \to 1^-} (1 - x) = 1 - 1 = 0
$$

$$
\text{RHL} = \lim_{x \to 1^+} (1 - x)(2 - x) = (0)(1) = 0
$$

Since $\text{LHL} = \text{RHL} = f(1) = 0$, $f(x)$ is **continuous at $x = 1$**.
- **Differentiability:**

$$
Lf'(1) = \lim_{h \to 0^+} \frac{f(1 - h) - f(1)}{-h} = \lim_{h \to 0^+} \frac{[1 - (1 - h)] - 0}{-h} = \lim_{h \to 0^+} \frac{h}{-h} = -1
$$

$$
Rf'(1) = \lim_{h \to 0^+} \frac{f(1 + h) - f(1)}{h} = \lim_{h \to 0^+} \frac{[1 - (1 + h)][2 - (1 + h)] - 0}{h} = \lim_{h \to 0^+} \frac{(-h)(1 - h)}{h} = \lim_{h \to 0^+} -(1 - h) = -1
$$

Since $Lf'(1) = Rf'(1) = -1$ (finite), $f(x)$ is **differentiable at $x = 1$**.

**Step 3: Check at $x = 2$**
- **Function value:** $f(2) = (1 - 2)(2 - 2) = 0$.
- **Continuity:**

$$
\text{LHL} = \lim_{x \to 2^-} (1 - x)(2 - x) = (-1)(0) = 0
$$

$$
\text{RHL} = \lim_{x \to 2^+} (3 - x) = 3 - 2 = 1
$$

Since $\text{LHL} \neq \text{RHL}$, $f(x)$ is **discontinuous at $x = 2$**.
- **Differentiability:** Because $f(x)$ is not continuous at $x = 2$, by the contrapositive of our theorem, $f(x)$ is **not differentiable at $x = 2$**. (Directly, $Rf'(2) = \lim_{h \to 0^+} \frac{(3 - (2 + h)) - 0}{h} = \lim_{h \to 0^+} \frac{1 - h}{h} \to +\infty$, which is not finite.)

**Conclusion:** $f(x)$ is continuous and differentiable at $x = 1$, and fails to be continuous and differentiable only at $x = 2$.

### Example 2 (JEE Level): Using Differentiability to Prove a Function is Constant

Let $\mathbb{R}$ be the set of real numbers and $f: \mathbb{R} \to \mathbb{R}$ be a differentiable function such that $|f(x) - f(y)| \le |x - y|^3$ for all $x, y \in \mathbb{R}$. If $f(10) = 100$, find the value of $f(20)$.

**Idea / Strategy:** Substitute $x$ with $x + h$ and $y$ with $x$ in the inequality, divide by $|h|$ (for $h \neq 0$), and take the limit as $h \to 0$ to squeeze $|f'(x)|$ to $0$.

**Step 1: Set up the difference quotient**
Replace $x$ by $x + h$ and $y$ by $x$ (with $h \neq 0$):

$$
|f(x + h) - f(x)| \le |h|^3
$$

Divide both sides by $|h| > 0$:

$$
\left|\frac{f(x + h) - f(x)}{h}\right| \le |h|^2
$$

**Step 2: Take the limit as $h \to 0$**
Since $f$ is differentiable everywhere on $\mathbb{R}$, $\lim_{h \to 0} \frac{f(x + h) - f(x)}{h} = f'(x)$:

$$
\lim_{h \to 0} \left|\frac{f(x + h) - f(x)}{h}\right| \le \lim_{h \to 0} |h|^2
$$

$$
|f'(x)| \le 0
$$

Since $|f'(x)| \ge 0$ always, we must have $f'(x) = 0$ for all $x \in \mathbb{R}$.

**Step 3: Deduce $f(x)$**
A differentiable function on $\mathbb{R}$ with $f'(x) = 0$ everywhere is a constant function. Since $f(10) = 100$, we have $f(x) = 100$ for all $x \in \mathbb{R}$.

**Conclusion:** $f(20) = 100$.

---

## 2. The Four Logical Implications (and What Does NOT Follow)

A classic JEE trap is reversing the arrow of the theorem. Understanding all four logical statements saves you from losing easy marks:

![Diagram illustrating the logical connections between continuous and differentiable real-valued functions](assets/continuity-differentiability.webp)
*Figure: Relationship between continuity and differentiability: every differentiable function is continuous, but continuity alone does not guarantee differentiability.*

| Statement | Truth Value | Meaning |
| :--- | :--- | :--- |
| Differentiable $\implies$ Continuous | **Always True** | Existence of a finite derivative guarantees no breaks. |
| Continuous $\not\implies$ Differentiable | **False in general** | A curve can be unbroken yet have a sharp corner (like $|x|$ at $x = 0$) or a vertical tangent (like $x^{1/3}$ at $x = 0$). |
| Not Differentiable $\not\implies$ Not Continuous | **False in general** | Failing differentiability does not mean there is a jump or hole; it could just be a corner. |
| Not Continuous $\implies$ Not Differentiable | **Always True** | This is the contrapositive of the theorem: if a curve breaks at $x = a$, it cannot have a derivative there. |

```mermaid
flowchart LR
    A["Differentiable at x = a"] -->|"Always True"| B["Continuous at x = a"]
    C["Not Continuous at x = a"] -->|"Always True (Contrapositive)"| D["Not Differentiable at x = a"]
    B -.->|"NOT guaranteed (Sharp corner / Vertical tangent)"| A
    D -.->|"NOT guaranteed (Could still be continuous)"| C
```

### Example 3 (Medium): Sharp Corners in Nested Modulus Functions

Find all points of non-differentiability of $f(x) = ||x| - 1|$.

![Graph of the absolute value function y = |x| showing a sharp corner at the origin](assets/absolute-value.webp)
*Figure: The absolute value graph y = |x| is continuous at x = 0 but non-differentiable due to the sharp corner where left-hand and right-hand slopes differ.*

**Idea / Strategy:** Expand the nested absolute values into a piecewise linear function across the critical points where $|x| = 0$ and $|x| - 1 = 0$, then check $\text{LHD}$ and $\text{RHD}$ at each junction and visualize the W-shaped graph.

**Step 1: Piecewise expansion**
First, recall $|x| = -x$ for $x < 0$ and $|x| = x$ for $x \ge 0$. So $|x| - 1$ changes sign at $x = -1$ and $x = 1$, while $|x|$ itself changes formula at $x = 0$:

| Interval | $|x|$ | $|x| - 1$ | Sign of $|x| - 1$ | $f(x) = ||x| - 1|$ |
| :--- | :--- | :--- | :--- | :--- |
| $x < -1$ | $-x$ | $-x - 1$ | Positive ($> 0$) | $-x - 1$ |
| $-1 \le x < 0$ | $-x$ | $-x - 1$ | Non-positive ($\le 0$) | $x + 1$ |
| $0 \le x < 1$ | $x$ | $x - 1$ | Negative ($< 0$) | $1 - x$ |
| $x \ge 1$ | $x$ | $x - 1$ | Non-negative ($\ge 0$) | $x - 1$ |

Thus:

$$
f(x) = \begin{cases} -x - 1, & x < -1 \\ x + 1, & -1 \le x < 0 \\ 1 - x, & 0 \le x < 1 \\ x - 1, & x \ge 1 \end{cases}
$$

**Step 2: Check differentiability on open intervals and at junctions**
On each open interval $(-\infty, -1)$, $(-1, 0)$, $(0, 1)$, and $(1, \infty)$, $f(x)$ is linear and hence differentiable. We check the three junction points:

- **At $x = -1$:**
  - $\text{LHL} = -(-1) - 1 = 0$, $\text{RHL} = -1 + 1 = 0 = f(-1)$ (continuous).
  - $Lf'(-1) = -1$ and $Rf'(-1) = +1$. Since $Lf'(-1) \neq Rf'(-1)$, $f$ is **not differentiable at $x = -1$**.

- **At $x = 0$:**
  - $\text{LHL} = 0 + 1 = 1$, $\text{RHL} = 1 - 0 = 1 = f(0)$ (continuous).
  - $Lf'(0) = +1$ and $Rf'(0) = -1$. Since $Lf'(0) \neq Rf'(0)$, $f$ is **not differentiable at $x = 0$**.

- **At $x = 1$:**
  - $\text{LHL} = 1 - 1 = 0$, $\text{RHL} = 1 - 1 = 0 = f(1)$ (continuous).
  - $Lf'(1) = -1$ and $Rf'(1) = +1$. Since $Lf'(1) \neq Rf'(1)$, $f$ is **not differentiable at $x = 1$**.

**Step 3: Graphical check (V-shaped to W-shaped)**
The graph of $y = |x| - 1$ is a V-shaped graph shifted down by $1$ unit, with its vertex at $(0, -1)$ and $x$-intercepts at $(-1, 0)$ and $(1, 0)$. Applying the outer modulus $y = ||x| - 1|$ reflects the negative portion (between $x = -1$ and $x = 1$) above the $x$-axis, producing a **W-shaped graph** with three sharp corners at $(-1, 0)$, $(0, 1)$, and $(1, 0)$.

**Conclusion:** $f(x) = ||x| - 1|$ is continuous everywhere on $\mathbb{R}$, and its points of non-differentiability are $x = -1, 0, 1$ (3 points).

### Example 4 (Medium): Non-Differentiability of an Implicitly Defined Modulus Function

If $2x + 3|y| = 4y$, determine the continuity and differentiability of $y = f(x)$ on $\mathbb{R}$.

**Idea / Strategy:** Split into two cases based on the sign of $y$ ($y \ge 0$ and $y < 0$) to express $y$ explicitly as a piecewise function of $x$, then test $x = 0$.

**Step 1: Express $y$ as a piecewise function of $x$**
- **Case 1 ($y \ge 0$):** $|y| = y$, so $2x + 3y = 4y \implies y = 2x$. Since $y \ge 0$, this applies when $x \ge 0$.
- **Case 2 ($y < 0$):** $|y| = -y$, so $2x - 3y = 4y \implies 7y = 2x \implies y = \frac{2x}{7}$. Since $y < 0$, this applies when $x < 0$.

Thus:

$$
y = f(x) = \begin{cases} 2x, & x \ge 0 \\ \frac{2x}{7}, & x < 0 \end{cases}
$$

**Step 2: Check continuity and differentiability at $x = 0$**
- **Continuity:** $\text{LHL} = \lim_{x \to 0^-} \frac{2x}{7} = 0$, $\text{RHL} = \lim_{x \to 0^+} 2x = 0$, and $f(0) = 0$. So $f(x)$ is continuous at $x = 0$ (and everywhere else, as both pieces are linear).
- **Differentiability:** $Lf'(0) = \frac{2}{7}$ whereas $Rf'(0) = 2$. Since $Lf'(0) \neq Rf'(0)$, $f(x)$ is **not differentiable at $x = 0$**.

**Conclusion:** $y = f(x)$ is continuous everywhere on $\mathbb{R}$ and non-differentiable at exactly one point ($x = 0$).

---

## 3. Differentiability of Standard Functions and Algebra of Derivatives

Two key properties let us analyze complex expressions quickly without computing limits at every single point:

1. **Standard Elementary Functions:** All polynomial, rational, trigonometric, logarithmic, and exponential functions are **continuous and differentiable in their respective domains**.
   - Polynomials (e.g., $ax^2 + bx + c$): differentiable on all of $\mathbb{R}$.
   - Rational functions $\frac{P(x)}{Q(x)}$: differentiable wherever $Q(x) \neq 0$.
   - Trigonometric functions: $\sin x, \cos x$ on $\mathbb{R}$; $\tan x$ where $\cos x \neq 0$, etc.
   - Logarithmic ($\ln x$): differentiable on $(0, \infty)$; Exponential ($e^x, a^x$): differentiable on $\mathbb{R}$.

2. **Algebra of Differentiable Functions:** If $f(x)$ and $g(x)$ are differentiable at $x = a$, then:
   - $f(x) + g(x)$ is differentiable at $x = a$.
   - $f(x) - g(x)$ is differentiable at $x = a$.
   - $f(x)g(x)$ is differentiable at $x = a$.
   - $\frac{f(x)}{g(x)}$ is differentiable at $x = a$, provided $g(a) \neq 0$.

### Example 5 (Medium): Finding Parameters for Global Differentiability

Find all triplets $(a, b, c)$ with $a \neq 0$ for which the function

$$
f(x) = \begin{cases} x, & x \le 1 \\ ax^2 + bx + c, & \text{otherwise} \end{cases}
$$

is differentiable for all real $x$.

**Idea / Strategy:** Both $x$ and $ax^2 + bx + c$ are polynomials, so they are automatically differentiable on $(-\infty, 1)$ and $(1, \infty)$. Global differentiability reduces to requiring both **continuity** and **differentiability** at $x = 1$.

**Step 1: Enforce continuity at $x = 1$**
- $f(1) = 1$, and $\text{LHL} = \lim_{x \to 1^-} x = 1$.
- $\text{RHL} = \lim_{x \to 1^+} (ax^2 + bx + c) = a + b + c$.
- For continuity at $x = 1$, $\text{LHL} = \text{RHL} = f(1)$:

$$
a + b + c = 1 \quad \text{--- (1)}
$$

**Step 2: Enforce differentiability at $x = 1$**
- **Left-hand derivative:**

$$
Lf'(1) = \lim_{h \to 0^+} \frac{f(1 - h) - f(1)}{-h} = \lim_{h \to 0^+} \frac{(1 - h) - 1}{-h} = \lim_{h \to 0^+} \frac{-h}{-h} = 1
$$

- **Right-hand derivative:**

$$
Rf'(1) = \lim_{h \to 0^+} \frac{f(1 + h) - f(1)}{h} = \lim_{h \to 0^+} \frac{a(1 + h)^2 + b(1 + h) + c - 1}{h}
$$

Expand $(1 + h)^2 = 1 + 2h + h^2$:

$$
Rf'(1) = \lim_{h \to 0^+} \frac{(a + b + c - 1) + (2a + b)h + ah^2}{h}
$$

Using equation (1), $a + b + c - 1 = 0$:

$$
Rf'(1) = \lim_{h \to 0^+} (2a + b + ah) = 2a + b
$$

- Equating $Lf'(1) = Rf'(1)$:

$$
2a + b = 1 \implies b = 1 - 2a \quad \text{--- (2)}
$$

**Step 3: Solve for $c$**
Substitute $b = 1 - 2a$ into equation (1):

$$
a + (1 - 2a) + c = 1 \implies -a + 1 + c = 1 \implies c = a
$$

**Conclusion:** For any $a \neq 0$, the required triplets are $(a, 1 - 2a, a)$.

### Example 6 (JEE Level): Simplifying Using Identities Before Checking Differentiability

Find the number of points of non-differentiability of the function

$$
g(x) = [x^2]\{\cos^2 4x\} + \{x^2\}[\cos^2 4x] + x^2\sin^2 4x + [x^2][\cos^2 4x] + \{x^2\}\{\cos^2 4x\}
$$

in $(-50, 50)$, where $[x]$ and $\{x\}$ denote the greatest integer function and fractional part function of $x$ respectively.

**Idea / Strategy:** Never jump straight into testing jumps of $[x^2]$ and $\{\cos^2 4x\}$! First factor and simplify using the identity $t = [t] + \{t\}$.

**Step 1: Group terms with $[x^2]$ and $\{x^2\}$**
Rearrange $g(x)$ by grouping the terms with $\{\cos^2 4x\}$ and $[\cos^2 4x]$:

$$
g(x) = \{\cos^2 4x\}([x^2] + \{x^2\}) + [\cos^2 4x]([x^2] + \{x^2\}) + x^2\sin^2 4x
$$

**Step 2: Apply $t = [t] + \{t\}$ twice**
Since $[x^2] + \{x^2\} = x^2$:

$$
g(x) = x^2\{\cos^2 4x\} + x^2[\cos^2 4x] + x^2\sin^2 4x
$$

Factor out $x^2$ from the first two terms:

$$
g(x) = x^2(\{\cos^2 4x\} + [\cos^2 4x]) + x^2\sin^2 4x
$$

Since $\{\cos^2 4x\} + [\cos^2 4x] = \cos^2 4x$:

$$
g(x) = x^2\cos^2 4x + x^2\sin^2 4x = x^2(\cos^2 4x + \sin^2 4x) = x^2
$$

**Step 3: Check differentiability of the simplified function**
$g(x) = x^2$ is a polynomial, which is continuous and differentiable everywhere on $\mathbb{R}$, including all of $(-50, 50)$.

**Conclusion:** The number of points of non-differentiability in $(-50, 50)$ is $0$.

---

## Quick Formula Summary

| Concept | Formula / Statement | Condition / Domain |
| :--- | :--- | :--- |
| Differentiability $\implies$ Continuity | $\lim_{h \to 0} [f(a + h) - f(a)] = \lim_{h \to 0} \left(\frac{f(a + h) - f(a)}{h}\right) h = f'(a) \times 0 = 0$ | $f'(a)$ exists finitely |
| Contrapositive | Not Continuous $\implies$ Not Differentiable | At any point $x = a$ |
| Standard Functions | Polynomial, rational, trig, log, exponential are continuous and differentiable | Within their respective domains |
| Algebra of Derivatives | $f + g$, $f - g$, $fg$ are differentiable at $x = a$ | $f, g$ differentiable at $x = a$ |
| Quotient Differentiability | $\frac{f}{g}$ is differentiable at $x = a$ | $f, g$ differentiable at $x = a$ and $g(a) \neq 0$ |

---

## Common Mistakes and JEE Traps

1. **Assuming Continuity Implies Differentiability**
   - **Wrong:** "Since $\text{LHL} = \text{RHL} = f(a)$, the function is smooth, so it must be differentiable at $x = a$."
   - **Right:** Continuity is only a *necessary* condition, not *sufficient*. Always check $Lf'(a) = Rf'(a)$ (finite) after confirming continuity (e.g., $f(x) = ||x| - 1|$ is continuous everywhere but non-differentiable at $x = -1, 0, 1$).

2. **Forgetting to Check Continuity Before Differentiating Piecewise Formulas**
   - **Wrong:** "For $f(x) = \begin{cases} x + 1, & x < 0 \\ x, & x \ge 0 \end{cases}$, the derivative of both pieces is $1$, so $f$ is differentiable at $x = 0$."
   - **Right:** $\text{LHL} = 1 \neq 0 = \text{RHL}$, so $f$ is discontinuous at $x = 0$ and therefore **not differentiable** at $x = 0$. Never just equate formal derivatives without checking continuity first!

3. **Assuming Non-Differentiability Means Discontinuity**
   - **Wrong:** "If $f(x)$ is not differentiable at $x = a$, then $f(x)$ is discontinuous at $x = a$."
   - **Right:** Non-differentiability can happen at a continuous corner or vertical tangent. Only **Not Continuous $\implies$ Not Differentiable** is valid.

---

## Quick Check (Try It Yourself)

**Question 1:** If a function $f(x)$ is continuous at $x = 3$, which of the following MUST be true?
(A) $f(x)$ is differentiable at $x = 3$
(B) $Lf'(3) = Rf'(3)$
(C) $\lim_{x \to 3} f(x) = f(3)$
(D) $f'(3)$ is non-zero

<details>
<summary>Show Answer & Explanation</summary>

**Answer:** (C)

By definition, continuity at $x = 3$ means $\lim_{x \to 3} f(x) = f(3)$. Continuity does not guarantee differentiability, so (A), (B), and (D) need not hold (for example, $f(x) = |x - 3|$ is continuous at $x = 3$ but not differentiable there).

</details>

**Question 2:** Find the values of $a$ and $b$ so that $f(x) = \begin{cases} x^2 + 3x + a, & x \le 1 \\ bx + 2, & x > 1 \end{cases}$ is differentiable at $x = 1$.

<details>
<summary>Show Answer & Explanation</summary>

**Answer:** $a = 3$, $b = 5$.

1. **Continuity at $x = 1$:**

$$\text{LHL} = f(1) = 1 + 3 + a = 4 + a, \quad \text{RHL} = b(1) + 2 = b + 2$$

Equating them gives $4 + a = b + 2 \implies b - a = 2$.

2. **Differentiability at $x = 1$:**

$$Lf'(1) = \lim_{h \to 0^+} \frac{[(1 - h)^2 + 3(1 - h) + a] - (4 + a)}{-h} = \lim_{h \to 0^+} \frac{h^2 - 5h}{-h} = 5$$

$$Rf'(1) = \lim_{h \to 0^+} \frac{[b(1 + h) + 2] - (4 + a)}{h} = \lim_{h \to 0^+} \frac{(b + 2 - 4 - a) + bh}{h} = b$$

Equating $Lf'(1) = Rf'(1)$ gives $b = 5$. Substituting into $b - a = 2$ gives $a = 3$.

</details>

**Question 3:** Let $f(x) = ||x| - 2|$. At how many points in $\mathbb{R}$ is $f(x)$ continuous but NOT differentiable?

<details>
<summary>Show Answer & Explanation</summary>

**Answer:** $3$ points ($x = -2, 0, 2$).

Just like $||x| - 1|$, the graph of $y = |x| - 2$ is V-shaped with vertex at $(0, -2)$ and $x$-intercepts at $(-2, 0)$ and $(2, 0)$. Taking the outer modulus reflects the portion below the $x$-axis upward, creating a W-shaped graph that is continuous everywhere on $\mathbb{R}$ with sharp corners at $x = -2, 0, 2$.

</details>

