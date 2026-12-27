# Tangents to a Parabola and Common Tangents

## Introduction

A **tangent** to a parabola is a straight line that just grazes the curve at a single point without cutting across it like a straight road touching a curved highway exit ramp. In JEE Mathematics, tangents are one of the highest-yield topics in coordinate geometry because they connect algebra (quadratic equations and discriminants), calculus (derivatives), and geometry (circles, intercepts, and loci).

**Prerequisites:** Before starting, you should be comfortable with:
- Standard equations of a parabola ($y^2 = 4ax$ and $x^2 = 4ay$) and their focus, vertex, directrix, and latus rectum.
- Parametric coordinates of $y^2 = 4ax$, namely $(at^2, 2at)$.
- Quadratic discriminants ($D = b^2 - 4ac$) and the distance from a point to a line.

---

## Intersection of a Line and a Parabola

To see how a line $y = mx + c$ interacts with the standard parabola $y^2 = 4ax$ ($a > 0$), we substitute $y = mx + c$ into the parabola's equation:

$$
(mx + c)^2 = 4ax
$$

Expanding and rearranging into a quadratic in $x$:

$$
m^2x^2 + 2(cm - 2a)x + c^2 = 0
$$

For $m \neq 0$, this is a quadratic equation whose discriminant $D$ determines how many real points of intersection exist:

$$
D = 4(cm - 2a)^2 - 4m^2c^2 = 4\left(c^2m^2 - 4acm + 4a^2 - m^2c^2\right) = 16a(a - mc)
$$

Since $a > 0$, the sign of $D$ depends solely on $a - mc$:

| Discriminant ($D$) | Condition on $a, m, c$ | Geometric Meaning | Number of Real Intersections |
| :--- | :--- | :--- | :--- |
| $D > 0$ | $a - mc > 0$ | **Secant** (cuts the parabola) | $2$ distinct points |
| $D = 0$ | $a - mc = 0 \implies c = \frac{a}{m}$ | **Tangent** (touches the parabola) | $1$ point (coincident roots) |
| $D < 0$ | $a - mc < 0$ | **Neither intersecting nor touching** | $0$ real points |

**Domain Check ($m = 0$):** If $m = 0$, the line $y = c$ is horizontal (parallel to the axis of $y^2 = 4ax$). The equation reduces to $c^2 = 4ax$, giving a single intersection $\left(\frac{c^2}{4a}, c\right)$. Even though there is only one intersection point, $y = c$ is **not** a tangent it cuts straight across the parabola. Thus, $m \neq 0$ is required for a line $y = mx + c$ to be tangent to $y^2 = 4ax$.

---

## Slope Form of the Tangent

Setting $D = 0$ in the intersection quadratic gives the **condition of tangency** for $y = mx + c$ and $y^2 = 4ax$:

$$
c = \frac{a}{m} \quad (m \neq 0)
$$

Therefore, for any non-zero slope $m$, the **slope form of the tangent** to $y^2 = 4ax$ is:

$$
y = mx + \frac{a}{m}
$$

### Finding the Point of Contact

To find where this tangent touches $y^2 = 4ax$, substitute $c = \frac{a}{m}$ back into the quadratic $m^2x^2 + 2(cm - 2a)x + c^2 = 0$:

$$
m^2x^2 + 2\left(m\cdot\frac{a}{m} - 2a\right)x + \frac{a^2}{m^2} = 0
$$

$$
m^2x^2 - 2ax + \frac{a^2}{m^2} = 0 \implies \left(mx - \frac{a}{m}\right)^2 = 0
$$

Solving gives $x = \frac{a}{m^2}$. Substituting into $y = mx + \frac{a}{m}$ gives $y = m\left(\frac{a}{m^2}\right) + \frac{a}{m} = \frac{2a}{m}$.

Hence, the **point of contact** for $y = mx + \frac{a}{m}$ on $y^2 = 4ax$ is:

$$
\left(\frac{a}{m^2}, \frac{2a}{m}\right)
$$

### Slope Form for $x^2 = 4ay$

By symmetry (interchanging $x \leftrightarrow y$ and replacing slope $m$ with $\frac{1}{m}$), a line $y = mx + c$ is tangent to $x^2 = 4ay$ if:

$$
c = -am^2
$$

The **slope form of the tangent** to $x^2 = 4ay$ is:

$$
y = mx - am^2
$$

and its **point of contact** is $(2am, am^2)$.

### Example 1: Finding the Y-Intercept of a Tangent

Find the value of $\lambda$ such that the line $y = 4x + \lambda$ is tangent to the parabola $y^2 = 8x$.

**Idea / Strategy:** Compare the given parabola with $y^2 = 4ax$ to find $a$, compare the line with $y = mx + c$ to find $m$ and $c$, and apply the condition of tangency $c = \frac{a}{m}$.

1. Comparing $y^2 = 8x$ with $y^2 = 4ax$, we get $4a = 8 \implies a = 2$.
2. Comparing $y = 4x + \lambda$ with $y = mx + c$, we have $m = 4$ and $c = \lambda$.
3. Since $m = 4 \neq 0$, we apply the tangency condition:

$$
\lambda = c = \frac{a}{m} = \frac{2}{4} = \frac{1}{2}
$$

### Example 2: Finding a Parabola Parameter from a Given Tangent

If the line $x + 2y - 1 = 0$ touches the parabola $y^2 = kx$, find the value of $k$.

**Idea / Strategy:** Rewrite the line in slope-intercept form $y = mx + c$, identify $a = \frac{k}{4}$ from $y^2 = kx$, and use $c = \frac{a}{m}$.

1. Rewrite the line:

$$
2y = -x + 1 \implies y = -\frac{1}{2}x + \frac{1}{2}
$$

So $m = -\frac{1}{2}$ and $c = \frac{1}{2}$.

2. For $y^2 = kx = 4\left(\frac{k}{4}\right)x$, we have $a = \frac{k}{4}$. (Note that $k$ can be negative, representing a left-opening parabola, and the algebraic condition $c = \frac{a}{m}$ still holds.)
3. Apply $c = \frac{a}{m}$:

$$
\frac{1}{2} = \frac{k/4}{-1/2} = -\frac{k}{2} \implies k = -1
$$

### Example 3: Point of Contact on an Upward Parabola

At which point does the line $x = my + \frac{a}{m}$ touch the parabola $x^2 = 4ay$?

**Idea / Strategy:** Be careful the given line is written as $x = my + \frac{a}{m}$, so its slope $\frac{dy}{dx}$ is **not** $m$! Find its actual slope first, then substitute into $(2aM, aM^2)$.

1. Rewrite the line in $y = Mx + c$ form:

$$
my = x - \frac{a}{m} \implies y = \frac{1}{m}x - \frac{a}{m^2}
$$

So the true slope of the tangent is $M = \frac{1}{m}$ ($m \neq 0$).

2. For $x^2 = 4ay$, the point of contact for slope $M$ is $(2aM, aM^2)$. Substituting $M = \frac{1}{m}$:

$$
\left(2a\left(\frac{1}{m}\right), a\left(\frac{1}{m}\right)^2\right) = \left(\frac{2a}{m}, \frac{a}{m^2}\right)
$$

---

## Cartesian Point Form ($T = 0$)

When you already know a specific point $P(x_1, y_1)$ **on** the parabola $y^2 = 4ax$, you do not need to guess the slope you can write the tangent directly using the **$T = 0$** rule.

The equation of the tangent to $y^2 = 4ax$ at $(x_1, y_1)$ is:

$$
yy_1 = 2a(x + x_1)
$$

### Step-by-Step Proof

1. Differentiate $y^2 = 4ax$ implicitly with respect to $x$:

$$
2y \frac{dy}{dx} = 4a \implies \frac{dy}{dx} = \frac{2a}{y}
$$

2. At $P(x_1, y_1)$ (assuming $y_1 \neq 0$), the slope of the tangent is $m = \frac{2a}{y_1}$.
3. Using point-slope form:

$$
y - y_1 = \frac{2a}{y_1}(x - x_1)
$$

$$
yy_1 - y_1^2 = 2ax - 2ax_1
$$

4. Since $(x_1, y_1)$ lies on the parabola, $y_1^2 = 4ax_1$. Substituting this in:

$$
yy_1 - 4ax_1 = 2ax - 2ax_1 \implies yy_1 = 2a(x + x_1)
$$

**Edge Case ($y_1 = 0$):** At the vertex $(0, 0)$, the formula gives $y(0) = 2a(x + 0) \implies x = 0$ (the $y$-axis), which is indeed the vertical tangent at the vertex.

**How to remember $T = 0$ for any conic:** Replace $y^2 \to yy_1$, $x^2 \to xx_1$, $2x \to x + x_1$, and $2y \to y + y_1$.

### Example 4: Tangent at a Given Point on $y^2 = 4ax$

Find the equation of the tangent to the parabola $y^2 = 4ax$ at the point $(3, 2)$.

**Idea / Strategy:** First use the fact that $(3, 2)$ lies on the parabola to find $a$, then apply $T = 0$: $yy_1 = 2a(x + x_1)$.

1. Since $(3, 2)$ lies on $y^2 = 4ax$:

$$
2^2 = 4a(3) \implies 4 = 12a \implies a = \frac{1}{3}
$$

2. Applying $yy_1 = 2a(x + x_1)$ at $(x_1, y_1) = (3, 2)$ with $a = \frac{1}{3}$:

$$
y(2) = 2\left(\frac{1}{3}\right)(x + 3)
$$

$$
y = \frac{1}{3}(x + 3) \implies 3y = x + 3
$$

### Example 5: Tangent at an Extremity of the Latus Rectum

Find the equation of the tangent to the parabola $x^2 = y$ at the extremity of its latus rectum in the first quadrant.

**Idea / Strategy:** Find $a$ from $x^2 = 4ay$, locate the first-quadrant end of the latus rectum $(2a, a)$, and apply $T = 0$ for $x^2 = y$.

1. Comparing $x^2 = y$ with $x^2 = 4ay$, we get $4a = 1 \implies a = \frac{1}{4}$.
2. For $x^2 = 4ay$ ($a > 0$), the ends of the latus rectum are $(\pm 2a, a)$. In the first quadrant, the point is:

$$
(2a, a) = \left(2\cdot\frac{1}{4}, \frac{1}{4}\right) = \left(\frac{1}{2}, \frac{1}{4}\right)
$$

3. Applying $T = 0$ to $x^2 = y$ (replace $x^2 \to xx_1$ and $y \to \frac{y + y_1}{2}$):

$$
x\left(\frac{1}{2}\right) = \frac{y + \frac{1}{4}}{2}
$$

Multiplying both sides by $4$:

$$
2x = 2y + \frac{1}{2} \implies 4x - 4y - 1 = 0
$$

---

## Parametric Form of the Tangent

Any point on $y^2 = 4ax$ can be written in terms of a single parameter $t \in \mathbb{R}$ as $P(at^2, 2at)$. Using a single parameter $t$ instead of two variables $(x_1, y_1)$ makes JEE locus and intersection problems much faster.

The equation of the tangent to $y^2 = 4ax$ at $P(at^2, 2at)$ is:

$$
ty = x + at^2
$$

Its slope is $\frac{1}{t}$ (for $t \neq 0$).

### Step-by-Step Proof

Substitute $x_1 = at^2$ and $y_1 = 2at$ into the Cartesian form $yy_1 = 2a(x + x_1)$:

$$
y(2at) = 2a(x + at^2)
$$

Dividing both sides by $2a$ (since $a \neq 0$):

$$
ty = x + at^2
$$

**Domain Check ($t = 0$):** At $t = 0$, the point is $(0, 0)$ and the equation gives $0 = x$, which is the vertical tangent $x = 0$ at the vertex.

---

## Rules of Transformation for Standard and Shifted Parabolas

Every result derived for $y^2 = 4ax$ ($a > 0$) such as the slope form of a tangent can be adapted to any of the six standard or shifted parabolas using a simple **transformation rule**.

If $R(x, y, a, m)$ is a result for $y^2 = 4ax$, the corresponding results for the other parabolas are:

| Parabola Equation | Transformation Rule | Slope Form of Tangent | Point of Contact |
| :--- | :--- | :--- | :--- |
| $y^2 = 4ax$ | $R(x, y, a, m)$ | $y = mx + \frac{a}{m}$ | $\left(\frac{a}{m^2}, \frac{2a}{m}\right)$ |
| $y^2 = -4ax$ | $R(x, y, -a, m)$ | $y = mx - \frac{a}{m}$ | $\left(-\frac{a}{m^2}, -\frac{2a}{m}\right)$ |
| $x^2 = 4ay$ | $R\left(y, x, a, \frac{1}{m}\right)$ | $y = mx - am^2$ | $(2am, am^2)$ |
| $x^2 = -4ay$ | $R\left(y, x, -a, \frac{1}{m}\right)$ | $y = mx + am^2$ | $(-2am, -am^2)$ |
| $(y - \beta)^2 = 4a(x - \alpha)$ | $R(x - \alpha, y - \beta, a, m)$ | $y - \beta = m(x - \alpha) + \frac{a}{m}$ | $\left(\alpha + \frac{a}{m^2}, \beta + \frac{2a}{m}\right)$ |
| $(x - \alpha)^2 = 4a(y - \beta)$ | $R\left(y - \beta, x - \alpha, a, \frac{1}{m}\right)$ | $y - \beta = m(x - \alpha) - am^2$ | $(\alpha + 2am, \beta + am^2)$ |

Let's verify the last row: applying $R\left(y - \beta, x - \alpha, a, \frac{1}{m}\right)$ to $y = mx + \frac{a}{m}$ gives:

$$
x - \alpha = \frac{1}{m}(y - \beta) + \frac{a}{1/m} = \frac{y - \beta}{m} + am \implies y - \beta = m(x - \alpha) - am^2
$$

### Example 6: Tangent to a Shifted Upward Parabola

Find the equation of the tangent to the parabola $x^2 - 4x - 8y + 36 = 0$ with slope $-4$.

**Idea / Strategy:** Complete the square on $x$ to put the parabola into shifted standard form $(x - \alpha)^2 = 4a(y - \beta)$, then use $y - \beta = m(x - \alpha) - am^2$.

1. Complete the square:

$$
x^2 - 4x + 4 = 8y - 36 + 4 \implies (x - 2)^2 = 8(y - 4)
$$

2. Comparing with $(x - \alpha)^2 = 4a(y - \beta)$, we get $\alpha = 2$, $\beta = 4$, and $4a = 8 \implies a = 2$.
3. Given $m = -4$, apply $y - \beta = m(x - \alpha) - am^2$:

$$
y - 4 = -4(x - 2) - 2(-4)^2
$$

$$
y - 4 = -4x + 8 - 32 \implies 4x + y + 20 = 0
$$

*(Self-check: Substituting $y = -4x - 20$ into $(x - 2)^2 = 8(y - 4)$ gives $(x - 2)^2 = -32x - 192 \implies x^2 + 28x + 196 = 0 \implies (x + 14)^2 = 0$, confirming a single point of tangency at $(-14, 36)$.)*

### Example 7: Tangent to a Downward Parabola

For what value of $k$ does the line $4y - x + k = 0$ touch the parabola $x^2 + 8y = 0$?

**Idea / Strategy:** Rewrite the parabola as $x^2 = -4ay$ to find $a$, rewrite the line as $y = mx + c$, and use the downward-parabola tangency condition $c = am^2$.

1. From $x^2 = -8y = -4(2)y$, we have $a = 2$ (downward parabola $x^2 = -4ay$).
2. Rewrite the line:

$$
4y = x - k \implies y = \frac{1}{4}x - \frac{k}{4}
$$

So $m = \frac{1}{4}$ and $c = -\frac{k}{4}$.

3. Apply $c = am^2$ (for $x^2 = -4ay$):

$$
-\frac{k}{4} = 2\left(\frac{1}{4}\right)^2 = \frac{2}{16} = \frac{1}{8} \implies k = -\frac{1}{2}
$$

---

## X- and Y-Intercepts of a Tangent

Consider the tangent to $y^2 = 4ax$ at $P(at^2, 2at)$:

![Diagram showing a tangent line to a parabola and its geometric relationship with the axis](assets/parabola-tangent-normal.webp)
*Figure: Geometric view of a tangent to a parabola intersecting the axis.*

$$
ty = x + at^2
$$

Let $M(at^2, 0)$ be the foot of the perpendicular (ordinate) from $P$ onto the $x$-axis.

1. **X-intercept ($T$):** Setting $y = 0$ gives $x = -at^2$, so the tangent meets the $x$-axis at:

$$
T(-at^2, 0)
$$

2. **Y-intercept:** Setting $x = 0$ gives $ty = at^2 \implies y = at$ ($t \neq 0$), so the tangent meets the $y$-axis at:

$$
(0, at)
$$

3. **Subtangent ($TM$):** The horizontal distance between $T(-at^2, 0)$ and $M(at^2, 0)$ is:

$$
TM = at^2 - (-at^2) = 2at^2
$$

Notice that the vertex $(0, 0)$ is the **midpoint** of $TM$, and the focus $S(a, 0)$ satisfies $ST = a + at^2 = SP$.

### Example 8: Maximum Area Using the Subtangent

A tangent is drawn to the parabola $y^2 = 4x$ at a point $P$ whose abscissa lies in the interval $[1, 2]$. If $A$ is the maximum possible area of the triangle formed by the tangent at $P$, the ordinate of $P$, and the $x$-axis, evaluate $\frac{A}{4}$.

**Idea / Strategy:** Express the triangle's base $TM$ and height $PM$ in terms of parameter $t$, then maximize the area over $t^2 \in [1, 2]$.

1. For $y^2 = 4x$, $a = 1$, so $P$ is $(t^2, 2t)$, its ordinate foot is $M(t^2, 0)$, and the tangent's $x$-intercept is $T(-t^2, 0)$.
2. Base $TM = 2t^2$ and height $PM = |2t|$.
3. The area $\Delta$ of $\triangle TPM$ is:

$$
\Delta = \frac{1}{2} \cdot TM \cdot PM = \frac{1}{2}(2t^2)(2|t|) = 2|t|^3 = 2(t^2)^{3/2}
$$

4. Since the abscissa $x = t^2 \in [1, 2]$, $\Delta$ is maximized when $t^2 = 4$:

$$
A = \Delta_{\max} = 2(4)^{3/2} = 2 \cdot 8 = 16
$$

5. Therefore, $\frac{A}{4} = \frac{16}{4} = 4$.

---

## Common Tangents to a Parabola and a Circle

To find the common tangents to a parabola and a circle, follow this two-step strategy:

1. Write the general tangent to the **parabola** in slope form: $y = mx + \frac{a}{m}$, or $m^2x - my + a = 0$ ($m \neq 0$).
2. Enforce the **circle tangency condition**: the perpendicular distance from the circle's center $(h, k)$ to the line $m^2x - my + a = 0$ equals the circle's radius $r$:

$$
\frac{|m^2h - mk + a|}{\sqrt{m^4 + m^2}} = r
$$

For the standard circle $x^2 + y^2 = r^2$ centered at $(0, 0)$, this simplifies to $\frac{a}{|m|\sqrt{1 + m^2}} = r$, or $c = \frac{a}{m} = \pm r\sqrt{1 + m^2}$.

### Example 9: Common Tangents to $x^2 + y^2 = 2a^2$ and $y^2 = 8ax$

Find the equations of the straight lines touching both the circle $x^2 + y^2 = 2a^2$ and the parabola $y^2 = 8ax$ ($a > 0$).

**Idea / Strategy:** Write the slope-form tangent to $y^2 = 8ax$, then set its perpendicular distance from $(0, 0)$ equal to the circle's radius $\sqrt{2}a$.

1. For $y^2 = 8ax = 4(2a)x$, the parameter is $2a$. The tangent in slope form is:

$$
y = mx + \frac{2a}{m} \implies m^2x - my + 2a = 0 \quad (m \neq 0)
$$

2. The circle $x^2 + y^2 = 2a^2$ has center $(0, 0)$ and radius $r = \sqrt{2}a$. Setting the distance from $(0, 0)$ to the tangent equal to $\sqrt{2}a$:

$$
\frac{|0 - 0 + 2a|}{\sqrt{(m^2)^2 + (-m)^2}} = \sqrt{2}a
$$

3. Squaring both sides (since $a > 0$):

$$
\frac{4a^2}{m^4 + m^2} = 2a^2 \implies m^4 + m^2 = 2 \implies m^4 + m^2 - 2 = 0
$$

$$
(m^2 + 2)(m^2 - 1) = 0
$$

4. Since $m^2 + 2 > 0$ for all real $m$, we must have $m^2 - 1 = 0 \implies m = \pm 1$.
5. Substituting $m = \pm 1$ into $m^2x - my + 2a = 0$ gives the two real common tangents:

$$
x - y + 2a = 0 \quad \text{and} \quad x + y + 2a = 0
$$

*(Note: $m^2 = -2$ yields imaginary slopes and is rejected.)*

### Example 10: Finding the Radius of a Circle from a Common Tangent

If $y = x + c$ is a common tangent to both the parabola $y^2 = 4x$ and the circle $(x - 2)^2 + (y + 1)^2 = r^2$, find the value of $r^2$.

**Idea / Strategy:** Find $c$ using the parabola's tangency condition $c = \frac{a}{m}$, then compute the perpendicular distance from the circle's center $(2, -1)$ to that tangent line.

1. For $y^2 = 4x$, $4a = 4 \implies a = 1$. The line $y = x + c$ has slope $m = 1$.
2. By the tangency condition for $y^2 = 4ax$:

$$
c = \frac{a}{m} = \frac{1}{1} = 1
$$

So the common tangent is $y = x + 1$, or $x - y + 1 = 0$.

3. The circle $(x - 2)^2 + (y + 1)^2 = r^2$ has center $(2, -1)$ and radius $|r|$. Setting the perpendicular distance from $(2, -1)$ to $x - y + 1 = 0$ equal to $|r|$:

$$
|r| = \frac{|2 - (-1) + 1|}{\sqrt{1^2 + (-1)^2}} = \frac{4}{\sqrt{2}} = 2\sqrt{2}
$$

4. Squaring gives $r^2 = 8$.

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Discriminant of $y = mx + c$ & $y^2 = 4ax$ | $D = 16a(a - mc)$ | $m \neq 0$; $D > 0$ secant, $D = 0$ tangent, $D < 0$ no intersection |
| Slope form of tangent ($y^2 = 4ax$) | $y = mx + \frac{a}{m}$ at $\left(\frac{a}{m^2}, \frac{2a}{m}\right)$ | $m \neq 0$, $c = \frac{a}{m}$ |
| Slope form of tangent ($x^2 = 4ay$) | $y = mx - am^2$ at $(2am, am^2)$ | All $m \in \mathbb{R}$, $c = -am^2$ |
| Cartesian point form ($T = 0$) | $yy_1 = 2a(x + x_1)$ | $(x_1, y_1)$ lies on $y^2 = 4ax$ |
| Parametric tangent ($y^2 = 4ax$) | $ty = x + at^2$ | Point $P(at^2, 2at)$; slope $\frac{1}{t}$ ($t \neq 0$) |
| Tangent intercepts ($y^2 = 4ax$) | X-intercept $T(-at^2, 0)$, Y-intercept $(0, at)$ | Subtangent $TM = 2at^2$ |
| Shifted upward parabola $(x - \alpha)^2 = 4a(y - \beta)$ | $y - \beta = m(x - \alpha) - am^2$ | All $m \in \mathbb{R}$ |
| Common tangent to $y^2 = 4ax$ & $x^2 + y^2 = r^2$ | $\frac{\|a/m\|}{\sqrt{1 + m^2}} = r$ | Solve for real $m \neq 0$ |

---

## Common Mistakes and JEE Traps

| Trap | Wrong Approach | Right Approach |
| :--- | :--- | :--- |
| **Using $c = \frac{a}{m}$ for $x^2 = 4ay$** | Writing $y = mx + \frac{a}{m}$ for $x^2 = 4ay$. | For $x^2 = 4ay$, swap $x \leftrightarrow y$ and $m \leftrightarrow \frac{1}{m}$, giving $y = mx - am^2$. |
| **Sign error in shifted $x^2 = 4ay$** | Writing $y - \beta = m(x - \alpha) + am^2$ for $(x - \alpha)^2 = 4a(y - \beta)$. | The correct form for upward-opening $(x-\alpha)^2 = 4a(y-\beta)$ has a **minus** sign: $y - \beta = m(x - \alpha) - am^2$. (The $+$ sign belongs to downward-opening $(x-\alpha)^2 = -4a(y-\beta)$.) |
| **Misreading slope in $x = my + c$** | Taking the slope of $x = my + \frac{a}{m}$ as $m$. | Rewrite as $y = \frac{1}{m}x - \frac{a}{m^2}$; the slope is $\frac{1}{m}$, not $m$. |
| **Horizontal line $m = 0$ on $y^2 = 4ax$** | Assuming any line with $1$ intersection is a tangent. | $y = c$ ($m = 0$) cuts $y^2 = 4ax$ once at $\left(\frac{c^2}{4a}, c\right)$ but is a secant parallel to the axis, never a tangent. |

---

## Quick Check (Try It Yourself)

1. Find the equation of the tangent to the parabola $y^2 = 12x$ with slope $\frac{3}{2}$, and find its point of contact.

<details>
<summary>Show Answer & Explanation</summary>

For $y^2 = 12x$, $4a = 12 \implies a = 3$. Given $m = \frac{3}{2}$, the tangent is:

$$y = \frac{3}{2}x + \frac{3}{3/2} = \frac{3}{2}x + 2 \implies 3x - 2y + 4 = 0$$

Point of contact:

$$\left(\frac{a}{m^2}, \frac{2a}{m}\right) = \left(\frac{3}{9/4}, \frac{6}{3/2}\right) = \left(\frac{4}{3}, 4\right)$$

</details>

2. Find the value of $k$ if the line $y = 2x + k$ is tangent to the parabola $x^2 = 16y$.

<details>
<summary>Show Answer & Explanation</summary>

For $x^2 = 16y$, $4a = 16 \implies a = 4$. Since the parabola opens upward, the tangency condition is $c = -am^2$. With $m = 2$ and $c = k$:

$$k = -4(2)^2 = -16$$

</details>

3. Find the $x$- and $y$-intercepts of the tangent to $y^2 = 8x$ at the point $(8, -8)$.

<details>
<summary>Show Answer & Explanation</summary>

Here $4a = 8 \implies a = 2$. At $(8, -8)$, $2at = -8 \implies 4t = -8 \implies t = -2$.

- X-intercept: $T(-at^2, 0) = (-2(-2)^2, 0) = (-8, 0)$.
- Y-intercept: $(0, at) = (0, 2(-2)) = (0, -4)$.

</details>

