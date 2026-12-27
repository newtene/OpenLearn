# Equations of a Circle in Various Forms and Axis Intercepts

## Introduction

The circle is the simplest and most symmetric curve in coordinate geometry. Whether you are tracking the circular orbit of a satellite, designing a gear, or solving JEE problems on tangents, chords, and families of curves, everything begins with writing down the **equation of a circle** and reading its **centre**, **radius**, and **axis intercepts** directly from algebra.

Think of a circle as the path traced by the tip of a compass when the sharp needle stays fixed at one point and the pencil swings around at a fixed opening. That single geometric rule constant distance from a fixed point translates cleanly into algebraic equations in several useful forms.

**Prerequisites:**
- Distance formula between two points $(x_1, y_1)$ and $(x_2, y_2)$: $d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$
- Slope of a line through two points and the perpendicularity condition $m_1 m_2 = -1$
- Solving a system of two linear equations and basic quadratic identities (sum and product of roots)

---

## Definition of a Circle (Locus Perspective)

A **circle** is the locus of a point in a plane whose distance from a fixed point is always constant.

- The **fixed point** is called the **centre** of the circle.
- The **constant distance** is called the **radius** of the circle (usually denoted by $r > 0$).

Because a circle is defined by a distance condition, we use the distance formula to turn this geometric definition into an algebraic equation.

---

## Standard Forms of a Circle

### Form 1: Centre at the Origin and Radius $r$

Let the centre be the origin $O(0, 0)$ and let $P(x, y)$ be any point on the circle of radius $r$. By the distance formula, the distance $OP$ equals $r$:

![Circle centred at the origin in a Cartesian coordinate system](assets/circle-origin.webp)
*Figure: A circle centred at the origin $(0, 0)$ in the Cartesian plane, illustrating $x^2 + y^2 = r^2$.*

$$
\sqrt{(x - 0)^2 + (y - 0)^2} = r
$$

Squaring both sides gives the **standard equation centred at the origin**:

$$
x^2 + y^2 = r^2
$$

#### Example 1: Circle Centred at the Origin

Find the equation of a circle centred at $(0, 0)$ that passes through the point $(3, -4)$.

**Idea / Strategy:** Since the centre is at the origin, the equation has the form $x^2 + y^2 = r^2$. We find $r^2$ directly using the distance from $(0, 0)$ to $(3, -4)$.

1. Compute the square of the radius:
   

$$
r^2 = (3 - 0)^2 + (-4 - 0)^2 = 9 + 16 = 25
$$

2. Substitute $r^2 = 25$ into $x^2 + y^2 = r^2$:
   

$$
x^2 + y^2 = 25
$$

3. Domain check: Since $r^2 = 25 > 0$, this represents a valid real circle of radius $r = 5$.

---

### Form 2: Centre $(h, k)$ and Radius $r$ (Centre-Radius Form)

Now shift the centre from the origin to any fixed point $C(h, k)$. For any point $P(x, y)$ on the circle, the distance $CP$ equals $r$:

![Circle shifted away from the origin in the xy-plane](assets/circle-shifted-center.webp)
*Figure: A circle in the $xy$-plane with a shifted centre $(h, k)$ away from the origin, illustrating $(x - h)^2 + (y - k)^2 = r^2$.*

$$
\sqrt{(x - h)^2 + (y - k)^2} = r
$$

Squaring both sides gives the **centre-radius form**:

$$
(x - h)^2 + (y - k)^2 = r^2
$$

This is the most direct form to use whenever you know the centre and radius, or when you can find the centre as the intersection of two diameters or two normals.

#### Example 2: Circle with Centre $(0, 3)$ and Radius $3$

Find the equation of the circle whose centre is $(0, 3)$ and radius is $3$.

**Idea / Strategy:** Substitute $(h, k) = (0, 3)$ and $r = 3$ directly into the centre-radius form $(x - h)^2 + (y - k)^2 = r^2$, then expand.

1. Substitute the given values:
   

$$
(x - 0)^2 + (y - 3)^2 = 3^2
$$

2. Expand $(y - 3)^2$:
   

$$
x^2 + y^2 - 6y + 9 = 9
$$

3. Simplify:
   

$$
x^2 + y^2 - 6y = 0
$$

4. Edge-case check: Since $h = 0$ and $k = r = 3$, the circle passes through the origin $(0, 0)$ and touches the $x$-axis at $(0, 0)$.

#### Example 3: Circle Defined by Two Diameters and a Point

Find the equation of the circle which passes through $(1, -1)$ and two of its diameters are $x + 2y - 5 = 0$ and $x - y + 1 = 0$.

**Idea / Strategy:** Every diameter of a circle passes through its centre. Therefore, the intersection point of any two distinct diameters gives the centre $(h, k)$. Once we have the centre, the distance from the centre to $(1, -1)$ gives the radius $r$.

1. Solve the system of two diameter equations simultaneously:
   

$$
x + 2y - 5 = 0
$$

   

$$
x - y + 1 = 0
$$

2. Subtract the second equation from the first:
   

$$
(x + 2y - 5) - (x - y + 1) = 0 \implies 3y - 6 = 0 \implies y = 2
$$

3. Substitute $y = 2$ into $x - y + 1 = 0$:
   

$$
x - 2 + 1 = 0 \implies x = 1
$$

   So the centre is $(h, k) = (1, 2)$.
4. Find the radius $r$ using the point $(1, -1)$ on the circle:
   

$$
r = \sqrt{(1 - 1)^2 + (2 - (-1))^2} = \sqrt{0 + 3^2} = 3
$$

5. Write the equation in centre-radius form and expand:
   

$$
(x - 1)^2 + (y - 2)^2 = 3^2
$$

   

$$
x^2 - 2x + 1 + y^2 - 4y + 4 = 9
$$

   

$$
x^2 + y^2 - 2x - 4y - 4 = 0
$$

6. Verification: Check that $(1, -1)$ satisfies $1 + 1 - 2 + 4 - 4 = 0$.

#### Example 4: Circle Defined by Two Normals and Radius

Two normals of a circle are $2x + 3y = 5$ and $3x - 4y + 1 = 0$. Find its equation if its radius is $2$.

**Idea / Strategy:** A normal to a circle always passes through the centre of the circle. Thus, the intersection of the two normals gives the centre $(h, k)$.

1. Solve the two normal equations:
   

$$
2x + 3y = 5
$$

   

$$
3x - 4y = -1
$$

2. Multiply the first equation by $3$ and the second by $2$:
   

$$
6x + 9y = 15
$$

   

$$
6x - 8y = -2
$$

3. Subtract the second from the first:
   

$$
17y = 17 \implies y = 1
$$

4. Substitute $y = 1$ into $2x + 3y = 5$:
   

$$
2x + 3(1) = 5 \implies 2x = 2 \implies x = 1
$$

   So the centre is $(1, 1)$.
5. With radius $r = 2$, the equation of the circle is:
   

$$
(x - 1)^2 + (y - 1)^2 = 2^2
$$

   

$$
(x - 1)^2 + (y - 1)^2 = 4
$$

---

## General Equation of a Circle

### Deriving Centre, Radius, and Nature of the Circle

Start with the centre-radius form and expand it:

$$
(x - h)^2 + (y - k)^2 = r^2
$$

$$
x^2 + y^2 - 2hx - 2ky + (h^2 + k^2 - r^2) = 0
$$

Now set $g = -h$, $f = -k$, and $c = h^2 + k^2 - r^2$. Substituting these gives the **general equation of a circle**:

$$
x^2 + y^2 + 2gx + 2fy + c = 0
$$

From the substitutions $h = -g$, $k = -f$, and $r^2 = h^2 + k^2 - c$, we immediately read off:

- **Centre:** $(-g, -f) = \left(-\frac{\text{coeff. of } x}{2},\ -\frac{\text{coeff. of } y}{2}\right)$
- **Radius:** $r = \sqrt{g^2 + f^2 - c}$

The sign of the expression $g^2 + f^2 - c$ determines whether the equation actually describes a real circle:

| Condition | Radius $r$ | Geometric Meaning |
| :--- | :--- | :--- |
| $g^2 + f^2 - c > 0$ | Real and positive ($r > 0$) | **Real circle** with centre $(-g, -f)$ |
| $g^2 + f^2 - c = 0$ | Zero ($r = 0$) | **Point circle** consisting only of the single point $(-g, -f)$ |
| $g^2 + f^2 - c < 0$ | Imaginary | **Imaginary circle** with real centre $(-g, -f)$ (no real points satisfy the equation) |

**General Second-Degree Equation Condition:**
Every second-degree equation in $x$ and $y$,

$$
ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0
$$

represents a circle if and only if:
1. **Coefficient of $x^2$ equals coefficient of $y^2$** (and is non-zero): $a = b \neq 0$
2. **Coefficient of $xy$ is zero:** $h = 0$

Before reading off $(-g, -f)$, always divide the entire equation by $a$ so that the coefficients of $x^2$ and $y^2$ are both $1$.

#### Example 5: Identifying Centre, Radius, and Validity from a General Equation

Find the centre and radius of the equation $2x^2 + 2y^2 - 8x + 12y + 26 = 0$, and determine the nature of the circle.

**Idea / Strategy:** First divide by $2$ to make the coefficients of $x^2$ and $y^2$ equal to $1$. Then compare with $x^2 + y^2 + 2gx + 2fy + c = 0$ and check $g^2 + f^2 - c$.

1. Divide the entire equation by $2$:
   

$$
x^2 + y^2 - 4x + 6y + 13 = 0
$$

2. Match coefficients:
   

$$
2g = -4 \implies g = -2, \quad 2f = 6 \implies f = 3, \quad c = 13
$$

3. Find the centre:
   

$$
\text{Centre} = (-g, -f) = (2, -3)
$$

4. Compute $g^2 + f^2 - c$:
   

$$
g^2 + f^2 - c = (-2)^2 + 3^2 - 13 = 4 + 9 - 13 = 0
$$

5. Since $g^2 + f^2 - c = 0$, the radius is $r = 0$. Therefore, the equation represents a **point circle** at $(2, -3)$.

#### Example 6: Second-Degree Equation Representing a Circle

For what values of $\lambda$ and $\mu$ does the equation $(\lambda - 1)x^2 + (\mu + 2)xy + 3y^2 - 6x + 12y - 1 = 0$ represent a real circle? Also find its centre and radius.

**Idea / Strategy:** Apply the two conditions for a general second-degree equation to represent a circle: coefficient of $x^2$ equals coefficient of $y^2$, and coefficient of $xy$ is zero. Then verify $g^2 + f^2 - c > 0$.

1. Set the coefficient of $xy$ to zero:
   

$$
\mu + 2 = 0 \implies \mu = -2
$$

2. Equate the coefficients of $x^2$ and $y^2$:
   

$$
\lambda - 1 = 3 \implies \lambda = 4
$$

3. Substitute $\lambda = 4$ and $\mu = -2$ into the equation:
   

$$
3x^2 + 3y^2 - 6x + 12y - 1 = 0
$$

4. Divide by $3$ to put it into standard general form:
   

$$
x^2 + y^2 - 2x + 4y - \frac{1}{3} = 0
$$

5. Read off $g = -1$, $f = 2$, $c = -\frac{1}{3}$:
   

$$
\text{Centre} = (-g, -f) = (1, -2)
$$

   

$$
r = \sqrt{(-1)^2 + 2^2 - \left(-\frac{1}{3}\right)} = \sqrt{1 + 4 + \frac{1}{3}} = \sqrt{\frac{16}{3}} = \frac{4}{\sqrt{3}}
$$

6. Domain check: Since $g^2 + f^2 - c = \frac{16}{3} > 0$, this is indeed a real circle.

---

## Diameter Form of a Circle

### Derivation Using Angle in a Semicircle and Least-Radius Property

Suppose $A(x_1, y_1)$ and $B(x_2, y_2)$ are the endpoints of a diameter of a circle, and $P(x, y)$ is any point on the circle.

![Right angle inscribed in a semicircle over diameter AB](assets/thales-semicircle-diameter.webp)
*Figure: Every point on a circle over diameter $AB$ forms a $90^\circ$ angle with $A$ and $B$, which directly yields the diameter form.*

By elementary geometry, the **angle in a semicircle is a right angle**, so $\angle APB = 90^\circ$. Therefore, $PA \perp PB$, which means the product of their slopes is $-1$:

$$
(\text{Slope of } PA) \cdot (\text{Slope of } PB) = -1
$$

$$
\left(\frac{y - y_1}{x - x_1}\right)\left(\frac{y - y_2}{x - x_2}\right) = -1
$$

Multiplying through by $(x - x_1)(x - x_2)$ and rearranging gives the **diameter form**:

$$
(x - x_1)(x - x_2) + (y - y_1)(y - y_2) = 0
$$

Notice two key properties of this form:
- Even at $P = A$ or $P = B$ (where a slope would be undefined), the product equation $(x - x_1)(x - x_2) + (y - y_1)(y - y_2) = 0$ still holds ($0 = 0$).
- Among all circles passing through $(x_1, y_1)$ and $(x_2, y_2)$, the circle with $AB$ as its diameter is the **circle of least radius**, because any chord $AB$ has length $\le 2r$, so $r \ge \frac{AB}{2}$, with equality only when $AB$ is a diameter.

#### Example 7: Circle with Diameter Endpoints Given by Quadratic Roots

The abscissae of two points $A(x_1, y_1)$ and $B(x_2, y_2)$ satisfy $x_1 + x_2 = a$ and $x_1 x_2 = b$, while their ordinates satisfy $y_1 + y_2 = b$ and $y_1 y_2 = a$. Find the equation of the circle on $AB$ as diameter.

**Idea / Strategy:** Expand the diameter form $(x - x_1)(x - x_2) + (y - y_1)(y - y_2) = 0$ in terms of the symmetric sums $x_1 + x_2$, $y_1 + y_2$ and products $x_1 x_2$, $y_1 y_2$, then substitute directly.

1. Write the diameter form:
   

$$
(x - x_1)(x - x_2) + (y - y_1)(y - y_2) = 0
$$

2. Expand both products:
   

$$
x^2 - (x_1 + x_2)x + x_1 x_2 + y^2 - (y_1 + y_2)y + y_1 y_2 = 0
$$

   

$$
x^2 + y^2 - (x_1 + x_2)x - (y_1 + y_2)y + x_1 x_2 + y_1 y_2 = 0
$$

3. Substitute $x_1 + x_2 = a$, $x_1 x_2 = b$, $y_1 + y_2 = b$, and $y_1 y_2 = a$:
   

$$
x^2 + y^2 - ax - by + a + b = 0
$$

4. Note: This represents a real circle provided $\left(\frac{a}{2}\right)^2 + \left(\frac{b}{2}\right)^2 - (a + b) > 0$.

---

## Intercepts Made by a Circle on the Coordinate Axes

### Formulas and Geometric Cases ($x$-axis and $y$-axis)

Consider the general circle $x^2 + y^2 + 2gx + 2fy + c = 0$, which has centre $C(-g, -f)$ and radius $r = \sqrt{g^2 + f^2 - c}$.

**Derivation for the $x$-axis intercept:**
Let the circle meet the $x$-axis at $A$ and $B$. Drop a perpendicular $CD$ from the centre $C(-g, -f)$ to the $x$-axis. Since the perpendicular from the centre bisects the chord, $AB = 2AD$, and the length of the perpendicular is $CD = |-f| = |f|$.

By the Pythagorean theorem in right triangle $CDA$:

$$
AD = \sqrt{r^2 - CD^2} = \sqrt{r^2 - f^2} = \sqrt{(g^2 + f^2 - c) - f^2} = \sqrt{g^2 - c}
$$

Therefore:
- **Length of $x$-intercept:** $2\sqrt{g^2 - c}$
- **Length of $y$-intercept (by symmetry):** $2\sqrt{f^2 - c}$

You can also see this algebraically by setting $y = 0$ in $x^2 + y^2 + 2gx + 2fy + c = 0$, which gives $x^2 + 2gx + c = 0$. The difference between its roots $x_1$ and $x_2$ is $|x_1 - x_2| = \sqrt{(x_1 + x_2)^2 - 4x_1 x_2} = \sqrt{4g^2 - 4c} = 2\sqrt{g^2 - c}$.

| Condition ($x$-axis) | $x$-intercept | Geometric Interpretation |
| :--- | :--- | :--- |
| $g^2 > c$ | $2\sqrt{g^2 - c} > 0$ | Circle **cuts the $x$-axis at two distinct points** |
| $g^2 = c$ | $0$ | Circle **touches (is tangent to) the $x$-axis** at $(-g, 0)$ |
| $g^2 < c$ | Not real | Circle **does not meet the $x$-axis** (lies completely above or below it) |

By exact symmetry, for the $y$-axis: $f^2 > c$ means two distinct intersections, $f^2 = c$ means the circle touches the $y$-axis at $(0, -f)$, and $f^2 < c$ means it does not meet the $y$-axis.

#### Example 8: Circle Touching the $x$-axis at $(1, 0)$ and Passing Through $(2, 3)$

The length of the diameter of the circle which touches the $x$-axis at the point $(1, 0)$ and passes through the point $(2, 3)$ is:
(A) $\frac{5}{3}$
(B) $\frac{10}{3}$
(C) $\frac{3}{5}$
(D) $\frac{6}{5}$

**Idea / Strategy:** Because the circle touches the $x$-axis at $M(1, 0)$, the radius drawn to $(1, 0)$ is perpendicular to the $x$-axis. Hence, the centre lies on the vertical line $x = 1$, so we can write the centre as $C(1, \beta)$ and the radius as $|\beta|$.

1. Let the centre be $C(1, \beta)$. Since $(2, 3)$ has a positive $y$-coordinate and the circle touches the $x$-axis, the circle lies above the $x$-axis, so $r = \beta > 0$.
2. Equate $CP^2 = r^2$ for $P(2, 3)$:
   

$$
(2 - 1)^2 + (3 - \beta)^2 = \beta^2
$$

3. Expand and simplify:
   

$$
1 + 9 - 6\beta + \beta^2 = \beta^2
$$

   

$$
10 - 6\beta = 0 \implies \beta = \frac{10}{6} = \frac{5}{3}
$$

4. Thus, the radius is $r = \frac{5}{3}$, and the diameter is:
   

$$
\text{Diameter} = 2r = \frac{10}{3}
$$

   **Answer:** **(B)**

#### Example 9: Circle Touching the $x$-axis at $(3, 0)$ and Passing Through $(1, -2)$

The circle passing through $(1, -2)$ and touching the axis of $x$ at $(3, 0)$ also passes through the point:
(A) $(-5, 2)$
(B) $(2, -5)$
(C) $(5, -2)$
(D) $(-2, 5)$

**Idea / Strategy:** Since the circle touches the $x$-axis at $(3, 0)$ and passes through $(1, -2)$ (which lies below the $x$-axis), the circle lies completely below the $x$-axis. So its centre is $(3, -r)$ where $r > 0$ is the radius.

1. Write the equation of the circle with centre $(3, -r)$ and radius $r$:
   

$$
(x - 3)^2 + (y + r)^2 = r^2
$$

2. Substitute the point $(1, -2)$ on the circle:
   

$$
(1 - 3)^2 + (-2 + r)^2 = r^2
$$

3. Expand and solve for $r$:
   

$$
4 + (4 - 4r + r^2) = r^2
$$

   

$$
8 - 4r = 0 \implies r = 2
$$

4. Substitute $r = 2$ back to get the circle's equation:
   

$$
(x - 3)^2 + (y + 2)^2 = 4
$$

5. Test the given options: For $(5, -2)$,
   

$$
(5 - 3)^2 + (-2 + 2)^2 = 2^2 + 0 = 4
$$

   which satisfies the equation.
   **Answer:** **(C)**

#### Example 10: Locus of the Centre for Fixed Axis Intercepts

Find the locus of the centre of the circle whose $x$ and $y$ intercepts are $a$ and $b$ respectively.

**Idea / Strategy:** Express the $x$- and $y$-intercepts of the general circle $x^2 + y^2 + 2gx + 2fy + c = 0$ in terms of $g, f, c$, and eliminate $c$ to relate the centre coordinates $(-g, -f)$.

1. Let the circle be $x^2 + y^2 + 2gx + 2fy + c = 0$, with centre $(h, k) = (-g, -f)$.
2. Use the $x$-intercept formula:
   

$$
2\sqrt{g^2 - c} = a \implies g^2 - c = \frac{a^2}{4}
$$

3. Use the $y$-intercept formula:
   

$$
2\sqrt{f^2 - c} = b \implies f^2 - c = \frac{b^2}{4}
$$

4. Subtract the second equation from the first to eliminate $c$:
   

$$
(g^2 - c) - (f^2 - c) = \frac{a^2}{4} - \frac{b^2}{4}
$$

   

$$
g^2 - f^2 = \frac{a^2 - b^2}{4}
$$

5. Replace $(-g, -f)$ with $(x, y)$ (since $(-g)^2 = x^2$ and $(-f)^2 = y^2$):
   

$$
x^2 - y^2 = \frac{a^2 - b^2}{4}
$$

#### Example 11: Locus of the Centroid of $\triangle OAB$ for a Circle Through the Origin

If a circle of constant radius $3k$ passes through the origin and meets the axes at $A$ and $B$, the locus of the centroid of the triangle $OAB$ is the circle:
(A) $x^2 + y^2 = k^2$
(B) $x^2 + y^2 + k^2 = 0$
(C) $x^2 + y^2 + 4k^2 = 0$
(D) $x^2 + y^2 = 4k^2$

**Idea / Strategy:** A circle passing through the origin has $c = 0$. Find the $x$- and $y$-intercepts $A$ and $B$ in terms of $g$ and $f$, write the centroid coordinates $(h, m)$ of $\triangle OAB$, and use the constant radius condition $\sqrt{g^2 + f^2} = 3k$ to eliminate $g$ and $f$.

1. Since the circle passes through $(0, 0)$, its constant term is $c = 0$:
   

$$
x^2 + y^2 + 2gx + 2fy = 0
$$

2. Its radius is given as $3k$:
   

$$
\sqrt{g^2 + f^2} = 3k \implies g^2 + f^2 = 9k^2
$$

3. Find the axis intercepts $A$ (on $x$-axis, $y = 0$) and $B$ (on $y$-axis, $x = 0$):
   - Setting $y = 0$ gives $x^2 + 2gx = 0 \implies x = 0$ or $x = -2g$, so $A = (-2g, 0)$.
   - Setting $x = 0$ gives $y^2 + 2fy = 0 \implies y = 0$ or $y = -2f$, so $B = (0, -2f)$.
4. Let the centroid of $\triangle OAB$ be $(X, Y)$:
   

$$
X = \frac{0 + (-2g) + 0}{3} = -\frac{2g}{3}, \quad Y = \frac{0 + 0 + (-2f)}{3} = -\frac{2f}{3}
$$

5. Solve for $g$ and $f$:
   

$$
g = -\frac{3X}{2}, \quad f = -\frac{3Y}{2}
$$

6. Substitute into $g^2 + f^2 = 9k^2$:
   

$$
\frac{9}{4}(X^2 + Y^2) = 9k^2 \implies X^2 + Y^2 = 4k^2
$$

7. Replacing $(X, Y)$ with $(x, y)$, the required locus is:
   

$$
x^2 + y^2 = 4k^2
$$

   **Answer:** **(D)**

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Circle centred at origin | $x^2 + y^2 = r^2$ | Radius $r > 0$ |
| Centre-radius form | $(x - h)^2 + (y - k)^2 = r^2$ | Centre $(h, k)$, radius $r > 0$ |
| General equation | $x^2 + y^2 + 2gx + 2fy + c = 0$ | Centre $(-g, -f)$, radius $\sqrt{g^2 + f^2 - c}$ |
| Nature of general equation | $g^2 + f^2 - c > 0$ (real), $= 0$ (point), $< 0$ (imaginary) | Real centre $(-g, -f)$ in all cases |
| Second-degree circle test | $ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0$ | $a = b \neq 0$ and $h = 0$ |
| Diameter form | $(x - x_1)(x - x_2) + (y - y_1)(y - y_2) = 0$ | Endpoints $(x_1, y_1), (x_2, y_2)$; least-radius circle |
| Intercept on $x$-axis | $2\sqrt{g^2 - c}$ | $g^2 > c$ (cuts), $g^2 = c$ (touches), $g^2 < c$ (no intersection) |
| Intercept on $y$-axis | $2\sqrt{f^2 - c}$ | $f^2 > c$ (cuts), $f^2 = c$ (touches), $f^2 < c$ (no intersection) |

---

## Common Mistakes and JEE Traps

1. **Forgetting to divide by the leading coefficient before finding the centre:**
   - **Wrong:** For $3x^2 + 3y^2 - 6x + 12y - 1 = 0$, taking $2g = -6 \implies \text{centre } = (3, -6)$.
   - **Right:** Divide by $3$ first to get $x^2 + y^2 - 2x + 4y - \frac{1}{3} = 0$, giving $\text{centre } = (1, -2)$.

2. **Sign error on the centre $(-g, -f)$:**
   - **Wrong:** Reading the centre of $x^2 + y^2 + 4x - 6y + 9 = 0$ as $(2, -3)$.
   - **Right:** $2g = 4 \implies g = 2$ and $2f = -6 \implies f = -3$, so the centre is $(-g, -f) = (-2, 3)$.

3. **Assuming every $x^2 + y^2 + 2gx + 2fy + c = 0$ is a real circle:**
   - **Wrong:** Writing a radius without checking $g^2 + f^2 - c$.
   - **Right:** Always check $g^2 + f^2 - c$: if it is $0$, it is a point circle; if it is negative, the circle is imaginary with no real points.

4. **Confusing $g^2 - c$ with $f^2 - c$ for axis intercepts:**
   - **Wrong:** Using $2\sqrt{f^2 - c}$ for the $x$-axis intercept.
   - **Right:** The $x$-intercept uses $g$ ($2\sqrt{g^2 - c}$) and the $y$-intercept uses $f$ ($2\sqrt{f^2 - c}$).

---

## Quick Check (Try It Yourself)

1. Determine whether the equation $x^2 + y^2 - 6x + 8y + 30 = 0$ represents a real circle, a point circle, or an imaginary circle, and state its centre.

<details>
<summary>Show Answer & Explanation</summary>

Comparing with $x^2 + y^2 + 2gx + 2fy + c = 0$, we have $g = -3$, $f = 4$, and $c = 30$.

$$\text{Centre} = (-g, -f) = (3, -4)$$

$$g^2 + f^2 - c = (-3)^2 + 4^2 - 30 = 9 + 16 - 30 = -5 < 0$$

Since $g^2 + f^2 - c < 0$, the equation represents an **imaginary circle with real centre $(3, -4)$**.

</details>

2. Find the equation of the circle of least radius passing through the points $(-1, 3)$ and $(5, -1)$.

<details>
<summary>Show Answer & Explanation</summary>

The circle of least radius passing through two given points is the circle having the segment joining them as its diameter. Using the diameter form:

$$(x - (-1))(x - 5) + (y - 3)(y - (-1)) = 0$$

$$(x + 1)(x - 5) + (y - 3)(y + 1) = 0$$

$$(x^2 - 4x - 5) + (y^2 - 2y - 3) = 0$$

$$x^2 + y^2 - 4x - 2y - 8 = 0$$

</details>

3. Find the length of the $x$-intercept and $y$-intercept made by the circle $x^2 + y^2 - 10x + 6y + 9 = 0$.

<details>
<summary>Show Answer & Explanation</summary>

Here $2g = -10 \implies g = -5$, $2f = 6 \implies f = 3$, and $c = 9$.

- **$x$-intercept:**
  $$2\sqrt{g^2 - c} = 2\sqrt{(-5)^2 - 9} = 2\sqrt{25 - 9} = 2\sqrt{16} = 8$$

- **$y$-intercept:**
  $$2\sqrt{f^2 - c} = 2\sqrt{3^2 - 9} = 2\sqrt{9 - 9} = 0$$

The circle cuts the $x$-axis in a chord of length $8$ and **touches the $y$-axis** at $(0, -3)$.

</details>

