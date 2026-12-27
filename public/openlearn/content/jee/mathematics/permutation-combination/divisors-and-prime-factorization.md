# Divisors and Prime Factorization Counting

## Introduction

When you need to count all the positive divisors of a large number like $38808$, listing them one by one is slow and error-prone. Prime factorization turns this number-theory task into a clean **Permutations and Combinations** problem. By breaking a number $N$ into its prime building blocks, every divisor corresponds to a specific choice of exponents for each prime.

Think of it like building an outfit from separate drawers: if you have choices for shirts, pants, and shoes, the **Multiplication Principle** gives the total combinations by multiplying the number of choices in each drawer. Similarly, each distinct prime factor acts like a drawer of available powers, and choosing one power from each drawer builds a unique divisor.

**Prerequisites:**
- **Multiplication Principle (Fundamental Principle of Counting):** If one event can occur in $m$ ways and a second independent event can occur in $n$ ways, both occur in $m \times n$ ways.
- **Non-negative Integral Solutions:** The number of non-negative integral solutions to $x_1 + x_2 + \dots + x_r = n$ is $\binom{n + r - 1}{r - 1}$.

## Number Types: Prime, Composite, Coprime, and Twin Primes

Before counting divisors, we need clear definitions of the building blocks of integers:

| Term | Definition | Key Notes & Examples |
| :--- | :--- | :--- |
| **Prime Number** | A natural number (other than $1$) that has **exactly two** positive divisors ($1$ and itself). | The system of prime numbers begins with $2$. All primes except $2$ are odd. |
| **Composite Number** | A natural number having **more than two** positive divisors. | $2$ is the only even number that is not composite. |
| **Number $1$** | Neither prime nor composite. | $1$ is coprime with every other natural number. |
| **Coprime (Relatively Prime)** | Two natural numbers whose Highest Common Factor ($\text{HCF}$) is $1$. | Neither number needs to be prime; both can be composite, e.g., $4$ and $25$. |
| **Twin Prime Numbers** | Two prime numbers whose non-negative difference is $2$. | Examples: $5$ and $7$, or $17$ and $19$. |
| **Proper Divisors** | All positive divisors of a number $N$ **except** the number $N$ itself. | Includes $1$, excludes $N$. |

### Example 1: Classifying Primes, Composites, and Coprime Pairs

Determine which of the following statements are true, and justify each using the definitions above:
1. $2$ is the smallest composite number.
2. $4$ and $25$ are coprime.
3. $17$ and $19$ form a twin prime pair.

**Idea / Strategy:** Check the exact number of divisors for prime/composite classification, compute the $\text{HCF}$ for coprimality, and check the difference for twin primes.

**Solution:**
1. **False.** The divisors of $2$ are $1$ and $2$ (exactly two divisors), so $2$ is a **prime** number. It is the only even number that is not composite.
2. **True.** Both $4 = 2^2$ and $25 = 5^2$ are composite, but they share no common prime factor, so $\text{HCF}(4, 25) = 1$. Therefore, they are coprime.
3. **True.** Both $17$ and $19$ are prime numbers, and their non-negative difference is $19 - 17 = 2$.

## Prime Factorization and Total Number of Positive Divisors

Let $N$ be a natural number expressed in its prime-factorized form:

![Factor tree showing the prime decomposition of 864 into twos and threes](assets/prime-decomposition-864-svg.webp)
*Figure: Prime decomposition breaks a composite number down into a unique product of prime powers, which determines all of its divisors.*

$$
N = p^a \times q^b \times r^c \times \dots
$$

where $p, q, r, \dots$ are **distinct prime numbers** and $a, b, c, \dots$ are **natural numbers** (positive integers).

**Intuition & Proof:**
Any positive divisor $d$ of $N$ can only contain the primes $p, q, r, \dots$ with exponents that do not exceed $a, b, c, \dots$:

$$
d = p^{\alpha} \times q^{\beta} \times r^{\gamma} \times \dots
$$

where:
- $\alpha$ can be chosen from $\{0, 1, 2, \dots, a\}$ in $(a + 1)$ ways,
- $\beta$ can be chosen from $\{0, 1, 2, \dots, b\}$ in $(b + 1)$ ways,
- $\gamma$ can be chosen from $\{0, 1, 2, \dots, c\}$ in $(c + 1)$ ways, and so on.

By the **Multiplication Principle**, the total number of positive divisors of $N$ (including $1$ and $N$) is:

$$
\text{Total Positive Divisors} = (a + 1)(b + 1)(c + 1)\dots
$$

Since **proper divisors** exclude the number $N$ itself (which corresponds to choosing $\alpha = a, \beta = b, \gamma = c, \dots$), we subtract $1$:

$$
\text{Number of Proper Divisors} = (a + 1)(b + 1)(c + 1)\dots - 1
$$

### Example 2: Number of Proper Divisors of 38808

Find the number of proper divisors of $38808$.

**Idea / Strategy:** Factorize $38808$ into distinct prime powers, apply $(a+1)(b+1)(c+1)\dots$ to find all positive divisors, and subtract $1$ to exclude $38808$ itself.

**Solution:**
First, find the prime factorization of $38808$:

$$
38808 = 8 \times 4851 = 2^3 \times 9 \times 539 = 2^3 \times 3^2 \times 49 \times 11 = 2^3 \times 3^2 \times 7^2 \times 11^1
$$

Here, the exponents are $a = 3$, $b = 2$, $c = 2$, and $d = 1$.

The total number of positive divisors (including $1$ and $38808$) is:

$$
(3 + 1)(2 + 1)(2 + 1)(1 + 1) = 4 \times 3 \times 3 \times 2 = 72
$$

Excluding $38808$ itself, the number of proper divisors is:

$$
72 - 1 = 71
$$

## Sum of Positive Divisors and Sum of Proper Divisors

**Intuition & Proof:**
Consider the product of geometric sums formed by all possible powers of each prime factor of $N = p^a q^b r^c \dots$:

$$
S = (p^0 + p^1 + p^2 + \dots + p^a)(q^0 + q^1 + q^2 + \dots + q^b)(r^0 + r^1 + r^2 + \dots + r^c)\dots
$$

When you expand this product using the distributive law, every term has the exact form $p^{\alpha} q^{\beta} r^{\gamma} \dots$ with $0 \le \alpha \le a$, $0 \le \beta \le b$, $0 \le \gamma \le c$, and each divisor appears **exactly once**. Therefore, $S$ equals the sum of all positive divisors of $N$.

To find the **sum of proper divisors**, subtract $N$ from $S$:

$$
\text{Sum of Proper Divisors} = S - N
$$

### Example 3: Sum of Proper Divisors of 38808

Find the sum of all proper divisors of $38808$.

**Idea / Strategy:** Use the prime factorization $38808 = 2^3 \times 3^2 \times 7^2 \times 11^1$ from Example 2, compute the sum of all positive divisors by multiplying each prime's power sum, and subtract $38808$.

**Solution:**
The sum of all positive divisors of $38808$ is:

$$
S = (2^0 + 2^1 + 2^2 + 2^3)(3^0 + 3^1 + 3^2)(7^0 + 7^1 + 7^2)(11^0 + 11^1)
$$

Evaluate each bracket:
- $2^0 + 2^1 + 2^2 + 2^3 = 1 + 2 + 4 + 8 = 15$
- $3^0 + 3^1 + 3^2 = 1 + 3 + 9 = 13$
- $7^0 + 7^1 + 7^2 = 1 + 7 + 49 = 57$
- $11^0 + 11^1 = 1 + 11 = 12$

Multiply them together:

$$
S = 15 \times 13 \times 57 \times 12 = 195 \times 57 \times 12 = 11115 \times 12 = 133380
$$

Subtract $38808$ to get the sum of proper divisors:

$$
\text{Sum of Proper Divisors} = 133380 - 38808 = 94572
$$

## Resolving N as a Product of Two Positive Factors

Every positive divisor $d$ of $N$ pairs with a complementary divisor $\frac{N}{d}$ such that $d \times \frac{N}{d} = N$. When we resolve $N$ as a product of two positive factors, order does not matter ($2 \times 18$ is the same factorization as $18 \times 2$).

![Hasse diagram of the divisibility lattice of all positive divisors of 60](assets/divisibility-lattice-60-svg.webp)
*Figure: Divisibility lattice of 60 showing all positive divisors ordered from 1 at the bottom to 60 at the top.*

Let $T = (a + 1)(b + 1)(c + 1)\dots$ be the total number of positive divisors of $N$.

**Case 1: $N$ is NOT a perfect square**
No divisor equals $\sqrt{N}$, so every divisor $d$ pairs with a distinct divisor $\frac{N}{d} \neq d$. Thus, the $T$ divisors form $\frac{T}{2}$ unordered pairs:

$$
\text{Ways (not a perfect square)} = \frac{1}{2}(a + 1)(b + 1)(c + 1)\dots
$$

**Case 2: $N$ IS a perfect square**
All exponents $a, b, c, \dots$ are even, so $T$ is odd. One divisor is $\sqrt{N}$, which pairs with itself ($\sqrt{N} \times \sqrt{N} = N$). The remaining $(T - 1)$ divisors pair up into $\frac{T - 1}{2}$ distinct pairs. Adding the pair $(\sqrt{N}, \sqrt{N})$ gives:

$$
\frac{T - 1}{2} + 1 = \frac{T + 1}{2} = \frac{1}{2}\left[(a + 1)(b + 1)(c + 1)\dots + 1\right]
$$

### Example 4: Resolving 360 and 36 as a Product of Two Positive Factors

Find the number of ways in which:
1. $360$ can be resolved as a product of two positive factors.
2. $36$ can be resolved as a product of two positive factors.

**Idea / Strategy:** Check whether each number is a perfect square by looking at the parity of its prime exponents, then apply the corresponding half-count formula.

**Solution:**
1. For $360 = 2^3 \times 3^2 \times 5^1$, the exponents $3$ and $1$ are odd, so $360$ is **not** a perfect square.
   Total divisors: $T = (3 + 1)(2 + 1)(1 + 1) = 4 \times 3 \times 2 = 24$.
   Number of ways to resolve $360$ into two positive factors:

   

$$
\frac{1}{2}(24) = 12
$$

2. For $36 = 2^2 \times 3^2$, all exponents are even, so $36$ **is** a perfect square.
   Total divisors: $T = (2 + 1)(2 + 1) = 3 \times 3 = 9$.
   Number of ways to resolve $36$ into two positive factors:

   

$$
\frac{1}{2}(9 + 1) = 5
$$

   (Check: $1 \times 36$, $2 \times 18$, $3 \times 12$, $4 \times 9$, and $6 \times 6$.)

## Resolving Composite N into Two Coprime Factors

Suppose we want to write a composite number $N = p^a q^b r^c \dots$ (with $n$ distinct prime factors) as a product $A \times B = N$ such that $\text{HCF}(A, B) = 1$.

**Intuition & Proof:**
For $A$ and $B$ to be coprime, they cannot share any prime factor. Therefore, for each of the $n$ distinct prime powers ($p^a, q^b, r^c, \dots$), the **entire** prime power must be assigned either to $A$ or to $B$ it cannot be split between them.

- There are $2$ choices for each of the $n$ distinct prime powers, giving $2^n$ ordered pairs $(A, B)$.
- Since order does not matter when resolving $N$ into two factors ($A \times B$ and $B \times A$ are the same resolution), we divide by $2$:

$$
\text{Ways to resolve } N \text{ into two coprime factors} = \frac{2^n}{2} = 2^{n - 1}
$$

### Example 5: Coprime Factorizations of 38808

In how many ways can $38808$ be resolved into two factors that are relatively prime to each other?

**Idea / Strategy:** Count the number of distinct prime factors $n$ in $38808$, then apply $2^{n - 1}$.

**Solution:**
From Example 2, $38808 = 2^3 \times 3^2 \times 7^2 \times 11^1$.

The distinct prime factors are $2, 3, 7,$ and $11$, so $n = 4$.

The number of ways to resolve $38808$ into two coprime factors is:

$$
2^{4 - 1} = 2^3 = 8
$$

## Positive Integral Solutions of Product Equations ($xyz = N$)

What if we want **ordered** positive integer solutions to an equation like $xyz = N$? Unlike unordered factorizations, $(2, 180, 1)$ and $(180, 2, 1)$ are counted as different solutions.

**Intuition & Proof:**
Write $N = p_1^{e_1} p_2^{e_2} \dots p_k^{e_k}$ and express each variable in terms of the same primes:

$$
x = p_1^{a_1} p_2^{a_2} \dots p_k^{a_k}, \quad y = p_1^{b_1} p_2^{b_2} \dots p_k^{b_k}, \quad z = p_1^{c_1} p_2^{c_2} \dots p_k^{c_k}
$$

where all exponents $a_i, b_i, c_i$ are non-negative integers. Comparing powers of each prime $p_i$ on both sides of $xyz = N$ gives independent equations:

$$
a_i + b_i + c_i = e_i \quad \text{for each } i = 1, 2, \dots, k
$$

Each equation has $\binom{e_i + 3 - 1}{3 - 1} = \binom{e_i + 2}{2}$ non-negative integral solutions. By the Multiplication Principle, the total number of positive integral solutions $(x, y, z)$ is the product of the counts for each prime.

### Example 6: Positive Integral Solutions of xyz = 360

Find the number of solutions of the equation $xyz = 360$ when $x, y, z \in \mathbb{N}$ (positive integers).

**Idea / Strategy:** Factorize $360$ into primes, express $x, y, z$ in terms of those primes, and count the non-negative integral solutions for each prime's exponent sum independently.

**Solution:**
Factorize $360$:

$$
360 = 2^3 \times 3^2 \times 5^1
$$

Let:
- $x = 2^{a_1} 3^{a_2} 5^{a_3}$ where $0 \le a_1 \le 3$, $0 \le a_2 \le 2$, $0 \le a_3 \le 1$
- $y = 2^{b_1} 3^{b_2} 5^{b_3}$ where $0 \le b_1 \le 3$, $0 \le b_2 \le 2$, $0 \le b_3 \le 1$
- $z = 2^{c_1} 3^{c_2} 5^{c_3}$ where $0 \le c_1 \le 3$, $0 \le c_2 \le 2$, $0 \le c_3 \le 1$

Then $xyz = 2^{a_1 + b_1 + c_1} \times 3^{a_2 + b_2 + c_2} \times 5^{a_3 + b_3 + c_3} = 2^3 \times 3^2 \times 5^1$.

Equating exponents for each prime:
1. $a_1 + b_1 + c_1 = 3 \implies \binom{3 + 3 - 1}{3 - 1} = \binom{5}{2} = 10$ ways
2. $a_2 + b_2 + c_2 = 2 \implies \binom{2 + 3 - 1}{3 - 1} = \binom{4}{2} = 6$ ways
3. $a_3 + b_3 + c_3 = 1 \implies \binom{1 + 3 - 1}{3 - 1} = \binom{3}{2} = 3$ ways

By the Multiplication Principle, the total number of positive integral solutions is:

$$
10 \times 6 \times 3 = 180
$$

### Example 7: All Integral Solutions of xyz = 360

Find the number of solutions of the equation $xyz = 360$ when $x, y, z \in \mathbb{I}$ (all integers, positive or negative).

**Idea / Strategy:** First count the positive integral solutions ($180$ from Example 6). Then account for valid sign assignments so that the product $xyz$ remains positive.

**Solution:**
Since $xyz = 360 > 0$, none of $x, y, z$ can be $0$, and there are two valid sign cases:
- **Case A (all three positive):** $180$ solutions.
- **Case B (one positive and two negative):** We can choose which $2$ of the $3$ variables are negative in $\binom{3}{2} = 3$ ways, and assign magnitudes in $180$ ways, giving $\binom{3}{2} \times 180 = 540$ solutions.

Total integral solutions:

$$
180 + 540 = 720
$$

## Quick Formula Summary

| Concept | Formula | Condition/Domain |
| :--- | :--- | :--- |
| Total positive divisors of $N$ | $(a + 1)(b + 1)(c + 1)\dots$ | $N = p^a q^b r^c \dots$; $p, q, r$ distinct primes; $a, b, c \in \mathbb{N}$ |
| Number of proper divisors of $N$ | $(a + 1)(b + 1)(c + 1)\dots - 1$ | Excludes $N$ itself |
| Sum of all positive divisors of $N$ | $(p^0 + \dots + p^a)(q^0 + \dots + q^b)(r^0 + \dots + r^c)\dots$ | $N = p^a q^b r^c \dots$ |
| Sum of proper divisors of $N$ | $(p^0 + \dots + p^a)(q^0 + \dots + q^b)\dots - N$ | Excludes $N$ itself |
| Ways to resolve $N$ into two positive factors | $\frac{1}{2}(a + 1)(b + 1)(c + 1)\dots$ | $N$ is **not** a perfect square |
| Ways to resolve $N$ into two positive factors | $\frac{1}{2}\left[(a + 1)(b + 1)(c + 1)\dots + 1\right]$ | $N$ **is** a perfect square |
| Ways to resolve composite $N$ into two coprime factors | $2^{n - 1}$ | $n$ = number of distinct prime factors in $N$ |

## Common Mistakes and JEE Traps

1. **Forgetting to subtract $1$ (or $N$) for proper divisors:**
   - **Wrong:** Saying $38808$ has $72$ proper divisors or sum $133380$.
   - **Right:** Proper divisors exclude $N$ itself, so subtract $1$ from the count ($72 - 1 = 71$) and subtract $N$ from the sum ($133380 - 38808 = 94572$).

2. **Dividing an odd divisor count by $2$ for a perfect square:**
   - **Wrong:** Computing $\frac{T}{2}$ when $N$ is a perfect square (which gives a half-integer!).
   - **Right:** Add $1$ before dividing by $2$, i.e., $\frac{T + 1}{2}$, because $\sqrt{N} \times \sqrt{N}$ pairs with itself.

3. **Assuming coprime numbers must be prime:**
   - **Wrong:** Thinking two composite numbers cannot be coprime.
   - **Right:** Coprime only means $\text{HCF} = 1$. For example, $4$ and $25$ are both composite yet coprime, and $1$ is coprime with every natural number.

4. **Confusing ordered solutions $(x, y, z)$ with unordered factorizations:**
   - **Wrong:** Dividing by $3!$ when solving $xyz = 360$ for $x, y, z \in \mathbb{N}$.
   - **Right:** In equations like $xyz = 360$, $(x, y, z)$ is an ordered tuple, so permutations of distinct values are distinct solutions ($180$ total).

## Quick Check (Try It Yourself)

**Question 1:** How many proper divisors does $720$ have?

<details>
<summary>Show Answer & Explanation</summary>

Factorize $720$:

$$720 = 16 \times 9 \times 5 = 2^4 \times 3^2 \times 5^1$$

Total positive divisors:

$$(4 + 1)(2 + 1)(1 + 1) = 5 \times 3 \times 2 = 30$$

Subtract $1$ to exclude $720$ itself:

$$\text{Proper divisors} = 30 - 1 = 29$$

</details>

**Question 2:** In how many ways can $1800$ be resolved into two factors that are coprime to each other?

<details>
<summary>Show Answer & Explanation</summary>

Factorize $1800$:

$$1800 = 8 \times 9 \times 25 = 2^3 \times 3^2 \times 5^2$$

The number of distinct prime factors is $n = 3$ (the primes $2, 3,$ and $5$).

Number of ways to resolve $1800$ into two coprime factors:

$$
2^{n - 1} = 2^{3 - 1} = 2^2 = 4
$$

</details>

**Question 3:** Find the number of positive integral solutions to $xy = 144$.

<details>
<summary>Show Answer & Explanation</summary>

Factorize $144$:

$$
144 = 16 \times 9 = 2^4 \times 3^2
$$

Since $xy = 144$ asks for ordered pairs $(x, y)$ of positive integers, every positive divisor $x$ of $144$ uniquely determines $y = \frac{144}{x}$.

Therefore, the number of positive integral solutions equals the total number of positive divisors of $144$:

$$
(4 + 1)(2 + 1) = 5 \times 3 = 15
$$

</details>

