---
deckId: "jee-mathematics-determinants-multiplication-of-determinants-deck-01"
lessonId: "jee-mathematics-determinants-multiplication-of-determinants"
title: "Multiplication of Determinants and Cofactor Relations - Deck 1"
subject: "Mathematics"
chapter: "Determinants"
description: "Master cofactor determinant relations, cofactor matrix identities, and determinant multiplication rules for JEE."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [determinants, cofactors, definitions]
- **Source:** public/openlearn/content/jee/mathematics/determinants/multiplication-of-determinants.md

**Front:**
What is the definition of the cofactor $C_{ij}$ of an element $a_{ij}$ in an $n \times n$ determinant, and how is it related to the minor $M_{ij}$?

**Hint:**
Think about removing row $i$ and column $j$ and applying a sign checkerboard based on indices.

**Solution:**
**Answer:**
1. The minor $M_{ij}$ is the determinant of the $(n-1) \times (n-1)$ submatrix obtained by deleting row $i$ and column $j$.
2. The cofactor $C_{ij}$ is defined as $C_{ij} = (-1)^{i+j} M_{ij}$.
3. The sign multiplier alternates between $+1$ and $-1$ depending on whether the sum of the row and column indices $i+j$ is even or odd.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [determinants, cofactors, formula]
- **Source:** public/openlearn/content/jee/mathematics/determinants/multiplication-of-determinants.md

**Front:**
What is the value of the sum of the products of elements of any row (or column) of a determinant with their *own* corresponding cofactors?

**Hint:**
This represents the standard Laplace expansion of a determinant along any row or column.

**Solution:**
**Answer:**
1. For any row $i$ of a determinant $D$, $a_{i1}C_{i1} + a_{i2}C_{i2} + \dots + a_{in}C_{in} = D$.
2. Similarly, for any column $j$, $a_{1j}C_{1j} + a_{2j}C_{2j} + \dots + a_{nj}C_{nj} = D$.
3. This is precisely the Laplace expansion formula used to evaluate the determinant.

---

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [determinants, cofactors, formula]
- **Source:** public/openlearn/content/jee/mathematics/determinants/multiplication-of-determinants.md

**Front:**
What is the value of the sum of the products of elements of any row (or column) of a determinant with the cofactors of a *different* row (or column)?

**Hint:**
Consider what happens when you expand a determinant that has two identical rows.

**Solution:**
**Answer:**
1. For row $i$ and a different row $k$ ($i \neq k$), $a_{i1}C_{k1} + a_{i2}C_{k2} + \dots + a_{in}C_{kn} = 0$.
2. The same property holds for columns: $a_{1j}C_{1m} + a_{2j}C_{2m} + \dots + a_{nj}C_{nm} = 0$ for $j \neq m$.
3. This is because this sum represents the expansion of a determinant with two identical rows (or columns), which is identically zero.

---

## Card 4
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [determinants, cofactor-determinant, definition]
- **Source:** public/openlearn/content/jee/mathematics/determinants/multiplication-of-determinants.md

**Front:**
What is a **cofactor determinant** $D_1$ of an $n \times n$ determinant $D$?

**Hint:**
It is formed by replacing every entry in $D$ with a related scalar quantity.

**Solution:**
**Answer:**
1. Let $D$ be an $n \times n$ determinant whose $(i, j)$ entry is $a_{ij}$.
2. The cofactor determinant $D_1$ is formed by replacing every entry $a_{ij}$ of $D$ with its corresponding cofactor $C_{ij}$.
3. Thus, if $D = \det[a_{ij}]$, then $D_1 = \det[C_{ij}]$.

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [determinants, cofactor-determinant, formula]
- **Source:** public/openlearn/content/jee/mathematics/determinants/multiplication-of-determinants.md

**Front:**
State the fundamental formula relating an $n \times n$ determinant $D$ and its cofactor determinant $D_1$.

**Hint:**
When $n = 3$, $D_1 = D^2$. What is the general power for order $n$?

**Solution:**
**Answer:**
1. The cofactor determinant $D_1$ of an $n \times n$ determinant $D$ satisfies the relation $D_1 = D^{n-1}$.
2. For a $3 \times 3$ determinant ($n = 3$), this gives $D_1 = D^2$.
3. For a $2 \times 2$ determinant ($n = 2$), this gives $D_1 = D$.

---

## Card 6
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [determinants, cofactor-determinant, derivation]
- **Source:** public/openlearn/content/jee/mathematics/determinants/multiplication-of-determinants.md

**Front:**
Outline the key steps in proving that $D_1 = D^{n-1}$ for an $n \times n$ determinant using matrix product properties.

**Hint:**
Consider the product of $D$ and $D_1$ row-by-row, and use the cofactor properties for same vs. different rows.

**Solution:**
**Answer:**
1. Multiply $D$ by $D_1$ row-by-row. The $(i, j)$ entry of the product is $a_{i1}C_{j1} + a_{i2}C_{j2} + \dots + a_{in}C_{jn}$.
2. By cofactor properties, this sum equals $D$ when $i = j$ (diagonal) and $0$ when $i \neq j$ (off-diagonal).
3. Thus, $D \cdot D_1 = \det(\text{diag}(D, D, \dots, D)) = D^n$, which implies $D_1 = D^{n-1}$ (assuming $D \neq 0$, and holding identically by polynomial continuity).

---

## Card 7
- **Type:** application
- **Difficulty:** easy
- **Tags:** [determinants, cofactors, application]
- **Source:** public/openlearn/content/jee/mathematics/determinants/multiplication-of-determinants.md

**Front:**
If $D = \begin{vmatrix} x & 3 & 3 \\ 3 & 3 & x \\ 2 & 3 & 3 \end{vmatrix}$ and $C_{11} = C_{22}$, find the value of $x$.

**Hint:**
Compute $C_{11}$ and $C_{22}$ as $2 \times 2$ determinants and equate them.

**Solution:**
**Answer:**
1. Compute $C_{11} = (-1)^{1+1} \begin{vmatrix} 3 & x \\ 3 & 3 \end{vmatrix} = 9 - 3x$.
2. Compute $C_{22} = (-1)^{2+2} \begin{vmatrix} x & 3 \\ 2 & 3 \end{vmatrix} = 3x - 6$.
3. Equate $9 - 3x = 3x - 6 \implies 6x = 15 \implies x = \frac{5}{2}$.

---

## Card 8
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [determinants, matrices, comparison]
- **Source:** public/openlearn/content/jee/mathematics/determinants/multiplication-of-determinants.md

**Front:**
Compare the cofactor determinant relation $D_1 = D^{n-1}$ with the adjugate determinant property $\det(\text{adj } A) = (\det A)^{n-1}$. Why are they fundamentally the same?

**Hint:**
Recall that the adjugate matrix $\text{adj } A$ is the transpose of the cofactor matrix.

**Solution:**
**Answer:**
1. The adjugate matrix $\text{adj } A$ is the transpose of the cofactor matrix of $A$, i.e., $(\text{adj } A)_{ij} = C_{ji}$.
2. Since $\det(A^T) = \det(A)$, the determinant of the cofactor matrix equals the determinant of the adjugate matrix: $\det(\text{adj } A)$.
3. Therefore, $\det(\text{adj } A) = (\det A)^{n-1}$ is identical to the cofactor determinant relation $D_1 = D^{n-1}$.

---

## Card 9
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [determinants, traps, common-mistakes]
- **Source:** public/openlearn/content/jee/mathematics/determinants/multiplication-of-determinants.md

**Front:**
**Trap Alert:** A student claims that if $D_1$ is the cofactor determinant of a $3 \times 3$ matrix $D$, then $D_1 = D^3$. Explain why this is incorrect and what the correct power is.

**Hint:**
Check the degree of expansion of a $3 \times 3$ determinant when each entry is replaced by a $2 \times 2$ minor.

**Solution:**
**Answer:**
1. Each entry of $D_1$ is a $2 \times 2$ determinant (degree 2 in the entries of $D$). Expanding a $3 \times 3$ determinant with such entries gives degree $3 \times 2 = 6$, which matches $(\det D)^2$, not $(\det D)^3$.
2. The correct formula is $D_1 = D^{n-1}$, which for $n = 3$ yields $D_1 = D^2$.
3. Confusing adjugate matrix scaling $(\text{adj } A = A^{-1} \det A$ or $\det(\text{adj } A) = (\det A)^{n-1}$) with matrix powers is a common JEE pitfall.

---

## Card 10
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [determinants, multiplication, diagram]
- **Asset:** assets/matrix-multiplication.webp
- **Source:** public/openlearn/content/jee/mathematics/determinants/multiplication-of-determinants.md

**Front:**
Referring to the row-by-column multiplication diagram, how is the $(i, j)$ entry of the product of two $3 \times 3$ determinants formed?

**Hint:**
Think of the scalar dot product between components of rows and columns.

**Solution:**
**Answer:**
1. The $(i, j)$ entry of the product determinant is formed by taking the dot product of row $i$ of the first determinant with column $j$ of the second determinant.
2. Specifically, entry $(i, j)$ is $a_{i1}b_{1j} + a_{i2}b_{2j} + a_{i3}b_{3j}$.
3. The overall determinant of the product equals the product of the individual determinants: $\det(AB) = \det(A)\det(B)$.

---

## Card 11
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [determinants, multiplication-modes, formula]
- **Source:** public/openlearn/content/jee/mathematics/determinants/multiplication-of-determinants.md

**Front:**
What are the four valid algebraic pairing modes when multiplying two determinants $D_1$ and $D_2$ of order $n$?

**Hint:**
Rows and columns of the two determinants can be paired in $2 \times 2 = 4$ ways.

**Solution:**
**Answer:**
1. **Row-by-Column:** Row $i$ of $D_1$ with Column $j$ of $D_2$.
2. **Row-by-Row:** Row $i$ of $D_1$ with Row $j$ of $D_2$.
3. **Column-by-Row:** Column $i$ of $D_1$ with Row $j$ of $D_2$.
4. **Column-by-Column:** Column $i$ of $D_1$ with Column $j$ of $D_2$.
5. All four modes yield a determinant whose value equals $\det(D_1) \cdot \det(D_2)$.

---

## Card 12
- **Type:** application
- **Difficulty:** easy
- **Tags:** [determinants, multiplication, application]
- **Source:** public/openlearn/content/jee/mathematics/determinants/multiplication-of-determinants.md

**Front:**
Evaluate the product $\begin{vmatrix} 1 & 2 \\ -1 & 3 \end{vmatrix} \times \begin{vmatrix} 3 & 0 \\ -1 & 4 \end{vmatrix}$ by combining them into a single $2 \times 2$ determinant.

**Hint:**
Use row-by-column multiplication to get the new entries.

**Solution:**
**Answer:**
1. Multiply row-by-column: $\begin{vmatrix} 1(3)+2(-1) & 1(0)+2(4) \\ -1(3)+3(-1) & -1(0)+3(4) \end{vmatrix} = \begin{vmatrix} 1 & 8 \\ -6 & 12 \end{vmatrix}$.
2. Evaluate the determinant: $(1)(12) - (8)(-6) = 12 + 48 = 60$.
3. Verify via individual determinants: $\det(D_1) = 3 - (-2) = 5$, $\det(D_2) = 12 - 0 = 12$, and $5 \times 12 = 60$.

---

## Card 13
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [determinants, reverse-multiplication, formula]
- **Source:** public/openlearn/content/jee/mathematics/determinants/multiplication-of-determinants.md

**Front:**
Explain the **Reverse Multiplication Trick** for factoring a complex $3 \times 3$ determinant where each entry is a sum of products.

**Hint:**
Look for patterns like $a_i x_j + b_i y_j + c_i z_j$ across rows or columns.

**Solution:**
**Answer:**
1. When entries of a determinant are expressed as sums of products (e.g., $a_i x_j + b_i y_j + c_i z_j$), express the determinant as a product of two $3 \times 3$ determinants.
2. Split the matrix into $A \times B$, where $A$ contains the first coefficients and $B$ contains the second factors.
3. If entries have only two terms (e.g., $a_i x_j + b_i y_j$), pad the third slot with $0$, creating a zero row/column in one of the factors, making the entire determinant $0$.

---

## Card 14
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [determinants, vanishing-determinants, derivation]
- **Source:** public/openlearn/content/jee/mathematics/determinants/multiplication-of-determinants.md

**Front:**
Show why a $3 \times 3$ determinant whose every entry is of the form $a_i x_j + b_i y_j$ (only two terms) is identically zero.

**Hint:**
Rewrite the determinant as a product of a $3 \times 3$ matrix and a $3 \times 3$ matrix with a zero row.

**Solution:**
**Answer:**
1. Write the determinant as $\det(AB)$, where $A = \begin{pmatrix} a_1 & b_1 & 0 \\ a_2 & b_2 & 0 \\ a_3 & b_3 & 0 \end{pmatrix}$ and $B = \begin{pmatrix} x_1 & x_2 & x_3 \\ y_1 & y_2 & y_3 \\ 0 & 0 & 0 \end{pmatrix}$.
2. Notice that the third column of $A$ (or third row of $B$) consists entirely of zeros.
3. Therefore, $\det(B) = 0$, which implies $\det(AB) = \det(A) \cdot 0 = 0$.

---

## Card 15
- **Type:** application
- **Difficulty:** hard
- **Tags:** [determinants, quadratic-roots, application]
- **Source:** public/openlearn/content/jee/mathematics/determinants/multiplication-of-determinants.md

**Front:**
Let $\alpha, \beta$ be roots of $ax^2 + bx + c = 0$ and $S_n = \alpha^n + \beta^n$. How does determinant multiplication help evaluate $\begin{vmatrix} 3 & 1+S_1 & 1+S_2 \\ 1+S_1 & 1+S_2 & 1+S_3 \\ 1+S_2 & 1+S_3 & 1+S_4 \end{vmatrix}$?

**Hint:**
Decompose each entry using $1 = 1^n$ and $S_k = 1^k \alpha^k + 1^k \beta^k$ to factor into two Vandermonde-type determinants.

**Solution:**
**Answer:**
1. Rewrite entries as sums of powers: $1 + \alpha^k + \beta^k = (1)(\cdot)^0 + (\alpha)^k + (\beta)^k$.
2. Factor the determinant into the product of two identical Vandermonde determinants: $\begin{vmatrix} 1 & 1 & 1 \\ 1 & \alpha & \beta \\ 1 & \alpha^2 & \beta^2 \end{vmatrix}^2$.
3. The square of this Vandermonde determinant is $(\alpha - \beta)^2(\beta - 1)^2(\alpha - 1)^2$, which simplifies using symmetric root relations to $\frac{(b^2 - 4ac)(a + b + c)^2}{a^4}$.

---

## Card 16
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [determinants, expansion-vs-multiplication, comparison]
- **Source:** public/openlearn/content/jee/mathematics/determinants/multiplication-of-determinants.md

**Front:**
Compare direct cofactor expansion of a $3 \times 3$ determinant with reverse determinant multiplication. When should you choose each method in JEE?

**Hint:**
Consider whether the entries are numerical/simple polynomials vs. symmetric sums or trigonometric products.

**Solution:**
**Answer:**
1. **Direct Expansion:** Best when entries are mostly numbers or simple linear terms with many zeros.
2. **Reverse Multiplication:** Best when entries are complicated sums of products, trigonometric identities, or power sums where direct expansion leads to unmanageable algebraic clutter.
3. Multiplication allows you to spot zero rows/columns or squared Vandermonde structures instantly.

---

## Card 17
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [determinants, traps, row-column-matching]
- **Source:** public/openlearn/content/jee/mathematics/determinants/multiplication-of-determinants.md

**Front:**
**Trap Alert:** When factoring a determinant into $D_1 \times D_2$, a student multiplies row-by-row when the column-by-row pairing was required, leading to mismatched indices. How do you ensure correct row/column alignment?

**Hint:**
Check whether the summation index corresponds to rows of the second factor or columns of the second factor.

**Solution:**
**Answer:**
1. Standard matrix multiplication is **row-by-column**: entry $(i, j)$ is $\sum_k A_{ik} B_{kj}$ (row $i$ of $A$, column $k$ of $B$).
2. If the given sums are over the column index of the first factor and row index of the second, use row-by-row or column-by-column properties accordingly ($\det(AB^T) = \det(A)\det(B)$).
3. Always verify the inner summation index matches the matrix dimension product rule.

---

## Card 18
- **Type:** diagram
- **Difficulty:** hard
- **Tags:** [determinants, cofactor-matrix, diagram]
- **Asset:** assets/matrix-multiplication.webp
- **Source:** public/openlearn/content/jee/mathematics/determinants/multiplication-of-determinants.md

**Front:**
In the context of the cofactor product $D \cdot D_1 = D^3$ illustrated via row-column pairing, explain why off-diagonal terms become zero.

**Hint:**
Relate off-diagonal dot products to the property of multiplying row $i$ by cofactors of row $j$ ($i \neq j$).

**Solution:**
**Answer:**
1. Pairing row $i$ of $D$ with row $j$ of $D_1$ (where rows of $D_1$ are cofactors of $D$) yields $a_{i1}C_{j1} + a_{i2}C_{j2} + a_{i3}C_{j3}$.
2. When $i \neq j$, this sum is the expansion of a determinant with two identical rows, which equals $0$.
3. Thus, off-diagonal elements in $D \cdot D_1$ vanish, leaving $D$ only on the main diagonal.

---

## Card 19
- **Type:** application
- **Difficulty:** medium
- **Tags:** [determinants, cofactors, application]
- **Source:** public/openlearn/content/jee/mathematics/determinants/multiplication-of-determinants.md

**Front:**
Let $D$ be a $3 \times 3$ determinant with $\det D = 5$. Find the determinant of its cofactor matrix $D_1$.

**Hint:**
Use the cofactor determinant power formula for $n = 3$.

**Solution:**
**Answer:**
1. By the cofactor determinant formula, $D_1 = D^{n-1}$.
2. For $n = 3$, $D_1 = D^{3-1} = D^2$.
3. Substituting $\det D = 5$, we get $\det(D_1) = 5^2 = 25$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [determinants, practice-quiz, assessment]
- **Source:** public/openlearn/content/jee/mathematics/determinants/multiplication-of-determinants.md

**Front:**
**Practice Quiz Question:** If $D$ is a non-zero determinant of order 3 and $D_1$ is its cofactor determinant, what is the value of $\det(D_1) \cdot D^{-1}$?

**Hint:**
Substitute $D_1 = D^2$ and simplify the expression in terms of $D$.

**Solution:**
**Answer:**
1. We know that the cofactor determinant of order 3 satisfies $D_1 = D^2$.
2. Therefore, $\det(D_1) = (D^2)^2 = D^4$ (or $D_1 = D^2$, so $\det(D_1) = D^2$ when $D$ is the scalar value of the determinant).
3. Multiplying by $D^{-1}$ gives $D^2 \cdot D^{-1} = D$ (or $D^4 / D = D^3$ depending on matrix vs scalar interpretation; for scalar determinants, $D_1 = D^2 \implies D_1 D^{-1} = D$).
