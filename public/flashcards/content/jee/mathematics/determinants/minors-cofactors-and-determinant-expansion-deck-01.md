---
deckId: "jee-mathematics-determinants-minors-cofactors-and-determinant-expansion-deck-01"
lessonId: "jee-mathematics-determinants-minors-cofactors-and-determinant-expansion"
title: "Minors, Cofactors, and Expansion: Core Concepts and Computation"
subject: "Mathematics"
chapter: "Determinants"
description: "Master definitions and computations of minors, cofactors, checkerboard sign rules, and Laplace expansion along rows and columns."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [minors, definition, order-3]
- **Source:** lesson-intro

**Front:**
What is the definition of the minor $M_{ij}$ of an element $a_{ij}$ in an $n \times n$ determinant?

**Hint:**
Think about what remains when you cross out a specific row and column.

**Solution:**
**Answer:** The minor $M_{ij}$ is the $(n-1) \times (n-1)$ determinant obtained by deleting the $i$-th row and the $j$-th column in which the element $a_{ij}$ stands.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [cofactors, sign-convention, formula]
- **Source:** lesson-cofactors

**Front:**
State the exact relationship formula between the cofactor $C_{ij}$ and the minor $M_{ij}$ of an element $a_{ij}$.

**Hint:**
It involves $(-1)$ raised to the power of the row and column indices.

**Solution:**
**Answer:** $C_{ij} = (-1)^{i+j} M_{ij}$. If $i+j$ is even, $C_{ij} = M_{ij}$; if odd, $C_{ij} = -M_{ij}$.

---

## Card 3
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [checkerboard, signs, visualization]
- **Source:** lesson-cofactors
- **Asset:** assets/laplace-expansion-3x3.webp

**Front:**
Describe the $3 \times 3$ checkerboard sign pattern for cofactors $C_{ij}$ based on the row and column positions $(i, j)$.

**Hint:**
Examine the parity of $i+j$ for each position in a $3 \times 3$ grid.

**Solution:**
**Answer:** The signs alternate as follows:
$$\begin{pmatrix} + & - & + \\ - & + & - \\ + & - & + \end{pmatrix}$$
where $i+j$ is even for $+$ and odd for $-$.

---

## Card 4
- **Type:** application
- **Difficulty:** easy
- **Tags:** [minors, computation, 3x3-determinant]
- **Source:** Example 1

**Front:**
In the determinant $D = \begin{vmatrix} 2 & -3 & 1 \\ 4 & 0 & 5 \\ -1 & 6 & 7 \end{vmatrix}$, what is the minor $M_{12}$ corresponding to the element $-3$?

**Hint:**
Delete Row 1 and Column 2, then evaluate the resulting $2 \times 2$ determinant.

**Solution:**
**Answer:** $M_{12} = \begin{vmatrix} 4 & 5 \\ -1 & 7 \end{vmatrix} = (4)(7) - (-1)(5) = 28 + 5 = 33$.

---

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [cofactors, computation, sign-flip]
- **Source:** Example 1

**Front:**
For the same determinant $D = \begin{vmatrix} 2 & -3 & 1 \\ 4 & 0 & 5 \\ -1 & 6 & 7 \end{vmatrix}$, find the cofactor $C_{12}$ of the element $-3$.

**Hint:**
Multiply the minor $M_{12} = 33$ by $(-1)^{1+2}$.

**Solution:**
**Answer:** $C_{12} = (-1)^{1+2} M_{12} = (-1)^3 (33) = -33$.

---

## Card 6
- **Type:** application
- **Difficulty:** medium
- **Tags:** [cofactors, 2x3-minor, computation]
- **Source:** Example 1

**Front:**
Find the minor $M_{23}$ and cofactor $C_{23}$ for the element $5$ in $D = \begin{vmatrix} 2 & -3 & 1 \\ 4 & 0 & 5 \\ -1 & 6 & 7 \end{vmatrix}$.

**Hint:**
Delete Row 2 and Column 3, evaluate the $2 \times 2$, and apply $(-1)^{2+3}$.

**Solution:**
**Answer:** $M_{23} = \begin{vmatrix} 2 & -3 \\ -1 & 6 \end{vmatrix} = 12 - 3 = 9$. Since $2+3=5$ (odd), $C_{23} = -M_{23} = -9$.

---

## Card 7
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [laplace-expansion, row-expansion, proof]
- **Source:** expansion-theorem

**Front:**
How does the standard cofactor expansion along Row 1 ($D = a_1 A_1 + b_1 B_1 + c_1 C_1$) emerge from the direct definition of a $3 \times 3$ determinant?

**Hint:**
Substitute the explicit $2 \times 2$ minors and factor out the alternating minus sign into the cofactors $A_1, B_1, C_1$.

**Solution:**
**Answer:** 
1. Direct definition: $D = a_1 \begin{vmatrix} b_2 & c_2 \\ b_3 & c_3 \end{vmatrix} - b_1 \begin{vmatrix} a_2 & c_2 \\ a_3 & c_3 \end{vmatrix} + c_1 \begin{vmatrix} a_2 & b_2 \\ a_3 & b_3 \end{vmatrix}$.
2. Define $A_1 = +\begin{vmatrix} b_2 & c_2 \\ b_3 & c_3 \end{vmatrix}$, $B_1 = -\begin{vmatrix} a_2 & c_2 \\ a_3 & c_3 \end{vmatrix}$, $C_1 = +\begin{vmatrix} a_2 & b_2 \\ a_3 & b_3 \end{vmatrix}$.
3. Combine to get $D = a_1 A_1 + b_1 B_1 + c_1 C_1$.

---

## Card 8
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [expansion-forms, theorem, rows-columns]
- **Source:** expansion-theorem

**Front:**
How many equivalent cofactor expansion forms exist for a $3 \times 3$ determinant, corresponding to different lines of expansion?

**Hint:**
Count the number of rows plus the number of columns in a $3 \times 3$ matrix.

**Solution:**
**Answer:** There are **6 equivalent expansion forms**: 3 along the rows ($R_1, R_2, R_3$) and 3 along the columns ($C_1, C_2, C_3$).

---

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [row-expansion, numerical, computation]
- **Source:** Example 3

**Front:**
Evaluate the determinant $D = \begin{vmatrix} 1 & 2 & 3 \\ -4 & 3 & 6 \\ 2 & -7 & 9 \end{vmatrix}$ by expanding along Row 1.

**Hint:**
Use $D = 1 M_{11} - 2 M_{12} + 3 M_{13}$ and evaluate the three $2 \times 2$ minors.

**Solution:**
**Answer:** 
1. $D = 1\begin{vmatrix} 3 & 6 \\ -7 & 9 \end{vmatrix} - 2\begin{vmatrix} -4 & 6 \\ 2 & 9 \end{vmatrix} + 3\begin{vmatrix} -4 & 3 \\ 2 & -7 \end{vmatrix}$.
2. $= 1(27 + 42) - 2(-36 - 12) + 3(28 - 6)$.
3. $= 69 - 2(-48) + 3(22) = 69 + 96 + 66 = 231$.

---

## Card 10
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [row-expansion, column-expansion, equivalence]
- **Source:** expansion-theorem

**Front:**
Compare expanding a $3 \times 3$ determinant along Row 2 versus Column 2. Do they yield different values? Why or why not?

**Hint:**
Recall the determinant uniqueness theorem and Laplace expansion properties.

**Solution:**
**Answer:** They yield **the exact same value**. Laplace expansion along any row or column is guaranteed by determinant properties to produce the unique scalar value of the determinant.

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [unknowns, equal-cofactors, algebra]
- **Source:** Example 2

**Front:**
If $C_{11} = C_{22}$ in the determinant $D = \begin{vmatrix} x & 3 & 3 \\ 3 & 3 & x \\ 2 & 3 & 3 \end{vmatrix}$, what is the value of $x$?

**Hint:**
Compute $C_{11} = 9 - 3x$ and $C_{22} = 3x - 6$, then equate them.

**Solution:**
**Answer:** 
1. $C_{11} = \begin{vmatrix} 3 & x \\ 3 & 3 \end{vmatrix} = 9 - 3x$.
2. $C_{22} = \begin{vmatrix} x & 3 \\ 2 & 3 \end{vmatrix} = 3x - 6$.
3. $9 - 3x = 3x - 6 \implies 6x = 15 \implies x = \frac{5}{2}$.

---

## Card 12
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [sign-errors, odd-parity, common-mistakes]
- **Source:** lesson-cofactors

**Front:**
What is the most common sign trap when computing cofactors $C_{ij}$ for odd $(i+j)$, and how do students fall into it?

**Hint:**
Check what happens when a minor itself evaluates to a negative number.

**Solution:**
**Answer:** Students often forget to apply the extra negative sign when $i+j$ is odd, or they double-negate when the minor value is negative. For instance, if $M_{12} = -5$ and $i+j = 3$, $C_{12} = -(-5) = +5$, not $-5$.

---

## Card 13
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [zero-sum-property, cross-row, cofactors]
- **Source:** cross-row-property

**Front:**
State the **zero-sum cofactor property** when elements of one row are multiplied by the cofactors of a *different* row.

**Hint:**
What does $a_2 A_1 + b_2 B_1 + c_2 C_1$ evaluate to?

**Solution:**
**Answer:** The sum of the products of the elements of any row (or column) with the cofactors of **another** row (or column) is always **$0$**.

---

## Card 14
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [zero-sum-proof, identical-rows, derivation]
- **Source:** cross-row-property

**Front:**
Explain the step-by-step proof of why $a_2 A_1 + b_2 B_1 + c_2 C_1 = 0$ using the property of determinants with identical rows.

**Hint:**
Interpret the expression as the expansion of a modified determinant where Row 1 is replaced by Row 2.

**Solution:**
**Answer:** 
1. Notice $A_1, B_1, C_1$ depend only on Rows 2 and 3.
2. Thus $a_2 A_1 + b_2 B_1 + c_2 C_1$ is the Row 1 expansion of $\begin{vmatrix} a_2 & b_2 & c_2 \\ a_2 & b_2 & c_2 \\ a_3 & b_3 & c_3 \end{vmatrix}$.
3. This matrix has two identical rows ($R_1 = R_2$), so its determinant is $0$.

---

## Card 15
- **Type:** application
- **Difficulty:** medium
- **Tags:** [zero-sum-verification, cofactors, verification]
- **Source:** Example 6

**Front:**
For $D = \begin{vmatrix} 2 & -3 & 1 \\ 4 & 0 & 5 \\ -1 & 6 & 7 \end{vmatrix}$, verify numerically that $a_{21} C_{11} + a_{22} C_{12} + a_{23} C_{13} = 0$.

**Hint:**
Compute Row 1 cofactors $C_{11}, C_{12}, C_{13}$ and combine with Row 2 entries $4, 0, 5$.

**Solution:**
**Answer:** 
1. $C_{11} = -30$, $C_{12} = -33$, $C_{13} = 24$.
2. $(4)(-30) + (0)(-33) + (5)(24) = -120 + 0 + 120 = 0$.

---

## Card 16
- **Type:** application
- **Difficulty:** hard
- **Tags:** [jee-advanced, combined-cofactors, problem-solving]
- **Source:** Example 7

**Front:**
Let $D = \begin{vmatrix} 1 & 2 & 3 \\ -4 & 3 & 6 \\ 2 & -7 & 9 \end{vmatrix} = 231$. Evaluate $S = 2(a_{21} C_{21} + a_{22} C_{22} + a_{23} C_{23}) - 5(a_{11} C_{31} + a_{12} C_{32} + a_{13} C_{33})$.

**Hint:**
Identify the first bracket as $D$ and the second bracket as a cross-row mismatch ($R_1$ elements with $R_3$ cofactors).

**Solution:**
**Answer:** 
1. First bracket equals $D = 231$.
2. Second bracket equals $0$ (Row 1 elements with Row 3 cofactors).
3. $S = 2(231) - 5(0) = 462$.

---

## Card 17
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [same-row, cross-row, key-contrast]
- **Source:** summary

**Front:**
Compare the outcome of $\sum_{j=1}^3 a_{ij} C_{ij}$ (same row) versus $\sum_{j=1}^3 a_{kj} C_{ij}$ where $k \neq i$ (different rows).

**Hint:**
One gives the full determinant value $D$; the other gives a determinant with duplicate rows.

**Solution:**
**Answer:** Same-row combination yields the **value of the determinant $D$**, whereas cross-row combination yields **$0$** due to duplicate rows in the implied expanded determinant.

---

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [determinant-of-cofactor-matrix, order-3, property-trap]
- **Source:** MCQ-6

**Front:**
If $D$ is a $3 \times 3$ determinant with value $4$, what is the determinant of the matrix formed by replacing every element with its cofactor ($D_1$)?

**Hint:**
Use the general theorem relating the determinant of a cofactor matrix to the original determinant: $D_1 = D^{n-1}$.

**Solution:**
**Answer:** 
1. Formula for $n \times n$: $D_1 = D^{n-1}$.
2. Here $n = 3$ and $D = 4$, so $D_1 = 4^{3-1} = 4^2 = 16$. (Trap: do not multiply by 3 or keep it 4).

---

## Card 19
- **Type:** application
- **Difficulty:** hard
- **Tags:** [trigonometric-determinant, row-expansion, simplification]
- **Source:** Example 5

**Front:**
Evaluate $f(\theta) = \begin{vmatrix} 1 & 0 & -\sin\theta \\ 0 & 1 & \cos\theta \\ \sin\theta & -\cos\theta & 0 \end{vmatrix}$ and find $f\!\left(\frac{\pi}{3}\right)$.

**Hint:**
Expand along Row 1 (exploiting the zero in position $(1,2)$) and use fundamental trigonometric identities.

**Solution:**
**Answer:** 
1. Expand along $R_1$: $1(0 - (-\cos^2\theta)) - 0 - \sin\theta(0 - \sin\theta) = \cos^2\theta + \sin^2\theta = 1$.
2. Since $f(\theta) = 1$ identically, $f\!\left(\frac{\pi}{3}\right) = 1$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [revision, conceptual, mock-mcq]
- **Source:** consolidated

**Front:**
Why is expanding a determinant along a row or column containing the maximum number of zeros considered a best practice in JEE problems?

**Hint:**
Consider the multiplicative effect of zeros in cofactor expansion products.

**Solution:**
**Answer:** Terms multiplied by zero vanish automatically in the expansion sum $\sum a_{ij} C_{ij}$, reducing the workload to fewer (or even a single) $2 \times 2$ minor calculations.
