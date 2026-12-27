## Introduction

When a bicycle wheel rolls down a street, a baseball bat flies through the air after leaving a batter's hands, or a ladder slides down a wall, no single point is permanently nailed down. Unlike pure translation where every particle moves along identical paths or pure rotation about a fixed hinge where one axis stays forever at rest real rigid bodies usually translate and rotate at the same time. This is **Combined Rotational and Translational Motion (CRTM)**, also called **general motion of a rigid body**.

Imagine a ceiling fan mounted inside a moving train, watched by an observer standing on the station platform:
- If the train moves while the fan is switched off, every point on the fan undergoes the same displacement in any time interval (**pure translation**).
- If the train is parked at the station while the fan spins, the fan's axis is at rest and every other point moves in a circle around it (**pure rotation**).
- If the train is moving while the fan is spinning, the platform observer sees neither pure translation nor pure rotation, but a combination of both (**CRTM**). Yet a passenger sitting inside the train still sees the fan in pure rotation!

That simple change of perspective is the key to mastering CRTM. Before diving in, make sure you are comfortable with basic vector cross products ($\vec{a} \times \vec{b}$), rigid-body kinematics ($\vec{v} = \vec{\omega} \times \vec{r}$), and moment of inertia about an axis ($I$).

---

## Decomposing General Motion: Translation + Pure Rotation

Any general motion of a rigid body can be viewed as the sum of two independent motions:
1. **Pure translation** of a chosen reference point on the body.
2. **Pure rotation** of the body about an axis passing through that reference point.

![Diagram showing rolling motion decomposed into pure translation of the centre of mass plus pure rotation about the centre of mass.](assets/crtm-decomposition.webp)
*Figure: Combined rotational and translational motion decomposed into pure translation of the centre of mass plus pure rotation about the centre of mass.*

While you could pick any point on the body as your reference, the **centre of mass (CM)** is the most convenient choice because it dramatically simplifies both energy and dynamics equations. Furthermore, for a rigid body, the angular displacement ($\theta$), angular velocity ($\vec{\omega}$), and angular acceleration ($\vec{\alpha}$) are the **same** for all points on the body about any other point on the body.

---

## Velocity and Acceleration of Any Point in CRTM

### Velocity of a Point

To find the velocity $\vec{v}_P$ of any point $P$ on a rigid body, we add the translational velocity of the centre of mass $\vec{v}_{CM}$ to the velocity of $P$ due to pure rotation about the CM. Because the distance between $P$ and the CM is fixed in a rigid body, the relative velocity $\vec{v}_{P/CM}$ is always perpendicular to the position vector $\vec{r}_{P/CM}$:

$$
\vec{v}_P = \vec{v}_{CM} + \vec{\omega} \times \vec{r}_{P/CM}
$$

Here, $\vec{v}_{CM}$ is the velocity of the centre of mass, $\vec{\omega}$ is the angular velocity of the rigid body, and $\vec{r}_{P/CM}$ is the position vector of point $P$ relative to the centre of mass.

### Acceleration of a Point

Taking the time derivative of the velocity equation gives the acceleration $\vec{a}_P$ of point $P$. In pure rotation about the CM, a point has two acceleration components: a **tangential acceleration** $\vec{a}_t = \vec{\alpha} \times \vec{r}$ (due to changing angular speed) and a **centripetal (normal) acceleration** $\vec{a}_n = \vec{\omega} \times (\vec{\omega} \times \vec{r}) = -\omega^2 \vec{r}$ (directed toward the CM). Superimposing the acceleration of the centre of mass $\vec{a}_{CM}$ yields:

$$
\vec{a}_P = \vec{a}_{CM} + \vec{\alpha} \times \vec{r} + \vec{\omega} \times (\vec{\omega} \times \vec{r})
$$

where $\vec{r} = \vec{r}_{P/CM}$ is the position vector of $P$ with respect to the CM, and $\vec{\alpha}$ is the angular acceleration of the rigid body.

---

## Kinetic Energy in CRTM

### Intuition and Step-by-Step Derivation

If a rigid body is both moving forward and spinning, its total kinetic energy should include both its translational kinetic energy and its rotational kinetic energy. Let us prove that these two parts separate cleanly without any cross-term when we use the centre of mass as our reference.

Consider the $i$-th particle of mass $m_i$ in the rigid body. Its velocity $\vec{v}_i$ is the sum of the CM velocity $\vec{v}_{CM}$ and its velocity relative to the CM, $\vec{v}_{i/CM}$:

$$
\vec{v}_i = \vec{v}_{i/CM} + \vec{v}_{CM}
$$

The total kinetic energy of the body is the sum over all particles:

$$
KE = \frac{1}{2} \sum_i m_i (\vec{v}_i \cdot \vec{v}_i) = \frac{1}{2} \sum_i m_i (\vec{v}_{i/CM} + \vec{v}_{CM}) \cdot (\vec{v}_{i/CM} + \vec{v}_{CM})
$$

Expanding the dot product inside the summation gives three terms:

$$
KE = \frac{1}{2} \sum_i m_i v_{i/CM}^2 + \left( \sum_i m_i \vec{v}_{i/CM} \right) \cdot \vec{v}_{CM} + \frac{1}{2} \left( \sum_i m_i \right) v_{CM}^2
$$

Let us examine each term:
- In the first term, $v_{i/CM} = \omega r_{i/CM}$, so $\frac{1}{2} \sum_i m_i v_{i/CM}^2 = \frac{1}{2} \left( \sum_i m_i r_{i/CM}^2 \right) \omega^2 = \frac{1}{2} I_{CM} \omega^2$.
- In the middle term, $\sum_i m_i \vec{v}_{i/CM}$ is the total linear momentum of the body in the CM frame, which is always **zero** by definition of the centre of mass. Thus, the cross-term vanishes completely!
- In the third term, $\sum_i m_i = M$ is the total mass of the rigid body.

Therefore, the total kinetic energy in CRTM is:

$$
KE = \frac{1}{2} I_{CM} \omega^2 + \frac{1}{2} M v_{CM}^2
$$

For the special case of **pure rolling without slipping** ($v_{CM} = \omega R$) of a circular rigid body with radius of gyration $K$ (so $I_{CM} = M K^2$), this expression simplifies to:

$$
KE_{\text{rolling}} = \frac{1}{2} M v_{CM}^2 \left( 1 + \frac{K^2}{R^2} \right)
$$

---

## Dynamics of General Motion

To predict how forces and torques change the motion of a rigid body in CRTM, we separate the dynamics into translation of the CM and rotation about the CM. Let $I_{CM}$ be the moment of inertia about the axis passing through the CM, $\vec{\tau}_{CM}$ be the net external torque about that axis, $\vec{F}_{\text{ext}}$ be the net external force, and $\vec{r}_{CM}$ be the position vector of the CM with respect to an arbitrary point $A$.

### Equations of Motion

The translational motion of the centre of mass obeys Newton's second law as if all mass were concentrated at the CM:

$$
\vec{F}_{\text{ext}} = M \vec{a}_{CM} \qquad \text{and} \qquad \vec{P}_{\text{system}} = M \vec{v}_{CM}
$$

The rotational motion about the axis passing through the centre of mass obeys:

$$
\vec{\tau}_{CM} = I_{CM} \vec{\alpha} \qquad \text{and} \qquad \vec{L}_{CM} = I_{CM} \vec{\omega}
$$

### Angular Momentum About an Arbitrary Point $A$

The total angular momentum $\vec{L}_A$ of a rigid body about any point $A$ is the sum of its angular momentum about the CM and the orbital angular momentum of the CM about $A$:

$$
\vec{L}_A = I_{CM} \vec{\omega} + \vec{r}_{CM} \times M \vec{v}_{CM}
$$

### Why $\frac{d\vec{L}_A}{dt} \neq I_A \frac{d\vec{\omega}}{dt}$ in General Motion

In pure rotation about a fixed hinge $A$, we can write $\vec{\tau}_A = \frac{d\vec{L}_A}{dt} = I_A \vec{\alpha}$. However, in **general motion (CRTM)**, differentiating $\vec{L}_A$ with respect to time gives:

$$
\frac{d\vec{L}_A}{dt} = \frac{d}{dt} \left( I_{CM} \vec{\omega} + \vec{r}_{CM} \times M \vec{v}_{CM} \right) \neq I_A \frac{d\vec{\omega}}{dt}
$$

Because $\vec{r}_{CM}$ and $\vec{v}_{CM}$ are both changing and $A$ itself may be accelerating, the torque equation $\sum \vec{\tau}_{\text{ext}} = I \vec{\alpha}$ can be applied to a rigid body in general motion **only about an axis through the centre of mass**. If you ever choose to apply the torque equation about a non-inertial (accelerating) point, you must apply a pseudo force $-M \vec{a}_{\text{frame}}$ at the CM and include its torque; about the CM, the torque of the pseudo force is automatically zero.

---

## Instantaneous Axis of Rotation (IAR) and Instantaneous Centre (IC)

At any single instant, there is a remarkable shortcut for analyzing velocities in CRTM. Even though a body is both translating and rotating, its velocity distribution at that instant is identical to **pure rotation** about a special line called the **Instantaneous Axis of Rotation (IAR)**.

![Velocity field of a rolling wheel showing zero velocity at the ground contact point and linear growth with distance from the contact point.](assets/wheel-ic-velocities.webp)
*Figure: Velocity distribution of a rolling wheel about its instantaneous centre of zero velocity at the ground contact point.*

The IAR is a mathematical line always perpendicular to the plane of motion about which the body can be conceived to be in pure rotation at that instant. Its location continuously changes over time. The point where the IAR intersects the plane of motion is called the **Instantaneous Centre of zero velocity (IC)**, because its velocity at that instant is zero ($\vec{v}_{IC} = \vec{0}$).

Every point $P$ on the body has a velocity $\vec{v}_P = \vec{\omega} \times \vec{r}_{P/IC}$, which means the position vector from the IC to any point $P$ is **always perpendicular** to $\vec{v}_P$. Using this geometric fact, there are three standard methods to locate the IC:

```mermaid
flowchart TD
    A["What velocity data is given?"] --> B["Speed v of one point P and angular velocity omega"]
    A --> C["Directions of two non-parallel velocities v_A and v_B"]
    A --> D["Magnitudes and directions of two parallel velocities v_A and v_B"]
    B --> B1["Move distance r = v/omega perpendicular to v_P on the side consistent with omega"]
    C --> C1["Draw perpendiculars to v_A at A and v_B at B; their intersection is IC"]
    D --> D1["Use proportional triangles: r_A = v_A/omega and r_B = v_B/omega"]
```

### Method 1: From Velocity of One Point and Angular Velocity

If the velocity $\vec{v}$ of a point $P$ (normally the CM) and the angular velocity $\omega$ of the body are known, the IC lies along the line drawn **perpendicular to $\vec{v}$ at $P$** at a distance:

$$
r = \frac{v}{\omega}
$$

Choose the side of $P$ such that rotation about the IC with the given sense of $\vec{\omega}$ produces $\vec{v}$ in its actual direction.

### Method 2: From Two Non-Parallel Velocities

If the lines of action of two non-parallel velocities $\vec{v}_A$ and $\vec{v}_B$ at points $A$ and $B$ are known, draw a perpendicular to $\vec{v}_A$ at $A$ and a perpendicular to $\vec{v}_B$ at $B$. The **point of intersection** of these two perpendiculars is the IC at that instant.

![Geometric construction locating instantaneous centres of rotation by intersecting perpendiculars to non-parallel velocity vectors.](assets/ic-perpendiculars.webp)
*Figure: Locating the instantaneous centre of rotation by intersecting lines perpendicular to two non-parallel velocity vectors.*

### Method 3: From Two Parallel Velocities (Proportional Triangles)

When the velocities of two points $A$ and $B$ are parallel (or antiparallel), with known magnitudes $v_A$ and $v_B$ separated by perpendicular distance $d$, the IC lies along the common perpendicular line through $A$ and $B$, with $r_A = \frac{v_A}{\omega}$ and $r_B = \frac{v_B}{\omega}$:

- **Antiparallel velocities (opposite directions):** The IC lies **between** $A$ and $B$, so:

$$
r_A + r_B = d
$$

- **Parallel velocities (same direction):** The IC lies **outside** the segment $AB$ (closer to the slower point), so:

$$
r_B - r_A = d \qquad (v_B > v_A)
$$

- **Special case (pure translation):** If $v_A = v_B$ in the same direction, $\omega = 0$ and the IC is located at **infinity**.

### Quick Formula for Angular Velocity of a Rod

If the velocities of two points $A$ and $B$ on a rigid body (such as a rod) are known, you can immediately find the angular velocity $\omega$ using the velocity components perpendicular to the line $AB$:

$$
\omega = \frac{|\vec{v}_{BA\perp}|}{AB} = \frac{|v_{B\perp} - v_{A\perp}|}{AB}
$$

---

## Worked Examples

### Example 1: Accelerations of Five Points on a Disc in CRTM

**Idea / Strategy:** Superimpose the three acceleration vectors for each point: the CM acceleration $\vec{a}_{CM} = a\hat{i}$, the tangential acceleration $\vec{\alpha} \times \vec{r}$ due to clockwise $\alpha$, and the centripetal acceleration $-\omega^2 \vec{r}$ directed toward the centre.

A disc of radius $R$ is performing CRTM with centre of mass acceleration $a\hat{i}$, clockwise angular velocity $\omega$ ($\vec{\omega} = -\omega\hat{k}$), and clockwise angular acceleration $\alpha$ ($\vec{\alpha} = -\alpha\hat{k}$). Calculate the accelerations $\vec{a}_1, \vec{a}_2, \vec{a}_3, \vec{a}_4$, and $\vec{a}_5$ of the five points shown:
- Point 1: rightmost point, $\vec{r}_1 = R\hat{i}$
- Point 2: bottommost point, $\vec{r}_2 = -R\hat{j}$
- Point 3: leftmost point, $\vec{r}_3 = -R\hat{i}$
- Point 4: topmost point, $\vec{r}_4 = R\hat{j}$
- Point 5: halfway up from the centre, $\vec{r}_5 = \frac{R}{2}\hat{j}$

**Step 1: Compute the rotational acceleration terms for each point.**
Using $\vec{a}_P = \vec{a}_{CM} + \vec{\alpha} \times \vec{r} - \omega^2 \vec{r}$:

- **Point 1** ($\vec{r}_1 = R\hat{i}$):
  - Centripetal: $-\omega^2 (R\hat{i}) = \omega^2 R (-\hat{i})$
  - Tangential: $(-\alpha\hat{k}) \times (R\hat{i}) = \alpha R (-\hat{j})$
  - Translational: $a\hat{i}$
- **Point 2** ($\vec{r}_2 = -R\hat{j}$):
  - Centripetal: $-\omega^2 (-R\hat{j}) = \omega^2 R \hat{j}$
  - Tangential: $(-\alpha\hat{k}) \times (-R\hat{j}) = \alpha R (-\hat{i})$
  - Translational: $a\hat{i}$
- **Point 3** ($\vec{r}_3 = -R\hat{i}$):
  - Centripetal: $-\omega^2 (-R\hat{i}) = \omega^2 R \hat{i}$
  - Tangential: $(-\alpha\hat{k}) \times (-R\hat{i}) = \alpha R \hat{j}$
  - Translational: $a\hat{i}$
- **Point 4** ($\vec{r}_4 = R\hat{j}$):
  - Centripetal: $-\omega^2 (R\hat{j}) = \omega^2 R (-\hat{j})$
  - Tangential: $(-\alpha\hat{k}) \times (R\hat{j}) = \alpha R \hat{i}$
  - Translational: $a\hat{i}$
- **Point 5** ($\vec{r}_5 = \frac{R}{2}\hat{j}$):
  - Centripetal: $-\omega^2 \left(\frac{R}{2}\hat{j}\right) = \frac{\omega^2 R}{2} (-\hat{j})$
  - Tangential: $(-\alpha\hat{k}) \times \left(\frac{R}{2}\hat{j}\right) = \frac{\alpha R}{2} \hat{i}$
  - Translational: $a\hat{i}$

**Step 2: Combine all components in a summary table.**

| Point | Centripetal ($-\omega^2\vec{r}$) | Tangential ($\vec{\alpha}\times\vec{r}$) | Translational ($\vec{a}_{CM}$) | Total Acceleration |
| :--- | :--- | :--- | :--- | :--- |
| $\vec{a}_1$ | $\omega^2 R (-\hat{i})$ | $\alpha R (-\hat{j})$ | $a\hat{i}$ | $(a - \omega^2 R)\hat{i} - \alpha R\hat{j}$ |
| $\vec{a}_2$ | $\omega^2 R (\hat{j})$ | $\alpha R (-\hat{i})$ | $a\hat{i}$ | $(a - \alpha R)\hat{i} + \omega^2 R\hat{j}$ |
| $\vec{a}_3$ | $\omega^2 R (\hat{i})$ | $\alpha R (\hat{j})$ | $a\hat{i}$ | $(a + \omega^2 R)\hat{i} + \alpha R\hat{j}$ |
| $\vec{a}_4$ | $\omega^2 R (-\hat{j})$ | $\alpha R (\hat{i})$ | $a\hat{i}$ | $(a + \alpha R)\hat{i} - \omega^2 R\hat{j}$ |
| $\vec{a}_5$ | $\frac{\omega^2 R}{2} (-\hat{j})$ | $\frac{\alpha R}{2} (\hat{i})$ | $a\hat{i}$ | $\left(a + \frac{\alpha R}{2}\right)\hat{i} - \frac{\omega^2 R}{2}\hat{j}$ |

---

### Example 2: 100 cm Rod with Antiparallel End Velocities

**Idea / Strategy:** Use the relative velocity equation $\vec{v}_B = \vec{v}_A + \vec{\omega} \times \vec{AB}$ to find $\omega$ and $\vec{v}_C$, then locate the IC both geometrically (via similar triangles for antiparallel velocities) and analytically (by setting $\vec{v}_P = \vec{0}$).

A $100\text{ cm}$ rod $AB$ moves on a horizontal surface. At an instant when the rod is parallel to the $x$-axis, its ends $A$ and $B$ have velocities $\vec{v}_A = -20\hat{j}\text{ cm/s}$ and $\vec{v}_B = 30\hat{j}\text{ cm/s}$.
1. Find its angular velocity and the velocity of its centre $C$.
2. Locate its instantaneous axis of rotation (IAR).

**Step 1: Find the angular velocity $\vec{\omega}$.**
Let $\vec{\omega} = \omega \hat{k}$ and $\vec{AB} = 100\hat{i}\text{ cm}$. Applying $\vec{v}_B = \vec{v}_A + \vec{\omega} \times \vec{AB}$:

$$
30\hat{j} = -20\hat{j} + (\omega \hat{k}) \times (100\hat{i}) = (-20 + 100\omega)\hat{j}
$$

Equating the $\hat{j}$-components gives $100\omega = 50$, so:

$$
\omega = 0.5\text{ rad/s} \quad (\text{anticlockwise, } +\hat{k})
$$

**Step 2: Find the velocity of the centre $C$.**
Since $C$ is at the midpoint ($\vec{AC} = 50\hat{i}\text{ cm}$):

$$
\vec{v}_C = \vec{v}_A + \vec{\omega} \times \vec{AC} = -20\hat{j} + (0.5\hat{k}) \times (50\hat{i}) = -20\hat{j} + 25\hat{j} = 5.0\hat{j}\text{ cm/s}
$$

**Step 3: Locate the IAR (both geometrically and analytically).**
- **Geometric method (proportional triangles):** Since $\vec{v}_A$ and $\vec{v}_B$ are antiparallel, the IC $P$ lies on the rod between $A$ and $B$ at the intersection of the rod and the line joining the tips of the velocity vectors. By similar triangles:

$$
\frac{AP}{PB} = \frac{v_A}{v_B} = \frac{20}{30} = \frac{2}{3} \qquad \text{with} \qquad AP + PB = 100\text{ cm}
$$

Solving gives $AP = 40\text{ cm}$ from end $A$.
- **Analytical method:** The IC $P$ is at instantaneous rest ($\vec{v}_P = \vec{0}$). Letting $\vec{AP} = x\hat{i}$:

$$
\vec{0} = \vec{v}_A + \vec{\omega} \times \vec{AP} = -20\hat{j} + (0.5\hat{k}) \times (x\hat{i}) = (-20 + 0.5x)\hat{j}
$$

Thus $0.5x = 20 \implies AP = 40\text{ cm}$ from $A$.

---

### Example 3: 50 cm Rod $AB$ in General Plane Motion

**Idea / Strategy:** First use the rigid-body constraint velocity components along the rod must be equal to find $v_{Ax}$, then use $\vec{v}_B = \vec{v}_A + \vec{\omega} \times \vec{AB}$ to find $v_{By}$, and finally set $\vec{v}_P = \vec{0}$ to find the $(x, y)$ coordinates of the IC.

A $50\text{ cm}$ long rod $AB$ is in combined translation and rotation on a table, parallel to the $x$-axis at the instant considered (with $A$ at the origin and $B$ at $(50\text{ cm}, 0)$). At this instant, the velocity component of $A$ perpendicular to the rod is $10\text{ cm/s}$ in the $-\hat{j}$ direction ($v_{Ay} = -10\text{ cm/s}$), the velocity component of $B$ parallel to the rod is $6.0\text{ cm/s}$ in the $+\hat{i}$ direction ($v_{Bx} = 6.0\text{ cm/s}$), and the angular velocity is $\omega = 0.4\text{ rad/s}$ anticlockwise ($\vec{\omega} = 0.4\hat{k}\text{ rad/s}$).
1. Find the velocity vectors $\vec{v}_A$ and $\vec{v}_B$.
2. Locate the instantaneous axis of rotation (IAR).

**Step 1: Apply the rigid-body constraint along the rod.**
Because the distance $AB$ remains fixed, the velocity components of $A$ and $B$ parallel to the rod must be equal:

$$
v_{Ax} = v_{Bx} = 6.0\text{ cm/s}
$$

**Step 2: Find $v_{By}$ and write $\vec{v}_A$ and $\vec{v}_B$.**
Using $\vec{v}_B = \vec{v}_A + \vec{\omega} \times \vec{AB}$ with $\vec{AB} = 50\hat{i}\text{ cm}$:

$$
6.0\hat{i} + v_{By}\hat{j} = (6.0\hat{i} - 10\hat{j}) + (0.4\hat{k}) \times (50\hat{i}) = 6.0\hat{i} + (-10 + 20)\hat{j}
$$

Equating the $\hat{j}$-components gives $v_{By} = 10\text{ cm/s}$. Therefore:

$$
\vec{v}_A = 6.0\hat{i} - 10\hat{j}\text{ cm/s} \qquad \text{and} \qquad \vec{v}_B = 6.0\hat{i} + 10\hat{j}\text{ cm/s}
$$

**Step 3: Locate the IAR in the $x$-$y$ plane.**
Place $A$ at the origin $(0, 0)$ and let the IC be $P(x, y)$, so $\vec{AP} = x\hat{i} + y\hat{j}$. Setting $\vec{v}_P = \vec{0}$:

$$
\vec{0} = \vec{v}_A + \vec{\omega} \times \vec{AP} = (6.0\hat{i} - 10\hat{j}) + (0.4\hat{k}) \times (x\hat{i} + y\hat{j})
$$

Since $\hat{k} \times \hat{i} = \hat{j}$ and $\hat{k} \times \hat{j} = -\hat{i}$, this becomes:

$$
\vec{0} = (6.0 - 0.4y)\hat{i} + (-10 + 0.4x)\hat{j}
$$

Setting both components to zero:
- $6.0 - 0.4y = 0 \implies y = 15\text{ cm}$
- $-10 + 0.4x = 0 \implies x = 25\text{ cm}$

Hence, the IAR passes through the point $P(25\text{ cm}, 15\text{ cm})$.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Velocity of point $P$ in CRTM | $\vec{v}_P = \vec{v}_{CM} + \vec{\omega} \times \vec{r}_{P/CM}$ | $\vec{v}$ in $\text{m/s}$, $\omega$ in $\text{rad/s}$, $r$ in $\text{m}$ |
| Acceleration of point $P$ in CRTM | $\vec{a}_P = \vec{a}_{CM} + \vec{\alpha} \times \vec{r} + \vec{\omega} \times (\vec{\omega} \times \vec{r})$ | $\vec{a}$ in $\text{m/s}^2$, $\alpha$ in $\text{rad/s}^2$ |
| Total kinetic energy in CRTM | $KE = \frac{1}{2} I_{CM} \omega^2 + \frac{1}{2} M v_{CM}^2$ | $I_{CM}$ in $\text{kg}\cdot\text{m}^2$, $KE$ in $\text{J}$ |
| Rolling kinetic energy | $KE = \frac{1}{2} M v_{CM}^2 \left(1 + \frac{K^2}{R^2}\right)$ | $K$ = radius of gyration ($\text{m}$), $v_{CM} = \omega R$ |
| CM dynamics equations | $\vec{F}_{\text{ext}} = M\vec{a}_{CM}$, $\vec{\tau}_{CM} = I_{CM}\vec{\alpha}$ | Valid for general motion about CM |
| Angular momentum about point $A$ | $\vec{L}_A = I_{CM}\vec{\omega} + \vec{r}_{CM} \times M\vec{v}_{CM}$ | $\vec{L}_A$ in $\text{kg}\cdot\text{m}^2/\text{s}$ |
| Distance from point $P$ to IC | $r = \frac{v_P}{\omega}$ | Perpendicular to $\vec{v}_P$, in $\text{m}$ |
| Rod angular velocity from two points | $\omega = \frac{\|v_{B\perp} - v_{A\perp}\|}{AB}$ | $v_{\perp}$ perpendicular to $AB$, in $\text{rad/s}$ |

---

## Common Mistakes and JEE Traps

1. **Applying $\vec{\tau}_A = I_A \vec{\alpha}$ about an arbitrary accelerating point $A$:**
   - **Wrong:** Writing $\frac{d\vec{L}_A}{dt} = I_A \vec{\alpha}$ for any point $A$ (or even for the IC!) in general motion without accounting for the acceleration of $A$.
   - **Right:** In general motion, $\frac{d\vec{L}_A}{dt} \neq I_A \frac{d\vec{\omega}}{dt}$. Always apply $\sum \vec{\tau}_{\text{ext}} = I_{CM} \vec{\alpha}$ about the **centre of mass**, or include the torque of the pseudo force $-M\vec{a}_A$ applied at the CM if using an accelerating point $A$.

2. **Assuming the IC has zero acceleration ($\vec{a}_{IC} = \vec{0}$):**
   - **Wrong:** Treating the Instantaneous Centre of zero velocity as a point of zero acceleration (for example, setting $\vec{a}_P = \vec{0}$ at the bottom of a rolling wheel).
   - **Right:** The IC has **zero velocity** ($\vec{v}_{IC} = \vec{0}$) at that instant, NOT zero acceleration. For a wheel rolling without slipping on a flat surface, the bottom contact point $P$ has centripetal acceleration $\omega^2 R \hat{j}$ toward the centre.

3. **Confusing parallel and antiparallel velocity cases when locating the IC:**
   - **Wrong:** Putting the IC between $A$ and $B$ when $\vec{v}_A$ and $\vec{v}_B$ point in the same direction.
   - **Right:** If $\vec{v}_A$ and $\vec{v}_B$ are **antiparallel**, the IC lies between them ($r_A + r_B = d$). If they are **parallel** (same direction), the IC lies outside the segment $AB$, closer to the slower point ($r_B - r_A = d$).

---

## Quick Check (Try It Yourself)

1. A uniform sphere of mass $0.200\text{ kg}$ rolls without slipping on a horizontal surface with $v_{CM} = 0.02\text{ m/s}$. Given $I_{CM} = \frac{2}{5} M R^2$, calculate its total kinetic energy.

<details>
<summary>Show Answer & Explanation</summary>

Using $v_{CM} = \omega R$ and $I_{CM} = \frac{2}{5} M R^2$:

$$
KE = \frac{1}{2} I_{CM} \omega^2 + \frac{1}{2} M v_{CM}^2 = \frac{1}{2} \left(\frac{2}{5} M R^2\right) \frac{v_{CM}^2}{R^2} + \frac{1}{2} M v_{CM}^2 = \frac{7}{10} M v_{CM}^2
$$

Substituting $M = 0.200\text{ kg}$ and $v_{CM} = 0.02\text{ m/s}$:

$$
KE = \frac{7}{10} (0.200)(0.02)^2 = 5.6 \times 10^{-5}\text{ J}
$$

</details>

2. At a given instant, two points $A$ and $B$ on a rigid rod of length $2.0\text{ m}$ have velocities perpendicular to the rod of $6\text{ m/s}$ upward and $4\text{ m/s}$ downward, respectively. Find the angular velocity $\omega$ of the rod and the distance of the IC from $A$.

<details>
<summary>Show Answer & Explanation</summary>

Since the perpendicular components are in opposite directions:

$$
\omega = \frac{|v_{B\perp} - v_{A\perp}|}{AB} = \frac{|-4 - 6|}{2.0} = 5.0\text{ rad/s}
$$

The distance of the IC from $A$ is:

$$
r_A = \frac{v_A}{\omega} = \frac{6}{5.0} = 1.2\text{ m}
$$

(Since $v_A$ and $v_B$ are antiparallel, the IC lies between $A$ and $B$, at $1.2\text{ m}$ from $A$ and $0.8\text{ m}$ from $B$.)

</details>

3. A body of round section of radius $R = 10\text{ cm}$ starts from rest ($\omega_0 = 0$) and rolls without slipping on a horizontal surface with uniform clockwise angular acceleration $\alpha = 2\text{ rad/s}^2$. Find the acceleration $\vec{a}_A$ of the topmost point $A$ at time $t$.

<details>
<summary>Show Answer & Explanation</summary>

At time $t$, $\vec{\alpha} = -2\hat{k}\text{ rad/s}^2$ and $\vec{\omega} = \vec{\omega}_0 + \vec{\alpha} t = -2t\hat{k}\text{ rad/s}$. For pure rolling, $\vec{a}_{CM} = \alpha R \hat{i} = 20\hat{i}\text{ cm/s}^2$. Using $\vec{a}_A = \vec{a}_{CM} + \vec{\alpha} \times \vec{CA} - \omega^2 \vec{CA}$ with $\vec{CA} = R\hat{j}$:

$$
\vec{a}_A = 2\alpha R \hat{i} - \omega^2 R \hat{j} = 40\hat{i} - 40t^2\hat{j}\text{ cm/s}^2
$$

</details>

