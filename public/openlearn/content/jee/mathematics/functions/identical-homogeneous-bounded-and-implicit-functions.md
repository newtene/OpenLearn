## Introduction

When you simplify an algebraic expression like $\frac{x^2}{x}$ to $x$, or combine $\log(x - 1) - \log(x - 2)$ into $\log\left(\frac{x - 1}{x - 2}\right)$, are you still working with the **exact same function**? In JEE Mathematics, the answer is often **no** even a single missing point in the domain changes a function completely.

Similarly, recognizing whether a multivariable expression scales uniformly (homogeneous functions), whether a function's outputs stay trapped within finite limits (bounded functions), or how to extract a domain when $y$ is tangled inside an equation with $x$ (implicit vs. explicit functions) are core tools that appear repeatedly in calculus, differential equations, and algebra.

**Prerequisites:** Before starting, you should be comfortable with finding the domain and range of basic algebraic, logarithmic, and exponential functions, as well as completing the square for quadratic expressions.

---

## Equal or Identical Functions

Two functions $f$ and $g$ are said to be **equal** (or **identical**) if and only if they behave identically in every respect same allowed inputs, same target set, and same output for every input. Formally, $f$ and $g$ are identical when all three conditions hold:

![Graph of a function with a hole showing a removable discontinuity at a single excluded point](content/jee/mathematics/continuity/assets/removable-discontinuity.webp)
*Figure: A single missing point (hole) in the graph changes the domain of a function, preventing it from being identical to a curve without that hole.*

1. **Same Domain:** $\text{Domain of } f = \text{Domain of } g$ ($D_f = D_g$).
2. **Same Co-domain:** $\text{Co-domain of } f = \text{Co-domain of } g$.
3. **Same Rule on the Common Domain:** $f(x) = g(x)$ for every $x$ belonging to their common domain.

Geometrically, this means $f$ and $g$ must have the **exact same graph**, including every point, asymptote, and hole.

```mermaid
flowchart TD
    A["Compare f(x) and g(x)"] --> B{"Is D_f = D_g?"}
    B -- No --> X["Not Identical"]
    B -- Yes --> C{"Is Co-domain_f = Co-domain_g?"}
    C -- No --> X
    C -- Yes --> D{"Is f(x) = g(x) for all x in D_f?"}
    D -- No --> X
    D -- Yes --> Y["Identical Functions"]
```

### Example 1: Comparing $\frac{1}{x}$ and $\frac{x}{x^2}$ (Easy)

Determine whether $f(x) = \frac{1}{x}$ and $g(x) = \frac{x}{x^2}$ are identical functions.

**Idea / Strategy:** Find the domain of each function separately before simplifying, then check whether their simplified formulas and graphs match everywhere on that domain.

**Step 1: Find the domain of $f(x)$.**

For $f(x) = \frac{1}{x}$ to be defined, the denominator cannot be zero:

$$
x \neq 0 \implies D_f = \mathbb{R} - \{0\}
$$

**Step 2: Find the domain of $g(x)$.**

For $g(x) = \frac{x}{x^2}$ to be defined, the denominator $x^2$ cannot be zero:

$$
x^2 \neq 0 \implies x \neq 0 \implies D_g = \mathbb{R} - \{0\}
$$

**Step 3: Compare the expressions on the common domain.**

For every $x \in \mathbb{R} - \{0\}$, we can cancel $x$ safely because $x \neq 0$:

$$
g(x) = \frac{x}{x^2} = \frac{1}{x} = f(x)
$$

Since $D_f = D_g$, both have the default co-domain $\mathbb{R}$, and $f(x) = g(x)$ for all $x \in \mathbb{R} - \{0\}$, their graphs are identical.

**Conclusion:** $f(x)$ and $g(x)$ are **identical functions**.

### Example 2: Comparing $x$ and $\frac{x^2}{x}$ (Easy)

Determine whether $f(x) = x$ and $g(x) = \frac{x^2}{x}$ are identical functions.

**Idea / Strategy:** Check whether cancellation removes a restriction at $x = 0$ that is still present in the original unsimplified formula.

**Step 1: Find the domain of $f(x)$.**

$f(x) = x$ is a polynomial, defined for all real numbers:

$$
D_f = \mathbb{R}
$$

**Step 2: Find the domain of $g(x)$.**

For $g(x) = \frac{x^2}{x}$ to be defined, the denominator cannot be zero:

$$
x \neq 0 \implies D_g = \mathbb{R} - \{0\}
$$

**Step 3: Compare the domains and graphs.**

Even though $\frac{x^2}{x} = x$ for all $x \neq 0$, at $x = 0$ the function $f(0) = 0$ is defined while $g(0)$ is undefined (creating a hole at $(0, 0)$ in the graph of $g$). Therefore, $D_f \neq D_g$ and their graphs differ at $x = 0$.

**Conclusion:** $f(x)$ and $g(x)$ are **not identical functions**.

### Example 3: Common Domain for Logarithmic Functions (Medium   JEE Level)

The functions $f(x) = \log(x - 1) - \log(x - 2)$ and $g(x) = \log\left(\frac{x - 1}{x - 2}\right)$ are identical when $x$ lies in the interval:
(A) $[1, 2]$
(B) $[2, \infty)$
(C) $(2, \infty)$
(D) $(-\infty, \infty)$

**Idea / Strategy:** A logarithm $\log(u)$ is defined only when its argument $u > 0$. Find the domain of $f$ and $g$ separately, then take their intersection so both expressions are defined and equal.

**Step 1: Find the domain of $f(x)$.**

For $f(x) = \log(x - 1) - \log(x - 2)$ to be defined, both logarithmic arguments must be strictly positive simultaneously:

$$
x - 1 > 0 \quad \text{and} \quad x - 2 > 0
$$

$$
x > 1 \quad \text{and} \quad x > 2 \implies x > 2
$$

Thus, $D_f = (2, \infty)$.

**Step 2: Find the domain of $g(x)$.**

For $g(x) = \log\left(\frac{x - 1}{x - 2}\right)$ to be defined, the quotient inside the logarithm must be strictly positive:

$$
\frac{x - 1}{x - 2} > 0
$$

Using the wavy-curve (sign) method with critical points $x = 1$ and $x = 2$:

| Interval | Sign of $(x - 1)$ | Sign of $(x - 2)$ | Sign of $\frac{x - 1}{x - 2}$ |
| :--- | :--- | :--- | :--- |
| $(-\infty, 1)$ | Negative | Negative | Positive ($> 0$) |
| $(1, 2)$ | Positive | Negative | Negative ($< 0$) |
| $(2, \infty)$ | Positive | Positive | Positive ($> 0$) |

Thus, $D_g = (-\infty, 1) \cup (2, \infty)$.

**Step 3: Find the interval where $f(x)$ and $g(x)$ are identical.**

For $x \in (-\infty, 1)$, $g(x)$ is defined because both $(x - 1)$ and $(x - 2)$ are negative, making their ratio positive. However, $f(x)$ is **undefined** on $(-\infty, 1)$ because you cannot take the logarithm of a negative number.

Taking the common domain:

$$
D_f \cap D_g = (2, \infty) \cap \bigl((-\infty, 1) \cup (2, \infty)\bigr) = (2, \infty)
$$

On $(2, \infty)$, the logarithmic identity $\log(x - 1) - \log(x - 2) = \log\left(\frac{x - 1}{x - 2}\right)$ holds.

**Answer:** **(C) $(2, \infty)$**

---

## Homogeneous Functions

A function of two or more variables is said to be **homogeneous** with respect to those variables when every term has the **same total degree**. For example, in $5x^2 + 3y^2 - xy$, the terms have degrees $2$, $2$, and $1 + 1 = 2$, so it is homogeneous of degree $2$ in $x$ and $y$.

**Formal Algebraic Test:** A function $f(x, y)$ is a homogeneous function of degree $n$ if, upon scaling both variables by a parameter $t$ (or $k$), we get:

$$
f(tx, ty) = t^n f(x, y)
$$

Notice that $n$ does not have to be a positive integer it can be $0$, negative, or fractional, as long as $t^n$ factors out cleanly from the entire expression.

### Example 4: Testing a Polynomial for Homogeneity (Easy)

Determine whether $f(x, y) = x^3 + 2x^2y - 3xy^2 + y^3$ is a homogeneous function.

**Idea / Strategy:** Replace $x$ with $kx$ and $y$ with $ky$, expand every term, and check if a single power of $k$ factors out completely.

**Step 1: Substitute $x \to kx$ and $y \to ky$.**

$$
f(kx, ky) = (kx)^3 + 2(kx)^2(ky) - 3(kx)(ky)^2 + (ky)^3
$$

**Step 2: Simplify each term.**

$$
f(kx, ky) = k^3 x^3 + 2k^3 x^2 y - 3k^3 x y^2 + k^3 y^3
$$

**Step 3: Factor out $k^3$.**

$$
f(kx, ky) = k^3 \left(x^3 + 2x^2 y - 3xy^2 + y^3\right) = k^3 f(x, y)
$$

**Conclusion:** Since $f(kx, ky) = k^3 f(x, y)$, the function $f(x, y)$ is a **homogeneous function of degree $3$**.

### Example 5: Identifying a Non-Homogeneous Function (Medium)

Which of the following functions is **not** homogeneous?
(A) $x^3 + 8x^2y + 7y^3$
(B) $y^2 + x^2 + 5xy$
(C) $\frac{xy}{x^2 + y^2}$
(D) $\frac{2x - y + 1}{2y - x + 1}$

**Idea / Strategy:** Check the degree of every term in each option, or apply the $f(tx, ty) = t^n f(x, y)$ scaling test.

**Step 1: Check Option (A).**

Every term ($x^3$, $8x^2y$, $7y^3$) has degree $3$:

$$
f(tx, ty) = t^3(x^3 + 8x^2y + 7y^3) = t^3 f(x, y)
$$

So (A) is homogeneous of degree $3$.

**Step 2: Check Option (B).**

Every term ($y^2$, $x^2$, $5xy$) has degree $2$:

$$
f(tx, ty) = t^2(y^2 + x^2 + 5xy) = t^2 f(x, y)
$$

So (B) is homogeneous of degree $2$.

**Step 3: Check Option (C).**

The numerator $xy$ has degree $2$, and each term in the denominator $x^2 + y^2$ has degree $2$:

$$
f(tx, ty) = \frac{(tx)(ty)}{(tx)^2 + (ty)^2} = \frac{t^2 xy}{t^2(x^2 + y^2)} = t^0 \frac{xy}{x^2 + y^2} = t^0 f(x, y)
$$

So (C) is homogeneous of degree $0$.

**Step 4: Check Option (D).**

In $\frac{2x - y + 1}{2y - x + 1}$, the terms $2x, -y, 2y, -x$ have degree $1$, whereas the constant term $1$ has degree $0$. Scaling by $t$ gives:

$$
f(tx, ty) = \frac{2tx - ty + 1}{2ty - tx + 1} \neq t^n f(x, y)
$$

No power of $t$ can be factored out because the $+1$ terms do not carry a factor of $t$.

**Answer:** **(D)**

---

## Bounded Functions

A function $f$ is said to be **bounded** if its output values never shoot off to $+\infty$ or $-\infty$ anywhere on its domain. Formally, there exists a finite real number $M$ such that:

![Comparison of a bounded function trapped within finite vertical limits and an unbounded function](assets/bounded-and-unbounded-functions-svg.webp)
*Figure: A bounded function remains within finite vertical bounds, whereas an unbounded function grows without bound.*

$$
|f(x)| \le M \quad \text{for all } x \in D_f
$$

Equivalently, $-M \le f(x) \le M$ for all $x \in D_f$. If the range of $f$ on its domain is a finite interval $[a, b]$, then choosing $M = \max(|a|, |b|)$ proves that $f$ is bounded.

For a quadratic function $f(x) = ax^2 + bx + c$ restricted to a closed interval $[p, q]$, the function is always bounded. To find its exact range (and therefore its bounds), compare the vertex $x_0 = -\frac{b}{2a}$ against the interval $[p, q]$:

- **Case 1 ($x_0 \in [p, q]$):** The extremum at the vertex lies inside the interval, so evaluate $f(x_0)$, $f(p)$, and $f(q)$ to find the minimum and maximum.
- **Case 2 ($x_0 \notin [p, q]$):** The quadratic is strictly monotonic (either strictly increasing or strictly decreasing) on $[p, q]$, so the minimum and maximum occur at the endpoints $p$ and $q$.

### Example 6: Range of a Quadratic on $[2]$ (Medium)

Find the range of the quadratic expression $f(x) = x^2 - 2x + 3$ for all $x \in [2]$:
(A) $[1]$
(B) $[2, 3]$
(C) $[1, 3]$
(D) $[2, \infty)$

**Idea / Strategy:** Complete the square to locate the vertex of the parabola, check whether the vertex lies inside $[2]$, and evaluate $f(x)$ at the vertex and endpoints.

**Step 1: Complete the square to find the vertex.**

$$
f(x) = x^2 - 2x + 3 = (x - 1)^2 + 2
$$

Since $(x - 1)^2 \ge 0$, the parabola opens upward with its vertex at $x = 1$.

**Step 2: Check whether the vertex lies in $[2]$.**

Clearly, $x = 1 \in [2]$.

**Step 3: Evaluate $f(x)$ at the vertex and endpoints.**

- At the vertex $x = 1$: $f(1) = (1 - 1)^2 + 2 = 2$ (minimum value).
- At the left endpoint $x = 0$: $f(0) = 0^2 - 2(0) + 3 = 3$.
- At the right endpoint $x = 2$: $f(2) = 2^2 - 2(2) + 3 = 3$.

Therefore, $y \in [2, 3]$ for all $x \in [2]$ (and since $|f(x)| \le 3$, $f$ is bounded on $[2]$).

**Answer:** **(B) $[2, 3]$**

### Example 7: Minimum Value of a Quadratic When the Vertex Lies Outside the Domain (Medium   JEE Level)

Find the minimum value of the quadratic expression $f(x) = 4x^2 - 7x + 4$ for all $x \in [1, 4]$:
(A) $1$
(B) $-1$
(C) $6$
(D) $\frac{15}{16}$

**Idea / Strategy:** Find the $x$-coordinate of the vertex first. Never blindly plug the vertex value as the answer without checking if it lies inside the given domain $[1, 4]$.

**Step 1: Locate the vertex of $f(x) = 4x^2 - 7x + 4$.**

For $a = 4$ and $b = -7$, the vertex occurs at:

$$
x_0 = -\frac{b}{2a} = -\frac{-7}{2(4)} = \frac{7}{8}
$$

**Step 2: Check if $x_0$ lies in $[1, 4]$.**

Since $\frac{7}{8} < 1$, the vertex lies **outside** (to the left of) the interval $[1, 4]$.

**Step 3: Use monotonicity on $[1, 4]$.**

Because $a = 4 > 0$, the parabola opens upward and is strictly increasing for all $x \ge \frac{7}{8}$. In particular, it is strictly increasing on $[1, 4]$.

**Step 4: Evaluate at the left endpoint $x = 1$ (and check $x = 5$).**

$$
f(1) = 4(1)^2 - 7(1) + 4 = 4 - 7 + 4 = 1
$$

At the right endpoint, $f(5) = 4(25) - 7(5) + 4 = 100 - 35 + 4 = 69$, so the full range on $[1, 4]$ is $[1]$ and the minimum value is $1$.

**Answer:** **(A) $1$**

---

## Implicit and Explicit Functions

Functions are often categorized by how the dependent variable $y$ is written relative to the independent variable $x$:

- **Explicit Function:** If $y$ is isolated and expressed in terms of $x$ alone in the form $y = f(x)$ then $y$ is an **explicit function** of $x$.
- **Implicit Function:** A function defined by an equation that is **not solved** for the dependent variable $y$ (where $x$ and $y$ are mixed together) is called an **implicit function**, such as $x^3 + y^3 = 1$ or $x^y = y^x$.

### Example 8: Identifying an Implicit Function (Easy)

Which of the following represents an implicit function?
(A) $y = \frac{x^2 + e^x + 5}{1 - \cos^{-1} x}$
(B) $y = x^2$
(C) $xy - \sin(x + y) = 0$
(D) $y = \frac{x^2 \log x}{\sin x}$

**Idea / Strategy:** Look for the equation where $y$ is **not** isolated in terms of $x$ alone.

**Step 1: Inspect each option.**

- In (A), $y$ is written explicitly in terms of $x$ alone.
- In (B), $y = x^2$ expresses $y$ explicitly in terms of $x$.
- In (D), $y$ is expressed explicitly in terms of $x$.
- In (C), $xy - \sin(x + y) = 0$ mixes $x$ and $y$ inside both a product and a sine function, so $y$ is not clearly expressed in terms of $x$ alone.

**Answer:** **(C) $xy - \sin(x + y) = 0$**

### Example 9: Finding the Domain of an Implicitly Defined Function (Medium   JEE Level)

Find the domain of definition of the function $y(x)$ given by the equation $2^x + 2^y = 2$.

**Idea / Strategy:** Isolate $2^y$ first, then use the fact that an exponential term $2^y$ is always strictly positive (or take $\log_2$ of both sides and enforce a positive argument).

**Step 1: Isolate $2^y$ in terms of $x$.**

$$
2^x + 2^y = 2 \implies 2^y = 2 - 2^x
$$

**Step 2: Solve for $y$ using $\log_2$.**

Taking $\log_2$ on both sides:

$$
\log_2(2^y) = \log_2(2 - 2^x) \implies y = \log_2(2 - 2^x)
$$

**Step 3: Apply the domain condition for $\log_2$.**

For $y$ to be a real number, the argument of the logarithm must be strictly positive (equivalently, $2^y > 0$):

$$
2 - 2^x > 0
$$

$$
2 > 2^x \implies 2^1 > 2^x
$$

Since the base $2 > 1$, the exponential function is strictly increasing, so the inequality direction stays the same:

$$
x < 1
$$

**Conclusion:** The domain of $y(x)$ is $x \in (-\infty, 1)$.

---

## Quick Formula Summary

| Concept | Formula / Test | Condition / Domain |
| :--- | :--- | :--- |
| **Equal / Identical Functions** | $D_f = D_g$, $\text{Co-domain}_f = \text{Co-domain}_g$, $f(x) = g(x)$ | Must hold for all $x \in D_f$; graphs must be identical |
| **Homogeneous Function** | $f(tx, ty) = t^n f(x, y)$ | Every term has the same degree $n$ |
| **Bounded Function** | $\|f(x)\| \le M$ | Must hold for all $x \in D_f$ with finite $M$ |
| **Explicit Function** | $y = f(x)$ | $y$ is isolated in terms of $x$ alone |
| **Implicit Function** | $F(x, y) = 0$ | Equation not solved for the dependent variable $y$ |

---

## Common Mistakes and JEE Traps

1. **Simplifying before checking the domain (Identical Functions)**
   - **Wrong:** Canceling $\frac{x^2}{x}$ to $x$ and concluding $f(x) = x$ and $g(x) = \frac{x^2}{x}$ are identical.
   - **Right:** Always compute $D_f$ and $D_g$ **before** any algebraic simplification. Here $D_f = \mathbb{R}$ while $D_g = \mathbb{R} - \{0\}$, so they are not identical.

2. **Blindly applying $\log a - \log b = \log\left(\frac{a}{b}\right)$**
   - **Wrong:** Saying $\log(x - 1) - \log(x - 2)$ and $\log\left(\frac{x - 1}{x - 2}\right)$ are identical on $(-\infty, 1) \cup (2, \infty)$.
   - **Right:** On $(-\infty, 1)$, both $x - 1$ and $x - 2$ are negative, so $\log(x - 1)$ and $\log(x - 2)$ are individually undefined. They are identical only on $(2, \infty)$.

3. **Assuming the vertex always gives the minimum on $[p, q]$**
   - **Wrong:** For $4x^2 - 7x + 4$ on $[1, 4]$, substituting the vertex $x = \frac{7}{8}$ to get $\frac{15}{16}$ as the minimum.
   - **Right:** Verify whether $x_0 = \frac{7}{8}$ lies inside $[1, 4]$. Since $\frac{7}{8} \notin [1, 4]$, the minimum occurs at the endpoint $x = 1$, giving $1$.

---

## Quick Check (Try It Yourself)

1. Are $f(x) = \frac{1}{x}$ and $g(x) = \frac{x}{x^2}$ identical functions? Briefly justify using their domains.

<details>
<summary>Show Answer & Explanation</summary>

Yes, they are identical functions.

Both $f(x) = \frac{1}{x}$ and $g(x) = \frac{x}{x^2}$ have the same domain $\mathbb{R} - \{0\}$ (and co-domain $\mathbb{R}$). For every $x \neq 0$, $g(x) = \frac{x}{x^2} = \frac{1}{x} = f(x)$, so their graphs are identical.

</details>

2. Check whether $f(x, y) = \frac{xy}{x^2 + y^2}$ is homogeneous, and state its degree if it is.

<details>
<summary>Show Answer & Explanation</summary>

Yes, it is a homogeneous function of degree $0$.

Substituting $x \to tx$ and $y \to ty$:

$$f(tx, ty) = \frac{(tx)(ty)}{(tx)^2 + (ty)^2} = \frac{t^2 xy}{t^2(x^2 + y^2)} = t^0 f(x, y)$$

</details>

3. Find the domain of $y(x)$ defined implicitly by $2^x + 2^y = 2$.

<details>
<summary>Show Answer & Explanation</summary>

The domain is $x \in (-\infty, 1)$.

Rearranging gives $2^y = 2 - 2^x$, so $y = \log_2(2 - 2^x)$. Since $2^y > 0$, we require:

$$2 - 2^x > 0 \implies 2^x < 2^1 \implies x < 1$$

</details>

