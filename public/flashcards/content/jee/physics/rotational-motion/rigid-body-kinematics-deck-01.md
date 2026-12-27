---
deckId: "jee-physics-rotational-motion-rigid-body-kinematics-deck-01"
lessonId: "jee-physics-rotational-motion-rigid-body-kinematics"
title: "Rigid Body Motion and Rotational Kinematics Deck 1"
subject: "Physics"
chapter: "Rotational Motion"
description: "Core concepts, types of rigid body motion, rigid body velocity constraints, and rotational kinematics definitions."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [rigid-body, translation, mechanics]
- **Source:** lesson-intro

**Front:** What is the physical definition of a rigid body in mechanics?
**Hint:** Think about the distance between any two particles inside the system under the action of forces.
**Solution:**
**Answer:** A rigid body is an idealized system of particles in which the distance between any two constituent particles remains strictly constant regardless of external forces acting on it.

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [pure-translation, kinematics, rigid-body]
- **Source:** types-of-motion

**Front:** When is a rigid body said to be in pure translational motion?
**Hint:** Look at how every particle's displacement compares during any time interval.
**Solution:**
**Answer:** A rigid body is in pure translational motion if the displacement vector of every particle in the body is identical during any time interval, meaning all particles share the exact same velocity and acceleration.

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [pure-rotation, fixed-axis, kinematics]
- **Source:** types-of-motion

**Front:** Describe the motion of particles in a rigid body undergoing pure rotational motion about a fixed axis.
**Hint:** Consider the geometric path traversed by each particle relative to a stationary line.
**Solution:**
**Answer:** Every particle moves in a circular path whose center lies on a stationary line called the axis of rotation, and every particle sweeps through the exact same angle in any given time interval.

## Card 4
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [crtm, combined-motion, mechanics]
- **Source:** types-of-motion

**Front:** What is Combined Translational and Rotational Motion (CRTM), and how can it be decomposed?
**Hint:** Think of a rolling wheel or a spinning fan inside a moving train.
**Solution:**
**Answer:** CRTM is the general motion of a rigid body combining translation and rotation simultaneously; it can always be decomposed into pure translation of one reference point (usually the center of mass) plus pure rotation about that point.

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [translation, equations, momentum]
- **Source:** pure-translational-motion

**Front:** What are the simplified expressions for total external force, linear momentum, and kinetic energy of a rigid body of mass $M$ in pure translation with velocity $\vec{v}$ and acceleration $\vec{a}$?
**Hint:** Recall how individual particle sums aggregate when all velocities are identical.
**Solution:**
**Answer:** 
1. $\vec{F}_{\text{ext}} = M\vec{a}$
2. $\vec{P} = M\vec{v}$
3. $KE = \frac{1}{2}Mv^2$

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [rotation, kinetic-energy, moment-of-inertia]
- **Source:** pure-rotational-motion

**Front:** Write the formula for the rotational kinetic energy of a rigid body rotating about a fixed axis with angular speed $\omega$ and moment of inertia $I$.
**Hint:** Sum the kinetic energy $\frac{1}{2}m_i v_i^2$ of each particle where $v_i = \omega r_i$.
**Solution:**
**Answer:** 
$$KE = \frac{1}{2}I\omega^2$$
where $I = \sum m_i r_i^2$ is the moment of inertia about the axis of rotation.

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [velocity-relation, relative-velocity, rigid-body]
- **Source:** crtm

**Front:** State the vector velocity relation between any two points $A$ and $B$ on a rigid body having angular velocity $\vec{\omega}$.
**Hint:** Express $\vec{v}_B$ in terms of $\vec{v}_A$, $\vec{\omega}$, and the position vector $\vec{r}_{BA}$.
**Solution:**
**Answer:** 
$$\vec{v}_B = \vec{v}_A + \vec{\omega} \times \vec{r}_{BA}$$
where $\vec{r}_{BA}$ is the position vector from $A$ to $B$.

## Card 8
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [constraints, rigid-body, velocity]
- **Source:** rigid-body-velocity-constraint

**Front:** For two particles $1$ and $2$ on a rigid body separated by fixed distance $L$, what is the velocity constraint condition along the line joining them?
**Hint:** The distance $L$ cannot change, so the rate of separation along the line must vanish.
**Solution:**
**Answer:** 
$$v_1 \cos\theta_1 = v_2 \cos\theta_2$$
where $\theta_1, \theta_2$ are the angles of the respective velocity vectors with the line joining particles $1$ and $2$.

## Card 9
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [angular-velocity, constraints, rigid-body]
- **Source:** rigid-body-velocity-constraint

**Front:** Given perpendicular relative velocity components $(v_\perp)_{\text{rel}}$ between two particles separated by distance $L$ on a rigid body, what is the formula for the angular velocity $\omega$?
**Hint:** Relate linear perpendicular relative speed to angular speed and radius $L$.
**Solution:**
**Answer:** 
$$\omega = \frac{(v_\perp)_{\text{rel}}}{L} = \frac{v_1 \sin\theta_1 + v_2 \sin\theta_2}{L}$$
(using plus sign when perpendicular components oppose each other).

## Card 10
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [potential-energy, center-of-mass, rigid-body]
- **Source:** gravitational-potential-energy

**Front:** Derive the formula for the gravitational potential energy $U$ of an extended rigid body of total mass $m_t$ in terms of the height of its center of mass $h_{\text{cm}}$.
**Hint:** Sum individual particle potentials $m_i g h_i$ and factor out $g$ and total mass $m_t$.
**Solution:**
**Answer:** 
1. Sum individual potentials: $U = \sum m_i g h_i = g \sum m_i h_i$.
2. Multiply and divide by total mass $m_t = \sum m_i$: $U = m_t g \left(\frac{\sum m_i h_i}{\sum m_i}\right)$.
3. Recognize the bracketed term as $h_{\text{cm}}$, yielding $U = m_t g h_{\text{cm}}$.

## Card 11
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [velocity-constraint, derivation, rigid-body]
- **Source:** rigid-body-velocity-constraint

**Front:** Outline the two-step derivation for connecting the velocities of two particles $1$ and $2$ on a rigid body separated by distance $L$.
**Hint:** Resolve velocities into components parallel and perpendicular to the inter-particle line.
**Solution:**
**Answer:** 
1. Parallel component constraint: For distance $L$ to remain fixed, approach/separation velocity along the line must be zero, giving $v_1 \cos\theta_1 = v_2 \cos\theta_2$.
2. Perpendicular component rotation: Transverse velocity components relative to each other generate circular motion about the partner, giving $\omega = \frac{v_1\sin\theta_1 + v_2\sin\theta_2}{L}$.

## Card 12
- **Type:** application
- **Difficulty:** easy
- **Tags:** [angular-velocity, calculation, kinematics]
- **Source:** worked-examples

**Front:** If a particle's angular displacement is $\theta = 1.5t + 2t^2$ radians, calculate its instantaneous angular velocity $\omega$ at $t = 2\text{ s}$.
**Hint:** Differentiate angular displacement with respect to time $t$.
**Solution:**
**Answer:** 
1. Differentiate $\theta(t)$: $\omega = \frac{d\theta}{dt} = 1.5 + 4t$.
2. Substitute $t = 2\text{ s}$: $\omega = 1.5 + 4(2) = 9.5\text{ rad/s}$.

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [motor, revolutions, kinematics]
- **Source:** worked-examples

**Front:** An engine motor rotating at $120\text{ rev/min}$ comes to rest in $10\text{ s}$ under uniform deceleration. How many total revolutions does it make before stopping?
**Hint:** Convert initial angular speed to $\text{rad/s}$, find total angular displacement $\theta$, then divide by $2\pi$.
**Solution:**
**Answer:** 
1. Initial $\omega_0 = \frac{120 \times 2\pi}{60} = 4\pi\text{ rad/s}$.
2. Angular displacement $\theta = \left(\frac{\omega_0 + 0}{2}\right)t = (2\pi)(10) = 20\pi\text{ rad}$.
3. Revolutions = $\frac{\theta}{2\pi} = \frac{20\pi}{2\pi} = 10$ revolutions.

## Card 14
- **Type:** application
- **Difficulty:** medium
- **Tags:** [two-particle, rod, kinematics]
- **Source:** worked-examples

**Front:** Two particles $1$ and $2$ on a rigid rod of length $L = 2\text{ m}$ have velocities $v_1 = 10\text{ m/s}$ at $\theta_1 = 37^\circ$ and $v_2$ at $\theta_2 = 60^\circ$ to the rod. Find the speed $v_2$.
**Hint:** Equate velocity components along the rod axis ($v_1 \cos\theta_1 = v_2 \cos\theta_2$).
**Solution:**
**Answer:** 
1. Apply constraint: $10 \cos 37^\circ = v_2 \cos 60^\circ$.
2. Substitute values: $10 \times \frac{4}{5} = v_2 \times \frac{1}{2}$.
3. Solve: $8 = \frac{v_2}{2} \implies v_2 = 16\text{ m/s}$.

## Card 15
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [kinematics, linear-vs-rotational, analogy]
- **Source:** equations-table

**Front:** Compare the linear kinematic equation $v = u + at$ with its rotational motion equivalent.
**Hint:** Substitute linear variables ($s, v, u, a$) with their angular counterparts ($\theta, \omega, \omega_0, \alpha$).
**Solution:**
**Answer:** 
The rotational equivalent for constant angular acceleration is:
$$\omega = \omega_0 + \alpha t$$
where $\omega_0$ is initial angular velocity, $\omega$ is final angular velocity, $\alpha$ is angular acceleration, and $t$ is time.

## Card 16
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [kinematics, displacement, comparison]
- **Source:** equations-table

**Front:** Contrast the displacement-time formulas for linear motion under constant acceleration versus rotational motion under constant angular acceleration.
**Hint:** Use $s = ut + \frac{1}{2}at^2$ as a template for angular variables.
**Solution:**
**Answer:** 
- Linear: $s = ut + \frac{1}{2}at^2$
- Rotational: $\theta = \omega_0 t + \frac{1}{2}\alpha t^2$
where $\theta$ is angular displacement and $\omega_0$ is initial angular velocity.

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, vector, displacement]
- **Source:** common-mistakes

**Front:** Why is a finite large angular displacement $\theta$ not considered a true vector, whereas an infinitesimal angular displacement $d\vec{\theta}$ is?
**Hint:** Consider whether finite rotations in 3D commute under addition.
**Solution:**
**Answer:** 
Finite angular displacements do not commute (performing rotation $X$ then $Y$ gives a different net orientation than $Y$ then $X$), violating vector addition rules. Only infinitesimally small rotations $d\vec{\theta}$ commute and obey vector laws.

## Card 18
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, units, conversion]
- **Source:** common-mistakes

**Front:** What common error do students make when plugging rpm ($\text{rev/min}$) values directly into kinematic equations like $\omega = \omega_0 + \alpha t$?
**Hint:** Check the time unit denominator in rpm versus SI time units in seconds.
**Solution:**
**Answer:** 
Plugging raw rpm values directly without converting them to $\text{rad/s}$ (using multiplying factor $\frac{2\pi}{60}$) leads to severe dimensional and numerical errors because time is measured in seconds in SI units.

## Card 19
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [diagram, pure-rotation, fixed-axis]
- **Source:** pure-rotational-motion
- **Asset:** assets/pure-rotation-fixed-axis.webp

**Front:** What physical feature characterizes every particle's path in pure rotational motion about a fixed axis as shown in the diagram?
**Hint:** Look at the relationship between particle positions and the stationary line of rotation.
**Solution:**
**Answer:** 
Every particle travels in a circular path centered directly on the stationary axis of rotation, with all particles sweeping through identical angles in the same time interval.

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-derived, angular-velocity, derivative]
- **Source:** quiz-bank

**Front:** If a particle's angular position is given by $\theta(t) = 2t + 3t^2\text{ rad}$, what is its angular velocity at $t = 2\text{ s}$?
**Hint:** Differentiate the given quadratic expression with respect to time $t$ and evaluate at $t=2$.
**Solution:**
**Answer:** 
1. $\omega = \frac{d\theta}{dt} = \frac{d}{dt}(2t + 3t^2) = 2 + 6t$.
2. At $t = 2\text{ s}$, $\omega = 2 + 6(2) = 14\text{ rad/s}$.
