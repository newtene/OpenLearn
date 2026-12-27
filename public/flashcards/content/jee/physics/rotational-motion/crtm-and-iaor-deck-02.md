---
deckId: "jee-physics-rotational-motion-crtm-and-iaor-deck-02"
lessonId: "jee-physics-rotational-motion-crtm-and-iaor"
title: "General Motion Dynamics and Instantaneous Axis of Rotation"
subject: "Physics"
chapter: "Rotational Motion"
description: "Dynamics of general rigid body motion, angular momentum, instantaneous center, and advanced rod/disc problems."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [iar, ic, kinematics]
- **Source:** Instantaneous Axis of Rotation

**Front:** What is the Instantaneous Axis of Rotation (IAR) and its intersection point, the Instantaneous Centre (IC), for a rigid body in general plane motion?
**Hint:** Think of a line about which the body can be conceived to be in pure rotation at a given single instant.
**Solution:**
**Answer:**
1. The IAR is a temporary line perpendicular to the plane of motion about which the rigid body appears to be performing pure rotation at that exact instant.
2. The point where the IAR intersects the plane of motion is called the Instantaneous Centre (IC).
3. At that instant, the velocity of the IC is zero ($\vec{v}_{IC} = \vec{0}$), and its location continuously shifts over time.

## Card 2
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [ic, velocity, kinematics]
- **Source:** Instantaneous Axis of Rotation

**Front:** What is the physical significance of the velocity distribution around the Instantaneous Centre (IC) in plane motion?
**Hint:** Relate velocity of any point $P$ to its perpendicular distance from the IC and angular velocity $\omega$.
**Solution:**
**Answer:**
1. The velocity of any point $P$ on the body is given by $\vec{v}_P = \vec{\omega} \times \vec{r}_{P/IC}$.
2. The position vector $\vec{r}_{P/IC}$ from the IC to point $P$ is always perpendicular to $\vec{v}_P$.
3. The magnitude of velocity is directly proportional to the distance from the IC ($v_P = \omega r_{P/IC}$), exactly as in pure rotation about a fixed axis.

## Card 3
- **Type:** definition
- **Difficulty:** hard
- **Tags:** [rigid-body, kinematics]
- **Source:** Decomposing General Motion

**Front:** Why are the angular displacement, angular velocity ($\vec{\omega}$), and angular acceleration ($\vec{\alpha}$) universal and identical for all points on a rigid body regardless of the reference point chosen?
**Hint:** Consider the rigidity constraint where inter-particle distances remain strictly constant.
**Solution:**
**Answer:**
1. Because the rigid body maintains fixed distances between all pairs of particles, no particle can have a different angular rotation rate than any other particle.
2. If different parts rotated at different rates, the body would deform or tear apart, violating the definition of rigidity.
3. Thus, $\vec{\omega}$ and $\vec{\alpha}$ are intrinsic global properties of the entire rigid body at any instant.

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [dynamics, newton-laws]
- **Source:** Dynamics of General Motion

**Front:** State the equation governing the translational motion of the centre of mass for a rigid body in CRTM.
**Hint:** It is Newton's second law applied to the total mass concentrated at the CM.
**Solution:**
**Answer:**
1. The translational equation of motion is $\vec{F}_{\text{ext}} = M \vec{a}_{CM}$.
2. Here $\vec{F}_{\text{ext}}$ is the net external force acting on the rigid body.
3. $M$ is the total mass of the body, and $\vec{a}_{CM}$ is the linear acceleration of the centre of mass.

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [dynamics, torque]
- **Source:** Dynamics of General Motion

**Front:** State the equation governing the rotational motion of a rigid body in CRTM about the axis passing through its centre of mass.
**Hint:** Relate net external torque about the CM to moment of inertia and angular acceleration.
**Solution:**
**Answer:**
1. The rotational equation of motion about the CM is $\vec{\tau}_{CM} = I_{CM} \vec{\alpha}$.
2. $\vec{\tau}_{CM}$ is the net external torque calculated about the centre of mass.
3. $I_{CM}$ is the moment of inertia about the axis through the CM, and $\vec{\alpha}$ is the angular acceleration vector.

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [angular-momentum, crtm]
- **Source:** Dynamics of General Motion

**Front:** What is the formula for the total angular momentum $\vec{L}_A$ of a rigid body about an arbitrary reference point $A$ in CRTM?
**Hint:** It consists of spin angular momentum about the CM plus orbital angular momentum of the CM about point $A$.
**Solution:**
**Answer:**
1. The total angular momentum is $\vec{L}_A = I_{CM} \vec{\omega} + \vec{r}_{CM} \times M \vec{v}_{CM}$.
2. $I_{CM}\vec{\omega}$ is the intrinsic angular momentum about the centre of mass.
3. $\vec{r}_{CM} \times M\vec{v}_{CM}$ is the orbital angular momentum of the centre of mass relative to point $A$.

## Card 7
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [ic, geometry, formula]
- **Source:** Instantaneous Axis of Rotation

**Front:** How do you determine the perpendicular distance $r$ from a point $P$ (whose velocity magnitude $v_P$ and angular velocity $\omega$ are known) to the Instantaneous Centre (IC)?
**Hint:** Use the pure rotation velocity relation $v = \omega r$ centered at the IC.
**Solution:**
**Answer:**
1. The distance is given by $r = \frac{v_P}{\omega}$.
2. The IC is located along the line drawn perpendicular to $\vec{v}_P$ at point $P$.
3. The correct side of $P$ is chosen such that rotation about the IC with angular velocity $\omega$ produces the correct direction of $\vec{v}_P$.

## Card 8
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [rod, angular-velocity, formula]
- **Source:** Instantaneous Axis of Rotation

**Front:** What is the quick formula for finding the angular velocity $\omega$ of a rigid rod $AB$ when the perpendicular velocity components $v_{A\perp}$ and $v_{B\perp}$ of its ends are known?
**Hint:** Divide the relative perpendicular velocity difference by the rod length $AB$.
**Solution:**
**Answer:**
1. The formula is $\omega = \frac{|\vec{v}_{BA\perp}|}{AB} = \frac{|v_{B\perp} - v_{A\perp}|}{AB}$.
2. $v_{A\perp}$ and $v_{B\perp}$ are velocity components perpendicular to the line joining $A$ and $B$.
3. This relation directly follows from rigid body velocity decomposition along the rod endpoints.

## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [dynamics, torque, derivation]
- **Source:** Dynamics of General Motion

**Front:** Outline how the rotational equation of motion $\vec{\tau}_{CM} = I_{CM}\vec{\alpha}$ is established for a rigid body in general motion.
**Hint:** Sum the torques of internal and external forces about the centre of mass.
**Solution:**
**Answer:**
1. Sum individual particle torques about the CM: $\vec{\tau}_{CM} = \sum \vec{r}_{i/CM} \times \vec{F}_i$.
2. Forces on particle $i$ include external forces and internal forces from other particles.
3. By Newton's third law, internal forces are equal and opposite along the line joining particles, so their net torque about any point (including CM) is zero, leaving only external torques equal to $I_{CM}\vec{\alpha}$.

## Card 10
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [angular-momentum, torque, derivation]
- **Source:** Dynamics of General Motion

**Front:** Explain why differentiating angular momentum about an arbitrary point $A$ gives $\frac{d\vec{L}_A}{dt} \neq I_A \frac{d\vec{\omega}}{dt}$ in general motion.
**Hint:** Consider time derivatives of position vector $\vec{r}_{CM}$ and velocity $\vec{v}_{CM}$ when $A$ may be accelerating.
**Solution:**
**Answer:**
1. Total angular momentum about $A$ is $\vec{L}_A = I_{CM}\vec{\omega} + \vec{r}_{CM} \times M\vec{v}_{CM}$.
2. Differentiating with respect to time generates cross-product terms involving $\frac{d\vec{r}_{CM}}{dt}$ and $\frac{d\vec{v}_{CM}}{dt}$ ($\vec{a}_{CM}$).
3. Unless $A$ is an inertial fixed hinge on the axis of rotation, these extra dynamical terms prevent $\frac{d\vec{L}_A}{dt}$ from simply reducing to $I_A \frac{d\vec{\omega}}{dt}$.

## Card 11
- **Type:** application
- **Difficulty:** easy
- **Tags:** [rolling, ic, application]
- **Source:** Instantaneous Axis of Rotation

**Front:** Where is the Instantaneous Centre (IC) located for a wheel rolling without slipping on a horizontal flat road?
**Hint:** Think about which point on the wheel has zero instantaneous contact velocity with the ground.
**Solution:**
**Answer:**
1. The IC is located precisely at the **bottommost contact point** between the wheel and the road.
2. At this point, the velocity of the wheel relative to the stationary ground is zero ($\vec{v}_{IC} = \vec{0}$).
3. All points on the wheel at any instant appear to rotate purely about this ground contact point.

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [rod, velocities, ic]
- **Source:** Worked Example 2

**Front:** A $100\text{ cm}$ rod $AB$ has end velocities $\vec{v}_A = -20\hat{j}\text{ cm/s}$ and $\vec{v}_B = 30\hat{j}\text{ cm/s}$. What is its angular speed $\omega$ and the distance of the IC from end $A$?
**Hint:** Use $\omega = \frac{|v_B - v_A|}{AB}$ for antiparallel velocities and $r_A = \frac{v_A}{\omega}$.
**Solution:**
**Answer:**
1. Since $\vec{v}_A$ and $\vec{v}_B$ are antiparallel, $\omega = \frac{|30 - (-20)|}{100\text{ cm}} = \frac{50}{100} = 0.5\text{ rad/s}$.
2. The distance of the IC from $A$ is $r_A = \frac{v_A}{\omega} = \frac{20\text{ cm/s}}{0.5\text{ rad/s}} = 40\text{ cm}$.
3. The IC lies on the rod between $A$ and $B$, $40\text{ cm}$ from $A$.

## Card 13
- **Type:** application
- **Difficulty:** hard
- **Tags:** [rod, ic, coordinates]
- **Source:** Worked Example 3

**Front:** A $50\text{ cm}$ rod $AB$ lies along the $x$-axis from $(0,0)$ to $(50,0)$ with $v_{Ay} = -10\text{ cm/s}$, $v_{Bx} = 6.0\text{ cm/s}$, and $\vec{\omega} = 0.4\hat{k}\text{ rad/s}$. What are the $(x, y)$ coordinates of its IC?
**Hint:** Use the rigid-body constraint $v_{Ax} = v_{Bx}$ and set $\vec{v}_P = \vec{v}_A + \vec{\omega} \times \vec{AP} = \vec{0}$.
**Solution:**
**Answer:**
1. By rod rigidity, $v_{Ax} = v_{Bx} = 6.0\text{ cm/s}$, so $\vec{v}_A = 6.0\hat{i} - 10\hat{j}\text{ cm/s}$.
2. Setting $\vec{v}_P = (6.0\hat{i} - 10\hat{j}) + (0.4\hat{k}) \times (x\hat{i} + y\hat{j}) = \vec{0}$.
3. Equating components gives $6.0 - 0.4y = 0 \implies y = 15\text{ cm}$ and $-10 + 0.4x = 0 \implies x = 25\text{ cm}$, yielding $(25\text{ cm}, 15\text{ cm})$.

## Card 14
- **Type:** application
- **Difficulty:** medium
- **Tags:** [rod, velocity, midpoint]
- **Source:** Worked Example 2

**Front:** For the $100\text{ cm}$ rod $AB$ with $\vec{v}_A = -20\hat{j}\text{ cm/s}$, $\vec{v}_B = 30\hat{j}\text{ cm/s}$, and $\omega = 0.5\text{ rad/s}$ ($\vec{\omega} = 0.5\hat{k}$), what is the velocity of the midpoint $C$?
**Hint:** Use $\vec{v}_C = \vec{v}_A + \vec{\omega} \times \vec{AC}$ where $\vec{AC} = 50\hat{i}\text{ cm}$.
**Solution:**
**Answer:**
1. Using $\vec{v}_C = \vec{v}_A + \vec{\omega} \times \vec{AC}$.
2. Substitute values: $\vec{v}_C = -20\hat{j} + (0.5\hat{k}) \times (50\hat{i}) = -20\hat{j} + 25\hat{j}$.
3. Result: $\vec{v}_C = 5.0\hat{j}\text{ cm/s}$.

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [ic, geometry, comparison]
- **Source:** Instantaneous Axis of Rotation

**Front:** Compare how the Instantaneous Centre (IC) is located when two points $A$ and $B$ have **antiparallel** velocities versus **parallel** velocities in the same direction.
**Hint:** Contrast whether the IC lies between segment $AB$ ($r_A + r_B = d$) or outside segment $AB$ ($r_B - r_A = d$).
**Solution:**
**Answer:**
1. **Antiparallel Velocities (opposite directions):** The IC lies **between** points $A$ and $B$ on the segment, satisfying $r_A + r_B = d$.
2. **Parallel Velocities (same direction):** The IC lies **outside** the segment $AB$ (closer to the slower point), satisfying $r_B - r_A = d$.
3. If velocities are equal in magnitude and direction ($\omega = 0$), the IC is located at infinity (pure translation).

## Card 16
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [dynamics, torque, comparison]
- **Source:** Dynamics of General Motion

**Front:** Compare applying the torque equation about the Centre of Mass ($\vec{\tau}_{CM} = I_{CM}\vec{\alpha}$) versus about an accelerating reference point $A$ in CRTM.
**Hint:** Consider whether pseudo forces exert torque about the CM.
**Solution:**
**Answer:**
1. **About the Centre of Mass:** The equation $\vec{\tau}_{CM} = I_{CM}\vec{\alpha}$ applies directly using only real external torques, because any pseudo-force acting on the mass passes through the CM and exerts zero torque.
2. **About an Accelerating Point $A$:** You cannot write $\vec{\tau}_A = I_A \vec{\alpha}$ directly unless you account for the non-inertial acceleration of point $A$ by introducing a pseudo force $-M\vec{a}_A$ acting at the CM and including its torque.

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [dynamics, torque, trap]
- **Source:** Common Mistakes and JEE Traps

**Front:** What critical error occurs when applying $\sum \vec{\tau}_A = I_A \vec{\alpha}$ to a rigid body in general motion about an arbitrary non-inertial point $A$?
**Hint:** Remember that general motion points experience linear acceleration.
**Solution:**
**Answer:**
1. **Wrong:** Assuming that $\frac{d\vec{L}_A}{dt} = I_A \vec{\alpha}$ holds true for any arbitrary or accelerating point $A$ in general motion.
2. **Right:** In CRTM, $\frac{d\vec{L}_A}{dt} \neq I_A \frac{d\vec{\omega}}{dt}$ because of changing position and velocity terms.
3. Always apply torque equations about the **centre of mass** where $\vec{\tau}_{CM} = I_{CM}\vec{\alpha}$ is universally valid.

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [ic, geometry, trap]
- **Source:** Instantaneous Axis of Rotation

**Front:** What common misconception exists regarding whether the Instantaneous Centre (IC) must always lie on the physical material of the rigid body?
**Hint:** Think of a rolling ring or a curved rod where the geometric centre is empty space.
**Solution:**
**Answer:**
1. **Wrong:** Believing that the Instantaneous Centre of rotation must always coincide with physical matter belonging to the rigid body.
2. **Right:** The IC is a purely geometric and kinematic point in space.
3. For objects like rings, hollow cylinders, or bent rods, the IC frequently lies in empty space outside the physical boundaries of the body.

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [ic, velocity, diagram]
- **Source:** Instantaneous Axis of Rotation
- **Asset:** assets/wheel-ic-velocities.webp

**Front:** Based on Figure 2 (`assets/wheel-ic-velocities.webp`), how does the linear velocity distribution vary across a rolling wheel relative to its ground contact point?
**Hint:** Examine how velocity increases linearly with distance from the bottom contact point.
**Solution:**
**Answer:**
1. At the ground contact point (the IC), the velocity is zero ($\vec{v} = \vec{0}$).
2. Moving upwards through the wheel, velocity vectors grow linearly in proportion to the perpendicular distance from the contact point.
3. At the centre of mass, velocity equals $v_{CM}$, and at the topmost point, velocity reaches a maximum of $2v_{CM}$.

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [rod, ic, review]
- **Source:** Quiz Rephrasing

**Front:** A $100\text{ cm}$ rod has end velocities $\vec{v}_A = -20\hat{j}\text{ cm/s}$ and $\vec{v}_B = 30\hat{j}\text{ cm/s}$ perpendicular to its length. What is its angular speed and the position of its instantaneous center?
**Hint:** Use relative velocity difference divided by rod length for angular speed.
**Solution:**
**Answer:**
1. Angular speed $\omega = \frac{|30 - (-20)|}{100} = 0.5\text{ rad/s}$.
2. Distance of IC from end $A$ is $r_A = \frac{v_A}{\omega} = \frac{20}{0.5} = 40\text{ cm}$.
3. The IC lies on the segment $AB$, $40\text{ cm}$ from $A$.
