# Measures of Dispersion, Range, and Mean Deviation

## Introduction

Suppose two students take five mock tests each, and both end up with an average score of $70$. Does that mean their performances were identical? Not necessarily! One student might have scored $68, 70, 70, 71, 71$ (very consistent), while the other scored $30, 50, 70, 100, 100$ (wildly inconsistent).

In statistics, **measures of central tendency** (Mean, Median, and Mode) tell us where the center of a dataset lies, but they tell us nothing about how the data values are scattered around that center. **Measures of dispersion** fill this gap by quantifying the spread, variability, or consistency of a distribution.

**Prerequisites:** Before starting this lesson, you should be comfortable with:
- Calculating the **Arithmetic Mean** ($\bar{x}$) and **Median** ($M$) for ungrouped and grouped data.
- Basic summation notation ($\sum$) and properties of absolute values ($|x|$).

---

## Concept of Dispersion

**Dispersion** refers to how "spread out" a group of scores or observations is. The terms **dispersion**, **spread**, and **variability** are synonyms. Formally, the dispersion of a distribution is the measure of deviation of the variates from their average value.

![Comparison of two distributions with the same mean but different spreads](assets/comparison-standard-deviations.webp)
*Figure: Two distributions sharing the same mean can have very different dispersion: the red distribution is tightly packed around the mean, while the blue distribution is much more spread out.*

To see why averages alone are not enough, consider two quizzes, **Quiz 1** and **Quiz 2**, where the mean score for each quiz is $7.0$. Despite the equality of means, the two distributions are quite different:
- The scores on **Quiz 1** are more densely packed around the mean.
- The scores on **Quiz 2** are more spread out.

Because the scores on Quiz 2 are much more dispersed, the differences among students were much greater on Quiz 2 than on Quiz 1.

### Overview of Measures of Dispersion

There are four frequently used measures of dispersion:
1. **Range**
2. **Interquartile Range**
3. **Variance**
4. **Standard Deviation**

In JEE Mathematics, the primary measures of dispersion studied in detail are:
1. **Range** (and Coefficient of Range)
2. **Mean Deviation (M.D.)**
3. **Variance and Standard Deviation**

| Measure | What It Measures | Sensitivity to Extreme Values |
| :--- | :--- | :--- |
| **Range** | Total span from lowest to highest value | Very high (uses only the two extremes) |
| **Interquartile Range** | Spread of the middle $50\%$ of data | Low (ignores extreme values) |
| **Mean Deviation** | Average absolute distance from a central value | Moderate |
| **Variance & Standard Deviation** | Average squared distance (and its root) from the mean | Moderate to high |

---

## Range and Coefficient of Range

### Intuition and Formulas

The **Range** is the simplest measure of dispersion. It measures the total span covered by the data from the smallest observation to the largest observation.

- **For an ungrouped distribution:**
  

$$
\text{Range} = H - L
$$

  where $H$ is the **highest value** and $L$ is the **least value** in the distribution.

- **For a grouped frequency distribution:**
  

$$
\text{Range} = H - L
$$

  where $H$ is the **upper limit of the maximum class** and $L$ is the **lower limit of the minimum class**.

Because Range depends on the units of the data (for example, marks, rupees, or centimetres), we cannot use it directly to compare the spread of two datasets measured in different units or on different scales. To make a unit-free (relative) comparison, we define the **Coefficient of Range**:

$$
\text{Coefficient of Range} = \frac{\text{Difference of extreme values}}{\text{Sum of extreme values}} = \frac{H - L}{H + L}
$$

*(Condition: $H + L \neq 0$, which holds for any non-zero positive data.)*

### Example 1: Finding the Range of Ungrouped Data

Find the range of the data: $7, 8, 2, 1, 3, 13, 18$.

**Idea / Strategy:** Identify the largest value ($H$) and the smallest value ($L$) in the dataset, then compute $H - L$.

**Step 1:** Identify the extreme values from the given observations $7, 8, 2, 1, 3, 13, 18$:
- Highest value, $H = 18$
- Least value, $L = 1$

**Step 2:** Compute the range:

$$
\text{Range} = H - L = 18 - 1 = 17
$$

**Answer:** The range of the data is $17$.

### Example 2: Finding the Coefficient of Range

Find the coefficient of range for the data: $5, 2, 3, 4, 6, 8, 10$.

**Idea / Strategy:** Locate the highest value ($H$) and the least value ($L$), then substitute them into $\frac{H - L}{H + L}$.

**Step 1:** Identify the extreme values:
- Highest value, $H = 10$
- Least value, $L = 2$

**Step 2:** Apply the formula for the coefficient of range:

$$
\text{Coefficient of Range} = \frac{H - L}{H + L} = \frac{10 - 2}{10 + 2} = \frac{8}{12} = \frac{2}{3}
$$

**Answer:** The coefficient of range is $\frac{2}{3}$.

---

## Mean Deviation (M.D.)

### Intuition and Derivation

Suppose we want to measure how far, on average, the observations $x_1, x_2, \ldots, x_n$ lie from a central value $A$ (such as the Mean, Median, or Mode).

If we simply take the average of the signed deviations $(x_i - A)$ about the arithmetic mean $A = \bar{x}$, we always get zero because positive and negative deviations cancel out:

$$
\sum_{i=1}^{n} (x_i - \bar{x}) = 0
$$

To prevent positive and negative deviations from canceling each other out, we take the **absolute value** $|x_i - A|$ of each deviation. The **Mean Deviation (M.D.)** about a central value $A$ is defined as the arithmetic mean of the absolute values of the deviations of each variate from $A$.

Let $A$ be any central value (Mean, Median, or Mode) of a distribution:

- **For an ungrouped distribution** with $n$ observations $x_1, x_2, \ldots, x_n$:
  

$$
\text{M.D.}(A) = \frac{\sum_{i=1}^{n} |x_i - A|}{n}
$$

- **For a frequency distribution** (ungrouped or grouped, where $x_i$ is the variate value or class midpoint, $f_i$ is its frequency, and $N = \sum_{i=1}^{n} f_i$):
  

$$
\text{M.D.}(A) = \frac{\sum_{i=1}^{n} f_i |x_i - A|}{N}
$$

### Example 3: Mean Deviation About the Median for Ungrouped Data

Find the mean deviation of the following numbers about their median:

$$
34, 38, 42, 44, 46, 48, 54, 55, 63, 70
$$

**Idea / Strategy:** First check that the data is sorted in ascending order, find the median $M$ (using the even-$n$ formula), compute $|x_i - M|$ for each observation, and divide the sum by $n$.

**Step 1:** Count the observations and check order.
The numbers are already in ascending order, and $n = 10$ (even).

**Step 2:** Find the median $M$:

$$
M = \frac{\left(\frac{n}{2}\right)\text{th term} + \left(\frac{n}{2} + 1\right)\text{th term}}{2} = \frac{5\text{th term} + 6\text{th term}}{2}
$$

$$
M = \frac{46 + 48}{2} = \frac{94}{2} = 47
$$

**Step 3:** Compute the absolute deviations $|x_i - 47|$ for all $10$ observations:
- $|34 - 47| = 13$
- $|38 - 47| = 9$
- $|42 - 47| = 5$
- $|44 - 47| = 3$
- $|46 - 47| = 1$
- $|48 - 47| = 1$
- $|54 - 47| = 7$
- $|55 - 47| = 8$
- $|63 - 47| = 16$
- $|70 - 47| = 23$

**Step 4:** Sum the absolute deviations and divide by $n = 10$:

$$
\sum_{i=1}^{10} |x_i - M| = 13 + 9 + 5 + 3 + 1 + 1 + 7 + 8 + 16 + 23 = 86
$$

$$
\text{M.D.}(M) = \frac{\sum_{i=1}^{10} |x_i - M|}{n} = \frac{86}{10} = 8.6
$$

**Answer:** The mean deviation about the median is $8.6$.

### Example 4: Mean Deviation About the Median for a Grouped Frequency Distribution

Find the mean deviation about the median for the following frequency distribution:

| Class | $0\text{--}10$ | $10\text{--}20$ | $20\text{--}30$ | $30\text{--}40$ | $40\text{--}50$ |
| :--- | :---: | :---: | :---: | :---: | :---: |
| $f_i$ | $2$ | $8$ | $10$ | $4$ | $6$ |

**Idea / Strategy:** Build a cumulative frequency ($c.f.$) column to locate the median class and compute the median $M = \ell + \frac{\frac{N}{2} - F}{f} \times h$. Then use class midpoints $x_i$ to compute $f_i |x_i - M|$ and divide the total by $N$.

**Step 1:** Construct the table with cumulative frequencies ($c.f.$) and class midpoints ($x_i$):

| Class | $f_i$ | $c.f.$ | Midpoint $x_i$ | $|x_i - 25|$ | $f_i |x_i - 25|$ |
| :--- | :---: | :---: | :---: | :---: | :---: |
| $0\text{--}10$ | $2$ | $2$ | $5$ | $20$ | $2 \times 20 = 40$ |
| $10\text{--}20$ | $8$ | $10$ | $15$ | $10$ | $8 \times 10 = 80$ |
| $20\text{--}30$ | $10$ | $20$ | $25$ | $0$ | $10 \times 0 = 0$ |
| $30\text{--}40$ | $4$ | $24$ | $35$ | $10$ | $4 \times 10 = 40$ |
| $40\text{--}50$ | $6$ | $30$ | $45$ | $20$ | $6 \times 20 = 120$ |
| **Total** | $N = 30$ | | | | $\sum f_i |x_i - M| = 280$ |

**Step 2:** Find the median $M$:
Here $N = 30$, so $\frac{N}{2} = 15$. The cumulative frequency just greater than or equal to $15$ is $20$, which corresponds to the class $20\text{--}30$.
Thus, the median class is $20\text{--}30$, with:
- $\ell = 20$ (lower limit of median class)
- $F = 10$ (cumulative frequency preceding median class)
- $f = 10$ (frequency of median class)
- $h = 10$ (class width)

$$
M = \ell + \frac{\frac{N}{2} - F}{f} \times h = 20 + \frac{15 - 10}{10} \times 10 = 20 + 5 = 25
$$

**Step 3:** Compute the mean deviation about the median:

$$
\text{M.D.}(M) = \frac{\sum_{i=1}^{5} f_i |x_i - M|}{N} = \frac{280}{30} = \frac{28}{3} \approx 9.33
$$

**Answer:** The mean deviation about the median is $9.33$.

### Example 5: Finding the Common Difference from Mean Deviation About the Mean (JEE Level)

If the mean deviation of the numbers $1, 1+d, 1+2d, \ldots, 1+50d$ from their mean is $325$, then find the value of $d$ (assuming $d > 0$).

**Idea / Strategy:** The observations form an arithmetic progression (A.P.) with $n = 51$ terms. The mean of an A.P. with an odd number of terms is its middle term. Pair symmetric deviations around the mean to sum $|x_i - \bar{x}|$ using the sum of first $25$ natural numbers.

**Step 1:** Find the number of terms $n$ and the mean $\bar{x}$:
The terms are $1 + 0d, 1 + 1d, 1 + 2d, \ldots, 1 + 50d$, so there are $n = 51$ observations.
Since the data is in A.P., the mean equals the middle ($26\text{th}$) term:

$$
\bar{x} = 1 + 25d
$$

**Step 2:** Express the sum of absolute deviations from $\bar{x} = 1 + 25d$:

$$
\sum_{i=1}^{51} |x_i - (1 + 25d)| = |{-25d}| + |{-24d}| + \cdots + |{-d}| + 0 + |d| + \cdots + |25d|
$$

For $d > 0$, this simplifies by symmetry to:

$$
\sum_{i=1}^{51} |x_i - \bar{x}| = 2d(1 + 2 + 3 + \cdots + 25)
$$

**Step 3:** Substitute into the Mean Deviation formula and solve for $d$:

$$
\text{M.D.}(\bar{x}) = \frac{2d(1 + 2 + \cdots + 25)}{51} = 325
$$

Using $\sum_{k=1}^{25} k = \frac{25 \times 26}{2}$:

$$
\frac{2d \times \frac{25 \times 26}{2}}{51} = 325
$$

$$
\frac{d \times 25 \times 26}{51} = 325
$$

Notice that $25 \times 13 = 325$, so dividing both sides by $325$:

$$
\frac{2d}{51} = 1 \implies d = \frac{51}{2} = 25.5
$$

*(Note: If $d$ is not restricted to be positive, then $|d| = 25.5$, giving $d = \pm 25.5$.)*

**Answer:** $d = 25.5$.

### Example 6: Finding $|a|$ from Mean Deviation About the Median (JEE Level)

If the mean deviation of the numbers $a, 2a, 3a, \ldots, 50a$ from their median is $50$, then find $|a|$.

**Idea / Strategy:** Here $n = 50$ (even), so the median is the average of the $25\text{th}$ and $26\text{th}$ terms. Write out the absolute deviations around $25.5a$, factor out $|a|$, and sum the resulting arithmetic progression.

**Step 1:** Find the median $M$:
The $n = 50$ observations are $a, 2a, 3a, \ldots, 50a$.
Even if $a < 0$, arranging them in ascending order reverses the list, so the middle two terms remain $25a$ and $26a$.

$$
M = \frac{25a + 26a}{2} = 25.5a
$$

**Step 2:** Compute the sum of absolute deviations from $M = 25.5a$:

$$
\sum_{i=1}^{50} |x_i - 25.5a| = |-24.5a| + |-23.5a| + \cdots + |-0.5a| + |0.5a| + \cdots + |24.5a|
$$

By symmetry, each distance appears twice:

$$
\sum_{i=1}^{50} |x_i - 25.5a| = 2|a|(0.5 + 1.5 + 2.5 + \cdots + 24.5)
$$

Factoring out $\frac{1}{10}$ from the decimals:

$$
\sum_{i=1}^{50} |x_i - 25.5a| = \frac{2|a|}{10}(5 + 15 + 25 + \cdots + 245)
$$

**Step 3:** Sum the A.P. $5, 15, 25, \ldots, 245$:
There are $25$ terms in this A.P. (with first term $5$ and last term $245$), so:

$$
5 + 15 + 25 + \cdots + 245 = \frac{25}{2}(5 + 245) = \frac{25 \times 250}{2} = 3125
$$

**Step 4:** Apply the Mean Deviation formula and solve for $|a|$:

$$
\text{M.D.}(M) = \frac{\sum_{i=1}^{50} |x_i - 25.5a|}{50} = 50
$$

$$
\frac{\frac{2|a|}{10} \times \frac{25}{2}(5 + 245)}{50} = 50
$$

Multiply both sides by $50$:

$$
\frac{2|a|}{10} \times 3125 = 2500
$$

$$
625|a| = 2500 \implies |a| = \frac{2500}{625} = 4
$$

**Answer:** $|a| = 4$.

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| **Range** | $\text{Range} = H - L$ | $H$: highest value (or upper limit of max class); $L$: least value (or lower limit of min class) |
| **Coefficient of Range** | $\frac{H - L}{H + L}$ | $H + L \neq 0$; dimensionless relative measure |
| **Mean Deviation (Ungrouped)** | $\text{M.D.}(A) = \frac{\sum_{i=1}^{n} |x_i - A|}{n}$ | $A$ is any central value (Mean, Median, or Mode); $n \geq 1$ |
| **Mean Deviation (Frequency)** | $\text{M.D.}(A) = \frac{\sum_{i=1}^{n} f_i |x_i - A|}{N}$ | $N = \sum_{i=1}^{n} f_i$; $x_i$ is variate or class midpoint |

---

## Common Mistakes and JEE Traps

1. **Forgetting to sort data before finding the Median for M.D.:**
   - **Wrong:** Taking the middle position of an unsorted list to compute $M$ and then plugging it into $\text{M.D.}(M)$.
   - **Right:** Always arrange the observations in ascending (or descending) order first before finding the median.

2. **Dropping the absolute value bars in Mean Deviation:**
   - **Wrong:** Computing $\frac{\sum (x_i - \bar{x})}{n}$ instead of $\frac{\sum |x_i - \bar{x}|}{n}$, which always gives $0$.
   - **Right:** Always take the non-negative magnitude $|x_i - A|$ for every term.

3. **Confusing $n$ (number of classes/distinct values) with $N$ (total frequency):**
   - **Wrong:** Dividing $\sum f_i |x_i - A|$ by the number of rows/classes instead of $N = \sum f_i$.
   - **Right:** For any frequency distribution, always divide by the total frequency $N = \sum f_i$.

4. **Using $d$ instead of $|d|$ (or $|a|$) in A.P. Mean Deviation problems:**
   - **Wrong:** Assuming $d > 0$ or $a > 0$ when the problem asks for $|a|$ or allows negative common differences.
   - **Right:** Remember that $|k \cdot a| = |k| \cdot |a|$ when factoring a parameter out of an absolute value.

---

## Quick Check (Try It Yourself)

1. Find the range and coefficient of range of the dataset: $12, 4, 19, 7, 24, 9$.

<details>
<summary>Show Answer & Explanation</summary>

Here, the highest value is $H = 24$ and the least value is $L = 4$.

$$
\text{Range} = H - L = 24 - 4 = 20
$$

$$
\text{Coefficient of Range} = \frac{H - L}{H + L} = \frac{24 - 4}{24 + 4} = \frac{20}{28} = \frac{5}{7}
$$

</details>

2. Find the mean deviation about the mean for the observations: $4, 7, 8, 9, 10, 12, 13, 17$.

<details>
<summary>Show Answer & Explanation</summary>

Here $n = 8$. First, find the mean $\bar{x}$:

$$
\bar{x} = \frac{4 + 7 + 8 + 9 + 10 + 12 + 13 + 17}{8} = \frac{80}{8} = 10
$$

Now compute the absolute deviations $|x_i - 10|$:

$$
6, 3, 2, 1, 0, 2, 3, 7
$$

Sum of absolute deviations:

$$
\sum_{i=1}^{8} |x_i - 10| = 6 + 3 + 2 + 1 + 0 + 2 + 3 + 7 = 24
$$

$$
\text{M.D.}(\bar{x}) = \frac{24}{8} = 3
$$

</details>

3. If the mean deviation of the observations $2, 2+d, 2+2d, \ldots, 2+20d$ ($d > 0$) about their mean is $10$, find the value of $d$.

<details>
<summary>Show Answer & Explanation</summary>

There are $n = 21$ terms in A.P., so the mean is the middle ($11\text{th}$) term:

$$
\bar{x} = 2 + 10d
$$

The sum of absolute deviations from $\bar{x}$ is:

$$
\sum_{i=1}^{21} |x_i - (2 + 10d)| = 2d(1 + 2 + \cdots + 10) = 2d \times \frac{10 \times 11}{2} = 110d
$$

Using the M.D. formula:

$$
\frac{110d}{21} = 10 \implies d = \frac{210}{110} = \frac{21}{11}
$$

</details>

