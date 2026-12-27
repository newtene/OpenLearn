---
deckId: "jee-physics-circular-motion-uniform-circular-motion-and-centripetal-acceleration-deck-01"
lessonId: "jee-physics-circular-motion-uniform-circular-motion-and-centripetal-acceleration"
title: "Uniform Circular Motion and Centripetal Acceleration Deck 1"
subject: "Physics"
chapter: "Circular Motion"
description: "Master foundational concepts of uniform circular motion, vector relations between linear and angular velocity, and centripetal acceleration."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [uniform-circular-motion, kinematics, definitions]
- **Source:** lesson-text

**Front:** What defines Uniform Circular Motion (UCM) regarding particle speed and angular acceleration?

**Hint:** Think about whether the magnitude of velocity changes over time and how that relates to angular acceleration.

**Solution:**
**Answer:** In Uniform Circular Motion, a particle moves along a circular path with a constant speed ($v = \text{constant}$). Because speed is constant and radius is fixed, the angular speed $\omega$ is also constant, resulting in zero angular acceleration ($\alpha = 0$).

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [centripetal-acceleration, vectors, definitions]
- **Source:** lesson-text

**Front:** Why does a particle in Uniform Circular Motion have a non-zero acceleration even though its speed is completely constant?

**Hint:** Consider the two components that make up a velocity vector. Which one changes in UCM?

**Solution:**
**Answer:** Acceleration is the rate of change of the velocity vector. In UCM, although the magnitude (speed) remains constant, the **direction** of the velocity vector changes continuously as the particle moves around the circle, producing a non-zero centripetal acceleration.

---

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [centripetal-acceleration, direction, geometry]
- **Source:** lesson-text

## Asset: assets/uniform-circular-motion.webp

**Front:** Toward what geometric point does the centripetal acceleration vector always point, and what is its orientation relative to the instantaneous linear velocity vector?

**Hint:** Think about radial lines in a circle and the tangent line at any point on the rim.

**Solution:**
**Answer:** Centripetal acceleration always points radially inward toward the **centre** of the circular path. At any instant, it is strictly **perpendicular** ($\theta = 90^\circ$) to the tangential velocity vector $\vec{v}$.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [angular-velocity, linear-velocity, formulas]
- **Source:** lesson-text

## Asset: assets/angular-velocity-vector.webp

**Front:** Write the general vector relation connecting the linear velocity $\vec{v}$, angular velocity $\vec{\omega}$, and position vector $\vec{r}$ of a particle in circular motion.

**Hint:** Recall the cross product involving the axis of rotation vector and the radial position vector.

**Solution:**
**Answer:** The vector relation is:
$$
\vec{v} = \vec{\omega} \times \vec{r}
$$
where $\vec{\omega}$ points along the axis of rotation and $\vec{r}$ is the position vector from the centre.

---

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [scalar-speed, angular-speed, radius]
- **Source:** lesson-text

**Front:** State the scalar relationship between linear speed $v$, angular speed $\omega$, and radius $r$ for a particle moving in a circular path.

**Hint:** This comes directly from the arc length relation $s = r\theta$ divided by time interval $t$.

**Solution:**
**Answer:** The scalar relation is:
$$
v = \omega r
$$
where $v$ is the linear speed in $\text{m/s}$, $\omega$ is the angular speed in $\text{rad/s}$, and $r$ is the radius of the circular path.

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [centripetal-acceleration, formulas]
- **Source:** lesson-text

**Front:** What are the two standard scalar formulas for the magnitude of centripetal acceleration $a_c$ in terms of linear speed $v$, angular speed $\omega$, and radius $r$?

**Hint:** Substitute $v = \omega r$ into the primary velocity-square over radius formula.

**Solution:**
**Answer:** The two standard expressions are:
$$
a_c = \frac{v^2}{r} \quad \text{and} \quad a_c = \omega^2 r
$$

---

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [velocity-change, chord, trigonometry]
- **Source:** lesson-text

**Front:** Write the formula for the magnitude of the change in velocity vector $|\Delta\vec{v}|$ when a particle in UCM moves through an angle $\theta$ along its circular path.

**Hint:** Use vector subtraction of two velocity vectors of equal magnitude $v$ separated by angle $\theta$.

**Solution:**
**Answer:** The magnitude of velocity change is given by:
$$
|\Delta\vec{v}| = 2v \sin\left(\frac{\theta}{2}\right)
$$

---

## Card 8
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [arc-length, calculus, velocity-relation]
- **Source:** lesson-text

**Front:** Outline the short calculus derivation establishing that $v = \omega r$ starting from the arc length relation $\Delta s = r \Delta\theta$.

**Hint:** Divide both sides by time interval $\Delta t$ and take the limit as $\Delta t \to 0$.

**Solution:**
**Answer:** 
1. Start with arc length over an angular displacement: $\Delta s = r \Delta\theta$.
2. Divide by $\Delta t$: $\frac{\Delta s}{\Delta t} = r \frac{\Delta\theta}{\Delta t}$.
3. Take the limit as $\Delta t \to 0$: $\frac{ds}{dt} = r \frac{d\theta}{dt}$, which yields $v = \omega r$.

---

## Card 9
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [acceleration-derivation, vectors, calculus]
- **Source:** lesson-text

**Front:** Briefly derive the centripetal acceleration formula $a_c = \frac{v^2}{r}$ by considering the time derivative of the unit radial vector $\hat{r}$ in polar coordinates.

**Hint:** Express position vector as $\vec{r} = r\hat{r}$ and differentiate twice with respect to time, noting $\frac{d\hat{r}}{dt} = \omega\hat{\theta}$.

**Solution:**
**Answer:**
1. Position vector $\vec{r}(t) = r\hat{r}(t)$.
2. Differentiate velocity $\vec{v} = \frac{d\vec{r}}{dt} = r \frac{d\hat{r}}{dt} = r\omega\hat{\theta}$.
3. Differentiate acceleration $\vec{a} = \frac{d\vec{v}}{dt} = r\omega \frac{d\hat{\theta}}{dt} = -r\omega^2\hat{r}$.
4. Magnitude is $a_c = r\omega^2 = \frac{v^2}{r}$.

---

## Card 10
- **Type:** application
- **Difficulty:** easy
- **Tags:** [numerical, centripetal-acceleration]
- **Source:** lesson-text

**Front:** A stone is whirled in a horizontal circle of radius $0.5\text{ m}$ at a constant speed of $3\text{ m/s}$. Calculate its centripetal acceleration.

**Hint:** Use $a_c = \frac{v^2}{r}$ with $v = 3$ and $r = 0.5$.

**Solution:**
**Answer:**
1. Formula: $a_c = \frac{v^2}{r}$.
2. Substitute values: $a_c = \frac{3^2}{0.5} = \frac{9}{0.5}$.
3. Result: $18\text{ m/s}^2$.

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [rotating-disc, angular-speed, acceleration]
- **Source:** lesson-text

**Front:** A flat disc rotates with constant angular speed $\omega = 4\text{ rad/s}$. What is the centripetal acceleration of a point located $1.5\text{ m}$ from the rotation axis?

**Hint:** Since $\omega$ is given, use $a_c = \omega^2 r$.

**Solution:**
**Answer:**
1. Formula: $a_c = \omega^2 r$.
2. Substitute values: $a_c = (4)^2 \times 1.5 = 16 \times 1.5$.
3. Result: $24\text{ m/s}^2$.

---

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [velocity-change, angle, trigonometry]
- **Source:** lesson-text

**Front:** A particle moves in UCM with speed $v = 12\text{ m/s}$. Find the magnitude of the change in velocity when the particle turns through $90^\circ$.

**Hint:** Use $|\Delta\vec{v}| = 2v \sin(\theta/2)$ with $\theta = 90^\circ$.

**Solution:**
**Answer:**
1. Formula: $|\Delta\vec{v}| = 2v \sin(45^\circ)$.
2. Substitute: $2 \times 12 \times \frac{1}{\sqrt{2}}$.
3. Result: $12\sqrt{2}\text{ m/s}$.

---

## Card 13
- **Type:** application
- **Difficulty:** hard
- **Tags:** [relative-velocity, circular-motion, multi-step]
- **Source:** lesson-text

**Front:** Two particles move in concentric circles of radii $r_A = 2\text{ m}$ and $r_B = 4\text{ m}$ with constant angular speeds $\omega_A = 10\text{ rad/s}$ and $\omega_B = 5\text{ rad/s}$. Find their linear speeds $v_A$ and $v_B$.

**Hint:** Apply $v = \omega r$ independently to each particle.

**Solution:**
**Answer:**
1. For particle $A$: $v_A = \omega_A r_A = 10 \times 2 = 20\text{ m/s}$.
2. For particle $B$: $v_B = \omega_B r_B = 5 \times 4 = 20\text{ m/s}$.
3. Both particles have equal linear speeds of $20\text{ m/s}$.

---

## Card 14
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [rigid-body, radius-dependence, centripetal-acceleration]
- **Source:** lesson-text

**Front:** On a rigid rotating body (like a solid disc), how does centripetal acceleration scale with distance $r$ from the axis, and why?

**Hint:** On a rigid body, what physical quantity is identical for all points regardless of their distance from the axis?

**Solution:**
**Answer:** 
1. Angular speed $\omega$ is constant across all points on a rigid body.
2. Using $a_c = \omega^2 r$, centripetal acceleration is **directly proportional** to $r$ ($a_c \propto r$).
3. Points farther from the axis experience larger centripetal acceleration.

---

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [constant-speed, variable-speed, comparison]
- **Source:** lesson-text

**Front:** Compare the acceleration vector in Uniform Circular Motion vs. Non-Uniform Circular Motion in terms of tangential and radial components.

**Hint:** Think about whether tangential acceleration exists in each case.

**Solution:**
**Answer:**
1. **UCM:** Tangential acceleration $a_t = 0$; only radial (centripetal) acceleration $a_c = \frac{v^2}{r}$ exists.
2. **Non-UCM:** Both radial acceleration ($a_c = \frac{v^2}{r}$) and tangential acceleration ($a_t = \frac{dv}{dt} \neq 0$) exist simultaneously.

---

## Card 16
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, conceptual-trap]
- **Source:** lesson-text

**Front:** **JEE Trap:** A student claims that because a car rounds a curved highway at a constant speedometer reading of $60\text{ km/h}$, its net acceleration is zero. Explain why this reasoning is false.

**Hint:** Remember that velocity is a vector quantity involving both magnitude and direction.

**Solution:**
**Answer:**
1. Speedometer measures speed (magnitude of velocity), which is constant.
2. However, the direction of motion is continuously changing along the curve.
3. A changing direction means velocity is changing, creating a non-zero centripetal acceleration $a_c = \frac{v^2}{r}$.

---

## Card 17
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, rigid-body-trap]
- **Source:** lesson-text

**Front:** **JEE Trap:** A student argues that since $a_c = \frac{v^2}{r}$, points further out on a spinning carousel must have smaller centripetal acceleration. What is the flaw in this argument?

**Hint:** Check whether $v$ is constant or $\omega$ is constant for points on a rigid rotating body.

**Solution:**
**Answer:**
1. On a rigid body, linear speed $v$ is not constant across all points; angular speed $\omega$ is.
2. Using $a_c = \frac{v^2}{r}$ treats $v$ as constant, which is invalid here.
3. Using the correct relation for rigid bodies, $a_c = \omega^2 r$, shows $a_c$ increases linearly with distance $r$.

---

## Card 18
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [vector-diagram, cross-product, visualization]
- **Source:** lesson-text

## Asset: assets/angular-velocity-vector.webp

**Front:** According to the cross-product relation $\vec{v} = \vec{\omega} \times \vec{r}$, if $\vec{\omega}$ points vertically upward along the rotation axis, what is the instantaneous direction of $\vec{v}$ for a position vector $\vec{r}$ pointing due East?

**Hint:** Apply the right-hand rule for cross products ($\vec{\omega}$ fingers toward $\vec{r}$).

**Solution:**
**Answer:**
1. Point right-hand fingers upward along $\vec{\omega}$.
2. Curl fingers toward the East radial vector $\vec{r}$.
3. The thumb points **due North**, which is the direction of tangential linear velocity $\vec{v}$.

---

## Card 19
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [conceptual-quiz, acceleration-magnitude]
- **Source:** lesson-text

**Front:** If both the linear speed of a particle in UCM and the radius of its circular path are doubled, how does the magnitude of its centripetal acceleration change?

**Hint:** Substitute $2v$ and $2r$ into $a_c = \frac{v^2}{r}$.

**Solution:**
**Answer:**
1. Initial acceleration: $a_1 = \frac{v^2}{r}$.
2. New acceleration: $a_2 = \frac{(2v)^2}{2r} = \frac{4v^2}{2r} = 2 \frac{v^2}{r} = 2a_1$.
3. The centripetal acceleration is **doubled**.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [problem-solving, angular-frequency, period]
- **Source:** lesson-text

**Front:** A particle travels along a circle of radius $2\text{ m}$ with a uniform frequency of $f = 5\text{ Hz}$. Determine its centripetal acceleration.

**Hint:** First find angular speed $\omega = 2\pi f$, then use $a_c = \omega^2 r$.

**Solution:**
**Answer:**
1. Angular speed: $\omega = 2\pi f = 2\pi \times 5 = 10\pi\text{ rad/s}$.
2. Formula: $a_c = \omega^2 r$.
3. Substitute: $a_c = (10\pi)^2 \times 2 = 100\pi^2 \times 2 = 200\pi^2\text{ m/s}^2$.
