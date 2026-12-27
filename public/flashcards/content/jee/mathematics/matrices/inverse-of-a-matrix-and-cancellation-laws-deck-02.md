---
deckId: "jee-mathematics-matrices-inverse-of-a-matrix-and-cancellation-laws-deck-02"
lessonId: "jee-mathematics-matrices-inverse-of-a-matrix-and-cancellation-laws"
title: "Inverse of a Matrix and Cancellation Laws - Deck 2"
subject: "Mathematics"
chapter: "Matrices"
description: "Advanced computational examples, matrix polynomials, orthogonal matrices, and cancellation equations involving matrix equations."
cardCount: 20
---

## Card 1
- **Type:** application
- **Difficulty:** medium
- **Tags:** [computational-inverse, rectangular-products, matrix-multiplication]
- **Source:** lesson-notes

**Front:**
Given $A = \begin{bmatrix} 0 & -1 & 2 \\ 2 & -2 & 0 \end{bmatrix}$ and $B = \begin{bmatrix} 0 & 1 \\ 1 & 0 \\ 1 & 1 \end{bmatrix}$, why can we not compute $B^{-1}A^{-1}$ to find $(AB)^{-1}$?

**Hint:**
Check whether individual rectangular matrices $A$ and $B$ are square.

**Solution:**
**Answer:** $A$ ($2 \times 3$) and $B$ ($3 \times 2$) are rectangular matrices, so their determinants do not exist and they have no inverses. We must compute $M = AB$ first and then invert the square product $M$.

---

## Card 2
- **Type:** application
- **Difficulty:** medium
- **Tags:** [matrix-product, two-by-two-inverse, adjoint-shortcut]
- **Source:** lesson-notes

**Front:**
For $A = \begin{bmatrix} 0 & -1 & 2 \\ 2 & -2 & 0 \end{bmatrix}$ and $B = \begin{bmatrix} 0 & 1 \\ 1 & 0 \\ 1 & 1 \end{bmatrix}$, what is the product $M = AB$ and its inverse $M^{-1}$?

**Hint:**
Multiply $A$ and $B$ to get a $2 \times 2$ matrix, then use $M^{-1} = \frac{\operatorname{adj} M}{|M|}$.

**Solution:**
**Answer:** 
1. $M = AB = \begin{bmatrix} 1 & 2 \\ -2 & 2 \end{bmatrix}$.
2. $|M| = 2 - (-4) = 6$.
3. $M^{-1} = \frac{1}{6} \begin{bmatrix} 2 & -2 \\ 2 & 1 \end{bmatrix} = \begin{bmatrix} 1/3 & -1/3 \\ 1/3 & 1/6 \end{bmatrix}$.

---

## Card 3
- **Type:** application
- **Difficulty:** medium
- **Tags:** [trigonometric-inverse, matrix-simplification, half-angle-identities]
- **Source:** lesson-notes

**Front:**
Evaluate the matrix product simplification:
$$\begin{bmatrix} 1 & -\tan(\theta/2) \\ \tan(\theta/2) & 1 \end{bmatrix} \begin{bmatrix} 1 & \tan(\theta/2) \\ -\tan(\theta/2) & 1 \end{bmatrix}^{-1}$$

**Hint:**
Invert the second $2 \times 2$ matrix, factor out $\cos^2(\theta/2)$, multiply, and use double-angle trigonometric identities.

**Solution:**
**Answer:** 
1. The inverse of the second matrix is $\cos^2(\theta/2) \begin{bmatrix} 1 & -\tan(\theta/2) \\ \tan(\theta/2) & 1 \end{bmatrix}$.
2. Multiplying yields $\begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}$.

---

## Card 4
- **Type:** application
- **Difficulty:** hard
- **Tags:** [matrix-polynomial, characteristic-equation, coefficients]
- **Source:** lesson-notes

**Front:**
If $A = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 1 \\ 0 & -2 & 4 \end{bmatrix}$ satisfies $6A^{-1} = A^2 + cA + dI$, what method is used to find $c$ and $d$?

**Hint:**
Compute $6A^{-1}$ via adjugate, compute $A^2$, and compare corresponding matrix entries.

**Solution:**
**Answer:** 
1. Compute $|A| = 6$ and $6A^{-1} = \operatorname{adj} A = \begin{bmatrix} 6 & 0 & 0 \\ 0 & 4 & -1 \\ 0 & 2 & 1 \end{bmatrix}$.
2. Compute $A^2 = \begin{bmatrix} 1 & 0 & 0 \\ 0 & -1 & 5 \\ 0 & -10 & 14 \end{bmatrix}$.
3. Equate $6A^{-1} = A^2 + cA + dI$ and compare entries to find $c = -6$ and $d = 11$.

---

## Card 5
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [matrix-polynomial, cayley-hamilton, inverse-expression]
- **Source:** lesson-notes

**Front:**
Given a matrix polynomial equation $A^2 - 5A + 7I = O$ where $A$ is a square matrix, how do you express $A^{-1}$ explicitly in terms of $A$ and $I$?

**Hint:**
Pre-multiply or factor $A$ out of the polynomial terms equal to $-7I$.

**Solution:**
**Answer:** Rewrite as $A(A - 5I) = -7I \implies A \left(-\frac{1}{7}(A - 5I)\right) = I$, which gives $A^{-1} = \frac{1}{7}(5I - A)$.

---

## Card 6
- **Type:** application
- **Difficulty:** medium
- **Tags:** [higher-powers, matrix-inverse-power, computational-example]
- **Source:** lesson-notes

**Front:**
For $A = \begin{bmatrix} 4 & -4 & 5 \\ -2 & 3 & -3 \\ 3 & -3 & 4 \end{bmatrix}$, what is the strategy for computing $A^{-2}$ efficiently?

**Hint:**
Use the property $(A^2)^{-1} = (A^{-1})^2 = A^{-2}$. Compute $A^{-1}$ first, then square it.

**Solution:**
**Answer:** 
1. Find $|A| = 1$ and compute $\operatorname{adj} A$ to get $A^{-1} = \begin{bmatrix} 3 & 1 & -3 \\ -1 & 1 & 2 \\ -3 & 0 & 4 \end{bmatrix}$.
2. Compute $A^{-2} = A^{-1}A^{-1} = \begin{bmatrix} 17 & 4 & -19 \\ -10 & 0 & 13 \\ -21 & -3 & 25 \end{bmatrix}$.

---

## Card 7
- **Type:** application
- **Difficulty:** hard
- **Tags:** [orthogonal-matrix, similarity-transformation, high-powers]
- **Source:** lesson-notes

**Front:**
Given $P = \begin{bmatrix} \frac{\sqrt{3}}{2} & \frac{1}{2} \\ -\frac{1}{2} & \frac{\sqrt{3}}{2} \end{bmatrix}$ and $Q = PAP^T$, why does $Q^{2005}$ simplify to $P A^{2005} P^T$?

**Hint:**
Check if $P$ is orthogonal ($PP^T = I$), making $P^T = P^{-1}$.

**Solution:**
**Answer:** 
1. $P$ is orthogonal since $PP^T = I_2$, so $P^T = P^{-1}$.
2. $Q^2 = (PAP^T)(PAP^T) = PA(P^T P)AP^T = PA^2 P^T$.
3. By induction, $Q^{2005} = P A^{2005} P^T$.

---

## Card 8
- **Type:** application
- **Difficulty:** hard
- **Tags:** [matrix-equation, conjugation, orthogonal-simplification]
- **Source:** lesson-notes

**Front:**
If $Q = PAP^T$ where $P$ is orthogonal and $A = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}$, what is the simplified value of $X = P^T Q^{2005} P$?

**Hint:**
Substitute $Q^{2005} = P A^{2005} P^T$ and group $P^T P = I$.

**Solution:**
**Answer:** 
1. $X = P^T (P A^{2005} P^T) P = (P^T P) A^{2005} (P^T P) = I_2 A^{2005} I_2 = A^{2005}$.
2. For this $A$, $A^{2005} = \begin{bmatrix} 1 & 2005 \\ 0 & 1 \end{bmatrix}$.

---

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [zero-divisors, singular-matrices, cancellation-counterexample]
- **Source:** lesson-notes

**Front:**
Provide a concrete $2 \times 2$ example showing that $AB = AC$ can hold even when $B \neq C$, using $A = \begin{bmatrix} 1 & 1 \\ 2 & 2 \end{bmatrix}$.

**Hint:**
Choose $B = \begin{bmatrix} -1 & 1 \\ 1 & -1 \end{bmatrix}$ and $C = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}$, and compute products.

**Solution:**
**Answer:** 
1. $AB = \begin{bmatrix} 1 & 1 \\ 2 & 2 \end{bmatrix} \begin{bmatrix} -1 & 1 \\ 1 & -1 \end{bmatrix} = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}$.
2. $AC = \begin{bmatrix} 1 & 1 \\ 2 & 2 \end{bmatrix} \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix} = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}$.
3. Thus $AB = AC$ with $B \neq C$ because $|A| = 0$.

---

## Card 10
- **Type:** application
- **Difficulty:** hard
- **Tags:** [matrix-equation-solving, sandwich-equation, inverses]
- **Source:** lesson-notes

**Front:**
When solving a matrix equation of the form $BPA = C$ for an unknown matrix $P$, what algebraic conditions must $A$ and $B$ satisfy?

**Hint:**
Check what multiplicative operations are needed to isolate $P$.

**Solution:**
**Answer:** Both $A$ and $B$ must be square and non-singular ($|A| \neq 0$ and $|B| \neq 0$). Then $P = B^{-1} C A^{-1}$.

---

## Card 11
- **Type:** application
- **Difficulty:** hard
- **Tags:** [matrix-equation-solving, computational-steps, inverse]
- **Source:** lesson-notes

**Front:**
Given $A = \begin{bmatrix} 1 & 1 & 1 \\ 2 & 4 & 1 \\ 2 & 3 & 1 \end{bmatrix}$ and $B = \begin{bmatrix} 2 & 3 \\ 3 & 4 \end{bmatrix}$, what are the determinants $|A|$ and $|B|$?

**Hint:**
Expand along rows or use standard $2 \times 2$ and $3 \times 3$ determinant formulas.

**Solution:**
**Answer:** $|B| = 8 - 9 = -1 \neq 0$, and $|A| = 1(4-3) - 1(2-2) + 1(6-8) = 1 - 2 = -1 \neq 0$. Both are non-singular.

---

## Card 12
- **Type:** application
- **Difficulty:** hard
- **Tags:** [matrix-equation-solving, sandwich-solution, linear-algebra]
- **Source:** lesson-notes

**Front:**
For $BPA = \begin{bmatrix} 1 & 0 & 1 \\ 0 & 1 & 0 \end{bmatrix}$ with $B^{-1} = \begin{bmatrix} -4 & 3 \\ 3 & -2 \end{bmatrix}$ and $A^{-1} = \begin{bmatrix} -1 & -2 & 3 \\ 0 & 1 & -1 \\ 2 & 1 & -2 \end{bmatrix}$, what is matrix $P$?

**Hint:**
Compute $P = B^{-1} C A^{-1}$ where $C$ is the right-hand side matrix.

**Solution:**
**Answer:** 
1. $B^{-1}C = \begin{bmatrix} -4 & 3 \\ 3 & -2 \end{bmatrix} \begin{bmatrix} 1 & 0 & 1 \\ 0 & 1 & 0 \end{bmatrix} = \begin{bmatrix} -4 & 3 & -4 \\ 3 & -2 & 3 \end{bmatrix}$.
2. Multiplying by $A^{-1}$ yields $P = \begin{bmatrix} -4 & 7 & -7 \\ 3 & -5 & 5 \end{bmatrix}$.

---

## Card 13
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [scalar-multiple, inverse-formula, properties]
- **Source:** lesson-notes

**Front:**
If $A$ is a non-singular square matrix of order $n$ and $k$ is a non-zero scalar, what is the inverse of scalar multiple $(kA)^{-1}$?

**Hint:**
Use $(kA)(k^{-1}A^{-1}) = k k^{-1} A A^{-1}$.

**Solution:**
**Answer:** $(kA)^{-1} = \frac{1}{k} A^{-1} = k^{-1} A^{-1}$.

---

## Card 14
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [adjoint-inverse, determinant-power, properties]
- **Source:** lesson-notes

**Front:**
What is the determinant of the adjoint matrix $|\operatorname{adj} A|$ for an $n \times n$ non-singular matrix $A$?

**Hint:**
Use the identity $A(\operatorname{adj} A) = |A|I_n$ and take determinants of both sides.

**Solution:**
**Answer:** $|\operatorname{adj} A| = |A|^{n-1}$.

---

## Card 15
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [inverse-of-adjoint, properties]
- **Source:** lesson-notes

**Front:**
How is $(\operatorname{adj} A)^{-1}$ expressed in terms of $A$ and $|A|$?

**Hint:**
Start with $\operatorname{adj} A = |A| A^{-1}$ and take inverses of both sides, or use properties of adjoints.

**Solution:**
**Answer:** $(\operatorname{adj} A)^{-1} = \frac{A}{|A|} = \operatorname{adj}(A^{-1})$.

---

## Card 16
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, algebra-traps, inversion]
- **Source:** lesson-notes

**Front:**
Why is the algebraic identity $(A + B)^{-1} = A^{-1} + B^{-1}$ generally false for square matrices?

**Hint:**
Expand $(A + B)(A^{-1} + B^{-1})$ using matrix multiplication (which is non-commutative).

**Solution:**
**Answer:** $(A + B)(A^{-1} + B^{-1}) = I + AB^{-1} + BA^{-1} + I \neq I$. Matrix multiplication does not commute, so cross terms do not combine like in real numbers.

---

## Card 17
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [left-cancellation, right-cancellation, conditions]
- **Source:** lesson-notes

**Front:**
State the exact conditions required for the left cancellation law $AB = AC \implies B = C$ to be valid.

**Hint:**
What must be true about matrix $A$?

**Solution:**
**Answer:** $A$ must be a square matrix of the same order as $B$ and $C$, and $A$ must be non-singular ($|A| \neq 0$).

---

## Card 18
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [orthogonal-matrix, assets, geometric-properties]
- **Asset:** assets/orthogonal-transformation.webp
- **Source:** lesson-notes

**Front:**
Referring to the orthogonal transformation diagram, what geometric effect does an orthogonal matrix $Q$ have on vectors, and why is its inverse simply $Q^T$?

**Hint:**
Orthogonal matrices preserve lengths and angles (rotations/reflections).

**Solution:**
**Answer:** $Q$ preserves vector lengths and angles (acting as a rotation or reflection), meaning $QQ^T = I$, so $Q^{-1} = Q^T$.

---

## Card 19
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [adjoint-transpose, common-mistakes, transposition]
- **Source:** lesson-notes

**Front:**
What is the most common error students make when computing $\operatorname{adj} A$ before finding $A^{-1}$?

**Hint:**
Think about the cofactor matrix definition $[C_{ij}]$.

**Solution:**
**Answer:** Forgetting to transpose the cofactor matrix! $\operatorname{adj} A$ is the *transpose* of the cofactor matrix $[C_{ij}]$, i.e., $\operatorname{adj} A = [C_{ij}]^T$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [quiz-derived, multiple-choice, orthogonal-powers]
- **Source:** lesson-notes

**Front:**
If $P = \begin{bmatrix} \frac{\sqrt{3}}{2} & \frac{1}{2} \\ -\frac{1}{2} & \frac{\sqrt{3}}{2} \end{bmatrix}$, $A = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}$, $Q = PAP^T$, and $X = P^T Q^{2005} P$, what is the resulting matrix $X$?

**Hint:**
Use $PP^T = I$ to simplify $Q^{2005} = P A^{2005} P^T$ and $X = A^{2005}$.

**Solution:**
**Answer:** $X = \begin{bmatrix} 1 & 2005 \\ 0 & 1 \end{bmatrix}$, obtained by evaluating $A^{2005}$ for upper-triangular matrix $A$.
