---
deckId: "jee-mathematics-three-dimensional-geometry-foot-image-and-line-plane-interactions-deck-01"
lessonId: "jee-mathematics-three-dimensional-geometry-foot-image-and-line-plane-interactions"
title: "Foot, Image, and Line Plane Interactions Deck 1"
subject: "Mathematics"
chapter: "Three Dimensional Geometry"
description: "Core definitions, formulas, and derivations for foot of perpendicular, mirror image of points in planes, and line-plane interactions."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [mirror-image, plane, 3d-geometry]
- **Source:** openlearn-lesson

**Front:**
What is the geometric definition of the mirror image of a point $P(x_1, y_1, z_1)$ with respect to a plane $ax + by + cz + d = 0$?

**Hint:**
Think about the line passing through $P$ perpendicular to the mirror plane and how the perpendicular distance is distributed on both sides.

**Solution:**
**Answer:** The mirror image $Q(x_2, y_2, z_2)$ is a point lying on the normal line to the plane through $P$ such that the plane bisects the line segment $PQ$ perpendicularly at the foot of the perpendicular.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [foot-of-perpendicular, line, 3d-geometry]
- **Source:** openlearn-lesson

**Front:**
How is the foot of the perpendicular dropped from an external point $A$ onto a given straight line defined geometrically?

**Hint:**
It is the unique point on the line that forms a right angle with the segment connecting $A$ to that point.

**Solution:**
**Answer:** The foot of the perpendicular is the intersection point $P$ on the line such that the vector connecting $A$ to $P$ is orthogonal to the direction vector of the line.

---

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [coplanar-lines, skew-lines, 3d-geometry]
- **Source:** openlearn-lesson

**Front:**
What is the fundamental difference between coplanar lines and skew lines in three-dimensional space?

**Hint:**
Consider whether a single flat surface can contain both lines simultaneously.

**Solution:**
**Answer:** Coplanar lines can be enclosed within a single flat plane (they either intersect or are parallel), whereas skew lines are neither parallel nor intersecting and never lie in the same plane.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [mirror-image, plane, formula]
- **Source:** openlearn-lesson

**Front:**
If a point $P(x_1, y_1, z_1)$ has image $Q(x_2, y_2, z_2)$ across the plane $ax + by + cz + d = 0$, what are the proportional relations for the line segment $PQ$?

**Hint:**
The line $PQ$ is perpendicular to the plane, so its direction ratios match the plane's normal coefficients.

**Solution:**
**Answer:** The coordinates satisfy the symmetric proportion:
$$\frac{x_2 - x_1}{a} = \frac{y_2 - y_1}{b} = \frac{z_2 - z_1}{c} = r$$
where the midpoint of $PQ$ satisfies the plane equation.

---

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [angle-line-plane, formula]
- **Source:** openlearn-lesson

**Front:**
Write the formula for the acute angle $\theta$ between a line with direction ratios $(\ell, m, n)$ and a plane with normal $(a, b, c)$.

**Hint:**
Remember that the angle between a line and a plane is complementary to the angle between the line and the plane's normal vector.

**Solution:**
**Answer:** The acute angle $\theta$ is given by:
$$\sin\theta = \left|\frac{a\ell + bm + cn}{\sqrt{a^2 + b^2 + c^2}\sqrt{\ell^2 + m^2 + n^2}}\right|$$

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [line-in-plane, formula]
- **Source:** openlearn-lesson

**Front:**
What are the two simultaneous algebraic conditions required for the line $\frac{x - x_1}{\ell} = \frac{y - y_1}{m} = \frac{z - z_1}{n}$ to lie entirely within the plane $Ax + By + Cz + D = 0$?

**Hint:**
One condition ensures the line is parallel to the plane, and the other ensures at least one point on the line touches the plane.

**Solution:**
**Answer:** 
1. Directional orthogonality: $A\ell + Bm + Cn = 0$
2. Base point satisfaction: $Ax_1 + By_1 + Cz_1 + D = 0$

---

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [coplanarity, determinant, formula]
- **Source:** openlearn-lesson

**Front:**
What is the determinant condition for two lines passing through points $A(x_1, y_1, z_1)$ and $B(x_2, y_2, z_2)$ with direction ratios $(\ell_1, m_1, n_1)$ and $(\ell_2, m_2, n_2)$ to be coplanar?

**Hint:**
The scalar triple product of the vector joining their base points and their two direction vectors must equal zero.

**Solution:**
**Answer:** The coplanarity condition is:
$$\begin{vmatrix} x_1 - x_2 & y_1 - y_2 & z_1 - z_2 \\ \ell_1 & m_1 & n_1 \\ \ell_2 & m_2 & n_2 \end{vmatrix} = 0$$

---

## Card 8
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [plane-containing-lines, formula]
- **Source:** openlearn-lesson

**Front:**
How do you write the equation of the plane containing two intersecting lines passing through $A(x_1, y_1, z_1)$ with direction vectors $(\ell_1, m_1, n_1)$ and $(\ell_2, m_2, n_2)$?

**Hint:**
Any general point $(x, y, z)$ on the plane must form a coplanar vector with the base point and the two direction vectors.

**Solution:**
**Answer:** The plane equation is given by the determinant:
$$\begin{vmatrix} x - x_1 & y - y_1 & z - z_1 \\ \ell_1 & m_1 & n_1 \\ \ell_2 & m_2 & n_2 \end{vmatrix} = 0$$

---

## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [mirror-image, derivation]
- **Source:** openlearn-lesson

**Front:**
Outline the step-by-step derivation to find the mirror image $Q(x_2, y_2, z_2)$ of a point $P(x_1, y_1, z_1)$ in the plane $ax + by + cz + d = 0$.

**Hint:**
Write the parametric normal line, construct the midpoint $R$, and force $R$ to satisfy the plane equation.

**Solution:**
**Answer:** 
1. Write normal line through $P$: $\frac{x-x_1}{a} = \frac{y-y_1}{b} = \frac{z-z_1}{c} = r$.
2. Express general point $Q(ar+x_1, br+y_1, cr+z_1)$.
3. Form midpoint $R$ of $PQ$ and substitute into the plane equation to solve for $r$.
4. Plug $r$ back into $Q$ to get the image coordinates.

---

## Card 10
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [foot-of-perpendicular, derivation]
- **Source:** openlearn-lesson

**Front:**
Derive the expression for the parameter $r$ when dropping a perpendicular from an external point $A(\alpha, \beta, \gamma)$ onto the line $\frac{x - x_1}{\ell} = \frac{y - y_1}{m} = \frac{z - z_1}{n} = r$ (with unit direction cosines).

**Hint:**
Express the foot $P$ in terms of $r$, form the vector $AP$, and apply the dot product zero condition with the line's direction cosines.

**Solution:**
**Answer:** 
1. General point on line: $P(\ell r + x_1, mr + y_1, nr + z_1)$.
2. Vector $AP = (\ell r + x_1 - \alpha, mr + y_1 - \beta, nr + z_1 - \gamma)$.
3. Set dot product with $(\ell, m, n)$ to zero: $\ell(\ell r + x_1 - \alpha) + m(mr + y_1 - \beta) + n(nr + z_1 - \gamma) = 0$.
4. Since $\ell^2 + m^2 + n^2 = 1$, solve for $r = (\alpha - x_1)\ell + (\beta - y_1)m + (\gamma - z_1)n$.

---

## Card 11
- **Type:** application
- **Difficulty:** easy
- **Tags:** [mirror-image, worked-example]
- **Source:** openlearn-lesson

**Front:**
Find the mirror image of $P(1, 3, 4)$ in the plane $2x - y + z + 3 = 0$.

**Hint:**
Use normal direction ratios $(2, -1, 1)$, write $Q = (2r+1, -r+3, r+4)$, find midpoint $R$, and solve for $r$.

**Solution:**
**Answer:** 
1. Line equation: $\frac{x-1}{2} = \frac{y-3}{-1} = \frac{z-4}{1} = r \implies Q(2r+1, -r+3, r+4)$.
2. Midpoint $R\left(r+1, \frac{-r+6}{2}, \frac{r+8}{2}\right)$.
3. Substituting into plane gives $r = -2$.
4. Image coordinates $Q = (-3, 5, 2)$.

---

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [foot-of-perpendicular, worked-example]
- **Source:** openlearn-lesson

**Front:**
Find the foot of the perpendicular from $A(1, 1, 1)$ onto the line joining $B(5, 4, 4)$ and $C(1, 4, 6)$.

**Hint:**
Use section formula for point $M$ dividing $BC$ in ratio $\lambda:1$, then apply $AM \perp BC$.

**Solution:**
**Answer:** 
1. Direction ratios of $BC$ are $(-4, 0, 2)$.
2. Midpoint parameter $\lambda = 1$ from $(-4)(4) + 0 + 2(5\lambda+3) = 0 \implies \lambda = 1$.
3. Substituting $\lambda = 1$ yields the foot $M = (3, 4, 5)$.

---

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [perpendicular-distance, line, worked-example]
- **Source:** openlearn-lesson

**Front:**
What is the length of the perpendicular from $P(2, -3, 1)$ to the line $\frac{x + 1}{2} = \frac{y - 3}{3} = \frac{z + 2}{-1}$?

**Hint:**
Parameterize $Q$, enforce $PQ$ perpendicular to line direction $(2, 3, -1)$ to find $r$, then compute distance $PQ$.

**Solution:**
**Answer:** 
1. $Q(2r-1, 3r+3, -r-2) \implies PQ \text{ D.R.'s } (2r-3, 3r+6, -r-3)$.
2. Dot product with $(2, 3, -1)$ gives $14r + 15 = 0 \implies r = -\frac{15}{14}$.
3. Distance $PQ = \sqrt{\frac{531}{14}}$ units.

---

## Card 14
- **Type:** application
- **Difficulty:** hard
- **Tags:** [parallel-planes, line-intersection, worked-example]
- **Source:** openlearn-lesson

**Front:**
A line with direction ratios $3, 4, 5$ cuts planes $2x - 3y + 6z - 12 = 0$ and $2x - 3y + 6z + 2 = 0$ at $P$ and $Q$. Find segment length $PQ$.

**Hint:**
Find perpendicular distance $d$ between the planes, calculate $\sin\theta$ between line and plane, then use $PQ = \frac{d}{\sin\theta}$.

**Solution:**
**Answer:** 
1. Plane separation $d = \frac{|2 - (-12)|}{\sqrt{4+9+36}} = 2$.
2. $\sin\theta = \frac{24}{35\sqrt{2}}$.
3. $PQ = \frac{2}{\sin\theta} = \frac{35\sqrt{2}}{12}$.

---

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [angle-comparison, line-plane, normal]
- **Source:** openlearn-lesson

**Front:**
Compare how you calculate the angle of a line with a plane versus the angle of a line with another line. Which trigonometric ratios are used in each case?

**Hint:**
One uses the direction vector directly with dot product ($\cos$), while the other uses the plane's normal vector ($\sin$).

**Solution:**
**Answer:** 
- Line with line: Uses $\cos\theta = \frac{|\vec{b_1} \cdot \vec{b_2}|}{|\vec{b_1}||\vec{b_2}|}$ directly from direction vectors.
- Line with plane: Uses $\sin\theta = \frac{|\vec{b} \cdot \vec{n}|}{|\vec{b}||\vec{n}|}$ because the plane is represented by its normal vector $\vec{n}$, making the angle complementary.

---

## Card 16
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [parallel-perpendicular, line-plane]
- **Source:** openlearn-lesson

**Front:**
Contrast the algebraic conditions for a line to be **parallel** to a plane versus being **perpendicular** to a plane in 3D geometry.

**Hint:**
Check whether the line's direction vector is orthogonal or parallel to the plane's normal vector.

**Solution:**
**Answer:** 
- Parallel to plane: Line is perpendicular to the normal $\implies a\ell + bm + cn = 0$.
- Perpendicular to plane: Line is parallel to the normal $\implies \frac{a}{\ell} = \frac{b}{m} = \frac{c}{n}$.

---

## Card 17
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, trig-ratio, trap]
- **Source:** openlearn-lesson

**Front:**
Why is using $\cos\theta = \frac{a\ell + bm + cn}{\text{magnitudes}}$ to find the angle between a line and a plane a classic JEE trap?

**Hint:**
What vector does the plane equation coefficients $(a, b, c)$ actually represent?

**Solution:**
**Answer:** $(a, b, c)$ are the direction ratios of the plane's **normal**, not the plane itself. Using $\cos$ calculates the angle between the line and the normal, which is $\frac{\pi}{2} - \theta$. The correct formula for the line-plane angle uses $\sin\theta$.

---

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, line-in-plane, trap]
- **Source:** openlearn-lesson

**Front:**
What is the danger of concluding that a line lies inside a plane solely by checking that $A\ell + Bm + Cn = 0$?

**Hint:**
Think about a line that is strictly parallel to a wall but hovering outside it in the room.

**Solution:**
**Answer:** $A\ell + Bm + Cn = 0$ only proves the line is **parallel** to the plane. It could be a parallel line floating outside the plane. You must also verify that the base point of the line satisfies the plane equation $Ax_1 + By_1 + Cz_1 + D = 0$.

---

## Card 19
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [geometry-diagram, mirror-image, asset]
- **Asset:** assets/distance-point-plane-3d.webp
- **Source:** openlearn-lesson

**Front:**
Referring to the standard diagram for finding the mirror image of a point in a plane, what role does the foot of the perpendicular $R$ play in the calculation?

**Hint:**
Consider how $R$ relates to $P$ and its reflection $Q$ geometrically.

**Solution:**
**Answer:** The foot of the perpendicular $R$ is the midpoint of the segment $PQ$ connecting the original point $P$ and its mirror image $Q$, and it lies directly on the plane mirror.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [mcq-practice, line-plane-interaction]
- **Source:** openlearn-quiz

**Front:**
If the line $\frac{x - 1}{2} = \frac{y - 2}{3} = \frac{z - 3}{k}$ lies in the plane $2x + 4y - 2z - 4 = 0$, what is the value of $k$?

**Hint:**
Verify the base point first, then apply the orthogonality condition between the line's direction ratios and the plane's normal.

**Solution:**
**Answer:** $k = 8$. 
1. Base point $(1, 2, 3)$ satisfies $2(1) + 4(2) - 2(3) - 4 = 0$.
2. Orthogonality condition: $2(2) + 4(3) + (-2)(k) = 0 \implies 16 - 2k = 0 \implies k = 8$.
