# Divisibility, Remainders, and Integral Parts

## Introduction

Have you ever wondered how to find the remainder when $5^{99}$ is divided by $8$, or the last three digits of $17^{10}$, without a calculator? Or how to determine whether $(3\sqrt{3} + 5)^{2n+1}$ has an even or odd whole-number part for any positive integer $n$?

These problems look intimidating at first because the numbers are astronomically large or involve messy square roots. However, the **Binomial Theorem** turns them into clean, predictable algebra. Think of it like sorting a pile of coins into large bundles of $\$100$ and a handful of loose change: if you only care about the remainder when dividing by $100$, every bundle of $\$100$ vanishes from the calculation, leaving only the loose change to inspect.

**Prerequisites:**
- Familiarity with the Binomial Theorem expansion for positive integral index $n \in \mathbb{N}$:
  

$$
(x + y)^n = {}^nC_0 x^n + {}^nC_1 x^{n-1}y + {}^nC_2 x^{n-2}y^2 + \dots + {}^nC_n y^n
$$

- Understanding of integer division: for any integer $a$ and positive integer $d$, $a = dI + r$, where $I$ is an integer and the remainder $r$ satisfies $0 \le r < d$.
- Understanding of integral part $I = [x]$ and fractional part $F = \{x\}$ of a real number $x$, where $x = I + F$ with $I \in \mathbb{Z}$ and $0 \le F < 1$.

---

## Divisibility and Remainder Problems via Binomial Expansion

### Intuition and Method

Suppose we want to find the remainder when $a^n$ is divided by $d$. Direct computation is impossible when $n$ is large. Instead, we **rewrite the base $a$ near a multiple of the divisor $d$**:

$$
a = kd + r \quad \text{or} \quad a = kd - r
$$

where $k$ is an integer and $r$ is small (ideally $r = 1$ or $r = -1$).

When we expand $(kd \pm r)^n$ using the Binomial Theorem:

$$
(kd \pm r)^n = {}^nC_0 (kd)^n \pm {}^nC_1 (kd)^{n-1}r + {}^nC_2 (kd)^{n-2}r^2 + \dots + {}^nC_{n-1}(kd)(\pm r)^{n-1} + {}^nC_n (\pm r)^n
$$

Notice that **every term except the very last term** contains at least one factor of $kd$, which is divisible by $d$. Therefore, we can group all the first $n$ terms together as $d \times I$ (where $I$ is some integer):

$$
(kd \pm r)^n = dI + (\pm r)^n
$$

**Crucial Edge-Case Check (Negative Remainders):**
A remainder $R$ when dividing by $d$ must always satisfy $0 \le R < d$. If $(\pm r)^n$ turns out to be negative for example, $8I - 1$ we cannot say the remainder is $-1$. Instead, we borrow one multiple of $d$ from $dI$:

$$
8I - 1 = 8(I - 1) + 8 - 1 = 8(I - 1) + 7
$$

Since $I - 1$ is still an integer and $0 \le 7 < 8$, the true remainder is $7$.

---

### Example 1: Remainder of $7^{13}$ Divided by $8$

Find the remainder when $7^{13}$ is divided by $8$.

**Idea / Strategy:** Rewrite the base $7$ as $8 - 1$, which is $1$ away from a multiple of the divisor $8$, then expand binomially and adjust for the negative final term.

**Step 1: Rewrite the base and expand.**
Write $7^{13}$ as $(8 - 1)^{13}$:

$$
(8 - 1)^{13} = {}^{13}C_0 (8)^{13} - {}^{13}C_1 (8)^{12} + {}^{13}C_2 (8)^{11} - {}^{13}C_3 (8)^{10} + \dots + {}^{13}C_{12}(8) - {}^{13}C_{13}
$$

**Step 2: Factor out $8$ from the first $13$ terms.**
Every term from ${}^{13}C_0 (8)^{13}$ through ${}^{13}C_{12}(8)$ is an integer multiple of $8$. Let their sum be $8I$, where $I \in \mathbb{Z}$. The last term is $-{}^{13}C_{13} = -1$.

$$
(8 - 1)^{13} = 8I - 1
$$

**Step 3: Convert to a valid non-negative remainder.**
Since a remainder cannot be negative, rewrite $8I - 1$ as:

$$
8I - 1 = 8(I - 1) + 7
$$

Since $0 \le 7 < 8$, the remainder when $7^{13}$ is divided by $8$ is **$7$**.

---

### Example 2: Proving $2^{3n} - 1$ Is Divisible by $7$

Prove that for each $n \in \mathbb{N}$, $2^{3n} - 1$ is divisible by $7$.

**Idea / Strategy:** Group the exponent so the base becomes $2^3 = 8$, rewrite $8$ as $1 + 7$, and expand using the Binomial Theorem so the constant $1$ cancels out.

**Step 1: Rewrite the expression with base $1 + 7$.**
Using exponent laws:

$$
2^{3n} - 1 = (2^3)^n - 1 = 8^n - 1 = (1 + 7)^n - 1
$$

**Step 2: Expand $(1 + 7)^n$ using the Binomial Theorem.**
For any $n \in \mathbb{N}$:

$$
(1 + 7)^n - 1 = \left[1 + {}^nC_1(7) + {}^nC_2(7)^2 + \dots + {}^nC_n(7)^n\right] - 1
$$

**Step 3: Cancel $1$ and factor out $7$.**

$$
2^{3n} - 1 = 7\left[{}^nC_1 + {}^nC_2(7) + \dots + {}^nC_n(7)^{n-1}\right] = 7I
$$

where $I = {}^nC_1 + {}^nC_2(7) + \dots + {}^nC_n(7)^{n-1}$ is an integer.

Since $2^{3n} - 1$ is an integer multiple of $7$ (remainder $0$), **$2^{3n} - 1$ is divisible by $7$ for all $n \in \mathbb{N}$**.

---

### Example 3: Remainder When $5^{99}$ Is Divided by $8$

Find the remainder when $5^{99}$ is divided by $8$.

**Idea / Strategy:** The base $5$ is not directly $1$ away from a multiple of $8$, so check small powers of $5$: $5^2 = 25 = 24 + 1$, and $24$ is a multiple of $8$. Factor out one $5$ to make the exponent even.

**Step 1: Split off one factor of $5$ and rewrite $5^2$ near a multiple of $8$.**

$$
5^{99} = 5 \times (5^2)^{49} = 5 \times (25)^{49} = 5 \times (24 + 1)^{49}
$$

**Step 2: Expand $(24 + 1)^{49}$.**

$$
5(24 + 1)^{49} = 5\left({}^{49}C_0 (24)^{49} + {}^{49}C_1 (24)^{48} + \dots + {}^{49}C_{48}(24) + 1\right)
$$

**Step 3: Factor out $24$ from the first $49$ terms.**
Let ${}^{49}C_0 (24)^{48} + {}^{49}C_1 (24)^{47} + \dots + {}^{49}C_{48} = I$, where $I \in \mathbb{Z}$. Then:

$$
5^{99} = 5(24I + 1) = 24(5)I + 5 = 8(15I) + 5
$$

**Step 4: Read off the remainder.**
Since $15I$ is an integer and $0 \le 5 < 8$, the remainder when $5^{99}$ is divided by $8$ is **$5$**.

---

### Example 4: Fractional Part of $\frac{3^{1001}}{82}$

If $\{x\}$ denotes the fractional part of $x$, find the value of $82\left\{\frac{3^{1001}}{82}\right\}$.

**Idea / Strategy:** Notice that $3^4 = 81 = 82 - 1$. Split $3^{1001}$ into $3 \times (3^4)^{250}$, expand $(82 - 1)^{250}$, and separate the integer part from the proper fraction.

**Step 1: Rewrite $3^{1001}$ in terms of $82 - 1$.**
Since $1001 = 4 \times 250 + 1$:

$$
3^{1001} = 3 \times (3^4)^{250} = 3 \times (81)^{250} = 3(82 - 1)^{250}
$$

**Step 2: Expand $(82 - 1)^{250}$.**

$$
3(82 - 1)^{250} = 3\left[{}^{250}C_0(82)^{250} + {}^{250}C_1(82)^{249}(-1) + \dots + {}^{250}C_{249}(82)(-1)^{249} + {}^{250}C_{250}(-1)^{250}\right]
$$

Every term except the last is a multiple of $82$, and the last term is ${}^{250}C_{250}(-1)^{250} = +1$. Thus:

$$
3^{1001} = 3(82I + 1) = 82(3I) + 3
$$

**Step 3: Compute the fractional part.**
Divide by $82$:

$$
\frac{3^{1001}}{82} = 3I + \frac{3}{82}
$$

Since $3I$ is an integer and $0 < \frac{3}{82} < 1$, we have $\left\{\frac{3^{1001}}{82}\right\} = \frac{3}{82}$. Therefore:

$$
82\left\{\frac{3^{1001}}{82}\right\} = 82 \times \frac{3}{82} = 3
$$

---

## Finding the Last Digits of Large Powers

### Intuition and Method

Finding the **last two digits** of a positive integer $N$ is the exact same problem as finding the **remainder when $N$ is divided by $100$**. Similarly, finding the **last three digits** of $N$ is the same as finding the **remainder when $N$ is divided by $1000$**.

To do this with the Binomial Theorem, rewrite a power of the base so that it is $1$ away from a multiple of $10$ (such as $290 - 1$ or $40 + 1$). Why? Because any term containing $(10k)^3$ is automatically divisible by $1000$, and often even $(10k)^2$ becomes divisible by $1000$ when multiplied by its binomial coefficient!

---

### Example 5: Last Two and Last Three Digits of $(17)^{10}$

Find the last two digits (and last three digits) of the number $(17)^{10}$.

**Idea / Strategy:** Square $17$ to get $17^2 = 289$, which is $1$ less than $290$ (a multiple of $10$). Expand $(290 - 1)^5$ and check which terms are divisible by $1000$.

**Step 1: Rewrite $(17)^{10}$ using $17^2 = 289 = 290 - 1$.**

$$
(17)^{10} = (17^2)^5 = (289)^5 = (290 - 1)^5
$$

**Step 2: Expand $(290 - 1)^5$ using the Binomial Theorem.**

$$
(290 - 1)^5 = {}^5C_0(290)^5 - {}^5C_1(290)^4 + {}^5C_2(290)^3 - {}^5C_3(290)^2 + {}^5C_4(290)^1 - {}^5C_5(290)^0
$$

**Step 3: Identify terms divisible by $1000$.**
- The first three terms contain $(290)^5$, $(290)^4$, and $(290)^3$, each of which has at least $10^3 = 1000$ as a factor.
- The fourth term is $-{}^5C_3(290)^2 = -10 \times (29 \times 10)^2 = -29^2 \times 1000$, which is also an exact multiple of $1000$!

Let the sum of these first four terms be $1000I$ for some integer $I$.

**Step 4: Evaluate the remaining terms.**

$$
{}^5C_4(290)^1 - {}^5C_5(290)^0 = 5 \times 290 - 1 = 1450 - 1 = 1449
$$

Thus:

$$
(17)^{10} = 1000I + 1449 = 1000(I + 1) + 449
$$

From $1000(I + 1) + 449$, we immediately read off:
- The **last two digits** of $(17)^{10}$ are **$49$**.
- The **last three digits** of $(17)^{10}$ are **$449$**.

---

## Integral and Fractional Part ($I + F$) Problems

### Intuition and the Conjugate Method

Consider an irrational number of the form $N = (a + \sqrt{b})^n$, where $n \in \mathbb{N}$. We can always split $N$ into its **integral part** $I$ and **fractional part** $F$:

$$
N = I + F, \quad \text{where } I \in \mathbb{Z} \text{ and } 0 < F < 1
$$

(Here $F \neq 0$ because $N$ is irrational.)

If we expand $(a + \sqrt{b})^n$ directly, every odd power of $\sqrt{b}$ leaves an irrational term, making it impossible to see $I$ or $F$ directly. To eliminate all irrational terms, we introduce a **pseudo-function (conjugate expression)** $F'$:

$$
F' = (a - \sqrt{b})^n
$$

provided the base satisfies **$0 < a - \sqrt{b} < 1$**, which guarantees that **$0 < F' < 1$**.

Next, we combine $N = I + F$ and $F'$ using either addition ($I + F + F'$) or subtraction ($I + F - F'$), choosing the sign so that **every irrational term cancels out**:

| Case | Expression Chosen | Result of Binomial Cancellation | Bounds on Fractional Combination | Conclusion |
| :--- | :--- | :--- | :--- | :--- |
| **Sum** | $I + F + F'$ | Even integer ($2 \times \text{integer}$) | $0 < F < 1$ and $0 < F' < 1 \implies 0 < F + F' < 2$ | $F + F' = 1$, so $I$ is **odd**, and $N(1 - F) = NF'$ |
| **Difference** | $I + F - F'$ | Even integer ($2 \times \text{integer}$) | $0 < F < 1$ and $0 < F' < 1 \implies -1 < F - F' < 1$ | $F - F' = 0 \implies F = F'$, so $I$ is **even**, and $NF = NF'$ |

**Why does this work?**
In both cases, $I + (F \pm F')$ equals an even integer. Since $I$ is already an integer, $F \pm F'$ must also be an integer. Because $F$ and $F'$ are both strictly between $0$ and $1$:
- The only integer strictly between $0$ and $2$ is **$1$** (so $F + F' = 1$).
- The only integer strictly between $-1$ and $1$ is **$0$** (so $F - F' = 0$).

---

### Example 6: Integral Part and $N(1 - F)$ for $(3 + \sqrt{7})^n$

If $n$ is a natural number, show that the integral part of $N = (3 + \sqrt{7})^n$ is an odd integer and $N(1 - F) = 2^n$, where $F$ is the fractional part of $N$.

**Idea / Strategy:** Define $I + F = N$, construct the conjugate $F' = (3 - \sqrt{7})^n \in (0, 1)$, and add $I + F + F'$ to cancel all $\sqrt{7}$ terms.

**Step 1: Set up $I + F$ and the conjugate $F'$.**
Let $I$ be the integral part of $N$ and $F$ be its fractional part:

$$
I + F = N = (3 + \sqrt{7})^n, \quad 0 < F < 1
$$

Consider the conjugate $F' = (3 - \sqrt{7})^n$. Since $2 < \sqrt{7} < 3$, we have $0 < 3 - \sqrt{7} < 1$, which implies:

$$
0 < F' < 1
$$

**Step 2: Add $I + F$ and $F'$ to eliminate irrational terms.**
In $(3 + \sqrt{7})^n + (3 - \sqrt{7})^n$, all terms with odd powers of $\sqrt{7}$ have opposite signs and cancel, while terms with even powers double:

$$
I + F + F' = (3 + \sqrt{7})^n + (3 - \sqrt{7})^n = 2\left[{}^nC_0 (3)^n + {}^nC_2 (3)^{n-2}(7) + {}^nC_4 (3)^{n-4}(7)^2 + \dots\right]
$$

Every term inside the brackets is an integer, so $I + F + F'$ is an **even integer**.

**Step 3: Determine $F + F'$ and the parity of $I$.**
Since $I$ is an integer and $I + (F + F')$ is an integer, $F + F'$ must be an integer.
Adding the inequalities $0 < F < 1$ and $0 < F' < 1$ gives:

$$
0 < F + F' < 2
$$

The only integer in $(0, 2)$ is $1$, so:

$$
F + F' = 1 \implies 1 - F = F'
$$

Substituting $F + F' = 1$ back into $I + F + F' = \text{Even integer}$:

$$
I + 1 = \text{Even integer} \implies I \text{ is an odd integer.}
$$

**Step 4: Compute $N(1 - F)$.**
Since $1 - F = F'$:

$$
N(1 - F) = NF' = (3 + \sqrt{7})^n (3 - \sqrt{7})^n = \left(3^2 - (\sqrt{7})^2\right)^n = (9 - 7)^n = 2^n
$$

---

### Example 7: Integral Part and $NF$ for $(3\sqrt{3} + 5)^{2n+1}$

Show that the integral part of $N = (3\sqrt{3} + 5)^{2n+1}$ is an even integer and $NF = 2^{2n+1}$, where $F$ is the fractional part of $N$ ($n \in \mathbb{N}$).

**Idea / Strategy:** Here the radical is the *first* term ($3\sqrt{3}$), and the exponent $2n + 1$ is odd. Subtracting $(3\sqrt{3} - 5)^{2n+1}$ will cancel the odd powers of $3\sqrt{3}$ (which are irrational) and leave only even powers of $3\sqrt{3}$ (which are integers).

**Step 1: Set up $I + F$ and the conjugate $F'$.**
Let $I$ be the integral part of $N$:

$$
I + F = N = (3\sqrt{3} + 5)^{2n+1}, \quad 0 < F < 1
$$

Consider $F' = (3\sqrt{3} - 5)^{2n+1}$. Since $(3\sqrt{3})^2 = 27 > 25 = 5^2$ and $3\sqrt{3} \approx 5.196 < 6$, we have $0 < 3\sqrt{3} - 5 < 1$, so:

$$
0 < F' < 1
$$

**Step 2: Subtract $F'$ from $I + F$ to eliminate irrational terms.**

$$
I + F - F' = (3\sqrt{3} + 5)^{2n+1} - (3\sqrt{3} - 5)^{2n+1}
$$

Expanding both and subtracting cancels the $r = 0, 2, 4, \dots$ terms (which have odd powers of $3\sqrt{3}$) and doubles the $r = 1, 3, 5, \dots$ terms (which have even powers of $3\sqrt{3}$):

$$
I + F - F' = 2\left[{}^{2n+1}C_1 (3\sqrt{3})^{2n}(5) + {}^{2n+1}C_3 (3\sqrt{3})^{2n-2}(5)^3 + \dots\right]
$$

Since $(3\sqrt{3})^{2k} = 27^k$ is an integer for every $k$, the expression inside the brackets is an integer. Thus, $I + F - F'$ is an **even integer**.

**Step 3: Prove $F = F'$ and $I$ is even.**
Since $I$ is an integer, $F - F'$ must be an integer.
From $0 < F < 1$ and $0 < F' < 1$, we get:

$$
-1 < F - F' < 1
$$

The only integer strictly between $-1$ and $1$ is $0$, so:

$$
F - F' = 0 \implies F = F'
$$

Substituting $F - F' = 0$ into $I + F - F' = \text{Even integer}$ gives:

$$
I = \text{Even integer.}
$$

**Step 4: Compute $NF$.**
Since $F = F'$:

$$
NF = NF' = (3\sqrt{3} + 5)^{2n+1}(3\sqrt{3} - 5)^{2n+1} = \left((3\sqrt{3})^2 - 5^2\right)^{2n+1} = (27 - 25)^{2n+1} = 2^{2n+1}
$$

---

## Quick Formula Summary

| Concept | Formula / Method | Condition / Domain |
| :--- | :--- | :--- |
| **Remainder via Binomial Expansion** | $a^n = (kd \pm r)^n = dI + (\pm r)^n$ | $d > 0$; adjust if $(\pm r)^n < 0$ or $\ge d$ |
| **Last Two / Three Digits** | Remainder of $N$ divided by $100$ / $1000$ | Rewrite base near a multiple of $10$ |
| **Integral & Fractional Part Split** | $N = I + F$ | $I \in \mathbb{Z}$, $0 \le F < 1$ |
| **Conjugate Sum ($F + F' = 1$)** | $I + F + F' = \text{Even integer} \implies I \text{ is odd}$ | $N = (a + \sqrt{b})^n$, $F' = (a - \sqrt{b})^n \in (0, 1)$ |
| **Conjugate Difference ($F = F'$)** | $I + F - F' = \text{Even integer} \implies I \text{ is even}$ | $N = (\sqrt{a} + b)^{2n+1}$, $F' = (\sqrt{a} - b)^{2n+1} \in (0, 1)$ |
| **Product with Conjugate** | $N(1 - F) = NF'$ (sum case) or $NF = NF'$ (diff case) | $NF' = (a^2 - b)^n$ or $(a - b)^{2n+1}$ |

---

## Common Mistakes and JEE Traps

1. **Reporting a Negative Remainder**
   - **Wrong:** $(8 - 1)^{13} = 8I - 1$, so the remainder when $7^{13}$ is divided by $8$ is $-1$.
   - **Right:** A remainder $R$ modulo $d$ must satisfy $0 \le R < d$. Rewrite $8I - 1 = 8(I - 1) + 7$, so the remainder is $7$.

2. **Assuming $F + F' = 1$ in Every $(I + F)$ Problem**
   - **Wrong:** Always adding $I + F + F'$ without checking which terms cancel.
   - **Right:** Check whether the radical is the first or second term and whether the exponent is even or odd. When the radical is first and the exponent is odd (like $(3\sqrt{3} + 5)^{2n+1}$), you must **subtract** $I + F - F'$ to cancel irrational terms, which gives $F - F' = 0 \implies F = F'$ (not $F + F' = 1$).

3. **Forgetting to Verify $0 < F' < 1$**
   - **Wrong:** Choosing $F' = (a - \sqrt{b})^n$ blindly without checking its size.
   - **Right:** If $|a - \sqrt{b}| \ge 1$, then $F'$ is not bounded between $0$ and $1$, and the inequalities $0 < F + F' < 2$ or $-1 < F - F' < 1$ fail. Always verify $0 < \text{conjugate base} < 1$ first.

---

## Quick Check (Try It Yourself)

### Question 1
Find the remainder when $9^{15}$ is divided by $8$.

<details>
<summary>Show Answer & Explanation</summary>

Write $9 = 8 + 1$:

$$
9^{15} = (8 + 1)^{15} = {}^{15}C_0 (8)^{15} + {}^{15}C_1 (8)^{14} + \dots + {}^{15}C_{14}(8) + 1 = 8I + 1
$$

Since $0 \le 1 < 8$, the remainder is **$1$**.

</details>

### Question 2
Find the last two digits of $11^{12}$.

<details>
<summary>Show Answer & Explanation</summary>

Write $11^{12} = (10 + 1)^{12}$:

$$
(10 + 1)^{12} = {}^{12}C_0(10)^{12} + \dots + {}^{12}C_{10}(10)^2 + {}^{12}C_{11}(10)^1 + 1
$$

Every term up to ${}^{12}C_{10}(10)^2$ is a multiple of $100$. The remaining terms are:

$$
12 \times 10 + 1 = 121 = 100 + 21
$$

Thus $11^{12} = 100(I + 1) + 21$, so the last two digits are **$21$**.

</details>

### Question 3
If $N = (5 + 2\sqrt{6})^n$ where $n \in \mathbb{N}$, and $I$ and $F$ are its integral and fractional parts respectively, find the value of $N(1 - F)$.

<details>
<summary>Show Answer & Explanation</summary>

Let $I + F = N = (5 + 2\sqrt{6})^n$ with $0 < F < 1$.

Consider $F' = (5 - 2\sqrt{6})^n$. Since $5 = \sqrt{25}$ and $2\sqrt{6} = \sqrt{24}$, we have $0 < 5 - 2\sqrt{6} < 1$, so $0 < F' < 1$.

Add $I + F + F'$:

$$I + F + F' = (5 + 2\sqrt{6})^n + (5 - 2\sqrt{6})^n = 2\left[{}^nC_0 5^n + {}^nC_2 5^{n-2}(24) + \dots\right]$$

This is an even integer, so $F + F'$ must be an integer. Since $0 < F + F' < 2$, we get $F + F' = 1$, or $1 - F = F'$.

Therefore:

$$N(1 - F) = NF' = (5 + 2\sqrt{6})^n (5 - 2\sqrt{6})^n = (25 - 24)^n = 1^n = 1$$

</details>

