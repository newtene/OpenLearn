## Introduction

Imagine you are tracking a car on a highway trip. Looking at the odometer and a stopwatch at the start and end of the journey tells you the overall pace, while glancing at the speedometer at a single moment tells you how fast the car is moving right then. Pressing the gas pedal or the brakes changes that reading from one second to the next.

In kinematics, **speed**, **velocity**, and **acceleration** give us the exact mathematical tools to describe both the overall motion over a time interval and the exact state of motion at a single instant. Whether you are analyzing a runner on a track, a car braking at a traffic light, or a particle moving in three dimensions, these three quantities form the foundation of all motion analysis.

**Prerequisites:** Before starting, you should be comfortable with basic algebra, coordinate axes ($x$, $y$, $z$), the difference between **distance** (actual path length, always non-negative) and **displacement** (straight-line change in position, $\Delta \vec{r} = \vec{r}_2 - \vec{r}_1$), and basic derivatives ($\frac{dx}{dt}$ as the rate of change of $x$ with respect to $t$).

---

## Average Velocity

When a particle moves from one position to another over a finite time interval, we often want a single number (with a direction) that summarizes how fast and in what direction its position changed overall. Notice that it does not matter whether the particle sped up, slowed down, or even paused along the way only the net change in position and the total elapsed time matter.

![Position-time graph showing secant line and slope triangle for average velocity](assets/mean-velocity-xt-graph.webp)
*Figure: Average velocity between two positions is the slope of the secant line connecting them on a position-time graph.*

The **average velocity** of a moving particle over a time interval is defined as the **displacement** divided by the **elapsed time**:

$$
v_{av} = \frac{\text{Displacement}}{\text{Time interval}}
$$

For straight-line motion along the $x$-axis, if the particle is at position $x_i$ at time $t_i$ and reaches position $x_f$ at time $t_f$, its average velocity (also denoted $\bar{v}$ or $\langle v \rangle$) is:

$$
v_{av} = \bar{v} = \langle v \rangle = \frac{\Delta x}{\Delta t} = \frac{x_f - x_i}{t_f - t_i}
$$

- **SI unit:** $\text{m/s}$
- **Dimension:** $[LT^{-1}]$
- **Vector nature:** Average velocity is a vector quantity directed along the displacement. For 1D motion along a straight line, the directional aspect is handled simply by the $+$ or $-$ sign of $v_{av}$.

### Graphical Meaning on an $x\text{-}t$ Graph

If you plot position $x$ against time $t$, the particle's motion traces a curve passing through $P(t_i, x_i)$ and $Q(t_f, x_f)$. The ratio $\frac{x_f - x_i}{t_f - t_i}$ is the **slope of the chord (secant line)** joining $P$ and $Q$ on the $x\text{-}t$ graph.

### Equal-Time-Interval Average Velocity

Suppose a person travels along a straight line with uniform velocity $v_1$ for half the total time ($t/2$) and with uniform velocity $v_2$ for the next equal time ($t/2$). To find the average velocity over the full interval $t$, we first find the displacement in each half:

$$
S_1 = v_1 \left(\frac{t}{2}\right), \qquad S_2 = v_2 \left(\frac{t}{2}\right)
$$

Now divide the total displacement by the total time $t$:

$$
v_{av} = \frac{S_1 + S_2}{t} = \frac{v_1 \frac{t}{2} + v_2 \frac{t}{2}}{t} = \frac{v_1 + v_2}{2}
$$

So for equal time intervals, the average velocity is the **arithmetic mean** of the two velocities.

---

## Average Speed vs. Average Velocity

If you run once around a circular track and return to your starting point, your net displacement is zero, so your average velocity is zero even though you were running the whole time! To capture how fast an object travels along its **actual path**, we use average speed.

![Diagram comparing curved path distance and straight-line displacement vector](content/jee/physics/mathematics-in-physics/assets/distance-vs-displacement.webp)
*Figure: Distance follows the actual curved path, while displacement is the straight-line vector from start to finish.*

**Average speed** is defined as the total path length (distance travelled) divided by the total time interval:

$$
v_{\text{avg}} = \frac{\text{Total distance travelled}}{\text{Total time interval}}
$$

- **SI unit:** $\text{m/s}$
- **Dimension:** $[LT^{-1}]$
- **Scalar nature:** Average speed is always positive (or zero if at rest), unlike average velocity, which can be positive, negative, or zero.

Because the total distance travelled along any path is always greater than or equal to the magnitude of the straight-line displacement between the endpoints, we always have:

$$
v_{\text{avg}} \ge |v_{av}|
$$

Equality ($v_{\text{avg}} = |v_{av}|$) holds only when the particle moves along a straight line in the **same direction** without turning back.

### Equal-Distance-Interval Average Speed

What if a particle travels half of the total distance ($s$) with speed $v_1$ and the next half ($s$) with speed $v_2$ along a straight line? Here the times are different: $t_1 = \frac{s}{v_1}$ and $t_2 = \frac{s}{v_2}$. Therefore:

$$
v_{\text{avg}} = \frac{2s}{\frac{s}{v_1} + \frac{s}{v_2}} = \frac{2v_1 v_2}{v_1 + v_2}
$$

For equal distances, average speed is the **harmonic mean** of $v_1$ and $v_2$, not the arithmetic mean.

---

## Instantaneous Velocity

Average velocity tells us about a finite time interval, but what if we want to know the velocity at one exact instant $t$? On the $x\text{-}t$ graph, imagine keeping point $P(t_i, x_i)$ fixed and sliding point $Q(t_f, x_f)$ closer and closer to $P$. As the time interval $\Delta t$ shrinks toward zero ($\Delta t \to 0$), the secant chord $PQ$ rotates until it becomes the **tangent line** to the curve at $P$.

![Position-time graph showing secant lines approaching the tangent line as time interval shrinks](assets/instantaneous-velocity-tangent.webp)
*Figure: As the time interval shrinks toward zero, the secant chord approaches the tangent line whose slope is the instantaneous velocity.*

The **instantaneous velocity** at time $t$ is the limiting value of the average velocity as $\Delta t \to 0$, which is the derivative of position $x$ with respect to time $t$:

$$
v_{inst} = \lim_{\Delta t \to 0} \frac{\Delta x}{\Delta t} = \frac{dx}{dt}
$$

Key properties of instantaneous velocity:

- **Tangential direction:** Instantaneous velocity is always **tangential to the path** of the particle at that point.
- **Relation to instantaneous speed:** The magnitude of instantaneous velocity equals the instantaneous speed: $|v_{inst}| = \text{instantaneous speed}$.
- **Reading signs from an $x\text{-}t$ graph:** Because $v_{inst}$ is the slope of the tangent to the $x\text{-}t$ curve, $v > 0$ where the curve slopes upward, $v < 0$ where the curve slopes downward, and $v = 0$ at a **turning point** (peak or valley) where the tangent is horizontal.

---

## Average Acceleration

Velocity itself rarely stays constant objects speed up, slow down, or change direction. **Acceleration** measures how rapidly velocity changes.

For a finite time interval $\Delta t = t_f - t_i$, the **average acceleration** is the change in velocity divided by the time interval:

$$
a_{av} = \frac{\Delta \vec{v}}{\Delta t} = \frac{\vec{v}_f - \vec{v}_i}{t_f - t_i}
$$

- **SI unit:** $\text{m/s}^2$
- **Dimension:** $[LT^{-2}]$
- **Vector nature:** Average acceleration is a vector in the same direction as the change in velocity $\Delta \vec{v}$. For 1D straight-line motion, substitute $v_f$ and $v_i$ with their proper $+$ or $-$ signs:

$$
a_{av} = \frac{v_f - v_i}{t_f - t_i}
$$

---

## Instantaneous Acceleration

Just as we shrank $\Delta t \to 0$ to go from average velocity to instantaneous velocity, shrinking $\Delta t \to 0$ in the definition of average acceleration gives the **instantaneous acceleration** (usually simply called "acceleration"):

![Stacked position-time, velocity-time, and acceleration-time graphs for uniformly accelerated motion](assets/uniform-acceleration.webp)
*Figure: Position, velocity, and acceleration vs. time graphs for uniformly accelerated motion, showing how slopes connect each quantity.*

$$
a = \lim_{\Delta t \to 0} \frac{\Delta v}{\Delta t} = \frac{dv}{dt}
$$

Since $v = \frac{dx}{dt}$, acceleration is also the **second-order derivative** of position with respect to time:

$$
a = \frac{d}{dt}\left(\frac{dx}{dt}\right) = \frac{d^2 x}{dt^2}
$$

### The Chain-Rule Form ($a = v \frac{dv}{dx}$)

Sometimes velocity is given as a function of position $x$ rather than time $t$. Using the chain rule, we can rewrite $\frac{dv}{dt}$ without needing $t$:

$$
a = \frac{dv}{dt} = \frac{dv}{dx} \frac{dx}{dt} = v \frac{dv}{dx}
$$

### Graphical Meaning on a $v\text{-}t$ Graph

On a velocity-time ($v\text{-}t$) graph, the instantaneous acceleration $a = \frac{dv}{dt}$ is the **slope of the tangent** to the $v\text{-}t$ curve:
- $a > 0$ when the $v\text{-}t$ curve slopes upward.
- $a < 0$ when the $v\text{-}t$ curve slopes downward.
- $a = 0$ at any local maximum or minimum of the $v\text{-}t$ curve (horizontal tangent).

---

## Worked Examples

### Example 1: Comparing Average Speed and Average Velocity on Different Paths

Ram and Shyam both travel from point $P$ to point $Q$, which are separated by a straight-line distance of $100\text{ m}$. Ram takes path 1 (the straight line from $P$ to $Q$) in $4\text{ s}$. Shyam takes path 2 (a semicircle with $PQ$ as its diameter) in $5\text{ s}$. Find the average speed and average velocity of both Ram and Shyam.

**Idea / Strategy:** Average speed depends on the actual path length (distance), whereas average velocity depends only on the straight-line displacement from $P$ to $Q$.

**Step 1: Find distance and displacement for Ram.**
- Distance travelled by Ram $= 100\text{ m}$.
- Displacement of Ram $= 100\text{ m}$ (from $P$ to $Q$).

**Step 2: Compute Ram's average speed and average velocity.**

$$
v_{\text{avg, Ram}} = \frac{100\text{ m}}{4\text{ s}} = 25\text{ m/s}
$$

$$
v_{av\text{, Ram}} = \frac{100\text{ m}}{4\text{ s}} = 25\text{ m/s} \text{ (from } P \text{ to } Q\text{)}
$$

**Step 3: Find distance and displacement for Shyam.**
- Since $PQ = 100\text{ m}$ is the diameter, the radius of the semicircle is $R = 50\text{ m}$.
- Distance travelled by Shyam $= \pi R = \pi(50\text{ m}) = 50\pi\text{ m}$.
- Displacement of Shyam $= 100\text{ m}$ (from $P$ to $Q$).

**Step 4: Compute Shyam's average speed and average velocity.**

$$
v_{\text{avg, Shyam}} = \frac{50\pi\text{ m}}{5\text{ s}} = 10\pi\text{ m/s}
$$

$$
v_{av\text{, Shyam}} = \frac{100\text{ m}}{5\text{ s}} = 20\text{ m/s} \text{ (from } P \text{ to } Q\text{)}
$$

Notice that for Ram (straight-line motion in one direction), average speed equals the magnitude of average velocity ($25\text{ m/s}$). For Shyam (curved path), $10\pi\text{ m/s} > 20\text{ m/s}$, confirming $v_{\text{avg}} \ge |v_{av}|$.

---

### Example 2: Matching Average and Instantaneous Velocity Directions on a Path

A particle starts from point $A$ (at $y = 4\text{ m}$) and travels along a smooth curve in the $x\text{-}y$ plane. Find approximately the position $B$ on the curve such that the average velocity between $A$ and $B$ has the same direction as the instantaneous velocity at $B$.

**Idea / Strategy:** The direction of average velocity between $A$ and $B$ is the direction of the straight-line displacement vector $\vec{AB}$. The direction of instantaneous velocity at $B$ is along the tangent to the path at $B$. For these two directions to match, the straight line $AB$ must itself be tangent to the curve at $B$.

**Step 1: Visualize the chord and tangent.**
Draw a straight line starting from $A$ that just grazes (is tangent to) the curve at a point $B$ further along the path.

**Step 2: Read the coordinates of $B$.**
On the given trajectory curve starting at $y = 4\text{ m}$, the line $AB$ is tangent to the curve at:

$$
B = (x = 5\text{ m},\; y = 3\text{ m})
$$

At $B(5\text{ m}, 3\text{ m})$, the displacement line $AB$ and the tangent at $B$ coincide, so the average velocity from $A$ to $B$ and the instantaneous velocity at $B$ point in the exact same direction.

---

### Example 3: Piecewise $x\text{-}t$ Graph Calculations

A particle moves along the $x$-axis with a piecewise-linear $x\text{-}t$ graph connecting the points $(t, x)$: $(0\text{ s}, 0\text{ m}) \to (5\text{ s}, 20\text{ m}) \to (10\text{ s}, 0\text{ m}) \to (15\text{ s}, -20\text{ m}) \to (20\text{ s}, 0\text{ m})$. Find:
1. Instantaneous velocity at $t = 1\text{ s}, 2\text{ s}, 6\text{ s}, 11\text{ s},$ and $16\text{ s}$.
2. Average velocity from $t = 0\text{ s}$ to $t = 15\text{ s}$.
3. Average velocity from $t = 5\text{ s}$ to $t = 15\text{ s}$.
4. Average speed from $t = 0\text{ s}$ to $t = 15\text{ s}$.
5. Average acceleration from $t = 2\text{ s}$ to $t = 6\text{ s}$.
6. Average velocity from $t = 6\text{ s}$ to $t = 16\text{ s}$.

**Idea / Strategy:** On a piecewise-linear $x\text{-}t$ graph, the instantaneous velocity on each straight segment equals the constant slope of that segment. Average velocity uses endpoints $(x_f - x_i)/(t_f - t_i)$, average speed uses total path length, and average acceleration uses $(v_f - v_i)/(t_f - t_i)$.

**Step 1: Find instantaneous velocities from segment slopes.**
- For $0 < t < 5\text{ s}$: slope $= \frac{20 - 0}{5 - 0} = 4\text{ m/s}$, so $v_1 = 4\text{ m/s}$ and $v_2 = 4\text{ m/s}$.
- For $5 < t < 15\text{ s}$: slope $= \frac{-20 - 20}{15 - 5} = \frac{-40}{10} = -4\text{ m/s}$, so $v_6 = -4\text{ m/s}$ and $v_{11} = -4\text{ m/s}$.
- For $15 < t < 20\text{ s}$: slope $= \frac{0 - (-20)}{20 - 15} = \frac{20}{5} = 4\text{ m/s}$, so $v_{16} = 4\text{ m/s}$.

**Step 2: Average velocity from $t = 0\text{ s}$ to $t = 15\text{ s}$.**

$$
\langle v \rangle = \frac{x_{15} - x_0}{15 - 0} = \frac{-20 - 0}{15} = -\frac{4}{3}\text{ m/s}
$$

**Step 3: Average velocity from $t = 5\text{ s}$ to $t = 15\text{ s}$.**

$$
\langle v \rangle = \frac{x_{15} - x_5}{15 - 5} = \frac{-20 - 20}{10} = -4\text{ m/s}
$$

**Step 4: Average speed from $t = 0\text{ s}$ to $t = 15\text{ s}$.**
From $0$ to $5\text{ s}$, the particle moves from $0$ to $+20\text{ m}$ (distance $= 20\text{ m}$). From $5$ to $15\text{ s}$, it moves from $+20\text{ m}$ to $-20\text{ m}$ (distance $= 40\text{ m}$). Total distance $= 20 + 40 = 60\text{ m}$.

$$
v_{\text{avg}} = \frac{60\text{ m}}{15\text{ s}} = 4\text{ m/s}
$$

**Step 5: Average acceleration from $t = 2\text{ s}$ to $t = 6\text{ s}$.**
From Step 1, $v_2 = 4\text{ m/s}$ and $v_6 = -4\text{ m/s}$.

$$
a_{av} = \frac{v_6 - v_2}{6 - 2} = \frac{-4 - 4}{4} = -2\text{ m/s}^2
$$

**Step 6: Average velocity from $t = 6\text{ s}$ to $t = 16\text{ s}$.**
Using similar triangles on the segment from $t = 5\text{ s}$ to $t = 10\text{ s}$ (where $x$ drops from $20\text{ m}$ to $0\text{ m}$ in $5\text{ s}$), at $t = 6\text{ s}$ (which is $4\text{ s}$ before $t = 10\text{ s}$):

$$
\frac{20}{5} = \frac{x_6}{4} \implies x_6 = 16\text{ m}
$$

Similarly, on the segment from $t = 15\text{ s}$ to $t = 20\text{ s}$, at $t = 16\text{ s}$ (which is $4\text{ s}$ before $t = 20\text{ s}$):

$$
x_{16} = -16\text{ m}
$$

Therefore, from $t = 6\text{ s}$ to $t = 16\text{ s}$:

$$
\langle v \rangle = \frac{x_{16} - x_6}{16 - 6} = \frac{-16 - 16}{10} = \frac{-32}{10} = -3.2\text{ m/s}
$$

---

### Example 4: Velocity and Acceleration from a 3D Position Vector

The position of a particle as a function of time $t$ is given by:

$$
\vec{r}(t) = t^2\hat{i} + 2t\hat{j} + (\sin t)\hat{k}
$$

Find the velocity $\vec{v}(t)$ and acceleration $\vec{a}(t)$ as functions of time.

**Idea / Strategy:** Differentiate the position vector $\vec{r}(t)$ component by component with respect to time $t$ to obtain $\vec{v}(t)$, then differentiate $\vec{v}(t)$ component by component to obtain $\vec{a}(t)$.

**Step 1: Differentiate $\vec{r}(t)$ to find $\vec{v}(t)$.**

$$
\vec{v}(t) = \frac{d\vec{r}}{dt} = \frac{d}{dt}(t^2)\hat{i} + \frac{d}{dt}(2t)\hat{j} + \frac{d}{dt}(\sin t)\hat{k}
$$

$$
\vec{v}(t) = 2t\hat{i} + 2\hat{j} + (\cos t)\hat{k}
$$

**Step 2: Differentiate $\vec{v}(t)$ to find $\vec{a}(t)$.**

$$
\vec{a}(t) = \frac{d\vec{v}}{dt} = \frac{d}{dt}(2t)\hat{i} + \frac{d}{dt}(2)\hat{j} + \frac{d}{dt}(\cos t)\hat{k}
$$

$$
\vec{a}(t) = 2\hat{i} - (\sin t)\hat{k}
$$

---

### Example 5: Turning Point   Distance vs. Displacement

The position of a particle moving along the $x$-axis is given by $x = 8t - t^2$ (with $x$ in meters and $t$ in seconds). Find the displacement and the total distance travelled from $t = 0\text{ s}$ to $t = 5\text{ s}$.

**Idea / Strategy:** Displacement depends only on the initial and final positions ($x_5 - x_0$). Distance, however, requires checking whether the particle reverses direction (a turning point where $v = 0$) inside the interval $[1]\text{ s}$. If it does, we split the path at the turning point and add the absolute distances of each leg.

**Step 1: Calculate the displacement.**
At $t = 0\text{ s}$, $x_0 = 8(0) - 0^2 = 0\text{ m}$.
At $t = 5\text{ s}$, $x_5 = 8(5) - 5^2 = 40 - 25 = 15\text{ m}$.

$$
s = x_5 - x_0 = 15 - 0 = 15\text{ m}
$$

**Step 2: Find the turning point by setting $v = 0$.**

$$
v = \frac{dx}{dt} = 8 - 2t = 2(4 - t)
$$

Setting $v = 0$ gives $t = 4\text{ s}$. Since $t = 4\text{ s}$ lies between $0\text{ s}$ and $5\text{ s}$, the particle reverses direction at $t = 4\text{ s}$.

**Step 3: Find the position at the turning point and compute total distance.**
At $t = 4\text{ s}$:

$$
x_4 = 8(4) - 4^2 = 32 - 16 = 16\text{ m}
$$

The particle moves forward from $x_0 = 0\text{ m}$ to $x_4 = 16\text{ m}$, and then backward from $x_4 = 16\text{ m}$ to $x_5 = 15\text{ m}$:

$$
\text{Distance} = |x_4 - x_0| + |x_5 - x_4| = |16 - 0| + |15 - 16| = 16 + 1 = 17\text{ m}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Average velocity | $v_{av} = \frac{\Delta x}{\Delta t} = \frac{x_f - x_i}{t_f - t_i}$ | Net displacement over time; vector; $\text{m/s}$, $[LT^{-1}]$ |
| Average speed | $v_{\text{avg}} = \frac{\text{Total distance}}{\text{Total time}}$ | Path length over time; scalar $\ge |v_{av}|$; $\text{m/s}$, $[LT^{-1}]$ |
| Equal-time avg. velocity | $v_{av} = \frac{v_1 + v_2}{2}$ | Uniform velocities $v_1, v_2$ for equal times $t/2$ |
| Equal-distance avg. speed | $v_{\text{avg}} = \frac{2v_1 v_2}{v_1 + v_2}$ | Speeds $v_1, v_2$ for equal distances $s$ |
| Instantaneous velocity | $v_{inst} = \lim_{\Delta t \to 0} \frac{\Delta x}{\Delta t} = \frac{dx}{dt}$ | Slope of tangent to $x\text{-}t$ graph; tangential to path; $\text{m/s}$ |
| Average acceleration | $a_{av} = \frac{\Delta v}{\Delta t} = \frac{v_f - v_i}{t_f - t_i}$ | Change in velocity over time; vector; $\text{m/s}^2$, $[LT^{-2}]$ |
| Instantaneous acceleration | $a = \frac{dv}{dt} = \frac{d^2 x}{dt^2} = v\frac{dv}{dx}$ | Slope of tangent to $v\text{-}t$ graph; $\text{m/s}^2$, $[LT^{-2}]$ |

---

## Common Mistakes and JEE Traps

1. **Confusing distance with displacement when finding average speed:**
   - **Wrong:** Computing $x_f - x_i$ and dividing by $\Delta t$ when asked for average speed.
   - **Right:** Always check if velocity changes sign ($v = 0$ turning point) inside the interval. If it does, sum $|x_{\text{turn}} - x_i| + |x_f - x_{\text{turn}}|$ to get total distance before dividing by $\Delta t$.

2. **Using $\frac{v_1 + v_2}{2}$ for equal distances instead of equal times:**
   - **Wrong:** Assuming the average speed for two equal halves of a journey at $v_1$ and $v_2$ is $\frac{v_1 + v_2}{2}$.
   - **Right:** Use $\frac{v_1 + v_2}{2}$ only for **equal time intervals**. For **equal distances**, use the harmonic mean $\frac{2v_1 v_2}{v_1 + v_2}$.

3. **Dropping signs in 1D average acceleration:**
   - **Wrong:** Writing $a_{av} = \frac{4 - 4}{4} = 0$ when velocity reverses from $+4\text{ m/s}$ to $-4\text{ m/s}$.
   - **Right:** Velocity is a vector; substitute $v_f$ and $v_i$ with their signs: $a_{av} = \frac{-4 - (+4)}{4} = -2\text{ m/s}^2$.

---

## Quick Check (Try It Yourself)

1. A particle moves along the $x$-axis according to $x = \frac{t^3}{3} - \frac{3}{2}t^2 + 2t + 5$ (in SI units). Find its velocity when its acceleration is zero.

<details>
<summary>Show Answer & Explanation</summary>

Differentiate $x(t)$ once to get velocity and again to get acceleration:

$$v = \frac{dx}{dt} = t^2 - 3t + 2$$

$$a = \frac{dv}{dt} = 2t - 3$$

Set $a = 0$: $2t - 3 = 0 \implies t = \frac{3}{2}\text{ s}$. Substitute $t = \frac{3}{2}\text{ s}$ into $v(t)$:

$$v = \left(\frac{3}{2}\right)^2 - 3\left(\frac{3}{2}\right) + 2 = \frac{9}{4} - \frac{9}{2} + 2 = \frac{9 - 18 + 8}{4} = -\frac{1}{4}\text{ m/s}$$

</details>

2. A particle has a velocity-position ($v\text{-}x$) graph that is a straight line with slope $\frac{dv}{dx} = 5\text{ s}^{-1}$, and at $x = 1\text{ m}$ its velocity is $v = 5\text{ m/s}$. What is its acceleration at $x = 1\text{ m}$?

<details>
<summary>Show Answer & Explanation</summary>

Use the chain-rule form $a = v \frac{dv}{dx}$:

$$a = 5 \times 5 = 25\text{ m/s}^2$$

</details>

3. A car travels along a straight line at $20\text{ m/s}$ for the first $10\text{ s}$ and at $30\text{ m/s}$ for the next $10\text{ s}$. What is its average velocity over the $20\text{ s}$ interval?

<details>
<summary>Show Answer & Explanation</summary>

Because the two time intervals are equal ($10\text{ s}$ each) and the motion is in the same direction along a straight line, the average velocity is the arithmetic mean:

$$v_{av} = \frac{20 + 30}{2} = 25\text{ m/s}$$

</details>

