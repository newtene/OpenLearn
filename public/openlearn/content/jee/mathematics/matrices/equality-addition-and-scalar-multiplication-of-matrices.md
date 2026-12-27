# Equality, Addition, and Scalar Multiplication of Matrices

## Introduction

Matrices are rectangular arrays of numbers that let us organize and manipulate large sets of data such as coefficients of linear equations, geometric transformations, or tabular scores as single mathematical objects. Before you can multiply matrices, take determinants, or invert them, you need to know when two matrices are truly identical, how to combine them element by element, and how to scale them by a constant.

Think of a matrix like a spreadsheet table with a fixed number of rows and columns:

- **Equality** means two spreadsheets have the exact same dimensions and identical numbers in every corresponding cell.
- **Addition** means stacking two same-sized spreadsheets on top of each other and adding the numbers in matching cells.
- **Scalar multiplication** means multiplying every single cell in a spreadsheet by the same constant factor (like converting all prices from dollars to rupees or doubling every recipe ingredient).

**Prerequisites:** You should be comfortable with the definition of an $m \times n$ matrix $A = [a_{ij}]_{m \times n}$, where $a_{ij}$ denotes the element in the $i$-th row and $j$-th column, as well as the **zero (null) matrix** $O_{m \times n}$ whose entries are all $0$.

---

## Equality of Matrices

Two matrices $A = [a_{ij}]_{m \times n}$ and $B = [b_{ij}]_{p \times q}$ are said to be **equal**, written $A = B$, if and only if both of the following conditions hold:

1. **Same order:** $m = p$ and $n = q$ (they have the same number of rows and the same number of columns).
2. **Equal corresponding elements:** $a_{ij} = b_{ij}$ for every $1 \le i \le m$ and $1 \le j \le n$.

If two matrices have different orders even if they contain the same numbers, such as $\begin{bmatrix} 1 & 2 \end{bmatrix}$ ($1 \times 2$) and $\begin{bmatrix} 1 \\ 2 \end{bmatrix}$ ($2 \times 1$) they are **not** equal.

When two matrices of the same order are set equal to each other, a single matrix equation splits into $mn$ ordinary scalar equations, one for each $(i, j)$ position.

### Example 1: Checking Order and Element-Wise Equality

Determine whether the following pairs of matrices are equal, and if not, state why:

1. $A = \begin{bmatrix} 2 & 0 \\ -1 & 5 \end{bmatrix}$ and $B = \begin{bmatrix} 2 & -1 \\ 0 & 5 \end{bmatrix}$
2. $P = \begin{bmatrix} 3 & 4 \end{bmatrix}$ and $Q = \begin{bmatrix} 3 \\ 4 \end{bmatrix}$
3. $M = \begin{bmatrix} \sqrt{9} & 2^2 \\ 1 - 1 & 6 \end{bmatrix}$ and $N = \begin{bmatrix} 3 & 4 \\ 0 & 6 \end{bmatrix}$

**Idea / Strategy:** Always check the **order** of both matrices first. Only if the orders match do we compare corresponding $(i, j)$ entries.

**Solution:**

1. Both $A$ and $B$ have order $2 \times 2$. However, comparing the $(1, 2)$ elements gives $a_{12} = 0$ while $b_{12} = -1$. Since $a_{12} \neq b_{12}$, **$A \neq B$**.
2. Matrix $P$ has order $1 \times 2$ (1 row, 2 columns), whereas matrix $Q$ has order $2 \times 1$ (2 rows, 1 column). Because their orders differ, **$P \neq Q$**.
3. Both $M$ and $N$ have order $2 \times 2$. Simplifying the entries of $M$: $\sqrt{9} = 3$, $2^2 = 4$, and $1 - 1 = 0$. Every corresponding entry matches ($m_{11} = n_{11} = 3$, $m_{12} = n_{12} = 4$, $m_{21} = n_{21} = 0$, $m_{22} = n_{22} = 6$). Therefore, **$M = N$**.

### Example 2: Solving for Four Unknowns from Matrix Equality

Find the values of $x, y, z$, and $w$ that satisfy the matrix equation:

$$
\begin{bmatrix} x + 3 & 2y + x \\ z - 1 & 4w - 8 \end{bmatrix} = \begin{bmatrix} -x - 1 & 0 \\ 3 & 2w \end{bmatrix}
$$

**Idea / Strategy:** Both matrices are of order $2 \times 2$. Equate corresponding entries in the $(1,1)$, $(1,2)$, $(2,1)$, and $(2,2)$ positions to form four linear equations, then solve them sequentially.

**Solution:**

Since the two $2 \times 2$ matrices are equal, their corresponding elements must be equal:

- From the $(1, 1)$ entry:

$$
x + 3 = -x - 1
$$

$$
2x = -4 \implies x = -2
$$

- From the $(1, 2)$ entry, substituting $x = -2$:

$$
2y + x = 0 \implies 2y + (-2) = 0
$$

$$
2y = 2 \implies y = 1
$$

- From the $(2, 1)$ entry:

$$
z - 1 = 3 \implies z = 4
$$

- From the $(2, 2)$ entry:

$$
4w - 8 = 2w \implies 2w = 8 \implies w = 4
$$

Thus, **$x = -2$, $y = 1$, $z = 4$, and $w = 4$**.

### Example 3: Matrix Equality Involving Quadratic Equations (JEE Level)

Find all ordered tuples $(x, y, z)$ of real numbers satisfying:

$$
\begin{bmatrix} x^2 - 5x & y + 2 \\ 3 & z^2 - 1 \end{bmatrix} = \begin{bmatrix} -6 & 2y - 3 \\ 3 & 8 \end{bmatrix}
$$

**Idea / Strategy:** Equate corresponding entries of the two $2 \times 2$ matrices. Watch out for quadratic equations that yield two real roots each valid combination produces a distinct ordered tuple $(x, y, z)$.

**Solution:**

Both matrices have order $2 \times 2$. Equating corresponding entries:

- From the $(1, 1)$ entry:

$$
x^2 - 5x = -6 \implies x^2 - 5x + 6 = 0
$$

$$
(x - 2)(x - 3) = 0 \implies x = 2 \text{ or } x = 3
$$

- From the $(1, 2)$ entry:

$$
y + 2 = 2y - 3 \implies y = 5
$$

- From the $(2, 1)$ entry: $3 = 3$, which is identically satisfied.
- From the $(2, 2)$ entry:

$$
z^2 - 1 = 8 \implies z^2 = 9 \implies z = 3 \text{ or } z = -3
$$

Since $x$ has $2$ values, $y$ has $1$ value, and $z$ has $2$ values, there are $2 \times 1 \times 2 = 4$ valid ordered tuples:

$$
(2, 5, 3), \quad (2, 5, -3), \quad (3, 5, 3), \quad (3, 5, -3)
$$

---

## Matrix Addition

If $A = [a_{ij}]_{m \times n}$ and $B = [b_{ij}]_{m \times n}$ are two matrices of the **same order** $m \times n$, their sum $A + B$ is the $m \times n$ matrix obtained by adding corresponding elements:

![Diagram illustrating element-wise addition of two matrices of the same order](assets/matrix-addition.webp)
*Figure: Element-wise addition of two matrices of identical dimensions, where corresponding entries are summed to form the resulting matrix.*

$$
A + B = [a_{ij} + b_{ij}]_{m \times n}
$$

If $A$ and $B$ have **different orders**, the sum $A + B$ is **not defined**. Similarly, matrix subtraction is defined as $A - B = [a_{ij} - b_{ij}]_{m \times n}$ for matrices of the same order.

### Example 4: Adding Two Matrices and Checking Order Compatibility

Let $A = \begin{bmatrix} 2 & -1 & 4 \\ 0 & 5 & -3 \end{bmatrix}$, $B = \begin{bmatrix} 1 & 3 & -2 \\ 7 & -5 & 6 \end{bmatrix}$, and $C = \begin{bmatrix} 1 & 0 \\ 2 & 4 \end{bmatrix}$. Find $A + B$, and explain why $A + C$ is undefined.

**Idea / Strategy:** Verify that the orders match before adding corresponding entries.

**Solution:**

Both $A$ and $B$ have order $2 \times 3$, so $A + B$ is defined and has order $2 \times 3$:

$$
A + B = \begin{bmatrix} 2 + 1 & -1 + 3 & 4 + (-2) \\ 0 + 7 & 5 + (-5) & -3 + 6 \end{bmatrix} = \begin{bmatrix} 3 & 2 & 2 \\ 7 & 0 & 3 \end{bmatrix}
$$

Matrix $C$ has order $2 \times 2$, which is different from the order $2 \times 3$ of $A$. Therefore, **$A + C$ is not defined**.

### Example 5: Finding an Unknown Matrix from a Sum Equation

If $A = \begin{bmatrix} 1 & 3 \\ 3 & 2 \\ 2 & 5 \end{bmatrix}$ and $B = \begin{bmatrix} -1 & -2 \\ 0 & 5 \\ 3 & 1 \end{bmatrix}$, and $A + B - D = O$ (where $O$ is the $3 \times 2$ zero matrix), find the matrix $D$.

**Idea / Strategy:** Since $A$, $B$, and $O$ are all $3 \times 2$ matrices, $D$ must also be a $3 \times 2$ matrix. Let $D = \begin{bmatrix} a & b \\ c & d \\ e & f \end{bmatrix}$, compute $A + B - D$, and equate each entry to $0$ (or equivalently, rearrange to $D = A + B$).

**Solution:**

Let $D = \begin{bmatrix} a & b \\ c & d \\ e & f \end{bmatrix}$. Substituting into $A + B - D = O$:

$$\begin{bmatrix} 1 & 3 \\ 3 & 2 \\ 2 & 5 \end{bmatrix} + \begin{bmatrix} -1 & -2 \\ 0 & 5 \\ 3 & 1 \end{bmatrix} - \begin{bmatrix} a & b \\ c & d \\ e & f \end{bmatrix} = \begin{bmatrix} 0 & 0 \\ 0 & 0 \\ 0 & 0 \end{bmatrix}$$

Combining the left-hand side into a single $3 \times 2$ matrix:

$$
\begin{bmatrix} 1 - 1 - a & 3 - 2 - b \\ 3 + 0 - c & 2 + 5 - d \\ 2 + 3 - e & 5 + 1 - f \end{bmatrix} = \begin{bmatrix} 0 & 0 \\ 0 & 0 \\ 0 & 0 \end{bmatrix}
$$

$$
\begin{bmatrix} -a & 1 - b \\ 3 - c & 7 - d \\ 5 - e & 6 - f \end{bmatrix} = \begin{bmatrix} 0 & 0 \\ 0 & 0 \\ 0 & 0 \end{bmatrix}
$$

Equating corresponding elements to $0$:

- $-a = 0 \implies a = 0$
- $1 - b = 0 \implies b = 1$
- $3 - c = 0 \implies c = 3$
- $7 - d = 0 \implies d = 7$
- $5 - e = 0 \implies e = 5$
- $6 - f = 0 \implies f = 6$

Therefore,

$$
D = \begin{bmatrix} 0 & 1 \\ 3 & 7 \\ 5 & 6 \end{bmatrix}
$$

---

## Properties of Matrix Addition

Because matrix addition works element by element using real (or complex) numbers, it inherits the familiar addition laws of ordinary numbers. Let $A = [a_{ij}]$, $B = [b_{ij}]$, and $C = [c_{ij}]$ be matrices of the **same order** $m \times n$, and let $O$ be the $m \times n$ zero matrix.

1. **Commutative Law:** $A + B = B + A$.
   - *Proof:* The $(i, j)$-th entry of $A + B$ is $a_{ij} + b_{ij}$. Since addition of numbers is commutative, $a_{ij} + b_{ij} = b_{ij} + a_{ij}$, which is the $(i, j)$-th entry of $B + A$. Thus, $A + B = B + A$.

2. **Associative Law:** $(A + B) + C = A + (B + C)$.
   - *Proof:* The $(i, j)$-th entry of $(A + B) + C$ is $(a_{ij} + b_{ij}) + c_{ij}$. By associativity of number addition, $(a_{ij} + b_{ij}) + c_{ij} = a_{ij} + (b_{ij} + c_{ij})$, which is the $(i, j)$-th entry of $A + (B + C)$. Thus, $(A + B) + C = A + (B + C)$.

3. **Existence of Additive Identity:** $A + O = O + A = A$.
   - *Proof:* The $(i, j)$-th entry of $A + O$ is $a_{ij} + 0 = a_{ij}$, and of $O + A$ is $0 + a_{ij} = a_{ij}$. Here, the $m \times n$ zero matrix $O$ plays the exact same role in matrix addition as the number $0$ does in addition of numbers, and is called the **additive identity**.

4. **Existence of Additive Inverse:** If $A + B = O = B + A$, then $B$ is called the **additive inverse** of $A$.
   - *Proof:* For $a_{ij} + b_{ij} = 0$ to hold for every $(i, j)$, we must have $b_{ij} = -a_{ij}$. Thus, every $m \times n$ matrix $A = [a_{ij}]$ has a unique additive inverse $B = -A = [-a_{ij}]$.

5. **Left and Right Cancellation Laws:**
   - **Left cancellation law:** $A + B = A + C \implies B = C$.
   - **Right cancellation law:** $B + A = C + A \implies B = C$.
   - *Proof (Left):* Add the additive inverse $(-A)$ to the left of both sides:
     $$(-A) + (A + B) = (-A) + (A + C)$$
     By associativity, $((-A) + A) + B = ((-A) + A) + C$, so $O + B = O + C$, which gives $B = C$. The right cancellation law follows identically by adding $(-A)$ on the right.

### Example 6: Using Matrix Addition Properties Without Expanding Entries (JEE Level)

Let $A, B, C, X$ be matrices of order $3 \times 3$. If $(A + X) + B = C + (B + A)$, solve for $X$ in terms of $C$ using the properties of matrix addition.

**Idea / Strategy:** Do not introduce $9$ variables for the entries of $X$. Instead, use the commutative, associative, and cancellation laws of matrix addition directly on the matrix equation.

**Solution:**

Start with the given equation:

$$(A + X) + B = C + (B + A)$$

By the **commutative law** on the right-hand side, $B + A = A + B$:

$$(A + X) + B = C + (A + B)$$

By the **associative law** on the left-hand side, $(A + X) + B = A + (X + B)$, and then by the **commutative law**, $X + B = B + X$:

$$(A + X) + B = A + (B + X) = (A + B) + X$$

Similarly, on the right-hand side, $C + (A + B) = (A + B) + C$ by the commutative law. Thus:

$$(A + B) + X = (A + B) + C$$

Applying the **left cancellation law** (cancelling $A + B$ from both sides):

$$X = C$$

---

## Multiplication of a Matrix by a Scalar

If $A = [a_{ij}]_{m \times n}$ is any matrix and $k$ is a scalar (a real or complex number), then the **scalar multiple** $kA$ is the $m \times n$ matrix obtained by multiplying **every** entry of $A$ by $k$:

$$kA = [k a_{ij}]_{m \times n}$$

For example, if $A = \begin{bmatrix} a & b & c \\ b & c & a \\ c & a & b \end{bmatrix}$, then:

$$kA = \begin{bmatrix} ka & kb & kc \\ kb & kc & ka \\ kc & ka & kb \end{bmatrix}$$

Note that the additive inverse $-A$ is simply the scalar multiple $(-1)A$.

### Properties of Scalar Multiplication

Let $A = [a_{ij}]_{m \times n}$ and $B = [b_{ij}]_{m \times n}$ be two matrices of the same order, and let $k, k_1, k_2$ be scalars. Then:

1. **Distributivity over matrix addition:** $k(A + B) = kA + kB$.
   - *Proof:* The $(i, j)$-th entry of $k(A + B)$ is $k(a_{ij} + b_{ij}) = k a_{ij} + k b_{ij}$, which is the $(i, j)$-th entry of $kA + kB$.

2. **Distributivity over scalar addition:** $(k_1 + k_2)A = k_1 A + k_2 A$.
   - *Proof:* The $(i, j)$-th entry of $(k_1 + k_2)A$ is $(k_1 + k_2)a_{ij} = k_1 a_{ij} + k_2 a_{ij}$, which is the $(i, j)$-th entry of $k_1 A + k_2 A$.

3. **Associativity of scalar multiplication:** $(k_1 k_2)A = k_1(k_2 A) = k_2(k_1 A)$.
   - *Proof:* The $(i, j)$-th entry of $(k_1 k_2)A$ is $(k_1 k_2)a_{ij} = k_1(k_2 a_{ij}) = k_2(k_1 a_{ij})$, which matches the $(i, j)$-th entries of $k_1(k_2 A)$ and $k_2(k_1 A)$.

### Example 7: Computing a Linear Combination $2A - B$

If $A = \begin{bmatrix} 1 & 2 & 3 \\ 2 & 3 & 1 \end{bmatrix}$ and $B = \begin{bmatrix} 3 & -1 & 3 \\ -1 & 0 & 2 \end{bmatrix}$, find $2A - B$.

**Idea / Strategy:** Both $A$ and $B$ have order $2 \times 3$. First multiply every entry of $A$ by $2$, multiply every entry of $B$ by $-1$, and then add the resulting $2 \times 3$ matrices element by element.

**Solution:**

$$2A - B = 2\begin{bmatrix} 1 & 2 & 3 \\ 2 & 3 & 1 \end{bmatrix} - \begin{bmatrix} 3 & -1 & 3 \\ -1 & 0 & 2 \end{bmatrix}$$

Multiply $A$ by $2$ and rewrite $-B$ as $+(-1)B$:

$$2A - B = \begin{bmatrix} 2 & 4 & 6 \\ 4 & 6 & 2 \end{bmatrix} + \begin{bmatrix} -3 & 1 & -3 \\ 1 & 0 & -2 \end{bmatrix}$$

Add corresponding elements:

$$2A - B = \begin{bmatrix} 2 - 3 & 4 + 1 & 6 - 3 \\ 4 + 1 & 6 + 0 & 2 - 2 \end{bmatrix} = \begin{bmatrix} -1 & 5 & 3 \\ 5 & 6 & 0 \end{bmatrix}$$

### Example 8: Finding Two Matrices from Their Sum and Difference

If $A$ and $B$ are two matrices such that $A + B = \begin{bmatrix} 1 & 2 \\ 2 & 4 \end{bmatrix}$ and $A - B = \begin{bmatrix} 3 & 2 \\ -2 & 0 \end{bmatrix}$, find $A$ and $B$.

**Idea / Strategy:** Treat $A + B$ and $A - B$ just like a system of two linear equations in two variables. Add them to eliminate $B$ and get $2A$, then multiply by $\frac{1}{2}$ to find $A$. Subtract them to eliminate $A$ and get $2B$, then multiply by $\frac{1}{2}$ to find $B$.

**Solution:**

Let:

$$A + B = \begin{bmatrix} 1 & 2 \\ 2 & 4 \end{bmatrix} \quad \text{and} \quad A - B = \begin{bmatrix} 3 & 2 \\ -2 & 0 \end{bmatrix}$$

Adding the two matrix equations:

$$(A + B) + (A - B) = \begin{bmatrix} 1 & 2 \\ 2 & 4 \end{bmatrix} + \begin{bmatrix} 3 & 2 \\ -2 & 0 \end{bmatrix}$$

$$2A = \begin{bmatrix} 4 & 4 \\ 0 & 4 \end{bmatrix} \implies A = \frac{1}{2}\begin{bmatrix} 4 & 4 \\ 0 & 4 \end{bmatrix} = \begin{bmatrix} 2 & 2 \\ 0 & 2 \end{bmatrix}$$

Subtracting the second equation from the first:

$$(A + B) - (A - B) = \begin{bmatrix} 1 & 2 \\ 2 & 4 \end{bmatrix} - \begin{bmatrix} 3 & 2 \\ -2 & 0 \end{bmatrix}$$

$$2B = \begin{bmatrix} -2 & 0 \\ 4 & 4 \end{bmatrix} \implies B = \frac{1}{2}\begin{bmatrix} -2 & 0 \\ 4 & 4 \end{bmatrix} = \begin{bmatrix} -1 & 0 \\ 2 & 2 \end{bmatrix}$$

Therefore, **$A = \begin{bmatrix} 2 & 2 \\ 0 & 2 \end{bmatrix}$** and **$B = \begin{bmatrix} -1 & 0 \\ 2 & 2 \end{bmatrix}$**.

### Example 9: Solving a System of Linear Matrix Equations (JEE Level)

Find $2 \times 2$ matrices $X$ and $Y$ satisfying:

$$2X + 3Y = \begin{bmatrix} 2 & 3 \\ 4 & 0 \end{bmatrix} \quad \text{and} \quad 3X + 2Y = \begin{bmatrix} 2 & -2 \\ -1 & 5 \end{bmatrix}$$

**Idea / Strategy:** Use scalar multiplication to match the coefficients of $X$ in both equations (multiply the first equation by $3$ and the second by $2$), subtract to solve for $Y$, and substitute back to find $X$.

**Solution:**

Multiply the first equation by $3$ and the second equation by $2$:

$$6X + 9Y = 3\begin{bmatrix} 2 & 3 \\ 4 & 0 \end{bmatrix} = \begin{bmatrix} 6 & 9 \\ 12 & 0 \end{bmatrix}$$

$$6X + 4Y = 2\begin{bmatrix} 2 & -2 \\ -1 & 5 \end{bmatrix} = \begin{bmatrix} 4 & -4 \\ -2 & 10 \end{bmatrix}$$

Subtract the second equation from the first to eliminate $6X$:

$$(6X + 9Y) - (6X + 4Y) = \begin{bmatrix} 6 & 9 \\ 12 & 0 \end{bmatrix} - \begin{bmatrix} 4 & -4 \\ -2 & 10 \end{bmatrix}$$

$$5Y = \begin{bmatrix} 2 & 13 \\ 14 & -10 \end{bmatrix}$$

Multiply both sides by $\frac{1}{5}$:

$$Y = \begin{bmatrix} \frac{2}{5} & \frac{13}{5} \\ \frac{14}{5} & -2 \end{bmatrix}$$

Substitute $Y$ back into $2X + 3Y = \begin{bmatrix} 2 & 3 \\ 4 & 0 \end{bmatrix}$:

$$2X = \begin{bmatrix} 2 & 3 \\ 4 & 0 \end{bmatrix} - 3\begin{bmatrix} \frac{2}{5} & \frac{13}{5} \\ \frac{14}{5} & -2 \end{bmatrix} = \begin{bmatrix} 2 - \frac{6}{5} & 3 - \frac{39}{5} \\ 4 - \frac{42}{5} & 0 - (-6) \end{bmatrix} = \begin{bmatrix} \frac{4}{5} & -\frac{24}{5} \\ -\frac{22}{5} & 6 \end{bmatrix}$$

Multiply both sides by $\frac{1}{2}$:

$$X = \begin{bmatrix} \frac{2}{5} & -\frac{12}{5} \\ -\frac{11}{5} & 3 \end{bmatrix}$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Matrix equality | $A = B \iff a_{ij} = b_{ij}$ for all $i, j$ | $A$ and $B$ must have the same order $m \times n$ |
| Matrix addition | $A + B = [a_{ij} + b_{ij}]$ | $A$ and $B$ must have the same order $m \times n$ |
| Commutative law | $A + B = B + A$ | $A, B$ of same order $m \times n$ |
| Associative law | $(A + B) + C = A + (B + C)$ | $A, B, C$ of same order $m \times n$ |
| Additive identity | $A + O = O + A = A$ | $O$ is the $m \times n$ zero matrix |
| Additive inverse | $A + (-A) = O = (-A) + A$ | $-A = [-a_{ij}]$ has the same order as $A$ |
| Cancellation laws | $A + B = A + C \implies B = C$; $B + A = C + A \implies B = C$ | $A, B, C$ of same order $m \times n$ |
| Scalar multiplication | $kA = [k a_{ij}]$ | $k$ is any scalar; order of $kA$ equals order of $A$ |
| Scalar distributivity | $k(A + B) = kA + kB$; $(k_1 + k_2)A = k_1 A + k_2 A$ | $A, B$ of same order; $k, k_1, k_2$ are scalars |
| Scalar associativity | $(k_1 k_2)A = k_1(k_2 A) = k_2(k_1 A)$ | $k_1, k_2$ are scalars |

---

## Common Mistakes and JEE Traps

| Wrong Thinking | Right Thinking |
| :--- | :--- |
| Assuming two matrices with the same elements are equal even if one is $2 \times 3$ and the other is $3 \times 2$. | Equality requires **both** the same order and equal corresponding entries $a_{ij} = b_{ij}$. |
| Writing $A + O = A$ where $O$ is any zero matrix (for instance, adding a $2 \times 2$ zero matrix to a $2 \times 3$ matrix $A$). | The additive identity $O$ must have the **exact same order** $m \times n$ as $A$. |
| Multiplying only the first row or only the main diagonal of $A$ by $k$ when computing $kA$. | Scalar multiplication $kA = [k a_{ij}]$ multiplies **every single element** of $A$ by $k$ (unlike determinants, where $k$ factors out of one row or column at a time). |
| Forgetting sign distribution in $A - B$ or $2A - B$, especially when $B$ has negative entries (e.g., $4 - (-1) = 3$). | Rewrite $A - B$ as $A + (-1)B$ so every negative sign inside $B$ flips cleanly. |

---

## Quick Check (Try It Yourself)

1. Find the values of $a$ and $b$ if $\begin{bmatrix} 2a + b & a - 2b \\ 5 & 4 \end{bmatrix} = \begin{bmatrix} 4 & -3 \\ 5 & 4 \end{bmatrix}$.

<details>
<summary>Show Answer & Explanation</summary>

Equating the $(1, 1)$ and $(1, 2)$ entries:

$$2a + b = 4 \quad \text{and} \quad a - 2b = -3$$

From the second equation, $a = 2b - 3$. Substituting into the first equation:

$$2(2b - 3) + b = 4 \implies 5b - 6 = 4 \implies 5b = 10 \implies b = 2$$

Then $a = 2(2) - 3 = 1$. So **$a = 1, b = 2$**.

</details>

2. If $A = \begin{bmatrix} 2 & -3 \\ 4 & 1 \end{bmatrix}$ and $B = \begin{bmatrix} -1 & 5 \\ 0 & -2 \end{bmatrix}$, find the matrix $X$ such that $A + B + X = O$.

<details>
<summary>Show Answer & Explanation</summary>

First compute $A + B$:

$$A + B = \begin{bmatrix} 2 + (-1) & -3 + 5 \\ 4 + 0 & 1 + (-2) \end{bmatrix} = \begin{bmatrix} 1 & 2 \\ 4 & -1 \end{bmatrix}$$

Since $A + B + X = O$, $X$ is the additive inverse of $(A + B)$, so $X = -(A + B)$:

$$X = \begin{bmatrix} -1 & -2 \\ -4 & 1 \end{bmatrix}$$

</details>

3. If $A = \begin{bmatrix} 1 & 0 \\ -2 & 3 \end{bmatrix}$ and $B = \begin{bmatrix} 4 & -1 \\ 2 & 5 \end{bmatrix}$, find $3A - 2B$.

<details>
<summary>Show Answer & Explanation</summary>

Compute $3A$ and $2B$ separately:

$$3A = \begin{bmatrix} 3 & 0 \\ -6 & 9 \end{bmatrix}, \quad 2B = \begin{bmatrix} 8 & -2 \\ 4 & 10 \end{bmatrix}$$

Subtract $2B$ from $3A$ entry by entry:

$$3A - 2B = \begin{bmatrix} 3 - 8 & 0 - (-2) \\ -6 - 4 & 9 - 10 \end{bmatrix} = \begin{bmatrix} -5 & 2 \\ -10 & -1 \end{bmatrix}$$

</details>

