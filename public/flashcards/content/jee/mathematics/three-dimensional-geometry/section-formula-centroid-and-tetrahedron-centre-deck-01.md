---
deckId: "jee-mathematics-three-dimensional-geometry-section-formula-centroid-and-tetrahedron-centre-deck-01"
lessonId: "jee-mathematics-three-dimensional-geometry-section-formula-centroid-and-tetrahedron-centre"
title: "Section Formula, Centroid, and Tetrahedron Centre - Deck 1"
subject: "Mathematics"
chapter: "Three Dimensional Geometry"
description: "Core flashcards covering 3D section formula, internal and external division, mid-point formula, triangle centroid, and tetrahedron centre."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [section-formula, 3d-geometry, basics]
- **Source:** section-formula-centroid-and-tetrahedron-centre.md

**Front:**
What does the 3D section formula physically compute when a point $R(x, y, z)$ lies on the line segment joining $P(x_1, y_1, z_1)$ and $Q(x_2, y_2, z_2)$ in the ratio $m_1 : m_2$?

**Hint:**
Think of weighted averages where each coordinate of the endpoints is multiplied by the opposite ratio weight.

**Solution:**
**Answer:**
1. It computes the weighted average of the coordinates of points $P$ and $Q$.
2. The weight $m_1$ multiplies $Q$'s coordinates, and the weight $m_2$ multiplies $P$'s coordinates.
3. The result is the coordinates of the point $R$ dividing the segment $PQ$ in the ratio $m_1 : m_2$.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [section-formula, internal-division, coordinates]
- **Source:** section-formula-centroid-and-tetrahedron-centre.md

**Front:**
State the exact coordinate formula for a point $R(x, y, z)$ that divides the line segment joining $P(x_1, y_1, z_1)$ and $Q(x_2, y_2, z_2)$ **internally** in the ratio $m_1 : m_2$ ($m_1 + m_2 \neq 0$).

**Hint:**
Both denominators are $m_1 + m_2$, and each numerator cross-multiplies ratio with the opposite point's coordinate.

**Solution:**
**Answer:**
1. $x = \frac{m_1 x_2 + m_2 x_1}{m_1 + m_2}$
2. $y = \frac{m_1 y_2 + m_2 y_1}{m_1 + m_2}$
3. $z = \frac{m_1 z_2 + m_2 z_1}{m_1 + m_2}$
4. $R(x, y, z) = \left(\frac{m_1 x_2 + m_2 x_1}{m_1 + m_2},\ \frac{m_1 y_2 + m_2 y_1}{m_1 + m_2},\ \frac{m_1 z_2 + m_2 z_1}{m_1 + m_2}\right)$

---

## Card 3
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [section-formula, external-division, coordinates]
- **Source:** section-formula-centroid-and-tetrahedron-centre.md

**Front:**
State the exact coordinate formula for a point $R(x, y, z)$ that divides the line segment joining $P(x_1, y_1, z_1)$ and $Q(x_2, y_2, z_2)$ **externally** in the ratio $m_1 : m_2$ ($m_1 \neq m_2$).

**Hint:**
Replace $m_2$ with $-m_2$ in the internal formula, resulting in minus signs in both numerators and denominators.

**Solution:**
**Answer:**
1. $x = \frac{m_1 x_2 - m_2 x_1}{m_1 - m_2}$
2. $y = \frac{m_1 y_2 - m_2 y_1}{m_1 - m_2}$
3. $z = \frac{m_1 z_2 - m_2 z_1}{m_1 - m_2}$
4. $R(x, y, z) = \left(\frac{m_1 x_2 - m_2 x_1}{m_1 - m_2},\ \frac{m_1 y_2 - m_2 y_1}{m_1 - m_2},\ \frac{m_1 z_2 - m_2 z_1}{m_1 - m_2}\right)$

---

## Card 4
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [section-formula, similarity, proof]
- **Source:** section-formula-centroid-and-tetrahedron-centre.md

**Front:**
Outline the key geometric step used in the derivation of the section formula by dropping perpendiculars onto a coordinate plane and using similar triangles.

**Hint:**
Consider dropping perpendiculars $PL, RN, QM$ onto the $xy$-plane and drawing a parallel line to form similar triangles.

**Solution:**
**Answer:**
1. Drop perpendiculars from $P, R, Q$ onto the $xy$-plane to form parallel line segments whose feet are collinear.
2. Construct a line through $R$ parallel to the baseline connecting the feet.
3. Use AA similarity on the resulting right triangles to equate ratio of vertical lengths to ratio of hypotenuses ($PR / RQ = m_1 / m_2$).

---

## Card 5
- **Type:** application
- **Difficulty:** easy
- **Tags:** [section-formula, k-ratio, shortcut]
- **Source:** section-formula-centroid-and-tetrahedron-centre.md

**Front:**
What is the standard $k : 1$ parameterized form of the section formula for a point dividing $P(x_1, y_1, z_1)$ and $Q(x_2, y_2, z_2)$, and what does a negative value of $k$ signify?

**Hint:**
Set $m_1 = k$ and $m_2 = 1$; negative ratio implies division outside the segment endpoints.

**Solution:**
**Answer:**
1. Parameterized form: $\left(\frac{k x_2 + x_1}{k + 1},\ \frac{k y_2 + y_1}{k + 1},\ \frac{k z_2 + z_1}{k + 1}\right)$, where $k \neq -1$.
2. $k > 0$ signifies **internal** division.
3. $k < 0$ signifies **external** division in the ratio $|k| : 1$.

---

## Card 6
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [division-types, internal, external]
- **Source:** section-formula-centroid-and-tetrahedron-centre.md

**Front:**
How do you mathematically distinguish between internal and external division using the ratio $\frac{m_1}{m_2}$?

**Hint:**
Check whether the sign of the ratio is positive or negative.

**Solution:**
**Answer:**
1. If $\frac{m_1}{m_2} > 0$, the division is **internal** ($R$ lies strictly between $P$ and $Q$).
2. If $\frac{m_1}{m_2} < 0$, the division is **external** ($R$ lies on the line $PQ$ outside the segment $PQ$).

---

## Card 7
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [mid-point, formula, coordinates]
- **Source:** section-formula-centroid-and-tetrahedron-centre.md

**Front:**
State the Mid-Point Formula for two points $P(x_1, y_1, z_1)$ and $Q(x_2, y_2, z_2)$ in 3D space.

**Hint:**
Substitute $m_1 = 1$ and $m_2 = 1$ into the internal section formula.

**Solution:**
**Answer:**
1. $M(x, y, z) = \left(\frac{x_1 + x_2}{2},\ \frac{y_1 + y_2}{2},\ \frac{z_1 + z_2}{2}\right)$
2. Derived by giving equal weights ($1 : 1$) to both endpoints.

---

## Card 8
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [centroid, triangle, coordinates]
- **Source:** section-formula-centroid-and-tetrahedron-centre.md

**Front:**
State the formula for the centroid $G$ of a triangle with vertices $A(x_1, y_1, z_1)$, $B(x_2, y_2, z_2)$, and $C(x_3, y_3, z_3)$.

**Hint:**
Average the three $x$-coordinates, three $y$-coordinates, and three $z$-coordinates separately.

**Solution:**
**Answer:**
1. $G = \left(\frac{x_1 + x_2 + x_3}{3},\ \frac{y_1 + y_2 + y_3}{3},\ \frac{z_1 + z_2 + z_3}{3}\right)$
2. Represents the center of balance (intersection point of the three medians) of $\triangle ABC$.

---

## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [centroid, median, proof]
- **Source:** section-formula-centroid-and-tetrahedron-centre.md

**Front:**
Briefly explain how the triangle centroid formula is derived using the mid-point formula and the $2 : 1$ median property.

**Hint:**
Find mid-point $D$ of side $BC$, then apply the section formula to vertex $A$ and point $D$ in ratio $2 : 1$.

**Solution:**
**Answer:**
1. Find mid-point $D$ of $BC$: $D = \left(\frac{x_2 + x_3}{2}, \frac{y_2 + y_3}{2}, \frac{z_2 + z_3}{2}\right)$.
2. The centroid $G$ divides median $AD$ in the ratio $2 : 1$ from vertex $A$ to $D$.
3. Applying the section formula with $m_1 = 2, m_2 = 1$ gives $\frac{x_1 + x_2 + x_3}{3}$ for each coordinate.

---

## Card 10
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [tetrahedron, centre, coordinates]
- **Source:** section-formula-centroid-and-tetrahedron-centre.md

**Front:**
State the formula for the centre (centroid) $G$ of a tetrahedron with four non-coplanar vertices $A_1, A_2, A_3, A_4$.

**Hint:**
Analogous to the triangle centroid, but averaging over four vertices with divisor $4$.

**Solution:**
**Answer:**
1. $G = \left(\frac{x_1 + x_2 + x_3 + x_4}{4},\ \frac{y_1 + y_2 + y_3 + y_4}{4},\ \frac{z_1 + z_2 + z_3 + z_4}{4}\right)$
2. Can be written compactly as $\left(\frac{1}{4}\sum x,\ \frac{1}{4}\sum y,\ \frac{1}{4}\sum z\right)$.

---

## Card 11
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [tetrahedron, 3-to-1-ratio, proof]
- **Source:** section-formula-centroid-and-tetrahedron-centre.md

**Front:**
What ratio does the centre of a tetrahedron divide the line segment joining any vertex $A_1$ to the centroid of the opposite face $\triangle A_2 A_3 A_4$?

**Hint:**
Just as triangle median is divided $2 : 1$, tetrahedron median is divided in a $3 : 1$ ratio.

**Solution:**
**Answer:**
1. The centre $G$ divides the segment from vertex $A_1$ to the opposite face centroid $G_1$ in the ratio $3 : 1$ internally ($AG : GG_1 = 3 : 1$).
2. Applying the section formula with $m_1 = 3, m_2 = 1$ yields the 4-vertex average formula.

---

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [coordinate-planes, ratio, xy-plane]
- **Source:** section-formula-centroid-and-tetrahedron-centre.md

**Front:**
When finding the ratio in which the $xy$-plane divides the line segment joining $(x_1, y_1, z_1)$ and $(x_2, y_2, z_2)$, which coordinate of the general dividing point must be set to zero?

**Hint:**
Every point lying on the $xy$-plane has a $z$-coordinate of $0$.

**Solution:**
**Answer:**
1. The $z$-coordinate must be set to $0$.
2. Set $\frac{m_1 z_2 + m_2 z_1}{m_1 + m_2} = 0$ (or using $k : 1$, set $\frac{k z_2 + z_1}{k + 1} = 0$) and solve for the ratio.

---

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [collinearity, ratios, coordinates]
- **Source:** section-formula-centroid-and-tetrahedron-centre.md

**Front:**
How do you check whether three given points $A, B, C$ in 3D space are collinear using coordinate differences or ratios?

**Hint:**
Verify that the ratios of corresponding coordinate increments (e.g., $(B - A)$ vs $(C - B)$) are equal.

**Solution:**
**Answer:**
1. Check that $\frac{x_2 - x_1}{x_3 - x_2} = \frac{y_2 - y_1}{y_3 - y_2} = \frac{z_2 - z_1}{z_3 - z_2}$.
2. Alternatively, verify that one point divides the segment joining the other two in a real ratio ($k > 0$ or $k < 0$).

---

## Card 14
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, section-formula, weights]
- **Source:** section-formula-centroid-and-tetrahedron-centre.md

**Front:**
**Trap:** A student writes the internal section formula as $\frac{m_1 x_1 + m_2 x_2}{m_1 + m_2}$ for a ratio $m_1 : m_2$. What is the correct cross-multiplication rule for weights?

**Hint:**
$m_1$ belongs to the second point $Q$, and $m_2$ belongs to the first point $P$.

**Solution:**
**Answer:**
1. **Wrong:** Multiplying $m_1$ by $x_1$ and $m_2$ by $x_2$.
2. **Right:** $m_1$ always multiplies the coordinates of the **second** point $Q$, and $m_2$ multiplies the **first** point $P$: $\frac{m_1 x_2 + m_2 x_1}{m_1 + m_2}$.

---

## Card 15
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, negative-ratio, external]
- **Source:** section-formula-centroid-and-tetrahedron-centre.md

**Front:**
**Trap:** When solving for ratio $k : 1$ and obtaining $k = -\frac{3}{5}$, a student assumes no division exists. What is the correct geometric interpretation?

**Hint:**
A negative $k$ value indicates division outside the segment endpoints.

**Solution:**
**Answer:**
1. **Wrong:** Concluding division is impossible.
2. **Right:** A negative $k$ means the division is **external** in the ratio $|k| : 1$ (here, $3 : 5$ externally).

---

## Card 16
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, tetrahedron, origin]
- **Source:** section-formula-centroid-and-tetrahedron-centre.md

**Front:**
**Trap:** When finding the centre of tetrahedron $OABC$, a student averages only $A, B$, and $C$ and divides by $3$. What fundamental vertex was omitted?

**Hint:**
$OABC$ includes the origin $O$ as the fourth vertex.

**Solution:**
**Answer:**
1. **Wrong:** Averaging only 3 points and dividing by $3$ (treating it as a triangle).
2. **Right:** A tetrahedron has **4** vertices; $O(0, 0, 0)$ is the fourth vertex. You must sum all four vertices and divide by $4$.

---

## Card 17
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [visuals, section-formula, asset]
- **Source:** section-formula-centroid-and-tetrahedron-centre.md
- **Asset:** assets/dividing-segment.webp

**Front:**
Referring to the diagram of dividing a line segment in a given ratio, what do the endpoints and intermediate point represent?

**Hint:**
Look at points $P, Q,$ and dividing point $R$.

**Solution:**
**Answer:**
1. $P$ and $Q$ represent the initial and terminal endpoints of the line segment in 3D space.
2. $R$ represents the point of division splitting $PQ$ in ratio $m : n$ (or $m_1 : m_2$).

---

## Card 18
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [visuals, centroid, median, asset]
- **Source:** section-formula-centroid-and-tetrahedron-centre.md
- **Asset:** assets/triangle-centroid-median.webp

**Front:**
Referring to the triangle centroid diagram, what concurrent lines intersect at centroid $G$ and what is their subdivision ratio from the vertex?

**Hint:**
Medians intersecting at $G$ divide each median in a $2 : 1$ ratio.

**Solution:**
**Answer:**
1. The three **medians** of the triangle intersect concurrently at centroid $G$.
2. Each median is divided by $G$ in the ratio $2 : 1$ measured from the vertex to the opposite side's mid-point.

---

## Card 19
- **Type:** diagram
- **Difficulty:** hard
- **Tags:** [visuals, tetrahedron, asset]
- **Source:** section-formula-centroid-and-tetrahedron-centre.md
- **Asset:** assets/tetrahedron-centroid.webp

**Front:**
Referring to the tetrahedron centroid diagram, how are the lines connecting vertices to opposite faces related to the tetrahedron centre $G$?

**Hint:**
Vertex-to-face-centroid lines meet at $G$ and are divided in a $3 : 1$ ratio.

**Solution:**
**Answer:**
1. Lines drawn from each vertex to the centroid of the opposite triangular face meet concurrently at the tetrahedron centre $G$.
2. Each such segment is divided by $G$ in the ratio $3 : 1$ from the vertex.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-derived, section-formula, coordinate-plane]
- **Source:** section-formula-centroid-and-tetrahedron-centre.quiz.json

**Front:**
In what ratio does the $xy$-plane divide the line segment joining the points $P(2, 4, 5)$ and $Q(-4, 3, -2)$?

**Hint:**
Set the $z$-coordinate of the dividing point parameterized by $k : 1$ equal to $0$.

**Solution:**
**Answer:**
1. Let the ratio be $k : 1$. The $z$-coordinate of the dividing point is $\frac{-2k + 5}{k + 1}$.
2. Setting $\frac{-2k + 5}{k + 1} = 0$ gives $-2k + 5 = 0 \implies k = \frac{5}{2}$.
3. Since $k > 0$, the division is **internal** in the ratio $5 : 2$.
