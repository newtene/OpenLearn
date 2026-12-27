---
deckId: "jee-mathematics-matrices-inverse-of-a-matrix-and-cancellation-laws-deck-01"
lessonId: "jee-mathematics-matrices-inverse-of-a-matrix-and-cancellation-laws"
title: "Inverse of a Matrix and Cancellation Laws - Deck 1"
subject: "Mathematics"
chapter: "Matrices"
description: "Core concepts of matrix invertibility, the adjoint formula, reversal laws, transposition of inverses, and elementary properties."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [invertible-matrix, non-singular, determinants]
- **Source:** lesson-notes

**Front:**
What is the exact mathematical definition of an invertible (or non-singular) square matrix $A$ of order $n$?

**Hint:**
Think about the multiplicative counterpart of reciprocal in ordinary numbers and what matrix product must result.

**Solution:**
**Answer:** A square matrix $A$ of order $n$ is invertible if and only if $|A| \neq 0$ and there exists a square matrix $B$ of order $n$ such that $AB = I_n = BA$, where $B$ is denoted as $A^{-1}$.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [inverse-formula, adjoint, determinants]
- **Source:** lesson-notes

**Front:**
State the standard matrix formula for computing the inverse $A^{-1}$ of a non-singular square matrix $A$ in terms of its adjoint and determinant.

**Hint:**
It involves the fundamental adjoint identity $A(\operatorname{adj} A) = |A|I$.

**Solution:**
**Answer:** $A^{-1} = \frac{\operatorname{adj} A}{|A|}$, provided that $|A| \neq 0$.

---

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [singular-matrix, invertibility, determinants]
- **Source:** lesson-notes

**Front:**
Why can a rectangular matrix ($m \times n$ with $m \neq n$) never possess a multiplicative inverse?

**Hint:**
Consider the dimensions required for the matrix products $AB$ and $BA$ to yield identity matrices.

**Solution:**
**Answer:** For $AB = I_n$ and $BA = I_m$ to both be defined and equal to identity matrices, $A$ must be a square matrix of order $n$. Rectangular matrices cannot produce compatible identity matrices on both sides.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [two-by-two, inverse-shortcut, adjoint]
- **Source:** lesson-notes

**Front:**
Write down the explicit shortcut formula for the inverse of a $2 \times 2$ non-singular matrix $A = \begin{bmatrix} p & q \\ r & s \end{bmatrix}$.

**Hint:**
Swap the diagonal elements, negate the off-diagonal elements, and divide by the determinant $ps - qr$.

**Solution:**
**Answer:** $A^{-1} = \frac{1}{ps - qr} \begin{bmatrix} s & -q \\ -r & p \end{bmatrix}$, where $ps - qr \neq 0$.

---

## Card 5
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [adjoint-identity, inverse-derivation, matrix-algebra]
- **Source:** lesson-notes

**Front:**
Derive the formula $A^{-1} = \frac{\operatorname{adj} A}{|A|}$ starting from the fundamental adjoint property $A(\operatorname{adj} A) = |A|I_n$.

**Hint:**
Assume $A$ is non-singular so that $|A| \neq 0$, and pre-multiply both sides by $A^{-1}$ or divide by $|A|$.

**Solution:**
**Answer:** 
1. Start with $A(\operatorname{adj} A) = |A|I_n$.
2. Pre-multiply both sides by $A^{-1}$ to get $A^{-1}A(\operatorname{adj} A) = A^{-1}|A|I_n \implies \operatorname{adj} A = |A|A^{-1}$.
3. Divide by the non-scalar determinant $|A| \neq 0$ to obtain $A^{-1} = \frac{\operatorname{adj} A}{|A|}$.

---

## Card 6
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [reversal-law, inverse-products, matrix-properties]
- **Source:** lesson-notes

**Front:**
State the reversal law for the inverse of the product of two invertible square matrices $A$ and $B$.

**Hint:**
Think of the "socks and shoes" rule when undoing operations.

**Solution:**
**Answer:** $(AB)^{-1} = B^{-1}A^{-1}$.

---

## Card 7
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [reversal-law, proof, associativity]
- **Source:** lesson-notes

**Front:**
Prove the reversal law $(AB)^{-1} = B^{-1}A^{-1}$ using matrix multiplication and associativity.

**Hint:**
Multiply $(AB)$ by $(B^{-1}A^{-1})$ and simplify using $BB^{-1} = I$.

**Solution:**
**Answer:** 
1. Consider the product $(AB)(B^{-1}A^{-1})$.
2. By matrix associativity, group the inner terms: $A(BB^{-1})A^{-1}$.
3. Since $BB^{-1} = I$, this becomes $AIA^{-1} = AA^{-1} = I$.
4. Similarly, $(B^{-1}A^{-1})(AB) = I$, proving $(AB)^{-1} = B^{-1}A^{-1}$.

---

## Card 8
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [transpose, inverse-property, symmetry]
- **Source:** lesson-notes

**Front:**
State the relationship between the inverse of a transpose matrix and the transpose of the inverse matrix, i.e., $(A^T)^{-1}$ in terms of $A^{-1}$.

**Hint:**
Take the transpose of both sides of the defining identity $A A^{-1} = I$.

**Solution:**
**Answer:** $(A^T)^{-1} = (A^{-1})^T$.

---

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [symmetric-matrix, proof, inverse-properties]
- **Source:** lesson-notes

**Front:**
If $A$ is a non-singular symmetric matrix ($A^T = A$), prove that its inverse $A^{-1}$ is also a symmetric matrix.

**Hint:**
Start with $A^T = A$, take the inverse of both sides, and apply $(A^T)^{-1} = (A^{-1})^T$.

**Solution:**
**Answer:** 
1. Given $A^T = A$, take the inverse of both sides: $(A^T)^{-1} = A^{-1}$.
2. Apply the transpose-inverse property $(A^{-1})^T = (A^T)^{-1}$ to get $(A^{-1})^T = A^{-1}$.
3. Thus, $A^{-1}$ is symmetric.

---

## Card 10
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [determinant-of-inverse, scalar-properties]
- **Source:** lesson-notes

**Front:**
How is the determinant of the inverse matrix $|A^{-1}|$ related to the determinant of the original matrix $|A|$?

**Hint:**
Take determinants on both sides of $A A^{-1} = I$.

**Solution:**
**Answer:** $|A^{-1}| = |A|^{-1} = \frac{1}{|A|}$, provided $|A| \neq 0$.

---

## Card 11
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [powers-of-inverse, matrix-powers]
- **Source:** lesson-notes

**Front:**
Express $(A^k)^{-1}$ for any positive integer $k$ in terms of $A^{-1}$.

**Hint:**
Apply the reversal law for product inverses repeatedly to $A \cdot A \dots A$ ($k$ times).

**Solution:**
**Answer:** $(A^k)^{-1} = (A^{-1})^k = A^{-k}$.

---

## Card 12
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [idempotent, inverse, special-matrices]
- **Source:** lesson-notes

**Front:**
What is the inverse of an idempotent matrix $A$ ($A^2 = A$) given that $A$ is invertible ($|A| \neq 0$)?

**Hint:**
Pre-multiply both sides of $A^2 = A$ by $A^{-1}$.

**Solution:**
**Answer:** $A^{-1} = I$ (which further forces $A = I$). If an idempotent matrix is invertible, it must be the identity matrix.

---

## Card 13
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [nilpotent, invertibility, common-mistakes]
- **Source:** lesson-notes

**Front:**
Can a non-zero nilpotent matrix ($A^m = O$ for some integer $m \ge 2$) ever be invertible? Explain why or why not.

**Hint:**
Take the determinant of both sides of $A^m = O$.

**Solution:**
**Answer:** **No, never.** Taking determinants of $A^m = O$ gives $(|A|)^m = 0 \implies |A| = 0$. Since its determinant is zero, a nilpotent matrix is always singular and has no inverse.

---

## Card 14
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [orthogonal-matrix, inverse-transpose]
- **Source:** lesson-notes

**Front:**
If $A$ is an orthogonal matrix ($A A^T = I$), what is its inverse $A^{-1}$ in terms of $A^T$?

**Hint:**
Compare $A A^T = I$ directly with the definition $A A^{-1} = I$.

**Solution:**
**Answer:** $A^{-1} = A^T$.

---

## Card 15
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [involutory-matrix, inverse]
- **Source:** lesson-notes

**Front:**
What is the inverse of an involutory matrix $A$ ($A^2 = I$)?

**Hint:**
Look at the equation $A \cdot A = I$.

**Solution:**
**Answer:** $A^{-1} = A$ (an involutory matrix is its own inverse).

---

## Card 16
- **Type:** application
- **Difficulty:** medium
- **Tags:** [trigonometric-inverse, rotation-matrix]
- **Source:** lesson-notes

**Front:**
Using the definition of inverse, find the inverse of the rotation matrix $F(x) = \begin{bmatrix} \cos x & -\sin x & 0 \\ \sin x & \cos x & 0 \\ 0 & 0 & 1 \end{bmatrix}$.

**Hint:**
Check $F(x)F(-x)$ and evaluate trigonometric identities.

**Solution:**
**Answer:** $[F(x)]^{-1} = F(-x) = \begin{bmatrix} \cos x & \sin x & 0 \\ -\sin x & \cos x & 0 \\ 0 & 0 & 1 \end{bmatrix}$.

---

## Card 17
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [matrix-addition, matrix-multiplication, cancellation]
- **Source:** lesson-notes

**Front:**
Compare cancellation laws in matrix addition versus matrix multiplication. When is multiplication cancellation valid?

**Hint:**
Consider $A + B = A + C$ vs $AB = AC$.

**Solution:**
**Answer:** 
- In addition, $A + B = A + C \implies B = C$ always holds.
- In multiplication, $AB = AC$ (or $BA = CA$) implies $B = C$ **if and only if** $A$ is non-singular ($|A| \neq 0$).

---

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [singular-matrix, zero-divisors, cancellation-trap]
- **Source:** lesson-notes

**Front:**
True or False: If $AB = AC$ for non-zero matrices $A, B, C$, then $B$ must equal $C$. Justify your answer.

**Hint:**
Think about singular matrices and zero divisors in matrix algebra.

**Solution:**
**Answer:** **False.** This is only true if $|A| \neq 0$. If $A$ is singular ($|A| = 0$), $AB = AC$ can hold even when $B \neq C$ because $A^{-1}$ does not exist to cancel $A$.

---

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [symmetric-matrix, assets, visualization]
- **Asset:** assets/symmetric-matrix.webp
- **Source:** lesson-notes

**Front:**
Referring to the structural diagram of a symmetric matrix ($A^T = A$), what property does its inverse $A^{-1}$ inherit when $A$ is non-singular?

**Hint:**
Check Property 2 and Example 5 regarding transpose and inverse preservation.

**Solution:**
**Answer:** When a symmetric matrix $A$ is non-singular ($|A| \neq 0$), its inverse $A^{-1}$ is also a symmetric matrix because $(A^{-1})^T = (A^T)^{-1} = A^{-1}$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-derived, multiple-choice, product-inverse]
- **Source:** lesson-notes

**Front:**
If $A$, $B$, and $C$ are invertible square matrices of the same order, what is the simplified expansion for $(ABC)^{-1}$?

**Hint:**
Apply the generalized reversal law $(A_1 A_2 \dots A_n)^{-1} = A_n^{-1} \dots A_2^{-1} A_1^{-1}$.

**Solution:**
**Answer:** $(ABC)^{-1} = C^{-1}B^{-1}A^{-1}$, reversing the order of all three inverted matrices.
