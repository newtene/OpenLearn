---
deckId: "jee-mathematics-matrices-system-of-linear-equations-and-elementary-operations-deck-01"
lessonId: "jee-mathematics-matrices-system-of-linear-equations-and-elementary-operations"
title: "System of Linear Equations and Elementary Operations Deck 1"
subject: "Mathematics"
chapter: "Matrices"
description: "Core concepts, matrix method formulations, consistency criteria, uniqueness of solutions, and elementary row and column operations."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [matrix-method, linear-equations, fundamentals]
- **Source:** lesson-introduction

**Front:** What is the standard matrix equation representation for a system of three linear equations in three variables $x, y, z$?

**Hint:** Think about separating the coefficients, the variable column vector, and the constant column vector into three distinct matrices $A$, $X$, and $B$.

**Solution:**
**Answer:** $AX = B$
1. $A$ is the $3 \times 3$ coefficient matrix $\begin{bmatrix} a_1 & b_1 & c_1 \\ a_2 & b_2 & c_2 \\ a_3 & b_3 & c_3 \end{bmatrix}$.
2. $X$ is the column vector of variables $\begin{bmatrix} x \\ y \\ z \end{bmatrix}$.
3. $B$ is the column vector of constants $\begin{bmatrix} d_1 \\ d_2 \\ d_3 \end{bmatrix}$.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [matrix-method, unique-solution, inverse]
- **Source:** section-1-matrix-method

**Front:** What is the explicit formula for the unique solution vector $X$ of the linear system $AX = B$ when the coefficient matrix $A$ is non-singular ($|A| \neq 0$)?

**Hint:** Express the solution by pre-multiplying both sides by the inverse of $A$.

**Solution:**
**Answer:** $X = A^{-1}B = \frac{(\operatorname{adj} A)B}{|A|}$
1. Since $|A| \neq 0$, the inverse $A^{-1} = \frac{\operatorname{adj} A}{|A|}$ exists.
2. Pre-multiplying $AX = B$ by $A^{-1}$ yields $X = A^{-1}B$.
3. Substituting the adjoint formula gives $\frac{(\operatorname{adj} A)B}{|A|}$.

---

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [consistency, singular-matrix, adjoint]
- **Source:** section-1-matrix-method

**Front:** What condition must a singular coefficient matrix $A$ ($|A| = 0$) satisfy for the linear system $AX = B$ to be consistent with infinitely many solutions?

**Hint:** Consider the fundamental matrix equation derived from $(\operatorname{adj} A)AX = (\operatorname{adj} A)B$, which becomes $|A|X = (\operatorname{adj} A)B$.

**Solution:**
**Answer:** $(\operatorname{adj} A)B = O$
1. Pre-multiplying $AX = B$ by $\operatorname{adj} A$ gives $|A|X = (\operatorname{adj} A)B$.
2. When $|A| = 0$, the left-hand side vanishes to the zero matrix $O$.
3. For consistency, the right-hand side $(\operatorname{adj} A)B$ must also be the zero matrix $O$, yielding an identity $0 = 0$ that allows infinitely many solutions.

---

## Card 4
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [consistency, no-solution, inconsistent-system]
- **Source:** section-1-matrix-method

**Front:** If $|A| = 0$ and $(\operatorname{adj} A)B \neq O$ for a linear system $AX = B$, what can be concluded about the system's solutions?

**Hint:** Evaluate the matrix equation $|A|X = (\operatorname{adj} A)B$ when the LHS is strictly zero and the RHS is non-zero.

**Solution:**
**Answer:** The system is inconsistent and has no solution.
1. When $|A| = 0$, the left-hand side of $|A|X = (\operatorname{adj} A)B$ becomes the zero matrix $O$.
2. Because $(\operatorname{adj} A)B \neq O$, the equation reduces to $O = \text{non-zero matrix}$, which is a contradiction.
3. Therefore, no values of $x, y, z$ can satisfy the system.

---

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [elementary-operations, row-operations, inverse]
- **Source:** section-2-elementary-operations

**Front:** When computing the inverse $A^{-1}$ using elementary **row** operations, which starting matrix equation must be written and what is the target form?

**Hint:** Remember that row operations act on the pre-factor $A$ in $A = IA$.

**Solution:**
**Answer:** Start with $A = IA$ and transform it into $I = BA$ (where $B = A^{-1}$).
1. Write the initial relation $A = IA$.
2. Apply a sequence of valid elementary row operations exclusively to the LHS ($A$) and the pre-factor matrix $I$ on the RHS.
3. Once the LHS is reduced to the identity matrix $I$, the RHS matrix becomes $A^{-1}$.

---

## Card 6
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [elementary-operations, column-operations, inverse]
- **Source:** section-2-elementary-operations

**Front:** When computing the inverse $A^{-1}$ using elementary **column** operations, which starting matrix equation must be written and what is the target form?

**Hint:** Column operations act on the post-factor $A$ in $A = AI$.

**Solution:**
**Answer:** Start with $A = AI$ and transform it into $I = AB$ (where $B = A^{-1}$).
1. Write the initial relation $A = AI$.
2. Apply a sequence of valid elementary column operations exclusively to the LHS ($A$) and the post-factor matrix $I$ on the RHS.
3. Once the LHS is reduced to the identity matrix $I$, the RHS matrix becomes $A^{-1}$.

---

## Card 7
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [matrix-method, adjoint, derivation]
- **Source:** section-1-matrix-method

**Front:** Derive the fundamental matrix equation $|A|X = (\operatorname{adj} A)B$ starting from the linear system $AX = B$.

**Hint:** Pre-multiply both sides of $AX = B$ by $\operatorname{adj} A$ and use the property $(\operatorname{adj} A)A = |A|I$.

**Solution:**
**Answer:** Pre-multiplying $AX = B$ by $\operatorname{adj} A$ gives $(\operatorname{adj} A)(AX) = (\operatorname{adj} A)B$.
1. By associativity, $((\operatorname{adj} A)A)X = (\operatorname{adj} A)B$.
2. Substitute the fundamental property $(\operatorname{adj} A)A = |A|I$ into the LHS.
3. This yields $|A|I X = (\operatorname{adj} A)B$, which simplifies to $|A|X = (\operatorname{adj} A)B$.

---

## Card 8
- **Type:** application
- **Difficulty:** medium
- **Tags:** [matrix-method, unique-solution, computation]
- **Source:** example-1

**Front:** Given the linear system $x + y + z = 6$, $x - y + z = 2$, and $2x + y - z = 1$, what is the computed determinant $|A|$ and the resulting value of $x$?

**Hint:** Compute $|A|$ by expanding along the first row: $1(1 - 1) - 1(-1 - 2) + 1(1 + 2)$.

**Solution:**
**Answer:** $|A| = 6$ and $x = 1$
1. The coefficient determinant is $|A| = 0 - 1(-3) + 1(3) = 6$.
2. Using $X = A^{-1}B = \frac{1}{|A|} (\operatorname{adj} A)B$, the first row of $\operatorname{adj} A$ is $\begin{bmatrix} 0 & 2 & 2 \end{bmatrix}$.
3. Multiplying by $B = \begin{bmatrix} 6 \\ 2 \\ 1 \end{bmatrix}$ gives $0(6) + 2(2) + 2(1) = 6$, so $x = \frac{6}{6} = 1$.

---

## Card 9
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [elementary-operations, failure-condition, singular-matrix]
- **Source:** section-2-elementary-operations

**Front:** While applying elementary row operations to find $A^{-1}$ starting from $A = IA$, you obtain an entire row of zeros on the LHS. What does this signify?

**Hint:** Think about what an all-zero row implies about the determinant of $A$.

**Solution:**
**Answer:** The matrix $A$ is singular ($|A| = 0$) and its inverse $A^{-1}$ does not exist.
1. Elementary row operations preserve the non-singularity or singularity of a matrix.
2. An all-zero row on the LHS indicates that the determinant has dropped to zero.
3. Therefore, $A$ is non-invertible and $A^{-1}$ cannot be found.

---

## Card 10
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [row-operations, column-operations, matrices]
- **Source:** section-2-elementary-operations

**Front:** Contrast the placement of the identity matrix $I$ when setting up elementary **row** operations versus elementary **column** operations to find $A^{-1}$.

**Hint:** Recall where $I$ is placed relative to $A$ in $A = IA$ versus $A = AI$.

**Solution:**
**Answer:** For row operations, $I$ is a **pre-factor** ($A = IA$); for column operations, $I$ is a **post-factor** ($A = AI$).
1. Row operations correspond to pre-multiplication by elementary matrices ($E_k \cdots E_1 A = I$), hence $A = IA$.
2. Column operations correspond to post-multiplication by elementary matrices ($A E_1 \cdots E_k = I$), hence $A = AI$.

---

## Card 11
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [elementary-operations, row-operations, valid-transformations]
- **Source:** section-2-elementary-operations

**Front:** What are the three valid types of elementary row operations that can be performed on a matrix?

**Hint:** Think about swapping rows, scaling a row by a non-zero scalar, and adding a scalar multiple of one row to another.

**Solution:**
**Answer:** Interchanging two rows ($R_i \leftrightarrow R_j$), multiplying a row by a non-zero scalar ($R_i \to k R_i$), and adding a scalar multiple of one row to another ($R_i \to R_i + k R_j$).
1. Interchanging any two rows ($R_i \leftrightarrow R_j$).
2. Multiplying any row by a non-zero constant $k \neq 0$ ($R_i \to k R_i$).
3. Adding a constant multiple of one row to another row ($R_i \to R_i + k R_j$).

---

## Card 12
- **Type:** application
- **Difficulty:** hard
- **Tags:** [matrix-product, inverse, computation]
- **Source:** example-3

**Front:** If $A = \begin{bmatrix} 0 & -1 & 2 \\ 2 & -2 & 0 \end{bmatrix}$, $B = \begin{bmatrix} 0 & 1 \\ 1 & 0 \\ 1 & 1 \end{bmatrix}$, and $M = AB$, what is the matrix $M$?

**Hint:** Perform matrix multiplication of a $2 \times 3$ matrix by a $3 \times 2$ matrix to get a $2 \times 2$ matrix.

**Solution:**
**Answer:** $M = \begin{bmatrix} 1 & 2 \\ -2 & 2 \end{bmatrix}$
1. Compute the entries of $M = AB$:
   $M_{11} = 0(0) + (-1)(1) + 2(1) = 1$.
   $M_{12} = 0(1) + (-1)(0) + 2(1) = 2$.
   $M_{21} = 2(0) + (-2)(1) + 0(1) = -2$.
   $M_{22} = 2(1) + (-2)(0) + 0(1) = 2$.
2. Thus, $M = \begin{bmatrix} 1 & 2 \\ -2 & 2 \end{bmatrix}$.

---

## Card 13
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [inverse, 2x2-matrix, adjoint-shortcut]
- **Source:** example-3

**Front:** What is the inverse of the $2 \times 2$ matrix $M = \begin{bmatrix} 1 & 2 \\ -2 & 2 \end{bmatrix}$?

**Hint:** First compute $|M| = 1(2) - 2(-2) = 6$, then apply the $2 \times 2$ adjoint formula $\frac{1}{|M|} \begin{bmatrix} s & -q \\ -r & p \end{bmatrix}$.

**Solution:**
**Answer:** $M^{-1} = \begin{bmatrix} 1/3 & -1/3 \\ 1/3 & 1/6 \end{bmatrix}$
1. The determinant is $|M| = 2 - (-4) = 6$.
2. The adjoint of $\begin{bmatrix} 1 & 2 \\ -2 & 2 \end{bmatrix}$ is $\begin{bmatrix} 2 & -2 \\ 2 & 1 \end{bmatrix}$.
3. Multiplying by $\frac{1}{6}$ yields $\begin{bmatrix} 2/6 & -2/6 \\ 2/6 & 1/6 \end{bmatrix} = \begin{bmatrix} 1/3 & -1/3 \\ 1/3 & 1/6 \end{bmatrix}$.

---

## Card 14
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [geometry, planes, consistency, mermaid]
- **Source:** section-1-matrix-method
- **Asset:** assets/intersecting-planes.webp

**Front:** Geometrically, what does a linear system of three equations in three variables represent when $|A| \neq 0$?

**Hint:** Think of each linear equation in 3 variables as a planar surface in 3D space.

**Solution:**
**Answer:** Three distinct planes intersecting at a single unique point.
1. Each equation $a_i x + b_i y + c_i z = d_i$ represents a plane in 3D space.
2. When $|A|. \neq 0$, the coefficient matrix is invertible, meaning the normal vectors of the three planes are linearly independent.
3. Consequently, the three planes intersect uniquely at a single point $(x, y, z)$.

---

## Card 15
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [elementary-operations, invariance, product]
- **Source:** section-2-elementary-operations

**Front:** Why does applying an elementary row operation to both $A$ and $I$ in $A = IA$ preserve the validity of the equivalence?

**Hint:** Relate elementary row operations to pre-multiplication by elementary matrices $E_i$.

**Solution:**
**Answer:** Each row operation corresponds to pre-multiplying both sides of the matrix equation by the exact same elementary matrix $E$.
1. If $A = I A$, pre-multiplying both sides by an elementary matrix $E$ gives $(EA) = E(IA) = (EI)A$.
2. Since $E$ is applied to both the LHS matrix $A$ and the RHS pre-factor $I$, the equality $(EA) = (EI)A$ remains identically valid.
3. Successive operations $E_k \cdots E_1 A = (E_k \cdots E_1 I) A$ maintain this invariant.

---

## Card 16
- **Type:** application
- **Difficulty:** medium
- **Tags:** [system-of-equations, infinite-solutions, consistency]
- **Source:** example-2

**Front:** If a $3 \times 3$ linear system yields $D = 0$ and $D_1 = D_2 = D_3 = 0$, does this guarantee that the system has infinitely many solutions? Explain briefly.

**Hint:** Remember that $D = D_1 = D_2 = D_3 = 0$ indicates dependent equations, but you must check whether they represent parallel non-intersecting planes or coincident planes.

**Solution:**
**Answer:** Not strictly; it indicates either infinitely many solutions or no solution, requiring further algebraic consistency checks.
1. When $D = 0$ and all $D_i = 0$, Cramer's rule yields the indeterminate form $\frac{0}{0}$.
2. Further inspection of the equations (e.g., checking linear dependence between rows) is necessary to determine if the planes are coincident (infinite solutions) or parallel and distinct (no solution).

---

## Card 17
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [terminology, non-singular, singular]
- **Source:** section-1-matrix-method

**Front:** What is the distinction between a **non-singular** matrix and a **singular** matrix in the context of solving linear systems?

**Hint:** Look at the value of the determinant $|A|$.

**Solution:**
**Answer:** A non-singular matrix has $|A| \neq 0$ (invertible, unique solution), whereas a singular matrix has $|A| = 0$ (non-invertible, zero or infinite solutions).
1. **Non-singular:** $|A| \neq 0$, $A^{-1}$ exists, $AX = B$ has a unique solution.
2. **Singular:** $|A| = 0$, $A^{-1}$ does not exist, $AX = B$ is either inconsistent or has infinitely many solutions.

---

## Card 18
- **Type:** diagram
- **Difficulty:** hard
- **Tags:** [row-reduction, elementary-operations, flowchart]
- **Source:** section-2-elementary-operations
- **Asset:** assets/row-reduction-elementary-matrices.webp

**Front:** In the visual workflow of row-reducing an invertible matrix using elementary operations, what is the primary goal of column-by-column transformations?

**Hint:** Think about transforming the arbitrary coefficient matrix into the canonical diagonal form with ones on the main diagonal.

**Solution:**
**Answer:** To systematically introduce leading ones down the main diagonal and zeros everywhere else, thereby reducing the matrix to the identity matrix $I$.
1. Column 1 is cleared below the pivot to form $\begin{bmatrix} 1 & * & * \\ 0 & * & * \\ 0 & * & * \end{bmatrix}$.
2. Column 2 pivots are used to clear above and below.
3. Column 3 pivots complete the upper triangle reduction, yielding $I_3$ on the LHS and $A^{-1}$ on the RHS.

---

## Card 19
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [elementary-operations, mixing-operations, error]
- **Source:** section-2-elementary-operations

**Front:** Why is it mathematically invalid to mix elementary row operations and elementary column operations when attempting to find $A^{-1}$ using $A = IA$?

**Hint:** Consider how pre-multiplication (row operations) and post-multiplication (column operations) affect the factors in a matrix product.

**Solution:**
**Answer:** Mixing row and column operations alters the RHS multiplier from $I$, invalidating the equivalence $B = A^{-1}$.
1. Row operations correspond to pre-multiplication ($E A$).
2. Column operations correspond to post-multiplication ($A E$).
3. Applying column operations to $A = IA$ changes the RHS to $I E$, which no longer isolates $A^{-1}$ on the right side.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-review, consistency, matrix-method]
- **Source:** msys-1-adaptation

**Front:** For a system of linear equations $AX = B$, if the determinant of the coefficient matrix $|A| = 0$ and the product $(\operatorname{adj} A)B$ is a non-zero matrix, what can be deduced about the system's geometric configuration of planes in 3D?

**Hint:** Recall that $(\operatorname{adj} A)B \neq O$ when $|A| = 0$ implies inconsistency. What do inconsistent planes look like in 3D?

**Solution:**
**Answer:** The planes are parallel or form a triangular prism with no common intersection point, resulting in no solution.
1. Since $|A| = 0$ and $(\operatorname{adj} A)B \neq O$, the system is inconsistent (no solution).
2. Geometrically in 3D, three planes can be inconsistent either by having at least two parallel planes or by forming a triangular prism where no single line or point is shared by all three.
3. Algebraic check confirms no vector $(x, y, z)$ satisfies all three equations simultaneously.
