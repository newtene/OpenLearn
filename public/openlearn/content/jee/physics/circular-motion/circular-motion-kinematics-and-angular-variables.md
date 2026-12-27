## Introduction

Whether you are watching the blades of a ceiling fan spin, riding a Ferris wheel, or standing on Earth as it rotates on its axis, you are witnessing **circular motion**. In linear motion, we track how far an object moves in a straight line using position $x$, velocity $v$, and acceleration $a$. When an object moves in a circle, however, tracking its straight-line coordinates $(x, y)$ at every instant becomes clumsy because both coordinates keep changing continuously even when the object is simply spinning at a steady pace.

Think of the hands on an analog clock. The tip of the second hand travels along a circle, constantly changing its $(x, y)$ coordinates, yet its motion is effortlessly described by just one number: the angle it has turned through. By switching from linear variables to **angular variables**, we unlock a clean, unified language to describe any rotation.

**Prerequisites:** A basic familiarity with one-dimensional kinematics ($v = u + at$, $s = ut + \frac{1}{2}at^2$, $v^2 = u^2 + 2as$), elementary trigonometry, and basic differentiation and integration.

---

## Defining Circular Motion

Imagine tying a stone to a string and whirling it around in a flat plane. No matter where the stone is along its path, the taut string keeps it at a fixed distance from your hand.

When a particle moves in a plane such that its distance from a fixed (or moving) point remains constant, its motion is known as **circular motion** with respect to that point.
- The fixed (or moving) point is called the **centre** ($O$) of the circular path.
- The constant distance of the particle from the centre is called the **radius** ($r$) of the circle.

Because the particle stays in a single plane, circular motion is a **two-dimensional motion** (motion in a plane).

---

## Variables of Circular Motion

Just as linear motion is described by position, displacement, velocity, and acceleration, circular motion is described by four analogous angular variables.

### 1. Angular Position ($\theta$)

To specify where a particle $P$ is on a circle at any instant, we cannot just state a single number without agreeing on where we start measuring. We need two things:
1. An **origin** ($O$, usually the centre of the circle).
2. A **reference line** (such as the positive $X$-axis, $OX$).

![Circle arc angle](assets/circle-arc-angle.webp)
*Figure: Circle arc angle*

The angle $\theta$ made by the position vector $\vec{OP}$ with the reference line $OX$ is called the **angular position** of the particle $P$ at that instant.

Clearly, angular position depends on the choice of both the **origin** and the **reference line**. If you choose a different origin or a different starting line, the numerical value of $\theta$ changes.

### 2. Angular Displacement ($\Delta\theta$)

Suppose the particle moves along the circle from position $P$ (at angle $\theta$) to a new position $P'$ in a time interval $\Delta t$. The angle through which the position vector of the moving particle rotates in a given time interval is called its **angular displacement** ($\Delta\theta$).

![Right hand grip rule](assets/right-hand-grip-rule.webp)
*Figure: Right hand grip rule*

Unlike angular position, angular displacement depends on the **origin**, but it **does not depend on the reference line**, because shifting the reference line shifts both the initial and final angles by the exact same amount.

#### Units and Dimensions of Angular Displacement

Angular displacement is a **dimensionless quantity** (it is a ratio of arc length to radius). Its **SI unit** is the **radian ($\text{rad}$)**. Other common units are the **degree ($^\circ$)** and the **revolution ($\text{rev}$)**, related by:

$$
2\pi\text{ rad} = 360^\circ = 1\text{ rev}
$$

#### Is Angular Displacement a Scalar or a Vector?

This is a classic conceptual distinction:
- **Infinitesimally small angular displacement ($d\vec{\theta}$)** is a **vector quantity**, because the addition of infinitesimally small angular displacements is commutative:

$$
d\vec{\theta}_1 + d\vec{\theta}_2 = d\vec{\theta}_2 + d\vec{\theta}_1
$$

- **Finite angular displacement ($\theta$)** is a **scalar quantity**, because the addition of finite angular displacements is **not commutative**:

$$
\theta_1 + \theta_2 \neq \theta_2 + \theta_1
$$

To find the direction of a small angular displacement $d\vec{\theta}$, we use the **Right-Hand Thumb Rule**: curl the fingers of your right hand along the direction of motion of the particle; your outstretched thumb then points in the direction of the angular displacement vector (perpendicular to the plane of the circle).

### 3. Angular Velocity ($\omega$)

Knowing how much angle a particle turns through is not enough we also need to know *how fast* it turns.

![Angular velocity vector](assets/angular-velocity-vector.webp)
*Figure: Angular velocity vector*

#### Average Angular Velocity ($\omega_{\text{av}}$)

The **average angular velocity** over a time interval $\Delta t = t_2 - t_1$ is the total angular displacement divided by the total time taken:

$$
\omega_{\text{av}} = \frac{\theta_2 - \theta_1}{t_2 - t_1} = \frac{\Delta\theta}{\Delta t}
$$

where $\theta_1$ and $\theta_2$ are the angular positions of the particle at times $t_1$ and $t_2$, respectively. Since finite angular displacement $\Delta\theta$ is a scalar, **average angular velocity is also a scalar**.

If a body makes $n$ rotations in $t$ seconds, the total angle turned is $2\pi n$ radians, so:

$$
\omega_{\text{av}} = \frac{2\pi n}{t}
$$

For uniform circular motion with time period $T$ (time for one complete revolution) and frequency $f = \frac{1}{T}$ (revolutions per second):

$$
\omega_{\text{av}} = \frac{2\pi}{T} = 2\pi f
$$

#### Instantaneous Angular Velocity ($\vec{\omega}$)

To find the angular velocity at a exact instant, we shrink the time interval $\Delta t$ toward zero:

$$
\vec{\omega} = \lim_{\Delta t \to 0} \frac{\Delta\vec{\theta}}{\Delta t} = \frac{d\vec{\theta}}{dt}
$$

Since the infinitesimally small angular displacement $d\vec{\theta}$ is a vector, **instantaneous angular velocity $\vec{\omega}$ is also a vector**, and its direction is given by the **Right-Hand Thumb Rule** (along the axis of rotation, perpendicular to the plane of motion).

#### Key Properties of Angular Velocity

- **Dimensions and SI Unit:** Angular velocity has dimensions $[T^{-1}]$ and SI unit $\text{rad/s}$.
- **Rigid Body Property:** For a rigid body, every point on the body rotates through the same angle in the same time interval. Therefore, angular velocity is a characteristic of the rigid body as a whole. For example, the angular velocity of all points on Earth about Earth's axis is $\frac{2\pi}{24}\text{ rad/hr}$.

### 4. Angular Acceleration ($\alpha$)

When you switch on a ceiling fan, it speeds up; when you switch it off, it slows down. The rate at which the angular velocity changes is called **angular acceleration**.

#### Average Angular Acceleration ($\vec{\alpha}_{\text{av}}$)

Let $\vec{\omega}_1$ and $\vec{\omega}_2$ be the instantaneous angular velocities at times $t_1$ and $t_2$, respectively. The **average angular acceleration** is defined as:

$$
\vec{\alpha}_{\text{av}} = \frac{\vec{\omega}_2 - \vec{\omega}_1}{t_2 - t_1} = \frac{\Delta\vec{\omega}}{\Delta t}
$$

#### Instantaneous Angular Acceleration ($\vec{\alpha}$)

Taking the limit as $\Delta t \to 0$ gives the **instantaneous angular acceleration**:

$$
\vec{\alpha} = \lim_{\Delta t \to 0} \frac{\Delta\vec{\omega}}{\Delta t} = \frac{d\vec{\omega}}{dt}
$$

Since $\vec{\omega} = \frac{d\vec{\theta}}{dt}$, we can also express $\vec{\alpha}$ as a second derivative with respect to time, or eliminate time using the chain rule $\frac{d\vec{\omega}}{dt} = \frac{d\vec{\omega}}{d\theta}\frac{d\theta}{dt}$:

$$
\vec{\alpha} = \frac{d\vec{\omega}}{dt} = \frac{d^2\vec{\theta}}{dt^2} = \omega \frac{d\vec{\omega}}{d\theta}
$$

#### Key Properties of Angular Acceleration

- **Vector Nature:** Both average and instantaneous angular acceleration are **axial vectors** (directed along the axis of rotation, perpendicular to the plane of the circle).
- **Dimensions and SI Unit:** Dimensions are $[T^{-2}]$ and SI unit is $\text{rad/s}^2$.
- **Uniform Circular Motion Condition:** If $\alpha = 0$ (angular velocity is constant), the circular motion is said to be **uniform**.

---

## Equations of Circular Motion

### Motion with Constant Angular Velocity ($\alpha = 0$)

When the angular acceleration is zero, the angular velocity $\omega$ remains constant. Integrating $\frac{d\theta}{dt} = \omega$ directly gives:

$$
\theta = \omega t \quad (\alpha = 0)
$$

### Motion with Constant Angular Acceleration ($\alpha = \text{constant}$)

Let:
- $\omega_0 =$ Initial angular velocity (at $t = 0$)
- $\omega =$ Final angular velocity (at time $t$)
- $\alpha =$ Constant angular acceleration
- $\theta =$ Angular displacement in time $t$

Circular motion with constant angular acceleration is completely analogous to one-dimensional translational motion with constant linear acceleration. We can derive the equations step by step:

1. **First Equation:** From $\alpha = \frac{d\omega}{dt}$, integrating from $\omega_0$ to $\omega$ over $0$ to $t$:

$$
\omega = \omega_0 + \alpha t
$$

2. **Second Equation:** Substituting $\omega = \frac{d\theta}{dt} = \omega_0 + \alpha t$ and integrating from $0$ to $\theta$ over $0$ to $t$:

$$
\theta = \omega_0 t + \frac{1}{2}\alpha t^2
$$

3. **Third Equation:** Eliminating $t$ using $\alpha = \omega\frac{d\omega}{d\theta}$ (integrating $\omega\,d\omega = \alpha\,d\theta$ from $\omega_0$ to $\omega$ and $0$ to $\theta$):

$$
\omega^2 = \omega_0^2 + 2\alpha\theta
$$

4. **Average Velocity Form:** Substituting $\alpha t = \omega - \omega_0$ into $\theta = \omega_0 t + \frac{1}{2}\alpha t^2$:

$$
\theta = \left(\frac{\omega_0 + \omega}{2}\right)t
$$

5. **Angular Displacement in the $n\text{th}$ Second ($\theta_{n\text{th}}$):** Subtracting the displacement in $(n - 1)$ seconds from the displacement in $n$ seconds gives:

$$
\theta_{n\text{th}} = \omega_0 + \frac{\alpha}{2}(2n - 1)
$$

### Comparison: Translatory (Linear) vs. Rotational Motion

Because the mathematical structure is identical, every linear kinematics formula maps directly to a rotational kinematics formula:

| Quantity / Equation | Translatory / Linear Motion | Rotational Motion |
| :--- | :--- | :--- |
| Initial velocity | $u$ | $\omega_0$ |
| Final velocity | $v$ | $\omega$ |
| Displacement | $s$ | $\theta$ |
| Constant acceleration | $a$ | $\alpha$ |
| Velocity-time relation | $v = u + at$ | $\omega = \omega_0 + \alpha t$ |
| Displacement-time relation | $s = ut + \frac{1}{2}at^2$ | $\theta = \omega_0 t + \frac{1}{2}\alpha t^2$ |
| Velocity-displacement relation | $v^2 = u^2 + 2as$ | $\omega^2 = \omega_0^2 + 2\alpha\theta$ |
| Average velocity displacement | $s = \left(\frac{u + v}{2}\right)t$ | $\theta = \left(\frac{\omega_0 + \omega}{2}\right)t$ |
| Displacement in $n\text{th}$ second | $s_{n\text{th}} = u + \frac{a}{2}(2n - 1)$ | $\theta_{n\text{th}} = \omega_0 + \frac{\alpha}{2}(2n - 1)$ |

---

## Worked Examples

### Example 1: Average Velocity vs. Instantaneous Velocity

A particle is moving with constant speed $v$ in a circular path of radius $R$. Find the ratio of its average velocity to its instantaneous velocity when the particle describes an angle $\theta = \frac{\pi}{2}$.

![Uniform circular motion diagram showing velocity vectors tangent to the circular path](assets/circular-velocity-vectors.webp)
*Figure: Vector diagram of uniform circular motion showing how the instantaneous velocity vector remains tangent to the circular path as the particle moves around the circle.*

**Idea / Strategy:** Instantaneous velocity has magnitude $v$, whereas average velocity depends on the straight-line **displacement** (the chord joining the initial and final positions) divided by the time taken to travel the circular arc.

**Step 1: Find the time taken ($t$).**
Since the particle moves at constant speed $v$ (so $\omega = \frac{v}{R}$ is constant), the time taken to sweep an angle $\theta = \frac{\pi}{2}$ is:

$$
t = \frac{\theta}{\omega} = \frac{\theta R}{v} = \frac{\pi R}{2v}
$$

**Step 2: Find the magnitude of the total displacement.**
When the radius vector rotates by $\theta = \frac{\pi}{2}$ ($90^\circ$), the initial and final radius vectors are perpendicular to each other. By the Pythagorean theorem, the straight-line chord (displacement) has magnitude:

$$
|\Delta\vec{r}| = \sqrt{R^2 + R^2} = \sqrt{2}R
$$

**Step 3: Calculate the average velocity and the ratio.**

$$
v_{\text{av}} = \frac{\text{Total displacement}}{\text{Total time}} = \frac{\sqrt{2}R}{\frac{\pi R}{2v}} = \frac{2\sqrt{2}}{\pi}v
$$

The magnitude of the instantaneous velocity is $v$. Therefore, the required ratio is:

$$
\frac{v_{\text{av}}}{v} = \frac{2\sqrt{2}}{\pi}
$$

---

### Example 2: Fan Slowing Down to Rest

A fan is rotating with an angular velocity of $100\text{ rev/s}$. It is then switched off and takes $5\text{ minutes}$ to stop under uniform angular retardation. Find:
1. The total number of revolutions made before it stops.
2. The value of the angular retardation.
3. The average angular velocity during this interval.

**Idea / Strategy:** Since the fan's angular velocity is given in $\text{rev/s}$ and we want revolutions and $\text{rev/s}^2$, we can work directly in revolution units while converting minutes to seconds ($t = 5 \times 60 = 300\text{ s}$).

**Step 1: Total number of revolutions ($\theta$).**
Here $\omega_0 = 100\text{ rev/s}$, $\omega = 0$, and $t = 5 \times 60 = 300\text{ s}$. Using $\theta = \left(\frac{\omega + \omega_0}{2}\right)t$:

$$
\theta = \left(\frac{100 + 0}{2}\right) \times (5 \times 60) = 50 \times 300 = 15000\text{ revolutions}
$$

**Step 2: Angular retardation ($\alpha$).**
Using $\omega = \omega_0 + \alpha t$ (with deceleration written as $-\alpha$):

$$
0 = 100 - \alpha(5 \times 60) \implies \alpha = \frac{100}{300} = \frac{1}{3}\text{ rev/s}^2
$$

**Step 3: Average angular velocity ($\omega_{\text{av}}$).**

$$
\omega_{\text{av}} = \frac{\text{Total Angle of Rotation}}{\text{Total time taken}} = \frac{15000}{5 \times 60} = 50\text{ rev/s}
$$

---

### Example 3: Relating Angular Velocity After $n$ and $2n$ Rotations

A fan rotating with $\omega_0 = 100\text{ rad/s}$ is switched off. After $2n$ rotations, its angular velocity becomes $50\text{ rad/s}$. Find the angular velocity of the fan after $n$ rotations (assuming constant angular retardation).

**Idea / Strategy:** Time is neither given nor asked, so use the time-independent equation $\omega^2 = \omega_0^2 + 2\alpha\theta$ for both intervals and take their ratio to eliminate $\alpha$ and $n$.

**Step 1: Write the equation for $2n$ rotations.**
Each rotation equals $2\pi\text{ rad}$, so $2n$ rotations correspond to $\theta_1 = 2\pi(2n)$:

$$
50^2 = 100^2 + 2\alpha(2\pi \cdot 2n) \quad \text{--- (1)}
$$

**Step 2: Write the equation for $n$ rotations.**
Let $\omega_n$ be the angular velocity after $n$ rotations ($\theta_2 = 2\pi n$):

$$
\omega_n^2 = 100^2 + 2\alpha(2\pi \cdot n) \quad \text{--- (2)}
$$

**Step 3: Divide the rearranged equations to eliminate $\alpha$ and $n$.**
Subtracting $100^2$ from both sides of (1) and (2) and dividing:

$$
\frac{50^2 - 100^2}{\omega_n^2 - 100^2} = \frac{2\alpha(2\pi \cdot 2n)}{2\alpha(2\pi n)} = 2
$$

**Step 4: Solve for $\omega_n$.**

$$
50^2 - 100^2 = 2\omega_n^2 - 2(100^2)
$$

$$
2\omega_n^2 = 50^2 + 100^2 \implies \omega_n^2 = \frac{50^2 + 100^2}{2} = \frac{2500 + 10000}{2} = 6250
$$

$$
\omega_n = \sqrt{6250} = 25\sqrt{10}\text{ rad/s}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Unit conversion | $2\pi\text{ rad} = 360^\circ = 1\text{ rev}$ | Dimensionless; SI unit: $\text{rad}$ |
| Average angular velocity | $\omega_{\text{av}} = \frac{\theta_2 - \theta_1}{t_2 - t_1} = \frac{\Delta\theta}{\Delta t} = \frac{2\pi n}{t} = \frac{2\pi}{T} = 2\pi f$ | Scalar; $\text{rad/s}$ |
| Instantaneous angular velocity | $\vec{\omega} = \lim_{\Delta t \to 0} \frac{\Delta\vec{\theta}}{\Delta t} = \frac{d\vec{\theta}}{dt}$ | Axial vector; $[T^{-1}]$, SI unit: $\text{rad/s}$ |
| Average angular acceleration | $\vec{\alpha}_{\text{av}} = \frac{\vec{\omega}_2 - \vec{\omega}_1}{t_2 - t_1} = \frac{\Delta\vec{\omega}}{\Delta t}$ | Axial vector; $\text{rad/s}^2$ |
| Instantaneous angular acceleration | $\vec{\alpha} = \frac{d\vec{\omega}}{dt} = \frac{d^2\vec{\theta}}{dt^2} = \omega\frac{d\vec{\omega}}{d\theta}$ | Axial vector; $[T^{-2}]$, SI unit: $\text{rad/s}^2$ |
| Constant $\omega$ ($\alpha = 0$) | $\theta = \omega t$ | Uniform circular motion |
| Constant $\alpha$ equations | $\omega = \omega_0 + \alpha t$, $\theta = \omega_0 t + \frac{1}{2}\alpha t^2$, $\omega^2 = \omega_0^2 + 2\alpha\theta$, $\theta = \left(\frac{\omega_0 + \omega}{2}\right)t$ | Rotational kinematics |
| $n\text{th}$ second displacement | $\theta_{n\text{th}} = \omega_0 + \frac{\alpha}{2}(2n - 1)$ | Angle turned in the $n\text{th}$ second |

---

## Common Mistakes and JEE Traps

1. **Treating Finite Angular Displacement as a Vector:**
   - **Wrong:** Adding two finite rotations like vectors, $\vec{\theta}_1 + \vec{\theta}_2 = \vec{\theta}_2 + \vec{\theta}_1$.
   - **Right:** Finite angular displacement is a **scalar** because finite rotations do not commute ($\theta_1 + \theta_2 \neq \theta_2 + \theta_1$). Only **infinitesimal** angular displacement $d\vec{\theta}$ is a vector.

2. **Forgetting to Convert Revolutions or Degrees to Radians:**
   - **Wrong:** Plugging $n$ (number of revolutions) directly into $\omega^2 = \omega_0^2 + 2\alpha\theta$ when $\omega_0$ and $\alpha$ are in $\text{rad/s}$ and $\text{rad/s}^2$.
   - **Right:** Always keep units consistent. If $\omega$ is in $\text{rad/s}$, convert $n$ revolutions to $\theta = 2\pi n\text{ rad}$.

3. **Confusing Average Velocity with Average Speed in Circular Motion:**
   - **Wrong:** Setting average linear velocity equal to constant speed $v$ in Example 1.
   - **Right:** Average velocity uses **straight-line displacement** (the chord), which is smaller than the arc length, so $v_{\text{av}} < v$ for any non-zero angle $\theta$.

---

## Quick Check (Try It Yourself)

1. What is the angular velocity of any point on Earth about Earth's axis of rotation (in $\text{rad/hr}$)?

<details>
<summary>Show Answer & Explanation</summary>

Earth completes one full rotation ($2\pi\text{ rad}$) in $24\text{ hours}$. Since Earth behaves as a rigid body, every point on it has the same angular velocity:

$$
\omega = \frac{2\pi}{24}\text{ rad/hr} = \frac{\pi}{12}\text{ rad/hr}
$$

</details>

2. A particle moves with constant angular acceleration $\alpha = 2\text{ rad/s}^2$ starting from rest ($\omega_0 = 0$). Find the angular displacement in the $4\text{th}$ second of its motion.

<details>
<summary>Show Answer & Explanation</summary>

Using the $n\text{th}$-second formula $\theta_{n\text{th}} = \omega_0 + \frac{\alpha}{2}(2n - 1)$ with $\omega_0 = 0$, $\alpha = 2\text{ rad/s}^2$, and $n = 4$:

$$
\theta_{4\text{th}} = 0 + \frac{2}{2}(2(4) - 1) = 1 \times 7 = 7\text{ rad}
$$

</details>

3. Why is instantaneous angular velocity $\vec{\omega}$ a vector even though finite angular displacement $\theta$ is a scalar?

<details>
<summary>Show Answer & Explanation</summary>

Instantaneous angular velocity is defined as $\vec{\omega} = \lim_{\Delta t \to 0} \frac{\Delta\vec{\theta}}{\Delta t} = \frac{d\vec{\theta}}{dt}$. Because it depends on the **infinitesimally small** angular displacement $d\vec{\theta}$ whose addition is commutative ($d\vec{\theta}_1 + d\vec{\theta}_2 = d\vec{\theta}_2 + d\vec{\theta}_1$) and thus obeys vector addition $\vec{\omega}$ is a vector (specifically, an axial vector whose direction is given by the right-hand thumb rule).

</details>

