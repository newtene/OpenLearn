# Sequences, Series, and Arithmetic Progression

## Introduction

Patterns of numbers appear everywhere in JEE Mathematics from counting arrangements and summing algebraic expressions to modeling discrete steps in physics and probability. When numbers are arranged in a definite order following a rule, they form a **sequence**; when we add those numbers together, we get a **series**.

Think of a staircase where each step rises by the exact same height. If you know the height of the first step and the constant rise between consecutive steps, you can immediately find the height of the $50\text{th}$ step without climbing all $49$ steps before it and you can even find the total vertical climb across any number of steps. That constant-step staircase is the core idea behind an **Arithmetic Progression (A.P.)**.

**Prerequisites:** Basic linear equations in one and two variables, algebraic manipulation, and familiarity with factorial notation ($n!$).

---

## Sequences and Series

### What Is a Sequence?

A **sequence** is a succession of terms $a_1, a_2, a_3, a_4, \dots$ formed according to some definite rule or law. Each number in the list is called a **term**, and its subscript tells you its position in the order ($a_1$ is the first term, $a_2$ is the second term, and so on).

![Plot of an arithmetic sequence showing points increasing by a constant step with term index](assets/arithmetic-sequence.webp)
*Figure: An arithmetic sequence plotted against its term index, illustrating a constant difference between consecutive terms.*

Sequences are classified into two types based on how many terms they contain:

| Type of Sequence | Definition | Key Characteristic |
| :--- | :--- | :--- |
| **Finite sequence** | A sequence with a finite (limited) number of terms | Has a definite last term |
| **Infinite sequence** | A sequence with an unlimited number of terms | Has no last term |

### What Is a Series?

A **series** is the indicated sum of the terms of a sequence. For a finite sequence $a_1, a_2, a_3, \dots, a_n$, the corresponding series is written using sigma ($\sum$) notation as:

$$
a_1 + a_2 + a_3 + \dots + a_n = \sum_{k=1}^{n} a_k
$$

Because this sum has a finite or limited number of terms, it is called a **finite series**.

### Example 1: Classifying Sequences and Identifying Their Rules

Classify each of the following sequences as **finite** or **infinite**, and identify the rule generating its terms:
1. $1, 4, 9, 16, 25$
2. $-1, 1, -1, 1, \dots$
3. $\frac{x}{1!}, \frac{x^2}{2!}, \frac{x^3}{3!}, \frac{x^4}{4!}, \dots$

**Idea / Strategy:** Check whether the sequence terminates at a last term or continues indefinitely (indicated by $\dots$), and compare each term $a_k$ with its position index $k$.

**Solution:**
1. **$1, 4, 9, 16, 25$:**
   - There are exactly $5$ terms, ending at $25$. Therefore, this is a **finite sequence**.
   - Observing the positions: $a_1 = 1^2 = 1$, $a_2 = 2^2 = 4$, $a_3 = 3^2 = 9$, $a_4 = 4^2 = 16$, $a_5 = 5^2 = 25$.
   - The rule is $a_k = k^2$ for $k = 1, 2, 3, 4, 5$.

2. **$-1, 1, -1, 1, \dots$:**
   - The ellipsis ($\dots$) shows there is no last term, so the number of terms is unlimited. Therefore, this is an **infinite sequence**.
   - The sign alternates starting with $-1$: $a_1 = (-1)^1 = -1$, $a_2 = (-1)^2 = 1$, $a_3 = (-1)^3 = -1$, $a_4 = (-1)^4 = 1$.
   - The rule is $a_k = (-1)^k$ for $k = 1, 2, 3, \dots$

3. **$\frac{x}{1!}, \frac{x^2}{2!}, \frac{x^3}{3!}, \frac{x^4}{4!}, \dots$:**
   - There is no last term, so this is an **infinite sequence**.
   - In the $k\text{th}$ term, the power of $x$ is $k$ and the denominator is $k!$.
   - The rule is $a_k = \frac{x^k}{k!}$ for $k = 1, 2, 3, \dots$

---

### Example 2: Writing a Finite Series in Sigma Notation

Write the series corresponding to the finite sequence $1, 4, 9, 16, 25$ in both expanded form and sigma notation, and compute its value.

**Idea / Strategy:** Replace the commas of the finite sequence with $+$ signs to form the indicated sum, then express the $k\text{th}$ term inside $\sum_{k=1}^{n} a_k$.

**Solution:**
- **Expanded form:** $1 + 4 + 9 + 16 + 25$.
- Since the $k\text{th}$ term is $a_k = k^2$ and there are $n = 5$ terms, the **sigma notation** is:

$$
\sum_{k=1}^{5} k^2
$$

- Computing the sum directly:

$$
1 + 4 + 9 + 16 + 25 = 55
$$

---

## Arithmetic Progression (A.P.)

### Definition, General Form, and $n\text{th}$ Term

An **Arithmetic Progression (A.P.)** is a sequence whose consecutive terms differ by a fixed number. This fixed number is called the **common difference** and is denoted by $d$.

If $a$ is the first term and $d$ is the common difference, then the **general form** of an A.P. is:

$$
a, \; a + d, \; a + 2d, \; \dots, \; a + (n - 1)d, \; \dots
$$

**Derivation of the $n\text{th}$ term ($T_n$):**
Look at how many times $d$ is added to the first term $a$ to reach each position:
- $1\text{st}$ term: $T_1 = a = a + (1 - 1)d$
- $2\text{nd}$ term: $T_2 = a + d = a + (2 - 1)d$
- $3\text{rd}$ term: $T_3 = a + 2d = a + (3 - 1)d$

Continuing this pattern, to reach the $n\text{th}$ term we take $(n - 1)$ steps of size $d$ from $a$:

$$
T_n = a + (n - 1)d
$$

where the common difference satisfies $d = t_n - t_{n-1}$ for every $n \ge 2$. (Note that $d$ can be positive, negative, or zero.)

### Example 3: Finding a Term Using the Common Difference Condition

If $(x + 1)$, $3x$, and $(4x + 2)$ are the first three terms of an A.P., then its $5\text{th}$ term is:
(A) $14$ $\quad$ (B) $19$ $\quad$ (C) $24$ $\quad$ (D) $28$

**Idea / Strategy:** In an A.P., the difference between any two consecutive terms is constant: $t_2 - t_1 = t_3 - t_2$. Equate these two differences to solve for $x$, then find $a$, $d$, and $T_5$.

**Solution:**
Since $(x + 1)$, $3x$, and $(4x + 2)$ are in A.P., the common difference between consecutive terms must be equal:

$$
3x - (x + 1) = (4x + 2) - 3x
$$

Simplify both sides:

$$
2x - 1 = x + 2
$$

Subtract $x$ from both sides and add $1$ to both sides:

$$
x = 3
$$

Now substitute $x = 3$ back into the first three terms:
- First term: $a = x + 1 = 3 + 1 = 4$
- Second term: $T_2 = 3x = 3(3) = 9$
- Third term: $T_3 = 4x + 2 = 4(3) + 2 = 14$

Check the common difference: $d = 9 - 4 = 5$ (and $14 - 9 = 5$, which matches).

Now compute the $5\text{th}$ term using $T_n = a + (n - 1)d$:

$$
T_5 = 4 + (5 - 1)(5) = 4 + 4(5) = 24
$$

Hence, the correct option is **(C)**.

---

### Sum of the First $n$ Terms of an A.P.

To add the first $n$ terms of an A.P. quickly without adding them one by one, we pair terms from opposite ends. Let $S_n$ be the sum of the first $n$ terms, and let $l = T_n = a + (n - 1)d$ denote the $n\text{th}$ (last) term.

![Visual proof of the arithmetic progression sum formula using a rotated copy of stacked blocks](assets/arithmetic-progression-sum.webp)
*Figure: Visual proof of the sum of an arithmetic progression by pairing the sequence with a rotated copy of itself.*

**Step-by-step derivation:**
Write $S_n$ in forward order and in reverse order:

$$
S_n = a + (a + d) + (a + 2d) + \dots + (l - d) + l
$$

$$
S_n = l + (l - d) + (l - 2d) + \dots + (a + d) + a
$$

Add the two equations term by term. Every vertical pair has the same sum $a + l$:

$$
2S_n = \underbrace{(a + l) + (a + l) + \dots + (a + l)}_{n \text{ times}} = n(a + l)
$$

Dividing both sides by $2$ gives the first form of the sum formula:

$$
S_n = \frac{n}{2}[a + l]
$$

Substituting $l = a + (n - 1)d$ into this expression gives the second form:

$$
S_n = \frac{n}{2}[a + a + (n - 1)d] = \frac{n}{2}[2a + (n - 1)d]
$$

### Example 4: Finding the Number of Terms from First and Last Four Terms

The sum of the first four terms of an A.P. is $56$ and the sum of its last four terms is $112$. If its first term is $11$, find the number of terms in the A.P.

**Idea / Strategy:** Write the first four terms explicitly in terms of $a$ and $d$ to find $d$. Then write the last four terms of an $n$-term A.P. in terms of $a$, $d$, and $n$ to solve for $n$ (checking that $n \ge 4$).

**Solution:**
Let $d$ be the common difference and $n$ be the total number of terms in the A.P. (with $n \ge 4$ so that the first four and last four terms are well-defined).

The sum of the first four terms is $56$:

$$
a + (a + d) + (a + 2d) + (a + 3d) = 56
$$

$$
4a + 6d = 56
$$

Substitute the given value $a = 11$:

$$
4(11) + 6d = 56 \implies 44 + 6d = 56 \implies 6d = 12 \implies d = 2
$$

Next, the last four terms of the $n$-term A.P. are $T_n, T_{n-1}, T_{n-2}, T_{n-3}$. Their sum is $112$:

$$
[a + (n - 1)d] + [a + (n - 2)d] + [a + (n - 3)d] + [a + (n - 4)d] = 112
$$

Combine the $a$ terms and the $d$ terms:

$$
4a + (4n - 10)d = 112
$$

Substitute $a = 11$ and $d = 2$:

$$
44 + (4n - 10)(2) = 112
$$

Subtract $44$ from both sides:

$$
2(4n - 10) = 68
$$

Divide by $2$:

$$
4n - 10 = 34 \implies 4n = 44 \implies n = 11
$$

Since $n = 11 \ge 4$ is a positive integer, the number of terms in the A.P. is **$11$**.

---

### Example 5: Ratio of Specific Terms from the Ratio of Sums of Two A.P.s

The sums of the first $n$ terms of two A.P.s are in the ratio $\frac{7n + 1}{4n + 27}$. Find the ratio of their $11\text{th}$ terms.

**Idea / Strategy:** Write the ratio $\frac{S_n}{S'_n}$ using the sum formula, cancel $\frac{n}{2}$, and divide numerator and denominator by $2$ so the expression matches $\frac{a_1 + \left(\frac{n-1}{2}\right)d_1}{a_2 + \left(\frac{n-1}{2}\right)d_2}$. Then choose $n$ so that $\frac{n-1}{2} = 10$, which turns the ratio into $\frac{T_{11}}{T'_{11}}$.

**Solution:**
Let $a_1, a_2$ be the first terms and $d_1, d_2$ be the common differences of the two A.P.s, respectively. The ratio of the sums of their first $n$ terms is:

$$
\frac{\frac{n}{2}[2a_1 + (n - 1)d_1]}{\frac{n}{2}[2a_2 + (n - 1)d_2]} = \frac{7n + 1}{4n + 27}
$$

For $n \ge 1$, cancel $\frac{n}{2}$ from the numerator and denominator, and divide both the numerator and denominator on the left-hand side by $2$:

$$
\frac{a_1 + \left(\frac{n - 1}{2}\right)d_1}{a_2 + \left(\frac{n - 1}{2}\right)d_2} = \frac{7n + 1}{4n + 27}
$$

We want the ratio of their $11\text{th}$ terms, which is $\frac{a_1 + 10d_1}{a_2 + 10d_2}$. Set the coefficient of $d_1$ and $d_2$ equal to $10$:

$$
\frac{n - 1}{2} = 10 \implies n - 1 = 20 \implies n = 21
$$

Substitute $n = 21$ into the right-hand side:

$$
\text{Ratio of } 11\text{th terms} = \frac{7(21) + 1}{4(21) + 27} = \frac{147 + 1}{84 + 27} = \frac{148}{111}
$$

Divide numerator and denominator by $37$:

$$
\frac{148}{111} = \frac{4}{3}
$$

Thus, the ratio of their $11\text{th}$ terms is **$\frac{4}{3}$**.

---

### Key Algebraic Characterizations of an A.P.

Three important notes connect the formulas for $T_n$ and $S_n$ directly to the common difference $d$:

1. **Linear $n\text{th}$ term ($T_n = An + B$):**
   If the $n\text{th}$ term of a sequence is a linear expression in $n$, say $T_n = An + B$, then the sequence is an A.P. whose common difference is $A$ (the coefficient of $n$).
   - **Proof:** For any $n \ge 2$,
     

$$
d = T_n - T_{n-1} = (An + B) - [A(n - 1) + B] = An + B - An + A - B = A
$$

2. **Quadratic sum of $n$ terms ($S_n = An^2 + Bn$):**
   If the sum of the first $n$ terms of a sequence is of the form $S_n = An^2 + Bn$ (a quadratic expression in $n$ with no constant term), then the sequence is an A.P. whose common difference is $2A$ (twice the coefficient of $n^2$).
   - **Proof:** Since $T_n = S_n - S_{n-1}$ for $n \ge 2$:
     

$$
T_n = (An^2 + Bn) - [A(n - 1)^2 + B(n - 1)]
$$

     

$$
T_n = An^2 + Bn - [A(n^2 - 2n + 1) + Bn - B] = 2An + (B - A)
$$

     This is a linear expression in $n$ with coefficient of $n$ equal to $2A$. (Checking $n = 1$: $T_1 = 2A(1) + B - A = A + B = S_1$.) Hence, the common difference is $2A$.

3. **Recovering $T_n$ from $S_n$ ($T_n = S_n - S_{n-1}$):**
   For any sequence (not just an A.P.), the sum of the first $n$ terms minus the sum of the first $(n - 1)$ terms leaves only the $n\text{th}$ term:
   

$$
T_n = S_n - S_{n-1} \quad (n \ge 2)
$$

   with $T_1 = S_1$.

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Finite series | $a_1 + a_2 + \dots + a_n = \sum_{k=1}^{n} a_k$ | Finite sequence of $n$ terms |
| General form of an A.P. | $a, \; a + d, \; a + 2d, \; \dots, \; a + (n - 1)d$ | First term $a$, common difference $d$ |
| $n\text{th}$ term of an A.P. | $T_n = a + (n - 1)d$ | $d = t_n - t_{n-1}$, $n \ge 1$ |
| Sum of first $n$ terms (using last term) | $S_n = \frac{n}{2}[a + l]$ | $l = T_n$ is the $n\text{th}$ term |
| Sum of first $n$ terms (using $a, d$) | $S_n = \frac{n}{2}[2a + (n - 1)d]$ | Valid for any $d \in \mathbb{R}$ |
| Linear $n\text{th}$ term | $T_n = An + B \implies d = A$ | Coefficient of $n$ is $d$ |
| Quadratic sum | $S_n = An^2 + Bn \implies d = 2A$ | Twice the coefficient of $n^2$ is $d$ |
| Term from partial sums | $T_n = S_n - S_{n-1}$ | $n \ge 2$, with $T_1 = S_1$ |

---

## Common Mistakes and JEE Traps

| Trap | Wrong Approach | Right Approach |
| :--- | :--- | :--- |
| **Confusing $d$ in $S_n = An^2 + Bn$** | Assuming $d = A$ (the coefficient of $n^2$). | In $S_n = An^2 + Bn$, the common difference is **$2A$** (twice the coefficient of $n^2$). |
| **Using $n = 11$ instead of $\frac{n-1}{2} = 10$ in sum ratios** | Substituting $n = 11$ directly into $\frac{S_n}{S'_n}$ to get the ratio of $11\text{th}$ terms. | Set $\frac{n - 1}{2} = 10$, which gives **$n = 21$**, and substitute $n = 21$ into the sum ratio. |
| **Applying $T_n = S_n - S_{n-1}$ blindly at $n = 1$** | Writing $T_1 = S_1 - S_0$ without checking. | Always compute **$T_1 = S_1$** directly; $T_n = S_n - S_{n-1}$ applies for $n \ge 2$. |

---

## Quick Check (Try It Yourself)

1. If the $n\text{th}$ term of an A.P. is $T_n = 5n - 3$, find its first term and common difference.

<details>
<summary>Show Answer & Explanation</summary>

Since $T_n = 5n - 3$ is of the linear form $An + B$, the common difference is the coefficient of $n$:

$$d = 5$$

The first term is found by setting $n = 1$:

$$T_1 = 5(1) - 3 = 2$$

</details>

2. If the sum of the first $n$ terms of an A.P. is $S_n = 3n^2 + 2n$, find its common difference $d$ and its $n\text{th}$ term $T_n$.

<details>
<summary>Show Answer & Explanation</summary>

Because $S_n = 3n^2 + 2n$ is of the form $An^2 + Bn$ with $A = 3$, the common difference is:

$$d = 2A = 2(3) = 6$$

For $n \ge 2$, use $T_n = S_n - S_{n-1}$:

$$S_{n-1} = 3(n - 1)^2 + 2(n - 1) = 3(n^2 - 2n + 1) + 2n - 2 = 3n^2 - 4n + 1$$

$$T_n = (3n^2 + 2n) - (3n^2 - 4n + 1) = 6n - 1$$

Check at $n = 1$: $T_1 = 6(1) - 1 = 5$, and $S_1 = 3(1)^2 + 2(1) = 5$. So $T_n = 6n - 1$ for all $n \ge 1$.

</details>

3. An A.P. has $8$ terms with first term $7$ and last term $49$. Find the sum of all $8$ terms.

<details>
<summary>Show Answer & Explanation</summary>

Use $S_n = \frac{n}{2}[a + l]$ with $n = 8$, $a = 7$, and $l = 49$:

$$S_8 = \frac{8}{2}(7 + 49) = 4 \times 56 = 224$$

</details>

