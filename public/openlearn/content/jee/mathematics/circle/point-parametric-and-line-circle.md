## Introduction

When you look at a circular target or a radar screen, the very first geometric questions you ask are about **relative position**: Is a given point inside the boundary, right on the edge, or outside? If a laser beam (a straight line) sweeps across the plane, does it miss the circle, graze it at a single point, or slice through it as a chord? And if you want to track a point moving smoothly around a circular path, how do you describe its coordinates using a single angle?

In JEE Mathematics, these three ideas **position of a point**, **parametric form**, and **line–circle interaction** form the core toolkit for almost every coordinate-geometry problem involving circles. Instead of solving messy simultaneous equations every time, you can answer these questions in seconds using clean algebraic signs ($S_1$), trigonometry ($\theta$), and perpendicular distance ($p$ vs $r$).

**Prerequisites:**
- Standard and general equations of a circle: $(x - h)^2 + (y - k)^2 = r^2$ and $x^2 + y^2 + 2gx + 2fy + c = 0$ with centre $(-g, -f)$ and radius $r = \sqrt{g^2 + f^2 - c}$ (where $g^2 + f^2 - c > 0$).
- Distance formula between two points and perpendicular distance from a point $(x_0, y_0)$ to a line $ax + by + d = 0$: $p = \frac{|ax_0 + by_0 + d|}{\sqrt{a^2 + b^2}}$.
- Discriminant of a quadratic equation $Ax^2 + Bx + C = 0$: $D = B^2 - 4AC$.

---

## Position of a Point with Respect to a Circle

### The $S_1$ Sign Test

In plain English, a point lies inside a circle if its distance from the centre is **less than** the radius, on the circle if its distance **equals** the radius, and outside if its distance is **greater than** the radius.

Let the circle be

$$
S \equiv x^2 + y^2 + 2gx + 2fy + c = 0
$$

with centre $C(-g, -f)$ and radius $r = \sqrt{g^2 + f^2 - c}$ (assuming $g^2 + f^2 - c > 0$). Let $A(x_1, y_1)$ be any point in the plane.

**Step-by-step derivation:**

1. Compute the square of the distance from $A(x_1, y_1)$ to the centre $C(-g, -f)$:

$$
AC^2 = (x_1 + g)^2 + (y_1 + f)^2 = x_1^2 + 2gx_1 + g^2 + y_1^2 + 2fy_1 + f^2
$$

2. Subtract $r^2 = g^2 + f^2 - c$ from $AC^2$:

$$
AC^2 - r^2 = (x_1^2 + y_1^2 + 2gx_1 + 2fy_1 + c) + (g^2 + f^2) - (g^2 + f^2 - c) = x_1^2 + y_1^2 + 2gx_1 + 2fy_1 + c
$$

3. Define $S_1 \equiv x_1^2 + y_1^2 + 2gx_1 + 2fy_1 + c$ (which is simply $S$ evaluated at $(x_1, y_1)$). Since $AC \ge 0$ and $r > 0$, comparing $AC$ with $r$ is equivalent to comparing $AC^2 - r^2 = S_1$ with $0$:

| Condition on $S_1$ | Distance Comparison | Position of Point $(x_1, y_1)$ |
| :--- | :--- | :--- |
| $S_1 < 0$ | $AC < r$ | Inside the circle |
| $S_1 = 0$ | $AC = r$ | On the circle |
| $S_1 > 0$ | $AC > r$ | Outside the circle |

**Important check:** Always ensure the coefficients of $x^2$ and $y^2$ are both $+1$ before computing $S_1$. If the circle is given as $2x^2 + 2y^2 - 4x + 6y - 1 = 0$, divide the entire equation by $2$ first; otherwise, the sign of $S_1$ is still valid only if the leading coefficient is positive!

### Greatest and Least Distance of a Point from a Circle

Suppose a point $A(x_1, y_1)$ lies **outside** a circle with centre $C$ and radius $r$. Draw the line joining $A$ and $C$; let it intersect the circle at $P$ (the nearer intersection) and $Q$ (the farther intersection).

- Since $A$, $P$, $C$, and $Q$ are collinear with $P$ between $A$ and $C$, and $C$ between $P$ and $Q$:
  - **Least distance** from $A$ to the circle is $AP = AC - CP = AC - r$.
  - **Greatest distance** from $A$ to the circle is $AQ = AC + CQ = AC + r$.

More generally, for **any** point $A$ (inside, on, or outside the circle), the greatest distance to the circumference is $AC + r$ and the smallest distance is $|AC - r|$.

### Example 1: Finding the Greatest Distance from an External Point

The point $P(10, 7)$ lies outside the circle $x^2 + y^2 - 4x - 2y - 20 = 0$. Find the greatest distance of $P$ from the circle.

**Idea / Strategy:** Find the centre $C$ and radius $r$ of the circle, compute the distance $CP$, and then use $\text{Greatest distance} = CP + r$.

1. Compare $x^2 + y^2 - 4x - 2y - 20 = 0$ with $x^2 + y^2 + 2gx + 2fy + c = 0$:

$$
2g = -4 \implies g = -2, \quad 2f = -2 \implies f = -1, \quad c = -20
$$

2. Find the centre $C$ and radius $r$:

$$
C = (-g, -f) = (2, 1)
$$

$$
r = \sqrt{g^2 + f^2 - c} = \sqrt{(-2)^2 + (-1)^2 - (-20)} = \sqrt{4 + 1 + 20} = \sqrt{25} = 5
$$

3. Compute the distance $CP$ between $C(2, 1)$ and $P(10, 7)$:

$$
CP = \sqrt{(10 - 2)^2 + (7 - 1)^2} = \sqrt{8^2 + 6^2} = \sqrt{64 + 36} = \sqrt{100} = 10
$$

4. Verify $P$ is outside ($CP = 10 > 5 = r$), and compute the greatest distance:

$$
\text{Greatest distance} = CP + r = 10 + 5 = 15
$$

### Example 2: Determining Which Region of a Divided Circle Contains a Point

Check whether the point $(1, 2)$ lies in the smaller or larger region made by the circle $x^2 + y^2 - 4x + 2y - 11 = 0$ and the line $x + y = 0$.

**Idea / Strategy:** First check using $S_1$ that $(1, 2)$ lies inside the circle. A chord divides a circle into a smaller segment and a larger segment, and the centre always lies in the larger segment (unless the line passes through the centre). So we check whether $(1, 2)$ and the centre lie on the same side of the line $x + y = 0$.

1. Let $S \equiv x^2 + y^2 - 4x + 2y - 11 = 0$. Evaluate $S_1$ at $(1, 2)$:

$$
S_1 = 1^2 + 2^2 - 4(1) + 2(2) - 11 = 1 + 4 - 4 + 4 - 11 = -6 < 0
$$

   Since $S_1 < 0$, the point $(1, 2)$ lies **inside** the circle.

2. Find the centre $C$ of the circle:

$$
2g = -4 \implies g = -2, \quad 2f = 2 \implies f = 1 \implies C = (2, -1)
$$

3. Check whether $C(2, -1)$ lies on the line $L(x, y) \equiv x + y = 0$:

$$
L(2, -1) = 2 + (-1) = 1 \neq 0
$$

   So the line does not pass through the centre; it divides the circle into a smaller region and a larger region (with $C$ in the larger region).

4. Evaluate $L(x, y) = x + y$ at $(1, 2)$:

$$
L(1, 2) = 1 + 2 = 3 > 0
$$

5. Since $L(1, 2) = 3 > 0$ and $L(2, -1) = 1 > 0$ have the **same sign**, the point $(1, 2)$ and the centre $C(2, -1)$ lie on the **same side** of the line $x + y = 0$.

   Therefore, $(1, 2)$ lies in the **larger region**.

---

## Parametric Equations of a Circle

Instead of relating $x$ and $y$ directly in one equation, we can express both $x$ and $y$ in terms of a single angle parameter $\theta$. Think of standing at the centre $(h, k)$ and pointing an arm of fixed length $r$ at an angle $\theta$ measured counterclockwise from the positive $x$-direction.

![Parametric representation of a unit circle showing points plotted by angle parameter](assets/parametric-unit-circle.webp)
*Figure: Parametric representation of a circle: each point on the circumference is determined by a parameter.*

**Step-by-step derivation:**

1. Consider the circle with centre $C(h, k)$ and radius $r > 0$:

$$
(x - h)^2 + (y - k)^2 = r^2
$$

2. Let $P(x, y)$ be any point on this circle such that the radius $CP$ makes an angle $\theta$ with the horizontal line through $C$ in the positive $x$-direction, where $-\pi < \theta \le \pi$.

3. Drop a perpendicular from $P$ to the horizontal line through $C$. In the resulting right-angled triangle with hypotenuse $r$:
   - The horizontal displacement from $C$ to $P$ is $x - h = r\cos\theta$.
   - The vertical displacement from $C$ to $P$ is $y - k = r\sin\theta$.

4. Rearranging gives the **parametric equations of the circle**:

$$
x = h + r\cos\theta, \quad y = k + r\sin\theta \quad (-\pi < \theta \le \pi)
$$

5. **Verification:** Substituting back into the Cartesian equation gives

$$
(x - h)^2 + (y - k)^2 = (r\cos\theta)^2 + (r\sin\theta)^2 = r^2(\cos^2\theta + \sin^2\theta) = r^2
$$

   For the special case where the centre is at the origin $(0, 0)$, this simplifies to $x = r\cos\theta$, $y = r\sin\theta$.

### Example 3: Writing Parametric Equations from the General Form

Find the parametric equations of the circle $x^2 + y^2 + 4x + 6y + 9 = 0$.

**Idea / Strategy:** Complete the square for $x$ and $y$ to put the circle in centre–radius form $(x - h)^2 + (y - k)^2 = r^2$, then read off $h$, $k$, and $r$.

1. Group the $x$-terms and $y$-terms:

$$
(x^2 + 4x) + (y^2 + 6y) + 9 = 0
$$

2. Complete the square by adding $4$ and $9$ to both sides (or rewriting):

$$
(x + 2)^2 - 4 + (y + 3)^2 - 9 + 9 = 0 \implies (x + 2)^2 + (y + 3)^2 = 4 = 2^2
$$

3. Identify $(h, k) = (-2, -3)$ and $r = 2$.

4. Write the parametric equations:

$$
x = -2 + 2\cos\theta, \quad y = -3 + 2\sin\theta \quad (-\pi < \theta \le \pi)
$$

### Example 4: Eliminating the Parameter to Find the Cartesian Equation

Find the equation of the curve $x + y = \cos\theta$, $x - y = \sin\theta$ in Cartesian form, where $\theta$ is the parameter.

**Idea / Strategy:** Use the fundamental trigonometric identity $\cos^2\theta + \sin^2\theta = 1$ by squaring and adding the two given equations to eliminate $\theta$.

1. Label the given equations:

$$
x + y = \cos\theta \quad \text{--- (i)}
$$

$$
x - y = \sin\theta \quad \text{--- (ii)}
$$

2. Square both equations and add them:

$$
(x + y)^2 + (x - y)^2 = \cos^2\theta + \sin^2\theta
$$

3. Simplify both sides:

$$
(x^2 + 2xy + y^2) + (x^2 - 2xy + y^2) = 1
$$

$$
2(x^2 + y^2) = 1 \implies x^2 + y^2 = \frac{1}{2}
$$

4. **Geometric interpretation:** This is a circle with centre at $(0, 0)$ and radius $\frac{1}{\sqrt{2}}$.

---

## Line and a Circle

How can a straight line $L = 0$ and a circle $S = 0$ (with centre $C$ and radius $r$) be positioned relative to each other? There are two equivalent ways to test this: the **perpendicular distance method** (works for any circle and any line) and the **discriminant method** (especially handy in slope-intercept form).

![Circle diagram illustrating a secant, tangent, chord, radius, and diameter](assets/circle-lines-en.webp)
*Figure: Key line–circle relationships: a secant cuts the circle at two points, a tangent touches at one point, and a diameter passes through the centre.*

### Method 1: Comparing Perpendicular Distance $p$ with Radius $r$

Let $p$ be the perpendicular distance from the centre $C$ of the circle to the line $L = 0$.

| Condition on $p$ | Geometric Relationship | Number of Common Points |
| :--- | :--- | :--- |
| $p > r$ | Line does not meet the circle (passes outside) | $0$ |
| $p = r$ | Line touches the circle (tangent) | $1$ |
| $p < r$ | Line cuts the circle at two distinct points (secant) | $2$ |
| $p = 0$ | Line passes through the centre (diameter) | $2$ |

### Method 2: Discriminant Condition for $y = mx + c$ and $x^2 + y^2 = a^2$

Suppose the line is $y = mx + c$ and the circle is $x^2 + y^2 = a^2$ (centre $(0, 0)$, radius $a > 0$).

**Step-by-step derivation:**

1. **Via perpendicular distance:** The distance from $(0, 0)$ to $mx - y + c = 0$ is

$$
p = \frac{|c|}{\sqrt{1 + m^2}}
$$

   Comparing $p$ with $a$ (and squaring both non-negative sides):
   - $p < a \iff \frac{c^2}{1 + m^2} < a^2 \iff c^2 < a^2(1 + m^2)$ (secant)
   - $p = a \iff c^2 = a^2(1 + m^2)$ (tangent)
   - $p > a \iff c^2 > a^2(1 + m^2)$ (outside)

2. **Via discriminant:** Substitute $y = mx + c$ into $x^2 + y^2 = a^2$:

$$
x^2 + (mx + c)^2 = a^2 \implies (1 + m^2)x^2 + 2mcx + (c^2 - a^2) = 0
$$

   Since $1 + m^2 > 0$, this is always a quadratic equation in $x$. Its discriminant $D$ is:

$$
D = (2mc)^2 - 4(1 + m^2)(c^2 - a^2) = 4\left[m^2c^2 - (c^2 - a^2 + m^2c^2 - m^2a^2)\right] = 4\left[a^2(1 + m^2) - c^2\right]
$$

   - $D > 0 \iff c^2 < a^2(1 + m^2)$: two distinct real roots $\implies$ **secant**.
   - $D = 0 \iff c^2 = a^2(1 + m^2)$: two equal real roots $\implies$ **tangent**.
   - $D < 0 \iff c^2 > a^2(1 + m^2)$: no real roots $\implies$ **passes outside**.

### Example 5: Finding the Condition for Tangency

For what value of $\lambda$ does the line $x + y = \lambda$ touch the circle $x^2 + y^2 - 2x - 2y = 0$?

**Idea / Strategy:** A line touches a circle if and only if the perpendicular distance $p$ from the centre of the circle to the line equals the radius $r$.

1. Find the centre $C$ and radius $r$ of $x^2 + y^2 - 2x - 2y = 0$:

$$
g = -1, \quad f = -1, \quad c = 0 \implies C = (1, 1)
$$

$$
r = \sqrt{(-1)^2 + (-1)^2 - 0} = \sqrt{2}
$$

2. Write the line as $x + y - \lambda = 0$ and compute the perpendicular distance $p$ from $C(1, 1)$:

$$
p = \frac{|1 + 1 - \lambda|}{\sqrt{1^2 + 1^2}} = \frac{|2 - \lambda|}{\sqrt{2}}
$$

3. Set $p = r$:

$$
\frac{|2 - \lambda|}{\sqrt{2}} = \sqrt{2} \implies |2 - \lambda| = 2
$$

4. Solve the absolute-value equation:

$$
2 - \lambda = 2 \implies \lambda = 0 \quad \text{or} \quad 2 - \lambda = -2 \implies \lambda = 4
$$

   Hence, the line touches the circle for $\lambda = 0$ or $\lambda = 4$.

### Example 6: Classifying a Line's Intersection with a Circle

Find the number of points in which the straight line $(x - 2) + (y + 3) = 0$ cuts the circle $(x - 2)^2 + (y - 3)^2 = 11$.

**Idea / Strategy:** Read the centre and radius directly from the standard form of the circle, then compare the perpendicular distance $p$ from the centre to the line against the radius $r$.

1. From $(x - 2)^2 + (y - 3)^2 = 11$, the centre is $C(2, 3)$ and the radius is $r = \sqrt{11}$.

2. Simplify the line equation:

$$
(x - 2) + (y + 3) = 0 \implies x + y + 1 = 0
$$

3. Compute the perpendicular distance $p$ from $C(2, 3)$ to $x + y + 1 = 0$:

$$
p = \frac{|2 + 3 + 1|}{\sqrt{1^2 + 1^2}} = \frac{6}{\sqrt{2}} = 3\sqrt{2} = \sqrt{18}
$$

4. Compare $p$ and $r$:

$$
p = \sqrt{18} > \sqrt{11} = r
$$

   Since $p > r$, the line passes outside the circle and cuts it at **no points** ($0$ points).

### Example 7: Parameter Range for a Secant Line (JEE Level)

Find the range of values of $m$ for which the circle $x^2 + y^2 = 4x + 8y + 5$ intersects the line $3x - 4y = m$ at two distinct points.

**Idea / Strategy:** For a line to intersect a circle at two distinct points, it must be a secant, which means $p < r$. Rewrite the circle in standard form, find $C$ and $r$, and solve the resulting absolute-value inequality.

1. Rewrite the circle in standard form by completing the square:

$$
x^2 - 4x + y^2 - 8y = 5
$$

$$
(x - 2)^2 - 4 + (y - 4)^2 - 16 = 5 \implies (x - 2)^2 + (y - 4)^2 = 25 = 5^2
$$

   So the centre is $C(2, 4)$ and the radius is $r = 5$.

2. Compute the perpendicular distance $p$ from $C(2, 4)$ to the line $3x - 4y - m = 0$:

$$
p = \frac{|3(2) - 4(4) - m|}{\sqrt{3^2 + (-4)^2}} = \frac{|6 - 16 - m|}{5} = \frac{|-10 - m|}{5} = \frac{|m + 10|}{5}
$$

3. Apply the secant condition $p < r$ (note that $p = 0$ is allowed since a diameter also intersects the circle at two distinct points):

$$
\frac{|m + 10|}{5} < 5 \implies |m + 10| < 25
$$

4. Solve the inequality:

$$
-25 < m + 10 < 25 \implies -35 < m < 15
$$

   Therefore, the line intersects the circle at two distinct points for $-35 < m < 15$.

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Position of $(x_1, y_1)$ wrt $S = 0$ | $S_1 = x_1^2 + y_1^2 + 2gx_1 + 2fy_1 + c$ | $S_1 < 0$ inside, $S_1 = 0$ on, $S_1 > 0$ outside |
| Greatest / least distance from $A$ | $\text{Max} = AC + r$, $\text{Min} = |AC - r|$ | $A$ outside: $\text{Min} = AC - r$ |
| Parametric form of circle | $x = h + r\cos\theta$, $y = k + r\sin\theta$ | Centre $(h, k)$, radius $r > 0$, $-\pi < \theta \le \pi$ |
| Line $L = 0$ and circle (radius $r$) | Compare $\perp$ distance $p$ from centre with $r$ | $p > r$ outside, $p = r$ tangent, $p < r$ secant, $p = 0$ diameter |
| Line $y = mx + c$ and $x^2 + y^2 = a^2$ | Compare $c^2$ with $a^2(1 + m^2)$ | $<$ secant, $=$ tangent, $>$ outside |

---

## Common Mistakes and JEE Traps

1. **Forgetting to normalize $x^2$ and $y^2$ coefficients before testing $S_1$:**
   - *Wrong:* Plugging $(x_1, y_1)$ directly into $-x^2 - y^2 + 4x - 2 = 0$ and concluding $S_1 > 0$ means outside.
   - *Right:* Always rewrite the circle with $+1$ as the coefficient of $x^2$ and $y^2$ (e.g., $x^2 + y^2 - 4x + 2 = 0$) before applying $S_1 <, =, > 0$.

2. **Forgetting the absolute value in $p = r$ or $p < r$:**
   - *Wrong:* Writing $\frac{2 - \lambda}{\sqrt{2}} = \sqrt{2}$ and getting only $\lambda = 0$ in Example 5.
   - *Right:* Distance is non-negative, so $\frac{|2 - \lambda|}{\sqrt{2}} = \sqrt{2}$ gives **two** tangent values: $\lambda = 0$ and $\lambda = 4$.

3. **Excluding $p = 0$ when asked for two distinct points:**
   - *Wrong:* Writing $0 < p < r$ for a secant and accidentally excluding the diameter ($p = 0$).
   - *Right:* A diameter ($p = 0$) also intersects the circle at two distinct points, so the full condition is $0 \le p < r$.

---

## Quick Check (Try It Yourself)

1. Determine the position of the point $(3, -1)$ with respect to the circle $x^2 + y^2 - 2x + 4y - 4 = 0$, and find its least and greatest distance from the circle if it lies outside.

<details>
<summary>Show Answer & Explanation</summary>

Let $S \equiv x^2 + y^2 - 2x + 4y - 4 = 0$. Evaluate $S_1$ at $(3, -1)$:

$$S_1 = 3^2 + (-1)^2 - 2(3) + 4(-1) - 4 = 9 + 1 - 6 - 4 - 4 = -4 < 0$$

Since $S_1 < 0$, the point $(3, -1)$ lies **inside** the circle (so it is not an external point).

</details>

2. Find the Cartesian equation of the circle whose parametric equations are $x = 3 + 5\cos\theta$ and $y = -4 + 5\sin\theta$ for $-\pi < \theta \le \pi$.

<details>
<summary>Show Answer & Explanation</summary>

Rearrange to isolate $\cos\theta$ and $\sin\theta$:

$$x - 3 = 5\cos\theta, \quad y + 4 = 5\sin\theta$$

Square and add both equations:

$$(x - 3)^2 + (y + 4)^2 = 25(\cos^2\theta + \sin^2\theta) = 25$$

This is a circle with centre $(3, -4)$ and radius $5$.

</details>

3. Find the values of $c$ for which the line $y = 2x + c$ is a tangent to the circle $x^2 + y^2 = 5$.

<details>
<summary>Show Answer & Explanation</summary>

Here $m = 2$ and $a^2 = 5$. Using the tangency condition $c^2 = a^2(1 + m^2)$:

$$c^2 = 5(1 + 2^2) = 5 \times 5 = 25 \implies c = \pm 5$$

</details>

