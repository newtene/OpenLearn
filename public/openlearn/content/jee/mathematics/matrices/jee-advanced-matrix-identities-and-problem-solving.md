# JEE Advanced Matrix Identities and Problem Solving

## Introduction

In JEE Advanced, matrix problems rarely test brute-force arithmetic alone. Instead, they test whether you can spot **structural identities** hidden trigonometric substitutions, characteristic polynomials, nilpotency ($A^2 = O$), or absorption rules ($AB = A, BA = B$) that collapse a seemingly massive calculation like $(I + A)^{100}$ or $(A + B)^9$ into a two-line algebraic step.

Think of matrix identities like algebraic shortcuts in numbers: just as knowing $(a+b)^2 = a^2 + 2ab + b^2$ saves you from multiplying two-digit numbers by hand, knowing that $A^2 - \operatorname{tr}(A)A + |A|I = O$ for any $2 \times 2$ matrix lets you reduce high powers of $A$ to linear combinations of $A$ and $I$ without ever computing $A^3$, $A^4$, or $A^{100}$ directly.

**Prerequisites:** Before starting this lesson, you should be comfortable with:
- Matrix addition, scalar multiplication, and row-by-column matrix multiplication
- Determinants of $2 \times 2$ and $3 \times 3$ matrices, cofactors, and $\operatorname{adj}(A)$
- Basic trigonometric half-angle formulas ($\sin\alpha$ and $\cos\alpha$ in terms of $\tan(\alpha/2)$)

---

## Trigonometric Half-Angle Matrix Identities

![Schematic diagram showing row-by-column matrix multiplication](content/jee/mathematics/determinants/assets/matrix-multiplication.webp)
*Figure: Row-by-column multiplication pattern used when expanding $(I - A)R(\alpha)$ and $A^2$.*

### Intuition and Core Formulas

Many JEE problems embed trigonometric expressions inside $2 \times 2$ matrices. Whenever you see $1$, $\pm \tan(\alpha/2)$ arranged skew-symmetrically in a $2 \times 2$ matrix, the **Weierstrass (tangent half-angle) substitution** $t = \tan(\alpha/2)$ is almost always the key.

For any real angle $\alpha \neq (2n + 1)\pi$ ($n \in \mathbb{Z}$), setting $t = \tan(\alpha/2)$ gives:

$$
\cos\alpha = \frac{1 - t^2}{1 + t^2}, \qquad \sin\alpha = \frac{2t}{1 + t^2}
$$

Also, notice that $1 + t^2 = 1 + \tan^2(\alpha/2) = \sec^2(\alpha/2) \neq 0$. This denominator cancels cleanly when you multiply $2 \times 2$ matrices of the form $\begin{bmatrix} 1 & -t \\ t & 1 \end{bmatrix}$ and $\begin{bmatrix} 1 & t \\ -t & 1 \end{bmatrix}^{-1}$, producing the standard $2 \times 2$ rotation matrix:

$$
R(\alpha) = \begin{bmatrix} \cos\alpha & -\sin\alpha \\ \sin\alpha & \cos\alpha \end{bmatrix}
$$

### Example 1: Half-Angle Matrix Product and Inverse (Easy)

Evaluate the matrix product:

$$
\begin{bmatrix} 1 & -\tan(\theta/2) \\ \tan(\theta/2) & 1 \end{bmatrix} \begin{bmatrix} 1 & \tan(\theta/2) \\ -\tan(\theta/2) & 1 \end{bmatrix}^{-1}
$$

assuming $\theta \neq (2n + 1)\pi$ for any $n \in \mathbb{Z}$.

**Idea / Strategy:** Let $t = \tan(\theta/2)$. Find the inverse of the second $2 \times 2$ matrix using $\frac{1}{|M|}\operatorname{adj}(M)$, then multiply and convert $t$ back to $\cos\theta$ and $\sin\theta$.

**Step 1: Compute the inverse of the second matrix.**
Let $M = \begin{bmatrix} 1 & t \\ -t & 1 \end{bmatrix}$. Its determinant is:

$$
|M| = (1)(1) - (t)(-t) = 1 + t^2 = \sec^2(\theta/2) \neq 0
$$

Since $|M| \neq 0$, $M$ is invertible. Swapping the diagonal entries and negating the off-diagonal entries gives $\operatorname{adj}(M)$:

$$
M^{-1} = \frac{1}{1 + t^2} \begin{bmatrix} 1 & -t \\ t & 1 \end{bmatrix} = \frac{1}{\sec^2(\theta/2)} \begin{bmatrix} 1 & -\tan(\theta/2) \\ \tan(\theta/2) & 1 \end{bmatrix}
$$

**Step 2: Multiply the two matrices.**

$$
\begin{bmatrix} 1 & -t \\ t & 1 \end{bmatrix} M^{-1} = \frac{1}{1 + t^2} \begin{bmatrix} 1 & -t \\ t & 1 \end{bmatrix} \begin{bmatrix} 1 & -t \\ t & 1 \end{bmatrix} = \frac{1}{1 + t^2} \begin{bmatrix} 1 - t^2 & -2t \\ 2t & 1 - t^2 \end{bmatrix}
$$

**Step 3: Substitute back $\cos\theta$ and $\sin\theta$.**
Using $\frac{1 - t^2}{1 + t^2} = \cos\theta$ and $\frac{2t}{1 + t^2} = \sin\theta$:

$$
\begin{bmatrix} \frac{1 - \tan^2(\theta/2)}{\sec^2(\theta/2)} & \frac{-2\tan(\theta/2)}{\sec^2(\theta/2)} \\ \frac{2\tan(\theta/2)}{\sec^2(\theta/2)} & \frac{1 - \tan^2(\theta/2)}{\sec^2(\theta/2)} \end{bmatrix} = \begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}
$$

---

### Example 2: Half-Angle Skew-Symmetric Identity (JEE Level)

If $A = \begin{bmatrix} 0 & -\tan(\alpha/2) \\ \tan(\alpha/2) & 0 \end{bmatrix}$ and $I$ is the identity matrix of order $2$, show that:

$$
I + A = (I - A) \begin{bmatrix} \cos\alpha & -\sin\alpha \\ \sin\alpha & \cos\alpha \end{bmatrix}
$$

assuming $\alpha \neq (2n + 1)\pi$ for $n \in \mathbb{Z}$.

**Idea / Strategy:** Substitute $t = \tan(\alpha/2)$ so every entry becomes a rational function of $t$, then expand the right-hand side directly and simplify each entry.

**Step 1: Write $I + A$ and $I - A$ in terms of $t = \tan(\alpha/2)$.**

$$
I + A = \begin{bmatrix} 1 & -t \\ t & 1 \end{bmatrix}, \qquad I - A = \begin{bmatrix} 1 & t \\ -t & 1 \end{bmatrix}
$$

**Step 2: Express the rotation matrix in terms of $t$.**

$$
\begin{bmatrix} \cos\alpha & -\sin\alpha \\ \sin\alpha & \cos\alpha \end{bmatrix} = \begin{bmatrix} \frac{1 - t^2}{1 + t^2} & \frac{-2t}{1 + t^2} \\ \frac{2t}{1 + t^2} & \frac{1 - t^2}{1 + t^2} \end{bmatrix}
$$

**Step 3: Compute the right-hand side.**

$$
(I - A) \begin{bmatrix} \cos\alpha & -\sin\alpha \\ \sin\alpha & \cos\alpha \end{bmatrix} = \begin{bmatrix} 1 & t \\ -t & 1 \end{bmatrix} \begin{bmatrix} \frac{1 - t^2}{1 + t^2} & \frac{-2t}{1 + t^2} \\ \frac{2t}{1 + t^2} & \frac{1 - t^2}{1 + t^2} \end{bmatrix}
$$

Compute each entry carefully:

- $(1,1)$ entry: $\frac{1 - t^2 + 2t^2}{1 + t^2} = \frac{1 + t^2}{1 + t^2} = 1$
- $(1,2)$ entry: $\frac{-2t + t(1 - t^2)}{1 + t^2} = \frac{-2t + t - t^3}{1 + t^2} = \frac{-t(1 + t^2)}{1 + t^2} = -t$
- $(2,1)$ entry: $\frac{-t(1 - t^2) + 2t}{1 + t^2} = \frac{-t + t^3 + 2t}{1 + t^2} = \frac{t(1 + t^2)}{1 + t^2} = t$
- $(2,2)$ entry: $\frac{2t^2 + 1 - t^2}{1 + t^2} = \frac{1 + t^2}{1 + t^2} = 1$

Thus:

$$
\text{RHS} = \begin{bmatrix} 1 & -t \\ t & 1 \end{bmatrix} = \begin{bmatrix} 1 & -\tan(\alpha/2) \\ \tan(\alpha/2) & 1 \end{bmatrix} = I + A = \text{LHS}
$$

---

## Functional Matrix Inverses

![Counterclockwise rotation of axes by angle theta in a 2D plane](assets/counterclockwise-rotation.webp)
*Figure: Geometric interpretation of the rotation matrix $F(x)$: rotating by $x$ and then by $-x$ returns every vector to its original position, so $[F(x)]^{-1} = F(-x)$.*

### Intuition and Core Idea

When a matrix $F(x)$ depends on a continuous parameter $x$, computing $F(x)^{-1}$ via cofactors and adjoints is slow and error-prone especially for $3 \times 3$ matrices. Instead, think geometrically or functionally: if $F(x)$ represents a transformation by parameter $x$ (such as a rotation by angle $x$), what undoes it? Replacing $x$ by $-x$!

To prove $[F(x)]^{-1} = F(-x)$, you only need to verify two things:
1. $F(x)$ is non-singular ($|F(x)| \neq 0$), and
2. $F(x) F(-x) = I$.

### Example 3: Inverse of a $3 \times 3$ Rotation Matrix $F(x)$ (Medium / JEE Level)

Let:

$$
F(x) = \begin{bmatrix} \cos x & -\sin x & 0 \\ \sin x & \cos x & 0 \\ 0 & 0 & 1 \end{bmatrix}
$$

Prove that $[F(x)]^{-1} = F(-x)$ for all $x \in \mathbb{R}$.

**Idea / Strategy:** First check that $|F(x)| \neq 0$ so the inverse exists, then multiply $F(x)$ by $F(-x)$ and use $\cos(-x) = \cos x$ and $\sin(-x) = -\sin x$.

**Step 1: Verify non-singularity.**
Expanding $|F(x)|$ along the third row:

$$
|F(x)| = 1 \cdot (\cos^2 x - (-\sin^2 x)) = \cos^2 x + \sin^2 x = 1 \neq 0
$$

Since $|F(x)| = 1 \neq 0$ for all $x \in \mathbb{R}$, $[F(x)]^{-1}$ exists.

**Step 2: Write $F(-x)$.**
Using $\cos(-x) = \cos x$ and $\sin(-x) = -\sin x$:

$$
F(-x) = \begin{bmatrix} \cos x & \sin x & 0 \\ -\sin x & \cos x & 0 \\ 0 & 0 & 1 \end{bmatrix}
$$

**Step 3: Multiply $F(x) F(-x)$.**

$$
F(x) F(-x) = \begin{bmatrix} \cos x & -\sin x & 0 \\ \sin x & \cos x & 0 \\ 0 & 0 & 1 \end{bmatrix} \begin{bmatrix} \cos x & \sin x & 0 \\ -\sin x & \cos x & 0 \\ 0 & 0 & 1 \end{bmatrix}
$$

$$
= \begin{bmatrix} \cos^2 x + \sin^2 x & \cos x\sin x - \sin x\cos x & 0 \\ \sin x\cos x - \cos x\sin x & \sin^2 x + \cos^2 x & 0 \\ 0 & 0 & 1 \end{bmatrix} = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix} = I_3
$$

Since $F(x) F(-x) = I_3$, by definition of matrix inverse we conclude $[F(x)]^{-1} = F(-x)$.

---

## $2 \times 2$ Characteristic Equation: $A^2 - \operatorname{tr}(A)A + |A|I = O$

### Intuition and Derivation

Every $2 \times 2$ matrix $A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$ satisfies a universal quadratic matrix equation (its **characteristic equation**, a special case of the Cayley–Hamilton theorem):

$$
A^2 - \operatorname{tr}(A)A + |A|I = O
$$

where $\operatorname{tr}(A) = a + d$ is the trace (sum of principal diagonal elements) and $|A| = ad - bc$ is the determinant.

**Step-by-Step Proof:**
Compute $A^2$:

$$
A^2 = \begin{bmatrix} a & b \\ c & d \end{bmatrix} \begin{bmatrix} a & b \\ c & d \end{bmatrix} = \begin{bmatrix} a^2 + bc & ab + bd \\ ca + dc & bc + d^2 \end{bmatrix}
$$

Now compute $\operatorname{tr}(A)A = (a + d)A$ and $|A|I = (ad - bc)I$:

$$
(a + d)A = \begin{bmatrix} a^2 + ad & ab + bd \\ ca + cd & ad + d^2 \end{bmatrix}, \qquad (ad - bc)I = \begin{bmatrix} ad - bc & 0 \\ 0 & ad - bc \end{bmatrix}
$$

Combine them:

$$
A^2 - (a + d)A + (ad - bc)I = \begin{bmatrix} (a^2 + bc) - (a^2 + ad) + (ad - bc) & (ab + bd) - (ab + bd) + 0 \\ (ca + dc) - (ca + cd) + 0 & (bc + d^2) - (ad + d^2) + (ad - bc) \end{bmatrix} = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix} = O
$$

### Example 4: Determining Coefficients $f$ and $g$ in $A^2 + fA + gI = O$ (Medium)

If $A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$ where $a, b, c, d$ are non-zero real numbers, prove that the values of $f$ and $g$ satisfying $A^2 + fA + gI = O$ are $f = -\operatorname{tr}(A)$ and $g = |A|$.

**Idea / Strategy:** Expand $A^2 + fA + gI = O$ entry by entry and equate each of the four entries to $0$. Because $b \neq 0$ and $c \neq 0$, the off-diagonal entries uniquely determine $f$, and the diagonal entries uniquely determine $g$.

**Step 1: Expand $A^2 + fA + gI = O$.**

$$
\begin{bmatrix} a^2 + bc & ab + bd \\ ca + dc & bc + d^2 \end{bmatrix} + f \begin{bmatrix} a & b \\ c & d \end{bmatrix} + g \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix} = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}
$$

**Step 2: Solve for $f$ from the $(1,2)$ entry.**

$$
ab + bd + fb = 0 \implies b(a + d + f) = 0
$$

Since $b \neq 0$, we must have:

$$
f = -(a + d) = -\operatorname{tr}(A)
$$

*(Check: the $(2,1)$ entry gives $c(a + d + f) = 0$, which is also satisfied since $f = -(a + d)$.)*

**Step 3: Solve for $g$ from the $(1,1)$ entry.**

$$
a^2 + bc + fa + g = 0
$$

Substitute $f = -(a + d)$:

$$
a^2 + bc - a(a + d) + g = 0 \implies a^2 + bc - a^2 - ad + g = 0 \implies g = ad - bc = |A|
$$

*(Check: the $(2,2)$ entry gives $bc + d^2 - (a + d)d + (ad - bc) = 0$, which holds identically.)*

---

### Example 5: Using the Characteristic Equation to Factor a Matrix Cube Sum (JEE Level)

Determine matrices $B$ and $C$ with integral elements such that $A = \begin{bmatrix} -1 & 0 \\ k & -2 \end{bmatrix} = B^3 + C^3$, where $k$ is any integer.

**Idea / Strategy:** Compute $A^2$ and find the quadratic identity satisfied by $A$. Multiply by $A$ to get a cubic equation in $A$, then rearrange it into the form $(A + I)^3 + (-I)^3 = A$.

**Step 1: Compute $A^2$ and find the quadratic identity.**

$$
A^2 = \begin{bmatrix} -1 & 0 \\ k & -2 \end{bmatrix} \begin{bmatrix} -1 & 0 \\ k & -2 \end{bmatrix} = \begin{bmatrix} 1 & 0 \\ -3k & 4 \end{bmatrix}
$$

Note that $\operatorname{tr}(A) = -1 + (-2) = -3$ and $|A| = (-1)(-2) - 0 = 2$, so $A^2 + 3A + 2I = O$:

$$
A^2 + 3A + 2I = \begin{bmatrix} 1 & 0 \\ -3k & 4 \end{bmatrix} + \begin{bmatrix} -3 & 0 \\ 3k & -6 \end{bmatrix} + \begin{bmatrix} 2 & 0 \\ 0 & 2 \end{bmatrix} = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix} = O
$$

**Step 2: Multiply by $A$ to form a cubic identity.**

$$
A(A^2 + 3A + 2I) = O \implies A^3 + 3A^2 + 2A = O
$$

Add $I$ and subtract $I$ (and rewrite $2A = 3A - A$):

$$
(A^3 + 3A^2 + 3A + I) - A - I = O \implies (A + I)^3 - A = I^3
$$

Rearranging for $A$:

$$
A = (A + I)^3 + (-I)^3
$$

Thus $B = A + I$ and $C = -I$ (both have integer entries for every integer $k$).

---

## Computing Higher Negative Powers: $A^{-2} = A^{-1} A^{-1}$

### Intuition and Core Rule

For any non-singular square matrix $A$ ($|A| \neq 0$), the inverse is given by:

$$
A^{-1} = \frac{\operatorname{adj}(A)}{|A|}
$$

where $\operatorname{adj}(A) = [C_{ij}]^T$ is the transpose of the cofactor matrix. For any positive integer $k$:

$$
A^{-k} = (A^k)^{-1} = (A^{-1})^k
$$

In particular, to find $A^{-2}$, you do **not** need to compute $A^2$ and then invert $A^2$. It is usually faster to find $A^{-1}$ once and multiply $A^{-1} \cdot A^{-1}$.

### Example 6: Finding $A^{-2}$ for a $3 \times 3$ Matrix (Medium / JEE Level)

For the matrix:

$$
A = \begin{bmatrix} 4 & -4 & 5 \\ -2 & 3 & -3 \\ 3 & -3 & 4 \end{bmatrix}
$$

find $A^{-2}$.

**Idea / Strategy:** First check $|A| \neq 0$, compute the cofactor matrix $[C_{ij}]$, transpose it to get $\operatorname{adj}(A)$, divide by $|A|$ to obtain $A^{-1}$, and finally compute $A^{-2} = A^{-1} A^{-1}$.

**Step 1: Compute $|A|$.**
Expanding along the first row:

$$
|A| = 4(3 \cdot 4 - (-3)(-3)) - (-4)((-2)(4) - (-3)(3)) + 5((-2)(-3) - 3(3))
$$

$$
|A| = 4(12 - 9) + 4(-8 + 9) + 5(6 - 9) = 4(3) + 4(1) + 5(-3) = 12 + 4 - 15 = 1 \neq 0
$$

Since $|A| = 1$, $A$ is invertible and $A^{-1} = \operatorname{adj}(A)$.

**Step 2: Compute all cofactors $C_{ij} = (-1)^{i+j} M_{ij}$.**

- $C_{11} = +(12 - 9) = 3$, $\quad C_{12} = -(-8 + 9) = -1$, $\quad C_{13} = +(6 - 9) = -3$
- $C_{21} = -(-16 + 15) = 1$, $\quad C_{22} = +(16 - 15) = 1$, $\quad C_{23} = -(-12 + 12) = 0$
- $C_{31} = +(12 - 15) = -3$, $\quad C_{32} = -(-12 + 10) = 2$, $\quad C_{33} = +(12 - 8) = 4$

So the cofactor matrix and its transpose are:

$$
[C_{ij}] = \begin{bmatrix} 3 & -1 & -3 \\ 1 & 1 & 0 \\ -3 & 2 & 4 \end{bmatrix} \implies A^{-1} = \operatorname{adj}(A) = [C_{ij}]^T = \begin{bmatrix} 3 & 1 & -3 \\ -1 & 1 & 2 \\ -3 & 0 & 4 \end{bmatrix}
$$

**Step 3: Compute $A^{-2} = A^{-1} A^{-1}$.**

$$
A^{-2} = \begin{bmatrix} 3 & 1 & -3 \\ -1 & 1 & 2 \\ -3 & 0 & 4 \end{bmatrix} \begin{bmatrix} 3 & 1 & -3 \\ -1 & 1 & 2 \\ -3 & 0 & 4 \end{bmatrix}
$$

- Row 1: $[3(3) + 1(-1) + (-3)(-3),\; 3(1) + 1(1) + (-3)(0),\; 3(-3) + 1(2) + (-3)(4)] = [17,\; 4,\; -19]$
- Row 2: $[(-1)(3) + 1(-1) + 2(-3),\; (-1)(1) + 1(1) + 2(0),\; (-1)(-3) + 1(2) + 2(4)] = [-10,\; 0,\; 13]$
- Row 3: $[(-3)(3) + 0(-1) + 4(-3),\; (-3)(1) + 0(1) + 4(0),\; (-3)(-3) + 0(2) + 4(4)] = [-21,\; -3,\; 25]$

Therefore:

$$
A^{-2} = \begin{bmatrix} 17 & 4 & -19 \\ -10 & 0 & 13 \\ -21 & -3 & 25 \end{bmatrix}
$$

---

## Nilpotent Matrix Properties ($A^2 = O$)

### Intuition and Core Properties

A square matrix $A$ is called **nilpotent** of index $2$ if $A^2 = O$ (even though $A$ itself may be non-zero). Whenever $A^2 = O$, three powerful simplifications happen immediately:

1. **Singularity:** $|A^2| = |O| = 0 \implies |A|^2 = 0 \implies |A| = 0$. So a nilpotent matrix is never invertible.
2. **Zero Trace (for $2 \times 2$ matrices):** From the $2 \times 2$ characteristic equation $A^2 - \operatorname{tr}(A)A + |A|I = O$, substituting $A^2 = O$ and $|A| = 0$ leaves $\operatorname{tr}(A)A = O$. If $A \neq O$, then $\operatorname{tr}(A) = 0$; if $A = O$, then $\operatorname{tr}(A) = 0$ trivially.
3. **Collapsing Binomial Expansion:** Since $I$ and $A$ commute ($IA = AI = A$), the binomial theorem applies to $(I + A)^n$:

$$
(I + A)^n = \binom{n}{0}I + \binom{n}{1}A + \binom{n}{2}A^2 + \dots + \binom{n}{n}A^n
$$

Because $A^2 = O$, every higher power $A^3 = A^4 = \dots = A^n = O$, so the entire series collapses to just two terms:

$$
(I + A)^n = I + nA
$$

### Example 7: Characteristic Equation When $A^2 = O$ (Easy)

Let $A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$ be a $2 \times 2$ matrix such that $A^2 = O$. Evaluate $A^2 - (a + d)A + (ad - bc)I$.

**Idea / Strategy:** Substitute $A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$ directly into the expression and simplify each entry.

**Step 1: Compute each term.**

$$
A^2 - (a + d)A + (ad - bc)I = \begin{bmatrix} a^2 + bc & ab + bd \\ ac + cd & bc + d^2 \end{bmatrix} - (a + d)\begin{bmatrix} a & b \\ c & d \end{bmatrix} + (ad - bc)\begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}
$$

$$
= \begin{bmatrix} a^2 + bc & ab + bd \\ ac + cd & bc + d^2 \end{bmatrix} - \begin{bmatrix} a^2 + ad & ab + bd \\ ac + cd & ad + d^2 \end{bmatrix} + \begin{bmatrix} ad - bc & 0 \\ 0 & ad - bc \end{bmatrix}
$$

**Step 2: Combine entry-by-entry.**

$$
= \begin{bmatrix} (a^2 + bc) - (a^2 + ad) + (ad - bc) & 0 \\ 0 & (bc + d^2) - (ad + d^2) + (ad - bc) \end{bmatrix} = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix} = O
$$

---

### Example 8: Trace of a $2 \times 2$ Nilpotent Matrix (Medium)

If $A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$ satisfies $A^2 = O$, find $\operatorname{tr}(A)$.

**Idea / Strategy:** Handle the trivial case $A = O$ and the non-zero case $A \neq O$ separately using $|A| = 0$ and the characteristic equation.

**Step 1: Check $A = O$.**
If $A = O$, all entries are $0$, so $\operatorname{tr}(A) = 0$.

**Step 2: Check $A \neq O$.**
Since $A^2 = O$, taking determinants gives $|A|^2 = 0 \implies |A| = ad - bc = 0$.
From Example 7, $A^2 - (a + d)A + (ad - bc)I = O$. Substituting $A^2 = O$ and $ad - bc = 0$:

$$
O - (a + d)A + O = O \implies (a + d)A = O
$$

Since $A \neq O$, at least one entry of $A$ is non-zero, forcing the scalar $a + d = 0$. Therefore, in all cases:

$$
\operatorname{tr}(A) = a + d = 0
$$

---

### Example 9: Evaluating $(I + A)^{100}$ When $A^2 = O$ (Easy / Medium)

If $A$ is a $2 \times 2$ matrix such that $A^2 = O$, evaluate $(I + A)^{100}$.

**Idea / Strategy:** Because $I$ commutes with $A$ ($IA = AI$), expand $(I + A)^{100}$ using the binomial theorem and drop all terms with $A^k$ for $k \ge 2$.

**Step 1: Apply the binomial expansion.**

$$(I + A)^{100} = \binom{100}{0}I^{100} + \binom{100}{1}I^{99}A + \binom{100}{2}I^{98}A^2 + \dots + \binom{100}{100}A^{100}$$

**Step 2: Use $I^m = I$ and $A^k = O$ for $k \ge 2$.**

$$(I + A)^{100} = I + 100A + O + O + \dots + O = I + 100A$$

---

## Counting Symmetric and Skew-Symmetric Matrices Modulo $p$

### Intuition and Core Idea

JEE Advanced often combines matrix properties (symmetry, skew-symmetry, determinant) with elementary number theory (divisibility by an odd prime $p$). The key is to first use the matrix structure ($A^T = A$ or $A^T = -A$) to eliminate variables, and then count integer solutions to the divisibility condition $p \mid \det(A)$ within the allowed range $\{0, 1, \dots, p-1\}$.

### Example 10: Counting Matrices in $T_p$ (JEE Level)

Let $p$ be an odd prime number and let $T_p$ be the set of $2 \times 2$ matrices:

$$T_p = \left\{ A = \begin{bmatrix} a & b \\ c & a \end{bmatrix} : a, b, c \in \{0, 1, 2, \dots, p - 1\} \right\}$$

Find the number of matrices $A \in T_p$ such that $A$ is either symmetric or skew-symmetric or both, and $\det(A)$ is divisible by $p$.

**Idea / Strategy:** Translate the symmetry and skew-symmetry conditions into equations on $a, b, c \in \{0, 1, \dots, p-1\}$. Then factor $\det(A)$ and count how many pairs $(a, b)$ make $\det(A)$ a multiple of $p$.

**Step 1: Analyze the symmetry conditions.**
- **Case 1 ($A$ is symmetric, $A^T = A$):**
  $$\begin{bmatrix} a & b \\ c & a \end{bmatrix} = \begin{bmatrix} a & c \\ b & a \end{bmatrix} \implies b = c$$
- **Case 2 ($A$ is skew-symmetric, $A^T = -A$):**
  $$\begin{bmatrix} a & b \\ c & a \end{bmatrix} = \begin{bmatrix} -a & -c \\ -b & -a \end{bmatrix} \implies 2a = 0 \text{ and } b + c = 0$$
  Since $a, b, c \in \{0, 1, \dots, p-1\}$ are non-negative, this forces $a = 0$, $b = 0$, and $c = 0$ (the zero matrix, which is already included in Case 1 because $b = c = 0$).

So every matrix $A \in T_p$ that is symmetric, skew-symmetric, or both satisfies $b = c$.

**Step 2: Apply the divisibility condition $p \mid \det(A)$.**
With $b = c$, the determinant is:

$$\det(A) = a^2 - bc = a^2 - b^2 = (a - b)(a + b)$$

Since $p$ is prime, $p \mid (a - b)(a + b)$ if and only if $p \mid (a - b)$ or $p \mid (a + b)$.

**Step 3: Count valid pairs $(a, b)$ with $a, b \in \{0, 1, \dots, p - 1\}$.**
- **Subcase A: $p \mid (a + b)$.**
  Since $0 \le a, b \le p - 1$, we have $0 \le a + b \le 2p - 2$. The only multiples of $p$ in $[0, 2p - 2]$ are $0$ and $p$:
  - $a + b = 0 \implies (a, b) = (0, 0)$ ($1$ pair).
  - $a + b = p \implies a \in \{1, 2, \dots, p - 1\}$ and $b = p - a$ ($p - 1$ pairs).
- **Subcase B: $p \mid (a - b)$.**
  Since $0 \le a, b \le p - 1$, we have $1 - p \le a - b \le p - 1$. The only multiple of $p$ in $[1 - p, p - 1]$ is $0$:
  - $a - b = 0 \implies a = b$, giving $p$ pairs: $(0,0), (1,1), \dots, (p-1, p-1)$.

**Step 4: Avoid double-counting the overlap.**
Notice $(0, 0)$ is the only pair satisfying both $a + b = 0$ and $a - b = 0$ (since $p$ is odd, $a + b = p$ and $a - b = 0$ would give $2a = p$, impossible for integer $a$).

Thus, the total number of distinct matrices $A \in T_p$ is:

$$(p - 1) + p = 2p - 1$$

---

## Singularity Equivalence and Absorption Identities ($AB = A$ and $BA = B$)

### Intuition and Core Properties

Suppose two square matrices $A$ and $B$ of the same order satisfy the **absorption relations**:

$$AB = A \qquad \text{and} \qquad BA = B$$

Even though matrix multiplication is not commutative in general, these two equations lock $A$ and $B$ together tightly:

1. **Both are Idempotent ($A^2 = A$ and $B^2 = B$):**
   Multiply $AB = A$ on the right by $A$:
   $$(AB)A = A^2 \implies A(BA) = A^2 \implies AB = A^2 \implies A = A^2$$
   By symmetry, multiplying $BA = B$ on the right by $B$ gives $B^2 = B$.
2. **Singularity Equivalence:**
   Taking determinants of $AB = A$ and $BA = B$:
   $$|A||B| = |A| \implies |A|(|B| - 1) = 0$$
   $$|B||A| = |B| \implies |B|(|A| - 1) = 0$$
   Thus $|A| = 0 \iff |B| = 0$. One cannot be singular while the other is non-singular!

### Example 11: Proving Singularity Equivalence (Medium)

If $A$ and $B$ are two square matrices of order $3 \times 3$ satisfying $AB = A$ and $BA = B$, which of the following is true?
(A) If $A$ is singular then $B$ is non-singular
(B) If $A$ is non-singular then $B$ is singular
(C) If $A$ is singular then $B$ is also singular
(D) Cannot say anything

**Idea / Strategy:** Take determinants on both matrix equations and test what happens when $|A| = 0$.

**Step 1: Take determinants of both equations.**

$$AB = A \implies |AB| = |A| \implies |A||B| = |A| \implies |A| = 0 \text{ or } |B| = 1 \qquad \text{(1)}$$

$$BA = B \implies |BA| = |B| \implies |B||A| = |B| \implies |A| = 1 \text{ or } |B| = 0 \qquad \text{(2)}$$

**Step 2: Check the implication when $A$ is singular.**
If $A$ is singular, then $|A| = 0$. Since $|A| \neq 1$, equation (2) forces $|B| = 0$, meaning $B$ is also singular. (Conversely, if $|B| = 0$, equation (1) forces $|A| = 0$.)

Hence, **(C)** is true.

---

### Example 12: Evaluating $(A + B)^9$ When $AB = A$ and $BA = B$ (JEE Level)

If $A$ and $B$ are two $3 \times 3$ matrices satisfying $AB = A$ and $BA = B$, evaluate $(A + B)^9$.

**Idea / Strategy:** First prove $A^2 = A$ and $B^2 = B$, then compute $(A + B)^2$ to find a simple scaling pattern.

**Step 1: Prove $A^2 = A$ and $B^2 = B$.**

$$A^2 = A \cdot A = (AB)A = A(BA) = AB = A$$

Similarly:

$$B^2 = B \cdot B = (BA)B = B(AB) = BA = B$$

**Step 2: Compute $(A + B)^2$.**

$$(A + B)^2 = (A + B)(A + B) = A^2 + AB + BA + B^2$$

Substitute $A^2 = A$, $B^2 = B$, $AB = A$, and $BA = B$:

$$(A + B)^2 = A + A + B + B = 2(A + B)$$

**Step 3: Generalize to $(A + B)^9$.**

$$(A + B)^3 = (A + B)^2(A + B) = 2(A + B)(A + B) = 2(A + B)^2 = 2^2(A + B)$$

Continuing by induction, $(A + B)^n = 2^{n-1}(A + B)$ for $n \ge 1$. For $n = 9$:

$$(A + B)^9 = 2^8(A + B) = 256(A + B)$$

---

### Example 13: Evaluating $(A + I)^5$ for an Idempotent Matrix (Easy / Medium)

If $A$ is a square matrix satisfying $A^2 = A$ (for example, from $AB = A$ and $BA = B$), evaluate $(A + I)^5$.

**Idea / Strategy:** Since $A$ and $I$ commute, expand $(A + I)^5$ using the binomial theorem and replace every $A^k$ ($k \ge 2$) with $A$.

**Step 1: Expand $(A + I)^5$.**

$$(A + I)^5 = I + 5A + 10A^2 + 10A^3 + 5A^4 + A^5$$

**Step 2: Use $A^2 = A \implies A^3 = A^4 = A^5 = A$.**

$$(A + I)^5 = I + (5 + 10 + 10 + 5 + 1)A = I + 31A$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Half-Angle Substitution | $\cos\alpha = \frac{1 - t^2}{1 + t^2}$, $\sin\alpha = \frac{2t}{1 + t^2}$ | $t = \tan(\alpha/2)$, $\alpha \neq (2n+1)\pi$ |
| Rotation Matrix Inverse | $[F(x)]^{-1} = F(-x)$ | $F(x) = \begin{bmatrix}\cos x & -\sin x & 0 \\ \sin x & \cos x & 0 \\ 0 & 0 & 1\end{bmatrix}$, $x \in \mathbb{R}$ |
| $2 \times 2$ Characteristic Equation | $A^2 - \operatorname{tr}(A)A + |A|I = O$ | Any $2 \times 2$ matrix $A$ |
| Negative Matrix Power | $A^{-k} = (A^{-1})^k$, $A^{-1} = \frac{\operatorname{adj}(A)}{|A|}$ | $|A| \neq 0$, $k \in \mathbb{N}$ |
| Nilpotent ($A^2 = O$) | $\operatorname{tr}(A) = 0$, $|A| = 0$, $(I + A)^n = I + nA$ | $\operatorname{tr}(A) = 0$ for $2 \times 2$; $(I + A)^n$ for any order |
| Absorption ($AB = A, BA = B$) | $A^2 = A$, $B^2 = B$, $|A| = 0 \iff |B| = 0$ | $A, B$ square matrices of same order |
| Power of $(A + B)$ | $(A + B)^n = 2^{n-1}(A + B)$ | $AB = A, BA = B$, $n \in \mathbb{N}$ |
| Power of $(I + A)$ (Idempotent) | $(I + A)^n = I + (2^n - 1)A$ | $A^2 = A$, $n \in \mathbb{N}$ |

---

## Common Mistakes and JEE Traps

1. **Assuming $AB = BA$ in matrix binomial expansions:**
   - **Wrong:** Expanding $(A + B)^2 = A^2 + 2AB + B^2$ for arbitrary matrices $A$ and $B$.
   - **Right:** $(A + B)^2 = A^2 + AB + BA + B^2$. You can combine $AB + BA$ into $2AB$ **only** when $A$ and $B$ commute (for instance, when one of them is $I$, or when $B = A^k$).

2. **Forgetting to transpose the cofactor matrix for $\operatorname{adj}(A)$:**
   - **Wrong:** Writing $A^{-1} = \frac{[C_{ij}]}{|A|}$.
   - **Right:** $\operatorname{adj}(A) = [C_{ij}]^T$, so $A^{-1} = \frac{[C_{ij}]^T}{|A|}$. Always verify at least one off-diagonal dot product of $A \cdot A^{-1}$ equals $0$.

3. **Confusing nilpotent ($A^2 = O$) with idempotent ($A^2 = A$):**
   - **Wrong:** Writing $(I + A)^n = I + nA$ when $A^2 = A$.
   - **Right:** When $A^2 = O$, higher powers vanish, giving $(I + A)^n = I + nA$. When $A^2 = A$, all higher powers equal $A$, giving $(I + A)^n = I + (2^n - 1)A$.

4. **Using cancellation laws on singular matrices:**
   - **Wrong:** Concluding $B = I$ from $AB = A$ without checking $|A| \neq 0$.
   - **Right:** Left cancellation ($AB = AC \implies B = C$) holds **only** when $A$ is non-singular ($|A| \neq 0$). In fact, in $AB = A$ and $BA = B$, both $A$ and $B$ can be singular!

---

## Quick Check (Try It Yourself)

### Question 1
If $A = \begin{bmatrix} 0 & -\tan(\alpha/2) \\ \tan(\alpha/2) & 0 \end{bmatrix}$, evaluate $(I + A)(I - A)^{-1}$ for $\alpha \neq (2n + 1)\pi$.

<details>
<summary>Show Answer & Explanation</summary>

From the identity $I + A = (I - A)\begin{bmatrix} \cos\alpha & -\sin\alpha \\ \sin\alpha & \cos\alpha \end{bmatrix}$ (and noting $(I - A)$ commutes with $\begin{bmatrix} \cos\alpha & -\sin\alpha \\ \sin\alpha & \cos\alpha \end{bmatrix}$, or multiplying on the right by $(I - A)^{-1}$ after checking $|I - A| = 1 + \tan^2(\alpha/2) = \sec^2(\alpha/2) \neq 0$):

$$(I - A)^{-1}(I + A) = \begin{bmatrix} \cos\alpha & -\sin\alpha \\ \sin\alpha & \cos\alpha \end{bmatrix}$$

Direct computation of $(I + A)(I - A)^{-1}$ also gives:

$$\frac{1}{1 + t^2} \begin{bmatrix} 1 & -t \\ t & 1 \end{bmatrix} \begin{bmatrix} 1 & -t \\ t & 1 \end{bmatrix} = \frac{1}{1 + t^2} \begin{bmatrix} 1 - t^2 & -2t \\ 2t & 1 - t^2 \end{bmatrix} = \begin{bmatrix} \cos\alpha & -\sin\alpha \\ \sin\alpha & \cos\alpha \end{bmatrix}$$

</details>

### Question 2
Suppose $A$ is a $2 \times 2$ matrix with $\operatorname{tr}(A) = 5$ and $|A| = 6$. Express $A^3$ as a linear combination of $A$ and $I$.

<details>
<summary>Show Answer & Explanation</summary>

By the $2 \times 2$ characteristic equation $A^2 - \operatorname{tr}(A)A + |A|I = O$:

$$A^2 - 5A + 6I = O \implies A^2 = 5A - 6I$$

Multiply both sides by $A$:

$$A^3 = 5A^2 - 6A = 5(5A - 6I) - 6A = 25A - 30I - 6A = 19A - 30I$$

</details>

### Question 3
If $A$ and $B$ are $3 \times 3$ matrices satisfying $AB = A$ and $BA = B$, evaluate $(A + B)^5 - 16A$.

<details>
<summary>Show Answer & Explanation</summary>

Since $AB = A$ and $BA = B$, we have $A^2 = A$, $B^2 = B$, and $(A + B)^2 = 2(A + B)$. Therefore:

$$(A + B)^5 = 2^{5-1}(A + B) = 16(A + B) = 16A + 16B$$

Subtracting $16A$ gives:

$$(A + B)^5 - 16A = 16B$$

</details>

