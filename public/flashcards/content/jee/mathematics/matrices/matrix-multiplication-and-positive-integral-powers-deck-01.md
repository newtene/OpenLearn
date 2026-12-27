---
deckId: "jee-mathematics-matrices-matrix-multiplication-and-positive-integral-powers-deck-01"
lessonId: "jee-mathematics-matrices-matrix-multiplication-and-positive-integral-powers"
title: "Matrix Multiplication and Positive Integral Powers Deck 1"
subject: "Mathematics"
chapter: "Matrices"
description: "Core concepts, conformability, row-by-column calculations, properties, and positive integral powers of matrices."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [matrix-multiplication, conformability]
- **Source:** lesson-intro

**Front:**
What is the condition on the orders of two matrices $A_{m \times n}$ and $B_{p \times q}$ for their product $AB$ to be defined (conformable)?

**Hint:**
Compare the column count of the pre-factor with the row count of the post-factor.

**Solution:**
**Answer:** $n = p$
1. For the product $AB$ to exist, the pre-factor $A$ must have the same number of columns as the post-factor $B$ has rows.
2. In $AB = C$, if $A$ is $m \times n$ and $B$ is $p \times q$, then $n = p$, and the resulting product matrix $C$ has order $m \times q$.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [matrix-multiplication, element-formula]
- **Source:** lesson-row-by-column

**Front:**
How is the $(i, j)^{\text{th}}$ entry of the product matrix $AB$ defined using summation notation when $A = [a_{ij}]_{m \times n}$ and $B = [b_{jk}]_{n \times q}$?

**Hint:**
Sum the products of corresponding elements along row $i$ of $A$ and column $j$ of $B$.

**Solution:**
**Answer:** $(AB)_{ij} = \sum_{r=1}^{n} a_{ir} b_{rj}$
1. Pair each element $a_{ir}$ in the $i^{\text{th}}$ row of $A$ with $b_{rj}$ in the $j^{\text{th}}$ column of $B$.
2. Sum these products over the inner dimension $r$ from $1$ to $n$.

---

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [positive-integral-powers, square-matrix]
- **Source:** lesson-positive-integral-powers

**Front:**
Why can positive integral powers like $A^n$ ($n \in \mathbb{N}$) be defined **only** for square matrices?

**Hint:**
Consider the conformability requirement when multiplying a matrix by itself.

**Solution:**
**Answer:** Number of rows must equal number of columns
1. To compute $A \cdot A$, the number of columns of $A$ must equal the number of rows of $A$.
2. This condition holds if and only if $A$ is a square matrix ($n \times n$).

---

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [matrix-multiplication, summation]
- **Source:** lesson-row-by-column

**Front:**
If $A = \begin{bmatrix} 2 & 2 \\ 0 & 2 \end{bmatrix}$ and $B = \begin{bmatrix} -1 & 0 \\ 2 & 2 \end{bmatrix}$, what is the product matrix $AB$?

**Hint:**
Compute $(AB)_{11}, (AB)_{12}, (AB)_{21}, (AB)_{22}$ by row-column dot products.

**Solution:**
**Answer:** $\begin{bmatrix} 2 & 4 \\ 4 & 4 \end{bmatrix}$
1. $(AB)_{11} = 2(-1) + 2(2) = 2$
2. $(AB)_{12} = 2(0) + 2(2) = 4$
3. $(AB)_{21} = 0(-1) + 2(2) = 4$
4. $(AB)_{22} = 0(0) + 2(2) = 4$

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [matrix-equations, solving-matrices]
- **Source:** lesson-row-by-column

**Front:**
If $A + B = \begin{bmatrix} 1 & 2 \\ 2 & 4 \end{bmatrix}$ and $A - B = \begin{bmatrix} 3 & 2 \\ -2 & 0 \end{bmatrix}$, what is the product $AB$?

**Hint:**
Solve for $A$ and $B$ by adding and subtracting the two matrix equations, then multiply $A$ and $B$.

**Solution:**
**Answer:** $\begin{bmatrix} 2 & 4 \\ 4 & 4 \end{bmatrix}$
1. $2A = (A+B) + (A-B) = \begin{bmatrix} 4 & 4 \\ 0 & 4 \end{bmatrix} \implies A = \begin{bmatrix} 2 & 2 \\ 0 & 2 \end{bmatrix}$
2. $2B = (A+B) - (A-B) = \begin{bmatrix} -2 & 0 \\ 4 & 4 \end{bmatrix} \implies B = \begin{bmatrix} -1 & 0 \\ 2 & 2 \end{bmatrix}$
3. $AB = \begin{bmatrix} 2 & 2 \\ 0 & 2 \end{bmatrix}\begin{bmatrix} -1 & 0 \\ 2 & 2 \end{bmatrix} = \begin{bmatrix} 2 & 4 \\ 4 & 4 \end{bmatrix}$

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [matrix-multiplication, scalar-matrix-powers]
- **Source:** lesson-positive-integral-powers

**Front:**
If $A = \begin{bmatrix} 2 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 2 \end{bmatrix}$, what is $A^5$ in terms of $A$?

**Hint:**
Express $A$ as $2I_3$ and use scalar powers of the identity matrix.

**Solution:**
**Answer:** $16A$
1. $A = 2I_3$, so $A^5 = (2I_3)^5 = 2^5 I_3^5 = 32 I_3$.
2. Rewrite $32I_3$ as $16(2I_3) = 16A$.

---

## Card 7
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [binomial-theorem, idempotent-matrix]
- **Source:** lesson-positive-integral-powers

**Front:**
If $A^2 = A$ and $I$ is the identity matrix of the same order, what is the simplified form of $(A + I)^5$?

**Hint:**
Expand using the binomial theorem and use $A^3 = A^4 = A^5 = A$.

**Solution:**
**Answer:** $I + 31A$
1. $(A+I)^5 = I + 5A + 10A^2 + 10A^3 + 5A^4 + A^5$.
2. Since $A^2 = A$, all higher powers $A^k = A$ ($k \ge 2$).
3. Sum coefficients: $1 + (5+10+10+5+1)A = I + 31A$.

---

## Card 8
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [trace, matrix-multiplication]
- **Source:** lesson-properties

**Front:**
Derive why $\operatorname{tr}(AB) = \operatorname{tr}(BA)$ for conformable matrices $A_{m \times n}$ and $B_{n \times m}$.

**Hint:**
Write out the diagonal entries of $AB$ using summation indices and swap the order of summation.

**Solution:**
**Answer:** $\operatorname{tr}(AB) = \sum_{i}\sum_{r} a_{ir}b_{ri} = \sum_{r}\sum_{i} b_{ri}a_{ir} = \operatorname{tr}(BA)$
1. $\operatorname{tr}(AB) = \sum_{i=1}^m (AB)_{ii} = \sum_{i=1}^m \sum_{r=1}^n a_{ir}b_{ri}$.
2. Interchange summation order: $\sum_{r=1}^n \sum_{i=1}^m b_{ri}a_{ir}$.
3. Recognize this as $\sum_{r=1}^n (BA)_{rr} = \operatorname{tr}(BA)$.

---

## Card 9
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [mathematical-induction, matrix-powers]
- **Source:** lesson-positive-integral-powers

**Front:**
If $A = \begin{bmatrix} 3 & -4 \\ 1 & -1 \end{bmatrix}$, outline the inductive step to prove $A^k = \begin{bmatrix} 1 + 2k & -4k \\ k & 1 - 2k \end{bmatrix}$.

**Hint:**
Assume the formula for $A^k$ and compute $A^{k+1} = A^k A$.

**Solution:**
**Answer:** $A^{k+1} = \begin{bmatrix} 1 + 2k & -4k \\ k & 1 - 2k \end{bmatrix}\begin{bmatrix} 3 & -4 \\ 1 & -1 \end{bmatrix} = \begin{bmatrix} 1 + 2(k+1) & -4(k+1) \\ k+1 & 1 - 2(k+1) \end{bmatrix}$
1. Multiply $A^k$ by $A$: $(1+2k)(3) + (-4k)(1) = 3 + 2k = 1 + 2(k+1)$ for $(1,1)$.
2. Similarly compute $(1,2)$, $(2,1)$, and $(2,2)$ entries to establish the $k+1$ form.

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [matrix-multiplication, unknown-variable]
- **Source:** lesson-row-by-column

**Front:**
Find the value of $x$ if $\begin{bmatrix} 1 & x & 2 \end{bmatrix} \begin{bmatrix} 2 & 3 & 1 \\ 0 & 4 & 2 \\ 0 & 3 & 2 \end{bmatrix} \begin{bmatrix} x \\ 1 \\ -1 \end{bmatrix} = [0]$.

**Hint:**
Multiply the first two matrices first to get a $1 \times 3$ row matrix.

**Solution:**
**Answer:** $x = -1$
1. $\begin{bmatrix} 1 & x & 2 \end{bmatrix} \begin{bmatrix} 2 & 3 & 1 \\ 0 & 4 & 2 \\ 0 & 3 & 2 \end{bmatrix} = \begin{bmatrix} 2 & 4x+9 & 2x+5 \end{bmatrix}$.
2. Multiply by $\begin{bmatrix} x \\ 1 \\ -1 \end{bmatrix}$ to get $2x + 4x + 9 - 2x - 5 = 4x + 4$.
3. $4x + 4 = 0 \implies x = -1$.

---

## Card 11
- **Type:** application
- **Difficulty:** hard
- **Tags:** [matrix-polynomial, minimum-n]
- **Source:** lesson-positive-integral-powers

**Front:**
If $P^2 = I - P$ and $P^n = 5I - 8P$ for $n \in \mathbb{N}$, what is the minimum value of $n$?

**Hint:**
Compute successive powers $P^3, P^4, P^5, P^6$ by substituting $P^2 = I - P$.

**Solution:**
**Answer:** $n = 6$
1. $P^3 = P(I-P) = P - P^2 = 2P - I$.
2. $P^4 = P(2P-I) = 2(I-P) - P = 2I - 3P$.
3. $P^5 = P(2I-3P) = 2P - 3(I-P) = 5P - 3I$.
4. $P^6 = P(5P-3I) = 5(I-P) - 3P = 5I - 8P$, matching $n = 6$.

---

## Card 12
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [commutativity, properties]
- **Source:** lesson-properties

**Front:**
Why does the relation $AB = BA$ fail to hold in general for square matrices $A$ and $B$?

**Hint:**
Row-column dot products depend crucially on the pairing order of pre-factor rows and post-factor columns.

**Solution:**
**Answer:** Row-column dot products are order-dependent
1. Matrix multiplication is not commutative ($AB \neq BA$).
2. The elements of $AB$ are dot products of rows of $A$ and columns of $B$, whereas $BA$ uses rows of $B$ and columns of $A$, resulting in different sums.

---

## Card 13
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [cancellation-law, divisors-of-zero]
- **Source:** lesson-properties

**Front:**
How does matrix multiplication differ from scalar multiplication regarding the zero product property ($AB = O$)?

**Hint:**
Think about non-zero matrices multiplying to give a zero matrix.

**Solution:**
**Answer:** $AB = O$ does not imply $A = O$ or $B = O$
1. In scalar algebra, $ab = 0 \implies a = 0$ or $b = 0$.
2. In matrix algebra, two non-zero matrices can be divisors of zero such that their product is the zero matrix $O$.

---

## Card 14
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [binomial-expansion, non-commutative]
- **Source:** lesson-properties

**Front:**
What is the primary condition required to expand $(A + B)^n$ as $\sum_{r=0}^{n} {}^{n}C_r A^{n-r}B^r$ for square matrices $A$ and $B$?

**Hint:**
Check what happens when expanding $(A+B)^2 = A^2 + AB + BA + B^2$.

**Solution:**
**Answer:** $AB = BA$ (matrices must commute)
1. Expanding $(A+B)^2$ yields $A^2 + AB + BA + B^2$.
2. We can combine $AB + BA$ into $2AB$ if and only if $AB = BA$. Without commutativity, the standard binomial theorem fails.

---

## Card 15
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [cancellation-law, singularities]
- **Source:** lesson-properties

**Front:**
Is the cancellation law $AB = AC \implies B = C$ universally valid for non-zero matrices $A$?

**Hint:**
Consider counterexamples where non-zero matrices $A, B, C$ satisfy $AB = AC$ with $B \neq C$.

**Solution:**
**Answer:** No, cancellation fails unless $A$ is non-singular ($|A| \neq 0$)
1. Matrix multiplication lacks general cancellation.
2. $AB = AC$ does not imply $B = C$ even if $A \neq O$, unless $A$ is invertible ($|A| \neq 0$).

---

## Card 16
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [row-by-column, schematic]
- **Source:** lesson-row-by-column

**Asset:** assets/matrix-multiplication-row-by-column.webp

**Front:**
In the schematic row-by-column multiplication diagram, what does pairing row $i$ of matrix $A$ with column $j$ of matrix $B$ produce in the product matrix $AB$?

**Hint:**
Look at how individual entries of the resulting product matrix are constructed.

**Solution:**
**Answer:** The $(i, j)^{\text{th}}$ entry $(AB)_{ij}$
1. Each row of the pre-factor acts like a weight vector and each column of the post-factor acts like data.
2. Their dot product forms the single scalar entry at row $i$, column $j$ of $AB$.

---

## Card 17
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [associativity, diagram]
- **Source:** lesson-properties

**Asset:** assets/matrix-multiplication-associativity.webp

**Front:**
What geometric or algebraic property of matrix multiplication is illustrated by the grouping paths $(AB)C$ versus $A(BC)$ in the associativity diagram?

**Hint:**
Does changing the grouping of matrix products change the final result?

**Solution:**
**Answer:** Associativity: $(AB)C = A(BC)$
1. As long as the matrices are conformable for the multiplications, grouping does not affect the final matrix product.
2. Both evaluation paths yield the exact same resultant matrix.

---

## Card 18
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-derived, matrix-powers]
- **Source:** lesson-quiz

**Front:**
If $A = \begin{bmatrix} 3 & -4 \\ 1 & -1 \end{bmatrix}$, what are the $(1,1)$ and $(1,2)$ entries of $A^k$ ($k \in \mathbb{N}$)?

**Hint:**
Use the induction result $A^k = \begin{bmatrix} 1 + 2k & -4k \\ k & 1 - 2k \end{bmatrix}$.

**Solution:**
**Answer:** $1 + 2k$ and $-4k$
1. From the derived general formula for $A^k$, the top-left element $(1,1)$ is $1 + 2k$.
2. The top-right element $(1,2)$ is $-4k$.

---

## Card 19
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [quiz-derived, matrix-polynomial]
- **Source:** lesson-quiz

**Front:**
A square matrix $P$ satisfies $P^2 = I - P$. If $P^n = 5I - 8P$, what is $n$?

**Hint:**
Compute powers $P^3, P^4, P^5, P^6$ by substituting $P^2 = I - P$.

**Solution:**
**Answer:** $6$
1. $P^3 = 2P - I$
2. $P^4 = 2I - 3P$
3. $P^5 = 5P - 3I$
4. $P^6 = 5I - 8P \implies n = 6$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-derived, conformability]
- **Source:** lesson-quiz

**Front:**
If $A$ is $m \times n$ and $B$ is $n \times m$, why is the product $B^T (A^T)^T$ not defined in general?

**Hint:**
Check the inner dimensions of $B^T$ and $(A^T)^T$.

**Solution:**
**Answer:** Inner dimensions $n$ and $m$ do not match unless $m = n$
1. $B$ is $n \times m \implies B^T$ is $m \times n$.
2. $(A^T)^T = A$ is $m \times n$.
3. For $B^T (A^T)^T$ to be conformable, columns of $B^T$ ($n$) must equal rows of $A$ ($m$), which requires $m = n$.
