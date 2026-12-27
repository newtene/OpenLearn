---
deckId: "jee-mathematics-matrices-transpose-of-a-matrix-and-orthogonal-matrices-deck-01"
lessonId: "jee-mathematics-matrices-transpose-of-a-matrix-and-orthogonal-matrices"
title: "Transpose Properties and Symmetric Matrices"
subject: "Mathematics"
chapter: "Matrices"
description: "Covers the definition, order changes, fundamental algebraic properties of matrix transposes, and symmetric/skew-symmetric matrices."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [transpose, order, rows-columns]
- **Source:** transpose-of-a-matrix-and-orthogonal-matrices.md

**Front:**
What is the definition of the transpose of a matrix $A = [a_{ij}]_{m \times n}$, and what is the order of $A^T$?

**Hint:**
Think about interchanging the role of rows and columns.

**Solution:**
**Answer:** The transpose of $A$, denoted by $A^T$ or $A'$, is the matrix obtained by interchanging the rows and columns of $A$. If $A$ has order $m \times n$, then $A^T$ has order $n \times m$, and its $(i, j)^{\text{th}}$ element is given by $(A^T)_{ij} = a_{ji}$.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [transpose, double-transpose, property]
- **Source:** transpose-of-a-matrix-and-orthogonal-matrices.md

**Front:**
State the double transpose property for any matrix $A$.

**Hint:**
What happens when you flip rows and columns twice?

**Solution:**
**Answer:** For any matrix $A$ of order $m \times n$, $(A^T)^T = A$. Transposing twice returns the matrix to its original form because $(a_{ji})_{m \times n} = a_{ij}$.

---

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [transpose, scalar-multiple, property]
- **Source:** transpose-of-a-matrix-and-orthogonal-matrices.md

**Front:**
How does the transpose operation interact with scalar multiplication, i.e., what is $(kA)^T$ for any scalar $k$?

**Hint:**
Scalar multiplication scales every entry independently of its row/column position.

**Solution:**
**Answer:** $(kA)^T = k A^T$ for any scalar $k$ and matrix $A$. Scaling a matrix before or after taking the transpose yields identical results.

---

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [transpose, addition, property]
- **Source:** transpose-of-a-matrix-and-orthogonal-matrices.md

**Front:**
What is the transpose of the sum of two matrices $A$ and $B$ of the same order, i.e., $(A + B)^T$?

**Hint:**
Consider the $(i, j)^{\text{th}}$ entry of the sum $(A + B)$.

**Solution:**
**Answer:** $(A + B)^T = A^T + B^T$, provided $A$ and $B$ are conformable for addition (i.e., have the exact same order).

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [transpose, multiplication, reversal-law]
- **Source:** transpose-of-a-matrix-and-orthogonal-matrices.md

**Front:**
State the reversal law for the transpose of the product of two conformable matrices $A$ and $B$.

**Hint:**
Does $(AB)^T$ equal $A^T B^T$ or $B^T A^T$? Check dimensions.

**Solution:**
**Answer:** $(AB)^T = B^T A^T$. The order of multiplication reverses because matrix dimension matching requires the inner dimensions to align correctly.

---

## Card 6
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [transpose, product, proof]
- **Source:** transpose-of-a-matrix-and-orthogonal-matrices.md

**Front:**
Outline the step-by-step proof of the reversal law $(AB)^T = B^T A^T$ using summation notation.

**Hint:**
Express the $(i, j)^{\text{th}}$ entry of $(AB)^T$ as $(AB)_{ji}$ and expand using the matrix multiplication sum.

**Solution:**
**Answer:** 
1. Let $A = [a_{jr}]$ and $B = [b_{ri}]$. The $(i, j)$ entry of $(AB)^T$ is $(AB)_{ji} = \sum_{r} a_{jr} b_{ri}$.
2. Since scalar multiplication commutes, rewrite the product of numbers as $b_{ri} a_{jr}$.
3. Recognize $b_{ri} = (B^T)_{ir}$ and $a_{jr} = (A^T)_{rj}$.
4. Thus, $\sum_{r} (B^T)_{ir} (A^T)_{rj} = (B^T A^T)_{ij}$, proving $(AB)^T = B^T A^T$.

---

## Card 7
- **Type:** application
- **Difficulty:** easy
- **Tags:** [transpose, order, dimensions]
- **Source:** transpose-of-a-matrix-and-orthogonal-matrices.md

**Front:**
If $A$ is a matrix of order $3 \times 5$, what is the order of $A^T$, and which element of $A$ is located at the $(2, 4)$ position of $A^T$?

**Hint:**
Transpose swaps row index and column index.

**Solution:**
**Answer:** The order of $A^T$ is $5 \times 3$. The $(2, 4)$ element of $A^T$ is $(A^T)_{24} = a_{42}$, which corresponds to the element at Row 4, Column 2 of $A$.

---

## Card 8
- **Type:** application
- **Difficulty:** medium
- **Tags:** [transpose, matrix-product, conformability]
- **Source:** transpose-of-a-matrix-and-orthogonal-matrices.md

**Front:**
If $A$ has order $m \times n$ and $B$ has order $n \times m$ (where $m \ne n$), determine whether the product $B^T (A^T)^T$ is defined and state its order if defined.

**Hint:**
Simplify $(A^T)^T$ first and check inner dimensions.

**Solution:**
**Answer:** 
1. $(A^T)^T = A$, which has order $m \times n$.
2. $B$ has order $n \times m$, so $B^T$ has order $m \times n$.
3. In the product $B^T (A^T)^T$, the pre-factor has order $m \times n$ and the post-factor has order $m \times n$. The inner dimensions do not match since $m \ne n$, so the product is **not defined**.

---

## Card 9
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [symmetric, skew-symmetric, transpose]
- **Source:** transpose-of-a-matrix-and-orthogonal-matrices.md

**Front:**
Compare symmetric and skew-symmetric matrices in terms of their transpose condition and main diagonal entries.

**Hint:**
Recall the equations $A^T = A$ and $A^T = -A$.

**Solution:**
**Answer:** 
1. **Symmetric matrix:** Satisfies $A^T = A$; its diagonal entries can be any numbers, and elements satisfy $a_{ij} = a_{ji}$.
2. **Skew-symmetric matrix:** Satisfies $A^T = -A$; its main diagonal entries must all be strictly zero, and elements satisfy $a_{ij} = -a_{ji}$.

---

## Card 10
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [transpose, product, reversal-law]
- **Source:** transpose-of-a-matrix-and-orthogonal-matrices.md

**Front:**
What is the common beginner mistake when evaluating the transpose of a triple product $(ABC)^T$, and what is the correct expansion?

**Hint:**
Remember that every factor's position in the product reverses.

**Solution:**
**Answer:** 
1. **Mistake:** Writing $(ABC)^T = A^T B^T C^T$ (keeping the original order).
2. **Correct expansion:** By applying the reversal law successively, $(ABC)^T = ((AB)C)^T = C^T (AB)^T = C^T B^T A^T$.

---

## Card 11
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [transpose, geometry, visual]
- **Source:** transpose-of-a-matrix-and-orthogonal-matrices.md
- **Asset:** assets/matrix-transpose.gif

**Front:**
Describe how the geometric layout of rows and columns transforms when passing from a matrix $A$ to its transpose $A^T$ as shown in the animation asset.

**Hint:**
Think of reflecting elements across the main diagonal.

**Solution:**
**Answer:** 
1. The rows of matrix $A$ become the columns of matrix $A^T$.
2. Diagonal elements ($a_{ii}$) remain fixed in their positions, while off-diagonal elements $a_{ij}$ and $a_{ji}$ swap places across the main diagonal.

---

## Card 12
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [transpose, order, mcq]
- **Source:** transpose-of-a-matrix-and-orthogonal-matrices.quiz.json

**Front:**
If $A = [a_{ij}]$ is a matrix of order $3 \times 5$, what is the order of $A^T$ and which element of $A$ appears at the $(4, 2)$ position of $A^T$?

**Hint:**
Check the row and column swap rule for transpose.

**Solution:**
**Answer:** **(A) Order $5 \times 3$, element $a_{24}$**. The order becomes $5 \times 3$, and $(A^T)_{42} = a_{24}$. Wait, let's verify exact question wording: the question asks about $(4, 2)$ position of $A^T$ which is $a_{24}$. Option A correctly states Order $5 \times 3$, element $a_{24}$.

---

## Card 13
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [symmetric, matrix, definition]
- **Source:** transpose-of-a-matrix-and-orthogonal-matrices.md

**Front:**
When is a square matrix $A$ said to be symmetric? Give a mathematical condition.

**Hint:**
Does transposing a symmetric matrix change it?

**Solution:**
**Answer:** A square matrix $A$ is said to be symmetric if $A^T = A$. This implies that every element $a_{ij}$ equals $a_{ji}$ for all $i$ and $j$.

---

## Card 14
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [symmetric, skew-symmetric, decomposition]
- **Source:** transpose-of-a-matrix-and-orthogonal-matrices.md

**Front:**
State the formula that expresses any square matrix $A$ as the sum of a symmetric matrix and a skew-symmetric matrix.

**Hint:**
Construct terms involving $A + A^T$ and $A - A^T$.

**Solution:**
**Answer:** Any square matrix $A$ can be uniquely expressed as $A = P + Q$, where $P = \frac{1}{2}(A + A^T)$ is symmetric and $Q = \frac{1}{2}(A - A^T)$ is skew-symmetric.

---

## Card 15
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [symmetric, skew-symmetric, proof]
- **Source:** transpose-of-a-matrix-and-orthogonal-matrices.md

**Front:**
Prove that for any square matrix $A$, the matrix $P = \frac{1}{2}(A + A^T)$ is always symmetric.

**Hint:**
Take the transpose of $P$ and use linearity properties of transpose.

**Solution:**
**Answer:** 
1. Consider $P^T = \left(\frac{1}{2}(A + A^T)\right)^T$.
2. By scalar and addition properties, $P^T = \frac{1}{2}(A^T + (A^T)^T)$.
3. Since $(A^T)^T = A$, $P^T = \frac{1}{2}(A^T + A) = \frac{1}{2}(A + A^T) = P$.
4. Thus $P^T = P$, proving $P$ is symmetric.

---

## Card 16
- **Type:** application
- **Difficulty:** medium
- **Tags:** [symmetric, trace, matrix-properties]
- **Source:** transpose-of-a-matrix-and-orthogonal-matrices.md

**Front:**
If $A$ is a square matrix, what is the relationship between $\text{Tr}(A)$ and $\text{Tr}(A^T)$?

**Hint:**
Trace is the sum of diagonal elements.

**Solution:**
**Answer:** $\text{Tr}(A) = \text{Tr}(A^T)$. Transposing a matrix leaves its main diagonal entries completely unchanged, so their sum (the trace) remains identical.

---

## Card 17
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [symmetric, skew-symmetric, eigenvalues]
- **Source:** transpose-of-a-matrix-and-orthogonal-matrices.md

**Front:**
Compare the nature of eigenvalues for real symmetric matrices versus real skew-symmetric matrices.

**Hint:**
Think about real numbers versus pure imaginary numbers.

**Solution:**
**Answer:** 
1. **Real symmetric matrices:** All eigenvalues are strictly **real numbers**.
2. **Real skew-symmetric matrices:** All eigenvalues are either **zero** or **purely imaginary numbers**.

---

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [skew-symmetric, determinant, odd-order]
- **Source:** transpose-of-a-matrix-and-orthogonal-matrices.md

**Front:**
What is the determinant of any skew-symmetric matrix of odd order (e.g., $3 \times 3$)? Explain why.

**Hint:**
Use $\det(A^T) = \det(-A) = (-1)^n \det(A)$ where $n$ is odd.

**Solution:**
**Answer:** 
1. The determinant is **zero**.
2. **Reason:** $\det(A^T) = \det(-A) = (-1)^n \det(A)$. For an odd order $n$, $(-1)^n = -1$, so $\det(A) = -\det(A) \implies 2\det(A) = 0 \implies \det(A) = 0$.

---

## Card 19
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [skew-symmetric, diagonal-elements]
- **Source:** transpose-of-a-matrix-and-orthogonal-matrices.md

**Front:**
Why must all diagonal elements of a skew-symmetric matrix be equal to zero?

**Hint:**
Set $i = j$ in the defining relation $a_{ij} = -a_{ji}$.

**Solution:**
**Answer:** 
1. By definition of skew-symmetry, $a_{ij} = -a_{ji}$ for all $i, j$.
2. For any diagonal element, $i = j$, which gives $a_{ii} = -a_{ii}$.
3. Adding $a_{ii}$ to both sides yields $2a_{ii} = 0 \implies a_{ii} = 0$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [transpose, product, mcq]
- **Source:** transpose-of-a-matrix-and-orthogonal-matrices.quiz.json

**Front:**
Let $A = \begin{bmatrix} 2 & -1 \\ -7 & 4 \end{bmatrix}$ and $B = \begin{bmatrix} 4 & 1 \\ 7 & 2 \end{bmatrix}$. What is the product $B^T A^T$?

**Hint:**
Use the reversal law $(AB)^T = B^T A^T$ or compute $A^T$ and $B^T$ directly and multiply them.

**Solution:**
**Answer:** **(B) an identity matrix**. $B^T A^T = (AB)^T$. Computing $AB = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}$, and its transpose is $\begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}$, which is the identity matrix $I_2$.
