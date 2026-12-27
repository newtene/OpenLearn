## Introduction

In ordinary arithmetic, solving an equation like $5x = 15$ is effortless: you divide both sides by $5$ (or multiply by $5^{-1} = \frac{1}{5}$) to get $x = 3$. In matrix algebra, however, **matrix division does not exist**. You cannot write $\frac{B}{A}$ for two matrices $A$ and $B$. Instead, to isolate an unknown matrix $X$ in an equation such as $AX = B$, we need a multiplicative counterpart to $\frac{1}{a}$ a matrix $A^{-1}$ that "undoes" multiplication by $A$ and brings us back to the identity matrix $I$.

Understanding when $A^{-1}$ exists, how to compute it using $\operatorname{adj} A$ and $|A|$, how it interacts with transposes, products, powers, and special matrices, and when you are legally allowed to "cancel" a matrix from both sides of an equation is one of the highest-yield skills in JEE Algebra.

**Prerequisites:** Before starting this lesson, you should be comfortable with:
- Matrix multiplication and the identity matrix $I_n$
- Determinants ($|A|$) of $2 \times 2$ and $3 \times 3$ matrices
- Transpose of a matrix ($A^T$) and cofactors ($C_{ij}$)
- Adjoint of a square matrix ($\operatorname{adj} A = [C_{ij}]^T$) and the fundamental identity $A(\operatorname{adj} A) = (\operatorname{adj} A)A = |A|I_n$

---

## Definition of an Invertible (Reciprocal) Matrix

A square matrix $A$ of order $n$ is said to be **invertible** (or **non-singular**) if and only if $|A| \neq 0$ and there exists a square matrix $B$ of the same order $n$ such that:

$$
AB = I_n = BA
$$

The matrix $B$ is called the **inverse** (or **reciprocal**) of $A$ and is denoted by $A^{-1}$. In compact form:

$$
A^{-1} = B \iff AB = I = BA
$$

Notice two crucial facts from this definition:
1. **Only square matrices can be invertible.** If $A$ is rectangular ($m \times n$ with $m \neq n$), $AB$ and $BA$ cannot even produce identity matrices of the same order.
2. **Non-singularity is both necessary and sufficient.** If $AB = I$, taking determinants gives $|A||B| = |I| = 1$, which forces $|A| \neq 0$. Conversely, whenever $|A| \neq 0$, an inverse is guaranteed to exist.

### Example 1: Verifying an Inverse Using the Definition (Easy)

**Idea / Strategy:** To check whether a given matrix $B$ is the inverse of $A$, multiply $AB$ and $BA$ directly and verify that both equal the identity matrix $I$.

Let $F(x) = \begin{bmatrix} \cos x & -\sin x & 0 \\ \sin x & \cos x & 0 \\ 0 & 0 & 1 \end{bmatrix}$. Find $[F(x)]^{-1}$.

**Step 1: Check invertibility via the determinant.**
Expanding $|F(x)|$ along the third row:

$$
|F(x)| = 1 \cdot (\cos^2 x + \sin^2 x) = 1 \neq 0
$$

Thus, $F(x)$ is non-singular and invertible for every real number $x$.

**Step 2: Test $F(-x)$ as a candidate inverse.**
Replace $x$ with $-x$ in $F(x)$ using $\cos(-x) = \cos x$ and $\sin(-x) = -\sin x$:

$$
F(-x) = \begin{bmatrix} \cos x & \sin x & 0 \\ -\sin x & \cos x & 0 \\ 0 & 0 & 1 \end{bmatrix}
$$

**Step 3: Multiply $F(x)F(-x)$ to verify.**

$$
F(x)F(-x) = \begin{bmatrix} \cos x & -\sin x & 0 \\ \sin x & \cos x & 0 \\ 0 & 0 & 1 \end{bmatrix} \begin{bmatrix} \cos x & \sin x & 0 \\ -\sin x & \cos x & 0 \\ 0 & 0 & 1 \end{bmatrix}
$$

$$
= \begin{bmatrix} \cos^2 x + \sin^2 x & \cos x \sin x - \sin x \cos x & 0 \\ \sin x \cos x - \cos x \sin x & \sin^2 x + \cos^2 x & 0 \\ 0 & 0 & 1 \end{bmatrix} = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix} = I_3
$$

Similarly, $F(-x)F(x) = I_3$. Therefore, $[F(x)]^{-1} = F(-x)$.

---

## Formula for the Inverse: $A^{-1} = \frac{\operatorname{adj} A}{|A|}$

### Derivation from the Adjoint Identity

For any square matrix $A$ of order $n$, the product of $A$ and its adjoint satisfies:

$$
A(\operatorname{adj} A) = (\operatorname{adj} A)A = |A|I_n
$$

If $A$ is non-singular ($|A| \neq 0$), we can pre-multiply both sides by $A^{-1}$ (or simply divide by the non-zero scalar $|A|$):

$$
A^{-1} A (\operatorname{adj} A) = A^{-1} |A| I_n
$$

$$
I_n (\operatorname{adj} A) = |A| A^{-1}
$$

Dividing both sides by $|A| \neq 0$ gives the standard formula:

$$
A^{-1} = \frac{\operatorname{adj} A}{|A|}
$$

**Shortcut for $2 \times 2$ Matrices:**
If $A = \begin{bmatrix} p & q \\ r & s \end{bmatrix}$ with $|A| = ps - qr \neq 0$, you can write $\operatorname{adj} A$ immediately by swapping the main diagonal entries and negating the off-diagonal entries:

$$
\operatorname{adj} A = \begin{bmatrix} s & -q \\ -r & p \end{bmatrix} \implies A^{-1} = \frac{1}{ps - qr} \begin{bmatrix} s & -q \\ -r & p \end{bmatrix}
$$

### Example 2: Finding $M^{-1}$ Where $M = AB$ for Rectangular Matrices (Medium)

**Idea / Strategy:** Individual rectangular matrices $A$ ($2 \times 3$) and $B$ ($3 \times 2$) do not have inverses, so $(AB)^{-1} = B^{-1}A^{-1}$ cannot be applied here! Instead, first compute the square product matrix $M = AB$, check $|M| \neq 0$, and then use $M^{-1} = \frac{\operatorname{adj} M}{|M|}$.

If $A = \begin{bmatrix} 0 & -1 & 2 \\ 2 & -2 & 0 \end{bmatrix}$, $B = \begin{bmatrix} 0 & 1 \\ 1 & 0 \\ 1 & 1 \end{bmatrix}$, and $M = AB$, find $M^{-1}$.

**Step 1: Multiply $A$ ($2 \times 3$) and $B$ ($3 \times 2$) to get $M$ ($2 \times 2$).**

$$
M = AB = \begin{bmatrix} 0 & -1 & 2 \\ 2 & -2 & 0 \end{bmatrix} \begin{bmatrix} 0 & 1 \\ 1 & 0 \\ 1 & 1 \end{bmatrix} = \begin{bmatrix} 0(0) + (-1)(1) + 2(1) & 0(1) + (-1)(0) + 2(1) \\ 2(0) + (-2)(1) + 0(1) & 2(1) + (-2)(0) + 0(1) \end{bmatrix} = \begin{bmatrix} 1 & 2 \\ -2 & 2 \end{bmatrix}
$$

**Step 2: Check $|M| \neq 0$ and compute $\operatorname{adj} M$.**

$$
|M| = (1)(2) - (2)(-2) = 2 + 4 = 6 \neq 0
$$

Using the $2 \times 2$ adjoint shortcut (swap $1$ and $2$, negate $2$ and $-2$):

$$
\operatorname{adj} M = \begin{bmatrix} 2 & -2 \\ 2 & 1 \end{bmatrix}
$$

**Step 3: Compute $M^{-1}$.**

$$
M^{-1} = \frac{1}{6} \begin{bmatrix} 2 & -2 \\ 2 & 1 \end{bmatrix} = \begin{bmatrix} \frac{1}{3} & -\frac{1}{3} \\ \frac{1}{3} & \frac{1}{6} \end{bmatrix}
$$

### Example 3: Matrix Product Involving Trigonometric Inverse (Medium)

**Idea / Strategy:** Compute the inverse of the second $2 \times 2$ matrix using the $\frac{\operatorname{adj}}{|\cdot|}$ shortcut, factor out the scalar $\frac{1}{\sec^2(\theta/2)} = \cos^2(\theta/2)$, multiply the two matrices, and simplify using half-angle trigonometric identities.

Evaluate $\begin{bmatrix} 1 & -\tan(\theta/2) \\ \tan(\theta/2) & 1 \end{bmatrix} \begin{bmatrix} 1 & \tan(\theta/2) \\ -\tan(\theta/2) & 1 \end{bmatrix}^{-1}$, assuming $\cos(\theta/2) \neq 0$.

**Step 1: Find the inverse of $K = \begin{bmatrix} 1 & \tan(\theta/2) \\ -\tan(\theta/2) & 1 \end{bmatrix}$.**
The determinant is:

$$
|K| = 1 - \left(-\tan^2\frac{\theta}{2}\right) = 1 + \tan^2\frac{\theta}{2} = \sec^2\frac{\theta}{2} \neq 0
$$

Using the $2 \times 2$ adjoint rule:

$$
\operatorname{adj} K = \begin{bmatrix} 1 & -\tan(\theta/2) \\ \tan(\theta/2) & 1 \end{bmatrix}
$$

$$
K^{-1} = \frac{1}{\sec^2(\theta/2)} \begin{bmatrix} 1 & -\tan(\theta/2) \\ \tan(\theta/2) & 1 \end{bmatrix}
$$

**Step 2: Multiply by the first matrix.**

$$
\text{Product} = \frac{1}{\sec^2(\theta/2)} \begin{bmatrix} 1 & -\tan(\theta/2) \\ \tan(\theta/2) & 1 \end{bmatrix} \begin{bmatrix} 1 & -\tan(\theta/2) \\ \tan(\theta/2) & 1 \end{bmatrix}
$$

$$
= \cos^2\frac{\theta}{2} \begin{bmatrix} 1 - \tan^2(\theta/2) & -2\tan(\theta/2) \\ 2\tan(\theta/2) & 1 - \tan^2(\theta/2) \end{bmatrix}
$$

**Step 3: Distribute $\cos^2(\theta/2)$ and apply double-angle formulas.**
Since $\cos^2(\theta/2)\tan(\theta/2) = \sin(\theta/2)\cos(\theta/2)$ and $\cos^2(\theta/2)\tan^2(\theta/2) = \sin^2(\theta/2)$:

$$
= \begin{bmatrix} \cos^2(\theta/2) - \sin^2(\theta/2) & -2\sin(\theta/2)\cos(\theta/2) \\ 2\sin(\theta/2)\cos(\theta/2) & \cos^2(\theta/2) - \sin^2(\theta/2) \end{bmatrix} = \begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}
$$

### Example 4: Finding $A^{-1}$ via a Matrix Polynomial Identity (JEE Level)

**Idea / Strategy:** Compute $|A|$, $\operatorname{adj} A$, $A^{-1}$, and $A^2$ explicitly, then compare corresponding entries in the given matrix equation $6A^{-1} = A^2 + cA + dI$ to solve for $c$ and $d$.

If $A = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 1 \\ 0 & -2 & 4 \end{bmatrix}$, $I = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}$, and $A^{-1} = \frac{1}{6}(A^2 + cA + dI)$, find the values of $c$ and $d$.

**Step 1: Find $|A|$ and $A^{-1}$.**
Expanding $|A|$ along the first row:

$$
|A| = 1(4 - (-2)) = 6 \neq 0
$$

Computing the cofactors of $A$:
- $C_{11} = 6$, $C_{12} = 0$, $C_{13} = 0$
- $C_{21} = 0$, $C_{22} = 4$, $C_{23} = 2$
- $C_{31} = 0$, $C_{32} = -1$, $C_{33} = 1$

Transposing the cofactor matrix gives $\operatorname{adj} A$:

$$
A^{-1} = \frac{\operatorname{adj} A}{|A|} = \frac{1}{6} \begin{bmatrix} 6 & 0 & 0 \\ 0 & 4 & -1 \\ 0 & 2 & 1 \end{bmatrix}
$$

**Step 2: Compute $A^2$.**

$$
A^2 = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 1 \\ 0 & -2 & 4 \end{bmatrix} \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 1 \\ 0 & -2 & 4 \end{bmatrix} = \begin{bmatrix} 1 & 0 & 0 \\ 0 & -1 & 5 \\ 0 & -10 & 14 \end{bmatrix}
$$

**Step 3: Equate $6A^{-1} = A^2 + cA + dI$ and compare entries.**

$$
\begin{bmatrix} 6 & 0 & 0 \\ 0 & 4 & -1 \\ 0 & 2 & 1 \end{bmatrix} = \begin{bmatrix} 1 & 0 & 0 \\ 0 & -1 & 5 \\ 0 & -10 & 14 \end{bmatrix} + \begin{bmatrix} c & 0 & 0 \\ 0 & c & c \\ 0 & -2c & 4c \end{bmatrix} + \begin{bmatrix} d & 0 & 0 \\ 0 & d & 0 \\ 0 & 0 & d \end{bmatrix}
$$

Comparing the $(2,3)$ entry:

$$
-1 = 5 + c \implies c = -6
$$

Comparing the $(3,3)$ entry:

$$
1 = 14 + 4c + d \implies 1 = 14 + 4(-6) + d = -10 + d \implies d = 11
$$

Checking the $(1,1)$ entry: $1 + (-6) + 11 = 6$, which matches. Thus, $c = -6$ and $d = 11$.

---

## Properties of the Inverse of a Matrix

Let $A$ and $B$ be invertible square matrices of the same order $n$. All of the following properties follow directly from the definition $A A^{-1} = I = A^{-1} A$.

### Property 1: Reversal Law for Products

$$
(AB)^{-1} = B^{-1}A^{-1}
$$

**Proof:** Multiply $(AB)$ by $(B^{-1}A^{-1})$ using associativity:

$$
(AB)(B^{-1}A^{-1}) = A(BB^{-1})A^{-1} = A I A^{-1} = A A^{-1} = I
$$

Similarly, $(B^{-1}A^{-1})(AB) = I$. By uniqueness of the inverse, $(AB)^{-1} = B^{-1}A^{-1}$.

**Generalization:** If $A_1, A_2, \dots, A_n$ are all invertible square matrices of the same order, the inverse of their product reverses the order completely:

$$
(A_1 A_2 \dots A_n)^{-1} = A_n^{-1} \dots A_2^{-1} A_1^{-1}
$$

Think of this as the "socks and shoes" rule: if you put on socks ($A_1$) and then shoes ($A_2$), to undo the process you must take off shoes ($A_2^{-1}$) first, then socks ($A_1^{-1}$).

### Property 2: Transpose of Inverse and Symmetric Matrices

If $A$ is invertible, then $A^T$ is also invertible and:

![Diagram of a symmetric matrix showing the main diagonal and symmetric lower-triangular entries](assets/symmetric-matrix.webp)
*Figure: Structure of a symmetric matrix ($A^T = A$): when non-singular, its inverse $A^{-1}$ preserves this exact symmetry.*

$$
(A^T)^{-1} = (A^{-1})^T
$$

**Proof:** Take the transpose of both sides of $A A^{-1} = I$:

$$
(A A^{-1})^T = I^T \implies (A^{-1})^T A^T = I
$$

Similarly, $(A^{-1} A)^T = I^T \implies A^T (A^{-1})^T = I$. Therefore, $(A^T)^{-1} = (A^{-1})^T$.

### Example 5: Proving the Inverse of a Non-Singular Symmetric Matrix is Symmetric (Medium)

**Idea / Strategy:** Use the definition of a symmetric matrix ($A^T = A$) together with the transpose-inverse property $(A^T)^{-1} = (A^{-1})^T$.

Prove that if $A$ is a non-singular symmetric matrix, then $A^{-1}$ is also symmetric.

**Step 1: State what is given.**
Since $A$ is non-singular ($|A| \neq 0$), $A^{-1}$ exists. Since $A$ is symmetric:

$$
A^T = A
$$

**Step 2: Take the inverse of both sides.**

$$
(A^T)^{-1} = A^{-1}
$$

**Step 3: Apply $(A^T)^{-1} = (A^{-1})^T$.**

$$
(A^{-1})^T = A^{-1}
$$

Because the transpose of $A^{-1}$ equals $A^{-1}$ itself, $A^{-1}$ is a symmetric matrix.

### Property 3: Double Inverse, Powers, and Determinant of Inverse

1. **Double Inverse:** $(A^{-1})^{-1} = A$ (since $A^{-1} A = I = A A^{-1}$, $A$ is the inverse of $A^{-1}$).
2. **Positive Integer Powers:** For any $k \in \mathbb{N}$, $(A^k)^{-1} = (A^{-1})^k = A^{-k}$.
   *Proof:* By the reversal law applied $k$ times to $A \cdot A \cdots A$, $(A^k)^{-1} = A^{-1} \cdot A^{-1} \cdots A^{-1} = (A^{-1})^k$.
3. **Determinant of the Inverse:** $|A^{-1}| = |A|^{-1} = \frac{1}{|A|}$.
   *Proof:* Taking determinants on both sides of $A A^{-1} = I$ gives $|A| \cdot |A^{-1}| = |I| = 1$, so $|A^{-1}| = \frac{1}{|A|}$.

### Example 6: Computing $A^{-2}$ Using $(A^k)^{-1} = (A^{-1})^k$ (Medium)

**Idea / Strategy:** Use $A^{-2} = (A^{-1})^2$. First find $A^{-1} = \frac{\operatorname{adj} A}{|A|}$, then square $A^{-1}$ rather than squaring $A$ first and taking cofactors of larger numbers.

For the matrix $A = \begin{bmatrix} 4 & -4 & 5 \\ -2 & 3 & -3 \\ 3 & -3 & 4 \end{bmatrix}$, find $A^{-2}$.

**Step 1: Compute $|A|$.**

$$
|A| = 4(12 - 9) - (-4)(-8 + 9) + 5(6 - 9) = 4(3) + 4(1) + 5(-3) = 12 + 4 - 15 = 1 \neq 0
$$

**Step 2: Compute the cofactor matrix $[C_{ij}]$ and $\operatorname{adj} A$.**
- Row 1 cofactors: $C_{11} = 3$, $C_{12} = -1$, $C_{13} = -3$
- Row 2 cofactors: $C_{21} = 1$, $C_{22} = 1$, $C_{23} = 0$
- Row 3 cofactors: $C_{31} = -3$, $C_{32} = 2$, $C_{33} = 4$

$$
[C_{ij}] = \begin{bmatrix} 3 & -1 & -3 \\ 1 & 1 & 0 \\ -3 & 2 & 4 \end{bmatrix} \implies \operatorname{adj} A = [C_{ij}]^T = \begin{bmatrix} 3 & 1 & -3 \\ -1 & 1 & 2 \\ -3 & 0 & 4 \end{bmatrix}
$$

Since $|A| = 1$:

$$
A^{-1} = \frac{\operatorname{adj} A}{1} = \begin{bmatrix} 3 & 1 & -3 \\ -1 & 1 & 2 \\ -3 & 0 & 4 \end{bmatrix}
$$

**Step 3: Compute $A^{-2} = A^{-1} A^{-1}$.**

$$
A^{-2} = \begin{bmatrix} 3 & 1 & -3 \\ -1 & 1 & 2 \\ -3 & 0 & 4 \end{bmatrix} \begin{bmatrix} 3 & 1 & -3 \\ -1 & 1 & 2 \\ -3 & 0 & 4 \end{bmatrix} = \begin{bmatrix} 9 - 1 + 9 & 3 + 1 + 0 & -9 + 2 - 12 \\ -3 - 1 - 6 & -1 + 1 + 0 & 3 + 2 + 8 \\ -9 + 0 - 12 & -3 + 0 + 0 & 9 + 0 + 16 \end{bmatrix} = \begin{bmatrix} 17 & 4 & -19 \\ -10 & 0 & 13 \\ -21 & -3 & 25 \end{bmatrix}
$$

### Property 4: Idempotent and Nilpotent Matrices

1. **Idempotent Matrix ($A^2 = A$):** If an idempotent matrix $A$ is invertible, then its inverse must be $I$ (and in fact $A$ itself must be $I$).
   *Proof:* Multiply both sides of $A^2 = A$ by $A^{-1}$:
   

$$
A^{-1}(A^2) = A^{-1}A \implies A = I \implies A^{-1} = I
$$

2. **Nilpotent Matrix ($A^m = O$ for some $m \in \mathbb{N}$):** A nilpotent matrix is **never invertible**.
   *Proof:* Taking determinants of $A^m = O$ gives $|A|^m = 0 \implies |A| = 0$. Since $A$ is singular, $A^{-1}$ does not exist.

### Property 5: Orthogonal and Involutory Matrices

1. **Orthogonal Matrix ($A A^T = I$):** An orthogonal matrix $A$ is always invertible (since $|A|^2 = |A||A^T| = |I| = 1 \implies |A| = \pm 1 \neq 0$) and satisfies:

![Rotation of standard basis vectors by multiplication with an orthogonal matrix Q](assets/orthogonal-transformation.webp)
*Figure: An orthogonal matrix $Q$ rotates or reflects basis vectors while preserving lengths and angles, so its inverse is simply its transpose ($Q^{-1} = Q^T$).*

   

$$
A^{-1} = A^T
$$

2. **Involutory Matrix ($A^2 = I$):** An involutory matrix satisfies $A \cdot A = I$, so it is its own inverse:
   

$$
A = A^{-1}
$$

### Example 7: Using Orthogonal Matrix Inverse $P^T = P^{-1}$ (JEE Level)

**Idea / Strategy:** When a matrix $Q$ is defined as $PAP^T$ and you need a high power $Q^{2005}$, check whether $P$ is orthogonal ($PP^T = I$). If so, $P^T = P^{-1}$, and all interior $P^T P$ pairs collapse to $I$.

If $P = \begin{bmatrix} \frac{\sqrt{3}}{2} & \frac{1}{2} \\ -\frac{1}{2} & \frac{\sqrt{3}}{2} \end{bmatrix}$, $A = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}$, $Q = PAP^T$, and $X = P^T Q^{2005} P$, find $X$.

**Step 1: Verify that $P$ is orthogonal.**

$$
PP^T = \begin{bmatrix} \frac{\sqrt{3}}{2} & \frac{1}{2} \\ -\frac{1}{2} & \frac{\sqrt{3}}{2} \end{bmatrix} \begin{bmatrix} \frac{\sqrt{3}}{2} & -\frac{1}{2} \\ \frac{1}{2} & \frac{\sqrt{3}}{2} \end{bmatrix} = \begin{bmatrix} \frac{3}{4} + \frac{1}{4} & -\frac{\sqrt{3}}{4} + \frac{\sqrt{3}}{4} \\ -\frac{\sqrt{3}}{4} + \frac{\sqrt{3}}{4} & \frac{1}{4} + \frac{3}{4} \end{bmatrix} = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix} = I_2
$$

Thus $P$ is orthogonal, so $P^T = P^{-1}$ and $P^T P = I_2$.

**Step 2: Simplify $Q^{2005}$.**

$$
Q^2 = (PAP^T)(PAP^T) = PA(P^T P)AP^T = PA^2 P^T
$$

Continuing by induction:

$$
Q^{2005} = P A^{2005} P^T
$$

**Step 3: Substitute into $X = P^T Q^{2005} P$.**

$$
X = P^T (P A^{2005} P^T) P = (P^T P) A^{2005} (P^T P) = I_2 A^{2005} I_2 = A^{2005}
$$

**Step 4: Compute $A^{2005}$.**
For $A = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}$:

$$
A^2 = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix} \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix} = \begin{bmatrix} 1 & 2 \\ 0 & 1 \end{bmatrix}
$$

By induction, $A^n = \begin{bmatrix} 1 & n \\ 0 & 1 \end{bmatrix}$, so:

$$
X = A^{2005} = \begin{bmatrix} 1 & 2005 \\ 0 & 1 \end{bmatrix}
$$

---

## Cancellation Laws for Matrices

In matrix addition, cancellation always holds: $A + B = A + C \implies B = C$ (by adding $-A$). In matrix multiplication, however, **cancellation does NOT hold in general**.

Let $A, B, C$ be square matrices of the same order $n$. If and only if $A$ is **non-singular** ($|A| \neq 0$), then $A^{-1}$ exists, and we have:

1. **Left Cancellation Law:** $AB = AC \implies B = C$
   *Proof:* Pre-multiply both sides by $A^{-1}$:
   $$A^{-1}(AB) = A^{-1}(AC) \implies (A^{-1}A)B = (A^{-1}A)C \implies IB = IC \implies B = C$$
2. **Right Cancellation Law:** $BA = CA \implies B = C$
   *Proof:* Post-multiply both sides by $A^{-1}$:
   $$(BA)A^{-1} = (CA)A^{-1} \implies B(AA^{-1}) = C(AA^{-1}) \implies BI = CI \implies B = C$$

**Critical Condition:** Both laws require $|A| \neq 0$. If $A$ is singular ($|A| = 0$), you can have $AB = AC$ even when $B \neq C$.

### Example 8: Counterexample When $A$ is Singular (Easy)

**Idea / Strategy:** Construct two non-zero matrices $A$ and $B$ that are divisors of zero ($AB = O$), and compare $AB$ with $AC$ where $C = O$.

Let $A = \begin{bmatrix} 1 & 1 \\ 2 & 2 \end{bmatrix}$, $B = \begin{bmatrix} -1 & 1 \\ 1 & -1 \end{bmatrix}$, and $C = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}$. Show that $AB = AC$ even though $B \neq C$, and explain why left cancellation fails.

**Step 1: Compute $AB$ and $AC$.**

$$AB = \begin{bmatrix} 1 & 1 \\ 2 & 2 \end{bmatrix} \begin{bmatrix} -1 & 1 \\ 1 & -1 \end{bmatrix} = \begin{bmatrix} -1 + 1 & 1 - 1 \\ -2 + 2 & 2 - 2 \end{bmatrix} = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}$$

$$AC = \begin{bmatrix} 1 & 1 \\ 2 & 2 \end{bmatrix} \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix} = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}$$

**Step 2: Check $|A|$.**
Here $AB = AC = O$, yet $B \neq C$. Left cancellation fails because:

$$|A| = (1)(2) - (1)(2) = 0$$

Since $A$ is singular, $A^{-1}$ does not exist, so we cannot pre-multiply by $A^{-1}$ to cancel $A$.

### Example 9: Solving a Matrix Equation $BPA = C$ Using Inverses (JEE Level)

**Idea / Strategy:** When an unknown matrix $P$ is sandwiched between two square matrices ($BPA = C$), check that both $B$ and $A$ are non-singular, then isolate $P$ by pre-multiplying by $B^{-1}$ and post-multiplying by $A^{-1}$ (which is equivalent to applying left and right cancellation).

Given $A = \begin{bmatrix} 1 & 1 & 1 \\ 2 & 4 & 1 \\ 2 & 3 & 1 \end{bmatrix}$ and $B = \begin{bmatrix} 2 & 3 \\ 3 & 4 \end{bmatrix}$, find $P$ such that $BPA = \begin{bmatrix} 1 & 0 & 1 \\ 0 & 1 & 0 \end{bmatrix}$.

**Step 1: Determine the order of $P$ and check $|B| \neq 0, |A| \neq 0$.**
Since $B$ is $2 \times 2$, $A$ is $3 \times 3$, and $BPA$ is $2 \times 3$, $P$ must be a $2 \times 3$ matrix.
Check determinants:

$$|B| = 2(4) - 3(3) = 8 - 9 = -1 \neq 0$$

$$|A| = 1(4 - 3) - 1(2 - 2) + 1(6 - 8) = 1 - 0 - 2 = -1 \neq 0$$

Both $B$ and $A$ are invertible!

**Step 2: Find $B^{-1}$ and $A^{-1}$.**
For $B$:

$$B^{-1} = \frac{1}{-1} \begin{bmatrix} 4 & -3 \\ -3 & 2 \end{bmatrix} = \begin{bmatrix} -4 & 3 \\ 3 & -2 \end{bmatrix}$$

For $A$, compute the cofactors:
- Row 1: $C_{11} = 1$, $C_{12} = 0$, $C_{13} = -2$
- Row 2: $C_{21} = 2$, $C_{22} = -1$, $C_{23} = -1$
- Row 3: $C_{31} = -3$, $C_{32} = 1$, $C_{33} = 2$

$$\operatorname{adj} A = \begin{bmatrix} 1 & 2 & -3 \\ 0 & -1 & 1 \\ -2 & -1 & 2 \end{bmatrix} \implies A^{-1} = \frac{\operatorname{adj} A}{-1} = \begin{bmatrix} -1 & -2 & 3 \\ 0 & 1 & -1 \\ 2 & 1 & -2 \end{bmatrix}$$

**Step 3: Isolate $P = B^{-1} C A^{-1}$ where $C = \begin{bmatrix} 1 & 0 & 1 \\ 0 & 1 & 0 \end{bmatrix}$.**
First compute $B^{-1} C$:

$$B^{-1} C = \begin{bmatrix} -4 & 3 \\ 3 & -2 \end{bmatrix} \begin{bmatrix} 1 & 0 & 1 \\ 0 & 1 & 0 \end{bmatrix} = \begin{bmatrix} -4 & 3 & -4 \\ 3 & -2 & 3 \end{bmatrix}$$

Now post-multiply by $A^{-1}$:

$$P = \begin{bmatrix} -4 & 3 & -4 \\ 3 & -2 & 3 \end{bmatrix} \begin{bmatrix} -1 & -2 & 3 \\ 0 & 1 & -1 \\ 2 & 1 & -2 \end{bmatrix} = \begin{bmatrix} 4 + 0 - 8 & 8 + 3 - 4 & -12 - 3 + 8 \\ -3 + 0 + 6 & -6 - 2 + 3 & 9 + 2 - 6 \end{bmatrix} = \begin{bmatrix} -4 & 7 & -7 \\ 3 & -5 & 5 \end{bmatrix}$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Definition of Inverse | $A^{-1} = B \iff AB = I = BA$ | $A$ is square and $\|A\| \neq 0$ |
| Adjoint Formula | $A^{-1} = \frac{\operatorname{adj} A}{\|A\|}$ | $\|A\| \neq 0$ |
| Reversal Law | $(AB)^{-1} = B^{-1}A^{-1}$ | $A, B$ invertible of same order |
| Generalized Reversal Law | $(A_1 A_2 \dots A_n)^{-1} = A_n^{-1} \dots A_2^{-1} A_1^{-1}$ | All $A_i$ invertible of same order |
| Transpose of Inverse | $(A^T)^{-1} = (A^{-1})^T$ | $\|A\| \neq 0$ |
| Double Inverse | $(A^{-1})^{-1} = A$ | $\|A\| \neq 0$ |
| Powers of Inverse | $(A^k)^{-1} = (A^{-1})^k = A^{-k}$ | $\|A\| \neq 0$, $k \in \mathbb{N}$ |
| Determinant of Inverse | $\|A^{-1}\| = \|A\|^{-1} = \frac{1}{\|A\|}$ | $\|A\| \neq 0$ |
| Idempotent Invertible Matrix | $A^2 = A \text{ and } \|A\| \neq 0 \implies A^{-1} = I$ | $A = I$ |
| Nilpotent Matrix | $A^m = O \implies \|A\| = 0$ | Never invertible |
| Orthogonal Matrix | $AA^T = I \implies A^{-1} = A^T$ | Always invertible ($\|A\| = \pm 1$) |
| Involutory Matrix | $A^2 = I \implies A = A^{-1}$ | Always invertible ($\|A\| = \pm 1$) |
| Left Cancellation Law | $AB = AC \implies B = C$ | $\|A\| \neq 0$ (non-singular) |
| Right Cancellation Law | $BA = CA \implies B = C$ | $\|A\| \neq 0$ (non-singular) |

---

## Common Mistakes and JEE Traps

| Trap / Wrong Assumption | Correct Fact | Why It Matters in JEE |
| :--- | :--- | :--- |
| **Wrong:** $(AB)^{-1} = A^{-1}B^{-1}$ | **Right:** $(AB)^{-1} = B^{-1}A^{-1}$ | Matrix multiplication is not commutative; forgetting to reverse the order is the most common algebra error. |
| **Wrong:** $AB = AC \implies B = C$ for all matrices $A$ | **Right:** Holds **only if** $\|A\| \neq 0$ | In JEE True/False or assertion-reason questions, cancelling a singular matrix (or assuming $AB = O \implies A = O$ or $B = O$) is a classic trap. |
| **Wrong:** $(AB)^{-1} = B^{-1}A^{-1}$ even when $A$ is $2 \times 3$ and $B$ is $3 \times 2$ | **Right:** $A^{-1}$ and $B^{-1}$ do not exist for rectangular matrices; compute $M = AB$ first, then $M^{-1}$ | Only square non-singular matrices have inverses, even though their product $AB$ can be square and invertible. |
| **Wrong:** Forgetting to transpose the cofactor matrix when writing $\operatorname{adj} A$ | **Right:** $\operatorname{adj} A = [C_{ij}]^T$ | Always transpose the cofactor matrix before dividing by $\|A\|$. |

---

## Quick Check (Try It Yourself)

1. If $A$ is a square matrix of order $3$ with $|A| = 4$, what is the value of $|A^{-1}|$?

<details>
<summary>Show Answer & Explanation</summary>

Using the property $|A^{-1}| = |A|^{-1} = \frac{1}{|A|}$:

$$|A^{-1}| = \frac{1}{4}$$

</details>

2. Suppose $A$ is a $2 \times 2$ matrix satisfying $A^2 - 5A + 7I = O$. Express $A^{-1}$ in terms of $A$ and $I$.

<details>
<summary>Show Answer & Explanation</summary>

Rewrite the equation as $A(5I - A) = 7I$, or equivalently:

$$A \left(\frac{1}{7}(5I - A)\right) = I$$

Therefore, $A^{-1} = \frac{1}{7}(5I - A)$ (which also confirms $|A| \neq 0$ since $A$ has a right inverse).

</details>

3. True or False: If $A, B, C$ are $3 \times 3$ matrices such that $AB = AC$ and $A \neq O$, then $B = C$.

<details>
<summary>Show Answer & Explanation</summary>

**False.** Non-zero ($A \neq O$) is not enough! Cancellation requires $A$ to be **non-singular** ($|A| \neq 0$). If $A \neq O$ but $|A| = 0$, $AB = AC$ can still hold with $B \neq C$.

</details>

