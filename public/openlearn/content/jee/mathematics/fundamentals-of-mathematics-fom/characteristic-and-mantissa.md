# Characteristic and Mantissa

## Introduction

Suppose a JEE problem asks you: **How many digits are in $2^{100}$?** or **How many zeros appear after the decimal point before the first non-zero digit in $3^{-50}$?** Multiplying $2$ by itself $100$ times by hand is out of the question, and calculators are not allowed in the exam.

This is where **Characteristic and Mantissa** become indispensable. By splitting a base-10 logarithm into its integer part and its non-negative fractional part, you can immediately read off both the **scale** of a number (how many digits it has, or how many leading zeros follow the decimal point) and its **significant digits** without ever computing the full number.

Think of it like **scientific notation**. Any positive number $N$ can be written as:

$$
N = d \times 10^C, \quad \text{where } 1 \le d < 10 \text{ and } C \in \mathbb{Z}
$$

Taking $\log_{10}$ on both sides gives:

$$
\log_{10} N = C + \log_{10} d
$$

Since $1 \le d < 10$, we have $0 \le \log_{10} d < 1$. The integer $C$ tells you the order of magnitude (where the decimal point sits), while the fractional part $\log_{10} d$ depends solely on the digits of $d$.

**Prerequisites:** Before starting, make sure you are comfortable with:
- The definition of a logarithm: $\log_a N = x \iff a^x = N$ (for $a > 0$, $a \ne 1$, $N > 0$).
- Principal properties of logarithms: $\log_a(mn) = \log_a m + \log_a n$, $\log_a(m/n) = \log_a m - \log_a n$, and $\log_a(m^x) = x\log_a m$.
- Standard common logarithm approximations: $\log_{10} 2 \approx 0.3010$ and $\log_{10} 3 \approx 0.4771$.

---

## Defining Characteristic and Mantissa

For any positive number $N$ and valid base $a$ ($a > 0, a \ne 1$), its logarithm $\log_a N$ can be uniquely decomposed into an integer part and a **non-negative** fractional part:

![Graph of the common logarithm function y = log10(x)](assets/common-logarithm-graph-svg.webp)
*Figure: Graph of the common logarithm y = log10(x), showing how values are positive for x > 1 and negative for 0 < x < 1.*

$$
\log_a N = C + m
$$

where:
- **$C \in \mathbb{Z}$** is the **Characteristic** (an integer: positive, zero, or negative).
- **$m \in [0, 1)$** is the **Mantissa** (a non-negative fraction, always satisfying $0 \le m < 1$).

### Why Must the Mantissa Always Be Non-Negative?

If $\log_{10} N$ is positive say $\log_{10} N = 2.3010$ the split is obvious: $C = 2$ and $m = 0.3010$.

However, if $\log_{10} N$ is **negative** say $\log_{10} N = -2.3010$ writing $-2 + (-0.3010)$ is **wrong** because $-0.3010$ is negative and violates $0 \le m < 1$. Instead, we subtract $1$ from the integer part and add $1$ to the negative fraction:

$$
-2.3010 = -2 - 0.3010 = (-2 - 1) + (1 - 0.3010) = -3 + 0.6990
$$

Here, the characteristic is $C = -3$ and the mantissa is $m = 0.6990 \in [0, 1)$.

| Value of $\log_a N$ | Naive Split (Wrong if Negative) | Correct Decomposition ($C + m, \, 0 \le m < 1$) | Characteristic ($C$) | Mantissa ($m$) |
| :--- | :--- | :--- | :--- | :--- |
| $3.4771$ | $3 + 0.4771$ | $3 + 0.4771$ | $3$ | $0.4771$ |
| $0.3010$ | $0 + 0.3010$ | $0 + 0.3010$ | $0$ | $0.3010$ |
| $-1.0000$ | $-1 + 0$ | $-1 + 0$ | $-1$ | $0$ |
| $-2.3010$ | $-2 - 0.3010$ (Invalid) | $-3 + 0.6990$ | $-3$ | $0.6990$ |
| $-0.4771$ | $0 - 0.4771$ (Invalid) | $-1 + 0.5229$ | $-1$ | $0.5229$ |

### Example 1: Finding Characteristic and Mantissa of Positive and Negative Logarithms

Find the characteristic and mantissa when:
(a) $\log_{10} N = 4.6990$
(b) $\log_{10} N = -3.1245$

**Idea / Strategy:** Check the sign of $\log_{10} N$. If it is non-negative, read the integer and decimal parts directly. If it is negative with a non-zero decimal part, decrease the integer part by $1$ and take $1 - \text{decimal part}$ for the mantissa.

**Solution:**
- **(a)** Since $4.6990 > 0$, we write:
  
  

$$
\log_{10} N = 4 + 0.6990
$$

  
  Here $4 \in \mathbb{Z}$ and $0 \le 0.6990 < 1$. Thus, **Characteristic $= 4$** and **Mantissa $= 0.6990$**.

- **(b)** Since $-3.1245 < 0$, we cannot take $-0.1245$ as the mantissa. Rewrite:
  
  

$$
-3.1245 = -3 - 0.1245 = (-3 - 1) + (1 - 0.1245) = -4 + 0.8755
$$

  
  Here $-4 \in \mathbb{Z}$ and $0 \le 0.8755 < 1$. Thus, **Characteristic $= -4$** and **Mantissa $= 0.8755$**.

### Example 2: Computing Characteristic and Mantissa from a Quotient

Given $\log_{10} 2 \approx 0.3010$ and $\log_{10} 3 \approx 0.4771$, find the characteristic and mantissa of $\log_{10}(0.006)$.

**Idea / Strategy:** Express $0.006$ as a product of $2$, $3$, and a power of $10$, apply the logarithm laws, and then ensure the fractional part is non-negative.

**Solution:**
First, check the domain: $0.006 > 0$, so $\log_{10}(0.006)$ is well-defined.

$$
0.006 = 6 \times 10^{-3} = 2 \times 3 \times 10^{-3}
$$

Taking $\log_{10}$ on both sides:

$$
\log_{10}(0.006) = \log_{10} 2 + \log_{10} 3 + \log_{10}(10^{-3})
$$

$$
\log_{10}(0.006) \approx 0.3010 + 0.4771 - 3 = 0.7781 - 3 = -2.2219
$$

Notice that $0.7781 - 3$ is already in the form $\text{Integer} + \text{Non-negative Fraction}$:

$$
\log_{10}(0.006) \approx -3 + 0.7781
$$

Thus, **Characteristic $= -3$** and **Mantissa $= 0.7781$**.

### Example 3: Characteristic and Mantissa in a Non-10 Base

Find the characteristic and mantissa of $\log_2\left(\frac{1}{20}\right)$ without using decimal approximations.

**Idea / Strategy:** Bracket $20$ between consecutive powers of $2$ to find the integer bounds of $\log_2(1/20)$, then express the mantissa as a single logarithm between $0$ and $1$.

**Solution:**
Check domain: $\frac{1}{20} > 0$ and base $2 > 0, 2 \ne 1$, so the logarithm is defined.

Since $16 < 20 < 32$, we have:

$$
2^4 < 20 < 2^5 \implies 4 < \log_2 20 < 5
$$

Multiplying by $-1$ reverses the inequalities:

$$
-5 < -\log_2 20 < -4 \implies -5 < \log_2\left(\frac{1}{20}\right) < -4
$$

Therefore, the greatest integer less than or equal to $\log_2\left(\frac{1}{20}\right)$ is $-5$, so **Characteristic $= -5$**.

To find the mantissa $m$:

$$
m = \log_2\left(\frac{1}{20}\right) - (-5) = 5 - \log_2 20 = \log_2(2^5) - \log_2 20 = \log_2\left(\frac{32}{20}\right) = \log_2\left(\frac{8}{5}\right)
$$

Since $1 < \frac{8}{5} < 2$, we have $0 < \log_2\left(\frac{8}{5}\right) < 1$. Thus, **Characteristic $= -5$** and **Mantissa $= \log_2\left(\frac{8}{5}\right)$**.

---

## Counting Digits for Large Numbers ($N \ge 1$)

When $N \ge 1$, its base-10 logarithm is non-negative, so its characteristic satisfies $C \ge 0$.

**Theorem:** If the characteristic of $\log_{10} N$ is $C$ (with $C \ge 0$), then the number of digits in the integral part of $N$ is **$C + 1$**.

### Proof

By definition, $\log_{10} N = C + m$ where $0 \le m < 1$. This means:

$$
C \le \log_{10} N < C + 1
$$

Since base $10 > 1$, exponentiating with base $10$ preserves the inequalities:

$$
10^C \le N < 10^{C+1}
$$

- $10^C$ is the smallest $(C + 1)$-digit integer ($1$ followed by $C$ zeros).
- $10^{C+1}$ is the smallest $(C + 2)$-digit integer ($1$ followed by $C + 1$ zeros).

Therefore, $N$ lies between $10^C$ (inclusive) and $10^{C+1}$ (exclusive), which guarantees that the integral part of $N$ has exactly **$C + 1$ digits**.

### Example 4: Number of Digits in $2^{100}$

Given $\log_{10} 2 \approx 0.3010$, find the number of digits in $2^{100}$.

**Idea / Strategy:** Compute $\log_{10}(2^{100})$, identify its characteristic $C$, and apply $\text{Digits} = C + 1$.

**Solution:**
Let $N = 2^{100} > 1$. Taking $\log_{10}$ on both sides:

$$
\log_{10} N = \log_{10}(2^{100}) = 100 \log_{10} 2 \approx 100 \times 0.3010 = 30.10
$$

Splitting into integer and non-negative fractional parts:

$$
\log_{10} N \approx 30 + 0.10
$$

Here, the characteristic is $C = 30$.

$$
\text{Number of digits} = C + 1 = 30 + 1 = 31
$$

So $2^{100}$ has **$31$ digits**.

### Example 5: Number of Digits in $6^{25}$

Given $\log_{10} 2 \approx 0.3010$ and $\log_{10} 3 \approx 0.4771$, find the number of digits in $6^{25}$.

**Idea / Strategy:** Factor $6 = 2 \times 3$, compute $\log_{10}(6^{25}) = 25(\log_{10} 2 + \log_{10} 3)$, extract the characteristic $C$, and add $1$.

**Solution:**
Let $N = 6^{25}$. Taking $\log_{10}$:

$$
\log_{10} N = 25 \log_{10} 6 = 25(\log_{10} 2 + \log_{10} 3)
$$

$$
\log_{10} N \approx 25(0.3010 + 0.4771) = 25 \times 0.7781 = 19.4525
$$

Thus, $\log_{10} N \approx 19 + 0.4525$, giving $C = 19$.

$$
\text{Number of digits} = C + 1 = 19 + 1 = 20
$$

So $6^{25}$ has **$20$ digits**.

### Example 6: Finding the Exponent When the Number of Digits Is Given

Given $\log_{10} 3 \approx 0.4771$, find all positive integers $n$ such that $3^n$ has exactly $20$ digits.

**Idea / Strategy:** If $3^n$ has $20$ digits, its characteristic must be $C = 20 - 1 = 19$. Translate $C = 19$ into the inequality $19 \le \log_{10}(3^n) < 20$ and solve for $n$.

**Solution:**
For $3^n$ to have $20$ digits, we need:

$$
19 \le \log_{10}(3^n) < 20
$$

$$
19 \le n \log_{10} 3 < 20
$$

Substitute $\log_{10} 3 \approx 0.4771$:

$$
\frac{19}{0.4771} \le n < \frac{20}{0.4771}
$$

$$
39.8239 \le n < 41.9199
$$

The integers $n$ in this interval are $n = 40$ and $n = 41$.

Let us verify both:
- For $n = 40$: $40 \times 0.4771 = 19.084 \implies C = 19 \implies 20$ digits.
- For $n = 41$: $41 \times 0.4771 = 19.5611 \implies C = 19 \implies 20$ digits.

Thus, **$n \in \{40, 41\}$**.

---

## Counting Leading Zeros After the Decimal ($0 < N < 1$)

When $0 < N < 1$, its base-10 logarithm is negative, so its characteristic is negative.

**Theorem:** If the characteristic of $\log_{10} N$ is $-C$ (where $C > 0$ is a positive integer), then there are **$(C - 1)$ zeros** immediately after the decimal point before the first non-zero digit in $N$.

**Summary Formula:** Let $C_{\text{char}}$ denote the signed characteristic of $\log_{10} N$. Then:
- Number of digits in $N$ (for $N > 1$), **or**
- Number of zeros after the decimal before the first non-zero digit in $N$ (for $0 < N < 1$)

is given by the single unified expression:

$$
\text{Count} = |C_{\text{char}} + 1|
$$

Let us check both cases:
- If $N > 1$ and $C_{\text{char}} = k > 0$, then $|k + 1| = k + 1$ digits.
- If $0 < N < 1$ and $C_{\text{char}} = -k$ ($k > 0$), then $|-k + 1| = |1 - k| = k - 1$ zeros.

### Proof

If the characteristic of $\log_{10} N$ is $-C$ (with $C > 0$), then:

$$
-C \le \log_{10} N < -C + 1
$$

Exponentiating with base $10 > 1$:

$$
10^{-C} \le N < 10^{-(C-1)}
$$

Notice that $10^{-C} = 0.\underbrace{00\dots 0}_{C-1 \text{ zeros}}1$ and $10^{-(C-1)} = 0.\underbrace{00\dots 0}_{C-2 \text{ zeros}}1$. Any number $N$ in $[10^{-C}, 10^{-(C-1)})$ must begin with $0.$ followed by **$C - 1$ zeros** before its first non-zero digit.

### Example 7: Leading Zeros After Decimal in $2^{-50}$

Given $\log_{10} 2 \approx 0.3010$, find the number of zeros after the decimal point before the first non-zero digit in $2^{-50}$.

**Idea / Strategy:** Compute $\log_{10}(2^{-50})$, rewrite it with a non-negative mantissa to find the signed characteristic $C_{\text{char}}$, and apply $|C_{\text{char}} + 1|$.

**Solution:**
Let $N = 2^{-50}$. Taking $\log_{10}$:

$$
\log_{10} N = -50 \log_{10} 2 \approx -50 \times 0.3010 = -15.05
$$

Convert to $\text{Integer} + \text{Non-negative Fraction}$:

$$
-15.05 = -15 - 0.05 = -16 + 0.95
$$

So the signed characteristic is $C_{\text{char}} = -16$ (and the mantissa is $0.95$).

$$
\text{Number of zeros after decimal} = |C_{\text{char}} + 1| = |-16 + 1| = 15
$$

Thus, $2^{-50}$ has **$15$ zeros** after the decimal point before the first non-zero digit.

### Example 8: Leading Zeros After Decimal in $(0.018)^{10}$

Given $\log_{10} 2 \approx 0.3010$ and $\log_{10} 3 \approx 0.4771$, find the number of zeros after the decimal point before the first non-zero digit in $(0.018)^{10}$.

**Idea / Strategy:** Write $0.018 = 2 \times 3^2 \times 10^{-3}$, compute $\log_{10}((0.018)^{10})$, convert to characteristic + non-negative mantissa, and use $|C_{\text{char}} + 1|$.

**Solution:**
First, compute $\log_{10}(0.018)$:

$$
0.018 = 18 \times 10^{-3} = 2 \times 3^2 \times 10^{-3}
$$

$$
\log_{10}(0.018) = \log_{10} 2 + 2\log_{10} 3 - 3 \approx 0.3010 + 2(0.4771) - 3 = 1.2552 - 3 = -1.7448
$$

Now multiply by $10$:

$$
\log_{10}\left((0.018)^{10}\right) = 10 \times (-1.7448) = -17.448
$$

Rewrite with a non-negative mantissa:

$$
-17.448 = -18 + 0.552
$$

Here, the signed characteristic is $C_{\text{char}} = -18$.

$$
\text{Number of zeros after decimal} = |-18 + 1| = 17
$$

Thus, there are **$17$ zeros** after the decimal point before the first non-zero digit.

### Example 9: Minimum Power for Leading Zeros Threshold

Given $\log_{10} 2 \approx 0.3010$ and $\log_{10} 3 \approx 0.4771$, find the least positive integer $n$ such that $\left(\frac{2}{3}\right)^n$ has at least $5$ zeros after the decimal point before the first non-zero digit.

**Idea / Strategy:** A number $0 < N < 1$ has at least $5$ zeros after the decimal point if and only if $N < 10^{-5}$ (since $10^{-5} = 0.00001$ has only $4$ zeros). Take $\log_{10}$ on both sides and solve for $n$.

**Solution:**
We require:

$$
\left(\frac{2}{3}\right)^n < 10^{-5}
$$

Taking $\log_{10}$ (since base $10 > 1$, the inequality sign is preserved):

$$
n(\log_{10} 2 - \log_{10} 3) < -5
$$

$$
n(0.3010 - 0.4771) < -5
$$

$$
-0.1761 n < -5
$$

Dividing both sides by $-0.1761$ reverses the inequality:

$$
n > \frac{5}{0.1761} \approx 28.393
$$

The least positive integer satisfying this is $n = 29$.

**Verification:**
- For $n = 28$: $\log_{10}((2/3)^{28}) \approx -4.9308 = -5 + 0.0692 \implies C_{\text{char}} = -5 \implies 4$ zeros.
- For $n = 29$: $\log_{10}((2/3)^{29}) \approx -5.1069 = -6 + 0.8931 \implies C_{\text{char}} = -6 \implies 5$ zeros.

Hence, the least such integer is **$n = 29$**.

---

## Using Mantissa to Find Significant Digits

Why does only the mantissa control the digits of $N$?

![Graph of the mantissa of the base-10 logarithm function](assets/logarithmic-mantissa.webp)
*Figure: Graph of the mantissa of the decimal logarithm function, illustrating that the mantissa always remains in [0, 1) and repeats across powers of 10.*

Suppose $\log_{10} N = C + m$, where $C \in \mathbb{Z}$ and $0 \le m < 1$. Then:

$$
N = 10^{C + m} = 10^m \times 10^C
$$

Since $0 \le m < 1$, we have $1 \le 10^m < 10$. Multiplying $10^m$ by $10^C$ only shifts the decimal point left or right it **never alters the sequence of significant digits** of $10^m$.

```mermaid
flowchart TD
    A["Given log10(N)"] --> B["Write log10(N) = C + m, with C integer and 0 <= m < 1"]
    B --> C["Characteristic C"]
    B --> D["Mantissa m"]
    C --> E{"Is N >= 1 (C >= 0)?"}
    E -- "Yes" --> F["Digits in integral part = C + 1"]
    E -- "No (0 < N < 1, C < 0)" --> G["Zeros after decimal = |C + 1|"]
    D --> H["Compare m with known logs (log10 2, log10 3, ...)"]
    H --> I["Find significant digits of N"]
```

### Example 10: Matching Significant Digits via Mantissa

Given $\log_{10} 2 \approx 0.3010$ and $\log_{10} 3 \approx 0.4771$, find the first significant digit of $N$ if $\log_{10} N = 4.3500$.

**Idea / Strategy:** Isolate the mantissa $m = 0.3500$ and bracket it between known base-10 logarithms of single-digit integers.

**Solution:**
From $\log_{10} N = 4 + 0.3500$, we have $C = 4$ (so $N$ has $5$ digits) and $m = 0.3500$.

Compare $m$ with known values:

$$
\log_{10} 2 \approx 0.3010 < 0.3500 < 0.4771 \approx \log_{10} 3
$$

Therefore:

$$
2 < 10^{0.3500} < 3
$$

Multiplying by $10^4$:

$$
20000 < N < 30000
$$

Thus, the first significant digit of $N$ is **$2$**.

### Example 11: First Non-Zero Digit of $6^{-20}$

Given $\log_{10} 2 \approx 0.3010$ and $\log_{10} 3 \approx 0.4771$, find the first non-zero digit after the decimal point in $6^{-20}$.

**Idea / Strategy:** Compute $\log_{10}(6^{-20})$, separate it into $C + m$ with $0 \le m < 1$, and bracket $m$ between $\log_{10} k$ and $\log_{10}(k+1)$.

**Solution:**

$$
\log_{10}(6^{-20}) = -20(\log_{10} 2 + \log_{10} 3) \approx -20(0.3010 + 0.4771) = -20(0.7781) = -15.562
$$

Rewrite with a non-negative mantissa:

$$
-15.562 = -16 + 0.438
$$

So $C_{\text{char}} = -16$ ($15$ zeros after the decimal point) and $m = 0.438$.

Now bracket $m = 0.438$:

$$
\log_{10} 2 \approx 0.3010 < 0.438 < 0.4771 \approx \log_{10} 3
$$

Hence $2 < 10^m < 3$, which means $6^{-20} = 10^m \times 10^{-16}$ begins with $0.\underbrace{00\dots 0}_{15 \text{ zeros}}2\dots$

The first non-zero digit is **$2$**.

### Example 12: Counting Positive Integers with a Given Characteristic

How many positive integers $N$ have characteristic $2$ when the logarithm is taken to base $3$?

**Idea / Strategy:** If $\log_3 N$ has characteristic $2$, then $\log_3 N = 2 + m$ with $0 \le m < 1$. Convert this into an inequality for $N$.

**Solution:**
By definition of characteristic and mantissa:

$$
2 \le \log_3 N < 3
$$

Since base $3 > 1$, exponentiating with base $3$ preserves the inequalities:

$$
3^2 \le N < 3^3 \implies 9 \le N < 27
$$

Since $N$ is a positive integer, $N \in \{9, 10, 11, \dots, 26\}$.

$$
\text{Count} = 26 - 9 + 1 = 18
$$

There are **$18$** such positive integers.

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Standard decomposition | $\log_a N = C + m$ | $a > 0, a \ne 1, N > 0$; $C \in \mathbb{Z}$, $0 \le m < 1$ |
| Mantissa range | $0 \le m < 1$ | Always non-negative, even when $\log_a N < 0$ |
| Number of digits in integral part | $\text{Digits} = C + 1$ | Base $10$, $N \ge 1$, $C \ge 0$ |
| Zeros after decimal before first non-zero digit | $\text{Zeros} = C - 1$ | Base $10$, $0 < N < 1$, characteristic is $-C$ ($C > 0$) |
| Unified count formula | $\text{Count} = \|C_{\text{char}} + 1\|$ | Base $10$, $C_{\text{char}}$ is the signed characteristic |
| Antilogarithm relation | $\log_a n = m \iff n = \operatorname{antilog}_a m$ | $a > 0, a \ne 1, n > 0$ |

---

## Common Mistakes and JEE Traps

1. **Taking a negative mantissa when $\log_{10} N < 0$**
   - **Wrong:** For $\log_{10} N = -2.35$, writing $C = -2$ and $m = -0.35$.
   - **Right:** Always keep $0 \le m < 1$. Write $-2.35 = -3 + 0.65$, so $C = -3$ and $m = 0.65$.

2. **Confusing the sign of $C$ in the zeros formula**
   - **Wrong:** When $\log_{10} N = -4 + 0.25$, plugging $C = -4$ into $C - 1$ to get $-5$ zeros.
   - **Right:** Either take $C = 4$ (magnitude of the negative characteristic) in $C - 1 = 3$ zeros, or use the signed characteristic $C_{\text{char}} = -4$ in $|C_{\text{char}} + 1| = |-4 + 1| = 3$ zeros.

3. **Off-by-one error in "at least $k$ zeros after decimal"**
   - **Wrong:** Setting $N \le 10^{-5}$ for "at least $5$ zeros after decimal".
   - **Right:** $10^{-5} = 0.00001$ has only $4$ zeros after the decimal! For at least $5$ zeros, you need $N < 10^{-5}$.

4. **Using $\log_e$ instead of $\log_{10}$ for digit-counting**
   - **Wrong:** Using $\ln N$ to count base-10 digits.
   - **Right:** Digit-counting and leading-zero formulas apply specifically to **common logarithms ($\log_{10} N$)**.

---

## Quick Check (Try It Yourself)

1. Find the characteristic and mantissa of $\log_{10} N = -5.42$.

<details>
<summary>Show Answer & Explanation</summary>

Since $-5.42 < 0$, we rewrite it so the fractional part is non-negative:

$$-5.42 = -5 - 0.42 = (-5 - 1) + (1 - 0.42) = -6 + 0.58$$

Thus, the **characteristic is $-6$** and the **mantissa is $0.58$**.

</details>

2. Given $\log_{10} 2 \approx 0.3010$ and $\log_{10} 3 \approx 0.4771$, find the number of digits in $12^{10}$.

<details>
<summary>Show Answer & Explanation</summary>

Factor $12 = 2^2 \times 3$:

$$\log_{10}(12^{10}) = 10(2\log_{10} 2 + \log_{10} 3) \approx 10(2 \times 0.3010 + 0.4771) = 10(1.0791) = 10.791$$

The characteristic is $C = 10$, so the number of digits is $10 + 1 = \mathbf{11}$.

</details>

3. Given $\log_{10} 2 \approx 0.3010$, find the number of zeros after the decimal point before the first non-zero digit in $(0.5)^{12}$.

<details>
<summary>Show Answer & Explanation</summary>

Since $0.5 = 2^{-1}$:

$$\log_{10}\left((0.5)^{12}\right) = -12\log_{10} 2 \approx -12 \times 0.3010 = -3.612 = -4 + 0.388$$

The signed characteristic is $C_{\text{char}} = -4$, so the number of zeros after the decimal point is $|-4 + 1| = \mathbf{3}$.

</details>

