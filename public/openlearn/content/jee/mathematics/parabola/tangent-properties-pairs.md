## Introduction

Tangents to a parabola are far more than lines that merely graze a curve they encode deep geometric symmetries linking the **focus**, the **directrix**, and the **tangent at the vertex**. In JEE Main and Advanced, problems on parabolas rarely ask you to just differentiate and plug in a point. Instead, they test whether you recognize hidden geometric shortcuts: why perpendicular tangents always meet on the directrix, why the focus reflects across any tangent straight onto the directrix, or how a focal chord's tangent-triangle behaves.

Think of a parabolic mirror: every ray coming from the focus bounces off the curve parallel to the axis, and the tangent at the point of reflection acts like a flat mirror. Because of this reflection symmetry, knowing just one tangent and the focus is often enough to reconstruct the entire parabola without grinding through pages of algebra.

**Prerequisites:** Before starting this lesson, you should be comfortable with:
- The standard parabola $y^2 = 4ax$ ($a > 0$), its focus $S(a, 0)$, directrix $x + a = 0$, and tangent at the vertex $x = 0$.
- Parametric coordinates $P(at^2, 2at)$ and the parametric tangent equation $ty = x + at^2$.
- Basic coordinate geometry (midpoint formula, perpendicular slopes $m_1 m_2 = -1$, and image of a point in a line).

---

## Point of Intersection of Two Tangents

When two distinct tangents are drawn to a parabola $y^2 = 4ax$ at two points $Q(t_1)$ and $R(t_2)$, they intersect at a unique point $P(h, k)$ outside the parabola. Rather than solving two messy linear equations in every problem, you can write the coordinates of $P$ directly in terms of $t_1$ and $t_2$.

**Intuition:** The $x$-coordinate of the intersection point is $a$ times the product of the parameters (behaving like a geometric mean of the abscissas $at_1^2$ and $at_2^2$), while the $y$-coordinate is $a$ times the sum of the parameters (the arithmetic mean of the ordinates $2at_1$ and $2at_2$).

### Formula and Derivation

For the parabola $y^2 = 4ax$, let the two points of contact be $Q(at_1^2, 2at_1)$ and $R(at_2^2, 2at_2)$ with $t_1 \neq t_2$.

1. The equation of the tangent at $Q(t_1)$ is:

$$
t_1 y = x + at_1^2
$$

2. The equation of the tangent at $R(t_2)$ is:

$$
t_2 y = x + at_2^2
$$

3. Subtract the second equation from the first to eliminate $x$:

$$
(t_1 - t_2)y = a(t_1^2 - t_2^2) = a(t_1 - t_2)(t_1 + t_2)
$$

Since $t_1 \neq t_2$, we can divide both sides by $(t_1 - t_2)$:

$$
y = a(t_1 + t_2)
$$

4. Substitute $y = a(t_1 + t_2)$ back into $t_1 y = x + at_1^2$:

$$
t_1 \cdot a(t_1 + t_2) = x + at_1^2 \implies at_1^2 + at_1 t_2 = x + at_1^2 \implies x = at_1 t_2
$$

Thus, the point of intersection of the tangents at $t_1$ and $t_2$ is:

$$
P(h, k) = \left(at_1 t_2,\; a(t_1 + t_2)\right)
$$

### Example 1: Tangents Intersecting with a Constant Ordinate Ratio (Medium)

If the locus of the point of intersection of two tangents to the parabola $y^2 = 4x$ at points whose ordinates have the constant ratio $4:1$ can be expressed as $y^2 = \frac{p}{q} x$ (where $p$ and $q$ are positive integers in lowest form), find $p + q$.

**Idea / Strategy:** Express the ordinates of the two points of contact in parametric form, translate the ratio $4:1$ into a relation between $t_1$ and $t_2$, and substitute into the intersection formulas $h = at_1 t_2$ and $k = a(t_1 + t_2)$ to eliminate the parameter.

**Step 1:** Identify $a$ from the parabola $y^2 = 4x$. Comparing with $y^2 = 4ax$, we get $4a = 4 \implies a = 1$.

**Step 2:** Write the parametric points of contact as $Q(t_1^2, 2t_1)$ and $R(t_2^2, 2t_2)$, where $t_1 \neq t_2$ and $t_2 \neq 0$ (so the ratio is defined).

**Step 3:** Use the given ratio of ordinates:

$$
\frac{2t_1}{2t_2} = \frac{4}{1} \implies t_1 = 4t_2
$$

**Step 4:** Let $P(h, k)$ be the point of intersection of the tangents at $t_1$ and $t_2$:

$$
h = t_1 t_2 = (4t_2)(t_2) = 4t_2^2
$$

$$
k = t_1 + t_2 = 4t_2 + t_2 = 5t_2
$$

**Step 5:** Eliminate $t_2$ by substituting $t_2 = \frac{k}{5}$ into the expression for $h$:

$$
h = 4\left(\frac{k}{5}\right)^2 = \frac{4k^2}{25} \implies k^2 = \frac{25}{4} h
$$

**Step 6:** Replace $(h, k)$ with $(x, y)$ to get the locus (excluding $(0, 0)$ since $t_2 \neq 0$):

$$
y^2 = \frac{25}{4} x
$$

Comparing with $y^2 = \frac{p}{q} x$, we have $p = 25$ and $q = 4$ (coprime). Therefore, $p + q = 25 + 4 = 29$.

### Example 2: Locus of Intersection When the Chord Passes Through a Fixed Point (Medium)

$TP$ and $TQ$ are tangents to the parabola $y^2 = 8x$ at $P$ and $Q$ respectively. If the chord $PQ$ passes through $(-2, 3)$ and the locus of $T$ is $y = mx + c$, find $m + c$.

**Idea / Strategy:** Write $T(h, k)$ in terms of $t_1$ and $t_2$, write the equation of chord $PQ$ using $t_1$ and $t_2$, and impose the condition that $PQ$ passes through $(-2, 3)$.

**Step 1:** Comparing $y^2 = 8x$ with $y^2 = 4ax$, we get $a = 2$. Let $P(2t_1^2, 4t_1)$ and $Q(2t_2^2, 4t_2)$ with $t_1 \neq t_2$.

**Step 2:** The point of intersection $T(h, k)$ of tangents at $P$ and $Q$ satisfies:

$$
h = 2t_1 t_2 \implies t_1 t_2 = \frac{h}{2}, \qquad k = 2(t_1 + t_2) \implies t_1 + t_2 = \frac{k}{2}
$$

**Step 3:** The equation of chord $PQ$ is:

$$
y - 4t_1 = \frac{4(t_2 - t_1)}{2(t_2^2 - t_1^2)}(x - 2t_1^2) \implies y - 4t_1 = \frac{2}{t_1 + t_2}(x - 2t_1^2)
$$

Multiplying through by $(t_1 + t_2)$ and simplifying:

$$
y(t_1 + t_2) - 4t_1 t_2 = 2x \implies 2x - y(t_1 + t_2) + 4t_1 t_2 = 0
$$

**Step 4:** Since $PQ$ passes through $(-2, 3)$:

$$
2(-2) - 3(t_1 + t_2) + 4t_1 t_2 = 0 \implies -4 - 3\left(\frac{k}{2}\right) + 4\left(\frac{h}{2}\right) = 0
$$

**Step 5:** Simplify and replace $(h, k)$ with $(x, y)$:

$$
2x - \frac{3}{2}y - 4 = 0 \implies 4x - 3y - 8 = 0 \implies y = \frac{4}{3}x - \frac{8}{3}
$$

Comparing with $y = mx + c$, we have $m = \frac{4}{3}$ and $c = -\frac{8}{3}$, so $m + c = \frac{4}{3} - \frac{8}{3} = -\frac{4}{3}$.

---

## Key Geometric Properties of Tangents

The tangent to a parabola satisfies several geometric properties that hold for **any** parabola (standard or shifted/rotated). Memorizing these lets you bypass heavy coordinate algebra in JEE problems.

![Diagram showing a parabola with a tangent and normal at a point on the curve](assets/parabola-tangent-normal.webp)
*Figure: A tangent line touching a parabola at a point of contact, along with the corresponding normal.*

### Property 1: Foot of Perpendicular from Focus Lies on Tangent at Vertex

In any parabola, the foot of the perpendicular drawn from the focus onto any tangent lies on the **tangent at the vertex**.

**Proof (for $y^2 = 4ax$):**
Let the focus be $S(a, 0)$ and consider the tangent at $P(at^2, 2at)$:

$$
ty = x + at^2
$$

- If $t = 0$, the tangent is $x = 0$ (the tangent at the vertex itself), and the foot of the perpendicular from $S(a, 0)$ is $(0, 0)$, which lies on $x = 0$.
- If $t \neq 0$, the slope of the tangent is $\frac{1}{t}$, so the line through $S(a, 0)$ perpendicular to the tangent has slope $-t$:

$$
y - 0 = -t(x - a) \implies y = -tx + at
$$

Substitute $y = -tx + at$ into $ty = x + at^2$:

$$
t(-tx + at) = x + at^2 \implies -t^2 x + at^2 = x + at^2 \implies x(1 + t^2) = 0
$$

Since $1 + t^2 > 0$, we must have $x = 0$, which is the equation of the tangent at the vertex.

### Example 3: Finding the Focus from Tangent at Vertex, Axis, and a Tangent (Medium)

The lines $y + x = 0$ and $y - x = 0$ are the tangent at the vertex and the axis of a parabola respectively, and $y = 2x + 3$ is a tangent to the same parabola. If the coordinates of its focus are $(a, b)$, find $6(a + b)$.

**Idea / Strategy:** Because the foot of the perpendicular from the focus onto any tangent lies on the tangent at the vertex, the intersection of the given tangent and the tangent at the vertex gives that exact foot of the perpendicular.

**Step 1:** Find the intersection of the tangent at the vertex ($y + x = 0$) and the given tangent ($y = 2x + 3$):

$$
-x = 2x + 3 \implies 3x = -3 \implies x = -1
$$

Substituting $x = -1$ into $y = -x$ gives $y = 1$. So the foot of the perpendicular from the focus $S(a, b)$ onto $y = 2x + 3$ is $M(-1, 1)$.

**Step 2:** The line $SM$ passes through $M(-1, 1)$ and is perpendicular to $y = 2x + 3$ (which has slope $2$). Thus, the slope of $SM$ is $-\frac{1}{2}$, and its equation is:

$$
y - 1 = -\frac{1}{2}(x + 1)
$$

**Step 3:** The focus $S(a, b)$ also lies on the axis of the parabola, $y - x = 0 \implies y = x$. Solve the two equations simultaneously:

$$
x - 1 = -\frac{1}{2}(x + 1) \implies 2x - 2 = -x - 1 \implies 3x = 1 \implies x = \frac{1}{3}
$$

Since $y = x$, we get $y = \frac{1}{3}$. Thus $(a, b) = \left(\frac{1}{3}, \frac{1}{3}\right)$.

**Step 4:** Compute $6(a + b)$:

$$
6(a + b) = 6\left(\frac{1}{3} + \frac{1}{3}\right) = 6 \times \frac{2}{3} = 4
$$

### Example 4: Maximum Area of Triangle Formed by Tangent, Ordinate, and x-Axis (Medium)

A tangent is drawn to the parabola $y^2 = 4x$ at a point $P$ whose abscissa lies in the interval $[1, 2]$. If the maximum possible area of the triangle formed by the tangent at $P$, the ordinate of $P$, and the $x$-axis is $A$, evaluate $\frac{A}{4}$.

**Idea / Strategy:** Parameterize $P$ as $(t^2, 2t)$, find the $x$-intercept of the tangent, express the area of the right triangle in terms of $t^2$, and maximize over the given interval.

**Step 1:** For $y^2 = 4x$, we have $a = 1$. Let $P = (t^2, 2t)$. The foot of the ordinate of $P$ on the $x$-axis is $N(t^2, 0)$, so the height of the triangle is $PN = |2t|$.

**Step 2:** The tangent at $P(t)$ is $ty = x + t^2$. Setting $y = 0$ gives the $x$-intercept $T_0(-t^2, 0)$.

**Step 3:** The base of $\Delta T_0 P N$ along the $x$-axis is:

$$
T_0 N = t^2 - (-t^2) = 2t^2
$$

**Step 4:** Therefore, the area $\Delta$ of $\Delta T_0 P N$ is:

$$
\Delta = \frac{1}{2} (T_0 N)(PN) = \frac{1}{2} (2t^2)(2|t|) = 2|t|^3 = 2(t^2)^{3/2}
$$

**Step 5:** Since the abscissa $x = t^2 \in [1, 2]$ and $2(t^2)^{3/2}$ is strictly increasing with $t^2$, the maximum area occurs at $t^2 = 4$:

$$
A = \Delta_{\max} = 2(4)^{3/2} = 2 \times 8 = 16
$$

Thus, $\frac{A}{4} = \frac{16}{4} = 4$. *(Note: If the abscissa were restricted to $[1, 3]$, the maximum would occur at $t^2 = 2$, giving $2(2)^{3/2} = 4\sqrt{2}$.)*

---

### Property 2: Image of Focus in Any Tangent Lies on the Directrix

In any parabola, the reflection (image) of the focus in any tangent lies on the **directrix**.

![Diagram illustrating the parabola with its focus, directrix, and a point on the curve](assets/parabola-focus-directrix-svg.webp)
*Figure: Relationship between the focus, directrix, and a point on the parabola.*

**Proof (for $y^2 = 4ax$):**
Let $M(x_M, y_M)$ be the foot of the perpendicular from the focus $S(a, 0)$ onto a tangent. By Property 1, $M$ lies on the tangent at the vertex ($x = 0$), so $x_M = 0$.
If $S'(x', y')$ is the image of $S(a, 0)$ in the tangent, then $M$ is the midpoint of $SS'$:

$$
0 = \frac{a + x'}{2} \implies x' = -a
$$

Since $x' = -a$ satisfies $x + a = 0$, the image $S'$ always lies on the directrix.

### Example 5: Finding the Latus Rectum Using the Image of Focus (JEE Advanced)

Let $y = 3x - 8$ be the equation of the tangent at the point $P(7, 13)$ lying on a parabola whose focus is at $S(-1, -1)$. If the latus rectum of the parabola is $\ell$, find the value of $[\ell^2]$, where $[\cdot]$ denotes the greatest integer function.

**Idea / Strategy:** Reflect the focus $S$ across the tangent to get a point $S'$ on the directrix. Moreover, because the tangent bisects the angle between $SP$ and the perpendicular $PM$ to the directrix, $P, M, S'$ are collinear meaning the line $PS'$ is perpendicular to the directrix!

**Step 1:** Verify that $P(7, 13)$ lies on the tangent $y = 3x - 8$: $3(7) - 8 = 13$, which holds.

**Step 2:** Find the image $S'(x_1, y_1)$ of $S(-1, -1)$ in the line $3x - y - 8 = 0$:

$$
\frac{x_1 - (-1)}{3} = \frac{y_1 - (-1)}{-1} = \frac{-2(3(-1) - (-1) - 8)}{3^2 + (-1)^2} = \frac{-2(-10)}{10} = 2
$$

Solving gives:

$$
x_1 = -1 + 6 = 5, \qquad y_1 = -1 - 2 = -3
$$

So $S'(5, -3)$ lies on the directrix.

**Step 3:** Since $PS'$ is perpendicular to the directrix, compute the slope of $PS'$ using $P(7, 13)$ and $S'(5, -3)$:

$$
m_{PS'} = \frac{13 - (-3)}{7 - 5} = \frac{16}{2} = 8
$$

Hence, the slope of the directrix is $-\frac{1}{8}$.

**Step 4:** Write the equation of the directrix passing through $S'(5, -3)$:

$$
y + 3 = -\frac{1}{8}(x - 5) \implies 8y + 24 = -x + 5 \implies x + 8y + 19 = 0
$$

**Step 5:** The latus rectum $\ell$ equals twice the perpendicular distance from the focus $S(-1, -1)$ to the directrix $x + 8y + 19 = 0$:

$$
\ell = 2 \times \frac{|-1 + 8(-1) + 19|}{\sqrt{1^2 + 8^2}} = 2 \times \frac{10}{\sqrt{65}} = \frac{20}{\sqrt{65}}
$$

**Step 6:** Compute $[\ell^2]$:

$$
\ell^2 = \frac{400}{65} = \frac{80}{13} \approx 6.1538 \implies [\ell^2] = 6
$$

---

### Property 3: Tangent Segment Between Point of Contact and Directrix Subtends $90^\circ$ at Focus

The segment of any tangent between its point of contact $P$ and the point $K$ where it meets the directrix subtends a **right angle** at the focus $S$ ($\angle PSK = 90^\circ$).

**Proof (for $y^2 = 4ax$):**
Let $P(at^2, 2at)$ ($t \neq 0$) be the point of contact. The tangent $ty = x + at^2$ intersects the directrix $x = -a$ at:

$$
ty = -a + at^2 \implies y = a\left(t - \frac{1}{t}\right)
$$

So $K = \left(-a,\; a\left(t - \frac{1}{t}\right)\right)$. With focus $S(a, 0)$:
- Slope of $SP$:

$$
m_{SP} = \frac{2at - 0}{at^2 - a} = \frac{2t}{t^2 - 1} \quad (t \neq \pm 1)
$$

- Slope of $SK$:

$$
m_{SK} = \frac{a\left(t - \frac{1}{t}\right) - 0}{-a - a} = \frac{t^2 - 1}{-2t}
$$

Multiplying the slopes gives $m_{SP} \cdot m_{SK} = -1$. (When $t = \pm 1$, $SP$ is vertical $x = a$ and $K = (-a, 0)$, so $SK$ is horizontal $y = 0$, again giving $\angle PSK = 90^\circ$.)

---

### Property 4: Area of Triangle of Three Points vs. Triangle of Their Tangents

The area of the triangle formed by three points $P(t_1), Q(t_2), R(t_3)$ on a parabola is **twice** the area of the triangle formed by the tangents at those three points:

$$
\frac{\text{Area}(\Delta PQR)}{\text{Area}(\Delta ABC)} = 2
$$

**Proof (for $y^2 = 4ax$):**
1. The area of $\Delta PQR$ with vertices $(at_1^2, 2at_1)$, $(at_2^2, 2at_2)$, $(at_3^2, 2at_3)$ is:

$$
\text{Area}(\Delta PQR) = \frac{1}{2} \left| \begin{matrix} at_1^2 & 2at_1 & 1 \\ at_2^2 & 2at_2 & 1 \\ at_3^2 & 2at_3 & 1 \end{matrix} \right| = a^2 |(t_1 - t_2)(t_2 - t_3)(t_3 - t_1)|
$$

2. The vertices of $\Delta ABC$ formed by the tangents are $A(at_2 t_3, a(t_2 + t_3))$, $B(at_3 t_1, a(t_3 + t_1))$, and $C(at_1 t_2, a(t_1 + t_2))$. Its area is:

$$
\text{Area}(\Delta ABC) = \frac{1}{2} \left| \begin{matrix} at_2 t_3 & a(t_2 + t_3) & 1 \\ at_3 t_1 & a(t_3 + t_1) & 1 \\ at_1 t_2 & a(t_1 + t_2) & 1 \end{matrix} \right| = \frac{a^2}{2} |(t_1 - t_2)(t_2 - t_3)(t_3 - t_1)|
$$

Comparing the two gives $\text{Area}(\Delta PQR) = 2 \cdot \text{Area}(\Delta ABC)$.

### Example 6: Locus of Centroid of Triangle Formed by a Focal Chord and Its Tangents (JEE Advanced)

Let the locus of the centroid of the triangle formed by a focal chord and the tangents drawn at the extremities of the focal chord of the parabola $y^2 = 4x$ be a conic $S$. Find the length of the latus rectum of $S$.

**Idea / Strategy:** Use the focal chord condition $t_1 t_2 = -1$ to write the extremities $A, B$ and the tangent intersection $C$ in terms of a single parameter $t$, compute the centroid $G(x, y)$, and eliminate $t$.

**Step 1:** For $y^2 = 4x$, $a = 1$. Let the extremities of the focal chord be $A(t^2, 2t)$ and $B\left(\frac{1}{t^2}, -\frac{2}{t}\right)$ (since $t_1 t_2 = -1$ for a focal chord, setting $t_1 = t$ gives $t_2 = -\frac{1}{t}$ with $t \neq 0$).

**Step 2:** The tangents at $A$ and $B$ intersect at $C(t_1 t_2, t_1 + t_2) = \left(-1,\; t - \frac{1}{t}\right)$.

**Step 3:** Let $G(x, y)$ be the centroid of $\Delta ABC$:

$$
x = \frac{t^2 + \frac{1}{t^2} - 1}{3} \implies 3x = t^2 + \frac{1}{t^2} - 1
$$

$$
y = \frac{2t - \frac{2}{t} + \left(t - \frac{1}{t}\right)}{3} = t - \frac{1}{t}
$$

**Step 4:** Square the expression for $y$:

$$
y^2 = \left(t - \frac{1}{t}\right)^2 = t^2 + \frac{1}{t^2} - 2 \implies t^2 + \frac{1}{t^2} = y^2 + 2
$$

**Step 5:** Substitute into the $3x$ equation:

$$
3x = (y^2 + 2) - 1 = y^2 + 1 \implies y^2 = 3\left(x - \frac{1}{3}\right)
$$

This is a parabola with $4A = 3$, so the length of the latus rectum of $S$ is $3$.

---

### Property 5 & Property 6: Circles on Focal Length and Focal Chord as Diameter

1. **Circle on focal length as diameter:** In any parabola, the circle described on any focal distance $SP$ as diameter touches the **tangent at the vertex**.
   - *Proof (for $y^2 = 4ax$):* For $P(at^2, 2at)$ and $S(a, 0)$, the midpoint (center) is $C\left(\frac{a(t^2 + 1)}{2}, at\right)$, and the radius is $r = \frac{SP}{2} = \frac{a(t^2 + 1)}{2}$. The perpendicular distance from $C$ to the tangent at the vertex ($x = 0$) is $\left|\frac{a(t^2 + 1)}{2}\right| = r$, proving tangency.

2. **Circle on focal chord as diameter:** In any parabola, the circle described on any focal chord $PQ$ as diameter touches the **directrix**.
   - *Proof (for $y^2 = 4ax$):* For $P(t_1)$ and $Q(t_2)$ with $t_1 t_2 = -1$, the center is $C\left(\frac{a(t_1^2 + t_2^2)}{2}, a(t_1 + t_2)\right)$, and the radius is $r = \frac{SP + SQ}{2} = \frac{a(t_1^2 + t_2^2)}{2} + a$. The perpendicular distance from $C$ to the directrix ($x + a = 0$) is $\left|\frac{a(t_1^2 + t_2^2)}{2} + a\right| = r$, proving tangency.

### Example 7: Fixed Line Touched by Circles on Focal Chords of a Shifted Parabola (Medium)

Circles drawn with diameter as extremities of any focal chord of the parabola $y^2 - 4x - y - 4 = 0$ will always touch a fixed line. Find the equation of this line.

**Idea / Strategy:** By Property 6, the fixed line is the directrix of the parabola. Complete the square to rewrite the parabola in shifted standard form $(y - \beta)^2 = 4a(x - \alpha)$, then find its directrix.

**Step 1:** Group the $y$-terms and complete the square:

$$
y^2 - y = 4x + 4
$$

$$
y^2 - y + \frac{1}{4} = 4x + 4 + \frac{1}{4} = 4x + \frac{17}{4}
$$

$$
\left(y - \frac{1}{2}\right)^2 = 4\left(x + \frac{17}{16}\right)
$$

**Step 2:** Compare with $Y^2 = 4aX$, where $Y = y - \frac{1}{2}$, $X = x + \frac{17}{16}$, and $4a = 4 \implies a = 1$.

**Step 3:** The directrix is $X = -a$:

$$
x + \frac{17}{16} = -1 \implies x = -\frac{33}{16} \implies 16x + 33 = 0
$$

Thus, all such circles touch the fixed line $16x + 33 = 0$.

---

## Pair of Tangents ($SS_1 = T^2$) and Director Circle

From an external point $P(x_1, y_1)$ (where $S_1 > 0$), **two** distinct tangents can be drawn to the parabola. Instead of finding both slopes separately, we can write their **combined equation** in one step.

### Formula and Derivation

For the parabola $S \equiv y^2 - 4ax = 0$ and an external point $P(x_1, y_1)$:
- $S \equiv y^2 - 4ax$
- $S_1 \equiv y_1^2 - 4ax_1$
- $T \equiv yy_1 - 2a(x + x_1)$

Let $Q(x, y)$ be any point on either of the tangents drawn from $P(x_1, y_1)$. Any point on the line $PQ$ dividing it in the ratio $\lambda : 1$ has coordinates $\left(\frac{\lambda x + x_1}{\lambda + 1},\; \frac{\lambda y + y_1}{\lambda + 1}\right)$. Substituting this point into $y^2 - 4ax = 0$ gives:

$$\left(\frac{\lambda y + y_1}{\lambda + 1}\right)^2 - 4a\left(\frac{\lambda x + x_1}{\lambda + 1}\right) = 0$$

Multiplying by $(\lambda + 1)^2$ and collecting powers of $\lambda$:

$$(y^2 - 4ax)\lambda^2 + 2\left[yy_1 - 2a(x + x_1)\right]\lambda + (y_1^2 - 4ax_1) = 0$$

$$S\lambda^2 + 2T\lambda + S_1 = 0$$

For the line $PQ$ to be tangent to the parabola, it must intersect the parabola at two coincident points, so the discriminant of this quadratic in $\lambda$ must be zero:

$$(2T)^2 - 4SS_1 = 0 \implies SS_1 = T^2$$

### Director Circle (Directrix $x + a = 0$)

The **director circle** of a conic is the locus of the point of intersection of two perpendicular tangents.

For $y^2 = 4ax$, the pair of tangents from $P(x_1, y_1)$ is $SS_1 = T^2$:

$$(y^2 - 4ax)(y_1^2 - 4ax_1) = \left(yy_1 - 2a(x + x_1)\right)^2$$

The second-degree terms are:

- Coefficient of $x^2$: $-4a^2$ (coming from $(2ax)^2$ on the right)
- Coefficient of $y^2$: $(y_1^2 - 4ax_1) - y_1^2 = -4ax_1$

Two lines represented by a second-degree equation are perpendicular if and only if $\text{coeff}(x^2) + \text{coeff}(y^2) = 0$:

$$-4a^2 - 4ax_1 = 0 \implies x_1 + a = 0$$

Replacing $(x_1, y_1)$ with $(x, y)$, the director circle of $y^2 = 4ax$ is the line $x + a = 0$ which is the parabola's own **directrix**.

### Example 8: Angle Between Tangents from $(-a, 2a)$ (Easy)

Find the angle between the tangents drawn from the point $(-a, 2a)$ to the parabola $y^2 = 4ax$.

**Idea / Strategy:** Check whether the given point lies on the directrix of the parabola.

**Step 1:** The directrix of $y^2 = 4ax$ is $x = -a$.

**Step 2:** The point $(-a, 2a)$ has $x$-coordinate $-a$, so it lies directly on the directrix (the director circle).

**Step 3:** Therefore, the two tangents drawn from $(-a, 2a)$ are perpendicular, and the angle between them is $\frac{\pi}{2}$.

### Example 9: Combined Equation of Pair of Tangents (Easy)

Find the equation of the pair of tangents to the parabola $y^2 = 8x$ drawn from the point $P(-1, 3)$.

**Idea / Strategy:** Verify that $P(-1, 3)$ lies outside the parabola ($S_1 > 0$), then apply $SS_1 = T^2$.

**Step 1:** Comparing $y^2 = 8x$ with $y^2 = 4ax$, we get $a = 2$ and $S \equiv y^2 - 8x$.

**Step 2:** Evaluate $S_1$ at $(-1, 3)$:

$$S_1 = 3^2 - 8(-1) = 9 + 8 = 17 > 0$$

Since $S_1 > 0$, two real tangents can be drawn from $P$.

**Step 3:** Write $T$ at $(-1, 3)$:

$$T = y(3) - 4(x + (-1)) = 3y - 4x + 4$$

**Step 4:** Apply $SS_1 = T^2$:

$$17(y^2 - 8x) = (3y - 4x + 4)^2$$

$$17y^2 - 136x = 9y^2 + 16x^2 + 16 - 24xy - 32x + 24y$$

$$16x^2 - 24xy - 8y^2 + 104x + 24y + 16 = 0$$

Dividing by $8$:

$$2x^2 - 3xy - y^2 + 13x + 3y + 2 = 0$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
|---|---|---|
| Intersection of tangents at $t_1, t_2$ | $P = (at_1 t_2,\; a(t_1 + t_2))$ | $y^2 = 4ax$, $t_1 \neq t_2$ |
| Tangent–directrix intersection | $K = \left(-a,\; a\left(t - \frac{1}{t}\right)\right)$ | $y^2 = 4ax$, $t \neq 0$; $\angle PSK = 90^\circ$ |
| Foot of $\perp$ from focus on tangent | Lies on tangent at vertex ($x = 0$ for $y^2 = 4ax$) | Holds for any parabola |
| Image of focus in any tangent | Lies on directrix ($x + a = 0$ for $y^2 = 4ax$) | Holds for any parabola |
| Area of triangle of 3 points vs. tangents | $\text{Area}(\Delta PQR) = 2 \cdot \text{Area}(\Delta ABC)$ | $P, Q, R$ on parabola; $A, B, C$ tangent intersections |
| Circle on focal length as diameter | Touches tangent at vertex | Holds for any parabola |
| Circle on focal chord as diameter | Touches directrix | Holds for any parabola |
| Pair of tangents from $(x_1, y_1)$ | $SS_1 = T^2$ | $S_1 > 0$ (external point) |
| Director circle of $y^2 = 4ax$ | $x + a = 0$ (the directrix) | Tangents meet at $90^\circ$ |

---

## Common Mistakes and JEE Traps

1. **Confusing which circle touches which line:**
   - **Wrong:** Thinking the circle on a *focal length* $SP$ as diameter touches the directrix.
   - **Right:** Circle on **focal length** $SP$ as diameter touches the **tangent at the vertex**; circle on **focal chord** $PQ$ as diameter touches the **directrix**.

2. **Swapping the factor of 2 in the triangle area ratio:**
   - **Wrong:** Writing $\text{Area}(\Delta ABC) = 2 \cdot \text{Area}(\Delta PQR)$.
   - **Right:** The inscribed triangle $\Delta PQR$ (vertices on the parabola) has **twice** the area of the circumscribed tangent triangle $\Delta ABC$, so $\text{Area}(\Delta PQR) = 2 \cdot \text{Area}(\Delta ABC)$.

3. **Applying $SS_1 = T^2$ without checking $S_1 > 0$:**
   - **Wrong:** Using $SS_1 = T^2$ for an interior point ($S_1 < 0$) and assuming it gives real tangents.
   - **Right:** Always check $S_1 > 0$ first; if $S_1 < 0$, no real tangents can be drawn from $(x_1, y_1)$.

4. **Using $x + a = 0$ for a shifted parabola's director circle:**
   - **Wrong:** Saying the director circle of $(y - \beta)^2 = 4a(x - \alpha)$ is $x + a = 0$.
   - **Right:** The director circle is always the parabola's **own directrix** ($x - \alpha + a = 0$ here).

---

## Quick Check (Try It Yourself)

### Question 1
Two tangents to the parabola $y^2 = 4ax$ are drawn at points $P(t_1)$ and $Q(t_2)$ where $t_1 = 2$ and $t_2 = -3$. Find the coordinates of their point of intersection.

<details>
<summary>Show Answer & Explanation</summary>

Using the point of intersection formula $P = (at_1 t_2,\; a(t_1 + t_2))$:

$$x = a(2)(-3) = -6a$$

$$y = a(2 + (-3)) = -a$$

So the tangents intersect at $(-6a, -a)$.

</details>

### Question 2
A circle is drawn with a focal chord of the parabola $y^2 = 12x$ as its diameter. Find the equation of the fixed line that this circle always touches.

<details>
<summary>Show Answer & Explanation</summary>

A circle drawn on any focal chord of a parabola as diameter always touches the **directrix** of the parabola.

Comparing $y^2 = 12x$ with $y^2 = 4ax$, we get $4a = 12 \implies a = 3$.

Therefore, the directrix is:

$$x + 3 = 0$$

</details>

### Question 3
If the tangents drawn from $(h, k)$ to the parabola $y^2 = 16x$ are perpendicular to each other, what is the value of $h$?

<details>
<summary>Show Answer & Explanation</summary>

The locus of the point of intersection of perpendicular tangents to a parabola is its **directrix** (its director circle).

Comparing $y^2 = 16x$ with $y^2 = 4ax$, we get $4a = 16 \implies a = 4$.

The directrix is $x + 4 = 0$, so $h = -4$ (for any real $k$).

</details>

