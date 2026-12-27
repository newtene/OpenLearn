## Introduction

Every time you drop a pen, watch the Moon cross the night sky, or see Earth orbit the Sun, you are witnessing the exact same invisible pull at work. Before the seventeenth century, people assumed that the laws governing falling objects on Earth were completely different from the laws governing the motion of planets in the heavens. **Newton's Universal Law of Gravitation** shattered that divide by showing that a single, universal attractive force governs both an apple falling to the ground and planets sweeping around the Sun.

Think of gravity like an invisible elastic cord connecting every pair of objects with mass in the universe. Unlike a real cord, it never snaps, passes effortlessly through walls or empty space, and pulls both objects toward each other with equal strength whether they are two tiny marbles on a table or two massive stars light-years apart. Even though this pull is extraordinarily weak between everyday objects, it is the sole force holding together our solar system, galaxies, and interstellar structures.

**Prerequisites:** To follow this lesson comfortably, you should be familiar with:
- Basic **vectors** (magnitude, direction, unit vectors, and vector addition).
- **Newton's Second Law** ($F = ma$) and **Third Law** (action-reaction pairs).
- **Uniform circular motion** (centripetal force $F_c = \frac{mv^2}{r}$).
- Basic **integral calculus** (for the final worked example involving a continuous rod).

---

## Discovery of the Law of Gravitation

The discovery of the universal law of gravitation is widely regarded as a classic model of how modern science progresses moving from bold ideas, to meticulous measurements, to mathematical patterns, and finally to a unifying physical theory.

```mermaid
flowchart LR
    A["Nicolaus Copernicus (1473–1543)<br/>Proposed heliocentric hypothesis<br/>of planetary motion"] --> B["Tycho Brahe (1546–1601)<br/>Recorded careful experimental<br/>measurements of planet & Sun positions"]
    B --> C["Johannes Kepler (1571–1630)<br/>Analyzed Brahe's data and<br/>formulated empirical laws"]
    C --> D["Isaac Newton (1642–1727)<br/>Developed the general theory:<br/>Universal Law of Gravitation"]
```

Each scientist built directly on the work of the previous one:
- **Nicolaus Copernicus (1473–1543)** put forward the hypothesis about planetary motion (placing the Sun at the center).
- **Tycho Brahe (1546–1601)** spent years making careful, high-precision experimental measurements of the positions of the planets and the Sun.
- **Johannes Kepler (1571–1630)** analyzed Brahe's observational data and distilled it into empirical laws describing how planets orbit.
- **Isaac Newton (1642–1727)** developed the general theory the Universal Law of Gravitation that explained *why* Kepler's laws work and unified terrestrial and celestial mechanics.

---

## Newton's Universal Law of Gravitation

Why does a bowling ball feel much heavier than a tennis ball, and why does Earth pull on you far more strongly than a distant star does? Intuition tells us two things: more mass means a stronger pull, and greater distance weakens that pull. Newton captured both ideas in one clean mathematical law.

![Diagram showing two point masses m1 and m2 separated by distance r attracting each other with equal and opposite gravitational forces.](content/jee/physics/newtons-laws-of-motion-and-friction/assets/universal-gravitation.webp)
*Figure: Two point masses m1 and m2 separated by distance r exert equal and opposite attractive gravitational forces on each other along the line joining their centers.*

**Statement:** Every particle in the universe attracts every other particle. The force of attraction between two particles is directly proportional to the product of their masses and inversely proportional to the square of the distance between them.

Consider two point masses $m_1$ and $m_2$ separated by a distance $r$. The magnitude of the gravitational force $F$ between them satisfies:

$$
F \propto \frac{m_1 m_2}{r^2}
$$

Replacing the proportionality with a constant gives the **Universal Law of Gravitation**:

$$
F = \frac{G m_1 m_2}{r^2}
$$

Here, $G$ is the **universal gravitational constant**, whose value is:

$$
G = 6.67 \times 10^{-11}\ \text{N m}^2\text{ kg}^{-2}
$$

### Dimensional Formula of $G$

To find the dimensions of $G$, rearrange the force formula to isolate $G$:

$$
G = \frac{F r^2}{m_1 m_2}
$$

Substitute the dimensional formulas of force $[F] = [\text{M L T}^{-2}]$, distance squared $[r^2] = [\text{L}^2]$, and mass product $[m_1 m_2] = [\text{M}^2]$:

$$
[G] = \frac{[\text{M L T}^{-2}][\text{L}^2]}{[\text{M}^2]} = [\text{M}^{-1}\text{L}^3\text{T}^{-2}]
$$

---

## Vector Form of Newton's Law of Gravitation

Knowing only the magnitude of the force tells us *how hard* two masses pull on each other, but not *which way* each mass is pulled. In three-dimensional problems, we need the **vector form** to keep track of direction automatically.

Suppose mass $m_1$ and mass $m_2$ are located in space:
- Let $\vec{r}_{21}$ be the displacement vector pointing **from $m_1$ to $m_2$**.
- Let $\vec{r}_{12}$ be the displacement vector pointing **from $m_2$ to $m_1$** (so $\vec{r}_{12} = -\vec{r}_{21}$).
- Let $\vec{F}_{21}$ be the gravitational force exerted **on $m_2$ by $m_1$**.
- Let $\vec{F}_{12}$ be the gravitational force exerted **on $m_1$ by $m_2$**.

Because gravity is always **attractive**, the force $\vec{F}_{21}$ pulls $m_2$ *toward* $m_1$ which is the exact opposite direction of $\vec{r}_{21}$ (which points *from* $m_1$ *to* $m_2$). Using the unit vector $\hat{r}_{21} = \frac{\vec{r}_{21}}{r_{21}}$, we write:

$$
\vec{F}_{21} = -\frac{G m_1 m_2}{r_{21}^2}\hat{r}_{21} = -\frac{G m_1 m_2}{r_{21}^3}\vec{r}_{21}
$$

The negative sign carries two crucial physical meanings:
1. The direction of $\vec{F}_{21}$ is opposite to $\vec{r}_{21}$.
2. The gravitational force is **attractive** in nature.

Similarly, the force on $m_1$ due to $m_2$ is:

$$
\vec{F}_{12} = -\frac{G m_1 m_2}{r_{12}^2}\hat{r}_{12} = -\frac{G m_1 m_2}{r_{12}^3}\vec{r}_{12}
$$

Since $\vec{r}_{12} = -\vec{r}_{21}$ and $r_{12} = r_{21}$, it follows immediately that:

$$
\vec{F}_{21} = -\vec{F}_{12}
$$

This confirms that the gravitational forces between two bodies are equal in magnitude and opposite in direction.

---

## Six Important Characteristics of Gravitational Force

Before solving multi-body problems, it helps to know the core rules that gravitational forces always obey.

| Characteristic | What It Means | Key Implication |
| :--- | :--- | :--- |
| 1. Action-reaction pair | $\vec{F}_{21} = -\vec{F}_{12}$ | Both bodies pull each other with equal magnitude and opposite directions. |
| 2. Central force | Acts along the line joining the centers of the two interacting bodies | Produces zero torque about the line joining the centers; angular momentum is conserved in two-body central motion. |
| 3. Medium-independent | Independent of the medium between the two bodies | Whether masses are in vacuum, air, or water, the gravitational force between them is unchanged. |
| 4. Independent of other bodies | Force between two bodies does not depend on the presence of other bodies | Allows us to use the Principle of Superposition cleanly. |
| 5. Scale-dependent significance | Negligible for light bodies; appreciable for massive bodies | Tiny between everyday objects, but huge ($\sim 10^{27}\ \text{N}$ between Sun and Earth at $1.5 \times 10^7\ \text{km}$) for stars and planets. |
| 6. Long-range force | Effective even when separation is very large | Binds planets, stars, galaxies, and interstellar systems across vast distances. |

---

## Principle of Superposition

Real physical systems rarely consist of just two isolated particles. What happens when a mass $m$ is surrounded by several other masses $m_1, m_2, m_3, \dots$?

![Vector diagram showing the total gravitational force on mass m1 as the vector sum of forces from m2 and m3.](assets/gravitational-superposition-three-masses.webp)
*Figure: Principle of superposition: the net gravitational force on m1 is the vector sum of the individual attractive forces exerted by m2 and m3.*

Because the gravitational force between any two particles is **unaffected by the presence of other nearby particles** in space, we can calculate the force from each neighbor one by one as if the others weren't there and then add those force vectors together.

**Principle of Superposition:** The total gravitational force acting on a particle is the **vector sum** of all the individual gravitational forces exerted on it by each mass taken alone:

$$
\vec{F} = \vec{F}_1 + \vec{F}_2 + \vec{F}_3 + \dots
$$

Note that this is a **vector** sum, not a simple addition of numbers. You must account for both the magnitude and the direction of every individual force.

---

## Worked Examples

### Example 1: Mutual Gravitational Force and Initial Acceleration

**Problem:** Two particles of masses $1\ \text{kg}$ and $2\ \text{kg}$ are placed at a separation of $50\ \text{cm}$. Assuming that the only forces acting on the particles are their mutual gravitation, find the mutual gravitational force and the initial acceleration of the heavier particle.

**Idea / Strategy:** Convert the separation into standard SI units (meters), apply Newton's Universal Law of Gravitation to find the mutual force $F$, and then use Newton's Second Law ($a = \frac{F}{m_2}$) on the heavier mass ($m_2 = 2\ \text{kg}$).

**Step 1: List the given quantities in SI units.**
- $m_1 = 1\ \text{kg}$
- $m_2 = 2\ \text{kg}$
- $r = 50\ \text{cm} = 0.5\ \text{m}$
- $G = 6.67 \times 10^{-11}\ \text{N m}^2\text{ kg}^{-2}$

**Step 2: Calculate the mutual gravitational force.**

$$
F = \frac{G m_1 m_2}{r^2} = \frac{6.67 \times 10^{-11} \times 1 \times 2}{(0.5)^2}
$$

$$
F = \frac{13.34 \times 10^{-11}}{0.25} \approx 5.3 \times 10^{-10}\ \text{N}
$$

**Step 3: Find the initial acceleration of the heavier particle ($m_2 = 2\ \text{kg}$).**

$$
a = \frac{F}{m_2} = \frac{5.3 \times 10^{-10}}{2} = 2.65 \times 10^{-10}\ \text{m s}^{-2}
$$

This tiny acceleration shows just how weak gravity is between everyday objects yet it is the very force that binds our solar system, galaxies, and the universe together.

---

### Example 2: Finding the Equilibrium Point Between Two Masses

**Problem:** Two stationary particles of masses $M_1$ and $M_2$ are at a distance $d$ apart. A third particle of mass $m$, lying on the line joining the particles, experiences no resultant gravitational force. What is the distance of this particle from $M_1$?

**Idea / Strategy:** Place the third mass $m$ at a distance $r$ from $M_1$ (and therefore $d - r$ from $M_2$). The two gravitational pulls on $m$ point in opposite directions along the line. For the net force to be zero, their magnitudes must be equal.

**Step 1: Write the magnitudes of the two opposing forces on $m$.**
- Force on $m$ toward $M_1$:

$$
F_1 = \frac{G M_1 m}{r^2}
$$

- Force on $m$ toward $M_2$:

$$
F_2 = \frac{G M_2 m}{(d - r)^2}
$$

**Step 2: Set $F_1 = F_2$ for zero net force.**

$$
\frac{G M_1 m}{r^2} = \frac{G M_2 m}{(d - r)^2}
$$

Cancel $G$ and $m$ from both sides:

$$
\left(\frac{d - r}{r}\right)^2 = \frac{M_2}{M_1}
$$

**Step 3: Take the positive square root (since $0 < r < d$) and solve for $r$.**

$$
\frac{d}{r} - 1 = \sqrt{\frac{M_2}{M_1}}
$$

$$
\frac{d}{r} = 1 + \sqrt{\frac{M_2}{M_1}} = \frac{\sqrt{M_1} + \sqrt{M_2}}{\sqrt{M_1}}
$$

$$
r = d \left(\frac{\sqrt{M_1}}{\sqrt{M_1} + \sqrt{M_2}}\right)
$$

Notice that the equilibrium position does not depend on the test mass $m$, and it always lies closer to the smaller mass.

---

### Example 3: Three Particles Orbiting in an Equilateral Triangle

**Problem:** Three particles, each of mass $m$, are situated at the vertices of an equilateral triangle of side $a$. The only forces acting on the particles are their mutual gravitational forces. It is desired that each particle moves in a circle while maintaining their original separation $a$. Determine the initial velocity that should be given to each particle and the time period of circular motion.

**Idea / Strategy:** By symmetry, each particle orbits the centroid of the equilateral triangle. Use the Principle of Superposition to find the net gravitational force on one particle due to the other two, find the radius of the circular orbit (circumradius), and equate the net gravitational force to the required centripetal force $\frac{mv^2}{r}$.

**Step 1: Find the net gravitational force on any one particle (say at vertex $A$).**

The other two particles at $B$ and $C$ each pull particle $A$ with equal magnitude:

$$
F_{AB} = F_{AC} = \frac{G m^2}{a^2}
$$

Since the angle between $\vec{F}_{AB}$ and $\vec{F}_{AC}$ in an equilateral triangle is $60^\circ$, the resultant force $F_A$ is:

$$
F_A = \sqrt{F_{AB}^2 + F_{AC}^2 + 2 F_{AB} F_{AC} \cos 60^\circ}
$$

Since $\cos 60^\circ = \frac{1}{2}$ and $F_{AB} = F_{AC} = \frac{G m^2}{a^2}$:

$$
F_A = \sqrt{F_{AB}^2 + F_{AB}^2 + F_{AB}^2} = \sqrt{3}\,F_{AB} = \frac{\sqrt{3}\,G m^2}{a^2}
$$

This resultant force points directly toward the centroid of the triangle.

**Step 2: Find the radius $r$ of the circular orbit.**

The distance from a vertex to the centroid (circumradius) is $\frac{2}{3}$ of the altitude ($a \sin 60^\circ$):

$$
r = \frac{2}{3} \times a \sin 60^\circ = \frac{2}{3} \times a \frac{\sqrt{3}}{2} = \frac{a}{\sqrt{3}}
$$

**Step 3: Equate the net gravitational force to the centripetal force.**

If each particle is given a tangential velocity $v$, then:

$$
\frac{m v^2}{r} = \frac{m v^2}{a / \sqrt{3}} = \frac{\sqrt{3}\,m v^2}{a}
$$

Setting this equal to $F_A$:

$$
\frac{\sqrt{3}\,m v^2}{a} = \frac{\sqrt{3}\,G m^2}{a^2}
$$

$$
v^2 = \frac{G m}{a} \implies v = \sqrt{\frac{G m}{a}}
$$

**Step 4: Calculate the time period $T$ of circular motion.**

$$
T = \frac{2 \pi r}{v} = \frac{2 \pi (a / \sqrt{3})}{\sqrt{G m / a}} = 2 \pi \sqrt{\frac{a^3}{3 G m}}
$$

---

### Example 4: Gravitational Force Between a Point Mass and a Uniform Rod

**Problem:** Find the gravitational force exerted by a point mass $m$ on a uniform rod of mass $M$ and length $l$, placed along the same straight line at a distance $a$ from the nearest end of the rod.

**Idea / Strategy:** Newton's law $F = \frac{Gm_1m_2}{r^2}$ applies directly only to *point* masses. Because different parts of the rod are at different distances from $m$, slice the rod into tiny point-like elements of length $dx$, find the force $dF$ on one element, and integrate along the entire length of the rod using superposition.

**Step 1: Set up a differential mass element.**

Consider a small element of length $dx$ at a distance $x$ from the near end of the rod. Its distance from the point mass $m$ is $(x + a)$.

Since the rod is uniform, its linear mass density is $\frac{M}{l}$, so the mass of the element is:

$$
dM = \frac{M}{l}\,dx
$$

**Step 2: Write the gravitational force $dF$ on the element.**

$$
dF = \frac{G\,dM\,m}{(x + a)^2} = \frac{G M m}{l} \frac{dx}{(x + a)^2}
$$

Because every element lies along the same horizontal line toward $m$, all $dF$ vectors point in the same direction and can be integrated directly.

**Step 3: Integrate from $x = 0$ to $x = l$.**

$$
F = \int_0^l \frac{G M m}{l} \frac{dx}{(x + a)^2} = \frac{G M m}{l} \left[ -\frac{1}{x + a} \right]_0^l
$$

$$
F = \frac{G M m}{l} \left( -\frac{1}{l + a} + \frac{1}{a} \right) = \frac{G M m}{l} \left( \frac{l}{a(l + a)} \right)
$$

$$
F = \frac{G M m}{a(l + a)}
$$

Notice that if the point mass is very far away ($a \gg l$), then $a + l \approx a$, and the formula simplifies to $\frac{G M m}{a^2}$ the rod behaves just like a point mass!

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Universal Law of Gravitation (Scalar) | $F = \frac{G m_1 m_2}{r^2}$ | Magnitude of attractive force between point masses $m_1, m_2$ separated by $r$ ($\text{N}$) |
| Universal Gravitational Constant | $G = 6.67 \times 10^{-11}\ \text{N m}^2\text{ kg}^{-2}$ | Universal constant; dimensions $[\text{M}^{-1}\text{L}^3\text{T}^{-2}]$ |
| Vector Form of Gravitational Force | $\vec{F}_{21} = -\frac{G m_1 m_2}{r_{21}^2}\hat{r}_{21} = -\frac{G m_1 m_2}{r_{21}^3}\vec{r}_{21}$ | Force on $m_2$ due to $m_1$; $\vec{F}_{21} = -\vec{F}_{12}$ ($\text{N}$) |
| Principle of Superposition | $\vec{F} = \vec{F}_1 + \vec{F}_2 + \vec{F}_3 + \dots$ | Net force is the vector sum of individual forces ($\text{N}$) |
| Equilibrium Point Between $M_1$ and $M_2$ | $r = d \left(\frac{\sqrt{M_1}}{\sqrt{M_1} + \sqrt{M_2}}\right)$ | Distance from $M_1$ where net force on a third mass is zero ($\text{m}$) |
| Point Mass and Uniform Rod Force | $F = \frac{G M m}{a(l + a)}$ | Force between point mass $m$ and rod of mass $M$, length $l$ at distance $a$ ($\text{N}$) |

---

## Common Mistakes and JEE Traps

1. **Treating the rod as a point mass at its center of mass**
   - **Wrong:** Placing the entire rod mass $M$ at its midpoint ($a + \frac{l}{2}$) and writing $F = \frac{G M m}{(a + l/2)^2}$.
   - **Right:** Because gravitational force varies as $\frac{1}{r^2}$ (nonlinearly), you must integrate $dF$ over the rod, which gives $F = \frac{G M m}{a(l + a)}$.

2. **Adding gravitational forces as scalars instead of vectors**
   - **Wrong:** Computing the net force on a mass at the vertex of an equilateral triangle as $F_1 + F_2 = \frac{2 G m^2}{a^2}$.
   - **Right:** Always add forces vectorially using the angle between them: $F_{\text{net}} = \sqrt{F_1^2 + F_2^2 + 2 F_1 F_2 \cos 60^\circ} = \frac{\sqrt{3}\,G m^2}{a^2}$.

3. **Confusing the radius of the orbit with the side length in the 3-particle triangle problem**
   - **Wrong:** Using $r = a$ in the centripetal force formula $\frac{m v^2}{r}$.
   - **Right:** Each particle orbits the centroid of the equilateral triangle, so the orbital radius is the circumradius $r = \frac{a}{\sqrt{3}}$.

4. **Using $r_{21}^2$ in the denominator with $\vec{r}_{21}$ instead of $\hat{r}_{21}$**
   - **Wrong:** Writing $\vec{F}_{21} = -\frac{G m_1 m_2}{r_{21}^2}\vec{r}_{21}$.
   - **Right:** Either use the unit vector $\hat{r}_{21}$ with $r_{21}^2$, or the full displacement vector $\vec{r}_{21}$ with $r_{21}^3$: $\vec{F}_{21} = -\frac{G m_1 m_2}{r_{21}^3}\vec{r}_{21}$.

---

## Quick Check (Try It Yourself)

1. Two spheres of mass $M$ and $4M$ are separated by a distance $d$. At what distance from the mass $M$ along the line joining them is the net gravitational force on a small mass $m$ equal to zero?

<details>
<summary>Show Answer & Explanation</summary>

Using the equilibrium formula $r = d \left(\frac{\sqrt{M_1}}{\sqrt{M_1} + \sqrt{M_2}}\right)$ with $M_1 = M$ and $M_2 = 4M$:

$$r = d \left(\frac{\sqrt{M}}{\sqrt{M} + \sqrt{4M}}\right) = d \left(\frac{\sqrt{M}}{\sqrt{M} + 2\sqrt{M}}\right) = \frac{d}{3}$$

So the equilibrium point is at a distance $\frac{d}{3}$ from the mass $M$.

</details>

2. If the distance between two point masses is doubled and both masses are also doubled, by what factor does the gravitational force between them change?

<details>
<summary>Show Answer & Explanation</summary>

Initially, $F = \frac{G m_1 m_2}{r^2}$. With $m_1' = 2m_1$, $m_2' = 2m_2$, and $r' = 2r$:

$$F' = \frac{G (2m_1)(2m_2)}{(2r)^2} = \frac{4 G m_1 m_2}{4 r^2} = F$$

The gravitational force remains unchanged (factor of $1$).

</details>

3. Two equal masses $m$ are placed at two vertices of an equilateral triangle of side $a$. What is the magnitude of the net gravitational force on a third mass $m$ placed at the third vertex?

<details>
<summary>Show Answer & Explanation</summary>

Each of the two masses exerts a force of magnitude $F_0 = \frac{G m^2}{a^2}$ on the third mass, directed along the sides of the triangle at an angle of $60^\circ$ to each other. By vector addition:

$$F_{\text{net}} = \sqrt{F_0^2 + F_0^2 + 2 F_0^2 \cos 60^\circ} = \sqrt{3}\,F_0 = \frac{\sqrt{3}\,G m^2}{a^2}$$

</details>

