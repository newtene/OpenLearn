---
deckId: "jee-mathematics-statistics-variance-properties-combined-variance-and-cv-deck-01"
lessonId: "jee-mathematics-statistics-variance-properties-combined-variance-and-cv"
title: "Properties of Variance, Combined Variance, and Coefficient of Variation"
subject: "Mathematics"
chapter: "Statistics"
description: "Comprehensive flashcards covering properties of variance under change of origin and scale, combined variance formulas, coefficient of variation, and empirical relations."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [variance, standard-deviation, definition]
- **Source:** lesson notes (Introduction)
- **Asset:** assets/normal-distribution-mean-variance.webp

**Front:** What do variance ($\sigma^2$) and standard deviation ($\sigma$) measure in a dataset, and what is the key difference between their units?

**Hint:** Think about how spread is measured around the arithmetic mean and how squaring affects physical or numerical units.

**Solution:**
**Answer:** Variance measures the average squared deviation of data points from the arithmetic mean, while standard deviation is its positive square root. Consequently, standard deviation shares the exact same units as the original data, whereas variance has squared units.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [variance, computational-formula, mean]
- **Source:** lesson notes (Prerequisites)

**Front:** State the standard computational formula for variance $\sigma^2$ in terms of raw sums $\sum x_i$ and $\sum x_i^2$.

**Hint:** It relates the mean of squares to the square of the mean.

**Solution:**
**Answer:**
$$\sigma^2 = \frac{\sum_{i=1}^{n} x_i^2}{n} - \left(\frac{\sum_{i=1}^{n} x_i}{n}\right)^2$$

---

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [origin, scale, variance-properties]
- **Source:** lesson notes (Change of Origin and Scale)

**Front:** What is meant by "change of origin" and "change of scale" when transforming data points $x_i$ into $y_i$?

**Hint:** One involves addition or subtraction, while the other involves multiplication or division.

**Solution:**
**Answer:** Change of origin refers to adding or subtracting a constant to every data point ($x_i \pm \lambda$), which shifts the distribution horizontally. Change of scale refers to multiplying or dividing every data point by a constant ($\lambda x_i$), which stretches or compresses the spread.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [origin, variance, standard-deviation]
- **Source:** lesson notes (Property 1)

**Front:** How do variance and standard deviation behave under a pure change of origin, i.e., when a constant $\lambda$ is added to or subtracted from every observation?

**Hint:** Think about whether shifting all students up on a $10\text{ cm}$ platform changes the distance between students.

**Solution:**
**Answer:** Variance and standard deviation are completely independent of change of origin:
$$\text{Var}(x_i \pm \lambda) = \sigma^2 \quad \text{and} \quad \text{S.D.}(x_i \pm \lambda) = \sigma$$

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [scale, variance, standard-deviation]
- **Source:** lesson notes (Property 2)

**Front:** If every observation $x_i$ with variance $\sigma^2$ is multiplied by a constant $a$, how do the new variance and new standard deviation change?

**Hint:** Remember that variance involves squared deviations, while standard deviation takes the positive square root.

**Solution:**
**Answer:** 
$$\text{Var}(a x_i) = a^2 \sigma^2 \quad \text{and} \quad \text{S.D.}(a x_i) = |a|\sigma$$
The variance scales by $a^2$, and the standard deviation scales by the absolute value $|a|$.

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [linear-transformation, variance, standard-deviation]
- **Source:** lesson notes (Linear Transformation)

**Front:** Given a linear transformation $y_i = a x_i + b$ for a dataset with variance $\sigma^2$, state the resulting variance and standard deviation.

**Hint:** Combine the effects of the additive constant $b$ and the multiplicative constant $a$.

**Solution:**
**Answer:**
$$\text{Var}(a x_i + b) = a^2 \sigma^2 \quad \text{and} \quad \text{S.D.}(a x_i + b) = |a|\sigma$$
The additive constant $b$ vanishes entirely, and $a$ scales variance by $a^2$ and standard deviation by $|a|$.

---

## Card 7
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [natural-numbers, variance, shortcut]
- **Source:** lesson notes (Shortcut Formulas)

**Front:** State the shortcut formula for the variance of the first $n$ natural numbers $1, 2, \dots, n$.

**Hint:** It depends solely on $n^2 - 1$ divided by a fixed constant.

**Solution:**
**Answer:**
$$\sigma^2 = \frac{n^2 - 1}{12}$$

---

## Card 8
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [arithmetic-progression, variance, shortcut]
- **Source:** lesson notes (Shortcut Formulas)

**Front:** What is the variance of an arithmetic progression consisting of $2n+1$ terms: $a, a+d, a+2d, \dots, a+2nd$?

**Hint:** The formula involves $n$, $n+1$, and the common difference squared $d^2$ divided by $3$.

**Solution:**
**Answer:**
$$\sigma^2 = \frac{n(n+1)}{3}d^2$$

---

## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [combined-variance, derivation, formula]
- **Source:** lesson notes (Combined Variance)

**Front:** Explain conceptually why the combined variance of two merged datasets is not simply the weighted average of their individual variances.

**Hint:** Consider what happens when two groups have identical internal spread ($0$ variance) but completely different group means.

**Solution:**
**Answer:** Merging two datasets introduces additional spread if the two group means are different ($\bar{x}_1 \neq \bar{x}_2$). Even if each group has zero internal variance, combining them creates variance around the new combined mean due to the distance between group averages.

---

## Card 10
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [combined-variance, formula, statistics]
- **Source:** lesson notes (Combined Variance Formula)

**Front:** State the direct combined variance formula for two series with sizes $n_1, n_2$, means $\bar{x}_1, \bar{x}_2$, and variances $\sigma_1^2, \sigma_2^2$.

**Hint:** It equals the weighted average of individual variances plus a between-group mean square difference term.

**Solution:**
**Answer:**
$$\sigma^2 = \frac{n_1\sigma_1^2 + n_2\sigma_2^2}{n_1 + n_2} + \frac{n_1 n_2}{(n_1 + n_2)^2}(\bar{x}_1 - \bar{x}_2)^2$$

---

## Card 11
- **Type:** application
- **Difficulty:** easy
- **Tags:** [shift-origin, standard-deviation, calculation]
- **Source:** lesson notes (Example 1)

**Front:** How can you easily find the standard deviation of $41, 42, 43, \dots, 55$ without computing squares of large numbers?

**Hint:** Subtract a constant from each term to shift the origin to $1, 2, \dots, 15$.

**Solution:**
**Answer:** 
1. Subtract $40$ from each term to transform the set into $1, 2, \dots, 15$ ($n=15$).
2. Use the natural number variance formula: $\sigma^2 = \frac{15^2 - 1}{12} = \frac{56}{3}$.
3. Take the square root: $\text{S.D.} = \sqrt{\frac{56}{3}}$.

---

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [shifted-sums, variance, calculation]
- **Source:** lesson notes (Example 2)

**Front:** If $\sum_{i=1}^{10}(x_i - 10) = 12$ and $\sum_{i=1}^{10}(x_i - 10)^2 = 18$, find the standard deviation of $x_1, \dots, x_{10}$.

**Hint:** Let $d_i = x_i - 10$, compute $\text{Var}(d_i)$, and use the invariance of variance under origin shift.

**Solution:**
**Answer:**
1. Let $d_i = x_i - 10$. Then $\text{Var}(x_i) = \text{Var}(d_i)$.
2. $\text{Var}(d_i) = \frac{18}{10} - \left(\frac{12}{10}\right)^2 = 1.8 - 1.44 = 0.36 = \frac{9}{25}$.
3. Standard deviation is $\sqrt{\frac{9}{25}} = \frac{3}{5} = 0.6$.

---

## Card 13
- **Type:** application
- **Difficulty:** hard
- **Tags:** [missing-observations, mean, variance]
- **Source:** lesson notes (Example 5)

**Front:** Outline the strategy to find two missing observations $a$ and $b$ when given $n$, the overall mean, the variance, and $n-2$ known observations.

**Hint:** Use the mean equation to get $a+b$, then use the variance equation about the mean to form a quadratic in $a$.

**Solution:**
**Answer:**
1. Use the mean to find the sum of all observations, yielding $a + b = S$.
2. Write the variance equation $\frac{\sum (x_i - \bar{x})^2}{n} = \sigma^2$, isolate $(7-a)^2 + (7-b)^2$.
3. Substitute $b = S - a$ to get a quadratic equation in $a$, and solve for $a$ and $b$.

---

## Card 14
- **Type:** application
- **Difficulty:** hard
- **Tags:** [misread-observation, correction, variance]
- **Source:** lesson notes (Example 6)

**Front:** When an observation in a dataset is corrected (e.g., misread as $10$ instead of $12$), how do you adjust $\sum x_i$ and $\sum x_i^2$ to find the correct variance?

**Hint:** Subtract the wrong value and its square, then add the correct value and its square.

**Solution:**
**Answer:**
1. Subtract the incorrect value from the total sum and add the correct value to get the new sum and new mean.
2. Subtract the square of the incorrect value from $\sum x_i^2$ and add the square of the correct value.
3. Compute the new variance using $\frac{\sum x_i^2}{n} - (\bar{x})^2$ with the updated values.

---

## Card 15
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [coefficient-of-variation, cv, unitless]
- **Source:** lesson notes (Coefficient of Variation)

**Front:** What is the Coefficient of Variation (C.V.), and why is it preferred over standard deviation when comparing two datasets with different units or means?

**Hint:** Think about unitless ratios and comparing variability between elephants and newborn babies.

**Solution:**
**Answer:** The Coefficient of Variation is defined as $\text{C.V.} = \frac{\sigma}{\bar{x}} \times 100$. It is unitless and expresses standard deviation as a percentage of the mean, allowing fair relative comparison of dispersion between datasets with different units or vastly different mean magnitudes.

---

## Card 16
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [coefficient-of-sd, cv, formulas]
- **Source:** lesson notes (Coefficient of Variation Summary)

**Front:** State the formulas for both the Coefficient of Standard Deviation and the Coefficient of Variation.

**Hint:** One is a fraction, and the other multiplies that fraction by $100$.

**Solution:**
**Answer:**
$$\text{Coefficient of S.D.} = \frac{\sigma}{\bar{x}} \quad \text{and} \quad \text{C.V.} = \frac{\sigma}{\bar{x}} \times 100$$
(provided $\bar{x} \neq 0$).

---

## Card 17
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [cv, consistency, variability]
- **Source:** lesson notes (Example 8)

**Front:** Between two series $A$ ($\text{C.V.}_A = 20\%$) and $B$ ($\text{C.V.}_B = 15\%$), which series has greater relative variability and which is more consistent?

**Hint:** A higher C.V. means more relative fluctuation around the mean.

**Solution:**
**Answer:** Series $A$ has greater relative variability because its Coefficient of Variation ($20\%$) is higher. Series $B$ ($15\%$) is more consistent (less relative dispersion).

---

## Card 18
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [empirical-relation, mean, median, mode]
- **Source:** lesson notes (Example 9)

**Front:** State the empirical relation between Mean, Median, and Mode for a moderately asymmetric distribution.

**Hint:** Mode equals three times median minus two times mean.

**Solution:**
**Answer:**
$$\text{Mode} = 3\,\text{Median} - 2\,\text{Mean} \quad (\text{or } \text{Mode} + 2\,\text{Mean} = 3\,\text{Median})$$

---

## Card 19
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, negative-scaling, standard-deviation]
- **Source:** lesson notes (Common Mistakes & JEE Traps)

**Front:** Identify the error: If $y_i = -3x_i + 5$, a student claims $\text{S.D.}(y_i) = -3\,\text{S.D.}(x_i)$. What is the correct standard deviation?

**Hint:** Standard deviation measures spread and must always be non-negative.

**Solution:**
**Answer:**
**Error:** Standard deviation cannot be negative.
**Correction:** $\text{S.D.}(y_i) = |-3|\,\text{S.D.}(x_i) = 3\,\text{S.D.}(x_i)$. (While $\text{Var}(y_i) = (-3)^2\text{Var}(x_i) = 9\text{Var}(x_i)$).

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-derived, scaling, variance]
- **Source:** derived from quiz question cvar-1

**Front:** If the variance of $x_1, \dots, x_n$ is $\sigma^2$, what is the variance of $-2x_1 + 5, \dots, -2x_n + 5$?

**Hint:** Origin shift ($+5$) does nothing, and scaling by $-2$ squares to $4$.

**Solution:**
**Answer:**
1. Adding $5$ (change of origin) has zero effect on variance.
2. Multiplying by $-2$ (change of scale) scales the variance by $(-2)^2 = 4$.
3. Therefore, $\text{Var}(-2x_i + 5) = 4\sigma^2$.
