## Introduction

In three-dimensional coordinate geometry, points, lines, and planes constantly interact. Whether you are finding the reflection of a point across a mirror-like plane, dropping the shortest perpendicular from a point onto a line, checking if a laser beam lies completely inside a flat surface, or determining the steepest path down an inclined plane, every problem reduces to a small set of geometric relationships: **orthogonality** (dot product zero), **parallelism** (proportional direction ratios), and **incidence** (a point satisfying an equation).

Before diving in, make sure you are comfortable with:
- Symmetric equations of a line: $\frac{x - x_1}{a} = \frac{y - y_1}{b} = \frac{z - z_1}{c}$
- General equation of a plane: $ax + by + cz + d = 0$ (where $(a, b, c)$ are the direction ratios of the normal to the plane)
- Direction cosines $(\ell, m, n)$ and direction ratios $(a, b, c)$, along with the perpendicularity condition $a_1a_2 + b_1b_2 + c_1c_2 = 0$

---

## Image of a Point in a Plane

Imagine a flat plane $ax + by + cz + d = 0$ acting as a **plane mirror**, and a point $P(x_1, y_1, z_1)$ placed in front of it. Its reflection $Q(x_2, y_2, z_2)$ lies directly on the opposite side of the mirror at the exact same perpendicular distance.

![Diagram showing the perpendicular distance from a point to a plane in 3D space](assets/distance-point-plane-3d.webp)
*Figure: Perpendicular from an external point to a plane, forming the basis for locating the foot and mirror image.*

```mermaid
flowchart TD
    A["Given point P(x1, y1, z1) and plane ax + by + cz + d = 0"] --> B["Write line PQ perpendicular to plane with D.R.'s (a, b, c)"]
    B --> C["Express general point Q(ar + x1, br + y1, cr + z1)"]
    C --> D["Find midpoint R of PQ in terms of r"]
    D --> E["Substitute R into plane equation to solve for r"]
    E --> F["Plug r back into Q to get the image coordinates"]
```

### Derivation

1. **Perpendicularity:** The line segment $PQ$ is normal (perpendicular) to the plane $ax + by + cz + d = 0$. Therefore, the direction ratios of $PQ$ are $(a, b, c)$, and the equation of the line $PQ$ passing through $P(x_1, y_1, z_1)$ is:

$$
\frac{x - x_1}{a} = \frac{y - y_1}{b} = \frac{z - z_1}{c} = r
$$

2. **Parametric Coordinates of the Image:** Since $Q(x_2, y_2, z_2)$ lies on this normal line:

$$
\frac{x_2 - x_1}{a} = \frac{y_2 - y_1}{b} = \frac{z_2 - z_1}{c} = r
$$

3. **Midpoint Condition:** The plane bisects $PQ$ perpendicularly at the foot of the perpendicular $R$. Hence, the midpoint $R\left(\frac{x_2 + x_1}{2}, \frac{y_2 + y_1}{2}, \frac{z_2 + z_1}{2}\right)$ must lie on the plane:

$$
a\left(\frac{x_2 + x_1}{2}\right) + b\left(\frac{y_2 + y_1}{2}\right) + c\left(\frac{z_2 + z_1}{2}\right) + d = 0
$$

Solving these equations simultaneously gives the exact coordinates of the image $Q$.

### Example 1: Finding the Image of a Point in a Plane (Easy)

Find the image of the point $P(1, 3, 4)$ in the plane $2x - y + z + 3 = 0$.

**Idea / Strategy:** Write the parametric equation of the normal line through $P$, express the midpoint $R$ of $PQ$ in terms of the parameter $r$, and force $R$ to satisfy the plane equation.

**Step 1:** Identify the direction ratios of the normal to the plane $2x - y + z + 3 = 0$. They are $(2, -1, 1)$.

**Step 2:** Write the equation of the line $PQ$ passing through $P(1, 3, 4)$ with direction ratios $(2, -1, 1)$:

$$
\frac{x - 1}{2} = \frac{y - 3}{-1} = \frac{z - 4}{1} = r
$$

So any point $Q$ on this line has coordinates:

$$
Q = (2r + 1, -r + 3, r + 4)
$$

**Step 3:** Find the midpoint $R$ of $PQ$:

$$
R = \left(\frac{(2r + 1) + 1}{2}, \frac{(-r + 3) + 3}{2}, \frac{(r + 4) + 4}{2}\right) = \left(r + 1, \frac{-r + 6}{2}, \frac{r + 8}{2}\right)
$$

**Step 4:** Since $R$ lies on the plane $2x - y + z + 3 = 0$, substitute $R$ into the plane equation:

$$
2(r + 1) - \left(\frac{-r + 6}{2}\right) + \left(\frac{r + 8}{2}\right) + 3 = 0
$$

Multiply through by $2$ to clear fractions:

$$
4(r + 1) - (-r + 6) + (r + 8) + 6 = 0
$$

$$
4r + 4 + r - 6 + r + 8 + 6 = 0
$$

$$
6r + 12 = 0 \implies r = -2
$$

**Step 5:** Substitute $r = -2$ back into $Q$:

$$
Q = (2(-2) + 1, -(-2) + 3, -2 + 4) = (-3, 5, 2)
$$

**Check:** The midpoint of $(1, 3, 4)$ and $(-3, 5, 2)$ is $(-1, 4, 3)$. Substituting into $2x - y + z + 3$ gives $2(-1) - 4 + 3 + 3 = 0$. Verified.

---

## Foot, Length, and Equation of Perpendicular From a Point to a Line

To drop a perpendicular from an external point $A(\alpha, \beta, \gamma)$ onto a given line, think of walking along the line using a parameter $r$ until the vector connecting $A$ to your current position $P$ is at $90^\circ$ to the line's direction.

![Diagram showing the perpendicular distance between a point and a line in 3D space](assets/distance-point-line-3d.webp)
*Figure: Geometric representation of the perpendicular distance from an external point to a line in three-dimensional space.*

### Derivation

Let the line be given in direction-cosine form:

$$
\frac{x - x_1}{\ell} = \frac{y - y_1}{m} = \frac{z - z_1}{n} = r \quad (\text{where } \ell^2 + m^2 + n^2 = 1)
$$

Any general point $P$ on this line is:

$$
P(\ell r + x_1, mr + y_1, nr + z_1)
$$

The direction ratios of the segment $AP$ are $(\ell r + x_1 - \alpha, mr + y_1 - \beta, nr + z_1 - \gamma)$. For $P$ to be the **foot of the perpendicular** from $A$, $AP$ must be perpendicular to the line, so the dot product of their direction vectors is zero:

$$
\ell(\ell r + x_1 - \alpha) + m(mr + y_1 - \beta) + n(nr + z_1 - \gamma) = 0
$$

Expanding and grouping $r$:

$$
r(\ell^2 + m^2 + n^2) = (\alpha - x_1)\ell + (\beta - y_1)m + (\gamma - z_1)n
$$

Since $\ell^2 + m^2 + n^2 = 1$:

$$
r = (\alpha - x_1)\ell + (\beta - y_1)m + (\gamma - z_1)n
$$

- **Foot of Perpendicular:** Substitute this value of $r$ into $P(\ell r + x_1, mr + y_1, nr + z_1)$.
- **Length of Perpendicular:** Compute the distance $AP$:

$$
AP = \sqrt{(\ell r + x_1 - \alpha)^2 + (mr + y_1 - \beta)^2 + (nr + z_1 - \gamma)^2}
$$

- **Equation of Perpendicular:** Write the symmetric line passing through $A(\alpha, \beta, \gamma)$ and $P$:

$$
\frac{x - \alpha}{\ell r + x_1 - \alpha} = \frac{y - \beta}{mr + y_1 - \beta} = \frac{z - \gamma}{nr + z_1 - \gamma}
$$

*(Note: If the line is given using direction ratios $(a, b, c)$ instead of direction cosines, you do not need to normalize first; simply use $a(ar + x_1 - \alpha) + b(br + y_1 - \beta) + c(cr + z_1 - \gamma) = 0$ to solve for $r$ directly.)*

### Example 2: Foot of Perpendicular on a Line Joining Two Points (Easy–Medium)

Find the coordinates of the foot of the perpendicular from $A(1, 1, 1)$ on the line joining $B(5, 4, 4)$ and $C(1, 4, 6)$.

**Idea / Strategy:** Express the foot $M$ as a point dividing $BC$ in the ratio $\lambda : 1$, then apply the perpendicularity condition $AM \perp BC$.

**Step 1:** If $M$ divides $BC$ in the ratio $\lambda : 1$, by the section formula:

$$
M = \left(\frac{\lambda + 5}{\lambda + 1}, \frac{4\lambda + 4}{\lambda + 1}, \frac{6\lambda + 4}{\lambda + 1}\right)
$$

*(Domain check: $\lambda \neq -1$, since $M$ is a finite point.)*

**Step 2:** Find the direction ratios of $BC$:

$$
(1 - 5, 4 - 4, 6 - 4) = (-4, 0, 2)
$$

**Step 3:** Find the direction ratios of $AM$:

$$
\left(\frac{\lambda + 5}{\lambda + 1} - 1, \frac{4\lambda + 4}{\lambda + 1} - 1, \frac{6\lambda + 4}{\lambda + 1} - 1\right) = \left(\frac{4}{\lambda + 1}, \frac{3\lambda + 3}{\lambda + 1}, \frac{5\lambda + 3}{\lambda + 1}\right)
$$

Since multiplying direction ratios by $(\lambda + 1)$ preserves direction, the D.R.'s of $AM$ are proportional to $(4, 3\lambda + 3, 5\lambda + 3)$.

**Step 4:** Apply $AM \perp BC$:

$$
(-4)(4) + (0)(3\lambda + 3) + (2)(5\lambda + 3) = 0
$$

$$
-16 + 10\lambda + 6 = 0 \implies 10\lambda = 10 \implies \lambda = 1
$$

**Step 5:** Substitute $\lambda = 1$ into $M$:

$$
M = \left(\frac{1 + 5}{2}, \frac{4 + 4}{2}, \frac{6 + 4}{2}\right) = (3, 4, 5)
$$

### Example 3: Length of Perpendicular from a Point to a Symmetric Line (Medium)

Find the length of the perpendicular from $P(2, -3, 1)$ to the line $\frac{x + 1}{2} = \frac{y - 3}{3} = \frac{z + 2}{-1}$.

**Idea / Strategy:** Parameterize any point $Q$ on the line using $r$, enforce $PQ \perp \text{line}$ to find $r$, locate $Q$, and compute the distance $PQ$.

**Step 1:** Let any point $Q$ on the line $\frac{x + 1}{2} = \frac{y - 3}{3} = \frac{z + 2}{-1} = r$ be:

$$
Q = (2r - 1, 3r + 3, -r - 2)
$$

**Step 2:** Find the direction ratios of $PQ$ (from $P(2, -3, 1)$ to $Q$):

$$
((2r - 1) - 2, (3r + 3) - (-3), (-r - 2) - 1) = (2r - 3, 3r + 6, -r - 3)
$$

The direction ratios of the line are $(2, 3, -1)$.

**Step 3:** Since $PQ$ is perpendicular to the line:

$$
2(2r - 3) + 3(3r + 6) + (-1)(-r - 3) = 0
$$

$$
4r - 6 + 9r + 18 + r + 3 = 0
$$

$$
14r + 15 = 0 \implies r = -\frac{15}{14}
$$

**Step 4:** Compute the coordinates of $Q$:

$$
Q = \left(2\left(-\frac{15}{14}\right) - 1, 3\left(-\frac{15}{14}\right) + 3, -\left(-\frac{15}{14}\right) - 2\right) = \left(-\frac{22}{7}, -\frac{3}{14}, -\frac{13}{14}\right)
$$

**Step 5:** Calculate $PQ^2$:

$$
PQ^2 = \left(2 + \frac{22}{7}\right)^2 + \left(-3 + \frac{3}{14}\right)^2 + \left(1 + \frac{13}{14}\right)^2
$$

$$
PQ^2 = \left(\frac{36}{7}\right)^2 + \left(-\frac{39}{14}\right)^2 + \left(\frac{27}{14}\right)^2 = \frac{72^2 + 39^2 + 27^2}{14^2} = \frac{5184 + 1521 + 729}{196} = \frac{7434}{196} = \frac{531}{14}
$$

Thus, the length of the perpendicular is:

$$
PQ = \sqrt{\frac{531}{14}} \text{ units}
$$

---

## Angle Between a Line and a Plane

The angle $\theta$ between a line and a plane is defined as the **angle between the line and its orthogonal projection on the plane**. Because a plane is represented algebraically by its **normal vector** (not a vector lying inside it), it is much easier to find the angle between the line and the normal first.

### Derivation

Let the line be $\frac{x - x_1}{\ell} = \frac{y - y_1}{m} = \frac{z - z_1}{n}$ and the plane be $ax + by + cz + d = 0$.
- Direction ratios of the line: $(\ell, m, n)$
- Direction ratios of the normal to the plane: $(a, b, c)$

If $\theta \in [0, \frac{\pi}{2}]$ is the acute angle between the line and the plane, then the angle between the line and the normal to the plane is $\left(\frac{\pi}{2} - \theta\right)$. Using the cosine formula for the angle between two directions:

$$
\cos\left(\frac{\pi}{2} - \theta\right) = \left|\frac{a\ell + bm + cn}{\sqrt{a^2 + b^2 + c^2}\sqrt{\ell^2 + m^2 + n^2}}\right|
$$

Since $\cos\left(\frac{\pi}{2} - \theta\right) = \sin\theta$:

$$
\sin\theta = \left|\frac{a\ell + bm + cn}{\sqrt{a^2 + b^2 + c^2}\sqrt{\ell^2 + m^2 + n^2}}\right|
$$

### Special Cases: Parallel and Perpendicular

| Relative Orientation | Geometric Meaning | Algebraic Condition |
|---|---|---|
| **Line parallel to plane** | $\theta = 0 \implies \sin\theta = 0$ (line is $\perp$ to normal) | $a\ell + bm + cn = 0$ |
| **Line perpendicular to plane** | $\theta = \frac{\pi}{2}$ (line is $\parallel$ to normal) | $\frac{a}{\ell} = \frac{b}{m} = \frac{c}{n}$ |

### Example 4: Angle Between a Line and a Plane (Easy)

Find the angle between the line $\frac{x - 2}{3} = \frac{y + 1}{-1} = \frac{z - 3}{-2}$ and the plane $3x + 4y + z + 5 = 0$.

**Idea / Strategy:** Use the $\sin\theta$ formula with the direction ratios of the line and the normal to the plane.

**Step 1:** Extract the direction ratios:
- Line: $(\ell, m, n) = (3, -1, -2)$
- Normal to plane: $(a, b, c) = (3, 4, 1)$

**Step 2:** Apply the $\sin\theta$ formula:

$$
\sin\theta = \frac{|(3)(3) + (-1)(4) + (-2)(1)|}{\sqrt{3^2 + (-1)^2 + (-2)^2}\sqrt{3^2 + 4^2 + 1^2}}
$$

$$
\sin\theta = \frac{|9 - 4 - 2|}{\sqrt{9 + 1 + 4}\sqrt{9 + 16 + 1}} = \frac{3}{\sqrt{14}\sqrt{26}}
$$

Thus, $\theta = \sin^{-1}\left(\frac{3}{\sqrt{14}\sqrt{26}}\right)$.

### Example 5: Segment Cut Off by Two Parallel Planes (JEE Level)

A line having direction ratios $3, 4, 5$ cuts two planes $2x - 3y + 6z - 12 = 0$ and $2x - 3y + 6z + 2 = 0$ at points $P$ and $Q$. Find the length $PQ$.

**Idea / Strategy:** The perpendicular distance between the two parallel planes forms the opposite side $QM$ of a right-angled triangle $PMQ$ whose hypotenuse is $PQ$ and whose acute angle at $P$ is the angle $\theta$ between the line and the planes.

**Step 1:** Find the perpendicular distance $d$ between the two parallel planes $2x - 3y + 6z - 12 = 0$ and $2x - 3y + 6z + 2 = 0$:

$$
d = \frac{|2 - (-12)|}{\sqrt{2^2 + (-3)^2 + 6^2}} = \frac{14}{\sqrt{4 + 9 + 36}} = \frac{14}{7} = 2
$$

**Step 2:** Find $\sin\theta$, where $\theta$ is the angle between the line (D.R.'s $3, 4, 5$) and either plane (normal D.R.'s $2, -3, 6$):

$$
\sin\theta = \frac{|2(3) + (-3)(4) + 6(5)|}{\sqrt{3^2 + 4^2 + 5^2}\sqrt{2^2 + (-3)^2 + 6^2}} = \frac{|6 - 12 + 30|}{\sqrt{50} \cdot 7} = \frac{24}{5\sqrt{2} \cdot 7} = \frac{24}{35\sqrt{2}}
$$

**Step 3:** In the right triangle formed by $PQ$ and the perpendicular $QM = d = 2$:

$$
\sin\theta = \frac{2}{PQ} \implies PQ = \frac{2}{\sin\theta} = \frac{2 \times 35\sqrt{2}}{24} = \frac{35\sqrt{2}}{12}
$$

### Example 6: Line Cutting Coordinate Planes at Right Angles from Origin (JEE Level)

A line $\frac{x + 2}{1} = \frac{y - 3}{2} = \frac{z - k}{3}$ cuts the $yz$-plane and the $xy$-plane at $A$ and $B$ respectively. If $\angle AOB = \frac{\pi}{2}$, where $O$ is the origin, find $2k$.

**Idea / Strategy:** Parameterize the line, set $x = 0$ for $A$ (on the $yz$-plane) and $z = 0$ for $B$ (on the $xy$-plane), and use $\vec{OA} \cdot \vec{OB} = 0$.

**Step 1:** Any point on the line $\frac{x + 2}{1} = \frac{y - 3}{2} = \frac{z - k}{3} = \lambda$ is:

$$
(\lambda - 2, 2\lambda + 3, 3\lambda + k)
$$

**Step 2:** Find $A$ where the line cuts the $yz$-plane ($x = 0$):

$$
\lambda - 2 = 0 \implies \lambda = 2
$$

Substituting $\lambda = 2$ gives $A = (0, 7, 6 + k)$.

**Step 3:** Find $B$ where the line cuts the $xy$-plane ($z = 0$):

$$
3\lambda + k = 0 \implies \lambda = -\frac{k}{3}
$$

Substituting $\lambda = -\frac{k}{3}$ gives $B = \left(-2 - \frac{k}{3}, 3 - \frac{2k}{3}, 0\right)$.

**Step 4:** Since $\angle AOB = \frac{\pi}{2}$, the vectors $\vec{OA}$ and $\vec{OB}$ are perpendicular:

$$
\vec{OA} \cdot \vec{OB} = 0 \cdot \left(-2 - \frac{k}{3}\right) + 7 \cdot \left(3 - \frac{2k}{3}\right) + (6 + k) \cdot 0 = 0
$$

$$
7\left(3 - \frac{2k}{3}\right) = 0 \implies 3 - \frac{2k}{3} = 0 \implies k = \frac{9}{2}
$$

Therefore, $2k = 9$.

---

## Condition for a Line to Lie in a Plane

A line being **parallel** to a plane only ensures it never crosses the plane (unless it is inside it). For a line to **lie completely in a plane**, two things must hold:
1. The line must be parallel to the plane (perpendicular to the plane's normal).
2. At least one point on the line must lie on the plane.

### Conditions

The line $\frac{x - x_1}{\ell} = \frac{y - y_1}{m} = \frac{z - z_1}{n}$ lies in the plane $Ax + By + Cz + D = 0$ if and only if:

1. $A\ell + Bm + Cn = 0$ (direction of line is perpendicular to the plane's normal)
2. $Ax_1 + By_1 + Cz_1 + D = 0$ (the base point $(x_1, y_1, z_1)$ satisfies the plane equation)

*(Alternatively, any two distinct points on the line must satisfy the plane equation.)*

### Example 7: Finding Unknown Constants When a Line Lies in a Plane (Medium)

The line $\frac{x - 3}{2} = \frac{y - 4}{3} = \frac{z - 5}{4}$ lies in the plane $4x + 4y - kz - d = 0$. Find the values of $k$ and $d$.

**Idea / Strategy:** Use both conditions for a line to lie in a plane or equivalently, pick two distinct points on the line, $(3, 4, 5)$ and $(5, 7, 9)$, and substitute them into the plane equation.

**Step 1:** Since the direction ratios of the line are $(2, 3, 4)$ and the normal to the plane has D.R.'s $(4, 4, -k)$, apply $A\ell + Bm + Cn = 0$:

$$
4(2) + 4(3) + (-k)(4) = 0
$$

$$
8 + 12 - 4k = 0 \implies 4k = 20 \implies k = 5
$$

**Step 2:** The base point $(3, 4, 5)$ of the line must lie on the plane:

$$
4(3) + 4(4) - k(5) - d = 0
$$

Substitute $k = 5$:

$$
12 + 16 - 25 - d = 0 \implies 3 - d = 0 \implies d = 3
$$

**Check:** A second point on the line (for $r = 1$) is $(5, 7, 9)$. Substituting into $4x + 4y - 5z - 3 = 0$ gives $4(5) + 4(7) - 5(9) - 3 = 20 + 28 - 45 - 3 = 0$. Thus, $k = 5$ and $d = 3$.

---

## Plane Containing Two Intersecting Lines & Coplanarity of Two Lines

Two lines in 3D space are **coplanar** if a single plane can contain both of them (meaning they either intersect or are parallel). If two lines are neither parallel nor intersecting, they are **skew lines** and no single plane can hold both.

### Derivation

Consider two lines:

$$
L_1: \frac{x - x_1}{\ell_1} = \frac{y - y_1}{m_1} = \frac{z - z_1}{n_1}, \qquad L_2: \frac{x - x_2}{\ell_2} = \frac{y - y_2}{m_2} = \frac{z - z_2}{n_2}
$$

Here, $L_1$ passes through $A(x_1, y_1, z_1)$ along vector $\vec{b_1} = (\ell_1, m_1, n_1)$, and $L_2$ passes through $B(x_2, y_2, z_2)$ along vector $\vec{b_2} = (\ell_2, m_2, n_2)$.

1. **Condition for Coplanarity:** The lines are coplanar if and only if the three vectors $\vec{BA} = (x_1 - x_2, y_1 - y_2, z_1 - z_2)$, $\vec{b_1}$, and $\vec{b_2}$ lie in the same plane meaning their scalar triple product is zero:

$$
\begin{vmatrix} x_1 - x_2 & y_1 - y_2 & z_1 - z_2 \\ \ell_1 & m_1 & n_1 \\ \ell_2 & m_2 & n_2 \end{vmatrix} = 0
$$

*(For non-parallel lines, this is also the exact condition for the two lines to intersect.)*

2. **Equation of the Plane Containing $L_1$ and $L_2$:** If $P(x, y, z)$ is any point on the plane containing both lines, then the vector $\vec{AP} = (x - x_1, y - y_1, z - z_1)$ must be coplanar with $\vec{b_1}$ and $\vec{b_2}$:

$$
\begin{vmatrix} x - x_1 & y - y_1 & z - z_1 \\ \ell_1 & m_1 & n_1 \\ \ell_2 & m_2 & n_2 \end{vmatrix} = 0
$$

### Example 8: Proving Coplanarity and Finding the Containing Plane (JEE Level)

Show that the lines $\frac{x - a + d}{\alpha - \delta} = \frac{y - a}{\alpha} = \frac{z - a - d}{\alpha + \delta}$ and $\frac{x - b + c}{\beta - \gamma} = \frac{y - b}{\beta} = \frac{z - b - c}{\beta + \gamma}$ are coplanar, and find the equation of the plane in which they lie.

**Idea / Strategy:** Form the coplanarity determinant and use column operations ($C_1 \to C_1 + C_3$) to show it vanishes identically; then use the plane determinant with $C_1 \to C_1 + C_3 - 2C_2$ to extract the plane equation.

**Step 1:** Identify base points and direction ratios:
- $L_1$: point $(a - d, a, a + d)$, D.R.'s $(\alpha - \delta, \alpha, \alpha + \delta)$
- $L_2$: point $(b - c, b, b + c)$, D.R.'s $(\beta - \gamma, \beta, \beta + \gamma)$

**Step 2:** Write the coplanarity determinant:

$$\Delta = \begin{vmatrix} (a - d) - (b - c) & a - b & (a + d) - (b + c) \\ \alpha - \delta & \alpha & \alpha + \delta \\ \beta - \gamma & \beta & \beta + \gamma \end{vmatrix}$$

Apply the column operation $C_1 \to C_1 + C_3$:

$$\Delta = \begin{vmatrix} 2(a - b) & a - b & a + d - b - c \\ 2\alpha & \alpha & \alpha + \delta \\ 2\beta & \beta & \beta + \gamma \end{vmatrix} = 0$$

Since $C_1 = 2C_2$ (two columns are proportional), $\Delta = 0$. Hence, the lines are coplanar.

**Step 3:** Write the equation of the plane containing both lines:

$$\begin{vmatrix} x - a + d & y - a & z - a - d \\ \alpha - \delta & \alpha & \alpha + \delta \\ \beta - \gamma & \beta & \beta + \gamma \end{vmatrix} = 0$$

Apply the column operation $C_1 \to C_1 + C_3 - 2C_2$:

$$\begin{vmatrix} x + z - 2y & y - a & z - a - d \\ 0 & \alpha & \alpha + \delta \\ 0 & \beta & \beta + \gamma \end{vmatrix} = 0$$

Expanding along the first column:

$$(x + z - 2y)\big[\alpha(\beta + \gamma) - \beta(\alpha + \delta)\big] = 0$$

Assuming $\alpha\gamma - \beta\delta \neq 0$, the equation of the plane is:

$$x - 2y + z = 0$$

### Example 9: Coplanarity of a Symmetric Line and an Unsymmetric Line (JEE Level)

If the lines $L_1: \frac{x + 4}{3} = \frac{y + 6}{5} = \frac{z - 1}{-2}$ and $L_2: 3x - 2y + z + 5 = 0 = 2x + 3y + 4z - k$ are coplanar, find the value of $k$.

**Idea / Strategy:** Parameterize a general point on $L_1$. Since the lines are coplanar (and non-parallel), this point must satisfy both planes that define $L_2$.

**Step 1:** Any point on $L_1: \frac{x + 4}{3} = \frac{y + 6}{5} = \frac{z - 1}{-2} = r$ is:

$$(3r - 4, 5r - 6, -2r + 1)$$

**Step 2:** Since $L_1$ and $L_2$ are coplanar, their point of intersection lies on both planes of $L_2$. Substitute the parametric point into the first plane $3x - 2y + z + 5 = 0$:

$$3(3r - 4) - 2(5r - 6) + (-2r + 1) + 5 = 0$$

$$9r - 12 - 10r + 12 - 2r + 1 + 5 = 0$$

$$-3r + 6 = 0 \implies r = 2$$

**Step 3:** Substitute $r = 2$ into the point to get the intersection point:

$$(3(2) - 4, 5(2) - 6, -2(2) + 1) = (2, 4, -3)$$

**Step 4:** Substitute $(2, 4, -3)$ into the second plane $2x + 3y + 4z - k = 0$:

$$2(2) + 3(4) + 4(-3) - k = 0$$

$$4 + 12 - 12 - k = 0 \implies k = 4$$

---

## Line of Greatest Slope

Imagine a tilted ramp ($G$-plane) resting on a flat horizontal floor ($H$-plane). If you pour water onto the ramp, it flows straight down the steepest possible path. That steepest path is the **line of greatest slope**.

Geometrically:
- Let $AB$ be the **line of intersection** of the given plane ($G$-plane) and the horizontal plane ($H$-plane).
- A **line of greatest slope** is a line that:
  1. **Lies in the $G$-plane** (so it is perpendicular to the normal of the $G$-plane), and
  2. **Is perpendicular to the line of intersection $AB$** of the $G$-plane and $H$-plane.

Because infinitely many parallel lines in the $G$-plane satisfy both conditions, a problem will always give one extra piece of information such as a point $P$ through which the line passes to make it unique.

### Example 10: Finding the Line of Greatest Slope Through a Given Point (JEE Level)

Assuming the plane $4x - 3y + 7z = 0$ to be horizontal, find the equation of the line of greatest slope on the plane $2x + y - 5z = 0$, passing through the point $P(2, 1, 1)$.

**Idea / Strategy:** First find the direction ratios $(a, b, c)$ of the line of intersection of the $G$-plane and $H$-plane; then find the direction ratios $(\ell, m, n)$ of the required line by making it perpendicular to both the $G$-plane's normal and the line of intersection.

**Step 1:** Let $(a, b, c)$ be the direction ratios of the line of intersection of:

$$2x + y - 5z = 0 \quad (\text{G-plane})$$

$$4x - 3y + 7z = 0 \quad (\text{H-plane})$$

Since this line lies in both planes, it is perpendicular to both normals $(2, 1, -5)$ and $(4, -3, 7)$:

$$2a + b - 5c = 0$$

$$4a - 3b + 7c = 0$$

**Step 2:** Solve by cross-multiplication:

$$\frac{a}{(1)(7) - (-3)(-5)} = \frac{b}{(-5)(4) - (7)(2)} = \frac{c}{(2)(-3) - (4)(1)}$$

$$\frac{a}{7 - 15} = \frac{b}{-20 - 14} = \frac{c}{-6 - 4} \implies \frac{a}{-8} = \frac{b}{-34} = \frac{c}{-10}$$

Dividing denominators by $-2$, the direction ratios of the line of intersection are $(4, 17, 5)$.

**Step 3:** Let the required line of greatest slope through $P(2, 1, 1)$ have direction ratios $(\ell, m, n)$:

$$\frac{x - 2}{\ell} = \frac{y - 1}{m} = \frac{z - 1}{n}$$

- Since it lies in the $G$-plane $2x + y - 5z = 0$, it is perpendicular to $(2, 1, -5)$:

$$2\ell + m - 5n = 0$$

- Since it is perpendicular to the line of intersection $(4, 17, 5)$:

$$4\ell + 17m + 5n = 0$$

**Step 4:** Solve for $(\ell, m, n)$ by cross-multiplication:

$$\frac{\ell}{(1)(5) - (17)(-5)} = \frac{m}{(-5)(4) - (5)(2)} = \frac{n}{(2)(17) - (4)(1)}$$

$$\frac{\ell}{5 + 85} = \frac{m}{-20 - 10} = \frac{n}{34 - 4} \implies \frac{\ell}{90} = \frac{m}{-30} = \frac{n}{30}$$

Dividing by $30$ gives $(\ell, m, n) = (3, -1, 1)$.

**Step 5:** Write the final equation of the line of greatest slope:

$$\frac{x - 2}{3} = \frac{y - 1}{-1} = \frac{z - 1}{1}$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
|---|---|---|
| Image of $P(x_1, y_1, z_1)$ in plane $ax+by+cz+d=0$ | $\frac{x_2 - x_1}{a} = \frac{y_2 - y_1}{b} = \frac{z_2 - z_1}{c} = r$, midpoint $R$ satisfies plane | $a, b, c$ not all zero |
| Foot of perpendicular from $A(\alpha, \beta, \gamma)$ to line | $P(\ell r + x_1, mr + y_1, nr + z_1)$ with $r = (\alpha - x_1)\ell + (\beta - y_1)m + (\gamma - z_1)n$ | $\ell^2 + m^2 + n^2 = 1$ (D.C.'s) |
| Angle $\theta$ between line and plane | $\sin\theta = \left\|\frac{a\ell + bm + cn}{\sqrt{a^2 + b^2 + c^2}\sqrt{\ell^2 + m^2 + n^2}}\right\|$ | $\theta \in [0, \frac{\pi}{2}]$ |
| Line parallel / perpendicular to plane | Parallel: $a\ell + bm + cn = 0$; Perpendicular: $\frac{a}{\ell} = \frac{b}{m} = \frac{c}{n}$ | Non-zero denominators |
| Line lies in plane $Ax + By + Cz + D = 0$ | $A\ell + Bm + Cn = 0$ and $Ax_1 + By_1 + Cz_1 + D = 0$ | Both conditions required |
| Coplanarity of two lines | $\begin{vmatrix} x_1 - x_2 & y_1 - y_2 & z_1 - z_2 \\ \ell_1 & m_1 & n_1 \\ \ell_2 & m_2 & n_2 \end{vmatrix} = 0$ | Valid for all line pairs |
| Plane containing two coplanar lines | $\begin{vmatrix} x - x_1 & y - y_1 & z - z_1 \\ \ell_1 & m_1 & n_1 \\ \ell_2 & m_2 & n_2 \end{vmatrix} = 0$ | Lines must be coplanar & non-parallel |
| Line of greatest slope | Contained in $G$-plane and $\perp$ to intersection of $G$-plane & $H$-plane | Unique if a point on $G$-plane is given |

---

## Common Mistakes and JEE Traps

1. **Using $\cos\theta$ instead of $\sin\theta$ for the angle between a line and a plane:**
   - **Wrong:** $\cos\theta = \frac{a\ell + bm + cn}{\sqrt{a^2+b^2+c^2}\sqrt{\ell^2+m^2+n^2}}$ (this gives the angle with the *normal*, which is $\frac{\pi}{2} - \theta$).
   - **Right:** $\sin\theta = \left|\frac{a\ell + bm + cn}{\sqrt{a^2+b^2+c^2}\sqrt{\ell^2+m^2+n^2}}\right|$.

2. **Confusing the parallel and perpendicular conditions for a line and a plane:**
   - **Wrong:** Saying a line is perpendicular to a plane when $a\ell + bm + cn = 0$.
   - **Right:** $a\ell + bm + cn = 0$ means the line is perpendicular to the *normal*, so the line is **parallel** to the plane (or lies in it). Perpendicularity to the plane requires $\frac{a}{\ell} = \frac{b}{m} = \frac{c}{n}$.

3. **Forgetting the point condition when checking if a line lies in a plane:**
   - **Wrong:** Checking only $A\ell + Bm + Cn = 0$ and concluding the line lies in the plane.
   - **Right:** $A\ell + Bm + Cn = 0$ only guarantees the line is parallel to the plane; you must also verify that the base point $(x_1, y_1, z_1)$ satisfies $Ax_1 + By_1 + Cz_1 + D = 0$.

4. **Using direction ratios in the unit-vector $r$-formula for foot of perpendicular:**
   - **Wrong:** Plugging unnormalized direction ratios $(a, b, c)$ into $r = (\alpha - x_1)a + (\beta - y_1)b + (\gamma - z_1)c$ without dividing by $a^2 + b^2 + c^2$.
   - **Right:** Either normalize to direction cosines $(\ell, m, n)$ first, or solve $a(ar + x_1 - \alpha) + b(br + y_1 - \beta) + c(cr + z_1 - \gamma) = 0$ directly.

---

## Quick Check (Try It Yourself)

1. Find the angle between the line $\frac{x - 1}{2} = \frac{y + 2}{-1} = \frac{z - 3}{2}$ and the plane $x + 2y - 2z + 7 = 0$.

<details>
<summary>Show Answer & Explanation</summary>

Here, the direction ratios of the line are $(\ell, m, n) = (2, -1, 2)$ and the direction ratios of the normal to the plane are $(a, b, c) = (1, 2, -2)$.

$$\sin\theta = \left|\frac{(1)(2) + (2)(-1) + (-2)(2)}{\sqrt{1^2 + 2^2 + (-2)^2}\sqrt{2^2 + (-1)^2 + 2^2}}\right| = \left|\frac{2 - 2 - 4}{3 \times 3}\right| = \frac{4}{9}$$

Therefore, $\theta = \sin^{-1}\left(\frac{4}{9}\right)$.

</details>

2. Find the value of $k$ if the line $\frac{x - 1}{2} = \frac{y - 2}{3} = \frac{z - 3}{k}$ lies in the plane $2x + 4y - 2z - 4 = 0$.

<details>
<summary>Show Answer & Explanation</summary>

First check that the base point $(1, 2, 3)$ lies on the plane: $2(1) + 4(2) - 2(3) - 4 = 2 + 8 - 6 - 4 = 0$.

Next, apply $A\ell + Bm + Cn = 0$:

$$2(2) + 4(3) + (-2)(k) = 0 \implies 4 + 12 - 2k = 0 \implies 2k = 16 \implies k = 8$$

</details>

3. Find the foot of the perpendicular from $P(1, 2, 3)$ to the line $\frac{x - 6}{3} = \frac{y - 7}{2} = \frac{z - 7}{-2}$.

<details>
<summary>Show Answer & Explanation</summary>

Let any point $Q$ on the line be $(3r + 6, 2r + 7, -2r + 7)$.

Direction ratios of $PQ$ are $(3r + 5, 2r + 5, -2r + 4)$, and direction ratios of the line are $(3, 2, -2)$.

Since $PQ$ is perpendicular to the line:

$$3(3r + 5) + 2(2r + 5) - 2(-2r + 4) = 0$$

$$9r + 15 + 4r + 10 + 4r - 8 = 0 \implies 17r + 17 = 0 \implies r = -1$$

Substituting $r = -1$ gives the foot of the perpendicular $Q = (3, 5, 9)$.

</details>

