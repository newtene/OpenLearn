# Standard Equations and Terminology of a Parabola

## Introduction

A **parabola** is the curve traced by a point moving in a plane such that its distance from a fixed point (the **focus**) is always equal to its perpendicular distance from a fixed straight line (the **directrix**). In terms of conic sections, this corresponds to an **eccentricity** of $e = 1$, where the focus does not lie on the directrix.

Think of a satellite dish or a car headlight reflector: every incoming ray parallel to the dish's central axis bounces off the parabolic surface and meets at a single point the focus. Conversely, a bulb placed at the focus sends out a clean, parallel beam of light. Mastering the standard equations and terminology of a parabola gives you the coordinate geometry toolkit to analyze these curves quickly, sketch them accurately, and solve locus and focal-distance problems on the JEE.

**Prerequisites:** Distance formula in 2D, perpendicular distance from a point $(x_1, y_1)$ to a line $Ax + By + C = 0$, and basic coordinate transformations (reflection and shifting).

---

## Derivation of the Standard Equation $y^2 = 4ax$ ($a > 0$)

To keep the equation of a parabola as simple as possible, we choose our coordinate axes smartly:
- Place the **vertex** (the turning point of the curve) at the origin $O(0, 0)$.
- Place the **focus** on the positive $x$-axis at $S(a, 0)$, where $a > 0$.
- Take the **directrix** as the vertical line $x + a = 0$ (i.e., $x = -a$), so that the origin $O(0, 0)$ is equidistant from $S(a, 0)$ and the directrix, meaning the origin lies on the parabola.

![Diagram of a parabola showing its focus F, directrix L, and equal distances from a point on the curve to F and L](assets/parabola-focus-directrix.webp)
*Figure: Geometric definition of a parabola: every point on the curve is equidistant from the focus and the directrix.*

Let $P(x, y)$ be any point on the parabola, and let $PM$ be the perpendicular dropped from $P$ onto the directrix $x + a = 0$. By the definition of a parabola ($e = 1$):

$$
\frac{PS}{PM} = 1 \implies PS = PM
$$

Using the distance formula for $PS$ and the perpendicular distance from $P(x, y)$ to $x + a = 0$ for $PM$:

$$
\sqrt{(x - a)^2 + (y - 0)^2} = |x + a|
$$

Squaring both sides:

$$
(x - a)^2 + y^2 = (x + a)^2
$$

Expanding both sides:

$$
x^2 - 2ax + a^2 + y^2 = x^2 + 2ax + a^2
$$

Canceling $x^2$ and $a^2$ from both sides gives the **standard equation of a parabola**:

$$
y^2 = 4ax \quad (a > 0)
$$

Notice that since $a > 0$ and $y^2 \ge 0$, we must have $x \ge 0$. Thus, the curve lies entirely to the right of the $y$-axis and is symmetric about the $x$-axis (replacing $y$ with $-y$ leaves the equation unchanged).

### Example 1: Finding the Length of Latus Rectum from Focus-Directrix Form (JEE Level)

Find the length of the latus rectum of the parabola $25\left[(x - 2)^2 + (y - 3)^2\right] = (3x - 4y + 7)^2$.

**Idea / Strategy:** Rewrite the equation in the form $PS^2 = PM^2$ by dividing by the squared normal length of the line $3x - 4y + 7 = 0$ (which is $3^2 + (-4)^2 = 25$) to read off the focus $S$ and directrix directly, then use the relation between latus rectum and focus-to-directrix distance.

1. Divide both sides by $25$:

$$
(x - 2)^2 + (y - 3)^2 = \left(\frac{3x - 4y + 7}{5}\right)^2
$$

2. Take the positive square root on both sides (since $5 = \sqrt{3^2 + (-4)^2}$):

$$
\sqrt{(x - 2)^2 + (y - 3)^2} = \frac{|3x - 4y + 7|}{\sqrt{3^2 + (-4)^2}}
$$

3. Comparing this with $PS = PM$, we identify:
   - **Focus:** $S(2, 3)$
   - **Directrix:** $3x - 4y + 7 = 0$

4. Check that the focus does not lie on the directrix: $3(2) - 4(3) + 7 = 6 - 12 + 7 = 1 \neq 0$, so this is indeed a non-degenerate parabola.

5. Compute the perpendicular distance $d$ from the focus $S(2, 3)$ to the directrix $3x - 4y + 7 = 0$:

$$
d = \frac{|3(2) - 4(3) + 7|}{\sqrt{3^2 + (-4)^2}} = \frac{|6 - 12 + 7|}{5} = \frac{1}{5}
$$

6. Since the length of the latus rectum equals twice the perpendicular distance from the focus to the directrix:

$$
\text{Length of Latus Rectum} = 2d = 2 \times \frac{1}{5} = \frac{2}{5}
$$

---

## Standard Parabola $y^2 = 4ax$ ($a > 0$) at a Glance and General Terminology

Every standard parabola has a set of defining lines, points, and chords. Understanding these terms geometrically makes every formula intuitive:

| Term | Geometric Meaning | For $y^2 = 4ax$ ($a > 0$) |
| :--- | :--- | :--- |
| **Axis of parabola** | Line passing through the focus and perpendicular to the directrix | $y = 0$ (the $x$-axis) |
| **Vertex** | Point of intersection of the parabola with its axis | $A(0, 0)$ |
| **Foot of directrix** | Point of intersection of the axis and the directrix | $N(-a, 0)$ |
| **Tangent at vertex** | Line through the vertex perpendicular to the axis | $x = 0$ (the $y$-axis) |
| **Double ordinate** | Any chord of the parabola perpendicular to the axis of symmetry | Vertical segment $DE$ at $x = x_0 > 0$ |
| **Focal chord** | Any chord of the parabola passing through the focus | Segment $BC$ passing through $S(a, 0)$ |
| **Latus rectum** | Double ordinate passing through the focus (a focal chord perpendicular to the axis) | Segment $L_1L_2$ along $x = a$ |
| **Ends of latus rectum** | Points where the latus rectum meets the parabola | $L_1(a, 2a)$ and $L_2(a, -2a)$ |
| **Length of latus rectum** | Distance between the ends of the latus rectum | $4a$ |
| **Semi-latus rectum** | Half of the length of the latus rectum | $2a$ |
| **Focal distance (Focal radius)** | Distance of a point $P(h, k)$ on the parabola from the focus $S$ | $PS = PM = a + h$ (with $h \ge 0$) |

### Deriving the Ends of the Latus Rectum and Focal Distance

1. **Ends of the Latus Rectum:** Since the latus rectum passes through the focus $S(a, 0)$ and is perpendicular to the axis $y = 0$, its equation is $x = a$. Substituting $x = a$ into $y^2 = 4ax$:

$$
y^2 = 4a(a) = 4a^2 \implies y = \pm 2a
$$

Thus, the ends of the latus rectum are $L_1(a, 2a)$ and $L_2(a, -2a)$, and the distance between them is $2a - (-2a) = 4a$.

2. **Focal Distance Formula:** For any point $P(h, k)$ on $y^2 = 4ax$ ($a > 0$), its focal distance $PS$ equals its perpendicular distance $PM$ to the directrix $x = -a$. Since $N(-a, 0)$ is the foot of the directrix and $Q(h, 0)$ is the foot of the perpendicular from $P$ to the $x$-axis:

$$
PS = PM = ON + OQ = a + h
$$

More generally, for any $a > 0$:
- For $y^2 = 4ax$ or $y^2 = -4ax$, the focal distance of $P(h, k)$ is $|h| + a$.
- For $x^2 = 4ay$ or $x^2 = -4ay$, the focal distance of $P(h, k)$ is $|k| + a$.
- For shifted parabolas $(y - \beta)^2 = \pm 4a(x - \alpha)$, it is $|h - \alpha| + a$; for $(x - \alpha)^2 = \pm 4a(y - \beta)$, it is $|k - \beta| + a$.

### Key Notes

1. **Focus-to-directrix distance:** The perpendicular distance from the focus $S(a, 0)$ to the directrix $x = -a$ is $2a$, which equals **half the length of the latus rectum** (the semi-latus rectum).
2. **Vertex as midpoint:** The vertex $A(0, 0)$ is the midpoint of the focus $S(a, 0)$ and the foot of the directrix $N(-a, 0)$.
3. **Minimum focal distance:** Because $|h| \ge 0$, the minimum focal distance of any point on a parabola is $a$, attained uniquely at the vertex.
   - If a given focal distance $r > a$, **two** points on the parabola have that focal distance.
   - If $r = a$, **one** point is possible (the vertex).
   - If $r < a$, **no** such point exists on the parabola.
4. **Equal parabolas:** Two parabolas are said to be **equal** (congruent) if they have the same length of latus rectum.

### Example 2: Finding Points on a Parabola for Given Focal Radii (Medium)

Find the points on the parabola $y^2 = 12x$ having focal radii (a) $4$, (b) $3$, and (c) $2$.

**Idea / Strategy:** Compare $y^2 = 12x$ with $y^2 = 4ax$ to find $a$, then use the focal distance formula $|h| + a = r$ and check whether the resulting value of $|h|$ is non-negative.

1. Compare $y^2 = 12x$ with $y^2 = 4ax$:

$$
4a = 12 \implies a = 3
$$

2. For any point $P(h, k)$ on $y^2 = 12x$, we have $h \ge 0$ and the focal distance is $|h| + a = h + 3$.

3. **Case (a): Focal radius $= 4$**

$$
|h| + 3 = 4 \implies |h| = 1 \implies h = 1 \quad (\text{since } h \ge 0)
$$

Substitute $x = 1$ into $y^2 = 12x$:

$$
y^2 = 12(1) = 12 \implies y = \pm 2\sqrt{3}
$$

So the two points are $(1, 2\sqrt{3})$ and $(1, -2\sqrt{3})$.

4. **Case (b): Focal radius $= 3$**

$$
|h| + 3 = 3 \implies h = 0
$$

Substitute $x = 0$ into $y^2 = 12x$: $y = 0$. The unique point is the vertex $(0, 0)$.

5. **Case (c): Focal radius $= 2$**

$$
|h| + 3 = 2 \implies |h| = -1
$$

Since $|h|$ cannot be negative (the minimum focal distance is $a = 3$), **no such point exists**.

### Example 3: Number of Parabolas with Given Ends of Latus Rectum (Easy   Conceptual)

How many parabolas can be drawn if the two ends of the latus rectum are given?

**Idea / Strategy:** Fix the segment $L_1L_2$ as the latus rectum. Its midpoint must be the focus $S$, its length must be $4a$, and the axis must be the perpendicular bisector of $L_1L_2$.

1. Let the given endpoints of the latus rectum be $L_1$ and $L_2$.
2. Because the latus rectum is a focal chord perpendicular to the axis, the **focus** $S$ is uniquely fixed as the midpoint of $L_1L_2$, and the **length of the latus rectum** $4a = L_1L_2$ is fixed (so $a$ is fixed).
3. The **axis** must pass through $S$ perpendicular to $L_1L_2$. Along this line, the vertex $A$ lies at distance $a$ from $S$, and there are **two** opposite directions from $S$ along the axis (one on each side of the line $L_1L_2$).
4. Each choice of vertex (equivalently, each choice of directrix parallel to $L_1L_2$ at distance $2a$ from $S$) gives a distinct parabola.

Therefore, **exactly 2 parabolas** can be drawn with a given latus rectum.

---

## The Four Standard Parabolas ($a > 0$)

By reflecting $y^2 = 4ax$ across the $y$-axis (replacing $x$ with $-x$) or interchanging $x$ and $y$ (reflecting across $y = x$), we obtain four standard parabolas with vertex at the origin $(0, 0)$ and $a > 0$:

| Parameter | $y^2 = 4ax$ | $y^2 = -4ax$ | $x^2 = 4ay$ | $x^2 = -4ay$ |
| :--- | :--- | :--- | :--- | :--- |
| **Opens** | Rightward ($x \ge 0$) | Leftward ($x \le 0$) | Upward ($y \ge 0$) | Downward ($y \le 0$) |
| **Vertex** | $(0, 0)$ | $(0, 0)$ | $(0, 0)$ | $(0, 0)$ |
| **Focus** | $(a, 0)$ | $(-a, 0)$ | $(0, a)$ | $(0, -a)$ |
| **Directrix** | $x + a = 0$ ($x = -a$) | $x - a = 0$ ($x = a$) | $y + a = 0$ ($y = -a$) | $y - a = 0$ ($y = a$) |
| **Axis** | $y = 0$ ($x$-axis) | $y = 0$ ($x$-axis) | $x = 0$ ($y$-axis) | $x = 0$ ($y$-axis) |
| **Tangent at Vertex** | $x = 0$ ($y$-axis) | $x = 0$ ($y$-axis) | $y = 0$ ($x$-axis) | $y = 0$ ($x$-axis) |
| **Equation of Latus Rectum** | $x = a$ | $x = -a$ | $y = a$ | $y = -a$ |
| **Length of Latus Rectum** | $4a$ | $4a$ | $4a$ | $4a$ |
| **Ends of Latus Rectum** | $(a, \pm 2a)$ | $(-a, \pm 2a)$ | $(\pm 2a, a)$ | $(\pm 2a, -a)$ |
| **Focal Distance of $P(h, k)$** | $|h| + a$ | $|h| + a$ | $|k| + a$ | $|k| + a$ |

### Example 4: Parameters and Graph Sketching of $y^2 = 16x$ (Easy)

Find all parameters and describe the graph of the parabola $y^2 = 16x$.

**Idea / Strategy:** Match $y^2 = 16x$ to the standard rightward-opening form $y^2 = 4ax$ ($a > 0$) to extract $a$, then compute every coordinate and line.

1. Compare $y^2 = 16x$ with $y^2 = 4ax$:

$$
4a = 16 \implies a = 4
$$

2. **Parameters:**
   - **Orientation:** Opens rightward ($x \ge 0$), symmetric about the $x$-axis.
   - **Vertex:** $(0, 0)$
   - **Focus:** $(a, 0) = (4, 0)$
   - **Directrix:** $x + 4 = 0$ (or $x = -4$)
   - **Foot of directrix:** $(-4, 0)$
   - **Axis:** $y = 0$
   - **Tangent at vertex:** $x = 0$
   - **Latus rectum equation:** $x = 4$
   - **Length of latus rectum:** $4a = 16$
   - **Ends of latus rectum:** $(4, 8)$ and $(4, -8)$

3. **Graph sketch guide:** Plot the vertex at $(0, 0)$, the focus at $(4, 0)$, and the latus rectum endpoints $(4, 8)$ and $(4, -8)$. Draw a smooth U-shaped curve opening to the right through $(4, 8)$, $(0, 0)$, and $(4, -8)$, with the vertical dashed line $x = -4$ behind the vertex.

### Example 5: Parameters and Graph Sketching of $y^2 = -x$ (Medium)

Find all parameters and describe the graph of the parabola $y^2 = -x$.

**Idea / Strategy:** Rewrite $y^2 = -x$ in the standard leftward-opening form $y^2 = -4ax$ ($a > 0$) by factoring out $-4$.

1. Rewrite $y^2 = -x$ as:

$$
y^2 = -4\left(\frac{1}{4}\right)x \implies a = \frac{1}{4}
$$

2. **Parameters:**
   - **Orientation:** Opens leftward ($x \le 0$), symmetric about the $x$-axis.
   - **Vertex:** $(0, 0)$
   - **Focus:** $(-a, 0) = \left(-\frac{1}{4}, 0\right)$
   - **Directrix:** $x - \frac{1}{4} = 0$ (or $x = \frac{1}{4}$)
   - **Foot of directrix:** $\left(\frac{1}{4}, 0\right)$
   - **Axis:** $y = 0$
   - **Tangent at vertex:** $x = 0$
   - **Latus rectum equation:** $x = -\frac{1}{4}$
   - **Length of latus rectum:** $4a = 1$
   - **Ends of latus rectum:** $\left(-\frac{1}{4}, \frac{1}{2}\right)$ and $\left(-\frac{1}{4}, -\frac{1}{2}\right)$

3. **Graph sketch guide:** Plot the vertex at $(0, 0)$, the focus at $\left(-\frac{1}{4}, 0\right)$, and the latus rectum endpoints $\left(-\frac{1}{4}, \frac{1}{2}\right)$ and $\left(-\frac{1}{4}, -\frac{1}{2}\right)$. Draw the curve opening to the left through these three points, with the vertical directrix $x = \frac{1}{4}$ to the right of the $y$-axis.

### Example 6: Parameters and Graph Sketching of $x^2 = 4y$ (Medium)

Find all parameters and describe the graph of the parabola $x^2 = 4y$.

**Idea / Strategy:** Match $x^2 = 4y$ to the standard upward-opening form $x^2 = 4ay$ ($a > 0$).

1. Rewrite $x^2 = 4y$ as:

$$
x^2 = 4(1)y \implies a = 1
$$

2. **Parameters:**
   - **Orientation:** Opens upward ($y \ge 0$), symmetric about the $y$-axis.
   - **Vertex:** $(0, 0)$
   - **Focus:** $(0, a) = (0, 1)$
   - **Directrix:** $y + 1 = 0$ (or $y = -1$)
   - **Foot of directrix:** $(0, -1)$
   - **Axis:** $x = 0$ (the $y$-axis)
   - **Tangent at vertex:** $y = 0$ (the $x$-axis)
   - **Latus rectum equation:** $y = 1$
   - **Length of latus rectum:** $4a = 4$
   - **Ends of latus rectum:** $(-2, 1)$ and $(2, 1)$

3. **Graph sketch guide:** Plot the vertex at $(0, 0)$, the focus at $(0, 1)$, and the latus rectum endpoints $(-2, 1)$ and $(2, 1)$. Draw an upward-opening U-shaped curve through $(-2, 1)$, $(0, 0)$, and $(2, 1)$, with the horizontal dashed directrix $y = -1$ below the $x$-axis.

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Standard parabola (rightward) | $y^2 = 4ax$ | $a > 0$, $x \ge 0$, focus $(a, 0)$, directrix $x = -a$ |
| Standard parabola (leftward) | $y^2 = -4ax$ | $a > 0$, $x \le 0$, focus $(-a, 0)$, directrix $x = a$ |
| Standard parabola (upward) | $x^2 = 4ay$ | $a > 0$, $y \ge 0$, focus $(0, a)$, directrix $y = -a$ |
| Standard parabola (downward) | $x^2 = -4ay$ | $a > 0$, $y \le 0$, focus $(0, -a)$, directrix $y = a$ |
| Length of latus rectum | $4a$ | $a > 0$; equals $2 \times (\text{distance from focus to directrix})$ |
| Semi-latus rectum | $2a$ | $a > 0$; equals perpendicular distance from focus to directrix |
| Focal distance of $P(h, k)$ | $|h| + a$ (for $y^2 = \pm 4ax$) or $|k| + a$ (for $x^2 = \pm 4ay$) | $a > 0$, minimum value is $a$ at vertex |
| Number of parabolas for fixed LR | $2$ | Given two distinct endpoints of the latus rectum |

---

## Common Mistakes and JEE Traps

1. **Forgetting the factor of $4$ in $4a$:**
   - **Wrong:** In $y^2 = -x$, taking $a = 1$ and writing the length of the latus rectum as $4$.
   - **Right:** Always equate the linear coefficient to $4a$: $4a = 1 \implies a = \frac{1}{4}$, so the latus rectum has length $4a = 1$.

2. **Confusing $2a$ and $4a$ when given focus and directrix:**
   - **Wrong:** Taking the perpendicular distance from focus to directrix as $a$ or $4a$.
   - **Right:** The vertex is the midpoint of the focus and foot of directrix, so focus-to-directrix distance is $2a$, and the latus rectum is $4a = 2 \times (\text{focus-to-directrix distance})$.

3. **Not normalizing the directrix equation in $PS = PM$:**
   - **Wrong:** From $25[(x-2)^2 + (y-3)^2] = (3x - 4y + 7)^2$, forgetting that $\sqrt{3^2 + (-4)^2} = 5$ and miscomputing the perpendicular distance.
   - **Right:** Always write the line distance as $\frac{|Ax_1 + By_1 + C|}{\sqrt{A^2 + B^2}}$ before computing $d$ and doubling it for the latus rectum.

---

## Quick Check (Try It Yourself)

### Question 1
Find the focus, directrix, and ends of the latus rectum of the parabola $x^2 = -12y$.

<details>
<summary>Show Answer & Explanation</summary>

Compare $x^2 = -12y$ with the downward-opening standard form $x^2 = -4ay$ ($a > 0$):

$$
4a = 12 \implies a = 3
$$

- **Focus:** $(0, -a) = (0, -3)$
- **Directrix:** $y = a \implies y = 3$ (or $y - 3 = 0$)
- **Ends of latus rectum:** $(\pm 2a, -a) = (6, -3)$ and $(-6, -3)$

</details>

### Question 2
Find the focal distance of the point $P(2, -4)$ on the parabola $y^2 = 8x$.

<details>
<summary>Show Answer & Explanation</summary>

Compare $y^2 = 8x$ with $y^2 = 4ax$:

$$
4a = 8 \implies a = 2
$$

Check that $P(2, -4)$ lies on the parabola: $(-4)^2 = 16 = 8(2)$.

Using the focal distance formula $PS = |h| + a$:

$$
PS = |2| + 2 = 4
$$

</details>

### Question 3
Find the length of the latus rectum of the parabola $169\left[(x - 1)^2 + (y + 2)^2\right] = (5x - 12y + 7)^2$.

<details>
<summary>Show Answer & Explanation</summary>

Divide both sides by $169 = 5^2 + (-12)^2$ and take the square root:

$$
\sqrt{(x - 1)^2 + (y + 2)^2} = \frac{|5x - 12y + 7|}{\sqrt{5^2 + (-12)^2}}
$$

Thus, the focus is $S(1, -2)$ and the directrix is $5x - 12y + 7 = 0$.

The perpendicular distance from $S(1, -2)$ to the directrix is:

$$
d = \frac{|5(1) - 12(-2) + 7|}{13} = \frac{|5 + 24 + 7|}{13} = \frac{36}{13}
$$

The length of the latus rectum is $2d = 2 \times \frac{36}{13} = \frac{72}{13}$.

</details>

