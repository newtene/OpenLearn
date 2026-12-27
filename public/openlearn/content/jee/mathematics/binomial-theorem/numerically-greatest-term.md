## Introduction

When you expand a binomial like $(1 + 4x)^8$ or $(3 - 2x)^9$ for a specific value of $x$, the expansion produces a finite sequence of terms $T_1, T_2, \dots, T_{n+1}$. Because the binomial coefficients ${}^nC_r$ grow toward the middle and then shrink, while the powers of the two terms $I^{n-r}$ and $II^r$ shift in opposite directions, the magnitudes $|T_1|, |T_2|, \dots, |T_{n+1}|$ typically climb to a peak and then fall.

![Visualisation of binomial expansion up to the fourth power](assets/binomial-expansion.webp)
*Figure: Geometric and algebraic visualisation of binomial expansions up to the fourth power, showing how binomial coefficients distribute across terms.*

**Why it matters:** In JEE (Main + Advanced), you are often asked to identify which term (or terms) has the largest absolute value called the **numerically greatest term** without wasting time computing all $n + 1$ terms. Sometimes, you are even given which term is greatest and asked to work backward to find the index $n$.

**Intuition:** Think of walking over a single-peaked hill. At the summit, your elevation is greater than or equal to the step just before you and the step just after you. In the exact same way, a term $T_{r+1}$ is numerically greatest if and only if its magnitude $|T_{r+1}|$ is at least as large as both of its immediate neighbors, $|T_r|$ and $|T_{r+2}|$.

**Prerequisites:**
- General term of a binomial expansion: $T_{r+1} = {}^nC_r (I)^{n-r} (II)^r$ for $0 \le r \le n$.
- Ratio of consecutive binomial coefficients: $\frac{{}^nC_r}{{}^nC_{r-1}} = \frac{n - r + 1}{r}$ and $\frac{{}^nC_r}{{}^nC_{r+1}} = \frac{r + 1}{n - r}$.

## Deriving the Condition for the Numerically Greatest Term

In the expansion of $(I + II)^n$, where $n \in \mathbb{N}$, the $(r+1)$-th term is:

![Unimodal discrete plot of binomial term magnitudes rising to a peak and falling](content/jee/mathematics/probability/assets/binomial-pmf.webp)
*Figure: Example of how binomial term magnitudes rise monotonically to a peak (the numerically greatest term) and then decrease.*

$$
T_{r+1} = {}^nC_r (I)^{n-r} (II)^r, \quad 0 \le r \le n
$$

Suppose $T_{r+1}$ is a **numerically greatest term** in the expansion. Then its absolute value must be greater than or equal to both the preceding term $|T_r|$ and the succeeding term $|T_{r+2}|$:

$$
|T_{r+1}| \ge |T_r| \quad \text{and} \quad |T_{r+1}| \ge |T_{r+2}|
$$

Assuming $I \ne 0$ and $II \ne 0$, we solve each inequality step by step.

### Step 1: Solving $|T_{r+1}| \ge |T_r|$

Dividing both sides by $|T_r|$ gives:

$$
\left|\frac{T_{r+1}}{T_r}\right| \ge 1 \implies \left|\frac{{}^nC_r (I)^{n-r} (II)^r}{{}^nC_{r-1} (I)^{n-r+1} (II)^{r-1}}\right| \ge 1
$$

Using $\frac{{}^nC_r}{{}^nC_{r-1}} = \frac{n - r + 1}{r}$ and simplifying the powers of $I$ and $II$:

$$
\frac{n - r + 1}{r} \left|\frac{II}{I}\right| \ge 1
$$

$$
\frac{n + 1}{r} - 1 \ge \left|\frac{I}{II}\right| \implies \frac{n + 1}{r} \ge 1 + \left|\frac{I}{II}\right|
$$

Solving for $r$ (since $r > 0$ and $1 + |I/II| > 0$):

$$
r \le \frac{n + 1}{1 + \left|\frac{I}{II}\right|}
$$

### Step 2: Solving $|T_{r+1}| \ge |T_{r+2}|$

Dividing both sides by $|T_{r+2}|$ gives:

$$
\left|\frac{T_{r+1}}{T_{r+2}}\right| \ge 1 \implies \left|\frac{{}^nC_r (I)^{n-r} (II)^r}{{}^nC_{r+1} (I)^{n-r-1} (II)^{r+1}}\right| \ge 1
$$

Using $\frac{{}^nC_r}{{}^nC_{r+1}} = \frac{r + 1}{n - r}$ and simplifying the powers of $I$ and $II$:

$$
\frac{r + 1}{n - r} \left|\frac{I}{II}\right| \ge 1 \implies \left|\frac{I}{II}\right| \ge \frac{n - r}{r + 1}
$$

Adding $1$ to both sides:

$$
1 + \left|\frac{I}{II}\right| \ge \frac{n - r}{r + 1} + 1 = \frac{n - r + r + 1}{r + 1} = \frac{n + 1}{r + 1}
$$

Solving for $r$:

$$
r + 1 \ge \frac{n + 1}{1 + \left|\frac{I}{II}\right|} \implies r \ge \frac{n + 1}{1 + \left|\frac{I}{II}\right|} - 1
$$

### Combined Inequality

Combining Step 1 and Step 2, the index $r$ of the numerically greatest term $T_{r+1}$ must satisfy:

$$
\frac{n + 1}{1 + \left|\frac{I}{II}\right|} - 1 \le r \le \frac{n + 1}{1 + \left|\frac{I}{II}\right|}
$$

Notice that the interval $\left[\frac{n + 1}{1 + |I/II|} - 1, \frac{n + 1}{1 + |I/II|}\right]$ has length exactly $1$. Because $r$ must be a non-negative integer, this gives two clean cases.

```mermaid
flowchart TD
    A["Compute k = (n + 1) / (1 + |I / II|)"] --> B{"Is k an integer?"}
    B -- "Yes (k = m)" --> C["Case I: r = m - 1 and r = m\nTwo equal greatest terms: T_m and T_(m+1)"]
    B -- "No (integral part m)" --> D["Case II: r = m\nUnique greatest term: T_(m+1)"]
```

## Case I: When $\frac{n + 1}{1 + |I/II|}$ is an Integer

When $\frac{n + 1}{1 + |I/II|} = m$ is an integer, the inequality becomes:

$$
m - 1 \le r \le m
$$

Both integer endpoints $r = m - 1$ and $r = m$ lie in the interval. Equality holds in $|T_{m+1}| = |T_m|$, so **both $T_m$ and $T_{m+1}$ are numerically greatest terms** (they have the exact same maximum magnitude).

### Example 1: Numerically Greatest Terms in $(3 - 2x)^9$ at $x = 1$

Find which term(s) is/are numerically greatest in the expansion of $(3 - 2x)^9$ when $x = 1$.

**Idea / Strategy:** Identify $I$, $II$, and $n$, evaluate $|I/II|$ at $x = 1$, and apply the double inequality $\frac{n + 1}{1 + |I/II|} - 1 \le r \le \frac{n + 1}{1 + |I/II|}$. Check whether the upper bound is an integer.

**Solution:**

Let $T_{r+1}$ be a numerically greatest term. From $(3 - 2x)^9$ at $x = 1$:

- $n = 9$
- $I = 3$
- $II = -2x \big|_{x=1} = -2$

Compute the ratio $|I/II|$:

$$
\left|\frac{I}{II}\right| = \left|\frac{3}{-2}\right| = \frac{3}{2}
$$

Substitute into the inequality:

$$
\frac{9 + 1}{1 + \frac{3}{2}} - 1 \le r \le \frac{9 + 1}{1 + \frac{3}{2}}
$$

$$
\frac{10}{\frac{5}{2}} - 1 \le r \le \frac{10}{\frac{5}{2}}
$$

$$
4 - 1 \le r \le 4 \implies 3 \le r \le 4
$$

Since $r$ is an integer, $r = 3$ or $r = 4$.

- For $r = 3$, we get $T_{3+1} = T_4$.
- For $r = 4$, we get $T_{4+1} = T_5$.

Hence, the numerically greatest terms are **$T_4$ and $T_5$** (both have equal magnitude).

## Case II: When $\frac{n + 1}{1 + |I/II|}$ is Non-Integral

When $\frac{n + 1}{1 + |I/II|}$ is **not** an integer and its integral part is $m$ (so $m < \frac{n + 1}{1 + |I/II|} < m + 1$, meaning $m = \left\lfloor \frac{n + 1}{1 + |I/II|} \right\rfloor$), the interval $\left[\frac{n + 1}{1 + |I/II|} - 1, \frac{n + 1}{1 + |I/II|}\right]$ contains **only one integer**: $r = m$.

Therefore, **$T_{m+1}$ is the unique numerically greatest term**.

### Example 2: Numerically Greatest Term in $(1 + 4x)^8$ at $x = \frac{1}{3}$

If $x = \frac{1}{3}$, find the numerically greatest term in the expansion of $(1 + 4x)^8$.

**Idea / Strategy:** Identify $I$, $II$, and $n$, compute $|I/II|$ at $x = \frac{1}{3}$, and find the unique integer $r$ inside the interval of length $1$.

**Solution:**

Let $T_{r+1}$ be the numerically greatest term. From $(1 + 4x)^8$ at $x = \frac{1}{3}$:

- $n = 8$
- $I = 1$
- $II = 4x \big|_{x = 1/3} = \frac{4}{3}$

Compute $|I/II|$:

$$
\left|\frac{I}{II}\right| = \frac{1}{\frac{4}{3}} = \frac{3}{4}
$$

Substitute into the inequality:

$$
\frac{8 + 1}{1 + \frac{3}{4}} - 1 \le r \le \frac{8 + 1}{1 + \frac{3}{4}}
$$

$$
\frac{9}{\frac{7}{4}} - 1 \le r \le \frac{9}{\frac{7}{4}}
$$

$$
\frac{36}{7} - 1 \le r \le \frac{36}{7} \implies \frac{29}{7} \le r \le \frac{36}{7}
$$

Since $\frac{29}{7} \approx 4.14$ and $\frac{36}{7} \approx 5.14$, the only integer $r$ in this interval is:

$$
r = 5
$$

Therefore, **$T_{5+1} = T_6$** is the numerically greatest term.

## Reverse Problem: Finding the Index $n$ from the Numerically Greatest Term

Sometimes a problem tells you *which* term has the numerically greatest coefficient (or numerically greatest value) and asks you to find the unknown index $n$.

- When a problem asks about the **numerically greatest coefficient** in $(ax + b)^n$, you set $x = 1$ (since the coefficient of $T_{r+1}$ is ${}^nC_r a^{n-r} b^r$, which equals the term itself when $x = 1$).
- If the problem specifies that **only** the $k$-th term $T_k$ is greatest (a unique maximum, Case II), then $r = k - 1$ must be strictly inside the interval, so $\frac{n + 1}{1 + |I/II|}$ cannot be an integer:

$$
k - 1 < \frac{n + 1}{1 + \left|\frac{I}{II}\right|} < k
$$

### Example 3: Finding Index $n$ When the 9th Term Has the Numerically Greatest Coefficient in $\left(\frac{x}{5} + \frac{2}{5}\right)^n$

Find the index $n$ of the binomial $\left(\frac{x}{5} + \frac{2}{5}\right)^n$ if only the 9th term of the expansion has numerically the greatest coefficient.

**Idea / Strategy:** To isolate the numerical coefficients, set $x = 1$, giving $I = \frac{1}{5}$ and $II = \frac{2}{5}$. Since *only* $T_9$ ($r = 8$) is greatest, we are in Case II, so $\frac{n+1}{1 + |I/II|}$ must lie strictly between $8$ and $9$.

**Solution:**

For the coefficients of $\left(\frac{x}{5} + \frac{2}{5}\right)^n$, set $x = 1$:

- $I = \frac{1}{5}$
- $II = \frac{2}{5}$
- $\left|\frac{I}{II}\right| = \frac{1/5}{2/5} = \frac{1}{2}$

For $T_9$ ($r = 8$) to be the **only** numerically greatest term:

$$
r = \left\lfloor \frac{n + 1}{1 + \frac{1}{2}} \right\rfloor = 8
$$

Because $T_9$ is uniquely greatest (no tie with $T_8$ or $T_{10}$), $\frac{n+1}{1 + 1/2}$ cannot equal $8$ or $9$:

$$
8 < \frac{n + 1}{\frac{3}{2}} < 9
$$

$$
8 < \frac{2(n + 1)}{3} < 9
$$

Multiply through by $\frac{3}{2}$:

$$
12 < n + 1 < 13.5
$$

Subtract $1$:

$$
11 < n < 12.5
$$

Since $n$ is a positive integer for the binomial expansion, the only integer in $(11, 12.5)$ is:

$$
n = 12
$$

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| General term of $(I + II)^n$ | $T_{r+1} = {}^nC_r (I)^{n-r} (II)^r$ | $n \in \mathbb{N},\ 0 \le r \le n$ |
| Inequality for $r$ of greatest term $T_{r+1}$ | $\frac{n + 1}{1 + \|I/II\|} - 1 \le r \le \frac{n + 1}{1 + \|I/II\|}$ | $I \ne 0,\ II \ne 0$ |
| Case I (integral value) | $T_m$ and $T_{m+1}$ are both greatest | $\frac{n + 1}{1 + \|I/II\|} = m \in \mathbb{Z}$ |
| Case II (non-integral value) | $T_{m+1}$ is uniquely greatest | $m = \left\lfloor \frac{n + 1}{1 + \|I/II\|} \right\rfloor,\ \frac{n + 1}{1 + \|I/II\|} \notin \mathbb{Z}$ |
| Unique $k$-th term condition | $k - 1 < \frac{n + 1}{1 + \|I/II\|} < k$ | Only $T_k$ is numerically greatest |

## Common Mistakes and JEE Traps

1. **Forgetting the absolute value or using $|II/I|$ instead of $|I/II|$:**
   - **Wrong:** Ignoring the minus sign in $(3 - 2x)^9$ without taking absolute values, or writing $1 + |II/I|$ in the denominator.
   - **Right:** Always use $\left|\frac{I}{II}\right|$ (first term divided by second term, in absolute value) in $1 + \left|\frac{I}{II}\right|$.
2. **Confusing $r$ with the term number $r + 1$:**
   - **Wrong:** Finding $r = 5$ in $(1 + 4x)^8$ and answering $T_5$.
   - **Right:** Since the general term is $T_{r+1}$, $r = 5$ gives $T_{5+1} = T_6$.
3. **Missing the second greatest term in Case I:**
   - **Wrong:** When $\frac{n+1}{1 + |I/II|} = 4$, picking only $T_5$ (or only $T_4$).
   - **Right:** Both $r = 3$ and $r = 4$ satisfy $3 \le r \le 4$, so **both** $T_4$ and $T_5$ are numerically greatest.
4. **Using $\le$ instead of $<$ when a term is stated to be *uniquely* greatest:**
   - **Wrong:** Writing $8 \le \frac{2(n+1)}{3} \le 9$ in Illustration 60, which would allow $n = 11$ (where $T_8$ and $T_9$ tie).
   - **Right:** "Only the 9th term" rules out Case I, so strict inequalities $8 < \frac{2(n+1)}{3} < 9$ are required.

## Quick Check (Try It Yourself)

1. Find the numerically greatest term in the expansion of $(1 + 2x)^7$ at $x = \frac{1}{3}$.

<details>
<summary>Show Answer & Explanation</summary>

Here $n = 7$, $I = 1$, and $II = 2x \big|_{x=1/3} = \frac{2}{3}$, so $\left|\frac{I}{II}\right| = \frac{3}{2}$.

$$\frac{n + 1}{1 + |I/II|} = \frac{7 + 1}{1 + \frac{3}{2}} = \frac{8}{\frac{5}{2}} = \frac{16}{5} = 3.2$$

Since $3.2$ is non-integral with integral part $m = 3$, the unique numerically greatest term is $T_{3+1} = T_4$.

</details>

2. Find the numerically greatest term(s) in the expansion of $(2 - 3x)^9$ at $x = \frac{2}{3}$.

<details>
<summary>Show Answer & Explanation</summary>

Here $n = 9$, $I = 2$, and $II = -3x \big|_{x=2/3} = -2$, so $\left|\frac{I}{II}\right| = \left|\frac{2}{-2}\right| = 1$.

$$\frac{n + 1}{1 + |I/II|} = \frac{9 + 1}{1 + 1} = \frac{10}{2} = 5$$

Since $5$ is an integer ($m = 5$), Case I applies: $4 \le r \le 5$, giving $r = 4$ and $r = 5$. Thus, both **$T_5$ and $T_6$** are numerically greatest terms.

</details>

3. Find the positive integer $n$ if only the 6th term in the expansion of $\left(\frac{x}{3} + \frac{1}{2}\right)^n$ has the numerically greatest coefficient.

<details>
<summary>Show Answer & Explanation</summary>

Set $x = 1$ to compare coefficients: $I = \frac{1}{3}$, $II = \frac{1}{2}$, so $\left|\frac{I}{II}\right| = \frac{2}{3}$.

For only $T_6$ ($r = 5$) to be numerically greatest:

$$
5 < \frac{n + 1}{1 + \frac{2}{3}} < 6 \implies 5 < \frac{3(n + 1)}{5} < 6
$$

$$
25 < 3n + 3 < 30 \implies 22 < 3n < 27 \implies \frac{22}{3} < n < 9
$$

Since $7.33 < n < 9$ and $n \in \mathbb{N}$, we get $n = 8$.

</details>

