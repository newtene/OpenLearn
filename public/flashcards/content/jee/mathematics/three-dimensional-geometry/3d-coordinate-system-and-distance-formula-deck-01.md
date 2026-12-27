---
deckId: "jee-mathematics-three-dimensional-geometry-3d-coordinate-system-and-distance-formula-deck-01"
lessonId: "jee-mathematics-three-dimensional-geometry-3d-coordinate-system-and-distance-formula"
title: "3D Coordinate System and Distance Formula - Deck 1"
subject: "Mathematics"
chapter: "Three Dimensional Geometry"
description: "Core flashcards covering 3D rectangular coordinate system, octants, projections, distance formula, axis distances, collinearity, and locus problems in three dimensions."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [3d-coordinates, axes, planes, cartesian-system]
- **Source:** lesson-intro
- **Asset:** assets/3d-coordinate-system.webp

**Front:**
What defines a rectangular Cartesian coordinate system in three-dimensional space, and what are the three mutually perpendicular coordinate planes called?

**Hint:**
Think about the intersection of three orthogonal planes and how they partition space around a common origin.

**Solution:**
**Answer:**
1. A rectangular Cartesian coordinate system in 3D space is formed by three mutually perpendicular lines (axes $OX$, $OY$, $OZ$) intersecting at a common point called the origin $O$.
2. The three planes containing pairs of these axes are the **$xy$-plane** ($XOY$, where $z = 0$), the **$yz$-plane** ($YOZ$, where $x = 0$), and the **$zx$-plane** ($ZOX$, where $y = 0$).

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [octants, 3d-space, sign-conventions]
- **Source:** lesson-octants

**Front:**
How many octants are formed by the intersection of the three coordinate planes in 3D space, and what distinguishes Octant I from Octant VII in terms of coordinate signs $(x, y, z)$?

**Hint:**
Each of the three coordinate planes bisects space into two halves. Consider the combinations of positive and negative signs for three coordinates.

**Solution:**
**Answer:**
1. The three mutually perpendicular coordinate planes divide 3D space into **eight** distinct regions called octants.
2. In **Octant I**, all three coordinates are positive $(+, +, +)$.
3. In **Octant VII**, all three coordinates are negative $(- , -, -)$.

---

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [distance-formula, 3d-coordinates, pythagorean-theorem]
- **Source:** lesson-distance-formula

**Front:**
State the distance formula between two points $P(x_1, y_1, z_1)$ and $Q(x_2, y_2, z_2)$ in three-dimensional space.

**Hint:**
Extend the 2D distance formula by adding the squared difference of the $z$-coordinates under the square root.

**Solution:**
**Answer:**
1. The distance $d$ between two points $P(x_1, y_1, z_1)$ and $Q(x_2, y_2, z_2)$ is given by:
$$d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}$$
2. This is derived by constructing a rectangular box with diagonal $PQ$ and applying the Pythagorean theorem twice in orthogonal directions.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [origin-distance, 3d-coordinates]
- **Source:** lesson-distance-origin

**Front:**
What is the formula for the distance of any point $P(x, y, z)$ from the origin $O(0, 0, 0)$?

**Hint:**
Substitute the origin coordinates $(0, 0, 0)$ into the general 3D distance formula.

**Solution:**
**Answer:**
1. Setting $(x_1, y_1, z_1) = (0, 0, 0)$ and $(x_2, y_2, z_2) = (x, y, z)$ in the distance formula gives:
$$OP = \sqrt{x^2 + y^2 + z^2}$$
2. This represents the length of the diagonal of the rectangular box from the origin to $P(x, y, z)$.

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [axis-distance, 3d-coordinates, perpendicular-distance]
- **Source:** lesson-distance-axes

**Front:**
What are the perpendicular distances of a point $P(x, y, z)$ from the $x$-axis, $y$-axis, and $z$-axis respectively?

**Hint:**
The foot of the perpendicular from $P(x, y, z)$ onto the $x$-axis is $(x, 0, 0)$. Use the distance formula between $P$ and this foot.

**Solution:**
**Answer:**
1. Distance from the $x$-axis: $PA = \sqrt{y^2 + z^2}$ (setting $x$-coordinate difference to zero).
2. Distance from the $y$-axis: $PB = \sqrt{z^2 + x^2}$.
3. Distance from the $z$-axis: $PC = \sqrt{x^2 + y^2}$.

---

## Card 6
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [distance-formula, geometry, proof]
- **Source:** lesson-distance-formula

**Front:**
Explain the step-by-step geometric derivation of the 3D distance formula between $A(x_1, y_1, z_1)$ and $B(x_2, y_2, z_2)$ using a rectangular box.

**Hint:**
Consider the projections of points $A$ and $B$ onto the coordinate planes and apply the Pythagorean theorem in the base plane and then vertically.

**Solution:**
**Answer:**
1. Construct a rectangular box with $AB$ as its main diagonal and edges parallel to the coordinate axes.
2. The edge lengths along the coordinate directions are $|x_2 - x_1|$, $|y_2 - y_1|$, and $|z_2 - z_1|$.
3. By the Pythagorean theorem in the base plane, the diagonal of the base is $\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$.
4. Adding the vertical height squared $(z_2 - z_1)^2$ via a second application of the Pythagorean theorem yields $AB = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}$.

---

## Card 7
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [axis-distance, derivation, 3d-geometry]
- **Source:** lesson-distance-axes

**Front:**
Derive the formula for the distance of a point $P(x, y, z)$ from the $z$-axis.

**Hint:**
Identify the coordinates of the foot of the perpendicular dropped from $P$ onto the $z$-axis, then apply the 3D distance formula.

**Solution:**
**Answer:**
1. The $z$-axis is defined by the equations $x = 0$ and $y = 0$.
2. The foot of the perpendicular from $P(x, y, z)$ onto the $z$-axis is $C(0, 0, z)$.
3. Applying the distance formula between $P(x, y, z)$ and $C(0, 0, z)$:
$$PC = \sqrt{(x - 0)^2 + (y - 0)^2 + (z - z)^2} = \sqrt{x^2 + y^2}$$

---

## Card 8
- **Type:** application
- **Difficulty:** easy
- **Tags:** [octants, sign-patterns, problem-solving]
- **Source:** lesson-example-1

**Front:**
Determine the octant in which the point $(-4, -1, -7)$ lies, and state the exact sign pattern $(x, y, z)$ for that octant.

**Hint:**
Check the signs of each coordinate: $x$ is negative, $y$ is negative, and $z$ is negative. Match this with the octant table.

**Solution:**
**Answer:**
1. The coordinates are $x = -4 < 0$, $y = -1 < 0$, and $z = -7 < 0$.
2. The sign pattern is $(- , -, -)$.
3. This corresponds to **Octant VII** ($OX'Y'Z'$).

---

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [plane-distance, projections, 3d-coordinates]
- **Source:** lesson-example-2

**Front:**
A point $P$ has coordinates $(-3, 4, -12)$. What are its perpendicular distances from the $xy$-plane, $yz$-plane, and $zx$-plane?

**Hint:**
The distance of $P(x, y, z)$ from the coordinate planes ($z=0$, $x=0$, $y=0$) is given by the absolute values of its coordinates.

**Solution:**
**Answer:**
1. Distance from the $xy$-plane ($z = 0$) is $|z| = |-12| = 12$.
2. Distance from the $yz$-plane ($x = 0$) is $|x| = |-3| = 3$.
3. Distance from the $zx$-plane ($y = 0$) is $|y| = |4| = 4$.

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [collinearity, distance-formula, triangle-inequality]
- **Source:** lesson-example-4

**Front:**
Show that the points $P(1, 2, 3)$, $Q(-1, -1, -1)$, and $R(3, 5, 7)$ are collinear using the distance formula.

**Hint:**
Compute all three pairwise distances $PQ$, $QR$, and $PR$, and verify whether the sum of the two shorter distances equals the longest distance.

**Solution:**
**Answer:**
1. $PQ = \sqrt{(-1-1)^2 + (-1-2)^2 + (-1-3)^2} = \sqrt{4 + 9 + 16} = \sqrt{29}$.
2. $QR = \sqrt{(3 - (-1))^2 + (5 - (-1))^2 + (7 - (-1))^2} = \sqrt{16 + 36 + 64} = \sqrt{116} = 2\sqrt{29}$.
3. $PR = \sqrt{(3-1)^2 + (5-2)^2 + (7-3)^2} = \sqrt{4 + 9 + 16} = \sqrt{29}$.
4. Since $PQ + PR = \sqrt{29} + \sqrt{29} = 2\sqrt{29} = QR$, the points are collinear.

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [triangle-classification, distance-formula]
- **Source:** lesson-example-5

**Front:**
If the points $A(0, 1, 2)$, $B(2, -1, 3)$, and $C(1, -3, 1)$ form a triangle, calculate the three side lengths $AB$, $BC$, and $CA$, and classify the triangle.

**Hint:**
Apply the distance formula for each pair of vertices and check for side equality and the Pythagorean relation $a^2 + b^2 = c^2$.

**Solution:**
**Answer:**
1. $AB = \sqrt{(2-0)^2 + (-1-1)^2 + (3-2)^2} = \sqrt{4 + 4 + 1} = 3$.
2. $BC = \sqrt{(1-2)^2 + (-3 - (-1))^2 + (1-3)^2} = \sqrt{1 + 4 + 4} = 3$.
3. $CA = \sqrt{(1-0)^2 + (-3-1)^2 + (1-2)^2} = \sqrt{1 + 16 + 1} = \sqrt{18} = 3\sqrt{2}$.
4. Since $AB = BC = 3$ and $AB^2 + BC^2 = 9 + 9 = 18 = CA^2$, $\triangle ABC$ is an **isosceles right-angled triangle**.

---

## Card 12
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [2d-vs-3d, coordinate-systems, distance-formula]
- **Source:** lesson-intro

**Front:**
Compare the 2D Cartesian coordinate system with the 3D Cartesian coordinate system regarding coordinate representation, bounding planes/lines, and distance formula structure.

**Hint:**
Consider the number of independent variables, the geometrical elements dividing the space, and how the distance formula extends.

**Solution:**
**Answer:**
1. **Coordinates:** 2D uses an ordered pair $(x, y)$, whereas 3D uses an ordered triple $(x, y, z)$.
2. **Dividing Elements:** 2D space is divided into 4 quadrants by 2 perpendicular lines ($x$- and $y$-axes); 3D space is divided into 8 octants by 3 mutually perpendicular planes ($xy$-, $yz$-, $zx$-planes).
3. **Distance Formula:** 2D distance is $\sqrt{(x_2-x_1)^2 + (y_2-y_1)^2}$, while 3D distance adds a third squared coordinate difference term $\sqrt{(x_2-x_1)^2 + (y_2-y_1)^2 + (z_2-z_1)^2}$.

---

## Card 13
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [axis-distance, plane-distance, misconceptions]
- **Source:** lesson-distance-axes

**Front:**
Compare how you calculate the perpendicular distance of a point $P(x, y, z)$ from a coordinate plane (e.g., $xy$-plane) versus from a coordinate axis (e.g., $z$-axis).

**Hint:**
Review the definitions of projections onto planes ($z=0$) versus projections onto axes ($x=0, y=0$).

**Solution:**
**Answer:**
1. **Distance from a Coordinate Plane ($xy$-plane, $z=0$):** Involves the perpendicular drop to the plane, yielding simply the absolute value of the missing coordinate: $|z|$.
2. **Distance from a Coordinate Axis ($z$-axis, $x=0, y=0$):** Involves the perpendicular drop to the axis, yielding the Euclidean norm of the remaining two coordinates: $\sqrt{x^2 + y^2}$.

---

## Card 14
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, 3d-coordinates, signs]
- **Source:** lesson-octants

**Front:**
A student states that a point with coordinates $(-2, 3, -4)$ lies in Octant II because $x$ is negative and $y$ is positive. What is the error in this reasoning?

**Hint:**
Check all three coordinates $(x, y, z)$, not just the first two. What sign pattern defines Octant II versus Octant VI?

**Solution:**
**Answer:**
1. **Error:** The student ignored the $z$-coordinate ($z = -4$).
2. **Correct Analysis:** Octant II requires the sign pattern $(-, +, +)$ where $z > 0$. Since the given point has $z = -4 < 0$, its full sign pattern is $(-, +, -)$.
3. Therefore, $(-2, 3, -4)$ actually lies in **Octant VI**, not Octant II.

---

## Card 15
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [axis-distance, formula-confusion, jee-trap]
- **Source:** lesson-distance-axes

**Front:**
A candidate calculates the distance of the point $P(3, -4, 12)$ from the $z$-axis as $|12|$ because $12$ is the coordinate corresponding to that axis. Explain why this is incorrect and provide the correct calculation.

**Hint:**
The distance from an axis involves the square root of the sum of squares of the *other two* coordinates, not the coordinate on the axis itself.

**Solution:**
**Answer:**
1. **Error:** Confusing the distance from the $z$-axis with the distance from the $xy$-plane (which is $|z| = 12$).
2. **Correct Calculation:** The distance of $P(x, y, z)$ from the $z$-axis is $\sqrt{x^2 + y^2}$.
3. Substituting the values: $\sqrt{3^2 + (-4)^2} = \sqrt{9 + 16} = \sqrt{25} = 5$ (not $12$).

---

## Card 16
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [visualisation, coordinate-axes, right-handed-system]
- **Source:** lesson-intro
- **Asset:** assets/3d-coordinate-system.webp

**Front:**
Refer to the right-handed 3D coordinate system shown in `assets/3d-coordinate-system.webp`. What is the geometric significance of the right-hand rule when orienting axes $OX$, $OY$, and $OZ$?

**Hint:**
Imagine curling the fingers of your right hand from the positive $x$-axis towards the positive $y$-axis. Where should your thumb point?

**Solution:**
**Answer:**
1. In a right-handed Cartesian coordinate system, if you curl the fingers of your right hand from the positive $x$-axis ($OX$) towards the positive $y$-axis ($OY$), your outstretched thumb points along the positive $z$-axis ($OZ$).
2. This standard orientation ensures consistency in vector cross products, rotations, and spatial orientation across analytical geometry.

---

## Card 17
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [octants, spatial-division, planes]
- **Source:** lesson-octants
- **Asset:** assets/octant-numbers.webp

**Front:**
Based on `assets/octant-numbers.webp`, explain how the three intersecting coordinate planes partition three-dimensional space into eight numbered octants.

**Hint:**
Consider the three orthogonal planes ($xy$, $yz$, and $zx$) dividing space along the three coordinate axes.

**Solution:**
**Answer:**
1. The $xy$-plane splits space into upper ($z > 0$) and lower ($z < 0$) halves.
2. The $yz$- and $zx$-planes further subdivide each half along the $x$ and $y$ quadrants.
3. This creates a total of $2 \times 2 \times 2 = 8$ distinct regions (Octants I through VIII) surrounding the origin.

---

## Card 18
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [quiz-derivative, axis-distance]
- **Source:** quiz-crd-1

**Front:**
What is the perpendicular distance of the point $P(3, -4, 5)$ from the $z$-axis?

**Hint:**
Use the formula for the distance of a point $(x, y, z)$ from the $z$-axis: $\sqrt{x^2 + y^2}$.

**Solution:**
**Answer:**
1. Apply the axis distance formula for the $z$-axis: $PC = \sqrt{x^2 + y^2}$.
2. Substitute $x = 3$ and $y = -4$: $\sqrt{3^2 + (-4)^2} = \sqrt{9 + 16} = \sqrt{25} = 5$.

---

## Card 19
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-derivative, axis-distances, origin-distance]
- **Source:** quiz-crd-3

**Front:**
If the distances of a point $P(x, y, z)$ from the $x$-axis, $y$-axis, and $z$-axis are $10$, $\sqrt{73}$, and $\sqrt{89}$ respectively, what is the distance $OP$ of $P$ from the origin?

**Hint:**
Set up the three equations for axis distances ($y^2+z^2=100$, etc.), add them together, and relate them to $OP = \sqrt{x^2+y^2+z^2}$.

**Solution:**
**Answer:**
1. Given $y^2 + z^2 = 100$, $z^2 + x^2 = 73$, and $x^2 + y^2 = 89$.
2. Summing all three equations gives $2(x^2 + y^2 + z^2) = 100 + 73 + 89 = 262$, so $x^2 + y^2 + z^2 = 131$.
3. Thus, the distance from the origin is $OP = \sqrt{x^2 + y^2 + z^2} = \sqrt{131}$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [quiz-derivative, locus, distance-formula]
- **Source:** quiz-crd-5

**Front:**
Find the Cartesian equation of the locus of a point $P(x, y, z)$ such that the sum of its distances from $(1, 0, 0)$ and $(-1, 0, 0)$ is $10$.

**Hint:**
Write the sum of two 3D distance radicals equal to $10$, isolate one radical, square twice, and simplify.

**Solution:**
**Answer:**
1. Set up the distance equation: $\sqrt{(x-1)^2 + y^2 + z^2} + \sqrt{(x+1)^2 + y^2 + z^2} = 10$.
2. Move one radical to the right side and square both sides to eliminate the square root, then simplify.
3. Isolate the remaining radical and square a second time to obtain $24x^2 + 25y^2 + 25z^2 = 600$.
