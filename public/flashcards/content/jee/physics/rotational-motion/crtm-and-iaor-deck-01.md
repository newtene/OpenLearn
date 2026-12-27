---
deckId: "jee-physics-rotational-motion-crtm-and-iaor-deck-01"
lessonId: "jee-physics-rotational-motion-crtm-and-iaor"
title: "Combined Rotational and Translational Motion Basics and Kinematics"
subject: "Physics"
chapter: "Rotational Motion"
description: "Decomposition of general rigid body motion, velocity and acceleration of points, and kinetic energy in CRTM."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [crtm, kinematics]
- **Source:** CRTM Introduction

**Front:** What is Combined Rotational and Translational Motion (CRTM), also known as general motion of a rigid body?
**Hint:** Think about what happens when an object both moves forward through space and spins around an axis simultaneously.
**Solution:**
**Answer:**
1. CRTM occurs when a rigid body undergoes simultaneous translation (movement of every point along identical paths) and rotation about an axis.
2. Unlike pure translation or pure rotation about a fixed hinge, no single point remains permanently at rest in general plane motion.
3. Examples include a rolling bicycle wheel, a flying baseball bat, or a sliding ladder.

## Card 2
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [crtm, centre-of-mass]
- **Source:** Decomposing General Motion

**Front:** Why is the Centre of Mass (CM) chosen as the primary reference point when decomposing CRTM into translation and pure rotation?
**Hint:** Consider how dynamics equations and kinetic energy cross-terms simplify when using the CM.
**Solution:**
**Answer:**
1. The CM simplifies dynamics because net external force equals total mass times CM acceleration ($\vec{F}_{\text{ext}} = M\vec{a}_{CM}$).
2. In kinetic energy and angular momentum decompositions, using the CM causes the linear momentum cross-term to vanish identically ($\sum m_i \vec{v}_{i/CM} = \vec{0}$).
3. Furthermore, angular velocity $\vec{\omega}$ and angular acceleration $\vec{\alpha}$ are independent of the choice of reference point for a rigid body.

## Card 3
- **Type:** definition
- **Difficulty:** hard
- **Tags:** [crtm, acceleration, ic]
- **Source:** Instantaneous Centre

**Front:** What is the physical distinction between the velocity vector and the acceleration vector of the Instantaneous Centre of zero velocity (IC) at any given instant?
**Hint:** Think about whether having zero velocity implies having zero acceleration for the contact point of a rolling wheel.
**Solution:**
**Answer:**
1. The Instantaneous Centre has **zero velocity** ($\vec{v}_{IC} = \vec{0}$) at that specific instant by definition.
2. However, the IC does **not** necessarily have zero acceleration ($\vec{a}_{IC} \neq \vec{0}$).
3. For example, for a wheel rolling without slipping on a flat surface, the bottom contact point has a non-zero centripetal acceleration directed toward the centre ($\vec{a} = \omega^2 R \hat{j}$).

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [crtm, velocity]
- **Source:** Velocity of a Point

**Front:** What is the vector equation for the velocity $\vec{v}_P$ of any arbitrary point $P$ on a rigid body undergoing CRTM?
**Hint:** It combines translational velocity of the reference point with cross product of angular velocity and relative position vector.
**Solution:**
**Answer:**
1. The velocity equation is $\vec{v}_P = \vec{v}_{CM} + \vec{\omega} \times \vec{r}_{P/CM}$.
2. Here $\vec{v}_{CM}$ is the translational velocity of the centre of mass.
3. $\vec{\omega}$ is the angular velocity vector and $\vec{r}_{P/CM}$ is the position vector of point $P$ relative to the CM.

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [crtm, acceleration]
- **Source:** Acceleration of a Point

**Front:** What is the complete vector equation for the acceleration $\vec{a}_P$ of any point $P$ on a rigid body in CRTM?
**Hint:** It includes translational acceleration of the CM plus tangential and centripetal rotational acceleration terms.
**Solution:**
**Answer:**
1. The acceleration equation is $\vec{a}_P = \vec{a}_{CM} + \vec{\alpha} \times \vec{r} + \vec{\omega} \times (\vec{\omega} \times \vec{r})$.
2. $\vec{a}_{CM}$ is the acceleration of the centre of mass.
3. $\vec{\alpha} \times \vec{r}$ is the tangential acceleration component ($\vec{a}_t$), and $\vec{\omega} \times (\vec{\omega} \times \vec{r}) = -\omega^2 \vec{r}$ is the centripetal component ($\vec{a}_n$).

## Card 6
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [crtm, kinetic-energy]
- **Source:** Kinetic Energy in CRTM

**Front:** Write the general formula for the total kinetic energy $KE$ of a rigid body in combined rotational and translational motion.
**Hint:** It is the sum of translational kinetic energy of the CM and rotational kinetic energy about the CM.
**Solution:**
**Answer:**
1. The total kinetic energy formula is $KE = \frac{1}{2} I_{CM} \omega^2 + \frac{1}{2} M v_{CM}^2$.
2. $\frac{1}{2} M v_{CM}^2$ represents the translational kinetic energy of the total mass $M$ concentrated at the CM.
3. $\frac{1}{2} I_{CM} \omega^2$ represents the rotational kinetic energy about the axis passing through the CM.

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [crtm, rolling, kinetic-energy]
- **Source:** Kinetic Energy in CRTM

**Front:** Express the total kinetic energy of a circular rigid body of mass $M$, radius $R$, and radius of gyration $K$ undergoing pure rolling without slipping ($v_{CM} = \omega R$).
**Hint:** Substitute $I_{CM} = M K^2$ and $\omega = v_{CM}/R$ into the general CRTM kinetic energy expression.
**Solution:**
**Answer:**
1. Starting from $KE = \frac{1}{2} I_{CM} \omega^2 + \frac{1}{2} M v_{CM}^2$ and substituting $I_{CM} = M K^2$:
2. $KE = \frac{1}{2} M K^2 \left(\frac{v_{CM}}{R}\right)^2 + \frac{1}{2} M v_{CM}^2$.
3. Simplifying yields $KE_{\text{rolling}} = \frac{1}{2} M v_{CM}^2 \left(1 + \frac{K^2}{R^2}\right)$.

## Card 8
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [crtm, acceleration, components]
- **Source:** Acceleration of a Point

**Front:** For a rigid body rotating with angular speed $\omega$ and angular acceleration $\alpha$ about the CM in the $xy$-plane, what are the scalar tangential and centripetal acceleration magnitudes for a point at distance $r$ from the CM?
**Hint:** Think of the perpendicular cross-product magnitudes for $\vec{\alpha} \times \vec{r}$ and $-\omega^2 \vec{r}$.
**Solution:**
**Answer:**
1. Tangential acceleration magnitude: $a_t = \alpha r$, directed perpendicular to the position vector $\vec{r}$.
2. Centripetal (normal) acceleration magnitude: $a_n = \omega^2 r$, directed radially inward toward the CM.
3. Total rotational acceleration magnitude: $a_{\text{rot}} = \sqrt{(\alpha r)^2 + (\omega^2 r)^2} = r \sqrt{\alpha^2 + \omega^4}$.

## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [crtm, kinetic-energy, derivation]
- **Source:** Kinetic Energy Derivation

**Front:** In the derivation of total kinetic energy for CRTM, why does the cross-term $\left( \sum_i m_i \vec{v}_{i/CM} \right) \cdot \vec{v}_{CM}$ vanish?
**Hint:** Relate $\sum_i m_i \vec{v}_{i/CM}$ to the total momentum in the centre-of-mass frame.
**Solution:**
**Answer:**
1. The term $\sum_i m_i \vec{v}_{i/CM}$ represents the total linear momentum of all particles evaluated relative to the centre of mass.
2. By the fundamental definition of the centre of mass, the sum of mass-weighted position vectors and velocity vectors relative to the CM is identically zero.
3. Therefore, $\sum_i m_i \vec{v}_{i/CM} = \vec{0}$, causing the cross-term in the kinetic energy expansion to vanish completely.

## Card 10
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [crtm, kinetic-energy, derivation]
- **Source:** Kinetic Energy Derivation

**Front:** Outline the key steps in expanding the particle-sum kinetic energy $KE = \frac{1}{2} \sum m_i v_i^2$ using velocity decomposition $\vec{v}_i = \vec{v}_{i/CM} + \vec{v}_{CM}$ to arrive at the CRTM kinetic energy formula.
**Hint:** Expand the dot product $(\vec{v}_{i/CM} + \vec{v}_{CM}) \cdot (\vec{v}_{i/CM} + \vec{v}_{CM})$ across the summation.
**Solution:**
**Answer:**
1. Write particle velocity as $\vec{v}_i = \vec{v}_{i/CM} + \vec{v}_{CM}$ and substitute into $KE = \frac{1}{2} \sum_i m_i (\vec{v}_i \cdot \vec{v}_i)$.
2. Expand the dot product into three sums: $\frac{1}{2} \sum m_i v_{i/CM}^2 + \left(\sum m_i \vec{v}_{i/CM}\right) \cdot \vec{v}_{CM} + \frac{1}{2} \left(\sum m_i\right) v_{CM}^2$.
3. Evaluate terms: first term is $\frac{1}{2} I_{CM} \omega^2$, middle term vanishes ($\sum m_i \vec{v}_{i/CM} = 0$), and third term is $\frac{1}{2} M v_{CM}^2$.

## Card 11
- **Type:** application
- **Difficulty:** easy
- **Tags:** [crtm, rolling, velocity]
- **Source:** Rolling Motion

**Front:** What is the instantaneous velocity of the topmost point of a solid cylinder of radius $R$ rolling without slipping with speed $v_{CM}$ on a horizontal ground?
**Hint:** Combine translational velocity $v_{CM}$ with rotational velocity $\omega R = v_{CM}$ at the top point.
**Solution:**
**Answer:**
1. At the topmost point, the translational velocity is $\vec{v}_{CM} = v_{CM}\hat{i}$ and the rotational velocity is $\vec{\omega} \times \vec{r} = (\omega R)\hat{i} = v_{CM}\hat{i}$.
2. Adding both contributions: $\vec{v}_{\text{top}} = v_{CM}\hat{i} + v_{CM}\hat{i} = 2 v_{CM}\hat{i}$.
3. Thus, the topmost point moves forward with speed $2 v_{CM}$.

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [crtm, acceleration, disc]
- **Source:** Worked Example 1

**Front:** For a disc of radius $R$ in CRTM with CM acceleration $a\hat{i}$, clockwise angular velocity $\omega$, and clockwise angular acceleration $\alpha$ ($\vec{\alpha} = -\alpha\hat{k}$), what is the total acceleration vector of the bottommost point ($\vec{r} = -R\hat{j}$)?
**Hint:** Superimpose translational acceleration $a\hat{i}$, tangential acceleration $(-\alpha\hat{k}) \times (-R\hat{j})$, and centripetal acceleration $-\omega^2(-R\hat{j})$.
**Solution:**
**Answer:**
1. Translational acceleration: $a\hat{i}$.
2. Tangential acceleration: $(-\alpha\hat{k}) \times (-R\hat{j}) = -\alpha R \hat{i}$.
3. Centripetal acceleration: $-\omega^2(-R\hat{j}) = \omega^2 R \hat{j}$. Combining all gives $(a - \alpha R)\hat{i} + \omega^2 R \hat{j}$.

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [crtm, kinetic-energy, sphere]
- **Source:** Quick Check 1

**Front:** Calculate the total kinetic energy of a uniform solid sphere of mass $M = 0.200\text{ kg}$ rolling without slipping with CM velocity $v_{CM} = 0.02\text{ m/s}$ ($I_{CM} = \frac{2}{5} M R^2$).
**Hint:** Use the rolling kinetic energy formula $KE = \frac{1}{2} M v_{CM}^2 (1 + K^2/R^2)$ where $K^2/R^2 = 2/5$.
**Solution:**
**Answer:**
1. For a solid sphere, $I_{CM} = \frac{2}{5} M R^2$, so $K^2/R^2 = \frac{2}{5}$.
2. Total rolling kinetic energy is $KE = \frac{1}{2} M v_{CM}^2 \left(1 + \frac{2}{5}\right) = \frac{7}{10} M v_{CM}^2$.
3. Substituting values: $KE = 0.7 \times 0.200\text{ kg} \times (0.02\text{ m/s})^2 = 5.6 \times 10^{-5}\text{ J}$.

## Card 14
- **Type:** application
- **Difficulty:** hard
- **Tags:** [crtm, acceleration, disc]
- **Source:** Worked Example 1

**Front:** For a disc of radius $R$ in CRTM with $\vec{a}_{CM} = a\hat{i}$, clockwise $\omega$, and clockwise $\alpha$, what is the total acceleration vector at point 5 located halfway up along the positive $y$-axis ($\vec{r} = \frac{R}{2}\hat{j}$)?
**Hint:** Compute translational, tangential $\vec{\alpha} \times \vec{r}$, and centripetal $-\omega^2 \vec{r}$ components at $\vec{r} = \frac{R}{2}\hat{j}$.
**Solution:**
**Answer:**
1. Translational acceleration: $a\hat{i}$.
2. Tangential acceleration: $(-\alpha\hat{k}) \times \left(\frac{R}{2}\hat{j}\right) = \frac{\alpha R}{2} \hat{i}$.
3. Centripetal acceleration: $-\omega^2 \left(\frac{R}{2}\hat{j}\right) = -\frac{\omega^2 R}{2}\hat{j}$. Summing terms gives $\left(a + \frac{\alpha R}{2}\right)\hat{i} - \frac{\omega^2 R}{2}\hat{j}$.

## Card 15
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [crtm, kinematics, comparison]
- **Source:** CRTM Introduction

**Front:** Compare the particle trajectories in pure translation, pure rotation about a fixed axis, and Combined Rotational and Translational Motion (CRTM).
**Hint:** Consider whether all points move along parallel lines, circular arcs, or complex cycloidal/general curves.
**Solution:**
**Answer:**
1. **Pure Translation:** Every particle in the rigid body moves along identical, parallel trajectories at any instant.
2. **Pure Rotation:** Every particle moves in circular paths centered on a fixed, stationary axis.
3. **CRTM (General Motion):** Particles move along complex curves (such as cycloids for rolling bodies) because translation and rotation occur simultaneously.

## Card 16
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [crtm, kinetic-energy, rolling]
- **Source:** Kinetic Energy in CRTM

**Front:** Compare the kinetic energy distribution between translation and rotation for a solid cylinder ($I = \frac{1}{2}MR^2$) versus a thin cylindrical shell ($I = MR^2$) rolling without slipping at the same $v_{CM}$.
**Hint:** Compare their radius of gyration squared ratios $K^2/R^2$ ($1/2$ vs $1$).
**Solution:**
**Answer:**
1. Translational kinetic energy $KE_{\text{trans}} = \frac{1}{2} M v_{CM}^2$ is identical for both bodies at the same $v_{CM}$.
2. Rotational kinetic energy is $KE_{\text{rot}} = \frac{1}{2} I_{CM} \omega^2 = \frac{1}{2} M v_{CM}^2 \left(\frac{K^2}{R^2}\right)$.
3. For a solid cylinder ($K^2/R^2 = 0.5$), $KE_{\text{rot}}$ is $50\%$ of $KE_{\text{trans}}$, whereas for a thin shell ($K^2/R^2 = 1.0$), $KE_{\text{rot}}$ equals $100\%$ of $KE_{\text{trans}}$.

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [crtm, acceleration, trap]
- **Source:** Common Mistakes and JEE Traps

**Front:** What is the common trap regarding the acceleration of the Instantaneous Centre of zero velocity (IC) in rolling motion?
**Hint:** Do not confuse zero velocity with zero acceleration at the ground contact point.
**Solution:**
**Answer:**
1. **Wrong:** Assuming that because the IC has zero velocity ($\vec{v}_{IC} = \vec{0}$), its acceleration must also be zero ($\vec{a}_{IC} = \vec{0}$).
2. **Right:** The IC has zero velocity only instantaneously.
3. For a rolling wheel on flat ground, the contact point experiences a centripetal acceleration of $\omega^2 R$ directed towards the wheel centre.

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [crtm, kinematics, trap]
- **Source:** Decomposing General Motion

**Front:** What misconception often arises regarding whether angular velocity $\vec{\omega}$ and angular acceleration $\vec{\alpha}$ depend on the choice of reference point on a rigid body?
**Hint:** Think about whether different parts of a rigid body rotate at different rates.
**Solution:**
**Answer:**
1. **Wrong:** Assuming that angular velocity $\vec{\omega}$ or angular acceleration $\vec{\alpha}$ changes depending on whether you calculate them about the CM or another point on the body.
2. **Right:** For any rigid body, $\vec{\omega}$ and $\vec{\alpha}$ are universal intrinsic properties of the whole body at any instant.
3. Every particle in a rigid body shares the exact same angular velocity and angular acceleration regardless of the reference point chosen.

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [crtm, decomposition, diagram]
- **Source:** Decomposing General Motion
- **Asset:** assets/crtm-decomposition.webp

**Front:** Based on Figure 1 (`assets/crtm-decomposition.webp`), how is combined rolling motion decomposed into simpler component motions?
**Hint:** Look at how pure translation of the CM is added to pure rotation about the CM.
**Solution:**
**Answer:**
1. **Pure Translation:** The wheel's centre translates forward with velocity $\vec{v}_{CM}$ while non-spinning particles move in parallel paths.
2. **Pure Rotation:** The wheel spins about the axis through its CM with angular velocity $\vec{\omega}$ as if the CM were stationary.
3. **Superposition:** The vector sum of pure translation and pure rotation yields the exact general rolling motion of the rigid body.

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [crtm, kinetic-energy, review]
- **Source:** Quiz Rephrasing

**Front:** In the derivation of kinetic energy for a rigid body in general motion, why does the interaction term involving $\sum_i m_i \vec{v}_{i/CM}$ evaluate to zero?
**Hint:** Review the center of mass definition in terms of momentum relative to the CM frame.
**Solution:**
**Answer:**
1. By definition, the centre of mass is the point where the weighted sum of position vectors relative to the CM is zero ($\sum m_i \vec{r}_{i/CM} = \vec{0}$).
2. Differentiating this relation with respect to time gives $\sum m_i \vec{v}_{i/CM} = \vec{0}$.
3. Consequently, the momentum cross-term vanishes identically, leaving only translational and rotational kinetic energy terms.
