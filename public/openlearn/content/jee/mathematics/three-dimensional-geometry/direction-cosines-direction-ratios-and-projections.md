# Direction Cosines, Direction Ratios, and Projections

## Introduction

In two-dimensional geometry, a single number the slope $m = \tan\theta$ is enough to describe the direction of a line. In three-dimensional space, a single angle cannot pin down a line's orientation because the line can tilt toward or away from three different coordinate axes at once. To describe directions in 3D space cleanly and algebraically, we use **direction cosines** and **direction ratios**, and to measure how much of one segment lies along another line, we use **projections**.

Think of a point $P(x, y, z)$ in a room, where the corner of the floor is the origin $O(0, 0, 0)$ and the three edges meeting at that corner are the $x$-, $y$-, and $z$-axes. The segment $OP$ makes specific angles with the floor edges and the vertical wall edge. Measuring the cosines of those three angles gives us a compact, universal way to track direction, test whether lines are perpendicular, and find shadows (projections) of segments onto axes or other lines.

**Prerequisites:** You should be comfortable with the 3D rectangular Cartesian coordinate system, the distance formula in 3D, basic trigonometry ($\cos(\pi - \theta) = -\cos\theta$ and $\sin^2\theta + \cos^2\theta = 1$), and elementary vector dot products.

---

## Direction Cosines of a Line

If a line makes angles $\alpha$, $\beta$, and $\gamma$ with the positive $x$-axis, $y$-axis, and $z$-axis respectively, then $\cos\alpha$, $\cos\beta$, and $\cos\gamma$ are called the **direction cosines** (abbreviated as **D.C.'s**) of the line. They are universally denoted by $l$, $m$, and $n$:

![3D vector showing direction angles with the three coordinate axes](assets/direction-angles.webp)
*Figure: Direction angles of a vector with the three mutually perpendicular coordinate axes.*

$$
l = \cos\alpha, \quad m = \cos\beta, \quad n = \cos\gamma
$$

### Dual Sets of Direction Cosines

A line extends infinitely in two opposite directions. If one direction of the line makes angles $\alpha, \beta, \gamma$ with the positive $x$-, $y$-, and $z$-axes, then the opposite direction makes angles $\pi - \alpha$, $\pi - \beta$, and $\pi - \gamma$ with those same axes. Using $\cos(\pi - \theta) = -\cos\theta$:

$$
\cos(\pi - \alpha) = -l, \quad \cos(\pi - \beta) = -m, \quad \cos(\pi - \gamma) = -n
$$

Therefore, every line has **two sets of direction cosines**: $(l, m, n)$ and $(-l, -m, -n)$.

### Lines Not Passing Through the Origin

Because parallel lines point in the exact same direction, if a line does not pass through the origin $O$, we can draw a parallel line passing through $O$ and use its angles $\alpha, \beta, \gamma$ with the coordinate axes to define the direction cosines of the original line.

### Direction Cosines of the Coordinate Axes

The positive $x$-axis makes an angle of $0^\circ$ with itself and $90^\circ$ with both the $y$- and $z$-axes. Since $\cos 0^\circ = 1$ and $\cos 90^\circ = 0$, we get the D.C.'s of all three axes directly:

| Axis | Angles $(\alpha, \beta, \gamma)$ | Direction Cosines $(l, m, n)$ |
| :--- | :--- | :--- |
| $x$-axis | $(0^\circ, 90^\circ, 90^\circ)$ | $(1, 0, 0)$ |
| $y$-axis | $(90^\circ, 0^\circ, 90^\circ)$ | $(0, 1, 0)$ |
| $z$-axis | $(90^\circ, 90^\circ, 0^\circ)$ | $(0, 0, 1)$ |

---

## Direction Cosines from a Parallel Vector and the Fundamental Identity

Suppose $\vec{A} = a\hat{i} + b\hat{j} + c\hat{k}$ is a vector parallel to the line whose direction cosines we want to find, with magnitude $|\vec{A}| = \sqrt{a^2 + b^2 + c^2}$.

Taking the dot product of $\vec{A}$ with the unit vector $\hat{i}$ along the $x$-axis:

$$
\vec{A} \cdot \hat{i} = (a\hat{i} + b\hat{j} + c\hat{k}) \cdot \hat{i} = a
$$

By the geometric definition of the dot product, $\vec{A} \cdot \hat{i} = |\vec{A}| |\hat{i}| \cos\alpha = |\vec{A}|\cos\alpha$. Equating the two expressions gives:

$$
l = \cos\alpha = \frac{a}{|\vec{A}|}
$$

Similarly, taking dot products with $\hat{j}$ and $\hat{k}$ gives:

$$
m = \cos\beta = \frac{b}{|\vec{A}|}, \quad n = \cos\gamma = \frac{c}{|\vec{A}|}
$$

Now square and add $l$, $m$, and $n$:

$$
l^2 + m^2 + n^2 = \cos^2\alpha + \cos^2\beta + \cos^2\gamma = \frac{a^2}{|\vec{A}|^2} + \frac{b^2}{|\vec{A}|^2} + \frac{c^2}{|\vec{A}|^2} = \frac{a^2 + b^2 + c^2}{a^2 + b^2 + c^2} = 1
$$

This gives the most important identity for direction cosines:

$$
l^2 + m^2 + n^2 = 1 \quad \text{or} \quad \cos^2\alpha + \cos^2\beta + \cos^2\gamma = 1
$$

### Example 1: Finding the Third Direction Angle

A line $OP$ makes an angle of $120^\circ$ with the $x$-axis and an angle of $60^\circ$ with the $y$-axis. Find the angle made by the line with the $z$-axis.

**Idea / Strategy:** We know $\alpha$ and $\beta$, so we can compute $\cos\alpha$ and $\cos\beta$ and substitute them into $\cos^2\alpha + \cos^2\beta + \cos^2\gamma = 1$ to solve for $\gamma$.

**Step 1:** Compute $\cos\alpha$ and $\cos\beta$.
Given $\alpha = 120^\circ$ and $\beta = 60^\circ$:

$$
\cos\alpha = \cos 120^\circ = -\frac{1}{2}, \quad \cos\beta = \cos 60^\circ = \frac{1}{2}
$$

**Step 2:** Apply the identity $\cos^2\alpha + \cos^2\beta + \cos^2\gamma = 1$.

$$
\left(-\frac{1}{2}\right)^2 + \left(\frac{1}{2}\right)^2 + \cos^2\gamma = 1
$$

$$
\frac{1}{4} + \frac{1}{4} + \cos^2\gamma = 1 \implies \cos^2\gamma = 1 - \frac{1}{2} = \frac{1}{2}
$$

**Step 3:** Solve for $\cos\gamma$ and $\gamma$.

$$
\cos\gamma = \pm\frac{1}{\sqrt{2}}
$$

Since $\gamma \in [0^\circ, 180^\circ]$, this gives $\gamma = 45^\circ$ or $\gamma = 135^\circ$.

### Example 2: Finding the Missing Direction Cosine

If $\alpha, \beta, \gamma$ are the direction angles of a vector and $\cos\alpha = \frac{14}{15}$, $\cos\beta = \frac{1}{3}$, find $\cos\gamma$.

**Idea / Strategy:** Substitute the two given direction cosines directly into $\cos^2\alpha + \cos^2\beta + \cos^2\gamma = 1$ and take the square root, keeping both positive and negative signs.

**Step 1:** Substitute into the identity.

$$
\left(\frac{14}{15}\right)^2 + \left(\frac{1}{3}\right)^2 + \cos^2\gamma = 1
$$

$$
\cos^2\gamma = 1 - \frac{196}{225} - \frac{1}{9}
$$

**Step 2:** Combine fractions over the common denominator $225$.

$$
\cos^2\gamma = \frac{225 - 196 - 25}{225} = \frac{4}{225}
$$

**Step 3:** Take the square root.

$$
\cos\gamma = \pm\frac{2}{15}
$$

### Example 3: Evaluating $\sin^2\alpha + \sin^2\beta + \sin^2\gamma$

If $\alpha, \beta, \gamma$ are the angles a line makes with the positive directions of the coordinate axes, find the value of $\sin^2\alpha + \sin^2\beta + \sin^2\gamma$.

**Idea / Strategy:** Convert each $\sin^2\theta$ to $1 - \cos^2\theta$ so we can use $\cos^2\alpha + \cos^2\beta + \cos^2\gamma = 1$.

**Step 1:** Rewrite using the Pythagorean identity $\sin^2\theta = 1 - \cos^2\theta$.

$$
\sin^2\alpha + \sin^2\beta + \sin^2\gamma = (1 - \cos^2\alpha) + (1 - \cos^2\beta) + (1 - \cos^2\gamma)
$$

**Step 2:** Group the constants and the cosine terms.

$$
= 3 - (\cos^2\alpha + \cos^2\beta + \cos^2\gamma) = 3 - 1 = 2
$$

Thus, $\sin^2\alpha + \sin^2\beta + \sin^2\gamma = 2$ for every line in 3D space.

### Example 4: Checking Feasibility of Direction Angles

If a line makes angles of $30^\circ$ and $45^\circ$ with the $x$-axis and $y$-axis respectively, what is the angle made by it with the $z$-axis?

**Idea / Strategy:** Always test whether $\cos^2\alpha + \cos^2\beta \le 1$ before assuming a third angle $\gamma$ exists.

**Step 1:** Substitute $\alpha = 30^\circ$ and $\beta = 45^\circ$ into $\cos^2\alpha + \cos^2\beta + \cos^2\gamma = 1$.

$$
\cos^2 30^\circ + \cos^2 45^\circ + \cos^2\gamma = 1
$$

$$
\left(\frac{\sqrt{3}}{2}\right)^2 + \left(\frac{1}{\sqrt{2}}\right)^2 + \cos^2\gamma = 1
$$

$$
\frac{3}{4} + \frac{1}{2} + \cos^2\gamma = 1 \implies \cos^2\gamma = 1 - \frac{3}{4} - \frac{1}{2} = -\frac{1}{4}
$$

**Step 2:** Check domain validity.
Since $\cos^2\gamma$ cannot be negative for any real angle $\gamma$, no such line exists in 3D space.

---

## Direction Ratios and Their Relation to Direction Cosines

Any three numbers $a, b, c$ that are proportional to the direction cosines $l, m, n$ of a line are called **direction ratios** (abbreviated as **D.R.'s**) of the line:

$$
\frac{l}{a} = \frac{m}{b} = \frac{n}{c}
$$

Because multiplying $(a, b, c)$ by any non-zero constant $k$ preserves the proportions, a given line has **infinitely many sets of direction ratios**, whereas it has only **two sets of direction cosines**: $(l, m, n)$ and $(-l, -m, -n)$.

### Converting Direction Ratios to Direction Cosines

Starting from $\frac{l}{a} = \frac{m}{b} = \frac{n}{c}$, square each ratio:

$$
\frac{l^2}{a^2} = \frac{m^2}{b^2} = \frac{n^2}{c^2}
$$

Using the property of equal ratios (adding numerators and denominators) together with $l^2 + m^2 + n^2 = 1$:

$$
\frac{l^2}{a^2} = \frac{m^2}{b^2} = \frac{n^2}{c^2} = \frac{l^2 + m^2 + n^2}{a^2 + b^2 + c^2} = \frac{1}{a^2 + b^2 + c^2}
$$

Taking the square root gives the exact relation between D.C.'s and D.R.'s:

$$
l = \pm\frac{a}{\sqrt{a^2 + b^2 + c^2}}, \quad m = \pm\frac{b}{\sqrt{a^2 + b^2 + c^2}}, \quad n = \pm\frac{c}{\sqrt{a^2 + b^2 + c^2}}
$$

(All three take the same sign either all $+$ or all $-$.)

### Direction Ratios and Direction Cosines of a Line Joining Two Points

Let $A(x_1, y_1, z_1)$ and $B(x_2, y_2, z_2)$ be two distinct points in space, and let $r = AB = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}$ be the distance between them.

- The **direction ratios** of line $AB$ are:
  

$$
a = x_2 - x_1, \quad b = y_2 - y_1, \quad c = z_2 - z_1
$$

- The **direction cosines** of line $AB$ are:
  

$$
l = \frac{x_2 - x_1}{r}, \quad m = \frac{y_2 - y_1}{r}, \quad n = \frac{z_2 - z_1}{r}
$$

  (or the negated set with $x_1 - x_2$, $y_1 - y_2$, $z_1 - z_2$ in the numerators).

### Example 5: Direction Ratios of the Line Joining Two Points

Find the direction ratios of the line joining the points $(4, 3, -5)$ and $(-2, 1, -8)$.

**Idea / Strategy:** Subtract the coordinates of the second point from the first (or vice versa) to get one valid set of direction ratios $(a, b, c)$.

**Step 1:** Compute $a = x_1 - x_2$, $b = y_1 - y_2$, and $c = z_1 - z_2$.

$$
a = 4 - (-2) = 6
$$

$$
b = 3 - 1 = 2
$$

$$
c = -5 - (-8) = 3
$$

Thus, the direction ratios are $6, 2, 3$. (Note: $-6, -2, -3$ is also a valid set of direction ratios for the same line.)

### Example 6: Converting Direction Ratios to Direction Cosines

A line has direction ratios $6, 2, 3$. Find its direction cosines and verify the fundamental identity.

**Idea / Strategy:** Divide each direction ratio by $\sqrt{a^2 + b^2 + c^2}$, remembering both the $+$ and $-$ sets.

**Step 1:** Compute $\sqrt{a^2 + b^2 + c^2}$.

$$
\sqrt{6^2 + 2^2 + 3^2} = \sqrt{36 + 4 + 9} = \sqrt{49} = 7
$$

**Step 2:** Write the direction cosines.

$$
l = \pm\frac{6}{7}, \quad m = \pm\frac{2}{7}, \quad n = \pm\frac{3}{7}
$$

**Step 3:** Verify $l^2 + m^2 + n^2 = 1$.

$$
\left(\frac{6}{7}\right)^2 + \left(\frac{2}{7}\right)^2 + \left(\frac{3}{7}\right)^2 = \frac{36 + 4 + 9}{49} = \frac{49}{49} = 1
$$

---

## Projections on Coordinate Axes and Arbitrary Lines

### Projection of $OP$ on Coordinate Axes

Let $O(0, 0, 0)$ be the origin and $P(x, y, z)$ be a point in space at distance $r = |OP| = \sqrt{x^2 + y^2 + z^2}$. Let $A$ be the foot of the perpendicular from $P$ onto the $x$-axis, so $\triangle OAP$ is right-angled at $A$ with $OA = x$ (signed) and $|OA| = |x|$.

- The **projections** (lengths) of segment $OP$ on the coordinate axes are the absolute values of the coordinates of $P$:
  

$$
\text{Projection on } x\text{-axis} = |x|, \quad \text{on } y\text{-axis} = |y|, \quad \text{on } z\text{-axis} = |z|
$$

- From $\triangle OAP$, $\cos\alpha = \frac{x}{\sqrt{x^2 + y^2 + z^2}} = \frac{x}{|OP|}$. Setting $|OP| = r$ and $l = \cos\alpha$, $m = \cos\beta$, $n = \cos\gamma$:

$$
x = lr, \quad y = mr, \quad z = nr
$$

### Example 7: Expressing Coordinates in Terms of Distance and Direction Cosines

The coordinates of point $P$ are $(x, y, z)$ and the direction cosines of the line $OP$ (where $O$ is the origin) are $l, m, n$. If $OP = r$, express $x, y, z$ in terms of $l, m, n, r$.

**Idea / Strategy:** Use the two-point direction cosine formula between $O(0, 0, 0)$ and $P(x, y, z)$ with distance $r = \sqrt{x^2 + y^2 + z^2}$.

**Step 1:** Write $l, m, n$ for segment $OP$.

$$
l = \frac{x - 0}{r} = \frac{x}{r}, \quad m = \frac{y - 0}{r} = \frac{y}{r}, \quad n = \frac{z - 0}{r} = \frac{z}{r}
$$

**Step 2:** Solve for $x, y, z$.

$$
x = lr, \quad y = mr, \quad z = nr
$$

### Projection of Line Segment $AB$ on Coordinate Axes

Let $A(x_1, y_1, z_1)$ and $B(x_2, y_2, z_2)$ be two points. The projections of $A$ and $B$ onto the $x$-axis are $E(x_1, 0, 0)$ and $F(x_2, 0, 0)$, respectively. Therefore, the length of the projection of $AB$ onto the $x$-axis is $EF = |x_2 - x_1|$.

Similarly, the projections of $AB$ on the coordinate axes are:

$$
\text{On } x\text{-axis: } |x_2 - x_1|, \quad \text{On } y\text{-axis: } |y_2 - y_1|, \quad \text{On } z\text{-axis: } |z_2 - z_1|
$$

### Example 8: Finding the Length of a Line Segment from Its Axis Projections

If the projections of a line segment on the coordinate axes are $2, -1, 2$, find the length of the line segment.

**Idea / Strategy:** The signed projections along the $x$-, $y$-, and $z$-axes are $x_2 - x_1 = 2$, $y_2 - y_1 = -1$, and $z_2 - z_1 = 2$, so the segment length is $r = \sqrt{\Delta x^2 + \Delta y^2 + \Delta z^2}$.

**Step 1:** Substitute the three projections into the distance formula.

$$
r = \sqrt{2^2 + (-1)^2 + 2^2} = \sqrt{4 + 1 + 4} = \sqrt{9} = 3
$$

The length of the line segment is $3$.

### Projection of Line Segment $AB$ on Any Line

Let $A(x_1, y_1, z_1)$ and $B(x_2, y_2, z_2)$ be two points, and let $EF$ be a line with direction cosines $l, m, n$. Suppose segment $AB$ makes an angle $\theta$ with line $EF$. The length of the projection $CD$ of $AB$ onto $EF$ is $AB|\cos\theta|$.

![Scalar projection of one vector onto another](assets/scalar-vector-projection.webp)
*Figure: Perpendicular projection of a directed segment onto another line illustrating the magnitude factor cos(theta).*

Using the direction cosines of $AB$ namely $\frac{x_2 - x_1}{AB}, \frac{y_2 - y_1}{AB}, \frac{z_2 - z_1}{AB}$ the cosine of the angle $\theta$ between $AB$ and $EF$ is:

$$
\cos\theta = \frac{(x_2 - x_1)l + (y_2 - y_1)m + (z_2 - z_1)n}{\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}}
$$

Multiplying by $AB = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}$ cancels the denominator, giving the **length of projection of $AB$ on a line with D.C.'s $(l, m, n)$**:

$$
\text{Projection} = \left|(x_2 - x_1)l + (y_2 - y_1)m + (z_2 - z_1)n\right|
$$

### Example 9: Projection of $AB$ on a Perpendicular Line $CD$

If the coordinates of the points $A, B, C, D$ are $(2, 3, -1)$, $(3, 5, -3)$, $(1, 2, 3)$, and $(3, 5, 7)$ respectively, find the projection of $AB$ on $CD$.

**Idea / Strategy:** First check the direction ratios of $AB$ and $CD$. If their dot product is zero, the lines are perpendicular and the projection is $0$ immediately.

**Step 1:** Find the direction ratios of $AB$ and $CD$.

$$
\text{D.R.'s of } AB: \quad (3 - 2, \; 5 - 3, \; -3 - (-1)) = (1, 2, -2)
$$

$$
\text{D.R.'s of } CD: \quad (3 - 1, \; 5 - 2, \; 7 - 3) = (2, 3, 4)
$$

**Step 2:** Check the dot product $a_1a_2 + b_1b_2 + c_1c_2$.

$$
1(2) + 2(3) + (-2)(4) = 2 + 6 - 8 = 0
$$

Since $AB$ and $CD$ are perpendicular, the projection of $AB$ on $CD$ is $0$.

### Example 10: Projection of a Segment on a Line Given by Direction Ratios

Find the length of the projection of the line segment joining the points $(-1, 0, 3)$ and $(2, 5, 1)$ on the line whose direction ratios are $6, 2, 3$.

**Idea / Strategy:** Convert the given direction ratios $(6, 2, 3)$ into direction cosines $(l, m, n)$ first never plug raw D.R.'s into the projection formula and then apply $|(x_2 - x_1)l + (y_2 - y_1)m + (z_2 - z_1)n|$.

**Step 1:** Find the direction cosines $l, m, n$ of the line with D.R.'s $6, 2, 3$.

$$
\frac{l}{6} = \frac{m}{2} = \frac{n}{3} = \frac{\sqrt{l^2 + m^2 + n^2}}{\sqrt{6^2 + 2^2 + 3^2}} = \frac{1}{\sqrt{49}} = \frac{1}{7}
$$

$$
l = \frac{6}{7}, \quad m = \frac{2}{7}, \quad n = \frac{3}{7}
$$

**Step 2:** Compute the coordinate differences from $A(-1, 0, 3)$ to $B(2, 5, 1)$.

$$
x_2 - x_1 = 2 - (-1) = 3, \quad y_2 - y_1 = 5 - 0 = 5, \quad z_2 - z_1 = 1 - 3 = -2
$$

**Step 3:** Substitute into the projection formula.

$$
\text{Projection} = \left|\frac{6}{7}(3) + \frac{2}{7}(5) + \frac{3}{7}(-2)\right| = \left|\frac{18 + 10 - 6}{7}\right| = \frac{22}{7}
$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Direction cosines (D.C.'s) | $l = \cos\alpha,\; m = \cos\beta,\; n = \cos\gamma$ | $\alpha, \beta, \gamma \in [0^\circ, 180^\circ]$ with $+x, +y, +z$ axes |
| Dual sets of D.C.'s | $(l, m, n)$ and $(-l, -m, -n)$ | Opposite directions along the same line |
| Fundamental D.C. identity | $l^2 + m^2 + n^2 = 1$ | Holds for every line; $\sin^2\alpha + \sin^2\beta + \sin^2\gamma = 2$ |
| D.C.'s from parallel vector $\vec{A} = a\hat{i} + b\hat{j} + c\hat{k}$ | $l = \frac{a}{\|\vec{A}\|},\; m = \frac{b}{\|\vec{A}\|},\; n = \frac{c}{\|\vec{A}\|}$ | $\|\vec{A}\| = \sqrt{a^2 + b^2 + c^2} \neq 0$ |
| D.C.'s from D.R.'s $(a, b, c)$ | $l = \pm\frac{a}{\sqrt{a^2+b^2+c^2}},\; m = \pm\frac{b}{\sqrt{a^2+b^2+c^2}},\; n = \pm\frac{c}{\sqrt{a^2+b^2+c^2}}$ | $a, b, c$ not all zero; infinite D.R. sets exist |
| D.R.'s of line joining $A(x_1, y_1, z_1)$ and $B(x_2, y_2, z_2)$ | $a = x_2 - x_1,\; b = y_2 - y_1,\; c = z_2 - z_1$ | $A \neq B$ |
| Coordinates of $P(x, y, z)$ from $OP = r$ | $x = lr,\; y = mr,\; z = nr$ | $O$ is origin; $l, m, n$ are D.C.'s of $OP$ |
| Projection of $AB$ on coordinate axes | $\|x_2 - x_1\|,\; \|y_2 - y_1\|,\; \|z_2 - z_1\|$ | Length is non-negative |
| Projection of $AB$ on line with D.C.'s $(l, m, n)$ | $\|(x_2 - x_1)l + (y_2 - y_1)m + (z_2 - z_1)n\|$ | Must use D.C.'s $(l, m, n)$, not unnormalized D.R.'s |

---

## Common Mistakes and JEE Traps

- **Using D.R.'s directly in the projection formula:**
  - *Wrong:* Plugging $(a, b, c)$ into $|(x_2 - x_1)a + (y_2 - y_1)b + (z_2 - z_1)c|$.
  - *Right:* Always normalize $(a, b, c)$ by $\sqrt{a^2 + b^2 + c^2}$ to get D.C.'s $(l, m, n)$ first, as in Example 10.
- **Forgetting the $\pm$ sign when finding $\cos\gamma$ or converting D.R.'s to D.C.'s:**
  - *Wrong:* Writing only $\gamma = 45^\circ$ when $\cos^2\gamma = \frac{1}{2}$.
  - *Right:* $\cos\gamma = \pm\frac{1}{\sqrt{2}}$ gives both $\gamma = 45^\circ$ and $\gamma = 135^\circ$.
- **Assuming any two angles $\alpha, \beta$ can form a valid 3D line:**
  - *Wrong:* Solving for $\gamma$ without checking $\cos^2\alpha + \cos^2\beta \le 1$.
  - *Right:* If $\cos^2\alpha + \cos^2\beta > 1$ (e.g., $30^\circ$ and $45^\circ$), then $\cos^2\gamma < 0$, so no real line exists.
- **Confusing $x = lr$ with $x = ar$:**
  - *Wrong:* Using direction ratios $(a, b, c)$ in $x = ar$ when $r = OP$ is the actual distance from the origin.
  - *Right:* $x = lr, y = mr, z = nr$ holds only when $(l, m, n)$ are **direction cosines** satisfying $l^2 + m^2 + n^2 = 1$.

---

## Quick Check (Try It Yourself)

1. A line makes angles $45^\circ$ and $60^\circ$ with the positive $x$-axis and $y$-axis respectively. Find the possible angles it makes with the $z$-axis.

<details>
<summary>Show Answer & Explanation</summary>

Using $\cos^2\alpha + \cos^2\beta + \cos^2\gamma = 1$:

$$\cos^2 45^\circ + \cos^2 60^\circ + \cos^2\gamma = 1$$

$$\frac{1}{2} + \frac{1}{4} + \cos^2\gamma = 1 \implies \cos^2\gamma = \frac{1}{4} \implies \cos\gamma = \pm\frac{1}{2}$$

Therefore, $\gamma = 60^\circ$ or $120^\circ$.

</details>

2. Find the direction cosines of the line joining the points $A(1, -2, 3)$ and $B(3, 0, 2)$.

<details>
<summary>Show Answer & Explanation</summary>

First find the direction ratios of $AB$:

$$a = 3 - 1 = 2, \quad b = 0 - (-2) = 2, \quad c = 2 - 3 = -1$$

Compute the distance $r = AB = \sqrt{2^2 + 2^2 + (-1)^2} = \sqrt{4 + 4 + 1} = 3$. Dividing each direction ratio by $3$ gives the two sets of direction cosines:

$$\left(\frac{2}{3}, \frac{2}{3}, -\frac{1}{3}\right) \quad \text{or} \quad \left(-\frac{2}{3}, -\frac{2}{3}, \frac{1}{3}\right)$$

</details>

3. Find the length of the projection of the line segment joining $P(1, 2, -1)$ and $Q(4, 0, 5)$ on a line with direction ratios $1, -2, 2$.

<details>
<summary>Show Answer & Explanation</summary>

Normalize the direction ratios $(1, -2, 2)$ by $\sqrt{1^2 + (-2)^2 + 2^2} = \sqrt{9} = 3$:

$$l = \frac{1}{3}, \quad m = -\frac{2}{3}, \quad n = \frac{2}{3}$$

Now apply the projection formula with $P(1, 2, -1)$ and $Q(4, 0, 5)$:

$$\text{Projection} = \left|(4 - 1)\left(\frac{1}{3}\right) + (0 - 2)\left(-\frac{2}{3}\right) + (5 - (-1))\left(\frac{2}{3}\right)\right|$$

$$= \left|1 + \frac{4}{3} + 4\right| = \frac{19}{3}$$

</details>

