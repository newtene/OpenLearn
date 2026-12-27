## Introduction

Every time a car pulls away from a traffic light, a train brakes as it enters a station, or a ball falls toward the ground, the object's velocity is changing. Understanding how position, velocity, and time are connected during such motion is one of the central foundations of mechanics.

Think of riding a bicycle along a straight, flat road. If you pedal at a steady pace without speeding up or slowing down, your motion is **uniform**. The moment you start pedaling harder at a steady rate say, gaining $2\text{ m/s}$ of speed every second your motion becomes **uniformly accelerated**. With just a few algebraic equations, you can predict exactly where you will be, how fast you will be moving, and how far you will travel to stop.

Before diving in, you should be comfortable with:
- The basic definitions of **position**, **displacement**, **distance**, **velocity**, and **acceleration**.
- Solving basic linear and quadratic algebraic equations.

---

## Sign Convention for 1D Vectors

In straight-line (one-dimensional) motion, all vector quantities **position**, **displacement**, **velocity**, and **acceleration** act along the same straight line. Because they lie along a single line, each vector has only **one component** and **two possible directions**.

To keep track of directions without drawing arrows for every step:
1. Choose any one direction along the line of motion as **positive ($+$)**.
2. Treat the opposite direction as **negative ($-$)**.

Once you choose a sign convention for a problem, keep it fixed throughout the entire calculation. For instance, if you take motion to the right as positive, then a velocity of $+20\text{ m/s}$ means moving right, while an acceleration of $-5\text{ m/s}^2$ means the acceleration vector points to the left.

---

## Motion with Uniform Velocity ($a = 0$)

When an object moves along a straight line without changing its speed or direction, its acceleration is zero ($a = 0$). Suppose a particle starts from an initial position $x = x_i$ at time $t = 0$ and moves along the $x$-axis with a constant velocity $u$.

![Position, velocity, and acceleration versus time graphs for uniform velocity motion](assets/uniform-motion.webp)
*Figure: For uniform velocity motion (a = 0), position changes linearly with time while velocity stays constant and acceleration is zero.*

Because the velocity never changes, the particle covers equal displacements $ut$ in equal intervals of time $t$. Its position, velocity, and acceleration as functions of time are:

$$
x(t) = x_i + ut
$$

$$
v(t) = u
$$

$$
a(t) = 0
$$

Notice that when $x_i = 0$, the position equation simplifies to $x = ut$, which is the familiar relation $\text{displacement} = \text{velocity} \times \text{time}$.

---

## Uniformly Accelerated Motion and the Three Equations

If a particle moves with **constant acceleration** (both in magnitude and direction) during a time interval, its motion is called **uniformly accelerated motion** in that interval.

![Position, velocity, and acceleration versus time graphs for uniformly accelerated motion](assets/uniform-acceleration.webp)
*Figure: In uniformly accelerated motion, acceleration is constant, velocity increases linearly with time, and position follows a parabolic curve.*

Let us define the standard symbols used for uniformly accelerated motion along a straight line ($x$-axis) over a time interval $t$:

| Symbol | Meaning |
| :--- | :--- |
| $u$ | Initial velocity (at the beginning of the interval, $t = 0$) |
| $v$ | Final velocity (at the end of the interval, time $t$) |
| $a$ | Constant acceleration |
| $x_i$ | Initial position (coordinate at $t = 0$) |
| $x_f$ | Final position (coordinate at time $t$) |
| $s$ | Displacement during the interval ($s = x_f - x_i$) |
| $t$ | Time interval |

### Choosing the Right Equation of Motion

Each of the three equations of motion connects four of the five kinematic variables ($u, v, a, s, t$). Identifying which variable is neither given nor asked tells you which equation to pick immediately:

```mermaid
flowchart TD
    A["Identify given variables and target unknown among u, v, a, s, t"] --> B{"Is displacement (s) absent?"}
    B -- Yes --> C["Use First Equation: v = u + at"]
    B -- No --> D{"Is final velocity (v) absent?"}
    D -- Yes --> E["Use Second Equation: s = ut + 1/2 a t^2"]
    D -- No --> F{"Is time (t) absent?"}
    F -- Yes --> G["Use Third Equation: v^2 = u^2 + 2as"]
    F -- No --> H["Use Average Velocity Form: s = ((u + v) / 2) t"]
```

### First Equation of Motion: Velocity–Time Relation

Acceleration is the rate of change of velocity. Since the acceleration $a$ is constant, the average acceleration equals the constant acceleration:

$$
a = \frac{v - u}{t}
$$

Multiplying both sides by $t$ and rearranging for $v$ gives the **first equation of motion**:

$$
v = u + at
$$

This tells us that the final velocity is simply the initial velocity plus the total change in velocity ($at$) accumulated over time $t$.

### Second Equation of Motion: Displacement and Position

When velocity changes at a uniform rate from $u$ to $v$, the **average velocity** $v_{av}$ over the time interval is simply the arithmetic mean of the initial and final velocities:

![Velocity-time graph showing the rectangular and triangular areas used to derive the displacement equation](assets/displacement-v-t-graph.webp)
*Figure: The area under a linear velocity-time graph splits into a rectangle and a triangle, illustrating the terms ut and 1/2 a t^2 in the second equation of motion.*

$$
v_{av} = \frac{u + v}{2}
$$

Since displacement equals average velocity multiplied by time, $s = v_{av}t$:

$$
s = \left(\frac{u + v}{2}\right)t
$$

Now, substitute $v = u + at$ from the first equation into this expression:

$$
s = \left(\frac{u + (u + at)}{2}\right)t = \left(\frac{2u + at}{2}\right)t
$$

Simplifying gives the **second equation of motion**:

$$
s = ut + \frac{1}{2}at^2
$$

Using $s = x_f - x_i$, we can also write this directly in terms of position:

$$
x_f = x_i + ut + \frac{1}{2}at^2
$$

Alternatively, if we substitute $u = v - at$ into $s = \left(\frac{u + v}{2}\right)t$ instead, we obtain an equivalent form useful when the final velocity $v$ is known instead of $u$:

$$
s = vt - \frac{1}{2}at^2
$$

### Third Equation of Motion: Velocity–Displacement Relation

Often, a problem gives you velocities and displacement without mentioning time. We can eliminate $t$ by solving the first equation for time:

$$
t = \frac{v - u}{a}
$$

Substitute this expression for $t$ into $s = \left(\frac{u + v}{2}\right)t$:

$$
s = \left(\frac{v + u}{2}\right)\left(\frac{v - u}{a}\right) = \frac{v^2 - u^2}{2a}
$$

Multiplying both sides by $2a$ and rearranging gives the **third equation of motion**:

$$
v^2 = u^2 + 2as
$$

---

## Displacement in the $n$th Second

Sometimes we need to know how far a particle travels during a **specific one-second interval** for example, during the 5th second (between $t = 4\text{ s}$ and $t = 5\text{ s}$) rather than over the entire 5 seconds.

The displacement in the $n$th second, denoted $s_{nth}$, is the total displacement in $n$ seconds minus the total displacement in $(n - 1)$ seconds:

$$
s_{nth} = s_n - s_{n-1}
$$

Using $s = ut + \frac{1}{2}at^2$ for $t = n$ and $t = n - 1$:

$$
s_n = un + \frac{1}{2}an^2
$$

$$
s_{n-1} = u(n - 1) + \frac{1}{2}a(n - 1)^2
$$

Subtracting $s_{n-1}$ from $s_n$:

$$
s_{nth} = \left(un + \frac{1}{2}an^2\right) - \left(u(n - 1) + \frac{1}{2}a(n - 1)^2\right)
$$

Expand the terms carefully:

$$
s_{nth} = u\left[n - (n - 1)\right] + \frac{1}{2}a\left[n^2 - (n^2 - 2n + 1)\right]
$$

$$
s_{nth} = u(1) + \frac{1}{2}a(2n - 1)
$$

This gives the formula for displacement during the $n$th second:

$$
s_{nth} = u + \frac{a}{2}(2n - 1)
$$

---

## Retardation (Deceleration) vs. Negative Acceleration

How does acceleration affect an object's speed? It depends on the **relative direction** between velocity and acceleration:

- If acceleration is in the **same direction** as velocity, the speed of the particle **increases**.
- If acceleration is in the **opposite direction** to velocity, the speed **decreases** the particle slows down. This situation is called **retardation** or **deceleration**.

**Crucial distinction:** Retardation means **speed is decreasing**. It does **not** automatically mean negative acceleration.
- If a car moves in the positive direction ($v > 0$) and has negative acceleration ($a < 0$), velocity and acceleration point in opposite directions, so the car is retarding.
- If a car moves in the negative direction ($v < 0$) and has negative acceleration ($a < 0$), both point in the same direction, so the car is actually **speeding up** in the negative direction!
- Conversely, if $v < 0$ and $a > 0$, they point in opposite directions, so the car is **retarding** even though $a$ is positive.

---

## Reaction Time and Stopping Distance

When an unexpected event occurs such as a traffic light turning red a driver cannot hit the brakes instantaneously. **Reaction time** is the time a person takes to **observe, think, and act** when a situation demands immediate action.

During the reaction time $t_r$, the brakes have not yet been applied, so the vehicle continues moving at its initial uniform velocity $u$. The total distance covered before coming to rest (**stopping distance**) therefore splits into two parts:

1. **Reaction distance ($s_1$):** Uniform velocity motion during reaction time $t_r$:

$$
s_1 = u t_r
$$

2. **Braking distance ($s_2$):** Uniformly retarded motion from velocity $u$ to $v = 0$ under retardation $a$ (opposite to $u$):

$$
0 = u^2 - 2as_2 \implies s_2 = \frac{u^2}{2a}
$$

The total stopping distance is $s = s_1 + s_2$.

---

## Worked Examples

### Example 1: Velocity and Position at Different Times

A particle has an initial velocity of $20\text{ m/s}$ and an acceleration of $10\text{ m/s}^2$ in the same direction. Starting from $x = 0$ at $t = 0$, find its velocity and position at $t = 1\text{ s}$ and $t = 3\text{ s}$.

**Idea / Strategy:** Choose the direction of initial velocity as positive. Since acceleration is constant and in the same direction, both $u$ and $a$ are positive. Use $v = u + at$ for velocity and $s = \left(\frac{u+v}{2}\right)t$ for displacement.

**At $t = 1\text{ s}$ (interval $0$ to $1\text{ s}$):**
Here $u = +20\text{ m/s}$, $a = +10\text{ m/s}^2$, $t = 1\text{ s}$, and $x_i = 0$.

$$
v = u + at = 20 + 10 \times 1 = 30\text{ m/s}
$$

$$
s = \left(\frac{v + u}{2}\right)t = \left(\frac{30 + 20}{2}\right) \times 1 = 25\text{ m}
$$

Since $s = x_f - x_i$, we have $25 = x_f - 0 \implies x_f = 25\text{ m}$.

**At $t = 3\text{ s}$ (interval $0$ to $3\text{ s}$):**
Here $u = +20\text{ m/s}$, $a = +10\text{ m/s}^2$, $t = 3\text{ s}$, and $x_i = 0$.

$$
v = u + at = 20 + 10 \times 3 = 50\text{ m/s}
$$

$$
s = \left(\frac{v + u}{2}\right)t = \left(\frac{50 + 20}{2}\right) \times 3 = 35 \times 3 = 105\text{ m}
$$

Thus, $x_f = 105\text{ m}$.

---

### Example 2: Finding Distance Travelled in a Later Time Interval

A car starting from rest travels $10\text{ m}$ in the first second. Find the distance travelled from $t = 5\text{ s}$ to $t = 7\text{ s}$ if the car has constant acceleration.

**Idea / Strategy:** First use the $0$ to $1\text{ s}$ interval to find the constant acceleration $a$. Then find the car's velocity at $t = 5\text{ s}$, which acts as the initial velocity for the $5\text{ s}$ to $7\text{ s}$ interval.

**Step 1: Find acceleration ($0$ to $1\text{ s}$).**
Given $u = 0$, $s = 10\text{ m}$, $t = 1\text{ s}$:

$$
s = ut + \frac{1}{2}at^2
$$

$$
10 = 0 \times 1 + \frac{1}{2} \times a \times (1)^2 \implies 10 = \frac{a}{2} \implies a = 20\text{ m/s}^2
$$

**Step 2: Find velocity at $t = 5\text{ s}$ ($0$ to $5\text{ s}$).**
Given $u = 0$, $a = 20\text{ m/s}^2$, $t = 5\text{ s}$:

$$
v = u + at = 0 + 20 \times 5 = 100\text{ m/s}
$$

**Step 3: Find distance from $t = 5\text{ s}$ to $t = 7\text{ s}$.**
For this $2\text{ s}$ interval, the initial velocity is $u' = 100\text{ m/s}$, $a = 20\text{ m/s}^2$, and $t' = 2\text{ s}$:

$$
s = u't' + \frac{1}{2}a(t')^2 = 100 \times 2 + \frac{1}{2} \times 20 \times (2)^2 = 200 + 40 = 240\text{ m}
$$

---

### Example 3: Reaction Time and Stopping Distance

A car is moving at $54\text{ km/h}$. The driver sees a traffic signal changing from green to red and applies the brakes after a reaction time of $0.3\text{ s}$. If the retardation of the car is $3\text{ m/s}^2$, find the distance travelled by the car before it stops.

**Idea / Strategy:** Convert the speed from $\text{km/h}$ to $\text{m/s}$, then add the distance covered at constant speed during the reaction time to the braking distance covered under constant retardation.

**Step 1: Convert speed to SI units.**

$$
u = 54\text{ km/h} = 54 \times \frac{5}{18}\text{ m/s} = 15\text{ m/s}
$$

**Step 2: Distance during reaction time ($s_1$).**
During $t_r = 0.3\text{ s}$, the car moves at uniform velocity $15\text{ m/s}$:

$$
s_1 = 15 \times 0.3 = 4.5\text{ m}
$$

**Step 3: Braking distance ($s_2$).**
Taking the direction of motion as positive, $u = +15\text{ m/s}$, $v = 0$, and $a = -3\text{ m/s}^2$:

$$
v^2 = u^2 + 2as_2
$$

$$
0 = (15)^2 + 2(-3)s_2 \implies 6s_2 = 225 \implies s_2 = \frac{225}{6} = 37.5\text{ m}
$$

**Step 4: Total stopping distance.**

$$
s = s_1 + s_2 = 4.5 + 37.5 = 42\text{ m}
$$

---

### Example 4: Displacement vs. Distance When Motion Reverses

A particle starts with velocity $10\text{ m/s}$ and deceleration of $5\text{ m/s}^2$. Find the displacement and distance travelled in $6\text{ s}$.

**Idea / Strategy:** In the equations of motion, $s$ always represents **displacement**, not distance. When a particle slows down and reverses direction, you must find the turning point (where $v = 0$) and add the magnitudes of the forward and backward segments to get the total distance.

**Step 1: Find displacement in $6\text{ s}$.**
Taking the initial direction of motion as positive: $u = +10\text{ m/s}$, $a = -5\text{ m/s}^2$, $t = 6\text{ s}$.

$$
s = ut + \frac{1}{2}at^2 = 10(6) + \frac{1}{2}(-5)(6)^2 = 60 - 90 = -30\text{ m}
$$

**Step 2: Find the turning point ($v = 0$).**
Using $v^2 = u^2 + 2ax$ with $v = 0$, $u = 10\text{ m/s}$, $a = -5\text{ m/s}^2$:

$$
x = \frac{v^2 - u^2}{2a} = \frac{0^2 - 10^2}{2(-5)} = \frac{-100}{-10} = 10\text{ m}
$$

**Step 3: Calculate total distance.**
The particle moves from $x = 0$ to $x = +10\text{ m}$, turns around, and moves to $x = -30\text{ m}$:

$$
\text{Total distance} = |10 - 0| + |-30 - 10| = 10 + 40 = 50\text{ m}
$$

---

### Example 5: Multi-Part Braking Problem

Mr. Sharma brakes his car with constant acceleration from a velocity of $25\text{ m/s}$ to $15\text{ m/s}$ over a distance of $200\text{ m}$.
1. How much time elapses during this interval?
2. What is the acceleration?
3. If he continues braking with the same constant acceleration, how much longer would it take for him to stop, and how much additional distance would he cover?

**Idea / Strategy:** Select the direction of velocity as positive and $x_i = 0$ where braking begins. Use average velocity to find the time for the first interval, then find the constant acceleration, and finally calculate the total time and total distance to reach $v = 0$.

**Part 1: Time elapsed during the $200\text{ m}$ interval.**
Given $u_x = +25\text{ m/s}$, $v_x = +15\text{ m/s}$, and $\Delta x = 200\text{ m}$:

$$
v_{av,x} = \frac{1}{2}(u_x + v_x) = \frac{1}{2}(25 + 15) = 20\text{ m/s}
$$

Since $v_{av,x} = \frac{\Delta x}{\Delta t}$:

$$
t = \frac{\Delta x}{v_{av,x}} = \frac{200}{20} = 10\text{ s}
$$

**Part 2: Acceleration.**
Using $v_x = u_x + a_x t$:

$$
a_x = \frac{v_x - u_x}{t} = \frac{15 - 25}{10} = -1\text{ m/s}^2
$$

The negative sign confirms that the acceleration opposes the positive velocity as the brakes are applied.

**Part 3: Additional time and additional distance to stop.**
To go from $u_x = 25\text{ m/s}$ to $v_x = 0$ with $a_x = -1\text{ m/s}^2$:

$$
t_{\text{total}} = \frac{0 - 25}{-1} = 25\text{ s}
$$

Additional time after the first $10\text{ s}$ is $25 - 10 = 15\text{ s}$.

The total distance covered before stopping is:

$$
x_{\text{total}} = x_i + u_x t_{\text{total}} + \frac{1}{2}a_x t_{\text{total}}^2 = 0 + (25)(25) + \frac{1}{2}(-1)(25)^2 = 625 - 312.5 = 312.5\text{ m}
$$

Therefore, the additional distance covered is:

$$
\text{Additional distance} = 312.5 - 200 = 112.5\text{ m}
$$

---

### Example 6: Velocity at the Mid-Point of a Path

A particle moving rectilinearly with constant acceleration has an initial velocity of $10\text{ m/s}$. After some time, its velocity becomes $30\text{ m/s}$. Find the velocity of the particle at the mid-point of its path.

**Idea / Strategy:** Split the total distance $2x$ into two equal halves of length $x$. Apply $v^2 = u^2 + 2as$ to each half and eliminate the unknown $2ax$ term.

Let the velocity at the mid-point be $v$ and the constant acceleration be $a$.

For the first half (distance $x$):

$$
v^2 = 10^2 + 2ax \quad \text{...(1)}
$$

For the second half (distance $x$):

$$
30^2 = v^2 + 2ax \quad \text{...(2)}
$$

Subtracting equation (1) from equation (2) eliminates $2ax$:

$$
30^2 - v^2 = v^2 - 10^2
$$

$$
2v^2 = 30^2 + 10^2 = 900 + 100 = 1000
$$

$$
v^2 = 500 \implies v = 10\sqrt{5}\text{ m/s}
$$

---

### Example 7: Catching an Accelerating Bus

A man is standing $40\text{ m}$ behind a bus. The bus starts from rest with a constant acceleration of $1\text{ m/s}^2$, and at the same instant, the man starts moving with a constant speed of $9\text{ m/s}$. Find the time taken by the man to catch the bus.

**Idea / Strategy:** Place the origin $x = 0$ at the man's initial position, so the bus starts at $x_0 = 40\text{ m}$. Write position equations $x(t)$ for both and set them equal.

Let the man catch the bus after time $t$.

For the bus (uniformly accelerated from $x_0 = 40\text{ m}$, $u = 0$, $a = 1\text{ m/s}^2$):

$$
x_{\text{bus}} = x_0 + ut + \frac{1}{2}at^2 = 40 + 0(t) + \frac{1}{2}(1)t^2 = 40 + \frac{t^2}{2}
$$

For the man (uniform velocity $9\text{ m/s}$ from $x_0 = 0$):

$$
x_{\text{man}} = 9t
$$

Setting $x_{\text{bus}} = x_{\text{man}}$:

$$
40 + \frac{t^2}{2} = 9t \implies t^2 - 18t + 80 = 0
$$

Factoring the quadratic:

$$
(t - 8)(t - 10) = 0 \implies t = 8\text{ s} \text{ or } t = 10\text{ s}
$$

The man first catches the bus at $t = 8\text{ s}$. (If he kept running past it, the accelerating bus would overtake him again at $t = 10\text{ s}$.)

---

### Example 8: Minimum Speed to Catch an Accelerating Target

A police inspector in a jeep is chasing a pickpocket on a straight road. The jeep is moving at its maximum uniform speed $v$. When the jeep is at a distance $d$ behind, the pickpocket rides off on a waiting motorcycle starting from rest with constant acceleration $a$. Show that the pickpocket will be caught if $v \ge \sqrt{2ad}$.

**Idea / Strategy:** Set up the distances travelled by both vehicles up to the capture time $t$. This forms a quadratic equation in $t$; require that $t$ has a real, positive solution.

Suppose the pickpocket is caught at time $t$ after the motorcycle starts. During this interval, the motorcycle travels distance $s$:

$$
s = \frac{1}{2}at^2
$$

Since the jeep started a distance $d$ behind, the jeep travels distance $s + d$ at uniform speed $v$:

$$
s + d = vt
$$

Substitute $s = \frac{1}{2}at^2$ into the jeep's equation:

$$
\frac{1}{2}at^2 + d = vt \implies at^2 - 2vt + 2d = 0
$$

Solving for $t$ using the quadratic formula:

$$
t = \frac{2v \pm \sqrt{4v^2 - 8ad}}{2a} = \frac{v \pm \sqrt{v^2 - 2ad}}{a}
$$

For the pickpocket to be caught, $t$ must be real and positive. This is possible only if the expression inside the square root is non-negative:

$$
v^2 - 2ad \ge 0 \implies v^2 \ge 2ad \implies v \ge \sqrt{2ad}
$$

---

### Example 9: Minimum Time for a Start-and-Stop Journey

A car can travel at a maximum speed of $180\text{ km/h}$ and can have a maximum acceleration of $5\text{ m/s}^2$ and a maximum retardation of $3\text{ m/s}^2$. How fast can it start from rest and come to rest in travelling $300\text{ m}$?

**Idea / Strategy:** To minimize time, accelerate at the maximum rate $5\text{ m/s}^2$ for some distance $x$ up to peak speed $v_1$, then retard at the maximum rate $3\text{ m/s}^2$ over the remaining distance $300 - x$. Also verify that $v_1$ does not exceed the car's maximum speed limit.

First, convert the maximum speed:

$$
v_{\max} = 180\text{ km/h} = 50\text{ m/s}
$$

**Part I: Accelerating ($u = 0$, $a = 5\text{ m/s}^2$, distance $= x$).**
Using $v^2 = u^2 + 2as$:

$$
v_1^2 = 0 + 2(5)x = 10x \implies v_1 = \sqrt{10x}\text{ m/s}
$$

The time taken for this part is:

$$
t_1 = \frac{v_1 - 0}{5} = \frac{\sqrt{10x}}{5}\text{ s}
$$

**Part II: Retarding ($u = v_1 = \sqrt{10x}$, $v = 0$, $a = -3\text{ m/s}^2$, distance $= 300 - x$).**
Using $v^2 = u^2 + 2as$:

$$
0 = 10x + 2(300 - x)(-3)
$$

$$
10x = 6(300 - x) = 1800 - 6x \implies 16x = 1800 \implies x = 112.5\text{ m}
$$

Check the peak speed: $v_1 = \sqrt{10 \times 112.5} = \sqrt{1125} \approx 33.54\text{ m/s}$, which is well below $v_{\max} = 50\text{ m/s}$.

Now compute $t_1$ and $t_2$:

$$
t_1 = \frac{\sqrt{1125}}{5} = \sqrt{\frac{1125}{25}} = \sqrt{45} = 3\sqrt{5}\text{ s}
$$

$$
t_2 = \frac{0 - \sqrt{1125}}{-3} = \sqrt{\frac{1125}{9}} = \sqrt{125} = 5\sqrt{5}\text{ s}
$$

The minimum total time taken is:

$$
t_{\text{total}} = t_1 + t_2 = 3\sqrt{5} + 5\sqrt{5} = 8\sqrt{5}\text{ s}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Uniform velocity position | $x(t) = x_i + ut$ | Position at time $t$ when $a = 0$ ($\text{m}$) |
| First equation of motion | $v = u + at$ | Final velocity from initial velocity, acceleration, time ($\text{m/s}$) |
| Average velocity (constant $a$) | $v_{av} = \frac{u + v}{2}$ | Mean of initial and final velocities ($\text{m/s}$) |
| Second equation (average form) | $s = \left(\frac{u + v}{2}\right)t$ | Displacement from average velocity and time ($\text{m}$) |
| Second equation (standard) | $s = ut + \frac{1}{2}at^2$ | Displacement from $u$, $a$, and $t$ ($\text{m}$) |
| Second equation (using $v$) | $s = vt - \frac{1}{2}at^2$ | Displacement from $v$, $a$, and $t$ ($\text{m}$) |
| Position–time equation | $x_f = x_i + ut + \frac{1}{2}at^2$ | Final coordinate from initial coordinate ($\text{m}$) |
| Third equation of motion | $v^2 = u^2 + 2as$ | Relates velocity and displacement without $t$ ($\text{m}^2/\text{s}^2$) |
| Displacement in $n$th second | $s_{nth} = u + \frac{a}{2}(2n - 1)$ | Displacement during the $n$th one-second interval ($\text{m}$) |
| Stopping distance with reaction time | $s = u t_r + \frac{u^2}{2a}$ | Reaction distance plus braking distance ($\text{m}$) |

---

## Common Mistakes and JEE Traps

1. **Confusing distance with displacement in $s = ut + \frac{1}{2}at^2$:**
   - **Wrong:** Plugging $t = 6\text{ s}$ directly into $s = ut + \frac{1}{2}at^2$ and calling the result the total distance travelled.
   - **Right:** $s$ is always **displacement**. If the velocity changes sign (turns around) during the interval, find the turning point ($v = 0$) and sum the magnitudes of each segment separately.

2. **Assuming "retardation" always means $a < 0$:**
   - **Wrong:** Treating negative acceleration ($a < 0$) as synonymous with slowing down.
   - **Right:** Retardation means $a$ and $v$ have **opposite signs** (opposite directions). If both $v$ and $a$ are negative, the speed is actually increasing.

3. **Mixing units ($\text{km/h}$ vs. $\text{m/s}$):**
   - **Wrong:** Using $u = 54\text{ km/h}$ directly with $a = 3\text{ m/s}^2$ and $t = 0.3\text{ s}$.
   - **Right:** Always convert speeds to $\text{m/s}$ by multiplying $\text{km/h}$ by $\frac{5}{18}$ before using SI units for acceleration and time.

4. **Using $s_{nth} = u + \frac{a}{2}(2n - 1)$ for total displacement in $n$ seconds:**
   - **Wrong:** Using $s_{nth}$ when asked for the distance covered *in* $n$ seconds.
   - **Right:** $s_{nth}$ is only for the single $n$th second (between $t = n - 1$ and $t = n$). For the entire $n$-second interval, use $s_n = un + \frac{1}{2}an^2$.

---

## Quick Check (Try It Yourself)

**Question 1:** A particle starts with an initial velocity of $12\text{ m/s}$ and moves with a constant acceleration of $-4\text{ m/s}^2$. Find its displacement and the total distance travelled in $5\text{ s}$.

<details>
<summary>Show Answer & Explanation</summary>

Taking the initial velocity direction as positive, $u = +12\text{ m/s}$, $a = -4\text{ m/s}^2$, $t = 5\text{ s}$.

**Displacement:**

$$s = ut + \frac{1}{2}at^2 = 12(5) + \frac{1}{2}(-4)(5)^2 = 60 - 50 = 10\text{ m}$$

**Turning point ($v = 0$):**

$$x_{\text{turn}} = \frac{0^2 - 12^2}{2(-4)} = \frac{-144}{-8} = 18\text{ m}$$

**Total distance:** The particle moves from $0$ to $18\text{ m}$ and then back to $10\text{ m}$:

$$\text{Distance} = |18 - 0| + |10 - 18| = 18 + 8 = 26\text{ m}$$

</details>

**Question 2:** A car is moving at $72\text{ km/h}$. The driver sees an obstacle and applies the brakes after a reaction time of $0.5\text{ s}$. If the retardation produced by the brakes is $4\text{ m/s}^2$, find the total stopping distance.

<details>
<summary>Show Answer & Explanation</summary>

Convert speed to $\text{m/s}$:

$$u = 72 \times \frac{5}{18} = 20\text{ m/s}$$

**Reaction distance ($s_1$):**

$$s_1 = u t_r = 20 \times 0.5 = 10\text{ m}$$

**Braking distance ($s_2$):**

$$0 = u^2 - 2as_2 \implies s_2 = \frac{20^2}{2 \times 4} = \frac{400}{8} = 50\text{ m}$$

**Total stopping distance:**

$$s = s_1 + s_2 = 10 + 50 = 60\text{ m}$$

</details>

**Question 3:** A particle moving with constant acceleration has a velocity of $6\text{ m/s}$ at point $A$ and $8\text{ m/s}$ at point $B$. What is its velocity at the mid-point of $AB$?

<details>
<summary>Show Answer & Explanation</summary>

Let the distance $AB$ be $2x$, so each half has length $x$, and let $v$ be the mid-point velocity.

For the first half: $v^2 = 6^2 + 2ax$.

For the second half: $8^2 = v^2 + 2ax$.

Subtracting the two equations eliminates $2ax$:

$$8^2 - v^2 = v^2 - 6^2 \implies 2v^2 = 64 + 36 = 100 \implies v^2 = 50 \implies v = 5\sqrt{2}\text{ m/s}$$

</details>

