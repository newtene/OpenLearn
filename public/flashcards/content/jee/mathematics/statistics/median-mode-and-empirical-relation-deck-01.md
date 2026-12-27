---
deckId: "jee-mathematics-statistics-median-mode-and-empirical-relation-deck-01"
lessonId: "jee-mathematics-statistics-median-mode-and-empirical-relation"
title: "Median Mode and Empirical Relation Deck 1"
subject: "Mathematics"
chapter: "Statistics"
description: "Covers definitions, ungrouped and grouped median and mode formulas, and empirical relations in statistics."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [statistics, median, positional-average]
- **Source:** lesson notes section 1

**Front:** What is the fundamental definition of the median in a statistical distribution?
**Hint:** Think about how the median divides an ordered series into two equal parts.
**Solution:**
**Answer:** The median is the middle value of a series when the observations are arranged in ascending or descending order, dividing the dataset into two equal halves.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [statistics, median, ungrouped-data]
- **Source:** lesson notes section 1.1

**Front:** What is the formula for finding the median when the number of observations $n$ in an ungrouped series is odd?
**Hint:** Add one to $n$ and divide by two to get the term position.
**Solution:**
**Answer:** $\text{Median} = \left(\frac{n+1}{2}\right)^{\text{th}}\text{ term}$, after arranging the observations in ascending or descending order.

---

## Card 3
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [statistics, median, ungrouped-data]
- **Source:** lesson notes section 1.1

**Front:** How do you compute the median when the number of observations $n$ in an ungrouped series is even?
**Hint:** Take the arithmetic mean of the two middle terms.
**Solution:**
**Answer:** $\text{Median} = \frac{\left(\frac{n}{2}\right)^{\text{th}}\text{ term} + \left(\frac{n}{2} + 1\right)^{\text{th}}\text{ term}}{2}$, after arranging the data in order.

---

## Card 4
- **Type:** application
- **Difficulty:** medium
- **Tags:** [statistics, median, ungrouped-data]
- **Source:** lesson notes Example 1

**Front:** Find the median of the 10 ordered observations: $34, 38, 42, 44, 46, 48, 54, 55, 63, 70$.
**Hint:** Since $n = 10$, average the 5th and 6th terms.
**Solution:**
**Answer:** The 5th term is $46$ and the 6th term is $48$. $\text{Median} = \frac{46 + 48}{2} = 47$.

---

## Card 5
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [statistics, median, frequency-distribution]
- **Source:** lesson notes section 1.2

**Front:** What auxiliary column must be constructed in a frequency distribution table before locating the median?
**Hint:** It involves successively accumulating frequency counts.
**Solution:**
**Answer:** The cumulative frequency ($c.f.$) column, obtained by successively adding the frequencies $f_i$ after sorting $x_i$ in ascending order.

---

## Card 6
- **Type:** application
- **Difficulty:** medium
- **Tags:** [statistics, median, frequency-distribution]
- **Source:** lesson notes section 1.2

**Front:** In an ungrouped frequency distribution where total frequency $N = 50$ (even), which terms are averaged to find the median?
**Hint:** Look at half of $N$ and the term immediately following it.
**Solution:**
**Answer:** The median is the arithmetic mean of the $\left(\frac{50}{2}\right)^{\text{th}} = 25^{\text{th}}$ term and the $\left(\frac{50}{2} + 1\right)^{\text{th}} = 26^{\text{th}}$ term, read from the $c.f.$ table.

---

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [statistics, median, grouped-data]
- **Source:** lesson notes section 1.3

**Front:** State the formula for computing the median in a continuous grouped frequency distribution.
**Hint:** It involves lower limit $l$, total frequency $N$, cumulative frequency $F$, frequency $f$, and width $h$.
**Solution:**
**Answer:** $\text{Median} = l + \frac{\frac{N}{2} - F}{f} \times h$, where $l$ is the lower limit of the median class, $F$ is the preceding cumulative frequency, $f$ is the median class frequency, and $h$ is class width.

---

## Card 8
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [statistics, median, grouped-data, intuition]
- **Source:** lesson notes section 1.3 intuition

**Front:** Explain the geometric and proportional intuition behind the term $\frac{\frac{N}{2} - F}{f} \times h$ in the grouped median formula.
**Hint:** Think about uniform linear interpolation of observations across the width of the median class interval.
**Solution:**
**Answer:** 
1. Up to lower limit $l$, $F$ observations are accumulated.
2. We need $\frac{N}{2} - F$ more observations to reach the midpoint.
3. Assuming uniform spread across $f$ observations of width $h$, we add a fraction $\frac{\frac{N}{2} - F}{f}$ of the interval width $h$.

---

## Card 9
- **Type:** application
- **Difficulty:** hard
- **Tags:** [statistics, median, grouped-data]
- **Source:** lesson notes Example 4

**Front:** What is the crucial preliminary step when calculating the median of a grouped frequency distribution with inclusive classes (e.g. $1\text{--}10, 11\text{--}20$)?
**Hint:** Eliminate gaps between the upper limit of one class and the lower limit of the next.
**Solution:**
**Answer:** Convert inclusive classes into continuous class boundaries (e.g., $0.5\text{--}10.5, 10.5\text{--}20.5$) by subtracting $0.5$ from lower limits and adding $0.5$ to upper limits.

---

## Card 10
- **Type:** application
- **Difficulty:** hard
- **Tags:** [statistics, median, missing-frequency]
- **Source:** lesson notes Example 5

**Front:** In a grouped distribution with $N = 100$ and median $25$, if the median class is $20\text{--}30$ and preceding cumulative frequency $F = 45$, what is the median class frequency $f$?
**Hint:** Substitute into the median formula and solve for $f$.
**Solution:**
**Answer:** 
1. $\text{Median} = 20 + \frac{50 - 45}{f} \times 10 = 25$.
2. $5 = \frac{5}{f} \times 10 \implies 5f = 50 \implies f = 10$.

---

## Card 11
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [statistics, mode, definition]
- **Source:** lesson notes section 2

**Front:** What does the mode represent in a statistical frequency distribution?
**Hint:** It corresponds to the peak or most frequently occurring value.
**Solution:**
**Answer:** The mode is the value of the variate that occurs with the maximum frequency (the most common value or peak of the distribution).

---

## Card 12
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [statistics, mode, grouped-data]
- **Source:** lesson notes section 2.2

**Front:** State the formula for the mode of a continuous grouped frequency distribution.
**Hint:** It involves $l, f_0, f_1, f_2,$ and $h$.
**Solution:**
**Answer:** $\text{Mode} = l + \frac{f_0 - f_1}{2f_0 - f_1 - f_2} \times h$, where $f_0$ is modal frequency, $f_1$ is preceding frequency, and $f_2$ is succeeding frequency.

---

## Card 13
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [statistics, mode, grouped-data, intuition]
- **Source:** lesson notes section 2.2 intuition

**Front:** Explain how the denominator expression $2f_0 - f_1 - f_2$ in the grouped mode formula arises from left and right frequency differences.
**Hint:** Rewrite $2f_0 - f_1 - f_2$ as $(f_0 - f_1) + (f_0 - f_2)$.
**Solution:**
**Answer:** 
1. $(f_0 - f_1)$ measures excess frequency over the left neighbor.
2. $(f_0 - f_2)$ measures excess frequency over the right neighbor.
3. Their sum normalizes the proportional pull toward the steeper side within the modal interval.

---

## Card 14
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [statistics, central-tendency, mean-median-mode]
- **Source:** lesson notes Introduction & sections 1-2

**Front:** How do positional averages (median and mode) differ fundamentally from the arithmetic mean regarding extreme values?
**Hint:** Think about how a billionaire's salary affects mean vs median.
**Solution:**
**Answer:** Arithmetic mean uses all values and is heavily distorted by extreme outliers, whereas median and mode are positional averages that are robust against extreme values.

---

## Card 15
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [statistics, empirical-relation, mean-median-mode]
- **Source:** lesson notes section 3

**Front:** State the empirical relation connecting Mean, Median, and Mode in a moderately asymmetric distribution.
**Hint:** Mode equals three times median minus two times mean.
**Solution:**
**Answer:** $\text{Mode} = 3\,\text{Median} - 2\,\text{Mean}$.

---

## Card 16
- **Type:** application
- **Difficulty:** medium
- **Tags:** [statistics, empirical-relation]
- **Source:** lesson notes Quick Check Question 2

**Front:** In a moderately asymmetric distribution, if the Mean is $20$ and the Median is $22$, find the Mode.
**Hint:** Use $\text{Mode} = 3\,\text{Median} - 2\,\text{Mean}$.
**Solution:**
**Answer:** $\text{Mode} = 3(22) - 2(20) = 66 - 40 = 26$.

---

## Card 17
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [statistics, symmetry, mean-median-mode]
- **Source:** lesson notes section 3

**Front:** What happens to the empirical relation $\text{Mode} = 3\,\text{Median} - 2\,\text{Mean}$ when the distribution is perfectly symmetric?
**Hint:** In a symmetric distribution, mean equals median.
**Solution:**
**Answer:** When the distribution is symmetric, $\text{Mean} = \text{Median}$, so substituting gives $\text{Mode} = 3\,\text{Mean} - 2\,\text{Mean} = \text{Mean}$ (all three measures coincide).

---

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [statistics, common-mistakes, median]
- **Source:** lesson notes Common Mistakes section 1

**Front:** What is the primary error when computing the median of an ungrouped frequency table if $x_i$ values are given in random order (e.g. $42, 52, 62, 47, 57$)?
**Hint:** Cumulative frequency relies strictly on sorted order.
**Solution:**
**Answer:** Failing to sort $x_i$ in ascending order before building the cumulative frequency column invalidates position counts and yields an incorrect median.

---

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [statistics, graphical-representation, skewness]
- **Source:** lesson notes section 3 Figure

**Front:** In a positively skewed (right-skewed) distribution, what is the relative order of the mean, median, and mode from left to right?
**Hint:** The long tail pulls the mean rightward while the peak remains at the mode.
**Solution:**
**Answer:** $\text{Mode} < \text{Median} < \text{Mean}$, because the extreme high values pull the arithmetic mean above the median and mode.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [statistics, jee-exam, median-mode]
- **Source:** lesson notes quiz adapted (mdmd-6)

**Front:** For a dataset of $80$ continuous observations of width $10$ with median $34$ and median class $30\text{--}40$, if $32$ observations lie below $30$, what is the median class frequency $f$?
**Hint:** Use $N = 80$, $l = 30$, $F = 32$, $h = 10$, $\text{Median} = 34$ in the grouped median formula.
**Solution:**
**Answer:** 
1. $34 = 30 + \frac{40 - 32}{f} \times 10$.
2. $4 = \frac{80}{f} \implies f = 20$.
