# Two-Dimensional Oblique Collisions

## Introduction

In real life, objects rarely collide head-on along a single straight line. Whether you are watching billiard balls scatter across a table, a cricket ball bouncing off a pitch, or subatomic particles deflecting off one another, most impacts happen at an angle. These off-center impacts are called **two-dimensional (2D) oblique collisions**.

Think of a game of carrom or pool: when the striker hits a stationary coin slightly off-center, neither coin continues along the striker's original path. Instead, one coin shoots off along the line connecting their centers at impact, while the striker deflects sideways. Understanding how velocity splits into two perpendicular directions one along the impact and one sliding past it is the key to solving every oblique collision problem.

Before diving into this lesson, you should be comfortable with:
- Resolving vectors into perpendicular components ($\sin\theta$ and $\cos\theta$).
- Conservation of linear momentum in one dimension.
- The definition of the coefficient of restitution ($e$) for head-on collisions.

---

## Line of Impact and Governing Rules

When two smooth bodies collide, the contact force between them acts perpendicular to their surfaces at the point of contact. This direction is called the **Line of Impact (LOI)**, or the **common normal** direction. The direction perpendicular to the LOI parallel to the tangent plane at the point of contact is called the **common tangent** direction.

![Diagram showing equal and opposite collision impulses acting along the common normal at the point of contact between two bodies](assets/line-of-impact-impulse.webp)
*Figure: Diagram illustrating the point of contact and the equal and opposite normal impulse vectors acting along the line of impact during a collision.*

Before writing any equations, you must identify the LOI:
- **For spheres or discs:** The LOI passes through the centers of both colliding bodies.
- **For a sphere hitting a flat surface (floor, wall, or wedge):** The LOI is perpendicular to the flat surface and passes through the center of the sphere.
- **When one particle is initially stationary (with no external constraints):** The stationary particle moves solely because of the collision impulse, so the LOI is along its direction of motion after the collision.

Once you have drawn the common normal (LOI) and common tangent axes, four governing rules control every 2D oblique collision between smooth bodies:

### Rule 1: Equal and Opposite Impulses Along the Common Normal

During the collision, a pair of equal and opposite internal impulses acts on the two bodies along the common normal (LOI) direction. Because of this impulse, the linear momentum of each individual particle changes along the common normal. If the mass of each particle remains constant, the **velocity component of each particle along the common normal changes**.

### Rule 2: Zero Impulse Along the Common Tangent (Smooth Surfaces)

For smooth (frictionless) surfaces, no tangential force acts at the point of contact. Therefore, zero impulse acts along the common tangent direction. Consequently, the **linear momentum and velocity component of each individual particle along the common tangent remain completely unchanged**.

### Rule 3: Conservation of Net Momentum in Every Direction

Considering both colliding particles together as a single system (and assuming no external impulsive forces like a hinge or taut string), the internal impulses cancel out. The net impulse on the system is zero during the collision, so the **net linear momentum of the system is conserved before and after the collision in every direction** (along the LOI, along the common tangent, and along any chosen $x$ and $y$ axes).

![Vector diagram illustrating conservation of total linear momentum in two dimensions before and after a collision](assets/linear-momentum-conservation-2d.webp)
*Figure: Two-dimensional vector diagram showing how individual momentum vectors combine so that the total resultant momentum remains conserved before and after a collision.*

### Rule 4: Coefficient of Restitution Along the Common Normal

The definition of the coefficient of restitution ($e$) applies strictly along the **common normal (LOI)** direction never to the total speeds or the tangential components:

$$
e = \frac{\text{Relative speed of separation along LOI}}{\text{Relative speed of approach along LOI}}
$$

If the components of velocity along the LOI before collision are $u_{1n}$ and $u_{2n}$, and after collision are $v_{1n}$ and $v_{2n}$, then:

$$
e = \frac{v_{2n} - v_{1n}}{u_{1n} - u_{2n}}
$$

```mermaid
flowchart TD
    A["Identify the Line of Impact (Common Normal) & Common Tangent"] --> B["Resolve initial velocities into Normal and Tangent components"]
    B --> C["Keep Common Tangent velocity components unchanged (for smooth surfaces)"]
    C --> D["Apply Momentum Conservation and e along the Common Normal"]
    D --> E["Recombine Normal and Tangent components for final velocities"]
```

---

## Oblique Elastic Collision of Identical Smooth Bodies (One at Rest)

Consider a classic scenario: a smooth ball (Ball 1) of mass $m$ moving with speed $v$ collides obliquely and elastically ($e = 1$) with an identical smooth ball (Ball 2) of mass $m$ that is initially at rest. Let the initial velocity of Ball 1 make an angle $\theta$ with the line of impact (common normal).

![Diagram of an oblique elastic collision between two identical masses with one initially at rest, separating at 90 degrees](assets/oblique-elastic-equal-mass.webp)
*Figure: Schematic of an oblique elastic collision between two identical particles where the target is initially at rest, showing the outgoing velocity vectors separating at a right angle.*

Why do billiard balls of equal mass always separate at $90^\circ$ when one is initially stationary? Let us track the velocity components along the common tangent and common normal directions.

- **Along the common tangent:** Neither ball experiences any impulse, so Ball 1 keeps its tangential component $v\sin\theta$, and Ball 2 keeps its initial tangential component of $0$.
- **Along the common normal (LOI):** The collision behaves just like a 1D head-on elastic collision between two identical masses. In a head-on elastic collision of equal masses, the bodies **exchange their velocities**. Therefore, Ball 1's normal component drops from $v\cos\theta$ to $0$, while Ball 2's normal component jumps from $0$ to $v\cos\theta$.

The complete velocity breakdown is summarized below:

| Ball | Common Tangent (Before) | Common Tangent (After) | Common Normal (Before) | Common Normal (After) |
| :--- | :---: | :---: | :---: | :---: |
| **Ball 1** | $v\sin\theta$ | $v\sin\theta$ | $v\cos\theta$ | $0$ |
| **Ball 2** | $0$ | $0$ | $0$ | $v\cos\theta$ |

After the collision:
- Ball 1 has velocity $v\sin\theta$ purely along the **common tangent**.
- Ball 2 has velocity $v\cos\theta$ purely along the **common normal**.

Since the common tangent and common normal are perpendicular to each other, **both balls move at right angles ($90^\circ$) to each other after the collision**.

---

## Collisions with Fixed Smooth Surfaces (Floor and Wall)

When a small ball collides with a massive, fixed surface like a smooth floor or a vertical wall, the surface does not recoil. We can find the ball's final velocity directly using the tangential invariance rule and the coefficient of restitution along the normal.

### Ball Hitting a Smooth Floor at Incidence Angle $\alpha$

Suppose a ball of mass $m$ hits a smooth horizontal floor with speed $v_0$ at an angle of incidence $\alpha$ with the normal (vertical). The coefficient of restitution is $e$.

![Surface reflection angles](content/jee/physics/ray-optics/assets/law-of-reflection.webp)
*Figure: Surface reflection angles*

1. **Common Tangent (Horizontal):** Since the floor is smooth, the horizontal component remains unchanged:

$$
v_t = v_0 \sin\alpha
$$

2. **Common Normal (Vertical):** Before impact, the ball approaches the floor with normal speed $v_0 \cos\alpha$. Applying $\text{Relative speed of separation} = e \times (\text{Relative speed of approach})$ along the normal (where the floor's speed is zero), the upward normal speed $v$ after impact is:

$$
v = e v_0 \cos\alpha
$$

3. **Resultant Speed and Angle of Reflection:** Combining the two perpendicular components gives the reflected speed $v'$:

$$
v' = \sqrt{(v_0\sin\alpha)^2 + (e v_0 \cos\alpha)^2}
$$

If the reflected velocity makes an angle $\beta$ with the normal (angle of reflection), then:

$$
\tan\beta = \frac{v_0 \sin\alpha}{e v_0 \cos\alpha} = \frac{\tan\alpha}{e}
$$

For a perfectly elastic collision ($e = 1$), this simplifies to $v' = v_0$ and $\beta = \alpha$, matching the law of reflection.

### Smooth Sphere Hitting a Vertical Wall (Vector Form)

A smooth sphere of mass $m$ moves on a horizontal plane with velocity $\vec{u} = 3\hat{i} + \hat{j}$ and collides with a vertical wall parallel to the vector $\hat{j}$. The coefficient of restitution is $e = \frac{1}{2}$. Let us find:
1. The velocity of the sphere after impact.
2. The loss in kinetic energy caused by the impact.
3. The impulse $\vec{J}$ acting on the sphere.

**Step 1: Velocity after impact**

The wall is parallel to $\hat{j}$, so the common tangent is along $\hat{j}$ and the common normal is along $\hat{i}$.
- The component parallel to the wall ($\hat{j}$) remains unchanged: $v_y = 1$.
- The component perpendicular to the wall ($\hat{i}$) reverses direction and scales by $e$: $v_x = -e(3) = -\frac{1}{2}(3) = -\frac{3}{2}$.

Thus, the final velocity is:

$$
\vec{v} = -\frac{3}{2}\hat{i} + \hat{j}
$$

**Step 2: Loss in kinetic energy**

Subtract the final kinetic energy from the initial kinetic energy:

$$
\Delta KE = \frac{1}{2}m u^2 - \frac{1}{2}m v^2
$$

$$
\Delta KE = \frac{1}{2}m(3^2 + 1^2) - \frac{1}{2}m\left[\left(\frac{3}{2}\right)^2 + 1^2\right]
$$

$$
\Delta KE = \frac{1}{2}m(10) - \frac{1}{2}m\left(\frac{9}{4} + 1\right) = 5m - \frac{13m}{8} = \frac{27m}{8}
$$

**Step 3: Impulse acting on the sphere**

Impulse equals the change in linear momentum ($\vec{J} = m\vec{v}_f - m\vec{v}_i$):

$$
\vec{J} = m\left(-\frac{3}{2}\hat{i} + \hat{j}\right) - m(3\hat{i} + \hat{j}) = m\left(-\frac{3}{2}\hat{i} - 3\hat{i}\right) = -\frac{9m}{2}\hat{i}
$$

---

## Worked Examples

### Example 1: Two Point Particles Colliding at $45^\circ$

Two point particles $A$ and $B$ are placed in a line on a frictionless horizontal plane. Particle $A$ (mass $1\text{ kg}$) moves with velocity $10\text{ m/s}$ towards stationary particle $B$ (mass $2\text{ kg}$). After the collision, both particles move at an angle of $45^\circ$ with the initial direction of motion of $A$ (on opposite sides). Find:
1. The velocities of $A$ and $B$ just after collision.
2. The coefficient of restitution $e$.

**Idea / Strategy:**
Since particle $B$ is initially at rest, the only force acting on it during impact is the collision force along the Line of Impact (LOI). Therefore, the LOI lies directly along the post-collision path of $B$ (at $45^\circ$ below the initial $x$-axis). We can use conservation of momentum in the $x$ and $y$ directions to find $v_A$ and $v_B$, and then apply the definition of $e$ along the LOI.

**Step 1: Conserve momentum along the $x$-direction (initial line of motion)**

$$
m_A u_A = m_A v_A \cos 45^\circ + m_B v_B \cos 45^\circ
$$

$$
1(10) = 1(v_A \cos 45^\circ) + 2(v_B \cos 45^\circ)
$$

Multiplying through by $\sqrt{2}$:

$$
v_A + 2v_B = 10\sqrt{2} \quad \text{--- (1)}
$$

**Step 2: Conserve momentum along the $y$-direction (perpendicular to initial motion)**

$$
0 = m_A v_A \sin 45^\circ - m_B v_B \sin 45^\circ
$$

$$
0 = 1(v_A \sin 45^\circ) - 2(v_B \sin 45^\circ)
$$

$$
v_A = 2v_B \quad \text{--- (2)}
$$

**Step 3: Solve for $v_A$ and $v_B$**

Substitute $v_A = 2v_B$ into equation (1):

$$
2v_B + 2v_B = 10\sqrt{2} \implies 4v_B = 10\sqrt{2} \implies v_B = \frac{5}{\sqrt{2}}\text{ m/s}
$$

$$
v_A = 2v_B = \frac{10}{\sqrt{2}}\text{ m/s}
$$

**Step 4: Find the coefficient of restitution $e$ along the LOI**

Since $A$ moves at $45^\circ$ above the $x$-axis and the LOI is at $45^\circ$ below the $x$-axis, the final velocity $\vec{v}_A$ is at $90^\circ$ to the LOI. Thus, the component of $v_A$ along the LOI is $v_A \cos 90^\circ = 0$.

$$
e = \frac{\text{Velocity of separation along LOI}}{\text{Velocity of approach along LOI}} = \frac{v_B - v_A \cos 90^\circ}{u_A \cos 45^\circ}
$$

$$
e = \frac{\frac{5}{\sqrt{2}} - 0}{\frac{10}{\sqrt{2}}} = \frac{1}{2}
$$

---

### Example 2: Oblique Collision of Two Moving Spheres of Equal Radius

Two smooth spheres $A$ and $B$ of equal radius $R$ and masses $2\text{ kg}$ and $4\text{ kg}$ are moving towards each other along parallel lines separated by a distance $R$, with speeds $4\text{ m/s}$ and $2\text{ m/s}$ respectively. If the coefficient of restitution is $e = \frac{1}{3}$, find:
1. The common velocity along the line of impact at maximum deformation.
2. Final velocities along the line of impact.
3. Impulse of deformation ($J_D$).
4. Impulse of reformation ($J_R$).
5. Maximum potential energy of deformation ($U$).
6. Loss in kinetic energy due to collision ($\Delta KE$).

**Idea / Strategy:**
First, use the geometry of the two spheres at contact to find the angle $\theta$ that the Line of Impact (joining their centers) makes with their lines of motion. The distance between the centers is $R + R = 2R$, and the perpendicular offset between their paths is $R$. Once $\theta$ is known, resolve the velocities along the LOI and treat the normal direction as a 1D collision.

**Step 1: Find the angle $\theta$ of the Line of Impact**

From the right triangle formed by the centers $A$ and $B$ and the perpendicular offset $BC = R$:

$$
\sin\theta = \frac{BC}{AB} = \frac{R}{2R} = \frac{1}{2} \implies \theta = 30^\circ
$$

The initial velocity components along the LOI are $u_{1n} = 4\cos 30^\circ$ (for $A$) and $u_{2n} = -2\cos 30^\circ$ (for $B$). The tangential components ($4\sin 30^\circ = 2\text{ m/s}$ and $2\sin 30^\circ = 1\text{ m/s}$) remain unchanged.

**Step 2: Common velocity along the LOI at maximum deformation**

By conservation of momentum along the LOI:

$$
2(4\cos 30^\circ) - 4(2\cos 30^\circ) = (2 + 4)v
$$

$$
8\cos 30^\circ - 8\cos 30^\circ = 6v \implies v = 0\text{ m/s}
$$

**Step 3: Final velocities $v_1$ and $v_2$ along the LOI**

By conservation of momentum along the LOI:

$$
2(4\cos 30^\circ) - 4(2\cos 30^\circ) = 2v_1 + 4v_2
$$

$$
0 = v_1 + 2v_2 \quad \text{--- (1)}
$$

By the coefficient of restitution along the LOI:

$$
e = \frac{v_2 - v_1}{4\cos 30^\circ + 2\cos 30^\circ} \implies \frac{1}{3} = \frac{v_2 - v_1}{6\left(\frac{\sqrt{3}}{2}\right)}
$$

$$
v_2 - v_1 = \sqrt{3} \quad \text{--- (2)}
$$

Adding (1) and (2) gives $3v_2 = \sqrt{3}$, so:

$$
v_2 = \frac{1}{\sqrt{3}}\text{ m/s}, \quad v_1 = -\frac{2}{\sqrt{3}}\text{ m/s}
$$

**Step 4: Impulse of deformation ($J_D$) and reformation ($J_R$)**

$$
J_D = m_1(v - u_{1n}) = 2(0 - 4\cos 30^\circ) = -4\sqrt{3}\text{ N-s}
$$

$$
J_R = e J_D = \frac{1}{3}(-4\sqrt{3}) = -\frac{4}{\sqrt{3}}\text{ N-s}
$$

**Step 5: Maximum potential energy of deformation ($U$)**

This equals the loss in kinetic energy along the LOI up to the maximum deformed state:

$$
U = \frac{1}{2}m_1(u_1\cos\theta)^2 + \frac{1}{2}m_2(u_2\cos\theta)^2 - \frac{1}{2}(m_1 + m_2)v^2
$$

$$
U = \frac{1}{2}(2)(4\cos 30^\circ)^2 + \frac{1}{2}(4)(-2\cos 30^\circ)^2 - \frac{1}{2}(2 + 4)(0)^2
$$

$$
U = (2\sqrt{3})^2 + 2(\sqrt{3})^2 = 12 + 6 = 18\text{ J}
$$

**Step 6: Loss in kinetic energy ($\Delta KE$)**

Since tangential components do not change, the total KE loss equals the KE loss along the LOI:

$$
\Delta KE = \left[\frac{1}{2}(2)(4\cos 30^\circ)^2 + \frac{1}{2}(4)(-2\cos 30^\circ)^2\right] - \left[\frac{1}{2}(2)v_1^2 + \frac{1}{2}(4)v_2^2\right]
$$

$$
\Delta KE = 18 - \left[\frac{1}{2}(2)\left(\frac{2}{\sqrt{3}}\right)^2 + \frac{1}{2}(4)\left(\frac{1}{\sqrt{3}}\right)^2\right] = 18 - \left(\frac{4}{3} + \frac{2}{3}\right) = 18 - 2 = 16\text{ J}
$$

---

### Example 3: Elastic Collision with a Suspended Ball Completing a Vertical Circle

A small steel ball $A$ is suspended by an inextensible thread of length $l = 1.5\text{ m}$ from a fixed point $O$. Another identical ball $B$ is thrown vertically downwards such that its surface remains just in contact with the thread during downward motion, and it collides elastically with the suspended ball $A$. If the suspended ball $A$ just completes a vertical circle after the collision, calculate the velocity $v_0$ of the falling ball $B$ just before collision. (Take $g = 10\text{ m/s}^2$.)

**Idea / Strategy:**
Because ball $B$ slides down just touching the vertical thread, the horizontal distance between the center of $B$ and the vertical thread (which passes through the center of $A$) is $r$ (the radius of each ball). At contact, the distance between the centers is $2r$, so the LOI makes an angle $\theta = 30^\circ$ with the vertical. Crucially, ball $A$ is constrained by the inextensible thread, so it receives an upward impulsive tension $J'$ from the thread and can only move horizontally just after collision! Therefore, momentum is **not** conserved vertically, and we must write impulse-momentum equations for each ball separately alongside the $e = 1$ condition along the LOI.

**Step 1: Find the angle $\theta$ of the Line of Impact**

Let $r$ be the radius of each ball. At the instant of collision, the line joining their centers makes an angle $\theta$ with the vertical:

$$
\sin\theta = \frac{r}{2r} = \frac{1}{2} \implies \theta = 30^\circ
$$

Resolve the initial velocity $v_0$ of ball $B$ into $v_0\cos 30^\circ$ along the LOI and $v_0\sin 30^\circ$ perpendicular to the LOI (which remains unchanged).

**Step 2: Apply impulse-momentum equations**

Let $J$ be the normal impulse between the two balls along the LOI, $v_1$ be the velocity of ball $B$ along the LOI (upwards along the LOI) after collision, and $v_2$ be the horizontal velocity of ball $A$ after collision.

For ball $B$ along the LOI:

$$
J - mv_0\cos 30^\circ = mv_1 \implies v_1 = \frac{J}{m} - v_0\cos 30^\circ \quad \text{--- (i)}
$$

For ball $A$ in the horizontal direction (the vertical impulse $J'$ from the thread has no horizontal component):

$$
J\sin 30^\circ = mv_2 \implies v_2 = \frac{J}{2m} \quad \text{--- (ii)}
$$

**Step 3: Apply $e = 1$ along the Line of Impact**

The component of ball $A$'s velocity along the LOI is $v_2\sin 30^\circ$. Since the collision is elastic ($e = 1$):

$$
e = \frac{v_2\sin 30^\circ - (-v_1)}{v_0\cos 30^\circ - 0} = 1
$$

$$
\frac{v_2}{2} + v_1 = v_0\cos 30^\circ \quad \text{--- (iii)}
$$

**Step 4: Solve for $v_2$ in terms of $v_0$**

Substitute $v_1$ from (i) and $v_2$ from (ii) into (iii):

$$
\frac{1}{2}\left(\frac{J}{2m}\right) + \left(\frac{J}{m} - v_0\cos 30^\circ\right) = v_0\cos 30^\circ
$$

$$
\frac{5J}{4m} = 2v_0\cos 30^\circ \implies J = 1.6\, m v_0\cos 30^\circ
$$

Substituting $J$ back into (i) and (ii):

$$
v_1 = 0.6\, v_0\cos 30^\circ, \quad v_2 = 0.8\, v_0\cos 30^\circ
$$

**Step 5: Apply the vertical circle condition for ball $A$**

Since ball $A$ just completes a vertical circle of radius $l = 1.5\text{ m}$, its speed just after collision must be:

$$
v_2 = \sqrt{5gl} = \sqrt{5 \times 10 \times 1.5} = \sqrt{75} = 5\sqrt{3}\text{ m/s}
$$

Equating the two expressions for $v_2$:

$$
0.8\, v_0 \cos 30^\circ = \sqrt{5gl}
$$

$$
0.8\, v_0 \left(\frac{\sqrt{3}}{2}\right) = 5\sqrt{3} \implies 0.4\, v_0 = 5 \implies v_0 = 12.5\text{ m/s}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| **Coefficient of restitution (along LOI)** | $e = \frac{v_{2n} - v_{1n}}{u_{1n} - u_{2n}}$ | Ratio of separation speed to approach speed along common normal (dimensionless) |
| **Tangential velocity (smooth surface)** | $v_{1t} = u_{1t},\quad v_{2t} = u_{2t}$ | Velocity component along common tangent is unchanged ($\text{m/s}$) |
| **Angle between equal-mass elastic bodies** | $\theta_{\text{sep}} = 90^\circ$ | Separation angle for identical smooth bodies when one is initially at rest |
| **Reflected speed from smooth floor** | $v' = \sqrt{(v_0\sin\alpha)^2 + (e v_0\cos\alpha)^2}$ | Speed after hitting floor at incidence angle $\alpha$ ($\text{m/s}$) |
| **Angle of reflection from smooth floor** | $\tan\beta = \frac{\tan\alpha}{e}$ | Angle $\beta$ with normal after bouncing off smooth floor |
| **Minimum speed for vertical circle** | $v_2 = \sqrt{5gl}$ | Speed at lowest point to just complete a circle of radius $l$ ($\text{m/s}$) |

---

## Common Mistakes and JEE Traps

1. **Applying $e$ to total speeds instead of normal components:**
   - **Wrong:** Writing $e = \frac{v_2 - v_1}{u_1 - u_2}$ using the full speed magnitudes in a 2D collision.
   - **Right:** Resolve all velocities onto the Line of Impact (common normal) first, and apply $e$ strictly to those normal components.

2. **Assuming momentum is conserved when a string or hinge is attached:**
   - **Wrong:** Conserving total vertical momentum when a ball hits a pendulum bob suspended by an inextensible thread (as in Example 3).
   - **Right:** An inextensible thread or fixed hinge exerts an external impulsive reaction $J'$ during the collision. Momentum is only conserved in directions perpendicular to that external impulse (e.g., horizontally for a vertical thread).

3. **Forgetting that rough surfaces change tangential velocity:**
   - **Wrong:** Keeping $v_t = u_t$ when the surface is explicitly stated to be rough.
   - **Right:** Tangential velocity is conserved **only for smooth surfaces**. On a rough surface, impulsive friction acts along the common tangent and reduces kinetic energy even if $e = 1$.

4. **Using $\beta = \alpha$ for an inelastic bounce off a floor:**
   - **Wrong:** Assuming angle of reflection equals angle of incidence for any bounce.
   - **Right:** $\beta = \alpha$ holds only when $e = 1$. For $e < 1$, $\tan\beta = \frac{\tan\alpha}{e}$, so $\beta > \alpha$ (the ball bounces out flatter than it came in).

---

## Quick Check (Try It Yourself)

**Question 1:** A smooth sphere of mass $m$ moving with speed $v$ collides elastically and obliquely with an identical sphere at rest. If the first sphere deflects by $30^\circ$ from its original direction, at what angle to the first sphere's final velocity does the second sphere move?

<details>
<summary>Show Answer & Explanation</summary>

The two spheres move at **$90^\circ$** to each other. For any oblique elastic collision between two identical smooth bodies where one is initially at rest, the common tangent component ($v\sin\theta$) stays with the first sphere and the common normal component ($v\cos\theta$) transfers completely to the second sphere, making their final velocities perpendicular.

</details>

**Question 2:** A ball hits a smooth horizontal floor at an angle of incidence $\alpha = 45^\circ$ with speed $10\text{ m/s}$. If the coefficient of restitution is $e = \frac{1}{\sqrt{3}}$, find the angle of reflection $\beta$ with the normal.

<details>
<summary>Show Answer & Explanation</summary>

Using the reflection formula for a smooth floor:

$$\tan\beta = \frac{\tan\alpha}{e} = \frac{\tan 45^\circ}{1/\sqrt{3}} = \sqrt{3}$$

Therefore, **$\beta = 60^\circ$**.

</details>

**Question 3:** A smooth sphere of mass $m$ moving with velocity $4\hat{i} + 2\hat{j}$ strikes a vertical wall parallel to $\hat{j}$. If $e = \frac{1}{2}$, what is the impulse $\vec{J}$ exerted by the wall on the sphere?

<details>
<summary>Show Answer & Explanation</summary>

The wall is parallel to $\hat{j}$, so the $\hat{j}$ component ($2\hat{j}$) is unchanged. The normal component ($4\hat{i}$) becomes $-e(4)\hat{i} = -2\hat{i}$. Thus $\vec{v}_f = -2\hat{i} + 2\hat{j}$.

$$\vec{J} = m(\vec{v}_f - \vec{v}_i) = m[(-2\hat{i} + 2\hat{j}) - (4\hat{i} + 2\hat{j})] = -6m\hat{i}$$

</details>

