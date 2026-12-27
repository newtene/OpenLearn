## Introduction

When we study a function $f: A \to B$, knowing its domain and range is only half the story. In JEE Mathematics, we also need to know **how** elements of the domain $A$ connect to elements of the co-domain $B$. Specifically, two fundamental questions arise:

1. **Uniqueness of outputs:** Can two different inputs produce the same output, or does every distinct input have its own distinct output?
2. **Coverage of the co-domain:** Does the function hit every single element in the co-domain $B$, or are some elements in $B$ left untouched?

Think of assigning seats in an examination hall. If $A$ is the set of students and $B$ is the set of seats, a **one-one (injective)** mapping means no two students share the same seat. An **onto (surjective)** mapping means every seat in the hall is occupied. When both happen together every student gets a unique seat and no seat is empty we have a **bijective** mapping, which is the exact condition needed for a function to be invertible.

**Prerequisites:** Before diving in, make sure you are comfortable with finding the **domain and range** of standard functions, **quadratic expressions**, basic **trigonometric ranges**, and **first-derivative sign tests** ($f'(x)$) for increasing and decreasing functions.

---

## One-One (Injective) and Many-One Functions

![Arrow diagram of an injective (one-one) function from set X to set Y](assets/injective-mapping.webp)
*Figure: An injective (one-one) mapping: every distinct element in the domain maps to a distinct element in the co-domain, though some co-domain elements may remain unmapped.*

### Definitions and Algebraic Tests

A function $f: A \to B$ is called a **one-one function** (or **injective mapping**) if different elements of $A$ have different $f$-images in $B$.

Mathematically, for any $x_1, x_2 \in A$:

$$
f(x_1) = f(x_2) \iff x_1 = x_2 \quad \text{or equivalently} \quad x_1 \neq x_2 \iff f(x_1) \neq f(x_2)
$$

A function $f: A \to B$ is called a **many-one function** (not injective) if two or more elements of $A$ have the same $f$-image in $B$. That is, there exist $x_1, x_2 \in A$ such that:

$$
f(x_1) = f(x_2) \quad \text{with} \quad x_1 \neq x_2
$$

### The Horizontal Line Test (Graphical Method)

If you have the graph of $y = f(x)$, draw horizontal lines (lines parallel to the $x$-axis, $y = k$):

![Horizontal line test failing for a many-one function](assets/horizontal-test-fail.webp)
*Figure: Horizontal line test: a many-one function is intersected at two or more points by some horizontal line.*

![Horizontal line test passing for a one-one function](assets/horizontal-test-ok.webp)
*Figure: Horizontal line test: a one-one function is intersected at most once by any horizontal line.*

- If **every** line parallel to the $x$-axis cuts the graph of $f$ at **at most one point**, then $f$ is **one-one**.
- If **any** line parallel to the $x$-axis cuts the graph of $f$ at **at least two points**, then $f$ is **many-one**.

### Calculus Test (Strict Monotonicity)

If a continuous function $f(x)$ is **always increasing** or **always decreasing** throughout its entire domain, then $f(x)$ is **one-one**.

In terms of the derivative $f'(x)$:

- $f'(x) \ge 0$ for all $x$ in the domain, with $f'(x) = 0$ holding at **discrete (isolated) points only** $\implies f$ is strictly increasing $\implies$ **one-one**.
- $f'(x) \le 0$ for all $x$ in the domain, with $f'(x) = 0$ holding at **discrete points only** $\implies f$ is strictly decreasing $\implies$ **one-one**.
- If $f'(x)$ changes sign (e.g., positive in one interval and negative in another, creating a local maximum or minimum), the function turns around and fails the horizontal line test $\implies$ **many-one**.

### Standard One-One vs. Many-One Rules

- **All linear functions** $f(x) = ax + b$ ($a \neq 0$) on $\mathbb{R}$ are **one-one**.
- **All trigonometric functions** in their natural domains are **many-one** (because they are periodic).
- **All even-degree polynomials** defined on $\mathbb{R}$ are **many-one**.
- **Linear by Linear** functions, $f(x) = \frac{ax + b}{cx + d}$ (with $ad - bc \neq 0$), are **one-one**.
- **Quadratic by Quadratic** functions, $f(x) = \frac{a_1 x^2 + b_1 x + c_1}{a_2 x^2 + b_2 x + c_2}$ with **no common factor** between numerator and denominator, are **many-one**.

### Example 1: Checking Injectivity via Monotonicity

Find whether $f(x) = x + \cos x$ is one-one on $\mathbb{R}$.

**Idea / Strategy:** Since $f(x)$ is a sum of an algebraic and a trigonometric function, solving $f(x_1) = f(x_2)$ directly is messy. Instead, differentiate $f(x)$ and check if $f'(x)$ keeps a constant sign.

**Step 1: Identify the domain and differentiate.**
The domain of $f(x)$ is $\mathbb{R}$. Differentiating with respect to $x$:

$$
f'(x) = 1 - \sin x
$$

**Step 2: Analyze the sign of $f'(x)$.**
Since $-1 \le \sin x \le 1$ for all $x \in \mathbb{R}$, we have:

$$
1 - \sin x \ge 0 \quad \forall x \in \mathbb{R}
$$

**Step 3: Check where $f'(x) = 0$.**
Equality $f'(x) = 0$ holds only when $\sin x = 1$, i.e., at $x = 2n\pi + \frac{\pi}{2}$ ($n \in \mathbb{Z}$). These are **discrete points**, not an entire interval.

**Conclusion:** $f(x)$ is strictly increasing on $\mathbb{R}$. Therefore, $f(x)$ is **one-one**.

### Example 2: Parameter Condition for Injectivity of a Rational Function

Let $f(x) = \frac{x^2 + 3x + a}{x^2 + x + 1}$, where $f: \mathbb{R} \to \mathbb{R}$. Find the values of the parameter $a$ so that $f$ is one-one.

**Idea / Strategy:** First check that the denominator never vanishes on $\mathbb{R}$ (its discriminant is $1 - 4 = -3 < 0$, so domain is indeed $\mathbb{R}$). For $f$ to be one-one on $\mathbb{R}$, it must be strictly monotonic, so $f'(x)$ must not change sign.

**Step 1: Differentiate using the quotient rule.**

$$
f'(x) = \frac{(x^2 + x + 1)(2x + 3) - (x^2 + 3x + a)(2x + 1)}{(x^2 + x + 1)^2}
$$

Expand both products in the numerator:

$$
(x^2 + x + 1)(2x + 3) = 2x^3 + 5x^2 + 5x + 3
$$

$$
(x^2 + 3x + a)(2x + 1) = 2x^3 + 7x^2 + (2a + 3)x + a
$$

Subtracting the second from the first gives:

$$
f'(x) = \frac{-2x^2 + 2(1 - a)x + (3 - a)}{(x^2 + x + 1)^2}
$$

**Step 2: Test if the numerator can stay non-positive (or non-negative).**
Let $g(x) = -2x^2 + 2(1 - a)x + (3 - a)$. Since the leading coefficient of $g(x)$ is $-2 < 0$, $g(x)$ can stay $\le 0$ for all $x \in \mathbb{R}$ only if its discriminant $D \le 0$:

$$
D = [2(1 - a)]^2 - 4(-2)(3 - a) = 4(1 - a)^2 + 8(3 - a)
$$

$$
D = 4(1 - 2a + a^2 + 6 - 2a) = 4(a^2 - 4a + 7) = 4\left[(a - 2)^2 + 3\right]
$$

**Step 3: Draw the conclusion.**
Since $(a - 2)^2 \ge 0$, we have $D \ge 12 > 0$ for **all** real values of $a$. Thus $g(x)$ always has two distinct real roots, meaning $f'(x)$ always changes sign on $\mathbb{R}$. Hence $f(x)$ is never monotonic.

**Conclusion:** **No value of $a$** makes $f(x)$ one-one. (This also confirms the general rule that a quadratic-by-quadratic function on $\mathbb{R} \to \mathbb{R}$ with no common factor is many-one.)

---

## Onto (Surjective) and Into Functions

![Arrow diagram of a surjective (onto) function from set X to set Y](assets/surjective-mapping.webp)
*Figure: A surjective (onto) mapping: every element in the co-domain is the image of at least one element in the domain (Range = Co-domain).*

### Definitions

A function $f: A \to B$ is called an **onto function** (or **surjective mapping**) if every element in the co-domain $B$ is the $f$-image of at least one element in the domain $A$. Formally:

$$
f: A \to B \text{ is surjective} \iff \forall b \in B, \; \exists a \in A \text{ such that } f(a) = b
$$

In practice, this gives the golden test for surjectivity:

$$
\text{Range of } f = \text{Co-domain of } f
$$

A function $f: A \to B$ is called an **into function** if there exists at least one element in the co-domain $B$ that is **not** the image of any element in $A$. Equivalently:

$$
\text{Range of } f \subsetneq \text{Co-domain of } f
$$

### Key Rules for Onto vs. Into on $\mathbb{R} \to \mathbb{R}$

1. **Odd-degree polynomial** defined from $\mathbb{R} \to \mathbb{R}$ is **always onto** (its range is always $\mathbb{R}$, e.g., $f(x) = x^3 + x + 1$).
2. **Even-degree polynomial** defined from $\mathbb{R} \to \mathbb{R}$ is **always many-one and into** (its range is never $\mathbb{R}$, e.g., $y = x^4 + x + 1$).
3. **Quadratic by Quadratic** without any common factor defined from $\mathbb{R} \to \mathbb{R}$ is **always many-one and into** (e.g., $y = \frac{x^2 - x + 1}{x^2 + x + 1}$).

### Example 3: Proving a Function is Into on $\mathbb{N} \to \mathbb{R}$

Let $f: \mathbb{N} \to \mathbb{R}$ be defined as $f(x) = x - 1000$. Show that $f(x)$ is an into function.

**Idea / Strategy:** Express $x$ in terms of $y = f(x)$ and check whether every $y$ in the co-domain $\mathbb{R}$ produces a valid pre-image $x \in \mathbb{N}$.

**Step 1: Solve for $x$ in terms of $y$.**

$$
y = x - 1000 \implies x = y + 1000
$$

**Step 2: Check against the domain $\mathbb{N}$.**
For $x$ to belong to the domain $\mathbb{N} = \{1, 2, 3, \dots\}$, we need $y + 1000 \ge 1$ and $y + 1000 \in \mathbb{N}$. In particular, for any $y \le -1000$, we get $x = y + 1000 \le 0 \notin \mathbb{N}$ (and non-integer values of $y$ also have no pre-image in $\mathbb{N}$).

**Conclusion:** Elements in the co-domain $\mathbb{R}$ such as $y = -1000$ have no pre-image in $\mathbb{N}$, so $\text{Range} \subsetneq \mathbb{R}$. Hence $f(x)$ is an **into** function.

### Example 4: Cubic Polynomial on $\mathbb{R} \to \mathbb{R}$

Identify whether the function $f(x) = -x^3 + 3x^2 - 2x + 4$ for $f: \mathbb{R} \to \mathbb{R}$ is onto or into.

**Idea / Strategy:** Check the degree of the polynomial and compare its range with the co-domain $\mathbb{R}$.

**Step 1: Determine the range.**
$f(x)$ is a polynomial of degree $3$ (odd degree) with real coefficients, defined on $\mathbb{R}$. As $x \to -\infty$, $f(x) \to +\infty$; as $x \to +\infty$, $f(x) \to -\infty$. Since every polynomial is continuous on $\mathbb{R}$, by the Intermediate Value Property its range is $(-\infty, \infty) = \mathbb{R}$.

**Step 2: Compare range and co-domain.**
Here $\text{Range} = \mathbb{R} = \text{Co-domain}$.

**Conclusion:** The function is **onto**.

### Example 5: Finding the Co-domain for Surjectivity of a Quadratic

Let $f: [1] \to A$ be defined by $f(x) = x^2 - 2x + 3$. Find whether $f(x)$ is injective or not. Also find the set $A$ if $f(x)$ is surjective.

**Idea / Strategy:** Restricting the domain to $[1]$ means we must check monotonicity on $[1]$ using $f'(x)$ and find the exact minimum and maximum values of $f(x)$ on $[1]$.

**Step 1: Check injectivity using $f'(x)$.**

$$
f'(x) = 2x - 2 = 2(x - 1)
$$

| Interval | Sign of $f'(x)$ | Behavior of $f(x)$ |
| :--- | :--- | :--- |
| $0 \le x < 1$ | Negative ($-$) | Decreasing |
| $1 < x \le 3$ | Positive ($+$) | Increasing |

Since $f'(x)$ changes sign from negative to positive at $x = 1 \in (0, 3)$, $f(x)$ is non-monotonic on $[1]$. Hence $f(x)$ is **not injective** (it is many-one).

**Step 2: Find the range on $[1]$ for surjectivity.**
Evaluate $f(x)$ at the critical point $x = 1$ and the endpoints $x = 0, 3$:

$$
f(1) = 1^2 - 2(1) + 3 = 2 \quad \text{(minimum value)}
$$

$$
f(0) = 0^2 - 2(0) + 3 = 3
$$

$$
f(3) = 3^2 - 2(3) + 3 = 6 \quad \text{(maximum value)}
$$

Since $f(x)$ is continuous on $[1]$, its range is $[2, 3]$.

**Conclusion:** $f(x)$ is **not injective**, and for $f(x)$ to be surjective, the co-domain $A$ must equal the range, so **$A = [2, 3]$**.

### Example 6: Parameter Condition for Surjectivity (JEE Level)

Let $f: \mathbb{R} \to [2]$ be defined by $f(x) = \log_{\frac{\sqrt{13}}{2}}(\sin^2 x + \sin x + a)$. Find the set of values of $a$ for which $f$ is onto.

**Idea / Strategy:** For $f$ to be onto $[2]$, the range of $f$ must equal $[2]$. Complete the square in $\sin x$ to find the exact range of the inner quadratic $\sin^2 x + \sin x + a$, then match the log output to $[2]$.

**Step 1: Find the range of $\sin^2 x + \sin x + a$.**
Complete the square in $\sin x$:

$$
\sin^2 x + \sin x + a = \left(\sin x + \frac{1}{2}\right)^2 - \frac{1}{4} + a
$$

Since $-1 \le \sin x \le 1$, we have:

$$
-\frac{1}{2} \le \sin x + \frac{1}{2} \le \frac{3}{2} \implies 0 \le \left(\sin x + \frac{1}{2}\right)^2 \le \frac{9}{4}
$$

Subtracting $\frac{1}{4}$ from all sides:

$$
-\frac{1}{4} \le \left(\sin x + \frac{1}{2}\right)^2 - \frac{1}{4} \le 2
$$

Adding $a$, the inner expression $g(x) = \sin^2 x + \sin x + a$ has the exact range:

$$
\left[a - \frac{1}{4}, \; a + 2\right]
$$

**Step 2: Match the logarithmic range to $[2]$.**
Note that the base $\frac{\sqrt{13}}{2} > 1$ (since $\sqrt{13} > 3 > 2$), so $\log_{\frac{\sqrt{13}}{2}}(t)$ is strictly increasing. For the range of $f(x) = \log_{\frac{\sqrt{13}}{2}}(g(x))$ to be $[2]$, the minimum of $g(x)$ must map to $0$ and the maximum must map to $2$:

$$
\log_{\frac{\sqrt{13}}{2}}\left(a - \frac{1}{4}\right) = 0 \implies a - \frac{1}{4} = \left(\frac{\sqrt{13}}{2}\right)^0 = 1 \implies a = \frac{5}{4}
$$

**Step 3: Verify the upper endpoint and domain.**
When $a = \frac{5}{4}$, the upper endpoint of $g(x)$ is:

$$
a + 2 = \frac{5}{4} + 2 = \frac{13}{4} = \left(\frac{\sqrt{13}}{2}\right)^2 \implies \log_{\frac{\sqrt{13}}{2}}\left(\frac{13}{4}\right) = 2
$$

Also $g(x) \ge 1 > 0$ for all $x \in \mathbb{R}$, so the logarithm is well-defined everywhere on $\mathbb{R}$.

**Conclusion:** The required set of values of $a$ is **$\left\{\frac{5}{4}\right\}$**.

---

## The Four Mapping Combinations and Bijective Mappings

Combining the two independent properties (Injectivity and Surjectivity) partitions all functions $f: A \to B$ into **four mutually exclusive types**:

![Arrow diagram of a bijective (one-one and onto) function from set X to set Y](assets/bijection-mapping.webp)
*Figure: A bijective mapping: both one-one and onto, establishing an exact one-to-one pairing between domain and co-domain.*

| Classification | Injective (One-One)? | Surjective (Onto)? | Key Condition |
| :--- | :--- | :--- | :--- |
| **One-One Onto (Bijective)** | Yes | Yes | Distinct inputs $\to$ distinct outputs, and $\text{Range} = \text{Co-domain}$ |
| **One-One Into** | Yes | No | Distinct inputs $\to$ distinct outputs, but $\text{Range} \subsetneq \text{Co-domain}$ |
| **Many-One Onto** | No | Yes | At least two inputs share an output, and $\text{Range} = \text{Co-domain}$ |
| **Many-One Into** | No | No | At least two inputs share an output, and $\text{Range} \subsetneq \text{Co-domain}$ |

### Example 7: Testing Three Functions for Bijectivity on $[-1, 1] \to [-1, 1]$

Let $A = \{x : -1 \le x \le 1\} = B$ and consider mappings $f: A \to B$. Determine whether each of the following is bijective or non-bijective:

1. $f(x) = x|x|$
2. $f(x) = x^3$
3. $f(x) = \sin\left(\frac{\pi x}{2}\right)$

**Idea / Strategy:** For each function on $[-1, 1]$, check if it is strictly monotonic (one-one) and whether its range equals $[-1, 1]$ (onto).

**Part (1): $f(x) = x|x|$**
Rewrite piecewise:

$$
f(x) = \begin{cases} -x^2, & -1 \le x < 0 \\ x^2, & 0 \le x \le 1 \end{cases}
$$

For $-1 \le x < 0$, $f'(x) = -2x > 0$; for $0 < x \le 1$, $f'(x) = 2x > 0$; and $f(x)$ is continuous at $x = 0$ with $f(0) = 0$. Thus $f(x)$ is strictly increasing on $[-1, 1]$, so any horizontal line cuts its graph at most once $\implies$ **one-one**.
The minimum is $f(-1) = -1$ and the maximum is $f(1) = 1$, so $\text{Range} = [-1, 1] = B \implies$ **onto**.
Hence $f(x) = x|x|$ is **bijective**.

**Part (2): $f(x) = x^3$**
$f'(x) = 3x^2 \ge 0$ on $[-1, 1]$ with equality only at the discrete point $x = 0$, so $f(x)$ is strictly increasing $\implies$ **one-one**.
Since $f(-1) = -1$ and $f(1) = 1$, $\text{Range} = [-1, 1] = B \implies$ **onto**.
Hence $f(x) = x^3$ is **bijective**.

**Part (3): $f(x) = \sin\left(\frac{\pi x}{2}\right)$**
As $x$ goes from $-1$ to $1$, the angle $\frac{\pi x}{2}$ goes from $-\frac{\pi}{2}$ to $\frac{\pi}{2}$. On $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$, the sine function is strictly increasing from $-1$ to $1$.
Thus $f$ is **one-one**, and $\text{Range} = [-1, 1] = B \implies$ **onto**.
Hence $f(x) = \sin\left(\frac{\pi x}{2}\right)$ is **bijective**.

### Example 8: Identifying a Many-One Into Function

Let $f: \mathbb{R} \to \mathbb{R}$ be defined by $f(x) = x + \sqrt{x^2}$. Classify $f$ as injective, surjective, bijective, or none of these.

**Idea / Strategy:** Simplify $\sqrt{x^2} = |x|$ first, then test negative and positive inputs.

**Step 1: Simplify $f(x)$.**
Using $\sqrt{x^2} = |x|$:

$$
f(x) = x + |x| = \begin{cases} 0, & x < 0 \\ 2x, & x \ge 0 \end{cases}
$$

**Step 2: Test injectivity and surjectivity.**
- **Injectivity:** $f(-1) = 0$ and $f(-2) = 0$ while $-1 \neq -2$, so $f$ is **not injective** (many-one).
- **Surjectivity:** $f(x) \ge 0$ for all $x \in \mathbb{R}$, so $\text{Range} = [0, \infty) \subsetneq \mathbb{R}$. Hence $f$ is **not surjective** (into).

**Conclusion:** $f$ is **neither injective nor surjective** (many-one and into).

### Example 9: Proving Bijectivity of a Cubic + Trigonometric Function

Let $f: \mathbb{R} \to \mathbb{R}$ be defined by $f(x) = 2x^3 - 6x^2 + 12x + 3\cos x - 4\sin x$. Classify $f$.

**Idea / Strategy:** Use $f'(x)$ and the standard bound $|a\sin x + b\cos x| \le \sqrt{a^2 + b^2}$ to check monotonicity, then check the limits as $x \to \pm\infty$ for surjectivity.

**Step 1: Differentiate and bound $f'(x)$.**

$$
f'(x) = 6x^2 - 12x + 12 - 3\sin x - 4\cos x
$$

Complete the square on the quadratic part:

$$
f'(x) = \underbrace{6(x - 1)^2 + 6}_{g(x)} - \underbrace{(3\sin x + 4\cos x)}_{h(x)}
$$

- Range of $g(x)$ is $[6, \infty)$.
- Since $\sqrt{3^2 + 4^2} = 5$, range of $h(x)$ is $[-5, 5]$.

Therefore, $f'(x) \ge 6 - 5 = 1 > 0$ for all $x \in \mathbb{R}$. Thus $f(x)$ is strictly increasing $\implies$ **one-one (injective)**.

**Step 2: Check surjectivity.**
$f(x)$ is continuous on $\mathbb{R}$. As $x \to \infty$, $2x^3$ dominates and $f(x) \to \infty$; as $x \to -\infty$, $f(x) \to -\infty$. Hence $\text{Range} = \mathbb{R} = \text{Co-domain} \implies$ **onto (surjective)**.

**Conclusion:** $f$ is **bijective**.

### Example 10: Greatest Integer + Cosine Function

If $f(x) = 2[x] + \cos x$ (where $[\cdot]$ denotes the greatest integer function), classify $f: \mathbb{R} \to \mathbb{R}$.

**Idea / Strategy:** Break $f(x)$ into unit intervals $[n, n+1)$ where $[x]$ is constant, and examine both monotonicity and gaps in the range.

**Step 1: Write $f(x)$ on unit intervals.**

$$
f(x) = \begin{cases} \cos x, & x \in [0, 1) \\ 2 + \cos x, & x \in [1, 2) \\ 4 + \cos x, & x \in [2, 3) \\ 6 + \cos x, & x \in [3, 4) \end{cases}
$$

**Step 2: Check injectivity.**
On $[0, 1)$, $[1, 2)$, and $[2, 3)$, $f'(x) = -\sin x < 0$ (decreasing). On $[3, 4)$, since $\pi \approx 3.14$, for $x \in (\pi, 4)$ we have $\sin x < 0 \implies f'(x) = -\sin x > 0$ (increasing). Because $f$ decreases on $[0, \pi)$ and increases on $(\pi, 4)$ (and also jumps upward at integers), horizontal lines can intersect the graph more than once $\implies$ **many-one**.

**Step 3: Check surjectivity.**
- For $x \in [0, 1)$, range is $(\cos 1, 1] \approx (0.54, 1]$.
- For $x \in [1, 2)$, range is $(2 + \cos 2, 2 + \cos 1] \approx (1.58, 2.54]$.

Notice that values in $(1, 2 + \cos 2)$ are completely skipped! Thus $\text{Range} \subsetneq \mathbb{R} \implies$ **into**.

**Conclusion:** $f$ is **many-one and into**.

### Example 11: Cubic on a Restricted Domain

The function $f: [1] \to [4, 5]$ defined by $f(x) = 2x^3 - 15x^2 + 36x + 1$ is: (A) one-one and onto, (B) onto but not one-one, (C) one-one but not onto, (D) neither one-one nor onto.

**Idea / Strategy:** Find the critical points of $f(x)$ in $[1]$ to test injectivity, then compute the global minimum and maximum on $[1]$ to compare the range with $[4, 5]$.

**Step 1: Differentiate to check injectivity.**

$$f'(x) = 6x^2 - 30x + 36 = 6(x^2 - 5x + 6) = 6(x - 2)(x - 3)$$

On $[0, 2)$, $f'(x) > 0$ (increasing); on $(2, 3]$, $f'(x) \le 0$ (decreasing). Since $f$ has a local maximum at $x = 2 \in (0, 3)$, it is **not one-one** (many-one).

**Step 2: Find the range on $[1]$.**
Evaluate at the endpoints and critical point $x = 2$:

$$f(0) = 1$$

$$f(2) = 2(8) - 15(4) + 36(2) + 1 = 16 - 60 + 72 + 1 = 29$$

$$f(3) = 2(27) - 15(9) + 36(3) + 1 = 54 - 135 + 108 + 1 = 28$$

Thus $\text{Range} = [4, 5] = \text{Co-domain}$, so $f$ is **onto**.

**Conclusion:** $f$ is **onto but not one-one** (Option B).

### Example 12: Choosing Domain and Co-domain for a Quadratic Bijection

The function $f: X \to Y$ defined by $f(x) = x^2 - 4x + 5$ is both one-one and onto if:
(A) $X = [2, \infty)$ and $Y = [1, \infty)$
(B) $X = (-\infty, 2]$ and $Y = [1, \infty)$
(C) $X = [3, \infty)$ and $Y = [2, \infty)$
(D) $X = (-\infty, 2]$ and $Y = (1, \infty)$

**Idea / Strategy:** Complete the square to locate the vertex of the parabola, because a quadratic is one-one only on intervals that lie entirely on one side of its vertex.

**Step 1: Rewrite in vertex form.**

$$f(x) = x^2 - 4x + 5 = (x - 2)^2 + 1$$

The vertex is at $(2, 1)$. For $x \ge 2$, $f$ is strictly increasing; for $x \le 2$, $f$ is strictly decreasing.

**Step 2: Check each option.**
- **(A)** $X = [2, \infty)$ lies to the right of the vertex $\implies$ one-one. Range $= [f(2), \infty) = [1, \infty) = Y \implies$ onto. **Bijective.**
- **(B)** $X = (-\infty, 2]$ lies to the left of the vertex $\implies$ one-one. Range $= [f(2), \infty) = [1, \infty) = Y \implies$ onto. **Bijective.**
- **(C)** $X = [3, \infty) \subset [2, \infty) \implies$ one-one. Range $= [f(3), \infty) = [2, \infty) = Y \implies$ onto. **Bijective.**
- **(D)** $X = (-\infty, 2]$ gives range $[1, \infty)$, which includes $1$, whereas $Y = (1, \infty)$ excludes $1$. Thus $\text{Range} \neq Y \implies$ not onto.

**Conclusion:** Options **(A), (B), and (C)** make $f$ bijective.

### Example 13: Remainder Polynomial Classification (JEE Level)

Let $f(x) = x^{135} + x^{125} - x^{115} + x^5 + 1$. When $f(x)$ is divided by $x^3 - x$, the remainder is a function $g(x)$. Classify $g: \mathbb{R} \to \mathbb{R}$ as one-one / many-one and onto / into.

**Idea / Strategy:** Since the divisor $x^3 - x = x(x - 1)(x + 1)$ has degree $3$, the remainder $g(x)$ has degree at most $2$. Find $g(x)$ by substituting the three roots $x = 0, 1, -1$.

**Step 1: Set up the division identity.**

$$f(x) = (x^3 - x)Q(x) + ax^2 + bx + c, \quad \text{where } g(x) = ax^2 + bx + c$$

**Step 2: Substitute $x = 0, 1, -1$ (where $x^3 - x = 0$).**
- At $x = 0$: $f(0) = 1 \implies c = 1$.
- At $x = 1$: $f(1) = 1 + 1 - 1 + 1 + 1 = 3 \implies a + b + c = 3$.
- At $x = -1$: $f(-1) = -1 - 1 + 1 - 1 + 1 = -1 \implies a - b + c = -1$.

**Step 3: Solve for $a, b, c$.**
Adding $a + b + c = 3$ and $a - b + c = -1$ gives $2(a + c) = 2 \implies a + c = 1$. Since $c = 1$, we get $a = 0$ and $b = 2$. Thus:

$$g(x) = 2x + 1$$

**Conclusion:** Since $g(x) = 2x + 1$ is a non-constant linear function on $\mathbb{R} \to \mathbb{R}$, it is both **one-one** and **onto** (bijective).

---

## Counting One-One and Onto Functions Between Finite Sets

When $X$ and $Y$ are finite sets with $n(X) = m$ and $n(Y) = n$:

- **Number of one-one functions from $X$ to $Y$:** Each of the $m$ elements in $X$ must be assigned a distinct element in $Y$. We can choose $m$ elements from $Y$ in ${}^nC_m$ ways and permute them in $m!$ ways, giving ${}^nC_m \times m!$ (which is $0$ if $m > n$).
- **Number of onto functions from $Y$ to $X$ (when $n \ge m$):** Every element of $X$ must receive at least one pre-image from $Y$. We partition the $n$ elements of $Y$ into $m$ non-empty groups (counting all valid group-size distributions) and then assign those $m$ groups to the $m$ elements of $X$ in $m!$ ways.

### Example 14: Counting One-One and Onto Mappings (JEE Level)

Let $X$ be a set with exactly $5$ elements and $Y$ be a set with exactly $7$ elements. If $\alpha$ is the number of one-one functions from $X$ to $Y$ and $\beta$ is the number of onto functions from $Y$ to $X$, find the value of $\frac{1}{5!}(\beta - \alpha)$.

**Idea / Strategy:** Compute $\alpha$ directly using selection and permutation. For $\beta$, partition the $7$ elements of $Y$ into $5$ non-empty groups mapped onto the $5$ elements $b_1, b_2, b_3, b_4, b_5$ of $X$.

**Step 1: Find $\alpha$ (one-one functions from $X$ to $Y$).**
We have $n(X) = 5$ and $n(Y) = 7$. Choosing $5$ distinct images from $7$ elements and arranging them for the $5$ elements of $X$:

$$\alpha = {}^7C_5 \times 5! = 21 \times 120 = 2520$$

**Step 2: Find $\beta$ (onto functions from $Y$ to $X$).**
Each of the $5$ elements $b_1, b_2, \dots, b_5 \in X$ must receive at least $1$ element from the $7$ elements $a_1, a_2, \dots, a_7 \in Y$. The possible group sizes summing to $7$ across $5$ non-empty groups are:

1. **Case 1 ($1, 1, 1, 1, 3$):** One element of $X$ gets $3$ pre-images, and the other four get $1$ each.
   Number of such onto functions $= \frac{7!}{3! \, 4!} \times 5! = {}^7C_3 \times 5!$.
2. **Case 2 ($1, 1, 1, 2, 2$):** Two elements of $X$ get $2$ pre-images each, and the remaining three get $1$ each.
   Number of such onto functions $= \frac{7!}{(2!)^3 \, 3!} \times 5! = 3 \cdot {}^7C_3 \times 5!$ (since $\frac{7!}{8 \cdot 6} = \frac{7 \cdot 6 \cdot 5 \cdot 4}{8} = 105 = 3 \cdot 35 = 3 \cdot {}^7C_3$).

Adding both cases:

$$\beta = ({}^7C_3 + 3 \cdot {}^7C_3) \times 5! = 4 \times {}^7C_3 \times 5!$$

**Step 3: Compute $\frac{\beta - \alpha}{5!}$.**

$$\frac{\beta - \alpha}{5!} = 4 \times {}^7C_3 - {}^7C_5 = 4(35) - 21 = 140 - 21 = 119$$

**Conclusion:** $\frac{1}{5!}(\beta - \alpha) = \mathbf{119}$.

---

## Quick Formula Summary

| Concept | Formula / Rule | Condition / Domain |
| :--- | :--- | :--- |
| One-One (Injective) | $f(x_1) = f(x_2) \iff x_1 = x_2$ | $\forall x_1, x_2 \in A$ |
| Horizontal Line Test | Line $y = k$ cuts graph at most once | Graphical check for one-one |
| Calculus Test for One-One | $f'(x) \ge 0$ or $f'(x) \le 0$ (equality at discrete points only) | Continuous $f$ on domain |
| Onto (Surjective) | $\text{Range}(f) = \text{Co-domain}(B)$ | $\forall b \in B, \exists a \in A : f(a) = b$ |
| Into Function | $\text{Range}(f) \subsetneq \text{Co-domain}(B)$ | At least one $b \in B$ has no pre-image |
| Bijective Mapping | Both one-one and onto | Necessary & sufficient for inverse |
| Odd-Degree Polynomial | Always onto (may be one-one or many-one) | $f: \mathbb{R} \to \mathbb{R}$ |
| Even-Degree Polynomial | Always many-one and into | $f: \mathbb{R} \to \mathbb{R}$ |
| Linear / Linear | Always one-one | $ad - bc \neq 0$ |
| Quadratic / Quadratic | Always many-one and into | $f: \mathbb{R} \to \mathbb{R}$, no common factor |
| One-One Count ($X \to Y$) | ${}^nC_m \times m!$ | $n(X) = m \le n(Y) = n$ |

---

## Common Mistakes and JEE Traps

1. **Ignoring the Co-domain when checking Onto:**
   - *Wrong:* Saying $f(x) = x^2$ is onto because its range is $[0, \infty)$.
   - *Right:* Surjectivity depends on the given co-domain. $f: \mathbb{R} \to \mathbb{R}$ with $f(x) = x^2$ is **into** (range $[0, \infty) \subsetneq \mathbb{R}$), whereas $f: \mathbb{R} \to [0, \infty)$ is **onto**.
2. **Assuming $f'(x) = 0$ at a point breaks One-One:**
   - *Wrong:* Concluding $f(x) = x^3$ or $f(x) = x + \cos x$ is many-one because $f'(x) = 0$ at $x = 0$ or $x = 2n\pi + \frac{\pi}{2}$.
   - *Right:* As long as $f'(x) \ge 0$ (or $\le 0$) everywhere and $f'(x) = 0$ holds only at **discrete points** (not on an interval), $f$ is strictly monotonic and **one-one**.
3. **Forgetting Domain Restrictions on Quadratics:**
   - *Wrong:* Treating every quadratic $ax^2 + bx + c$ as many-one.
   - *Right:* On $\mathbb{R}$ a quadratic is many-one, but if the domain is restricted to one side of the vertex $-\frac{b}{2a}$ (as in Example 12), it becomes **one-one**.

---

## Quick Check (Try It Yourself)

1. Determine whether $f: \mathbb{R} \to \mathbb{R}$ defined by $f(x) = x^3 + x + 1$ is one-one, onto, or bijective.

<details>
<summary>Show Answer & Explanation</summary>

Differentiating, $f'(x) = 3x^2 + 1 \ge 1 > 0$ for all $x \in \mathbb{R}$, so $f$ is strictly increasing and therefore **one-one**. Since $f$ is an odd-degree polynomial defined from $\mathbb{R} \to \mathbb{R}$, its range is $\mathbb{R} = \text{Co-domain}$, so it is **onto**. Hence $f$ is **bijective**.

</details>

2. Find the set $B$ such that $f: [2] \to B$ defined by $f(x) = x^2 - 2x + 5$ is surjective. Is $f$ injective on $[2]$?

<details>
<summary>Show Answer & Explanation</summary>

Here $f'(x) = 2(x - 1)$, which is negative on $[0, 1)$ and positive on $(1, 2]$. Since $f$ is non-monotonic on $[2]$, it is **not injective** (many-one). At the vertex $x = 1$, $f(1) = 4$; at endpoints $x = 0, 2$, $f(0) = 5$ and $f(2) = 5$. Thus the range is $[6, 7]$, so for surjectivity we need **$B = [6, 7]$**.

</details>

3. Let $A = \{1, 2, 3\}$ and $B = \{a, b, c, d\}$. How many one-one functions can be defined from $A$ to $B$?

<details>
<summary>Show Answer & Explanation</summary>

Here $n(A) = 3$ and $n(B) = 4$. The number of one-one functions from $A$ to $B$ is:

$${}^4C_3 \times 3! = 4 \times 6 = 24$$

</details>

