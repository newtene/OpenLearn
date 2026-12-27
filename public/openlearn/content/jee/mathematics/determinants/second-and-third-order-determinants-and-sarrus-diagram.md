# Introduction, Second and Third Order Determinants, and Sarrus Diagram

## Introduction

Have you ever wondered how mathematicians check whether two or three equations share a common solution without actually solving for every variable first? That exact question gave birth to **determinants**.

Think of a determinant as a single summary number distilled from a square grid of coefficients. When that summary number hits zero, it acts like an alarm bell: the equations are algebraically locked together (either overlapping completely or contradicting each other), rather than intersecting at a single unique point. In JEE Main and JEE Advanced, determinants appear everywhere from solving systems of linear equations and finding areas of triangles to testing collinearity of points and evaluating matrix invertibility.

Before diving in, you only need two prerequisites:
- Solving basic linear equations in one and two variables.
- Comfort with signed arithmetic and expanding algebraic brackets cleanly.

---

## Second-Order Determinants

![Diagram of a 2x2 determinant showing the main diagonal and off-diagonal products](assets/determinant-2x2.webp)
*Figure: Visualizing the second-order determinant formula using the main diagonal minus the off-diagonal.*

### Intuition and Derivation

Suppose we have two linear equations in a single variable $x$:

$$
a_1 x + b_1 = 0
$$

$$
a_2 x + b_2 = 0
$$

When are both equations satisfied by the **same** value of $x$? Assuming $a_1 \neq 0$ and $a_2 \neq 0$, solving each equation for $x$ gives:

$$
x = -\frac{b_1}{a_1} \quad \text{and} \quad x = -\frac{b_2}{a_2}
$$

Equating these two expressions for $x$:

$$
-\frac{b_1}{a_1} = -\frac{b_2}{a_2}
$$

Cross-multiplying yields:

$$
a_1 b_2 = a_2 b_1 \implies a_1 b_2 - a_2 b_1 = 0
$$

The expression $a_1 b_2 - a_2 b_1$ is called a **determinant of the second order**. It consists of $2$ rows and $2$ columns, and is denoted by vertical bars:

$$
D = \begin{vmatrix} a_1 & b_1 \\ a_2 & b_2 \end{vmatrix} = a_1 b_2 - a_2 b_1
$$

Notice the visual pattern: multiply the **main diagonal** (top-left to bottom-right, $a_1 b_2$) and subtract the **off-diagonal** (bottom-left to top-right, $a_2 b_1$).

### Example 1: Finding a Parameter Using a Second-Order Determinant

**Question:** Find the value of $x$ for which the second-order determinants $\begin{vmatrix} 3 & x \\ 3 & 3 \end{vmatrix}$ and $\begin{vmatrix} x & 3 \\ 2 & 3 \end{vmatrix}$ are equal.

**Idea / Strategy:** Apply the $2 \times 2$ determinant formula $a_1 b_2 - a_2 b_1$ to both sides to convert the determinant equation into a simple linear equation in $x$.

**Step-by-step solution:**

1. Evaluate the left-hand side determinant:

$$
\begin{vmatrix} 3 & x \\ 3 & 3 \end{vmatrix} = (3)(3) - (3)(x) = 9 - 3x
$$

2. Evaluate the right-hand side determinant:

$$
\begin{vmatrix} x & 3 \\ 2 & 3 \end{vmatrix} = (x)(3) - (2)(3) = 3x - 6
$$

3. Equate the two expressions and solve for $x$:

$$
9 - 3x = 3x - 6
$$

$$
9 + 6 = 3x + 3x
$$

$$
15 = 6x \implies x = \frac{15}{6} = \frac{5}{2}
$$

**Answer:** $x = \frac{5}{2}$.

---

## Third-Order Determinants and the Expansion Formula

### Intuition and Derivation

Now move up one dimension. Consider a system of three linear equations in two variables $x$ and $y$:

$$
a_1 x + b_1 y + c_1 = 0
$$

$$
a_2 x + b_2 y + c_2 = 0
$$

$$
a_3 x + b_3 y + c_3 = 0
$$

For all three lines to be satisfied by the same pair $(x, y)$, we can eliminate $x$ and $y$ using the second and third equations (assuming $a_2 b_3 - a_3 b_2 \neq 0$):

1. Multiply the second equation by $b_3$ and the third equation by $b_2$, then subtract to eliminate $y$:

$$
(a_2 b_3 - a_3 b_2) x + (b_3 c_2 - b_2 c_3) = 0 \implies x = \frac{b_2 c_3 - b_3 c_2}{a_2 b_3 - a_3 b_2}
$$

2. Multiply the second equation by $a_3$ and the third equation by $a_2$, then subtract to eliminate $x$:

$$
(a_3 b_2 - a_2 b_3) y + (a_3 c_2 - a_2 c_3) = 0 \implies y = \frac{c_2 a_3 - c_3 a_2}{a_2 b_3 - a_3 b_2}
$$

3. Substitute $x$ and $y$ into the first equation $a_1 x + b_1 y + c_1 = 0$:

$$
a_1 \left(\frac{b_2 c_3 - b_3 c_2}{a_2 b_3 - a_3 b_2}\right) + b_1 \left(\frac{c_2 a_3 - c_3 a_2}{a_2 b_3 - a_3 b_2}\right) + c_1 = 0
$$

4. Multiply through by $(a_2 b_3 - a_3 b_2)$:

$$
a_1(b_2 c_3 - b_3 c_2) + b_1(c_2 a_3 - c_3 a_2) + c_1(a_2 b_3 - a_3 b_2) = 0
$$

Rewriting $c_2 a_3 - c_3 a_2 = -(a_2 c_3 - a_3 c_2)$, the left-hand side becomes:

$$
a_1(b_2 c_3 - b_3 c_2) - b_1(a_2 c_3 - a_3 c_2) + c_1(a_2 b_3 - a_3 b_2) = 0
$$

This expression is called a **determinant of the third order**. It has $3$ rows and $3$ columns, and its **expansion formula** along the first row is:

$$
D = \begin{vmatrix} a_1 & b_1 & c_1 \\ a_2 & b_2 & c_2 \\ a_3 & b_3 & c_3 \end{vmatrix} = a_1 \begin{vmatrix} b_2 & c_2 \\ b_3 & c_3 \end{vmatrix} - b_1 \begin{vmatrix} a_2 & c_2 \\ a_3 & c_3 \end{vmatrix} + c_1 \begin{vmatrix} a_2 & b_2 \\ a_3 & b_3 \end{vmatrix}
$$

$$
D = a_1(b_2 c_3 - b_3 c_2) - b_1(a_2 c_3 - a_3 c_2) + c_1(a_2 b_3 - a_3 b_2)
$$

Notice the alternating signs $+, -, +$ attached to the elements $a_1, b_1, c_1$ of the first row. Each element is multiplied by the $2 \times 2$ determinant formed after deleting its own row and column.

### Example 2: Evaluating a Third-Order Determinant by Direct Expansion

**Question:** Evaluate the determinant

$$
D = \begin{vmatrix} 1 & 2 & 3 \\ -4 & 3 & 6 \\ 2 & -7 & 9 \end{vmatrix}
$$

using direct expansion along the first row.

**Idea / Strategy:** Expand along Row 1 with alternating signs ($+1$, $-2$, $+3$) and carefully track double negatives inside each $2 \times 2$ sub-determinant.

**Step-by-step solution:**

1. Write the expansion along the first row:

$$
D = 1 \begin{vmatrix} 3 & 6 \\ -7 & 9 \end{vmatrix} - 2 \begin{vmatrix} -4 & 6 \\ 2 & 9 \end{vmatrix} + 3 \begin{vmatrix} -4 & 3 \\ 2 & -7 \end{vmatrix}
$$

2. Compute each $2 \times 2$ determinant:
   - First term: $(3)(9) - (-7)(6) = 27 - (-42) = 27 + 42 = 69$
   - Second term: $(-4)(9) - (2)(6) = -36 - 12 = -48$
   - Third term: $(-4)(-7) - (2)(3) = 28 - 6 = 22$

3. Substitute back and simplify:

$$
D = 1(69) - 2(-48) + 3(22)
$$

$$
D = 69 + 96 + 66 = 231
$$

**Answer:** $231$.

### Example 3: Solving a Determinant Equation in $x$

**Question:** Solve the equation

$$
\begin{vmatrix} x+3 & 1 & -2 \\ 3 & -2 & 1 \\ -x & -3 & 3 \end{vmatrix} = 0
$$

for $x$.

**Idea / Strategy:** Expand the $3 \times 3$ determinant directly along the first row, being extra careful with the negative sign on $-2$ and $-x$, then simplify the resulting expression in $x$.

**Step-by-step solution:**

1. Expand along Row 1 with signs $+, -, +$:

$$
(x+3)\big[(-2)(3) - (-3)(1)\big] - 1\big[(3)(3) - (-x)(1)\big] + (-2)\big[(3)(-3) - (-x)(-2)\big] = 0
$$

2. Simplify inside each bracket:

$$
(x+3)(-6 + 3) - (9 + x) - 2(-9 - 2x) = 0
$$

$$
-3(x+3) - 9 - x + 18 + 4x = 0
$$

3. Distribute and combine like terms:

$$
-3x - 9 - 9 - x + 18 + 4x = 0
$$

$$
(-3x - x + 4x) + (-9 - 9 + 18) = 0
$$

$$
0 = 0
$$

4. Check the result: The equation simplifies to the identity $0 = 0$, which holds for every real number $x$ with no domain restrictions.

**Answer:** $x \in \mathbb{R}$.

---

## Sarrus Diagram for Third-Order Determinants

![Sarrus diagram for a 3x3 determinant with the first two columns repeated on the right and diagonal arrows](assets/sarrus-rule.webp)
*Figure: Sarrus diagram showing the three positive downward diagonals and three negative upward diagonals.*

### Intuition, Formula, and Product-of-Terms Invariance

Expanding into three $2 \times 2$ determinants works every time, but there is a fast visual shortcut specifically for $3 \times 3$ determinants called the **Sarrus diagram** (or Sarrus rule).

To set up the Sarrus diagram for $D = \begin{vmatrix} a_1 & b_1 & c_1 \\ a_2 & b_2 & c_2 \\ a_3 & b_3 & c_3 \end{vmatrix}$:

1. Rewrite the **first two columns** immediately to the right of the third column, creating a $3 \times 5$ grid:

$$
\begin{array}{ccccc} a_1 & b_1 & c_1 & a_1 & b_1 \\ a_2 & b_2 & c_2 & a_2 & b_2 \\ a_3 & b_3 & c_3 & a_3 & b_3 \end{array}
$$

2. Multiply along the **three downward diagonals** (top-left to bottom-right) and take them as **positive** ($+\text{ve}$):
   - $a_1 b_2 c_3$
   - $b_1 c_2 a_3$ (or $a_3 b_1 c_2$)
   - $c_1 a_2 b_3$ (or $a_2 b_3 c_1$)

3. Multiply along the **three upward diagonals** (bottom-left to top-right) and take them as **negative** ($-\text{ve}$):
   - $a_3 b_2 c_1$
   - $b_3 c_2 a_1$ (or $a_1 b_3 c_2$)
   - $c_3 a_2 b_1$ (or $a_2 b_1 c_3$)

4. Subtract the negative group from the positive group:

$$
D = (a_1 b_2 c_3 + a_2 b_3 c_1 + a_3 b_1 c_2) - (a_3 b_2 c_1 + a_2 b_1 c_3 + a_1 b_3 c_2)
$$

This matches the direct expansion formula term-for-term!

**Product-of-terms invariance:** Notice an important structural check in the Sarrus formula. If you multiply the three terms inside the first bracket together, you get:

$$
(a_1 b_2 c_3)(a_2 b_3 c_1)(a_3 b_1 c_2) = a_1 a_2 a_3 b_1 b_2 b_3 c_1 c_2 c_3
$$

If you multiply the three terms inside the second bracket together, you get:

$$
(a_3 b_2 c_1)(a_2 b_1 c_3)(a_1 b_3 c_2) = a_1 a_2 a_3 b_1 b_2 b_3 c_1 c_2 c_3
$$

Both brackets contain the **exact same product of all nine entries**. Every row index ($1, 2, 3$) and every column letter ($a, b, c$) appears once per product-of-three, and all nine elements appear once across each bracket.

### Example 4: Evaluating a Determinant Using the Sarrus Diagram

**Question:** Re-evaluate the determinant

$$
D = \begin{vmatrix} 1 & 2 & 3 \\ -4 & 3 & 6 \\ 2 & -7 & 9 \end{vmatrix}
$$

using the Sarrus diagram and verify that it matches the direct expansion result.

**Idea / Strategy:** Append Columns 1 and 2 to the right, compute the three downward ($+\text{ve}$) diagonal products, compute the three upward ($-\text{ve}$) diagonal products, and subtract.

**Step-by-step solution:**

1. Write the $3 \times 5$ Sarrus array by repeating the first two columns:

$$
\begin{array}{ccccc} 1 & 2 & 3 & 1 & 2 \\ -4 & 3 & 6 & -4 & 3 \\ 2 & -7 & 9 & 2 & -7 \end{array}
$$

2. Compute the three **positive** (downward) diagonal products:
   - First diagonal: $(1)(3)(9) = 27$
   - Second diagonal: $(2)(6)(2) = 24$
   - Third diagonal: $(3)(-4)(-7) = 84$

$$
\text{Positive sum} = 27 + 24 + 84 = 135
$$

3. Compute the three **negative** (upward) diagonal products:
   - First diagonal: $(2)(3)(3) = 18$
   - Second diagonal: $(-7)(6)(1) = -42$
   - Third diagonal: $(9)(-4)(2) = -72$

$$
\text{Negative sum} = 18 - 42 - 72 = -96
$$

4. Subtract the negative sum from the positive sum:

$$
D = 135 - (-96) = 135 + 96 = 231
$$

This matches our direct expansion answer of $231$.

**Answer:** $231$.

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Second-order determinant | $\begin{vmatrix} a_1 & b_1 \\ a_2 & b_2 \end{vmatrix} = a_1 b_2 - a_2 b_1$ | $2$ rows, $2$ columns; $= 0$ when $a_1 x + b_1 = 0$ and $a_2 x + b_2 = 0$ share a solution |
| Third-order expansion (Row 1) | $D = a_1(b_2 c_3 - b_3 c_2) - b_1(a_2 c_3 - a_3 c_2) + c_1(a_2 b_3 - a_3 b_2)$ | $3$ rows, $3$ columns; alternating signs $+, -, +$ |
| Sarrus diagram | $D = (a_1 b_2 c_3 + a_2 b_3 c_1 + a_3 b_1 c_2) - (a_3 b_2 c_1 + a_2 b_1 c_3 + a_1 b_3 c_2)$ | Valid **only** for order $3$ ($3 \times 3$) determinants |
| Product-of-terms invariance | Product of terms in $(+\text{ve})$ bracket $=$ Product in $(-\text{ve})$ bracket $= a_1 a_2 a_3 b_1 b_2 b_3 c_1 c_2 c_3$ | Useful sanity check for Sarrus terms |

---

## Common Mistakes and JEE Traps

1. **Forgetting the minus sign on the middle term in Row 1 expansion**
   - **Wrong:** $D = a_1(b_2 c_3 - b_3 c_2) + b_1(a_2 c_3 - a_3 c_2) + c_1(a_2 b_3 - a_3 b_2)$
   - **Right:** $D = a_1(b_2 c_3 - b_3 c_2) - b_1(a_2 c_3 - a_3 c_2) + c_1(a_2 b_3 - a_3 b_2)$

2. **Reversing the subtraction order in Sarrus' rule**
   - **Wrong:** Computing $(\text{upward diagonals}) - (\text{downward diagonals})$, which flips the sign of $D$.
   - **Right:** Always take $(\text{downward diagonals}) - (\text{upward diagonals})$.

3. **Trying to apply the Sarrus diagram to $2 \times 2$ or $4 \times 4$ determinants**
   - **Wrong:** Extending Sarrus' diagonal trick to a $4 \times 4$ determinant (it misses terms and gives the wrong value).
   - **Right:** Use the Sarrus diagram **exclusively** for $3 \times 3$ determinants.

4. **Dropping double negatives in $2 \times 2$ sub-determinants**
   - **Wrong:** Evaluating $\begin{vmatrix} 3 & 6 \\ -7 & 9 \end{vmatrix}$ as $27 - 42 = -15$.
   - **Right:** $(3)(9) - (-7)(6) = 27 - (-42) = 27 + 42 = 69$.

---

## Quick Check (Try It Yourself)

### Question 1
Evaluate $\begin{vmatrix} 2 & -3 \\ 4 & 5 \end{vmatrix}$.

<details>
<summary>Show Answer & Explanation</summary>

Using the second-order determinant formula $a_1 b_2 - a_2 b_1$:

$$
\begin{vmatrix} 2 & -3 \\ 4 & 5 \end{vmatrix} = (2)(5) - (4)(-3) = 10 - (-12) = 22
$$

</details>

### Question 2
Using the Sarrus diagram, evaluate $\begin{vmatrix} 1 & 0 & 2 \\ 3 & 1 & -1 \\ 0 & 4 & 5 \end{vmatrix}$.

<details>
<summary>Show Answer & Explanation</summary>

Repeat the first two columns on the right:

$$
\begin{array}{ccccc} 1 & 0 & 2 & 1 & 0 \\ 3 & 1 & -1 & 3 & 1 \\ 0 & 4 & 5 & 0 & 4 \end{array}
$$

- Positive (downward) diagonals: $(1)(1)(5) + (0)(-1)(0) + (2)(3)(4) = 5 + 0 + 24 = 29$
- Negative (upward) diagonals: $(0)(1)(2) + (4)(-1)(1) + (5)(3)(0) = 0 - 4 + 0 = -4$

$$
D = 29 - (-4) = 33
$$

</details>

### Question 3
Find the value of $k$ if the equations $2x + 3 = 0$ and $kx - 6 = 0$ are satisfied by the same value of $x$.

<details>
<summary>Show Answer & Explanation</summary>

For $a_1 x + b_1 = 0$ and $a_2 x + b_2 = 0$ to have a common solution, the second-order determinant must be zero:

$$
\begin{vmatrix} 2 & 3 \\ k & -6 \end{vmatrix} = 0
$$

$$
(2)(-6) - (k)(3) = 0 \implies -12 - 3k = 0 \implies k = -4
$$

</details>

