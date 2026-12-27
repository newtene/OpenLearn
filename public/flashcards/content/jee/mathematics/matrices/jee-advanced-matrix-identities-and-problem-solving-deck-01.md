---
deckId: "jee-mathematics-matrices-jee-advanced-matrix-identities-and-problem-solving-deck-01"
lessonId: "jee-mathematics-matrices-jee-advanced-matrix-identities-and-problem-solving"
title: "JEE Advanced Matrix Identities and Problem Solving Deck 1"
subject: "Mathematics"
chapter: "Matrices"
description: "Master trigonometric half-angle substitutions, functional inverses, and characteristic equations for 2x2 and 3x3 matrices in JEE Advanced."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [matrices, half-angle, trigonometric-substitutions]
- **Source:** lesson-notes

**Front:**
What is the Weierstrass (tangent half-angle) substitution for $\cos\alpha$ and $\sin\alpha$ in terms of $t = \tan(\alpha/2)$?

**Hint:**
Think of the double-angle formulas expressed in terms of $\tan(\alpha/2)$ over $1 + \tan^2(\alpha/2)$.

**Solution:**
**Answer:**
1. Let $t = \tan(\alpha/2)$ where $\alpha \neq (2n + 1)\pi$.
2. $\cos\alpha = \frac{1 - t^2}{1 + t^2}$
3. $\sin\alpha = \frac{2t}{1 + t^2}$
4. The denominator $1 + t^2 = \sec^2(\alpha/2)$ never vanishes for real $\alpha$.

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [matrices, rotation-matrix, half-angle]
- **Source:** lesson-notes

**Front:**
How is the standard $2 \times 2$ rotation matrix $R(\alpha)$ expressed using $t = \tan(\alpha/2)$?

**Hint:**
Substitute $\cos\alpha$ and $\sin\alpha$ rationalized by $t = \tan(\alpha/2)$ into $\begin{bmatrix} \cos\alpha & -\sin\alpha \\ \sin\alpha & \cos\alpha \end{bmatrix}$.

**Solution:**
**Answer:**
1. $R(\alpha) = \begin{bmatrix} \cos\alpha & -\sin\alpha \\ \sin\alpha & \cos\alpha \end{bmatrix}$
2. In terms of $t = \tan(\alpha/2)$, $R(\alpha) = \frac{1}{1 + t^2} \begin{bmatrix} 1 - t^2 & -2t \\ 2t & 1 - t^2 \end{bmatrix}$.
3. This representation linearizes matrix products involving half-angle trigonometric matrices.

## Card 3
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [matrices, half-angle, matrix-inverse]
- **Source:** lesson-notes

**Front:**
What is the inverse of the matrix $M = \begin{bmatrix} 1 & t \\ -t & 1 \end{bmatrix}$ where $t = \tan(\theta/2)$?

**Hint:**
Use the formula $M^{-1} = \frac{1}{|M|} \operatorname{adj}(M)$ and note that $|M| = 1 + t^2 = \sec^2(\theta/2)$.

**Solution:**
**Answer:**
1. Compute the determinant: $|M| = (1)(1) - (t)(-t) = 1 + t^2 = \sec^2(\theta/2)$.
2. Form the adjoint by swapping diagonal entries and negating off-diagonal entries: $\operatorname{adj}(M) = \begin{bmatrix} 1 & -t \\ t & 1 \end{bmatrix}$.
3. Divide by the determinant: $M^{-1} = \frac{1}{1 + t^2} \begin{bmatrix} 1 & -t \\ t & 1 \end{bmatrix}$.

## Card 4
- **Type:** application
- **Difficulty:** medium
- **Tags:** [matrices, matrix-product, trigonometric-identities]
- **Source:** lesson-notes

**Front:**
Evaluate the matrix product $\begin{bmatrix} 1 & -t \\ t & 1 \end{bmatrix} \begin{bmatrix} 1 & t \\ -t & 1 \end{bmatrix}^{-1}$ in terms of $\theta$, where $t = \tan(\theta/2)$.

**Hint:**
Substitute $M^{-1}$ with $\frac{1}{1+t^2}\begin{bmatrix} 1 & -t \\ t & 1 \end{bmatrix}$ and multiply the two matrices.

**Solution:**
**Answer:**
1. Write product as $\frac{1}{1 + t^2} \begin{bmatrix} 1 & -t \\ t & 1 \end{bmatrix} \begin{bmatrix} 1 & -t \\ t & 1 \end{bmatrix}$.
2. Expand the matrix multiplication to get $\frac{1}{1 + t^2} \begin{bmatrix} 1 - t^2 & -2t \\ 2t & 1 - t^2 \end{bmatrix}$.
3. Convert back using half-angle formulas to obtain $\begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}$.

## Card 5
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [matrices, skew-symmetric, half-angle-identity]
- **Source:** lesson-notes

**Front:**
Verify the skew-symmetric matrix identity relating $I + A$ and $I - A$ when $A = \begin{bmatrix} 0 & -t \\ t & 0 \end{bmatrix}$ and $t = \tan(\alpha/2)$.

**Hint:**
Express $I+A$ and $I-A$ in terms of $t$, then multiply $I-A$ by the rotation matrix $R(\alpha)$.

**Solution:**
**Answer:**
1. $I + A = \begin{bmatrix} 1 & -t \\ t & 1 \end{bmatrix}$ and $I - A = \begin{bmatrix} 1 & t \\ -t & 1 \end{bmatrix}$.
2. Multiply $I - A$ by $R(\alpha) = \frac{1}{1+t^2}\begin{bmatrix} 1-t^2 & -2t \\ 2t & 1-t^2 \end{bmatrix}$.
3. Entry-wise multiplication confirms $(I - A)R(\alpha) = \begin{bmatrix} 1 & -t \\ t & 1 \end{bmatrix} = I + A$.

## Card 6
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [matrices, domain-restrictions, trigonometric-substitution]
- **Source:** lesson-notes

**Front:**
Why does the substitution $t = \tan(\alpha/2)$ fail when $\alpha = (2n + 1)\pi$ for integer $n$?

**Hint:**
Look at what happens to $\tan(\theta)$ at odd multiples of $\pi/2$.

**Solution:**
**Answer:**
1. At $\alpha = (2n + 1)\pi$, $\alpha/2 = (2n + 1)\frac{\pi}{2}$, which is an odd multiple of $\pi/2$.
2. Consequently, $\tan(\alpha/2)$ approaches infinity, making $t$ undefined.
3. Division by $1 + t^2$ in rationalized half-angle formulas also becomes invalid at these points.

## Card 7
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [matrices, geometry, asset-reference]
- **Source:** lesson-notes
- **Asset:** assets/counterclockwise-rotation.webp

**Front:**
What geometric transformation does the matrix $F(x) = \begin{bmatrix} \cos x & -\sin x & 0 \\ \sin x & \cos x & 0 \\ 0 & 0 & 1 \end{bmatrix}$ represent in the $xy$-plane?

**Hint:**
Examine the coefficients of $\cos x$ and $\sin x$ acting on vector coordinates $(x, y)$.

**Solution:**
**Answer:**
1. It represents a counterclockwise rotation of axes in the $xy$-plane by an angle $x$ about the origin (leaving the $z$-axis fixed).
2. As illustrated in `assets/counterclockwise-rotation.webp`, rotating by $x$ and then by $-x$ brings any vector back to its initial position.
3. Hence $[F(x)]^{-1} = F(-x)$.

## Card 8
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [matrices, characteristic-equation, cayley-hamilton]
- **Source:** lesson-notes

**Front:**
State the universal characteristic equation satisfied by every $2 \times 2$ matrix $A$.

**Hint:**
It involves $A^2$, the trace $\operatorname{tr}(A)$, the determinant $|A|$, and the identity matrix $I$.

**Solution:**
**Answer:**
1. For any $2 \times 2$ matrix $A$, $A^2 - \operatorname{tr}(A)A + |A|I = O$.
2. Here $\operatorname{tr}(A)$ is the sum of the principal diagonal elements.
3. $|A|$ is the determinant of $A$, and $O$ is the $2 \times 2$ zero matrix.

## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [matrices, characteristic-equation, proof]
- **Source:** lesson-notes

**Front:**
Outline the proof of the $2 \times 2$ characteristic equation $A^2 - \operatorname{tr}(A)A + |A|I = O$ for $A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$.

**Hint:**
Compute $A^2$, $\operatorname{tr}(A)A$, and $|A|I$ explicitly and subtract them.

**Solution:**
**Answer:**
1. $A^2 = \begin{bmatrix} a^2 + bc & ab + bd \\ ca + dc & bc + d^2 \end{bmatrix}$.
2. $\operatorname{tr}(A)A = (a + d)\begin{bmatrix} a & b \\ c & d \end{bmatrix}$ and $|A|I = (ad - bc)\begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}$.
3. Subtracting $\operatorname{tr}(A)A$ and adding $|A|I$ from $A^2$ yields the zero matrix $O$ entry by entry.

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [matrices, power-reduction, characteristic-equation]
- **Source:** lesson-notes

**Front:**
If $A$ is a $2 \times 2$ matrix with $\operatorname{tr}(A) = 5$ and $|A| = 6$, how do you express $A^3$ as a linear combination of $A$ and $I$?

**Hint:**
Use $A^2 - 5A + 6I = O \implies A^2 = 5A - 6I$, then multiply both sides by $A$.

**Solution:**
**Answer:**
1. From $A^2 - 5A + 6I = O$, we get $A^2 = 5A - 6I$.
2. Multiply by $A$: $A^3 = 5A^2 - 6A$.
3. Substitute $A^2 = 5A - 6I$: $A^3 = 5(5A - 6I) - 6A = 19A - 30I$.

## Card 11
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [matrices, nilpotent-matrices, index-2]
- **Source:** lesson-notes

**Front:**
What is a nilpotent matrix of index $2$, and what are its determinant and trace properties for $2 \times 2$ matrices?

**Hint:**
A matrix $A$ is nilpotent of index $2$ if $A^2 = O$. What does this imply for $|A|$ and $\operatorname{tr}(A)$?

**Solution:**
**Answer:**
1. Definition: A square matrix $A$ satisfying $A^2 = O$ (with $A \neq O$) is nilpotent of index $2$.
2. Determinant: $|A^2| = 0 \implies |A|^2 = 0 \implies |A| = 0$.
3. Trace: For $2 \times 2$ matrices, $A^2 = O$ and $|A| = 0$ force $\operatorname{tr}(A) = 0$.

## Card 12
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [matrices, binomial-expansion, nilpotent]
- **Source:** lesson-notes

**Front:**
Evaluate $(I + A)^{100}$ when $A$ is a square matrix satisfying $A^2 = O$.

**Hint:**
Apply the binomial theorem for commuting matrices $I$ and $A$, noting that $A^k = O$ for all $k \ge 2$.

**Solution:**
**Answer:**
1. $(I + A)^{100} = I + \binom{100}{1}A + \binom{100}{2}A^2 + \dots + A^{100}$.
2. Since $A^2 = O$, all higher powers $A^3, A^4, \dots, A^{100}$ vanish.
3. The expansion collapses to $I + 100A$.

## Card 13
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [matrices, nilpotent, idempotent, binomial-formulas]
- **Source:** lesson-notes

**Front:**
Compare the binomial expansion formulas for $(I + A)^n$ when $A^2 = O$ (nilpotent) versus when $A^2 = A$ (idempotent).

**Hint:**
For nilpotent, $A^2 = O$; for idempotent, $A^k = A$ for all $k \ge 1$.

**Solution:**
**Answer:**
1. Nilpotent ($A^2 = O$): $(I + A)^n = I + nA$ because all terms with $A^2$ and above vanish.
2. Idempotent ($A^2 = A$): $(I + A)^n = I + (2^n - 1)A$ because every power $A^k = A$ for $k \ge 1$.
3. Mixing up these two structural conditions is a major JEE trap.

## Card 14
- **Type:** application
- **Difficulty:** hard
- **Tags:** [matrices, number-theory, counting, symmetric-matrices]
- **Source:** lesson-notes

**Front:**
Let $p$ be an odd prime and $T_p = \left\{ \begin{bmatrix} a & b \\ c & a \end{bmatrix} : a, b, c \in \{0, 1, \dots, p-1\} \right\}$. How many symmetric or skew-symmetric matrices in $T_p$ have $\det(A)$ divisible by $p$?

**Hint:**
Symmetry requires $b = c$. Skew-symmetry forces $a = b = c = 0$. Then analyze $(a-b)(a+b) \equiv 0 \pmod p$.

**Solution:**
**Answer:**
1. Symmetry requires $b = c$. Skew-symmetry in $T_p$ only allows the zero matrix (already symmetric).
2. For $b = c$, $\det(A) = a^2 - b^2 = (a - b)(a + b)$.
3. Divisibility by prime $p$ requires $a = b$ ($p$ solutions) or $a + b = p$ ($p - 1$ solutions).
4. Total valid matrices = $p + (p - 1) = 2p - 1$.

## Card 15
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [matrices, absorption-identities, idempotency]
- **Source:** lesson-notes

**Front:**
What structural properties are deduced immediately for square matrices $A$ and $B$ satisfying the absorption relations $AB = A$ and $BA = B$?

**Hint:**
Multiply $AB = A$ on the right by $A$ and use $BA = B$.

**Solution:**
**Answer:**
1. Idempotency: $A^2 = A$ and $B^2 = B$.
2. Proof outline: $(AB)A = A^2 \implies A(BA) = A^2 \implies AB = A^2 \implies A = A^2$.
3. Similarly, $(BA)B = B^2 \implies B(AB) = B^2 \implies BA = B^2 \implies B = B^2$.

## Card 16
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [matrices, singularity, absorption]
- **Source:** lesson-notes

**Front:**
What relationship exists between the determinants $|A|$ and $|B|$ when $A$ and $B$ satisfy $AB = A$ and $BA = B$?

**Hint:**
Take determinants on both sides of $AB = A$ and $BA = B$.

**Solution:**
**Answer:**
1. Taking determinants of $AB = A$ gives $|A||B| = |A| \implies |A|(|B| - 1) = 0$.
2. Taking determinants of $BA = B$ gives $|B||A| = |B| \implies |B|(|A| - 1) = 0$.
3. Consequently, $|A| = 0 \iff |B| = 0$; one matrix is singular if and only if the other is singular.

## Card 17
- **Type:** application
- **Difficulty:** hard
- **Tags:** [matrices, matrix-powers, absorption]
- **Source:** lesson-notes

**Front:**
If $A$ and $B$ satisfy $AB = A$ and $BA = B$, evaluate $(A + B)^n$ for any positive integer $n$.

**Hint:**
Compute $(A + B)^2$ using $A^2 = A$, $B^2 = B$, $AB = A$, and $BA = B$.

**Solution:**
**Answer:**
1. $(A + B)^2 = A^2 + AB + BA + B^2 = A + A + B + B = 2(A + B)$.
2. By induction, $(A + B)^3 = 2(A + B)^2 = 2^2(A + B)$.
3. In general, $(A + B)^n = 2^{n-1}(A + B)$ for all $n \ge 1$.

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [matrices, cancellation-laws, singular-matrices]
- **Source:** lesson-notes

**Front:**
Why is it invalid to cancel $A$ from $AB = A$ to conclude $B = I$?

**Hint:**
Cancellation laws $AB = AC \implies B = C$ require a specific condition on $A$.

**Solution:**
**Answer:**
1. Matrix cancellation requires the canceling matrix to be non-singular ($|A| \neq 0$).
2. In absorption relations like $AB = A$, matrix $A$ can be singular ($|A| = 0$), in which case infinitely many matrices $B$ can satisfy $AB = A$.
3. Assuming $B = I$ whenever $AB = A$ is a common JEE trap.

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [matrices, matrix-multiplication, asset-reference]
- **Source:** lesson-notes
- **Asset:** content/jee/mathematics/determinants/assets/matrix-multiplication.webp

**Front:**
What specific multiplication pattern does `content/jee/mathematics/determinants/assets/matrix-multiplication.webp` illustrate when expanding products like $(I - A)R(\alpha)$?

**Hint:**
Look at how rows of the first matrix pair with columns of the second matrix.

**Solution:**
**Answer:**
1. It illustrates the standard row-by-column dot product execution in $2 \times 2$ matrix multiplication.
2. Row $i$ of the left matrix multiplies column $j$ of the right matrix to form entry $(i,j)$ of the product.
3. This pattern underpins the expansion of trigonometric half-angle and rotation identities.

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [matrices, advanced-identities, jee-advanced]
- **Source:** quiz-adaptation

**Front:**
Let $A$ and $B$ be $3 \times 3$ matrices satisfying $AB = A$ and $BA = B$. If $S = (A + B)^9 - 256(A + B)$, what is the matrix $S$?

**Hint:**
Use $(A + B)^9 = 2^8(A + B) = 256(A + B)$.

**Solution:**
**Answer:**
1. We established that $(A + B)^n = 2^{n-1}(A + B)$ when $AB = A$ and $BA = B$.
2. For $n = 9$, $(A + B)^9 = 2^8(A + B) = 256(A + B)$.
3. Subtracting $256(A + B)$ yields the zero matrix $O$.
