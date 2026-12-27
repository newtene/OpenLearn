---
deckId: "jee-mathematics-straight-lines-distance-and-position-deck-02"
lessonId: "jee-mathematics-straight-lines-distance-and-position"
title: "Distance Between Parallel Lines and Advanced Problems"
subject: "Mathematics"
chapter: "Straight Lines"
description: "Covers the distance between parallel lines, parallelograms, fixed point theorems for perpendicular sums, and advanced JEE problems."
cardCount: 20
---

## Card 1
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [straight-lines, parallel-lines, distance]
- **Source:** distance-and-position.md

**Front:**
What is the formula for the perpendicular distance $d$ between two parallel lines $ax + by + c_1 = 0$ and $ax + by + c_2 = 0$?

**Hint:**
Ensure the $x$ and $y$ coefficients are identical before finding the difference of the constants.

**Solution:**
**Answer:** $d = \dfrac{|c_1 - c_2|}{\sqrt{a^2 + b^2}}$

---

## Card 2
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [straight-lines, parallel-lines, common-mistakes]
- **Source:** distance-and-position.md

**Front:**
What crucial prerequisite must be satisfied before applying the parallel lines distance formula $d = \frac{|c_1 - c_2|}{\sqrt{a^2 + b^2}}$?

**Hint:**
Check whether the coefficients of $x$ and $y$ in both line equations match identically.

**Solution:**
**Answer:** The coefficients of $x$ and $y$ in both equations must be made identically equal by scaling one or both equations before subtracting the constant terms $c_1$ and $c_2$.

---

## Card 3
- **Type:** application
- **Difficulty:** medium
- **Tags:** [straight-lines, parallel-lines, distance]
- **Source:** distance-and-position.md

**Front:**
Find the distance between the parallel lines $4x + 3y - 11 = 0$ and $8x + 6y + 15 = 0$.

**Hint:**
Multiply the first equation by $2$ to match the coefficients of $x$ and $y$ with the second equation.

**Solution:**
**Answer:**
1. Scale first equation by $2$: $8x + 6y - 22 = 0$.
2. Second equation: $8x + 6y + 15 = 0$.
3. Distance $d = \frac{|-22 - 15|}{\sqrt{8^2 + 6^2}} = \frac{37}{10}$.

---

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [straight-lines, parallelogram, area]
- **Source:** distance-and-position.md

**Front:**
What is the formula for the area of a parallelogram given the perpendicular distances $p_1, p_2$ between its opposite parallel sides and the angle $\theta$ between adjacent sides?

**Hint:**
Relate side lengths to heights using right-triangle trigonometry ($\sin\theta$).

**Solution:**
**Answer:** $\text{Area} = \dfrac{p_1 p_2}{\sin\theta}$

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [straight-lines, parallelogram, area]
- **Source:** distance-and-position.md

**Front:**
What is the formula for the area of a parallelogram bounded by two pairs of parallel lines $y = m_1 x + c_1, c_2$ and $y = m_2 x + d_1, d_2$ (with $m_1 \neq m_2$)?

**Hint:**
Express altitudes and slope difference in terms of intercept differences.

**Solution:**
**Answer:** $\text{Area} = \left|\dfrac{(c_1 - c_2)(d_1 - d_2)}{m_1 - m_2}\right|$

---

## Card 6
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [straight-lines, parallel-lines, distance-derivation]
- **Source:** distance-and-position.md

**Front:**
Outline the derivation of the distance formula between two parallel lines $ax + by + c_1 = 0$ and $ax + by + c_2 = 0$.

**Hint:**
Pick an arbitrary point $(x_1, y_1)$ on the first line and compute its perpendicular distance to the second line.

**Solution:**
**Answer:**
1. Let $(x_1, y_1)$ lie on $ax + by + c_1 = 0$, so $ax_1 + by_1 = -c_1$.
2. Compute perpendicular distance to $ax + by + c_2 = 0$: $d = \frac{|ax_1 + by_1 + c_2|}{\sqrt{a^2 + b^2}}$.
3. Substitute $-c_1$ for $ax_1 + by_1$ to get $d = \frac{|c_2 - c_1|}{\sqrt{a^2 + b^2}}$.

---

## Card 7
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [straight-lines, fixed-point, perpendicular-sum]
- **Source:** distance-and-position.md

**Front:**
If the algebraic sum of perpendiculars from $n$ points $(x_i, y_i)$ to a variable line $ax + by + c = 0$ is zero, prove that the line passes through the centroid of the points.

**Hint:**
Sum the signed distances to zero, factor out $a, b, c$, and divide by $n$.

**Solution:**
**Answer:**
1. Sum of signed perpendiculars equals zero: $\sum \frac{ax_i + by_i + c}{\sqrt{a^2 + b^2}} = 0$.
2. Simplify to $a\sum x_i + b\sum y_i + cn = 0$.
3. Divide by $n$ to get $a\left(\frac{\sum x_i}{n}\right) + b\left(\frac{\sum y_i}{n}\right) + c = 0$, showing the line passes through centroid $\left(\frac{\sum x_i}{n}, \frac{\sum y_i}{n}\right)$.

---

## Card 8
- **Type:** application
- **Difficulty:** hard
- **Tags:** [straight-lines, squares, geometry]
- **Source:** distance-and-position.md

**Front:**
Three lines $x + 2y + 3 = 0$, $x + 2y - 7 = 0$, and $2x - y - 4 = 0$ form three sides of two squares. What is the side length of these squares?

**Hint:**
Find the distance between the two parallel lines $x + 2y + 3 = 0$ and $x + 2y - 7 = 0$.

**Solution:**
**Answer:**
1. The two parallel lines form opposite sides of the squares.
2. Distance $d = \frac{|3 - (-7)|}{\sqrt{1^2 + 2^2}} = \frac{10}{\sqrt{5}} = 2\sqrt{5}$.
3. Thus, the side length is $2\sqrt{5}$.

---

## Card 9
- **Type:** application
- **Difficulty:** hard
- **Tags:** [straight-lines, squares, geometry]
- **Source:** distance-and-position.md

**Front:**
Continuing from the previous card, what are the equations of the fourth (remaining) sides of the two squares formed by $x + 2y + 3 = 0$, $x + 2y - 7 = 0$, and $2x - y - 4 = 0$?

**Hint:**
The fourth side is parallel to $2x - y - 4 = 0$ and located at a distance equal to the side length $2\sqrt{5}$.

**Solution:**
**Answer:**
1. Let the fourth side be $2x - y + k = 0$.
2. Distance from $2x - y - 4 = 0$ is $\frac{|k + 4|}{\sqrt{5}} = 2\sqrt{5} \implies |k + 4| = 10$.
3. Solving gives $k = 6$ or $k = -14$, yielding $2x - y + 6 = 0$ and $2x - y - 14 = 0$.

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [straight-lines, existence-of-line]
- **Source:** distance-and-position.md

**Front:**
Why does no line passing through $(4, -5)$ have a perpendicular distance of $12$ from the point $(-2, 3)$?

**Hint:**
Compare the Euclidean distance between $(4, -5)$ and $(-2, 3)$ with the requested perpendicular distance of $12$.

**Solution:**
**Answer:**
1. The distance between $(4, -5)$ and $(-2, 3)$ is $\sqrt{(4 - (-2))^2 + (-5 - 3)^2} = \sqrt{36 + 64} = 10$.
2. The perpendicular distance from a point to any line passing through another point can never exceed the distance between the two points ($10 < 12$), so no such line exists.

---

## Card 11
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [straight-lines, distance-formulas]
- **Source:** distance-and-position.md

**Front:**
Compare the distance between two parallel lines with the perpendicular distance from a point to a line in terms of their formula structures.

**Hint:**
Both denominators involve $\sqrt{a^2 + b^2}$, but numerators differ in what constants are subtracted.

**Solution:**
**Answer:** Both formulas share the normal vector magnitude denominator $\sqrt{a^2 + b^2}$. The point-to-line formula numerator uses the point coordinates substituted into the linear expression $|ax_1 + by_1 + c|$, whereas the parallel lines formula numerator uses the difference between their constant terms $|c_1 - c_2|$.

---

## Card 12
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [straight-lines, algebraic-sum, geometric-locus]
- **Source:** distance-and-position.md

**Front:**
Compare the algebraic sum of perpendiculars being zero versus the arithmetic sum of absolute perpendicular distances being zero for a set of points and a line.

**Hint:**
Consider whether signed distances can cancel out versus absolute distances all being non-negative.

**Solution:**
**Answer:** An algebraic sum of perpendiculars can equal zero because positive and negative signed distances can cancel each other out, forcing the line to pass through the centroid of the points. An absolute sum of distances equals zero if and only if every single point already lies directly on the line.

---

## Card 13
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [straight-lines, vertical-lines, common-mistakes]
- **Source:** distance-and-position.md

**Front:**
What is the trap when testing the existence of lines through a point with a given perpendicular distance using slope parameter $m$?

**Hint:**
Consider what happens to slope-intercept or point-slope forms when the line is vertical.

**Solution:**
**Answer:** Using a point-slope form $y - y_1 = m(x - x_1)$ assumes the line is non-vertical, completely missing any potential vertical line solution $x = x_1$ which must be tested separately.

---

## Card 14
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [straight-lines, parallel-lines, common-mistakes]
- **Source:** distance-and-position.md

**Front:**
What error occurs if you compute the distance between $3x + 4y - 5 = 0$ and $3x + 4y + 15 = 0$ by taking $|-5 - 15|$ without checking anything else, vs. if the equations were $3x + 4y - 5 = 0$ and $6x + 8y + 15 = 0$?

**Hint:**
Check whether scaling is required for the second case.

**Solution:**
**Answer:** In the first case, coefficients already match so $|-5 - 15| / 5 = 4$ is correct. In the second case, coefficients do not match initially; failing to scale the first equation by $2$ would result in an entirely wrong numerator.

---

## Card 15
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [straight-lines, parallelogram, geometry-visualization]
- **Source:** distance-and-position.md

**Front:**
Describe how the perpendicular heights $p_1$ and $p_2$ between opposite sides of a parallelogram relate to its base and adjacent side during area calculations.

**Hint:**
Visualize two pairs of parallel lines intersecting at four vertices forming an oblique grid.

**Solution:**
**Answer:** Height $p_1$ is the perpendicular distance between one pair of parallel sides (acting as altitude to base $b$), and $p_2$ is the perpendicular distance between the other pair of parallel sides. The area is given by $\frac{p_1 p_2}{\sin\theta}$, where $\theta$ is the interior angle between adjacent sides.

---

## Card 16
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [straight-lines, self-test]
- **Source:** distance-and-position.quiz.json

**Front:**
What is the distance between the parallel lines $4x + 3y - 11 = 0$ and $8x + 6y + 15 = 0$?

**Hint:**
Scale the first equation by $2$ and apply the parallel lines distance formula.

**Solution:**
**Answer:**
1. Scale first equation: $8x + 6y - 22 = 0$.
2. $d = \frac{|-22 - 15|}{\sqrt{8^2 + 6^2}} = \frac{37}{10}$.

---

## Card 17
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [straight-lines, self-test]
- **Source:** distance-and-position.quiz.json

**Front:**
If the algebraic sum of the perpendiculars from $(1, 2)$, $(3, 4)$, and $(5, 0)$ to a variable line $ax + by + c = 0$ is zero, what fixed point does the line always pass through?

**Hint:**
Sum the $x$-coordinates and $y$-coordinates and divide by $3$ to find the centroid.

**Solution:**
**Answer:**
1. Sum of $x$-coords: $1 + 3 + 5 = 9$. Sum of $y$-coords: $2 + 4 + 0 = 6$.
2. Centroid coordinates: $\left(\frac{9}{3}, \frac{6}{3}\right) = (3, 2)$.
3. The line always passes through $(3, 2)$.

---

## Card 18
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [straight-lines, self-test]
- **Source:** distance-and-position.quiz.json

**Front:**
Three lines $x + 2y + 3 = 0$, $x + 2y - 7 = 0$, and $2x - y - 4 = 0$ form three sides of two squares. What are the equations of the fourth sides?

**Hint:**
Side length is $2\sqrt{5}$; fourth side is parallel to $2x - y - 4 = 0$ at distance $2\sqrt{5}$.

**Solution:**
**Answer:**
1. Side length $d = \frac{|3 - (-7)|}{\sqrt{5}} = 2\sqrt{5}$.
2. Parallel line form: $2x - y + k = 0$.
3. $\frac{|k + 4|}{\sqrt{5}} = 2\sqrt{5} \implies k = 6$ or $k = -14$, giving $2x - y + 6 = 0$ and $2x - y - 14 = 0$.

---

## Card 19
- **Type:** application
- **Difficulty:** medium
- **Tags:** [straight-lines, parallel-lines]
- **Source:** distance-and-position.md

**Front:**
Find the value of $k$ if the distance between the parallel lines $3x - 4y + 7 = 0$ and $3x - 4y + k = 0$ is $4$ units.

**Hint:**
Use the parallel lines distance formula with $a = 3, b = -4$ and equate to $4$.

**Solution:**
**Answer:**
1. $d = \frac{|7 - k|}{\sqrt{3^2 + (-4)^2}} = \frac{|7 - k|}{5} = 4 \implies |7 - k| = 20$.
2. $7 - k = 20 \implies k = -13$, or $7 - k = -20 \implies k = 27$.

---

## Card 20
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [straight-lines, parallel-lines]
- **Source:** distance-and-position.md

**Front:**
Why do two straight lines with different slopes never qualify for the parallel lines distance formula?

**Hint:**
Consider whether lines with different slopes maintain a constant perpendicular gap or intersect.

**Solution:**
**Answer:** Lines with different slopes intersect at a unique point in the plane, so their perpendicular distance is not constant and the parallel lines distance formula does not apply.
