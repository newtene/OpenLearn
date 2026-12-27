# Transpose of a Matrix and Orthogonal Matrices

## Introduction

In linear algebra and JEE Mathematics, matrices are not static tables of numbers they represent linear transformations, systems of equations, and geometric operations like rotations and reflections. Often, we need to flip a matrix across its main diagonal to align dimensions for multiplication, test symmetry, or solve matrix equations. This operation is called taking the **transpose** of a matrix.

Think of the transpose like turning a spreadsheet on its side: every row becomes a column, and every column becomes a row. A special and deeply important class of square matrices arises when the transpose of a matrix acts as its exact inverse ($AA^T = I$). Such matrices are called **orthogonal matrices**, and they preserve lengths and angles in space.

**Prerequisites:** Before starting this lesson, you should be comfortable with:
- Matrix order ($m \times n$) and element notation $A = [a_{ij}]_{m \times n}$
- Matrix addition, scalar multiplication, and row-by-column matrix multiplication
- Determinants of $2 \times 2$ and $3 \times 3$ matrices

---

## Transpose of a Matrix

### Definition and Notation

**Intuition:** Given any matrix $A$ of order $m \times n$, its **transpose**, denoted by $A^T$ or $A'$, is obtained by interchanging its rows and columns. The first row of $A$ becomes the first column of $A^T$, the second row becomes the second column, and so on.

![Matrix transpose animation showing rows turning into columns](assets/matrix-transpose.gif)
*Figure: Animation showing the rows of a 3x2 matrix A becoming the columns of its transpose A^T.*

Formally, if $A = [a_{ij}]_{m \times n}$, then:

$$
A^T = A' = [a_{ji}]_{n \times m}, \quad \text{where } 1 \le i \le m \text{ and } 1 \le j \le n
$$

Notice two immediate consequences:
1. **Order swaps:** If $A$ has order $m \times n$, then $A^T$ has order $n \times m$.
2. **Element positions swap:** The $(i, j)^{\text{th}}$ element of $A^T$ is the $(j, i)^{\text{th}}$ element of $A$, i.e., $(A^T)_{ij} = a_{ji}$.

### Example 1: Finding the Transpose and Order of a Rectangular Matrix (Easy)

Let $A = \begin{bmatrix} 1 & 2 & 3 \\ 0 & -1 & 9 \end{bmatrix}$. Find $A^T$, its order, and verify the positions of $(A^T)_{31}$ and $(A^T)_{22}$.

**Idea / Strategy:** Identify the order $m \times n$ of $A$, then write each row of $A$ as a column of $A^T$.

**Step 1: Determine the order of $A$ and $A^T$.**
The matrix $A$ has $2$ rows and $3$ columns, so its order is $2 \times 3$. Therefore, $A^T$ will have order $3 \times 2$.

**Step 2: Convert rows of $A$ into columns of $A^T$.**
- Row 1 of $A$ is $\begin{bmatrix} 1 & 2 & 3 \end{bmatrix}$, which becomes Column 1 of $A^T$.
- Row 2 of $A$ is $\begin{bmatrix} 0 & -1 & 9 \end{bmatrix}$, which becomes Column 2 of $A^T$.

$$
A^T = \begin{bmatrix} 1 & 0 \\ 2 & -1 \\ 3 & 9 \end{bmatrix}
$$

**Step 3: Check specific entries.**
- $(A^T)_{31}$ is the element in Row 3, Column 1 of $A^T$, which is $3$. In $A$, $a_{13} = 3$. Thus $(A^T)_{31} = a_{13}$.
- $(A^T)_{22}$ is the element in Row 2, Column 2 of $A^T$, which is $-1$. In $A$, $a_{22} = -1$. Diagonal elements ($i = j$) stay in place.

---

## Properties of the Transpose

If $A^T$ and $B^T$ denote the transposes of $A$ and $B$ respectively, the following four fundamental properties hold:

| Property | Formula | Domain / Conformability Condition |
| :--- | :--- | :--- |
| Double Transpose | $(A^T)^T = A$ | Any matrix $A$ of order $m \times n$ |
| Scalar Multiple | $(kA)^T = kA^T$ | Any matrix $A$ and any scalar $k$ |
| Sum of Matrices | $(A + B)^T = A^T + B^T$ | $A$ and $B$ must have the same order |
| Reversal Law | $(AB)^T = B^T A^T$ | $A$ and $B$ conformable for $AB$ |

### Proofs of the Properties

**1. Double Transpose: $(A^T)^T = A$**
If $A = [a_{ij}]_{m \times n}$, then $A^T = [b_{ij}]_{n \times m}$ where $b_{ij} = a_{ji}$. Taking the transpose again gives $(A^T)^T = [c_{ij}]_{m \times n}$ where $c_{ij} = b_{ji} = a_{ij}$. Thus $(A^T)^T = A$.

**2. Scalar Multiple: $(kA)^T = kA^T$**
Multiplying $A$ by $k$ scales every entry to $k a_{ij}$. Transposing places $k a_{ji}$ in the $(i, j)$ position, which equals $k(A^T)_{ij}$. Thus $(kA)^T = kA^T$.

**3. Sum of Matrices: $(A + B)^T = A^T + B^T$**
Let $A = [a_{ij}]_{m \times n}$ and $B = [b_{ij}]_{m \times n}$. The $(i, j)$ entry of $(A + B)^T$ is the $(j, i)$ entry of $A + B$, which is $a_{ji} + b_{ji} = (A^T)_{ij} + (B^T)_{ij}$. Thus $(A + B)^T = A^T + B^T$.

**4. Reversal Law: $(AB)^T = B^T A^T$**
Let $A = [a_{ij}]_{m \times n}$ and $B = [b_{ij}]_{n \times p}$, so $AB$ is defined and has order $m \times p$. Then $(AB)^T$ has order $p \times m$. On the right-hand side, $B^T$ has order $p \times n$ and $A^T$ has order $n \times m$, so $B^T A^T$ is also defined and has order $p \times m$.
Comparing the $(i, j)$ entry of both sides:

$$
((AB)^T)_{ij} = (AB)_{ji} = \sum_{r=1}^{n} a_{jr} b_{ri} = \sum_{r=1}^{n} b_{ri} a_{jr} = \sum_{r=1}^{n} (B^T)_{ir} (A^T)_{rj} = (B^T A^T)_{ij}
$$

Hence $(AB)^T = B^T A^T$. By repeated application, for any chain of conformable matrices $A_1, A_2, \dots, A_n$, the **generalized reversal law** holds:

$$
(A_1 A_2 \dots A_n)^T = A_n^T \dots A_2^T A_1^T
$$

### Example 2: Checking Conformability of $B^T (A^T)^T$ (Easy)

If $A$ and $B$ are matrices of order $m \times n$ and $n \times m$ respectively (where $m \ne n$ in general), determine the order of the matrix $B^T (A^T)^T$:
(A) $m \times n$
(B) $m \times m$
(C) $n \times n$
(D) Not defined

**Idea / Strategy:** Find the order of each factor separately using $(A^T)^T = A$ and the order-swapping rule for transposes, then check if the inner dimensions match for multiplication.

**Step 1: Find the order of the pre-factor $B^T$.**
Since $B$ has order $n \times m$, its transpose $B^T$ has order $m \times n$.

**Step 2: Simplify and find the order of the post-factor $(A^T)^T$.**
Using the double-transpose property, $(A^T)^T = A$. Since $A$ has order $m \times n$, the post-factor $(A^T)^T$ also has order $m \times n$.

**Step 3: Check conformability for $B^T (A^T)^T$.**
We are attempting to multiply a matrix of order $m \times n$ by a matrix of order $m \times n$:

$$
\text{Order of } B^T = m \times n, \qquad \text{Order of } (A^T)^T = m \times n
$$

Here, the number of columns in the pre-factor ($n$) is not equal to the number of rows in the post-factor ($m$) for general $m$ and $n$.

**Edge-case check:** Only in the special case where $m = n$ (both matrices are square) would the product be defined; in general, it is **not defined**.

**Answer:** (D) Not defined.

### Example 3: Evaluating $B^T A^T$ Using Transpose Multiplication (Medium)

If $A = \begin{bmatrix} 2 & -1 \\ -7 & 4 \end{bmatrix}$ and $B = \begin{bmatrix} 4 & 1 \\ 7 & 2 \end{bmatrix}$, then $B^T A^T$ is:
(A) a null matrix
(B) an identity matrix
(C) a scalar matrix, but not an identity matrix
(D) such that $\text{Tr}(B^T A^T) = 4$

**Idea / Strategy:** Compute $A^T$ and $B^T$ directly, then multiply $B^T A^T$ row-by-column. Alternatively, use the reversal law $B^T A^T = (AB)^T$.

**Step 1: Find $A^T$ and $B^T$.**

$$
A^T = \begin{bmatrix} 2 & -7 \\ -1 & 4 \end{bmatrix}, \qquad B^T = \begin{bmatrix} 4 & 7 \\ 1 & 2 \end{bmatrix}
$$

**Step 2: Multiply $B^T A^T$ row-by-column.**

$$
B^T A^T = \begin{bmatrix} 4 & 7 \\ 1 & 2 \end{bmatrix} \begin{bmatrix} 2 & -7 \\ -1 & 4 \end{bmatrix}
$$

- $(1, 1)$ entry: $4(2) + 7(-1) = 8 - 7 = 1$
- $(1, 2)$ entry: $4(-7) + 7(4) = -28 + 28 = 0$
- $(2, 1)$ entry: $1(2) + 2(-1) = 2 - 2 = 0$
- $(2, 2)$ entry: $1(-7) + 2(4) = -7 + 8 = 1$

$$
B^T A^T = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix} = I_2
$$

**Alternative check via Reversal Law:**
$AB = \begin{bmatrix} 2 & -1 \\ -7 & 4 \end{bmatrix} \begin{bmatrix} 4 & 1 \\ 7 & 2 \end{bmatrix} = \begin{bmatrix} 8-7 & 2-2 \\ -28+28 & -7+8 \end{bmatrix} = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix} = I_2$, so $B^T A^T = (AB)^T = I_2^T = I_2$.

**Answer:** (B) an identity matrix.

### Example 4: Applying Linearity and the Generalized Reversal Law (Medium)

Verify that $(2A + B)^T = 2A^T + B^T$ and $(ABC)^T = C^T B^T A^T$ for:

$$
A = \begin{bmatrix} 1 & 0 \\ 2 & -1 \end{bmatrix}, \qquad B = \begin{bmatrix} 3 & 1 \\ 0 & 2 \end{bmatrix}, \qquad C = \begin{bmatrix} -1 & 2 \\ 1 & 0 \end{bmatrix}
$$

**Idea / Strategy:** Compute the left-hand side and right-hand side separately for both identities and confirm they match entry-by-entry.

**Part 1: Verify $(2A + B)^T = 2A^T + B^T$.**

$$
2A + B = \begin{bmatrix} 2 & 0 \\ 4 & -2 \end{bmatrix} + \begin{bmatrix} 3 & 1 \\ 0 & 2 \end{bmatrix} = \begin{bmatrix} 5 & 1 \\ 4 & 0 \end{bmatrix} \implies (2A + B)^T = \begin{bmatrix} 5 & 4 \\ 1 & 0 \end{bmatrix}
$$

On the right-hand side:

$$
2A^T + B^T = 2\begin{bmatrix} 1 & 2 \\ 0 & -1 \end{bmatrix} + \begin{bmatrix} 3 & 0 \\ 1 & 2 \end{bmatrix} = \begin{bmatrix} 2 & 4 \\ 0 & -2 \end{bmatrix} + \begin{bmatrix} 3 & 0 \\ 1 & 2 \end{bmatrix} = \begin{bmatrix} 5 & 4 \\ 1 & 0 \end{bmatrix}
$$

Both sides are equal.

**Part 2: Verify $(ABC)^T = C^T B^T A^T$.**

First compute $AB$:

$$
AB = \begin{bmatrix} 1 & 0 \\ 2 & -1 \end{bmatrix} \begin{bmatrix} 3 & 1 \\ 0 & 2 \end{bmatrix} = \begin{bmatrix} 3 & 1 \\ 6 & 0 \end{bmatrix}
$$

Next compute $(AB)C$:

$$
ABC = \begin{bmatrix} 3 & 1 \\ 6 & 0 \end{bmatrix} \begin{bmatrix} -1 & 2 \\ 1 & 0 \end{bmatrix} = \begin{bmatrix} -3+1 & 6+0 \\ -6+0 & 12+0 \end{bmatrix} = \begin{bmatrix} -2 & 6 \\ -6 & 12 \end{bmatrix} \implies (ABC)^T = \begin{bmatrix} -2 & -6 \\ 6 & 12 \end{bmatrix}
$$

Now compute $C^T B^T A^T$:

$$
C^T B^T = \begin{bmatrix} -1 & 1 \\ 2 & 0 \end{bmatrix} \begin{bmatrix} 3 & 0 \\ 1 & 2 \end{bmatrix} = \begin{bmatrix} -2 & 2 \\ 6 & 0 \end{bmatrix}
$$

$$
C^T B^T A^T = \begin{bmatrix} -2 & 2 \\ 6 & 0 \end{bmatrix} \begin{bmatrix} 1 & 2 \\ 0 & -1 \end{bmatrix} = \begin{bmatrix} -2 & -6 \\ 6 & 12 \end{bmatrix}
$$

Both sides match, confirming the generalized reversal law.

---

## Orthogonal Matrices

### Definition and Determinant Property

**Intuition:** In $2$-D and $3$-D geometry, rotations and reflections preserve distances and angles. When written as matrices, these transformations have a remarkable property: undoing the transformation (taking its inverse) is as simple as taking its transpose!

A **square matrix** $A$ is called an **orthogonal matrix** if:

$$
AA^T = I
$$

(Because $A$ is square and $AA^T = I$, it also follows that $A^T A = I$, meaning $A^{-1} = A^T$.)

**Determinant of an Orthogonal Matrix:**
The determinant of any orthogonal matrix is either $1$ or $-1$.

**Proof:**
Take the determinant of both sides of $AA^T = I$:

$$
\det(AA^T) = \det(I)
$$

Using the product rule $\det(XY) = \det(X)\det(Y)$ and the transpose determinant property $\det(A^T) = \det(A)$:

$$
\det(A)\det(A^T) = 1 \implies (\det(A))^2 = 1 \implies \det(A) = \pm 1
$$

### Row and Column Orthonormality Conditions

Let $A$ be a $3 \times 3$ matrix:

![Rotation of standard basis vectors by multiplication with an orthogonal matrix](assets/orthogonal-transformation.webp)
*Figure: Geometric effect of an orthogonal matrix with determinant +1: standard basis vectors are rotated while remaining unit-length and mutually perpendicular.*

$$
A = \begin{bmatrix} a_1 & a_2 & a_3 \\ b_1 & b_2 & b_3 \\ c_1 & c_2 & c_3 \end{bmatrix} \implies A^T = \begin{bmatrix} a_1 & b_1 & c_1 \\ a_2 & b_2 & c_2 \\ a_3 & b_3 & c_3 \end{bmatrix}
$$

Multiplying $A$ and $A^T$ gives:

$$
AA^T = \begin{bmatrix} a_1^2 + a_2^2 + a_3^2 & a_1 b_1 + a_2 b_2 + a_3 b_3 & a_1 c_1 + a_2 c_2 + a_3 c_3 \\ b_1 a_1 + b_2 a_2 + b_3 a_3 & b_1^2 + b_2^2 + b_3^2 & b_1 c_1 + b_2 c_2 + b_3 c_3 \\ c_1 a_1 + c_2 a_2 + c_3 a_3 & c_1 b_1 + c_2 b_2 + c_3 b_3 & c_1^2 + c_2^2 + c_3^2 \end{bmatrix}
$$

If $AA^T = I_3 = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}$, equating corresponding entries yields two sets of conditions:

1. **Unit-length rows (normalization):**

$$
\sum_{i=1}^{3} a_i^2 = \sum_{i=1}^{3} b_i^2 = \sum_{i=1}^{3} c_i^2 = 1
$$

2. **Mutually perpendicular rows (orthogonality):**

$$
\sum_{i=1}^{3} a_i b_i = \sum_{i=1}^{3} b_i c_i = \sum_{i=1}^{3} c_i a_i = 0
$$

Because $A^T A = I_3$ also holds for a square orthogonal matrix, the **columns** of $A$ satisfy the exact same orthonormality conditions: every column has unit length, and any two distinct columns have dot product $0$.

### Example 5: Finding $|p|$ for an Orthogonal Matrix (Easy)

Let $A = \begin{bmatrix} 0 & 2q & r \\ p & q & -r \\ p & -q & r \end{bmatrix}$. If $AA^T = I_3$, then $|p|$ is:
(A) $\frac{1}{\sqrt{2}}$
(B) $\frac{1}{\sqrt{5}}$
(C) $\frac{1}{\sqrt{6}}$
(D) $\frac{1}{\sqrt{3}}$

**Idea / Strategy:** Since $AA^T = I_3$, $A$ is orthogonal, which means $A^T A = I_3$ as well. The sum of squares of the entries in Column 1 must equal $1$.

**Step 1: Apply the column normalization condition to Column 1.**
Column 1 of $A$ is $\begin{bmatrix} 0 \\ p \\ p \end{bmatrix}$. Its sum of squares must be $1$:

$$
0^2 + p^2 + p^2 = 1
$$

**Step 2: Solve for $|p|$.**

$$
2p^2 = 1 \implies p^2 = \frac{1}{2} \implies |p| = \frac{1}{\sqrt{2}}
$$

**Answer:** (A) $\frac{1}{\sqrt{2}}$.

### Example 6: Determining $\alpha, \beta, \gamma$ for an Orthogonal Matrix (Medium)

Determine the values of $\alpha, \beta, \gamma$ when $A = \begin{bmatrix} 0 & 2\beta & \gamma \\ \alpha & \beta & -\gamma \\ \alpha & -\beta & \gamma \end{bmatrix}$ is orthogonal.

**Idea / Strategy:** Write $A^T$, form the product $AA^T = I_3$, and equate the diagonal and off-diagonal entries to get a system of equations in $\alpha^2, \beta^2, \gamma^2$.

**Step 1: Write $A^T$ and set up $AA^T = I_3$.**

$$
A^T = \begin{bmatrix} 0 & \alpha & \alpha \\ 2\beta & \beta & -\beta \\ \gamma & -\gamma & \gamma \end{bmatrix}
$$

Since $A$ is orthogonal, $AA^T = I_3$:

$$
\begin{bmatrix} 0 & 2\beta & \gamma \\ \alpha & \beta & -\gamma \\ \alpha & -\beta & \gamma \end{bmatrix} \begin{bmatrix} 0 & \alpha & \alpha \\ 2\beta & \beta & -\beta \\ \gamma & -\gamma & \gamma \end{bmatrix} = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}
$$

**Step 2: Compute the matrix product $AA^T$.**

$$
\begin{bmatrix} 4\beta^2 + \gamma^2 & 2\beta^2 - \gamma^2 & -2\beta^2 + \gamma^2 \\ 2\beta^2 - \gamma^2 & \alpha^2 + \beta^2 + \gamma^2 & \alpha^2 - \beta^2 - \gamma^2 \\ -2\beta^2 + \gamma^2 & \alpha^2 - \beta^2 - \gamma^2 & \alpha^2 + \beta^2 + \gamma^2 \end{bmatrix} = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}
$$

**Step 3: Equate corresponding entries.**
From $(1, 1)$, $(1, 2)$, and $(2, 2)$ entries, we obtain:

$$
4\beta^2 + \gamma^2 = 1 \qquad \text{--- (i)}
$$

$$
2\beta^2 - \gamma^2 = 0 \qquad \text{--- (ii)}
$$

$$
\alpha^2 + \beta^2 + \gamma^2 = 1 \qquad \text{--- (iii)}
$$

*(Note: The $(2, 3)$ entry gives $\alpha^2 - \beta^2 - \gamma^2 = 0$, which is automatically consistent with $\alpha^2 + \beta^2 + \gamma^2 = 1$ once $\alpha^2 = \frac{1}{2}$ and $\beta^2 + \gamma^2 = \frac{1}{2}$.)*

**Step 4: Solve for $\beta, \gamma,$ and $\alpha$.**
Adding (i) and (ii):

$$
6\beta^2 = 1 \implies \beta^2 = \frac{1}{6} \implies \beta = \pm \frac{1}{\sqrt{6}}
$$

Substituting $\beta^2 = \frac{1}{6}$ into (ii):

$$
\gamma^2 = 2\beta^2 = 2\left(\frac{1}{6}\right) = \frac{1}{3} \implies \gamma = \pm \frac{1}{\sqrt{3}}
$$

Substituting $\beta^2$ and $\gamma^2$ into (iii):

$$
\alpha^2 = 1 - \beta^2 - \gamma^2 = 1 - \frac{1}{6} - \frac{1}{3} = \frac{1}{2} \implies \alpha = \pm \frac{1}{\sqrt{2}}
$$

**Final Answer:** $\alpha = \pm\frac{1}{\sqrt{2}}$, $\beta = \pm\frac{1}{\sqrt{6}}$, and $\gamma = \pm\frac{1}{\sqrt{3}}$.

### Example 7: High-Power Matrix Simplification Using an Orthogonal Matrix (JEE Level)

If $P = \begin{bmatrix} \frac{\sqrt{3}}{2} & \frac{1}{2} \\ -\frac{1}{2} & \frac{\sqrt{3}}{2} \end{bmatrix}$, $A = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}$, $Q = P A P^T$, and $x = P^T Q^{2005} P$, then $x$ is equal to:
(A) $\begin{bmatrix} 1 & 2005 \\ 0 & 1 \end{bmatrix}$
(B) $\begin{bmatrix} 4 + 2005\sqrt{3} & 6015 \\ 2005 & 4 - 2005\sqrt{3} \end{bmatrix}$
(C) $\frac{1}{4}\begin{bmatrix} 2 + \sqrt{3} & 1 \\ -1 & 2 - \sqrt{3} \end{bmatrix}$
(D) $\frac{1}{4}\begin{bmatrix} 2005 & 2 - \sqrt{3} \\ 2 + \sqrt{3} & 2005 \end{bmatrix}$

**Idea / Strategy:** First check if $P$ is orthogonal ($P P^T = I_2$). If so, $P^T P = I_2$ collapses the interior $P^T P$ terms when computing $Q^n$, reducing $x$ directly to $A^{2005}$.

**Step 1: Check if $P$ is orthogonal.**

$$
P P^T = \begin{bmatrix} \frac{\sqrt{3}}{2} & \frac{1}{2} \\ -\frac{1}{2} & \frac{\sqrt{3}}{2} \end{bmatrix} \begin{bmatrix} \frac{\sqrt{3}}{2} & -\frac{1}{2} \\ \frac{1}{2} & \frac{\sqrt{3}}{2} \end{bmatrix} = \begin{bmatrix} \frac{3}{4} + \frac{1}{4} & -\frac{\sqrt{3}}{4} + \frac{\sqrt{3}}{4} \\ -\frac{\sqrt{3}}{4} + \frac{\sqrt{3}}{4} & \frac{1}{4} + \frac{3}{4} \end{bmatrix} = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix} = I_2
$$

Since $P$ is square and $P P^T = I_2$, $P$ is orthogonal, so $P^T P = I_2$ as well.

**Step 2: Find a pattern for $Q^n$.**

$$
Q^2 = (P A P^T)(P A P^T) = P A (P^T P) A P^T = P A (I_2) A P^T = P A^2 P^T
$$

Continuing by induction, for any positive integer $n$:

$$
Q^n = P A^n P^T \implies Q^{2005} = P A^{2005} P^T
$$

**Step 3: Substitute into $x = P^T Q^{2005} P$.**

$$
x = P^T (P A^{2005} P^T) P = (P^T P) A^{2005} (P^T P) = I_2 A^{2005} I_2 = A^{2005}
$$

**Step 4: Compute $A^{2005}$.**

$$
A = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}, \qquad A^2 = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix} \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix} = \begin{bmatrix} 1 & 2 \\ 0 & 1 \end{bmatrix}
$$

By induction, $A^n = \begin{bmatrix} 1 & n \\ 0 & 1 \end{bmatrix}$, so:

$$
x = A^{2005} = \begin{bmatrix} 1 & 2005 \\ 0 & 1 \end{bmatrix}
$$

**Answer:** (A) $\begin{bmatrix} 1 & 2005 \\ 0 & 1 \end{bmatrix}$.

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Transpose | $A^T = A' = [a_{ji}]_{n \times m}$ | $A = [a_{ij}]_{m \times n}$ |
| Double Transpose | $(A^T)^T = A$ | Any matrix $A$ |
| Scalar Multiple Transpose | $(kA)^T = kA^T$ | Any scalar $k$ |
| Sum Transpose | $(A + B)^T = A^T + B^T$ | $A, B$ of same order |
| Reversal Law | $(AB)^T = B^T A^T$ | $A, B$ conformable for $AB$ |
| Generalized Reversal Law | $(A_1 A_2 \dots A_n)^T = A_n^T \dots A_2^T A_1^T$ | Factors conformable for product |
| Orthogonal Matrix | $AA^T = I$ (and $A^T A = I$) | $A$ must be a square matrix |
| Orthogonal Determinant | $\det(A) = \pm 1$ | $A$ is orthogonal |
| Row/Column Orthonormality ($3 \times 3$) | $\sum a_i^2 = \sum b_i^2 = \sum c_i^2 = 1$; $\sum a_i b_i = \sum b_i c_i = \sum c_i a_i = 0$ | $A$ is a $3 \times 3$ orthogonal matrix |

---

## Common Mistakes and JEE Traps

1. **Forgetting to reverse the order in $(AB)^T$:**
   - **Wrong:** $(AB)^T = A^T B^T$
   - **Right:** $(AB)^T = B^T A^T$ (Reversal Law). Even when $A$ and $B$ are square, $A^T B^T \ne B^T A^T$ in general because matrix multiplication is not commutative.

2. **Assuming $B^T A$ is defined whenever $A$ and $B$ have swapped orders:**
   - **Wrong:** Thinking $A_{m \times n}$ and $B_{n \times m}$ automatically allow $B^T A$.
   - **Right:** $B^T$ has order $m \times n$ and $A$ has order $m \times n$. Their inner dimensions are $n$ and $m$, so $B^T A$ is **not defined** unless $m = n$.

3. **Thinking $\det(A) = \pm 1$ guarantees $A$ is orthogonal:**
   - **Wrong:** Concluding $A$ is orthogonal just because $\det(A) = 1$.
   - **Right:** $\det(A) = \pm 1$ is a *necessary* condition, not a sufficient one. For example, $\begin{bmatrix} 1 & 2 \\ 0 & 1 \end{bmatrix}$ has determinant $1$, but $AA^T \ne I_2$.

---

## Quick Check (Try It Yourself)

### Question 1
If $A$ is a matrix of order $4 \times 7$ and $B$ is a matrix such that $A^T B$ is defined and has order $7 \times 3$, what is the order of $B$?

<details>
<summary>Show Answer & Explanation</summary>

Since $A$ has order $4 \times 7$, $A^T$ has order $7 \times 4$. For $A^T B$ to be defined, the number of rows of $B$ must equal the number of columns of $A^T$, which is $4$. Since the product $A^T B$ has order $7 \times 3$, the number of columns of $B$ must be $3$. Therefore, the order of $B$ is $4 \times 3$.

</details>

### Question 2
If $A = \begin{bmatrix} 1 & 2 \\ -1 & 3 \end{bmatrix}$ and $B = \begin{bmatrix} 0 & 1 \\ 2 & -1 \end{bmatrix}$, compute $(AB)^T$ using the reversal law.

<details>
<summary>Show Answer & Explanation</summary>

First find the transposes:

$$A^T = \begin{bmatrix} 1 & -1 \\ 2 & 3 \end{bmatrix}, \qquad B^T = \begin{bmatrix} 0 & 2 \\ 1 & -1 \end{bmatrix}$$

By the reversal law, $(AB)^T = B^T A^T$:

$$B^T A^T = \begin{bmatrix} 0 & 2 \\ 1 & -1 \end{bmatrix} \begin{bmatrix} 1 & -1 \\ 2 & 3 \end{bmatrix} = \begin{bmatrix} 0(1) + 2(2) & 0(-1) + 2(3) \\ 1(1) + (-1)(2) & 1(-1) + (-1)(3) \end{bmatrix} = \begin{bmatrix} 4 & 6 \\ -1 & -4 \end{bmatrix}$$

</details>

### Question 3
Find the value(s) of $x$ if the matrix $A = \frac{1}{3} \begin{bmatrix} 1 & 2 & 2 \\ 2 & 1 & -2 \\ x & 2 & -1 \end{bmatrix}$ is orthogonal.

<details>
<summary>Show Answer & Explanation</summary>

Since $A$ is orthogonal, the sum of squares of the elements in Column 1 must equal $1$:

$$\left(\frac{1}{3}\right)^2 + \left(\frac{2}{3}\right)^2 + \left(\frac{x}{3}\right)^2 = 1 \implies \frac{1 + 4 + x^2}{9} = 1 \implies x^2 = 4 \implies x = \pm 2$$

Now check orthogonality between Row 1 and Row 3 (dot product must be $0$):

$$\frac{1}{9}(1\cdot x + 2\cdot 2 + 2\cdot (-1)) = 0 \implies x + 4 - 2 = 0 \implies x = -2$$

Checking Row 2 and Row 3: $\frac{1}{9}(2(-2) + 1(2) + (-2)(-1)) = \frac{1}{9}(-4 + 2 + 2) = 0$.
Thus, the unique value is $x = -2$.

</details>

