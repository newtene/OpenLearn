---
deckId: "jee-mathematics-statistics-range-and-mean-deviation-deck-01"
lessonId: "jee-mathematics-statistics-range-and-mean-deviation"
title: "Range, Coefficient of Range, and Mean Deviation Fundamentals"
subject: "Mathematics"
chapter: "Statistics"
description: "Covers the fundamental definitions, formulas, and calculations for range, coefficient of range, and mean deviation about mean and median."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [dispersion, range, statistics]
- **Source:** lesson

**Front:**
What is the primary limitation of measures of central tendency (such as mean, median, and mode) in describing a dataset?

**Hint:**
Think about whether two datasets with the exact same mean can have entirely different distributions of values.

**Solution:**
**Answer:** Measures of central tendency only tell us where the center of a dataset lies, but they provide no information about how the data values are scattered or spread around that center.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [dispersion, spread, statistics]
- **Source:** lesson

**Front:**
Define dispersion in statistics and state its alternative terminology.

**Hint:**
It relates to the degree of scatter or variability of observations.

**Solution:**
**Answer:** Dispersion refers to how spread out a group of scores or observations is. The terms dispersion, spread, and variability are synonymous, measuring the deviation of variates from their average value.

---

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [range, ungrouped-data, formula]
- **Source:** lesson

**Front:**
State the formula for calculating the range of an ungrouped frequency distribution.

**Hint:**
It involves the difference between the extreme values in the dataset.

**Solution:**
**Answer:** $\text{Range} = H - L$, where $H$ is the highest value and $L$ is the least value in the distribution.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [range, grouped-data, formula]
- **Source:** lesson

**Front:**
How is the range defined for a grouped frequency distribution?

**Hint:**
Instead of individual observations, consider the class intervals.

**Solution:**
**Answer:** $\text{Range} = H - L$, where $H$ is the upper limit of the maximum class interval and $L$ is the lower limit of the minimum class interval.

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [coefficient-of-range, relative-measure, formula]
- **Source:** lesson

**Front:**
Why is the coefficient of range used instead of the absolute range, and what is its formula?

**Hint:**
Absolute range depends on units and scale, making direct comparisons difficult.

**Solution:**
**Answer:** Absolute range depends on units, preventing comparison between different datasets. The coefficient of range is a unit-free relative measure given by $\frac{H - L}{H + L}$, where $H$ and $L$ are the extreme values.

---

## Card 6
- **Type:** application
- **Difficulty:** easy
- **Tags:** [range, calculation, example]
- **Source:** lesson

**Front:**
Find the range of the following dataset: $7, 8, 2, 1, 3, 13, 18$.

**Hint:**
Identify the maximum and minimum numbers in the given list.

**Solution:**
**Answer:** 
1. Identify extreme values: $H = 18$ and $L = 1$.
2. Compute range: $\text{Range} = H - L = 18 - 1 = 17$.

---

## Card 7
- **Type:** application
- **Difficulty:** medium
- **Tags:** [coefficient-of-range, calculation, example]
- **Source:** lesson

**Front:**
Calculate the coefficient of range for the data: $5, 2, 3, 4, 6, 8, 10$.

**Hint:**
Find $H$ and $L$, then apply $\frac{H - L}{H + L}$.

**Solution:**
**Answer:**
1. Extreme values: $H = 10$, $L = 2$.
2. Substitute into formula: $\frac{10 - 2}{10 + 2} = \frac{8}{12} = \frac{2}{3}$.

---

## Card 8
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [mean-deviation, deviations, algebra]
- **Source:** lesson

**Front:**
Why can we not simply take the arithmetic mean of signed deviations $(x_i - \bar{x})$ to measure dispersion?

**Hint:**
Consider the algebraic sum of deviations from the arithmetic mean.

**Solution:**
**Answer:** The algebraic sum of deviations of all observations from their arithmetic mean is always zero ($\sum (x_i - \bar{x}) = 0$) because positive and negative deviations cancel each other out.

---

## Card 9
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [mean-deviation, absolute-value, definition]
- **Source:** lesson

**Front:**
How does Mean Deviation overcome the cancellation problem of signed deviations?

**Hint:**
What mathematical operation removes negative signs from deviations?

**Solution:**
**Answer:** Mean Deviation takes the absolute value of each deviation ($|x_i - A|$ from a central value $A$), ensuring that all deviations contribute positively to the measure of spread.

---

## Card 10
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [mean-deviation, ungrouped-data, formula]
- **Source:** lesson

**Front:**
State the formula for the Mean Deviation about a central value $A$ for an ungrouped distribution with $n$ observations $x_1, x_2, \ldots, x_n$.

**Hint:**
It is the arithmetic mean of the absolute deviations.

**Solution:**
**Answer:** $\text{M.D.}(A) = \frac{\sum_{i=1}^{n} |x_i - A|}{n}$, where $A$ can be the mean, median, or mode.

---

## Card 11
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [mean-deviation, frequency-distribution, formula]
- **Source:** lesson

**Front:**
Write the formula for the Mean Deviation about a central value $A$ for a frequency distribution where $f_i$ is the frequency of variate $x_i$ and $N = \sum f_i$.

**Hint:**
Weight each absolute deviation by its corresponding frequency.

**Solution:**
**Answer:** $\text{M.D.}(A) = \frac{\sum_{i=1}^{n} f_i |x_i - A|}{N}$, where $N = \sum_{i=1}^{n} f_i$.

---

## Card 12
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [mean-deviation, central-tendency, theorem]
- **Source:** lesson

**Front:**
About which central value is the Mean Deviation a minimum for a given dataset?

**Hint:**
Recall the property of absolute deviations in statistics.

**Solution:**
**Answer:** The mean deviation is a minimum when it is calculated about the median (as established by the property of absolute deviations minimizing sum of absolute differences).

---

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [mean-deviation, median, calculation]
- **Source:** lesson

**Front:**
Find the mean deviation about the median for the observations: $6, 8, 10, 12, 14$.

**Hint:**
Find the middle term since $n$ is odd, then compute absolute deviations.

**Solution:**
**Answer:**
1. The data is sorted with $n = 5$, so the median $M = 10$.
2. Absolute deviations $|x_i - 10|$ are $4, 2, 0, 2, 4$, summing to $12$.
3. $\text{M.D.}(M) = \frac{12}{5} = 2.4$.

---

## Card 14
- **Type:** application
- **Difficulty:** medium
- **Tags:** [mean-deviation, frequency-distribution, calculation]
- **Source:** lesson

**Front:**
For variates $x_i = 2, 4, 6, 8$ with frequencies $f_i = 1, 4, 4, 1$, find the mean deviation about the mean.

**Hint:**
First find total frequency $N$ and mean $\bar{x}$.

**Solution:**
**Answer:**
1. $N = 1 + 4 + 4 + 1 = 10$. Mean $\bar{x} = \frac{2(1) + 4(4) + 6(4) + 8(1)}{10} = 5$.
2. $f_i |x_i - 5|$ values: $1(3) + 4(1) + 4(1) + 1(3) = 14$.
3. $\text{M.D.}(\bar{x}) = \frac{14}{10} = 1.4$.

---

## Card 15
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [range, mean-deviation, sensitivity]
- **Source:** lesson

**Front:**
Compare Range and Mean Deviation regarding their sensitivity to extreme values and use of all data points.

**Hint:**
Look at how many data points each measure incorporates in its calculation.

**Solution:**
**Answer:** 
1. Range uses only two extreme values ($H$ and $L$), making it extremely sensitive to outliers and ignoring intermediate distribution shape.
2. Mean Deviation incorporates all $n$ data points, making it moderately sensitive and robust against single-extreme outliers.

---

## Card 16
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [range, grouped-data, common-mistake]
- **Source:** lesson

**Front:**
What is a common student error when calculating the range of a grouped frequency distribution with classes given as $10\text{--}20, 20\text{--}30, \ldots, 40\text{--}50$?

**Hint:**
Do students subtract midpoints or class limits? What are $H$ and $L$?

**Solution:**
**Answer:** Students mistakenly subtract the lower limit of the first class from the upper limit of the last class midpoint instead of the class boundary/limit ($50 - 10 = 40$), or incorrectly use frequencies in the subtraction.

---

## Card 17
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [arithmetic-progression, mean-deviation, advanced]
- **Source:** lesson

**Front:**
Outline the strategy for finding the mean deviation of an arithmetic progression $1, 1+d, 1+2d, \ldots, 1+nd$ about its mean.

**Hint:**
Find the mean of an A.P., pair symmetric terms about the mean, and evaluate the sum of absolute deviations.

**Solution:**
**Answer:**
1. Determine the mean $\bar{x}$ of the symmetric A.P.
2. Express absolute deviations $|x_i - \bar{x}|$ which form symmetric arithmetic series on either side of the mean.
3. Sum the absolute deviations using arithmetic series formulas and divide by $n$.

---

## Card 18
- **Type:** application
- **Difficulty:** hard
- **Tags:** [arithmetic-progression, mean-deviation, calculation]
- **Source:** lesson

**Front:**
If the mean deviation of the numbers $1, 1+d, 1+2d, \ldots, 1+100d$ from their mean is $255$, find $|d|$.

**Hint:**
There are $n = 101$ terms. Mean is $1 + 50d$. Sum of absolute deviations is $2550|d|$.

**Solution:**
**Answer:**
1. $n = 101$, mean $\bar{x} = 1 + 50d$.
2. Sum of absolute deviations $= 2|d|(1 + 2 + \ldots + 50) = 2550|d|$.
3. $\text{M.D.} = \frac{2550|d|}{101} = 255 \implies 10|d| = 101 \implies |d| = 10.1$.

---

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [dispersion, distribution-curve, conceptual]
- **Source:** lesson

**Front:**
What graphical insight is conveyed by comparing two distributions that share the same mean but have different dispersions?

**Hint:**
Think of a bell curve or frequency curve shape.

**Solution:**
**Answer:** A distribution with smaller dispersion is tall and tightly packed around the mean, whereas a distribution with larger dispersion is wider, flatter, and more spread out along the horizontal axis.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-practice, range, coefficient-of-range]
- **Source:** lesson

**Front:**
If the highest and lowest values of a dataset are $35$ and $15$ respectively, what is its coefficient of range? (Practice MCQ)

**Hint:**
Use $\frac{H - L}{H + L}$.

**Solution:**
**Answer:**
1. $H = 35$, $L = 15$.
2. $\text{Coefficient} = \frac{35 - 15}{35 + 15} = \frac{20}{50} = 0.4$.
