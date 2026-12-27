# Continuity in an Interval and Algebra of Continuous Functions

## Introduction

Testing continuity at a single point tells you whether a graph has a break at that exact spot, but in JEE calculus you almost always need to know whether a function is **unbroken across an entire interval** such as $(a, b)$, $[a, b]$, or all of $\mathbb{R}$. Theorems like the Intermediate Value Theorem, differentiability on an interval, and definite integration all depend on continuity over an interval rather than just at one point.

Think of **continuity on an interval** like inspecting a bridge: it is not enough to check that one bolt is tight; you must verify that every span is connected and that both ends meet the road smoothly. Instead of testing infinitely many points one by one, **continuity of standard functions** and the **algebra of continuous functions** let you prove continuity over entire intervals in seconds, leaving only boundary points and piecewise junction points to check by hand.

**Prerequisites:** You should be comfortable with evaluating left-hand limits (LHL), right-hand limits (RHL), and the definition of continuity of $f(x)$ at a point $x = a$:

$$
\lim_{x \to a^-} f(x) = \lim_{x \to a^+} f(x) = f(a) = \text{finite quantity}
$$

---

## Continuity of a Function in an Interval

![Graph of a continuous function defined on a closed interval (3)](assets/closed-interval-range.webp)
*Figure: An unbroken curve on the closed interval [3], illustrating continuity at every interior point along with finite one-sided limits at the endpoints.*

### 1. Continuity in an Open Interval $(a, b)$

**Intuition:** An open interval $(a, b)$ has no endpoints included every point $c \in (a, b)$ has room on both its left and its right inside the interval. Therefore, continuity on $(a, b)$ simply means the function has no breaks at any interior point.

**Formal Definition:** A function $f(x)$ is said to be **continuous in $(a, b)$** if $f$ is continuous at each and every point belonging to $(a, b)$. That is, for every $c \in (a, b)$:

$$
\lim_{x \to c^-} f(x) = \lim_{x \to c^+} f(x) = f(c) = \text{finite quantity}
$$

### 2. Continuity in a Closed Interval $[a, b]$

**Intuition:** A closed interval $[a, b]$ includes its two endpoints $x = a$ and $x = b$. At the left endpoint $x = a$, the function might not even be defined to the left of $a$ (or its behavior for $x < a$ is outside the interval), so we only require approaching $a$ from the **right** (inside the interval). Similarly, at the right endpoint $x = b$, we only require approaching $b$ from the **left** (inside the interval).

**Formal Definition:** A function $f(x)$ is said to be **continuous in a closed interval $[a, b]$** if all three of the following conditions hold:

1. **$f$ is continuous in the open interval $(a, b)$** (continuous at every interior point $c \in (a, b)$).
2. **$f$ is right-continuous at $a$**, i.e.,

$$
\lim_{x \to a^+} f(x) = f(a) = \text{a finite quantity}
$$

3. **$f$ is left-continuous at $b$**, i.e.,

$$
\lim_{x \to b^-} f(x) = f(b) = \text{a finite quantity}
$$

| Interval Type | Interior Points | Left Endpoint $a$ | Right Endpoint $b$ |
| :--- | :--- | :--- | :--- |
| Open $(a, b)$ | Continuous at every $c \in (a, b)$ | Not required | Not required |
| Closed $[a, b]$ | Continuous at every $c \in (a, b)$ | $\lim_{x \to a^+} f(x) = f(a)$ (finite) | $\lim_{x \to b^-} f(x) = f(b)$ (finite) |

```mermaid
flowchart TD
    A["Test continuity of f(x) on [a, b]"] --> B["1. Check open interval (a, b)"]
    B --> C{"Continuous at every point in (a, b)?"}
    C -- No --> D["Discontinuous on [a, b]"]
    C -- Yes --> E["2. Check right continuity at x = a: lim(x->a+) f(x) = f(a)"]
    E --> F{"Finite and equal?"}
    F -- No --> D
    F -- Yes --> G["3. Check left continuity at x = b: lim(x->b-) f(x) = f(b)"]
    G --> H{"Finite and equal?"}
    H -- No --> D
    H -- Yes --> I["f(x) is continuous on [a, b]"]
```

### Example 1: Endpoint Continuity on a Closed Interval

Test the continuity of the function

$$
f(x) = \begin{cases} 2x + 3, & -2 \le x < 0 \\ x^2 + 3, & 0 \le x < 3 \end{cases}
$$

on the closed interval $[-2, 0]$.

**Idea / Strategy:** Check the three conditions for continuity on a closed interval $[a, b] = [-2, 0]$: continuity on the open interval $(-2, 0)$, right-continuity at $x = -2$, and left-continuity at $x = 0$.

**Step 1: Open interval $(-2, 0)$**
For every $x \in (-2, 0)$, $f(x) = 2x + 3$, which is a polynomial. Every polynomial is continuous everywhere, so $f(x)$ is continuous on $(-2, 0)$.

**Step 2: Right-continuity at $x = -2$**
At the left endpoint $x = -2$:

$$
\lim_{x \to -2^+} f(x) = \lim_{x \to -2^+} (2x + 3) = 2(-2) + 3 = -1
$$

And the function value is:

$$
f(-2) = 2(-2) + 3 = -1
$$

Since $\lim_{x \to -2^+} f(x) = f(-2) = -1$ (a finite quantity), $f$ is right-continuous at $x = -2$.

**Step 3: Left-continuity at $x = 0$**
At the right endpoint $x = 0$:

$$
\lim_{x \to 0^-} f(x) = \lim_{x \to 0^-} (2x + 3) = 2(0) + 3 = 3
$$

And the function value (from the second branch, since $0 \le x < 3$ includes $x = 0$) is:

$$
f(0) = 0^2 + 3 = 3
$$

Since $\lim_{x \to 0^-} f(x) = f(0) = 3$ (a finite quantity), $f$ is left-continuous at $x = 0$.

**Conclusion:** All three conditions are satisfied, so $f(x)$ is **continuous on $[-2, 0]$**.

---

### Example 2: Continuity of a Four-Branch Piecewise Function

Discuss the continuity of

![Graph of a piecewise function with a jump discontinuity where left-hand and right-hand limits differ](assets/jump-discontinuity.webp)
*Figure: A piecewise function showing a jump discontinuity at a junction point where the left-hand limit and right-hand limit do not match.*

$$
f(x) = \begin{cases} -x - 1, & x < -2 \\ 2x + 3, & -2 \le x < 0 \\ x^2 + 3, & 0 \le x < 3 \\ x^3 - 15, & x \ge 3 \end{cases}
$$

**Idea / Strategy:** On each open subinterval between the breakpoints, $f(x)$ is a polynomial and is automatically continuous. We only need to test the three junction points $x = -2$, $x = 0$, and $x = 3$ by comparing LHL, RHL, and the function value.

**Step 1: Open intervals**
In each of the four open intervals $(-\infty, -2)$, $(-2, 0)$, $(0, 3)$, and $(3, \infty)$, $f(x)$ is defined as a polynomial function. Therefore, $f(x)$ is continuous in each of these four open intervals.

**Step 2: Test at $x = -2$**

$$
\lim_{x \to -2^-} f(x) = \lim_{x \to -2^-} (-x - 1) = -(-2) - 1 = 2 - 1 = 1
$$

$$
\lim_{x \to -2^+} f(x) = \lim_{x \to -2^+} (2x + 3) = 2(-2) + 3 = -1
$$

Since $\lim_{x \to -2^-} f(x) \neq \lim_{x \to -2^+} f(x)$, $\lim_{x \to -2} f(x)$ does not exist. Hence, $f(x)$ is **discontinuous at $x = -2$**.

**Step 3: Test at $x = 0$**

$$
\lim_{x \to 0^-} f(x) = \lim_{x \to 0^-} (2x + 3) = 2(0) + 3 = 3
$$

$$
\lim_{x \to 0^+} f(x) = \lim_{x \to 0^+} (x^2 + 3) = 0^2 + 3 = 3
$$

$$
f(0) = 0^2 + 3 = 3
$$

Since $\lim_{x \to 0^-} f(x) = \lim_{x \to 0^+} f(x) = f(0) = 3$, $f(x)$ is **continuous at $x = 0$**.

**Step 4: Test at $x = 3$**

$$
\lim_{x \to 3^-} f(x) = \lim_{x \to 3^-} (x^2 + 3) = 3^2 + 3 = 12
$$

$$
\lim_{x \to 3^+} f(x) = \lim_{x \to 3^+} (x^3 - 15) = 3^3 - 15 = 27 - 15 = 12
$$

$$
f(3) = 3^3 - 15 = 12
$$

Since $\lim_{x \to 3^-} f(x) = \lim_{x \to 3^+} f(x) = f(3) = 12$, $f(x)$ is **continuous at $x = 3$**.

**Conclusion:** $f(x)$ is continuous at all points in $\mathbb{R}$ except at $x = -2$, i.e., $f(x)$ is continuous on $\mathbb{R} - \{-2\}$.

---

## Continuity of Standard Functions in Their Domains

**Intuition:** You never need to compute $\lim_{x \to c} f(x) = f(c)$ from scratch for basic building-block functions. Every standard elementary function polynomials, trigonometric functions, exponential functions, and logarithmic functions is **continuous at every point in its domain**.

**Key Rule:** Continuity is only discussed at points that lie **in the domain** of the function. A point outside the domain (such as $x = 0$ for $\ln x$ or $x = \frac{\pi}{2}$ for $\tan x$) is excluded from the domain of continuity.

| Function Family | Example | Domain (Where It Is Continuous) |
| :--- | :--- | :--- |
| Polynomial | $P(x) = a_n x^n + \dots + a_0$ | $\mathbb{R}$ |
| Trigonometric | $\sin x, \cos x$ | $\mathbb{R}$ |
| Trigonometric | $\tan x$ | $\mathbb{R} - \left\{(2n+1)\frac{\pi}{2} : n \in \mathbb{Z}\right\}$ |
| Exponential | $a^x$ ($a > 0$), $e^x$ | $\mathbb{R}$ |
| Logarithmic | $\log_a x$ ($a > 0, a \neq 1$), $\ln x$ | $(0, \infty)$ |

### Example 3: Continuity of Rational Functions in Their Domains

Discuss the continuity of $f(x) = \frac{x + 1}{x - 1}$ and $g(x) = \frac{1}{x - 2}$ in their respective domains.

**Idea / Strategy:** Both $f(x)$ and $g(x)$ are rational functions (ratios of polynomials). Identify the points where each denominator becomes zero to find their domains, and note that rational functions are continuous throughout their domains.

**Step 1: Analyze $f(x) = \frac{x + 1}{x - 1}$**
The numerator $x + 1$ and denominator $x - 1$ are polynomials, so they are continuous everywhere on $\mathbb{R}$.
The denominator vanishes when $x - 1 = 0 \implies x = 1$.
Thus, the domain of $f(x)$ is $\mathbb{R} - \{1\}$, and $f(x)$ is **continuous at every point in $\mathbb{R} - \{1\}$**.

**Step 2: Analyze $g(x) = \frac{1}{x - 2}$**
The numerator $1$ (constant polynomial) and denominator $x - 2$ are polynomials.
The denominator vanishes when $x - 2 = 0 \implies x = 2$.
Thus, the domain of $g(x)$ is $\mathbb{R} - \{2\}$, and $g(x)$ is **continuous at every point in $\mathbb{R} - \{2\}$**.

---

### Example 4: Continuity of a Composite Rational Function

For $f(x) = \frac{x + 1}{x - 1}$ and $g(x) = \frac{1}{x - 2}$, discuss the continuity of $(f \circ g)(x)$ in its domain.

**Idea / Strategy:** A composite function $f(g(x))$ is continuous at $x = a$ if $g$ is continuous at $x = a$ and $f$ is continuous at $g(a)$. Check where $g(x)$ is undefined AND where $g(x)$ lands outside the domain of $f$.

**Step 1: Check the domain of $g(x)$**
$g(x) = \frac{1}{x - 2}$ is not defined at $x = 2$, so $x = 2$ cannot be in the domain of $(f \circ g)(x)$. For all $x \neq 2$, $g(x)$ is continuous.

**Step 2: Check where $g(x)$ is outside the domain of $f$**
$f(u) = \frac{u + 1}{u - 1}$ is continuous everywhere except at $u = 1$. So $(f \circ g)(x) = f(g(x))$ fails to be defined when $g(x) = 1$:

$$
\frac{1}{x - 2} = 1 \implies x - 2 = 1 \implies x = 3
$$

**Step 3: Write the explicit composite expression (verification)**
For $x \notin \{2, 3\}$:

$$
(f \circ g)(x) = \frac{\frac{1}{x - 2} + 1}{\frac{1}{x - 2} - 1} = \frac{x - 1}{3 - x}
$$

Notice that even though $x - 2$ cancels algebraically, $x = 2$ is still excluded from the domain of $f \circ g$ because $g(2)$ is undefined!

**Conclusion:** $(f \circ g)(x)$ is **continuous in its domain $\mathbb{R} - \{2, 3\}$**.

---

## Algebra of Continuous Functions

**Intuition:** Just as limits obey arithmetic rules (sum, difference, constant multiple, product, and quotient), continuity is preserved under the same arithmetic operations. If two functions have no breaks at $x = c$, combining them with $+$, $-$, $\times$, or $\div$ (as long as you do not divide by zero) also produces a function with no break at $x = c$.

**Theorem:** If $f(x)$ and $g(x)$ are two functions that are continuous at $x = c$, then:

1. **Sum and Difference:** $F_1(x) = f(x) \pm g(x)$ is continuous at $x = c$.
2. **Scalar Multiple:** $F_2(x) = K f(x)$, where $K$ is any real number, is continuous at $x = c$.
3. **Product:** $F_3(x) = f(x)g(x)$ is continuous at $x = c$.
4. **Quotient:** If $g(c) \neq 0$, then $F_4(x) = \frac{f(x)}{g(x)}$ is continuous at $x = c$.

**Step-by-Step Proof:**
Since $f(x)$ and $g(x)$ are continuous at $x = c$, we know that:

$$
\lim_{x \to c} f(x) = f(c) \quad \text{and} \quad \lim_{x \to c} g(x) = g(c)
$$

where both $f(c)$ and $g(c)$ are finite quantities. Applying the limit laws:

- **For $F_1(x) = f(x) \pm g(x)$:**

$$
\lim_{x \to c} [f(x) \pm g(x)] = \lim_{x \to c} f(x) \pm \lim_{x \to c} g(x) = f(c) \pm g(c) = F_1(c)
$$

- **For $F_2(x) = K f(x)$:**

$$
\lim_{x \to c} [K f(x)] = K \lim_{x \to c} f(x) = K f(c) = F_2(c)
$$

- **For $F_3(x) = f(x)g(x)$:**

$$
\lim_{x \to c} [f(x)g(x)] = \left(\lim_{x \to c} f(x)\right)\left(\lim_{x \to c} g(x)\right) = f(c)g(c) = F_3(c)
$$

- **For $F_4(x) = \frac{f(x)}{g(x)}$ when $g(c) \neq 0$:**

$$
\lim_{x \to c} \frac{f(x)}{g(x)} = \frac{\lim_{x \to c} f(x)}{\lim_{x \to c} g(x)} = \frac{f(c)}{g(c)} = F_4(c)
$$

In all four cases, the limit at $x = c$ exists, is finite, and equals the function value at $x = c$.

### Example 5: Continuity of Quotients and Combinations

Let $f(x) = e^x \sin x$ and $g(x) = x^2 - 4$. Determine where $h(x) = \frac{f(x)}{g(x)}$ is continuous.

**Idea / Strategy:** Use the continuity of standard functions ($e^x$, $\sin x$, and polynomials) together with the product and quotient rules for continuous functions, checking where the denominator $g(x)$ equals zero.

**Step 1: Continuity of $f(x)$ and $g(x)$**
- $e^x$ is exponential and $\sin x$ is trigonometric; both are continuous on $\mathbb{R}$. By the product rule $F_3(x) = e^x \sin x$, $f(x)$ is continuous on $\mathbb{R}$.
- $g(x) = x^2 - 4$ is a polynomial, so it is continuous on $\mathbb{R}$.

**Step 2: Check the denominator condition $g(c) \neq 0$**
Set $g(x) = 0$:

$$
x^2 - 4 = 0 \implies (x - 2)(x + 2) = 0 \implies x = 2 \text{ or } x = -2
$$

**Conclusion:** By the quotient rule $F_4(x) = \frac{f(x)}{g(x)}$, $h(x)$ is continuous at every $x \in \mathbb{R} - \{-2, 2\}$.

---

### Example 6: JEE Level   Finding Unknown Constants Using Continuity at a Junction

Let

$$
f(x) = \begin{cases} \dfrac{a(1 - x\sin x) + b\cos x + 5}{x^2}, & x < 0 \\ 3, & x = 0 \\ \left(1 + \dfrac{cx + dx^3}{x^2}\right)^{1/x}, & x > 0 \end{cases}
$$

If $f(x)$ is continuous at $x = 0$, find the values of $a, b, c,$ and $d$.

**Idea / Strategy:** For $f(x)$ to be continuous at $x = 0$, both the left-hand limit ($x \to 0^-$) and the right-hand limit ($x \to 0^+$) must exist finitely and equal $f(0) = 3$. Use Taylor expansions for $x < 0$ and the standard exponential limit $\lim_{t \to 0} (1 + t)^{1/t} = e$ for $x > 0$.

**Step 1: Evaluate the Left-Hand Limit ($x \to 0^-$)**
Using the standard expansions $\sin x = x - \frac{x^3}{3!} + \dots$ and $\cos x = 1 - \frac{x^2}{2!} + \dots$:

$$
\lim_{x \to 0^-} \frac{a(1 - x\sin x) + b\cos x + 5}{x^2} = \lim_{x \to 0^-} \frac{(a + b + 5) + \left(-a - \frac{b}{2}\right)x^2 + \dots}{x^2} = 3
$$

For this limit to exist finitely, the constant term in the numerator must be $0$:

$$
a + b + 5 = 0
$$

And the coefficient of $x^2$ must equal $3$:

$$
-a - \frac{b}{2} = 3
$$

Adding the two equations:

$$
(a + b + 5) + \left(-a - \frac{b}{2}\right) = 0 + 3 \implies \frac{b}{2} + 5 = 3 \implies \frac{b}{2} = -2 \implies b = -4
$$

Substituting $b = -4$ into $a + b + 5 = 0$:

$$
a - 4 + 5 = 0 \implies a = -1
$$

**Step 2: Evaluate the Right-Hand Limit ($x \to 0^+$)**

$$
\lim_{x \to 0^+} \left(1 + \frac{cx + dx^3}{x^2}\right)^{1/x} = 3
$$

For this limit to exist finitely (as a $1^\infty$ indeterminate form), the term added to $1$ must tend to $0$:

$$
\lim_{x \to 0^+} \frac{cx + dx^3}{x^2} = 0 \implies \lim_{x \to 0^+} \left(\frac{c}{x} + dx\right) = 0 \implies c = 0
$$

With $c = 0$, the limit simplifies to:

$$
\lim_{x \to 0^+} (1 + dx)^{1/x} = \lim_{x \to 0^+} \left[(1 + dx)^{\frac{1}{dx}}\right]^d = e^d
$$

Equating this to $f(0) = 3$:

$$
e^d = 3 \implies d = \ln 3
$$

**Conclusion:** $a = -1$, $b = -4$, $c = 0$, and $d = \ln 3$.

---

## Quick Formula Summary

| Concept | Formula / Condition | Condition / Domain |
| :--- | :--- | :--- |
| Continuity in $(a, b)$ | $\lim_{x \to c^-} f(x) = \lim_{x \to c^+} f(x) = f(c)$ (finite) | Must hold for every $c \in (a, b)$ |
| Continuity in $[a, b]$ | Continuous in $(a, b)$, $\lim_{x \to a^+} f(x) = f(a)$, $\lim_{x \to b^-} f(x) = f(b)$ | Both endpoint limits must be finite |
| Standard functions | Polynomial, trigonometric, exponential, logarithmic | Continuous at every point in their domain |
| Sum / Difference | $F_1(x) = f(x) \pm g(x)$ continuous at $x = c$ | $f, g$ continuous at $x = c$ |
| Scalar multiple | $F_2(x) = K f(x)$ continuous at $x = c$ | $f$ continuous at $x = c$, $K \in \mathbb{R}$ |
| Product | $F_3(x) = f(x)g(x)$ continuous at $x = c$ | $f, g$ continuous at $x = c$ |
| Quotient | $F_4(x) = \frac{f(x)}{g(x)}$ continuous at $x = c$ | $f, g$ continuous at $x = c$ and $g(c) \neq 0$ |

---

## Common Mistakes and JEE Traps

1. **Testing two-sided limits at closed-interval endpoints**
   - **Wrong:** Saying $f(x)$ is discontinuous on $[a, b]$ because $\lim_{x \to a^-} f(x)$ does not exist or differs from $f(a)$.
   - **Right:** For continuity on $[a, b]$, only check **right-continuity** at $a$ ($\lim_{x \to a^+} f(x) = f(a)$) and **left-continuity** at $b$ ($\lim_{x \to b^-} f(x) = f(b)$).

2. **Forgetting to exclude denominator zeros in quotients and composites**
   - **Wrong:** Canceling $(x - 2)$ in $(f \circ g)(x)$ for $f(x) = \frac{x+1}{x-1}$ and $g(x) = \frac{1}{x-2}$ and claiming it is continuous at $x = 2$.
   - **Right:** Continuity must be discussed only at points in the domain of the function. Since $g(2)$ is undefined and $g(3) = 1$ makes $f$ undefined, $(f \circ g)(x)$ is continuous only on $\mathbb{R} - \{2, 3\}$.

3. **Assuming a piecewise function is continuous at every junction point**
   - **Wrong:** Concluding that because each branch is a polynomial, the whole piecewise function is continuous on $\mathbb{R}$.
   - **Right:** Each polynomial branch guarantees continuity only on its **open** interval. You must explicitly check LHL, RHL, and $f(c)$ at every junction point.

---

## Quick Check (Try It Yourself)

**Question 1:** Suppose $f(x)$ is continuous on $(1, 5)$, $\lim_{x \to 1^+} f(x) = f(1) = 4$, and $\lim_{x \to 5^-} f(x) = 7$ while $f(5) = 9$. Is $f(x)$ continuous on $[1, 2]$?

<details>
<summary>Show Answer & Explanation</summary>

**No**, $f(x)$ is not continuous on $[1, 2]$.

For continuity on $[1, 2]$, $f$ must be continuous on $(1, 5)$, right-continuous at $1$, and left-continuous at $5$. Although $f$ is continuous on $(1, 5)$ and right-continuous at $1$ ($\lim_{x \to 1^+} f(x) = f(1) = 4$), it fails left-continuity at $5$ because:

$$\lim_{x \to 5^-} f(x) = 7 \neq 9 = f(5)$$

</details>

**Question 2:** If $f(x)$ and $g(x)$ are continuous at $x = 4$ with $f(4) = 5$ and $g(4) = 0$, which of the following is guaranteed to be continuous at $x = 4$: $F_1(x) = f(x) - 3g(x)$ or $F_4(x) = \frac{f(x)}{g(x)}$?

<details>
<summary>Show Answer & Explanation</summary>

Only **$F_1(x) = f(x) - 3g(x)$** is guaranteed to be continuous at $x = 4$.

By the algebra of continuous functions, $3g(x)$ is continuous at $x = 4$ (scalar multiple rule) and $f(x) - 3g(x)$ is continuous at $x = 4$ (difference rule). However, $F_4(x) = \frac{f(x)}{g(x)}$ requires $g(4) \neq 0$, and here $g(4) = 0$, so $F_4(x)$ is not even defined at $x = 4$.

</details>

**Question 3:** Find all points of discontinuity of

$$h(x) = \begin{cases} x + 4, & x < 1 \\ 2x + 3, & 1 \le x < 2 \\ x^2 + 3, & x \ge 2 \end{cases}$$

<details>
<summary>Show Answer & Explanation</summary>

$h(x)$ is **continuous everywhere on $\mathbb{R}$** (zero points of discontinuity).

- On $(-\infty, 1)$, $(1, 2)$, and $(2, \infty)$, $h(x)$ is a polynomial, so it is continuous on each open interval.
- At $x = 1$: $\lim_{x \to 1^-} (x + 4) = 5$, $\lim_{x \to 1^+} (2x + 3) = 5$, and $h(1) = 5$. Continuous at $x = 1$.
- At $x = 2$: $\lim_{x \to 2^-} (2x + 3) = 7$, $\lim_{x \to 2^+} (x^2 + 3) = 7$, and $h(2) = 7$. Continuous at $x = 2$.

</details>

