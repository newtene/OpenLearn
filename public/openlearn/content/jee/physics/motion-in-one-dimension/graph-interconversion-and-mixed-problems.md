## Introduction

In kinematics, most introductory problems give you standard position-time ($x$-$t$), velocity-time ($v$-$t$), or acceleration-time ($a$-$t$) graphs. However, competitive exams like JEE frequently test whether you truly understand the calculus behind motion by giving you **non-standard graphs** such as velocity versus position ($v$-$x$) or squared velocity versus time ($v^2$-$t$) or by asking you to **convert one graph into another** (for example, turning a position-time graph into a distance-time graph).

Think of graph interconversion like translating a story from one language to another. A $x$-$t$ graph tells the story of *where* an object is, a $v$-$t$ graph tells the story of *how fast and which way* it is moving, and a distance-time graph tracks *how much ground it has covered* regardless of direction. Once you know the translation rules, any graph becomes easy to read.

**Prerequisites:** Before starting this lesson, you should be comfortable with:
- Basic differentiation ($\frac{dx}{dt} = v$ and $\frac{dv}{dt} = a$) and the chain rule
- Interpreting the slope of a tangent line ($\tan\theta$) on a graph
- The three equations of uniformly accelerated 1D motion, especially $v^2 = u^2 + 2as$

---

## Acceleration from Non-Standard Graphs

On a standard $v$-$t$ graph, acceleration is simply the slope $\frac{dv}{dt}$. When time $t$ is missing from the axes or when velocity is squared you cannot read acceleration directly as the slope. Instead, we connect the graph's slope to acceleration using the chain rule.

```mermaid
flowchart TD
    A["Given a non-standard graph"] --> B{"Which axes are plotted?"}
    B -->|"v vs x"| C["Slope = dv/dx = tan(theta)"]
    C --> D["Use chain rule: a = v * (dv/dx) = v * tan(theta)"]
    B -->|"v^2 vs t"| E["Slope = d(v^2)/dt = tan(theta)"]
    E --> F["Differentiate: d(v^2)/dt = 2v * (dv/dt) = 2va"]
    F --> G["Solve for a: a = tan(theta) / (2v)"]
```

### Acceleration from a Velocity-Position ($v$-$x$) Graph

**Intuition:** Acceleration measures how fast velocity changes with *time*, whereas a $v$-$x$ graph shows how velocity changes with *position*. If an object is moving faster (larger $v$), it covers each meter of $\Delta x$ in less time, so its velocity changes more rapidly per second. That is why acceleration equals the slope $\frac{dv}{dx}$ multiplied by the instantaneous velocity $v$.

**Derivation:** Starting from the definition of instantaneous acceleration, apply the chain rule by introducing $dx$:

$$
a = \frac{dv}{dt} = \frac{dv}{dx} \cdot \frac{dx}{dt}
$$

Wait let us write that without a dot symbol:

$$
a = \frac{dv}{dt} = \frac{dv}{dx} \times \frac{dx}{dt}
$$

Since $\frac{dx}{dt} = v$ and the slope of the $v$-$x$ graph at any point is $\frac{dv}{dx} = \tan\theta$, we obtain:

$$
a = v \frac{dv}{dx} = v \tan\theta
$$

### Example 1: Finding Acceleration from a $v$-$x$ Graph

**Idea / Strategy:** Read the velocity $v$ at the required position $x = 1\text{ m}$ directly from the graph, compute the slope $\tan\theta = \frac{dv}{dx}$ of the straight-line $v$-$x$ graph, and multiply them using $a = v \frac{dv}{dx}$.

Suppose a particle's $v$-$x$ graph is a straight line passing through $(x = 1\text{ m}, v = 5\text{ m/s})$ and $(x = 2\text{ m}, v = 10\text{ m/s})$. Find the acceleration of the particle at $x = 1\text{ m}$.

**Step 1: Find the slope of the $v$-$x$ graph.**
Using the two points on the line:

$$
\frac{dv}{dx} = \tan\theta = \frac{10 - 5}{2 - 1} = 5\text{ s}^{-1}
$$

**Step 2: Read the velocity at $x = 1\text{ m}$.**
From the graph, at $x = 1\text{ m}$, $v = 5\text{ m/s}$.

**Step 3: Calculate acceleration.**

$$
a = v \frac{dv}{dx} = 5 \times 5 = 25\text{ m/s}^2
$$

### Acceleration from a $v^2$-$t$ Graph

**Intuition:** When the vertical axis plots $v^2$ instead of $v$, the slope tells us how fast $v^2$ changes with time. By differentiating $v^2$ with respect to $t$, a factor of $2v$ appears naturally, linking the slope $\tan\theta$ directly to $2va$.

**Derivation:** The slope of a $v^2$-$t$ graph is $\frac{d(v^2)}{dt} = \tan\theta$. Applying the chain rule with respect to $v$:

$$
\frac{d(v^2)}{dt} = \frac{d(v^2)}{dv} \times \frac{dv}{dt} = 2v \times a
$$

Equating this to the slope $\tan\theta$:

$$
2va = \tan\theta \implies a = \frac{\tan\theta}{2v}
$$

### Example 2: Finding Acceleration from a $v^2$-$t$ Graph

**Idea / Strategy:** Compute the constant slope $\frac{d(v^2)}{dt} = \tan\theta$ of the straight-line $v^2$-$t$ graph, read $v^2$ at $t = 1\text{ s}$ to find $v$, and substitute into $2va = \tan\theta$.

A particle's $v^2$-$t$ graph is a straight line passing through $(t = 1\text{ s}, v^2 = 5\text{ m}^2/\text{s}^2)$ and $(t = 2\text{ s}, v^2 = 10\text{ m}^2/\text{s}^2)$. Find the acceleration at $t = 1\text{ s}$.

**Step 1: Find the slope of the $v^2$-$t$ graph.**

$$
\frac{d(v^2)}{dt} = \tan\theta = \frac{10 - 5}{2 - 1} = 5\text{ m}^2/\text{s}^3
$$

**Step 2: Find $v$ at $t = 1\text{ s}$.**
At $t = 1\text{ s}$, the graph gives $v^2 = 5\text{ m}^2/\text{s}^2$, so $v = \sqrt{5}\text{ m/s}$ (taking the positive speed).

**Step 3: Solve for $a$.**

$$
2va = \tan\theta \implies 2\sqrt{5}\,a = 5 \implies a = \frac{5}{2\sqrt{5}} = \frac{\sqrt{5}}{2}\text{ m/s}^2
$$

---

## Interconversion of Graphs ($x$-$t$, $v$-$t$, and $a$-$t$)

**Intuition:** Every motion graph is linked to the next by differentiation (taking the slope):
- The slope of the tangent to the $x$-$t$ graph gives the instantaneous velocity $v = \frac{dx}{dt}$.
- The slope of the tangent to the $v$-$t$ graph gives the instantaneous acceleration $a = \frac{dv}{dt}$.

![Stacked position-time, velocity-time, and acceleration-time graphs for uniformly accelerated motion](assets/uniform-acceleration.webp)
*Figure: Interconversion of motion graphs for uniform acceleration: a parabolic position-time curve corresponds to a linear velocity-time graph and a constant horizontal acceleration-time graph.*

Because of this derivative relationship, each polynomial shape steps down one degree when moving from $x$-$t$ to $v$-$t$ to $a$-$t$:
- A **parabolic** $x$-$t$ segment (degree 2) becomes a **slanted straight line** on the $v$-$t$ graph (degree 1) and a **constant horizontal line** on the $a$-$t$ graph (degree 0).
- A **slanted straight-line** $x$-$t$ segment (degree 1) becomes a **constant horizontal line** on the $v$-$t$ graph (degree 0) and **zero** on the $a$-$t$ graph.

### Example 3: Deriving $v$-$t$ and $a$-$t$ Graphs from $x = 4t^2$

**Idea / Strategy:** Differentiate the given position function $x(t)$ once to get the velocity equation $v(t)$ and a second time to get the acceleration equation $a(t)$, then identify the shape and slope of each graph.

![One-dimensional kinematics graphs comparing position, velocity, and acceleration versus time](assets/1d-kinematics-graphs.webp)
*Figure: Relationship between position, velocity, and acceleration as functions of time in 1D motion.*

The displacement-time graph of a particle moving along a straight line is a parabola given by $x = 4t^2$ (passing through the origin). Draw the corresponding velocity-time ($v$-$t$) and acceleration-time ($a$-$t$) graphs.

**Step 1: Derive the $v$-$t$ relation.**
Differentiate $x = 4t^2$ with respect to time $t$:

$$
v = \frac{dx}{dt} = \frac{d}{dt}(4t^2) = 8t
$$

This is a linear equation passing through the origin ($v = 0$ at $t = 0$). Therefore, the $v$-$t$ graph is a straight line starting at $(0, 0)$ with a constant positive slope $\tan\theta = 8$.

**Step 2: Derive the $a$-$t$ relation.**
Differentiate $v = 8t$ with respect to time $t$:

$$
a = \frac{dv}{dt} = \frac{d}{dt}(8t) = 8
$$

Since $a = 8$ is independent of $t$, the $a$-$t$ graph is a horizontal straight line parallel to the time axis at $a = 8$.

---

## Converting Position-Time and Velocity-Time Graphs to Scalar Graphs

Position ($x$) and velocity ($v$) are **vector-like (signed)** quantities in 1D they can increase, decrease, or become negative depending on direction. **Distance** and **speed**, on the other hand, are scalar quantities that track total path length and magnitude of velocity.

**Intuition:** Think of your car's odometer (distance) and speedometer (speed). Even if you shift into reverse and drive backward, your odometer keeps ticking *upward* (distance never decreases), and your speedometer still shows a positive reading (speed is never negative).

Three golden rules govern these conversions:

1. **Origin Rule:** Both distance-time and displacement-time graphs always start from the origin $(0, 0)$.
2. **Position-Time ($x$-$t$) to Distance-Time Graph:** Distance never decreases. Whenever the position $x$ starts decreasing on the $x$-$t$ graph, **take the mirror image** of that decreasing segment (reflecting its downward slope upward so the cumulative path length keeps increasing smoothly).
3. **Velocity-Time ($v$-$t$) to Speed-Time Graph:** Speed can decrease, but it can never be negative. Whenever velocity $v$ becomes negative (goes below the time axis), **take the mirror image** of that portion across the time axis (reflecting $-v$ to $+v$).

| Original Graph | Target Graph | Key Transformation Rule |
| :--- | :--- | :--- |
| Position-time ($x$-$t$) | Distance-time | Start at origin; take the mirror image of any segment where position decreases so distance never drops |
| Velocity-time ($v$-$t$) | Speed-time | Keep positive segments unchanged; take the mirror image across the $t$-axis wherever $v < 0$ |

---

## Miscellaneous 1D Motion Problems

Many 1D kinematics problems combine basic definitions (like average speed = total distance / total time) with uniform acceleration equations. Let us work through three classic problem types step by step.

### Example 4: Average Speed Over Unequal Distance Fractions

**Idea / Strategy:** When an object travels different fractions of a total distance $s$ at different speeds, do not average the speeds directly. Instead, express the time taken for each segment in terms of $s$ and apply $\text{Average speed} = \frac{\text{Total distance}}{\text{Total time}}$.

A particle covers $\frac{3}{4}$ of its total distance with speed $v_1$ and the remaining $\frac{1}{4}$ with speed $v_2$. Find the average speed of the particle.

**Step 1: Define total distance and segment times.**
Let the total distance be $s$.
- Time taken for the first $\frac{3}{4}s$ at speed $v_1$:

$$
t_1 = \frac{3s}{4v_1}
$$

- Time taken for the remaining $\frac{1}{4}s$ at speed $v_2$:

$$
t_2 = \frac{s}{4v_2}
$$

**Step 2: Compute average speed.**

$$
\langle v \rangle = \frac{\text{Total distance}}{\text{Total time}} = \frac{s}{\frac{3s}{4v_1} + \frac{s}{4v_2}} = \frac{1}{\frac{3}{4v_1} + \frac{1}{4v_2}}
$$

**Step 3: Simplify the complex fraction.**

$$
\langle v \rangle = \frac{1}{\frac{3v_2 + v_1}{4v_1 v_2}} = \frac{4v_1 v_2}{v_1 + 3v_2}
$$

### Example 5: Car, Bird, and Tree (Simultaneous Travel Time)

**Idea / Strategy:** Both the car and the bird move for the exact same time interval $t$ until the car reaches the tree. Find $t$ from the car's motion, then multiply by the bird's speed.

A car is moving with speed $60\text{ km/h}$ and a bird is moving with speed $90\text{ km/h}$ along the same direction toward a tree that is $240\text{ m}$ ahead of the car. Find the distance travelled by the bird till the time the car reaches the tree.

**Step 1: Find the time taken by the car to reach the tree.**
Convert $240\text{ m}$ to kilometers: $240\text{ m} = 0.24\text{ km}$.

$$
t = \frac{\text{Distance}}{\text{Speed of car}} = \frac{0.24\text{ km}}{60\text{ km/h}} = \frac{0.24}{60}\text{ hr}
$$

**Step 2: Find the distance travelled by the bird in time $t$.**

$$
\text{Distance}_{\text{bird}} = 90\text{ km/h} \times \frac{0.24}{60}\text{ hr} = \frac{3}{2} \times 0.24\text{ km} = 0.36\text{ km} = 360\text{ m}
$$

### Example 6: Speed of the Back Part of an Accelerating Train

**Idea / Strategy:** Every point on a rigid train shares the same uniform acceleration $a$. First use the front of the train's motion from rest over $50\text{ m}$ to find $a$, then apply $v^2 = u^2 + 2as$ over the additional $150\text{ m}$ length of the train for the back end to reach the worker.

A $150\text{ m}$ long train accelerates uniformly from rest. If the front of the train passes a railway worker $50\text{ m}$ away from the station at a speed of $25\text{ m/s}$, what will be the speed of the back part of the train as it passes the worker?

**Step 1: Find the uniform acceleration $a$ of the train.**
For the front of the train: $u = 0$, $s = 50\text{ m}$, and $v = 25\text{ m/s}$. Using $v^2 = u^2 + 2as$:

$$
25^2 = 0 + 2 \times a \times 50
$$

$$
625 = 100a \implies a = \frac{625}{100} = \frac{25}{4}\text{ m/s}^2
$$

**Step 2: Find the speed $v'$ of the back part as it passes the worker.**
When the front is at the worker, the back end is $l = 150\text{ m}$ behind the worker and is currently moving at $v = 25\text{ m/s}$ (since the whole train moves together). To reach the worker, the back end must travel $l = 150\text{ m}$ with acceleration $a = \frac{25}{4}\text{ m/s}^2$:

$$
(v')^2 = v^2 + 2al = 25^2 + 2 \times \frac{25}{4} \times 150
$$

$$
(v')^2 = 25^2 + 25 \times 75 = 25^2 + 3 \times 25^2 = 4 \times 25^2
$$

Taking the positive square root:

$$
v' = \sqrt{4 \times 25^2} = 2 \times 25 = 50\text{ m/s}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning/Units |
| :--- | :--- | :--- |
| Acceleration from $v$-$x$ graph | $a = v \frac{dv}{dx} = v \tan\theta$ | Instantaneous acceleration ($\text{m/s}^2$) from velocity $v$ and slope $\frac{dv}{dx}$ |
| Acceleration from $v^2$-$t$ graph | $2va = \frac{d(v^2)}{dt} = \tan\theta$ | Relates slope of $v^2$-$t$ graph ($\text{m}^2/\text{s}^3$) to velocity $v$ and acceleration $a$ |
| Velocity from $x$-$t$ graph | $v = \frac{dx}{dt} = \tan\theta$ | Slope of $x$-$t$ tangent ($\text{m/s}$) |
| Acceleration from $v$-$t$ graph | $a = \frac{dv}{dt} = \tan\theta$ | Slope of $v$-$t$ tangent ($\text{m/s}^2$) |
| Average speed ($\frac{3}{4}$ at $v_1$, $\frac{1}{4}$ at $v_2$) | $\langle v \rangle = \frac{4v_1 v_2}{v_1 + 3v_2}$ | Total distance divided by total time ($\text{m/s}$ or $\text{km/h}$) |
| Velocity-displacement relation | $v^2 = u^2 + 2as$ | Uniform acceleration equation linking speeds ($\text{m/s}$), $a$ ($\text{m/s}^2$), and $s$ ($\text{m}$) |

---

## Common Mistakes and JEE Traps

1. **Reading the slope of a $v$-$x$ graph directly as acceleration:**
   - **Wrong:** Thinking $a = \frac{dv}{dx} = \tan\theta$ on a $v$-$x$ graph.
   - **Right:** The slope is $\frac{dv}{dx}$, so you must multiply by the velocity $v$ at that point: $a = v\frac{dv}{dx}$.

2. **Forgetting the factor of $2v$ on a $v^2$-$t$ graph:**
   - **Wrong:** Setting $a = \frac{d(v^2)}{dt}$.
   - **Right:** Differentiating $v^2$ gives $2va = \frac{d(v^2)}{dt}$, so $a = \frac{\tan\theta}{2v}$.

3. **Taking the arithmetic mean for unequal-time distance fractions:**
   - **Wrong:** Averaging $\frac{3}{4}v_1 + \frac{1}{4}v_2$ when speeds are given over fractions of *distance*.
   - **Right:** Always compute total time $t_1 + t_2 = \frac{3s}{4v_1} + \frac{s}{4v_2}$ and divide total distance $s$ by total time to get $\frac{4v_1 v_2}{v_1 + 3v_2}$.

4. **Allowing distance to decrease or speed to go negative:**
   - **Wrong:** Copying a downward-sloping $x$-$t$ segment directly as a distance-time graph, or keeping $v < 0$ below the axis on a speed-time graph.
   - **Right:** Reflect decreasing $x$-$t$ segments upward so distance never decreases, and reflect negative $v$-$t$ segments across the time axis so speed stays non-negative.

---

## Quick Check (Try It Yourself)

**Question 1:** On a velocity-position ($v$-$x$) graph, the slope of the tangent at a point where $v = 4\text{ m/s}$ is $\frac{dv}{dx} = 3\text{ s}^{-1}$. What is the acceleration of the particle at that point?

<details>
<summary>Show Answer & Explanation</summary>

Using $a = v \frac{dv}{dx}$:

$$
a = 4\text{ m/s} \times 3\text{ s}^{-1} = 12\text{ m/s}^2
$$

</details>

**Question 2:** If a particle's position is given by $x = 3t^2$ (with $x$ in meters and $t$ in seconds), what are the expressions for its velocity $v(t)$ and acceleration $a(t)$?

<details>
<summary>Show Answer & Explanation</summary>

Differentiating $x = 3t^2$ with respect to $t$:

$$
v = \frac{dx}{dt} = 6t\text{ m/s}
$$

Differentiating $v = 6t$ with respect to $t$:

$$
a = \frac{dv}{dt} = 6\text{ m/s}^2
$$

The $v$-$t$ graph is a straight line through the origin with slope $6$, and the $a$-$t$ graph is a horizontal line at $a = 6\text{ m/s}^2$.

</details>

**Question 3:** A particle covers $\frac{3}{4}$ of its total distance at $40\text{ km/h}$ and the remaining $\frac{1}{4}$ at $20\text{ km/h}$. What is its average speed for the entire journey?

<details>
<summary>Show Answer & Explanation</summary>

Using $\langle v \rangle = \frac{4v_1 v_2}{v_1 + 3v_2}$ with $v_1 = 40\text{ km/h}$ and $v_2 = 20\text{ km/h}$:

$$
\langle v \rangle = \frac{4 \times 40 \times 20}{40 + 3(20)} = \frac{3200}{100} = 32\text{ km/h}
$$

</details>

