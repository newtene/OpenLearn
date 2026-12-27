---
deckId: "jee-mathematics-three-dimensional-geometry-shortest-distance-area-and-tetrahedron-volume-deck-01"
lessonId: "jee-mathematics-three-dimensional-geometry-shortest-distance-area-and-tetrahedron-volume"
title: "Shortest Distance, Area of Triangle, and Tetrahedron Volume Deck 1"
subject: "Mathematics"
chapter: "Three Dimensional Geometry"
description: "Covers fundamental definitions, skew lines, determinant formulas, and triangle projection areas in 3D space."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [three-dimensional-geometry, skew-lines, definitions]
- **Source:** lesson-intro

**Front:** What are skew lines in three-dimensional space?

**Hint:** Think about lines that never meet and are not parallel.

**Solution:**
**Answer:** Skew lines are two lines in three-dimensional space that are neither intersecting nor parallel, meaning they do not lie in the same plane.

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [three-dimensional-geometry, common-perpendicular, definitions]
- **Source:** shortest-distance-section

**Front:** What is the common perpendicular between two skew lines?

**Hint:** It is a unique line segment connecting the two lines at a specific angle.

**Solution:**
**Answer:** The common perpendicular is the unique line segment that is simultaneously perpendicular ($90^\circ$) to both skew lines. Its length defines the shortest distance between them.

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [three-dimensional-geometry, tetrahedron, definitions]
- **Source:** volume-centroid-section

**Front:** How many vertices, edges, and triangular faces does a standard tetrahedron possess?

**Hint:** It is the simplest 3D polyhedron, analogous to a triangle in 2D.

**Solution:**
**Answer:** A tetrahedron possesses 4 vertices, 6 edges, and 4 triangular faces.

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [three-dimensional-geometry, triangle-area, projections, formulas]
- **Source:** area-triangle-section

**Front:** State the projection theorem formula relating the true area $\Delta$ of a 3D triangle to its projection areas $\Delta_x$, $\Delta_y$, and $\Delta_z$ on the three coordinate planes.

**Hint:** Think of the Pythagorean theorem extended to three orthogonal projection areas.

**Solution:**
**Answer:** $\Delta = \sqrt{\Delta_x^2 + \Delta_y^2 + \Delta_z^2}$, where $\Delta_x, \Delta_y, \Delta_z$ are the areas of the orthogonal projections on the $yz$-, $zx$-, and $xy$-planes respectively.

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [three-dimensional-geometry, shortest-distance, skew-lines, formulas]
- **Source:** shortest-distance-section

**Front:** Write the determinant formula for the shortest distance $d$ between two skew lines in symmetrical form with point-direction data $(x_1, y_1, z_1, \ell_1, m_1, n_1)$ and $(x_2, y_2, z_2, \ell_2, m_2, n_2)$.

**Hint:** The numerator involves a $3 \times 3$ determinant of coordinate differences and direction ratios, divided by a magnitude root.

**Solution:**
**Answer:** 
$$d = \frac{\left|\begin{vmatrix} x_1 - x_2 & y_1 - y_2 & z_1 - z_2 \\ \ell_1 & m_1 & n_1 \\ \ell_2 & m_2 & n_2 \end{vmatrix}\right|}{\sqrt{(m_1 n_2 - m_2 n_1)^2 + (n_1 \ell_2 - n_2 \ell_1)^2 + (\ell_1 m_2 - \ell_2 m_1)^2}}$$

## Card 6
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [three-dimensional-geometry, tetrahedron, centroid, formulas]
- **Source:** volume-centroid-section

**Front:** What is the coordinate formula for the centroid $G$ of a tetrahedron with vertices $(x_1, y_1, z_1)$, $(x_2, y_2, z_2)$, $(x_3, y_3, z_3)$, and $(x_4, y_4, z_4)$?

**Hint:** It is the arithmetic mean of all the vertex coordinates, similar to a triangle centroid but with four points.

**Solution:**
**Answer:** 
$$G = \left(\frac{x_1 + x_2 + x_3 + x_4}{4},\; \frac{y_1 + y_2 + y_3 + y_4}{4},\; \frac{z_1 + z_2 + z_3 + z_4}{4}\right)$$

## Card 7
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [three-dimensional-geometry, tetrahedron, volume, formulas]
- **Source:** volume-centroid-section

**Front:** Write the volume formula for a tetrahedron when one of its vertices is at the origin $O(0, 0, 0)$ and the other three vertices are $(x_1, y_1, z_1)$, $(x_2, y_2, z_2)$, and $(x_3, y_3, z_3)$.

**Hint:** It involves a scalar factor and the absolute value of a $3 \times 3$ determinant.

**Solution:**
**Answer:** 
$$V = \frac{1}{6} \left| \begin{vmatrix} x_1 & y_1 & z_1 \\ x_2 & y_2 & z_2 \\ x_3 & y_3 & z_3 \end{vmatrix} \right|$$

## Card 8
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [three-dimensional-geometry, shortest-distance, projections, derivations]
- **Source:** shortest-distance-section

**Front:** Outline the derivation steps to find the direction cosines $(\ell, m, n)$ of the common perpendicular given direction ratios $(\ell_1, m_1, n_1)$ and $(\ell_2, m_2, n_2)$ of two skew lines.

**Hint:** Use the dot product orthogonality conditions combined with the sum of squares identity $\ell^2 + m^2 + n^2 = 1$.

**Solution:**
**Answer:** 
1. Set up dot product equations: $\ell \ell_1 + m m_1 + n n_1 = 0$ and $\ell \ell_2 + m m_2 + n n_2 = 0$.
2. Apply cross-multiplication to get proportions $\frac{\ell}{m_1 n_2 - m_2 n_1} = \frac{m}{n_1 \ell_2 - n_2 \ell_1} = \frac{n}{\ell_1 m_2 - \ell_2 m_1}$.
3. Divide by $\sqrt{\sum (m_1 n_2 - m_2 n_1)^2}$ using $\ell^2 + m^2 + n^2 = 1$ to obtain the exact direction cosines.

## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [three-dimensional-geometry, triangle-area, projections, derivations]
- **Source:** area-triangle-section

**Front:** Explain briefly how the projection area $\Delta_x$ on the $yz$-plane relates to the true triangle area $\Delta$ and the normal direction cosine $\ell$.

**Hint:** Think about the angle between the plane of the triangle and the $yz$-coordinate plane.

**Solution:**
**Answer:** 
1. The area of the projection of a planar surface onto a coordinate plane equals the true area multiplied by the cosine of the angle between the two planes.
2. The cosine of the angle between the triangle's normal vector and the $x$-axis (normal to the $yz$-plane) is its direction cosine $\ell$.
3. Therefore, $\Delta_x = \Delta \ell$.

## Card 10
- **Type:** application
- **Difficulty:** easy
- **Tags:** [three-dimensional-geometry, coplanarity, skew-lines, applications]
- **Source:** shortest-distance-section

**Front:** What mathematical condition indicates that two lines in 3D space are coplanar (i.e. they intersect)?

**Hint:** Examine the numerator of the shortest distance formula.

**Solution:**
**Answer:** Two lines are coplanar if the shortest distance $d = 0$, which occurs when the numerator $3 \times 3$ determinant of coordinate differences and direction ratios equals zero.

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [three-dimensional-geometry, triangle-area, calculations, applications]
- **Source:** area-triangle-section

**Front:** If the projection areas of a triangle on the $yz$-, $zx$-, and $xy$-planes are $2$, $3$, and $6$ square units respectively, calculate the true area of the triangle.

**Hint:** Substitute these values into the projection formula $\Delta = \sqrt{\Delta_x^2 + \Delta_y^2 + \Delta_z^2}$.

**Solution:**
**Answer:** 
$$\Delta = \sqrt{2^2 + 3^2 + 6^2} = \sqrt{4 + 9 + 36} = \sqrt{49} = 7 \text{ sq. units}$$

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [three-dimensional-geometry, tetrahedron, volume, calculations, applications]
- **Source:** volume-centroid-section

**Front:** Compute the volume of the tetrahedron with vertices $(0,0,0)$, $(2,0,0)$, $(0,3,0)$, and $(0,0,4)$.

**Hint:** Use the origin-vertex tetrahedron volume formula with diagonal matrix entries.

**Solution:**
**Answer:** 
$$V = \frac{1}{6} \left| \begin{vmatrix} 2 & 0 & 0 \\ 0 & 3 & 0 \\ 0 & 0 & 4 \end{vmatrix} \right| = \frac{1}{6}(2 \times 3 \times 4) = \frac{24}{6} = 4 \text{ cubic units}$$

## Card 13
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [three-dimensional-geometry, triangle-centroid, tetrahedron-centroid, comparisons]
- **Source:** volume-centroid-section

**Front:** Compare the coordinate formula for the centroid of a triangle in 3D versus the centroid of a tetrahedron in 3D.

**Hint:** Consider the number of vertices averaged in each geometric figure.

**Solution:**
**Answer:** 
- Triangle centroid: Average of 3 vertices, divided by 3: $\left(\frac{x_1 + x_2 + x_3}{3}, \frac{y_1 + y_2 + y_3}{3}, \frac{z_1 + z_2 + z_3}{3}\right)$.
- Tetrahedron centroid: Average of 4 vertices, divided by 4: $\left(\frac{x_1 + x_2 + x_3 + x_4}{4}, \frac{y_1 + y_2 + y_3 + y_4}{4}, \frac{z_1 + z_2 + z_3 + z_4}{4}\right)$.

## Card 14
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [three-dimensional-geometry, volume-factors, 2d-3d, comparisons]
- **Source:** volume-centroid-section

**Front:** Compare the scalar prefactor used in the determinant formula for the area of a 2D triangle versus the volume of a 3D tetrahedron.

**Hint:** Think about $\frac{1}{2}$ for 2D geometry vs $\frac{1}{6}$ for 3D pyramids/tetrahedra.

**Solution:**
**Answer:** 
- Triangle area in 2D (or projection areas): Uses a scalar prefactor of $\frac{1}{2}$ multiplied by the $3 \times 3$ determinant.
- Tetrahedron volume in 3D: Uses a scalar prefactor of $\frac{1}{6}$ multiplied by the $3 \times 3$ vertex determinant.

## Card 15
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [three-dimensional-geometry, common-mistakes, skew-lines, traps]
- **Source:** common-mistakes-section

**Front:** What is a common mistake when attempting to calculate the shortest distance between skew lines using only the numerator determinant?

**Hint:** Think about what physical quantity the determinant alone measures without the denominator magnitude.

**Solution:**
**Answer:** The determinant alone gives the volume of the parallelepiped formed by the vectors, not the perpendicular distance. You must divide by the magnitude root $\sqrt{\sum (m_1 n_2 - m_2 n_1)^2}$ to get the true shortest distance.

## Card 16
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [three-dimensional-geometry, common-mistakes, parallel-lines, traps]
- **Source:** common-mistakes-section

**Front:** Why does plugging parallel lines directly into the standard skew-line shortest distance determinant formula fail?

**Hint:** Examine the direction ratio cross-products when lines are parallel ($\ell_1 / \ell_2 = m_1 / m_2 = n_1 / n_2$).

**Solution:**
**Answer:** For parallel lines, $m_1 n_2 - m_2 n_1 = 0$ for all components, making the denominator zero and resulting in an undefined $\frac{0}{0}$ form. Parallel lines require point-to-line distance formulas instead.

## Card 17
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [three-dimensional-geometry, skew-lines, visualization, diagrams]
- **Asset:** assets/skew-lines-shortest-distance.webp
- **Source:** shortest-distance-section

**Front:** Referring to the diagram of skew lines $AB$ and $CD$, what geometrical property defines the segment $PQ$?

**Hint:** Look at how segment $PQ$ intersects both lines $AB$ and $CD$.

**Solution:**
**Answer:** Segment $PQ$ is the common perpendicular that intersects both line $AB$ and line $CD$ at right angles ($90^\circ$), representing the shortest distance between the two skew lines.

## Card 18
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [three-dimensional-geometry, tetrahedron, visualization, diagrams]
- **Asset:** assets/basic-tetrahedron.webp
- **Source:** volume-centroid-section

**Front:** Based on the tetrahedron diagram, what constitutes the bounding surfaces of this 3D solid?

**Hint:** Count the geometric shapes enclosing the interior space.

**Solution:**
**Answer:** The tetrahedron is enclosed by 4 triangular faces meeting at 4 vertices and joined by 6 straight edges.

## Card 19
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [three-dimensional-geometry, triangle-area, projections, self-test]
- **Source:** quick-check-section

**Front:** If the projection areas of a triangle on the coordinate planes are $3$, $4$, and $12$ sq. units, what is its true area?

**Hint:** Apply $\Delta = \sqrt{\Delta_x^2 + \Delta_y^2 + \Delta_z^2}$.

**Solution:**
**Answer:** $\Delta = \sqrt{3^2 + 4^2 + 12^2} = \sqrt{9 + 16 + 144} = \sqrt{169} = 13$ sq. units.

## Card 20
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [three-dimensional-geometry, tetrahedron, volume, self-test]
- **Source:** quick-check-section

**Front:** Find the volume of the tetrahedron with vertices $(0, 0, 0)$, $(1, 0, 0)$, $(0, 2, 0)$, and $(0, 0, 3)$.

**Hint:** Use $V = \frac{1}{6} \left| \det \right|$ with the origin vertex.

**Solution:**
**Answer:** $V = \frac{1}{6} |1 \times 2 \times 3| = \frac{6}{6} = 1$ cubic unit.
