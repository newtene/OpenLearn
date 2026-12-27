---
deckId: "jee-mathematics-vector-algebra-scalar-triple-product-parallelepiped-and-tetrahedron-deck-02"
lessonId: "jee-mathematics-vector-algebra-scalar-triple-product-parallelepiped-and-tetrahedron"
title: "Tetrahedron, Gram Determinant, and Box Product Expansions"
subject: "Mathematics"
chapter: "Vector Algebra"
description: "Tetrahedron volume and centroid, the Gram determinant identity, cross-product basis expansions, and related JEE traps."
cardCount: 20
---

# Tetrahedron, Gram Determinant, and Box Product Expansions

Tetrahedron volume and centroid, the Gram determinant identity, cross-product basis expansions, and related JEE traps.

## Card 1

- **Type:** definition
- **Difficulty:** easy
- **Tags:** tetrahedron, polyhedron, faces-edges
- **Source:** Tetrahedron: Volume, Centroid, and Geometry

**Front:**
What is a tetrahedron, and how many faces, vertices, and edges does it have?

**Hint:**
Think of a pyramid whose base is a polygon with the fewest possible sides.

**Solution:**
**Answer:** A tetrahedron is a pyramid with a triangular base; it has 4 triangular faces, 4 vertices, and 6 edges.

- A tetrahedron is a pyramid whose base is a triangle.
- It has 4 triangular faces, 4 vertices, and 6 edges.
- In the lesson's figure, lines from each vertex to the centroid of the opposite face concur at the center of the tetrahedron.

## Card 2

- **Type:** definition
- **Difficulty:** easy
- **Tags:** regular-tetrahedron, equidistance, edges
- **Source:** Tetrahedron: Volume, Centroid, and Geometry

**Front:**
What is a regular tetrahedron, and what is special about its center?

**Hint:**
Start from the definition of a tetrahedron and add an edge-length condition; think about symmetry relative to vertices and faces.

**Solution:**
**Answer:** A tetrahedron with all 6 edges of equal length; its center is equidistant from all four vertices and from all four faces.

- A general tetrahedron has 4 triangular faces, 4 vertices, and 6 edges.
- "Regular" adds the condition that all six edges are equal.
- Its center then has equal distances to every vertex and to every face.
- Trap: a tetrahedron with only a regular base is not automatically regular; all 6 edges must be equal.

## Card 3

- **Type:** definition
- **Difficulty:** medium
- **Tags:** gram-determinant, dot-products, determinant
- **Source:** Gram Determinant and Vector Expressions in Terms of Box Product

**Front:**
What is the Gram determinant of three vectors $\vec{a}, \vec{b}, \vec{c}$, and how is it written?

**Hint:**
Build a $3\times 3$ determinant whose entries are all pairwise dot products of the three vectors.

**Solution:**
**Answer:** It is the $3\times 3$ determinant formed by all pairwise dot products:
$$\begin{vmatrix} \vec{a}\cdot\vec{a} & \vec{a}\cdot\vec{b} & \vec{a}\cdot\vec{c} \\ \vec{b}\cdot\vec{a} & \vec{b}\cdot\vec{b} & \vec{b}\cdot\vec{c} \\ \vec{c}\cdot\vec{a} & \vec{c}\cdot\vec{b} & \vec{c}\cdot\vec{c} \end{vmatrix}$$

- Rows and columns are indexed by $\vec{a}, \vec{b}, \vec{c}$.
- The matrix is symmetric because $\vec{a}\cdot\vec{b}=\vec{b}\cdot\vec{a}$.
- This determinant is called the Gram determinant of $\vec{a}, \vec{b}, \vec{c}$.

## Card 4

- **Type:** formula
- **Difficulty:** medium
- **Tags:** tetrahedron, volume, box-product
- **Source:** Tetrahedron: Volume, Centroid, and Geometry

**Front:**
Write the volume of tetrahedron $OABC$ where $O$ is the origin and $\vec{OA}=\vec{a}$, $\vec{OB}=\vec{b}$, $\vec{OC}=\vec{c}$.

**Hint:**
Compare with the parallelepiped on the same three coterminous edges and account for both the triangular base and the pyramid factor.

**Solution:**
**Answer:** $V = \dfrac{1}{6}|[\vec{a}\ \vec{b}\ \vec{c}]|$ cubic units.

- Base triangle $OAB$ has area $\frac{1}{2}|\vec{a}\times\vec{b}|$.
- Pyramid volume $=\frac{1}{3}(\text{Base area})(\text{Height})$; height is the projection of $\vec{c}$ on the normal to the base.
- Thus $V = \frac{1}{3}\cdot\frac{1}{2}|(\vec{a}\times\vec{b})\cdot\vec{c}| = \frac{1}{6}|[\vec{a}\ \vec{b}\ \vec{c}]|$.
- Condition: $\vec{a}, \vec{b}, \vec{c}$ are coterminous edges from one vertex.

## Card 5

- **Type:** formula
- **Difficulty:** medium
- **Tags:** tetrahedron, centroid, position-vector
- **Source:** Tetrahedron: Volume, Centroid, and Geometry

**Front:**
For tetrahedron $ABCD$ with vertex position vectors $\vec{a}, \vec{b}, \vec{c}, \vec{d}$, give the position vector of its center (centroid).

**Hint:**
The centroid is the common concurrence point of four vertex-to-opposite-face-centroid lines; use the symmetry of the four vertices.

**Solution:**
**Answer:** $\vec{g} = \dfrac{\vec{a}+\vec{b}+\vec{c}+\vec{d}}{4}$.

- The lines joining each vertex to the centroid of the opposite triangular face concur at $\vec{g}$.
- The lines joining midpoints of each pair of opposite edges also pass through the same point $\vec{g}$.
- Condition: $\vec{a}, \vec{b}, \vec{c}, \vec{d}$ are position vectors of the four vertices (any origin).
- Trap: averaging only three vectors gives a face centroid, not the tetrahedron centroid.

## Card 6

- **Type:** formula
- **Difficulty:** medium
- **Tags:** gram-determinant, box-product, square
- **Source:** Gram Determinant and Vector Expressions in Terms of Box Product

**Front:**
State the Gram determinant identity relating the pairwise dot-product determinant of $\vec{a}, \vec{b}, \vec{c}$ to their scalar triple product.

**Hint:**
Compare the determinant of the $3\times 3$ dot-product matrix with the square of the box product.

**Solution:**
**Answer:** $\begin{vmatrix} \vec{a}\cdot\vec{a} & \vec{a}\cdot\vec{b} & \vec{a}\cdot\vec{c} \\ \vec{b}\cdot\vec{a} & \vec{b}\cdot\vec{b} & \vec{b}\cdot\vec{c} \\ \vec{c}\cdot\vec{a} & \vec{c}\cdot\vec{b} & \vec{c}\cdot\vec{c} \end{vmatrix} = [\vec{a}\ \vec{b}\ \vec{c}]^2$.

- The right side is always non-negative, so the Gram determinant is never negative.
- It vanishes exactly when $[\vec{a}\ \vec{b}\ \vec{c}] = 0$, i.e. when the vectors are coplanar.
- Trap: it is the square of the scalar triple product, not of the volume alone (volume is $|[\vec{a}\ \vec{b}\ \vec{c}]|$, whose square is the same).

## Card 7

- **Type:** formula
- **Difficulty:** hard
- **Tags:** cross-product-basis, coefficients, non-coplanar
- **Source:** Gram Determinant and Vector Expressions in Terms of Box Product

**Front:**
If $\vec{a}, \vec{b}, \vec{c}$ are non-coplanar and $\vec{r} = \lambda(\vec{b}\times\vec{c}) + \mu(\vec{c}\times\vec{a}) + \nu(\vec{a}\times\vec{b})$, give $\lambda, \mu, \nu$ in terms of dot products and $[\vec{a}\ \vec{b}\ \vec{c}]$.

**Hint:**
Dot the equation with each of $\vec{a}, \vec{b}, \vec{c}$ in turn; two of the three terms vanish each time.

**Solution:**
**Answer:** $\lambda = \dfrac{\vec{r}\cdot\vec{a}}{[\vec{a}\ \vec{b}\ \vec{c}]}$, $\mu = \dfrac{\vec{r}\cdot\vec{b}}{[\vec{a}\ \vec{b}\ \vec{c}]}$, $\nu = \dfrac{\vec{r}\cdot\vec{c}}{[\vec{a}\ \vec{b}\ \vec{c}]}$.

- Dot with $\vec{a}$: $(\vec{c}\times\vec{a})\cdot\vec{a}=0$ and $(\vec{a}\times\vec{b})\cdot\vec{a}=0$, leaving $\vec{r}\cdot\vec{a} = \lambda[\vec{a}\ \vec{b}\ \vec{c}]$.
- Similarly dotting with $\vec{b}$ isolates $\mu$ and with $\vec{c}$ isolates $\nu$.
- Condition: $[\vec{a}\ \vec{b}\ \vec{c}] \neq 0$ (the vectors are non-coplanar), so division is valid.
- Trap: the vectors $\vec{b}\times\vec{c}$, $\vec{c}\times\vec{a}$, $\vec{a}\times\vec{b}$ are also non-coplanar because their box product is $[\vec{a}\ \vec{b}\ \vec{c}]^2 \neq 0$.

## Card 8

- **Type:** formula
- **Difficulty:** medium
- **Tags:** cross-products, box-product-identity, square
- **Source:** Gram Determinant and Vector Expressions in Terms of Box Product

**Front:**
State the identity for $[\vec{a}\times\vec{b}\ \ \vec{b}\times\vec{c}\ \ \vec{c}\times\vec{a}]$ in terms of $[\vec{a}\ \vec{b}\ \vec{c}]$.

**Hint:**
Recall the result from expanding the inner cross product with the vector triple product rule.

**Solution:**
**Answer:** $[\vec{a}\times\vec{b}\ \ \vec{b}\times\vec{c}\ \ \vec{c}\times\vec{a}] = [\vec{a}\ \vec{b}\ \vec{c}]^2$.

- It is the square of the original box product, hence always non-negative.
- It equals zero exactly when $\vec{a}, \vec{b}, \vec{c}$ are coplanar.
- Trap: squaring is essential; the expression is not $[\vec{a}\ \vec{b}\ \vec{c}]$ itself, and its sign cannot be negative.

## Card 9

- **Type:** derivation
- **Difficulty:** medium
- **Tags:** tetrahedron, volume-factor, pyramid
- **Source:** Tetrahedron: Volume, Centroid, and Geometry

**Front:**
Derive why the volume of tetrahedron $OABC$ is $\frac{1}{6}|[\vec{a}\ \vec{b}\ \vec{c}]|$, starting from the pyramid volume formula.

**Hint:**
Use the triangular base area from the cross product and note that the height is the projection of the third edge onto the base normal.

**Solution:**
**Answer:** $V = \frac{1}{3}\times\frac{1}{2}|\vec{a}\times\vec{b}|\times h = \frac{1}{6}|[\vec{a}\ \vec{b}\ \vec{c}]|$.

- Base triangle $OAB$ has area $\frac{1}{2}|\vec{a}\times\vec{b}|$.
- Its normal is along $\vec{a}\times\vec{b}$; the height from $C$ is the projection of $\vec{c}$ onto that normal, so $(\text{Base area})\times h = \frac{1}{2}|(\vec{a}\times\vec{b})\cdot\vec{c}|$.
- Apply $V_{\text{pyramid}} = \frac{1}{3}(\text{Base area})(\text{Height})$ to get the factor $\frac{1}{3}\times\frac{1}{2} = \frac{1}{6}$.
- Equivalently, the tetrahedron is $\frac{1}{6}$ of the parallelepiped spanned by the same edges.

## Card 10

- **Type:** derivation
- **Difficulty:** hard
- **Tags:** gram-determinant, matrix-product, proof
- **Source:** Gram Determinant and Vector Expressions in Terms of Box Product

**Front:**
Prove that the Gram determinant of $\vec{a}, \vec{b}, \vec{c}$ equals $[\vec{a}\ \vec{b}\ \vec{c}]^2$.

**Hint:**
Treat the three vectors as rows of a matrix $A$; then form the matrix product with its transpose and take determinants.

**Solution:**
**Answer:** $\det(AA^T) = (\det A)^2 = [\vec{a}\ \vec{b}\ \vec{c}]^2$.

- Let $A$ be the $3\times 3$ matrix whose rows are the components of $\vec{a}, \vec{b}, \vec{c}$; then $\det A = [\vec{a}\ \vec{b}\ \vec{c}]$.
- In $AA^T$, the $(i,j)$-entry is the dot product of the $i$-th and $j$-th vectors, so $AA^T$ is exactly the pairwise dot-product matrix.
- Using $\det(AA^T)=\det A\cdot\det A^T$ and $\det A^T=\det A$ gives the identity.
- Consequence: the Gram determinant is always non-negative and is zero iff the vectors are coplanar.

## Card 11

- **Type:** application
- **Difficulty:** medium
- **Tags:** parallelepiped-center, tetrahedron-center, distance
- **Source:** Tetrahedron: Volume, Centroid, and Geometry

**Front:**
In parallelepiped $ABCDEFGH$ with edge lengths $AB=3$, $AD=5$, and $AE=7$, take $A$ as origin with coterminous edges $\vec{AD}=\vec{a}$, $\vec{AB}=\vec{b}$, $\vec{AE}=\vec{c}$, so $F$ has position vector $\vec{b}+\vec{c}$, $H$ has $\vec{a}+\vec{b}$, and $C$ has $\vec{a}+\vec{c}$. Find the distance between the center of the parallelepiped and the center of tetrahedron $FAHC$.

**Hint:**
Write both centers as averages of position vectors and compare the resulting expressions; the edge lengths $3,5,7$ are distractors.

**Solution:**
**Answer:** $0$ (the two centers coincide).

- Center of parallelepiped: $\vec{G}_{\text{par}} = \dfrac{\vec{a}+\vec{b}+\vec{c}}{2}$.
- Center of tetrahedron $FAHC$: $\vec{G}_{\text{tet}} = \dfrac{(\vec{b}+\vec{c})+\vec{0}+(\vec{a}+\vec{b})+(\vec{a}+\vec{c})}{4} = \dfrac{2(\vec{a}+\vec{b}+\vec{c})}{4} = \dfrac{\vec{a}+\vec{b}+\vec{c}}{2}$.
- Both position vectors are identical, so the distance is $0$.
- Trap: the given edge lengths $3,5,7$ do not enter the center calculation; do not attempt coordinate geometry with them unnecessarily.

## Card 12

- **Type:** application
- **Difficulty:** hard
- **Tags:** perpendicularity, tetrahedron, box-product
- **Source:** Tetrahedron: Volume, Centroid, and Geometry

**Front:**
In tetrahedron $ABCD$, $\vec{AB}=\vec{a}$, $\vec{PB}=\vec{b}$, $\vec{AP}=\vec{c}$, and $\vec{CD}=\vec{d}$, where $P$ is the foot of the perpendicular from $A$ to the plane of $\triangle BCD$ (inside the triangle). Which statements are always correct? (A) $\vec{d}\times\vec{b}$ is parallel to $\vec{c}$; (B) $\vec{d}\times\vec{b}$ is not parallel to $\vec{c}$; (C) $(\vec{a}\times\vec{c})\cdot\vec{d}=0$; (D) $(\vec{a}\times\vec{c})\cdot\vec{d}\neq 0$.

**Hint:**
In the plane $BCD$, identify two non-collinear edge vectors whose cross product gives the plane normal; then compare that normal with $\vec{AP}$.

**Solution:**
**Answer:** (A) and (D).

- $\vec{CD}=\vec{d}$ and $\vec{PB}=\vec{b}$ lie in plane $BCD$ and are non-collinear ($P$ inside $\triangle BCD$), so $\vec{d}\times\vec{b}$ is normal to plane $BCD$.
- Since $AP\perp$ plane $BCD$, $\vec{AP}=\vec{c}$ is also normal to plane $BCD$; hence $\vec{d}\times\vec{b}\parallel\vec{c}$, making (A) true and (B) false.
- $(\vec{a}\times\vec{c})\cdot\vec{d} = [\vec{a}\ \vec{c}\ \vec{d}]$: the plane $ABP$ intersects plane $BCD$ along $PB$, and $\vec{d}$ is a side of $\triangle BCD$ not parallel to $PB$ in general, so this box product is non-zero, making (D) true and (C) false.
- Trap: a normal vector and the perpendicular from a point to a plane are parallel, not perpendicular.

## Card 13

- **Type:** application
- **Difficulty:** medium
- **Tags:** tetrahedron-volume, box-product, determinant
- **Source:** Tetrahedron: Volume, Centroid, and Geometry

**Front:**
The volume of a parallelepiped with coterminous edges $\vec{a}, \vec{b}, \vec{c}$ is $12$ cubic units. Find the volume of the tetrahedron with coterminous edges $\vec{a}-\vec{b}$, $\vec{b}-\vec{c}$, and $\vec{a}+\vec{b}-\vec{c}$.

**Hint:**
Express the new box product using a coefficient determinant in the basis $\{\vec{a},\vec{b},\vec{c}\}$, then apply the tetrahedron volume factor.

**Solution:**
**Answer:** $2$ cubic units.

- Given $|[\vec{a}\ \vec{b}\ \vec{c}]| = 12$; the new box product is $\begin{vmatrix} 1 & -1 & 0 \\ 0 & 1 & -1 \\ 1 & 1 & -1 \end{vmatrix}[\vec{a}\ \vec{b}\ \vec{c}]$.
- Determinant $= 1(-1+1) - (-1)(0+1) + 0 = 1$, so the new box product equals $[\vec{a}\ \vec{b}\ \vec{c}]$.
- $V_{\text{tet}} = \frac{1}{6}|[\vec{a}\ \vec{b}\ \vec{c}]| = \frac{12}{6} = 2$ cubic units.
- Trap: the volume is $\frac{1}{6}$ of the parallelepiped volume, not $\frac{1}{2}$ or $\frac{1}{3}$.

## Card 14

- **Type:** application
- **Difficulty:** medium
- **Tags:** cross-product-basis, coefficients, dot-product
- **Source:** Gram Determinant and Vector Expressions in Terms of Box Product

**Front:**
If $\vec{w} = \alpha(\vec{a}\times\vec{b}) + \beta(\vec{b}\times\vec{c}) + \gamma(\vec{c}\times\vec{a})$, $[\vec{a}\ \vec{b}\ \vec{c}] = 2$, and $\vec{w}\cdot(\vec{a}+\vec{b}+\vec{c}) = 8$, find $\alpha+\beta+\gamma$.

**Hint:**
Dot $\vec{w}$ separately with $\vec{c}$, $\vec{a}$, and $\vec{b}$ to isolate each coefficient, then add the three results.

**Solution:**
**Answer:** $\alpha+\beta+\gamma = 4$.

- Dot with $\vec{c}$: $\vec{w}\cdot\vec{c} = \alpha[\vec{a}\ \vec{b}\ \vec{c}] = 2\alpha$, so $\alpha = \frac{1}{2}(\vec{w}\cdot\vec{c})$.
- Similarly $\beta = \frac{1}{2}(\vec{w}\cdot\vec{a})$ and $\gamma = \frac{1}{2}(\vec{w}\cdot\vec{b})$.
- Add: $\alpha+\beta+\gamma = \frac{1}{2}\,\vec{w}\cdot(\vec{a}+\vec{b}+\vec{c}) = \frac{1}{2}(8) = 4$.
- Trap: match each coefficient with the correct dot product—$\alpha$ pairs with $\vec{c}$, $\beta$ with $\vec{a}$, and $\gamma$ with $\vec{b}$.

## Card 15

- **Type:** comparison
- **Difficulty:** easy
- **Tags:** volume-comparison, parallelepiped, tetrahedron
- **Source:** Quick Formula Summary

**Front:**
Compare the volumes of a parallelepiped and a tetrahedron built on the same three coterminous edges $\vec{a}, \vec{b}, \vec{c}$. Give both formulas and their ratio.

**Hint:**
Compare how the base areas differ between the two solids and recall the pyramid volume factor.

**Solution:**
**Answer:** $V_{\text{par}} = |[\vec{a}\ \vec{b}\ \vec{c}]|$ and $V_{\text{tet}} = \frac{1}{6}|[\vec{a}\ \vec{b}\ \vec{c}]|$, so the ratio is $6:1$.

- The parallelepiped volume is the full base area $|\vec{a}\times\vec{b}|$ times height.
- The tetrahedron uses half that base area and the factor $\frac{1}{3}$ for a pyramid, giving $\frac{1}{6}$ of the box volume.
- Trap: both require the absolute value because the box product can be negative.

## Card 16

- **Type:** comparison
- **Difficulty:** medium
- **Tags:** box-product, gram-determinant, sign
- **Source:** Gram Determinant and Vector Expressions in Terms of Box Product

**Front:**
Compare the scalar triple product $[\vec{a}\ \vec{b}\ \vec{c}]$ with the Gram determinant of $\vec{a}, \vec{b}, \vec{c}$ in terms of sign and zero condition.

**Hint:**
One is a signed box product; the other equals its square.

**Solution:**
**Answer:** $[\vec{a}\ \vec{b}\ \vec{c}]$ is signed (positive, negative, or zero), while the Gram determinant equals $[\vec{a}\ \vec{b}\ \vec{c}]^2 \geq 0$; both vanish exactly when the vectors are coplanar.

- A negative box product indicates a left-handed orientation, not zero volume.
- Squaring removes orientation information, so the Gram determinant cannot distinguish handedness.
- Trap: a zero Gram determinant and a zero box product test the same coplanarity condition, but a negative box product does not make the Gram determinant negative.

## Card 17

- **Type:** trap
- **Difficulty:** easy
- **Tags:** tetrahedron-volume, factor, common-mistake
- **Source:** Common Mistakes and JEE Traps

**Front:**
A student computes the volume of a tetrahedron with coterminous edges $\vec{a}, \vec{b}, \vec{c}$ as $\frac{1}{2}|[\vec{a}\ \vec{b}\ \vec{c}]|$, by analogy with the triangle area formula. Identify the mistake and give the correct factor.

**Hint:**
Start from the pyramid volume formula and the triangular base area; combine the two fractions.

**Solution:**
**Answer:** The mistake is using $\frac{1}{2}$; the correct volume is $\frac{1}{6}|[\vec{a}\ \vec{b}\ \vec{c}]|$.

- Base triangle area $= \frac{1}{2}|\vec{a}\times\vec{b}|$; pyramid volume $= \frac{1}{3}(\text{Base area})(\text{Height})$.
- Multiplying: $\frac{1}{3}\times\frac{1}{2} = \frac{1}{6}$.
- Trap: $\frac{1}{2}$ applies to a triangle's area, not to a tetrahedron's volume; the tetrahedron is $\frac{1}{6}$ of the parallelepiped.

## Card 18

- **Type:** trap
- **Difficulty:** medium
- **Tags:** tetrahedron-volume, position-vectors, coterminous-edges
- **Source:** Common Mistakes and JEE Traps

**Front:**
If $\vec{a}, \vec{b}, \vec{c}, \vec{d}$ are position vectors of tetrahedron vertices $A, B, C, D$ and $D$ is not the origin, why is $\frac{1}{6}|[\vec{a}\ \vec{b}\ \vec{c}]|$ wrong, and what is the correct expression?

**Hint:**
The box product formula requires three edges meeting at one vertex, not position vectors measured from an unrelated origin.

**Solution:**
**Answer:** Because $\vec{a}, \vec{b}, \vec{c}$ are not coterminous edges from a single vertex; the correct volume is $\frac{1}{6}|[\vec{a}-\vec{d}\ \ \vec{b}-\vec{d}\ \ \vec{c}-\vec{d}]|$.

- Form three edge vectors from a common vertex, for example $\vec{DA}=\vec{a}-\vec{d}$, $\vec{DB}=\vec{b}-\vec{d}$, $\vec{DC}=\vec{c}-\vec{d}$.
- Then apply $V = \frac{1}{6}|[\vec{DA}\ \vec{DB}\ \vec{DC}]|$.
- Trap: the box product of raw position vectors only works when the fourth vertex is at the origin.

## Card 19

- **Type:** diagram
- **Difficulty:** medium
- **Tags:** tetrahedron-centroid, concurrency, figure
- **Source:** Tetrahedron: Volume, Centroid, and Geometry
- **Asset:** content/jee/mathematics/three-dimensional-geometry/assets/tetrahedron-centroid.webp

**Front:**
The figure shows lines drawn from each vertex of a tetrahedron to the centroid of the opposite face, meeting at one point. Name this point and state another family of lines that also passes through it.

**Hint:**
The concurrency point has the same name as the balancing point of the four vertices; think about segments joining midpoints of opposite edges.

**Solution:**
**Answer:** The point is the **center (centroid)** of the tetrahedron; the lines joining the midpoints of each pair of opposite edges also pass through it.

- In the figure, each vertex is joined to the centroid of the opposite triangular face, and these lines are concurrent.
- The three pairs of opposite edges are $(AB,CD)$, $(AC,BD)$, and $(AD,BC)$; the lines joining their midpoints concur at the same point.
- Trap: the concurrence point is not a face centroid; it is the common center of the whole tetrahedron.

## Card 20

- **Type:** quiz
- **Difficulty:** medium
- **Tags:** quick-check, tetrahedron-volume, sum-identity
- **Source:** Quick Check (Try It Yourself)

**Front:**
If the volume of a parallelepiped with coterminous edges $\vec{a}, \vec{b}, \vec{c}$ is $18$ cubic units, find the volume of the tetrahedron with coterminous edges $\vec{a}+\vec{b}$, $\vec{b}+\vec{c}$, and $\vec{c}+\vec{a}$.

**Hint:**
Use the sum identity for the box product of the pairwise sums, then convert from parallelepiped to tetrahedron volume.

**Solution:**
**Answer:** $6$ cubic units.

- Given $|[\vec{a}\ \vec{b}\ \vec{c}]| = 18$; and $[\vec{a}+\vec{b}\ \ \vec{b}+\vec{c}\ \ \vec{c}+\vec{a}] = 2[\vec{a}\ \vec{b}\ \vec{c}]$.
- $V_{\text{tet}} = \frac{1}{6}\big|2[\vec{a}\ \vec{b}\ \vec{c}]\big| = \frac{1}{3}|[\vec{a}\ \vec{b}\ \vec{c}]| = \frac{18}{3} = 6$ cubic units.
- Trap: do not use $\frac{1}{6}$ of $18$ directly; the new edges double the box product before the $\frac{1}{6}$ factor is applied.
