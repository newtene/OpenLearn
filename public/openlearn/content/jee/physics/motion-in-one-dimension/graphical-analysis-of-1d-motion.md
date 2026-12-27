## Introduction

Imagine tracking a long road trip using only a GPS app. At a glance, a graph of your position, speed, or acceleration against time tells a complete story when you sped up on the highway, when you cruised at a steady pace, when you braked for a toll booth, and when you reversed out of a missed turn. Instead of staring at a wall of numbers, **graphs turn motion into a visual picture** where slopes and areas carry exact physical meaning.

To get the most out of this lesson, you only need a basic familiarity with:
- Straight-line motion quantities: **position** ($x$), **displacement** ($\Delta x$), **distance**, **velocity** ($v$), and **acceleration** ($a$).
- Basic slope of a line ($\tan\theta = \frac{\Delta y}{\Delta x}$) and elementary calculus (derivatives $\frac{dy}{dx}$ and areas of simple shapes like rectangles, triangles, and trapeziums).

---

## Position-Time ($x$-$t$) Graphs and Velocity

Suppose a particle moves along a straight line (the $x$-axis) and we plot its position $x$ on the vertical axis against time $t$ on the horizontal axis. How do we read **velocity** directly from this curve?

![Diagram comparing a secant line and a tangent line to a curve](assets/secant-tangent.webp)
*Figure: Geometric comparison between a secant line (representing average rate of change) and a tangent line (representing instantaneous rate of change).*

### Secant Slope: Average Velocity

If a particle passes position $x_i$ at time $t_i$ (point $P$ on the $x$-$t$ graph) and reaches position $x_f$ at a later time $t_f$ (point $Q$), its **average velocity** over the time interval $\Delta t = t_f - t_i$ is:

$$
v_{\text{av}} = \frac{\Delta x}{\Delta t} = \frac{x_f - x_i}{t_f - t_i}
$$

Geometrically, $\frac{x_f - x_i}{t_f - t_i}$ is simply the **slope of the secant line (chord)** joining points $P$ and $Q$ on the $x$-$t$ graph.

### Tangent Slope: Instantaneous Velocity

Now imagine sliding point $Q$ closer and closer to point $P$ so that the time intervals $\Delta t, \Delta t', \Delta t''$ shrink toward zero. As $\Delta t \to 0$, the secant line $PQ$ rotates until it just touches the curve at $P$ it becomes the **tangent** at $P$.

Therefore, the **instantaneous velocity** at any instant is the slope of the tangent to the $x$-$t$ graph at that point:

$$
v = \lim_{\Delta t \to 0} \frac{\Delta x}{\Delta t} = \frac{dx}{dt} = \tan\theta
$$

where $\theta$ is the angle the tangent makes with the positive time axis.

### Reading the Sign and Steepness of the Slope

The angle $\theta$ immediately tells you the direction and behaviour of the velocity:
- **Positive slope ($0^\circ < \theta < 90^\circ$):** $\tan\theta > 0$, so $x$ increases as $t$ increases and $v > 0$ (particle moves in the $+x$ direction).
- **Negative slope ($90^\circ < \theta < 180^\circ$):** $\tan\theta < 0$, so $x$ decreases as $t$ increases and $v < 0$ (particle moves in the $-x$ direction).
- **Zero slope ($\theta = 0^\circ$ or $180^\circ$):** $\tan\theta = 0$, so $v = 0$. On a smooth curve, this marks a **turning point** where the particle momentarily comes to rest before reversing direction.

Four basic $x$-$t$ shapes appear constantly in kinematics:
1. **Horizontal line ($\theta = 0^\circ$):** Position is fixed at all times, so $\frac{dx}{dt} = 0$ (particle is at rest).
2. **Inclined straight line ($\theta = \text{constant}$):** $\frac{dx}{dt} = \tan\theta = \text{constant}$, representing **uniform velocity**.
3. **Curve getting steeper ($\theta_2 > \theta_1$):** As $t$ increases, $\tan\theta$ increases, meaning **velocity is increasing** with time.
4. **Curve getting flatter ($\theta_2 < \theta_1$):** As $t$ increases, $\tan\theta$ decreases, meaning **velocity is decreasing** with time.

---

## Velocity-Time ($v$-$t$) and Acceleration-Time ($a$-$t$) Graphs

Just as the slope of an $x$-$t$ graph gives velocity, the slope of a $v$-$t$ graph gives **acceleration**, and the slope of an $a$-$t$ graph tells us how acceleration itself is changing.

![Relationship between a position-time graph and a velocity-time graph](assets/st-vt-relationship.webp)
*Figure: How the slope of a position-time graph at different instants corresponds to the value on the velocity-time graph.*

### Slope of the $v$-$t$ Graph: Instantaneous Acceleration

Instantaneous acceleration is the first derivative of velocity with respect to time:

$$
a = \frac{dv}{dt} = \tan\theta
$$

On a $v$-$t$ graph:
- **Horizontal line ($\theta = 0^\circ$):** $\frac{dv}{dt} = 0$, so **acceleration is zero** (constant velocity).
- **Straight line sloping upward ($0^\circ < \theta < 90^\circ$):** $\tan\theta$ is positive and constant, representing **uniform acceleration**.
- **Straight line sloping downward ($90^\circ < \theta < 180^\circ$):** $\tan\theta$ is negative and constant, representing **uniform retardation** (constant negative acceleration).
- **Curved $v$-$t$ graph:** At local peaks and valleys where the tangent is horizontal, $a = 0$; where the curve slopes upward, $a > 0$; where it slopes downward, $a < 0$.

### Slope of the $a$-$t$ Graph: Rate of Change of Acceleration

The slope of the tangent to an $a$-$t$ graph equals $\frac{da}{dt}$:
- **Horizontal line ($\theta = 0^\circ$):** $\frac{da}{dt} = 0$, meaning **constant acceleration**.
- **Straight line sloping upward ($0^\circ < \theta < 90^\circ$):** $\frac{da}{dt} = \tan\theta = \text{constant} > 0$, meaning **uniformly increasing acceleration** with time.

---

## Double Differentiation, Concavity, and Local Extrema

When a graph is curved, its **bend** (concavity) tells us whether the slope itself is increasing or decreasing. This is captured by the **second derivative** $\frac{d^2y}{dx^2} = \frac{d}{dx}\left(\frac{dy}{dx}\right)$.

### Concavity Rules

- **Concave upward ($\frac{d^2y}{dx^2} > 0$):** As $x$ increases, the slope $\frac{dy}{dx}$ **increases** (for example, $y = x^2$ has $\frac{dy}{dx} = 2x$ and $\frac{d^2y}{dx^2} = 2 > 0$). The curve bends upward like a bowl.
- **Concave downward ($\frac{d^2y}{dx^2} < 0$):** As $x$ increases, the slope $\frac{dy}{dx}$ **decreases** (for example, $y = -x^2$ has $\frac{dy}{dx} = -2x$ and $\frac{d^2y}{dx^2} = -2 < 0$). The curve bends downward like an arch.

Applied to an $x$-$t$ graph, since $v = \frac{dx}{dt}$ and $a = \frac{dv}{dt} = \frac{d^2x}{dt^2}$:
- If the $x$-$t$ curve is **concave upward**, then $a > 0$.
- If the $x$-$t$ curve is **concave downward**, then $a < 0$.

### Local Maxima and Local Minima

A **local maximum** is a point where the function value is greater than that of its adjacent neighbours, and a **local minimum** is a point where the function value is less than that of its adjacent neighbours. At both points on a smooth curve, the tangent is horizontal, so $\frac{dy}{dx} = 0$. The second derivative distinguishes them:

| Feature | First Derivative $\frac{dy}{dx}$ | Second Derivative $\frac{d^2y}{dx^2}$ | Graph Shape |
| :--- | :---: | :---: | :--- |
| **Local Maxima** | $0$ | Negative ($< 0$) | Concave downward (peak) |
| **Local Minima** | $0$ | Positive ($> 0$) | Concave upward (valley) |

---

## Graphs for Uniformly Accelerated Motion and the 6-Case Comparison

When acceleration $a$ is constant and non-zero ($a \neq 0$), the equations of motion tell us the exact shape of every kinematic graph:
- **Position-time ($x$-$t$) graph:** Since $x = x_i + ut + \frac{1}{2}at^2$ is a **quadratic polynomial** in $t$, the $x$-$t$ graph is a **parabola** opening **upwards** if $a > 0$ and opening **downwards** if $a < 0$. The slope of the tangent at any point gives the instantaneous velocity.
- **Velocity-time ($v$-$t$) graph:** Since $v = u + at$ is a **linear polynomial** in $t$, the $v$-$t$ graph is a **straight line** whose slope equals $a$.
- **Acceleration-time ($a$-$t$) graph:** Because $a$ is constant, the $a$-$t$ graph is a **horizontal straight line** (above the $t$-axis for $a > 0$, below for $a < 0$).

The table below compares the $v$-$t$ and $s$-$t$ (displacement-time) graphs across all six standard 1D motion cases:

| S.N. | Motion Case | $v$-$t$ Graph Shape | $s$-$t$ Graph Shape | Important Points |
| :---: | :--- | :--- | :--- | :--- |
| **1** | **Uniform motion** ($a = 0$, $v = \text{const} > 0$) | Horizontal straight line above the $t$-axis | Straight line through the origin with constant positive slope | (i) Slope of $s$-$t$ graph $= v = \text{constant}$. (ii) In $s$-$t$ graph, $s = 0$ at $t = 0$. |
| **2** | **Uniformly accelerated motion with $u = 0$ at $t = 0$** | Straight line starting at the origin with positive slope | Upward-opening parabola starting at the origin with horizontal tangent at $t = 0$ | (i) $u = 0$, i.e., $v = 0$ at $t = 0$. (ii) Slope of $s$-$t$ graph at $t = 0$ is zero. (iii) $a$ (slope of $v$-$t$ graph) is constant. |
| **3** | **Uniformly accelerated motion with $u \neq 0$ at $t = 0$** ($u > 0, a > 0$) | Straight line with positive $v$-intercept $u$ and positive slope | Upward-opening parabola starting at the origin with positive initial slope | (i) $u \neq 0$, so slope of $s$-$t$ graph at $t = 0$ is non-zero. (ii) $v$ (slope of $s$-$t$ graph) gradually increases. |
| **4** | **Uniformly accelerated motion with $u \neq 0$ and $s = s_0$ at $t = 0$** | Straight line with positive $v$-intercept $u$ and positive slope | Upward-opening parabola starting at $s = s_0$ on the $s$-axis with positive initial slope | (i) $s = s_0$ at $t = 0$. |
| **5** | **Uniformly retarded motion till velocity becomes zero** ($u > 0, a < 0$) | Straight line starting at $v = u > 0$, sloping down to $v = 0$ at $t = t_0$ | Downward-opening parabola starting at origin, flattening to horizontal tangent at $t = t_0$ | (i) Slope of $s$-$t$ graph at $t = 0$ gives $u$. (ii) Slope of $s$-$t$ graph becomes zero at $t = t_0$. (iii) In this case, $u$ cannot be zero. |
| **6** | **Uniformly retarded then accelerated in opposite direction** | Straight line starting at $v = u > 0$, crossing $t$-axis at $t = t_0$ into negative $v$ | Downward-opening parabola peaking at $t = t_0$ (slope $= 0$), then curving downward | (i) At $t = t_0$, $v = 0$ (slope of $s$-$t$ graph is zero). (ii) Slope of $s$-$t$ graph (velocity) first decreases to zero, then increases in magnitude with opposite sign. |

---

## Area Under $a$-$t$ and $v$-$t$ Graphs

Slopes take us forward from $x \to v \to a$ (differentiation). **Areas** take us backward from $a \to v \to x$ (integration).

![Velocity-time graph illustrating slope as acceleration and area under the curve as displacement](assets/velocity-vs-time-area.webp)
*Figure: A velocity-time graph showing how the slope gives acceleration and the area under the curve gives displacement.*

### Area Under the $a$-$t$ Curve: Change in Velocity

Since $a = \frac{dv}{dt}$, rearranging gives $dv = a \, dt$. Integrating from initial time $t_i$ to final time $t_f$ yields:

$$
\Delta v = v_f - v_i = \int_{t_i}^{t_f} a \, dt = \text{Area under the } a\text{-}t \text{ curve with the } t\text{-axis}
$$

Notice that the area under the $a$-$t$ graph gives the **change in velocity** ($\Delta v$), not the final velocity directly you must add $v_i$ if the particle did not start from rest.

### Area Under the $v$-$t$ Curve: Distance vs. Displacement

Since $v = \frac{dx}{dt}$, we have $dx = v \, dt$. When a particle reverses direction, its velocity drops below the $t$-axis ($v < 0$), so the signed area below the $t$-axis is negative:
- **Distance travelled:** Take **all areas as positive** (sum the absolute values of all regions between the curve and the $t$-axis).
- **Displacement ($\Delta x$):** Take areas above the $t$-axis as **positive** and areas below the $t$-axis as **negative**.

---

## Worked Examples

### Example 1: Sign Table on an $x$-$t$ Curve (Points A–F)

Consider a smooth $x$-$t$ curve with six marked points:
- $A$ is on a downward-sloping section before a valley.
- $B$ is on the upward-sloping section after the valley, at a higher position than $A$.
- $C$ is further up the rising section, steeper than $B$ and above $A$.
- $D$ is at the highest peak (horizontal tangent).
- $E$ is on the downward-sloping section after $D$, at the same height as $C$.
- $F$ is at the bottom of the next valley (horizontal tangent), lower than $E$.

Fill in the signs of the average velocity for the intervals $A\text{ to }B$, $A\text{ to }C$, $B\text{ to }C$, $C\text{ to }E$, and $E\text{ to }F$, and the signs of the instantaneous velocity at $A, B, C, D, E, F$.

**Idea / Strategy:** Use the **secant slope** ($\frac{x_f - x_i}{t_f - t_i}$) for average velocity between two points and the **tangent slope** ($\frac{dx}{dt}$) for instantaneous velocity at a single point.

1. **Average velocity signs (secant slopes):**
   - $A \text{ to } B$: Position $x_B < x_A$ while $t_B > t_A$ (the secant slopes downward) $\implies$ **negative ($-\text{ve}$)**.
   - $A \text{ to } C$: Position $x_C > x_A$ while $t_C > t_A$ (secant slopes upward) $\implies$ **positive ($+\text{ve}$)**.
   - $B \text{ to } C$: Position $x_C > x_B$ while $t_C > t_B$ $\implies$ **positive ($+\text{ve}$)**.
   - $C \text{ to } E$: Both points are at the same height ($x_E = x_C$), so $\Delta x = 0$ $\implies$ **$0$**.
   - $E \text{ to } F$: Position $x_F < x_E$ while $t_F > t_E$ $\implies$ **negative ($-\text{ve}$)**.

2. **Instantaneous velocity signs (tangent slopes):**
   - At $A$: Tangent slopes downward $\implies$ **$-$**.
   - At $B$: Tangent slopes upward $\implies$ **$+$**.
   - At $C$: Tangent slopes upward $\implies$ **$+$**.
   - At $D$: Tangent is horizontal (peak) $\implies$ **$0$**.
   - At $E$: Tangent slopes downward $\implies$ **$-$**.
   - At $F$: Tangent is horizontal (valley) $\implies$ **$0$**.

| Average Velocity Interval | Sign | Instantaneous Velocity Point | Sign |
| :--- | :---: | :--- | :---: |
| $A$ to $B$ | $-\text{ve}$ | $A$ | $-$ |
| $A$ to $C$ | $+\text{ve}$ | $B$ | $+$ |
| $B$ to $C$ | $+\text{ve}$ | $C$ | $+$ |
| $C$ to $E$ | $0$ | $D$ | $0$ |
| $E$ to $F$ | $-\text{ve}$ | $E$ | $-$ |
| | | $F$ | $0$ |

---

### Example 2: Concavity and Sign Table on a Sinusoidal $x$-$t$ Curve

A particle's position follows a full sinusoidal wave starting at $(0, 0)$: it rises through $A$ to a crest at $B$, falls through $C$ (above the $t$-axis), crosses the $t$-axis, continues falling through $D$ (below the $t$-axis) to a trough at $E$, and rises through $F$ back toward the $t$-axis. Determine the signs of **velocity** and **acceleration** at points $A, B, C, D, E, F$.

**Idea / Strategy:** Velocity is the **tangent slope** ($\frac{dx}{dt}$), and acceleration is determined by **concavity** ($\frac{d^2x}{dt^2}$): concave upward gives $a > 0$, concave downward gives $a < 0$.

1. **First half-wave (crest region containing $A, B, C$):** The curve arches downward (**concave downward**), so $a$ is **negative ($-$)** at $A$, $B$, and $C$.
   - At $A$: Curve is rising $\implies v$ is **$+$**.
   - At $B$: Crest (horizontal tangent) $\implies v$ is **$0$**.
   - At $C$: Curve is falling $\implies v$ is **$-$**.
2. **Second half-wave (trough region containing $D, E, F$):** The curve bends upward like a bowl (**concave upward**), so $a$ is **positive ($+$)** at $D$, $E$, and $F$.
   - At $D$: Curve is falling $\implies v$ is **$-$**.
   - At $E$: Trough (horizontal tangent) $\implies v$ is **$0$**.
   - At $F$: Curve is rising $\implies v$ is **$+$**.

| Point | Velocity ($v = \frac{dx}{dt}$) | Acceleration ($a = \frac{d^2x}{dt^2}$) |
| :---: | :---: | :---: |
| $A$ | $+$ | $-$ |
| $B$ | $0$ | $-$ |
| $C$ | $-$ | $-$ |
| $D$ | $-$ | $+$ |
| $E$ | $0$ | $+$ |
| $F$ | $+$ | $+$ |

---

### Example 3: Finding Local Maxima and Local Minima

Locate the local maxima and local minima of the curve:

$$
y = \frac{x^3}{3} - \frac{3}{2}x^2 + 2x + 5
$$

**Idea / Strategy:** Set the first derivative $\frac{dy}{dx} = 0$ to find stationary points, then evaluate the second derivative $\frac{d^2y}{dx^2}$ at each stationary point to classify it.

1. **Differentiate $y$ with respect to $x$:**

$$
\frac{dy}{dx} = \frac{3x^2}{3} - \frac{3(2x)}{2} + 2 = x^2 - 3x + 2
$$

2. **Set $\frac{dy}{dx} = 0$ to find critical points:**

$$
x^2 - 3x + 2 = 0 \implies (x - 1)(x - 2) = 0 \implies x = 1, \; x = 2
$$

3. **Take the second derivative:**

$$
\frac{d^2y}{dx^2} = 2x - 3
$$

4. **Test each critical point:**
   - At $x = 1$: $\left(\frac{d^2y}{dx^2}\right)_{x=1} = 2(1) - 3 = -1 < 0 \implies$ **local maxima at $x = 1$**.
   - At $x = 2$: $\left(\frac{d^2y}{dx^2}\right)_{x=2} = 2(2) - 3 = +1 > 0 \implies$ **local minima at $x = 2$**.

---

### Example 4: Area Under Rectangular and Triangular $a$-$t$ Graphs

A particle starts from rest ($v_i = 0$) at $t = 0$. Find its final velocity $v_f$ at $t = 10\text{ s}$ for two acceleration-time graphs:
- **(a)** A rectangular $a$-$t$ graph with constant $a = 10\text{ m/s}^2$ from $t = 0$ to $t = 10\text{ s}$.
- **(b)** A triangular $a$-$t$ graph increasing linearly from $a = 0$ at $t = 0$ to $a = 10\text{ m/s}^2$ at $t = 10\text{ s}$.

**Idea / Strategy:** The change in velocity equals the area under the $a$-$t$ curve with the $t$-axis: $\Delta v = v_f - v_i$.

1. **Case (a)   Rectangle:**

$$
v_f - v_i = \text{Area of rectangle} = 10 \times 10 = 100\text{ m/s}
$$

With $v_i = 0$, we get $v_f = 100\text{ m/s}$.

2. **Case (b)   Triangle:**

$$
v_f - v_i = \text{Area of triangle} = \frac{1}{2} \times 10 \times 10 = 50\text{ m/s}
$$

With $v_i = 0$, we get $v_f = 50\text{ m/s}$.

---

### Example 5: Distance and Displacement from a Trapezium-Triangle $v$-$t$ Graph

For a particle moving along the $x$-axis, the $v$-$t$ graph consists of:
- From $t = 0$ to $t = 6\text{ s}$: a **trapezium** above the $t$-axis rising from $v = 0$ at $t = 0$ to $v = 8\text{ m/s}$ at $t = 2\text{ s}$, staying flat at $v = 8\text{ m/s}$ until $t = 4\text{ s}$, and dropping back to $v = 0$ at $t = 6\text{ s}$.
- From $t = 6\text{ s}$ to $t = 10\text{ s}$: a **triangle** below the $t$-axis dropping from $v = 0$ at $t = 6\text{ s}$ to $v = -5\text{ m/s}$ at $t = 8\text{ s}$, and returning to $v = 0$ at $t = 10\text{ s}$.

Find the **distance travelled** and the **displacement** of the particle from $t = 0$ to $t = 10\text{ s}$.

**Idea / Strategy:** Compute the area of each geometric shape. Add all areas positively for **distance**, and subtract the area below the $t$-axis for **displacement**.

1. **Area of the trapezium ($t = 0$ to $6\text{ s}$):**
   - Parallel sides have lengths $(4 - 2) = 2\text{ s}$ and $(6 - 0) = 6\text{ s}$; height $= 8\text{ m/s}$.

$$
A_1 = \frac{1}{2}(2 + 6) \times 8 = 32\text{ m}
$$

2. **Magnitude of the triangle area ($t = 6$ to $10\text{ s}$):**
   - Base $= (10 - 6) = 4\text{ s}$; height $= 5\text{ m/s}$.

$$
A_2 = \frac{1}{2} \times 4 \times 5 = 10\text{ m}
$$

3. **Distance travelled (all areas positive):**

$$
\text{Distance} = A_1 + A_2 = 32 + 10 = 42\text{ m}
$$

4. **Displacement (area below $t$-axis taken negative):**

$$
\text{Displacement} = A_1 - A_2 = 32 - 10 = 22\text{ m}
$$

---

### Example 6: Qualitative Description of Piecewise $v$-$t$ Graphs

Describe the motion of a particle shown by the two piecewise linear $v$-$t$ graphs:
- **Graph (a):** Segment $AB$ slopes down from a positive velocity to $v = 0$ at $B$; segment $BC$ lies along the $t$-axis ($v = 0$); segment $CD$ slopes down into negative velocities.
- **Graph (b):** Segment $AB$ is horizontal at a positive velocity; segment $BC$ slopes down to $v = 0$ at $C$; segment $CD$ continues sloping down into negative velocities.

**Idea / Strategy:** Check two things in every interval: the **sign of $v$** (direction of motion) and the **slope of $v$-$t$** (sign of acceleration $a$). Speeding up occurs when $v$ and $a$ have the same sign; slowing down occurs when they have opposite signs.

1. **Motion in Graph (a):**
   - **Interval $AB$:** Velocity is positive ($+$), so the particle moves in the $+x$ direction, but it is **slowing down** because acceleration (slope of $v$-$t$ curve) is negative ($-$).
   - **Interval $BC$:** The particle **remains at rest** because velocity is zero ($v = 0$), and acceleration is also zero.
   - **Interval $CD$:** Velocity is negative ($-$), so the particle moves in the $-x$ direction, and it is **speeding up** because acceleration is also negative ($-$).

2. **Motion in Graph (b):**
   - **Interval $AB$:** The particle moves in the $+x$ direction with **constant velocity**, so acceleration is zero.
   - **Interval $BC$:** Velocity is positive ($+$), so the particle continues moving in the $+x$ direction, but it **slows down** until it comes to rest at $C$ because acceleration is negative ($-$).
   - **Interval $CD$:** Velocity is negative ($-$), so the particle moves in the $-x$ direction and **speeds up** because acceleration is also negative ($-$).

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| **Average Velocity** | $v_{\text{av}} = \frac{x_f - x_i}{t_f - t_i}$ | Slope of secant line on $x$-$t$ graph ($\text{m/s}$) |
| **Instantaneous Velocity** | $v = \frac{dx}{dt} = \tan\theta$ | Slope of tangent on $x$-$t$ graph ($\text{m/s}$) |
| **Instantaneous Acceleration** | $a = \frac{dv}{dt} = \tan\theta$ | Slope of tangent on $v$-$t$ graph ($\text{m/s}^2$) |
| **Concavity & Acceleration** | $a = \frac{d^2x}{dt^2}$ | $> 0$ for concave upward $x$-$t$, $< 0$ for concave downward $x$-$t$ ($\text{m/s}^2$) |
| **Local Extrema Test** | $\frac{dy}{dx} = 0$ | Local max if $\frac{d^2y}{dx^2} < 0$; local min if $\frac{d^2y}{dx^2} > 0$ |
| **Change in Velocity** | $\Delta v = v_f - v_i = \int a \, dt$ | Signed area under $a$-$t$ graph ($\text{m/s}$) |
| **Distance Travelled** | $\text{Distance} = \sum \lvert \text{Area}_{v\text{-}t} \rvert$ | Area under $v$-$t$ graph with all areas taken positive ($\text{m}$) |
| **Displacement** | $\Delta x = \int v \, dt$ | Signed area under $v$-$t$ graph; area below $t$-axis negative ($\text{m}$) |

---

## Common Mistakes and JEE Traps

- **Wrong:** Reading the area under an $a$-$t$ graph directly as the final velocity $v_f$.
  **Right:** The area under an $a$-$t$ graph equals the **change in velocity** $\Delta v = v_f - v_i$. Always add the initial velocity $v_i$ to get $v_f$.

- **Wrong:** Assuming negative slope on a $v$-$t$ graph always means the particle is slowing down.
  **Right:** Negative slope means negative acceleration ($a < 0$). If velocity is already negative ($v < 0$), as in interval $CD$ of Example 6, the particle is actually **speeding up** in the negative direction.

- **Wrong:** Adding areas below the $t$-axis with a minus sign when asked for distance, or taking all areas positive when asked for displacement.
  **Right:** **Distance** takes all $v$-$t$ areas as positive; **displacement** takes areas below the $t$-axis as negative.

- **Wrong:** Confusing the slope of a secant with the slope of a tangent on an $x$-$t$ graph.
  **Right:** The secant between two points gives **average velocity** over that interval, whereas the tangent at a single point gives **instantaneous velocity** at that instant.

---

## Quick Check (Try It Yourself)

1. A particle's $x$-$t$ graph is a parabola opening downward ($a < 0$). At its highest point, what are the signs of its instantaneous velocity $v$ and its acceleration $a$?

<details>
<summary>Show Answer & Explanation</summary>

At the highest point (vertex) of a downward-opening $x$-$t$ parabola, the tangent is horizontal, so $v = \frac{dx}{dt} = 0$. Because the curve is concave downward throughout, the second derivative is negative, so $a = \frac{d^2x}{dt^2} < 0$.

</details>

2. On a $v$-$t$ graph, a particle moves with $v = +6\text{ m/s}$ from $t = 0$ to $t = 3\text{ s}$, and then with $v = -4\text{ m/s}$ from $t = 3\text{ s}$ to $t = 5\text{ s}$. What are the distance travelled and displacement over the $5\text{ s}$?

<details>
<summary>Show Answer & Explanation</summary>

The first rectangle (above the $t$-axis) has area $A_1 = 6 \times 3 = 18\text{ m}$. The second rectangle (below the $t$-axis) has area magnitude $A_2 = 4 \times 2 = 8\text{ m}$.

$$\text{Distance} = 18 + 8 = 26\text{ m}$$

$$\text{Displacement} = 18 - 8 = 10\text{ m}$$

</details>

3. A curve is given by $y = x^2 - 4x + 7$. Use the first and second derivative tests to find the $x$-coordinate of its stationary point and state whether it is a local maximum or a local minimum.

<details>
<summary>Show Answer & Explanation</summary>

Differentiating gives $\frac{dy}{dx} = 2x - 4$. Setting $\frac{dy}{dx} = 0$ yields $x = 2$. The second derivative is $\frac{d^2y}{dx^2} = 2 > 0$, which means the curve is concave upward at $x = 2$, so $x = 2$ is a **local minimum**.

</details>

