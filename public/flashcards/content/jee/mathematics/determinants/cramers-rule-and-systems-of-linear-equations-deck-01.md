---
deckId: "jee-mathematics-determinants-cramers-rule-and-systems-of-linear-equations-deck-01"
lessonId: "jee-mathematics-determinants-cramers-rule-and-systems-of-linear-equations"
title: "Cramer's Rule and Systems of Linear Equations - Deck 1"
subject: "Mathematics"
chapter: "Determinants"
description: "Covers classification of linear equations, consistent and inconsistent systems, trivial vs non-trivial solutions, and foundational definitions."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [determinants, linear-equations, definitions]
- **Source:** lesson-intro

**Front:** What is a consistent system of simultaneous linear equations?

**Hint:** Think about whether the equations can be satisfied simultaneously by at least one set of variable values.

**Solution:**
**Answer:** A consistent system is a system of linear equations that has **at least one solution** (either a unique solution or infinitely many solutions).

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [determinants, linear-equations, definitions]
- **Source:** lesson-intro

**Front:** What defines an inconsistent system of linear equations?

**Hint:** Contrast this with a consistent system; what happens when lines or planes never intersect?

**Solution:**
**Answer:** An inconsistent system is a system of linear equations that has **no solution** whatsoever (e.g., distinct parallel lines or parallel planes).

---

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [determinants, linear-equations, definitions]
- **Source:** lesson-intro

**Front:** What is the distinction between a trivial solution and a non-trivial solution in a system of equations?

**Hint:** Consider the values assigned to all variables in the system.

**Solution:**
**Answer:** A **trivial solution** has all variables equal to zero ($x = 0, y = 0, z = 0$). A **non-trivial solution** has at least one variable taking a non-zero value.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [determinants, two-variable, formulas]
- **Source:** two-variable-systems

**Front:** For a two-variable linear system $a_1 x + b_1 y + c_1 = 0$ and $a_2 x + b_2 y + c_2 = 0$, what condition on the coefficient ratios guarantees a unique solution?

**Hint:** Relate this to intersecting straight lines in the coordinate plane.

**Solution:**
**Answer:** $\frac{a_1}{a_2} \neq \frac{b_1}{b_2}$, which corresponds to the $2 \times 2$ determinant condition $D = \begin{vmatrix} a_1 & b_1 \\ a_2 & b_2 \end{vmatrix} \neq 0$.

---

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [determinants, two-variable, formulas]
- **Source:** two-variable-systems

**Front:** What is the coefficient ratio condition for two linear equations in two variables to represent parallel distinct lines (no solution)?

**Hint:** Slopes of the lines must be identical, but their $y$-intercepts must differ.

**Solution:**
**Answer:** $\frac{a_1}{a_2} = \frac{b_1}{b_2} \neq \frac{c_1}{c_2}$, meaning the lines are parallel and distinct.

---

## Card 6
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [determinants, two-variable, formulas]
- **Source:** two-variable-systems

**Front:** What is the condition for two linear equations in two variables to be dependent, representing identical (coincident) lines with infinitely many solutions?

**Hint:** All corresponding coefficients and constants must be proportional.

**Solution:**
**Answer:** $\frac{a_1}{a_2} = \frac{b_1}{b_2} = \frac{c_1}{c_2}$, meaning both equations describe the exact same geometric line.

---

## Card 7
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [determinants, cramers-rule, derivations]
- **Source:** three-variable-systems

**Front:** Starting with the linear system $a_i x + b_i y + c_i z = d_i$ ($i = 1, 2, 3$), explain how multiplying each equation by the cofactors of the first column ($A_1, A_2, A_3$) leads to $D \cdot x = D_1$.

**Hint:** Use the cofactor expansion property for determinants along columns.

**Solution:**
**Answer:**
1. Summing the products of equations with cofactors gives $(a_1 A_1 + a_2 A_2 + a_3 A_3)x + (b_1 A_1 + \dots)y + (c_1 A_1 + \dots)z = d_1 A_1 + d_2 A_2 + d_3 A_3$.
2. Note that $a_1 A_1 + a_2 A_2 + a_3 A_3 = D$ (expansion of $D$).
3. Sum of elements of another column with cofactors is zero ($b_1 A_1 + b_2 A_2 + b_3 A_3 = 0$).
4. The RHS is the expansion of $D_1$ along its first column, yielding $D \cdot x = D_1$.

---

## Card 8
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [determinants, cramers-rule, derivations]
- **Source:** three-variable-systems

**Front:** How do you derive Cramer's formula $x = \frac{D_1}{D}$ from the relation $D \cdot x = D_1$? Under what primary condition is this step mathematically valid?

**Hint:** Consider algebraic division and what happens if the divisor is zero.

**Solution:**
**Answer:**
1. From $D \cdot x = D_1$, we divide both sides by $D$.
2. This is valid if and only if $D \neq 0$, giving $x = \frac{D_1}{D}$.
3. When $D \neq 0$, the system has a unique solution.

---

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [determinants, three-variable, applications]
- **Source:** three-variable-systems

**Front:** If a $3 \times 3$ linear system has coefficient determinant $D \neq 0$ and replaced determinants $D_1 = 0, D_2 = 0, D_3 = 0$, what conclusion can you draw about the solution?

**Hint:** Apply Cramer's Rule with numerator determinants equal to zero.

**Solution:**
**Answer:**
1. Since $D \neq 0$, Cramer's Rule applies uniquely.
2. $x = \frac{0}{D} = 0$, $y = \frac{0}{D} = 0$, $z = \frac{0}{D} = 0$.
3. The system has the **trivial solution only** ($x = y = z = 0$).

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [determinants, three-variable, applications]
- **Source:** three-variable-systems

**Front:** In a three-variable system, if $D = 0$ while at least one of $D_1, D_2$, or $D_3$ is non-zero, what is the exact status of the system?

**Hint:** Recall the consistency cases derived from $D x = D_1$.

**Solution:**
**Answer:**
1. The relation $D \cdot x = D_1$ becomes $0 \cdot x = D_1$ (where $D_1 \neq 0$).
2. No real number $x$ can satisfy $0 = non-zero$.
3. Therefore, the system is **inconsistent** and has **no solution**.

---

## Card 11
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [determinants, comparison, linear-systems]
- **Source:** three-variable-systems

**Front:** Compare the behavior of a non-homogeneous system ($d_i \neq 0$) vs. a homogeneous system ($d_i = 0$) when $D = 0$.

**Hint:** Consider whether $D_1, D_2, D_3$ can be non-zero when constants are zero.

**Solution:**
**Answer:**
1. In a non-homogeneous system, $D = 0$ can lead to either no solution or infinitely many solutions depending on whether $D_i$ are zero.
2. In a homogeneous system, $d_i = 0$ forces $D_1 = D_2 = D_3 = 0$ always, so $D = 0$ strictly implies **infinitely many non-trivial solutions** (never no solution).

---

## Card 12
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [determinants, comparison, lines-and-planes]
- **Source:** two-variable-systems

**Front:** Contrast the consistency condition for three lines in 2D ($a_i x + b_i y + c_i = 0$) versus three planes in 3D ($a_i x + b_i y + c_i z = d_i$).

**Hint:** Think about the dimensions of the equations and the size of the determinant.

**Solution:**
**Answer:**
1. For three lines in 2D, consistency requires the $3 \times 3$ determinant $\Delta = 0$ (formed by coefficients and constants).
2. For three planes in 3D, consistency requires the coefficient determinant $D \neq 0$ (unique) or $D = 0$ with $D_i = 0$ (infinite), whereas $D=0, D_i \neq 0$ means no solution.

---

## Card 13
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [determinants, traps, common-mistakes]
- **Source:** three-variable-systems

**Front:** Why is it a dangerous trap to assume that $D = 0$ and $D_1 = D_2 = D_3 = 0$ automatically guarantees infinitely many solutions? Give a geometric counterexample.

**Hint:** Think about the relative orientation of three planes in 3D space.

**Solution:**
**Answer:**
1. Three distinct parallel planes (e.g., $x+y+z=1$, $x+y+z=2$, $x+y+z=3$) give $D = 0$ and $D_1 = D_2 = D_3 = 0$ because rows are identical.
2. However, parallel planes never intersect, so the system has **no solution**.
3. Therefore, $D = 0 = D_i$ can represent either infinite solutions or no solution (ambiguous case).

---

## Card 14
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [determinants, traps, common-mistakes]
- **Source:** two-variable-systems

**Front:** What is the pitfall when checking consistency for three linear equations in two variables using $\Delta = 0$?

**Hint:** What specific geometric arrangement of three lines also makes $\Delta = 0$?

**Solution:**
**Answer:**
1. $\Delta = 0$ is a **necessary** condition for three lines in 2D to be concurrent, but **not sufficient**.
2. If all three lines are parallel to each other, $\Delta = 0$ also holds, yet no intersection point exists.
3. Always verify by substituting back that the lines do not form a parallel triangle band.

---

## Card 15
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [determinants, geometry, diagrams]
- **Source:** two-variable-systems

**Front:** In a two-variable linear system, what geometric configuration does the condition $\frac{a_1}{a_2} = \frac{b_1}{b_2} \neq \frac{c_1}{c_2}$ represent in the $xy$-plane?

**Hint:** Think about railroad tracks that never meet.

**Solution:**
**Answer:**
1. It represents **two parallel distinct lines**.
2. Because they never intersect, there is no common $(x, y)$ coordinate pair satisfying both equations, resulting in an inconsistent system with zero solutions.

---

## Card 16
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [determinants, quiz, practice]
- **Source:** quiz-bank

**Front:** A system of three homogeneous linear equations in three variables has a non-trivial solution if and only if:
(A) $D \neq 0$
(B) $D = 0$
(C) $D = 0$ and $D_1 \neq 0$
(D) $D_1 = D_2 = D_3 = 1$

**Hint:** In a homogeneous system, constants are zero, forcing $D_1 = D_2 = D_3 = 0$.

**Solution:**
**Answer:** **(B) $D = 0$**
*Explanation:* When $D = 0$, Cramer's denominator vanishes, allowing infinite solutions beyond the origin $(0, 0, 0)$.

---

## Card 17
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [determinants, quiz, practice]
- **Source:** quiz-bank

**Front:** For the system $x + 2y + 3z = 1$, $2x + 3y + 4z = 3$, $3x + 4y + 5z = 0$, what is the nature of the solution?
(A) Unique non-trivial solution
(B) Infinitely many solutions
(C) Trivial solution only
(D) No solution (inconsistent)

**Hint:** Compute $D$ and $D_1$. You will find $D = 0$ and $D_1 = 5 \neq 0$.

**Solution:**
**Answer:** **(D) No solution (inconsistent)**
*Explanation:* $D = 0$ and $D_1 = 5 \neq 0$ falls under Case 3, indicating an inconsistent system with no solution.

---

## Card 18
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [determinants, homogeneous-systems, formulas]
- **Source:** homogeneous-systems

**Front:** For a homogeneous linear system in three variables, what algebraic condition ensures that the trivial solution $x=0, y=0, z=0$ is the *only* solution?

**Hint:** Look at Cramer's rule denominator when division is uniquely possible.

**Solution:**
**Answer:** $D \neq 0$, the coefficient determinant must be non-zero.

---

## Card 19
- **Type:** application
- **Difficulty:** hard
- **Tags:** [determinants, parameters, applications]
- **Source:** three-variable-systems

**Front:** If the system $x + ky + z = 0$, $kx + 3y - kz = 0$, $3x + y - z = 0$ has only the trivial solution, what set of values must $k$ avoid?

**Hint:** Set $D \neq 0$ and solve for $k$ where $D = 0$.

**Solution:**
**Answer:**
1. Compute $D = 2(k + 3)(k - 2) = 0$, giving $k = 2, -3$.
2. For only the trivial solution, $D \neq 0$.
3. Therefore, $k \in \mathbb{R} - \{2, -3\}$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [determinants, quiz, practice]
- **Source:** quiz-bank

**Front:** Let $p, q, r$ be real numbers with $p + q + r \neq 0$. The system $x + 2y - 3z = p$, $2x + 6y - 11z = q$, $x - 2y + 7z = r$ has at least one solution if:
(A) $5p + 2q - r = 0$
(B) $5p - 2q - r = 0$
(C) $5p + 2q + r = 0$
(D) $5p - 2q + r = 0$

**Hint:** Compute $D$ (which is $0$) and set $D_1 = 0$.

**Solution:**
**Answer:** **(B) $5p - 2q - r = 0$**
*Explanation:* $D = 0$, so for consistency we require $D_1 = 4(5p - 2q - r) = 0 \implies 5p - 2q - r = 0$.
