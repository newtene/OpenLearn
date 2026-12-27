## Introduction

In coordinate geometry, you describe a point in space using three separate numbers $(x, y, z)$, and every geometric problem turns into three separate algebraic equations. **Vector algebra** packs all three coordinates into a single position vector $\vec{r}$, letting you divide line segments, locate triangle centers, test whether points lie on the same straight line, and write equations of lines in 3D space using one compact, coordinate-free language.

Think of a position vector as a GPS arrow anchored at a fixed origin $O$: instead of tracking $x$, $y$, and $z$ separately, you manipulate the arrows directly. This is why vector methods are a favorite shortcut in JEE Main and JEE Advanced problems that take pages of 3D coordinate algebra often collapse to two or three lines of vector arithmetic.

**Prerequisites:** Before starting this lesson, you should be comfortable with:
- Position vectors ($\vec{OA} = \vec{a}$, and $\vec{AB} = \vec{b} - \vec{a}$).
- Vector addition (triangle and parallelogram laws) and scalar multiplication.
- Unit vectors ($\hat{a} = \frac{\vec{a}}{|\vec{a}|}$) and finding the magnitude $|\vec{r}| = \sqrt{x^2 + y^2 + z^2}$ of a vector $\vec{r} = x\hat{i} + y\hat{j} + z\hat{k}$.

---

## Section Formula: Internal, Midpoint, and External Division

Imagine two points $A$ and $B$ in space with position vectors $\vec{a}$ and $\vec{b}$ relative to an origin $O$. If a third point $C$ with position vector $\vec{r}$ lies on the line $AB$ and splits the segment in the ratio $m : n$, how do we find $\vec{r}$?

Intuitively, $\vec{r}$ is a **weighted average** of $\vec{a}$ and $\vec{b}$. If $C$ is closer to $B$ (so $m > n$), then $\vec{b}$ gets the larger weight $m$ and $\vec{a}$ gets the smaller weight $n$.

### Internal Division

If $C(\vec{r})$ lies **between** $A(\vec{a})$ and $B(\vec{b})$ and divides $AB$ internally in the ratio $m : n$ (where $m, n > 0$ and $m + n \neq 0$), then:

$$
\vec{r} = \frac{m\vec{b} + n\vec{a}}{m + n}
$$

**Derivation:**
Since $C$ divides $AB$ internally in the ratio $m : n$, the vectors $\vec{AC}$ and $\vec{CB}$ point in the same direction with lengths in the ratio $m : n$:

$$
\frac{|\vec{AC}|}{|\vec{CB}|} = \frac{m}{n} \implies n\vec{AC} = m\vec{CB}
$$

Expressing $\vec{AC}$ and $\vec{CB}$ in terms of position vectors ($\vec{AC} = \vec{r} - \vec{a}$ and $\vec{CB} = \vec{b} - \vec{r}$):

$$
n(\vec{r} - \vec{a}) = m(\vec{b} - \vec{r})
$$

$$
n\vec{r} - n\vec{a} = m\vec{b} - m\vec{r}
$$

$$
(m + n)\vec{r} = m\vec{b} + n\vec{a} \implies \vec{r} = \frac{m\vec{b} + n\vec{a}}{m + n}
$$

### Midpoint Formula

When $C$ is the **midpoint** of $AB$, it divides $AB$ in the ratio $1 : 1$ ($m = n = 1$). Substituting into the internal division formula gives:

$$
\vec{r} = \frac{\vec{a} + \vec{b}}{2}
$$

### External Division

If $C(\vec{r})$ lies on the line $AB$ **outside** the segment $AB$ and divides $AB$ externally in the ratio $m : n$ ($m \neq n$), then $\vec{AC}$ and $\vec{BC}$ point in the same direction (or opposite directions depending on $m > n$ or $m < n$), giving $n\vec{AC} = m\vec{BC}$:

$$
n(\vec{r} - \vec{a}) = m(\vec{r} - \vec{b})
$$

$$
n\vec{r} - n\vec{a} = m\vec{r} - m\vec{b}
$$

$$
(m - n)\vec{r} = m\vec{b} - n\vec{a} \implies \vec{r} = \frac{m\vec{b} - n\vec{a}}{m - n}
$$

| Division Type | Condition | Position Vector $\vec{r}$ |
| :--- | :--- | :--- |
| Internal Division ($m : n$) | $C$ lies on segment $AB$; $m + n \neq 0$ | $\frac{m\vec{b} + n\vec{a}}{m + n}$ |
| Midpoint ($1 : 1$) | $C$ bisects segment $AB$ | $\frac{\vec{a} + \vec{b}}{2}$ |
| External Division ($m : n$) | $C$ lies on line $AB$ outside $AB$; $m \neq n$ | $\frac{m\vec{b} - n\vec{a}}{m - n}$ |

### Example 1: Sum of Vectors from the Center of a Regular Hexagon

Let $O$ be the center of a regular hexagon $ABCDEF$. Find the magnitude of the sum of the vectors $\vec{OA}$, $\vec{OB}$, $\vec{OC}$, $\vec{OD}$, $\vec{OE}$, and $\vec{OF}$.

**Idea / Strategy:** The center $O$ of a regular hexagon is the midpoint of every main diagonal ($AD$, $BE$, and $CF$). Using the midpoint property $\frac{\vec{a} + \vec{d}}{2} = \vec{0}$ pairs opposite vectors so they cancel out.

**Solution:**
1. Since $O$ is the center of the regular hexagon $ABCDEF$, $O$ bisects the three main diagonals $AD$, $BE$, and $CF$.
2. Applying the midpoint formula with $O$ as the origin ($\vec{OO} = \vec{0}$):

$$
\frac{\vec{OA} + \vec{OD}}{2} = \vec{0} \implies \vec{OA} = -\vec{OD} \implies \vec{OA} + \vec{OD} = \vec{0}
$$

3. Similarly, for the other two diagonals:

$$
\vec{OB} + \vec{OE} = \vec{0} \quad \text{and} \quad \vec{OC} + \vec{OF} = \vec{0}
$$

4. Grouping opposite pairs in the total sum:

$$
\vec{OA} + \vec{OB} + \vec{OC} + \vec{OD} + \vec{OE} + \vec{OF} = (\vec{OA} + \vec{OD}) + (\vec{OB} + \vec{OE}) + (\vec{OC} + \vec{OF}) = \vec{0} + \vec{0} + \vec{0} = \vec{0}
$$

5. Therefore, the magnitude of the sum is $|\vec{0}| = 0$.

### Example 2: Proving Two Lines Intersect Using the Section Formula

If $P(\vec{p})$, $Q(\vec{q})$, $R(\vec{r})$, and $S(\vec{s})$ are four points in space such that $3\vec{p} + 8\vec{q} = 6\vec{r} + 5\vec{s}$, determine whether the lines $PQ$ and $RS$ are skew, intersecting, or parallel.

**Idea / Strategy:** Whenever you see an equation balancing linear combinations of position vectors on both sides, check if the sum of the coefficients on the left equals the sum of the coefficients on the right. If they match, dividing by that common sum turns both sides into the section formula for the *same* point!

**Solution:**
1. Check the sum of coefficients on each side of $3\vec{p} + 8\vec{q} = 6\vec{r} + 5\vec{s}$:
   - Left-hand side: $3 + 8 = 11$.
   - Right-hand side: $6 + 5 = 11$.
2. Since both sums equal $11 \neq 0$, divide both sides by $11$:

$$
\frac{3\vec{p} + 8\vec{q}}{8 + 3} = \frac{6\vec{r} + 5\vec{s}}{5 + 6}
$$

3. By the internal section formula:
   - The left-hand side $\frac{8\vec{q} + 3\vec{p}}{8 + 3}$ is the position vector of the point dividing $PQ$ internally in the ratio $8 : 3$.
   - The right-hand side $\frac{5\vec{s} + 6\vec{r}}{5 + 6}$ is the position vector of the point dividing $RS$ internally in the ratio $5 : 6$.
4. Because these two position vectors are equal, the two division points are the exact same point in space.
5. Since lines $PQ$ and $RS$ share this common point, the lines $PQ$ and $RS$ are **intersecting**.

---

## Centroid of a Triangle and Concurrency of Medians

A **median** of a triangle connects a vertex to the midpoint of the opposite side. Every triangle has three medians, and remarkably, all three meet at a single point called the **centroid** ($G$).

![Triangle showing three medians intersecting at the centroid](content/jee/mathematics/three-dimensional-geometry/assets/triangle-centroid-median.webp)
*Figure: The three medians of a triangle are concurrent at the centroid, which divides each median in the ratio 2:1.*

If the vertices $A, B, C$ of $\triangle ABC$ have position vectors $\vec{a}, \vec{b}, \vec{c}$ with respect to an origin $O$, then the position vector of the centroid $G$ is:

$$
\vec{G} = \frac{\vec{a} + \vec{b} + \vec{c}}{3}
$$

### Proof of Concurrency of Medians

Let $O$ be the origin and $\vec{OA} = \vec{a}$, $\vec{OB} = \vec{b}$, $\vec{OC} = \vec{c}$.

1. Let $D$ be the midpoint of side $BC$. By the midpoint formula, the position vector of $D$ is:

$$
\vec{OD} = \frac{\vec{b} + \vec{c}}{2}
$$

2. Take a point $G$ on the median $AD$ that divides $AD$ internally in the ratio $2 : 1$ (closer to $D$). By the internal section formula:

$$
\vec{OG} = \frac{1 \cdot \vec{OA} + 2 \cdot \vec{OD}}{1 + 2} = \frac{1 \cdot \vec{a} + 2 \cdot \left(\frac{\vec{b} + \vec{c}}{2}\right)}{3} = \frac{\vec{a} + \vec{b} + \vec{c}}{3}
$$

3. Notice that $\frac{\vec{a} + \vec{b} + \vec{c}}{3}$ is completely symmetric in $\vec{a}$, $\vec{b}$, and $\vec{c}$. If we repeat the same calculation for the point dividing the median from $B$ (to midpoint $E$ of $AC$) in the ratio $2 : 1$, or the median from $C$ (to midpoint $F$ of $AB$) in the ratio $2 : 1$, we get the exact same position vector $\frac{\vec{a} + \vec{b} + \vec{c}}{3}$.
4. Hence, the same point $G$ lies on all three medians, proving that the medians of a triangle are **concurrent** and intersect at $G$.

### Example 3: Centroid of the Midpoint Triangle

If the middle points of sides $BC$, $CA$, and $AB$ of $\triangle ABC$ are $D$, $E$, and $F$ respectively, find the position vector of the centroid of $\triangle DEF$ when the position vectors of $A$, $B$, and $C$ are $\hat{i} + \hat{j}$, $\hat{j} + \hat{k}$, and $\hat{k} + \hat{i}$ respectively.

**Idea / Strategy:** Find the position vectors of $D$, $E$, and $F$ using the midpoint formula, then apply the centroid formula $\frac{\vec{d} + \vec{e} + \vec{f}}{3}$ to $\triangle DEF$.

**Solution:**
1. Let the position vectors of $A, B, C$ be $\vec{a} = \hat{i} + \hat{j}$, $\vec{b} = \hat{j} + \hat{k}$, and $\vec{c} = \hat{k} + \hat{i}$.
2. Using the midpoint formula for each side:
   - Midpoint $D$ of $BC$:

$$
\vec{d} = \frac{\vec{b} + \vec{c}}{2} = \frac{(\hat{j} + \hat{k}) + (\hat{k} + \hat{i})}{2} = \frac{\hat{i} + \hat{j}}{2} + \hat{k}
$$

   - Midpoint $E$ of $CA$:

$$
\vec{e} = \frac{\vec{c} + \vec{a}}{2} = \frac{(\hat{k} + \hat{i}) + (\hat{i} + \hat{j})}{2} = \hat{i} + \frac{\hat{j} + \hat{k}}{2}
$$

   - Midpoint $F$ of $AB$:

$$
\vec{f} = \frac{\vec{a} + \vec{b}}{2} = \frac{(\hat{i} + \hat{j}) + (\hat{j} + \hat{k})}{2} = \frac{\hat{i} + \hat{k}}{2} + \hat{j}
$$

3. Now compute the centroid of $\triangle DEF$:

$$
\vec{G}_{DEF} = \frac{\vec{d} + \vec{e} + \vec{f}}{3} = \frac{1}{3} \left[ \left(\frac{\hat{i} + \hat{j}}{2} + \hat{k}\right) + \left(\hat{i} + \frac{\hat{j} + \hat{k}}{2}\right) + \left(\frac{\hat{i} + \hat{k}}{2} + \hat{j}\right) \right]
$$

4. Combine like components ($\frac{1}{2} + 1 + \frac{1}{2} = 2$ for each of $\hat{i}, \hat{j}, \hat{k}$):

$$
\vec{G}_{DEF} = \frac{1}{3}\left(2\hat{i} + 2\hat{j} + 2\hat{k}\right) = \frac{2}{3}(\hat{i} + \hat{j} + \hat{k})
$$

*(Quick check: $\vec{G}_{ABC} = \frac{\vec{a} + \vec{b} + \vec{c}}{3} = \frac{2(\hat{i} + \hat{j} + \hat{k})}{3}$, confirming that $\triangle DEF$ and $\triangle ABC$ share the exact same centroid.)*

---

## Triangle Centers and the Euler Line Relation

Beyond the centroid $G$, two other classical centers appear frequently in JEE vector problems:
- **Orthocenter ($O$):** The point of intersection of the three altitudes of a triangle. In a **right-angled triangle**, the orthocenter is the **vertex containing the right angle**.
- **Circumcenter ($S$):** The point of intersection of the perpendicular bisectors of the sides (equidistant from all three vertices, at distance $R$, the **circumradius**). In a **right-angled triangle**, the circumcenter is the **midpoint of the hypotenuse**, and the circumradius is **half the length of the hypotenuse**.

![Triangle with its orthocenter, centroid, and circumcenter lying on the Euler line](content/jee/mathematics/complex-numbers/assets/euler-line.webp)
*Figure: The Euler line passes through the orthocenter, centroid, and circumcenter, with the centroid dividing the segment from orthocenter to circumcenter in the ratio 2:1.*

In any non-equilateral triangle, the orthocenter $O$, centroid $G$, and circumcenter $S$ are collinear they lie on a straight line called the **Euler line**. Furthermore, the centroid $G$ divides the segment $OS$ internally in the ratio $2 : 1$ (closer to $S$):

$$
\vec{G} = \frac{\vec{O} + 2\vec{S}}{3}
$$

*(Equivalently, $\vec{O} + 2\vec{S} = 3\vec{G} = \vec{a} + \vec{b} + \vec{c}$.)*

### Example 4: Orthocenter, Circumcenter, Centroid, and Circumradius of a Right-Angled Triangle

Show that the points $A(3\hat{i} - 4\hat{j} - 4\hat{k})$, $B(2\hat{i} - \hat{j} + \hat{k})$, and $C(\hat{i} - 3\hat{j} - 5\hat{k})$ are the vertices of a right-angled triangle, and find its:
1. Orthocenter
2. Circumcenter
3. Centroid
4. Circumradius

**Idea / Strategy:** Compute the side vectors $\vec{AB}$, $\vec{BC}$, and $\vec{AC}$ and their squared lengths to check the Pythagorean theorem. Once you identify which vertex has the $90^\circ$ angle, the orthocenter, circumcenter, and circumradius follow immediately without heavy equations.

**Solution:**
1. Find the side vectors and lengths:
   - $\vec{AB} = (2 - 3)\hat{i} + (-1 - (-4))\hat{j} + (1 - (-4))\hat{k} = -\hat{i} + 3\hat{j} + 5\hat{k}$

$$
AB = \sqrt{(-1)^2 + 3^2 + 5^2} = \sqrt{1 + 9 + 25} = \sqrt{35}
$$

   - $\vec{BC} = (1 - 2)\hat{i} + (-3 - (-1))\hat{j} + (-5 - 1)\hat{k} = -\hat{i} - 2\hat{j} - 6\hat{k}$

$$
BC = \sqrt{(-1)^2 + (-2)^2 + (-6)^2} = \sqrt{1 + 4 + 36} = \sqrt{41}
$$

   - $\vec{AC} = (1 - 3)\hat{i} + (-3 - (-4))\hat{j} + (-5 - (-4))\hat{k} = -2\hat{i} + \hat{j} - \hat{k}$

$$
AC = \sqrt{(-2)^2 + 1^2 + (-1)^2} = \sqrt{4 + 1 + 1} = \sqrt{6}
$$

2. Check the Pythagorean condition:

$$
AB^2 + AC^2 = 35 + 6 = 41 = BC^2
$$

   Therefore, $\triangle ABC$ is right-angled at vertex $A$, with hypotenuse $BC$.

3. Now find the four quantities:
   - **Orthocenter of $\triangle ABC$:** Since the triangle is right-angled at $A$, the orthocenter is $A = (3, -4, -4)$.
   - **Circumcenter of $\triangle ABC$:** Midpoint of the hypotenuse $BC$:

$$
S = \left(\frac{2 + 1}{2}, \frac{-1 + (-3)}{2}, \frac{1 + (-5)}{2}\right) = \left(\frac{3}{2}, -2, -2\right)
$$

   - **Centroid of $\triangle ABC$:** Average of the three vertices:

$$
G = \left(\frac{3 + 2 + 1}{3}, \frac{-4 - 1 - 3}{3}, \frac{-4 + 1 - 5}{3}\right) = \left(2, -\frac{8}{3}, -\frac{8}{3}\right)
$$

   - **Circumradius of $\triangle ABC$:** Half of the hypotenuse $BC$:

$$
R = \frac{BC}{2} = \frac{\sqrt{41}}{2}
$$

### Example 5: Relating Circumcenter and Orthocenter Vectors

If $S$ is the circumcenter and $O$ is the orthocenter of $\triangle ABC$, simplify $\vec{SA} + \vec{SB} + \vec{SC}$.

**Idea / Strategy:** Rewrite each vector from $S$ in terms of position vectors ($\vec{SA} = \vec{A} - \vec{S}$), replace $\vec{A} + \vec{B} + \vec{C}$ with $3\vec{G}$, and substitute the Euler line relation $\vec{G} = \frac{\vec{O} + 2\vec{S}}{3}$.

**Solution:**
1. Express $\vec{SA} + \vec{SB} + \vec{SC}$ using position vectors of $A, B, C, S$:

$$
\vec{SA} + \vec{SB} + \vec{SC} = (\vec{A} - \vec{S}) + (\vec{B} - \vec{S}) + (\vec{C} - \vec{S}) = (\vec{A} + \vec{B} + \vec{C}) - 3\vec{S}
$$

2. Since the centroid $G$ satisfies $\vec{G} = \frac{\vec{A} + \vec{B} + \vec{C}}{3}$, we have $\vec{A} + \vec{B} + \vec{C} = 3\vec{G}$:

$$
\vec{SA} + \vec{SB} + \vec{SC} = 3\vec{G} - 3\vec{S}
$$

3. Substitute the Euler line relation $\vec{G} = \frac{\vec{O} + 2\vec{S}}{3}$, which gives $3\vec{G} = \vec{O} + 2\vec{S}$:

$$
\vec{SA} + \vec{SB} + \vec{SC} = (\vec{O} + 2\vec{S}) - 3\vec{S} = \vec{O} - \vec{S} = \vec{SO}
$$

---

## Vector Equation of a Straight Line

In 3D space, you cannot describe a line with a single equation like $y = mx + c$. Instead, you describe a line as a **starting point plus any scalar multiple of a direction vector**.

![Vector parametric equation of a line in 3D space through a point parallel to a direction vector](assets/vector-line-r3.webp)
*Figure: Geometric representation of the vector equation of a line r = a + tb passing through a fixed point and parallel to a direction vector.*

### Form 1: Line Through a Given Point and Parallel to a Given Vector

Suppose a line passes through a fixed point $A(\vec{a})$ and is parallel to a non-zero direction vector $\vec{b}$. Let $P(\vec{r})$ be any arbitrary point on the line.

Since $\vec{AP}$ is parallel to $\vec{b}$, there exists a scalar parameter $t \in \mathbb{R}$ such that:

$$
\vec{AP} = t\vec{b}
$$

Substituting $\vec{AP} = \vec{r} - \vec{a}$:

$$
\vec{r} - \vec{a} = t\vec{b} \implies \vec{r} = \vec{a} + t\vec{b}, \quad t \in \mathbb{R}
$$

### Form 2: Line Through Two Given Points

Suppose a line passes through two distinct points $A(\vec{a})$ and $B(\vec{b})$. Taking $P(\vec{r})$ as any point on the line, the vector $\vec{AP}$ is collinear with $\vec{AB} = \vec{b} - \vec{a}$. Thus, for some $t \in \mathbb{R}$:

$$
\vec{AP} = t\vec{AB} \implies \vec{r} - \vec{a} = t(\vec{b} - \vec{a})
$$

$$
\vec{r} = \vec{a} + t(\vec{b} - \vec{a}) = (1 - t)\vec{a} + t\vec{b}, \quad t \in \mathbb{R}
$$

Notice that when $t = 0$, $\vec{r} = \vec{a}$ (point $A$); when $t = 1$, $\vec{r} = \vec{b}$ (point $B$); and for $0 < t < 1$, $P$ lies on the segment $AB$.

### Geometric Relationships Between Two Lines in Space

- **Coplanar lines:** Two lines in the same plane are either **intersecting** or **parallel**. Conversely, any two intersecting or parallel lines must lie in the same plane.
- **Coincident lines:** If two lines are parallel and share at least one common point, they are **coincident** (the same line).
- **Skew lines:** In 3D space, two lines can be neither parallel nor intersecting. Such non-coplanar lines are called **skew lines**.

### Example 6: Line Through a Point Parallel to a Given Line

Find the vector equation of the line passing through $(0, -1, 1)$ and parallel to the line $\vec{r} = (\hat{i} + 2\hat{j} + 3\hat{k}) - \lambda(\hat{i} + 2\hat{j} - \hat{k})$.

**Idea / Strategy:** Parallel lines share the same direction vector (or any non-zero scalar multiple of it). Extract the direction vector from the coefficient of $\lambda$ and pair it with the given point.

**Solution:**
1. The given line can be rewritten as $\vec{r} = (\hat{i} + 2\hat{j} + 3\hat{k}) + \lambda(-\hat{i} - 2\hat{j} + \hat{k})$, so its direction vector is $\vec{b} = -\hat{i} - 2\hat{j} + \hat{k}$ (direction ratios $(-1, -2, 1)$).
2. The required line passes through $A(0, -1, 1)$, whose position vector is $\vec{a} = 0\hat{i} - \hat{j} + \hat{k}$, and is parallel to $\vec{b}$.
3. Using $\vec{r} = \vec{a} + t\vec{b}$:

$$
\vec{r} = (0\hat{i} - \hat{j} + \hat{k}) + t(-\hat{i} - 2\hat{j} + \hat{k}), \quad t \in \mathbb{R}
$$

### Example 7: Vector Equation of a Line Through Two Points

Find the vector equation of the line passing through the points $(1, 0, -1)$ and $(2, 5, 1)$.

**Idea / Strategy:** Compute the direction vector $\vec{b} - \vec{a}$ between the two points, then pair it with *either* of the two given points. Both choices describe the exact same line!

**Solution:**
1. Let $\vec{a} = \hat{i} - \hat{k}$ and $\vec{b} = 2\hat{i} + 5\hat{j} + \hat{k}$.
2. Find the direction vector $\vec{b} - \vec{a}$:

$$
\vec{b} - \vec{a} = (2\hat{i} + 5\hat{j} + \hat{k}) - (\hat{i} - \hat{k}) = \hat{i} + 5\hat{j} + 2\hat{k}
$$

3. Using $\vec{a}$ as the reference point:

$$
\vec{r} = (\hat{i} - \hat{k}) + \lambda(\hat{i} + 5\hat{j} + 2\hat{k}), \quad \lambda \in \mathbb{R}
$$

4. Equivalently, using $\vec{b}$ as the reference point:

$$
\vec{r} = (2\hat{i} + 5\hat{j} + \hat{k}) + \mu(\hat{i} + 5\hat{j} + 2\hat{k}), \quad \mu \in \mathbb{R}
$$

Both equations represent the same line.

### Example 8: Identifying Properties of a Vector Line

If a line has the vector equation $\vec{r} = 2\hat{i} + 6\hat{j} + \lambda(\hat{i} - 3\hat{j})$, which of the following statements is **false**?
(A) The line is parallel to $2\hat{i} + 6\hat{j}$
(B) The line passes through the point $3\hat{i} + 3\hat{j}$
(C) The line passes through the point $\hat{i} + 9\hat{j}$
(D) The line is parallel to the $XY$-plane

**Idea / Strategy:** Separate the fixed point ($2\hat{i} + 6\hat{j}$) from the direction vector ($\hat{i} - 3\hat{j}$). A common JEE trap is confusing the position vector of a point on the line with its direction vector.

**Solution:**
1. **Check (A):** The direction vector of the line is $\hat{i} - 3\hat{j}$, which is *not* a scalar multiple of $2\hat{i} + 6\hat{j}$ (since $\frac{1}{2} \neq \frac{-3}{6}$). Thus, statement (A) is **false**.
2. **Check (B):** Set $\vec{r} = 3\hat{i} + 3\hat{j}$:

$$
3\hat{i} + 3\hat{j} = 2\hat{i} + 6\hat{j} + \lambda(\hat{i} - 3\hat{j}) \implies \hat{i} - 3\hat{j} = \lambda(\hat{i} - 3\hat{j}) \implies \lambda = 1
$$

   Since a consistent real value $\lambda = 1$ exists, the line passes through $3\hat{i} + 3\hat{j}$.
3. **Check (C):** Set $\vec{r} = \hat{i} + 9\hat{j}$:

$$
\hat{i} + 9\hat{j} = 2\hat{i} + 6\hat{j} + \lambda(\hat{i} - 3\hat{j}) \implies -\hat{i} + 3\hat{j} = \lambda(\hat{i} - 3\hat{j}) \implies \lambda = -1
$$

   Since $\lambda = -1$ works, the line passes through $\hat{i} + 9\hat{j}$.
4. **Check (D):** The normal vector to the $XY$-plane is $\hat{k}$. Taking the dot product with the line's direction vector gives $\hat{k} \cdot (\hat{i} - 3\hat{j}) = 0$, so the line is perpendicular to the normal of the $XY$-plane and therefore parallel to the $XY$-plane.

Hence, **(A)** is the false statement.

---

## Angle Bisectors of Two Intersecting Lines and Two Vectors

Why can't we just add $\vec{b} + \vec{c}$ to bisect the angle between two vectors $\vec{b}$ and $\vec{c}$? Because if $|\vec{b}| \neq |\vec{c}|$, the diagonal of the parallelogram they form leans toward the longer vector!

![Triangle ABC with angle bisector AD dividing side BC](content/jee/mathematics/properties-of-triangles/assets/angle-bisector-ad.webp)
*Figure: The internal angle bisector AD of angle A in triangle ABC divides the opposite side BC in the ratio AB:AC.*

Instead, if we first scale both vectors to **unit vectors** $\hat{b}$ and $\hat{c}$ (each of length $1$), they form the adjacent sides of a **rhombus**. In a rhombus, the diagonals bisect the interior angles.

### Angle Bisectors of Two Intersecting Lines

Consider two intersecting lines passing through $A(\vec{a})$:

$$
L_1: \vec{r} = \vec{a} + \lambda\vec{b} \quad \text{and} \quad L_2: \vec{r} = \vec{a} + \mu\vec{c}
$$

**Derivation:**
Take unit vectors $\hat{b} = \frac{\vec{b}}{|\vec{b}|}$ along $L_1$ (say $\vec{AB} = \hat{b}$) and $\hat{c} = \frac{\vec{c}}{|\vec{c}|}$ along $L_2$ (say $\vec{AC} = \hat{c}$). Completing the rhombus $ABDC$, its diagonal $\vec{AD} = \hat{b} + \hat{c}$ bisects the angle between $\hat{b}$ and $\hat{c}$.

Therefore, the vector equations of the two angle bisectors (the internal and external bisectors, which are perpendicular to each other) are:

$$
\vec{r} = \vec{a} + t(\hat{b} + \hat{c}) \quad \text{and} \quad \vec{r} = \vec{a} + s(\hat{c} - \hat{b})
$$

where $t, s \in \mathbb{R}$ are parameters.

### Angle Bisector of Two Co-Initial Vectors

If $\vec{a}$ and $\vec{b}$ are two vectors starting from the same point, then any vector $\vec{c}$ along their **internal angle bisector** has the form:

$$
\vec{c} = \lambda(\hat{a} + \hat{b}), \quad \lambda > 0
$$

*(Equivalently, in $\triangle ABC$ where $\vec{AB} = \vec{a}$ and $\vec{AC} = \vec{b}$, the internal angle bisector $AD$ divides $BC$ in the ratio $AB : AC = |\vec{a}| : |\vec{b}|$, which gives $\vec{AD} = \frac{|\vec{a}|\vec{b} + |\vec{b}|\vec{a}}{|\vec{a}| + |\vec{b}|} = \frac{|\vec{a}||\vec{b}|}{|\vec{a}| + |\vec{b}|}(\hat{a} + \hat{b})$.)*

### Example 9: Angle Bisector Vector with a Given Magnitude

Find a vector $\vec{c}$ directed along the internal angle bisector of the vectors $\vec{a} = 7\hat{i} - 4\hat{j} - 4\hat{k}$ and $\vec{b} = -2\hat{i} - \hat{j} + 2\hat{k}$ such that $|\vec{c}| = 5\sqrt{6}$.

**Idea / Strategy:** Either compute $\hat{a} + \hat{b}$ directly or use the angle bisector theorem with the section formula on $BC$ to get a vector along the bisector, then normalize it and scale by $5\sqrt{6}$.

**Solution:**
1. Find the magnitudes of $\vec{a}$ and $\vec{b}$:

$$
|\vec{a}| = \sqrt{7^2 + (-4)^2 + (-4)^2} = \sqrt{49 + 16 + 16} = \sqrt{81} = 9
$$

$$
|\vec{b}| = \sqrt{(-2)^2 + (-1)^2 + 2^2} = \sqrt{4 + 1 + 4} = \sqrt{9} = 3
$$

2. Using the angle bisector theorem on $\triangle ABC$ with $\vec{AB} = \vec{a}$ and $\vec{AC} = \vec{b}$, the bisector $AD$ divides $BC$ in the ratio $AB : AC = 9 : 3$:

$$
\vec{AD} = \frac{9\vec{b} + 3\vec{a}}{9 + 3} = \frac{9(-2\hat{i} - \hat{j} + 2\hat{k}) + 3(7\hat{i} - 4\hat{j} - 4\hat{k})}{12}
$$

$$
\vec{AD} = \frac{(-18 + 21)\hat{i} + (-9 - 12)\hat{j} + (18 - 12)\hat{k}}{12} = \frac{3\hat{i} - 21\hat{j} + 6\hat{k}}{12} = \frac{\hat{i} - 7\hat{j} + 2\hat{k}}{4}
$$

*(Checking with unit vectors: $\hat{a} + \hat{b} = \frac{7\hat{i} - 4\hat{j} - 4\hat{k}}{9} + \frac{-2\hat{i} - \hat{j} + 2\hat{k}}{3} = \frac{\hat{i} - 7\hat{j} + 2\hat{k}}{9}$, which is in the exact same direction.)*

3. Find the unit vector along $\vec{AD}$:

$$
|\hat{i} - 7\hat{j} + 2\hat{k}| = \sqrt{1^2 + (-7)^2 + 2^2} = \sqrt{1 + 49 + 4} = \sqrt{54} = 3\sqrt{6}
$$

$$
\widehat{AD} = \frac{\hat{i} - 7\hat{j} + 2\hat{k}}{3\sqrt{6}}
$$

4. Scale $\widehat{AD}$ to have magnitude $|\vec{c}| = 5\sqrt{6}$:

$$
\vec{c} = 5\sqrt{6} \left(\frac{\hat{i} - 7\hat{j} + 2\hat{k}}{3\sqrt{6}}\right) = \frac{5}{3}(\hat{i} - 7\hat{j} + 2\hat{k})
$$

---

## Test of Collinearity of Three Points

Three points $A(\vec{a})$, $B(\vec{b})$, and $C(\vec{c})$ lie on the same straight line if and only if the vectors $\vec{AB}$ and $\vec{BC}$ are parallel that is, $\vec{AB} = \lambda\vec{BC}$ for some scalar $\lambda \in \mathbb{R}$.

Expanding $\vec{b} - \vec{a} = \lambda(\vec{c} - \vec{b})$ gives $-\vec{a} + (1 + \lambda)\vec{b} - \lambda\vec{c} = \vec{0}$. Notice that the sum of the scalar coefficients is $-1 + (1 + \lambda) - \lambda = 0$. This gives the **necessary and sufficient condition for collinearity**:

Three points $A, B, C$ with position vectors $\vec{a}, \vec{b}, \vec{c}$ are collinear if and only if there exist scalars $x, y, z$, **not all zero simultaneously**, such that:

$$
x\vec{a} + y\vec{b} + z\vec{c} = \vec{0} \quad \text{and} \quad x + y + z = 0
$$

*(Note: For two free vectors $\vec{u}$ and $\vec{v}$ to be collinear/parallel, the condition is simply $\vec{u} = k\vec{v}$ for some scalar $k \in \mathbb{R}$, meaning their corresponding components are proportional.)*

### Example 10: Quick Collinearity Check for Vector Pairs

Determine whether the following pairs of vectors are collinear or non-collinear:
1. $\hat{i} + \hat{j} + \hat{k}$ and $3\hat{i} + 3\hat{j} + 3\hat{k}$
2. $2\hat{i} - \hat{j} + \hat{k}$ and $-4\hat{i} + 2\hat{j} - 2\hat{k}$
3. $2\hat{i} + 4\hat{j} + 6\hat{k}$ and $3\hat{i} + 6\hat{j} + 8\hat{k}$

**Idea / Strategy:** Two non-zero vectors are collinear if and only if one is a scalar multiple of the other, i.e., the ratios of their $\hat{i}, \hat{j}, \hat{k}$ components are all equal.

**Solution:**
1. Compare ratios for $\hat{i} + \hat{j} + \hat{k}$ and $3\hat{i} + 3\hat{j} + 3\hat{k}$:

$$
\frac{1}{3} = \frac{1}{3} = \frac{1}{3}
$$

   Since the second vector is $3(\hat{i} + \hat{j} + \hat{k})$, they are **collinear** (like parallel vectors).

2. Compare ratios for $2\hat{i} - \hat{j} + \hat{k}$ and $-4\hat{i} + 2\hat{j} - 2\hat{k}$:

$$
\frac{2}{-4} = \frac{-1}{2} = \frac{1}{-2} = -\frac{1}{2}
$$

   Since the second vector is $-2(2\hat{i} - \hat{j} + \hat{k})$, they are **collinear** (unlike parallel vectors).

3. Compare ratios for $2\hat{i} + 4\hat{j} + 6\hat{k}$ and $3\hat{i} + 6\hat{j} + 8\hat{k}$:

$$
\frac{2}{3} = \frac{4}{6} \neq \frac{6}{8}
$$

   Because $\frac{2}{3} \neq \frac{3}{4}$, no scalar $k$ relates the two vectors. They are **non-collinear**.

### Example 11: Proving Three Points Are Collinear Using Linear Dependence

Prove that the points with position vectors $\vec{a} = \hat{i} - 2\hat{j} + 3\hat{k}$, $\vec{b} = 2\hat{i} + 3\hat{j} - 4\hat{k}$, and $\vec{c} = -7\hat{j} + 10\hat{k}$ are collinear.

**Idea / Strategy:** We can solve this either by finding non-zero scalars $\lambda, m, n$ such that $\lambda\vec{a} + m\vec{b} + n\vec{c} = \vec{0}$ and verifying $\lambda + m + n = 0$, or by directly checking if $\vec{AB}$ is a scalar multiple of $\vec{BC}$. Let's see both!

**Solution (Method 1   Linear Relation):**
1. Suppose $\lambda\vec{a} + m\vec{b} + n\vec{c} = \vec{0}$:

$$
\lambda(\hat{i} - 2\hat{j} + 3\hat{k}) + m(2\hat{i} + 3\hat{j} - 4\hat{k}) + n(-7\hat{j} + 10\hat{k}) = \vec{0}
$$

2. Group the coefficients of $\hat{i}, \hat{j}, \hat{k}$:

$$
(\lambda + 2m)\hat{i} + (-2\lambda + 3m - 7n)\hat{j} + (3\lambda - 4m + 10n)\hat{k} = \vec{0}
$$

3. Equate each component to $0$:
   - $\lambda + 2m = 0 \implies \lambda = -2m$
   - $-2\lambda + 3m - 7n = 0$
   - $3\lambda - 4m + 10n = 0$
4. Choose $m = -1$ (so $\lambda = 2$) and substitute into the second equation:

$$
-2(2) + 3(-1) - 7n = 0 \implies -7 - 7n = 0 \implies n = -1
$$

5. Verify the third equation: $3(2) - 4(-1) + 10(-1) = 6 + 4 - 10 = 0$.
6. Check the sum of scalars:

$$
\lambda + m + n = 2 + (-1) + (-1) = 0
$$

Since non-zero scalars exist with $\lambda\vec{a} + m\vec{b} + n\vec{c} = \vec{0}$ and $\lambda + m + n = 0$, the three points are **collinear**.

**Solution (Method 2   Parallel Side Vectors):**
1. Compute $\vec{AB}$ and $\vec{BC}$:

$$
\vec{AB} = \vec{b} - \vec{a} = (2\hat{i} + 3\hat{j} - 4\hat{k}) - (\hat{i} - 2\hat{j} + 3\hat{k}) = \hat{i} + 5\hat{j} - 7\hat{k}
$$

$$
\vec{BC} = \vec{c} - \vec{b} = (-7\hat{j} + 10\hat{k}) - (2\hat{i} + 3\hat{j} - 4\hat{k}) = -2\hat{i} - 10\hat{j} + 14\hat{k} = -2(\hat{i} + 5\hat{j} - 7\hat{k})
$$

2. Clearly $\vec{BC} = -2\vec{AB}$ (or $\vec{AB} = -\frac{1}{2}\vec{BC}$), so the points are **collinear**.

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Internal Section Formula | $\vec{r} = \frac{m\vec{b} + n\vec{a}}{m + n}$ | $C$ divides $AB$ internally in ratio $m : n$; $m + n \neq 0$ |
| Midpoint Formula | $\vec{r} = \frac{\vec{a} + \vec{b}}{2}$ | $m = n = 1$ |
| External Section Formula | $\vec{r} = \frac{m\vec{b} - n\vec{a}}{m - n}$ | $C$ divides $AB$ externally in ratio $m : n$; $m \neq n$ |
| Centroid of $\triangle ABC$ | $\vec{G} = \frac{\vec{a} + \vec{b} + \vec{c}}{3}$ | Divides each median in ratio $2 : 1$ |
| Euler Line Relation | $\vec{G} = \frac{\vec{O} + 2\vec{S}}{3}$ | $O$: orthocenter, $G$: centroid, $S$: circumcenter |
| Line (Point + Direction) | $\vec{r} = \vec{a} + t\vec{b}$ | Passes through $A(\vec{a})$, parallel to $\vec{b} \neq \vec{0}$, $t \in \mathbb{R}$ |
| Line (Two Points) | $\vec{r} = (1 - t)\vec{a} + t\vec{b}$ | Passes through $A(\vec{a})$ and $B(\vec{b})$, $t \in \mathbb{R}$ |
| Angle Bisectors of Two Lines | $\vec{r} = \vec{a} + t(\hat{b} + \hat{c})$, $\vec{r} = \vec{a} + s(\hat{c} - \hat{b})$ | Lines intersect at $A(\vec{a})$ along $\vec{b}, \vec{c}$; $t, s \in \mathbb{R}$ |
| Angle Bisector of Two Vectors | $\vec{c} = \lambda(\hat{a} + \hat{b})$ | Internal bisector of $\vec{a}, \vec{b}$; $\lambda > 0$ |
| Collinearity of Three Points | $x\vec{a} + y\vec{b} + z\vec{c} = \vec{0}$ | $x + y + z = 0$ with $x, y, z$ not all zero |

---

## Common Mistakes and JEE Traps

1. **Swapping $m$ and $n$ in the Section Formula:**
   - **Wrong:** Writing $\frac{m\vec{a} + n\vec{b}}{m + n}$ when $C$ divides $AB$ in the ratio $m : n$ ($AC : CB = m : n$).
   - **Right:** Cross-multiply! $m$ multiplies $\vec{b}$ (the far end) and $n$ multiplies $\vec{a}$: $\frac{m\vec{b} + n\vec{a}}{m + n}$.

2. **Forgetting to Normalize Vectors Before Bisecting Angles:**
   - **Wrong:** Taking $\vec{b} + \vec{c}$ as the angle bisector of $\vec{b}$ and $\vec{c}$ when $|\vec{b}| \neq |\vec{c}|$.
   - **Right:** Always convert to unit vectors first: $\hat{b} + \hat{c}$ (and $\hat{c} - \hat{b}$ for the external bisector).

3. **Confusing the Reference Point with the Direction Vector in $\vec{r} = \vec{a} + t\vec{b}$:**
   - **Wrong:** Thinking the line $\vec{r} = (2\hat{i} + 6\hat{j}) + \lambda(\hat{i} - 3\hat{j})$ is parallel to $2\hat{i} + 6\hat{j}$.
   - **Right:** The fixed vector outside $\lambda$ is a **point on the line**; the vector multiplied by $\lambda$ is the **direction vector**.

4. **Using $x\vec{a} + y\vec{b} + z\vec{c} = \vec{0}$ Without Checking $x + y + z = 0$:**
   - **Wrong:** Concluding three points are collinear just because $2\vec{a} + 3\vec{b} - 4\vec{c} = \vec{0}$.
   - **Right:** Here $2 + 3 - 4 = 1 \neq 0$, so the points are *not* necessarily collinear (unless $\vec{a}, \vec{b}, \vec{c}$ satisfy an additional relation). Both $x\vec{a} + y\vec{b} + z\vec{c} = \vec{0}$ **and** $x + y + z = 0$ (with not all scalars zero) are required.

---

## Quick Check (Try It Yourself)

1. Find the position vector of the point $R$ that divides the join of $P(2\hat{i} + 3\hat{j} - \hat{k})$ and $Q(-\hat{i} + \hat{j} + 2\hat{k})$ internally in the ratio $2 : 1$.

<details>
<summary>Show Answer & Explanation</summary>

Using the internal section formula $\vec{r} = \frac{m\vec{q} + n\vec{p}}{m + n}$ with $m = 2$ and $n = 1$:

$$
\vec{r} = \frac{2(-\hat{i} + \hat{j} + 2\hat{k}) + 1(2\hat{i} + 3\hat{j} - \hat{k})}{2 + 1} = \frac{(-2 + 2)\hat{i} + (2 + 3)\hat{j} + (4 - 1)\hat{k}}{3} = \frac{5\hat{j} + 3\hat{k}}{3} = \frac{5}{3}\hat{j} + \hat{k}
$$

</details>

2. In a triangle $ABC$, the orthocenter is at $(2, 1, 3)$ and the circumcenter is at $(-1, 4, 0)$. Find the coordinates of the centroid $G$.

<details>
<summary>Show Answer & Explanation</summary>

By the Euler line relation, $\vec{G} = \frac{\vec{O} + 2\vec{S}}{3}$:

$$
\vec{G} = \frac{(2\hat{i} + \hat{j} + 3\hat{k}) + 2(-\hat{i} + 4\hat{j} + 0\hat{k})}{3} = \frac{0\hat{i} + 9\hat{j} + 3\hat{k}}{3} = 3\hat{j} + \hat{k}
$$

So the centroid is $(0, 3, 1)$.

</details>

3. Find the value of $p$ so that the points $A(2\hat{i} + 3\hat{j})$, $B(p\hat{i} + 9\hat{j})$, and $C(\hat{i} - \hat{j})$ are collinear.

<details>
<summary>Show Answer & Explanation</summary>

Compute $\vec{AB}$ and $\vec{AC}$:

$$
\vec{AB} = (p - 2)\hat{i} + 6\hat{j}, \qquad \vec{AC} = -\hat{i} - 4\hat{j}
$$

For $A, B, C$ to be collinear, $\vec{AB} \parallel \vec{AC}$, so their components must be proportional:

$$
\frac{p - 2}{-1} = \frac{6}{-4} \implies p - 2 = \frac{3}{2} \implies p = \frac{7}{2}
$$

</details>

