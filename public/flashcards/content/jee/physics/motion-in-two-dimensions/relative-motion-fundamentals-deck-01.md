---
deckId: "jee-physics-motion-in-two-dimensions-relative-motion-fundamentals-deck-01"
lessonId: "jee-physics-motion-in-two-dimensions-relative-motion-fundamentals"
title: "Relative Motion Fundamentals and Reference Frames Deck 1"
subject: "Physics"
chapter: "Motion In Two Dimensions"
description: "Master reference frames, relative position, velocity, and acceleration vectors in 1D and 2D kinematics."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [reference-frames, kinematics, fundamentals]
- **Source:** relative-motion-fundamentals.md

**Front:** What is a reference frame in classical mechanics, and what are its two core components?

**Hint:** Think about what an observer needs to measure both where things are and when things happen.

**Solution:**
**Answer:** A reference frame is a coordinate axis system combined with a clock. Its two core components are:
1. A spatial coordinate system (such as Cartesian axes $x, y, z$) to measure positions and displacements.
2. A clock attached to the system to measure time durations.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [observer-dependence, frame-dependence]
- **Source:** relative-motion-fundamentals.md

**Front:** According to classical mechanics, why is motion considered a combined property rather than an absolute one?

**Hint:** Consider how stationary observers versus passengers inside a moving vehicle perceive the exact same person.

**Solution:**
**Answer:** Motion is not absolute because measurements of position and velocity depend entirely on the chosen observer's state of motion. For example, a passenger sitting inside a moving car is at rest relative to the car but moving at high speed relative to an observer standing on the ground.

---

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [frame-dependence, time, galilean-relativity]
- **Source:** relative-motion-fundamentals.md

**Front:** In classical (non-relativistic) mechanics, which kinematic quantities are frame-dependent and which single fundamental quantity is frame-independent?

**Hint:** Contrast spatial measurements (position, velocity, acceleration) with temporal measurements.

**Solution:**
**Answer:** 
1. **Frame-dependent quantities:** Position ($\vec{r}$), velocity ($\vec{v}$), and acceleration ($\vec{a}$) all change depending on the observer's motion.
2. **Frame-independent quantity:** Time duration ($\Delta t$) is absolute and identical for all non-relativistic observers.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [relative-position, vector-addition]
- **Source:** relative-motion-fundamentals.md

**Front:** If particle $A$ has position vector $\vec{r}_A$ and particle $B$ has position vector $\vec{r}_B$ relative to a common origin $O$, write the vector equation for the position of $A$ relative to $B$ ($\vec{r}_{AB}$).

**Hint:** Use the triangle law of vector addition starting from origin $O$ to $B$ and then to $A$.

**Solution:**
**Answer:** 
By the triangle law, $\vec{r}_B + \vec{r}_{AB} = \vec{r}_A$. Rearranging gives:
$$
\vec{r}_{AB} = \vec{r}_A - \vec{r}_B
$$

---

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [relative-velocity, vector-subtraction]
- **Source:** relative-motion-fundamentals.md

**Front:** Starting from the relative position relation $\vec{r}_{AB} = \vec{r}_A - \vec{r}_B$, derive the vector formula for the relative velocity of $A$ with respect to $B$ ($\vec{v}_{AB}$).

**Hint:** Differentiate the position vector equation with respect to time $t$, noting that time duration is frame-independent.

**Solution:**
**Answer:** 
Differentiating $\vec{r}_{AB} = \vec{r}_A - \vec{r}_B$ with respect to time $t$:
$$
\frac{d\vec{r}_{AB}}{dt} = \frac{d\vec{r}_A}{dt} - \frac{d\vec{r}_B}{dt}
$$
$$
\vec{v}_{AB} = \vec{v}_A - \vec{v}_B
$$

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [relative-acceleration, kinematics]
- **Source:** relative-motion-fundamentals.md

**Front:** Write the formula for the relative acceleration $\vec{a}_{AB}$ of particle $A$ with respect to particle $B$, and explain what happens to $\vec{a}_{AB}$ when both particles are in free fall near Earth's surface.

**Hint:** Differentiate relative velocity with respect to time and substitute $\vec{g}$ for both particles.

**Solution:**
**Answer:** 
The relative acceleration is:
$$
\vec{a}_{AB} = \vec{a}_A - \vec{a}_B
$$
When both particles are in free fall, $\vec{a}_A = \vec{g}$ and $\vec{a}_B = \vec{g}$, so their relative acceleration is zero:
$$
\vec{a}_{AB} = \vec{g} - \vec{g} = 0
$$

---

## Card 7
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [triangle-law, vector-magnitude, relative-speed]
- **Source:** relative-motion-fundamentals.md

**Front:** Derive the magnitude of the relative velocity $|\vec{v}_A - \vec{v}_B|$ when the angle between two velocity vectors $\vec{v}_A$ and $\vec{v}_B$ is $\theta$.

**Hint:** Use the law of cosines for vector subtraction $\vec{v}_A + (-\vec{v}_B)$, where the angle between $\vec{v}_A$ and $-\vec{v}_B$ is $180^\circ - \theta$.

**Solution:**
**Answer:** 
Vector subtraction is vector addition of $\vec{v}_A$ and $(-\vec{v}_B)$. The magnitude of the resultant vector is given by the law of cosines with the supplementary angle:
$$
|\vec{v}_A - \vec{v}_B| = \sqrt{v_A^2 + v_B^2 - 2v_A v_B \cos(180^\circ - \theta)}
$$
Since $\cos(180^\circ - \theta) = -\cos\theta$:
$$
|\vec{v}_A - \vec{v}_B| = \sqrt{v_A^2 + v_B^2 - 2v_A v_B \cos\theta}
$$

---

## Card 8
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [component-resolution, unit-vectors, relative-velocity]
- **Source:** relative-motion-fundamentals.md

**Front:** Show how to compute the relative velocity vector $\vec{v}_{AB} = \vec{v}_A - \vec{v}_B$ using Cartesian unit vectors $\hat{i}$ and $\hat{j}$.

**Hint:** Express both vectors in component form: $\vec{v}_A = v_{Ax}\hat{i} + v_{Ay}\hat{j}$ and $\vec{v}_B = v_{Bx}\hat{i} + v_{By}\hat{j}$.

**Solution:**
**Answer:** 
Substituting the component forms into the vector subtraction equation:
$$
\vec{v}_{AB} = (v_{Ax}\hat{i} + v_{Ay}\hat{j}) - (v_{Bx}\hat{i} + v_{By}\hat{j})
$$
Grouping the $\hat{i}$ and $\hat{j}$ terms:
$$
\vec{v}_{AB} = (v_{Ax} - v_{Bx})\hat{i} + (v_{Ay} - v_{By})\hat{j}
$$

---

## Card 9
- **Type:** application
- **Difficulty:** easy
- **Tags:** [1d-motion, highway-speeds, reverse-and-add]
- **Source:** relative-motion-fundamentals.md

**Front:** Car $A$ moves right at $80\text{ km h}^{-1}$ and Car $B$ moves right at $60\text{ km h}^{-1}$. What is the velocity of Car $A$ relative to Car $B$ ($v_{AB}$)?

**Hint:** Apply the 1D relative velocity formula $v_{AB} = v_A - v_B$ with rightward as positive.

**Solution:**
**Answer:** 
Taking rightward as positive ($+$):
$$
v_{AB} = v_A - v_B = +80\text{ km h}^{-1} - (+60\text{ km h}^{-1}) = +20\text{ km h}^{-1}
$$
So the velocity of Car $A$ relative to Car $B$ is $20\text{ km h}^{-1}$ to the right.

---

## Card 10
- **Type:** application
- **Difficulty:** easy
- **Tags:** [1d-motion, opposite-directions, relative-speed]
- **Source:** relative-motion-fundamentals.md

**Front:** Car $A$ moves right at $80\text{ km h}^{-1}$ and Car $B$ moves left at $60\text{ km h}^{-1}$. What is the velocity of Car $A$ relative to Car $B$ ($v_{AB}$)?

**Hint:** Choose right as positive, so $v_A = +80\text{ km h}^{-1}$ and $v_B = -60\text{ km h}^{-1}$.

**Solution:**
**Answer:** 
$$
v_{AB} = v_A - v_B = +80\text{ km h}^{-1} - (-60\text{ km h}^{-1}) = +140\text{ km h}^{-1}
$$
The velocity of Car $A$ relative to Car $B$ is $140\text{ km h}^{-1}$ to the right.

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [2d-motion, orthogonal-vectors, velocity]
- **Source:** relative-motion-fundamentals.md

**Front:** Object $A$ moves East at $10\text{ m/s}$ and object $B$ moves North at $10\text{ m/s}$. Find the magnitude and direction of the velocity of $A$ relative to $B$ ($\vec{v}_{AB}$).

**Hint:** Set East as $+\hat{i}$ and North as $+\hat{j}$, compute $\vec{v}_A - \vec{v}_B$, and find its magnitude and angle.

**Solution:**
**Answer:** 
1. $\vec{v}_{AB} = 10\hat{i} - 10\hat{j}\text{ m/s}$.
2. Magnitude: $|\vec{v}_{AB}| = \sqrt{10^2 + (-10)^2} = 10\sqrt{2}\text{ m/s}$.
3. Direction: Since $\hat{i}$ is East and $-\hat{j}$ is South, the direction is $45^\circ$ South of East (South-East).

---

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [free-fall, vertical-motion, zero-relative-acceleration]
- **Source:** relative-motion-fundamentals.md

**Front:** Ball $A$ is thrown downward at $20\text{ m/s}$ from a $150\text{ m}$ tower, and ball $B$ is thrown upward at $30\text{ m/s}$ from the ground simultaneously ($g = 10\text{ m/s}^2$). Using relative motion, find the time when they meet.

**Hint:** Use the fact that $a_{BA} = 0$ in free fall, so $t = \frac{s_{BA}}{v_{BA}}$.

**Solution:**
**Answer:** 
1. Relative acceleration $a_{BA} = (-g) - (-g) = 0$.
2. Taking upward as positive, relative velocity $v_{BA} = v_B - v_A = (+30) - (-20) = 50\text{ m/s}$.
3. Time to meet: $t = \frac{150\text{ m}}{50\text{ m/s}} = 3\text{ s}$.

---

## Card 13
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [vector-addition, vector-subtraction, relative-velocity]
- **Source:** relative-motion-fundamentals.md

**Front:** Contrast the geometric construction for vector addition ($\vec{v}_A + \vec{v}_B$) with vector subtraction ($\vec{v}_A - \vec{v}_B$) using the triangle law.

**Hint:** What do you do to the second vector in subtraction before placing it tip-to-tail?

**Solution:**
**Answer:** 
1. **Vector Addition ($\vec{v}_A + \vec{v}_B$):** Place vector $\vec{v}_B$ tip-to-tail with $\vec{v}_A$, and draw the resultant from the tail of $\vec{v}_A$ to the tip of $\vec{v}_B$.
2. **Vector Subtraction ($\vec{v}_A - \vec{v}_B$):** Reverse the direction of $\vec{v}_B$ to form $-\vec{v}_B$, then place $-\vec{v}_B$ tip-to-tail with $\vec{v}_A$ and add them.

---

## Card 14
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [ground-frame, moving-frame, equivalence]
- **Source:** relative-motion-fundamentals.md

**Front:** Compare solving a two-body kinematics collision problem in the ground frame versus solving it in one of the particle's moving reference frames.

**Hint:** How does moving to one particle's frame simplify its initial velocity and acceleration parameters?

**Solution:**
**Answer:** 
1. **Ground Frame:** Both bodies have non-zero initial velocities and accelerations; equating their position functions leads to a quadratic equation in $t$.
2. **Moving Frame:** The observer's own particle becomes permanently stationary at the origin ($u = 0, a = 0$), simplifying the relative kinematic equation to a single target particle moving with relative velocity and acceleration. Both methods yield the exact same collision time $t$.

---

## Card 15
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, subscript-order, vector-identity]
- **Source:** relative-motion-fundamentals.md

**Front:** Why is writing $\vec{v}_{AB} = \vec{v}_B - \vec{v}_A$ a critical mistake, and what is the correct relation?

**Hint:** Check the physical meaning of the subscripts: velocity of $A$ *with respect to* $B$.

**Solution:**
**Answer:** 
Writing $\vec{v}_B - \vec{v}_A$ computes $\vec{v}_{BA}$ (the velocity of $B$ relative to $A$), which is the exact negative of $\vec{v}_{AB}$. The correct relation is $\vec{v}_{AB} = \vec{v}_A - \vec{v}_B$, where the object being observed ($A$) comes first.

---

## Card 16
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, vector-subtraction, cosine-sign]
- **Source:** relative-motion-fundamentals.md

**Front:** A student calculates the magnitude of relative velocity using $\sqrt{v_A^2 + v_B^2 + 2v_A v_B \cos\theta}$. Explain why this formula is incorrect and state the correct expression.

**Hint:** Look at whether the formula corresponds to vector addition ($\vec{v}_A + \vec{v}_B$) or vector subtraction ($\vec{v}_A - \vec{v}_B$).

**Solution:**
**Answer:** 
The formula with $+2v_A v_B \cos\theta$ is for vector addition. Because relative velocity requires vector subtraction ($\vec{v}_A - \vec{v}_B$), the cosine term must be negative:
$$
|\vec{v}_A - \vec{v}_B| = \sqrt{v_A^2 + v_B^2 - 2v_A v_B \cos\theta}
$$

---

## Card 17
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [geometric-visualization, relative-position, triangle-law]
- **Source:** relative-motion-fundamentals.md

**Front:** Describe how the vector triangle representing $\vec{r}_B + \vec{r}_{AB} = \vec{r}_A$ is geometrically arranged in a 2D plane with origin $O$, particles $A$ and $B$.

**Hint:** Trace the path from origin $O$ to point $B$, and then from point $B$ to point $A$.

**Solution:**
**Answer:** 
Vector $\vec{r}_B$ starts at origin $O$ and ends at particle $B$. Vector $\vec{r}_{AB}$ starts at particle $B$ and ends at particle $A$. The vector sum of these two sequential displacements ($\vec{r}_B + \vec{r}_{AB}$) directly equals the position vector of $A$ from the origin ($\vec{r}_A$).

---

## Card 18
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [vector-subtraction, geometric-method, reversed-vector]
- **Source:** relative-motion-fundamentals.md

**Front:** Explain the geometric construction used to find $\vec{v}_A - \vec{v}_B$ when $\vec{v}_A$ and $\vec{v}_B$ start from the same point.

**Hint:** How do you represent $-\vec{v}_B$ graphically, and where does the resultant vector point?

**Solution:**
**Answer:** 
1. Draw vector $\vec{v}_A$ from a common vertex.
2. Draw $-\vec{v}_B$ (equal in magnitude to $\vec{v}_B$ but pointing in the exact opposite direction).
3. Complete the parallelogram or triangle using $\vec{v}_A$ and $-\vec{v}_B$; the resultant vector $\vec{v}_{AB} = \vec{v}_A + (-\vec{v}_B)$ connects the tail of $\vec{v}_A$ to the tip of $-\vec{v}_B$.

---

## Card 19
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [projectile-motion, relative-acceleration, trajectory]
- **Source:** relative-motion-fundamentals.md

**Front:** Two projectiles are fired simultaneously in a uniform gravitational field without air resistance. What is the shape of the trajectory of one projectile as viewed from the reference frame of the other?

**Hint:** Evaluate the relative acceleration vector $\vec{a}_{AB} = \vec{a}_A - \vec{a}_B$ for two objects in free fall.

**Solution:**
**Answer:** 
**Answer:** A straight line. 
*Explanation:* Both projectiles experience identical gravitational acceleration $\vec{g}$, so their relative acceleration is $\vec{a}_{AB} = \vec{g} - \vec{g} = 0$. With zero relative acceleration and constant relative velocity, the motion is rectilinear (a straight line).

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [1d-kinematics, relative-speed, problem-solving]
- **Source:** relative-motion-fundamentals.md

**Front:** Two particles $P$ and $Q$ move toward each other with initial speeds $15\text{ m/s}$ and $25\text{ m/s}$ and constant accelerations $2\text{ m/s}^2$ and $4\text{ m/s}^2$ respectively, starting $75\text{ m}$ apart. In $P$'s reference frame, what is the initial relative velocity $u_{QP}$ and relative acceleration $a_{QP}$ (taking $P$'s forward direction as positive)?

**Hint:** Set $u_P = +15$, $a_P = +2$ and $u_Q = -25$, $a_Q = -4$, then compute $u_Q - u_P$ and $a_Q - a_P$.

**Solution:**
**Answer:** 
**Answer:** $u_{QP} = -40\text{ m/s}$ and $a_{QP} = -6\text{ m/s}^2$.
*Explanation:* Taking $P$'s forward direction as positive ($+$): $u_P = +15\text{ m/s}$, $a_P = +2\text{ m/s}^2$, $u_Q = -25\text{ m/s}$ (moving toward $P$), and $a_Q = -4\text{ m/s}^2$. Thus $u_{QP} = u_Q - u_P = -25 - 15 = -40\text{ m/s}$ and $a_{QP} = a_Q - a_P = -4 - 2 = -6\text{ m/s}^2$.
