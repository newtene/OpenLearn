---
deckId: "jee-physics-motion-in-one-dimension-motion-under-gravity-free-fall-deck-02"
lessonId: "jee-physics-motion-in-one-dimension-motion-under-gravity-free-fall"
title: "Motion Under Gravity and Free Fall Deck 2"
subject: "Physics"
chapter: "Motion In One Dimension"
description: "Advanced kinematic applications, multi-particle problems, graphical analysis, and numerical problem-solving strategies."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [relative-motion, gravity, multi-particle]
- **Source:** lesson notes ("Progressive Worked Examples - Example 2")

**Front:** When two bodies are in free fall simultaneously near the Earth, what is their relative acceleration with respect to each other?
**Hint:** Subtract the acceleration vector of body 2 from body 1 ($a_1 - a_2$).
**Solution:**
**Answer:** Their relative acceleration is zero ($a_{\text{rel}} = (-g) - (-g) = 0$), meaning the distance between them changes linearly with time at constant relative velocity.

## Card 2
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [galileo-odd-numbers, free-fall, distance-ratio]
- **Source:** lesson notes ("Progressive Worked Examples - Example 1")

**Front:** What is the ratio of distances covered in successive equal time intervals ($1\text{ s}, 1\text{ s}, 1\text{ s}, \dots$) by a body dropped from rest?
**Hint:** Consider $h = \frac{1}{2}gt^2$ for intervals $t = 1, 2, 3, \dots$ (Galileo's odd-number rule).
**Solution:**
**Answer:** The distances covered in successive equal time intervals are in the ratio of odd integers: $1 : 3 : 5 : 7 : \dots$

## Card 3
- **Type:** application
- **Difficulty:** hard
- **Tags:** [graphical-analysis, velocity-time, slope]
- **Source:** lesson notes ("Progressive Worked Examples - Example 2")

**Front:** If three particles are projected from the same height with upward speed, downward speed, and zero speed respectively, how do their velocity-time ($v$-$t$) graphs compare?
**Hint:** What is the slope of $v$-$t$ for all particles in free fall?
**Solution:**
**Answer:** All three $v$-$t$ graphs are parallel straight lines with the exact same constant negative slope of $-g$, differing only in their initial intercept ($u$).

## Card 4
- **Type:** application
- **Difficulty:** medium
- **Tags:** [acceleration-time, gravity, graphs]
- **Source:** lesson notes ("Progressive Worked Examples - Example 2")

**Front:** What does the acceleration-time ($a$-$t$) graph look like for any object in free fall before it strikes the ground?
**Hint:** Does the acceleration due to gravity change with time?
**Solution:**
**Answer:** A horizontal straight line parallel to the time axis at $a = -g$ (or $-9.8\text{ m/s}^2$), indicating constant acceleration.

## Card 5
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [multi-particle, collision, meeting-time]
- **Source:** lesson notes ("Progressive Worked Examples - Example 2")

**Front:** Two particles are dropped from the same height with a time delay $\tau$. Derive the separation between them at time $t$ (after the second is dropped).
**Hint:** Write position equations for both with time offset and subtract them.
**Solution:**
**Answer:** 
1. First particle position: $y_1 = \frac{1}{2}g(t + \tau)^2$.
2. Second particle position: $y_2 = \frac{1}{2}gt^2$.
3. Separation $\Delta y = y_1 - y_2 = \frac{1}{2}g(2t\tau + \tau^2)$, which increases linearly with time $t$.

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [maximum-height, time-of-flight, relations]
- **Source:** lesson notes ("Body Projected Vertically Upward")

## Asset: assets/free-fall-coords.webp

**Front:** Express maximum height $H$ in terms of the total time of flight $T$ for a vertically projected body.
**Hint:** Substitute $u = \frac{gT}{2}$ into $H = \frac{u^2}{2g}$.
**Solution:**
**Answer:** $H = \frac{1}{8}gT^2$.

## Card 7
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [sign-convention, displacement, vector-algebra]
- **Source:** lesson notes ("Common Mistakes and JEE Traps")

**Front:** A ball is thrown upward and returns to a point $5\text{ m}$ below its launch point. When substituting into $h = ut - \frac{1}{2}gt^2$, what numerical value must be used for $h$?
**Hint:** If upward is positive, where is a point below the origin located?
**Solution:**
**Answer:** $h = -5\text{ m}$ because displacement below the point of projection is in the negative coordinate direction.

## Card 8
- **Type:** application
- **Difficulty:** medium
- **Tags:** [water-drops, leaky-tap, regular-intervals]
- **Source:** lesson notes ("Body Dropped from Rest")

**Front:** Water drops fall from a tap at regular intervals $\tau$. If the first drop hits the ground when the $(n+1)\text{th}$ drop is released, what is the height of the tap?
**Hint:** Total time of fall for the first drop is $T = n\tau$. Use $h = \frac{1}{2}gT^2$.
**Solution:**
**Answer:** $h = \frac{1}{2}g(n\tau)^2$.

## Card 9
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [terminal-velocity, air-resistance, real-world]
- **Source:** lesson notes ("What Is Free Fall?")

**Front:** Why do real objects falling from great heights eventually stop accelerating and reach a constant velocity (terminal velocity)?
**Hint:** What opposing force increases as speed increases in a fluid or atmosphere?
**Solution:**
**Answer:** As speed increases, air drag (viscous force) increases until it equals the gravitational pull, making net acceleration zero (which does not occur in idealized free fall).

## Card 10
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [nth-second, magnitude, direction]
- **Source:** lesson notes ("Body Projected Vertically Upward")

**Front:** For a particle projected upward with $u = 30\text{ m/s}$ ($g = 10\text{ m/s}^2$), what is its displacement during the $4\text{th}$ second, and what does the sign signify?
**Hint:** Use $h_{4\text{th}} = u - \frac{g}{2}(2(4) - 1)$.
**Solution:**
**Answer:** $h_{4\text{th}} = -5\text{ m}$. The negative sign indicates that during the $4\text{th}$ second ($t = 3\text{ s}$ to $t = 4\text{ s}$), the particle is moving downward.

## Card 11
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [quadratic-time, landing-time, ground-impact]
- **Source:** lesson notes ("Progressive Worked Examples - Example 2")

**Front:** A particle is thrown upward at $10\text{ m/s}$ from a $100\text{ m}$ high cliff ($g = 10\text{ m/s}^2$). Write the quadratic equation for its time to hit the ground.
**Hint:** Set $y = -100\text{ m}$ in $y = ut - \frac{1}{2}gt^2$.
**Solution:**
**Answer:** 
1. $y = 10t - 5t^2$.
2. Setting $y = -100$: $-100 = 10t - 5t^2$.
3. Simplifying gives $t^2 - 2t - 20 = 0$.

## Card 12
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [upward-vs-downward-throw, initial-velocity, symmetry]
- **Source:** lesson notes ("Progressive Worked Examples - Example 2")

**Front:** Particle $A$ is thrown upward at $10\text{ m/s}$ and particle $B$ is thrown downward at $10\text{ m/s}$ from the same roof. Which one hits the ground with a greater speed?
**Hint:** Use conservation of mechanical energy ($v^2 = u^2 + 2gh$).
**Solution:**
**Answer:** Both hit the ground with the **exact same speed**, because their initial kinetic energies and potential energy changes are identical.

## Card 13
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [meeting-point, two-bodies, kinematics]
- **Source:** lesson notes ("Progressive Worked Examples - Example 2")

**Front:** One body is dropped from rest from a tower of height $h$ while simultaneously another is projected upward from the ground with speed $u$. Derive the time $t$ at which they pass each other.
**Hint:** Sum of their displacements equals $h$: $y_{\text{down}} + y_{\text{up}} = h$.
**Solution:**
**Answer:**
1. Downward body distance: $y_1 = \frac{1}{2}gt^2$.
2. Upward body height: $y_2 = ut - \frac{1}{2}gt^2$.
3. $y_1 + y_2 = h \implies \frac{1}{2}gt^2 + ut - \frac{1}{2}gt^2 = h \implies ut = h \implies t = \frac{h}{u}$.

## Card 14
- **Type:** application
- **Difficulty:** medium
- **Tags:** [reaction-time, free-fall, drop-meter]
- **Source:** lesson notes ("Body Dropped from Rest")

**Front:** In a ruler drop test to measure human reaction time $t$, if the ruler falls a distance $d$ before being caught, express reaction time $t$ in terms of $d$ and $g$.
**Hint:** Use $d = \frac{1}{2}gt^2$ for free fall from rest.
**Solution:**
**Answer:** $t = \sqrt{\frac{2d}{g}}$.

## Card 15
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [velocity-height, projectile, energy]
- **Source:** lesson notes ("Body Projected Vertically Upward")

**Front:** At what height above the projection point does a particle thrown upward with speed $u$ have half its initial speed?
**Hint:** Set $v = \frac{u}{2}$ in $v^2 = u^2 - 2gh$.
**Solution:**
**Answer:** 
1. $(\frac{u}{2})^2 = u^2 - 2gh \implies \frac{u^2}{4} = u^2 - 2gh$.
2. $2gh = \frac{3u^2}{4} \implies h = \frac{3u^2}{8g} = \frac{3}{4}H$.

## Card 16
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, frame-of-reference, sign-convention]
- **Source:** lesson notes ("Common Mistakes and JEE Traps")

**Front:** Why is it dangerous to interchange the signs of $u$ and $g$ halfway through a free-fall calculation?
**Hint:** Coordinate systems must remain fixed throughout a single problem.
**Solution:**
**Answer:** Changing sign conventions mid-problem invalidates the mathematical consistency of the kinematic equations, leading to incorrect signs for displacement and velocity.

## Card 17
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [graphs, displacement-time, parabola]
- **Source:** lesson notes ("Progressive Worked Examples - Example 2")

## Asset: assets/free-fall-45m.webp

**Front:** What is the geometric shape of the displacement-time ($y$-$t$) graph for a body moving under gravity?
**Hint:** Look at the quadratic equation $y = ut - \frac{1}{2}gt^2$.
**Solution:**
**Answer:** A parabola opening downward, where the vertex represents the maximum height.

## Card 18
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [hang-time, sports-physics, flight-time]
- **Source:** lesson notes ("Body Projected Vertically Upward")

**Front:** In sports physics, what is meant by the "hang time" of a basketball player or punted football, and how is it related to vertical motion?
**Hint:** It is the total time spent airborne.
**Solution:**
**Answer:** Hang time is the total time of flight ($T = \frac{2u}{g}$) from the moment the object or athlete leaves the ground until returning to the launch height.

## Card 19
- **Type:** application
- **Difficulty:** hard
- **Tags:** [successive-throws, interval, kinematics]
- **Source:** lesson notes ("Progressive Worked Examples - Example 1")

**Front:** A person throws balls into the air at regular intervals of $1\text{ second}$. What must be the initial speed $u$ so that when the next ball is thrown, the previous ball is at its maximum height? ($g = 10\text{ m/s}^2$)
**Hint:** The time interval between throws equals the time of ascent ($t_1 = 1\text{ s}$).
**Solution:**
**Answer:**
1. Time of ascent $t_1 = 1\text{ s}$.
2. Since $t_1 = \frac{u}{g}$, $1 = \frac{u}{10} \implies u = 10\text{ m/s}$.

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [practice-mcq, ratio, nth-second]
- **Source:** lesson notes ("Quick Check")

**Front:** A particle is thrown vertically upward with initial velocity $30\text{ m/s}$ ($g = 10\text{ m/s}^2$). What is the ratio of the distance covered in the $1\text{st}$ second to the distance covered in motion during the $3\text{rd}$ second?
**Hint:** Use $h_{n\text{th}} = u - \frac{g}{2}(2n - 1)$ for $n = 1$ and $n = 3$.
**Solution:**
**Answer:**
1. $1\text{st}$ second ($n=1$): $h_{1\text{st}} = 30 - 5(1) = 25\text{ m}$.
2. $3\text{rd}$ second ($n=3$): $h_{3\text{rd}} = 30 - 5(5) = 5\text{ m}$.
3. Ratio is $\frac{25}{5} = 5 : 1$.
