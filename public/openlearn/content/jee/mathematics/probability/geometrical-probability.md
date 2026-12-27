# Geometrical Probability

## Introduction

In classical probability, we count discrete outcomes: $6$ faces on a die, $52$ cards in a deck, or $n$ balls in a bag. Each outcome is a separate, countable item, so we write $P(A) = \frac{n(A)}{n(S)}$.

But what happens when you pick a random point on a line segment, throw a dart at a circle, or choose a point inside a sphere? There are **infinitely many** possible points! You cannot count $n(S)$ or $n(A)$ one by one because both are infinite.

**Geometrical probability** solves this by replacing *counting* with *measuring*:
- On a line (1D), we measure **length**.
- On a plane (2D), we measure **area**.
- In space (3D), we measure **volume**.

### Prerequisites
- Basic classical probability: $P(A) = \frac{\text{favourable outcomes}}{\text{total outcomes}}$ and complementary events $P(\overline{A}) = 1 - P(A)$.
- Elementary geometry: area of a triangle, area of a circle and circular sector ($\frac{1}{2}r^2\theta$), volume of a cube and sphere, and the space diagonal of a cube ($a\sqrt{3}$).
- Linear inequalities in two variables and the triangle inequality.

---

## 1. One-Dimensional Geometrical Probability

### Intuition and Formula
Suppose a point is chosen uniformly at random on a line segment of total length $L$, and a sub-segment of length $l$ (lying inside it) represents our favourable event $A$. Because every point on the segment is equally likely, the probability that the chosen point lands inside the favourable sub-segment is the ratio of the favourable length to the total length:

$$
P(A) = \frac{\text{favourable length}}{\text{total length}} = \frac{l}{L}
$$

### Step-by-Step Justification
1. The sample space $S$ is the entire line segment of length $L$, with $0 < L < \infty$.
2. The favourable event $A$ is a sub-segment (or union of disjoint sub-segments) of total length $l$, where $0 \le l \le L$.
3. Under a uniform random choice, the likelihood of landing in any sub-interval is proportional to its length, giving $P(A) = \frac{l}{L}$, which automatically satisfies $0 \le P(A) \le 1$.

### Example 1: Random Point on a Line Segment of Length $L$
A point is selected uniformly at random on a line segment of length $L$. A favourable sub-segment of length $l$ lies completely inside this segment (where $0 \le l \le L$). Find the probability that the selected point lies on the favourable sub-segment.

**Idea / Strategy:** Identify the 1D sample space (total length $L$) and the favourable region (length $l$), then take their ratio.

**Step 1: Identify the total length.**
The entire segment has length $L$, so the measure of the sample space is $L$.

**Step 2: Identify the favourable length.**
The favourable sub-segment has length $l$, where $0 \le l \le L$.

**Step 3: Compute the probability.**

$$
P = \frac{\text{favourable length}}{\text{total length}} = \frac{l}{L}
$$

**Edge-case check:** If $l = 0$ (a single point), then $P = \frac{0}{L} = 0$. If $l = L$ (the entire segment), then $P = \frac{L}{L} = 1$.

---

## 2. Two-Dimensional Geometrical Probability

### Intuition and Formula
When a point is chosen uniformly at random inside a flat 2D region of total area $A$, and the favourable event corresponds to a subregion of area $a$ inside it, the probability is the ratio of the favourable area to the total area:

$$
P(A) = \frac{\text{favourable area}}{\text{total area}} = \frac{a}{A}
$$

### Step-by-Step Justification
1. The sample space $S$ is a bounded 2D region of finite area $A > 0$.
2. The favourable event corresponds to a subregion of area $a$ with $0 \le a \le A$.
3. Sometimes a problem starts in 1D (such as breaking a stick into three parts) with **two** independent random choices $x$ and $y$. In such cases, each pair $(x, y)$ corresponds to a point in a 2D region, so we translate the constraints into inequalities in the $xy$-plane and compute the ratio of areas.

### Example 2: Point Closer to the Centre Than the Circumference of a Circle
A point is taken at random inside a circle of radius $r$. Find the probability that the point is closer to the centre than to the circumference.

![Concentric circles sharing the same centre](assets/concentric-circles.webp)
*Figure: Concentric circles illustrate how points within half the radius of the outer circle form a smaller inner circle of one-fourth the area.*

**Idea / Strategy:** Express the condition "closer to the centre than to the circumference" as an inequality on the distance $d$ from the centre, identify the resulting inner circle, and divide its area by the area of the full circle.

**Step 1: Find the total area of the sample space.**
The sample space is the interior of a circle of radius $r$:

$$
A = \pi r^2
$$

**Step 2: Translate the geometric condition into a distance inequality.**
Let the point be at distance $d$ from the centre $O$ (where $0 \le d < r$). Its shortest distance to the circumference along the radial line is $r - d$. For the point to be closer to the centre than to the circumference:

$$
d < r - d
$$

$$
2d < r \implies d < \frac{r}{2}
$$

**Step 3: Find the favourable area.**
The condition $d < \frac{r}{2}$ describes a concentric circle of radius $\frac{r}{2}$:

$$
a = \pi \left(\frac{r}{2}\right)^2 = \frac{\pi r^2}{4}
$$

**Step 4: Compute the probability.**

$$
P = \frac{a}{A} = \frac{\pi \left(\frac{r}{2}\right)^2}{\pi r^2} = \frac{\frac{\pi r^2}{4}}{\pi r^2} = \frac{1}{4}
$$

### Example 3: Point Inside an Equilateral Triangle at Distance Greater Than $1$ from Every Corner
A point is selected at random inside an equilateral triangle whose side length is $3$. Find the probability that its distance from any corner is greater than $1$.

![An equilateral triangle with equal sides and 60-degree interior angles](assets/equilateral-triangle.webp)
*Figure: An equilateral triangle has three equal sides and 60-degree interior angles, so each corner sector covers a central angle of pi/3 radians.*

**Idea / Strategy:** It is easier to find the *unfavourable* region first. A point within distance $1$ of a corner lies inside a circular sector of radius $1$ centred at that corner. Subtract the area of the three corner sectors from the area of the triangle.

**Step 1: Find the total area of the equilateral triangle.**
For an equilateral triangle of side $s = 3$:

$$
A = \frac{\sqrt{3}}{4} s^2 = \frac{\sqrt{3}}{4} \times 3^2 = \frac{9\sqrt{3}}{4}
$$

**Step 2: Check whether the corner sectors overlap.**
Each corner sector has radius $1$. Since the side length of the triangle is $3$ and $1 + 1 = 2 < 3$, the three circular sectors around the three vertices do **not** overlap.

**Step 3: Compute the area of the three excluded sectors.**
In an equilateral triangle, each interior angle is $60^\circ = \frac{\pi}{3}$ radians. Using the area of a sector formula $\frac{1}{2} r^2 \theta$ with $r = 1$ and $\theta = \frac{\pi}{3}$:

$$
\text{Area of one sector} = \frac{1}{2} (1)^2 \left(\frac{\pi}{3}\right) = \frac{\pi}{6}
$$

Since there are $3$ identical corners:

$$
\text{Total excluded area} = 3 \times \frac{\pi}{6} = \frac{\pi}{2}
$$

**Step 4: Find the favourable area and the probability.**

$$
a = \frac{9\sqrt{3}}{4} - \frac{\pi}{2}
$$

$$
P = \frac{a}{A} = \frac{\frac{9\sqrt{3}}{4} - \frac{\pi}{2}}{\frac{9\sqrt{3}}{4}} = 1 - \frac{\frac{\pi}{2}}{\frac{9\sqrt{3}}{4}} = 1 - \frac{2\pi}{9\sqrt{3}}
$$

### Example 4: Breaking a Stick of Length $l$ into Three Parts to Form a Triangle
A stick of length $l$ is broken into three parts. Find the probability that these three parts form a triangle.

**Idea / Strategy:** Let the first two parts have lengths $x$ and $y$, so the third part has length $z = l - (x + y)$. Since $x$ and $y$ vary continuously, map the valid lengths (sample space) and the triangle-inequality conditions (favourable region) onto the $xy$-plane and take the ratio of their areas.

**Step 1: Define the sample space in the $xy$-plane.**
All three parts must have positive lengths:

$$
x > 0, \quad y > 0, \quad z = l - (x + y) > 0 \implies x + y < l
$$

In the $xy$-plane, the region $\{x > 0,\; y > 0,\; x + y < l\}$ is a right-angled triangle with vertices $(0,0)$, $(l,0)$, and $(0,l)$. Its area is:

$$
A = \frac{1}{2} \times l \times l = \frac{l^2}{2}
$$

**Step 2: Apply the triangle inequality.**
For three segments of lengths $x, y, z$ to form a triangle, the sum of any two lengths must be strictly greater than the third:

1. $x + y > z$:

$$
x + y > l - (x + y) \implies 2(x + y) > l \implies x + y > \frac{l}{2}
$$

2. $x + z > y$:

$$
x + l - (x + y) > y \implies l > 2y \implies y < \frac{l}{2}
$$

3. $y + z > x$:

$$
y + l - (x + y) > x \implies l > 2x \implies x < \frac{l}{2}
$$

**Step 3: Identify the favourable region and its area.**
The inequalities $x < \frac{l}{2}$, $y < \frac{l}{2}$, and $x + y > \frac{l}{2}$ form a smaller right-angled triangle inside the sample space, with vertices $\left(\frac{l}{2}, 0\right)$, $\left(0, \frac{l}{2}\right)$, and $\left(\frac{l}{2}, \frac{l}{2}\right)$.

Its base is $\frac{l}{2}$ and its height is $\frac{l}{2}$, so its area is:

$$
a = \frac{1}{2} \times \frac{l}{2} \times \frac{l}{2} = \frac{l^2}{8}
$$

**Step 4: Compute the probability.**

$$
P = \frac{a}{A} = \frac{\frac{l^2}{8}}{\frac{l^2}{2}} = \frac{1}{4}
$$

---

## 3. Three-Dimensional Geometrical Probability

### Intuition and Formula
When a point is chosen uniformly at random inside a 3D solid of total volume $V$, and the favourable event corresponds to a subregion of volume $v$ inside it, the probability is the ratio of the favourable volume to the total volume:

$$
P(A) = \frac{\text{favourable volume}}{\text{total volume}} = \frac{v}{V}
$$

### Step-by-Step Justification
1. The sample space $S$ is a 3D solid of finite volume $V > 0$.
2. The favourable event corresponds to a subregion of volume $v$ with $0 \le v \le V$.
3. Because every point in the solid is equally likely, the probability depends solely on the volume ratio $\frac{v}{V}$.

### Example 5: Point Inside a Circumscribed Sphere Outside the Inscribed Cube
A sphere of radius $r$ is circumscribed about a cube. Find the probability that a point lies in the sphere but outside the cube.

![Cube showing its face diagonal AC and space diagonal AC'](assets/cube-diagonals.webp)
*Figure: The space diagonal AC' of a cube equals a*sqrt(3), which matches the diameter 2r of its circumscribed sphere.*

**Idea / Strategy:** Relate the side length $a$ of the inscribed cube to the radius $r$ of the circumscribed sphere using the cube's space diagonal. Then subtract the cube's volume from the sphere's volume and divide by the sphere's volume.

**Step 1: Relate the cube's side length $a$ to the sphere's radius $r$.**
When a sphere is circumscribed about a cube, all $8$ vertices of the cube lie on the surface of the sphere. Therefore, the **space diagonal** of the cube equals the **diameter** of the sphere:

$$
a\sqrt{3} = 2r \implies a = \frac{2r}{\sqrt{3}}
$$

**Step 2: Find the total volume of the sphere.**

$$
V = \frac{4}{3}\pi r^3
$$

**Step 3: Find the volume of the cube.**

$$
V_{\text{cube}} = a^3 = \left(\frac{2r}{\sqrt{3}}\right)^3 = \frac{8r^3}{3\sqrt{3}}
$$

**Step 4: Find the favourable volume (inside the sphere, outside the cube).**

$$
v = V - V_{\text{cube}} = \frac{4}{3}\pi r^3 - \left(\frac{2r}{\sqrt{3}}\right)^3 = \frac{4}{3}\pi r^3 - \frac{8r^3}{3\sqrt{3}}
$$

**Step 5: Compute the probability.**

$$
P = \frac{v}{V} = \frac{\frac{4}{3}\pi r^3 - \frac{8r^3}{3\sqrt{3}}}{\frac{4}{3}\pi r^3} = 1 - \frac{\frac{8}{3\sqrt{3}}}{\frac{4}{3}\pi} = 1 - \frac{2}{\sqrt{3}\pi}
$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| One-Dimensional Probability | $P = \frac{l}{L}$ | $0 \le l \le L$, $L > 0$ (lengths) |
| Two-Dimensional Probability | $P = \frac{a}{A}$ | $0 \le a \le A$, $A > 0$ (areas) |
| Three-Dimensional Probability | $P = \frac{v}{V}$ | $0 \le v \le V$, $V > 0$ (volumes) |
| Area of Circular Sector | $A_{\text{sector}} = \frac{1}{2} r^2 \theta$ | $\theta$ in radians |
| Space Diagonal of Cube in Sphere | $a\sqrt{3} = 2r \implies a = \frac{2r}{\sqrt{3}}$ | Cube inscribed in sphere of radius $r$ |

---

## Common Mistakes and JEE Traps

| Mistake (Wrong) | Correction (Right) |
| :--- | :--- |
| **Using radius instead of area in 2D:** In Example 2, writing $P = \frac{r/2}{r} = \frac{1}{2}$ because the favourable radius is half of $r$. | A point is chosen in a **2D circle**, not on a 1D radius. You must compare **areas**: $P = \frac{\pi(r/2)^2}{\pi r^2} = \frac{1}{4}$. |
| **Using face diagonal instead of space diagonal for a cube in a sphere:** Setting $a\sqrt{2} = 2r$. | Only the **space diagonal** connects opposite vertices across the 3D cube and passes through the sphere's centre: $a\sqrt{3} = 2r$. |
| **Applying only one triangle inequality in the broken-stick problem:** Checking only $x + y > l/2$ and forgetting $x < l/2$ and $y < l/2$. | All **three** triangle inequalities ($x + y > z$, $y + z > x$, $z + x > y$) must hold simultaneously, bounding the favourable region to the inner triangle of area $\frac{l^2}{8}$. |
| **Forgetting to check if excluded regions overlap:** Blindly subtracting sector areas in 2D problems without checking if the sectors intersect. | Always verify whether excluded regions overlap (in Example 3, radius $1 + 1 = 2 < 3$, so the sectors are disjoint). |

---

## Quick Check (Try It Yourself)

1. A point is selected at random inside a circle of radius $6$. What is the probability that its distance from the centre is less than $2$?

<details>
<summary>Show Answer & Explanation</summary>

The total area of the circle of radius $6$ is:

$$
A = \pi (6)^2 = 36\pi
$$

The favourable region is a concentric circle of radius $2$, with area:

$$
a = \pi (2)^2 = 4\pi
$$

Therefore, the required probability is:

$$
P = \frac{a}{A} = \frac{4\pi}{36\pi} = \frac{1}{9}
$$

</details>

2. A point is chosen at random inside an equilateral triangle of side $4$. What is the probability that its distance from any vertex is greater than $1$?

<details>
<summary>Show Answer & Explanation</summary>

Total area of the equilateral triangle of side $4$:

$$
A = \frac{\sqrt{3}}{4}(4)^2 = 4\sqrt{3}
$$

Since $1 + 1 = 2 < 4$, the three circular sectors of radius $1$ and angle $\frac{\pi}{3}$ at the vertices do not overlap. Their combined area is:

$$
3 \times \frac{1}{2}(1)^2\left(\frac{\pi}{3}\right) = \frac{\pi}{2}
$$

The favourable area is $a = 4\sqrt{3} - \frac{\pi}{2}$, so:

$$
P = \frac{4\sqrt{3} - \frac{\pi}{2}}{4\sqrt{3}} = 1 - \frac{\pi}{8\sqrt{3}}
$$

</details>

3. A stick of length $10\text{ cm}$ is broken into three parts. What is the probability that the three parts can form a triangle?

<details>
<summary>Show Answer & Explanation</summary>

By the broken-stick result (Example 4), the probability that three parts of a stick of length $l$ form a triangle is independent of $l$ and equals:

$$
P = \frac{\frac{l^2}{8}}{\frac{l^2}{2}} = \frac{1}{4}
$$

Substituting $l = 10$ gives the same ratio $\frac{100/8}{100/2} = \frac{1}{4}$.

</details>

