## Introduction

When you combine two functions by adding them, multiplying them, or feeding the output of one into another does a break in one function automatically break the combined result? Surprisingly, the answer is **no**. In JEE Mathematics, some of the trickiest continuity questions test whether you blindly assume "discontinuous plus discontinuous equals discontinuous" or whether you actually check the limits and domains.

Think of two broken bridges: if one bridge drops down by $1\text{ m}$ at a gap and the other rises up by $1\text{ m}$ at the exact same spot, stacking them together cancels the gap completely. Similarly, in a two-stage assembly line (a **composite function** $g(f(x))$), a part can fail either at the first machine ($f$ is undefined or discontinuous at $x = a$) or at the second machine ($g$ is undefined or discontinuous at $u = f(a)$).

**Prerequisites:** Before starting this lesson, make sure you are comfortable with:
- The definition of continuity at a point $x = a$: $\lim_{x \to a^-} f(x) = \lim_{x \to a^+} f(x) = f(a) = \text{finite quantity}$.
- Standard limits such as $\lim_{x \to 0} \frac{\sin x}{x} = 1$.
- The basic algebra of continuous functions (sums, products, and quotients of continuous functions are continuous wherever the denominator is non-zero).

---

## 1. Product of a Continuous and a Discontinuous Function

If $f(x)$ is continuous at $x = a$ and $g(x)$ is discontinuous at $x = a$, then the product function $\phi(x) = f(x)g(x)$ is **not necessarily discontinuous at $x = a$**.

### Intuition and Why It Happens

How can a continuous function "heal" a discontinuous one under multiplication? The secret lies in the value $f(a) = 0$. When $x$ approaches $a$, $f(x)$ approaches $0$. If $g(x)$ stays bounded (or approaches a finite limit other than $g(a)$) near $x = a$, multiplying by $f(x) \to 0$ forces the product $f(x)g(x)$ toward $0$ from both sides, matching $\phi(a) = f(a)g(a) = 0$.

### Example 1: Product with Removable Discontinuity at $x = 0$

Let $f(x) = x$ and $g(x) = \begin{cases} \frac{\sin x}{x}, & x \neq 0 \\ 0, & x = 0 \end{cases}$. Check the continuity of $f(x)$, $g(x)$, and $\phi(x) = f(x)g(x)$ at $x = 0$.

**Idea / Strategy:** Check each function separately at $x = 0$ using $\text{LHL}$, $\text{RHL}$, and the function value, then simplify the product $\phi(x)$ for $x \neq 0$ and $x = 0$ before testing continuity at $x = 0$.

**Step 1: Check continuity of $f(x)$ at $x = 0$.**
Since $f(x) = x$ is a polynomial, it is continuous everywhere, and in particular at $x = 0$:

$$
\lim_{x \to 0} f(x) = 0 = f(0)
$$

**Step 2: Check continuity of $g(x)$ at $x = 0$.**
For $x \neq 0$, $g(x) = \frac{\sin x}{x}$, so:

$$
\lim_{x \to 0^-} g(x) = \lim_{x \to 0^+} g(x) = \lim_{x \to 0} \frac{\sin x}{x} = 1
$$

However, $g(0) = 0$. Since $\lim_{x \to 0} g(x) = 1 \neq g(0)$, $g(x)$ is **discontinuous** at $x = 0$.

**Step 3: Form and check the product $\phi(x) = f(x)g(x)$ at $x = 0$.**
For $x \neq 0$:

$$
\phi(x) = x \cdot \frac{\sin x}{x} = \sin x
$$

For $x = 0$:

$$
\phi(0) = f(0)g(0) = 0 \cdot 0 = 0
$$

Now take the limit as $x \to 0$:

$$
\lim_{x \to 0^-} \phi(x) = \lim_{x \to 0^+} \phi(x) = \lim_{x \to 0} \sin x = 0 = \phi(0)
$$

Thus, $\phi(x) = f(x)g(x)$ is **continuous** at $x = 0$, even though $g(x)$ is discontinuous at $x = 0$.

### Example 2: Product with Oscillating Discontinuity at $x = 0$

Let $f(x) = x$ and $g(x) = \begin{cases} \sin\left(\frac{1}{x}\right), & x \neq 0 \\ 0, & x = 0 \end{cases}$. Determine whether $\phi(x) = f(x)g(x)$ is continuous at $x = 0$.

![Graph of x sin(1/x) bounded by y = x and y = -x](assets/x-sin-1-over-x.webp)
*Figure: The oscillating factor sin(1/x) is squeezed between y = +x and y = -x near the origin.*

**Idea / Strategy:** Show that $g(x)$ has no limit at $x = 0$ (due to rapid oscillation), then use the Sandwich (Squeeze) Theorem on $|x \sin(1/x)|$ to evaluate $\lim_{x \to 0} \phi(x)$.

**Step 1: Verify $g(x)$ is discontinuous at $x = 0$.**
As $x \to 0$, $\frac{1}{x} \to \pm \infty$, so $\sin\left(\frac{1}{x}\right)$ oscillates infinitely between $-1$ and $1$ without approaching any single value. Therefore, $\lim_{x \to 0} g(x)$ does not exist, and $g(x)$ is **discontinuous** at $x = 0$.

**Step 2: Evaluate $\phi(x) = f(x)g(x)$ at and near $x = 0$.**
At $x = 0$, $\phi(0) = f(0)g(0) = 0 \cdot 0 = 0$. For $x \neq 0$, $\phi(x) = x \sin\left(\frac{1}{x}\right)$. Since $-1 \le \sin\left(\frac{1}{x}\right) \le 1$ for all $x \neq 0$, we have:

$$
-|x| \le x \sin\left(\frac{1}{x}\right) \le |x|
$$

As $x \to 0$, both $-|x| \to 0$ and $|x| \to 0$. By the Sandwich Theorem:

$$
\lim_{x \to 0} \phi(x) = 0 = \phi(0)
$$

Hence, $\phi(x)$ is **continuous** at $x = 0$.

### Example 3: When $f(a) \neq 0$ Fails to Heal a Discontinuity

Let $f(x) = x + 1$ and $g(x) = [x]$ (where $[\cdot]$ denotes the greatest integer function). Check the continuity of $\phi(x) = f(x)g(x)$ at $x = 0$.

**Idea / Strategy:** Compute $\text{LHL}$, $\text{RHL}$, and $\phi(0)$ directly at $x = 0$, noting that $f(0) = 1 \neq 0$.

**Step 1: Evaluate $\text{LHL}$ at $x = 0$.**
For $x \to 0^-$, $-1 < x < 0$, so $[x] = -1$:

$$
\lim_{x \to 0^-} \phi(x) = \lim_{x \to 0^-} (x + 1)[x] = (0 + 1)(-1) = -1
$$

**Step 2: Evaluate $\text{RHL}$ and $\phi(0)$ at $x = 0$.**
For $x \to 0^+$, $0 < x < 1$, so $[x] = 0$:

$$
\lim_{x \to 0^+} \phi(x) = \lim_{x \to 0^+} (x + 1)[x] = (0 + 1)(0) = 0
$$

And $\phi(0) = (0 + 1) = 0$.

Since $\text{LHL} = -1 \neq 0 = \text{RHL}$, $\phi(x)$ is **discontinuous** at $x = 0$. A continuous factor $f(x)$ only guarantees healing if $f(a) = 0$ (and $g$ behaves suitably near $a$).

---

## 2. Product of Two Discontinuous Functions

If $f(x)$ and $g(x)$ are **both** discontinuous at $x = a$, then the product function $\phi(x) = f(x)g(x)$ is **not necessarily discontinuous at $x = a$**.

### Intuition and Why It Happens

If $f(x)$ and $g(x)$ jump in a coordinated way for instance, both switch signs at $x = a$ their product on the left and on the right can still equal the exact same value.

### Example 4: Two Step Functions Whose Product is Constant

Let $f(x) = -g(x) = \begin{cases} 1, & x \ge 0 \\ -1, & x < 0 \end{cases}$. Show that both $f(x)$ and $g(x)$ are discontinuous at $x = 0$, yet $\phi(x) = f(x)g(x)$ is continuous at $x = 0$.

**Idea / Strategy:** Write out $f(x)$ and $g(x)$ explicitly on $x \ge 0$ and $x < 0$, check their one-sided limits at $x = 0$, and then multiply them branch by branch.

**Step 1: Check continuity of $f(x)$ and $g(x)$ at $x = 0$.**
We have:

$$
f(x) = \begin{cases} 1, & x \ge 0 \\ -1, & x < 0 \end{cases} \quad \text{and} \quad g(x) = \begin{cases} -1, & x \ge 0 \\ 1, & x < 0 \end{cases}
$$

At $x = 0$:
- For $f(x)$: $\lim_{x \to 0^-} f(x) = -1$ and $\lim_{x \to 0^+} f(x) = 1$. Since $\text{LHL} \neq \text{RHL}$, $f(x)$ is **discontinuous** at $x = 0$.
- For $g(x)$: $\lim_{x \to 0^-} g(x) = 1$ and $\lim_{x \to 0^+} g(x) = -1$. Since $\text{LHL} \neq \text{RHL}$, $g(x)$ is **discontinuous** at $x = 0$.

**Step 2: Compute the product $\phi(x) = f(x)g(x)$.**
- For $x \ge 0$: $\phi(x) = (1)(-1) = -1$.
- For $x < 0$: $\phi(x) = (-1)(1) = -1$.

Thus, $\phi(x) = -1$ for all $x \in \mathbb{R}$, which is a constant function. Therefore, $\lim_{x \to 0^-} \phi(x) = \lim_{x \to 0^+} \phi(x) = \phi(0) = -1$, so $\phi(x)$ is **continuous** at $x = 0$ (and everywhere on $\mathbb{R}$).

### Example 5: Jump Discontinuities Producing a Continuous Quadratic

Let $f(x) = \begin{cases} x + 1, & x \ge 0 \\ x - 1, & x < 0 \end{cases}$ and $g(x) = \begin{cases} x - 1, & x \ge 0 \\ x + 1, & x < 0 \end{cases}$. Discuss the continuity of $f(x)$, $g(x)$, and $\phi(x) = f(x)g(x)$ at $x = 0$.

**Idea / Strategy:** Verify that $f$ and $g$ both have jump discontinuities at $x = 0$, then multiply the two branches separately to see if the resulting formula matches across $x = 0$.

**Step 1: Check $f(x)$ and $g(x)$ at $x = 0$.**
- $\lim_{x \to 0^-} f(x) = -1 \neq 1 = \lim_{x \to 0^+} f(x)$, so $f$ is discontinuous at $x = 0$.
- $\lim_{x \to 0^-} g(x) = 1 \neq -1 = \lim_{x \to 0^+} g(x)$, so $g$ is discontinuous at $x = 0$.

**Step 2: Compute $\phi(x) = f(x)g(x)$.**
- For $x \ge 0$: $\phi(x) = (x + 1)(x - 1) = x^2 - 1$.
- For $x < 0$: $\phi(x) = (x - 1)(x + 1) = x^2 - 1$.

So $\phi(x) = x^2 - 1$ for all $x \in \mathbb{R}$, which is a polynomial. Hence $\phi(x)$ is **continuous** at $x = 0$ (and everywhere).

---

## 3. Sum and Difference of Two Discontinuous Functions

If $f(x)$ and $g(x)$ are **both** discontinuous at $x = a$, then $f(x) \pm g(x)$ is **not necessarily discontinuous at $x = a$**.

### Intuition and Why It Happens

Just like two errors of equal magnitude and opposite sign cancel out to zero, two functions with equal-and-opposite jumps at $x = a$ can add up (or subtract) to a completely smooth, continuous function.

### Example 6: Opposite Step Functions Canceling Under Addition

Using $f(x) = -g(x) = \begin{cases} 1, & x \ge 0 \\ -1, & x < 0 \end{cases}$ from Example 4, check the continuity of $h(x) = f(x) + g(x)$ at $x = 0$.

**Idea / Strategy:** Add the expressions for $f(x)$ and $g(x)$ on each branch ($x \ge 0$ and $x < 0$).

**Step 1: Add the branches.**
- For $x \ge 0$: $h(x) = 1 + (-1) = 0$.
- For $x < 0$: $h(x) = -1 + 1 = 0$.

**Step 2: Conclude continuity.**
Since $h(x) = 0$ for all $x \in \mathbb{R}$, $\lim_{x \to 0^-} h(x) = \lim_{x \to 0^+} h(x) = h(0) = 0$. Even though both $f$ and $g$ are discontinuous at $x = 0$, their sum $f(x) + g(x)$ is **continuous** at $x = 0$.

### Example 7: Canceling Jump Discontinuities in $f(x) - g(x)$

Let $f(x) = x + [x]$ and $g(x) = [x]$, where $[\cdot]$ is the greatest integer function. Discuss the continuity of $f(x)$, $g(x)$, and $h(x) = f(x) - g(x)$ at any integer $x = n \in \mathbb{Z}$.

**Idea / Strategy:** Check the one-sided limits of $f$ and $g$ at an integer $n$, then simplify $f(x) - g(x)$ before taking limits.

**Step 1: Check $f(x)$ and $g(x)$ at $x = n \in \mathbb{Z}$.**
At any integer $n$:
- $\lim_{x \to n^-} [x] = n - 1$, while $\lim_{x \to n^+} [x] = n = [n]$. Thus $g(x) = [x]$ is **discontinuous** at every $n \in \mathbb{Z}$.
- For $f(x) = x + [x]$: $\lim_{x \to n^-} f(x) = n + (n - 1) = 2n - 1$, whereas $\lim_{x \to n^+} f(x) = n + n = 2n$. Thus $f(x)$ is also **discontinuous** at every $n \in \mathbb{Z}$.

**Step 2: Compute $h(x) = f(x) - g(x)$.**

$$
h(x) = (x + [x]) - [x] = x
$$

Since $h(x) = x$ is a polynomial, it is **continuous** at every integer $n \in \mathbb{Z}$ (and everywhere on $\mathbb{R}$).

---

## 4. Range of a Continuous Function on a Closed Interval

A continuous function whose domain is a **closed interval** $[a, b]$ must have a **range that is also a closed interval** $[m, M]$ (or a single point $\{c\}$ if the function is constant, which is a degenerate closed interval $[c, c]$).

![Continuous curve on a closed interval (a, b) attaining a minimum and maximum](assets/closed-interval-range.webp)
*Figure: A continuous function on a closed interval [a, b] attains its minimum and maximum values, making its range a closed interval.*

### Intuition and Why It Happens

Because the function has no breaks, jumps, or vertical asymptotes on $[a, b]$, and because the endpoints $x = a$ and $x = b$ are included in the domain, the curve reaches a definite lowest point $m$ and a definite highest point $M$ somewhere on $[a, b]$. By the Intermediate Value Theorem, it also hits every single value between $m$ and $M$. Therefore, the range is the closed interval $[m, M]$.

### Example 8: Finding the Range on a Closed Interval

Find the range of $f(x) = x^2$ on the closed domain $[-1, 2]$ and verify that the range is a closed interval.

**Idea / Strategy:** Confirm $f(x)$ is continuous on $[-1, 2]$, find its minimum and maximum values on $[-1, 2]$ (checking both critical points and endpoints), and apply the closed-interval range property.

**Step 1: Verify continuity on $[-1, 2]$.**
$f(x) = x^2$ is a polynomial, so it is continuous on $[-1, 2]$.

**Step 2: Find the minimum and maximum values on $[-1, 2]$.**
- Inside $(-1, 2)$, $f(x) = x^2 \ge 0$ with minimum value $m = 0$ attained at $x = 0 \in [-1, 2]$.
- At the endpoints: $f(-1) = 1$ and $f(2) = 4$. Thus the maximum value is $M = 4$, attained at $x = 2 \in [-1, 2]$.

**Step 3: State the range.**
By continuity on $[-1, 2]$, $f(x)$ takes every value between $0$ and $4$. Hence the range is $[1]$, which is a **closed interval**.

### Example 9: Why Non-Closed Domains Do Not Guarantee a Closed Range

Compare the ranges of $f(x) = x$ on $(0, 1)$ and $g(x) = \frac{1}{x}$ on $(0, 1]$. Explain why neither range is a closed interval.

**Idea / Strategy:** Check whether the domains are closed intervals, then compute the exact ranges.

**Step 1: Analyze $f(x) = x$ on $(0, 1)$.**
The domain $(0, 1)$ is **open** (not closed). Since $f(x) = x$ maps $(0, 1)$ to $(0, 1)$, the range is $(0, 1)$, which is **not closed**.

**Step 2: Analyze $g(x) = \frac{1}{x}$ on $(0, 1]$.**
The domain $(0, 1]$ is **half-open** (missing $x = 0$). As $x \to 0^+$, $\frac{1}{x} \to +\infty$, and at $x = 1$, $g(1) = 1$. So the range is $[1, \infty)$, which is **unbounded** and not a closed bounded interval $[m, M]$.

This shows why the **closed interval** condition on the domain is essential.

---

## 5. Continuity of Composite Functions

If $f$ is continuous at $x = a$ and $g$ is continuous at $u = f(a)$, then the composite function $(g \circ f)(x) = g[f(x)]$ is **continuous at $x = a$**.

![Diagram illustrating composition of two functions](content/jee/mathematics/functions/assets/compfun-mapping.webp)
*Figure: Function composition maps x through f to f(x), and then through g to g(f(x)).*

### Intuition and Decision Flow

Think of $g[f(x)]$ as a two-step machine:
1. First, $x$ enters $f$ to produce $u = f(x)$. If $f$ is continuous at $a$, then $x$ near $a$ keeps $f(x)$ near $f(a)$.
2. Second, $u = f(x)$ enters $g$. If $g$ is continuous at $f(a)$, then $u$ near $f(a)$ keeps $g(u)$ near $g(f(a))$.

Putting both together: as $x \to a$, $g[f(x)] \to g[f(a)]$.

```mermaid
flowchart TD
    A["Check composite h(x) = g(f(x)) at x = a"] --> B{"Is a in domain of f<br/>and f continuous at a?"}
    B -- No --> C["Check directly or exclude from domain"]
    B -- Yes --> D{"Is f(a) in domain of g<br/>and g continuous at f(a)?"}
    D -- No --> C
    D -- Yes --> E["g(f(x)) is continuous at x = a"]
```

**Crucial Domain Rule:** When finding all points of continuity of $f \circ g(x) = f[g(x)]$ on its domain, you must exclude **two** sets of points:
1. All $x$ where the inner function $g(x)$ is **not defined** (or discontinuous).
2. All $x$ for which $g(x)$ lands on a point where the outer function $f$ is **not defined** (or discontinuous).

### Example 10: Composite Function Continuity at $x = 0$

Let $f(x) = \frac{x \sin x}{x^2 + 2}$ and $g(x) = |x|$ (or $g(x) = x$). Show that $(g \circ f)(x) = g[f(x)]$ is continuous at $x = 0$.

**Idea / Strategy:** Check continuity of the inner function $f$ at $x = 0$, find $f(0)$, and verify continuity of the outer function $g$ at $u = f(0)$.

**Step 1: Check continuity of $f(x)$ at $x = 0$.**
In $f(x) = \frac{x \sin x}{x^2 + 2}$, the numerator $x \sin x$ is a product of continuous functions, and the denominator $x^2 + 2 \ge 2 > 0$ is continuous and never zero. Thus $f(x)$ is continuous at $x = 0$, with:

$$
f(0) = \frac{0 \cdot \sin 0}{0^2 + 2} = 0
$$

**Step 2: Check continuity of $g(x)$ at $u = f(0) = 0$.**
Both $g(x) = |x|$ and $g(x) = x$ are continuous everywhere on $\mathbb{R}$, so $g$ is continuous at $u = 0 = f(0)$.

**Step 3: Apply the composite continuity theorem.**
Since $f$ is continuous at $x = 0$ and $g$ is continuous at $f(0) = 0$, the composite function:

$$
(g \circ f)(x) = \left|\frac{x \sin x}{x^2 + 2}\right| \quad \text{(or } \frac{x \sin x}{x^2 + 2}\text{)}
$$

is **continuous at $x = 0$**.

### Example 11: Domain and Continuity of $f \circ g(x)$ for Rational Functions

If $f(x) = \frac{x + 1}{x - 1}$ and $g(x) = \frac{1}{x - 2}$, discuss the continuity of $f(x)$, $g(x)$, and $f \circ g(x)$ in their respective domains.

**Idea / Strategy:** Identify where each rational function is undefined, then find both the points where $g(x)$ is undefined and the points where $g(x)$ equals a forbidden input of $f$.

**Step 1: Continuity of $f(x)$ in its domain.**
$f(x) = \frac{x + 1}{x - 1}$ is a rational function, so it is continuous everywhere in its domain. The denominator $x - 1 = 0$ gives $x = 1$, where $f$ is not defined. Thus, $f(x)$ is continuous on $\mathbb{R} - \{1\}$.

**Step 2: Continuity of $g(x)$ in its domain.**
$g(x) = \frac{1}{x - 2}$ is also a rational function, so it is continuous everywhere in its domain. The denominator $x - 2 = 0$ gives $x = 2$, where $g$ is not defined. Thus, $g(x)$ is continuous on $\mathbb{R} - \{2\}$.

**Step 3: Domain and continuity of $f \circ g(x) = f[g(x)]$.**
For $f[g(x)]$ to be defined and continuous:
1. $x$ must be in the domain of $g \implies x \neq 2$.
2. $g(x)$ must be in the domain of $f \implies g(x) \neq 1$.

Solve $g(x) = 1$:

$$
\frac{1}{x - 2} = 1 \implies x - 2 = 1 \implies x = 3
$$

Therefore, $f \circ g(x)$ is undefined at $x = 2$ and $x = 3$, and is a rational function everywhere else. Hence, $f \circ g(x)$ is **continuous in its domain $\mathbb{R} - \{2, 3\}$**.

### Example 12: Multi-Point Discontinuity Check for $g \circ f(x)$

Let $f(x) = \frac{1}{x - 1}$ and $g(x) = \frac{1}{x^2 - 4}$. Find all points of discontinuity of $h(x) = g[f(x)]$ and state the domain on which $h(x)$ is continuous.

**Idea / Strategy:** Find the excluded points for the inner function $f$, then solve $f(x) = u$ for every excluded point $u$ of the outer function $g$.

**Step 1: Check the inner function $f(x)$.**
$f(x) = \frac{1}{x - 1}$ is undefined (and discontinuous) at $x = 1$. Elsewhere, $f$ is continuous.

**Step 2: Check where $f(x)$ hits discontinuities of $g(x)$.**
$g(u) = \frac{1}{u^2 - 4}$ is undefined when $u^2 - 4 = 0 \implies u = 2$ or $u = -2$.

Set $f(x) = 2$:

$$
\frac{1}{x - 1} = 2 \implies x - 1 = \frac{1}{2} \implies x = \frac{3}{2}
$$

Set $f(x) = -2$:

$$
\frac{1}{x - 1} = -2 \implies x - 1 = -\frac{1}{2} \implies x = \frac{1}{2}
$$

**Step 3: State the result.**
The points excluded from the domain of $h(x) = g[f(x)]$ are $x = \frac{1}{2}, 1, \frac{3}{2}$. Everywhere else, both $f$ and $g$ are continuous, so $h(x)$ is **continuous on $\mathbb{R} - \left\{\frac{1}{2}, 1, \frac{3}{2}\right\}$**.

---

## Quick Formula Summary

| Concept | Formula / Statement | Condition / Domain |
| :--- | :--- | :--- |
| Continuous $\times$ Discontinuous | $\phi(x) = f(x)g(x)$ may be continuous at $x = a$ | Often happens when $f(a) = 0$ and $g$ is bounded or has a finite limit near $a$ |
| Discontinuous $\times$ Discontinuous | $\phi(x) = f(x)g(x)$ may be continuous at $x = a$ | Check $\text{LHL}$, $\text{RHL}$, and $\phi(a)$ directly |
| Discontinuous $\pm$ Discontinuous | $h(x) = f(x) \pm g(x)$ may be continuous at $x = a$ | Opposite jumps can cancel out |
| Closed-Interval Range | Range of $f$ on $[a, b]$ is $[m, M]$ | $f$ must be continuous on the closed interval $[a, b]$ |
| Composite Continuity | $g[f(x)]$ is continuous at $x = a$ | $f$ continuous at $x = a$ AND $g$ continuous at $u = f(a)$ |
| Composite Domain Exclusions | Exclude $x$ where $g(x)$ fails OR $f[g(x)]$ fails | Check both $x \notin \text{Dom}(g)$ and $g(x) \notin \text{Dom}(f)$ |

---

## Common Mistakes and JEE Traps

1. **Trap: Simplifying $f(g(x))$ algebraically before finding the domain.**
   - **Wrong:** In $f(x) = \frac{x + 1}{x - 1}$ and $g(x) = \frac{1}{x - 2}$, substituting gives $f(g(x)) = \frac{\frac{1}{x - 2} + 1}{\frac{1}{x - 2} - 1} = \frac{x - 1}{3 - x}$, and concluding it is continuous at $x = 2$ because $3 - 2 \neq 0$.
   - **Right:** You must check the inner function's domain **before** simplifying. Since $g(2)$ is undefined, $x = 2$ is **not** in the domain of $f \circ g$, so $f \circ g$ is continuous only on $\mathbb{R} - \{2, 3\}$.

2. **Trap: Assuming "continuous $\times$ discontinuous = always discontinuous".**
   - **Wrong:** Seeing $g(x) = \sin(1/x)$ (for $x \neq 0$) in $x \sin(1/x)$ and immediately marking the product discontinuous at $x = 0$.
   - **Right:** Always test $\lim_{x \to a} f(x)g(x)$ when $f(a) = 0$. Here, $f(0) = 0$ squeezes the bounded oscillation to $0$.

3. **Trap: Checking $g$ at $x = a$ instead of at $u = f(a)$.**
   - **Wrong:** Concluding $g[f(x)]$ is discontinuous at $x = a$ just because $g$ is discontinuous at $x = a$.
   - **Right:** Continuity of $g[f(x)]$ at $x = a$ requires $g$ to be continuous at $u = f(a)$, **not** at $u = a$.

---

## Quick Check (Try It Yourself)

1. Let $f(x) = x^2$ and $g(x) = \begin{cases} \cos\left(\frac{1}{x}\right), & x \neq 0 \\ 5, & x = 0 \end{cases}$. Is $\phi(x) = f(x)g(x)$ continuous at $x = 0$?

<details>
<summary>Show Answer & Explanation</summary>

**Yes, $\phi(x)$ is continuous at $x = 0$.**

At $x = 0$, $\phi(0) = f(0)g(0) = 0^2 \cdot 5 = 0$. For $x \neq 0$, since $-1 \le \cos(1/x) \le 1$, we have:

$$
-x^2 \le x^2 \cos\left(\frac{1}{x}\right) \le x^2
$$

By the Sandwich Theorem, $\lim_{x \to 0} \phi(x) = 0 = \phi(0)$, so $\phi(x)$ is continuous at $x = 0$.

</details>

2. Let $f(x) = \begin{cases} 2, & x \ge 1 \\ -2, & x < 1 \end{cases}$ and $g(x) = \begin{cases} -2, & x \ge 1 \\ 2, & x < 1 \end{cases}$. Check the continuity of $f(x) + g(x)$ and $f(x)g(x)$ at $x = 1$.

<details>
<summary>Show Answer & Explanation</summary>

**Both $f(x) + g(x)$ and $f(x)g(x)$ are continuous at $x = 1$.**

For $x \ge 1$: $f(x) + g(x) = 2 + (-2) = 0$ and $f(x)g(x) = (2)(-2) = -4$.
For $x < 1$: $f(x) + g(x) = -2 + 2 = 0$ and $f(x)g(x) = (-2)(2) = -4$.

Thus $f(x) + g(x) = 0$ and $f(x)g(x) = -4$ for all $x \in \mathbb{R}$, so both are constant functions and continuous at $x = 1$.

</details>

3. If $f(x) = \frac{1}{x + 1}$ and $g(x) = \frac{1}{x - 3}$, find the set of all points where $f \circ g(x)$ is continuous.

<details>
<summary>Show Answer & Explanation</summary>

**$f \circ g(x)$ is continuous on $\mathbb{R} - \left\{\frac{8}{3}, 3\right\}$.**

1. The inner function $g(x) = \frac{1}{x - 3}$ is undefined at $x = 3$.
2. The outer function $f(u) = \frac{1}{u + 1}$ is undefined at $u = -1$. Setting $g(x) = -1$ gives:

$$
\frac{1}{x - 3} = -1 \implies x - 3 = -1 \implies x = 2
$$

Wait check the algebra carefully: $\frac{1}{x - 3} = -1 \implies x - 3 = -1 \implies x = 2$.

Therefore, $f \circ g(x)$ is continuous on $\mathbb{R} - \{2, 3\}$.

</details>

