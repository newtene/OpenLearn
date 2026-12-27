# Multiplication of Determinants and Cofactor Relations

## Introduction

Expanding a $3 \times 3$ determinant directly by cofactors or Sarrus' rule works well for small numbers, but JEE problems often hand you determinants packed with symmetric sums, trigonometric expressions like $\cos(\alpha - \beta)$, or power sums of quadratic roots. Expanding those by brute force leads to pages of algebra and sign errors.

Two algebraic tools turn these monsters into two-line solutions:
1. **Cofactor determinant relations**, which tell us what happens when we replace every entry of a determinant with its cofactor.
2. **Multiplication of determinants (in reverse)**, which lets us recognize a complicated $3 \times 3$ determinant as the product of two much simpler determinants often exposing a hidden zero row or zero column.

**Prerequisites:** You should already know how to evaluate a $2 \times 2$ and $3 \times 3$ determinant, how to find the minor $M_{ij}$ and cofactor $C_{ij} = (-1)^{i+j} M_{ij}$ of an element, and the basic row/column properties (such as a zero row making a determinant $0$).

---

## Cofactor Determinant Relations

### Intuition and Core Rule

Recall that for any $3 \times 3$ determinant

$$
D = \begin{vmatrix} a_1 & b_1 & c_1 \\ a_2 & b_2 & c_2 \\ a_3 & b_3 & c_3 \end{vmatrix}
$$

let $A_i, B_i, C_i$ ($i = 1, 2, 3$) denote the cofactors of $a_i, b_i, c_i$ respectively, where the cofactor of the element in row $i$ and column $j$ is $C_{ij} = (-1)^{i+j} M_{ij}$.

Two fundamental cofactor identities hold:
1. **Same row (or column):** Multiplying elements of any row (or column) by their *own* cofactors gives $D$:

$$
a_1 A_1 + b_1 B_1 + c_1 C_1 = D
$$

2. **Different row (or column):** Multiplying elements of any row (or column) by the cofactors of *another* row (or column) always gives $0$:

$$
a_2 A_1 + b_2 B_1 + c_2 C_1 = 0, \qquad b_1 A_1 + b_2 A_2 + b_3 A_3 = 0
$$

Now suppose we form a brand-new determinant $D_1$ by replacing every element of a determinant $D$ of order $n$ with its corresponding cofactor:

$$
D_1 = \begin{vmatrix} A_1 & B_1 & C_1 \\ A_2 & B_2 & C_2 \\ A_3 & B_3 & C_3 \end{vmatrix}
$$

Then the value of the cofactor determinant is:

$$
D_1 = D^{n-1}
$$

For a $3 \times 3$ determinant ($n = 3$), this simplifies to:

$$
D_1 = D^2
$$

### Step-by-Step Proof (for $n = 3$)

Multiply $D$ and $D_1$ row-by-row:

$$
D \times D_1 = \begin{vmatrix} a_1 & b_1 & c_1 \\ a_2 & b_2 & c_2 \\ a_3 & b_3 & c_3 \end{vmatrix} \times \begin{vmatrix} A_1 & B_1 & C_1 \\ A_2 & B_2 & C_2 \\ A_3 & B_3 & C_3 \end{vmatrix}
$$

Each $(i, j)$ entry of the product is the dot product of row $i$ of $D$ with row $j$ of $D_1$:
- When $i = j$ (diagonal entries), we get $a_i A_i + b_i B_i + c_i C_i = D$.
- When $i \neq j$ (off-diagonal entries), we get $a_i A_j + b_i B_j + c_i C_j = 0$.

Therefore:

$$
D \cdot D_1 = \begin{vmatrix} D & 0 & 0 \\ 0 & D & 0 \\ 0 & 0 & D \end{vmatrix} = D^3
$$

If $D \neq 0$, dividing both sides by $D$ gives $D_1 = D^2$ (and as a polynomial identity in the entries, it holds for $D = 0$ as well). In general, for order $n$, $D \cdot D_1 = D^n \implies D_1 = D^{n-1}$.

### Example 1: Matching Cofactors in a $3 \times 3$ Determinant (Easy)

If in the determinant

$$
D = \begin{vmatrix} x & 3 & 3 \\ 3 & 3 & x \\ 2 & 3 & 3 \end{vmatrix}
$$

$C_{11} = C_{22}$, where $C_{ij}$ is the cofactor of element $a_{ij}$, find $x$.

**Idea / Strategy:** Use the cofactor formula $C_{ij} = (-1)^{i+j} M_{ij}$ directly to compute $C_{11}$ and $C_{22}$ as $2 \times 2$ determinants, then equate them to solve for $x$.

**Solution:**
1. Compute $C_{11}$ by deleting row $1$ and column $1$:

$$
C_{11} = (-1)^{1+1} \begin{vmatrix} 3 & x \\ 3 & 3 \end{vmatrix} = +(9 - 3x) = 9 - 3x
$$

2. Compute $C_{22}$ by deleting row $2$ and column $2$:

$$
C_{22} = (-1)^{2+2} \begin{vmatrix} x & 3 \\ 2 & 3 \end{vmatrix} = +(3x - 6) = 3x - 6
$$

3. Set $C_{11} = C_{22}$ and solve for $x$:

$$
9 - 3x = 3x - 6
$$

$$
-6x = -15 \implies x = \frac{5}{2}
$$

### Example 2: Product of a Determinant and Its Cofactor Determinant (JEE Level)

Show that

$$
\begin{vmatrix} \lambda^2 + a^2 & ab + \lambda c & ca - \lambda b \\ ab - \lambda c & \lambda^2 + b^2 & bc + \lambda a \\ ac + \lambda b & bc - \lambda a & \lambda^2 + c^2 \end{vmatrix} \times \begin{vmatrix} \lambda & c & -b \\ -c & \lambda & a \\ b & -a & \lambda \end{vmatrix} = \lambda^3 (\lambda^2 + a^2 + b^2 + c^2)^3
$$

**Idea / Strategy:** Expanding the first determinant directly is tedious. Instead, check whether each entry of the first determinant is the **cofactor** of the corresponding element in the second determinant $D$. If $D_1$ is the cofactor determinant of $D$, then $D_1 = D^2$, so the product is simply $D^3$.

**Solution:**
1. Let the second determinant be:

$$
D = \begin{vmatrix} \lambda & c & -b \\ -c & \lambda & a \\ b & -a & \lambda \end{vmatrix}
$$

2. Compute the cofactors $C_{ij} = (-1)^{i+j} M_{ij}$ of every element of $D$:
   - $C_{11} = +\begin{vmatrix} \lambda & a \\ -a & \lambda \end{vmatrix} = \lambda^2 + a^2$
   - $C_{12} = -\begin{vmatrix} -c & a \\ b & \lambda \end{vmatrix} = -(-c\lambda - ab) = ab + \lambda c$
   - $C_{13} = +\begin{vmatrix} -c & \lambda \\ b & -a \end{vmatrix} = ca - \lambda b$
   - $C_{21} = -\begin{vmatrix} c & -b \\ -a & \lambda \end{vmatrix} = -(c\lambda - ab) = ab - \lambda c$
   - $C_{22} = +\begin{vmatrix} \lambda & -b \\ b & \lambda \end{vmatrix} = \lambda^2 + b^2$
   - $C_{23} = -\begin{vmatrix} \lambda & c \\ b & -a \end{vmatrix} = -(-a\lambda - bc) = bc + \lambda a$
   - $C_{31} = +\begin{vmatrix} c & -b \\ \lambda & a \end{vmatrix} = ac + \lambda b$
   - $C_{32} = -\begin{vmatrix} \lambda & -b \\ -c & a \end{vmatrix} = -(a\lambda - bc) = bc - \lambda a$
   - $C_{33} = +\begin{vmatrix} \lambda & c \\ -c & \lambda \end{vmatrix} = \lambda^2 + c^2$

3. Every entry in the first determinant matches the corresponding cofactor of $D$. Thus the first determinant is $D_1 = D^{3-1} = D^2$.

4. Evaluate $D$ by expanding along the first row:

$$
D = \lambda(\lambda^2 + a^2) - c(-c\lambda - ab) - b(ac - b\lambda)
$$

$$
D = \lambda^3 + \lambda a^2 + \lambda c^2 + abc - abc + \lambda b^2 = \lambda(\lambda^2 + a^2 + b^2 + c^2)
$$

5. Multiply $D_1$ and $D$:

$$
D_1 \times D = D^2 \times D = D^3 = \left[\lambda(\lambda^2 + a^2 + b^2 + c^2)\right]^3 = \lambda^3(\lambda^2 + a^2 + b^2 + c^2)^3
$$

---

## Multiplication of Two Determinants

![Schematic diagram showing how row-by-column multiplication combines each row of the first matrix with each column of the second matrix](assets/matrix-multiplication.webp)
*Figure: Row-by-column multiplication pairs each row of the first determinant with each column of the second determinant to form the entries of the product determinant.*

### Intuition and Multiplication Modes

Two determinants of the same order $n$ can be multiplied to produce a single determinant of order $n$ whose value equals the product of their individual values. Because $\det(A^T) = \det(A)$, we have four valid ways to pair rows and columns when multiplying $D_A \times D_B$:

| Multiplication Mode | $(i, j)$ Entry of Product |
| :--- | :--- |
| Row-by-Column | Dot product of Row $i$ of $D_A$ and Column $j$ of $D_B$ |
| Row-by-Row | Dot product of Row $i$ of $D_A$ and Row $j$ of $D_B$ |
| Column-by-Row | Dot product of Column $i$ of $D_A$ and Row $j$ of $D_B$ |
| Column-by-Column | Dot product of Column $i$ of $D_A$ and Column $j$ of $D_B$ |

**The Reverse Multiplication Trick (Part 2):** In JEE problems, you are rarely asked to multiply two simple determinants. Instead, you are given a single $3 \times 3$ determinant whose entries are sums of **2 or 3 products** (for example, $a_i x_j + b_i y_j$ or $\cos\alpha\cos\beta + \sin\alpha\sin\beta$). Your goal is to **decompose (factor)** it into a product of two $3 \times 3$ determinants:
- If each entry has **3 terms**, it factors into two $3 \times 3$ determinants with non-zero rows/columns (such as a squared Vandermonde determinant).
- If each entry has **only 2 terms**, pad the third slot with **$0$**! That forces one of the $3 \times 3$ factors to have a **zero row** or **zero column**, immediately making the entire determinant **$0$**.

### Example 3: Multiplying Two $2 \times 2$ Determinants Row-by-Column (Easy)

Find the value of

$$
\begin{vmatrix} 1 & 2 \\ -1 & 3 \end{vmatrix} \times \begin{vmatrix} 3 & 0 \\ -1 & 4 \end{vmatrix}
$$

by multiplying them into a single determinant, and verify the result.

**Idea / Strategy:** Multiply row-by-column: pair each row of the first determinant with each column of the second determinant, then evaluate the resulting $2 \times 2$ determinant.

**Solution:**
1. Form the product determinant row-by-column:

$$
\begin{vmatrix} 1 & 2 \\ -1 & 3 \end{vmatrix} \times \begin{vmatrix} 3 & 0 \\ -1 & 4 \end{vmatrix} = \begin{vmatrix} 1(3) + 2(-1) & 1(0) + 2(4) \\ -1(3) + 3(-1) & -1(0) + 3(4) \end{vmatrix} = \begin{vmatrix} 1 & 8 \\ -6 & 12 \end{vmatrix}
$$

2. Evaluate the $2 \times 2$ determinant:

$$
(1)(12) - (8)(-6) = 12 + 48 = 60
$$

3. Quick check using individual determinants: $(3 - (-2)) \times (12 - 0) = 5 \times 12 = 60$.

### Example 4: Factoring a Sum-of-Two-Products Determinant to Zero (Medium)

Prove that

$$
\begin{vmatrix} a_1 x_1 + b_1 y_1 & a_1 x_2 + b_1 y_2 & a_1 x_3 + b_1 y_3 \\ a_2 x_1 + b_2 y_1 & a_2 x_2 + b_2 y_2 & a_2 x_3 + b_2 y_3 \\ a_3 x_1 + b_3 y_1 & a_3 x_2 + b_3 y_2 & a_3 x_3 + b_3 y_3 \end{vmatrix} = 0
$$

**Idea / Strategy:** Notice that row $i$, column $j$ is $a_i x_j + b_i y_j + c_i \cdot 0$. Factor this as a row-by-column product of two $3 \times 3$ determinants, where the second determinant has a row of zeros.

**Solution:**
1. Rewrite the determinant as a row-by-column product:

$$
\begin{vmatrix} a_1 x_1 + b_1 y_1 & a_1 x_2 + b_1 y_2 & a_1 x_3 + b_1 y_3 \\ a_2 x_1 + b_2 y_1 & a_2 x_2 + b_2 y_2 & a_2 x_3 + b_2 y_3 \\ a_3 x_1 + b_3 y_1 & a_3 x_2 + b_3 y_2 & a_3 x_3 + b_3 y_3 \end{vmatrix} = \begin{vmatrix} a_1 & b_1 & c_1 \\ a_2 & b_2 & c_2 \\ a_3 & b_3 & c_3 \end{vmatrix} \times \begin{vmatrix} x_1 & x_2 & x_3 \\ y_1 & y_2 & y_3 \\ 0 & 0 & 0 \end{vmatrix}
$$

(where $c_1, c_2, c_3$ can be any numbers, such as $0$, since they multiply by $0$).

2. Because all elements in the third row of the second determinant are $0$, its value is $0$. Therefore, the product is $0$.

### Example 5: Symmetric-Sum Determinant of Pairwise Products (Medium)

Prove that

$$
D = \begin{vmatrix} 2 & \alpha + \beta + \gamma + \delta & \alpha\beta + \gamma\delta \\ \alpha + \beta + \gamma + \delta & 2(\alpha + \beta)(\gamma + \delta) & \alpha\beta(\gamma + \delta) + \gamma\delta(\alpha + \beta) \\ \alpha\beta + \gamma\delta & \alpha\beta(\gamma + \delta) + \gamma\delta(\alpha + \beta) & 2\alpha\beta\gamma\delta \end{vmatrix} = 0
$$

**Idea / Strategy:** Look at the blocks $(\alpha + \beta)$, $(\gamma + \delta)$, $\alpha\beta$, and $\gamma\delta$. Rewrite $2 = 1 \cdot 1 + 1 \cdot 1$ and $2(\alpha + \beta)(\gamma + \delta) = (\alpha + \beta)(\gamma + \delta) + (\gamma + \delta)(\alpha + \beta)$. Every entry is a sum of two products, so we can factor $D$ into two $3 \times 3$ determinants with a zero column and a zero row.

**Solution:**
1. Rewrite the entries to expose the two-term dot products:
   - $(1,1)$: $1 \cdot 1 + 1 \cdot 1$
   - $(1,2)$: $1(\gamma + \delta) + 1(\alpha + \beta)$
   - $(1,3)$: $1(\gamma\delta) + 1(\alpha\beta)$
   - $(2,1)$: $(\alpha + \beta)(1) + (\gamma + \delta)(1)$
   - $(2,2)$: $(\alpha + \beta)(\gamma + \delta) + (\gamma + \delta)(\alpha + \beta)$
   - $(2,3)$: $(\alpha + \beta)(\gamma\delta) + (\gamma + \delta)(\alpha\beta)$
   - $(3,1)$: $\alpha\beta(1) + \gamma\delta(1)$
   - $(3,2)$: $\alpha\beta(\gamma + \delta) + \gamma\delta(\alpha + \beta)$
   - $(3,3)$: $\alpha\beta(\gamma\delta) + \gamma\delta(\alpha\beta)$

2. Factor $D$ as a row-by-column product of two $3 \times 3$ determinants:

$$
D = \begin{vmatrix} 1 & 1 & 0 \\ \alpha + \beta & \gamma + \delta & 0 \\ \alpha\beta & \gamma\delta & 0 \end{vmatrix} \times \begin{vmatrix} 1 & \gamma + \delta & \gamma\delta \\ 1 & \alpha + \beta & \alpha\beta \\ 0 & 0 & 0 \end{vmatrix}
$$

3. The first determinant has a zero third column (value $0$) and the second determinant has a zero third row (value $0$). Hence:

$$
D = 0 \times 0 = 0
$$

### Example 6: Trigonometric Cosine-Difference Determinant (JEE Level)

If $\alpha, \beta, \gamma$ are real numbers, prove that

$$
D = \begin{vmatrix} 1 & \cos(\alpha - \beta) & \cos(\alpha - \gamma) \\ \cos(\beta - \alpha) & 1 & \cos(\beta - \gamma) \\ \cos(\gamma - \alpha) & \cos(\gamma - \beta) & 1 \end{vmatrix} = 0
$$

**Idea / Strategy:** Expand every $\cos(A - B) = \cos A \cos B + \sin A \sin B$, and rewrite each $1$ on the diagonal using $\cos^2 \theta + \sin^2 \theta = 1$. Now every entry is a sum of two products, ready to be factored with a zero column and zero row.

**Solution:**
1. Expand the cosine differences:

$$
D = \begin{vmatrix} 1 & \cos\alpha\cos\beta + \sin\alpha\sin\beta & \cos\alpha\cos\gamma + \sin\alpha\sin\gamma \\ \cos\beta\cos\alpha + \sin\beta\sin\alpha & 1 & \cos\beta\cos\gamma + \sin\beta\sin\gamma \\ \cos\gamma\cos\alpha + \sin\gamma\sin\alpha & \cos\gamma\cos\beta + \sin\gamma\sin\beta & 1 \end{vmatrix}
$$

2. Replace the diagonal $1$s with $\cos^2\alpha + \sin^2\alpha$, $\cos^2\beta + \sin^2\beta$, and $\cos^2\gamma + \sin^2\gamma$:

$$
D = \begin{vmatrix} \cos^2\alpha + \sin^2\alpha & \cos\alpha\cos\beta + \sin\alpha\sin\beta & \cos\alpha\cos\gamma + \sin\alpha\sin\gamma \\ \cos\beta\cos\alpha + \sin\beta\sin\alpha & \cos^2\beta + \sin^2\beta & \cos\beta\cos\gamma + \sin\beta\sin\gamma \\ \cos\gamma\cos\alpha + \sin\gamma\sin\alpha & \cos\gamma\cos\beta + \sin\gamma\sin\beta & \cos^2\gamma + \sin^2\gamma \end{vmatrix}
$$

3. Factor into a row-by-column product of two $3 \times 3$ determinants:

$$
D = \begin{vmatrix} \cos\alpha & \sin\alpha & 0 \\ \cos\beta & \sin\beta & 0 \\ \cos\gamma & \sin\gamma & 0 \end{vmatrix} \times \begin{vmatrix} \cos\alpha & \cos\beta & \cos\gamma \\ \sin\alpha & \sin\beta & \sin\gamma \\ 0 & 0 & 0 \end{vmatrix} = 0 \times 0 = 0
$$

### Example 7: Power-Sum Determinant of Quadratic Roots (JEE Level)

Let $\alpha$ and $\beta$ be the roots of the equation $ax^2 + bx + c = 0$ ($a \neq 0$) and $S_n = \alpha^n + \beta^n$ for $n \ge 1$. Evaluate the determinant

$$
D = \begin{vmatrix} 3 & 1 + S_1 & 1 + S_2 \\ 1 + S_1 & 1 + S_2 & 1 + S_3 \\ 1 + S_2 & 1 + S_3 & 1 + S_4 \end{vmatrix}
$$

**Idea / Strategy:** Write $3 = 1 + 1 + 1$ and $1 + S_k = 1 + \alpha^k + \beta^k$. Every entry is a sum of **three** terms, so $D$ factors into the square of a Vandermonde determinant in $1, \alpha, \beta$. Then use Vieta's formulas $\alpha + \beta = -\frac{b}{a}$ and $\alpha\beta = \frac{c}{a}$.

**Solution:**
1. Substitute $3 = 1 + 1 + 1$ and $S_k = \alpha^k + \beta^k$:

$$
D = \begin{vmatrix} 1 + 1 + 1 & 1 + \alpha + \beta & 1 + \alpha^2 + \beta^2 \\ 1 + \alpha + \beta & 1 + \alpha^2 + \beta^2 & 1 + \alpha^3 + \beta^3 \\ 1 + \alpha^2 + \beta^2 & 1 + \alpha^3 + \beta^3 & 1 + \alpha^4 + \beta^4 \end{vmatrix}
$$

2. Factor $D$ row-by-row (or row-by-column, since the factor is symmetric in rows/columns as written) into two identical $3 \times 3$ determinants:

$$
D = \begin{vmatrix} 1 & 1 & 1 \\ 1 & \alpha & \beta \\ 1 & \alpha^2 & \beta^2 \end{vmatrix} \times \begin{vmatrix} 1 & 1 & 1 \\ 1 & \alpha & \beta \\ 1 & \alpha^2 & \beta^2 \end{vmatrix} = \begin{vmatrix} 1 & 1 & 1 \\ 1 & \alpha & \beta \\ 1 & \alpha^2 & \beta^2 \end{vmatrix}^2
$$

3. Use the standard Vandermonde determinant identity $\begin{vmatrix} 1 & 1 & 1 \\ p & q & r \\ p^2 & q^2 & r^2 \end{vmatrix} = (p - q)(q - r)(r - p)$ with $p = 1, q = \alpha, r = \beta$:

$$
D = \left[(1 - \alpha)(\alpha - \beta)(\beta - 1)\right]^2 = \left[(1 - \alpha)(1 - \beta)(\alpha - \beta)\right]^2
$$

$$
D = (\alpha - \beta)^2 \left(1 - (\alpha + \beta) + \alpha\beta\right)^2 = (\alpha - \beta)^2 (\alpha + \beta - \alpha\beta - 1)^2
$$

4. Since $\alpha, \beta$ are roots of $ax^2 + bx + c = 0$ ($a \neq 0$), Vieta's formulas give:

$$
\alpha + \beta = -\frac{b}{a}, \qquad \alpha\beta = \frac{c}{a}
$$

5. Compute each squared factor in terms of $a, b, c$:

$$
(\alpha - \beta)^2 = (\alpha + \beta)^2 - 4\alpha\beta = \frac{b^2}{a^2} - \frac{4c}{a} = \frac{b^2 - 4ac}{a^2}
$$

$$
(\alpha + \beta - \alpha\beta - 1)^2 = \left(-\frac{b}{a} - \frac{c}{a} - 1\right)^2 = \left(\frac{a + b + c}{a}\right)^2 = \frac{(a + b + c)^2}{a^2}
$$

6. Multiply the two factors together:

$$
D = \frac{b^2 - 4ac}{a^2} \cdot \frac{(a + b + c)^2}{a^2} = \frac{(b^2 - 4ac)(a + b + c)^2}{a^4}
$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Cofactor of $(i, j)$ element | $C_{ij} = (-1)^{i+j} M_{ij}$ | $M_{ij}$ is minor after deleting row $i$, col $j$ |
| Expansion by cofactors | $\sum_{j=1}^n a_{ij} C_{ij} = D$ | Same row (or column) |
| Alien cofactor sum | $\sum_{k=1}^n a_{ik} C_{jk} = 0$ | $i \neq j$ (different rows or columns) |
| Cofactor determinant $D_1$ | $D_1 = D^{n-1}$ | $D$ of order $n$; for $n = 3$, $D_1 = D^2$ |
| Determinant product | $\det(A) \cdot \det(B) = \det(AB)$ | $A, B$ square of same order $n$; any row/col pairing |
| 2-term sum factoring | $\det\left([a_i x_j + b_i y_j]_{3\times 3}\right) = 0$ | Pad 3rd slot with $0$ to get a zero row/col |
| Vandermonde determinant | $\begin{vmatrix} 1 & 1 & 1 \\ a & b & c \\ a^2 & b^2 & c^2 \end{vmatrix} = (a-b)(b-c)(c-a)$ | Valid for all real or complex $a, b, c$ |

---

## Common Mistakes and JEE Traps

| Common Mistake (Wrong) | Correct Approach (Right) |
| :--- | :--- |
| **Writing $D_1 = D^n$ for the cofactor determinant.** Confusing $D \cdot D_1 = D^n$ with $D_1$ itself. | **$D_1 = D^{n-1}$.** For a $3 \times 3$ determinant, the cofactor determinant equals $D^2$, not $D^3$. |
| **Forgetting the $(-1)^{i+j}$ sign in cofactors.** Treating minors $M_{ij}$ and cofactors $C_{ij}$ as identical when checking if one determinant is the cofactor determinant of another. | Always apply the checkerboard sign $(-1)^{i+j}$ first; e.g., $C_{12} = -M_{12}$ and $C_{21} = -M_{21}$. |
| **Trying to expand $3 \times 3$ sum-of-products determinants directly.** Expanding $\cos(\alpha - \beta)$ or $1 + S_k$ term-by-term causes massive algebra errors. | Look at the number of terms per entry: **2 terms** means factor with a $0$ row/column ($= 0$); **3 terms** means factor into two $3 \times 3$ determinants (often a squared Vandermonde). |
| **Misaligning rows and columns when factoring.** Mixing up row-by-column with row-by-row when reconstructing the two factor determinants. | Always check one off-diagonal entry (like $(1, 2)$ and $(2, 1)$) after factoring to confirm your row/column pairing reproduces the original determinant. |

---

## Quick Check (Try It Yourself)

### Question 1
If $D$ is a $3 \times 3$ determinant with $D = 5$, what is the value of the determinant $D_1$ formed by replacing every element of $D$ with its corresponding cofactor?

<details>
<summary>Show Answer & Explanation</summary>

For a determinant $D$ of order $n$, the cofactor determinant satisfies $D_1 = D^{n-1}$. Here $n = 3$ and $D = 5$, so:

$$
D_1 = 5^{3-1} = 5^2 = 25
$$

</details>

### Question 2
Evaluate $\begin{vmatrix} 1 & 2 \\ 3 & 4 \end{vmatrix} \times \begin{vmatrix} 2 & -1 \\ 1 & 3 \end{vmatrix}$ by multiplying row-by-column into a single $2 \times 2$ determinant.

<details>
<summary>Show Answer & Explanation</summary>

Multiply row-by-column:

$$
\begin{vmatrix} 1(2) + 2(1) & 1(-1) + 2(3) \\ 3(2) + 4(1) & 3(-1) + 4(3) \end{vmatrix} = \begin{vmatrix} 4 & 5 \\ 10 & 9 \end{vmatrix} = 4(9) - 5(10) = 36 - 50 = -14
$$

Check: $(4 - 6)(6 - (-1)) = (-2)(7) = -14$.

</details>

### Question 3
Using the power-sum determinant formula from Example 7, if $\alpha$ and $\beta$ are the roots of $x^2 - 5x + 6 = 0$ and $S_n = \alpha^n + \beta^n$, find the value of

$$D = \begin{vmatrix} 3 & 1 + S_1 & 1 + S_2 \\ 1 + S_1 & 1 + S_2 & 1 + S_3 \\ 1 + S_2 & 1 + S_3 & 1 + S_4 \end{vmatrix}$$

<details>
<summary>Show Answer & Explanation</summary>

From Example 7, $D = \frac{(b^2 - 4ac)(a + b + c)^2}{a^4}$. For $x^2 - 5x + 6 = 0$, we have $a = 1$, $b = -5$, and $c = 6$:

$$b^2 - 4ac = (-5)^2 - 4(1)(6) = 25 - 24 = 1$$

$$a + b + c = 1 - 5 + 6 = 2$$

Therefore:

$$D = \frac{1 \cdot 2^2}{1^4} = 4$$

</details>

