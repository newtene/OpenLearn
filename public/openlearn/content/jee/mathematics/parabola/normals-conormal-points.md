# Normals to a Parabola and Conormal Points

## Introduction

A **normal** to a curve at a point $P$ is the straight line passing through $P$ that is perpendicular to the tangent at $P$. While tangents describe the instantaneous direction of a curve, normals govern perpendicularity, shortest distances from external points, and optical reflection such as why a parabolic mirror reflects rays from its focus parallel to its axis.

In coordinate geometry for JEE, normals to a parabola $y^2 = 4ax$ reveal a rich algebraic structure: because the slope-form equation of a normal is **cubic** in the slope $m$, at most **three** normals can pass through a given point $(h, k)$. The feet of these three concurrent normals are called **conormal points**, and their properties are among the most frequently tested concepts in JEE Main and Advanced.

**Prerequisites:** Before starting this lesson, you should be comfortable with:
- Standard equations of a parabola ($y^2 = 4ax$, $x^2 = 4ay$, and shifted forms)
- Parametric coordinates $P(at^2, 2at)$ and the chord joining $t_1$ and $t_2$: $2x - y(t_1 + t_2) + 2at_1t_2 = 0$
- Basic differentiation and Vieta's relations for a cubic equation

---

## Equations of a Normal to $y^2 = 4ax$

To find the normal at a point $P(x_1, y_1)$ on the parabola $y^2 = 4ax$, we first find the slope of the tangent by differentiating implicitly:

![Diagram showing a parabola with its tangent and normal lines at a point on the curve](assets/parabola-tangent-normal.webp)
*Figure: Geometric relationship between the tangent and normal at a point on a parabola.*

$$
2y \frac{dy}{dx} = 4a \implies \frac{dy}{dx} = \frac{2a}{y}
$$

At $P(x_1, y_1)$, the tangent has slope $m_T = \frac{2a}{y_1}$ (for $y_1 \neq 0$). Since the normal is perpendicular to the tangent, its slope is:

$$
m_N = -\frac{1}{m_T} = -\frac{y_1}{2a}
$$

Using point-slope form, we obtain the three standard forms of the normal to $y^2 = 4ax$:

### 1. Point Form
At $(x_1, y_1)$ on $y^2 = 4ax$:

$$
y - y_1 = -\frac{y_1}{2a}(x - x_1)
$$

*(Edge case: At the vertex $(0, 0)$, $y_1 = 0$, the tangent is the $y$-axis $x = 0$, and the normal is the $x$-axis $y = 0$, which still satisfies the formula.)*

### 2. Parametric Form
Substituting $x_1 = at^2$ and $y_1 = 2at$ into the point form:

$$
m_N = -\frac{2at}{2a} = -t
$$

$$
y - 2at = -t(x - at^2)
$$

$$
y + tx = 2at + at^3
$$

Equivalently, written as a cubic in $t$:

$$
at^3 + (2a - x)t - y = 0
$$

### 3. Slope Form
Let the slope of the normal be $m$. Since $m = -t$, replacing $t$ by $-m$ in the parametric form gives the equation of the normal with slope $m$:

$$
y = mx - 2am - am^3
$$

The corresponding **foot of the normal** on the parabola $y^2 = 4ax$ is obtained by substituting $t = -m$ into $(at^2, 2at)$:

$$
\text{Foot of normal} = (am^2, -2am)
$$

### Transformation Rules for Other Parabolas
If any equation derived for the standard parabola $y^2 = 4ax$ ($a > 0$) is denoted by $R(x, y, a, m)$, the corresponding result for any other standard or shifted parabola is obtained by the following substitutions:

| Parabola | Transformation $R(\dots)$ | Normal in Slope Form |
| :--- | :--- | :--- |
| $y^2 = 4ax$ | $R(x, y, a, m)$ | $y = mx - 2am - am^3$ |
| $y^2 = -4ax$ | $R(x, y, -a, m)$ | $y = mx + 2am + am^3$ |
| $x^2 = 4ay$ | $R\left(y, x, a, \frac{1}{m}\right)$ | $y = mx + 2a + \frac{a}{m^2}$ |
| $x^2 = -4ay$ | $R\left(y, x, -a, \frac{1}{m}\right)$ | $y = mx - 2a - \frac{a}{m^2}$ |
| $(y - \beta)^2 = 4a(x - \alpha)$ | $R(x - \alpha, y - \beta, a, m)$ | $y - \beta = m(x - \alpha) - 2am - am^3$ |
| $(x - \alpha)^2 = 4a(y - \beta)$ | $R\left(y - \beta, x - \alpha, a, \frac{1}{m}\right)$ | $y - \beta = m(x - \alpha) + 2a + \frac{a}{m^2}$ |

For example, applying $R\left(y, x, a, \frac{1}{m}\right)$ to $y = mx - 2am - am^3$ gives $x = \frac{y}{m} - \frac{2a}{m} - \frac{a}{m^3}$, which rearranges to $y = mx + 2a + \frac{a}{m^2}$ (valid for $m \neq 0$).

---

### Example 1: Normal in Point Form to a Shifted Downward Parabola (Easy)

Find the equation of the normal to the curve $2y = 3 - x^2$ at the point $P(1, 1)$.

**Idea / Strategy:** Check that $P(1, 1)$ lies on the curve, differentiate implicitly to find the slope of the tangent at $P$, take the negative reciprocal for the slope of the normal, and apply point-slope form.

**Step 1:** Verify that $(1, 1)$ lies on $2y = 3 - x^2$:

$$
2(1) = 3 - (1)^2 \implies 2 = 2
$$

So $P(1, 1)$ lies on the parabola.

**Step 2:** Differentiate $2y = 3 - x^2$ with respect to $x$:

$$
2\frac{dy}{dx} = -2x \implies \frac{dy}{dx} = -x
$$

**Step 3:** Evaluate the slope of the tangent at $P(1, 1)$:

$$
m_T = \left(\frac{dy}{dx}\right)_P = -1
$$

**Step 4:** Find the slope and equation of the normal:

$$
m_N = -\frac{1}{m_T} = 1
$$

$$
y - 1 = 1(x - 1) \implies x - y = 0
$$

---

### Example 2: Normal in Slope Form (Easy)

Find the equation of the normal to the parabola $y^2 = 16x$ with slope $-\frac{1}{4}$.

**Idea / Strategy:** Identify $a$ by comparing with $y^2 = 4ax$, then substitute $a$ and $m = -\frac{1}{4}$ directly into $y = mx - 2am - am^3$.

**Step 1:** Compare $y^2 = 16x$ with $y^2 = 4ax$:

$$
4a = 16 \implies a = 4
$$

**Step 2:** Substitute $a = 4$ and $m = -\frac{1}{4}$ into $y = mx - 2am - am^3$:

$$
y = -\frac{1}{4}x - 2(4)\left(-\frac{1}{4}\right) - 4\left(-\frac{1}{4}\right)^3
$$

$$
y = -\frac{1}{4}x + 2 + \frac{4}{64}
$$

$$
y = -\frac{1}{4}x + 2 + \frac{1}{16} = -\frac{1}{4}x + \frac{33}{16}
$$

**Step 3:** Multiply through by $16$ to clear fractions:

$$
16y = -4x + 33 \implies 4x + 16y = 33
$$

---

### Example 3: Identifying Whether Given Lines Are Normals (Medium)

Identify whether the following lines are normals to the parabola $y^2 = 4x$:
1. $x - y - 3 = 0$
2. $x + y - 3 = 0$
3. $2x - y - 12 = 0$

**Idea / Strategy:** Rewrite each line as $y = mx + c$, extract its slope $m$, and check whether $c$ matches $-2am - am^3$ for $a = 1$.

For $y^2 = 4x$, we have $4a = 4 \implies a = 1$, so any normal of slope $m$ has the equation:

$$
y = mx - 2m - m^3
$$

**Case 1:** $x - y - 3 = 0 \implies y = x - 3$. Here $m = 1$.

$$
y = (1)x - 2(1) - (1)^3 = x - 3
$$

This matches $x - y - 3 = 0$, so it **is** a normal.

**Case 2:** $x + y - 3 = 0 \implies y = -x + 3$. Here $m = -1$.

$$
y = (-1)x - 2(-1) - (-1)^3 = -x + 2 + 1 = -x + 3
$$

This matches $x + y - 3 = 0$, so it **is** a normal.

**Case 3:** $2x - y - 12 = 0 \implies y = 2x - 12$. Here $m = 2$.

$$
y = (2)x - 2(2) - (2)^3 = 2x - 4 - 8 = 2x - 12
$$

This matches $2x - y - 12 = 0$, so it **is** a normal.

Thus, all three lines are normals to $y^2 = 4x$.

---

### Example 4: Fixed Point of the Chord Joining Feet of Perpendicular Normals (Medium)

If two normals to a parabola $y^2 = 4ax$ intersect at right angles, find the fixed point through which the chord joining their feet always passes.

**Idea / Strategy:** Express the slopes of the normals at $P(t_1)$ and $Q(t_2)$ as $-t_1$ and $-t_2$, use the perpendicularity condition $m_1 m_2 = -1$ to find $t_1 t_2$, and substitute into the chord equation $2x - y(t_1 + t_2) + 2at_1 t_2 = 0$.

**Step 1:** Let the feet of the two normals be $P(t_1)$ and $Q(t_2)$. Their slopes are $-t_1$ and $-t_2$.

**Step 2:** Since the normals are perpendicular:

$$
(-t_1)(-t_2) = -1 \implies t_1 t_2 = -1
$$

**Step 3:** The equation of the chord joining $P(t_1)$ and $Q(t_2)$ is:

$$
2x - y(t_1 + t_2) + 2at_1 t_2 = 0
$$

Substitute $t_1 t_2 = -1$:

$$
2x - y(t_1 + t_2) - 2a = 0
$$

$$
(2x - 2a) - (t_1 + t_2)y = 0
$$

**Step 4:** This is of the form $L_1 + \lambda L_2 = 0$, which always passes through the intersection of $2x - 2a = 0$ and $y = 0$, namely $(a, 0)$ (the focus of the parabola).

---

## Normal Chord and Intersection of Normals on the Parabola

When a normal drawn at $P(t_1)$ on $y^2 = 4ax$ is extended, it meets the parabola again at a second point $Q(t_2)$. The chord $PQ$ is called a **normal chord**.

### Condition for a Normal Chord ($t_2 = -t_1 - \frac{2}{t_1}$)
The normal at $P(t_1)$ is:

$$
y = -xt_1 + 2at_1 + at_1^3
$$

If it meets the parabola again at $Q(at_2^2, 2at_2)$, substituting $Q$'s coordinates gives:

$$
2at_2 = -at_2^2 t_1 + 2at_1 + at_1^3
$$

Rearranging terms (with $a \neq 0$):

$$
2(t_2 - t_1) + t_1(t_2^2 - t_1^2) = 0
$$

$$
(t_2 - t_1)\bigl[2 + t_1(t_1 + t_2)\bigr] = 0
$$

Since $Q$ is distinct from $P$, $t_2 \neq t_1$ (and $t_1 \neq 0$, because at $t_1 = 0$ the normal is the axis $y = 0$, which does not intersect the parabola again). Therefore:

$$
2 + t_1(t_1 + t_2) = 0 \implies t_2 = -t_1 - \frac{2}{t_1}
$$

### Two Normals Intersecting Again on the Parabola
Suppose the normals at two distinct points $P(t_1)$ and $Q(t_2)$ intersect again on the parabola at a common point $R(t_3)$. Applying the normal chord formula to both $P$ and $Q$:

$$
t_3 = -\left(t_1 + \frac{2}{t_1}\right) = -\left(t_2 + \frac{2}{t_2}\right)
$$

Equating the two expressions:

$$
t_1 - t_2 = \frac{2}{t_2} - \frac{2}{t_1} = \frac{2(t_1 - t_2)}{t_1 t_2}
$$

Since $t_1 \neq t_2$, we can divide by $t_1 - t_2$:

$$
t_1 t_2 = 2
$$

Substituting $\frac{2}{t_1} = t_2$ back into $t_3 = -t_1 - \frac{2}{t_1}$ gives:

$$
t_3 = -(t_1 + t_2)
$$

Furthermore, the chord joining $P(t_1)$ and $Q(t_2)$ is:

$$
2x - y(t_1 + t_2) + 2at_1 t_2 = 0
$$

Substituting $t_1 t_2 = 2$:

$$
(2x + 4a) - y(t_1 + t_2) = 0
$$

which is of the form $L_1 + \lambda L_2 = 0$ and therefore always passes through the fixed point $(-2a, 0)$.

Also note the coordinate products for $P(t_1)$ and $Q(t_2)$:
- Product of ordinates: $(2at_1)(2at_2) = 4a^2(t_1 t_2) = 8a^2$
- Product of abscissae: $(at_1^2)(at_2^2) = a^2(t_1 t_2)^2 = 4a^2$

---

### Example 5: Finding the Second Intersection Parameter (Easy)

If the normal to the parabola $y^2 = 4ax$ drawn at $(4a, -4a)$ meets the parabola again at $(at^2, 2at)$, find the value of $t$.

**Idea / Strategy:** Find the parameter $t'$ of $(4a, -4a)$ using $y = 2at'$, then apply $t = -t' - \frac{2}{t'}$.

**Step 1:** Equate the $y$-coordinate to $2at'$:

$$
2at' = -4a \implies t' = -2
$$

*(Check: $x = a(-2)^2 = 4a$, which matches.)*

**Step 2:** Apply the normal chord formula:

$$
t = -t' - \frac{2}{t'} = -(-2) - \frac{2}{-2} = 2 + 1 = 3
$$

---

### Example 6: Point Where a Normal Meets $y^2 = 8x$ Again (Medium)

Find the coordinates of the point where the normal to $y^2 = 8x$ at $\left(\frac{1}{2}, 2\right)$ meets the parabola again.

**Idea / Strategy:** Identify $a$ from $y^2 = 8x$, determine $t_1$ from the given point, compute $t_2 = -t_1 - \frac{2}{t_1}$, and convert $t_2$ back to $(at_2^2, 2at_2)$.

**Step 1:** Compare $y^2 = 8x$ with $y^2 = 4ax$:

$$
4a = 8 \implies a = 2
$$

**Step 2:** Find $t_1$ for $\left(\frac{1}{2}, 2\right)$:

$$
2at_1 = 2 \implies 2(2)t_1 = 2 \implies t_1 = \frac{1}{2}
$$

*(Check: $at_1^2 = 2\left(\frac{1}{2}\right)^2 = \frac{1}{2}$, which matches.)*

**Step 3:** Compute $t_2$:

$$
t_2 = -t_1 - \frac{2}{t_1} = -\frac{1}{2} - \frac{2}{1/2} = -\frac{1}{2} - 4 = -\frac{9}{2}
$$

**Step 4:** Find the coordinates $(at_2^2, 2at_2)$:

$$
x = 2\left(-\frac{9}{2}\right)^2 = 2 \cdot \frac{81}{4} = \frac{81}{2}, \qquad y = 2(2)\left(-\frac{9}{2}\right) = -18
$$

The normal meets the parabola again at $\left(\frac{81}{2}, -18\right)$.

---

### Example 7: Normal Chord Subtending a Right Angle at the Vertex (JEE Level)

If a normal chord of the parabola $y^2 = 4ax$ drawn at $P(t_1)$ meets the parabola again at $Q(t_2)$ and subtends a right angle at the vertex $O(0, 0)$, find $t_1$ and the fixed point through which $PQ$ passes.

**Idea / Strategy:** Combine the condition for any chord $PQ$ to subtend $90^\circ$ at the vertex ($t_1 t_2 = -4$) with the normal chord condition ($t_2 = -t_1 - \frac{2}{t_1}$).

**Step 1:** Slope of $OP$ is $\frac{2at_1 - 0}{at_1^2 - 0} = \frac{2}{t_1}$, and slope of $OQ$ is $\frac{2}{t_2}$ (with $t_1, t_2 \neq 0$).

Since $OP \perp OQ$:

$$
\left(\frac{2}{t_1}\right)\left(\frac{2}{t_2}\right) = -1 \implies t_1 t_2 = -4
$$

**Step 2:** From the normal chord condition, $t_2 = -t_1 - \frac{2}{t_1}$, so multiplying by $t_1$ gives:

$$
t_1 t_2 = -t_1^2 - 2
$$

**Step 3:** Equate the two expressions for $t_1 t_2$:

$$
-t_1^2 - 2 = -4 \implies t_1^2 = 2 \implies t_1 = \pm\sqrt{2}
$$

(Correspondingly, $t_2 = \mp 2\sqrt{2}$.)

**Step 4:** The chord joining $t_1$ and $t_2$ is $2x - y(t_1 + t_2) + 2at_1 t_2 = 0$. Substituting $t_1 t_2 = -4$:

$$
2x - y(t_1 + t_2) - 8a = 0 \implies 2(x - 4a) - (t_1 + t_2)y = 0
$$

Thus, the normal chord passes through the fixed point $(4a, 0)$.

---

## Concurrent Normals from $(h, k)$ and Conormal Points

Suppose a normal to $y^2 = 4ax$ passes through a given point $(h, k)$ in the plane. Substituting $(x, y) = (h, k)$ into the slope-form equation $y = mx - 2am - am^3$:

$$
k = mh - 2am - am^3
$$

Rearranging gives a **cubic equation in $m$**:

$$
am^3 + (2a - h)m + k = 0
$$

If $m_1, m_2, m_3$ are the three roots of this cubic (the slopes of the three normals passing through $(h, k)$), then by Vieta's relations (noting that the $m^2$ coefficient is $0$):

$$
m_1 + m_2 + m_3 = 0
$$

$$
m_1 m_2 + m_2 m_3 + m_3 m_1 = \frac{2a - h}{a}
$$

$$
m_1 m_2 m_3 = -\frac{k}{a}
$$

The feet of these three concurrent normals on the parabola, $(am_1^2, -2am_1)$, $(am_2^2, -2am_2)$, and $(am_3^2, -2am_3)$, are called **conormal points**.

### Key Properties of Conormal Points
1. **At most three normals:** Because $am^3 + (2a - h)m + k = 0$ is a degree-$3$ equation, at most three normals can be drawn from any point $(h, k)$ to a parabola.
2. **At least one real normal:** Every cubic equation with real coefficients has at least one real root, so at least one real normal can always be drawn from any point $(h, k)$.
3. **Sum of slopes is zero:** $m_1 + m_2 + m_3 = 0$.
4. **Sum of ordinates is zero:** The ordinates of the three conormal points are $-2am_1$, $-2am_2$, and $-2am_3$, so their sum is:
   

$$
-2am_1 - 2am_2 - 2am_3 = -2a(m_1 + m_2 + m_3) = 0
$$

5. **Centroid lies on the axis:** The centroid of the triangle formed by the three conormal points is:
   

$$
G = \left(\frac{\sum am_1^2}{3}, \frac{-2a\sum m_1}{3}\right) = \left(\frac{a(m_1^2 + m_2^2 + m_3^2)}{3}, 0\right)
$$

   Since its $y$-coordinate is $0$, the centroid always lies on the axis of the parabola ($y = 0$).

---

### Example 8: Finding All Concurrent Normals Through $(9, 6)$ (Medium)

Let $L$ be a normal to the parabola $y^2 = 4x$. If $L$ passes through the point $(9, 6)$, find all possible equations of $L$.

**Idea / Strategy:** Substitute $(h, k) = (9, 6)$ and $a = 1$ into $y = mx - 2am - am^3$, factor the resulting cubic in $m$, and write the normal equation for each real root.

**Step 1:** Here $4a = 4 \implies a = 1$. The normal in slope form is $y = mx - 2m - m^3$.

**Step 2:** Substitute $(x, y) = (9, 6)$:

$$
6 = 9m - 2m - m^3 \implies m^3 - 7m + 6 = 0
$$

**Step 3:** Test $m = 1$: $1 - 7 + 6 = 0$, so $(m - 1)$ is a factor. Factorizing:

$$
(m - 1)(m^2 + m - 6) = 0 \implies (m - 1)(m - 2)(m + 3) = 0
$$

Thus, $m = 1, 2, -3$. (Notice $1 + 2 + (-3) = 0$, confirming $m_1 + m_2 + m_3 = 0$.)

**Step 4:** Substitute each slope into $y = mx - 2m - m^3$:
- For $m = 1$: $y = x - 2 - 1 \implies y - x + 3 = 0$
- For $m = 2$: $y = 2x - 4 - 8 \implies y - 2x + 12 = 0$
- For $m = -3$: $y = -3x + 6 + 27 \implies y + 3x - 33 = 0$

---

### Example 9: Condition for Three Distinct Real Normals from $(h, 0)$ (JEE Level)

Find the range of $h$ for which three distinct real normals can be drawn from the point $(h, 0)$ to the parabola $y^2 = 8x$.

**Idea / Strategy:** Form the normal cubic $am^3 + (2a - h)m + k = 0$ with $k = 0$ and $a = 2$, factor out $m$, and require the remaining quadratic to have two distinct non-zero real roots.

**Step 1:** Compare $y^2 = 8x$ with $y^2 = 4ax$:

$$
4a = 8 \implies a = 2
$$

**Step 2:** Substitute $a = 2$ and $(h, k) = (h, 0)$ into $am^3 + (2a - h)m + k = 0$:

$$
2m^3 + (4 - h)m = 0
$$

$$
m\bigl(2m^2 + (4 - h)\bigr) = 0
$$

**Step 3:** One root is always $m = 0$ (corresponding to the axis $y = 0$). For three **distinct** real normals, the equation $2m^2 = h - 4$ must yield two distinct non-zero real values of $m$:

$$
h - 4 > 0 \implies h > 4
$$

*(Edge case: If $h = 4$, $m = 0$ is a triple root, giving only one distinct normal. If $h < 4$, the other two roots are imaginary.)*

---

## X-Intercepts, Focus Properties, and Reflection

Consider a point $P(at^2, 2at)$ on $y^2 = 4ax$ ($a > 0$), with focus $S(a, 0)$ and foot of the ordinate $M(at^2, 0)$ on the $x$-axis.

![Diagram illustrating the tangent, normal, focus, and axis intercepts of a parabola](assets/parabola-focus-normal.webp)
*Figure: Tangent and normal intersecting the axis of a parabola relative to the focus.*

- **Tangent at $P$:** $ty = x + at^2$. Setting $y = 0$ gives the $x$-intercept $T(-at^2, 0)$.
- **Normal at $P$:** $y = -tx + 2at + at^3$. Setting $y = 0$ (for $t \neq 0$) gives the $x$-intercept $N(2a + at^2, 0)$.

From the coordinates $T(-at^2, 0)$, $M(at^2, 0)$, $S(a, 0)$, and $N(2a + at^2, 0)$:

1. **Subtangent $TM$:** $TM = |at^2 - (-at^2)| = 2at^2$.
2. **Subnormal $MN$:** $MN = (2a + at^2) - at^2 = 2a$ (constant for every point on the parabola, equal to half the latus rectum).
3. **Midpoint of $NT$ is the focus $S(a, 0)$:**
   

$$
\left(\frac{-at^2 + (2a + at^2)}{2}, 0\right) = (a, 0) = S
$$

4. **Equidistant from focus:**
   

$$
ST = a - (-at^2) = a + at^2
$$

   

$$
SN = (2a + at^2) - a = a + at^2
$$

   

$$
SP = PM = a + at^2
$$

   Hence, $ST = SN = SP$.
5. **Normal other than the axis never passes through the focus:**
   If the normal $y = -tx + 2at + at^3$ passes through $S(a, 0)$, then:
   

$$
0 = -at + 2at + at^3 \implies at(t^2 + 1) = 0
$$

   Since $t^2 + 1 = 0$ has no real solutions, the only real solution is $t = 0$, which corresponds to the axis $y = 0$.
6. **Angle Bisector / Optical Reflection Property:**
   The normal at any point $P$ bisects the angle between the focal radius $SP$ and the line through $P$ perpendicular to the directrix (parallel to the axis). Consequently, in a parabolic mirror, any incident ray passing through the focus is reflected parallel to the axis of the parabola (and any ray parallel to the axis is reflected through the focus).

---

### Example 10: Circle Touching $y = x^2$ with Directrix as Normal (JEE Level)

The area of the circle touching the parabola $y = x^2$ at $(1, 1)$ and having the directrix of $y = x^2$ as its normal is $125A\pi$. Find the value of $A$.

**Idea / Strategy:** A circle touching a curve at $P(1, 1)$ has its centre on the normal to the curve at $P$. Since the directrix is also a normal to the circle, the centre lies at the intersection of these two lines.

**Step 1:** Find the normal to $y = x^2$ at $P(1, 1)$.
$$\frac{dy}{dx} = 2x \implies \left(\frac{dy}{dx}\right)_{(1,1)} = 2$$

Slope of normal at $(1, 1)$ is $-\frac{1}{2}$, so its equation is:
$$y - 1 = -\frac{1}{2}(x - 1) \implies x + 2y = 3$$

**Step 2:** Find the directrix of $y = x^2$.
Comparing $x^2 = y$ with $x^2 = 4ay$ gives $4a = 1 \implies a = \frac{1}{4}$. The directrix is:
$$y = -a = -\frac{1}{4}$$

**Step 3:** Find the centre of the circle by intersecting $x + 2y = 3$ and $y = -\frac{1}{4}$:
$$x + 2\left(-\frac{1}{4}\right) = 3 \implies x = \frac{7}{2}$$
$$\text{Centre } C = \left(\frac{7}{2}, -\frac{1}{4}\right)$$

**Step 4:** Compute the radius $r = CP$:
$$r = \sqrt{\left(\frac{7}{2} - 1\right)^2 + \left(-\frac{1}{4} - 1\right)^2} = \sqrt{\left(\frac{5}{2}\right)^2 + \left(-\frac{5}{4}\right)^2} = \sqrt{\frac{25}{4} + \frac{25}{16}} = \sqrt{\frac{125}{16}} = \frac{5\sqrt{5}}{4}$$

**Step 5:** Find the area and solve for $A$:
$$\text{Area} = \pi r^2 = \frac{125\pi}{16} = 125A\pi \implies A = \frac{1}{16}$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Normal (Point form) | $y - y_1 = -\frac{y_1}{2a}(x - x_1)$ | $P(x_1, y_1)$ on $y^2 = 4ax$ |
| Normal (Parametric form) | $y + tx = 2at + at^3$ | $P(at^2, 2at)$, slope $= -t$ |
| Normal (Slope form) | $y = mx - 2am - am^3$ | Foot at $(am^2, -2am)$ |
| Normal to $x^2 = 4ay$ | $y = mx + 2a + \frac{a}{m^2}$ | $m \neq 0$ |
| Normal chord condition | $t_2 = -t_1 - \frac{2}{t_1}$ | $t_1 \neq 0$, normal at $t_1$ meets curve at $t_2$ |
| Two normals meeting at $t_3$ | $t_1 t_2 = 2$, $t_3 = -(t_1 + t_2)$ | $t_1 \neq t_2$; chord $t_1 t_2$ passes through $(-2a, 0)$ |
| Concurrent normals from $(h, k)$ | $am^3 + (2a - h)m + k = 0$ | Up to $3$ real normals; at least $1$ real normal |
| Vieta relations (conormal slopes) | $\sum m_1 = 0$, $\sum m_1 m_2 = \frac{2a - h}{a}$, $m_1 m_2 m_3 = -\frac{k}{a}$ | Conormal feet $(am_i^2, -2am_i)$ |
| X-intercept & subnormal | $N(2a + at^2, 0)$, $MN = 2a$ | Midpoint of $NT$ is $S(a, 0)$; $ST = SN = SP$ |

---

## Common Mistakes and JEE Traps

| Trap / Mistake | Wrong Approach | Right Approach |
| :--- | :--- | :--- |
| **Confusing $t$ and $m$ signs** | Writing $y = mx + 2am + am^3$ or foot $(am^2, 2am)$ for $y^2 = 4ax$. | The slope of the normal at $t$ is $m = -t$, so $t = -m$. Thus $y = mx - 2am - am^3$ and the foot is $(am^2, -2am)$. |
| **Applying $y^2 = 4ax$ normal to $x^2 = 4ay$** | Using $y = mx - 2am - am^3$ directly for $x^2 = 4ay$. | Apply the transformation $R(y, x, a, 1/m)$ to get $y = mx + 2a + \frac{a}{m^2}$ (for $m \neq 0$). |
| **Assuming $3$ real normals always exist** | Claiming every point $(h, k)$ has $3$ real normals because the equation is cubic. | A cubic has **at most** $3$ real roots and **at least** $1$ real root; two roots can be complex conjugates. |
| **Mixing up fixed points** | Confusing $(-2a, 0)$, $(a, 0)$, and $(4a, 0)$. | Normals meeting on the curve ($t_1 t_2 = 2$) have chord through $(-2a, 0)$; perpendicular normals ($t_1 t_2 = -1$) have chord through $(a, 0)$; chord subtending $90^\circ$ at vertex ($t_1 t_2 = -4$) passes through $(4a, 0)$. |

---

## Quick Check (Try It Yourself)

**Question 1:** Find the equation of the normal to the parabola $y^2 = 12x$ at the point $(3, -6)$.

<details>
<summary>Show Answer & Explanation</summary>

Compare $y^2 = 12x$ with $y^2 = 4ax$ to get $4a = 12 \implies a = 3$.

Using the point form $y - y_1 = -\frac{y_1}{2a}(x - x_1)$ at $(3, -6)$:

$$y - (-6) = -\frac{-6}{2(3)}(x - 3)$$

$$y + 6 = 1(x - 3) \implies x - y - 9 = 0$$

</details>

**Question 2:** If the normal at $P(t_1)$ to $y^2 = 4ax$ meets the parabola again at $Q(t_2)$ and $t_1 = 2$, find the coordinates of $Q$.

<details>
<summary>Show Answer & Explanation</summary>

Using the normal chord condition $t_2 = -t_1 - \frac{2}{t_1}$ with $t_1 = 2$:

$$t_2 = -2 - \frac{2}{2} = -3$$

Substituting $t_2 = -3$ into $(at_2^2, 2at_2)$:

$$Q = (a(-3)^2, 2a(-3)) = (9a, -6a)$$

</details>

**Question 3:** Three normals are drawn from a point $(h, k)$ to the parabola $y^2 = 4ax$. If two of the normals have slopes $m_1 = 2$ and $m_2 = -5$, find the ordinate of the foot of the third normal.

<details>
<summary>Show Answer & Explanation</summary>

For three concurrent normals, the sum of slopes is zero:

$$m_1 + m_2 + m_3 = 0 \implies 2 + (-5) + m_3 = 0 \implies m_3 = 3$$

The foot of the normal with slope $m_3$ is $(am_3^2, -2am_3)$, so its ordinate is:

$$y_3 = -2a(3) = -6a$$

</details>

