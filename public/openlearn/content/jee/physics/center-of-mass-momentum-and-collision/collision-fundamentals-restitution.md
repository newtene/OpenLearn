# Collision Fundamentals and Coefficient of Restitution

## Introduction

When two billiard balls crack together, a bat strikes a cricket ball, or a falling sphere bounces off a wedge, the interacting bodies exchange momentum in a fraction of a second. Understanding collisions allows us to predict how objects will move after an impact without needing to know the complicated, microscopic details of the contact forces acting at every millisecond.

Think of a collision like a sudden, intense handshake between two runners passing in opposite directions: for a brief instant they push against each other, their speeds change dramatically, and then they separate. Because the push happens so quickly, gentle background influences like a light breeze or gravity barely have time to change their speeds during the interaction itself.

Before diving into this lesson, you should be comfortable with:
- Linear momentum ($\vec{p} = m\vec{v}$) and the law of conservation of linear momentum.
- Impulse ($\vec{J} = \int \vec{F} \, dt = \Delta \vec{p}$).
- Resolving vectors into perpendicular components using $\sin\theta$ and $\cos\theta$.

---

## What Is a Collision?

In physics, a **collision** (or **impact**) is an event in which an **impulsive force** acts between two or more bodies for a very short time, resulting in a change in their velocities.

Three core features define a collision:

1. **Physical contact is not strictly required:** Particles may or may not come into physical contact during a collision. What matters is the brief, intense mutual interaction that changes their velocities.
2. **Negligible duration ($\Delta t$):** The duration of the collision, $\Delta t$, is negligible compared to the usual time intervals over which we observe the motion. As a result, the particles undergo very little displacement during the collision itself.
3. **External non-impulsive forces are neglected:** During the tiny interval $\Delta t$, the average impulsive force between the colliding bodies is much larger than external non-impulsive forces such as gravity or spring forces. Therefore, the effect of gravity and similar non-impulsive forces is ignored during the collision.

Because internal impulsive forces come in equal-and-opposite action-reaction pairs, they cancel out for the system as a whole. Thus, a collision is a **redistribution of the total momentum** of the particles, making the law of conservation of linear momentum indispensable.

---

## Line of Impact (LOI)

Before writing any equations for a collision, we must identify the direction along which the collision force acts. This direction is called the **Line of Impact (LOI)**.

![Two colliding bodies showing the point of contact and the normal impulse vectors along the line of impact](assets/line-of-impact-impulse.webp)
*Figure: Equal and opposite impulsive reaction forces act along the common normal (line of impact) at the point of contact during a collision.*

The **line of impact** is the line passing through the **common normal** to the surfaces in contact during the impact. The impulsive normal force during a collision acts along this line on both bodies.

You can determine the direction of the line of impact in two ways:

1. **From the geometry of the colliding objects:** For spheres, discs, walls, or wedges, the common normal at the point of contact is perpendicular to the tangent plane at contact. For example, for two colliding spheres, the LOI is the line joining their centers; for a sphere hitting a flat wedge, the LOI passes through the sphere's center perpendicular to the inclined face of the wedge.
2. **From the direction of change of momentum:** If one particle is initially **stationary** before the collision, the only impulsive force acting on it is along the LOI. Therefore, the line of impact must lie along the **direction of motion of the initially stationary particle after the collision**.

---

## Classification of Collisions

Collisions are classified in two complementary ways: by **geometry** (the line of impact) and by **energy** (how much kinetic energy is retained).

```mermaid
flowchart TD
    A[Collisions] --> B[By Line of Impact]
    A --> C[By Energy]
    B --> B1[Head-On Collision: Velocities along LOI]
    B --> B2[Oblique Collision: Velocities not along LOI]
    C --> C1[Elastic: e = 1, KE conserved]
    C --> C2[Inelastic: 0 < e < 1, Some KE lost]
    C --> C3[Perfectly Inelastic: e = 0, Max KE lost, bodies stick]
```

### Classification by Line of Impact

1. **Head-on collision:** The velocities of the colliding particles lie along the **same line** (the line of impact) both before and after the collision. Here, the line of motion and the line of impact are identical.
2. **Oblique collision:** The velocities of the colliding particles lie along **different lines** before and after the collision (the initial or final velocities are not aligned with the line of impact).

### Classification by Energy

| Type of Collision | Shape Recovery | Mechanical Energy / Kinetic Energy | Linear Momentum (No External Impulsive Force) |
| :--- | :--- | :--- | :--- |
| **Elastic** | Bodies regain their shape and size completely after collision. | No mechanical energy remains stored as deformation potential energy; total $KE$ after collision equals total $KE$ before collision. | Conserved |
| **Inelastic** | Bodies do not regain their shape and size completely. | Some mechanical energy is retained as deformation potential energy; final $KE$ is not equal to initial $KE$. | Conserved |
| **Perfectly Inelastic** | Bodies undergo maximum permanent deformation and stick together. | **Maximum amount of kinetic energy is lost**; both particles move together with the same common velocity after collision. | Conserved |

In reality, collisions between all real objects are neither perfectly elastic nor perfectly inelastic they are **inelastic** in nature.

---

## Anatomy of a Collision: Deformation and Reformation Phases

Why is kinetic energy lost in some collisions and recovered in others? To see why, let us zoom in on what happens during the brief instant $\Delta t$ when two smooth spheres of masses $m_1$ and $m_2$ collide head-on with initial velocities $u_1$ and $u_2$ ($u_1 > u_2$) and final velocities $v_1$ and $v_2$ ($v_1 < v_2$).

![Diagram of two colliding solid bodies undergoing compression during deformation and expansion during reformation](assets/body-collision-phases.webp)
*Figure: Two colliding bodies transition from initial contact through maximum compression (deformation) to separation (reformation).*

### Phase 1: Deformation Phase

Because $u_1 > u_2$, the faster body ($m_1$) presses into the slower body ($m_2$). Both bodies compress, and a pair of equal and opposite normal forces $N$ acts along the LOI, slowing $m_1$ down and speeding $m_2$ up.

Compression continues until both bodies reach the **same common velocity** $v$ at the instant of **maximum deformation**. Since no external impulsive force acts on the system ($F_{\text{ext}} = 0$), linear momentum is conserved throughout:

$$
m_1 u_1 + m_2 u_2 = (m_1 + m_2) v = m_1 v_1 + m_2 v_2
$$

Solving for the common velocity $v$ at maximum deformation gives:

$$
v = \frac{m_1 u_1 + m_2 u_2}{m_1 + m_2} = \frac{m_1 v_1 + m_2 v_2}{m_1 + m_2}
$$

The **impulse of deformation** ($J_D$) is the magnitude of the change in momentum of either body during this deformation phase:

$$
J_D = m_2(v - u_2) = m_1(u_1 - v)
$$

During deformation, part of the system's initial kinetic energy is converted into **deformation potential energy** $U$. At the maximum deformed state, this stored energy equals the loss in kinetic energy up to that instant.

### Phase 2: Reformation Phase

After reaching maximum deformation, the bodies try to regain their original shapes, pushing each other apart with a reformation force until they separate with final velocities $v_1$ and $v_2$.

The **impulse of reformation** ($J_R$) is the magnitude of the change in momentum of either body during this reformation phase:

$$
J_R = m_2(v_2 - v) = m_1(v - v_1)
$$

---

## Coefficient of Restitution ($e$)

The **coefficient of restitution** ($e$) measures how effectively the bodies bounce back during reformation compared to how much they were compressed during deformation. Formally, it is defined as the ratio of the **impulse of reformation** to the **impulse of deformation** of either body:

![Bouncing ball restitution](assets/bouncing-ball-restitution.webp)
*Figure: Bouncing ball restitution*

$$
e = \frac{\text{Impulse of reformation}}{\text{Impulse of deformation}} = \frac{J_R}{J_D} = \frac{\int F_r \, dt}{\int F_d \, dt}
$$

Let us substitute our expressions for $J_R$ and $J_D$ from the head-on collision analysis above to connect $e$ directly to velocities.

### Step-by-Step Derivation of the Velocity Ratio

Using $J_R = m_1(v - v_1) = m_2(v_2 - v)$ and $J_D = m_1(u_1 - v) = m_2(v - u_2)$, we can write:

$$
e = \frac{m_1(v - v_1)}{m_1(u_1 - v)} = \frac{v - v_1}{u_1 - v}
$$

and simultaneously:

$$
e = \frac{m_2(v_2 - v)}{m_2(v - u_2)} = \frac{v_2 - v}{v - u_2}
$$

Rearranging both equations gives:

$$
v - v_1 = e(u_1 - v) \quad \text{and} \quad v_2 - v = e(v - u_2)
$$

Adding these two equations together eliminates the intermediate common velocity $v$:

$$
(v - v_1) + (v_2 - v) = e(u_1 - v) + e(v - u_2)
$$

$$
v_2 - v_1 = e(u_1 - u_2)
$$

Dividing by $(u_1 - u_2)$ yields the most useful working formula for $e$:

$$
e = \frac{v_2 - v_1}{u_1 - u_2} = \frac{\text{Velocity of separation along LOI}}{\text{Velocity of approach along LOI}}
$$

In its most general form valid even for rotating or rigid extended bodies $e$ is written in terms of the **points of contact**:

$$
e = \frac{\text{Velocity of separation of points of contact along LOI}}{\text{Velocity of approach of points of contact along LOI}}
$$

### Key Properties and Values of $e$

- **Material dependence:** $e$ is independent of the shape and mass of the objects; it is a constant that depends only on the **pair of colliding materials**.
- **Bounds for contact collisions:** For contact collisions, $0 \le e \le 1$.

| Value of $e$ | Impulse Comparison | Relative Velocity | Energy & Collision Type |
| :--- | :--- | :--- | :--- |
| $e = 1$ | $J_R = J_D$ | Velocity of separation $=$ Velocity of approach | **Elastic collision**; $KE_{\text{after}} = KE_{\text{before}}$ (on smooth surfaces). |
| $0 < e < 1$ | $J_R < J_D$ | Velocity of separation $<$ Velocity of approach | **Inelastic collision**; $KE_{\text{after}} < KE_{\text{before}}$. |
| $e = 0$ | $J_R = 0$ | Velocity of separation $= 0$ | **Perfectly inelastic collision**; bodies stick together, $v_1 = v_2$. |

### Crucial Caveat: Elastic Collision on a Rough Surface

If a collision has $e = 1$ (elastic along the normal) **and a rough surface is present**, friction acts tangentially during the short impact. Because the normal force is impulsive, this friction is also **impulsive**. Impulsive friction dissipates mechanical energy, so the final kinetic energy is strictly less than the initial kinetic energy:

$$
k_f < k_i
$$

---

## Progressive Worked Examples

### Example 1: Head-On Collision, Impulses, and Deformation Energy

Two balls of masses $m_1 = 2\text{ kg}$ and $m_2 = 4\text{ kg}$ move toward each other on a frictionless horizontal surface with velocities $4\text{ m/s}$ and $2\text{ m/s}$ respectively. After colliding, the $2\text{ kg}$ ball rebounds back with velocity $2\text{ m/s}$. Find:
1. The velocity of the $4\text{ kg}$ ball after collision.
2. The coefficient of restitution $e$.
3. The impulse of deformation $J_D$.
4. The maximum potential energy of deformation $U$.
5. The impulse of reformation $J_R$.

**Idea / Strategy:** Take the initial direction of the $2\text{ kg}$ ball as positive ($+x$). Apply conservation of linear momentum to find $v_2$, use the velocity-ratio formula for $e$, find the common velocity $v$ at maximum deformation to compute $J_D$ and $U$, and finally obtain $J_R$.

**Step 1: Velocity of the $4\text{ kg}$ ball after collision**

Here $u_1 = +4\text{ m/s}$, $u_2 = -2\text{ m/s}$, and $v_1 = -2\text{ m/s}$. By conservation of linear momentum:

$$
m_1 u_1 + m_2 u_2 = m_1 v_1 + m_2 v_2
$$

$$
2(4) + 4(-2) = 2(-2) + 4 v_2
$$

$$
8 - 8 = -4 + 4 v_2 \implies v_2 = 1\text{ m/s}
$$

**Step 2: Coefficient of restitution $e$**

$$
e = \frac{\text{Velocity of separation along LOI}}{\text{Velocity of approach along LOI}} = \frac{v_2 - v_1}{u_1 - u_2} = \frac{1 - (-2)}{4 - (-2)} = \frac{3}{6} = 0.5
$$

**Step 3: Impulse of deformation $J_D$**

At the maximum deformed state, both balls share a common velocity $v$:

$$
v = \frac{m_1 u_1 + m_2 u_2}{m_1 + m_2} = \frac{2(4) + 4(-2)}{2 + 4} = 0\text{ m/s}
$$

The change in momentum of the $2\text{ kg}$ ball during deformation is:

$$
J_D = m_1(v - u_1) = 2(0 - 4) = -8\text{ N s}
$$

(Its magnitude is $8\text{ N s}$; for the $4\text{ kg}$ ball, $m_2(v - u_2) = +8\text{ N s}$.)

**Step 4: Maximum potential energy of deformation $U$**

$U$ equals the loss in kinetic energy from the initial state to the maximum deformed state (where $v = 0$):

$$
U = \left(\frac{1}{2} m_1 u_1^2 + \frac{1}{2} m_2 u_2^2\right) - \frac{1}{2}(m_1 + m_2) v^2
$$

$$
U = \frac{1}{2}(2)(4)^2 + \frac{1}{2}(4)(-2)^2 - 0 = 16 + 8 = 24\text{ J}
$$

**Step 5: Impulse of reformation $J_R$**

Using $e = \frac{J_R}{J_D}$ (or directly from $m_1(v_1 - v)$):

$$
J_R = m_1(v_1 - v) = 2(-2 - 0) = -4\text{ N s}
$$

(Its magnitude is $4\text{ N s}$, which matches $e |J_D| = 0.5 \times 8 = 4\text{ N s}$.)

---

### Example 2: Oblique Collision with an Initially Stationary Particle

Two point particles $A$ ($m_A = 1\text{ kg}$) and $B$ ($m_B = 2\text{ kg}$) lie on a frictionless horizontal plane. Particle $A$ moves with velocity $10\text{ m/s}$ toward stationary particle $B$. After collision, $A$ and $B$ both move at an angle of $45^\circ$ on opposite sides of the initial direction of motion of $A$. Find:
1. The speeds $v_A$ and $v_B$ just after collision.
2. The coefficient of restitution $e$.

![Two-dimensional oblique collision between an incoming moving sphere and an initially stationary sphere with post-collision velocity vectors](assets/ground-vs-com-frame-velocities.webp)
*Figure: Oblique collision of a moving sphere with a stationary target sphere, illustrating the incoming velocity vector and the diverging post-collision velocity vectors.*

**Idea / Strategy:** Because particle $B$ is initially at rest, the line of impact is along $B$'s direction of motion after collision ($45^\circ$ below the $+x$-axis). Conserve momentum along the $x$ and $y$ axes to find $v_A$ and $v_B$, then resolve velocities along the LOI to calculate $e$.

**Step 1: Momentum conservation along $x$ and $y$**

Let the initial velocity of $A$ be along the $+x$-axis. After collision, $A$ moves at $+45^\circ$ above the $x$-axis and $B$ moves at $-45^\circ$ below the $x$-axis.

Along the $x$-direction:

$$
m_A u_A = m_A v_A \cos 45^\circ + m_B v_B \cos 45^\circ
$$

$$
1(10) = 1(v_A \cos 45^\circ) + 2(v_B \cos 45^\circ) \implies v_A + 2v_B = 10\sqrt{2}
$$

Along the $y$-direction:

$$
0 = m_A v_A \sin 45^\circ - m_B v_B \sin 45^\circ
$$

$$
0 = 1(v_A \sin 45^\circ) - 2(v_B \sin 45^\circ) \implies v_A = 2v_B
$$

Substituting $v_A = 2v_B$ into the first equation:

$$
4v_B = 10\sqrt{2} \implies v_B = \frac{5}{\sqrt{2}}\text{ m/s}, \quad v_A = \frac{10}{\sqrt{2}}\text{ m/s}
$$

**Step 2: Coefficient of restitution along the LOI**

The LOI is along the direction of $B$'s final motion ($45^\circ$ below the $+x$-axis).
- **Before collision along LOI:** Particle $A$ has component $u_A \cos 45^\circ = \frac{10}{\sqrt{2}}\text{ m/s}$; particle $B$ has $0$.
- **After collision along LOI:** Particle $B$ moves directly along the LOI with speed $v_B = \frac{5}{\sqrt{2}}\text{ m/s}$. Particle $A$ moves at $45^\circ + 45^\circ = 90^\circ$ to the LOI, so its component along the LOI is $v_A \cos 90^\circ = 0$.

Therefore:

$$
e = \frac{v_B - v_A \cos 90^\circ}{u_A \cos 45^\circ - 0} = \frac{\frac{5}{\sqrt{2}} - 0}{\frac{10}{\sqrt{2}}} = \frac{1}{2}
$$

---

### Example 3: Particle $B$ Colliding with a Moving Rod at Point $C$

A particle $B$ moving along a straight path collides with a rod that is also in a state of motion. The particle $B$ comes into contact with point $C$ on the rod. Write the expression for the coefficient of restitution $e$ in terms of the velocities of $B$ and point $C$ just before and just after the collision.

**Idea / Strategy:** For an extended body like a moving (and possibly rotating) rod, different points on the rod have different velocities. The restitution equation applies strictly to the **points of contact** ($B$ and $C$) resolved along the **line of impact**.

**Step 1: Draw the Line of Impact (LOI)**

At the instant of impact, draw the common normal to the rod at the contact point $C$. Let this line of impact be the $x$-axis, and let the direction along the rod (common tangent) be the $y$-axis.

**Step 2: Resolve contact-point velocities before collision**

Resolve the velocity of particle $B$ and the velocity of point $C$ on the rod into components along the LOI ($x$-axis) and perpendicular to the LOI ($y$-axis) just before impact:
- Particle $B$ has components $u_{1x}$ (along LOI) and $u_{1y}$ (along the rod).
- Point $C$ on the rod has components $u_{2x}$ (along LOI) and $u_{2y}$ (along the rod).

Thus, the velocity of approach of the points of contact along the LOI is $u_{1x} - u_{2x}$.

**Step 3: Resolve contact-point velocities after collision**

Similarly, just after the collision:
- Particle $B$ has components $v_{1x}$ (along LOI) and $v_{1y}$ (along the rod).
- Point $C$ on the rod has components $v_{2x}$ (along LOI) and $v_{2y}$ (along the rod).

The velocity of separation of the points of contact along the LOI is $v_{2x} - v_{1x}$.

**Step 4: Write the expression for $e$**

Applying the general definition of the coefficient of restitution along the LOI:

$$
e = \frac{v_{2x} - v_{1x}}{u_{1x} - u_{2x}}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Common velocity (max deformation) | $v = \frac{m_1 u_1 + m_2 u_2}{m_1 + m_2}$ | Velocity of both bodies at maximum compression ($\text{m/s}$) |
| Impulse of deformation | $J_D = m_2(v - u_2) = m_1(u_1 - v)$ | Momentum exchanged during deformation ($\text{N s}$) |
| Impulse of reformation | $J_R = m_2(v_2 - v) = m_1(v - v_1)$ | Momentum exchanged during reformation ($\text{N s}$) |
| Coefficient of restitution (impulse) | $e = \frac{J_R}{J_D} = \frac{\int F_r \, dt}{\int F_d \, dt}$ | Ratio of reformation to deformation impulse (dimensionless, $0 \le e \le 1$) |
| Coefficient of restitution (velocity) | $e = \frac{v_2 - v_1}{u_1 - u_2}$ | Ratio of separation speed to approach speed of contact points along LOI |

---

## Common Mistakes and JEE Traps

1. **Assuming $e = 1$ always guarantees $k_f = k_i$:**
   - *Wrong:* Thinking an elastic collision ($e = 1$) on any surface conserves kinetic energy.
   - *Right:* If a rough surface is present, impulsive friction acts tangentially during the collision and dissipates energy, so $k_f < k_i$ even when $e = 1$.

2. **Applying $e = \frac{v_2 - v_1}{u_1 - u_2}$ to total speeds in an oblique collision:**
   - *Wrong:* Plugging the full velocity magnitudes $u_1, u_2, v_1, v_2$ into the restitution formula when bodies collide at an angle.
   - *Right:* You must resolve the velocities of the **points of contact** along the **line of impact (common normal)** first, and use only those LOI components in the formula for $e$.

3. **Thinking $e$ depends on mass or shape:**
   - *Wrong:* Believing a heavier ball or a larger sphere has a different coefficient of restitution for the same materials.
   - *Right:* $e$ is independent of shape and mass; it is a constant determined solely by the pair of colliding materials.

4. **Using the center-of-mass velocity of a rod instead of the contact point velocity:**
   - *Wrong:* Using the center-of-mass velocity of a rotating rod in $e = \frac{v_{2x} - v_{1x}}{u_{1x} - u_{2x}}$ when a particle hits it at an off-center point $C$.
   - *Right:* Always use the velocity of the **point of contact** $C$ on the rod resolved along the LOI.

---

## Quick Check (Try It Yourself)

1. Two bodies of masses $m_1 = 3\text{ kg}$ and $m_2 = 3\text{ kg}$ collide head-on with initial velocities $u_1 = 8\text{ m/s}$ and $u_2 = 2\text{ m/s}$ in the same direction. Find their common velocity at maximum deformation and the impulse of deformation $J_D$.

<details>
<summary>Show Answer & Explanation</summary>

By conservation of linear momentum, the common velocity $v$ at maximum deformation is:

$$v = \frac{m_1 u_1 + m_2 u_2}{m_1 + m_2} = \frac{3(8) + 3(2)}{3 + 3} = \frac{30}{6} = 5\text{ m/s}$$

The magnitude of the impulse of deformation is:

$$J_D = m_1(u_1 - v) = 3(8 - 5) = 9\text{ N s}$$

</details>

2. A ball falls vertically onto a fixed smooth inclined wedge. Which direction is the line of impact, and why is gravity neglected during the collision?

<details>
<summary>Show Answer & Explanation</summary>

The **line of impact** is the **common normal** to the surfaces in contact that is, the line passing through the center of the ball perpendicular to the inclined surface of the wedge.

**Gravity is neglected** during the collision because the collision duration $\Delta t$ is negligible, and the average impulsive normal force acting during $\Delta t$ is much larger than the non-impulsive gravitational force.

</details>

3. A smooth ball hits a vertical wall with velocity $6\hat{i} + 4\hat{j}\text{ m/s}$ (where $\hat{j}$ is parallel to the wall and $\hat{i}$ is perpendicular to it). If the coefficient of restitution is $e = 0.5$, find the velocity of the ball just after impact.

<details>
<summary>Show Answer & Explanation</summary>

The wall is parallel to $\hat{j}$ (common tangent), so the $\hat{j}$-component of velocity remains unchanged at $4\hat{j}\text{ m/s}$.

The line of impact is perpendicular to the wall (along $\hat{i}$). Since the wall is stationary, the $\hat{i}$-component reverses direction and scales by $e$:

$$v_x = -e u_x = -0.5(6) = -3\text{ m/s}$$

Thus, the velocity just after impact is $-3\hat{i} + 4\hat{j}\text{ m/s}$.

</details>

