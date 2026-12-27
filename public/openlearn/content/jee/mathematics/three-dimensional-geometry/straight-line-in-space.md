## Introduction

In two-dimensional geometry, a straight line is a flat, one-dimensional path determined by a single linear equation like $ax + by + c = 0$. When we step into three-dimensional space, a single linear equation $ax + by + cz + d = 0$ no longer describes a line it describes a flat **plane**! To pin down a straight line in 3D space, you either need to slice two non-parallel planes together, or specify a starting point and a direction vector.

Think of a straight line in space like the crease where two walls meet in a room, or the beam of a laser pointer aimed from a specific point in a fixed direction. Mastering how to switch between these two viewpoints and how to measure angles between lines is the backbone of 3D coordinate geometry for JEE.

**Prerequisites:** Before diving in, make sure you are comfortable with 3D coordinates $(x, y, z)$, **direction cosines (D.C.'s)** $(l, m, n)$ satisfying $l^2 + m^2 + n^2 = 1$, **direction ratios (D.R.'s)** $(a, b, c)$, basic vector cross products ($\vec{n}_1 \times \vec{n}_2$), and the general equation of a plane $ax + by + cz + d = 0$.

---

## Straight Line as the Intersection of Two Planes

A straight line in space is geometrically the intersection of two non-parallel planes. Algebraically, any point $(x, y, z)$ on this line must satisfy the equations of **both** planes simultaneously:

![Two non-parallel planes intersecting along a straight line in three-dimensional space](content/jee/mathematics/determinants/assets/intersecting-planes.webp)
*Figure: Two non-parallel planes intersect along a unique straight line in space.*

$$
a_1x + b_1y + c_1z + d_1 = 0 \quad \text{and} \quad a_2x + b_2y + c_2z + d_2 = 0
$$

This pair of equations written together is called the **unsymmetrical form** (or general form) of a straight line.

### Direction Vector Along the Line of Intersection

Suppose the two planes are given in vector form as $\vec{r} \cdot \vec{n}_1 = q_1$ and $\vec{r} \cdot \vec{n}_2 = q_2$, where $\vec{n}_1 = a_1\hat{i} + b_1\hat{j} + c_1\hat{k}$ and $\vec{n}_2 = a_2\hat{i} + b_2\hat{j} + c_2\hat{k}$ are the normal vectors to the two planes.

Because the line of intersection lies inside **both** planes, it must be perpendicular to the normal $\vec{n}_1$ of the first plane **and** perpendicular to the normal $\vec{n}_2$ of the second plane. Therefore, a vector along the line of intersection is given by their cross product:

$$
\vec{b} = \vec{n}_1 \times \vec{n}_2 = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ a_1 & b_1 & c_1 \\ a_2 & b_2 & c_2 \end{vmatrix}
$$

Equivalently, if $(a, b, c)$ are the direction ratios of the line of intersection, then:

$$
a a_1 + b b_1 + c c_1 = 0 \quad \text{and} \quad a a_2 + b b_2 + c c_2 = 0
$$

### Procedure to Convert Unsymmetrical Form to Symmetrical Form

Working with two plane equations at once can be clumsy. Converting the unsymmetrical form into the **symmetrical form** $\frac{x - x_1}{a} = \frac{y - y_1}{b} = \frac{z - z_1}{c}$ requires two ingredients: a point $(x_1, y_1, z_1)$ on the line, and its direction ratios $(a, b, c)$.

```mermaid
flowchart TD
    A["Start: Two planes a1x+b1y+c1z+d1=0 and a2x+b2y+c2z+d2=0"] --> B["Step 1: Find D.R.'s (a, b, c) via n1 x n2"]
    A --> C["Step 2: Fix one coordinate (e.g., z = 0 or z = 1)"]
    C --> D["Solve 2-variable system for (x1, y1)"]
    B --> E["Write Symmetrical Form: (x-x1)/a = (y-y1)/b = (z-z1)/c"]
    D --> E
```

**Step-by-step derivation:**

1. **Find the direction ratios $(a, b, c)$:** Solve $a a_1 + b b_1 + c c_1 = 0$ and $a a_2 + b b_2 + c c_2 = 0$ by cross-multiplication (or compute $\vec{n}_1 \times \vec{n}_2$):

$$
\frac{a}{b_1 c_2 - b_2 c_1} = \frac{b}{c_1 a_2 - c_2 a_1} = \frac{c}{a_1 b_2 - a_2 b_1}
$$

2. **Find one point on the line:** Assume the line intersects one of the coordinate planes for instance, the $xy$-plane where $z = 0$ (assuming $a_1 b_2 - a_2 b_1 \neq 0$, so the line is not parallel to the $xy$-plane). Substituting $z = 0$ gives two linear equations in two variables:

$$
a_1 x_1 + b_1 y_1 = -d_1 \quad \text{and} \quad a_2 x_1 + b_2 y_1 = -d_2
$$

3. **Write the symmetrical form:** Using the point $(x_1, y_1, 0)$ and direction ratios $(a, b, c)$, the line is:

$$
\frac{x - x_1}{a} = \frac{y - y_1}{b} = \frac{z - 0}{c}
$$

*(Note: You can set any coordinate to any convenient constant such as $z = 0$ or $z = 1$ as long as the resulting $2 \times 2$ system has a unique solution.)*

### Example 1: Converting Unsymmetrical Form to Symmetrical Form

Convert the line of intersection of the planes $3x + 2y + z - 5 = 0$ and $x + y - 2z - 3 = 0$ into symmetrical form.

**Idea / Strategy:** Find one point $P$ on the line by setting $z = 1$ (or $z = 0$) and solving for $x$ and $y$, then find the direction vector $\vec{b} = \vec{n}_1 \times \vec{n}_2$.

**Step 1: Find a point $P$ on the line.**
Let $P = (\alpha, \beta, 1)$ lie on both planes (choosing $z = 1$). Substituting into both plane equations:

$$
3\alpha + 2\beta + 1 - 5 = 0 \implies 3\alpha + 2\beta = 4
$$

$$
\alpha + \beta - 2(1) - 3 = 0 \implies \alpha + \beta = 5
$$

Multiply the second equation by $2$: $2\alpha + 2\beta = 10$. Subtracting this from $3\alpha + 2\beta = 4$:

$$
\alpha = -6 \implies \beta = 5 - (-6) = 11
$$

So a point on the line is $P(-6, 11, 1)$.

**Step 2: Find the direction ratios of the line.**
The normals to the two planes are $\vec{n}_1 = 3\hat{i} + 2\hat{j} + \hat{k}$ and $\vec{n}_2 = \hat{i} + \hat{j} - 2\hat{k}$. Their cross product gives the direction vector $\vec{b}$:

$$
\vec{b} = \vec{n}_1 \times \vec{n}_2 = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ 3 & 2 & 1 \\ 1 & 1 & -2 \end{vmatrix} = \hat{i}(-4 - 1) - \hat{j}(-6 - 1) + \hat{k}(3 - 2) = -5\hat{i} + 7\hat{j} + \hat{k}
$$

Thus, the direction ratios are $(-5, 7, 1)$.

**Step 3: Write the symmetrical equation.**
Using $P(-6, 11, 1)$ and D.R.'s $(-5, 7, 1)$:

$$
\frac{x + 6}{-5} = \frac{y - 11}{7} = \frac{z - 1}{1}
$$

---

## Intersection of Three Planes

Consider three planes given by $a_r x + b_r y + c_r z = d_r$ for $r = 1, 2, 3$. Geometrically, how three planes meet in space corresponds directly to the algebraic solution of this $3 \times 3$ system of linear equations:

| Geometric Configuration | Algebraic Meaning (3-Variable System) |
| :--- | :--- |
| **Intersect at a unique point** | System has a **unique solution** |
| **Intersect coaxially (along a common line)** | System has **infinitely many solutions** (dependent equations) |
| **No common point** (e.g., parallel planes or triangular prism) | System has **no solution** (inconsistent) |

---

## Particular Straight Lines

Certain lines appear so frequently in 3D problems that memorizing their equations saves valuable time:

| Straight Line | Unsymmetrical / Cartesian Equation | Symmetrical Form |
| :--- | :--- | :--- |
| **Through the origin** | $y = mx$, $z = nx$ | $\frac{x}{1} = \frac{y}{m} = \frac{z}{n}$ |
| **$x$-axis** | $y = 0$, $z = 0$ | $\frac{x}{1} = \frac{y}{0} = \frac{z}{0}$ |
| **$y$-axis** | $x = 0$, $z = 0$ | $\frac{x}{0} = \frac{y}{1} = \frac{z}{0}$ |
| **$z$-axis** | $x = 0$, $y = 0$ | $\frac{x}{0} = \frac{y}{0} = \frac{z}{1}$ |
| **Parallel to $x$-axis** | $y = p$, $z = q$ | $\frac{x - h}{1} = \frac{y - p}{0} = \frac{z - q}{0}$ |
| **Parallel to $y$-axis** | $x = h$, $z = q$ | $\frac{x - h}{0} = \frac{y - p}{1} = \frac{z - q}{0}$ |
| **Parallel to $z$-axis** | $x = h$, $y = p$ | $\frac{x - h}{0} = \frac{y - p}{0} = \frac{z - q}{1}$ |

*(Note: A zero in the denominator of symmetrical form simply means the corresponding numerator is zero, indicating the line is perpendicular to that coordinate axis.)*

---

## Equation of a Straight Line in Symmetrical Form

![A line segment or vector in 3D space showing direction angles with the x, y, and z axes](content/jee/physics/mathematics-in-physics/assets/direction-cosines-3d.webp)
*Figure: Direction angles of a line with the coordinate axes define its direction cosines.*

### (A) One-Point Form: Using Direction Cosines vs. Direction Ratios

Suppose a line passes through a fixed point $A(x_1, y_1, z_1)$ and has **direction cosines (D.C.'s)** $l, m, n$. Let $P(x, y, z)$ be any point on the line at a directed distance $r$ from $A$ (so $AP = |r|$).

Since the vector $\vec{AP} = (x - x_1)\hat{i} + (y - y_1)\hat{j} + (z - z_1)\hat{k}$ is parallel to the unit direction vector $\hat{u} = l\hat{i} + m\hat{j} + n\hat{k}$, we have $\vec{AP} = r\hat{u}$, which gives:

$$
x - x_1 = lr, \quad y - y_1 = mr, \quad z - z_1 = nr
$$

Eliminating $r$ gives the **symmetrical form using D.C.'s**:

$$
\frac{x - x_1}{l} = \frac{y - y_1}{m} = \frac{z - z_1}{n} = r
$$

Here, any general point on the line is $P(x_1 + lr, y_1 + mr, z_1 + nr)$, and its exact distance from $A(x_1, y_1, z_1)$ is:

$$
AP = \sqrt{(lr)^2 + (mr)^2 + (nr)^2} = |r|\sqrt{l^2 + m^2 + n^2} = |r| \quad (\text{since } l^2 + m^2 + n^2 = 1)
$$

**Crucial Distinction when using Direction Ratios (D.R.'s):**
If $a, b, c$ are **direction ratios** of the line (so $a^2 + b^2 + c^2$ is generally not $1$), the symmetrical equation is written as:

$$
\frac{x - x_1}{a} = \frac{y - y_1}{b} = \frac{z - z_1}{c} = r
$$

A general point on the line is $(x_1 + ar, y_1 + br, z_1 + cr)$, **but here $AP \neq |r|$**! Instead, $AP = |r|\sqrt{a^2 + b^2 + c^2}$. Whenever a problem asks for points at a **specific distance** from $A$, you must convert D.R.'s to D.C.'s first!

### (B) Two-Point Form

If a line passes through two distinct points $A(x_1, y_1, z_1)$ and $B(x_2, y_2, z_2)$, its direction ratios are $(x_2 - x_1, y_2 - y_1, z_2 - z_1)$. Substituting these into the one-point form gives the **two-point form**:

$$
\frac{x - x_1}{x_2 - x_1} = \frac{y - y_1}{y_2 - y_1} = \frac{z - z_1}{z_2 - z_1}
$$

### Example 2: Finding Points on a Line at a Given Distance

Find the coordinates of the points on the line $\frac{x - 1}{2} = \frac{y + 2}{3} = \frac{z - 3}{6}$ which are at a distance of $3$ units from the point $(1, -2, 3)$.

**Idea / Strategy:** The denominators $(2, 3, 6)$ are direction ratios, not direction cosines (since $2^2 + 3^2 + 6^2 = 49 \neq 1$). Convert them to direction cosines first so that the parameter $r$ equals the signed distance from $P(1, -2, 3)$.

**Step 1: Convert D.R.'s to D.C.'s.**
The D.R.'s of the line are $a = 2, b = 3, c = 6$. Compute the norm:

$$
\sqrt{2^2 + 3^2 + 6^2} = \sqrt{4 + 9 + 36} = \sqrt{49} = 7
$$

Dividing by $7$, the direction cosines are $l = \frac{2}{7}, m = \frac{3}{7}, n = \frac{6}{7}$.

**Step 2: Rewrite the line using D.C.'s.**

$$
\frac{x - 1}{2/7} = \frac{y + 2}{3/7} = \frac{z - 3}{6/7} = r
$$

Any point $Q$ on the line at signed distance $r$ from $P(1, -2, 3)$ is:

$$
Q = \left(1 + \frac{2}{7}r,\; -2 + \frac{3}{7}r,\; 3 + \frac{6}{7}r\right)
$$

**Step 3: Apply the distance condition.**
Given $PQ = 3$, we have $|r| = 3 \implies r = \pm 3$.

- For $r = 3$:

$$
Q_1 = \left(1 + \frac{6}{7},\; -2 + \frac{9}{7},\; 3 + \frac{18}{7}\right) = \left(\frac{13}{7},\; -\frac{5}{7},\; \frac{39}{7}\right)
$$

- For $r = -3$:

$$
Q_2 = \left(1 - \frac{6}{7},\; -2 - \frac{9}{7},\; 3 - \frac{18}{7}\right) = \left(\frac{1}{7},\; -\frac{23}{7},\; \frac{3}{7}\right)
$$

---

## Angle Between Two Lines

Let $\theta$ be the angle between two lines having direction cosines $(l_1, m_1, n_1)$ and $(l_2, m_2, n_2)$. Since unit vectors along the two lines are $\hat{u}_1 = l_1\hat{i} + m_1\hat{j} + n_1\hat{k}$ and $\hat{u}_2 = l_2\hat{i} + m_2\hat{j} + n_2\hat{k}$, their dot product gives $\cos\theta = \hat{u}_1 \cdot \hat{u}_2$:

![A cube illustrating a face diagonal and a space diagonal connecting opposite vertices](content/jee/mathematics/probability/assets/cube-diagonals.webp)
*Figure: Space diagonals of a cube connect opposite vertices through the interior of the cube.*

$$
\cos\theta = l_1 l_2 + m_1 m_2 + n_1 n_2
$$

If instead the **direction ratios** $(a_1, b_1, c_1)$ and $(a_2, b_2, c_2)$ of the two lines are given, then dividing each set by its magnitude gives the **D.R. form**:

$$
\cos\theta = \frac{a_1 a_2 + b_1 b_2 + c_1 c_2}{\sqrt{a_1^2 + b_1^2 + c_1^2}\sqrt{a_2^2 + b_2^2 + c_2^2}}
$$

*(For the acute angle between the lines, take the absolute value of the right-hand side.)*

### Example 3: Line Making Angles with the Four Diagonals of a Cube

If a line makes angles $\alpha, \beta, \gamma, \delta$ with the four diagonals of a cube, prove that $\cos^2\alpha + \cos^2\beta + \cos^2\gamma + \cos^2\delta = \frac{4}{3}$.

**Idea / Strategy:** Place the cube in the first octant with one vertex at the origin $O(0,0,0)$ and edges of length $a$ along the coordinate axes. Find the D.C.'s of all four space diagonals, then use $\cos\theta = l_1 l_2 + m_1 m_2 + n_1 n_2$ for a general line with D.C.'s $(l, m, n)$.

**Step 1: Write coordinates of the cube's vertices.**
Let $OA, OB, OC$ be coterminous edges of length $a$ along the $x, y, z$ axes. The $8$ vertices are:
- $O(0,0,0)$, $A(a,0,0)$, $B(0,a,0)$, $C(0,0,a)$
- $L(0,a,a)$, $M(a,0,a)$, $N(a,a,0)$, $P(a,a,a)$

**Step 2: Find D.C.'s of the four space diagonals $AL, BM, CN, OP$.**
- Diagonal $AL$: D.R.'s are $(0-a, a-0, a-0) = (-a, a, a) \implies$ D.C.'s: $\left(-\frac{1}{\sqrt{3}}, \frac{1}{\sqrt{3}}, \frac{1}{\sqrt{3}}\right)$
- Diagonal $BM$: D.R.'s are $(a, -a, a) \implies$ D.C.'s: $\left(\frac{1}{\sqrt{3}}, -\frac{1}{\sqrt{3}}, \frac{1}{\sqrt{3}}\right)$
- Diagonal $CN$: D.R.'s are $(a, a, -a) \implies$ D.C.'s: $\left(\frac{1}{\sqrt{3}}, \frac{1}{\sqrt{3}}, -\frac{1}{\sqrt{3}}\right)$
- Diagonal $OP$: D.R.'s are $(a, a, a) \implies$ D.C.'s: $\left(\frac{1}{\sqrt{3}}, \frac{1}{\sqrt{3}}, \frac{1}{\sqrt{3}}\right)$

**Step 3: Compute $\cos\alpha, \cos\beta, \cos\gamma, \cos\delta$.**
Let $(l, m, n)$ be the D.C.'s of the given line (so $l^2 + m^2 + n^2 = 1$). Then:

$$
\cos\alpha = \frac{-l + m + n}{\sqrt{3}}, \quad \cos\beta = \frac{l - m + n}{\sqrt{3}}, \quad \cos\gamma = \frac{l + m - n}{\sqrt{3}}, \quad \cos\delta = \frac{l + m + n}{\sqrt{3}}
$$

**Step 4: Square and add.**

$$
\cos^2\alpha + \cos^2\beta + \cos^2\gamma + \cos^2\delta = \frac{(-l+m+n)^2 + (l-m+n)^2 + (l+m-n)^2 + (l+m+n)^2}{3}
$$

Notice that in the expansion, all cross terms ($2lm, 2mn, 2nl$) cancel out (two are positive and two are negative for each pair), leaving $4(l^2 + m^2 + n^2)$:

$$
= \frac{4(l^2 + m^2 + n^2)}{3} = \frac{4(1)}{3} = \frac{4}{3}
$$

### Example 4: Rotation of a Line in a Coordinate Plane

A line $L_1$ having direction ratios $1, 0, 1$ lies in the $xz$-plane. Now this $xz$-plane is rotated about the $z$-axis by an angle of $90^\circ$, carrying $L_1$ to a new position $L_2$. Find the angle between $L_1$ and $L_2$.

**Idea / Strategy:** Rotating the $xz$-plane by $90^\circ$ about the $z$-axis maps it onto the $yz$-plane. Keep the $z$-component unchanged and swap the $x$-component into the $y$-component, then use the D.C. dot product formula.

**Step 1: Find D.C.'s of $L_1$.**
For $L_1$ with D.R.'s $(1, 0, 1)$, the magnitude is $\sqrt{1^2 + 0^2 + 1^2} = \sqrt{2}$.
Thus, $L_1$ makes angles $\alpha = 45^\circ, \beta = 90^\circ, \gamma = 45^\circ$ with the axes, giving D.C.'s:

$$
l_1 = \frac{1}{\sqrt{2}}, \quad m_1 = 0, \quad n_1 = \frac{1}{\sqrt{2}}
$$

**Step 2: Find D.C.'s of $L_2$ after $90^\circ$ rotation about the $z$-axis.**
After rotating the $xz$-plane by $90^\circ$ about the $z$-axis, the plane becomes the $yz$-plane. The angle with the $z$-axis remains $\gamma = 45^\circ$, while the line now makes $\alpha = 90^\circ$ with the $x$-axis and $\beta = 45^\circ$ with the $y$-axis:

$$
l_2 = 0, \quad m_2 = \frac{1}{\sqrt{2}}, \quad n_2 = \frac{1}{\sqrt{2}}
$$

**Step 3: Find the angle $\theta$ between $L_1$ and $L_2$.**

$$
\cos\theta = l_1 l_2 + m_1 m_2 + n_1 n_2 = \left(\frac{1}{\sqrt{2}}\right)(0) + (0)\left(\frac{1}{\sqrt{2}}\right) + \left(\frac{1}{\sqrt{2}}\right)\left(\frac{1}{\sqrt{2}}\right) = \frac{1}{2}
$$

$$
\implies \theta = 60^\circ
$$

---

## Perpendicular and Parallel Lines

From the angle formula, we immediately get the algebraic tests for two lines to be perpendicular or parallel:

1. **Perpendicular lines ($\theta = 90^\circ \implies \cos\theta = 0$):**
   - In terms of D.C.'s: $l_1 l_2 + m_1 m_2 + n_1 n_2 = 0$
   - In terms of D.R.'s: $a_1 a_2 + b_1 b_2 + c_1 c_2 = 0$

2. **Parallel lines ($\theta = 0^\circ \implies \sin\theta = 0$):**
   - In terms of D.C.'s: $\frac{l_1}{l_2} = \frac{m_1}{m_2} = \frac{n_1}{n_2}$ (in fact, $l_1 = \pm l_2, m_1 = \pm m_2, n_1 = \pm n_2$)
   - In terms of D.R.'s: $\frac{a_1}{a_2} = \frac{b_1}{b_2} = \frac{c_1}{c_2}$

### Example 5: Line Through a Point Perpendicular to Two Given Lines

Find the equation of the line passing through the point $(1, 2, -4)$ and perpendicular to the two lines $\frac{x - 8}{3} = \frac{y + 19}{-16} = \frac{z - 10}{7}$ and $\frac{x - 15}{3} = \frac{y - 29}{8} = \frac{z - 5}{-5}$.

**Idea / Strategy:** Let the required line have direction ratios $(l, m, n)$. Apply the perpendicularity condition $a_1 a_2 + b_1 b_2 + c_1 c_2 = 0$ with both given lines and solve by cross-multiplication.

**Step 1: Write the general equation of the required line.**
Passing through $(1, 2, -4)$ with D.R.'s $(l, m, n)$:

$$
\frac{x - 1}{l} = \frac{y - 2}{m} = \frac{z + 4}{n}
$$

**Step 2: Apply the perpendicularity conditions.**
Since it is perpendicular to both given lines:

$$
3l - 16m + 7n = 0 \quad \text{and} \quad 3l + 8m - 5n = 0
$$

**Step 3: Solve by cross-multiplication.**

$$
\frac{l}{(-16)(-5) - (8)(7)} = \frac{m}{(7)(3) - (-5)(3)} = \frac{n}{(3)(8) - (3)(-16)}
$$

$$
\frac{l}{80 - 56} = \frac{m}{21 + 15} = \frac{n}{24 + 48} \implies \frac{l}{24} = \frac{m}{36} = \frac{n}{72}
$$

Dividing each denominator by $12$:

$$
\frac{l}{2} = \frac{m}{3} = \frac{n}{6}
$$

Thus, the required equation of the line is:

$$
\frac{x - 1}{2} = \frac{y - 2}{3} = \frac{z + 4}{6}
$$

### Example 6: Angle Bisector vs. Perpendicular Line Through Origin

Consider the lines $\frac{x}{2} = \frac{y}{3} = \frac{z}{5}$ and $\frac{x}{1} = \frac{y}{2} = \frac{z}{3}$.
Check which of the following is true:
- (A) A line bisecting the angle between them is $\frac{x}{3} = \frac{y}{3} = \frac{z}{8}$
- (B) A line bisecting the angle between them is $\frac{x}{1} = \frac{y}{2} = \frac{z}{3}$
- (C) The line passing through the origin and perpendicular to both given lines is $x = y = -z$

**Idea / Strategy:** An angle bisector between two lines must be along the sum or difference of their **unit** direction vectors ($\hat{a} \pm \hat{b}$), not the raw D.R. vectors! For the perpendicular line, use $a_1 a_2 + b_1 b_2 + c_1 c_2 = 0$ for both lines.

**Step 1: Check the angle bisector options (A) and (B).**
Let $\vec{a} = 2\hat{i} + 3\hat{j} + 5\hat{k}$ and $\vec{b} = \hat{i} + 2\hat{j} + 3\hat{k}$. Their magnitudes are:

$$
|\vec{a}| = \sqrt{2^2 + 3^2 + 5^2} = \sqrt{38}, \qquad |\vec{b}| = \sqrt{1^2 + 2^2 + 3^2} = \sqrt{14}
$$

The unit vectors along the two lines are:

$$
\hat{a} = \frac{2\hat{i} + 3\hat{j} + 5\hat{k}}{\sqrt{38}}, \qquad \hat{b} = \frac{\hat{i} + 2\hat{j} + 3\hat{k}}{\sqrt{14}}
$$

Because $|\vec{a}| \neq |\vec{b}|$, the angle bisector directions $\hat{a} + \hat{b}$ and $\hat{a} - \hat{b}$ cannot have simple integer ratios $(3, 3, 8)$ or $(1, 2, 3)$. Hence (A) and (B) are incorrect.

**Step 2: Find the line through the origin perpendicular to both lines.**
Let the direction ratios of the perpendicular line be $a, b, c$. Then:

$$
2a + 3b + 5c = 0 \quad \text{and} \quad a + 2b + 3c = 0
$$

Solving by cross-multiplication:

$$
\frac{a}{9 - 10} = \frac{b}{5 - 6} = \frac{c}{4 - 3} \implies \frac{a}{-1} = \frac{b}{-1} = \frac{c}{1} \implies \frac{a}{1} = \frac{b}{1} = \frac{c}{-1}
$$

Since it passes through $(0, 0, 0)$, its equation is:

$$
\frac{x}{1} = \frac{y}{1} = \frac{z}{-1} \quad \text{or} \quad x = y = -z
$$

Hence **(C)** is correct.

### Example 7: Line Parallel to a Plane and Perpendicular to an Unsymmetrical Line

Let $L$ be the straight line passing through the point $(2, -1, -1)$, parallel to the plane $4x + y + z + 2 = 0$, and perpendicular to the line of intersection of the planes $2x + y = 0 = x - y + z$. If the point $(3, \alpha, \beta)$ lies on line $L$, find $|\alpha + \beta|$.

**Idea / Strategy:** A line parallel to a plane is perpendicular to the plane's normal. Also find the direction of the second line using $\vec{n}_1 \times \vec{n}_2$. Combine both perpendicularity conditions to get the D.R.'s of $L$.

**Step 1: Set up the equation of $L$ and use the plane condition.**
Let the D.R.'s of $L$ be $(a, b, c)$. Since $L$ passes through $(2, -1, -1)$:

$$
L: \frac{x - 2}{a} = \frac{y + 1}{b} = \frac{z + 1}{c}
$$

Because $L$ is parallel to the plane $4x + y + z + 2 = 0$, $L$ is perpendicular to the plane's normal $(4, 1, 1)$:

$$
4a + b + c = 0 \quad \text{--- (i)}
$$

**Step 2: Find the direction of the intersecting planes' line.**
For the line $2x + y = 0 = x - y + z$, its direction vector is the cross product of the normals $(2, 1, 0)$ and $(1, -1, 1)$:

$$
\begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ 2 & 1 & 0 \\ 1 & -1 & 1 \end{vmatrix} = \hat{i}(1 - 0) - \hat{j}(2 - 0) + \hat{k}(-2 - 1) = \hat{i} - 2\hat{j} - 3\hat{k}
$$

Since $L$ is perpendicular to this line:

$$
a - 2b - 3c = 0 \quad \text{--- (ii)}
$$

**Step 3: Solve (i) and (ii) for $a, b, c$.**
By cross-multiplication:

$$
\frac{a}{(1)(-3) - (-2)(1)} = \frac{b}{(1)(1) - (-3)(4)} = \frac{c}{(4)(-2) - (1)(1)}
$$

$$
\frac{a}{-3 + 2} = \frac{b}{1 + 12} = \frac{c}{-8 - 1} \implies \frac{a}{-1} = \frac{b}{13} = \frac{c}{-9}
$$

So the equation of line $L$ is:

$$
\frac{x - 2}{-1} = \frac{y + 1}{13} = \frac{z + 1}{-9}
$$

**Step 4: Find $\alpha$ and $\beta$.**
Since $(3, \alpha, \beta)$ lies on $L$:

$$
\frac{3 - 2}{-1} = \frac{\alpha + 1}{13} = \frac{\beta + 1}{-9} \implies -1 = \frac{\alpha + 1}{13} = \frac{\beta + 1}{-9}
$$

- $\alpha + 1 = -13 \implies \alpha = -14$
- $\beta + 1 = 9 \implies \beta = 8$

Therefore:

$$
|\alpha + \beta| = |-14 + 8| = 6
$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| **Unsymmetrical Form** | $a_1x+b_1y+c_1z+d_1=0$, $a_2x+b_2y+c_2z+d_2=0$ | Non-parallel planes |
| **Direction of Intersection** | $\vec{b} = \vec{n}_1 \times \vec{n}_2$ | $\vec{n}_1, \vec{n}_2$ not parallel |
| **One-Point Form (D.C.'s)** | $\frac{x-x_1}{l} = \frac{y-y_1}{m} = \frac{z-z_1}{n} = r$ | $l^2+m^2+n^2=1$; $AP = \|r\|$ |
| **One-Point Form (D.R.'s)** | $\frac{x-x_1}{a} = \frac{y-y_1}{b} = \frac{z-z_1}{c} = r$ | $AP \neq \|r\|$ in general |
| **Two-Point Form** | $\frac{x-x_1}{x_2-x_1} = \frac{y-y_1}{y_2-y_1} = \frac{z-z_1}{z_2-z_1}$ | Distinct points $A, B$ |
| **Angle Between Two Lines** | $\cos\theta = l_1l_2 + m_1m_2 + n_1n_2$ | $\theta$ between D.C.'s |
| **Angle (D.R. Form)** | $\cos\theta = \frac{a_1a_2 + b_1b_2 + c_1c_2}{\sqrt{a_1^2+b_1^2+c_1^2}\sqrt{a_2^2+b_2^2+c_2^2}}$ | Non-zero D.R. vectors |
| **Perpendicular Lines** | $a_1a_2 + b_1b_2 + c_1c_2 = 0$ | $\theta = 90^\circ$ |
| **Parallel Lines** | $\frac{a_1}{a_2} = \frac{b_1}{b_2} = \frac{c_1}{c_2}$ | $\theta = 0^\circ$ |

---

## Common Mistakes and JEE Traps

1. **Treating $r$ as distance when using Direction Ratios:**
   - **Wrong:** Writing $\frac{x-1}{2} = \frac{y+2}{3} = \frac{z-3}{6} = r$ and setting $r = \pm 3$ to find points at distance $3$ from $(1,-2,3)$.
   - **Right:** Normalize $(2, 3, 6)$ by $\sqrt{4+9+36} = 7$ to get D.C.'s $(2/7, 3/7, 6/7)$ first, *then* set $r = \pm 3$.

2. **Confusing "line parallel to a plane" with "line perpendicular to a plane":**
   - **Wrong:** Using $\frac{a}{A} = \frac{b}{B} = \frac{c}{C}$ when a line is parallel to plane $Ax+By+Cz+D=0$.
   - **Right:** The plane's coefficients $(A, B, C)$ give its **normal** vector, which is perpendicular to the plane. A line parallel to the plane is perpendicular to its normal, so $Aa + Bb + Cc = 0$.

3. **Adding raw D.R. vectors to find an angle bisector:**
   - **Wrong:** Saying the bisector of $\frac{x}{2}=\frac{y}{3}=\frac{z}{5}$ and $\frac{x}{1}=\frac{y}{2}=\frac{z}{3}$ has D.R.'s $(2+1, 3+2, 5+3) = (3, 5, 8)$.
   - **Right:** Only **unit** vectors $\hat{a} \pm \hat{b}$ bisect the angle between two directions! You must divide each vector by its magnitude before adding or subtracting.

---

## Quick Check (Try It Yourself)

1. Convert the unsymmetrical line $x + y + z - 6 = 0$ and $2x - y + z - 2 = 0$ into symmetrical form by finding the point where it meets the $xy$-plane ($z = 0$).

<details>
<summary>Show Answer & Explanation</summary>

Let $z = 0$ to find a point $(x_1, y_1, 0)$ on the line:
$x_1 + y_1 = 6$ and $2x_1 - y_1 = 2$.
Adding the two equations gives $3x_1 = 8 \implies x_1 = \frac{8}{3}$, and $y_1 = 6 - \frac{8}{3} = \frac{10}{3}$.

Next, find the direction vector $\vec{b} = \vec{n}_1 \times \vec{n}_2$:

$$
\vec{b} = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ 1 & 1 & 1 \\ 2 & -1 & 1 \end{vmatrix} = \hat{i}(1 - (-1)) - \hat{j}(1 - 2) + \hat{k}(-1 - 2) = 2\hat{i} + \hat{j} - 3\hat{k}
$$

Thus, the symmetrical form is:

$$
\frac{x - 8/3}{2} = \frac{y - 10/3}{1} = \frac{z}{-3}
$$

</details>

2. Find the equation of the line passing through $(2, -1, 3)$ and parallel to the line joining $(1, 4, -2)$ and $(3, 1, 4)$.

<details>
<summary>Show Answer & Explanation</summary>

The direction ratios of the line joining $(1, 4, -2)$ and $(3, 1, 4)$ are:

$$
(3 - 1,\; 1 - 4,\; 4 - (-2)) = (2, -3, 6)
$$

Since parallel lines share the same direction ratios, the required line through $(2, -1, 3)$ is:

$$
\frac{x - 2}{2} = \frac{y + 1}{-3} = \frac{z - 3}{6}
$$

</details>

3. Find the acute angle between the lines $\frac{x - 1}{1} = \frac{y - 2}{-1} = \frac{z + 3}{0}$ and $\frac{x + 1}{0} = \frac{y - 1}{1} = \frac{z - 2}{-1}$.

<details>
<summary>Show Answer & Explanation</summary>

The direction ratios of the two lines are $(1, -1, 0)$ and $(0, 1, -1)$.
Using the angle formula:

$$
\cos\theta = \left|\frac{(1)(0) + (-1)(1) + (0)(-1)}{\sqrt{1^2 + (-1)^2 + 0^2}\sqrt{0^2 + 1^2 + (-1)^2}}\right| = \left|\frac{-1}{\sqrt{2} \cdot \sqrt{2}}\right| = \frac{1}{2}
$$

Wait note the dot product gives $|-1|/2 = 1/2$, so:

$$
\theta = 60^\circ \quad \text{or} \quad \frac{\pi}{3}
$$

</details>

