# 3D Coordinate System and Distance Formula

## Introduction

In two-dimensional geometry, every point on a flat sheet of paper is uniquely located by an ordered pair $(x, y)$ of real numbers. However, every physical object around us has length, breadth, and height, meaning it exists in three-dimensional space. To pinpoint any location in 3D space such as the corner of a room, the position of a satellite, or a vertex of a crystal two numbers are no longer enough. We need **three independent quantities** $(x, y, z)$, represented along three mutually perpendicular axes.

**Prerequisites:** Comfort with the 2D Cartesian plane, the Pythagorean theorem, and basic algebraic manipulation (squaring binomials and simplifying radicals).

## Rectangular Coordinate System, Axes, and Planes

When three mutually perpendicular planes intersect at a single point, they form three mutually perpendicular lines passing through that point. If we take this common point of intersection as the **origin** $O$, then:

![Right-handed three-dimensional Cartesian coordinate system showing mutually perpendicular x, y, and z axes](assets/3d-coordinate-system.webp)
*Figure: Right-handed 3D rectangular coordinate system with mutually perpendicular OX, OY, and OZ axes intersecting at the origin.*

- The three mutually perpendicular lines are called the **coordinate axes**: the $x$-axis ($OX$), the $y$-axis ($OY$), and the $z$-axis ($OZ$), chosen to form a right-handed system.
- The three planes containing pairs of axes are called the **coordinate planes**:
  - The plane $XOY$ is the **$xy$-plane** (where $z = 0$).
  - The plane $YOZ$ is the **$yz$-plane** (where $x = 0$).
  - The plane $ZOX$ is the **$zx$-plane** (where $y = 0$).

A cartesian system built from three mutually perpendicular lines is called a **rectangular cartesian coordinate system**.

| Coordinate Plane / Axis | Defining Condition | Perpendicular Axis / Plane |
|---|---|---|
| $xy$-plane ($XOY$) | $z = 0$ | Perpendicular to $z$-axis |
| $yz$-plane ($YOZ$) | $x = 0$ | Perpendicular to $x$-axis |
| $zx$-plane ($ZOX$) | $y = 0$ | Perpendicular to $y$-axis |
| $x$-axis ($OX$) | $y = 0, z = 0$ | Intersection of $xy$- and $zx$-planes |
| $y$-axis ($OY$) | $x = 0, z = 0$ | Intersection of $xy$- and $yz$-planes |
| $z$-axis ($OZ$) | $x = 0, y = 0$ | Intersection of $yz$- and $zx$-planes |

## Octants in 3D Space

Every plane bisects three-dimensional space into two halves. Since we have three mutually perpendicular coordinate planes ($xy$-, $yz$-, and $zx$-planes), they divide all of 3D space into **eight** distinct regions called **octants**.

![Three coordinate planes dividing 3D space into eight numbered octants I through VIII](assets/octant-numbers.webp)
*Figure: The three coordinate planes divide three-dimensional space into eight octants (I through VIII).*

Just as the signs of $(x, y)$ identify the four quadrants in 2D, the signs of $(x, y, z)$ identify which octant a point lies in:

| Octant | $x$ | $y$ | $z$ |
|---|---|---|---|
| I ($OXYZ$) | $+$ | $+$ | $+$ |
| II ($OX'YZ$) | $-$ | $+$ | $+$ |
| III ($OX'Y'Z$) | $-$ | $-$ | $+$ |
| IV ($OXY'Z$) | $+$ | $-$ | $+$ |
| V ($OXYZ'$) | $+$ | $+$ | $-$ |
| VI ($OX'YZ'$) | $-$ | $+$ | $-$ |
| VII ($OX'Y'Z'$) | $-$ | $-$ | $-$ |
| VIII ($OXY'Z'$) | $+$ | $-$ | $-$ |

### Example 1: Identifying Octants and Coordinate Planes

Determine the octant or coordinate plane in which each of the following points lies: (a) $(3, -2, 5)$, (b) $(-4, -1, -7)$, and (c) $(0, 6, -2)$.

**Idea / Strategy:** Check whether any coordinate is zero first (which places the point on a coordinate plane or axis). If all three coordinates are non-zero, match the sign pattern $(x, y, z)$ against the octant table.

1. For $(3, -2, 5)$: $x > 0$, $y < 0$, $z > 0$, so the sign pattern is $(+, -, +)$, which lies in **Octant IV**.
2. For $(-4, -1, -7)$: $x < 0$, $y < 0$, $z < 0$, so the sign pattern is $(-, -, -)$, which lies in **Octant VII**.
3. For $(0, 6, -2)$: Since $x = 0$ while $y \neq 0$ and $z \neq 0$, the point does not lie inside any octant; it lies directly on the **$yz$-plane**.

## Coordinates of a Point in Space

Let $P$ be any point in space. Drop perpendiculars from $P$ to the three coordinate planes ($yz$-, $zx$-, and $xy$-planes). Let the signed distances of $P$ from the $yz$-plane, $zx$-plane, and $xy$-plane be $x$, $y$, and $z$ respectively. Then the coordinates of $P$ are written as the ordered triple $P(x, y, z)$.

![A point in 3D space with its rectangular projections onto the coordinate axes and planes](assets/cartesian-coordinates-3d.webp)
*Figure: Representing a point P(x, y, z) in 3D space using its signed perpendicular distances from the coordinate planes.*

If we complete the rectangular box with opposite vertices at the origin $O(0,0,0)$ and $P(x, y, z)$, and let $A$, $B$, and $C$ be the projections (feet of perpendiculars) of $P$ on the $x$-axis, $y$-axis, and $z$-axis respectively, then:

$$
OA = |x|, \quad OB = |y|, \quad OC = |z|
$$

### Example 2: Finding Lengths from Coordinates and Projections

A point $P$ has coordinates $(-3, 4, -12)$. Find the distances of $P$ from the $xy$-, $yz$-, and $zx$-planes, and write the coordinates of the projections $A, B, C$ of $P$ on the $x$-, $y$-, and $z$-axes.

**Idea / Strategy:** The perpendicular distance from a coordinate plane equals the absolute value of the missing coordinate, and projecting onto a coordinate axis sets the other two coordinates to zero.

1. Distance from the $xy$-plane ($z = 0$) is $|z| = |-12| = 12$.
2. Distance from the $yz$-plane ($x = 0$) is $|x| = |-3| = 3$.
3. Distance from the $zx$-plane ($y = 0$) is $|y| = |4| = 4$.
4. The projections on the $x$-, $y$-, and $z$-axes are $A(-3, 0, 0)$, $B(0, 4, 0)$, and $C(0, 0, -12)$, with edge lengths $OA = 3$, $OB = 4$, and $OC = 12$.

## Distance Formula in 3D

To find the distance between two points $A(x_1, y_1, z_1)$ and $B(x_2, y_2, z_2)$ in space, construct a rectangular box whose edges are parallel to the coordinate axes and whose main diagonal is $AB$. The edge lengths along the $x$-, $y$-, and $z$-directions are $|x_2 - x_1|$, $|y_2 - y_1|$, and $|z_2 - z_1|$. Applying the Pythagorean theorem twice first across the base diagonal, then vertically to $B$ gives:

$$
AB = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}
$$

### Special Case 1: Distance from the Origin

Setting $A = O(0, 0, 0)$ and $B = P(x, y, z)$ in the distance formula gives the distance of $P$ from the origin:

$$
OP = \sqrt{x^2 + y^2 + z^2}
$$

### Special Case 2: Distance of a Point from the Coordinate Axes

Let $P(x, y, z)$ be any point in space, and let $PA$, $PB$, and $PC$ be the perpendiculars drawn from $P$ to the $x$-axis ($OX$), $y$-axis ($OY$), and $z$-axis ($OZ$) respectively.

- The foot of the perpendicular on $OX$ is $A(x, 0, 0)$, so:

$$
PA = \sqrt{(x - x)^2 + (y - 0)^2 + (z - 0)^2} = \sqrt{y^2 + z^2}
$$

- Similarly, with $B(0, y, 0)$ on $OY$ and $C(0, 0, z)$ on $OZ$:

$$
PB = \sqrt{z^2 + x^2}, \quad PC = \sqrt{x^2 + y^2}
$$

### Example 3: Distance from Origin and Coordinate Axes

Find the distance of the point $P(3, -4, 12)$ from the origin and from each of the three coordinate axes.

**Idea / Strategy:** Substitute $(x, y, z) = (3, -4, 12)$ directly into $OP = \sqrt{x^2 + y^2 + z^2}$ and the three axis-distance formulas $PA = \sqrt{y^2 + z^2}$, $PB = \sqrt{z^2 + x^2}$, $PC = \sqrt{x^2 + y^2}$.

1. Distance from the origin:

$$
OP = \sqrt{3^2 + (-4)^2 + 12^2} = \sqrt{9 + 16 + 144} = \sqrt{169} = 13
$$

2. Distance from the $x$-axis:

$$
PA = \sqrt{(-4)^2 + 12^2} = \sqrt{16 + 144} = \sqrt{160} = 4\sqrt{10}
$$

3. Distance from the $y$-axis:

$$
PB = \sqrt{12^2 + 3^2} = \sqrt{144 + 9} = \sqrt{153} = 3\sqrt{17}
$$

4. Distance from the $z$-axis:

$$
PC = \sqrt{3^2 + (-4)^2} = \sqrt{9 + 16} = \sqrt{25} = 5
$$

### Example 4: Proving Collinearity Using the Distance Formula

Prove using the distance formula that the points $P(1, 2, 3)$, $Q(-1, -1, -1)$, and $R(3, 5, 7)$ are collinear.

**Idea / Strategy:** Three points in space are collinear if and only if the sum of the two shorter pairwise distances equals the longest pairwise distance (the degenerate case of the triangle inequality).

1. Compute $PQ$:

$$
PQ = \sqrt{(-1 - 1)^2 + (-1 - 2)^2 + (-1 - 3)^2} = \sqrt{(-2)^2 + (-3)^2 + (-4)^2} = \sqrt{4 + 9 + 16} = \sqrt{29}
$$

2. Compute $QR$:

$$
QR = \sqrt{(3 - (-1))^2 + (5 - (-1))^2 + (7 - (-1))^2} = \sqrt{4^2 + 6^2 + 8^2} = \sqrt{16 + 36 + 64} = \sqrt{116} = 2\sqrt{29}
$$

3. Compute $PR$:

$$
PR = \sqrt{(3 - 1)^2 + (5 - 2)^2 + (7 - 3)^2} = \sqrt{2^2 + 3^2 + 4^2} = \sqrt{4 + 9 + 16} = \sqrt{29}
$$

4. Compare the distances:

$$
PQ + PR = \sqrt{29} + \sqrt{29} = 2\sqrt{29} = QR
$$

Since $QR = PQ + PR$, the three points $P$, $Q$, and $R$ lie on the same straight line (with $P$ between $Q$ and $R$), so they are collinear.

### Example 5: Classifying a Triangle in 3D Space

If the points $A(0, 1, 2)$, $B(2, -1, 3)$, and $C(1, -3, 1)$ are the vertices of a triangle, classify the triangle.

**Idea / Strategy:** Compute all three side lengths $a = BC$, $b = CA$, and $c = AB$ using the distance formula, then check for equal sides (isosceles or equilateral) and the Pythagorean condition (right-angled).

1. Compute $c = AB$:

$$
AB = \sqrt{(2 - 0)^2 + (-1 - 1)^2 + (3 - 2)^2} = \sqrt{4 + 4 + 1} = \sqrt{9} = 3
$$

2. Compute $a = BC$:

$$
BC = \sqrt{(1 - 2)^2 + (-3 - (-1))^2 + (1 - 3)^2} = \sqrt{(-1)^2 + (-2)^2 + (-2)^2} = \sqrt{1 + 4 + 4} = \sqrt{9} = 3
$$

3. Compute $b = CA$:

$$
CA = \sqrt{(1 - 0)^2 + (-3 - 1)^2 + (1 - 2)^2} = \sqrt{1^2 + (-4)^2 + (-1)^2} = \sqrt{1 + 16 + 1} = \sqrt{18} = 3\sqrt{2}
$$

4. Check triangle properties:
   - Two sides are equal ($AB = BC = 3$), so $\triangle ABC$ is **isosceles**.
   - Check the Pythagorean relation: $AB^2 + BC^2 = 9 + 9 = 18 = CA^2$, so $\angle B = 90^\circ$.

Therefore, the triangle is an **isosceles right-angled triangle**.

### Example 6: Finding a 3D Locus Using the Distance Formula (JEE Level)

Find the locus of a point $P(x, y, z)$ the sum of whose distances from $A(1, 0, 0)$ and $B(-1, 0, 0)$ is equal to $10$.

**Idea / Strategy:** Translate the geometric condition $PA + PB = 10$ into an equation with two square roots, isolate one radical on one side before squaring to avoid cross-terms that keep both radicals alive, simplify, and square a second time.

1. Write the distance condition $PA + PB = 10$:

$$
\sqrt{(x - 1)^2 + (y - 0)^2 + (z - 0)^2} + \sqrt{(x + 1)^2 + (y - 0)^2 + (z - 0)^2} = 10
$$

2. Isolate the first radical on the left-hand side:

$$
\sqrt{(x - 1)^2 + y^2 + z^2} = 10 - \sqrt{(x + 1)^2 + y^2 + z^2}
$$

3. Square both sides:

$$
(x - 1)^2 + y^2 + z^2 = 100 + (x + 1)^2 + y^2 + z^2 - 20\sqrt{(x + 1)^2 + y^2 + z^2}
$$

4. Cancel $y^2 + z^2$ and expand $(x - 1)^2$ and $(x + 1)^2$:

$$
x^2 - 2x + 1 = 100 + x^2 + 2x + 1 - 20\sqrt{(x + 1)^2 + y^2 + z^2}
$$

5. Cancel $x^2 + 1$ from both sides and collect terms:

$$
-4x - 100 = -20\sqrt{(x + 1)^2 + y^2 + z^2}
$$

6. Divide both sides by $-4$:

$$
x + 25 = 5\sqrt{(x + 1)^2 + y^2 + z^2}
$$

7. Square both sides a second time:

$$
(x + 25)^2 = 25\left[(x + 1)^2 + y^2 + z^2\right]
$$

$$
x^2 + 50x + 625 = 25\left(x^2 + 2x + 1 + y^2 + z^2\right)
$$

$$
x^2 + 50x + 625 = 25x^2 + 50x + 25 + 25y^2 + 25z^2
$$

8. Cancel $50x$ and move all terms to one side:

$$
24x^2 + 25y^2 + 25z^2 - 600 = 0
$$

9. Domain and validity check: The distance between $A(1,0,0)$ and $B(-1,0,0)$ is $2 < 10$, so solutions exist. Also, on $24x^2 + 25y^2 + 25z^2 = 600$, we have $24x^2 \le 600 \implies |x| \le 5$, which guarantees $x + 25 > 0$, so squaring did not introduce extraneous roots.

The required equation of the locus is $24x^2 + 25y^2 + 25z^2 - 600 = 0$.

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
|---|---|---|
| Coordinates of $P(x, y, z)$ | $OA = \|x\|$, $OB = \|y\|$, $OC = \|z\|$ | $A, B, C$ are projections on $OX, OY, OZ$ |
| Distance between $A(x_1, y_1, z_1)$ and $B(x_2, y_2, z_2)$ | $AB = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}$ | Any two points in $\mathbb{R}^3$ |
| Distance from origin $O(0,0,0)$ | $OP = \sqrt{x^2 + y^2 + z^2}$ | Any point $P(x, y, z)$ |
| Distance from $x$-axis ($OX$) | $PA = \sqrt{y^2 + z^2}$ | Foot of perpendicular is $A(x, 0, 0)$ |
| Distance from $y$-axis ($OY$) | $PB = \sqrt{z^2 + x^2}$ | Foot of perpendicular is $B(0, y, 0)$ |
| Distance from $z$-axis ($OZ$) | $PC = \sqrt{x^2 + y^2}$ | Foot of perpendicular is $C(0, 0, z)$ |
| Collinearity via distances | $PQ + PR = QR$ (longest = sum of other two) | Three points $P, Q, R$ in space |

## Common Mistakes and JEE Traps

1. **Wrong:** Thinking the distance of $P(x, y, z)$ from the $x$-axis is $|x|$.
   **Right:** $|x|$ is the distance of $P$ from the **$yz$-plane**. The distance from the **$x$-axis** is $\sqrt{y^2 + z^2}$, because the foot of the perpendicular on $OX$ is $(x, 0, 0)$.

2. **Wrong:** Squaring $\sqrt{A} + \sqrt{B} = k$ directly as $A + B = k^2$.
   **Right:** Squaring a sum of two radicals gives $A + B + 2\sqrt{AB} = k^2$. Always isolate one radical first ($\sqrt{A} = k - \sqrt{B}$) before squaring, as shown in Example 6.

3. **Wrong:** Checking only $AB = BC$ to conclude a triangle is isosceles without checking $AB^2 + BC^2 = AC^2$.
   **Right:** In JEE MCQs, options often distinguish between "Isosceles" and "Isosceles right-angled". Always check the Pythagorean relation after finding the side lengths.

## Quick Check (Try It Yourself)

1. Find the distance of the point $P(-6, 8, -10)$ from the $y$-axis and from the $zx$-plane.

<details>
<summary>Show Answer & Explanation</summary>

The distance from the $y$-axis is:

$$
PB = \sqrt{z^2 + x^2} = \sqrt{(-10)^2 + (-6)^2} = \sqrt{100 + 36} = \sqrt{136} = 2\sqrt{34}
$$

The distance from the $zx$-plane ($y = 0$) is $|y| = |8| = 8$.

</details>

2. Find the distance between the points $A(2, -1, 3)$ and $B(-2, 1, 3)$.

<details>
<summary>Show Answer & Explanation</summary>

Using the distance formula:

$$
AB = \sqrt{(-2 - 2)^2 + (1 - (-1))^2 + (3 - 3)^2} = \sqrt{(-4)^2 + 2^2 + 0^2} = \sqrt{16 + 4} = \sqrt{20} = 2\sqrt{5}
$$

</details>

3. Which octant does the point $(-2, 5, -3)$ lie in, and what is its distance from the origin?

<details>
<summary>Show Answer & Explanation</summary>

The sign pattern is $(x, y, z) = (-, +, -)$, which corresponds to **Octant VI** ($OX'YZ'$).

Its distance from the origin is:

$$
OP = \sqrt{(-2)^2 + 5^2 + (-3)^2} = \sqrt{4 + 25 + 9} = \sqrt{38}
$$

</details>

