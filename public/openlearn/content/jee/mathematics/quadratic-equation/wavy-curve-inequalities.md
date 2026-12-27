# Method of Intervals and Wavy Curve Inequalities

## Introduction

Solving polynomial and rational inequalities such as $\frac{(x-2)^{10}(x+1)^3\left(x-\frac{1}{2}\right)^5(x+8)^2}{x^{24}(x-3)^3(x+2)^5} > 0$ by testing every possible sign combination of individual factors would require dozens of tedious cases. The **Method of Intervals** popularly known in JEE Mathematics as the **Wavy Curve Method** reduces all that work to a single, systematic number-line sign chart.

**Intuition:** Imagine walking along the real number line from $+\infty$ toward $-\infty$ while tracking the value of a continuous rational function $g(x)$. The sign of $g(x)$ (whether it is positive or negative) can **only** change when you cross a point where $g(x) = 0$ (a **zero**) or where $g(x)$ is undefined because its denominator vanishes (a **pole**). Between any two consecutive critical points, the sign of $g(x)$ stays completely constant.

**Prerequisites:** Before using the Wavy Curve Method, you should be comfortable with:
- Factoring linear and quadratic polynomials over $\mathbb{R}$.
- Computing the discriminant $D = b^2 - 4ac$ of a quadratic $ax^2 + bx + c$.
- Reading and writing open, closed, and half-open intervals such as $(a, b)$, $[a, b)$, and $(-\infty, a) \cup (b, \infty)$.

---

## Always-Positive and Always-Negative Quadratic Factors

Before plotting critical points on the number line, inspect every quadratic factor $ax^2 + bx + c$ that cannot be factored into real linear factors. Recall that for $f(x) = ax^2 + bx + c$ ($a \neq 0$, $a, b, c \in \mathbb{R}$), completing the square gives:

$$
f(x) = a\left[\left(x + \frac{b}{2a}\right)^2 - \frac{b^2 - 4ac}{4a^2}\right] = a\left[\left(x + \frac{b}{2a}\right)^2 - \frac{D}{4a^2}\right]
$$

Since $\left(x + \frac{b}{2a}\right)^2 \ge 0$ for all $x \in \mathbb{R}$, when the discriminant $D = b^2 - 4ac < 0$, the quantity inside the square brackets is strictly positive for every real $x$. Therefore:
- If $a > 0$ and $D < 0$, then $ax^2 + bx + c > 0$ for all $x \in \mathbb{R}$.
- If $a < 0$ and $D < 0$, then $ax^2 + bx + c < 0$ for all $x \in \mathbb{R}$.

Because such factors never equal zero and never change sign, they have no real roots and can be safely eliminated from an inequality (remembering to flip the inequality sign if you divide by an always-negative factor).

### Example 1: Recognizing an Always-Positive Quadratic with No Real Solutions

Find all real values of $x$ such that $3x^2 - 7x + 6 < 0$.

**Idea / Strategy:** Check the leading coefficient $a$ and the discriminant $D = b^2 - 4ac$ to see whether the quadratic ever changes sign.

Let $f(x) = 3x^2 - 7x + 6$. Comparing with $ax^2 + bx + c$, we have $a = 3$, $b = -7$, and $c = 6$.

Compute the discriminant:

$$
D = b^2 - 4ac = (-7)^2 - 4(3)(6) = 49 - 72 = -23 < 0
$$

Since $a = 3 > 0$ and $D < 0$, the quadratic expression is strictly positive for every real number:

$$
3x^2 - 7x + 6 > 0 \quad \forall \, x \in \mathbb{R}
$$

Hence, there is no real $x$ for which $3x^2 - 7x + 6 < 0$, so the solution set is:

$$
x \in \phi
$$

### Example 2: Solving an Always-Positive Quadratic Inequality

Find all real values of $x$ such that $2x^2 + 4x + 9 > 0$.

**Idea / Strategy:** Compute $a$ and $D$ to determine whether $2x^2 + 4x + 9$ stays strictly above the $x$-axis for all real $x$.

Let $f(x) = 2x^2 + 4x + 9$. Here $a = 2 > 0$, $b = 4$, and $c = 9$.

Compute the discriminant:

$$
D = b^2 - 4ac = 4^2 - 4(2)(9) = 16 - 72 = -56 < 0
$$

Since $a > 0$ and $D < 0$, $2x^2 + 4x + 9 > 0$ holds for every real number $x$. Therefore:

$$
x \in (-\infty, \infty)
$$

---

## Zeros, Poles, and the Standard Rational Form

To apply the general Method of Intervals, write the rational expression in factored standard form:

$$
g(x) = \frac{(x - b_1)^{k_1}(x - b_2)^{k_2}\cdots(x - b_n)^{k_n}}{(x - a_1)^{r_1}(x - a_2)^{r_2}\cdots(x - a_n)^{r_n}}
$$

where $k_1, k_2, \dots, k_n \in \mathbb{N}$ and $r_1, r_2, \dots, r_n \in \mathbb{N}$ are natural-number exponents, and $b_1, b_2, \dots, b_n$ and $a_1, a_2, \dots, a_n$ are real numbers.

- **Zeros (Roots):** The points $x = b_1, b_2, \dots, b_n$ where the **numerator** becomes zero. At these points, $g(x) = 0$ (provided the denominator is non-zero).
- **Poles:** The points $x = a_1, a_2, \dots, a_n$ where the **denominator** becomes zero. At these points, $g(x)$ is **undefined**, so poles are **never** part of the solution set.

**Important Setup Rule:** Every linear factor must be written in the form $(x - c)$ with the coefficient of $x$ equal to $+1$. If you see a factor like $(3 - x)$, rewrite it as $-(x - 3)$ and adjust the overall sign of the inequality accordingly.

### Example 3: Identifying Zeros, Poles, and Multiplicities

Classify all zeros and poles, along with their multiplicities (exponents), for the rational function:

$$
f(x) = \frac{(x - 2)^{10}(x + 1)^3\left(x - \frac{1}{2}\right)^5(x + 8)^2}{x^{24}(x - 3)^3(x + 2)^5}
$$

**Idea / Strategy:** Set each numerator factor to zero to find the zeros, set each denominator factor to zero to find the poles, and record whether each exponent is odd or even.

All factors already have $+1$ as the coefficient of $x$. Listing them in increasing order:

| Critical Point | Source | Type | Factor | Exponent | Parity |
| :--- | :--- | :--- | :--- | :--- | :--- |
| $x = -8$ | Numerator | Zero | $(x + 8)^2$ | $2$ | Even |
| $x = -2$ | Denominator | Pole | $(x + 2)^5$ | $5$ | Odd |
| $x = -1$ | Numerator | Zero | $(x + 1)^3$ | $3$ | Odd |
| $x = 0$ | Denominator | Pole | $x^{24}$ | $24$ | Even |
| $x = \frac{1}{2}$ | Numerator | Zero | $\left(x - \frac{1}{2}\right)^5$ | $5$ | Odd |
| $x = 2$ | Numerator | Zero | $(x - 2)^{10}$ | $10$ | Even |
| $x = 3$ | Denominator | Pole | $(x - 3)^3$ | $3$ | Odd |

Notice that $x = -2, 0, 3$ are poles and must always be excluded from the domain of $f(x)$.

---

## The Four-Step Wavy Curve Algorithm and Parity Rule

Why does the sign alternate at some critical points and stay the same at others?

Consider a single factor $(x - c)^m$ as $x$ crosses $c$ from right ($x > c$) to left ($x < c$):
- When $x > c$, $(x - c) > 0$, so $(x - c)^m > 0$.
- When $x < c$, $(x - c) < 0$. If $m$ is **odd**, $(x - c)^m < 0$ (sign flips). If $m$ is **even**, $(x - c)^m > 0$ (sign stays the same).

All other factors $(x - d)^p$ with $d \neq c$ keep the same sign just to the left and just to the right of $c$. This proves the **Parity Rule**: crossing a critical point flips the sign of $g(x)$ if its total multiplicity is **odd**, and retains the sign if its total multiplicity is **even**.

Follow these four steps to solve $g(x) > 0$ or $g(x) < 0$:

```mermaid
flowchart TD
    A["1. Find all zeros (numerator = 0) and poles (denominator = 0)"] --> B["2. Mark all zeros and poles on the real line with vertical bars to form intervals"]
    B --> C["3. Determine sign in the rightmost interval (+ when all factors are (x - c))"]
    C --> D["4. Move left: flip sign at odd multiplicity, retain sign at even multiplicity"]
    D --> E["5. Take union of (+) intervals for g(x) > 0 or (-) intervals for g(x) < 0"]
```

### Step-by-Step Procedure

1. Find the **zeros** and **poles** of the function $g(x)$.
2. Mark all zeros and poles on the real line in increasing order and place a vertical bar at each point, dividing the real line into disjoint intervals.
3. Determine the sign of $g(x)$ in any one interval (most easily the rightmost interval $(M, \infty)$, where every standard factor $(x - c)$ is positive, so $g(x) > 0$). Moving left across each critical point, **alternate** the sign if the pole or zero dividing the two intervals has appeared an **odd** number of times; otherwise **retain** the sign.
4. For $g(x) > 0$, take the union of all intervals marked with a $+$ sign. For $g(x) < 0$, take the union of all intervals marked with a $-$ sign.

### Example 4: Solving Strict Rational Inequalities Using the Sign Scheme

Solve the inequalities $f(x) > 0$ and $f(x) < 0$ where:

$$
f(x) = \frac{(x - 2)^{10}(x + 1)^3\left(x - \frac{1}{2}\right)^5(x + 8)^2}{x^{24}(x - 3)^3(x + 2)^5}
$$

**Idea / Strategy:** Use the zeros, poles, and parities found in Example 3 to build the sign scheme from right to left, then read off the $+$ intervals for $f(x) > 0$ and the $-$ intervals for $f(x) < 0$.

The critical points in increasing order are $-8, -2, -1, 0, \frac{1}{2}, 2, 3$.

For $x > 3$, every factor $(x - c)$ is positive, so $f(x) > 0$ on $(3, \infty)$. Moving from right to left and applying the parity rule:

| Interval | Boundary Crossed (from right) | Multiplicity (Parity) | Sign Change? | Sign of $f(x)$ |
| :--- | :--- | :--- | :--- | :--- |
| $(3, \infty)$ | Rightmost interval |   |   | $+$ |
| $(2, 3)$ | $x = 3$ (pole) | $3$ (Odd) | Yes | $-$ |
| $\left(\frac{1}{2}, 2\right)$ | $x = 2$ (zero) | $10$ (Even) | No | $-$ |
| $\left(0, \frac{1}{2}\right)$ | $x = \frac{1}{2}$ (zero) | $5$ (Odd) | Yes | $+$ |
| $(-1, 0)$ | $x = 0$ (pole) | $24$ (Even) | No | $+$ |
| $(-2, -1)$ | $x = -1$ (zero) | $3$ (Odd) | Yes | $-$ |
| $(-8, -2)$ | $x = -2$ (pole) | $5$ (Odd) | Yes | $+$ |
| $(-\infty, -8)$ | $x = -8$ (zero) | $2$ (Even) | No | $+$ |

Because the inequalities are strict ($> 0$ and $< 0$), neither zeros nor poles are included in the solution intervals.

- For $f(x) > 0$, take the union of all $+$ intervals:

$$
x \in (-\infty, -8) \cup (-8, -2) \cup (-1, 0) \cup \left(0, \frac{1}{2}\right) \cup (3, \infty)
$$

- For $f(x) < 0$, take the union of all $-$ intervals:

$$
x \in (-2, -1) \cup \left(\frac{1}{2}, 2\right) \cup (2, 3)
$$

---

## Non-Strict Inequalities ($\le, \ge$), Endpoint Inclusion, and Algebraic Simplification

When solving non-strict inequalities ($g(x) \ge 0$ or $g(x) \le 0$), handle endpoints carefully:

1. **Include Zeros:** Any point $x = b_i$ that makes only the numerator zero gives $g(b_i) = 0$, which satisfies both $\ge 0$ and $\le 0$. Include it with square brackets `[` or `]`, or as a singleton $\{b_i\}$ if the sign on both sides has the opposite sign.
2. **Always Exclude Poles:** Any point $x = a_j$ that makes the denominator zero leaves $g(a_j)$ undefined. Always use open parentheses `(` or `)` at poles, even for $\le 0$ or $\ge 0$.
3. **Never Cross-Multiply by Variables:** If an inequality has fractions on both sides or multiple terms, bring everything to one side, combine into a single fraction, and factorize. Multiplying by a denominator whose sign depends on $x$ can silently flip the inequality on part of the domain.
4. **Preserve Domain When Cancelling:** If a common factor $(x - c)$ cancels between numerator and denominator, you must still record $x \neq c$ in the final answer.

### Example 5: Counting Positive Integral Solutions with High Exponents

Find the number of positive integral values of $x$ satisfying the inequality:

$$
\frac{(x - 4)^{2013}(x + 8)^{2014}(x + 1)}{x^{2016}(x - 2)^3(x + 3)^5(x - 6)(x + 9)^{2012}} \le 0
$$

**Idea / Strategy:** High exponents like $2012, 2013, 2014, 2016$ look intimidating, but only their **parity** (odd vs. even) matters for the sign scheme. Build the sign table, include zeros (exclude poles), and count the positive integers in the resulting intervals.

First, list the zeros and poles in increasing order:

- **Zeros (numerator $= 0$, included):** $-8$ (power $2014$, even), $-1$ (power $1$, odd), $4$ (power $2013$, odd).
- **Poles (denominator $= 0$, excluded):** $-9$ (power $2012$, even), $-3$ (power $5$, odd), $0$ (power $2016$, even), $2$ (power $3$, odd), $6$ (power $1$, odd).

Ordered critical points: $-9, -8, -3, -1, 0, 2, 4, 6$.

In the rightmost interval $(6, \infty)$, every factor is positive, so the expression is $+$. Moving left:

| Interval | Boundary Crossed | Multiplicity (Parity) | Sign |
| :--- | :--- | :--- | :--- |
| $(6, \infty)$ | Rightmost interval |   | $+$ |
| $[4, 6)$ | $x = 6$ (pole) | $1$ (Odd) | $-$ |
| $(2, 4]$ | $x = 4$ (zero) | $2013$ (Odd) | $+$ |
| $(0, 2)$ | $x = 2$ (pole) | $3$ (Odd) | $-$ |
| $[-1, 0)$ | $x = 0$ (pole) | $2016$ (Even) | $-$ |
| $(-3, -1]$ | $x = -1$ (zero) | $1$ (Odd) | $+$ |
| $(-8, -3)$ | $x = -3$ (pole) | $5$ (Odd) | $-$ |
| $(-9, -8)$ | $x = -8$ (zero) | $2014$ (Even) | $-$ |
| $(-\infty, -9)$ | $x = -9$ (pole) | $2012$ (Even) | $-$ |

At $x = -8$, the numerator is $0$ and the denominator is non-zero, so $x = -8$ satisfies $\le 0$ and merges $(-9, -8) \cup \{-8\} \cup (-8, -3)$ into $(-9, -3)$. Thus, the full solution set is:

$$
x \in (-\infty, -9) \cup (-9, -3) \cup [-1, 0) \cup (0, 2) \cup [4, 6)
$$

Now count the **positive integral** values ($x \in \mathbb{Z}^+$):
- From $(0, 2)$: $x = 1$.
- From $[4, 6)$: $x = 4, 5$ ($x = 6$ is excluded because it is a pole).

Therefore, the positive integral solutions are $x = 1, 4, 5$, giving **3** solutions.

### Example 6: Combining Fractions and Checking Domain Restrictions

Find the number of non-negative integral values of $x$ satisfying the inequality:

$$
\frac{2}{x^2 - x + 1} - \frac{1}{x + 1} - \frac{2x - 1}{x^3 + 1} \ge 0
$$

**Idea / Strategy:** Factor $x^3 + 1 = (x + 1)(x^2 - x + 1)$ to combine all three fractions over a single common denominator, record the domain restriction $x \neq -1$, and check the discriminant of $x^2 - x + 1$.

Using $x^3 + 1 = (x + 1)(x^2 - x + 1)$, combine all terms over the common denominator $(x + 1)(x^2 - x + 1)$:

$$
\frac{2(x + 1) - (x^2 - x + 1) - (2x - 1)}{x^3 + 1} \ge 0
$$

Expand and simplify the numerator:

$$
\frac{2x + 2 - x^2 + x - 1 - 2x + 1}{x^3 + 1} \ge 0 \implies \frac{-x^2 + x + 2}{x^3 + 1} \ge 0
$$

Multiply both sides by $-1$ (which flips $\ge$ to $\le$) so the leading coefficient of the numerator is positive:

$$
\frac{x^2 - x - 2}{x^3 + 1} \le 0 \implies \frac{(x + 1)(x - 2)}{(x + 1)(x^2 - x + 1)} \le 0
$$

Here $x = -1$ makes the denominator zero, so $x \neq -1$. Cancelling $(x + 1)$ while keeping the restriction $x \neq -1$:

$$
\frac{x - 2}{x^2 - x + 1} \le 0, \quad x \neq -1
$$

Check the quadratic $x^2 - x + 1$: here $a = 1 > 0$ and $D = (-1)^2 - 4(1)(1) = -3 < 0$, so $x^2 - x + 1 > 0$ for all $x \in \mathbb{R}$. It never vanishes and never changes sign. Thus the inequality reduces to:

$$
x - 2 \le 0 \quad \text{with } x \neq -1
$$

This gives:

$$
x \in (-\infty, -1) \cup (-1, 2]
$$

The **non-negative integral** values ($x \ge 0$, $x \in \mathbb{Z}$) in this solution set are:

$$
x \in \{0, 1, 2\}
$$

Hence, there are **3** non-negative integral solutions.

---

## Quick Formula Summary

| Concept | Formula / Rule | Condition / Domain |
| :--- | :--- | :--- |
| Standard Rational Form | $g(x) = \frac{(x - b_1)^{k_1}\cdots(x - b_n)^{k_n}}{(x - a_1)^{r_1}\cdots(x - a_n)^{r_n}}$ | $k_i, r_j \in \mathbb{N}$; $a_j, b_i \in \mathbb{R}$; leading coeff $+1$ |
| Zeros vs. Poles | Zeros: $x = b_i$ (num $= 0$); Poles: $x = a_j$ (den $= 0$) | Poles are **always excluded** ($x \neq a_j$) |
| Parity Rule | Odd power $\implies$ sign flips; Even power $\implies$ sign stays | Check total multiplicity of each distinct root/pole |
| Always-Positive Quadratic | $ax^2 + bx + c > 0 \ \forall \, x \in \mathbb{R}$ | $a > 0$ and $D = b^2 - 4ac < 0$ |
| Always-Negative Quadratic | $ax^2 + bx + c < 0 \ \forall \, x \in \mathbb{R}$ | $a < 0$ and $D = b^2 - 4ac < 0$ |
| Non-Strict Inequalities | $\ge 0$ or $\le 0$ | Include distinct zeros; always exclude poles |

---

## Common Mistakes and JEE Traps

1. **Including poles in non-strict inequalities ($\le$ or $\ge$)**
   - **Wrong:** Writing $x \in [1, 2]$ for $\frac{x - 4}{x - 6} \le 0$.
   - **Right:** Always exclude denominator roots (poles): $x \in [4, 6)$.

2. **Alternating the sign at an even-multiplicity critical point**
   - **Wrong:** Flipping from $+$ to $-$ when crossing $x = 2$ in $(x - 2)^{10}$ or $x = 0$ in $x^{24}$.
   - **Right:** Retain the same sign across any zero or pole with an even exponent, and remember that an even-power zero still satisfies $= 0$ in $\le$ or $\ge$ inequalities.

3. **Forgetting to rewrite $(c - x)$ in standard $(x - c)$ form**
   - **Wrong:** Assuming the rightmost interval $(c, \infty)$ is $+$ for $\frac{x - 1}{3 - x} > 0$.
   - **Right:** Factor out $-1$ first: $\frac{x - 1}{-(x - 3)} > 0 \iff \frac{x - 1}{x - 3} < 0$, so $(3, \infty)$ is actually negative in the original expression.

4. **Cancelling a common factor without recording its domain restriction**
   - **Wrong:** Cancelling $(x + 1)$ in $\frac{(x + 1)(x - 2)}{(x + 1)(x^2 - x + 1)} \le 0$ and writing $x \in (-\infty, 2]$.
   - **Right:** Record $x \neq -1$ before cancelling, giving $x \in (-\infty, -1) \cup (-1, 2]$.

---

## Quick Check (Try It Yourself)

### Question 1
Solve the inequality $\frac{(x - 1)^2(x + 3)}{x - 5} \ge 0$.

<details>
<summary>Show Answer & Explanation</summary>

The critical points are $x = -3$ (zero, odd multiplicity $1$), $x = 1$ (zero, even multiplicity $2$), and $x = 5$ (pole, odd multiplicity $1$).

- On $(5, \infty)$: $+$
- On $(1, 5)$: $-$ (odd power at pole $x = 5$)
- On $(-3, 1)$: $-$ (even power at zero $x = 1$)
- On $(-\infty, -3]$: $+$ (odd power at zero $x = -3$)

Since the inequality is $\ge 0$, include the zeros $x = -3$ and $x = 1$, and exclude the pole $x = 5$:

$$
x \in (-\infty, -3] \cup \{1\} \cup (5, \infty)
$$

</details>

### Question 2
Find all real $x$ satisfying $\frac{x^2 + 2x + 5}{x - 4} < 0$.

<details>
<summary>Show Answer & Explanation</summary>

Check the quadratic numerator $x^2 + 2x + 5$: here $a = 1 > 0$ and $D = 2^2 - 4(1)(5) = 4 - 20 = -16 < 0$. Therefore, $x^2 + 2x + 5 > 0$ for all $x \in \mathbb{R}$.

Dividing both sides by this always-positive factor leaves:

$$
x - 4 < 0 \implies x \in (-\infty, 4)
$$

</details>

### Question 3
How many **positive integral** values of $x$ satisfy $\frac{(x - 3)^{2015}(x + 2)^{2014}}{(x - 1)^2(x - 6)} \le 0$?

<details>
<summary>Show Answer & Explanation</summary>

The critical points in increasing order are $-2$ (zero, even), $1$ (pole, even), $3$ (zero, odd), and $6$ (pole, odd).

- On $(6, \infty)$: $+$
- On $[3, 6)$: $-$ (odd power at pole $6$, zero $3$ included)
- On $(1, 3]$: $+$ (odd power at zero $3$)
- On $(-2, 1)$: $+$ (even power at pole $1$)
- On $(-\infty, -2)$: $+$ (even power at zero $-2$, and $x = -2$ is included)

The full solution set is $x \in \{-2\} \cup [3, 6)$. The positive integers in $[3, 6)$ are $x = 3, 4, 5$, so there are **3** positive integral solutions.

</details>

