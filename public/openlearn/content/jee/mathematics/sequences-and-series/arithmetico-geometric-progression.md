## Introduction

In JEE Mathematics, many series are neither pure Arithmetic Progressions (A.P.) nor pure Geometric Progressions (G.P.) instead, they blend the two. An **Arithmetico-Geometric Progression (AGP)** is formed by multiplying corresponding terms of an A.P. and a G.P.

Why does this matter? AGPs appear frequently in JEE Main and Advanced both directly and in disguised forms, such as power series $\sum k x^k$, probability expectations, and higher-order difference series. More importantly, the core technique used to sum an AGP **shift-and-subtract** is one of the most versatile algebraic tools in the entire Sequences and Series chapter.

Think of an A.P. as a steady linear ramp ($1, 3, 5, 7, \dots$) and a G.P. as an exponential scaling factor ($1, x, x^2, x^3, \dots$). Multiplying them term-by-term creates a series where the coefficients grow linearly while the powers grow exponentially.

Before diving in, make sure you are comfortable with:
- The $n$-th term of an A.P.: $T_n = a + (n - 1)d$
- The sum of $n$ terms of a G.P.: $S_n = \frac{a(1 - r^n)}{1 - r}$ for $r \neq 1$
- The sum to infinity of a G.P.: $S_\infty = \frac{a}{1 - r}$ for $|r| < 1$

## What Is an Arithmetico-Geometric Progression (AGP)?

A series in which each term is formed by multiplying the corresponding terms of an A.P. and a G.P. is called an **Arithmetico-Geometric Series** (or **AGP**).

If the A.P. is:

$$
a,\ a + d,\ a + 2d,\ \dots,\ a + (n - 1)d
$$

and the G.P. is:

$$
1,\ r,\ r^2,\ \dots,\ r^{n-1}
$$

then the resulting AGP of $n$ terms is:

$$
S_n = a + (a + d)r + (a + 2d)r^2 + \dots + [a + (n - 1)d]r^{n-1}
$$

For example, consider the series:

$$
1 + 3x + 5x^2 + 7x^3 + \dots
$$

Here, the coefficients $1, 3, 5, 7, \dots$ form an A.P. with first term $a = 1$ and common difference $d = 2$, while $1, x, x^2, x^3, \dots$ form a G.P. with first term $1$ and common ratio $r = x$.

```mermaid
flowchart TD
    A["Given Series"] --> B{"Are coefficients in A.P.<br/>and powers in G.P.?"}
    B -- "Yes (Standard AGP)" --> C{"Finite n terms or Infinite?"}
    C -- "Finite (r != 1)" --> D["Use S_n formula or<br/>Shift-and-Subtract once"]
    C -- "Finite (r = 1)" --> E["Reduces to A.P. sum"]
    C -- "Infinite (0 < |r| < 1)" --> F["Use S_inf formula"]
    B -- "No (e.g. quadratic coefficients)" --> G["Apply Shift-and-Subtract<br/>repeatedly until G.P. appears"]
```

## Sum of $n$ Terms of an AGP ($S_n$)

How do we collapse an AGP into a closed-form formula? We cannot apply the A.P. sum formula or the G.P. sum formula directly. Instead, we use the **shift-and-subtract method**: multiplying the series by the common ratio $r$ shifts every term one position to the right, so subtracting the two equations replaces each linearly growing A.P. coefficient with the constant common difference $d$.

![Visual proof of the finite geometric progression sum formula](assets/gp-sum-visual-proof-svg.webp)
*Figure: Visualizing the finite G.P. sum formula, which sums the middle terms after applying shift-and-subtract to an AGP.*

### Formula and Step-by-Step Derivation

Let the sum of the first $n$ terms be:

$$
S_n = a + (a + d)r + (a + 2d)r^2 + \dots + [a + (n - 1)d]r^{n-1}
$$

Multiply both sides by $r$:

$$
r S_n = ar + (a + d)r^2 + \dots + [a + (n - 2)d]r^{n-1} + [a + (n - 1)d]r^n
$$

Subtract the second equation from the first, aligning terms with the same power of $r$:

$$
(1 - r)S_n = a + dr + dr^2 + \dots + dr^{n-1} - [a + (n - 1)d]r^n
$$

Notice that the middle $n - 1$ terms $dr + dr^2 + \dots + dr^{n-1}$ form a pure G.P. with first term $dr$, common ratio $r$, and $n - 1$ terms. Summing this G.P. for $r \neq 1$:

$$
(1 - r)S_n = a + \frac{dr(1 - r^{n-1})}{1 - r} - [a + (n - 1)d]r^n
$$

Dividing both sides by $1 - r$ (since $r \neq 1$):

$$
S_n = \frac{a}{1 - r} + \frac{dr(1 - r^{n-1})}{(1 - r)^2} - \frac{[a + (n - 1)d]r^n}{1 - r}, \quad r \neq 1
$$

**Edge Case ($r = 1$):** When $r = 1$, every power $r^k$ equals $1$, so the series becomes a pure A.P. $a + (a + d) + \dots + [a + (n - 1)d]$, whose sum is $\frac{n}{2}[2a + (n - 1)d]$.

### Example 1: Sum of $n$ Terms of $1 + 3x + 5x^2 + 7x^3 + \dots$

Find the sum to $n$ terms of the series $1 + 3x + 5x^2 + 7x^3 + \dots + (2n - 1)x^{n-1}$.

**Idea / Strategy:** Identify $a$, $d$, and $r$ for the AGP, handle the $x = 1$ edge case separately, and apply the $S_n$ formula (or shift-and-subtract) for $x \neq 1$.

**Step 1: Check the domain and edge case $x = 1$.**
If $x = 1$, the series reduces to the sum of the first $n$ odd natural numbers:

$$
S_n = 1 + 3 + 5 + \dots + (2n - 1) = \frac{n}{2}[2(1) + (n - 1)(2)] = n^2
$$

**Step 2: Identify the AGP parameters for $x \neq 1$.**
Here $a = 1$, $d = 2$, and $r = x$.

**Step 3: Apply the $S_n$ formula.**

$$
S_n = \frac{1}{1 - x} + \frac{2x(1 - x^{n-1})}{(1 - x)^2} - \frac{(2n - 1)x^n}{1 - x}
$$

Combining over the common denominator $(1 - x)^2$:

$$
S_n = \frac{(1 - x) + 2x - 2x^n - (2n - 1)x^n(1 - x)}{(1 - x)^2}
$$

$$
S_n = \frac{1 + x - (2n + 1)x^n + (2n - 1)x^{n+1}}{(1 - x)^2}, \quad x \neq 1
$$

### Example 2: Finite $n$-Term Series with Ratio $\frac{2n+1}{2n-1}$

Find the sum of the series up to $n$ terms:

$$
\left(\frac{2n+1}{2n-1}\right) + 3\left(\frac{2n+1}{2n-1}\right)^2 + 5\left(\frac{2n+1}{2n-1}\right)^3 + \dots
$$

**Idea / Strategy:** Substitute $x = \frac{2n+1}{2n-1}$ to avoid carrying bulky fractions during algebra, apply the shift-and-subtract method, and substitute $x$ back at the end to watch the $x^n$ and $x^{n+1}$ terms cancel cleanly.

**Step 1: Substitute $x = \frac{2n+1}{2n-1}$.**
Since $2n + 1 \neq 2n - 1$ for any integer $n$, we are guaranteed that $x \neq 1$. Let:

$$
S = x + 3x^2 + 5x^3 + \dots + (2n - 3)x^{n-1} + (2n - 1)x^n
$$

**Step 2: Multiply by $x$ and subtract.**

$$
xS = x^2 + 3x^3 + \dots + (2n - 5)x^{n-1} + (2n - 3)x^n + (2n - 1)x^{n+1}
$$

Subtracting the second equation from the first:

$$
(1 - x)S = x + 2x^2 + 2x^3 + \dots + 2x^{n-1} + 2x^n - (2n - 1)x^{n+1}
$$

**Step 3: Sum the middle G.P. of $n - 1$ terms.**

$$
(1 - x)S = x + \frac{2x^2(1 - x^{n-1})}{1 - x} - (2n - 1)x^{n+1}
$$

Factor out $\frac{x}{1 - x}$ by writing everything over $(1 - x)$:

$$
(1 - x)S = \frac{x}{1 - x}\left[1 - x + 2x - 2x^n - (2n - 1)x^n + (2n - 1)x^{n+1}\right]
$$

$$
S = \frac{x}{(1 - x)^2}\left[(2n - 1)x^{n+1} - (2n + 1)x^n + 1 + x\right]
$$

**Step 4: Substitute $x = \frac{2n+1}{2n-1}$ back and simplify.**
First, notice how the $x^n$ and $x^{n+1}$ terms inside the bracket interact:

$$
(2n - 1)x^{n+1} - (2n + 1)x^n = x^n\left[(2n - 1)\left(\frac{2n+1}{2n-1}\right) - (2n + 1)\right] = x^n(0) = 0
$$

Next, compute $1 - x$ and $1 + x$:

$$
1 - x = 1 - \frac{2n+1}{2n-1} = \frac{-2}{2n-1} \implies \frac{1}{(1 - x)^2} = \left(\frac{2n-1}{2}\right)^2
$$

$$
1 + x = 1 + \frac{2n+1}{2n-1} = \frac{4n}{2n-1}
$$

Substituting these into the expression for $S$:

$$
S = \left(\frac{2n+1}{2n-1}\right)\left(\frac{2n-1}{2}\right)^2 \left(\frac{4n}{2n-1}\right) = \frac{4n^2 - 1}{4} \cdot \frac{4n}{2n - 1} = n(2n + 1)
$$

## Sum to Infinity of an AGP ($S_\infty$)

When the common ratio satisfies $0 < |r| < 1$, the exponential factor $r^n$ shrinks to $0$ much faster than the linear factor $a + (n - 1)d$ grows. As a result, the tail of the finite sum disappears as $n \to \infty$, leaving a remarkably compact formula.

![Visual derivation of the sum of an infinite geometric series](assets/infinite-geometric-series-sum.webp)
*Figure: Visualizing how an infinite geometric series converges when the common ratio has magnitude less than 1, the key condition behind the infinite AGP sum.*

### Formula and Derivation

Recall the $n$-term sum for $r \neq 1$:

$$
S_n = \frac{a}{1 - r} + \frac{dr(1 - r^{n-1})}{(1 - r)^2} - \frac{[a + (n - 1)d]r^n}{1 - r}
$$

When $0 < |r| < 1$ and $n \to \infty$:

$$
\lim_{n \to \infty} r^n = 0 \quad \text{and} \quad \lim_{n \to \infty} n r^n = 0
$$

Taking the limit as $n \to \infty$, both $r^{n-1}$ and $[a + (n - 1)d]r^n$ vanish, giving:

$$
S_\infty = \frac{a}{1 - r} + \frac{dr}{(1 - r)^2}, \quad 0 < |r| < 1
$$

If $r = 0$, the series is simply $a + 0 + 0 + \dots = a$, which also matches the formula. If $|r| \ge 1$ (with $a, d$ not both zero), the terms do not approach $0$ and the infinite sum does not converge.

### Example 3: Infinite Sum of $1 + 3x + 5x^2 + 7x^3 + \dots$

Find the sum to infinity of $1 + 3x + 5x^2 + 7x^3 + \dots$ for $|x| < 1$.

**Idea / Strategy:** Since $|x| < 1$, the infinite AGP converges. Read off $a$, $d$, and $r$ and substitute into $S_\infty$.

**Step 1: Identify the parameters and check convergence.**
Here $a = 1$, $d = 2$, and $r = x$. Since $|x| < 1$, the condition for $S_\infty$ is satisfied.

**Step 2: Apply the $S_\infty$ formula.**

$$
S_\infty = \frac{1}{1 - x} + \frac{2x}{(1 - x)^2} = \frac{(1 - x) + 2x}{(1 - x)^2} = \frac{1 + x}{(1 - x)^2}
$$

## Higher-Order AGP: Repeated Shift-and-Subtract

What if a series has powers of $r$ (a G.P.), but the coefficients are **not** in A.P. for example, squares like $4, 9, 16, 25, \dots$?

Here is the key insight: the first differences of a quadratic sequence ($9 - 4 = 5$, $16 - 9 = 7$, $25 - 16 = 9$, $\dots$) **are** in A.P.! So:
1. Applying shift-and-subtract **once** turns the quadratic coefficients into an A.P. (from the second term onward).
2. Applying shift-and-subtract **a second time** turns that A.P. into a constant, leaving a pure G.P. that you can sum immediately.

### Example 4: Infinite Alternating Series $4 - 9x + 16x^2 - 25x^3 + 36x^4 - 49x^5 + \dots$

Find the sum of the infinite series $4 - 9x + 16x^2 - 25x^3 + 36x^4 - 49x^5 + \dots \infty$ for $|x| < 1$.

**Idea / Strategy:** Because the coefficients $4, 9, 16, 25, \dots$ are squares (second differences are constant) and the signs alternate, the G.P. common ratio is $-x$. Multiply by $-x$ and subtract twice to reduce the series to an infinite G.P.

**Step 1: First shift-and-subtract (multiply by $-x$).**
Let:

$$
S = 4 - 9x + 16x^2 - 25x^3 + 36x^4 - 49x^5 + \dots \infty
$$

Multiply both sides by $-x$:

$$
-Sx = -4x + 9x^2 - 16x^3 + 25x^4 - 36x^5 + \dots \infty
$$

Subtract the second equation from the first ($S - (-Sx) = S(1 + x)$):

$$
S(1 + x) = 4 - 5x + 7x^2 - 9x^3 + 11x^4 - 13x^5 + \dots \infty
$$

Notice that from the second term onward, the magnitudes $5, 7, 9, 11, 13, \dots$ form an A.P. with common difference $2$.

**Step 2: Second shift-and-subtract (multiply by $-x$ again).**
Multiply both sides of the new series by $-x$:

$$
-S(1 + x)x = -4x + 5x^2 - 7x^3 + 9x^4 - 11x^5 + \dots \infty
$$

Subtract again ($S(1 + x) - (-S(1 + x)x) = S(1 + x)^2$):

$$
S(1 + x)^2 = 4 - x + 2x^2 - 2x^3 + 2x^4 - 2x^5 + \dots \infty
$$

**Step 3: Sum the remaining infinite G.P. (using $|x| < 1$).**
Factor $2x^2$ out of the infinite tail:

$$
S(1 + x)^2 = 4 - x + 2x^2(1 - x + x^2 - \dots \infty)
$$

Since $|x| < 1$, the common ratio $-x$ satisfies $|-x| < 1$, so $1 - x + x^2 - \dots \infty = \frac{1}{1 + x}$:

$$
S(1 + x)^2 = 4 - x + \frac{2x^2}{1 + x} = \frac{(4 - x)(1 + x) + 2x^2}{1 + x} = \frac{4 + 3x - x^2 + 2x^2}{1 + x} = \frac{4 + 3x + x^2}{1 + x}
$$

**Step 4: Solve for $S$.**
Dividing both sides by $(1 + x)^2$ (valid since $|x| < 1 \implies 1 + x \neq 0$):

$$
S = \frac{4 + 3x + x^2}{(1 + x)^3}
$$

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
|---|---|---|
| General $n$-term AGP | $S_n = a + (a + d)r + \dots + [a + (n - 1)d]r^{n-1}$ | $a, d, r \in \mathbb{R}$ |
| Sum of $n$ terms ($S_n$) | $S_n = \dfrac{a}{1 - r} + \dfrac{dr(1 - r^{n-1})}{(1 - r)^2} - \dfrac{[a + (n - 1)d]r^n}{1 - r}$ | $r \neq 1$ |
| Special case ($r = 1$) | $S_n = \dfrac{n}{2}[2a + (n - 1)d]$ | $r = 1$ (reduces to A.P.) |
| Sum to infinity ($S_\infty$) | $S_\infty = \dfrac{a}{1 - r} + \dfrac{dr}{(1 - r)^2}$ | $0 < |r| < 1$ (also holds at $r = 0$, giving $a$) |

## Common Mistakes and JEE Traps

| Trap | Wrong Approach | Right Approach |
|---|---|---|
| Dividing by $1 - r$ blindly | Using the $S_n$ formula when $r = 1$ (division by zero) | Always check $r = 1$ separately; at $r = 1$, the AGP is a standard A.P. |
| Applying $S_\infty$ when $|r| \ge 1$ | Plugging $r = 2$ or $r = -1$ into $\frac{a}{1 - r} + \frac{dr}{(1 - r)^2}$ | Check $0 < |r| < 1$ first; if $|r| \ge 1$, the infinite series diverges |
| Miscounting terms in the middle G.P. | Writing $n$ terms instead of $n - 1$ terms for $dr + dr^2 + \dots + dr^{n-1}$ | Count exponents from $1$ to $n - 1$: there are exactly $n - 1$ terms in the middle G.P. |
| Sign error with alternating series | Multiplying by $+x$ instead of $-x$ in $4 - 9x + 16x^2 - \dots$, which fails to cancel signs | Match the actual G.P. ratio $r = -x$, so subtracting $(-x)S$ gives $(1 + x)S$ |

## Quick Check (Try It Yourself)

1. Find the sum to infinity of the series $1 + \frac{2}{3} + \frac{3}{9} + \frac{4}{27} + \dots$.

<details>
<summary>Show Answer & Explanation</summary>

Here the A.P. is $1, 2, 3, 4, \dots$ ($a = 1, d = 1$) and the G.P. has common ratio $r = \frac{1}{3}$. Since $0 < \left|\frac{1}{3}\right| < 1$, the infinite sum converges:

$$S_\infty = \frac{1}{1 - \frac{1}{3}} + \frac{1 \cdot \frac{1}{3}}{\left(1 - \frac{1}{3}\right)^2} = \frac{3}{2} + \frac{\frac{1}{3}}{\frac{4}{9}} = \frac{3}{2} + \frac{3}{4} = \frac{9}{4}$$

</details>

2. Find the sum of the first $n$ terms of the series $1 + 2(2) + 3(2^2) + 4(2^3) + \dots + n(2^{n-1})$.

<details>
<summary>Show Answer & Explanation</summary>

Here $a = 1$, $d = 1$, and $r = 2 \neq 1$. Using the $S_n$ formula:

$$S_n = \frac{1}{1 - 2} + \frac{1 \cdot 2(1 - 2^{n-1})}{(1 - 2)^2} - \frac{[1 + (n - 1)(1)]2^n}{1 - 2}$$

$$S_n = -1 + 2(1 - 2^{n-1}) + n \cdot 2^n = -1 + 2 - 2^n + n \cdot 2^n = (n - 1)2^n + 1$$

</details>

3. Find the sum of the infinite series $1 + 4x + 9x^2 + 16x^3 + 25x^4 + \dots$ for $|x| < 1$.

<details>
<summary>Show Answer & Explanation</summary>

Let $S = 1 + 4x + 9x^2 + 16x^3 + 25x^4 + \dots$. Multiply by $x$ and subtract:

$$
S(1 - x) = 1 + 3x + 5x^2 + 7x^3 + 9x^4 + \dots
$$

The right-hand side is the standard infinite AGP with $a = 1$, $d = 2$, $r = x$ ($|x| < 1$), whose sum is $\frac{1 + x}{(1 - x)^2}$ (from Example 3). Dividing by $1 - x$:

$$
S = \frac{1 + x}{(1 - x)^3}
$$

</details>

