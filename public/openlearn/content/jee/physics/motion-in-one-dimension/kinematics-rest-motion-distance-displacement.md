# Kinematics: Rest, Motion, Distance, and Displacement

## Introduction

Imagine sitting inside a moving train and watching a cup of tea resting on the table in front of you. To you, the cup is completely still. Yet to a friend standing on the platform outside, both you and the cup are speeding past at tens of kilometers per hour. Who is right? Both of you are because motion is never absolute; it always depends on who is watching.

Understanding how to describe where an object is and how its location changes is the starting point of all physics. Before we can analyze why rockets launch, why cricket balls curve, or how cars brake, we first need a precise language to describe motion itself.

**Prerequisites:** Basic familiarity with Cartesian coordinates $(x, y, z)$, unit vectors ($\hat{i}, \hat{j}, \hat{k}$), and elementary geometry (such as the circumference of a circle and the Pythagorean theorem).

---

## Classification of Mechanics: Kinematics vs. Dynamics

When physicists study how objects move, they divide the subject of **Mechanics** into two main branches depending on whether forces are considered or ignored.

```mermaid
flowchart TD
    A[Mechanics] --> B[Kinematics]
    A --> C[Dynamics]
    B --> D[Study of motion without regard to its cause]
    C --> E[Study of forces and their effect on motion]
```

* **Kinematics** (from the Greek word meaning "science of motion") is the branch of mechanics that describes the motion of a particle without going into the cause of motion, such as force or torque. It answers questions like *where* is the particle, *how fast* is it moving, and *how* does its position change over time.
* **Dynamics** is the branch of mechanics that studies forces and their effect on objects in motion answering *why* an object speeds up, slows down, or changes direction.

In this lesson, we focus exclusively on the foundations of **Kinematics**.

---

## Rest and Motion: The Role of the Observer

Before measuring how far something has moved, we must answer a fundamental question: *is it moving at all?*

![Diagram showing an observer with a coordinate reference frame and clock measuring position and time](assets/reference-frame-observer.webp)
*Figure: An observer uses a coordinate reference frame and a clock to determine whether an object's position changes over time.*

Think about two passengers sitting across from each other in a smoothly cruising airplane. Relative to each other, neither passenger changes position as time passes they are at rest with respect to one another. Relative to an observer standing on the ground, however, both passengers are moving rapidly across the sky.

This leads to a core principle: **motion is a combined property of the object and the observer.** There is no meaning of rest or motion without specifying an observer (or reference frame), and **nothing in the universe is in absolute rest or absolute motion.**

* **Rest:** An object is at rest with respect to an observer if its position does not change with time as seen by that observer.
* **Motion:** An object is in motion with respect to an observer if its position changes with time with respect to that observer. This change can happen in two ways: either the object moves, or the observer moves.

---

## Types of Motion

Depending on how many independent coordinates are needed to track a particle's position, motion is classified into one, two, or three dimensions.

### 1-D Motion (One-Dimensional Motion)

When an object's motion can be completely captured along a single straight line, it is called **1-D motion**. Only one coordinate (for example, $x$) changes with time.

* **Example:** A train moving on a straight track.

### 2-D Motion (Two-Dimensional Motion)

When an object's motion can be captured on a flat plane but not along a single straight line, it is called **2-D motion**. Two independent coordinates (for example, $x$ and $y$) are needed to specify its position.

* **Example:** Motion of a cricket ball (or a carrom coin sliding on a board).

### 3-D Motion (Three-Dimensional Motion)

When an object is free to move anywhere in space and its motion cannot be captured even on a single plane, it is called **3-D motion**. All three coordinates ($x, y, z$) are required.

* **Example:** Motion of a kite or a bird flying in the sky (or a fish swimming in an aquarium).

| Type of Motion | Geometric Constraint | Coordinates Needed | Everyday Example |
| :--- | :--- | :--- | :--- |
| 1-D Motion | Along a straight line | 1 coordinate ($x$) | Train moving on a straight track |
| 2-D Motion | Restricted to a plane | 2 coordinates ($x, y$) | Motion of a cricket ball |
| 3-D Motion | Free in space | 3 coordinates ($x, y, z$) | Motion of a kite or bird |

---

## Position Vector: Pinpointing a Particle in Space

To describe motion mathematically, we first need to answer: *"Where is the particle at a particular moment of time?"*

![Position vector drawn from the origin to a point in a Cartesian coordinate plane](assets/position-vector.webp)
*Figure: A position vector drawn from the origin O to a point A in the Cartesian plane.*

The **position** of a particle refers to its location in space at a given instant. To pinpoint this location relative to a chosen origin $O(0, 0, 0)$, we draw an arrow from the origin to the particle's coordinates $(x, y, z)$. This arrow is the **position vector**, denoted by $\vec{r}$.

Using the unit vectors $\hat{i}$, $\hat{j}$, and $\hat{k}$ along the $x$, $y$, and $z$ axes respectively, the position vector in three dimensions is:

$$
\vec{r} = x\hat{i} + y\hat{j} + z\hat{k}
$$

If the particle moves only in a plane (2-D motion) at point $P(x, y)$, the $z$-component is zero, and the position vector simplifies to:

$$
\vec{r} = x\hat{i} + y\hat{j}
$$

---

## Distance vs. Displacement

Once a particle moves from one location to another, there are two distinct ways to measure "how much" it has moved: **distance** and **displacement**. Mixing these up is one of the most common pitfalls in introductory kinematics.

![Diagram comparing a curved distance path with the straight-line displacement vector between two points](content/jee/physics/mathematics-in-physics/assets/distance-vs-displacement.webp)
*Figure: Comparison between distance (actual curved path length) and displacement (straight-line vector from start to end).*

### Displacement Vector

Suppose a particle is at an initial position $\vec{r}_1$ at time $t_1$ and moves along some curved path to a final position $\vec{r}_2$ at time $t_2$. **Displacement** is the change in position of the moving object it is the straight-line vector joining the initial position $\vec{r}_1$ to the final position $\vec{r}_2$:

$$
\Delta \vec{r} = \vec{r}_2 - \vec{r}_1
$$

If $\vec{r}_1 = x_1\hat{i} + y_1\hat{j} + z_1\hat{k}$ and $\vec{r}_2 = x_2\hat{i} + y_2\hat{j} + z_2\hat{k}$, subtracting component by component gives:

$$
\Delta \vec{r} = (x_2 - x_1)\hat{i} + (y_2 - y_1)\hat{j} + (z_2 - z_1)\hat{k}
$$

Because displacement is a vector (it has both magnitude and direction):
* In 1-D motion, displacement **can be positive, negative, or zero** depending on the direction of motion relative to the chosen positive axis.
* If a particle returns to its starting point ($\vec{r}_2 = \vec{r}_1$), its displacement is $\vec{0}$, no matter how long a trip it took.

### Distance

**Distance** is the length of the **actual path** travelled by a particle during a given time interval.

* Distance is a **scalar quantity** (it has magnitude only, no direction).
* Distance **can never be negative**; as a particle moves, the path length only stays the same or increases.
* Because a straight line is the shortest path between any two points, the distance travelled is always greater than or equal to the magnitude of displacement:

$$
\text{Distance} \ge |\Delta \vec{r}|
$$

Equality holds if and only if the particle moves along a straight line without reversing its direction.

| Property | Distance | Displacement |
| :--- | :--- | :--- |
| Definition | Length of the actual path travelled | Vector from initial position to final position |
| Type of Quantity | Scalar | Vector |
| Possible Sign / Value | Always positive or zero (never negative) | Can be positive, negative, or zero |
| Path Dependence | Depends on the exact path taken | Depends only on initial and final positions |
| Relationship | $\text{Distance} \ge |\text{Displacement}|$ | $|\text{Displacement}| \le \text{Distance}$ |

---

## Worked Examples

### Example 1: Comparing Distance and Displacement Along Straight and Semicircular Paths

Ram takes Path 1 (a straight line) to go from point $P$ to point $Q$, which are $100\text{ m}$ apart. Shyam takes Path 2 (a semicircle) to go from the same point $P$ to point $Q$.
1. Find the distance travelled by Ram and Shyam.
2. Find the displacement of Ram and Shyam.

**Idea / Strategy:** Distance equals the actual path length each person walks, whereas displacement depends only on the straight-line separation and direction from the starting point $P$ to the ending point $Q$.

**Step 1: Find the distance travelled by Ram.**
Ram walks directly along the straight line from $P$ to $Q$.

$$
\text{Distance travelled by Ram} = 100\text{ m}
$$

**Step 2: Find the distance travelled by Shyam.**
Shyam walks along a semicircle whose diameter is the straight line $PQ = 100\text{ m}$. Therefore, the radius of the semicircle is:

$$
R = \frac{100\text{ m}}{2} = 50\text{ m}
$$

The length of a semicircular arc is $\pi R$:

$$
\text{Distance travelled by Shyam} = \pi (50\text{ m}) = 50\pi\text{ m}
$$

**Step 3: Find the displacement of both Ram and Shyam.**
Both Ram and Shyam start at $P$ and end at $Q$. The straight-line distance from $P$ to $Q$ is $100\text{ m}$ (directed from $P$ to $Q$).

$$
\text{Displacement of Ram} = 100\text{ m}\text{ (from } P \text{ to } Q\text{)}
$$

$$
\text{Displacement of Shyam} = 100\text{ m}\text{ (from } P \text{ to } Q\text{)}
$$

Notice that even though Shyam walked a longer path ($50\pi\text{ m} \approx 157.1\text{ m}$), his displacement is identical to Ram's ($100\text{ m}$).

---

### Example 2: Finding Position Vectors and Displacement in 3-D Space

A particle starts from point $A(1, 1, 1)\text{ m}$ and reaches point $B(4, 5, 13)\text{ m}$. Find:
1. The initial position vector $\overrightarrow{OA}$.
2. The final position vector $\overrightarrow{OB}$.
3. The displacement vector $\Delta \vec{r}$ and its magnitude.

**Idea / Strategy:** Write each point's coordinates as a position vector from the origin $O(0,0,0)$ using $\hat{i}, \hat{j}, \hat{k}$, and then subtract the initial position vector from the final position vector: $\Delta \vec{r} = \vec{r}_2 - \vec{r}_1$.

**Step 1: Write the initial position vector.**
For point $A(1, 1, 1)\text{ m}$:

$$
\overrightarrow{OA} = \hat{i} + \hat{j} + \hat{k}\text{ m}
$$

**Step 2: Write the final position vector.**
For point $B(4, 5, 13)\text{ m}$:

$$
\overrightarrow{OB} = 4\hat{i} + 5\hat{j} + 13\hat{k}\text{ m}
$$

**Step 3: Compute the displacement vector.**
Subtract the initial position vector from the final position vector:

$$
\Delta \vec{r} = \overrightarrow{OB} - \overrightarrow{OA} = (4 - 1)\hat{i} + (5 - 1)\hat{j} + (13 - 1)\hat{k}\text{ m}
$$

$$
\Delta \vec{r} = 3\hat{i} + 4\hat{j} + 12\hat{k}\text{ m}
$$

**Step 4: Compute the magnitude of displacement.**
Using the 3-D Pythagorean theorem:

$$
|\Delta \vec{r}| = \sqrt{3^2 + 4^2 + 12^2} = \sqrt{9 + 16 + 144} = \sqrt{169} = 13\text{ m}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Position Vector (3-D) | $\vec{r} = x\hat{i} + y\hat{j} + z\hat{k}$ | Location of particle from origin; SI unit: $\text{m}$ |
| Position Vector (2-D) | $\vec{r} = x\hat{i} + y\hat{j}$ | Location in the $x$-$y$ plane; SI unit: $\text{m}$ |
| Displacement Vector | $\Delta \vec{r} = \vec{r}_2 - \vec{r}_1$ | Change in position from $\vec{r}_1$ to $\vec{r}_2$; SI unit: $\text{m}$ |
| Distance vs. Displacement | $\text{Distance} \ge |\Delta \vec{r}|$ | Path length is never less than displacement magnitude |

---

## Common Mistakes and JEE Traps

1. **Confusing Distance with Magnitude of Displacement:**
   * *Wrong:* Assuming $\text{distance} = |\Delta \vec{r}|$ for any motion along a straight line.
   * *Right:* Distance equals $|\Delta \vec{r}|$ only if the particle moves along a straight line **without reversing direction**. If it moves forward $10\text{ m}$ and back $4\text{ m}$ along the same line, $|\Delta \vec{r}| = 6\text{ m}$ while distance $= 14\text{ m}$.

2. **Subtracting in the Wrong Order ($\vec{r}_1 - \vec{r}_2$):**
   * *Wrong:* Writing $\Delta \vec{r} = \vec{r}_{\text{initial}} - \vec{r}_{\text{final}}$, which reverses the direction of the displacement vector.
   * *Right:* Always compute **final minus initial**: $\Delta \vec{r} = \vec{r}_2 - \vec{r}_1$.

3. **Thinking Rest and Motion Are Absolute:**
   * *Wrong:* Saying "a tree on Earth is at absolute rest."
   * *Right:* Rest and motion are always relative to an observer. A tree is at rest relative to an observer standing on Earth, but in motion relative to an observer on the Sun or in a passing car.

---

## Quick Check (Try It Yourself)

1. A cyclist rides along a circular track of radius $R$ and completes exactly half a revolution from point $A$ to the diametrically opposite point $B$. What are the distance travelled and the magnitude of displacement?

<details>
<summary>Show Answer & Explanation</summary>

The distance travelled is the length of the semicircular path:

$$
\text{Distance} = \pi R
$$

The displacement is the straight-line vector from $A$ to $B$, whose magnitude is the diameter of the circle:

$$
|\Delta \vec{r}| = 2R
$$

</details>

2. A particle moves from $P(2, -3, 1)\text{ m}$ to $Q(5, 1, 1)\text{ m}$. Find its displacement vector $\Delta \vec{r}$ and its magnitude.

<details>
<summary>Show Answer & Explanation</summary>

Using $\Delta \vec{r} = \vec{r}_Q - \vec{r}_P$:

$$
\Delta \vec{r} = (5 - 2)\hat{i} + (1 - (-3))\hat{j} + (1 - 1)\hat{k} = 3\hat{i} + 4\hat{j}\text{ m}
$$

The magnitude of displacement is:

$$
|\Delta \vec{r}| = \sqrt{3^2 + 4^2} = \sqrt{9 + 16} = 5\text{ m}
$$

</details>

3. Two passengers, $A$ and $B$, are sitting in a train moving at $60\text{ km/h}$ along a straight track. Is passenger $A$ at rest or in motion?

<details>
<summary>Show Answer & Explanation</summary>

It depends on the observer! Passenger $A$ is **at rest** with respect to passenger $B$ (and the train), because $A$'s position does not change over time relative to $B$. However, passenger $A$ is **in motion** with respect to an observer standing on the ground outside.

</details>

