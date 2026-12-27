## Introduction

Knowing whether a function is differentiable at a single isolated point is only half the story. In JEE calculus, you are almost always asked about **differentiability over an entire interval** such as $(a, b)$ or $[a, b]$ or asked to **count the points of non-differentiability** of a piecewise or combined function.

Think of a smooth roller-coaster track. Over an open stretch $(a, b)$, the track is smooth if there are no breaks, sharp corners, or vertical drops anywhere along the ride. Over a closed stretch $[a, b]$, you also need the track to have a well-defined entry slope at the start $a$ (looking forward) and a well-defined exit slope at the end $b$ (looking backward).

Before starting this lesson, you should be comfortable with:
- Limits, continuity, and one-sided limits ($\text{LHL}$ and $\text{RHL}$).
- Left-hand derivative ($Lf'(a)$) and right-hand derivative ($Rf'(a)$) at a point $x = a$.
- Basic properties of $|x|$, $[x]$ (greatest integer function), and $\{x\}$ (fractional part function).

---

## Derivability Over an Interval

To test differentiability on an interval, we distinguish between **open intervals** (which have no endpoints) and **closed intervals** (which include both endpoints).

![Graph of a smooth curve with a tangent line at a point illustrating the derivative](content/jee/mathematics/application-of-derivatives-aod/assets/derivative-tangent.webp)
*Figure: A unique non-vertical tangent line at each interior point illustrates differentiability over an open interval.*

### 1. Differentiability Over an Open Interval $(a, b)$

A function $f(x)$ is said to be **differentiable (or derivable) over an open interval $(a, b)$** if it is differentiable at **every** point $c \in (a, b)$. That is, for every $c \in (a, b)$:

$$
Lf'(c) = Rf'(c) = \text{finite}
$$

where

$$
Lf'(c) = \lim_{h \to 0^+} \frac{f(c - h) - f(c)}{-h}, \qquad Rf'(c) = \lim_{h \to 0^+} \frac{f(c + h) - f(c)}{h}
$$

In plain English, every interior point $c$ has a unique, non-vertical tangent line. Standard functions polynomials, rational functions, trigonometric, logarithmic, and exponential functions are continuous and differentiable everywhere in their respective domains.

### 2. Differentiability Over a Closed Interval $[a, b]$

A function $f(x)$ is said to be **differentiable over a closed interval $[a, b]$** if it satisfies three conditions:
1. $f(x)$ is differentiable at every interior point $c \in (a, b)$.
2. The **right-hand derivative** at the left endpoint $a$ exists and is finite:

$$
Rf'(a) = \lim_{h \to 0^+} \frac{f(a + h) - f(a)}{h}
$$

3. The **left-hand derivative** at the right endpoint $b$ exists and is finite:

$$
Lf'(b) = \lim_{h \to 0^+} \frac{f(b - h) - f(b)}{-h}
$$

Why do we only check one-sided derivatives at $a$ and $b$? Because the interval $[a, b]$ only contains points to the right of $a$ and to the left of $b$. You cannot approach $a$ from the left or $b$ from the right without leaving $[a, b]$.

```mermaid
flowchart TD
    A["Check differentiability of f(x) on [a, b]"] --> B["1. Check all interior points c in (a, b)"]
    B --> C["Does Lf'(c) = Rf'(c) = finite for all c in (a, b)?"]
    C -- No --> F["Not differentiable on [a, b]"]
    C -- Yes --> D["2. Check left endpoint x = a: Does Rf'(a) exist and is it finite?"]
    D -- No --> F
    D -- Yes --> E["3. Check right endpoint x = b: Does Lf'(b) exist and is it finite?"]
    E -- No --> F
    E -- Yes --> G["f(x) is differentiable on [a, b]"]
```

---

### Example 1: Checking Endpoint and Interior Differentiability on a Closed Interval

Test the differentiability of $f(x) = x^{2/3}$ on the intervals $[1]$ and $[1, 2]$.

**Idea / Strategy:** Check interior points first using standard differentiation rules, then check the one-sided derivatives at the endpoints.

**Step 1: Check interior differentiability**

For any $x \neq 0$, $f(x) = x^{2/3}$ has derivative:

$$
f'(x) = \frac{2}{3}x^{-1/3} = \frac{2}{3x^{1/3}}
$$

This is finite for every $x \in (0, 1)$ and every $x \in (1, 2)$.

**Step 2: Check endpoints of $[1]$**

At the left endpoint $x = 0$, compute the right-hand derivative $Rf'(0)$:

$$
Rf'(0) = \lim_{h \to 0^+} \frac{f(0 + h) - f(0)}{h} = \lim_{h \to 0^+} \frac{h^{2/3} - 0}{h} = \lim_{h \to 0^+} \frac{1}{h^{1/3}} \to +\infty
$$

Because $Rf'(0)$ is not finite (the curve has a vertical tangent at $x = 0$), $f(x)$ is **not differentiable** on $[1]$.

**Step 3: Check endpoints of $[1, 2]$**

- At $x = 1$: $Rf'(1) = \frac{2}{3(1)^{1/3}} = \frac{2}{3}$ (finite).
- At $x = 2$: $Lf'(2) = \frac{2}{3(2)^{1/3}}$ (finite).

Since $f$ is differentiable on $(1, 2)$ and both endpoint one-sided derivatives exist finitely, $f(x) = x^{2/3}$ **is differentiable** on $[1, 2]$.

---

### Example 2: Continuity and Differentiability of a Piecewise Exponential Function on $(-5, 4)$

Discuss the continuity and differentiability in $(-5, 4)$ of:

$$
f(x) = \begin{cases} e^{-|x|}, & -5 < x < 0 \\ -e^{-|x-1|} + e^{-1} + 1, & 0 \le x < 2 \\ e^{-|x-2|}, & 2 \le x < 4 \end{cases}
$$

**Idea / Strategy:** Remove all absolute value bars by splitting the domain at $x = 0, 1, 2$. Since each piece is an exponential function (differentiable everywhere on its open sub-interval), only the boundary points $x = 0, 1, 2$ can fail continuity or differentiability.

**Step 1: Rewrite $f(x)$ without modulus bars**

| Sub-interval | Sign of $|x|$, $|x-1|$, $|x-2|$ | Simplified $f(x)$ |
| :--- | :--- | :--- |
| $-5 < x < 0$ | $|x| = -x$ | $e^{x}$ |
| $0 \le x < 1$ | $|x - 1| = 1 - x$ | $-e^{x - 1} + e^{-1} + 1$ |
| $1 \le x < 2$ | $|x - 1| = x - 1$ | $-e^{1 - x} + e^{-1} + 1$ |
| $2 \le x < 4$ | $|x - 2| = x - 2$ | $e^{2 - x}$ |

On each open sub-interval $(-5, 0)$, $(0, 1)$, $(1, 2)$, and $(2, 4)$, $f(x)$ is an exponential function, so it is continuous and differentiable there. Now we test $x = 0, 1, 2$.

**Step 2: Test at $x = 0$**

- Function value: $f(0) = -e^{0 - 1} + e^{-1} + 1 = 1$.
- Limits:

$$
\text{LHL} = \lim_{x \to 0^-} e^x = 1, \qquad \text{RHL} = \lim_{x \to 0^+} \left(-e^{x - 1} + e^{-1} + 1\right) = 1
$$

Since $\text{LHL} = \text{RHL} = f(0) = 1$, $f(x)$ is **continuous** at $x = 0$.

- One-sided derivatives:

$$
Lf'(0) = \lim_{h \to 0^+} \frac{f(0 - h) - f(0)}{-h} = \lim_{h \to 0^+} \frac{e^{-h} - 1}{-h} = \lim_{h \to 0^+} \frac{1 - e^{-h}}{h} = 1
$$

$$
Rf'(0) = \lim_{h \to 0^+} \frac{f(0 + h) - f(0)}{h} = \lim_{h \to 0^+} \frac{\left(-e^{h - 1} + e^{-1} + 1\right) - 1}{h} = \lim_{h \to 0^+} \frac{e^{-1}(1 - e^h)}{h} = -e^{-1}
$$

Since $Lf'(0) = 1 \neq -e^{-1} = Rf'(0)$, $f(x)$ is **not differentiable** at $x = 0$.

**Step 3: Test at $x = 1$**

- Function value: $f(1) = -e^{1 - 1} + e^{-1} + 1 = e^{-1}$.
- Limits:

$$
\text{LHL} = \lim_{x \to 1^-} \left(-e^{x - 1} + e^{-1} + 1\right) = e^{-1}, \qquad \text{RHL} = \lim_{x \to 1^+} \left(-e^{1 - x} + e^{-1} + 1\right) = e^{-1}
$$

Since $\text{LHL} = \text{RHL} = f(1) = e^{-1}$, $f(x)$ is **continuous** at $x = 1$.

- One-sided derivatives:

$$
Lf'(1) = \lim_{h \to 0^+} \frac{f(1 - h) - f(1)}{-h} = \lim_{h \to 0^+} \frac{\left(-e^{-h} + e^{-1} + 1\right) - e^{-1}}{-h} = \lim_{h \to 0^+} \frac{1 - e^{-h}}{-h} = -1
$$

$$
Rf'(1) = \lim_{h \to 0^+} \frac{f(1 + h) - f(1)}{h} = \lim_{h \to 0^+} \frac{\left(-e^{-h} + e^{-1} + 1\right) - e^{-1}}{h} = \lim_{h \to 0^+} \frac{1 - e^{-h}}{h} = 1
$$

Since $Lf'(1) = -1 \neq 1 = Rf'(1)$, $f(x)$ is **not differentiable** at $x = 1$.

**Step 4: Test at $x = 2$**

- Function value: $f(2) = e^{2 - 2} = 1$.
- Limits:

$$
\text{LHL} = \lim_{x \to 2^-} \left(-e^{1 - x} + e^{-1} + 1\right) = -e^{-1} + e^{-1} + 1 = 1, \qquad \text{RHL} = \lim_{x \to 2^+} e^{2 - x} = 1
$$

Since $\text{LHL} = \text{RHL} = f(2) = 1$, $f(x)$ is **continuous** at $x = 2$.

- One-sided derivatives:

$$
Lf'(2) = \lim_{h \to 0^+} \frac{f(2 - h) - f(2)}{-h} = \lim_{h \to 0^+} \frac{\left(-e^{h - 1} + e^{-1} + 1\right) - 1}{-h} = \lim_{h \to 0^+} \frac{e^{-1}(1 - e^h)}{-h} = e^{-1}
$$

$$
Rf'(2) = \lim_{h \to 0^+} \frac{f(2 + h) - f(2)}{h} = \lim_{h \to 0^+} \frac{e^{-h} - 1}{h} = -1
$$

Since $Lf'(2) = e^{-1} \neq -1 = Rf'(2)$, $f(x)$ is **not differentiable** at $x = 2$.

**Conclusion:** $f(x)$ is **continuous everywhere** on $(-5, 4)$ and **differentiable everywhere on $(-5, 4)$ except at $x = 0, 1, 2$** (3 points of non-differentiability).

---

## Algebra of Differentiability and the Four Key Notes

When both $f(x)$ and $g(x)$ are differentiable at $x = a$, the algebra rules are completely predictable:
- $f(x) + g(x)$, $f(x) - g(x)$, and $f(x)g(x)$ are **always differentiable** at $x = a$.
- $\frac{f(x)}{g(x)}$ is **differentiable** at $x = a$ provided $g(a) \neq 0$.

However, what happens when **one or both** functions are **non-differentiable** at $x = a$? A huge JEE trap is assuming the combination must also be non-differentiable. In reality, **non-differentiable pieces can smooth each other out or cancel each other's corners**.

### Note 1: Differentiable $\times$ Non-Differentiable Can Be Differentiable

If $f(x)$ is differentiable at $x = a$ and $g(x)$ is non-differentiable at $x = a$, their product $h(x) = f(x)g(x)$ **can still be differentiable** at $x = a$.

**How does this happen?** When $f(a) = 0$ and $g(x)$ is continuous (or bounded) near $x = a$, the factor $f(x)$ "pulls" the difference quotient to zero from both sides:

$$
h(x) = x|x| = \begin{cases} x^2, & x \ge 0 \\ -x^2, & x < 0 \end{cases}
$$

Here $f(x) = x$ is differentiable at $x = 0$ (with $f(0) = 0$) and $g(x) = |x|$ is non-differentiable at $x = 0$. Yet for $h(x) = x|x|$:

$$
Rh'(0) = \lim_{h \to 0^+} \frac{h^2 - 0}{h} = 0, \qquad Lh'(0) = \lim_{h \to 0^+} \frac{-(-h)^2 - 0}{-h} = 0
$$

So $h'(0) = 0$ exists, making $x|x|$ differentiable at $x = 0$.

### Note 2: Non-Differentiable $\times$ Non-Differentiable Can Be Differentiable

If both $f(x)$ and $g(x)$ are non-differentiable at $x = a$, their product $f(x)g(x)$ **can still be differentiable** at $x = a$.

**Example:** Let $f(x) = |x|$ and $g(x) = -|x|$. Both have a sharp corner at $x = 0$ and are non-differentiable at $x = 0$. Their product is:

$$
h(x) = |x| \cdot (-|x|) = -|x|^2 = -x^2
$$

Since $-x^2$ is a polynomial, $h(x)$ is differentiable everywhere, including at $x = 0$ with $h'(0) = 0$.

### Note 3: Non-Differentiable $+$ Non-Differentiable Can Be Differentiable

If both $f(x)$ and $g(x)$ are non-differentiable at $x = a$, their sum $f(x) + g(x)$ **can still be differentiable** at $x = a$.

**Example:** Again take $f(x) = |x|$ and $g(x) = -|x|$, both non-differentiable at $x = 0$. Their sum is:

$$
h(x) = |x| + (-|x|) = 0
$$

The constant zero function is differentiable everywhere, with $h'(0) = 0$.

### Note 4: Differentiable at $x = a$ Does Not Imply $f'(x)$ Is Continuous at $x = a$

If $f(x)$ is differentiable at $x = a$, we know $f(x)$ itself must be continuous at $x = a$. However, **its derivative function $f'(x)$ does NOT have to be continuous at $x = a$**.

![Graph of x squared sin(1/x) squeezed between y = x^2 and y = -x^2](assets/x2-sin-1-over-x.webp)
*Figure: The curve oscillates faster near zero yet stays trapped between the parabolas, making it differentiable at zero with a discontinuous derivative.*

**Proof by Counterexample:** Consider

$$
f(x) = \begin{cases} x^2 \sin\left(\frac{1}{x}\right), & x \neq 0 \\ 0, & x = 0 \end{cases}
$$

**Step 1: Check differentiability at $x = 0$**

$$
f'(0) = \lim_{h \to 0} \frac{f(0 + h) - f(0)}{h} = \lim_{h \to 0} \frac{h^2 \sin(1/h) - 0}{h} = \lim_{h \to 0} h \sin\left(\frac{1}{h}\right)
$$

Since $-|h| \le h \sin(1/h) \le |h|$ and $\lim_{h \to 0} |h| = 0$, by the Sandwich Theorem:

$$
f'(0) = 0
$$

So $f(x)$ is differentiable at $x = 0$.

**Step 2: Compute $f'(x)$ for $x \neq 0$ and test continuity of $f'(x)$ at $x = 0$**

Using the product rule and chain rule for $x \neq 0$:

$$
f'(x) = 2x \sin\left(\frac{1}{x}\right) + x^2 \cos\left(\frac{1}{x}\right) \cdot \left(-\frac{1}{x^2}\right) = 2x \sin\left(\frac{1}{x}\right) - \cos\left(\frac{1}{x}\right)
$$

As $x \to 0$, $2x\sin(1/x) \to 0$, but $\cos(1/x)$ oscillates endlessly between $-1$ and $1$ without approaching any limit. Therefore, $\lim_{x \to 0} f'(x)$ **does not exist**, so $f'(x)$ is **discontinuous** at $x = 0$.

---

### Example 3: Point of Non-Differentiability of an Implicitly Defined Function

If $2x + 3|y| = 4y$, then $y = f(x)$ is:
(A) discontinuous at one point
(B) non-differentiable at one point
(C) discontinuous and non-differentiable at the same point
(D) continuous and differentiable everywhere

**Idea / Strategy:** Split the equation into cases $y \ge 0$ and $y < 0$ to write $y$ explicitly as a piecewise function of $x$, then check continuity and differentiability at the joining point.

**Step 1: Solve for $y$ in terms of $x$**

- **Case 1 ($y \ge 0$):** $|y| = y$, so

$$
2x + 3y = 4y \implies y = 2x
$$

Since $y \ge 0$, we need $2x \ge 0 \implies x \ge 0$.

- **Case 2 ($y < 0$):** $|y| = -y$, so

$$
2x - 3y = 4y \implies 7y = 2x \implies y = \frac{2x}{7}
$$

Since $y < 0$, we need $\frac{2x}{7} < 0 \implies x < 0$.

Thus:

$$
y = f(x) = \begin{cases} 2x, & x \ge 0 \\ \frac{2x}{7}, & x < 0 \end{cases}
$$

**Step 2: Check continuity and differentiability at $x = 0$**

- $\text{LHL} = \lim_{x \to 0^-} \frac{2x}{7} = 0$, $\text{RHL} = \lim_{x \to 0^+} 2x = 0$, and $f(0) = 0$, so $f(x)$ is **continuous** at $x = 0$.
- $Lf'(0) = \frac{2}{7}$ and $Rf'(0) = 2$. Since $Lf'(0) \neq Rf'(0)$, $f(x)$ is **non-differentiable** at $x = 0$.

For all $x \neq 0$, $f(x)$ is a linear function, hence continuous and differentiable. Therefore, $f(x)$ is non-differentiable at **one point** ($x = 0$). **Answer: (B)**.

---

### Example 4: Counting Points of Non-Differentiability of a Combined $[x]$ and $\{x\}$ Function

Find the number of points of non-differentiability of the function

$$
g(x) = [x^2]\{\cos^2 4x\} + \{x^2\}[\cos^2 4x] + x^2\sin^2 4x + [x^2][\cos^2 4x] + \{x^2\}\{\cos^2 4x\}
$$

in $(-50, 50)$, where $[x]$ and $\{x\}$ denote the greatest integer function and fractional part function of $x$ respectively:
(A) $98$
(B) $99$
(C) $100$
(D) $0$

**Idea / Strategy:** Never count jump points of $[x^2]$ and $[\cos^2 4x]$ before simplifying! Use the fundamental identity $u = [u] + \{u\}$ to factor and collapse the expression first.

**Step 1: Group terms sharing $\{\cos^2 4x\}$ and $[\cos^2 4x]$**

$$
g(x) = \{\cos^2 4x\}\left([x^2] + \{x^2\}\right) + [\cos^2 4x]\left([x^2] + \{x^2\}\right) + x^2\sin^2 4x
$$

**Step 2: Apply $[x^2] + \{x^2\} = x^2$**

$$
g(x) = x^2\{\cos^2 4x\} + x^2[\cos^2 4x] + x^2\sin^2 4x
$$

**Step 3: Factor out $x^2$ and apply $\{\cos^2 4x\} + [\cos^2 4x] = \cos^2 4x$**

$$
g(x) = x^2\left(\{\cos^2 4x\} + [\cos^2 4x]\right) + x^2\sin^2 4x
$$

$$
g(x) = x^2\cos^2 4x + x^2\sin^2 4x = x^2\left(\cos^2 4x + \sin^2 4x\right) = x^2
$$

**Step 4: Count points of non-differentiability in $(-50, 50)$**

Since $g(x) = x^2$ is a polynomial, it is differentiable at every real number, so it has **$0$ points of non-differentiability** in $(-50, 50)$. **Answer: (D)**.

---

## Quick Formula Summary

| Concept | Formula / Criterion | Condition / Domain |
| :--- | :--- | :--- |
| Derivability on $(a, b)$ | $Lf'(c) = Rf'(c) = \text{finite}$ | Must hold for every $c \in (a, b)$ |
| Derivability on $[a, b]$ | Differentiable on $(a, b)$, plus finite $Rf'(a)$ and $Lf'(b)$ | Endpoints $a, b$ need one-sided derivatives only |
| Algebra of differentiable functions | $f \pm g$, $f \cdot g$ differentiable; $f/g$ differentiable | Both $f, g$ differentiable at $a$; $g(a) \neq 0$ for quotient |
| Product with one non-diff. factor | $f(x)g(x)$ can be differentiable at $a$ | Typically when $f(a) = 0$ and $f$ is diff., $g$ bounded |
| Sum / product of two non-diff. | $f + g$ or $f \cdot g$ can be differentiable at $a$ | Kinks/jumps cancel (e.g., $|x|$ and $-|x|$) |
| Continuity of $f'(x)$ | $f$ differentiable at $a \not\Rightarrow f'$ continuous at $a$ | Classic counterexample: $x^2\sin(1/x)$ at $x = 0$ |

---

## Common Mistakes and JEE Traps

- **Wrong:** "If $f$ is differentiable on $(a, b)$ and continuous on $[a, b]$, then $f$ is differentiable on $[a, b]$."
  **Right:** You must also verify that $Rf'(a)$ and $Lf'(b)$ exist and are finite. For instance, $\sqrt{x}$ is continuous on $[1]$ and differentiable on $(0, 1)$, but $Rf'(0) \to +\infty$, so it is **not** differentiable on $[1]$.

- **Wrong:** "If $f$ is differentiable at $a$ and $g$ is non-differentiable at $a$, then $f(x)g(x)$ is definitely non-differentiable at $a$."
  **Right:** If $f(a) = 0$, the product can be differentiable (for example, $x|x|$ at $x = 0$). Always test $LHD$ and $RHD$ directly instead of guessing.

- **Wrong:** "Count the discontinuities of $[x^2]$ and $[\cos^2 4x]$ separately to count non-differentiable points of a combined expression."
  **Right:** Always simplify using $u = [u] + \{u\}$ and trigonometric identities first the discontinuous parts often combine into a completely smooth function like $x^2$.

---

## Quick Check (Try It Yourself)

**Question 1:** For $f(x) = \sqrt{1 - x^2}$ on $[-1, 1]$, is $f$ differentiable on $(-1, 1)$? Is it differentiable on $[-1, 1]$?

<details>
<summary>Show Answer & Explanation</summary>

$f(x) = \sqrt{1 - x^2}$ is **differentiable on $(-1, 1)$**, because for every $x \in (-1, 1)$, $f'(x) = \frac{-x}{\sqrt{1 - x^2}}$ exists and is finite.

However, it is **not differentiable on $[-1, 1]$**, because at the endpoints:

$$Rf'(-1) = \lim_{h \to 0^+} \frac{\sqrt{1 - (-1 + h)^2} - 0}{h} = \lim_{h \to 0^+} \frac{\sqrt{2h - h^2}}{h} = \lim_{h \to 0^+} \sqrt{\frac{2}{h} - 1} \to +\infty$$

Similarly, $Lf'(1) \to -\infty$. Since the endpoint one-sided derivatives are not finite, $f$ is not differentiable on $[-1, 1]$.

</details>

**Question 2:** Let $f(x) = x^2$ and $g(x) = |x|$. Without expanding piecewise first, can $f(x)g(x)$ be differentiable at $x = 0$? Verify by finding its derivative at $x = 0$.

<details>
<summary>Show Answer & Explanation</summary>

Yes, $h(x) = x^2|x|$ is differentiable at $x = 0$ (here $f(0) = 0$ smooths out the corner of $|x|$).

For $x \ge 0$, $h(x) = x^3$; for $x < 0$, $h(x) = -x^3$. Checking at $x = 0$:

$$Rh'(0) = \lim_{h \to 0^+} \frac{h^3 - 0}{h} = 0, \qquad Lh'(0) = \lim_{h \to 0^+} \frac{-(-h)^3 - 0}{-h} = \lim_{h \to 0^+} (-h^2) = 0$$

Since $Lh'(0) = Rh'(0) = 0$, $h(x)$ is differentiable at $x = 0$ with $h'(0) = 0$.

</details>

**Question 3:** Does the existence of $f'(0)$ guarantee that $\lim_{x \to 0} f'(x) = f'(0)$? Give a counterexample if false.

<details>
<summary>Show Answer & Explanation</summary>

No. Differentiability of $f$ at $x = 0$ guarantees that $f$ is continuous at $x = 0$, **not** that $f'$ is continuous at $x = 0$.

Counterexample:

$$f(x) = \begin{cases} x^2 \sin\left(\frac{1}{x}\right), & x \neq 0 \\ 0, & x = 0 \end{cases}$$

Here $f'(0) = 0$, but for $x \neq 0$, $f'(x) = 2x\sin\left(\frac{1}{x}\right) - \cos\left(\frac{1}{x}\right)$, which has no limit as $x \to 0$.

</details>

