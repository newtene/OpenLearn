# Properties of Determinants and Row-Column Operations

## Introduction

Expanding a $3 \times 3$ determinant directly by cofactors or the Sarrus diagram works well for small numbers, but in JEE problems, determinants often contain large integers, algebraic expressions, or parameters like $k$ and $n$. Expanding them blindly leads to messy algebra and calculation errors.

![Parallelogram formed by two vectors from the origin whose area equals the absolute value of their determinant](assets/determinant-area-parallelogram.webp)
*Figure: Geometric interpretation of a 2x2 determinant as the signed area of a parallelogram; shearing operations leave this area unchanged.*

**Properties of determinants** and **row-column operations** let you simplify a determinant before expanding often turning a complicated expression into one with a row of zeros, two identical rows, or small numbers that factor out cleanly.

Geometrically, a $2 \times 2$ determinant represents the **signed area** of the parallelogram formed by two vectors (and a $3 \times 3$ determinant represents the signed volume of a parallelepiped). Shearing a parallelogram sliding one side parallel to the other changes its shape but **not** its area. That is the geometric reason why adding a multiple of one row or column to another leaves the determinant completely unchanged.

**Prerequisites:** Before starting this lesson, make sure you are comfortable with:
- Evaluating $2 \times 2$ and $3 \times 3$ determinants by cofactor expansion.
- Basic sigma ($\sum$) summation formulas for $\sum r$ and $\sum r^3$.

---

## Properties of Determinants (Part 1)

Let $D$ be a $3 \times 3$ determinant:

$$
D = \begin{vmatrix} a_1 & b_1 & c_1 \\ a_2 & b_2 & c_2 \\ a_3 & b_3 & c_3 \end{vmatrix}
$$

### Property 1: Transpose Invariance (Interchanging All Rows and Columns)

**Statement:** The value of a determinant remains unaltered if its rows and columns are interchanged.

$$
D = \begin{vmatrix} a_1 & b_1 & c_1 \\ a_2 & b_2 & c_2 \\ a_3 & b_3 & c_3 \end{vmatrix} = \begin{vmatrix} a_1 & a_2 & a_3 \\ b_1 & b_2 & b_3 \\ c_1 & c_2 & c_3 \end{vmatrix}
$$

**Proof:** Expanding $D$ along the first row gives:

$$
D = a_1(b_2c_3 - b_3c_2) - b_1(a_2c_3 - a_3c_2) + c_1(a_2b_3 - a_3b_2)
$$

Now expand the transposed determinant $D^T$ along its first column:

$$
D^T = a_1(b_2c_3 - c_2b_3) - b_1(a_2c_3 - c_2a_3) + c_1(a_2b_3 - b_2a_3)
$$

Every term matches identically, so $D^T = D$. Because of this symmetry, any property that holds for **rows** automatically holds for **columns** as well.

### Property 2: Interchanging Two Rows or Two Columns

**Statement:** If any two rows (or any two columns) of a determinant are interchanged, the value of the determinant changes in **sign only**.

$$
\text{If } D = \begin{vmatrix} a_1 & b_1 & c_1 \\ a_2 & b_2 & c_2 \\ a_3 & b_3 & c_3 \end{vmatrix} \text{ and } D_1 = \begin{vmatrix} a_2 & b_2 & c_2 \\ a_1 & b_1 & c_1 \\ a_3 & b_3 & c_3 \end{vmatrix}, \text{ then } D_1 = -D.
$$

**Proof:** Expanding $D_1$ along its second row ($a_1, b_1, c_1$), notice the cofactor signs $(-1)^{2+j}$ are the negatives of $(-1)^{1+j}$ from row 1 of $D$:

$$
D_1 = -a_1(b_2c_3 - b_3c_2) + b_1(a_2c_3 - a_3c_2) - c_1(a_2b_3 - a_3b_2) = -D
$$

In general, $m$ pairwise row or column swaps multiply the determinant by $(-1)^m$.

### Property 3: All-Zero Row or Column

**Statement:** If all the elements of any row (or column) are zero, then the value of the determinant is zero.

**Proof:** Expanding the determinant along the row (or column) of zeros gives a sum of products where every term is multiplied by $0$, so $D = 0$.

### Property 4: Scaling a Row or Column

**Statement:** If all the elements of any one row (or column) are multiplied by the same constant $K$, then the determinant is multiplied by $K$.

$$
\text{If } D = \begin{vmatrix} a_1 & b_1 & c_1 \\ a_2 & b_2 & c_2 \\ a_3 & b_3 & c_3 \end{vmatrix} \text{ and } D_1 = \begin{vmatrix} Ka_1 & Kb_1 & Kc_1 \\ a_2 & b_2 & c_2 \\ a_3 & b_3 & c_3 \end{vmatrix}, \text{ then } D_1 = KD.
$$

**Proof:** Expanding $D_1$ along the first row gives:

$$
D_1 = Ka_1A_1 + Kb_1B_1 + Kc_1C_1 = K(a_1A_1 + b_1B_1 + c_1C_1) = KD
$$

where $A_1, B_1, C_1$ are the cofactors of $a_1, b_1, c_1$. Conversely, you can **factor out** any common factor $K$ from a single row or column.

### Property 5: Identical or Proportional Rows or Columns

**Statement:** If all the elements of a row (or column) are identical or proportional to the elements of any other row (or column), then the determinant vanishes ($D = 0$).

$$
\begin{vmatrix} a_1 & b_1 & c_1 \\ a_1 & b_1 & c_1 \\ a_3 & b_3 & c_3 \end{vmatrix} = 0 \quad \text{and} \quad \begin{vmatrix} a_1 & b_1 & c_1 \\ ka_1 & kb_1 & kc_1 \\ a_3 & b_3 & c_3 \end{vmatrix} = 0
$$

**Proof:** Suppose two rows of $D$ are identical. Interchanging those two identical rows produces the exact same determinant $D$, yet by Property 2 it must equal $-D$. Thus $D = -D \implies 2D = 0 \implies D = 0$. If one row is $k$ times another, factor out $k$ using Property 4 to obtain two identical rows, giving $k \cdot 0 = 0$.

---

### Example 1: Proving Equality Using Transpose and Row/Column Interchanges

Prove that:

$$
\begin{vmatrix} a & b & c \\ x & y & z \\ p & q & r \end{vmatrix} = \begin{vmatrix} y & b & q \\ x & a & p \\ z & c & r \end{vmatrix}
$$

**Idea / Strategy:** Notice that $(a, b, c)$ is the first row on the LHS, whereas $(b, a, c)$ appears in the second column on the RHS. Taking the transpose first aligns the letters into columns, and two swaps will match the exact positions without changing the sign.

**Solution:**

Let $D$ denote the left-hand side:

$$
D = \begin{vmatrix} a & b & c \\ x & y & z \\ p & q & r \end{vmatrix}
$$

Step 1: Interchange all rows and columns (transpose, Property 1), which leaves $D$ unchanged:

$$
D = \begin{vmatrix} a & x & p \\ b & y & q \\ c & z & r \end{vmatrix}
$$

Step 2: Interchange the first and second columns ($C_1 \leftrightarrow C_2$), which multiplies $D$ by $-1$ (Property 2):

$$
D = -\begin{vmatrix} x & a & p \\ y & b & q \\ z & c & r \end{vmatrix}
$$

Step 3: Interchange the first and second rows ($R_1 \leftrightarrow R_2$), which multiplies by another $-1$:

$$
D = -(-1)\begin{vmatrix} y & b & q \\ x & a & p \\ z & c & r \end{vmatrix} = \begin{vmatrix} y & b & q \\ x & a & p \\ z & c & r \end{vmatrix}
$$

Hence proved.

---

### Example 2: Factoring Common Terms to Spot Identical Rows

Find the value of the determinant:

$$
D = \begin{vmatrix} a^2 & ab & ac \\ ab & b^2 & bc \\ ac & bc & c^2 \end{vmatrix}
$$

**Idea / Strategy:** Every entry in row 1 has a factor of $a$, row 2 has $b$, and row 3 has $c$. Factoring them out using Property 4 reveals whether rows or columns become identical.

**Solution:**

**Edge-case check:** If any of $a, b,$ or $c$ equals $0$, then the corresponding row (and column) consists entirely of zeros, so $D = 0$ immediately by Property 3.

Now assume $a, b, c \neq 0$. Factor $a$ from $R_1$, $b$ from $R_2$, and $c$ from $R_3$ (Property 4):

$$
D = abc \begin{vmatrix} a & b & c \\ a & b & c \\ a & b & c \end{vmatrix}
$$

Since all three rows are identical (any two rows being identical is sufficient), the determinant is $0$ by Property 5:

$$
D = abc(0) = 0
$$

---

## Splitting Determinants and Summation

### Property 6: Splitting a Determinant Along a Row or Column

**Statement:** If each element of any row (or column) is expressed as a sum of two (or more) terms, then the determinant can be expressed as the sum of two (or more) determinants:

$$
\begin{vmatrix} a_1 + x & b_1 + y & c_1 + z \\ a_2 & b_2 & c_2 \\ a_3 & b_3 & c_3 \end{vmatrix} = \begin{vmatrix} a_1 & b_1 & c_1 \\ a_2 & b_2 & c_2 \\ a_3 & b_3 & c_3 \end{vmatrix} + \begin{vmatrix} x & y & z \\ a_2 & b_2 & c_2 \\ a_3 & b_3 & c_3 \end{vmatrix}
$$

**Proof:** Expanding the left-hand side along the first row gives:

$$
(a_1 + x)A_1 + (b_1 + y)B_1 + (c_1 + z)C_1 = (a_1A_1 + b_1B_1 + c_1C_1) + (xA_1 + yB_1 + zC_1)
$$

which is the sum of the two determinants on the right.

**Summation Rule:** If $D_r$ is a determinant where only **one** row (or column) depends on the index $r$, and the other two rows (or columns) consist of constants independent of $r$:

$$
D_r = \begin{vmatrix} f(r) & g(r) & h(r) \\ a & b & c \\ a_1 & b_1 & c_1 \end{vmatrix}
$$

then by repeatedly applying Property 6:

$$
\sum_{r=1}^{n} D_r = \begin{vmatrix} \sum_{r=1}^{n} f(r) & \sum_{r=1}^{n} g(r) & \sum_{r=1}^{n} h(r) \\ a & b & c \\ a_1 & b_1 & c_1 \end{vmatrix}
$$

---

### Example 3: Evaluating a Summation of Determinants

If

$$
D_r = \begin{vmatrix} r & r^3 & 2 \\ n & n^3 & 2n \\ \frac{n(n+1)}{2} & \left(\frac{n(n+1)}{2}\right)^2 & 2(n+1) \end{vmatrix}
$$

find the value of $\sum_{r=0}^{n} D_r$.

**Idea / Strategy:** Only the first row of $D_r$ depends on $r$; rows 2 and 3 depend only on $n$ (which is constant with respect to $r$). Move the summation $\sum_{r=0}^{n}$ inside Row 1 and evaluate each sum carefully paying close attention to the lower limit $r = 0$.

**Solution:**

Applying the summation rule to Row 1:

$$
\sum_{r=0}^{n} D_r = \begin{vmatrix} \sum_{r=0}^{n} r & \sum_{r=0}^{n} r^3 & \sum_{r=0}^{n} 2 \\ n & n^3 & 2n \\ \frac{n(n+1)}{2} & \left(\frac{n(n+1)}{2}\right)^2 & 2(n+1) \end{vmatrix}
$$

Now evaluate each entry in Row 1:

1. $\sum_{r=0}^{n} r = 0 + 1 + 2 + \dots + n = \frac{n(n+1)}{2}$
2. $\sum_{r=0}^{n} r^3 = 0^3 + 1^3 + 2^3 + \dots + n^3 = \left(\frac{n(n+1)}{2}\right)^2$
3. $\sum_{r=0}^{n} 2 = \underbrace{2 + 2 + \dots + 2}_{(n+1) \text{ terms}} = 2(n+1)$

Substituting these into the determinant gives:

$$
\sum_{r=0}^{n} D_r = \begin{vmatrix} \frac{n(n+1)}{2} & \left(\frac{n(n+1)}{2}\right)^2 & 2(n+1) \\ n & n^3 & 2n \\ \frac{n(n+1)}{2} & \left(\frac{n(n+1)}{2}\right)^2 & 2(n+1) \end{vmatrix}
$$

Since Row 1 and Row 3 are identical, by Property 5:

$$
\sum_{r=0}^{n} D_r = 0
$$

---

## Properties of Determinants (Part 2): Row and Column Operations

### Property 7: Elementary Row and Column Operations

**Statement:** The value of a determinant remains unaltered under a column operation of the form:

$$
C_i \to C_i + \alpha C_j + \beta C_k \quad (j, k \neq i)
$$

or a row operation of the form:

$$
R_i \to R_i + \alpha R_j + \beta R_k \quad (j, k \neq i)
$$

In words, adding scalar multiples of other rows (or columns) to a given row (or column) does not change the determinant's value.

**Proof:** Apply $R_1 \to R_1 + \alpha R_2 + \beta R_3$ to $D$:

$$
D' = \begin{vmatrix} a_1 + \alpha a_2 + \beta a_3 & b_1 + \alpha b_2 + \beta b_3 & c_1 + \alpha c_2 + \beta c_3 \\ a_2 & b_2 & c_2 \\ a_3 & b_3 & c_3 \end{vmatrix}
$$

By Property 6 (splitting along Row 1):

$$
D' = \begin{vmatrix} a_1 & b_1 & c_1 \\ a_2 & b_2 & c_2 \\ a_3 & b_3 & c_3 \end{vmatrix} + \begin{vmatrix} \alpha a_2 & \alpha b_2 & \alpha c_2 \\ a_2 & b_2 & c_2 \\ a_3 & b_3 & c_3 \end{vmatrix} + \begin{vmatrix} \beta a_3 & \beta b_3 & \beta c_3 \\ a_2 & b_2 & c_2 \\ a_3 & b_3 & c_3 \end{vmatrix}
$$

In the second determinant, Row 1 is $\alpha$ times Row 2, so it equals $0$ by Property 5. In the third determinant, Row 1 is $\beta$ times Row 3, so it also equals $0$. Therefore, $D' = D$.

**Two Critical Rules to Remember:**
1. If you scale the target row itself using $R_i \to xR_i + yR_j + zR_k$ ($j, k \neq i$) the determinant is multiplied by $x$ (so you must divide by $x$ outside to keep the value equal).
2. When applying multiple operations simultaneously in one step, **at least one row (or column) must remain unchanged** so that you do not accidentally lose information or create a circular dependency.

---

### Example 4: Solving a Determinant Equation via Column and Row Differences

If

$$
\begin{vmatrix} 3^2+k & 4^2 & 3^2+3+k \\ 4^2+k & 5^2 & 4^2+4+k \\ 5^2+k & 6^2 & 5^2+5+k \end{vmatrix} = 0
$$

then find the value of $k$.

**Idea / Strategy:** Notice that $C_3$ is almost identical to $C_1$: each entry in $C_3$ is the corresponding entry in $C_1$ plus $3, 4,$ and $5$. Applying $C_3 \to C_3 - C_1$ eliminates $k$ from $C_3$ and leaves small integers. Then taking row differences $R_3 \to R_3 - R_2$ and $R_2 \to R_2 - R_1$ creates two $1$s in $C_3$ and eliminates $k$ from rows 2 and 3.

**Solution:**

Step 1: Apply $C_3 \to C_3 - C_1$:

$$
D = \begin{vmatrix} 3^2+k & 4^2 & 3 \\ 4^2+k & 5^2 & 4 \\ 5^2+k & 6^2 & 5 \end{vmatrix} = \begin{vmatrix} 9+k & 16 & 3 \\ 16+k & 25 & 4 \\ 25+k & 36 & 5 \end{vmatrix} = 0
$$

Step 2: Apply $R_3 \to R_3 - R_2$ and $R_2 \to R_2 - R_1$ (keeping $R_1$ unchanged):

$$
\begin{vmatrix} 9+k & 16 & 3 \\ 7 & 9 & 1 \\ 9 & 11 & 1 \end{vmatrix} = 0
$$

Step 3: Expand along $C_3$:

$$
3(7 \cdot 11 - 9 \cdot 9) - 1\bigl(11(9+k) - 9 \cdot 16\bigr) + 1\bigl(9(9+k) - 7 \cdot 16\bigr) = 0
$$

$$
3(77 - 81) - (99 + 11k - 144) + (81 + 9k - 112) = 0
$$

$$
-12 - (11k - 45) + (9k - 31) = 0
$$

$$
-12 - 11k + 45 + 9k - 31 = 0
$$

$$
-2k + 2 = 0 \implies k - 1 = 0 \implies k = 1
$$

---

### Example 5: Simplifying Large Numerical Determinants

Prove that:

$$
\begin{vmatrix} 23 & 66 & 11 \\ 36 & 55 & 26 \\ 63 & 143 & 37 \end{vmatrix} = 0
$$

**Idea / Strategy:** Direct expansion with two- and three-digit numbers is error-prone. Notice every entry in Column 2 ($66, 55, 143$) is a multiple of $11$. Factor out $11$ first, then look for a linear combination relating $C_1$, $C_2$, and $C_3$.

**Solution:**

Step 1: Factor $11$ out of Column 2 (Property 4):

$$
D = 11 \begin{vmatrix} 23 & 6 & 11 \\ 36 & 5 & 26 \\ 63 & 13 & 37 \end{vmatrix}
$$

Step 2: Compare $C_1$ with $2C_2 + C_3$:
- Row 1: $2(6) + 11 = 12 + 11 = 23$
- Row 2: $2(5) + 26 = 10 + 26 = 36$
- Row 3: $2(13) + 37 = 26 + 37 = 63$

Apply $C_1 \to C_1 - (2C_2 + C_3)$ (Property 7):

$$
D = 11 \begin{vmatrix} 0 & 6 & 11 \\ 0 & 5 & 26 \\ 0 & 13 & 37 \end{vmatrix}
$$

Since all elements of Column 1 are zero, $D = 11(0) = 0$ by Property 3. Hence proved.

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Transpose invariance | $\det(A^T) = \det(A)$ | Any square matrix $A$ |
| Row / column swap | $D_1 = -D$ | Swapping any two rows or two columns |
| Zero row / column | $D = 0$ | All elements of one row or column are $0$ |
| Row / column scaling | $D_1 = KD$ | Multiplying one row or column by $K$ |
| Identical / proportional lines | $D = 0$ | $R_i = k R_j$ or $C_i = k C_j$ ($i \neq j$) |
| Splitting a determinant | $\det(R_1 + R_1', R_2, R_3) = \det(R_1, R_2, R_3) + \det(R_1', R_2, R_3)$ | Applies to one row or column at a time |
| Elementary operation | $R_i \to R_i + \alpha R_j + \beta R_k$ leaves $D$ unchanged | $j, k \neq i$; at least one row/column stays unchanged |

---

## Common Mistakes and JEE Traps

1. **Factoring $K$ out of the entire determinant instead of one row:**
   - **Wrong:** $\begin{vmatrix} ka & kb \\ kc & kd \end{vmatrix} = k \begin{vmatrix} a & b \\ c & d \end{vmatrix}$
   - **Right:** Each row contributes a factor of $k$, so $\begin{vmatrix} ka & kb \\ kc & kd \end{vmatrix} = k^2 \begin{vmatrix} a & b \\ c & d \end{vmatrix}$ (and $k^n$ for an $n \times n$ determinant).

2. **Scaling the target row during a row operation:**
   - **Wrong:** Writing $R_1 \to 2R_1 - R_2$ and assuming the determinant value is unchanged.
   - **Right:** $R_1 \to xR_1 + yR_2$ multiplies the determinant by $x$, so you must multiply outside by $\frac{1}{x}$ to preserve equality.

3. **Changing all rows simultaneously without keeping one fixed:**
   - **Wrong:** Applying $R_1 \to R_1 - R_2$, $R_2 \to R_2 - R_3$, and $R_3 \to R_3 - R_1$ in the same step (the sum of the new rows is $0$, forcing the determinant to $0$!).
   - **Right:** Always keep at least one row (or column) completely unchanged in each step.

4. **Miscounting terms in $\sum_{r=0}^{n} c$:**
   - **Wrong:** Assuming $\sum_{r=0}^{n} 2 = 2n$.
   - **Right:** From $r = 0$ to $r = n$, there are $n + 1$ terms, so $\sum_{r=0}^{n} 2 = 2(n+1)$.

---

## Quick Check (Try It Yourself)

### Question 1
Evaluate $\begin{vmatrix} 101 & 102 & 103 \\ 104 & 105 & 106 \\ 107 & 108 & 109 \end{vmatrix}$ without expanding directly.

<details>
<summary>Show Answer & Explanation</summary>

Apply $R_2 \to R_2 - R_1$ and $R_3 \to R_3 - R_2$ (keeping $R_1$ unchanged):

$$
\begin{vmatrix} 101 & 102 & 103 \\ 3 & 3 & 3 \\ 3 & 3 & 3 \end{vmatrix} = 0
$$

Since $R_2$ and $R_3$ are identical, the value of the determinant is **$0$**.

</details>

### Question 2
If $D = \begin{vmatrix} a & b & c \\ p & q & r \\ x & y & z \end{vmatrix} = 5$, find the value of $\begin{vmatrix} 2x & 2y & 2z \\ a & b & c \\ p+3a & q+3b & r+3c \end{vmatrix}$.

<details>
<summary>Show Answer & Explanation</summary>

Step 1: Apply $R_3 \to R_3 - 3R_2$ (leaves the determinant unchanged):

$$
\begin{vmatrix} 2x & 2y & 2z \\ a & b & c \\ p & q & r \end{vmatrix}
$$

Step 2: Factor $2$ from $R_1$:

$$
2 \begin{vmatrix} x & y & z \\ a & b & c \\ p & q & r \end{vmatrix}
$$

Step 3: Perform two row swaps ($R_1 \leftrightarrow R_2$, then $R_2 \leftrightarrow R_3$) to restore the row order of $D$. Two swaps multiply by $(-1)^2 = +1$, so the value is $2D = 2(5) =$ **$10$**.

</details>

### Question 3
Evaluate $\Delta = \begin{vmatrix} x+2 & x+3 & x+5 \\ x+4 & x+6 & x+9 \\ x+8 & x+11 & x+15 \end{vmatrix}$.

<details>
<summary>Show Answer & Explanation</summary>

Step 1: Apply $R_2 \to R_2 - R_1$ and $R_3 \to R_3 - R_2$:

$$
\Delta = \begin{vmatrix} x+2 & x+3 & x+5 \\ 2 & 3 & 4 \\ 4 & 5 & 6 \end{vmatrix}
$$

Step 2: Apply $R_1 \to R_1 - R_2$ and $R_3 \to R_3 - R_2$:

$$
\Delta = \begin{vmatrix} x & x & x+1 \\ 2 & 3 & 4 \\ 2 & 2 & 2 \end{vmatrix} = 2 \begin{vmatrix} x & x & x+1 \\ 2 & 3 & 4 \\ 1 & 1 & 1 \end{vmatrix}
$$

Step 3: Apply $C_2 \to C_2 - C_1$ and $C_3 \to C_3 - C_2$:

$$
\Delta = 2 \begin{vmatrix} x & 0 & 1 \\ 2 & 1 & 1 \\ 1 & 0 & 0 \end{vmatrix}
$$

Expanding along $R_3$ gives $2 \cdot 1(0 - 1) =$ **$-2$**.

</details>

