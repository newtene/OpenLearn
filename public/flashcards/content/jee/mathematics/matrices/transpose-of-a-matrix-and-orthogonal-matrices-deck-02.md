---
deckId: "jee-mathematics-matrices-transpose-of-a-matrix-and-orthogonal-matrices-deck-02"
lessonId: "jee-mathematics-matrices-transpose-of-a-matrix-and-orthogonal-matrices"
title: "Orthogonal Matrices and Advanced Properties"
subject: "Mathematics"
chapter: "Matrices"
description: "Covers orthogonal matrices, determinant properties, column orthogonality, inverse relationships, and advanced JEE problem-solving."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [orthogonal, matrix, definition]
- **Source:** transpose-of-a-matrix-and-orthogonal-matrices.md

**Front:**
What is the precise definition of an orthogonal square matrix $A$ of order $n$?

**Hint:**
How are $A$ and its transpose related when $A$ is orthogonal?

**Solution:**
**Answer:** A square matrix $A$ of order $n$ is called an orthogonal matrix if $A A^T = A^T A = I_n$, where $I_n$ is the identity matrix of order $n$.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [orthogonal, inverse, transpose]
- **Source:** transpose-of-a-matrix-and-orthogonal-matrices.md

**Front:**
If $A$ is an orthogonal matrix, what is its inverse $A^{-1}$ in terms of $A^T$?

**Hint:**
Compare $A A^T = I$ with the definition of matrix inverse.

**Solution:**
**Answer:** $A^{-1} = A^T$. For an orthogonal matrix, its transpose is equal to its inverse.

---

## Card 3
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [orthogonal, determinant, property]
- **Source:** transpose-of-a-matrix-and-orthogonal-matrices.md

**Front:**
What possible values can the determinant of an orthogonal matrix take? Prove it briefly.

**Hint:**
Take determinants on both sides of $A A^T = I$ and use $\det(A^T) = \det(A)$.

**Solution:**
**Answer:** $\det(A) = 1$ or $-1$. 
**Proof:** $\det(A A^T) = \det(I) \implies \det(A)\det(A^T) = 1 \implies (\det(A))^2 = 1 \implies \det(A) = \pm 1$.

---

## Card 4
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [orthogonal, product, closure-property]
- **Source:** transpose-of-a-matrix-and-orthogonal-matrices.md

**Front:**
Prove that if $A$ and $B$ are orthogonal matrices of the same order, then their product $AB$ is also an orthogonal matrix.

**Hint:**
Compute $(AB)(AB)^T$ and use the reversal law and associativity.

**Solution:**
**Answer:** 
1. Consider $(AB)(AB)^T$. By the reversal law, $(AB)^T = B^T A^T$.
2. Substitute into the product: $(AB)(AB)^T = A B B^T A^T$.
3. Since $B$ is orthogonal, $B B^T = I$, giving $A I A^T = A A^T$.
4. Since $A$ is orthogonal, $A A^T = I$, so $(AB)(AB)^T = I$, proving $AB$ is orthogonal.

---

## Card 5
- **Type:** application
- **Difficulty:** medium
- **Tags:** [orthogonal, parameters, equations]
- **Source:** transpose-of-a-matrix-and-orthogonal-matrices.md

**Front:**
If $A = \begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}$, show that $A$ is an orthogonal matrix for any real $\theta$.

**Hint:**
Compute $A A^T$ using trigonometric identities $\sin^2\theta + \cos^2\theta = 1$.

**Solution:**
**Answer:** 
1. $A^T = \begin{bmatrix} \cos\theta & \sin\theta \\ -\sin\theta & \cos\theta \end{bmatrix}$.
2. $A A^T = \begin{bmatrix} \cos^2\theta + \sin^2\theta & \cos\theta\sin\theta - \sin\theta\cos\theta \\ \sin\theta\cos\theta - \cos\theta\sin\theta & \sin^2\theta + \cos^2\theta \end{bmatrix} = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix} = I_2$.
3. Thus, rotation matrices are always orthogonal.

---

## Card 6
- **Type:** application
- **Difficulty:** hard
- **Tags:** [orthogonal, column-vectors, norm]
- **Source:** transpose-of-a-matrix-and-orthogonal-matrices.md

**Front:**
Let $A = \begin{bmatrix} 0 & 2q & r \\ p & q & -r \\ p & -q & r \end{bmatrix}$. If $AA^T = I_3$, find the possible values of $|p|$.

**Hint:**
Use the condition $A^T A = I_3$, which means the columns of $A$ are mutually orthogonal unit vectors.

**Solution:**
**Answer:** 
1. The first column of $A$ is $\begin{bmatrix} 0 \\ p \\ p \end{bmatrix}$.
2. For $A^T A = I_3$, the dot product of the first column with itself must be $1$: $0^2 + p^2 + p^2 = 1$.
3. $2p^2 = 1 \implies p^2 = \frac{1}{2} \implies |p| = \frac{1}{\sqrt{2}}$.

---

## Card 7
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [orthogonal, symmetric, skew-symmetric]
- **Source:** transpose-of-a-matrix-and-orthogonal-matrices.md

**Front:**
Compare the defining matrix equations for a symmetric matrix, a skew-symmetric matrix, and an orthogonal matrix.

**Hint:**
Write $A^T = A$, $A^T = -A$, and $A A^T = I$.

**Solution:**
**Answer:** 
- **Symmetric:** $A^T = A$ (elements symmetric across the main diagonal).
- **Skew-symmetric:** $A^T = -A$ (zeros on diagonal, $a_{ij} = -a_{ji}$).
- **Orthogonal:** $A A^T = I$ (transpose equals inverse, columns form an orthonormal basis).

---

## Card 8
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [orthogonal, non-square, trap]
- **Source:** transpose-of-a-matrix-and-orthogonal-matrices.md

**Front:**
Why can a rectangular matrix $A$ of order $2 \times 3$ never be an orthogonal matrix? Explain the trap.

**Hint:**
Check the dimensionality requirement in the definition of orthogonality.

**Solution:**
**Answer:** Orthogonality is exclusively defined for **square matrices**. If $A$ is $2 \times 3$, then $A^T$ is $3 \times 2$. Their product $A A^T$ is $2 \times 2$ while $A^T A$ is $3 \times 3$, so they can never equal an identity matrix of a single order.

---

## Card 9
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [orthogonal, rotation, geometry]
- **Source:** transpose-of-a-matrix-and-orthogonal-matrices.md

**Front:**
What geometric transformation in 2D Euclidean plane is represented by a $2 \times 2$ orthogonal matrix with determinant $+1$?

**Hint:**
Think about rigid body motions that preserve distances and origin.

**Solution:**
**Answer:** A pure **rotation** about the origin by an angle $\theta$. (Orthogonal matrices with $\det = -1$ represent reflections combined with rotations).

---

## Card 10
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [orthogonal, determinant, mcq]
- **Source:** transpose-of-a-matrix-and-orthogonal-matrices.quiz.json

**Front:**
If $A$ is an orthogonal matrix of order $n$, what are the possible values of $\det(A)$?

**Hint:**
Use $\det(A A^T) = \det(I)$ and $\det(A^T) = \det(A)$.

**Solution:**
**Answer:** **(C) $1$ or $-1$**. Since $\det(A A^T) = \det(A)\det(A^T) = (\det(A))^2 = 1$, the determinant must be either $1$ or $-1$.

---

## Card 11
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [orthogonal, columns, orthonormal]
- **Source:** transpose-of-a-matrix-and-orthogonal-matrices.md

**Front:**
What condition must the column vectors of a square matrix $A$ satisfy for $A$ to be orthogonal?

**Hint:**
Consider the product matrix $A^T A$.

**Solution:**
**Answer:** The column vectors of $A$ must form an **orthonormal set** — meaning each column vector has unit length (norm $1$) and any two distinct column vectors are orthogonal (dot product is $0$).

---

## Card 12
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [orthogonal, transpose, inverse-property]
- **Source:** transpose-of-a-matrix-and-orthogonal-matrices.md

**Front:**
If $A$ is an orthogonal matrix, prove that $A^T$ is also an orthogonal matrix.

**Hint:**
Check whether $(A^T)(A^T)^T = I$.

**Solution:**
**Answer:** 
1. We want to test if $A^T$ is orthogonal by evaluating $(A^T)(A^T)^T$.
2. Since $(A^T)^T = A$, the expression becomes $A^T A$.
3. By the definition of orthogonality for $A$, $A^T A = I$. Hence $A^T$ is orthogonal.

---

## Card 13
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [orthogonal, similarity, powers]
- **Source:** transpose-of-a-matrix-and-orthogonal-matrices.md

**Front:**
If $Q = P A P^T$ where $P$ is an orthogonal matrix, simplify the expression $P^T Q^{n} P$ for any positive integer $n$.

**Hint:**
Compute $Q^2$ by expanding $(P A P^T)(P A P^T)$ and using $P^T P = I$.

**Solution:**
**Answer:** 
1. $Q^2 = (P A P^T)(P A P^T) = P A (P^T P) A P^T = P A I A P^T = P A^2 P^T$.
2. By mathematical induction, $Q^n = P A^n P^T$.
3. Then $P^T Q^n P = P^T (P A^n P^T) P = (P^T P) A^n (P^T P) = I A^n I = A^n$.

---

## Card 14
- **Type:** application
- **Difficulty:** medium
- **Tags:** [transpose, trace, properties]
- **Source:** transpose-of-a-matrix-and-orthogonal-matrices.md

**Front:**
How is the trace of a square matrix $A$ related to the trace of its transpose $A^T$?

**Hint:**
The trace is the sum of main diagonal elements. Does transposing change main diagonal elements?

**Solution:**
**Answer:** $\text{Tr}(A^T) = \text{Tr}(A)$. Transposing swaps off-diagonal entries but leaves the main diagonal entries ($a_{ii}$) completely unchanged.

---

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [transpose, inverse, property-comparison]
- **Source:** transpose-of-a-matrix-and-orthogonal-matrices.md

**Front:**
Compare the transpose property $(AB)^T = B^T A^T$ with the inverse property $(AB)^{-1} = B^{-1} A^{-1}$. Why do they both follow the reversal law?

**Hint:**
Think about how undoing operations (reversing order) works in tandem.

**Solution:**
**Answer:** Both operations reverse the order of multiplication because applying two linear operations sequentially requires reversing them to undo the transformation in the correct reverse sequence.

---

## Card 16
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [orthogonal, sum, trap]
- **Source:** transpose-of-a-matrix-and-orthogonal-matrices.md

**Front:**
If $A$ and $B$ are orthogonal matrices of order $n$, is their sum $A + B$ necessarily an orthogonal matrix? Explain with a counterexample or reasoning.

**Hint:**
Check $(A + B)(A + B)^T$ and see if it simplifies to $I$.

**Solution:**
**Answer:** No, $A + B$ is **not** generally orthogonal. For example, taking $A = I$ and $B = I$, $A + B = 2I$, which has $(2I)(2I)^T = 4I \neq I$. Orthogonality is not closed under matrix addition.

---

## Card 17
- **Type:** application
- **Difficulty:** medium
- **Tags:** [transpose, symmetric-part, skew-symmetric-part]
- **Source:** transpose-of-a-matrix-and-orthogonal-matrices.md

**Front:**
Any square matrix $A$ can be uniquely expressed as the sum of a symmetric matrix $P$ and a skew-symmetric matrix $Q$. Give the formulas for $P$ and $Q$.

**Hint:**
Consider $A + A^T$ and $A - A^T$.

**Solution:**
**Answer:** 
$P = \frac{1}{2}(A + A^T)$ (which is symmetric) and $Q = \frac{1}{2}(A - A^T)$ (which is skew-symmetric), such that $A = P + Q$.

---

## Card 18
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [transpose, skew-symmetric, diagonal]
- **Source:** transpose-of-a-matrix-and-orthogonal-matrices.md

**Front:**
What are the diagonal elements of any skew-symmetric matrix $A$, and why?

**Hint:**
Use the condition $a_{ii} = -a_{ii}$ for diagonal entries.

**Solution:**
**Answer:** All diagonal elements of a skew-symmetric matrix are **zero**. 
**Reason:** Since $A^T = -A$, taking $i = j$ gives $a_{ii} = -a_{ii} \implies 2a_{ii} = 0 \implies a_{ii} = 0$.

---

## Card 19
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [orthogonal, matrix-equation, mcq]
- **Source:** transpose-of-a-matrix-and-orthogonal-matrices.quiz.json

**Front:**
Let $P = \begin{bmatrix} \frac{\sqrt{3}}{2} & \frac{1}{2} \\ -\frac{1}{2} & \frac{\sqrt{3}}{2} \end{bmatrix}$, $A = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}$, and $Q = P A P^T$. What is the matrix $P^T Q^{2005} P$?

**Hint:**
Use the property that $Q^n = P A^n P^T$ and $P^T P = I$.

**Solution:**
**Answer:** **(A) $\begin{bmatrix} 1 & 2005 \\ 0 & 1 \end{bmatrix}$**. Since $P$ is orthogonal ($P^T P = I$), $Q^{2005} = P A^{2005} P^T$, and $P^T Q^{2005} P = A^{2005} = \begin{bmatrix} 1 & 2005 \\ 0 & 1 \end{bmatrix}$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [orthogonal, parameter, mcq]
- **Source:** transpose-of-a-matrix-and-orthogonal-matrices.quiz.json

**Front:**
Let $A = \begin{bmatrix} 0 & 2q & r \\ p & q & -r \\ p & -q & r \end{bmatrix}$. If $AA^T = I_3$, what is the value of $|p|$?

**Hint:**
Use the column vector normalization condition $A^T A = I_3$.

**Solution:**
**Answer:** **(A) $\frac{1}{\sqrt{2}}$**. From the first column of $A$, $0^2 + p^2 + p^2 = 1 \implies 2p^2 = 1 \implies |p| = \frac{1}{\sqrt{2}}$.
