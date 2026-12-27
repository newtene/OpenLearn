# Adjoint of a Square Matrix

## Introduction

When you solve a single linear equation $ax = b$ with $a \neq 0$, dividing by $a$ gives $x = a^{-1}b$. In matrix algebra, we cannot divide by a matrix directly instead, we multiply by its **inverse** $A^{-1}$. The **adjoint** (also called the adjugate) of a square matrix $A$, written $\text{adj } A$, is the essential algebraic engine behind $A^{-1}$ and the matrix method for solving systems of linear equations $AX = B$.

Think of $\text{adj } A$ as a carefully arranged "cofactor partner" of $A$: when you multiply $A$ by $\text{adj } A$, all the messy off-diagonal cross-terms cancel out to zero, leaving behind a clean scalar multiple of the identity matrix, $|A| I_n$.

Before starting this lesson, make sure you are comfortable with:
- **Square matrices** of order $n$ (matrices with $n$ rows and $n$ columns).
- **Determinant** $|A|$ of a square matrix.
- **Minors and Cofactors** ($C_{ij} = (-1)^{i+j} M_{ij}$).
- **Transpose** $A^T$ (or $A'$), obtained by interchanging rows and columns.

---

## Definition of Adjoint of a Square Matrix

In plain English, the adjoint of a square matrix is built in two steps: first replace every element $a_{ij}$ with its cofactor $C_{ij}$ to form the **cofactor matrix**, and then take the **transpose** of that cofactor matrix.

Let $A = [a_{ij}]$ be a square matrix of order $n$, and let $C_{ij}$ be the cofactor of $a_{ij}$ in $A$. Then the adjoint of $A$, denoted by $\text{adj } A$, is defined as the transpose of the cofactor matrix:

$$
\text{adj } A = [C_{ij}]^T
$$

For a $3 \times 3$ matrix $A = \begin{bmatrix} a_{11} & a_{12} & a_{13} \\ a_{21} & a_{22} & a_{23} \\ a_{31} & a_{32} & a_{33} \end{bmatrix}$, we write:

$$
\text{adj } A = \begin{bmatrix} C_{11} & C_{12} & C_{13} \\ C_{21} & C_{22} & C_{23} \\ C_{31} & C_{32} & C_{33} \end{bmatrix}^T = \begin{bmatrix} C_{11} & C_{21} & C_{31} \\ C_{12} & C_{22} & C_{32} \\ C_{13} & C_{23} & C_{33} \end{bmatrix}
$$

Notice that the cofactors of the **first row** of $A$ ($C_{11}, C_{12}, C_{13}$) become the **first column** of $\text{adj } A$. Forgetting to take the transpose is the single most common error when computing an adjoint!

### Example 1: Adjoint of a $2 \times 2$ Matrix Using Cofactors

Find $\text{adj } A$ for the matrix $A = \begin{bmatrix} 1 & 2 \\ 2 & 1 \end{bmatrix}$.

**Idea / Strategy:** Compute the cofactor $C_{ij} = (-1)^{i+j} M_{ij}$ for each of the four entries to form the cofactor matrix $C$, then take its transpose $C^T$.

**Step 1: Find all four cofactors.**
- $C_{11} = (-1)^{1+1}(1) = 1$
- $C_{12} = (-1)^{1+2}(2) = -2$
- $C_{21} = (-1)^{2+1}(2) = -2$
- $C_{22} = (-1)^{2+2}(1) = 1$

**Step 2: Form the cofactor matrix $C$.**

$$
C = \begin{bmatrix} 1 & -2 \\ -2 & 1 \end{bmatrix}
$$

**Step 3: Take the transpose of $C$.**

$$
\text{adj } A = C^T = \begin{bmatrix} 1 & -2 \\ -2 & 1 \end{bmatrix}^T = \begin{bmatrix} 1 & -2 \\ -2 & 1 \end{bmatrix}
$$

*(Note: Because $A$ is symmetric, its cofactor matrix $C$ is also symmetric, so $C^T = C$.)*

### Example 2: Adjoint of a $3 \times 3$ Symmetric Matrix

If $A = \begin{bmatrix} 1 & 3 & 5 \\ 3 & 5 & 1 \\ 5 & 1 & 3 \end{bmatrix}$, find $\text{adj } A$.

**Idea / Strategy:** Compute all $9$ cofactors $C_{ij} = (-1)^{i+j} M_{ij}$ systematically row by row, form $[C_{ij}]$, and transpose it.

**Step 1: Compute cofactors of Row 1.**
- $C_{11} = +\begin{vmatrix} 5 & 1 \\ 1 & 3 \end{vmatrix} = (5)(3) - (1)(1) = 15 - 1 = 14$
- $C_{12} = -\begin{vmatrix} 3 & 1 \\ 5 & 3 \end{vmatrix} = -((3)(3) - (1)(5)) = -(9 - 5) = -4$
- $C_{13} = +\begin{vmatrix} 3 & 5 \\ 5 & 1 \end{vmatrix} = (3)(1) - (5)(5) = 3 - 25 = -22$

**Step 2: Compute cofactors of Row 2.**
- $C_{21} = -\begin{vmatrix} 3 & 5 \\ 1 & 3 \end{vmatrix} = -(9 - 5) = -4$
- $C_{22} = +\begin{vmatrix} 1 & 5 \\ 5 & 3 \end{vmatrix} = 3 - 25 = -22$
- $C_{23} = -\begin{vmatrix} 1 & 3 \\ 5 & 1 \end{vmatrix} = -(1 - 15) = 14$

**Step 3: Compute cofactors of Row 3.**
- $C_{31} = +\begin{vmatrix} 3 & 5 \\ 5 & 1 \end{vmatrix} = 3 - 25 = -22$
- $C_{32} = -\begin{vmatrix} 1 & 5 \\ 3 & 1 \end{vmatrix} = -(1 - 15) = 14$
- $C_{33} = +\begin{vmatrix} 1 & 3 \\ 3 & 5 \end{vmatrix} = 5 - 9 = -4$

**Step 4: Transpose the cofactor matrix.**

$$
\text{adj } A = \begin{bmatrix} 14 & -4 & -22 \\ -4 & -22 & 14 \\ -22 & 14 & -4 \end{bmatrix}^T = \begin{bmatrix} 14 & -4 & -22 \\ -4 & -22 & 14 \\ -22 & 14 & -4 \end{bmatrix}
$$

### Example 3: Adjoint of the $3 \times 3$ Rotation Matrix

If $A = \begin{bmatrix} \cos\alpha & -\sin\alpha & 0 \\ \sin\alpha & \cos\alpha & 0 \\ 0 & 0 & 1 \end{bmatrix}$, show that $\text{adj } A = A'$ (where $A'$ denotes $A^T$).

**Idea / Strategy:** Compute the cofactors of $A$, assemble the cofactor matrix $C$, and take $C^T$. Use the identity $\cos^2\alpha + \sin^2\alpha = 1$ for $C_{33}$.

**Step 1: Compute cofactors of Row 1.**
- $C_{11} = +\begin{vmatrix} \cos\alpha & 0 \\ 0 & 1 \end{vmatrix} = \cos\alpha$
- $C_{12} = -\begin{vmatrix} \sin\alpha & 0 \\ 0 & 1 \end{vmatrix} = -\sin\alpha$
- $C_{13} = +\begin{vmatrix} \sin\alpha & \cos\alpha \\ 0 & 0 \end{vmatrix} = 0$

**Step 2: Compute cofactors of Row 2.**
- $C_{21} = -\begin{vmatrix} -\sin\alpha & 0 \\ 0 & 1 \end{vmatrix} = -(-\sin\alpha) = \sin\alpha$
- $C_{22} = +\begin{vmatrix} \cos\alpha & 0 \\ 0 & 1 \end{vmatrix} = \cos\alpha$
- $C_{23} = -\begin{vmatrix} \cos\alpha & -\sin\alpha \\ 0 & 0 \end{vmatrix} = 0$

**Step 3: Compute cofactors of Row 3.**
- $C_{31} = +\begin{vmatrix} -\sin\alpha & 0 \\ \cos\alpha & 0 \end{vmatrix} = 0$
- $C_{32} = -\begin{vmatrix} \cos\alpha & 0 \\ \sin\alpha & 0 \end{vmatrix} = 0$
- $C_{33} = +\begin{vmatrix} \cos\alpha & -\sin\alpha \\ \sin\alpha & \cos\alpha \end{vmatrix} = \cos^2\alpha + \sin^2\alpha = 1$

**Step 4: Form $C$ and take its transpose.**

\$\$
C = \begin{bmatrix} \cos\alpha===LESSON_MD_START===
# Adjoint of a Square Matrix

## Introduction

When you solve a single linear equation $ax = b$ with $a \neq 0$, dividing by $a$ gives $x = a^{-1}b$. In matrix algebra, we cannot divide by a matrix directly instead, we multiply by its **inverse** $A^{-1}$. The **adjoint** (also called the adjugate) of a square matrix $A$, written $\text{adj } A$, is the essential algebraic engine behind $A^{-1}$ and the matrix method for solving systems of linear equations $AX = B$.

Think of $\text{adj } A$ as a carefully arranged "cofactor partner" of $A$: when you multiply $A$ by $\text{adj } A$, all the messy off-diagonal cross-terms cancel out to zero, leaving behind a clean scalar multiple of the identity matrix, $|A| I_n$.

Before starting this lesson, make sure you are comfortable with:
- **Square matrices** of order $n$ (matrices with $n$ rows and $n$ columns).
- **Determinant** $|A|$ of a square matrix.
- **Minors and Cofactors** ($C_{ij} = (-1)^{i+j} M_{ij}$).
- **Transpose** $A^T$ (or $A'$), obtained by interchanging rows and columns.

---

## Definition of Adjoint of a Square Matrix

In plain English, the adjoint of a square matrix is built in two steps: first replace every element $a_{ij}$ with its cofactor $C_{ij}$ to form the **cofactor matrix**, and then take the **transpose** of that cofactor matrix.

Let $A = [a_{ij}]$ be a square matrix of order $n$, and let $C_{ij}$ be the cofactor of $a_{ij}$ in $A$. Then the adjoint of $A$, denoted by $\text{adj } A$, is defined as:

$$
\text{adj } A = [C_{ij}]^T
$$

For a $3 \times 3$ matrix $A = \begin{bmatrix} a_{11} & a_{12} & a_{13} \\ a_{21} & a_{22} & a_{23} \\ a_{31} & a_{32} & a_{33} \end{bmatrix}$, this expands to:

$$
\text{adj } A = \begin{bmatrix} C_{11} & C_{12} & C_{13} \\ C_{21} & C_{22} & C_{23} \\ C_{31} & C_{32} & C_{33} \end{bmatrix}^T = \begin{bmatrix} C_{11} & C_{21} & C_{31} \\ C_{12} & C_{22} & C_{32} \\ C_{13} & C_{23} & C_{33} \end{bmatrix}
$$

Notice that the cofactors of the **first row** of $A$ ($C_{11}, C_{12}, C_{13}$) become the **first column** of $\text{adj } A$. Forgetting to take the transpose is the single most common error when computing an adjoint.

### Example 1: Adjoint of a $2 \times 2$ Matrix Using Cofactors

Find $\text{adj } A$ for the matrix $A = \begin{bmatrix} 1 & 2 \\ 2 & 1 \end{bmatrix}$.

**Idea / Strategy:** Compute the cofactor $C_{ij} = (-1)^{i+j} M_{ij}$ for each entry to form the cofactor matrix $C$, then take its transpose $C^T$.

**Step 1:** Compute the four cofactors:
$C_{11} = (+1)(1) = 1$, $C_{12} = (-1)(2) = -2$, $C_{21} = (-1)(2) = -2$, and $C_{22} = (+1)(1) = 1$.

**Step 2:** Form the cofactor matrix $C$ and transpose it:

$$
C = \begin{bmatrix} 1 & -2 \\ -2 & 1 \end{bmatrix} \implies \text{adj } A = C^T = \begin{bmatrix} 1 & -2 \\ -2 & 1 \end{bmatrix}
$$

Because $A$ is symmetric, its cofactor matrix is also symmetric, so $C^T = C$.

### Example 2: Adjoint of a $3 \times 3$ Symmetric Matrix

If $A = \begin{bmatrix} 1 & 3 & 5 \\ 3 & 5 & 1 \\ 5 & 1 & 3 \end{bmatrix}$, find $\text{adj } A$.

**Idea / Strategy:** Evaluate the $2 \times 2$ determinant minors with the checkerboard sign pattern $\begin{bmatrix} + & - & + \\ - & + & - \\ + & - & + \end{bmatrix}$ to build $[C_{ij}]$, then transpose.

**Step 1:** Compute each row of cofactors:
- Row 1: $C_{11} = 5(3) - 1(1) = 14$, $C_{12} = -(3(3) - 1(5)) = -4$, $C_{13} = 3(1) - 5(5) = -22$.
- Row 2: $C_{21} = -(3(3) - 5(1)) = -4$, $C_{22} = 1(3) - 5(5) = -22$, $C_{23} = -(1(1) - 3(5)) = 14$.
- Row 3: $C_{31} = 3(1) - 5(5) = -22$, $C_{32} = -(1(1) - 5(3)) = 14$, $C_{33} = 1(5) - 3(3) = -4$.

**Step 2:** Assemble $[C_{ij}]$ and take the transpose:

$$
\text{adj } A = \begin{bmatrix} 14 & -4 & -22 \\ -4 & -22 & 14 \\ -22 & 14 & -4 \end{bmatrix}^T = \begin{bmatrix} 14 & -4 & -22 \\ -4 & -22 & 14 \\ -22 & 14 & -4 \end{bmatrix}
$$

### Example 3: Adjoint of the $3 \times 3$ Rotation Matrix

If $A = \begin{bmatrix} \cos\alpha & -\sin\alpha & 0 \\ \sin\alpha & \cos\alpha & 0 \\ 0 & 0 & 1 \end{bmatrix}$, show that $\text{adj } A = A'$ (where $A'$ denotes $A^T$).

**Idea / Strategy:** Compute the cofactors of $A$, assemble the cofactor matrix $C$, and take $C^T$. Use $\cos^2\alpha + \sin^2\alpha = 1$ for the $(3,3)$ cofactor.

**Step 1:** Compute the cofactors of $A$:
- Row 1: $C_{11} = \cos\alpha(1) - 0 = \cos\alpha$, $C_{12} = -(\sin\alpha(1) - 0) = -\sin\alpha$, $C_{13} = 0$.
- Row 2: $C_{21} = -(-\sin\alpha(1) - 0) = \sin\alpha$, $C_{22} = \cos\alpha(1) - 0 = \cos\alpha$, $C_{23} = 0$.
- Row 3: $C_{31} = 0$, $C_{32} = 0$, $C_{33} = \cos^2\alpha - (-\sin^2\alpha) = \cos^2\alpha + \sin^2\alpha = 1$.

**Step 2:** Write the cofactor matrix $C$ and take its transpose:

$$
C = \begin{bmatrix} \cos\alpha & -\sin\alpha & 0 \\ \sin\alpha & \cos\alpha & 0 \\ 0 & 0 & 1 \end{bmatrix} \implies \text{adj } A = C^T = \begin{bmatrix} \cos\alpha & \sin\alpha & 0 \\ -\sin\alpha & \cos\alpha & 0 \\ 0 & 0 & 1 \end{bmatrix} = A'
$$

---

## Direct Method for a $2 \times 2$ Adjoint

For any $2 \times 2$ square matrix, we can skip writing out minors and cofactors by using a two-second shortcut: **interchange the main diagonal elements and negate (reverse the sign of) the off-diagonal elements**.

Let $A = \begin{bmatrix} p & q \\ r & s \end{bmatrix}$. Its cofactors are $C_{11} = s$, $C_{12} = -r$, $C_{21} = -q$, and $C_{22} = p$. Taking the transpose of $[C_{ij}]$ gives:

$$
\text{adj } A = \begin{bmatrix} s & -r \\ -q & p \end{bmatrix}^T = \begin{bmatrix} s & -q \\ -r & p \end{bmatrix}
$$

### Example 4: Direct Adjoint of a $2 \times 2$ Matrix

Find $\text{adj } M$ directly for $M = \begin{bmatrix} 1 & 2 \\ -2 & 2 \end{bmatrix}$.

**Idea / Strategy:** Swap the main diagonal entries ($1$ and $2$) and flip the signs of the off-diagonal entries ($2$ and $-2$).

**Step 1:** Swap diagonal entries: $1 \leftrightarrow 2$.

**Step 2:** Negate off-diagonal entries: $2 \to -2$ and $-2 \to 2$.

$$
\text{adj } M = \begin{bmatrix} 2 & -2 \\ 2 & 1 \end{bmatrix}
$$

### Example 5: Finding an Inverse via the $2 \times 2$ Direct Adjoint

If $A = \begin{bmatrix} 0 & -1 & 2 \\ 2 & -2 & 0 \end{bmatrix}$, $B = \begin{bmatrix} 0 & 1 \\ 1 & 0 \\ 1 & 1 \end{bmatrix}$, and $M = AB$, find $M^{-1}$.

**Idea / Strategy:** Multiply $A$ and $B$ to get a $2 \times 2$ matrix $M$, check $|M| \neq 0$, then use the direct $2 \times 2$ adjoint formula with $M^{-1} = \frac{\text{adj } M}{|M|}$.

**Step 1:** Compute $M = AB$:

$$
M = \begin{bmatrix} 0 & -1 & 2 \\ 2 & -2 & 0 \end{bmatrix} \begin{bmatrix} 0 & 1 \\ 1 & 0 \\ 1 & 1 \end{bmatrix} = \begin{bmatrix} 0 - 1 + 2 & 0 + 0 + 2 \\ 0 - 2 + 0 & 2 + 0 + 0 \end{bmatrix} = \begin{bmatrix} 1 & 2 \\ -2 & 2 \end{bmatrix}
$$

**Step 2:** Compute $|M|$ and verify $M$ is invertible:

$$
|M| = (1)(2) - (2)(-2) = 2 + 4 = 6 \neq 0
$$

**Step 3:** Apply the direct $2 \times 2$ adjoint and divide by $|M|$:

$$
\text{adj } M = \begin{bmatrix} 2 & -2 \\ 2 & 1 \end{bmatrix} \implies M^{-1} = \frac{1}{6} \begin{bmatrix} 2 & -2 \\ 2 & 1 \end{bmatrix} = \begin{bmatrix} 1/3 & -1/3 \\ 1/3 & 1/6 \end{bmatrix}
$$

---

## The Fundamental Theorem: $A(\text{adj } A) = (\text{adj } A)A = |A|I_n$

This theorem explains *why* the adjoint is so useful. When you multiply a matrix by its adjoint, every diagonal entry of the product is the determinant expansion along a row (or column), which equals $|A|$, while every off-diagonal entry pairs a row's elements with *another* row's cofactors, which always sums to $0$.

**Theorem:** For any square matrix $A$ of order $n$:

$$
A(\text{adj } A) = (\text{adj } A)A = |A|I_n
$$

**Proof (for $n = 3$, and identically for general $n$):**

$$
A(\text{adj } A) = \begin{bmatrix} a_{11} & a_{12} & a_{13} \\ a_{21} & a_{22} & a_{23} \\ a_{31} & a_{32} & a_{33} \end{bmatrix} \begin{bmatrix} C_{11} & C_{21} & C_{31} \\ C_{12} & C_{22} & C_{32} \\ C_{13} & C_{23} & C_{33} \end{bmatrix}
$$

The $(i, j)$-th entry of this product is $\sum_{k=1}^{3} a_{ik} C_{jk}$.
- When $i = j$ (diagonal entries): $\sum_{k=1}^{3} a_{ik} C_{ik} = |A|$.
- When $i \neq j$ (off-diagonal entries): $\sum_{k=1}^{3} a_{ik} C_{jk} = 0$ (sum of products of elements of row $i$ with cofactors of a different row $j$).

Therefore:

$$
A(\text{adj } A) = \begin{bmatrix} |A| & 0 & 0 \\ 0 & |A| & 0 \\ 0 & 0 & |A| \end{bmatrix} = |A| \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix} = |A|I_3
$$

Similarly, $(\text{adj } A)A = |A|I_n$.

**Connection to the Inverse:** If $|A| \neq 0$ (i.e., $A$ is **non-singular**), dividing both sides by $|A|$ gives $A \left(\frac{\text{adj } A}{|A|}\right) = I_n$, which yields the inverse formula:

$$
A^{-1} = \frac{\text{adj } A}{|A|} \quad (|A| \neq 0)
$$

### Example 6: Verifying the Fundamental Theorem and Finding $A^{-1}$

For $A = \begin{bmatrix} 4 & -4 & 5 \\ -2 & 3 & -3 \\ 3 & -3 & 4 \end{bmatrix}$, verify $A(\text{adj } A) = |A|I_3$ and find $A^{-1}$.

**Idea / Strategy:** Find $|A|$ and $\text{adj } A$, multiply $A(\text{adj } A)$ to confirm it equals $|A|I_3$, and divide $\text{adj } A$ by $|A|$ for $A^{-1}$.

**Step 1:** Compute $|A|$ along Row 1:

$$
|A| = 4(12 - 9) - (-4)(-8 + 9) + 5(6 - 9) = 12 + 4 - 15 = 1 \neq 0
$$

**Step 2:** Compute the cofactor matrix $[C_{ij}]$ and transpose it:
- Row 1: $C_{11} = 3$, $C_{12} = -1$, $C_{13} = -3$.
- Row 2: $C_{21} = -(-16 + 15) = 1$, $C_{22} = 16 - 15 = 1$, $C_{23} = -(-12 + 12) = 0$.
- Row 3: $C_{31} = 12 - 15 = -3$, $C_{32} = -(-12 + 10) = 2$, $C_{33} = 12 - 8 = 4$.

$$
\text{adj } A = \begin{bmatrix} 3 & -1 & -3 \\ 1 & 1 & 0 \\ -3 & 2 & 4 \end{bmatrix}^T = \begin{bmatrix} 3 & 1 & -3 \\ -1 & 1 & 2 \\ -3 & 0 & 4 \end{bmatrix}
$$

**Step 3:** Verify $A(\text{adj } A) = |A|I_3 = I_3$:

$$
\begin{bmatrix} 4 & -4 & 5 \\ -2 & 3 & -3 \\ 3 & -3 & 4 \end{bmatrix} \begin{bmatrix} 3 & 1 & -3 \\ -1 & 1 & 2 \\ -3 & 0 & 4 \end{bmatrix} = \begin{bmatrix} 12+4-15 & 4-4+0 & -12-8+20 \\ -6-3+9 & -2+3+0 & 6+6-12 \\ 9+3-12 & 3-3+0 & -9-6+16 \end{bmatrix} = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}
$$

**Step 4:** Since $|A| = 1$, we get:

$$
A^{-1} = \frac{\text{adj } A}{1} = \begin{bmatrix} 3 & 1 & -3 \\ -1 & 1 & 2 \\ -3 & 0 & 4 \end{bmatrix}
$$

### Example 7: Using Adjoint to Solve a Matrix Polynomial Equation (JEE Level)

If $A = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 1 \\ 0 & -2 & 4 \end{bmatrix}$, $I = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}$, and $A^{-1} = \frac{1}{6}(A^2 + cA + dI)$, find the values of $c$ and $d$.

**Idea / Strategy:** Compute $|A|$ and $\text{adj } A$ to get $A^{-1}$, compute $A^2$, substitute into $6A^{-1} = A^2 + cA + dI$, and compare corresponding entries.

**Step 1:** Find $|A|$ and $A^{-1}$:

$$
|A| = 1(4 - (-2)) = 6 \neq 0
$$

Computing cofactors: Row 1 gives $(6, 0, 0)$, Row 2 gives $(0, 4, 2)$, Row 3 gives $(0, -1, 1)$. Transposing gives:

$$
\text{adj } A = \begin{bmatrix} 6 & 0 & 0 \\ 0 & 4 & -1 \\ 0 & 2 & 1 \end{bmatrix} \implies A^{-1} = \frac{1}{6} \begin{bmatrix} 6 & 0 & 0 \\ 0 & 4 & -1 \\ 0 & 2 & 1 \end{bmatrix}
$$

**Step 2:** Compute $A^2$:

$$
A^2 = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 1 \\ 0 & -2 & 4 \end{bmatrix} \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 1 \\ 0 & -2 & 4 \end{bmatrix} = \begin{bmatrix} 1 & 0 & 0 \\ 0 & -1 & 5 \\ 0 & -10 & 14 \end{bmatrix}
$$

**Step 3:** Equate $6A^{-1} = A^2 + cA + dI$:

$$
\begin{bmatrix} 6 & 0 & 0 \\ 0 & 4 & -1 \\ 0 & 2 & 1 \end{bmatrix} = \begin{bmatrix} 1 & 0 & 0 \\ 0 & -1 & 5 \\ 0 & -10 & 14 \end{bmatrix} + \begin{bmatrix} c & 0 & 0 \\ 0 & c & c \\ 0 & -2c & 4c \end{bmatrix} + \begin{bmatrix} d & 0 & 0 \\ 0 & d & 0 \\ 0 & 0 & d \end{bmatrix}
$$

**Step 4:** Compare the $(2, 3)$ and $(3, 3)$ entries:
- From $(2, 3)$: $-1 = 5 + c \implies c = -6$.
- From $(3, 3)$: $1 = 14 + 4c + d \implies 1 = 14 - 24 + d \implies d = 11$.

Thus, $c = -6$ and $d = 11$.

---

## Properties of the Adjoint of a Square Matrix

Let $A$ and $B$ be square matrices of order $n$, and let $k$ be a scalar. Most JEE problems on adjoints rely on six core properties derived directly from the Fundamental Theorem $A(\text{adj } A) = |A|I_n$.

### Property 1: Determinant of Adjoint

$$
|\text{adj } A| = |A|^{n-1}
$$

**Derivation:** Take the determinant on both sides of $A(\text{adj } A) = |A|I_n$:

$$
|A(\text{adj } A)| = ||A|I_n| \implies |A| \cdot |\text{adj } A| = |A|^n |I_n| = |A|^n
$$

For $|A| \neq 0$, dividing by $|A|$ gives $|\text{adj } A| = |A|^{n-1}$ (which also holds when $|A| = 0$ for $n \ge 2$).

### Property 2: Adjoint of Adjoint

$$
\text{adj}(\text{adj } A) = |A|^{n-2} A \quad (|A| \neq 0)
$$

**Derivation:** Replace $A$ by $\text{adj } A$ in the Fundamental Theorem:

$$
(\text{adj } A)\,\text{adj}(\text{adj } A) = |\text{adj } A| I_n = |A|^{n-1} I_n
$$

Pre-multiplying both sides by $A$ (with $|A| \neq 0$):

$$
A(\text{adj } A)\,\text{adj}(\text{adj } A) = A |A|^{n-1} I_n \implies |A|I_n\,\text{adj}(\text{adj } A) = |A|^{n-1} A
$$

Dividing by $|A| \neq 0$ gives $\text{adj}(\text{adj } A) = |A|^{n-2} A$.

### Property 3: Determinant of $\text{adj}(\text{adj } A)$

$$
|\text{adj}(\text{adj } A)| = |A|^{(n-1)^2} \quad (|A| \neq 0)
$$

**Derivation:** Apply Property 1 twice:

$$
|\text{adj}(\text{adj } A)| = |\text{adj } A|^{n-1} = \left(|A|^{n-1}\right)^{n-1} = |A|^{(n-1)^2}
$$

### Property 4: Reversal Law for Product

$$
\text{adj}(AB) = (\text{adj } B)(\text{adj } A)
$$

**Derivation:** For invertible $A$ and $B$, $(AB)(\text{adj}(AB)) = |AB|I_n = |A||B|I_n$. Meanwhile:

$$
(AB)(\text{adj } B)(\text{adj } A) = A(B\,\text{adj } B)(\text{adj } A) = A(|B|I_n)(\text{adj } A) = |B|(A\,\text{adj } A) = |A||B|I_n
$$

Pre-multiplying by $(AB)^{-1}$ gives $\text{adj}(AB) = (\text{adj } B)(\text{adj } A)$.

### Property 5: Adjoint of a Scalar Multiple

$$
\text{adj}(kA) = k^{n-1} \text{adj } A
$$

**Derivation:** Using the Fundamental Theorem on $kA$, $(kA)\,\text{adj}(kA) = |kA|I_n = k^n |A| I_n = k^n A(\text{adj } A)$. Pre-multiplying by $A^{-1}$ (for $|A| \neq 0$) and dividing by $k \neq 0$ gives $\text{adj}(kA) = k^{n-1} \text{adj } A$.

### Property 6: Adjoint of a Transpose

$$
\text{adj}(A^T) = (\text{adj } A)^T
$$

**Derivation:** Taking the transpose of $A(\text{adj } A) = |A|I_n$ gives $(\text{adj } A)^T A^T = |A|I_n = |A^T|I_n$. Comparing with $(\text{adj } A^T) A^T = |A^T|I_n$ (for $|A| \neq 0$) yields $\text{adj}(A^T) = (\text{adj } A)^T$.

### Example 8: Evaluating $|\text{adj}(\text{adj } A)|$ for Order $3$

If $A$ is a non-singular square matrix of order $3$, evaluate $|\text{adj}(\text{adj } A)|$ in terms of $|A|$.

**Idea / Strategy:** Apply $|\text{adj } X| = |X|^{n-1}$ with $n = 3$ twice, or use $|A|^{(n-1)^2}$ directly.

**Step 1:** Since $A$ has order $n = 3$, $|\text{adj } A| = |A|^{3-1} = |A|^2$.

**Step 2:** Apply the same property to $\text{adj } A$ (which is also a $3 \times 3$ matrix):

$$
|\text{adj}(\text{adj } A)| = |\text{adj } A|^{3-1} = (|A|^2)^2 = |A|^4
$$

*(Checking with Property 3: $|A|^{(3-1)^2} = |A|^4$.)*

### Example 9: Proving $\text{adj}(kA) = k^{n-1} \text{adj } A$

If $A$ is a non-singular square matrix of order $n \times n$ and $k \neq 0$ is a scalar, prove that $\text{adj}(kA) = k^{n-1} \text{adj } A$.

**Idea / Strategy:** Apply the Fundamental Theorem to the matrix $kA$, factor $k^n$ out of $|kA|$, replace $|A|I_n$ by $A\,\text{adj } A$, and cancel $A$.

**Step 1:** By the Fundamental Theorem applied to $kA$:

$$
(kA)\,\text{adj}(kA) = |kA|I_n
$$

**Step 2:** Since $A$ has order $n$, $|kA| = k^n |A|$:

$$
kA\,\text{adj}(kA) = k^n |A| I_n
$$

**Step 3:** Substitute $|A|I_n = A(\text{adj } A)$:

$$
kA\,\text{adj}(kA) = k^n A(\text{adj } A)
$$

**Step 4:** Since $|A| \neq 0$, pre-multiply by $A^{-1}$ and divide by $k \neq 0$:

$$
\text{adj}(kA) = k^{n-1} \text{adj } A
$$

### Example 10: Proving $\text{adj}(\text{adj } A) = |A|^{n-2} A$ for Order $n$

If $A$ is a non-singular square matrix of order $n$, prove that $\text{adj}(\text{adj } A) = |A|^{n-2} A$.

**Idea / Strategy:** Start from $X(\text{adj } X) = |X|I_n$ with $X = \text{adj } A$, then pre-multiply by $A$ to collapse $A(\text{adj } A)$ into $|A|I_n$.

**Step 1:** We know $A(\text{adj } A) = |A|I_n$ and $|\text{adj } A| = |A|^{n-1}$. Applying the Fundamental Theorem to $\text{adj } A$:

$$
(\text{adj } A)\,\text{adj}(\text{adj } A) = |\text{adj } A|I_n = |A|^{n-1}I_n
$$

**Step 2:** Pre-multiply both sides by $A$:

$$
A(\text{adj } A)\,\text{adj}(\text{adj } A) = A |A|^{n-1} I_n
$$

**Step 3:** Replace $A(\text{adj } A)$ with $|A|I_n$:

$$
|A| I_n\,\text{adj}(\text{adj } A) = |A|^{n-1} A
$$

**Step 4:** Since $|A| \neq 0$, divide both sides by $|A|$:

$$
\text{adj}(\text{adj } A) = |A|^{n-2} A
$$

### Example 11: Computing $\text{adj}(\text{adj } A)$ for a Lower Triangular Matrix (JEE Level)

If $A = \begin{bmatrix} 2 & 0 & 0 \\ 2 & 2 & 0 \\ 2 & 2 & 2 \end{bmatrix}$, find $\text{adj}(\text{adj } A)$.

**Idea / Strategy:** Instead of computing cofactors twice, use $\text{adj}(\text{adj } A) = |A|^{n-2} A$. Since $A$ is lower triangular, $|A|$ is simply the product of its diagonal entries.

**Step 1:** Compute $|A|$:

$$
|A| = \begin{vmatrix} 2 & 0 & 0 \\ 2 & 2 & 0 \\ 2 & 2 & 2 \end{vmatrix} = 2 \times 2 \times 2 = 8 \neq 0
$$

**Step 2:** Apply $\text{adj}(\text{adj } A) = |A|^{n-2} A$ with $n = 3$:

$$
\text{adj}(\text{adj } A) = |A|^{3-2} A = 8^1 A = 8 \begin{bmatrix} 2 & 0 & 0 \\ 2 & 2 & 0 \\ 2 & 2 & 2 \end{bmatrix} = 16 \begin{bmatrix} 1 & 0 & 0 \\ 1 & 1 & 0 \\ 1 & 1 & 1 \end{bmatrix}
$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
|---|---|---|
| Definition of Adjoint | $\text{adj } A = [C_{ij}]^T$ | $A$ is a square matrix of order $n$ |
| Direct $2 \times 2$ Adjoint | $\text{adj}\begin{bmatrix} p & q \\ r & s \end{bmatrix} = \begin{bmatrix} s & -q \\ -r & p \end{bmatrix}$ | $A$ is of order $2 \times 2$ |
| Fundamental Theorem | $A(\text{adj } A) = (\text{adj } A)A = |A|I_n$ | Any square matrix $A$ of order $n$ |
| Inverse via Adjoint | $A^{-1} = \dfrac{\text{adj } A}{|A|}$ | $\|A\| \neq 0$ (non-singular) |
| Determinant of Adjoint | $\|\text{adj } A\| = \|A\|^{n-1}$ | Square matrix $A$ of order $n$ |
| Adjoint of Adjoint | $\text{adj}(\text{adj } A) = \|A\|^{n-2} A$ | $\|A\| \neq 0$, order $n \ge 2$ |
| Determinant of $\text{adj}(\text{adj } A)$ | $\|\text{adj}(\text{adj } A)\| = \|A\|^{(n-1)^2}$ | $\|A\| \neq 0$, order $n$ |
| Reversal Law | $\text{adj}(AB) = (\text{adj } B)(\text{adj } A)$ | $A, B$ square matrices of order $n$ |
| Scalar Multiple | $\text{adj}(kA) = k^{n-1} \text{adj } A$ | $k$ is a scalar, order $n$ |
| Transpose | $\text{adj}(A^T) = (\text{adj } A)^T$ | Square matrix $A$ of order $n$ |

---

## Common Mistakes and JEE Traps

1. **Forgetting to Transpose the Cofactor Matrix**
   - **Wrong:** Writing $\text{adj } A = [C_{ij}]$.
   - **Right:** $\text{adj } A = [C_{ij}]^T$. Always transpose the cofactor matrix so row cofactors become columns.

2. **Wrong Order in $\text{adj}(AB)$**
   - **Wrong:** $\text{adj}(AB) = (\text{adj } A)(\text{adj } B)$.
   - **Right:** $\text{adj}(AB) = (\text{adj } B)(\text{adj } A)$. Like transpose and inverse, adjoint obeys the **reversal law**.

3. **Pulling $k$ Out Linearly from $\text{adj}(kA)$**
   - **Wrong:** $\text{adj}(kA) = k\,\text{adj } A$ or $k^n\,\text{adj } A$.
   - **Right:** $\text{adj}(kA) = k^{n-1}\,\text{adj } A$, because each cofactor is an $(n-1) \times (n-1)$ determinant, contributing $k^{n-1}$.

4. **Using $n$ Instead of $n-1$ in $|\text{adj } A|$**
   - **Wrong:** $|\text{adj } A| = |A|^n$.
   - **Right:** $|\text{adj } A| = |A|^{n-1}$ (so for a $3 \times 3$ matrix, $|\text{adj } A| = |A|^2$ and $|\text{adj}(\text{adj } A)| = |A|^4$).

---

## Quick Check (Try It Yourself)

**Question 1:** Find $\text{adj } A$ for $A = \begin{bmatrix} 3 & -5 \\ 1 & 2 \end{bmatrix}$.

<details>
<summary>Show Answer & Explanation</summary>

Using the direct $2 \times 2$ method, interchange the diagonal elements ($3 \leftrightarrow 2$) and negate the off-diagonal elements ($-5 \to 5$ and $1 \to -1$):

$$
\text{adj } A = \begin{bmatrix} 2 & 5 \\ -1 & 3 \end{bmatrix}
$$

</details>

**Question 2:** If $A$ is a square matrix of order $3$ with $|A| = 5$, find the value of $|\text{adj}(2A)|$.

<details>
<summary>Show Answer & Explanation</summary>

First use $\text{adj}(kA) = k^{n-1} \text{adj } A$ with $k = 2$ and $n = 3$:

$$
\text{adj}(2A) = 2^{3-1} \text{adj } A = 4\,\text{adj } A
$$

Now take the determinant, remembering that $|cB| = c^n |B|$ for a $3 \times 3$ matrix:

$$
|\text{adj}(2A)| = |4\,\text{adj } A| = 4^3 |\text{adj } A| = 64 |A|^{3-1} = 64 \times 5^2 = 64 \times 25 = 1600
$$

</details>

**Question 3:** If $A$ is a non-singular matrix of order $3$ such that $\text{adj}(\text{adj } A) = 12A$, find $|A|$.

<details>
<summary>Show Answer & Explanation</summary>

For a non-singular matrix of order $n = 3$:

$$
\text{adj}(\text{adj } A) = |A|^{3-2} A = |A| A
$$

Comparing $|A|A = 12A$ (and since $A \neq O$ as $|A| \neq 0$), we get $|A| = 12$.

</details>

