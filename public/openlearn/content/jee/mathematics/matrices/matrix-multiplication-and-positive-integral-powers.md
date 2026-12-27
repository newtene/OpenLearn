# Matrix Multiplication and Positive Integral Powers

## Introduction

In ordinary algebra, multiplying two numbers is straightforward and always follows familiar rules like $ab = ba$. When we move to matrices, multiplication becomes far more structured and powerful: it is the core operation behind solving systems of linear equations, chaining geometric transformations, and computing high-order state transitions in JEE Main and Advanced problems.

Think of matrix multiplication as a **row-by-column dot-product machine**. Each row of the first matrix acts like a recipe of weights, and each column of the second matrix acts like a list of ingredients. Pairing them up produces one entry in the resulting matrix. Because of this row-meets-column pairing, matrix multiplication behaves very differently from scalar multiplication order matters, zero products do not require zero factors, and cancellation can fail.

Before starting this lesson, you should be comfortable with:
- The definition and order ($m \times n$) of a matrix, including row, column, diagonal, scalar, zero ($O$), and identity ($I$) matrices.
- Matrix addition, subtraction, scalar multiplication, and equality of matrices.
- Basic summation notation $\sum$ and the principle of mathematical induction.

---

## Row-by-Column Matrix Multiplication

![Schematic diagram showing row-by-column multiplication of two matrices A and B to form AB](assets/matrix-multiplication-row-by-column.webp)
*Figure: Row-by-column pairing in matrix multiplication: each entry $(AB)_{ij}$ is formed by pairing row $i$ of the pre-factor $A$ with column $j$ of the post-factor $B$.*

### Conformability and Definition

Let $A$ be a matrix of order $m \times n$ and $B$ be a matrix of order $p \times q$. The matrix product $AB$ is defined **if and only if** the number of columns in $A$ equals the number of rows in $B$:

$$
n = p
$$

When $n = p$, the matrices $A$ and $B$ are said to be **conformable** for the product $AB$. In the product $AB$:
- $A$ is called the **pre-factor**.
- $B$ is called the **post-factor**.
- The resulting product matrix $AB$ has order $m \times q$.

If $A = [a_{ij}]_{m \times n}$ and $B = [b_{jk}]_{n \times q}$, then the $(i, j)^{\text{th}}$ element of $AB$ is obtained by multiplying the elements of the $i^{\text{th}}$ row of $A$ with the corresponding elements of the $j^{\text{th}}$ column of $B$ and summing them:

$$
(AB)_{ij} = \sum_{r=1}^{n} a_{ir} b_{rj} = a_{i1}b_{1j} + a_{i2}b_{2j} + \dots + a_{in}b_{nj}
$$

**Why does this rule work?** Imagine $A$ has $2$ rows and $3$ columns, and $B$ has $3$ rows and $4$ columns:

$$
A = \begin{bmatrix} a_{11} & a_{12} & a_{13} \\ a_{21} & a_{22} & a_{23} \end{bmatrix}_{2 \times 3}, \quad B = \begin{bmatrix} b_{11} & b_{12} & b_{13} & b_{14} \\ b_{21} & b_{22} & b_{23} & b_{24} \\ b_{31} & b_{32} & b_{33} & b_{34} \end{bmatrix}_{3 \times 4}
$$

Since the inner dimensions match ($3 = 3$), $AB$ exists and has order $2 \times 4$ (the outer dimensions). To compute $(AB)_{11}$, we pair row $1$ of $A$ with column $1$ of $B$:

$$
(AB)_{11} = a_{11}b_{11} + a_{12}b_{21} + a_{13}b_{31} = \sum_{r=1}^{3} a_{1r}b_{r1}
$$

Similarly, to compute $(AB)_{23}$, we pair row $2$ of $A$ with column $3$ of $B$:

$$
(AB)_{23} = a_{21}b_{13} + a_{22}b_{23} + a_{23}b_{33} = \sum_{r=1}^{3} a_{2r}b_{r3}
$$

Note that while $AB$ is defined here ($2 \times 3$ times $3 \times 4$), the reverse product $BA$ is **not defined**, because $B$ has $4$ columns and $A$ has $2$ rows ($4 \neq 2$).

### Example 1: Checking Conformability and Computing a Matrix Product

**Problem:** Let $A = \begin{bmatrix} 2 & 2 \\ 0 & 2 \end{bmatrix}$ and $B = \begin{bmatrix} -1 & 0 \\ 2 & 2 \end{bmatrix}$. Verify conformability and find $AB$.

**Idea / Strategy:** Check the orders of $A$ and $B$, then compute each $(i, j)$ entry using the row-by-column sum $\sum_{r=1}^{2} a_{ir}b_{rj}$.

**Step 1:** Check conformability.  
$A$ has order $2 \times 2$ and $B$ has order $2 \times 2$. Since the number of columns of $A$ ($2$) equals the number of rows of $B$ ($2$), $AB$ is defined and has order $2 \times 2$.

**Step 2:** Compute each entry of $AB$.

$$
AB = \begin{bmatrix} 2 & 2 \\ 0 & 2 \end{bmatrix} \begin{bmatrix} -1 & 0 \\ 2 & 2 \end{bmatrix}
$$

- $(AB)_{11} = 2(-1) + 2(2) = -2 + 4 = 2$
- $(AB)_{12} = 2(0) + 2(2) = 0 + 4 = 4$
- $(AB)_{21} = 0(-1) + 2(2) = 0 + 4 = 4$
- $(AB)_{22} = 0(0) + 2(2) = 0 + 4 = 4$

**Final Answer:**

$$
AB = \begin{bmatrix} 2 & 4 \\ 4 & 4 \end{bmatrix}
$$

---

### Example 2: Finding $AB$ from Matrix Sum and Difference Equations

**Problem:** If $A$ and $B$ are two matrices such that $A + B = \begin{bmatrix} 1 & 2 \\ 2 & 4 \end{bmatrix}$ and $A - B = \begin{bmatrix} 3 & 2 \\ -2 & 0 \end{bmatrix}$, find $AB$.

**Idea / Strategy:** Eliminate $B$ by adding the two equations to find $A$, then subtract to find $B$, and finally multiply $A$ and $B$.

**Step 1:** Add the two given matrix equations.

$$
(A + B) + (A - B) = \begin{bmatrix} 1 & 2 \\ 2 & 4 \end{bmatrix} + \begin{bmatrix} 3 & 2 \\ -2 & 0 \end{bmatrix}
$$

$$
2A = \begin{bmatrix} 4 & 4 \\ 0 & 4 \end{bmatrix} \implies A = \begin{bmatrix} 2 & 2 \\ 0 & 2 \end{bmatrix}
$$

**Step 2:** Subtract the second equation from the first.

$$
(A + B) - (A - B) = \begin{bmatrix} 1 & 2 \\ 2 & 4 \end{bmatrix} - \begin{bmatrix} 3 & 2 \\ -2 & 0 \end{bmatrix}
$$

$$
2B = \begin{bmatrix} -2 & 0 \\ 4 & 4 \end{bmatrix} \implies B = \begin{bmatrix} -1 & 0 \\ 2 & 2 \end{bmatrix}
$$

**Step 3:** Multiply $A$ and $B$ (both are $2 \times 2$, so $AB$ is $2 \times 2$).

$$
AB = \begin{bmatrix} 2 & 2 \\ 0 & 2 \end{bmatrix} \begin{bmatrix} -1 & 0 \\ 2 & 2 \end{bmatrix} = \begin{bmatrix} 2(-1) + 2(2) & 2(0) + 2(2) \\ 0(-1) + 2(2) & 0(0) + 2(2) \end{bmatrix} = \begin{bmatrix} 2 & 4 \\ 4 & 4 \end{bmatrix}
$$

**Final Answer:** $AB = \begin{bmatrix} 2 & 4 \\ 4 & 4 \end{bmatrix}$.

---

### Example 3: Solving a Matrix Product Equation for $x$

**Problem:** If $\begin{bmatrix} 1 & x & 2 \end{bmatrix} \begin{bmatrix} 2 & 3 & 1 \\ 0 & 4 & 2 \\ 0 & 3 & 2 \end{bmatrix} \begin{bmatrix} x \\ 1 \\ -1 \end{bmatrix} = O$, then find the value of $x$.

**Idea / Strategy:** Multiply the first two matrices to get a $1 \times 3$ row matrix, then multiply by the $3 \times 1$ column matrix to get a $1 \times 1$ matrix, and equate it to zero.

**Step 1:** Check orders.  
The three matrices have orders $(1 \times 3)$, $(3 \times 3)$, and $(3 \times 1)$. The product is $(1 \times 3)(3 \times 3)(3 \times 1) = (1 \times 1)$, so $O =$.

**Step 2:** Multiply the first two matrices.

$$
\begin{bmatrix} 1 & x & 2 \end{bmatrix} \begin{bmatrix} 2 & 3 & 1 \\ 0 & 4 & 2 \\ 0 & 3 & 2 \end{bmatrix}
$$

- Entry $(1, 1)$: $1(2) + x(0) + 2(0) = 2$
- Entry $(1, 2)$: $1(3) + x(4) + 2(3) = 4x + 9$
- Entry $(1, 3)$: $1(1) + x(2) + 2(2) = 2x + 5$

So the intermediate product is $\begin{bmatrix} 2 & 4x + 9 & 2x + 5 \end{bmatrix}$.

**Step 3:** Multiply by the third matrix $\begin{bmatrix} x \\ 1 \\ -1 \end{bmatrix}$.

$$
\begin{bmatrix} 2 & 4x + 9 & 2x + 5 \end{bmatrix} \begin{bmatrix} x \\ 1 \\ -1 \end{bmatrix} = \begin{bmatrix} 2(x) + (4x + 9)(1) + (2x + 5)(-1) \end{bmatrix}
$$

$$
= \begin{bmatrix} 2x + 4x + 9 - 2x - 5 \end{bmatrix} = \begin{bmatrix} 4x + 4 \end{bmatrix}
$$

**Step 4:** Equate to the $1 \times 1$ zero matrix $[0]$.

$$
4x + 4 = 0 \implies x = -1
$$

**Final Answer:** $x = -1$.

---

## Properties of Matrix Multiplication

Matrix multiplication shares some properties with ordinary number multiplication (such as associativity and distributivity), but breaks several others. Understanding exactly which laws hold and which fail is essential for JEE problem solving.

### 1. Matrix Multiplication is Not Commutative in General ($AB \neq BA$)

Even when both $AB$ and $BA$ are defined and have the **same order** (for example, when $A$ and $B$ are square matrices of the same order), $AB$ is generally not equal to $BA$.

**Proof by Counterexample:** Let $A = \begin{bmatrix} 1 & 1 \\ 0 & 0 \end{bmatrix}$ and $B = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$. Then:

$$
AB = \begin{bmatrix} 1 & 1 \\ 0 & 0 \end{bmatrix} \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix} = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}
$$

$$
BA = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix} \begin{bmatrix} 1 & 1 \\ 0 & 0 \end{bmatrix} = \begin{bmatrix} 1 & 1 \\ 0 & 0 \end{bmatrix}
$$

Clearly, $AB \neq BA$.

### 2. Divisors of Zero: $AB = O$ Does Not Imply $A = O$ or $B = O$

In real numbers, $ab = 0 \implies a = 0$ or $b = 0$. In matrices, two **non-zero** matrices can multiply to give a zero matrix. When $A \neq O$, $B \neq O$, and $AB = O$, the matrices $A$ and $B$ are called **divisors of zero**.

**Proof by Counterexample:** Let $A = \begin{bmatrix} 1 & 1 \\ 2 & 2 \end{bmatrix} \neq O$ and $B = \begin{bmatrix} -1 & 1 \\ 1 & -1 \end{bmatrix} \neq O$. Then:

$$
AB = \begin{bmatrix} 1 & 1 \\ 2 & 2 \end{bmatrix} \begin{bmatrix} -1 & 1 \\ 1 & -1 \end{bmatrix} = \begin{bmatrix} -1 + 1 & 1 - 1 \\ -2 + 2 & 2 - 2 \end{bmatrix} = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix} = O
$$

### 3. Commuting and Anti-Commuting Matrices

For two square matrices $A$ and $B$ of the same order:
- If $AB = BA$, then $A$ and $B$ are said to **commute**.
- If $AB = -BA$, then $A$ and $B$ are said to **anti-commute**.

### Associativity of Matrix Multiplication

If $A$, $B$, and $C$ are conformable for the products $AB$ and $BC$ (say $A$ is $m \times n$, $B$ is $n \times p$, and $C$ is $p \times q$), then:

![Diagram illustrating the associativity property (AB)C = A(BC) of matrix multiplication](assets/matrix-multiplication-associativity.webp)
*Figure: Associativity of matrix multiplication: grouping $(AB)C$ or $A(BC)$ yields the same product matrix whenever the factors are conformable.*

$$
(AB)C = A(BC)
$$

**Step-by-Step Proof:** The $(i, l)^{\text{th}}$ entry of $(AB)C$ is:

$$
((AB)C)_{il} = \sum_{k=1}^{p} (AB)_{ik} c_{kl} = \sum_{k=1}^{p} \left( \sum_{r=1}^{n} a_{ir} b_{rk} \right) c_{kl} = \sum_{r=1}^{n} a_{ir} \left( \sum_{k=1}^{p} b_{rk} c_{kl} \right) = \sum_{r=1}^{n} a_{ir} (BC)_{rl} = (A(BC))_{il}
$$

Since both $(AB)C$ and $A(BC)$ have order $m \times q$ and identical corresponding entries, $(AB)C = A(BC)$.

### 5. Distributivity Over Matrix Addition

Provided $A$, $B$, and $C$ are conformable for the respective sums and products:

$$
A(B + C) = AB + AC \quad \text{(Left distributivity)}
$$

$$
(A + B)C = AC + BC \quad \text{(Right distributivity)}
$$

**Step-by-Step Proof (Left Distributivity):** Let $A$ be $m \times n$ and $B, C$ be $n \times p$. The $(i, j)^{\text{th}}$ entry of $A(B + C)$ is:

$$
(A(B + C))_{ij} = \sum_{r=1}^{n} a_{ir} (b_{rj} + c_{rj}) = \sum_{r=1}^{n} a_{ir} b_{rj} + \sum_{r=1}^{n} a_{ir} c_{rj} = (AB)_{ij} + (AC)_{ij} = (AB + AC)_{ij}
$$

### 6. Trace of a Product: $\operatorname{tr}(AB) = \operatorname{tr}(BA)$

If $A = [a_{ij}]_{m \times n}$ and $B = [b_{ij}]_{n \times m}$, then $AB$ is a square matrix of order $m \times m$ and $BA$ is a square matrix of order $n \times n$. Even though $AB$ and $BA$ may have different orders (and are generally unequal), their traces are always equal:

$$
\operatorname{tr}(AB) = \operatorname{tr}(BA)
$$

**Step-by-Step Proof:**

$$
\operatorname{tr}(AB) = \sum_{i=1}^{m} (AB)_{ii} = \sum_{i=1}^{m} \sum_{r=1}^{n} a_{ir} b_{ri} = \sum_{r=1}^{n} \sum_{i=1}^{m} b_{ri} a_{ir} = \sum_{r=1}^{n} (BA)_{rr} = \operatorname{tr}(BA)
$$

---

### Example 4: Identifying Valid Properties of Matrix Multiplication

**Problem:** Which of the following holds true for matrix multiplication?
(A) Follows commutative property  
(B) Follows distributive property  
(C) Follows associative property  
(D) None of these

**Idea / Strategy:** Test each property against the fundamental rules of matrix multiplication (remembering this can be a multiple-correct question).

**Step 1:** Check (A): In general, $AB \neq BA$, so matrix multiplication does **not** follow the commutative property.

**Step 2:** Check (B): When matrices are conformable, $A(B + C) = AB + AC$ and $(A + B)C = AC + BC$, so matrix multiplication **follows** the distributive property.

**Step 3:** Check (C): When matrices are conformable, $(AB)C = A(BC)$, so matrix multiplication **follows** the associative property.

**Final Answer:** **(B) and (C)**.

---

### Example 5: Proving the Cancellation Law Fails in Matrix Multiplication

**Problem:** Let $A = \begin{bmatrix} 1 & -3 & 2 \\ 2 & 1 & -3 \\ 4 & -3 & -1 \end{bmatrix}$, $B = \begin{bmatrix} 1 & 4 & 1 & 0 \\ 2 & 1 & 1 & 1 \\ 1 & -2 & 1 & 2 \end{bmatrix}$, and $C = \begin{bmatrix} 2 & 1 & -1 & -2 \\ 3 & -2 & -1 & -1 \\ 2 & -5 & -1 & 0 \end{bmatrix}$. Prove that in matrix multiplication, the cancellation law does not hold.

**Idea / Strategy:** Show that $AB = AC$ even though $B \neq C$. This proves that we cannot simply "cancel" $A$ from both sides of $AB = AC$.

**Step 1:** Compute $AB$ (order $3 \times 3$ times $3 \times 4$ gives order $3 \times 4$).

$$
AB = \begin{bmatrix} 1 & -3 & 2 \\ 2 & 1 & -3 \\ 4 & -3 & -1 \end{bmatrix} \begin{bmatrix} 1 & 4 & 1 & 0 \\ 2 & 1 & 1 & 1 \\ 1 & -2 & 1 & 2 \end{bmatrix}
$$

- **Row 1 of $AB$:**
  - $(1,1): 1(1) + (-3)(2) + 2(1) = 1 - 6 + 2 = -3$
  - $(1,2): 1(4) + (-3)(1) + 2(-2) = 4 - 3 - 4 = -3$
  - $(1,3): 1(1) + (-3)(1) + 2(1) = 1 - 3 + 2 = 0$
  - $(1,4): 1(0) + (-3)(1) + 2(2) = 0 - 3 + 4 = 1$
- **Row 2 of $AB$:**
  - $(2,1): 2(1) + 1(2) + (-3)(1) = 2 + 2 - 3 = 1$
  - $(2,2): 2(4) + 1(1) + (-3)(-2) = 8 + 1 + 6 = 15$
  - $(2,3): 2(1) + 1(1) + (-3)(1) = 2 + 1 - 3 = 0$
  - $(2,4): 2(0) + 1(1) + (-3)(2) = 0 + 1 - 6 = -5$
- **Row 3 of $AB$:**
  - $(3,1): 4(1) + (-3)(2) + (-1)(1) = 4 - 6 - 1 = -3$
  - $(3,2): 4(4) + (-3)(1) + (-1)(-2) = 16 - 3 + 2 = 15$
  - $(3,3): 4(1) + (-3)(1) + (-1)(1) = 4 - 3 - 1 = 0$
  - $(3,4): 4(0) + (-3)(1) + (-1)(2) = 0 - 3 - 2 = -5$

Thus:

$$
AB = \begin{bmatrix} -3 & -3 & 0 & 1 \\ 1 & 15 & 0 & -5 \\ -3 & 15 & 0 & -5 \end{bmatrix}_{3 \times 4}
$$

**Step 2:** Compute $AC$ (order $3 \times 4$).

$$
AC = \begin{bmatrix} 1 & -3 & 2 \\ 2 & 1 & -3 \\ 4 & -3 & -1 \end{bmatrix} \begin{bmatrix} 2 & 1 & -1 & -2 \\ 3 & -2 & -1 & -1 \\ 2 & -5 & -1 & 0 \end{bmatrix}
$$

- **Row 1 of $AC$:**
  - $(1,1): 1(2) + (-3)(3) + 2(2) = 2 - 9 + 4 = -3$
  - $(1,2): 1(1) + (-3)(-2) + 2(-5) = 1 + 6 - 10 = -3$
  - $(1,3): 1(-1) + (-3)(-1) + 2(-1) = -1 + 3 - 2 = 0$
  - $(1,4): 1(-2) + (-3)(-1) + 2(0) = -2 + 3 + 0 = 1$
- **Row 2 of $AC$:**
  - $(2,1): 2(2) + 1(3) + (-3)(2) = 4 + 3 - 6 = 1$
  - $(2,2): 2(1) + 1(-2) + (-3)(-5) = 2 - 2 + 15 = 15$
  - $(2,3): 2(-1) + 1(-1) + (-3)(-1) = -2 - 1 + 3 = 0$
  - $(2,4): 2(-2) + 1(-1) + (-3)(0) = -4 - 1 + 0 = -5$
- **Row 3 of $AC$:**
  - $(3,1): 4(2) + (-3)(3) + (-1)(2) = 8 - 9 - 2 = -3$
  - $(3,2): 4(1) + (-3)(-2) + (-1)(-5) = 4 + 6 + 5 = 15$
  - $(3,3): 4(-1) + (-3)(-1) + (-1)(-1) = -4 + 3 + 1 = 0$
  - $(3,4): 4(-2) + (-3)(-1) + (-1)(0) = -8 + 3 + 0 = -5$

Thus:

$$
AC = \begin{bmatrix} -3 & -3 & 0 & 1 \\ 1 & 15 & 0 & -5 \\ -3 & 15 & 0 & -5 \end{bmatrix}_{3 \times 4}
$$

**Step 3:** Compare $AB$, $AC$, $B$, and $C$.  
Here, $AB = AC$ even though $B \neq C$ (for instance, $b_{11} = 1 \neq 2 = c_{11}$). Therefore, the cancellation law does **not** hold in general for matrix multiplication. (Note: For square matrices, cancellation laws hold only when $A$ is non-singular, i.e., $|A| \neq 0$.)

---

## Positive Integral Powers of a Square Matrix

A matrix $A$ can be multiplied by itself **only if $A$ is a square matrix** (of order $n \times n$), because conformability for $A \cdot A$ requires the number of columns of $A$ to equal the number of rows of $A$.

For any square matrix $A$ and any positive integer $n \in \mathbb{N}$, the $n^{\text{th}}$ positive integral power of $A$ is defined as:

$$
A^n = \underbrace{A A A \dots A}_{n \text{ times}}
$$

### Laws of Positive Integral Powers

For any square matrix $A$ and $m, n \in \mathbb{N}$:

1. **Product of powers:** $A^m A^n = A^{m+n}$
2. **Power of a power:** $(A^m)^n = A^{mn}$
3. **Powers of the identity matrix:** For an identity matrix $I$ of any order,

$$
I^m = I \quad \text{for all } m \in \mathbb{N}
$$

4. **Binomial expansion (only when $A$ and $B$ commute):** If $A$ and $B$ are square matrices of the same order **and $AB = BA$**, then for any $n \in \mathbb{N}$:

$$
(A + B)^n = {}^{n}C_0 A^n + {}^{n}C_1 A^{n-1}B + {}^{n}C_2 A^{n-2}B^2 + \dots + {}^{n}C_n B^n = \sum_{r=0}^{n} {}^{n}C_r A^{n-r} B^r
$$

**Why is $AB = BA$ required?** Let us expand $(A + B)^2$ using distributivity:

$$
(A + B)^2 = (A + B)(A + B) = A^2 + AB + BA + B^2
$$

Only when $AB = BA$ can we combine $AB + BA$ into $2AB$ to get $(A + B)^2 = A^2 + 2AB + B^2$. Without commutativity, the standard binomial theorem fails! Note that since $I$ commutes with every square matrix $A$ of the same order ($AI = IA = A$), the binomial expansion **always** holds for $(A + I)^n$ and $(I + A)^n$.

---

### Example 6: Evaluating a Power of a Scalar Matrix

**Problem:** If $A = \begin{bmatrix} 2 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 2 \end{bmatrix}$, then find $A^5$ in terms of $A$.  
(A) $5A$  
(B) $10A$  
(C) $16A$  
(D) $32A$

**Idea / Strategy:** Write $A = 2I$, or raise the diagonal entries directly to the $5^{\text{th}}$ power, and factor out $2^4 = 16$.

**Step 1:** Notice that $A = \operatorname{diag}(2, 2, 2) = 2I_3$. Raising a diagonal matrix to the $5^{\text{th}}$ power raises each diagonal entry to the $5^{\text{th}}$ power:

$$
A^5 = \begin{bmatrix} 2^5 & 0 & 0 \\ 0 & 2^5 & 0 \\ 0 & 0 & 2^5 \end{bmatrix}
$$

**Step 2:** Factor out $2^4 = 16$ from every entry:

$$
A^5 = 2^4 \begin{bmatrix} 2 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 2 \end{bmatrix} = 16A
$$

**Final Answer:** **(C) $16A$**.

---

### Example 7: Expanding $(A + I)^5$ When $A^2 = A$

**Problem:** If $A$ is a square matrix satisfying $A^2 = A$ (an idempotent matrix) and $I$ is the identity matrix of the same order, then $(A + I)^5$ is equal to:  
(A) $I + 60I$  
(B) $I + 16A$  
(C) $I + 31A$  
(D) none of these

**Idea / Strategy:** Since $AI = IA = A$, the binomial theorem applies to $(A + I)^5$. Use $A^2 = A$ to reduce all higher powers $A^3, A^4, A^5$ to $A$.

**Step 1:** Expand $(A + I)^5$ using the binomial theorem (valid because $AI = IA$).

$$
(A + I)^5 = I^5 + {}^{5}C_1 I^4 A + {}^{5}C_2 I^3 A^2 + {}^{5}C_3 I^2 A^3 + {}^{5}C_4 I A^4 + A^5
$$

$$
= I + 5A + 10A^2 + 10A^3 + 5A^4 + A^5
$$

**Step 2:** Reduce higher powers of $A$. Since $A^2 = A$:
- $A^3 = A^2 \cdot A$? Wait: $A^3 = A^2 A = A A = A^2 = A$
- Similarly, $A^4 = A$ and $A^5 = A$

**Step 3:** Substitute back into the expansion.

$$
(A + I)^5 = I + 5A + 10A + 10A + 5A + A = I + (5 + 10 + 10 + 5 + 1)A = I + 31A
$$

**Final Answer:** **(C) $I + 31A$**.

---

### Example 8: Finding the Minimum $n \in \mathbb{N}$ Using a Matrix Polynomial Relation

**Problem:** A square matrix $P$ satisfies $P^2 = I - P$, where $I$ is the identity matrix. If $P^n = 5I - 8P$ ($n \in \mathbb{N}$), then find the minimum value of $n$.  
(A) $4$  
(B) $5$  
(C) $6$  
(D) $7$

**Idea / Strategy:** Repeatedly multiply by $P$ and substitute $P^2 = I - P$ at each step to express $P^3, P^4, P^5, \dots$ as linear combinations of $I$ and $P$ until $5I - 8P$ appears.

**Step 1:** Compute $P^3$ using $P^2 = I - P$.

$$
P^3 = P \cdot P^2 = P(I - P) = P - P^2 = P - (I - P) = 2P - I
$$

**Step 2:** Compute $P^4$.

$$
P^4 = P \cdot P^3 = P(2P - I) = 2P^2 - P = 2(I - P) - P = 2I - 3P
$$

**Step 3:** Compute $P^5$.

$$
P^5 = P \cdot P^4 = P(2I - 3P) = 2P - 3P^2 = 2P - 3(I - P) = 5P - 3I
$$

**Step 4:** Compute $P^6$.

$$
P^6 = P \cdot P^5 = P(5P - 3I) = 5P^2 - 3P = 5(I - P) - 3P = 5I - 8P
$$

Comparing with $P^n = 5I - 8P$, the minimum natural number is $n = 6$.

**Final Answer:** **(C) $6$**.

---

### Example 9: Proving a Closed-Form Formula for $A^k$ by Mathematical Induction

**Problem:** If $A = \begin{bmatrix} 3 & -4 \\ 1 & -1 \end{bmatrix}$, show that $A^k = \begin{bmatrix} 1 + 2k & -4k \\ k & 1 - 2k \end{bmatrix}$ for every positive integer $k$.

**Idea / Strategy:** Verify the base case ($k = 1$, and optionally $k = 2, 3$ to see the pattern), assume the formula holds for $k$, and prove it holds for $k + 1$ by computing $A^{k+1} = A^k A$.

**Step 1: Base Case ($k = 1$).**  
Substitute $k = 1$ into the right-hand side:

$$
\begin{bmatrix} 1 + 2(1) & -4(1) \\ 1 & 1 - 2(1) \end{bmatrix} = \begin{bmatrix} 3 & -4 \\ 1 & -1 \end{bmatrix} = A^1
$$

Let us also check $k = 2$ and $k = 3$ directly:

$$
A^2 = \begin{bmatrix} 3 & -4 \\ 1 & -1 \end{bmatrix} \begin{bmatrix} 3 & -4 \\ 1 & -1 \end{bmatrix} = \begin{bmatrix} 9 - 4 & -12 + 4 \\ 3 - 1 & -4 + 1 \end{bmatrix} = \begin{bmatrix} 5 & -8 \\ 2 & -3 \end{bmatrix} = \begin{bmatrix} 1 + 2(2) & -4(2) \\ 2 & 1 - 2(2) \end{bmatrix}
$$

$$
A^3 = A^2 A = \begin{bmatrix} 5 & -8 \\ 2 & -3 \end{bmatrix} \begin{bmatrix} 3 & -4 \\ 1 & -1 \end{bmatrix} = \begin{bmatrix} 15 - 8 & -20 + 8 \\ 6 - 3 & -8 + 3 \end{bmatrix} = \begin{bmatrix} 7 & -12 \\ 3 & -5 \end{bmatrix} = \begin{bmatrix} 1 + 2(3) & -4(3) \\ 3 & 1 - 2(3) \end{bmatrix}
$$

So the formula holds for $k = 1, 2, 3$.

**Step 2: Inductive Hypothesis.**  
Assume the formula is true for some positive integer $k$:

$$
A^k = \begin{bmatrix} 1 + 2k & -4k \\ k & 1 - 2k \end{bmatrix}
$$

**Step 3: Inductive Step (prove for $k + 1$).**  
Compute $A^{k+1} = A^k A$:

$$
A^{k+1} = \begin{bmatrix} 1 + 2k & -4k \\ k & 1 - 2k \end{bmatrix} \begin{bmatrix} 3 & -4 \\ 1 & -1 \end{bmatrix}
$$

Compute each entry carefully:
- $(1, 1)$: $(1 + 2k)(3) + (-4k)(1) = 3 + 6k - 4k = 3 + 2k = 1 + 2(k + 1)$
- $(1, 2)$: $(1 + 2k)(-4) + (-4k)(-1) = -4 - 8k + 4k = -4 - 4k = -4(k + 1)$
- $(2, 1)$: $k(3) + (1 - 2k)(1) = 3k + 1 - 2k = k + 1$
- $(2, 2)$: $k(-4) + (1 - 2k)(-1) = -4k - 1 + 2k = -1 - 2k = 1 - 2(k + 1)$

Thus:

$$
A^{k+1} = \begin{bmatrix} 1 + 2(k + 1) & -4(k + 1) \\ k + 1 & 1 - 2(k + 1) \end{bmatrix}
$$

**Conclusion:** Since the statement is true for $k = 1$ and its truth for $k$ implies its truth for $k + 1$, by the principle of mathematical induction the formula holds for all positive integers $k$.

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Conformability for $AB$ | $\text{cols}(A) = \text{rows}(B)$ ($n = p$) | $A_{m \times n}, B_{p \times q}$; product has order $m \times q$ |
| General $(i, j)$ entry | $(AB)_{ij} = \sum_{r=1}^{n} a_{ir} b_{rj}$ | $1 \le i \le m$, $1 \le j \le q$ |
| Commuting / Anti-commuting | $AB = BA$ / $AB = -BA$ | $A, B$ square of same order |
| Associativity | $(AB)C = A(BC)$ | $A, B, C$ conformable for $AB$ and $BC$ |
| Distributivity | $A(B + C) = AB + AC$, $(A + B)C = AC + BC$ | $A, B, C$ conformable for sums and products |
| Trace of product | $\operatorname{tr}(AB) = \operatorname{tr}(BA)$ | $A_{m \times n}, B_{n \times m}$ |
| Laws of integral powers | $A^m A^n = A^{m+n}$, $(A^m)^n = A^{mn}$, $I^m = I$ | $A$ square matrix; $m, n \in \mathbb{N}$ |
| Matrix binomial theorem | $(A + B)^n = \sum_{r=0}^{n} {}^{n}C_r A^{n-r} B^r$ | $A, B$ square of same order and $AB = BA$; $n \in \mathbb{N}$ |

---

## Common Mistakes and JEE Traps

1. **Assuming $AB = BA$ when expanding $(A + B)^2$ or $(A + B)(A - B)$**
   - **Wrong:** $(A + B)^2 = A^2 + 2AB + B^2$ and $(A + B)(A - B) = A^2 - B^2$ for any square matrices $A, B$.
   - **Right:** $(A + B)^2 = A^2 + AB + BA + B^2$ and $(A + B)(A - B) = A^2 - AB + BA - B^2$. The simplified forms hold **only** when $AB = BA$.

2. **Cancelling a matrix from $AB = AC$**
   - **Wrong:** $AB = AC \implies B = C$ for any non-zero matrix $A$.
   - **Right:** Even if $A \neq O$, $AB = AC$ does **not** imply $B = C$ (as seen in Example 5). Cancellation is valid only when $A$ is a non-singular square matrix ($|A| \neq 0$).

3. **Assuming $AB = O \implies A = O$ or $B = O$**
   - **Wrong:** Treating matrix equations like scalar equations: $AB = O \implies A = O$ or $B = O$.
   - **Right:** Two non-zero matrices can be divisors of zero and multiply to $O$.

4. **Reversing the order of pre-factor and post-factor**
   - **Wrong:** Computing $BA$ when asked for $AB$, or multiplying $A_{2 \times 3}$ and $B_{2 \times 3}$ directly.
   - **Right:** Always check $\text{cols}(\text{pre-factor}) = \text{rows}(\text{post-factor})$.

---

## Quick Check (Try It Yourself)

**Question 1:** If $A$ has order $3 \times 2$, $B$ has order $2 \times 4$, and $C$ has order $4 \times 3$, which of the following products are defined, and what are their orders: $AB$, $BA$, $ABC$, and $\operatorname{tr}(AC)$?

<details>
<summary>Show Answer & Explanation</summary>

- **$AB$:** Defined, because $\text{cols}(A) = 2 = \text{rows}(B)$. Order of $AB$ is $3 \times 4$.
- **$BA$:** Not defined, because $\text{cols}(B) = 4 \neq 3 = \text{rows}(A)$.
- **$ABC$:** Since $AB$ has order $3 \times 4$ and $C$ has order $4 \times 3$, $(AB)C$ is defined with order $3 \times 3$.
- **$\operatorname{tr}(AC)$:** Not defined, because $AC$ itself is not defined ($\text{cols}(A) = 2 \neq 4 = \text{rows}(C)$).

</details>

**Question 2:** Find the value of $x$ if $\begin{bmatrix} 1 & 2 & 1 \end{bmatrix} \begin{bmatrix} 1 & 2 & 0 \\ 2 & 0 & 1 \\ 1 & 0 & 2 \end{bmatrix} \begin{bmatrix} 0 \\ 2 \\ x \end{bmatrix} = O$.

<details>
<summary>Show Answer & Explanation</summary>

First, multiply the row matrix and the $3 \times 3$ matrix:

$$
\begin{bmatrix} 1 & 2 & 1 \end{bmatrix} \begin{bmatrix} 1 & 2 & 0 \\ 2 & 0 & 1 \\ 1 & 0 & 2 \end{bmatrix} = \begin{bmatrix} 1+4+1 & 2+0+0 & 0+2+2 \end{bmatrix} = \begin{bmatrix} 6 & 2 & 4 \end{bmatrix}
$$

Next, multiply by $\begin{bmatrix} 0 \\ 2 \\ x \end{bmatrix}$:

$$
\begin{bmatrix} 6 & 2 & 4 \end{bmatrix} \begin{bmatrix} 0 \\ 2 \\ x \end{bmatrix} = \begin{bmatrix} 0 + 4 + 4x \end{bmatrix} = \begin{bmatrix} 4 + 4x \end{bmatrix}
$$

Setting this equal to $[0]$ gives $4 + 4x = 0 \implies x = -1$.

</details>

**Question 3:** If $A$ is a square matrix such that $A^2 = O$ (a nilpotent matrix of index $2$), find $(I + A)^{100}$.

<details>
<summary>Show Answer & Explanation</summary>

Since $I$ commutes with $A$ ($IA = AI = A$), we can apply the binomial theorem:

$$
(I + A)^{100} = {}^{100}C_0 I^{100} + {}^{100}C_1 I^{99} A + {}^{100}C_2 I^{98} A^2 + \dots + {}^{100}C_{100} A^{100}
$$

Because $A^2 = O$, every power $A^k = O$ for all $k \ge 2$. Also $I^m = I$ for all $m \in \mathbb{N}$. Thus all terms from $A^2$ onward vanish:

$$
(I + A)^{100} = I + 100A + O + \dots + O = I + 100A
$$

</details>

