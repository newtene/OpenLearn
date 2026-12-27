# Measures of Central Tendency and Arithmetic Mean

## Introduction

Suppose you are comparing the test performance of two batches of JEE aspirants, each with 100 students. Reading 200 individual scores tells you very little at a glance. What you really want is a single representative number that captures where the scores cluster a central value around which the rest of the data gathers.

In statistics, an **average value** of a distribution is a value of the variable that is representative of the whole distribution. Because average values generally lie in the central part of the distribution, they are called **measures of central tendency**.

Think of the arithmetic mean as the **balance point (fulcrum)** of a seesaw: if every data point is placed as an equal weight along a number line, the mean is the exact point where the seesaw balances horizontally.

Before diving in, make sure you are comfortable with:

- Basic summation notation ($\sum_{i=1}^n x_i$)
- Standard algebraic identities and sums of arithmetic and geometric progressions ($\sum k$, $\sum k^2$, $\sum k^3$, and $\sum r^k$)

---

## Classification of Measures of Central Tendency

The five standard measures of central tendency fall into two broad groups:

![Comparison of arithmetic mean, median, and mode on skewed distributions](assets/mean-median-mode-comparison.webp)
*Figure: Relative positions of the arithmetic mean, median, and mode on two distributions with different skewness.*

```mermaid
flowchart TD
    A["Measures of Central Tendency"] --> B["Mathematical Averages"]
    A --> C["Positional Averages"]
    B --> D["Arithmetic Mean (A.M.)"]
    B --> E["Geometric Mean (G.M.)"]
    B --> F["Harmonic Mean (H.M.)"]
    C --> G["Median"]
    C --> H["Mode"]
```

| Category | Measure | Core Idea |
| :--- | :--- | :--- |
| Mathematical Average | Arithmetic Mean (A.M.) | Sum of all observations divided by the total count |
| Mathematical Average | Geometric Mean (G.M.) | $n$-th root of the product of $n$ positive observations |
| Mathematical Average | Harmonic Mean (H.M.) | Reciprocal of the arithmetic mean of reciprocals |
| Positional Average | Median | Middle value when observations are sorted in order |
| Positional Average | Mode | Value that occurs with the maximum frequency |

In this lesson, we focus on **Arithmetic Mean (A.M.)** and all its computational methods, variations, and properties.

---

## Arithmetic Mean for Ungrouped Distribution

When data is given simply as a raw list of $n$ individual observations $x_1, x_2, \dots, x_n$ (with $n \in \mathbb{Z}^+$, $n \ge 1$), the **arithmetic mean** ($\bar{x}$) is the total sum of the observations divided by the number of observations:

$$
\bar{x} = \frac{x_1 + x_2 + \dots + x_n}{n} = \frac{1}{n} \sum_{i=1}^n x_i
$$

Rearranging this definition gives a fundamental identity used constantly in JEE problems:

$$
\sum_{i=1}^n x_i = n\bar{x}
$$

In plain English: **Total Sum = (Number of Observations) $\times$ (Mean)**. Whenever you are given the mean of a group, you immediately know the sum of all its elements.

### Example 1: Finding the Overall Mean from Group Means

In a group of $30$ observations, the mean of the first $10$ observations is $12$ and the mean of the last $20$ observations is $9$. Find the mean of the whole distribution.

**Idea / Strategy:** Use $\sum x_i = n\bar{x}$ to find the sum of each subgroup, add them to get the total sum of all $30$ observations, and divide by $30$.

1. Find the sum of the first $10$ observations:

   

$$
\text{Sum}_1 = 10 \times 12 = 120
$$

2. Find the sum of the last $20$ observations:

   

$$
\text{Sum}_2 = 20 \times 9 = 180
$$

3. Find the total sum of all $30$ observations:

   

$$
\sum_{i=1}^{30} x_i = 120 + 180 = 300
$$

4. Divide by the total number of observations ($n = 30$):

   

$$
\bar{x} = \frac{300}{30} = 10
$$

The mean of the whole distribution is $10$.

### Example 2: Finding $n$ from the Mean of Squares of Natural Numbers

The mean of $n$ observations $1^2, 2^2, 3^2, \dots, n^2$ is $\frac{46n}{11}$. Find the value of $n$.

**Idea / Strategy:** Express the mean using the formula for the sum of squares of the first $n$ natural numbers, $\sum_{k=1}^n k^2 = \frac{n(n+1)(2n+1)}{6}$, and solve the resulting quadratic equation for $n \in \mathbb{Z}^+$.

1. Write the expression for the mean of the $n$ observations:

   

$$
\bar{x} = \frac{1^2 + 2^2 + 3^2 + \dots + n^2}{n}
$$

2. Substitute $\bar{x} = \frac{46n}{11}$ and the sum of squares formula (valid for $n \ge 1$):

   

$$
\frac{46n}{11} = \frac{n(n+1)(2n+1)}{6n}
$$

3. Cancel $n$ on the right-hand side (since $n \neq 0$):

   

$$
\frac{46n}{11} = \frac{(n+1)(2n+1)}{6}
$$

4. Cross-multiply and expand:

   

$$
6 \times 46n = 11(2n^2 + 3n + 1)
$$

   

$$
276n = 22n^2 + 33n + 11
$$

   

$$
22n^2 - 243n + 11 = 0
$$

5. Factor the quadratic equation:

   

$$
(n - 11)(22n - 1) = 0
$$

6. Since $n$ represents the number of observations, $n$ must be a positive integer ($n \in \mathbb{Z}^+$), which rules out $n = \frac{1}{22}$.

Therefore, $n = 11$.

### Example 3: Arithmetic Mean of a Geometric Series

Find the arithmetic mean of the series $1, 2, 4, 8, 16, \dots, 2^n$.

**Idea / Strategy:** Carefully count the total number of terms first (from $2^0$ to $2^n$ there are $n + 1$ terms, not $n$), then sum the geometric progression.

1. Identify the terms as powers of $2$: $2^0, 2^1, 2^2, \dots, 2^n$. The total number of terms is $n + 1$.
2. Sum the geometric progression with first term $a = 1$, common ratio $r = 2$, and $n + 1$ terms:

   

$$
S = \frac{1 \cdot (2^{n+1} - 1)}{2 - 1} = 2^{n+1} - 1
$$

3. Divide the sum by the number of terms ($n + 1$):

   

$$
\bar{x} = \frac{2^{n+1} - 1}{n + 1}
$$

The arithmetic mean of the series is $\frac{2^{n+1} - 1}{n + 1}$.

---

## Arithmetic Mean for Frequency Distributions (Ungrouped and Grouped)

When observations repeat many times, listing every value individually is tedious. Instead, we record each distinct value $x_i$ along with its frequency $f_i$ (the number of times $x_i$ occurs).

1. **Ungrouped Frequency Distribution:** If $x_1, x_2, \dots, x_n$ are $n$ values of the variate with respective frequencies $f_1, f_2, \dots, f_n$, then the total number of observations is $N = \sum_{i=1}^n f_i$ (with $N > 0$), and the arithmetic mean is:

   

$$
\bar{x} = \frac{f_1 x_1 + f_2 x_2 + \dots + f_n x_n}{f_1 + f_2 + \dots + f_n} = \frac{\sum_{i=1}^n f_i x_i}{N}
$$

2. **Grouped Frequency Distribution:** When data is given in class intervals (such as $0\text{--}10$, $10\text{--}20$, etc.), we find the **midpoint** (class mark) of each class:

   

$$
x_i = \frac{\text{Lower limit} + \text{Upper limit}}{2}
$$

   This converts the grouped distribution into an ungrouped frequency distribution, after which we apply the exact same formula $\bar{x} = \frac{\sum_{i=1}^n f_i x_i}{N}$.

### Example 4: Arithmetic Mean of an Ungrouped Frequency Distribution

Find the arithmetic mean of the following frequency distribution:

| $x_i$ | 5 | 8 | 11 | 14 | 17 |
| :--- | :---: | :---: | :---: | :---: | :---: |
| $f_i$ | 4 | 5 | 6 | 10 | 20 |

**Idea / Strategy:** Compute $N = \sum f_i$ and $\sum f_i x_i$, then divide $\sum f_i x_i$ by $N$.

1. Calculate the total frequency $N$:

   

$$
N = \sum f_i = 4 + 5 + 6 + 10 + 20 = 45
$$

2. Calculate the sum of products $\sum f_i x_i$:

   

$$
\sum f_i x_i = (5 \times 4) + (8 \times 5) + (11 \times 6) + (14 \times 10) + (17 \times 20)
$$

   

$$
\sum f_i x_i = 20 + 40 + 66 + 140 + 340 = 606
$$

3. Divide by $N = 45$:

   

$$
\bar{x} = \frac{606}{45} = \frac{202}{15} \approx 13.47
$$

The arithmetic mean is $13.47$.

---

## Short Method (Assumed Mean Method) by Change of Origin

When the values $x_i$ are large (for example, $800, 820, 900, \dots$), multiplying $f_i x_i$ directly is error-prone. Instead, we pick a convenient central value $a$ (called the **assumed mean**) and measure how far each $x_i$ lies from $a$. This shift of reference point is called a **change of origin**.

Let the deviation of $x_i$ from $a$ be:

$$
d_i = x_i - a \implies x_i = a + d_i
$$

**Derivation:** Substitute $x_i = a + d_i$ into the frequency mean formula:

$$
\bar{x} = \frac{\sum_{i=1}^n f_i (a + d_i)}{N} = \frac{a \sum_{i=1}^n f_i + \sum_{i=1}^n f_i d_i}{N} = \frac{aN}{N} + \frac{\sum_{i=1}^n f_i d_i}{N}
$$

$$
\bar{x} = a + \frac{\sum_{i=1}^n f_i d_i}{N}
$$

---

## Step Deviation Method by Change of Origin and Scale

If every deviation $d_i = x_i - a$ is divisible by a common positive number $h > 0$ (for example, the class width in a grouped distribution), we can shrink the numbers even further by dividing by $h$. Shifting by $a$ is a **change of origin**, and dividing by $h$ is a **change of scale**.

Define the scaled deviation:

$$
u_i = \frac{d_i}{h} = \frac{x_i - a}{h} \implies d_i = h u_i
$$

**Derivation:** Substitute $d_i = h u_i$ into the assumed mean formula:

$$
\bar{x} = a + \frac{\sum_{i=1}^n f_i (h u_i)}{N} = a + \left(\frac{\sum_{i=1}^n f_i u_i}{N}\right) h
$$

### Example 5: Computing Mean Wages Using the Step Deviation Method

Find the arithmetic mean of the following frequency distribution of daily wages:

| Wage (in Rs.) | 800 | 820 | 860 | 900 | 920 | 980 | 1000 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| No. of Workers ($f_i$) | 7 | 14 | 19 | 24 | 20 | 11 | 5 |

**Idea / Strategy:** Choose a central assumed mean $a = 900$. Notice all deviations $x_i - 900$ are multiples of $h = 20$, so use the step deviation method to keep the arithmetic tiny.

1. Set $a = 900$ and $h = 20$, then build the computation table:

| $x_i$ | $f_i$ | $d_i = x_i - 900$ | $u_i = \frac{d_i}{20}$ | $f_i u_i$ |
| :---: | :---: | :---: | :---: | :---: |
| 800 | 7 | $-100$ | $-5$ | $-35$ |
| 820 | 14 | $-80$ | $-4$ | $-56$ |
| 860 | 19 | $-40$ | $-2$ | $-38$ |
| 900 | 24 | $0$ | $0$ | $0$ |
| 920 | 20 | $20$ | $1$ | $20$ |
| 980 | 11 | $80$ | $4$ | $44$ |
| 1000 | 5 | $100$ | $5$ | $25$ |
| **Total** | $N = 100$ | | | $\sum f_i u_i = -40$ |

2. Apply the step deviation formula:

   

$$
\bar{x} = a + \left(\frac{\sum f_i u_i}{N}\right) h
$$

   

$$
\bar{x} = 900 + \left(\frac{-40}{100}\right) \times 20 = 900 - 8 = 892
$$

The arithmetic mean wage is Rs. $892$.

---

## Weighted Mean

Sometimes, different observations do not carry equal importance. If $x_1, x_2, \dots, x_n$ are $n$ values of a variate with respective weights $w_1, w_2, \dots, w_n$ (where $\sum_{i=1}^n w_i \neq 0$), their **weighted mean** ($\text{W.M.}$) is:

$$
\text{W.M.} = \frac{w_1 x_1 + w_2 x_2 + \dots + w_n x_n}{w_1 + w_2 + \dots + w_n} = \frac{\sum_{i=1}^n w_i x_i}{\sum_{i=1}^n w_i}
$$

Notice that the frequency mean $\frac{\sum f_i x_i}{\sum f_i}$ is simply a special case of the weighted mean where the weights are the frequencies $f_i$.

### Example 6: Weighted Mean of Natural Numbers with Quadratic Weights

Find the weighted mean of the first $n$ natural numbers when their weights are equal to their squares respectively.

**Idea / Strategy:** Here $x_i = i$ and $w_i = i^2$ for $i = 1, 2, \dots, n$. Substitute into the weighted mean formula and use the standard summation formulas for $\sum i^3$ and $\sum i^2$.

1. Write the weighted mean expression:

   

$$
\text{W.M.} = \frac{1 \cdot 1^2 + 2 \cdot 2^2 + \dots + n \cdot n^2}{1^2 + 2^2 + \dots + n^2} = \frac{1^3 + 2^3 + \dots + n^3}{1^2 + 2^2 + \dots + n^2}
$$

2. Substitute the standard summation identities (for $n \ge 1$):

   

$$
\sum_{i=1}^n i^3 = \left[\frac{n(n+1)}{2}\right]^2, \qquad \sum_{i=1}^n i^2 = \frac{n(n+1)(2n+1)}{6}
$$

3. Divide the two expressions:

   

$$
\text{W.M.} = \frac{\left[\frac{n(n+1)}{2}\right]^2}{\frac{n(n+1)(2n+1)}{6}} = \frac{n^2(n+1)^2}{4} \times \frac{6}{n(n+1)(2n+1)}
$$

4. Simplify common factors $n(n+1)$ and $\frac{6}{4} = \frac{3}{2}$:

   

$$
\text{W.M.} = \frac{3n(n+1)}{2(2n+1)}
$$

The required weighted mean is $\frac{3n(n+1)}{2(2n+1)}$.

---

## Combined Mean

Suppose we have $k$ separate series with sizes $n_1, n_2, \dots, n_k$ and respective means $\bar{x}_1, \bar{x}_2, \dots, \bar{x}_k$. Since the sum of the $j$-th series is $n_j \bar{x}_j$, the total sum across all $k$ series is $\sum_{j=1}^k n_j \bar{x}_j$ and the total count is $\sum_{j=1}^k n_j$. Thus, the **combined mean** ($\bar{x}$) is:

$$
\bar{x} = \frac{n_1 \bar{x}_1 + n_2 \bar{x}_2 + \dots + n_k \bar{x}_k}{n_1 + n_2 + \dots + n_k} = \frac{\sum_{j=1}^k n_j \bar{x}_j}{\sum_{j=1}^k n_j}
$$

For the most common case of two series ($k = 2$):

$$
\bar{x} = \frac{n_1 \bar{x}_1 + n_2 \bar{x}_2}{n_1 + n_2}
$$

Notice that the combined mean is a weighted mean of the individual group means, weighted by their group sizes $n_j$.

### Example 7: Finding Group Proportions from Combined Mean Salary

The average salary of male employees in a firm was Rs. $5200$ and that of female employees was Rs. $4200$. The mean salary of all employees was Rs. $5000$. Find the percentage of male employees in the firm.

**Idea / Strategy:** Let $n_1$ and $n_2$ be the numbers of male and female employees. Use the two-group combined mean formula to find the ratio $n_1 : n_2$, then convert to a percentage.

1. Set up the combined mean equation with $\bar{x}_1 = 5200$, $\bar{x}_2 = 4200$, and $\bar{x} = 5000$:

   

$$
5000 = \frac{5200 n_1 + 4200 n_2}{n_1 + n_2}
$$

2. Cross-multiply and collect $n_1$ and $n_2$ terms:

   

$$
5000 n_1 + 5000 n_2 = 5200 n_1 + 4200 n_2
$$

   

$$
800 n_2 = 200 n_1 \implies n_1 = 4 n_2
$$

3. Compute the percentage of male employees:

   

$$
\text{Percentage of males} = \frac{n_1}{n_1 + n_2} \times 100 = \frac{4n_2}{4n_2 + n_2} \times 100 = \frac{4}{5} \times 100 = 80\%
$$

Male employees make up $80\%$ of the firm.

---

## Properties of Arithmetic Mean

Understanding these four properties lets you solve conceptual and algebraic JEE problems in seconds without brute-force arithmetic.

![Seesaw balanced at the arithmetic mean of data points](assets/seesaw-arithmetic-mean.webp)
*Figure: The arithmetic mean acts as the balance point (fulcrum) where the sum of signed deviations on both sides is zero.*

### Property 1: Zero Sum of Deviations from the Mean

The algebraic sum of deviations of all observations from their arithmetic mean is always zero:

$$
\sum_{i=1}^n (x_i - \bar{x}) = 0 \qquad \text{and} \qquad \sum_{i=1}^n f_i(x_i - \bar{x}) = 0
$$

**Proof:**

$$
\sum_{i=1}^n (x_i - \bar{x}) = \sum_{i=1}^n x_i - \sum_{i=1}^n \bar{x} = n\bar{x} - n\bar{x} = 0
$$

Similarly, for a frequency distribution with $N = \sum_{i=1}^n f_i$:

$$
\sum_{i=1}^n f_i(x_i - \bar{x}) = \sum_{i=1}^n f_i x_i - \bar{x} \sum_{i=1}^n f_i = N\bar{x} - \bar{x}N = 0
$$

### Property 2: Minimum Sum of Squared Deviations

The sum of the squares of deviations of the observations from their arithmetic mean is **minimum**:

$$
\sum_{i=1}^n (x_i - \bar{x})^2 \le \sum_{i=1}^n (x_i - a)^2
$$

where $a$ is any real number (any central value), with equality holding if and only if $a = \bar{x}$.

**Proof:** Write $x_i - a = (x_i - \bar{x}) + (\bar{x} - a)$ and square both sides:

$$
\sum_{i=1}^n (x_i - a)^2 = \sum_{i=1}^n \left[(x_i - \bar{x}) + (\bar{x} - a)\right]^2
$$

$$
= \sum_{i=1}^n (x_i - \bar{x})^2 + 2(\bar{x} - a)\sum_{i=1}^n (x_i - \bar{x}) + \sum_{i=1}^n (\bar{x} - a)^2
$$

By Property 1, $\sum_{i=1}^n (x_i - \bar{x}) = 0$, so the middle term vanishes:

$$
\sum_{i=1}^n (x_i - a)^2 = \sum_{i=1}^n (x_i - \bar{x})^2 + n(\bar{x} - a)^2
$$

Since $n(\bar{x} - a)^2 \ge 0$, we obtain $\sum_{i=1}^n (x_i - \bar{x})^2 \le \sum_{i=1}^n (x_i - a)^2$, with minimum achieved at $a = \bar{x}$.

### Property 3: Effect of Change of Origin and Scale

Unlike variance (which ignores shifts), the **arithmetic mean is affected by both change of origin and change of scale**. If the A.M. of $x_1, x_2, \dots, x_n$ is $\bar{x}$, and $\lambda, a, b$ are constants, then:

1. A.M. of $x_1 \pm \lambda, x_2 \pm \lambda, \dots, x_n \pm \lambda$ is $\bar{x} \pm \lambda$
2. A.M. of $\lambda x_1, \lambda x_2, \dots, \lambda x_n$ is $\lambda \bar{x}$
3. A.M. of $a x_1 \pm b, a x_2 \pm b, \dots, a x_n \pm b$ is $a \bar{x} \pm b$

**Proof (for $y_i = a x_i \pm b$):**

$$
\bar{y} = \frac{1}{n} \sum_{i=1}^n (a x_i \pm b) = a \left(\frac{1}{n} \sum_{i=1}^n x_i\right) \pm \frac{1}{n} \sum_{i=1}^n b = a\bar{x} \pm b
$$

### Property 4: Independence from Assumed Mean

The arithmetic mean $\bar{x}$ is **not affected by any change in the assumed mean** $a$ used during computation. Different choices of $a$ shift $d_i = x_i - a$ in one direction and $a$ in the opposite direction, leaving $a + \frac{\sum f_i d_i}{N}$ invariant.

### Example 8: Updating the Mean After Deleting and Adding Observations

The mean of $16$ observations is $16$. If one observation of value $16$ is deleted and $3$ observations $3, 4, 5$ are added to this set, find the mean of the new set of observations.

**Idea / Strategy:** Find the original sum using $\sum x_i = n\bar{x}$, adjust the sum and the count $n$ separately, and divide the new sum by the new count.

1. Compute the original sum of the $16$ observations:

   

$$
\text{Original sum} = 16 \times 16 = 256
$$

2. Update the sum after deleting $16$ and adding $3, 4, 5$:

   

$$
\text{New sum} = 256 - 16 + (3 + 4 + 5) = 240 + 12 = 252
$$

3. Update the number of observations:

   

$$
n_{\text{new}} = 16 - 1 + 3 = 18
$$

4. Compute the new mean:

   

$$
\bar{x}_{\text{new}} = \frac{252}{18} = 14
$$

The mean of the new set of observations is $14$.

### Example 9: Finding a Replacement Observation from the Updated Mean

The mean age of $25$ teachers in a school is $40$ years. A teacher retires at the age of $60$ years and a new teacher is appointed in their place. If the new mean age of teachers in the school is $39$ years, find the age of the newly appointed teacher.

**Idea / Strategy:** Replacing one teacher leaves the total count $n = 25$ unchanged. Express the new sum in terms of the unknown age $x$ and equate to $25 \times 39$.

1. Find the original sum of ages of the $25$ teachers:

   

$$
\text{Original sum} = 25 \times 40 = 1000 \text{ years}
$$

2. Let the age of the newly appointed teacher be $x$ years. After the $60$-year-old teacher retires and the new teacher joins, the new sum is:

   

$$
\text{New sum} = 1000 - 60 + x = 940 + x
$$

3. Since the number of teachers remains $25$ and the new mean is $39$:

   

$$
39 = \frac{940 + x}{25}
$$

4. Solve for $x$:

   

$$
940 + x = 25 \times 39 = 975 \implies x = 975 - 940 = 35
$$

The age of the newly appointed teacher is $35$ years.

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Ungrouped A.M. | $\bar{x} = \frac{1}{n}\sum_{i=1}^n x_i$, $\sum x_i = n\bar{x}$ | $n \in \mathbb{Z}^+$, $n \ge 1$ |
| Frequency A.M. | $\bar{x} = \frac{\sum_{i=1}^n f_i x_i}{N}$ | $N = \sum_{i=1}^n f_i > 0$ |
| Grouped A.M. | $\bar{x} = \frac{\sum_{i=1}^n f_i x_i}{N}$ | $x_i$ = class midpoint |
| Assumed Mean Method | $\bar{x} = a + \frac{\sum f_i d_i}{N}$ | $d_i = x_i - a$ |
| Step Deviation Method | $\bar{x} = a + \left(\frac{\sum f_i u_i}{N}\right)h$ | $u_i = \frac{x_i - a}{h}$, $h > 0$ |
| Weighted Mean | $\text{W.M.} = \frac{\sum_{i=1}^n w_i x_i}{\sum_{i=1}^n w_i}$ | $\sum_{i=1}^n w_i \neq 0$ |
| Combined Mean | $\bar{x} = \frac{\sum_{j=1}^k n_j \bar{x}_j}{\sum_{j=1}^k n_j}$ | $n_j > 0$, $\sum n_j > 0$ |
| Sum of Deviations | $\sum (x_i - \bar{x}) = 0$, $\sum f_i (x_i - \bar{x}) = 0$ | Holds for any distribution |
| Minimum Squared Deviations | $\sum (x_i - \bar{x})^2 \le \sum (x_i - a)^2$ | Equality iff $a = \bar{x}$ |
| Origin & Scale Transform | $\text{A.M.}(ax_i \pm b) = a\bar{x} \pm b$ | $a, b$ constants |

---

## Common Mistakes and JEE Traps

1. **Miscounting terms in $0$-indexed series:**
   - **Wrong:** Saying the series $1, 2, 4, \dots, 2^n$ has $n$ terms and dividing the sum by $n$.
   - **Right:** $1 = 2^0$, so $2^0, 2^1, \dots, 2^n$ has $n + 1$ terms. Always divide by $n + 1$.

2. **Forgetting to update $n$ when observations are added or deleted:**
   - **Wrong:** Computing the new mean by dividing the updated sum by the original $n$.
   - **Right:** Update both the sum and the count $n$ (unless an observation is *replaced* one-for-one, in which case $n$ stays the same).

3. **Omitting $h$ in the Step Deviation Method:**
   - **Wrong:** Writing $\bar{x} = a + \frac{\sum f_i u_i}{N}$.
   - **Right:** Since $u_i = \frac{x_i - a}{h}$, you must multiply back by $h$: $\bar{x} = a + \left(\frac{\sum f_i u_i}{N}\right)h$.

4. **Confusing origin/scale invariance of Variance with Arithmetic Mean:**
   - **Wrong:** Thinking that adding $b$ to every observation leaves the mean unchanged.
   - **Right:** Adding $b$ shifts the mean by $+b$ and multiplying by $a$ scales the mean by $a$: $\text{A.M.}(ax_i + b) = a\bar{x} + b$.

---

## Quick Check (Try It Yourself)

**Question 1:** The arithmetic mean of $12$ observations is $20$. If each observation is multiplied by $3$ and then $4$ is subtracted from each, what is the new arithmetic mean?

<details>
<summary>Show Answer & Explanation</summary>

By the change of origin and scale property, if the mean of $x_i$ is $\bar{x} = 20$, then the mean of $y_i = 3x_i - 4$ is:

$$
\bar{y} = 3\bar{x} - 4 = 3(20) - 4 = 60 - 4 = 56
$$

The new arithmetic mean is $56$.

</details>

**Question 2:** Find the value of $k$ for which $\sum_{i=1}^{8} (x_i - k)^2$ is minimum, given that $\sum_{i=1}^{8} (x_i - 5) = 24$.

<details>
<summary>Show Answer & Explanation</summary>

The sum of squares of deviations $\sum_{i=1}^8 (x_i - k)^2$ is minimum when $k = \bar{x}$.

From the given condition:

$$
\sum_{i=1}^8 (x_i - 5) = 24 \implies \sum_{i=1}^8 x_i - 8(5) = 24 \implies \sum_{i=1}^8 x_i = 64
$$

Therefore, the mean is:

$$
\bar{x} = \frac{64}{8} = 8
$$

Hence, the sum of squared deviations is minimum when $k = 8$.

</details>

**Question 3:** Two groups of $30$ and $20$ observations have means $15$ and $25$ respectively. Find the combined mean of all $50$ observations.

<details>
<summary>Show Answer & Explanation</summary>

Using the combined mean formula for $k = 2$ groups:

$$
\bar{x} = \frac{n_1 \bar{x}_1 + n_2 \bar{x}_2}{n_1 + n_2} = \frac{30(15) + 20(25)}{30 + 20} = \frac{450 + 500}{50} = \frac{950}{50} = 19
$$

The combined mean is $19$.

</details>

