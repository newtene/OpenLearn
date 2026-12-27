## Introduction

Matrices are rectangular arrays of numbers that power everything from solving systems of linear equations to rotating 3D graphics. Among square matrices, two families stand out because of their mirror-like structure across the **main diagonal** (the line of entries running from top-left to bottom-right): **symmetric matrices** and **skew-symmetric matrices**.

Think of folding a square sheet of paper along its top-left-to-bottom-right diagonal:
- If every number lands on an **identical** number, the matrix is **symmetric**.
- If every number lands on its **negative** (additive inverse), the matrix is **skew-symmetric**.

In JEE Main and JEE Advanced, questions on this topic test whether you can translate these structural definitions into equations, spot hidden properties (such as zero determinants for odd orders), and decompose arbitrary square matrices into symmetric and skew-symmetric parts.

**Prerequisites:** You should already be comfortable with matrix notation $A = [a_{ij}]_{n \times n}$, matrix addition, scalar multiplication, matrix multiplication, and the **transpose** $A^T$ (obtained by interchanging rows and columns, so $(A^T)_{ij} = a_{ji}$), along with the reversal law $(AB)^T = B^T A^T$.

---

## Symmetric Matrices

A square matrix $A = [a_{ij}]_{n \times n}$ is called a **symmetric matrix** if every pair of **conjugate elements** (entries in mirrored positions $(i, j)$ and $(j, i)$ across the main diagonal) is equal:

![Diagram of a symmetric matrix showing the main diagonal and lower triangular part](assets/symmetric-matrix.webp)
*Figure: Structure of a symmetric matrix highlighting the main diagonal and mirrored triangular regions.*

$$
a_{ij} = a_{ji} \quad \text{for all } i, j
$$

In matrix notation, taking the transpose leaves the matrix completely unchanged:

$$
A = A^T
$$

For example, in a $3 \times 3$ symmetric matrix, the entries $a_{12}$ and $a_{21}$ must match, $a_{13}$ and $a_{31}$ must match, and $a_{23}$ and $a_{32}$ must match. Meanwhile, the diagonal entries $a_{11}, a_{22}, a_{33}$ sit on the mirror line itself ($i = j$), so $a_{ii} = a_{ii}$ is automatically satisfied for **any** real or complex numbers.

### Maximum Number of Distinct Entries in a Symmetric Matrix

Suppose $A$ is a symmetric matrix of order $n$. How many independent entries can we choose freely?

![Symmetry pattern of a 5x5 symmetric matrix showing equal conjugate elements](assets/matrix-symmetry-pattern.webp)
*Figure: Symmetry pattern of a 5x5 symmetric matrix illustrating how entries above and below the diagonal mirror each other.*

1. Along the **main diagonal**, there are $n$ entries: $a_{11}, a_{22}, \dots, a_{nn}$. All $n$ can be distinct.
2. Above the main diagonal (strictly upper triangular part), there are $\frac{n^2 - n}{2} = \frac{n(n - 1)}{2}$ entries. Each of these can be chosen independently.
3. Below the main diagonal, every entry is forced to equal its mirror partner above the diagonal ($a_{ji} = a_{ij}$), so it contributes no new distinct values.

Adding the diagonal and upper-triangular counts gives the maximum number of distinct entries:

$$
\text{Max distinct entries} = n + \frac{n(n - 1)}{2} = \frac{2n + n^2 - n}{2} = \frac{n(n + 1)}{2}
$$

### Example 1: Finding an Unknown Entry in a Symmetric Matrix

If the matrix

$$
A = \begin{bmatrix} -2 & -1 & 1 \\ -1 & 7 & 4 \\ 1 & -x & -3 \end{bmatrix}
$$

is symmetric, find the value of $x$.

**Idea / Strategy:** Use the defining condition $A = A^T$, which forces conjugate entries $a_{ij}$ and $a_{ji}$ to be equal.

**Step 1:** Write the transpose $A^T$ by turning rows into columns:

$$
A^T = \begin{bmatrix} -2 & -1 & 1 \\ -1 & 7 & -x \\ 1 & 4 & -3 \end{bmatrix}
$$

**Step 2:** Set $A = A^T$:

$$
\begin{bmatrix} -2 & -1 & 1 \\ -1 & 7 & 4 \\ 1 & -x & -3 \end{bmatrix} = \begin{bmatrix} -2 & -1 & 1 \\ -1 & 7 & -x \\ 1 & 4 & -3 \end{bmatrix}
$$

**Step 3:** Equate the $(2, 3)$ and $(3, 2)$ entries:

$$
4 = -x \implies x = -4
$$

All other conjugate pairs ($a_{12} = a_{21} = -1$ and $a_{13} = a_{31} = 1$) already match. Thus, $x = -4$.

### Example 2: Identifying a False Statement About Diagonal Elements

Which one of the following statements is **wrong**?
- (A) The elements on the main diagonal of a symmetric matrix are all zero.
- (B) The elements on the main diagonal of a skew-symmetric matrix are all zero.
- (C) For any square matrix $A$, $\frac{1}{2}(A + A')$ is a symmetric matrix.
- (D) For any square matrix $A$, $\frac{1}{2}(A - A')$ is a skew-symmetric matrix.

**Idea / Strategy:** Test each statement directly against the definitions $A = A'$ (symmetric) and $A = -A'$ (skew-symmetric).

**Step 1:** Check (A). For a symmetric matrix, $a_{ij} = a_{ji}$. When $i = j$, this gives $a_{ii} = a_{ii}$, which places **no restriction** on the main diagonal elements. For instance, the identity matrix $I_2 = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}$ is symmetric and has non-zero diagonal elements. Therefore, statement **(A) is false**.

**Step 2:** Verify (B), (C), and (D) for completeness:
- In (B), $a_{ii} = -a_{ii} \implies a_{ii} = 0$, which is always true for a skew-symmetric matrix.
- In (C), $\left[\frac{1}{2}(A + A')\right]' = \frac{1}{2}(A' + (A')') = \frac{1}{2}(A' + A) = \frac{1}{2}(A + A')$, so it is symmetric.
- In (D), $\left[\frac{1}{2}(A - A')\right]' = \frac{1}{2}(A' - A) = -\frac{1}{2}(A - A')$, so it is skew-symmetric.

Hence, the wrong statement is **(A)**.

### Example 3: Finding $x, y, z$ When a Matrix Product $AB$ Is Symmetric

Given the matrices

$$
A = \begin{bmatrix} 1 & x & 1 \\ x & 2 & y \\ 1 & y & 3 \end{bmatrix}, \quad B = \begin{bmatrix} 3 & -3 & z \\ -3 & 2 & -3 \\ z & -3 & 1 \end{bmatrix}
$$

find all real values of $x, y, z$ if the product matrix $AB$ is symmetric.

**Idea / Strategy:** Compute the product $AB$ explicitly, then equate the three pairs of off-diagonal conjugate entries: $(AB)_{12} = (AB)_{21}$, $(AB)_{13} = (AB)_{31}$, and $(AB)_{23} = (AB)_{32}$.

**Step 1:** Multiply $A$ and $B$ row by column:

$$
AB = \begin{bmatrix} 1 & x & 1 \\ x & 2 & y \\ 1 & y & 3 \end{bmatrix} \begin{bmatrix} 3 & -3 & z \\ -3 & 2 & -3 \\ z & -3 & 1 \end{bmatrix} = \begin{bmatrix} 3 - 3x + z & -6 + 2x & z - 3x + 1 \\ 3x - 6 + yz & -3x + 4 - 3y & xz - 6 + y \\ 3 - 3y + 3z & -12 + 2y & z - 3y + 3 \end{bmatrix}
$$

**Step 2:** Since $AB$ is symmetric, equate $(AB)_{ij} = (AB)_{ji}$:
- From $(AB)_{12} = (AB)_{21}$:
  

$$
-6 + 2x = 3x - 6 + yz \implies x + yz = 0 \implies x = -yz \quad \text{...(1)}
$$

- From $(AB)_{13} = (AB)_{31}$:
  

$$
z - 3x + 1 = 3 - 3y + 3z \implies 3x - 3y + 2z = -2 \quad \text{...(2)}
$$

- From $(AB)_{23} = (AB)_{32}$:
  

$$
xz - 6 + y = -12 + 2y \implies y - xz = 6 \quad \text{...(3)}
$$

**Step 3:** Substitute $x = -yz$ from (1) into (3):

$$
y - (-yz)z = 6 \implies y(1 + z^2) = 6 \implies y = \frac{6}{1 + z^2}
$$

Note that $1 + z^2 \ge 1 > 0$ for all real $z$, so we never divide by zero. Using (1), this gives:

$$
x = -\frac{6z}{1 + z^2}
$$

**Step 4:** Substitute $x$ and $y$ into (2):

$$
3\left(-\frac{6z}{1 + z^2}\right) - 3\left(\frac{6}{1 + z^2}\right) + 2z = -2
$$

Multiply through by $(1 + z^2)$:

$$
-18z - 18 + 2z(1 + z^2) = -2(1 + z^2)
$$

$$
2z^3 + 2z^2 - 16z - 16 = 0 \implies z^3 + z^2 - 8z - 8 = 0
$$

Factor by grouping:

$$
z^2(z + 1) - 8(z + 1) = 0 \implies (z + 1)(z^2 - 8) = 0
$$

So $z = -1$, $z = 2\sqrt{2}$, or $z = -2\sqrt{2}$.

**Step 5:** Find the corresponding $(x, y, z)$ triples:
- If $z = -1$: $y = \frac{6}{1 + 1} = 3$, $x = -(3)(-1) = 3 \implies (3, 3, -1)$.
- If $z = 2\sqrt{2}$: $y = \frac{6}{1 + 8} = \frac{2}{3}$, $x = -\frac{4\sqrt{2}}{3} \implies \left(-\frac{4\sqrt{2}}{3}, \frac{2}{3}, 2\sqrt{2}\right)$.
- If $z = -2\sqrt{2}$: $y = \frac{6}{1 + 8} = \frac{2}{3}$, $x = \frac{4\sqrt{2}}{3} \implies \left(\frac{4\sqrt{2}}{3}, \frac{2}{3}, -2\sqrt{2}\right)$.

---

## Skew-Symmetric Matrices and Their Diagonal Elements

A square matrix $A = [a_{ij}]_{n \times n}$ is called a **skew-symmetric matrix** if every pair of conjugate elements are additive inverses of each other:

$$
a_{ij} = -a_{ji} \quad \text{for all } i, j
$$

Equivalently, taking the transpose negates the entire matrix:

$$
A = -A^T \quad \text{or} \quad A^T = -A
$$

### Why Diagonal Elements Must Be Zero (and Why the Converse Fails)

Let $i = j$ in the defining condition $a_{ij} = -a_{ji}$:

$$
a_{ii} = -a_{ii} \implies 2a_{ii} = 0 \implies a_{ii} = 0 \quad \text{for all } i
$$

Thus, **all main diagonal elements of a skew-symmetric matrix are zero**.

However, **the converse is not true**: having all zero diagonal elements does **not** guarantee that a matrix is skew-symmetric. For example,

$$
B = \begin{bmatrix} 0 & 3 \\ 5 & 0 \end{bmatrix}
$$

has $b_{11} = b_{22} = 0$, yet $b_{12} = 3 \ne -5 = -b_{21}$, so $B$ is not skew-symmetric.

### Example 4: Classifying a Formula-Defined Matrix

Classify the matrix $A = [a_{ij}]_{n \times n}$ defined by $a_{ij} = i^2 - j^2$ as symmetric, skew-symmetric, or neither.

**Idea / Strategy:** Compute $a_{ji}$ using the given formula and compare it with $a_{ij}$ and $-a_{ij}$.

**Step 1:** Write the $(j, i)$-th entry by swapping $i$ and $j$ in the formula:

$$
a_{ji} = j^2 - i^2
$$

**Step 2:** Factor out $-1$:

$$
a_{ji} = -(i^2 - j^2) = -a_{ij} \quad \text{for all } i, j
$$

**Step 3:** Check the diagonal entries ($i = j$):

$$
a_{ii} = i^2 - i^2 = 0
$$

Since $a_{ij} = -a_{ji}$ for all $i, j$ (equivalently $A^T = -A$), $A$ is a **skew-symmetric matrix**.

### Example 5: A Matrix That Is Both Symmetric and Skew-Symmetric

If a square matrix $A$ is symmetric as well as skew-symmetric, prove that $A$ is a null matrix.

**Idea / Strategy:** Combine the element-wise conditions $a_{ij} = a_{ji}$ (symmetric) and $a_{ij} = -a_{ji}$ (skew-symmetric) for both diagonal ($i = j$) and off-diagonal ($i \ne j$) entries.

**Step 1:** Let $A = [a_{ij}]_{n \times n}$. Since $A$ is skew-symmetric, $a_{ij} = -a_{ji}$.
- For $i = j$: $a_{ii} = -a_{ii} \implies 2a_{ii} = 0 \implies a_{ii} = 0$.

**Step 2:** For $i \ne j$:
- Because $A$ is symmetric, $a_{ij} = a_{ji}$.
- Because $A$ is skew-symmetric, $a_{ij} = -a_{ji}$.

Adding these two equations gives:

$$
2a_{ij} = a_{ji} + (-a_{ji}) = 0 \implies a_{ij} = 0 \quad \text{for all } i \ne j
$$

**Step 3:** Since $a_{ij} = 0$ for every $i$ and $j$, every entry of $A$ is zero, so $A = O$ (the **null matrix**).

---

## Determinant of an Odd-Order Skew-Symmetric Matrix

**Theorem:** The determinant of any skew-symmetric matrix of **odd order** is always zero.

**Proof:** Let $A$ be a skew-symmetric matrix of order $n$, where $n$ is odd ($n = 1, 3, 5, \dots$).

1. By definition of skew-symmetry, $A^T = -A$.
2. Taking determinants on both sides gives $|A^T| = |-A|$.
3. Using the determinant properties $|A^T| = |A|$ and $|kA| = k^n |A|$ (with $k = -1$):
   

$$
|A| = (-1)^n |A|
$$

4. Since $n$ is odd, $(-1)^n = -1$:
   

$$
|A| = -|A| \implies 2|A| = 0 \implies |A| = 0
$$

*Note on even order:* If $n$ is even, $(-1)^n = +1$, so the equation becomes $|A| = |A|$, which gives no restriction. For example, $\begin{bmatrix} 0 & 2 \\ -2 & 0 \end{bmatrix}$ is a $2 \times 2$ skew-symmetric matrix with determinant $0 - (-4) = 4 \ne 0$.

### Example 6: Determinant of a $3 \times 3$ Skew-Symmetric Matrix

Without expanding, find the determinant of

$$
A = \begin{bmatrix} 0 & a - b & c - a \\ b - a & 0 & b - c \\ a - c & c - b & 0 \end{bmatrix}
$$

**Idea / Strategy:** Check whether $A^T = -A$. If $A$ is skew-symmetric of order $3$ (odd), its determinant must be $0$.

**Step 1:** Inspect the diagonal entries: $a_{11} = a_{22} = a_{33} = 0$.

**Step 2:** Inspect the conjugate pairs:
- $a_{12} = a - b$ and $a_{21} = b - a = -(a - b) = -a_{12}$
- $a_{13} = c - a$ and $a_{31} = a - c = -(c - a) = -a_{13}$
- $a_{23} = b - c$ and $a_{32} = c - b = -(b - c) = -a_{23}$

**Step 3:** Thus $A^T = -A$, so $A$ is a skew-symmetric matrix of odd order $3$. By the theorem above, $|A| = 0$.

---

## Algebraic Properties of Symmetric and Skew-Symmetric Matrices

Let $A$ and $B$ be square matrices of the same order $n$. The following properties allow us to classify combinations of matrices without computing individual entries:

1. **Building symmetric and skew-symmetric matrices from any square matrix $A$:**
   - $A + A^T$ is **symmetric**:
     

$$
(A + A^T)^T = A^T + (A^T)^T = A^T + A = A + A^T
$$

   - $A - A^T$ is **skew-symmetric**:
     

$$
(A - A^T)^T = A^T - (A^T)^T = A^T - A = -(A - A^T)
$$

2. **Closure under addition:**
   - If $A$ and $B$ are both symmetric ($A^T = A, B^T = B$), then $(A + B)^T = A^T + B^T = A + B$, so **$A + B$ is symmetric**.
   - If $A$ and $B$ are both skew-symmetric ($A^T = -A, B^T = -B$), then $(A + B)^T = A^T + B^T = -A - B = -(A + B)$, so **$A + B$ is skew-symmetric**.

3. **Products of two symmetric matrices $A$ and $B$:**
   Note that $AB$ itself need **not** be symmetric (since $(AB)^T = B^T A^T = BA$, which equals $AB$ only if $A$ and $B$ commute). However:
   - $AB + BA$ is always **symmetric**:
     

$$
(AB + BA)^T = (AB)^T + (BA)^T = B^T A^T + A^T B^T = BA + AB = AB + BA
$$

   - $AB - BA$ is always **skew-symmetric**:
     

$$
(AB - BA)^T = (AB)^T - (BA)^T = B^T A^T - A^T B^T = BA - AB = -(AB - BA)
$$

### Example 7: Counting Symmetric and Skew-Symmetric Matrices Over $\{0, 1, \dots, p-1\}$ (JEE Advanced)

Let $p$ be an odd prime number and $T_p$ be the set of $2 \times 2$ matrices:

$$
T_p = \left\{ A = \begin{bmatrix} a & b \\ c & a \end{bmatrix} : a, b, c \in \{0, 1, 2, \dots, p - 1\} \right\}
$$

Find the number of matrices $A$ in $T_p$ such that $A$ is either symmetric or skew-symmetric or both, and $\det(A)$ is divisible by $p$.

**Idea / Strategy:** Apply $A^T = A$ (symmetric) and $A^T = -A$ (skew-symmetric) to the entries in $\{0, 1, \dots, p-1\}$, simplify $\det(A)$, and count how many pairs $(a, b)$ make $\det(A)$ a multiple of $p$.

**Step 1:** Case 1   $A$ is symmetric ($A^T = A$):

$$
\begin{bmatrix} a & c \\ b & a \end{bmatrix} = \begin{bmatrix} a & b \\ c & a \end{bmatrix} \implies b = c
$$

**Step 2:** Case 2   $A$ is skew-symmetric ($A^T = -A$):

$$
\begin{bmatrix} a & c \\ b & a \end{bmatrix} = \begin{bmatrix} -a & -b \\ -c & -a \end{bmatrix} \implies a = -a \implies a = 0, \text{ and } b + c = 0
$$

Since $b, c \in \{0, 1, \dots, p - 1\}$ are non-negative, $b + c = 0 \implies b = 0$ and $c = 0$. Notice that this zero matrix also satisfies $b = c$, so it is already included in the $b = c$ family (and is both symmetric and skew-symmetric).

**Step 3:** Compute $\det(A)$ for all valid matrices ($b = c$):

$$
\det(A) = a^2 - bc = a^2 - b^2 = (a - b)(a + b)
$$

We need $p \mid (a - b)(a + b)$. Since $p$ is prime, $p$ must divide either $a - b$ or $a + b$.

**Step 4:** Count pairs $(a, b)$ with $0 \le a, b \le p - 1$:
- **Subcase (i): $p \mid (a + b)$.**
  Since $0 \le a + b \le 2p - 2$, the only multiples of $p$ in this range are $0$ and $p$.
  - $a + b = 0 \implies (a, b) = (0, 0)$ (1 pair).
  - $a + b = p \implies a \in \{1, 2, \dots, p - 1\}$ with $b = p - a$ ($p - 1$ pairs).
- **Subcase (ii): $p \mid (a - b)$.**
  Since $-(p - 1) \le a - b \le p - 1$, the only multiple of $p$ in this range is $0$.
  - $a - b = 0 \implies a = b$, giving $(0, 0), (1, 1), \dots, (p - 1, p - 1)$ ($p$ pairs).

**Step 5:** Avoid double-counting the overlap! The pair $(0, 0)$ appeared in both subcases (and for $a + b = p$, $a = b$ would mean $2a = p$, which is impossible because $p$ is an odd prime).

$$
\text{Total matrices} = 1 + (p - 1) + p - 1 = 2p - 1
$$

---

## Unique Representation of Any Square Matrix

**Theorem:** Every square matrix $A$ can be **uniquely** expressed as the sum (or difference) of a symmetric matrix and a skew-symmetric matrix:

$$
A = \underbrace{\frac{1}{2}(A + A^T)}_{\text{Symmetric}} + \underbrace{\frac{1}{2}(A - A^T)}_{\text{Skew-symmetric}}
$$

Equivalently, rewriting the second term by factoring out $-1$ gives the difference form:

$$
A = \frac{1}{2}(A^T + A) - \frac{1}{2}(A^T - A)
$$

### Step-by-Step Proof (Existence and Uniqueness)

1. **Existence:** Let $P = \frac{1}{2}(A + A^T)$ and $Q = \frac{1}{2}(A - A^T)$.
   - $P^T = \frac{1}{2}(A^T + (A^T)^T) = \frac{1}{2}(A^T + A) = P$, so $P$ is symmetric.
   - $Q^T = \frac{1}{2}(A^T - (A^T)^T) = \frac{1}{2}(A^T - A) = -Q$, so $Q$ is skew-symmetric.
   - Adding them gives $P + Q = \frac{1}{2}(A + A^T + A - A^T) = \frac{1}{2}(2A) = A$.

2. **Uniqueness:** Suppose $A = P + Q$ for **some** symmetric matrix $P$ ($P^T = P$) and skew-symmetric matrix $Q$ ($Q^T = -Q$). Taking the transpose of both sides gives:
   

$$
A^T = P^T + Q^T = P - Q
$$

   Adding $A = P + Q$ and $A^T = P - Q$:
   

$$
A + A^T = 2P \implies P = \frac{1}{2}(A + A^T)
$$

   Subtracting $A^T = P - Q$ from $A = P + Q$:
   

$$
A - A^T = 2Q \implies Q = \frac{1}{2}(A - A^T)
$$

   Thus $P$ and $Q$ are uniquely determined.

### Example 8: Decomposing a Square Matrix into Symmetric and Skew-Symmetric Parts

Express the matrix

$$
A = \begin{bmatrix} 3 & 5 \\ 1 & -1 \end{bmatrix}
$$

as the sum of a symmetric matrix $P$ and a skew-symmetric matrix $Q$, and verify the result.

**Idea / Strategy:** Compute $A^T$, then apply $P = \frac{1}{2}(A + A^T)$ and $Q = \frac{1}{2}(A - A^T)$.

**Step 1:** Find $A^T$:

$$
A^T = \begin{bmatrix} 3 & 1 \\ 5 & -1 \end{bmatrix}
$$

**Step 2:** Compute the symmetric part $P$:

$$
P = \frac{1}{2}(A + A^T) = \frac{1}{2}\begin{bmatrix} 3+3 & 5+1 \\ 1+5 & -1+(-1) \end{bmatrix} = \frac{1}{2}\begin{bmatrix} 6 & 6 \\ 6 & -2 \end{bmatrix} = \begin{bmatrix} 3 & 3 \\ 3 & -1 \end{bmatrix}
$$

Check: $P^T = P$, so $P$ is symmetric.

**Step 3:** Compute the skew-symmetric part $Q$:

$$
Q = \frac{1}{2}(A - A^T) = \frac{1}{2}\begin{bmatrix} 3-3 & 5-1 \\ 1-5 & -1-(-1) \end{bmatrix} = \frac{1}{2}\begin{bmatrix} 0 & 4 \\ -4 & 0 \end{bmatrix} = \begin{bmatrix} 0 & 2 \\ -2 & 0 \end{bmatrix}
$$

Check: $Q^T = -Q$ and its diagonal entries are $0$, so $Q$ is skew-symmetric.

**Step 4:** Verify $P + Q = A$:

$$
P + Q = \begin{bmatrix} 3 & 3 \\ 3 & -1 \end{bmatrix} + \begin{bmatrix} 0 & 2 \\ -2 & 0 \end{bmatrix} = \begin{bmatrix} 3 & 5 \\ 1 & -1 \end{bmatrix} = A
$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
|---|---|---|
| Symmetric matrix | $a_{ij} = a_{ji}$ or $A = A^T$ | Square matrix of order $n$ |
| Max distinct entries (symmetric) | $\frac{n(n + 1)}{2}$ | Symmetric matrix of order $n$ |
| Skew-symmetric matrix | $a_{ij} = -a_{ji}$ or $A = -A^T$ | Square matrix of order $n$ |
| Diagonal of skew-symmetric matrix | $a_{ii} = 0$ for all $i$ | Necessary, not sufficient (converse false) |
| Odd-order skew-symmetric determinant | $\|A\| = 0$ | $A = -A^T$ and order $n$ is odd |
| Symmetric/skew-symmetric constructors | $A + A^T$ symmetric; $A - A^T$ skew-symmetric | Any square matrix $A$ |
| Symmetric product combinations | $AB + BA$ symmetric; $AB - BA$ skew-symmetric | Both $A$ and $B$ are symmetric of same order |
| Unique decomposition | $A = \frac{1}{2}(A + A^T) + \frac{1}{2}(A - A^T)$ | Any square matrix $A$ |

---

## Common Mistakes and JEE Traps

| Wrong Assumption | Correct Fact |
|---|---|
| "Diagonal elements of a symmetric matrix must be zero (or $1$)." | Diagonal elements of a **symmetric** matrix can be any numbers; only a **skew-symmetric** matrix must have all zero diagonal elements. |
| "If all diagonal elements of $A$ are zero, $A$ is skew-symmetric." | False! You must also verify $a_{ij} = -a_{ji}$ for every off-diagonal pair ($i \ne j$). |
| "If $A$ and $B$ are symmetric, then $AB$ is always symmetric." | False! $(AB)^T = B^T A^T = BA$, so $AB$ is symmetric if and only if $AB = BA$. However, $AB + BA$ is **always** symmetric. |
| "The determinant of *every* skew-symmetric matrix is zero." | Only guaranteed for **odd** order ($n = 1, 3, 5, \dots$). Even-order skew-symmetric matrices can have non-zero determinants. |

---

## Quick Check (Try It Yourself)

**Question 1:** What is the maximum number of distinct entries in a symmetric matrix of order $4$?

<details>
<summary>Show Answer & Explanation</summary>

Using the formula $\frac{n(n + 1)}{2}$ with $n = 4$:

$$\frac{4(4 + 1)}{2} = \frac{20}{2} = 10$$

There are $4$ independent diagonal entries and $\frac{4 \times 3}{2} = 6$ independent upper-triangular entries, giving $10$ distinct entries at most.

</details>

**Question 2:** If $A$ and $B$ are symmetric matrices of order $3$, classify the matrix $M = (AB - BA)^3$.

<details>
<summary>Show Answer & Explanation</summary>

Let $K = AB - BA$. Since $A$ and $B$ are symmetric, $K^T = B^T A^T - A^T B^T = BA - AB = -K$, so $K$ is skew-symmetric. Now take the transpose of $M = K^3$:

$$M^T = (K^3)^T = (K^T)^3 = (-K)^3 = -K^3 = -M$$

Therefore, $M = (AB - BA)^3$ is a **skew-symmetric matrix** (and since its order is $3$, $|M| = 0$).

</details>

**Question 3:** If $A = \begin{bmatrix} 0 & 2x - 1 & 3 \\ 5 & 0 & -4 \\ -3 & y & 0 \end{bmatrix}$ is a skew-symmetric matrix, find $x + y$.

<details>
<summary>Show Answer & Explanation</summary>

For a skew-symmetric matrix, $a_{ij} = -a_{ji}$:
- $a_{12} = -a_{21} \implies 2x - 1 = -5 \implies 2x = -4 \implies x = -2$.
- $a_{32} = -a_{23} \implies y = -(-4) = 4$.

Therefore, $x + y = -2 + 4 = 2$.

</details>

