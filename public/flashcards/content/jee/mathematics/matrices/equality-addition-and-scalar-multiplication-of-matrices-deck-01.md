---
deckId: "jee-mathematics-matrices-equality-addition-and-scalar-multiplication-of-matrices-deck-01"
lessonId: "jee-mathematics-matrices-equality-addition-and-scalar-multiplication-of-matrices"
title: "Equality, Addition, and Scalar Multiplication of Matrices - Deck 01"
subject: "Mathematics"
chapter: "Matrices"
description: "Core concepts, definitions, rules, properties, and worked examples on matrix equality, addition, subtraction, scalar multiplication, and algebraic laws."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** matrices, equality, orders
- **Source:** lesson-intro

**Front:** What are the two strict conditions required for two matrices $A = [a_{ij}]_{m \times n}$ and $B = [b_{ij}]_{p \times q}$ to be equal ($A = B$)?

**Hint:** Think about both the structural shape and the inner numerical contents.

**Solution:**
**Answer:** Both conditions must hold:
1. **Same order:** $m = p$ and $n = q$ (identical number of rows and columns).
2. **Equal corresponding elements:** $a_{ij} = b_{ij}$ for every valid $i$ and $j$.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** matrices, addition, compatibility
- **Source:** matrix-addition

**Front:** What is the fundamental condition regarding matrix dimensions for the sum $A + B$ to be defined?

**Hint:** Can you add a $2 \times 3$ matrix directly to a $2 \times 2$ matrix?

**Solution:**
**Answer:** Matrices $A$ and $B$ must have the **exact same order** (dimensions $m \times n$). If their orders differ, matrix addition is undefined.

---

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** matrices, scalar-multiplication, properties
- **Source:** scalar-multiplication

**Front:** How is scalar multiplication of a matrix $A = [a_{ij}]_{m \times n}$ by a real number $k$ defined?

**Hint:** Does multiplying by $k$ affect every entry or just specific ones?

**Solution:**
**Answer:** Multiplying $A$ by scalar $k$ yields $kA = [k a_{ij}]_{m \times n}$, meaning **every single entry** in $A$ is multiplied by $k$.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** matrices, equality, system-equations
- **Source:** example-2

**Front:** If $\begin{bmatrix} x + 3 & 2y + x \\ z - 1 & 4w - 8 \end{bmatrix} = \begin{bmatrix} -x - 1 & 0 \\ 3 & 2w \end{bmatrix}$, state the four scalar equations obtained by matrix equality.

**Hint:** Match corresponding positions $(1,1)$, $(1,2)$, $(2,1)$, and $(2,2)$.

**Solution:**
**Answer:**
1. $x + 3 = -x - 1$
2. $2y + x = 0$
3. $z - 1 = 3$
4. $4w - 8 = 2w$

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** matrices, addition, properties
- **Source:** quiz-q4

**Front:** State the distributive laws of scalar multiplication over matrix addition and scalar addition for any matrices $A, B$ and scalars $k_1, k_2$.

**Hint:** Scalar multiplication distributes across both matrix sums and scalar sums.

**Solution:**
**Answer:**
1. $k(A + B) = kA + kB$
2. $(k_1 + k_2)A = k_1 A + k_2 A$
3. $(k_1 k_2)A = k_1(k_2 A) = k_2(k_1 A)$

---

## Card 6
- **Type:** formula
- **Difficulty:** easy
- **Tags:** matrices, addition, algebraic-laws
- **Source:** quiz-q4

**Front:** Is matrix addition commutative and associative? State the algebraic rules for matrices $A, B, C$ of the same order.

**Hint:** Think of how ordinary numbers behave under addition.

**Solution:**
**Answer:** Yes. Matrix addition satisfies:
1. **Commutative:** $A + B = B + A$
2. **Associative:** $(A + B) + C = A + (B + C)$

---

## Card 7
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** matrices, equality, quadratic-equations
- **Source:** example-3

**Front:** For the matrix equation $\begin{bmatrix} x^2 - 5x & y + 2 \\ 3 & z^2 - 1 \end{bmatrix} = \begin{bmatrix} -6 & 2y - 3 \\ 3 & 8 \end{bmatrix}$, derive the set of possible real values for $x, y,$ and $z$.

**Hint:** Solve $x^2 - 5x = -6$, $y + 2 = 2y - 3$, and $z^2 - 1 = 8$ independently.

**Solution:**
**Answer:**
1. $x^2 - 5x + 6 = 0 \implies (x-2)(x-3) = 0 \implies x \in \{2, 3\}$.
2. $y + 2 = 2y - 3 \implies y = 5$.
3. $z^2 - 1 = 8 \implies z^2 = 9 \implies z \in \{3, -3\}$.

---

## Card 8
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** matrices, linear-systems, elimination
- **Source:** quiz-q5

**Front:** If $A + B = \begin{bmatrix} 1 & 2 \\ 2 & 4 \end{bmatrix}$ and $A - B = \begin{bmatrix} 3 & 2 \\ -2 & 0 \end{bmatrix}$, outline the derivation steps to find matrix $B$.

**Hint:** Subtract the two matrix equations to isolate $2B$, then divide by $2$.

**Solution:**
**Answer:**
1. Compute $(A + B) - (A - B) = 2B$.
2. $2B = \begin{bmatrix} 1 & 2 \\ 2 & 4 \end{bmatrix} - \begin{bmatrix} 3 & 2 \\ -2 & 0 \end{bmatrix} = \begin{bmatrix} -2 & 0 \\ 4 & 4 \end{bmatrix}$.
3. Multiply by scalar $\frac{1}{2}$ to get $B = \begin{bmatrix} -1 & 0 \\ 2 & 2 \end{bmatrix}$.

---

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** matrices, subtraction, matrix-equation
- **Source:** example-5

**Front:** Given $A = \begin{bmatrix} 1 & 3 \\ 3 & 2 \\ 2 & 5 \end{bmatrix}$ and $B = \begin{bmatrix} -1 & -2 \\ 0 & 5 \\ 3 & 1 \end{bmatrix}$, find the matrix $D$ satisfying $A + B - D = O$ (zero matrix).

**Hint:** Rearrange the equation to isolate $D$: $D = A + B$.

**Solution:**
**Answer:**
1. Rearrange: $D = A + B$.
2. Add corresponding entries: $D = \begin{bmatrix} 1 + (-1) & 3 + (-2) \\ 3 + 0 & 2 + 5 \\ 2 + 3 & 5 + 1 \end{bmatrix}$.
3. Result: $D = \begin{bmatrix} 0 & 1 \\ 3 & 7 \\ 5 & 6 \end{bmatrix}$.

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** matrices, linear-combination, row-sum
- **Source:** quiz-q2

**Front:** If $A = \begin{bmatrix} 1 & 2 & 3 \\ 2 & 3 & 1 \end{bmatrix}$ and $B = \begin{bmatrix} 3 & -1 & 3 \\ -1 & 0 & 2 \end{bmatrix}$, calculate the sum of all entries in the first row of $2A - B$.

**Hint:** First compute the first row of $2A - B$, then sum its elements.

**Solution:**
**Answer:**
1. First row of $2A$ is $2[1, 2, 3] = [2, 4, 6]$.
2. First row of $B$ is $[3, -1, 3]$.
3. First row of $2A - B$ is $[2 - 3, 4 - (-1), 6 - 3] = [-1, 5, 3]$.
4. Sum = $-1 + 5 + 3 = 7$.

---

## Card 11
- **Type:** application
- **Difficulty:** easy
- **Tags:** matrices, scalar-multiplication, geometry-analogy
- **Source:** lesson-intro

**Front:** If a matrix represents tabular data of production costs in dollars, what does multiplying the matrix by the scalar $k = 1.08$ signify in a business context?

**Hint:** Think about applying an 8% inflation or tax hike uniformly to all entries.

**Solution:**
**Answer:**
1. Scalar multiplication scales every entry in the table by the exact same factor $1.08$.
2. It signifies applying an **8% uniform increase** across all production cost entries simultaneously.

---

## Card 12
- **Type:** application
- **Difficulty:** hard
- **Tags:** matrices, tuples, combinatorics
- **Source:** example-3-followup

**Front:** If matrix equation $\begin{bmatrix} x^2 - 5x & y + 2 \\ 3 & z^2 - 1 \end{bmatrix} = \begin{bmatrix} -6 & 2y - 3 \\ 3 & 8 \end{bmatrix}$ yields 2 possible values for $x$, 1 for $y$, and 2 for $z$, exactly how many distinct ordered tuples $(x, y, z)$ exist, and why?

**Hint:** Use the fundamental counting principle (multiplication rule).

**Solution:**
**Answer:**
1. $x$ has 2 choices ($2$ or $3$).
2. $y$ has 1 choice ($5$).
3. $z$ has 2 choices ($3$ or $-3$).
4. By the multiplication principle, total ordered tuples = $2 \times 1 \times 2 = 4$.

---

## Card 13
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** matrices, equality, order-vs-content
- **Source:** example-1

**Front:** Contrast why matrices $P = \begin{bmatrix} 3 & 4 \end{bmatrix}$ ($1 \times 2$) and $Q = \begin{bmatrix} 3 \\ 4 \end{bmatrix}$ ($2 \times 1$) are **not** equal despite containing the exact same numbers.

**Hint:** Which condition of matrix equality fails here?

**Solution:**
**Answer:**
1. Equality requires both identical orders and equal corresponding elements.
2. Here, $P$ is $1 \times 2$ (row vector) while $Q$ is $2 \times 1$ (column vector).
3. Because their **orders differ**, $P \neq Q$ regardless of their numerical entries.

---

## Card 14
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** matrices, addition, dimension-mismatch
- **Source:** example-4

**Front:** Compare matrix addition $A + B$ and matrix addition $A + C$ where $A$ is $2 \times 3$ and $C$ is $2 \times 2$. Why is one valid and the other invalid?

**Hint:** Look at row and column dimensions.

**Solution:**
**Answer:**
1. Addition requires matching dimensions ($m \times n$).
2. $A$ ($2 \times 3$) and $B$ ($2 \times 3$) match in order, so $A + B$ is defined.
3. $C$ has order $2 \times 2 \neq 2 \times 3$, so corresponding positions cannot be paired, making $A + C$ undefined.

---

## Card 15
- **Type:** trap
- **Difficulty:** medium
- **Tags:** matrices, common-mistakes, non-commensurable
- **Source:** lesson-addition-trap

**Front:** **Common Trap:** A student tries to add a $3 \times 2$ matrix and a $2 \times 3$ matrix by pairing elements position by position. Explain why this fails mathematically.

**Hint:** What happens to the "extra" rows and columns?

**Solution:**
**Answer:**
1. Matrix addition adds entry $a_{ij}$ to $b_{ij}$ for the exact same index $(i, j)$.
2. A $3 \times 2$ matrix has rows indexed $1..3$ and columns $1..2$, whereas a $2 \times 3$ matrix has rows $1..2$ and columns $1..3$.
3. Indices like $(3,1)$ exist in the first matrix but have no corresponding element in the second matrix, leading to a dimension mismatch.

---

## Card 16
- **Type:** trap
- **Difficulty:** hard
- **Tags:** matrices, cancellation-laws, pitfall
- **Source:** quiz-q4-trap

**Front:** **JEE Trap:** If $A + B = A + C$, does this automatically imply $B = C$ for any mathematical objects? Is it valid for matrices?

**Hint:** Left cancellation holds for matrix addition because scalar addition can be cancelled element-wise.

**Solution:**
**Answer:**
1. **General Trap:** In some algebraic structures (like matrix multiplication), cancellation does not hold.
2. **Matrix Addition:** For addition, $A + B = A + C$ **does** imply $B = C$.
3. **Reason:** Element-wise, $a_{ij} + b_{ij} = a_{ij} + c_{ij}$ reduces to ordinary real number equality $b_{ij} = c_{ij}$ for each entry.

---

## Card 17
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** matrices, addition, visual-representation
- **Source:** lesson-diagram

**Asset:** assets/matrix-addition.webp

**Front:** Referring to the diagram above for matrix addition, how are the entries of the resulting matrix formed from matrices $A$ and $B$?

**Hint:** Look at which colored blocks combine together.

**Solution:**
**Answer:**
1. Each entry $c_{ij}$ in the sum matrix $C = A + B$ is formed by adding the entry at row $i$, column $j$ of matrix $A$ to the entry at row $i$, column $j$ of matrix $B$ ($c_{ij} = a_{ij} + b_{ij}$).

---

## Card 18
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** matrices, equality, visual-shape
- **Source:** lesson-equality-concept

**Front:** Visualize two spreadsheets (matrices) of different dimensions (e.g., $2 \times 3$ and $3 \times 2$). Can they ever be equal or added? Explain using grid geometry.

**Hint:** Think about rectangular grid shapes.

**Solution:**
**Answer:**
1. A $2 \times 3$ grid has 2 rows and 3 columns (wider than it is tall), while a $3 \times 2$ grid has 3 rows and 2 columns (taller than it is wide).
2. Their geometric bounding boxes and cell layouts do not align, so neither equality nor element-wise addition is geometrically or algebraically possible.

---

## Card 19
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** matrices, equality, arithmetic
- **Source:** quiz-q1

**Front:** If $\begin{bmatrix} x + 3 & 2y + x \\ z - 1 & 4w - 8 \end{bmatrix} = \begin{bmatrix} -x - 1 & 0 \\ 3 & 2w \end{bmatrix}$, what is the value of the sum $x + y + z + w$?

**Hint:** Solve for $x, y, z, w$ step by step from the four equations and sum them.

**Solution:**
**Answer:**
1. $x + 3 = -x - 1 \implies 2x = -4 \implies x = -2$.
2. $2y + (-2) = 0 \implies 2y = 2 \implies y = 1$.
3. $z - 1 = 3 \implies z = 4$.
4. $4w - 8 = 2w \implies 2w = 8 \implies w = 4$.
5. Sum = $-2 + 1 + 4 + 4 = 7$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** matrices, linear-combination, composite-sum
- **Source:** quiz-q5

**Front:** Given $A + B = \begin{bmatrix} 1 & 2 \\ 2 & 4 \end{bmatrix}$ and $A - B = \begin{bmatrix} 3 & 2 \\ -2 & 0 \end{bmatrix}$, what is the sum of all four elements of the matrix $2A - 3B$?

**Hint:** Find matrices $A$ and $B$ first, compute $2A - 3B$, then sum its entries.

**Solution:**
**Answer:**
1. $2A = (A+B) + (A-B) = \begin{bmatrix} 4 & 4 \\ 0 & 4 \end{bmatrix} \implies A = \begin{bmatrix} 2 & 2 \\ 0 & 2 \end{bmatrix}$.
2. $2B = (A+B) - (A-B) = \begin{bmatrix} -2 & 0 \\ 4 & 4 \end{bmatrix} \implies B = \begin{bmatrix} -1 & 0 \\ 2 & 2 \end{bmatrix}$.
3. $2A - 3B = \begin{bmatrix} 4 & 4 \\ 0 & 4 \end{bmatrix} - \begin{bmatrix} -3 & 0 \\ 6 & 6 \end{bmatrix} = \begin{bmatrix} 7 & 4 \\ -6 & -2 \end{bmatrix}$.
4. Sum of elements = $7 + 4 + (-6) + (-2) = 3$.
