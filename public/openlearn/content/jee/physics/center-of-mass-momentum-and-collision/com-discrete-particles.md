## Introduction

When you toss a wrench or a cricket bat across a field, it tumbles and spins in a complicated way. Yet, if you track one special point on that object, its path through the air is a smooth, simple parabola just like a single point mass thrown in gravity. That special point is the **Center of Mass (COM)**.

![Strobe diagram of a thrown spoon rotating as its center of mass follows a smooth parabolic path](assets/thrown-spoon-com-parabola.webp)
*Figure: Strobe snapshots of a tossed spoon at equal time intervals showing that its center of mass follows a smooth parabolic trajectory while the body rotates around it.*

Think of trying to balance a flat ruler on one finger. If the ruler is uniform, you place your finger right at the middle. If you tape a heavy coin to one end, you must slide your finger closer to the coin to keep it from tipping. That balance point behaves as if all the weight of the ruler-plus-coin system is concentrated there.

Before starting this lesson, you should be comfortable with:
- Basic 2D and 3D coordinate geometry $(x, y, z)$
- Position vectors in unit-vector notation ($\hat{i}, \hat{j}, \hat{k}$)
- Basic algebra and weighted averages

---

## What Is the Center of Mass?

Every physical system has a unique point associated with it whose motion characterizes the motion of the whole system. When the system moves under external forces, this point moves as if the **entire mass of the system is concentrated at this point** and the **net external force is applied at this point** for translational motion.

Key properties of the Center of Mass:
- **Imaginary point:** The COM is a mathematical point, not necessarily a physical piece of matter. It **may or may not lie on the system** itself (for example, a hollow ring has its COM at its empty geometric center).
- **Concentrated mass model:** In many (though not all) problems in mechanics, the whole mass of the system can be assumed to be concentrated at the COM.
- **Pure translation:** If an external force is applied directly at the Center of Mass, the system undergoes **only translational motion** and **no rotational motion**.

---

## Center of Mass of a System of $N$ Discrete Particles

Imagine $N$ tiny point masses scattered in space. Each particle pulls the "balance point" toward itself, and heavier particles have a stronger pull than lighter ones. To find the exact location of the COM, we take a **mass-weighted average** of all their position vectors.

### Position Vector Formula

Consider a system of $N$ point masses $m_1, m_2, m_3, \dots, m_n$ whose position vectors from a chosen origin $O$ are $\vec{r}_1, \vec{r}_2, \vec{r}_3, \dots, \vec{r}_n$, respectively. The position vector $\vec{r}_{cm}$ of the center of mass $C$ from the origin $O$ is given by:

![3D coordinate diagram of multiple discrete point masses with position vectors and the center of mass](content/jee/physics/rotational-motion/assets/angular-momentum-vector.webp)
*Figure: Vector diagram of a multi-particle system in three-dimensional rectangular axes showing individual particle positions and the system center of mass.*

$$
\vec{r}_{cm} = \frac{m_1\vec{r}_1 + m_2\vec{r}_2 + \dots + m_n\vec{r}_n}{m_1 + m_2 + \dots + m_n} = \frac{\sum_{i=1}^{n} m_i \vec{r}_i}{\sum_{i=1}^{n} m_i}
$$

If we denote the total mass of the system by $M = \sum_{i=1}^{n} m_i$, this becomes:

$$
\vec{r}_{cm} = \frac{1}{M} \sum_{i=1}^{n} m_i \vec{r}_i
$$

Here, the product $m_i \vec{r}_i$ is called the **moment of mass** of the $i$-th particle with respect to the origin $O$.

### Origin at the Center of Mass (Zero Mass-Moment Property)

What happens if we place our coordinate origin $O$ directly at the center of mass? Then the position vector of the COM itself is zero ($\vec{r}_{cm} = \vec{0}$). Substituting $\vec{r}_{cm} = \vec{0}$ into the definition gives:

$$
\sum_{i=1}^{n} m_i \vec{r}_i = \vec{0}
$$

Hence, the Center of Mass is the unique point about which the **sum of "mass moments" of the system is zero**.

### Cartesian Coordinates of the Center of Mass

In 3D space, it is often easier to work with $(x, y, z)$ coordinates instead of full vectors. Since vector addition works independently along the $x$, $y$, and $z$ axes, we can break $\vec{r}_{cm}$ into its three perpendicular components.

Let the coordinates of particles of masses $m_1, m_2, \dots, m_n$ be $(x_1, y_1, z_1), (x_2, y_2, z_2), \dots, (x_n, y_n, z_n)$. Their position vectors are $\vec{r}_i = x_i\hat{i} + y_i\hat{j} + z_i\hat{k}$. Substituting these into the COM formula:

$$
\vec{R}_{CM} = x_{cm}\hat{i} + y_{cm}\hat{j} + z_{cm}\hat{k} = \frac{m_1(x_1\hat{i} + y_1\hat{j} + z_1\hat{k}) + m_2(x_2\hat{i} + y_2\hat{j} + z_2\hat{k}) + \dots}{m_1 + m_2 + \dots}
$$

Grouping the $\hat{i}$, $\hat{j}$, and $\hat{k}$ terms together gives:

$$
\vec{R}_{CM} = \frac{(m_1x_1 + m_2x_2 + \dots)\hat{i} + (m_1y_1 + m_2y_2 + \dots)\hat{j} + (m_1z_1 + m_2z_2 + \dots)\hat{k}}{m_1 + m_2 + \dots}
$$

Comparing components on both sides yields the three scalar formulas:

$$
x_{cm} = \frac{\sum_{i=1}^{n} m_i x_i}{\sum_{i=1}^{n} m_i}, \quad y_{cm} = \frac{\sum_{i=1}^{n} m_i y_i}{\sum_{i=1}^{n} m_i}, \quad z_{cm} = \frac{\sum_{i=1}^{n} m_i z_i}{\sum_{i=1}^{n} m_i}
$$

---

## Position of COM of Two Particles

The simplest multi-particle system consists of just two masses, $m_1$ and $m_2$, separated by a distance $r$. Intuitively, the balance point must lie somewhere on the straight line connecting them, and it should sit closer to whichever mass is heavier.

![Vector diagram of two masses m1 and m2 with their center of mass vector and relative separation vector](content/jee/physics/atomic-physics/assets/two-body-center-of-mass.webp)
*Figure: Two-particle system illustrating the positions of two masses, the separation vector between them, and the center-of-mass position vector lying along the connecting line.*

### Derivation Using the Zero Mass-Moment Property

Place the origin $(0, 0)$ at the Center of Mass along the line joining the two particles. Let $m_1$ be at a distance $d_1$ to the left of the COM (coordinate $x_1 = -d_1$) and $m_2$ be at a distance $d_2$ to the right of the COM (coordinate $x_2 = +d_2$).

Since $x_{cm} = 0$:

$$
0 = \frac{m_1(-d_1) + m_2(d_2)}{m_1 + m_2}
$$

Multiplying both sides by $(m_1 + m_2)$ gives:

$$
m_1 d_1 = m_2 d_2
$$

Rearranging into a ratio:

$$
\frac{d_1}{d_2} = \frac{m_2}{m_1} \quad \text{or} \quad d \propto \frac{1}{m}
$$

Here, $d_1$ is the distance of the COM from $m_1$ and $d_2$ is the distance of the COM from $m_2$, with $d_1 + d_2 = r$.

### Key Takeaways for Two Particles

- **Lies between the particles:** The COM of two particles always lies on the line segment joining $m_1$ and $m_2$ and divides it **internally in the inverse ratio of their masses**.
- **Equal masses ($m_1 = m_2$):** Then $d_1 = d_2 = \frac{r}{2}$, meaning the COM lies **midway** between the two particles.
- **Unequal masses:** If $m_1 < m_2$, then $d_1 > d_2$; if $m_2 < m_1$, then $d_1 < d_2$. The COM is **always nearer to the particle having the larger mass**.

---

## Worked Examples

### Example 1: Four Particles at the Vertices of a Square

Four particles of mass $1\text{ kg}$, $2\text{ kg}$, $3\text{ kg}$, and $4\text{ kg}$ are placed at the four vertices $A$, $B$, $C$, and $D$ of a square of side $1\text{ m}$. Find the position of the center of mass of the particles.

**Idea / Strategy:** Choose one vertex ($D$) as the origin $(0, 0)$ with sides $DC$ and $DA$ along the $x$-axis and $y$-axis, respectively. Write down the coordinates of all four masses and apply the $x_{CM}$ and $y_{CM}$ formulas.

Assume $D$ is the origin $(0, 0)$, $DC$ is the $x$-axis, and $DA$ is the $y$-axis:

| Vertex | Mass ($m_i$) | Coordinates $(x_i, y_i)$ |
| :--- | :--- | :--- |
| $A$ | $m_1 = 1\text{ kg}$ | $(0, 1\text{ m})$ |
| $B$ | $m_2 = 2\text{ kg}$ | $(1\text{ m}, 1\text{ m})$ |
| $C$ | $m_3 = 3\text{ kg}$ | $(1\text{ m}, 0)$ |
| $D$ | $m_4 = 4\text{ kg}$ | $(0, 0)$ |

Step 1: Compute the total mass:

$$
M = m_1 + m_2 + m_3 + m_4 = 1 + 2 + 3 + 4 = 10\text{ kg}
$$

Step 2: Compute $x_{CM}$:

$$
x_{CM} = \frac{m_1 x_1 + m_2 x_2 + m_3 x_3 + m_4 x_4}{m_1 + m_2 + m_3 + m_4} = \frac{(1)(0) + (2)(1) + (3)(1) + (4)(0)}{1 + 2 + 3 + 4} = \frac{5}{10} = 0.5\text{ m}
$$

Step 3: Compute $y_{CM}$:

$$
y_{CM} = \frac{m_1 y_1 + m_2 y_2 + m_3 y_3 + m_4 y_4}{m_1 + m_2 + m_3 + m_4} = \frac{(1)(1) + (2)(1) + (3)(0) + (4)(0)}{1 + 2 + 3 + 4} = \frac{3}{10} = 0.3\text{ m}
$$

Therefore, the coordinates of the center of mass are $(x_{CM}, y_{CM}) = (0.5\text{ m}, 0.3\text{ m})$.

---

### Example 2: Three Equal Masses at the Vertices of an Equilateral Triangle

Three bodies of equal mass $m$ are placed at the vertices of an equilateral triangle of side length $a$. Find the coordinates of the center of mass.

![Diagram of a triangle with its three medians intersecting at the centroid](assets/triangle-centroid-medians.webp)
*Figure: Geometric diagram showing the three medians of a triangle intersecting at its centroid, which corresponds to the center of mass of three equal masses placed at the vertices.*

**Idea / Strategy:** Place the base of the equilateral triangle along the $x$-axis with one vertex at $(0, 0)$ and the second at $(a, 0)$. Use the geometry of an equilateral triangle (height $= \frac{a\sqrt{3}}{2}$) to write the coordinates of the third vertex, then compute $x_{CM}$ and $y_{CM}$.

The three masses and their coordinates are:
- Particle 1: mass $m$ at $(0, 0)$
- Particle 2: mass $m$ at $(a, 0)$
- Particle 3: mass $m$ at $\left(\frac{a}{2}, \frac{a\sqrt{3}}{2}\right)$

Step 1: Compute $x_{CM}$:

$$
x_{CM} = \frac{0 \times m + a \times m + \frac{a}{2} \times m}{m + m + m} = \frac{\frac{3}{2}ma}{3m} = \frac{a}{2}
$$

Step 2: Compute $y_{CM}$:

$$
y_{CM} = \frac{0 \times m + 0 \times m + \frac{a\sqrt{3}}{2} \times m}{m + m + m} = \frac{\frac{a\sqrt{3}}{2}m}{3m} = \frac{a\sqrt{3}}{6}
$$

Therefore, the center of mass lies at $\left(\frac{a}{2}, \frac{a\sqrt{3}}{6}\right)$.

---

### Example 3: Three Particles in 3D Using Position Vectors

The position vectors of three particles of masses $m_1 = 1\text{ kg}$, $m_2 = 2\text{ kg}$, and $m_3 = 3\text{ kg}$ are $\vec{r}_1 = (\hat{i} + 4\hat{j} + \hat{k})\text{ m}$, $\vec{r}_2 = (\hat{i} + \hat{j} + \hat{k})\text{ m}$, and $\vec{r}_3 = (2\hat{i} - \hat{j} - 2\hat{k})\text{ m}$, respectively. Find the position vector of their center of mass.

**Idea / Strategy:** When coordinates are already given in unit-vector form ($\hat{i}, \hat{j}, \hat{k}$), apply the vector COM formula directly and combine like components.

Step 1: Write the COM position vector formula for three particles:

$$
\vec{r}_{CM} = \frac{m_1\vec{r}_1 + m_2\vec{r}_2 + m_3\vec{r}_3}{m_1 + m_2 + m_3}
$$

Step 2: Substitute the given masses and position vectors:

$$
\vec{r}_{CM} = \frac{(1)(\hat{i} + 4\hat{j} + \hat{k}) + (2)(\hat{i} + \hat{j} + \hat{k}) + (3)(2\hat{i} - \hat{j} - 2\hat{k})}{1 + 2 + 3}
$$

Step 3: Expand and group the $\hat{i}$, $\hat{j}$, and $\hat{k}$ components in the numerator:

$$
\vec{r}_{CM} = \frac{(1 + 2 + 6)\hat{i} + (4 + 2 - 3)\hat{j} + (1 + 2 - 6)\hat{k}}{6} = \frac{9\hat{i} + 3\hat{j} - 3\hat{k}}{6}
$$

Step 4: Simplify by dividing numerator and denominator by $3$:

$$
\vec{r}_{CM} = \frac{1}{2}(3\hat{i} + \hat{j} - \hat{k})\text{ m}
$$

---

## Quick Formula Summary

The table below collects every core relation from this lesson for quick revision.

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Position vector of COM ($N$ particles) | $\vec{r}_{cm} = \frac{1}{M}\sum_{i=1}^{n} m_i\vec{r}_i$ | Weighted average position from origin $O$ ($\text{m}$) |
| Total mass | $M = \sum_{i=1}^{n} m_i$ | Sum of all particle masses ($\text{kg}$) |
| Moment of mass | $m_i\vec{r}_i$ | Mass times position vector w.r.t. origin $O$ ($\text{kg}\cdot\text{m}$) |
| Zero mass-moment condition | $\sum_{i=1}^{n} m_i\vec{r}_i = \vec{0}$ | Holds when origin $O$ is placed at the COM |
| Cartesian COM coordinates | $x_{cm} = \frac{\sum m_i x_i}{\sum m_i}$, $y_{cm} = \frac{\sum m_i y_i}{\sum m_i}$, $z_{cm} = \frac{\sum m_i z_i}{\sum m_i}$ | $x, y, z$ components of $\vec{R}_{CM}$ ($\text{m}$) |
| Two-particle distance ratio | $m_1 d_1 = m_2 d_2 \implies \frac{d_1}{d_2} = \frac{m_2}{m_1}$ | COM divides line joining $m_1, m_2$ internally in inverse mass ratio |

---

## Common Mistakes and JEE Traps

| Mistake / Trap | Why It Is Wrong | Correct Approach |
| :--- | :--- | :--- |
| Assuming the COM must lie inside the physical material | A hollow ring or an L-shaped system can have its COM in empty space. | Treat the COM as an imaginary geometric point; it may or may not lie on the system. |
| Taking the simple average $\frac{\vec{r}_1 + \vec{r}_2}{2}$ for unequal masses | Equal weighting only works when $m_1 = m_2$. | Always weight each position by its mass: $\frac{m_1\vec{r}_1 + m_2\vec{r}_2}{m_1 + m_2}$. |
| Writing $\frac{d_1}{d_2} = \frac{m_1}{m_2}$ for two particles | This puts the COM closer to the lighter mass, which contradicts $m_1 d_1 = m_2 d_2$. | Remember $d \propto \frac{1}{m}$: the COM is always closer to the heavier mass ($\frac{d_1}{d_2} = \frac{m_2}{m_1}$). |
| Mixing up vertex labels when setting up coordinates | Swapping which mass sits at $(0, 0)$ vs $(1, 0)$ shifts the calculated COM. | Draw or list a clear coordinate table before substituting values into $x_{cm}$ and $y_{cm}$. |

---

## Quick Check (Try It Yourself)

1. Two particles of masses $4\text{ kg}$ and $12\text{ kg}$ are separated by a distance of $8\text{ m}$. How far is their center of mass from the $4\text{ kg}$ particle?

<details>
<summary>Show Answer & Explanation</summary>

Let $d_1$ be the distance from the $4\text{ kg}$ mass ($m_1 = 4\text{ kg}$) and $d_2$ be the distance from the $12\text{ kg}$ mass ($m_2 = 12\text{ kg}$).

Since $d_1 + d_2 = 8\text{ m}$ and $m_1 d_1 = m_2 d_2$:

$$
4 d_1 = 12 d_2 \implies d_1 = 3 d_2
$$

Substituting $d_2 = \frac{d_1}{3}$ into $d_1 + d_2 = 8$:

$$
d_1 + \frac{d_1}{3} = 8 \implies \frac{4}{3}d_1 = 8 \implies d_1 = 6\text{ m}
$$

The center of mass is **$6\text{ m}$** from the $4\text{ kg}$ particle (and $2\text{ m}$ from the heavier $12\text{ kg}$ particle).

</details>

2. Find the $(x, y)$ coordinates of the center of mass of three particles: $3\text{ kg}$ at $(0, 0)$, $8\text{ kg}$ at $(1\text{ m}, 2\text{ m})$, and $4\text{ kg}$ at $(2\text{ m}, 1\text{ m})$.

<details>
<summary>Show Answer & Explanation</summary>

Total mass $M = 3 + 8 + 4 = 15\text{ kg}$.

$$
x_{CM} = \frac{3(0) + 8(1) + 4(2)}{15} = \frac{16}{15}\text{ m} \approx 1.1\text{ m}
$$

$$
y_{CM} = \frac{3(0) + 8(2) + 4(1)}{15} = \frac{20}{15}\text{ m} \approx 1.3\text{ m}
$$

The center of mass is at **$\left(\frac{16}{15}\text{ m}, \frac{4}{3}\text{ m}\right)$**, or approximately $(1.1\text{ m}, 1.3\text{ m})$.

</details>

3. A system of particles has total mass $M = 5\text{ kg}$, and its center of mass is chosen as the origin $(0, 0, 0)$. If the sum of mass moments of the first two particles is $(6\hat{i} - 4\hat{j})\text{ kg}\cdot\text{m}$, what is the moment of mass of the remaining particle(s) with respect to the origin?

<details>
<summary>Show Answer & Explanation</summary>

When the origin is taken at the center of mass, the sum of all mass moments is zero:

$$
\sum_{i=1}^{n} m_i\vec{r}_i = \vec{0}
$$

Therefore:

$$
(6\hat{i} - 4\hat{j}) + \vec{M}_{\text{rem}} = \vec{0} \implies \vec{M}_{\text{rem}} = (-6\hat{i} + 4\hat{j})\text{ kg}\cdot\text{m}
$$

</details>

