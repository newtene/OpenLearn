---
deckId: "jee-physics-motion-in-two-dimensions-ground-to-ground-projectile-motion-deck-01"
lessonId: "jee-physics-motion-in-two-dimensions-ground-to-ground-projectile-motion"
title: "Ground-to-Ground Projectile Motion Fundamentals and Kinematics"
subject: "Physics"
chapter: "Motion In Two Dimensions"
description: "Core definitions, initial velocity components, independent horizontal and vertical motions, and velocity/displacement vectors at time t."
cardCount: 20
---

# Ground-to-Ground Projectile Motion Fundamentals and Kinematics

Core definitions, initial velocity components, independent horizontal and vertical motions, and velocity/displacement vectors at time t.

## Card 1

- **Type:** definition
- **Difficulty:** easy
- **Tags:** projectile-motion, kinematics, definitions
- **Source:** What Is a Projectile and What Do We Assume?

**Front:**
What physical definition distinguishes a general projectile from a self-propelled object like an airplane?

**Hint:**
Think about whether the object experiences any propulsion or thrust forces once it is in motion.

**Solution:**
**Answer:** A projectile is an object given an initial velocity obliquely that subsequently follows a path determined solely by gravity.

- An airplane is propelled by its engines, so it is not a projectile.
- A projectile has no internal propulsion or engine thrust acting on it during flight.
- Gravity is the only net external force considered in standard projectile motion.

## Card 2

- **Type:** definition
- **Difficulty:** easy
- **Tags:** assumptions, projectile-motion, gravity
- **Source:** What Is a Projectile and What Do We Assume?

**Front:**
What are the three fundamental assumptions made in elementary projectile motion regarding gravity, air resistance, and the Earth's surface?

**Hint:**
Consider how we simplify the gravitational field, surrounding atmosphere, and underlying ground.

**Solution:**
**Answer:** (1) Gravitational force is constant in magnitude and direction ($mg$), (2) air resistance is negligible, and (3) the Earth's surface is flat.

- These assumptions keep the acceleration vector constant ($\vec{a} = -g\hat{j}$).
- Air resistance is ignored to prevent velocity-dependent drag forces.
- The flat Earth approximation holds for short ranges where Earth curvature is negligible.

## Card 3

- **Type:** definition
- **Difficulty:** easy
- **Tags:** independence, dimensions, kinematics
- **Source:** Decomposition into Horizontal and Vertical Motion

**Front:**
What key principle allows us to analyze two-dimensional projectile motion by separating it into horizontal and vertical components?

**Hint:**
Think about whether motion in the $x$-direction affects or is affected by motion in the $y$-direction.

**Solution:**
**Answer:** The principle of independence of perpendicular motions (horizontal and vertical motions occur simultaneously and independently).

- Motion along the $x$-axis does not influence motion along the $y$-axis.
- Each dimension can be solved using standard 1D kinematic equations.
- Time $t$ is the common scalar linking both horizontal and vertical positions.

## Card 4

- **Type:** formula
- **Difficulty:** easy
- **Tags:** components, initial-velocity, trigonometry
- **Source:** Splitting Motion into Horizontal and Vertical Components

**Front:**
If a projectile is launched from the origin with initial speed $u$ at an angle $\theta$ above the horizontal, what are the initial horizontal ($u_x$) and vertical ($u_y$) velocity components?

**Hint:**
Use right-triangle trigonometry with the angle $\theta$ adjacent to the horizontal and opposite to the vertical.

**Solution:**
**Answer:** $u_x = u\cos\theta$ and $u_y = u\sin\theta$.

- The horizontal component uses the cosine function: $u_x = u\cos\theta$.
- The vertical component uses the sine function: $u_y = u\sin\theta$.
- These form the initial components of the velocity vector $\vec{u}$.

## Card 5

- **Type:** formula
- **Difficulty:** easy
- **Tags:** acceleration, horizontal-motion, gravity
- **Source:** Splitting Motion into Horizontal and Vertical Components

**Front:**
What are the constant acceleration components $a_x$ (horizontal) and $a_y$ (vertical) in standard ground-to-ground projectile motion?

**Hint:**
Consider whether any force acts horizontally (ignoring air resistance) and what vertical force acts downwards.

**Solution:**
**Answer:** $a_x = 0$ and $a_y = -g$ (taking upward as positive).

- Since air resistance is ignored, there is no horizontal force, so $a_x = 0$.
- Gravity acts vertically downward, giving $a_y = -g$.
- The horizontal velocity $v_x = u\cos\theta$ remains constant throughout the entire flight.

## Card 6

- **Type:** formula
- **Difficulty:** medium
- **Tags:** velocity-vector, time-t, kinematics
- **Source:** Velocity Vector, Speed, and Direction at Time t

**Front:**
Write the vector equation for the velocity $\vec{V}$ of a projectile at any time $t$ after launch at speed $u$ and angle $\theta$.

**Hint:**
Combine the constant horizontal velocity component with the time-dependent vertical velocity component $u_y - gt$.

**Solution:**
**Answer:** $\vec{V} = u\cos\theta\,\hat{i} + (u\sin\theta - gt)\,\hat{j}$.

- The horizontal velocity component $v_x = u\cos\theta$ is constant.
- The vertical velocity component changes linearly with time: $v_y = u\sin\theta - gt$.
- Unit vector notation combines these into $\vec{V} = v_x\hat{i} + v_y\hat{j}$.

## Card 7

- **Type:** formula
- **Difficulty:** medium
- **Tags:** speed, magnitude, pythagorean-theorem
- **Source:** Velocity Vector, Speed, and Direction at Time t

**Front:**
What is the formula for the magnitude of the velocity (speed $v$) of a projectile at any time $t$?

**Hint:**
Take the square root of the sum of the squares of the horizontal and vertical velocity components at time $t$.

**Solution:**
**Answer:** $v = \sqrt{(u\cos\theta)^2 + (u\sin\theta - gt)^2}$.

- Derived from the Pythagorean theorem applied to velocity components.
- $v_x = u\cos\theta$ and $v_y = u\sin\theta - gt$.
- At the peak ($t = \frac{u\sin\theta}{g}$), $v_y = 0$, so speed equals $u\cos\theta$.

## Card 8

- **Type:** formula
- **Difficulty:** medium
- **Tags:** trajectory-angle, tangent, direction
- **Source:** Velocity Vector, Speed, and Direction at Time t

**Front:**
If $\alpha$ is the angle that the velocity vector makes with the horizontal at time $t$, what is the expression for $\tan\alpha$?

**Hint:**
Ratio of the vertical velocity component to the horizontal velocity component at time $t$.

**Solution:**
**Answer:** $\tan\alpha = \frac{u\sin\theta - gt}{u\cos\theta}$.

- $\tan\alpha = \frac{v_y}{v_x}$.
- When $\alpha > 0$, the projectile is rising ($v_y > 0$).
- When $\alpha < 0$, the projectile is falling ($v_y < 0$).

## Card 9

- **Type:** formula
- **Difficulty:** medium
- **Tags:** displacement-vector, position, kinematics
- **Source:** Velocity Vector, Speed, and Direction at Time t

**Front:**
Write the position vector $\vec{S}$ (or displacement from the origin) of a projectile at any time $t$ after launch at angle $\theta$ with speed $u$.

**Hint:**
Use kinematic equations $s_x = u_x t$ and $s_y = u_y t + \frac{1}{2}a_y t^2$ in unit-vector form.

**Solution:**
**Answer:** $\vec{S} = (u\cos\theta\,t)\,\hat{i} + \left(u\sin\theta\,t - \frac{1}{2}gt^2\right)\,\hat{j}$.

- Horizontal displacement: $x = u\cos\theta\,t$.
- Vertical displacement: $y = u\sin\theta\,t - \frac{1}{2}gt^2$.
- Both components describe the curved trajectory over time $t$.

## Card 10

- **Type:** derivation
- **Difficulty:** medium
- **Tags:** symmetry, peak, time-of-flight
- **Source:** Time of Flight, Maximum Height, and Horizontal Range

**Front:**
Show how the time of ascent (time taken to reach maximum height) equals the time of descent back to the launch level.

**Hint:**
Set final vertical velocity $v_y = 0$ at the peak, and equate vertical deceleration and acceleration.

**Solution:**
**Answer:** Using $v_y = u\sin\theta - gt_{\text{peak}} = 0$, we get $t_{\text{peak}} = \frac{u\sin\theta}{g}$, which is exactly half the total time of flight $T = \frac{2u\sin\theta}{g}$.

- Time to peak: $t_{\text{peak}} = \frac{u\sin\theta}{g}$.
- Time from peak back to ground is also $\frac{u\sin\theta}{g}$ due to kinematic symmetry.
- Total time of flight $T = 2 t_{\text{peak}} = \frac{2u\sin\theta}{g}$.

## Card 11

- **Type:** derivation
- **Difficulty:** hard
- **Tags:** asset, diagram, components
- **Asset:** assets/projectile-components.webp
- **Source:** Splitting Motion into Horizontal and Vertical Components

**Front:**
Using the principle of independent perpendicular motions illustrated in the asset, derive why the horizontal position $x$ grows linearly with time $t$.

**Hint:**
Examine the horizontal acceleration component and apply the appropriate 1D kinematic equation.

**Solution:**
**Answer:** Since $a_x = 0$ (no horizontal force), velocity $v_x = u\cos\theta$ is constant, so position $x = u_x t = (u\cos\theta)t$.

- Constant velocity implies displacement is velocity multiplied by time.
- The asset visually confirms horizontal spacing between time intervals is uniform.
- Acceleration is zero along the $x$-axis.

## Card 12

- **Type:** application
- **Difficulty:** medium
- **Tags:** numerical, velocity, time
- **Source:** Progressive Worked Examples (Example 1)

**Front:**
A projectile is launched with $u = 100\text{ m/s}$ at $53^\circ$ ($g = 10\text{ m/s}^2$). At what time $t$ is its velocity vector inclined at $37^\circ$ **above** the horizontal?

**Hint:**
Set $\tan(37^\circ) = \frac{v_y}{v_x}$ where $v_x = 100\cos 53^\circ$ and $v_y = 100\sin 53^\circ - gt$.

**Solution:**
**Answer:** $t = 3.5\text{ s}$.

- $u_x = 100(\frac{3}{5}) = 60\text{ m/s}$ and $u_y = 100(\frac{4}{5}) = 80\text{ m/s}$.
- $\tan 37^\circ = \frac{3}{4} = \frac{80 - 10t}{60}$.
- $180 = 320 - 40t \implies 40t = 140 \implies t = 3.5\text{ s}$.

## Card 13

- **Type:** application
- **Difficulty:** medium
- **Tags:** numerical, speed, descending
- **Source:** Progressive Worked Examples (Example 1)

**Front:**
For the same projectile ($u = 100\text{ m/s}$, $\theta = 53^\circ$, $g = 10\text{ m/s}^2$), what is the speed $v$ when the velocity makes an angle of $37^\circ$ **below** the horizontal?

**Hint:**
When the velocity is $37^\circ$ below the horizontal, what is the vertical velocity component $v_y$?

**Solution:**
**Answer:** $v = 75\text{ m/s}$ (at $t = 12.5\text{ s}$).

- Downward angle means $v_y$ is negative: $v_y = -60\tan 37^\circ = -45\text{ m/s}$.
- $v_x = 60\text{ m/s}$ (constant).
- $v = \sqrt{60^2 + (-45)^2} = \sqrt{3600 + 2025} = \sqrt{5625} = 75\text{ m/s}$.

## Card 14

- **Type:** comparison
- **Difficulty:** medium
- **Tags:** components, vector, comparison
- **Source:** Splitting Motion into Horizontal and Vertical Components

**Front:**
Compare how horizontal velocity $v_x$ and vertical velocity $v_y$ behave during the upward journey of a ground-to-ground projectile.

**Hint:**
Think about whether gravity acts along the horizontal axis or the vertical axis.

**Solution:**
**Answer:** $v_x$ remains constant ($u\cos\theta$), while $v_y$ decreases uniformly from $u\sin\theta$ to $0$ at rate $g$.

- $a_x = 0 \implies v_x$ is constant.
- $a_y = -g \implies v_y = u\sin\theta - gt$ decreases linearly.
- At the peak, $v_y = 0$ while $v_x \neq 0$.

## Card 15

- **Type:** trap
- **Difficulty:** medium
- **Tags:** peak-speed, misconception, traps
- **Source:** Common Mistakes and JEE Traps

**Front:**
What is the common misconception regarding the speed of a projectile at its maximum height, and what is the correct fact?

**Hint:**
Does the projectile stop completely when it reaches its highest point?

**Solution:**
**Answer:** Trap: thinking speed is zero at peak. Correct: vertical velocity is zero, but horizontal velocity $u\cos\theta$ remains, so speed at peak is $u\cos\theta$.

- The projectile only stops moving vertically at the peak.
- It continues moving horizontally with speed $u\cos\theta$.
- Therefore, speed at peak is never zero for oblique projection.

## Card 16

- **Type:** trap
- **Difficulty:** easy
- **Tags:** negative-velocity, falling, traps
- **Source:** Common Mistakes and JEE Traps

**Front:**
What sign must be assigned to the vertical velocity component $v_y$ when a projectile is moving downward below its launch level?

**Hint:**
Consider whether upward is taken as positive or negative in standard Cartesian kinematics.

**Solution:**
**Answer:** Negative, because motion is directed downwards opposite to the positive $y$-axis.

- Upward displacement and velocity are positive.
- Downward displacement and velocity are negative.
- Forgetting the negative sign during descent leads to incorrect time and speed calculations.

## Card 17

- **Type:** diagram
- **Difficulty:** easy
- **Tags:** asset, components, trajectory
- **Asset:** assets/projectile-components.webp
- **Source:** Splitting Motion into Horizontal and Vertical Components

**Front:**
Based on the trajectory components diagram in the asset, how does the magnitude of the velocity vector change as the projectile moves from launch to the peak?

**Hint:**
Observe the combined length and orientation of the velocity components in the diagram.

**Solution:**
**Answer:** The velocity vector decreases in magnitude as it tilts closer to the horizontal, reaching its minimum speed ($u\cos\theta$) at the peak.

- Vertical velocity component shrinks to zero at the peak.
- Horizontal component stays constant.
- Overall vector magnitude decreases until the peak, then increases during descent.

## Card 18

- **Type:** quiz
- **Difficulty:** easy
- **Tags:** quiz-anchor, velocity-peak, multiple-choice
- **Source:** Quiz Question 2 (Adapted)

**Front:**
If a projectile is fired from level ground with initial speed $10\text{ m/s}$ at $60^\circ$ to the horizontal, what is its speed when it reaches the apex of its trajectory?

**Hint:**
Remember that only the vertical velocity component vanishes at the highest point.

**Solution:**
**Answer:** $5\text{ m/s}$.

- Speed at peak equals horizontal velocity component $v_x = u\cos\theta$.
- $v_x = 10 \times \cos 60^\circ = 10 \times \frac{1}{2} = 5\text{ m/s}$.
- Vertical velocity $v_y$ is zero at the apex.

## Card 19

- **Type:** application
- **Difficulty:** medium
- **Tags:** vertical-angle, conversion, kinematics
- **Source:** Progressive Worked Examples (Example 2)

**Front:**
If a body is projected with speed $40\text{ m/s}$ at an angle of $30^\circ$ with the **vertical**, what is its initial horizontal velocity component $u_x$?

**Hint:**
First find the angle $\theta$ measured with the horizontal by subtracting the given angle from $90^\circ$.

**Solution:**
**Answer:** $20\text{ m/s}$.

- Angle with horizontal $\theta = 90^\circ - 30^\circ = 60^\circ$.
- $u_x = u\cos\theta = 40 \times \cos 60^\circ = 40 \times \frac{1}{2} = 20\text{ m/s}$.
- Alternatively, $u_x = u\sin(30^\circ) = 40 \times \frac{1}{2} = 20\text{ m/s}$.

## Card 20

- **Type:** definition
- **Difficulty:** easy
- **Tags:** displacement, unit-vector, kinematics
- **Source:** Velocity Vector, Speed, and Direction at Time t

**Front:**
In the unit-vector displacement expression $\vec{S} = x\hat{i} + y\hat{j}$, what represent the coefficients of $\hat{i}$ and $\hat{j}$ for a ground-to-ground projectile?

**Hint:**
Identify the 1D kinematic displacement formulas along the $x$ and $y$ axes.

**Solution:**
**Answer:** The coefficient of $\hat{i}$ is $x = (u\cos\theta)t$, and the coefficient of $\hat{j}$ is $y = (u\sin\theta)t - \frac{1}{2}gt^2$.

- $x$ represents horizontal displacement under zero acceleration.
- $y$ represents vertical displacement under uniform gravitational acceleration $-g$.
- Both combine to give the position vector at any time $t$.
