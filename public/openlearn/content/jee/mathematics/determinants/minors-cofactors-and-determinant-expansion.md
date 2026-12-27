# Minors, Cofactors, and Row or Column Expansion

## Introduction

A $2 \times 2$ determinant is quick to compute in one cross-multiplication, but a $3 \times 3$ determinant has nine entries arranged in three rows and three columns. How do we break a $3 \times 3$ determinant down into smaller $2 \times 2$ pieces so we can evaluate it reliably, solve determinant equations, and spot algebraic shortcuts?

The answer lies in **minors** and **cofactors**. Think of a minor as the smaller determinant left behind when you cross out one row and one column, and a cofactor as that minor equipped with a checkerboard sign ($+$ or $-$). Once you know how to compute cofactors, you gain the freedom to expand a determinant along **any** row or column especially one packed with zeros and you unlock a powerful zero-sum identity that simplifies advanced JEE determinant problems.

**Prerequisites:**
- Evaluation of a $2 \times 2$ determinant: $\begin{vmatrix} a_1 & b_1 \\ a_2 & b_2 \end{vmatrix} = a_1 b_2 - a_2 b_1$.
- Familiarity with row ($R_1, R_2, R_3$) and column ($C_1, C_2, C_3$) indexing of a $3 \times 3$ determinant.

---

## Minors and Cofactors of an Element

### Definition of a Minor ($M_{ij}$)

The **minor** of a given element $a_{ij}$ (lying in the $i$-th row and $j$-th column) of a determinant is the determinant obtained by **deleting the $i$-th row and the $j$-th column** in which that element stands.

Consider the general third-order determinant:

$$
D = \begin{vmatrix} a_1 & b_1 & c_1 \\ a_2 & b_2 & c_2 \\ a_3 & b_3 & c_3 \end{vmatrix}
$$

- Deleting Row 1 and Column 1 gives the minor of $a_1$:

$$
M_{11} = \begin{vmatrix} b_2 & c_2 \\ b_3 & c_3 \end{vmatrix} = b_2 c_3 - b_3 c_2
$$

- Deleting Row 2 and Column 2 gives the minor of $b_2$:

$$
M_{22} = \begin{vmatrix} a_1 & c_1 \\ a_3 & c_3 \end{vmatrix} = a_1 c_3 - a_3 c_1
$$

Because a $3 \times 3$ determinant has $3 \times 3 = 9$ elements, it has **9 minors** in total one for each position $(i, j)$ with $i, j \in \{1, 2, 3\}$.

### Cofactor Formula ($C_{ij}$)

The **cofactor** $C_{ij}$ of the element in the $i$-th row and $j$-th column is its minor $M_{ij}$ multiplied by a position-dependent sign:

$$
C_{ij} = (-1)^{i+j} M_{ij}
$$

In plain English:
- If $i + j$ is **even**, $(-1)^{i+j} = +1$, so $C_{ij} = M_{ij}$ (keep the sign of the minor).
- If $i + j$ is **odd**, $(-1)^{i+j} = -1$, so $C_{ij} = -M_{ij}$ (flip the sign of the minor).

This creates an alternating **checkerboard sign pattern** for a $3 \times 3$ determinant:

| Row \ Column | Column 1 ($j=1$) | Column 2 ($j=2$) | Column 3 ($j=3$) |
| :--- | :---: | :---: | :---: |
| **Row 1 ($i=1$)** | $+$ ($1+1=2$, even) | $-$ ($1+2=3$, odd) | $+$ ($1+3=4$, even) |
| **Row 2 ($i=2$)** | $-$ ($2+1=3$, odd) | $+$ ($2+2=4$, even) | $-$ ($2+3=5$, odd) |
| **Row 3 ($i=3$)** | $+$ ($3+1=4$, even) | $-$ ($3+2=5$, odd) | $+$ ($3+3=6$, even) |

### Example 1: Finding Minors and Cofactors of Selected Elements (Easy)

Find the minors and cofactors of the elements $-3$, $5$, $-1$, and $7$ in the determinant

$$
D = \begin{vmatrix} 2 & -3 & 1 \\ 4 & 0 & 5 \\ -1 & 6 & 7 \end{vmatrix}
$$

**Idea / Strategy:** Identify the exact row and column $(i, j)$ of each target element, delete that row and column to compute the $2 \times 2$ minor $M_{ij}$, and then apply $C_{ij} = (-1)^{i+j} M_{ij}$.

1. **For the element $-3$** (Row 1, Column 2, so $i = 1, j = 2$):
   Delete Row 1 and Column 2:

   

$$
M_{12} = \begin{vmatrix} 4 & 5 \\ -1 & 7 \end{vmatrix} = (4)(7) - (-1)(5) = 28 + 5 = 33
$$

   Since $i + j = 1 + 2 = 3$ (odd):

   

$$
C_{12} = (-1)^{1+2} M_{12} = -33
$$

2. **For the element $5$** (Row 2, Column 3, so $i = 2, j = 3$):
   Delete Row 2 and Column 3:

   

$$
M_{23} = \begin{vmatrix} 2 & -3 \\ -1 & 6 \end{vmatrix} = (2)(6) - (-1)(-3) = 12 - 3 = 9
$$

   Since $i + j = 2 + 3 = 5$ (odd):

   

$$
C_{23} = (-1)^{2+3} M_{23} = -9
$$

3. **For the element $-1$** (Row 3, Column 1, so $i = 3, j = 1$):
   Delete Row 3 and Column 1:

   

$$
M_{31} = \begin{vmatrix} -3 & 1 \\ 0 & 5 \end{vmatrix} = (-3)(5) - (0)(1) = -15 - 0 = -15
$$

   Since $i + j = 3 + 1 = 4$ (even):

   

$$
C_{31} = (-1)^{3+1} M_{31} = -15
$$

4. **For the element $7$** (Row 3, Column 3, so $i = 3, j = 3$):
   Delete Row 3 and Column 3:

   

$$
M_{33} = \begin{vmatrix} 2 & -3 \\ 4 & 0 \end{vmatrix} = (2)(0) - (4)(-3) = 0 + 12 = 12
$$

   Since $i + j = 3 + 3 = 6$ (even):

   

$$
C_{33} = (-1)^{3+3} M_{33} = 12
$$

### Example 2: Solving for an Unknown Using Equal Cofactors (Medium)

If in the determinant

$$
D = \begin{vmatrix} x & 3 & 3 \\ 3 & 3 & x \\ 2 & 3 & 3 \end{vmatrix}
$$

we are given $C_{11} = C_{22}$, where $C_{ij}$ is the cofactor of element $a_{ij}$, find the value of $x$.

**Idea / Strategy:** Write out $C_{11}$ and $C_{22}$ explicitly as signed $2 \times 2$ determinants, equate them, and solve the resulting linear equation in $x$.

1. **Compute $C_{11}$** (delete Row 1 and Column 1):

   

$$
C_{11} = (-1)^{1+1} \begin{vmatrix} 3 & x \\ 3 & 3 \end{vmatrix} = (+1)\bigl((3)(3) - (3)(x)\bigr) = 9 - 3x
$$

2. **Compute $C_{22}$** (delete Row 2 and Column 2):

   

$$
C_{22} = (-1)^{2+2} \begin{vmatrix} x & 3 \\ 2 & 3 \end{vmatrix} = (+1)\bigl((x)(3) - (2)(3)\bigr) = 3x - 6
$$

3. **Equate $C_{11} = C_{22}$ and solve for $x$:**

   

$$
9 - 3x = 3x - 6
$$

   

$$
-6x = -15 \implies x = \frac{15}{6} = \frac{5}{2}
$$

---

## Expansion of a $3 \times 3$ Determinant Along Any Row or Column

![Recursive cofactor (Laplace) expansion diagram for a 3 by 3 determinant](assets/laplace-expansion-3x3.webp)
*Figure: Recursive breakdown of a 3x3 determinant into first-row elements multiplied by 2x2 submatrix determinants (cofactor expansion).*

### The Six Equivalent Expansion Forms

Let

$$
D = \begin{vmatrix} a_1 & b_1 & c_1 \\ a_2 & b_2 & c_2 \\ a_3 & b_3 & c_3 \end{vmatrix}
$$

and let $A_i, B_i, C_i$ ($i = 1, 2, 3$) denote the cofactors of $a_i, b_i, c_i$ respectively.

**Theorem:** The sum of the products of the elements of **any** row (or column) with their corresponding cofactors is always equal to the value of the determinant $D$.

**Derivation from the First-Row Definition:**
By definition, the value of $D$ is:

$$
D = a_1 \begin{vmatrix} b_2 & c_2 \\ b_3 & c_3 \end{vmatrix} - b_1 \begin{vmatrix} a_2 & c_2 \\ a_3 & c_3 \end{vmatrix} + c_1 \begin{vmatrix} a_2 & b_2 \\ a_3 & b_3 \end{vmatrix}
$$

Notice that:
- $A_1 = (-1)^{1+1} \begin{vmatrix} b_2 & c_2 \\ b_3 & c_3 \end{vmatrix} = +\begin{vmatrix} b_2 & c_2 \\ b_3 & c_3 \end{vmatrix}$
- $B_1 = (-1)^{1+2} \begin{vmatrix} a_2 & c_2 \\ a_3 & c_3 \end{vmatrix} = -\begin{vmatrix} a_2 & c_2 \\ a_3 & c_3 \end{vmatrix}$
- $C_1 = (-1)^{1+3} \begin{vmatrix} a_2 & b_2 \\ a_3 & b_3 \end{vmatrix} = +\begin{vmatrix} a_2 & b_2 \\ a_3 & b_3 \end{vmatrix}$

Substituting these into $D$ gives $D = a_1 A_1 + b_1 B_1 + c_1 C_1$. Expanding the products gives $a_1(b_2 c_3 - b_3 c_2) - b_1(a_2 c_3 - a_3 c_2) + c_1(a_2 b_3 - a_3 b_2)$. Regrouping the exact same six terms by $a_1, a_2, a_3$ (or by any other row or column) yields all **six equivalent forms**:

| Expansion Type | Line Chosen | Formula for $D$ |
| :--- | :--- | :--- |
| **Row 1 ($R_1$)** | $a_1, b_1, c_1$ | $D = a_1 A_1 + b_1 B_1 + c_1 C_1$ |
| **Row 2 ($R_2$)** | $a_2, b_2, c_2$ | $D = a_2 A_2 + b_2 B_2 + c_2 C_2$ |
| **Row 3 ($R_3$)** | $a_3, b_3, c_3$ | $D = a_3 A_3 + b_3 B_3 + c_3 C_3$ |
| **Column 1 ($C_1$)** | $a_1, a_2, a_3$ | $D = a_1 A_1 + a_2 A_2 + a_3 A_3$ |
| **Column 2 ($C_2$)** | $b_1, b_2, b_3$ | $D = b_1 B_1 + b_2 B_2 + b_3 B_3$ |
| **Column 3 ($C_3$)** | $c_1, c_2, c_3$ | $D = c_1 C_1 + c_2 C_2 + c_3 C_3$ |

### Example 3: Evaluating a Numerical Determinant by Row Expansion (Easy)

Find the value of

$$
D = \begin{vmatrix} 1 & 2 & 3 \\ -4 & 3 & 6 \\ 2 & -7 & 9 \end{vmatrix}
$$

**Idea / Strategy:** Expand along Row 1 using $D = a_1 A_1 + b_1 B_1 + c_1 C_1$, keeping careful track of the minus sign on $b_1$.

$$
D = 1 \begin{vmatrix} 3 & 6 \\ -7 & 9 \end{vmatrix} - 2 \begin{vmatrix} -4 & 6 \\ 2 & 9 \end{vmatrix} + 3 \begin{vmatrix} -4 & 3 \\ 2 & -7 \end{vmatrix}
$$

Compute each $2 \times 2$ minor step by step:

$$
D = 1\bigl(3(9) - (-7)(6)\bigr) - 2\bigl((-4)(9) - 2(6)\bigr) + 3\bigl((-4)(-7) - 2(3)\bigr)
$$

$$
D = 1(27 + 42) - 2(-36 - 12) + 3(28 - 6)
$$

$$
D = 69 - 2(-48) + 3(22) = 69 + 96 + 66 = 231
$$

### Example 4: Solving a Determinant Equation by Expansion (Medium)

If

$$
\begin{vmatrix} x+3 & 1 & -2 \\ 3 & -2 & 1 \\ -x & -3 & 3 \end{vmatrix} = 0
$$

find all possible real values of $x$.

**Idea / Strategy:** Expand along Row 1, simplify the resulting polynomial in $x$, and check whether it gives a specific root or an identity.

$$
(x+3)\begin{vmatrix} -2 & 1 \\ -3 & 3 \end{vmatrix} - 1\begin{vmatrix} 3 & 1 \\ -x & 3 \end{vmatrix} + (-2)\begin{vmatrix} 3 & -2 \\ -x & -3 \end{vmatrix} = 0
$$

Evaluate each $2 \times 2$ minor carefully:

$$
(x+3)\bigl(-6 - (-3)\bigr) - 1\bigl(9 - (-x)\bigr) - 2\bigl(-9 - 2x\bigr) = 0
$$

$$
(x+3)(-3) - (9 + x) - 2(-9 - 2x) = 0
$$

$$
-3x - 9 - 9 - x + 18 + 4x = 0
$$

$$
(-3x - x + 4x) + (-9 - 9 + 18) = 0 \implies 0 = 0
$$

Since the equation reduces to the identity $0 = 0$ regardless of $x$, every real number satisfies it:

$$
x \in \mathbb{R}
$$

### Example 5: Choosing a Zero-Rich Row for Fast Expansion (JEE Level)

Evaluate

$$
f(\theta) = \begin{vmatrix} 1 & 0 & -\sin\theta \\ 0 & 1 & \cos\theta \\ \sin\theta & -\cos\theta & 0 \end{vmatrix}
$$

and find $f\!\left(\frac{\pi}{3}\right)$.

**Idea / Strategy:** All six expansion forms give the same answer, so pick a row or column with zeros here Row 1 ($R_1$) has a $0$ in the second position, which immediately eliminates the $B_1$ term.

Expanding along Row 1:

$$
f(\theta) = 1 \begin{vmatrix} 1 & \cos\theta \\ -\cos\theta & 0 \end{vmatrix} - 0 \begin{vmatrix} 0 & \cos\theta \\ \sin\theta & 0 \end{vmatrix} + (-\sin\theta) \begin{vmatrix} 0 & 1 \\ \sin\theta & -\cos\theta \end{vmatrix}
$$

$$
f(\theta) = 1\bigl(0 - (-\cos^2\theta)\bigr) - 0 - \sin\theta\bigl(0 - \sin\theta\bigr)
$$

$$
f(\theta) = \cos^2\theta + \sin^2\theta = 1
$$

Because $f(\theta) = 1$ identically for all $\theta \in \mathbb{R}$:

$$
f\!\left(\frac{\pi}{3}\right) = 1
$$

---

## Cross-Row and Cross-Column Cofactor Sum Property

### The Zero-Sum Property

What happens if you take the elements of **one** row (or column) and multiply them by the cofactors of a **different** row (or column)?

**Theorem:** The sum of the products of the elements of any row (or column) with the cofactors of **another** row (or column) is always equal to **zero**.

For example, in $D = \begin{vmatrix} a_1 & b_1 & c_1 \\ a_2 & b_2 & c_2 \\ a_3 & b_3 & c_3 \end{vmatrix}$:

$$
a_2 A_1 + b_2 B_1 + c_2 C_1 = 0
$$

$$
b_1 A_1 + b_2 A_2 + b_3 A_3 = 0
$$

and similarly for any other mismatched pair of rows or columns.

**Step-by-Step Proof:**
Consider the expression $a_2 A_1 + b_2 B_1 + c_2 C_1$.
1. Notice that the cofactors $A_1, B_1, C_1$ depend **only** on Rows 2 and 3 they do not depend on Row 1 at all.
2. Therefore, $a_2 A_1 + b_2 B_1 + c_2 C_1$ is the exact first-row expansion of the modified determinant obtained by replacing Row 1 with Row 2:

$$
a_2 A_1 + b_2 B_1 + c_2 C_1 = \begin{vmatrix} a_2 & b_2 & c_2 \\ a_2 & b_2 & c_2 \\ a_3 & b_3 & c_3 \end{vmatrix}
$$

3. This modified determinant has two identical rows ($R_1$ and $R_2$). Whenever two rows (or two columns) of a determinant are identical, its value is $0$.
4. Hence $a_2 A_1 + b_2 B_1 + c_2 C_1 = 0$. Replacing Column 1 with Column 2 in the exact same way proves $b_1 A_1 + b_2 A_2 + b_3 A_3 = 0$.

### Example 6: Verifying the Cross-Row Zero-Sum Property (Easy)

Using the determinant from Example 1,

$$
D = \begin{vmatrix} 2 & -3 & 1 \\ 4 & 0 & 5 \\ -1 & 6 & 7 \end{vmatrix}
$$

verify that $a_{21} C_{11} + a_{22} C_{12} + a_{23} C_{13} = 0$.

**Idea / Strategy:** Compute the three Row 1 cofactors $C_{11}, C_{12}, C_{13}$ and pair them with the Row 2 elements $a_{21}=4, a_{22}=0, a_{23}=5$.

1. Compute the Row 1 cofactors:
   - $C_{11} = (+1)\begin{vmatrix} 0 & 5 \\ 6 & 7 \end{vmatrix} = 0 - 30 = -30$
   - $C_{12} = (-1)\begin{vmatrix} 4 & 5 \\ -1 & 7 \end{vmatrix} = -(28 + 5) = -33$
   - $C_{13} = (+1)\begin{vmatrix} 4 & 0 \\ -1 & 6 \end{vmatrix} = 24 - 0 = 24$

2. Multiply Row 2 elements by Row 1 cofactors and add:

   

$$
a_{21} C_{11} + a_{22} C_{12} + a_{23} C_{13} = (4)(-30) + (0)(-33) + (5)(24) = -120 + 0 + 120 = 0
$$

### Example 7: Combining Same-Row and Cross-Row Cofactor Sums (JEE Level)

Let $D = \begin{vmatrix} 1 & 2 & 3 \\ -4 & 3 & 6 \\ 2 & -7 & 9 \end{vmatrix}$ and let $C_{ij}$ be the cofactor of element $a_{ij}$. Find the value of

$$
S = 2(a_{21} C_{21} + a_{22} C_{22} + a_{23} C_{23}) - 5(a_{11} C_{31} + a_{12} C_{32} + a_{13} C_{33})
$$

**Idea / Strategy:** Never compute all six cofactors individually! Recognize that the first bracket is the Row 2 expansion of $D$, while the second bracket pairs Row 1 elements with Row 3 cofactors.

1. By the row-expansion theorem, the first parenthetical sum equals $D$:

   

$$
a_{21} C_{21} + a_{22} C_{22} + a_{23} C_{23} = D
$$

   From Example 3, $D = 231$.

2. By the cross-row cofactor property, the second parenthetical sum (Row 1 elements with Row 3 cofactors) is identically zero:

   

$$
a_{11} C_{31} + a_{12} C_{32} + a_{13} C_{33} = 0
$$

3. Substitute both results into $S$:

   

$$
S = 2(231) - 5(0) = 462
$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| **Minor of $a_{ij}$** | $M_{ij} = \det(\text{submatrix without row } i, \text{ col } j)$ | $9$ minors in a $3 \times 3$ determinant |
| **Cofactor of $a_{ij}$** | $C_{ij} = (-1)^{i+j} M_{ij}$ | $i, j \in \{1, 2, 3\}$ |
| **Row $i$ Expansion** | $D = \sum_{j=1}^{3} a_{ij} C_{ij}$ | Any fixed row $i \in \{1, 2, 3\}$ |
| **Column $j$ Expansion** | $D = \sum_{i=1}^{3} a_{ij} C_{ij}$ | Any fixed column $j \in \{1, 2, 3\}$ |
| **Cross-Row Cofactor Sum** | $\sum_{k=1}^{3} a_{ik} C_{jk} = 0$ | $i \neq j$ (different rows) |
| **Cross-Column Cofactor Sum** | $\sum_{k=1}^{3} a_{ki} C_{kj} = 0$ | $i \neq j$ (different columns) |

---

## Common Mistakes and JEE Traps

1. **Forgetting the $(-1)^{i+j}$ sign in cofactors:**
   - **Wrong:** Saying $C_{12} = M_{12}$ or $C_{23} = M_{23}$.
   - **Right:** Check $i + j$. For $(1, 2)$, $(2, 1)$, $(2, 3)$, and $(3, 2)$, the sum $i + j$ is odd, so $C_{ij} = -M_{ij}$.
2. **Double-negating when expanding along Row 2 or Column 2:**
   - **Wrong:** Writing $D = a_2 A_2 - b_2 B_2 + c_2 C_2$ when $A_2, B_2, C_2$ are already **cofactors**.
   - **Right:** The alternating signs are already baked into the cofactors! So $D = a_2 A_2 + b_2 B_2 + c_2 C_2$ (all plus signs). You only use alternating $+, -, +$ (or $-, +, -$) when writing $D$ in terms of **minors**.
3. **Confusing same-row and cross-row cofactor sums:**
   - **Wrong:** Assuming $a_2 A_1 + b_2 B_1 + c_2 C_1 = D$.
   - **Right:** Matching indices ($a_1 A_1 + b_1 B_1 + c_1 C_1$) give $D$; mismatched row or column indices ($a_2 A_1 + b_2 B_1 + c_2 C_1$) always give $0$.

---

## Quick Check (Try It Yourself)

1. In $D = \begin{vmatrix} 1 & -2 & 4 \\ 3 & 0 & -1 \\ 5 & 2 & 6 \end{vmatrix}$, find the minor $M_{21}$ and the cofactor $C_{21}$ of the element $3$.

<details>
<summary>Show Answer & Explanation</summary>

Delete Row 2 and Column 1 to get the minor:

$$M_{21} = \begin{vmatrix} -2 & 4 \\ 2 & 6 \end{vmatrix} = (-2)(6) - (2)(4) = -12 - 8 = -20$$

Since $i + j = 2 + 1 = 3$ is odd, multiply by $(-1)^3 = -1$:

$$C_{21} = (-1)^{2+1}(-20) = 20$$

</details>

2. Evaluate $D = \begin{vmatrix} 2 & 0 & -1 \\ 5 & 3 & 0 \\ 1 & 0 & 4 \end{vmatrix}$ by choosing the fastest row or column to expand along.

<details>
<summary>Show Answer & Explanation</summary>

Column 2 ($C_2$) has two zeros, so expand along Column 2:

$$D = -0 \cdot M_{12} + 3 \begin{vmatrix} 2 & -1 \\ 1 & 4 \end{vmatrix} - 0 \cdot M_{32} = 3\bigl((2)(4) - (1)(-1)\bigr) = 3(8 + 1) = 27$$

</details>

3. Let $D = \begin{vmatrix} a_1 & b_1 & c_1 \\ a_2 & b_2 & c_2 \\ a_3 & b_3 & c_3 \end{vmatrix}$ have value $D = 12$, and let $A_i, B_i, C_i$ be the cofactors of $a_i, b_i, c_i$. Find the value of $(b_1 B_1 + b_2 B_2 + b_3 B_3) + (c_1 A_1 + c_2 A_2 + c_3 A_3)$.

<details>
<summary>Show Answer & Explanation</summary>

The first sum $b_1 B_1 + b_2 B_2 + b_3 B_3$ is the Column 2 expansion of $D$, which equals $12$. The second sum $c_1 A_1 + c_2 A_2 + c_3 A_3$ pairs Column 3 elements with Column 1 cofactors, so by the cross-column property it equals $0$. Thus the total is $12 + 0 = 12$.

</details>

