---
deckId: "jee-physics-motion-in-two-dimensions-motion-in-a-plane-fundamentals-deck-01"
lessonId: "jee-physics-motion-in-two-dimensions-motion-in-a-plane-fundamentals"
title: "Motion in a Plane Fundamentals Deck 1"
subject: "Physics"
chapter: "Motion In Two Dimensions"
description: "Master foundational concepts of two-dimensional motion, vector components, Galileo's principle of independence, and constant acceleration equations in a plane."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [motion-in-a-plane, 2d-motion, definitions]
- **Source:** lesson-notes-intro

**Front:** What defines motion in a plane (two-dimensional motion), and how does it fundamentally differ from one-dimensional motion?

**Hint:** Think about the restriction of spatial coordinates and how many axes are required to describe the trajectory.

**Solution:**
**Answer:** Motion in a plane (2D motion) occurs when an object's trajectory is restricted within a single flat plane, requiring two independent coordinates ($x$ and $y$) to locate it at any time. In contrast, 1D motion is restricted to a single straight line requiring only one coordinate.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [3d-motion, definitions, comparison]
- **Source:** lesson-notes-classifying-motion

**Front:** What distinguishes three-dimensional (3D) motion from two-dimensional (2D) motion in terms of coordinate axes and physical examples?

**Hint:** Consider whether motion is confined to a flat surface or free throughout space.

**Solution:**
**Answer:** 3D motion is not confined to a single plane and requires three mutually perpendicular coordinates ($x, y, z$) to specify position. Example of 2D: A carrom coin on a flat board. Example of 3D: A fish swimming freely in an aquarium.

---

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [galileos-principle, independence, vectors]
- **Source:** lesson-notes-galileos-principle

**Front:** State Galileo's Principle of Independence of motion in perpendicular directions.

**Hint:** Think about whether a vector component in one direction is affected by a perpendicular acceleration or velocity.

**Solution:**
**Answer:** Galileo's principle states that two perpendicular directions of motion are completely independent of each other; any vector quantity or acceleration directed along one axis remains unaffected by motion or forces perpendicular to it.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [position-vector, kinematics, coordinates]
- **Source:** lesson-notes-position-vector

**Front:** Write the expression for the position vector $\vec{r}$ of a particle located at coordinates $(x, y)$ in a 2D Cartesian plane, and give its magnitude formula.

**Hint:** Combine the horizontal and vertical unit vectors $\hat{i}$ and $\hat{j}$, then apply the Pythagorean theorem.

**Solution:**
**Answer:** The position vector is $\vec{r} = x\hat{i} + y\hat{j}$, and its magnitude (distance from the origin) is $|\vec{r}| = \sqrt{x^2 + y^2}$.

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [velocity-components, calculus, derivatives]
- **Source:** lesson-notes-resolving-motion

**Front:** How are the instantaneous velocity components $v_x$ and $v_y$ defined in terms of position coordinates $x(t)$ and $y(t)$?

**Hint:** Recall the time derivative of position in 1D kinematics.

**Solution:**
**Answer:** The velocity components are the time derivatives of the respective position coordinates: $v_x = \frac{dx}{dt}$ and $v_y = \frac{dy}{dt}$. The resultant velocity vector is $\vec{v} = v_x\hat{i} + v_y\hat{j}$ with magnitude $|\vec{v}| = \sqrt{v_x^2 + v_y^2}$.

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [acceleration-components, calculus, derivatives]
- **Source:** lesson-notes-resolving-motion

**Front:** Express the acceleration components $a_x$ and $a_y$ in terms of velocity components and position coordinates using time derivatives.

**Hint:** Acceleration is the time derivative of velocity, or the second time derivative of position.

**Solution:**
**Answer:** $a_x = \frac{dv_x}{dt} = \frac{d^2x}{dt^2}$ and $a_y = \frac{dv_y}{dt} = \frac{d^2y}{dt^2}$. Alternatively, using chain rule: $a_x = v_x\frac{dv_x}{dx}$ and $a_y = v_y\frac{dv_y}{dy}$.

---

## Card 7
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [constant-acceleration, velocity-time, equations-of-motion]
- **Source:** lesson-notes-constant-acceleration

**Front:** Derive the velocity-time vector equation $\vec{v} = \vec{u} + \vec{a}t$ for a particle moving with constant acceleration $\vec{a} = a_x\hat{i} + a_y\hat{j}$ in 2D.

**Hint:** Apply the 1D constant acceleration velocity formula independently to the $x$ and $y$ axes.

**Solution:**
**Answer:** 
1. Along $x$: $v_x = u_x + a_x t$.
2. Along $y$: $v_y = u_y + a_y t$.
3. Combine using unit vectors: $\vec{v} = v_x\hat{i} + v_y\hat{j} = (u_x + a_x t)\hat{i} + (u_y + a_y t)\hat{j} = (u_x\hat{i} + u_y\hat{j}) + (a_x\hat{i} + a_y\hat{j})t = \vec{u} + \vec{a}t$.

---

## Card 8
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [constant-acceleration, displacement-time, equations-of-motion]
- **Source:** lesson-notes-constant-acceleration

**Front:** Derive the 2D displacement vector equation $\vec{r} = \vec{u}t + \frac{1}{2}\vec{a}t^2$ for motion under constant acceleration.

**Hint:** Apply $\Delta x = u_x t + \frac{1}{2}a_x t^2$ and $\Delta y = u_y t + \frac{1}{2}a_y t^2$ separately, then add vector components.

**Solution:**
**Answer:**
1. Horizontal displacement: $\Delta x = u_x t + \frac{1}{2}a_x t^2$.
2. Vertical displacement: $\Delta y = u_y t + \frac{1}{2}a_y t^2$.
3. Position vector: $\vec{r} = \Delta x\hat{i} + \Delta y\hat{j} = (u_x t + \frac{1}{2}a_x t^2)\hat{i} + (u_y t + \frac{1}{2}a_y t^2)\hat{j} = \vec{u}t + \frac{1}{2}\vec{a}t^2$.

---

## Card 9
- **Type:** application
- **Difficulty:** easy
- **Tags:** [time-variable, scalar-link, 2d-kinematics]
- **Source:** lesson-notes-time-link

**Front:** What physical quantity serves as the sole common scalar link connecting independent $x$ and $y$ motions in 2D kinematics?

**Hint:** It has no direction and flows identically for both perpendicular axes.

**Solution:**
**Answer:** Time ($t$) is the only scalar quantity common to both $x$ and $y$ motions. Solving for $t$ from one axis allows you to substitute that exact value into the equations for the other axis.

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [problem-solving, procedure, steps]
- **Source:** lesson-notes-procedure

**Front:** What are the first three steps of the systematic 5-step procedure for solving 2D kinematics problems?

**Hint:** Think about coordinate setup, vector resolution, and data tabulation.

**Solution:**
**Answer:** 
1. Choose an origin and establish positive $x$ and $y$ axes.
2. Resolve every given vector ($\vec{u}$, $\vec{a}$, $\vec{r}$) into $x$ and $y$ components.
3. Tabulate all initial and final data separately in two clean columns for $x$ and $y$.

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [problem-solving, procedure, steps]
- **Source:** lesson-notes-procedure

**Front:** What are the final two steps of the 5-step procedure for analyzing 2D motion?

**Hint:** Think about applying equations and bridging via time.

**Solution:**
**Answer:**
4. Apply appropriate 1D constant-acceleration equations independently along the $x$-axis and $y$-axis columns.
5. Relate the two motions using the common time variable $t$ to find resultant vectors or final quantities.

---

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [worked-example, constant-acceleration, velocity]
- **Source:** lesson-notes-examples

**Front:** A particle has initial velocity $\vec{u} = 2\hat{i} + 3\hat{j}\text{ m/s}$ and constant acceleration $\vec{a} = 4\hat{i} + 2\hat{j}\text{ m/s}^2$. What is its velocity vector $\vec{v}$ at $t = 2\text{ s}$?

**Hint:** Use $v_x = u_x + a_x t$ and $v_y = u_y + a_y t$ independently.

**Solution:**
**Answer:**
1. $v_x = 2 + 4(2) = 10\text{ m/s}$.
2. $v_y = 3 + 2(2) = 7\text{ m/s}$.
3. Resultant velocity vector: $\vec{v} = 10\hat{i} + 7\hat{j}\text{ m/s}$.

---

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [worked-example, calculus, position-vector]
- **Source:** lesson-notes-examples

**Front:** If a particle's position vector is given by $\vec{r} = 6t\hat{i} + (8t - 4t^2)\hat{j}\text{ m}$, find its velocity vector $\vec{v}(t)$ as a function of time.

**Hint:** Differentiate the position components $x(t)$ and $y(t)$ with respect to time $t$.

**Solution:**
**Answer:**
1. $v_x = \frac{dx}{dt} = \frac{d}{dt}(6t) = 6\text{ m/s}$.
2. $v_y = \frac{dy}{dt} = \frac{d}{dt}(8t - 4t^2) = 8 - 8t\text{ m/s}$.
3. Velocity vector: $\vec{v}(t) = 6\hat{i} + (8 - 8t)\hat{j}\text{ m/s}$.

---

## Card 14
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [1d-vs-2d, comparison, kinematics]
- **Source:** lesson-notes-classifying-motion

**Front:** Compare how displacement and velocity are represented mathematically in 1D motion versus 2D motion.

**Hint:** Consider scalar quantities with sign versus vector components with unit vectors.

**Solution:**
**Answer:** In 1D motion, displacement and velocity are represented by scalar quantities with a positive or negative sign indicating direction along a single axis. In 2D motion, they are represented by 2D vectors possessing both $x$ and $y$ components combined with unit vectors $\hat{i}$ and $\hat{j}$.

---

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [scalar-vs-vector, time, coordinates]
- **Source:** lesson-notes-time-link

**Front:** Why is time treated as a scalar quantity while position, velocity, and acceleration are treated as vectors in 2D kinematics?

**Hint:** Think about whether time has a spatial direction or orientation in a coordinate system.

**Solution:**
**Answer:** Time has magnitude (duration) but no spatial direction or orientation in space, making it a scalar. Position, velocity, and acceleration describe spatial orientation and rates of change along specific directional axes, making them vectors.

---

## Card 16
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, mixing-axes, conceptual-trap]
- **Source:** lesson-notes-traps

**Front:** **JEE Trap:** Why is it a fatal error to substitute time $t$ calculated from the $x$-equation directly into a kinematic equation that mixes $x$ and $y$ variables without separation?

**Hint:** Remember Galileo's principle and ensure axes remain strictly decoupled.

**Solution:**
**Answer:** Mixing $x$ and $y$ variables conflates independent directions. Time $t$ is the bridge connecting $x$ and $y$, but equations along $x$ (like $\Delta x = u_x t + \frac{1}{2}a_x t^2$) and $y$ must be solved independently using $t$ as the common parameter, never combined into a single blurred equation.

---

## Card 17
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, acceleration-components, trap]
- **Source:** lesson-notes-traps

**Front:** **JEE Trap:** If a particle moves with acceleration $\vec{a} = -10\hat{j}\text{ m/s}^2$, does the horizontal velocity $v_x$ change over time? Explain.

**Hint:** Check the $x$-component of acceleration ($a_x$).

**Solution:**
**Answer:** No, $v_x$ remains strictly constant. Since $\vec{a}$ has zero component along the $x$-axis ($a_x = 0$), Galileo's principle dictates that vertical acceleration has zero effect on horizontal motion, leaving $v_x = u_x = \text{constant}$.

---

## Card 18
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [diagram, position-vector, assets]
- **Source:** lesson-notes-position-vector
- **Asset:** content/jee/physics/motion-in-one-dimension/assets/position-vector.webp

**Front:** Based on the lesson figure for position vectors, what do the orthogonal components of $\vec{r}$ represent on the Cartesian plane?

**Hint:** Look at the projections of point $P(x,y)$ onto the axes.

**Solution:**
**Answer:** The orthogonal components $x$ and $y$ represent the signed perpendicular distances from the origin $O$ along the horizontal ($x$) and vertical ($y$) axes respectively, forming a right-angled triangle with the position vector $\vec{r}$ as the hypotenuse.

---

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [diagram, vector-resolution, assets]
- **Source:** lesson-notes-resolving-motion
- **Asset:** assets/vector-components.webp

**Front:** Referring to the vector component decomposition diagram, if a vector $\vec{A}$ makes an angle $\theta$ with the positive $x$-axis, what are its scalar components $A_x$ and $A_y$?

**Hint:** Use basic right-angled triangle trigonometry (sine and cosine).

**Solution:**
**Answer:** The scalar components are $A_x = A \cos\theta$ and $A_y = A \sin\theta$, where $A = |\vec{A}| = \sqrt{A_x^2 + A_y^2}$ and $\theta = \tan^{-1}\left(\frac{A_y}{A_x}\right)$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [quiz-adapted, vector-displacement, constant-acceleration]
- **Source:** lesson-notes-worked-examples

**Front:** A particle starts from origin at $t = 0$ with initial velocity $\vec{u} = 2\hat{i} + 3\hat{j}\text{ m/s}$ and constant acceleration $\vec{a} = 2\hat{i} - 2\hat{j}\text{ m/s}^2$. What is the magnitude of its displacement at $t = 2\text{ s}$?

**Hint:** Compute $\Delta x$ and $\Delta y$ independently using $u t + \frac{1}{2}a t^2$, then find the magnitude.

**Solution:**
**Answer:**
1. Along $x$: $\Delta x = 2(2) + \frac{1}{2}(2)(2^2) = 4 + 4 = 8\text{ m}$.
2. Along $y$: $\Delta y = 3(2) + \frac{1}{2}(-2)(2^2) = 6 - 4 = 2\text{ m}$.
3. Displacement vector $\Delta\vec{s} = 8\hat{i} + 2\hat{j}\text{ m}$, so magnitude is $|\Delta\vec{s}| = \sqrt{8^2 + 2^2} = \sqrt{68} = 2\sqrt{17}\text{ m}$.
