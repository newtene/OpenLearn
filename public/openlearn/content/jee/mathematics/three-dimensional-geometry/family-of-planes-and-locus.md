## Introduction

Imagine two flat sheets of glass intersecting along a straight edge, like the pages of an open book meeting at the spine. As you turn one page around that spine, it sweeps out an entire collection of planes all sharing that exact same line of intersection. In three-dimensional coordinate geometry, this collection is called a **family of planes**.

Why does this matter for JEE? Many 3D geometry problems ask you to find a plane that satisfies two conditions: it must contain the intersection of two given planes (or contain a given line), and it must satisfy one extra geometric constraint such as passing through a point, being perpendicular to another plane, or being parallel to a coordinate axis. Instead of finding the line of intersection first and solving a messy system of equations, the family-of-planes equation $u + \lambda v = 0$ reduces the entire problem to finding a single scalar $\lambda$.

In this lesson, you will also master two closely related JEE staples:
- Finding the **locus** of a moving point in 3D space (such as points equidistant from two fixed points, or the centroid of a variable tetrahedron).
- Finding the new equation of a plane when it is **rotated about a line** lying in it.

**Prerequisites:** You should be comfortable with the Cartesian equation of a plane $ax + by + cz + d = 0$, direction ratios of a normal to a plane, the distance formula in 3D, and the conditions for two planes (or a line and a plane) to be perpendicular or parallel.

---

## Family of Planes Through the Line of Intersection

Consider two planes given by:

![Two planes intersecting along a highlighted straight line in three-dimensional space](content/jee/mathematics/matrices/assets/intersecting-planes.webp)
*Figure: Two planes intersecting along a common line; every plane in the family u + lambda*v = 0 contains this line.*

$$
u \equiv ax + by + cz + d = 0
$$

$$
v \equiv a'x + b'y + c'z + d' = 0
$$

The equation of any plane passing through the line of intersection of $u = 0$ and $v = 0$ is given by:

$$
u + \lambda v = 0, \quad \lambda \in \mathbb{R}
$$

Explicitly, this is:

$$
(ax + by + cz + d) + \lambda(a'x + b'y + c'z + d') = 0
$$

$$
(a + \lambda a')x + (b + \lambda b')y + (c + \lambda c')z + (d + \lambda d') = 0
$$

### Why Does This Work? (Step-by-Step Proof)

1. **Linearity (It is a plane):** Since $u$ and $v$ are linear expressions in $x, y, z$, the combination $u + \lambda v = 0$ is also a linear equation in $x, y, z$ (provided at least one of $a + \lambda a'$, $b + \lambda b'$, $c + \lambda c'$ is non-zero). Therefore, it represents a plane.
2. **Containment (It contains the line of intersection):** Let $P(x_0, y_0, z_0)$ be any point on the line of intersection of $u = 0$ and $v = 0$. Then $P$ lies on both planes, so $u(x_0, y_0, z_0) = 0$ and $v(x_0, y_0, z_0) = 0$. Substituting $P$ into $u + \lambda v = 0$ gives:

$$
0 + \lambda(0) = 0
$$

Since every point on the line of intersection satisfies $u + \lambda v = 0$, the entire line lies in this plane for every real $\lambda$.

### Special Case: Parallel Planes

What if the two given planes $u = 0$ and $v = 0$ are **parallel** (so they have no line of intersection)? In that case, their normals are proportional:

$$
\frac{a}{a'} = \frac{b}{b'} = \frac{c}{c'} = k
$$

Then the normal to $u + \lambda v = 0$ has direction ratios $((k + \lambda)a', (k + \lambda)b', (k + \lambda)c')$, which are still proportional to $(a, b, c)$ as long as $\lambda \neq -k$. Thus, when $u = 0$ and $v = 0$ are parallel, $u + \lambda v = 0$ represents a **plane parallel to both given planes**.

```mermaid
flowchart TD
    A["Given planes u = 0 and v = 0"] --> B["Write family: u + lambda*v = 0"]
    B --> C{"What extra condition is given?"}
    C -->|"Passes through (x0, y0, z0)"| D["Substitute (x0, y0, z0) to solve for lambda"]
    C -->|"Perpendicular to plane P = 0"| E["Set dot product of normals = 0"]
    C -->|"Parallel to x-axis / y-axis / z-axis"| F["Set coefficient of x / y / z to 0"]
```

### Example 1: Plane Through the Line of Intersection and a Given Point (Easy)

Find the equation of the plane containing the line of intersection of the planes $x + y + z - 6 = 0$ and $2x + 3y + 4z + 5 = 0$ and passing through the point $(1, 1, 1)$.

**Idea / Strategy:** Write the family of planes $u + \lambda v = 0$, then substitute the coordinates $(1, 1, 1)$ to determine $\lambda$.

**Step 1:** Write the equation of any plane through the line of intersection of the two given planes:

$$
(x + y + z - 6) + \lambda(2x + 3y + 4z + 5) = 0 \quad \text{--- (i)}
$$

**Step 2:** Since this plane passes through $(1, 1, 1)$, substitute $x = 1, y = 1, z = 1$ into (i):

$$
(1 + 1 + 1 - 6) + \lambda(2(1) + 3(1) + 4(1) + 5) = 0
$$

$$
-3 + 14\lambda = 0 \implies \lambda = \frac{3}{14}
$$

**Step 3:** Substitute $\lambda = \frac{3}{14}$ back into (i):

$$
(x + y + z - 6) + \frac{3}{14}(2x + 3y + 4z + 5) = 0
$$

Multiply through by $14$:

$$
14x + 14y + 14z - 84 + 6x + 9y + 12z + 15 = 0
$$

$$
20x + 23y + 26z - 69 = 0
$$

**Domain / Edge-Case Check:** Substituting $(1, 1, 1)$ into $20x + 23y + 26z - 69 = 0$ gives $20 + 23 + 26 - 69 = 0$, confirming the point lies on the plane.

---

### Example 2: Plane Through the Line of Intersection Perpendicular to Another Plane (Medium)

Find the equation of the plane containing the line of intersection of the planes $2x - y = 0$ and $y - 3z = 0$ and perpendicular to the plane $4x + 5y - 3z - 8 = 0$.

**Idea / Strategy:** Form the family $u + \lambda v = 0$, extract its normal vector in terms of $\lambda$, and use the perpendicularity condition $a_1 a_2 + b_1 b_2 + c_1 c_2 = 0$ with the normal of the third plane.

**Step 1:** Write the equation of the plane containing the line of intersection of $2x - y = 0$ and $y - 3z = 0$:

$$
(2x - y) + \lambda(y - 3z) = 0 \quad \text{--- (i)}
$$

Group the coefficients of $x, y, z$:

$$
2x + (\lambda - 1)y - 3\lambda z = 0
$$

**Step 2:** The direction ratios of the normal to plane (i) are $(2, \lambda - 1, -3\lambda)$. The direction ratios of the normal to $4x + 5y - 3z - 8 = 0$ are $(4, 5, -3)$. Since the two planes are perpendicular, the dot product of their normals is zero:

$$
4(2) + 5(\lambda - 1) - 3(-3\lambda) = 0
$$

$$
8 + 5\lambda - 5 + 9\lambda = 0
$$

$$
14\lambda + 3 = 0 \implies \lambda = -\frac{3}{14}
$$

**Step 3:** Substitute $\lambda = -\frac{3}{14}$ into (i):

$$
(2x - y) - \frac{3}{14}(y - 3z) = 0
$$

Multiply through by $14$:

$$
28x - 14y - 3y + 9z = 0
$$

$$
28x - 17y + 9z = 0
$$

**Domain / Edge-Case Check:** The normal to the resulting plane is $(28, -17, 9)$. Taking the dot product with $(4, 5, -3)$ gives $28(4) + (-17)(5) + 9(-3) = 112 - 85 - 27 = 0$, confirming perpendicularity.

---

### Example 3: Plane Through the Line of Intersection Parallel to the $x$-Axis (JEE Level)

Find the equation of the plane through the line of intersection of the planes $ax + by + cz + d = 0$ and $a'x + b'y + c'z + d' = 0$ and parallel to the $x$-axis (given by $y = 0, z = 0$).

**Idea / Strategy:** Write $u + \lambda v = 0$, group the $x, y, z$ terms, and use the fact that a plane parallel to the $x$-axis has its normal perpendicular to the $x$-axis (so the coefficient of $x$ must be $0$).

**Step 1:** Write the family of planes through the line of intersection:

$$
(ax + by + cz + d) + \lambda(a'x + b'y + c'z + d') = 0
$$

Group terms in $x, y, z$:

$$
(a + \lambda a')x + (b + \lambda b')y + (c + \lambda c')z + (d + \lambda d') = 0 \quad \text{--- (i)}
$$

**Step 2:** The $x$-axis has direction ratios $(1, 0, 0)$. For plane (i) to be parallel to the $x$-axis, its normal $(a + \lambda a', b + \lambda b', c + \lambda c')$ must be perpendicular to $(1, 0, 0)$:

$$
1(a + \lambda a') + 0(b + \lambda b') + 0(c + \lambda c') = 0
$$

$$
a + \lambda a' = 0 \implies \lambda = -\frac{a}{a'} \quad (a' \neq 0)
$$

**Step 3:** Substitute $\lambda = -\frac{a}{a'}$ into (i):

$$
y\left(b - \frac{a}{a'}b'\right) + z\left(c - \frac{a}{a'}c'\right) + \left(d - \frac{a}{a'}d'\right) = 0
$$

Multiply through by $a'$:

$$
(a'b - ab')y + (a'c - ac')z + (a'd - ad') = 0
$$

Multiplying by $-1$ gives the equivalent standard form:

$$
(ab' - a'b)y + (ac' - a'c)z + (ad' - a'd) = 0
$$

**Domain / Edge-Case Check:** Notice that if $a' = 0$ and $a \neq 0$, then $v = 0$ itself ($b'y + c'z + d' = 0$) is already parallel to the $x$-axis; in that case, the formula $(ab' - a'b)y + (ac' - a'c)z + (ad' - a'd) = 0$ still yields $a(b'y + c'z + d') = 0 \implies b'y + c'z + d' = 0$, so the final equation holds even when $a' = 0$ (provided $a$ and $a'$ are not both $0$).

---

## Locus of Points in 3D Space

A **locus** is the set of all points $P(x, y, z)$ in space that satisfy a given geometric condition. To find the equation of a locus:
1. Assume the moving point is $P(x, y, z)$ (or $G(\alpha, \beta, \gamma)$ if another variable like $x, y, z$ is used for a plane).
2. Translate the geometric condition into an algebraic equation using the distance formula, perpendicular distance from a plane, or section/centroid formulas.
3. Eliminate any auxiliary parameters and simplify.

A classic result is the **locus of a point equidistant from two fixed points** $A(x_1, y_1, z_1)$ and $B(x_2, y_2, z_2)$. Setting $PA = PB$ and squaring both sides gives:

$$
(x - x_1)^2 + (y - y_1)^2 + (z - z_1)^2 = (x - x_2)^2 + (y - y_2)^2 + (z - z_2)^2
$$

When you expand both sides, the $x^2$, $y^2$, and $z^2$ terms cancel completely, leaving a **first-degree linear equation** in $x, y, z$. Geometrically, this locus is always a **plane** specifically, the perpendicular bisector plane of the line segment $AB$.

### Example 4: Locus of a Point Equidistant from Two Fixed Points (Easy)

A point moves so that its distances from the points $(3, 4, -2)$ and $(2, 3, -3)$ remain equal. Find the equation of the locus and identify its geometric property.

**Idea / Strategy:** Equate the squares of the distances from $P(x, y, z)$ to the two given points, cancel the quadratic terms, and inspect the normal vector of the resulting plane.

**Step 1:** Let $P(x, y, z)$ be the moving point. By the distance formula, $PA^2 = PB^2$:

$$
(x - 3)^2 + (y - 4)^2 + (z + 2)^2 = (x - 2)^2 + (y - 3)^2 + (z + 3)^2
$$

**Step 2:** Expand both sides:

$$
(x^2 - 6x + 9) + (y^2 - 8y + 16) + (z^2 + 4z + 4) = (x^2 - 4x + 4) + (y^2 - 6y + 9) + (z^2 + 6z + 9)
$$

$$
x^2 + y^2 + z^2 - 6x - 8y + 4z + 29 = x^2 + y^2 + z^2 - 4x - 6y + 6z + 22
$$

**Step 3:** Cancel $x^2 + y^2 + z^2$ from both sides and collect like terms:

$$
-6x - 8y + 4z + 29 = -4x - 6y + 6z + 22
$$

$$
2x + 2y + 2z = 7
$$

**Step 4:** Identify the geometric property:
The locus is a plane with normal direction ratios $(2, 2, 2)$, or equivalently $(1, 1, 1)$. Its direction cosines are $\left(\frac{1}{\sqrt{3}}, \frac{1}{\sqrt{3}}, \frac{1}{\sqrt{3}}\right)$, which are all equal. Therefore, the locus is **a plane whose normal is equally inclined to the coordinate axes**.

**Domain / Edge-Case Check:** The midpoint of $(3, 4, -2)$ and $(2, 3, -3)$ is $\left(\frac{5}{2}, \frac{7}{2}, -\frac{5}{2}\right)$. Substituting into $2x + 2y + 2z$ gives $5 + 7 - 5 = 7$, confirming the plane bisects the segment.

---

### Example 5: Locus of the Centroid of a Tetrahedron (JEE Level)

If a variable plane cuts the coordinate axes in $A, B,$ and $C$ and is at a constant distance $p$ from the origin $O$, find the locus of the centre (centroid) of the tetrahedron $OABC$.

**Idea / Strategy:** Express the variable plane in intercept form $\frac{x}{a} + \frac{y}{b} + \frac{z}{c} = 1$, relate $a, b, c$ to $p$ via the perpendicular distance from the origin, and express $a, b, c$ in terms of the centroid $G(\alpha, \beta, \gamma)$.

**Step 1:** Let the intercepts on the axes be $A(a, 0, 0)$, $B(0, b, 0)$, and $C(0, 0, c)$ with $a, b, c \neq 0$. The equation of plane $ABC$ is:

$$
\frac{x}{a} + \frac{y}{b} + \frac{z}{c} - 1 = 0
$$

**Step 2:** The perpendicular distance from the origin $O(0, 0, 0)$ to this plane is $p$:

$$
p = \frac{\left|\frac{0}{a} + \frac{0}{b} + \frac{0}{c} - 1\right|}{\sqrt{\frac{1}{a^2} + \frac{1}{b^2} + \frac{1}{c^2}}} = \frac{1}{\sqrt{\frac{1}{a^2} + \frac{1}{b^2} + \frac{1}{c^2}}}
$$

Squaring both sides and taking reciprocals:

$$
\frac{1}{a^2} + \frac{1}{b^2} + \frac{1}{c^2} = \frac{1}{p^2} \quad \text{--- (i)}
$$

**Step 3:** Let $G(\alpha, \beta, \gamma)$ be the centroid of tetrahedron $OABC$. Since $O = (0, 0, 0)$:

$$
\alpha = \frac{a + 0 + 0 + 0}{4} = \frac{a}{4} \implies a = 4\alpha
$$

Similarly, $b = 4\beta$ and $c = 4\gamma$.

**Step 4:** Substitute $a = 4\alpha, b = 4\beta, c = 4\gamma$ into (i):

$$
\frac{1}{(4\alpha)^2} + \frac{1}{(4\beta)^2} + \frac{1}{(4\gamma)^2} = \frac{1}{p^2}
$$

$$
\frac{1}{16}\left(\frac{1}{\alpha^2} + \frac{1}{\beta^2} + \frac{1}{\gamma^2}\right) = \frac{1}{p^2} \implies \frac{1}{\alpha^2} + \frac{1}{\beta^2} + \frac{1}{\gamma^2} = \frac{16}{p^2}
$$

Replacing $(\alpha, \beta, \gamma)$ by $(x, y, z)$, the required locus is:

$$
x^{-2} + y^{-2} + z^{-2} = 16p^{-2}
$$

**Domain / Edge-Case Check:** Since the plane cuts all three coordinate axes at finite intercepts, $x, y, z \neq 0$ and $p > 0$.

---

## Rotation of a Plane About a Line Lying in It

Suppose a plane $P_1 = 0$ contains a line $L$:

$$
\frac{x - x_1}{\ell} = \frac{y - y_1}{m} = \frac{z - z_1}{n}
$$

First, recall the two conditions for the line $L$ to lie in a plane $Ax + By + Cz + D = 0$:
1. The normal $(A, B, C)$ is perpendicular to the line's direction $(\ell, m, n)$:

$$
A\ell + Bm + Cn = 0
$$

2. The point $(x_1, y_1, z_1)$ on the line lies on the plane:

$$
Ax_1 + By_1 + Cz_1 + D = 0
$$

When the plane $P_1 = 0$ is **rotated about the line $L$** to a new position, the line $L$ acts as a fixed hinge so $L$ **still lies in the rotated plane**. If the new position is determined by a point (such as the origin $(0, 0, 0)$), you can write the new plane's equation with unknown normal $(a, b, c)$ passing through that point, and apply the two containment conditions above to solve for $a : b : c$.

### Example 6: Rotating a Plane About a Line to Pass Through the Origin (JEE Level)

About the line $\frac{x - 1}{2} = \frac{y - 2}{-3} = \frac{z + 3}{1}$, the plane $3x + 4y + 6z + 7 = 0$ is rotated until the plane passes through the origin. If $4x + \alpha y + \beta z = 0$ is the equation of the plane in its new position, find the value of $\alpha^2 + \beta^2$.

**Idea / Strategy:** Verify that the line lies in the original plane. Since the rotated plane passes through the origin, its equation is $ax + by + cz = 0$; use the fact that the line still lies in the rotated plane to find the ratio $a : b : c$.

**Step 1:** Verify that the line $\frac{x - 1}{2} = \frac{y - 2}{-3} = \frac{z + 3}{1}$ lies in the plane $3x + 4y + 6z + 7 = 0$:
- Normal to plane $(3, 4, 6)$ is perpendicular to line direction $(2, -3, 1)$:

$$
3(2) + 4(-3) + 6(1) = 6 - 12 + 6 = 0
$$

- Point $(1, 2, -3)$ on the line satisfies the plane equation:

$$
3(1) + 4(2) + 6(-3) + 7 = 3 + 8 - 18 + 7 = 0
$$

Thus, the line lies in the original plane.

**Step 2:** In the new position, the plane passes through the origin $(0, 0, 0)$, so its constant term is $0$. Let its equation be:

$$
ax + by + cz = 0
$$

Since the line still lies in this rotated plane:
1. The normal $(a, b, c)$ is perpendicular to $(2, -3, 1)$:

$$
2a - 3b + c = 0 \quad \text{--- (i)}
$$

2. The point $(1, 2, -3)$ on the line satisfies $ax + by + cz = 0$:

$$
a + 2b - 3c = 0 \quad \text{--- (ii)}
$$

**Step 3:** Solve (i) and (ii) by cross-multiplication:

$$
\frac{a}{(-3)(-3) - (1)(2)} = \frac{b}{(1)(1) - (2)(-3)} = \frac{c}{(2)(2) - (-3)(1)}
$$

$$
\frac{a}{9 - 2} = \frac{b}{1 + 6} = \frac{c}{4 + 3} \implies \frac{a}{7} = \frac{b}{7} = \frac{c}{7} \implies a = b = c
$$

**Step 4:** Therefore, the equation of the plane in its new position is:

$$
x + y + z = 0
$$

Multiplying by $4$ to match the given form $4x + \alpha y + \beta z = 0$:

$$
4x + 4y + 4z = 0
$$

Comparing coefficients gives $\alpha = 4$ and $\beta = 4$. Hence:

$$
\alpha^2 + \beta^2 = 4^2 + 4^2 = 16 + 16 = 32
$$

**Domain / Edge-Case Check:** Both $(0, 0, 0)$ and $(1, 2, -3)$ satisfy $x + y + z = 0$, and the normal $(1, 1, 1)$ satisfies $1(2) + 1(-3) + 1(1) = 0$.

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
|---|---|---|
| Family of planes through intersection of $u=0$ and $v=0$ | $u + \lambda v = 0$ | $\lambda \in \mathbb{R}$; represents a parallel plane if $u=0 \parallel v=0$ |
| Perpendicularity of planes $a_1x+b_1y+c_1z+d_1=0$ and $a_2x+b_2y+c_2z+d_2=0$ | $a_1a_2 + b_1b_2 + c_1c_2 = 0$ | Normals must be non-zero |
| Plane parallel to $x$-axis / $y$-axis / $z$-axis | Coefficient of $x$ / $y$ / $z$ is $0$ | Normal is perpendicular to that axis |
| Locus equidistant from $A(x_1,y_1,z_1)$ and $B(x_2,y_2,z_2)$ | $(x-x_1)^2+(y-y_1)^2+(z-z_1)^2 = (x-x_2)^2+(y-y_2)^2+(z-z_2)^2$ | Simplifies to a linear plane equation |
| Line $\frac{x-x_1}{\ell}=\frac{y-y_1}{m}=\frac{z-z_1}{n}$ lies in $Ax+By+Cz+D=0$ | $A\ell+Bm+Cn=0$ and $Ax_1+By_1+Cz_1+D=0$ | Both conditions must hold |

---

## Common Mistakes and JEE Traps

| Mistake (Wrong) | Correction (Right) |
|---|---|
| Thinking $u + \lambda v = 0$ can never give $v = 0$. | While $u + \lambda v = 0$ misses $v = 0$ itself (which corresponds to $\lambda \to \infty$), if a condition forces the coefficient of $u$ to vanish, check $v = 0$ separately or use $\mu u + \lambda v = 0$. |
| Writing the locus of a point equidistant from two points in 3D as a "line" (confusing 2D perpendicular bisector with 3D). | In 3D space, the locus of points equidistant from two fixed points is always a **plane** (the perpendicular bisector plane), not a line. |
| Confusing the centroid of $\triangle ABC$ with the centroid of tetrahedron $OABC$. | For $\triangle ABC$ with intercepts $(a,0,0), (0,b,0), (0,0,c)$, the centroid is $\left(\frac{a}{3}, \frac{b}{3}, \frac{c}{3}\right)$. For tetrahedron $OABC$ (4 vertices including $O$), the centroid is $\left(\frac{a}{4}, \frac{b}{4}, \frac{c}{4}\right)$. |
| Forgetting that a rotated plane still contains the **entire** axis line of rotation, not just one point on it. | You must apply **both** line-in-plane conditions ($a\ell + bm + cn = 0$ and $ax_1 + by_1 + cz_1 + d = 0$) when finding the new plane. |

---

## Quick Check (Try It Yourself)

1. Find the equation of the plane passing through the line of intersection of $x + 2y + 3z - 4 = 0$ and $2x + y - z + 5 = 0$ and passing through the point $(1, 1, 1)$.

<details>
<summary>Show Answer & Explanation</summary>

Let the required plane be:

$$(x + 2y + 3z - 4) + \lambda(2x + y - z + 5) = 0$$

Since it passes through $(1, 1, 1)$:

$$(1 + 2 + 3 - 4) + \lambda(2 + 1 - 1 + 5) = 0 \implies 2 + 7\lambda = 0 \implies \lambda = -\frac{2}{7}$$

Substituting $\lambda = -\frac{2}{7}$ and multiplying by $7$:

$$7(x + 2y + 3z - 4) - 2(2x + y - z + 5) = 0$$

$$3x + 12y + 23z - 38 = 0$$

</details>

2. Find the locus of a point $P(x, y, z)$ that is equidistant from $A(1, -2, 3)$ and $B(3, 2, -1)$.

<details>
<summary>Show Answer & Explanation</summary>

Using $PA^2 = PB^2$:

$$(x - 1)^2 + (y + 2)^2 + (z - 3)^2 = (x - 3)^2 + (y - 2)^2 + (z + 1)^2$$

Expanding and cancelling $x^2 + y^2 + z^2$:

$$-2x + 4y - 6z + 14 = -6x - 4y + 2z + 14$$

$$4x + 8y - 8z = 0 \implies x + 2y - 2z = 0$$

</details>

3. The plane $x + y + z - 3 = 0$ is rotated about the line $\frac{x - 1}{1} = \frac{y - 1}{-2} = \frac{z - 1}{1}$ until it passes through the origin $(0, 0, 0)$. Find the equation of the plane in its new position.

<details>
<summary>Show Answer & Explanation</summary>

Since the new plane passes through the origin, let its equation be $ax + by + cz = 0$. Because the line still lies in the rotated plane:
1. $a(1) + b(-2) + c(1) = 0 \implies a - 2b + c = 0$
2. $a(1) + b(1) + c(1) = 0 \implies a + b + c = 0$

Subtracting the first equation from the second gives $3b = 0 \implies b = 0$, and then $a + c = 0 \implies c = -a$. Setting $a = 1$ gives $c = -1$, so the required plane is:

$$x - z = 0$$

</details>

