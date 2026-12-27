# Definition, Order, Trace, and Special Types of Matrices

## Introduction

Whenever you organize exam scores of $m$ students across $n$ subjects in a spreadsheet, or store the coefficients of a system of linear equations, you are working with a rectangular grid of numbers. In mathematics, this structured grid is called a **matrix**. For JEE Mathematics, matrices are not just a notation tool they form the algebraic backbone for solving linear systems, geometric transformations, and determinant problems.

In this lesson, you will learn how matrices are defined and indexed, how to classify them by shape and internal structure, how to compute the trace of a square matrix, and how to count the minimum number of zeros forced by triangular and diagonal structures.

**Prerequisites:** Comfort with real and complex numbers, basic algebra, and summation notation ($\sum_{i=1}^{n}$).

---

## Definition and Order of a Matrix

A **matrix** is a rectangular array of $mn$ numbers (which may be **real or complex**) arranged in $m$ horizontal lines (called **rows**) and $n$ vertical lines (called **columns**). Such a matrix is said to be of **order** $m$ by $n$, written as an $m \times n$ matrix.

![Generic m by n matrix with m rows labelled along the left and n columns labelled along the top](assets/matrix-labelled-mxn.webp)
*Figure: An m x n matrix showing row indices 1 to m along the left side and column indices 1 to n along the top.*

The array is enclosed by square brackets $[ \ ]$, round parentheses $( \ )$, or double vertical bars $\| \ \|$. In standard form, an $m \times n$ matrix $A$ is written as:

$$
A = \begin{bmatrix} a_{11} & a_{12} & a_{13} & \dots & a_{1n} \\ a_{21} & a_{22} & a_{23} & \dots & a_{2n} \\ \vdots & \vdots & \vdots & \ddots & \vdots \\ a_{m1} & a_{m2} & a_{m3} & \dots & a_{mn} \end{bmatrix}
$$

In compact form, this matrix is written as:

$$
A = [a_{ij}]_{m \times n}
$$

Here, the numbers $a_{11}, a_{12}, \dots, a_{mn}$ are the **elements** (or entries) of the matrix $A$. The entry $a_{ij}$ lies in the **$i$-th row** and **$j$-th column** ($1 \le i \le m$, $1 \le j \le n$) and is called the **$(i, j)$-th element** of $A$.

**Key rule for indexing:** Always read **row first, column second** ($i$ before $j$), just as in the order $m \times n$ (rows $\times$ columns).

For example, consider:

$$
A = \begin{bmatrix} 1 & 2 & 3 \\ 0 & -1 & 9 \end{bmatrix}
$$

This matrix has $2$ rows and $3$ columns, so its order is $2 \times 3$, and it has $2 \times 3 = 6$ elements: $a_{11} = 1$, $a_{12} = 2$, $a_{13} = 3$, $a_{21} = 0$, $a_{22} = -1$, and $a_{23} = 9$.

### Example 1: Reading Order, Element Count, and Specific Entries of a Matrix

In the matrix

$$
A = \begin{bmatrix} 2 & 5 & 19 & 0 \\ 1 & 2 & 0 & 1 \\ 2 & 7 & \sqrt{3} & 5 \end{bmatrix}
$$

find:
1. The order of the matrix.
2. The total number of elements.
3. The elements $a_{13}, a_{21}, a_{33}, a_{24}, a_{23}$.

**Idea / Strategy:** Count the horizontal rows ($m$) and vertical columns ($n$) to get the order $m \times n$ and element count $mn$. For each $a_{ij}$, locate row $i$ from the top and column $j$ from the left.

**Step 1:** Count rows and columns.
- Number of horizontal lines (rows), $m = 3$.
- Number of vertical lines (columns), $n = 4$.
- Therefore, the order of $A$ is $3 \times 4$.

**Step 2:** Compute the total number of elements.

$$
\text{Number of elements} = m \times n = 3 \times 4 = 12
$$

**Step 3:** Read each requested entry $a_{ij}$ (row $i$, column $j$):
- $a_{13}$ (row 1, column 3) $= 19$
- $a_{21}$ (row 2, column 1) $= 1$
- $a_{33}$ (row 3, column 3) $= \sqrt{3}$
- $a_{24}$ (row 2, column 4) $= 1$
- $a_{23}$ (row 2, column 3) $= 0$

### Example 2: Constructing a Matrix from an Index Formula

Construct a $2 \times 3$ matrix $A = [a_{ij}]_{2 \times 3}$ whose elements are given by $a_{ij} = 2i - j$.

**Idea / Strategy:** Write out the general $2 \times 3$ index template first, then substitute $i \in \{1, 2\}$ and $j \in \{1, 2, 3\}$ into $a_{ij} = 2i - j$ to compute each entry without mixing up row and column indices.

**Step 1:** Write the general $2 \times 3$ matrix template:

$$
A = \begin{bmatrix} a_{11} & a_{12} & a_{13} \\ a_{21} & a_{22} & a_{23} \end{bmatrix}
$$

**Step 2:** Evaluate Row 1 ($i = 1$):
- $a_{11} = 2(1) - 1 = 1$
- $a_{12} = 2(1) - 2 = 0$
- $a_{13} = 2(1) - 3 = -1$

**Step 3:** Evaluate Row 2 ($i = 2$):
- $a_{21} = 2(2) - 1 = 3$
- $a_{22} = 2(2) - 2 = 2$
- $a_{23} = 2(2) - 3 = 1$

**Step 4:** Assemble the matrix:

$$
A = \begin{bmatrix} 1 & 0 & -1 \\ 3 & 2 & 1 \end{bmatrix}
$$

---

## Special Types of Matrices and Conjugate Elements

Depending on the relationship between the number of rows $m$, the number of columns $n$, and the values of the entries $a_{ij}$, matrices are classified into several fundamental types:

1. **Row Matrix (Row Vector):** A matrix having **exactly one row** ($m = 1$), of order $1 \times n$:

$$
A = \begin{bmatrix} a_{11} & a_{12} & \dots & a_{1n} \end{bmatrix}
$$

2. **Column Matrix (Column Vector):** A matrix having **exactly one column** ($n = 1$), of order $m \times 1$:

$$
A = \begin{bmatrix} a_{11} \\ a_{21} \\ \vdots \\ a_{m1} \end{bmatrix}
$$

3. **Zero or Null Matrix ($O_{m \times n}$):** An $m \times n$ matrix in which **every entry is zero** ($a_{ij} = 0$ for all $i, j$). For example:

$$
A = \begin{bmatrix} 0 & 0 \\ 0 & 0 \\ 0 & 0 \end{bmatrix} \quad (3 \times 2 \text{ null matrix}), \qquad B = \begin{bmatrix} 0 & 0 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix} \quad (3 \times 3 \text{ null matrix})
$$

4. **Horizontal Matrix:** A matrix of order $m \times n$ where the number of columns exceeds the number of rows ($n > m$). For example:

$$
\begin{bmatrix} 1 & 2 & 3 & 4 \\ 2 & 5 & 1 & 1 \end{bmatrix} \quad (\text{order } 2 \times 4, \text{ so } n = 4 > m = 2)
$$

5. **Vertical Matrix:** A matrix of order $m \times n$ where the number of rows exceeds the number of columns ($m > n$). For example:

$$
\begin{bmatrix} 2 & 5 \\ 1 & 1 \\ 3 & 6 \\ 2 & 4 \end{bmatrix} \quad (\text{order } 4 \times 2, \text{ so } m = 4 > n = 2)
$$

6. **Square Matrix:** A matrix in which the number of rows equals the number of columns ($m = n$). If $m = n$, we say it is a **square matrix of order $n$**.

**Conjugate Elements:** In a matrix $A = [a_{ij}]$, the pair of elements $a_{ij}$ and $a_{ji}$ (obtained by swapping the row and column indices) are called **conjugate elements**. Note that in a square matrix, conjugate elements are mirror images of each other across the principal diagonal (for example, $a_{12}$ and $a_{21}$), while diagonal elements $a_{ii}$ are their own conjugates.

| Matrix Type | Condition on $m, n$ or Entries | Example Order |
|---|---|---|
| Row Matrix | $m = 1$ | $1 \times 4$ |
| Column Matrix | $n = 1$ | $3 \times 1$ |
| Zero / Null Matrix | $a_{ij} = 0$ for all $i, j$ | $3 \times 2$, $3 \times 3$ |
| Horizontal Matrix | $n > m$ | $2 \times 4$ |
| Vertical Matrix | $m > n$ | $4 \times 2$ |
| Square Matrix | $m = n$ | $n \times n$ (order $n$) |

### Example 3: Condition for a Square Matrix

$A = [a_{ij}]_{m \times n}$ is a square matrix, if:
(A) $m < n$
(B) $m > n$
(C) $m = n$
(D) None of these

**Idea / Strategy:** Compare the defining condition for a square matrix against each inequality between $m$ (rows) and $n$ (columns).

**Step 1:** Recall the shape conditions for an $m \times n$ matrix:
- If $m < n$ (i.e., $n > m$), the matrix is horizontal.
- If $m > n$, the matrix is vertical.
- If $m = n$, the number of rows equals the number of columns, which defines a square matrix.

**Step 2:** Match with the given options. Option **(C)** states $m = n$.

### Example 4: Classifying Matrices and Identifying Conjugate Elements

Consider the matrix

$$
P = \begin{bmatrix} 3 & -2 & 7 \\ 5 & 0 & -4 \\ 1 & 8 & 6 \end{bmatrix}
$$

1. Classify $P$ as horizontal, vertical, or square, and state its order.
2. List all pairs of distinct conjugate elements in $P$.

**Idea / Strategy:** Check whether $m = n$ to classify the matrix, then pair each off-diagonal entry $a_{ij}$ ($i < j$) with its swapped counterpart $a_{ji}$.

**Step 1:** Count rows and columns.
$P$ has $3$ rows and $3$ columns ($m = n = 3$). Therefore, $P$ is a **square matrix of order $3$**.

**Step 2:** Identify conjugate pairs $(a_{ij}, a_{ji})$ for $i < j$:
- $a_{12} = -2$ and $a_{21} = 5$ form a conjugate pair.
- $a_{13} = 7$ and $a_{31} = 1$ form a conjugate pair.
- $a_{23} = -4$ and $a_{32} = 8$ form a conjugate pair.

---

## Trace of a Square Matrix and Its Properties

For a **square matrix** $A = [a_{ij}]_{n \times n}$, the elements $a_{11}, a_{22}, \dots, a_{nn}$ (where the row index equals the column index, $i = j$) form the **principal diagonal** (or main diagonal).

The **trace** of $A$, denoted by $\operatorname{tr}(A)$, is defined as the sum of all elements lying along the principal diagonal:

$$
\operatorname{tr}(A) = \sum_{i=1}^{n} a_{ii} = a_{11} + a_{22} + \dots + a_{nn}
$$

**Domain check:** The trace is defined **only for square matrices**. A non-square matrix ($m \neq n$) does not have a trace.

### Properties of Trace

Let $A = [a_{ij}]_{n \times n}$ and $B = [b_{ij}]_{n \times n}$ be two square matrices of the same order $n$, and let $\lambda$ be any scalar.

**Property 1: Scalar Multiple**

$$
\operatorname{tr}(\lambda A) = \lambda \operatorname{tr}(A)
$$

*Proof:* Multiplying $A$ by $\lambda$ multiplies every entry by $\lambda$, so the $(i, i)$-th entry of $\lambda A$ is $\lambda a_{ii}$. Summing along the principal diagonal gives:

$$
\operatorname{tr}(\lambda A) = \sum_{i=1}^{n} (\lambda a_{ii}) = \lambda \sum_{i=1}^{n} a_{ii} = \lambda \operatorname{tr}(A)
$$

**Property 2: Sum of Matrices**

$$
\operatorname{tr}(A + B) = \operatorname{tr}(A) + \operatorname{tr}(B)
$$

*Proof:* The $(i, i)$-th entry of $A + B$ is $a_{ii} + b_{ii}$. Summing along the principal diagonal gives:

$$
\operatorname{tr}(A + B) = \sum_{i=1}^{n} (a_{ii} + b_{ii}) = \sum_{i=1}^{n} a_{ii} + \sum_{i=1}^{n} b_{ii} = \operatorname{tr}(A) + \operatorname{tr}(B)
$$

### Example 5: Computing the Trace of a Linear Combination

Let $A = \begin{bmatrix} 2 & -1 & 4 \\ 0 & 5 & 3 \\ 7 & -2 & -1 \end{bmatrix}$ and $B = \begin{bmatrix} -3 & 2 & 1 \\ 4 & 1 & 0 \\ 2 & 6 & 8 \end{bmatrix}$. Find $\operatorname{tr}(3A - 2B)$.

**Idea / Strategy:** Instead of computing the entire $3 \times 3$ matrix $3A - 2B$, use the linearity properties $\operatorname{tr}(A + B) = \operatorname{tr}(A) + \operatorname{tr}(B)$ and $\operatorname{tr}(\lambda A) = \lambda \operatorname{tr}(A)$ directly on $\operatorname{tr}(A)$ and $\operatorname{tr}(B)$.

**Step 1:** Compute $\operatorname{tr}(A)$ by summing its principal diagonal entries:

$$
\operatorname{tr}(A) = a_{11} + a_{22} + a_{33} = 2 + 5 + (-1) = 6
$$

**Step 2:** Compute $\operatorname{tr}(B)$ by summing its principal diagonal entries:

$$
\operatorname{tr}(B) = b_{11} + b_{22} + b_{33} = -3 + 1 + 8 = 6
$$

**Step 3:** Apply the trace properties to $3A - 2B = 3A + (-2)B$:

$$
\operatorname{tr}(3A - 2B) = \operatorname{tr}(3A) + \operatorname{tr}(-2B) = 3\operatorname{tr}(A) - 2\operatorname{tr}(B)
$$

**Step 4:** Substitute $\operatorname{tr}(A) = 6$ and $\operatorname{tr}(B) = 6$:

$$
\operatorname{tr}(3A - 2B) = 3(6) - 2(6) = 18 - 12 = 6
$$

### Example 6: Finding an Unknown Diagonal Entry Using Trace Properties

Let $A = [a_{ij}]_{3 \times 3}$ and $B = [b_{ij}]_{3 \times 3}$ be two square matrices such that $\operatorname{tr}(A) = 5$ and $\operatorname{tr}(2A + 3B) = 25$. If $b_{11} = 2$ and $b_{22} = -1$, find $b_{33}$.

**Idea / Strategy:** Use $\operatorname{tr}(2A + 3B) = 2\operatorname{tr}(A) + 3\operatorname{tr}(B)$ to solve for $\operatorname{tr}(B)$, then use $\operatorname{tr}(B) = b_{11} + b_{22} + b_{33}$ to isolate $b_{33}$.

**Step 1:** Expand $\operatorname{tr}(2A + 3B)$ using linearity:

$$
\operatorname{tr}(2A + 3B) = 2\operatorname{tr}(A) + 3\operatorname{tr}(B)
$$

**Step 2:** Substitute $\operatorname{tr}(A) = 5$ and $\operatorname{tr}(2A + 3B) = 25$:

$$
25 = 2(5) + 3\operatorname{tr}(B)
$$

$$
25 = 10 + 3\operatorname{tr}(B)
$$

$$
3\operatorname{tr}(B) = 15 \implies \operatorname{tr}(B) = 5
$$

**Step 3:** Express $\operatorname{tr}(B)$ in terms of its diagonal elements:

$$
\operatorname{tr}(B) = b_{11} + b_{22} + b_{33} = 5
$$

**Step 4:** Substitute $b_{11} = 2$ and $b_{22} = -1$:

$$
2 + (-1) + b_{33} = 5
$$

$$
1 + b_{33} = 5 \implies b_{33} = 4
$$

---

## Special Types of Square Matrices and Minimum Zero Counts

Within square matrices ($m = n$), several important sub-families arise by requiring specific regions of the matrix to be zero.

### 1. Triangular Matrices

- **Upper Triangular Matrix:** A square matrix $A = [a_{ij}]_{n \times n}$ in which all elements **below** the principal diagonal are zero:

$$
a_{ij} = 0 \quad \text{for all } i > j
$$

For example:

$$
A = \begin{bmatrix} 1 & 3 & -2 \\ 0 & 2 & 4 \\ 0 & 0 & 5 \end{bmatrix}
$$

- **Lower Triangular Matrix:** A square matrix $B = [b_{ij}]_{n \times n}$ in which all elements **above** the principal diagonal are zero:

$$
b_{ij} = 0 \quad \text{for all } i < j
$$

For example:

$$
B = \begin{bmatrix} 1 & 0 & 0 \\ 2 & -3 & 0 \\ 4 & 3 & 3 \end{bmatrix}
$$

### 2. Diagonal Matrix

A square matrix $A = [a_{ij}]_{n \times n}$ is called a **diagonal matrix** if all its **off-diagonal elements are zero**:

$$
a_{ij} = 0 \quad \text{for all } i \neq j
$$

It is compactly denoted as:

$$
A = \operatorname{diag}(a_{11}, a_{22}, \dots, a_{nn})
$$

Notice that a diagonal matrix is simultaneously **both upper triangular and lower triangular**.

### 3. Scalar Matrix

A diagonal matrix in which **all principal diagonal elements are equal** to the same scalar $a$ ($a_{11} = a_{22} = \dots = a_{nn} = a$) is called a **scalar matrix**. For order $3$:

$$
\begin{bmatrix} a & 0 & 0 \\ 0 & a & 0 \\ 0 & 0 & a \end{bmatrix}
$$

### 4. Unit or Identity Matrix

A scalar matrix in which **every principal diagonal element is $1$** is called a **unit matrix** or **identity matrix** (denoted $I$ or $I_n$):

$$
a_{ij} = \begin{cases} 1 & \text{if } i = j \\ 0 & \text{if } i \neq j \end{cases}
$$

For order $3$, $a_{11} = a_{22} = a_{33} = 1$:

$$
I_3 = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}
$$

```mermaid
flowchart TD
    A["Square Matrix (m = n)"] --> B["Upper Triangular (a_ij = 0 for i > j)"]
    A --> C["Lower Triangular (a_ij = 0 for i < j)"]
    B --> D["Diagonal Matrix (a_ij = 0 for i != j)"]
    C --> D
    D --> E["Scalar Matrix (a_11 = a_22 = ... = a_nn = a)"]
    E --> F["Identity / Unit Matrix (a = 1)"]
```

### Minimum Number of Zeros (Derivation)

Consider a square matrix of order $n$:
- Total number of elements $= n^2$.
- Number of elements on the principal diagonal $= n$.
- Number of off-diagonal elements $= n^2 - n = n(n - 1)$.

By symmetry across the principal diagonal, half of the off-diagonal elements lie strictly above the diagonal ($i < j$) and half lie strictly below ($i > j$):

$$
\text{Elements below diagonal} = \text{Elements above diagonal} = \frac{n(n - 1)}{2}
$$

1. **Triangular Matrix of order $n$:** At least all $\frac{n(n - 1)}{2}$ elements on one side of the principal diagonal must be zero (some diagonal or remaining elements could also be zero). Therefore:

$$
\text{Minimum number of zeros in a triangular matrix of order } n = \frac{n(n - 1)}{2}
$$

2. **Diagonal Matrix of order $n$:** All $n(n - 1)$ off-diagonal elements must be zero (and diagonal elements may also be zero). Therefore:

$$
\text{Minimum number of zeros in a diagonal matrix of order } n = n(n - 1)
$$

### Example 7: Relationship Between Identity, Scalar, and Diagonal Matrices

Choose the correct answer:
(A) Every identity matrix is a scalar matrix
(B) Every scalar matrix is an identity matrix
(C) Every diagonal matrix is an identity matrix
(D) A square matrix whose each element is $1$ is an identity matrix

**Idea / Strategy:** Check the hierarchy of square matrices: Identity $\subset$ Scalar $\subset$ Diagonal. An inner set is always a subset of an outer set, not the other way around.

**Step 1:** Test each statement:
- **(A)** An identity matrix has $a_{ij} = 0$ for $i \neq j$ and $a_{11} = a_{22} = \dots = a_{nn} = 1$. Since all diagonal entries are equal (to $1$), it satisfies the definition of a scalar matrix with $a = 1$. **True.**
- **(B)** A scalar matrix with $a = 5$ has diagonal entries $5 \neq 1$, so it is not an identity matrix. **False.**
- **(C)** $\operatorname{diag}(1, 2, 3)$ is a diagonal matrix with unequal diagonal entries, so it is not an identity matrix. **False.**
- **(D)** If every element is $1$, off-diagonal elements are $1 \neq 0$, so it is not even a diagonal matrix. **False.**

**Answer:** **(A)**

### Example 8: Minimum Number of Zeros in Triangular and Diagonal Matrices

Find the minimum number of zeros in:
1. A triangular matrix of order $5$.
2. A diagonal matrix of order $4$.
3. Can a $3 \times 3$ diagonal matrix have $8$ zeros? Explain why or why not.

**Idea / Strategy:** Apply $\frac{n(n - 1)}{2}$ for a triangular matrix and $n(n - 1)$ for a diagonal matrix, remembering that these formulas give the *minimum* (forced) zeros, not the *maximum*.

**Step 1:** For a triangular matrix of order $n = 5$:

$$
\text{Minimum number of zeros} = \frac{5(5 - 1)}{2} = \frac{5 \times 4}{2} = 10
$$

**Step 2:** For a diagonal matrix of order $n = 4$:

$$
\text{Minimum number of zeros} = 4(4 - 1) = 4 \times 3 = 12
$$

**Step 3:** For a $3 \times 3$ diagonal matrix ($n = 3$), the minimum number of zeros is $3(3 - 1) = 6$ (the $6$ off-diagonal entries must be $0$). The $3$ diagonal entries can be any numbers including $0$. For example, $\operatorname{diag}(7, 0, 0)$ is a valid $3 \times 3$ diagonal matrix and has $6 + 2 = 8$ zeros. So **yes**, a $3 \times 3$ diagonal matrix can have $8$ zeros (any count from $6$ up to $9$ is possible).

---

## Quick Formula Summary

| Concept | Formula / Condition | Domain / Notes |
|---|---|---|
| Matrix Notation & Order | $A = [a_{ij}]_{m \times n}$, total elements $= mn$ | $m$ rows, $n$ columns; real or complex entries |
| Row / Column Matrix | Row: $m = 1$; Column: $n = 1$ | Orders $1 \times n$ and $m \times 1$ |
| Horizontal / Vertical Matrix | Horizontal: $n > m$; Vertical: $m > n$ | Non-square rectangular matrices |
| Square Matrix | $m = n$ | Called a square matrix of order $n$ |
| Conjugate Elements | Pair $(a_{ij}, a_{ji})$ | Swapping row and column indices |
| Trace of a Matrix | $\operatorname{tr}(A) = \sum_{i=1}^{n} a_{ii}$ | Defined only for square matrices |
| Trace Linearity | $\operatorname{tr}(\lambda A) = \lambda \operatorname{tr}(A)$, $\operatorname{tr}(A + B) = \operatorname{tr}(A) + \operatorname{tr}(B)$ | $A, B$ square of same order $n$; $\lambda$ scalar |
| Upper / Lower Triangular | Upper: $a_{ij} = 0$ ($\forall i > j$); Lower: $a_{ij} = 0$ ($\forall i < j$) | Square matrix of order $n$ |
| Diagonal Matrix | $A = \operatorname{diag}(a_{11}, \dots, a_{nn})$, $a_{ij} = 0$ ($i \neq j$) | Both upper and lower triangular |
| Scalar / Identity Matrix | Scalar: $a_{ii} = a$; Identity: $a_{ii} = 1$, $a_{ij} = 0$ ($i \neq j$) | Identity is a scalar matrix with $a = 1$ |
| Minimum Zeros (Triangular) | $\frac{n(n - 1)}{2}$ | Square matrix of order $n$ |
| Minimum Zeros (Diagonal) | $n(n - 1)$ | Square matrix of order $n$ |

---

## Common Mistakes and JEE Traps

1. **Swapping Row and Column Indices ($a_{ij}$ vs. $a_{ji}$):**
   - **Wrong:** Reading $a_{23}$ as column $2$, row $3$.
   - **Right:** The first index is always the row and the second is always the column, so $a_{23}$ is in row $2$, column $3$.

2. **Reversing the Scalar vs. Identity Implication:**
   - **Wrong:** Assuming every scalar matrix is an identity matrix, or that a matrix of all $1$s is an identity matrix.
   - **Right:** Every identity matrix is a scalar matrix ($a = 1$), and every scalar matrix is a diagonal matrix, but the converses are false.

3. **Confusing "Minimum Zeros" with "Exact Zeros":**
   - **Wrong:** Claiming a diagonal matrix of order $n$ *cannot* have any zeros on its principal diagonal, so it has *exactly* $n(n - 1)$ zeros.
   - **Right:** Only off-diagonal entries ($i \neq j$) are forced to be zero; diagonal entries can also be zero (for instance, the null matrix $O_n$ is a valid diagonal matrix with $n^2$ zeros). Thus $n(n - 1)$ is the *minimum* number of zeros.

4. **Confusing Horizontal and Vertical Conditions:**
   - **Wrong:** Thinking $m > n$ gives a horizontal matrix because $m$ comes first.
   - **Right:** More columns than rows ($n > m$) stretches the matrix horizontally (horizontal matrix); more rows than columns ($m > n$) stretches it vertically (vertical matrix).

---

## Quick Check (Try It Yourself)

1. A matrix $M$ has order $4 \times 2$. Is $M$ horizontal, vertical, or square? How many elements does it have, and is $\operatorname{tr}(M)$ defined?

<details>
<summary>Show Answer & Explanation</summary>

Here $m = 4$ (rows) and $n = 2$ (columns). Since $m > n$, $M$ is a **vertical matrix**. It has $4 \times 2 = 8$ elements. Because $m \neq n$ ($M$ is not a square matrix), $\operatorname{tr}(M)$ is **not defined**.

</details>

2. If $A$ and $B$ are $3 \times 3$ matrices with $\operatorname{tr}(A) = 4$ and $\operatorname{tr}(B) = -3$, find $\operatorname{tr}(5A + 2B)$.

<details>
<summary>Show Answer & Explanation</summary>

Using the trace properties $\operatorname{tr}(X + Y) = \operatorname{tr}(X) + \operatorname{tr}(Y)$ and $\operatorname{tr}(\lambda X) = \lambda \operatorname{tr}(X)$:

$$\operatorname{tr}(5A + 2B) = 5\operatorname{tr}(A) + 2\operatorname{tr}(B) = 5(4) + 2(-3) = 20 - 6 = 14$$

</details>

3. What is the minimum number of zeros in (a) an upper triangular matrix of order $6$, and (b) a diagonal matrix of order $6$?

<details>
<summary>Show Answer & Explanation</summary>

(a) For an upper triangular matrix of order $n = 6$:

$$\text{Minimum zeros} = \frac{n(n - 1)}{2} = \frac{6(6 - 1)}{2} = 15$$

(b) For a diagonal matrix of order $n = 6$:

$$\text{Minimum zeros} = n(n - 1) = 6(6 - 1) = 30$$

</details>

