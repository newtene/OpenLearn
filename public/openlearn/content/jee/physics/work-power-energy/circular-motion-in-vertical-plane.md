## Introduction

Imagine swinging a bucket of water in a vertical circle or riding a roller coaster through a vertical loop. Unlike horizontal circular motion where gravity acts perpendicular to the plane of motion and speed can stay constant motion in a vertical plane constantly battles gravity. As an object rises, gravity slows it down; as it falls, gravity speeds it up. Because both the speed and the direction of gravity relative to the string change at every point, the tension in the string (or normal force on a track) varies continuously around the loop.

Understanding circular motion in a vertical plane helps you predict whether a particle will complete a full loop, lose tension and fall off its circular path, or simply swing back and forth like a pendulum.

**Prerequisites:** Before diving in, you should be comfortable with Newton's second law, centripetal force ($\frac{mv^2}{R}$), resolving vectors into components, and the conservation of mechanical energy (or the work-energy theorem).

## Particle in a Vertical Circle: Setup and Core Equations

Consider a particle of mass $m$ attached to a light, inextensible string of length $R$, moving in a vertical circle of radius $R$ about a fixed point $O$. Suppose the particle is given a horizontal speed $u$ at the lowest point $A$ of the circle.

![Free-body diagram of a bob on a string at angle theta showing tension T and weight mg resolved into radial and tangential components](content/jee/physics/simple-harmonic-motion-shm/assets/pendulum-forces.webp)
*Figure: Free-body diagram of a particle on a string at angle theta from the vertical, showing tension T and weight mg resolved into radial (mg cos theta) and tangential (mg sin theta) components.*

As the particle moves upward to a general point $P$ where the string makes an angle $\theta$ with the downward vertical, its speed drops to $v$ because it gains gravitational potential energy.

### Height and Speed Relation

Before writing the energy equation, we need to express the vertical height $h$ gained by the particle above the lowest point $A$ in terms of the radius $R$ and angle $\theta$. Dropping a perpendicular from $P$ to the vertical diameter gives a vertical distance $R\cos\theta$ below the center $O$. Therefore, the height $h$ above the lowest point $A$ is:

$$
h = R(1 - \cos\theta)
$$

Since only gravity and string tension act on the particle and tension is always perpendicular to the instantaneous displacement, so it does zero work mechanical energy is conserved between the lowest point $A$ and point $P$:

$$
\frac{1}{2}m(u^2 - v^2) = mgh
$$

Dividing both sides by $\frac{1}{2}m$ and rearranging gives the speed $v$ at height $h$:

$$
v^2 = u^2 - 2gh
$$

### Tension in the String

At point $P$, two forces act on the particle: the tension $T$ directed toward the center $O$, and the weight $mg$ acting vertically downward. Resolving $mg$ along the radial and tangential directions gives $mg\cos\theta$ radially outward (away from $O$) and $mg\sin\theta$ tangentially downward.

The net inward radial force provides the required centripetal acceleration $\frac{v^2}{R}$:

$$
T - mg\cos\theta = \frac{mv^2}{R}
$$

### Maximum and Minimum Tension

Because the speed $v$ decreases as the particle climbs higher, both $\frac{mv^2}{R}$ and $\cos\theta$ decrease with height. Consequently:

- **Maximum tension** occurs at the **lowest point** ($\theta = 0^\circ$, $\cos\theta = 1$, speed $u$):

$$
T_{\max} = \frac{mu^2}{R} + mg
$$

- **Minimum tension** occurs at the **highest point** ($\theta = 180^\circ$, $\cos\theta = -1$, speed $v'$):

$$
T_{\min} = \frac{mv'^2}{R} - mg
$$

## Three Regimes of Motion

Depending on the launch speed $u$ at the lowest point, the particle's motion falls into one of three distinct regimes. The key question is: does the string go slack ($T = 0$) before the particle stops ($v = 0$), or does the particle stop first?

```mermaid
flowchart TD
    A["Launch speed u at lowest point"] --> B{"Is u >= sqrt(5gR)?"}
    B -- Yes --> C["Loops the loop (T >= 0 everywhere)"]
    B -- No --> D{"Is u > sqrt(2gR)?"}
    D -- Yes --> E["Leaves the circle in upper half (90 deg < theta < 180 deg) -> Parabolic path"]
    D -- No --> F["Oscillates in lower half (0 < theta <= 90 deg, h <= R)"]
```

### Condition of Looping the Loop ($u \ge \sqrt{5gR}$)

For the particle to complete the full vertical circle, the string must remain taut ($T \ge 0$) even at the highest point ($\theta = \pi$). Since tension is minimum at the top, checking $T \ge 0$ at the top guarantees $T > 0$ everywhere else.

In the critical (minimum-speed) case, set $T = 0$ at the highest point ($\theta = 180^\circ$, $\cos 180^\circ = -1$):

$$
0 - mg(-1) = \frac{mv_{\min}^2}{R} \implies mg = \frac{mv_{\min}^2}{R}
$$

$$
v_{\min} = \sqrt{gR} \quad \text{(at the highest point)}
$$

Now use energy conservation from the bottom to the top, where $h = 2R$:

$$
u_{\min}^2 = v_{\min}^2 + 2g(2R) = gR + 4gR = 5gR
$$

$$
u_{\min} = \sqrt{5gR}
$$

Thus, if $u \ge \sqrt{5gR}$, the particle completes the circle. In the critical case ($u = \sqrt{5gR}$), the speed at the top is $\sqrt{gR}$ with $T = 0$, and the tension at the lowest point ($\theta = 0^\circ$) is:

$$
T_{\text{bottom}} = \frac{m(5gR)}{R} + mg = 6mg
$$

### Condition of Leaving the Circle ($\sqrt{2gR} < u < \sqrt{5gR}$)

If $u < \sqrt{5gR}$, the particle cannot reach the top with enough speed to keep the string taut, so $T$ drops to zero at some intermediate height.

Let $h_1$ be the height where tension becomes zero ($T = 0$). Setting $T = 0$ in the tension equation gives:

$$
-mg\cos\theta = \frac{mv^2}{R} \implies \cos\theta = -\frac{v^2}{Rg}
$$

Using $v^2 = u^2 - 2gh_1$ and $\cos\theta = 1 - \frac{h_1}{R}$:

$$
1 - \frac{h_1}{R} = \frac{2gh_1 - u^2}{Rg}
$$

Multiplying through by $Rg$:

$$
Rg - gh_1 = 2gh_1 - u^2 \implies 3gh_1 = u^2 + Rg
$$

$$
h_1 = \frac{u^2 + Rg}{3g}
$$

On the other hand, let $h_2$ be the height where the particle's speed would become zero ($v = 0$):

$$
0 = u^2 - 2gh_2 \implies h_2 = \frac{u^2}{2g}
$$

The particle **leaves the circular path** if the string goes slack while the particle is still moving ($T = 0$, $v \ne 0$). This happens when the particle reaches $h_1$ before $h_2$, i.e., $h_1 < h_2$:

$$
\frac{u^2 + Rg}{3g} < \frac{u^2}{2g} \implies 2u^2 + 2Rg < 3u^2 \implies u^2 > 2Rg \implies u > \sqrt{2gR}
$$

Combining this with $u < \sqrt{5gR}$ gives the range $\sqrt{2gR} < u < \sqrt{5gR}$. Substituting $u^2 > 2gR$ into $h_1 = \frac{u^2 + Rg}{3g}$ shows $h_1 > R$, which means the particle always leaves the circle in the **upper half** ($90^\circ < \theta < 180^\circ$). Once the string goes slack, tension is zero and only gravity acts, so the particle follows a **parabolic path** (projectile motion).

### Condition of Oscillation ($0 < u \le \sqrt{2gR}$)

The particle **oscillates** back and forth if its speed drops to zero while the string is still taut ($v = 0$, $T \ne 0$). This occurs when $h_2 < h_1$:

$$
\frac{u^2}{2g} < \frac{u^2 + Rg}{3g} \implies 3u^2 < 2u^2 + 2Rg \implies u < \sqrt{2gR}
$$

In the boundary case $h_1 = h_2$, we get $u = \sqrt{2gR}$, where both tension and velocity become zero simultaneously at $h = R$ ($\theta = 90^\circ$). Thus, for $0 < u \le \sqrt{2gR}$, the maximum height satisfies $h \le R$ ($0^\circ < \theta \le 90^\circ$), and the particle oscillates in the **lower half** of the circle.

### Comparison of the Three Regimes

Before looking at the table, notice how the launch speed $u$ cleanly partitions the motion into three non-overlapping intervals based on the critical thresholds $\sqrt{2gR}$ and $\sqrt{5gR}$.

| Regime | Launch Speed $u$ | Angular Range | Key Physical Condition | Subsequent Path |
| :--- | :--- | :--- | :--- | :--- |
| Oscillation | $0 < u \le \sqrt{2gR}$ | $0^\circ < \theta \le 90^\circ$ | $v = 0$, $T \ne 0$ ($h_2 < h_1$, $h \le R$) | Oscillates in lower half |
| Leaving the circle | $\sqrt{2gR} < u < \sqrt{5gR}$ | $90^\circ < \theta < 180^\circ$ | $T = 0$, $v \ne 0$ ($h_1 < h_2$, $h > R$) | Parabolic projectile path |
| Looping the loop | $u \ge \sqrt{5gR}$ | $0^\circ \le \theta \le 360^\circ$ | $T \ge 0$ everywhere ($v_{\text{top}} \ge \sqrt{gR}$) | Complete vertical circle |

## Worked Examples

### Example 1: Speed and Tension at the Top of a Loop

A particle of mass $m$ attached to a light inextensible string of length $L$ is projected horizontally at the lowest point with speed $u = \sqrt{6gL}$. Find its speed $v$ and the tension $T$ in the string at the topmost point.

**Idea / Strategy:** Since $u = \sqrt{6gL} > \sqrt{5gL}$, the particle easily completes the vertical circle. Use conservation of mechanical energy (or the work-energy theorem) between the bottom and top to find $v$, then apply the radial force equation at the top to find $T$.

**Step 1: Find the speed $v$ at the topmost point.**
Between the lowest point and the topmost point, the particle rises by $h = 2L$. By the work-energy theorem:

$$
W_g + W_T = K_f - K_i
$$

$$
-mg(2L) + 0 = \frac{1}{2}mv^2 - \frac{1}{2}mu^2
$$

Substitute $u^2 = 6gL$:

$$
-2mgL = \frac{1}{2}mv^2 - \frac{1}{2}m(6gL)
$$

$$
v^2 = 6gL - 4gL = 2gL \implies v = \sqrt{2gL}
$$

**Step 2: Find the tension $T$ at the topmost point.**
At the top, both tension $T$ and weight $mg$ point downward toward the center of the circle:

$$
T + mg = \frac{mv^2}{L}
$$

Substitute $v^2 = 2gL$:

$$
T + mg = \frac{m(2gL)}{L} = 2mg \implies T = mg
$$

### Example 2: Leaving the Circle and Maximum Height

A particle of mass $m$ attached to a light inextensible string of length $L$ is projected horizontally from the lowest point with speed $u = \sqrt{4gL}$. Find the angle $\theta$ (measured from the upward vertical) at which the string goes slack, and find the maximum height $H$ reached by the particle from the lowest point.

**Idea / Strategy:** Since $\sqrt{2gL} < \sqrt{4gL} < \sqrt{5gL}$, the particle will leave the circular path in the upper half when $T = 0$. Use $T = 0$ to relate $v^2$ to $\cos\theta$, apply the work-energy theorem from the bottom to the release point to find $\cos\theta$, and then use energy conservation from the bottom to the peak of the subsequent parabolic trajectory to find $H$.

**Step 1: Relate speed $v$ and angle $\theta$ when the string goes slack.**
Measuring $\theta$ from the upward vertical, the radial force equation at the upper-half point is:

$$
T + mg\cos\theta = \frac{mv^2}{L}
$$

Setting $T = 0$:

$$
mg\cos\theta = \frac{mv^2}{L} \implies v^2 = gL\cos\theta
$$

**Step 2: Find $\cos\theta$ using the work-energy theorem.**
From the lowest point to this position, the particle rises by $h = L(1 + \cos\theta)$. Applying $W_g + W_T = K_f - K_i$:

$$
-mgL(1 + \cos\theta) + 0 = \frac{1}{2}mv^2 - \frac{1}{2}mu^2
$$

$$
-2gL(1 + \cos\theta) = v^2 - u^2
$$

Substitute $v^2 = gL\cos\theta$ and $u^2 = 4gL$:

$$
-2gL - 2gL\cos\theta = gL\cos\theta - 4gL
$$

$$
3\cos\theta = 2 \implies \cos\theta = \frac{2}{3}
$$

**Step 3: Find the maximum height $H$ from the lowest point.**
After leaving the circle at speed $v = \sqrt{gL\cos\theta} = \sqrt{\frac{2}{3}gL}$, the particle moves as a projectile. At the highest point of its parabolic path, its vertical velocity is zero, so its speed is purely the horizontal component $v\cos\theta$:

$$
v_{\text{peak}} = v\cos\theta = \sqrt{\frac{2}{3}gL} \times \frac{2}{3}
$$

Applying the work-energy theorem from the lowest point to the peak of the parabola (height $H$):

$$
-mgH = \frac{1}{2}m(v\cos\theta)^2 - \frac{1}{2}m(4gL)
$$

$$
-gH = \frac{1}{2}\left(\frac{2}{3}gL \times \frac{4}{9}\right) - 2gL = \frac{4}{27}gL - 2gL
$$

$$
H = 2L - \frac{4L}{27} = \frac{50L}{27}
$$

### Example 3: Pendulum in an Upward Accelerating Cabin

A particle of mass $m$ is attached to the ceiling of a cabin with an inextensible light string of length $\ell$. The cabin is moving upward with a constant acceleration $a$. The particle is taken to a position such that the string makes an angle $\theta$ with the vertical and released from rest. Find the tension in the string when the string becomes vertical.

**Idea / Strategy:** Analyze the motion in the non-inertial reference frame of the cabin. In this frame, a downward pseudo force $ma$ acts on the particle in addition to gravity $mg$, effectively replacing $g$ with $g + a$. Use the work-energy theorem in the cabin frame to find the speed at the lowest (vertical) position, then apply the radial force equation.

**Step 1: Find the speed $v$ at the vertical position in the cabin frame.**
As the particle swings down from angle $\theta$ to the vertical position, it descends by a vertical distance $\ell(1 - \cos\theta)$. The combined downward force $m(g + a)$ does positive work:

$$
W = (mg + ma)\ell(1 - \cos\theta)
$$

By the work-energy theorem (starting from rest, $K_i = 0$):

$$
\frac{1}{2}mv^2 = (mg + ma)\ell(1 - \cos\theta)
$$

$$
\frac{mv^2}{\ell} = 2m(g + a)(1 - \cos\theta)
$$

**Step 2: Find the tension $T$ when the string is vertical.**
At the vertical position, the upward tension $T$ and downward effective weight $m(g + a)$ provide the centripetal force:

$$
T - (mg + ma) = \frac{mv^2}{\ell}
$$

Substitute $\frac{mv^2}{\ell} = 2m(g + a)(1 - \cos\theta)$:

$$
T = m(g + a) + 2m(g + a)(1 - \cos\theta) = m(g + a)(3 - 2\cos\theta)
$$

## Quick Formula Summary

The table below collects the core equations for a particle of mass $m$ on a string of length $R$ launched horizontally at the lowest point with speed $u$.

| Quantity | Formula | Meaning/Units |
| :--- | :--- | :--- |
| Height above bottom | $h = R(1 - \cos\theta)$ | Vertical rise at angle $\theta$ from downward vertical ($\text{m}$) |
| Speed at height $h$ | $v^2 = u^2 - 2gh$ | Speed from energy conservation ($\text{m}^2/\text{s}^2$) |
| General tension | $T = mg\cos\theta + \frac{mv^2}{R}$ | String tension at angle $\theta$ ($\text{N}$) |
| Maximum tension (bottom) | $T_{\max} = \frac{mu^2}{R} + mg$ | Tension at $\theta = 0^\circ$ ($\text{N}$) |
| Minimum tension (top) | $T_{\min} = \frac{mv'^2}{R} - mg$ | Tension at $\theta = 180^\circ$ with top speed $v'$ ($\text{N}$) |
| Minimum launch speed to loop | $u_{\min} = \sqrt{5gR}$ | Critical bottom speed for $T_{\text{top}} = 0$ ($\text{m/s}$) |
| Minimum top speed to loop | $v_{\min} = \sqrt{gR}$ | Speed at highest point when $u = \sqrt{5gR}$ ($\text{m/s}$) |
| Critical bottom tension | $T_{\text{bottom}} = 6mg$ | Tension at bottom when $u = \sqrt{5gR}$ ($\text{N}$) |
| Height where $T = 0$ | $h_1 = \frac{u^2 + Rg}{3g}$ | Slack height for $\sqrt{2gR} < u < \sqrt{5gR}$ ($\text{m}$) |
| Height where $v = 0$ | $h_2 = \frac{u^2}{2g}$ | Turning-point height for $0 < u \le \sqrt{2gR}$ ($\text{m}$) |

## Common Mistakes and JEE Traps

1. **Assuming $v = 0$ at the top is enough for a string to loop the loop:**
   - **Wrong:** Setting $v_{\text{top}} = 0$ to get $u_{\min} = \sqrt{4gR}$.
   - **Right:** A string cannot push it goes slack as soon as $T = 0$. To keep the string taut at the top, $T_{\text{top}} \ge 0$, which requires $v_{\text{top}} \ge \sqrt{gR}$ and $u_{\min} = \sqrt{5gR}$. (The $\sqrt{4gR}$ threshold applies to a rigid massless rod, not a string.)

2. **Confusing where the angle $\theta$ is measured from:**
   - **Wrong:** Using $h = R(1 - \cos\theta)$ when $\theta$ is measured from the upward vertical.
   - **Right:** $h = R(1 - \cos\theta)$ and $T - mg\cos\theta = \frac{mv^2}{R}$ hold when $\theta$ is measured from the **downward** vertical. If $\theta$ is measured from the **upward** vertical, $h = R(1 + \cos\theta)$ and $T + mg\cos\theta = \frac{mv^2}{R}$.

3. **Thinking the particle stops at the point where it leaves the circle:**
   - **Wrong:** Assuming $v = 0$ when $T = 0$ for $\sqrt{2gR} < u < \sqrt{5gR}$, and concluding $H = h_1$.
   - **Right:** At $T = 0$, the particle still has tangential speed $v = \sqrt{gR\cos\theta_{\text{up}}} \ne 0$, so it continues rising along a parabolic trajectory to a higher peak $H$.

## Quick Check (Try It Yourself)

**Question 1:** A particle of mass $m$ tied to a string of length $R$ is given a horizontal speed $u = \sqrt{5gR}$ at the lowest point. What is the tension in the string when the string is horizontal ($\theta = 90^\circ$)?

<details>
<summary>Show Answer & Explanation</summary>

At $\theta = 90^\circ$, the height is $h = R(1 - \cos 90^\circ) = R$.

From energy conservation:

$$v^2 = u^2 - 2gh = 5gR - 2gR = 3gR$$

From the radial force equation at $\theta = 90^\circ$:

$$T - mg\cos 90^\circ = \frac{mv^2}{R} \implies T = \frac{m(3gR)}{R} = 3mg$$

</details>

**Question 2:** A particle on a string of length $R$ is projected horizontally from the bottom with speed $u = \sqrt{3gR}$. Will it oscillate, leave the circle, or complete the loop?

<details>
<summary>Show Answer & Explanation</summary>

Compare $u = \sqrt{3gR}$ with the two critical thresholds $\sqrt{2gR}$ and $\sqrt{5gR}$:

$$\sqrt{2gR} < \sqrt{3gR} < \sqrt{5gR}$$

Because $u$ lies strictly between $\sqrt{2gR}$ and $\sqrt{5gR}$, the string goes slack ($T = 0$) before the speed reaches zero ($h_1 < h_2$). Therefore, the particle will **leave the circle** in the upper half ($90^\circ < \theta < 180^\circ$) and follow a parabolic path.

</details>

**Question 3:** In the cabin pendulum problem (Example 3), if the cabin is accelerating upward at $a = g$ and the string of length $\ell$ is released from a horizontal position ($\theta = 90^\circ$), what is the tension in the string at the lowest point?

<details>
<summary>Show Answer & Explanation</summary>

Using the derived formula $T = m(g + a)(3 - 2\cos\theta)$ with $a = g$ and $\theta = 90^\circ$ ($\cos 90^\circ = 0$):

$$T = m(g + g)(3 - 0) = 6mg$$

</details>

