## Introduction

Every time you toss a ball straight up into the air or drop your keys from a balcony, gravity takes over the moment the object leaves your hand. Understanding **motion under gravity** is one of the most practical applications of one-dimensional kinematics because it turns everyday falling and throwing into predictable mathematics. Whether you are timing how long a pebble takes to hit the bottom of a well or analyzing the peak height of a vertically launched rocket stage, the exact same constant-acceleration rules apply.

Think of gravity as an invisible, steady pull toward the center of the Earth. When you throw a ball upward, gravity acts like a constant braking force that slows it down at a fixed rate until it pauses for an instant at the top, and then speeds it back up on the way down.

**Prerequisites:** Before starting this lesson, you should be comfortable with the three standard equations of uniformly accelerated motion in one dimension ($v = u + at$, $s = ut + \frac{1}{2}at^2$, and $v^2 = u^2 + 2as$) and basic vector sign conventions along a straight line.

---

## What Is Free Fall?

Imagine dropping a heavy iron ball and a small pebble at the same time inside a vacuum chamber where there is no air. Even though one is much heavier and larger than the other, both hit the floor at the exact same instant.

In the absence of air, all bodies irrespective of their size, weight, or composition fall with the same uniform acceleration near the surface of the Earth. This motion of a body falling toward the Earth from a small altitude is called **motion under gravity**. **Free fall** means that the acceleration of the body is equal to the **acceleration due to gravity**, represented by the symbol $g$.

Near the Earth's surface, the standard values of $g$ in different unit systems are:

| Unit System | Value of $g$ |
| :--- | :--- |
| SI (MKS) | $9.8\text{ m/s}^2$ |
| CGS | $980\text{ cm/s}^2$ |
| FPS | $32\text{ ft/s}^2$ |

In many numerical problems, $g$ is approximated as $10\text{ m/s}^2$ when stated in the problem for cleaner arithmetic.

---

## Body Projected Vertically Upward

When you throw a ball straight up, its motion has two distinct phases: an upward journey where it slows down, and a downward journey where it speeds up. Because the entire trip happens along a single vertical line under constant downward acceleration $g$, we can describe both phases with one consistent set of equations once we pick a sign convention.

### Sign Convention and Equations of Motion

Choosing positive and negative directions is a matter of convention, as long as you stay consistent throughout a problem. For a body projected vertically upward, the standard choice is:

![Coordinate system diagram for free fall problems showing vertical axis and gravitational acceleration vector](assets/free-fall-coords.webp)
*Figure: Choosing a vertical coordinate axis and sign convention for motion under gravity.*

- Take the **initial position** (point of projection) as the **origin** ($h = 0$).
- Take the **vertically upward direction as positive** ($+$), which makes the **vertically downward direction negative** ($-$).
- Since gravity always pulls downward while the upward direction is positive, the acceleration is $a = -g$.

Substituting $a = -g$ and displacement $s = h$ into the standard equations of motion for a body projected upward with initial velocity $u$ gives the velocity $v$ and height $h$ after time $t$:

$$
v = u - gt
$$

$$
h = ut - \frac{1}{2}gt^2
$$

$$
v^2 = u^2 - 2gh
$$

To find the displacement in the $n\text{th}$ second of motion ($h_{n\text{th}}$), we substitute $a = -g$ into $s_{n\text{th}} = u + \frac{a}{2}(2n - 1)$:

$$
h_{n\text{th}} = u - \frac{g}{2}(2n - 1)
$$

### Maximum Height, Time of Ascent, and Time of Flight

At the highest point of its path, the body momentarily stops before reversing direction. This gives us the **maximum height condition**:

$$
v = 0
$$

### Deriving Time of Ascent ($t_1$)

Using $v = u - gt$ with $v = 0$ at $t = t_1$:

$$
0 = u - gt_1 \implies t_1 = \frac{u}{g}
$$

### Deriving Total Time of Flight ($T$) and Time of Descent ($t_2$)

When the body returns to the starting level, its net displacement is $h = 0$. Using $h = ut - \frac{1}{2}gt^2$ at $t = T$:

$$
0 = uT - \frac{1}{2}gT^2
$$

Since $T \neq 0$ for the return instant, dividing by $T$ gives:

$$
T = \frac{2u}{g}
$$

If $t_2$ is the time of descent (time taken to fall from the maximum height back to the starting point), then $T = t_1 + t_2$:

$$
t_2 = T - t_1 = \frac{2u}{g} - \frac{u}{g} = \frac{u}{g}
$$

Thus, in motion under gravity (without air resistance), the time taken to go up equals the time taken to fall down through the same vertical distance:

$$
t_1 = t_2 = \frac{u}{g}
$$

### Deriving Maximum Height ($H$)

Using $v^2 = u^2 - 2gh$ with $v = 0$ and $h = H$:

$$
0 = u^2 - 2gH \implies u^2 = 2gH \implies H = \frac{u^2}{2g}
$$

Notice that if we substitute $u = g t_1$ (where $t_1$ is the time of ascent or descent, often written in terms of the characteristic fall time), we also obtain the form $H = \frac{1}{2}g t_1^2$. In terms of the total time of flight $T = 2t_1$, substituting $u = \frac{gT}{2}$ gives $H = \frac{1}{8}gT^2$.

---

## Body Dropped from Rest

Now consider the simpler case of releasing an object from rest at a height $h$ above the ground. Since the entire motion is downward, it is convenient to flip our sign convention so that all quantities stay positive.

![Position versus time graph for a body in free fall from 45 m with g = 10 m/s^2](assets/free-fall-45m.webp)
*Figure: Vertical position as a function of time for a body falling freely from rest.*

- Take the **initial position** (release point) as the **origin**.
- Take the **downward direction as positive** ($+$).
- Since the body starts from rest, $u = 0$.
- Since gravity acts downward in the direction of motion, $a = +g$.

Substituting $u = 0$ and $a = +g$ into the kinematic equations gives the velocity $v$ and distance fallen $h$ after time $t$:

$$
v = gt
$$

$$
h = \frac{1}{2}gt^2
$$

And eliminating time $t$ gives $v^2 = 2gh$, or $v = \sqrt{2gh}$.

---

## Progressive Worked Examples

### Example 1: Complete Motion Analysis of a Particle Thrown Vertically Upward

Analyze the motion of a particle thrown vertically upward with an initial velocity of $30\text{ m/s}$ (take $g = 10\text{ m/s}^2$). Find the maximum height, time of ascent, total time of flight, return velocity, and the velocity and displacement during each $1\text{ s}$ interval.

**Idea / Strategy:** Take the point of projection $O$ as the origin and the upward direction as positive, so $u = +30\text{ m/s}$ and $a = -10\text{ m/s}^2$. Use $v^2 = u^2 + 2as$ and $v = u + at$ to find the peak $C$ and return point $F$, then compute the state at every second from $t = 0\text{ s}$ to $t = 6\text{ s}$.

**Step 1: Maximum height $H$ and time of ascent $t_1$ (from $O$ to highest point $C$)**

At the highest point $C$, $v = 0$ and $s = H$. Using $v^2 = u^2 + 2as$:

$$
0^2 = 30^2 + 2(-10)H \implies H = \frac{30^2}{2 \times 10} = \frac{900}{20} = 45\text{ m}
$$

Using $v = u + at$ to find the time of ascent $t_1$:

$$
0 = 30 + (-10)t_1 \implies t_1 = \frac{30}{10} = 3\text{ s}
$$

**Step 2: Total time of flight $T$ and return velocity (from $O$ back to $F$)**

When the particle returns to the starting level $F$, net displacement $s = 0$. Using $s = ut + \frac{1}{2}at^2$:

$$
0 = 30T + \frac{1}{2}(-10)T^2 \implies 5T^2 = 30T \implies T = \frac{2 \times 30}{10} = 6\text{ s}
$$

Using $v^2 = u^2 + 2as$ with $s = 0$ to find the velocity on return:

$$
v^2 = 30^2 + 2(-10)(0) = 900 \implies v = -30\text{ m/s}
$$

The negative sign confirms the particle is moving downward at $30\text{ m/s}$ when it returns to $O$.

**Step 3: Second-by-second velocity and displacement**

Using $v = 30 - 10t$ and $s = \left(\frac{u + v}{2}\right)t$ for each $1\text{ s}$ interval:

| Time Interval | Velocity at End of Interval ($v = 30 - 10t$) | Displacement in Interval ($s = \frac{v_{\text{start}} + v_{\text{end}}}{2} \times 1$) |
| :--- | :--- | :--- |
| $t = 0\text{ s}$ to $1\text{ s}$ | $v_1 = 30 - 10(1) = +20\text{ m/s}$ | $s_{0\to 1} = \frac{30 + 20}{2}(1) = +25\text{ m}$ |
| $t = 1\text{ s}$ to $2\text{ s}$ | $v_2 = 30 - 10(2) = +10\text{ m/s}$ | $s_{1\to 2} = \frac{20 + 10}{2}(1) = +15\text{ m}$ |
| $t = 2\text{ s}$ to $3\text{ s}$ | $v_3 = 30 - 10(3) = 0\text{ m/s}$ | $s_{2\to 3} = \frac{10 + 0}{2}(1) = +5\text{ m}$ |
| $t = 3\text{ s}$ to $4\text{ s}$ | $v_4 = 30 - 10(4) = -10\text{ m/s}$ | $s_{3\to 4} = \frac{0 - 10}{2}(1) = -5\text{ m}$ |
| $t = 4\text{ s}$ to $5\text{ s}$ | $v_5 = 30 - 10(5) = -20\text{ m/s}$ | $s_{4\to 5} = \frac{-10 - 20}{2}(1) = -15\text{ m}$ |
| $t = 5\text{ s}$ to $6\text{ s}$ | $v_6 = 30 - 10(6) = -30\text{ m/s}$ | $s_{5\to 6} = \frac{-20 - 30}{2}(1) = -25\text{ m}$ |

Notice the symmetry: the particle covers $25\text{ m}$, $15\text{ m}$, and $5\text{ m}$ going up (total $45\text{ m}$), and $-5\text{ m}$, $-15\text{ m}$, and $-25\text{ m}$ coming down.

---

### Example 2: Kinematic and Graphical Comparison of Three Particles from $100\text{ m}$

At a height of $100\text{ m}$, particle $A$ is thrown upward with speed $10\text{ m/s}$, particle $B$ is thrown downward with speed $10\text{ m/s}$, and particle $C$ is released from rest ($v = 0\text{ m/s}$). Compare their motion by analyzing their (i) displacement–time, (ii) speed–time, (iii) velocity–time, and (iv) acceleration–time behavior until they hit the ground (take $g = 10\text{ m/s}^2$).

**Idea / Strategy:** Use a single coordinate system for all three particles: take the launch point at height $100\text{ m}$ as the origin ($y = 0$), upward as positive, and the ground at $y = -100\text{ m}$. All three experience the same constant acceleration $a = -10\text{ m/s}^2$.

**Step 1: Displacement–time equations and landing times**

Using $y = ut + \frac{1}{2}at^2$ with $a = -10\text{ m/s}^2$:

- **Particle $A$ ($u = +10\text{ m/s}$):**
  

$$
y_A = 10t - 5t^2
$$

  Its velocity is $v_A = \frac{dy_A}{dt} = 10 - 10t$, which becomes zero at $t = 1\text{ s}$ (reaching a peak displacement of $+5\text{ m}$ above the launch point). It returns to $y = 0$ at $t = 2\text{ s}$ and hits the ground ($y_A = -100\text{ m}$) when:
  

$$
10t - 5t^2 = -100 \implies t^2 - 2t - 20 = 0 \implies t_A = 1 + \sqrt{21} \approx 5.6\text{ s}
$$

- **Particle $B$ ($u = -10\text{ m/s}$):**
  

$$
y_B = -10t - 5t^2
$$

  It moves downward from the start and hits the ground ($y_B = -100\text{ m}$) when:
  

$$
-10t - 5t^2 = -100 \implies t^2 + 2t - 20 = 0 \implies t_B = -1 + \sqrt{21} \approx 3.58\text{ s}
$$

- **Particle $C$ ($u = 0\text{ m/s}$):**
  

$$
y_C = -5t^2
$$

  It falls from rest and hits the ground ($y_C = -100\text{ m}$) when:
  

$$
-5t^2 = -100 \implies t^2 = 20 \implies t_C = 2\sqrt{5} \approx 4.47\text{ s}
$$

**Step 2: Velocity–time and Speed–time comparison**

Using $v = u - 10t$:

- **Velocity–time ($v$-$t$):** All three particles have constant acceleration $a = -10\text{ m/s}^2$, so their $v$-$t$ graphs are **parallel straight lines** with slope $-10\text{ m/s}^2$:
  - $v_A(t) = 10 - 10t$ (starts at $+10\text{ m/s}$, crosses $0$ at $t = 1\text{ s}$, reaches $-45.8\text{ m/s}$ at $t \approx 5.6\text{ s}$).
  - $v_B(t) = -10 - 10t$ (starts at $-10\text{ m/s}$, decreases linearly).
  - $v_C(t) = -10t$ (starts at $0\text{ m/s}$, decreases linearly).
- **Speed–time ($|v|$-$t$):** Speed is the magnitude of velocity:
  - For $A$, speed decreases linearly from $10\text{ m/s}$ to $0$ at $t = 1\text{ s}$, then increases linearly at $10\text{ m/s}^2$ (forming a V-shape).
  - For $B$, speed increases linearly from $10\text{ m/s}$ at $10\text{ m/s}^2$.
  - For $C$, speed increases linearly from $0$ at $10\text{ m/s}^2$.

**Step 3: Acceleration–time ($a$-$t$) comparison**

Throughout the motion in the air, all three particles have the exact same constant acceleration:

$$
a = -10\text{ m/s}^2
$$

Thus, the $a$-$t$ graph for each particle is a horizontal straight line at $-10\text{ m/s}^2$ until it strikes the ground.

| Particle | Initial Velocity $u$ | Displacement $y(t)$ | Velocity $v(t)$ | Acceleration $a(t)$ | Time to Reach Ground |
| :--- | :--- | :--- | :--- | :--- | :--- |
| $A$ (thrown up) | $+10\text{ m/s}$ | $10t - 5t^2$ | $10 - 10t$ | $-10\text{ m/s}^2$ | $1 + \sqrt{21} \approx 5.6\text{ s}$ |
| $B$ (thrown down) | $-10\text{ m/s}$ | $-10t - 5t^2$ | $-10 - 10t$ | $-10\text{ m/s}^2$ | $-1 + \sqrt{21} \approx 3.58\text{ s}$ |
| $C$ (released from rest) | $0\text{ m/s}$ | $-5t^2$ | $-10t$ | $-10\text{ m/s}^2$ | $2\sqrt{5} \approx 4.47\text{ s}$ |

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Acceleration due to gravity | $g = 9.8\text{ m/s}^2 = 980\text{ cm/s}^2 = 32\text{ ft/s}^2$ | Uniform downward acceleration near Earth's surface (in vacuum) |
| Upward throw: velocity | $v = u - gt$ | Velocity after time $t$ (upward positive), in $\text{m/s}$ |
| Upward throw: height | $h = ut - \frac{1}{2}gt^2$ | Vertical displacement after time $t$, in $\text{m}$ |
| Upward throw: velocity–height | $v^2 = u^2 - 2gh$ | Relates speed and height without time $t$, in $\text{m}^2/\text{s}^2$ |
| Upward throw: $n\text{th}$ second | $h_{n\text{th}} = u - \frac{g}{2}(2n - 1)$ | Displacement during the $n\text{th}$ second, in $\text{m}$ |
| Time of ascent / descent | $t_1 = t_2 = \frac{u}{g}$ | Time to reach peak or fall back from peak, in $\text{s}$ |
| Total time of flight | $T = \frac{2u}{g}$ | Total time in air for return to launch level, in $\text{s}$ |
| Maximum height | $H = \frac{u^2}{2g}$ | Peak height reached above launch point ($v = 0$), in $\text{m}$ |
| Dropped from rest: velocity | $v = gt$ | Downward speed after time $t$ ($u = 0$, downward positive), in $\text{m/s}$ |
| Dropped from rest: distance | $h = \frac{1}{2}gt^2$ | Vertical distance fallen in time $t$ ($u = 0$), in $\text{m}$ |

---

## Common Mistakes and JEE Traps

1. **Assuming acceleration is zero at the highest point:**
   - **Wrong:** Thinking $a = 0$ at maximum height because $v = 0$.
   - **Right:** Velocity is momentarily zero ($v = 0$) at the peak, but acceleration due to gravity remains $g$ downward throughout the entire flight.

2. **Mixing up signs for upward and downward quantities:**
   - **Wrong:** Writing $h = ut + \frac{1}{2}gt^2$ when $u$ is upward and $g$ is downward.
   - **Right:** Pick one positive direction (e.g., upward positive) and assign signs to every vector ($u = +u$, $a = -g$, and displacement below the launch point is negative, $h < 0$).

3. **Thinking heavier objects fall faster in free fall:**
   - **Wrong:** Assuming a heavier mass has a larger acceleration due to gravity.
   - **Right:** In the absence of air resistance, all bodies fall with the same acceleration $g$ regardless of size, weight, or composition.

---

## Quick Check (Try It Yourself)

**Question 1:** A ball is thrown vertically upward with an initial speed of $40\text{ m/s}$ (take $g = 10\text{ m/s}^2$). What is the maximum height it reaches and the total time it spends in the air?

<details>
<summary>Show Answer & Explanation</summary>

Using $H = \frac{u^2}{2g}$ and $T = \frac{2u}{g}$:

$$H = \frac{40^2}{2 \times 10} = \frac{1600}{20} = 80\text{ m}$$

$$T = \frac{2 \times 40}{10} = 8\text{ s}$$

</details>

**Question 2:** A stone is dropped from rest from the top of a building. How far does it fall in $4\text{ s}$, and what is its speed at that instant? (Take $g = 10\text{ m/s}^2$.)

<details>
<summary>Show Answer & Explanation</summary>

For a body dropped from rest ($u = 0$, downward positive):

$$h = \frac{1}{2}gt^2 = \frac{1}{2}(10)(4^2) = 5 \times 16 = 80\text{ m}$$

$$v = gt = 10 \times 4 = 40\text{ m/s}$$

</details>

**Question 3:** A particle is projected vertically upward at $30\text{ m/s}$ (take $g = 10\text{ m/s}^2$). Find its displacement during the $4\text{th}$ second of its motion.

<details>
<summary>Show Answer & Explanation</summary>

Using $h_{n\text{th}} = u - \frac{g}{2}(2n - 1)$ with $u = 30\text{ m/s}$, $g = 10\text{ m/s}^2$, and $n = 4$:

$$h_{4\text{th}} = 30 - \frac{10}{2}(2(4) - 1) = 30 - 5(7) = 30 - 35 = -5\text{ m}$$

The negative sign shows the particle is moving downward by $5\text{ m}$ during the $4\text{th}$ second (the first second after reaching the peak at $t = 3\text{ s}$).

</details>

