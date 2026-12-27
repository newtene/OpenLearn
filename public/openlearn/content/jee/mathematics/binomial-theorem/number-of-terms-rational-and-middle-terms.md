# Number of Terms, Rational Terms, and Middle Terms

## Introduction

When you expand a binomial like $(x + y)^n$ for a large power $n$, writing out every single term is slow and unnecessary. In JEE Main and Advanced, questions rarely ask for the full expansion. Instead, they test whether you can **count** how many distinct terms survive after simplification, **filter** for terms with specific properties (such as rational terms), or **pinpoint** the exact center of the expansion.

![Pascal's triangle showing rows 0 through 5 with binomial coefficients](assets/pascals-triangle.webp)
*Figure: Pascal's Triangle (rows 0 to 5) illustrates the symmetry of binomial coefficients and why the largest coefficient sits at the middle term(s).*

Think of a binomial expansion like a symmetrical bridge of numbers. Every row of Pascal's Triangle starts and ends with $1$, grows toward the center, and mirrors itself on both sides. Because of this symmetry, the middle of the expansion holds the largest binomial coefficient, and combining two symmetric expansions like $(x + a)^n$ and $(x - a)^n$ causes half the terms to cancel out cleanly.

**Prerequisites:** You should be familiar with the general binomial expansion for $n \in \mathbb{N}$:

$$
(x + y)^n = \sum_{r=0}^{n} {}^nC_r x^{n-r} y^r
$$

and the general term formula:

$$
T_{r+1} = {}^nC_r x^{n-r} y^r, \quad 0 \le r \le n
$$

where $r$ is a whole number ($r \in \{0, 1, 2, \dots, n\}$).

---

## Number of Terms in Binomial and Trinomial Expansions

### 1. Standard Binomial Expansion $(x + a)^n$

In the expansion of $(x + a)^n$ where $n \in \mathbb{N}$, the index $r$ takes every integer value from $0$ to $n$. Since there are $n - 0 + 1 = n + 1$ possible values of $r$, the expansion of $(x + a)^n$ always has **$n + 1$ terms** (assuming $x$ and $a$ are distinct variables or non-like terms).

For example, $(1 + x)^{10}$ has $10 + 1 = 11$ terms.

### 2. Sum and Difference of Binomials: $(x + a)^n \pm (x - a)^n$

When we add or subtract $(x + a)^n$ and $(x - a)^n$, the terms either double up or cancel out depending on the parity of $r$ (even or odd).

**Step-by-Step Derivation:**

Write out both expansions:

$$
(x + a)^n = {}^nC_0 x^n + {}^nC_1 x^{n-1}a + {}^nC_2 x^{n-2}a^2 + {}^nC_3 x^{n-3}a^3 + \dots + {}^nC_n a^n
$$

$$
(x - a)^n = {}^nC_0 x^n - {}^nC_1 x^{n-1}a + {}^nC_2 x^{n-2}a^2 - {}^nC_3 x^{n-3}a^3 + \dots + {}^nC_n (-a)^n
$$

- **Case A: $(x + a)^n + (x - a)^n$ (Addition)**
  All odd-indexed terms ($r = 1, 3, 5, \dots$, which correspond to $T_2, T_4, T_6, \dots$) have opposite signs and cancel out. Only the even-$r$ terms ($r = 0, 2, 4, \dots$) survive and double:
  - If **$n$ is even**, $r$ ranges from $0$ to $n$ in steps of $2$, giving $\frac{n}{2} + 1$ surviving terms. For example, $(x + 2)^{10} + (x - 2)^{10}$ has $\frac{10}{2} + 1 = 6$ terms.
  - If **$n$ is odd**, $r$ ranges from $0$ to $n - 1$ in steps of $2$, giving $\frac{n + 1}{2}$ surviving terms. For example, $(x + 2)^{11} + (x - 2)^{11}$ has $\frac{11 + 1}{2} = 6$ terms.

- **Case B: $(x + a)^n - (x - a)^n$ (Subtraction)**
  All even-indexed terms ($r = 0, 2, 4, \dots$, which correspond to $T_1, T_3, T_5, \dots$) are identical and cancel out. Only the odd-$r$ terms ($r = 1, 3, 5, \dots$) survive and double:
  - If **$n$ is even**, $r$ ranges from $1$ to $n - 1$ in steps of $2$, giving $\frac{n}{2}$ surviving terms. For example, $(x + 2)^{10} - (x - 2)^{10}$ has $\frac{10}{2} = 5$ terms.
  - If **$n$ is odd**, $r$ ranges from $1$ to $n$ in steps of $2$, giving $\frac{n + 1}{2}$ surviving terms. For example, $(x + 2)^{11} - (x - 2)^{11}$ has $\frac{11 + 1}{2} = 6$ terms.

| Expression | $n$ is Even | $n$ is Odd |
| --- | --- | --- |
| $(x + a)^n$ | $n + 1$ | $n + 1$ |
| $(x + a)^n + (x - a)^n$ | $\frac{n}{2} + 1$ | $\frac{n + 1}{2}$ |
| $(x + a)^n - (x - a)^n$ | $\frac{n}{2}$ | $\frac{n + 1}{2}$ |

### 3. Trinomial Expansion $(x + y + z)^n$

When an expression has three distinct terms, we can group two of them together and treat it as a binomial to count the total number of distinct terms.

**Step-by-Step Derivation:**

Group $(x + y)$ as the first term and $z$ as the second term:

$$
(x + y + z)^n = \{(x + y) + z\}^n = {}^nC_0 (x + y)^n + {}^nC_1 (x + y)^{n-1} z + {}^nC_2 (x + y)^{n-2} z^2 + \dots + {}^nC_n z^n
$$

Notice that every term in this sum has a different power of $z$ (from $z^0$ up to $z^n$), so no terms from different groups can combine as like terms:
- ${}^nC_0 (x + y)^n$ produces $n + 1$ distinct terms.
- ${}^nC_1 (x + y)^{n-1} z$ produces $n$ distinct terms.
- ${}^nC_2 (x + y)^{n-2} z^2$ produces $n - 1$ distinct terms.
- $\dots$
- ${}^nC_n z^n$ produces $1$ term.

Summing these gives the sum of the first $n + 1$ natural numbers:

$$
\text{Total number of terms} = (n + 1) + n + (n - 1) + \dots + 1 = \frac{(n + 1)(n + 2)}{2}
$$

*(Alternatively, using the Multinomial Theorem, each term has the form $\frac{n!}{r!s!t!} x^r y^s z^t$ with $r + s + t = n$ and $r, s, t \ge 0$. The number of non-negative integer solutions to $r + s + t = n$ is ${}^{n + 3 - 1}C_{3 - 1} = {}^{n+2}C_2 = \frac{(n + 1)(n + 2)}{2}$.)*

### Example 1: Counting Terms in a Difference of Binomials (Easy)

Find the number of terms in the expansions of:
1. $(x + 2)^{10} - (x - 2)^{10}$
2. $(x + 2)^{11} - (x - 2)^{11}$

**Idea / Strategy:** Identify the index $n$ and check whether $n$ is even or odd. Since both expressions involve subtracting $(x - a)^n$ from $(x + a)^n$, only the odd-$r$ terms survive.

**Step-by-step Solution:**

1. For $(x + 2)^{10} - (x - 2)^{10}$:
   - Here $n = 10$, which is **even**.
   - In $(x + a)^n - (x - a)^n$ for even $n$, the number of terms is $\frac{n}{2}$.
   - Number of terms $= \frac{10}{2} = 5$. (The surviving $r$ values are $1, 3, 5, 7, 9$.)

2. For $(x + 2)^{11} - (x - 2)^{11}$:
   - Here $n = 11$, which is **odd**.
   - In $(x + a)^n - (x - a)^n$ for odd $n$, the number of terms is $\frac{n + 1}{2}$.
   - Number of terms $= \frac{11 + 1}{2} = \frac{12}{2} = 6$. (The surviving $r$ values are $1, 3, 5, 7, 9, 11$.)

### Example 2: Counting Terms in a Trinomial Expansion (Easy)

Find the number of terms in the expansion of $(x + 2y + z)^8$.

**Idea / Strategy:** Check whether the three terms inside the bracket are algebraically distinct (i.e., their products cannot merge into like terms). Here $x$, $2y$, and $z$ involve three independent variables, so the standard trinomial formula applies directly.

**Step-by-step Solution:**

1. Compare $(x + 2y + z)^8$ with $(X + Y + Z)^n$:
   - Here $n = 8$, and $X = x$, $Y = 2y$, $Z = z$ are independent.
2. Apply the trinomial term-count formula $\frac{(n + 1)(n + 2)}{2}$:

$$
\text{Number of terms} = \frac{(8 + 1)(8 + 2)}{2} = \frac{9 \times 10}{2} = 45
$$

### Example 3: Collapsing a Polynomial into a Binomial Power (JEE Level)

Find the number of terms in the expansion of $(1 + 4x + 6x^2 + 4x^3 + x^4)^{10}$.

**Idea / Strategy:** Do **not** blindly apply a multinomial formula! Notice that all terms inside the bracket are powers of the same variable $x$, so terms from a multinomial expansion would merge into like powers of $x$. Instead, look at the coefficients $1, 4, 6, 4, 1$ they are the $n = 4$ row of Pascal's Triangle.

**Step-by-step Solution:**

1. Recognize the inner polynomial as a binomial expansion:

$$
1 + 4x + 6x^2 + 4x^3 + x^4 = {}^4C_0 + {}^4C_1 x + {}^4C_2 x^2 + {}^4C_3 x^3 + {}^4C_4 x^4 = (1 + x)^4
$$

2. Substitute this back into the original expression:

$$
(1 + 4x + 6x^2 + 4x^3 + x^4)^{10} = \left[(1 + x)^4\right]^{10} = (1 + x)^{40}
$$

3. Now apply the standard binomial term-count formula for $(1 + x)^N$ with $N = 40$:

$$
\text{Number of terms} = 40 + 1 = 41
$$

---

## Rational Terms in a Binomial Expansion

When a binomial contains radicals or fractional powers, such as $\left(a^{1/p} + b^{1/q}\right)^n$, most terms in the expansion will be irrational. To find the **rational terms** (or the number/sum of rational terms), we do not expand the whole expression. Instead, we write the general term $T_{r+1}$ and enforce **divisibility conditions** on $r$.

**General Method:**
1. Write the general term $T_{r+1} = {}^nC_r (I)^{n-r} (II)^r$ for $0 \le r \le n$, where $r$ is a whole number ($r \in W$).
2. Simplify the exponents of all irrational prime bases (e.g., $3^{\frac{n-r}{p}}$ and $5^{\frac{r}{q}}$).
3. For $T_{r+1}$ to be rational, every irrational base must be raised to a **whole-number (or integer) exponent**.
4. List the valid values of $r \in \{0, 1, \dots, n\}$ satisfying each divisibility condition, and take their **intersection** (common values of $r$).

### Example 4: Sum of Rational Terms via Divisibility Conditions (Medium–JEE Level)

Find the sum of all rational terms in the expansion of $\left(3^{1/3} + 5^{1/2}\right)^9$.

**Idea / Strategy:** Write the general term $T_{r+1}$ and separate the powers of $3$ and $5$. Since $3$ and $5$ are distinct primes, $3^{\text{exponent}}$ and $5^{\text{exponent}}$ can both be rational only when both exponents are integers (here, whole numbers since $0 \le r \le 9$).

**Step-by-step Solution:**

1. Write the general term $T_{r+1}$ for $0 \le r \le 9$ ($r \in W$):

$$
T_{r+1} = {}^9C_r \left(3^{1/3}\right)^{9-r} \left(5^{1/2}\right)^r = {}^9C_r \cdot 3^{\frac{9-r}{3}} \cdot 5^{\frac{r}{2}} = {}^9C_r \cdot 3^{3 - \frac{r}{3}} \cdot 5^{\frac{r}{2}}
$$

2. Apply the rationality conditions on the exponents:
   - For $3^{3 - \frac{r}{3}}$ to be rational, $\frac{r}{3}$ must be a whole number ($\frac{r}{3} \in W$). Since $0 \le r \le 9$, the possible values are:
     

$$
r \in \{0, 3, 6, 9\}
$$

   - For $5^{\frac{r}{2}}$ to be rational, $\frac{r}{2}$ must be a whole number ($\frac{r}{2} \in W$). Since $0 \le r \le 9$, the possible values are:
     

$$
r \in \{0, 2, 4, 6, 8\}
$$

3. Find the common values of $r$ that satisfy **both** conditions simultaneously:

$$
r \in \{0, 3, 6, 9\} \cap \{0, 2, 4, 6, 8\} = \{0, 6\}
$$

4. Compute the corresponding rational terms $T_1$ (for $r = 0$) and $T_7$ (for $r = 6$):
   - For $r = 0$:
     

$$
T_1 = {}^9C_0 \left(3^{1/3}\right)^9 \left(5^{1/2}\right)^0 = 1 \times 3^3 \times 1 = 27
$$

   - For $r = 6$:
     

$$
T_7 = {}^9C_6 \left(3^{1/3}\right)^3 \left(5^{1/2}\right)^6 = {}^9C_3 \times 3^1 \times 5^3
$$

     Since ${}^9C_3 = \frac{9 \times 8 \times 7}{3 \times 2 \times 1} = 84$ and $3 \times 5^3 = 3 \times 125 = 375$:
     

$$
T_7 = 84 \times 375 = 31500
$$

5. Add the rational terms together:

$$
\text{Sum of rational terms} = T_1 + T_7 = 27 + 31500 = 31527
$$

---

## Middle Term(s) in a Binomial Expansion

The number of terms in $(x + y)^n$ is $n + 1$. Whether there is **one** exact middle term or **two** middle terms depends entirely on whether $n$ is even or odd.

**Step-by-Step Derivation:**

- **Case 1: $n$ is even ($n = 2m$)**
  - Total number of terms $= 2m + 1$, which is **odd**.
  - An odd number of terms has a single exact center at position $\frac{(2m + 1) + 1}{2} = m + 1$.
  - Substituting $m = \frac{n}{2}$, the **only middle term** is:

$$
T_{\frac{n}{2} + 1} = T_{\frac{n+2}{2}}
$$

- **Case 2: $n$ is odd ($n = 2m + 1$)**
  - Total number of terms $= 2m + 2$, which is **even**.
  - An even number of terms has two central terms at positions $m + 1$ and $m + 2$.
  - Substituting $m = \frac{n - 1}{2}$, the **two middle terms** are:

$$
T_{\frac{n + 1}{2}} \quad \text{and} \quad T_{\frac{n + 3}{2}}
$$

### Example 5: Middle Term When $n$ is Even (Easy)

Find the middle term in the expansion of $\left(1 - \frac{x^2}{2}\right)^{14}$.

**Idea / Strategy:** Here $n = 14$ is even, so there is a single middle term at $T_{\frac{n}{2} + 1} = T_8$. Remember that $T_8 = T_{7+1}$ uses $r = 7$, and keep track of the negative sign in the second term.

**Step-by-step Solution:**

1. Since $n = 14$ is even, the middle term is:

$$
T_{\frac{14}{2} + 1} = T_8
$$

2. Use the general term $T_{r+1} = {}^{14}C_r (1)^{14-r} \left(-\frac{x^2}{2}\right)^r$ with $r = 7$:

$$
T_8 = {}^{14}C_7 (1)^7 \left(-\frac{x^2}{2}\right)^7 = -{}^{14}C_7 \frac{x^{14}}{2^7}
$$

3. Evaluate ${}^{14}C_7$ and simplify the fraction:

$$
{}^{14}C_7 = \frac{14 \times 13 \times 12 \times 11 \times 10 \times 9 \times 8}{7 \times 6 \times 5 \times 4 \times 3 \times 2 \times 1} = 3432
$$

$$
T_8 = -\frac{3432}{128} x^{14} = -\frac{429}{16} x^{14}
$$

### Example 6: Middle Terms When $n$ is Odd (Medium)

Find the middle terms in the expansion of $\left(3a - \frac{a^3}{6}\right)^9$.

**Idea / Strategy:** Here $n = 9$ is odd, so there are two middle terms: $T_{\frac{9+1}{2}} = T_5$ and $T_{\frac{9+3}{2}} = T_6$. Use $r = 4$ for $T_5$ and $r = 5$ for $T_6$, carefully factoring out powers of $3$ and $2$ from $6 = 2 \times 3$ to simplify cleanly.

**Step-by-step Solution:**

1. Since $n = 9$ is odd, the two middle terms are:

$$
T_{\frac{9+1}{2}} = T_5 \quad \text{and} \quad T_{\frac{9+3}{2}} = T_6
$$

2. Calculate $T_5$ (set $r = 4$):

$$
T_5 = {}^9C_4 (3a)^{9-4} \left(-\frac{a^3}{6}\right)^4 = {}^9C_4 (3a)^5 \left(\frac{a^{12}}{6^4}\right)
$$

   Since ${}^9C_4 = \frac{9 \times 8 \times 7 \times 6}{4 \times 3 \times 2 \times 1} = 126$ and $6^4 = 3^4 \cdot 2^4$:

$$
T_5 = 126 \times \frac{3^5}{3^4 \cdot 2^4} a^{5 + 12} = \frac{126 \times 3}{16} a^{17} = \frac{63 \times 3}{8} a^{17} = \frac{189}{8} a^{17}
$$

3. Calculate $T_6$ (set $r = 5$):

$$
T_6 = {}^9C_5 (3a)^{9-5} \left(-\frac{a^3}{6}\right)^5 = -{}^9C_5 (3a)^4 \left(\frac{a^{15}}{6^5}\right)
$$

   Since ${}^9C_5 = {}^9C_4 = 126$ and $6^5 = 3^5 \cdot 2^5$:

$$
T_6 = -126 \times \frac{3^4}{3^5 \cdot 2^5} a^{4 + 15} = -\frac{126}{3 \times 32} a^{19} = -\frac{42}{32} a^{19} = -\frac{21}{16} a^{19}
$$

### Example 7: Middle Terms with Negative Powers of $x$ (Medium)

Find the middle terms in the expansion of $\left(2x^2 - \frac{1}{x}\right)^7$ ($x \ne 0$).

**Idea / Strategy:** With $n = 7$ (odd), there are two middle terms: $T_4$ and $T_5$. Pay close attention to the exponent of $(-1/x)$: an odd power of $-1$ stays negative, while an even power becomes positive.

**Step-by-step Solution:**

1. Since $n = 7$ is odd, the middle terms are:

$$
T_{\frac{7+1}{2}} = T_4 \quad \text{and} \quad T_{\frac{7+3}{2}} = T_5
$$

2. Calculate $T_4$ (set $r = 3$):

$$
T_4 = {}^7C_3 (2x^2)^{7-3} \left(-\frac{1}{x}\right)^3 = {}^7C_3 (2x^2)^4 \left(-\frac{1}{x^3}\right) = -{}^7C_3 \cdot 16 x^{8 - 3} = -{}^7C_3 (16) x^5
$$

   Since ${}^7C_3 = \frac{7 \times 6 \times 5}{3 \times 2 \times 1} = 35$:

$$
T_4 = -35 \times 16 x^5 = -560 x^5
$$

3. Calculate $T_5$ (set $r = 4$):

$$
T_5 = {}^7C_4 (2x^2)^{7-4} \left(-\frac{1}{x}\right)^4 = {}^7C_4 (2x^2)^3 \left(\frac{1}{x^4}\right) = {}^7C_4 \cdot 8 x^{6 - 4} = {}^7C_4 (8) x^2
$$

   Since ${}^7C_4 = {}^7C_3 = 35$:

$$
T_5 = 35 \times 8 x^2 = 280 x^2
$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| --- | --- | --- |
| Number of terms in $(x + a)^n$ | $n + 1$ | $n \in \mathbb{N}$; $x, a$ distinct |
| Number of terms in $(x + a)^n + (x - a)^n$ | $\frac{n}{2} + 1$ (even $n$), $\frac{n+1}{2}$ (odd $n$) | $n \in \mathbb{N}$ |
| Number of terms in $(x + a)^n - (x - a)^n$ | $\frac{n}{2}$ (even $n$), $\frac{n+1}{2}$ (odd $n$) | $n \in \mathbb{N}$ |
| Number of terms in trinomial $(x + y + z)^n$ | $\frac{(n + 1)(n + 2)}{2} = {}^{n+2}C_2$ | $x, y, z$ algebraically independent |
| Rational terms in $(a^{1/p} + b^{1/q})^n$ | Find $r \in \{0, \dots, n\}$ such that $\frac{n-r}{p}, \frac{r}{q} \in \mathbb{Z}$ | $a, b$ distinct primes (no common radical) |
| Middle term when $n$ is even | $T_{\frac{n}{2} + 1}$ | $n = 2m$, $m \in \mathbb{N}$ |
| Middle terms when $n$ is odd | $T_{\frac{n+1}{2}}$ and $T_{\frac{n+3}{2}}$ | $n = 2m + 1$, $m \in \mathbb{N} \cup \{0\}$ |

---

## Common Mistakes and JEE Traps

1. **Applying the trinomial formula when terms depend on the same variable:**
   - **Wrong:** Saying $(1 + 4x + 6x^2 + 4x^3 + x^4)^{10}$ has $\frac{(10+1)(10+2)\dots}{}$ multinomial terms.
   - **Right:** Check if the base simplifies first! Since $1 + 4x + 6x^2 + 4x^3 + x^4 = (1 + x)^4$, the expression is $(1 + x)^{40}$, which has $41$ terms.

2. **Confusing the term index $k$ in $T_k$ with $r$:**
   - **Wrong:** Writing $T_8 = {}^{14}C_8 (\dots)^8$ for the middle term of $(1 - x^2/2)^{14}$.
   - **Right:** The general term is $T_{r+1}$, so $T_8$ corresponds to $r = 7$, giving ${}^{14}C_7 (\dots)^7$.

3. **Forgetting the minus sign in $(x - y)^n$ when finding middle terms:**
   - **Wrong:** Dropping the negative sign from $\left(-\frac{x^2}{2}\right)^7$ or $\left(-\frac{1}{x}\right)^3$.
   - **Right:** Always keep the sign inside the second term $II$: odd powers of $r$ retain the negative sign, while even powers of $r$ become positive.

4. **Checking only one radical for rational terms:**
   - **Wrong:** Checking only $r/2 \in W$ in $(3^{1/3} + 5^{1/2})^9$ and concluding $r = 0, 2, 4, 6, 8$ are all rational.
   - **Right:** **Both** exponents $\frac{9-r}{3}$ and $\frac{r}{2}$ must be whole numbers simultaneously, leaving only $r = 0$ and $r = 6$.

---

## Quick Check (Try It Yourself)

1. How many terms are there in the expansion of $(x + 3)^{12} - (x - 3)^{12}$?

<details>
<summary>Show Answer & Explanation</summary>

Here $n = 12$, which is **even**. In the expansion of $(x + a)^n - (x - a)^n$ when $n$ is even, all even-indexed terms ($r = 0, 2, \dots, 12$) cancel out, leaving $\frac{n}{2}$ terms.

$$\text{Number of terms} = \frac{12}{2} = 6$$

</details>

2. Find the number of terms in the expansion of $(2x - 3y + 5z)^{10}$.

<details>
<summary>Show Answer & Explanation</summary>

Since $2x$, $-3y$, and $5z$ involve three independent variables, we apply the trinomial term-count formula with $n = 10$:

$$\text{Number of terms} = \frac{(10 + 1)(10 + 2)}{2} = \frac{11 \times 12}{2} = 66$$

</details>

3. Which term(s) are the middle term(s) in the expansion of $\left(x^2 - \frac{2}{x}\right)^{11}$? (Just identify the term position $T_k$ and the value of $r$.)

<details>
<summary>Show Answer & Explanation</summary>

Here $n = 11$ is **odd**, so there are two middle terms:

$$T_{\frac{11+1}{2}} = T_6 \quad (\text{where } r = 5)$$

and

$$T_{\frac{11+3}{2}} = T_7 \quad (\text{where } r = 6)$$

</details>

