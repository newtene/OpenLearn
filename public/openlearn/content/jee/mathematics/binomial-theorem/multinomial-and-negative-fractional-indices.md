# Multinomial Theorem and Any Index

## Introduction

So far, the Binomial Theorem has given us a neat, finite formula for expanding $(x + y)^n$ when there are **two terms** inside the bracket and the power $n$ is a **whole number** ($n \in \mathbb{N}$). But in JEE problems and real algebraic modeling, two natural questions arise immediately:

1. What if there are **three or more terms** inside the bracket, such as $(3x^2 - x + 2)^6$ or $(x + y + z)^{10}$?
2. What if the power $n$ is **negative or fractional**, such as $(1 + x)^{-5}$ or $(1 + x)^{1/2}$?

Think of the **Multinomial Theorem** as upgrading a two-pocket sorting machine to a $k$-pocket sorting machine: instead of choosing between $x$ and $y$ across $n$ brackets, you choose one term from $k$ available options in each of the $n$ brackets. On the other hand, extending the Binomial Theorem to **any real index** ($n \in \mathbb{R}$) removes the "stopping wall" at $r = n$: because $n$ is no longer a positive integer, the falling product $n(n-1)(n-2)\dots$ never hits zero, turning a finite polynomial into an **infinite series**.

**Prerequisites:** Before starting, you should be comfortable with the standard Binomial Theorem for $n \in \mathbb{N}$, factorial notation ($n!$), combinations (${}^nC_r$), and basic exponent rules.

---

## The Multinomial Theorem

### Expansion and General Term

In the standard binomial expansion for $n \in \mathbb{N}$, we write:

$$
(x + a)^n = \sum_{r=0}^{n} {}^nC_r x^{n-r} a^r = \sum_{r=0}^{n} \frac{n!}{(n-r)! r!} x^{n-r} a^r
$$

If we let $s = n - r$, then $r + s = n$ with $r, s \ge 0$ being integers, and the formula becomes symmetric:

$$
(x + a)^n = \sum_{r + s = n} \frac{n!}{r! s!} x^s a^r
$$

This symmetric form generalizes directly to **$k$ terms**. When we multiply out $(x_1 + x_2 + \dots + x_k)^n$, each term in the expansion is formed by picking $x_1$ from $r_1$ brackets, $x_2$ from $r_2$ brackets, and so on up to $x_k$ from $r_k$ brackets, where $r_1 + r_2 + \dots + r_k = n$. The number of ways to make these choices is the multinomial coefficient $\frac{n!}{r_1! r_2! \dots r_k!}$.

**Multinomial Expansion Formula ($n \in \mathbb{N}$):**

$$
(x_1 + x_2 + \dots + x_k)^n = \sum_{r_1 + r_2 + \dots + r_k = n} \frac{n!}{r_1! r_2! \dots r_k!} x_1^{r_1} x_2^{r_2} \dots x_k^{r_k}
$$

where $r_1, r_2, \dots, r_k$ are non-negative integers ($r_i \ge 0$).

**General Term:**

$$
T = \frac{n!}{r_1! r_2! \dots r_k!} x_1^{r_1} x_2^{r_2} \dots x_k^{r_k}, \quad \text{with } r_1 + r_2 + \dots + r_k = n
$$

**Particular Cases:**

1. **Trinomial ($k = 3$):**

$$
(x + y + z)^n = \sum_{r + s + t = n} \frac{n!}{r! s! t!} x^r y^s z^t
$$

2. **Four-Term Multinomial ($k = 4$):**

$$
(x + y + z + u)^n = \sum_{p + q + r + s = n} \frac{n!}{p! q! r! s!} x^p y^q z^r u^s
$$

### Example 1: Finding a Specific Term in a Trinomial Expansion (Easy)

Find the coefficient of $x^2 y^3 z^5$ in the expansion of $(x + y + z)^{10}$.

**Idea / Strategy:** Match the required powers directly to $(r, s, t)$ in the trinomial general term $\frac{n!}{r! s! t!} x^r y^s z^t$, and verify that $r + s + t = n$.

**Step 1:** Here $n = 10$, and the general term is:

$$
T = \frac{10!}{r! s! t!} x^r y^s z^t
$$

**Step 2:** Comparing exponents with $x^2 y^3 z^5$, we get $r = 2$, $s = 3$, and $t = 5$. Check the sum condition:

$$
r + s + t = 2 + 3 + 5 = 10 = n
$$

**Step 3:** Substitute $r = 2, s = 3, t = 5$ into the coefficient formula:

$$
\text{Coefficient} = \frac{10!}{2! 3! 5!} = \frac{3628800}{2 \times 6 \times 120} = 2520
$$

### Example 2: Coefficient of $x^4$ in $(3x^2 - x + 2)^6$ (JEE Level)

Find the coefficient of $x^4$ in the expansion of $(3x^2 - x + 2)^6$ using:
1. Binomial grouping
2. Multinomial theorem cases

**Idea / Strategy:** Because all three terms inside the bracket involve powers of the same variable $x$ (or a constant), multiple $(p, q, r)$ combinations can produce $x^4$. You can either group two terms together and apply the binomial theorem twice, or list all non-negative integer solutions $(p, q, r)$ to the power equation.

#### Method 1: Binomial Grouping

**Step 1:** Rewrite $(3x^2 - x + 2)^6$ as $[2 + x(3x - 1)]^6$.

**Step 2:** Write the general term $T_{r+1}$ of this binomial expansion:

$$
T_{r+1} = {}^6C_r 2^{6-r} x^r (3x - 1)^r
$$

**Step 3:** List the terms for $r = 0, 1, 2, 3, 4, \dots$ and check which values of $r$ can contribute $x^4$:

- For $r = 0$ and $r = 1$: the maximum power of $x$ in $x^r(3x-1)^r$ is $2r$, which is at most $2 < 4$ (no $x^4$ term).
- For $r = 2$: we have ${}^6C_2 2^4 x^2 (3x - 1)^2$. To get $x^4$, we need $x^2$ from $(3x - 1)^2$, which has coefficient $3^2 = 9$:

$$
\text{Contribution from } r = 2: \quad {}^6C_2 \times 2^4 \times 9 = 15 \times 16 \times 9 = 2160
$$

- For $r = 3$: we have ${}^6C_3 2^3 x^3 (3x - 1)^3$. To get $x^4$, we need $x^1$ from $(3x - 1)^3$, which is ${}^3C_1 (3x)^1 (-1)^2 = 9x$:

$$
\text{Contribution from } r = 3: \quad {}^6C_3 \times 2^3 \times 9 = 20 \times 8 \times 9 = 1440
$$

- For $r = 4$: we have ${}^6C_4 2^2 x^4 (3x - 1)^4$. To get $x^4$, we need the constant term $x^0$ from $(3x - 1)^4$, which is $(-1)^4 = 1$:

$$
\text{Contribution from } r = 4: \quad {}^6C_4 \times 2^2 \times 1 = 15 \times 4 \times 1 = 60
$$

- For $r \ge 5$: the minimum power of $x$ is $x^r$, which is at least $x^5$ (no $x^4$ term).

**Step 4:** Add all contributions:

$$
\text{Coefficient of } x^4 = 2160 + 1440 + 60 = 3660
$$

#### Method 2: Multinomial Theorem Cases

**Step 1:** Write the general term of $(3x^2 - x + 2)^6$:

$$
T = \frac{6!}{p! q! r!} (3x^2)^p (-x)^q (2)^r = \frac{6!}{p! q! r!} 3^p (-1)^q 2^r x^{2p + q}
$$

where $p, q, r \ge 0$ are integers such that:

$$
p + q + r = 6
$$

**Step 2:** Set the exponent of $x$ equal to $4$:

$$
2p + q = 4
$$

**Step 3:** Find all non-negative integer solutions $(p, q, r)$ satisfying both $2p + q = 4$ and $p + q + r = 6$:

| Case | $p$ | $q = 4 - 2p$ | $r = 6 - p - q$ | Coefficient $\frac{6!}{p! q! r!} 3^p (-1)^q 2^r$ | Value |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | $2$ | $0$ | $4$ | $\frac{6!}{2! 0! 4!} (3)^2 (-1)^0 (2)^4 = 15 \times 9 \times 1 \times 16$ | $2160$ |
| 2 | $1$ | $2$ | $3$ | $\frac{6!}{1! 2! 3!} (3)^1 (-1)^2 (2)^3 = 60 \times 3 \times 1 \times 8$ | $1440$ |
| 3 | $0$ | $4$ | $2$ | $\frac{6!}{0! 4! 2!} (3)^0 (-1)^4 (2)^2 = 15 \times 1 \times 1 \times 4$ | $60$ |

**Step 4:** Sum the three cases:

$$
\text{Coefficient of } x^4 = 2160 + 1440 + 60 = 3660
$$

---

### Total Number of Terms in a Multinomial Expansion

Every distinct choice of non-negative integers $(r_1, r_2, \dots, r_k)$ satisfying $r_1 + r_2 + \dots + r_k = n$ produces one term in the expansion of $(x_1 + x_2 + \dots + x_k)^n$ (assuming $x_1, x_2, \dots, x_k$ are independent variables so no two terms combine).

Using the standard combinatorics result for the number of non-negative integral solutions to $r_1 + r_2 + \dots + r_k = n$:

$$
\text{Total number of terms in } (x_1 + x_2 + \dots + x_k)^n = {}^{n + k - 1}C_{k - 1}
$$

**Derivation for a Trinomial ($k = 3$) via Binomial Grouping:**

$$
(x + y + z)^n = [(x + y) + z]^n = {}^nC_0 (x + y)^n + {}^nC_1 (x + y)^{n-1} z + {}^nC_2 (x + y)^{n-2} z^2 + \dots + {}^nC_n z^n
$$

Counting the terms in each group:
- $(x + y)^n$ gives $(n + 1)$ terms
- $(x + y)^{n-1} z$ gives $n$ terms
- $(x + y)^{n-2} z^2$ gives $(n - 1)$ terms
- $\dots$
- $z^n$ gives $1$ term

Since each group has a different power of $z$, none of these terms combine:

$$
\text{Total terms} = (n + 1) + n + (n - 1) + \dots + 1 = \frac{(n + 1)(n + 2)}{2} = {}^{n + 2}C_2
$$

This matches ${}^{n + k - 1}C_{k - 1}$ for $k = 3$: ${}^{n + 3 - 1}C_{3 - 1} = {}^{n + 2}C_2$. Similarly, for $k = 4$, $(x + y + z + u)^n$ has ${}^{n + 3}C_3$ terms.

### Example 3: Total Number of Terms in a Trinomial Expansion (Easy)

Find the number of terms in the expansion of $(x + 2y + z)^8$.

**Idea / Strategy:** Since $x$, $2y$, and $z$ are independent variables, no like terms will merge. Apply the trinomial term-count formula directly.

**Step 1:** Here $n = 8$ and $k = 3$.

**Step 2:** Apply ${}^{n + k - 1}C_{k - 1} = \frac{(n + 1)(n + 2)}{2}$:

$$
\text{Number of terms} = {}^{8 + 3 - 1}C_{3 - 1} = {}^{10}C_2 = \frac{10 \times 9}{2} = 45
$$

### Example 4: Dissimilar Terms in Polynomial Powers (Medium)

Find the number of dissimilar terms in the expansion of:
1. $(1 + 4x + 6x^2 + 4x^3 + x^4)^{10}$
2. $(1 - 3x + 3x^2 - x^3)^{20}$

**Idea / Strategy:** Never blindly apply ${}^{n+k-1}C_{k-1}$ when the terms inside the bracket share the same variable $x$! First check whether the expression inside the bracket collapses into a simpler binomial power.

**Part 1:**

**Step 1:** Recognize the coefficients $1, 4, 6, 4, 1$ as the $4$-th row of Pascal's triangle:

$$
1 + 4x + 6x^2 + 4x^3 + x^4 = (1 + x)^4
$$

**Step 2:** Rewrite the expression:

$$
(1 + 4x + 6x^2 + 4x^3 + x^4)^{10} = [(1 + x)^4]^{10} = (1 + x)^{40}
$$

**Step 3:** A binomial $(1 + x)^{40}$ has $40 + 1 = 41$ dissimilar terms.

**Part 2:**

**Step 1:** Recognize $1 - 3x + 3x^2 - x^3 = (1 - x)^3$.

**Step 2:** Rewrite the expression:

$$
(1 - 3x + 3x^2 - x^3)^{20} = [(1 - x)^3]^{20} = (1 - x)^{60}
$$

**Step 3:** Therefore, the number of dissimilar terms is $60 + 1 = 61$.

---

## Binomial Theorem for Negative and Fractional Indices (Any Index)

![Extended Pascal's triangle showing binomial coefficients for negative and fractional indices](assets/pascal-triangle-extended.webp)
*Figure: Extension of Pascal's triangle to negative and fractional indices, illustrating how the coefficients form infinite series.*

### The Infinite Series Expansion and Key Remarks

When $n$ is a positive integer, the coefficient $\frac{n(n-1)\dots(n-r+1)}{r!}$ eventually becomes zero once $r > n$, so the series terminates. However, when $n \in \mathbb{R}$ is a **negative integer or a fraction**, $n - r + 1$ never reaches zero for any whole number $r \ge 0$. Thus, the expansion continues forever.

**Binomial Theorem for Any Real Index ($n \in \mathbb{R}$):**

$$
(1 + x)^n = 1 + nx + \frac{n(n-1)}{2!} x^2 + \frac{n(n-1)(n-2)}{3!} x^3 + \dots + \frac{n(n-1)(n-2)\dots(n-r+1)}{r!} x^r + \dots \infty
$$

**General Term:**

$$
T_{r+1} = \frac{n(n-1)(n-2)\dots(n-r+1)}{r!} x^r
$$

**Critical Remarks to Remember:**

1. **Validity Condition ($|x| < 1$):** For any rational number $n$ other than a whole number, the infinite expansion above is valid **if and only if $|x| < 1$** (i.e., $-1 < x < 1$). Outside this interval, the infinite series diverges and does not equal $(1 + x)^n$.
2. **Infinite Terms and No ${}^nC_r$ Notation:** When the index $n$ is a negative integer or a fraction, the number of terms in $(1 + x)^n$ is **infinite**, and the combinatorial symbol ${}^nC_r$ **cannot be used** to denote the coefficient of the general term (because ${}^nC_r$ only counts combinations when $n$ is a non-negative integer).
3. **First Term Must Be Unity ($1$):** When $n$ is negative or fractional, you cannot expand $(x + y)^n$ directly as a sum of powers of $x$ and $y$. You must first factor out one of the terms so that the first term inside the bracket is $1$, choosing whichever makes the ratio strictly less than $1$ in magnitude:

$$
(x + y)^n = x^n \left(1 + \frac{y}{x}\right)^n = x^n \left[1 + n\left(\frac{y}{x}\right) + \frac{n(n-1)}{2!}\left(\frac{y}{x}\right)^2 + \dots\right] \quad \text{if } \left|\frac{y}{x}\right| < 1
$$

$$
(x + y)^n = y^n \left(1 + \frac{x}{y}\right)^n = y^n \left[1 + n\left(\frac{x}{y}\right) + \frac{n(n-1)}{2!}\left(\frac{x}{y}\right)^2 + \dots\right] \quad \text{if } \left|\frac{x}{y}\right| < 1
$$

4. **Linear Approximation:** When $n$ is any rational number other than a whole number and $|x| < 1$ (with $x$ very small), $x^2$ and higher powers of $x$ can be neglected, giving:

$$
(1 + x)^n \approx 1 + nx
$$

### Example 5: Expanding $(2 + x)^{-3}$ Under a Domain Condition (Easy)

Write the first three terms in the expansion of $(2 + x)^{-3}$ and state the range of $x$ for which the expansion is valid.

**Idea / Strategy:** The index $n = -3$ is negative, so the first term inside the bracket must be $1$. Factor out $2^{-3}$ and apply the any-index formula.

**Step 1:** Factor out $2$ from $(2 + x)$:

$$
(2 + x)^{-3} = 2^{-3} \left(1 + \frac{x}{2}\right)^{-3} = \frac{1}{8} \left(1 + \frac{x}{2}\right)^{-3}
$$

**Step 2:** Check the validity condition. We need $\left|\frac{x}{2}\right| < 1$, which means $|x| < 2$ (or $-2 < x < 2$).

**Step 3:** Expand $\left(1 + \frac{x}{2}\right)^{-3}$ with $n = -3$ up to three terms:

$$
\left(1 + \frac{x}{2}\right)^{-3} = 1 + (-3)\left(\frac{x}{2}\right) + \frac{(-3)(-4)}{2!} \left(\frac{x}{2}\right)^2 + \dots = 1 - \frac{3}{2}x + \frac{3}{2}x^2 + \dots
$$

**Step 4:** Multiply by $\frac{1}{8}$:

$$
(2 + x)^{-3} = \frac{1}{8} - \frac{3}{16}x + \frac{3}{16}x^2 + \dots \quad (|x| < 2)
$$

### Example 6: Coefficient of $x^{10}$ in $(x^4 - 1)^5 (x - 1)^{-5}$ (JEE Level)

Find the coefficient of $x^{10}$ in the expansion of $(x^4 - 1)^5 (x - 1)^{-5}$ (for $|x| < 1$).

**Idea / Strategy:** Factor $(-1)$ from both factors so that $(x - 1)^{-5}$ becomes a $(1 - x)^{-5}$ series whose first term is $1$, then pair terms from $(1 - x^4)^5$ with the matching powers in $(1 - x)^{-5}$.

**Step 1:** Rewrite the expression by factoring out $(-1)^5$ from $(x^4 - 1)^5$ and $(-1)^{-5}$ from $(x - 1)^{-5}$:

$$
(x^4 - 1)^5 (x - 1)^{-5} = (-1)^5 (1 - x^4)^5 \cdot (-1)^{-5} (1 - x)^{-5} = (1 - x^4)^5 (1 - x)^{-5}
$$

**Step 2:** Expand $(1 - x^4)^5$ using the standard binomial theorem (since $5 \in \mathbb{N}$):

$$
(1 - x^4)^5 = {}^5C_0 - {}^5C_1 x^4 + {}^5C_2 x^8 - {}^5C_3 x^{12} + \dots
$$

Notice that ${}^5C_3 x^{12}$ and higher powers already exceed $x^{10}$, so only the first three terms can contribute to $x^{10}$.

**Step 3:** Find the general term of $(1 - x)^{-5}$ (with $n = -5$ and $x$ replaced by $-x$):

$$
T_{r+1} = \frac{(-5)(-6)(-7)\dots(-5 - r + 1)}{r!} (-x)^r = \frac{5 \cdot 6 \cdot 7 \dots (r + 4)}{r!} (-1)^r (-1)^r x^r = \frac{(r + 4)!}{4! r!} x^r = {}^{r+4}C_4 x^r
$$

**Step 4:** Collect the coefficient of $x^{10}$ from each contributing term of $(1 - x^4)^5$:

- From ${}^5C_0 = 1$: we need $x^{10}$ from $(1 - x)^{-5}$ ($r = 10$), giving ${}^5C_0 \times {}^{14}C_4 = 1 \times 1001 = 1001$.
- From $-{}^5C_1 x^4 = -5x^4$: we need $x^6$ from $(1 - x)^{-5}$ ($r = 6$), giving $-{}^5C_1 \times {}^{10}C_4 = -5 \times 210 = -1050$.
- From $+{}^5C_2 x^8 = 10x^8$: we need $x^2$ from $(1 - x)^{-5}$ ($r = 2$), giving $+{}^5C_2 \times {}^{6}C_4 = 10 \times 15 = 150$.

**Step 5:** Sum the contributions:

$$
\text{Coefficient of } x^{10} = 1001 - 1050 + 150 = 101
$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Multinomial Expansion | $(x_1 + \dots + x_k)^n = \sum_{r_1 + \dots + r_k = n} \frac{n!}{r_1! \dots r_k!} x_1^{r_1} \dots x_k^{r_k}$ | $n \in \mathbb{N}$; $r_i \ge 0$ integers |
| Multinomial General Term | $T = \frac{n!}{r_1! r_2! \dots r_k!} x_1^{r_1} x_2^{r_2} \dots x_k^{r_k}$ | $r_1 + r_2 + \dots + r_k = n$ |
| Total Terms in Multinomial | ${}^{n + k - 1}C_{k - 1}$ | $x_1, \dots, x_k$ independent; $n \in \mathbb{N}$ |
| Total Terms in Trinomial | ${}^{n+2}C_2 = \frac{(n+1)(n+2)}{2}$ | $k = 3$; $x, y, z$ independent |
| Any Index Expansion | $(1 + x)^n = 1 + nx + \frac{n(n-1)}{2!}x^2 + \frac{n(n-1)(n-2)}{3!}x^3 + \dots \infty$ | $n \in \mathbb{R}$; $\|x\| < 1$ if $n \notin \mathbb{W}$ |
| Any Index General Term | $T_{r+1} = \frac{n(n-1)(n-2)\dots(n-r+1)}{r!} x^r$ | $r \ge 0$ integer; do not write ${}^nC_r$ |
| Linear Approximation | $(1 + x)^n \approx 1 + nx$ | $\|x\| \ll 1$ (higher powers neglected) |

---

## Common Mistakes and JEE Traps

1. **Using ${}^nC_r$ for Negative or Fractional $n$:**
   - **Wrong:** Writing the general term of $(1 + x)^{-3}$ as ${}^{-3}C_r x^r$.
   - **Right:** Write $T_{r+1} = \frac{(-3)(-4)\dots(-3-r+1)}{r!} x^r$. The ${}^nC_r$ notation is undefined for negative or fractional $n$.

2. **Ignoring the $|x| < 1$ Validity Condition or Unity First Term:**
   - **Wrong:** Expanding $(1 + 2x)^{-1}$ at $x = 1$ using $1 - 2x + 4x^2 - \dots$, or expanding $(3 + x)^{-1/2}$ without factoring out $3$.
   - **Right:** Always factor out the larger-magnitude term so the first term is $1$ and the variable ratio has absolute value strictly less than $1$.

3. **Counting Terms Without Checking for Like Terms:**
   - **Wrong:** Saying $(1 + 2x + x^2)^5$ has ${}^{5+3-1}C_{3-1} = 21$ terms.
   - **Right:** Simplify first: $(1 + 2x + x^2)^5 = [(1 + x)^2]^5 = (1 + x)^{10}$, which has $11$ dissimilar terms.

4. **Missing Multinomial Cases:**
   - **Wrong:** Stopping after finding one $(p, q, r)$ solution to $2p + q = 4$ and $p + q + r = 6$.
   - **Right:** Systematically step $p$ from $0$ upward ($p = 0, 1, 2, \dots$) until $2p$ exceeds the target power, checking $q \ge 0$ and $r \ge 0$ at each step.

---

## Quick Check (Try It Yourself)

1. Find the coefficient of $x^3 y^2 z^4$ in the expansion of $(2x - y + z)^9$.

<details>
<summary>Show Answer & Explanation</summary>

Using the multinomial general term with $n = 9$:

$$T = \frac{9!}{r! s! t!} (2x)^r (-y)^s (z)^t$$

Set $r = 3$, $s = 2$, $t = 4$ (check: $3 + 2 + 4 = 9$):

$$\text{Coefficient} = \frac{9!}{3! 2! 4!} (2)^3 (-1)^2 (1)^4 = 1260 \times 8 \times 1 \times 1 = 10080$$

</details>

2. Find the number of dissimilar terms in the expansion of $(x + 2y + 3z + 4w)^5$.

<details>
<summary>Show Answer & Explanation</summary>

Since $x, y, z, w$ are four independent variables ($k = 4$) and $n = 5$:

$$\text{Number of terms} = {}^{n + k - 1}C_{k - 1} = {}^{5 + 4 - 1}C_{4 - 1} = {}^8C_3 = \frac{8 \times 7 \times 6}{3 \times 2 \times 1} = 56$$

</details>

3. Find the first three terms of $(4 - x)^{1/2}$ and state the values of $x$ for which the expansion is valid.

<details>
<summary>Show Answer & Explanation</summary>

Factor out $4^{1/2} = 2$ so the first term is unity:

$$(4 - x)^{1/2} = 2 \left(1 - \frac{x}{4}\right)^{1/2}$$

Validity condition: $\left|-\frac{x}{4}\right| < 1 \implies |x| < 4$.

Applying the any-index formula with $n = \frac{1}{2}$ and replacing $x$ by $-\frac{x}{4}$:

$$\left(1 - \frac{x}{4}\right)^{1/2} = 1 + \frac{1}{2}\left(-\frac{x}{4}\right) + \frac{\frac{1}{2}\left(-\frac{1}{2}\right)}{2!}\left(-\frac{x}{4}\right)^2 + \dots = 1 - \frac{x}{8} - \frac{x^2}{128} - \dots$$

Multiplying by $2$:

$$(4 - x)^{1/2} = 2 - \frac{x}{4} - \frac{x^2}{64} - \dots \quad (|x| < 4)$$

</details>

