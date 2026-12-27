# Median, Mode, and Empirical Relation

## Introduction

When analyzing data in JEE Mathematics, the **arithmetic mean** is not always the best representative value. Imagine a small company where four employees earn ₹30,000 per month and the CEO earns ₹5,00,000 per month. The mean salary is pulled sharply upward by that single extreme value, giving a misleading picture of what a typical employee earns.

To handle skewed data and identify where observations actually cluster, we use **positional averages**: the **Median** and the **Mode**. Unlike the arithmetic mean (a mathematical average computed from all values), positional averages depend on the *position* or *frequency* of values in the distribution.

**Prerequisites:** You should be comfortable with basic summation notation ($\sum f_i$), reading frequency tables, and computing the Arithmetic Mean.

---

## 1. Median: The Middle Value

The **median** is the middle value of a series when the values are arranged in ascending or descending order. Because it sits right at the center of the ordered data, the median divides an arranged series into two equal parts half of the observations lie at or below it, and half lie at or above it.

![Geometric visualisation of mode, median, and mean on a probability density curve](assets/visualisation-mode-median-mean-svg.webp)
*Figure: Geometric interpretation of mode (peak), median (equal-area split), and mean (balance point).*

### 1.1 Median for Ungrouped (Individual) Distribution

Let $n$ be the number of terms in an individual series. First, arrange all $n$ terms in **ascending or descending order**.

- **When $n$ is odd:** There is a unique middle term at position $\frac{n+1}{2}$.

$$
\text{Median} = \left(\frac{n+1}{2}\right)^{\text{th}}\text{ term}
$$

- **When $n$ is even:** There are two middle terms, at positions $\frac{n}{2}$ and $\frac{n}{2} + 1$. The median is their arithmetic mean.

$$
\text{Median} = \frac{\left(\frac{n}{2}\right)^{\text{th}}\text{ term} + \left(\frac{n}{2} + 1\right)^{\text{th}}\text{ term}}{2}
$$

### Example 1: Median of an Even-Sized Ungrouped Series

Find the median of the following $10$ observations: $34, 38, 42, 44, 46, 48, 54, 55, 63, 70$.

**Idea / Strategy:** Verify that the data is already sorted in ascending order, count $n$, and since $n$ is even, average the $\left(\frac{n}{2}\right)^{\text{th}}$ and $\left(\frac{n}{2}+1\right)^{\text{th}}$ terms.

1. The series is already in ascending order with $n = 10$ (even).
2. Identify the middle positions:

$$
\frac{n}{2} = \frac{10}{2} = 5^{\text{th}}\text{ term}, \qquad \frac{n}{2} + 1 = 6^{\text{th}}\text{ term}
$$

3. From the ordered list, the $5^{\text{th}}$ term is $46$ and the $6^{\text{th}}$ term is $48$.
4. Compute their average:

$$
\text{Median} = \frac{46 + 48}{2} = \frac{94}{2} = 47
$$

---

### 1.2 Median for Ungrouped Frequency Distribution

When variates $x_i$ repeat with frequencies $f_i$, listing every observation one by one is tedious. Instead, we use **cumulative frequency ($c.f.$)** to locate the middle position directly:

1. Arrange the values of the variate $x_i$ in **ascending order** along with their corresponding frequencies $f_i$.
2. Prepare a cumulative frequency ($c.f.$) column by successively adding frequencies, and find the total frequency $N = \sum f_i$.
3. Apply the same positional rule using $N$:

- **When $N$ is odd:**

$$
\text{Median} = \left(\frac{N+1}{2}\right)^{\text{th}}\text{ term}
$$

- **When $N$ is even:**

$$
\text{Median} = \frac{\left(\frac{N}{2}\right)^{\text{th}}\text{ term} + \left(\frac{N}{2} + 1\right)^{\text{th}}\text{ term}}{2}
$$

### Example 2: Median of an Unsorted Ungrouped Frequency Distribution

Find the median of the following frequency distribution:

| $x_i$ | $42$ | $52$ | $62$ | $72$ | $47$ | $57$ | $67$ |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| $f_i$ | $3$ | $6$ | $11$ | $9$ | $8$ | $8$ | $5$ |

**Idea / Strategy:** Notice that the given $x_i$ values are **not** in ascending order ($47, 57, 67$ appear after $72$). Always sort $x_i$ in ascending order first, keeping each $x_i$ paired with its $f_i$, then build the cumulative frequency column.

1. Sort $x_i$ in ascending order and compute $c.f.$:

| $x_i$ | $f_i$ | $c.f.$ |
| :---: | :---: | :---: |
| $42$ | $3$ | $3$ |
| $47$ | $8$ | $11$ |
| $52$ | $6$ | $17$ |
| $57$ | $8$ | $25$ |
| $62$ | $11$ | $36$ |
| $67$ | $5$ | $41$ |
| $72$ | $9$ | $50$ |

2. Here, the total frequency is $N = 50$, which is **even**.
3. The median is the average of the $\left(\frac{50}{2}\right)^{\text{th}} = 25^{\text{th}}$ term and the $\left(\frac{50}{2} + 1\right)^{\text{th}} = 26^{\text{th}}$ term.
4. Reading from the $c.f.$ column:
   - Terms $18$ through $25$ all equal $57$, so the $25^{\text{th}}$ term is $57$.
   - Terms $26$ through $36$ all equal $62$, so the $26^{\text{th}}$ term is $62$.
5. Compute the median:

$$
\text{Median} = \frac{57 + 62}{2} = \frac{119}{2} = 59.5
$$

---

### 1.3 Median for Grouped Frequency Distribution

In a grouped frequency distribution, individual values are unknown only class intervals and their frequencies are given. We locate the **median class** and interpolate linearly inside it:

1. Prepare the cumulative frequency ($c.f.$) column and compute $\frac{N}{2}$, where $N = \sum f_i$.
2. Find the class whose cumulative frequency is **equal to or just greater than** $\frac{N}{2}$. This is the **median class**.
3. Ensure the class intervals are **continuous** (if they are inclusive, such as $1\text{--}10, 11\text{--}20$, convert them to continuous boundaries $0.5\text{--}10.5, 10.5\text{--}20.5$ by subtracting $0.5$ from each lower limit and adding $0.5$ to each upper limit).
4. Apply the grouped median formula:

$$
\text{Median} = l + \frac{\frac{N}{2} - F}{f} \times h
$$

where:
- $l$ = lower limit of the median class
- $F$ = cumulative frequency ($c.f.$) of the class **preceding** the median class
- $f$ = frequency of the median class
- $h$ = class interval (width) of the median class

**Intuition behind the formula:** Up to the lower boundary $l$, we have already accumulated $F$ observations. To reach the middle position $\frac{N}{2}$, we need $\frac{N}{2} - F$ more observations from the $f$ observations uniformly spread across the median class of width $h$. Thus, we move a fraction $\frac{N/2 - F}{f}$ of the width $h$ past $l$.

### Example 3: Median of a Continuous Grouped Distribution

Find the median of the following frequency distribution:

| Class | $0\text{--}5$ | $5\text{--}10$ | $10\text{--}15$ | $15\text{--}20$ | $20\text{--}25$ |
| :--- | :---: | :---: | :---: | :---: | :---: |
| $f_i$ | $6$ | $10$ | $8$ | $9$ | $7$ |

**Idea / Strategy:** The classes are already continuous with width $h = 5$. Build the $c.f.$ column, find $\frac{N}{2}$, locate the median class, and substitute into the grouped median formula.

1. Construct the cumulative frequency table:

| Class | $f_i$ | $c.f.$ |
| :---: | :---: | :---: |
| $0\text{--}5$ | $6$ | $6$ |
| $5\text{--}10$ | $10$ | $16$ |
| $10\text{--}15$ | $8$ | $24$ |
| $15\text{--}20$ | $9$ | $33$ |
| $20\text{--}25$ | $7$ | $40$ |

2. Compute $\frac{N}{2} = \frac{40}{2} = 20$.
3. The first $c.f.$ value greater than or equal to $20$ is $24$, which corresponds to the class **$10\text{--}15$**. Thus, the median class is $10\text{--}15$.
4. Identify the parameters: $l = 10$, $F = 16$, $f = 8$, $h = 5$.
5. Substitute into the formula:

$$
\text{Median} = 10 + \frac{20 - 16}{8} \times 5 = 10 + \frac{4}{8} \times 5 = 10 + 2.5 = 12.5
$$

### Example 4: Median with Inclusive Class Intervals

Find the median of the following frequency distribution:

| Class | $1\text{--}10$ | $11\text{--}20$ | $21\text{--}30$ | $31\text{--}40$ | $41\text{--}50$ |
| :--- | :---: | :---: | :---: | :---: | :---: |
| $f_i$ | $5$ | $6$ | $8$ | $7$ | $4$ |

**Idea / Strategy:** The classes are **inclusive** (there is a gap of $1$ between $10$ and $11$, $20$ and $21$, etc.). Convert them into continuous class boundaries first by subtracting $0.5$ from every lower limit and adding $0.5$ to every upper limit, then apply the grouped median formula.

1. Convert to continuous classes and compute $c.f.$:

| Continuous Class | $f_i$ | $c.f.$ |
| :---: | :---: | :---: |
| $0.5\text{--}10.5$ | $5$ | $5$ |
| $10.5\text{--}20.5$ | $6$ | $11$ |
| $20.5\text{--}30.5$ | $8$ | $19$ |
| $30.5\text{--}40.5$ | $7$ | $26$ |
| $40.5\text{--}50.5$ | $4$ | $30$ |

2. Compute $\frac{N}{2} = \frac{30}{2} = 15$.
3. The first $c.f. \ge 15$ is $19$, so the median class is **$20.5\text{--}30.5$**.
4. Identify the parameters: $l = 20.5$, $F = 11$, $f = 8$, $h = 30.5 - 20.5 = 10$.
5. Substitute into the formula:

$$
\text{Median} = 20.5 + \frac{15 - 11}{8} \times 10 = 20.5 + \frac{4}{8} \times 10 = 20.5 + 5 = 25.5
$$

### Example 5: Finding a Missing Frequency from a Given Median (JEE Level)

A set of $100$ observations is divided into equal class intervals whose median is $25$. If the median class is $20\text{--}30$ and $45$ observations are below $20$, then find the frequency $f$ of the median class.

**Idea / Strategy:** Plug all known quantities directly into the grouped median formula and solve the resulting linear equation for $f$. Check that $f > 0$ and $F + f \le N$.

1. List the given information:
   - Total observations $N = 100 \implies \frac{N}{2} = 50$
   - $\text{Median} = 25$
   - Median class is $20\text{--}30 \implies l = 20$ and $h = 30 - 20 = 10$
   - Number of observations below $20$ is $45$, which is the cumulative frequency of the preceding class, so $F = 45$.
2. Substitute into $\text{Median} = l + \frac{\frac{N}{2} - F}{f} \times h$:

$$
25 = 20 + \frac{\frac{100}{2} - 45}{f} \times 10
$$

3. Simplify step by step:

$$
25 - 20 = \frac{50 - 45}{f} \times 10
$$

$$
5 = \frac{5}{f} \times 10 \implies 5f = 50 \implies f = 10
$$

4. Check: $f = 10 > 0$ and $F + f = 45 + 10 = 55 \le 100$, which is valid.

---

## 2. Mode: The Most Frequent Value

The **mode** is the value of the variate that has the **maximum frequency**. It represents the peak or most common outcome in a dataset.

### 2.1 Mode for Ungrouped and Ungrouped Frequency Distributions

- **For an ungrouped distribution:** The mode is the value of the variate that is repeated the maximum number of times.
- **For an ungrouped frequency distribution:** The mode is simply the value of the variate $x_i$ that has the maximum frequency $f_i$.

### Example 6: Mode of an Ungrouped Frequency Distribution

Find the mode of the following frequency distribution:

| $x_i$ | $4$ | $5$ | $6$ | $7$ | $8$ | $9$ |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| $f_i$ | $3$ | $4$ | $5$ | $8$ | $7$ | $6$ |

**Idea / Strategy:** Scan the frequency row $f_i$ to locate the largest value, then read off the corresponding variate $x_i$ (do not confuse the frequency itself with the mode).

1. The frequencies are $3, 4, 5, 8, 7, 6$.
2. The maximum frequency is $8$, which corresponds to the variate $x_i = 7$.
3. Therefore, $\text{Mode} = 7$.

---

### 2.2 Mode for Grouped Frequency Distribution

In a grouped frequency distribution, we first locate the class with the maximum frequency. This is called the **modal class**. The mode lies inside this class and is given by:

$$
\text{Mode} = l + \frac{f_0 - f_1}{2f_0 - f_1 - f_2} \times h
$$

where:
- $l$ = lower limit of the modal class
- $f_0$ = frequency of the modal class
- $f_1$ = frequency of the class **preceding** the modal class
- $f_2$ = frequency of the class **succeeding** the modal class
- $h$ = class interval (width) of the modal class

**Intuition behind the formula:** Notice that $\frac{f_0 - f_1}{2f_0 - f_1 - f_2} = \frac{f_0 - f_1}{(f_0 - f_1) + (f_0 - f_2)}$. The terms $(f_0 - f_1)$ and $(f_0 - f_2)$ measure how sharply the modal class rises above its left and right neighbors. If the right neighbor is much smaller than the left neighbor, $(f_0 - f_2)$ is larger, pulling the mode closer to the left side of the modal class; if both neighbors are equal ($f_1 = f_2$), the fraction becomes $\frac{1}{2}$ and the mode sits at the exact midpoint $l + \frac{h}{2}$.

### Example 7: Mode of a Grouped Frequency Distribution

Find the mode of the following frequency distribution:

| Class | $0\text{--}10$ | $10\text{--}20$ | $20\text{--}30$ | $30\text{--}40$ | $40\text{--}50$ |
| :--- | :---: | :---: | :---: | :---: | :---: |
| $f_i$ | $8$ | $30$ | $40$ | $10$ | $12$ |

**Idea / Strategy:** Identify the class with the highest frequency as the modal class, record $l, f_0, f_1, f_2, h$, and substitute into the grouped mode formula.

1. The maximum frequency is $40$, so the modal class is **$20\text{--}30$**.
2. Identify the parameters:
   - $l = 20$
   - $f_0 = 40$ (frequency of modal class $20\text{--}30$)
   - $f_1 = 30$ (frequency of preceding class $10\text{--}20$)
   - $f_2 = 10$ (frequency of succeeding class $30\text{--}40$)
   - $h = 30 - 20 = 10$
3. Substitute into the formula:

$$
\text{Mode} = 20 + \frac{40 - 30}{2(40) - 30 - 10} \times 10
$$

$$
\text{Mode} = 20 + \frac{10}{80 - 40} \times 10 = 20 + \frac{10}{40} \times 10 = 20 + 2.5 = 22.5
$$

---

## 3. Empirical Relation Between Mean, Median, and Mode

In a **moderately asymmetric (skewed) distribution**, the three measures of central tendency Mean, Median, and Mode are connected by a standard **empirical formula**:

![Density curves comparing the positions of mode, median, and mean in negatively skewed, symmetric, and positively skewed distributions](assets/mean-median-mode-skew-svg.webp)
*Figure: Relative positions of mode, median, and mean in negatively skewed, symmetric, and positively skewed distributions.*

$$
\text{Mode} = 3\,\text{Median} - 2\,\text{Mean}
$$

This relation is especially useful when any two of the three averages are known and you need to estimate the third:

- $\text{Mode} = 3\,\text{Median} - 2\,\text{Mean}$
- $\text{Median} = \frac{\text{Mode} + 2\,\text{Mean}}{3}$
- $\text{Mean} = \frac{3\,\text{Median} - \text{Mode}}{2}$

Notice that if a distribution is **perfectly symmetric** ($\text{Mean} = \text{Median}$), substituting into the formula gives $\text{Mode} = 3\,\text{Mean} - 2\,\text{Mean} = \text{Mean}$, so all three averages coincide. In a moderately skewed distribution, the median always lies between the mean and the mode, roughly one-third of the way from the mean toward the mode (since $\text{Mean} - \text{Mode} = 3(\text{Mean} - \text{Median})$).

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Median (Ungrouped, odd $n$) | $\left(\frac{n+1}{2}\right)^{\text{th}}\text{ term}$ | Series arranged in ascending or descending order; $n$ odd |
| Median (Ungrouped, even $n$) | $\frac{\left(\frac{n}{2}\right)^{\text{th}}\text{ term} + \left(\frac{n}{2}+1\right)^{\text{th}}\text{ term}}{2}$ | Series arranged in ascending or descending order; $n$ even |
| Median (Ungrouped frequency) | Same positional rules using $N = \sum f_i$ | $x_i$ arranged in ascending order with $c.f.$ column |
| Median (Grouped) | $l + \frac{\frac{N}{2} - F}{f} \times h$ | Continuous classes; median class has first $c.f. \ge \frac{N}{2}$; $F$ is $c.f.$ of preceding class |
| Mode (Ungrouped / Discrete) | Variate $x_i$ with maximum frequency | Highest $f_i$ |
| Mode (Grouped) | $l + \frac{f_0 - f_1}{2f_0 - f_1 - f_2} \times h$ | Continuous classes; $f_0$ is modal class frequency, $f_1$ preceding, $f_2$ succeeding |
| Empirical Relation | $\text{Mode} = 3\,\text{Median} - 2\,\text{Mean}$ | Moderately asymmetric distribution |

---

## Common Mistakes and JEE Traps

1. **Forgetting to sort $x_i$ before computing the median:**
   - **Wrong:** Reading the $c.f.$ directly from an unsorted table like $42, 52, 62, 72, 47, 57, 67$.
   - **Right:** Always sort $x_i$ in ascending order ($42, 47, 52, 57, 62, 67, 72$) with their paired frequencies before building the $c.f.$ column.

2. **Using inclusive class limits instead of continuous boundaries:**
   - **Wrong:** Taking $l = 21$ and $h = 9$ for the inclusive class $21\text{--}30$ in $1\text{--}10, 11\text{--}20, 21\text{--}30$.
   - **Right:** Convert to continuous classes $0.5\text{--}10.5, 10.5\text{--}20.5, 20.5\text{--}30.5$ so that $l = 20.5$ and $h = 10$.

3. **Using the median class's own $c.f.$ for $F$:**
   - **Wrong:** Setting $F$ equal to the cumulative frequency of the median class itself.
   - **Right:** $F$ is always the cumulative frequency of the class **preceding** the median class, so $\frac{N}{2} - F \ge 0$.

4. **Confusing $f_0, f_1, f_2$ or mixing up Mode with maximum frequency:**
   - **Wrong:** Reporting the maximum frequency $8$ as the mode in Example 6, or swapping $f_0$ and $f_1$ in the grouped mode formula.
   - **Right:** The mode is the **variate** $x_i = 7$ (not its frequency $8$), and in the grouped formula $f_0$ is the modal class frequency while $f_1$ and $f_2$ are the preceding and succeeding frequencies.

---

## Quick Check (Try It Yourself)

**Question 1:** Find the median of the ungrouped observations: $15, 8, 22, 11, 19, 13, 25$.

<details>
<summary>Show Answer & Explanation</summary>

Arrange the $n = 7$ observations in ascending order:

$$
8, 11, 13, 15, 19, 22, 25
$$

Since $n = 7$ is odd,

$$
\text{Median} = \left(\frac{7+1}{2}\right)^{\text{th}}\text{ term} = 4^{\text{th}}\text{ term} = 15
$$

</details>

**Question 2:** In a moderately asymmetric distribution, the Mean is $20$ and the Median is $22$. Find the Mode using the empirical relation.

<details>
<summary>Show Answer & Explanation</summary>

Using the empirical formula $\text{Mode} = 3\,\text{Median} - 2\,\text{Mean}$:

$$
\text{Mode} = 3(22) - 2(20) = 66 - 40 = 26
$$

</details>

**Question 3:** For a grouped frequency distribution with continuous classes, the modal class is $30\text{--}40$ with frequency $28$. The preceding class $20\text{--}30$ has frequency $16$ and the succeeding class $40\text{--}50$ has frequency $20$. Find the Mode.

<details>
<summary>Show Answer & Explanation</summary>

Here $l = 30$, $f_0 = 28$, $f_1 = 16$, $f_2 = 20$, and $h = 10$.

$$
\text{Mode} = l + \frac{f_0 - f_1}{2f_0 - f_1 - f_2} \times h = 30 + \frac{28 - 16}{2(28) - 16 - 20} \times 10
$$

$$
\text{Mode} = 30 + \frac{12}{56 - 36} \times 10 = 30 + \frac{12}{20} \times 10 = 30 + 6 = 36
$$

</details>

