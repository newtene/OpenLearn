## Introduction

Imagine you are driving toward an intersection while another car approaches on a perpendicular road, or two ships are steaming across open water in different directions. From the ground, both objects trace separate paths, and predicting whether they will collide or how close they will get feels like tracking two moving targets at once.

**Why it matters:** In physics, air traffic control, maritime navigation, and competitive exams like JEE, you rarely need to track both objects simultaneously. By stepping into the reference frame of one moving body, you freeze it in place and reduce a two-body problem into a single straight-line motion problem.

**Everyday analogy:** Think about looking out the window of a moving train at another train on a parallel track. If both trains move at the same speed in the same direction, the other train looks completely stationary to you. If it moves slightly faster or at an angle, you only perceive its *relative* motion. That same shift in perspective turns complex collision and closest-approach problems into simple geometry.

**Prerequisites:** Before starting this lesson, you should be comfortable with:
- Breaking a 2D vector into horizontal ($x$) and vertical ($y$) components using $\cos\theta$ and $\sin\theta$.
- Basic right-triangle trigonometry ($\sin\theta$, $\cos\theta$, $\tan\theta$) and the Pythagorean theorem.
- Equations of projectile motion under uniform gravity ($a_x = 0$, $a_y = -g$).

---

## Geometric Method for Shortest Distance Between Two Moving Bodies

### Fixing One Observer at Rest

When two bodies $A$ and $B$ move with constant velocities $\vec{v}_A$ and $\vec{v}_B$, their separation changes continuously. Instead of writing distance as a function of time and using calculus, we can use a clean geometric trick: **make one body stationary**.

![Diagram showing relative velocity vector subtraction between two moving bodies](assets/relative-velocity.webp)
*Figure: Relative velocity vector relationship between two moving objects in a plane.*

To view the motion of $A$ from the perspective of $B$, we apply $B$'s velocity in reverse ($-\vec{v}_B$) to both bodies. This brings $B$ to rest at the origin ($\vec{v}_{BB} = \vec{0}$), while $A$ moves with the relative velocity:

$$
\vec{v}_{AB} = \vec{v}_A - \vec{v}_B
$$

Because both $\vec{v}_A$ and $\vec{v}_B$ are constant, $\vec{v}_{AB}$ is also constant. Therefore, in $B$'s frame of reference, $A$ travels along a **straight line** in the direction of $\vec{v}_{AB}$.

### Dropping a Perpendicular to the Relative Velocity Vector

Once $B$ is fixed at a point and $A$ moves along a straight line, finding the shortest distance between them is pure geometry: **the shortest distance from a point to a straight line is the perpendicular distance**.

![Diagram of a straight-line path and the perpendicular distance of closest approach to a fixed point](assets/closest-approach.webp)
*Figure: Dropping a perpendicular from a fixed observer to a straight-line trajectory gives the distance of closest approach.*

```mermaid
flowchart TD
    A["Start with velocities v_A and v_B and initial positions"] --> B["Fix observer B at rest: v_BB = 0"]
    B --> C["Find relative velocity v_AB = v_A - v_B"]
    C --> D["Draw the straight-line path of A along v_AB"]
    D --> E["Drop a perpendicular from B onto the line of v_AB"]
    E --> F["Perpendicular length = d_min; Time t = path length / |v_AB|"]
```

Let $d_{\min}$ be the length of the perpendicular dropped from $B$ onto the line of $\vec{v}_{AB}$, and let $D$ be the foot of this perpendicular.

- **Minimum distance:** $d_{\min}$ is the perpendicular distance from $B$ to the relative trajectory.
- **Time to reach minimum distance:** $t$ is the distance $AD$ (from $A$'s initial position to the foot of the perpendicular $D$) divided by the relative speed $|\vec{v}_{AB}|$:

$$
t = \frac{AD}{|\vec{v}_{AB}|}
$$

---

## Worked Examples: Closest Approach in 2D

### Example 1: Two Ships on Perpendicular Courses

**Idea / Strategy:** Fix ship $B$ at rest at the origin, compute the relative velocity $\vec{v}_{AB}$ of ship $A$ with respect to $B$, and drop a perpendicular from $B$ onto $A$'s relative path.

Two ships $A$ and $B$ are $10\text{ km}$ apart along a north-south line at a given instant. Ship $B$, which is farther north, is steaming west at $20\text{ km h}^{-1}$. Ship $A$ is steaming north at $20\text{ km h}^{-1}$. Find their distance of closest approach and the time taken to reach it.

**Step 1: Set up coordinate axes and velocities.**
Take east as the $+x$-axis ($\hat{i}$) and north as the $+y$-axis ($\hat{j}$).
- Velocity of ship $B$ (west): $\vec{v}_B = -20\hat{i}\text{ km h}^{-1}$
- Velocity of ship $A$ (north): $\vec{v}_A = 20\hat{j}\text{ km h}^{-1}$

**Step 2: Fix ship $B$ at rest and find $\vec{v}_{AB}$.**

$$
\vec{v}_{AB} = \vec{v}_A - \vec{v}_B = 20\hat{j} - (-20\hat{i}) = 20\hat{i} + 20\hat{j}\text{ km h}^{-1}
$$

The magnitude of the relative velocity is:

$$
|\vec{v}_{AB}| = \sqrt{20^2 + 20^2} = 20\sqrt{2}\text{ km h}^{-1}
$$

The angle $\theta$ that $\vec{v}_{AB}$ makes with the north-south line ($y$-axis) is given by:

$$
\tan\theta = \frac{20}{20} = 1 \implies \theta = 45^\circ
$$

**Step 3: Drop a perpendicular to find the shortest distance $d_{sh}$.**
With $B$ at the origin and $A$ initially $10\text{ km}$ south of $B$, $A$ moves along a straight line at $45^\circ$ east of north. Dropping a perpendicular from $B$ onto this line forms a right-angled triangle with hypotenuse $AB = 10\text{ km}$:

$$
\sin 45^\circ = \frac{d_{sh}}{10} \implies d_{sh} = 10 \times \frac{1}{\sqrt{2}} = 5\sqrt{2}\text{ km}
$$

**Step 4: Find the time taken.**
In the same right triangle, the distance $AD$ travelled along the relative path to the foot of the perpendicular is $10\cos 45^\circ = 5\sqrt{2}\text{ km}$. Dividing by the relative speed:

$$
t = \frac{5\sqrt{2}}{20\sqrt{2}} = \frac{1}{4}\text{ h}
$$

### Example 2: Two Cars Approaching a Right-Angle Intersection

**Idea / Strategy:** Fix car $B$ at rest at $Q$, find the relative velocity $\vec{v}_{AB}$, and use similar right triangles from the intersection $O$ to find the perpendicular distance $QD$.

Two roads intersect at right angles at $O$. Car $A$ is at point $P$, $500\text{ m}$ from $O$ on one road, moving toward $O$ at $v_A = 20\text{ m/s}$. Car $B$ is at point $Q$, $400\text{ m}$ from $O$ on the other road, moving toward $O$ at $v_B = 15\text{ m/s}$. Find the minimum distance between them and the time taken to reach it.

**Step 1: Find the relative velocity $\vec{v}_{AB}$.**
Take $PO$ along the $+x$-axis and $QO$ along the $+y$-axis (so $B$ moves upward toward $O$ at $15\text{ m/s}$ and $A$ moves rightward toward $O$ at $20\text{ m/s}$). Fixing $B$ at rest at $Q$, we apply $-\vec{v}_B$ (downward at $15\text{ m/s}$) to $A$:

$$
|\vec{v}_{AB}| = \sqrt{20^2 + 15^2} = \sqrt{400 + 225} = 25\text{ m/s}
$$

The relative velocity $\vec{v}_{AB}$ points below the horizontal road $PO$ at an angle $\theta$ where:

$$
\tan\theta = \frac{15}{20} = \frac{3}{4}, \qquad \cos\theta = \frac{4}{5}, \qquad \sin\theta = \frac{3}{5}
$$

**Step 2: Locate where the relative path crosses road $OQ$.**
Let the line of $\vec{v}_{AB}$ starting from $P$ intersect road $OQ$ at point $C$. In right triangle $POC$:

$$
OC = OP \tan\theta = 500 \times \frac{3}{4} = 375\text{ m}
$$

Since $OQ = 400\text{ m}$, the remaining distance from $C$ to $Q$ is:

$$
QC = OQ - OC = 400 - 375 = 25\text{ m}
$$

**Step 3: Drop a perpendicular $QD$ from $Q$ onto the line $PC$.**
In right triangle $QDC$, the angle at $Q$ between $QC$ and $QD$ is $\theta$:

$$
d_{\min} = QD = QC\cos\theta = 25 \times \frac{4}{5} = 20\text{ m}
$$

**Step 4: Find the time taken to reach $D$.**
First find the lengths $PC$ and $CD$:

$$
PC = \frac{OP}{\cos\theta} = 500 \times \frac{5}{4} = 625\text{ m}
$$

$$
CD = QC\sin\theta = 25 \times \frac{3}{5} = 15\text{ m}
$$

Total distance along the relative path is $PD = PC + CD = 625 + 15 = 640\text{ m}$. Therefore:

$$
t = \frac{PD}{|\vec{v}_{AB}|} = \frac{640}{25} = 25.6\text{ s}
$$

---

## Relative Motion Between Two Projectiles in a Gravitational Field

### Why the Relative Trajectory Is a Straight Line

When two projectiles $A$ and $B$ are both flying through the air under uniform gravity, each experiences the exact same downward acceleration $\vec{g}$:

$$
\vec{a}_A = \vec{g}, \qquad \vec{a}_B = \vec{g}
$$

Subtracting these gives the relative acceleration of $A$ with respect to $B$:

$$
\vec{a}_{AB} = \vec{a}_A - \vec{a}_B = \vec{g} - \vec{g} = \vec{0}
$$

Because $\vec{a}_{AB} = \vec{0}$, the relative velocity $\vec{v}_{AB} = \vec{v}_A - \vec{v}_B$ remains **constant** throughout the time both projectiles are in the air. As a result, during their simultaneous flight, **the trajectory of one projectile with respect to the other is a straight line**.

### Condition for Mid-Air Collision

If we fix projectile $A$ at rest, projectile $B$ moves along a straight line in the direction of $\vec{v}_{BA} = \vec{v}_B - \vec{v}_A$. For the two projectiles to collide in mid-air:

1. $\vec{v}_{BA}$ must point **directly along the line joining $B$'s initial position to $A$'s initial position** (toward $A$).
2. The collision must occur before either projectile hits the ground.

### Condition for Parallel Velocities of Two Projectiles

Even when two projectiles do not collide, their velocities at some instant $t$ can point in the exact same direction. Two 2D vectors $\vec{v}_1 = v_{1x}\hat{i} + v_{1y}\hat{j}$ and $\vec{v}_2 = v_{2x}\hat{i} + v_{2y}\hat{j}$ are parallel when the ratio of their $x$-components equals the ratio of their $y$-components:

$$
\frac{v_{1x}}{v_{2x}} = \frac{v_{1y}}{v_{2y}}
$$

---

## Worked Examples: Projectiles and Collisions

### Example 3: Time When Velocities of Two Projectiles Become Parallel

**Idea / Strategy:** Write the velocity vectors $\vec{v}_1$ and $\vec{v}_2$ at time $t$, equate the ratios of their $x$- and $y$-components, and simplify using trigonometric sum-to-product identities.

Two particles are projected simultaneously with the same speed $v$ in the same vertical plane at angles of elevation $\theta$ and $2\theta$, where $\theta < 45^\circ$. At what time $t$ will their velocities be parallel?

**Step 1: Write the velocity of each particle at time $t$.**
For the particle launched at angle $\theta$:

$$
\vec{v}_1 = v\cos\theta\,\hat{i} + (v\sin\theta - gt)\,\hat{j}
$$

For the particle launched at angle $2\theta$:

$$
\vec{v}_2 = v\cos 2\theta\,\hat{i} + (v\sin 2\theta - gt)\,\hat{j}
$$

**Step 2: Apply the condition for parallel vectors.**

$$
\frac{v_{1x}}{v_{2x}} = \frac{v_{1y}}{v_{2y}} \implies \frac{v\cos\theta}{v\cos 2\theta} = \frac{v\sin\theta - gt}{v\sin 2\theta - gt}
$$

**Step 3: Cross-multiply and solve for $t$.**

$$
\cos\theta (v\sin 2\theta - gt) = \cos 2\theta (v\sin\theta - gt)
$$

$$
v\sin 2\theta\cos\theta - gt\cos\theta = v\cos 2\theta\sin\theta - gt\cos 2\theta
$$

Group the $gt$ terms on the left and the $v$ terms on the right:

$$
gt(\cos 2\theta - \cos\theta) = v(\cos 2\theta\sin\theta - \sin 2\theta\cos\theta)
$$

Use $\sin A\cos B - \cos A\sin B = \sin(A - B)$ on the right-hand side:

$$
\cos 2\theta\sin\theta - \sin 2\theta\cos\theta = \sin(\theta - 2\theta) = -\sin\theta = -2\sin\frac{\theta}{2}\cos\frac{\theta}{2}
$$

Use $\cos C - \cos D = -2\sin\frac{C+D}{2}\sin\frac{C-D}{2}$ on the left-hand side:

$$
\cos 2\theta - \cos\theta = -2\sin\frac{3\theta}{2}\sin\frac{\theta}{2}
$$

Substitute both back and cancel $-2\sin(\theta/2)$:

$$
gt\left(-2\sin\frac{3\theta}{2}\sin\frac{\theta}{2}\right) = v\left(-2\sin\frac{\theta}{2}\cos\frac{\theta}{2}\right)
$$

$$
t = \frac{v}{g}\frac{\cos(\theta/2)}{\sin(3\theta/2)}
$$

### Example 4: Collision of Two Masses Thrown from Towers

**Idea / Strategy:** Because both masses accelerate downward at $g$, $\vec{a}_{CA} = \vec{0}$. Fix mass $A$ at rest and require $\vec{v}_{CA}$ to point directly along the line $CA$.

Two towers $AB$ and $CD$ stand a distance $d$ apart, with heights $AB = 20\text{ m}$ and $CD = 30\text{ m}$. An object of mass $m$ is thrown horizontally from $A$ toward $CD$ with speed $10\text{ m/s}$. Simultaneously, an object of mass $2m$ is thrown from $C$ at $60^\circ$ below the horizontal toward $AB$ with the same speed $10\text{ m/s}$. They move in the same vertical plane and collide in mid-air. Calculate the separation $d$.

**Step 1: Write initial velocity vectors.**
Take the direction from $A$ toward $C$ horizontally as $+x$ ($\hat{i}$) and vertically upward as $+y$ ($\hat{j}$):
- For the mass at $A$: $\vec{v}_A = 10\hat{i}\text{ m/s}$
- For the mass at $C$:

$$
\vec{v}_C = -10\cos 60^\circ\,\hat{i} - 10\sin 60^\circ\,\hat{j} = -5\hat{i} - 5\sqrt{3}\,\hat{j}\text{ m/s}
$$

**Step 2: Fix $A$ at rest and find $\vec{v}_{CA}$.**
Since both particles have downward acceleration $9.8\text{ m/s}^2$, their relative acceleration is zero and the relative path is a straight line:

$$
\vec{v}_{CA} = \vec{v}_C - \vec{v}_A = (-5\hat{i} - 5\sqrt{3}\,\hat{j}) - 10\hat{i} = -15\hat{i} - 5\sqrt{3}\,\hat{j}\text{ m/s}
$$

**Step 3: Find the angle $\theta$ of the relative velocity.**
The angle $\theta$ made by $\vec{v}_{CA}$ below the negative $x$-axis is:

$$
\tan\theta = \frac{5\sqrt{3}}{15} = \frac{1}{\sqrt{3}} \implies \theta = 30^\circ
$$

**Step 4: Match the relative velocity direction to the geometry of $CA$.**
Let $E$ be the point on tower $CD$ at the same height ($20\text{ m}$) as $A$. Then the vertical height difference is $CE = 30 - 20 = 10\text{ m}$, and the horizontal distance is $AE = d$. For $\vec{v}_{CA}$ to point directly from $C$ to $A$:

$$
\tan 30^\circ = \frac{CE}{AE} = \frac{10}{d} \implies \frac{1}{\sqrt{3}} = \frac{10}{d} \implies d = 10\sqrt{3}\text{ m}
$$

### Example 5: Finding Tower Height $h$ for Mid-Air Collision

**Idea / Strategy:** Fix projectile $A$ at rest. Since $\vec{a}_{BA} = \vec{0}$, find the time $t$ for $B$ to cover the $50\text{ m}$ horizontal gap at the relative horizontal speed, then require $B$'s relative vertical rise to equal the height difference $100 - h$.

Particle $A$ is projected horizontally at $20\text{ m/s}$ from the top of a $100\text{ m}$ tower. Simultaneously, particle $B$ is projected from the top of a second tower of height $h$, located $50\text{ m}$ away horizontally, at $50\text{ m/s}$ at an angle of $53^\circ$ above the horizontal toward $A$. If they collide in mid-air, find $h$ (take $g = 10\text{ m/s}^2$, $\cos 53^\circ = 3/5$, $\sin 53^\circ = 4/5$).

**Step 1: Resolve velocities into $x$ and $y$ components.**
- Particle $A$: $v_{Ax} = 20\text{ m/s}$, $v_{Ay} = 0$
- Particle $B$:

$$
v_{Bx} = -50\cos 53^\circ = -50 \times \frac{3}{5} = -30\text{ m/s}
$$

$$
v_{By} = 50\sin 53^\circ = 50 \times \frac{4}{5} = 40\text{ m/s}
$$

**Step 2: Work in the reference frame of $A$ ($A$ at rest).**
Since $a_A = a_B = 10\text{ m/s}^2$ downwards, $a_{BA,x} = 0$ and $a_{BA,y} = 0$. The relative velocity components of $B$ with respect to $A$ are:

$$
v_{BA,x} = -30 - 20 = -50\text{ m/s}
$$

$$
v_{BA,y} = 40 - 0 = 40\text{ m/s}
$$

**Step 3: Find the time of collision and height $h$.**
To close the $50\text{ m}$ horizontal separation at a relative horizontal speed of $50\text{ m/s}$:

$$
t = \frac{50}{50} = 1\text{ s}
$$

For them to collide at $t = 1\text{ s}$, the vertical displacement of $B$ relative to $A$ must equal $100 - h$:

$$
100 - h = v_{BA,y} \times t = 40 \times 1 \implies h = 60\text{ m}
$$

### Example 6: Minimum Separation Check for Non-Colliding Projectiles

**Idea / Strategy:** Fix $A$ at rest and trace $B$'s straight-line relative path. Check whether $B$ passes directly through $A$ when it crosses $A$'s vertical line; if not, drop a perpendicular from $A$ onto $B$'s relative path to find $d_{\min}$.

Particle $A$ is projected from the top of a $60\text{ m}$ tower with velocity $\vec{v}_A = (20\hat{i} + 15\hat{j})\text{ m/s}$ (speed $25\text{ m/s}$ at $37^\circ$ above horizontal). Simultaneously, particle $B$ is projected from the ground $50\text{ m}$ to the right of $A$'s tower with velocity $\vec{v}_B = (-30\hat{i} + 40\hat{j})\text{ m/s}$ (speed $50\text{ m/s}$ at $53^\circ$ above horizontal toward $A$). Will they collide? If not, what is the minimum distance between them?

**Step 1: Fix $A$ at rest and find $\vec{v}_{BA}$.**
Because $\vec{a}_{BA} = \vec{0}$, $B$ moves in a straight line relative to $A$ with velocity:

$$
\vec{v}_{BA} = \vec{v}_B - \vec{v}_A = (-30 - 20)\hat{i} + (40 - 15)\hat{j} = -50\hat{i} + 25\hat{j}\text{ m/s}
$$

The angle $\theta$ that $\vec{v}_{BA}$ makes above the negative $x$-axis is:

$$
\tan\theta = \frac{25}{50} = \frac{1}{2}
$$

**Step 2: Check if they collide.**
As $B$ moves $50\text{ m}$ horizontally to reach $A$'s vertical line, its vertical rise $y$ above the ground in $A$'s frame is:

$$
\frac{y}{50} = \tan\theta = \frac{1}{2} \implies y = 25\text{ m}
$$

Since $A$ is at a height of $60\text{ m}$, $B$ passes $60 - 25 = 35\text{ m}$ below $A$. Because this gap is not zero, **they will not collide**.

**Step 3: Drop a perpendicular from $A$ onto $B$'s relative path.**
In the right triangle formed by the $35\text{ m}$ vertical segment at $A$ and the perpendicular $d_{\min}$ dropped onto $B$'s relative path, the angle at $A$ is $\theta$:

$$
d_{\min} = 35\cos\theta
$$

From $\tan\theta = \frac{1}{2}$, the hypotenuse is $\sqrt{1^2 + 2^2} = \sqrt{5}$, so $\cos\theta = \frac{2}{\sqrt{5}}$:

$$
d_{\min} = 35 \times \frac{2}{\sqrt{5}} = \frac{70}{\sqrt{5}}\text{ m}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Relative velocity of $A$ w.r.t. $B$ | $\vec{v}_{AB} = \vec{v}_A - \vec{v}_B$ | Velocity of $A$ when $B$ is fixed at rest ($\text{m/s}$ or $\text{km h}^{-1}$) |
| Relative acceleration of two projectiles | $\vec{a}_{AB} = \vec{g} - \vec{g} = \vec{0}$ | Relative path is a straight line during simultaneous flight ($\text{m/s}^2$) |
| Shortest distance (geometric) | $d_{\min} = \text{perpendicular from } B \text{ to } \vec{v}_{AB}$ | Minimum separation between two bodies ($\text{m}$ or $\text{km}$) |
| Time to closest approach | $t = \dfrac{AD}{|\vec{v}_{AB}|}$ | $AD$ is distance along relative path to foot of perpendicular ($\text{s}$ or $\text{h}$) |
| Mid-air collision condition | $\vec{v}_{BA} \parallel \vec{r}_{BA}$ | $\vec{v}_{BA}$ must point directly from $B$'s start to $A$'s start |
| Parallel velocities condition | $\dfrac{v_{1x}}{v_{2x}} = \dfrac{v_{1y}}{v_{2y}}$ | Condition for two projectiles' velocities to align at time $t$ |

---

## Common Mistakes and JEE Traps

1. **Forgetting to reverse $\vec{v}_B$ when fixing $B$ at rest**
   - **Wrong:** Adding $\vec{v}_A + \vec{v}_B$ to get the relative velocity of $A$ with respect to $B$.
   - **Right:** Always subtract $\vec{v}_B$: $\vec{v}_{AB} = \vec{v}_A - \vec{v}_B$. Fixing $B$ at rest means applying $-\vec{v}_B$ to both bodies.

2. **Assuming projectiles will collide just because their paths cross**
   - **Wrong:** Checking only whether the two parabolic trajectories intersect in space.
   - **Right:** Both projectiles must reach the intersection point at the **same time** $t$, which in the relative frame means $\vec{v}_{BA}$ must point directly along the line joining their initial positions.

3. **Using the distance to the intersection ($PC$) instead of $PD$ for the time of closest approach**
   - **Wrong:** Computing $t = \frac{PC}{|\vec{v}_{AB}|}$ when $C$ is where the relative path crosses the other road.
   - **Right:** Closest approach happens at the foot of the perpendicular $D$, so you must use the full segment $PD = PC + CD$ to find $t = \frac{PD}{|\vec{v}_{AB}|}$.

4. **Using $\cos\theta$ vs. $\sin\theta$ carelessly when projecting onto the perpendicular**
   - **Wrong:** Guessing $d_{\min} = BC\sin\theta$ without tracing angles in the right triangle.
   - **Right:** Always mark the $90^\circ$ angle at $D$ and chase the angle $\theta$ using complementary angles ($90^\circ - \theta$) before writing $d_{\min}$.

---

## Quick Check (Try It Yourself)

**Question 1:** Two particles $A$ and $B$ are projected simultaneously in the same vertical plane with different speeds and angles. What is the acceleration of $A$ relative to $B$ while both are in the air, and what shape is $A$'s path as seen by $B$?

<details>
<summary>Show Answer & Explanation</summary>

Both particles experience the same downward acceleration $\vec{g}$, so their relative acceleration is:

$$
\vec{a}_{AB} = \vec{a}_A - \vec{a}_B = \vec{g} - \vec{g} = \vec{0}
$$

Because $\vec{a}_{AB} = \vec{0}$, $\vec{v}_{AB}$ is constant, and the trajectory of $A$ as seen by $B$ is a **straight line**.

</details>

**Question 2:** In Example 1 (two ships $10\text{ km}$ apart, $B$ moving west at $20\text{ km h}^{-1}$ and $A$ moving north at $20\text{ km h}^{-1}$), if ship $A$ were moving at $20\sqrt{3}\text{ km h}^{-1}$ north instead, what would be the angle $\theta$ of $\vec{v}_{AB}$ with the north-south line, and what would be the new shortest distance $d_{sh}$?

<details>
<summary>Show Answer & Explanation</summary>

With $\vec{v}_A = 20\sqrt{3}\hat{j}$ and $\vec{v}_B = -20\hat{i}$, the relative velocity is $\vec{v}_{AB} = 20\hat{i} + 20\sqrt{3}\hat{j}\text{ km h}^{-1}$. The angle $\theta$ with the north-south line ($y$-axis) satisfies:

$$
\tan\theta = \frac{20}{20\sqrt{3}} = \frac{1}{\sqrt{3}} \implies \theta = 30^\circ
$$

Dropping a perpendicular from $B$ onto the relative path gives:

$$
d_{sh} = 10\sin 30^\circ = 5\text{ km}
$$

</details>

**Question 3:** Two projectiles are launched simultaneously from the ground with the same speed $v$ at angles $30^\circ$ and $60^\circ$ above the horizontal. Using the parallel-velocity formula $t = \frac{v}{g}\frac{\cos(\theta/2)}{\sin(3\theta/2)}$ with $\theta = 30^\circ$, find the time $t$ when their velocities become parallel (in terms of $v$ and $g$).

<details>
<summary>Show Answer & Explanation</summary>

Substitute $\theta = 30^\circ$ into the formula:

$$
t = \frac{v}{g}\frac{\cos 15^\circ}{\sin 45^\circ}
$$

Using $\cos 15^\circ = \frac{\sqrt{6}+\sqrt{2}}{4}$ and $\sin 45^\circ = \frac{\sqrt{2}}{2}$:

$$
t = \frac{v}{g}\cdot\frac{\sqrt{6}+\sqrt{2}}{4}\cdot\frac{2}{\sqrt{2}} = \frac{v(\sqrt{3}+1)}{2g}
$$

</details>

