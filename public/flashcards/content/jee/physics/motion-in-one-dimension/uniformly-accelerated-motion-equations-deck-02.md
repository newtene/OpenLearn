---
deckId: "jee-physics-motion-in-one-dimension-uniformly-accelerated-motion-equations-deck-02"
lessonId: "jee-physics-motion-in-one-dimension-uniformly-accelerated-motion-equations"
title: "Uniformly Accelerated Motion Equations Deck 2"
subject: "Physics"
chapter: "Motion In One Dimension"
description: "Advanced applications, stopping distance, relative motion catching problems, and quiz question reviews."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** medium
- **Tags:** definitions, stopping-distance, reaction-time
- **Source:** Reaction Time and Stopping Distance

**Front:**
Define 'reaction time' and its role in vehicle stopping distance.

**Hint:**
It is the time interval between perceiving a hazard and initiating physical braking.

**Solution:**
**Answer:**
1. Reaction time ($t_r$) is the time delay taken by the central nervous system to process a stimulus and execute a physical response (e.g., hitting brakes).
2. During $t_r$, the vehicle travels at constant speed, adding a reaction distance ($u \cdot t_r$) to the overall stopping distance.

## Card 2
- **Type:** formula
- **Difficulty:** hard
- **Tags:** formula, stopping-distance, total-distance
- **Source:** Worked Examples / Example 3

**Front:**
Write the complete analytical formula for the total stopping distance $S_{\text{total}}$ of a car moving at speed $u$, with reaction time $t_r$, and constant braking deceleration $a$.

**Hint:**
Sum the reaction distance and the braking distance.

**Solution:**
**Answer:**
$$S_{\text{total}} = u \cdot t_r + \frac{u^2}{2a}$$, where $u \cdot t_r$ is the reaction distance and $\frac{u^2}{2a}$ is the braking distance.

## Card 3
- **Type:** application
- **Difficulty:** medium
- **Tags:** calculation, stopping-distance, reaction-time
- **Source:** Worked Examples / Example 3

**Front:**
A car moves at $72\text{ km/h}$. Reaction time is $0.5\text{ s}$, and braking deceleration is $4\text{ m/s}^2$. What is the total stopping distance?

**Hint:**
Convert $72\text{ km/h}$ to $\text{m/s}$ first ($20\text{ m/s}$), then compute reaction distance and braking distance.

**Solution:**
**Answer:**
1. $u = 72 \times \frac{5}{18} = 20\text{ m/s}$.
2. Reaction distance $s_1 = 20 \times 0.5 = 10\text{ m}$.
3. Braking distance $s_2 = \frac{20^2}{2 \times 4} = \frac{400}{8} = 50\text{ m}$.
4. Total distance $S = 10 + 50 = 60\text{ m}$.

## Card 4
- **Type:** application
- **Difficulty:** hard
- **Tags:** relative-motion, acceleration, bus-car
- **Source:** Worked Examples / Example 7 & Example 8

**Front:**
A car is at distance $d$ behind an accelerating truck that starts from rest with acceleration $a$. What is the condition on the car's constant speed $v$ to successfully catch the truck?

**Hint:**
Set up the displacement equation for both vehicles as a quadratic in time $t$ and demand real roots (discriminant $\ge 0$).

**Solution:**
**Answer:**
1. Car position: $x_{\text{car}}(t) = vt$. Truck position: $x_{\text{truck}}(t) = d + \frac{1}{2}at^2$.
2. Condition to meet: $\frac{1}{2}at^2 - vt + d = 0$.
3. For $t$ to be real, discriminant $\Delta = v^2 - 2ad \ge 0$, giving $v \ge \sqrt{2ad}$.

## Card 5
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** derivation, relative-motion, minimum-speed
- **Source:** Worked Examples / Example 8

**Front:**
Derive the minimum speed $v_{\min}$ required for a car to catch an accelerating truck starting from rest at distance $d$ with acceleration $a$.

**Hint:**
Use the vertex of the quadratic equation or set discriminant equal to zero.

**Solution:**
**Answer:**
1. Equation for meeting time: $\frac{1}{2}at^2 - vt + d = 0$.
2. Setting discriminant $b^2 - 4ac = 0$ gives $(-v)^2 - 4\left(\frac{1}{2}a\right)(d) = 0$.
3. $v^2 - 2ad = 0 \implies v_{\min} = \sqrt{2ad}$.

## Card 6
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** comparison, average-speed, average-velocity
- **Source:** Uniformly Accelerated Motion and the Three Equations

**Front:**
Is the average velocity of a uniformly accelerated particle over a time interval equal to the arithmetic mean of its initial and final velocities? Prove or explain.

**Hint:**
Check $v_{\text{avg}} = \frac{s}{t}$ using $s = ut + \frac{1}{2}at^2$.

**Solution:**
**Answer:**
1. Yes. Total displacement $s = ut + \frac{1}{2}at^2$.
2. Average velocity $v_{\text{avg}} = \frac{s}{t} = u + \frac{1}{2}at$.
3. Since final velocity $v = u + at$, we have $v_{\text{avg}} = \frac{u + (u + at)}{2} = \frac{u + v}{2}$.

## Card 7
- **Type:** trap
- **Difficulty:** hard
- **Tags:** traps, signs, vector-direction
- **Source:** Sign Convention for 1D Vectors

**Front:**
A student solves a kinematics problem where initial velocity is upward ($+15\text{ m/s}$) and acceleration due to gravity is downward ($-9.8\text{ m/s}^2$). Why is getting the sign convention wrong fatal to the calculation?

**Hint:**
Vector quantities in 1D rely entirely on consistent signs for direction.

**Solution:**
**Answer:**
1. Mixing up positive and negative signs for vector components means position, velocity, and acceleration are treated as acting in inconsistent directions.
2. This leads to incorrect quadratic roots for time and completely erroneous displacement calculations.

## Card 8
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** graphs, area-under-curve, velocity-time
- **Source:** Uniformly Accelerated Motion and the Three Equations

**Front:**
How do you obtain displacement $s$ from a velocity-time ($v-t$) graph for uniformly accelerated motion?

**Hint:**
Think of the geometric meaning of the integral of velocity with respect to time.

**Solution:**
**Answer:**
1. The displacement in a time interval $[t_1, t_2]$ is given by the **area under the $v-t$ graph** between $t_1$ and $t_2$.
2. For uniform acceleration, this area is a trapezoid equal to $\left(\frac{u + v}{2}\right)(t_2 - t_1)$.

## Card 9
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** quiz, mcq, total-distance
- **Source:** Quiz Question uam-3

**Front:**
A particle starts with $12\text{ m/s}$ and constant acceleration $-4\text{ m/s}^2$. What is the total distance travelled in $5\text{ s}$?
Options:
A) $10\text{ m}$
B) $18\text{ m}$
C) $26\text{ m}$
D) $36\text{ m}$

**Hint:**
Find turning point where $v = 0$ at $t = 3\text{ s}$, then sum forward and backward distances.

**Solution:**
**Answer:** **C**
1. Displacement at $t=5$: $s = 12(5) + \frac{1}{2}(-4)(5)^2 = 10\text{ m}$.
2. Turning point position at $v=0$: $x_{\text{turn}} = \frac{0 - 12^2}{2(-4)} = 18\text{ m}$.
3. Total distance = $|18 - 0| + |10 - 18| = 18 + 8 = 26\text{ m}$.

## Card 10
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** quiz, mcq, stopping-distance
- **Source:** Quiz Question uam-4

**Front:**
A car moves at $72\text{ km/h}$, reacts in $0.5\text{ s}$, and retards at $4\text{ m/s}^2$. Total stopping distance?
Options:
A) $40\text{ m}$
B) $50\text{ m}$
C) $60\text{ m}$
D) $70\text{ m}$

**Hint:**
Sum reaction distance ($10\text{ m}$) and braking distance ($50\text{ m}$).

**Solution:**
**Answer:** **C**
1. $u = 20\text{ m/s}$. Reaction distance = $20 \times 0.5 = 10\text{ m}$.
2. Braking distance = $\frac{20^2}{2 \times 4} = 50\text{ m}$.
3. Total distance = $10 + 50 = 60\text{ m}$.

## Card 11
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** quiz, mcq, midpoint-velocity
- **Source:** Quiz Question uam-5

**Front:**
Velocity at point $A$ is $6\text{ m/s}$, at $B$ is $8\text{ m/s}$ under constant acceleration. Velocity at mid-point of $AB$?
Options:
A) $7\text{ m/s}$
B) $5\sqrt{2}\text{ m/s}$
C) $10\text{ m/s}$
D) $4\sqrt{3}\text{ m/s}$

**Hint:**
Use $v_{\text{mid}} = \sqrt{\frac{u^2 + v^2}{2}}$.

**Solution:**
**Answer:** **B**
1. Formula: $v_{\text{mid}} = \sqrt{\frac{6^2 + 8^2}{2}}$.
2. $v_{\text{mid}} = \sqrt{\frac{36 + 64}{2}} = \sqrt{50} = 5\sqrt{2}\text{ m/s}$.

## Card 12
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** quiz, mcq, catching-truck
- **Source:** Quiz Question uam-6

**Front:**
Car at constant speed $v$ is $36\text{ m}$ behind a truck starting from rest with $a = 2\text{ m/s}^2$. Minimum speed $v$ to catch the truck?
Options:
A) $6\text{ m/s}$
B) $12\text{ m/s}$
C) $18\text{ m/s}$
D) $24\text{ m/s}$

**Hint:**
Apply $v = \sqrt{2ad}$.

**Solution:**
**Answer:** **B**
1. Condition: $v \ge \sqrt{2ad}$.
2. $v = \sqrt{2 \times 2 \times 36} = \sqrt{144} = 12\text{ m/s}$.

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** calculation, ratio, nth-second
- **Source:** Displacement in the $n$th Second

**Front:**
Find the ratio of distances travelled in consecutive seconds by a body starting from rest with constant acceleration $a$.

**Hint:**
Use $S_n = \frac{a}{2}(2n - 1)$ for successive integer values of $n$.

**Solution:**
**Answer:**
1. For $n=1, 2, 3, \dots$, distances are $\frac{a}{2}(1), \frac{a}{2}(3), \frac{a}{2}(5), \dots$.
2. The ratio of distances in consecutive seconds is $1 : 3 : 5 : 7 : \dots$ (Galileo's odd integers rule).

## Card 14
- **Type:** formula
- **Difficulty:** medium
- **Tags:** formula, time-symmetry, acceleration
- **Source:** Uniformly Accelerated Motion and the Three Equations

**Front:**
If a particle passes a fixed point with velocity $u$ and returns to the same point with velocity $-u$ under constant deceleration, what is the total time of flight?

**Hint:**
Use the first equation of motion with $v = -u$.

**Solution:**
**Answer:**
1. Using $v = u + at$ where final velocity is $-u$ and acceleration is $-a$:
2. $-u = u - at \implies at = 2u \implies t = \frac{2u}{a}$.

## Card 15
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** derivation, third-equation, calculus-algebra
- **Source:** Third Equation of Motion: Velocity–Displacement Relation

**Front:**
Derive the third equation of motion ($v^2 = u^2 + 2as$) by eliminating time $t$ from the first two equations.

**Hint:**
Express $t = \frac{v - u}{a}$ from $v = u + at$ and substitute into $s = ut + \frac{1}{2}at^2$.

**Solution:**
**Answer:**
1. From $v = u + at$, we get $t = \frac{v - u}{a}$.
2. Substitute into $s = ut + \frac{1}{2}at^2$:
$s = u\left(\frac{v-u}{a}\right) + \frac{1}{2}a\left(\frac{v-u}{a}\right)^2$.
3. Simplify: $as = u(v-u) + \frac{1}{2}(v^2 - 2uv + u^2) = uv - u^2 + \frac{1}{2}v^2 - uv + \frac{1}{2}u^2 = \frac{v^2 - u^2}{2}$.
4. Thus $v^2 = u^2 + 2as$.

## Card 16
- **Type:** definition
- **Difficulty:** easy
- **Tags:** definitions, kinematic-variables, symbols
- **Source:** Uniformly Accelerated Motion and the Three Equations

**Front:**
What do the symbols $u, v, a, s, t$ represent in standard kinematics equations?

**Hint:**
Name each kinematic quantity associated with straight-line motion.

**Solution:**
**Answer:**
1. $u$: Initial velocity at $t=0$.
2. $v$: Final velocity at time $t$.
3. $a$: Constant acceleration.
4. $s$: Displacement during time $t$.
5. $t$: Time interval.

## Card 17
- **Type:** application
- **Difficulty:** medium
- **Tags:** calculation, acceleration, kinematics
- **Source:** Worked Examples / Example 1

**Front:**
A train accelerates uniformly from $10\text{ m/s}$ to $30\text{ m/s}$ while covering a distance of $200\text{ m}$. What is its acceleration?

**Hint:**
Use the third equation of motion $v^2 = u^2 + 2as$.

**Solution:**
**Answer:**
1. Given $u = 10$, $v = 30$, $s = 200$.
2. $30^2 = 10^2 + 2a(200) \implies 900 = 100 + 400a$.
3. $400a = 800 \implies a = 2\text{ m/s}^2$.

## Card 18
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** comparison, uniform-velocity, uniformly-accelerated
- **Source:** Motion with Uniform Velocity ($a = 0$) & Uniformly Accelerated Motion

**Front:**
Compare the position-time relationship between uniform velocity motion ($a = 0$) and uniformly accelerated motion ($a \neq 0$).

**Hint:**
Look at the power of time $t$ in $x(t) = x_i + ut$ versus $x(t) = x_i + ut + \frac{1}{2}at^2$.

**Solution:**
**Answer:**
1. For $a = 0$, position varies **linearly** with time ($x \propto t$).
2. For constant $a \neq 0$, position varies **quadratically** with time ($x \propto t^2$), forming a parabolic curve on the $x-t$ graph.

## Card 19
- **Type:** trap
- **Difficulty:** hard
- **Tags:** traps, average-speed, reversing-motion
- **Source:** Common Mistakes and JEE Traps

**Front:**
Why is it incorrect to use $v_{\text{avg}} = \frac{u + v}{2}$ when the acceleration changes sign or magnitude halfway through a trip?

**Hint:**
The relation $v_{\text{avg}} = \frac{u+v}{2}$ assumes strictly constant acceleration throughout the entire time interval.

**Solution:**
**Answer:**
1. The formula $v_{\text{avg}} = \frac{u+v}{2}$ is valid **only** when acceleration $a$ is strictly constant throughout the interval.
2. If acceleration varies or changes abruptly, average velocity must be computed strictly as total displacement divided by total time ($\frac{\Delta x}{\Delta t}$).

## Card 20
- **Type:** formula
- **Difficulty:** easy
- **Tags:** formula, position-coordinate, kinematics
- **Source:** Motion with Uniform Velocity ($a = 0$)

**Front:**
Write the position coordinate equation $x(t)$ for a particle moving with uniform velocity $u$ starting from initial coordinate $x_i$ at $t = 0$.

**Hint:**
Position equals initial position plus velocity times time.

**Solution:**
**Answer:** $$x(t) = x_i + ut$$, where $x_i$ is the initial position at $t = 0$ and $u$ is the uniform velocity.

