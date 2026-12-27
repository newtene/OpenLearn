## Introduction

The concept of the **limit of a function** is one of the fundamental ideas that distinguishes calculus from algebra and trigonometry. While algebra and trigonometry evaluate a function at a specific, fixed input, calculus studies how a function $f(x)$ behaves *near* a point.

![Graph of a function with a jump discontinuity showing different left-hand and right-hand approach values](assets/jump-discontinuity.webp)
*Figure: A function with a jump discontinuity, illustrating how left-hand and right-hand limits can differ at a point.*

We use limits to describe the way a function $f$ varies:
- **Continuous variation:** For some functions, small changes in $x$ produce only small changes in $f(x)$.
- **Erratic or jumping variation:** Other functions can have values that jump suddenly or vary erratically around a point.

Beyond describing function behavior, limits have a direct geometric application: we use limits to define **tangent lines** to graphs of functions. This geometric idea leads at once to the important concept of the **derivative** of a function.

**Prerequisites:** Before starting, you should be comfortable with function notation $f(x)$, open and closed intervals such as $(a, b)$ and $[-1, 2]$, domain restrictions of standard functions (like $\cos^{-1}(x)$), and reading open circles (holes) versus solid dots on a coordinate graph.

---

## Definition of a Limit

In plain English, saying that the limit of $f(x)$ as $x$ approaches $a$ equals $L$ means we can make the output $f(x)$ as close to the finite number $L$ as we like by choosing $x$ sufficiently close to $a$ (on either side of $a$), **without** ever setting $x$ equal to $a$.

![Diagram illustrating a function approaching a finite limit L as x approaches a](assets/limit-definition.webp)
*Figure: As x gets sufficiently close to a on either side, f(x) gets arbitrarily close to the finite limit L.*

### Formal Statement

Let $f(x)$ be defined on an open interval about $a$, except possibly at $a$ itself. If $f(x)$ gets arbitrarily close to $L$ (a finite number) for all $x$ sufficiently close to $a$, we say that $f(x)$ approaches the limit $L$ as $x$ approaches $a$, and we write:

$$
\lim_{x \to a} f(x) = L
$$

We read this as "the limit of $f(x)$, as $x$ approaches $a$, equals $L$."

Notice two critical features built into this definition:
1. $L$ must be a **finite** number.
2. $f(x)$ only needs to be defined on an open interval *around* $a$ it does not have to be defined *at* $a$, and even if it is, the value $f(a)$ does not affect the limit.

### Example 1: Evaluating a Limit When the Function Value Differs at a Point

Consider the function $y = f(x)$ on $[-1, 2]$ (from Fig. 1 of the chapter), where:
- For $x \in [-1, 0)$, the graph is the straight line segment $y = x$ connecting $(-1, -1)$ to an open circle at $(0, 0)$.
- At $x = 0$, there is a solid dot at $(0, 1)$, so $f(0) = 1$.
- For $x \in (0, 1)$, the graph is the straight line segment $y = -x$ connecting the open circle at $(0, 0)$ to an open circle at $(1, -1)$.

Find $\lim_{x \to 0} f(x)$ and compare it with $f(0)$.

**Idea / Strategy:** Look at the $y$-values that $f(x)$ approaches as $x$ gets closer and closer to $0$ from both the left and the right, ignoring the isolated dot at $x = 0$.

**Step 1: Examine $x$ values near $0$ from the left ($x < 0$).**
On $[-1, 0)$, $f(x) = x$. As $x$ gets arbitrarily close to $0$ from the left, $f(x)$ gets arbitrarily close to $0$.

**Step 2: Examine $x$ values near $0$ from the right ($x > 0$).**
On $(0, 1)$, $f(x) = -x$. As $x$ gets arbitrarily close to $0$ from the right, $f(x)$ also gets arbitrarily close to $0$.

**Step 3: Compare with $f(0)$.**
Even though $f(0) = 1$ (marked by the solid dot at $(0, 1)$), the definition of $\lim_{x \to 0} f(x)$ only depends on $x$ values sufficiently close to $0$ and *not equal* to $0$. Therefore:

$$
\lim_{x \to 0} f(x) = 0 \neq f(0)
$$

---

## Left Hand Limit (LHL) and Right Hand Limit (RHL)

When a function changes its formula or jumps at $x = a$, approaching $a$ from the left can give a different target value than approaching $a$ from the right. To test both directions separately, we define **one-sided limits**.

![Graph illustrating distinct left-hand and right-hand limits at x = 0](assets/one-sided-limit.webp)
*Figure: One-sided limits: approaching from the left gives a different value than approaching from the right.*

- **Left Hand Limit (LHL):** The value to which $f(x)$ approaches as $x$ tends to $a$ from the left-hand side ($x \to a^-$) is called the left-hand limit of $f(x)$ at $x = a$. Symbolically, using a small positive quantity $h \to 0$:

$$
\text{LHL} = \lim_{x \to a^-} f(x) = \lim_{h \to 0} f(a - h)
$$

- **Right Hand Limit (RHL):** The value to which $f(x)$ approaches as $x$ tends to $a$ from the right-hand side ($x \to a^+$) is called the right-hand limit of $f(x)$ at $x = a$. Symbolically:

$$
\text{RHL} = \lim_{x \to a^+} f(x) = \lim_{h \to 0} f(a + h)
$$

### Condition for Existence of a Limit

The limit of a function $f(x)$ is said to exist as $x \to a$ when both one-sided limits exist, are equal to each other, and equal a **finite quantity**:

$$
\lim_{x \to a^-} f(x) = \lim_{x \to a^+} f(x) = \text{Finite quantity}
$$

```mermaid
flowchart TD
    A["Evaluate lim as x approaches a of f(x)"] --> B{"Is f(x) defined on both sides of a?"}
    B -- "Only one side (endpoint)" --> C["Compute the available one-sided limit (LHL or RHL)"]
    C --> D{"Is it a finite number?"}
    D -- "Yes" --> E["Limit EXISTS and equals that finite value"]
    D -- "No" --> F["Limit DOES NOT EXIST"]
    B -- "Both sides of a" --> G["Compute LHL = lim_{h->0} f(a-h) and RHL = lim_{h->0} f(a+h)"]
    G --> H{"Is LHL = RHL = finite number?"}
    H -- "Yes" --> E
    H -- "No" --> F
```

### Example 2: Graphical Evaluation on $[-1, 2]$   One-Sided Limits at Endpoints and Interior Points

For the graph of $y = f(x)$ on $[-1, 2]$ (Fig. 1 of the chapter):
- On $[-1, 0)$, $f(x)$ is the line segment from $(-1, -1)$ to $(0, 0)$ (open circle at $(0, 0)$).
- At $x = 0$, $f(0) = 1$.
- On $(0, 1)$, $f(x)$ is the line segment from $(0, 0)$ (open circle) to $(1, -1)$ (open circle).
- On $[1, 2]$, $f(x)$ is the line segment from $(1, 0)$ (solid dot) to $(2, 1)$ (solid dot).

Evaluate:
1. $\lim_{x \to -1^+} f(x)$
2. $\lim_{x \to 0^-} f(x)$
3. $\lim_{x \to 2^-} f(x)$

**Idea / Strategy:** Use the $h$-substitution $f(a + h)$ for right-hand approach and $f(a - h)$ for left-hand approach, reading the $y$-coordinate approached along each branch.

**Step 1: Evaluate $\lim_{x \to -1^+} f(x)$.**
Approaching $-1$ from the right means $x = -1 + h$ with $h \to 0$ ($h > 0$), which lies on the branch $[-1, 0)$:

$$
\lim_{x \to -1^+} f(x) = \lim_{h \to 0} f(-1 + h) = f(-1^+) = -1
$$

**Step 2: Evaluate $\lim_{x \to 0^-} f(x)$.**
Approaching $0$ from the left means $x = 0 - h$ with $h \to 0$ ($h > 0$), which also lies on the branch $[-1, 0)$:

$$
\lim_{x \to 0^-} f(x) = \lim_{h \to 0} f(0 - h) = f(0^-) = 0
$$

**Step 3: Evaluate $\lim_{x \to 2^-} f(x)$.**
Approaching $2$ from the left means $x = 2 - h$ with $h \to 0$ ($h > 0$), which lies on the branch $[1, 2]$:

$$
\lim_{x \to 2^-} f(x) = \lim_{h \to 0} f(2 - h) = f(2^-) = 1
$$

### Example 3: Graphical Evaluation on $[-1, 2]$   Testing Limit Existence at $x = 0$ and $x = 1$

Using the same graph of $y = f(x)$ on $[-1, 2]$ from Example 2, determine whether $\lim_{x \to 0} f(x)$ and $\lim_{x \to 1} f(x)$ exist.

**Idea / Strategy:** Since $f(x)$ is defined on both sides of $x = 0$ and on both sides of $x = 1$, compute both $\text{LHL}$ and $\text{RHL}$ at each point and check whether $\text{LHL} = \text{RHL} = \text{finite quantity}$.

**Step 1: Check existence at $x = 0$.**
From Example 2, $\text{LHL} = \lim_{x \to 0^-} f(x) = 0$.
Approaching $0$ from the right along $(0, 1)$, the $y$-values approach the open circle at $(0, 0)$:

$$
\text{RHL} = \lim_{x \to 0^+} f(x) = \lim_{h \to 0} f(0 + h) = f(0^+) = 0
$$

Since $\text{LHL} = \text{RHL} = 0$ (a finite quantity), $\lim_{x \to 0} f(x) = 0$.

**Step 2: Check existence at $x = 1$.**
Approaching $1$ from the left along $(0, 1)$, the $y$-values approach the open circle at $(1, -1)$:

$$
\text{LHL} = \lim_{x \to 1^-} f(x) = \lim_{h \to 0} f(1 - h) = f(1^-) = -1
$$

Approaching $1$ from the right along $[1, 2]$, the $y$-values approach the solid dot at $(1, 0)$:

$$
\text{RHL} = \lim_{x \to 1^+} f(x) = \lim_{h \to 0} f(1 + h) = f(1^+) = 0
$$

Since $\text{LHL} = -1 \neq 0 = \text{RHL}$, $\lim_{x \to 1} f(x)$ **does not exist**.

---

## Crucial Rules on Domain, Endpoints, and $x \neq a$

Keep these two essential rules in mind when evaluating any limit:

1. **$x \to a$ necessarily implies $x \neq a$:** While evaluating a limit at $x = a$, we are **not** concerned with the value of the function at $x = a$. In fact, the function may or may not be defined at $x = a$.
2. **One-sided vs. both-sided limits:**
   - If $f(x)$ is defined **only on one side** of $x = a$, a one-sided limit is good enough to establish the existence of the limit.
   - If $f(x)$ is defined **on either side** of $a$, both-sided limits ($\text{LHL}$ and $\text{RHL}$) must be considered.

| Domain Situation Around $x = a$ | Required Check | Example |
| :--- | :--- | :--- |
| Defined on both sides of $a$ | Both $\text{LHL}$ and $\text{RHL}$ must exist finitely and be equal | $\lim_{x \to 1} f(x)$ in Fig. 1 (DNE since $-1 \neq 0$) |
| Defined only on the left of $a$ | Only $\text{LHL} = \lim_{x \to a^-} f(x)$ is needed | $\lim_{x \to 1} \cos^{-1}(x) = 0$ |
| Defined only on the right of $a$ | Only $\text{RHL} = \lim_{x \to a^+} f(x)$ is needed | $\lim_{x \to 0^+} f(x) = -1$ at left endpoint $x = 0$ |

### Example 4: Limit at a Domain Endpoint   $\lim_{x \to 1} \cos^{-1}(x)$

Evaluate $\lim_{x \to 1} \cos^{-1}(x)$.

**Idea / Strategy:** Check the domain of $f(x) = \cos^{-1}(x)$ around $x = 1$. Since $\cos^{-1}(x)$ is defined only for $-1 \le x \le 1$, it is not defined for $x > 1$ even in its immediate vicinity.

**Step 1: Identify the valid side of approach.**
Because $f(x) = \cos^{-1}(x)$ is defined only for $x \le 1$ near $x = 1$, we only need the left-hand limit $\lim_{x \to 1^-} \cos^{-1}(x)$.

**Step 2: Evaluate the one-sided limit.**
As $x \to 1^-$ (that is, $x$ approaches $1$ through values slightly less than $1$), $\cos^{-1}(x)$ approaches $\cos^{-1}(1) = 0$:

$$
\lim_{x \to 1} \cos^{-1}(x) = \lim_{x \to 1^-} \cos^{-1}(x) = 0
$$

### Example 5: Comprehensive Graphical Exercise (Parts a–f)   Endpoints, Jumps, and Peaks

Consider the piecewise graph of $y = f(x)$ defined for $x > 0$ (from the chapter's 12-part graphical exercise):
- Not defined for $x < 0$.
- On $(0, 1]$: starts at an open circle at $(0, -1)$ and curves up to a solid dot at $(1, 1)$.
- On $(1, 2]$: starts at an open circle at $(1, 2)$ and rises linearly to $(2, 3)$.
- On $[2, 3]$: falls linearly from $(2, 3)$ to a solid dot at $(3, 2)$.

Find:
- (a) $\lim_{x \to 0^-} f(x)$
- (b) $\lim_{x \to 0^+} f(x)$
- (c) $\lim_{x \to 1^-} f(x)$
- (d) $\lim_{x \to 1^+} f(x)$
- (e) $\lim_{x \to 2^-} f(x)$
- (f) $\lim_{x \to 2^+} f(x)$

**Idea / Strategy:** For each target $x$-value, check whether the graph exists on the specified side, then trace the $y$-coordinate the curve approaches along that side.

**Step 1: Parts (a) and (b) at $x = 0$.**
- (a) As $x \to 0^-$: **limit does not exist**, because the function is not defined to the left of $x = 0$.
- (b) As $x \to 0^+$: $f(x) \to -1$ along the curve from the open circle at $(0, -1)$, so:

$$
\lim_{x \to 0^+} f(x) = -1
$$

**Step 2: Parts (c) and (d) at $x = 1$.**
- (c) As $x \to 1^-$: $f(x) \to 1$ along the curve ending at $(1, 1)$, so:

$$
\lim_{x \to 1^-} f(x) = 1
$$

- (d) As $x \to 1^+$: $f(x) \to 2$ along the line starting at the open circle $(1, 2)$, so:

$$
\lim_{x \to 1^+} f(x) = 2
$$

**Step 3: Parts (e) and (f) at $x = 2$.**
- (e) As $x \to 2^-$: $f(x) \to 3$ along the rising segment toward $(2, 3)$, so:

$$
\lim_{x \to 2^-} f(x) = 3
$$

- (f) As $x \to 2^+$: $f(x) \to 3$ along the falling segment leaving $(2, 3)$, so:

$$
\lim_{x \to 2^+} f(x) = 3
$$

### Example 6: Comprehensive Graphical Exercise (Parts g–l)   Jumps, Flat Segments, Infinity, and Vertical Asymptotes

Continuing with the same graph of $y = f(x)$ from Example 5:
- On $(3, 4]$: starts at an open circle at $(3, 3)$ and rises linearly to a solid dot at $(4, 4)$.
- On $[4, 5)$: horizontal segment at $y = 4$ ending at an open circle at $(5, 4)$.
- On $(5, 6)$: curve falls sharply downward, approaching a vertical asymptote at $x = 6$ (heading toward $-\infty$).
- For $x \ge 6$: starts at a solid dot at $(6, 0)$ and rises toward a horizontal asymptote at $y = 2$ as $x \to \infty$.

Find:
- (g) $\lim_{x \to 3^-} f(x)$
- (h) $\lim_{x \to 3^+} f(x)$
- (i) $\lim_{x \to 4^-} f(x)$
- (j) $\lim_{x \to 4^+} f(x)$
- (k) $\lim_{x \to \infty} f(x)$
- (l) $\lim_{x \to 6^-} f(x)$

**Idea / Strategy:** Trace each one-sided approach carefully, and remember that for a limit to *exist*, the approached value must be a finite number.

**Step 1: Parts (g) and (h) at $x = 3$.**
- (g) As $x \to 3^-$: $f(x) \to 2$ along the segment ending at $(3, 2)$, so:

$$
\lim_{x \to 3^-} f(x) = 2
$$

- (h) As $x \to 3^+$: $f(x) \to 3$ along the segment starting at the open circle $(3, 3)$, so:

$$
\lim_{x \to 3^+} f(x) = 3
$$

**Step 2: Parts (i) and (j) at $x = 4$.**
- (i) As $x \to 4^-$: $f(x) \to 4$ along the rising segment toward $(4, 4)$, so:

$$
\lim_{x \to 4^-} f(x) = 4
$$

- (j) As $x \to 4^+$: $f(x) \to 4$ along the horizontal segment at $y = 4$, so:

$$
\lim_{x \to 4^+} f(x) = 4
$$

**Step 3: Part (k) as $x \to \infty$.**
As $x \to \infty$, the curve rises toward the horizontal dashed line $y = 2$:

$$
\lim_{x \to \infty} f(x) = 2
$$

**Step 4: Part (l) as $x \to 6^-$.**
As $x \to 6^-$, the curve drops without bound along the vertical asymptote $x = 6$, so $f(x) \to -\infty$:

$$
\lim_{x \to 6^-} f(x) = -\infty
$$

Because $-\infty$ is **not** a finite quantity, the limit **does not exist**.

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Two-sided limit | $\lim_{x \to a} f(x) = L$ | $f(x)$ defined on an open interval about $a$ (except possibly at $a$); $L$ is finite; $x \neq a$ |
| Left Hand Limit (LHL) | $\lim_{x \to a^-} f(x) = \lim_{h \to 0} f(a - h)$ | $h > 0$; approaches $a$ from the left ($x < a$) |
| Right Hand Limit (RHL) | $\lim_{x \to a^+} f(x) = \lim_{h \to 0} f(a + h)$ | $h > 0$; approaches $a$ from the right ($x > a$) |
| Existence of limit (interior point) | $\lim_{x \to a^-} f(x) = \lim_{x \to a^+} f(x) = L$ | Both LHL and RHL exist, are equal, and $L$ is finite |
| Existence at a domain endpoint | $\lim_{x \to a^-} f(x) = L$ or $\lim_{x \to a^+} f(x) = L$ | $f(x)$ defined on only one side of $a$; the available one-sided limit is finite |

---

## Common Mistakes and JEE Traps

1. **Confusing $f(a)$ with $\lim_{x \to a} f(x)$:**
   - **Wrong:** Thinking that because $f(0) = 1$ in Fig. 1, $\lim_{x \to 0} f(x)$ must be $1$ (or thinking a hole at $x = a$ means the limit does not exist).
   - **Right:** $x \to a$ necessarily implies $x \neq a$. The value $f(a)$ is completely irrelevant to $\lim_{x \to a} f(x)$.

2. **Demanding both-sided limits at a domain endpoint:**
   - **Wrong:** Saying $\lim_{x \to 1} \cos^{-1}(x)$ does not exist because $\cos^{-1}(x)$ is undefined for $x > 1$.
   - **Right:** When $f(x)$ is defined only on one side of $x = a$, that one-sided limit is sufficient to establish the existence of the limit. Thus $\lim_{x \to 1} \cos^{-1}(x) = 0$.

3. **Treating $\pm\infty$ as an existing limit:**
   - **Wrong:** Writing $\lim_{x \to 6^-} f(x) = -\infty$ and concluding the limit exists.
   - **Right:** The notation $= -\infty$ describes unbounded downward behavior; the limit **does not exist** because it is not a finite quantity.

---

## Quick Check (Try It Yourself)

### Question 1
Using the graph from Example 2 (Fig. 1 on $[-1, 2]$), does $\lim_{x \to 0} f(x)$ exist, and why or why not?

<details>
<summary>Show Answer & Explanation</summary>

Yes, $\lim_{x \to 0} f(x) = 0$. Even though $f(0) = 1$, we have $\lim_{x \to 0^-} f(x) = 0$ and $\lim_{x \to 0^+} f(x) = 0$. Because both one-sided limits exist, are finite, and are equal ($\text{LHL} = \text{RHL} = 0$), the limit exists and equals $0$.

</details>

### Question 2
Using the graph from Examples 5 and 6, determine whether $\lim_{x \to 3} f(x)$ and $\lim_{x \to 4} f(x)$ exist.

<details>
<summary>Show Answer & Explanation</summary>

- At $x = 3$: $\lim_{x \to 3^-} f(x) = 2$ and $\lim_{x \to 3^+} f(x) = 3$. Since $\text{LHL} \neq \text{RHL}$, $\lim_{x \to 3} f(x)$ **does not exist**.
- At $x = 4$: $\lim_{x \to 4^-} f(x) = 4$ and $\lim_{x \to 4^+} f(x) = 4$. Since $\text{LHL} = \text{RHL} = 4$ (finite), $\lim_{x \to 4} f(x) = 4$ **exists**.

</details>

### Question 3
Suppose a function $g(x)$ is defined only for $x \ge 2$, and as $x \to 2^+$, $g(x) \to 5$. Does $\lim_{x \to 2} g(x)$ exist?

<details>
<summary>Show Answer & Explanation</summary>

Yes, $\lim_{x \to 2} g(x) = 5$. When a function is defined only on one side of $x = 2$, the one-sided limit $\lim_{x \to 2^+} g(x) = 5$ (finite) is sufficient to establish the existence of the limit.

</details>

