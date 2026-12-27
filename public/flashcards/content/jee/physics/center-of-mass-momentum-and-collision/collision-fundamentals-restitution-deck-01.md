---
deckId: "jee-physics-center-of-mass-momentum-and-collision-collision-fundamentals-restitution-deck-01"
lessonId: "jee-physics-center-of-mass-momentum-and-collision-collision-fundamentals-restitution"
title: "Collision Fundamentals and Coefficient of Restitution - Deck 1"
subject: "Physics"
chapter: "Center of Mass Momentum and Collision"
description: "Core concepts, classification, deformation and reformation phases, coefficient of restitution, line of impact, and worked examples."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** collision, impulse, momentum
- **Source:** notes

**Front:**
What physical definition defines a collision in mechanics?

**Hint:**
Think about the duration of the event and the nature of the forces involved.

**Solution:**
**Answer:**
1. A collision is an event in which an impulsive force acts between two or more bodies for a very short time interval $\Delta t$.
2. Physical contact is not strictly required.
3. The mutual interaction produces a sharp change in the velocities of the colliding bodies.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** line-of-impact, geometry, contact-force
- **Source:** notes

**Front:**
What is the Line of Impact (LOI) during a collision between two smooth bodies?

**Hint:**
It is determined by the geometry at the point of contact.

**Solution:**
**Answer:**
1. The line of impact is the line passing through the common normal to the surfaces in contact during the impact.
2. The impulsive normal force during the collision acts along this common normal line.

---

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** classification, line-of-impact, kinematics
- **Source:** notes

**Front:**
Distinguish between a head-on collision and an oblique collision based on the line of impact.

**Hint:**
Compare the initial/final velocity directions relative to the common normal.

**Solution:**
**Answer:**
1. **Head-on collision:** Velocities of colliding bodies lie along the same line (the line of impact) both before and after collision.
2. **Oblique collision:** Velocities of colliding bodies are not aligned with the line of impact before and after collision.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** restitution, velocity, kinematics
- **Source:** notes

**Front:**
State the velocity-ratio formula for the coefficient of restitution $e$ along the line of impact.

**Hint:**
Relate it to relative speeds before and after impact.

**Solution:**
**Answer:**
1. Formula: $e = \frac{v_2 - v_1}{u_1 - u_2}$
2. In words: $e = \frac{\text{Velocity of separation along LOI}}{\text{Velocity of approach along LOI}}$.

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** restitution, impulse, deformation-phase
- **Source:** notes

**Front:**
How is the coefficient of restitution $e$ defined in terms of impulses during the deformation and reformation phases?

**Hint:**
Consider the ratio of two successive impulse integrals.

**Solution:**
**Answer:**
1. Formula: $e = \frac{\text{Impulse of reformation } (J_R)}{\text{Impulse of deformation } (J_D)}$
2. Expressed as integrals: $e = \frac{\int F_r \, dt}{\int F_d \, dt}$.

---

## Card 6
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** collision, conservation-of-momentum, common-velocity
- **Source:** notes

**Front:**
Derive the expression for the common velocity $v$ of two colliding bodies at the instant of maximum deformation.

**Hint:**
Use conservation of linear momentum when both bodies share the same velocity.

**Solution:**
**Answer:**
1. Since no external impulsive force acts ($F_{\text{ext}} = 0$), linear momentum is conserved: $m_1 u_1 + m_2 u_2 = (m_1 + m_2) v$.
2. Solving for common velocity $v$: $v = \frac{m_1 u_1 + m_2 u_2}{m_1 + m_2}$.

---

## Card 7
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** restitution, impulse, derivation
- **Source:** notes

**Front:**
Starting from $J_R = m_1(v - v_1)$ and $J_D = m_1(u_1 - v)$, derive the velocity-ratio formula for $e$.

**Hint:**
Write expressions for velocity differences and add them to eliminate the intermediate common velocity $v$.

**Solution:**
**Answer:**
1. From deformation and reformation impulses, write $v - v_1 = e(u_1 - v)$ and $v_2 - v = e(v - u_2)$.
2. Adding these two equations yields $(v_2 - v_1) = e(u_1 - u_2)$.
3. Rearranging gives $e = \frac{v_2 - v_1}{u_1 - u_2}$.

---

## Card 8
- **Type:** application
- **Difficulty:** easy
- **Tags:** restitution, material-properties, bounds
- **Source:** notes

**Front:**
What physical factors determine the numerical value of the coefficient of restitution $e$?

**Hint:**
Does it depend on mass, shape, or composition?

**Solution:**
**Answer:**
1. $e$ is independent of the mass and shape of the colliding objects.
2. It is a constant determined solely by the **pair of colliding materials**.
3. For contact collisions, its bounds are $0 \le e \le 1$.

---

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** kinetic-energy, deformation, elastic-collision
- **Source:** notes

**Front:**
What happens to the kinetic energy of a system during the deformation phase of an inelastic collision?

**Hint:**
Think about internal potential energy storage and permanent changes.

**Solution:**
**Answer:**
1. Part of the initial kinetic energy is converted into **deformation potential energy** $U$.
2. At maximum deformation, this stored energy equals the maximum loss in kinetic energy up to that instant.

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** perfectly-inelastic, restitution, velocity
- **Source:** notes

**Front:**
What are the characteristic values of $e$, impulse of reformation, and final motion for a **perfectly inelastic collision**?

**Hint:**
Think about what happens when two objects stick together.

**Solution:**
**Answer:**
1. Coefficient of restitution: $e = 0$.
2. Impulse of reformation: $J_R = 0$ (velocity of separation is zero).
3. Final motion: Both bodies stick together and move with the same common velocity ($v_1 = v_2$).

---

## Card 11
- **Type:** application
- **Difficulty:** hard
- **Tags:** oblique-collision, rough-surface, friction, kinetic-energy
- **Source:** notes

**Front:**
A sphere undergoes an elastic collision ($e = 1$ along normal) with a **rough horizontal surface**. Is final kinetic energy equal to initial kinetic energy? Why or why not?

**Hint:**
Consider the presence of tangential forces during impact.

**Solution:**
**Answer:**
1. No, $k_f < k_i$.
2. Reason: Because the surface is rough, tangential **impulsive friction** acts during the brief impact and dissipates mechanical energy, even though normal restitution is elastic ($e = 1$).

---

## Card 12
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** elastic, inelastic, perfectly-inelastic, energy
- **Source:** notes

**Front:**
Compare the mechanical energy and shape recovery of **elastic** versus **inelastic** collisions.

**Hint:**
Look at shape restoration and kinetic energy conservation.

**Solution:**
**Answer:**
1. **Elastic collision:** Bodies regain shape completely; total kinetic energy is conserved ($KE_{\text{after}} = KE_{\text{before}}$).
2. **Inelastic collision:** Bodies do not regain shape completely; some energy is lost ($KE_{\text{after}} < KE_{\text{before}}$).

---

## Card 13
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** deformation, reformation, impulse
- **Source:** notes

**Front:**
Compare the impulse of deformation ($J_D$) and impulse of reformation ($J_R$) for $e = 1$, $0 < e < 1$, and $e = 0$.

**Hint:**
Relate them using $e = \frac{J_R}{J_D}$.

**Solution:**
**Answer:**
1. **Elastic ($e = 1$):** $J_R = J_D$ (complete recovery of impulse).
2. **Inelastic ($0 < e < 1$):** $J_R < J_D$ (partial recovery).
3. **Perfectly inelastic ($e = 0$):** $J_R = 0$ (no recovery of impulse).

---

## Card 14
- **Type:** trap
- **Difficulty:** medium
- **Tags:** common-mistake, rough-surface, energy
- **Source:** notes

**Front:**
**Trap:** A student assumes that setting $e = 1$ in any collision guarantees total mechanical energy conservation. Why is this incorrect?

**Hint:**
Check if tangential forces are ignored.

**Solution:**
**Answer:**
1. $e = 1$ only ensures normal restitution without normal energy loss.
2. If the collision surface is rough, tangential **impulsive friction** acts during contact and dissipates mechanical energy, causing $k_f < k_i$.

---

## Card 15
- **Type:** trap
- **Difficulty:** medium
- **Tags:** common-mistake, oblique-collision, velocity-components
- **Source:** notes

**Front:**
**Trap:** A student uses total velocity magnitudes $u_1$ and $u_2$ directly in $e = \frac{v_2 - v_1}{u_1 - u_2}$ for an oblique collision. Explain the error.

**Hint:**
Which direction matters for restitution?

**Solution:**
**Answer:**
1. The restitution formula applies strictly along the **Line of Impact (LOI)** (common normal).
2. Velocities must be resolved along the LOI first; total velocity magnitudes cannot be used directly in oblique impacts.

---

## Card 16
- **Type:** trap
- **Difficulty:** hard
- **Tags:** common-mistake, extended-bodies, rod, contact-point
- **Source:** notes

**Front:**
**Trap:** When a particle hits a rotating rod at an off-center point $C$, a student uses the rod's center-of-mass velocity in the restitution equation. Why is this wrong?

**Hint:**
Which specific velocity governs the contact interface?

**Solution:**
**Answer:**
1. The coefficient of restitution governs the specific **points of contact** during impact.
2. You must use the velocity of the **exact contact point $C$** on the rod resolved along the LOI, not the center-of-mass velocity.

---

## Card 17
- **Asset:** assets/line-of-impact-impulse.webp
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** line-of-impact, diagram, impulse
- **Source:** notes

**Front:**
Based on the diagram showing two colliding bodies, along which line do the equal and opposite normal impulse reaction forces act?

**Hint:**
Look at the common normal at the contact point.

**Solution:**
**Answer:**
1. The impulsive normal forces act along the **Line of Impact (LOI)**, which is the common normal passing through the point of contact.

---

## Card 18
- **Asset:** assets/body-collision-phases.webp
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** deformation, reformation, phases, diagram
- **Source:** notes

**Front:**
Referring to the deformation and reformation phases diagram, what physical condition characterizes the instant of maximum deformation?

**Hint:**
Look at the relative speeds of the two masses at peak compression.

**Solution:**
**Answer:**
1. Both colliding bodies reach the **same common velocity** ($v$) at the instant of maximum deformation.

---

## Card 19
- **Asset:** assets/ground-vs-com-frame-velocities.webp
- **Type:** diagram
- **Difficulty:** hard
- **Tags:** oblique-collision, diagram, stationary-target
- **Source:** notes

**Front:**
In the oblique collision diagram with an initially stationary target sphere $B$, how is the line of impact determined if target $B$ is initially at rest?

**Hint:**
What is the only line along which an initially stationary object receives impulse?

**Solution:**
**Answer:**
1. Since target $B$ is initially at rest, the line of impact must lie along the **direction of motion of $B$ immediately after the collision**.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** numerical, impulse, deformation-energy
- **Source:** quiz

**Front:**
A block of mass $m_1 = 2\text{ kg}$ moving at $6\text{ m/s}$ collides head-on with $m_2 = 4\text{ kg}$ moving at $3\text{ m/s}$ in the same direction ($e = 0.5$). Calculate the impulse of deformation $J_D$.

**Hint:**
Find the common velocity $v$ at maximum deformation first.

**Solution:**
**Answer:**
1. Common velocity: $v = \frac{2(6) + 4(3)}{2 + 4} = 4\text{ m/s}$.
2. Impulse of deformation: $J_D = m_1(u_1 - v) = 2(6 - 4) = 4\text{ N s}$.
