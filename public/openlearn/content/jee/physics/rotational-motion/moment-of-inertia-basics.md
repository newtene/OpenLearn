## Introduction

Have you ever tried spinning a heavy bicycle wheel versus a light plastic hoop of the same size, or noticed how much harder it is to swing a baseball bat when you hold it by the thin handle instead of the heavy barrel? In straight-line (translational) motion, a single number **mass** tells you how stubbornly an object resists a change in its velocity. In rotational motion, mass alone is not enough. *Where* that mass sits relative to the axis of rotation matters just as much.

**Moment of Inertia (MI)** is the rotational analogue of mass: it measures a rigid body's resistance to changes in its angular velocity. Understanding it is essential for everything that spins from flywheels and turbines to rolling spheres and orbiting satellites.

**Prerequisites:** Before starting this lesson, you should be comfortable with basic rotational kinematics (angular velocity $\omega$ and linear speed $v = \omega r$ for a particle moving in a circle of radius $r$), translational kinetic energy ($\frac{1}{2}mv^2$), and basic definite integration of polynomials and trigonometric functions.

---

## What Is Moment of Inertia?

When a rigid body undergoes pure rotation about a fixed axis, every particle in the body moves in a circle centered on that axis and sweeps through the same angle in any given time interval. Because the body is rigid, every particle shares the same angular velocity $\omega$, while a particle at perpendicular distance $r_i$ from the axis moves with linear speed $v_i = \omega r_i$.

To see how rotational inertia naturally appears, add up the translational kinetic energies of all $n$ particles in the rigid body:

$$
KE = \frac{1}{2}m_1 v_1^2 + \frac{1}{2}m_2 v_2^2 + \dots + \frac{1}{2}m_n v_n^2
$$

Substituting $v_i = \omega r_i$ for each particle gives:

$$
KE = \frac{1}{2}\left(m_1 r_1^2 + m_2 r_2^2 + \dots + m_n r_n^2\right)\omega^2 = \frac{1}{2}I\omega^2
$$

Comparing this with $\frac{1}{2}Mv^2$ for straight-line motion reveals that the bracketed quantity $I = \sum m_i r_i^2$ plays the exact same role in rotation that mass $M$ plays in translation.

**Formal Definition:** Moment of inertia ($I$) is the property of a rigid body by virtue of which it opposes any change in its rotational velocity (angular velocity). It is always defined with respect to a specific **axis of rotation**.

### Mass vs. Moment of Inertia

Unlike mass, which is an intrinsic scalar property of a body independent of any chosen reference frame, moment of inertia changes depending on how and where you spin the object. Specifically, moment of inertia depends on four factors:

1. **Axis of rotation** (both its position and orientation relative to the body)
2. **Shape of the body**
3. **Size of the body**
4. **Density of the material** (for example, if a wheel is built from two different materials, placing the higher-density material on the outer rim produces a larger moment of inertia)

Because moment of inertia has no clockwise or anticlockwise direction, it is **not a vector**; yet because its value changes with the choice of axis, it is **not a simple scalar** either it is a **tensor** quantity.

```mermaid
flowchart TD
    A["Resistance to Motion"] --> B["Translational Motion: Mass (m)"]
    A --> C["Rotational Motion: Moment of Inertia (I)"]
    B --> D["Intrinsic property; independent of reference"]
    C --> E["Depends on Axis of Rotation"]
    C --> F["Depends on Shape and Size"]
    C --> G["Depends on Material Density Distribution"]
```

---

## Moment of Inertia of Point Masses

Before tackling solid 3D shapes, we start with the simplest building block: a single point mass, and then a collection of discrete point masses.

### Single Point Mass

Imagine a tiny pebble of mass $m$ tied to a string of negligible mass and whirled in a circle of perpendicular radius $r$ around a fixed axis $yy'$. Because all of its mass sits at a single perpendicular distance $r$ from the axis, its moment of inertia about $yy'$ is:

$$
I_{yy'} = m r^2
$$

Here, $r$ is strictly the **perpendicular distance** from the point mass to the axis of rotation $yy'$. Its SI unit is $\text{kg m}^2$.

### Discrete Point-Mass Distribution

If a system consists of multiple point masses $m_1, m_2, m_3, \dots, m_n$ located at perpendicular distances $r_1, r_2, r_3, \dots, r_n$ from the axis $yy'$, the total moment of inertia is the algebraic sum of the individual moments of inertia:

$$
I_{yy'} = m_1 r_1^2 + m_2 r_2^2 + m_3 r_3^2 + \dots + m_n r_n^2 = \sum_{i=1}^{n} m_i r_i^2
$$

**Crucial insight:** Any particle that lies *directly on* the axis of rotation has $r_i = 0$, so it contributes **zero** to the moment of inertia about that axis.

---

## Moment of Inertia of Continuous Bodies

Real objects like cylinders and spheres are not made of a few isolated points their mass is spread continuously. To find the moment of inertia of a continuous body about an axis $yy'$, we slice the body into infinitesimally small mass elements $dm$, each at perpendicular distance $r$ from the axis, and sum their contributions using integration:

![Diagrams of five basic continuous bodies with their axes of rotation and moment of inertia formulas](assets/moments-of-inertia-shapes.webp)
*Figure: Moments of inertia of basic continuous bodies hoop/hollow cylinder, disk/solid cylinder, rectangular plate, rod, and sphere showing how mass distribution relative to the axis determines I.*

$$
I_{yy'} = \int r^2 \, dm
$$

Alternatively, if we slice the body into larger symmetric elements (such as thin rings or shells) whose moment of inertia $dI_{\text{element}}$ about the axis is already known, we can integrate directly:

$$
I = \int dI_{\text{element}}
$$

**Rule for choosing an element:** Choose an element such that either (a) every point of the element is at the same perpendicular distance from the axis, or (b) the moment of inertia of the element about the axis of rotation is already known. Also remember that moments of inertia of two or more bodies can be added or subtracted **only when all moments of inertia are written with respect to the same axis**.

### Hollow Cylinder About Its Geometrical Axis

**Intuition:** Think of a thin hollow pipe of mass $M$, radius $R$, and length $L$ spinning about its central symmetry axis $yy'$. Every single gram of metal on the cylindrical wall sits at the exact same perpendicular distance $R$ from the central axis whether it is near the top, middle, or bottom of the pipe.

Take a small mass element $dm$ on the cylinder's surface. Its perpendicular distance from the geometrical axis $yy'$ is $r = R$. Therefore:

$$
dI = dm \, R^2
$$

Integrating over the entire mass of the cylinder:

$$
I = \int dI = \int R^2 \, dm = R^2 \int dm = M R^2
$$

Notice that the length $L$ does not appear anywhere in the final expression: the moment of inertia of a thin hollow cylinder about its geometrical axis is **independent of its length**.

### Solid Cylinder About Its Geometrical Axis

**Intuition:** Unlike a hollow pipe, a solid cylinder of mass $M$, radius $R$, and height (length) $h$ has mass packed all the way from the center ($r = 0$) out to the surface ($r = R$). Mass near the center barely resists rotation, while mass near the rim resists strongly, so we should expect $I$ to be smaller than $MR^2$.

![Solid cylinder of radius R and length h with coordinate axes for moment of inertia](assets/solid-cylinder-mi-svg.webp)
*Figure: Solid cylinder geometry showing the central symmetry axis about which the moment of inertia is (1/2)MR^2.*

Slice the solid cylinder into thin, coaxial hollow cylindrical shells (elements) of radius $r$, thickness $dr$, and height $h$. Every point on one such shell is at the same distance $r$ from the geometrical axis $yy'$.

The volume of this thin cylindrical shell is $dV = (2\pi r \, dr) h$. For a uniform cylinder of total volume $\pi R^2 h$, the mass $dm$ of the shell is:

$$
dm = \frac{M}{\pi R^2 h} \times 2\pi r \, dr \, h = \frac{2M}{R^2} r \, dr
$$

The moment of inertia of this shell element about the geometrical axis is:

$$
dI = dm \, r^2 = \left(\frac{2M}{R^2} r \, dr\right) r^2 = \frac{2M}{R^2} r^3 \, dr
$$

Integrating from the center ($r = 0$) to the outer radius ($r = R$):

$$
I = \int_0^R \frac{2M}{R^2} r^3 \, dr = \frac{2M}{R^2} \left[\frac{r^4}{4}\right]_0^R = \frac{2M}{R^2} \cdot \frac{R^4}{4} = \frac{1}{2} M R^2
$$

Just as with the hollow cylinder, $I = \frac{1}{2}MR^2$ is independent of the cylinder's length $h$.

### Hollow Sphere About a Diameter

**Intuition:** Consider a thin, uniform hollow spherical shell (like a table tennis ball) of mass $M$ and radius $R$ rotating about a diameter. Mass near the "equator" is at distance $R$ from the axis, while mass near the "poles" is very close to the axis, so $I$ must be less than $MR^2$.

Slice the hollow sphere into thin circular rings perpendicular to the diameter (axis of rotation). Let a ring element sit at an angle $\theta$ above the equatorial plane, with angular width $d\theta$ (so $\theta$ runs from $-\frac{\pi}{2}$ at the south pole to $+\frac{\pi}{2}$ at the north pole).

- Radius of the ring element: $r = R\cos\theta$
- Arc-width of the strip along the sphere's surface: $R \, d\theta$
- Circumference of the ring: $2\pi r = 2\pi R\cos\theta$
- Surface area of the ring element: $dA = 2\pi (R\cos\theta) R \, d\theta$

Since the total surface area of the sphere is $4\pi R^2$, the mass $dm$ of the ring element is:

$$
dm = \frac{M}{4\pi R^2} \times 2\pi (R\cos\theta) R \, d\theta = \frac{M}{2}\cos\theta \, d\theta
$$

Every point on this ring is at perpendicular distance $r = R\cos\theta$ from the diameter, so its moment of inertia is:

$$
dI = dm \, (R\cos\theta)^2 = \left(\frac{M}{2}\cos\theta \, d\theta\right) R^2 \cos^2\theta = \frac{MR^2}{2}\cos^3\theta \, d\theta
$$

Integrating from $\theta = -\frac{\pi}{2}$ to $\theta = +\frac{\pi}{2}$:

$$
I = \frac{MR^2}{2} \int_{-\pi/2}^{\pi/2} \cos^3\theta \, d\theta
$$

Using the trigonometric identity $\cos^3\theta = \frac{\cos 3\theta + 3\cos\theta}{4}$:

$$
I = \frac{MR^2}{8} \left[ \int_{-\pi/2}^{\pi/2} \cos 3\theta \, d\theta + 3\int_{-\pi/2}^{\pi/2} \cos\theta \, d\theta \right]
$$

Evaluating the two integrals:

$$
\int_{-\pi/2}^{\pi/2} \cos 3\theta \, d\theta = \left[\frac{\sin 3\theta}{3}\right]_{-\pi/2}^{\pi/2} = \frac{-1 - 1}{3} = -\frac{2}{3}
$$

$$
3\int_{-\pi/2}^{\pi/2} \cos\theta \, d\theta = 3\left[\sin\theta\right]_{-\pi/2}^{\pi/2} = 3(1 - (-1)) = 6
$$

Substituting these back in:

$$
I = \frac{MR^2}{8}\left(-\frac{2}{3} + 6\right) = \frac{MR^2}{8}\left(\frac{16}{3}\right) = \frac{2}{3} M R^2
$$

---

## Radius of Gyration ($K$)

**Intuition:** Suppose you have an irregularly shaped rigid body of total mass $M$ spinning about an axis, with moment of inertia $I$. You can ask: *If I melted this entire body down into a single point mass $M$, at what perpendicular distance $K$ from the same axis would I need to place it so that it has the exact same moment of inertia?* That effective distance is the **radius of gyration**.

If the entire mass $M$ were concentrated at distance $K$ from the axis, its moment of inertia would be $MK^2$. Equating this to the body's actual moment of inertia $I$:

$$
I = M K^2 \implies K = \sqrt{\frac{I}{M}}
$$

### Key Properties of Radius of Gyration

- **Scalar quantity** with dimensions of length (SI unit: meters, $\text{m}$).
- **Has no meaning without an axis of rotation:** Changing the axis changes $I$, which changes $K$.
- **Depends on:** (1) the axis of rotation, and (2) the distribution of mass of the body.
- **Does NOT depend on:** (1) the total mass of a uniform body of given shape and size (since $M$ cancels in $I/M$), or (2) angular quantities such as angular displacement or angular velocity.
- **Symmetrical changes:** For symmetrical separation or symmetrical attachment of mass about the axis, $K$ remains unchanged. For unsymmetrical separation or attachment, $K$ changes.

### Special Case: $n$ Equal Point Masses

Consider $n$ identical particles, each of mass $m$, at perpendicular distances $r_1, r_2, \dots, r_n$ from the axis. The total mass is $M = mn$, and the moment of inertia is $I = m(r_1^2 + r_2^2 + \dots + r_n^2)$. Setting $I = M K^2$:

$$
m(r_1^2 + r_2^2 + \dots + r_n^2) = (mn) K^2
$$

Dividing both sides by $mn$ gives the root-mean-square (RMS) distance from the axis:

$$
K = \sqrt{\frac{r_1^2 + r_2^2 + \dots + r_n^2}{n}}
$$

---

## Progressive Worked Examples

### Example 1: Two Heavy Particles About Three Different Axes

Two heavy particles having masses $m_1$ and $m_2$ are situated in a plane perpendicular to line $AB$ at perpendicular distances $r_1$ and $r_2$ respectively from $AB$. Find the moment of inertia of the system about:
1. Axis $AB$.
2. An axis passing through $m_1$ and perpendicular to the line joining $m_1$ and $m_2$.
3. An axis $XX'$ passing through both $m_1$ and $m_2$.

**Idea / Strategy:** Apply $I = \sum m_i r_i^2$ by carefully identifying the perpendicular distance of each particle from the chosen axis. Any particle lying on the axis has zero perpendicular distance and contributes nothing.

**Step 1 (About axis $AB$):**
- Perpendicular distance of $m_1$ from $AB$ is $r_1$, so $I_1 = m_1 r_1^2$.
- Perpendicular distance of $m_2$ from $AB$ is $r_2$, so $I_2 = m_2 r_2^2$.
- Total moment of inertia:

$$
I_{AB} = I_1 + I_2 = m_1 r_1^2 + m_2 r_2^2
$$

**Step 2 (About an axis through $m_1$, perpendicular to the line joining $m_1$ and $m_2$):**
- Particle $m_1$ lies directly on the axis, so $I_1 = 0$.
- Particle $m_2$ is at perpendicular distance $r_1 + r_2$ from this axis, so $I_2 = m_2(r_1 + r_2)^2$.
- Total moment of inertia:

$$
I = 0 + m_2(r_1 + r_2)^2 = m_2(r_1 + r_2)^2
$$

**Step 3 (About axis $XX'$ passing through both $m_1$ and $m_2$):**
- Both $m_1$ and $m_2$ lie directly on $XX'$, so $I_1 = 0$ and $I_2 = 0$.
- Total moment of inertia:

$$
I_{XX'} = 0 + 0 = 0
$$

---

### Example 2: Three Masses at the Vertices of an Equilateral Triangle

Three particles, each of mass $m$, are situated at the vertices of an equilateral triangle $PQR$ of side $a$. Calculate the moment of inertia of the system about:
1. The line $PX$ perpendicular to $PQ$ in the plane of $PQR$.
2. One of the sides of the triangle $PQR$ (say, side $PR$).
3. An axis passing through the centroid and perpendicular to the plane of $PQR$.

**Idea / Strategy:** Use equilateral triangle geometry to find the exact perpendicular distance from each vertex to each axis, then sum $m r_i^2$.

**Step 1 (About line $PX$ perpendicular to $PQ$ in the plane of $PQR$):**
- Particle at $P$ lies on $PX$, so its perpendicular distance is $0$ and $I_P = 0$.
- Side $PQ$ is perpendicular to $PX$, so the perpendicular distance of $Q$ from $PX$ is $a$, giving $I_Q = ma^2$.
- Because $\triangle PQR$ is equilateral, the projection of $PR$ onto $PQ$ is $a\cos 60^\circ = \frac{a}{2}$. Thus, the perpendicular distance of $R$ from $PX$ is $\frac{a}{2}$, giving $I_R = m\left(\frac{a}{2}\right)^2 = \frac{ma^2}{4}$.
- Adding the three contributions:

$$
I_{PX} = 0 + ma^2 + \frac{ma^2}{4} = \frac{5ma^2}{4}
$$

**Step 2 (About side $PR$):**
- Both $P$ and $R$ lie on the axis $PR$, so $I_P = 0$ and $I_R = 0$.
- The perpendicular distance of vertex $Q$ from side $PR$ is the altitude of the equilateral triangle, $\frac{\sqrt{3}}{2}a$.
- Total moment of inertia:

$$
I_{PR} = m\left(\frac{\sqrt{3}}{2}a\right)^2 = \frac{3ma^2}{4}
$$

**Step 3 (About an axis through the centroid perpendicular to the plane of $PQR$):**
- The distance from the centroid of an equilateral triangle of side $a$ to each of the three vertices is $\frac{a}{\sqrt{3}}$.
- Since all three particles are at the same perpendicular distance $\frac{a}{\sqrt{3}}$ from the axis:

$$
I_{\text{centroid}} = 3 \times m\left(\frac{a}{\sqrt{3}}\right)^2 = 3m\left(\frac{a^2}{3}\right) = ma^2
$$

---

### Example 3: 3D Point Masses About Coordinate Axes

Three point masses of $2\text{ kg}$, $5\text{ kg}$, and $1\text{ kg}$ are kept at $(0, 1, 0)$, $(0, 1, 1)$, and $(1, 1, 1)$ respectively (coordinates in meters). Find the moment of inertia of the system with respect to:
1. The $x$-axis.
2. The $y$-axis.
3. The $z$-axis.

**Idea / Strategy:** For a point at $(x, y, z)$, its perpendicular distance to the $x$-axis is $\sqrt{y^2 + z^2}$, to the $y$-axis is $\sqrt{x^2 + z^2}$, and to the $z$-axis is $\sqrt{x^2 + y^2}$.

**Step 1 (About the $x$-axis):**
- For $2\text{ kg}$ at $(0, 1, 0)$: $r_1 = \sqrt{1^2 + 0^2} = 1\text{ m}$.
- For $5\text{ kg}$ at $(0, 1, 1)$: $r_2 = \sqrt{1^2 + 1^2} = \sqrt{2}\text{ m}$.
- For $1\text{ kg}$ at $(1, 1, 1)$: $r_3 = \sqrt{1^2 + 1^2} = \sqrt{2}\text{ m}$.

$$
I_{xx'} = 2(1)^2 + 5(\sqrt{2})^2 + 1(\sqrt{2})^2 = 2 + 10 + 2 = 14\text{ kg m}^2
$$

**Step 2 (About the $y$-axis):**
- For $2\text{ kg}$ at $(0, 1, 0)$: $r_1 = \sqrt{0^2 + 0^2} = 0\text{ m}$.
- For $5\text{ kg}$ at $(0, 1, 1)$: $r_2 = \sqrt{0^2 + 1^2} = 1\text{ m}$.
- For $1\text{ kg}$ at $(1, 1, 1)$: $r_3 = \sqrt{1^2 + 1^2} = \sqrt{2}\text{ m}$.

$$
I_{yy'} = 2(0)^2 + 5(1)^2 + 1(\sqrt{2})^2 = 0 + 5 + 2 = 7\text{ kg m}^2
$$

**Step 3 (About the $z$-axis):**
- For $2\text{ kg}$ at $(0, 1, 0)$: $r_1 = \sqrt{0^2 + 1^2} = 1\text{ m}$.
- For $5\text{ kg}$ at $(0, 1, 1)$: $r_2 = \sqrt{0^2 + 1^2} = 1\text{ m}$.
- For $1\text{ kg}$ at $(1, 1, 1)$: $r_3 = \sqrt{1^2 + 1^2} = \sqrt{2}\text{ m}$.

$$
I_{zz'} = 2(1)^2 + 5(1)^2 + 1(\sqrt{2})^2 = 2 + 5 + 2 = 9\text{ kg m}^2
$$

Notice how the same mass distribution gives three different moments of inertia ($14$, $7$, and $9\text{ kg m}^2$) depending on the chosen axis.

---

### Example 4: Radius of Gyration of a Solid Uniform Sphere About a Tangent

Find the radius of gyration of a solid uniform sphere of mass $m$ and radius $R$ about a tangent to its surface.

![Solid sphere of radius r with central axes passing through its center](assets/solid-sphere-inertia.webp)
*Figure: Solid uniform sphere showing a central diameter axis (I_CM = (2/5)MR^2), from which the tangent axis is shifted by distance R.*

**Idea / Strategy:** First find the moment of inertia about the tangent using the parallel-axis theorem ($I = I_{CM} + md^2$) starting from the sphere's diameter ($I_{CM} = \frac{2}{5}mR^2$), then equate $I_{\text{tangent}}$ to $mK^2$.

**Step 1 (Find $I$ about the tangent):**
The tangent axis is parallel to a diameter passing through the center of mass, at a perpendicular distance $d = R$. Using the parallel-axis theorem:

$$
I_{\text{tangent}} = I_{CM} + mR^2 = \frac{2}{5}mR^2 + mR^2 = \frac{7}{5}mR^2
$$

**Step 2 (Solve for the radius of gyration $K$):**
Set $I_{\text{tangent}} = mK^2$:

$$
mK^2 = \frac{7}{5}mR^2 \implies K^2 = \frac{7}{5}R^2
$$

Taking the positive square root:

$$
K = \sqrt{\frac{7}{5}}\,R
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| MI of a point mass | $I = mr^2$ | $m$ is mass, $r$ is $\perp$ distance from axis ($\text{kg m}^2$) |
| MI of discrete system | $I = \sum m_i r_i^2$ | Sum over all point masses about the same axis ($\text{kg m}^2$) |
| MI of continuous body | $I = \int r^2 \, dm$ | Integration over infinitesimal mass elements $dm$ ($\text{kg m}^2$) |
| Hollow cylinder (geometrical axis) | $I = MR^2$ | Independent of cylinder length ($\text{kg m}^2$) |
| Solid cylinder (geometrical axis) | $I = \frac{1}{2}MR^2$ | Independent of cylinder length ($\text{kg m}^2$) |
| Hollow sphere (diameter) | $I = \frac{2}{3}MR^2$ | Uniform thin spherical shell about any diameter ($\text{kg m}^2$) |
| Solid sphere (diameter) | $I = \frac{2}{5}MR^2$ | Uniform solid sphere about any diameter ($\text{kg m}^2$) |
| Radius of gyration | $K = \sqrt{\frac{I}{M}}$ | Effective radial distance; scalar; depends on axis ($\text{m}$) |
| $K$ for $n$ equal masses | $K = \sqrt{\frac{r_1^2 + r_2^2 + \dots + r_n^2}{n}}$ | Root-mean-square $\perp$ distance from axis ($\text{m}$) |

---

## Common Mistakes and JEE Traps

1. **Using straight-line distance instead of perpendicular distance:**
   - *Wrong:* Plugging the 3D distance from the origin $\sqrt{x^2 + y^2 + z^2}$ into $I = mr^2$ when finding $I$ about a coordinate axis.
   - *Right:* Always use the **perpendicular** distance from the axis for example, $\sqrt{y^2 + z^2}$ for the $x$-axis.

2. **Treating Moment of Inertia as an intrinsic constant like mass:**
   - *Wrong:* Memorizing "$I = \frac{1}{2}MR^2$ for a disc/cylinder" without checking which axis is specified.
   - *Right:* Always specify the axis first. Changing the axis (e.g., from a diameter of a sphere to a tangent) changes both $I$ and $K$.

3. **Thinking length affects $I$ about the geometrical axis of a cylinder:**
   - *Wrong:* Assuming a longer hollow or solid cylinder has a larger moment of inertia about its central symmetry axis for the same mass $M$ and radius $R$.
   - *Right:* Both $I = MR^2$ (hollow) and $I = \frac{1}{2}MR^2$ (solid) about the geometrical axis are **independent of length**.

4. **Adding MIs calculated about different axes:**
   - *Wrong:* Computing $I_1$ about axis $A$ and $I_2$ about axis $B$, then adding $I_1 + I_2$.
   - *Right:* Moments of inertia of multiple bodies can be added or subtracted **only** when every term is evaluated about the **exact same axis**.

---

## Quick Check (Try It Yourself)

1. A point mass of $2\text{ kg}$ is placed at $(3\text{ m}, 4\text{ m}, 0)$. What is its moment of inertia about the $z$-axis?

<details>
<summary>Show Answer & Explanation</summary>

The perpendicular distance of $(3\text{ m}, 4\text{ m}, 0)$ from the $z$-axis is:

$$r = \sqrt{x^2 + y^2} = \sqrt{3^2 + 4^2} = 5\text{ m}$$

Therefore, the moment of inertia about the $z$-axis is:

$$I = mr^2 = 2 \times 5^2 = 50\text{ kg m}^2$$

</details>

2. A uniform hollow cylinder has mass $4\text{ kg}$, radius $0.5\text{ m}$, and length $2\text{ m}$. Find its moment of inertia about its geometrical axis.

<details>
<summary>Show Answer & Explanation</summary>

About its geometrical axis, the moment of inertia of a hollow cylinder is $I = MR^2$, which is independent of its length ($2\text{ m}$):

$$I = 4 \times (0.5)^2 = 4 \times 0.25 = 1\text{ kg m}^2$$

</details>

3. Three equal point masses are located at perpendicular distances of $1\text{ m}$, $2\text{ m}$, and $\sqrt{7}\text{ m}$ from an axis of rotation. Calculate the radius of gyration of the system about this axis.

<details>
<summary>Show Answer & Explanation</summary>

For $n = 3$ equal masses, the radius of gyration is the root-mean-square perpendicular distance:

$$K = \sqrt{\frac{r_1^2 + r_2^2 + r_3^2}{n}} = \sqrt{\frac{1^2 + 2^2 + (\sqrt{7})^2}{3}} = \sqrt{\frac{1 + 4 + 7}{3}} = \sqrt{4} = 2\text{ m}$$

</details>

