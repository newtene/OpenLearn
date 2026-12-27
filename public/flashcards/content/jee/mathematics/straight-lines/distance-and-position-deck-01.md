---
deckId: "jee-mathematics-straight-lines-distance-and-position-deck-01"
lessonId: "jee-mathematics-straight-lines-distance-and-position"
title: "Position of Points and Perpendicular Distance"
subject: "Mathematics"
chapter: "Straight Lines"
description: "Covers the position of points relative to a line, open half-planes, perpendicular distance from a point to a line, and distance from the origin."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [straight-lines, position-of-points, half-planes]
- **Source:** distance-and-position.md

**Front:**
What geometric regions are formed in the Cartesian plane by a straight line $ax + by + c = 0$ when points do not lie on the line?

**Hint:**
Think about how linear expressions partition the 2D plane into two distinct open domains based on inequality signs.

**Solution:**
**Answer:** The line divides the Cartesian plane into two open half-planes: one where $ax + by + c > 0$ and another where $ax + by + c < 0$.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [straight-lines, position-of-points]
- **Source:** distance-and-position.md

**Front:**
What is the condition for two points $P(x_1, y_1)$ and $Q(x_2, y_2)$ to lie on the same side of a straight line $ax + by + c = 0$?

**Hint:**
Examine the signs of the linear expression evaluated at both points.

**Solution:**
**Answer:** $P$ and $Q$ lie on the same side if $ax_1 + by_1 + c$ and $ax_2 + by_2 + c$ have the same sign, which is equivalent to $(ax_1 + by_1 + c)(ax_2 + by_2 + c) > 0$.

---

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [straight-lines, position-of-points]
- **Source:** distance-and-position.md

**Front:**
What is the condition for two points $P(x_1, y_1)$ and $Q(x_2, y_2)$ to lie on opposite sides of a straight line $ax + by + c = 0$?

**Hint:**
Consider the product of the linear expression values at the two points.

**Solution:**
**Answer:** $P$ and $Q$ lie on opposite sides if the linear expression values have opposite signs, which is equivalent to $(ax_1 + by_1 + c)(ax_2 + by_2 + c) < 0$.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [straight-lines, perpendicular-distance]
- **Source:** distance-and-position.md

**Front:**
What is the formula for the perpendicular distance $p$ from a point $(x_1, y_1)$ to a straight line $ax + by + c = 0$?

**Hint:**
Recall the ratio of the evaluated linear expression to the magnitude of the normal vector $(a, b)$.

**Solution:**
**Answer:** $p = \dfrac{|ax_1 + by_1 + c|}{\sqrt{a^2 + b^2}}$

---

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [straight-lines, perpendicular-distance, origin]
- **Source:** distance-and-position.md

**Front:**
What simplifies the general perpendicular distance formula when the reference point is the origin $(0, 0)$?

**Hint:**
Substitute $x_1 = 0$ and $y_1 = 0$ into the point-to-line distance formula.

**Solution:**
**Answer:** The perpendicular distance from the origin to $ax + by + c = 0$ is $p = \dfrac{|c|}{\sqrt{a^2 + b^2}}$.

---

## Card 6
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [straight-lines, position-of-points, section-formula]
- **Source:** distance-and-position.md

**Front:**
Outline the derivation of the same-side and opposite-side condition by examining the intersection of the line $ax + by + c = 0$ with the segment joining $P(x_1, y_1)$ and $Q(x_2, y_2)$.

**Hint:**
Use the section formula for the intersection point $R$ dividing $PQ$ in ratio $\lambda : 1$ and solve for $\lambda$.

**Solution:**
**Answer:** 
1. Let $R$ divide $PQ$ in ratio $\lambda : 1$ with coordinates $\left(\frac{\lambda x_2 + x_1}{\lambda + 1}, \frac{\lambda y_2 + y_1}{\lambda + 1}\right)$.
2. Substituting $R$ into the line equation yields $\lambda = -\frac{ax_1 + by_1 + c}{ax_2 + by_2 + c}$.
3. Internal division ($\lambda > 0$, opposite sides) occurs when the expression signs are opposite; external division ($\lambda < 0$, same side) occurs when the signs are identical.

---

## Card 7
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [straight-lines, perpendicular-distance, foot-of-perpendicular]
- **Source:** distance-and-position.md

**Front:**
Summarize the key steps in deriving the perpendicular distance formula from a point $P(x_1, y_1)$ to the line $ax + by + c = 0$.

**Hint:**
Express the foot of the perpendicular $M(\alpha, \beta)$ using the normal direction $(a, b)$ and parameter $k$.

**Solution:**
**Answer:**
1. Let $M(\alpha, \beta)$ be the foot of the perpendicular, giving $\frac{\alpha - x_1}{a} = \frac{\beta - y_1}{b} = k$.
2. Substitute $\alpha = x_1 + ak$ and $\beta = y_1 + bk$ into the line equation to find $k = -\frac{ax_1 + by_1 + c}{a^2 + b^2}$.
3. Compute $PM = |k|\sqrt{a^2 + b^2}$ to obtain $\frac{|ax_1 + by_1 + c|}{\sqrt{a^2 + b^2}}$.

---

## Card 8
- **Type:** application
- **Difficulty:** easy
- **Tags:** [straight-lines, position-of-points]
- **Source:** distance-and-position.md

**Front:**
Find the range of parameter $a$ if the points $(1, 2)$ and $(3, 4)$ lie on opposite sides of the line $3x - 5y + a = 0$.

**Hint:**
Evaluate $L(1, 2)$ and $L(3, 4)$ and apply the condition $L(1, 2)L(3, 4) < 0$.

**Solution:**
**Answer:**
1. $L(1, 2) = 3(1) - 5(2) + a = a - 7$.
2. $L(3, 4) = 3(3) - 5(4) + a = a - 11$.
3. $(a - 7)(a - 11) < 0 \implies 7 < a < 11$.

---

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [straight-lines, interior-of-triangle]
- **Source:** distance-and-position.md

**Front:**
How do you verify whether a given straight line passes through the interior of a triangle with vertices $A$, $B$, and $C$?

**Hint:**
Test the linear expression at all three vertices to check for side separation.

**Solution:**
**Answer:**
1. Evaluate $L(x, y) = ax + by + c$ at vertices $A, B, C$.
2. The line passes through the triangle interior if one vertex gives a value of opposite sign to the other two vertices (i.e., one vertex is on one side, and two vertices are on the other side, with none on the line).

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [straight-lines, perpendicular-distance]
- **Source:** distance-and-position.md

**Front:**
What is the perpendicular distance from the point $(4, -5)$ to the line $3x + 4y - 10 = 0$?

**Hint:**
Substitute $x_1 = 4, y_1 = -5, a = 3, b = 4, c = -10$ into the perpendicular distance formula.

**Solution:**
**Answer:**
1. Numerator: $|3(4) + 4(-5) - 10| = |12 - 20 - 10| = |-18| = 18$.
2. Denominator: $\sqrt{3^2 + 4^2} = 5$.
3. Perpendicular distance $p = \frac{18}{5}$.

---

## Card 11
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [straight-lines, position-of-points]
- **Source:** distance-and-position.md

**Front:**
Compare what happens to the sign of $ax + by + c$ when a point $(x_1, y_1)$ crosses from one side of the line $ax + by + c = 0$ to the other.

**Hint:**
Consider continuity of linear polynomials across a boundary where the expression equals zero.

**Solution:**
**Answer:** The expression changes sign continuously when crossing the line $ax + by + c = 0$; it is strictly positive on one half-plane, zero on the line, and strictly negative on the other half-plane.

---

## Card 12
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [straight-lines, distance-formulas]
- **Source:** distance-and-position.md

**Front:**
Compare the formula for the distance between two points with the formula for the perpendicular distance from a point to a line.

**Hint:**
One measures point-to-point Euclidean separation; the other measures the shortest orthogonal drop onto a linear boundary.

**Solution:**
**Answer:** Point-to-point distance uses $\sqrt{(\Delta x)^2 + (\Delta y)^2}$ for Euclidean separation between two spatial locations, whereas point-to-line distance uses $\frac{|ax_1 + by_1 + c|}{\sqrt{a^2 + b^2}}$ to find the orthogonal drop onto a linear boundary.

---

## Card 13
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [straight-lines, common-mistakes]
- **Source:** distance-and-position.md

**Front:**
What is the trap when evaluating $(ax_1 + by_1 + c)(ax_2 + by_2 + c) \le 0$ versus strict inequality when testing points relative to a line?

**Hint:**
Consider whether a point lies strictly in a half-plane or directly on the line boundary.

**Solution:**
**Answer:** Using non-strict inequality ($\le 0$) includes points that lie *on* the line itself ($L = 0$), whereas strict inequality ($< 0$) guarantees the points lie strictly on opposite sides of the line without touching it.

---

## Card 14
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [straight-lines, common-mistakes]
- **Source:** distance-and-position.md

**Front:**
Why can a student make an error when computing the distance from a point to a line if the line equation is not in standard form?

**Hint:**
Check if constants and coefficients need normalization or sign adjustments.

**Solution:**
**Answer:** If the line equation is not in standard form $ax + by + c = 0$ or if $a^2 + b^2$ is improperly computed (such as forgetting to square negative coefficients), the denominator $\sqrt{a^2 + b^2}$ will be incorrect.

---

## Card 15
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [straight-lines, geometry-visualization]
- **Source:** distance-and-position.md

**Front:**
Describe the geometric layout of the perpendicular distance from a point $P(x_1, y_1)$ to a line $L$, including the foot of the perpendicular $M$.

**Hint:**
Visualize $PM$ forming a right angle with $L$.

**Solution:**
**Answer:** Point $P$ is located outside the line $L$. The perpendicular segment $PM$ drops orthogonally from $P$ to meet $L$ at $M$, and its length $PM = \frac{|ax_1 + by_1 + c|}{\sqrt{a^2 + b^2}}$ represents the shortest distance from $P$ to $L$.

---

## Card 16
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [straight-lines, self-test]
- **Source:** distance-and-position.quiz.json

**Front:**
If the points $(2, 1)$ and $(-1, k)$ lie on the same side of the line $3x - 2y + 1 = 0$, what condition does $k$ satisfy?

**Hint:**
Evaluate $L(2, 1)$ and require $L(-1, k)$ to have the same positive sign.

**Solution:**
**Answer:**
1. $L(2, 1) = 3(2) - 2(1) + 1 = 5 > 0$.
2. For the same side, $L(-1, k) = 3(-1) - 2k + 1 > 0$.
3. $-2k - 2 > 0 \implies k < -1$.

---

## Card 17
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [straight-lines, self-test]
- **Source:** distance-and-position.quiz.json

**Front:**
What is the perpendicular distance from the origin $(0, 0)$ to the line $5x - 12y + 26 = 0$?

**Hint:**
Apply the origin distance formula $p = \frac{|c|}{\sqrt{a^2 + b^2}}$.

**Solution:**
**Answer:**
1. $a = 5, b = -12, c = 26$.
2. $p = \frac{|26|}{\sqrt{5^2 + (-12)^2}} = \frac{26}{\sqrt{169}} = \frac{26}{13} = 2$.

---

## Card 18
- **Type:** application
- **Difficulty:** medium
- **Tags:** [straight-lines, parameter-range]
- **Source:** distance-and-position.md

**Front:**
Determine the range of $k$ such that the origin and the point $(1, 1)$ lie on opposite sides of the line $x + y - k = 0$.

**Hint:**
Substitute $(0, 0)$ and $(1, 1)$ into $x + y - k$ and set their product strictly less than zero.

**Solution:**
**Answer:**
1. Evaluate at origin: $L(0, 0) = -k$.
2. Evaluate at $(1, 1)$: $L(1, 1) = 1 + 1 - k = 2 - k$.
3. Opposite sides condition: $(-k)(2 - k) < 0 \implies k(k - 2) < 0 \implies 0 < k < 2$.

---

## Card 19
- **Type:** application
- **Difficulty:** medium
- **Tags:** [straight-lines, perpendicular-distance]
- **Source:** distance-and-position.md

**Front:**
Find the value of $k$ if the perpendicular distance from the point $(1, 2)$ to the line $12x + 5y - k = 0$ is $3$ units.

**Hint:**
Use the distance formula equated to $3$ and solve the absolute value equation for $k$.

**Solution:**
**Answer:**
1. $\frac{|12(1) + 5(2) - k|}{\sqrt{12^2 + 5^2}} = 3$.
2. $\frac{|12 + 10 - k}{13} = 3 \implies |22 - k| = 39$.
3. $22 - k = 39 \implies k = -17$, or $22 - k = -39 \implies k = 61$.

---

## Card 20
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [straight-lines, half-planes]
- **Source:** distance-and-position.md

**Front:**
What do we call the regions $ax + by + c > 0$ and $ax + by + c < 0$ formed by a line in the Cartesian plane?

**Hint:**
They represent unbounded halves of the 2D coordinate plane divided by a linear boundary.

**Solution:**
**Answer:** Open half-planes.
