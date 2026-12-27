# Products of Binomial Coefficients

## Introduction

In JEE Mathematics, you will frequently encounter long sums where two binomial coefficients are multiplied together, such as:

![Pascal's triangle written in terms of binomial coefficients](assets/pascals-triangle-coefficients-svg.webp)
*Figure: Binomial coefficients arranged in Pascal's triangle, illustrating the symmetry property nCr = nC(n-r).*

$$
{}^nC_0 \cdot {}^nC_n + {}^nC_1 \cdot {}^nC_{n-1} + {}^nC_2 \cdot {}^nC_{n-2} + \dots + {}^nC_n \cdot {}^nC_0
$$

or

$$
({}^nC_0)^2 + ({}^nC_1)^2 + ({}^nC_2)^2 + \dots + ({}^nC_n)^2
$$

Trying to evaluate these term by term using factorials is practically impossible for general $n$. Instead, we use a powerful algebraic trick: **polynomial multiplication and coefficient comparison**. By multiplying two binomial expansions like $(1 + x)^n$ and $(1 + x)^n$ every pair of coefficients gets multiplied automatically, and the entire sum collapses into a **single** binomial coefficient.

**Prerequisites:** Before starting this lesson, make sure you are comfortable with:
- The general binomial expansion: $(1 + x)^n = \sum_{r=0}^{n} {}^nC_r x^r$ for $n \in \mathbb{N}$
- The symmetry property of binomial coefficients: ${}^nC_r = {}^nC_{n-r}$
- Basic differentiation of polynomials

---

## Core Method: Coefficient Comparison in Polynomial Products

Suppose we multiply two binomial expansions together. When we expand the product, each term from the first bracket multiplies every term from the second bracket. If we collect all terms that have the **same power of $x$**, the coefficient of that power of $x$ is a sum of products of two binomial coefficients!

At the same time, we can simplify the product *before* expanding for instance, $(1+x)^m (1+x)^n = (1+x)^{m+n}$ and read off the coefficient of that exact same power of $x$ directly from the combined expansion.

Depending on how the suffixes (the lower indices) of the two binomial coefficients behave in each term of the sum, there are **two standard cases**:

| Case | Pattern in Suffixes | Product Identity Used | Power of $x$ Compared |
| :--- | :--- | :--- | :--- |
| **Case (i): Constant Sum** | Lower indices add up to a constant (e.g., $r + (n - r) = n$) | $(1 + x)^n \cdot (1 + x)^n = (1 + x)^{2n}$ or $(1 + x)^m \cdot (1 + x)^n = (1 + x)^{m+n}$ | Coefficient of $x^{\text{constant sum}}$ |
| **Case (ii): Constant Difference** | Lower indices differ by a constant (e.g., $(r + k) - r = k$) | $(1 + x)^n \cdot (x + 1)^n = (1 + x)^{2n}$ | Coefficient of $x^{n - k}$ (or $x^{n + k}$) |

---

## Case (i): Constant Sum of Suffixes (Vandermonde's Identity)

### Intuition and Formula

When the sum of the lower indices in every product term is constant, we can multiply $(1+x)^m$ and $(1+x)^n$ directly in their standard ascending-power forms:

$$
(1 + x)^m = {}^mC_0 + {}^mC_1 x + {}^mC_2 x^2 + \dots + {}^mC_m x^m
$$

$$
(1 + x)^n = {}^nC_0 + {}^nC_1 x + {}^nC_2 x^2 + \dots + {}^nC_n x^n
$$

When we multiply these two series, a term ${}^mC_{r-k} x^{r-k}$ from the first bracket multiplied by ${}^nC_k x^k$ from the second bracket produces:

$$
{}^mC_{r-k} \cdot {}^nC_k \cdot x^{(r-k)+k} = {}^mC_{r-k} \cdot {}^nC_k \cdot x^r
$$

Notice that the exponent of $x$ is $(r - k) + k = r$, which is constant! Summing over all valid $k$ gives the total coefficient of $x^r$ on the left-hand side. On the right-hand side, $(1+x)^m (1+x)^n = (1+x)^{m+n}$, where the coefficient of $x^r$ is simply ${}^{m+n}C_r$.

**Combinatorial Intuition:** Imagine choosing $r$ fruits from a basket containing $m$ apples and $n$ mangoes. You can either choose $r$ fruits directly from all $m+n$ fruits in ${}^{m+n}C_r$ ways, or you can split the choice by picking $r - k$ apples (in ${}^mC_{r-k}$ ways) and $k$ mangoes (in ${}^nC_k$ ways), and summing over all possible values of $k$.

**Vandermonde's Identity:**

$$
\sum_{k=0}^{r} {}^mC_{r-k} \cdot {}^nC_k = {}^{m+n}C_r
$$

*(where ${}^aC_b = 0$ if $b > a$ or $b < 0$, and $m, n \in \mathbb{N}$).*

---

### Example 1: Sum of Products with Complementary Suffixes

Prove that if ${}^nC_0, {}^nC_1, {}^nC_2, \dots, {}^nC_n$ are binomial coefficients in the expansion of $(1 + x)^n$, then:

$$
{}^nC_0 \cdot {}^nC_n + {}^nC_1 \cdot {}^nC_{n-1} + {}^nC_2 \cdot {}^nC_{n-2} + \dots + {}^nC_n \cdot {}^nC_0 = {}^{2n}C_n
$$

**Idea / Strategy:**
Check the sum of the suffixes in each term: $0 + n = n$, $1 + (n-1) = n$, $2 + (n-2) = n$. Because the sum is constant and equal to $n$, compare the coefficient of $x^n$ in the identity $(1 + x)^n \cdot (1 + x)^n = (1 + x)^{2n}$.

**Solution:**

Write the expansion of $(1 + x)^n$ twice and multiply them:

$$
(1 + x)^n \cdot (1 + x)^n = \left({}^nC_0 + {}^nC_1 x + {}^nC_2 x^2 + \dots + {}^nC_{n-1} x^{n-1} + {}^nC_n x^n\right) \left({}^nC_0 + {}^nC_1 x + {}^nC_2 x^2 + \dots + {}^nC_{n-1} x^{n-1} + {}^nC_n x^n\right)
$$

Now, collect all terms that give $x^n$ in this product:
- ${}^nC_0 \cdot {}^nC_n x^n$ (from $x^0 \cdot x^n$)
- ${}^nC_1 x \cdot {}^nC_{n-1} x^{n-1}$ (from $x^1 \cdot x^{n-1}$)
- ${}^nC_2 x^2 \cdot {}^nC_{n-2} x^{n-2}$ (from $x^2 \cdot x^{n-2}$)
- $\dots$
- ${}^nC_n x^n \cdot {}^nC_0$ (from $x^n \cdot x^0$)

So, the coefficient of $x^n$ on the left-hand side is:

$$
{}^nC_0 \cdot {}^nC_n + {}^nC_1 \cdot {}^nC_{n-1} + {}^nC_2 \cdot {}^nC_{n-2} + \dots + {}^nC_n \cdot {}^nC_0
$$

On the other hand, $(1 + x)^n \cdot (1 + x)^n = (1 + x)^{2n}$. In the expansion of $(1 + x)^{2n}$, the coefficient of $x^n$ is ${}^{2n}C_n$.

Comparing the coefficients of $x^n$ on both sides, we get:

$$
\sum_{r=0}^{n} {}^nC_r \cdot {}^nC_{n-r} = {}^{2n}C_n
$$

---

### Example 2: Sum of Products with Shifted Complementary Suffixes

Prove that:

$$
{}^nC_0 \cdot {}^nC_{n-1} + {}^nC_1 \cdot {}^nC_{n-2} + {}^nC_2 \cdot {}^nC_{n-3} + \dots + {}^nC_{n-1} \cdot {}^nC_0 = {}^{2n}C_{n-1}
$$

**Idea / Strategy:**
The sum of the suffixes in every term is $0 + (n-1) = n-1$, $1 + (n-2) = n-1$, and so on. Since the constant sum is $n - 1$ (with $n \ge 1$), compare the coefficient of $x^{n-1}$ in $(1 + x)^n \cdot (1 + x)^n = (1 + x)^{2n}$.

**Solution:**

From the product:

$$
(1 + x)^n \cdot (1 + x)^n = \left({}^nC_0 + {}^nC_1 x + \dots + {}^nC_{n-1} x^{n-1} + {}^nC_n x^n\right) \left({}^nC_0 + {}^nC_1 x + \dots + {}^nC_{n-1} x^{n-1} + {}^nC_n x^n\right)
$$

The terms contributing to $x^{n-1}$ are obtained by pairing $x^r$ from the first factor with $x^{n-1-r}$ from the second factor for $r = 0, 1, \dots, n-1$:

$$
\text{Coefficient of } x^{n-1} \text{ on LHS} = {}^nC_0 \cdot {}^nC_{n-1} + {}^nC_1 \cdot {}^nC_{n-2} + {}^nC_2 \cdot {}^nC_{n-3} + \dots + {}^nC_{n-1} \cdot {}^nC_0
$$

On the right-hand side, $(1 + x)^n \cdot (1 + x)^n = (1 + x)^{2n}$, and the coefficient of $x^{n-1}$ in $(1 + x)^{2n}$ is ${}^{2n}C_{n-1}$.

Equating both sides gives:

$$
\sum_{r=0}^{n-1} {}^nC_r \cdot {}^nC_{n-1-r} = {}^{2n}C_{n-1}
$$

*(Check for $n=1$: LHS $= {}^1C_0 \cdot {}^1C_0 = 1$, RHS $= {}^2C_0 = 1$. Valid for all integers $n \ge 1$.)*

---

### Example 3: General Vandermonde's Identity

Prove that for positive integers $m, n$ and $0 \le r \le m + n$:

$$
{}^{m+n}C_r = {}^mC_r \cdot {}^nC_0 + {}^mC_{r-1} \cdot {}^nC_1 + {}^mC_{r-2} \cdot {}^nC_2 + \dots + {}^mC_0 \cdot {}^nC_r
$$

**Idea / Strategy:**
Here the upper indices are different ($m$ and $n$), while the suffixes in each term sum to $r$. Multiply $(1 + x)^m$ and $(1 + x)^n$ and compare the coefficient of $x^r$ with $(1 + x)^{m+n}$.

**Solution:**

Consider the polynomial identity:

$$
(1 + x)^m \cdot (1 + x)^n = (1 + x)^{m+n}
$$

Expanding both factors on the left-hand side:

$$
\left({}^mC_0 + {}^mC_1 x + \dots + {}^mC_r x^r + \dots + {}^mC_m x^m\right)\left({}^nC_0 + {}^nC_1 x + \dots + {}^nC_r x^r + \dots + {}^nC_n x^n\right) = (1 + x)^{m+n}
$$

To form $x^r$ in the product, we multiply ${}^mC_{r-k} x^{r-k}$ from the first bracket with ${}^nC_k x^k$ from the second bracket, where $k$ runs from $0$ to $r$ (with ${}^mC_{r-k} = 0$ if $r - k > m$, and ${}^nC_k = 0$ if $k > n$):

$$
\text{Coefficient of } x^r \text{ on LHS} = {}^mC_r \cdot {}^nC_0 + {}^mC_{r-1} \cdot {}^nC_1 + {}^mC_{r-2} \cdot {}^nC_2 + \dots + {}^mC_0 \cdot {}^nC_r
$$

On the right-hand side, the coefficient of $x^r$ in $(1 + x)^{m+n}$ is ${}^{m+n}C_r$.

Equating coefficients of $x^r$ yields:

$$
\sum_{k=0}^{r} {}^mC_{r-k} \cdot {}^nC_k = {}^{m+n}C_r
$$

---

### Example 4: Combinatorial Selection with Different Group Sizes

Prove that:

$$
\binom{20}{10}\binom{15}{0} + \binom{20}{9}\binom{15}{1} + \dots + \binom{20}{0}\binom{15}{10} = {}^{35}C_{25}
$$

**Idea / Strategy:**
The upper indices are $20$ and $15$, and the suffixes sum to $10 + 0 = 9 + 1 = \dots = 0 + 10 = 10$. Apply Vandermonde's identity with $(1 + x)^{20} \cdot (1 + x)^{15} = (1 + x)^{35}$, or rewrite $(1 + x)^{15}$ as $(x + 1)^{15}$ so that the powers of $x$ sum directly to $25$.

**Solution:**

**Method 1 (Direct Coefficient Comparison for $x^{10}$):**

Consider the identity $(1 + x)^{20} \cdot (1 + x)^{15} = (1 + x)^{35}$.

Expanding both factors on the left-hand side:

$$
\left({}^{20}C_0 + {}^{20}C_1 x + \dots + {}^{20}C_{10} x^{10} + \dots + {}^{20}C_{20} x^{20}\right)\left({}^{15}C_0 + {}^{15}C_1 x + \dots + {}^{15}C_{10} x^{10} + \dots + {}^{15}C_{15} x^{15}\right) = (1 + x)^{35}
$$

Comparing the coefficient of $x^{10}$ on both sides gives:

$$
{}^{20}C_{10} \cdot {}^{15}C_0 + {}^{20}C_9 \cdot {}^{15}C_1 + \dots + {}^{20}C_0 \cdot {}^{15}C_{10} = {}^{35}C_{10}
$$

Using the symmetry property ${}^{n}C_r = {}^{n}C_{n-r}$, we have ${}^{35}C_{10} = {}^{35}C_{35-10} = {}^{35}C_{25}$.

**Method 2 (Comparing Coefficient of $x^{25}$ Directly):**

Write $(1 + x)^{20} \cdot (x + 1)^{15} = (1 + x)^{35}$:

$$
\left(\sum_{r=0}^{20} {}^{20}C_r x^r\right) \left(\sum_{k=0}^{15} {}^{15}C_k x^{15-k}\right) = (1 + x)^{35}
$$

Pairing $r = 10 - k$ from the first bracket with $k$ from the second bracket gives the power $x^{(10-k) + (15-k)}$ Wait: to get a constant power $x^{25}$, we write $(1 + x)^{20} = \sum_{r=0}^{20} {}^{20}C_r x^r$ and $(x + 1)^{15} = \sum_{k=0}^{15} {}^{15}C_k x^{15-k}$. Actually, for $(1+x)^{20}(1+x)^{15}$, comparing $x^{25}$ pairs ${}^{20}C_{10} x^{10}$ with ${}^{15}C_{15} x^{15}$, which uses ${}^{15}C_{15} = {}^{15}C_0$, ${}^{15}C_{14} = {}^{15}C_1$, and so on! Thus:

$$
\text{Coefficient of } x^{25} = {}^{20}C_{10} \cdot {}^{15}C_{15} + {}^{20}C_{11} \cdot {}^{15}C_{14} + \dots + {}^{20}C_{20} \cdot {}^{15}C_5
$$

Using ${}^{20}C_{10+k} = {}^{20}C_{10-k}$ and ${}^{15}C_{15-k} = {}^{15}C_k$, this is identically:

$$
\binom{20}{10}\binom{15}{0} + \binom{20}{9}\binom{15}{1} + \dots + \binom{20}{0}\binom{15}{10} = {}^{35}C_{25}
$$

---

## Case (ii): Constant Difference of Suffixes

### Intuition and Formula

What happens if the suffixes in each product term have a **constant difference** instead of a constant sum? For example:

$$
{}^nC_0 \cdot {}^nC_1 + {}^nC_1 \cdot {}^nC_2 + {}^nC_2 \cdot {}^nC_3 + \dots + {}^nC_{n-1} \cdot {}^nC_n
$$

Here, the differences are $1 - 0 = 1$, $2 - 1 = 1$, $3 - 2 = 1$, and so on. If we multiplied $(1 + x)^n \cdot (1 + x)^n$, the powers of $x$ would be $x^0 \cdot x^1 = x^1$, $x^1 \cdot x^2 = x^3$, $x^2 \cdot x^3 = x^5$ they would NOT have the same exponent!

**The Reversal Trick:** Write the second factor in **descending powers of $x$** as $(x + 1)^n$:

$$
(1 + x)^n = {}^nC_0 + {}^nC_1 x + {}^nC_2 x^2 + \dots + {}^nC_n x^n
$$

$$
(x + 1)^n = {}^nC_0 x^n + {}^nC_1 x^{n-1} + {}^nC_2 x^{n-2} + \dots + {}^nC_{n-1} x + {}^nC_n
$$

Now look at what happens when we multiply ${}^nC_r x^r$ from the first bracket by ${}^nC_{r+k} x^{n - (r + k)}$ from the second bracket:

$$
{}^nC_r x^r \cdot {}^nC_{r+k} x^{n - r - k} = {}^nC_r \cdot {}^nC_{r+k} \cdot x^{n-k}
$$

The $r$ cancels out completely! Every single pair with difference $k$ produces the **exact same power** $x^{n-k}$. Since $(1 + x)^n \cdot (x + 1)^n = (1 + x)^{2n}$, comparing the coefficient of $x^{n-k}$ gives:

$$
\sum_{r=0}^{n-k} {}^nC_r \cdot {}^nC_{k+r} = {}^{2n}C_{n-k} = {}^{2n}C_{n+k} = \frac{(2n)!}{(n-k)!(n+k)!}
$$

*(Valid for integers $0 \le k \le n$.)*

---

### Example 5: Sum of Squares of Binomial Coefficients

Prove that:

$$
({}^nC_0)^2 + ({}^nC_1)^2 + ({}^nC_2)^2 + \dots + ({}^nC_n)^2 = {}^{2n}C_n = \frac{(2n)!}{n! \, n!}
$$

**Idea / Strategy:**
Notice that $({}^nC_r)^2 = {}^nC_r \cdot {}^nC_r$, so the difference between the two suffixes is $r - r = 0$ (constant difference $k = 0$). Compare the coefficient of $x^n$ in $(1 + x)^n \cdot (x + 1)^n = (1 + x)^{2n}$.

**Solution:**

Write the product $(1 + x)^n \cdot (x + 1)^n = (1 + x)^{2n}$ as:

$$
\left({}^nC_0 + {}^nC_1 x + {}^nC_2 x^2 + \dots + {}^nC_n x^n\right)\left({}^nC_0 x^n + {}^nC_1 x^{n-1} + {}^nC_2 x^{n-2} + \dots + {}^nC_n\right) = (1 + x)^{2n}
$$

To get $x^n$ on the left-hand side, multiply ${}^nC_r x^r$ from the first bracket with ${}^nC_r x^{n-r}$ from the second bracket for $r = 0, 1, \dots, n$:

$$
\text{Coefficient of } x^n \text{ on LHS} = ({}^nC_0)^2 + ({}^nC_1)^2 + ({}^nC_2)^2 + \dots + ({}^nC_n)^2
$$

On the right-hand side, the coefficient of $x^n$ in $(1 + x)^{2n}$ is ${}^{2n}C_n$.

Therefore:

$$
\sum_{r=0}^{n} ({}^nC_r)^2 = {}^{2n}C_n = \frac{(2n)!}{n! \, n!} = \frac{(2n)!}{(n!)^2}
$$

---

### Example 6: Product of Consecutive Binomial Coefficients

Prove that:

$$
{}^nC_0 \cdot {}^nC_1 + {}^nC_1 \cdot {}^nC_2 + {}^nC_2 \cdot {}^nC_3 + \dots + {}^nC_{n-1} \cdot {}^nC_n = {}^{2n}C_{n-1} = {}^{2n}C_{n+1} = \frac{(2n)!}{(n-1)!(n+1)!}
$$

**Idea / Strategy:**
The suffixes in each term differ by $1$ ($k = 1$). Using $(1 + x)^n \cdot (x + 1)^n = (1 + x)^{2n}$, compare the coefficient of $x^{n-1}$ on both sides.

**Solution:**

Expand $(1 + x)^n \cdot (x + 1)^n$:

$$
\left({}^nC_0 + {}^nC_1 x + \dots + {}^nC_{n-1} x^{n-1} + {}^nC_n x^n\right)\left({}^nC_0 x^n + {}^nC_1 x^{n-1} + \dots + {}^nC_{n-1} x + {}^nC_n\right) = (1 + x)^{2n}
$$

Collecting terms containing $x^{n-1}$ on the left-hand side:
- ${}^nC_0 \cdot {}^nC_1 x^{n-1}$
- ${}^nC_1 x \cdot {}^nC_2 x^{n-2}$
- $\dots$
- ${}^nC_{n-1} x^{n-1} \cdot {}^nC_n$

$$
\text{Coefficient of } x^{n-1} \text{ on LHS} = {}^nC_0 \cdot {}^nC_1 + {}^nC_1 \cdot {}^nC_2 + {}^nC_2 \cdot {}^nC_3 + \dots + {}^nC_{n-1} \cdot {}^nC_n
$$

On the right-hand side, the coefficient of $x^{n-1}$ in $(1 + x)^{2n}$ is ${}^{2n}C_{n-1}$. Using ${}^{2n}C_{n-1} = {}^{2n}C_{2n-(n-1)} = {}^{2n}C_{n+1}$, we obtain:

$$
\sum_{r=0}^{n-1} {}^nC_r \cdot {}^nC_{r+1} = {}^{2n}C_{n-1} = {}^{2n}C_{n+1} = \frac{(2n)!}{(n-1)!(n+1)!}
$$

*(Valid for $n \ge 1$.)*

---

### Example 7: Product with Suffix Difference 2

Prove that for $n \ge 2$:

$$
\sum_{r=0}^{n-2} {}^nC_r \cdot {}^nC_{r+2} = {}^{2n}C_{n-2}
$$

**Idea / Strategy:**
Here the constant difference between the suffixes is $2$. Compare the coefficient of $x^{n-2}$ in $(1 + x)^n \cdot (x + 1)^n = (1 + x)^{2n}$.

**Solution:**

From the product:

$$
\left(\sum_{r=0}^{n} {}^nC_r x^r\right)\left(\sum_{s=0}^{n} {}^nC_s x^{n-s}\right) = (1 + x)^{2n}
$$

To obtain $x^{n-2}$, we require $r + (n - s) = n - 2 \implies s = r + 2$. As $r$ runs from $0$ to $n - 2$, $s$ runs from $2$ to $n$, giving the coefficient of $x^{n-2}$ on the left-hand side as:

$$
{}^nC_0 \cdot {}^nC_2 + {}^nC_1 \cdot {}^nC_3 + \dots + {}^nC_{n-2} \cdot {}^nC_n = \sum_{r=0}^{n-2} {}^nC_r \cdot {}^nC_{r+2}
$$

On the right-hand side, the coefficient of $x^{n-2}$ in $(1 + x)^{2n}$ is ${}^{2n}C_{n-2}$.

Equating the two coefficients gives:

$$
\sum_{r=0}^{n-2} {}^nC_r \cdot {}^nC_{r+2} = {}^{2n}C_{n-2}
$$

---

### Example 8: General Constant Difference of Suffixes

Prove that for any integer $k$ with $0 \le k \le n$:

$${}^nC_0 \cdot {}^nC_k + {}^nC_1 \cdot {}^nC_{k+1} + {}^nC_2 \cdot {}^nC_{k+2} + \dots + {}^nC_{n-k} \cdot {}^nC_n = {}^{2n}C_{n-k} = {}^{2n}C_{n+k} = \frac{(2n)!}{(n-k)!(n+k)!}$$

**Idea / Strategy:**
Generalize the previous examples by comparing the coefficient of $x^{n-k}$ in $(1 + x)^n \cdot (x + 1)^n = (1 + x)^{2n}$.

**Solution:**

In the identity:

$$\left({}^nC_0 + {}^nC_1 x + \dots + {}^nC_n x^n\right)\left({}^nC_0 x^n + {}^nC_1 x^{n-1} + \dots + {}^nC_n\right) = (1 + x)^{2n}$$

The term ${}^nC_r x^r$ from the first factor multiplies ${}^nC_{k+r} x^{n-(k+r)}$ from the second factor to give:

$${}^nC_r \cdot {}^nC_{k+r} \cdot x^{r + n - k - r} = {}^nC_r \cdot {}^nC_{k+r} \cdot x^{n-k}$$

Summing over $r = 0, 1, \dots, n - k$ gives the total coefficient of $x^{n-k}$ on the left-hand side:

$$
\sum_{r=0}^{n-k} {}^nC_r \cdot {}^nC_{k+r}
$$

On the right-hand side, the coefficient of $x^{n-k}$ in $(1 + x)^{2n}$ is ${}^{2n}C_{n-k}$. By symmetry, ${}^{2n}C_{n-k} = {}^{2n}C_{2n-(n-k)} = {}^{2n}C_{n+k}$, and in factorial form:

$$
{}^{2n}C_{n-k} = \frac{(2n)!}{(n-k)!(2n - (n-k))!} = \frac{(2n)!}{(n-k)!(n+k)!}
$$

---

## Advanced Techniques: Nested Binomials, Linear Factors, and Differentiation

In JEE Advanced problems, products of binomial coefficients often appear with twists:
1. **Varying upper indices** with alternating signs (e.g., ${}^{2n}C_n, {}^{2n-2}C_n, {}^{2n-4}C_n, \dots$), where one binomial expansion is nested *inside* another.
2. **Products of many linear factors**, such as $(x - 1)(x - 2)\cdots(x - 100)$, where comparing coefficients connects directly to sums of pairwise products.
3. **Weighted products** like $\sum k ({}^{2n}C_k)^2$, where we first **differentiate** $(1 + x)^{2n}$ to bring down the factor $k$, and *then* multiply by $(x + 1)^{2n}$.

---

### Example 9: Alternating Sum with Varying Upper Index

Prove that:

$${}^nC_0 \cdot {}^{2n}C_n - {}^nC_1 \cdot {}^{2n-2}C_n + {}^nC_2 \cdot {}^{2n-4}C_n - \dots = 2^n$$

*(where ${}^mC_n = 0$ whenever $m < n$).*

**Idea / Strategy:**
Notice that ${}^{2n}C_n$, ${}^{2n-2}C_n$, ${}^{2n-4}C_n$ are all coefficients of $x^n$ in $(1+x)^{2n}$, $(1+x)^{2n-2}$, $(1+x)^{2n-4}$, respectively! Factor out the "coefficient of $x^n$" operator to collapse the outer sum into a single binomial of the form $((1+x)^2 - 1)^n$.

**Solution:**

Write each term as the coefficient of $x^n$ in an appropriate power of $(1 + x)$:
- ${}^{2n}C_n = \text{Coeff. of } x^n \text{ in } (1 + x)^{2n}$
- ${}^{2n-2}C_n = \text{Coeff. of } x^n \text{ in } (1 + x)^{2n-2}$
- ${}^{2n-4}C_n = \text{Coeff. of } x^n \text{ in } (1 + x)^{2n-4}$

Thus, the given series equals the coefficient of $x^n$ in:

$${}^nC_0 (1 + x)^{2n} - {}^nC_1 (1 + x)^{2n-2} + {}^nC_2 (1 + x)^{2n-4} - \dots + (-1)^n {}^nC_n (1 + x)^0$$

Let $y = (1 + x)^2$. Then this expression becomes:

$${}^nC_0 y^n - {}^nC_1 y^{n-1} + {}^nC_2 y^{n-2} - \dots + (-1)^n {}^nC_n = (y - 1)^n$$

Substitute back $y = (1 + x)^2$:

$$\left((1 + x)^2 - 1\right)^n = (1 + 2x + x^2 - 1)^n = (x^2 + 2x)^n = x^n (x + 2)^n$$

Now we simply need the coefficient of $x^n$ in $x^n (x + 2)^n$. Since $x^n$ is already factored out, this is equal to the constant term (coefficient of $x^0$) in $(x + 2)^n$, which is $2^n$.

Hence proved:

$${}^nC_0 \cdot {}^{2n}C_n - {}^nC_1 \cdot {}^{2n-2}C_n + {}^nC_2 \cdot {}^{2n-4}C_n - \dots = 2^n$$

---

### Example 10: Coefficient in a Product of 100 Linear Factors

Find the coefficient of $x^{98}$ in the expression $(x - 1)(x - 2)\cdots(x - 100)$:

(A) $1^2 + 2^2 + 3^2 + \dots + 100^2$
(B) $(1 + 2 + 3 + \dots + 100)^2 - (1^2 + 2^2 + 3^2 + \dots + 100^2)$
(C) $\frac{1}{2}\left[(1 + 2 + 3 + \dots + 100)^2 - (1^2 + 2^2 + 3^2 + \dots + 100^2)\right]$
(D) None of these

**Idea / Strategy:**
There are $100$ linear factors. To get $x^{98}$, we must pick $x$ from $98$ brackets and the constant term $(-i)$ and $(-j)$ from the remaining $2$ distinct brackets.

**Solution:**

Expanding $(x - 1)(x - 2)\cdots(x - 100)$:
- To form $x^{98}$, choose $x$ from $98$ factors and constants $-i$ and $-j$ ($1 \le i < j \le 100$) from the remaining $2$ factors.
- Each such choice contributes $(-i)(-j)x^{98} = +ij \, x^{98}$.

Therefore, the coefficient of $x^{98}$ is the sum of the products of the first $100$ natural numbers taken two at a time:

$$\text{Coefficient of } x^{98} = (1 \cdot 2 + 1 \cdot 3 + \dots + 99 \cdot 100) = \sum_{1 \le i < j \le 100} i j$$

Now use the algebraic identity:

$$\left(\sum_{k=1}^{100} k\right)^2 = \sum_{k=1}^{100} k^2 + 2 \sum_{1 \le i < j \le 100} i j$$

Solving for $\sum_{1 \le i < j \le 100} i j$:

$$\sum_{1 \le i < j \le 100} i j = \frac{1}{2}\left[(1 + 2 + 3 + \dots + 100)^2 - (1^2 + 2^2 + 3^2 + \dots + 100^2)\right]$$

Thus, the correct option is **(C)**.

---

### Example 11: Weighted Sum of Squared Binomial Coefficients via Differentiation

If

$$({}^{2n}C_1)^2 + 2({}^{2n}C_2)^2 + 3({}^{2n}C_3)^2 + \dots + 2n({}^{2n}C_{2n})^2 = 18 \cdot {}^{4n-1}C_{2n-1}$$

then find the value of $n$.

**Idea / Strategy:**
The presence of the multiplier $k$ in front of $({}^{2n}C_k)^2$ signals **differentiation**. Differentiate $(1 + x)^{2n}$ to generate the coefficients $k \cdot {}^{2n}C_k$, then multiply by $(x + 1)^{2n}$ and compare the coefficient of $x^{2n-1}$.

**Solution:**

Start with the standard expansion for $(1 + x)^{2n}$:

$$(1 + x)^{2n} = {}^{2n}C_0 + {}^{2n}C_1 x + {}^{2n}C_2 x^2 + \dots + {}^{2n}C_{2n} x^{2n}$$

Differentiate both sides with respect to $x$:

$$2n(1 + x)^{2n-1} = {}^{2n}C_1 + 2 \cdot {}^{2n}C_2 x + 3 \cdot {}^{2n}C_3 x^2 + \dots + 2n \cdot {}^{2n}C_{2n} x^{2n-1} \quad \text{--- (1)}$$

Now write $(x + 1)^{2n}$ in descending powers of $x$:

$$(x + 1)^{2n} = {}^{2n}C_0 x^{2n} + {}^{2n}C_1 x^{2n-1} + {}^{2n}C_2 x^{2n-2} + \dots + {}^{2n}C_{2n} \quad \text{--- (2)}$$

Multiply equations (1) and (2):

$$\left({}^{2n}C_1 + 2 \cdot {}^{2n}C_2 x + \dots + 2n \cdot {}^{2n}C_{2n} x^{2n-1}\right)\left({}^{2n}C_0 x^{2n} + {}^{2n}C_1 x^{2n-1} + \dots + {}^{2n}C_{2n}\right) = 2n(1 + x)^{4n-1}$$

Compare the coefficient of $x^{2n-1}$ on both sides:
- On the LHS, ${}^{2n}C_1$ pairs with ${}^{2n}C_1 x^{2n-1}$, $2 \cdot {}^{2n}C_2 x$ pairs with ${}^{2n}C_2 x^{2n-2}$, $\dots$, and $2n \cdot {}^{2n}C_{2n} x^{2n-1}$ pairs with ${}^{2n}C_{2n}$:

$$\text{Coefficient of } x^{2n-1} \text{ on LHS} = ({}^{2n}C_1)^2 + 2({}^{2n}C_2)^2 + 3({}^{2n}C_3)^2 + \dots + 2n({}^{2n}C_{2n})^2$$

- On the RHS, the coefficient of $x^{2n-1}$ in $2n(1 + x)^{4n-1}$ is $2n \cdot {}^{4n-1}C_{2n-1}$.

Equating this to the given expression:

$$2n \cdot {}^{4n-1}C_{2n-1} = 18 \cdot {}^{4n-1}C_{2n-1}$$

Since ${}^{4n-1}C_{2n-1} \neq 0$, we can divide both sides by it:

$$2n = 18 \implies n = 9$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| **Vandermonde's Identity (General)** | $\sum_{k=0}^{r} {}^mC_{r-k} \cdot {}^nC_k = {}^{m+n}C_r$ | $m, n \in \mathbb{N}$; $0 \le r \le m + n$ |
| **Constant Sum $= n$** | $\sum_{r=0}^{n} {}^nC_r \cdot {}^nC_{n-r} = {}^{2n}C_n$ | $n \in \mathbb{N}$ |
| **Constant Sum $= n - 1$** | $\sum_{r=0}^{n-1} {}^nC_r \cdot {}^nC_{n-1-r} = {}^{2n}C_{n-1}$ | $n \in \mathbb{N}, n \ge 1$ |
| **Sum of Squares (Difference $= 0$)** | $\sum_{r=0}^{n} ({}^nC_r)^2 = {}^{2n}C_n = \frac{(2n)!}{(n!)^2}$ | $n \in \mathbb{N}$ |
| **Constant Difference $= 1$** | $\sum_{r=0}^{n-1} {}^nC_r \cdot {}^nC_{r+1} = {}^{2n}C_{n-1} = {}^{2n}C_{n+1}$ | $n \in \mathbb{N}, n \ge 1$ |
| **Constant Difference $= k$** | $\sum_{r=0}^{n-k} {}^nC_r \cdot {}^nC_{k+r} = {}^{2n}C_{n-k} = \frac{(2n)!}{(n-k)!(n+k)!}$ | $n \in \mathbb{N}$; $0 \le k \le n$ |
| **Weighted Sum of Squares** | $\sum_{k=1}^{2n} k ({}^{2n}C_k)^2 = 2n \cdot {}^{4n-1}C_{2n-1}$ | $n \in \mathbb{N}, n \ge 1$ |

---

## Common Mistakes and JEE Traps

1. **Confusing Constant Sum with Constant Difference:**
   - **Wrong:** Trying to find $\sum_{r=0}^{n-1} {}^nC_r \cdot {}^nC_{r+1}$ by comparing coefficients in $(1+x)^n (1+x)^n$.
   - **Right:** When the difference of suffixes is constant, you MUST reverse one expansion to $(x + 1)^n$ so that $x^r \cdot x^{n-(r+1)} = x^{n-1}$ keeps the exponent constant.

2. **Forgetting the Symmetry Identity ${}^{m+n}C_r = {}^{m+n}C_{m+n-r}$:**
   - **Wrong:** Thinking $\sum_{k=0}^{10} {}^{20}C_{10-k} {}^{15}C_k$ cannot equal ${}^{35}C_{25}$ because $10 + 0 = 10 \neq 25$.
   - **Right:** The identity gives ${}^{35}C_{10}$, which is equal to ${}^{35}C_{35-10} = {}^{35}C_{25}$. Always check complementary indices in JEE options!

3. **Sign Errors in Products of Linear Factors:**
   - **Wrong:** Writing the coefficient of $x^{98}$ in $(x-1)(x-2)\cdots(x-100)$ as $-\sum_{1 \le i < j \le 100} ij$.
   - **Right:** Picking two constants $(-i)$ and $(-j)$ multiplies two minus signs: $(-i)(-j) = +ij$, so the coefficient of $x^{98}$ is **positive**.

4. **Misapplying ${}^mC_r$ When $m < r$ in Alternating Sums:**
   - **Wrong:** Stopping at $k = n$ without realizing terms with $2n - 2k < n$ vanish.
   - **Right:** In ${}^nC_0 \cdot {}^{2n}C_n - {}^nC_1 \cdot {}^{2n-2}C_n + \dots$, terms automatically become $0$ once the upper index drops below $n$, which is why the full binomial $((1+x)^2 - 1)^n$ captures the exact finite sum.

---

## Quick Check (Try It Yourself)

**Question 1:** Find the value of $\sum_{r=0}^{12} ({}^{12}C_r)^2$.

<details>
<summary>Show Answer & Explanation</summary>

Using the sum of squares identity $\sum_{r=0}^{n} ({}^nC_r)^2 = {}^{2n}C_n$ with $n = 12$:

$$\sum_{r=0}^{12} ({}^{12}C_r)^2 = {}^{24}C_{12} = \frac{24!}{(12!)^2}$$

</details>

**Question 2:** Evaluate $\sum_{k=0}^{7} {}^{10}C_{7-k} \cdot {}^8C_k$.

<details>
<summary>Show Answer & Explanation</summary>

The upper indices are $m = 10$ and $n = 8$, and the suffixes sum to $(7 - k) + k = 7$. By Vandermonde's identity:

$$\sum_{k=0}^{7} {}^{10}C_{7-k} \cdot {}^8C_k = {}^{10+8}C_7 = {}^{18}C_7 = {}^{18}C_{11}$$

</details>

**Question 3:** Find the value of ${}^5C_0 \cdot {}^{10}C_5 - {}^5C_1 \cdot {}^8C_5 + {}^5C_2 \cdot {}^6C_5$.

<details>
<summary>Show Answer & Explanation</summary>

Note that ${}^4C_5 = {}^2C_5 = {}^0C_5 = 0$, so this is the full alternating sum from Illustration 34 with $n = 5$:

$$\text{Coefficient of } x^5 \text{ in } \left((1+x)^2 - 1\right)^5 = \text{Coefficient of } x^5 \text{ in } (x^2 + 2x)^5 = 2^5 = 32$$

</details>

