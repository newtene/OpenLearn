## Introduction

Imagine playing tug-of-war with a heavy rope, or watching a crane hoist a steel beam straight up into the sky. In both cases, the pull you exert at one end is transmitted along the rope or cable to the object at the other end. That internal pulling force inside a taut string, rope, or rod is called **tension**.

Now imagine a traffic light hanging motionless above an intersection, held up by two angled cables. Gravity pulls the light downward, while the two cables pull upward and outward at different angles. Even though three forces act on the light at once, it does not move. Understanding how forces balance at a single point is the study of **equilibrium of concurrent forces**.

Before diving in, you should be comfortable with:
- Drawing basic **Free Body Diagrams (FBDs)** for individual objects.
- Resolving vectors into perpendicular components ($\cos\theta$ and $\sin\theta$).
- Applying **Newton's Second Law** ($F_{\text{net}} = ma$) and **Newton's Third Law** (equal and opposite action-reaction pairs).

---

## What Is Tension?

At the microscopic level, all macroscopic contact and pulling forces (except gravity) arise from **electromagnetic attractions and repulsions** between atoms and molecules. **Tension** in a string is an electromagnetic pulling force that arises only when the string is pulled taut. If a massless string is slack (not pulled), the tension in it is zero.

![Diagram showing tension forces acting along a rope suspending a ball from a scaffold](assets/tension-figure.webp)
*Figure: Tension acts as a pulling force transmitted along a taut rope between the support and the suspended object.*

To see how tension travels through a string, picture the string as a chain of tiny segments. When you pull one end with a force $F$, neighboring segments attract each other via electromagnetic forces. By Newton's Third Law, the pull that segment 1 exerts on segment 2 is equal in magnitude and opposite in direction to the pull that segment 2 exerts on segment 1. When we draw the FBD of a group of segments together as one system, these internal interactions cancel out, leaving only the tension $T$ at the boundary of our chosen cut.

### Massless vs. Massive Strings

In introductory mechanics, strings are assumed to be **massless** unless stated otherwise. Why does that matter?

![Illustration of rope elements and a free body diagram of one rope segment under tension](assets/tug-of-war-tension.webp)
*Figure: Modeling a rope as small interacting segments shows how tension balances across internal cuts.*

- **Massless string:** Because the string has zero mass ($m = 0$), applying Newton's Second Law ($F_{\text{net}} = ma = 0$) to any piece of it tells us that the tension everywhere along the string is **uniform** and equal to the applied force ($T = F$).
- **Massive string:** If a string has mass, part of the applied force must accelerate the string's own mass. As a result, tension varies from point to point: it is **maximum** (equal to the applied force $F$) at the end where the force is applied, and **minimum** at the other end connected to the body (or free end).

### Breaking Strength

No real string can withstand an infinitely large pull. If you keep increasing the tension in a string, it will eventually snap once the tension exceeds a certain limit. The maximum tension a string can bear without breaking is called its **breaking strength**. Breaking strength is a finite value that depends on the string's material and dimensions.

---

## Tension in a Uniform Rod or Massive String

Suppose a uniform rod (or massive string) of total mass $M$ and total length $L$ rests on a smooth horizontal surface and is pulled at one end by a horizontal force $F$. How does the tension $T$ vary at a distance $x$ from the pulled end?

### Step-by-Step Derivation of $T = F\left(1 - \frac{x}{L}\right)$

First, find the acceleration $a$ of the entire rod of mass $M$ under the applied force $F$:

$$
a = \frac{F}{M}
$$

Next, isolate the front portion of the rod of length $x$ (measured from the pulled end). Let $m$ be the mass of this portion and $T$ be the tension pulling backward on it at the cut located at distance $x$.

Since the rod is uniform, the mass per unit length is $\frac{M}{L}$. Therefore, the mass $m$ of length $x$ is:

$$
m = \frac{M}{L}x
$$

Now apply Newton's Second Law to the front portion of length $x$, which accelerates forward with acceleration $a$:

$$
F - T = ma
$$

Rearranging for $T$ and substituting $a = \frac{F}{M}$ and $m = \frac{M}{L}x$:

$$
T = F - ma = F - \left(\frac{M}{L}x\right)\left(\frac{F}{M}\right)
$$

The mass $M$ cancels out cleanly:

$$
T = F - \frac{Fx}{L} = F\left(1 - \frac{x}{L}\right)
$$

Check the two ends to build intuition:
- At the pulled end ($x = 0$), $T = F(1 - 0) = F$ (maximum tension).
- At the far free end ($x = L$), $T = F(1 - 1) = 0$ (minimum tension).

---

## Vertical Multi-Block Systems

When multiple blocks are connected vertically by massless strings and accelerated upward or downward, tension differs between each string segment because each string must support and accelerate a different amount of mass below it.

### Example 1: Vertical Two-Block System Accelerating Upward

A $2\text{ kg}$ block is suspended above a $3\text{ kg}$ block by massless strings. The entire system is pulled upward with an acceleration $a = 5\text{ m/s}^2$. Find the tension $T_1$ in the upper string (above the $2\text{ kg}$ block) and the tension $T_2$ in the lower string (between the $2\text{ kg}$ and $3\text{ kg}$ blocks). Take $g = 10\text{ m/s}^2$.

**Idea / Strategy:** Draw separate Free Body Diagrams for each block, starting from the bottom block ($3\text{ kg}$) because it has only one unknown tension ($T_2$). Then use $T_2$ in the FBD of the upper block ($2\text{ kg}$) to find $T_1$.

1. **FBD of the $3\text{ kg}$ block:**
   - Upward force: tension $T_2$.
   - Downward force: weight $3g = 3 \times 10 = 30\text{ N}$.
   - Net upward acceleration: $a = 5\text{ m/s}^2$.

   Applying Newton's Second Law in the upward direction:

   

$$
T_2 - 3g = 3a
$$

   

$$
T_2 - 30 = 3 \times 5 = 15
$$

   

$$
T_2 = 45\text{ N}
$$

2. **FBD of the $2\text{ kg}$ block:**
   - Upward force: tension $T_1$.
   - Downward forces: weight $2g = 2 \times 10 = 20\text{ N}$ and lower string tension $T_2 = 45\text{ N}$.
   - Net upward acceleration: $a = 5\text{ m/s}^2$.

   Applying Newton's Second Law in the upward direction:

   

$$
T_1 - T_2 - 2g = 2a
$$

   

$$
T_1 - 45 - 20 = 2 \times 5 = 10
$$

   

$$
T_1 = 75\text{ N}
$$

Thus, $T_1 = 75\text{ N}$ and $T_2 = 45\text{ N}$. Notice that $T_1 > T_2$ because the upper string accelerates both blocks ($5\text{ kg}$ total), whereas the lower string accelerates only the $3\text{ kg}$ block.

### Example 2: Tension in a Uniform Massive Rope

A uniform rope of mass $M = 6\text{ kg}$ and length $L = 3\text{ m}$ lies on a smooth horizontal table. You pull one end horizontally with a constant force $F = 24\text{ N}$. Find the tension in the rope at a distance $x = 1\text{ m}$ from the pulled end.

**Idea / Strategy:** Because the rope has mass and is pulled on a frictionless surface, tension decreases linearly with distance $x$ from the pulled end according to $T = F\left(1 - \frac{x}{L}\right)$.

1. **Identify the given values:**
   - Applied force $F = 24\text{ N}$
   - Total length $L = 3\text{ m}$
   - Distance from pulled end $x = 1\text{ m}$

2. **Substitute into the tension formula:**

   

$$
T = F\left(1 - \frac{x}{L}\right) = 24\left(1 - \frac{1}{3}\right)
$$

   

$$
T = 24 \times \frac{2}{3} = 16\text{ N}
$$

At $x = 1\text{ m}$ from the pulled end, the tension is $16\text{ N}$. (Notice that the remaining $2\text{ m}$ of rope behind this point has mass $4\text{ kg}$ and accelerates at $a = \frac{24}{6} = 4\text{ m/s}^2$, requiring $4 \times 4 = 16\text{ N}$ of force!)

---

## Equilibrium of Concurrent Forces

A body at rest or moving with constant velocity is in **translational equilibrium** it has zero linear acceleration in that inertial reference frame. When the body is at rest, it is in **static equilibrium**; when it moves at constant velocity, it is in **dynamic equilibrium**.

For translational equilibrium, the vector sum of all external forces acting on the body must be zero:

$$
\sum \vec{F} = \vec{0}
$$

In three-dimensional Cartesian components, this means:

$$
\sum F_{ix} = 0, \qquad \sum F_{iy} = 0, \qquad \sum F_{iz} = 0
$$

Before analyzing three or more forces, keep these fundamental rules in mind:
- A body acted upon by a **single** external force cannot be in equilibrium.
- A body in equilibrium under **two** external forces must have those forces equal in magnitude and opposite in direction.
- A body in equilibrium under **three** external forces ($\vec{F}_1 + \vec{F}_2 + \vec{F}_3 = \vec{0}$) must have all three forces **coplanar** (lying in the same plane) and forming a **closed triangle** according to the triangle law of vector addition.

### Graphical Method: Sine Rule and Lami's Theorem

When three concurrent, coplanar forces $\vec{F}_1$, $\vec{F}_2$, and $\vec{F}_3$ keep a body in equilibrium, they form a closed vector triangle.

![Three concurrent coplanar forces in equilibrium illustrating Lami's theorem](assets/lamis-theorem.webp)
*Figure: Three coplanar concurrent forces in equilibrium, where each force is proportional to the sine of the angle between the other two.*

1. **Sine Rule (using interior angles of the force triangle):**
   If $\alpha$, $\beta$, and $\gamma$ are the interior angles of the closed triangle opposite to the sides representing $\vec{F}_1$, $\vec{F}_2$, and $\vec{F}_3$ respectively, then:

   

$$
\frac{F_1}{\sin \alpha} = \frac{F_2}{\sin \beta} = \frac{F_3}{\sin \gamma}
$$

2. **Lami's Theorem (using angles between the forces directly):**
   Instead of redrawing the forces into a triangle, you can measure the angles directly around the point of concurrency. If $A$ is the angle between $\vec{F}_2$ and $\vec{F}_3$ (opposite to $\vec{F}_1$), $B$ is the angle between $\vec{F}_1$ and $\vec{F}_3$ (opposite to $\vec{F}_2$), and $C$ is the angle between $\vec{F}_1$ and $\vec{F}_2$ (opposite to $\vec{F}_3$), then:

   

$$
\frac{F_1}{\sin A} = \frac{F_2}{\sin B} = \frac{F_3}{\sin C}
$$

### Analytical Cartesian Component Method

Because three forces in equilibrium lie in a plane, we can place a two-dimensional $x$-$y$ coordinate frame on them and resolve each force into components:

$$
\sum F_x = F_{1x} + F_{2x} + F_{3x} = 0
$$

$$
\sum F_y = F_{1y} + F_{2y} + F_{3y} = 0
$$

**Choosing your axes smartly:** Always orient the $x$-$y$ frame so that as many forces as possible lie directly along the axes or make convenient angles with them.

**Handling more than three forces:** Problems with four or more forces should be solved using the analytical component method. However, if any forces are **parallel or anti-parallel**, combine them first to reduce the total number of forces sometimes this simplifies a multi-force problem into a clean three-force system!

```mermaid
flowchart TD
    A["Concurrent Forces in Equilibrium"] --> B{"How many forces?"}
    B -->|"2 forces"| C["Equal in magnitude, opposite in direction"]
    B -->|"3 forces"| D["Coplanar and form a closed triangle"]
    D --> E["Graphical: Sine Rule or Lami's Theorem"]
    D --> F["Analytical: Sum Fx = 0, Sum Fy = 0"]
    B -->|"4 or more forces"| G["Check for parallel or anti-parallel forces"]
    G --> H["Combine parallel/anti-parallel forces first"]
    H --> I{"Reduced to 3 forces?"}
    I -->|"Yes"| E
    I -->|"No"| F
```

### Example 3: Three Concurrent Forces in Equilibrium

A small ring is held in static equilibrium by three coplanar forces $\vec{F}_1$, $\vec{F}_2$, and $\vec{F}_3$. Force $\vec{F}_3$ has magnitude $100\text{ N}$ and points vertically downward. Force $\vec{F}_1$ points horizontally to the right. Force $\vec{F}_2$ pulls upward and to the left, making an angle of $150^\circ$ with $\vec{F}_1$. Find the magnitudes $F_1$ and $F_2$.

**Idea / Strategy:** Because there are three concurrent forces with clear angles between them, Lami's Theorem gives $F_1$ and $F_2$ directly. We can then double-check our answer using Cartesian components.

1. **Find the angles opposite each force:**
   - Angle $C$ (between $\vec{F}_1$ and $\vec{F}_2$, opposite $\vec{F}_3$): $C = 150^\circ$.
   - Angle $B$ (between $\vec{F}_1$ and $\vec{F}_3$, opposite $\vec{F}_2$): since $\vec{F}_1$ is horizontal right and $\vec{F}_3$ is vertical down, $B = 90^\circ$.
   - Angle $A$ (between $\vec{F}_2$ and $\vec{F}_3$, opposite $\vec{F}_1$): the angles around a point sum to $360^\circ$, so $A = 360^\circ - 150^\circ - 90^\circ = 120^\circ$.

2. **Apply Lami's Theorem:**

   

$$
\frac{F_1}{\sin 120^\circ} = \frac{F_2}{\sin 90^\circ} = \frac{F_3}{\sin 150^\circ}
$$

   Substitute $F_3 = 100\text{ N}$, $\sin 150^\circ = \frac{1}{2}$, $\sin 90^\circ = 1$, and $\sin 120^\circ = \frac{\sqrt{3}}{2}$:

   

$$
\frac{F_3}{\sin 150^\circ} = \frac{100}{1/2} = 200\text{ N}
$$

   Therefore:

   

$$
F_2 = 200 \sin 90^\circ = 200\text{ N}
$$

   

$$
F_1 = 200 \sin 120^\circ = 200 \times \frac{\sqrt{3}}{2} = 100\sqrt{3}\text{ N}
$$

3. **Verify using Cartesian components ($\sum F_x = 0$, $\sum F_y = 0$):**
   Since $\vec{F}_2$ makes $150^\circ$ with the $+x$-axis ($\vec{F}_1$), it makes $180^\circ - 150^\circ = 30^\circ$ above the $-x$-axis.
   - Horizontal balance: $\sum F_x = F_1 - F_2 \cos 30^\circ = 100\sqrt{3} - 200\left(\frac{\sqrt{3}}{2}\right) = 0$.
   - Vertical balance: $\sum F_y = F_2 \sin 30^\circ - F_3 = 200\left(\frac{1}{2}\right) - 100 = 0$.

Both methods agree completely: $F_1 = 100\sqrt{3}\text{ N}$ and $F_2 = 200\text{ N}$.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Tension in a massless string | $T = F$ | Uniform throughout the string ($\text{N}$) |
| Tension in a uniform massive rod/string | $T = F\left(1 - \frac{x}{L}\right)$ | Tension at distance $x$ from pulled end; total mass $M$, length $L$ ($\text{N}$) |
| Translational equilibrium (vector) | $\sum \vec{F} = \vec{0}$ | Zero net force; zero linear acceleration ($\text{N}$) |
| Translational equilibrium (Cartesian) | $\sum F_{ix} = 0,\ \sum F_{iy} = 0,\ \sum F_{iz} = 0$ | Component balance along $x$, $y$, $z$ axes ($\text{N}$) |
| Sine Rule (closed force triangle) | $\frac{F_1}{\sin \alpha} = \frac{F_2}{\sin \beta} = \frac{F_3}{\sin \gamma}$ | $\alpha, \beta, \gamma$ are interior triangle angles opposite $F_1, F_2, F_3$ |
| Lami's Theorem | $\frac{F_1}{\sin A} = \frac{F_2}{\sin B} = \frac{F_3}{\sin C}$ | $A, B, C$ are angles between the other two forces at the point of concurrency |

---

## Common Mistakes and JEE Traps

- **Wrong:** Assuming tension is the same everywhere in a heavy rope or rod being accelerated.
  **Right:** Only **massless** strings have uniform tension. In a massive string or rod, tension is maximum at the pulled end ($T = F$) and decreases toward the other end according to $T = F\left(1 - \frac{x}{L}\right)$.

- **Wrong:** Measuring $x$ from the free end and plugging it directly into $T = F\left(1 - \frac{x}{L}\right)$.
  **Right:** In $T = F\left(1 - \frac{x}{L}\right)$, $x$ is measured from the **pulled end** where force $F$ is applied. If you measure distance $y$ from the free end, the tension is $T = F\frac{y}{L}$.

- **Wrong:** Using Lami's Theorem when four or more forces act at a point, or using the angle *adjacent* to a force instead of the angle *opposite* to it.
  **Right:** Lami's Theorem applies **only** to **three** coplanar concurrent forces in equilibrium, and each force is divided by the sine of the angle between the **other two** forces. For four or more forces, use Cartesian components (after combining any parallel or anti-parallel forces).

- **Wrong:** Forgetting to include the lower tension $T_2$ in the FBD of the upper block in a vertical multi-block system.
  **Right:** Every taut string attached to a block pulls *away* from that block. For the upper block in a vertical chain, the lower string pulls **downward** with tension $T_2$.

---

## Quick Check (Try It Yourself)

1. A uniform rod of mass $10\text{ kg}$ and length $4\text{ m}$ lies on a smooth horizontal floor and is pulled at one end by a horizontal force of $40\text{ N}$. What is the tension at a point $3\text{ m}$ from the pulled end?

<details>
<summary>Show Answer & Explanation</summary>

Using $T = F\left(1 - \frac{x}{L}\right)$ with $F = 40\text{ N}$, $L = 4\text{ m}$, and $x = 3\text{ m}$:

$$T = 40\left(1 - \frac{3}{4}\right) = 40 \times \frac{1}{4} = 10\text{ N}$$

</details>

2. In Example 1 (a $2\text{ kg}$ block above a $3\text{ kg}$ block), suppose the system is at **rest** (static equilibrium, $a = 0$) instead of accelerating upward. What are the new tensions $T_1$ and $T_2$? (Take $g = 10\text{ m/s}^2$.)

<details>
<summary>Show Answer & Explanation</summary>

With $a = 0$:
- From the FBD of the $3\text{ kg}$ block: $T_2 - 3g = 0 \implies T_2 = 30\text{ N}$.
- From the FBD of the $2\text{ kg}$ block: $T_1 - T_2 - 2g = 0 \implies T_1 = 30 + 20 = 50\text{ N}$.

</details>

3. Three concurrent coplanar forces $\vec{F}_1$, $\vec{F}_2$, and $\vec{F}_3$ keep a particle in equilibrium. If the angle between $\vec{F}_1$ and $\vec{F}_2$ is $90^\circ$, and the angle between $\vec{F}_2$ and $\vec{F}_3$ is $150^\circ$, what is the ratio $F_1 : F_3$?

<details>
<summary>Show Answer & Explanation</summary>

First find the angle opposite $\vec{F}_1$ ($A = 150^\circ$) and the angle opposite $\vec{F}_3$ ($C = 90^\circ$). By Lami's Theorem:

$$
\frac{F_1}{\sin 150^\circ} = \frac{F_3}{\sin 90^\circ}
$$

$$
\frac{F_1}{F_3} = \frac{\sin 150^\circ}{\sin 90^\circ} = \frac{1/2}{1} = \frac{1}{2}
$$

So $F_1 : F_3 = 1 : 2$.

</details>

