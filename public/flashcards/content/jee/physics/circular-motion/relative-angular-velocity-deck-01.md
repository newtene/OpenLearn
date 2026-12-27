---
deckId: "jee-physics-circular-motion-relative-angular-velocity-deck-01"
lessonId: "jee-physics-circular-motion-relative-angular-velocity"
title: "Relative Angular Velocity: Fundamentals and Concentric Circles"
subject: "Physics"
chapter: "Circular Motion"
description: "Comprehensive flashcards covering definition of relative angular velocity, origin dependence, perpendicular velocity components, and concentric circular motion problems."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [relative-angular-velocity, fundamentals, origin]
- **Source:** public/openlearn/content/jee/physics/circular-motion/relative-angular-velocity.md

**Front:** Why is angular velocity considered relative rather than absolute in mechanics?

**Hint:** Think about how the angle made by a position vector with a fixed reference line changes when you move your vantage point from the center to a point on the circumference.

**Solution:**
**Answer:**
1. Angular velocity is defined as the rate of change of angular position of a particle with respect to a chosen origin ($d\alpha/dt$).
2. When observed from different origins (e.g., the center of a circle vs. a point on its rim), the position vector sweeps through different angles at different rates.
3. Therefore, like linear velocity, angular velocity has no absolute meaning without specifying the observer's position (origin).

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [relative-angular-velocity, formula, kinematics]
- **Source:** public/openlearn/content/jee/physics/circular-motion/relative-angular-velocity.md

**Front:** What is the fundamental formula for the relative angular velocity $\omega_{AB}$ of particle $A$ with respect to particle $B$?

**Hint:** Consider which component of relative velocity is responsible for rotating the line joining $A$ and $B$, and divide by their separation.

**Solution:**
**Answer:**
1. The relative angular velocity is given by $\omega_{AB} = \frac{(v_{AB})_\perp}{r_{AB}}$.
2. Here, $(v_{AB})_\perp$ is the component of the relative velocity vector of $A$ with respect to $B$ that is strictly perpendicular to the line joining $A$ and $B$.
3. $r_{AB}$ is the instantaneous separation distance between particles $A$ and $B$.

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [relative-angular-velocity, velocity-components, line-of-sight]
- **Source:** public/openlearn/content/jee/physics/circular-motion/relative-angular-velocity.md

**Front:** Why do velocity components along the line joining two particles contribute nothing to their relative angular velocity?

**Hint:** Consider whether a velocity directed straight toward or away from an observer changes the angle of the line of sight or only changes the distance.

**Solution:**
**Answer:**
1. Velocity components directed along the line $AB$ only change the separation distance $r_{AB}$ (bringing particles closer or moving them apart).
2. By definition, angular velocity measures the rate of rotation of the position vector (line of sight).
3. Since radial motion does not change the orientation angle of the line joining the particles, its contribution to angular velocity is zero.

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [concentric-circles, closest-approach, relative-angular-velocity]
- **Source:** public/openlearn/content/jee/physics/circular-motion/relative-angular-velocity.md

**Front:** Write the formula for the angular velocity $\omega_{BA}$ of particle $B$ with respect to $A$ when two particles move on concentric circles in the same direction at their instant of closest approach.

**Hint:** At closest approach on concentric circles, both velocity vectors are tangential and perpendicular to the radial line connecting them.

**Solution:**
**Answer:**
1. At closest approach, $O$, $A$, and $B$ are collinear, and both velocities are perpendicular to the radial line $AB$.
2. The relative perpendicular speed is $(v_{BA})_\perp = v_B - v_A$.
3. The separation is $r_{BA} = r_B - r_A$, yielding $\omega_{BA} = \frac{v_B - v_A}{r_B - r_A}$.

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [angular-speed, center-origin, concentric-circles]
- **Source:** public/openlearn/content/jee/physics/circular-motion/relative-angular-velocity.md

**Front:** What represents the rate of change of the angle $\theta$ between the position vectors $\overrightarrow{OA}$ and $\overrightarrow{OB}$ of two particles moving on concentric circles about center $O$?

**Hint:** This is measured directly from the center $O$, not from one of the particles.

**Solution:**
**Answer:**
1. The rate of change of the angle between $\overrightarrow{OA}$ and $\overrightarrow{OB}$ measured from center $O$ is $\frac{d\theta}{dt} = \omega_B - \omega_A$.
2. Here $\omega_A$ and $\omega_B$ are the angular speeds of particles $A$ and $B$ about the common center $O$.
3. This is distinct from the relative angular velocity $\omega_{BA}$ measured between the two particles themselves.

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [meeting-time, circular-track, time-period]
- **Source:** public/openlearn/content/jee/physics/circular-motion/relative-angular-velocity.md

**Front:** What is the formula for the time interval $T$ between consecutive meetings of two particles moving in the same direction on a circular track with time periods $T_1$ and $T_2$?

**Hint:** Set the relative angular displacement equal to one full revolution ($2\pi$).

**Solution:**
**Answer:**
1. The relative angular speed is $\omega_{\text{rel}} = \omega_2 - \omega_1 = \frac{2\pi}{T_2} - \frac{2\pi}{T_1}$.
2. For one particle to lap the other, the relative angular displacement must be $2\pi$.
3. Solving $\omega_{\text{rel}} T = 2\pi$ gives $T = \frac{T_1 T_2}{T_1 - T_2}$ (assuming $T_1 > T_2$).

## Card 7
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [general-motion, perpendicular-components, velocity-resolution]
- **Source:** public/openlearn/content/jee/physics/circular-motion/relative-angular-velocity.md

**Front:** Given two particles $A$ and $B$ separated by distance $r$, with velocities $v_A$ and $v_B$ making angles $\theta_1$ and $\theta_2$ with the extended line $BA$ such that their perpendicular components rotate the line $AB$ in the same sense, what is $\omega_{AB}$?

**Hint:** Resolve both velocity vectors perpendicular to the line $AB$ and combine their contributions.

**Solution:**
**Answer:**
1. The perpendicular component of $\vec{v}_A$ is $v_A \sin\theta_1$ and of $\vec{v}_B$ is $v_B \sin\theta_2$.
2. Since both rotate the line $AB$ in the same sense, their perpendicular effects add up: $(v_{AB})_\perp = v_A \sin\theta_1 + v_B \sin\theta_2$.
3. Dividing by separation $r$ gives $\omega_{AB} = \frac{v_A \sin\theta_1 + v_B \sin\theta_2}{r}$.

## Card 8
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [derivation, clock-hands, second-hand, minute-hand]
- **Source:** public/openlearn/content/jee/physics/circular-motion/relative-angular-velocity.md

**Front:** Derive the time interval between consecutive meetings of the minute hand and second hand of a standard clock.

**Hint:** Calculate the angular speeds of both hands in rad/min and use the relative angular speed $\omega_{\text{sec}} - \omega_{\min}$.

**Solution:**
**Answer:**
1. Minute hand speed $\omega_{\min} = \frac{2\pi}{60}\text{ rad/min}$; second hand speed $\omega_{\text{sec}} = \frac{2\pi}{1}\text{ rad/min}$.
2. Relative angular speed $\omega_{\text{rel}} = 2\pi\left(1 - \frac{1}{60}\right) = 2\pi\left(\frac{59}{60}\right)\text{ rad/min}$.
3. Equating relative angular displacement to $2\pi$: $\left(\frac{59}{60}\right)t = 1 \implies t = \frac{60}{59}\text{ min}$.

## Card 9
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [derivation, angular-acceleration, collision-time]
- **Source:** public/openlearn/content/jee/physics/circular-motion/relative-angular-velocity.md

**Front:** Outline the derivation for the time $t$ when two particles $A$ and $B$ collide on a circle, given initial angular velocities $\omega_A, \omega_B$ and constant angular accelerations $\alpha_A, \alpha_B$ starting from opposite positions ($\Delta\theta_0 = \pi$).

**Hint:** Write the equation of motion for the relative angle $\theta(t) = \theta_0 + \dot{\theta}t + \frac{1}{2}\ddot{\theta}t^2$.

**Solution:**
**Answer:**
1. Initial relative angular velocity $\dot{\theta}_0 = \omega_B - \omega_A$ and relative angular acceleration $\ddot{\theta} = \alpha_B - \alpha_A$.
2. Set relative angular displacement required for collision to $\Delta\theta = \pi$.
3. Solve the quadratic equation $\pi = (\omega_B - \omega_A)t + \frac{1}{2}(\alpha_B - \alpha_A)t^2$ for $t$.

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [application, concentric-circles, closest-approach]
- **Source:** public/openlearn/content/jee/physics/circular-motion/relative-angular-velocity.md

**Front:** Particles $A$ and $B$ move on concentric circles of radii $2\text{ m}$ and $5\text{ m}$ in the same direction with speeds $4\text{ m/s}$ and $10\text{ m/s}$. Find $\omega_{BA}$ at closest approach.

**Hint:** Apply the formula $\omega_{BA} = \frac{v_B - v_A}{r_B - r_A}$.

**Solution:**
**Answer:**
1. Perpendicular relative velocity component at closest approach: $(v_{BA})_\perp = 10 - 4 = 6\text{ m/s}$.
2. Radial separation: $r_{BA} = 5 - 2 = 3\text{ m}$.
3. $\omega_{BA} = \frac{6}{3} = 2\text{ rad/s}$.

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [application, circular-track, runners]
- **Source:** public/openlearn/content/jee/physics/circular-motion/relative-angular-velocity.md

**Front:** Two runners run on a circular track in the same direction with time periods $T_1 = 60\text{ s}$ and $T_2 = 40\text{ s}$. How long does it take for the faster runner to complete one extra revolution relative to the slower runner?

**Hint:** Use the formula $T = \frac{T_1 T_2}{T_1 - T_2}$.

**Solution:**
**Answer:**
1. Substitute $T_1 = 60\text{ s}$ and $T_2 = 40\text{ s}$ into $T = \frac{T_1 T_2}{T_1 - T_2}$.
2. $T = \frac{60 \times 40}{60 - 40} = \frac{2400}{20}$.
3. $T = 120\text{ s}$.

## Card 12
- **Type:** application
- **Difficulty:** hard
- **Tags:** [application, straight-line, perpendicular-distance]
- **Source:** public/openlearn/content/jee/physics/circular-motion/relative-angular-velocity.md

**Front:** A particle moves along a straight horizontal line with constant speed $v$ at perpendicular distance $d$ from point $O$. What is $\omega_{AO}$ when the particle is at horizontal distance $d$ past the foot of the perpendicular?

**Hint:** Find the instantaneous separation $r_{AO}$ and the perpendicular velocity component $v \sin\theta$.

**Solution:**
**Answer:**
1. At this position, $r_{AO} = \sqrt{d^2 + d^2} = d\sqrt{2}$.
2. The velocity makes a $45^\circ$ angle with line $AO$, so $(v_{AO})_\perp = v \sin 45^\circ = \frac{v}{\sqrt{2}}$.
3. $\omega_{AO} = \frac{v / \sqrt{2}}{d\sqrt{2}} = \frac{v}{2d}$.

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [application, origin-dependence, fixed-points]
- **Source:** public/openlearn/content/jee/physics/circular-motion/relative-angular-velocity.md

**Front:** A particle moves in a circle of radius $r$ with speed $v$ (angular speed $\omega$). What is its angular velocity with respect to a fixed point $B$ located on the extended diameter at distance $2r$ from the center $O$?

**Hint:** Use $\omega_{AB} = \frac{(v_{AB})_\perp}{r_{AB}}$ where $r_{AB} = 2r$.

**Solution:**
**Answer:**
1. The particle's velocity is tangent to the circle, so $(v_{AB})_\perp = v$.
2. The distance from the particle to point $B$ at that instant is $r_{AB} = 2r$.
3. $\omega_{AB} = \frac{v}{2r} = \frac{\omega}{2}$.

## Card 14
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [comparison, center-origin, relative-motion]
- **Source:** public/openlearn/content/jee/physics/circular-motion/relative-angular-velocity.md

**Front:** Distinguish between $\frac{d\theta}{dt} = \omega_B - \omega_A$ and the true relative angular velocity $\omega_{BA}$ for two particles moving on concentric circles.

**Hint:** Consider whether $\frac{d\theta}{dt}$ measures rotation about the center $O$ or rotation of the line connecting particle $A$ and particle $B$.

**Solution:**
**Answer:**
1. $\frac{d\theta}{dt} = \omega_B - \omega_A$ is the rate of change of the angle between position vectors $\overrightarrow{OA}$ and $\overrightarrow{OB}$ measured from the center $O$.
2. $\omega_{BA}$ is the angular velocity of $B$ with respect to $A$, measuring the rate of rotation of the line segment $AB$.
3. In general, $\omega_{BA} \neq \omega_B - \omega_A$ unless special geometric conditions hold.

## Card 15
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [comparison, opposite-velocities, diameter]
- **Source:** public/openlearn/content/jee/physics/circular-motion/relative-angular-velocity.md

**Front:** Two particles move with equal speeds $v$ in a circle of radius $r$ at opposite ends of a diameter in the same circular sense. Compare $\frac{d\theta}{dt}$ and $\omega_{AB}$.

**Hint:** Evaluate $\omega_B - \omega_A$ versus $\frac{(v_{AB})_\perp}{r_{AB}}$.

**Solution:**
**Answer:**
1. Since both have angular speed $\omega$ about $O$ in the same sense, $\frac{d\theta}{dt} = \omega - \omega = 0$.
2. However, their velocities are anti-parallel and perpendicular to line $AB$, giving $(v_{AB})_\perp = v - (-v) = 2v$ and separation $r_{AB} = 2r$.
3. Thus $\omega_{AB} = \frac{2v}{2r} = \omega$, showing that $\frac{d\theta}{dt}$ can be zero while $\omega_{AB} \neq 0$.

## Card 16
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [trap, angular-velocity, relative-speed-formula]
- **Source:** public/openlearn/content/jee/physics/circular-motion/relative-angular-velocity.md

**Front:** What is the common student error when calculating relative angular velocity using total relative speed $|\vec{v}_A - \vec{v}_B|$?

**Hint:** Do radial components of relative velocity contribute to the rotation of the line of sight?

**Solution:**
**Answer:**
1. **Trap:** Using the full relative speed $|\vec{v}_A - \vec{v}_B|$ divided by separation $r_{AB}$.
2. **Correction:** Only the component of relative velocity **perpendicular** to the line joining the particles causes rotation. Radial components only change separation.
3. Always use $(v_{AB})_\perp / r_{AB}$.

## Card 17
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [trap, assumption, absolute-angular-velocity]
- **Source:** public/openlearn/content/jee/physics/circular-motion/relative-angular-velocity.md

**Front:** Why is it incorrect to assume that a particle executing uniform circular motion has a single universal "absolute" angular velocity for all observers?

**Hint:** Think about Example 4 where the angular velocity changed depending on whether the observer was at the center $O$, point $B$, or point $C$.

**Solution:**
**Answer:**
1. **Trap:** Assuming angular velocity is independent of the reference point.
2. **Correction:** Angular velocity depends entirely on the position of the origin (observer). A particle's $\omega$ is $\omega$ about the center, but $\omega/2$ or $\omega/3$ about other points on the diameter.
3. Angular velocity is always defined relative to a specific origin.

## Card 18
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [diagram, radial-perpendicular, velocity-resolution]
- **Source:** public/openlearn/content/jee/physics/circular-motion/relative-angular-velocity.md
- **Asset:** assets/velocity-radial-perpendicular-components.webp

**Front:** Referring to the vector diagram resolving velocity into radial and perpendicular components, explain the geometric role of the perpendicular component in rotation.

**Hint:** Look at how the perpendicular component pushes the particle sideways relative to the position vector.

**Solution:**
**Answer:**
1. The diagram shows velocity resolved into a radial component along $\vec{r}$ and a perpendicular component $\vec{v}_\perp$.
2. The radial component changes the magnitude $r$ (stretching or compressing the line of sight).
3. The perpendicular component $\vec{v}_\perp$ forces the position vector to rotate, directly generating the angular velocity $\omega = v_\perp / r$.

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [diagram, inscribed-central-angle, origin-comparison]
- **Source:** public/openlearn/content/jee/physics/circular-motion/relative-angular-velocity.md
- **Asset:** content/jee/mathematics/circle/assets/inscribed-angle.webp

**Front:** Based on the diagram comparing central and inscribed angles, why do angles $\alpha$ (from center $O$) and $\beta$ (from circumference point $A$) change at different rates?

**Hint:** Consider the geometry of triangles formed by the center versus a point on the circle.

**Solution:**
**Answer:**
1. The diagram illustrates that the angle subtended at the center ($\alpha$) and the angle subtended at a point on the circumference ($\beta$) sweep through different geometric arcs for the same displacement of particle $P$.
2. Differentiating with respect to time gives $\frac{d\alpha}{dt} \neq \frac{d\beta}{dt}$.
3. This proves that measured angular velocity depends explicitly on where the observer's origin is placed.

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-derived, concentric-circles, closest-approach]
- **Source:** public/openlearn/content/jee/physics/circular-motion/relative-angular-velocity.quiz.json

**Front:** Two particles $A$ and $B$ move on concentric circles of radii $1\text{ m}$ and $3\text{ m}$ in the same direction with speeds $4\text{ m/s}$ and $6\text{ m/s}$. What is $\omega_{BA}$ at closest approach?

**Hint:** Use $\omega_{BA} = \frac{v_B - v_A}{r_B - r_A}$.

**Solution:**
**Answer:**
1. Perpendicular relative velocity component: $(v_{BA})_\perp = 6 - 4 = 2\text{ m/s}$.
2. Separation: $r_{BA} = 3 - 1 = 2\text{ m}$.
3. $\omega_{BA} = \frac{2}{2} = 1\text{ rad/s}$.
