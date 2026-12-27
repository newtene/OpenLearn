---
deckId: "jee-mathematics-determinants-applications-of-determinants-in-geometry-deck-01"
lessonId: "jee-mathematics-determinants-applications-of-determinants-in-geometry"
title: "Applications of Determinants in Geometry - Deck 1"
subject: "Mathematics"
chapter: "Determinants"
description: "Core flashcards covering concurrency of lines, triangle area, collinearity, and pair of straight lines."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [determinants, coordinate-geometry, concurrency]
- **Source:** lesson-intro

**Front:** What is the geometric interpretation of a $3 \times 3$ determinant vanishing ($\Delta = 0$) when its rows represent the coefficients of three straight lines $a_i x + b_i y + c_i = 0$?

**Hint:** Think about what happens when three lines intersect at a common point or share a special geometric relationship.

**Solution:**
**Answer:** It signifies that the system of three linear equations is consistent, meaning the three lines are either **concurrent** (intersect at a single common point) or **all three parallel**.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [determinants, coordinate-geometry, concurrency]
- **Source:** section-1

**Front:** Write down the coefficient determinant condition required for three straight lines $a_1 x + b_1 y + c_1 = 0$, $a_2 x + b_2 y + c_2 = 0$, and $a_3 x + b_3 y + c_3 = 0$ to be concurrent.

**Hint:** Construct a $3 \times 3$ matrix where each row contains the coefficients ($x$-coefficient, $y$-coefficient, constant term).

**Solution:**
**Answer:**
$$\begin{vmatrix} a_1 & b_1 & c_1 \\ a_2 & b_2 & c_2 \\ a_3 & b_3 & c_3 \end{vmatrix} = 0$$

---

## Card 3
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [determinants, coordinate-geometry, concurrency]
- **Source:** section-1

**Front:** Outline the algebraic justification for why the concurrency of three lines implies the coefficient determinant $\Delta = 0$.

**Hint:** Treat $(x_0, y_0, 1)$ as a non-trivial solution to a homogeneous system or eliminate $x$ and $y$ from the first two equations and substitute into the third.

**Solution:**
**Answer:**
1. Let $(x_0, y_0)$ be the common point of intersection satisfying all three linear equations.
2. Eliminating $x$ and $y$ from the three simultaneous equations yields the scalar compatibility relation $a_1(b_2 c_3 - b_3 c_2) - b_1(a_2 c_3 - a_3 c_2) + c_1(a_2 b_3 - a_3 b_2) = 0$.
3. This expression is precisely the Laplace expansion of $\begin{vmatrix} a_1 & b_1 & c_1 \\ a_2 & b_2 & c_2 \\ a_3 & b_3 & c_3 \end{vmatrix} = 0$.

---

## Card 4
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [determinants, coordinate-geometry, concurrency, edge-cases]
- **Source:** section-1

**Front:** Why is the condition $\Delta = 0$ for three lines **not sufficient** to guarantee that they are concurrent?

**Hint:** Consider what happens to the slope and intercepts of three distinct lines when $\Delta = 0$ holds without intersection.

**Solution:**
**Answer:**
1. The condition $\Delta = 0$ only guarantees that the three lines are **consistent**.
2. If all three lines are **distinct and parallel**, their coefficient determinant also vanishes ($\Delta = 0$), but they have no common point of intersection.
3. Therefore, one must always verify that the three lines are not all parallel.

---

## Card 5
- **Type:** application
- **Difficulty:** easy
- **Tags:** [determinants, coordinate-geometry, concurrency]
- **Source:** example-1

**Front:** How do you test whether the lines $2x + y - 3 = 0$, $x - y = 0$, and $3x + 2y - 5 = 0$ are concurrent?

**Hint:** Evaluate the $3 \times 3$ coefficient determinant and check their slopes.

**Solution:**
**Answer:**
1. Construct $\Delta = \begin{vmatrix} 2 & 1 & -3 \\ 1 & -1 & 0 \\ 3 & 2 & -5 \end{vmatrix}$.
2. Expanding gives $\Delta = 2(5) - 1(-5) - 3(5) = 10 + 5 - 15 = 0$.
3. The slopes are $-2$, $1$, and $-\frac{3}{2}$ (distinct), confirming the lines are concurrent at $(1, 1)$.

---

## Card 6
- **Type:** application
- **Difficulty:** medium
- **Tags:** [determinants, coordinate-geometry, parameters]
- **Source:** example-2

**Front:** Find the values of $\lambda$ for which the lines $x + y - 3 = 0$, $(1 + \lambda)x + (2 + \lambda)y - 8 = 0$, and $x - (1 + \lambda)y + (2 + \lambda) = 0$ are consistent.

**Hint:** Set $\Delta = 0$, apply column operations $C_2 \to C_2 - C_1$ and $C_3 \to C_3 + 3C_1$, and solve the resulting quadratic in $\lambda$.

**Solution:**
**Answer:**
1. Setting $\Delta = \begin{vmatrix} 1 & 1 & -3 \\ 1+\lambda & 2+\lambda & -8 \\ 1 & -(1+\lambda) & 2+\lambda \end{vmatrix} = 0$.
2. Simplifying with column operations yields $3\lambda^2 + 2\lambda - 5 = 0$.
3. Factoring gives $(3\lambda + 5)(\lambda - 1) = 0$, so $\lambda = 1$ or $\lambda = -\frac{5}{3}$.

---

## Card 7
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [determinants, coordinate-geometry, conics]
- **Source:** section-2

**Front:** Under what algebraic condition does the general second-degree equation $ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0$ represent a pair of straight lines?

**Hint:** The condition involves a $3 \times 3$ symmetric determinant composed of the equation's coefficients.

**Solution:**
**Answer:**
It represents a pair of straight lines if and only if the symmetric determinant vanishes:
$$\begin{vmatrix} a & h & g \\ h & b & f \\ g & f & c \end{vmatrix} = 0$$

---

## Card 8
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [determinants, coordinate-geometry, conics]
- **Source:** section-2

**Front:** Write out the full algebraic expansion (in terms of $a, b, c, f, g, h$) of the condition for a second-degree equation to represent a pair of straight lines.

**Hint:** Expand $\begin{vmatrix} a & h & g \\ h & b & f \\ g & f & c \end{vmatrix} = 0$ along the first row.

**Solution:**
**Answer:**
$$abc + 2fgh - af^2 - bg^2 - ch^2 = 0$$

---

## Card 9
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [determinants, coordinate-geometry, trap]
- **Source:** common-mistakes

**Front:** What is the most common mistake when extracting coefficients $h, g, f$ from an equation like $ax^2 + 6xy + by^2 + 4x - 2y + c = 0$ to test for a pair of lines?

**Hint:** Look at the standard general form coefficients: $2hxy$, $2gx$, and $2fy$.

**Solution:**
**Answer:**
1. Mistake: Using $h = 6$, $g = 4$, $f = -2$ directly.
2. Correction: The general form uses $2h$, $2g$, and $2f$, so you must halve the coefficients: $h = 3$, $g = 2$, and $f = -1$.

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [determinants, coordinate-geometry, conics]
- **Source:** example-5

**Front:** Find $\lambda$ so that $2x^2 + xy - y^2 + 3x + 6y + \lambda = 0$ represents a pair of straight lines.

**Hint:** Identify $a = 2$, $b = -1$, $c = \lambda$, $h = \frac{1}{2}$, $g = \frac{3}{2}$, $f = 3$, and apply $abc + 2fgh - af^2 - bg^2 - ch^2 = 0$.

**Solution:**
**Answer:**
1. Substitute coefficients into $abc + 2fgh - af^2 - bg^2 - ch^2 = 0$:
$$2(-1)(\lambda) + 2(3)\left(\frac{3}{2}\right)\left(\frac{1}{2}\right) - 2(3)^2 - (-1)\left(\frac{3}{2}\right)^2 - \lambda\left(\frac{1}{2}\right)^2 = 0$$
2. Simplifying yields $-2\lambda + \frac{9}{2} - 18 + \frac{9}{4} - \frac{\lambda}{4} = 0$.
3. Solving gives $-\frac{9\lambda}{4} = \frac{45}{4} \implies \lambda = -5$.

---

## Card 11
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [determinants, coordinate-geometry, triangles]
- **Source:** section-3

**Front:** What is the determinant formula for the signed area $D$ of a triangle with vertices $(x_1, y_1)$, $(x_2, y_2)$, and $(x_3, y_3)$?

**Hint:** It is a $3 \times 3$ determinant with a leading scalar multiplier of $\frac{1}{2}$ and a third column of ones.

**Solution:**
**Answer:**
$$D = \frac{1}{2} \begin{vmatrix} x_1 & y_1 & 1 \\ x_2 & y_2 & 1 \\ x_3 & y_3 & 1 \end{vmatrix}$$

---

## Card 12
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [determinants, coordinate-geometry, collinearity]
- **Source:** section-3

**Front:** State the necessary and sufficient determinant condition for three points $(x_1, y_1)$, $(x_2, y_2)$, and $(x_3, y_3)$ to be collinear.

**Hint:** Three points are collinear when the triangle they form has zero area.

**Solution:**
**Answer:**
$$\begin{vmatrix} x_1 & y_1 & 1 \\ x_2 & y_2 & 1 \\ x_3 & y_3 & 1 \end{vmatrix} = 0$$

---

## Card 13
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [determinants, coordinate-geometry, triangles]
- **Source:** section-3

**Front:** How do row operations simplify the evaluation of the triangle area determinant $\begin{vmatrix} x_1 & y_1 & 1 \\ x_2 & y_2 & 1 \\ x_3 & y_3 & 1 \end{vmatrix}$?

**Hint:** Use row subtractions to eliminate the entries in the third column.

**Solution:**
**Answer:**
1. Apply $R_2 \to R_2 - R_1$ and $R_3 \to R_3 - R_1$.
2. The third column becomes $\begin{pmatrix} 1 \\ 0 \\ 0 \end{pmatrix}$.
3. Expanding along the third column immediately reduces the $3 \times 3$ determinant to a simpler $2 \times 2$ determinant: $\begin{vmatrix} x_2 - x_1 & y_2 - y_1 \\ x_3 - x_1 & y_3 - y_1 \end{vmatrix}$.

---

## Card 14
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [determinants, coordinate-geometry, triangles, trap]
- **Source:** common-mistakes

**Front:** When solving for an unknown coordinate $k$ given that the area of a triangle is $A$ square units, why is setting $D = A$ alone insufficient?

**Hint:** Think about the difference between signed determinant area and absolute geometric area.

**Solution:**
**Answer:**
1. The determinant $D$ gives a **signed** area (positive or negative depending on vertex orientation).
2. A geometric area of $A$ means $D = \pm A$.
3. Setting only $D = A$ misses the second valid solution obtained from $D = -A$.

---

## Card 15
- **Type:** application
- **Difficulty:** medium
- **Tags:** [determinants, coordinate-geometry, triangles]
- **Source:** example-7

**Front:** Find the possible values of $k$ if the triangle with vertices $(k, 0)$, $(4, 0)$, and $(0, 2)$ has an area of $4$ square units.

**Hint:** Set $\frac{1}{2} \begin{vmatrix} k & 0 & 1 \\ 4 & 0 & 1 \\ 0 & 2 & 1 \end{vmatrix} = \pm 4$ and expand along Column 2.

**Solution:**
**Answer:**
1. Expanding along Column 2 gives $\frac{1}{2}(-2)\begin{vmatrix} k & 1 \\ 4 & 1 \end{vmatrix} = -(k - 4)$.
2. Set $-(k - 4) = \pm 4$.
3. Case 1: $4 - k = 4 \implies k = 0$. Case 2: $4 - k = -4 \implies k = 8$. Thus $k = 0$ or $k = 8$.

---

## Card 16
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [determinants, coordinate-geometry, lines]
- **Source:** section-4

**Front:** Write down the determinant equation of the straight line passing through two distinct points $(x_1, y_1)$ and $(x_2, y_2)$.

**Hint:** Any moving point $(x, y)$ on the line must be collinear with $(x_1, y_1)$ and $(x_2, y_2)$.

**Solution:**
**Answer:**
$$\begin{vmatrix} x & y & 1 \\ x_1 & y_1 & 1 \\ x_2 & y_2 & 1 \end{vmatrix} = 0$$

---

## Card 17
- **Type:** application
- **Difficulty:** easy
- **Tags:** [determinants, coordinate-geometry, lines]
- **Source:** example-9

**Front:** Find the equation of the straight line passing through $(1, 3)$ and $(4, -2)$ using determinants.

**Hint:** Substitute the points into $\begin{vmatrix} x & y & 1 \\ 1 & 3 & 1 \\ 4 & -2 & 1 \end{vmatrix} = 0$ and expand along Row 1.

**Solution:**
**Answer:**
1. Set up $\begin{vmatrix} x & y & 1 \\ 1 & 3 & 1 \\ 4 & -2 & 1 \end{vmatrix} = 0$.
2. Expand along Row 1: $x(3 - (-2)) - y(1 - 4) + 1(-2 - 12) = 0$.
3. Simplify to $5x + 3y - 14 = 0$.

---

## Card 18
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [determinants, coordinate-geometry, lines]
- **Asset:** assets/two-points-line.webp
- **Source:** section-4

**Front:** What geometric property of a straight line passing through two distinct points $P$ and $Q$ justifies the use of a zero-area determinant equation?

**Hint:** Consider an arbitrary third point $(x, y)$ chosen anywhere along the line $PQ$.

**Solution:**
**Answer:**
1. Any arbitrary point $(x, y)$ lying on the line passing through $P(x_1, y_1)$ and $Q(x_2, y_2)$ is **collinear** with $P$ and $Q$.
2. Collinearity implies that the triangle formed by $(x, y)$, $P$, and $Q$ has zero area, yielding $\begin{vmatrix} x & y & 1 \\ x_1 & y_1 & 1 \\ x_2 & y_2 & 1 \end{vmatrix} = 0$.

---

## Card 19
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [determinants, coordinate-geometry, edge-cases]
- **Source:** section-4

**Front:** What happens to the two-point line determinant equation $\begin{vmatrix} x & y & 1 \\ x_1 & y_1 & 1 \\ x_2 & y_2 & 1 \end{vmatrix} = 0$ if the two given points coincide ($(x_1, y_1) = (x_2, y_2)$)?

**Hint:** Look at what happens to the rows of the determinant when two rows are identical.

**Solution:**
**Answer:**
1. Row 2 and Row 3 become identical.
2. The determinant evaluates to $0$ identically for **every** point $(x, y)$ in the plane.
3. Thus, a unique line cannot be determined; two distinct points are required.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [determinants, coordinate-geometry, jee-pyq]
- **Source:** quiz-item-3

**Front:** For what values of $k$ are the points $(k, 2 - 2k)$, $(-k + 1, 2k)$, and $(-4 - k, 6 - 2k)$ collinear?

**Hint:** Set the collinearity determinant to zero, apply row operations $R_2 \to R_2 - R_1$ and $R_3 \to R_3 - R_1$, and expand along Column 3.

**Solution:**
**Answer:**
1. Setting the collinearity determinant to zero and applying row operations yields $\begin{vmatrix} k & 2 - 2k & 1 \\ 1 - 2k & 4k - 2 & 0 \\ -4 - 2k & 4 & 0 \end{vmatrix} = 0$.
2. Expanding along Column 3 gives $4(1 - 2k) - (4k - 2)(-4 - 2k) = 0$.
3. Simplifying leads to $2k^2 + k - 1 = 0 \implies (2k - 1)(k + 1) = 0$, giving $k = \frac{1}{2}$ or $k = -1$.
