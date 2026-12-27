# Variance and Standard Deviation

## Introduction

Suppose two students take five mock tests, and both end up with an arithmetic mean score of $7.0$. Does that mean their performances are identical? Not necessarily. One student might consistently score close to $7$ on every test, while the other swings wildly between very low and very high scores. An average tells us where the centre of a data set lies, but it tells us nothing about how **spread out** (or **dispersed**) the values are around that centre.

![Two distributions with the same mean but different standard deviations, showing how a smaller standard deviation is more tightly clustered around the mean](assets/comparison-standard-deviations.webp)
*Figure: Distributions with the same mean can have very different spreads: a smaller standard deviation indicates data clustered tightly near the mean, while a larger standard deviation indicates wider dispersion.*

In statistics, **dispersion** (also called **spread** or **variability**) measures how far individual observations deviate from their average value. While simpler measures like **range** (highest minus lowest) and **mean deviation** exist, **variance** and **standard deviation** are the most powerful and widely used measures in JEE Mathematics because they are algebraically well-behaved and sensitive to every single observation in the data set.

**Prerequisites:** Before starting this lesson, you should be comfortable with:
- Calculating the **arithmetic mean** ($\bar{x}$) for ungrouped and frequency distributions.
- Summation notation ($\sum x_i$, $\sum f_i x_i$) and standard sum formulas for natural numbers ($\sum k$ and $\sum k^2$).

---

## Definitions of Variance and Standard Deviation

![Symmetric bell-shaped distribution showing standard deviation intervals around the mean](assets/standard-deviation-diagram.webp)
*Figure: Standard deviation measures typical distance from the mean in the same units as the data, dividing a symmetric distribution into intervals of width sigma.*

### Intuition: Why Square the Deviations?

If we measure how far each observation $x_i$ is from the mean $\bar{x}$, we get the deviations $(x_i - \bar{x})$. However, a fundamental property of the arithmetic mean is that the sum of deviations from the mean is always zero:

$$
\sum_{i=1}^{n} (x_i - \bar{x}) = 0
$$

Positive and negative deviations cancel each other out! To prevent this cancellation while keeping the expression algebraically smooth (unlike absolute values $|x_i - \bar{x}|$), we **square** each deviation before averaging them.

### Variance ($\sigma^2$)

The **variance** of a distribution is the mean of the squares of the deviations of each variate from their arithmetic mean. It is denoted by $\sigma^2$ (read as "sigma squared") or $\text{Var}(x_i)$.

$$
\sigma^2 = \frac{1}{n} \sum_{i=1}^{n} (x_i - \bar{x})^2
$$

Because variance averages squared deviations, its units are the **square** of the units of the original data (for example, $\text{cm}^2$ if $x_i$ is in $\text{cm}$). Also, since every squared term $(x_i - \bar{x})^2 \ge 0$, variance is always non-negative ($\sigma^2 \ge 0$), and $\sigma^2 = 0$ if and only if all observations are identical.

### Standard Deviation ($\sigma$)

To bring the measure of spread back to the **same units** as the original observations, we take the positive square root of the variance.

The **standard deviation (S.D.)** is the positive square root of the variance, denoted by $\sigma$:

$$
\text{S.D.} = \sigma = +\sqrt{\text{variance}} = \sqrt{\frac{1}{n} \sum_{i=1}^{n} (x_i - \bar{x})^2}
$$

---

## Variance for an Ungrouped (Individual) Distribution

Let $x_1, x_2, \dots, x_n$ be $n$ observations with arithmetic mean $\bar{x} = \frac{\sum x_i}{n}$. Using the definition directly can be tedious when $\bar{x}$ is a fraction or decimal. Below are the three standard forms used to compute variance efficiently.

### 1. Direct and Computational (Raw-Score) Formulae

**Formula:**

$$
\sigma^2 = \frac{\sum (x_i - \bar{x})^2}{n} = \frac{\sum x_i^2}{n} - \bar{x}^2 = \frac{\sum x_i^2}{n} - \left(\frac{\sum x_i}{n}\right)^2
$$

**Step-by-step Derivation:**
Start with the definition and expand the square inside the summation:

$$
\sigma^2 = \frac{1}{n} \sum_{i=1}^{n} (x_i - \bar{x})^2 = \frac{1}{n} \sum_{i=1}^{n} (x_i^2 - 2x_i\bar{x} + \bar{x}^2)
$$

Split the summation across the three terms, noting that $\bar{x}$ is a constant with respect to $i$:

$$
\sigma^2 = \frac{\sum x_i^2}{n} - 2\bar{x} \left(\frac{\sum x_i}{n}\right) + \frac{\sum \bar{x}^2}{n}
$$

Since $\frac{\sum x_i}{n} = \bar{x}$ and $\sum_{i=1}^{n} \bar{x}^2 = n\bar{x}^2$:

$$
\sigma^2 = \frac{\sum x_i^2}{n} - 2\bar{x}(\bar{x}) + \frac{n\bar{x}^2}{n} = \frac{\sum x_i^2}{n} - \bar{x}^2
$$

Substituting $\bar{x} = \frac{\sum x_i}{n}$ gives the most commonly used JEE form:

$$
\sigma^2 = \frac{\sum x_i^2}{n} - \left(\frac{\sum x_i}{n}\right)^2
$$

In words: **Variance = (Mean of squares) $-$ (Square of mean).**

### 2. Assumed Mean Form (Change of Origin)

When the values $x_i$ are large (e.g., $1002, 1005, 1008$), squaring them directly is error-prone. Instead, we shift every observation by an **assumed mean** $a$:

$$
d_i = x_i - a \implies x_i = a + d_i
$$

**Formula:**

$$
\sigma^2 = \frac{\sum d_i^2}{n} - \left(\frac{\sum d_i}{n}\right)^2
$$

**Step-by-step Derivation:**
Since $x_i = a + d_i$, taking the mean gives $\bar{x} = a + \bar{d}$. Therefore:

$$
x_i - \bar{x} = (a + d_i) - (a + \bar{d}) = d_i - \bar{d}
$$

So the deviations from the mean are unchanged! Hence:

$$
\sigma_x^2 = \frac{\sum (x_i - \bar{x})^2}{n} = \frac{\sum (d_i - \bar{d})^2}{n} = \frac{\sum d_i^2}{n} - \left(\frac{\sum d_i}{n}\right)^2
$$

### 3. Step Deviation Form (Change of Origin and Scale)

If all deviations $d_i = x_i - a$ share a common factor $h$ ($h > 0$), we scale them down by defining:

$$
u_i = \frac{d_i}{h} = \frac{x_i - a}{h} \implies d_i = h u_i
$$

**Formula:**

$$
\sigma^2 = h^2 \left( \frac{\sum u_i^2}{n} - \left(\frac{\sum u_i}{n}\right)^2 \right)
$$

**Step-by-step Derivation:**
Since $d_i = h u_i$, we have $\bar{d} = h\bar{u}$, so $d_i - \bar{d} = h(u_i - \bar{u})$. Substituting into the variance formula:

$$
\sigma^2 = \frac{\sum (d_i - \bar{d})^2}{n} = \frac{\sum h^2 (u_i - \bar{u})^2}{n} = h^2 \frac{\sum (u_i - \bar{u})^2}{n} = h^2 \left( \frac{\sum u_i^2}{n} - \left(\frac{\sum u_i}{n}\right)^2 \right)
$$

---

### Example 1: Variance of the First $n$ Even Natural Numbers

Find the variance of the first $n$ even natural numbers.

**Idea / Strategy:** List the observations $2, 4, 6, \dots, 2n$, compute $\bar{x}$ and $\frac{\sum x_i^2}{n}$ using standard summation formulas, and apply $\sigma^2 = \frac{\sum x_i^2}{n} - \bar{x}^2$.

**Step 1: Write the observations and find the mean.**
The first $n$ even natural numbers are $x_i = 2, 4, 6, \dots, 2n$.

$$
\bar{x} = \frac{\sum x_i}{n} = \frac{2 + 4 + 6 + \dots + 2n}{n} = \frac{2(1 + 2 + \dots + n)}{n} = \frac{2 \times \frac{n(n+1)}{2}}{n} = n + 1
$$

**Step 2: Find the mean of the squares.**

$$
\frac{\sum x_i^2}{n} = \frac{2^2 + 4^2 + \dots + (2n)^2}{n} = \frac{4(1^2 + 2^2 + \dots + n^2)}{n}
$$

Using $\sum_{k=1}^{n} k^2 = \frac{n(n+1)(2n+1)}{6}$:

$$
\frac{\sum x_i^2}{n} = \frac{4 \times \frac{n(n+1)(2n+1)}{6}}{n} = \frac{2}{3}(n+1)(2n+1)
$$

**Step 3: Compute the variance.**

$$
\sigma^2 = \frac{\sum x_i^2}{n} - \bar{x}^2 = \frac{2}{3}(n+1)(2n+1) - (n+1)^2
$$

Factor out $(n+1)$:

$$
\sigma^2 = (n+1)\left[\frac{2(2n+1) - 3(n+1)}{3}\right] = (n+1)\left[\frac{4n + 2 - 3n - 3}{3}\right] = \frac{(n+1)(n-1)}{3} = \frac{n^2 - 1}{3}
$$

(Check: for $n = 1$, the single number $2$ has variance $\frac{1^2 - 1}{3} = 0$, as expected.)

---

### Example 2: Finding Standard Deviation from Assumed Mean Sums

If $\sum_{i=1}^{10} (x_i - 10) = 12$ and $\sum_{i=1}^{10} (x_i - 10)^2 = 18$, find the standard deviation of the observations $x_1, x_2, \dots, x_{10}$.

**Idea / Strategy:** Recognize $d_i = x_i - 10$ as the deviation from the assumed mean $a = 10$. Since variance is invariant under change of origin, $\text{Var}(x_i) = \text{Var}(d_i)$.

**Step 1: Identify the given sums.**
Here $n = 10$, $\sum d_i = 12$, and $\sum d_i^2 = 18$.

**Step 2: Apply the assumed mean variance formula.**

$$
\sigma^2 = \frac{\sum d_i^2}{n} - \left(\frac{\sum d_i}{n}\right)^2 = \frac{18}{10} - \left(\frac{12}{10}\right)^2
$$

$$
\sigma^2 = \frac{180 - 144}{100} = \frac{36}{100} = \frac{9}{25}
$$

**Step 3: Take the positive square root for Standard Deviation.**

$$
\text{S.D.} = \sigma = +\sqrt{\frac{9}{25}} = \frac{3}{5}
$$

---

### Example 3: Variance After Omitting Incorrect Observations

The sum of $100$ observations and the sum of their squares are $400$ and $2475$ respectively. Later on, three observations $3, 4, 5$ are found incorrect. If these incorrect data are omitted, find the variance of the remaining observations.

**Idea / Strategy:** Subtract the incorrect values from $\sum x_i$ and their squares from $\sum x_i^2$, update $n$ from $100$ to $97$, and apply the computational formula.

**Step 1: Update the number of observations and sums.**
- Remaining observations: $n_{\text{new}} = 100 - 3 = 97$
- New sum:

$$
\sum x_{i,\text{new}} = 400 - (3 + 4 + 5) = 400 - 12 = 388
$$

- New sum of squares:

$$
\sum x_{i,\text{new}}^2 = 2475 - (3^2 + 4^2 + 5^2) = 2475 - (9 + 16 + 25) = 2475 - 50 = 2425
$$

**Step 2: Compute the new variance.**

$$
\sigma_{\text{new}}^2 = \frac{\sum x_{i,\text{new}}^2}{n_{\text{new}}} - \left(\frac{\sum x_{i,\text{new}}}{n_{\text{new}}}\right)^2 = \frac{2425}{97} - \left(\frac{388}{97}\right)^2
$$

Since $97 \times 25 = 2425$ and $97 \times 4 = 388$:

$$
\sigma_{\text{new}}^2 = 25 - 4^2 = 25 - 16 = 9
$$

---

### Example 4: Finding Two Unknown Observations from Mean and Variance

If the mean and variance of the data $a, b, 8, 5, 10$ are $6$ and $6.8$ respectively, find the values of $a$ and $b$.

**Idea / Strategy:** Use the mean formula to get $a + b$, and the variance formula to get $a^2 + b^2$. Then solve the symmetric system for $a$ and $b$.

**Step 1: Use the mean to find $a + b$.**

$$
\bar{x} = \frac{a + b + 8 + 5 + 10}{5} = 6 \implies a + b + 23 = 30 \implies a + b = 7 \quad \text{--- (i)}
$$

**Step 2: Use the variance to find $a^2 + b^2$.**

$$
\sigma^2 = \frac{a^2 + b^2 + 8^2 + 5^2 + 10^2}{5} - \bar{x}^2 = 6.8
$$

$$
\frac{a^2 + b^2 + 64 + 25 + 100}{5} - 6^2 = 6.8
$$

$$
\frac{a^2 + b^2 + 189}{5} = 36 + 6.8 = 42.8
$$

$$
a^2 + b^2 + 189 = 214 \implies a^2 + b^2 = 25 \quad \text{--- (ii)}
$$

**Step 3: Solve equations (i) and (ii).**
Using $(a + b)^2 = a^2 + b^2 + 2ab$:

$$
7^2 = 25 + 2ab \implies 2ab = 24 \implies ab = 12
$$

Thus $a$ and $b$ are the roots of $t^2 - 7t + 12 = 0$, i.e., $(t - 3)(t - 4) = 0$.
Hence, $a = 3, b = 4$ or $a = 4, b = 3$.

---

### Example 5: Forming a Quadratic Equation for an Unknown Observation (JEE Level)

If the standard deviation of the numbers $2, 3, a$, and $11$ is $3.5$, find the quadratic equation satisfied by $a$.

**Idea / Strategy:** Square the given standard deviation to get the variance $\sigma^2 = (3.5)^2$, and substitute into $\sigma^2 = \frac{\sum x_i^2}{n} - \left(\frac{\sum x_i}{n}\right)^2$.

**Step 1: Convert S.D. to variance.**

$$
\sigma = 3.5 = \frac{7}{2} \implies \sigma^2 = \left(\frac{7}{2}\right)^2 = \frac{49}{4}
$$

**Step 2: Substitute into the variance formula with $n = 4$.**

$$
\frac{2^2 + 3^2 + a^2 + 11^2}{4} - \left(\frac{2 + 3 + a + 11}{4}\right)^2 = \frac{49}{4}
$$

$$
\frac{4 + 9 + a^2 + 121}{4} - \frac{(16 + a)^2}{16} = \frac{49}{4}
$$

$$
\frac{134 + a^2}{4} - \frac{256 + 32a + a^2}{16} = \frac{49}{4}
$$

**Step 3: Clear denominators by multiplying throughout by $16$.**

$$
4(134 + a^2) - (256 + 32a + a^2) = 4 \times 49
$$

$$
536 + 4a^2 - 256 - 32a - a^2 = 196
$$

$$
3a^2 - 32a + 280 - 196 = 0 \implies 3a^2 - 32a + 84 = 0
$$

---

## Variance for a Frequency Distribution

When observations $x_1, x_2, \dots, x_k$ occur with frequencies $f_1, f_2, \dots, f_k$ (or for grouped data, where $x_i$ is the midpoint of the $i$-th class interval), let the total frequency be $N = \sum f_i$.

### 1. Direct and Computational Form

$$
\sigma_x^2 = \frac{\sum f_i (x_i - \bar{x})^2}{N} = \frac{\sum f_i x_i^2}{N} - \bar{x}^2 = \frac{\sum f_i x_i^2}{N} - \left(\frac{\sum f_i x_i}{N}\right)^2
$$

### 2. Assumed Mean Form ($d_i = x_i - a$)

$$
\sigma_d^2 = \frac{\sum f_i d_i^2}{N} - \left(\frac{\sum f_i d_i}{N}\right)^2
$$

### 3. Step Deviation Form ($u_i = \frac{d_i}{h} = \frac{x_i - a}{h}$)

When class widths are equal to $h$ (or deviations are divisible by $h$), we compute the variance of $u_i$ first and scale back by $h^2$:

$$
\sigma^2 = h^2 \left( \frac{\sum f_i u_i^2}{N} - \left(\frac{\sum f_i u_i}{N}\right)^2 \right)
$$

### Important Invariance Note

Because shifting the origin ($d_i = x_i - a$) does not change the spread, and scaling by $\frac{1}{h}$ scales the variance by $\frac{1}{h^2}$, the variances of $x_i$, $d_i$, and $u_i$ are linked by:

$$
\sigma_x^2 = \sigma_d^2 = h^2 \sigma_u^2
$$

In words: **Variance is independent of change of origin, but depends on change of scale.**

---

### Example 6: Variance of a Grouped Frequency Distribution

Determine the variance of the following frequency distribution:

| Class | $0 - 2$ | $2 - 4$ | $4 - 6$ | $6 - 8$ | $8 - 10$ | $10 - 12$ |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| Frequency ($f_i$) | $2$ | $7$ | $12$ | $19$ | $9$ | $1$ |

**Idea / Strategy:** Find the class midpoints $x_i$, choose an assumed mean $a = 7$ near the middle with class width $h = 2$, and apply the step-deviation formula.

**Step 1: Construct the computation table.**

| Class | Midpoint ($x_i$) | $f_i$ | $u_i = \frac{x_i - 7}{2}$ | $f_i u_i$ | $f_i u_i^2$ |
| :--- | :---: | :---: | :---: | :---: | :---: |
| $0 - 2$ | $1$ | $2$ | $-3$ | $-6$ | $18$ |
| $2 - 4$ | $3$ | $7$ | $-2$ | $-14$ | $28$ |
| $4 - 6$ | $5$ | $12$ | $-1$ | $-12$ | $12$ |
| $6 - 8$ | $7$ | $19$ | $0$ | $0$ | $0$ |
| $8 - 10$ | $9$ | $9$ | $1$ | $9$ | $9$ |
| $10 - 12$ | $11$ | $1$ | $2$ | $2$ | $4$ |
| **Total** | | $N = 50$ | | $\sum f_i u_i = -21$ | $\sum f_i u_i^2 = 71$ |

**Step 2: Apply the step-deviation formula with $h = 2$.**

$$
\sigma^2 = h^2 \left[ \frac{\sum f_i u_i^2}{N} - \left(\frac{\sum f_i u_i}{N}\right)^2 \right]
$$

$$
\sigma^2 = 2^2 \left[ \frac{71}{50} - \left(\frac{-21}{50}\right)^2 \right] = 4 \left[ 1.42 - (-0.42)^2 \right]
$$

$$
\sigma^2 = 4(1.42 - 0.1764) = 4(1.2436) = 4.9744 \approx 4.97
$$

---

## Standard Results

Memorizing these two standard results saves valuable time in JEE problems, especially when combined with change of origin and scale.

### 1. Variance of the First $n$ Natural Numbers

**Result:** For $1, 2, 3, \dots, n$:

$$
\sigma^2 = \frac{n^2 - 1}{12}
$$

**Step-by-step Proof:**
Here $\bar{x} = \frac{1 + 2 + \dots + n}{n} = \frac{n + 1}{2}$, and $\frac{\sum x_i^2}{n} = \frac{n(n+1)(2n+1)}{6n} = \frac{(n+1)(2n+1)}{6}$.

$$
\sigma^2 = \frac{(n+1)(2n+1)}{6} - \left(\frac{n+1}{2}\right)^2 = (n+1)\left[\frac{2(2n+1) - 3(n+1)}{12}\right] = \frac{(n+1)(n-1)}{12} = \frac{n^2 - 1}{12}
$$

### 2. Variance of an Arithmetic Progression

**Result:** For the A.P. $a, a + d, a + 2d, \dots, a + 2nd$ (which has $2n + 1$ terms):

$$
\sigma^2 = \frac{n(n + 1)d^2}{3}
$$

**Step-by-step Proof:**
Subtract $a$ from each term (change of origin does not affect variance) and divide by $d$ (which divides variance by $d^2$). The A.P. transforms to $0, 1, 2, \dots, 2n$, which is simply a shift of the first $2n + 1$ natural numbers $1, 2, \dots, 2n + 1$.

Using the natural-numbers formula with $2n + 1$ terms:

$$
\text{Var}(0, 1, \dots, 2n) = \frac{(2n + 1)^2 - 1}{12} = \frac{4n^2 + 4n}{12} = \frac{n(n+1)}{3}
$$

Multiplying back by $d^2$ gives:

$$
\sigma^2 = \frac{n(n + 1)d^2}{3}
$$

*(Note: If an A.P. has $k$ terms and common difference $d$, its variance is always $\frac{k^2 - 1}{12} d^2$. Setting $k = 2n + 1$ gives $\frac{(2n+1)^2 - 1}{12} d^2 = \frac{n(n+1)d^2}{3}$.)*

---

### Example 7: Standard Deviation of Consecutive Integers

Find the standard deviation of the distribution $41, 42, 43, \dots, 55$.

**Idea / Strategy:** Shift the origin by subtracting $40$ from every observation so the data becomes $1, 2, \dots, 15$, then apply $\sigma^2 = \frac{n^2 - 1}{12}$.

**Step 1: Shift the origin.**
Since variance is independent of change of origin:

$$
\text{Var}(41, 42, 43, \dots, 55) = \text{Var}(1, 2, 3, \dots, 15)
$$

Here $n = 15$.

**Step 2: Compute variance and S.D.**

$$
\sigma^2 = \frac{15^2 - 1}{12} = \frac{225 - 1}{12} = \frac{224}{12} = \frac{56}{3}
$$

$$
\text{S.D.} = \sigma = \sqrt{\frac{56}{3}}
$$

---

### Example 8: Variance from Shifted Sums

If $\sum_{i=1}^{11} (x_i - 4) = 11$ and $\sum_{i=1}^{11} (x_i - 4)^2 = 44$, find the variance of $x_1, x_2, \dots, x_{11}$.

**Idea / Strategy:** Use the invariance of variance under change of origin: $\text{Var}(x_i) = \text{Var}(x_i - 4)$.

**Step 1: Compute $\text{Var}(x_i - 4)$.**
Let $d_i = x_i - 4$ with $n = 11$:

$$
\text{Var}(x_i - 4) = \frac{44}{11} - \left(\frac{11}{11}\right)^2 = 4 - 1^2 = 3
$$

**Step 2: Conclude $\text{Var}(x_i)$.**

$$
\text{Var}(x_i) = \text{Var}(x_i - 4) = 3
$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Variance (Definition) | $\sigma^2 = \frac{\sum (x_i - \bar{x})^2}{n}$ | Ungrouped data, $n \ge 1$ |
| Standard Deviation | $\sigma = +\sqrt{\sigma^2}$ | Always $\sigma \ge 0$ |
| Computational Form (Ungrouped) | $\sigma^2 = \frac{\sum x_i^2}{n} - \left(\frac{\sum x_i}{n}\right)^2$ | $\bar{x} = \frac{\sum x_i}{n}$ |
| Assumed Mean Form (Ungrouped) | $\sigma^2 = \frac{\sum d_i^2}{n} - \left(\frac{\sum d_i}{n}\right)^2$ | $d_i = x_i - a$ |
| Step Deviation Form (Ungrouped) | $\sigma^2 = h^2 \left(\frac{\sum u_i^2}{n} - \left(\frac{\sum u_i}{n}\right)^2\right)$ | $u_i = \frac{x_i - a}{h}$ |
| Frequency Distribution (Direct) | $\sigma_x^2 = \frac{\sum f_i x_i^2}{N} - \bar{x}^2$ | $N = \sum f_i$ |
| Frequency Distribution (Assumed Mean) | $\sigma_d^2 = \frac{\sum f_i d_i^2}{N} - \left(\frac{\sum f_i d_i}{N}\right)^2$ | $d_i = x_i - a$ |
| Frequency Distribution (Step Deviation) | $\sigma^2 = h^2 \left(\frac{\sum f_i u_i^2}{N} - \left(\frac{\sum f_i u_i}{N}\right)^2\right)$ | $u_i = \frac{x_i - a}{h}$, $\sigma_x^2 = \sigma_d^2 = h^2 \sigma_u^2$ |
| First $n$ Natural Numbers | $\sigma^2 = \frac{n^2 - 1}{12}$ | $1, 2, \dots, n$ |
| A.P. with $2n + 1$ Terms | $\sigma^2 = \frac{n(n+1)d^2}{3}$ | $a, a+d, \dots, a+2nd$ |

---

## Common Mistakes and JEE Traps

1. **Forgetting to multiply by $h^2$ in step deviation:**
   - **Wrong:** $\sigma^2 = h \left(\frac{\sum f_i u_i^2}{N} - \left(\frac{\sum f_i u_i}{N}\right)^2\right)$
   - **Right:** $\sigma^2 = h^2 \left(\frac{\sum f_i u_i^2}{N} - \left(\frac{\sum f_i u_i}{N}\right)^2\right)$ (and for S.D., multiply $\sigma_u$ by $h$).
2. **Confusing variance ($\sigma^2$) with standard deviation ($\sigma$):**
   - **Wrong:** Reporting $\frac{9}{25}$ when the question asks for S.D., or taking $\sqrt{\text{variance}}$ when it asks for variance.
   - **Right:** Always check whether the problem asks for **variance** ($\sigma^2$) or **standard deviation** ($\sigma = +\sqrt{\sigma^2}$).
3. **Forgetting to square the mean (or forgetting to update $n$) when omitting data:**
   - **Wrong:** Dividing by the old $n = 100$ instead of $97$ after omitting $3$ observations, or computing $\frac{\sum x_i^2}{n} - \bar{x}$ without squaring $\bar{x}$.
   - **Right:** Update $n$, $\sum x_i$, and $\sum x_i^2$ together, and always subtract $\bar{x}^2$.
4. **Miscounting terms in the A.P. variance formula:**
   - **Wrong:** Using $\frac{n(n+1)d^2}{3}$ when $n$ is the *total* number of terms.
   - **Right:** $\frac{n(n+1)d^2}{3}$ applies to $a, a+d, \dots, a+2nd$, which has **$2n + 1$** terms (for $k$ terms in general, use $\frac{k^2 - 1}{12} d^2$).

---

## Quick Check (Try It Yourself)

1. Find the variance and standard deviation of the first $7$ natural numbers.

<details>
<summary>Show Answer & Explanation</summary>

Using the standard formula for the first $n$ natural numbers with $n = 7$:

$$\sigma^2 = \frac{n^2 - 1}{12} = \frac{7^2 - 1}{12} = \frac{48}{12} = 4$$

$$\text{S.D.} = \sigma = +\sqrt{4} = 2$$

</details>

2. If the variance of $x_1, x_2, \dots, x_n$ is $9$, what is the variance of $2x_1 + 5, 2x_2 + 5, \dots, 2x_n + 5$?

<details>
<summary>Show Answer & Explanation</summary>

Adding a constant ($+5$) is a change of origin, which does not affect variance. Multiplying every observation by $2$ is a change of scale, which multiplies the variance by $2^2 = 4$.

$$\text{New Variance} = 2^2 \times 9 = 4 \times 9 = 36$$

</details>

3. For $10$ observations, $\sum_{i=1}^{10} (x_i - 5) = 20$ and $\sum_{i=1}^{10} (x_i - 5)^2 = 130$. Find the standard deviation of the observations $x_i$.

<details>
<summary>Show Answer & Explanation</summary>

Let $d_i = x_i - 5$. Using the invariance of variance under change of origin:

$$\sigma_x^2 = \sigma_d^2 = \frac{\sum d_i^2}{n} - \left(\frac{\sum d_i}{n}\right)^2 = \frac{130}{10} - \left(\frac{20}{10}\right)^2 = 13 - 2^2 = 9$$

$$\text{S.D.} = \sigma_x = +\sqrt{9} = 3$$

</details>

