---
deckId: "jee-physics-center-of-mass-momentum-and-collision-oblique-collisions-deck-01"
lessonId: "jee-physics-center-of-mass-momentum-and-collision-oblique-collisions"
title: "Two-Dimensional Oblique Collisions Deck 1"
subject: "Physics"
chapter: "Center of Mass Momentum and Collision"
description: "Core definitions, line of impact, tangential invariance, and oblique elastic collision mechanics."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [oblique-collisions, kinematics, definitions]
- **Source:** oblique-collisions.md

**Front:** What defines a two-dimensional oblique collision between two bodies compared to a head-on collision?
**Hint:** Consider the direction of approach relative to the line connecting centers at impact.
**Solution:**
**Answer:** An oblique collision occurs when the initial velocities are not directed along the line joining the centers of the colliding bodies at impact, causing post-collision motion in two dimensions.

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [line-of-impact, common-normal, definitions]
- **Source:** oblique-collisions.md

**Front:** What is the Line of Impact (LOI) or common normal during a collision between two smooth bodies?
**Hint:** Think about the direction along which internal contact forces act.
**Solution:**
**Answer:** The Line of Impact (LOI) is the common normal direction perpendicular to the contact surfaces at the point of impact, passing through the centers of colliding spheres.

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [common-tangent, smooth-surfaces, definitions]
- **Source:** oblique-collisions.md

**Front:** What is the common tangent direction in an oblique collision between smooth bodies?
**Hint:** It is perpendicular to the line of impact at the contact point.
**Solution:**
**Answer:** The common tangent is the plane tangent to the contact surfaces perpendicular to the LOI, along which no tangential forces act for smooth frictionless bodies.

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [restitution, coefficient-of-restitution, formula]
- **Source:** oblique-collisions.md

**Front:** Write the formula for the coefficient of restitution ($e$) in terms of velocity components along the line of impact.
**Hint:** It relates relative separation speed to relative approach speed strictly along the normal.
**Solution:**
**Answer:** 
$$e = \frac{v_{2n} - v_{1n}}{u_{1n} - u_{2n}}$$
where $u_{1n}, u_{2n}$ are normal velocities before impact and $v_{1n}, v_{2n}$ are normal velocities after impact.

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [tangential-velocity, smooth-surfaces, formula]
- **Source:** oblique-collisions.md

**Front:** How do velocity components of smooth bodies along the common tangent direction change during an oblique collision?
**Hint:** Consider whether any impulse acts along the tangent for frictionless surfaces.
**Solution:**
**Answer:** 
$$v_{1t} = u_{1t}, \quad v_{2t} = u_{2t}$$
The velocity components along the common tangent remain completely unchanged because zero tangential impulse acts between smooth bodies.

## Card 6
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [equal-mass, elastic-collision, derivation]
- **Source:** oblique-collisions.md

**Front:** Derive why two identical smooth balls (mass $m$), with one initially at rest, separate at $90^\circ$ after an elastic oblique collision.
**Hint:** Analyze normal and tangential components when $e = 1$ and masses are equal.
**Solution:**
**Answer:** 
1. Along the common tangent, Ball 1 keeps $v\sin\theta$ and Ball 2 remains at $0$.
2. Along the common normal, identical masses exchange normal velocities ($u_1 = v\cos\theta, u_2 = 0 \implies v_{1n} = 0, v_{2n} = v\cos\theta$).
3. Thus, Ball 1 moves purely tangentially ($v\sin\theta$) and Ball 2 moves purely normally ($v\cos\theta$), making the angle between their final velocities $90^\circ$.

## Card 7
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [floor-collision, angle-of-reflection, derivation]
- **Source:** oblique-collisions.md

**Front:** Derive the relationship between angle of incidence $\alpha$ and angle of reflection $\beta$ for a ball hitting a smooth horizontal floor with coefficient of restitution $e$.
**Hint:** Equate horizontal tangential velocity and apply $e$ to the vertical normal component.
**Solution:**
**Answer:** 
1. Tangential velocity: $v_t = v_0 \sin\alpha$ (unchanged).
2. Normal velocity: $v_n = e v_0 \cos\alpha$.
3. $\tan\beta = \frac{v_t}{v_n} = \frac{v_0\sin\alpha}{e v_0\cos\alpha} = \frac{\tan\alpha}{e}$.

## Card 8
- **Type:** application
- **Difficulty:** medium
- **Tags:** [vector-velocity, wall-collision, application]
- **Source:** oblique-collisions.md

**Front:** A smooth sphere moving with velocity $\vec{u} = 3\hat{i} + \hat{j}$ collides with a vertical wall parallel to $\hat{j}$. If $e = \frac{1}{2}$, find its post-collision velocity vector $\vec{v}$.
**Hint:** The wall is parallel to $\hat{j}$, so $\hat{i}$ is the normal direction.
**Solution:**
**Answer:** 
1. Tangential component ($\hat{j}$) is unchanged: $v_y = 1$.
2. Normal component ($\hat{i}$) reverses and scales by $e$: $v_x = -\frac{1}{2}(3) = -\frac{3}{2}$.
3. $\vec{v} = -\frac{3}{2}\hat{i} + \hat{j}$.

## Card 9
- **Type:** application
- **Difficulty:** hard
- **Tags:** [kinetic-energy-loss, vector-collision, application]
- **Source:** oblique-collisions.md

**Front:** For the sphere in Card 8 ($\vec{u} = 3\hat{i} + \hat{j}$, mass $m$, $e = \frac{1}{2}$), calculate the loss in kinetic energy upon hitting the vertical wall.
**Hint:** Use $\Delta KE = \frac{1}{2}m u^2 - \frac{1}{2}m v^2$.
**Solution:**
**Answer:** 
1. Initial speed squared: $u^2 = 3^2 + 1^2 = 10$. Final speed squared: $v^2 = \left(\frac{3}{2}\right)^2 + 1^2 = \frac{13}{4}$.
2. $\Delta KE = \frac{1}{2}m(10) - \frac{1}{2}m\left(\frac{13}{4}\right) = 5m - \frac{13m}{8} = \frac{27m}{8}$.

## Card 10
- **Type:** application
- **Difficulty:** hard
- **Tags:** [impulse, vector-momentum, application]
- **Source:** oblique-collisions.md

**Front:** Find the impulse vector $\vec{J}$ imparted by the vertical wall on the sphere in Card 8 ($\vec{u} = 3\hat{i} + \hat{j}$, mass $m$, $e = \frac{1}{2}$).
**Hint:** Impulse equals change in linear momentum: $\vec{J} = m\vec{v} - m\vec{u}$.
**Solution:**
**Answer:** 
1. $\vec{v} = -\frac{3}{2}\hat{i} + \hat{j}$ and $\vec{u} = 3\hat{i} + \hat{j}$.
2. $\vec{J} = m\left(-\frac{3}{2}\hat{i} + \hat{j}\right) - m(3\hat{i} + \hat{j}) = -\frac{9}{2}m\hat{i}$.

## Card 11
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [head-on-vs-oblique, momentum-conservation, comparison]
- **Source:** oblique-collisions.md

**Front:** Compare how linear momentum is conserved in head-on collisions versus two-dimensional oblique collisions.
**Hint:** Consider vector components versus scalar 1D equations.
**Solution:**
**Answer:** 
1. In head-on collisions, motion occurs strictly along one axis, so momentum conservation applies in one scalar equation.
2. In oblique collisions, momentum must be conserved independently along both the $x$ and $y$ axes (or along normal and tangential axes).

## Card 12
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [tangential-vs-normal, impulse-forces, comparison]
- **Source:** oblique-collisions.md

**Front:** Compare the impulse forces acting along the common normal versus the common tangent during an oblique collision of smooth bodies.
**Hint:** Consider surface friction and relative motion.
**Solution:**
**Answer:** 
1. Along the common normal, a large interaction impulse acts, changing velocities and governed by the coefficient of restitution $e$.
2. Along the common tangent, zero impulse acts for smooth surfaces, leaving tangential velocity components unchanged.

## Card 13
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, coefficient-of-restitution, trap]
- **Source:** oblique-collisions.md

**Front:** Why is it incorrect to apply the coefficient of restitution equation directly to total speeds or tangential velocity components in an oblique collision?
**Hint:** Recall the exact vector definition of $e$.
**Solution:**
**Answer:** 
1. The coefficient of restitution $e$ measures the ratio of relative normal velocities strictly along the common normal (line of impact).
2. Applying $e$ to total speeds ignores directional components and tangential invariance, leading to severe calculation errors.

## Card 14
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, tangential-velocity, trap]
- **Source:** oblique-collisions.md

**Front:** What common error do students make regarding tangential velocity when a rough (frictionless) assumption is violated?
**Hint:** Think about what friction introduces along the tangent.
**Solution:**
**Answer:** 
1. Students often assume tangential velocity remains unchanged even when surfaces are rough.
2. In rough collisions, tangential friction exerts a non-zero impulse, changing tangential velocities and causing rotation or spin.

## Card 15
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [line-of-impact, geometry, diagram]
- **Source:** oblique-collisions.md
- **Asset:** assets/line-of-impact-impulse.webp

**Front:** Referring to the diagram of collision impulses, where do equal and opposite normal impulse vectors act between two colliding bodies?
**Hint:** Look at the contact point and surface normal.
**Solution:**
**Answer:** 
1. The impulse vectors act directly along the common normal (Line of Impact) at the point of contact.
2. They are equal in magnitude and opposite in direction for the two interacting bodies.

## Card 16
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [momentum-vectors, 2d-collision, diagram]
- **Source:** oblique-collisions.md
- **Asset:** assets/linear-momentum-conservation-2d.webp

**Front:** How does the 2D vector diagram illustrate total linear momentum conservation before and after an oblique collision?
**Hint:** Examine vector addition of individual momenta.
**Solution:**
**Answer:** 
1. Individual momentum vectors combine via vector addition.
2. The resultant total momentum vector of the system before collision equals the resultant total momentum vector after collision in magnitude and direction.

## Card 17
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [equal-mass, elastic-collision, diagram]
- **Source:** oblique-collisions.md
- **Asset:** assets/oblique-elastic-equal-mass.webp

**Front:** What geometric property of the outgoing velocity vectors is highlighted in the diagram of an oblique elastic collision between equal masses (one at rest)?
**Hint:** Check the angle between the two outgoing trajectories.
**Solution:**
**Answer:** 
1. The diagram shows that the two identical balls separate at a right angle ($90^\circ$) to each other.
2. This occurs because normal velocities are exchanged while tangential velocities remain unchanged.

## Card 18
- **Type:** application
- **Difficulty:** hard
- **Tags:** [parallel-lines-collision, impact-parameter, application]
- **Source:** oblique-collisions.md

**Front:** Two equal spheres of radius $R$ approach each other along parallel lines separated by distance $h$. What trigonometric function determines the angle $\theta$ of the line of impact?
**Hint:** Draw the triangle connecting their centers at the moment of impact.
**Solution:**
**Answer:** 
1. At impact, the distance between centers is $2R$, and the offset perpendicular to motion is $h$.
2. $\sin\theta = \frac{h}{2R}$, where $\theta$ is the angle between the initial velocity vector and the line of impact.

## Card 19
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [oblique-elastic, general-masses, derivation]
- **Source:** oblique-collisions.md

**Front:** Outline the general four-step procedure to solve an oblique elastic collision between two unequal masses $m_1$ and $m_2$ when one is at rest.
**Hint:** Axis setup $\to$ Component resolution $\to$ Conservation/Restitution $\to$ Vector reconstruction.
**Solution:**
**Answer:** 
1. Identify LOI along the line joining centers at impact and set up normal/tangential axes.
2. Resolve initial velocities into normal ($u\cos\theta$) and tangential ($u\sin\theta$) components.
3. Apply 1D momentum conservation and $e$ along the normal to find final normal velocities $v_{1n}, v_{2n}$.
4. Combine final normal and tangential components into resultant vector velocities.

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [mcq, oblique-collisions, quiz]
- **Source:** oblique-collisions.quiz.json

**Front:** In a 2D oblique collision between smooth bodies, what happens to velocity components along the common tangent direction?
**Hint:** Review smooth surface interaction forces and tangential impulse.
**Solution:**
**Answer:** 
1. Zero impulse acts along the common tangent for smooth surfaces.
2. Therefore, the velocity component of each individual body along the common tangent remains completely unchanged.
