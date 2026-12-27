---
deckId: "jee-mathematics-three-dimensional-geometry-plane-properties-distance-angle-and-bisectors-deck-01"
lessonId: "jee-mathematics-three-dimensional-geometry-plane-properties-distance-angle-and-bisectors"
title: "Plane Properties, Distance, Angle, and Bisectors Deck 1"
subject: "Mathematics"
chapter: "Three Dimensional Geometry"
description: "Covers perpendicular distance from a point, distance from origin, parallel planes distance, angle between planes, perpendicularity, parallelism, angle bisectors, half-space position, and dividing ratios."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [planes, 3d-geometry, definition]
- **Source:** lesson-notes-sec-1
- **Asset:** assets/distance-point-plane-svg.webp

**Front:**
What physical or geometric concept does the perpendicular distance from a point $P$ to a plane represent in 3D space, and along which vector is it measured?

**Hint:**
Think about the shortest path from an external point to a flat surface and the vector orthogonal to that surface.

**Solution:**
**Answer:** It represents the shortest distance from the point to the plane, measured strictly along the direction of the normal vector $\vec{n}$ to the plane.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [planes, distance-formula, vector-form]
- **Source:** lesson-notes-sec-1

**Front:**
What is the vector form formula for the perpendicular distance $D$ of a point with position vector $\vec{a}$ from the plane given by $\vec{r} \cdot \vec{n} = d$?

**Hint:**
Consider projecting the vector joining a point on the plane to $P$ onto the unit normal vector $\hat{n}$.

**Solution:**
**Answer:** \(D = \frac{|\vec{a} \cdot \vec{n} - d|}{|\vec{n}|}\), where $\vec{n}$ is the normal vector and $d$ is the constant scalar of the plane.

---

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [planes, distance-formula, cartesian-form]
- **Source:** lesson-notes-sec-1

**Front:**
What is the Cartesian form formula for the perpendicular distance $D$ of a point $(x_1, y_1, z_1)$ from the plane $ax + by + cz + d = 0$?

**Hint:**
Substitute the point into the plane's expression and divide by the magnitude of its normal vector $(a, b, c)$.

**Solution:**
**Answer:** \(D = \frac{|ax_1 + by_1 + cz_1 + d|}{\sqrt{a^2 + b^2 + c^2}}\), where $\sqrt{a^2 + b^2 + c^2}$ is the magnitude of the normal.

---

## Card 4
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [planes, distance-formula, derivation]
- **Source:** lesson-notes-sec-1

**Front:**
How do we derive the vector perpendicular distance formula $D = \frac{|\vec{a} \cdot \vec{n} - d|}{|\vec{n}|}$ starting from a point $A(\vec{r}_0)$ on the plane $\vec{r}_0 \cdot \vec{n} = d$?

**Hint:**
Consider vector $\vec{AP} = \vec{a} - \vec{r}_0$ and take its scalar projection along the unit normal $\hat{n} = \frac{\vec{n}}{|\vec{n}|}$.

**Solution:**
**Answer:** 
1. Vector from $A$ on the plane to point $P(\vec{a})$ is $\vec{a} - \vec{r}_0$.
2. Perpendicular distance is the absolute scalar projection: \(D = |(\vec{a} - \vec{r}_0) \cdot \hat{n}| = \frac{|(\vec{a} - \vec{r}_0) \cdot \vec{n}|}{|\vec{n}|}\).
3. Expanding gives \(\frac{|\vec{a} \cdot \vec{n} - \vec{r}_0 \cdot \vec{n}|}{|\vec{n}|}\).
4. Substituting $\vec{r}_0 \cdot \vec{n} = d$ yields \(\frac{|\vec{a} \cdot \vec{n} - d|}{|\vec{n}|}\).

---

## Card 5
- **Type:** application
- **Difficulty:** easy
- **Tags:** [planes, origin-distance, special-case]
- **Source:** lesson-notes-sec-1

**Front:**
What is the simplified formula for the perpendicular distance of the origin $(0, 0, 0)$ from the plane $ax + by + cz + d = 0$?

**Hint:**
Substitute $x_1 = 0, y_1 = 0, z_1 = 0$ into the standard Cartesian point-to-plane distance formula.

**Solution:**
**Answer:** \(D_0 = \frac{|d|}{\sqrt{a^2 + b^2 + c^2}}\), representing the absolute constant term divided by the normal vector magnitude.

---

## Card 6
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [planes, parallel-planes, condition]
- **Source:** lesson-notes-sec-2

**Front:**
Why must the normal coefficients $(a, b, c)$ be identical (or proportional and scaled to be identical) before using the formula $D = \frac{|d_2 - d_1|}{\sqrt{a^2 + b^2 + c^2}}$ for the distance between two parallel planes?

**Hint:**
Think about what happens if two equations represent different scaling of normals or if the normal directions do not match.

**Solution:**
**Answer:** 
1. Parallel planes share proportional normal vectors, so their $x, y, z$ coefficients differ only by a scalar multiple $\lambda$.
2. To measure the true orthogonal gap between them, both equations must be scaled so their $a, b, c$ coefficients are exactly the same.
3. Subtracting $d_1$ and $d_2$ without scaling would mix incomparable coordinate offsets and yield an incorrect distance.

---

## Card 7
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [planes, parallel-planes, formula]
- **Source:** lesson-notes-sec-2

**Front:**
Given two parallel planes scaled to have identical normal coefficients as $ax + by + cz + d_1 = 0$ and $ax + by + cz + d_2 = 0$, what is the distance between them?

**Hint:**
Take a point on the first plane and plug it into the distance formula for the second plane.

**Solution:**
**Answer:** \(D = \frac{|d_2 - d_1|}{\sqrt{a^2 + b^2 + c^2}}\), where $d_1$ and $d_2$ are the constant terms of the identically-scaled plane equations.

---

## Card 8
- **Type:** application
- **Difficulty:** medium
- **Tags:** [planes, parallel-planes, problem-solving]
- **Source:** lesson-notes-sec-2

**Front:**
How do you find the distance between the parallel planes $2x - y + 2z + 3 = 0$ and $4x - 2y + 4z + 5 = 0$?

**Hint:**
Scale the second plane equation by dividing by $2$ so its $x, y, z$ coefficients match the first plane.

**Solution:**
**Answer:** 
1. Divide the second equation by $2$ to obtain $2x - y + 2z + \frac{5}{2} = 0$.
2. Identify $d_1 = 3$, $d_2 = \frac{5}{2}$, and $(a, b, c) = (2, -1, 2)$.
3. Compute $D = \frac{|3 - 5/2|}{\sqrt{2^2 + (-1)^2 + 2^2}} = \frac{1/2}{3} = \frac{1}{6}$ units.

---

## Card 9
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [planes, angle-between-planes, definition]
- **Source:** lesson-notes-sec-3
- **Asset:** assets/angle-between-planes-svg.webp

**Front:**
What is the geometric relationship between the dihedral angle formed by two intersecting planes and the angle between their respective normal vectors?

**Hint:**
Consider how rotating a plane affects its outward perpendicular normal vector.

**Solution:**
**Answer:** The dihedral angle between two intersecting planes is exactly equal (or supplementary) to the angle between their normal vectors $\vec{n}_1$ and $\vec{n}_2$.

---

## Card 10
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [planes, angle-between-planes, cartesian-form]
- **Source:** lesson-notes-sec-3

**Front:**
What is the Cartesian formula for the cosine of the angle $\theta$ between two planes $a_1x + b_1y + c_1z + d_1 = 0$ and $a_2x + b_2y + c_2z + d_2 = 0$?

**Hint:**
Use the dot product formula on normal vectors $\vec{n}_1 = (a_1, b_1, c_1)$ and $\vec{n}_2 = (a_2, b_2, c_2)$.

**Solution:**
**Answer:** \(\cos\theta = \frac{a_1a_2 + b_1b_2 + c_1c_2}{\sqrt{a_1^2 + b_1^2 + c_1^2}\sqrt{a_2^2 + b_2^2 + c_2^2}}\), using absolute value in the numerator for acute angle.

---

## Card 11
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [planes, perpendicular-planes, condition]
- **Source:** lesson-notes-sec-3

**Front:**
What is the condition for two planes with normal vectors $\vec{n}_1$ and $\vec{n}_2$ (or Cartesian coefficients $(a_1, b_1, c_1)$ and $(a_2, b_2, c_2)$) to be mutually perpendicular?

**Hint:**
When two planes are at $90^\circ$, what must the dot product of their normal vectors be?

**Solution:**
**Answer:** 
1. Two planes are perpendicular when the angle between their normals is $\frac{\pi}{2}$.
2. Since $\cos\left(\frac{\pi}{2}\right) = 0$, the numerator of the angle formula must vanish.
3. Condition: \(\vec{n}_1 \cdot \vec{n}_2 = 0 \iff a_1a_2 + b_1b_2 + c_1c_2 = 0\).

---

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [planes, parallel-planes, equation]
- **Source:** lesson-notes-sec-3

**Front:**
What is the general form of the equation of a plane parallel to a given plane $ax + by + cz + d = 0$, and how is the new constant determined?

**Hint:**
Parallel planes share the exact same normal vector components $(a, b, c)$ but differ only in their constant term.

**Solution:**
**Answer:** 
1. The general form is $ax + by + cz + k = 0$.
2. The unknown constant $k$ is determined by substituting the coordinates of a given point that the parallel plane passes through.

---

## Card 13
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [planes, angle-bisectors, definition]
- **Source:** lesson-notes-sec-4

**Front:**
What does an angle bisector plane between two intersecting planes represent geometrically in terms of distances?

**Hint:**
Think about the locus of all points in 3D space that maintain equal perpendicular distances from both intersecting planes.

**Solution:**
**Answer:** It represents the locus of all points $(x, y, z)$ in space whose perpendicular distances to both intersecting planes are exactly equal ($D_1 = D_2$).

---

## Card 14
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [planes, angle-bisectors, formula]
- **Source:** lesson-notes-sec-4

**Front:**
What is the general equation formula for the pair of angle bisector planes between two intersecting planes $P_1 = 0$ and $P_2 = 0$?

**Hint:**
Equate the perpendicular distance expressions from a point $(x, y, z)$ to both planes, keeping the $\pm$ sign.

**Solution:**
**Answer:** \(\frac{a_1x + b_1y + c_1z + d_1}{\sqrt{a_1^2 + b_1^2 + c_1^2}} = \pm \frac{a_2x + b_2y + c_2z + d_2}{\sqrt{a_2^2 + b_2^2 + c_2^2}}\), yielding two orthogonal bisector planes.

---

## Card 15
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [planes, angle-bisectors, common-mistakes]
- **Source:** lesson-notes-sec-4

**Front:**
What crucial preprocessing step must be performed on the constants $d_1$ and $d_2$ before using the sign of $a_1a_2 + b_1b_2 + c_1c_2$ to identify the acute vs. obtuse angle bisector?

**Hint:**
If a plane equation has a negative constant term on the left (e.g., $d < 0$), what must you do to $d$?

**Solution:**
**Answer:** 
1. You must ensure both constant terms $d_1$ and $d_2$ are positive ($d_1 > 0$ and $d_2 > 0$).
2. If any plane has $d < 0$, you must multiply the entire equation by $-1$ first. Failing to do so inverts the half-space inequalities and gives the wrong bisector.

---

## Card 16
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [planes, angle-bisectors, acute-obtuse-rules]
- **Source:** lesson-notes-sec-4

**Front:**
Assuming $d_1 > 0$ and $d_2 > 0$, how do you select between the plus ($+$) and minus ($-$) signs to find the **acute** angle bisector plane when $a_1a_2 + b_1b_2 + c_1c_2 > 0$ versus when $a_1a_2 + b_1b_2 + c_1c_2 < 0$?

**Hint:**
Recall the sign table matching dot product sign to acute bisector choice.

**Solution:**
**Answer:** 
1. If $a_1a_2 + b_1b_2 + c_1c_2 > 0$, the **minus ($-$)** sign gives the acute angle bisector.
2. If $a_1a_2 + b_1b_2 + c_1c_2 < 0$, the **plus ($+$)** sign gives the acute angle bisector.

---

## Card 17
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [planes, half-space, definition]
- **Source:** lesson-notes-sec-5

**Front:**
How does a plane $ax + by + cz + d = 0$ divide three-dimensional space, and what do the positive and negative values of $ax + by + cz + d$ signify for a point?

**Hint:**
Think of the plane as an infinite wall creating two half-spaces.

**Solution:**
**Answer:** The plane divides 3D space into two half-spaces. Points yielding positive values lie on one side of the plane, and points yielding negative values lie on the opposite side.

---

## Card 18
- **Type:** application
- **Difficulty:** medium
- **Tags:** [planes, line-segment-division, position-test]
- **Source:** lesson-notes-sec-5

**Front:**
Given two points $P$ and $Q$ and a plane $L(x, y, z) = 0$, what do identical signs ($L(P) \cdot L(Q) > 0$) versus opposite signs ($L(P) \cdot L(Q) < 0$) indicate about the line segment $PQ$ and the plane?

**Hint:**
Consider whether the segment intersects the plane or stays entirely on one side.

**Solution:**
**Answer:** 
1. **Same sign ($L(P)L(Q) > 0$):** Points $P$ and $Q$ lie on the same side of the plane; the plane divides $PQ$ **externally**.
2. **Opposite signs ($L(P)L(Q) < 0$):** Points $P$ and $Q$ lie on opposite sides of the plane; the plane intersects the segment and divides $PQ$ **internally**.

---

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [planes, visual-geometry, normal-projection]
- **Source:** lesson-notes-sec-1
- **Asset:** assets/distance-point-plane-svg.webp

**Front:**
Referring to the geometry of point-to-plane distance (as illustrated in `assets/distance-point-plane-svg.webp`), why is the distance measured along the normal vector rather than any oblique line from the point to the plane?

**Hint:**
Among all line segments connecting an external point to a flat plane, which one has the minimum length?

**Solution:**
**Answer:** The perpendicular line segment parallel to the normal vector represents the shortest Euclidean distance from the point to the plane; any oblique line segment forms a hypotenuse of a right triangle, making it strictly longer.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [planes, quiz-derived, application]
- **Source:** lesson-notes-quiz

**Front:**
What is the perpendicular distance of the point $(1, -2, 3)$ from the plane $2x - y + 2z + 4 = 0$?

**Hint:**
Use the Cartesian distance formula $D = \frac{|ax_1 + by_1 + cz_1 + d|}{\sqrt{a^2 + b^2 + c^2}}$ with $(x_1, y_1, z_1) = (1, -2, 3)$.

**Solution:**
**Answer:** 
1. Substitute point into numerator: $|2(1) - (-2) + 2(3) + 4| = |2 + 2 + 6 + 4| = 14$.
2. Compute denominator: $\sqrt{2^2 + (-1)^2 + 2^2} = \sqrt{4 + 1 + 4} = 3$.
3. Distance $D = \frac{14}{3}$ units.
