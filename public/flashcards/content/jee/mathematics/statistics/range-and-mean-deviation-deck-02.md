---
deckId: "jee-mathematics-statistics-range-and-mean-deviation-deck-02"
lessonId: "jee-mathematics-statistics-range-and-mean-deviation"
title: "Advanced Mean Deviation Problems, Properties, and JEE Applications"
subject: "Mathematics"
chapter: "Statistics"
description: "Covers advanced mean deviation problems, arithmetic progression series, median properties, and JEE level applications."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [mean-deviation, properties, median]
- **Source:** lesson

**Front:**
State the theoretical property relating Mean Deviation and the Median of a distribution.

**Hint:**
Which central value minimizes the sum of absolute deviations?

**Solution:**
**Answer:** The sum of absolute deviations of observations is a minimum when taken about the median. Consequently, the mean deviation about the median is less than or equal to the mean deviation about any other central value.

---

## Card 2
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [mean-deviation, continuous-data, formula]
- **Source:** lesson

**Front:**
How do we calculate Mean Deviation for a continuous grouped frequency distribution with class intervals?

**Hint:**
What do we use in place of raw class intervals for $x_i$?

**Solution:**
**Answer:** We use the midpoints $x_i$ of each class interval, compute $f_i |x_i - A|$ where $A$ is the mean or median of the frequency distribution, and divide by $N = \sum f_i$.

---

## Card 3
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [mean-deviation, arithmetic-progression, derivation]
- **Source:** lesson

**Front:**
Derive the sum of absolute deviations for an odd number of terms in an Arithmetic Progression $a, a+d, a+2d, \ldots, a+2nd$ from its mean.

**Hint:**
Symmetry about the central term gives equal deviations on both sides.

**Solution:**
**Answer:**
1. For $2n+1$ terms in A.P., the mean equals the middle term.
2. The absolute deviations above and below the mean form symmetric arithmetic series $d, 2d, \ldots, nd$ appearing twice.
3. Sum $= 2d \sum_{i=1}^{n} i = n(n+1)d$.

---

## Card 4
- **Type:** application
- **Difficulty:** medium
- **Tags:** [mean-deviation, ungrouped-data, calculation]
- **Source:** lesson

**Front:**
Find the mean deviation about the median for the data: $34, 38, 42, 44, 46, 48, 54, 55, 63, 70$.

**Hint:**
$n = 10$ (even), so median is the average of 5th and 6th terms.

**Solution:**
**Answer:**
1. Median $M = \frac{46 + 48}{2} = 47$.
2. Absolute deviations from $47$ sum to $13+9+5+3+1+1+7+8+16+23 = 86$.
3. $\text{M.D.}(M) = \frac{86}{10} = 8.6$.

---

## Card 5
- **Type:** application
- **Difficulty:** hard
- **Tags:** [arithmetic-progression, mean-deviation, jee-problem]
- **Source:** lesson

**Front:**
If the mean deviation of numbers $a, 2a, 3a, \ldots, 20a$ from their median is $25$, find $|a|$.

**Hint:**
$n = 20$, median is midpoint between 10th and 11th terms ($10.5a$).

**Solution:**
**Answer:**
1. Median $M = \frac{10a + 11a}{2} = 10.5a$.
2. Sum of absolute deviations $= 2|a|(0.5 + 1.5 + \ldots + 9.5) = 100|a|$.
3. $\text{M.D.} = \frac{100|a|}{20} = 5|a| = 25 \implies |a| = 5$.

---

## Card 6
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [range, properties, scaling]
- **Source:** lesson

**Front:**
If every observation $x_i$ in a dataset is multiplied by a non-zero constant $k$, how does the Range change?

**Hint:**
Consider the effect of scaling on the maximum and minimum values.

**Solution:**
**Answer:** The new range becomes $|k| \times (\text{Old Range})$, because both the maximum and minimum values are scaled by $k$ (or $|k|$ if $k$ is negative).

---

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [mean-deviation, scaling, properties]
- **Source:** lesson

**Front:**
If each observation $x_i$ is transformed to $y_i = a x_i + b$, how is the Mean Deviation affected?

**Hint:**
Shifting by $b$ does not change dispersion, but scaling by $a$ affects absolute deviations.

**Solution:**
**Answer:** $\text{M.D.}(y) = |a| \times \text{M.D.}(x)$. The additive constant $b$ shifts all values and the central tendency equally, thus canceling out in absolute deviations.

---

## Card 8
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [dispersion, comparison, absolute-vs-relative]
- **Source:** lesson

**Front:**
Distinguish between absolute and relative measures of dispersion with examples.

**Hint:**
Units matter for absolute measures; relative measures are dimensionless.

**Solution:**
**Answer:** 
1. Absolute measures (Range, Mean Deviation) are expressed in the original units of the data and cannot compare datasets with different units.
2. Relative measures (Coefficient of Range, Coefficient of Mean Deviation) are pure ratios (unitless) used for comparing variability across different datasets.

---

## Card 9
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [mean-deviation, standard-deviation, comparison]
- **Source:** lesson

**Front:**
Compare Mean Deviation and Standard Deviation regarding mathematical tractability and algebraic properties.

**Hint:**
Absolute values in Mean Deviation make further algebraic manipulation difficult.

**Solution:**
**Answer:** Standard Deviation uses squared deviations which possess superior algebraic properties and are mathematically tractable in advanced calculus and probability, whereas absolute values in Mean Deviation complicate differentiation and algebraic proofs.

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [range, data-analysis, problem-solving]
- **Source:** lesson

**Front:**
A dataset has a range of $24$ and a coefficient of range of $0.6$. Find the maximum and minimum values of the dataset.

**Hint:**
Set up simultaneous equations for $H - L = 24$ and $\frac{H - L}{H + L} = 0.6$.

**Solution:**
**Answer:**
1. Given $H - L = 24$ and $\frac{24}{H + L} = 0.6 \implies H + L = \frac{24}{0.6} = 40$.
2. Solving $H - L = 24$ and $H + L = 40$ gives $2H = 64 \implies H = 32$, and $L = 8$.

---

## Card 11
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [mean-deviation, absolute-values, trap]
- **Source:** lesson

**Front:**
What is the trap when removing absolute value signs inside a summation for Mean Deviation calculations?

**Hint:**
Signs of $(x_i - A)$ depend on whether $x_i$ is greater than or less than $A$.

**Solution:**
**Answer:** You cannot simply drop absolute bars. You must split the summation into intervals where $x_i < A$ (where $|x_i - A| = A - x_i$) and where $x_i > A$ (where $|x_i - A| = x_i - A$).

---

## Card 12
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [mean-deviation, median-property, proof]
- **Source:** lesson

**Front:**
Why does the sum of absolute deviations $\sum |x_i - A|$ achieve its minimum when $A$ is the median?

**Hint:**
Consider the derivative or step-function behavior of absolute sign changes around order statistics.

**Solution:**
**Answer:** As $A$ moves away from the median across data points, the number of positive deviations increases while negative deviations decrease, creating a convex minimum precisely at the median (or median interval).

---

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [mean-deviation, properties, shift]
- **Source:** lesson

**Front:**
If the mean deviation of observations $x_1, x_2, \ldots, x_n$ about $5$ is $3.2$, what is the mean deviation of $x_i + 10$ about $15$?

**Hint:**
Check how shifting both the data and the reference point affects absolute deviations.

**Solution:**
**Answer:** It remains $3.2$. Adding $10$ to each observation shifts the dataset from $x_i$ to $x_i + 10$, and shifting the reference point from $5$ to $15$ keeps the absolute differences $|(x_i + 10) - 15| = |x_i - 5|$ identical.

---

## Card 14
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [coefficient-of-mean-deviation, formula]
- **Source:** lesson

**Front:**
Define the Coefficient of Mean Deviation about a central value $A$.

**Hint:**
Like coefficient of range, it is a relative measure formed by dividing M.D. by the reference value.

**Solution:**
**Answer:** $\text{Coefficient of M.D.}(A) = \frac{\text{Mean Deviation about } A}{A}$, where $A$ is typically the Mean or Median (provided $A \neq 0$).

---

## Card 15
- **Type:** application
- **Difficulty:** hard
- **Tags:** [mean-deviation, frequency-distribution, advanced]
- **Source:** lesson

**Front:**
When calculating mean deviation for a grouped frequency distribution, why do we assume all observations in a class interval are concentrated at its midpoint?

**Hint:**
Continuous grouped data loses individual exact values; midpoints represent the best estimate.

**Solution:**
**Answer:** Grouping collapses individual raw values into class intervals. The class midpoint serves as the representative value for all observations falling within that interval for calculating deviations and frequencies.

---

## Card 16
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [range, continuous-data, boundary]
- **Source:** lesson

**Front:**
What is the correct way to identify $H$ and $L$ for range when class intervals are given in inclusive (discontinuous) form, e.g., $10\text{--}19, 20\text{--}29$?

**Hint:**
Inclusive classes must be converted to true class boundaries before finding $H$ and $L$.

**Solution:**
**Answer:** You must convert inclusive classes into continuous class boundaries ($9.5\text{--}19.5, 19.5\text{--}29.5$, etc.) so that $L$ is the lower true boundary of the first class and $H$ is the upper true boundary of the last class.

---

## Card 17
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [mean-deviation, natural-numbers, derivation]
- **Source:** lesson

**Front:**
What is the strategy to find the mean deviation of the first $n$ natural numbers $1, 2, 3, \ldots, n$ about their mean when $n$ is even?

**Hint:**
Mean is $\frac{n+1}{2}$. Sum absolute differences for numbers below and above the mean.

**Solution:**
**Answer:**
1. Mean $\bar{x} = \frac{n+1}{2}$.
2. Sum absolute deviations of integers $1$ to $n$ from $\frac{n+1}{2}$.
3. Divide the total sum of absolute deviations by $n$ to obtain $\frac{n^2 - 1}{4n}$ (for even $n$).

---

## Card 18
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [dispersion, graphical-representation, concept]
- **Source:** lesson

**Front:**
How does a box plot visually represent the range and interquartile range compared to mean deviation?

**Hint:**
Box plots show minimum, maximum, median, and quartiles.

**Solution:**
**Answer:** A box plot displays the absolute range (from minimum to maximum whiskers) and the middle $50\%$ spread (box width from $Q_1$ to $Q_3$), providing a visual summary of dispersion that complements mean deviation.

---

## Card 19
- **Type:** application
- **Difficulty:** hard
- **Tags:** [mean-deviation, advanced-problem, jee]
- **Source:** lesson

**Front:**
If the mean deviation of $n$ observations $x_1, x_2, \ldots, x_n$ about their mean $\bar{x}$ is $D$, what is the mean deviation of $-x_1, -x_2, \ldots, -x_n$ about their mean?

**Hint:**
Multiplying by $-1$ corresponds to scaling factor $a = -1$.

**Solution:**
**Answer:** It remains $D$. Multiplying each observation by $-1$ scales the deviations by $|-1| = 1$, and the new mean becomes $-\bar{x}$, keeping absolute deviations $|(-x_i) - (-\bar{x})| = |x_i - \bar{x}|$ unchanged.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [quiz-practice, mean-deviation, jee-level]
- **Source:** lesson

**Front:**
If the mean deviation of the numbers $1, 1+d, 1+2d, \ldots, 1+100d$ from their mean is $255$, what is $|d|$? (Practice MCQ)

**Hint:**
Use $n = 101$, mean $= 1 + 50d$, sum of absolute deviations $= 2550|d|$.

**Solution:**
**Answer:**
1. $\text{M.D.} = \frac{2550|d|}{101} = 255$.
2. Solving gives $10|d| = 101$, so $|d| = 10.1$.
