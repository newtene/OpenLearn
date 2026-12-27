## Introduction

Imagine standing in a three-dimensional room and asking three practical questions: How far am I from the ceiling? At what angle do two slanted walls meet? If a laser beam slices through the room, are two given sensors on the same side of the beam or on opposite sides? Every one of these spatial questions boils down to the geometry of **planes** in 3D space.

In JEE Main and JEE Advanced, plane properties distances, angles, parallelism, perpendicularity, angle bisectors, and half-space tests are among the highest-yield topics in Three-Dimensional Geometry. Mastering them turns intimidating 3D word problems into clean, mechanical dot-product and algebraic checks.

**Prerequisites:**
- Vector dot product ($\vec{a} \cdot \vec{b} = |\vec{a}||\vec{b}|\cos\theta$) and magnitude ($|\vec{n}| = \sqrt{a^2 + b^2 + c^2}$)
- Equation of a plane in vector form ($\vec{r} \cdot \vec{n} = d$) and Cartesian form ($ax + by + cz + d = 0$)
- Section formula for a line segment in 3D space

---

## 1. Perpendicular Distance of a Point from a Plane

![Perpendicular distance from a point to a plane in 3D space](assets/distance-point-plane-svg.webp)
*Figure: Perpendicular distance from a point to a plane measured along the normal direction.*

### Intuition

The shortest distance from a point $P$ to a flat wall (a plane) is always measured along the line perpendicular to the wall that is, along the **normal vector** $\vec{n}$. If you take any point $A$ on the plane and draw the vector $\vec{AP}$ from $A$ to $P$, the perpendicular distance is simply the length of the **projection** of $\vec{AP}$ onto the unit normal vector $\hat{n}$.

### Vector Form and Derivation

Let the equation of the plane be:

$$
\vec{r} \cdot \vec{n} = d
$$

where $\vec{n}$ is a vector normal to the plane and $d$ is a scalar constant. Let $P$ be a point with position vector $\vec{a}$, and let $A$ be any point on the plane with position vector $\vec{r}_0$, so that $\vec{r}_0 \cdot \vec{n} = d$.

The vector from $A$ to $P$ is $\vec{a} - \vec{r}_0$. Projecting this vector onto the unit normal $\hat{n} = \frac{\vec{n}}{|\vec{n}|}$ gives the perpendicular distance $D$:

$$
D = |(\vec{a} - \vec{r}_0) \cdot \hat{n}| = \left| \frac{(\vec{a} - \vec{r}_0) \cdot \vec{n}}{|\vec{n}|} \right| = \frac{|\vec{a} \cdot \vec{n} - \vec{r}_0 \cdot \vec{n}|}{|\vec{n}|}
$$

Since $\vec{r}_0 \cdot \vec{n} = d$, we obtain the vector distance formula:

$$
D = \frac{|\vec{a} \cdot \vec{n} - d|}{|\vec{n}|}
$$

*(Note: If the plane is given in normal form $\vec{r} \cdot \hat{n} = p$ where $\hat{n}$ is already a unit vector, then $|\hat{n}| = 1$ and $D = |\vec{a} \cdot \hat{n} - p|$.)*

### Cartesian Form and Derivation

Suppose the point is $P(x_1, y_1, z_1)$ and the plane is $ax + by + cz + d = 0$. Here:
- Position vector of $P$: $\vec{a} = x_1\hat{i} + y_1\hat{j} + z_1\hat{k}$
- Normal vector: $\vec{n} = a\hat{i} + b\hat{j} + c\hat{k}$, with $|\vec{n}| = \sqrt{a^2 + b^2 + c^2}$
- Writing the plane as $\vec{r} \cdot \vec{n} = -d$ (so the constant on the right-hand side is $-d$), substituting into the vector formula gives:

$$
D = \frac{|\vec{a} \cdot \vec{n} - (-d)|}{|\vec{n}|} = \frac{|ax_1 + by_1 + cz_1 + d|}{\sqrt{a^2 + b^2 + c^2}}
$$

**Special Case (Distance from Origin):** Substituting $(x_1, y_1, z_1) = (0, 0, 0)$ gives:

$$
D_0 = \frac{|d|}{\sqrt{a^2 + b^2 + c^2}}
$$

### Example 1: Distance of a Point from a Plane

Find the perpendicular distance of the point $(2, 3, 4)$ from the plane $3x - 6y + 2z + 11 = 0$.

**Idea / Strategy:** Identify $(x_1, y_1, z_1) = (2, 3, 4)$ and $(a, b, c, d) = (3, -6, 2, 11)$, then apply the Cartesian perpendicular distance formula directly.

**Step 1:** Substitute the point's coordinates into $ax_1 + by_1 + cz_1 + d$:

$$
3(2) - 6(3) + 2(4) + 11 = 6 - 18 + 8 + 11 = 7
$$

**Step 2:** Compute the magnitude of the normal vector $\sqrt{a^2 + b^2 + c^2}$:

$$
\sqrt{3^2 + (-6)^2 + 2^2} = \sqrt{9 + 36 + 4} = \sqrt{49} = 7
$$

**Step 3:** Divide the absolute value from Step 1 by the magnitude from Step 2:

$$
D = \frac{|7|}{7} = 1
$$

The perpendicular distance is **$1$ unit**.

---

## 2. Distance Between Two Parallel Planes

### Intuition

Two parallel planes never intersect and maintain a constant perpendicular gap everywhere like two parallel floors in a building. Because they are parallel, their normal vectors are proportional, so we can always scale one equation so both planes share the exact same $(a, b, c)$ coefficients.

### Formula and Derivation

Consider two parallel planes written with **identical** coefficients of $x, y, z$:

$$
ax + by + cz + d_1 = 0 \quad \text{and} \quad ax + by + cz + d_2 = 0
$$

Let $P(x_1, y_1, z_1)$ be any point on the first plane. Since $P$ lies on the first plane:

$$
ax_1 + by_1 + cz_1 + d_1 = 0 \implies ax_1 + by_1 + cz_1 = -d_1
$$

Now find the perpendicular distance from $P(x_1, y_1, z_1)$ to the second plane $ax + by + cz + d_2 = 0$:

$$
D = \frac{|ax_1 + by_1 + cz_1 + d_2|}{\sqrt{a^2 + b^2 + c^2}} = \frac{|-d_1 + d_2|}{\sqrt{a^2 + b^2 + c^2}} = \frac{|d_2 - d_1|}{\sqrt{a^2 + b^2 + c^2}}
$$

**Domain / Condition Check:** Always verify that $(a, b, c)$ are **identical** in both equations before subtracting $d_1$ and $d_2$.

### Example 2: Distance Between Parallel Planes with Scaled Coefficients

Find the distance between the parallel planes $2x - y + 2z + 3 = 0$ and $4x - 2y + 4z + 5 = 0$.

**Idea / Strategy:** Notice that $(4, -2, 4) = 2(2, -1, 2)$, so the planes are parallel. Either equalize the $(a, b, c)$ coefficients first, or pick a point $(x_1, y_1, z_1)$ on the first plane and find its distance to the second plane.

**Method 1 (Equalizing Coefficients):**

Divide the second plane's equation by $2$:

$$
2x - y + 2z + \frac{5}{2} = 0
$$

Now both planes have $(a, b, c) = (2, -1, 2)$, with $d_1 = 3$ and $d_2 = \frac{5}{2}$:

$$
D = \frac{\left|3 - \frac{5}{2}\right|}{\sqrt{2^2 + (-1)^2 + 2^2}} = \frac{\frac{1}{2}}{\sqrt{4 + 1 + 4}} = \frac{\frac{1}{2}}{3} = \frac{1}{6}
$$

**Method 2 (Point-on-Plane Method):**

Let $(x_1, y_1, z_1)$ lie on $2x - y + 2z + 3 = 0$, so $2x_1 - y_1 + 2z_1 = -3$. Its distance to $4x - 2y + 4z + 5 = 0$ is:

$$
D = \frac{|4x_1 - 2y_1 + 4z_1 + 5|}{\sqrt{4^2 + (-2)^2 + 4^2}} = \frac{|2(2x_1 - y_1 + 2z_1) + 5|}{\sqrt{16 + 4 + 16}} = \frac{|2(-3) + 5|}{\sqrt{36}} = \frac{|-1|}{6} = \frac{1}{6}
$$

The distance between the two parallel planes is **$\frac{1}{6}$ units**.

### Example 3: Distance Between Parallel Planes

Find the distance between the planes $x + 2y + 3z + 7 = 0$ and $2x + 4y + 6z + 7 = 0$.

**Idea / Strategy:** The normal ratios are $\frac{1}{2} = \frac{2}{4} = \frac{3}{6}$, confirming the planes are parallel. Divide the second equation by $2$ to match the coefficients of the first.

**Step 1:** Divide $2x + 4y + 6z + 7 = 0$ by $2$:

$$
x + 2y + 3z + \frac{7}{2} = 0
$$

**Step 2:** Apply the parallel-plane distance formula with $d_1 = 7$, $d_2 = \frac{7}{2}$, and $(a, b, c) = (1, 2, 3)$:

$$
D = \frac{\left|7 - \frac{7}{2}\right|}{\sqrt{1^2 + 2^2 + 3^2}} = \frac{\frac{7}{2}}{\sqrt{1 + 4 + 9}} = \frac{7}{2\sqrt{14}}
$$

The distance between the planes is **$\frac{7}{2\sqrt{14}}$ units**.

---

## 3. Angle Between Two Planes, Perpendicularity, and Parallelism

![Dihedral angle between two intersecting planes](assets/angle-between-planes-svg.webp)
*Figure: The angle between two intersecting planes equals the angle between their normal vectors.*

### Intuition

Measuring the angle between two flat sheets in 3D space is equivalent to measuring the angle between two arrows sticking straight out of them (their normal vectors). If you rotate one plane by $30^\circ$, its normal vector rotates by $30^\circ$ as well.

### Vector Form

If $\vec{r} \cdot \vec{n}_1 = d_1$ and $\vec{r} \cdot \vec{n}_2 = d_2$ are two planes, the angle $\theta$ between them is the angle between their normals $\vec{n}_1$ and $\vec{n}_2$:

$$
\cos\theta = \frac{\vec{n}_1 \cdot \vec{n}_2}{|\vec{n}_1| |\vec{n}_2|}
$$

- **Perpendicular planes:** $\theta = \frac{\pi}{2} \iff \vec{n}_1 \cdot \vec{n}_2 = 0$
- **Parallel planes:** $\vec{n}_1 = \lambda \vec{n}_2$ for some non-zero scalar $\lambda$

### Cartesian Form

For two planes $a_1x + b_1y + c_1z + d_1 = 0$ and $a_2x + b_2y + c_2z + d_2 = 0$, the normal vectors are $\vec{n}_1 = a_1\hat{i} + b_1\hat{j} + c_1\hat{k}$ and $\vec{n}_2 = a_2\hat{i} + b_2\hat{j} + c_2\hat{k}$. Substituting into the vector formula gives:

$$
\cos\theta = \frac{a_1a_2 + b_1b_2 + c_1c_2}{\sqrt{a_1^2 + b_1^2 + c_1^2}\sqrt{a_2^2 + b_2^2 + c_2^2}}
$$

*(Note: Two intersecting planes form both an acute angle $\theta$ and an obtuse angle $\pi - \theta$. Taking the absolute value $|\vec{n}_1 \cdot \vec{n}_2|$ in the numerator gives the acute angle.)*

- **Perpendicular condition:** $a_1a_2 + b_1b_2 + c_1c_2 = 0$
- **Parallel condition:** $\frac{a_1}{a_2} = \frac{b_1}{b_2} = \frac{c_1}{c_2}$ (assuming $a_2, b_2, c_2 \neq 0$)

### Equation of a Plane Parallel to a Given Plane

Since parallel planes share proportional normal vectors, any plane parallel to $ax + by + cz + d = 0$ has the form:

$$
ax + by + cz + d' = 0
$$

where the new constant $d'$ is determined by an additional condition (such as passing through a given point).

### Example 4: Angle Between Two Planes

Find the angle between the planes $x + y + 2z = 9$ and $2x - y + z = 15$.

**Idea / Strategy:** Extract the direction ratios of the normals $(a_1, b_1, c_1) = (1, 1, 2)$ and $(a_2, b_2, c_2) = (2, -1, 1)$, and use the Cartesian cosine formula.

**Step 1:** Compute the dot product of the normals:

$$
a_1a_2 + b_1b_2 + c_1c_2 = (1)(2) + (1)(-1) + (2)(1) = 2 - 1 + 2 = 3
$$

**Step 2:** Compute the magnitudes of both normals:

$$
\sqrt{a_1^2 + b_1^2 + c_1^2} = \sqrt{1^2 + 1^2 + 2^2} = \sqrt{6}
$$

$$
\sqrt{a_2^2 + b_2^2 + c_2^2} = \sqrt{2^2 + (-1)^2 + 1^2} = \sqrt{6}
$$

**Step 3:** Find $\cos\theta$ and $\theta$:

$$
\cos\theta = \frac{3}{\sqrt{6}\sqrt{6}} = \frac{3}{6} = \frac{1}{2} \implies \theta = \frac{\pi}{3}
$$

The angle between the planes is **$\frac{\pi}{3}$** (or **$60^\circ$**).

### Example 5: Equation of a Parallel Plane Through a Given Point

Find the equation of the plane through the point $(1, 4, -2)$ and parallel to the plane $-2x + y - 3z = 7$.

**Idea / Strategy:** Keep the same $x, y, z$ coefficients and introduce an unknown constant $k$, then substitute the given point to solve for $k$.

**Step 1:** Write the general equation of a plane parallel to $-2x + y - 3z = 7$:

$$
-2x + y - 3z + k = 0
$$

**Step 2:** Since the plane passes through $(1, 4, -2)$, substitute $x = 1, y = 4, z = -2$:

$$
(-2)(1) + 4 - 3(-2) + k = 0
$$

$$
-2 + 4 + 6 + k = 0 \implies 8 + k = 0 \implies k = -8
$$

**Step 3:** Write the final equation:

$$
-2x + y - 3z - 8 = 0 \quad \text{(or } 2x - y + 3z + 8 = 0\text{)}
$$

---

## 4. Angle Bisector Planes (Acute and Obtuse)

### Intuition

When two planes intersect along a line, they form four dihedral regions two acute and two obtuse. An **angle bisector plane** is the set of all points $(x, y, z)$ that are **equidistant** from both planes.

### Formula and Derivation

Let the two intersecting planes be:

$$
P_1: a_1x + b_1y + c_1z + d_1 = 0 \quad \text{and} \quad P_2: a_2x + b_2y + c_2z + d_2 = 0
$$

Equating the perpendicular distances from any point $(x, y, z)$ on the bisector to $P_1$ and $P_2$:

$$
\frac{|a_1x + b_1y + c_1z + d_1|}{\sqrt{a_1^2 + b_1^2 + c_1^2}} = \frac{|a_2x + b_2y + c_2z + d_2|}{\sqrt{a_2^2 + b_2^2 + c_2^2}}
$$

Removing the absolute values gives the two mutually perpendicular bisector planes:

$$
\frac{a_1x + b_1y + c_1z + d_1}{\sqrt{a_1^2 + b_1^2 + c_1^2}} = \pm \frac{a_2x + b_2y + c_2z + d_2}{\sqrt{a_2^2 + b_2^2 + c_2^2}}
$$

### Identifying the Acute vs. Obtuse Angle Bisector

To determine which sign gives the acute bisector and which gives the obtuse bisector:

1. **Rewrite both planes so that $d_1 > 0$ and $d_2 > 0$** (if a constant term is negative, multiply that entire plane equation by $-1$).
2. **Check the sign of $a_1a_2 + b_1b_2 + c_1c_2$:**

| Condition (with $d_1, d_2 > 0$) | Acute Angle Bisector | Obtuse Angle Bisector |
| :--- | :--- | :--- |
| $a_1a_2 + b_1b_2 + c_1c_2 > 0$ | Use the **minus ($-$)** sign | Use the **plus ($+$)** sign |
| $a_1a_2 + b_1b_2 + c_1c_2 < 0$ | Use the **plus ($+$)** sign | Use the **minus ($-$)** sign |

*(Why? When $d_1, d_2 > 0$, the plus-sign bisector lies in the region containing the origin, where $a_1x+b_1y+c_1z+d_1$ and $a_2x+b_2y+c_2z+d_2$ have the same sign. If $\vec{n}_1 \cdot \vec{n}_2 > 0$, the angle between the inward normals is acute, meaning the dihedral angle containing the origin is obtuse so the plus sign gives the obtuse bisector and the minus sign gives the acute bisector.)*

### Example 6: Acute and Obtuse Angle Bisector Planes

Find the equations of the bisector planes of the angles between the planes $2x - y + 2z + 3 = 0$ and $3x - 2y + 6z + 8 = 0$, and specify which plane bisects the acute angle and which bisects the obtuse angle.

**Idea / Strategy:** First verify $d_1, d_2 > 0$, then check the sign of $a_1a_2 + b_1b_2 + c_1c_2$ to assign acute vs. obtuse before simplifying the $\pm$ equations.

**Step 1:** Check the constant terms:
Here $d_1 = 3 > 0$ and $d_2 = 8 > 0$, so both equations are already in standard positive-constant form.

**Step 2:** Compute $a_1a_2 + b_1b_2 + c_1c_2$:

$$
a_1a_2 + b_1b_2 + c_1c_2 = (2)(3) + (-1)(-2) + (2)(6) = 6 + 2 + 12 = 20 > 0
$$

Since $a_1a_2 + b_1b_2 + c_1c_2 > 0$:
- The **minus ($-$) sign** gives the **acute** angle bisector.
- The **plus ($+$) sign** gives the **obtuse** angle bisector.

**Step 3:** Write the bisector equation:

$$
\frac{2x - y + 2z + 3}{\sqrt{2^2 + (-1)^2 + 2^2}} = \pm \frac{3x - 2y + 6z + 8}{\sqrt{3^2 + (-2)^2 + 6^2}}
$$

$$
\frac{2x - y + 2z + 3}{\sqrt{4 + 1 + 4}} = \pm \frac{3x - 2y + 6z + 8}{\sqrt{9 + 4 + 36}}
$$

$$
\frac{2x - y + 2z + 3}{3} = \pm \frac{3x - 2y + 6z + 8}{7}
$$

Cross-multiplying by $21$:

$$
14x - 7y + 14z + 21 = \pm(9x - 6y + 18z + 24)
$$

**Step 4:** Solve both cases:

- **Obtuse angle bisector (taking $+$ sign):**

$$
14x - 7y + 14z + 21 = 9x - 6y + 18z + 24 \implies 5x - y - 4z - 3 = 0
$$

- **Acute angle bisector (taking $-$ sign):**

$$
14x - 7y + 14z + 21 = -9x + 6y - 18z - 24 \implies 23x - 13y + 32z + 45 = 0
$$

---

## 5. Position of Two Points with Respect to a Plane

### Intuition

A plane $ax + by + cz + d = 0$ acts like an infinite wall dividing 3D space into two half-spaces: one where $ax + by + cz + d > 0$, and another where $ax + by + cz + d < 0$. Plugging a point's coordinates into the plane's left-hand side tells you which side of the wall the point is on.

### Rule and Internal vs. External Division

Let $L(x, y, z) = ax + by + cz + d$, and consider two points $P(x_1, y_1, z_1)$ and $Q(x_2, y_2, z_2)$ not lying on the plane:

| Value of $L(P)$ and $L(Q)$ | Position of $P$ and $Q$ | Division of Segment $PQ$ by Plane |
| :--- | :--- | :--- |
| **Same sign** ($L(P) \cdot L(Q) > 0$) | **Same side** of the plane | Divides $PQ$ **externally** |
| **Opposite signs** ($L(P) \cdot L(Q) < 0$) | **Opposite sides** of the plane | Divides $PQ$ **internally** |

Furthermore, if the plane divides the segment $PQ$ in the ratio $k : 1$, the point of division is $\left(\frac{kx_2 + x_1}{k + 1}, \frac{ky_2 + y_1}{k + 1}, \frac{kz_2 + z_1}{k + 1}\right)$. Substituting this into $ax + by + cz + d = 0$ gives:

$$
k = -\frac{ax_1 + by_1 + cz_1 + d}{ax_2 + by_2 + cz_2 + d} = -\frac{L(P)}{L(Q)}
$$

If $k > 0$, the division is **internal**; if $k < 0$, the division is **external**.

### Example 7: Ratio in Which a Plane Divides a Line Segment

Find the ratio in which the plane $x - 2y + 3z = 17$ divides the line joining the points $P(-2, 4, 7)$ and $Q(3, -5, 8)$.

**Idea / Strategy:** Use the section formula to write the point dividing $PQ$ in the ratio $k : 1$, and substitute it into the plane equation. Then check the sign of $k$ to determine internal vs. external division.

**Step 1:** Write the coordinates of the point dividing $PQ$ in the ratio $k : 1$:

$$
\left(\frac{3k - 2}{k + 1}, \frac{-5k + 4}{k + 1}, \frac{8k + 7}{k + 1}\right)
$$

**Step 2:** Substitute this point into the plane $x - 2y + 3z - 17 = 0$:

$$
\left(\frac{3k - 2}{k + 1}\right) - 2\left(\frac{-5k + 4}{k + 1}\right) + 3\left(\frac{8k + 7}{k + 1}\right) = 17
$$

Multiply through by $(k + 1)$ (assuming $k \neq -1$):

$$
(3k - 2) - 2(-5k + 4) + 3(8k + 7) = 17(k + 1)
$$

$$
3k - 2 + 10k - 8 + 24k + 21 = 17k + 17
$$

$$
37k + 11 = 17k + 17
$$

$$
20k = 6 \implies k = \frac{6}{20} = \frac{3}{10}
$$

**Step 3:** Interpret the sign:
Since $k = \frac{3}{10} > 0$, the two points lie on **opposite sides** of the plane, and the plane divides $PQ$ **internally in the ratio $3 : 10$**.

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| **Point-to-plane distance (Vector)** | $D = \frac{\|\vec{a} \cdot \vec{n} - d\|}{\|\vec{n}\|}$ | Plane $\vec{r} \cdot \vec{n} = d$, point $\vec{a}$, $\vec{n} \neq \vec{0}$ |
| **Point-to-plane distance (Cartesian)** | $D = \frac{\|ax_1 + by_1 + cz_1 + d\|}{\sqrt{a^2 + b^2 + c^2}}$ | Plane $ax + by + cz + d = 0$, point $(x_1, y_1, z_1)$ |
| **Distance between parallel planes** | $D = \frac{\|d_2 - d_1\|}{\sqrt{a^2 + b^2 + c^2}}$ | Coefficients $(a, b, c)$ must be identical in both planes |
| **Angle between two planes (Vector)** | $\cos\theta = \frac{\vec{n}_1 \cdot \vec{n}_2}{\|\vec{n}_1\| \|\vec{n}_2\|}$ | $\vec{n}_1, \vec{n}_2$ are non-zero normals |
| **Angle between two planes (Cartesian)** | $\cos\theta = \frac{a_1a_2 + b_1b_2 + c_1c_2}{\sqrt{a_1^2+b_1^2+c_1^2}\sqrt{a_2^2+b_2^2+c_2^2}}$ | Use absolute value in numerator for acute angle |
| **Perpendicular planes** | $\vec{n}_1 \cdot \vec{n}_2 = 0$ or $a_1a_2 + b_1b_2 + c_1c_2 = 0$ | Non-zero normal vectors |
| **Parallel planes** | $\vec{n}_1 = \lambda\vec{n}_2$ or $\frac{a_1}{a_2} = \frac{b_1}{b_2} = \frac{c_1}{c_2}$ | Plane parallel to $ax+by+cz+d=0$ is $ax+by+cz+d'=0$ |
| **Angle bisector planes** | $\frac{a_1x+b_1y+c_1z+d_1}{\sqrt{a_1^2+b_1^2+c_1^2}} = \pm \frac{a_2x+b_2y+c_2z+d_2}{\sqrt{a_2^2+b_2^2+c_2^2}}$ | Make $d_1, d_2 > 0$ first; if $a_1a_2+b_1b_2+c_1c_2 > 0$, $-$ is acute |
| **Position of two points** | $L(P) = ax_1+by_1+cz_1+d$, $L(Q) = ax_2+by_2+cz_2+d$ | Same sign $\implies$ same side (external); opposite $\implies$ opposite (internal) |

---

## Common Mistakes and JEE Traps

1. **Subtracting $d_1$ and $d_2$ before matching normal coefficients:**
   - **Wrong:** For $x + 2y + 3z + 7 = 0$ and $2x + 4y + 6z + 7 = 0$, directly computing $\frac{|7 - 7|}{\sqrt{14}} = 0$.
   - **Right:** First scale the second equation by $\frac{1}{2}$ to get $x + 2y + 3z + \frac{7}{2} = 0$, then compute $\frac{|7 - 7/2|}{\sqrt{14}} = \frac{7}{2\sqrt{14}}$.

2. **Forgetting to make $d_1, d_2 > 0$ before classifying acute/obtuse bisectors:**
   - **Wrong:** Checking the sign of $a_1a_2 + b_1b_2 + c_1c_2$ when one plane is written as $2x - y + 2z - 3 = 0$ ($d_1 = -3 < 0$).
   - **Right:** Multiply by $-1$ first so $-2x + y - 2z + 3 = 0$ ($d_1 = 3 > 0$), and *then* compute $a_1a_2 + b_1b_2 + c_1c_2$.

3. **Moving the constant to the wrong side in the point-to-plane distance formula:**
   - **Wrong:** Writing $3x - 6y + 2z = -11$ and plugging $d = -11$ into $|ax_1 + by_1 + cz_1 + d|$.
   - **Right:** Always rewrite the plane in $ax + by + cz + d = 0$ form (all terms on one side) before substituting.

---

## Quick Check (Try It Yourself)

### Question 1
Find the perpendicular distance from the origin $(0, 0, 0)$ to the plane $2x - 3y + 6z - 21 = 0$.

<details>
<summary>Show Answer & Explanation</summary>

Using the point-to-plane distance formula with $(x_1, y_1, z_1) = (0, 0, 0)$:

$$
D = \frac{|2(0) - 3(0) + 6(0) - 21|}{\sqrt{2^2 + (-3)^2 + 6^2}} = \frac{|-21|}{\sqrt{4 + 9 + 36}} = \frac{21}{\sqrt{49}} = \frac{21}{7} = 3
$$

The perpendicular distance is **$3$ units**.

</details>

### Question 2
Find the value of $\lambda$ for which the planes $2x - 4y + 3z = 5$ and $x + 2y + \lambda z = 9$ are perpendicular.

<details>
<summary>Show Answer & Explanation</summary>

Two planes are perpendicular if $a_1a_2 + b_1b_2 + c_1c_2 = 0$:

$$
(2)(1) + (-4)(2) + (3)(\lambda) = 0
$$

$$
2 - 8 + 3\lambda = 0 \implies 3\lambda = 6 \implies \lambda = 2
$$

Thus, **$\lambda = 2$**.

</details>

### Question 3
Determine whether the points $A(1, 2, 3)$ and $B(-1, 0, 1)$ lie on the same side or opposite sides of the plane $2x + y - z - 4 = 0$.

<details>
<summary>Show Answer & Explanation</summary>

Let $L(x, y, z) = 2x + y - z - 4$.

- At $A(1, 2, 3)$: $L(A) = 2(1) + 2 - 3 - 4 = -3 < 0$
- At $B(-1, 0, 1)$: $L(B) = 2(-1) + 0 - 1 - 4 = -7 < 0$

Since $L(A)$ and $L(B)$ have the **same sign** (both negative), the points $A$ and $B$ lie on the **same side** of the plane.

</details>

