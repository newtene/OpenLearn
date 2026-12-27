---
deckId: "jee-mathematics-circle-miscellaneous-jee-illustrations-deck-01"
lessonId: "jee-mathematics-circle-miscellaneous-jee-illustrations"
title: "Miscellaneous JEE Illustrations Deck 1"
subject: "Mathematics"
chapter: "Circle"
description: "Covers line-circle intersection conditions, chord geometry, circles touching axes, and shortest radius circles."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [line-circle, intersection, geometry]
- **Source:** miscellaneous-jee-illustrations.md

**Front:**
What geometric condition determines whether a line $L = 0$ intersects a circle of radius $r$ with centre $C$ at two distinct points, touches it, or misses it entirely?

**Hint:**
Compare the perpendicular distance $p$ from the centre $C$ to the line $L$ with the radius $r$.

**Solution:**
**Answer:**
1. If $p > r$, the line misses the circle.
2. If $p = r$, the line is a tangent touching the circle.
3. If $0 \le p < r$, the line intersects the circle at two distinct points (secant).

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [chord, central-angle, trigonometry]
- **Source:** miscellaneous-jee-illustrations.md

**Front:**
For a chord $AB$ of a circle with centre $O$ and radius $r$, if the chord subtends a central angle $\theta$, what are the expressions for the perpendicular distance $OM$ from the centre to the chord and the length of the chord $AB$?

**Hint:**
Drop a perpendicular from the centre to bisect the chord and the central angle $\theta$, then use right-triangle trigonometry in $\triangle OMA$.

**Solution:**
**Answer:**
1. Perpendicular distance from centre: $OM = r \cos\left(\frac{\theta}{2}\right)$.
2. Length of the chord: $AB = 2r \sin\left(\frac{\theta}{2}\right)$.

---

## Card 3
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [line-circle, parameter-range, perpendicular-distance]
- **Source:** miscellaneous-jee-illustrations.md

**Front:**
How do you determine the range of $m$ for which the line $3x - 4y = m$ intersects the circle $x^2 + y^2 = 4x + 8y + 5$ at two distinct points?

**Hint:**
Convert the circle equation into centre-radius form by completing the square, then enforce $p < r$ where $p$ is the perpendicular distance from the centre to the line.

**Solution:**
**Answer:**
1. Complete the square to get $(x - 2)^2 + (y - 4)^2 = 25$, so centre $C(2, 4)$ and radius $r = 5$.
2. Compute perpendicular distance $p = \frac{|3(2) - 4(4) - m|}{\sqrt{3^2 + (-4)^2}} = \frac{|m + 10|}{5}$.
3. Set $p < 5 \implies |m + 10| < 25$, yielding $-35 < m < 15$.

---

## Card 4
- **Type:** application
- **Difficulty:** medium
- **Tags:** [parallel-chords, trigonometry, quadratic]
- **Source:** miscellaneous-jee-illustrations.md

**Front:**
Two parallel chords of a circle of radius $2$ are at a distance $\sqrt{3} + 1$ apart and subtend angles $\frac{\pi}{k}$ and $\frac{2\pi}{k}$ at the centre. How is the trigonometric equation for $t = \cos\left(\frac{\pi}{2k}\right)$ set up?

**Hint:**
Write the perpendicular distances of the two chords from the centre as $2\cos\left(\frac{\pi}{k}\right)$ and $2\cos\left(\frac{\pi}{2k}\right)$, sum them, and use $\cos(2\theta) = 2\cos^2\theta - 1$.

**Solution:**
**Answer:**
1. Sum of distances: $2\cos\left(\frac{\pi}{k}\right) + 2\cos\left(\frac{\pi}{2k}\right) = \sqrt{3} + 1$.
2. Substitute double-angle identity: $\left(2\cos^2\left(\frac{\pi}{2k}\right) - 1\right) + \cos\left(\frac{\pi}{2k}\right) = \frac{\sqrt{3}+1}{2}$.
3. Solve the resulting quadratic in $t = \cos\left(\frac{\pi}{2k}\right)$ to find $k = 3$.

---

## Card 5
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [circles, concentric, radius-relation, pythagorean]
- **Source:** miscellaneous-jee-illustrations.md

**Front:**
How do you find the radius of a circle centered at $(2, 1)$ whose chord is a diameter of another circle $x^2 + y^2 - 2x - 6y + 6 = 0$?

**Hint:**
Find the centre $O_1$ and radius $r_1$ of the given circle, compute the distance between the two centres $O_1O_2$, and apply the Pythagorean theorem in the right triangle formed by the radius of $S_1$, $O_1O_2$, and the radius of the new circle.

**Solution:**
**Answer:**
1. Rewrite given circle as $(x - 1)^2 + (y - 3)^2 = 2^2$, so centre $O_1(1, 3)$ and radius $r_1 = 2$.
2. Distance between centres $O_1(1, 3)$ and $O_2(2, 1)$ is $O_1O_2 = \sqrt{(2-1)^2 + (1-3)^2} = \sqrt{5}$.
3. Using the right triangle, $r = \sqrt{r_1^2 + (O_1O_2)^2} = \sqrt{4 + 5} = 3$.

---

## Card 6
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [diameter-form, smallest-circle, two-points]
- **Source:** miscellaneous-jee-illustrations.md

**Front:**
What is the equation of the circle of smallest radius passing through two given points $A(x_1, y_1)$ and $B(x_2, y_2)$?

**Hint:**
The shortest circle passing through two points has the line segment joining them as its diameter.

**Solution:**
**Answer:**
1. Use the diameter form of a circle with endpoints $(x_1, y_1)$ and $(x_2, y_2)$.
2. Equation: $(x - x_1)(x - x_2) + (y - y_1)(y - y_2) = 0$.

---

## Card 7
- **Type:** application
- **Difficulty:** medium
- **Tags:** [touching-axis, radius, coordinate-geometry]
- **Source:** miscellaneous-jee-illustrations.md

**Front:**
How do you find the length of the diameter of a circle that touches the $x$-axis at $(1, 0)$ and passes through $(2, 3)$?

**Hint:**
Since the circle touches the $x$-axis at $(1, 0)$, its centre is $(1, \beta)$ and its radius is $r = |\beta|$. Equate the distance from the centre to $(2, 3)$ to $|\beta|$.

**Solution:**
**Answer:**
1. Centre is $(1, \beta)$ and radius is $r = |\beta|$.
2. Distance squared from $(1, \beta)$ to $(2, 3)$ equals $\beta^2$: $\beta^2 = (2 - 1)^2 + (3 - \beta)^2$.
3. Solving gives $6\beta = 10 \implies \beta = \frac{5}{3}$, so diameter $2r = \frac{10}{3}$.

---

## Card 8
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [touching-circles, external-internal, distance]
- **Source:** miscellaneous-jee-illustrations.md

**Front:**
What are the geometric distance conditions between the centres $C_1, C_2$ and radii $r_1, r_2$ for two circles to touch each other (a) externally and (b) internally?

**Hint:**
Compare the distance between the two centres $|C_1C_2|$ to the sum and absolute difference of their radii.

**Solution:**
**Answer:**
1. External contact: $|C_1C_2| = r_1 + r_2$.
2. Internal contact: $|C_1C_2| = |r_1 - r_2|$.

---

## Card 9
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [touching-circles, condition, parameters]
- **Source:** miscellaneous-jee-illustrations.md

**Front:**
What condition must parameters $a$ and $c$ satisfy for the two circles $x^2 + y^2 = ax$ and $x^2 + y^2 = c^2$ ($c > 0$) to touch each other?

**Hint:**
Find the centre and radius of the first circle by completing the square, then apply the internal contact condition since external contact yields $c = 0$.

**Solution:**
**Answer:**
1. Circle 1 has centre $\left(\frac{a}{2}, 0\right)$ and radius $\frac{|a|}{2}$; Circle 2 has centre $(0, 0)$ and radius $c$.
2. Distance between centres is $\frac{|a|}{2}$.
3. For internal contact, $\frac{|a|}{2} = \left|c - \frac{|a|}{2}\right| \implies |a| = c$.

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [touching-circles, external, parameter-solving]
- **Source:** miscellaneous-jee-illustrations.md

**Front:**
Let $C$ be a circle with centre $(1, 1)$ and radius $1$. If $T$ is a circle centred at $(0, y)$, passing through the origin, and touching $C$ externally, how do you find $y$?

**Hint:**
The radius of $T$ is $y$ ($y > 0$). Set the distance between their centres equal to the sum of their radii and solve for $y$.

**Solution:**
**Answer:**
1. Centre of $T$ is $(0, y)$ and its radius is $r_1 = y$. Centre of $C$ is $(1, 1)$ and radius $r_2 = 1$.
2. External contact condition: $\sqrt{(1 - 0)^2 + (1 - y)^2} = y + 1$.
3. Squaring both sides gives $1 + 1 - 2y + y^2 = 1 + 2y + y^2 \implies 4y = 1 \implies y = \frac{1}{4}$.

---

## Card 11
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [tangent-length, power-of-point, formula]
- **Source:** miscellaneous-jee-illustrations.md

**Front:**
What is the formula for the length of the tangent segment drawn from an external point $P(x_1, y_1)$ to a circle $S \equiv x^2 + y^2 + 2gx + 2fy + c = 0$?

**Hint:**
Substitute the point coordinates into the normalized circle expression and take the square root.

**Solution:**
**Answer:**
1. The length of the tangent is given by $L = \sqrt{S_1}$.
2. Here $S_1 = x_1^2 + y_1^2 + 2gx_1 + 2fy_1 + c$.

---

## Card 12
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [tangency-condition, line-circle, distance]
- **Source:** miscellaneous-jee-illustrations.md

**Front:**
What is the condition for a straight line $ax + by + c = 0$ to be tangent to a circle with centre $(h, k)$ and radius $r$?

**Hint:**
The perpendicular distance from the centre of the circle to the line must equal the radius $r$.

**Solution:**
**Answer:**
1. Perpendicular distance formula: $\frac{|ah + bk + c|}{\sqrt{a^2 + b^2}}$.
2. Tangency condition: $\frac{|ah + bk + c|}{\sqrt{a^2 + b^2}} = r$.

---

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [tangent-length, y-axis, point-intersection]
- **Source:** miscellaneous-jee-illustrations.md

**Front:**
If the tangent at point $P$ on the circle $x^2 + y^2 + 6x + 6y = 2$ meets the line $5x - 2y + 6 = 0$ at a point $Q$ on the $y$-axis, how do you find the length $PQ$?

**Hint:**
Find the coordinates of $Q$ by setting $x = 0$ in the line equation, then compute $\sqrt{S_1}$ for point $Q$.

**Solution:**
**Answer:**
1. Since $Q$ lies on the $y$-axis, substituting $x = 0$ into $5x - 2y + 6 = 0$ gives $Q = (0, 3)$.
2. Substitute $Q(0, 3)$ into the circle expression: $PQ = \sqrt{0^2 + 3^2 + 6(0) + 6(3) - 2} = \sqrt{25} = 5$.

---

## Card 14
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [tangents, diameter, geometric-mean]
- **Source:** miscellaneous-jee-illustrations.md

**Front:**
Let $PQ$ and $RS$ be tangents at the extremities of diameter $PR$ of a circle of radius $r$. If $PS$ and $RQ$ intersect at $X$ on the circle, how do you prove $2r = \sqrt{PQ \times RS}$?

**Hint:**
Use right triangle trigonometry with $\angle RPS = \theta$, noting that $\angle PXQ = 90^\circ$ and $\tan\theta = \frac{2r}{PQ} = \frac{RS}{2r}$.

**Solution:**
**Answer:**
1. In right triangle $PQR$, $\tan\theta = \frac{PR}{PQ} = \frac{2r}{PQ}$.
2. In right triangle $PRS$, $\tan\theta = \frac{RS}{PR} = \frac{RS}{2r}$.
3. Equating the two expressions for $\tan\theta$ gives $\frac{2r}{PQ} = \frac{RS}{2r} \implies (2r)^2 = PQ \times RS \implies 2r = \sqrt{PQ \times RS}$.

---

## Card 15
- **Type:** application
- **Difficulty:** hard
- **Tags:** [common-tangent, congruence, parameter]
- **Source:** miscellaneous-jee-illustrations.md

**Front:**
For $a > 2b > 0$, how do you find the positive value of $m$ for which $y = mx - b\sqrt{1 + m^2}$ is a common tangent to $x^2 + y^2 = b^2$ and $(x - a)^2 + y^2 = b^2$?

**Hint:**
The line is already tangent to the first circle. Enforce that its perpendicular distance from the centre $(a, 0)$ of the second circle equals $b$.

**Solution:**
**Answer:**
1. Distance from $(a, 0)$ to $mx - y - b\sqrt{1+m^2} = 0$ is equal to $b$: $\frac{|am - b\sqrt{1+m^2}|}{\sqrt{1+m^2}} = b$.
2. Simplifying gives $am = 2b\sqrt{1 + m^2}$.
3. Squaring and solving for $m$ yields $m = \frac{2b}{\sqrt{a^2 - 4b^2}}$.

---

## Card 16
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [similitude-centres, direct-transverse, tangents]
- **Source:** miscellaneous-jee-illustrations.md

**Front:**
What is the geometric difference in division ratios between the intersection point of direct (external) common tangents and transverse (internal) common tangents to two circles?

**Hint:**
Direct common tangents meet at the external centre of similitude, while transverse common tangents meet at the internal centre.

**Solution:**
**Answer:**
1. Direct common tangents intersect at the external centre of similitude, dividing the centre line externally in the ratio $r_1 : r_2$.
2. Transverse common tangents intersect at the internal centre of similitude, dividing the centre line internally in the ratio $r_1 : r_2$.

---

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-tangents, internal-external, division-ratio]
- **Source:** miscellaneous-jee-illustrations.md

**Front:**
What is the common student mistake when finding the point of intersection of direct common tangents to two circles, and how do you avoid it?

**Hint:**
Check whether the division formula used is internal or external.

**Solution:**
**Answer:**
1. *Wrong:* Using internal division formula $\frac{r_1 x_2 + r_2 x_1}{r_1 + r_2}$ for direct common tangents.
2. *Right:* Direct common tangents use external division: $\left(\frac{r_1 x_2 - r_2 x_1}{r_1 - r_2}, \frac{r_1 y_2 - r_2 y_1}{r_1 - r_2}\right)$.

---

## Card 18
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [tangent-circles, assets, external-tangency]
- **Source:** miscellaneous-jee-illustrations.md
- **Asset:** assets/tangent-circles.webp

**Front:**
According to the diagram of tangent circles, what is the geometric relationship between the line segment connecting the two centres and the radii of the two mutually touching circles?

**Hint:**
Examine how the distance between the two circle centres relates to the sum or difference of their radii.

**Solution:**
**Answer:**
1. For external tangency shown in the asset, the distance between centres equals the sum of the radii ($C_1C_2 = r_1 + r_2$).
2. The point of contact lies directly on the line segment joining the two centres.

---

## Card 19
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [line-circle, intersection, quadratic]
- **Source:** miscellaneous-jee-illustrations.md

**Front:**
The circle $x^2 + y^2 = 4x + 8y + 5$ intersects the line $3x - 4y = m$ at two distinct points if and only if $m$ lies in what range?

**Hint:**
Find the circle's centre $(2, 4)$ and radius $5$, then set the perpendicular distance from the centre to the line to be strictly less than $5$.

**Solution:**
**Answer:**
1. Centre is $(2, 4)$ and radius $r = 5$.
2. Perpendicular distance $p = \frac{|3(2) - 4(4) - m|}{5} = \frac{|m + 10|}{5} < 5$.
3. Solving $|m + 10| < 25$ yields $-35 < m < 15$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [touching-circles, external-contact, radius]
- **Source:** miscellaneous-jee-illustrations.md

**Front:**
If a circle $T$ is centred at $(0, y)$, passes through the origin, and touches the circle with centre $(1, 1)$ and radius $1$ externally, what is the radius of $T$?

**Hint:**
Radius of $T$ is $y$. Set distance between centres $(0, y)$ and $(1, 1)$ equal to $y + 1$.

**Solution:**
**Answer:**
1. Distance between centres equals sum of radii: $\sqrt{(1 - 0)^2 + (1 - y)^2} = 1 + y$.
2. Square both sides: $1 + 1 - 2y + y^2 = 1 + 2y + y^2$.
3. Simplify to $4y = 1 \implies y = \frac{1}{4}$.
