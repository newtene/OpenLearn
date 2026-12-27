# Rectangular Hyperbola

## Introduction

A **rectangular hyperbola** (also called an **equilateral hyperbola**) is the most symmetric member of the hyperbola family the hyperbolic counterpart to a circle among ellipses. Whenever a hyperbola has equal transverse and conjugate axes ($b = a$), its asymptotes become perpendicular ($90^\circ$ apart). Rotating the coordinate axes by $45^\circ$ aligns the asymptotes with the $x$-axis and $y$-axis, transforming the equation into the remarkably compact form $xy = c^2$ (or $xy = -c^2$).

For JEE Main and JEE Advanced, rectangular hyperbolas appear frequently because the algebraic equation $xy = c^2$ admits a rational parametric representation $\left(ct, \frac{c}{t}\right)$ without any trigonometric functions. This makes chord, tangent, normal, co-normal, and triangle orthocentre problems fast and clean provided you know how to switch smoothly between Cartesian and parametric forms.

**Prerequisites:**
- Standard hyperbola $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ (centre, vertices, foci, directrices, latus rectum, eccentricity).
- Equations of asymptotes, auxiliary circle, director circle, and $T = 0$, $T = S_1$ rules.
- Rotation of coordinate axes by an angle $\theta$.

---

## Definition and Rotation of Axes

A hyperbola is called a **rectangular hyperbola** if the length of its transverse axis equals the length of its conjugate axis:

![Rectangular hyperbola x^2 - y^2 = 1 and its conjugate sharing perpendicular asymptotes](assets/conjugate-hyperbolas.webp)
*Figure: A rectangular hyperbola and its conjugate hyperbola sharing the perpendicular asymptotes y = x and y = -x.*

$$
2b = 2a \implies b = a
$$

Substituting $b = a$ into the eccentricity relation $e = \sqrt{1 + \frac{b^2}{a^2}}$ gives:

$$
e = \sqrt{1 + \frac{a^2}{a^2}} = \sqrt{2}
$$

For a standard hyperbola $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$, the asymptotes are $\frac{x}{a} \pm \frac{y}{b} = 0$. When $b = a$, the equation becomes:

$$
x^2 - y^2 = a^2
$$

Its asymptotes are $y = x$ (slope $m_1 = 1$) and $y = -x$ (slope $m_2 = -1$). Since $m_1 m_2 = -1$, the asymptotes are **perpendicular** to each other.

**Key Properties:**
- **Equilateral hyperbola $\iff$ Rectangular hyperbola:** Both terms refer to the exact same curve ($b = a$).
- **Conjugate of an equilateral hyperbola:** If a hyperbola is equilateral, its conjugate hyperbola is also equilateral, because interchanging $a$ and $b$ still leaves $a = b$ and $e = \sqrt{2}$.

### Rotating $x^2 - y^2 = a^2$ to $xy = \pm c^2$

If we rotate the coordinate axes about the origin $(0, 0)$ by an angle $-\frac{\pi}{4}$ (clockwise by $45^\circ$) or $+\frac{\pi}{4}$ (counter-clockwise by $45^\circ$), the asymptotes $y = \pm x$ become the new coordinate axes.

Let $(X, Y)$ be the coordinates in the rotated frame.

**Case 1: Rotation by $\theta = -\frac{\pi}{4}$**

$$
x = X\cos\left(-\frac{\pi}{4}\right) - Y\sin\left(-\frac{\pi}{4}\right) = \frac{X + Y}{\sqrt{2}}
$$

$$
y = X\sin\left(-\frac{\pi}{4}\right) + Y\cos\left(-\frac{\pi}{4}\right) = \frac{-X + Y}{\sqrt{2}}
$$

Substituting into $x^2 - y^2 = a^2$:

$$
\left(\frac{X + Y}{\sqrt{2}}\right)^2 - \left(\frac{Y - X}{\sqrt{2}}\right)^2 = a^2
$$

$$
\frac{(X^2 + 2XY + Y^2) - (Y^2 - 2XY + X^2)}{2} = a^2 \implies 2XY = a^2 \implies XY = \frac{a^2}{2}
$$

Setting $c^2 = \frac{a^2}{2}$ (so $a = \sqrt{2}c$) and renaming $(X, Y) \to (x, y)$, we obtain:

$$
xy = c^2
$$

**Case 2: Rotation by $\theta = +\frac{\pi}{4}$**

$$
x = \frac{X - Y}{\sqrt{2}}, \quad y = \frac{X + Y}{\sqrt{2}}
$$

Substituting into $x^2 - y^2 = a^2$ gives $-2XY = a^2$, which reduces to:

$$
xy = -\frac{a^2}{2} \implies xy = -c^2
$$

In both $xy = c^2$ and $xy = -c^2$, the **asymptotes are the coordinate axes** ($x = 0$ and $y = 0$).

### Example 1: Angle Between Asymptotes and Conjugate Eccentricity

Show that for any rectangular hyperbola, the angle between its asymptotes is $90^\circ$, and find the eccentricity of its conjugate hyperbola.

**Idea / Strategy:** Use the formula $e = \sec\theta$ where $2\theta$ is the angle between the asymptotes, and the conjugate eccentricity identity $\frac{1}{e_1^2} + \frac{1}{e_2^2} = 1$.

**Step 1:** For a rectangular hyperbola, $b = a$, so its eccentricity is:

$$
e_1 = \sqrt{1 + \frac{b^2}{a^2}} = \sqrt{2}
$$

**Step 2:** Since $e_1 = \sec\theta$ where $2\theta$ is the angle between the asymptotes:

$$
\sec\theta = \sqrt{2} \implies \theta = 45^\circ \implies 2\theta = 90^\circ
$$

Thus, the asymptotes are perpendicular.

**Step 3:** If $e_2$ is the eccentricity of the conjugate hyperbola, then:

$$
\frac{1}{e_1^2} + \frac{1}{e_2^2} = 1 \implies \frac{1}{2} + \frac{1}{e_2^2} = 1 \implies \frac{1}{e_2^2} = \frac{1}{2} \implies e_2 = \sqrt{2}
$$

Hence, the conjugate hyperbola is also equilateral with eccentricity $\sqrt{2}$.

### Example 2: Transforming $x^2 - y^2 = 18$ by Axis Rotation

Find the transformed equation of the rectangular hyperbola $x^2 - y^2 = 18$ when the coordinate axes are rotated about the origin by $-\frac{\pi}{4}$.

**Idea / Strategy:** Identify $a^2$ and use $c^2 = \frac{a^2}{2}$, or substitute the rotation equations directly.

**Step 1:** Compare $x^2 - y^2 = 18$ with $x^2 - y^2 = a^2$, giving $a^2 = 18$.

**Step 2:** Under a rotation of $-\frac{\pi}{4}$, $x = \frac{X + Y}{\sqrt{2}}$ and $y = \frac{-X + Y}{\sqrt{2}}$:

$$
\frac{(X + Y)^2 - (Y - X)^2}{2} = 18 \implies 2XY = 18 \implies XY = 9
$$

So the equation in the new coordinates is $xy = 9$ (with $c = 3$).

---

## Complete Parameters of $xy = c^2$

Because $xy = c^2$ is obtained by rotating $x^2 - y^2 = a^2$ (with $a = \sqrt{2}c$) by $-\frac{\pi}{4}$, every geometric feature of $x^2 - y^2 = a^2$ rotates into a corresponding feature of $xy = c^2$ (assuming $c > 0$):

![Rectangular hyperbola showing foci, directrices, asymptotes, and centre](assets/hyperbola-asymptotes.webp)
*Figure: Key geometric elements of a rectangular hyperbola: centre C, foci F1 and F2, directrices D1 and D2, and perpendicular asymptotes.*

| Parameter | Formula for $xy = c^2$ ($c > 0$) | Formula for $xy = -c^2$ ($c > 0$) |
| :--- | :--- | :--- |
| **Eccentricity** | $e = \sqrt{2}$ | $e = \sqrt{2}$ |
| **Asymptotes** | $x = 0$ and $y = 0$ | $x = 0$ and $y = 0$ |
| **Transverse Axis** | $y = x$ | $y = -x$ |
| **Conjugate Axis** | $y = -x$ | $y = x$ |
| **Centre** | $(0, 0)$ | $(0, 0)$ |
| **Vertices** | $(c, c)$ and $(-c, -c)$ | $(c, -c)$ and $(-c, c)$ |
| **Foci** | $(c\sqrt{2}, c\sqrt{2})$ and $(-c\sqrt{2}, -c\sqrt{2})$ | $(c\sqrt{2}, -c\sqrt{2})$ and $(-c\sqrt{2}, c\sqrt{2})$ |
| **Length of Latus Rectum** | $\frac{2b^2}{a} = 2a = 2\sqrt{2}c$ | $2\sqrt{2}c$ |
| **Auxiliary Circle** | $x^2 + y^2 = 2c^2$ | $x^2 + y^2 = 2c^2$ |
| **Director Circle** | $x^2 + y^2 = 0$ | $x^2 + y^2 = 0$ |
| **Directrices** | $x + y = \pm \sqrt{2}c$ | $x - y = \pm \sqrt{2}c$ |

**Why these formulas hold:**
- **Vertices:** Along the transverse axis $y = x$, substituting $y = x$ into $xy = c^2$ gives $x^2 = c^2 \implies x = \pm c$, yielding $(c, c)$ and $(-c, -c)$.
- **Foci:** Distance from centre to each focus is $ae = (\sqrt{2}c)(\sqrt{2}) = 2c$. Moving a distance $2c$ along $y = x$ (unit vector $\left(\frac{1}{\sqrt{2}}, \frac{1}{\sqrt{2}}\right)$) gives $(\pm c\sqrt{2}, \pm c\sqrt{2})$.
- **Directrices:** Each directrix is perpendicular to the transverse axis $y = x$ (so its equation is $x + y = k$) at a distance $\frac{a}{e} = \frac{\sqrt{2}c}{\sqrt{2}} = c$ from $(0, 0)$:
  

$$
\frac{|k|}{\sqrt{1^2 + 1^2}} = c \implies k = \pm \sqrt{2}c \implies x + y = \pm \sqrt{2}c
$$

- **Auxiliary & Director Circles:** Since $a^2 = 2c^2$ and $b^2 = a^2 = 2c^2$, the auxiliary circle $x^2 + y^2 = a^2$ is $x^2 + y^2 = 2c^2$, and the director circle $x^2 + y^2 = a^2 - b^2$ is $x^2 + y^2 = 0$ (which represents only the single point $(0, 0)$, where the two perpendicular asymptotes meet).

### Example 3: Finding All Parameters of $xy = -36$

Find all parameters (eccentricity, asymptotes, axes, centre, vertices, foci, latus rectum, auxiliary circle, director circle, and directrices) for the conic $xy = -36$.

**Idea / Strategy:** Match $xy = -36$ with $xy = -c^2$ to get $c = 6$. Because the product $xy$ is negative, the two branches lie in the second and fourth quadrants, so the transverse axis is $y = -x$.

**Step 1:** Identify $c$:

$$
c^2 = 36 \implies c = 6
$$

**Step 2:** List the structural parameters:
- **Eccentricity:** $e = \sqrt{2}$
- **Asymptotes:** $x = 0$ and $y = 0$
- **Transverse axis:** $y = -x$
- **Conjugate axis:** $y = x$
- **Centre:** $(0, 0)$

**Step 3:** Compute vertices, foci, and latus rectum:
- **Vertices:** Setting $y = -x$ in $xy = -36$ gives $-x^2 = -36 \implies x = \pm 6$, so the vertices are $(6, -6)$ and $(-6, 6)$.
- **Foci:** $(c\sqrt{2}, -c\sqrt{2})$ and $(-c\sqrt{2}, c\sqrt{2})$, which are $(6\sqrt{2}, -6\sqrt{2})$ and $(-6\sqrt{2}, 6\sqrt{2})$.
- **Length of latus rectum:** $2\sqrt{2}c = 2\sqrt{2}(6) = 12\sqrt{2}$.

**Step 4:** Write the circles and directrices:
- **Auxiliary circle:** $x^2 + y^2 = 2c^2 = 2(36) = 72$.
- **Director circle:** $x^2 + y^2 = 0$.
- **Directrices:** $x - y = \pm \sqrt{2}c \implies x - y = \pm 6\sqrt{2}$.

---

## Parametric Representation and Chords

For the rectangular hyperbola $xy = c^2$, any point on the curve can be written parametrically as:

![Plot of the rectangular hyperbola xy = c^2 with coordinate axes as asymptotes](content/jee/mathematics/functions/assets/reciprocal-involution.webp)
*Figure: A rectangular hyperbola with the coordinate axes serving as its perpendicular asymptotes.*

$$
x = ct, \quad y = \frac{c}{t}, \quad t \in \mathbb{R} - \{0\}
$$

Note that $t \neq 0$ because the curve never touches the asymptotes $x = 0$ or $y = 0$. Points with $t > 0$ lie on the first-quadrant branch, and points with $t < 0$ lie on the third-quadrant branch.

### Chord Joining $P(t_1)$ and $Q(t_2)$

Let $P\left(ct_1, \frac{c}{t_1}\right)$ and $Q\left(ct_2, \frac{c}{t_2}\right)$ be two distinct points on $xy = c^2$ ($t_1 \neq t_2$, $t_1, t_2 \neq 0$).

The slope of $PQ$ is:

$$
m = \frac{\frac{c}{t_2} - \frac{c}{t_1}}{ct_2 - ct_1} = \frac{c\left(\frac{t_1 - t_2}{t_1 t_2}\right)}{c(t_2 - t_1)} = -\frac{1}{t_1 t_2}
$$

Using the point-slope form at $P$:

$$
y - \frac{c}{t_1} = -\frac{1}{t_1 t_2}(x - ct_1)
$$

Multiply both sides by $t_1 t_2$:

$$
t_1 t_2 y - ct_2 = -x + ct_1 \implies x + t_1 t_2 y = c(t_1 + t_2)
$$

### Chord with Given Mid-Point $(h, k)$

For any second-degree curve $S = 0$, the equation of a chord bisected at $(h, k)$ is $T = S_1$. For $S \equiv xy - c^2 = 0$:

$$
T \equiv \frac{xk + yh}{2} - c^2, \quad S_1 \equiv hk - c^2
$$

Setting $T = S_1$:

$$
\frac{xk + yh}{2} - c^2 = hk - c^2 \implies kx + hy = 2hk
$$

Domain check: This requires $(h, k)$ to lie inside the hyperbola (or at least not on the asymptotes with $h = 0$ or $k = 0$ if a finite non-asymptotic chord is expected).

### Example 4: Finding the Chord Bisected at $(5, 6)$ for $xy = 16$

Consider the hyperbola $xy = 16$. Find the equation of the chord which gets bisected at the point $(5, 6)$.

**Idea / Strategy:** Apply the $T = S_1$ formula directly with $(h, k) = (5, 6)$ and $c^2 = 16$.

**Step 1:** Write $S = xy - 16 = 0$. At $(x_1, y_1) = (5, 6)$:

$$
T = \frac{5y + 6x}{2} - 16, \quad S_1 = (5)(6) - 16 = 14
$$

**Step 2:** Equate $T = S_1$:

$$
\frac{5y + 6x}{2} - 16 = (5)(6) - 16
$$

$$
\frac{6x + 5y}{2} = 30 \implies 6x + 5y = 60
$$

*(Check: Setting $h = 5, k = 6$ in $kx + hy = 2hk$ also gives $6x + 5y = 2(5)(6) = 60$.)*

### Example 5: Circle Intersecting $xy = c^2$ in Four Points

If a circle cuts a rectangular hyperbola $xy = c^2$ in four points $A, B, C, D$ with parameters $t_1, t_2, t_3$, and $t_4$ respectively, prove that:
1. $t_1 t_2 t_3 t_4 = 1$.
2. The centre of mean position of the four points bisects the distance between the centres of the two curves.

**Idea / Strategy:** Substitute the parametric point $\left(ct, \frac{c}{t}\right)$ into the general equation of a circle to form a quartic equation in $t$, then apply Vieta's formulas.

**Step 1:** Let the circle be $x^2 + y^2 + 2gx + 2fy + k = 0$ (whose centre is $(-g, -f)$). Substituting $x = ct$ and $y = \frac{c}{t}$ ($t \neq 0$):

$$
c^2 t^2 + \frac{c^2}{t^2} + 2gct + \frac{2fc}{t} + k = 0
$$

Multiply through by $t^2$:

$$
c^2 t^4 + 2gct^3 + kt^2 + 2fct + c^2 = 0
$$

**Step 2:** This quartic has roots $t_1, t_2, t_3, t_4$. By Vieta's formulas:

$$
t_1 + t_2 + t_3 + t_4 = -\frac{2gc}{c^2} = -\frac{2g}{c}
$$

$$
t_1 t_2 t_3 + t_1 t_2 t_4 + t_3 t_4 t_1 + t_3 t_4 t_2 = -\frac{2fc}{c^2} = -\frac{2f}{c}
$$

$$
t_1 t_2 t_3 t_4 = \frac{c^2}{c^2} = 1
$$

This proves part (1).

**Step 3:** Dividing the second Vieta relation by $t_1 t_2 t_3 t_4 = 1$ gives:

$$
\frac{1}{t_1} + \frac{1}{t_2} + \frac{1}{t_3} + \frac{1}{t_4} = -\frac{2f}{c}
$$

**Step 4:** The centre of mean position of $A, B, C, D$ is:

$$
\left(\frac{c}{4}(t_1 + t_2 + t_3 + t_4),\; \frac{c}{4}\left(\frac{1}{t_1} + \frac{1}{t_2} + \frac{1}{t_3} + \frac{1}{t_4}\right)\right) = \left(\frac{c}{4}\left(-\frac{2g}{c}\right),\; \frac{c}{4}\left(-\frac{2f}{c}\right)\right) = \left(-\frac{g}{2},\; -\frac{f}{2}\right)
$$

This is the mid-point of $(0, 0)$ (the centre of $xy = c^2$) and $(-g, -f)$ (the centre of the circle), proving part (2).

---

## Tangents and Chord of Contact

### Tangent to $xy = c^2$

**1. Cartesian Form:**
Using $T = 0$ at a point $P(x_1, y_1)$ on $xy = c^2$ (where $x_1 y_1 = c^2$ and $x_1, y_1 \neq 0$):

$$
\frac{xy_1 + x_1 y}{2} = c^2 = x_1 y_1
$$

Dividing both sides by $x_1 y_1$:

$$
\frac{x}{x_1} + \frac{y}{y_1} = 2
$$

**2. Parametric Form:**
Substituting $x_1 = ct$ and $y_1 = \frac{c}{t}$ ($t \neq 0$) into the Cartesian tangent equation (or taking $t_2 \to t_1 = t$ in the chord equation $x + t_1 t_2 y = c(t_1 + t_2)$):

$$
\frac{x}{t} + ty = 2c
$$

Its slope is $m = -\frac{1}{t^2}$, which is always **negative** for $xy = c^2$ ($t \neq 0$).

### Chord of Contact from $P(x_1, y_1)$

If tangents are drawn from an external point $P(x_1, y_1)$ to $xy = c^2$, the chord joining their points of contact is given by $T = 0$:

$$
\frac{xy_1 + x_1 y}{2} - c^2 = 0
$$

### Example 6: Tangent at $(2, 8)$ to $xy = 16$

Find the equation of the tangent to the hyperbola $xy = 16$ at the point $(2, 8)$.

**Idea / Strategy:** Verify that $(2, 8)$ lies on $xy = 16$ ($2 \times 8 = 16$), then apply $T = 0$ (or $\frac{x}{x_1} + \frac{y}{y_1} = 2$).

**Step 1:** Using $T = 0$ at $(x_1, y_1) = (2, 8)$:

$$
\frac{2y + 8x}{2} - 16 = 0
$$

**Step 2:** Simplify:

$$
4x + y - 16 = 0
$$

*(Check with $\frac{x}{x_1} + \frac{y}{y_1} = 2$: $\frac{x}{2} + \frac{y}{8} = 2 \implies 4x + y = 16$.)*

### Example 7: Chord of Contact from $(2, 3)$ to $xy = 16$

Find the equation of the chord of contact with respect to the point $(2, 3)$ for the hyperbola $xy = 16$.

**Idea / Strategy:** The chord of contact from $(x_1, y_1)$ to $xy = c^2$ is $T = 0$.

**Step 1:** Substitute $(x_1, y_1) = (2, 3)$ and $c^2 = 16$ into $T = 0$:

$$
\frac{2y + 3x}{2} - 16 = 0
$$

**Step 2:** Clear the denominator:

$$
3x + 2y - 32 = 0
$$

---

## Normals and Co-Normal Points

### Normal to $xy = c^2$

Since the tangent at $P\left(ct, \frac{c}{t}\right)$ has slope $-\frac{1}{t^2}$, the **normal** at $P(t)$ has slope:

$$
m_N = t^2
$$

Notice that $t^2 > 0$ for all $t \in \mathbb{R} - \{0\}$, so every normal to $xy = c^2$ has a strictly **positive** slope.

Using the point-slope form at $P\left(ct, \frac{c}{t}\right)$:

$$
y - \frac{c}{t} = t^2(x - ct)
$$

Multiply through by $t$:

$$
yt - c = xt^3 - ct^4 \implies xt^3 - yt = c(t^4 - 1)
$$

### Co-Normal Points

Suppose the normal at $P(t)$ passes through a given point $(h, k)$. Substituting $(x, y) = (h, k)$ into $xt^3 - yt = c(t^4 - 1)$ gives:

$$
ct^4 - ht^3 + kt - c = 0
$$

This is a quartic equation in $t$, meaning at most **four normals** can be drawn from a point $(h, k)$ to $xy = c^2$. If $P(t_1), Q(t_2), R(t_3)$, and $S(t_4)$ are the four **co-normal points** (feet of the four normals), then by Vieta's formula for the product of roots:

$$
t_1 t_2 t_3 t_4 = \frac{-c}{c} = -1
$$

### Example 8: Normals of Slope $2$ to $xy = 16$

Find the equations of the normals to the hyperbola $xy = 16$ having slope $2$.

**Idea / Strategy:** Differentiate $xy = 16$ (or use $m_N = t^2$) to relate $x$ and $y$ at the foot of the normal, solve with $xy = 16$ to find the points on the curve, and write the line equations.

**Step 1:** Differentiating $xy = 16$ with respect to $x$:

$$
x\frac{dy}{dx} + y = 0 \implies \frac{dy}{dx} = -\frac{y}{x}
$$

Thus, the slope of the normal at $(x, y)$ is:

$$
-\frac{dx}{dy} = \frac{x}{y} = 2 \implies x = 2y
$$

*(Domain check: $x, y \neq 0$, and since $x = 2y$, $xy = 2y^2 > 0$, which is consistent with $xy = 16$.)*

**Step 2:** Substitute $x = 2y$ into $xy = 16$:

$$
(2y)y = 16 \implies y^2 = 8 \implies y = \pm \sqrt{8}
$$

Then $x = 2y = \pm 2\sqrt{8}$. So the two feet of the normals are:

$$
A(2\sqrt{8}, \sqrt{8}) \quad \text{and} \quad B(-2\sqrt{8}, -\sqrt{8})
$$

**Step 3:** Write the normal equations with slope $2$:
- At $A(2\sqrt{8}, \sqrt{8})$:
  

$$
y - \sqrt{8} = 2(x - 2\sqrt{8}) \implies 2x - y = 3\sqrt{8}
$$

- At $B(-2\sqrt{8}, -\sqrt{8})$:
  

$$
y + \sqrt{8} = 2(x + 2\sqrt{8}) \implies 2x - y = -3\sqrt{8}
$$

### Example 9: Ratio of Focal Distances at the Foot of a Normal

Normal to a rectangular hyperbola at $P$ meets the transverse axis at $N$. If the foci of the hyperbola are $S$ and $S'$, find the value of $\frac{SN}{SP}$.

**Idea / Strategy:** Use the angle-bisector property of the normal to a hyperbola together with the focal-distance difference property $|SP - S'P| = 2a$.

**Step 1:** The normal $PN$ at $P$ is the external angle bisector of the focal radii $SP$ and $S'P$. By the external angle bisector theorem in $\triangle PSS'$:

$$
\frac{SP}{S'P} = \frac{SN}{S'N}
$$

**Step 2:** Rearranging and applying the property of equal ratios ($\frac{a}{b} = \frac{c}{d} = \frac{a - c}{b - d}$):

$$
\frac{SN}{SP} = \frac{S'N}{S'P} = \frac{SN - S'N}{SP - S'P}
$$

Taking magnitudes, $|SN - S'N| = SS' = 2ae$ and $|SP - S'P| = 2a$, so:

$$
\frac{SN}{SP} = \frac{SS'}{|SP - S'P|} = \frac{2ae}{2a} = e = \sqrt{2}
$$

### Example 10: Locus of Mid-Points of Normal Chords of $x^2 - y^2 = a^2$

Show that the locus of the middle points of normal chords of the rectangular hyperbola $x^2 - y^2 = a^2$ is $(y^2 - x^2)^3 = 4a^2 x^2 y^2$.

**Idea / Strategy:** Write the chord with mid-point $(h, k)$ using $T = S_1$, identify it with the parametric normal to $x^2 - y^2 = a^2$, and eliminate the parameter $\theta$ using $\sec^2\theta - \tan^2\theta = 1$.

**Step 1:** Let $(h, k)$ be the mid-point of a chord of $x^2 - y^2 = a^2$. By $T = S_1$, its equation is:

$$hx - ky = h^2 - k^2$$

**Step 2:** For $x^2 - y^2 = a^2$ ($b = a$), the normal at $(a\sec\theta, a\tan\theta)$ is $ax\cos\theta + ay\cot\theta = a^2 + a^2 = 2a^2$, which simplifies to:

$$x\cos\theta + y\cot\theta = 2a$$

**Step 3:** Since both equations represent the same line, compare their coefficients:

$$\frac{h}{\cos\theta} = \frac{-k}{\cot\theta} = \frac{h^2 - k^2}{2a}$$

From this:

$$\cos\theta = \frac{2ah}{h^2 - k^2} \implies \sec\theta = \frac{h^2 - k^2}{2ah}$$

$$\cot\theta = \frac{-2ak}{h^2 - k^2} \implies \tan\theta = \frac{k^2 - h^2}{2ak}$$

*(Domain check: $h \neq 0$, $k \neq 0$, and $h^2 \neq k^2$, since normal chords do not have mid-points on the axes or asymptotes.)*

**Step 4:** Eliminate $\theta$ using $\sec^2\theta - \tan^2\theta = 1$:

$$\left(\frac{h^2 - k^2}{2ah}\right)^2 - \left(\frac{k^2 - h^2}{2ak}\right)^2 = 1$$

$$\frac{(h^2 - k^2)^2}{4a^2}\left(\frac{1}{h^2} - \frac{1}{k^2}\right) = 1 \implies \frac{(h^2 - k^2)^2(k^2 - h^2)}{4a^2 h^2 k^2} = 1$$

Since $(h^2 - k^2)^2 = (k^2 - h^2)^2$, this gives:

$$(k^2 - h^2)^3 = 4a^2 h^2 k^2$$

Replacing $(h, k)$ by $(x, y)$, the required locus is:

$$(y^2 - x^2)^3 = 4a^2 x^2 y^2$$

---

## Circumscribing Rectangular Hyperbola and the Orthocentre Property

A classic JEE Advanced theorem states:

> If a rectangular hyperbola $xy = c^2$ circumscribes a triangle $PQR$, then it **also passes through the orthocentre** of $\triangle PQR$.

Specifically, if the vertices are $P\left(ct_1, \frac{c}{t_1}\right)$, $Q\left(ct_2, \frac{c}{t_2}\right)$, and $R\left(ct_3, \frac{c}{t_3}\right)$, then the orthocentre $H$ has coordinates:

$$H \equiv \left(-\frac{c}{t_1 t_2 t_3},\; -c t_1 t_2 t_3\right)$$

Notice that the product of the coordinates of $H$ is:

$$\left(-\frac{c}{t_1 t_2 t_3}\right)(-c t_1 t_2 t_3) = c^2$$

which immediately confirms that $H$ lies on $xy = c^2$.

### Example 11: Proving the Orthocentre Property for $xy = c^2$

A rectangular hyperbola $xy = c^2$ circumscribes a triangle $PQR$ with vertices $\left(ct_i, \frac{c}{t_i}\right)$ for $i = 1, 2, 3$. Prove that the orthocentre of $\triangle PQR$ is $\left(-\frac{c}{t_1 t_2 t_3},\; -ct_1 t_2 t_3\right)$ and hence lies on the hyperbola.

**Idea / Strategy:** Find the equations of two altitudes one from $P$ perpendicular to $QR$ and one from $Q$ perpendicular to $PR$ and solve them simultaneously.

**Step 1:** The slope of side $QR$ joining $Q(t_2)$ and $R(t_3)$ is:

$$m_{QR} = -\frac{1}{t_2 t_3}$$

Therefore, the slope of the altitude $PN$ from $P$ to $QR$ is $t_2 t_3$.

**Step 2:** The equation of the altitude through $P\left(ct_1, \frac{c}{t_1}\right)$ is:

$$y - \frac{c}{t_1} = t_2 t_3(x - ct_1)$$

Rearranging:

$$y + ct_1 t_2 t_3 = \frac{c}{t_1} + xt_2 t_3 = t_2 t_3\left(x + \frac{c}{t_1 t_2 t_3}\right) \quad \text{...(1)}$$

**Step 3:** By symmetry, the equation of the altitude from $Q\left(ct_2, \frac{c}{t_2}\right)$ perpendicular to $PR$ is:

$$y + ct_1 t_2 t_3 = t_1 t_3\left(x + \frac{c}{t_1 t_2 t_3}\right) \quad \text{...(2)}$$

**Step 4:** Subtracting (2) from (1):

$$0 = (t_2 - t_1)t_3\left(x + \frac{c}{t_1 t_2 t_3}\right)$$

Since $P$ and $Q$ are distinct ($t_1 \neq t_2$) and $t_3 \neq 0$, we must have:

$$x = -\frac{c}{t_1 t_2 t_3}$$

Substituting this back into (1) gives:

$$y = -ct_1 t_2 t_3$$

Thus, the orthocentre is $H \equiv \left(-\frac{c}{t_1 t_2 t_3},\; -ct_1 t_2 t_3\right)$, and since $xy = c^2$, $H$ lies on the rectangular hyperbola.

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| **Standard rectangular hyperbola** | $x^2 - y^2 = a^2$ | $b = a$, $e = \sqrt{2}$, asymptotes $y = \pm x$ |
| **Rotated form** | $xy = \pm c^2$ | $c^2 = \frac{a^2}{2}$, asymptotes $x = 0, y = 0$ |
| **Parameters of $xy = c^2$ ($c > 0$)** | Vertices $(\pm c, \pm c)$; Foci $(\pm c\sqrt{2}, \pm c\sqrt{2})$; LR $= 2\sqrt{2}c$ | Transverse axis $y = x$, conjugate axis $y = -x$ |
| **Directrices of $xy = c^2$** | $x + y = \pm \sqrt{2}c$ | For $xy = -c^2$: $x - y = \pm \sqrt{2}c$ |
| **Auxiliary & Director circles** | Auxiliary: $x^2 + y^2 = 2c^2$; Director: $x^2 + y^2 = 0$ | Same for $xy = c^2$ and $xy = -c^2$ |
| **Parametric point** | $P(t) \equiv \left(ct, \frac{c}{t}\right)$ | $t \in \mathbb{R} - \{0\}$ for $xy = c^2$ |
| **Chord $P(t_1)Q(t_2)$** | $x + t_1 t_2 y = c(t_1 + t_2)$ | $t_1 \neq t_2$; slope $m = -\frac{1}{t_1 t_2}$ |
| **Tangent (Cartesian)** | $\frac{x}{x_1} + \frac{y}{y_1} = 2$ | At $P(x_1, y_1)$ on $xy = c^2$ ($x_1, y_1 \neq 0$) |
| **Tangent (Parametric)** | $\frac{x}{t} + ty = 2c$ | $t \neq 0$; slope $m = -\frac{1}{t^2}$ |
| **Normal (Parametric)** | $xt^3 - yt = c(t^4 - 1)$ | $t \neq 0$; slope $m_N = t^2$ |
| **Four co-normal points** | $t_1 t_2 t_3 t_4 = -1$ | Normals to $xy = c^2$ concurrent at $(h, k)$ |
| **Four concyclic points** | $t_1 t_2 t_3 t_4 = 1$ | Circle intersecting $xy = c^2$ at $t_1, t_2, t_3, t_4$ |
| **Chord with mid-point $(h, k)$** | $kx + hy = 2hk$ | $T = S_1$ on $xy = c^2$ |
| **Orthocentre of $\triangle PQR$ on $xy = c^2$** | $H \equiv \left(-\frac{c}{t_1 t_2 t_3},\; -ct_1 t_2 t_3\right)$ | Lies on $xy = c^2$ |

---

## Common Mistakes and JEE Traps

| Trap | Wrong Approach | Right Approach |
| :--- | :--- | :--- |
| **Confusing $c$ and $a$ in $xy = c^2$** | Using $a = c$ so that vertices are $(c, 0)$ or auxiliary circle is $x^2 + y^2 = c^2$. | Remember $c^2 = \frac{a^2}{2}$, so $a = \sqrt{2}c$. The auxiliary circle is $x^2 + y^2 = 2c^2$, and vertices of $xy = c^2$ are $(\pm c, \pm c)$ (distance $\sqrt{2}c$ from origin). |
| **Mixing up co-normal and concyclic products** | Writing $t_1 t_2 t_3 t_4 = 1$ for co-normal points or $-1$ for concyclic points. | **Co-normal points:** $t_1 t_2 t_3 t_4 = -1$. **Concyclic points:** $t_1 t_2 t_3 t_4 = +1$. |
| **Sign of transverse axis for $xy = -c^2$** | Assuming the transverse axis is always $y = x$ and directrices are $x + y = \pm \sqrt{2}c$. | For $xy = -c^2$, the branches lie in quadrants II and IV, so the transverse axis is $y = -x$, vertices are $(\pm c, \mp c)$, and directrices are $x - y = \pm \sqrt{2}c$. |
| **Tangent/Normal slope signs on $xy = c^2$** | Assuming a tangent to $xy = c^2$ can have positive slope. | Tangent slope is $-\frac{1}{t^2} < 0$ (always negative), and normal slope is $t^2 > 0$ (always positive). |

---

## Quick Check (Try It Yourself)

1. Find the length of the latus rectum and the equations of the directrices of the rectangular hyperbola $xy = 18$.

<details>
<summary>Show Answer & Explanation</summary>

Compare $xy = 18$ with $xy = c^2$, which gives $c^2 = 18 \implies c = 3\sqrt{2}$.

- **Length of latus rectum:** $2\sqrt{2}c = 2\sqrt{2}(3\sqrt{2}) = 12$.
- **Directrices:** $x + y = \pm \sqrt{2}c = \pm \sqrt{2}(3\sqrt{2}) = \pm 6$, so the directrices are $x + y = 6$ and $x + y = -6$.

</details>

2. Find the equation of the tangent to $xy = 25$ at the point with parameter $t = 5$, and verify its slope.

<details>
<summary>Show Answer & Explanation</summary>

Here $c^2 = 25 \implies c = 5$ (taking $c = 5$ for $xy = c^2$). Using the parametric tangent formula $\frac{x}{t} + ty = 2c$ with $t = 5$ and $c = 5$:

$$\frac{x}{5} + 5y = 2(5) \implies x + 25y = 50$$

Its slope is $-\frac{1}{25}$, which matches $-\frac{1}{t^2} = -\frac{1}{5^2} = -\frac{1}{25}$.

</details>

3. If the normals at four points $P(t_1), Q(t_2), R(t_3), S(t_4)$ on $xy = c^2$ are concurrent, and the first three points have parameters $t_1 = 1$, $t_2 = 2$, $t_3 = -\frac{1}{2}$, find the coordinates of $S(t_4)$.

<details>
<summary>Show Answer & Explanation</summary>

For four co-normal points on $xy = c^2$, $t_1 t_2 t_3 t_4 = -1$.

$$(1)(2)\left(-\frac{1}{2}\right)t_4 = -1 \implies -t_4 = -1 \implies t_4 = 1$$

Wait: if $t_4 = 1$, it coincides with $t_1 = 1$, meaning $P$ is a repeated root of the normal quartic! Thus the coordinates of $S$ are $(ct_4, \frac{c}{t_4}) = (c, c)$.

</details>

