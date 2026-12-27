---
deckId: "jee-mathematics-vector-algebra-vector-cross-product-area-and-shortest-distance-deck-03"
lessonId: "jee-mathematics-vector-algebra-vector-cross-product-area-and-shortest-distance"
title: "Shortest Distance Between Skew Lines and Parallel Lines in 3D"
subject: "Mathematics"
chapter: "Vector Algebra"
description: "Covers vector equations of lines, conditions for intersecting and skew lines, and formulas for shortest distance between skew and parallel lines."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [skew-lines, 3d-geometry, definition]
- **Source:** public/openlearn/content/jee/mathematics/vector-algebra/vector-cross-product-area-and-shortest-distance.md

**Front:**
What are skew lines in three-dimensional space, and how do they differ from intersecting or parallel lines?

**Hint:**
They do not lie in the same plane and never intersect.

**Solution:**
**Answer:**
1. **Skew lines:** Two lines in 3D space that are neither parallel nor intersecting.
2. **Difference:** Unlike parallel lines, they do not share a common plane direction; unlike intersecting lines, they have no common point.

## Card 2
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [shortest-distance, skew-lines, formula]
- **Source:** public/openlearn/content/jee/mathematics/vector-algebra/vector-cross-product-area-and-shortest-distance.md

**Front:**
State the vector formula for the shortest distance $d$ between two skew lines given by equations $\vec{r} = \vec{a}_1 + \lambda\vec{b}_1$ and $\vec{r} = \vec{a}_2 + \mu\vec{b}_2$.

**Hint:**
It involves the scalar projection of the vector joining the base points onto the common normal vector ($\vec{b}_1 \times \vec{b}_2$).

**Solution:**
**Answer:**
1. The shortest distance between skew lines is given by:
$$
d = \left| \frac{(\vec{a}_2 - \vec{a}_1) \cdot (\vec{b}_1 \times \vec{b}_2)}{|\vec{b}_1 \times \vec{b}_2|} \right|
$$

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [parallel-lines, shortest-distance, formula]
- **Source:** public/openlearn/content/jee/mathematics/vector-algebra/vector-cross-product-area-and-shortest-distance.md

**Front:**
What is the formula for the shortest distance between two parallel lines $\vec{r} = \vec{a}_1 + \lambda\vec{b}$ and $\vec{r} = \vec{a}_2 + \mu\vec{b}$ sharing the same direction vector $\vec{b}$?

**Hint:**
The cross product of the direction vector with the difference of position vectors divided by the magnitude of the direction vector.

**Solution:**
**Answer:**
1. For two parallel lines with common direction $\vec{b}$:
$$
d = \frac{|(\vec{a}_2 - \vec{a}_1) \times \vec{b}|}{|\vec{b}|}
$$

## Card 4
- **Type:** application
- **Difficulty:** medium
- **Tags:** [skew-lines-distance, example, calculation]
- **Source:** public/openlearn/content/jee/mathematics/vector-algebra/vector-cross-product-area-and-shortest-distance.md

**Front:**
Find the shortest distance between the lines $\vec{r} = (4\hat{i} - \hat{j}) + \lambda(\hat{i} + 2\hat{j} - 3\hat{k})$ and $\vec{r} = (\hat{i} - \hat{j} + 2\hat{k}) + \mu(2\hat{i} + 4\hat{j} - 5\hat{k})$.

**Hint:**
Check if the lines are skew or parallel first by examining their direction vectors.

**Solution:**
**Answer:**
1. Here $\vec{a}_1 = 4\hat{i} - \hat{j}$, $\vec{a}_2 = \hat{i} - \hat{j} + 2\hat{k}$, so $\vec{a}_2 - \vec{a}_1 = -3\hat{i} + 2\hat{k}$.
2. Direction vectors are $\vec{b}_1 = \hat{i} + 2\hat{j} - 3\hat{k}$ and $\vec{b}_2 = 2\hat{i} + 4\hat{j} - 5\hat{k}$.
3. Compute $\vec{b}_1 \times \vec{b}_2 = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ 1 & 2 & -3 \\ 2 & 4 & -5 \end{vmatrix} = 2\hat{i} - \hat{j}$.
4. Distance $d = \left| \frac{(-3\hat{i} + 2\hat{k}) \cdot (2\hat{i} - \hat{j})}{|2\hat{i} - \hat{j}|} \right| = \left| \frac{-6}{\sqrt{5}} \right| = \frac{6}{\sqrt{5}}$.

## Card 5
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [skew-distance-derivation, vector-geometry]
- **Source:** public/openlearn/content/jee/mathematics/vector-algebra/vector-cross-product-area-and-shortest-distance.md

**Front:**
Outline the geometric derivation of the shortest distance formula between two skew lines using projection along the common perpendicular.

**Hint:**
The shortest distance is the length of the projection of $\vec{a}_2 - \vec{a}_1$ onto the unit normal vector $\frac{\vec{b}_1 \times \vec{b}_2}{|\vec{b}_1 \times \vec{b}_2|}$.

**Solution:**
**Answer:**
1. Let points on lines be $A_1(\vec{a}_1)$ and $A_2(\vec{a}_2)$. The vector joining them is $\vec{a}_2 - \vec{a}_1$.
2. The common perpendicular to both direction vectors $\vec{b}_1$ and $\vec{b}_2$ is $\vec{b}_1 \times \vec{b}_2$.
3. The shortest distance is the scalar projection of $\vec{a}_2 - \vec{a}_1$ onto the unit normal vector:
$$
d = \left| (\vec{a}_2 - \vec{a}_1) \cdot \frac{\vec{b}_1 \times \vec{b}_2}{|\vec{b}_1 \times \vec{b}_2|} \right| = \left| \frac{(\vec{a}_2 - \vec{a}_1) \cdot (\vec{b}_1 \times \vec{b}_2)}{|\vec{b}_1 \times \vec{b}_2|} \right|
$$

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [intersecting-lines-condition, coplanar, formula]
- **Source:** public/openlearn/content/jee/mathematics/vector-algebra/vector-cross-product-area-and-shortest-distance.md

**Front:**
What is the necessary and sufficient condition for two lines $\vec{r} = \vec{a}_1 + \lambda\vec{b}_1$ and $\vec{r} = \vec{a}_2 + \mu\vec{b}_2$ to intersect (i.e., be coplanar)?

**Hint:**
The shortest distance between them must be zero, meaning the scalar triple product vanishes.

**Solution:**
**Answer:**
1. Two lines intersect if and only if their shortest distance is zero:
$$
(\vec{a}_2 - \vec{a}_1) \cdot (\vec{b}_1 \times \vec{b}_2) = 0
$$
2. In determinant form, the box product $[\vec{a}_2 - \vec{a}_1, \vec{b}_1, \vec{b}_2] = 0$.

## Card 7
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [skew-vs-parallel-distance, comparison]
- **Source:** public/openlearn/content/jee/mathematics/vector-algebra/vector-cross-product-area-and-shortest-distance.md

**Front:**
Compare the shortest distance formulas for skew lines versus parallel lines in 3D space.

**Hint:**
Skew lines use a scalar triple product divided by a cross product magnitude; parallel lines use a cross product magnitude divided by a vector magnitude.

**Solution:**
**Answer:**
1. **Skew lines:** $d = \frac{|(\vec{a}_2 - \vec{a}_1) \cdot (\vec{b}_1 \times \vec{b}_2)|}{|\vec{b}_1 \times \vec{b}_2|}$ (requires two distinct direction vectors $\vec{b}_1, \vec{b}_2$).
2. **Parallel lines:** $d = \frac{|(\vec{a}_2 - \vec{a}_1) \times \vec{b}|}{|\vec{b}|}$ (requires a single common direction vector $\vec{b}$).

## Card 8
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [parallel-lines-formula-trap, vector-geometry]
- **Source:** public/openlearn/content/jee/mathematics/vector-algebra/vector-cross-product-area-and-shortest-distance.md

**Front:**
What is the common error when applying the skew lines distance formula to parallel lines?

**Hint:**
If lines are parallel, what happens to $\vec{b}_1 \times \vec{b}_2$?

**Solution:**
**Answer:**
1. **Trap:** Using the skew formula $d = \frac{(\vec{a}_2 - \vec{a}_1) \cdot (\vec{b}_1 \times \vec{b}_2)}{|\vec{b}_1 \times \vec{b}_2|}$ when $\vec{b}_1$ and $\vec{b}_2$ are parallel.
2. **Consequence:** Since $\vec{b}_1 \times \vec{b}_2 = \vec{0}$, the denominator becomes zero, causing division by zero. Parallel lines require the cross product formula with $\vec{b}$.

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [cartesian-skew-lines, shortest-distance]
- **Source:** public/openlearn/content/jee/mathematics/vector-algebra/vector-cross-product-area-and-shortest-distance.md

**Front:**
How do you compute the shortest distance between two lines given in Cartesian form: $\frac{x - x_1}{l_1} = \frac{y - y_1}{m_1} = \frac{z - z_1}{n_1}$ and $\frac{x - x_2}{l_2} = \frac{y - y_2}{m_2} = \frac{z - z_2}{n_2}$?

**Hint:**
Convert Cartesian direction ratios and point coordinates into vector equivalents $\vec{a}_1, \vec{a}_2, \vec{b}_1, \vec{b}_2$.

**Solution:**
**Answer:**
1. Express points as $\vec{a}_1 = x_1\hat{i} + y_1\hat{j} + z_1\hat{k}$, $\vec{a}_2 = x_2\hat{i} + y_2\hat{j} + z_2\hat{k}$ and direction vectors as $\vec{b}_1 = l_1\hat{i} + m_1\hat{j} + n_1\hat{k}$, $\vec{b}_2 = l_2\hat{i} + m_2\hat{j} + n_2\hat{k}$.
2. Apply the determinant formula for skew lines:
$$
d = \frac{\begin{vmatrix} x_2 - x_1 & y_2 - y_1 & z_2 - z_1 \\ l_1 & m_1 & n_1 \\ l_2 & m_2 & n_2 \end{vmatrix}}{\sqrt{(m_1 n_2 - m_2 n_1)^2 + (n_1 l_2 - n_2 l_1)^2 + (l_1 m_2 - l_2 m_1)^2}}
$$

## Card 10
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [parallel-distance-derivation, vector-geometry]
- **Source:** public/openlearn/content/jee/mathematics/vector-algebra/vector-cross-product-area-and-shortest-distance.md

**Front:**
Derive the formula for the shortest distance between two parallel lines $\vec{r} = \vec{a}_1 + \lambda\vec{b}$ and $\vec{r} = \vec{a}_2 + \mu\vec{b}$ using the area of a parallelogram formed by $\vec{a}_2 - \vec{a}_1$ and $\vec{b}$.

**Hint:**
Consider the triangle or parallelogram formed by the displacement vector and the direction vector.

**Solution:**
**Answer:**
1. The distance $d$ is the height of the parallelogram formed by vectors $\vec{a}_2 - \vec{a}_1$ and $\vec{b}$ with base $|\vec{b}|$.
2. Area of parallelogram $= |(\vec{a}_2 - \vec{a}_1) \times \vec{b}|$.
3. Since $\text{Area} = \text{base} \times \text{height} = |\vec{b}| d$, we get $d = \frac{|(\vec{a}_2 - \vec{a}_1) \times \vec{b}|}{|\vec{b}|}$.

## Card 11
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [line-equation, vector-form, definition]
- **Source:** public/openlearn/content/jee/mathematics/vector-algebra/vector-cross-product-area-and-shortest-distance.md

**Front:**
What does each term represent in the vector equation of a straight line in space: $\vec{r} = \vec{a} + \lambda\vec{b}$?

**Hint:**
Position vector of a fixed point on the line versus direction vector.

**Solution:**
**Answer:**
1. $\vec{r}$: Position vector of an arbitrary point on the line.
2. $\vec{a}$: Position vector of a known, fixed point through which the line passes.
3. $\vec{b}$: Direction vector parallel to the line.
4. $\lambda$: Real scalar parameter ($\lambda \in \mathbb{R}$).

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [parallel-lines-distance, example]
- **Source:** public/openlearn/content/jee/mathematics/vector-algebra/vector-cross-product-area-and-shortest-distance.md

**Front:**
Find the shortest distance between the parallel lines $\vec{r} = (\hat{i} + \hat{j}) + \lambda(2\hat{i} - \hat{j} + 2\hat{k})$ and $\vec{r} = (2\hat{i} + \hat{j} + \hat{k}) + \mu(2\hat{i} - \hat{j} + 2\hat{k})$.

**Hint:**
Identify $\vec{a}_1, \vec{a}_2$, and $\vec{b}$, then compute $\vec{a}_2 - \vec{a}_1$ and its cross product with $\vec{b}$.

**Solution:**
**Answer:**
1. $\vec{a}_1 = \hat{i} + \hat{j}$, $\vec{a}_2 = 2\hat{i} + \hat{j} + \hat{k}$, so $\vec{a}_2 - \vec{a}_1 = \hat{i} + \hat{k}$.
2. Direction vector $\vec{b} = 2\hat{i} - \hat{j} + 2\hat{k}$.
3. Compute $(\vec{a}_2 - \vec{a}_1) \times \vec{b} = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ 1 & 0 & 1 \\ 2 & -1 & 2 \end{vmatrix} = \hat{i}(0 - (-1)) - \hat{j}(2 - 2) + \hat{k}(-1 - 0) = \hat{i} - \hat{k}$.
4. Magnitude of cross product is $\sqrt{1^2 + (-1)^2} = \sqrt{2}$. Magnitude of $\vec{b}$ is $\sqrt{2^2 + (-1)^2 + 2^2} = 3$.
5. Distance $d = \frac{\sqrt{2}}{3}$.

## Card 13
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [intersecting-lines, distance-zero, trap]
- **Source:** public/openlearn/content/jee/mathematics/vector-algebra/vector-cross-product-area-and-shortest-distance.md

**Front:**
If two lines intersect, what value does the shortest distance formula yield, and what does it imply about the scalar triple product?

**Hint:**
Intersecting lines share a common point of intersection.

**Solution:**
**Answer:**
1. The shortest distance is $d = 0$.
2. This implies the scalar triple product $(\vec{a}_2 - \vec{a}_1) \cdot (\vec{b}_1 \times \vec{b}_2) = 0$, meaning the lines are coplanar and intersect or coincide.

## Card 14
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [shortest-distance-vector, line-segment, formula]
- **Source:** public/openlearn/content/jee/mathematics/vector-algebra/vector-cross-product-area-and-shortest-distance.md

**Front:**
How can you find the vector equation or endpoints of the actual line segment representing the shortest distance between two skew lines?

**Hint:**
The shortest distance vector is parallel to $\vec{b}_1 \times \vec{b}_2$ and connects points on both lines.

**Solution:**
**Answer:**
1. Let points on the two lines be $P_1 = \vec{a}_1 + \lambda\vec{b}_1$ and $P_2 = \vec{a}_2 + \mu\vec{b}_2$.
2. The vector $\vec{P_1 P_2}$ must be perpendicular to both $\vec{b}_1$ and $\vec{b}_2$, so $\vec{P_1 P_2} \cdot \vec{b}_1 = 0$ and $\vec{P_1 P_2} \cdot \vec{b}_2 = 0$.
3. Solving these two linear equations for $\lambda$ and $\mu$ yields the foot of the shortest distance segment.

## Card 15
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [skew-lines-vs-planes, shortest-distance, comparison]
- **Source:** public/openlearn/content/jee/mathematics/vector-algebra/vector-cross-product-area-and-shortest-distance.md

**Front:**
Compare finding the distance between two skew lines versus finding the distance between a line and a parallel plane containing the other line.

**Hint:**
Parallel planes share a normal vector derived from the cross product of the two line direction vectors.

**Solution:**
**Answer:**
1. **Skew lines shortest distance:** $d = \left|\frac{(\vec{a}_2 - \vec{a}_1) \cdot (\vec{b}_1 \times \vec{b}_2)}{|\vec{b}_1 \times \vec{b}_2|}\right|$, measuring the perpendicular separation between non-coplanar lines.
2. **Line to parallel plane distance:** The plane containing one line with normal $\vec{b}_1 \times \vec{b}_2$ yields the exact same distance formula to any point on the second line.

## Card 16
- **Type:** application
- **Difficulty:** medium
- **Tags:** [line-coplanarity-check, example]
- **Source:** public/openlearn/content/jee/mathematics/vector-algebra/vector-cross-product-area-and-shortest-distance.md

**Front:**
Determine whether the lines $\frac{x-1}{2} = \frac{y-2}{3} = \frac{z-3}{4}$ and $\frac{x-4}{5} = \frac{y-1}{2} = \frac{z}{1}$ intersect.

**Hint:**
Compute the determinant of the vector difference and direction vectors.

**Solution:**
**Answer:**
1. Points: $\vec{a}_1 = (1, 2, 3)$, $\vec{a}_2 = (4, 1, 0) \implies \vec{a}_2 - \vec{a}_1 = (3, -1, -3)$.
2. Directions: $\vec{b}_1 = (2, 3, 4)$, $\vec{b}_2 = (5, 2, 1)$.
3. Compute determinant:
$$
\begin{vmatrix} 3 & -1 & -3 \\ 2 & 3 & 4 \\ 5 & 2 & 1 \end{vmatrix} = 3(3 - 8) - (-1)(2 - 20) - 3(4 - 15) = 3(-5) + 1(-18) - 3(-11) = -15 - 18 + 33 = 0
$$
4. Since the determinant is zero, the lines intersect (coplanar).

## Card 17
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [skew-distance-vector-derivation]
- **Source:** public/openlearn/content/jee/mathematics/vector-algebra/vector-cross-product-area-and-shortest-distance.md

**Front:**
Derive why the numerator of the skew lines shortest distance formula is the scalar triple product $(\vec{a}_2 - \vec{a}_1) \cdot (\vec{b}_1 \times \vec{b}_2)$.

**Hint:**
Consider the volume of the parallelepiped formed by $\vec{a}_2 - \vec{a}_1$, $\vec{b}_1$, and $\vec{b}_2$.

**Solution:**
**Answer:**
1. The volume $V$ of the parallelepiped formed by vectors $\vec{a}_2 - \vec{a}_1$, $\partial_1$, and $\partial_2$ is given by $|(\vec{a}_2 - \vec{a}_1) \cdot (\vec{b}_1 \times \vec{b}_2)|$.
2. The base area of this parallelepiped is $|\vec{b}_1 \times \vec{b}_2|$.
3. Since $\text{Volume} = \text{Base Area} \times \text{Height (}d\text{)}$, height $d = \frac{\text{Volume}}{\text{Base Area}} = \frac{|(\vec{a}_2 - \vec{a}_1) \cdot (\vec{b}_1 \times \vec{b}_2)|}{|\vec{b}_1 \times \vec{b}_2|}$.

## Card 18
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [direction-vectors-sign, trap]
- **Source:** public/openlearn/content/jee/mathematics/vector-algebra/vector-cross-product-area-and-shortest-distance.md

**Front:**
What happens to the shortest distance calculation if you accidentally reverse one of the direction vectors $\vec{b}_1$ to $-\vec{b}_1$? Explain why the result remains correct.

**Hint:**
Absolute value bars and cross product properties.

**Solution:**
**Answer:**
1. Reversing $\vec{b}_1$ negates both the cross product $\vec{b}_1 \times \vec{b}_2$ and the scalar triple product numerator.
2. Because absolute value bars enclose the entire fraction, the negative signs cancel out, leaving the computed shortest distance unchanged.

## Card 19
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [shortest-distance-definition, geometry]
- **Source:** public/openlearn/content/jee/mathematics/vector-algebra/vector-cross-product-area-and-shortest-distance.md

**Front:**
Define the "shortest distance" between two non-intersecting lines in 3D space in terms of line segments joining points on the two lines.

**Hint:**
It is the length of the unique line segment that is simultaneously perpendicular to both lines.

**Solution:**
**Answer:**
1. The shortest distance between two lines is the length of the unique line segment connecting a point on the first line to a point on the second line such that the segment is perpendicular to both lines.

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-practice, skew-lines, shortest-distance]
- **Source:** public/openlearn/content/jee/mathematics/vector-algebra/vector-cross-product-area-and-shortest-distance.md

**Front:**
Find the shortest distance between the lines $\vec{r} = (\hat{i} + \hat{j}) + \lambda(2\hat{i} - \hat{j} + \hat{k})$ and $\vec{r} = (2\hat{i} + \hat{j} - \hat{k}) + \mu(3\hat{i} - 2\hat{j} + 4\hat{k})$.

**Hint:**
Compute $\vec{a}_2 - \vec{a}_1$, $\vec{b}_1 \times \vec{b}_2$, and apply the skew lines distance formula.

**Solution:**
**Answer:**
1. $\vec{a}_2 - \vec{a}_1 = (\hat{i} - 2\hat{k})$.
2. $\vec{b}_1 \times \vec{b}_2 = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ 2 & -1 & 1 \\ 3 & -2 & 4 \end{vmatrix} = (-4 - (-2))\hat{i} - (8 - 3)\hat{j} + (-4 - (-3))\hat{k} = -2\hat{i} - 5\hat{j} - \hat{k}$.
3. Numerator $= |(\hat{i} - 2\hat{k}) \cdot (-2\hat{i} - 5\hat{j} - \hat{k})| = |-2 + 2| = 0$.
4. Since the numerator is zero, the shortest distance is $0$ (the lines intersect).
