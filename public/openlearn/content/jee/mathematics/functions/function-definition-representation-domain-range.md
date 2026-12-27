# Function: Definition, Representation, Domain, Co-domain, and Range

## Introduction

Functions are the backbone of JEE calculus, coordinate geometry, and algebra. Whenever you model how one quantity depends on another such as velocity as a function of time, or area as a function of radius you are working with a function. Mastering how functions are defined, represented, and restricted by their **domain** and **range** prevents subtle sign and boundary errors that cost marks in JEE Main and Advanced.

Think of a function as a deterministic machine: you feed in one valid input $x$, and the machine produces **exactly one** output $y$. Two different inputs can produce the same output, but a single input can never produce two different outputs.

**Prerequisites:** Basic set theory (sets, subsets, Cartesian product $A \times B$), interval notation, and solving linear/quadratic inequalities.

---

## 1. What Is a Function?

### Definition, Image, and Pre-Image

A relation $R$ from a non-empty set $A$ to a non-empty set $B$ is called a **function** if **each element of $A$ is uniquely associated with some element of $B$**. We denote a function from $A$ to $B$ by:

$$
f : A \to B \quad \text{or} \quad A \xrightarrow{f} B
$$

This reads "$f$ is a function from $A$ to $B$" or "$f$ maps $A$ to $B$."

If an element $a \in A$ is associated with an element $b \in B$, we write:

$$
b = f(a) \quad \text{or} \quad f : a \to b \quad \text{or} \quad (a, b) \in f
$$

- **$b$** is called the **$f$-image of $a$**, the **image of $a$ under $f$**, or the **value of the function $f$ at $a$**.
- **$a$** is called the **pre-image of $b$** or the **argument of $b$ under $f$**.

In terms of Cartesian products, a function $f$ from $A$ to $B$ is a subset of $A \times B$ in which every $a \in A$ appears as the first coordinate in **one and only one** ordered pair belonging to $f$.

```mermaid
flowchart LR
    A["Input a in A (Pre-image / Argument)"] -->|"Unique rule f"| B["Output b = f(a) in B (Image)"]
```

### Example 1: Identifying Functions from Ordered Pairs (Easy)

Let $A = \{1, 2, 3\}$ and $B = \{4, 5, 6\}$. Determine whether the following relations from $A$ to $B$ are functions:
1. $R_1 = \{(1, 4), (2, 5), (3, 5)\}$
2. $R_2 = \{(1, 4), (1, 5), (2, 6), (3, 4)\}$
3. $R_3 = \{(1, 4), (2, 5)\}$

**Idea / Strategy:** Check whether every element of $A$ appears as a first coordinate **at least once** (existence) and **at most once** (uniqueness).

1. For $R_1$:
   - Every element $1, 2, 3 \in A$ has an image in $B$.
   - Each element of $A$ appears in only one ordered pair (note that $2$ and $3$ sharing the image $5$ is allowed).
   - Therefore, $R_1$ **is a function**.
2. For $R_2$:
   - The element $1 \in A$ is associated with both $4$ and $5$ ($4 \ne 5$), violating uniqueness.
   - Therefore, $R_2$ **is not a function**.
3. For $R_3$:
   - The element $3 \in A$ has no image in $B$, violating existence for all elements of $A$.
   - Therefore, $R_3$ **is not a function**.

### Example 2: Finding Image and Pre-Image in a Mapping (Medium)

Let $f : A \to B$ be defined by $f(x) = x^2 - 1$, where $A = \{-2, -1, 0, 1, 2\}$ and $B = \{-1, 0, 1, 2, 3, 4\}$. Find the image of $-2$ and all pre-images of $3$.

**Idea / Strategy:** Substitute $x = -2$ into $f(x)$ for the image, and solve $f(x) = 3$ for $x \in A$ to find the pre-images.

- **Image of $-2$:**

$$
f(-2) = (-2)^2 - 1 = 4 - 1 = 3
$$

So the $f$-image of $-2$ is $3$.

- **Pre-images of $3$:** Set $f(x) = 3$:

$$
x^2 - 1 = 3 \implies x^2 = 4 \implies x = 2 \text{ or } x = -2
$$

Check membership in $A$: both $2 \in A$ and $-2 \in A$. Therefore, the pre-images of $3$ under $f$ are $-2$ and $2$.

---

## 2. Representation of a Function

A function can be represented in three primary ways: by **ordered pairs**, by a **formula**, or **graphically**.

### Ordered Pair Representation

Every function $f : A \to B$ written as a set of ordered pairs must satisfy three conditions:
1. $f \subset A \times B$
2. $\forall a \in A$, there exists $b \in B$ such that $(a, b) \in f$
3. $(a, b) \in f$ and $(a, c) \in f \implies b = c$

### Formula-Based Representation (Uniform vs. Piecewise)

Functions are often written using algebraic or transcendental formulas:
- **Uniformly defined functions** use a single formula across their entire domain, for example:

$$
f : \mathbb{R} \to \mathbb{R}, \quad y = f(x) = 4x \quad \text{or} \quad f(x) = x^2
$$

- **Non-uniformly (piecewise) defined functions** use different formulas on different subsets of the domain, for example:

$$
f(x) = \begin{cases} x + 1, & -1 \le x < 4 \\ -x, & 4 \le x < 7 \end{cases} \qquad \text{and} \qquad g(x) = \begin{cases} x^2, & x \ge 0 \\ -x - 1, & x < 0 \end{cases}
$$

### Graphical Representation and the Vertical Line Test

A curve in the $xy$-plane represents a function $y = f(x)$ if and only if **no vertical line intersects the graph at more than one point**.

![Diagram illustrating the vertical line test on graphs in the xy-plane](assets/vertical-line-test-svg.webp)
*Figure: Vertical line test: a curve represents a function only if every vertical line intersects it at most once.*

- If a vertical line $x = x_1$ cuts the graph at more than one point, then $x_1$ has multiple $y$-values, so the graph **cannot** represent a function.
- **Key principle:** **Every function is a relation, but every relation is not necessarily a function.**

### Example 3: Evaluating a Piecewise-Defined Function (Easy)

Given the non-uniformly defined function:

$$
f(x) = \begin{cases} x + 1, & -1 \le x < 4 \\ -x, & 4 \le x < 7 \end{cases}
$$

Find the values of $f(0)$, $f(4)$, and $f(7)$ if defined.

**Idea / Strategy:** Identify which interval contains each input $x$, paying close attention to open ($<$) vs. closed ($\le$) endpoints.

- For $x = 0$: Since $-1 \le 0 < 4$, use the first branch:

$$
f(0) = 0 + 1 = 1
$$

- For $x = 4$: Since $4 \le 4 < 7$, use the second branch:

$$
f(4) = -4
$$

- For $x = 7$: Neither $-1 \le x < 4$ nor $4 \le x < 7$ includes $x = 7$. Hence, $f(7)$ is **not defined** (outside the domain $[-1, 7)$).

### Example 4: Applying the Ordered Pair Condition and Vertical Line Test (Medium)

Determine which of the following define $y$ as a function of $x$ for $x, y \in \mathbb{R}$:
1. $f = \{(x, x^2) \mid x \in \mathbb{R}\}$
2. $R = \{(x, y) \mid x^2 + y^2 = 9\}$

**Idea / Strategy:** Test whether each $x$ produces a unique $y$ (algebraically and via the vertical line test).

1. For $f = \{(x, x^2) \mid x \in \mathbb{R}\}$:
   - Every $x \in \mathbb{R}$ gives a unique value $y = x^2 \in \mathbb{R}$.
   - Any vertical line $x = k$ intersects the parabola $y = x^2$ at exactly one point $(k, k^2)$.
   - Thus, $f$ **is a function**.
2. For $R = \{(x, y) \mid x^2 + y^2 = 9\}$:
   - For $x = 0$, $y^2 = 9 \implies y = 3$ or $y = -3$.
   - The vertical line $x = 0$ cuts the circle at two points $(0, 3)$ and $(0, -3)$.
   - Thus, $R$ is a relation, **not a function**.

---

## 3. Domain, Co-Domain, and Range

### Formal Definitions and Standard Number Sets

Let $f : A \to B$ be a function:
- **Domain of $f$:** The set $A$ of all valid inputs:

![Set mapping diagram showing domain, co-domain, and range of a function](assets/domain-range-codomain.webp)
*Figure: Relationship between domain, co-domain, and range for a mapping f from set A to set B.*

$$
\text{Domain of } f = \{a \mid a \in A, \; (a, f(a)) \in f\}
$$

- **Co-domain of $f$:** The target set $B$.
- **Range of $f$:** The set of all $f$-images of elements in $A$:

$$
\text{Range of } f = \{f(a) \mid a \in A, \; f(a) \in B\}
$$

**Standard Number Set Notations:**

| Set Description | Notation |
| :--- | :--- |
| All positive real numbers | $\mathbb{R}^+$ or $\mathbb{R}_{>0}$ |
| All negative real numbers | $\mathbb{R}^-$ or $\mathbb{R}_{<0}$ |
| All non-zero real numbers | $\mathbb{R}^*$ or $\mathbb{R}_{\ne 0}$ |
| All integers | $\mathbb{Z}$ or $I$ |

### Continuous Functions and Range as a Subset of Co-Domain

1. **Implicit Domain Rule:** If only the formula (rule) of a function is given without specifying set $A$, the domain is the set of all real numbers $x$ for which $f(x)$ is real and defined.
2. **Continuous Function Range:** For a continuous function on a closed interval, the interval from its minimum value to its maximum value gives the range:

$$
\text{Range} = [\min f(x), \; \max f(x)]
$$

3. **Subset Property:** Every output lies in $B$, so the range is always a subset of the co-domain:

$$
\text{Range} \subseteq \text{Co-domain}
$$

### Example 5: Finding the Domain of a Square Root Function (Easy)

Find the domain of the function $y = \sqrt{5 - 2x}$.

**Idea / Strategy:** A real square root $\sqrt{g(x)}$ is defined if and only if the expression inside the radical is non-negative ($g(x) \ge 0$).

Set the radicand $\ge 0$:

$$
5 - 2x \ge 0
$$

$$
5 \ge 2x \implies x \le \frac{5}{2}
$$

Therefore, the domain is:

$$
\left(-\infty, \frac{5}{2}\right]
$$

### Example 6: Domain Involving Absolute Value in a Denominator (Medium)

Find the domain of the function $y = \frac{1}{\sqrt{x - |x|}}$.

**Idea / Strategy:** For $\frac{1}{\sqrt{g(x)}}$ to be real and defined, the denominator cannot be zero and the radicand must be non-negative, so we require $g(x) > 0$.

We need:

$$
x - |x| > 0 \implies |x| < x
$$

Check the two cases for $|x|$:
- If $x \ge 0$, then $|x| = x$, so $|x| < x$ becomes $x < x$, which is false.
- If $x < 0$, then $|x| = -x > 0 > x$, so $|x| < x$ is also false.

Hence, $x$ cannot take any real value. Therefore, the domain is $\phi$ (the empty set).

### Example 7: Domain of a Rational-Radical Function with Sign Analysis (JEE Level)

Find the domain of $f(x) = \frac{\sqrt{x^3 - x}}{4 - x^2}$ (where $x^3 - x$ is under a square root in the numerator and $4 - x^2$ is in the denominator; if $\frac{1}{\sqrt{x^3-x}}$ is required, $x^3 - x > 0$). Let us find the domain when $4 - x^2 \ne 0$ and $x^3 - x > 0$.

**Idea / Strategy:** Enforce both denominator non-zero and strict positivity of the radical expression, then use a sign chart (wavy curve).

1. **Denominator condition:**

$$
4 - x^2 \ne 0 \implies x \ne \pm 2
$$

2. **Positivity condition:**

$$
x^3 - x > 0 \implies x(x - 1)(x + 1) > 0
$$

The critical points are $x = -1, 0, 1$. Checking the sign of $x(x - 1)(x + 1)$ on each interval:

| Interval | Sign of $x(x - 1)(x + 1)$ | Included? |
| :--- | :--- | :--- |
| $(-\infty, -1)$ | $(-)(-)(-) = -$ | No |
| $(-1, 0)$ | $(-)(-)(+) = +$ | Yes |
| $(0, 1)$ | $(+)(-)(+) = -$ | No |
| $(1, \infty)$ | $(+)(+)(+) = +$ | Yes |

3. **Combine with $x \ne \pm 2$:** Notice $-2 \notin (-1, 0) \cup (1, \infty)$, while $2 \in (1, \infty)$ must be excluded.

Therefore, the domain is:

$$
D = (-1, 0) \cup (1, 2) \cup (2, \infty)
$$

### Example 8: Finding the Range of a Trigonometric Function (Easy)

Find the range of $f(x) = 3 - \cos x$.

**Idea / Strategy:** Start from the known bounded range of $\cos x$ and build $3 - \cos x$ step by step using inequalities.

For all $x \in \mathbb{R}$:

$$
-1 \le \cos x \le 1
$$

Multiply by $-1$ (reversing inequalities):

$$
-1 \le -\cos x \le 1
$$

Add $3$ to all parts:

$$
2 \le 3 - \cos x \le 4
$$

Since $f(x)$ is continuous on $\mathbb{R}$, it attains every value between its minimum $2$ and maximum $4$. Therefore, the range of $f(x)$ is $[1, 2]$.

### Example 9: Finding the Range of a Logarithmic Composite Function (Medium)

Find the range of $f(x) = \log_2\left((x - 1)^2 + 4\right)$.

**Idea / Strategy:** First bound the inner quadratic expression $(x - 1)^2 + 4$, then apply the strictly increasing $\log_2$ function.

1. For all $x \in \mathbb{R}$, $(x - 1)^2 \ge 0$, with equality at $x = 1$. Thus:

$$
4 \le (x - 1)^2 + 4 < \infty
$$

2. Since the base $2 > 1$, $\log_2$ is strictly increasing, so applying $\log_2$ preserves the inequalities:

$$
\log_2 4 \le \log_2\left((x - 1)^2 + 4\right) < \infty
$$

$$
2 \le \log_2\left((x - 1)^2 + 4\right) < \infty
$$

Therefore, the range of $f(x)$ is $[2, \infty)$.

### Example 10: Range of a Rational Function with a Removable Discontinuity (Medium)

Find the range of $f(x) = \frac{x^2 - 4}{x - 2}$.

**Idea / Strategy:** Factor and simplify the expression while preserving the original domain restriction $x \ne 2$.

Factor the numerator:

$$
f(x) = \frac{(x - 2)(x + 2)}{x - 2} = x + 2, \quad x \ne 2
$$

For $x \in \mathbb{R} \setminus \{2\}$, $x + 2$ takes every real value except the value at $x = 2$, which is $2 + 2 = 4$.

Therefore, the range of $f(x)$ is $\mathbb{R} - \{4\}$.

### Example 11: Range of a Nested Logarithmic Trigonometric Function (JEE Level)

Find the range of $f(x) = \log_2\left(2 - \log_2(16\sin^2 x + 1)\right)$.

**Idea / Strategy:** Work from the innermost expression outward, checking domain validity ($> 0$) before taking the outer logarithm.

1. **Bound the innermost term:** Since $0 \le \sin^2 x \le 1$:

$$
1 \le 16\sin^2 x + 1 \le 17
$$

2. **Apply the inner $\log_2$:** Since $2 > 1$:

$$
0 \le \log_2(16\sin^2 x + 1) \le \log_2 17
$$

3. **Form the argument of the outer $\log_2$:**

$$
2 - \log_2 17 \le 2 - \log_2(16\sin^2 x + 1) \le 2
$$

4. **Apply domain restriction for the outer $\log_2$:** The argument must be strictly positive, and since $\log_2 17 > \log_2 16 = 4$, the lower bound $2 - \log_2 17$ is negative. Thus, the valid positive values of the argument lie in:

$$
0 < 2 - \log_2(16\sin^2 x + 1) \le 2
$$

5. **Apply the outer $\log_2$:**

$$
-\infty < \log_2\left(2 - \log_2(16\sin^2 x + 1)\right) \le \log_2 2 = 1
$$

Wait check $\log_2 2$: $\log_2 2 = 1$, so the maximum value is $1$. Therefore, the range is $(-\infty, 1]$.

---

## Quick Formula Summary

| Concept | Formula / Criterion | Condition / Domain |
| :--- | :--- | :--- |
| Function $f : A \to B$ | $(a, b) \in f$ and $(a, c) \in f \implies b = c$ | $\forall a \in A, \exists b \in B$ |
| Vertical Line Test | Any vertical line cuts graph at most once | Graph in $xy$-plane |
| Domain & Range | $\text{Domain} = A$, $\text{Range} = \{f(a) \mid a \in A\}$ | $\text{Range} \subseteq \text{Co-domain}$ |
| Continuous Function Range | $[\min f(x), \; \max f(x)]$ | $f$ continuous on closed interval |
| Square Root Domain | $\sqrt{g(x)}$ | $g(x) \ge 0$ |
| Denominator Radical Domain | $\frac{1}{\sqrt{g(x)}}$ | $g(x) > 0$ |

---

## Common Mistakes and JEE Traps

1. **Simplifying before finding domain/range:**
   - **Wrong:** Writing $\frac{x^2 - 4}{x - 2} = x + 2$ and concluding the domain is $\mathbb{R}$ and range is $\mathbb{R}$.
   - **Right:** Always determine domain restrictions *before* canceling factors; $x \ne 2$ excludes $4$ from the range, giving $\mathbb{R} - \{4\}$.
2. **Confusing co-domain with range:**
   - **Wrong:** Assuming the range of $f : A \to B$ must equal $B$.
   - **Right:** Range is always a *subset* of the co-domain ($\text{Range} \subseteq B$), and may be strictly smaller.
3. **Allowing zero in a denominator radical:**
   - **Wrong:** Setting $x - |x| \ge 0$ for $\frac{1}{\sqrt{x - |x|}}$ and getting $[0, \infty)$.
   - **Right:** A radical in the denominator requires strict inequality $x - |x| > 0$, which yields $\phi$.

---

## Quick Check (Try It Yourself)

**Question 1:** Find the domain of $f(x) = \frac{1}{\sqrt{9 - x^2}}$.

<details>
<summary>Show Answer & Explanation</summary>

For $\frac{1}{\sqrt{9 - x^2}}$ to be real and defined, we need $9 - x^2 > 0$:

$$x^2 < 9 \implies -3 < x < 3$$

Thus, the domain is $(-3, 3)$.

</details>

**Question 2:** Find the range of $f(x) = \frac{1}{8 - 3\sin x}$.

<details>
<summary>Show Answer & Explanation</summary>

Since $-1 \le \sin x \le 1$, we have $-3 \le -3\sin x \le 3$, so:

$$5 \le 8 - 3\sin x \le 11$$

Taking reciprocals (all values are positive, so inequalities reverse):

$$\frac{1}{11} \le \frac{1}{8 - 3\sin x} \le \frac{1}{5}$$

Thus, the range is $\left[\frac{1}{11}, \frac{1}{5}\right]$.

</details>

**Question 3:** Let $A = \{1, 2, 3\}$ and $B = \{a, b\}$. Does $R = \{(1, a), (2, a), (3, a)\}$ represent a function from $A$ to $B$? What is its range?

<details>
<summary>Show Answer & Explanation</summary>

Yes, $R$ is a function because every element of $A$ ($1, 2, 3$) appears in one and only one ordered pair. Its co-domain is $B = \{a, b\}$, and its range is $\{a\} \subseteq B$.

</details>

