## Introduction

Have you ever sat inside a train at a station and suddenly felt your train start moving backward, only to look out the other window and realize the train next to you is actually the one pulling forward? Every judgment you make about whether something is moving and how fast depends entirely on where you are watching from.

In physics, **motion is a combined property of the object under study and the observer**. There is no such thing as absolute rest or absolute motion. Understanding how to switch smoothly between different observers' viewpoints called **reference frames** is one of the sharpest problem-solving tools in kinematics. A complicated problem with two accelerating objects or two projectiles in mid-air often collapses into a one-line calculation once you view it from the right frame.

**Prerequisites:** Before starting this lesson, you should be comfortable with 1D equations of uniformly accelerated motion ($v = u + at$, $s = ut + \frac{1}{2}at^2$, $v^2 = u^2 + 2as$), basic vector addition and subtraction, and resolving 2D vectors into $\hat{i}$ and $\hat{j}$ components.

---

## Observer-Dependent Reference Frames

To describe motion mathematically, an observer needs two things: a coordinate axis system to measure positions and a clock attached to that axis system to measure time. Together, this setup is called a **reference frame**. A reference frame can be stationary (such as the ground) or moving (such as a car, train, or even another particle).

Imagine two passengers, $A$ and $B$, sitting inside a car moving at a constant speed along a road, while two stationary observers, $C$ and $D$, stand on the ground watching them:

- For $C$ and $D$ on the ground, $B$ is moving forward along with the car.
- For $A$ sitting inside the car, $B$ is completely at rest.
- For $C$, observer $D$ is at rest, whereas for $A$ and $B$ inside the car, both $C$ and $D$ appear to be moving backward.

Neither viewpoint is "wrong" each observer simply measures motion relative to their own reference frame.

### What Depends on the Frame and What Does Not?

When you switch from one reference frame to another in classical (non-relativistic) mechanics, some quantities change while time stays the same:

| Quantity | Frame Dependent or Independent? | Explanation |
|---|---|---|
| Position ($\vec{r}$) | Frame dependent | Measured from the origin of the chosen observer's axes |
| Velocity ($\vec{v}$) | Frame dependent | Depends on the observer's own motion |
| Acceleration ($\vec{a}$) | Frame dependent | Changes if the observer is accelerating |
| Time duration ($\Delta t$) | Frame independent | All non-relativistic observers agree on how long an event lasts |

Because **time duration is frame independent** in classical kinematics, if two particles collide $3\text{ s}$ after launch in the ground frame, they also collide $3\text{ s}$ after launch in the frame of either particle.

---

## Relative Velocity in 1D: The "Reverse-and-Add" Intuition

Before writing general 2D vector equations, let us build intuition on a straight highway. Suppose Car $A$ is moving to the right at $80\text{ km h}^{-1}$ and Car $B$ is moving in the same direction at $60\text{ km h}^{-1}$. If you sit in Car $B$, Car $A$ does not seem to be flying past at $80\text{ km h}^{-1}$ it only creeps ahead at:

$$
v_{AB} = v_A - v_B = 80\text{ km h}^{-1} - 60\text{ km h}^{-1} = 20\text{ km h}^{-1} \text{ (to the right)}
$$

Now suppose Car $B$ turns around and drives to the left at $60\text{ km h}^{-1}$ (opposite to Car $A$). Choosing right as positive ($+$) and left as negative ($-$), we have $v_A = +80\text{ km h}^{-1}$ and $v_B = -60\text{ km h}^{-1}$. To someone in Car $B$, Car $A$ appears to rush past much faster:

$$
v_{AB} = v_A - v_B = +80\text{ km h}^{-1} - (-60\text{ km h}^{-1}) = 140\text{ km h}^{-1} \text{ (to the right)}
$$

Notice what happened in both cases: to find the motion of $A$ relative to $B$, we **applied $B$'s velocity in reverse to both $A$ and $B$**. That brings $B$ to rest (making $B$ our stationary origin) and gives $A$ the combined velocity $\vec{v}_A - \vec{v}_B$.

---

## Relative Motion in 2D: Vector Definitions and Derivations

Now let us generalize this idea to two dimensions. Consider a fixed ground origin $O$ and two particles (or observers) $A$ and $B$ in a 2D plane. Let $\vec{r}_A$ be the position vector of $A$ with respect to $O$, and $\vec{r}_B$ be the position vector of $B$ with respect to $O$.

![Diagram showing two particles with position and velocity vectors relative to an origin and relative to each other](assets/relative-velocity.webp)
*Figure: Relative position and velocity vectors between two moving particles in a 2D plane.*

If observer $B$ treats themselves as the origin of their own reference frame, the vector pointing from $B$ to $A$ is the **relative position of $A$ with respect to $B$**, written as $\vec{r}_{AB}$.

### Deriving Relative Position, Velocity, and Acceleration

By the triangle law of vector addition, going from $O$ to $B$ and then from $B$ to $A$ lands you at $A$:

$$
\vec{r}_B + \vec{r}_{AB} = \vec{r}_A
$$

Rearranging gives the **relative position vector** of $A$ with respect to $B$:

$$
\vec{r}_{AB} = \vec{r}_A - \vec{r}_B
$$

(Equivalently, the position of $B$ with respect to $A$ is $\vec{r}_{BA} = \vec{r}_B - \vec{r}_A = -\vec{r}_{AB}$.)

Since time $t$ is the same in all non-relativistic frames, we can differentiate $\vec{r}_{AB} = \vec{r}_A - \vec{r}_B$ with respect to time $t$ to get the **relative velocity** of $A$ with respect to $B$:

$$
\frac{d\vec{r}_{AB}}{dt} = \frac{d\vec{r}_A}{dt} - \frac{d\vec{r}_B}{dt}
$$

$$
\vec{v}_{AB} = \vec{v}_A - \vec{v}_B
$$

Differentiating one more time with respect to $t$ gives the **relative acceleration** of $A$ with respect to $B$:

$$
\frac{d\vec{v}_{AB}}{dt} = \frac{d\vec{v}_A}{dt} - \frac{d\vec{v}_B}{dt}
$$

$$
\vec{a}_{AB} = \vec{a}_A - \vec{a}_B
$$

### Two Ways to Compute Vector Subtraction

To evaluate $\vec{v}_{AB} = \vec{v}_A - \vec{v}_B$ (or $\vec{r}_{AB} = \vec{r}_A - \vec{r}_B$) in 2D, you have two reliable methods:

![Diagram illustrating vector subtraction by adding the opposite vector](assets/vector-subtraction-opposite.webp)
*Figure: Vector subtraction visualized by reversing the second vector and adding it via the triangle law.*

- **Triangle Law (Geometric Method):** Rewrite $\vec{v}_A - \vec{v}_B$ as $\vec{v}_A + (-\vec{v}_B)$, where $-\vec{v}_B$ has the same magnitude as $\vec{v}_B$ but points in the opposite direction. If the angle between $\vec{v}_A$ and $\vec{v}_B$ is $\theta$, the magnitude of the relative velocity is:

$$
|\vec{v}_A - \vec{v}_B| = \sqrt{v_A^2 + v_B^2 - 2 v_A v_B \cos\theta}
$$

- **Component Resolution Method (Algebraic Method):** Express both vectors in unit-vector notation, $\vec{v}_A = v_{Ax}\hat{i} + v_{Ay}\hat{j}$ and $\vec{v}_B = v_{Bx}\hat{i} + v_{By}\hat{j}$, and subtract component by component:

$$
\vec{v}_{AB} = (v_{Ax} - v_{Bx})\hat{i} + (v_{Ay} - v_{By})\hat{j}
$$

### Equations of Motion When Relative Acceleration Is Constant

Whenever $\vec{a}_{\text{rel}} = \vec{a}_A - \vec{a}_B$ is constant (including the special case $\vec{a}_{\text{rel}} = 0$), all standard kinematic equations apply directly to the relative quantities:

$$
\vec{v}_{\text{rel}} = \vec{u}_{\text{rel}} + \vec{a}_{\text{rel}} t
$$

$$
\vec{s}_{\text{rel}} = \vec{u}_{\text{rel}} t + \frac{1}{2} \vec{a}_{\text{rel}} t^2
$$

$$
v_{\text{rel}}^2 = u_{\text{rel}}^2 + 2 a_{\text{rel}} s_{\text{rel}} \quad \text{(for 1D motion)}
$$

---

## Progressive Worked Examples

### Example 1: 1D Convergence of Two Accelerating Particles

Two particles $P$ and $Q$, initially separated by $75\text{ m}$, move toward each other along a straight line. Particle $P$ starts with $u_P = 15\text{ m/s}$ and $a_P = 2\text{ m/s}^2$ (directed toward $Q$), while particle $Q$ starts with $u_Q = 25\text{ m/s}$ and $a_Q = 4\text{ m/s}^2$ (directed toward $P$). Calculate the time when they meet, using both the Ground frame and the $P$ frame.

**Idea / Strategy:** Choose a clear sign convention (origin at $P$'s starting point, rightward as $+$) and solve first by tracking each particle's position in the ground frame, then by shifting to $P$'s frame where $P$ stays permanently at rest.

#### Method 1: Ground Frame

In the ground frame, with $P$ at $x_{0P} = 0$ and $Q$ at $x_{0Q} = +75\text{ m}$:

- For $P$: $u_P = +15\text{ m/s}$, $a_P = +2\text{ m/s}^2$.
- For $Q$: $u_Q = -25\text{ m/s}$, $a_Q = -4\text{ m/s}^2$.

At the instant they meet, their positions are equal ($x_P = x_Q$):

$$
x_{0P} + u_P t + \frac{1}{2} a_P t^2 = x_{0Q} + u_Q t + \frac{1}{2} a_Q t^2
$$

$$
0 + 15t + \frac{1}{2}(2)t^2 = 75 - 25t + \frac{1}{2}(-4)t^2
$$

$$
15t + t^2 = 75 - 25t - 2t^2
$$

$$
3t^2 + 40t - 75 = 0
$$

Factoring or using the quadratic formula gives $t = \frac{5}{3}\text{ s}$ or $t = -15\text{ s}$. Neglecting the negative value of time, they meet at:

$$
t = \frac{5}{3}\text{ s}
$$

#### Method 2: $P$ Frame

In the frame of $P$, particle $P$ is the origin and remains at rest ($u_{PP} = 0$, $a_{PP} = 0$). We compute the initial velocity and acceleration of $Q$ relative to $P$:

$$
u_{QP} = u_Q - u_P = -25 - 15 = -40\text{ m/s}
$$

$$
a_{QP} = a_Q - a_P = -4 - 2 = -6\text{ m/s}^2
$$

For $Q$ to collide with $P$ (which is at the origin $0$), $Q$ must undergo a relative displacement of $s_{QP} = -75\text{ m}$:

$$
s_{QP} = u_{QP} t + \frac{1}{2} a_{QP} t^2
$$

$$
-75 = -40t + \frac{1}{2}(-6)t^2
$$

$$
3t^2 + 40t - 75 = 0
$$

Solving again yields $t = \frac{5}{3}\text{ s}$ (neglecting $t = -15\text{ s}$). Both frames give the exact same time duration!

---

### Example 2: Vertical Meeting of Two Balls Using Zero Relative Acceleration

A ball $A$ is thrown downward with a speed of $20\text{ m/s}$ from the top of a $150\text{ m}$ high building, and simultaneously another ball $B$ is thrown vertically upward with a speed of $30\text{ m/s}$ from the foot of the building. Find the time after which both balls meet. (Take $g = 10\text{ m/s}^2$.)

**Idea / Strategy:** Both balls are in free fall under the same downward acceleration $g$, so their relative acceleration is zero. Switching to the relative frame eliminates the $t^2$ term completely.

Let upward be the positive direction ($+$) and downward be negative ($-$).

- Acceleration of $A$: $a_A = -g = -10\text{ m/s}^2$.
- Acceleration of $B$: $a_B = -g = -10\text{ m/s}^2$.

Compute the relative acceleration of $B$ with respect to $A$:

$$
a_{BA} = a_B - a_A = (-g) - (-g) = 0
$$

Compute the relative velocity of $B$ with respect to $A$:

$$
v_{BA} = v_B - v_A = (+30) - (-20) = 50\text{ m/s}
$$

Because $a_{BA} = 0$, ball $B$ approaches ball $A$ at a constant relative speed of $50\text{ m/s}$ across the $150\text{ m}$ separation:

$$
t = \frac{s_{BA}}{v_{BA}} = \frac{150\text{ m}}{50\text{ m/s}} = 3\text{ s}
$$

*(Check in Ground frame: $S_1 = 20t + 5t^2$ downward from top and $S_2 = 30t - 5t^2$ upward from foot. Adding them gives $S_1 + S_2 = 50t = 150\text{ m}$, so $t = 3\text{ s}$.)*

---

### Example 3: 2D Relative Velocity (East vs. North)

Objects $A$ and $B$ both have a speed of $10\text{ m/s}$. Object $A$ is moving toward East while object $B$ is moving toward North, starting from the same point. Find the velocity of $A$ relative to $B$.

**Idea / Strategy:** Use $\vec{v}_{AB} = \vec{v}_A - \vec{v}_B$ and solve with both the triangle law (geometric) and component resolution ($\hat{i}, \hat{j}$) to find both magnitude and direction.

#### Method 1: Triangle Law

We want $\vec{v}_{AB} = \vec{v}_A + (-\vec{v}_B)$.

- $\vec{v}_A$ has magnitude $10\text{ m/s}$ pointing **East**.
- $-\vec{v}_B$ has magnitude $10\text{ m/s}$ pointing **South** (opposite to North).

Since East and South are perpendicular ($\theta = 90^\circ$ between $\vec{v}_A$ and $\vec{v}_B$), they form a right-angled triangle:

$$
|\vec{v}_{AB}| = \sqrt{10^2 + 10^2} = 10\sqrt{2}\text{ m/s}
$$

Because both legs are equal ($10\text{ m/s}$), the direction makes an angle of $45^\circ$ South of East (**South-East**).

#### Method 2: Component Resolution

Choose East as $+\hat{i}$ and North as $+\hat{j}$:

$$
\vec{v}_A = 10\hat{i}\text{ m/s}, \qquad \vec{v}_B = 10\hat{j}\text{ m/s}
$$

Subtracting gives:

$$
\vec{v}_{AB} = \vec{v}_A - \vec{v}_B = (10\hat{i} - 10\hat{j})\text{ m/s}
$$

The magnitude is:

$$
|\vec{v}_{AB}| = \sqrt{10^2 + (-10)^2} = 10\sqrt{2}\text{ m/s}
$$

Since the $\hat{i}$ component is $+10$ (East) and the $\hat{j}$ component is $-10$ (South), the direction is $45^\circ$ South of East.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
|---|---|---|
| Relative position | $\vec{r}_{AB} = \vec{r}_A - \vec{r}_B$ | Position of $A$ as seen from $B$ ($\text{m}$) |
| Relative velocity | $\vec{v}_{AB} = \vec{v}_A - \vec{v}_B$ | Velocity of $A$ as seen from $B$ ($\text{m/s}$) |
| Relative acceleration | $\vec{a}_{AB} = \vec{a}_A - \vec{a}_B$ | Acceleration of $A$ as seen from $B$ ($\text{m/s}^2$) |
| Magnitude of difference | $\|\vec{v}_A - \vec{v}_B\| = \sqrt{v_A^2 + v_B^2 - 2v_A v_B \cos\theta}$ | Speed of $A$ relative to $B$ when angle between $\vec{v}_A, \vec{v}_B$ is $\theta$ ($\text{m/s}$) |
| Constant relative acceleration | $\vec{s}_{\text{rel}} = \vec{u}_{\text{rel}} t + \frac{1}{2}\vec{a}_{\text{rel}} t^2$ | Relative displacement over time $t$ ($\text{m}$) |

---

## Common Mistakes and JEE Traps

| Common Mistake (Wrong) | Correct Physics (Right) |
|---|---|
| Writing $\vec{v}_{AB} = \vec{v}_A + \vec{v}_B$ or mixing up the subscript order ($\vec{v}_B - \vec{v}_A$) | Always read $\vec{v}_{AB}$ as "velocity of $A$ with respect to $B$" = $\vec{v}_A - \vec{v}_B$ |
| Using $+2v_A v_B \cos\theta$ inside the square root for relative speed | For vector **subtraction** $\vec{v}_A - \vec{v}_B$, the formula uses a **minus** sign: $\sqrt{v_A^2 + v_B^2 - 2v_A v_B \cos\theta}$ |
| Forgetting to assign opposite signs to opposite directions in 1D | Fix one positive axis first; if $A$ moves right ($+$) and $B$ moves left ($-$), then $v_A - v_B$ adds their speeds |
| Assuming time changes when switching to a moving particle's frame | In non-relativistic mechanics, time duration $\Delta t$ is **frame independent** |

---

## Quick Check (Try It Yourself)

### Question 1
A particle $A$ moves right at $10\text{ m/s}$, particle $B$ moves right at $10\text{ m/s}$ ($100\text{ m}$ ahead of $A$), and particle $C$ moves left at $10\text{ m/s}$. What is the time interval between $C$ meeting $B$ and $C$ meeting $A$?

<details>
<summary>Show Answer & Explanation</summary>

Because $A$ and $B$ move at the same velocity ($10\text{ m/s}$ right), the separation between $A$ and $B$ remains constant at $100\text{ m}$. Relative to $A$ (or $B$), particle $C$ approaches at:

$$
v_{\text{app}} = 10 - (-10) = 20\text{ m/s}
$$

After meeting $B$, particle $C$ must cover the $100\text{ m}$ separation to meet $A$:

$$
t = \frac{100\text{ m}}{20\text{ m/s}} = 5\text{ s}
$$

</details>

### Question 2
Two balls $A$ and $B$ are thrown vertically upward simultaneously from the ground with speeds $5\text{ m/s}$ and $10\text{ m/s}$, respectively ($g = 10\text{ m/s}^2$). What is the separation between them after $1\text{ s}$?

<details>
<summary>Show Answer & Explanation</summary>

Both balls have the same downward acceleration ($-g$), so their relative acceleration is $a_{BA} = (-g) - (-g) = 0$. Their relative velocity is constant:

$$
v_{BA} = 10 - 5 = 5\text{ m/s}
$$

After $t = 1\text{ s}$, the separation is:

$$
s_{BA} = v_{BA} t = 5 \times 1 = 5\text{ m}
$$

</details>

### Question 3
If particle $P$ has velocity $\vec{v}_P = 6\hat{i}\text{ m/s}$ and particle $Q$ has velocity $\vec{v}_Q = 8\hat{j}\text{ m/s}$, what is the speed of $P$ relative to $Q$?

<details>
<summary>Show Answer & Explanation</summary>

Using $\vec{v}_{PQ} = \vec{v}_P - \vec{v}_Q$:

$$\vec{v}_{PQ} = (6\hat{i} - 8\hat{j})\text{ m/s}$$

The relative speed is the magnitude of $\vec{v}_{PQ}$:

$$|\vec{v}_{PQ}| = \sqrt{6^2 + (-8)^2} = \sqrt{36 + 64} = 10\text{ m/s}$$

</details>

