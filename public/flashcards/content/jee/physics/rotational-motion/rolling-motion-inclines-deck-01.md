---
deckId: "jee-physics-rotational-motion-rolling-motion-inclines-deck-01"
lessonId: "jee-physics-rotational-motion-rolling-motion-inclines"
title: "Pure Rolling Motion and Inclined Plane Dynamics"
subject: "Physics"
chapter: "Rotational Motion"
description: "Master pure rolling kinematics, velocity profiles, kinetic energy partitions, external forces, point of percussion, and incline mechanics."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** kinematics, rolling, pure-rolling
- **Source:** lesson-intro

**Front:** What defines pure rolling motion (rolling without slipping) for a rigid body on a stationary surface in terms of contact point velocity?

**Hint:** Think about what happens at the microscopic point of contact between a tire and dry asphalt at the instant it touches the ground.

**Solution:**
**Answer:** Pure rolling requires that the relative velocity between the contact point of the body and the stationary surface is exactly zero. Mathematically, $\vec{v}_{\text{contact}} = \vec{v}_{CM} + \vec{\omega} \times \vec{R} = 0$, meaning the contact point is instantaneously at rest.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** kinematics, velocity, pure-rolling
- **Source:** no-slip-condition

**Front:** What are the fundamental kinematic constraint equations relating linear velocity $v_{CM}$ and linear acceleration $a_{CM}$ to angular velocity $\omega$ and angular acceleration $\alpha$ for a body of radius $R$ rolling without slipping?

**Hint:** Differentiate the relation between linear and angular speed with respect to time.

**Solution:**
**Answer:** The velocity constraint is $v_{CM} = \omega R$, and differentiating with respect to time gives the acceleration constraint $a_{CM} = \alpha R$.

---

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** kinematics, instantaneous-axis, velocity-profile
- **Source:** no-slip-condition

**Front:** Why is the contact point of a wheel rolling without slipping often called the Instantaneous Axis of Rotation (IAR)?

**Hint:** Consider the instantaneous velocity of the contact point relative to the ground.

**Solution:**
**Answer:** The contact point has zero instantaneous velocity relative to the ground ($v_P = 0$). At any given instant, the entire rolling body can be viewed as purely rotating about an axis passing through this contact point with the same angular velocity $\omega$.

---

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** kinematics, velocity-profile, rim-speed
- **Source:** velocity-profile-of-points

**Front:** What is the general formula for the net speed $v_{\text{net}}$ of a point on the rim of a rolling body located at angle $\theta$ measured clockwise from the topmost point?

**Hint:** Use the vector sum of $v_{CM}$ and rotational tangential speed $\omega R = v$, along with the trigonometric identity $1 + \cos\theta = 2\cos^2(\theta/2)$.

**Solution:**
**Answer:** The net speed is given by $v_{\text{net}} = 2v \cos\left(\frac{\theta}{2}\right)$, where $v = v_{CM} = \omega R$.

---

## Card 5
- **Type:** application
- **Difficulty:** easy
- **Tags:** kinematics, rim-speed, top-point
- **Source:** velocity-profile-of-points

**Front:** If a wheel rolls without slipping with center-of-mass speed $v_{CM}$, what is the speed of the topmost point of the wheel relative to the ground?

**Hint:** Add the forward translational velocity of the center to the forward tangential velocity of the top point due to rotation.

**Solution:**
**Answer:** The speed of the topmost point is $2v_{CM}$ because both the translational velocity $v_{CM}$ and the rotational speed $\omega R = v_{CM}$ point forward in the same direction.

---

## Card 6
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** kinetic-energy, energy-partition, radius-of-gyration
- **Source:** rolling-kinetic-energy

**Front:** How does the ratio of translational kinetic energy to rotational kinetic energy depend on the geometric factor $K^2/R^2$ for a rolling body?

**Hint:** Write down total kinetic energy as $E = \frac{1}{2}mv^2 + \frac{1}{2}I_{CM}\omega^2$ and substitute $I_{CM} = mK^2$ and $\omega = v/R$.

**Solution:**
**Answer:** The ratio of translational to rotational kinetic energy is $\frac{E_{\text{trans}}}{E_{\text{rot}}} = \frac{R^2}{K^2}$. Bodies with larger $K^2/R^2$ (like rings) store a greater fraction of their kinetic energy in rotation.

---

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** kinetic-energy, energy-partition, table
- **Source:** rolling-kinetic-energy

**Front:** What is the fraction of total kinetic energy that is rotational for a uniform solid sphere rolling without slipping?

**Hint:** Use the moment of inertia factor $\frac{K^2}{R^2} = \frac{2}{5}$ for a solid sphere in the energy fraction formula $\frac{E_{\text{rot}}}{E_{\text{total}}} = \frac{K^2/R^2}{1 + K^2/R^2}$.

**Solution:**
**Answer:** For a solid sphere, $\frac{K^2}{R^2} = \frac{2}{5}$, so the fraction of rotational kinetic energy is $\frac{E_{\text{rot}}}{E_{\text{total}}} = \frac{2/5}{1 + 2/5} = \frac{2}{7}$.

---

## Card 8
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** forces, friction, disc, external-force
- **Source:** force-f-applied-at-the-top-of-a-disc

**Front:** Derive the center-of-mass acceleration $a_{CM}$ of a uniform disc of mass $m$ and radius $r$ when a constant horizontal force $F$ is applied tangentially to the right at its highest point on a rough horizontal surface.

**Hint:** Write translational Newton's second law ($F + f = ma$) and rotational torque equation about the center ($Fr - fr = I\alpha$), noting that static friction $f$ acts forward.

**Solution:**
**Answer:** 
1. Translation: $F + f = ma$.
2. Rotation ($I = \frac{1}{2}mr^2$, $\alpha = a/r$): $Fr - fr = \frac{1}{2}mr^2\left(\frac{a}{r}\right) \implies F - f = \frac{1}{2}ma$.
3. Adding both equations eliminates $f$: $2F = \frac{3}{2}ma \implies a = \frac{4F}{3m}$.

---

## Card 9
- **Type:** definition
- **Difficulty:** hard
- **Tags:** point-of-percussion, static-friction, external-force
- **Source:** point-of-percussion-zero-static-friction

**Front:** What is the "point of percussion" on a rolling body, and what is the magnitude of static friction when a horizontal force $F$ is applied at this specific height?

**Hint:** Set the required static friction to zero in the force and torque equations for a body of mass $m$, radius $R$, and moment of inertia $I_{CM}$.

**Solution:**
**Answer:** The point of percussion is a special height $x = \frac{I_{CM}}{mR}$ above the center of mass. When a horizontal force is applied exactly at this height, the required static friction for pure rolling is identically zero ($f_s = 0$).

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** work-energy, cord, rolling-cylinder
- **Source:** cord-wound-around-a-cylinder-pulled-by-f

**Front:** A light cord is wound around the top of a uniform cylinder placed on a rough horizontal surface. If the free end of the cord is pulled horizontally by force $F$ and the cylinder rolls without slipping by center displacement $x$, what is the work done by the tension?

**Hint:** Relate the displacement of the cord's free end to the displacement of the top point of the rolling cylinder.

**Solution:**
**Answer:** The top point of a rolling cylinder moves at velocity $v_{\text{top}} = 2v_{CM}$. When the center shifts by $x$, the free end of the cord shifts by $2x$, so the work done by tension is $W_T = F(2x) = 2Fx$.

---

## Card 11
- **Type:** formula
- **Difficulty:** medium
- **Tags:** inclined-plane, velocity, rolling-motion
- **Source:** rolling-on-an-inclined-plane

**Front:** What is the formula for the linear velocity $v_R$ of a rolling body of radius $R$ and radius of gyration $K$ when it reaches the bottom of a rough inclined plane of vertical height $h$?

**Hint:** Apply conservation of mechanical energy equating gravitational potential energy $mgh$ to translational plus rotational kinetic energy.

**Solution:**
**Answer:** $v_R = \sqrt{\frac{2gh}{1 + \frac{K^2}{R^2}}}$.

---

## Card 12
- **Type:** formula
- **Difficulty:** medium
- **Tags:** inclined-plane, acceleration, rolling-motion
- **Source:** acceleration-down-the-incline-a_r

**Front:** What is the formula for the acceleration $a_R$ of a rolling body down a rough inclined plane of inclination angle $\theta$?

**Hint:** Use Newton's second law along the incline ($mg\sin\theta - f = ma_R$) combined with the torque equation ($fR = mK^2\alpha$).

**Solution:**
**Answer:** $a_R = \frac{g\sin\theta}{1 + \frac{K^2}{R^2}}$.

---

## Card 13
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** inclined-plane, rolling-vs-sliding, acceleration
- **Source:** comparison-rolling-vs-sliding

**Front:** Between a body rolling down an incline and an identical body sliding down a frictionless incline of the same height and angle, which one has a greater acceleration and reaches the bottom first?

**Hint:** Compare $a_R = \frac{g\sin\theta}{1 + K^2/R^2}$ with $a_S = g\sin\theta$.

**Solution:**
**Answer:** The sliding body has a greater acceleration ($a_S > a_R$) and reaches the bottom first ($t_R > t_S$) because rolling bodies divert a portion of gravitational potential energy into rotational kinetic energy.

---

## Card 14
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** inclined-plane, static-friction, minimum-mu
- **Source:** static-friction-and-minimum-coefficient-of-friction-mu_min

**Front:** Derive the expression for the minimum coefficient of static friction $\mu_{\min}$ required for a body with radius of gyration $K$ and radius $R$ to roll without slipping down an incline of angle $\theta$.

**Hint:** Substitute the incline acceleration $a_R$ into the friction force equation $f = \frac{mK^2 a_R}{R^2}$ and enforce $f \le \mu N = \mu mg\cos\theta$.

**Solution:**
**Answer:** 
1. Friction force: $f = \frac{mK^2}{R^2}\left(\frac{g\sin\theta}{1 + K^2/R^2}\right) = \frac{mg\sin\theta}{1 + R^2/K^2}$.
2. Condition for no slipping: $f \le \mu mg\cos\theta$.
3. Solving for $\mu$ gives $\mu_{\min} = \frac{\tan\theta}{1 + \frac{R^2}{K^2}}$.

---

## Card 15
- **Type:** application
- **Difficulty:** medium
- **Tags:** inclined-plane, racing-bodies, moment-of-inertia
- **Source:** comparison-rolling-vs-sliding

**Front:** A ring, a solid disc, a solid sphere, and a hollow sphere of identical mass and radius are released simultaneously from rest at the top of a rough incline. What is their finishing order at the bottom?

**Hint:** Compare their $K^2/R^2$ ratios: solid sphere ($2/5$), solid disc ($1/2$), hollow sphere ($2/3$), ring ($1$). Smaller ratio means larger acceleration.

**Solution:**
**Answer:** Finishing order (first to last): Solid sphere ($a$ largest), solid disc, hollow sphere, ring ($a$ smallest).

---

## Card 16
- **Type:** trap
- **Difficulty:** hard
- **Tags:** static-friction, misconceptions, flat-surface
- **Source:** common-mistakes-and-jee-traps

**Front:** Why is it a mistake to assume that static friction acting on a rolling body on a horizontal surface always opposes the direction of linear motion?

**Hint:** Think about what happens when an external force is applied at the top of a disc or when a body accelerates.

**Solution:**
**Answer:** Static friction is self-adjusting in both magnitude and direction. Depending on where external forces are applied, static friction can point forward (in the direction of motion), backward, or be completely zero.

---

## Card 17
- **Type:** trap
- **Difficulty:** hard
- **Tags:** incline-friction, formula-trap, coefficients
- **Source:** common-mistakes-and-jee-traps

**Front:** What is the common sign or ratio error students make when writing the minimum static friction coefficient formula $\mu_{\min}$ for rolling on an incline?

**Hint:** Check whether the denominator contains $1 + K^2/R^2$ or $1 + R^2/K^2$.

**Solution:**
**Answer:** Students often mistakenly use $1 + \frac{K^2}{R^2}$ in the denominator. The correct denominator is $1 + \frac{R^2}{K^2}$, yielding $\mu_{\min} = \frac{\tan\theta}{1 + R^2/K^2}$.

---

## Card 18
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** velocity-vectors, instantaneous-axis, rim-points
- **Source:** velocity-profile-of-points

**Front:** Describe the velocity vectors relative to the ground at the top, center, and bottom contact point of a wheel rolling without slipping with center speed $v_{CM}$.

**Hint:** Superimpose uniform translation $v_{CM}$ and pure rotation $\omega R = v_{CM}$.

**Solution:**
**Answer:** 
- Top point: $2v_{CM}$ forward.
- Center of mass: $v_{CM}$ forward.
- Bottom contact point: $0$ (instantaneously at rest).

---

## Card 19
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** rolling-cylinder, confined-plates, no-slip
- **Source:** worked-examples

**Front:** A disc of radius $r$ rolls without slipping between two horizontal plates moving in opposite directions: top plate moving left at speed $v$, and bottom plate moving right at speed $3v$. What is the linear velocity $v_0$ of the center of the disc?

**Hint:** Apply the no-slip condition at both the top and bottom plates simultaneously and solve for $v_0$ and $\omega_0$.

**Solution:**
**Answer:** 
1. Top plate: $\omega_0 r - v_0 = v$.
2. Bottom plate: $\omega_0 r + v_0 = 3v$.
3. Subtracting (1) from (2) gives $2v_0 = 2v \implies v_0 = v$ (to the right).

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** rolling-sphere, kinetic-energy, numerical
- **Source:** worked-examples

**Front:** A uniform solid sphere of mass $0.5\text{ kg}$ rolls without slipping on a horizontal floor with center speed $4\text{ m/s}$. What is its total kinetic energy?

**Hint:** Use total kinetic energy $E = \frac{7}{10}mv^2$ for a solid sphere where $\frac{K^2}{R^2} = \frac{2}{5}$.

**Solution:**
**Answer:** 
1. Formula: $E = \frac{1}{2}mv^2\left(1 + \frac{2}{5}\right) = \frac{7}{10}mv^2$.
2. Calculation: $E = \frac{7}{10}(0.5\text{ kg})(4\text{ m/s})^2 = 0.7 \times 0.5 \times 16 = 5.6\text{ J}$.

---
