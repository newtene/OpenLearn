# System of Linear Equations and Elementary Operations

## Introduction

Solving a system of linear equations is one of the most practical and frequently tested skills in JEE Mathematics. Whether you are finding the intersection of three planes in 3D geometry, balancing chemical equations, or solving circuit networks in physics, you are solving a system of linear equations.

Instead of eliminating variables one by one in an ad-hoc way, matrix algebra lets us package an entire system of equations into a single compact equation:

$$
AX = B
$$

Think of $A$ as a transformation machine that takes an unknown vector $X$ and outputs $B$. If the machine $A$ is reversible (invertible), we can run it in reverse to recover $X = A^{-1}B$. If $A$ is not reversible, the system either has infinitely many solutions or no solution at all.

**Prerequisites:** Before starting this lesson, you should be comfortable with matrix multiplication, computing determinants ($|A|$), finding cofactors, and calculating the adjoint ($\operatorname{adj} A$) and inverse ($A^{-1}$) of a square matrix.

---

## 1. Matrix Method (Gauss-Jordan Method) & Criteria for Consistency

Consider a system of three linear equations in three variables $x, y, z$:

$$
a_1 x + b_1 y + c_1 z = d_1
$$

$$
a_2 x + b_2 y + c_2 z = d_2
$$

$$
a_3 x + b_3 y + c_3 z = d_3
$$

We can write this system in matrix form as:

$$
\begin{bmatrix} a_1 x + b_1 y + c_1 z \\ a_2 x + b_2 y + c_2 z \\ a_3 x + b_3 y + c_3 z \end{bmatrix} = \begin{bmatrix} d_1 \\ d_2 \\ d_3 \end{bmatrix} \implies \begin{bmatrix} a_1 & b_1 & c_1 \\ a_2 & b_2 & c_2 \\ a_3 & b_3 & c_3 \end{bmatrix} \begin{bmatrix} x \\ y \\ z \end{bmatrix} = \begin{bmatrix} d_1 \\ d_2 \\ d_3 \end{bmatrix}
$$

Letting $A = \begin{bmatrix} a_1 & b_1 & c_1 \\ a_2 & b_2 & c_2 \\ a_3 & b_3 & c_3 \end{bmatrix}$, $X = \begin{bmatrix} x \\ y \\ z \end{bmatrix}$, and $B = \begin{bmatrix} d_1 \\ d_2 \\ d_3 \end{bmatrix}$, the system becomes:

$$
AX = B
$$

### Derivation of the Solution and Consistency Criteria

Pre-multiplying both sides of $AX = B$ by $\operatorname{adj} A$:

$$
(\operatorname{adj} A)(AX) = (\operatorname{adj} A)B
$$

Using the associativity of matrix multiplication and the fundamental theorem $(\operatorname{adj} A)A = |A|I$:

$$
|A|I X = (\operatorname{adj} A)B \implies |A|X = (\operatorname{adj} A)B
$$

This single equation $|A|X = (\operatorname{adj} A)B$ governs every possible outcome for the system $AX = B$:

```mermaid
flowchart TD
    S["System AX = B gives |A|X = (adj A)B"] --> C1{"Is |A| != 0?"}
    C1 -- "Yes (Non-singular)" --> U["Unique Solution: X = A^(-1)B = (adj A)B / |A|"]
    C1 -- "No (|A| = 0, Singular)" --> C2{"Is (adj A)B = O?"}
    C2 -- "Yes ((adj A)B = O)" --> I["Consistent with Infinite Solutions OR Inconsistent (No Solution)"]
    C2 -- "No ((adj A)B != O)" --> N["Inconsistent (No Solution)"]
```

| Condition on $|A|$ | Condition on $(\operatorname{adj} A)B$ | Consistency & Number of Solutions | Formula / Next Step |
| :--- | :--- | :--- | :--- |
| $|A| \neq 0$ | Any $B$ | **Consistent**, **Unique solution** | $X = A^{-1}B = \frac{(\operatorname{adj} A)B}{|A|}$ |
| $|A| = 0$ | $(\operatorname{adj} A)B = O$ (null matrix) | **Infinite solutions** or **No solution** | Check by substituting $z = k$ (or compare planes) |
| $|A| = 0$ | $(\operatorname{adj} A)B \neq O$ | **Inconsistent** (**No solution**) | No values of $x, y, z$ satisfy $|A|X = (\operatorname{adj} A)B$ |

### Example 1: Solving a Non-Singular System Using the Matrix Method

Solve the following system of equations using the matrix method:

$$
x + y + z = 6
$$

$$
x - y + z = 2
$$

$$
2x + y - z = 1
$$

**Idea / Strategy:** Write the system in the form $AX = B$, check if $|A| \neq 0$, compute $\operatorname{adj} A$ to find $A^{-1} = \frac{\operatorname{adj} A}{|A|}$, and then evaluate $X = A^{-1}B$.

**Step 1: Set up $A$, $X$, and $B$.**

$$
A = \begin{bmatrix} 1 & 1 & 1 \\ 1 & -1 & 1 \\ 2 & 1 & -1 \end{bmatrix}, \quad X = \begin{bmatrix} x \\ y \\ z \end{bmatrix}, \quad B = \begin{bmatrix} 6 \\ 2 \\ 1 \end{bmatrix}
$$

**Step 2: Compute $|A|$ to check invertibility.**

$$
|A| = 1(1 - 1) - 1(-1 - 2) + 1(1 + 2) = 0 + 3 + 3 = 6
$$

Since $|A| = 6 \neq 0$, $A$ is non-singular, so $A^{-1}$ exists and the system has a unique solution.

**Step 3: Find the cofactor matrix of $A$ and $\operatorname{adj} A$.**

Computing each cofactor $C_{ij} = (-1)^{i+j} M_{ij}$:

- $C_{11} = +(1 - 1) = 0$, $C_{12} = -(-1 - 2) = 3$, $C_{13} = +(1 + 2) = 3$
- $C_{21} = -(-1 - 1) = 2$, $C_{22} = +(-1 - 2) = -3$, $C_{23} = -(1 - 2) = 1$
- $C_{31} = +(1 + 1) = 2$, $C_{32} = -(1 - 1) = 0$, $C_{33} = +(-1 - 1) = -2$

$$
\text{Cofactor}(A) = \begin{bmatrix} 0 & 3 & 3 \\ 2 & -3 & 1 \\ 2 & 0 & -2 \end{bmatrix}
$$

Taking the transpose gives the adjoint:

$$
\operatorname{adj} A = \begin{bmatrix} 0 & 2 & 2 \\ 3 & -3 & 0 \\ 3 & 1 & -2 \end{bmatrix}
$$

**Step 4: Find $A^{-1}$ and compute $X = A^{-1}B$.**

$$
A^{-1} = \frac{1}{|A|} \operatorname{adj} A = \frac{1}{6} \begin{bmatrix} 0 & 2 & 2 \\ 3 & -3 & 0 \\ 3 & 1 & -2 \end{bmatrix} = \begin{bmatrix} 0 & \frac{1}{3} & \frac{1}{3} \\ \frac{1}{2} & -\frac{1}{2} & 0 \\ \frac{1}{2} & \frac{1}{6} & -\frac{1}{3} \end{bmatrix}
$$

Now multiply by $B$:

$$
X = A^{-1}B = \begin{bmatrix} 0 & \frac{1}{3} & \frac{1}{3} \\ \frac{1}{2} & -\frac{1}{2} & 0 \\ \frac{1}{2} & \frac{1}{6} & -\frac{1}{3} \end{bmatrix} \begin{bmatrix} 6 \\ 2 \\ 1 \end{bmatrix} = \begin{bmatrix} 0(6) + \frac{1}{3}(2) + \frac{1}{3}(1) \\ \frac{1}{2}(6) - \frac{1}{2}(2) + 0(1) \\ \frac{1}{2}(6) + \frac{1}{6}(2) - \frac{1}{3}(1) \end{bmatrix} = \begin{bmatrix} 1 \\ 2 \\ 3 \end{bmatrix}
$$

Therefore, $x = 1$, $y = 2$, and $z = 3$.

---

### Example 2: Checking Consistency When $|A| = 0$

Determine the nature of solutions for the system of equations:

$$
x_1 - x_2 + x_3 = 2
$$

$$
3x_1 - x_2 + 2x_3 = -6
$$

$$
3x_1 + x_2 + x_3 = -18
$$

**Idea / Strategy:** Compute the coefficient determinant $D = |A|$. If $D = 0$, evaluate $D_1, D_2, D_3$ (or $(\operatorname{adj} A)B$) to distinguish between infinitely many solutions and no solution, and verify whether the equations are consistent.

**Step 1: Compute the coefficient determinant $D = |A|$.**

$$
D = \begin{vmatrix} 1 & -1 & 1 \\ 3 & -1 & 2 \\ 3 & 1 & 1 \end{vmatrix} = 1(-1 - 2) - (-1)(3 - 6) + 1(3 + 3) = -3 - 3 + 6 = 0
$$

Since $D = 0$, the system does **not** have a unique solution.

**Step 2: Compute $D_1$, $D_2$, and $D_3$.**

$$
D_1 = \begin{vmatrix} 2 & -1 & 1 \\ -6 & -1 & 2 \\ -18 & 1 & 1 \end{vmatrix} = 2(-1 - 2) + 1(-6 + 36) + 1(-6 - 18) = -6 + 30 - 24 = 0
$$

$$
D_2 = \begin{vmatrix} 1 & 2 & 1 \\ 3 & -6 & 2 \\ 3 & -18 & 1 \end{vmatrix} = 1(-6 + 36) - 2(3 - 6) + 1(-54 + 18) = 30 + 6 - 36 = 0
$$

$$
D_3 = \begin{vmatrix} 1 & -1 & 2 \\ 3 & -1 & -6 \\ 3 & 1 & -18 \end{vmatrix} = 1(18 + 6) + 1(-54 + 18) + 2(3 + 3) = 24 - 36 + 12 = 0
$$

**Step 3: Check consistency.**

Since $D = D_1 = D_2 = D_3 = 0$, we check if the equations are consistent (not parallel non-intersecting planes). Subtracting the first equation from the second gives $2x_1 + x_3 = -8$, and adding the first and third equations gives $4x_1 + 2x_3 = -16$, which is twice $2x_1 + x_3 = -8$.

Hence, the system is consistent and has **infinite solutions**.

---

### Example 3: Finding $M^{-1}$ from a Matrix Product

If $A = \begin{bmatrix} 0 & -1 & 2 \\ 2 & -2 & 0 \end{bmatrix}$, $B = \begin{bmatrix} 0 & 1 \\ 1 & 0 \\ 1 & 1 \end{bmatrix}$, and $M = AB$, find $M^{-1}$.

**Idea / Strategy:** First check conformability for $M = AB$ ($2 \times 3$ times $3 \times 2$ gives a $2 \times 2$ square matrix). Then compute $|M|$ and use the $2 \times 2$ adjoint shortcut to find $M^{-1}$.

**Step 1: Compute $M = AB$.**

$$
M = \begin{bmatrix} 0 & -1 & 2 \\ 2 & -2 & 0 \end{bmatrix} \begin{bmatrix} 0 & 1 \\ 1 & 0 \\ 1 & 1 \end{bmatrix} = \begin{bmatrix} 0(0) + (-1)(1) + 2(1) & 0(1) + (-1)(0) + 2(1) \\ 2(0) + (-2)(1) + 0(1) & 2(1) + (-2)(0) + 0(1) \end{bmatrix} = \begin{bmatrix} 1 & 2 \\ -2 & 2 \end{bmatrix}
$$

**Step 2: Find $|M|$ and $\operatorname{adj} M$.**

$$
|M| = (1)(2) - (2)(-2) = 2 + 4 = 6 \neq 0
$$

For a $2 \times 2$ matrix $\begin{bmatrix} p & q \\ r & s \end{bmatrix}$, the adjoint is $\begin{bmatrix} s & -q \\ -r & p \end{bmatrix}$:

$$
\operatorname{adj} M = \begin{bmatrix} 2 & -2 \\ 2 & 1 \end{bmatrix}
$$

**Step 3: Compute $M^{-1}$.**

$$
M^{-1} = \frac{1}{|M|} \operatorname{adj} M = \frac{1}{6} \begin{bmatrix} 2 & -2 \\ 2 & 1 \end{bmatrix} = \begin{bmatrix} \frac{1}{3} & -\frac{1}{3} \\ \frac{1}{3} & \frac{1}{6} \end{bmatrix}
$$

---

## 2. Finding the Inverse Using Elementary Row and Column Operations

Instead of computing determinants and nine cofactors, we can find $A^{-1}$ directly by transforming $A$ into the identity matrix $I$ using elementary operations.

![Row reduction of an invertible matrix using elementary row operations](assets/row-reduction-elementary-matrices.webp)
*Figure: Visualizing elementary row operations transforming an invertible matrix step by step toward the identity matrix.*

Let $X, A, B$ be matrices of the same order such that $X = AB$:

1. **Elementary Row Operations:** Applying a sequence of elementary row operations to $X = AB$ means applying those same row operations simultaneously to $X$ (on the LHS) and to the **first matrix $A$** of the product $AB$ (on the RHS).
2. **Elementary Column Operations:** Applying a sequence of elementary column operations to $X = AB$ means applying those same column operations simultaneously to $X$ (on the LHS) and to the **second matrix $B$** of the product $AB$ (on the RHS).

### The Two Recipes for $A^{-1}$

- **Using Elementary Row Operations:**
  1. Write $A = IA$.
  2. Apply a sequence of **only row operations** simultaneously to $A$ (on the LHS) and $I$ (the pre-factor on the RHS) until the LHS becomes $I$:
     

$$
I = BA
$$

  3. Then $B = A^{-1}$.

- **Using Elementary Column Operations:**
  1. Write $A = AI$.
  2. Apply a sequence of **only column operations** simultaneously to $A$ (on the LHS) and $I$ (the post-factor on the RHS) until the LHS becomes $I$:
     

$$
I = AB
$$

  3. Then $B = A^{-1}$.

### Failure Condition (Non-Invertible Matrix)

If, after applying one or more elementary row (or column) operations on $A = IA$ (or $A = AI$), you obtain **all zeros in one or more rows (or columns)** of the matrix on the LHS, then **$A^{-1}$ does not exist** (because $|A| = 0$).

---

### Example 4: Finding the Inverse of a $3 \times 3$ Matrix Using Elementary Row Operations

Obtain the inverse of the matrix $A = \begin{bmatrix} 0 & 1 & 2 \\ 1 & 2 & 3 \\ 3 & 1 & 1 \end{bmatrix}$ using elementary row operations.

**Idea / Strategy:** Write $A = IA$ and reduce the LHS column-by-column into $I_3$ using only row operations ($R_i \leftrightarrow R_j$, $R_i \to k R_i$, and $R_i \to R_i + k R_j$). Never mix in column operations.

**Step 1: Write $A = IA$.**

$$
\begin{bmatrix} 0 & 1 & 2 \\ 1 & 2 & 3 \\ 3 & 1 & 1 \end{bmatrix} = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix} A
$$

**Step 2: Create a leading $1$ in the $(1, 1)$ position by swapping $R_1 \leftrightarrow R_2$.**

$$
\begin{bmatrix} 1 & 2 & 3 \\ 0 & 1 & 2 \\ 3 & 1 & 1 \end{bmatrix} = \begin{bmatrix} 0 & 1 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 1 \end{bmatrix} A
$$

**Step 3: Eliminate the entry below the leading $1$ in Column 1 using $R_3 \to R_3 - 3R_1$.**

$$
\begin{bmatrix} 1 & 2 & 3 \\ 0 & 1 & 2 \\ 0 & -5 & -8 \end{bmatrix} = \begin{bmatrix} 0 & 1 & 0 \\ 1 & 0 & 0 \\ 0 & -3 & 1 \end{bmatrix} A
$$

**Step 4: Use the leading $1$ in Row 2 to clear Column 2 above and below.**

Apply $R_1 \to R_1 - 2R_2$:

$$
\begin{bmatrix} 1 & 0 & -1 \\ 0 & 1 & 2 \\ 0 & -5 & -8 \end{bmatrix} = \begin{bmatrix} -2 & 1 & 0 \\ 1 & 0 & 0 \\ 0 & -3 & 1 \end{bmatrix} A
$$

Apply $R_3 \to R_3 + 5R_2$:

$$
\begin{bmatrix} 1 & 0 & -1 \\ 0 & 1 & 2 \\ 0 & 0 & 2 \end{bmatrix} = \begin{bmatrix} -2 & 1 & 0 \\ 1 & 0 & 0 \\ 5 & -3 & 1 \end{bmatrix} A
$$

**Step 5: Scale Row 3 to get a leading $1$ using $R_3 \to \frac{1}{2} R_3$.**

$$
\begin{bmatrix} 1 & 0 & -1 \\ 0 & 1 & 2 \\ 0 & 0 & 1 \end{bmatrix} = \begin{bmatrix} -2 & 1 & 0 \\ 1 & 0 & 0 \\ \frac{5}{2} & -\frac{3}{2} & \frac{1}{2} \end{bmatrix} A
$$

**Step 6: Clear Column 3 above the leading $1$ in Row 3.**

Apply $R_1 \to R_1 + R_3$:

$$
\begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 2 \\ 0 & 0 & 1 \end{bmatrix} = \begin{bmatrix} \frac{1}{2} & -\frac{1}{2} & \frac{1}{2} \\ 1 & 0 & 0 \\ \frac{5}{2} & -\frac{3}{2} & \frac{1}{2} \end{bmatrix} A
$$

Apply $R_2 \to R_2 - 2R_3$:

$$
\begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix} = \begin{bmatrix} \frac{1}{2} & -\frac{1}{2} & \frac{1}{2} \\ -4 & 3 & -1 \\ \frac{5}{2} & -\frac{3}{2} & \frac{1}{2} \end{bmatrix} A
$$

Since the LHS is now $I_3$, the matrix on the RHS is $A^{-1}$:

$$
A^{-1} = \begin{bmatrix} \frac{1}{2} & -\frac{1}{2} & \frac{1}{2} \\ -4 & 3 & -1 \\ \frac{5}{2} & -\frac{3}{2} & \frac{1}{2} \end{bmatrix}
$$

---

### Example 5: Detecting a Non-Invertible Matrix via Elementary Operations

Using elementary row operations, determine whether $A = \begin{bmatrix} 1 & 2 \\ 2 & 4 \end{bmatrix}$ has an inverse.

**Idea / Strategy:** Write $A = IA$ and attempt to reduce the LHS to $I_2$. Watch for an all-zero row on the LHS.

**Step 1: Write $A = IA$.**

$$
\begin{bmatrix} 1 & 2 \\ 2 & 4 \end{bmatrix} = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix} A
$$

**Step 2: Apply $R_2 \to R_2 - 2R_1$.**

$$
\begin{bmatrix} 1 & 2 \\ 0 & 0 \end{bmatrix} = \begin{bmatrix} 1 & 0 \\ -2 & 1 \end{bmatrix} A
$$

Since the second row on the LHS consists entirely of zeros, we can never transform the LHS into $I_2$. Therefore, **$A^{-1}$ does not exist**.

---

### Example 6: Finding the Inverse Using Elementary Column Operations

Find the inverse of $A = \begin{bmatrix} 2 & 1 \\ 1 & 1 \end{bmatrix}$ using elementary column operations.

**Idea / Strategy:** For column operations, always start with $A = AI$ (not $A = IA$) and apply column operations simultaneously to the LHS and the post-factor $I$ on the RHS.

**Step 1: Write $A = AI$.**

$$
\begin{bmatrix} 2 & 1 \\ 1 & 1 \end{bmatrix} = A \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}
$$

**Step 2:===LESSON_MD_START===
# System of Linear Equations and Elementary Operations

## Introduction

Solving a system of linear equations is one of the most practical and frequently tested skills in JEE Mathematics. Whether you are finding the intersection of three planes in 3D geometry, analyzing network currents, or solving multi-variable constraints, matrix algebra lets us package an entire system of equations into a single compact matrix equation:

$$
AX = B
$$

Think of $A$ as a transformation machine that takes an unknown vector $X$ and outputs $B$. If $A$ is invertible, we can reverse the machine to recover $X = A^{-1}B$. If $A$ is singular ($|A| = 0$), the system either has infinitely many solutions or no solution at all.

**Prerequisites:** Before starting this lesson, you should be comfortable with matrix multiplication, determinants ($|A|$), cofactors, adjoints ($\operatorname{adj} A$), and the definition of the inverse $A^{-1} = \frac{\operatorname{adj} A}{|A|}$.

---

## 1. Matrix Method (Gauss-Jordan Method) and Consistency Criteria

Consider a system of three linear equations in three unknowns $x, y, z$:

![Three planes intersecting at a unique point in three-dimensional space](assets/intersecting-planes.webp)
*Figure: Geometric interpretation of a 3x3 linear system with a unique solution (|A| != 0): three planes intersecting at a single point.*

$$
a_1 x + b_1 y + c_1 z = d_1
$$

$$
a_2 x + b_2 y + c_2 z = d_2
$$

$$
a_3 x + b_3 y + c_3 z = d_3
$$

Writing this in matrix form gives:

$$
\begin{bmatrix} a_1 & b_1 & c_1 \\ a_2 & b_2 & c_2 \\ a_3 & b_3 & c_3 \end{bmatrix} \begin{bmatrix} x \\ y \\ z \end{bmatrix} = \begin{bmatrix} d_1 \\ d_2 \\ d_3 \end{bmatrix} \implies AX = B
$$

### Derivation of $|A|X = (\operatorname{adj} A)B$

Pre-multiplying both sides of $AX = B$ by $\operatorname{adj} A$:

$$
(\operatorname{adj} A)(AX) = (\operatorname{adj} A)B
$$

Using associativity and the identity $(\operatorname{adj} A)A = |A|I$:

$$
|A|X = (\operatorname{adj} A)B
$$

This single equation determines whether the system is consistent and how many solutions exist:

```mermaid
flowchart TD
    S["System AX = B gives |A|X = (adj A)B"] --> C1{"Is |A| != 0?"}
    C1 -- "Yes (Non-singular)" --> U["Unique Solution: X = A^(-1)B = (adj A)B / |A|"]
    C1 -- "No (|A| = 0, Singular)" --> C2{"Is (adj A)B = O?"}
    C2 -- "Yes" --> I["Infinite solutions OR No solution (check consistency)"]
    C2 -- "No" --> N["Inconsistent (No solution)"]
```

| Determinant $|A|$ | Product $(\operatorname{adj} A)B$ | Nature of System | Solution Formula / Action |
| :--- | :--- | :--- | :--- |
| $|A| \neq 0$ | Any $B$ | Consistent, **Unique solution** | $X = A^{-1}B = \frac{(\operatorname{adj} A)B}{|A|}$ |
| $|A| = 0$ | $(\operatorname{adj} A)B = O$ | **Infinite solutions** or **No solution** | Check by substituting $z = k$ or comparing equations |
| $|A| = 0$ | $(\operatorname{adj} A)B \neq O$ | **Inconsistent (No solution)** | Stop; no values satisfy $|A|X = (\operatorname{adj} A)B$ |

### Example 1: Solving a Non-Singular System Using the Matrix Method

Solve the system $x + y + z = 6$, $x - y + z = 2$, $2x + y - z = 1$ using the matrix method.

**Idea / Strategy:** Express the system as $AX = B$, verify $|A| \neq 0$, compute $\operatorname{adj} A$ to get $A^{-1}$, and evaluate $X = A^{-1}B$.

**Step 1: Set up $A$, $X$, and $B$.**

$$
A = \begin{bmatrix} 1 & 1 & 1 \\ 1 & -1 & 1 \\ 2 & 1 & -1 \end{bmatrix}, \quad X = \begin{bmatrix} x \\ y \\ z \end{bmatrix}, \quad B = \begin{bmatrix} 6 \\ 2 \\ 1 \end{bmatrix}
$$

**Step 2: Check $|A|$.**

$$
|A| = 1(1 - 1) - 1(-1 - 2) + 1(1 + 2) = 0 + 3 + 3 = 6
$$

Since $|A| = 6 \neq 0$, $A$ is non-singular and a unique solution exists.

**Step 3: Compute the cofactor matrix and $\operatorname{adj} A$.**

$$
\text{Cofactor}(A) = \begin{bmatrix} 0 & 3 & 3 \\ 2 & -3 & 1 \\ 2 & 0 & -2 \end{bmatrix} \implies \operatorname{adj} A = \begin{bmatrix} 0 & 2 & 2 \\ 3 & -3 & 0 \\ 3 & 1 & -2 \end{bmatrix}
$$

**Step 4: Find $A^{-1}$ and compute $X = A^{-1}B$.**

$$
A^{-1} = \frac{1}{6} \begin{bmatrix} 0 & 2 & 2 \\ 3 & -3 & 0 \\ 3 & 1 & -2 \end{bmatrix} = \begin{bmatrix} 0 & \frac{1}{3} & \frac{1}{3} \\ \frac{1}{2} & -\frac{1}{2} & 0 \\ \frac{1}{2} & \frac{1}{6} & -\frac{1}{3} \end{bmatrix}
$$

$$
X = \begin{bmatrix} 0 & \frac{1}{3} & \frac{1}{3} \\ \frac{1}{2} & -\frac{1}{2} & 0 \\ \frac{1}{2} & \frac{1}{6} & -\frac{1}{3} \end{bmatrix} \begin{bmatrix} 6 \\ 2 \\ 1 \end{bmatrix} = \begin{bmatrix} 0 + \frac{2}{3} + \frac{1}{3} \\ 3 - 1 + 0 \\ 3 + \frac{1}{3} - \frac{1}{3} \end{bmatrix} = \begin{bmatrix} 1 \\ 2 \\ 3 \end{bmatrix}
$$

Thus, $x = 1$, $y = 2$, $z = 3$.

### Example 2: Determining Consistency When $|A| = 0$

Determine whether the system $x_1 - x_2 + x_3 = 2$, $3x_1 - x_2 + 2x_3 = -6$, $3x_1 + x_2 + x_3 = -18$ has no solution, a unique solution, or infinite solutions.

**Idea / Strategy:** Evaluate $D = |A|$ first. Since $D$ may be zero, compute $D_1, D_2, D_3$ and check if the equations are mutually consistent.

**Step 1: Compute $D = |A|$.**

$$D = \begin{vmatrix} 1 & -1 & 1 \\ 3 & -1 & 2 \\ 3 & 1 & 1 \end{vmatrix} = 1(-1 - 2) - (-1)(3 - 6) + 1(3 + 3) = -3 - 3 + 6 = 0$$

**Step 2: Compute $D_1$, $D_2$, and $D_3$.**

$$
D_1 = \begin{vmatrix} 2 & -1 & 1 \\ -6 & -1 & 2 \\ -18 & 1 & 1 \end{vmatrix} = 2(-1 - 2) + 1(-6 + 36) + 1(-6 - 18) = -6 + 30 - 24 = 0
$$

$$
D_2 = \begin{vmatrix} 1 & 2 & 1 \\ 3 & -6 & 2 \\ 3 & -18 & 1 \end{vmatrix} = 1(-6 + 36) - 2(3 - 6) + 1(-54 + 18) = 30 + 6 - 36 = 0
$$

$$
D_3 = \begin{vmatrix} 1 & -1 & 2 \\ 3 & -1 & -6 \\ 3 & 1 & -18 \end{vmatrix} = 1(18 + 6) + 1(-54 + 18) + 2(3 + 3) = 24 - 36 + 12 = 0
$$

**Step 3: Verify consistency.**

We have $D = D_1 = D_2 = D_3 = 0$. Checking the equations directly: subtracting the first from the second gives $2x_1 + x_3 = -8$, while adding the first and third gives $4x_1 + 2x_3 = -16$, which is just twice $2x_1 + x_3 = -8$.

Therefore, the system is consistent and has **infinite solutions**.

### Example 3: Finding $M^{-1}$ for a Matrix Product

If $A = \begin{bmatrix} 0 & -1 & 2 \\ 2 & -2 & 0 \end{bmatrix}$, $B = \begin{bmatrix} 0 & 1 \\ 1 & 0 \\ 1 & 1 \end{bmatrix}$, and $M = AB$, find $M^{-1}$.

**Idea / Strategy:** Multiply $A$ ($2 \times 3$) and $B$ ($3 \times 2$) to obtain the $2 \times 2$ matrix $M$, then apply $M^{-1} = \frac{\operatorname{adj} M}{|M|}$.

**Step 1: Compute $M = AB$.**

$$M = \begin{bmatrix} 0 & -1 & 2 \\ 2 & -2 & 0 \end{bmatrix} \begin{bmatrix} 0 & 1 \\ 1 & 0 \\ 1 & 1 \end{bmatrix} = \begin{bmatrix} 1 & 2 \\ -2 & 2 \end{bmatrix}$$

**Step 2: Compute $|M|$ and $\operatorname{adj} M$.**

$$|M| = (1)(2) - (2)(-2) = 6 \neq 0, \qquad \operatorname{adj} M = \begin{bmatrix} 2 & -2 \\ 2 & 1 \end{bmatrix}$$

**Step 3: Calculate $M^{-1}$.**

$$M^{-1} = \frac{1}{6} \begin{bmatrix} 2 & -2 \\ 2 & 1 \end{bmatrix} = \begin{bmatrix} \frac{1}{3} & -\frac{1}{3} \\ \frac{1}{3} & \frac{1}{6} \end{bmatrix}$$

---

## 2. Finding the Inverse Using Elementary Row and Column Operations

Let $X, A, B$ be matrices of the same order such that $X = AB$:

- **Elementary Row Operations:** Applying a sequence of row operations to $X = AB$ means applying those operations simultaneously to $X$ (on the LHS) and to the **pre-factor $A$** (on the RHS).
- **Elementary Column Operations:** Applying a sequence of column operations to $X = AB$ means applying those operations simultaneously to $X$ (on the LHS) and to the **post-factor $B$** (on the RHS).

### Row and Column Recipes for $A^{-1}$

1. **Using Elementary Row Operations:** Write $A = IA$. Apply a sequence of **only row operations** until the LHS becomes $I$:
   $$I = BA \implies B = A^{-1}$$
2. **Using Elementary Column Operations:** Write $A = AI$. Apply a sequence of **only column operations** until the LHS becomes $I$:
   $$I = AB \implies B = A^{-1}$$

### Failure Condition

If, after applying one or more elementary row (or column) operations on $A = IA$ (or $A = AI$), you obtain **all zeros in one or more rows (or columns)** of the matrix on the LHS, then **$A^{-1}$ does not exist**.

### Example 4: Computing $A^{-1}$ Using Elementary Row Operations

Obtain the inverse of $A = \begin{bmatrix} 0 & 1 & 2 \\ 1 & 2 & 3 \\ 3 & 1 & 1 \end{bmatrix}$ using elementary row operations.

**Idea / Strategy:** Start with $A = IA$ and reduce the LHS to $I_3$ column by column using only row operations. Keep track of every sign and fraction on the RHS.

**Step 1: Write $A = IA$ and swap $R_1 \leftrightarrow R_2$ to place a $1$ in the $(1, 1)$ position.**

$$\begin{bmatrix} 0 & 1 & 2 \\ 1 & 2 & 3 \\ 3 & 1 & 1 \end{bmatrix} = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix} A \xrightarrow{R_1 \leftrightarrow R_2} \begin{bmatrix} 1 & 2 & 3 \\ 0 & 1 & 2 \\ 3 & 1 & 1 \end{bmatrix} = \begin{bmatrix} 0 & 1 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 1 \end{bmatrix} A$$

**Step 2: Clear Column 1 below Row 1 using $R_3 \to R_3 - 3R_1$.**

$$\begin{bmatrix} 1 & 2 & 3 \\ 0 & 1 & 2 \\ 0 & -5 & -8 \end{bmatrix} = \begin{bmatrix} 0 & 1 & 0 \\ 1 & 0 & 0 \\ 0 & -3 & 1 \end{bmatrix} A$$

**Step 3: Clear Column 2 above and below Row 2 using $R_1 \to R_1 - 2R_2$ and $R_3 \to R_3 + 5R_2$.**

$$\begin{bmatrix} 1 & 0 & -1 \\ 0 & 1 & 2 \\ 0 & 0 & 2 \end{bmatrix} = \begin{bmatrix} -2 & 1 & 0 \\ 1 & 0 & 0 \\ 5 & -3 & 1 \end{bmatrix} A$$

**Step 4: Scale Row 3 using $R_3 \to \frac{1}{2} R_3$.**

$$\begin{bmatrix} 1 & 0 & -1 \\ 0 & 1 & 2 \\ 0 & 0 & 1 \end{bmatrix} = \begin{bmatrix} -2 & 1 & 0 \\ 1 & 0 & 0 \\ \frac{5}{2} & -\frac{3}{2} & \frac{1}{2} \end{bmatrix} A$$

**Step 5: Clear Column 3 above Row 3 using $R_1 \to R_1 + R_3$ and $R_2 \to R_2 - 2R_3$.**

$$\begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix} = \begin{bmatrix} \frac{1}{2} & -\frac{1}{2} & \frac{1}{2} \\ -4 & 3 & -1 \\ \frac{5}{2} & -\frac{3}{2} & \frac{1}{2} \end{bmatrix} A$$

Since the LHS is now $I_3$, we conclude:

$$A^{-1} = \begin{bmatrix} \frac{1}{2} & -\frac{1}{2} & \frac{1}{2} \\ -4 & 3 & -1 \\ \frac{5}{2} & -\frac{3}{2} & \frac{1}{2} \end{bmatrix}$$

### Example 5: Detecting a Singular Matrix (Failure Condition)

Determine whether $A = \begin{bmatrix} 1 & 2 \\ 2 & 4 \end{bmatrix}$ is invertible using elementary row operations.

**Idea / Strategy:** Write $A = IA$ and apply row operations to eliminate the $(2, 1)$ entry.

$$\begin{bmatrix} 1 & 2 \\ 2 & 4 \end{bmatrix} = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix} A \xrightarrow{R_2 \to R_2 - 2R_1} \begin{bmatrix} 1 & 2 \\ 0 & 0 \end{bmatrix} = \begin{bmatrix} 1 & 0 \\ -2 & 1 \end{bmatrix} A$$

Because Row 2 on the LHS is entirely zero, the LHS cannot be reduced to $I_2$. Thus, **$A^{-1}$ does not exist**.

### Example 6: Computing $A^{-1}$ Using Elementary Column Operations

Find the inverse of $A = \begin{bmatrix} 2 & 1 \\ 1 & 1 \end{bmatrix}$ using elementary column operations.

**Idea / Strategy:** Write $A = AI$ and apply only column operations to the LHS and the post-factor $I$.

**Step 1: Write $A = AI$ and apply $C_1 \to C_1 - C_2$.**

$$\begin{bmatrix} 2 & 1 \\ 1 & 1 \end{bmatrix} = A \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix} \xrightarrow{C_1 \to C_1 - C_2} \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix} = A \begin{bmatrix} 1 & 0 \\ -1 & 1 \end{bmatrix}$$

**Step 2: Clear the $(1, 2)$ entry using $C_2 \to C_2 - C_1$.**

$$\begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix} = A \begin{bmatrix} 1 & -1 \\ -1 & 2 \end{bmatrix}$$

Since $I = AB$, we get $A^{-1} = \begin{bmatrix} 1 & -1 \\ -1 & 2 \end{bmatrix}$.

---

## Quick Formula Summary

| Concept | Formula / Rule | Condition / Domain |
| :--- | :--- | :--- |
| Matrix Equation | $AX = B \implies |A|X = (\operatorname{adj} A)B$ | Square coefficient matrix $A$ |
| Unique Solution | $X = A^{-1}B = \frac{(\operatorname{adj} A)B}{|A|}$ | $|A| \neq 0$ (non-singular) |
| Singular Consistent / Inconsistent | $|A| = 0, (\operatorname{adj} A)B = O$ | Infinite solutions or no solution |
| Singular Inconsistent | $|A| = 0, (\operatorname{adj} A)B \neq O$ | No solution (inconsistent) |
| Elementary Row Inverse | $A = IA \longrightarrow I = BA \implies B = A^{-1}$ | Only row operations; no all-zero row on LHS |
| Elementary Column Inverse | $A = AI \longrightarrow I = AB \implies B = A^{-1}$ | Only column operations; no all-zero column on LHS |

---

## Common Mistakes and JEE Traps

1. **Assuming $|A| = 0$ and $(\operatorname{adj} A)B = O$ Always Means Infinite Solutions:**
   - **Wrong:** "Since $|A| = 0$ and $(\operatorname{adj} A)B = O$, the system definitely has infinitely many solutions."
   - **Right:** When $|A| = 0$ and $(\operatorname{adj} A)B = O$, the system can have **either infinite solutions or no solution** (for example, three parallel distinct planes give $\operatorname{adj} A = O$ and $(\operatorname{adj} A)B = O$, yet have no solution). Always check consistency of the equations directly!

2. **Mixing Row and Column Operations While Finding $A^{-1}$:**
   - **Wrong:** Starting with $A = IA$ and applying a row operation followed by a column operation.
   - **Right:** If you start with $A = IA$, use **only row operations**. If you start with $A = AI$, use **only column operations**. Never mix them in the same inverse calculation.

3. **Writing $A = AI$ for Row Operations (or $A = IA$ for Column Operations):**
   - **Wrong:** Using $A = IA$ and applying column operations to $I$.
   - **Right:** Row operations act on the **pre-factor** ($I$ in $A = IA$), while column operations act on the **post-factor** ($I$ in $A = AI$).

---

## Quick Check (Try It Yourself)

### Question 1
If $|A| = 0$ and $(\operatorname{adj} A)B \neq O$ for a system $AX = B$, what can you conclude about the solution set?

<details>
<summary>Show Answer & Explanation</summary>

The system is **inconsistent (has no solution)**.

From $|A|X = (\operatorname{adj} A)B$, the LHS is $0 \cdot X = O$, while the RHS is $(\operatorname{adj} A)B \neq O$. Since $O \neq (\operatorname{adj} A)B$, no vector $X$ can satisfy the equation.

</details>

### Question 2
To find $A^{-1}$ using elementary **column** operations, which matrix equation should you start with, and how do you know if $A^{-1}$ does not exist?

<details>
<summary>Show Answer & Explanation</summary>

Start with **$A = AI$** and apply column operations simultaneously to $A$ on the LHS and $I$ on the RHS until you reach $I = AB$ (where $B = A^{-1}$).

If at any stage you obtain **all zeros in one or more columns** (or rows) of the matrix on the LHS, then $A^{-1}$ does not exist.

</details>

### Question 3
Solve the system $2x + 3y = 5$ and $x - y = 0$ using the matrix method.

<details>
<summary>Show Answer & Explanation</summary>

Write $AX = B$ with $A = \begin{bmatrix} 2 & 3 \\ 1 & -1 \end{bmatrix}$, $X = \begin{bmatrix} x \\ y \end{bmatrix}$, $B = \begin{bmatrix} 5 \\ 0 \end{bmatrix}$.

1. $|A| = 2(-1) - 3(1) = -5 \neq 0$.
2. $\operatorname{adj} A = \begin{bmatrix} -1 & -3 \\ -1 & 2 \end{bmatrix}$, so $A^{-1} = -\frac{1}{5} \begin{bmatrix} -1 & -3 \\ -1 & 2 \end{bmatrix} = \begin{bmatrix} \frac{1}{5} & \frac{3}{5} \\ \frac{1}{5} & -\frac{2}{5} \end{bmatrix}$.
3. $X = A^{-1}B = \begin{bmatrix} \frac{1}{5}(5) + \frac{3}{5}(0) \\ \frac{1}{5}(5) - \frac{2}{5}(0) \end{bmatrix} = \begin{bmatrix} 1 \\ 1 \end{bmatrix}$.

Thus, $x = 1$ and $y = 1$.

</details>

