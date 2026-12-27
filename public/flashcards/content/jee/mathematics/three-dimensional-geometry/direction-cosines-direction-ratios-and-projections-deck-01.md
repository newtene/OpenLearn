---
deckId: "jee-mathematics-three-dimensional-geometry-direction-cosines-direction-ratios-and-projections-deck-01"
lessonId: "jee-mathematics-three-dimensional-geometry-direction-cosines-direction-ratios-and-projections"
title: "Direction Cosines, Direction Ratios, and Projections - Deck 1"
subject: "Mathematics"
chapter: "Three Dimensional Geometry"
description: "Comprehensive flashcards covering definition of direction cosines, direction angles, fundamental identity, dual sets, coordinate axis values, relation with direction ratios, vector parallel components, two-point formulas, projections on coordinate axes, and projections on arbitrary lines."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [direction-cosines, 3d-geometry, definition]
- **Source:** lesson-notes-intro

**Front:**
What are the direction cosines of a line in three-dimensional space, and what symbols are conventionally used to denote them?

**Hint:**
Think of the angles formed by a directed line with the three positive coordinate axes.

**Solution:**
**Answer:** The direction cosines of a line are the cosines of the angles $\alpha, \beta, \gamma$ that the line makes with the positive directions of the $x$-, $y$-, and $z$-axes respectively. They are universally denoted by $l = \cos\alpha$, $m = \cos\beta$, and $n = \cos\gamma$.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [direction-cosines, dual-sets, properties]
- **Source:** lesson-notes-dual-sets

**Front:**
Why does every line in 3D space possess two distinct sets of direction cosines, and what are they?

**Hint:**
Consider the two opposite directions along an infinite straight line and how angle supplements behave under cosine.

**Solution:**
**Answer:** A line extends infinitely in two opposite directions. If one direction makes angles $\alpha, \beta, \gamma$ with the positive axes (giving $l, m, n$), the opposite direction makes angles $\pi - \alpha, \pi - \beta, \pi - \gamma$. Since $\cos(\pi - \theta) = -\cos\theta$, the two sets of direction cosines are $(l, m, n)$ and $(-l, -m, -n)$.

---

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [direction-cosines, coordinate-axes, standard-values]
- **Source:** lesson-notes-axes

**Front:**
What are the exact direction cosines of the positive $x$-axis, $y$-axis, and $z$-axis in 3D Cartesian coordinates?

**Hint:**
Examine the angles each axis makes with itself ($0^\circ$) and with the other two perpendicular axes ($90^\circ$).

**Solution:**
**Answer:** 
1. $x$-axis: $(1, 0, 0)$ from $(0^\circ, 90^\circ, 90^\circ)$.
2. $y$-axis: $(0, 1, 0)$ from $(90^\circ, 0^\circ, 90^\circ)$.
3. $z$-axis: $(0, 0, 1)$ from $(90^\circ, 90^\circ, 0^\circ)$.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [direction-cosines, fundamental-identity, pythagorean-relation]
- **Source:** lesson-notes-identity

**Front:**
State the fundamental identity satisfied by the direction cosines $l, m, n$ of any line in 3D space, and derive its trigonometric form.

**Hint:**
Relate $l, m, n$ to the components of a parallel unit vector or use the projection of a unit segment.

**Solution:**
**Answer:** The fundamental identity is $l^2 + m^2 + n^2 = 1$, which in trigonometric form is $\cos^2\alpha + \cos^2\beta + \cos^2\gamma = 1$. This follows directly because the sum of squared components of any unit vector equals $1$.

---

## Card 5
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [direction-cosines, vector-components, magnitude]
- **Source:** lesson-notes-vector-relation

**Front:**
If a line is parallel to the vector $\vec{A} = a\hat{i} + b\hat{j} + c\hat{k}$, derive the expressions for its direction cosines $l, m, n$ in terms of $a, b, c$.

**Hint:**
Take the dot product of $\vec{A}$ with each unit coordinate vector $\hat{i}, \hat{j}, \hat{k}$ and divide by the magnitude $\|\vec{A}\|$.

**Solution:**
**Answer:** 
1. Let $\|\vec{A}\| = \sqrt{a^2 + b^2 + c^2}$.
2. The dot product $\vec{A} \cdot \hat{i} = a = \|\vec{A}\|(1)\cos\alpha$, giving $l = \cos\alpha = \frac{a}{\|\vec{A}\|}$.
3. Similarly, $m = \frac{b}{\|\vec{A}\|}$ and $n = \frac{c}{\|\vec{A}\|}$.

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [sine-squared, direction-angles, identity]
- **Source:** example-3

**Front:**
Prove that for any line in 3D space with direction angles $\alpha, \beta, \gamma$, the sum $\sin^2\alpha + \sin^2\beta + \sin^2\gamma$ is always equal to $2$.

**Hint:**
Substitute $\sin^2\theta = 1 - \cos^2\theta$ into each term and use the fundamental D.C. identity.

**Solution:**
**Answer:** 
1. Rewrite $\sin^2\alpha + \sin^2\beta + \sin^2\gamma$ as $(1 - \cos^2\alpha) + (1 - \cos^2\beta) + (1 - \cos^2\gamma)$.
2. Group constants and cosine terms: $3 - (\cos^2\alpha + \cos^2\beta + \cos^2\gamma)$.
3. Since $\cos^2\alpha + \cos^2\beta + \cos^2\gamma = 1$, the sum evaluates to $3 - 1 = 2$.

---

## Card 7
- **Type:** application
- **Difficulty:** medium
- **Tags:** [direction-cosines, calculation, angle-evaluation]
- **Source:** example-1

**Front:**
A line makes an angle of $120^\circ$ with the positive $x$-axis and $60^\circ$ with the positive $y$-axis. Find the possible angle(s) $\gamma$ it makes with the positive $z$-axis.

**Hint:**
Evaluate $\cos 120^\circ$ and $\cos 60^\circ$, then substitute into $\cos^2\alpha + \cos^2\beta + \cos^2\gamma = 1$.

**Solution:**
**Answer:** 
1. $\cos 120^\circ = -\frac{1}{2}$ and $\cos 60^\circ = \frac{1}{2}$.
2. Substitute into the identity: $\left(-\frac{1}{2}\right)^2 + \left(\frac{1}{2}\right)^2 + \cos^2\gamma = 1 \implies \frac{1}{4} + \frac{1}{4} + \cos^2\gamma = 1$.
3. $\cos^2\gamma = \frac{1}{2} \implies \cos\gamma = \pm\frac{1}{\sqrt{2}}$, yielding $\gamma = 45^\circ$ or $135^\circ$.

---

## Card 8
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [direction-angles, domain-feasibility, common-mistakes]
- **Source:** example-4

**Front:**
Explain why a line cannot exist in 3D space if it is claimed to make angles of $30^\circ$ with the $x$-axis and $45^\circ$ with the $y$-axis.

**Hint:**
Compute $\cos^2 30^\circ + \cos^2 45^\circ$ and check whether it exceeds $1$.

**Solution:**
**Answer:** 
1. Compute $\cos^2 30^\circ + \cos^2 45^\circ = \left(\frac{\sqrt{3}}{2}\right)^2 + \left(\frac{1}{\sqrt{2}}\right)^2 = \frac{3}{4} + \frac{1}{2} = \frac{5}{4} = 1.25$.
2. Since $\cos^2\alpha + \cos^2\beta + \cos^2\gamma = 1$, this implies $\cos^2\gamma = 1 - 1.25 = -0.25$.
3. A squared cosine cannot be negative, so no such line can exist in 3D space.

---

## Card 9
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [direction-ratios, proportionality, definition]
- **Source:** lesson-notes-direction-ratios

**Front:**
What are direction ratios of a line, and how do they differ from direction cosines in terms of uniqueness?

**Hint:**
Consider proportionality constants and how scaling a vector affects ratios versus unit vectors.

**Solution:**
**Answer:** Direction ratios are any three numbers $a, b, c$ that are proportional to the direction cosines $l, m, n$ of a line ($\frac{l}{a} = \frac{m}{b} = \frac{n}{c}$). Unlike direction cosines (which have only two unique sets: $(l,m,n)$ and $(-l,-m,-n)$), a line has **infinitely many** sets of direction ratios because $(ka, kb, kc)$ represents the same line for any non-zero scalar $k$.

---

## Card 10
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [direction-ratios, direction-cosines, conversion-formula]
- **Source:** lesson-notes-dr-to-dc

**Front:**
Given the direction ratios $a, b, c$ of a line, state the exact formula to convert them into direction cosines $l, m, n$.

**Hint:**
Divide each ratio by the square root of the sum of their squares, remembering both signs.

**Solution:**
**Answer:** 
Let $S = \sqrt{a^2 + b^2 + c^2}$. The direction cosines are given by:
$$l = \pm\frac{a}{S}, \quad m = \pm\frac{b}{S}, \quad n = \pm\frac{c}{S}$$
where all three choose the same sign (either all positive or all negative).

---

## Card 11
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [two-point-formula, direction-ratios, line-segment]
- **Source:** lesson-notes-two-point

**Front:**
State the formulas for both the direction ratios and direction cosines of the line segment joining two points $A(x_1, y_1, z_1)$ and $B(x_2, y_2, z_2)$ with distance $r = AB$.

**Hint:**
Subtract coordinates for differences and divide by the 3D distance $r$ for cosines.

**Solution:**
**Answer:** 
1. **Direction Ratios:** $a = x_2 - x_1$, $b = y_2 - y_1$, $c = z_2 - z_1$.
2. **Direction Cosines:** $l = \frac{x_2 - x_1}{r}$, $m = \frac{y_2 - y_1}{r}$, $n = \frac{z_2 - z_1}{r}$ (and their negatives).

---

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [direction-cosines, two-points, calculation]
- **Source:** quick-check-2

**Front:**
Find the two sets of direction cosines for the line segment joining $A(1, -2, 3)$ and $B(3, 0, 2)$.

**Hint:**
Calculate coordinate differences $(a, b, c)$, find the distance $r = AB$, and normalize.

**Solution:**
**Answer:** 
1. Differences: $a = 3 - 1 = 2$, $b = 0 - (-2) = 2$, $c = 2 - 3 = -1$.
2. Distance $r = \sqrt{2^2 + 2^2 + (-1)^2} = \sqrt{9} = 3$.
3. Direction cosines: $\left(\frac{2}{3}, \frac{2}{3}, -\frac{1}{3}\right)$ and $\left(-\frac{2}{3}, -\frac{2}{3}, \frac{1}{3}\right)$.

---

## Card 13
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [projections, coordinate-axes, definition]
- **Source:** lesson-notes-axis-projections

**Front:**
What are the lengths of the projections of a position vector $OP$ (where $O$ is the origin and $P$ is $(x, y, z)$) onto the three coordinate axes?

**Hint:**
Examine the rectangular box formed by $P$ and the coordinate planes.

**Solution:**
**Answer:** The lengths of the projections of segment $OP$ on the coordinate axes are simply the absolute values of the coordinates of $P$:
$$\text{On } x\text{-axis: } |x|, \quad \text{On } y\text{-axis: } |y|, \quad \text{On } z\text{-axis: } |z|$$

---

## Card 14
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [coordinates, direction-cosines, distance]
- **Source:** lesson-notes-coord-expression

**Front:**
If a point $P$ is at distance $r$ from the origin $O(0, 0, 0)$ and the line $OP$ has direction cosines $l, m, n$, express the Cartesian coordinates $(x, y, z)$ of $P$ in terms of $l, m, n, r$.

**Hint:**
Use the definition of direction cosines as $\frac{x}{r}, \frac{y}{r}, \frac{z}{r}$.

**Solution:**
**Answer:** 
$$x = lr, \quad y = mr, \quad z = nr$$
This follows directly from $l = \frac{x}{r}$, $m = \frac{y}{r}$, and $n = \frac{z}{r}$.

---

## Card 15
- **Type:** application
- **Difficulty:** easy
- **Tags:** [projections, segment-length, coordinate-differences]
- **Source:** example-8

**Front:**
If the projections of a line segment on the $x$-, $y$-, and $z$-axes are $2, -1,$ and $2$ respectively, what is the total length of the line segment?

**Hint:**
Use the 3D distance formula with the coordinate differences along each axis.

**Solution:**
**Answer:** 
1. The axis projections give the coordinate differences: $|\Delta x| = 2$, $|\Delta y| = |-1| = 1$, $|\Delta z| = 2$.
2. Segment length $r = \sqrt{(\Delta x)^2 + (\Delta y)^2 + (\Delta z)^2} = \sqrt{2^2 + (-1)^2 + 2^2} = \sqrt{4 + 1 + 4} = \sqrt{9} = 3$.

---

## Card 16
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [projections, arbitrary-line, formula]
- **Source:** lesson-notes-line-projection

**Front:**
State the exact formula for the length of the projection of a line segment $AB$ (with endpoints $(x_1, y_1, z_1)$ and $(x_2, y_2, z_2)$) onto an arbitrary line whose direction cosines are $l, m, n$.

**Hint:**
Multiply the length $AB$ by the cosine of the angle between segment $AB$ and the target line.

**Solution:**
**Answer:** 
The length of the projection is given by:
$$\text{Projection} = \left|(x_2 - x_1)l + (y_2 - y_1)m + (z_2 - z_1)n\right|$$

---

## Card 17
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [projections, direction-ratios, common-mistakes]
- **Source:** lesson-notes-trap-dr

**Front:**
What critical error must be avoided when calculating the projection of a line segment on a line given by direction ratios $(a, b, c)$ instead of direction cosines?

**Hint:**
Consider whether unnormalized numbers preserve scalar lengths in dot products.

**Solution:**
**Answer:** **Trap:** Using raw direction ratios $(a, b, c)$ directly in the projection formula without normalizing them. 
**Correction:** You must first convert $(a, b, c)$ into direction cosines $(l, m, n)$ by dividing each by $\sqrt{a^2 + b^2 + c^2}$ before applying the projection formula.

---

## Card 18
- **Type:** application
- **Difficulty:** hard
- **Tags:** [projections, calculation, normalized-dr]
- **Source:** example-10

**Front:**
Find the length of the projection of the line segment joining $A(-1, 0, 3)$ and $B(2, 5, 1)$ on a line whose direction ratios are $6, 2, 3$.

**Hint:**
First normalize direction ratios $6, 2, 3$ to find $l, m, n$, then apply the projection formula.

**Solution:**
**Answer:** 
1. Norm of D.R.'s: $\sqrt{6^2 + 2^2 + 3^2} = 7$, giving D.C.'s $\left(\frac{6}{7}, \frac{2}{7}, \frac{3}{7}\right)$.
2. Coordinate differences: $\Delta x = 3, \Delta y = 5, \Delta z = -2$.
3. Projection = $\left|\frac{6}{7}(3) + \frac{2}{7}(5) + \frac{3}{7}(-2)\right| = \left|\frac{18 + 10 - 6}{7}\right| = \frac{22}{7}$.

---

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [direction-angles, geometry, 3d-axes]
- **Asset:** assets/direction-angles.webp
- **Source:** lesson-notes-figure-1

**Front:**
In the 3D coordinate geometry diagram representing direction angles (`assets/direction-angles.webp`), what do the angles $\alpha, \beta, \text{ and } \gamma$ measure relative to the coordinate system?

**Hint:**
Look at how a directed position vector relates to the positive $x$-, $y$-, and $z$-axes.

**Solution:**
**Answer:** The angles $\alpha, \beta, \text{ and } \gamma$ measure the inclination of a directed line segment (or vector) with the positive direction of the $x$-axis, $y$-axis, and $z$-axis respectively. Their cosines define the direction cosines $l, m, n$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-derived, direction-cosines, angle-relations]
- **Source:** quiz-dcr-3-rephrased

**Front:**
If a line in 3D space has direction cosines where $\cos\alpha = \frac{14}{15}$ and $\cos\beta = \frac{1}{3}$, what are the possible values for $\cos\gamma$?

**Hint:**
Use the fundamental identity $\cos^2\alpha + \cos^2\beta + \cos^2\gamma = 1$ and solve for $\cos\gamma$.

**Solution:**
**Answer:** 
1. Substitute given values: $\left(\frac{14}{15}\right)^2 + \left(\frac{1}{3}\right)^2 + \cos^2\gamma = 1 \implies \frac{196}{225} + \frac{1}{9} + \cos^2\gamma = 1$.
2. Combine fractions: $\frac{196 + 25}{225} + \cos^2\gamma = 1 \implies \frac{221}{225} + \cos^2\gamma = 1$.
3. $\cos^2\gamma = 1 - \frac{221}{225} = \frac{4}{225} \implies \cos\gamma = \pm\frac{2}{15}$.

