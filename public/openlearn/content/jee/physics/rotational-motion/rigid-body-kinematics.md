# Rigid Body Motion and Rotational Kinematics

## Introduction

Up to this point in mechanics, you have likely treated objects cars, blocks, or projectiles as **point masses**, where every part of the object moves along the exact same path at the same speed. In reality, however, doors swing on hinges, ceiling fans spin overhead, and bicycle wheels roll down the street while spinning around their axles. Treating a spinning wheel as a single point would completely miss the motion of its rim, spokes, and hub.

To describe real, extended objects accurately, we model them as **rigid bodies** systems of particles in which the distance between any two particles remains fixed, no matter what forces act on them. Understanding how a rigid body moves is the foundation for analyzing everything from gears and turbines to rolling spheres and swinging pendulums.

**Prerequisites:** Before starting this lesson, you should be comfortable with basic 1D kinematics (displacement, velocity, acceleration), Newton's laws of motion, vector resolution using $\sin\theta$ and $\cos\theta$, and the vector cross product ($\vec{A} \times \vec{B}$).

---

## Types of Motion of a Rigid Body

Even the most complex motion of a rigid body like a spinning football flying through the air can be broken down into simpler building blocks. Every motion of a rigid body falls into one of three categories:

```mermaid
flowchart TD
    A[Types of Motion of a Rigid Body] --> B[Pure Translational Motion]
    A --> C[Pure Rotational Motion]
    A --> D[Combined Translational and Rotational Motion]
```

### Pure Translational Motion

Imagine sliding a wooden block straight across a flat table without letting it twist or turn. Every corner and every speck of dust on that block moves the exact same distance in the exact same direction.

A rigid body is in **pure translational motion** if the displacement of every particle in the body is identical during any time interval. Consequently, at any instant, every particle has the exact same displacement $\vec{s}$, velocity $\vec{v}$, and acceleration $\vec{a}$:

$$
\vec{a}_1 = \vec{a}_2 = \vec{a}_3 = \dots = \vec{a}_n = \vec{a}
$$

$$
\vec{v}_1 = \vec{v}_2 = \vec{v}_3 = \dots = \vec{v}_n = \vec{v}
$$

Because all particles share the same $\vec{v}$ and $\vec{a}$, Newton's laws, linear momentum, and kinetic energy for the entire body of total mass $M = m_1 + m_2 + \dots + m_n$ simplify to single-particle forms:

$$
\vec{F}_{\text{ext}} = m_1\vec{a}_1 + m_2\vec{a}_2 + \dots + m_n\vec{a}_n = M\vec{a}
$$

$$
\vec{P} = m_1\vec{v}_1 + m_2\vec{v}_2 + \dots + m_n\vec{v}_n = M\vec{v}
$$

$$
KE = \frac{1}{2}m_1 v_1^2 + \frac{1}{2}m_2 v_2^2 + \dots + \frac{1}{2}m_n v_n^2 = \frac{1}{2}Mv^2
$$

### Pure Rotational Motion About a Fixed Axis

Now picture a ceiling fan spinning, a door swinging open on its hinges, or the hands of a wall clock sweeping around the dial. Points near the center barely move, while points at the outer tip travel in large circles.

![Rigid body rotating about a fixed axis with particles moving in circular paths at different radii](assets/pure-rotation-fixed-axis.webp)
*Figure: A rigid body rotating about a fixed axis: each particle travels in a circle centered on the axis with the same angular speed.*

In **pure rotational motion about a fixed axis**, every particle of the rigid body moves in a circular path whose center lies on a stationary line called the **axis of rotation**, and every particle sweeps through the same angle in a given time interval.

Because every particle has the same angular speed $\omega$, the linear speed of the $i$-th particle at perpendicular distance $r_i$ from the axis is proportional to $r_i$:

$$
v_1 = \omega r_1, \quad v_2 = \omega r_2, \quad \dots, \quad v_n = \omega r_n
$$

Summing the kinetic energies of all particles gives the total rotational kinetic energy:

$$
KE = \frac{1}{2}m_1 v_1^2 + \frac{1}{2}m_2 v_2^2 + \dots = \frac{1}{2}\left(m_1 r_1^2 + m_2 r_2^2 + \dots\right)\omega^2 = \frac{1}{2}I\omega^2
$$

where $I = m_1 r_1^2 + m_2 r_2^2 + \dots$ is the **moment of inertia** of the body about the axis of rotation.

*(Note: Sometimes the axis of rotation itself rotates for example, a table fan swinging side-to-side while its blades spin about the horizontal shaft, as the shaft itself rotates about a vertical axis.)*

### Combined Translational and Rotational Motion (CRTM)

Most real-world objects neither purely translate nor purely rotate they do both at once. The general motion of a rigid body can always be viewed as the sum of two independent motions: **translation of one chosen point** (most conveniently the center of mass) **plus pure rotation about that point**.

![Diagram showing rolling motion decomposed into pure translation plus pure rotation](assets/crtm-decomposition.webp)
*Figure: Combined translational and rotational motion decomposed into pure translation of the center of mass plus pure rotation about it.*

To build intuition, consider a ceiling fan inside a train:

- **Train moving, fan switched off:** An observer $A$ on the platform sees every point on the fan undergo the same displacement **pure translation**.
- **Train at rest, fan switched on:** Observer $A$ sees points on the fan's axis at rest while all other points revolve around it **pure rotation**.
- **Train moving, fan switched on:** Observer $A$ on the platform sees **combined translational and rotational motion (CRTM)**. Meanwhile, an observer $B$ sitting inside the train sees only pure rotation of the fan. Thus, the general motion seen by $A$ equals the pure rotation seen by $B$ plus the pure translation of $B$ relative to $A$.

Because all points on a rigid body share the same angular velocity $\vec{\omega}$ about any point on the body, if we know the velocity $\vec{v}_A$ of one point $A$ and the angular velocity $\vec{\omega}$, we can find the velocity $\vec{v}_B$ of any other point $B$. Since the distance $AB$ is fixed, the relative velocity $\vec{v}_{BA}$ must be perpendicular to $\vec{AB}$ with magnitude $v_{BA} = \omega r_{BA}$:

$$
\vec{v}_B = \vec{v}_A + \vec{v}_{BA} = \vec{v}_A + \vec{\omega} \times \vec{r}_{BA}
$$

---

## Rigid Body Velocity Constraint

If two particles $1$ and $2$ belong to the same rigid body and are separated by a fixed distance $L$, they can never move closer together or farther apart. That single geometric fact creates a strict rule connecting their velocities.

Suppose particle $1$ has velocity $v_1$ at an angle $\theta_1$ to the line joining $1$ and $2$, and particle $2$ has velocity $v_2$ at an angle $\theta_2$ to the same line (measured in the same forward sense along the line).

### Step 1: Zero Velocity Along the Line Joining the Particles

Resolving each velocity along the line joining $1$ and $2$, the components along the line are $v_1 \cos\theta_1$ and $v_2 \cos\theta_2$. For the distance $L$ to remain constant, the velocity of approach or separation must be zero:

$$
v_1 \cos\theta_1 = v_2 \cos\theta_2
$$

### Step 2: Relative Velocity Perpendicular to the Line

Resolving each velocity perpendicular to the line joining $1$ and $2$ gives $v_1 \sin\theta_1$ and $v_2 \sin\theta_2$. When these perpendicular components point in opposite directions (for example, one upward and one downward), they add up to give the relative perpendicular speed $(v_\perp)_{\text{rel}}$:

$$
(v_\perp)_{\text{rel}} = v_1 \sin\theta_1 + v_2 \sin\theta_2
$$

To an observer fixed at particle $1$, particle $2$ appears to move in a circle of radius $L$. Therefore, the angular velocity $\omega$ of the rigid body is:

$$
\omega = \frac{(v_\perp)_{\text{rel}}}{L} = \frac{v_1 \sin\theta_1 + v_2 \sin\theta_2}{L}
$$

*(If the perpendicular components point in the same direction, take their difference $|v_{2\perp} - v_{1\perp}|/L$.)*

A key consequence of rigidity is that **with respect to any point on a rigid body, the angular velocity of all other points on the body is the same**. If three points $A, B, C$ form a rigid triangle, then during any motion the sides $AB$, $BC$, and $CA$ all rotate through the same angle $\theta$ at the same rate $\omega$.

---

## Rotational Kinematics

Just as linear kinematics uses position, velocity, and acceleration to describe motion along a line, rotational kinematics uses their angular counterparts to describe rotation about an axis.

### Angular Displacement ($\theta$)

When a particle moves along a curved path, the angle subtended by its position vector about a fixed point is its **angular displacement** $\theta$.

- **SI Unit:** radian ($\text{rad}$)
- **Dimensions:** $[M^0 L^0 T^0]$ (dimensionless)
- **Vector vs. Scalar:** An **infinitesimally small angular displacement** $d\vec{\theta}$ behaves as a vector (obeying vector addition), whereas a **large angular displacement** $\theta$ is a scalar (finite rotations in 3D do not commute).

### Angular Velocity ($\omega$)

**Angular velocity** is the rate of change of angular displacement with time.

![3D diagram showing angular velocity axial vector, radius vector, and tangential linear velocity](assets/angular-velocity-vector.webp)
*Figure: Relationship between the axial angular velocity vector, radius vector, and tangential linear velocity.*

- **Average angular velocity** over interval $\Delta t = t_2 - t_1$:

$$
\omega_{\text{avg}} = \frac{\Delta\theta}{\Delta t} = \frac{\theta_2 - \theta_1}{t_2 - t_1}
$$

- **Instantaneous angular velocity:**

$$
\omega = \lim_{\Delta t \to 0} \frac{\Delta\theta}{\Delta t} = \frac{d\theta}{dt}
$$

- **SI Unit:** $\text{rad/s}$
- **Dimensions:** $[M^0 L^0 T^{-1}]$ (same as frequency)
- **Direction:** Instantaneous angular velocity $\vec{\omega}$ is an **axial vector** perpendicular to the plane of rotation, given by the **right-hand screw rule**. By convention, $\omega$ is positive for anticlockwise rotation (increasing $\theta$) and negative for clockwise rotation (decreasing $\theta$). Its magnitude is called the **angular speed**.

For a particle moving in a circle of radius $r$ with frequency $n$ and time period $T$:

$$
\vec{v} = \vec{\omega} \times \vec{r}
$$

$$
\omega = 2\pi n = \frac{2\pi}{T}
$$

### Angular Acceleration ($\alpha$)

**Angular acceleration** is the rate of change of angular velocity with time.

- **Average angular acceleration:**

$$
\alpha_{\text{avg}} = \frac{\omega_2 - \omega_1}{t_2 - t_1}
$$

- **Instantaneous angular acceleration:**

$$
\alpha = \frac{d\omega}{dt}
$$

- **SI Unit:** $\text{rad/s}^2$
- **Dimensions:** $[M^0 L^0 T^{-2}]$
- **Direction:** $\vec{\alpha}$ is a vector pointing along the change in $\vec{\omega}$.

When a particle rotates with angular velocity $\vec{\omega}$ and angular acceleration $\vec{\alpha}$ at position vector $\vec{r}$ from the center, its linear acceleration $\vec{a}$ has two perpendicular components:

- **Tangential acceleration** $\vec{a}_t$ (changes the speed):

$$
\vec{a}_t = \vec{\alpha} \times \vec{r}
$$

- **Radial (centripetal) acceleration** $\vec{a}_r$ (changes the direction of $\vec{v}$, directed along the radius):

$$
\vec{a}_r = \vec{\omega} \times \vec{v}
$$

- **Total linear acceleration:**

$$
\vec{a} = \vec{a}_t + \vec{a}_r = \vec{\alpha} \times \vec{r} + \vec{\omega} \times \vec{v}
$$

---

## Linear Motion vs. Rotational Motion Equations

Because the definitions $\omega = d\theta/dt$ and $\alpha = d\omega/dt$ mirror $v = ds/dt$ and $a = dv/dt$, every equation of linear kinematics has an exact rotational twin.

| Acceleration Regime | Linear Motion | Rotational Motion |
| :--- | :--- | :--- |
| **Zero Acceleration** ($a = 0$, $\alpha = 0$) | $v = \text{constant}$, $s = vt$ | $\omega = \text{constant}$, $\theta = \omega t$ |
| **Constant Acceleration** (Average velocity) | $s = \left(\frac{u + v}{2}\right)t$ | $\theta = \left(\frac{\omega_0 + \omega}{2}\right)t$ |
| **Constant Acceleration** (Definition) | $a = \frac{v - u}{t}$ | $\alpha = \frac{\omega - \omega_0}{t}$ |
| **Constant Acceleration** (Velocity-time) | $v = u + at$ | $\omega = \omega_0 + \alpha t$ |
| **Constant Acceleration** (Displacement-time) | $s = ut + \frac{1}{2}at^2$ | $\theta = \omega_0 t + \frac{1}{2}\alpha t^2$ |
| **Constant Acceleration** (Velocity-displacement) | $v^2 = u^2 + 2as$ | $\omega^2 = \omega_0^2 + 2\alpha\theta$ |
| **Constant Acceleration** ($n$-th second) | $S_{n\text{th}} = u + \frac{a}{2}(2n - 1)$ | $\theta_{n\text{th}} = \omega_0 + \frac{\alpha}{2}(2n - 1)$ |
| **Variable Acceleration** (Calculus forms) | $v = \frac{ds}{dt}$, $a = \frac{dv}{dt} = \frac{d^2 s}{dt^2} = v\frac{dv}{ds}$ | $\omega = \frac{d\theta}{dt}$, $\alpha = \frac{d\omega}{dt} = \frac{d^2\theta}{dt^2} = \omega\frac{d\omega}{d\theta}$ |

---

## Gravitational Potential Energy of a Rigid Body

How do we find the gravitational potential energy of an extended rigid body whose particles sit at different heights $h_1, h_2, h_3, \dots$ above a reference level? We sum the potential energies of all individual particles:

$$
U = m_1 g h_1 + m_2 g h_2 + m_3 g h_3 + \dots = (m_1 h_1 + m_2 h_2 + m_3 h_3 + \dots)g
$$

Multiply and divide by the total mass $m_t = m_1 + m_2 + m_3 + \dots$:

$$
U = m_t \left(\frac{m_1 h_1 + m_2 h_2 + m_3 h_3 + \dots}{m_1 + m_2 + m_3 + \dots}\right) g
$$

The fraction inside the parentheses is the height of the center of mass, $h_{\text{cm}}$. Thus, the gravitational potential energy of a rigid body is:

$$
U = m_t g h_{\text{cm}}
$$

---

## Progressive Worked Examples

### Example 1: Two-Particle Velocity Relation on a Rigid Body

For a rigid body system of length $L = 2\text{ m}$, particle $1$ moves with speed $v_1 = 10\text{ m/s}$ at an angle $\theta_1 = 37^\circ$ above the line joining particles $1$ and $2$, while particle $2$ moves with speed $v_2$ at an angle $\theta_2 = 60^\circ$ below the extended line. Find:
1. The relation between $v_1, v_2, \theta_1, \theta_2$ and the value of $v_2$.
2. The angular velocity $\omega$ of the rod.

**Idea / Strategy:** Because the body is rigid, the distance $L$ between particles $1$ and $2$ cannot change, so their velocity components along the line joining them must be equal. The perpendicular components point in opposite directions and combine to produce rotation about the line.

**Step 1: Equate velocity components along the rod**

$$
v_1 \cos\theta_1 = v_2 \cos\theta_2
$$

Substitute $v_1 = 10\text{ m/s}$, $\cos 37^\circ = \frac{4}{5}$, and $\cos 60^\circ = \frac{1}{2}$:

$$
10 \times \frac{4}{5} = v_2 \times \frac{1}{2} \implies 8 = \frac{v_2}{2} \implies v_2 = 16\text{ m/s}
$$

**Step 2: Find the angular velocity $\omega$**

The perpendicular components are $v_1\sin\theta_1$ (upward) and $v_2\sin\theta_2$ (downward), so they add up to rotate the rod clockwise:

$$
\omega = \frac{(v_\perp)_{\text{rel}}}{L} = \frac{v_1\sin\theta_1 + v_2\sin\theta_2}{L}
$$

Substitute $v_1 = 10\text{ m/s}$, $\sin 37^\circ = \frac{3}{5}$, $v_2 = 16\text{ m/s}$, $\sin 60^\circ = \frac{\sqrt{3}}{2}$, and $L = 2\text{ m}$:

$$
\omega = \frac{10\left(\frac{3}{5}\right) + 16\left(\frac{\sqrt{3}}{2}\right)}{2} = \frac{6 + 8\sqrt{3}}{2} = (3 + 4\sqrt{3})\text{ rad/s (clockwise)}
$$

---

### Example 2: Instantaneous Angular Velocity from Variable Displacement

If the angular displacement of a particle moving on a curved path is given by $\theta = 1.5t + 2t^2$ (where $t$ is in seconds), find the angular velocity at $t = 2\text{ s}$ (in $\text{rad/s}$).

**Idea / Strategy:** Here $\theta$ is a quadratic function of time, so $\alpha$ is constant, or even more directly, we can differentiate $\theta(t)$ with respect to $t$ to get $\omega(t)$.

**Step 1: Differentiate $\theta$ with respect to $t$**

$$
\omega = \frac{d\theta}{dt} = \frac{d}{dt}(1.5t + 2t^2) = 1.5 + 4t
$$

**Step 2: Evaluate at $t = 2\text{ s}$**

$$
\omega(2) = 1.5 + 4(2) = 1.5 + 8 = 9.5\text{ rad/s}
$$

---

### Example 3: Motor Revolutions Before Stopping

The motor of an engine is rotating about its axis with an angular velocity of $120\text{ rev/min}$. It comes to rest in $10\text{ s}$ after the engine is switched off. Assuming uniform angular deceleration, find the number of revolutions made by the motor before coming to rest.

**Idea / Strategy:** Convert the initial angular velocity from $\text{rev/min}$ to $\text{rad/s}$, use $\omega = \omega_0 + \alpha t$ to find the constant angular deceleration $\alpha$, compute the total angle $\theta$ turned, and divide by $2\pi$ to get the number of revolutions.

**Step 1: Convert given quantities to SI units**

$$
\omega_0 = 120\text{ rev/min} = \frac{120 \times 2\pi}{60}\text{ rad/s} = 4\pi\text{ rad/s}
$$

$$
\omega = 0, \quad t = 10\text{ s}
$$

**Step 2: Find the uniform angular acceleration $\alpha$**

Using $\omega = \omega_0 + \alpha t$:

$$
0 = 4\pi + \alpha(10) \implies \alpha = -\frac{4\pi}{10}\text{ rad/s}^2
$$

**Step 3: Find the angular displacement $\theta$ and number of revolutions**

Using $\theta = \omega_0 t + \frac{1}{2}\alpha t^2$:

$$
\theta = (4\pi)(10) + \frac{1}{2}\left(-\frac{4\pi}{10}\right)(10)^2 = 40\pi - 20\pi = 20\pi\text{ rad}
$$

Since each revolution corresponds to $2\pi\text{ rad}$:

$$
\text{Number of revolutions} = \frac{\theta}{2\pi} = \frac{20\pi}{2\pi} = 10\text{ revolutions}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Pure Translation | $\vec{F}_{\text{ext}} = M\vec{a}$, $\vec{P} = M\vec{v}$, $KE = \frac{1}{2}Mv^2$ | All particles share the same $\vec{v}$ and $\vec{a}$ |
| Rigid Body Constraint | $v_1\cos\theta_1 = v_2\cos\theta_2$, $\omega = \frac{(v_\perp)_{\text{rel}}}{L}$ | Distance $L$ between particles stays fixed ($\text{rad/s}$) |
| Angular Velocity | $\omega = \frac{d\theta}{dt} = 2\pi n = \frac{2\pi}{T}$, $\vec{v} = \vec{\omega}\times\vec{r}$ | Axial vector; SI unit: $\text{rad/s}$ |
| Angular Acceleration | $\alpha = \frac{d\omega}{dt}$, $\vec{a}_t = \vec{\alpha}\times\vec{r}$, $\vec{a}_r = \vec{\omega}\times\vec{v}$ | Total $\vec{a} = \vec{a}_t + \vec{a}_r$; SI unit: $\text{rad/s}^2$ |
| Constant-$\alpha$ Kinematics | $\omega = \omega_0 + \alpha t$, $\theta = \omega_0 t + \frac{1}{2}\alpha t^2$, $\omega^2 = \omega_0^2 + 2\alpha\theta$ | Valid only when $\alpha$ is constant |
| Gravitational P.E. | $U = m_t g h_{\text{cm}}$ | $m_t$ is total mass, $h_{\text{cm}}$ is COM height ($\text{J}$) |

---

## Common Mistakes and JEE Traps

1. **Treating large angular displacement $\theta$ as a vector:**
   - **Wrong:** Adding two finite $90^\circ$ rotations about different axes as vectors.
   - **Right:** Only an *infinitesimally small* angular displacement $d\vec{\theta}$ is a vector; large angular displacement $\theta$ is a scalar.

2. **Using constant-$\alpha$ equations when $\alpha$ varies with time or angle:**
   - **Wrong:** Applying $\omega = \omega_0 + \alpha t$ or $\theta = \omega_0 t + \frac{1}{2}\alpha t^2$ when $\alpha = 3t$ or $\theta = 1.5t + 2t^2$ without checking if $\alpha$ is constant.
   - **Right:** Whenever acceleration is non-constant, always use calculus: $\omega = \frac{d\theta}{dt}$ and $\alpha = \frac{d\omega}{dt} = \omega\frac{d\omega}{d\theta}$.

3. **Mixing up $\text{rev/min}$ (rpm) and $\text{rad/s}$:**
   - **Wrong:** Plugging $120\text{ rev/min}$ directly as $\omega_0 = 120$ into $\omega = \omega_0 + \alpha t$ while $t$ is in seconds.
   - **Right:** Convert revolutions to radians ($1\text{ rev} = 2\pi\text{ rad}$) and minutes to seconds ($1\text{ min} = 60\text{ s}$), so $120\text{ rev/min} = 4\pi\text{ rad/s}$.

4. **Forgetting to include both tangential and radial acceleration:**
   - **Wrong:** Writing the magnitude of linear acceleration of a rotating particle as just $a = \alpha r$.
   - **Right:** Total linear acceleration is $\vec{a} = \vec{a}_t + \vec{a}_r = \vec{\alpha} \times \vec{r} + \vec{\omega} \times \vec{v}$, so its magnitude is $\sqrt{a_t^2 + a_r^2}$.

---

## Quick Check (Try It Yourself)

**Question 1:** A ceiling fan is mounted inside a train moving at constant velocity along a straight track. If the fan is switched on, how is the motion of the fan classified by (a) a passenger sitting inside the train, and (b) an observer standing on the platform?

<details>
<summary>Show Answer & Explanation</summary>

(a) To a passenger inside the train, the fan's axis is at rest, so the fan performs **pure rotational motion** about its fixed axis.

(b) To an observer on the platform, the fan both translates with the train and rotates about its axis, so it performs **combined translational and rotational motion (CRTM)**.

</details>

**Question 2:** Two particles $A$ and $B$ on a rigid rod have speeds $v_A = 12\text{ m/s}$ and $v_B$ making angles $\theta_1 = 37^\circ$ and $\theta_2 = 53^\circ$, respectively, with the line joining $A$ and $B$ (measured in the same sense along the rod). Find $v_B$.

<details>
<summary>Show Answer & Explanation</summary>

Using the rigid body velocity constraint along the rod, $v_A\cos\theta_1 = v_B\cos\theta_2$:

$$12\cos 37^\circ = v_B\cos 53^\circ$$

$$12\left(\frac{4}{5}\right) = v_B\left(\frac{3}{5}\right) \implies v_B = 16\text{ m/s}$$

</details>

**Question 3:** A disc starts from rest and rotates about its fixed axis with a uniform angular acceleration of $2.0\text{ rad/s}^2$. How many revolutions does it make in the first $10\text{ s}$?

<details>
<summary>Show Answer & Explanation</summary>

Using $\theta = \omega_0 t + \frac{1}{2}\alpha t^2$ with $\omega_0 = 0$, $\alpha = 2.0\text{ rad/s}^2$, and $t = 10\text{ s}$:

$$\theta = 0 + \frac{1}{2}(2.0)(10)^2 = 100\text{ rad}$$

Number of revolutions:

$$n = \frac{\theta}{2\pi} = \frac{100}{2\pi} \approx 16\text{ revolutions}$$

</details>

