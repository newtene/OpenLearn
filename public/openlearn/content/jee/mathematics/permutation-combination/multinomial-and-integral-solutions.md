# Multinomial Theorem and Integral Solutions

## Introduction

Suppose you have $10$ identical coins and want to distribute them among $4$ people, or you want to count how many non-negative integer triples $(x, y, z)$ satisfy $x + y + z = 20$. Listing every case by hand is slow and error-prone, especially when constraints such as "at least one each," "only even numbers," or "sum between $16$ and $20$" are added.

The **multinomial distribution method** (often visualized using **partition walls** or **separators**) turns all of these counting problems into a single binomial coefficient $^{N}C_{K}$. Think of lining up $n$ identical coins in a row and placing $r - 1$ partition walls between them to divide the coins into $r$ shares: every placement of the walls corresponds to one unique distribution, and therefore one unique integral solution.

Before starting this lesson, you should be comfortable with:
- Basic combinations $^{n}C_{r} = \frac{n!}{r!(n-r)!}$ and factorial simplification
- The Fundamental Principle of Counting (multiplication for independent choices)
- The Pascal/hockey-stick identity $^{r}C_{r} + {}^{r+1}C_{r} + \dots + {}^{m}C_{r} = {}^{m+1}C_{r+1}$

---

## Distribution of Identical Objects Among Persons (Zero or More Allowed)

When objects are **identical** (indistinguishable), only the *count* each person receives matters not *which* specific object they get.

![Stars and bars diagram illustrating identical objects partitioned into distinct groups using separator bars](assets/stars-and-bars-distribution.webp)
*Figure: Visualizing the partition wall (stars and bars) method: identical objects placed in a row are divided into distinct shares by separator bars.*

### Formula and Step-by-Step Proof

The total number of ways in which $n$ identical objects (such as coins) can be distributed among $r$ distinct persons so that each person may receive **any number of objects** (including $0$) is:

$$
{}^{n+r-1}C_{r-1} = \frac{(n + r - 1)!}{(r - 1)!\,n!}
$$

**Proof (Partition Wall / Separator Method):**

Consider distributing $n = 6$ identical coins among $r = 3$ persons $R$, $S$, and $G$.

1. Imagine $6$ identical coins placed in a row, together with $3 - 1 = 2$ identical **partition walls** (separators) that divide the coins into $3$ regions:
   - Coins to the left of the first wall go to $R$.
   - Coins between the first and second walls go to $S$.
   - Coins to the right of the second wall go to $G$.
2. Together, there are $6 + 2 = 8$ places in a line. Selecting any $2$ of these $8$ places for the partition walls automatically determines how many coins $R$, $S$, and $G$ receive (including $0$ coins if two walls are adjacent or a wall is at an end).
3. Therefore, the number of distributions is $^{8}C_{2}$.

In general, for $n$ identical objects and $r$ persons, we have $n$ identical objects and $r - 1$ identical partition walls, giving $n + r - 1$ total positions. Choosing which $r - 1$ positions hold the partition walls gives:

$$
{}^{n+r-1}C_{r-1} = \frac{(n + r - 1)!}{(r - 1)!\,n!}
$$

**Connection to the Multinomial Theorem:** When distributing $n$ identical objects among $r$ persons where each person can receive $0, 1, 2, \dots$ objects, each person corresponds to a factor $(1 + x + x^2 + \dots)$ and we seek the coefficient of $x^n$ in $(1 + x + x^2 + \dots)^r = (1 - x)^{-r}$, which is $^{n+r-1}C_{r-1}$. When there are multiple types of identical objects (say apples and oranges), we distribute each type independently and multiply the counts.

### Example 1: Distributing 10 Identical Coins Among 4 Beggars (Any Number Allowed)

In how many ways can $10$ identical coins be distributed among $4$ beggars if each beggar can get any number of coins?

**Idea / Strategy:** Since the coins are identical and each beggar can receive $0$ or more coins, apply the Type-1 formula $^{n+r-1}C_{r-1}$ directly with $n = 10$ and $r = 4$.

**Step 1:** Identify $n$ and $r$.

Here $n = 10$ (identical coins) and $r = 4$ (distinct beggars).

**Step 2:** Apply the formula $^{n+r-1}C_{r-1}$.

$$
\text{Number of ways} = {}^{10+4-1}C_{4-1} = {}^{13}C_{3}
$$

**Step 3:** Compute $^{13}C_{3}$.

$$
{}^{13}C_{3} = \frac{13 \times 12 \times 11}{3 \times 2 \times 1} = 13 \times 2 \times 11 = 286
$$

**Domain / Edge-Case Check:** Each beggar is allowed to get $0$ coins (for example, $(10, 0, 0, 0)$ is valid), so no pre-allocation is needed.

**Answer:** $286$ ways.

---

### Example 2: Distributing Two Types of Identical Fruits Among 3 Persons

Find the number of ways in which $15$ identical apples and $10$ identical oranges can be distributed among $3$ persons, each receiving none, one, or more.

**Idea / Strategy:** Distribute the $15$ identical apples among $3$ persons and the $10$ identical oranges among $3$ persons independently, then multiply the two counts by the Fundamental Principle of Counting.

**Step 1:** Distribute the $15$ identical apples among $3$ persons ($n_1 = 15$, $r = 3$).

$$
\text{Ways for apples} = {}^{15+3-1}C_{3-1} = {}^{17}C_{2} = {}^{17}C_{15}
$$

$$
{}^{17}C_{2} = \frac{17 \times 16}{2 \times 1} = 136
$$

**Step 2:** Distribute the $10$ identical oranges among $3$ persons ($n_2 = 10$, $r = 3$).

$$
\text{Ways for oranges} = {}^{10+3-1}C_{3-1} = {}^{12}C_{2} = {}^{12}C_{10}
$$

$$
{}^{12}C_{2} = \frac{12 \times 11}{2 \times 1} = 66
$$

**Step 3:** Multiply the independent counts.

$$
\text{Total number of ways} = {}^{17}C_{15} \times {}^{12}C_{10} = 136 \times 66 = 8976
$$

**Domain / Edge-Case Check:** Apples and oranges do not interfere with one another, and each person may receive $0$ apples and $0$ oranges, so both distributions use the unrestricted formula.

**Answer:** $8976$ ways.

---

### Example 3: Outcomes When $n$ Identical Dice Are Rolled

If $n$ identical dice are rolled, find the number of possible outcomes.

**Idea / Strategy:** Because the dice are identical, an outcome is completely determined by *how many* dice show each face $1, 2, 3, 4, 5, 6$ not which die shows which face.

**Step 1:** Define variables for the face counts.

Let face $i$ appear on $a_i$ dice for $i = 1, 2, 3, 4, 5, 6$. Each $a_i$ is a non-negative integer ($a_i \ge 0$), and the total number of dice is $n$:

$$
a_1 + a_2 + a_3 + a_4 + a_5 + a_6 = n
$$

**Step 2:** Count the non-negative integral solutions with $r = 6$ variables summing to $n$.

$$
\text{Number of outcomes} = {}^{n+6-1}C_{6-1} = {}^{n+5}C_{5}
$$

**Domain / Edge-Case Check:** For $n = 1$, $^{1+5}C_{5} = {}^{6}C_{5} = 6$, which matches the $6$ faces of a single die. Note that $6^n$ would be wrong because $6^n$ assumes the dice are *distinct*.

**Answer:** $^{n+5}C_{5}$.

---

## Distribution When Every Recipient Gets At Least One Object

Often a problem forbids empty shares: every person must receive at least one coin, or no box may remain empty.

### Formula and Step-by-Step Derivation

If $n$ identical objects are to be distributed among $r$ distinct persons such that **each person receives at least $1$ object** (requiring $n \ge r$):

1. First, give $1$ identical object to each of the $r$ persons. Because the objects are identical, there is only **$1$ way** to do this.
2. Now $n - r$ identical objects remain, and they can be distributed among the $r$ persons with **no restriction** (each person can get $0$ or more additional objects).
3. Applying the Type-1 formula with $n_{\text{rem}} = n - r$ gives:

$$
{}^{(n-r)+r-1}C_{r-1} = {}^{n-1}C_{r-1}
$$

### Example 4: Distributing 10 Identical Coins Among 4 Beggars (At Least One Each)

In how many ways can $10$ identical coins be distributed among $4$ beggars ($B_1, B_2, B_3, B_4$) if each beggar gets at least one coin?

**Idea / Strategy:** Pre-allocate $1$ coin to each of the $4$ beggars first, then distribute the remaining $10 - 4 = 6$ coins freely among the $4$ beggars.

**Step 1:** Give $1$ coin to each beggar ($B_1, B_2, B_3, B_4$ each get $1$ coin).

$$
\text{Remaining coins} = 10 - 4 = 6
$$

**Step 2:** Distribute the remaining $n = 6$ identical coins among $r = 4$ beggars with any number ($0$ or more) allowed.

$$
\text{Number of ways} = {}^{6+4-1}C_{4-1} = {}^{9}C_{3}
$$

**Step 3:** Compute $^{9}C_{3}$.

$$
{}^{9}C_{3} = \frac{9 \times 8 \times 7}{3 \times 2 \times 1} = 3 \times 4 \times 7 = 84
$$

**Domain / Edge-Case Check:** Since $10 \ge 4$, pre-allocation is valid and leaves $6 \ge 0$ coins.

**Answer:** $^{9}C_{3} = 84$ ways.

---

### Example 5: Placing 5 Identical Balls into 3 Different Boxes (None Empty)

Find the number of ways in which $5$ identical balls can be kept in $3$ different boxes so that no box remains empty.

**Idea / Strategy:** Put $1$ ball into each of the $3$ boxes first, then distribute the remaining $5 - 3 = 2$ balls freely among the $3$ boxes.

**Step 1:** Place $1$ ball in each of the $3$ boxes.

$$
\text{Remaining balls} = 5 - 3 = 2
$$

**Step 2:** Distribute $n = 2$ identical balls into $r = 3$ different boxes without restriction.

$$
\text{Required number of ways} = {}^{2+3-1}C_{3-1} = {}^{4}C_{2} = \frac{4 \times 3}{2 \times 1} = 6
$$

**Domain / Edge-Case Check:** The boxes are *different* (distinct), while the balls are *identical*, and $5 \ge 3$ ensures every box can hold at least $1$ ball.

**Answer:** $6$ ways.

---

## Non-Negative Integral Solutions and Shifted Lower Bounds

Counting distributions of identical objects is algebraically identical to counting integer solutions of linear equations.

### Equivalence and Shifted Lower-Bound Substitutions

1. **Non-negative integral solutions:** The number of non-negative integral solutions ($x_i \ge 0$ for all $i$) of

$$
x_1 + x_2 + x_3 + \dots + x_r = n
$$

is equal to the number of ways to distribute $n$ identical objects among $r$ persons:

$$
{}^{n+r-1}C_{r-1}
$$

2. **Shifted lower bounds:** Suppose each variable has a different integer lower bound $x_i \ge a_i$.
   - First convert strict inequalities to non-strict ones (for integers, $z > 3 \iff z \ge 4$, and $x > -1 \iff x \ge 0$).
   - Define new non-negative variables $y_i = x_i - a_i \ge 0$.
   - Substitute $x_i = y_i + a_i$ into the equation to get:

$$
y_1 + y_2 + \dots + y_r = n - (a_1 + a_2 + \dots + a_r) = N
$$

   - If $N \ge 0$, the number of solutions is $^{N+r-1}C_{r-1}$. If $N < 0$, there are $0$ solutions.

### Example 6: Non-Negative Integral Solutions of $x + y + z = 20$

Find the number of non-negative integral solutions of $x + y + z = 20$.

**Idea / Strategy:** "Non-negative" means $x \ge 0$, $y \ge 0$, $z \ge 0$. Apply $^{n+r-1}C_{r-1}$ directly with $n = 20$ and $r = 3$.

**Step 1:** Identify $n = 20$ and $r = 3$.

**Step 2:** Compute the number of solutions.

$$
\text{Number of solutions} = {}^{20+3-1}C_{3-1} = {}^{22}C_{2} = \frac{22 \times 21}{2} = 231
$$

**Domain / Edge-Case Check:** Zero values such as $(20, 0, 0)$ are included because "non-negative" allows $0$.

**Answer:** $^{22}C_{2} = 231$.

---

### Example 7: Integral Solutions with Mixed Lower Bounds ($x > -1$, $y \ge 0$, $z > 3$)

Find the number of integral solutions of $x + y + z = 20$ such that $x > -1$, $y \ge 0$, and $z > 3$.

**Idea / Strategy:** Rewrite the strict inequalities on integers as non-strict bounds, shift the variables to make all lower bounds $0$, and apply $^{N+r-1}C_{r-1}$.

**Step 1:** Convert strict inequalities to non-strict integer inequalities.
- $x > -1 \implies x \ge 0$
- $y \ge 0$
- $z > 3 \implies z \ge 4$

**Step 2:** Shift $z$ by setting $z = z' + 4$ where $z' \ge 0$ (while $x \ge 0$ and $y \ge 0$ already).

$$
x + y + (z' + 4) = 20 \implies x + y + z' = 20 - 4 = 16
$$

**Step 3:** Apply $^{N+r-1}C_{r-1}$ with $N = 16$ and $r = 3$.

$$
\text{Number of solutions} = {}^{16+3-1}C_{3-1} = {}^{18}C_{2} = \frac{18 \times 17}{2} = 153
$$

**Domain / Edge-Case Check:** $N = 16 \ge 0$, so solutions exist. Remember that for integers, $z > 3$ starts at $4$, not $3$.

**Answer:** $^{18}C_{2} = 153$.

---

## Even and Odd Integral Solutions

When variables are restricted to **non-negative even** or **non-negative odd** integers, we re-parameterize each variable in terms of a new non-negative integer $p, q, r \ge 0$.

### Substitutions and Parity Rules

| Constraint on $x_i$ | Substitution | Condition on New Variable |
| :--- | :--- | :--- |
| Non-negative even ($0, 2, 4, \dots$) | $x_i = 2p_i$ | $p_i \ge 0$ |
| Non-negative odd ($1, 3, 5, \dots$) | $x_i = 2p_i + 1$ | $p_i \ge 0$ |

**Parity Check:** Before solving, check whether the left-hand side and right-hand side have the same parity:
- A sum of even integers is always **even**. If $n$ is odd, there are $0$ solutions.
- A sum of $r$ odd integers is **even** if $r$ is even, and **odd** if $r$ is odd. If the parity of $r$ does not match the parity of $n$, there are $0$ solutions.

### Example 8: Non-Negative Even and Odd Solutions of $x + y + z = 20$

For the equation $x + y + z = 20$, find:
1. The number of non-negative **even** integral solutions.
2. The number of non-negative **odd** integral solutions.

**Idea / Strategy:** Substitute $x = 2p, y = 2q, z = 2r$ for even solutions, and check parity for odd solutions.

**Part 1 (Non-negative even solutions):**

**Step 1:** Let $x = 2p$, $y = 2q$, $z = 2r$ where $p, q, r \in \{0, 1, 2, \dots\}$, so $p \ge 0$, $q \ge 0$, $r \ge 0$.

**Step 2:** Substitute into $x + y + z = 20$.

$$
2p + 2q + 2r = 20 \implies 2(p + q + r) = 20 \implies p + q + r = 10
$$

**Step 3:** Count non-negative integral solutions with $n = 10$ and $r = 3$.

$$
\text{Number of solutions} = {}^{10+3-1}C_{3-1} = {}^{12}C_{2} = \frac{12 \times 11}{2} = 66
$$

**Part 2 (Non-negative odd solutions):**

If $x, y, z$ are all odd, then $x + y + z$ is the sum of three odd integers, which is always **odd**. However, the right-hand side is $20$, which is **even**. Therefore, no such solution is possible.

**Domain / Edge-Case Check:** In Part 1, $0$ is an even non-negative integer ($p = 0 \implies x = 0$), so $p, q, r \ge 0$ is exact. In Part 2, parity mismatch immediately gives $0$ solutions.

**Answer:** (1) $^{12}C_{2} = 66$; (2) Not possible ($0$ solutions).

---

### Example 9: Non-Negative Odd Integral Solutions of $x + y + z = 21$

Find the number of non-negative odd integral solutions of $x + y + z = 21$.

**Idea / Strategy:** Set $x = 2p + 1$, $y = 2q + 1$, $z = 2r + 1$ with $p, q, r \ge 0$ and simplify the equation.

**Step 1:** Check parity: the sum of $3$ odd integers is odd, and $21$ is odd, so solutions exist.

**Step 2:** Substitute $x = 2p + 1$, $y = 2q + 1$, $z = 2r + 1$ ($p, q, r \ge 0$).

$$
(2p + 1) + (2q + 1) + (2r + 1) = 21
$$

$$
2(p + q + r) + 3 = 21 \implies 2(p + q + r) = 18 \implies p + q + r = 9
$$

**Step 3:** Count non-negative integral solutions with $n = 9$ and $r = 3$.

$$
\text{Number of solutions} = {}^{9+3-1}C_{3-1} = {}^{11}C_{2} = \frac{11 \times 10}{2} = 55
$$

**Domain / Edge-Case Check:** When $p = 0$, $x = 1$ (the smallest positive/non-negative odd integer), so $p, q, r \ge 0$ covers all non-negative odd integers.

**Answer:** $^{11}C_{2} = 55$.

---

## Inequality-Bounded Sums

Sometimes the sum of variables is bounded by an inequality such as $a < x_1 + x_2 + \dots + x_r \le b$ instead of a single fixed value.

### Strategy: Parameterize the Sum and Use the Hockey-Stick Identity

1. Write the sum as $x_1 + x_2 + \dots + x_r = b - t$, where $t$ ranges over the integer values that keep the sum strictly above $a$ and at most $b$.
2. For each $t$, count the solutions using the appropriate formula (for positive integers $x_i \ge 1$, a sum equal to $k$ has $^{k-1}C_{r-1}$ solutions).
3. Sum over $t$ and simplify using the identity:

$$
{}^{r-1}C_{r-1} + {}^{r}C_{r-1} + {}^{r+1}C_{r-1} + \dots + {}^{m}C_{r-1} = {}^{m+1}C_{r}
$$

Equivalently, $\text{solutions with sum} \le b$ minus $\text{solutions with sum} \le a$.

### Example 10: Positive Integral Solutions of $15 < x_1 + x_2 + x_3 \le 20$

Find the total number of positive integral solutions of $15 < x_1 + x_2 + x_3 \le 20$.

**Idea / Strategy:** Let $x_1 + x_2 + x_3 = 20 - t$ for $t = 0, 1, 2, 3, 4$ (so the sum takes values $20, 19, 18, 17, 16$), count positive integral solutions for each $t$, and collapse the sum using the hockey-stick identity.

**Step 1:** Identify the allowed sums and parameterize with $t$.

Since $x_1 + x_2 + x_3$ is an integer strictly greater than $15$ and at most $20$, we can write:

$$
x_1 + x_2 + x_3 = 20 - t, \quad t \in \{0, 1, 2, 3, 4\}
$$

**Step 2:** Count positive integral solutions ($x_1, x_2, x_3 \ge 1$) for a fixed $t$.

Using the "at least $1$ each" formula $^{n-1}C_{r-1}$ with $n = 20 - t$ and $r = 3$:

$$
\text{Solutions for a given } t = {}^{(20-t)-1}C_{3-1} = {}^{19-t}C_{2}
$$

**Step 3:** Sum over $t = 0, 1, 2, 3, 4$.

$$
\text{Required value} = \sum_{t=0}^{4} {}^{19-t}C_{2} = {}^{19}C_{2} + {}^{18}C_{2} + {}^{17}C_{2} + {}^{16}C_{2} + {}^{15}C_{2}
$$

Using the hockey-stick identity $\sum_{k=2}^{m} {}^{k}C_{2} = {}^{m+1}C_{3}$:

$$
\sum_{t=0}^{4} {}^{19-t}C_{2} = \sum_{k=2}^{19} {}^{k}C_{2} - \sum_{k=2}^{14} {}^{k}C_{2} = {}^{20}C_{3} - {}^{15}C_{3}
$$

**Step 4:** Evaluate $^{20}C_{3} - {}^{15}C_{3}$.

$$
{}^{20}C_{3} = \frac{20 \times 19 \times 18}{3 \times 2 \times 1} = 20 \times 19 \times 3 = 1140
$$

$$
{}^{15}C_{3} = \frac{15 \times 14 \times 13}{3 \times 2 \times 1} = 5 \times 7 \times 13 = 455
$$

$$
\text{Required value} = 1140 - 455 = 685
$$

**Domain / Edge-Case Check:** Each $x_i \ge 1$, so the minimum possible sum is $3$, which is well below $16$. Notice $t = 5$ would give sum $15$, which is excluded by the strict inequality $15 < x_1 + x_2 + x_3$.

**Answer:** $685$.

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| $n$ identical objects among $r$ persons (any number) | $^{n+r-1}C_{r-1}$ | $n \ge 0$, $r \ge 1$; $0$ allowed |
| $n$ identical objects among $r$ persons (at least $1$ each) | $^{n-1}C_{r-1}$ | $n \ge r \ge 1$; empty share forbidden |
| Non-negative integral solutions of $\sum_{i=1}^{r} x_i = n$ | $^{n+r-1}C_{r-1}$ | $x_i \ge 0$ for all $i$ |
| Shifted lower bounds $x_i \ge a_i$ | $^{N+r-1}C_{r-1}$, where $N = n - \sum a_i$ | $N \ge 0$; $0$ solutions if $N < 0$ |
| Non-negative even solutions | Substitute $x_i = 2p_i$ ($p_i \ge 0$) | $n$ must be even |
| Non-negative odd solutions | Substitute $x_i = 2p_i + 1$ ($p_i \ge 0$) | Parity of $n$ must match parity of $r$ |

---

## Common Mistakes and JEE Traps

1. **Mishandling strict inequalities on integers**
   - **Wrong:** Treating $z > 3$ as $z \ge 3$ and subtracting $3$ from $20$.
   - **Right:** For integers, $z > 3$ means $z \ge 4$, so you must subtract $4$ from $20$ (leaving $16$, not $17$).

2. **Confusing identical objects with distinct objects**
   - **Wrong:** Saying $n$ identical dice rolled have $6^n$ outcomes.
   - **Right:** Because the dice are identical, only the face counts $a_1 + \dots + a_6 = n$ matter, giving $^{n+5}C_{5}$ outcomes. ($6^n$ counts outcomes for $n$ *distinct* dice.)

3. **Forgetting the parity check for even/odd solutions**
   - **Wrong:** Blindly applying a substitution without checking whether the sum can match the parity of the variables.
   - **Right:** Three odd integers always add up to an odd integer, so $x + y + z = 20$ has $0$ odd integral solutions.

4. **Using $^{n+r-1}C_{r-1}$ when positive integers ($x_i \ge 1$) are required**
   - **Wrong:** Counting positive integral solutions of $x_1 + x_2 + x_3 = k$ as $^{k+2}C_{2}$.
   - **Right:** Give $1$ to each variable first, so positive integral solutions of $x_1 + x_2 + x_3 = k$ equal $^{k-1}C_{2}$.

---

## Quick Check (Try It Yourself)

1. Find the number of ways to distribute $8$ identical chocolates among $3$ children so that each child gets at least $1$ chocolate.

<details>
<summary>Show Answer & Explanation</summary>

Give $1$ chocolate to each of the $3$ children first. There are $8 - 3 = 5$ identical chocolates left to distribute freely among $3$ children.

$$
\text{Number of ways} = {}^{8-1}C_{3-1} = {}^{7}C_{2} = \frac{7 \times 6}{2} = 21
$$

</details>

2. Find the number of integral solutions of $x + y + z = 12$ such that $x \ge 1$, $y \ge 2$, and $z > 2$.

<details>
<summary>Show Answer & Explanation</summary>

Convert the strict inequality $z > 2$ to $z \ge 3$. Shift variables by setting $x = p + 1$, $y = q + 2$, and $z = r + 3$ with $p, q, r \ge 0$:

$$
(p + 1) + (q + 2) + (r + 3) = 12 \implies p + q + r = 6
$$

Using $^{n+r-1}C_{r-1}$ with $n = 6$ and $r = 3$:

$$
\text{Number of solutions} = {}^{6+3-1}C_{3-1} = {}^{8}C_{2} = \frac{8 \times 7}{2} = 28
$$

</details>

3. Find the number of non-negative even integral solutions of $x + y + z + w = 14$.

<details>
<summary>Show Answer & Explanation</summary>

Let $x = 2p$, $y = 2q$, $z = 2r$, $w = 2s$ where $p, q, r, s \ge 0$. Substituting into the equation gives:

$$
2(p + q + r + s) = 14 \implies p + q + r + s = 7
$$

With $n = 7$ and $r = 4$ variables:

$$
\text{Number of solutions} = {}^{7+4-1}C_{4-1} = {}^{10}C_{3} = \frac{10 \times 9 \times 8}{6} = 120
$$

</details>

