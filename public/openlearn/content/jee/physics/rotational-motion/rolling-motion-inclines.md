# Pure Rolling Motion and Rolling on an Inclined Plane

## Introduction

Have you ever wondered why a bicycle wheel moves forward smoothly without leaving skid marks on the road, or why a solid ball beats a hollow hoop in a race down a ramp even when both have the same mass and radius? Both phenomena are governed by **pure rolling motion**, one of the most elegant combinations of linear and rotational mechanics in physics.

Think of a car tire rolling along dry asphalt. At the exact instant a piece of rubber touches the road, it does not slide across the pavement it briefly presses down at rest relative to the ground and then lifts off, while the top of the tire rushes forward at twice the speed of the car. Understanding this interplay between forward translation and spin allows engineers to design efficient vehicles, bearings, and braking systems.

Before diving in, make sure you are comfortable with:
- Basic linear kinematics ($v = u + at$, $s = ut + \frac{1}{2}at^2$)
- Moment of inertia $I = mK^2$ and radius of gyration $K$
- Torque ($\tau = I\alpha$) and conservation of mechanical energy

---

## Pure Rolling (Rolling Without Slipping)

When a rigid body translates (moves linearly) and rotates at the same time, its motion is called **rolling**. The velocity of the center of mass $\vec{v}_{CM}$ describes the linear translation, while the angular velocity $\vec{\omega}$ describes the rotation about the center of mass.

![Diagram showing pure rolling as a superposition of pure translation and pure rotation with velocity vectors at top, center, and bottom](assets/crtm-decomposition.webp)
*Figure: Pure rolling is the vector sum of uniform translation ($v_{CM}$) and pure rotation ($\omega R$), producing zero velocity at the contact point and $2v_{CM}$ at the top.*

If the body rolls over a surface without any relative sliding at the point of contact, the motion is called **pure rolling** (or **rolling without slipping**).

### The No-Slip Condition

For any point on a rolling rigid body, its velocity relative to the surface is the vector sum of the center-of-mass velocity and the tangential velocity due to rotation about the center of mass:

$$
\vec{v} = \vec{v}_{CM} + \vec{\omega} \times \vec{R}
$$

At the **point of contact** $P$ with a stationary surface, pure rolling requires that the velocity of $P$ relative to the surface is zero:

$$
\vec{v}_{CM} + \vec{\omega} \times \vec{R} = 0
$$

For a circular body of radius $R$ rolling forward with speed $v_{CM}$ and rotating clockwise with angular speed $\omega$, the tangential speed at the bottom ($\omega R$) points backward and cancels the forward velocity $v_{CM}$. This gives the fundamental kinematic constraints of pure rolling on a stationary surface:

$$
v_{CM} = \omega R
$$

Differentiating with respect to time gives the acceleration constraint for pure rolling:

$$
a_{CM} = \alpha R
$$

### Velocity Profile of Points on a Rolling Body

Because every point on a rolling wheel shares the forward velocity $\vec{v}_{CM}$ and adds its own rotational velocity $\vec{\omega} \times \vec{r}$ (of magnitude $\omega R = v_{CM}$ on the rim), different points on the rim move at completely different speeds relative to the ground:

- **Bottom (point of contact $P$):** The forward velocity $v_{CM}$ and backward rotational speed $\omega R$ cancel out, so $v_P = 0$. The contact point is at **instantaneous rest**, meaning it acts as the **Instantaneous Axis of Rotation (IAR)**.
- **Center of mass ($C$):** Has zero rotational velocity about itself, so $v_C = v_{CM} = \omega R$ forward.
- **Top point ($A$):** Both $v_{CM}$ and $\omega R$ point forward, so they add up to $v_A = v_{CM} + \omega R = 2v_{CM} = 2\omega R$.
- **Horizontal sides ($E$ and $F$):** The rotational velocity $\omega R = v_{CM}$ points vertically (downward on the front side, upward on the rear side), perpendicular to the horizontal $v_{CM}$. By the Pythagorean theorem, $v_E = v_F = \sqrt{v_{CM}^2 + v_{CM}^2} = \sqrt{2}\,v_{CM}$.

For any general point on the rim located at an angle $\theta$ measured clockwise from the topmost point, the angle between $\vec{v}_{CM}$ and the tangential velocity $\omega R$ is $\theta$. Their resultant speed is:

$$
v_{\text{net}} = \sqrt{v_{CM}^2 + (\omega R)^2 + 2 v_{CM}(\omega R)\cos\theta}
$$

Using $v_{CM} = \omega R = v$ and the trigonometric identity $1 + \cos\theta = 2\cos^2(\theta/2)$:

$$
v_{\text{net}} = \sqrt{2v^2(1 + \cos\theta)} = 2v\cos\left(\frac{\theta}{2}\right)
$$

Notice how this single formula reproduces every special case: $\theta = 0^\circ$ (top) gives $2v$, $\theta = 90^\circ$ (sides) gives $\sqrt{2}\,v$, and $\theta = 180^\circ$ (bottom) gives $0$.

| Position on Rim | Angle $\theta$ from Top | Speed Relative to Ground | Direction |
| :--- | :--- | :--- | :--- |
| Topmost point ($A$) | $0^\circ$ | $2v_{CM}$ | Forward (horizontal) |
| Horizontal sides ($E, F$) | $90^\circ$ | $\sqrt{2}\,v_{CM}$ | $45^\circ$ below/above horizontal |
| Center of mass ($C$) |   | $v_{CM}$ | Forward (horizontal) |
| Contact point ($P$) | $180^\circ$ | $0$ | Instantaneously at rest |

---

## Rolling Kinetic Energy and Energy Partition

A rolling body stores kinetic energy in two ways: the forward motion of its center of mass (**translational kinetic energy**) and its spin about the center of mass (**rotational kinetic energy**).

![Moments of inertia formulas for basic rigid body shapes including ring, disc, cylinder, and spheres](assets/moments-of-inertia-shapes.webp)
*Figure: Standard moments of inertia for common symmetric bodies, which determine the ratio $K^2/R^2$ used in rolling kinetic energy and incline acceleration.*

$$
E_{\text{total}} = E_{\text{trans}} + E_{\text{rot}} = \frac{1}{2}mv^2 + \frac{1}{2}I_{CM}\omega^2
$$

Using $I_{CM} = mK^2$ (where $K$ is the radius of gyration) and the pure rolling condition $\omega = v/R$:

$$
E_{\text{total}} = \frac{1}{2}mv^2 + \frac{1}{2}mK^2\left(\frac{v^2}{R^2}\right) = \frac{1}{2}mv^2\left(1 + \frac{K^2}{R^2}\right)
$$

### Energy Partition Ratio

Because both $E_{\text{trans}}$ and $E_{\text{rot}}$ are proportional to $\frac{1}{2}mv^2$, the ratio of translational, rotational, and total kinetic energy depends **only** on the geometric factor $K^2/R^2$:

$$
E_{\text{trans}} : E_{\text{rot}} : E_{\text{total}} = 1 : \frac{K^2}{R^2} : \left(1 + \frac{K^2}{R^2}\right)
$$

Bodies with mass concentrated near the rim (larger $K^2/R^2$) lock a larger fraction of their energy into rotation, while bodies with mass concentrated near the center (smaller $K^2/R^2$) keep most of their energy in forward translation.

| Body | $\dfrac{K^2}{R^2}$ | $\dfrac{E_{\text{trans}}}{E_{\text{rot}}} = \dfrac{1}{K^2/R^2}$ | $\dfrac{E_{\text{trans}}}{E_{\text{total}}} = \dfrac{1}{1 + K^2/R^2}$ | $\dfrac{E_{\text{rot}}}{E_{\text{total}}} = \dfrac{K^2/R^2}{1 + K^2/R^2}$ |
| :--- | :---: | :---: | :---: | :---: |
| Ring | $1$ | $1$ | $\dfrac{1}{2}$ | $\dfrac{1}{2}$ |
| Disc | $\dfrac{1}{2}$ | $2$ | $\dfrac{2}{3}$ | $\dfrac{1}{3}$ |
| Solid sphere | $\dfrac{2}{5}$ | $\dfrac{5}{2}$ | $\dfrac{5}{7}$ | $\dfrac{2}{7}$ |
| Spherical shell | $\dfrac{2}{3}$ | $\dfrac{3}{2}$ | $\dfrac{3}{5}$ | $\dfrac{2}{5}$ |
| Solid cylinder | $\dfrac{1}{2}$ | $2$ | $\dfrac{2}{3}$ | $\dfrac{1}{3}$ |
| Hollow cylinder | $1$ | $1$ | $\dfrac{1}{2}$ | $\dfrac{1}{2}$ |

---

## Rolling Under External Forces

When a horizontal force $F$ pushes or pulls a rolling body on a rough surface, **static friction** $f_s$ adjusts automatically (in both magnitude and direction) to maintain $a_{CM} = \alpha R$ as long as the required friction does not exceed $\mu_s N$.

### Force $F$ Applied at the Top of a Disc

Suppose a constant horizontal force $F$ acts tangentially to the right at the highest point $B$ of a uniform disc of mass $m$ and radius $r$ on a rough horizontal surface. Because $F$ tends to spin the disc faster than it translates, the bottom point $A$ tends to slip to the left, so static friction $f$ acts **to the right** (forward).

Writing the equations of motion for translation and rotation about the center $C$ (with $I = \frac{1}{2}mr^2$ and $a = \alpha r$):

$$
F + f = ma
$$

$$
Fr - fr = I\alpha = \left(\frac{1}{2}mr^2\right)\left(\frac{a}{r}\right) \implies F - f = \frac{1}{2}ma
$$

Adding these two equations eliminates $f$:

$$
2F = \frac{3}{2}ma \implies a_C = \frac{4F}{3m}
$$

Now we can find the acceleration of the contact point $A$ and the top point $B$:
- **Contact point $A$:** $a_A = a_C - \alpha r = 0$ (tangentially, no slipping).
- **Top point $B$:** $a_B = a_C + \alpha r = a_C + a_C = 2a_C = \frac{8F}{3m}$.

### Point of Percussion (Zero Static Friction)

Is there a special height $x$ above the center of mass where a horizontal force $F$ produces pure rolling **without** needing any static friction at all? Let's find out.

Suppose a horizontal force $F$ acts at a distance $x$ above the center of mass $C$ of a body of mass $m$, radius $R$, and centroidal moment of inertia $I_{CM}$. With $f = 0$:

$$
F = ma \quad \text{and} \quad Fx = I_{CM}\alpha
$$

Applying the pure rolling condition $a = \alpha R$:

$$
max = I_{CM}\left(\frac{a}{R}\right) \implies x = \frac{I_{CM}}{mR}
$$

This special point $P$ at height $x = \frac{I_{CM}}{mR}$ above the center of mass is called the **point of percussion**. The direction of static friction required for pure rolling depends on where $F$ is applied relative to $P$:
- **At $P$ ($x = \frac{I_{CM}}{mR}$):** Static friction is **zero** ($f_s = 0$).
- **Above $P$ ($x > \frac{I_{CM}}{mR}$):** $F$ produces excess angular acceleration, so static friction acts in the **forward** direction.
- **Below $P$ ($x < \frac{I_{CM}}{mR}$):** $F$ produces excess linear acceleration, so static friction acts in the **backward** direction.

### Cord Wound Around a Cylinder Pulled by $F$

Consider a thin, light cord wound around the top of a uniform cylinder of radius $r$ resting on rough horizontal ground, with its free end pulled horizontally by a constant force $F$.

In pure rolling, the contact point $P$ is at instantaneous rest, the center $C$ moves with velocity $v_C = \omega r$, and the top point $A$ moves with velocity $v_A = 2v_C = 2\omega r$. Because the cord is inextensible, the displacement of its free end equals the displacement of the top point $A$. Therefore, when the center of the cylinder shifts forward by distance $x$, **the free end of the cord shifts by distance $2x$**.

This gives the work done by every force acting on the cylinder during displacement $x$:
- **Weight ($W_g$):** $0$ (vertical weight is perpendicular to horizontal displacement $x$).
- **Normal reaction ($W_N$):** $0$ (acts on the contact point, which is at instantaneous rest).
- **Static friction ($W_{f_s}$):** $0$ (acts on the contact point, which is at instantaneous rest).
- **Tension in the cord ($W_T = W_F$):** $dW_T = T(v_A\,dt) = F(2v_C\,dt)$, so over center displacement $x$:

$$
W_T = W_F = 2Fx
$$

---

## Rolling on an Inclined Plane

When a circular rigid body of mass $m$, radius $R$, and radius of gyration $K$ is released from rest on a rough inclined plane of angle $\theta$ and vertical height $h$ (inclined length $s = h/\sin\theta$), gravity pulls it down while static friction provides the torque needed to spin it.

### Velocity at the Bottom ($v_R$)

Because static friction acts at the instantaneous rest point, it does **zero work**. Mechanical energy is conserved as the body descends vertical height $h$:

$$
mgh = \frac{1}{2}mv_R^2 + \frac{1}{2}I_{CM}\omega^2 = \frac{1}{2}mv_R^2\left(1 + \frac{K^2}{R^2}\right)
$$

Solving for the rolling velocity $v_R$ at the bottom (and substituting $h = s\sin\theta$):

$$
v_R = \sqrt{\frac{2gh}{1 + \frac{K^2}{R^2}}} = \sqrt{\frac{2gs\sin\theta}{1 + \frac{K^2}{R^2}}}
$$

### Acceleration Down the Incline ($a_R$)

Using $v_R^2 = 2a_R s$ (since initial velocity $u = 0$):

$$
\frac{2gs\sin\theta}{1 + \frac{K^2}{R^2}} = 2a_R s \implies a_R = \frac{g\sin\theta}{1 + \frac{K^2}{R^2}}
$$

We can also derive this directly from Newton's laws:
- Translation along the incline: $mg\sin\theta - f = ma_R$
- Rotation about the center: $fR = I\alpha = mK^2\left(\frac{a_R}{R}\right) \implies f = \frac{mK^2 a_R}{R^2}$

Substituting $f$ into the translation equation gives $a_R = \frac{g\sin\theta}{1 + K^2/R^2}$.

### Time of Descent ($t_R$)

From $s = \frac{1}{2}a_R t_R^2$ with $s = \frac{h}{\sin\theta}$:

$$
t_R = \sqrt{\frac{2s}{a_R}} = \sqrt{\frac{2h}{g\sin^2\theta}\left(1 + \frac{K^2}{R^2}\right)} = \frac{1}{\sin\theta}\sqrt{\frac{2h}{g}\left(1 + \frac{K^2}{R^2}\right)}
$$

### Static Friction and Minimum Coefficient of Friction ($\mu_{\min}$)

Substituting $a_R$ into $f = \frac{mK^2 a_R}{R^2}$ gives the static friction acting up the incline:

$$
f = \frac{mK^2}{R^2}\left(\frac{g\sin\theta}{1 + K^2/R^2}\right) = \frac{mg\sin\theta}{1 + \frac{R^2}{K^2}}
$$

For pure rolling without slipping, we require $f \le \mu N = \mu mg\cos\theta$:

$$
\frac{mg\sin\theta}{1 + \frac{R^2}{K^2}} \le \mu mg\cos\theta \implies \mu \ge \frac{\tan\theta}{1 + \frac{R^2}{K^2}}
$$

Thus, the minimum coefficient of static friction required for pure rolling is:

$$
\mu_{\min} = \frac{\tan\theta}{1 + \frac{R^2}{K^2}}
$$

### Comparison: Rolling vs. Sliding

If a body slides down a frictionless incline of the same height $h$ and angle $\theta$, there is no rotation ($K^2/R^2 = 0$), giving $v_S = \sqrt{2gh}$, $a_S = g\sin\theta$, and $t_S = \frac{1}{\sin\theta}\sqrt{\frac{2h}{g}}$. Comparing rolling with sliding:
- **Velocity:** $v_S > v_R$ (rolling converts some potential energy into rotation)
- **Acceleration:** $a_S > a_R$
- **Time of descent:** $t_R > t_S$ (rolling takes longer to reach the bottom)

Comparing different rolling shapes down the same incline (solid sphere $K^2/R^2 = 2/5$, solid cylinder $1/2$, hollow sphere $2/3$, hollow cylinder $1$):
- **Acceleration (decreasing order):** $a_{\text{solid sphere}} > a_{\text{solid cylinder}} > a_{\text{hollow sphere}} > a_{\text{hollow cylinder}}$
- **Required friction force (decreasing order):** $f_{\text{hollow cylinder}} > f_{\text{hollow sphere}} > f_{\text{solid cylinder}} > f_{\text{solid sphere}}$
- **Minimum $\mu$ required (decreasing order):** $\mu_{\text{hollow cylinder}} > \mu_{\text{hollow sphere}} > \mu_{\text{solid cylinder}} > \mu_{\text{solid sphere}}$

---

## Worked Examples

### Example 1: Velocity of a Point on a Rolling Cylinder

A cylinder of radius $R = 5\text{ m}$ rolls without slipping on a horizontal surface. The velocity of its center $C$ is $\vec{v}_C = 25\hat{i}\text{ m/s}$. Find its angular velocity and the velocity of point $A$ on the rim located at $37^\circ$ above the negative $x$-axis from $C$.

**Idea / Strategy:** Use the pure rolling condition $\vec{v}_C = \vec{\omega} \times \vec{r}_{C/P}$ to find $\vec{\omega}$, then apply $\vec{v}_A = \vec{v}_C + \vec{\omega} \times \vec{CA}$.

**Step 1: Find the angular velocity $\vec{\omega}$.**
The position vector of center $C$ relative to contact point $P$ is $\vec{r}_{C/P} = 5\hat{j}\text{ m}$. Let $\vec{\omega} = \omega\hat{k}$:

$$
25\hat{i} = (\omega\hat{k}) \times (5\hat{j}) = -5\omega\hat{i} \implies \omega = -5\text{ rad/s}
$$

So $\vec{\omega} = -5\hat{k}\text{ rad/s}$ (clockwise rotation).

**Step 2: Find the position vector $\vec{CA}$.**
Point $A$ is at radius $5\text{ m}$ and angle $37^\circ$ above the negative $x$-axis ($\cos 37^\circ = 4/5$, $\sin 37^\circ = 3/5$):

$$
\vec{CA} = (-5\cos 37^\circ)\hat{i} + (5\sin 37^\circ)\hat{j} = -4\hat{i} + 3\hat{j}\text{ m}
$$

**Step 3: Compute $\vec{v}_A$.**

$$
\vec{v}_A = \vec{v}_C + \vec{\omega} \times \vec{CA} = 25\hat{i} + (-5\hat{k}) \times (-4\hat{i} + 3\hat{j})
$$

$$
\vec{v}_A = 25\hat{i} + 20\hat{j} + 15\hat{i} = (40\hat{i} + 20\hat{j})\text{ m/s}
$$

---

### Example 2: Total Kinetic Energy of a Rolling Sphere

A uniform solid sphere of mass $200\text{ g}$ rolls without slipping on a plane surface so that its center moves at a speed of $2.00\text{ cm/s}$. Find its total kinetic energy.

**Idea / Strategy:** Convert all quantities to SI units, then use $K = \frac{1}{2}Mv_{CM}^2\left(1 + \frac{K^2}{R^2}\right)$ with $\frac{K^2}{R^2} = \frac{2}{5}$ for a solid sphere.

**Step 1: Convert to SI units.**
- $M = 200\text{ g} = 0.200\text{ kg}$
- $v_{CM} = 2.00\text{ cm/s} = 0.02\text{ m/s}$

**Step 2: Calculate total kinetic energy.**

$$
K = \frac{1}{2}I_{CM}\omega^2 + \frac{1}{2}Mv_{CM}^2 = \frac{1}{2}\left(\frac{2}{5}MR^2\right)\left(\frac{v_{CM}}{R}\right)^2 + \frac{1}{2}Mv_{CM}^2
$$

$$
K = \frac{1}{5}Mv_{CM}^2 + \frac{1}{2}Mv_{CM}^2 = \frac{7}{10}Mv_{CM}^2
$$

$$
K = \frac{7}{10}(0.200\text{ kg})(0.02\text{ m/s})^2 = 5.6 \times 10^{-5}\text{ J}
$$

---

### Example 3: Disc Confined Between Two Moving Plates

A disc of radius $r$ is confined to roll without slipping between two horizontal plates $A$ (top) and $B$ (bottom). Plate $A$ moves to the left with speed $v$, and plate $B$ moves to the right with speed $3v$. Find the linear velocity $v_0$ of the center of the disc (to the right) and its angular velocity $\omega_0$ (counter-clockwise).

**Idea / Strategy:** Apply the no-slip condition at both contact points $A$ and $B$ by matching the velocity of the disc's rim point to the velocity of the plate touching it.

**Step 1: Write the no-slip equation at top plate $A$.**
With counter-clockwise $\omega_0$, the top of the disc has rotational speed $\omega_0 r$ to the left and translational speed $v_0$ to the right. Since plate $A$ moves left at speed $v$:

$$
\omega_0 r - v_0 = v \quad \text{--- (1)}
$$

**Step 2: Write the no-slip equation at bottom plate $B$.**
At the bottom, both $\omega_0 r$ and $v_0$ point to the right. Since plate $B$ moves right at speed $3v$:

$$
\omega_0 r + v_0 = 3v \quad \text{--- (2)}
$$

**Step 3: Solve simultaneously.**
Adding equations (1) and (2):

$$
2\omega_0 r = 4v \implies \omega_0 = \frac{2v}{r}
$$

Substituting $\omega_0 r = 2v$ into equation (1):

$$
2v - v_0 = v \implies v_0 = v
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Pure rolling condition | $v_{CM} = \omega R$, $a_{CM} = \alpha R$ | Zero velocity/acceleration of contact point ($\text{m/s}$, $\text{m/s}^2$) |
| Rim point speed | $v_{\text{net}} = 2v_{CM}\cos(\theta/2)$ | Speed at angle $\theta$ from top ($\text{m/s}$) |
| Rolling kinetic energy | $E = \dfrac{1}{2}mv^2\left(1 + \dfrac{K^2}{R^2}\right)$ | Total translational + rotational KE ($\text{J}$) |
| Point of percussion | $x = \dfrac{I_{CM}}{mR}$ | Height above CM for $f_s = 0$ ($\text{m}$) |
| Incline velocity | $v_R = \sqrt{\dfrac{2gh}{1 + K^2/R^2}}$ | Speed at bottom of height $h$ ($\text{m/s}$) |
| Incline acceleration | $a_R = \dfrac{g\sin\theta}{1 + K^2/R^2}$ | Center-of-mass acceleration ($\text{m/s}^2$) |
| Incline descent time | $t_R = \dfrac{1}{\sin\theta}\sqrt{\dfrac{2h}{g}\left(1 + \dfrac{K^2}{R^2}\right)}$ | Time to reach bottom ($\text{s}$) |
| Incline friction force | $f = \dfrac{mg\sin\theta}{1 + R^2/K^2}$ | Static friction up the incline ($\text{N}$) |
| Minimum $\mu$ on incline | $\mu_{\min} = \dfrac{\tan\theta}{1 + R^2/K^2}$ | Minimum static friction coefficient (dimensionless) |

---

## Common Mistakes and JEE Traps

- **Trap 1: Assuming static friction always opposes motion or equals $\mu N$.**
  *Wrong:* Setting $f = \mu mg\cos\theta$ on an incline or assuming $f$ always points backward on a flat surface.
  *Right:* Static friction is self-adjusting. On a flat surface under an external force $F$, it can point forward, backward, or be zero (at the point of percussion $x = I_{CM}/(mR)$). It equals $\mu N$ only at the verge of slipping.

- **Trap 2: Forgetting that the free end of a wound cord moves $2x$.**
  *Wrong:* Computing work done by pulling a cord attached to the top of a rolling cylinder as $W = Fx$.
  *Right:* The top point moves at $2v_{CM}$, so when the center shifts by $x$, the cord's free end shifts by $2x$, giving $W_F = 2Fx$.

- **Trap 3: Confusing $K^2/R^2$ with $R^2/K^2$ in the friction formula.**
  *Wrong:* Writing $\mu_{\min} = \frac{\tan\theta}{1 + K^2/R^2}$.
  *Right:* The denominator for $f$ and $\mu_{\min}$ has $1 + \frac{R^2}{K^2}$ (not $1 + \frac{K^2}{R^2}$). As a quick check, a ring ($K^2/R^2 = 1$) needs $\mu_{\min} = \frac{1}{2}\tan\theta$, which is greater than a solid sphere ($K^2/R^2 = 2/5 \implies \mu_{\min} = \frac{2}{7}\tan\theta$).

---

## Quick Check (Try It Yourself)

1. A solid cylinder of mass $m$ and radius $R$ rolls without slipping with center-of-mass speed $v$. What percentage of its total kinetic energy is rotational?

<details>
<summary>Show Answer & Explanation</summary>

For a solid cylinder, $\frac{K^2}{R^2} = \frac{1}{2}$. The fraction of total kinetic energy that is rotational is:

$$\frac{E_{\text{rot}}}{E_{\text{total}}} = \frac{K^2/R^2}{1 + K^2/R^2} = \frac{1/2}{1 + 1/2} = \frac{1}{3} \approx 33.3\%$$

</details>

2. A uniform solid sphere of mass $m$ and radius $R$ is pulled horizontally by a force $F$ applied at height $h$ above the center of mass on a rough horizontal floor. For what value of $h$ is the static friction zero?

<details>
<summary>Show Answer & Explanation</summary>

Static friction is zero when the force acts at the point of percussion:

$$h = \frac{I_{CM}}{mR} = \frac{\frac{2}{5}mR^2}{mR} = \frac{2}{5}R$$

</details>

3. A ring and a disc of the same mass and radius are released from rest from the top of the same rough inclined plane. Both roll without slipping. Which one reaches the bottom with a higher speed, and why?

<details>
<summary>Show Answer & Explanation</summary>

The **disc** reaches the bottom with a higher speed. From $v_R = \sqrt{\frac{2gh}{1 + K^2/R^2}}$:
- For the disc, $K^2/R^2 = 1/2$, so $v_{\text{disc}} = \sqrt{\frac{4}{3}gh}$.
- For the ring, $K^2/R^2 = 1$, so $v_{\text{ring}} = \sqrt{gh}$.

Because the disc has a smaller $K^2/R^2$, less gravitational potential energy is diverted into rotational kinetic energy, leaving more for translation.

</details>

