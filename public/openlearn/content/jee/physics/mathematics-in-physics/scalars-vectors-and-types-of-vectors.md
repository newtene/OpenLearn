# Scalars, Vectors, and Types of Vectors

## Introduction

Imagine giving a friend directions to a hidden treasure: saying "walk $50\text{ m}$" is not enough, because they would not know *which way* to go. In physics, many quantities like mass or temperature are completely described by a single number and a unit, while others like displacement, velocity, and force require both a size and a direction to make physical sense.

Understanding how to distinguish, represent, and classify these quantities is the foundation for every topic in mechanics, electromagnetism, and beyond. Before diving in, you only need basic familiarity with everyday geometry (angles in degrees and radians, and right-angled triangles) and ordinary arithmetic.

---

## Scalar Quantities

In everyday life, when you buy $2\text{ kg}$ of apples or wait $10\text{ s}$ at a traffic light, direction plays no role. Such quantities are the simplest type of physical measurement.

A **scalar quantity** is a physical quantity that can be described completely by its **magnitude only** and does not require a direction. Because scalars have no directional character, they obey the **ordinary rules of algebra** (simple addition, subtraction, multiplication, and division).

**Examples of scalar quantities:**
- Distance
- Mass
- Time
- Speed
- Density
- Volume
- Temperature

---

## Vector Quantities

Now consider pushing a box with a force of $10\text{ N}$: pushing it forward moves it forward, while pushing it upward lifts it. Here, the *direction* of the push is just as important as its strength. However, having a magnitude and a direction is still not enough by itself to make a quantity a vector it must also combine the way arrows do in space.

A physical quantity is called a **vector quantity** if, in addition to having magnitude, it satisfies all three of the following conditions:
1. It has a **specified direction**.
2. It obeys the **commutative law of addition**:

$$
\vec{A} + \vec{B} = \vec{B} + \vec{A}
$$

3. It obeys the **rules of vector algebra**.

If any one of these conditions is not satisfied, the physical quantity cannot be a vector.

### The Direction Trap: Electric Current

If a physical quantity is a vector, it definitely has a direction. However, the converse may or may not be true just because a quantity has a direction does not automatically make it a vector.

For example, **electric current** has both magnitude and a direction (along the wire), yet it is **not a vector** because it does not obey the rules of vector algebra (currents at a junction add like ordinary numbers, not like geometric arrows).

**Examples of vector quantities:**
- Displacement
- Velocity
- Acceleration
- Force

| Property | Scalar Quantity | Vector Quantity |
| :--- | :--- | :--- |
| **Magnitude** | Yes | Yes |
| **Specified Direction** | No | Yes |
| **Algebraic Rules** | Obeys ordinary algebra | Obeys vector algebra and $\vec{A} + \vec{B} = \vec{B} + \vec{A}$ |
| **Examples** | Distance, mass, time, speed, density, volume, temperature | Displacement, velocity, acceleration, force |

---

## Representation of a Vector

To visualize and work with vectors on paper, we represent a vector by a **line segment headed with an arrow**.

![Arrow representing a vector directed from initial point A to terminal point B](assets/vector-representation.webp)
*Figure: A vector represented as a directed line segment from initial point A (tail) to terminal point B (head), where length indicates magnitude and the arrowhead indicates direction.*

- The **length** of the line is proportional to the **magnitude** of the vector.
- The **arrow** indicates the **direction** of the vector.

If the arrow starts at point $P$ and ends at point $Q$:
- $P$ is called the **tail** (initial point).
- $Q$ is called the **head** (terminal point).
- The vector is written as $\vec{A} = \overrightarrow{PQ}$, and its magnitude is written as $|\vec{A}|$ or simply $A$.

---

## Invariance of a Vector Under Translation and Rotation

A vector represents a physical quantity in space such as a wind velocity of $20\text{ km/h}$ due East. Whether you measure that wind from the ground or from a tilted coordinate grid, the wind itself has not changed.

### Parallel Translation of a Vector

If a vector is displaced **parallel to itself** (keeping its length and direction unchanged), the vector **does not change**. Thus, if $\vec{A}$, $\vec{B}$, and $\vec{C}$ have the same length and point in the same direction at different locations, then:

$$
\vec{A} = \vec{B} = \vec{C}
$$

### Rotation of a Vector

If a vector is rotated through an angle **other than a multiple of $2\pi$ (or $360^\circ$)**, its direction changes, so the vector **changes** ($\vec{A} \neq \vec{B}$). Only a rotation by an integer multiple of $2\pi$ brings the vector back to itself.

### Translation or Rotation of the Frame of Reference

If the **frame of reference** (the coordinate axes) is translated or rotated, the vector itself **does not change**, although its **components** along the new axes may change.

---

## Angle Between Two Vectors

When two vectors are drawn far apart on a page, or when the head of one meets the tail of the other, it is easy to misread the angle between them. To measure the angle consistently, we always bring them to a common reference point without changing either vector.

![Two vectors meeting at a common tail with the angle between them marked](assets/angle-between-vectors.webp)
*Figure: Two vectors placed tail-to-tail at a common point, showing the smaller angle between their directions.*

The **angle between two vectors** is the **smaller of the two angles** between them when they are placed **tail-to-tail** or **head-to-head** by displacing either vector parallel to itself. Because we always take the smaller angle, the angle $\theta$ between any two vectors always lies in the range:

$$
0 \le \theta \le \pi \quad (\text{or } 0^\circ \le \theta \le 180^\circ)
$$

---

## Types of Vectors

Depending on their magnitudes, directions, and spatial arrangement, vectors are classified into several standard types.

### Parallel Vectors

Vectors that have the **same direction** are called **parallel vectors**. The angle between two parallel vectors is always $0^\circ$.

### Equal Vectors

Vectors that have **equal magnitude**, the **same direction**, and represent the **same physical quantity** are called **equal vectors** ($\vec{A} = \vec{B}$).

### Anti-Parallel Vectors

Vectors that have **opposite directions** are called **anti-parallel vectors**. The angle between two anti-parallel vectors is always $180^\circ$.

### Negative (or Opposite) Vectors

Vectors that have **equal magnitude** but **opposite directions** are called **negative vectors** of each other. For two points $A$ and $B$, the vectors $\overrightarrow{AB}$ and $\overrightarrow{BA}$ are negative vectors:

$$
\overrightarrow{AB} = -\overrightarrow{BA}
$$

### Co-Initial Vectors

Vectors that have the **same initial point** (all tails start at the same point) are called **co-initial vectors**.

### Collinear Vectors

Vectors **lying along the same line** (or parallel lines) are known as **collinear vectors**. The angle between two collinear vectors is either $0^\circ$ (same direction) or $180^\circ$ (opposite directions).

### Coplanar Vectors

Vectors **located in the same plane** are called **coplanar vectors**. Note that **any two vectors are always coplanar** (you can always pass a single flat plane through two vectors).

### Concurrent Vectors

Vectors whose lines of action **pass through a common point** are called **concurrent vectors**.

### Null or Zero Vector

A vector having **zero magnitude** is called a **null vector** (or **zero vector**), denoted by $\vec{0}$. Because it has no length, the direction of a null vector is **indeterminate**.

Since the sum of two vectors is always a vector, adding a vector to its negative gives a null vector:

$$
\vec{A} + (-\vec{A}) = \vec{0}
$$

### Unit Vector

A vector having **unit magnitude** ($|\hat{A}| = 1$) is called a **unit vector**. It is used purely to **specify the direction** of a vector and is represented by $\hat{A}$ (read as "$A$ cap", "$A$ hat", or "$A$ caret").

![Vector a alongside its corresponding unit vector a-hat of length 1 in the same direction](assets/unit-vector-normalization.webp)
*Figure: A vector a and its corresponding unit vector â, which retains the direction of a while having a magnitude of 1.*

To strip away the magnitude of $\vec{A}$ and keep only its direction, we divide the vector by its magnitude:

$$
\hat{A} = \frac{\vec{A}}{|\vec{A}|}
$$

Rearranging this gives a fundamental way to write any vector as its magnitude times its direction:

$$
\vec{A} = A\hat{A} = |\vec{A}|\hat{A}
$$

### Base Vectors

In a three-dimensional $XYZ$ coordinate frame, there are three special unit vectors $\hat{i}$, $\hat{j}$, and $\hat{k}$ used to indicate the positive $X$, $Y$, and $Z$ directions, respectively. These are called **base vectors**, and they are **mutually perpendicular** to each other.

![3D Cartesian coordinate axes x, y, and z with mutually perpendicular unit base vectors i, j, and k](assets/cartesian-base-vectors-ijk.webp)
*Figure: A three-dimensional Cartesian coordinate frame showing the mutually perpendicular unit base vectors i, j, and k along the positive x, y, and z axes.*

| Type of Vector | Defining Condition | Angle / Key Formula |
| :--- | :--- | :--- |
| **Parallel** | Same direction | $\theta = 0^\circ$ |
| **Equal** | Same magnitude, same direction, same physical quantity | $\vec{A} = \vec{B}$ |
| **Anti-Parallel** | Opposite directions | $\theta = 180^\circ$ |
| **Negative / Opposite** | Equal magnitude, opposite direction | $\overrightarrow{AB} = -\overrightarrow{BA}$ |
| **Co-Initial** | Same initial point (common tail) |   |
| **Collinear** | Lie along the same line | $\theta = 0^\circ$ or $180^\circ$ |
| **Coplanar** | Located in the same plane | Two vectors are always coplanar |
| **Concurrent** | Pass through a common point |   |
| **Null / Zero** | Magnitude is zero; direction is indeterminate | $\vec{A} + (-\vec{A}) = \vec{0}$ |
| **Unit** | Magnitude is $1$; specifies direction | $\hat{A} = \frac{\vec{A}}{|\vec{A}|}$ |
| **Base** | Unit vectors along $X, Y, Z$ axes | $\hat{i}, \hat{j}, \hat{k}$ (mutually perpendicular) |

---

## Multiplication of a Vector by a Scalar

What happens when you stretch, shrink, or flip a vector without changing its line of action? That is exactly what multiplying a vector $\vec{A}$ by a scalar $\lambda$ does.

- **If $\lambda > 0$ (positive scalar):** Multiplying $\vec{A}$ by $\lambda$ gives a vector $\vec{B} = \lambda\vec{A}$ whose magnitude is scaled by $\lambda$ ($|\vec{B}| = \lambda|\vec{A}|$) and whose **direction is the same** as $\vec{A}$. For example, $2\vec{A}$ has twice the magnitude of $\vec{A}$ in the same direction, and $\frac{\vec{A}}{2}$ has half the magnitude in the same direction.
- **If $\lambda < 0$ (negative scalar):** Multiplying $\vec{A}$ by $\lambda$ gives a vector $\vec{B} = \lambda\vec{A}$ whose magnitude is $|\lambda|$ times $|\vec{A}|$ and whose **direction is opposite** to $\vec{A}$. For example, $\vec{D} = -\vec{A}$ has the same magnitude as $\vec{A}$ but points in the opposite direction.

---

## Worked Examples

### Example 1: Multiplying Acceleration by Mass (Easy)

A body of mass $m = 3\text{ kg}$ experiences an acceleration $\vec{a}$ such that the force is $\vec{F} = m\vec{a}$. Find the magnitude and direction of $\vec{F}$ if:
(i) $\vec{a} = 3\text{ m/s}^2$ Eastwards
(ii) $\vec{a} = -4\text{ m/s}^2$ Northwards

**Idea / Strategy:** Here $m = 3\text{ kg}$ is a positive scalar ($\lambda > 0$), so $\vec{F}$ has the same direction as $\vec{a}$ and magnitude $m|\vec{a}|$. In part (ii), the negative sign in $\vec{a}$ reverses the direction from Northwards to Southwards.

**Solution:**
1. For $\vec{a} = 3\text{ m/s}^2$ Eastwards:

$$
\vec{F} = m\vec{a} = 3 \times 3\text{ N Eastwards} = 9\text{ N Eastwards}
$$

2. For $\vec{a} = -4\text{ m/s}^2$ Northwards:

$$
\vec{F} = m\vec{a} = 3 \times (-4)\text{ N Northwards} = -12\text{ N Northwards} = 12\text{ N Southwards}
$$

---

### Example 2: Angle Between Rearranged Vectors (Medium)

Two vectors $\vec{A}$ and $\vec{C}$ are drawn such that, after parallel translation to bring their tails together, $\vec{A}$ lies along a reference direction and $\vec{C}$ is oriented $30^\circ$ past the perpendicular to $\vec{A}$ (forming an obtuse angle). Find the angle between $\vec{A}$ and $\vec{C}$.

**Idea / Strategy:** Displacing vectors parallel to themselves does not change them. Place the tails of $\vec{A}$ and $\vec{C}$ at a common point and add the angular parts making up the smaller angle between them.

**Solution:**
By rearranging the vectors parallel to themselves so that their tails coincide, the angle between $\vec{A}$ and $\vec{C}$ is the sum of the right angle ($90^\circ$) and the additional $30^\circ$ tilt:

$$
\theta = 30^\circ + 90^\circ = 120^\circ
$$

Since $0^\circ \le 120^\circ \le 180^\circ$, the angle between $\vec{A}$ and $\vec{C}$ is $120^\circ$.

---

### Example 3: Angles Between Sides of a Regular Hexagon (Medium)

Six vectors $\vec{A}, \vec{B}, \vec{C}, \vec{D}, \vec{E}, \vec{F}$ represent the six sides of a regular hexagon taken in order (head-to-tail around the perimeter). Find the angle between:
(a) $\vec{A}$ and $\vec{B}$
(b) $\vec{A}$ and $\vec{C}$

**Idea / Strategy:** A regular hexagon has interior angles of $120^\circ$ and exterior angles of $60^\circ$. Because the vectors are currently head-to-tail, we must translate them parallel to themselves so they are **tail-to-tail** before reading the angle.

**Solution:**
**(a) Angle between $\vec{A}$ and $\vec{B}$:**
Extend the line of $\vec{A}$ forward beyond its head (which is equivalent to shifting $\vec{A}$ parallel to itself so its tail meets the tail of $\vec{B}$). Since the interior angle of the regular hexagon is $120^\circ$, the exterior angle between the forward direction of $\vec{A}$ and $\vec{B}$ is:

$$
\theta_{AB} = 180^\circ - 120^\circ = 60^\circ
$$

**(b) Angle between $\vec{A}$ and $\vec{C}$:**
Each successive side in a regular hexagon turns by an exterior angle of $60^\circ$. Shifting $\vec{C}$ parallel to itself so its tail coincides with the tail of $\vec{A}$, $\vec{C}$ is rotated by two exterior turns relative to $\vec{A}$:

$$
\theta_{AC} = 60^\circ + 60^\circ = 120^\circ
$$

---

### Example 4: Unit Vectors, Scalar Scaling, and Frame Invariance (JEE Level)

A vector $\vec{A}$ has magnitude $5\text{ units}$ and points along the positive $X$-axis. A second vector is defined as $\vec{B} = -2\vec{A}$.
(a) Express $\vec{A}$ and $\vec{B}$ in terms of the base vector $\hat{i}$.
(b) Find the unit vector $\hat{B}$ along $\vec{B}$ and the angle between $\vec{A}$ and $\vec{B}$.
(c) If the coordinate frame is rotated by $45^\circ$, does the angle between $\vec{A}$ and $\vec{B}$ change?

**Idea / Strategy:** Use $\vec{A} = |\vec{A}|\hat{A}$ with $\hat{i}$ along $+X$, apply scalar multiplication for $\lambda = -2 < 0$, compute $\hat{B} = \frac{\vec{B}}{|\vec{B}|}$, and apply the rule for frame rotation invariance.

**Solution:**
**(a)** Since $\vec{A}$ has magnitude $5$ along the positive $X$-axis (whose base vector is $\hat{i}$):

$$
\vec{A} = 5\hat{i}
$$

Multiplying by $\lambda = -2$:

$$
\vec{B} = -2\vec{A} = -2(5\hat{i}) = -10\hat{i}
$$

**(b)** The magnitude of $\vec{B}$ is $|\vec{B}| = 10$. Therefore, the unit vector in the direction of $\vec{B}$ is:

$$
\hat{B} = \frac{\vec{B}}{|\vec{B}|} = \frac{-10\hat{i}}{10} = -\hat{i}
$$

Since $\vec{A}$ points along $+\hat{i}$ and $\vec{B}$ points along $-\hat{i}$, they are **anti-parallel vectors**, so the angle between them is $180^\circ$.

**(c)** When the frame of reference is rotated, the components of $\vec{A}$ and $\vec{B}$ along the new axes will change, but the vectors themselves **do not change**. Therefore, the angle between $\vec{A}$ and $\vec{B}$ remains unchanged at $180^\circ$.

---

![Scalar multiplication vectors](assets/scalar-multiplication-vectors.webp)
*Figure: Scalar multiplication vectors.*

## Quick Formula Summary

| Quantity / Concept | Formula | Meaning / Units / Notes |
| :--- | :--- | :--- |
| **Magnitude of $\vec{A}$** | $|\vec{A}|$ or $A$ | Non-negative scalar length of the vector |
| **Angle between vectors** | $0 \le \theta \le \pi$ | Smaller angle when placed tail-to-tail or head-to-head |
| **Negative vector** | $\overrightarrow{AB} = -\overrightarrow{BA}$ | Equal magnitude, opposite direction ($\theta = 180^\circ$) |
| **Null / Zero vector** | $\vec{A} + (-\vec{A}) = \vec{0}$ | Magnitude $0$; direction is indeterminate |
| **Unit vector** | $\hat{A} = \frac{\vec{A}}{|\vec{A}|}$ | Dimensionless vector of magnitude $1$ specifying direction |
| **Vector from unit vector** | $\vec{A} = A\hat{A} = |\vec{A}|\hat{A}$ | Magnitude multiplied by direction |
| **Scalar multiplication** | $\vec{B} = \lambda\vec{A}$ | Same direction if $\lambda > 0$; opposite direction if $\lambda < 0$ |

---

## Common Mistakes and JEE Traps

1. **Assuming every quantity with direction is a vector**
   - **Wrong:** "Electric current has magnitude and direction, so it is a vector."
   - **Right:** A vector must also obey $\vec{A} + \vec{B} = \vec{B} + \vec{A}$ and the rules of vector algebra. Electric current does not obey vector algebra, so it is **not** a vector.

2. **Measuring the angle head-to-tail instead of tail-to-tail**
   - **Wrong:** In a regular hexagon with vectors taken in order, taking the interior angle $120^\circ$ as the angle between adjacent vectors $\vec{A}$ and $\vec{B}$.
   - **Right:** You must place the vectors **tail-to-tail** (or **head-to-head**) by parallel translation. For adjacent sides of a regular hexagon, the angle is the exterior angle $60^\circ$.

3. **Confusing a vector with its components under frame rotation**
   - **Wrong:** "Rotating the coordinate axes changes the vector $\vec{A}$."
   - **Right:** Rotating or translating the frame of reference changes the **components** of $\vec{A}$, but the vector $\vec{A}$ itself **does not change**.

4. **Thinking a null vector has a specific direction**
   - **Wrong:** "The null vector $\vec{0}$ points along the positive $X$-axis."
   - **Right:** The direction of a null vector is **indeterminate**.

---

## Quick Check (Try It Yourself)

1. **Vector vs. Scalar:** A physical quantity has both magnitude and direction. Is it guaranteed to be a vector? Give one example from physics to support your answer.

<details>
<summary>Show Answer & Explanation</summary>

No, it is not guaranteed to be a vector. To be a vector, a quantity must also obey the commutative law of addition ($\vec{A} + \vec{B} = \vec{B} + \vec{A}$) and the rules of vector algebra. **Electric current** has both magnitude and direction, but it is not a vector because it does not obey the rules of vector algebra.

</details>

2. **Angle in a Regular Hexagon:** In a regular hexagon with side vectors $\vec{A}, \vec{B}, \vec{C}, \vec{D}, \vec{E}, \vec{F}$ taken in order, what is the angle between $\vec{A}$ and $\vec{D}$?

<details>
<summary>Show Answer & Explanation</summary>

The angle between $\vec{A}$ and $\vec{D}$ is $180^\circ$. Each side turns by $60^\circ$ relative to the previous one, so from $\vec{A}$ to $\vec{D}$ (three sides later), the total turn is $60^\circ + 60^\circ + 60^\circ = 180^\circ$ they are anti-parallel.

</details>

3. **Scalar Multiplication and Unit Vectors:** If $\vec{B} = -3\vec{A}$ (where $\vec{A} \neq \vec{0}$), how is the unit vector $\hat{B}$ related to $\hat{A}$?

<details>
<summary>Show Answer & Explanation</summary>

Since $\lambda = -3 < 0$, $\vec{B}$ points in the opposite direction to $\vec{A}$ with magnitude $3|\vec{A}|$. Dividing $\vec{B}$ by its magnitude gives:

$$
\hat{B} = \frac{-3\vec{A}}{3|\vec{A}|} = -\frac{\vec{A}}{|\vec{A}|} = -\hat{A}
$$

</details>

