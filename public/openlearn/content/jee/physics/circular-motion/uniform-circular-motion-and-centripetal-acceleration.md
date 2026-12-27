## Introduction

Every time a car rounds a curved highway, a satellite orbits Earth, or a ceiling fan blade spins at a steady rate, an object is following a circular path. Even when the object's speedometer reads a constant number, its motion is fundamentally different from moving in a straight line: its **direction of travel is continuously changing**. Understanding how speed, angular rotation, and direction-changing acceleration fit together is the foundation for analyzing everything from banked roads to planetary orbits.

Think of swinging a stone tied to a string in a horizontal circle above your head at a steady pace. If you let go of the string, the stone flies off along a straight tangent line. To keep it curving around the circle, your hand must continuously pull inward toward the centre. That inward pull produces **centripetal acceleration**, which bends the velocity vector without changing the stone's speed.

Before diving into this lesson, you should be comfortable with basic vectors (cross products and vector subtraction), radian measure for angles, and the definitions of angular position ($\theta$) and angular velocity ($\omega$).

---

## Relating Linear Velocity and Angular Velocity

When a particle moves along a circle of radius $r$, we can describe how fast it moves in two ways: by its **linear velocity** $\vec{v}$ (how fast it covers distance along the rim in $\text{m/s}$) and by its **angular velocity** $\vec{\omega}$ (how fast the radius sweeps out an angle in $\text{rad/s}$). Because both describe the exact same motion, they must be directly linked.

### Vector Form of the Velocity Relation

In three-dimensional space, the angular velocity vector $\vec{\omega}$ points along the axis of rotation (perpendicular to the plane of the circle, following the right-hand thumb rule), while the position vector $\vec{r}$ points from the centre of the circle to the particle. Taking the cross product of $\vec{\omega}$ and $\vec{r}$ gives a vector that is perpendicular to both pointing directly along the tangent to the circle in the direction of motion:

![Diagram showing angular velocity vector along the axis of rotation, radial position vector, and tangential linear velocity vector on a circular path](assets/angular-velocity-vector.webp)
*Figure: Three-dimensional vector diagram illustrating how the angular velocity vector along the rotation axis and the radial position vector determine the tangential linear velocity around the circular trajectory.*

$$
\vec{v} = \vec{\omega} \times \vec{r}
$$

Here, $\vec{v}$ is the linear velocity of the particle, $\vec{\omega}$ is the angular velocity about the centre of the circular motion, and $\vec{r}$ is the position vector of the particle with respect to the centre.

### Scalar Derivation from Arc Length

Because the axis of rotation is perpendicular to the plane of the circle, $\vec{\omega} \perp \vec{r}$, so the angle between $\vec{\omega}$ and $\vec{r}$ is $90^\circ$. We can also see the scalar relationship directly from geometry.

Consider a particle moving along a circle of radius $r$ through a small angular displacement $\Delta\theta$ in a time interval $\Delta t$. By the definition of radian measure, the angle $\Delta\theta$ equals the arc length $\Delta s$ divided by the radius $r$:

$$
\Delta\theta = \frac{\Delta s}{r} \implies \Delta s = r \Delta\theta
$$

Dividing both sides by the elapsed time $\Delta t$ gives the average speed over that interval:

$$
\frac{\Delta s}{\Delta t} = r \frac{\Delta\theta}{\Delta t}
$$

Taking the limit as $\Delta t \to 0$ converts the ratios into instantaneous rates of change:

$$
\frac{ds}{dt} = r \frac{d\theta}{dt} \implies v = \omega r
$$

This simple relation $v = \omega r$ holds for any circular motion: at a fixed angular speed $\omega$, points farther from the centre move linearly faster.

---

## Uniform Circular Motion (UCM)

If a particle moves along a circular path with **constant speed**, its motion is called **Uniform Circular Motion (UCM)**. Since the speed $v = \omega r$ and radius $r$ are constant, the angular speed $\omega$ is also constant, meaning the angular acceleration $\alpha = 0$.

![Vector diagram of uniform circular motion showing tangential velocity, inward centripetal acceleration, and angular velocity](assets/uniform-circular-motion.webp)
*Figure: Uniform circular motion diagram showing the tangential velocity vector perpendicular to the inward-pointing centripetal acceleration vector along with the angular velocity.*

Wait if the speed is constant, does that mean the acceleration is zero? **No.** Acceleration is the rate of change of **velocity** ($\vec{v}$), which is a vector having both magnitude (speed) and direction. In UCM, the magnitude of $\vec{v}$ stays constant, but its direction rotates continuously around the circle. Whenever velocity changes in any way even in direction alone there must be a non-zero acceleration.

---

## Derivation of Centripetal Acceleration

To find the exact magnitude of this direction-changing acceleration, we track how much the velocity vector changes over a small angle $\theta$ and divide by the time taken.

### Step 1: Magnitude of the Change in Velocity

Suppose a particle in UCM moves from point $A$ to point $B$ on a circle of radius $r$, sweeping out an angle $\theta$ at the centre. Its speed is constant, so $|\vec{v}_A| = |\vec{v}_B| = v$. Because the velocity is always tangent to the circle (perpendicular to the radius), rotating the radius by angle $\theta$ also rotates the velocity vector by angle $\theta$.

![Geometric diagram comparing the circular path position triangle with the velocity vector subtraction triangle for centripetal acceleration](assets/centripetal-acceleration-derivation.webp)
*Figure: Geometric derivation diagram pairing the circular path of a particle with the vector subtraction triangle of its tangential velocities to show how the change in velocity points inward.*

The change in velocity is the vector difference:

$$
\Delta\vec{v} = \vec{v}_B - \vec{v}_A
$$

Since $\vec{v}_B - \vec{v}_A = \vec{v}_B + (-\vec{v}_A)$ and the angle between $\vec{v}_B$ and $\vec{v}_A$ is $\theta$, the angle between $\vec{v}_B$ and $-\vec{v}_A$ is $\pi - \theta$. Using the law of cosines for vector addition:

$$
|\Delta\vec{v}| = |\vec{v}_B - \vec{v}_A| = \sqrt{v_A^2 + v_B^2 + 2 v_A v_B \cos(\pi - \theta)}
$$

Substituting $v_A = v_B = v$ and using $\cos(\pi - \theta) = -\cos\theta$:

$$
|\Delta\vec{v}| = \sqrt{v^2 + v^2 - 2v^2\cos\theta} = \sqrt{2v^2(1 - \cos\theta)}
$$

Using the trigonometric half-angle identity $1 - \cos\theta = 2\sin^2\left(\frac{\theta}{2}\right)$:

$$
|\Delta\vec{v}| = \sqrt{4v^2 \sin^2\left(\frac{\theta}{2}\right)} = 2v\sin\left(\frac{\theta}{2}\right)
$$

### Step 2: Time Interval and Average Acceleration

Between $A$ and $B$, the particle travels an arc distance $r\theta$ at constant speed $v$. Therefore, the time taken is:

$$
\Delta t = \frac{r\theta}{v}
$$

Dividing $|\Delta\vec{v}|$ by $\Delta t$ gives the magnitude of the average acceleration:

$$
|\vec{a}_{\text{avg}}| = \frac{|\Delta\vec{v}|}{\Delta t} = \frac{2v\sin(\theta/2)}{r\theta / v} = \frac{v^2}{r} \frac{\sin(\theta/2)}{\theta/2}
$$

### Step 3: Taking the Instantaneous Limit

To find the instantaneous acceleration, we let $\Delta t \to 0$. As $\Delta t \to 0$, the angle $\theta$ becomes very small, so $\sin(\theta/2) \approx \theta/2$ (that is, $\frac{\sin(\theta/2)}{\theta/2} \to 1$). Therefore:

$$
a_c = \lim_{\Delta t \to 0} \left|\frac{\Delta\vec{v}}{\Delta t}\right| = \left|\frac{d\vec{v}}{dt}\right| = \frac{v^2}{r}
$$

Substituting $v = \omega r$ gives the equivalent angular form:

$$
a_c = \frac{(\omega r)^2}{r} = \omega^2 r
$$

Note that although we derived $a_c = \frac{v^2}{r}$ assuming constant speed, the exact same formula gives the radial (normal) component of acceleration at any instant even when the speed is variable.

---

## Key Properties of Centripetal (Normal) Acceleration

Centripetal acceleration, also called **normal acceleration** ($a_N$) or radial acceleration, has three defining characteristics in UCM:

1. **Origin:** It arises purely from the **change in direction** of the velocity vector, not from a change in speed.
2. **Direction:** $a_c$ is always directed **towards the centre** of the circle, which means it is always **perpendicular** ($\perp$) to the instantaneous velocity $\vec{v}$. Because it always points towards the centre, it is called *centripetal*.
3. **Magnitude vs. Direction in UCM:** During Uniform Circular Motion, the **magnitude** of $a_c$ ($\frac{v^2}{r}$ or $\omega^2 r$) remains **constant**, while its **direction continuously changes** so that it always points inward toward the centre as the particle moves around the circle.

---

## Worked Examples

### Example 1: Relative Velocity on Concentric Circles

Two particles $A$ and $B$ move in the same sense on concentric circles of radii $r_A = 2\text{ m}$ and $r_B = 4\text{ m}$ with constant angular velocities $\omega_A = 10\text{ rad/s}$ and $\omega_B = 5\text{ rad/s}$, respectively. At $t = 0$, both particles start along the same radial line. Find the magnitude of the relative velocity of $B$ with respect to $A$ after $t = \frac{\pi}{5}\text{ s}$.

**Idea / Strategy:** First find each particle's constant linear speed using $v = \omega r$. Next, find the angular displacement $\theta = \omega t$ of each particle after $\frac{\pi}{5}\text{ s}$ to determine the directions of their velocity vectors, and then subtract the vectors.

1. **Find the linear speeds of $A$ and $B$:**

$$
v_A = r_A \omega_A = 2 \times 10 = 20\text{ m/s}
$$

$$
v_B = r_B \omega_B = 4 \times 5 = 20\text{ m/s}
$$

2. **Find the angular displacements after $t = \frac{\pi}{5}\text{ s}$:**

$$
\theta_A = \omega_A t = 10 \times \frac{\pi}{5} = 2\pi\text{ rad}
$$

$$
\theta_B = \omega_B t = 5 \times \frac{\pi}{5} = \pi\text{ rad}
$$

3. **Determine the directions of $\vec{v}_A$ and $\vec{v}_B$:**
   - Particle $A$ completes $2\pi\text{ rad}$ (one full revolution), so it returns to its starting position and its velocity $\vec{v}_A$ points in the original direction (say, $+y$).
   - Particle $B$ completes $\pi\text{ rad}$ (half a revolution), so it is on the diametrically opposite side of its circle and its velocity $\vec{v}_B$ points in the opposite direction ($-y$).

4. **Compute the relative velocity of $B$ with respect to $A$:**

Since $\vec{v}_A$ and $\vec{v}_B$ are anti-parallel (opposite in direction), the magnitude of $\vec{v}_{B/A} = \vec{v}_B - \vec{v}_A$ is:

$$
|\vec{v}_{B/A}| = v_B + v_A = 20 + 20 = 40\text{ m/s}
$$

---

### Example 2: Centripetal Acceleration on a Rotating Disc

A flat disc rotates about its central axis at a constant angular velocity $\omega = 5\text{ rad/s}$. Point $A$ is located at a distance $r_A = 1\text{ m}$ from the axis, and point $B$ is located at $r_B = 2\text{ m}$ from the axis. Find the centripetal acceleration of points $A$ and $B$.

**Idea / Strategy:** All points on a rigid rotating disc share the same angular velocity $\omega$. Because $\omega$ is given directly, use $a_c = \omega^2 r$ for each point rather than converting to linear speed first.

1. **Centripetal acceleration of point $A$ ($r_A = 1\text{ m}$):**

$$
(a_c)_A = \omega^2 r_A = 5^2 \times 1 = 25\text{ m/s}^2
$$

2. **Centripetal acceleration of point $B$ ($r_B = 2\text{ m}$):**

$$
(a_c)_B = \omega^2 r_B = 5^2 \times 2 = 50\text{ m/s}^2
$$

Notice that doubling the distance from the centre doubles the centripetal acceleration when $\omega$ is constant.

---

## Quick Formula Summary

The table below collects the core kinematic relationships for Uniform Circular Motion.

| Quantity | Formula | Meaning/Units |
| :--- | :--- | :--- |
| Linear velocity (vector) | $\vec{v} = \vec{\omega} \times \vec{r}$ | Tangential velocity vector; SI unit: $\text{m/s}$ |
| Linear speed (scalar) | $v = \omega r$ | Speed along the circle ($\vec{\omega} \perp \vec{r}$); SI unit: $\text{m/s}$ |
| Magnitude of velocity change | $|\Delta\vec{v}| = 2v\sin(\theta/2)$ | Magnitude of $\vec{v}_B - \vec{v}_A$ over angle $\theta$; SI unit: $\text{m/s}$ |
| Centripetal acceleration (via $v$) | $a_c = \frac{v^2}{r}$ | Inward radial acceleration; SI unit: $\text{m/s}^2$ |
| Centripetal acceleration (via $\omega$) | $a_c = \omega^2 r$ | Inward radial acceleration for angular speed $\omega$; SI unit: $\text{m/s}^2$ |

---

## Common Mistakes and JEE Traps

1. **Trap: Thinking acceleration is zero in Uniform Circular Motion**
   - **Wrong:** "Speed is constant in UCM, so acceleration is zero."
   - **Right:** Velocity is a vector. Even though speed (magnitude) is constant, the direction of $\vec{v}$ changes continuously, producing a non-zero centripetal acceleration $a_c = \frac{v^2}{r}$ directed toward the centre.

2. **Trap: Treating centripetal acceleration as a constant vector in UCM**
   - **Wrong:** "In UCM, $\vec{a}_c$ is constant because $\frac{v^2}{r}$ does not change."
   - **Right:** Only the **magnitude** of $\vec{a}_c$ is constant. Its **direction** changes continuously because it always points toward the centre of the circle.

3. **Trap: Using the wrong formula when comparing points on a rigid rotating body**
   - **Wrong:** "Since $a_c = \frac{v^2}{r}$, a point farther from the centre has smaller centripetal acceleration."
   - **Right:** On a rigid body, $\omega$ is the same for all points, not $v$. Using $a_c = \omega^2 r$ shows that $a_c$ is **directly proportional** to $r$, so points farther from the axis have larger centripetal acceleration.

---

## Quick Check (Try It Yourself)

1. A particle moves in a circle of radius $10\text{ cm}$ with uniform speed, completing one full circle in $4\text{ s}$. Find the magnitude of its centripetal acceleration.

<details>
<summary>Show Answer & Explanation</summary>

First find the uniform linear speed $v$:

$$
v = \frac{2\pi r}{t} = \frac{2\pi \times 10\text{ cm}}{4\text{ s}} = 5\pi\text{ cm/s}
$$

Now calculate the centripetal acceleration:

$$
a_c = \frac{v^2}{r} = \frac{(5\pi\text{ cm/s})^2}{10\text{ cm}} = 2.5\pi^2\text{ cm/s}^2
$$

</details>

2. A particle moves in a circle of radius $r$ at constant speed $v$. What is the magnitude of the change in its velocity vector $|\Delta\vec{v}|$ when it turns through an angle $\theta = 60^\circ$?

<details>
<summary>Show Answer & Explanation</summary>

Using the velocity-change formula for UCM:

$$
|\Delta\vec{v}| = 2v\sin\left(\frac{\theta}{2}\right) = 2v\sin(30^\circ) = 2v \times \frac{1}{2} = v
$$

</details>

3. Two points $P$ and $Q$ lie on a rotating wheel at distances $r_P = 0.5\text{ m}$ and $r_Q = 1.5\text{ m}$ from the axis. If the wheel rotates at a constant angular speed $\omega$, what is the ratio of their centripetal accelerations $\frac{(a_c)_P}{(a_c)_Q}$?

<details>
<summary>Show Answer & Explanation</summary>

Both points on the wheel have the same angular speed $\omega$. Using $a_c = \omega^2 r$:

$$
\frac{(a_c)_P}{(a_c)_Q} = \frac{\omega^2 r_P}{\omega^2 r_Q} = \frac{r_P}{r_Q} = \frac{0.5}{1.5} = \frac{1}{3}
$$

</details>

