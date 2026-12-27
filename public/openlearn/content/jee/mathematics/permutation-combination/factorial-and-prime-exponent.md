# Factorial Notation and Exponent of a Prime

## Introduction

In combinatorics, we constantly multiply descending sequences of consecutive natural numbers such as $5 \times 4 \times 3 \times 2 \times 1$ when arranging $5$ distinct books on a shelf. Writing out long products every time is tedious, so mathematics introduces a compact shorthand: **factorial notation**.

Beyond simple counting, factorials grow extraordinarily fast ($100!$ has $158$ digits!). In JEE problems, you are rarely asked to compute large factorials directly. Instead, you will simplify algebraic ratios of factorials and determine **how many times a prime number divides $n!$** a technique that also lets you count the exact number of trailing zeros in huge factorials like $1000!$ in seconds.

**Prerequisites:** Comfort with basic algebra (factoring quadratics), the Fundamental Principle of Counting, and the greatest integer function $[x]$ (the largest integer less than or equal to $x$).

---

## Factorial Notation and Basic Values

![Diagram showing the factorial values of integers from 1 to 5](assets/factorial-1-5.webp)
*Figure: Visualizing how rapidly the factorial function grows from 1! to 5!.*

### Definition of $n!$

The continued product of the first $n$ natural numbers is called **$n$ factorial** and is denoted by $n!$.

$$
n! = n(n - 1)(n - 2) \dots 3 \times 2 \times 1
$$

Because multiplication is associative, we can also peel off factors from the front:

$$
n! = n \times (n - 1)! = n(n - 1) \times (n - 2)!
$$

Here are the first few factorial values that appear frequently in JEE calculations:

| $n$ | Expansion | Value of $n!$ |
| :--- | :--- | :--- |
| $1$ | $1$ | $1$ |
| $2$ | $2 \times 1$ | $2$ |
| $3$ | $3 \times 2 \times 1$ | $6$ |
| $4$ | $4 \times 3 \times 2 \times 1$ | $24$ |
| $5$ | $5 \times 4 \times 3 \times 2 \times 1$ | $120$ |
| $6$ | $6 \times 5!$ | $720$ |
| $7$ | $7 \times 6!$ | $5040$ |

### Special Results: $0!$ and Negative Factorials

**1. Proof that $0! = 1$**

From the recurrence relation for factorials, for any positive integer $n$:

$$
n! = n \times (n - 1)!
$$

Substituting $n = 1$ into this identity gives:

$$
1! = 1 \times (1 - 1)!
$$

$$
1 = 1 \times 0! \implies 0! = 1
$$

Intuitively, there is exactly $1$ way to arrange $0$ objects (the empty arrangement).

**2. Factorial of a negative integer is undefined**

Rearranging $n! = n \times (n - 1)!$ gives:

$$
(n - 1)! = \frac{n!}{n}
$$

If we try to put $n = 0$ to find $(-1)!$, we get:

$$
(-1)! = \frac{0!}{0} = \frac{1}{0}
$$

Since division by zero is not defined, $(-1)!$ and by extension the factorial of any negative integer is **undefined**.

---

## Algebra of Factorials

When solving equations involving factorials, never expand everything to $1$. Instead, **expand the larger factorial** down to the **smaller factorial** so the common factorial cancels out, reducing the equation to a standard polynomial.

### Example 1: Solving a Factorial Equation (Easy)

Find $n$ if $(n + 1)! = 12 \times (n - 1)!$.

**Idea / Strategy:** Expand $(n + 1)!$ down to $(n - 1)!$ so that $(n - 1)!$ cancels from both sides. Always check the domain ($n - 1 \ge 0$, so $n \ge 1$ must be a positive integer).

**Step 1:** Rewrite $(n + 1)!$ in terms of $(n - 1)!$.

$$
(n + 1)n(n - 1)! = 12 \times (n - 1)!
$$

**Step 2:** Since $(n - 1)! \neq 0$, divide both sides by $(n - 1)!$.

$$
(n + 1)n = 12
$$

**Step 3:** Form a quadratic equation and factorize.

$$
n^2 + n - 12 = 0
$$

$$
(n + 4)(n - 3) = 0
$$

**Step 4:** Apply the domain check ($n \ge 1$).

This gives $n = 3$ or $n = -4$. Since factorials of negative numbers are undefined, $n = -4$ is rejected.

Therefore, $n = 3$.

### Example 2: Solving a Larger Factorial Ratio (Medium)

Find $n$ if $(n + 2)! = 2550\,n!$.

**Idea / Strategy:** Expand $(n + 2)!$ down to $n!$, cancel $n!$, and solve the resulting quadratic equation for a non-negative integer $n \ge 0$.

**Step 1:** Expand $(n + 2)!$ as $(n + 2)(n + 1)n!$.

$$
(n + 2)(n + 1)n! = 2550\,n!
$$

**Step 2:** Divide both sides by $n!$ (valid since $n! \ge 1 > 0$).

$$
(n + 2)(n + 1) = 2550
$$

**Step 3:** Expand and rearrange into standard quadratic form.

$$
n^2 + 3n + 2 = 2550
$$

$$
n^2 + 3n - 2548 = 0
$$

**Step 4:** Factorize the quadratic (notice $52 \times 49 = 2548$ and $52 - 49 = 3$).

$$
(n + 52)(n - 49) = 0
$$

**Step 5:** Check the domain ($n \ge 0$).

$n = -52$ is invalid because factorials are not defined for negative integers.

Therefore, $n = 49$.

---

## Exponent of a Prime Number $p$ in $n!$

Suppose we want to know the highest power of a prime $p$ that divides $n!$, denoted by $E_p(n!)$.

### Intuition and Derivation (Legendre's Formula)

Let $p$ be a prime number and $n$ be a positive integer. Among the integers $1, 2, 3, \dots, n$:

1. The last integer divisible by $p$ is $\left[\frac{n}{p}\right]p$, where $[x]$ denotes the **greatest integer less than or equal to $x$**.
   For example, $\left[\frac{10}{3}\right] = 3$, $\left[\frac{12}{5}\right] = 2$, and $\left[\frac{15}{3}\right] = 5$.
2. Therefore, there are exactly $\left[\frac{n}{p}\right]$ multiples of $p$ in $\{1, 2, \dots, n\}$. Each contributes at least one factor of $p$ to $n!$.
3. However, multiples of $p^2$ (such as $p^2, 2p^2, \dots$) contribute a **second** factor of $p$. There are $\left[\frac{n}{p^2}\right]$ such numbers.
4. Similarly, multiples of $p^3$ contribute a **third** factor of $p$, giving $\left[\frac{n}{p^3}\right]$ more factors, and so on.

Summing all contributions gives the exact exponent of prime $p$ in $n!$:

$$
E_p(n!) = \left[\frac{n}{p}\right] + \left[\frac{n}{p^2}\right] + \left[\frac{n}{p^3}\right] + \dots + \left[\frac{n}{p^s}\right]
$$

where $s$ is the largest positive integer such that $p^s \le n < p^{s+1}$.

### Example 3: Exponent of $2$ in $100!$ (Easy)

Find $E_2(100!)$, the highest power of $2$ that divides $100!$.

**Idea / Strategy:** List powers of $2$ up to $100$: $2^6 = 64 \le 100 < 128 = 2^7$, so $s = 6$. Sum the integer parts $\left[\frac{100}{2^k}\right]$ for $k = 1$ to $6$.

**Step 1:** Set up the formula for $n = 100$ and $p = 2$.

$$
E_2(100!) = \left[\frac{100}{2}\right] + \left[\frac{100}{2^2}\right] + \left[\frac{100}{2^3}\right] + \left[\frac{100}{2^4}\right] + \left[\frac{100}{2^5}\right] + \left[\frac{100}{2^6}\right]
$$

**Step 2:** Evaluate each greatest integer term.

$$
E_2(100!) = \left[\frac{100}{2}\right] + \left[\frac{100}{4}\right] + \left[\frac{100}{8}\right] + \left[\frac{100}{16}\right] + \left[\frac{100}{32}\right] + \left[\frac{100}{64}\right]
$$

$$
E_2(100!) = 50 + 25 + 12 + 6 + 3 + 1 = 97
$$

Thus, $2^{97}$ is the highest power of $2$ dividing $100!$.

### Example 4: Exponent of $3$ in $100!$ (Medium)

Find the exponent of $3$ in $100!$.

**Idea / Strategy:** Find the largest power of $3$ not exceeding $100$: $3^4 = 81 \le 100 < 243 = 3^5$, so $s = 4$. Apply the formula up to $3^4 = 81$.

**Step 1:** Write out the sum for $E_3(100!)$.

$$
E_3(100!) = \left[\frac{100}{3}\right] + \left[\frac{100}{9}\right] + \left[\frac{100}{27}\right] + \left[\frac{100}{81}\right]
$$

**Step 2:** Compute each division and take the greatest integer part.

$$
E_3(100!) = [33.33\dots] + [11.11\dots] + [3.70\dots] + [1.23\dots]
$$

$$
E_3(100!) = 33 + 11 + 3 + 1 = 48
$$

Therefore, the exponent of $3$ in $100!$ is $48$.

---

## Counting Trailing Zeros in $n!$

A trailing zero at the end of a number comes from a factor of $10 = 2 \times 5$. To count the number of trailing zeros in $n!$, we need the highest power of $10$ that divides $n!$, which is $\min\big(E_2(n!), E_5(n!)\big)$.

In any factorial $n!$ of a natural number, factors of $2$ occur far more frequently than factors of $5$ (so $E_2(n!) > E_5(n!)$ always). Therefore, the number of $10$s and hence the number of trailing zeros is **always equal to $E_5(n!)$**.

### Example 5: Number of Zeros at the End of $1000!$ (JEE Level)

Find the number of zeros at the end of $(1000)!$.

**Idea / Strategy:** Since the number of $2$s in $1000!$ exceeds the number of $5$s, the number of trailing zeros equals $E_5(1000!)$. Find the largest power of $5$ at most $1000$: $5^4 = 625 \le 1000 < 3125 = 5^5$.

**Step 1:** Apply the exponent-of-prime formula for $n = 1000$ and $p = 5$.

$$
E_5(1000!) = \left[\frac{1000}{5}\right] + \left[\frac{1000}{5^2}\right] + \left[\frac{1000}{5^3}\right] + \left[\frac{1000}{5^4}\right]
$$

**Step 2:** Evaluate each term.

$$
E_5(1000!) = \left[\frac{1000}{5}\right] + \left[\frac{1000}{25}\right] + \left[\frac{1000}{125}\right] + \left[\frac{1000}{625}\right]
$$

$$
E_5(1000!) = 200 + 40 + 8 + 1 = 249
$$

Therefore, $1000!$ ends with $249$ zeros.

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Factorial Definition | $n! = n(n - 1)(n - 2)\dots 3 \times 2 \times 1$ | $n \in \mathbb{N}$ (positive integers) |
| Zero Factorial | $0! = 1$ | By definition / recurrence $1! = 1 \times 0!$ |
| Negative Factorials | $(-k)!$ is undefined | $k \in \mathbb{N}$ (leads to division by $0$) |
| Factorial Recurrence | $n! = n \times (n - 1)!$ | $n \ge 1$, integer |
| Exponent of Prime $p$ in $n!$ | $E_p(n!) = \left[\frac{n}{p}\right] + \left[\frac{n}{p^2}\right] + \dots + \left[\frac{n}{p^s}\right]$ | $p$ is prime, $p^s \le n < p^{s+1}$ |
| Trailing Zeros in $n!$ | $\text{Zeros} = E_5(n!)$ | $n \in \mathbb{N}$ (since $E_2(n!) > E_5(n!)$) |

---

## Common Mistakes and JEE Traps

1. **Forgetting to reject negative roots in factorial equations:**
   - **Wrong:** Solving $(n + 1)! = 12(n - 1)!$ gives $n = 3$ or $n = -4$, and reporting both.
   - **Right:** Factorials are undefined for negative integers. Always verify $n - 1 \ge 0$ (or the smallest factorial argument is $\ge 0$), so $n = -4$ must be rejected.

2. **Applying $E_p(n!)$ directly to a composite number:**
   - **Wrong:** Computing the exponent of $10$ in $1000!$ as $\left[\frac{1000}{10}\right] + \left[\frac{1000}{100}\right] + \left[\frac{1000}{1000}\right] = 111$.
   - **Right:** The formula $E_p(n!)$ works **only when $p$ is prime**. For a composite number like $10 = 2 \times 5$, factorize it into primes and take $\min\big(E_2(n!), E_5(n!)\big) = E_5(n!) = 249$.

3. **Assuming $0! = 0$:**
   - **Wrong:** Treating $0!$ as $0$ in expressions like $\frac{5!}{0!}$.
   - **Right:** $0! = 1$, proven directly from $1! = 1 \times 0!$.

---

## Quick Check (Try It Yourself)

1. Find the positive integer $n$ satisfying $(n + 1)! = 30(n - 1)!$.

<details>
<summary>Show Answer & Explanation</summary>

Expand $(n + 1)! = (n + 1)n(n - 1)!$ and cancel $(n - 1)!$ from both sides (valid for $n \ge 1$):

$$
(n + 1)n = 30 \implies n^2 + n - 30 = 0 \implies (n + 6)(n - 5) = 0
$$

Since $n \ge 1$, we reject $n = -6$. Thus, $n = 5$.

</details>

2. Find the exponent of $5$ in $125!$.

<details>
<summary>Show Answer & Explanation</summary>

Since $5^3 = 125 \le 125 < 625 = 5^4$, we sum up to $5^3$:

$$
E_5(125!) = \left[\frac{125}{5}\right] + \left[\frac{125}{25}\right] + \left[\frac{125}{125}\right] = 25 + 5 + 1 = 31
$$

</details>

3. How many trailing zeros are at the end of $50!$?

<details>
<summary>Show Answer & Explanation</summary>

The number of trailing zeros equals $E_5(50!)$. Since $5^2 = 25 \le 50 < 125 = 5^3$:

$$
E_5(50!) = \left[\frac{50}{5}\right] + \left[\frac{50}{25}\right] = 10 + 2 = 12
$$

So $50!$ ends with $12$ zeros.

</details>

