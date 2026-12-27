# Tangents, Normals, Director Circle, and Length of Tangent

## Introduction

A **tangent** is a line that just grazes a circle at a single point, while a **normal** is the line perpendicular to the tangent at that exact point of contact. In JEE Coordinate Geometry, tangents and normals are among the highest-yield topics because a single geometric insight that a tangent is always perpendicular to the radius at the point of contact turns messy algebra into clean one-line distance conditions.

Think of spinning a stone tied to a string in a circle: the string itself lies along the **normal** (pointing straight toward the centre), and the instant you let go, the stone flies off along the **tangent**. Extending this idea, we also study two powerful geometric tools: the **director circle** (where perpendicular tangents meet) and the **length of a tangent** from an external point.

**Prerequisites:**
- Standard and general equations of a circle: $x^2 + y^2 = a^2$ and $x^2 + y^2 + 2gx + 2fy + c = 0$, with centre $(-g, -f)$ and radius $r = \sqrt{g^2 + f^2 - c}$.
- Condition for a line $y = mx + c$ or $ax + by + c = 0$ to touch a circle: perpendicular distance from the centre equals the radius ($p = r$).
- Basic trigonometric identities for $\cos(\alpha \pm \beta)$ and $\sin(\alpha \pm \beta)$.

---

## Tangents to a Circle

A line $L = 0$ is a tangent to a circle $S = 0$ if and only if the perpendicular distance $p$ from the centre of the circle to the line equals the radius $r$ of the circle ($p = r$). Depending on what information is given in a problem the slope of the line, the point of contact, or the parametric angle we use three standard forms of the tangent equation.

![Circle with center O and a radius perpendicular to a tangent line at the point of contact A](content/jee/mathematics/application-of-derivatives-aod/assets/tangent-to-circle.webp)
*Figure: A tangent line is always perpendicular to the radius drawn to the point of contact.*

### 1. Slope Form of a Tangent

When you know the **slope $m$** of a tangent to the circle $x^2 + y^2 = a^2$, you can write its equation directly without finding the point of contact first.

**Formula:**
The line $y = mx + c$ is a tangent to the circle $x^2 + y^2 = a^2$ if and only if

$$
c^2 = a^2(1 + m^2)
$$

Hence, the equation of the tangent in slope form is

$$
y = mx \pm a\sqrt{1 + m^2}
$$

and the point of contact is

$$
\left(-\frac{a^2 m}{c},\; \frac{a^2}{c}\right)
$$

**Step-by-Step Derivation:**
1. The circle $x^2 + y^2 = a^2$ has centre $(0, 0)$ and radius $a$.
2. Rewrite the line $y = mx + c$ as $mx - y + c = 0$.
3. For tangency, the perpendicular distance $p$ from $(0, 0)$ to the line must equal $a$:

$$
p = \frac{|m(0) - 0 + c|}{\sqrt{m^2 + (-1)^2}} = \frac{|c|}{\sqrt{1 + m^2}} = a
$$

4. Squaring both sides gives $c^2 = a^2(1 + m^2)$, or $c = \pm a\sqrt{1 + m^2}$.
5. Substituting back into $y = mx + c$ yields $y = mx \pm a\sqrt{1 + m^2}$.
6. To find the point of contact $(x_1, y_1)$, compare $mx - y + c = 0$ with the point-form tangent $x x_1 + y y_1 - a^2 = 0$:

$$
\frac{x_1}{m} = \frac{y_1}{-1} = \frac{-a^2}{c} \implies x_1 = -\frac{a^2 m}{c}, \quad y_1 = \frac{a^2}{c}
$$

### Example 1: Tangents Perpendicular to a Given Line

Find the equations of the tangents to the circle $x^2 + y^2 - 4x + 2y = 0$ which are perpendicular to the line $x + 2y + 4 = 0$.

**Idea / Strategy:** Any line perpendicular to $x + 2y + 4 = 0$ has the form $2x - y + k = 0$. Use the tangency condition $p = r$ from the circle's centre to find $k$.

**Solution:**
1. Identify the centre and radius of the circle $x^2 + y^2 - 4x + 2y = 0$:
   Comparing with $x^2 + y^2 + 2gx + 2fy + c = 0$, we have $g = -2$, $f = 1$, $c = 0$.

$$
\text{Centre } C = (-g, -f) = (2, -1)
$$

$$
\text{Radius } r = \sqrt{g^2 + f^2 - c} = \sqrt{(-2)^2 + 1^2 - 0} = \sqrt{5}
$$

2. Write the equation of any line perpendicular to $x + 2y + 4 = 0$:

$$
2x - y + k = 0
$$

3. Apply the tangency condition (perpendicular distance from $C(2, -1)$ to $2x - y + k = 0$ equals $r = \sqrt{5}$):

$$
\frac{|2(2) - (-1) + k|}{\sqrt{2^2 + (-1)^2}} = \sqrt{5}
$$

$$
\frac{|5 + k|}{\sqrt{5}} = \sqrt{5} \implies |5 + k| = 5
$$

4. Solve for $k$:

$$
5 + k = 5 \implies k = 0 \quad \text{or} \quad 5 + k = -5 \implies k = -10
$$

5. Therefore, the equations of the required tangents are **$2x - y = 0$** and **$2x - y - 10 = 0$**.

### Example 2: Common Tangent Using Slope Form (JEE Level)

If $a > 2b > 0$, find the positive value of $m$ for which $y = mx - b\sqrt{1 + m^2}$ is a common tangent to the circles $x^2 + y^2 = b^2$ and $(x - a)^2 + y^2 = b^2$.

**Idea / Strategy:** The given line is already in slope form for the first circle $x^2 + y^2 = b^2$, so it automatically touches it for any $m$. Enforce that its perpendicular distance from the centre $(a, 0)$ of the second circle equals $b$.

**Solution:**
1. Rewrite the tangent line in general form:

$$
mx - y - b\sqrt{1 + m^2} = 0
$$

2. For the first circle $S_1: x^2 + y^2 = b^2$, centre is $(0, 0)$ and radius is $b$. The distance from $(0, 0)$ is $\frac{|-b\sqrt{1 + m^2}|}{\sqrt{m^2 + 1}} = b$, which holds for all $m \in \mathbb{R}$.
3. For the second circle $S_2: (x - a)^2 + y^2 = b^2$, centre is $(a, 0)$ and radius is $b$. Setting perpendicular distance from $(a, 0)$ equal to $b$:

$$
\frac{|m(a) - 0 - b\sqrt{1 + m^2}|}{\sqrt{m^2 + 1}} = b
$$

$$
|ma - b\sqrt{1 + m^2}| = b\sqrt{1 + m^2}
$$

4. Consider the two cases for the absolute value:
   - **Case 1:** $ma - b\sqrt{1 + m^2} = b\sqrt{1 + m^2} \implies ma = 2b\sqrt{1 + m^2}$.
     Squaring both sides:

$$
m^2 a^2 = 4b^2(1 + m^2) \implies m^2(a^2 - 4b^2) = 4b^2
$$

Since $a > 2b > 0$, we have $a^2 - 4b^2 > 0$. Taking the positive root (as $m > 0$ is required):

$$
m = \frac{2b}{\sqrt{a^2 - 4b^2}}
$$

   - **Case 2:** $ma - b\sqrt{1 + m^2} = -b\sqrt{1 + m^2} \implies ma = 0 \implies m = 0$ (since $a > 0$), which is not positive.

5. Hence, the required positive value is **$m = \frac{2b}{\sqrt{a^2 - 4b^2}}$**.

---

### 2. Point Form of a Tangent (and the General $T = 0$ Rule)

When the **point of contact $(x_1, y_1)$** on the circle is known, we obtain the tangent immediately using the algebraic substitution rule $T = 0$.

**Formulas:**
1. For the standard circle $x^2 + y^2 = a^2$ at $(x_1, y_1)$:

$$
xx_1 + yy_1 = a^2
$$

2. For the general circle $x^2 + y^2 + 2gx + 2fy + c = 0$ at $(x_1, y_1)$:

$$
xx_1 + yy_1 + g(x + x_1) + f(y + y_1) + c = 0
$$

**General $T = 0$ Substitution Rule (for any second-degree curve):**
To write the equation of the tangent to any second-degree curve at a point $(x_1, y_1)$ lying on it, make the following replacements:

| Original Term | Replacement in $T = 0$ |
| :--- | :--- |
| $x^2$ | $xx_1$ |
| $y^2$ | $yy_1$ |
| $x$ | $\frac{x + x_1}{2}$ |
| $y$ | $\frac{y + y_1}{2}$ |
| $xy$ | $\frac{x_1 y + xy_1}{2}$ |
| $c$ (constant) | $c$ (unchanged) |

### Example 3: Tangent at a Given Point on a Circle

Find the equation of the tangent to the circle $x^2 + y^2 - 2x - 2y - 11 = 0$ at the point $(3, 4)$.

**Idea / Strategy:** First verify that $(3, 4)$ lies on the circle, then apply the $T = 0$ substitution rule directly.

**Solution:**
1. Check if $(3, 4)$ lies on the circle:

$$
S_1 = 3^2 + 4^2 - 2(3) - 2(4) - 11 = 9 + 16 - 6 - 8 - 11 = 0
$$

Since $S_1 = 0$, the point $(3, 4)$ lies on the circle.
2. Apply the $T = 0$ substitution at $(x_1, y_1) = (3, 4)$:

$$
x(3) + y(4) - 2\left(\frac{x + 3}{2}\right) - 2\left(\frac{y + 4}{2}\right) - 11 = 0
$$

3. Simplify the linear equation:

$$
3x + 4y - (x + 3) - (y + 4) - 11 = 0
$$

$$
2x + 3y - 18 = 0
$$

4. Thus, the equation of the tangent is **$2x + 3y - 18 = 0$**.

---

### 3. Parametric Form of a Tangent and Intersection of Two Tangents

Any point on the circle $x^2 + y^2 = a^2$ can be represented parametrically as $P(\alpha) \equiv (a\cos\alpha, a\sin\alpha)$.

**Parametric Tangent Formula:**
The equation of the tangent to $x^2 + y^2 = a^2$ at $P(a\cos\alpha, a\sin\alpha)$ is

$$
x\cos\alpha + y\sin\alpha = a
$$

**Step-by-Step Derivation:**
Substitute $x_1 = a\cos\alpha$ and $y_1 = a\sin\alpha$ into the point form $xx_1 + yy_1 = a^2$:

$$
x(a\cos\alpha) + y(a\sin\alpha) = a^2
$$

Dividing both sides by $a$ ($a > 0$) gives $x\cos\alpha + y\sin\alpha = a$.

**Intersection of Tangents at $P(\alpha)$ and $Q(\beta)$:**
If tangents are drawn at two points $P(\alpha)$ and $Q(\beta)$ on $x^2 + y^2 = a^2$ (with $\cos\frac{\alpha - \beta}{2} \ne 0$, i.e., the points are not diametrically opposite), their point of intersection is

$$
\left(\frac{a\cos\left(\frac{\alpha + \beta}{2}\right)}{\cos\left(\frac{\alpha - \beta}{2}\right)},\; \frac{a\sin\left(\frac{\alpha + \beta}{2}\right)}{\cos\left(\frac{\alpha - \beta}{2}\right)}\right)
$$

**Step-by-Step Derivation:**
1. The two tangents are:

$$
x\cos\alpha + y\sin\alpha = a \quad \text{and} \quad x\cos\beta + y\sin\beta = a
$$

2. Subtracting the second equation from the first:

$$
x(\cos\alpha - \cos\beta) + y(\sin\alpha - \sin\beta) = 0
$$

Using sum-to-product identities:

$$
x\left(-2\sin\frac{\alpha+\beta}{2}\sin\frac{\alpha-\beta}{2}\right) + y\left(2\cos\frac{\alpha+\beta}{2}\sin\frac{\alpha-\beta}{2}\right) = 0
$$

3. For distinct non-parallel tangents, $\sin\frac{\alpha - \beta}{2} \ne 0$, so we can divide by $2\sin\frac{\alpha-\beta}{2}$:

$$
-x\sin\frac{\alpha+\beta}{2} + y\cos\frac{\alpha+\beta}{2} = 0 \implies \frac{x}{\cos\frac{\alpha+\beta}{2}} = \frac{y}{\sin\frac{\alpha+\beta}{2}} = k
$$

4. Substitute $x = k\cos\frac{\alpha+\beta}{2}$ and $y = k\sin\frac{\alpha+\beta}{2}$ into $x\cos\alpha + y\sin\alpha = a$:

$$
k\left(\cos\alpha\cos\frac{\alpha+\beta}{2} + \sin\alpha\sin\frac{\alpha+\beta}{2}\right) = a
$$

$$
k\cos\left(\alpha - \frac{\alpha+\beta}{2}\right) = a \implies k\cos\left(\frac{\alpha-\beta}{2}\right) = a \implies k = \frac{a}{\cos\left(\frac{\alpha-\beta}{2}\right)}
$$

5. Substituting $k$ back gives the coordinates $\left(\frac{a\cos\frac{\alpha+\beta}{2}}{\cos\frac{\alpha-\beta}{2}},\; \frac{a\sin\frac{\alpha+\beta}{2}}{\cos\frac{\alpha-\beta}{2}}\right)$.

### Example 4: Locus Using Parametric Tangents

Tangents are drawn to the circle $x^2 + y^2 = a^2$ at two points $P(\alpha)$ and $Q(\beta)$ such that they intersect at a right angle. Verify using the parametric intersection formula that their intersection point lies on $x^2 + y^2 = 2a^2$.

**Idea / Strategy:** When tangents at $P(\alpha)$ and $Q(\beta)$ are perpendicular, the central angle between the radii $OP$ and $OQ$ is $\frac{\pi}{2}$, so $|\alpha - \beta| = \frac{\pi}{2}$. Substitute this into the parametric intersection formula.

**Solution:**
1. The point of intersection $T(h, k)$ of tangents at $P(\alpha)$ and $Q(\beta)$ is:

$$
h = \frac{a\cos\left(\frac{\alpha+\beta}{2}\right)}{\cos\left(\frac{\alpha-\beta}{2}\right)}, \quad k = \frac{a\sin\left(\frac{\alpha+\beta}{2}\right)}{\cos\left(\frac{\alpha-\beta}{2}\right)}
$$

2. Square and add $h$ and $k$:

$$
h^2 + k^2 = \frac{a^2\left(\cos^2\frac{\alpha+\beta}{2} + \sin^2\frac{\alpha+\beta}{2}\right)}{\cos^2\left(\frac{\alpha-\beta}{2}\right)} = \frac{a^2}{\cos^2\left(\frac{\alpha-\beta}{2}\right)}
$$

3. Since the tangents are perpendicular, $|\alpha - \beta| = \frac{\pi}{2}$, so $\frac{|\alpha - \beta|}{2} = \frac{\pi}{4}$ and $\cos\frac{\pi}{4} = \frac{1}{\sqrt{2}}$.
4. Therefore:

$$
h^2 + k^2 = \frac{a^2}{\left(\frac{1}{\sqrt{2}}\right)^2} = 2a^2
$$

Thus, the intersection point satisfies **$x^2 + y^2 = 2a^2$**.

---

## Normal to a Circle

A **normal** at any point $P(x_1, y_1)$ on a circle is the line passing through $P$ and perpendicular to the tangent at $P$. Since the tangent is perpendicular to the radius at the point of contact, the normal to a circle **always passes through the centre** of the circle.

**Formula:**
For the general circle $x^2 + y^2 + 2gx + 2fy + c = 0$, the equation of the normal at $(x_1, y_1)$ is

$$
y - y_1 = \frac{y_1 + f}{x_1 + g}(x - x_1)
$$

*(Valid for $x_1 + g \ne 0$; if $x_1 + g = 0$, the normal is the vertical line $x = -g$.)*

**Step-by-Step Derivation:**
1. The centre of the circle $x^2 + y^2 + 2gx + 2fy + c = 0$ is $C(-g, -f)$.
2. Since the normal at $P(x_1, y_1)$ passes through both $P(x_1, y_1)$ and $C(-g, -f)$, its slope is:

$$
m_{\text{normal}} = \frac{y_1 - (-f)}{x_1 - (-g)} = \frac{y_1 + f}{x_1 + g}
$$

3. Using the point-slope form of a line passing through $(x_1, y_1)$:

$$
y - y_1 = \frac{y_1 + f}{x_1 + g}(x - x_1)
$$

For the standard circle $x^2 + y^2 = a^2$ (where $g = 0, f = 0$), this simplifies to $\frac{x}{x_1} = \frac{y}{y_1}$ or $x y_1 - y x_1 = 0$.

### Example 5: Line Acting as Both a Tangent and a Normal (JEE Level)

If the straight line $ax + by = 2$ (where $a, b \ne 0$) touches the circle $x^2 + y^2 - 2x = 3$ and is normal to the circle $x^2 + y^2 - 4y = 6$, find the values of $a$ and $b$.

**Idea / Strategy:** A normal to a circle always passes through its centre plug the second circle's centre into $ax + by = 2$ to get $b$ immediately. Then use $p = r$ on the first circle to solve for $a$.

**Solution:**
1. Find the centre and radius of both circles:
   - First circle $S_1: x^2 + y^2 - 2x - 3 = 0 \implies \text{Centre } C_1 = (1, 0)$, $\text{Radius } r_1 = \sqrt{1^2 + 0^2 - (-3)} = 2$.
   - Second circle $S_2: x^2 + y^2 - 4y - 6 = 0 \implies \text{Centre } C_2 = (0, 2)$, $\text{Radius } r_2 = \sqrt{0^2 + 2^2 - (-6)} = \sqrt{10}$.

2. Since $ax + by = 2$ is normal to $S_2$, it passes through $C_2(0, 2)$:

$$
a(0) + b(2) = 2 \implies 2b = 2 \implies b = 1
$$

3. Since $ax + by = 2$ touches $S_1$, the perpendicular distance from $C_1(1, 0)$ to $ax + by - 2 = 0$ equals $r_1 = 2$:

$$
\frac{|a(1) + b(0) - 2|}{\sqrt{a^2 + b^2}} = 2 \implies |a - 2| = 2\sqrt{a^2 + b^2}
$$

4. Substitute $b = 1$ and square both sides:

$$
(a - 2)^2 = 4(a^2 + 1^2)
$$

$$
a^2 - 4a + 4 = 4a^2 + 4
$$

$$
3a^2 + 4a = 0 \implies a(3a + 4) = 0
$$

5. Since $a \ne 0$ is given in the problem, $a = -\frac{4}{3}$.

6. Therefore, **$a = -\frac{4}{3}$ and $b = 1$**.

---

## Director Circle

The **director circle** of a given circle is the **locus of the point of intersection of two perpendicular tangents** to the circle.

**Property & Formula:**
The director circle of a circle with centre $(h, k)$ and radius $r$ is a **concentric circle** (same centre) of radius $\sqrt{2}\,r$:

$$
(x - h)^2 + (y - k)^2 = 2r^2
$$

**Step-by-Step Proof:**
1. Let $A$ be the point of intersection of two perpendicular tangents $AP$ and $AQ$ to a circle with centre $C$ and radius $r$.
2. Since $CP \perp AP$ and $CQ \perp AQ$, and $\angle PAQ = 90^\circ$, the quadrilateral $APCQ$ has three right angles and adjacent sides $CP = CQ = r$, so $APCQ$ is a square.
3. The diagonal $AC$ bisects $\angle PAQ$, so $\angle PAC = 45^\circ$.
4. In right-angled $\triangle APC$:

$$
AC = r\csc 45^\circ = r\sqrt{2}
$$

5. Since $A$ is always at a constant distance $\sqrt{2}\,r$ from the fixed centre $C$, the locus of $A$ is a concentric circle of radius $\sqrt{2}\,r$.

### Example 6: Finding the Equation of a Director Circle

Find the equation of the director circle of the circle $x^2 + y^2 + 6x + 8y - 2 = 0$.

**Idea / Strategy:** Find the centre and radius $r$ of the given circle. The director circle has the exact same centre and radius $\sqrt{2}\,r$.

**Solution:**
1. Compare $x^2 + y^2 + 6x + 8y - 2 = 0$ with $x^2 + y^2 + 2gx + 2fy + c = 0$:
   Here $g = 3$, $f = 4$, $c = -2$.

$$
\text{Centre } C = (-3, -4)
$$

$$
\text{Radius } r = \sqrt{3^2 + 4^2 - (-2)} = \sqrt{9 + 16 + 2} = \sqrt{27}
$$

2. For the director circle:
   - Centre $= (-3, -4)$
   - Radius $R = r\sqrt{2} = \sqrt{27}\cdot\sqrt{2} = \sqrt{54}$

3. Write the equation of the director circle:

$$
(x + 3)^2 + (y + 4)^2 = (\sqrt{54})^2 = 54
$$

$$
x^2 + 6x + 9 + y^2 + 8y + 16 = 54
$$

$$
x^2 + y^2 + 6x + 8y - 29 = 0
$$

4. Thus, the equation of the director circle is **$x^2 + y^2 + 6x + 8y - 29 = 0$**.

---

## Length of Tangent from an External Point

From any external point $P(x_1, y_1)$, two tangents $PQ$ and $PR$ can be drawn to a circle, and their lengths are equal ($PQ = PR$).

![Geometric relationship between a tangent segment PT and secant segments from an external point P](assets/power-of-point.webp)
*Figure: Tangent length squared equals the power of the external point with respect to the circle.*

![Two equal-length tangent lines drawn from an exterior point P to a circle centered at O](content/jee/mathematics/application-of-derivatives-aod/assets/tangent-from-exterior-point.webp)
*Figure: Two tangents can be drawn from an exterior point P to a circle, and their lengths PT1 and PT2 are equal.*

**Formula:**
The length $L$ of the tangent drawn from $P(x_1, y_1)$ to the circle $S \equiv x^2 + y^2 + 2gx + 2fy + c = 0$ is

$$
L = \sqrt{S_1}
$$

where $S_1 = x_1^2 + y_1^2 + 2gx_1 + 2fy_1 + c$.

*(Domain check: The formula requires $S_1 > 0$, meaning $P$ lies strictly outside the circle. If $S_1 = 0$, $P$ is on the circle and $L = 0$; if $S_1 < 0$, $P$ is inside the circle and no real tangent can be drawn.)*

**Step-by-Step Proof:**
1. The circle $S = 0$ has centre $C(-g, -f)$ and radius $r = \sqrt{g^2 + f^2 - c}$.
2. Since $CQ \perp PQ$, $\triangle PQC$ is a right-angled triangle with hypotenuse $PC$:

$$
L^2 = PQ^2 = PC^2 - CQ^2
$$

3. Compute $PC^2$ and $CQ^2$:

$$
PC^2 = (x_1 + g)^2 + (y_1 + f)^2, \qquad CQ^2 = r^2 = g^2 + f^2 - c
$$

4. Subtract:

$$
L^2 = \left(x_1^2 + 2gx_1 + g^2 + y_1^2 + 2fy_1 + f^2\right) - \left(g^2 + f^2 - c\right)
$$

$$
L^2 = x_1^2 + y_1^2 + 2gx_1 + 2fy_1 + c = S_1
$$

5. Taking the positive square root gives $L = \sqrt{S_1}$.

### Example 7: Area of the Quadrilateral Formed by Tangents and Radii

Two tangents $PQ$ and $PR$ are drawn to the circle $x^2 + y^2 - 2x - 4y - 20 = 0$ from the point $P(16, 7)$. If $C$ is the centre of the circle, find the area of the quadrilateral $PQCR$.

**Idea / Strategy:** Quadrilateral $PQCR$ is made of two congruent right-angled triangles $\triangle PQC$ and $\triangle PRC$, each with legs $L = \sqrt{S_1}$ and $r$. Thus $\text{Area}(PQCR) = 2 \times \frac{1}{2} L r = L r$.

**Solution:**
1. Find the radius $r$ of the circle $x^2 + y^2 - 2x - 4y - 20 = 0$:
   Here $g = -1$, $f = -2$, $c = -20$.

$$
r = \sqrt{(-1)^2 + (-2)^2 - (-20)} = \sqrt{1 + 4 + 20} = \sqrt{25} = 5
$$

2. Compute $S_1$ at $P(16, 7)$:

$$
S_1 = 16^2 + 7^2 - 2(16) - 4(7) - 20 = 256 + 49 - 32 - 28 - 20 = 225
$$

Since $S_1 > 0$, $P$ lies outside the circle, and the length of each tangent is:

$$
L = \sqrt{S_1} = \sqrt{225} = 15
$$

3. Calculate the area of quadrilateral $PQCR$:

$$
\text{Area}(PQCR) = 2 \times \text{Area}(\triangle PQC) = 2 \times \left(\frac{1}{2} \times L \times r\right) = L \times r = 15 \times 5 = 75
$$

4. Therefore, the area of quadrilateral $PQCR$ is **$75\text{ sq. units}$**.

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Slope form of tangent to $x^2 + y^2 = a^2$ | $y = mx \pm a\sqrt{1 + m^2}$ | $c^2 = a^2(1 + m^2)$; contact $\left(-\frac{a^2 m}{c}, \frac{a^2}{c}\right)$ |
| Point form of tangent to $x^2 + y^2 = a^2$ | $xx_1 + yy_1 = a^2$ | $(x_1, y_1)$ lies on the circle ($S_1 = 0$) |
| Point form of tangent to $S = 0$ ($T = 0$) | $xx_1 + yy_1 + g(x + x_1) + f(y + y_1) + c = 0$ | $(x_1, y_1)$ lies on $S = 0$ |
| Parametric tangent to $x^2 + y^2 = a^2$ | $x\cos\alpha + y\sin\alpha = a$ | At $(a\cos\alpha, a\sin\alpha)$ |
| Intersection of tangents at $P(\alpha), Q(\beta)$ | $\left(\frac{a\cos\frac{\alpha+\beta}{2}}{\cos\frac{\alpha-\beta}{2}}, \frac{a\sin\frac{\alpha+\beta}{2}}{\cos\frac{\alpha-\beta}{2}}\right)$ | $\cos\frac{\alpha-\beta}{2} \ne 0$ (not parallel) |
| Normal at $(x_1, y_1)$ to $S = 0$ | $y - y_1 = \frac{y_1 + f}{x_1 + g}(x - x_1)$ | Always passes through centre $(-g, -f)$; $x_1 + g \ne 0$ |
| Director circle of $(x-h)^2 + (y-k)^2 = r^2$ | $(x - h)^2 + (y - k)^2 = 2r^2$ | Concentric circle of radius $\sqrt{2}\,r$ |
| Length of tangent from $P(x_1, y_1)$ to $S = 0$ | $L = \sqrt{S_1}$ | Coefficient of $x^2, y^2$ must be $1$, and $S_1 > 0$ |

---

## Common Mistakes and JEE Traps

1. **Forgetting to normalize $x^2$ and $y^2$ coefficients before computing $L = \sqrt{S_1}$:**
   - **Wrong:** For $2x^2 + 2y^2 - 4x - 8 = 0$, plugging $(x_1, y_1)$ directly into $2x_1^2 + 2y_1^2 - 4x_1 - 8$ to get $L$.
   - **Right:** Always divide the equation by the leading coefficient first so it is in standard form $x^2 + y^2 + 2gx + 2fy + c = 0$ (here $x^2 + y^2 - 2x - 4 = 0$), and *then* evaluate $\sqrt{S_1}$.

2. **Using $T = 0$ blindly when $(x_1, y_1)$ is NOT on the circle:**
   - **Wrong:** Writing $T = 0$ for an external point $(x_1, y_1)$ and calling it the equation of a tangent.
   - **Right:** $T = 0$ represents the **tangent** only when $(x_1, y_1)$ lies on the circle ($S_1 = 0$). If $S_1 > 0$, $T = 0$ represents the *chord of contact*, not a tangent.

3. **Dropping the $\pm$ sign in slope form:**
   - **Wrong:** Writing $y = mx + a\sqrt{1 + m^2}$ as the only tangent with slope $m$.
   - **Right:** Every circle has **two** parallel tangents for any given slope $m$: $y = mx \pm a\sqrt{1 + m^2}$. Similarly, when solving $|ax_0 + by_0 + c| = r\sqrt{a^2 + b^2}$, always keep both $+$ and $-$ cases.

4. **Using the $x^2 + y^2 = a^2$ slope formula on a shifted circle:**
   - **Wrong:** Applying $y = mx \pm r\sqrt{1 + m^2}$ to $(x - h)^2 + (y - k)^2 = r^2$.
   - **Right:** Either shift the coordinates to write $(y - k) = m(x - h) \pm r\sqrt{1 + m^2}$, or use $p = r$ directly from the centre $(h, k)$.

---

## Quick Check (Try It Yourself)

**Question 1:** Find the equation of the tangent to the circle $x^2 + y^2 = 25$ at the point $(3, -4)$.

<details>
<summary>Show Answer & Explanation</summary>

Check if $(3, -4)$ lies on the circle: $3^2 + (-4)^2 = 9 + 16 = 25$. Yes.

Using point form $xx_1 + yy_1 = a^2$ with $(x_1, y_1) = (3, -4)$:

$$3x - 4y = 25$$

</details>

**Question 2:** Find the equation of the director circle of $(x - 1)^2 + (y + 2)^2 = 9$.

<details>
<summary>Show Answer & Explanation</summary>

The given circle has centre $(1, -2)$ and radius $r = 3$.

The director circle is concentric with radius $R = r\sqrt{2} = 3\sqrt{2}$, so $R^2 = 18$:

$$(x - 1)^2 + (y + 2)^2 = 18$$

Expanding gives $x^2 + y^2 - 2x + 4y - 13 = 0$.

</details>

**Question 3:** Find the length of the tangent drawn from the point $(5, 1)$ to the circle $x^2 + y^2 + 6x - 4y - 3 = 0$.

<details>
<summary>Show Answer & Explanation</summary>

The coefficients of $x^2$ and $y^2$ are already $1$. Evaluate $S_1$ at $(5, 1)$:

$$S_1 = 5^2 + 1^2 + 6(5) - 4(1) - 3 = 25 + 1 + 30 - 4 - 3 = 49$$

Therefore, the length of the tangent is:

$$L = \sqrt{S_1} = \sqrt{49} = 7$$

</details>

