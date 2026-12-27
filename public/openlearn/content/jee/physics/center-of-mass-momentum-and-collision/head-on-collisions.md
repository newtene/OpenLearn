## Introduction

When two objects slam into each other whether it is two billiard balls clicking on a table, a cricket bat striking a ball, or two railcars coupling on a track huge internal forces act for a tiny fraction of a second. Trying to track how those forces vary millisecond by millisecond is nearly impossible. Instead, physics gives us two remarkably simple conservation and empirical laws that link the velocities **before** the impact directly to the velocities **after** the impact, without ever needing to know the messy details of the contact force.

Think of dropping a rubber ball versus a lump of wet clay onto a hard floor. Both hit the floor with the same speed, yet the rubber ball springs back almost to its starting height while the clay splats and stays put. The difference lies in how well the materials **reform** after being squashed during the impact a property captured by a single number called the **coefficient of restitution**.

To follow this lesson comfortably, you should be familiar with:
- Linear momentum ($\vec{p} = m\vec{v}$) and its conservation when no net external force acts on a system.
- Kinetic energy ($KE = \frac{1}{2}mv^2$) and the concept of impulse ($\vec{J} = \Delta \vec{p}$).

---

## What Makes a Collision "Head-On"?

During any collision, the two bodies exert equal and opposite normal forces on each other along a specific line called the **Line of Impact (LOI)** the line passing through the common normal to the surfaces in contact.

![Diagram comparing elastic, inelastic, and perfectly inelastic one-dimensional collisions](assets/basic-types-of-collisions.webp)
*Figure: Comparison of one-dimensional collision types showing the motion of two bodies before and after elastic, inelastic, and perfectly inelastic impacts.*

A collision is **head-on** (one-dimensional) when the velocities of both colliding particles lie along the same straight line the line of impact itself both before and after the collision. Because all motion stays on one axis, we can represent velocities as signed scalars (positive to the right, negative to the left).

```mermaid
flowchart TD
    A["Collision (Impulse acts along Line of Impact)"] --> B["e = 1: Elastic Collision\n(Full reformation, zero KE loss)"]
    A --> C["0 < e < 1: Inelastic Collision\n(Partial reformation, some KE lost)"]
    A --> D["e = 0: Perfectly Inelastic\n(No reformation, bodies stick together, maximum KE loss)"]
```

*Figure: Classification of one-dimensional head-on collisions by the coefficient of restitution $e$.*

---

## The Two Governing Equations of a 1D Head-On Collision

Suppose two smooth spheres of masses $m_1$ and $m_2$ move along a straight line with initial velocities $u_1$ and $u_2$ (with $u_1 > u_2$ so they approach and collide). After the collision, their final velocities along the same line are $v_1$ and $v_2$.

### Step 1: Conservation of Linear Momentum

During the brief impact, the internal normal forces $N$ between the two bodies are equal and opposite, so they cancel out for the two-body system. Because no net external impulsive force acts along the line of impact ($F_{\text{ext}} = 0$), the total linear momentum of the system is conserved at every instant before, during maximum deformation, and after collision:

$$
m_1 u_1 + m_2 u_2 = (m_1 + m_2) v = m_1 v_1 + m_2 v_2
$$

Here, $v$ is the **common velocity** of both bodies at the instant of maximum deformation (when they momentarily move together):

$$
v = \frac{m_1 u_1 + m_2 u_2}{m_1 + m_2}
$$

### Step 2: Deformation, Reformation, and the Coefficient of Restitution

Every real collision happens in two stages:
1. **Deformation:** From first contact until the bodies reach their common velocity $v$ at maximum compression. The **impulse of deformation** $J_D$ is the change in momentum of either body during this stage:

![Diagram showing the compression and expansion phases of a collision between two solid bodies](assets/body-collision-phases.webp)
*Figure: Stages of a collision between two solid bodies, illustrating the compression phase up to maximum deformation followed by the expansion phase of reformation.*

$$
J_D = m_2(v - u_2) = m_1(u_1 - v)
$$

2. **Reformation:** From maximum compression until the bodies separate with final velocities $v_1$ and $v_2$. The **impulse of reformation** $J_R$ is the change in momentum of either body during this stage:

$$
J_R = m_2(v_2 - v) = m_1(v - v_1)
$$

The **coefficient of restitution** $e$ measures how much of the deformation impulse is recovered during reformation. It is defined as:

$$
e = \frac{\text{Impulse of Reformation } (J_R)}{\text{Impulse of Deformation } (J_D)} = \frac{v_2 - v_1}{u_1 - u_2} = \frac{\text{Velocity of separation along LOI}}{\text{Velocity of approach along LOI}}
$$

Rearranging this gives the second fundamental equation for 1D head-on collisions:

$$
(u_1 - u_2) e = v_2 - v_1
$$

Note that $e$ is independent of the shapes and masses of the colliding objects; it depends only on the pair of materials in contact, and for contact collisions $0 \le e \le 1$.

---

## General Final Velocity Formulas

We now have two linear equations in two unknowns ($v_1$ and $v_2$). Let us solve them step-by-step so we can use the resulting formulas directly in problems.

### Deriving $v_1$ and $v_2$

From the restitution equation, express $v_2$ in terms of $v_1$:

$$
v_2 = v_1 + e(u_1 - u_2)
$$

Substitute this into the momentum conservation equation $m_1 u_1 + m_2 u_2 = m_1 v_1 + m_2 v_2$:

$$
m_1 u_1 + m_2 u_2 = m_1 v_1 + m_2 \left[ v_1 + e(u_1 - u_2) \right]
$$

Group the $v_1$ terms on the right side:

$$
m_1 u_1 + m_2 u_2 - m_2 e (u_1 - u_2) = (m_1 + m_2) v_1
$$

Dividing by $(m_1 + m_2)$ gives the general formula for $v_1$:

$$
v_1 = \frac{m_1 u_1 + m_2 u_2 - m_2 e (u_1 - u_2)}{m_1 + m_2}
$$

Similarly, substituting $v_1 = v_2 - e(u_1 - u_2)$ into momentum conservation yields the general formula for $v_2$:

$$
v_2 = \frac{m_1 u_1 + m_2 u_2 + m_1 e (u_1 - u_2)}{m_1 + m_2}
$$

---

## Special Cases Worth Memorizing

Before plugging numbers into the full formulas every time, check whether your problem falls into one of three classic limits where the algebra collapses immediately.

![Diagram of a one-dimensional elastic collision between two equal-mass particles](assets/oblique-elastic-equal-mass.webp)
*Figure: One-dimensional elastic collision between two equal-mass particles in which the moving particle comes to rest and transfers its velocity to the stationary particle.*

| Special Case | Condition | Resulting Final Velocities | Physical Meaning |
| :--- | :--- | :--- | :--- |
| Perfectly inelastic | $e = 0$ | $v_1 = v_2 = \frac{m_1 u_1 + m_2 u_2}{m_1 + m_2}$ | Both bodies stick together and move with a single common velocity; $J_R = 0$ |
| Equal-mass elastic | $e = 1$ and $m_1 = m_2$ | $v_1 = u_2$ and $v_2 = u_1$ | The two particles exchange their velocities |
| Very heavy target/striker | $m_1 \gg m_2$ | $v_1 = u_1$ and $v_2 = u_1 + e(u_1 - u_2)$ | Heavy body's velocity is unchanged; light body rebounds relative to it |

Let us verify the third case ($m_1 \gg m_2$) from the general formulas. When $m_1 \gg m_2$, we can approximate $m_1 + m_2 \approx m_1$ and $\frac{m_2}{m_1} \approx 0$. Dividing numerator and denominator of $v_1$ and $v_2$ by $m_1$ gives:

$$
v_1 = u_1 \quad \text{and} \quad v_2 = u_1 + e(u_1 - u_2)
$$

---

## Kinetic Energy Loss in a Head-On Collision

Unless $e = 1$, some initial kinetic energy is permanently lost (converted into heat, sound, or permanent deformation). Rather than computing $KE_i - KE_f$ from scratch using $v_1$ and $v_2$, viewing the collision from the **center-of-mass (COM) frame** gives a single, clean formula.

In any two-particle system of total mass $M = m_1 + m_2$, the total kinetic energy in the ground frame splits into two parts: the kinetic energy of the center of mass ($\frac{1}{2}M v_{\text{cm}}^2$) plus the kinetic energy of relative motion ($\frac{1}{2}\mu v_{\text{rel}}^2$), where $\mu$ is the **reduced mass**:

$$
\mu = \frac{m_1 m_2}{m_1 + m_2}
$$

Because no external force acts during the collision, $v_{\text{cm}}$ does not change, so $\frac{1}{2}M v_{\text{cm}}^2$ cancels out completely when we take $KE_i - KE_f$:

$$
KE_{\text{loss}} = KE_i - KE_f = \left( \frac{1}{2}\mu v_{\text{app}}^2 + \frac{1}{2}M v_{\text{cm}}^2 \right) - \left( \frac{1}{2}\mu v_{\text{sep}}^2 + \frac{1}{2}M v_{\text{cm}}^2 \right) = \frac{1}{2}\mu v_{\text{app}}^2 - \frac{1}{2}\mu v_{\text{sep}}^2
$$

Since $v_{\text{sep}} = e v_{\text{app}}$, factoring out $\frac{1}{2}\mu v_{\text{app}}^2$ gives:

$$
KE_{\text{loss}} = \frac{1}{2} \mu v_{\text{app}}^2 (1 - e^2)
$$

Notice two immediate consequences of this formula:
- When $e = 1$ (elastic), $KE_{\text{loss}} = 0$.
- When $e = 0$ (perfectly inelastic), $KE_{\text{loss}} = \frac{1}{2}\mu v_{\text{app}}^2$, which is the maximum possible kinetic energy loss for a given initial relative speed.

---

## Worked Examples

### Example 1: Four-Ball Elastic Collision Chain

Four identical smooth balls $A$, $B$, $C$, and $D$ lie on a straight frictionless line. Balls $A$ and $D$ are initially at rest on the outside, while balls $B$ and $C$ in the middle move toward each other with speed $u$ ($B$ moving right, $C$ moving left). All collisions are elastic. Find the final velocities of all four balls.

![Diagram showing sequential elastic collisions and momentum transfer along a line of identical spheres](assets/newton-cradle-elastic-chain.webp)
*Figure: Step-by-step momentum transfer through a line of identical spheres undergoing successive elastic collisions.*

**Idea / Strategy:** Because all four balls have the same mass $m$ and all collisions are elastic ($e = 1$), each pair simply exchanges velocities upon contact. Track the collisions in sequence.

1. **First collision ($B$ and $C$):** $B$ (velocity $+u$) and $C$ (velocity $-u$) collide elastically at the center and exchange velocities. Now $B$ moves left with velocity $-u$ toward $A$, and $C$ moves right with velocity $+u$ toward $D$.
2. **Second collisions ($B$ with $A$, and $C$ with $D$):** $B$ (velocity $-u$) collides elastically with stationary $A$ (velocity $0$). They exchange velocities, so $B$ comes to rest ($V_B = 0$) and $A$ moves left with speed $u$ ($V_A = -u$). Simultaneously, $C$ (velocity $+u$) collides elastically with stationary $D$ (velocity $0$). They exchange velocities, so $C$ comes to rest ($V_C = 0$) and $D$ moves right with speed $u$ ($V_D = +u$).
3. **Check for further collisions:** $A$ moves left and $D$ moves right away from each other, while $B$ and $C$ are stationary in between. No more collisions occur.

Final velocities: $V_A = u$ (left), $V_B = 0$, $V_C = 0$, and $V_D = u$ (right).

---

### Example 2: Elastic Collision Between Masses $m$ and $2m$

Two particles of masses $m$ and $2m$, moving in opposite directions on a frictionless surface with speeds $2v$ and $v$ respectively, collide elastically head-on. Find their velocities after the collision and the kinetic energy lost.

**Idea / Strategy:** Take the initial direction of mass $m$ as positive ($u_1 = +2v$, $u_2 = -v$). Apply momentum conservation and $e = 1$, then check $KE_{\text{loss}}$.

1. **Conservation of linear momentum:**

$$
m(2v) + 2m(-v) = m v_1 + 2m v_2
$$

$$
0 = m v_1 + 2m v_2 \implies v_1 + 2v_2 = 0
$$

2. **Restitution equation ($e = 1$):**

$$
v_2 - v_1 = u_1 - u_2 = 2v - (-v) = 3v
$$

3. **Solve the system:** Add the two equations ($v_1 + 2v_2 = 0$ and $v_2 - v_1 = 3v$):

$$
3v_2 = 3v \implies v_2 = +v
$$

Substitute $v_2 = v$ back into $v_1 + 2v_2 = 0$:

$$
v_1 = -2v
$$

So mass $2m$ rebounds with speed $v$ in the positive direction, and mass $m$ rebounds with speed $2v$ in the negative direction.

4. **Kinetic energy lost:** Since the collision is elastic ($e = 1$), no kinetic energy is lost:

$$
KE_{\text{loss}} = \left[ \frac{1}{2}m(2v)^2 + \frac{1}{2}(2m)(-v)^2 \right] - \left[ \frac{1}{2}m(-2v)^2 + \frac{1}{2}(2m)(v)^2 \right] = 0
$$

---

### Example 3: Finding $e$ from Retained Kinetic Energy

On a frictionless surface, a ball of mass $m$ moving at speed $v$ makes a head-on collision with an identical ball at rest. After the collision, the total kinetic energy of the two balls is $\frac{3}{4}$ of the original kinetic energy. Find the coefficient of restitution $e$.

**Idea / Strategy:** Use the general final velocity formulas with $m_1 = m_2 = m$, $u_1 = v$, and $u_2 = 0$, then equate $KE_f = \frac{3}{4}KE_i$.

1. **Find the final velocities in terms of $e$:**

$$
v_1' = \frac{mv + 0 - me(v - 0)}{2m} = \frac{(1 - e)v}{2}
$$

$$
v_2' = \frac{mv + 0 + me(v - 0)}{2m} = \frac{(1 + e)v}{2}
$$

2. **Apply the kinetic energy condition ($K_f = \frac{3}{4}K_i$):**

$$
\frac{1}{2}m(v_1')^2 + \frac{1}{2}m(v_2')^2 = \frac{3}{4} \left( \frac{1}{2}mv^2 \right)
$$

Substitute $v_1'$ and $v_2'$ and cancel $\frac{1}{2}mv^2$:

$$
\left( \frac{1 - e}{2} \right)^2 + \left( \frac{1 + e}{2} \right)^2 = \frac{3}{4}
$$

3. **Solve for $e$:**

$$
\frac{(1 - 2e + e^2) + (1 + 2e + e^2)}{4} = \frac{3}{4}
$$

$$
\frac{2 + 2e^2}{4} = \frac{3}{4} \implies 1 + e^2 = \frac{3}{2} \implies e^2 = \frac{1}{2}
$$

Since $e \ge 0$, we get:

$$
e = \frac{1}{\sqrt{2}}
$$

---

### Example 4: Full Impulse and Deformation Energy Analysis

Two balls of masses $2\text{ kg}$ and $4\text{ kg}$ move toward each other with velocities $4\text{ m/s}$ and $2\text{ m/s}$ respectively on a frictionless surface. After colliding, the $2\text{ kg}$ ball rebounds with velocity $2\text{ m/s}$. Find: (1) velocity $v_2$ of the $4\text{ kg}$ ball, (2) coefficient of restitution $e$, (3) impulse of deformation $J_D$, (4) maximum potential energy of deformation $U$, and (5) impulse of reformation $J_R$.

**Idea / Strategy:** Take the initial direction of the $2\text{ kg}$ ball as positive: $m_1 = 2\text{ kg}$, $u_1 = +4\text{ m/s}$, $m_2 = 4\text{ kg}$, $u_2 = -2\text{ m/s}$, and $v_1 = -2\text{ m/s}$. Find the common velocity $v$ at maximum deformation to compute $J_D$, $U$, and $J_R$.

1. **Velocity of the $4\text{ kg}$ ball ($v_2$) by momentum conservation:**

$$
2(4) + 4(-2) = 2(-2) + 4v_2
$$

$$
0 = -4 + 4v_2 \implies v_2 = +1\text{ m/s}
$$

2. **Coefficient of restitution ($e$):**

$$
e = \frac{v_2 - v_1}{u_1 - u_2} = \frac{1 - (-2)}{4 - (-2)} = \frac{3}{6} = 0.5
$$

3. **Impulse of deformation ($J_D$):** First find the common velocity $v$ at the maximum deformed state:

$$
v = \frac{2(4) + 4(-2)}{2 + 4} = 0\text{ m/s}
$$

Now compute the change in momentum of the $2\text{ kg}$ ball during deformation:

$$
J_D = m_1(v - u_1) = 2(0 - 4) = -8\text{ N-s}
$$

4. **Maximum potential energy of deformation ($U$):** At maximum deformation, the potential energy stored equals the kinetic energy lost up to that instant:

$$
U = \frac{1}{2}m_1 u_1^2 + \frac{1}{2}m_2 u_2^2 - \frac{1}{2}(m_1 + m_2)v^2
$$

$$
U = \frac{1}{2}(2)(4)^2 + \frac{1}{2}(4)(-2)^2 - \frac{1}{2}(6)(0)^2 = 16 + 8 - 0 = 24\text{ J}
$$

5. **Impulse of reformation ($J_R$):** Compute the change in momentum of the $2\text{ kg}$ ball during reformation (or use $J_R = e J_D$):

$$
J_R = m_1(v_1 - v) = 2(-2 - 0) = -4\text{ N-s}
$$

(Check: $e J_D = 0.5(-8) = -4\text{ N-s}$, which matches.)

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Momentum conservation | $m_1 u_1 + m_2 u_2 = m_1 v_1 + m_2 v_2$ | Total linear momentum is conserved along LOI ($\text{kg-m/s}$) |
| Restitution equation | $(u_1 - u_2)e = v_2 - v_1$ | Separation speed equals $e$ times approach speed ($0 \le e \le 1$, dimensionless) |
| General final velocity 1 | $v_1 = \frac{m_1 u_1 + m_2 u_2 - m_2 e (u_1 - u_2)}{m_1 + m_2}$ | Final velocity of mass $m_1$ ($\text{m/s}$) |
| General final velocity 2 | $v_2 = \frac{m_1 u_1 + m_2 u_2 + m_1 e (u_1 - u_2)}{m_1 + m_2}$ | Final velocity of mass $m_2$ ($\text{m/s}$) |
| Common velocity at max deformation | $v = \frac{m_1 u_1 + m_2 u_2}{m_1 + m_2}$ | Shared velocity when deformation peaks ($\text{m/s}$) |
| Reduced mass | $\mu = \frac{m_1 m_2}{m_1 + m_2}$ | Effective mass for relative motion ($\text{kg}$) |
| Kinetic energy loss | $KE_{\text{loss}} = \frac{1}{2}\mu v_{\text{app}}^2 (1 - e^2)$ | Mechanical energy lost in collision ($\text{J}$) |
| Impulse ratio | $e = \frac{J_R}{J_D}$ | Ratio of reformation impulse to deformation impulse (dimensionless) |

---

## Common Mistakes and JEE Traps

1. **Forgetting signs for opposite velocities:**
   - *Wrong:* Plugging $u_1 = 4\text{ m/s}$ and $u_2 = 2\text{ m/s}$ into $m_1 u_1 + m_2 u_2$ when the two balls are moving toward each other.
   - *Right:* Choose one positive direction and assign negative signs to velocities pointing the opposite way ($u_1 = +4\text{ m/s}$, $u_2 = -2\text{ m/s}$).

2. **Swapping the order in the restitution formula:**
   - *Wrong:* Writing $e = \frac{v_1 - v_2}{u_1 - u_2}$, which flips the sign of $e$.
   - *Right:* Always keep the particle indices in opposite order on top and bottom: $e = \frac{v_2 - v_1}{u_1 - u_2}$ (separation velocity over approach velocity).

3. **Using total mass $m_1 + m_2$ instead of reduced mass $\mu$ in $KE_{\text{loss}}$:**
   - *Wrong:* Computing $KE_{\text{loss}} = \frac{1}{2}(m_1 + m_2) v_{\text{app}}^2 (1 - e^2)$.
   - *Right:* Use the reduced mass $\mu = \frac{m_1 m_2}{m_1 + m_2}$ in $KE_{\text{loss}} = \frac{1}{2}\mu v_{\text{app}}^2 (1 - e^2)$.

4. **Confusing maximum deformation potential energy $U$ with final $KE_{\text{loss}}$:**
   - *Wrong:* Assuming all the energy stored as deformation potential energy $U$ at maximum compression is permanently lost.
   - *Right:* During reformation, part (or for $e = 1$, all) of $U$ is converted back into kinetic energy. $U$ equals the kinetic energy lost up to the maximum deformed state, whereas $KE_{\text{loss}} = \frac{1}{2}\mu v_{\text{app}}^2(1 - e^2)$ is the net loss after separation.

---

## Quick Check (Try It Yourself)

1. Two identical balls approach each other along a straight line with velocities $+2\text{ m/s}$ and $-4\text{ m/s}$ respectively. Find their final velocities after a head-on elastic collision.

<details>
<summary>Show Answer & Explanation</summary>

Because the balls have equal mass ($m_1 = m_2$) and the collision is elastic ($e = 1$), they exchange their velocities.

$$v_1 = u_2 = -4\text{ m/s}, \quad v_2 = u_1 = +2\text{ m/s}$$

</details>

2. A $2\text{ kg}$ block moving at $+10\text{ m/s}$ collides head-on and elastically with a very heavy wall moving toward it at $-2\text{ m/s}$. Find the final velocity of the $2\text{ kg}$ block.

<details>
<summary>Show Answer & Explanation</summary>

Here $m_1 \gg m_2$ (wall is mass $1$ with $u_1 = -2\text{ m/s}$, block is mass $2$ with $u_2 = +10\text{ m/s}$) and $e = 1$. Using the heavy-body limit:

$$v_2 = u_1 + e(u_1 - u_2) = -2 + 1(-2 - 10) = -14\text{ m/s}$$

The block rebounds with speed $14\text{ m/s}$ in the direction of the wall's motion.

</details>

3. A $2\text{ kg}$ ball moving at $6\text{ m/s}$ collides head-on with a stationary $4\text{ kg}$ ball. If the coefficient of restitution is $e = 0.5$, calculate the kinetic energy lost in the collision.

<details>
<summary>Show Answer & Explanation</summary>

First compute the reduced mass $\mu$ and approach speed $v_{\text{app}}$:

$$\mu = \frac{m_1 m_2}{m_1 + m_2} = \frac{2 \times 4}{2 + 4} = \frac{4}{3}\text{ kg}$$

$$v_{\text{app}} = u_1 - u_2 = 6 - 0 = 6\text{ m/s}$$

Now apply the kinetic energy loss formula:

$$KE_{\text{loss}} = \frac{1}{2}\mu v_{\text{app}}^2 (1 - e^2) = \frac{1}{2} \left(\frac{4}{3}\right) (6)^2 \left(1 - 0.5^2\right) = 24 \times 0.75 = 18\text{ J}$$

</details>

