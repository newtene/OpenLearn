---
deckId: "jee-mathematics-determinants-properties-of-determinants-and-row-column-operations-deck-01"
lessonId: "jee-mathematics-determinants-properties-of-determinants-and-row-column-operations"
title: "Properties of Determinants and Row-Column Operations Deck 1"
subject: "Mathematics"
chapter: "Determinants"
description: "Master foundational properties of determinants including transpose invariance, row/column swapping, scaling, zero rows, and elementary operations for JEE."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [determinants, properties, transpose]
- **Source:** lesson-intro

**Front:**
What is the effect on the value of a square determinant when all its rows and columns are mutually interchanged?

**Hint:**
Think about cofactor expansion along the first row versus the first column.

**Solution:**
**Answer:** The value of the determinant remains completely unchanged ($\det(A^T) = \det(A)$). Consequently, any property valid for rows also holds for columns.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [determinants, properties, row-swap]
- **Source:** property-2

**Front:**
How does the value of a determinant change when any two distinct rows (or two distinct columns) are interchanged?

**Hint:**
Examine the cofactor signs $(-1)^{i+j}$ when moving a row across another.

**Solution:**
**Answer:** The value of the determinant changes in **sign only** (it is multiplied by $-1$). In general, $m$ pairwise swaps multiply the determinant by $(-1)^m$.

---

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [determinants, properties, zero-row]
- **Source:** property-3

**Front:**
What is the value of any determinant if all elements in a single row or column are identically zero?

**Hint:**
Consider expanding the determinant along that specific row or column.

**Solution:**
**Answer:** The value of the determinant is **$0$**, because every term in the cofactor expansion along that row/column is multiplied by $0$.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [determinants, properties, scaling]
- **Source:** property-4

**Front:**
If every element of a single row (or column) of an $n \times n$ determinant is multiplied by a scalar $K$, what happens to the determinant?

**Hint:**
Factor out $K$ from the cofactor expansion of that specific row.

**Solution:**
**Answer:** The determinant is multiplied by $K$: $\det(D_1) = K \cdot \det(D)$. Conversely, a common factor $K$ can be factored out from any single row or column.

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [determinants, properties, scalar-multiple]
- **Source:** common-mistakes

**Front:**
If every element of an $n \times n$ matrix $A$ is multiplied by a scalar $K$ (i.e. $KA$), how is $\det(KA)$ related to $\det(A)$?

**Hint:**
Remember that $KA$ multiplies **every** row of the matrix by $K$, not just one.

**Solution:**
**Answer:** $\det(KA) = K^n \det(A)$, because scaling every row of an $n \times n$ matrix by $K$ pulls out a factor of $K$ from each of the $n$ rows.

---

## Card 6
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [determinants, properties, proportional-rows]
- **Source:** property-5

**Front:**
What can be concluded about a determinant if all elements of one row (or column) are proportional to (or identical with) another row (or column)?

**Hint:**
Use the row-swap property or factor out the proportionality constant $k$.

**Solution:**
**Answer:** The determinant vanishes and equals **$0$**. If identical, swapping them gives $D = -D \implies 2D = 0$. If proportional, factor out $k$ to get identical rows.

---

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [determinants, properties, splitting]
- **Source:** property-6

**Front:**
State how a determinant can be split when each element of a particular row (or column) is expressed as the sum of two terms: $\begin{vmatrix} a_1+x & b_1+y & c_1+z \\ a_2 & b_2 & c_2 \\ a_3 & b_3 & c_3 \end{vmatrix}$.

**Hint:**
Expand along the first row and group terms containing $(a_1, b_1, c_1)$ separately from $(x, y, z)$.

**Solution:**
**Answer:** It splits into the sum of two determinants:
$$\begin{vmatrix} a_1 & b_1 & c_1 \\ a_2 & b_2 & c_2 \\ a_3 & b_3 & c_3 \end{vmatrix} + \begin{vmatrix} x & y & z \\ a_2 & b_2 & c_2 \\ a_3 & b_3 & c_3 \end{vmatrix}$$

---

## Card 8
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [determinants, properties, elementary-operations]
- **Source:** property-7

**Front:**
Why does the row operation $R_i \to R_i + \alpha R_j + \beta R_k$ (where $j, k \neq i$) leave the value of a determinant completely unchanged?

**Hint:**
Use Property 6 to split the determinant and Property 5 for proportional rows.

**Solution:**
**Answer:** Splitting the row via Property 6 yields the original determinant plus two extra determinants where $R_i$ is a scalar multiple of $R_j$ and $R_k$. Both extra determinants vanish by Property 5.

---

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [determinants, operations, row-operations]
- **Source:** example-4

**Front:**
What is the strategic goal of applying elementary row and column operations like $R_i \to R_i - R_j$ before evaluating a JEE determinant?

**Hint:**
Think about how numbers grow during cofactor expansion versus simplification.

**Solution:**
**Answer:** To introduce zeros into the matrix and reduce large algebraic expressions or numbers into smaller ones, simplifying cofactor expansion and preventing calculation errors.

---

## Card 10
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [determinants, operations, trap]
- **Source:** common-mistakes

**Front:**
Contrast the row operations $R_1 \to R_1 + 2R_2$ and $R_1 \to 2R_1 + R_2$ in terms of their effect on the determinant's value.

**Hint:**
Check which operation scales the target row $R_1$ itself by a non-unity factor.

**Solution:**
**Answer:** 
1. $R_1 \to R_1 + 2R_2$ leaves the determinant **unchanged** (factor $1$).
2. $R_1 \to 2R_1 + R_2$ **doubles** the determinant (factor $2$), requiring an outside multiplier of $\frac{1}{2}$ to preserve equality.

---

## Card 11
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [determinants, operations, common-mistakes]
- **Source:** common-mistakes

**Front:**
Why is applying $R_1 \to R_1 - R_2$, $R_2 \to R_2 - R_3$, and $R_3 \to R_3 - R_1$ simultaneously in one step a dangerous trap?

**Hint:**
Add the three modified rows together after applying this transformation.

**Solution:**
**Answer:** The sum of the three new rows equals $0$ ($R_1' + R_2' + R_3' = 0$), which forces the determinant to become identically $0$ regardless of the original matrix. At least one row must remain untouched.

---

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [determinants, summation, properties]
- **Source:** example-3

**Front:**
How do you evaluate $\sum_{r=0}^{n} D_r$ when only a single row (or column) of $D_r$ depends on index $r$ while the other rows are constant with respect to $r$?

**Hint:**
Apply the linearity of summation directly inside the determinant's rows using Property 6.

**Solution:**
**Answer:** Move the summation symbol $\sum_{r=0}^{n}$ inside each element of that specific row, evaluate standard sums ($\sum r$, $\sum r^2$, $\sum r^3$, $\sum c$), and then evaluate the resulting determinant.

---

## Card 13
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [determinants, summation, lower-limit]
- **Source:** example-3

**Front:**
When evaluating $\sum_{r=0}^{n} c$ (where $c$ is a constant) in a summation determinant, what is the most common lower-limit counting error?

**Hint:**
Count how many integers are included from $0$ to $n$ inclusive.

**Solution:**
**Answer:** Mistakenly writing $cn$ instead of $c(n+1)$. Because the index starts at $r = 0$, there are $n + 1$ terms in total, giving $c(n+1)$.

---

## Card 14
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [determinants, geometry, area]
- **Source:** lesson-intro

**Front:**
What is the geometric interpretation of a $2 \times 2$ determinant, and why do shearing operations ($x \to x + ky$) leave its value unchanged?

**Hint:**
Think about the area of a parallelogram formed by two position vectors.

**Solution:**
**Answer:** A $2 \times 2$ determinant represents the signed area of a parallelogram. Shearing slants the shape parallel to a base without altering its height or base length, preserving area and hence the determinant.

---

## Card 15
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [determinants, ap, properties]
- **Source:** quiz-q6

**Front:**
If $a, b, c$ are in Arithmetic Progression (A.P.), what key algebraic relation between them simplifies determinant rows containing terms like $2a, 2b, 2c$?

**Hint:**
Use the defining property of terms in A.P.

**Solution:**
**Answer:** The relation $2b = a + c$ (or $2b - a - c = 0$), which frequently allows rows or columns to combine to zero under operations like $R_2 \to 2R_2 - (R_1 + R_3)$.

---

## Card 16
- **Type:** application
- **Difficulty:** hard
- **Tags:** [determinants, factor-theorem, cyclic]
- **Source:** special-determinants

**Front:**
What is the strategy for evaluating a determinant whose entries are polynomial expressions in $x$ and vanish when $x = a$ (i.e., $\Delta(a) = 0$)?

**Hint:**
Use the Factor Theorem for determinants.

**Solution:**
**Answer:** If $\Delta(a) = 0$, then $(x-a)$ is a factor of the determinant polynomial $\Delta(x)$. Find all linear factors by substitution and compare degrees to determine any constant multiplier.

---

## Card 17
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [determinants, expansion, operations]
- **Source:** lesson-intro

**Front:**
Compare direct cofactor expansion versus simplification via row operations for a general $3 \times 3$ parametric determinant.

**Hint:**
Consider polynomial degree expansion versus factoring.

**Solution:**
**Answer:** Direct expansion produces unwieldy cubic polynomials with high risk of arithmetic error. Row operations factor out expressions early, yielding clean product forms ready for roots or limits.

---

## Card 18
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [determinants, skew-symmetric, odd-order]
- **Source:** special-determinants

**Front:**
What is the value of any skew-symmetric determinant of **odd** order (e.g., $3 \times 3$ where $A^T = -A$ and diagonal elements are $0$)?

**Hint:**
Use the property $\det(A^T) = \det(-A) = (-1)^n \det(A)$.

**Solution:**
**Answer:** The determinant is identically **$0$**, because for odd $n$, $\det(-A) = (-1)^n \det(A) = -\det(A) \implies 2\det(A) = 0 \implies \det(A) = 0$.

---

## Card 19
- **Type:** application
- **Difficulty:** medium
- **Tags:** [determinants, properties, numbers]
- **Source:** example-5

**Front:**
When given a determinant with large two- or three-digit numbers (e.g., $\begin{vmatrix} 23 & 66 & 11 \\ 36 & 55 & 26 \\ 63 & 143 & 37 \end{vmatrix}$), what should be your first step?

**Hint:**
Look for common numerical divisors across columns or rows.

**Solution:**
**Answer:** Factor out common numerical divisors from individual rows or columns first (Property 4) before attempting linear combinations or column/row differences.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [determinants, properties, jee-pyq]
- **Source:** quiz-q3

**Front:**
If $D = \begin{vmatrix} a & b & c \\ x & y & z \\ p & q & r \end{vmatrix}$, what is the value of $\begin{vmatrix} y & b & q \\ x & a & p \\ z & c & r \end{vmatrix}$?

**Hint:**
Take the transpose of $D$ first, then track the necessary column and row swaps.

**Solution:**
**Answer:** **$D$**. Transposing $D$ gives $\begin{vmatrix} a & x & p \\ b & y & q \\ c & z & r \end{vmatrix} = D$. Swapping $C_1 \leftrightarrow C_2$ and then $R_1 \leftrightarrow R_2$ introduces two sign changes, $(-1)^2 = +1$, preserving $D$.
