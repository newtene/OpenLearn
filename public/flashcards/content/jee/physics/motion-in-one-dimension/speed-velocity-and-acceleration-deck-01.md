---
deckId: "jee-physics-motion-in-one-dimension-speed-velocity-and-acceleration-deck-01"
lessonId: "jee-physics-motion-in-one-dimension-speed-velocity-and-acceleration"
title: "Speed Velocity and Acceleration Deck 1"
subject: "Physics"
chapter: "Motion In One Dimension"
description: "Flashcards covering fundamental definitions, average vs instantaneous quantities, graphs, and calculus relations in 1D kinematics."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** kinematics, displacement, velocity
- **Source:** notes

**Front:** What is the physical distinction between **distance** and **displacement** in one-dimensional kinematics?

**Hint:** Think about path dependence versus straight-line change in position.

**Solution:**
**Answer:**
1. **Distance** is the actual total path length covered by a particle during its motion and is always a non-negative scalar quantity.
2. **Displacement** is the net straight-line vector from the initial position to the final position ($\Delta x = x_f - x_i$).
3. Displacement can be positive, negative, or zero, whereas distance can never decrease or be negative.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** kinematics, velocity, speed
- **Source:** notes

**Front:** How is **average velocity** defined mathematically over a finite time interval $\Delta t = t_f - t_i$?

**Hint:** It relates net position change to elapsed time.

**Solution:**
**Answer:**
1. Average velocity is defined as the net displacement divided by the total time interval.
2. Formula: $v_{av} = \frac{\Delta x}{\Delta t} = \frac{x_f - x_i}{t_f - t_i}$.
3. It is a vector quantity having both magnitude and direction along the 1D axis.

---

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** kinematics, speed
- **Source:** notes

**Front:** What is the fundamental difference between **average speed** and **average velocity** over a closed round-trip path?

**Hint:** Consider what happens to net displacement when you return to your starting point.

**Solution:**
**Answer:**
1. Average speed is total distance divided by total time ($\frac{\text{Distance}}{\Delta t}$), which is strictly positive for moving objects.
2. Average velocity is net displacement divided by total time ($\frac{\Delta x}{\Delta t}$).
3. For a round trip returning to start, displacement is zero so average velocity is zero, but average speed is non-zero.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** kinematics, average-velocity
- **Source:** notes

**Front:** What is the formula for the **average velocity** when a particle travels with uniform velocities $v_1$ and $v_2$ for **equal time intervals** ($t/2$ each)?

**Hint:** Sum the displacements in each half and divide by total time $t$.

**Solution:**
**Answer:**
1. Displacement in the first half: $S_1 = v_1 \left(\frac{t}{2}\right)$.
2. Displacement in the second half: $S_2 = v_2 \left(\frac{t}{2}\right)$.
3. Total average velocity: $v_{av} = \frac{S_1 + S_2}{t} = \frac{v_1 + v_2}{2}$ (arithmetic mean).

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** kinematics, average-speed
- **Source:** notes

**Front:** What is the formula for the **average speed** when a particle travels two equal distance intervals ($s$ each) with speeds $v_1$ and $v_2$?

**Hint:** Express total time as $t_1 + t_2 = \frac{s}{v_1} + \frac{s}{v_2}$.

**Solution:**
**Answer:**
1. Total distance is $2s$, and total time is $t_1 + t_2 = \frac{s}{v_1} + \frac{s}{v_2}$.
2. Average speed is $v_{\text{avg}} = \frac{2s}{\frac{s}{v_1} + \frac{s}{v_2}}$.
3. Simplifying gives the harmonic mean: $v_{\text{avg}} = \frac{2v_1 v_2}{v_1 + v_2}$.

---

## Card 6
- **Type:** formula
- **Difficulty:** easy
- **Tags:** kinematics, calculus, velocity
- **Source:** notes

**Front:** How is **instantaneous velocity** defined using differential calculus from position $x(t)$?

**Hint:** Take the limit of average velocity as the time interval shrinks to zero.

**Solution:**
**Answer:**
1. Instantaneous velocity is the time derivative of position.
2. Formula: $v_{inst} = \lim_{\Delta t \to 0} \frac{\Delta x}{\Delta t} = \frac{dx}{dt}$.
3. Geometrically, it represents the slope of the tangent line on an $x\text{-}t$ graph at that instant.

---

## Card 7
- **Type:** formula
- **Difficulty:** easy
- **Tags:** kinematics, acceleration
- **Source:** notes

**Front:** What is the mathematical definition of **instantaneous acceleration** in terms of velocity $v(t)$ and position $x(t)$?

**Hint:** Acceleration is the rate of change of velocity with time.

**Solution:**
**Answer:**
1. First derivative of velocity: $a = \frac{dv}{dt}$.
2. Second derivative of position: $a = \frac{d^2 x}{dt^2}$.
3. SI unit is $\text{m/s}^2$ and dimension is $[LT^{-2}]$.

---

## Card 8
- **Type:** formula
- **Difficulty:** medium
- **Tags:** kinematics, chain-rule, acceleration
- **Source:** notes

**Front:** What is the **chain-rule form** of acceleration when velocity is given as a function of position $x$ ($v = f(x)$) instead of time $t$?

**Hint:** Use $\frac{dv}{dt} = \frac{dv}{dx} \cdot \frac{dx}{dt}$.

**Solution:**
**Answer:**
1. Start with $a = \frac{dv}{dt}$.
2. Apply chain rule: $\frac{dv}{dx} \cdot \frac{dx}{dt}$.
3. Since $\frac{dx}{dt} = v$, the acceleration is $a = v \frac{dv}{dx}$.

---

## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** kinematics, average-velocity, derivation
- **Source:** notes

**Front:** Derive the average velocity formula for equal time intervals $t/2$ at speeds $v_1$ and $v_2$.

**Hint:** Write total displacement as $v_1(t/2) + v_2(t/2)$ and divide by $t$.

**Solution:**
**Answer:**
1. Let total time be $t$. Time for each half is $\frac{t}{2}$.
2. Displacement 1: $S_1 = v_1 \frac{t}{2}$; Displacement 2: $S_2 = v_2 \frac{t}{2}$.
3. Average velocity $v_{av} = \frac{S_1 + S_2}{t} = \frac{\frac{t}{2}(v_1 + v_2)}{t} = \frac{v_1 + v_2}{2}$.

---

## Card 10
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** kinematics, average-speed, derivation
- **Source:** notes

**Front:** Derive the average speed formula for equal distance intervals $s$ at speeds $v_1$ and $v_2$.

**Hint:** Total distance is $2s$. Express total time as sum of $\frac{s}{v_1}$ and $\frac{s}{v_2}$.

**Solution:**
**Answer:**
1. Distance for each segment is $s$. Total distance $= 2s$.
2. Time for first segment $t_1 = \frac{s}{v_1}$; time for second segment $t_2 = \frac{s}{v_2}$.
3. Total time $t_{\text{total}} = s \left(\frac{1}{v_1} + \frac{1}{v_2}\right) = s \left(\frac{v_1 + v_2}{v_1 v_2}\right)$.
4. Average speed $v_{\text{avg}} = \frac{2s}{t_{\text{total}}} = \frac{2v_1 v_2}{v_1 + v_2}$.

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** kinematics, calculus, position-vector
- **Source:** notes

**Front:** If a particle's position vector is $\vec{r}(t) = t^2\hat{i} + 2t\hat{j} + (\sin t)\hat{k}$, what is its velocity vector $\vec{v}(t)$?

**Hint:** Differentiate each Cartesian component with respect to time $t$.

**Solution:**
**Answer:**
1. Differentiate $x$-component: $\frac{d}{dt}(t^2) = 2t$.
2. Differentiate $y$-component: $\frac{d}{dt}(2t) = 2$.
3. Differentiate $z$-component: $\frac{d}{dt}(\sin t) = \cos t$.
4. Result: $\vec{v}(t) = 2t\hat{i} + 2\hat{j} + (\cos t)\hat{k}$.

---

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** kinematics, turning-point, distance
- **Source:** notes

**Front:** A particle's position is $x = 8t - t^2$ (meters, seconds). How do you find where it reverses direction (turning point)?

**Hint:** Set instantaneous velocity to zero.

**Solution:**
**Answer:**
1. Compute velocity: $v = \frac{dx}{dt} = 8 - 2t$.
2. Set $v = 0$ to find the turning instant: $8 - 2t = 0 \implies t = 4\text{ s}$.
3. Evaluate position at $t = 4\text{ s}$: $x(4) = 8(4) - 4^2 = 16\text{ m}$.

---

## Card 13
- **Type:** application
- **Difficulty:** hard
- **Tags:** kinematics, acceleration, calculus
- **Source:** notes

**Front:** A particle's position is $x = \frac{t^3}{3} - \frac{3}{2}t^2 + 2t + 5$. At what time $t$ is its acceleration zero?

**Hint:** Find $a(t) = \frac{d^2 x}{dt^2}$ and set it to zero.

**Solution:**
**Answer:**
1. Velocity $v = \frac{dx}{dt} = t^2 - 3t + 2$.
2. Acceleration $a = \frac{dv}{dt} = 2t - 3$.
3. Set $a = 0 \implies 2t - 3 = 0 \implies t = 1.5\text{ s}$.

---

## Card 14
- **Type:** application
- **Difficulty:** medium
- **Tags:** kinematics, chain-rule, acceleration
- **Source:** notes

**Front:** A particle has $v\text{-}x$ slope $\frac{dv}{dx} = 5\text{ s}^{-1}$ and velocity $v = 5\text{ m/s}$ at $x = 1\text{ m}$. What is its acceleration?

**Hint:** Use $a = v \frac{dv}{dx}$.

**Solution:**
**Answer:**
1. Formula: $a = v \frac{dv}{dx}$.
2. Substitute given values: $v = 5\text{ m/s}$ and $\frac{dv}{dx} = 5\text{ s}^{-1}$.
3. Calculation: $a = 5 \times 5 = 25\text{ m/s}^2$.

---

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** kinematics, speed, velocity, inequality
- **Source:** notes

**Front:** What is the mathematical inequality relating average speed $v_{\text{avg}}$ and the magnitude of average velocity $|v_{av}|$ over any time interval? When does equality hold?

**Hint:** Compare total path length to straight-line displacement magnitude.

**Solution:**
**Answer:**
1. Inequality: $v_{\text{avg}} \ge |v_{av}|$ always.
2. Reason: Path length (distance) is always greater than or equal to the straight-line displacement magnitude.
3. Equality ($v_{\text{avg}} = |v_{av}|$) holds if and only if the particle moves along a straight line in a single direction without turning back.

---

## Card 16
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** kinematics, arithmetic-mean, harmonic-mean
- **Source:** notes

**Front:** Why is the average speed for equal distances given by the harmonic mean while for equal times it is given by the arithmetic mean?

**Hint:** Analyze whether time or distance is the weighting factor in the denominator of total distance over total time.

**Solution:**
**Answer:**
1. For equal times, time intervals are identical, so total displacement is weighted equally by velocity, yielding the arithmetic mean $\frac{v_1 + v_2}{2}$.
2. For equal distances, distance intervals are identical, but traversal times differ ($\frac{s}{v_1}$ and $\frac{s}{v_2}$), making time the denominator weight and yielding the harmonic mean $\frac{2v_1 v_2}{v_1 + v_2}$.

---

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** kinematics, common-mistakes, distance
- **Source:** notes

**Front:** **JEE Trap:** A student calculates distance by simply taking $\Delta x = x_f - x_i$ for a motion where velocity changes sign. Why is this incorrect?

**Hint:** Displacement can be negative or cancel out if the particle turns around.

**Solution:**
**Answer:**
1. $\Delta x = x_f - x_i$ gives net **displacement**, not total distance.
2. If a particle moves forward and then backward, the backward motion subtracts from displacement but adds to total distance.
3. To find total distance, one must identify turning points ($v = 0$), split the path into monotonic segments, and sum the absolute lengths.

---

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** kinematics, vector-signs, acceleration
- **Source:** notes

**Front:** **JEE Trap:** A particle's velocity changes from $+4\text{ m/s}$ to $-4\text{ m/s}$ in $4\text{ s}$. A student writes average acceleration as $\frac{4 - 4}{4} = 0$. What is the correct calculation?

**Hint:** Velocity is a vector with sign. Change in velocity is $\vec{v}_f - \vec{v}_i$.

**Solution:**
**Answer:**
1. Initial velocity $v_i = +4\text{ m/s}$; final velocity $v_f = -4\text{ m/s}$.
2. Change in velocity $\Delta v = v_f - v_i = -4 - (+4) = -8\text{ m/s}$.
3. Average acceleration $a_{av} = \frac{-8\text{ m/s}}{4\text{ s}} = -2\text{ m/s}^2$ (not zero).

---

## Card 19
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** kinematics, graphs, position-time, asset
- **Asset:** assets/mean-velocity-xt-graph.webp
- **Source:** notes

**Front:** Referring to the position-time graph asset, what does the slope of the secant line connecting two points on an $x\text{-}t$ curve represent?

**Hint:** Look at $\frac{\Delta x}{\Delta t}$ between two distinct points on the curve.

**Solution:**
**Answer:**
1. The secant line connects two distinct positions $P(t_i, x_i)$ and $Q(t_f, x_f)$.
2. Its slope is $\frac{x_f - x_i}{t_f - t_i} = \frac{\Delta x}{\Delta t}$.
3. This represents the **average velocity** over that time interval.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** kinematics, quiz-review, velocity-position
- **Source:** quiz

**Front:** A particle moves along the $x$-axis with $v\text{-}x$ slope $\frac{dv}{dx} = 4\text{ s}^{-1}$. If its velocity at $x = 2\text{ m}$ is $3\text{ m/s}$, what is its instantaneous acceleration at $x = 2\text{ m}$?

**Hint:** Use the kinematic relation $a = v \frac{dv}{dx}$.

**Solution:**
**Answer:**
1. Apply $a = v \frac{dv}{dx}$.
2. Substitute $v = 3\text{ m/s}$ and $\frac{dv}{dx} = 4\text{ s}^{-1}$.
3. Calculation: $a = 3 \times 4 = 12\text{ m/s}^2$.

