# Vector Basics, Types of Vectors, and Scalar Multiplication

## Introduction

In physics and mathematics, many everyday measurements like the mass of a stone or the temperature of a room are completely described by a single number. Yet if you are tracking an aircraft, knowing its speed is $800\text{ km/h}$ is not enough; you also need to know *where* it is heading. **Vectors** give us a precise mathematical language to handle quantities that carry both size and direction, making them indispensable in mechanics, rotational motion, and three-dimensional geometry.

Think of a vector as an instruction to move: "walk $5\text{ meters}$ due north." The distance ($5\text{ meters}$) is its **magnitude**, and "due north" is its **direction**. Before you can add forces, find angles between planes, or solve 3D geometry problems on the JEE, you must master how vectors are defined, classified, and scaled.

**Prerequisites:** Basic coordinate geometry in 2D and 3D (Pythagorean distance formula) and elementary algebra.

---

## Physical Quantities: Scalars vs. Vectors

Physical quantities are broadly divided into two categories: **Scalar Quantities** and **Vector Quantities**.

1. **Scalar Quantities:** A quantity such as mass, length, time, density, or energy that has size or magnitude only and does not involve the concept of direction. Mathematically, any real number is a scalar.
2. **Vector Quantities:** A quantity such as velocity, momentum, or force that has both magnitude and direction **and** for which vector addition is defined and meaningful.

### Crucial Distinction: The Law of Vector Addition

Having magnitude and direction alone is **not** enough to make a physical quantity a vector. The quantity must also obey the **vector law of addition**.

For example, **rotations of a rigid body through finite angles** have both magnitude (the angle of rotation) and direction (the axis of rotation). However, finite rotations do not commute or obey the law of vector addition rotating a book $90^\circ$ about the $x$-axis and then $90^\circ$ about the $y$-axis gives a different final orientation than doing the same two rotations in reverse order. Therefore, finite rotations of a rigid body are **not** vectors.

| Feature | Scalar Quantity | Vector Quantity | Non-Vector with Direction |
| :--- | :--- | :--- | :--- |
| **Has Magnitude?** | Yes | Yes | Yes |
| **Has Direction?** | No | Yes | Yes |
| **Obeys Vector Addition?** | Not applicable | Yes | No |
| **Examples** | Mass, length, time, density, energy | Velocity, momentum, force, displacement | Finite rotations of a rigid body |

### Example 1: Identifying True Vector Quantities

Determine whether each of the following is a scalar, a vector, or neither: (a) density of water, (b) momentum of a moving car, and (c) a rotation of a rigid cube by $90^\circ$ about a vertical axis.

**Idea / Strategy:** Check two conditions in order: first, does the quantity have direction? Second, if it has both magnitude and direction, does it obey the vector law of addition?

- **(a) Density of water:** Density has magnitude only and no direction associated with it. Therefore, it is a **scalar quantity**.
- **(b) Momentum of a moving car:** Momentum has both magnitude ($mv$) and direction (along the velocity), and momenta combine according to the vector law of addition. Therefore, it is a **vector quantity**.
- **(c) Finite rotation of $90^\circ$:** Although this rotation has a magnitude ($90^\circ$) and an axis/direction, finite rotations of a rigid body do not satisfy the law of vector addition. Therefore, it is **not a vector**.

---

## Directed Line Segment: Length, Support, and Sense

To study vectors mathematically, we represent them geometrically using a **directed line segment**.

![Directed line segment from initial point A to terminal point B](assets/vec-ab-directed-segment.webp)
*Figure: A directed line segment showing its initial point A, terminal point B, magnitude, and direction.*

Any portion of a straight line whose two endpoints are distinguished as **Initial** and **Terminal** is called a **directed line segment**. If $A$ is the initial point and $B$ is the terminal point, the directed line segment is denoted by $\vec{AB}$. Because the endpoints are ordered (not interchangeable), $\vec{AB}$ and $\vec{BA}$ are **different** vectors.

Every directed line segment $\vec{AB}$ is completely characterized by three essential attributes:

1. **Length:** The distance between $A$ and $B$, denoted by $|\vec{AB}|$ (or simply $AB$). Clearly, reversing the endpoints does not change the distance, so:

$$
|\vec{AB}| = |\vec{BA}|
$$

2. **Support:** The straight line of unlimited length of which the directed line segment $\vec{AB}$ is a part is called its **line of support** (or simply **support**).
3. **Sense:** The orientation from the initial point to the terminal point. The sense of $\vec{AB}$ is from $A$ to $B$, whereas the sense of $\vec{BA}$ is from $B$ to $A$.

### Example 2: Comparing Reversed Directed Line Segments

Two points $P$ and $Q$ in space are $7\text{ units}$ apart on a straight line $L$. Compare the directed line segments $\vec{PQ}$ and $\vec{QP}$ in terms of length, support, and sense.

**Idea / Strategy:** Analyze each of the three defining characteristics of a directed line segment separately.

1. **Length:** Both $\vec{PQ}$ and $\vec{QP}$ span the exact same distance between $P$ and $Q$, so $|\vec{PQ}| = |\vec{QP}| = 7$.
2. **Support:** Both segments lie on the same infinite straight line $L$, so they share the exact same **line of support**.
3. **Sense:** The sense of $\vec{PQ}$ is from $P$ to $Q$, while the sense of $\vec{QP}$ is from $Q$ to $P$. Because their senses are opposite, $\vec{PQ} \neq \vec{QP}$.

---

## Special Vectors: Zero, Unit, and Equal Vectors

### 1. Zero Vector (Null Vector)

A vector of zero magnitude one whose initial and terminal points coincide is called a **zero vector** (or **null vector**). It is denoted by $\vec{O}$ (or $\vec{0}$), and its direction is **arbitrary**.

The zero vector plays the same role in vector algebra that the number $0$ plays in real-number arithmetic. Physically, if a boy throws a ball straight up and catches it back in his hand, the starting and ending positions are identical, so the net displacement of the ball is a **null vector**.

### 2. Unit Vector

A vector of magnitude $1$ in the direction of a given non-zero vector $\vec{a}$ is called the **unit vector** along $\vec{a}$, denoted by $\hat{a}$ (read as "$a$ hat" or "$a$ cap").

**Derivation:** Dividing $\vec{a}$ by its own positive magnitude $|\vec{a}|$ scales its length to $1$ without altering its direction:

$$
\hat{a} = \frac{\vec{a}}{|\vec{a}|}, \quad |\vec{a}| \neq 0
$$

Notice that if $\vec{a} = \vec{0}$, then $|\vec{a}| = 0$ and division by zero is undefined so the zero vector has **no** unit vector.

In 3D Cartesian coordinates, the standard unit vectors along the $x$, $y$, and $z$ axes are $\hat{i}$, $\hat{j}$, and $\hat{k}$. For any vector $\vec{A} = x\hat{i} + y\hat{j} + z\hat{k}$, its magnitude is:

$$
|\vec{A}| = \sqrt{x^2 + y^2 + z^2}
$$

### Example 3: Finding the Unit Vector of a Numerical 3D Vector

Find the unit vector in the direction of $\vec{A} = 3\hat{i} + 4\hat{j} - 5\hat{k}$.

**Idea / Strategy:** Compute the magnitude $|\vec{A}|$ using $\sqrt{x^2 + y^2 + z^2}$, check that it is non-zero, and divide $\vec{A}$ by $|\vec{A}|$.

1. **Calculate the magnitude $|\vec{A}|$:**

$$
|\vec{A}| = \sqrt{3^2 + 4^2 + (-5)^2} = \sqrt{9 + 16 + 25} = \sqrt{50} = 5\sqrt{2}
$$

2. **Check domain:** Since $|\vec{A}| = 5\sqrt{2} \neq 0$, the unit vector exists.
3. **Divide $\vec{A}$ by $|\vec{A}|$:**

$$
\hat{A} = \frac{\vec{A}}{|\vec{A}|} = \frac{3\hat{i} + 4\hat{j} - 5\hat{k}}{\sqrt{50}} = \frac{3\hat{i} + 4\hat{j} - 5\hat{k}}{5\sqrt{2}}
$$

### Example 4: Finding the Unit Vector of a Symbolic Vector

Find the unit vector along $\vec{A} = a\hat{i} + (b + c)\hat{j} + c\hat{k}$.

**Idea / Strategy:** Apply the exact same formula $\hat{A} = \frac{\vec{A}}{|\vec{A}|}$ symbolically, and state the condition under which the vector is non-zero.

1. **Calculate the magnitude $|\vec{A}|$:**

$$
|\vec{A}| = \sqrt{a^2 + (b + c)^2 + c^2}
$$

2. **Check domain:** For $\hat{A}$ to be defined, we require $|\vec{A}| \neq 0$, which means $a^2 + (b+c)^2 + c^2 > 0$ (i.e., $a$, $b+c$, and $c$ are not all zero simultaneously; equivalently, $a, b, c$ are not all zero).
3. **Write the unit vector:**

$$
\hat{A} = \frac{a\hat{i} + (b + c)\hat{j} + c\hat{k}}{\sqrt{a^2 + (b + c)^2 + c^2}}
$$

### Example 5: Constructing a Vector of Given Magnitude in a Given Direction

Find a vector $\vec{B}$ in the direction of $3\hat{i} + 4\hat{j} + 5\hat{k}$ such that $\vec{B}$ has magnitude $3$.

**Idea / Strategy:** First find the unit vector in the given direction (which captures the pure direction with length $1$), then multiply it by the desired magnitude $3$.

1. **Let $\vec{v} = 3\hat{i} + 4\hat{j} + 5\hat{k}$. Find $|\vec{v}|$:**

$$
|\vec{v}| = \sqrt{3^2 + 4^2 + 5^2} = \sqrt{9 + 16 + 25} = \sqrt{50} = 5\sqrt{2}
$$

2. **Find the unit vector $\hat{v}$ in the given direction:**

$$
\hat{v} = \frac{3\hat{i} + 4\hat{j} + 5\hat{k}}{5\sqrt{2}}
$$

3. **Scale $\hat{v}$ by the required magnitude $3$:**

$$
\vec{B} = 3\hat{v} = 3\left(\frac{3\hat{i} + 4\hat{j} + 5\hat{k}}{5\sqrt{2}}\right) = \frac{9\hat{i} + 12\hat{j} + 15\hat{k}}{5\sqrt{2}}
$$

### 3. Equal Vectors

Two vectors are said to be **equal** if and only if they satisfy all of the following:
1. They have the **same magnitude**.
2. They have the **same direction**.
3. They represent the **same physical quantity** with the **same or parallel lines of support**.

In component form, two vectors are equal if they have **equal components in an arbitrary direction** (for instance, equal $\hat{i}$, $\hat{j}$, and $\hat{k}$ components).

### Example 6: Testing Equality of Two Vectors

Can a velocity vector of $5\text{ m/s}$ due East be equal to a force vector of $5\text{ N}$ due East? What if both are velocity vectors of $5\text{ m/s}$ due East acting along two parallel tracks?

**Idea / Strategy:** Check all conditions of vector equality: magnitude, direction, physical quantity, and support.

- **Velocity vs. Force:** Even though both have numerical magnitude $5$ and point due East, they represent **different physical quantities** (one is velocity, the other is force). Hence, they are **not equal**.
- **Two velocities along parallel tracks:** Both have magnitude $5\text{ m/s}$, point due East, represent the same physical quantity (velocity), and have parallel lines of support. Therefore, they **are equal vectors**.

---

## Classification: Free Vectors vs. Localized Vectors

Vectors are classified into two categories based on whether shifting their position in space changes their physical effect:

1. **Free Vectors:** Vectors that can be translated (shifted) in space from one point to another without changing their magnitude or direction, such that the **physical effect produced by them remains unaltered**. Examples include **displacement** and **velocity**. (In **IIT-JEE Mathematics**, we generally deal with **free vectors only**.)
2. **Localized Vectors:** Vectors whose **physical effect changes** when they are translated from one point to another in space, even if their magnitude and direction stay the same. For example, **force in rotational motion** is a localized vector because shifting the line of action of the force changes the **torque** it produces.

| Property | Free Vector | Localized Vector |
| :--- | :--- | :--- |
| **Translation in Space** | Allowed without altering effect | Alters the physical effect |
| **Magnitude & Direction** | Preserved | Preserved, but point/line of application matters |
| **Examples** | Displacement, velocity | Force in rotational motion (torque changes) |
| **JEE Math Context** | Standard (most problems use free vectors) | Appears mainly in rotational mechanics |

### Example 7: Distinguishing Free and Localized Vectors

A force $\vec{F}$ of $10\text{ N}$ is applied perpendicular to a wrench at a distance of $0.2\text{ m}$ from the bolt. If the same $10\text{ N}$ force is shifted parallel to itself to act at a distance of $0.5\text{ m}$ from the bolt, is $\vec{F}$ behaving as a free vector or a localized vector?

**Idea / Strategy:** Test whether translating the vector parallel to itself (preserving magnitude and direction) leaves its physical effect unchanged.

Here, shifting the force changes its perpendicular distance from the pivot, which changes the **torque** produced on the bolt. Because the physical effect changes upon translation, the force in this rotational context behaves as a **localized vector**.

---

## Distinct Unit Vectors Perpendicular or Parallel to a Plane or Line

When working in 3D space, it is critical to know how many distinct unit vectors satisfy a given geometric condition relative to a plane or a line:

1. **Unit vectors perpendicular to a given plane:** Exactly **$2$** (one pointing upward on one side of the plane, and one pointing downward on the opposite side, i.e., $\pm \hat{n}$).
2. **Unit vectors parallel to a given plane:** **Infinitely many** (a vector parallel to a plane can point in any direction lying within that plane, sweeping through all angles $0 \le \theta < 2\pi$).
3. **Unit vectors perpendicular to a given line in space:** **Infinitely many**. To visualize this, imagine the given line is the $z$-axis (perpendicular to the $xy$-plane). Any unit vector lying in the $xy$-plane is perpendicular to this line, and it can make any angle $\theta$ with the $x$-axis.
4. **Unit vectors parallel to a given line in space:** Exactly **$2$** (one pointing in each of the two opposite senses along the line).

| Geometric Condition in 3D Space | Number of Distinct Unit Vectors | Geometric Reason |
| :--- | :--- | :--- |
| Perpendicular to a given **plane** | **$2$** | One upward ($\hat{n}$), one downward ($-\hat{n}$) |
| Parallel to a given **plane** | **Infinite** | Any direction in the plane ($0 \le \theta < 2\pi$) |
| Perpendicular to a given **line** | **Infinite** | All unit vectors in a plane perpendicular to the line |
| Parallel to a given **line** | **$2$** | Two opposite senses along the line |

### Example 8: Counting Unit Vectors in 3D Space

Let $L$ be the $z$-axis in 3D space, and let $\Pi$ be the $xy$-plane.
1. How many distinct unit vectors are parallel to $L$?
2. How many distinct unit vectors are perpendicular to $L$?
3. How many distinct unit vectors are perpendicular to $\Pi$?

**Idea / Strategy:** Match each condition to the four standard 3D space rules using the $z$-axis and $xy$-plane.

1. **Parallel to $L$ (the $z$-axis):** There are **$2$** distinct unit vectors: $\hat{k}$ (along $+z$) and $-\hat{k}$ (along $-z$).
2. **Perpendicular to $L$ (the $z$-axis):** Any unit vector in the $xy$-plane of the form $\cos\theta\,\hat{i} + \sin\theta\,\hat{j}$ is perpendicular to the $z$-axis. Since $\theta$ can take infinitely many values, there are **infinitely many** such unit vectors.
3. **Perpendicular to $\Pi$ (the $xy$-plane):** Only vectors along the $z$-axis are perpendicular to the $xy$-plane, so there are **$2$** distinct unit vectors: $\hat{k}$ and $-\hat{k}$.

---

## Scalar Multiplication and Its Algebraic Properties

If $\vec{a}$ is a vector and $m$ is a scalar (a real number), then $m\vec{a}$ is a vector **parallel to $\vec{a}$** whose modulus (magnitude) is $|m|$ times $|\vec{a}|$:

![Diagram showing a vector a alongside its scalar multiples 2a and -a](assets/scalar-multiplication-vectors.webp)
*Figure: Scalar multiplication scales the magnitude of a vector and reverses its sense when the scalar is negative.*

$$
|m\vec{a}| = |m|\,|\vec{a}|
$$

- If $m > 0$, $m\vec{a}$ has the **same direction** as $\vec{a}$.
- If $m < 0$, $m\vec{a}$ has the **opposite direction** to $\vec{a}$.
- If $m = 0$, $m\vec{a} = \vec{0}$ (the zero vector).

### Algebraic Properties of Scalar Multiplication

For any vectors $\vec{a}, \vec{b}$ and scalars $m, n \in \mathbb{R}$:

1. **Commutativity with scalar:** $m(\vec{a}) = (\vec{a})m = m\vec{a}$
2. **Associativity of scalar multiplication:** $m(n\vec{a}) = n(m\vec{a}) = (mn)\vec{a}$
3. **Distributivity over scalar addition:** $(m + n)\vec{a} = m\vec{a} + n\vec{a}$
4. **Distributivity over vector addition:** $m(\vec{a} + \vec{b}) = m\vec{a} + m\vec{b}$

### Example 9: Scaling and Reversing a Vector

Given $\vec{a} = 2\hat{i} - 3\hat{j} + 6\hat{k}$, find the vector $-2\vec{a}$ and verify that $|-2\vec{a}| = |-2|\,|\vec{a}|$.

**Idea / Strategy:** Multiply each component by $-2$, then compute the magnitude of the resulting vector directly and compare it with $2|\vec{a}|$.

1. **Compute $-2\vec{a}$:**

$$
-2\vec{a} = -2(2\hat{i} - 3\hat{j} + 6\hat{k}) = -4\hat{i} + 6\hat{j} - 12\hat{k}
$$

2. **Compute $|\vec{a}|$:**

$$
|\vec{a}| = \sqrt{2^2 + (-3)^2 + 6^2} = \sqrt{4 + 9 + 36} = \sqrt{49} = 7
$$

3. **Compute $|-2\vec{a}|$ directly:**

$$
|-2\vec{a}| = \sqrt{(-4)^2 + 6^2 + (-12)^2} = \sqrt{16 + 36 + 144} = \sqrt{196} = 14
$$

4. **Verify:** $|-2|\,|\vec{a}| = 2 \times 7 = 14 = |-2\vec{a}|$. Since the scalar $-2 < 0$, the vector $-2\vec{a}$ points in the direction opposite to $\vec{a}$ and has twice its magnitude.

### Example 10: Simplifying Vector Expressions Using Scalar Properties

Simplify $3(2\vec{a} - \vec{b}) - 2(\vec{a} + 4\vec{b}) + (\vec{b} - 4\vec{a})$ using the algebraic properties of scalar multiplication.

**Idea / Strategy:** Apply distributivity of scalar multiplication over vector addition and associativity of scalars, then group like vector terms.

1. **Expand using $m(\vec{a} + \vec{b}) = m\vec{a} + m\vec{b}$ and $m(n\vec{a}) = (mn)\vec{a}$:**

$$
3(2\vec{a} - \vec{b}) - 2(\vec{a} + 4\vec{b}) + (\vec{b} - 4\vec{a}) = 6\vec{a} - 3\vec{b} - 2\vec{a} - 8\vec{b} + \vec{b} - 4\vec{a}
$$

2. **Group terms using $(m + n)\vec{a} = m\vec{a} + n\vec{a}$:**

$$
= (6 - 2 - 4)\vec{a} + (-3 - 8 + 1)\vec{b} = 0\vec{a} - 10\vec{b} = -10\vec{b}
$$

---

## Coplanar, Co-initial, and Coterminous Vectors

### 1. Coplanar Vectors

A given set of vectors is called **coplanar** if their lines of support are all parallel to the **same plane**.

**Important Theorem:** **Two free vectors are always coplanar.** Why? Because free vectors can be translated parallel to themselves without changing their magnitude or direction. If you shift any two free vectors so that they share a common initial point, their lines of support either coincide (if parallel) or intersect at that point and any two intersecting or parallel lines always lie in a single plane.

### 2. Co-initial Vectors

Vectors having the **same initial point** are called **co-initial vectors** (for example, $\vec{OA}$, $\vec{OB}$, and $\vec{OC}$ all starting at $O$).

### 3. Coterminous Vectors

Vectors having the **same final (terminal) point** are called **coterminous vectors** (for example, $\vec{AP}$, $\vec{BP}$, and $\vec{CP}$ all ending at $P$).

### Example 11: Classifying Vectors by Endpoints and Coplanarity

In a tetrahedron $OABC$ (where $O, A, B, C$ do not all lie in one plane):
1. Are the vectors $\vec{OA}$, $\vec{OB}$, and $\vec{OC}$ co-initial, coterminous, or coplanar?
2. Are $\vec{OA}$ and $\vec{OB}$ alone coplanar?
3. Are $\vec{AO}$, $\vec{BO}$, and $\vec{CO}$ co-initial or coterminous?

**Idea / Strategy:** Check the initial points, terminal points, and whether the lines of support are parallel to a single plane.

1. **$\vec{OA}$, $\vec{OB}$, $\vec{OC}$:** All three start at the same initial point $O$, so they are **co-initial vectors**. Since $O, A, B, C$ form a 3D tetrahedron, they do not lie in a single plane, so the three vectors are **not coplanar**.
2. **$\vec{OA}$ and $\vec{OB}$ alone:** Any two free vectors are **always coplanar** (they define the plane $OAB$).
3. **$\vec{AO}$, $\vec{BO}$, $\vec{CO}$:** All three end at the same terminal point $O$, so they are **coterminous vectors**.

---

## Quick Formula Summary

| Concept | Formula / Fact | Condition / Domain |
| :--- | :--- | :--- |
| Magnitude in 3D | $|\vec{A}| = \sqrt{x^2 + y^2 + z^2}$ | For $\vec{A} = x\hat{i} + y\hat{j} + z\hat{k}$ |
| Unit Vector | $\hat{a} = \frac{\vec{a}}{|\vec{a}|}$ | $|\vec{a}| \neq 0$ ($\vec{a} \neq \vec{0}$) |
| Vector of magnitude $k$ along $\vec{a}$ | $k\hat{a} = k\frac{\vec{a}}{|\vec{a}|}$ | $|\vec{a}| \neq 0$, $k > 0$ for same direction |
| Reversed Directed Segment | $|\vec{AB}| = |\vec{BA}|$, $\vec{AB} \neq \vec{BA}$ | Unless $A = B$ (zero vector) |
| Scalar Multiplication Magnitude | $|m\vec{a}| = |m|\,|\vec{a}|$ | $m \in \mathbb{R}$ |
| Unit Vectors $\perp$ to Plane / $\parallel$ to Line | $2$ distinct unit vectors | In 3D space |
| Unit Vectors $\parallel$ to Plane / $\perp$ to Line | Infinitely many unit vectors | In 3D space |
| Coplanarity of Two Free Vectors | Always coplanar | Holds for any two free vectors |

---

## Common Mistakes and JEE Traps

1. **Trap: Assuming every quantity with magnitude and direction is a vector.**
   - **Wrong:** "A finite rotation of $60^\circ$ about an axis has magnitude and direction, so it is a vector."
   - **Right:** Finite rotations of a rigid body do **not** obey the law of vector addition, so they are **not** vectors.
2. **Trap: Confusing "unit vectors perpendicular to a plane" with "unit vectors perpendicular to a line."**
   - **Wrong:** "There are only $2$ unit vectors perpendicular to a given line in space."
   - **Right:** There are **$2$** unit vectors perpendicular to a **plane**, and **$2$** parallel to a **line**, but **infinitely many** unit vectors perpendicular to a **line** in 3D space.
3. **Trap: Writing $|m\vec{a}| = m|\vec{a}|$ without absolute value bars.**
   - **Wrong:** "If $m = -3$ and $|\vec{a}| = 4$, then $|m\vec{a}| = -12$."
   - **Right:** Magnitude is always non-negative: $|m\vec{a}| = |m|\,|\vec{a}| = |-3| \times 4 = 12$.
4. **Trap: Dividing by zero when normalizing a vector.**
   - **Wrong:** Assuming every vector $\vec{a}$ has a unique unit vector $\hat{a}$.
   - **Right:** The zero vector $\vec{0}$ has $|\vec{0}| = 0$ and arbitrary direction, so $\hat{0}$ is undefined.

---

## Quick Check (Try It Yourself)

1. Find a vector of magnitude $5\sqrt{2}$ in the direction opposite to $\vec{A} = 3\hat{i} + 4\hat{j} - 5\hat{k}$.

<details>
<summary>Show Answer & Explanation</summary>

First compute the magnitude of $\vec{A}$:

$$|\vec{A}| = \sqrt{3^2 + 4^2 + (-5)^2} = \sqrt{9 + 16 + 25} = \sqrt{50} = 5\sqrt{2}$$

The unit vector along $\vec{A}$ is:

$$\hat{A} = \frac{3\hat{i} + 4\hat{j} - 5\hat{k}}{5\sqrt{2}}$$

A vector of magnitude $5\sqrt{2}$ in the **opposite** direction is $-5\sqrt{2}\,\hat{A}$:

$$-5\sqrt{2}\left(\frac{3\hat{i} + 4\hat{j} - 5\hat{k}}{5\sqrt{2}}\right) = -3\hat{i} - 4\hat{j} + 5\hat{k}$$

</details>

2. State whether the following statement is True or False: *"In 3D space, there are infinitely many unit vectors parallel to a given line, and exactly two unit vectors perpendicular to a given line."*

<details>
<summary>Show Answer & Explanation</summary>

**False.** It is the exact opposite: in 3D space, there are **$2$** distinct unit vectors **parallel** to a given line (one in each sense), and **infinitely many** distinct unit vectors **perpendicular** to a given line (all unit vectors in any plane perpendicular to that line).

</details>

3. Are three vectors $\vec{a}, \vec{b}, \vec{c}$ always coplanar? What about two free vectors $\vec{a}$ and $\vec{b}$?

<details>
<summary>Show Answer & Explanation</summary>

- **Three vectors** $\vec{a}, \vec{b}, \vec{c}$ are **not** always coplanar (for example, $\hat{i}, \hat{j}, \hat{k}$ lie along three mutually perpendicular axes and cannot all be parallel to a single plane).
- **Two free vectors** $\vec{a}$ and $\vec{b}$ are **always coplanar**, because they can be translated to share a common initial point, and any two lines through a point lie in a single plane.

</details>

