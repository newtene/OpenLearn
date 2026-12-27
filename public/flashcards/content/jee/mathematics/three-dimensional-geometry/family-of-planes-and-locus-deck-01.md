---
deckId: "jee-mathematics-three-dimensional-geometry-family-of-planes-and-locus-deck-01"
lessonId: "jee-mathematics-three-dimensional-geometry-family-of-planes-and-locus"
title: "Family of Planes and Locus - Deck 1"
subject: "Mathematics"
chapter: "Three Dimensional Geometry"
description: "Comprehensive 20-card flashcard deck covering fundamentals of family of planes, intersection of planes, locus in 3D space, and plane rotation."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [three-dimensional-geometry, family-of-planes, fundamentals]
- **Source:** lesson-intro

**Front:** What is the geometric representation in three-dimensional space of the equation $u + \lambda v = 0$, where $u \equiv ax + by + cz + d = 0$ and $v \equiv a'x + b'y + c'z + d' = 0$ are two non-parallel planes and $\lambda \in \mathbb{R}$?

**Hint:** Think about the degree of the combined expression in variables $x, y,$ and $z$.

**Solution:**
**Answer:** A plane passing through the line of intersection of the two given planes $u = 0$ and $v = 0$.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [three-dimensional-geometry, family-of-planes, algebraic-form]
- **Source:** family-of-planes-section

**Front:** Write the explicit expanded algebraic form of the family of planes equation $u + \lambda v = 0$ for two planes $u = ax + by + cz + d = 0$ and $v = a'x + b'y + c'z + d' = 0$.

**Hint:** Group the coefficients of $x$, $y$, $z$, and the constant terms together after multiplying $v$ by $\lambda$.

**Solution:**
**Answer:** $(a + \lambda a')x + (b + \lambda b')y + (c + \lambda c')z + (d + \lambda d') = 0$

---

## Card 3
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [three-dimensional-geometry, family-of-planes, proof]
- **Source:** why-does-this-work-section

**Front:** Outline the two-step mathematical proof demonstrating why every point on the line of intersection of $u = 0$ and $v = 0$ satisfies the family equation $u + \lambda v = 0$ for any real $\lambda$.

**Hint:** Consider what properties a point lying on the intersection line satisfies for $u$ and $v$ individually.

**Solution:**
**Answer:** 
1. Let $P(x_0, y_0, z_0)$ be any point on the line of intersection, so $u(x_0, y_0, z_0) = 0$ and $v(x_0, y_0, z_0) = 0$.
2. Substituting $P$ into $u + \lambda v = 0$ gives $0 + \lambda(0) = 0$, proving that $P$ satisfies the equation for all real $\lambda$.

---

## Card 4
- **Type:** application
- **Difficulty:** easy
- **Tags:** [three-dimensional-geometry, family-of-planes, worked-example]
- **Source:** example-1

**Front:** To find the plane passing through the intersection of $x + y + z - 6 = 0$ and $2x + 3y + 4z + 5 = 0$ and passing through $(1, 1, 1)$, what is the first step in setting up the equation?

**Hint:** Formulate the general linear combination using an auxiliary parameter $\lambda$.

**Solution:**
**Answer:** Write the family of planes as $(x + y + z - 6) + \lambda(2x + 3y + 4z + 5) = 0$ and substitute $x = 1, y = 1, z = 1$ to solve for $\lambda$.

---

## Card 5
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [three-dimensional-geometry, family-of-planes, parallel-planes]
- **Source:** special-case-parallel-planes

**Front:** What does the equation $u + \lambda v = 0$ represent when the two original planes $u = 0$ and $v = 0$ are parallel ($\frac{a}{a'} = \frac{b}{b'} = \frac{c}{c'} = k$)?

**Hint:** Examine the direction ratios of the normal vector of the resulting combined plane expression.

**Solution:**
**Answer:** It represents a plane parallel to both given planes (for $\lambda \neq -k$), because the normal direction ratios remain proportional to $(a, b, c)$.

---

## Card 6
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [three-dimensional-geometry, visual-aid, intersecting-planes]
- **Asset:** content/jee/mathematics/matrices/assets/intersecting-planes.webp
- **Source:** intersecting-planes-figure

**Front:** In the context of intersecting planes sharing a common line, what does the parameter $\lambda$ geometrically represent in the equation $u + \lambda v = 0$?

**Hint:** Think of turning a page around the spine of an open book.

**Solution:**
**Answer:** $\lambda$ represents the rotational parameter that selects a specific plane out of the pencil (family) of planes revolving around that common line of intersection.

---

## Card 7
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [three-dimensional-geometry, common-mistakes, lambda-limit]
- **Source:** common-mistakes-table

**Front:** Why is it impossible to obtain the specific plane $v = 0$ directly from the family equation $u + \lambda v = 0$ for any finite real value of $\lambda$?

**Hint:** Try dividing the entire equation by $\lambda$ and taking the limit as $\lambda \to \infty$.

**Solution:**
**Answer:** Because $v = 0$ corresponds to the limiting case as $\lambda \to \infty$ (or can be written using a dual parameter form $\mu u + \lambda v = 0$).

---

## Card 8
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [three-dimensional-geometry, locus, definition]
- **Source:** locus-section

**Front:** Define what a **locus** means in three-dimensional coordinate geometry.

**Hint:** Think about the collection of all points satisfying a specific geometric rule.

**Solution:**
**Answer:** A locus is the set of all points $P(x, y, z)$ in space that satisfy a given geometric condition or equation.

---

## Card 9
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [three-dimensional-geometry, locus, distance-formula]
- **Source:** locus-equidistant-formula

**Front:** Write the algebraic equation representing the locus of a moving point $P(x, y, z)$ that remains equidistant from two fixed points $A(x_1, y_1, z_1)$ and $B(x_2, y_2, z_2)$.

**Hint:** Equate the squares of the distances $PA$ and $PB$.

**Solution:**
**Answer:** $(x - x_1)^2 + (y - y_1)^2 + (z - z_1)^2 = (x - x_2)^2 + (y - y_2)^2 + (z - z_2)^2$

---

## Card 10
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [three-dimensional-geometry, locus, perpendicular-bisector]
- **Source:** locus-equidistant-derivation

**Front:** When expanding the distance-squared equation for two fixed points in 3D space, which terms cancel out, and what geometric shape does the resulting equation always represent?

**Hint:** Expand the binomials $(x - x_1)^2$, etc., on both sides.

**Solution:**
**Answer:** The quadratic terms $x^2, y^2,$ and $z^2$ cancel completely, leaving a linear first-degree equation representing the perpendicular bisector plane of segment $AB$.

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [three-dimensional-geometry, family-of-planes, orthogonality]
- **Source:** example-2

**Front:** When finding a plane through the line of intersection of $u = 0$ and $v = 0$ that is perpendicular to a third plane $Ax + By + Cz + D = 0$, what condition is applied to the normal vectors?

**Hint:** The angle between perpendicular planes is $90^\circ$.

**Solution:**
**Answer:** The dot product of the normal vector of the family plane $(a + \lambda a', b + \lambda b', c + \lambda c')$ and the normal vector $(A, B, C)$ must be zero: $A(a + \lambda a') + B(b + \lambda b') + C(c + \lambda c') = 0$.

---

## Card 12
- **Type:** application
- **Difficulty:** hard
- **Tags:** [three-dimensional-geometry, family-of-planes, axis-parallel]
- **Source:** example-3

**Front:** What algebraic condition must be satisfied by the normal vector $(A, B, C)$ of a plane if that plane is required to be parallel to the $x$-axis?

**Hint:** The $x$-axis has direction ratios $(1, 0, 0)$. A plane parallel to an axis has its normal perpendicular to that axis.

**Solution:**
**Answer:** The coefficient of $x$ (which is $A$) must be zero, because the dot product of the normal with the direction vector $(1, 0, 0)$ is $A(1) + B(0) + C(0) = A = 0$.

---

## Card 13
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [three-dimensional-geometry, locus, 2d-vs-3d]
- **Source:** common-mistakes-table

**Front:** Contrast the geometric locus of points equidistant from two fixed points in 2D Cartesian plane versus 3D coordinate space.

**Hint:** In a 2D plane, equidistant points form a line. What about 3D space?

**Solution:**
**Answer:** In 2D, the locus is a straight line (perpendicular bisector). In 3D space, the locus is a **plane** (the perpendicular bisector plane).

---

## Card 14
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [three-dimensional-geometry, tetrahedron, centroid]
- **Source:** example-5

**Front:** If a variable plane meets the coordinate axes at $A(a, 0, 0), B(0, b, 0), C(0, 0, c)$ and is at a constant perpendicular distance $p$ from the origin $O$, write the relation between intercepts $a, b, c$ and $p$.

**Hint:** Use the intercept form of a plane and the perpendicular distance formula from origin $(0, 0, 0)$.

**Solution:**
**Answer:** $\frac{1}{a^2} + \frac{1}{b^2} + \frac{1}{c^2} = \frac{1}{p^2}$

---

## Card 15
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [three-dimensional-geometry, tetrahedron, centroid-locus]
- **Source:** example-5-derivation

**Front:** If $G(\alpha, \beta, \gamma)$ is the centroid of tetrahedron $OABC$ formed by origin and intercepts $(a,0,0),(0,b,0),(0,0,c)$, express $a, b,$ and $c$ in terms of $\alpha, \beta,$ and $\gamma$.

**Hint:** Remember that a tetrahedron $OABC$ has 4 vertices: $(0,0,0),(a,0,0),(0,b,0),(0,0,c)$.

**Solution:**
**Answer:** $\alpha = \frac{a + 0 + 0 + 0}{4} \implies a = 4\alpha$. Similarly, $b = 4\beta$ and $c = 4\gamma$.

---

## Card 16
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [three-dimensional-geometry, line-in-plane, containment-conditions]
- **Source:** rotation-section

**Front:** State the two necessary and sufficient conditions for a straight line $\frac{x - x_1}{\ell} = \frac{y - y_1}{m} = \frac{z - z_1}{n}$ to completely lie within a plane $Ax + By + Cz + D = 0$.

**Hint:** One condition involves the normal vector and line direction ratios; the other involves a specific point on the line.

**Solution:**
**Answer:** 
1. The normal vector is perpendicular to the line direction: $A\ell + Bm + Cn = 0$.
2. The point $(x_1, y_1, z_1)$ on the line satisfies the plane equation: $Ax_1 + By_1 + Cz_1 + D = 0$.

---

## Card 17
- **Type:** application
- **Difficulty:** hard
- **Tags:** [three-dimensional-geometry, plane-rotation, hinge-line]
- **Source:** example-6

**Front:** When a plane is rotated about a fixed line lying in it, what geometrical role does the line of rotation play in the new position of the plane?

**Hint:** Think of a door rotating on hinges.

**Solution:**
**Answer:** The line of rotation acts as a fixed hinge; therefore, the entire line of rotation **still lies in the rotated plane** in its new position.

---

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [three-dimensional-geometry, common-mistakes, centroid-trap]
- **Source:** common-mistakes-table

**Front:** What is the critical pitfall when calculating the centroid of tetrahedron $OABC$ versus the centroid of $\triangle ABC$ formed by plane intercepts $(a,0,0),(0,b,0),(0,0,c)$?

**Hint:** Count the number of vertices averaged in the centroid formula (triangle has 3, tetrahedron has 4 including origin $O$).

**Solution:**
**Answer:** For $\triangle ABC$, the divisor is 3 $\left(\frac{a}{3}, \frac{b}{3}, \frac{c}{3}\right)$. For tetrahedron $OABC$ including origin $O(0,0,0)$, the divisor is 4 $\left(\frac{a}{4}, \frac{b}{4}, \frac{c}{4}\right)$.

---

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [three-dimensional-geometry, flowchart, problem-solving]
- **Source:** family-of-planes-flowchart

**Front:** According to the systematic workflow flowchart for family of planes problems, after writing $u + \lambda v = 0$, what are the three primary types of auxiliary conditions used to solve for $\lambda$?

**Hint:** Look at the conditional branching paths in the flowchart.

**Solution:**
**Answer:** 
1. Passing through a given point $(x_0, y_0, z_0)$.
2. Being perpendicular to another given plane.
3. Being parallel to a coordinate axis ($x, y,$ or $z$-axis).

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [three-dimensional-geometry, practice-quiz, conceptual-mcq]
- **Source:** quiz-adaptation-fop-1

**Front:** If a plane passes through the line of intersection of $x + y + z - 2 = 0$ and $2x - y + 3z - 5 = 0$ and also passes through the origin $(0, 0, 0)$, what is the ratio parameter $\lambda$ in $u + \lambda v = 0$?

**Hint:** Substitute $(0, 0, 0)$ into $(x + y + z - 2) + \lambda(2x - y + 3z - 5) = 0$.

**Solution:**
**Answer:** Substituting $(0, 0, 0)$ yields $(-2) + \lambda(-5) = 0 \implies -2 - 5\lambda = 0 \implies \lambda = -\frac{2}{5}$.
