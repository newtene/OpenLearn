## Introduction

Imagine riding a roller coaster or driving a car along a winding mountain road. Sometimes you speed up on a straight stretch, sometimes you brake before a sharp hairpin bend, and sometimes you cruise at a steady speed around a gentle curve. In every one of those moments, your velocity is changing either in how fast you are going, in which direction you are pointing, or both at the same time.

In circular motion, the path is a single circle of fixed radius. In **general curvilinear motion**, however, an object moves along any arbitrary curved path whose sharpness of turning changes from point to point. To analyze this kind of motion, we need two essential tools:
1. Splitting the total acceleration into a component that changes **speed** and a component that changes **direction**.
2. Measuring how sharply the path bends at any given point using the **radius of curvature**.

**Prerequisites:** Before starting this lesson, you should be comfortable with basic vector resolution (components along axes), differentiation of simple functions, and kinematics of projectile motion.

---

## Acceleration in General Curvilinear Motion

Suppose a particle moves along a smooth curved path, and at a particular instant at point $P$, its velocity vector is $\vec{v}$ and its net acceleration vector is $\vec{a}_{\text{net}}$, making an angle $\theta$ with $\vec{v}$.

![Diagram showing a planar curved path with the net acceleration vector resolved into tangential and normal components](assets/curvilinear-acceleration-components.webp)
*Figure: Components of the net acceleration vector along a planar curvilinear path, resolved into a tangential component along the path and a normal component directed toward the concave side.*

By definition, the net acceleration is the time rate of change of the velocity vector:

$$
\vec{a}_{\text{net}} = \frac{d\vec{v}}{dt}
$$

Because $\vec{a}_{\text{net}}$ can point at any angle relative to the path, it is easiest to understand its physical effect by resolving it into two mutually perpendicular directions right at the particle's instantaneous position: one **along the velocity** (tangential) and one **perpendicular to the velocity** (normal).

### Tangential Acceleration ($a_t$)

The component of $\vec{a}_{\text{net}}$ along the direction of the velocity vector $\vec{v}$ is called the **tangential acceleration** ($a_t$). 

Since it acts along the line of motion, tangential acceleration is solely responsible for changing the **magnitude of velocity (the speed)** of the particle:

$$
a_t = \frac{d|\vec{v}|}{dt}
$$

- If $a_t$ points in the **same direction** as $\vec{v}$, the speed of the particle **increases**.
- If $a_t$ points **opposite** to $\vec{v}$, the speed of the particle **decreases**.
- If $a_t = 0$, the particle moves at constant speed.

### Normal Acceleration ($a_n$)

The component of $\vec{a}_{\text{net}}$ perpendicular to the velocity vector $\vec{v}$ is called the **normal acceleration** ($a_n$), also known as centripetal or radial acceleration.

Because a force or acceleration perpendicular to velocity does no work to speed the object up or slow it down, normal acceleration is solely responsible for changing the **direction of velocity**. Its direction is always towards the **concave side** (the inside) of the curved path.

### Relating $a_{\text{net}}$, $a_t$, and $a_n$

Since $a_t$ and $a_n$ are perpendicular to each other, the magnitude of the total (net) acceleration is given by the Pythagorean theorem:

$$
a_{\text{net}} = \sqrt{a_t^2 + a_n^2}
$$

If $\theta$ is the angle between $\vec{a}_{\text{net}}$ and the normal direction, then:

$$
\tan\theta = \frac{a_t}{a_n}
$$

**Crucial Distinction:** Be careful not to confuse $\left|\frac{d\vec{v}}{dt}\right|$ with $\frac{d|\vec{v}|}{dt}$:
- $\left|\frac{d\vec{v}}{dt}\right| = a_{\text{net}}$ is the magnitude of the rate of change of the velocity vector (total acceleration).
- $\frac{d|\vec{v}|}{dt} = a_t$ is the rate of change of speed (tangential acceleration).

```mermaid
flowchart TD
    A["Net Acceleration: a_net = dv/dt"] --> B["Tangential Component (a_t)"]
    A --> C["Normal Component (a_n)"]
    B --> D["Parallel to velocity v"]
    B --> E["Changes SPEED: a_t = d|v|/dt"]
    C --> F["Perpendicular to velocity v (toward concave side)"]
    C --> G["Changes DIRECTION of v"]
```

---

## Progressive Worked Examples: Resolving Acceleration

### Example 1: Resolving Acceleration from a Velocity Vector

The velocity of a particle is given by $\vec{v} = 3\hat{i} + 2t\hat{j}\text{ m/s}$. Find the net acceleration $a_{\text{net}}$, tangential acceleration $a_t$, and normal acceleration $a_n$ at $t = 2\text{ s}$.

**Idea / Strategy:**  
Differentiate the velocity vector $\vec{v}$ with respect to time $t$ to obtain $\vec{a}_{\text{net}}$. Then evaluate $\vec{v}$ at $t = 2\text{ s}$ and resolve $\vec{a}_{\text{net}}$ along $\vec{v}$ (for $a_t$) and perpendicular to $\vec{v}$ (for $a_n$). We can also verify $a_t$ directly by differentiating the speed $|\vec{v}|$.

**Step 1: Find the net acceleration $\vec{a}_{\text{net}}$**  
Differentiating $\vec{v} = 3\hat{i} + 2t\hat{j}$ with respect to $t$:

$$
\vec{a}_{\text{net}} = \frac{d\vec{v}}{dt} = 2\hat{j}\text{ m/s}^2
$$

Thus, the magnitude of net acceleration is $a_{\text{net}} = 2\text{ m/s}^2$, directed along the $+y$-axis.

**Step 2: Find the velocity vector at $t = 2\text{ s}$**  
Substitute $t = 2\text{ s}$ into the velocity expression:

$$
\vec{v} = 3\hat{i} + 2(2)\hat{j} = 3\hat{i} + 4\hat{j}\text{ m/s}
$$

The speed at $t = 2\text{ s}$ is:

$$
v = \sqrt{3^2 + 4^2} = 5\text{ m/s}
$$

Notice that $\vec{v} = 3\hat{i} + 4\hat{j}$ makes an angle of $53^\circ$ with the $+x$-axis, which means it makes an angle of $37^\circ$ with the $+y$-axis (the direction of $\vec{a}_{\text{net}} = 2\hat{j}$).

**Step 3: Resolve $\vec{a}_{\text{net}}$ into $a_t$ and $a_n$**  
- Component of $\vec{a}_{\text{net}}$ along $\vec{v}$:

$$
a_t = a_{\text{net}} \cos 37^\circ = 2 \times \frac{4}{5} = \frac{8}{5}\text{ m/s}^2
$$

- Component of $\vec{a}_{\text{net}}$ perpendicular to $\vec{v}$:

$$
a_n = a_{\text{net}} \sin 37^\circ = 2 \times \frac{3}{5} = \frac{6}{5}\text{ m/s}^2
$$

**Alternative Verification Using Speed Differentiation:**  
The speed as a function of time is:

$$
v = |\vec{v}| = \sqrt{3^2 + (2t)^2} = \sqrt{9 + 4t^2}
$$

Differentiating speed with respect to $t$:

$$
a_t = \frac{dv}{dt} = \frac{1}{2\sqrt{9 + 4t^2}}(8t) = \frac{4t}{\sqrt{9 + 4t^2}}
$$

At $t = 2\text{ s}$:

$$
a_t = \frac{4(2)}{\sqrt{9 + 4(4)}} = \frac{8}{\sqrt{25}} = \frac{8}{5}\text{ m/s}^2
$$

And using $a_{\text{net}}^2 = a_t^2 + a_n^2$:

$$
a_n = \sqrt{2^2 - \left(\frac{8}{5}\right)^2} = \sqrt{4 - \frac{64}{25}} = \sqrt{\frac{36}{25}} = \frac{6}{5}\text{ m/s}^2
$$

**Answer:** At $t = 2\text{ s}$, $a_{\text{net}} = 2\text{ m/s}^2$, $a_t = \frac{8}{5}\text{ m/s}^2$, and $a_n = \frac{6}{5}\text{ m/s}^2$.

---

## Radius of Curvature

Think of any smooth curve like a winding river or the parabolic arc of a thrown ball. If you zoom in closely on a tiny piece of that curve around a point, it looks just like a small arc of a circle.

![Diagram of a smooth curve with an osculating circle of radius R tangent at point P](assets/osculating-circle-radius-of-curvature.webp)
*Figure: A smooth curve and its osculating circle of radius R at point P, illustrating the circular arc that locally matches the curvature of the path.*

Any curved path can be assumed to be made of an infinite number of circular arcs. The **radius of curvature ($R$)** at a point is the radius of the circular arc that fits the curve at that particular point.

### Formula for Radius of Curvature

In circular motion of radius $r$ and speed $v$, the normal (centripetal) acceleration is $a_n = \frac{v^2}{r}$. Applying the exact same relationship to the circular arc fitting a curve at a point gives:

$$
R = \frac{v^2}{a_n}
$$

where:
- $v$ is the instantaneous speed of the particle at that point.
- $a_n$ is the normal acceleration (the component of net acceleration perpendicular to the velocity).

**Key Conceptual Point:**  
The **radius of curvature is a geometric property of the curve**, and **not** a property of the motion of the particle. Whether a slow ant or a fast sports car drives along the same curved track, the radius of curvature $R$ at any given spot on the track is identical for both!

---

## Progressive Worked Examples: Radius of Curvature

### Example 2: Projectile Motion at Different Instants

A particle is projected with velocity $40\sqrt{2}\text{ m/s}$ at an angle of $45^\circ$ with the horizontal at $t = 0$. Taking $g = 10\text{ m/s}^2$ downwards, find the speed $v$, tangential acceleration $a_t$, normal acceleration $a_n$, and radius of curvature $R$ at:  
(a) $t = 1\text{ s}$  
(b) $t = 4\text{ s}$  
(c) $t = 7\text{ s}$

![Parabolic trajectory of a projectile showing initial velocity u, launch angle theta, horizontal range x, and maximum height y](content/jee/physics/motion-in-two-dimensions/assets/projectile-motion.webp)
*Figure: Parabolic path of a projectile launched with initial velocity u at angle theta, showing horizontal range x and maximum height y.*

**Idea / Strategy:**  
In projectile motion, the net acceleration is always $a_{\text{net}} = g = 10\text{ m/s}^2$ vertically downwards. At each given time $t$, find the velocity components $v_x$ and $v_y$, determine the speed $v$ and the angle of $\vec{v}$ with the horizontal, resolve $g$ along and perpendicular to $\vec{v}$ to get $a_t$ and $a_n$, and finally compute $R = \frac{v^2}{a_n}$.

**Initial Velocity Components:**  

$$
u_x = 40\sqrt{2}\cos 45^\circ = 40\text{ m/s}
$$

$$
u_y = 40\sqrt{2}\sin 45^\circ = 40\text{ m/s}
$$

Since there is no horizontal acceleration, $v_x = 40\text{ m/s}$ throughout the flight.

#### (a) At $t = 1\text{ s}$

The vertical component of velocity is:

$$
v_y = u_y - gt = 40 - 10(1) = 30\text{ m/s}
$$

The speed is:

$$
v = \sqrt{v_x^2 + v_y^2} = \sqrt{40^2 + 30^2} = 50\text{ m/s}
$$

The velocity $\vec{v}$ makes an angle $\theta$ above the horizontal given by:

$$
\tan\theta = \frac{v_y}{v_x} = \frac{30}{40} = \frac{3}{4} \implies \theta = 37^\circ
$$

Since $\vec{a}_{\text{net}} = 10\text{ m/s}^2$ points vertically downwards, the angle between $\vec{a}_{\text{net}}$ and the normal (perpendicular to $\vec{v}$) is $37^\circ$, while the angle between $\vec{a}_{\text{net}}$ and the tangent (opposite to $\vec{v}$) is $53^\circ$:

$$
a_t = 10\cos 53^\circ = 10 \times \frac{3}{5} = 6\text{ m/s}^2
$$

$$
a_n = 10\cos 37^\circ = 10 \times \frac{4}{5} = 8\text{ m/s}^2
$$

The radius of curvature at $t = 1\text{ s}$ is:

$$
R = \frac{v^2}{a_n} = \frac{50 \times 50}{8} = \frac{2500}{8} = \frac{625}{2}\text{ m} = 312.5\text{ m}
$$

#### (b) At $t = 4\text{ s}$

The vertical component of velocity is:

$$
v_y = 40 - 10(4) = 0\text{ m/s}
$$

The particle is at its **highest point**, moving purely horizontally with speed:

$$
v = v_x = 40\text{ m/s}
$$

Here, $\vec{a}_{\text{net}} = 10\text{ m/s}^2$ (vertically downwards) is completely perpendicular to the horizontal velocity $\vec{v}$:

$$
a_t = 0\text{ m/s}^2
$$

$$
a_n = 10\text{ m/s}^2
$$

The radius of curvature at $t = 4\text{ s}$ is:

$$
R = \frac{v^2}{a_n} = \frac{40 \times 40}{10} = 160\text{ m}
$$

#### (c) At $t = 7\text{ s}$

The vertical component of velocity is:

$$
v_y = 40 - 10(7) = -30\text{ m/s}
$$

The particle is descending with speed:

$$
v = \sqrt{40^2 + (-30)^2} = 50\text{ m/s}
$$

The velocity $\vec{v}$ is directed at $37^\circ$ below the horizontal. Therefore, $\vec{a}_{\text{net}} = 10\text{ m/s}^2$ (vertically downwards) makes an angle of $53^\circ$ with $\vec{v}$ and $37^\circ$ with the normal:

$$
a_t = 10\cos 53^\circ = 10 \times \frac{3}{5} = 6\text{ m/s}^2
$$

$$
a_n = 10\cos 37^\circ = 10 \times \frac{4}{5} = 8\text{ m/s}^2
$$

The radius of curvature at $t = 7\text{ s}$ is:

$$
R = \frac{v^2}{a_n} = \frac{50 \times 50}{8} = \frac{2500}{8} = \frac{625}{2}\text{ m} = 312.5\text{ m}
$$

**Summary Table for Example 2:**

| Time $t$ (s) | Speed $v$ (m/s) | Normal Acceleration $a_n$ ($\text{m/s}^2$) | Radius of Curvature $R$ (m) |
| :--- | :--- | :--- | :--- |
| $1$ | $50$ | $8$ | $\frac{2500}{8} = \frac{625}{2}$ |
| $4$ | $40$ | $10$ | $160$ |
| $7$ | $50$ | $8$ | $\frac{2500}{8} = \frac{625}{2}$ |

---

### Example 3: Bee Travelling Along a Projectile Path

A bee travels along the exact same curved path as the projectile in Example 2, but moves with a **constant speed** of $25\text{ m/s}$. Given that the radius of curvature of the path at the highest point is $160\text{ m}$, find the normal acceleration $a_n$ of the bee at the highest point.

**Idea / Strategy:**  
Because the radius of curvature $R$ depends only on the shape of the curve (not on how fast a particle travels along it), $R = 160\text{ m}$ at the highest point for the bee as well. Use $R = \frac{v^2}{a_n}$ with the bee's speed $v = 25\text{ m/s}$ to solve for $a_n$.

**Step 1: Identify known values at the highest point**  
- Speed of the bee: $v = 25\text{ m/s}$
- Radius of curvature of the path at the highest point: $R = 160\text{ m}$

**Step 2: Apply the radius of curvature formula**  

$$
R = \frac{v^2}{a_n}
$$

Substitute $R = 160\text{ m}$ and $v = 25\text{ m/s}$:

$$
160 = \frac{25^2}{a_n}
$$

$$
a_n = \frac{625}{160}\text{ m/s}^2 = \frac{125}{32}\text{ m/s}^2
$$

**Answer:** The normal acceleration of the bee at the highest point is $\frac{625}{160}\text{ m/s}^2$ (or $\frac{125}{32}\text{ m/s}^2$).

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Net Acceleration | $\vec{a}_{\text{net}} = \frac{d\vec{v}}{dt}$ | Vector rate of change of velocity ($\text{m/s}^2$) |
| Tangential Acceleration | $a_t = \frac{d|\vec{v}|}{dt}$ | Component along $\vec{v}$; changes speed ($\text{m/s}^2$) |
| Normal Acceleration | $a_n = \frac{v^2}{R}$ | Component perpendicular to $\vec{v}$; changes direction ($\text{m/s}^2$) |
| Magnitude of Net Acceleration | $a_{\text{net}} = \sqrt{a_t^2 + a_n^2}$ | Resultant of perpendicular components ($\text{m/s}^2$) |
| Radius of Curvature | $R = \frac{v^2}{a_n}$ | Radius of the circular arc fitting the curve at a point ($\text{m}$) |

---

## Common Mistakes and JEE Traps

- **Trap 1: Confusing $\left|\frac{d\vec{v}}{dt}\right|$ with $\frac{d|\vec{v}|}{dt}$**  
  - **Wrong:** Thinking $\left|\frac{d\vec{v}}{dt}\right|$ equals the tangential acceleration $a_t$.  
  - **Right:** $\left|\frac{d\vec{v}}{dt}\right|$ is the magnitude of the **total** acceleration $a_{\text{net}} = \sqrt{a_t^2 + a_n^2}$, whereas $\frac{d|\vec{v}|}{dt}$ is the rate of change of speed, which is $a_t$.

- **Trap 2: Plugging total acceleration $a_{\text{net}}$ into $R = \frac{v^2}{a}$**  
  - **Wrong:** Calculating the radius of curvature of a projectile at an arbitrary point using $R = \frac{v^2}{g}$.  
  - **Right:** Always use the **normal component** $a_n$ perpendicular to $\vec{v}$, so $R = \frac{v^2}{a_n}$. Only at the highest point of a projectile is $a_n = g$.

- **Trap 3: Assuming radius of curvature depends on the particle's speed**  
  - **Wrong:** Thinking a faster object on the same curve has a larger radius of curvature.  
  - **Right:** Radius of curvature $R$ is strictly a **geometric property of the curve** at that point. If the speed $v$ changes on the same curve, $a_n$ adjusts proportionally so that $\frac{v^2}{a_n} = R$ remains unchanged.

---

## Quick Check (Try It Yourself)

1. A particle moving along a curved path has an instantaneous speed of $10\text{ m/s}$ and a normal acceleration of $5\text{ m/s}^2$. What is the radius of curvature of its path at that instant?

<details>
<summary>Show Answer & Explanation</summary>

Using the radius of curvature formula:

$$R = \frac{v^2}{a_n} = \frac{10^2}{5} = \frac{100}{5} = 20\text{ m}$$

</details>

2. A particle moves with velocity $\vec{v} = 4\hat{i} + 3t\hat{j}\text{ m/s}$. Find its tangential acceleration $a_t$ and normal acceleration $a_n$ at $t = 1\text{ s}$.

<details>
<summary>Show Answer & Explanation</summary>

First, find the net acceleration:

$$\vec{a}_{\text{net}} = \frac{d\vec{v}}{dt} = 3\hat{j}\text{ m/s}^2 \implies a_{\text{net}} = 3\text{ m/s}^2$$

Find the speed as a function of time:

$$v = \sqrt{4^2 + (3t)^2} = \sqrt{16 + 9t^2}$$

Differentiate speed to find $a_t$:

$$a_t = \frac{dv}{dt} = \frac{1}{2\sqrt{16 + 9t^2}}(18t) = \frac{9t}{\sqrt{16 + 9t^2}}$$

At $t = 1\text{ s}$:

$$a_t = \frac{9(1)}{\sqrt{16 + 9}} = \frac{9}{5}\text{ m/s}^2$$

Now find $a_n$ using $a_{\text{net}}^2 = a_t^2 + a_n^2$:

$$a_n = \sqrt{3^2 - \left(\frac{9}{5}\right)^2} = \sqrt{9 - \frac{81}{25}} = \sqrt{\frac{144}{25}} = \frac{12}{5}\text{ m/s}^2$$

</details>

3. A car drives around a curved mountain road at a constant speed of $20\text{ m/s}$. Why is its net acceleration still non-zero?

<details>
<summary>Show Answer & Explanation</summary>

Even though the speed is constant (so $a_t = \frac{d|\vec{v}|}{dt} = 0$), the **direction** of the velocity vector is continuously changing along the curve. Therefore, the car has a non-zero normal acceleration $a_n = \frac{v^2}{R}$ directed toward the concave side of the curve, making $a_{\text{net}} = a_n \neq 0$.

</details>

