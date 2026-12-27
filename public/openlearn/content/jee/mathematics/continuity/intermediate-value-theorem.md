## Introduction

Suppose you are drawing the graph of a smooth, unbroken curve from point $A$ at height $f(a)$ to point $B$ at height $f(b)$ without lifting your pen from the paper. Can you get from height $f(a)$ to height $f(b)$ without passing through every intermediate height $y_0$ between them? No   because the curve has no jumps or breaks, it must cross every horizontal line $y = y_0$ between $f(a)$ and $f(b)$ at least once.

This simple geometric observation is the **Intermediate Value Theorem (IVT)**. In JEE Mathematics, IVT is one of the most reliable tools for proving that an equation has at least one root in an interval   even when the equation cannot be solved algebraically.

### Prerequisites from Continuity

Before applying the Intermediate Value Theorem, recall two foundational ideas:

1. **Continuity at a point $x = c$:** A function $f(x)$ is continuous at $x = c$ if its left-hand limit, right-hand limit, and function value are all equal and finite:

$$
\lim_{h \to 0} f(c - h) = \lim_{h \to 0} f(c + h) = f(c) = \text{finite quantity} \quad (h > 0)
$$

2. **Continuity on a closed interval $[a, b]$:** A function $f(x)$ is continuous on $[a, b]$ if:
   - $f(x)$ is continuous at every point in the open interval $(a, b)$,
   - $f(x)$ is right-continuous at $a$, i.e., $\lim_{x \to a^+} f(x) = f(a)$ (finite), and
   - $f(x)$ is left-continuous at $b$, i.e., $\lim_{x \to b^-} f(x) = f(b)$ (finite).

All **polynomial, trigonometric, exponential, and logarithmic functions** are continuous in their respective domains. Moreover, sums, differences, scalar multiples $K f(x)$, and products $f(x)g(x)$ of continuous functions are also continuous (and quotients $f(x)/g(x)$ are continuous wherever $g(x) \ne 0$).

---

## Statement of the Intermediate Value Theorem

Suppose $f(x)$ is **continuous on an interval $I$**, and $a$ and $b$ are any two points of $I$ (with $a < b$). If $y_0$ is any real number strictly between $f(a)$ and $f(b)$, then there exists at least one number $c \in (a, b)$ such that:

![Graph of a continuous function on (a, b) attaining an intermediate value between f(a) and f(b) at c](assets/ivt-statement.webp)
*Figure: A continuous function on [a, b] takes on every intermediate value between f(a) and f(b) at least once.*

$$
f(c) = y_0
$$

In other words, a continuous function on $[a, b]$ takes on **every value** between $f(a)$ and $f(b)$ at least once.

### Why Continuity Is Essential

If $f(x)$ has a jump discontinuity inside $[a, b]$, the pen is lifted from the paper, and the curve can "skip" over $y_0$ without ever attaining it. Therefore, verifying continuity on the closed interval $[a, b]$ is always the **first mandatory step** before invoking IVT.

---

## Property (i): Opposite Signs and Existence of Roots

If $f(x)$ is continuous on $[a, b]$, and $f(a)$ and $f(b)$ possess **opposite signs** (meaning one is positive and the other is negative, so $f(a)f(b) < 0$), then $0$ lies strictly between $f(a)$ and $f(b)$.

![Continuous curve crossing a horizontal intermediate level between a and b](assets/ivt-statement.webp)
*Figure: A continuous function on [a, b] must cross every intermediate horizontal level between f(a) and f(b).*

Applying the Intermediate Value Theorem with $y_0 = 0$:

$$
f(a)f(b) < 0 \implies \text{there exists at least one } c \in (a, b) \text{ such that } f(c) = 0
$$

That is, the equation $f(x) = 0$ has **at least one root** in the open interval $(a, b)$.

### Note on the Number of Roots

When $f(x)$ is continuous on $[a, b]$ and crosses from one side of $y = 0$ (or $y = K$) to the other, the number of roots in $(a, b)$ is **always odd** (such as $1, 3, 5, \dots$), because each crossing switches the sign of $f(x) - K$, and an odd number of sign switches is needed to end up on the opposite side.

```mermaid
flowchart TD
    A["Target: Prove equation f(x) = g(x) has a root in [a, b]"] --> B["Define auxiliary function h(x) = f(x) - g(x)"]
    B --> C["Check: Is h(x) continuous on [a, b]?"]
    C -- "No" --> D["IVT cannot be applied directly"]
    C -- "Yes" --> E["Evaluate h(a) and h(b)"]
    E --> F{"Check sign of h(a) and h(b)"}
    F -- "h(a) = 0 or h(b) = 0" --> G["Endpoint itself is a root in [a, b]"]
    F -- "h(a) * h(b) < 0" --> H["By IVT, at least one root exists in (a, b)"]
    F -- "h(a) * h(b) > 0" --> I["Inconclusive by IVT alone"]
```

### Example 1: Proving a Fixed Point Exists on $[1]$

Let $f: [1] \xrightarrow{\text{onto}} [1]$ be a continuous function. Prove that $f(x) = x$ for at least one $x \in [1]$.

**Idea / Strategy:** Whenever a problem asks to prove $f(x) = x$ (or $f(x) = g(x)$), rewrite the equation as $g(x) = 0$ by defining $g(x) = f(x) - x$. Then check continuity and the signs of $g(0)$ and $g(1)$ at the endpoints.

**Step 1: Define the auxiliary function and check continuity.**

Let:

$$
g(x) = f(x) - x
$$

Since $f(x)$ is continuous on $[1]$ and $x$ is a polynomial (hence continuous everywhere), their difference $g(x) = f(x) - x$ is continuous on $[1]$.

**Step 2: Evaluate $g(x)$ at the endpoints $x = 0$ and $x = 1$.**

Because the codomain/range of $f$ is $[1]$, we know $0 \le f(x) \le 1$ for all $x \in [1]$.

At $x = 0$:

$$
g(0) = f(0) - 0 = f(0) \ge 0
$$

At $x = 1$:

$$
g(1) = f(1) - 1 \le 0
$$

**Step 3: Apply the Intermediate Value Theorem (and check boundary cases).**

Multiplying the two endpoint values gives:

$$
g(0)g(1) \le 0
$$

- **Boundary cases:** If $g(0) = 0$, then $f(0) = 0$, so $x = 0$ satisfies $f(x) = x$. If $g(1) = 0$, then $f(1) = 1$, so $x = 1$ satisfies $f(x) = x$.
- **Interior case:** If $g(0) > 0$ and $g(1) < 0$, then $g(0)$ and $g(1)$ have opposite signs. By the Intermediate Value Theorem, there exists at least one $c \in (0, 1)$ such that $g(c) = 0$.

In all cases, $g(x) = 0$ has at least one root in $[1]$, which means:

$$
f(x) = x \text{ for at least one } x \in [1]
$$

---

## Property (ii): Solving $f(x) = K$ for Any Intermediate Value $K$

If $f(x)$ is continuous on $[a, b]$ and $K$ is any real number strictly between $f(a)$ and $f(b)$, then there exists at least one root of the equation $f(x) = K$ in the open interval $(a, b)$.

**Why this follows from Property (i):** Define $h(x) = f(x) - K$. Since $f(x)$ is continuous on $[a, b]$ and $K$ is a constant, $h(x)$ is continuous on $[a, b]$. Because $K$ lies strictly between $f(a)$ and $f(b)$, $h(a) = f(a) - K$ and $h(b) = f(b) - K$ have opposite signs. By Property (i), $h(c) = 0$ for some $c \in (a, b)$, which gives $f(c) = K$.

Just as in Property (i), when $K$ lies strictly between $f(a)$ and $f(b)$, the number of roots of $f(x) = K$ in $(a, b)$ is always odd.

### Example 2: Showing a Polynomial Function Takes the Midpoint Value

Show that the function $f(x) = (x - a)^2(x - b)^2 + x$ takes the value $\frac{a + b}{2}$ for some $x_0 \in (a, b)$ (where $a \ne b$).

**Idea / Strategy:** Do not expand $(x - a)^2(x - b)^2 + x$! Notice that the factors $(x - a)^2$ and $(x - b)^2$ vanish at $x = a$ and $x = b$. Evaluate $f(a)$ and $f(b)$ directly, and check whether $\frac{a + b}{2}$ lies between them.

**Step 1: Verify continuity.**

Since $f(x) = (x - a)^2(x - b)^2 + x$ is a polynomial in $x$, it is continuous everywhere on $\mathbb{R}$, and in particular on the closed interval between $a$ and $b$.

**Step 2: Evaluate $f(x)$ at $x = a$ and $x = b$.**

At $x = a$:

$$
f(a) = (a - a)^2(a - b)^2 + a = 0 + a = a
$$

At $x = b$:

$$
f(b) = (b - a)^2(b - b)^2 + b = 0 + b = b
$$

**Step 3: Check that the target value lies between $f(a)$ and $f(b)$.**

Assuming without loss of generality that $a < b$, the arithmetic mean $\frac{a + b}{2}$ satisfies:

$$
a < \frac{a + b}{2} < b \implies \frac{a + b}{2} \in (f(a), f(b))
$$

(If $b < a$, then $b < \frac{a + b}{2} < a$, so $\frac{a + b}{2} \in (f(b), f(a))$.)

**Step 4: Conclude using IVT.**

By the Intermediate Value Theorem (Property (ii)), there exists at least one $x_0 \in (a, b)$ such that:

$$
f(x_0) = \frac{a + b}{2}
$$

---

## Quick Formula Summary

| Concept | Formula / Statement | Condition / Domain |
| :--- | :--- | :--- |
| Intermediate Value Theorem (IVT) | $\exists\, c \in (a, b)$ such that $f(c) = y_0$ | $f$ continuous on $[a, b]$, $y_0$ between $f(a)$ and $f(b)$ |
| Property (i): Root Existence | $\exists\, c \in (a, b)$ such that $f(c) = 0$ | $f$ continuous on $[a, b]$, $f(a)f(b) < 0$ |
| Property (ii): $K$-Value Root | $\exists\, c \in (a, b)$ such that $f(c) = K$ | $f$ continuous on $[a, b]$, $K$ between $f(a)$ and $f(b)$ |
| Number of Roots | Number of roots in $(a, b)$ is always odd | Same conditions as Property (i) and Property (ii) |
| Fixed-Point Trick ($f(x) = x$) | Apply IVT to $g(x) = f(x) - x$ | $f$ continuous on $[a, b]$, check $g(a)g(b) \le 0$ |

---

## Common Mistakes and JEE Traps

| Trap / Wrong Assumption | Why It Fails | Correct Approach |
| :--- | :--- | :--- |
| Applying IVT without checking continuity on $[a, b]$ | A jump discontinuity allows $f(x)$ to change sign without ever equaling $0$ (for example, $f(x) = \frac{1}{x}$ changes sign on $[-1, 1]$ but has no root). | Always verify that $f(x)$ is continuous on the **entire** closed interval $[a, b]$, including the endpoints. |
| Concluding "no root exists" when $f(a)f(b) > 0$ | A continuous curve can dip across the $x$-axis and come back up, giving an **even** number of roots in $(a, b)$. | $f(a)f(b) > 0$ only means IVT is inconclusive at those endpoints; test an intermediate point or analyze monotonicity. |
| Concluding "a unique root exists" from IVT alone | IVT only guarantees **at least one** root (an odd number of roots), never uniqueness. | To prove uniqueness, you also need strict monotonicity (for example, $f'(x) > 0$ or $f'(x) < 0$). |

---

## Quick Check (Try It Yourself)

### Question 1

Suppose $f(x)$ is continuous on $[2, 3]$ with $f(2) = -3$ and $f(5) = 7$. Which of the following statements is guaranteed by the Intermediate Value Theorem?

(A) $f(x) = 0$ has no roots in $(2, 5)$
(B) $f(x) = 4$ has at least one root in $(2, 5)$
(C) $f(x) = 0$ has exactly one root in $(2, 5)$
(D) $f(x) = 8$ has at least one root in $(2, 5)$

<details>
<summary>Show Answer & Explanation</summary>

**Correct Answer:** (B)

Since $f(x)$ is continuous on $[2, 3]$ and $4$ lies strictly between $f(2) = -3$ and $f(5) = 7$, Property (ii) of the Intermediate Value Theorem guarantees at least one $c \in (2, 5)$ such that $f(c) = 4$.

- (A) is false because $f(2)$ and $f(5)$ have opposite signs, guaranteeing at least one root of $f(x) = 0$.
- (C) is not guaranteed because IVT ensures an odd number of roots ($1, 3, 5, \dots$), not uniqueness.
- (D) is not guaranteed because $8$ does not lie between $-3$ and $7$.

</details>

### Question 2

Let $f(x) = (x - 1)^2(x - 5)^2 + x$. Without expanding the polynomial, prove that there exists $x_0 \in (1, 5)$ such that $f(x_0) = 3$.

<details>
<summary>Show Answer & Explanation</summary>

1. **Continuity:** $f(x)$ is a polynomial, so it is continuous on $[1, 3]$.
2. **Endpoint values:**
   

$$
f(1) = (1 - 1)^2(1 - 5)^2 + 1 = 1
$$

   

$$
f(5) = (5 - 1)^2(5 - 5)^2 + 5 = 5
$$

3. **Apply IVT:** Since $3 \in (1, 5) = (f(1), f(5))$, by the Intermediate Value Theorem there exists at least one $x_0 \in (1, 5)$ such that $f(x_0) = 3$.

</details>

### Question 3

If $f: [1] \to [1]$ is continuous and $f(0) = 1$, $f(1) = 0$, how can you use the Intermediate Value Theorem to show that $f(c) = c$ for some $c \in (0, 1)$?

<details>
<summary>Show Answer & Explanation</summary>

Define $g(x) = f(x) - x$. Since $f(x)$ and $x$ are continuous on $[1]$, $g(x)$ is continuous on $[1]$.

Evaluate at the endpoints:

$$
g(0) = f(0) - 0 = 1 > 0
$$

$$
g(1) = f(1) - 1 = 0 - 1 = -1 < 0
$$

Since $g(0)$ and $g(1)$ have strictly opposite signs, by the Intermediate Value Theorem there exists at least one $c \in (0, 1)$ such that $g(c) = 0$, i.e., $f(c) = c$.

</details>

