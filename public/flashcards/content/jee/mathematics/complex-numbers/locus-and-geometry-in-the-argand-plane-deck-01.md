---
deckId: "jee-mathematics-complex-numbers-locus-and-geometry-in-the-argand-plane-deck-01"
lessonId: "jee-mathematics-complex-numbers-locus-and-geometry-in-the-argand-plane"
title: "Locus and Geometry in the Argand Plane Deck 1"
subject: "Mathematics"
chapter: "Complex Numbers"
description: "Core concepts, distance formula, triangle inequality, locus of perpendicular bisectors, circles, discs, and half-planes in the Argand plane."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [argand-plane, distance, modulus]
- **Source:** lesson

**Front:** What geometric interpretation does the modulus of the difference of two complex numbers, $|z_1 - z_2|$, represent in the Argand plane?

**Hint:** Think about Cartesian coordinates $(x_1, y_1)$ and $(x_2, y_2)$ and the formula for the length of a line segment connecting two points.

**Solution:**
**Answer:** Euclidean distance
1. Let $z_1 = x_1 + iy_1$ and $z_2 = x_2 + iy_2$.
2. The difference vector is $z_1 - z_2 = (x_1 - x_2) + i(y_1 - y_2)$.
3. Taking the modulus gives $|z_1 - z_2| = \sqrt{(x_1 - x_2)^2 + (y_1 - y_2)^2}$, which is the straight-line Euclidean distance between the points $P(z_1)$ and $Q(z_2)$.

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [triangle-inequality, modulus]
- **Source:** lesson

**Front:** State the triangle inequality bounds for the modulus of the sum and difference of two complex numbers $z_1$ and $z_2$.

**Hint:** Relate the sides of a triangle formed by the origin, $z_1$, and $z_1 + z_2$.

**Solution:**
**Answer:** $||z_1| - |z_2|| \le |z_1 \pm z_2| \le |z_1| + |z_2|$
1. The sum of two sides of a triangle is never less than the third side: $|z_1 + z_2| \le |z_1| + |z_2|$.
2. Replacing $z_2$ with $-z_2$ gives $|z_1 - z_2| \le |z_1| + |z_2|$.
3. The lower bound comes from reverse triangle inequality: $||z_1| - |z_2|| \le |z_1 \pm z_2|$.

## Card 3
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [triangle-inequality, minimum-value]
- **Source:** lesson

**Front:** What is the minimum value of $|z| + |z - 1|$ for any complex number $z$, and under what geometric condition does equality hold?

**Hint:** Use the property $|z - 1| = |1 - z|$ and apply the triangle inequality $|a| + |b| \ge |a + b|$.

**Solution:**
**Answer:** Minimum value is $1$ when $z$ lies on the line segment $[0, 1]$.
1. Rewrite $|z| + |z - 1|$ as $|z| + |1 - z|$.
2. By the triangle inequality, $|z| + |1 - z| \ge |z + (1 - z)| = |1| = 1$.
3. Equality holds if and only if $0$, $z$, and $1$ are collinear with $z$ between $0$ and $1$.

## Card 4
- **Type:** application
- **Difficulty:** medium
- **Tags:** [triangle-inequality, minimum-value]
- **Source:** lesson

**Front:** Find the minimum value of $|1 + z| + |1 - z|$ for any complex number $z$.

**Hint:** Group the terms inside a single application of the triangle inequality to eliminate $z$.

**Solution:**
**Answer:** $2$
1. Apply the triangle inequality to the two quantities $(1 + z)$ and $(1 - z)$: $|1 + z| + |1 - z| \ge |(1 + z) + (1 - z)|$.
2. Simplify the sum inside the modulus: $|(1 + z) + (1 - z)| = |2| = 2$.
3. Equality holds when $z$ lies on the real segment $[-1, 1]$, giving a minimum value of $2$.

## Card 5
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [perpendicular-bisector, locus]
- **Source:** lesson

**Front:** What locus in the Argand plane is represented by the equation $|z - z_1| = |z - z_2|$?

**Hint:** Think about points equidistant from two fixed points in a 2D plane.

**Solution:**
**Answer:** Perpendicular bisector of the line segment joining $z_1$ and $z_2$
1. The equation states that the distance from $z$ to $z_1$ equals the distance from $z$ to $z_2$.
2. Geometrically, the set of all points equidistant from two fixed points is the perpendicular bisector of the segment connecting them.
3. Algebraically, squaring both sides yields a linear equation in $x$ and $y$ representing this line.

## Card 6
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [perpendicular-bisector, algebraic-proof]
- **Source:** lesson

**Front:** Starting from $|z - z_1| = |z - z_2|$, show how to obtain the complex algebraic form of the perpendicular bisector using $w\bar{w} = |w|^2$.

**Hint:** Square both sides and expand $(z - z_1)(\bar{z} - \bar{z}_1)$.

**Solution:**
**Answer:** $z(\bar{z}_2 - \bar{z}_1) + \bar{z}(z_2 - z_1) + |z_1|^2 - |z_2|^2 = 0$
1. Square both sides: $(z - z_1)(\bar{z} - \bar{z}_1) = (z - z_2)(\bar{z} - \bar{z}_2)$.
2. Expand terms: $z\bar{z} - z\bar{z}_1 - \bar{z}z_1 + |z_1|^2 = z\bar{z} - z\bar{z}_2 - \bar{z}z_2 + |z_2|^2$.
3. Cancel $z\bar{z}$ and group terms by $z$ and $\bar{z}$ to get the linear symmetric form.

## Card 7
- **Type:** application
- **Difficulty:** easy
- **Tags:** [locus, perpendicular-bisector]
- **Source:** lesson

**Front:** Find the locus of $z$ satisfying $\left|\frac{z - i}{z + i}\right| = 1$.

**Hint:** Cross-multiply and interpret the resulting distance equation.

**Solution:**
**Answer:** The $x$-axis (real axis)
1. Since $z \neq -i$, cross-multiply to get $|z - i| = |z + i|$.
2. This represents points equidistant from $i$ $(0, 1)$ and $-i$ $(0, -1)$.
3. Substituting $z = x + iy$ gives $x^2 + (y - 1)^2 = x^2 + (y + 1)^2 \implies 4y = 0 \implies y = 0$.

## Card 8
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [logarithmic-inequality, domain-exclusion]
- **Source:** lesson

**Front:** When solving $\log_{0.5} |z - 2| > \log_{0.5} |z - i|$, why must $(2, 0)$ be explicitly excluded from the resulting half-plane $4x - 2y > 3$?

**Hint:** Check the domain condition required for the logarithm argument to be strictly positive.

**Solution:**
**Answer:** Because the logarithm argument must be strictly positive, requiring $z \neq 2$, and $(2, 0)$ satisfies $4x - 2y > 3$.
1. Base $0.5 < 1$ reverses the inequality to $|z - 2| < |z - i|$, which simplifies to $4x - 2y > 3$.
2. For $\log_{0.5} |z - 2|$ to be defined, we must have $|z - 2| > 0$, meaning $z \neq 2$.
3. Testing $z = 2$ $(2, 0)$ in $4x - 2y > 3$ gives $8 > 3$ (true), so $(2, 0)$ falls inside the region and must be manually excluded.

## Card 9
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [circle, disc, annulus]
- **Source:** lesson

**Front:** What geometric region is represented by the inequality $|z - z_0| \le r$ (where $r > 0$)?

**Hint:** Consider both the boundary curve and its interior points.

**Solution:**
**Answer:** Closed disc
1. The equation $|z - z_0| = r$ represents a circle with center $z_0$ and radius $r$.
2. The inequality $\le$ includes all points whose distance from $z_0$ is less than or equal to $r$.
3. Thus, it represents the circle together with its interior (the closed disc).

## Card 10
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [circle, annulus, ring]
- **Source:** lesson

**Front:** What region in the Argand plane is defined by $r_1 \le |z - z_0| \le r_2$ with $0 < r_1 < r_2$?

**Hint:** Think about two concentric circles centered at $z_0$.

**Solution:**
**Answer:** Annulus (ring)
1. The inner boundary is the circle $|z - z_0| = r_1$.
2. The outer boundary is the circle $|z - z_0| = r_2$.
3. The inequality includes all points lying between these two concentric circles, forming an annulus.

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [logarithmic-modulus-inequality, exterior-circle]
- **Source:** lesson

**Front:** If $\log_{1/2}\left(\frac{|z - 1| + 4}{3|z - 1| - 2}\right) > 1$ with $|z - 1| \neq \frac{2}{3}$, describe the resulting locus of $z$.

**Hint:** Rewrite $1$ as $\log_{1/2}(1/2)$, reverse the inequality due to base $< 1$, and simplify.

**Solution:**
**Answer:** Exterior of the circle $|z - 1| = 10$
1. Domain requirement $3|z - 1| - 2 > 0 \implies |z - 1| > \frac{2}{3}$.
2. Inequality becomes $\frac{|z - 1| + 4}{3|z - 1| - 2} < \frac{1}{2}$ (reversing because base $1/2 < 1$).
3. Cross-multiplying yields $2|z - 1| + 8 < 3|z - 1| - 2 \implies |z - 1| > 10$, which is the exterior of the circle centered at $1$ with radius $10$.

## Card 12
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [disc, minimum-modulus, trap]
- **Source:** lesson

**Front:** For the closed disc $|z + 3| \le 3$, why is the minimum value of $|z + 1|$ equal to $0$ rather than $3 - 2 = 1$?

**Hint:** Check whether the target point $-1$ lies inside or outside the disc.

**Solution:**
**Answer:** Because the point $-1$ lies *inside* the disc, allowing $z = -1$.
1. The disc center is $C(-3, 0)$ and radius is $r = 3$.
2. The distance from center $C(-3, 0)$ to target point $A(-1, 0)$ is $CA = |-1 - (-3)| = 2$.
3. Since $CA = 2 < r = 3$, $A$ is inside the disc; we can choose $z = -1$, making $|z + 1| = 0$. The formula $r - d$ only applies to points outside.

## Card 13
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [apollonius-circle, ratio-distances]
- **Source:** lesson

**Front:** What geometric curve is represented by $\left|\frac{z - z_1}{z - z_2}\right| = k$, where $k > 0$ and $k \neq 1$?

**Hint:** Compare this to the case when $k = 1$ (perpendicular bisector).

**Solution:**
**Answer:** Apollonius circle
1. When $k = 1$, the locus is a straight line (perpendicular bisector).
2. When $k \neq 1$, the ratio of distances from $z$ to two fixed points $z_1$ and $z_2$ is constant.
3. This locus is a circle known as the Apollonius circle.

## Card 14
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [apollonius-circle, diameter-endpoints]
- **Source:** lesson

**Front:** How do you find the endpoints of the diameter of the Apollonius circle $\left|\frac{z - z_1}{z - z_2}\right| = k$ ($k \neq 1$) along the line joining $z_1$ and $z_2$?

**Hint:** Use internal and external division formulas in the ratio $k : 1$.

**Solution:**
**Answer:** $z_{\text{int}} = \frac{z_1 + k z_2}{1 + k}$ and $z_{\text{ext}} = \frac{z_1 - k z_2}{1 - k}$
1. The line connecting $z_1$ and $z_2$ intersects the Apollonius circle at two points where the distance ratio is $k$.
2. One point divides segment $z_1 z_2$ internally in ratio $k:1$.
3. The other point divides segment $z_1 z_2$ externally in ratio $k:1$; these two points form the diameter endpoints.

## Card 15
- **Type:** application
- **Difficulty:** medium
- **Tags:** [apollonius-circle, radius-calculation]
- **Source:** lesson

**Front:** Find the radius of the circle given by $\left|\frac{z - 2}{z - 3}\right| = 2$.

**Hint:** Find internal and external division points for $z_1 = 2$, $z_2 = 3$, and $k = 2$.

**Solution:**
**Answer:** $\frac{2}{3}$
1. Internal division point: $z_{\text{int}} = \frac{1(2) + 2(3)}{1 + 2} = \frac{8}{3}$.
2. External division point: $z_{\text{ext}} = \frac{1(2) - 2(3)}{1 - 2} = 4$.
3. The radius is half the distance between diameter endpoints: $r = \frac{1}{2}\left|4 - \frac{8}{3}\right| = \frac{1}{2} \cdot \frac{4}{3} = \frac{2}{3}$.

## Card 16
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [diameter-form-circle, thales-theorem]
- **Source:** lesson

**Front:** What geometric property of a circle does the equation $|z - z_1|^2 + |z - z_2|^2 = |z_1 - z_2|^2$ represent?

**Hint:** Recall Thales' theorem about an angle subtended by a diameter in a semicircle.

**Solution:**
**Answer:** Circle with $z_1$ and $z_2$ as extremities of a diameter
1. By the Pythagorean theorem in $\triangle APB$, $PA^2 + PB^2 = AB^2$.
2. This translates to $|z - z_1|^2 + |z - z_2|^2 = |z_1 - z_2|^2$.
3. The angle subtended by the diameter at any point on the circle is $90^\circ$.

## Card 17
- **Type:** application
- **Difficulty:** easy
- **Tags:** [diameter-form-circle, parameter-matching]
- **Source:** lesson

**Front:** If $|z - (2 + 3i)|^2 + |z - (4 + 3i)|^2 = k$ represents a circle with $z_1 = 2 + 3i$ and $z_2 = 4 + 3i$ as diameter endpoints, find $k$.

**Hint:** Match the equation to the standard diameter-form identity $|z - z_1|^2 + |z - z_2|^2 = |z_1 - z_2|^2$.

**Solution:**
**Answer:** $4$
1. The standard diameter form equates the sum of squared distances to the square of the distance between diameter endpoints.
2. Here $k = |z_1 - z_2|^2 = |(2 + 3i) - (4 + 3i)|^2$.
3. $|-2|^2 = 4$, so $k = 4$.

## Card 18
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [ellipse, foci, sum-of-distances]
- **Source:** lesson

**Front:** What locus is represented by $|z - z_1| + |z - z_2| = c$ when $c > |z_1 - z_2|$?

**Hint:** Think about the standard geometric definition of an ellipse using two foci.

**Solution:**
**Answer:** Ellipse
1. The sum of distances from any point $z$ to two fixed foci $z_1$ and $z_2$ is constant ($c$).
2. When this constant $c$ is strictly greater than the distance between the foci $|z_1 - z_2|$, the curve is an ellipse.
3. The foci are at $z_1$ and $z_2$, and the major axis length is $2a = c$.

## Card 19
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [ellipse, degenerate-locus, trap]
- **Source:** lesson

**Front:** What does the locus $|3z - 2| + |3z + 2| = 4$ represent in the Argand plane?

**Hint:** Factor out $3$ and compare the constant $c$ with the distance between the foci $z_1$ and $z_2$.

**Solution:**
**Answer:** A line segment
1. Dividing by $3$ gives $\left|z - \frac{2}{3}\right| + \left|z + \frac{2}{3}\right| = \frac{4}{3}$.
2. The distance between the foci $\frac{2}{3}$ and $-\frac{2}{3}$ is $\frac{4}{3}$.
3. Since $c = |z_1 - z_2|$, the ellipse degenerates into the line segment joining $\left(-\frac{2}{3}, 0\right)$ and $\left(\frac{2}{3}, 0\right)$.

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz, locus, perpendicular-bisector]
- **Source:** lesson

**Front:** Which of the following best describes the locus of $z$ satisfying $|z - 1 - i| = |z + 1 + i|$ in the Argand plane?

**Hint:** Rewrite the equation as distance from $1 + i$ equal to distance from $-1 - i$.

**Solution:**
**Answer:** The line $y = -x$ (perpendicular bisector of $1+i$ and $-1-i$)
1. The equation states $|z - (1 + i)| = |z - (-1 - i)|$, which is the perpendicular bisector of $A(1, 1)$ and $B(-1, -1)$.
2. The midpoint of $AB$ is $(0, 0)$, and the slope of line $AB$ is $1$, so the perpendicular bisector has slope $-1$.
3. Thus, the equation of the locus is $y = -x$.
