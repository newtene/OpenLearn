# Properties of Variance, Combined Variance, and Coefficient of Variation

## Introduction

Suppose you are comparing the consistency of two batsmen or two manufacturing machines. Both might have the exact same average output, yet one fluctuates wildly while the other stays tightly clustered around its average. **Variance** ($\sigma^2$) and **standard deviation** ($\sigma$) measure this spread of data around the arithmetic mean.

In JEE Main and Advanced, you are rarely asked to compute variance from scratch on raw, small numbers alone. Instead, problems test how variance behaves when data is shifted or scaled, how two separate datasets merge into a combined distribution, and how to compare the relative variability of datasets with different means or units using the **Coefficient of Variation**.

**Prerequisites:** Before starting this lesson, make sure you are comfortable with:
- Arithmetic mean ($\bar{x} = \frac{\sum x_i}{n}$) and combined mean ($\bar{x} = \frac{n_1\bar{x}_1 + n_2\bar{x}_2}{n_1 + n_2}$).
- The basic definition and computational formula for variance:

$$
\sigma^2 = \frac{\sum_{i=1}^{n}(x_i - \bar{x})^2}{n} = \frac{\sum_{i=1}^{n} x_i^2}{n} - \left(\frac{\sum_{i=1}^{n} x_i}{n}\right)^2
$$

---

## Properties of Variance and Standard Deviation: Change of Origin and Scale

![Selection of normal distribution curves showing how changing the mean shifts the center horizontally while changing the variance alters the spread](assets/normal-distribution-mean-variance.webp)
*Figure: Changing the mean shifts the distribution horizontally (change of origin) without altering its spread, whereas changing the variance stretches or compresses the spread (change of scale).*

### 1. Independence from Change of Origin

Imagine measuring the heights of students in a class and then having every student stand on a $10\text{ cm}$ platform. Every height increases by $10\text{ cm}$, so the average height increases by $10\text{ cm}$. However, the *differences* between students' heights do not change at all the spread remains identical.

Mathematically, if $x_1, x_2, \dots, x_n$ have mean $\bar{x}$ and variance $\sigma^2$, and we form a new series $y_i = x_i \pm \lambda$ (where $\lambda$ is any constant), then the new mean is $\bar{y} = \bar{x} \pm \lambda$.

**Proof:**

$$
\text{Var}(x_i \pm \lambda) = \frac{1}{n}\sum_{i=1}^{n} (y_i - \bar{y})^2 = \frac{1}{n}\sum_{i=1}^{n} \big((x_i \pm \lambda) - (\bar{x} \pm \lambda)\big)^2 = \frac{1}{n}\sum_{i=1}^{n} (x_i - \bar{x})^2 = \sigma^2
$$

Thus, **variance and standard deviation are completely independent of change of origin** (adding or subtracting a constant):

$$
\text{Var}(x_i \pm \lambda) = \sigma^2 \quad \text{and} \quad \text{S.D.}(x_i \pm \lambda) = \sigma
$$

### 2. Dependence on Change of Scale

Now suppose instead of adding a constant, we multiply every observation by a constant $\lambda$ (for example, converting meters to centimeters by multiplying by $100$). The deviations from the mean also get multiplied by $\lambda$. Because variance squares the deviations, the variance is multiplied by $\lambda^2$.

Let $y_i = \lambda x_i$. Then $\bar{y} = \lambda \bar{x}$.

**Proof:**

$$
\text{Var}(\lambda x_i) = \frac{1}{n}\sum_{i=1}^{n} (\lambda x_i - \lambda \bar{x})^2 = \frac{\lambda^2}{n}\sum_{i=1}^{n} (x_i - \bar{x})^2 = \lambda^2 \sigma^2
$$

Taking the positive square root gives the standard deviation:

$$
\text{S.D.}(\lambda x_i) = \sqrt{\lambda^2 \sigma^2} = |\lambda|\sigma
$$

Combining both **change of origin and change of scale**, for any linear transformation $y_i = a x_i + b$ (where $a, b$ are constants):

$$
\text{Var}(a x_i + b) = a^2 \sigma^2 \quad \text{and} \quad \text{S.D.}(a x_i + b) = |a|\sigma
$$

Notice that the additive constant $b$ vanishes completely, while the multiplicative constant $a$ scales the variance by $a^2$ and the standard deviation by $|a|$.

**Special Shortcut Formulas (for consecutive integers and arithmetic progressions):**
- Variance of the first $n$ natural numbers $1, 2, \dots, n$:

$$
\sigma^2 = \frac{n^2 - 1}{12}
$$

- Variance of an arithmetic progression $a, a+d, a+2d, \dots, a+2nd$ (which has $2n+1$ terms):

$$
\sigma^2 = \frac{n(n+1)}{3}d^2
$$

---

### Example 1: Standard Deviation by Shifting Origin (Easy)

Find the standard deviation of the distribution $41, 42, 43, \dots, 55$.

**Idea / Strategy:** Computing squares of $41, 42, \dots, 55$ directly is tedious. Subtracting $40$ from every observation shifts the origin to give the first $15$ natural numbers $1, 2, \dots, 15$, without changing the variance or standard deviation.

**Step 1: Shift the origin.**
Subtract $40$ from each term:

$$
\text{Var}(41, 42, 43, \dots, 55) = \text{Var}(1, 2, 3, \dots, 15)
$$

**Step 2: Apply the variance formula for the first $n$ natural numbers.**
Here $n = 15$:

$$
\sigma^2 = \frac{n^2 - 1}{12} = \frac{15^2 - 1}{12} = \frac{225 - 1}{12} = \frac{224}{12} = \frac{56}{3}
$$

**Step 3: Take the positive square root for Standard Deviation.**

$$
\text{S.D.} = \sqrt{\frac{56}{3}}
$$

---

### Example 2: Standard Deviation from Shifted Sums (Medium)

If $\sum_{i=1}^{10}(x_i - 10) = 12$ and $\sum_{i=1}^{10}(x_i - 10)^2 = 18$, then find the standard deviation of $x_1, x_2, \dots, x_{10}$.

**Idea / Strategy:** Define $d_i = x_i - 10$. Since variance is independent of change of origin, $\text{Var}(x_i) = \text{Var}(d_i)$, which we can compute directly from $\sum d_i$ and $\sum d_i^2$.

**Step 1: Set up the shifted variable.**
Let $d_i = x_i - 10$ for $n = 10$ observations. Then:

$$
\sum_{i=1}^{10} d_i = 12, \quad \sum_{i=1}^{10} d_i^2 = 18
$$

**Step 2: Compute the variance of $d_i$.**

$$
\text{Var}(d_i) = \frac{\sum d_i^2}{n} - \left(\frac{\sum d_i}{n}\right)^2 = \frac{18}{10} - \left(\frac{12}{10}\right)^2
$$

$$
\text{Var}(d_i) = \frac{180 - 144}{100} = \frac{36}{100} = \frac{9}{25}
$$

**Step 3: Relate back to $x_i$ and find S.D.**
Since $\text{Var}(x_i) = \text{Var}(x_i - 10) = \frac{9}{25}$ and S.D. is the positive square root:

$$
\text{S.D.}(x_i) = \sqrt{\frac{9}{25}} = \frac{3}{5}
$$

---

### Example 3: Finding Variance from Shifted Observations (Medium)

If $\sum_{i=1}^{11}(x_i - 4) = 11$ and $\sum_{i=1}^{11}(x_i - 4)^2 = 44$, find the variance of $x_1, x_2, \dots, x_{11}$.

**Idea / Strategy:** Use the invariance of variance under a shift of origin ($\text{Var}(x_i) = \text{Var}(x_i - 4)$).

**Step 1: Compute $\text{Var}(x_i - 4)$.**
Here $n = 11$:

$$
\text{Var}(x_i - 4) = \frac{\sum_{i=1}^{11}(x_i - 4)^2}{11} - \left(\frac{\sum_{i=1}^{11}(x_i - 4)}{11}\right)^2 = \frac{44}{11} - \left(\frac{11}{11}\right)^2 = 4 - 1^2 = 3
$$

**Step 2: Conclude $\text{Var}(x_i)$.**
Because subtracting $4$ is a pure change of origin:

$$
\text{Var}(x_i) = \text{Var}(x_i - 4) = 3
$$

---

## Combined Variance of Two Series

When two separate datasets are merged into a single group, the combined variance is **not** simply the weighted average of their individual variances. Why? Because the two groups may have different means! Even if each group has zero internal spread, merging two groups with different means creates spread around the new combined mean.

Let the two series have:
- Sizes: $n_1$ and $n_2$
- Means: $\bar{x}_1$ and $\bar{x}_2$
- Variances: $\sigma_1^2$ and $\sigma_2^2$

First, the **combined mean** $\bar{x}$ is:

$$
\bar{x} = \frac{n_1\bar{x}_1 + n_2\bar{x}_2}{n_1 + n_2}
$$

Define the deviations of the individual means from the combined mean:

$$
d_1 = \bar{x}_1 - \bar{x} = \frac{n_2(\bar{x}_1 - \bar{x}_2)}{n_1 + n_2}, \quad d_2 = \bar{x}_2 - \bar{x} = \frac{n_1(\bar{x}_2 - \bar{x}_1)}{n_1 + n_2}
$$

**Derivation of Combined Variance ($\sigma^2$):**
For the first series, $\sum (x_i - \bar{x})^2 = \sum \big((x_i - \bar{x}_1) + (\bar{x}_1 - \bar{x})\big)^2 = \sum (x_i - \bar{x}_1)^2 + n_1 d_1^2 + 2d_1\sum(x_i - \bar{x}_1)$. Since $\sum(x_i - \bar{x}_1) = 0$, this simplifies to $n_1(\sigma_1^2 + d_1^2)$. Doing the same for the second series gives $n_2(\sigma_2^2 + d_2^2)$. Dividing by $n_1 + n_2$:

$$
\sigma^2 = \frac{n_1(\sigma_1^2 + d_1^2) + n_2(\sigma_2^2 + d_2^2)}{n_1 + n_2}
$$

Splitting the terms and substituting $d_1$ and $d_2$ gives the equivalent direct formula:

$$
\sigma^2 = \frac{n_1\sigma_1^2 + n_2\sigma_2^2}{n_1 + n_2} + \frac{n_1 d_1^2 + n_2 d_2^2}{n_1 + n_2} = \frac{n_1\sigma_1^2 + n_2\sigma_2^2}{n_1 + n_2} + \frac{n_1 n_2}{(n_1 + n_2)^2}(\bar{x}_1 - \bar{x}_2)^2
$$

---

### Example 4: Combined Variance of Two Samples (Medium)

The means of $2$ samples of sizes $50$ and $40$ were found to be $63$ and $54$, and their variances were $81$ and $36$ respectively. Find the variance of the combined sample of size $90$.

**Idea / Strategy:** We can solve this either by recovering $\sum x_i^2$ and $\sum y_i^2$ for each sample, or directly using the combined variance formula. Let us verify both ways.

**Method 1 (Sum of Squares):**

**Step 1: Find $\sum x_i$ and $\sum y_i$.**

$$
\sum x_i = 50 \times 63 = 3150, \quad \sum y_i = 40 \times 54 = 2160
$$

**Step 2: Find $\sum x_i^2$ and $\sum y_i^2$ from the individual variances.**
For the first sample:

$$
81 = \frac{\sum x_i^2}{50} - (63)^2 \implies \sum x_i^2 = 50(81 + 3969) = 50 \times 4050 = 202500
$$

For the second sample:

$$
36 = \frac{\sum y_i^2}{40} - (54)^2 \implies \sum y_i^2 = 40(36 + 2916) = 40 \times 2952 = 118080
$$

**Step 3: Compute the combined variance.**
The combined mean is $\bar{x} = \frac{3150 + 2160}{90} = \frac{5310}{90} = 59$.

$$
\sigma^2 = \frac{\sum x_i^2 + \sum y_i^2}{90} - \left(\frac{\sum x_i + \sum y_i}{90}\right)^2 = \frac{202500 + 118080}{90} - (59)^2
$$

$$
\sigma^2 = \frac{320580}{90} - 3481 = 3562 - 3481 = 81
$$

**Method 2 (Combined Variance Formula Check):**
Using $n_1 = 50, n_2 = 40, \bar{x}_1 = 63, \bar{x}_2 = 54, \sigma_1^2 = 81, \sigma_2^2 = 36$:

$$
\sigma^2 = \frac{50(81) + 40(36)}{90} + \frac{50 \times 40}{90^2}(63 - 54)^2 = \frac{4050 + 1440}{90} + \frac{2000}{8100}(81) = 61 + 20 = 81
$$

---

### Example 5: Finding Two Missing Observations from Mean and Variance (JEE Level)

The mean and variance of $7$ observations are $7$ and $\frac{100}{7}$ respectively. If $5$ of the observations are $2, 4, 7, 11, 10$, find the remaining $2$ observations.

**Idea / Strategy:** Let the two missing observations be $a$ and $b$. Use the mean to find $a + b$, then use the variance definition $\frac{\sum (x_i - \bar{x})^2}{7} = \frac{100}{7}$ to form a quadratic equation in $a$.

**Step 1: Use the mean to find $a + b$.**

$$
\frac{\sum x_i}{7} = 7 \implies 2 + 4 + 7 + 11 + 10 + a + b = 49 \implies 34 + a + b = 49 \implies a + b = 15
$$

**Step 2: Use the variance formula about $\bar{x} = 7$.**

$$
\frac{\sum (x_i - 7)^2}{7} = \frac{100}{7} \implies \sum_{i=1}^{7} (x_i - 7)^2 = 100
$$

Compute the squared deviations for the $5$ known observations:

$$
(2 - 7)^2 + (4 - 7)^2 + (7 - 7)^2 + (11 - 7)^2 + (10 - 7)^2 + (7 - a)^2 + (7 - b)^2 = 100
$$

$$
25 + 9 + 0 + 16 + 9 + (7 - a)^2 + (7 - b)^2 = 100
$$

$$
59 + (7 - a)^2 + (7 - b)^2 = 100 \implies (7 - a)^2 + (7 - b)^2 = 41
$$

**Step 3: Substitute $b = 15 - a$ and solve.**

$$
(7 - a)^2 + (7 - (15 - a))^2 = 41 \implies (7 - a)^2 + (a - 8)^2 = 41
$$

$$
(49 - 14a + a^2) + (a^2 - 16a + 64) = 41
$$

$$
2a^2 - 30a + 113 = 41 \implies 2a^2 - 30a + 72 = 0 \implies a^2 - 15a + 36 = 0
$$

$$
(a - 3)(a - 12) = 0 \implies a = 3 \text{ or } a = 12
$$

If $a = 3$, then $b = 12$ (and vice versa). Thus, the remaining two observations are $3$ and $12$.

---

### Example 6: Effect of a Misread Observation on Variance (JEE Level)

The mean and variance of $10$ numbers were calculated as $11.3$ and $3.3$ respectively. It was subsequently found that one of the numbers was misread as $10$ instead of $12$. How does the variance change, and what is the actual variance?

**Idea / Strategy:** Remove the incorrect value ($10$) from both $\sum x_i$ and $\sum x_i^2$, add the correct value ($12$) and its square ($144$), and recompute the variance.

**Step 1: Find the sum of the $9$ correct observations.**

$$
\sum_{i=1}^{10} x_i = 10 \times 11.3 = 113 \implies \sum_{i=1}^{9} x_i = 113 - 10 = 103
$$

**Step 2: Find the sum of squares of the $9$ correct observations.**

$$
3.3 = \frac{\sum_{i=1}^{9} x_i^2 + 10^2}{10} - (11.3)^2
$$

$$
\sum_{i=1}^{9} x_i^2 + 100 = 10(3.3 + 127.69) = 1309.9 \implies \sum_{i=1}^{9} x_i^2 = 1209.9
$$

**Step 3: Compute the actual mean and actual variance.**

$$
\bar{x}_{\text{actual}} = \frac{103 + 12}{10} = \frac{115}{10} = 11.5
$$

$$
\sigma_{\text{actual}}^2 = \frac{1209.9 + 12^2}{10} - (11.5)^2 = \frac{1209.9 + 144}{10} - 132.25 = 135.39 - 132.25 = 3.14
$$

Since $3.14 < 3.3$, the **variance decreases** to $3.14$.

---

## Coefficient of Standard Deviation and Coefficient of Variation

Standard deviation has the same units as the data (for example, centimeters or rupees). That creates a problem when comparing two datasets with different units or very different averages. A standard deviation of $5\text{ kg}$ means something very different for elephants (average $4000\text{ kg}$) than for newborn babies (average $3.5\text{ kg}$).

![Two distributions with the same mean but different standard deviations illustrating low versus high spread](assets/comparison-standard-deviations.webp)
*Figure: Distributions with smaller standard deviation are more tightly clustered around the mean, leading to a lower Coefficient of Variation when means are equal.*

To make a fair, unitless comparison of spread relative to the mean, we define:

1. **Coefficient of Standard Deviation:**

$$
\text{Coefficient of S.D.} = \frac{\sigma}{\bar{x}}
$$

2. **Coefficient of Variation (C.V.):**

$$
\text{C.V.} = \frac{\sigma}{\bar{x}} \times 100 \quad (\text{expressed in percentage})
$$

Note that $\bar{x} \neq 0$ is required for both quantities to be defined. A **smaller C.V.** indicates greater consistency (less relative variability), while a **larger C.V.** indicates greater relative spread.

---

### Example 7: Finding Coefficient of Variation from Variance and Mean (Easy)

Suppose a series of observations has mean $\bar{x} = 50$ and variance $\sigma^2 = 100$. Find its Coefficient of S.D. and Coefficient of Variation.

**Idea / Strategy:** First take the positive square root of variance to get the standard deviation $\sigma$, then divide by the mean $\bar{x}$.

**Step 1: Find the standard deviation $\sigma$.**

$$
\sigma = \sqrt{\sigma^2} = \sqrt{100} = 10
$$

**Step 2: Compute Coefficient of S.D. and C.V.**

$$
\text{Coefficient of S.D.} = \frac{\sigma}{\bar{x}} = \frac{10}{50} = 0.2
$$

$$
\text{C.V.} = \frac{\sigma}{\bar{x}} \times 100 = 0.2 \times 100 = 20\%
$$

---

### Example 8: Comparing Consistency Using Coefficient of Variation (Medium)

Two series $A$ and $B$ have the following statistics:
- Series $A$: mean $\bar{x}_A = 40$, standard deviation $\sigma_A = 8$
- Series $B$: mean $\bar{x}_B = 60$, standard deviation $\sigma_B = 9$

Which series has greater variability, and which is more consistent?

**Idea / Strategy:** Even though $\sigma_B = 9 > \sigma_A = 8$, their means are different. We must compare their Coefficients of Variation.

**Step 1: Compute C.V. for Series $A$.**

$$
\text{C.V.}_A = \frac{\sigma_A}{\bar{x}_A} \times 100 = \frac{8}{40} \times 100 = 20\%
$$

**Step 2: Compute C.V. for Series $B$.**

$$
\text{C.V.}_B = \frac{\sigma_B}{\bar{x}_B} \times 100 = \frac{9}{60} \times 100 = 15\%
$$

**Step 3: Interpret the result.**
Since $\text{C.V.}_A (20\%) > \text{C.V.}_B (15\%)$, **Series $A$ has greater relative variability**, and **Series $B$ is more consistent**.

---

### Example 9: Empirical Relation Between Mean, Median, and Mode (Easy)

If the difference between mean and mode of a moderately asymmetric distribution is $3$, find the difference between mean and median.

**Idea / Strategy:** Use the empirical formula $\text{Mode} = 3\,\text{Median} - 2\,\text{Mean}$ and substitute $\text{Mode} = \text{Mean} - 3$.

**Step 1: Write the empirical relation.**

$$
\text{Mode} + 2\,\text{Mean} = 3\,\text{Median}
$$

**Step 2: Substitute $\text{Mode} = \text{Mean} - 3$.**

$$
(\text{Mean} - 3) + 2\,\text{Mean} = 3\,\text{Median}
$$

$$
3\,\text{Mean} - 3 = 3\,\text{Median} \implies 3(\text{Mean} - \text{Median}) = 3 \implies \text{Mean} - \text{Median} = 1
$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Change of Origin | $\text{Var}(x_i \pm \lambda) = \sigma^2$, $\text{S.D.}(x_i \pm \lambda) = \sigma$ | $\lambda \in \mathbb{R}$ |
| Change of Scale | $\text{Var}(\lambda x_i) = \lambda^2\sigma^2$, $\text{S.D.}(\lambda x_i) = \|\lambda\|\sigma$ | $\lambda \in \mathbb{R}$ |
| Linear Transformation | $\text{Var}(ax_i + b) = a^2\sigma^2$, $\text{S.D.}(ax_i + b) = \|a\|\sigma$ | $a, b \in \mathbb{R}$ |
| Variance of first $n$ natural numbers | $\sigma^2 = \frac{n^2 - 1}{12}$ | $n \in \mathbb{N}$ |
| Variance of A.P. $a, a+d, \dots, a+2nd$ | $\sigma^2 = \frac{n(n+1)}{3}d^2$ | $2n+1$ terms |
| Combined Variance (with $d_1, d_2$) | $\sigma^2 = \frac{n_1(\sigma_1^2 + d_1^2) + n_2(\sigma_2^2 + d_2^2)}{n_1 + n_2}$ | $d_1 = \bar{x}_1 - \bar{x},\; d_2 = \bar{x}_2 - \bar{x}$ |
| Combined Variance (direct form) | $\sigma^2 = \frac{n_1\sigma_1^2 + n_2\sigma_2^2}{n_1 + n_2} + \frac{n_1 n_2}{(n_1 + n_2)^2}(\bar{x}_1 - \bar{x}_2)^2$ | $n_1, n_2 > 0$ |
| Coefficient of S.D. | $\frac{\sigma}{\bar{x}}$ | $\bar{x} \neq 0$ |
| Coefficient of Variation (C.V.) | $\frac{\sigma}{\bar{x}} \times 100$ | $\bar{x} \neq 0$ (in $\%$) |

---

## Common Mistakes and JEE Traps

1. **Forgetting the absolute value on S.D. when scaling by a negative number:**
   - **Wrong:** If $y_i = -3x_i + 5$, then $\text{S.D.}(y_i) = -3\,\text{S.D.}(x_i)$.
   - **Right:** Standard deviation is always non-negative, so $\text{S.D.}(y_i) = |-3|\,\text{S.D.}(x_i) = 3\,\text{S.D.}(x_i)$, while $\text{Var}(y_i) = (-3)^2\text{Var}(x_i) = 9\text{Var}(x_i)$.

2. **Confusing Variance with Standard Deviation in linear scaling:**
   - **Wrong:** $\text{Var}(2x_i + 3) = 2\sigma^2$.
   - **Right:** Variance scales by the **square** of the coefficient: $\text{Var}(2x_i + 3) = 2^2\sigma^2 = 4\sigma^2$.

3. **Taking a simple weighted average for Combined Variance:**
   - **Wrong:** $\sigma^2 = \frac{n_1\sigma_1^2 + n_2\sigma_2^2}{n_1 + n_2}$.
   - **Right:** That only holds if $\bar{x}_1 = \bar{x}_2$. Otherwise, you must include the between-group term $\frac{n_1 n_2}{(n_1 + n_2)^2}(\bar{x}_1 - \bar{x}_2)^2$.

4. **Using $\text{Var}(x_i)$ directly as $\sigma$ in Coefficient of Variation:**
   - **Wrong:** $\text{C.V.} = \frac{\sigma^2}{\bar{x}} \times 100$.
   - **Right:** C.V. uses the **standard deviation** $\sigma$, not the variance $\sigma^2$: $\text{C.V.} = \frac{\sigma}{\bar{x}} \times 100$.

---

## Quick Check (Try It Yourself)

1. If the standard deviation of $x_1, x_2, \dots, x_n$ is $4$, find the variance of $3x_1 - 7, 3x_2 - 7, \dots, 3x_n - 7$.

<details>
<summary>Show Answer & Explanation</summary>

Given $\sigma_x = 4$, so $\text{Var}(x_i) = \sigma_x^2 = 16$.

For the transformation $y_i = 3x_i - 7$, subtracting $7$ (change of origin) does not affect variance, and multiplying by $3$ (change of scale) multiplies variance by $3^2 = 9$:

$$\text{Var}(3x_i - 7) = 3^2 \times \text{Var}(x_i) = 9 \times 16 = 144$$

</details>

2. Two series of $20$ observations each have variances $5$ and $9$, and their means are $10$ and $14$ respectively. Find the combined variance of all $40$ observations.

<details>
<summary>Show Answer & Explanation</summary>

Here $n_1 = 20, n_2 = 20, \sigma_1^2 = 5, \sigma_2^2 = 9, \bar{x}_1 = 10, \bar{x}_2 = 14$.

Using the combined variance formula:

$$\sigma^2 = \frac{n_1\sigma_1^2 + n_2\sigma_2^2}{n_1 + n_2} + \frac{n_1 n_2}{(n_1 + n_2)^2}(\bar{x}_1 - \bar{x}_2)^2$$

$$\sigma^2 = \frac{20(5) + 20(9)}{40} + \frac{20 \times 20}{40^2}(10 - 14)^2 = \frac{280}{40} + \frac{400}{1600}(16) = 7 + 4 = 11$$

</details>

3. A distribution has a Coefficient of Variation of $25\%$ and a mean of $48$. Find its variance.

<details>
<summary>Show Answer & Explanation</summary>

Using $\text{C.V.} = \frac{\sigma}{\bar{x}} \times 100$:

$$25 = \frac{\sigma}{48} \times 100 \implies \sigma = \frac{25 \times 48}{100} = 12$$

Therefore, the variance is:

$$\sigma^2 = 12^2 = 144$$

</details>

