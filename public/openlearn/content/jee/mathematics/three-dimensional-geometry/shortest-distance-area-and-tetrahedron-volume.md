## Introduction

In two-dimensional geometry, any two non-parallel lines must intersect at a single point, and finding the area of a triangle or a polygon is a straightforward determinant calculation. Once we step into three-dimensional space, geometry becomes much richer: two lines can avoid intersecting without being parallel, a flat triangle tilted in space has different apparent sizes when viewed from the front, side, or top, and three-dimensional solids like a tetrahedron require a third dimension of determinant volume.

Understanding **shortest distance between skew lines**, **area of a triangle via coordinate-plane projections**, and **volume of a tetrahedron** is essential for JEE Main and Advanced. These three topics connect algebraic equations of lines and planes directly to physical measurements distance, area, and volume using projections and determinants.

Before starting, you should be comfortable with:
- Direction ratios (DRs) and direction cosines (DCs) of a line, including $\ell^2 + m^2 + n^2 = 1$.
- The projection of a line segment joining $(x_1, y_1, z_1)$ and $(x_2, y_2, z_2)$ onto a line with direction cosines $(\ell, m, n)$, given by $|\ell(x_2 - x_1) + m(y_2 - y_1) + n(z_2 - z_1)|$.
- Evaluating $3 \times 3$ determinants and solving systems of linear equations.

## Shortest Distance Between Two Skew Lines

Two lines in three-dimensional space that are neither parallel nor intersecting are called **skew lines** (they do not lie in the same plane). The **shortest distance** between two skew lines is the length of the unique line segment that is perpendicular to both lines simultaneously called the **common perpendicular**.

![Two skew lines AB and CD with common perpendicular PQ representing the shortest distance](assets/skew-lines-shortest-distance.webp)
*Figure: The shortest distance between two skew lines AB and CD is the common perpendicular segment PQ meeting both lines at right angles.*

Think of two straight highway overpasses crossing at different heights without touching. The shortest vertical-like strut connecting them must meet both roadways at $90^\circ$; any slanted strut would be longer.

### Projection Method and Determinant Formula

Consider two skew lines $L_1$ and $L_2$ in symmetrical form:

$$
L_1 : \frac{x - x_1}{\ell_1} = \frac{y - y_1}{m_1} = \frac{z - z_1}{n_1}
$$

$$
L_2 : \frac{x - x_2}{\ell_2} = \frac{y - y_2}{m_2} = \frac{z - z_2}{n_2}
$$

Here $A(x_1, y_1, z_1)$ is a known point on $L_1$ with direction ratios $(\ell_1, m_1, n_1)$, and $C(x_2, y_2, z_2)$ is a known point on $L_2$ with direction ratios $(\ell_2, m_2, n_2)$.

Let $LM$ be the common perpendicular (shortest distance) between $L_1$ and $L_2$, and let $(\ell, m, n)$ be the direction cosines of $LM$.

**Step 1: Find the direction cosines $(\ell, m, n)$ of $LM$.**

Because $LM$ is perpendicular to both $L_1$ and $L_2$, the dot-product condition for perpendicularity gives:

$$
\ell \ell_1 + m m_1 + n n_1 = 0
$$

$$
\ell \ell_2 + m m_2 + n n_2 = 0
$$

Solving this homogeneous system by cross-multiplication:

$$
\frac{\ell}{m_1 n_2 - m_2 n_1} = \frac{m}{n_1 \ell_2 - n_2 \ell_1} = \frac{n}{\ell_1 m_2 - \ell_2 m_1}
$$

Using the identity $\ell^2 + m^2 + n^2 = 1$, each ratio equals:

$$
\frac{\sqrt{\ell^2 + m^2 + n^2}}{\sqrt{(m_1 n_2 - m_2 n_1)^2 + (n_1 \ell_2 - n_2 \ell_1)^2 + (\ell_1 m_2 - \ell_2 m_1)^2}} = \frac{1}{\sqrt{\sum (m_1 n_2 - m_2 n_1)^2}}
$$

Thus, the direction cosines of $LM$ are:

$$
\ell = \frac{m_1 n_2 - m_2 n_1}{\sqrt{\sum (m_1 n_2 - m_2 n_1)^2}}, \quad m = \frac{n_1 \ell_2 - n_2 \ell_1}{\sqrt{\sum (m_1 n_2 - m_2 n_1)^2}}, \quad n = \frac{\ell_1 m_2 - \ell_2 m_1}{\sqrt{\sum (m_1 n_2 - m_2 n_1)^2}}
$$

**Step 2: Project segment $AC$ onto $LM$.**

The shortest distance $LM$ is the absolute value of the projection of the segment joining $A(x_1, y_1, z_1)$ and $C(x_2, y_2, z_2)$ onto the direction $(\ell, m, n)$:

$$
LM = \left|(x_1 - x_2)\ell + (y_1 - y_2)m + (z_1 - z_2)n\right|
$$

Substituting $\ell, m, n$ gives the projection formula:

$$
d = \frac{\left|(x_1 - x_2)(m_1 n_2 - m_2 n_1) + (y_1 - y_2)(n_1 \ell_2 - n_2 \ell_1) + (z_1 - z_2)(\ell_1 m_2 - \ell_2 m_1)\right|}{\sqrt{(m_1 n_2 - m_2 n_1)^2 + (n_1 \ell_2 - n_2 \ell_1)^2 + (\ell_1 m_2 - \ell_2 m_1)^2}}
$$

Recognizing the numerator as the expansion of a $3 \times 3$ determinant along its first row, we obtain the **determinant formula**:

$$
d = \frac{\left|\begin{vmatrix} x_1 - x_2 & y_1 - y_2 & z_1 - z_2 \\ \ell_1 & m_1 & n_1 \\ \ell_2 & m_2 & n_2 \end{vmatrix}\right|}{\sqrt{(m_1 n_2 - m_2 n_1)^2 + (n_1 \ell_2 - n_2 \ell_1)^2 + (\ell_1 m_2 - \ell_2 m_1)^2}}
$$

**Special Case (Coplanar Lines):** If the numerator determinant is $0$ (and the denominator is non-zero), then $d = 0$, which means the two lines intersect and are coplanar.

### Example 1: Shortest Distance Between Two Given Symmetrical Lines

Find the shortest distance between the lines:

$$
\frac{x - 2}{1} = \frac{y - 1}{-2} = \frac{z - 6}{1} \quad \text{and} \quad \frac{x + 3}{7} = \frac{y + 3}{-6} = \frac{z + 3}{1}
$$

**Idea / Strategy:** Use the parametric coordinates of general points $P$ and $Q$ on the two lines, then enforce the condition that $PQ$ is perpendicular to both lines to find the exact foot points $P$ and $Q$ and compute $PQ$.

**Step 1: Write general points on both lines.**

Let the first line equal $r$ and the second line equal $r_1$:

$$
\frac{x - 2}{1} = \frac{y - 1}{-2} = \frac{z - 6}{1} = r \implies P(r + 2, 1 - 2r, 6 + r)
$$

$$
\frac{x + 3}{7} = \frac{y + 3}{-6} = \frac{z + 3}{1} = r_1 \implies Q(7r_1 - 3, -6r_1 - 3, r_1 - 3)
$$

**Step 2: Find the direction ratios of $PQ$.**

Subtracting coordinates of $Q$ from $P$:

$$
\text{DRs of } PQ = \big((r + 2) - (7r_1 - 3),\; (1 - 2r) - (-6r_1 - 3),\; (6 + r) - (r_1 - 3)\big)
$$

$$
= (r - 7r_1 + 5,\; 4 - 2r + 6r_1,\; 9 + r - r_1)
$$

**Step 3: Apply perpendicularity of $PQ$ to both lines.**

Since $PQ$ is perpendicular to the first line with DRs $(1, -2, 1)$:

$$
1(r - 7r_1 + 5) - 2(4 - 2r + 6r_1) + 1(9 + r - r_1) = 0
$$

$$
r - 7r_1 + 5 - 8 + 4r - 12r_1 + 9 + r - r_1 = 0
$$

$$
6r - 20r_1 + 6 = 0 \implies 3r - 10r_1 + 3 = 0 \quad \text{--- (i)}
$$

Since $PQ$ is perpendicular to the second line with DRs $(7, -6, 1)$:

$$
7(r - 7r_1 + 5) - 6(4 - 2r + 6r_1) + 1(9 + r - r_1) = 0
$$

$$
7r - 49r_1 + 35 - 24 + 12r - 36r_1 + 9 + r - r_1 = 0
$$

$$
20r - 86r_1 + 20 = 0 \implies 10r - 43r_1 + 10 = 0 \quad \text{--- (ii)}
$$

**Step 4: Solve for $r$ and $r_1$.**

Multiply (i) by $10$ and (ii) by $3$:

$$
30r - 100r_1 + 30 = 0
$$

$$
30r - 129r_1 + 30 = 0
$$

Subtracting gives $29r_1 = 0 \implies r_1 = 0$. Substituting $r_1 = 0$ into (i) gives $3r + 3 = 0 \implies r = -1$.

**Step 5: Compute the coordinates of $P$ and $Q$ and the distance $PQ$.**

For $r = -1$, $P = (1, 3, 5)$. For $r_1 = 0$, $Q = (-3, -3, -3)$.

$$
PQ^2 = (1 - (-3))^2 + (3 - (-3))^2 + (5 - (-3))^2 = 4^2 + 6^2 + 8^2 = 16 + 36 + 64 = 116
$$

$$
PQ = \sqrt{116} = 2\sqrt{29}
$$

### Example 2: Shortest Distance Between Opposite Edges of a Tetrahedron

Find the shortest distance between any two opposite edges of a tetrahedron formed by the planes $y + z = 0$, $x + z = 0$, $x + y = 0$, and $x + y + z = 3a$ ($a \neq 0$).

**Idea / Strategy:** Identify a pair of opposite edges $OA$ and $BC$ as intersections of pairs of planes, convert both edges into symmetrical form, find the direction cosines $(\ell, m, n)$ of their common perpendicular $PQ$, and project the segment joining a point on $OA$ to a point on $BC$ onto $PQ$.

**Step 1: Write equations of opposite edges $OA$ and $BC$ in symmetrical form.**

Edge $OA$ is the line of intersection of $y + z = 0$ and $x + z = 0$. From these, $x = -z$ and $y = -z$, so:

$$
\frac{x - 0}{1} = \frac{y - 0}{1} = \frac{z - 0}{-1}
$$

Thus $OA$ passes through $O(0, 0, 0)$ with DRs $(1, 1, -1)$.

Edge $BC$ is the line of intersection of $x + y = 0$ and $x + y + z = 3a$. Subtracting gives $z = 3a$, and $y = -x$, so:

$$
\frac{x - 0}{1} = \frac{y - 0}{-1} = \frac{z - 3a}{0}
$$

Thus $BC$ passes through $C_0(0, 0, 3a)$ with DRs $(1, -1, 0)$.

**Step 2: Find the direction cosines $(\ell, m, n)$ of the common perpendicular $PQ$.**

Since $PQ$ is perpendicular to both $OA$ and $BC$:

$$
\ell + m - n = 0 \quad \text{and} \quad \ell - m = 0
$$

From $\ell = m$, substituting into the first equation gives $n = 2m$, so:

$$
\frac{\ell}{1} = \frac{m}{1} = \frac{n}{2} = k \implies \ell = k,\; m = k,\; n = 2k
$$

Using $\ell^2 + m^2 + n^2 = 1$:

$$
k^2 + k^2 + 4k^2 = 1 \implies 6k^2 = 1 \implies k = \pm \frac{1}{\sqrt{6}}
$$

Hence, $(\ell, m, n) = \left(\pm \frac{1}{\sqrt{6}}, \pm \frac{1}{\sqrt{6}}, \pm \frac{2}{\sqrt{6}}\right)$.

**Step 3: Project the segment $OC_0$ onto $PQ$.**

Using $O(0, 0, 0)$ on $OA$ and $C_0(0, 0, 3a)$ on $BC$:

$$
PQ = \left|(0 - 0)\ell + (0 - 0)m + (3a - 0)n\right| = \left|3a \left(\frac{2}{\sqrt{6}}\right)\right| = \frac{6|a|}{\sqrt{6}} = \sqrt{6}\,|a|
$$

For $a > 0$, the shortest distance is $\sqrt{6}\,a$.

## Area of a Triangle in 3D via Projections

When a flat triangle sits tilted in three-dimensional space, we can find its true area by looking at the "shadows" (orthogonal projections) it casts onto the three coordinate planes: the $yz$-plane ($yOz$), the $zx$-plane ($zOx$), and the $xy$-plane ($xOy$).

### Projection Theorem and Determinant Formulas

Let $\Delta$ be the area of $\triangle ABC$ with vertices $A(x_1, y_1, z_1)$, $B(x_2, y_2, z_2)$, and $C(x_3, y_3, z_3)$. Let $\Delta_x$, $\Delta_y$, and $\Delta_z$ denote the areas of the projections of $\triangle ABC$ onto the $yOz$-plane, $zOx$-plane, and $xOy$-plane respectively.

Let $(\ell, m, n)$ be the direction cosines of the normal to the plane containing $\triangle ABC$.

1. The angle between the plane of $\triangle ABC$ and the $yOz$-plane is equal to the angle between their normals. The normal to the $yOz$-plane is the $x$-axis, so the cosine of this angle is $\ell$. Therefore, the projected area on the $yOz$-plane is:

$$
\Delta_x = \Delta \ell
$$

2. Similarly, the angles with the $zOx$-plane and $xOy$-plane have cosines $m$ and $n$, giving:

$$
\Delta_y = \Delta m \quad \text{and} \quad \Delta_z = \Delta n
$$

3. Squaring and adding all three equations:

$$
\Delta_x^2 + \Delta_y^2 + \Delta_z^2 = \Delta^2(\ell^2 + m^2 + n^2)
$$

Since $\ell^2 + m^2 + n^2 = 1$, we obtain:

$$
\Delta = \sqrt{\Delta_x^2 + \Delta_y^2 + \Delta_z^2}
$$

To compute $\Delta_x, \Delta_y, \Delta_z$ from the vertex coordinates, we drop the $x$-, $y$-, or $z$-coordinate respectively and use the 2D triangle area determinant:

$$
\Delta_x = \frac{1}{2} \begin{vmatrix} y_1 & z_1 & 1 \\ y_2 & z_2 & 1 \\ y_3 & z_3 & 1 \end{vmatrix}, \quad \Delta_y = \frac{1}{2} \begin{vmatrix} x_1 & z_1 & 1 \\ x_2 & z_2 & 1 \\ x_3 & z_3 & 1 \end{vmatrix}, \quad \Delta_z = \frac{1}{2} \begin{vmatrix} x_1 & y_1 & 1 \\ x_2 & y_2 & 1 \\ x_3 & y_3 & 1 \end{vmatrix}
$$

Because each determinant is squared in $\Delta = \sqrt{\Delta_x^2 + \Delta_y^2 + \Delta_z^2}$, the sign of $\Delta_x, \Delta_y, \Delta_z$ does not affect the final area.

### Example 3: Area of a Triangle Given Three 3D Vertices

Find the area of the triangle whose vertices are $A(1, 2, 3)$, $B(-2, 1, -4)$, and $C(3, 4, -2)$.

**Idea / Strategy:** Compute the three signed projection areas $\Delta_x$, $\Delta_y$, and $\Delta_z$ using the $3 \times 3$ determinant formulas, then combine them using $\Delta = \sqrt{\Delta_x^2 + \Delta_y^2 + \Delta_z^2}$.

**Step 1: Compute $\Delta_x$ (projection on the $yz$-plane).**

$$
\Delta_x = \frac{1}{2} \begin{vmatrix} 2 & 3 & 1 \\ 1 & -4 & 1 \\ 4 & -2 & 1 \end{vmatrix}
$$

Expanding along the first row:

$$
\Delta_x = \frac{1}{2} \big[2(-4 - (-2)) - 3(1 - 4) + 1(-2 - (-16))\big]
$$

$$
= \frac{1}{2} \big[2(-2) - 3(-3) + 1(14)\big] = \frac{1}{2}(-4 + 9 + 14) = \frac{19}{2}
$$

**Step 2: Compute $\Delta_y$ (projection on the $zx$-plane).**

$$
\Delta_y = \frac{1}{2} \begin{vmatrix} 1 & 3 & 1 \\ -2 & -4 & 1 \\ 3 & -2 & 1 \end{vmatrix}
$$

Expanding along the first row:

$$
\Delta_y = \frac{1}{2} \big[1(-4 - (-2)) - 3(-2 - 3) + 1(4 - (-12))\big]
$$

$$
= \frac{1}{2} \big[-2 + 15 + 16\big] = \frac{29}{2}
$$

**Step 3: Compute $\Delta_z$ (projection on the $xy$-plane).**

$$
\Delta_z = \frac{1}{2} \begin{vmatrix} 1 & 2 & 1 \\ -2 & 1 & 1 \\ 3 & 4 & 1 \end{vmatrix}
$$

Expanding along the first row:

$$
\Delta_z = \frac{1}{2} \big[1(1 - 4) - 2(-2 - 3) + 1(-8 - 3)\big]
$$

$$
= \frac{1}{2} \big[-3 + 10 - 11\big] = \frac{-4}{2} = -2
$$

**Step 4: Find the total area $\Delta$.**

$$
\Delta = \sqrt{\left(\frac{19}{2}\right)^2 + \left(\frac{29}{2}\right)^2 + (-2)^2} = \frac{1}{2}\sqrt{19^2 + 29^2 + 4^2}
$$

$$
= \frac{1}{2}\sqrt{361 + 841 + 16} = \frac{\sqrt{1218}}{2}\text{ sq. units}
$$

### Example 4: Area of Intercept Triangle for a Plane Perpendicular to $OP$

Through a point $P(h, k, \ell)$ (with $h, k, \ell \neq 0$), a plane is drawn at right angles to $OP$ to meet the coordinate axes in $A$, $B$, and $C$. If $OP = p$, show that the area of $\triangle ABC$ is $\frac{p^5}{2|hk\ell|}$.

**Idea / Strategy:** Write the equation of the plane in normal form using the direction cosines of $OP$, find its intercepts $A, B, C$ on the coordinate axes, and compute the projection areas $\Delta_{xy}, \Delta_{yz}, \Delta_{zx}$ on the three coordinate planes.

**Step 1: Find the equation of the plane.**

Since $OP = \sqrt{h^2 + k^2 + \ell^2} = p$, we have $h^2 + k^2 + \ell^2 = p^2$. The direction cosines of $OP$ are:

$$
\frac{h}{p}, \quad \frac{k}{p}, \quad \frac{\ell}{p}
$$

Because $OP$ is normal to the plane and at distance $p$ from the origin, the normal form of the plane is:

$$
\frac{h}{p}x + \frac{k}{p}y + \frac{\ell}{p}z = p \implies hx + ky + \ell z = p^2
$$

**Step 2: Find the axis intercepts $A, B, C$.**

Setting pairs of coordinates to zero gives:

$$
A\left(\frac{p^2}{h}, 0, 0\right), \quad B\left(0, \frac{p^2}{k}, 0\right), \quad C\left(0, 0, \frac{p^2}{\ell}\right)
$$

**Step 3: Compute the projections onto the coordinate planes.**

The projection of $\triangle ABC$ onto the $xy$-plane is $\triangle AOB$ (since $C$ projects onto $O(0,0,0)$):

$$
A_{xy} = \left|\frac{1}{2} \begin{vmatrix} \frac{p^2}{h} & 0 & 1 \\ 0 & \frac{p^2}{k} & 1 \\ 0 & 0 & 1 \end{vmatrix}\right| = \frac{p^4}{2|hk|}
$$

Similarly, the projections onto the $yz$-plane and $zx$-plane are:

$$
A_{yz} = \frac{p^4}{2|k\ell|}, \qquad A_{zx} = \frac{p^4}{2|h\ell|}
$$

**Step 4: Combine the projections.**

$$
\Delta^2 = A_{xy}^2 + A_{yz}^2 + A_{zx}^2 = \frac{p^8}{4h^2 k^2} + \frac{p^8}{4k^2 \ell^2} + \frac{p^8}{4h^2 \ell^2} = \frac{p^8(\ell^2 + h^2 + k^2)}{4h^2 k^2 \ell^2}
$$

Using $h^2 + k^2 + \ell^2 = p^2$:

$$
\Delta^2 = \frac{p^8 \cdot p^2}{4h^2 k^2 \ell^2} = \frac{p^{10}}{4h^2 k^2 \ell^2}
$$

Taking the positive square root:

$$
\Delta = \frac{p^5}{2|hk\ell|}
$$

## Volume and Centroid of a Tetrahedron

A **tetrahedron** is a 3D solid with 4 triangular faces, 4 vertices, and 6 edges it is the simplest 3D polyhedron, just as a triangle is the simplest 2D polygon.

![Diagram of a tetrahedron showing four vertices, six edges, and four triangular faces](assets/basic-tetrahedron.webp)
*Figure: A tetrahedron formed by four non-coplanar vertices and four bounding triangular faces.*

### Centroid and Volume Formulas

1. **Centroid (Centre) of a Tetrahedron:**
If the four vertices are $A(x_1, y_1, z_1)$, $B(x_2, y_2, z_2)$, $C(x_3, y_3, z_3)$, and $D(x_4, y_4, z_4)$, the centroid $G$ is the average of all four vertices:

$$
G = \left(\frac{x_1 + x_2 + x_3 + x_4}{4},\; \frac{y_1 + y_2 + y_3 + y_4}{4},\; \frac{z_1 + z_2 + z_3 + z_4}{4}\right)
$$

2. **Volume from Vertices:**
When one vertex is at the origin $O(0, 0, 0)$ and the other three vertices are $(x_1, y_1, z_1)$, $(x_2, y_2, z_2)$, and $(x_3, y_3, z_3)$, the volume $V$ is:

$$
V = \frac{1}{6} \left| \begin{vmatrix} x_1 & y_1 & z_1 \\ x_2 & y_2 & z_2 \\ x_3 & y_3 & z_3 \end{vmatrix} \right|
$$

For four general vertices $A, B, C, D$, shift the origin to $D(x_4, y_4, z_4)$ by subtracting $(x_4, y_4, z_4)$ from the other three vertices:

$$
V = \frac{1}{6} \left| \begin{vmatrix} x_1 - x_4 & y_1 - y_4 & z_1 - z_4 \\ x_2 - x_4 & y_2 - y_4 & z_2 - z_4 \\ x_3 - x_4 & y_3 - y_4 & z_3 - z_4 \end{vmatrix} \right|
$$

3. **Volume from Bounding Planes:**
When a tetrahedron is defined by four non-concurrent planes, each vertex is the intersection of three of the four planes. Solve the four $3 \times 3$ linear systems (choosing 3 planes at a time) to obtain the four vertices, then apply the determinant formula above.

### Example 5: Volume of a Tetrahedron from Four Bounding Planes

If the volume of the tetrahedron formed by the planes $y + z = 0$, $z + x = 0$, $x + y = 0$, and $x + y + z = 1$ is $t$ cubic units, find the value of $3t$.

**Idea / Strategy:** Solve the four planes in groups of three to find the four vertices of the tetrahedron, then compute the volume using the $3 \times 3$ determinant with one vertex at the origin.

**Step 1: Find the four vertices.**

Label the planes:
(1) $y + z = 0$, (2) $z + x = 0$, (3) $x + y = 0$, (4) $x + y + z = 1$.

- Solving (1), (2), (3): $y = -z$, $x = -z$, and $x + y = 0 \implies -2z = 0 \implies z = 0$. Vertex $O = (0, 0, 0)$.
- Solving (1), (2), (4): $y = -z$ and $x = -z$. Substituting into (4): $-z - z + z = 1 \implies z = -1$, so $x = 1, y = 1$. Vertex $A = (1, 1, -1)$.
- Solving (2), (3), (4): $z = -x$ and $y = -x$. Substituting into (4): $x - x - x = 1 \implies x = -1$, so $y = 1, z = 1$. Vertex $B = (-1, 1, 1)$.
- Solving (1), (3), (4): $z = -y$ and $x = -y$. Substituting into (4): $-y + y - y = 1 \implies y = -1$, so $x = 1, z = 1$. Vertex $C = (1, -1, 1)$.

**Step 2: Compute the volume using the determinant.**

Since $O(0, 0, 0)$ is one vertex:

$$
V = \frac{1}{6} \left| \begin{vmatrix} -1 & 1 & 1 \\ 1 & -1 & 1 \\ 1 & 1 & -1 \end{vmatrix} \right|
$$

Add Column 2 to Column 1 ($C_1 \to C_1 + C_2$):

$$
V = \frac{1}{6} \left| \begin{vmatrix} 0 & 1 & 1 \\ 0 & -1 & 1 \\ 2 & 1 & -1 \end{vmatrix} \right| = \frac{1}{6} \left| 2(1 - (-1)) \right| = \frac{4}{6} = \frac{2}{3}
$$

**Step 3: Find $3t$.**

Since $t = \frac{2}{3}$, we get $3t = 3 \times \frac{2}{3} = 2$.

### Example 6: Locus of the Centre of a Tetrahedron

A variable plane cuts the coordinate axes in $A$, $B$, and $C$ and is at a constant distance $p$ from the origin. Find the locus of the centre of the tetrahedron $OABC$.

**Idea / Strategy:** Express the plane in intercept form $\frac{x}{a} + \frac{y}{b} + \frac{z}{c} = 1$, relate $a, b, c$ to $p$ using the perpendicular distance from the origin, and substitute $a, b, c$ in terms of the centroid coordinates $(\alpha, \beta, \gamma)$.

**Step 1: Write the plane equation and use the distance condition.**

Let $A(a, 0, 0)$, $B(0, b, 0)$, and $C(0, 0, c)$ be the intercepts ($a, b, c \neq 0$). The equation of plane $ABC$ is:

$$\frac{x}{a} + \frac{y}{b} + \frac{z}{c} = 1$$

The perpendicular distance from $O(0, 0, 0)$ to this plane is $p$:

$$p = \frac{|0 + 0 + 0 - 1|}{\sqrt{\frac{1}{a^2} + \frac{1}{b^2} + \frac{1}{c^2}}} \implies \frac{1}{a^2} + \frac{1}{b^2} + \frac{1}{c^2} = \frac{1}{p^2} \quad \text{--- (i)}$$

**Step 2: Relate the centroid $G(\alpha, \beta, \gamma)$ to $a, b, c$.**

The vertices of tetrahedron $OABC$ are $(0,0,0), (a,0,0), (0,b,0), (0,0,c)$. Its centroid is:

$$\alpha = \frac{a + 0 + 0 + 0}{4} = \frac{a}{4}, \quad \beta = \frac{b}{4}, \quad \gamma = \frac{c}{4}$$

Thus $a = 4\alpha$, $b = 4\beta$, and $c = 4\gamma$.

**Step 3: Eliminate $a, b, c$ to obtain the locus.**

Substituting $a = 4\alpha$, $b = 4\beta$, $c = 4\gamma$ into (i):

$$\frac{1}{16\alpha^2} + \frac{1}{16\beta^2} + \frac{1}{16\gamma^2} = \frac{1}{p^2} \implies \frac{1}{\alpha^2} + \frac{1}{\beta^2} + \frac{1}{\gamma^2} = \frac{16}{p^2}$$

Replacing $(\alpha, \beta, \gamma)$ with $(x, y, z)$, the required locus is:

$$x^{-2} + y^{-2} + z^{-2} = 16p^{-2}$$

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Shortest distance between skew lines | $d = \frac{\left\|\begin{vmatrix} x_1 - x_2 & y_1 - y_2 & z_1 - z_2 \\ \ell_1 & m_1 & n_1 \\ \ell_2 & m_2 & n_2 \end{vmatrix}\right\|}{\sqrt{\sum (m_1 n_2 - m_2 n_1)^2}}$ | Non-parallel lines ($\sum (m_1 n_2 - m_2 n_1)^2 \neq 0$) |
| Coplanarity of two lines | $\begin{vmatrix} x_1 - x_2 & y_1 - y_2 & z_1 - z_2 \\ \ell_1 & m_1 & n_1 \\ \ell_2 & m_2 & n_2 \end{vmatrix} = 0$ | Lines in symmetrical form |
| Area of triangle via projections | $\Delta = \sqrt{\Delta_x^2 + \Delta_y^2 + \Delta_z^2}$ | $\Delta_x, \Delta_y, \Delta_z$ are projections on $yz, zx, xy$ planes |
| Projection area on $yz$-plane | $\Delta_x = \frac{1}{2} \begin{vmatrix} y_1 & z_1 & 1 \\ y_2 & z_2 & 1 \\ y_3 & z_3 & 1 \end{vmatrix}$ | Cyclic replacements give $\Delta_y$ and $\Delta_z$ |
| Centroid of tetrahedron | $G = \left(\frac{\sum x_i}{4}, \frac{\sum y_i}{4}, \frac{\sum z_i}{4}\right)$ | Sum over all 4 vertices |
| Volume of tetrahedron (with origin) | $V = \frac{1}{6} \left\| \begin{vmatrix} x_1 & y_1 & z_1 \\ x_2 & y_2 & z_2 \\ x_3 & y_3 & z_3 \end{vmatrix} \right\|$ | One vertex at $(0,0,0)$; shift origin otherwise |

## Common Mistakes and JEE Traps

1. **Forgetting the denominator in the shortest distance formula:**
   - **Wrong:** Thinking the shortest distance between skew lines is just the absolute value of the determinant.
   - **Right:** The determinant alone gives the volume of a parallelepiped. You must divide by $\sqrt{(m_1 n_2 - m_2 n_1)^2 + (n_1 \ell_2 - n_2 \ell_1)^2 + (\ell_1 m_2 - \ell_2 m_1)^2}$ to get the perpendicular distance.

2. **Confusing triangle centroid ($\div 3$) with tetrahedron centroid ($\div 4$):**
   - **Wrong:** Using $\left(\frac{a}{3}, \frac{b}{3}, \frac{c}{3}\right)$ for the centre of tetrahedron $OABC$ when $O$ is the origin.
   - **Right:** A tetrahedron has 4 vertices, including $O(0,0,0)$, so the centroid is $\left(\frac{a+0+0+0}{4}, \frac{b}{4}, \frac{c}{4}\right) = \left(\frac{a}{4}, \frac{b}{4}, \frac{c}{4}\right)$.

3. **Dropping the $\frac{1}{2}$ factor in $\Delta_x, \Delta_y, \Delta_z$ or using $\frac{1}{2}$ instead of $\frac{1}{6}$ for tetrahedron volume:**
   - **Wrong:** Using $\frac{1}{2}$ for the $3 \times 3$ vertex determinant of a tetrahedron, or omitting $\frac{1}{2}$ in the 2D projection determinants.
   - **Right:** Each projection area $\Delta_x, \Delta_y, \Delta_z$ carries a factor of $\frac{1}{2}$, whereas the volume of a tetrahedron carries a factor of $\frac{1}{6}$.

4. **Using the skew-line formula for parallel lines:**
   - **Wrong:** Plugging parallel lines into the determinant formula this produces $\frac{0}{0}$ because $m_1 n_2 - m_2 n_1 = 0$ for all three components.
   - **Right:** Always check if $(\ell_1, m_1, n_1)$ and $(\ell_2, m_2, n_2)$ are proportional first. If they are parallel, find the perpendicular distance from a point on one line to the other line.

## Quick Check (Try It Yourself)

1. Determine whether the lines $\frac{x - 1}{2} = \frac{y - 2}{3} = \frac{z - 3}{4}$ and $\frac{x - 2}{3} = \frac{y - 3}{4} = \frac{z - 4}{5}$ are skew or coplanar, and find the shortest distance between them.

<details>
<summary>Show Answer & Explanation</summary>

The shortest distance is $0$; the lines are coplanar (they intersect).

Using the determinant formula with $(x_1, y_1, z_1) = (1, 2, 3)$, $(x_2, y_2, z_2) = (2, 3, 4)$, $(\ell_1, m_1, n_1) = (2, 3, 4)$, and $(\ell_2, m_2, n_2) = (3, 4, 5)$:

$$\begin{vmatrix} 1 - 2 & 2 - 3 & 3 - 4 \\ 2 & 3 & 4 \\ 3 & 4 & 5 \end{vmatrix} = \begin{vmatrix} -1 & -1 & -1 \\ 2 & 3 & 4 \\ 3 & 4 & 5 \end{vmatrix}$$

Applying $R_3 \to R_3 - R_2$ gives $(1, 1, 1)$ in the third row, which is $-1$ times the first row. Hence the determinant is $0$, so $d = 0$.

</details>

2. Find the area of the triangle whose projections on the $yz$-, $zx$-, and $xy$-planes have areas $2$, $3$, and $6$ square units respectively.

<details>
<summary>Show Answer & Explanation</summary>

The area of the triangle is $7$ square units.

Using $\Delta = \sqrt{\Delta_x^2 + \Delta_y^2 + \Delta_z^2}$:

$$\Delta = \sqrt{2^2 + 3^2 + 6^2} = \sqrt{4 + 9 + 36} = \sqrt{49} = 7$$

</details>

3. Find the volume of the tetrahedron whose vertices are $(0, 0, 0)$, $(2, 0, 0)$, $(0, 3, 0)$, and $(0, 0, 4)$.

<details>
<summary>Show Answer & Explanation</summary>

The volume is $4$ cubic units.

Since one vertex is at the origin:

$$V = \frac{1}{6} \left| \begin{vmatrix} 2 & 0 & 0 \\ 0 & 3 & 0 \\ 0 & 0 & 4 \end{vmatrix} \right| = \frac{1}{6} |2 \times 3 \times 4| = \frac{24}{6} = 4$$

</details>

