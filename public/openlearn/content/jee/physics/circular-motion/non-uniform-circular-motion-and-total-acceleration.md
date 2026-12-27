# Non-Uniform Circular Motion and Total Acceleration

## Introduction

When you ride a bicycle around a curved track, you are rarely pedaling at a perfectly steady speed the entire time. As you enter a turn, you might brake to slow down; as you exit the turn, you pedal harder to speed up. In both moments, you are moving along a circle while your speed is changing. That is **non-uniform circular motion**, and understanding it is essential for analyzing everything from a car accelerating out of a roundabout to a roller coaster climbing and plunging through a loop.

In **uniform circular motion**, speed stays constant, so acceleration only has to bend the velocity vector inward toward the center. In **non-uniform circular motion**, acceleration must do two jobs at once: bend the velocity vector around the circle *and* change how fast the object is moving along the curve.

**Prerequisites:** Before starting this lesson, you should be comfortable with basic circular kinematics (angular position $\theta$, angular velocity $\omega$, angular acceleration $\alpha$, and $v = \omega r$) as well as centripetal acceleration in uniform circular motion ($a_c = \frac{v^2}{r}$).

---

## What Is Non-Uniform Circular Motion?

If a particle moves in a circle with **variable speed** (that is, its speed is not constant), the motion is called **non-uniform circular motion**.

Because the velocity vector $\vec{v}$ has both magnitude (speed) and direction, changing either one produces acceleration. In non-uniform circular motion, both the magnitude and the direction of $\vec{v}$ change with time, giving rise to two mutually perpendicular components of acceleration:

1. **Tangential acceleration ($\vec{a}_t$):** acts along the tangent to the circle and changes the *speed*.
2. **Centripetal (radial or normal) acceleration ($\vec{a}_c$, $\vec{a}_r$, or $\vec{a}_n$):** acts toward the center of the circle and changes the *direction* of velocity.

---

## Tangential Acceleration

![Diagram of circular motion showing angular velocity, radius, and tangential velocity](assets/angular-velocity-tangential-speed.webp)
*Figure: Circular motion diagram showing how rotation at an angular velocity produces a tangential velocity perpendicular to the radius.*

### Intuition

Imagine pushing a merry-go-round along its rim. If you push forward along the direction it is already spinning, it speeds up. If you pull backward opposite to its motion, it slows down. That push or pull along the rim (the tangent) produces **tangential acceleration**.

### Step-by-Step Derivation

Starting from the arc-length relation for a circle of radius $r$:

$$
s = \theta r
$$

Differentiating both sides with respect to time $t$ gives the speed $|v|$:

$$
|v| = \frac{ds}{dt} = r \frac{d\theta}{dt} = \omega r
$$

Differentiating the speed $|v|$ once more with respect to time $t$ gives the rate of change of speed, which is the tangential acceleration $a_t$:

$$
a_t = \frac{d|v|}{dt} = r \frac{d\omega}{dt} = \alpha r
$$

In general, we write:

$$
a_t = \frac{dv}{dt} = \frac{d|\vec{v}|}{dt} = \alpha r
$$

### Vector Form and Effect on Speed

In vector form, tangential acceleration is given by the cross product of angular acceleration $\vec{\alpha}$ and the position vector $\vec{r}$ (measured from the center of the circle):

$$
\vec{a}_t = \vec{\alpha} \times \vec{r}
$$

Notice how the direction of $\vec{a}_t$ relative to $\vec{v}$ determines what happens to the particle's speed:

- **Speed increases** when $\vec{a}_t$ is **parallel** to (in the same direction as) $\vec{v}$.
- **Speed decreases** when $\vec{a}_t$ is **antiparallel** (opposite) to $\vec{v}$.

---

## Centripetal (Radial or Normal) Acceleration

![Vector diagram of velocity and centripetal acceleration around a circular path](assets/circular-velocity-vectors.webp)
*Figure: Vector diagram illustrating that velocity remains tangent to the circular path while centripetal acceleration always points radially inward toward the center.*

### Intuition

Even if a particle's speed is changing, it still cannot follow a circular path unless something continuously pulls its velocity vector inward toward the center. Without that inward pull, the particle would fly off along a straight tangent line.

### Formula and Key Properties

Although $a_c = \frac{v^2}{r}$ is often derived first for constant speed, the exact same formula holds at every instant even when speed is variable:

$$
a_c = a_r = a_n = \frac{v^2}{r} = \omega^2 r
$$

Keep three facts in mind about centripetal acceleration:

- It is always directed **toward the center** of the circle, perpendicular to the instantaneous velocity $\vec{v}$.
- Because the particle moves around the circle, the inward direction toward the center rotates continuously. Therefore, **centripetal acceleration is always variable** as a vector (its direction always changes, and in non-uniform circular motion its magnitude $\frac{v^2}{r}$ changes too).
- It is known by three interchangeable names: **centripetal acceleration ($a_c$)**, **radial acceleration ($a_r$)**, and **normal acceleration ($a_n$)**.

---

## Total Acceleration

![Vector diagram of tangential, centripetal, and total acceleration in non-uniform circular motion](assets/nonuniform-circular-motion.webp)
*Figure: Vector diagram showing how the perpendicular tangential and centripetal acceleration components combine to form the total acceleration vector on a circular path.*

### Intuition

Since $\vec{a}_r$ points radially inward toward the center and $\vec{a}_t$ points along the tangent, the two vectors are always perpendicular ($90^\circ$ apart). Just like combining perpendicular $x$ and $y$ components of any vector, we combine $\vec{a}_r$ and $\vec{a}_t$ using vector addition and the Pythagorean theorem.

### Magnitude and Direction

The **total acceleration** $\vec{a}$ (often written $\vec{a}_{\text{net}}$) is the vector sum of the radial and tangential accelerations:

$$
\vec{a} = \frac{d\vec{v}}{dt} = \vec{a}_r + \vec{a}_t
$$

Because $\vec{a}_r \perp \vec{a}_t$, the magnitude of the total acceleration is:

$$
a_{\text{net}} = \sqrt{a_t^2 + a_n^2} = \sqrt{a_t^2 + a_r^2}
$$

If $\theta$ is the angle that the total acceleration vector $\vec{a}_{\text{net}}$ makes with the radial (normal) acceleration vector $\vec{a}_n$, then from the right triangle formed by $\vec{a}_n$ and $\vec{a}_t$:

$$
\tan \theta = \frac{a_t}{a_n}
$$

```mermaid
flowchart TD
    A["Identify speed v(t) or angular speed omega(t) and radius r"] --> B["Find tangential acceleration: a_t = dv/dt = alpha * r"]
    A --> C["Find centripetal acceleration: a_n = v^2 / r = omega^2 * r"]
    B --> D["Combine perpendicularly: a_net = sqrt(a_t^2 + a_n^2)"]
    C --> D
    B --> E["Find direction wrt normal: tan(theta) = a_t / a_n"]
    C --> E
```

---

## Crucial Distinction: $\left|\frac{d\vec{v}}{dt}\right|$ vs $\frac{d|\vec{v}|}{dt}$

First-time learners frequently confuse these two expressions because they look almost identical on paper. However, they represent two completely different physical quantities:

- **$\frac{d\vec{v}}{dt}$** is the derivative of the *velocity vector*, which equals the **total acceleration** $\vec{a}$. Therefore, **$\left|\frac{d\vec{v}}{dt}\right|$** is the **magnitude of total acceleration**:

$$
\left|\frac{d\vec{v}}{dt}\right| = a_{\text{net}} = \sqrt{a_t^2 + a_n^2}
$$

- **$|\vec{v}|$** is the *speed* (a scalar). Therefore, **$\frac{d|\vec{v}|}{dt}$** is the **rate of change of speed**, which equals the **tangential acceleration**:

$$
\frac{d|\vec{v}|}{dt} = a_t
$$

Only when the motion is purely straight-line motion (or when $a_n = 0$) are these two quantities equal. In circular motion, $a_n = \frac{v^2}{r} \neq 0$ whenever $v \neq 0$, so $\left|\frac{d\vec{v}}{dt}\right| \ge \frac{d|\vec{v}|}{dt}$.

---

## Progressive Worked Examples

### Example 1: Uniform Speed in a Circle (Baseline Check)

A particle moves in a circle of radius $10\text{ cm}$ with uniform speed, completing one full revolution in $4\text{ s}$. Find the magnitude of its acceleration.

**Idea / Strategy:** Because the speed is uniform, the tangential acceleration is zero. Find the linear speed $v$ from the circumference and time period, then compute the centripetal acceleration $a_c = \frac{v^2}{r}$.

**Step 1:** Find the distance covered in one full revolution (circumference):

$$
\text{Distance} = 2\pi r = 2\pi \times 10\text{ cm} = 20\pi\text{ cm}
$$

**Step 2:** Calculate the uniform linear speed $v$:

$$
v = \frac{2\pi r}{t} = \frac{20\pi\text{ cm}}{4\text{ s}} = 5\pi\text{ cm/s}
$$

**Step 3:** Since speed is constant, $a_t = 0$. The total acceleration is purely centripetal:

$$
a = a_c = \frac{v^2}{r} = \frac{(5\pi\text{ cm/s})^2}{10\text{ cm}} = \frac{25\pi^2}{10}\text{ cm/s}^2 = 2.5\pi^2\text{ cm/s}^2
$$

---

### Example 2: Time-Dependent Speed ($v = 4t$)

A particle moves in a circle of radius $2.0\text{ cm}$ at a speed given by $v = 4t$, where $v$ is in $\text{cm/s}$ and $t$ is in seconds.
1. Find the tangential acceleration at $t = 1\text{ s}$.
2. Find the total acceleration at $t = 1\text{ s}$.

**Idea / Strategy:** Differentiate the speed function $v(t)$ with respect to $t$ to get $a_t$. Evaluate $v$ at $t = 1\text{ s}$ to find $a_c = \frac{v^2}{R}$, then combine $a_t$ and $a_c$ using the Pythagorean theorem.

**Step 1:** Find the tangential acceleration by differentiating speed with respect to time:

$$
a_t = \frac{dv}{dt} = \frac{d}{dt}(4t) = 4\text{ cm/s}^2
$$

So at $t = 1\text{ s}$, $a_t = 4\text{ cm/s}^2$.

**Step 2:** Find the speed and centripetal acceleration at $t = 1\text{ s}$:

$$
v = 4(1) = 4\text{ cm/s}
$$

$$
a_c = \frac{v^2}{R} = \frac{(4\text{ cm/s})^2}{2.0\text{ cm}} = \frac{16}{2.0} = 8\text{ cm/s}^2
$$

**Step 3:** Combine $a_t$ and $a_c$ to get the total acceleration:

$$
a = \sqrt{a_t^2 + a_c^2} = \sqrt{(4)^2 + (8)^2} = \sqrt{16 + 64} = \sqrt{80} = 4\sqrt{5}\text{ cm/s}^2
$$

---

### Example 3: Finding the Angle Turned Before Slipping

A particle begins to move from rest with a tangential acceleration of constant magnitude $0.6\text{ m/s}^2$ in a circular path. It slips when its total acceleration becomes $1\text{ m/s}^2$. Find the angle through which it would have turned before it starts to slip.

**Idea / Strategy:** Relate the centripetal acceleration $a_c = \omega^2 R$ to the angle turned $\theta$ using the rotational kinematic equation $\omega^2 = \omega_0^2 + 2\alpha\theta$ and $a_t = \alpha R$. Then substitute into $a_{\text{net}} = \sqrt{a_t^2 + a_c^2}$.

**Step 1:** Express $a_c$ in terms of $a_t$ and $\theta$. Since the particle begins from rest ($\omega_0 = 0$) with constant tangential acceleration (so $\alpha$ is constant):

$$
\omega^2 = \omega_0^2 + 2\alpha\theta \implies \omega^2 = 2\alpha\theta
$$

Multiplying both sides by the radius $R$:

$$
a_c = \omega^2 R = 2(\alpha R)\theta = 2 a_t \theta
$$

**Step 2:** Substitute $a_t = 0.6\text{ m/s}^2$ into $a_c$:

$$
a_c = 2(0.6)\theta = 1.2\theta\text{ m/s}^2
$$

**Step 3:** Use the total acceleration $a_{\text{net}} = 1\text{ m/s}^2$ to solve for $\theta$:

$$
a_{\text{net}} = \sqrt{a_t^2 + a_c^2}
$$

$$
1 = \sqrt{(0.6)^2 + (1.2\theta)^2} = \sqrt{0.36 + (1.2\theta)^2}
$$

Squaring both sides:

$$
1 - 0.36 = (1.2\theta)^2 \implies 0.64 = (1.2\theta)^2
$$

Taking the positive square root (since $\theta > 0$):

$$
1.2\theta = 0.8 \implies \theta = \frac{0.8}{1.2} = \frac{2}{3}\text{ rad}
$$

---

### Example 4: Time When Tangential and Centripetal Accelerations Are Equal

A particle is moving with a constant angular acceleration of $4\text{ rad/s}^2$ in a circular path. At time $t = 0$, the particle was at rest. Find the time at which the magnitudes of centripetal acceleration and tangential acceleration are equal.

**Idea / Strategy:** Express both $a_t$ and $a_c$ in terms of $\alpha$, $R$, and $t$. Set $|a_t| = |a_c|$ and notice that $R$ cancels out, letting us solve directly for $t$.

**Step 1:** Write the tangential acceleration:

$$
a_t = \alpha R
$$

**Step 2:** Find the speed $v$ at time $t$ starting from rest ($v_0 = 0$):

$$
v = 0 + a_t t = \alpha R t
$$

**Step 3:** Substitute $v$ into the centripetal acceleration formula:

$$
a_c = \frac{v^2}{R} = \frac{(\alpha R t)^2}{R} = \frac{\alpha^2 R^2 t^2}{R} = \alpha^2 R t^2
$$

**Step 4:** Set $|a_t| = |a_c|$ and solve for $t$:

$$
\alpha R = \alpha^2 R t^2
$$

Dividing both sides by $\alpha R$:

$$
1 = \alpha t^2 \implies t^2 = \frac{1}{\alpha}
$$

Substituting $\alpha = 4\text{ rad/s}^2$:

$$
t^2 = \frac{1}{4} \implies t = \frac{1}{2}\text{ s}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Tangential acceleration (scalar) | $a_t = \frac{dv}{dt} = \frac{d\|\vec{v}\|}{dt} = \alpha r$ | Rate of change of speed along the tangent ($\text{m/s}^2$) |
| Tangential acceleration (vector) | $\vec{a}_t = \vec{\alpha} \times \vec{r}$ | Vector along tangent; parallel to $\vec{v}$ speeds up, antiparallel slows down ($\text{m/s}^2$) |
| Centripetal / radial / normal acceleration | $a_c = a_r = a_n = \frac{v^2}{r} = \omega^2 r$ | Acceleration directed toward the center; changes direction of $\vec{v}$ ($\text{m/s}^2$) |
| Total acceleration (vector) | $\vec{a} = \frac{d\vec{v}}{dt} = \vec{a}_r + \vec{a}_t$ | Net acceleration vector ($\text{m/s}^2$) |
| Total acceleration (magnitude) | $a_{\text{net}} = \sqrt{a_t^2 + a_n^2}$ | Magnitude of $\frac{d\vec{v}}{dt}$ ($\text{m/s}^2$) |
| Direction of total acceleration | $\tan\theta = \frac{a_t}{a_n}$ | Angle $\theta$ made by $\vec{a}_{\text{net}}$ with $\vec{a}_n$ (dimensionless ratio) |

---

## Common Mistakes and JEE Traps

1. **Wrong:** Assuming $\left|\frac{d\vec{v}}{dt}\right| = \frac{d|\vec{v}|}{dt}$ in circular motion.
   **Right:** $\left|\frac{d\vec{v}}{dt}\right|$ is the magnitude of the *total* acceleration $\sqrt{a_t^2 + a_n^2}$, whereas $\frac{d|\vec{v}|}{dt}$ is only the *tangential* acceleration $a_t$.

2. **Wrong:** Thinking $a_c = \frac{v^2}{r}$ only applies to uniform circular motion.
   **Right:** Even when speed is changing, the instantaneous centripetal acceleration is still $a_c = \frac{v^2}{r}$ using the instantaneous speed $v$ at that moment.

3. **Wrong:** Treating centripetal acceleration as constant when speed is constant.
   **Right:** Centripetal acceleration is *always variable* as a vector because its direction continuously changes to point toward the center.

4. **Wrong:** Writing $\tan\theta = \frac{a_n}{a_t}$ when asked for the angle $\theta$ with the radial (normal) direction.
   **Right:** $\theta$ is measured from $\vec{a}_n$ toward $\vec{a}_{\text{net}}$, so the opposite side is $a_t$ and the adjacent side is $a_n$, giving $\tan\theta = \frac{a_t}{a_n}$.

---

## Quick Check (Try It Yourself)

1. A particle moves in a circle of radius $5\text{ m}$ at a constant speed of $10\text{ m/s}$. Find its tangential acceleration $a_t$, centripetal acceleration $a_c$, and total acceleration $a_{\text{net}}$.

<details>
<summary>Show Answer & Explanation</summary>

Since the speed is constant, the rate of change of speed is zero:

$$a_t = \frac{dv}{dt} = 0\text{ m/s}^2$$

The centripetal acceleration is:

$$a_c = \frac{v^2}{r} = \frac{10^2}{5} = 20\text{ m/s}^2$$

Therefore, the total acceleration is:

$$a_{\text{net}} = \sqrt{a_t^2 + a_c^2} = \sqrt{0^2 + 20^2} = 20\text{ m/s}^2$$

</details>

2. A particle moves in a circle of radius $4\text{ m}$ with speed $v = 2t$, where $v$ is in $\text{m/s}$ and $t$ is in seconds. Find the magnitude of its total acceleration at $t = 2\text{ s}$.

<details>
<summary>Show Answer & Explanation</summary>

First, find the tangential acceleration:

$$a_t = \frac{dv}{dt} = \frac{d}{dt}(2t) = 2\text{ m/s}^2$$

At $t = 2\text{ s}$, the speed is $v = 2(2) = 4\text{ m/s}$, so the centripetal acceleration is:

$$a_c = \frac{v^2}{r} = \frac{4^2}{4} = 4\text{ m/s}^2$$

Combining both components:

$$a_{\text{net}} = \sqrt{a_t^2 + a_c^2} = \sqrt{2^2 + 4^2} = \sqrt{20} = 2\sqrt{5}\text{ m/s}^2$$

</details>

3. A particle starts from rest on a circular path with constant angular acceleration $\alpha = 2\text{ rad/s}^2$. At what time $t$ will the angle $\theta$ between the total acceleration vector and the radial acceleration vector be $45^\circ$?

<details>
<summary>Show Answer & Explanation</summary>

The angle $\theta$ between $\vec{a}_{\text{net}}$ and $\vec{a}_n$ satisfies $\tan\theta = \frac{a_t}{a_n}$. For $\theta = 45^\circ$, $\tan 45^\circ = 1$, which means $a_t = a_n$.

Using $a_t = \alpha r$ and $v = \alpha r t$ (since the particle starts from rest):

$$
a_n = \frac{v^2}{r} = \frac{(\alpha r t)^2}{r} = \alpha^2 r t^2
$$

Setting $a_t = a_n$:

$$
\alpha r = \alpha^2 r t^2 \implies t^2 = \frac{1}{\alpha} = \frac{1}{2} \implies t = \frac{1}{\sqrt{2}}\text{ s}
$$

</details>

