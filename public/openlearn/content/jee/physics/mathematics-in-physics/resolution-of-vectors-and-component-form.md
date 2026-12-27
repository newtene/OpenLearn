# Resolution of Vectors and Component Form

## Introduction

Suppose you are walking across a city park from the southwest corner to the northeast corner. You walk diagonally in a single straight line, yet a friend walking along the city's grid of streets reaches the exact same spot by going a certain distance East and then a certain distance North. Both of you end up with the same net displacement! In physics, breaking a single diagonal vector into simpler pieces along chosen directions especially perpendicular directions like East and North is called **resolution of vectors**.

Why does this matter? Real-world forces, velocities, and displacements rarely line up neatly with a single axis. A block sliding down a ramp experiences gravity straight downward, while its motion happens along the tilted surface. By resolving vectors into components along perpendicular axes, we replace tricky two-dimensional and three-dimensional geometry with straightforward arithmetic: adding or subtracting numbers along $X$, $Y$, and $Z$ independently.

Before starting this lesson, you should be comfortable with basic trigonometric ratios ($\sin \theta$, $\cos \theta$, $\tan \theta$), the Pythagorean theorem, and the idea of unit vectors $\hat{i}$, $\hat{j}$, and $\hat{k}$ pointing along the positive $X$, $Y$, and $Z$ axes.

---

## Components of a Vector

Any vector $\vec{R}$ can be expressed as the vector sum of two or more vectors. Those individual vectors are called the **components** of $\vec{R}$.

For example, if $\vec{R} = \vec{a} + \vec{b}$, then $\vec{a}$ and $\vec{b}$ are two components of $\vec{R}$. Similarly, if $\vec{R} = \vec{a} + \vec{b} + \vec{c} + \vec{d}$, then $\vec{a}$, $\vec{b}$, $\vec{c}$, and $\vec{d}$ are all components of $\vec{R}$.

There are two ways to split a vector into components:

1. **Non-rectangular components:** The component vectors are not at right angles to each other. While valid, working with oblique angles makes calculations cumbersome.
2. **Rectangular (orthogonal) components:** The component vectors are mutually perpendicular to each other the angle between any two components is $90^\circ$. Because perpendicular directions are completely independent, rectangular components are the standard tool in physics.

---

## Rectangular Resolution in Two Dimensions (2D)

When a vector is split into components that are at right angles to each other, those components are called **rectangular** or **orthogonal components**.

![2D vector resolved into perpendicular horizontal and vertical components on Cartesian axes](assets/rectangular-resolution-2d.webp)
*Figure: A two-dimensional vector resolved into mutually perpendicular x and y components along the horizontal and vertical Cartesian axes.*

Imagine a vector $\vec{a} = \overrightarrow{OA}$ lying in the $X\text{--}Y$ plane, making an angle $\alpha$ with the positive $X$-axis. Drop a perpendicular $AB$ from $A$ onto the $X$-axis and a perpendicular $AC$ from $A$ onto the $Y$-axis.

- The length $OB$ is the projection (shadow) of $\overrightarrow{OA}$ on the $X$-axis, called the $x$-component $a_x$.
- The length $OC$ is the projection of $\overrightarrow{OA}$ on the $Y$-axis, called the $y$-component $a_y$.

By the law of vector addition, the diagonal $\overrightarrow{OA}$ is the sum of the two perpendicular vectors $\overrightarrow{OB}$ and $\overrightarrow{OC}$:

$$
\vec{a} = \overrightarrow{OA} = \overrightarrow{OB} + \overrightarrow{OC}
$$

### Deriving the 2D Component Formulas

In the right-angled triangle $OAB$, the hypotenuse has length $OA = a$ (the magnitude of $\vec{a}$):

$$
\cos \alpha = \frac{OB}{OA} \implies OB = OA \cos \alpha \implies a_x = a \cos \alpha
$$

$$
\sin \alpha = \frac{AB}{OA} \implies AB = OA \sin \alpha = OC \implies a_y = a \sin \alpha
$$

If $\hat{i}$ and $\hat{j}$ denote the unit vectors along the $X$-axis ($OX$) and $Y$-axis ($OY$) respectively, then $\overrightarrow{OB} = a \cos \alpha \, \hat{i}$ and $\overrightarrow{OC} = a \sin \alpha \, \hat{j}$. Writing $\vec{a}$ in component form gives:

$$
\vec{a} = a_x \hat{i} + a_y \hat{j} = a \cos \alpha \, \hat{i} + a \sin \alpha \, \hat{j}
$$

### Recovering Magnitude and Direction from Components

If you are given the components $a_x$ and $a_y$ instead of the magnitude and angle, you can reverse the process using the right-angled triangle $OAB$:

$$
|\vec{a}| = \sqrt{a_x^2 + a_y^2}
$$

$$
\tan \alpha = \frac{a_y}{a_x}
$$

---

## Rectangular Resolution in Three Dimensions (3D)

To resolve a vector $\vec{a} = \overrightarrow{OA}$ in three-dimensional space, place its tail at the origin $O$ and construct a **rectangular parallelepiped** (a 3D box) with its three edges along the $X$, $Y$, and $Z$ axes such that $\overrightarrow{OA}$ is the main body diagonal.

![3D vector resolved into x, y, and z components in a Cartesian coordinate system](content/jee/mathematics/vector-algebra/assets/3d-vector-components.webp)
*Figure: A three-dimensional vector a resolved into its three mutually perpendicular components along the x, y, and z Cartesian axes.*

Let the edges along the $X$, $Y$, and $Z$ axes be $\overrightarrow{OB}$, $\overrightarrow{OC}$, and $\overrightarrow{OD}$ with lengths $a_x$, $a_y$, and $a_z$ respectively. Let $E$ be the corner directly below $A$ in the $X\text{--}Z$ plane.

### Deriving the 3D Component Form and Magnitude

First, apply the parallelogram law in the bottom $X\text{--}Z$ face:

$$
\overrightarrow{OE} = \overrightarrow{OB} + \overrightarrow{OD}
$$

Next, apply the triangle law in the vertical plane containing $O$, $E$, and $A$:

$$
\overrightarrow{OA} = \overrightarrow{OE} + \overrightarrow{EA} = \overrightarrow{OB} + \overrightarrow{OD} + \overrightarrow{EA}
$$

Since the vertical edge $\overrightarrow{EA}$ is parallel and equal to $\overrightarrow{OC}$, we get:

$$
\overrightarrow{OA} = \overrightarrow{OB} + \overrightarrow{OC} + \overrightarrow{OD}
$$

Using the base unit vectors $\hat{i}$, $\hat{j}$, and $\hat{k}$ along the $X$, $Y$, and $Z$ axes ($\overrightarrow{OB} = a_x \hat{i}$, $\overrightarrow{OC} = a_y \hat{j}$, $\overrightarrow{OD} = a_z \hat{k}$):

$$
\vec{a} = a_x \hat{i} + a_y \hat{j} + a_z \hat{k}
$$

To find the magnitude $a = OA$, apply the Pythagorean theorem twice. First in the right triangle $OEA$:

$$
(OA)^2 = (OE)^2 + (EA)^2
$$

In the $X\text{--}Z$ face, $(OE)^2 = (OB)^2 + (OD)^2$, and $EA = OC$. Substituting these in gives:

$$
(OA)^2 = (OB)^2 + (OC)^2 + (OD)^2 \implies a^2 = a_x^2 + a_y^2 + a_z^2
$$

Taking the square root gives the 3D magnitude formula:

$$
a = |\vec{a}| = \sqrt{a_x^2 + a_y^2 + a_z^2}
$$

---

## Direction Cosines

In 2D, a single angle $\alpha$ with the $X$-axis specifies a vector's direction. In 3D, we specify direction using the angles a vector $\vec{a}$ makes with all three positive coordinate axes:

![3D vector showing the angles made with the three coordinate axes for direction cosines](assets/direction-cosines-3d.webp)
*Figure: A three-dimensional vector illustrating the direction angles formed with each coordinate axis to define its direction cosines.*

- $\alpha$ = angle made by $\vec{a}$ with the $X$-axis
- $\beta$ = angle made by $\vec{a}$ with the $Y$-axis
- $\gamma$ = angle made by $\vec{a}$ with the $Z$-axis

The cosines of these three angles are called the **direction cosines** of the vector:

$$
\cos \alpha = \frac{a_x}{a} \implies a_x = a \cos \alpha
$$

$$
\cos \beta = \frac{a_y}{a} \implies a_y = a \cos \beta
$$

$$
\cos \gamma = \frac{a_z}{a} \implies a_z = a \cos \gamma
$$

### Two Fundamental Identities of Direction Cosines

Substitute $a_x = a \cos \alpha$, $a_y = a \cos \beta$, and $a_z = a \cos \gamma$ into $a^2 = a_x^2 + a_y^2 + a_z^2$:

$$
a^2 = a^2 \cos^2 \alpha + a^2 \cos^2 \beta + a^2 \cos^2 \gamma
$$

Dividing both sides by $a^2$ yields the first identity:

$$
\cos^2 \alpha + \cos^2 \beta + \cos^2 \gamma = 1
$$

Now use the trigonometric identity $\cos^2 \theta = 1 - \sin^2 \theta$ for each angle:

$$
(1 - \sin^2 \alpha) + (1 - \sin^2 \beta) + (1 - \sin^2 \gamma) = 1
$$

$$
3 - (\sin^2 \alpha + \sin^2 \beta + \sin^2 \gamma) = 1
$$

Rearranging gives the second identity:

$$
\sin^2 \alpha + \sin^2 \beta + \sin^2 \gamma = 2
$$

---

## Key Properties of Vector Resolution

Keep these four essential rules in mind whenever you resolve vectors:

- **Infinite decompositions are possible:** A vector can be resolved into an infinite number of components. For example, $10\hat{i} = \hat{i} + \hat{i} + \dots$ ($10$ times), or $\frac{\hat{i}}{2} + \frac{\hat{i}}{2} + \dots$ ($20$ times), and so on.
- **Maximum number of rectangular components:** The maximum number of rectangular components of a vector in a plane (2D) is **two**. In space (3D), the maximum number of rectangular components is **three** (along the $X$, $Y$, and $Z$ axes).
- **Independence from axes orientation:** A physical vector itself is independent of how you orient your coordinate axes. However, the *components* of that vector depend directly on the orientation of the chosen axes.
- **Zero perpendicular component:** The component of a vector along any direction perpendicular to itself is always **zero** (since $\cos 90^\circ = 0$).

---

## Addition and Subtraction in Component Form

Adding or subtracting vectors graphically requires drawing triangles or parallelograms. In component form, we simply add or subtract the matching $x$, $y$, and $z$ components separately.

Suppose two vectors are given in component form:

$$
\vec{A} = A_x \hat{i} + A_y \hat{j} + A_z \hat{k}
$$

$$
\vec{B} = B_x \hat{i} + B_y \hat{j} + B_z \hat{k}
$$

Their sum or difference is:

$$
\vec{A} \pm \vec{B} = (A_x \pm B_x)\hat{i} + (A_y \pm B_y)\hat{j} + (A_z \pm B_z)\hat{k}
$$

This extends naturally to three or more vectors. If $\vec{C} = C_x \hat{i} + C_y \hat{j} + C_z \hat{k}$, then:

$$
\vec{A} \pm \vec{B} \pm \vec{C} = (A_x \pm B_x \pm C_x)\hat{i} + (A_y \pm B_y \pm C_y)\hat{j} + (A_z \pm B_z \pm C_z)\hat{k}
$$

And the modulus (magnitude) of any vector $\vec{A}$ is:

$$
|\vec{A}| = \sqrt{A_x^2 + A_y^2 + A_z^2}
$$

---

## Position Vector and Displacement Vector

### Position Vector

Let a fixed point $O$ in space (or a plane) be chosen as the origin. If $P$ is any point with coordinates $(x, y, z)$, then the vector $\overrightarrow{OP}$ directed from the origin $O$ to $P$ is called the **position vector** (P.V.) of point $P$ with respect to $O$:

$$
\overrightarrow{OP} = x\hat{i} + y\hat{j} + z\hat{k}
$$

### Displacement Vector

The change in position vector as an object moves from an initial position $P_1(x_1, y_1, z_1)$ to a final position $P_2(x_2, y_2, z_2)$ is called the **displacement vector** $\vec{s}$.

![Diagram comparing a curved path distance with the straight-line displacement vector between two points](assets/distance-vs-displacement.webp)
*Figure: Comparison between the curved path distance traveled by an object and the straight-line displacement vector connecting its initial and final positions.*

Let the initial and final position vectors be:

$$
\vec{r}_i = x_1 \hat{i} + y_1 \hat{j} + z_1 \hat{k}, \qquad \vec{r}_f = x_2 \hat{i} + y_2 \hat{j} + z_2 \hat{k}
$$

Subtracting the initial position vector from the final position vector gives:

$$
\vec{s} = \vec{r}_f - \vec{r}_i = (x_2 \hat{i} + y_2 \hat{j} + z_2 \hat{k}) - (x_1 \hat{i} + y_1 \hat{j} + z_1 \hat{k})
$$

$$
\vec{s} = (x_2 - x_1)\hat{i} + (y_2 - y_1)\hat{j} + (z_2 - z_1)\hat{k}
$$

---

## Progressive Worked Examples

### Example 1: Resolving Weight on an Inclined Plane

A mass of $2\text{ kg}$ lies on a plane inclined at $30^\circ$ to the horizontal. Resolve its weight along and perpendicular to the plane. (Assume $g = 10\text{ m/s}^2$.)

![Block on an inclined ramp and its corresponding free-body diagram showing gravity, normal force, and friction](assets/inclined-plane-fbd.webp)
*Figure: A block resting on an inclined plane alongside its free-body diagram showing downward gravitational weight, the perpendicular normal force, and the force along the surface.*

**Idea / Strategy:** Calculate the vertical weight $W = mg$ first, then tilt your coordinate axes so one axis lies along the incline and the other is perpendicular to it. By geometry, the vertical weight makes an angle of $30^\circ$ with the perpendicular to the plane.

**Step 1:** Find the magnitude of the weight acting vertically downward:

$$
W = mg = 2 \times 10 = 20\text{ N}
$$

**Step 2:** Resolve the $20\text{ N}$ force along the plane (the side opposite the $30^\circ$ angle) and perpendicular to the plane (the side adjacent to the $30^\circ$ angle):

$$
\text{Component along the plane} = 20 \sin 30^\circ = 20 \times \frac{1}{2} = 10\text{ N}
$$

$$
\text{Component perpendicular to the plane} = 20 \cos 30^\circ = 20 \times \frac{\sqrt{3}}{2} = 10\sqrt{3}\text{ N}
$$

---

### Example 2: Finding Magnitude and Vertical Component from Horizontal Component

A vector $\vec{A}$ makes an angle of $30^\circ$ with the horizontal. If the horizontal component of the vector is $250$, find the magnitude of the vector and its vertical component.

**Idea / Strategy:** Use $A_x = A \cos 30^\circ$ to solve for the unknown magnitude $A$, then substitute $A$ into $A_y = A \sin 30^\circ$.

**Step 1:** Set up the horizontal component equation:

$$
A_x = A \cos 30^\circ = 250
$$

$$
A \left(\frac{\sqrt{3}}{2}\right) = 250 \implies A = \frac{500}{\sqrt{3}}
$$

**Step 2:** Compute the vertical component:

$$
A_y = A \sin 30^\circ = \frac{500}{\sqrt{3}} \times \frac{1}{2} = \frac{250}{\sqrt{3}}
$$

---

### Example 3: Angles of a 2D Vector with the X and Y Axes

Find the angle made by the vector $\vec{a} = \hat{i} + \hat{j}$ with the $X$-axis and $Y$-axis respectively.

**Idea / Strategy:** Compute the magnitude $a$ of the vector, then apply the direction cosine formulas $\cos \alpha = a_x / a$ and $\cos \beta = a_y / a$.

**Step 1:** Identify $a_x = 1$ and $a_y = 1$, and find the magnitude:

$$
a = \sqrt{a_x^2 + a_y^2} = \sqrt{1^2 + 1^2} = \sqrt{2}
$$

**Step 2:** Find $\alpha$ (angle with $X$-axis) and $\beta$ (angle with $Y$-axis):

$$
\cos \alpha = \frac{a_x}{a} = \frac{1}{\sqrt{2}} \implies \alpha = 45^\circ
$$

$$
\cos \beta = \frac{a_y}{a} = \frac{1}{\sqrt{2}} \implies \beta = 45^\circ
$$

---

### Example 4: Angles of a 3D Vector with the X, Y, and Z Axes

Find the angle made by the vector $\vec{A} = \hat{i} + \hat{j} + \hat{k}$ with the $X$, $Y$, and $Z$ axes respectively.

**Idea / Strategy:** Find the 3D magnitude $A = \sqrt{A_x^2 + A_y^2 + A_z^2}$, then use the three direction cosine formulas.

**Step 1:** Given $A_x = A_y = A_z = 1$, compute the magnitude:

$$
A = \sqrt{A_x^2 + A_y^2 + A_z^2} = \sqrt{1^2 + 1^2 + 1^2} = \sqrt{3}
$$

**Step 2:** Calculate each direction cosine and its corresponding angle:

$$
\cos \alpha = \frac{A_x}{A} = \frac{1}{\sqrt{3}} \implies \alpha = \cos^{-1}\left(\frac{1}{\sqrt{3}}\right)
$$

$$
\cos \beta = \frac{A_y}{A} = \frac{1}{\sqrt{3}} \implies \beta = \cos^{-1}\left(\frac{1}{\sqrt{3}}\right)
$$

$$
\cos \gamma = \frac{A_z}{A} = \frac{1}{\sqrt{3}} \implies \gamma = \cos^{-1}\left(\frac{1}{\sqrt{3}}\right)
$$

---

### Example 5: Resolving a Force Measured from the Vertical

A force of $4\text{ N}$ is applied at an angle of $60^\circ$ from the vertical. Find its components along the horizontal and vertical directions.

**Idea / Strategy:** Always attach $\cos \theta$ to the axis from which the angle $\theta$ is measured. Here, $60^\circ$ is measured from the *vertical*, so the vertical component takes $\cos 60^\circ$ and the horizontal component takes $\sin 60^\circ$.

**Step 1:** Compute the vertical component (adjacent to $60^\circ$):

$$
\text{Vertical component} = 4 \cos 60^\circ = 4 \times \frac{1}{2} = 2\text{ N}
$$

**Step 2:** Compute the horizontal component (opposite to $60^\circ$):

$$
\text{Horizontal component} = 4 \sin 60^\circ = 4 \times \frac{\sqrt{3}}{2} = 2\sqrt{3}\text{ N}
$$

---

### Example 6: Finding a Missing Vector in Component Form

Determine the vector which, when added to the resultant of $\vec{P} = 2\hat{i} + 7\hat{j} - 10\hat{k}$ and $\vec{Q} = \hat{i} + 2\hat{j} + 3\hat{k}$, gives a unit vector along the $X$-axis.

**Idea / Strategy:** First add $\vec{P}$ and $\vec{Q}$ component by component to get their resultant $\vec{R}$. Then set $\vec{R} + \vec{X} = \hat{i}$ and solve for $\vec{X}$.

**Step 1:** Find the resultant $\vec{R} = \vec{P} + \vec{Q}$:

$$
\vec{R} = (2\hat{i} + 7\hat{j} - 10\hat{k}) + (\hat{i} + 2\hat{j} + 3\hat{k}) = 3\hat{i} + 9\hat{j} - 7\hat{k}
$$

**Step 2:** Use $\vec{R} + \text{required vector} = \hat{i}$ to isolate the required vector:

$$
\text{Required vector} = \hat{i} - \vec{R} = \hat{i} - (3\hat{i} + 9\hat{j} - 7\hat{k}) = -2\hat{i} - 9\hat{j} + 7\hat{k}
$$

---

### Example 7: Equilibrium of Three Forces Using Rectangular Components

Three forces $\overrightarrow{OA}$, $\overrightarrow{OB}$, and $\overrightarrow{OC}$ act at origin $O$ such that their vector sum is zero. $\overrightarrow{OA}$ has magnitude $10\text{ N}$ pointing straight downward (along $-Y$), $\overrightarrow{OB}$ points horizontally to the right (along $+X$), and $\overrightarrow{OC}$ lies in the second quadrant at $45^\circ$ above the $-X$ axis. Find the magnitudes of $\overrightarrow{OB}$ and $\overrightarrow{OC}$.

**Idea / Strategy:** Resolve the tilted force $\overrightarrow{OC}$ into horizontal ($OD$) and vertical ($OE$) rectangular components. For the net sum to be zero, the upward component must balance the downward force, and the leftward component must balance the rightward force.

**Step 1:** Resolve $\overrightarrow{OC}$ along the $-X$ axis ($OD$) and $+Y$ axis ($OE$):

$$
OD = OC \cos 45^\circ, \qquad OE = OC \sin 45^\circ
$$

**Step 2:** Balance the vertical ($Y$-axis) forces ($OE = OA$):

$$
OC \sin 45^\circ = 10\text{ N}
$$

$$
OC \times \frac{1}{\sqrt{2}} = 10\text{ N} \implies |\overrightarrow{OC}| = 10\sqrt{2}\text{ N}
$$

**Step 3:** Balance the horizontal ($X$-axis) forces ($OD = OB$):

$$
OB = OC \cos 45^\circ = 10\sqrt{2} \times \frac{1}{\sqrt{2}} = 10\text{ N}
$$

---

### Example 8: Minimum Force to Steer a Resultant Along East

Three forces act on a body: $4\text{ N}$ along East ($+X$), $3\text{ N}$ along North ($+Y$), and $5\text{ N}$ at $37^\circ$ North of East. What is the magnitude of the minimum force (in newtons) that can be applied in any direction so that the resultant force is along the East direction?

**Idea / Strategy:** Express all existing forces in $\hat{i}\text{--}\hat{j}$ form and add an unknown force $\vec{F}$. For the total resultant to point purely East ($k\hat{i}$), the net $Y$-component must be zero. Minimizing $|\vec{F}|$ means setting its $X$-component to zero so it only cancels the unwanted $Y$-component.

**Step 1:** Write the total force equation in component form (using $\cos 37^\circ = 4/5$ and $\sin 37^\circ = 3/5$):

$$
4\hat{i} + 3\hat{j} + (5 \cos 37^\circ \, \hat{i} + 5 \sin 37^\circ \, \hat{j}) + \vec{F} = k\hat{i}
$$

$$
4\hat{i} + 3\hat{j} + 4\hat{i} + 3\hat{j} + \vec{F} = k\hat{i}
$$

$$
8\hat{i} + 6\hat{j} + \vec{F} = k\hat{i}
$$

**Step 2:** Solve for $\vec{F}$ and its magnitude:

$$
\vec{F} = (k - 8)\hat{i} - 6\hat{j} \implies F = \sqrt{(k - 8)^2 + 6^2}
$$

**Step 3:** Minimize $F$ by choosing $k = 8$ so that $(k - 8)^2 = 0$:

$$
F_{\min} = \sqrt{0 + 6^2} = 6\text{ N}
$$

*(Shortcut check: $F_{\min}$ simply equals the total $y$-component of the existing forces, which is $3\text{ N} + 5\sin 37^\circ = 3\text{ N} + 3\text{ N} = 6\text{ N}$.)*

---

### Example 9: Meeting Condition Using Position and Velocity Vectors

Person $A$ is initially at position $\vec{r}_A = 2\hat{i} + 3\hat{j} - 4\hat{k}$ and moving with constant velocity $\vec{v}_A = \hat{i} - \hat{j} + \hat{k}$. Person $B$ is initially at $\vec{r}_B = -2\hat{i} + 4\hat{j} - \hat{k}$. With what constant velocity $\vec{v}$ should $B$ move to meet $A$ after $3\text{ s}$?

**Idea / Strategy:** For $A$ and $B$ to meet after $t = 3\text{ s}$, their final position vectors $\vec{r}_{\text{final}} = \vec{r}_{\text{initial}} + \vec{v}t$ must be equal.

**Step 1:** Equate the final positions of $A$ and $B$ at $t = 3\text{ s}$:

$$
\text{Final position of } A = \text{Final position of } B
$$

$$
(2\hat{i} + 3\hat{j} - 4\hat{k}) + 3(\hat{i} - \hat{j} + \hat{k}) = (-2\hat{i} + 4\hat{j} - \hat{k}) + 3\vec{v}
$$

**Step 2:** Simplify the left-hand side:

$$
5\hat{i} + 0\hat{j} - \hat{k} = -2\hat{i} + 4\hat{j} - \hat{k} + 3\vec{v}
$$

**Step 3:** Isolate $3\vec{v}$ and divide by $3$:

$$
3\vec{v} = (5 - (-2))\hat{i} + (0 - 4)\hat{j} + (-1 - (-1))\hat{k} = 7\hat{i} - 4\hat{j}
$$

$$
\vec{v} = \frac{7\hat{i} - 4\hat{j}}{3}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Notes |
| --- | --- | --- |
| 2D Rectangular Components | $a_x = a \cos \alpha$, $a_y = a \sin \alpha$ | $\alpha$ is the angle with the positive $X$-axis |
| 2D Vector & Magnitude | $\vec{a} = a_x \hat{i} + a_y \hat{j}$, $\lvert\vec{a}\rvert = \sqrt{a_x^2 + a_y^2}$ | Direction given by $\tan \alpha = a_y / a_x$ |
| 3D Vector & Magnitude | $\vec{a} = a_x \hat{i} + a_y \hat{j} + a_z \hat{k}$, $a = \sqrt{a_x^2 + a_y^2 + a_z^2}$ | Diagonal of a rectangular parallelepiped |
| Direction Cosines | $\cos \alpha = \frac{a_x}{a}$, $\cos \beta = \frac{a_y}{a}$, $\cos \gamma = \frac{a_z}{a}$ | $\alpha, \beta, \gamma$ are angles with $X, Y, Z$ axes |
| Direction Cosine Identities | $\cos^2 \alpha + \cos^2 \beta + \cos^2 \gamma = 1$ | Equivalent sine form: $\sin^2 \alpha + \sin^2 \beta + \sin^2 \gamma = 2$ |
| Component Addition / Subtraction | $\vec{A} \pm \vec{B} = (A_x \pm B_x)\hat{i} + (A_y \pm B_y)\hat{j} + (A_z \pm B_z)\hat{k}$ | Add or subtract matching axes independently |
| Position Vector | $\overrightarrow{OP} = x\hat{i} + y\hat{j} + z\hat{k}$ | Vector from origin $O$ to point $P(x, y, z)$ |
| Displacement Vector | $\vec{s} = \vec{r}_f - \vec{r}_i = (x_2 - x_1)\hat{i} + (y_2 - y_1)\hat{j} + (z_2 - z_1)\hat{k}$ | Change in position vector from $(x_1, y_1, z_1)$ to $(x_2, y_2, z_2)$ |

---

## Common Mistakes and JEE Traps

- **Trap 1: Always assuming $x$ gets $\cos\theta$ and $y$ gets $\sin\theta$.**
  - *Wrong:* Writing horizontal component $= F \cos \theta$ even when $\theta$ is measured from the vertical.
  - *Right:* The component **adjacent** to the given angle $\theta$ always gets $\cos \theta$, and the **opposite** component gets $\sin \theta$ (as in Example 5, where vertical $= 4\cos 60^\circ$).

- **Trap 2: Confusing $\cos^2\alpha + \cos^2\beta + \cos^2\gamma = 1$ with the sine identity.**
  - *Wrong:* Assuming $\sin^2\alpha + \sin^2\beta + \sin^2\gamma = 1$.
  - *Right:* Since each $\cos^2\theta = 1 - \sin^2\theta$, the sum of squares of direction sines is $\sin^2\alpha + \sin^2\beta + \sin^2\gamma = 2$.

- **Trap 3: Subtracting initial and final positions in reverse order.**
  - *Wrong:* Writing displacement $\vec{s} = \vec{r}_i - \vec{r}_f$.
  - *Right:* Displacement is always **final minus initial**: $\vec{s} = \vec{r}_f - \vec{r}_i = (x_2 - x_1)\hat{i} + (y_2 - y_1)\hat{j} + (z_2 - z_1)\hat{k}$.

- **Trap 4: Thinking a vector changes when you rotate the coordinate axes.**
  - *Wrong:* Believing the vector itself changes if you tilt the $X\text{--}Y$ axes (for instance, on an inclined plane).
  - *Right:* A vector is independent of the orientation of the axes; only its numerical *components* change when the axes are rotated.

---

## Quick Check (Try It Yourself)

**Question 1:** A vector $\vec{A}$ of magnitude $20$ makes an angle of $60^\circ$ with the $Y$-axis in the first quadrant. What are its $x$-component and $y$-component?

<details>
<summary>Show Answer & Explanation</summary>

Since the angle $60^\circ$ is measured from the **$Y$-axis**, the $y$-component is adjacent to $60^\circ$ and the $x$-component is opposite:

$$
A_y = 20 \cos 60^\circ = 20 \times \frac{1}{2} = 10
$$

$$
A_x = 20 \sin 60^\circ = 20 \times \frac{\sqrt{3}}{2} = 10\sqrt{3}
$$

</details>

**Question 2:** Find the magnitude of the resultant of $\vec{A} = 2\hat{i} + 3\hat{j} - \hat{k}$ and $\vec{B} = \hat{i} - 7\hat{j} + 13\hat{k}$.

<details>
<summary>Show Answer & Explanation</summary>

First add the two vectors component by component:

$$
\vec{R} = \vec{A} + \vec{B} = (2 + 1)\hat{i} + (3 - 7)\hat{j} + (-1 + 13)\hat{k} = 3\hat{i} - 4\hat{j} + 12\hat{k}
$$

Now find the modulus of $\vec{R}$:

$$
|\vec{R}| = \sqrt{3^2 + (-4)^2 + 12^2} = \sqrt{9 + 16 + 144} = \sqrt{169} = 13
$$

</details>

**Question 3:** A particle moves from $P(2, -1, 4)$ to $Q(5, 3, 4)$. Write its displacement vector $\vec{s}$ and find its magnitude.

<details>
<summary>Show Answer & Explanation</summary>

Use $\vec{s} = \vec{r}_f - \vec{r}_i$:

$$
\vec{s} = (5 - 2)\hat{i} + (3 - (-1))\hat{j} + (4 - 4)\hat{k} = 3\hat{i} + 4\hat{j} + 0\hat{k} = 3\hat{i} + 4\hat{j}
$$

The magnitude of the displacement is:

$$
|\vec{s}| = \sqrt{3^2 + 4^2} = \sqrt{9 + 16} = 5
$$

</details>

