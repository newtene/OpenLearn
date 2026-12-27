---
deckId: "jee-mathematics-matrices-adjoint-of-a-square-matrix-deck-01"
lessonId: "jee-mathematics-matrices-adjoint-of-a-square-matrix"
title: "Adjoint of a Square Matrix: Fundamentals and Properties"
subject: "Mathematics"
chapter: "Matrices"
description: "Core definitions, cofactor transposition, fundamental product theorems, and scalar multiplication properties of adjoint matrices."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [matrices, adjoint, cofactor-matrix]
- **Source:** lesson-notes

**Front:** What is the formal definition of the adjoint of a square matrix $A = [a_{ij}]$ of order $n$?

**Hint:** Think about cofactors and transposition.

**Solution:**
**Answer:** The adjoint of $A$, denoted by $\text{adj } A$, is defined as the transpose of the cofactor matrix $[C_{ij}]$ formed by replacing each element $a_{ij}$ with its cofactor $C_{ij}$:
$$\text{adj } A = [C_{ij}]^T$$

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [matrices, adjoint, 2x2-matrices]
- **Source:** lesson-notes

**Front:** What is the direct shortcut formula for finding the adjoint of a $2 \times 2$ matrix $A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$?

**Hint:** Swap two specific entries and change the signs of the other two.

**Solution:**
**Answer:** Interchange the principal diagonal elements ($a$ and $d$) and negate the off-diagonal elements ($b$ and $c$):
$$\text{adj } A = \begin{bmatrix} d & -b \\ -c & a \end{bmatrix}$$

---

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [matrices, adjoint, fundamental-property]
- **Source:** lesson-notes

**Front:** What is the fundamental matrix product identity relating a square matrix $A$ of order $n$ to its adjoint $\text{adj } A$?

**Hint:** The product yields a scalar matrix involving the determinant $|A|$ and identity $I_n$.

**Solution:**
**Answer:** Multiplying $A$ by its adjoint in either order yields the determinant times the identity matrix:
$$A(\text{adj } A) = (\text{adj } A)A = |A| I_n$$

---

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [matrices, adjoint, determinant]
- **Source:** lesson-notes

**Front:** What is the determinant of the adjoint matrix, $|\text{adj } A|$, for a square matrix $A$ of order $n$?

**Hint:** Consider taking the determinant of both sides of $A(\text{adj } A) = |A| I_n$.

**Solution:**
**Answer:** Taking determinants on both sides of $A(\text{adj } A) = |A| I_n$ gives $|A| |\text{adj } A| = |A|^n$, which simplifies to:
$$|\text{adj } A| = |A|^{n-1}$$

---

## Card 5
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [matrices, adjoint, inverse]
- **Source:** lesson-notes

**Front:** How do you derive the formula for the inverse of a non-singular matrix $A$ using its adjoint?

**Hint:** Start with $A(\text{adj } A) = |A| I_n$ and assume $|A| \neq 0$.

**Solution:**
**Answer:** 
1. Begin with the fundamental identity: $A(\text{adj } A) = |A| I_n$.
2. Since $A$ is non-singular ($|A| \neq 0$), divide both sides by $|A|$:
$$A \left( \frac{\text{adj } A}{|A|} \right) = I_n$$
3. By definition of matrix inverse ($AA^{-1} = I_n$), we obtain:
$$A^{-1} = \frac{\text{adj } A}{|A|}$$

---

## Card 6
- **Type:** application
- **Difficulty:** easy
- **Tags:** [matrices, adjoint, computation]
- **Source:** lesson-notes

**Front:** Find $\text{adj } A$ for the $2 \times 2$ matrix $A = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}$.

**Hint:** Apply the swap-and-negate shortcut for $2 \times 2$ matrices.

**Solution:**
**Answer:** 
1. Swap diagonal elements $1$ and $4$: $\begin{bmatrix} 4 & 2 \\ 3 & 1 \end{bmatrix}$.
2. Negate off-diagonal elements $2$ and $3$:
$$\text{adj } A = \begin{bmatrix} 4 & -2 \\ -3 & 1 \end{bmatrix}$$

---

## Card 7
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [matrices, adjoint, transpose]
- **Source:** lesson-notes

**Front:** How is $\text{adj}(A^T)$ related to $(\text{adj } A)^T$ for any square matrix $A$?

**Hint:** Investigate how cofactor transposition and matrix transposition interact.

**Solution:**
**Answer:** They are identical:
$$\text{adj}(A^T) = (\text{adj } A)^T$$
Taking the transpose commutes with taking cofactors.

---

## Card 8
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [matrices, adjoint, scalar-multiplication]
- **Source:** lesson-notes

**Front:** If $A$ is a square matrix of order $n$ and $k$ is a scalar, what is the formula for $\text{adj}(kA)$?

**Hint:** Use the property $|kA| = k^n |A|$ and scale the cofactor expansion.

**Solution:**
**Answer:** Scaling each element of $A$ by $k$ scales each cofactor by $k^{n-1}$, giving:
$$\text{adj}(kA) = k^{n-1} \, \text{adj } A$$

---

## Card 9
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [matrices, adjoint, common-mistakes]
- **Source:** lesson-notes

**Front:** Why is computing a $3 \times 3$ cofactor matrix without taking its transpose a fatal error?

**Hint:** Remember the role of row-to-column indexing in cofactor expansion versus adjugate definition.

**Solution:**
**Answer:** The cofactor of element $a_{ij}$ is placed at position $(i, j)$ in the cofactor matrix $C$. By definition, $\text{adj } A = C^T$, meaning entry $(i, j)$ of $\text{adj } A$ is cofactor $C_{ji}$. Forgetting the transpose leaves you with the cofactor matrix instead of the adjoint.

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [matrices, adjoint, inverse-properties]
- **Source:** lesson-notes

**Front:** What is the adjoint of the inverse matrix, $\text{adj}(A^{-1})$, expressed in terms of $A$ and its determinant $|A|$?

**Hint:** Use $A^{-1} = \frac{\text{adj } A}{|A|}$ and properties of adjoint scaling.

**Solution:**
**Answer:** Since $A^{-1} = \frac{1}{|A|} \text{adj } A$, applying the scalar property $\text{adj}(kA) = k^{n-1}\text{adj } A$ for order $n$ yields:
$$\text{adj}(A^{-1}) = \frac{\text{adj } A}{|A|^2} = (\text{adj } A)^{-1}$$
*(Assuming $n=3$, simplifying to $\frac{\text{adj } A}{|A|^2}$.)*

---

## Card 11
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [matrices, adjoint, singular-matrix]
- **Source:** lesson-notes

**Front:** What is the special name given to a square matrix $A$ whose determinant $|A| = 0$, and what does this imply for its adjoint product $A(\text{adj } A)$?

**Hint:** Think about non-invertible matrices and zero scalar multipliers.

**Solution:**
**Answer:** $A$ is called a **singular matrix**. Since $|A| = 0$, the fundamental product identity becomes:
$$A(\text{adj } A) = 0 \cdot I_n = O$$
(the zero matrix).

---

## Card 12
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [matrices, adjoint, nested-adjoint]
- **Source:** lesson-notes

**Front:** For a square matrix $A$ of order $n$, what is the general formula for the determinant of a nested adjoint, $|\text{adj}(\text{adj } A)|$?

**Hint:** Apply $|\text{adj } X| = |X|^{n-1}$ iteratively with $X = \text{adj } A$.

**Solution:**
**Answer:** 
1. First level: $|\text{adj } A| = |A|^{n-1}$.
2. Second level: $|\text{adj}(\text{adj } A)| = |\text{adj } A|^{n-1} = (|A|^{n-1})^{n-1} = |A|^{(n-1)^2}$.

---

## Card 13
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [matrices, adjoint, product-rule]
- **Source:** lesson-notes

**Front:** Prove the product rule for adjoints: $\text{adj}(AB) = (\text{adj } B)(\text{adj } A)$ for non-singular matrices $A$ and $B$.

**Hint:** Express inverses in terms of adjoints and use $(AB)^{-1} = B^{-1}A^{-1}$.

**Solution:**
**Answer:**
1. We know $AB(\text{adj}(AB)) = |AB| I = |A||B| I$.
2. Also, $AB (\text{adj } B)(\text{adj } A) = A (B \, \text{adj } B)\text{adj } A = A(|B|I)\text{adj } A = |B| A(\text{adj } A) = |B||A|I$.
3. Comparing both expressions and factoring out non-singular scalars gives $\text{adj}(AB) = (\text{adj } B)(\text{adj } A)$.

---

## Card 14
- **Type:** application
- **Difficulty:** medium
- **Tags:** [matrices, adjoint, symmetric-matrix]
- **Source:** lesson-notes

**Front:** If $A$ is a symmetric matrix ($A = A^T$), what can be said about its cofactor matrix $C$ and its adjoint $\text{adj } A$?

**Hint:** Consider transposition symmetry of minors and cofactors.

**Solution:**
**Answer:** If $A$ is symmetric, its cofactor matrix $C$ is also symmetric. Consequently, taking the transpose to form the adjoint gives:
$$\text{adj } A = C^T = C$$
Thus, the adjoint of a symmetric matrix is also symmetric.

---

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [matrices, inverse, adjoint]
- **Source:** lesson-notes

**Front:** Compare the computational complexity and numerical stability of computing $A^{-1}$ directly via Gauss-Jordan elimination versus using $A^{-1} = \frac{\text{adj } A}{|A|}$.

**Hint:** Think about computing $n^2$ determinants of $(n-1) \times (n-1)$ submatrices versus row operations.

**Solution:**
**Answer:** 
- **Adjoint method:** Requires computing $n^2$ cofactors (each being an $(n-1)\times(n-1)$ determinant), making it extremely slow for $n > 3$ ($\mathcal{O}(n!)$ complexity).
- **Gauss-Jordan / LU decomposition:** Scales as $\mathcal{O}(n^3)$ operations and is far more efficient and numerically stable for large matrices.

---

## Card 16
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [matrices, adjoint, common-mistakes]
- **Source:** lesson-notes

**Front:** A student claims that $\text{adj}(A + B) = \text{adj } A + \text{adj } B$. Is this statement correct? Provide a counterexample or reasoning.

**Hint:** Check whether matrix addition distributes over cofactor expansion and transposition.

**Solution:**
**Answer:** **False.** Cofactors involve determinants of submatrices formed by deleting rows and columns, which are non-linear with respect to matrix addition (i.e., $|X + Y| \neq |X| + |Y|$). Thus $\text{adj}(A + B) \neq \text{adj } A + \text{adj } B$ in general.

---

## Card 17
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [matrices, adjoint, cofactor-sign-grid]
- **Source:** lesson-notes

**Front:** What is the standard $3 \times 3$ checkerboard sign grid used when computing cofactor signs $C_{ij} = (-1)^{i+j} M_{ij}$?

**Hint:** Start with $(+1)$ at position $(1,1)$ and alternate signs along rows and columns.

**Solution:**
**Answer:** The sign grid for $(-1)^{i+j}$ in a $3 \times 3$ matrix is:
$$\begin{bmatrix} + & - & + \\ - & + & - \\ + & - & + \end{bmatrix}$$

---

## Card 18
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [matrices, adjoint, jee-question]
- **Source:** lesson-notes

**Front:** If $A$ is a $3 \times 3$ invertible matrix with $|A| = 5$, what is the value of $|\text{adj}(2A)|$?

**Hint:** Use $\text{adj}(kA) = k^{n-1}\text{adj } A$ and $|\text{adj } X| = |X|^{n-1}$.

**Solution:**
**Answer:** 
1. $\text{adj}(2A) = 2^{3-1} \text{adj } A = 4 \, \text{adj } A$.
2. For a $3 \times 3$ matrix $X$, $|4X| = 4^3 |X| = 64 |X|$.
3. Here $|X| = |\text{adj } A| = |A|^{3-1} = 5^2 = 25$.
4. Therefore, $|\text{adj}(2A)| = 64 \times 25 = 1600$.

---

## Card 19
- **Type:** application
- **Difficulty:** hard
- **Tags:** [matrices, adjoint, triangular-matrix]
- **Source:** lesson-notes

**Front:** If $A$ is a lower triangular matrix, what special structure does its adjoint $\text{adj } A$ possess?

**Hint:** Consider where non-zero determinants and cofactors lie when rows/columns are deleted.

**Solution:**
**Answer:** If $A$ is a lower triangular matrix, its cofactor matrix and consequently its adjoint $\text{adj } A$ are **upper triangular matrices** (with the exception of diagonal elements and specific submatrix zero structures). Conversely, the adjoint of an upper triangular matrix is lower triangular.

---

## Card 20
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [matrices, adjoint, transpose-inverse]
- **Source:** lesson-notes

**Front:** What is the relationship between $(\text{adj } A)^{-1}$ and $\text{adj}(A^{-1})$?

**Hint:** Use algebraic manipulation of $A(\text{adj } A) = |A|I$.

**Solution:**
**Answer:** They are equal:
$$(\text{adj } A)^{-1} = \text{adj}(A^{-1}) = \frac{A}{|A|}$$
Both expressions represent the inverse of the adjoint matrix.
