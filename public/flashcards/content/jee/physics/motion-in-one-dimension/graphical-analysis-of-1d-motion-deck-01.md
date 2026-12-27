---
deckId: "jee-physics-motion-in-one-dimension-graphical-analysis-of-1d-motion-deck-01"
lessonId: "jee-physics-motion-in-one-dimension-graphical-analysis-of-1d-motion"
title: "Graphical Analysis of Motion in One Dimension - Deck 1"
subject: "Physics"
chapter: "Motion In One Dimension"
description: "Core flashcards covering position-time graphs, secant and tangent slopes, average and instantaneous velocity, acceleration, concavity, and graph calculus."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [position-time-graphs, kinematics, velocity]
- **Source:** graphical-analysis-of-1d-motion.md

**Front:**
What physical quantity does the slope of the secant line (chord) joining two points $P(t_i, x_i)$ and $Q(t_f, x_f)$ on a position-time ($x$-$t$) graph represent?

**Hint:**
Consider the ratio of position change $\Delta x$ to time interval $\Delta t$ over a finite duration.

**Solution:**
**Answer:** Average velocity
1. The secant slope is given by $\frac{x_f - x_i}{t_f - t_i} = \frac{\Delta x}{\Delta t}$.
2. This measures the net displacement divided by the finite time interval taken from $t_i$ to $t_f$.
3. Thus, it represents the average velocity over that interval.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [position-time-graphs, instantaneous-velocity, derivatives]
- **Source:** graphical-analysis-of-1d-motion.md

**Front:**
As point $Q$ approaches point $P$ on an $x$-$t$ graph so that the time interval $\Delta t \to 0$, what does the secant line become, and what quantity does its slope represent?

**Hint:**
Think about the geometric limit of a chord touching a curve at a single point.

**Solution:**
**Answer:** Tangent; instantaneous velocity
1. As $\Delta t \to 0$, the secant line rotates and becomes the tangent to the curve at point $P$.
2. The slope of this tangent is $\frac{dx}{dt} = \tan\theta$, where $\theta$ is the angle with the time axis.
3. Therefore, it represents the instantaneous velocity of the particle at that specific instant.

---

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [velocity-time-graphs, acceleration, calculus]
- **Source:** graphical-analysis-of-1d-motion.md

**Front:**
On a velocity-time ($v$-$t$) graph, what kinematic quantity is represented by the slope of the tangent line at any point?

**Hint:**
Differentiate velocity with respect to time ($dv/dt$).

**Solution:**
**Answer:** Instantaneous acceleration
1. The slope of the tangent to a $v$-$t$ graph is $\frac{dv}{dt}$.
2. By definition, the rate of change of velocity with respect to time is acceleration ($a$).
3. Thus, the tangent slope on a $v$-$t$ graph gives instantaneous acceleration $a = \tan\theta$.

---

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [acceleration-time-graphs, jerk, derivatives]
- **Source:** graphical-analysis-of-1d-motion.md

**Front:**
What physical quantity is represented by the slope of the tangent line on an acceleration-time ($a$-$t$) graph?

**Hint:**
Consider the derivative of acceleration with respect to time ($da/dt$).

**Solution:**
**Answer:** Rate of change of acceleration (jerk)
1. The slope of the tangent to an $a$-$t$ graph is given by $\frac{da}{dt}$.
2. This represents how rapidly acceleration itself is changing with respect to time.
3. A horizontal line ($\frac{da}{dt} = 0$) indicates constant acceleration.

---

## Card 5
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [velocity-time-graphs, integration, displacement]
- **Source:** graphical-analysis-of-1d-motion.md

**Front:**
Starting from the definition $v = \frac{dx}{dt}$, explain how integration yields displacement from a velocity-time graph.

**Hint:**
Rearrange the differential equation to $dx = v \, dt$ and integrate between time limits $t_i$ and $t_f$.

**Solution:**
**Answer:** Area under $v$-$t$ curve
1. Rearrange $v = \frac{dx}{dt}$ to $dx = v \, dt$.
2. Integrate both sides from $t_i$ to $t_f$: $\Delta x = \int_{t_i}^{t_f} v \, dt$.
3. Geometrically, a definite integral $\int v \, dt$ represents the signed area between the $v$-$t$ curve and the time axis.

---

## Card 6
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [acceleration-time-graphs, integration, velocity-change]
- **Source:** graphical-analysis-of-1d-motion.md

**Front:**
Using the relation $a = \frac{dv}{dt}$, show how the area under an acceleration-time ($a$-$t$) graph is related to velocity.

**Hint:**
Write $dv = a \, dt$ and integrate from initial time $t_i$ to final time $t_f$.

**Solution:**
**Answer:** Change in velocity ($\Delta v$)
1. Express $dv = a \, dt$ from $a = \frac{dv}{dt}$.
2. Integrate from $t_i$ to $t_f$: $\int_{t_i}^{t_f} a \, dt = v_f - v_i = \Delta v$.
3. The area under the $a$-$t$ graph gives the **change in velocity** ($\Delta v$), not the final velocity $v_f$ unless $v_i = 0$.

---

## Card 7
- **Type:** application
- **Difficulty:** easy
- **Tags:** [position-time-graphs, slope-signs, velocity-direction]
- **Source:** graphical-analysis-of-1d-motion.md

**Front:**
If the tangent slope $\theta$ of an $x$-$t$ graph lies in the range $90^\circ < \theta < 180^\circ$, what can you deduce about the particle's velocity and direction of motion?

**Hint:**
Recall that $\tan\theta$ is negative for angles between $90^\circ$ and $180^\circ$.

**Solution:**
**Answer:** Negative velocity; motion in $-x$ direction
1. An angle between $90^\circ$ and $180^\circ$ yields a negative tangent ($\tan\theta < 0$).
2. Since velocity $v = \frac{dx}{dt} = \tan\theta$, $v$ is negative.
3. This indicates position $x$ decreases as time $t$ increases, meaning the particle moves in the $-x$ direction.

---

## Card 8
- **Type:** application
- **Difficulty:** medium
- **Tags:** [concavity, second-derivative, acceleration-sign]
- **Source:** graphical-analysis-of-1d-motion.md

**Front:**
What does a **concave upward** ($d^2x/dt^2 > 0$) curve on an $x$-$t$ graph imply about the particle's acceleration?

**Hint:**
Relate the second derivative $d^2x/dt^2$ to acceleration $a = dv/dt$.

**Solution:**
**Answer:** Acceleration is positive ($a > 0$)
1. Acceleration is the second time derivative of position: $a = \frac{d^2x}{dt^2}$.
2. A concave upward curve bends like a bowl, meaning the slope $\frac{dx}{dt}$ is increasing with time.
3. Consequently, the rate of change of velocity is positive, so $a > 0$.

---

## Card 9
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [distance, displacement, velocity-time-graphs]
- **Source:** graphical-analysis-of-1d-motion.md

**Front:**
How do you compute **total distance travelled** versus **displacement** from a $v$-$t$ graph that crosses the time axis?

**Hint:**
Consider how areas above and below the time axis contribute to each quantity.

**Solution:**
**Answer:** Distance sums all area magnitudes; displacement includes signs
1. **Displacement** is the net signed area: areas above the $t$-axis are positive, and areas below are negative.
2. **Distance travelled** is the total path length: all regions are taken as positive (sum of absolute values of all areas).
3. Whenever $v$ crosses zero, distance accumulates while displacement can cancel out.

---

## Card 10
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [secant, tangent, average-vs-instantaneous]
- **Source:** graphical-analysis-of-1d-motion.md

**Front:**
Compare the physical significance of a secant line versus a tangent line on a position-time graph.

**Hint:**
Think about finite intervals versus single infinitesimal instants.

**Solution:**
**Answer:** Secant gives average velocity over an interval; tangent gives instantaneous velocity at a point
1. A secant line connects two distinct points $P$ and $Q$, giving the average velocity $\frac{\Delta x}{\Delta t}$ over that finite interval.
2. A tangent line touches the curve at a single point $P$, giving the instantaneous velocity $\frac{dx}{dt}$ at that exact instant.
3. As the interval shrinks to zero, the secant approaches the tangent.

---

## Card 11
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [acceleration-time-graphs, velocity-change, common-mistakes]
- **Source:** graphical-analysis-of-1d-motion.md

**Front:**
**Trap Alert:** A student calculates the area under an $a$-$t$ graph from $t = 0$ to $t = 5\text{ s}$ to be $40\text{ m/s}$ and immediately concludes the particle's final velocity is $40\text{ m/s}$. Why is this reasoning flawed?

**Hint:**
What does the area under an $a$-$t$ graph actually measure ($\Delta v$ vs. $v_f$)?

**Solution:**
**Answer:** Area gives velocity change $\Delta v$, not final velocity $v_f$ unless initial velocity is zero
1. The area under an $a$-$t$ graph equals $\Delta v = v_f - v_i$.
2. If the particle started with a non-zero initial velocity $v_i$, then $v_f = v_i + \Delta v$.
3. Assuming $v_f$ equals the area ignores any non-zero initial velocity $v_i$.

---

## Card 12
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [velocity-time-graphs, retardation, speed-vs-velocity]
- **Source:** graphical-analysis-of-1d-motion.md

**Front:**
**Trap Alert:** A particle's $v$-$t$ graph has a negative slope ($a < 0$), and velocity is negative ($v < 0$). Is the particle slowing down or speeding up? Explain.

**Hint:**
Check whether velocity and acceleration have the same or opposite signs.

**Solution:**
**Answer:** Speeding up in the negative direction
1. A negative slope means acceleration is negative ($a < 0$).
2. When both velocity ($v < 0$) and acceleration ($a < 0$) have the same sign, their effects reinforce each other.
3. Therefore, the magnitude of velocity (speed) increases, meaning the particle is speeding up in the $-x$ direction.

---

## Card 13
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [position-time-graphs, velocity-time-graphs, graphs-mapping]
- **Asset:** assets/st-vt-relationship.webp
- **Source:** graphical-analysis-of-1d-motion.md

**Front:**
Referring to the relationship between $x$-$t$ and $v$-$t$ graphs (see `assets/st-vt-relationship.webp`), how does a constant positive slope on an $x$-$t$ graph translate to the corresponding $v$-$t$ graph?

**Hint:**
Evaluate the derivative of a linear function with constant slope.

**Solution:**
**Answer:** A horizontal straight line above the time axis at a constant positive height
1. A constant positive slope on an $x$-$t$ graph means velocity $v$ is constant and positive ($v = c > 0$).
2. On a $v$-$t$ graph, constant velocity is plotted as a horizontal straight line parallel to the time axis at $v = c$.
3. The zero slope of this horizontal $v$-$t$ line confirms zero acceleration ($a = 0$).

---

## Card 14
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [local-extrema, second-derivative-test, calculus]
- **Source:** graphical-analysis-of-1d-motion.md

**Front:**
For a function $y(x)$, if the first derivative $\frac{dy}{dx} = 0$ at $x = x_0$ and the second derivative $\frac{d^2y}{dx^2} < 0$ at $x_0$, what type of local extremum occurs at $x_0$?

**Hint:**
Consider whether a negative second derivative indicates concavity upward or downward (peak vs valley).

**Solution:**
**Answer:** Local maximum
1. $\frac{dy}{dx} = 0$ establishes that $x_0$ is a stationary (critical) point with a horizontal tangent.
2. $\frac{d^2y}{dx^2} < 0$ means the curve is concave downward (arching like a peak).
3. Therefore, the function reaches a local maximum at $x = x_0$.

---

## Card 15
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [uniform-motion, kinematics, graphs]
- **Source:** graphical-analysis-of-1d-motion.md

**Front:**
What is the geometric shape of the position-time ($x$-$t$) graph for a particle in **uniform motion** ($v = \text{constant} \neq 0, a = 0$)?

**Hint:**
Integrate a constant velocity $v$ with respect to time $t$.

**Solution:**
**Answer:** An inclined straight line with constant slope
1. For uniform motion, $x(t) = x_0 + vt$, which is a linear equation in $t$.
2. The slope of this line is $\frac{dx}{dt} = v = \text{constant}$.
3. Thus, the $x$-$t$ graph is an inclined straight line whose slope equals the uniform velocity.

---

## Card 16
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [uniformly-accelerated-motion, parabolic-graphs, kinematics]
- **Source:** graphical-analysis-of-1d-motion.md

**Front:**
What is the mathematical equation and geometric shape of the $x$-$t$ graph for a particle moving with **uniform acceleration** ($a = \text{constant} \neq 0$)?

**Hint:**
Use the kinematic equation $x = x_i + ut + \frac{1}{2}at^2$.

**Solution:**
**Answer:** Quadratic polynomial equation; a parabola
1. The position equation is $x(t) = x_i + ut + \frac{1}{2}at^2$, which is quadratic in time $t$.
2. Geometrically, a quadratic function yields a **parabola**.
3. The parabola opens upward if $a > 0$ and downward if $a < 0$.

---

## Card 17
- **Type:** application
- **Difficulty:** medium
- **Tags:** [turning-points, zero-velocity, position-time-graphs]
- **Source:** graphical-analysis-of-1d-motion.md

**Front:**
On a smooth position-time graph, what physical event occurs at a local peak or valley where the tangent is horizontal ($\frac{dx}{dt} = 0$)?

**Hint:**
Think about what happens to motion when velocity momentarily becomes zero before reversing.

**Solution:**
**Answer:** The particle momentarily comes to rest and reverses direction (turning point)
1. A horizontal tangent means instantaneous velocity $v = \frac{dx}{dt} = 0$.
2. At this instant, the particle stops moving in its current direction.
3. As the curve passes through the peak or valley, the slope changes sign, indicating the particle reverses its direction of motion.

---

## Card 18
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [concavity, acceleration-sign, position-time-graphs]
- **Source:** graphical-analysis-of-1d-motion.md

**Front:**
Compare the concavity and sign of acceleration for an $x$-$t$ curve that is **concave upward** versus one that is **concave downward**.

**Hint:**
Relate concavity to the second derivative $d^2x/dt^2$ and acceleration $a$.

**Solution:**
**Answer:** Concave upward has $d^2x/dt^2 > 0$ ($a > 0$); concave downward has $d^2x/dt^2 < 0$ ($a < 0$)
1. **Concave upward:** Bends like a bowl ($\frac{d^2x}{dt^2} > 0$), meaning velocity increases with time, so acceleration is positive ($a > 0$).
2. **Concave downward:** Bends like an arch ($\frac{d^2x}{dt^2} < 0$), meaning velocity decreases with time, so acceleration is negative ($a < 0$).

---

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [secant, tangent, geometry, position-time-graphs]
- **Asset:** assets/secant-tangent.webp
- **Source:** graphical-analysis-of-1d-motion.md

**Front:**
Referring to `assets/secant-tangent.webp`, explain how taking the limit as point $Q$ approaches point $P$ transforms a secant chord into a tangent line.

**Hint:**
Consider what happens to the time interval $\Delta t = t_Q - t_P$ as $Q \to P$.

**Solution:**
**Answer:** $\Delta t$ approaches zero, turning average rate of change into instantaneous rate of change
1. The chord connecting $P$ and $Q$ has slope $\frac{\Delta x}{\Delta t}$ (average velocity).
2. As $Q$ slides along the curve toward $P$, the interval $\Delta t \to 0$.
3. In this limit, the secant rotates until it intersects the curve at a single point $P$, becoming the tangent line with slope $\frac{dx}{dt}$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [velocity-time-graphs, area-under-curve, distance-displacement]
- **Source:** graphical-analysis-of-1d-motion.md

**Front:**
A particle's $v$-$t$ graph shows constant velocity $v = +6\text{ m/s}$ for $t \in [0, 3\text{ s}]$ and $v = -4\text{ m/s}$ for $t \in (3\text{ s}, 5\text{ s}]$. What are the total distance travelled and net displacement?

**Hint:**
Compute areas above and below the time axis: distance uses absolute sum; displacement uses signed sum.

**Solution:**
**Answer:** Distance $= 26\text{ m}$, Displacement $= 10\text{ m}$
1. Area 1 (above axis): $A_1 = 6 \times 3 = 18\text{ m}$. Area 2 (below axis): $A_2 = 4 \times 2 = 8\text{ m}$.
2. **Distance** $= A_1 + A_2 = 18 + 8 = 26\text{ m}$.
3. **Displacement** $= A_1 - A_2 = 18 - 8 = 10\text{ m}$.
