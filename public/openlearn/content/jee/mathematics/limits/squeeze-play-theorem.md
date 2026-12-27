## Introduction

In calculus, many limits can be evaluated directly using algebra, factorization, rationalization, or standard limit laws. However, two situations regularly break those standard tools:

1. **Rapidly oscillating functions** such as $\sin\left(\frac{1}{x}\right)$ near $x = 0$, which oscillate infinitely between $-1$ and $1$ and have no limit on their own.
2. **Step or greatest integer functions** such as $[x]$, whose values jump at every integer and cannot be simplified by ordinary algebra.

The **Squeeze Play Theorem** (also called the **Sandwich Theorem**) solves both problems without needing to evaluate the messy function directly. Instead of tracking the complicated function itself, you trap it between two simpler functions a lower bound and an upper bound whose limits are easy to compute.

**Prerequisites:**
- The definition of a limit $\lim_{x \to a} f(x) = L$ (which depends on values of $f(x)$ in an open neighbourhood around $a$, with $x \neq a$).
- Basic trigonometric bounds: $-1 \le \sin\theta \le 1$ for all real $\theta$.
- The greatest integer function $[x]$, which gives the greatest integer less than or equal to $x$.

---

## The Squeeze Play Theorem (Sandwich Theorem)

Think of a function $g(x)$ caught between two slices of bread: a lower function $f(x)$ and an upper function $h(x)$. Near the target point $x = a$, $g(x)$ is always greater than or equal to $f(x)$ and less than or equal to $h(x)$. If both the lower slice $f(x)$ and the upper slice $h(x)$ converge to the exact same height $l$ as $x \to a$, then $g(x)$ is squeezed into that exact same height $l$.

![Generic Squeeze Play Theorem showing f(x) <= g(x) <= h(x) converging to the same limit L at x = a](assets/squeeze-theorem-generic.webp)
*Figure: Illustration of the Squeeze Play Theorem: g(x) is trapped between lower bound f(x) and upper bound h(x), which both converge to L as x approaches a.*

**Formal Statement:**

If

$$
f(x) \le g(x) \le h(x)
$$

for all $x$ in a neighbourhood of $x = a$ (except possibly at $x = a$ itself), and

$$
\lim_{x \to a} f(x) = l = \lim_{x \to a} h(x)
$$

then

$$
\lim_{x \to a} g(x) = l
$$

**Why the Product Rule Fails Here:**
The Product Rule states that $\lim_{x \to a} [u(x) v(x)] = \lim_{x \to a} u(x) \cdot \lim_{x \to a} v(x)$ *only* when both individual limits exist finitely. When one factor oscillates without settling on a single value (such as $\sin\left(\frac{1}{x}\right)$ as $x \to 0$), the Product Rule cannot be applied. The Squeeze Play Theorem bypasses that obstacle by replacing the oscillating factor with its constant bounds $-1$ and $1$.

### Example 1: Bounding Oscillations with a Parabolic Envelope

Evaluate:

![Plot of y = x^2 sin(1/x) trapped between the bounding parabolas y = x^2 and y = -x^2 near x = 0](assets/x2-sin-1-over-x.webp)
*Figure: The oscillating curve y = x^2 sin(1/x) is squeezed between the bounding parabolas y = x^2 and y = -x^2 as x approaches 0.*

$$
\lim_{x \to 0} x^2 \sin\left(\frac{1}{x}\right)
$$

**Idea / Strategy:**
Since $\sin\left(\frac{1}{x}\right)$ oscillates infinitely as $x \to 0$, $\lim_{x \to 0} \sin\left(\frac{1}{x}\right)$ does not exist. Use the boundedness of sine ($-1 \le \sin\theta \le 1$) and multiply by $x^2$ to trap $x^2 \sin\left(\frac{1}{x}\right)$ between two parabolas.

**Step 1: Domain check and sine bounds**
For all $x \neq 0$, $\frac{1}{x}$ is a well-defined real number, so $\sin\left(\frac{1}{x}\right)$ always lies between $-1$ and $1$:

$$
-1 \le \sin\left(\frac{1}{x}\right) \le 1
$$

**Step 2: Multiply by $x^2$**
Because $x^2 > 0$ for all $x \neq 0$, multiplying every part of the inequality by $x^2$ preserves the direction of the inequalities:

$$
-x^2 \le x^2 \sin\left(\frac{1}{x}\right) \le x^2
$$

Here, the lower bounding curve is $f(x) = -x^2$ and the upper bounding curve is $h(x) = x^2$.

**Step 3: Evaluate the limits of both bounding curves**
As $x \to 0$:

$$
\lim_{x \to 0} (-x^2) = 0 \quad \text{and} \quad \lim_{x \to 0} x^2 = 0
$$

**Step 4: Apply the Squeeze Play Theorem**
Since both bounding curves approach $0$ as $x \to 0$:

$$
\lim_{x \to 0} x^2 \sin\left(\frac{1}{x}\right) = 0
$$

### Example 2: Bounding Oscillations with Linear Envelopes

Evaluate:

$$
\lim_{x \to 0} x \sin\left(\frac{1}{x}\right)
$$

**Idea / Strategy:**
Again, $\sin\left(\frac{1}{x}\right)$ has no limit as $x \to 0$. Trap $x \sin\left(\frac{1}{x}\right)$ between the bounding lines $y = -x$ and $y = x$, taking care with the sign of $x$ on either side of $0$.

**Step 1: Bound the sine term**
For all $x \neq 0$:

$$
-1 \le \sin\left(\frac{1}{x}\right) \le 1
$$

**Step 2: Multiply by $x$ (checking both $x > 0$ and $x < 0$)**
- For $x > 0$, multiplying by $x$ preserves the inequality:

$$
-x \le x \sin\left(\frac{1}{x}\right) \le x
$$

- For $x < 0$, multiplying by $x$ reverses the inequality:

$$
x \le x \sin\left(\frac{1}{x}\right) \le -x
$$

Combining both cases, the graph of $y = x \sin\left(\frac{1}{x}\right)$ is trapped between the lines $y = x$ and $y = -x$ for all $x \neq 0$:

$$
-|x| \le x \sin\left(\frac{1}{x}\right) \le |x|
$$

**Step 3: Evaluate the limits of the bounding lines**
As $x \to 0$:

$$
\lim_{x \to 0} (-x) = 0 \quad \text{and} \quad \lim_{x \to 0} x = 0
$$

(Equivalently, $\lim_{x \to 0} (-|x|) = 0 = \lim_{x \to 0} |x|$.)

**Step 4: Apply the Squeeze Play Theorem**
Since both bounding lines converge to $0$ as $x \to 0$:

$$
\lim_{x \to 0} x \sin\left(\frac{1}{x}\right) = 0
$$

---

## Squeeze Play with the Greatest Integer Function

When a limit as $n \to \infty$ involves a sum of greatest integer terms such as $[x] + [2x] + \dots + [nx]$, direct algebraic simplification is impossible because $[rx]$ depends on the fractional part of $rx$.

The key tool is the fundamental inequality for the greatest integer function $[\cdot]$:

$$
u - 1 < [u] \le u
$$

for every real number $u$. This inequality replaces the discontinuous step function $[u]$ with two smooth linear expressions ($u - 1$ and $u$). When summed over $n$ terms and divided by $n^2$, the $-1$ error terms contribute $-\frac{n}{n^2} = -\frac{1}{n}$, which vanishes as $n \to \infty$, squeezing the sum to a clean limit.

### Example 3: Evaluating a Greatest Integer Sum Limit

Evaluate:

$$
\lim_{n \to \infty} \frac{[x] + [2x] + [3x] + \dots + [nx]}{n^2}
$$

where $[\cdot]$ denotes the greatest integer function.

**Idea / Strategy:**
Use $u - 1 < [u] \le u$ for each term $[rx]$ ($r = 1, 2, \dots, n$), sum all $n$ inequalities, divide by $n^2$, and apply the Squeeze Play Theorem as $n \to \infty$.

**Step 1: Write the greatest integer inequality for each term**
Since $u - 1 < [u] \le u$ for any real $u$:

- $x - 1 < [x] \le x$
- $2x - 1 < [2x] \le 2x$
- $3x - 1 < [3x] \le 3x$
- $\vdots$
- $nx - 1 < [nx] \le nx$

**Step 2: Sum the inequalities from $r = 1$ to $n$**
Adding all $n$ inequalities gives:

$$
(x + 2x + 3x + \dots + nx) - n < \sum_{r=1}^{n} [rx] \le x + 2x + 3x + \dots + nx
$$

Factor out $x$ and use the identity $1 + 2 + \dots + n = \frac{n(n+1)}{2}$:

$$
\frac{xn(n+1)}{2} - n < \sum_{r=1}^{n} [rx] \le \frac{xn(n+1)}{2}
$$

**Step 3: Divide throughout by $n^2$**
Since $n$ is a positive integer, $n^2 > 0$, so the inequality directions remain unchanged:

$$
\frac{x}{2}\left(1 + \frac{1}{n}\right) - \frac{1}{n} < \frac{1}{n^2} \sum_{r=1}^{n} [rx] \le \frac{x}{2}\left(1 + \frac{1}{n}\right)
$$

**Step 4: Take the limit of both bounds as $n \to \infty$**
- Lower bound:

$$
\lim_{n \to \infty} \left[\frac{x}{2}\left(1 + \frac{1}{n}\right) - \frac{1}{n}\right] = \frac{x}{2}(1 + 0) - 0 = \frac{x}{2}
$$

- Upper bound:

$$
\lim_{n \to \infty} \frac{x}{2}\left(1 + \frac{1}{n}\right) = \frac{x}{2}(1 + 0) = \frac{x}{2}
$$

**Step 5: Apply the Squeeze Play Theorem**
Because both the lower and upper bounds approach $\frac{x}{2}$ as $n \to \infty$:

$$
\lim_{n \to \infty} \frac{[x] + [2x] + [3x] + \dots + [nx]}{n^2} = \frac{x}{2}
$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Squeeze Play Theorem | If $f(x) \le g(x) \le h(x)$ and $\lim_{x \to a} f(x) = l = \lim_{x \to a} h(x)$, then $\lim_{x \to a} g(x) = l$ | Inequality holds in a neighbourhood of $x = a$ (possibly excluding $x = a$) |
| Sine Oscillation Bound | $-1 \le \sin\left(\frac{1}{x}\right) \le 1$ | $x \neq 0$ |
| Parabolic Squeeze | $-x^2 \le x^2 \sin\left(\frac{1}{x}\right) \le x^2 \implies \lim_{x \to 0} x^2 \sin\left(\frac{1}{x}\right) = 0$ | $x \neq 0$ |
| Linear Squeeze | $-|x| \le x \sin\left(\frac{1}{x}\right) \le |x| \implies \lim_{x \to 0} x \sin\left(\frac{1}{x}\right) = 0$ | $x \neq 0$ |
| Greatest Integer Bound | $u - 1 < [u] \le u$ | All $u \in \mathbb{R}$ |
| Greatest Integer Sum Limit | $\lim_{n \to \infty} \frac{[x] + [2x] + \dots + [nx]}{n^2} = \frac{x}{2}$ | $x \in \mathbb{R}$, $n \in \mathbb{N}$ |

---

## Common Mistakes and JEE Traps

| Mistake | Wrong Approach | Right Approach |
| :--- | :--- | :--- |
| Splitting an oscillating product with the Product Rule | Writing $\lim_{x \to 0} x^2 \sin\left(\frac{1}{x}\right) = \left(\lim_{x \to 0} x^2\right)\left(\lim_{x \to 0} \sin\left(\frac{1}{x}\right)\right) = 0 \cdot (\text{something}) = 0$. | $\lim_{x \to 0} \sin\left(\frac{1}{x}\right)$ does not exist, so the Product Rule is invalid. Use $-x^2 \le x^2 \sin\left(\frac{1}{x}\right) \le x^2$ and the Squeeze Play Theorem. |
| Ignoring the sign of $x$ when multiplying inequalities | Writing $-x \le x \sin\left(\frac{1}{x}\right) \le x$ for *all* $x \neq 0$. | For $x < 0$, multiplying by $x$ reverses the inequality to $x \le x \sin\left(\frac{1}{x}\right) \le -x$. Write $-|x| \le x \sin\left(\frac{1}{x}\right) \le |x|$ to cover both sides of $0$. |
| Dropping the $-1$ in $u - 1 < [u] \le u$ too early | Replacing $[rx]$ directly by $rx$ without checking the lower bound. | Keep $rx - 1 < [rx] \le rx$ through the summation and division by $n^2$, then show $\frac{1}{n} \to 0$ as $n \to \infty$. |
| Applying Squeeze Play when bounds have different limits | Seeing $f(x) \le g(x) \le h(x)$ with $\lim f(x) = 1$ and $\lim h(x) = 3$, and guessing $\lim g(x) = 2$. | The Squeeze Play Theorem gives a limit *only* when $\lim_{x \to a} f(x) = \lim_{x \to a} h(x) = l$. If the two bounds converge to different numbers, the theorem is inconclusive. |

---

## Quick Check (Try It Yourself)

1. Suppose $2 - x^2 \le g(x) \le 2 + x^2$ for all $x$ in a neighbourhood of $x = 0$. Find $\lim_{x \to 0} g(x)$.

<details>
<summary>Show Answer & Explanation</summary>

Here $f(x) = 2 - x^2$ and $h(x) = 2 + x^2$. Taking limits as $x \to 0$:

$$
\lim_{x \to 0} (2 - x^2) = 2 \quad \text{and} \quad \lim_{x \to 0} (2 + x^2) = 2
$$

Since both bounds converge to $2$, by the Squeeze Play Theorem:

$$
\lim_{x \to 0} g(x) = 2
$$

</details>

2. Evaluate $\lim_{n \to \infty} \frac{[1] + [2] + [3] + \dots + [5n]}{n^2}$ using the greatest integer bound.

<details>
<summary>Show Answer & Explanation</summary>

Using the result $\lim_{n \to \infty} \frac{[x] + [2x] + \dots + [nx]}{n^2} = \frac{x}{2}$ with $x = 5$:

$$
\lim_{n \to \infty} \frac{[1] + [2] + \dots + [5n]}{n^2} = \frac{5}{2}
$$

(Alternatively, since $5r$ is already an integer, $[5r] = 5r$, and $\lim_{n \to \infty} \frac{5n(n+1)}{2n^2} = \frac{5}{2}$.)

</details>

3. Does the Squeeze Play Theorem apply to $\lim_{x \to 0} \sin\left(\frac{1}{x}\right)$ using $-1 \le \sin\left(\frac{1}{x}\right) \le 1$? Why or why not?

<details>
<summary>Show Answer & Explanation</summary>

No. Although $-1 \le \sin\left(\frac{1}{x}\right) \le 1$ holds for all $x \neq 0$, the lower bound approaches $-1$ and the upper bound approaches $1$ as $x \to 0$. Because $-1 \neq 1$, the Squeeze Play Theorem does not apply. In fact, $\lim_{x \to 0} \sin\left(\frac{1}{x}\right)$ does not exist because the function oscillates infinitely between $-1$ and $1$.

</details>

