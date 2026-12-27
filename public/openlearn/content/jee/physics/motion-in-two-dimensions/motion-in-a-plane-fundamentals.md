# Motion in a Plane Fundamentals

## Introduction

Have you ever watched a striker hit a carrom coin across a smooth wooden board? Unlike a train locked onto a straight railway track, the coin glides sideways and forward at the same time, bouncing off edges and tracing paths across a flat surface. That flat-surface motion is **motion in a plane**, or **two-dimensional (2D) motion**.

Understanding 2D motion is the gateway to analyzing projectiles, river-boat crossings, circular motion, and almost every real-world trajectory in physics. Before diving in, you only need two things from earlier chapters: the basic 1D equations of motion for constant acceleration and how to represent a vector using unit vectors $\hat{i}$ and $\hat{j}$.

---

## Classifying Motion: 2D vs. 3D

Before we write any equations, let us be clear about what separates motion in a plane from motion in full space.

- **Two-Dimensional (2D) Motion:** When the motion of an object is restricted within a single plane, it is said to undergo 2D motion. Because it stays on a flat surface, we can study it as **two independent 1D motions** one along the $x$-axis and the other along the $y$-axis.
  - **Example:** Motion of a carrom coin on a carrom board.
- **Three-Dimensional (3D) Motion:** When the motion of an object is permitted all over space (not confined to a single plane), it is said to undergo 3D motion. We study it as **three independent 1D motions** along the $x$-axis, $y$-axis, and $z$-axis.
  - **Example:** Motion of a fish swimming in an aquarium.

---

## Galileo's Principle of Independence

How can a curved 2D path possibly be broken into two simple straight-line motions? The answer lies in **Galileo's Statement**:

> **Galileo's Statement:** Two perpendicular directions of motion are completely independent of each other. In other words, any vector quantity directed along one direction remains unaffected by a vector perpendicular to it.

Intuitively, think about the shadow of a carrom coin cast onto two perpendicular walls of the board. The projection of the $x$-axis onto the $y$-axis is zero, and vice versa. Pushing the coin purely along the $y$-direction changes its $y$-velocity, but it has zero effect on its $x$-velocity.

Because of this independence, 2D motion is simply a **vector superposition** of two 1D motions along the $x$ and $y$ directions.

### Time: The Common Scalar Link

If the $x$-motion and $y$-motion never interfere with each other, how do they stay connected to describe the same particle?

They are linked by **time ($t$)**. Time is a scalar quantity it has no direction and it flows identically for both axes. Time is the **only parameter common** to both the $x$ and $y$ components of motion. Whenever you solve for $t$ using information along one axis, you can immediately use that exact same $t$ in the equations for the other axis.

---

## Describing Position, Velocity, and Acceleration in 2D

### Position Vector in a Plane

To locate a particle $P$ on a flat plane, we first pick an origin $O$ and draw perpendicular $x$ and $y$ axes. If the particle is at coordinates $(x, y)$, its **position vector** $\vec{r}$ from the origin is written by combining its horizontal and vertical displacements:

![Position vector from the origin to a point in the 2D Cartesian plane](content/jee/physics/motion-in-one-dimension/assets/position-vector.webp)
*Figure: A position vector in the 2D Cartesian plane connecting the origin to a point specified by its x and y coordinates.*

$$
\vec{r} = x\hat{i} + y\hat{j}
$$

By the Pythagorean theorem, the distance of the particle from the origin the **magnitude** of the position vector is:

$$
|\vec{r}| = \sqrt{x^2 + y^2}
$$

### Resolving Motion into Independent Components

Just as position splits into $x$ and $y$ coordinates, **velocity** and **acceleration** also split into independent $x$ and $y$ components. Each component obeys the exact same calculus definitions you learned in 1D motion:

![Decomposition of a 2D vector into perpendicular x and y components](assets/vector-components.webp)
*Figure: Resolving a 2D vector into its two mutually perpendicular components along the x and y axes.*

| Quantity | Along $x$-axis | Along $y$-axis |
| :--- | :--- | :--- |
| **Position** | $x$ | $y$ |
| **Velocity** | $v_x = \frac{dx}{dt}$ | $v_y = \frac{dy}{dt}$ |
| **Acceleration** | $a_x = \frac{dv_x}{dt} = v_x\frac{dv_x}{dx}$ | $a_y = \frac{dv_y}{dt} = v_y\frac{dv_y}{dy}$ |

Notice that $x$, $v_x$, and $a_x$ talk only to each other, while $y$, $v_y$, and $a_y$ talk only to each other.

---

## The 5-Step Procedure to Analyze 2D Motion

Whenever you face a 2D kinematics problem no matter how complex the curved path looks follow this systematic 5-step procedure:

```mermaid
flowchart TD
    A["1. Choose an origin and establish positive x and y axes"] --> B["2. Resolve every given vector along x and y axes"]
    B --> C["3. Tabulate all data separately for x and y"]
    C --> D["4. Apply suitable 1D equations of motion along x and y separately"]
    D --> E["5. Relate the two motions using the common time variable t"]
```

Let us walk through what each step means in practice:

1. **Choose an origin and establish the positive sense of $x$ and $y$ axes.** Pick a convenient starting point as $(0, 0)$ and decide which directions are $+x$ and $+y$.
2. **Resolve every given vector along the $x$ and $y$ axes.** Break initial velocity $\vec{u}$, acceleration $\vec{a}$, and displacement $\Delta\vec{r}$ into $(u_x, u_y)$, $(a_x, a_y)$, and $(\Delta x, \Delta y)$.
3. **Tabulate every single piece of data separately for $x$ and $y$.** Write two clean columns one for $x$, one for $y$ so you never mix horizontal and vertical numbers.
4. **Apply suitable equations of motion along $x$ and $y$ separately.** Treat each column as an independent 1D problem.
5. **Relate the two, as the time variable is common for both.** Use $t$ to bridge what you found on one axis to solve for what is missing on the other.

---

## Constant-Acceleration Equations in 2D

Suppose a particle moves in a plane with initial velocity $\vec{u} = u_x\hat{i} + u_y\hat{j}$ and **constant acceleration** $\vec{a} = a_x\hat{i} + a_y\hat{j}$. Because $a_x$ and $a_y$ are both constant, we can apply the standard 1D constant-acceleration equations independently along each axis, and then recombine them into resultant vectors:

| Equation Type | $x$-axis | $y$-axis | Resultant Vector Form |
| :--- | :--- | :--- | :--- |
| **Velocity–Time** | $v_x = u_x + a_x t$ | $v_y = u_y + a_y t$ | $\vec{v} = v_x\hat{i} + v_y\hat{j}$, where $\|\vec{v}\| = \sqrt{v_x^2 + v_y^2}$ |
| **Displacement–Time** | $\Delta x = u_x t + \frac{1}{2}a_x t^2$ | $\Delta y = u_y t + \frac{1}{2}a_y t^2$ | $\vec{r} = x\hat{i} + y\hat{j}$, where $\|\vec{r}\| = \sqrt{x^2 + y^2}$ |
| **Velocity–Displacement** | $v_x^2 = u_x^2 + 2a_x\Delta x$ | $v_y^2 = u_y^2 + 2a_y\Delta y$ | Applied component-wise along $x$ and $y$ |

---

## Worked Examples

### Example 1: Constant Acceleration in Vector Form

A particle has initial velocity $\vec{u} = 2\hat{i} + 3\hat{j}\text{ m/s}$ and constant acceleration $\vec{a} = 4\hat{i} + 2\hat{j}\text{ m/s}^2$. Find:
(a) Velocity $\vec{v}$ at $t = 2\text{ s}$
(b) Displacement $\vec{s}$ from $t = 0$ to $t = 2\text{ s}$

**Idea / Strategy:** Tabulate the $x$ and $y$ components separately, apply the 1D constant-acceleration equations to each axis using the common time $t = 2\text{ s}$, and then recombine into $\hat{i}$ and $\hat{j}$ vector form.

**Step 1: Tabulate the $x$ and $y$ data separately.**

| Parameter | $x$-direction | $y$-direction |
| :--- | :--- | :--- |
| Initial velocity | $u_x = 2\text{ m/s}$ | $u_y = 3\text{ m/s}$ |
| Acceleration | $a_x = 4\text{ m/s}^2$ | $a_y = 2\text{ m/s}^2$ |
| Time | $t = 2\text{ s}$ | $t = 2\text{ s}$ |

**Step 2: Find the velocity components at $t = 2\text{ s}$.**

Along the $x$-axis:

$$
v_x = u_x + a_x t = 2 + 4 \times 2 = 10\text{ m/s}
$$

Along the $y$-axis:

$$
v_y = u_y + a_y t = 3 + 2 \times 2 = 7\text{ m/s}
$$

Combining the components gives the resultant velocity vector:

$$
\vec{v} = 10\hat{i} + 7\hat{j}\text{ m/s}
$$

**Step 3: Find the displacement components from $0$ to $2\text{ s}$.**

Using $s = \left(\frac{u + v}{2}\right)t$ along each axis:

$$
s_x = \left(\frac{u_x + v_x}{2}\right)t = \left(\frac{2 + 10}{2}\right) \times 2 = 12\text{ m}
$$

$$
s_y = \left(\frac{u_y + v_y}{2}\right)t = \left(\frac{3 + 7}{2}\right) \times 2 = 10\text{ m}
$$

Combining the components gives the displacement vector:

$$
\vec{s} = 12\hat{i} + 10\hat{j}\text{ m}
$$

---

### Example 2: Time-Varying Position Vector (Calculus in 2D)

The position vector of a particle varying with time is given as $\vec{r} = 6t\hat{i} + (8t - 4t^2)\hat{j}$ (in SI units). Find:
(a) Velocity $\vec{v}$ as a function of time
(b) Acceleration $\vec{a}$
(c) Speed of projection (at $t = 0$)
(d) Velocity $\vec{v}$ when $y = 0$ after $t = 0$

**Idea / Strategy:** Compare $\vec{r}$ with $x\hat{i} + y\hat{j}$ to extract $x(t)$ and $y(t)$, differentiate each independently with respect to $t$, and use $t$ as the common parameter to connect $y = 0$ to $\vec{v}$.

**Step 1: Extract $x(t)$ and $y(t)$ and differentiate.**

Comparing with $\vec{r} = x\hat{i} + y\hat{j}$:

$$
x = 6t \quad \text{and} \quad y = 8t - 4t^2
$$

Differentiating with respect to $t$ gives the velocity components:

$$
v_x = \frac{dx}{dt} = 6\text{ m/s}, \quad v_y = \frac{dy}{dt} = 8 - 8t\text{ m/s}
$$

Differentiating once more gives the acceleration components:

$$
a_x = \frac{dv_x}{dt} = 0\text{ m/s}^2, \quad a_y = \frac{dv_y}{dt} = -8\text{ m/s}^2
$$

**Step 2: Write $\vec{v}$ and $\vec{a}$ in vector form.**

(a) Velocity at time $t$:

$$
\vec{v} = 6\hat{i} + (8 - 8t)\hat{j}\text{ m/s}
$$

(b) Acceleration:

$$
\vec{a} = -8\hat{j}\text{ m/s}^2
$$

**Step 3: Find the speed of projection at $t = 0$.**

(c) Substituting $t = 0$ into $\vec{v}$ gives the initial velocity $\vec{v}_0 = 6\hat{i} + (8 - 8 \times 0)\hat{j} = 6\hat{i} + 8\hat{j}\text{ m/s}$. Its magnitude is:

$$
|\vec{v}_0| = \sqrt{6^2 + 8^2} = \sqrt{36 + 64} = 10\text{ m/s}
$$

**Step 4: Find $\vec{v}$ when $y = 0$ after $t = 0$.**

(d) Set $y = 0$:

$$
8t - 4t^2 = 0 \implies 4t(2 - t) = 0
$$

This gives $t = 0\text{ s}$ (launch) and $t = 2\text{ s}$ (return to $y = 0$). Substituting $t = 2\text{ s}$ into $\vec{v}$:

$$
\vec{v} = 6\hat{i} + (8 - 8 \times 2)\hat{j} = 6\hat{i} - 8\hat{j}\text{ m/s}
$$

---

### Example 3: Non-Zero Initial Position Vector

The position of a particle at time $t = 0$ is $P(-1, 2, -1)$. It starts moving with an initial velocity $\vec{u} = 3\hat{i} + 4\hat{j}\text{ m/s}$ and a uniform acceleration $\vec{a} = (-4\hat{i} + 3\hat{j})\text{ m/s}^2$. Find the final position and the magnitude of displacement after $4\text{ s}$.

**Idea / Strategy:** Separate the motion into $x$ and $y$ components to find the displacement $\Delta\vec{s} = \vec{u}t + \frac{1}{2}\vec{a}t^2$, add it to the initial position vector $\vec{s}_i$ to get $\vec{s}_f$, and compute $|\Delta\vec{s}|$.

**Step 1: List the initial position and motion components.**

The initial position vector is $\vec{s}_i = -\hat{i} + 2\hat{j} - \hat{k}\text{ m}$. For the velocity and acceleration:

| Component | $x$-axis | $y$-axis |
| :--- | :--- | :--- |
| Initial velocity | $u_x = 3\text{ m/s}$ | $u_y = 4\text{ m/s}$ |
| Acceleration | $a_x = -4\text{ m/s}^2$ | $a_y = 3\text{ m/s}^2$ |

**Step 2: Compute the displacement $\Delta\vec{s}$ after $t = 4\text{ s}$.**

Using $\Delta\vec{s} = \vec{u}t + \frac{1}{2}\vec{a}t^2$:

$$
\Delta\vec{s} = (3\hat{i} + 4\hat{j}) \times 4 + \frac{1}{2}(-4\hat{i} + 3\hat{j}) \times 4^2
$$

$$
\Delta\vec{s} = (12\hat{i} + 16\hat{j}) + (-32\hat{i} + 24\hat{j}) = -20\hat{i} + 40\hat{j}\text{ m}
$$

**Step 3: Find the final position and the magnitude of displacement.**

The final position vector is $\vec{s}_f = \vec{s}_i + \Delta\vec{s}$:

$$
\vec{s}_f = (-\hat{i} + 2\hat{j} - \hat{k}) + (-20\hat{i} + 40\hat{j}) = -21\hat{i} + 42\hat{j} - \hat{k}\text{ m}
$$

The magnitude of displacement is:

$$
|\Delta\vec{s}| = \sqrt{(-20)^2 + 40^2} = \sqrt{400 + 1600} = \sqrt{2000} = 20\sqrt{5}\text{ m}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| **Position vector** | $\vec{r} = x\hat{i} + y\hat{j}$ | Location in $x$-$y$ plane ($\text{m}$) |
| **Position magnitude** | $\|\vec{r}\| = \sqrt{x^2 + y^2}$ | Distance from origin ($\text{m}$) |
| **Velocity components** | $v_x = \frac{dx}{dt},\; v_y = \frac{dy}{dt}$ | Instantaneous rates of change ($\text{m/s}$) |
| **Acceleration components** | $a_x = \frac{dv_x}{dt},\; a_y = \frac{dv_y}{dt}$ | Instantaneous acceleration components ($\text{m/s}^2$) |
| **Resultant velocity** | $\vec{v} = v_x\hat{i} + v_y\hat{j},\; \|\vec{v}\| = \sqrt{v_x^2 + v_y^2}$ | Total velocity and speed ($\text{m/s}$) |
| **2D constant acceleration ($x$)** | $v_x = u_x + a_x t$, $\Delta x = u_x t + \frac{1}{2}a_x t^2$, $v_x^2 = u_x^2 + 2a_x\Delta x$ | Independent $x$-axis equations |
| **2D constant acceleration ($y$)** | $v_y = u_y + a_y t$, $\Delta y = u_y t + \frac{1}{2}a_y t^2$, $v_y^2 = u_y^2 + 2a_y\Delta y$ | Independent $y$-axis equations |

---

## Common Mistakes and JEE Traps

1. **Mixing $x$ and $y$ components in the same equation**
   - **Wrong:** Plugging $u_x$ and $a_y$ into $v = u + at$ or using total speed $u$ directly in $\Delta y = ut + \frac{1}{2}a_y t^2$.
   - **Right:** Keep $x$-quantities strictly in $x$-equations and $y$-quantities strictly in $y$-equations. Only **time ($t$)** is shared between the two columns.

2. **Confusing final position $\vec{s}_f$ with displacement $\Delta\vec{s}$**
   - **Wrong:** Computing $|\vec{s}_f|$ when the question asks for the magnitude of displacement from a non-zero starting point.
   - **Right:** Displacement is $\Delta\vec{s} = \vec{s}_f - \vec{s}_i = \vec{u}t + \frac{1}{2}\vec{a}t^2$. Only when the particle starts at the origin ($\vec{s}_i = \vec{0}$) does $\vec{s}_f$ equal $\Delta\vec{s}$.

3. **Thinking perpendicular acceleration changes perpendicular velocity**
   - **Wrong:** Assuming that a large acceleration along the $y$-axis must speed up or slow down the $x$-component of velocity.
   - **Right:** By Galileo's statement, perpendicular directions are independent $a_y$ has zero projection on the $x$-axis and cannot change $v_x$.

---

## Quick Check (Try It Yourself)

1. A particle moves in a plane with $x(t) = 3t^2\text{ m}$ and $y(t) = 4t\text{ m}$. What is its speed at $t = 1\text{ s}$?

<details>
<summary>Show Answer & Explanation</summary>

Differentiate $x(t)$ and $y(t)$ with respect to $t$:

$$
v_x = \frac{dx}{dt} = 6t, \quad v_y = \frac{dy}{dt} = 4
$$

At $t = 1\text{ s}$, $v_x = 6\text{ m/s}$ and $v_y = 4\text{ m/s}$. Thus, the speed is:

$$
|\vec{v}| = \sqrt{v_x^2 + v_y^2} = \sqrt{6^2 + 4^2} = \sqrt{52} = 2\sqrt{13}\text{ m/s}
$$

</details>

2. A particle starts from the origin with initial velocity $\vec{u} = 5\hat{i}\text{ m/s}$ and constant acceleration $\vec{a} = 3\hat{j}\text{ m/s}^2$. What is its $x$-component of velocity after $4\text{ s}$?

<details>
<summary>Show Answer & Explanation</summary>

Here $u_x = 5\text{ m/s}$ and $a_x = 0\text{ m/s}^2$ because the acceleration is purely along the $y$-axis. By Galileo's statement, $a_y$ does not affect $v_x$:

$$
v_x = u_x + a_x t = 5 + 0 \times 4 = 5\text{ m/s}
$$

</details>

3. A particle starts at $(2, -1)\text{ m}$ and undergoes a displacement $\Delta\vec{r} = 3\hat{i} + 5\hat{j}\text{ m}$. What is its final distance from the origin?

<details>
<summary>Show Answer & Explanation</summary>

First find the final position vector $\vec{r}_f = \vec{r}_i + \Delta\vec{r}$:

$$
\vec{r}_f = (2\hat{i} - \hat{j}) + (3\hat{i} + 5\hat{j}) = 5\hat{i} + 4\hat{j}\text{ m}
$$

The distance from the origin is the magnitude of $\vec{r}_f$:

$$
|\vec{r}_f| = \sqrt{5^2 + 4^2} = \sqrt{25 + 16} = \sqrt{41}\text{ m}
$$

</details>

