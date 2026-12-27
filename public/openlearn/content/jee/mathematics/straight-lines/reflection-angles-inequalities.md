# Foot of Perpendicular, Reflection, Internal Angles, and Linear Inequalities

## Introduction

In coordinate geometry, straight lines do far more than just connect two points they act as **mirrors**, **projections**, **triangle boundaries**, and **region dividers** on the Cartesian plane. Whether you are finding the shortest path from a point to a line, reflecting a ray of light across a tilted mirror, classifying a triangle purely from the equations of its sides, or shading the feasible region of a system of constraints, the algebraic tools in this lesson turn geometric intuition into fast, exact coordinate calculations.

Think of dropping a plumb line from a point onto a straight road: the point where the plumb line meets the road is the **foot of the perpendicular**, and continuing the same distance straight through to the other side gives the **mirror image (reflection)**. Similarly, sorting the slopes of a triangle's three sides in descending order lets you read off all three **internal angles** without even finding the vertices, while testing a single point tells you which side of a line a **linear inequality** shades.

**Prerequisites:** Before starting this lesson, make sure you are comfortable with:
- Slope of a line ($m = -\frac{a}{b}$ for $ax + by + c = 0$)
- Perpendicularity condition ($m_1 m_2 = -1$)
- Midpoint formula $\left(\frac{x_1 + x_2}{2}, \frac{y_1 + y_2}{2}\right)$
- Solving two linear equations in two variables

---

## Foot of the Perpendicular from a Point to a Line

![Geometric diagram showing a perpendicular dropped from a point to a straight line](assets/foot-of-perpendicular.webp)
*Figure: Perpendicular projection from an external point onto a straight line, meeting at the foot of the perpendicular.*

### Intuition and Formula

Suppose a point $P(x_1, y_1)$ lies outside the line $L: ax + by + c = 0$. If you drop a perpendicular from $P$ onto $L$, it meets $L$ at a unique point $M(\alpha, \beta)$, called the **foot of the perpendicular**.

The coordinates $(\alpha, \beta)$ of the foot of the perpendicular from $P(x_1, y_1)$ on the line $ax + by + c = 0$ are given by:

$$
\frac{\alpha - x_1}{a} = \frac{\beta - y_1}{b} = -\frac{ax_1 + by_1 + c}{a^2 + b^2}
$$

### Step-by-Step Derivation

1. **Perpendicularity condition:** The slope of the given line $ax + by + c = 0$ is $-\frac{a}{b}$ (assuming $b \neq 0$). Since segment $PM$ is perpendicular to the line, the slope of $PM$ is $\frac{b}{a}$:

$$
\frac{\beta - y_1}{\alpha - x_1} = \frac{b}{a} \implies \frac{\alpha - x_1}{a} = \frac{\beta - y_1}{b} = \lambda
$$

2. **Express $(\alpha, \beta)$ in terms of $\lambda$:** From the ratio above, we get:

$$
\alpha = x_1 + a\lambda, \qquad \beta = y_1 + b\lambda
$$

3. **Use the fact that $M(\alpha, \beta)$ lies on the line:** Substituting $(\alpha, \beta)$ into $ax + by + c = 0$:

$$
a(x_1 + a\lambda) + b(y_1 + b\lambda) + c = 0
$$

$$
(a^2 + b^2)\lambda + (ax_1 + by_1 + c) = 0
$$

$$
\lambda = -\frac{ax_1 + by_1 + c}{a^2 + b^2}
$$

4. **Edge cases:** Notice that even if $a = 0$ (horizontal line) or $b = 0$ (vertical line), the parametric form $\alpha = x_1 + a\lambda$ and $\beta = y_1 + b\lambda$ with $\lambda = -\frac{ax_1 + by_1 + c}{a^2 + b^2}$ still holds without any division-by-zero issue, provided $a$ and $b$ are not simultaneously zero.

### Example 1: Finding the Foot of the Perpendicular (Two Methods)

Find the foot of the perpendicular drawn from $P(-3, 5)$ on the line $x - y + 2 = 0$.

**Idea / Strategy:** We can either write the equation of the perpendicular line $PM$ and intersect it with the given line (Method 1), or substitute directly into the foot-of-perpendicular formula (Method 2).

**Method 1 (Slope and Intersection):**

- The given line is $x - y + 2 = 0$, which has slope $m_1 = -\frac{1}{-1} = 1$.
- Since $PM$ is perpendicular to the given line, the slope of $PM$ is $m_2 = -1$.
- Using point-slope form through $P(-3, 5)$, the equation of $PM$ is:

$$
y - 5 = -1(x - (-3)) \implies y - 5 = -x - 3 \implies x + y - 2 = 0
$$

- Now solve $x + y - 2 = 0$ and $x - y + 2 = 0$ simultaneously. Adding the two equations gives:

$$
2x = 0 \implies x = 0
$$

- Substituting $x = 0$ into $x + y - 2 = 0$ gives $y = 2$.

Thus, the foot of the perpendicular is $M(0, 2)$.

**Method 2 (Direct Formula):**

- Identify $x_1 = -3$, $y_1 = 5$, and $a = 1$, $b = -1$, $c = 2$ from $x - y + 2 = 0$.
- Apply the formula $\frac{\alpha - x_1}{a} = \frac{\beta - y_1}{b} = -\frac{ax_1 + by_1 + c}{a^2 + b^2}$:

$$
\frac{\alpha - (-3)}{1} = \frac{\beta - 5}{-1} = -\frac{1(-3) + (-1)(5) + 2}{1^2 + (-1)^2}
$$

- Simplify the right-hand side:

$$
-\frac{-3 - 5 + 2}{1 + 1} = -\frac{-6}{2} = 3
$$

- Equate each ratio to $3$:

$$
\frac{\alpha + 3}{1} = 3 \implies \alpha = 0
$$

$$
\frac{\beta - 5}{-1} = 3 \implies \beta - 5 = -3 \implies \beta = 2
$$

Hence, the foot of the perpendicular is $M(0, 2)$.

### Example 2: Locus of the Foot of the Perpendicular from the Origin

Two points $A$ and $B$ move on the positive directions of the $x$-axis and $y$-axis respectively, such that $OA + OB = K$. Show that the locus of the foot of the perpendicular from the origin $O$ on the line $AB$ is $(x + y)(x^2 + y^2) = Kxy$.

**Idea / Strategy:** Assign $(h, k)$ to the foot of the perpendicular $M$ from $O(0, 0)$ to $AB$, express the intercepts $a = OA$ and $b = OB$ in terms of $h, k, K$ using $OM \perp AB$, and substitute into the intercept form of line $AB$.

1. Let the equation of $AB$ in intercept form be:

$$
\frac{x}{a} + \frac{y}{b} = 1
$$

where $A(a, 0)$ and $B(0, b)$ with $a > 0, b > 0$, and we are given:

$$
a + b = K
$$

2. Let $M(h, k)$ be the foot of the perpendicular from $O(0, 0)$ onto $AB$. Since $OM \perp AB$, the product of their slopes is $-1$:

$$
m_{AB} \times m_{OM} = -1 \implies \left(-\frac{b}{a}\right)\left(\frac{k}{h}\right) = -1 \implies ah = bk
$$

3. Solve $a + b = K$ and $ah = bk$ for $a$ and $b$:
   - From $ah = bk$, we have $b = \frac{ah}{k}$.
   - Substituting into $a + \frac{ah}{k} = K$ gives $a\left(\frac{h + k}{k}\right) = K$, so:

$$
a = \frac{kK}{h + k}, \qquad b = \frac{hK}{h + k}
$$

   *(Domain check: Since $a, b > 0$ and $M(h, k)$ lies in the first quadrant, $h > 0, k > 0$, so $h + k \neq 0$.)*

4. Since $M(h, k)$ lies on line $AB$, it satisfies $\frac{h}{a} + \frac{k}{b} = 1$. Substituting $a$ and $b$:

$$
\frac{h(h + k)}{kK} + \frac{k(h + k)}{hK} = 1
$$

5. Multiply both sides by $hkK$:

$$
h^2(h + k) + k^2(h + k) = Khk
$$

$$
(h + k)(h^2 + k^2) = Khk
$$

6. Replacing $(h, k)$ by $(x, y)$, the required locus is:

$$
(x + y)(x^2 + y^2) = Kxy
$$

---

## Reflection of a Point

![Reflection of a triangle across the y-axis showing mirrored coordinates](assets/reflection-y-axis-svg.webp)
*Figure: Reflection across the y-axis reverses the x-coordinate while keeping the y-coordinate unchanged.*

### Standard Reflections in Axes, Origin, and $y = x$

When a point $P(x, y)$ is reflected across standard reference lines or the origin, its coordinates transform symmetrically:

| Mirror / Reference | Image of $P(x, y)$ | Geometric Intuition |
| :--- | :--- | :--- |
| $x$-axis ($y = 0$) | $Q(x, -y)$ | Horizontal position stays fixed; vertical sign flips |
| $y$-axis ($x = 0$) | $R(-x, y)$ | Vertical position stays fixed; horizontal sign flips |
| Origin $(0, 0)$ | $S(-x, -y)$ | Midpoint of $PS$ is $(0, 0)$, so both signs flip |
| Line $y = x$ | $T(y, x)$ | $x$ and $y$ roles swap across the $45^\circ$ diagonal |

### Image in an Arbitrary Line $ax + by + c = 0$

Let $Q(h, k)$ be the mirror image (reflection) of $P(x_1, y_1)$ across the line $ax + by + c = 0$. The coordinates $(h, k)$ satisfy:

$$
\frac{h - x_1}{a} = \frac{k - y_1}{b} = -\frac{2(ax_1 + by_1 + c)}{a^2 + b^2}
$$

### Step-by-Step Derivation

1. The foot of the perpendicular $M(\alpha, \beta)$ from $P(x_1, y_1)$ onto $ax + by + c = 0$ is the **midpoint** of segment $PQ$:

$$
\alpha = \frac{x_1 + h}{2}, \qquad \beta = \frac{y_1 + k}{2}
$$

2. Rearranging gives $\alpha - x_1 = \frac{h - x_1}{2}$ and $\beta - y_1 = \frac{k - y_1}{2}$.
3. Substitute these into the foot-of-perpendicular formula $\frac{\alpha - x_1}{a} = \frac{\beta - y_1}{b} = -\frac{ax_1 + by_1 + c}{a^2 + b^2}$:

$$
\frac{h - x_1}{2a} = \frac{k - y_1}{2b} = -\frac{ax_1 + by_1 + c}{a^2 + b^2}
$$

4. Multiply throughout by $2$ to obtain the reflection formula:

$$
\frac{h - x_1}{a} = \frac{k - y_1}{b} = -\frac{2(ax_1 + by_1 + c)}{a^2 + b^2}
$$

### Example 3: Standard Reflections of a Point

Find the images of the point $P(3, -4)$ with respect to: (i) the $x$-axis, (ii) the $y$-axis, (iii) the origin, and (iv) the line $y = x$.

**Idea / Strategy:** Apply the four standard coordinate transformation rules directly to $(x, y) = (3, -4)$.

- **(i) Reflection in the $x$-axis:** $(x, -y) = (3, -(-4)) = (3, 4)$.
- **(ii) Reflection in the $y$-axis:** $(-x, y) = (-3, -4)$.
- **(iii) Reflection in the origin:** $(-x, -y) = (-3, 4)$.
- **(iv) Reflection in the line $y = x$:** $(y, x) = (-4, 3)$.

### Example 4: Image of a Point in an Arbitrary Line Mirror (Two Methods)

Find the image of the point $P(-1, 2)$ in the line mirror $2x - 3y + 4 = 0$.

**Idea / Strategy:** Either use the two geometric conditions for a mirror image the midpoint $M$ of $PQ$ lies on the mirror line, and $PQ$ is perpendicular to the mirror line (Method 1) or apply the direct image formula (Method 2).

**Method 1 (Midpoint and Perpendicular Slope):**

1. Let the image of $P(-1, 2)$ be $Q(h, k)$, and let $M$ be the midpoint of $PQ$. Then $PM = MQ$ and $PQ \perp AB$, where $AB$ is $2x - 3y + 4 = 0$.
2. The coordinates of the midpoint $M$ are:

$$
M\left(\frac{h - 1}{2}, \frac{k + 2}{2}\right)
$$

3. Since $M$ lies on $2x - 3y + 4 = 0$:

$$
2\left(\frac{h - 1}{2}\right) - 3\left(\frac{k + 2}{2}\right) + 4 = 0
$$

$$
2(h - 1) - 3(k + 2) + 8 = 0 \implies 2h - 3k = 0 \quad \text{...(i)}
$$

4. The slope of $AB$ is $\frac{2}{3}$, and the slope of $PQ$ is $\frac{k - 2}{h + 1}$. Since $PQ \perp AB$, the product of their slopes is $-1$:

$$
\left(\frac{k - 2}{h + 1}\right)\left(\frac{2}{3}\right) = -1 \implies 2(k - 2) = -3(h + 1) \implies 3h + 2k - 1 = 0 \quad \text{...(ii)}
$$

5. Solve (i) and (ii) simultaneously. From (i), $k = \frac{2h}{3}$. Substituting into (ii):

$$
3h + 2\left(\frac{2h}{3}\right) - 1 = 0 \implies \frac{13h}{3} = 1 \implies h = \frac{3}{13}
$$

$$
k = \frac{2}{3}\left(\frac{3}{13}\right) = \frac{2}{13}
$$

Thus, the image of $P(-1, 2)$ is $Q\left(\frac{3}{13}, \frac{2}{13}\right)$.

**Method 2 (Direct Formula):**

1. Identify $x_1 = -1$, $y_1 = 2$, and $a = 2$, $b = -3$, $c = 4$.
2. Apply $\frac{h - x_1}{a} = \frac{k - y_1}{b} = -\frac{2(ax_1 + by_1 + c)}{a^2 + b^2}$:

$$
\frac{h + 1}{2} = \frac{k - 2}{-3} = -\frac{2\left[2(-1) - 3(2) + 4\right]}{2^2 + (-3)^2}
$$

3. Simplify the right-hand side:

$$
-\frac{2(-2 - 6 + 4)}{4 + 9} = -\frac{2(-4)}{13} = \frac{8}{13}
$$

4. Solve for $h$ and $k$:

$$
\frac{h + 1}{2} = \frac{8}{13} \implies 13h + 13 = 16 \implies h = \frac{3}{13}
$$

$$
\frac{k - 2}{-3} = \frac{8}{13} \implies 13k - 26 = -24 \implies k = \frac{2}{13}
$$

Hence, the image is $\left(\frac{3}{13}, \frac{2}{13}\right)$.

---

## Internal Angles of a Triangle from Side Slopes

### Intuition and Formula

Usually, to find the angles between two lines, you use $\tan\theta = \left|\frac{m_1 - m_2}{1 + m_1 m_2}\right|$, which only gives the *acute* angle. How do you know whether an **internal angle** of a triangle is acute or obtuse without plotting the vertices?

If the slopes of the three sides of a triangle are arranged in strictly decreasing order $m_1 > m_2 > m_3$ (assuming no side is vertical), then the tangents of the three internal angles of the triangle are given directly (with their true signs!) by:

$$
\tan A = \frac{m_1 - m_2}{1 + m_1 m_2}, \qquad \tan B = \frac{m_2 - m_3}{1 + m_2 m_3}, \qquad \tan C = \frac{m_3 - m_1}{1 + m_1 m_3}
$$

**Why this works:**
- Let the inclinations of the three sides be $\theta_1, \theta_2, \theta_3 \in [0^\circ, 180^\circ)$ with $m_i = \tan\theta_i$.
- Sorting $m_1 > m_2 > m_3$ orders the lines cyclically by inclination around the triangle. Taking the cyclic differences $(m_1 - m_2)$, $(m_2 - m_3)$, and $(m_3 - m_1)$ in the numerators with $1 + m_i m_j$ in the denominators computes $\tan(\text{interior angle})$ in the correct orientation:
  - If $\tan(\text{angle}) > 0$, that internal angle is **acute**.
  - If $\tan(\text{angle}) < 0$, that internal angle is **obtuse**.
  - If $1 + m_i m_j = 0$, the two sides are perpendicular, so that internal angle is **$90^\circ$** (right-angled).

### Example 5: Determining the Nature of a Triangle from Its Side Equations

Find the nature of the triangle having sides along $x - y = 0$, $7x - y - 6 = 0$, and $2x - y - 6 = 0$.

**Idea / Strategy:** Extract the slope of each side, arrange the slopes in decreasing order $m_1 > m_2 > m_3$, and compute the tangents of all three internal angles to check for equal, right, or obtuse angles.

1. Find the slopes of the three lines:
   - From $7x - y - 6 = 0$: slope $= 7$
   - From $2x - y - 6 = 0$: slope $= 2$
   - From $x - y = 0$: slope $= 1$

2. Arrange the slopes in decreasing order:

$$
m_1 = 7, \qquad m_2 = 2, \qquad m_3 = 1
$$

   *(Check: No two slopes are equal, and the three lines are not concurrent, so they form a valid triangle.)*

3. Let $A, B, C$ be the internal angles of the triangle:

$$
\tan A = \frac{m_1 - m_2}{1 + m_1 m_2} = \frac{7 - 2}{1 + 7(2)} = \frac{5}{15} = \frac{1}{3}
$$

$$
\tan B = \frac{m_2 - m_3}{1 + m_2 m_3} = \frac{2 - 1}{1 + 2(1)} = \frac{1}{3}
$$

$$
\tan C = \frac{m_3 - m_1}{1 + m_3 m_1} = \frac{1 - 7}{1 + 1(7)} = \frac{-6}{8} = -\frac{3}{4}
$$

4. Since $\tan C = -\frac{3}{4} < 0$, angle $C$ is obtuse ($90^\circ < C < 180^\circ$). Also notice $\tan A = \tan B = \frac{1}{3}$, so $A = B$.

Therefore, the triangle is an **obtuse-angled** (and isosceles) triangle.

---

## Graphical Regions of Linear Inequalities

### Half-Planes and the Test-Point Method

A linear equation $ax + by + c = 0$ divides the Cartesian plane into two **half-planes**: one where $ax + by + c > 0$ and one where $ax + by + c < 0$.

![Linear inequality shading one half-plane](assets/linear-inequality-half-plane.webp)
*Figure: A boundary line splits the coordinate plane into two half-planes; testing a point identifies the shaded solution region.*

- The linear inequalities $ax + by + c > 0$ or $ax + by + c < 0$ represent the region above or below the boundary line $ax + by + c = 0$.
- **Boundary rule:** For $\ge$ or $\le$, points on the line $ax + by + c = 0$ are **included** (draw a solid line). For $>$ or $<$, points on the line are **excluded** (draw a dashed line).
- **Test-point rule:** Pick any convenient point $(x_0, y_0)$ not lying on the line most often the origin $(0, 0)$ if $c \neq 0$ and substitute it into the inequality:
  - If $(x_0, y_0)$ **satisfies** the inequality, shade the half-plane **containing** $(x_0, y_0)$.
  - If it **does not satisfy** the inequality, shade the **opposite** half-plane.

```mermaid
flowchart TD
    A["Given inequality: ax + by + c >= 0 (or <=, >, <)"] --> B["Draw boundary line ax + by + c = 0"]
    B --> C{"Strict (> or <) or Inclusive (>= or <=)?"}
    C -- "> or <" --> D["Use dashed line (exclude boundary)"]
    C -- ">= or <=" --> E["Use solid line (include boundary)"]
    D --> F["Pick a test point not on the line, e.g. (0, 0)"]
    E --> F
    F --> G{"Does test point satisfy inequality?"}
    G -- "Yes" --> H["Shade half-plane containing test point"]
    G -- "No" --> I["Shade opposite half-plane"]
```

### Example 6: System of Two Linear Inequalities

Solve the following system of linear inequalities graphically:
- $2x + y \ge 6 \quad \text{...(1)}$
- $x - y \le 2 \quad \text{...(2)}$

**Idea / Strategy:** Graph each boundary line using its intercepts, test $(0, 0)$ to identify the valid half-plane for each inequality, and take the common (double-shaded) region.

1. **For $2x + y \ge 6$:**
   - Draw the solid boundary line $2x + y = 6$, which passes through $(3, 0)$ and $(0, 6)$.
   - Test $(0, 0)$: $2(0) + 0 = 0 \not\ge 6$ (false).
   - So inequality (1) represents the shaded region **above** (not containing the origin) the line $2x + y = 6$, including the points on the line.

2. **For $x - y \le 2$:**
   - On the same set of axes, draw the solid boundary line $x - y = 2$, which passes through $(2, 0)$ and $(0, -2)$.
   - Test $(0, 0)$: $0 - 0 = 0 \le 2$ (true).
   - So inequality (2) represents the shaded region **above** (containing the origin) the line $x - y = 2$, including the points on the line.

3. **Common solution region:**
   - The two boundary lines intersect where $2x + y = 6$ and $x - y = 2$. Adding gives $3x = 8 \implies x = \frac{8}{3}$ and $y = \frac{2}{3}$.
   - The **double-shaded region** common to both half-planes (bounded below by the rays from $\left(\frac{8}{3}, \frac{2}{3}\right)$ along $2x + y = 6$ and $x - y = 2$) is the required solution region.

### Example 7: Bounded First-Quadrant System of Linear Inequalities

Solve the following system of inequalities graphically:
- $x + 2y \le 8 \quad \text{...(1)}$
- $2x + y \le 8 \quad \text{...(2)}$
- $x \ge 0 \quad \text{...(3)}$
- $y \ge 0 \quad \text{...(4)}$

**Idea / Strategy:** Restrict to the first quadrant using $x \ge 0$ and $y \ge 0$, draw both boundary lines using their intercepts, and find the region below both lines.

1. **Non-negativity constraints ($x \ge 0, y \ge 0$):**
   - Inequalities (3) and (4) restrict the solution to the **first quadrant** (including the positive $x$- and $y$-axes and the origin).

2. **For $x + 2y \le 8$:**
   - Draw the solid line $x + 2y = 8$ passing through $(8, 0)$ and $(0, 4)$.
   - Test $(0, 0)$: $0 + 2(0) = 0 \le 8$ (true), so this represents the region **below** the line $x + 2y = 8$, including points on the line.

3. **For $2x + y \le 8$:**
   - Draw the solid line $2x + y = 8$ passing through $(4, 0)$ and $(0, 8)$.
   - Test $(0, 0)$: $2(0) + 0 = 0 \le 8$ (true), so this represents the region **below** the line $2x + y = 8$, including points on the line.

4. **Common solution region:**
   - The two lines intersect where $x + 2y = 8$ and $2x + y = 8$, giving $x = \frac{8}{3}, y = \frac{8}{3}$.
   - Every point in the shaded quadrilateral in the first quadrant with corner points $(0, 0)$, $(4, 0)$, $\left(\frac{8}{3}, \frac{8}{3}\right)$, and $(0, 4)$ including its boundary edges, is a solution of the given system.

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Foot of perpendicular $(\alpha, \beta)$ from $(x_1, y_1)$ on $ax + by + c = 0$ | $\frac{\alpha - x_1}{a} = \frac{\beta - y_1}{b} = -\frac{ax_1 + by_1 + c}{a^2 + b^2}$ | $a, b$ not both $0$ |
| Reflection of $(x, y)$ in $x$-axis | $(x, -y)$ | Any point $(x, y) \in \mathbb{R}^2$ |
| Reflection of $(x, y)$ in $y$-axis | $(-x, y)$ | Any point $(x, y) \in \mathbb{R}^2$ |
| Reflection of $(x, y)$ in origin | $(-x, -y)$ | Any point $(x, y) \in \mathbb{R}^2$ |
| Reflection of $(x, y)$ in line $y = x$ | $(y, x)$ | Any point $(x, y) \in \mathbb{R}^2$ |
| Image $(h, k)$ of $(x_1, y_1)$ in $ax + by + c = 0$ | $\frac{h - x_1}{a} = \frac{k - y_1}{b} = -\frac{2(ax_1 + by_1 + c)}{a^2 + b^2}$ | $a, b$ not both $0$ |
| Internal angles of triangle with slopes $m_1 > m_2 > m_3$ | $\frac{m_1 - m_2}{1 + m_1 m_2},\; \frac{m_2 - m_3}{1 + m_2 m_3},\; \frac{m_3 - m_1}{1 + m_1 m_3}$ | No vertical side; non-concurrent lines |
| Half-plane of $ax + by + c > 0$ or $< 0$ | Test a point $(x_0, y_0)$ not on $ax + by + c = 0$ | Include boundary for $\ge, \le$; exclude for $>, <$ |

---

## Common Mistakes and JEE Traps

1. **Forgetting the factor of $2$ (or using $2$ for the foot of the perpendicular):**
   - **Wrong:** Using $-\frac{2(ax_1 + by_1 + c)}{a^2 + b^2}$ for the foot of the perpendicular, or $-\frac{ax_1 + by_1 + c}{a^2 + b^2}$ for the reflection.
   - **Right:** The **foot** is halfway to the **image**, so the foot uses $-1\times$ and the image uses $-2\times$ the ratio $\frac{ax_1 + by_1 + c}{a^2 + b^2}$.

2. **Missing the minus sign or failing to move $c$ to the LHS:**
   - **Wrong:** Applying the formula to $2x - 3y = 4$ with $c = +4$.
   - **Right:** Always rewrite the line in standard form $ax + by + c = 0$ first ($2x - 3y - 4 = 0$, so $c = -4$), and keep the minus sign in front of the fraction.

3. **Not sorting slopes in descending order for internal angles:**
   - **Wrong:** Plugging $m_1, m_2, m_3$ into $\frac{m_1 - m_2}{1 + m_1 m_2}, \frac{m_2 - m_3}{1 + m_2 m_3}, \frac{m_3 - m_1}{1 + m_1 m_3}$ in arbitrary order.
   - **Right:** You must sort the slopes strictly as $m_1 > m_2 > m_3$ first; otherwise, the signs of $\tan A, \tan B, \tan C$ will flip and misclassify acute vs. obtuse angles.

4. **Assuming "$>$" always means "above the line" in linear inequalities:**
   - **Wrong:** Shading above $x - y > 2$ without checking the sign of $y$'s coefficient.
   - **Right:** Since the coefficient of $y$ is negative ($-1$), $x - y > 2 \iff y < x - 2$, which is **below** the line. Always use a test point like $(0, 0)$ instead of guessing "above" or "below" from the inequality symbol alone.

---

## Quick Check (Try It Yourself)

**Question 1:** Find the foot of the perpendicular from the point $(2, 3)$ to the line $3x + 4y - 6 = 0$.

<details>
<summary>Show Answer & Explanation</summary>

Using the foot-of-perpendicular formula with $(x_1, y_1) = (2, 3)$ and $a = 3, b = 4, c = -6$:

$$\frac{\alpha - 2}{3} = \frac{\beta - 3}{4} = -\frac{3(2) + 4(3) - 6}{3^2 + 4^2} = -\frac{6 + 12 - 6}{25} = -\frac{12}{25}$$

Solving for $\alpha$ and $\beta$:

$$\alpha = 2 - \frac{36}{25} = \frac{14}{25}, \qquad \beta = 3 - \frac{48}{25} = \frac{27}{25}$$

The foot of the perpendicular is $\left(\frac{14}{25}, \frac{27}{25}\right)$.

</details>

**Question 2:** Find the image of the point $(1, -2)$ in the line mirror $x + y - 3 = 0$.

<details>
<summary>Show Answer & Explanation</summary>

Using the reflection formula with $(x_1, y_1) = (1, -2)$ and $a = 1, b = 1, c = -3$:

$$\frac{h - 1}{1} = \frac{k - (-2)}{1} = -\frac{2(1 + (-2) - 3)}{1^2 + 1^2} = -\frac{2(-4)}{2} = 4$$

Solving for $h$ and $k$:

$$h - 1 = 4 \implies h = 5, \qquad k + 2 = 4 \implies k = 2$$

The image is $(5, 2)$.

</details>

**Question 3:** A triangle has sides with slopes $3$, $1$, and $-2$. Determine whether the triangle is acute-angled, right-angled, or obtuse-angled.

<details>
<summary>Show Answer & Explanation</summary>

Order the slopes in decreasing order: $m_1 = 3 > m_2 = 1 > m_3 = -2$.

Compute the tangents of the three internal angles:

$$\tan A = \frac{3 - 1}{1 + 3(1)} = \frac{2}{4} = \frac{1}{2} > 0$$

$$\tan B = \frac{1 - (-2)}{1 + 1(-2)} = \frac{3}{-1} = -3 < 0$$

$$\tan C = \frac{-2 - 3}{1 + (-2)(3)} = \frac{-5}{-5} = 1 > 0$$

Since $\tan B = -3 < 0$, angle $B$ is obtuse, so the triangle is **obtuse-angled**.

</details>

