---
deckId: "jee-mathematics-circle-miscellaneous-jee-illustrations-deck-02"
lessonId: "jee-mathematics-circle-miscellaneous-jee-illustrations"
title: "Miscellaneous JEE Illustrations Deck 2"
subject: "Mathematics"
chapter: "Circle"
description: "Covers orthogonal circles, circumcircles of tangent triangles, chord of contact loci, incircles of trapeziums, and equilateral triangle incircles."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [orthogonality, circles, intersection-angle]
- **Source:** miscellaneous-jee-illustrations.md

**Front:**
What condition must two circles $x^2 + y^2 + 2g_1x + 2f_1y + c_1 = 0$ and $x^2 + y^2 + 2g_2x + 2f_2y + c_2 = 0$ satisfy in order to intersect orthogonally (at $90^\circ$)?

**Hint:**
The sum of twice the product of their $x$-coefficients and $y$-coefficients must equal the sum of their constant terms.

**Solution:**
**Answer:**
1. Orthogonality condition: $2g_1g_2 + 2f_1f_2 = c_1 + c_2$.
2. This ensures that the tangent at their point of intersection passes through the centre of the other circle.

---

## Card 2
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [circumcircle, tangent-triangle, diameter-form]
- **Source:** miscellaneous-jee-illustrations.md

**Front:**
From an external point $P$, tangents are drawn to a circle with centre $O$, touching it at $A$ and $B$. What is the geometric property of the circumcircle of triangle $PAB$, and what serves as its diameter?

**Hint:**
Since $\angle OAP = \angle OBP = 90^\circ$, consider the concyclicity of $O, A, P, B$.

**Solution:**
**Answer:**
1. The points $O, A, P, B$ are concyclic.
2. The line segment $OP$ serves as the diameter of the circumcircle of $\triangle PAB$.

---

## Card 3
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [family-of-circles, orthogonality, radical-axis]
- **Source:** miscellaneous-jee-illustrations.md

**Front:**
How do you find the equation of a circle passing through the intersection of $S_1 = 0$ and $S_2 = 0$ and orthogonal to a third circle $S_3 = 0$?

**Hint:**
Write the family as $S_1 + \lambda(S_2 - S_1) = 0$, extract $g_1, f_1, c_1$ in terms of $\lambda$, and apply the orthogonality condition with $S_3$.

**Solution:**
**Answer:**
1. Set up the family of circles: $S_1 + \lambda(S_2 - S_1) = 0$.
2. Identify $g_1, f_1, c_1$ for the family member and $g_2, f_2, c_2$ for $S_3$.
3. Apply $2g_1g_2 + 2f_1f_2 = c_1 + c_2$ to solve for $\lambda$ and substitute back.

---

## Card 4
- **Type:** application
- **Difficulty:** medium
- **Tags:** [circumcircle, tangent-triangle, diameter-form]
- **Source:** miscellaneous-jee-illustrations.md

**Front:**
Tangents drawn from $P(1, 8)$ to the circle $x^2 + y^2 - 6x - 4y - 11 = 0$ touch at $A$ and $B$. How do you find the circumcircle of $\triangle PAB$?

**Hint:**
Find the circle's centre $O(3, 2)$ and use $OP$ as the diameter in the two-point circle equation.

**Solution:**
**Answer:**
1. The centre of the given circle is $O(3, 2)$.
2. The circumcircle of $\triangle PAB$ has diameter $OP$ with endpoints $P(1, 8)$ and $O(3, 2)$.
3. Equation: $(x - 1)(x - 3) + (y - 8)(y - 2) = 0 \implies x^2 + y^2 - 4x - 10y + 19 = 0$.

---

## Card 5
- **Type:** application
- **Difficulty:** hard
- **Tags:** [locus, circumcentre, tangent-triangle]
- **Source:** miscellaneous-jee-illustrations.md

**Front:**
Tangents $TP$ and $TQ$ are drawn from $T$ on the line $px + qy = r$ to $x^2 + y^2 = a^2$. What is the locus of the circumcentre of $\triangle TPQ$?

**Hint:**
The circumcentre $(h, k)$ is the midpoint of $OT$. Express $T$ in terms of $(h, k)$ and substitute into the line equation.

**Solution:**
**Answer:**
1. Circumcentre $(h, k)$ is the midpoint of $OT$, so $T = (2h, 2k)$.
2. Since $T$ lies on $px + qy = r$, substitute $x = 2h, y = 2k$: $p(2h) + q(2k) = r$.
3. Locus is $2px + 2qy = r$.

---

## Card 6
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [chord-of-contact, locus, midpoint]
- **Source:** miscellaneous-jee-illustrations.md

**Front:**
How do you find the locus of the midpoint of the chord of contact of tangents drawn from points on $4x - 5y = 20$ to $x^2 + y^2 = 9$?

**Hint:**
Write the chord equation in two ways: $T = S_1$ using midpoint $(h, k)$, and $T = 0$ using a point on the line. Equate coefficient ratios.

**Solution:**
**Answer:**
1. Chord with midpoint $(h, k)$ is $hx + ky = h^2 + k^2$.
2. Chord of contact from $\left(x_1, \frac{4x_1 - 20}{5}\right)$ is $5x_1 x + (4x_1 - 20)y = 45$.
3. Equating ratios and eliminating $x_1$ yields $20(x^2 + y^2) - 36x + 45y = 0$.

---

## Card 7
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [trapezium, incircle, equal-tangents]
- **Source:** miscellaneous-jee-illustrations.md

**Front:**
In a quadrilateral with an inscribed circle (incircle), what key property relates the tangent segments drawn from any exterior vertex to the circle?

**Hint:**
Tangents drawn from an external point to a circle are equal in length.

**Solution:**
**Answer:**
1. Tangent segments drawn from any external vertex to the circle are equal in length.
2. This allows expressing side lengths in terms of the inradius $a$ and independent segment parameters $b, c$.

---

## Card 8
- **Type:** application
- **Difficulty:** hard
- **Tags:** [trapezium, incircle, quadratic]
- **Source:** miscellaneous-jee-illustrations.md

**Front:**
Let $ABCD$ be a right trapezium of area $18$ with $AB \parallel CD$, $AB = 2CD$, and $AD \perp AB$. If an incircle touches all sides, how is the radius $a$ found?

**Hint:**
Let $AD = 2a$, $CD = a + b$, $AB = a + c$. Use area to get $a(a+b) = 6$ and $\triangle BMC$ to get $a^2 = bc$, then solve $a = 2b$.

**Solution:**
**Answer:**
1. Area condition gives $3a(a + b) = 18 \implies a(a + b) = 6$.
2. Right triangle $BMC$ gives $4a^2 = 4bc \implies a^2 = bc$.
3. Using $c = a + 2b$, solve $a^2 - ab - 2b^2 = 0 \implies a = 2b$.
4. Substituting $a = 2b$ into $a(a+b)=6$ yields $b = 1$ and $a = 2$.

---

## Card 9
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [curve-contact, parabola, circle]
- **Source:** miscellaneous-jee-illustrations.md

**Front:**
How do you algebraically determine whether a parabola $y^2 = 4x$ and a circle $x^2 + y^2 - 6x + 1 = 0$ intersect, touch, or miss each other?

**Hint:**
Substitute $y^2 = 4x$ into the circle equation and examine the roots of the resulting quadratic in $x$.

**Solution:**
**Answer:**
1. Substitute $y^2 = 4x$ into $x^2 + y^2 - 6x + 1 = 0$ to get $x^2 - 2x + 1 = 0$.
2. The quadratic has a repeated root $(x - 1)^2 = 0$, giving $x = 1$ and $y = \pm 2$.
3. A repeated root means the curves touch each other at exactly two points $(1, 2)$ and $(1, -2)$.

---

## Card 10
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [normal-line, parametric-centre, tangent]
- **Source:** miscellaneous-jee-illustrations.md

**Front:**
Given a point of contact $D(x_D, y_D)$ on a tangent line $L = 0$, what is the parametric equation for locating the circle centre $O$ at radius $r$?

**Hint:**
Use the unit vector normal to the tangent line: $\frac{x - x_D}{\cos\theta} = \frac{y - y_D}{\sin\theta} = \pm r$.

**Solution:**
**Answer:**
1. Normal vector components $(\cos\theta, \sin\theta)$ are perpendicular to the tangent line $L = 0$.
2. Centre coordinates are given by $x = x_D \pm r\cos\theta$ and $y = y_D \pm r\sin\theta$.

---

## Card 11
- **Type:** application
- **Difficulty:** hard
- **Tags:** [equilateral-triangle, incircle, normal-line]
- **Source:** miscellaneous-jee-illustrations.md

**Front:**
A circle of radius $1$ is inscribed in an equilateral triangle $PQR$. Side $PQ$ is $\sqrt{3}x + y - 6 = 0$ and contact point $D$ is $\left(\frac{3\sqrt{3}}{2}, \frac{3}{2}\right)$. If the origin and centre $O$ are on the same side of $PQ$, how do you find $O$?

**Hint:**
The normal at $D$ has slope $\frac{1}{\sqrt{3}}$ ($\theta = 30^\circ$). Use parametric normal form at distance $r = 1$ and check sign consistency with the origin.

**Solution:**
**Answer:**
1. Normal slope is $\frac{1}{\sqrt{3}} \implies \theta = 30^\circ$, so direction cosines are $\left(\frac{\sqrt{3}}{2}, \frac{1}{2}\right)$.
2. Parametric points from $D$: $(\sqrt{3}, 1)$ and $(2\sqrt{3}, 2)$.
3. Evaluating $\sqrt{3}x + y - 6$ at $(0, 0)$ gives $-6 < 0$. Point $(\sqrt{3}, 1)$ gives $-2 < 0$ (same sign), so centre is $O(\sqrt{3}, 1)$.

---

## Card 12
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [equilateral-triangle, contact-points, symmetry]
- **Source:** miscellaneous-jee-illustrations.md

**Front:**
What is the angular spacing between the radii drawn from the incentre to the three points of contact of an inscribed circle in an equilateral triangle?

**Hint:**
An equilateral triangle has $3$-fold rotational symmetry around its incentre.

**Solution:**
**Answer:**
1. The three contact points divide the circle into three equal arcs of $120^\circ$ each.
2. The radii to the contact points are spaced $120^\circ$ apart around the centre.

---

## Card 13
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [orthogonal-circles, coefficient-condition]
- **Source:** miscellaneous-jee-illustrations.md

**Front:**
Why does the orthogonality condition $2g_1g_2 + 2f_1f_2 = c_1 + c_2$ hold for two intersecting circles?

**Hint:**
Apply the Pythagorean theorem in the triangle formed by the two centres and an intersection point, using their respective radii.

**Solution:**
**Answer:**
1. In $\triangle C_1PC_2$, sides are $r_1, r_2$, and distance between centres $d$.
2. By Pythagoras theorem, $d^2 = r_1^2 + r_2^2 \implies (g_1 - g_2)^2 + (f_1 - f_2)^2 = (g_1^2 + f_1^2 - c_1) + (g_2^2 + f_2^2 - c_2)$.
3. Expanding and simplifying yields $2g_1g_2 + 2f_1f_2 = c_1 + c_2$.

---

## Card 14
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [tangent-triangle, circumcircle, diameter]
- **Source:** miscellaneous-jee-illustrations.md

**Front:**
How does the circumcircle of the tangent triangle $\triangle PAB$ differ from the original circle $S = 0$?

**Hint:**
Compare the centre and radius of $S = 0$ with the circumcircle whose diameter is $OP$.

**Solution:**
**Answer:**
1. The original circle $S = 0$ has centre $O$ and radius $r$.
2. The circumcircle of $\triangle PAB$ passes through $O, A, P, B$ and has $OP$ as its diameter, so its centre is the midpoint of $OP$ and its radius is $\frac{OP}{2}$.

---

## Card 15
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [family-of-circles, orthogonality, lambda]
- **Source:** miscellaneous-jee-illustrations.md

**Front:**
What is a common calculation error when finding a circle through the intersection of two circles that is orthogonal to a third circle, and how do you avoid it?

**Hint:**
Check coefficient extraction for $g_1, f_1, c_1$ in the family equation.

**Solution:**
**Answer:**
1. *Wrong:* Forgetting to divide the $x$ and $y$ coefficients of the family equation by $2$ when identifying $g_1$ and $f_1$.
2. *Right:* Always write the family in standard form $x^2 + y^2 + 2g_1x + 2f_1y + c_1 = 0$ before applying $2g_1g_2 + 2f_1f_2 = c_1 + c_2$.

---

## Card 16
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [orthogonal-circles, assets, right-angles]
- **Source:** miscellaneous-jee-illustrations.md
- **Asset:** assets/orthogonal-circles.webp

**Front:**
According to the diagram of orthogonal circles, what happens to the tangents at the intersection point of two orthogonal circles?

**Hint:**
Recall the geometric definition of orthogonality between curves.

**Solution:**
**Answer:**
1. The tangent to one circle at the point of intersection passes through the centre of the other circle.
2. The radii drawn to the point of intersection from the two respective centres are perpendicular to each other ($90^\circ$).

---

## Card 17
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [homothetic-centers, assets, common-tangents]
- **Source:** miscellaneous-jee-illustrations.md
- **Asset:** assets/circles-homothetic-centers.webp

**Front:**
Based on the common tangents and homothetic centres diagram, what do the external and internal centres of similitude represent?

**Hint:**
Look at where direct and transverse common tangents intersect.

**Solution:**
**Answer:**
1. The external centre of similitude is the intersection point of direct (external) common tangents.
2. The internal centre of similitude is the intersection point of transverse (internal) common tangents.

---

## Card 18
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [orthogonality, family-of-circles, calculation]
- **Source:** miscellaneous-jee-illustrations.md

**Front:**
The circle passing through the intersection of $x^2 + y^2 - 2x - 6y + 6 = 0$ and $x^2 + y^2 + 2x - 6y + 6 = 0$ that is orthogonal to $x^2 + y^2 + 4x + 6y + 4 = 0$ has what $x$-coefficient in its equation?

**Hint:**
Write family $S_1 + \lambda(S_2 - S_1) = 0$, find $\lambda = 4$, and plug back into the $x$-coefficient $4\lambda - 2$.

**Solution:**
**Answer:**
1. Family is $x^2 + y^2 + (4\lambda - 2)x - 6y + 6 = 0$.
2. Solving orthogonality with $S_3$ gives $\lambda = 4$.
3. Substituting $\lambda = 4$ gives the $x$-coefficient $4(4) - 2 = 14$, so the equation is $x^2 + y^2 + 14x - 6y + 6 = 0$.

---

## Card 19
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [circumcircle, tangent-triangle, diameter-form]
- **Source:** miscellaneous-jee-illustrations.md

**Front:**
Tangents drawn from $P(1, 8)$ to $x^2 + y^2 - 6x - 4y - 11 = 0$ touch at $A$ and $B$. What is the constant term in the equation of the circumcircle of $\triangle PAB$?

**Hint:**
The circumcircle has $OP$ as diameter, where $O(3, 2)$ and $P(1, 8)$. The constant term is $x_1 x_2 + y_1 y_2$.

**Solution:**
**Answer:**
1. Diameter endpoints are $(1, 8)$ and $(3, 2)$.
2. Equation is $(x - 1)(x - 3) + (y - 8)(y - 2) = 0$.
3. Expanding gives $x^2 + y^2 - 4x - 10y + 19 = 0$, so the constant term is $19$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [trapezium, incircle, radius]
- **Source:** miscellaneous-jee-illustrations.md

**Front:**
A right trapezium $ABCD$ has area $18$, $AB \parallel CD$, $AB = 2CD$, and $AD \perp AB$. If an inscribed circle touches all its sides, what is its radius?

**Hint:**
Use area relation $a(a+b) = 6$ and right triangle relation $a^2 = bc$ with $c = a+2b$ to find $a = 2b = 2$.

**Solution:**
**Answer:**
1. Let radius be $a$. Area condition gives $3a(a + b) = 18 \implies a(a + b) = 6$.
2. Perpendicular drop gives $a^2 = bc = b(a + 2b) \implies a = 2b$.
3. Substituting $a = 2b$ into $a(a+b)=6$ yields $b = 1$, so radius $a = 2$.
