---
deckId: "jee-mathematics-complex-numbers-locus-and-geometry-in-the-argand-plane-deck-02"
lessonId: "jee-mathematics-complex-numbers-locus-and-geometry-in-the-argand-plane"
title: "Locus and Geometry in the Argand Plane Deck 2"
subject: "Mathematics"
chapter: "Complex Numbers"
description: "Hyperbolas, argument rays, circular arcs, inscribed angle theorem, and advanced locus applications in the Argand plane."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [hyperbola, difference-of-distances]
- **Source:** lesson

**Front:** What geometric curve is represented by the locus $\big||z - z_1| - |z - z_2|\big| = c$, where $0 < c < |z_1 - z_2|$?

**Hint:** Think about the locus of points where the absolute difference of distances to two fixed points is constant.

**Solution:**
**Answer:** Hyperbola
1. The absolute difference of distances from $z$ to two fixed points (foci) $z_1$ and $z_2$ is constant ($c$).
2. When $0 < c < |z_1 - z_2|$, this defines a hyperbola with foci at $z_1$ and $z_2$.
3. When $c = |z_1 - z_2|$, it degenerates into a pair of rays; when $c = 0$, it is the perpendicular bisector.

## Card 2
- **Type:** application
- **Difficulty:** hard
- **Tags:** [hyperbola, condition-parameter]
- **Source:** lesson

**Front:** For what range of values of $k$ does the equation $|z + i| - |z - i| = k$ represent a hyperbola?

**Hint:** Compare $|k|$ with the distance between the foci $z_1 = -i$ and $z_2 = i$.

**Solution:**
**Answer:** $-2 < k < 2$ ($k \neq 0$)
1. The distance between the foci $z_1 = -i$ and $z_2 = i$ is $|-i - i| = 2$.
2. For the difference of distances to represent a hyperbola (a single branch when $k \neq 0$), we must have $0 < |k| < |z_1 - z_2|$, which means $-2 < k < 2$ (excluding $k = 0$).
3. At $k = 0$, it reduces to the real axis.

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [argument-ray, origin]
- **Source:** lesson

**Front:** What geometric locus in the Argand plane is represented by $\arg(z) = \theta$?

**Hint:** Consider starting from the origin and moving along a fixed angle $\theta$ with the positive real axis.

**Solution:**
**Answer:** A ray starting at the origin (excluding the origin itself) making angle $\theta$ with the positive real axis
1. The equation fixes the direction angle from the origin to be $\theta$.
2. All non-zero complex numbers satisfying this lie on a ray emanating from $O$.
3. The origin $O$ ($z = 0$) is explicitly excluded because $\arg(0)$ is undefined.

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [argument-ray, shifted-vertex]
- **Source:** lesson

**Front:** What locus is represented by $\arg(z - z_1) = \theta$?

**Hint:** This is a shifted version of the ray from the origin.

**Solution:**
**Answer:** A ray starting at $z_1$ (excluding $z_1$) making angle $\theta$ with the positive real axis
1. Shifting $z$ by $-z_1$ moves the vertex of the ray from the origin to $z_1$.
2. The ray extends in the direction $\theta$ from the starting point $z_1$.
3. The initial point $z_1$ itself is excluded from the locus.

## Card 5
- **Type:** application
- **Difficulty:** medium
- **Tags:** [argument-properties, quotient]
- **Source:** lesson

**Front:** If $\arg(z) = \frac{\pi}{4}$, what is the value of $\arg(z) - \arg\left(\frac{4}{z}\right)$?

**Hint:** Use the logarithm-like property of arguments: $\arg(a/b) = \arg(a) - \arg(b)$, and note that $\arg(4) = 0$.

**Solution:**
**Answer:** $\frac{\pi}{2}$
1. Expand $\arg\left(\frac{4}{z}\right)$ as $\arg(4) - \arg(z) = 0 - \arg(z) = -\arg(z)$.
2. Substitute into the expression: $\arg(z) - (-\arg(z)) = 2\arg(z)$.
3. Since $\arg(z) = \frac{\pi}{4}$, $2\left(\frac{\pi}{4}\right) = \frac{\pi}{2}$.

## Card 6
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [argument-conjugate, properties]
- **Source:** lesson

**Front:** If $z_1, z_2$ and $z_3, z_4$ are two pairs of conjugate complex numbers, what is the value of $\arg\left(\frac{z_1}{z_4}\right) + \arg\left(\frac{z_2}{z_3}\right)$?

**Hint:** Use $\arg(\bar{w}) = -\arg(w)$ for conjugate pairs.

**Solution:**
**Answer:** $0$
1. Split the sum: $(\arg z_1 - \arg z_4) + (\arg z_2 - \arg z_3)$.
2. Group the conjugate arguments: $(\arg z_1 + \arg z_2) - (\arg z_3 + \arg z_4)$.
3. Since $z_1, z_2$ are conjugates, $\arg z_2 = -\arg z_1 \implies \arg z_1 + \arg z_2 = 0$. Similarly, $\arg z_3 + \arg z_4 = 0$, giving $0 - 0 = 0$.

## Card 7
- **Type:** application
- **Difficulty:** medium
- **Tags:** [angular-sector, wedge]
- **Source:** lesson

**Front:** Describe the geometric region defined by $\text{Arg}(z - 1 - i) \ge \frac{\pi}{3}$.

**Hint:** Note the vertex at $1+i$ and remember that principal argument is capped at $\pi$.

**Solution:**
**Answer:** An angular sector (wedge) from angle $\frac{\pi}{3}$ to $\pi$ with vertex $(1, 1)$ excluded
1. The vertex is at $z_1 = 1 + i$ $(1, 1)$.
2. The principal argument range $\text{Arg}(w) \in (-\pi, \pi]$ means the inequality expands to $\frac{\pi}{3} \le \text{Arg}(z - 1 - i) \le \pi$.
3. This forms an angular wedge bounded below by the ray at $\frac{\pi}{3}$ and above by the horizontal ray extending leftward ($\pi$), with the vertex $(1, 1)$ excluded.

## Card 8
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [circular-arc, inscribed-angle-theorem]
- **Source:** lesson

**Front:** What geometric locus is represented by $\text{Arg}\left(\frac{z - z_1}{z - z_2}\right) = \theta$ (where $\theta \neq 0, \pi$) in the Argand plane?

**Hint:** Think about the inscribed angle theorem where a chord subtends a constant angle.

**Solution:**
**Answer:** A circular arc with endpoints $z_1$ and $z_2$ (excluding $z_1$ and $z_2$)
1. $\text{Arg}\left(\frac{z - z_1}{z - z_2}\right) = \arg(z - z_1) - \arg(z - z_2)$ is the directed angle subtended by chord $z_1 z_2$ at $z$.
2. By the inscribed angle theorem, points satisfying a constant subtended angle lie on a circular arc.
3. If $0 < \theta < \frac{\pi}{2}$, it is a major arc; if $\theta = \frac{\pi}{2}$, it is a semicircle; if $\frac{\pi}{2} < \theta < \pi$, it is a minor arc.

## Card 9
- **Type:** application
- **Difficulty:** hard
- **Tags:** [circular-arc, arc-length]
- **Source:** lesson

**Front:** What is the radius of the circular arc given by $\text{Arg}\left(\frac{z - 1}{z + 2i}\right) = \frac{\pi}{3}$?

**Hint:** Find chord length $AB = |1 - (-2i)|$, then use the sine relation $\frac{AB / 2}{r} = \sin(\theta)$.

**Solution:**
**Answer:** $\sqrt{\frac{5}{3}}$
1. The chord endpoints are $A(1, 0)$ and $B(0, -2)$, so chord length $AB = |1 + 2i| = \sqrt{1^2 + 2^2} = \sqrt{5}$.
2. In the circle, half the chord length divided by radius equals $\sin(\theta)$: $\frac{\sqrt{5}/2}{r} = \sin\left(\frac{\pi}{3}\right) = \frac{\sqrt{3}}{2}$.
3. Solving for $r$ gives $r = \frac{\sqrt{5}}{\sqrt{3}} = \sqrt{\frac{5}{3}}$.

## Card 10
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [circular-arc, arc-length-calculation]
- **Source:** lesson

**Front:** For the locus $\text{Arg}\left(\frac{z - 1}{z + 2i}\right) = \frac{\pi}{3}$, what is the central angle subtended by the arc, and why?

**Hint:** Determine whether the arc is major or minor since the inscribed angle is $\frac{\pi}{3} < \frac{\pi}{2}$.

**Solution:**
**Answer:** $\frac{4\pi}{3}$
1. The inscribed angle is $\theta = \frac{\pi}{3} < \frac{\pi}{2}$, which means the locus is the **major arc**.
2. The minor arc subtends a central angle of $2\theta = 2 \cdot \frac{\pi}{3} = \frac{2\pi}{3}$.
3. Therefore, the major arc subtends a central angle of $2\pi - \frac{2\pi}{3} = \frac{4\pi}{3}$.

## Card 11
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [ellipse, line-segment, trap]
- **Source:** lesson

**Front:** Why does the equation $|z - z_1| + |z - z_2| = c$ represent a line segment rather than an ellipse when $c = |z_1 - z_2|$?

**Hint:** Use the triangle inequality for points on a line segment joining two foci.

**Solution:**
**Answer:** Because the sum of distances from any point on the segment to the endpoints equals the segment length.
1. By the triangle inequality, for any point $P$ and two fixed points $A(z_1), B(z_2)$, $PA + PB \ge AB$.
2. Equality holds if and only if $P$ lies on the line segment $AB$ between $A$ and $B$.
3. Thus, when $c = |z_1 - z_2|$, the ellipse collapses into the straight line segment joining the two foci.

## Card 12
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [logarithm, domain, trap]
- **Source:** lesson

**Front:** When finding the locus of $\log_{0.5} |z - 2| > \log_{0.5} |z - i|$, why is stating $4x - 2y > 3$ as the final answer incomplete?

**Hint:** Check if any excluded points from the logarithmic domain satisfy the inequality.

**Solution:**
**Answer:** Because the point $(2, 0)$ satisfies $4x - 2y > 3$ but must be excluded since $\log_{0.5}(0)$ is undefined.
1. The inequality reduces to $|z - 2| < |z - i| \implies 4x - 2y > 3$.
2. The domain requires $|z - 2| > 0 \implies z \neq 2$.
3. Since $z = 2$ satisfies $4x - 2y > 3$, it falls inside the region and must be explicitly excluded.

## Card 13
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [geometry, apollonius-circle, visualization]
- **Asset:** assets/apollonian-circles-svg.webp
- **Source:** lesson

**Front:** What family of geometric curves is generated when $\left|\frac{z - z_1}{z - z_2}\right| = k$ takes different positive constant values of $k$ ($k \neq 1$)?

**Hint:** Examine the concentric or coaxial circles surrounding two fixed foci as shown in the diagram.

**Solution:**
**Answer:** A coaxial family of Apollonius circles
1. As $k$ varies ($\text{with } k > 0, k \neq 1$), each value of $k$ produces a distinct circle.
2. All these circles share the same limiting points (the foci $z_1$ and $z_2$) and are orthogonal to the perpendicular bisector of $z_1 z_2$.
3. They form a coaxial system of circles centered along the line joining $z_1$ and $z_2$.

## Card 14
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [geometry, inscribed-angle, diagram]
- **Asset:** content/jee/mathematics/circle/assets/inscribed-angle.webp
- **Source:** lesson

**Front:** According to the inscribed angle theorem illustrated in the diagram, how is the central angle subtended by a circular arc related to the inscribed angle $\theta$ subtended at any point on the arc?

**Hint:** Compare the angle at the circumference to the angle at the center of the circle.

**Solution:**
**Answer:** The central angle is exactly twice the inscribed angle ($2\theta$).
1. The inscribed angle theorem states that an angle subtended by an arc at the circumference is half the angle subtended at the center.
2. In complex locus equations like $\text{Arg}\left(\frac{z - z_1}{z - z_2}\right) = \theta$, the inscribed angle is $\theta$.
3. Therefore, the central angle of that circular arc is $2\theta$.

## Card 15
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [locus-summary, hyperbola]
- **Source:** lesson

**Front:** Summarize the locus of $z$ for $\big||z - z_1| - |z - z_2|\big| = c$ in the three cases: (i) $0 < c < |z_1 - z_2|$, (ii) $c = |z_1 - z_2|$, (iii) $c > |z_1 - z_2|$.

**Hint:** Compare $c$ with the focal distance $|z_1 - z_2|$ using triangle inequality bounds.

**Solution:**
**Answer:** (i) Hyperbola, (ii) Pair of rays, (iii) Empty set
1. When $0 < c < |z_1 - z_2|$, the absolute difference is less than the distance between foci, forming a hyperbola.
2. When $c = |z_1 - z_2|$, the locus collapses to a pair of rays extending outward along the line segment $z_1 z_2$.
3. When $c > |z_1 - z_2|$, no point can satisfy the condition by the triangle inequality, so the locus is empty.

## Card 16
- **Type:** application
- **Difficulty:** medium
- **Tags:** [intersection-regions, disc, argument-sector]
- **Source:** lesson

**Front:** When finding the intersection of the disc $|z| \le 5$ and the angular region $\text{Arg}(z - 1 - i) > \frac{\pi}{6}$, what are the boundaries of the resulting region?

**Hint:** Combine the circular boundary of radius $5$ with the ray originating from vertex $(1, 1)$.

**Solution:**
**Answer:** A sector of the disc bounded by the ray $\text{Arg}(z - 1 - i) = \frac{\pi}{6}$ and the horizontal ray at $\text{Arg} = \pi$, within the circle $|z| = 5$.
1. The disc $|z| \le 5$ restricts $z$ to be within radius $5$ from the origin.
2. The argument condition restricts $z$ to the angular wedge with vertex $(1, 1)$ and angle range $\left(\frac{\pi}{6}, \pi\right]$.
3. The intersection is the portion of the disc lying inside this wedge.

## Card 17
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [comparison, ellipse, hyperbola]
- **Source:** lesson

**Front:** Compare the algebraic conditions on the constant $c$ in $|z - z_1| \pm |z - z_2| = c$ that distinguish an ellipse from a hyperbola.

**Hint:** Sum of distances vs. absolute difference of distances.

**Solution:**
**Answer:** Ellipse requires sum $c > |z_1 - z_2|$, while hyperbola requires absolute difference $0 < c < |z_1 - z_2|$.
1. For an ellipse, $|z - z_1| + |z - z_2| = c$ needs $c > |z_1 - z_2|$ because the sum of two sides of triangle $P z_1 z_2$ must exceed the third side.
2. For a hyperbola, $\big||z - z_1| - |z - z_2|\big| = c$ needs $0 < c < |z_1 - z_2|$ because the difference between two sides is less than the third side.

## Card 18
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [comparison, line-segment, ray]
- **Source:** lesson

**Front:** Contrast the degenerate loci when $c = |z_1 - z_2|$ for (i) sum of distances $|z - z_1| + |z - z_2| = c$ and (ii) absolute difference of distances $\big||z - z_1| - |z - z_2|\big| = c$.

**Hint:** One collapses between the foci; the other extends outside the foci.

**Solution:**
**Answer:** Sum equality gives a line segment *between* the foci; difference equality gives a pair of rays extending *outward* beyond the foci.
1. For $|z - z_1| + |z - z_2| = |z_1 - z_2|$, $z$ must lie strictly between $z_1$ and $z_2$ (finite line segment).
2. For $\big||z - z_1| - |z - z_2|\big| = |z_1 - z_2|$, $z$ must lie on the line outside the segment $z_1 z_2$ (pair of infinite rays).

## Card 19
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [trap, arc-length, inscribed-angle]
- **Source:** lesson

**Front:** Why is the central angle for $\text{Arg}\left(\frac{z - z_1}{z - z_2}\right) = \frac{\pi}{3}$ equal to $\frac{4\pi}{3}$ rather than $\frac{2\pi}{3}$?

**Hint:** Check whether the inscribed angle $\frac{\pi}{3}$ corresponds to a major arc or a minor arc.

**Solution:**
**Answer:** Because an inscribed angle of $\frac{\pi}{3} < \frac{\pi}{2}$ subtends the major arc, whose central angle is $2\pi - 2\left(\frac{\pi}{3}\right)$.
1. The minor arc subtends a central angle equal to $2 \cdot \frac{\pi}{3} = \frac{2\pi}{3}$.
2. The locus defined by the equation is the major arc on the opposite side of the circle.
3. The central angle for the major arc is $2\pi - \frac{2\pi}{3} = \frac{4\pi}{3}$.

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [quiz, locus, apollonius-circle]
- **Source:** lesson

**Front:** Which of the following represents the center of the Apollonius circle $\left|\frac{z - 1}{z - 4}\right| = 2$?

**Hint:** Find the midpoint of the diameter endpoints $z_{\text{int}}$ and $z_{\text{ext}}$.

**Solution:**
**Answer:** $z = 5$ (or $(5, 0)$)
1. Internal division point $z_{\text{int}} = \frac{1(1) + 2(4)}{1 + 2} = \frac{9}{3} = 3$.
2. External division point $z_{\text{ext}} = \frac{1(1) - 2(4)}{1 - 2} = \frac{-7}{-1} = 7$.
3. The center is the midpoint of diameter endpoints $3$ and $7$, which is $\frac{3 + 7}{2} = 5$.
