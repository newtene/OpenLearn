---
deckId: "jee-mathematics-three-dimensional-geometry-shortest-distance-area-and-tetrahedron-volume-deck-02"
lessonId: "jee-mathematics-three-dimensional-geometry-shortest-distance-area-and-tetrahedron-volume"
title: "Shortest Distance, Area of Triangle, and Tetrahedron Volume Deck 2"
subject: "Mathematics"
chapter: "Three Dimensional Geometry"
description: "Covers advanced skew line distances, intercept plane area theorems, tetrahedron volumes from planes, and loci."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [three-dimensional-geometry, intercept-form, definitions]
- **Source:** area-triangle-section

**Front:** What is the intercept form equation of a plane that cuts the coordinate axes at $(a, 0, 0)$, $(0, b, 0)$, and $(0, 0, c)$ with $a, b, c \neq 0$?

**Hint:** Think of the 3D generalization of the 2D intercept line form $\frac{x}{a} + \frac{y}{b} = 1$.

**Solution:**
**Answer:** The intercept form of the plane is $\frac{x}{a} + \frac{y}{b} + \frac{z}{c} = 1$.

## Card 2
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [three-dimensional-geometry, normal-form-plane, definitions]
- **Source:** area-triangle-section

**Front:** What is the normal form of a plane equation when the perpendicular distance from the origin is $p$ and the direction cosines of the normal are $(\ell, m, n)$?

**Hint:** It relates orthogonal components along the normal unit vector to the scalar distance $p$.

**Solution:**
**Answer:** The normal form equation is $\ell x + m y + n z = p$.

## Card 3
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [three-dimensional-geometry, skew-lines, determinant-formula, formulas]
- **Source:** shortest-distance-section

**Front:** Write the explicit expanded algebraic numerator of the determinant formula for the shortest distance between two skew lines with points $(x_1, y_1, z_1)$, $(x_2, y_2, z_2)$ and direction ratios $(\ell_1, m_1, n_1)$, $(\ell_2, m_2, n_2)$.

**Hint:** Expand the $3 \times 3$ determinant $\begin{vmatrix} x_1 - x_2 & y_1 - y_2 & z_1 - z_2 \\ \ell_1 & m_1 & n_1 \\ \ell_2 & m_2 & n_2 \end{vmatrix}$ along the first row.

**Solution:**
**Answer:** 
$$(x_1 - x_2)(m_1 n_2 - m_2 n_1) + (y_1 - y_2)(n_1 \ell_2 - n_2 \ell_1) + (z_1 - z_2)(\ell_1 m_2 - \ell_2 m_1)$$

## Card 4
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [three-dimensional-geometry, intercept-plane, triangle-area, formulas]
- **Source:** area-triangle-section

**Front:** State the formula for the area of the triangle formed by the coordinate axes and a plane at perpendicular distance $p$ from the origin with normal length parameters $h, k, \ell$ where $OP = p = \sqrt{h^2 + k^2 + \ell^2}$.

**Hint:** It depends on $p^5$ in the numerator and $2|hk\ell|$ in the denominator.

**Solution:**
**Answer:** $\Delta = \frac{p^5}{2|hk\ell|}$, where $h, k, \ell$ are the coordinates of point $P$ on the normal vector.

## Card 5
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [three-dimensional-geometry, tetrahedron-locus, distance-relation, formulas]
- **Source:** volume-centroid-section

**Front:** If a plane at distance $p$ from the origin cuts the axes at $A(a,0,0), B(0,b,0), C(0,0,c)$, state the reciprocal sum relation among $a, b, c$ and $p$.

**Hint:** Use the formula for the perpendicular distance from the origin to the plane $\frac{x}{a} + \frac{y}{b} + \frac{z}{c} = 1$.

**Solution:**
**Answer:** $\frac{1}{a^2} + \frac{1}{b^2} + \frac{1}{c^2} = \frac{1}{p^2}$.

## Card 6
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [three-dimensional-geometry, tetrahedron-centroid, locus, derivations]
- **Source:** volume-centroid-section

**Front:** Outline the derivation steps for finding the locus of the centroid $(\alpha, \beta, \gamma)$ of tetrahedron $OABC$ when plane $ABC$ stays at distance $p$ from the origin.

**Hint:** Relate $a, b, c$ to centroid coordinates, substitute into the distance relation, and replace $(\alpha, \beta, \gamma)$ with $(x, y, z)$.

**Solution:**
**Answer:** 
1. Express centroid as $a = 4\alpha, b = 4\beta, c = 4\gamma$.
2. Use distance relation $\frac{1}{a^2} + \frac{1}{b^2} + \frac{1}{c^2} = \frac{1}{p^2}$.
3. Substitute to get $\frac{1}{16\alpha^2} + \frac{1}{16\beta^2} + \frac{1}{16\gamma^2} = \frac{1}{p^2}$, yielding $x^{-2} + y^{-2} + z^{-2} = 16p^{-2}$.

## Card 7
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [three-dimensional-geometry, intercept-plane, triangle-area, derivations]
- **Source:** area-triangle-section

**Front:** Outline the steps to derive the intercept triangle area $\Delta = \frac{p^5}{2|hk\ell|}$ for a plane perpendicular to $OP$ at distance $p$.

**Hint:** Write plane equation as $hx + ky + \ell z = p^2$, find intercepts $A, B, C$, compute projection areas $A_{xy}, A_{yz}, A_{zx}$, and combine them.

**Solution:**
**Answer:** 
1. Plane equation is $hx + ky + \ell z = p^2$ with $h^2 + k^2 + \ell^2 = p^2$.
2. Intercepts are $A(\frac{p^2}{h}, 0, 0)$, $B(0, \frac{p^2}{k}, 0)$, $C(0, 0, \frac{p^2}{\ell})$.
3. Projections are $A_{xy} = \frac{p^4}{2|hk|}$, etc.
4. Combine via $\Delta = \sqrt{A_{xy}^2 + A_{yz}^2 + A_{zx}^2}$ to get $\frac{p^5}{2|hk\ell|}$.

## Card 8
- **Type:** application
- **Difficulty:** medium
- **Tags:** [three-dimensional-geometry, skew-lines, parametric-method, applications]
- **Source:** shortest-distance-section

**Front:** In finding the shortest distance between skew lines via general parametric points $P$ and $Q$, what two vector conditions must be enforced on vector $PQ$?

**Hint:** $PQ$ must be orthogonal to the direction vectors of both individual lines.

**Solution:**
**Answer:** Vector $PQ$ must be perpendicular to the direction vector of line $L_1$ (dot product = 0) and perpendicular to the direction vector of line $L_2$ (dot product = 0), yielding two linear equations in the parameters.

## Card 9
- **Type:** application
- **Difficulty:** hard
- **Tags:** [three-dimensional-geometry, tetrahedron-volume, plane-intersection, applications]
- **Source:** volume-centroid-section

**Front:** If the volume of the tetrahedron formed by planes $y+z=0, z+x=0, x+y=0, x+y+z=1$ is $t$, what is the value of $3t$?

**Hint:** Find the four vertices by solving planes in groups of three, then evaluate the determinant volume.

**Solution:**
**Answer:** $3t = 2$. (Vertices are $(0,0,0), (1,1,-1), (-1,1,1), (1,-1,1)$, giving volume $t = \frac{2}{3}$).

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [three-dimensional-geometry, tetrahedron-volume, vertices-shift, applications]
- **Source:** volume-centroid-section

**Front:** How do you compute the volume of a tetrahedron when none of its four vertices are located at the origin?

**Hint:** Shift the origin to one of the vertices by subtracting its coordinates from all other three vertices.

**Solution:**
**Answer:** Subtract vertex $D(x_4, y_4, z_4)$ from vertices $A, B, C$ to form vectors $(x_1-x_4, y_1-y_4, z_1-z_4)$, etc., then evaluate $V = \frac{1}{6} \left| \det \right|$.

## Card 11
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [three-dimensional-geometry, coplanarity-vs-skew, comparisons]
- **Source:** shortest-distance-section

**Front:** Compare the outcome of the shortest distance formula when two lines are skew versus when they intersect (coplanar).

**Hint:** Look at the numerator determinant value in both scenarios.

**Solution:**
**Answer:** 
- Skew lines: Numerator determinant is non-zero, yielding a strictly positive shortest distance $d > 0$.
- Intersecting (coplanar) lines: Numerator determinant equals zero, yielding a shortest distance $d = 0$.

## Card 12
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [three-dimensional-geometry, 2d-area-vs-3d-projections, comparisons]
- **Source:** area-triangle-section

**Front:** Compare how triangle area is calculated in a flat 2D coordinate plane versus a tilted 3D coordinate space.

**Hint:** 2D uses a single $3 \times 3$ determinant with $(x,y,1)$, whereas 3D uses orthogonal projections.

**Solution:**
**Answer:** 
- 2D Triangle Area: Computed directly using one $3 \times 3$ determinant $\frac{1}{2} |\begin{vmatrix} x_1 & y_1 & 1 \\ x_2 & y_2 & 1 \\ x_3 & y_3 & 1 \end{vmatrix}|$.
- 3D Triangle Area: Computed by combining three orthogonal projection areas using $\Delta = \sqrt{\Delta_x^2 + \Delta_y^2 + \Delta_z^2}$.

## Card 13
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [three-dimensional-geometry, common-mistakes, tetrahedron-centroid, traps]
- **Source:** common-mistakes-section

**Front:** Why is using $\left(\frac{a}{3}, \frac{b}{3}, \frac{c}{3}\right)$ an incorrect formula for the centroid of tetrahedron $OABC$?

**Hint:** Count how many vertices form tetrahedron $OABC$ including the origin $O$.

**Solution:**
**Answer:** A tetrahedron has 4 vertices ($O, A, B, C$), not 3. Dividing by 3 computes a triangle centroid, whereas a tetrahedron centroid requires dividing the coordinate sum by 4, giving $\left(\frac{a}{4}, \frac{b}{4}, \frac{c}{4}\right)$.

## Card 14
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [three-dimensional-geometry, common-mistakes, volume-factors, traps]
- **Source:** common-mistakes-section

**Front:** What error occurs if you use a factor of $\frac{1}{2}$ instead of $\frac{1}{6}$ when computing the volume of a tetrahedron from its vertex coordinates?

**Hint:** $\frac{1}{2}$ is for 2D triangle areas and projection determinants.

**Solution:**
**Answer:** Using $\frac{1}{2}$ yields the volume of a triangular prism or incorrect scaling; the correct scalar prefactor for a 3D tetrahedron volume determinant is $\frac{1}{6}$.

## Card 15
- **Type:** application
- **Difficulty:** medium
- **Tags:** [three-dimensional-geometry, skew-lines, verification, applications]
- **Source:** quick-check-section

**Front:** Check if the lines $\frac{x-1}{2} = \frac{y-2}{3} = \frac{z-3}{4}$ and $\frac{x-2}{3} = \frac{y-3}{4} = \frac{z-4}{5}$ intersect or are skew.

**Hint:** Evaluate the determinant formed by point differences and direction ratios.

**Solution:**
**Answer:** They intersect (coplanar, shortest distance is $0$) because the $3 \times 3$ determinant evaluates to $0$ due to row operations yielding identical/proportional rows.

## Card 16
- **Type:** application
- **Difficulty:** hard
- **Tags:** [three-dimensional-geometry, locus, tetrahedron-centroid, applications]
- **Source:** example-6-locus

**Front:** If a variable plane at distance $p$ from the origin cuts axes at $A, B, C$, what is the resulting locus equation of the centroid of tetrahedron $OABC$?

**Hint:** Substitute $a = 4x, b = 4y, c = 4z$ into $\frac{1}{a^2} + \frac{1}{b^2} + \frac{1}{c^2} = \frac{1}{p^2}$.

**Solution:**
**Answer:** $x^{-2} + y^{-2} + z^{-2} = 16p^{-2}$.

## Card 17
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [three-dimensional-geometry, skew-lines, diagram-analysis, diagrams]
- **Asset:** assets/skew-lines-shortest-distance.webp
- **Source:** shortest-distance-section

**Front:** In the skew lines diagram, what does the right-angle marker between segment $PQ$ and the two lines signify?

**Hint:** It defines the geometric nature of the shortest path between non-coplanar lines.

**Solution:**
**Answer:** It signifies that $PQ$ is perpendicular to both lines $AB$ and $CD$, establishing it as the unique common perpendicular and shortest distance.

## Card 18
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [three-dimensional-geometry, tetrahedron, diagram-analysis, diagrams]
- **Asset:** assets/basic-tetrahedron.webp
- **Source:** volume-centroid-section

**Front:** Referring to the tetrahedron illustration, how many edges meet at each vertex of the solid?

**Hint:** Count the segments radiating from any single corner vertex.

**Solution:**
**Answer:** Exactly 3 edges meet at each vertex of a tetrahedron.

## Card 19
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [three-dimensional-geometry, tetrahedron-volume, self-test]
- **Source:** quick-check-section

**Front:** What is the volume of the tetrahedron formed by planes $y+z=0, z+x=0, x+y=0, x+y+z=1$?

**Hint:** Use the vertices $(0,0,0), (1,1,-1), (-1,1,1), (1,-1,1)$ and determinant formula.

**Solution:**
**Answer:** The volume is $\frac{2}{3}$ cubic units ($t = \frac{2}{3}$).

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [three-dimensional-geometry, intercept-plane, area, self-test]
- **Source:** example-4-intercept-plane

**Front:** Through $P(h, k, \ell)$, a plane is drawn perpendicular to $OP$ meeting axes in $A, B, C$. If $OP = p$, what is the area of $\triangle ABC$?

**Hint:** Use the derived formula $\Delta = \frac{p^5}{2|hk\ell|}$.

**Solution:**
**Answer:** $\frac{p^5}{2|hk\ell|}$ square units.
