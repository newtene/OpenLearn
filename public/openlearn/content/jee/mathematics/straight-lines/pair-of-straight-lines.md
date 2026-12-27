## Introduction

Up to this point, you have worked with a single straight line represented by a first-degree equation $ax + by + c = 0$. In JEE Coordinate Geometry, however, many problems ask you to analyze **two lines at once** for example, finding the angle between them, bisecting the angles they form, or studying the two lines joining the origin to the intersection points of a line and a curve.

Instead of factoring the equation into two separate linear equations every time, we can treat the **pair of straight lines** as a single second-degree equation in $x$ and $y$. Think of it like a product: if $L_1 = 0$ and $L_2 = 0$ are two lines, then $L_1 \cdot L_2 = 0$ is satisfied by every point on $L_1$ and every point on $L_2$. Multiplying them together produces a second-degree equation whose coefficients directly encode the slopes, angle, perpendicularity, and angle bisectors of the pair.

**Prerequisites:**
- Slope of a straight line ($m = \tan\theta$) and angle between two lines $\tan\theta = \left|\frac{m_1 - m_2}{1 + m_1 m_2}\right|$
- Perpendicularity condition ($m_1 m_2 = -1$) and distance from a point to a line
- Basic quadratic equations (sum and product of roots, discriminant)

---

## Homogeneous Second-Degree Equation: Lines Through the Origin

A **homogeneous equation of second degree** in $x$ and $y$ has every term of degree $2$:

$$
ax^2 + 2hxy + by^2 = 0
$$

Because substituting $(x, y) = (0, 0)$ always gives $0$, any line represented by this equation must pass through the origin.

### Derivation of Slopes and Individual Equations

Assuming $b \neq 0$ and $x \neq 0$, divide both sides of $ax^2 + 2hxy + by^2 = 0$ by $x^2$:

$$
a + 2h\left(\frac{y}{x}\right) + b\left(\frac{y}{x}\right)^2 = 0
$$

Let $m = \frac{y}{x}$, which represents the slope of a line through the origin. This gives a quadratic equation in $m$:

$$
bm^2 + 2hm + a = 0
$$

By the quadratic formula, the two slopes $m_1$ and $m_2$ are:

$$
m = \frac{-2h \pm \sqrt{4h^2 - 4ab}}{2b} = \frac{-h \pm \sqrt{h^2 - ab}}{b}
$$

Thus, the homogeneous second-degree equation $ax^2 + 2hxy + by^2 = 0$ represents a pair of straight lines through the origin whose equations are $y = m_1 x$ and $y = m_2 x$, where:

$$
y = \left(\frac{-h \pm \sqrt{h^2 - ab}}{b}\right)x
$$

From Vieta's formulas on $bm^2 + 2hm + a = 0$:

$$
m_1 + m_2 = -\frac{2h}{b}, \qquad m_1 m_2 = \frac{a}{b}
$$

**Note on Homogeneous Degree-$n$ Equations:** More generally, a homogeneous equation of degree $n$ in $x$ and $y$ represents $n$ straight lines passing through the origin.

### Nature of the Lines

Since the slopes depend on $\sqrt{h^2 - ab}$, the discriminant $h^2 - ab$ determines the nature of the two lines:

| Condition | Nature of Lines |
| :--- | :--- |
| $h^2 - ab > 0$ | Real and distinct (different) lines through the origin |
| $h^2 - ab = 0$ | Real and coincident lines through the origin |
| $h^2 - ab < 0$ | Imaginary lines (intersecting only at the real point $(0, 0)$) |

### Angle Between the Lines and Special Conditions

If $\theta$ is the acute angle between the two lines $y = m_1 x$ and $y = m_2 x$, then:

$$
\tan\theta = \left|\frac{m_1 - m_2}{1 + m_1 m_2}\right| = \left|\frac{\sqrt{(m_1 + m_2)^2 - 4m_1 m_2}}{1 + m_1 m_2}\right|
$$

Substituting $m_1 + m_2 = -\frac{2h}{b}$ and $m_1 m_2 = \frac{a}{b}$:

$$
\tan\theta = \left|\frac{\sqrt{\frac{4h^2}{b^2} - \frac{4a}{b}}}{1 + \frac{a}{b}}\right| = \left|\frac{2\sqrt{h^2 - ab}}{a + b}\right|
$$

From this angle formula (and the slope relations), we immediately get three key conditions:

1. **Perpendicular lines** ($\theta = 90^\circ$, denominator $a + b = 0$): $a + b = 0$, i.e., $\text{coeff. of } x^2 + \text{coeff. of } y^2 = 0$.
2. **Coincident lines** ($\theta = 0^\circ$, numerator $h^2 - ab = 0$): $h^2 = ab$.
3. **Equally inclined to the $x$-axis** ($m_1 + m_2 = 0$, so $-\frac{2h}{b} = 0$): $h = 0$, i.e., $\text{coeff. of } xy = 0$.

### Example 1: Finding Individual Lines and Their Slopes

**Problem:** For the pair of straight lines $2x^2 + 5xy + 2y^2 = 0$, find $m_1 + m_2$, $m_1 m_2$, and the equations of the two individual lines.

**Idea / Strategy:** Compare with $ax^2 + 2hxy + by^2 = 0$ to identify $a$, $h$, and $b$, use Vieta's formulas for the slopes, and factor (or use the quadratic formula in $y/x$) to separate the lines.

**Solution:**
Comparing $2x^2 + 5xy + 2y^2 = 0$ with $ax^2 + 2hxy + by^2 = 0$, we have:

$$
a = 2, \qquad 2h = 5 \implies h = \frac{5}{2}, \qquad b = 2
$$

Check the discriminant: $h^2 - ab = \frac{25}{4} - 4 = \frac{9}{4} > 0$, so the lines are real and distinct.

Sum and product of slopes ($b = 2 \neq 0$):

$$
m_1 + m_2 = -\frac{2h}{b} = -\frac{5}{2}, \qquad m_1 m_2 = \frac{a}{b} = \frac{2}{2} = 1
$$

Factoring the quadratic:

$$
2x^2 + 4xy + xy + 2y^2 = 0 \implies 2x(x + 2y) + y(x + 2y) = 0 \implies (2x + y)(x + 2y) = 0
$$

The individual lines are $2x + y = 0$ (slope $-2$) and $x + 2y = 0$ (slope $-\frac{1}{2}$).

### Example 2: Finding the Angle and Perpendicularity Condition

**Problem:** (a) Find the acute angle between the lines $x^2 - 4xy + y^2 = 0$. (b) Find $k$ if $kx^2 + 6xy - 3y^2 = 0$ represents a pair of perpendicular lines.

**Idea / Strategy:** Apply $\tan\theta = \left|\frac{2\sqrt{h^2 - ab}}{a + b}\right|$ for part (a), and set $a + b = 0$ for part (b).

**Solution:**
**(a)** Here $a = 1$, $h = -2$, $b = 1$. Since $h^2 - ab = (-2)^2 - 1(1) = 3 > 0$ and $a + b = 2 \neq 0$:

$$
\tan\theta = \left|\frac{2\sqrt{3}}{1 + 1}\right| = \sqrt{3} \implies \theta = 60^\circ
$$

**(b)** For $kx^2 + 6xy - 3y^2 = 0$, we have $a = k$ and $b = -3$. For the lines to be perpendicular:

$$
a + b = 0 \implies k + (-3) = 0 \implies k = 3
$$

(Check: at $k = 3$, $h^2 - ab = 3^2 - 3(-3) = 18 > 0$, so the lines are real and distinct.)

### Example 3: Nature of Lines and Equal Inclination to the $x$-Axis

**Problem:** For what values of $\lambda$ does the equation $x^2 + 2(\lambda - 1)xy + 4y^2 = 0$ represent:
(a) coincident lines,
(b) real and distinct lines,
(c) lines equally inclined to the $x$-axis?

**Idea / Strategy:** Identify $a = 1$, $h = \lambda - 1$, $b = 4$, and apply the discriminant and equal-inclination conditions.

**Solution:**
**(a)** For coincident lines, $h^2 - ab = 0$:

$$
(\lambda - 1)^2 - (1)(4) = 0 \implies (\lambda - 1)^2 = 4 \implies \lambda - 1 = \pm 2 \implies \lambda = 3 \text{ or } \lambda = -1
$$

**(b)** For real and distinct lines, $h^2 - ab > 0$:

$$
(\lambda - 1)^2 - 4 > 0 \implies (\lambda - 3)(\lambda + 1) > 0 \implies \lambda \in (-\infty, -1) \cup (3, \infty)
$$

**(c)** For lines equally inclined to the $x$-axis, $h = 0$:

$$
\lambda - 1 = 0 \implies \lambda = 1
$$

Note that at $\lambda = 1$, $h^2 - ab = 0 - 4 = -4 < 0$, so the lines are equally inclined in algebraic form but **imaginary** over $\mathbb{R}$.

---

## Perpendicular Pair and Product of Perpendiculars

### Pair of Lines Perpendicular to $ax^2 + 2hxy + by^2 = 0$ Through the Origin

If the given lines have slopes $m_1$ and $m_2$, then the lines through the origin perpendicular to them have slopes $-\frac{1}{m_1}$ and $-\frac{1}{m_2}$ (assuming $m_1, m_2 \neq 0$, i.e., $a \neq 0$). Their combined equation is:

$$
\left(y + \frac{1}{m_1}x\right)\left(y + \frac{1}{m_2}x\right) = 0 \implies y^2 + \left(\frac{m_1 + m_2}{m_1 m_2}\right)xy + \frac{1}{m_1 m_2}x^2 = 0
$$

Substituting $m_1 + m_2 = -\frac{2h}{b}$ and $m_1 m_2 = \frac{a}{b}$:

$$
y^2 + \left(\frac{-2h/b}{a/b}\right)xy + \frac{b}{a}x^2 = 0 \implies bx^2 - 2hxy + ay^2 = 0
$$

Notice how easy this is to remember: **swap $a$ and $b$, and flip the sign of $2hxy$**.

### Product of Perpendiculars from $(x_1, y_1)$

Let the two lines represented by $ax^2 + 2hxy + by^2 = 0$ be $y - m_1 x = 0$ and $y - m_2 x = 0$. Comparing coefficients gives:

$$
ax^2 + 2hxy + by^2 \equiv b(y - m_1 x)(y - m_2 x)
$$

The perpendicular distances from $P(x_1, y_1)$ to these two lines are $\frac{|y_1 - m_1 x_1|}{\sqrt{1 + m_1^2}}$ and $\frac{|y_1 - m_2 x_1|}{\sqrt{1 + m_2^2}}$. Their product $p_1 p_2$ is:

$$
p_1 p_2 = \frac{|(y_1 - m_1 x_1)(y_1 - m_2 x_1)|}{\sqrt{(1 + m_1^2)(1 + m_2^2)}} = \frac{\left|\frac{1}{b}(ax_1^2 + 2hx_1 y_1 + by_1^2)\right|}{\sqrt{1 + (m_1^2 + m_2^2) + m_1^2 m_2^2}}
$$

Since $m_1^2 + m_2^2 = (m_1 + m_2)^2 - 2m_1 m_2 = \frac{4h^2}{b^2} - \frac{2a}{b}$, the expression inside the square root becomes:

$$
1 + \frac{4h^2}{b^2} - \frac{2a}{b} + \frac{a^2}{b^2} = \frac{(a - b)^2 + 4h^2}{b^2}
$$

Taking the square root (which cancels $|b|$ in the numerator) yields:

$$
p_1 p_2 = \frac{|ax_1^2 + 2hx_1 y_1 + by_1^2|}{\sqrt{(a - b)^2 + 4h^2}}
$$

### Example 4: Finding the Perpendicular Pair Through the Origin

**Problem:** Find the combined equation of the pair of straight lines passing through the origin and perpendicular to the lines $3x^2 - 4xy + y^2 = 0$.

**Idea / Strategy:** Swap the coefficients of $x^2$ and $y^2$, and change the sign of the $xy$ term using $bx^2 - 2hxy + ay^2 = 0$.

**Solution:**
Comparing $3x^2 - 4xy + y^2 = 0$ with $ax^2 + 2hxy + by^2 = 0$, we have $a = 3$, $2h = -4$, and $b = 1$.

Applying $bx^2 - 2hxy + ay^2 = 0$:

$$
1\cdot x^2 - (-4)xy + 3y^2 = 0 \implies x^2 + 4xy + 3y^2 = 0
$$

### Example 5: Product of Perpendiculars from a Point

**Problem:** Find the product of the perpendiculars drawn from the point $(1, 2)$ to the lines $2x^2 - 5xy + 2y^2 = 0$.

**Idea / Strategy:** Substitute $(x_1, y_1) = (1, 2)$ directly into $\frac{|ax_1^2 + 2hx_1 y_1 + by_1^2|}{\sqrt{(a - b)^2 + 4h^2}}$.

**Solution:**
Here $a = 2$, $2h = -5 \implies h = -\frac{5}{2}$, $b = 2$, and $(x_1, y_1) = (1, 2)$.

Numerator:

$$
|2(1)^2 - 5(1)(2) + 2(2)^2| = |2 - 10 + 8| = 0
$$

Denominator:

$$
\sqrt{(2 - 2)^2 + 4\left(-\frac{5}{2}\right)^2} = \sqrt{0 + 25} = 5
$$

Therefore, the product of perpendiculars is $\frac{0}{5} = 0$. (Why $0$? Because $(1, 2)$ lies on $x - 2y$? Let's check: $2(1)^2 - 5(1)(2) + 2(2)^2 = 0$, which means $(1, 2)$ lies on one of the two lines $2x - y = 0$!)

---

## Combined Equation of Angle Bisectors

For two intersecting lines $y = m_1 x$ and $y = m_2 x$ represented by $ax^2 + 2hxy + by^2 = 0$, any point $(x, y)$ on either angle bisector is equidistant from both lines:

![Geometric diagram of an angle bisector dividing an angle into two equal parts](assets/angle-bisector.webp)
*Figure: An angle bisector divides the angle between two intersecting rays into two equal angles.*

$$
\frac{|y - m_1 x|}{\sqrt{1 + m_1^2}} = \frac{|y - m_2 x|}{\sqrt{1 + m_2^2}}
$$

Squaring both sides and cross-multiplying:

$$
(1 + m_2^2)(y - m_1 x)^2 = (1 + m_1^2)(y - m_2 x)^2
$$

Expanding and grouping terms:

$$
(m_1^2 - m_2^2)(x^2 - y^2) = 2(m_1 - m_2)(1 - m_1 m_2)xy
$$

Assuming $m_1 \neq m_2$ (distinct lines), divide both sides by $(m_1 - m_2)$:

$$
(m_1 + m_2)(x^2 - y^2) = 2(1 - m_1 m_2)xy
$$

Substituting $m_1 + m_2 = -\frac{2h}{b}$ and $m_1 m_2 = \frac{a}{b}$:

$$
-\frac{2h}{b}(x^2 - y^2) = 2\left(1 - \frac{a}{b}\right)xy \implies -h(x^2 - y^2) = (b - a)xy
$$

Rearranging gives the **combined equation of the angle bisectors** (for $a \neq b$ and $h \neq 0$):

$$
\frac{x^2 - y^2}{a - b} = \frac{xy}{h}
$$

**Special Cases & Properties:**
1. **If $a = b$:** The equation becomes $x^2 - y^2 = 0$, so the bisectors are $x - y = 0$ and $x + y = 0$.
2. **If $h = 0$:** The equation becomes $xy = 0$, so the bisectors are the coordinate axes $x = 0$ and $y = 0$.
3. **Always Perpendicular:** Rewriting as $hx^2 - (a - b)xy - hy^2 = 0$, the sum of the coefficients of $x^2$ and $y^2$ is $h + (-h) = 0$. Thus, the two angle bisectors are always at right angles to each other.

### Example 6: Finding the Combined Angle Bisectors

**Problem:** Find the combined equation of the angle bisectors of the pair of lines $x^2 - 4xy + 2y^2 = 0$.

**Idea / Strategy:** Identify $a$, $h$, and $b$, check that $a \neq b$ and $h \neq 0$, and substitute into $\frac{x^2 - y^2}{a - b} = \frac{xy}{h}$.

**Solution:**
Here $a = 1$, $2h = -4 \implies h = -2$, and $b = 2$. Since $a \neq b$ and $h \neq 0$:

$$
\frac{x^2 - y^2}{1 - 2} = \frac{xy}{-2} \implies \frac{x^2 - y^2}{-1} = \frac{xy}{-2}
$$

Multiplying both sides by $-2$:

$$
2(x^2 - y^2) = xy \implies 2x^2 - xy - 2y^2 = 0
$$

### Example 7: Pairs of Lines Sharing the Same Angle Bisectors

**Problem:** Show that for any real $\lambda$ (such that the lines remain distinct), the pairs $ax^2 + 2hxy + by^2 = 0$ and $(a + \lambda)x^2 + 2hxy + (b + \lambda)y^2 = 0$ have the same angle bisectors.

**Idea / Strategy:** Write the angle bisector equation for the second pair and simplify the denominator $a' - b'$.

**Solution:**
For $(a + \lambda)x^2 + 2hxy + (b + \lambda)y^2 = 0$, we have $a' = a + \lambda$, $h' = h$, and $b' = b + \lambda$.

Assuming $a \neq b$ and $h \neq 0$, the combined equation of its angle bisectors is:

$$
\frac{x^2 - y^2}{a' - b'} = \frac{xy}{h'} \implies \frac{x^2 - y^2}{(a + \lambda) - (b + \lambda)} = \frac{xy}{h} \implies \frac{x^2 - y^2}{a - b} = \frac{xy}{h}
$$

This is identical to the angle bisector equation of $ax^2 + 2hxy + by^2 = 0$. (And if $a = b$ or $h = 0$, the special cases $x^2 - y^2 = 0$ and $xy = 0$ also remain unchanged.)

---

## General Second-Degree Equation as a Pair of Straight Lines

Not every pair of lines passes through the origin. The **general equation of second degree** in $x$ and $y$ is:

![Two parallel straight lines on the Cartesian xy-plane](content/jee/mathematics/determinants/assets/parallel-lines.webp)
*Figure: When Delta = 0 and h^2 = ab, the general second-degree equation represents a pair of parallel straight lines.*

![Two intersecting straight lines on the Cartesian xy-plane](content/jee/mathematics/determinants/assets/intersecting-lines.webp)
*Figure: A general second-degree equation with Delta = 0 and h^2 - ab > 0 represents a pair of intersecting straight lines.*

$$
ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0
$$

In general, this equation represents a conic section (circle, parabola, ellipse, or hyperbola). It degenerates into a **pair of straight lines** if and only if:

$$
\Delta = abc + 2fgh - af^2 - bg^2 - ch^2 = 0
$$

Equivalently, in determinant form:

$$
\begin{vmatrix} a & h & g \\ h & b & f \\ g & f & c \end{vmatrix} = 0
$$

### Angle, Parallelism, Perpendicularity, and Product of Perpendiculars

Once $\Delta = 0$ holds, the slopes of the two lines depend only on the second-degree terms $ax^2 + 2hxy + by^2$. Therefore:

1. **Angle between the lines:** $\tan\theta = \left|\frac{2\sqrt{h^2 - ab}}{a + b}\right|$.
2. **Parallel lines:** The lines are parallel if $\Delta = 0$ and $h^2 = ab$ (equivalently, if $h^2 = ab$ and $bg^2 = af^2$).
3. **Perpendicular lines:** $a + b = 0$, i.e., $\text{coeff. of } x^2 + \text{coeff. of } y^2 = 0$.
4. **Product of perpendiculars from the origin $(0, 0)$:**

$$
p_1 p_2 = \frac{|c|}{\sqrt{(a - b)^2 + 4h^2}}
$$

### Example 8: Finding an Unknown Coefficient Using $\Delta = 0$

**Problem:** If $\lambda x^2 - 10xy + 12y^2 + 5x - 16y - 3 = 0$ represents a pair of straight lines, find the value of $\lambda$.

**Idea / Strategy:** Extract $a, b, c, f, g, h$ carefully (remembering the factor of $2$ in $2hxy$, $2gx$, $2fy$) and solve $\Delta = 0$.

**Solution:**
Comparing with $ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0$:

$$
a = \lambda, \quad b = 12, \quad c = -3, \quad f = -8, \quad g = \frac{5}{2}, \quad h = -5
$$

Substituting into $\Delta = abc + 2fgh - af^2 - bg^2 - ch^2 = 0$:

$$
\lambda(12)(-3) + 2(-8)\left(\frac{5}{2}\right)(-5) - \lambda(64) - 12\left(\frac{25}{4}\right) - (-3)(25) = 0
$$

Simplifying term by term:

$$
-36\lambda + 200 - 64\lambda - 75 + 75 = 0 \implies -100\lambda + 200 = 0 \implies \lambda = 2
$$

### Example 9: Verifying Parallel Lines and Product of Perpendiculars from Origin

**Problem:** Consider the equation $x^2 + 4xy + 4y^2 - 6x - 12y + 5 = 0$.
(a) Verify that it represents a pair of parallel straight lines.
(b) Find the product of the perpendiculars drawn from the origin to these lines.

**Idea / Strategy:** Check both $\Delta = 0$ and $h^2 = ab$ (or $h^2 = ab$ and $bg^2 = af^2$) for parallelism, then use $\frac{|c|}{\sqrt{(a - b)^2 + 4h^2}}$.

**Solution:**
Here $a = 1$, $h = 2$, $b = 4$, $g = -3$, $f = -6$, $c = 5$.

**(a)** Check $h^2 - ab = 2^2 - (1)(4) = 0$, so $h^2 = ab$.
Also check $bg^2 = 4(-3)^2 = 36$ and $af^2 = 1(-6)^2 = 36$, so $bg^2 = af^2$.
Checking $\Delta$:

$$
\Delta = (1)(4)(5) + 2(-6)(-3)(2) - 1(36) - 4(9) - 5(4) = 20 + 72 - 36 - 36 - 20 = 0
$$

Hence, the equation represents a pair of parallel straight lines. (Factoring confirms: $(x + 2y - 1)(x + 2y - 5) = 0$.)

**(b)** Product of perpendiculars from the origin:

$$
p_1 p_2 = \frac{|c|}{\sqrt{(a - b)^2 + 4h^2}} = \frac{|5|}{\sqrt{(1 - 4)^2 + 4(2)^2}} = \frac{5}{\sqrt{9 + 16}} = \frac{5}{5} = 1
$$

---

## Homogenization: Joining Points of Intersection to the Origin

Suppose a straight line $lx + my + n = 0$ ($n \neq 0$) intersects a second-degree curve:

$$
ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0
$$

at two points $P$ and $Q$. How do we find the **combined equation of the lines $OP$ and $OQ$** joining the origin $O(0, 0)$ to $P$ and $Q$ without actually solving for the coordinates of $P$ and $Q$?

### Step-by-Step Derivation

1. From the line equation $lx + my + n = 0$ (with $n \neq 0$), isolate $1$:

$$
\frac{lx + my}{-n} = 1
$$

2. Multiply the linear terms ($2gx + 2fy$) by $1 = \frac{lx + my}{-n}$ and the constant term $c$ by $1^2 = \left(\frac{lx + my}{-n}\right)^2$:

$$
ax^2 + 2hxy + by^2 + 2(gx + fy)\left(\frac{lx + my}{-n}\right) + c\left(\frac{lx + my}{-n}\right)^2 = 0
$$

3. Why does this work?
   - Every point $(x, y)$ that satisfies **both** the curve and the line satisfies $\frac{lx + my}{-n} = 1$, so it automatically satisfies this new equation. Thus, the locus passes through $P$ and $Q$.
   - Every term in the new equation is now of degree $2$ (it is **homogeneous of degree $2$**), so it represents a pair of straight lines passing through the origin $O$.
   - Since two lines through $O$ are uniquely determined by passing through $P$ and $Q$, this equation must be the joint equation of $OP$ and $OQ$.

Multiplying through by $n^2$ gives the expanded form:

$$
(an^2 + 2gln + cl^2)x^2 + 2(hn^2 + gmn + fln + clm)xy + (bn^2 + 2fmn + cm^2)y^2 = 0
$$

### Second-Degree Curve Through Four Intersections

Any second-degree curve passing through the four points of intersection of a second-degree curve $f(x, y) = 0$ and the coordinate axes $xy = 0$ is given by:

$$
f(x, y) + \lambda xy = 0
$$

### Example 10: Chord Subtending a Right Angle at the Origin

**Problem:** The chord $\sqrt{3}y - 2px = 1$ of the curve $py^2 + 1 = 4x$ subtends a right angle at the origin. Find the value of $p$.

**Idea / Strategy:** Homogenize the curve $py^2 - 4x + 1 = 0$ using $\sqrt{3}y - 2px = 1$, then set $\text{coeff. of } x^2 + \text{coeff. of } y^2 = 0$ because the angle at the origin is $90^\circ$.

**Solution:**
Rewrite the curve as $py^2 - 4x + 1 = 0$, and use $\sqrt{3}y - 2px = 1$ to make every term of degree $2$:

$$
py^2 - 4x(\sqrt{3}y - 2px) + (\sqrt{3}y - 2px)^2 = 0
$$

Expand each term:

$$
py^2 - 4\sqrt{3}xy + 8px^2 + 3y^2 - 4\sqrt{3}pxy + 4p^2 x^2 = 0
$$

Group like terms:

$$
(4p^2 + 8p)x^2 - 4\sqrt{3}(1 + p)xy + (p + 3)y^2 = 0
$$

Since the chord subtends a right angle ($90^\circ$) at the origin, the lines $OP$ and $OQ$ are perpendicular:

$$
\text{coeff. of } x^2 + \text{coeff. of } y^2 = 0
$$

$$
(4p^2 + 8p) + (p + 3) = 0 \implies 4p^2 + 9p + 3 = 0
$$

Solving by the quadratic formula:

$$
p = \frac{-9 \pm \sqrt{9^2 - 4(4)(3)}}{2(4)} = \frac{-9 \pm \sqrt{81 - 48}}{8} = \frac{-9 \pm \sqrt{33}}{8}
$$

### Example 11: Curve Through Four Intersections with the Coordinate Axes

**Problem:** Find the equation of the circle passing through the four points of intersection of the curve $x^2 + 5xy + y^2 - 4x - 6y + 3 = 0$ with the coordinate axes ($xy = 0$).

**Idea / Strategy:** Write the family of second-degree curves $f(x, y) + \lambda xy = 0$ and choose $\lambda$ so that the $xy$-term vanishes (required for a circle, along with equal coefficients of $x^2$ and $y^2$).

**Solution:**
Any second-degree curve through the four intersections of $f(x, y) = 0$ and $xy = 0$ is:

$$(x^2 + 5xy + y^2 - 4x - 6y + 3) + \lambda xy = 0$$

$$x^2 + (5 + \lambda)xy + y^2 - 4x - 6y + 3 = 0$$

For this to represent a circle, the coefficient of $x^2$ must equal the coefficient of $y^2$ (both are $1$), and the coefficient of $xy$ must be $0$:

$$5 + \lambda = 0 \implies \lambda = -5$$

Substituting $\lambda = -5$ gives the required circle:

$$x^2 + y^2 - 4x - 6y + 3 = 0$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Homogeneous 2nd-degree equation | $ax^2 + 2hxy + by^2 = 0$ | Represents 2 lines through $(0, 0)$ |
| Sum & product of slopes | $m_1 + m_2 = -\frac{2h}{b}$, $m_1 m_2 = \frac{a}{b}$ | $b \neq 0$ |
| Nature of lines | $h^2 - ab > 0$ (distinct), $= 0$ (coincident), $< 0$ (imaginary) | Real coefficients $a, h, b$ |
| Angle between lines | $\tan\theta = \left\|\frac{2\sqrt{h^2 - ab}}{a + b}\right\|$ | $a + b \neq 0$, $h^2 \geq ab$ |
| Perpendicular lines | $a + b = 0$ | $\text{coeff. of } x^2 + \text{coeff. of } y^2 = 0$ |
| Equally inclined to $x$-axis | $h = 0$ | $\text{coeff. of } xy = 0$ |
| Perpendicular pair through origin | $bx^2 - 2hxy + ay^2 = 0$ | Swap $a, b$ and negate $h$ |
| Product of $\perp$s from $(x_1, y_1)$ | $\frac{\|ax_1^2 + 2hx_1 y_1 + by_1^2\|}{\sqrt{(a - b)^2 + 4h^2}}$ | Lines through $(0, 0)$ |
| Homogeneous degree-$n$ equation | Represents $n$ straight lines through origin | Degree $n$ in $x, y$ |
| Combined angle bisectors | $\frac{x^2 - y^2}{a - b} = \frac{xy}{h}$ | $a \neq b, h \neq 0$ ($x^2 - y^2 = 0$ if $a=b$; $xy = 0$ if $h=0$) |
| General 2nd-degree pair condition | $\Delta = abc + 2fgh - af^2 - bg^2 - ch^2 = 0$ | Necessary & sufficient for pair of lines |
| Parallel lines (general equation) | $\Delta = 0, h^2 = ab$ (or $h^2 = ab, bg^2 = af^2$) | Same slope for both lines |
| Product of $\perp$s from $(0,0)$ | $\frac{\|c\|}{\sqrt{(a - b)^2 + 4h^2}}$ | General pair of lines ($\Delta = 0$) |
| Homogenization with $lx + my + n = 0$ | $ax^2 + 2hxy + by^2 + 2(gx + fy)\left(\frac{lx + my}{-n}\right) + c\left(\frac{lx + my}{-n}\right)^2 = 0$ | $n \neq 0$ (line not through origin) |
| Curve through 4 intersections | $f(x, y) + \lambda xy = 0$ | Intersections of $f(x, y) = 0$ and $xy = 0$ |

---

## Common Mistakes and JEE Traps

| Trap | Wrong Approach | Right Approach |
| :--- | :--- | :--- |
| **Forgetting the factor of $2$ in $2h, 2g, 2f$** | Reading $h = -10, g = 5, f = -16$ from $\lambda x^2 - 10xy + 12y^2 + 5x - 16y - 3 = 0$. | Always divide the coefficients of $xy, x, y$ by $2$: $h = -5, g = \frac{5}{2}, f = -8$. |
| **Assuming $h = 0$ guarantees real lines** | Concluding $x^2 + 4y^2 = 0$ represents two real lines equally inclined to the $x$-axis. | Check $h^2 - ab \geq 0$ first. For $x^2 + 4y^2 = 0$, $h^2 - ab = -4 < 0$, so the lines are imaginary. |
| **Homogenizing when the line passes through the origin** | Dividing by $n = 0$ in $\frac{lx + my}{-n}$ when $lx + my = 0$. | Homogenization requires $n \neq 0$; if $n = 0$, the line already passes through the origin. |
| **Using $a + b = 0$ without checking $\Delta = 0$** | Saying $x^2 - y^2 + 2x + 1 = 0$ is a pair of perpendicular lines because $a + b = 0$. | First verify $\Delta = 0$. If $\Delta \neq 0$, $a + b = 0$ represents a rectangular hyperbola, not a pair of lines. |

---

## Quick Check (Try It Yourself)

**Question 1:** Find the acute angle between the pair of straight lines $x^2 + 4xy + y^2 = 0$.

<details>
<summary>Show Answer & Explanation</summary>

Here $a = 1$, $h = 2$, and $b = 1$. Since $h^2 - ab = 4 - 1 = 3 > 0$ and $a + b = 2 \neq 0$:

$$\tan\theta = \left|\frac{2\sqrt{h^2 - ab}}{a + b}\right| = \left|\frac{2\sqrt{3}}{1 + 1}\right| = \sqrt{3} \implies \theta = 60^\circ$$

</details>

**Question 2:** Find the combined equation of the angle bisectors of $3x^2 - 4xy + 5y^2 = 0$.

<details>
<summary>Show Answer & Explanation</summary>

Here $a = 3$, $h = -2$, and $b = 5$. Since $a \neq b$ and $h \neq 0$, use $\frac{x^2 - y^2}{a - b} = \frac{xy}{h}$:

$$\frac{x^2 - y^2}{3 - 5} = \frac{xy}{-2} \implies \frac{x^2 - y^2}{-2} = \frac{xy}{-2} \implies x^2 - xy - y^2 = 0$$

</details>

**Question 3:** Find the value of $k$ if the chord $x + y = 1$ of the curve $x^2 + y^2 + kx - 2y = 0$ subtends a right angle at the origin.

<details>
<summary>Show Answer & Explanation</summary>

Homogenizing $x^2 + y^2 + kx - 2y = 0$ using $x + y = 1$:

$$x^2 + y^2 + (kx - 2y)(x + y) = 0$$

$$(1 + k)x^2 + (k - 2)xy + (1 - 2)y^2 = 0 \implies (1 + k)x^2 + (k - 2)xy - y^2 = 0$$

For the lines to subtend a right angle at the origin, $\text{coeff. of } x^2 + \text{coeff. of } y^2 = 0$:

$$(1 + k) + (-1) = 0 \implies k = 0$$

</details>

