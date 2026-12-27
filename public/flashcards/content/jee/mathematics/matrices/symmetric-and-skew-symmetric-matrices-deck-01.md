---
deckId: "jee-mathematics-matrices-symmetric-and-skew-symmetric-matrices-deck-01"
lessonId: "jee-mathematics-matrices-symmetric-and-skew-symmetric-matrices"
title: "Symmetric and Skew-Symmetric Matrices Deck 1"
subject: "Mathematics"
chapter: "Matrices"
description: "Core definitions, structural properties, main diagonal behaviors, and distinct entry counts for symmetric and skew-symmetric matrices."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [symmetric-matrices, definition, transpose]
- **Source:** lesson-notes

**Front:**
What is the precise matrix condition for a square matrix $A = [a_{ij}]_{n \times n}$ to be classified as a symmetric matrix?

**Hint:**
Think about how the entries behave when you reflect them across the main diagonal or take the transpose.

**Solution:**
**Answer:**
1. A square matrix $A$ is symmetric if its transpose equals itself: $A = A^T$.
2. In element-wise notation, every pair of conjugate elements must be equal: $a_{ij} = a_{ji}$ for all $i$ and $j$.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [skew-symmetric-matrices, definition, transpose]
- **Source:** lesson-notes

**Front:**
What is the defining matrix equation for a square matrix $A = [a_{ij}]_{n \times n}$ to be classified as a skew-symmetric matrix?

**Hint:**
Consider the relationship between a skew-symmetric matrix and its transpose.

**Solution:**
**Answer:**
1. A square matrix $A$ is skew-symmetric if its transpose equals its negative: $A^T = -A$ (or $A = -A^T$).
2. In element-wise notation, conjugate entries are additive inverses: $a_{ij} = -a_{ji}$ for all $i$ and $j$.

---

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [diagonal-elements, skew-symmetric-matrices]
- **Source:** lesson-notes

**Front:**
What is the mandatory property of all main diagonal elements in any skew-symmetric matrix, and why?

**Hint:**
Set $i = j$ in the defining element-wise relation $a_{ij} = -a_{ji}$.

**Solution:**
**Answer:**
1. All main diagonal elements of a skew-symmetric matrix must be $0$.
2. Setting $i = j$ gives $a_{ii} = -a_{ii}$, which simplifies to $2a_{ii} = 0$, leading to $a_{ii} = 0$.

---

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [symmetric-matrices, distinct-entries, counting]
- **Source:** lesson-notes

**Front:**
What is the formula for the maximum number of distinct (freely choiceable) entries in a symmetric matrix of order $n$?

**Hint:**
Count the $n$ entries on the main diagonal plus the independent entries in the strictly upper triangular region.

**Solution:**
**Answer:**
1. Main diagonal has $n$ entries that can be chosen freely.
2. Strictly upper triangular region has $\frac{n(n - 1)}{2}$ entries (lower triangle is forced by symmetry).
3. Summing these gives $\text{Max distinct entries} = n + \frac{n(n-1)}{2} = \frac{n(n+1)}{2}$.

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [skew-symmetric-matrices, distinct-entries, counting]
- **Source:** lesson-notes

**Front:**
What is the maximum number of distinct (freely choiceable) entries in a skew-symmetric matrix of order $n$?

**Hint:**
Remember that all diagonal elements are fixed at $0$, and entries below the diagonal are negative reflections of those above.

**Solution:**
**Answer:**
1. All $n$ main diagonal elements are fixed at $0$ (zero choice).
2. Strictly upper triangular region has $\frac{n(n - 1)}{2}$ independent entries.
3. Lower triangular entries are strictly determined as negatives of the upper triangle.
4. Total free distinct entries = $\frac{n(n - 1)}{2}$.

---

## Card 6
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [transpose, matrix-properties, symmetric-skew]
- **Source:** lesson-notes

**Front:**
For any square matrix $A$, what are the standard algebraic combinations $P = \frac{1}{2}(A + A^T)$ and $Q = \frac{1}{2}(A - A^T)$ guaranteed to be?

**Hint:**
Take the transpose of each expression and check against their definitions.

**Solution:**
**Answer:**
1. $P = \frac{1}{2}(A + A^T)$ is guaranteed to be a **symmetric matrix** ($P^T = P$).
2. $Q = \frac{1}{2}(A - A^T)$ is guaranteed to be a **skew-symmetric matrix** ($Q^T = -Q$).

---

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [matrix-products, symmetric-matrices]
- **Source:** lesson-notes

**Front:**
If $A$ and $B$ are two symmetric matrices of the same order, what can be stated about the matrix combinations $AB + BA$ and $AB - BA$?

**Hint:**
Apply the transpose operation using $(XY)^T = Y^T X^T$ and note that $A^T = A$ and $B^T = B$.

**Solution:**
**Answer:**
1. $AB + BA$ is always **symmetric**, because $(AB + BA)^T = B^T A^T + A^T B^T = BA + AB = AB + BA$.
2. $AB - BA$ is always **skew-symmetric**, because $(AB - BA)^T = B^T A^T - A^T B^T = BA - AB = -(AB - BA)$.

---

## Card 8
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [determinant, skew-symmetric-matrices, odd-order]
- **Source:** lesson-notes

**Front:**
Show step-by-step why the determinant of any skew-symmetric matrix of odd order must be zero.

**Hint:**
Use $A^T = -A$, take determinants on both sides, and apply $|kA| = k^n |A|$.

**Solution:**
**Answer:**
1. Start with $A^T = -A$ for a skew-symmetric matrix of odd order $n$.
2. Take determinants: $|A^T| = |-A|$.
3. Since $|A^T| = |A|$ and $|-1 \cdot A| = (-1)^n |A|$, we get $|A| = (-1)^n |A|$.
4. Because $n$ is odd, $(-1)^n = -1$, giving $|A| = -|A| \implies 2|A| = 0 \implies |A| = 0$.

---

## Card 9
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [unique-representation, decomposition, proofs]
- **Source:** lesson-notes

**Front:**
Prove that every square matrix $A$ can be uniquely expressed as the sum of a symmetric matrix and a skew-symmetric matrix.

**Hint:**
Write $A = P + Q$ where $P = \frac{1}{2}(A + A^T)$ and $Q = \frac{1}{2}(A - A^T)$, then prove uniqueness by taking transposes.

**Solution:**
**Answer:**
1. **Existence:** Let $P = \frac{1}{2}(A+A^T)$ (symmetric) and $Q = \frac{1}{2}(A-A^T)$ (skew-symmetric). Their sum is $P+Q = \frac{1}{2}(2A) = A$.
2. **Uniqueness:** Suppose $A = P_1 + Q_1$ with $P_1^T = P_1$ and $Q_1^T = -Q_1$.
3. Taking transpose: $A^T = P_1^T + Q_1^T = P_1 - Q_1$.
4. Solving the linear system for $P_1$ and $Q_1$ gives $P_1 = \frac{1}{2}(A+A^T)$ and $Q_1 = \frac{1}{2}(A-A^T)$, proving uniqueness.

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [unknown-entries, symmetric-matrices, problem-solving]
- **Source:** lesson-notes

**Front:**
If $A = \begin{bmatrix} 2 & p & 3 \\ 4 & 5 & q \\ 3 & 1 & 6 \end{bmatrix}$ is a symmetric matrix, find the values of $p$ and $q$.

**Hint:**
Equate conjugate off-diagonal positions using $a_{ij} = a_{ji}$.

**Solution:**
**Answer:**
1. For symmetry, $a_{12} = a_{21} \implies p = 4$.
2. Also, $a_{23} = a_{32} \implies q = 1$.
3. Thus, $p = 4$ and $q = 1$.

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [skew-symmetric-matrices, unknown-entries, problem-solving]
- **Source:** lesson-notes

**Front:**
If $B = \begin{bmatrix} 0 & 2x - 3 & 4 \\ y + 1 & 0 & -5 \\ -4 & 5 & 0 \end{bmatrix}$ is skew-symmetric, determine $x$ and $y$.

**Hint:**
Use the skew-symmetric condition $a_{ij} = -a_{ji}$ for off-diagonal entries.

**Solution:**
**Answer:**
1. Check $(1, 2)$ and $(2, 1)$: $a_{12} = -a_{21} \implies 2x - 3 = -(y + 1)$.
2. Check $(1, 3)$ and $(3, 1)$: $a_{13} = -a_{31} \implies 4 = -(-4)$ (consistent).
3. Check $(2, 3)$ and $(3, 2)$: $a_{23} = -a_{32} \implies -5 = -5$ (consistent).
4. From $a_{21} = y+1$ and $a_{12} = 2x-3$, we have $y+1 = -(2x-3) \implies 2x + y = 2$.

---

## Card 12
- **Type:** application
- **Difficulty:** hard
- **Tags:** [matrix-decomposition, symmetric-skew, calculation]
- **Source:** lesson-notes

**Front:**
Decompose the matrix $A = \begin{bmatrix} 4 & 2 \\ -2 & 6 \end{bmatrix}$ into the sum of a symmetric matrix $P$ and a skew-symmetric matrix $Q$.

**Hint:**
Calculate $A^T$ first, then use $P = \frac{1}{2}(A + A^T)$ and $Q = \frac{1}{2}(A - A^T)$.

**Solution:**
**Answer:**
1. Transpose: $A^T = \begin{bmatrix} 4 & -2 \\ 2 & 6 \end{bmatrix}$.
2. Symmetric part $P = \frac{1}{2}(A + A^T) = \frac{1}{2}\begin{bmatrix} 8 & 0 \\ 0 & 12 \end{bmatrix} = \begin{bmatrix} 4 & 0 \\ 0 & 6 \end{bmatrix}$.
3. Skew-symmetric part $Q = \frac{1}{2}(A - A^T) = \frac{1}{2}\begin{bmatrix} 0 & 4 \\ -4 & 0 \end{bmatrix} = \begin{bmatrix} 0 & 2 \\ -2 & 0 \end{bmatrix}$.

---

## Card 13
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [diagonal-elements, comparison, symmetric-vs-skew]
- **Source:** lesson-notes

**Front:**
Compare the main diagonal element restrictions between a symmetric matrix and a skew-symmetric matrix.

**Hint:**
Look at what $a_{ii} = a_{ii}$ versus $a_{ii} = -a_{ii}$ implies.

**Solution:**
**Answer:**
1. **Symmetric matrix:** $a_{ii} = a_{ii}$ places **zero restriction** on diagonal elements; they can be any real or complex numbers.
2. **Skew-symmetric matrix:** $a_{ii} = -a_{ii} \implies 2a_{ii} = 0$, which **forces all diagonal elements to be exactly zero**.

---

## Card 14
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [determinant, order-parity, comparison]
- **Source:** lesson-notes

**Front:**
Compare how the order parity (even vs. odd order) affects the determinant of a skew-symmetric matrix.

**Hint:**
Recall $(-1)^n$ when $n$ is even versus when $n$ is odd.

**Solution:**
**Answer:**
1. **Odd order ($n = 1, 3, 5, \dots$):** $(-1)^n = -1$, yielding $|A| = -|A| \implies |A| = 0$ always.
2. **Even order ($n = 2, 4, 6, \dots$):** $(-1)^n = +1$, yielding $|A| = |A|$, which gives no restriction; even-order skew-symmetric matrices can have non-zero determinants.

---

## Card 15
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [traps, diagonal-elements, common-mistakes]
- **Source:** lesson-notes

**Front:**
**Trap Alert:** A student claims: "If all elements on the main diagonal of a square matrix $A$ are zero, then $A$ must be a skew-symmetric matrix." Is this statement correct? Why or why not?

**Hint:**
Test this claim with a $2 \times 2$ matrix having zeros on the diagonal and non-negative or asymmetric off-diagonal entries.

**Solution:**
**Answer:**
1. **False.** Having zero diagonal elements is a **necessary** condition for skew-symmetry, but **not sufficient**.
2. Counterexample: $A = \begin{bmatrix} 0 & 3 \\ 5 & 0 \end{bmatrix}$ has zero diagonal elements, but $a_{12} = 3 \ne -5 = -a_{21}$, so it is not skew-symmetric.

---

## Card 16
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [traps, matrix-products, commutativity]
- **Source:** lesson-notes

**Front:**
**Trap Alert:** A student asserts: "Since $A$ and $B$ are symmetric matrices, their product $AB$ is always symmetric." Explain why this is a common misconception.

**Hint:**
Check the transpose of $AB$ using reversal law $(AB)^T = B^T A^T$.

**Solution:**
**Answer:**
1. **False.** $(AB)^T = B^T A^T = BA$ (since $A$ and $B$ are symmetric).
2. For $AB$ to equal $(AB)^T$, we need $BA = AB$.
3. Thus, $AB$ is symmetric **if and only if** $A$ and $B$ commute ($AB = BA$), which is not generally true.

---

## Card 17
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [geometry, symmetry-pattern, visualization]
- **Source:** lesson-notes
- **Asset:** assets/symmetric-matrix.webp

**Front:**
Describe the mirror-image structural pattern across the main diagonal for a symmetric matrix and how it relates to folding a square paper.

**Hint:**
Visualize folding along the top-left to bottom-right diagonal.

**Solution:**
**Answer:**
1. Imagine folding a square grid along its main diagonal (top-left to bottom-right).
2. In a symmetric matrix, every entry $a_{ij}$ in the upper triangle lands directly on its exact twin $a_{ji}$ in the lower triangle ($a_{ij} = a_{ji}$).
3. The diagonal elements act as the crease line itself.

---

## Card 18
- **Type:** diagram
- **Difficulty:** hard
- **Tags:** [matrix-symmetry-pattern, visualization, 5x5-matrix]
- **Source:** lesson-notes
- **Asset:** assets/matrix-symmetry-pattern.webp

**Front:**
In a $5 \times 5$ symmetric matrix, how do the entries above the main diagonal mirror the entries below the main diagonal?

**Hint:**
Refer to the symmetry pattern visualization where conjugate pairs share matching values.

**Solution:**
**Answer:**
1. The $5$ diagonal elements ($a_{11}$ through $a_{55}$) sit on the axis.
2. The $10$ entries in the strictly upper triangular region mirror the $10$ entries in the strictly lower triangular region.
3. Every pair $(i, j)$ and $(j, i)$ holds identical numerical values.

---

## Card 19
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [jee-main, practice, symmetric-matrix]
- **Source:** lesson-notes

**Front:**
If $A = \begin{bmatrix} -2 & -1 & 1 \\ -1 & 7 & 4 \\ 1 & -x & -3 \end{bmatrix}$ is a symmetric matrix, what is the numerical value of $x$?

**Hint:**
Equate the $(2, 3)$ and $(3, 2)$ entries using $A = A^T$.

**Solution:**
**Answer:**
1. By symmetry, $a_{23} = a_{32}$.
2. Here $a_{23} = 4$ and $a_{32} = -x$.
3. Therefore, $-x = 4 \implies x = -4$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [jee-advanced, prime-modulus, matrix-counting]
- **Source:** lesson-notes

**Front:**
Let $p$ be an odd prime. If $A = \begin{bmatrix} a & b \\ c & a \end{bmatrix}$ with $a, b, c \in \{0, 1, \dots, p-1\}$ is symmetric or skew-symmetric, how many such matrices have $\det(A)$ divisible by $p$?

**Hint:**
Symmetry forces $b = c$, making $\det(A) = a^2 - b^2 = (a-b)(a+b)$. Count pairs $(a, b)$ where $p$ divides $a-b$ or $a+b$.

**Solution:**
**Answer:**
1. Symmetry requires $b = c$. Skew-symmetry requires $a=0, b=0, c=0$ (contained within $b=c$).
2. $\det(A) = a^2 - b^2 = (a-b)(a+b)$.
3. Divisibility by prime $p$ requires $p \mid (a-b)$ or $p \mid (a+b)$ for $0 \le a, b \le p-1$.
4. Solutions to $a-b \equiv 0 \pmod p$ give $p$ pairs; solutions to $a+b \equiv 0 \pmod p$ give $p$ pairs, with $(0,0)$ overlapping.
5. Total valid matrices = $p + p - 1 = 2p - 1$.
