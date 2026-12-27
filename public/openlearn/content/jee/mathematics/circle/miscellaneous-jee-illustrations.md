# Miscellaneous JEE Main and Advanced Circle Illustrations

## Introduction

In JEE Main and Advanced, the hardest problems on circles rarely test a single formula in isolation. Instead, they weave together multiple ideas such as **line-circle intersections**, **touching circles**, **families of circles**, **orthogonality**, **chord of contact loci**, and **incircles of triangles or quadrilaterals** into one unified geometric puzzle.

Think of this lesson as your **problem-solving capstone** for the Circle chapter. Just as a chess player combines opening principles with tactical forks and endgame technique, you will learn to spot the hidden geometric structure in a coordinate problem before writing a single line of heavy algebra.

**Prerequisites:** You should already be comfortable with the standard and general equations of a circle, perpendicular distance from a point to a line, slope and point forms of tangents, chord of contact ($T = 0$), chord with a given midpoint ($T = S_1$), and the condition for orthogonality.

---

## 1. Line-Circle Intersection, Secants, and Chord Geometry

When a line $L = 0$ meets a circle with centre $C$ and radius $r$, the perpendicular distance $p$ from $C$ to $L$ controls the entire geometry:

- If $p > r$, the line misses the circle completely.
- If $p = r$, the line touches the circle as a tangent.
- If $0 \le p < r$, the line cuts the circle at **two distinct points** (a secant). When $p = 0$, the line passes through the centre and is a diameter.

For a chord $AB$ subtending an angle $\theta$ at the centre $O$, dropping a perpendicular $OM$ from $O$ to $AB$ bisects both the chord and the central angle $\theta$. In the right triangle $OMA$:

$$
OM = r \cos\left(\frac{\theta}{2}\right), \qquad AB = 2r \sin\left(\frac{\theta}{2}\right)
$$

### Example 1: Range of $m$ for Two Distinct Intersection Points

**Idea / Strategy:** Convert the circle equation to centre-radius form and apply $0 \le p < r$, where $p$ is the perpendicular distance from the centre to the line.

Find the values of $m$ for which the circle $x^2 + y^2 = 4x + 8y + 5$ intersects the line $3x - 4y = m$ at two distinct points.

**Solution:**

Rewrite the circle in standard form by completing the square:

$$
x^2 - 4x + y^2 - 8y = 5
$$

$$
(x - 2)^2 + (y - 4)^2 = 5 + 4 + 16 = 25 = 5^2
$$

Thus, the centre is $C(2, 4)$ and the radius is $r = 5$.

For the line $3x - 4y - m = 0$ to intersect the circle at two distinct points, its perpendicular distance $p$ from $C(2, 4)$ must satisfy $p < r$:

$$
p = \frac{|3(2) - 4(4) - m|}{\sqrt{3^2 + (-4)^2}} = \frac{|6 - 16 - m|}{5} = \frac{|m + 10|}{5}
$$

Setting $p < 5$:

$$
\frac{|m + 10|}{5} < 5 \implies |m + 10| < 25
$$

$$
-25 < m + 10 < 25 \implies -35 < m < 15
$$

Therefore, the line intersects the circle at two distinct points when $-35 < m < 15$.

### Example 2: Parallel Chords Subtending Angles $\frac{\pi}{k}$ and $\frac{2\pi}{k}$

**Idea / Strategy:** Use $d = r \cos(\alpha/2)$ for the perpendicular distance of each chord from the centre, set up the sum of distances, and solve the resulting trigonometric quadratic.

Two parallel chords of a circle of radius $2$ are at a distance $\sqrt{3} + 1$ apart. If the chords subtend angles $\frac{\pi}{k}$ and $\frac{2\pi}{k}$ at the centre, where $k > 0$, find the value of $[k]$ (where $[k]$ denotes the largest integer less than or equal to $k$).

**Solution:**

Let $O$ be the centre of the circle of radius $r = 2$, and let $OA$ and $OB$ be the perpendiculars from $O$ to the two parallel chords subtending angles $\frac{2\pi}{k}$ and $\frac{\pi}{k}$ at $O$, respectively.

Since $OA$ and $OB$ bisect the central angles, the half-angles are $\frac{\pi}{k}$ and $\frac{\pi}{2k}$. Hence:

$$
OA = 2 \cos\left(\frac{\pi}{k}\right), \qquad OB = 2 \cos\left(\frac{\pi}{2k}\right)
$$

Assuming the two chords lie on opposite sides of the centre $O$, the distance between them is $OA + OB$:

$$
2 \cos\left(\frac{\pi}{k}\right) + 2 \cos\left(\frac{\pi}{2k}\right) = \sqrt{3} + 1
$$

Divide both sides by $2$ and use $\cos(2\theta) = 2\cos^2\theta - 1$ with $\theta = \frac{\pi}{2k}$:

$$
\left(2\cos^2\left(\frac{\pi}{2k}\right) - 1\right) + \cos\left(\frac{\pi}{2k}\right) = \frac{\sqrt{3} + 1}{2}
$$

Let $t = \cos\left(\frac{\pi}{2k}\right)$. Then:

$$
2t^2 + t - 1 - \frac{\sqrt{3} + 1}{2} = 0
$$

Multiply through by $2$:

$$
4t^2 + 2t - (3 + \sqrt{3}) = 0
$$

Applying the quadratic formula:

$$
t = \frac{-2 \pm \sqrt{4 + 16(3 + \sqrt{3})}}{8} = \frac{-2 \pm \sqrt{52 + 16\sqrt{3}}}{8}
$$

Notice that $(2 + 4\sqrt{3})^2 = 4 + 48 + 16\sqrt{3} = 52 + 16\sqrt{3}$, so:

$$
t = \frac{-2 + 2 + 4\sqrt{3}}{8} = \frac{\sqrt{3}}{2} \quad \text{or} \quad t = \frac{-2 - 2 - 4\sqrt{3}}{8} = -\frac{1 + \sqrt{3}}{2}
$$

Since $|t| = \left|\cos\left(\frac{\pi}{2k}\right)\right| \le 1$, we reject $t = -\frac{1 + \sqrt{3}}{2} < -1$. Thus:

$$
\cos\left(\frac{\pi}{2k}\right) = \frac{\sqrt{3}}{2} = \cos\left(\frac{\pi}{6}\right)
$$

For the principal acute angle ($k > 0$), $\frac{\pi}{2k} = \frac{\pi}{6} \implies k = 3$, and therefore $[k] = 3$.

### Example 3: Circle Whose Chord is a Diameter of Another Circle

**Idea / Strategy:** When a chord $PQ$ of circle $S_2$ is a diameter of circle $S_1$, the line joining the centres $O_1O_2$ is perpendicular to $PQ$ at $O_1$. Apply the Pythagorean theorem in $\triangle PO_1O_2$.

Find the radius of the circle having its centre at $(2, 1)$ and having one of its chords as a diameter of the circle $x^2 + y^2 - 2x - 6y + 6 = 0$.

**Solution:**

Rewrite the given circle $S_1$ in standard form:

$$
(x - 1)^2 + (y - 3)^2 = 1 + 9 - 6 = 4 = 2^2
$$

Its centre is $O_1(1, 3)$ and its radius is $PO_1 = 2$.

The second circle has centre $O_2(2, 1)$. The distance between the two centres is:

$$
O_1O_2 = \sqrt{(2 - 1)^2 + (1 - 3)^2} = \sqrt{1 + 4} = \sqrt{5}
$$

Because $PQ$ is a diameter of $S_1$, $O_1$ is the midpoint of chord $PQ$ of the second circle. By the perpendicular bisector theorem, $O_2O_1 \perp PQ$. In the right triangle $PO_1O_2$:

$$
r = PO_2 = \sqrt{PO_1^2 + O_1O_2^2} = \sqrt{2^2 + (\sqrt{5})^2} = \sqrt{4 + 5} = 3
$$

Thus, the radius of the required circle is $3$.

---

## 2. Circles Touching Axes, Points, and Other Circles

When a circle touches a coordinate axis at a specific point, we can write its equation with only **one** unknown parameter:

![Internally and externally tangent circles](assets/tangent-circles.webp)
*Figure: External and internal tangency between two circles showing the distance between their centres relative to their radii.*

1. **Touching the $x$-axis at $(a, 0)$:** The centre lies on the vertical line $x = a$, so the equation is $(x - a)^2 + (y - r)^2 = r^2$, or equivalently the family form $(x - a)^2 + y^2 + \lambda y = 0$.
2. **Touching the $y$-axis at $(0, b)$:** The centre lies on the horizontal line $y = b$, so the equation is $(x - r)^2 + (y - b)^2 = r^2$, or $x^2 + (y - b)^2 + \lambda x = 0$.
3. **Circle of smallest radius through two points $A(x_1, y_1)$ and $B(x_2, y_2)$:** Since the chord $AB$ cannot exceed the diameter, the smallest circle has $AB$ itself as its diameter:

$$
(x - x_1)(x - x_2) + (y - y_1)(y - y_2) = 0
$$

4. **Two circles touching each other:** With centres $C_1, C_2$ and radii $r_1, r_2$, they touch externally when $|C_1C_2| = r_1 + r_2$ and internally when $|C_1C_2| = |r_1 - r_2|$.

### Example 4: Circle of Smallest Radius Through Two Points

**Idea / Strategy:** The two given points must be the endpoints of a diameter.

Find the equation of the circle passing through the points $(1, 0)$ and $(0, 1)$ and having the smallest radius.

**Solution:**

Using $(1, 0)$ and $(0, 1)$ as the endpoints of a diameter:

$$
(x - 1)(x - 0) + (y - 0)(y - 1) = 0
$$

$$
x^2 - x + y^2 - y = 0 \implies x^2 + y^2 - x - y = 0
$$

### Example 5: Diameter of a Circle Touching the $x$-Axis

**Idea / Strategy:** Put the centre at $(1, \beta)$ with radius $|\beta|$ and equate the distance to $(2, 3)$ to $|\beta|$.

Find the length of the diameter of the circle which touches the $x$-axis at the point $(1, 0)$ and passes through the point $(2, 3)$.

**Solution:**

Since the circle touches the $x$-axis at $(1, 0)$, its centre has coordinates $C(1, \beta)$ and its radius is $r = |\beta|$.

Because it passes through $P(2, 3)$, the distance $CP$ equals the radius:

$$
\beta^2 = (2 - 1)^2 + (3 - \beta)^2
$$

$$
\beta^2 = 1 + 9 - 6\beta + \beta^2
$$

$$
6\beta = 10 \implies \beta = \frac{5}{3}
$$

Thus $r = \frac{5}{3}$, and the length of the diameter is $2r = \frac{10}{3}$.

### Example 6: Circle Touching the $x$-Axis at $(3, 0)$ and Passing Through $(1, -2)$

**Idea / Strategy:** Use $(x - 3)^2 + (y + r)^2 = r^2$ (since $(1, -2)$ lies below the $x$-axis, the circle lies in the lower half-plane) or use the family $(x - 3)^2 + y^2 + \lambda y = 0$.

A circle passes through $(1, -2)$ and touches the $x$-axis at $(3, 0)$. Find its equation and verify whether it passes through $(5, -2)$.

**Solution:**

**Method 1 (Radius form):** Since the circle lies below the $x$-axis, let its centre be $(3, -r)$ and radius $r > 0$. Its equation is:

$$
(x - 3)^2 + (y + r)^2 = r^2
$$

Substitute $(1, -2)$:

$$
(1 - 3)^2 + (-2 + r)^2 = r^2
$$

$$
4 + 4 - 4r + r^2 = r^2 \implies 4r = 8 \implies r = 2
$$

Hence the circle is $(x - 3)^2 + (y + 2)^2 = 4$. Testing $(5, -2)$ gives $(5 - 3)^2 + (-2 + 2)^2 = 4$, so it passes through $(5, -2)$.

**Method 2 (Family form):** The family of circles touching the $x$-axis at $(3, 0)$ is:

$$
(x - 3)^2 + y^2 + \lambda y = 0
$$

Substituting $(1, -2)$ gives $(1 - 3)^2 + (-2)^2 - 2\lambda = 0 \implies 8 - 2\lambda = 0 \implies \lambda = 4$. Expanding gives $x^2 + y^2 - 6x + 4y + 9 = 0$, which is satisfied by $(5, -2)$.

### Example 7: Circle Touching the $y$-Axis at $(0, 2)$ and Passing Through $(-1, 0)$

**Idea / Strategy:** Write the family touching the $y$-axis at $(0, 2)$ as $x^2 + (y - 2)^2 + \lambda x = 0$ and substitute $(-1, 0)$.

A circle passes through the point $(-1, 0)$ and touches the $y$-axis at $(0, 2)$. Find its equation and check which of $(-3/2, 0)$, $(-5/2, 2)$, $(-3/2, 5/2)$, or $(-4, 0)$ lies on it.

**Solution:**

The family of circles touching the $y$-axis at $(0, 2)$ is:

$$
x^2 + (y - 2)^2 + \lambda x = 0
$$

Since it passes through $(-1, 0)$:

$$
(-1)^2 + (0 - 2)^2 + \lambda(-1) = 0 \implies 1 + 4 - \lambda = 0 \implies \lambda = 5
$$

The equation of the circle is:

$$
x^2 + y^2 + 5x - 4y + 4 = 0
$$

Testing $(-4, 0)$: $(-4)^2 + 0^2 + 5(-4) - 4(0) + 4 = 16 - 20 + 4 = 0$. Therefore, the circle also passes through $(-4, 0)$.

### Example 8: Two Circles Touching Each Other

**Idea / Strategy:** Check both external contact ($|C_1C_2| = r_1 + r_2$) and internal contact ($|C_1C_2| = |r_1 - r_2|$).

Find the condition under which the two circles $x^2 + y^2 = ax$ and $x^2 + y^2 = c^2$ ($c > 0$) touch each other.

**Solution:**

- Circle 1: $x^2 - ax + y^2 = 0 \implies \left(x - \frac{a}{2}\right)^2 + y^2 = \left(\frac{|a|}{2}\right)^2$. Centre $C_1\left(\frac{a}{2}, 0\right)$, radius $r_1 = \frac{|a|}{2}$.
- Circle 2: $x^2 + y^2 = c^2$. Centre $C_2(0, 0)$, radius $r_2 = c$.

The distance between the centres is $|C_1C_2| = \frac{|a|}{2}$.

- **External contact:** $\frac{|a|}{2} = \frac{|a|}{2} + c \implies c = 0$, which is impossible because $c > 0$.
- **Internal contact:** $|C_1C_2| = |r_1 - r_2|$ gives:

$$
\frac{|a|}{2} = \left|c - \frac{|a|}{2}\right|
$$

Squaring or inspecting signs: since $c > 0$ and $\frac{|a|}{2} > 0$ (for a non-degenerate circle), $c - \frac{|a|}{2}$ must be $\frac{|a|}{2}$ (the other sign gives $c = 0$):

$$
\frac{|a|}{2} = c - \frac{|a|}{2} \implies |a| = c
$$

Thus, the two circles touch each other if and only if $|a| = c$.

### Example 9: Circle Centred on the $y$-Axis Touching a Given Circle Externally

**Idea / Strategy:** Express the radius of $T$ in terms of $y$ using the fact that $T$ passes through $(0, 0)$, then apply $|C_1C_2| = r_1 + r_2$.

Let $C$ be the circle with centre at $(1, 1)$ and radius $1$. If $T$ is the circle centred at $(0, y)$, passing through the origin and touching the circle $C$ externally, find the radius of $T$.

**Solution:**

Since $T$ is centred at $C_1(0, y)$ and passes through $(0, 0)$, its radius is $r_1 = |y|$. (From the geometry of external contact with $(1, 1)$ of radius $1$, $y > 0$, so $r_1 = y$.)

Circle $C$ has centre $C_2(1, 1)$ and radius $r_2 = 1$. For external tangency, $C_1C_2 = r_1 + r_2$:

$$
\sqrt{(1 - 0)^2 + (1 - y)^2} = 1 + y
$$

Squaring both sides:

$$
1 + (1 - 2y + y^2) = 1 + 2y + y^2
$$

$$
2 - 2y = 1 + 2y \implies 4y = 1 \implies y = \frac{1}{4}
$$

Hence, the radius of $T$ is $\frac{1}{4}$.

---

## 3. Tangent Lengths, Common Tangents, and Perpendicular Tangents

Several high-yield JEE problems combine tangent properties with coordinate geometry:

![Common tangents and homothetic centres of two circles](assets/circles-homothetic-centers.webp)
*Figure: Direct (external) and transverse (internal) common tangents to two circles meeting at the external and internal centres of similitude.*

- **Length of tangent** from $P(x_1, y_1)$ to $S = 0$ is $L = \sqrt{S_1}$.
- **Tangency condition** for a line $ax + by + c = 0$ to a circle with centre $(h, k)$ and radius $r$ is:

$$
\frac{|ah + bk + c|}{\sqrt{a^2 + b^2}} = r
$$

- **Centres of similitude:** The direct common tangents to two circles with centres $C_1, C_2$ and radii $r_1, r_2$ ($r_1 \neq r_2$) intersect at the external point $P$ dividing $C_1C_2$ externally in the ratio $r_1 : r_2$:

$$
P = \left(\frac{r_1 x_2 - r_2 x_1}{r_1 - r_2}, \frac{r_1 y_2 - r_2 y_1}{r_1 - r_2}\right)
$$

### Example 10: Length of Tangent to a Line Intersection on the $y$-Axis

**Idea / Strategy:** Find the point $Q$ on the $y$-axis by setting $x = 0$, then compute $PQ = \sqrt{S_1}$.

If the tangent at a point $P$ on the circle $x^2 + y^2 + 6x + 6y = 2$ meets the straight line $5x - 2y + 6 = 0$ at a point $Q$ on the $y$-axis, find the length of $PQ$.

**Solution:**

Since $Q$ lies on the $y$-axis, its $x$-coordinate is $0$. Substituting $x = 0$ into $5x - 2y + 6 = 0$:

$$
0 - 2y + 6 = 0 \implies y = 3 \implies Q = (0, 3)
$$

Rewrite the circle as $S \equiv x^2 + y^2 + 6x + 6y - 2 = 0$. Since $PQ$ is a tangent segment from $Q(0, 3)$ to the circle:

$$
PQ = \sqrt{S_1} = \sqrt{0^2 + 3^2 + 6(0) + 6(3) - 2} = \sqrt{9 + 18 - 2} = \sqrt{25} = 5
$$

### Example 11: Diameter as Geometric Mean of Parallel Tangents

**Idea / Strategy:** Use angle chasing with the diameter $PR$ and the right angle $\angle PXR = 90^\circ$ to relate $2r$, $PQ$, and $RS$ via $\tan\theta$.

Let $PQ$ and $RS$ be tangents at the extremities of the diameter $PR$ of a circle of radius $r$. If $PS$ and $RQ$ intersect at a point $X$ on the circumference of the circle, show that $2r = \sqrt{PQ \times RS}$.

**Solution:**

Since $PQ$ and $RS$ are tangents at the ends of diameter $PR$, we have $\angle QPR = \angle SRP = 90^\circ$.

Also, because $X$ lies on the circle with diameter $PR$, the angle in a semicircle is a right angle, so $\angle PXR = 90^\circ$ (and therefore $\angle PXQ = 90^\circ$).

Let $\angle RPS = \theta$. Then:

- In $\triangle PQR$, $\angle XPQ = 90^\circ - \theta$. Since $\angle PXQ = 90^\circ$, we get $\angle PQX = \theta$.
- In right triangle $\triangle PQR$:

$$
\tan\theta = \frac{PR}{PQ} = \frac{2r}{PQ}
$$

- In right triangle $\triangle PRS$:

$$
\tan\theta = \frac{RS}{PR} = \frac{RS}{2r}
$$

Equating the two expressions for $\tan\theta$:

$$
\frac{2r}{PQ} = \frac{RS}{2r} \implies (2r)^2 = PQ \times RS \implies 2r = \sqrt{PQ \times RS}
$$

### Example 12: Common Tangent to Two Congruent Circles

**Idea / Strategy:** The line $y = mx - b\sqrt{1+m^2}$ is already tangent to $x^2 + y^2 = b^2$. Simply enforce that its perpendicular distance from $(a, 0)$ equals $b$.

If $a > 2b > 0$, find the positive value of $m$ for which $y = mx - b\sqrt{1 + m^2}$ is a common tangent to $x^2 + y^2 = b^2$ and $(x - a)^2 + y^2 = b^2$.

**Solution:**

The given line $mx - y - b\sqrt{1 + m^2} = 0$ is at distance $\frac{|b\sqrt{1+m^2}|}{\sqrt{1+m^2}} = b$ from $(0, 0)$, so it is automatically tangent to $S_1: x^2 + y^2 = b^2$.

For it to also be tangent to $S_2: (x - a)^2 + y^2 = b^2$ with centre $(a, 0)$ and radius $b$:

$$
\frac{|ma - 0 - b\sqrt{1 + m^2}|}{\sqrt{1 + m^2}} = b \implies |am - b\sqrt{1 + m^2}| = b\sqrt{1 + m^2}
$$

This gives two cases:

1. $am - b\sqrt{1 + m^2} = b\sqrt{1 + m^2} \implies am = 2b\sqrt{1 + m^2}$
2. $am - b\sqrt{1 + m^2} = -b\sqrt{1 + m^2} \implies am = 0 \implies m = 0$ (not positive)

From Case 1, squaring both sides ($m > 0$):

$$
a^2 m^2 = 4b^2(1 + m^2) \implies m^2(a^2 - 4b^2) = 4b^2
$$

Since $a > 2b > 0$, we have $a^2 - 4b^2 > 0$, so:

$$
m = \frac{2b}{\sqrt{a^2 - 4b^2}}
$$

### Example 13: Circle Touching Two Congruent Circles with a Shared Common Tangent

**Idea / Strategy:** Use the right triangle formed by the centre of $C_1$, the midpoint $P$, and the point of tangency to find the angle $\theta$ of the common tangent, then apply the Sine Rule in the triangle of centres.

The centres of two circles $C_1$ and $C_2$, each of unit radius, are at a distance of $6$ units from each other. Let $P$ be the midpoint of the line segment joining the centres of $C_1$ and $C_2$, and let $C$ be a circle touching circles $C_1$ and $C_2$ externally. If a common tangent to $C_1$ and $C$ passing through $P$ is also a common tangent to $C_2$ and $C$, find the radius of the circle $C$.

**Solution:**

Let the centres of $C_1, C_2, C$ be $A_1, A_2, A_3$ respectively, and let $r$ be the radius of $C$.

Since $P$ is the midpoint of $A_1A_2$ and $A_1A_2 = 6$, we have $A_1P = PA_2 = 3$.

By symmetry, $A_1A_3 = A_3A_2 = r + 1$, and $A_3P$ is perpendicular to $A_1A_2$. Let $\angle A_3A_1A_2 = \theta$.

Because the common tangent through $P$ touches $C_1$ (radius $1$) and $C$ (radius $r$), the line $A_1A_3$ is perpendicular to the radius? Wait look at the right triangle formed by $A_1$, $P$, and the foot of the perpendicular from $A_1$ to the common tangent: the distance from $A_1$ to the tangent is $1$, and the hypotenuse is $A_1P = 3$. By symmetry of the tangent line with respect to $A_3P$, the angle between $A_1A_3$ and $A_1A_2$ satisfies:

$$\cos\theta = \frac{1}{3} \implies \sin\theta = \sqrt{1 - \frac{1}{9}} = \frac{2\sqrt{2}}{3}$$

Now apply the Sine Rule in $\triangle A_1A_2A_3$, where $\angle A_1A_3A_2 = \pi - 2\theta$:

$$\frac{A_1A_2}{\sin(\pi - 2\theta)} = \frac{A_1A_3}{\sin\theta}$$

$$
\frac{6}{\sin(2\theta)} = \frac{r + 1}{\sin\theta} \implies \frac{6}{2\sin\theta\cos\theta} = \frac{r + 1}{\sin\theta}
$$

Cancel $\sin\theta$ from both sides:

$$
r + 1 = \frac{3}{\cos\theta} = \frac{3}{1/3} = 9 \implies r = 8
$$

Thus, the radius of circle $C$ is $8$.

### Example 14: Common Tangent and Perpendicular Tangent Line (Paragraph Problem)

**Idea / Strategy:** For the common tangent, find the external centre of similitude dividing $C_1C_2$ in the ratio $r_1 : r_2$ and enforce $p = r$. For the perpendicular line $L$, write the tangent at $P$, take its perpendicular slope, and enforce $p = 1$ on the second circle.

A tangent $PT$ is drawn to the circle $x^2 + y^2 = 4$ at the point $P(\sqrt{3}, 1)$. A straight line $L$, perpendicular to $PT$, is a tangent to the circle $(x - 3)^2 + y^2 = 1$.

1. Find a common tangent of the two circles.
2. Find a possible equation of $L$.

**Solution:**

**Part 1 (Common tangent):**

Circle 1 has centre $C_1(0, 0)$ and radius $r_1 = 2$. Circle 2 has centre $C_2(3, 0)$ and radius $r_2 = 1$.

Since $C_1C_2 = 3 = r_1 + r_2$, the two circles touch externally at $(2, 0)$. Their direct common tangents meet at the external centre of similitude $(h, 0)$ on the $x$-axis:

$$h = \frac{r_1 x_2 - r_2 x_1}{r_1 - r_2} = \frac{2(3) - 1(0)}{2 - 1} = 6$$

Any line through $(6, 0)$ has the equation $y - 0 = m(x - 6)$, or $mx - y - 6m = 0$.

For this line to be tangent to $x^2 + y^2 = 4$ (centre $(0, 0)$, radius $2$):

$$\frac{|-6m|}{\sqrt{1 + m^2}} = 2 \implies 36m^2 = 4(1 + m^2) \implies 32m^2 = 4 \implies m^2 = \frac{1}{8} \implies m = \pm \frac{1}{2\sqrt{2}}$$

Taking $m = -\frac{1}{2\sqrt{2}}$ gives:

$$y = -\frac{1}{2\sqrt{2}}(x - 6) \implies x + 2\sqrt{2}y = 6$$

**Part 2 (Equation of $L$):**

The tangent $PT$ to $x^2 + y^2 = 4$ at $P(\sqrt{3}, 1)$ is:

$$\sqrt{3}x + y = 4$$

Its slope is $-\sqrt{3}$, so a line $L$ perpendicular to $PT$ has slope $\frac{1}{\sqrt{3}}$. Let the equation of $L$ be:

$$y = \frac{x}{\sqrt{3}} + c \implies x - \sqrt{3}y + \sqrt{3}c = 0$$

Since $L$ is tangent to $(x - 3)^2 + y^2 = 1$ (centre $(3, 0)$, radius $1$):

$$\frac{|3 - 0 + \sqrt{3}c|}{\sqrt{1 + 3}} = 1 \implies \frac{|3 + \sqrt{3}c|}{2} = 1 \implies 3 + \sqrt{3}c = \pm 2$$

- If $3 + \sqrt{3}c = 2$, then $\sqrt{3}c = -1 \implies c = -\frac{1}{\sqrt{3}}$.
- If $3 + \sqrt{3}c = -2$, then $\sqrt{3}c = -5 \implies c = -\frac{5}{\sqrt{3}}$.

Using $c = -\frac{1}{\sqrt{3}}$ gives $x - \sqrt{3}y - 1 = 0$, or $x - \sqrt{3}y = 1$.

---

## 4. Families of Circles, Orthogonality, and Circumcircles of Tangent Triangles

Three powerful coordinate techniques frequently appear together in JEE problems:

![Diagram showing two circles intersecting orthogonally at right angles](assets/orthogonal-circles.webp)
*Figure: Orthogonal circles intersect so that the radii at their point of intersection are perpendicular.*

1. **Family of circles through the intersection of $S_1 = 0$ and $S_2 = 0$:** Write $S_1 + \lambda(S_2 - S_1) = 0$, where $S_2 - S_1 = 0$ is the common chord (radical axis).
2. **Orthogonality of two circles:** Two circles $x^2 + y^2 + 2g_1x + 2f_1y + c_1 = 0$ and $x^2 + y^2 + 2g_2x + 2f_2y + c_2 = 0$ intersect at $90^\circ$ if and only if:

$$2g_1g_2 + 2f_1f_2 = c_1 + c_2$$

3. **Circumcircle of $\triangle PAB$ (from tangents $PA, PB$ to a circle with centre $O$):** Because $\angle OAP = \angle OBP = 90^\circ$, the four points $O, A, P, B$ are concyclic on the circle with **$OP$ as diameter**. Thus, the circumcentre of $\triangle PAB$ is simply the **midpoint of $OP$**.

### Example 15: Circle Through Intersection of Two Circles Orthogonal to a Third

**Idea / Strategy:** Form the family $S_1 + \lambda(S_2 - S_1) = 0$ and apply $2g_1g_2 + 2f_1f_2 = c_1 + c_2$ with the third circle.

Find the equation of the circle which passes through the points of intersection of the circles $x^2 + y^2 - 2x - 6y + 6 = 0$ and $x^2 + y^2 + 2x - 6y + 6 = 0$, and intersects the circle $x^2 + y^2 + 4x + 6y + 4 = 0$ orthogonally.

**Solution:**

Let $S_1 \equiv x^2 + y^2 - 2x - 6y + 6 = 0$ and $S_2 \equiv x^2 + y^2 + 2x - 6y + 6 = 0$.

Then $S_2 - S_1 = 4x$. The family of circles passing through the intersection of $S_1 = 0$ and $S_2 = 0$ is:

$$S \equiv (x^2 + y^2 - 2x - 6y + 6) + \lambda(4x) = 0$$

$$x^2 + y^2 + (4\lambda - 2)x - 6y + 6 = 0$$

Here $g_1 = 2\lambda - 1$, $f_1 = -3$, and $c_1 = 6$.

For the third circle $S_3 \equiv x^2 + y^2 + 4x + 6y + 4 = 0$, we have $g_2 = 2$, $f_2 = 3$, and $c_2 = 4$.

Applying the orthogonality condition $2g_1g_2 + 2f_1f_2 = c_1 + c_2$:

$$2(2\lambda - 1)(2) + 2(-3)(3) = 6 + 4$$

$$4(2\lambda - 1) - 18 = 10 \implies 8\lambda - 22 = 10 \implies 8\lambda = 32 \implies \lambda = 4$$

Substituting $\lambda = 4$ back into $S = 0$ gives the required circle:

$$x^2 + y^2 + 14x - 6y + 6 = 0$$

### Example 16: Circumcircle of the Triangle Formed by Two Tangents and Their Chord of Contact

**Idea / Strategy:** Since $\angle OAP = \angle OBP = 90^\circ$, the circumcircle of $\triangle PAB$ is the circle with diameter $OP$.

Tangents drawn from the point $P(1, 8)$ to the circle $x^2 + y^2 - 6x - 4y - 11 = 0$ touch the circle at points $A$ and $B$. Find the equation of the circumcircle of triangle $PAB$.

**Solution:**

The given circle has centre $O(3, 2)$. Since $OA \perp PA$ and $OB \perp PB$, the points $O, A, P, B$ lie on the circle with $OP$ as diameter.

Using the diameter form with $P(1, 8)$ and $O(3, 2)$:

$$(x - 1)(x - 3) + (y - 8)(y - 2) = 0$$

$$x^2 - 4x + 3 + y^2 - 10y + 16 = 0$$

$$x^2 + y^2 - 4x - 10y + 19 = 0$$

### Example 17: Locus of the Circumcentre of $\triangle TPQ$

**Idea / Strategy:** Express the circumcentre $(h, k)$ as the midpoint of $OT$, solve for the coordinates of $T$ in terms of $(h, k)$, and substitute into the line equation.

Tangents $TP$ and $TQ$ are drawn from a point $T$ to the circle $x^2 + y^2 = a^2$. If the point $T$ lies on the line $px + qy = r$, find the locus of the centre of the circumcircle of triangle $TPQ$.

**Solution:**

Let $(h, k)$ be the circumcentre of $\triangle TPQ$, and let $T = (x_1, y_1)$.

Since the circumcircle of $\triangle TPQ$ is the circle on $OT$ as diameter (where $O(0, 0)$ is the centre of $x^2 + y^2 = a^2$), its centre $(h, k)$ is the midpoint of $OT$:

$$h = \frac{0 + x_1}{2}, \qquad k = \frac{0 + y_1}{2} \implies x_1 = 2h, \quad y_1 = 2k$$

Because $T(x_1, y_1)$ lies on the line $px + qy = r$:

$$p(2h) + q(2k) = r$$

Replacing $(h, k)$ with $(x, y)$, the required locus is:

$$2px + 2qy = r$$

### Example 18: Locus of the Mid-Point of the Chord of Contact

**Idea / Strategy:** Write the chord equation both as $T = S_1$ (using its midpoint $(h, k)$) and as $T = 0$ (using the external point $(x_1, y_1)$ on the line). Compare coefficients to eliminate $x_1$.

Find the locus of the mid-point of the chord of contact of tangents drawn from points lying on the straight line $4x - 5y = 20$ to the circle $x^2 + y^2 = 9$.

**Solution:**

Let $(h, k)$ be the mid-point of the chord of contact. By $T = S_1$ for $x^2 + y^2 = 9$, the equation of this chord is:

$$hx + ky = h^2 + k^2 \qquad \text{--- (i)}$$

Now take any point on the line $4x - 5y = 20$ as $\left(x_1, \frac{4x_1 - 20}{5}\right)$. The chord of contact from this point to $x^2 + y^2 = 9$ is given by $T = 0$:

$$x_1 x + \left(\frac{4x_1 - 20}{5}\right) y = 9 \implies 5x_1 x + (4x_1 - 20)y = 45 \qquad \text{--- (ii)}$$

Since equations (i) and (ii) represent the same line, their coefficients are proportional:

$$\frac{5x_1}{h} = \frac{4x_1 - 20}{k} = \frac{45}{h^2 + k^2}$$

From the first and third ratios:

$$x_1 = \frac{9h}{h^2 + k^2}$$

From the second and third ratios:

$$4x_1 - 20 = \frac{45k}{h^2 + k^2} \implies x_1 = \frac{45k + 20(h^2 + k^2)}{4(h^2 + k^2)}$$

Equating the two expressions for $x_1$:

$$\frac{9h}{h^2 + k^2} = \frac{45k + 20(h^2 + k^2)}{4(h^2 + k^2)}$$

$$36h = 45k + 20(h^2 + k^2) \implies 20(h^2 + k^2) - 36h + 45k = 0$$

Replacing $(h, k)$ with $(x, y)$, the required locus is:

$$20(x^2 + y^2) - 36x + 45y = 0$$

---

## 5. Incircles of Polygons, Equilateral Triangles, and Curve Contact

When a circle is inscribed in a polygon, every side is tangent to the circle, and the **equal-tangents theorem** ($PA = PB$ from each vertex) turns area and perimeter conditions into clean algebraic relations. In coordinate geometry, finding the centre from a point of contact $D$ and tangent line $L = 0$ is fastest using the **parametric form of the normal** through $D$:

$$\frac{x - x_D}{\cos\theta} = \frac{y - y_D}{\sin\theta} = \pm r$$

where $(\cos\theta, \sin\theta)$ is a unit vector perpendicular to the tangent line.

### Example 19: Incircle of a Right Trapezium

**Idea / Strategy:** Label the tangent segments from each vertex using equal-tangent lengths, express the area and $AB = 2CD$ in terms of these lengths, and apply the Pythagorean theorem by dropping a perpendicular from $C$ to $AB$.

Let $ABCD$ be a quadrilateral with area $18$, with side $AB$ parallel to side $CD$ and $AB = 2CD$. Let $AD$ be perpendicular to $AB$ and $CD$. If a circle is drawn inside the quadrilateral $ABCD$ touching all the sides, find its radius.

**Solution:**

Let the radius of the inscribed circle be $a$. Since $AD \perp AB$ and $AD \perp CD$, the side $AD$ is perpendicular to two parallel tangents, so $AD = 2a$, and the tangent segments along $AB$ and $CD$ from $A$ and $D$ are each of length $a$.

Let the remaining tangent segments on $CD$ (from $C$) and on $AB$ (from $B$) be $b$ and $c$, respectively. Then:

- $CD = a + b$
- $AB = a + c$
- $BC = b + c$ (sum of tangent segments from $B$ and $C$)

From the given condition $AB = 2CD$:

$$a + c = 2(a + b) \implies c = a + 2b \qquad \text{--- (i)}$$

The area of trapezium $ABCD$ is $18$:

$$\frac{1}{2} \times AD \times (AB + CD) = 18 \implies \frac{1}{2}(2a)(a + b + a + c) = 18$$

Substitute $c = a + 2b$ from (i):

$$a(2a + b + a + 2b) = 18 \implies 3a(a + b) = 18 \implies a(a + b) = 6 \qquad \text{--- (ii)}$$

Drop a perpendicular $CM$ from $C$ to $AB$. Then $CM = AD = 2a$ and $BM = AB - CD = c - b$. In right triangle $\triangle BMC$:

$$BM^2 + CM^2 = BC^2 \implies (c - b)^2 + (2a)^2 = (b + c)^2$$

$$4a^2 = (b + c)^2 - (c - b)^2 = 4bc \implies a^2 = bc \qquad \text{--- (iii)}$$

Substitute $c = a + 2b$ into (iii):

$$a^2 = b(a + 2b) \implies a^2 - ab - 2b^2 = 0 \implies (a - 2b)(a + b) = 0$$

Since $a, b > 0$, we get $a = 2b$. Substituting $a = 2b$ into (ii):

$$2b(2b + b) = 6 \implies 6b^2 = 6 \implies b = 1$$

Therefore, $a = 2(1) = 2$ (and $c = 4$). The radius of the inscribed circle is $2$.

### Example 20: Circle and Parabola Touching at Two Points

**Idea / Strategy:** Substitute $y^2 = 4x$ into the circle equation and check the roots of the resulting quadratic in $x$. A repeated root with $x > 0$ means the two curves touch at two symmetric points.

Determine whether the two curves $C_1: y^2 = 4x$ and $C_2: x^2 + y^2 - 6x + 1 = 0$ intersect, touch, or miss each other.

**Solution:**

Substitute $y^2 = 4x$ into $C_2$:

$$x^2 + 4x - 6x + 1 = 0 \implies x^2 - 2x + 1 = 0 \implies (x - 1)^2 = 0$$

This gives a repeated root $x = 1$. Substituting $x = 1$ into $y^2 = 4x$ gives $y = \pm 2$.

Because the quadratic in $x$ has a double root at $x = 1$, the curves have the same tangent at both $(1, 2)$ and $(1, -2)$. Hence, $C_1$ and $C_2$ **touch each other at exactly two points**.

### Example 21: Incircle of an Equilateral Triangle   Equation, Contact Points, and Sides (Comprehension)

**Idea / Strategy:** Use the parametric equation of the normal $OD$ through $D$ to locate the centre $O$ on the same side of $PQ$ as the origin. Then use the $120^\circ$ rotational symmetry of an equilateral triangle around its incentre to find $E$, $F$, and the remaining two sides.

A circle $C$ of radius $1$ is inscribed in an equilateral triangle $PQR$. The points of contact of $C$ with the sides $PQ, QR, RP$ are $D, E, F$ respectively. The line $PQ$ is given by $\sqrt{3}x + y - 6 = 0$ and the point $D$ is $\left(\frac{3\sqrt{3}}{2}, \frac{3}{2}\right)$. Further, it is given that the origin and the centre of $C$ are on the same side of the line $PQ$.

1. Find the equation of circle $C$.
2. Find the coordinates of points $E$ and $F$.
3. Find the equations of the sides $RP$ and $RQ$ (or $PQ$'s adjacent sides $RP$ and $QR$ as labelled).

**Solution:**

**Part 1 (Equation of circle $C$):**

The slope of $PQ$ ($\sqrt{3}x + y - 6 = 0$) is $m_{PQ} = -\sqrt{3}$. Since $OD \perp PQ$, the slope of $OD$ is:

$$m_{OD} = \frac{1}{\sqrt{3}} = \tan\theta \implies \theta = 30^\circ$$

So $\cos\theta = \frac{\sqrt{3}}{2}$ and $\sin\theta = \frac{1}{2}$. Using the parametric form along $OD$ at distance $r = 1$ from $D\left(\frac{3\sqrt{3}}{2}, \frac{3}{2}\right)$:

$$\frac{x - \frac{3\sqrt{3}}{2}}{\frac{\sqrt{3}}{2}} = \frac{y - \frac{3}{2}}{\frac{1}{2}} = \pm 1$$

- Taking $+1$ gives $(2\sqrt{3}, 2)$.
- Taking $-1$ gives $(\sqrt{3}, 1)$.

For the origin $(0, 0)$, $\sqrt{3}(0) + 0 - 6 = -6 < 0$. Checking $(\sqrt{3}, 1)$: $\sqrt{3}(\sqrt{3}) + 1 - 6 = -2 < 0$ (same sign as the origin), whereas $(2\sqrt{3}, 2)$ gives $6 + 2 - 6 = +2 > 0$.

Thus, the centre is $O(\sqrt{3}, 1)$, and the equation of circle $C$ is:

$$(x - \sqrt{3})^2 + (y - 1)^2 = 1$$

**Part 2 (Points $E$ and $F$):**

In an equilateral triangle, the three radii $OD, OE, OF$ to the contact points are spaced $120^\circ$ apart around $O(\sqrt{3}, 1)$. Since $OD$ points along $30^\circ$ (from $O$ to $D$):

- Rotating by $+120^\circ$ gives angle $30^\circ + 120^\circ = 150^\circ$, with direction cosines $\left(-\frac{\sqrt{3}}{2}, \frac{1}{2}\right)$:

$$\frac{x - \sqrt{3}}{-\frac{\sqrt{3}}{2}} = \frac{y - 1}{\frac{1}{2}} = 1 \implies E = \left(\frac{\sqrt{3}}{2}, \frac{3}{2}\right)$$

- Rotating by $-120^\circ$ gives angle $30^\circ - 120^\circ = -90^\circ$, with direction cosines $(0, -1)$:

$$\frac{x - \sqrt{3}}{0} = \frac{y - 1}{-1} = 1 \implies F = (\sqrt{3}, 0)$$

(Note: depending on whether $R$ is at the bottom-left or top, the roles of $E$ and $F$ as $\left(\frac{\sqrt{3}}{2}, \frac{3}{2}\right)$ and $(\sqrt{3}, 0)$ match the pair $\left(\frac{\sqrt{3}}{2}, \frac{3}{2}\right), (\sqrt{3}, 0)$.)

**Part 3 (Equations of the other two sides):**

- At $(\sqrt{3}, 0)$, the radius from $O(\sqrt{3}, 1)$ is vertical, so the tangent side is horizontal:

$$y = 0$$

- At $\left(\frac{\sqrt{3}}{2}, \frac{3}{2}\right)$, the radius from $O(\sqrt{3}, 1)$ has slope $\frac{3/2 - 1}{\sqrt{3}/2 - \sqrt{3}} = -\frac{1}{\sqrt{3}}$, so the tangent side has slope $\sqrt{3}$:

$$y - \frac{3}{2} = \sqrt{3}\left(x - \frac{\sqrt{3}}{2}\right) \implies y - \frac{3}{2} = \sqrt{3}x - \frac{3}{2} \implies y = \sqrt{3}x$$

Thus, the equations of the remaining two sides are $y = \sqrt{3}x$ and $y = 0$.

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Two distinct intersections (line & circle) | $p < r$ | $p =$ perpendicular distance from centre to line |
| Circle on $AB$ as diameter | $(x - x_1)(x - x_2) + (y - y_1)(y - y_2) = 0$ | Smallest circle through $A$ and $B$ |
| Circle touching $x$-axis at $(a, 0)$ | $(x - a)^2 + y^2 + \lambda y = 0$ | $\lambda \neq 0$ for non-degenerate circle |
| Circle touching $y$-axis at $(0, b)$ | $x^2 + (y - b)^2 + \lambda x = 0$ | $\lambda \neq 0$ for non-degenerate circle |
| Touching circles | $|C_1C_2| = r_1 + r_2$ or $|C_1C_2| = |r_1 - r_2|$ | External or internal contact |
| External centre of similitude | $\left(\frac{r_1 x_2 - r_2 x_1}{r_1 - r_2}, \frac{r_1 y_2 - r_2 y_1}{r_1 - r_2}\right)$ | $r_1 \neq r_2$ |
| Orthogonality of two circles | $2g_1g_2 + 2f_1f_2 = c_1 + c_2$ | Standard form $x^2 + y^2 + 2gx + 2fy + c = 0$ |
| Circumcircle of tangent triangle $\triangle PAB$ | Diameter $OP$ | $O =$ centre of given circle |

---

## Common Mistakes and JEE Traps

1. **Forgetting internal contact when two circles touch:**
   - *Wrong:* Checking only $|C_1C_2| = r_1 + r_2$.
   - *Right:* Always check both $|C_1C_2| = r_1 + r_2$ (external) and $|C_1C_2| = |r_1 - r_2|$ (internal). In Example 8, external contact gives $c = 0$ (impossible), and only internal contact gives $|a| = c$.

2. **Ignoring the "same side as origin" sign check:**
   - *Wrong:* Picking either $(2\sqrt{3}, 2)$ or $(\sqrt{3}, 1)$ arbitrarily in normal-line problems.
   - *Right:* Evaluate the line expression $ax + by + c$ at both the origin and the candidate centre; same side means the two values have the same sign.

3. **Assuming $P$ is on the circle when using $L = \sqrt{S_1}$:**
   - *Wrong:* Plugging a point into $S_1$ without verifying $S_1 > 0$ (outside the circle).
   - *Right:* $L = \sqrt{S_1}$ is valid only when $S_1 \ge 0$ and the circle equation is normalized with coefficients of $x^2$ and $y^2$ equal to $1$.

4. **Confusing direct and transverse common tangents:**
   - *Wrong:* Using internal division for direct common tangents.
   - *Right:* Direct common tangents meet at the **external** division point $\frac{r_1 x_2 - r_2 x_1}{r_1 - r_2}$, while transverse common tangents meet at the **internal** division point $\frac{r_1 x_2 + r_2 x_1}{r_1 + r_2}$.

---

## Quick Check (Try It Yourself)

1. For what values of $k$ does the line $3x - 4y = k$ intersect the circle $(x - 1)^2 + (y + 2)^2 = 16$ at two distinct points?

<details>
<summary>Show Answer & Explanation</summary>

The centre is $(1, -2)$ and radius is $r = 4$. The perpendicular distance from $(1, -2)$ to $3x - 4y - k = 0$ must be less than $4$:

$$\frac{|3(1) - 4(-2) - k|}{\sqrt{3^2 + (-4)^2}} < 4 \implies \frac{|11 - k|}{5} < 4 \implies |k - 11| < 20$$

Therefore, $-9 < k < 31$.

</details>

2. Find the equation of the circle that touches the $y$-axis at $(0, 3)$ and passes through $(1, 0)$.

<details>
<summary>Show Answer & Explanation</summary>

The family of circles touching the $y$-axis at $(0, 3)$ is $x^2 + (y - 3)^2 + \lambda x = 0$. Substituting $(1, 0)$:

$$1 + (0 - 3)^2 + \lambda(1) = 0 \implies 10 + \lambda = 0 \implies \lambda = -10$$

Thus, the circle is $x^2 + y^2 - 10x - 6y + 9 = 0$.

</details>

3. Tangents are drawn from $P(2, 5)$ to the circle $x^2 + y^2 - 4x - 2y - 4 = 0$, touching it at $A$ and $B$. Find the equation of the circumcircle of $\triangle PAB$.

<details>
<summary>Show Answer & Explanation</summary>

The centre of the given circle is $O(2, 1)$. The circumcircle of $\triangle PAB$ has $OP$ as its diameter:

$$(x - 2)(x - 2) + (y - 5)(y - 1) = 0$$

$$x^2 - 4x + 4 + y^2 - 6y + 5 = 0 \implies x^2 + y^2 - 4x - 6y + 9 = 0$$

</details>

