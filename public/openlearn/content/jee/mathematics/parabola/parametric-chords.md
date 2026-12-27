# Parametric Coordinates and Chords of a Parabola

## Introduction

In coordinate geometry, working with points $(x, y)$ that satisfy $y^2 = 4ax$ often forces you to carry square roots like $y = \pm 2\sqrt{ax}$ through every calculation. **Parametric coordinates** solve this problem by expressing both $x$ and $y$ in terms of a single real parameter $t$. Instead of tracking two constrained variables, you track one unconstrained number $t \in \mathbb{R}$, which turns messy curve-intersection algebra into clean polynomial equations.

Think of $t$ as a **mile-marker** along the parabola: as $t$ increases smoothly from $-\infty$ to $+\infty$, the point traces the entire curve in one continuous pass without ever needing a $\pm$ sign.

**Prerequisites:** Before starting this lesson, you should be comfortable with:
- Standard and shifted equations of a parabola ($y^2 = \pm 4ax$, $x^2 = \pm 4ay$, and vertex shifts to $(\alpha, \beta)$)
- Point-slope and two-point forms of a straight line
- Vieta's formulas for the sum and product of roots of a quadratic equation

---

## Parametric Coordinates of Standard and Shifted Parabolas

Every point on a standard parabola $y^2 = 4ax$ ($a > 0$) satisfies $x = at^2$ and $y = 2at$ for a unique real number $t \in \mathbb{R}$:

![Diagram showing the vertex, focus, directrix, axis of symmetry, and latus rectum of a parabola](assets/parts-of-parabola.webp)
*Figure: Key geometric features of a parabola focus, directrix, vertex, axis, and latus rectum that anchor parametric coordinates.*

$$
y^2 = (2at)^2 = 4a^2 t^2 = 4a(at^2) = 4ax
$$

The single parameter $t$ uniquely identifies the point $P(at^2, 2at)$ often simply called "the point $t$."

### Variation of the Parameter $t$

As $t$ increases from $-\infty$ to $+\infty$, the point $P(at^2, 2at)$ moves continuously along the parabola $y^2 = 4ax$:
- For $t < 0$, $y = 2at < 0$, so the point lies on the **lower branch** (approaching the vertex from $(+\infty, -\infty)$).
- At $t = 0$, the point is at the **vertex** $(0, 0)$.
- For $t > 0$, $y = 2at > 0$, so the point moves along the **upper branch** toward $(+\infty, +\infty)$.

```mermaid
flowchart LR
    A["t -> -infinity (Lower branch, y < 0)"] --> B["t = 0 (Vertex at origin)"]
    B --> C["t -> +infinity (Upper branch, y > 0)"]
```

### Parametric Forms for All Six Standard and Shifted Parabolas

| Parabola Equation | Opening Direction | Parametric Coordinates $(x, y)$ |
| :--- | :--- | :--- |
| $y^2 = 4ax$ | Rightward | $(at^2, 2at)$ |
| $y^2 = -4ax$ | Leftward | $(-at^2, 2at)$ |
| $x^2 = 4ay$ | Upward | $(2at, at^2)$ |
| $x^2 = -4ay$ | Downward | $(2at, -at^2)$ |
| $(y - \beta)^2 = 4a(x - \alpha)$ | Rightward (vertex $(\alpha, \beta)$) | $(\alpha + at^2, \beta + 2at)$ |
| $(x - \alpha)^2 = 4a(y - \beta)$ | Upward (vertex $(\alpha, \beta)$) | $(\alpha + 2at, \beta + at^2)$ |

Notice how shifted forms work: if $(y - \beta)^2 = 4a(x - \alpha)$, simply set $Y = y - \beta = 2at$ and $X = x - \alpha = at^2$, giving $x = \alpha + at^2$ and $y = \beta + 2at$.

### Example 1: Parametric Equations of $y^2 = 8x$

Find the parametric equations of the parabola $y^2 = 8x$.

**Idea / Strategy:** Compare $y^2 = 8x$ with the standard form $y^2 = 4ax$ to find $a$, then substitute $a$ into $(at^2, 2at)$.

**Step 1:** Identify $a$.

$$
4a = 8 \implies a = 2
$$

**Step 2:** Write $x$ and $y$ in terms of $t$.

$$
x = at^2 = 2t^2
$$

$$
y = 2at = 2(2)t = 4t
$$

Thus, the parametric equations are $x = 2t^2$ and $y = 4t$, where $t \in \mathbb{R}$.

### Example 2: Parametric Equations of a Shifted Parabola

Find the parametric equations of the parabola $(y - 1)^2 = 16(x - 8)$.

**Idea / Strategy:** Match the equation with $(y - \beta)^2 = 4a(x - \alpha)$ to extract $\alpha$, $\beta$, and $a$.

**Step 1:** Identify the vertex and $a$.
Comparing $(y - 1)^2 = 16(x - 8)$ with $(y - \beta)^2 = 4a(x - \alpha)$:

$$
\alpha = 8, \quad \beta = 1, \quad 4a = 16 \implies a = 4
$$

**Step 2:** Substitute into the shifted parametric form $x - \alpha = at^2$ and $y - \beta = 2at$.

$$
x - 8 = 4t^2 \implies x = 8 + 4t^2
$$

$$
y - 1 = 2(4)t \implies y = 1 + 8t
$$

Therefore, the parametric equations are $x = 8 + 4t^2$ and $y = 1 + 8t$.

### Example 3: Finding the Parameter $t$ of a Given Point

Find the parameter $t$ of the point $\left(\frac{1}{2}, -2\right)$ on the parabola $y^2 = 8x$.

**Idea / Strategy:** Equate the $y$-coordinate to $2at$ (rather than $x$ to $at^2$, which gives $\pm t$) so you get a unique value of $t$ directly, then verify with $x$.

**Step 1:** Find $a$ from $y^2 = 8x$:

$$
4a = 8 \implies a = 2
$$

**Step 2:** Use $y = 2at$ to solve for $t$:

$$
2(2)t = -2 \implies 4t = -2 \implies t = -\frac{1}{2}
$$

**Step 3:** Domain / consistency check with $x = at^2$:

$$
x = 2\left(-\frac{1}{2}\right)^2 = 2 \cdot \frac{1}{4} = \frac{1}{2}
$$

Both coordinates match, so the parameter is $t = -\frac{1}{2}$.

### Example 4: Identifying a Parabola from Parametric Equations

Identify the parabola represented by the parametric equations $x - 2 = t^2$ and $y = 2t$.

**Idea / Strategy:** Eliminate the parameter $t$ between the two equations to recover the Cartesian equation.

**Step 1:** Express $t$ from the linear equation $y = 2t$:

$$
t = \frac{y}{2}
$$

**Step 2:** Substitute $t = \frac{y}{2}$ into $x - 2 = t^2$:

$$
x - 2 = \left(\frac{y}{2}\right)^2 \implies x - 2 = \frac{y^2}{4} \implies y^2 = 4(x - 2)
$$

This is a rightward-opening shifted parabola with vertex $(2, 0)$ and $a = 1$.

---

## Equation, Slope, and Length of a Chord Joining $t_1$ and $t_2$

Let $P(at_1^2, 2at_1)$ and $Q(at_2^2, 2at_2)$ be two distinct points ($t_1 \neq t_2$) on the parabola $y^2 = 4ax$.

![Diagram of a parabola with a chord PQ connecting two points on the curve](assets/parabola-chord.webp)
*Figure: A chord PQ joining two points on a parabola, represented parametrically by parameters t1 and t2.*

### Derivation of Slope and Equation

**Step 1: Slope of $PQ$.**
Using the slope formula between $(at_1^2, 2at_1)$ and $(at_2^2, 2at_2)$:

$$
m_{PQ} = \frac{2at_2 - 2at_1}{at_2^2 - at_1^2} = \frac{2a(t_2 - t_1)}{a(t_2 - t_1)(t_2 + t_1)} = \frac{2}{t_1 + t_2}
$$

Note the domain check: $t_1 + t_2 \neq 0$. If $t_1 + t_2 = 0$, then $t_2 = -t_1$, the $x$-coordinates are equal ($at_1^2 = at_2^2$), and the chord is vertical (parallel to the $y$-axis, a double ordinate) with equation $x = at_1^2$.

**Step 2: Equation of chord $PQ$.**
Using the point-slope form at $P(at_1^2, 2at_1)$:

$$
y - 2at_1 = \frac{2}{t_1 + t_2}(x - at_1^2)
$$

Multiply both sides by $(t_1 + t_2)$:

$$
y(t_1 + t_2) - 2at_1^2 - 2at_1 t_2 = 2x - 2at_1^2
$$

Rearranging gives the standard **chord equation**:

$$
2x - y(t_1 + t_2) + 2at_1 t_2 = 0
$$

Dividing by $2$ gives a helpful **memory form** using the Arithmetic Mean ($\text{AM} = \frac{t_1 + t_2}{2}$) and Geometric Mean ($\text{GM} = \sqrt{t_1 t_2}$):

$$
x - y\left(\frac{t_1 + t_2}{2}\right) + a t_1 t_2 = 0 \implies x - y(\text{AM}) + a(\text{GM})^2 = 0
$$

Notice that when $t_1 + t_2 = 0$, this general equation still works: $2x + 2a(-t_1^2) = 0 \implies x = at_1^2$.

### Length of the Chord Joining $t_1$ and $t_2$

Using the distance formula between $P(at_1^2, 2at_1)$ and $Q(at_2^2, 2at_2)$:

$$
PQ = \sqrt{(at_1^2 - at_2^2)^2 + (2at_1 - 2at_2)^2}
$$

Factor out $a^2(t_1 - t_2)^2$ inside the square root:

$$
PQ = \sqrt{a^2(t_1 - t_2)^2\left[(t_1 + t_2)^2 + 4\right]} = a|t_1 - t_2|\sqrt{(t_1 + t_2)^2 + 4}
$$

### Chord Subtending a Right Angle at the Vertex

Suppose a chord $PQ$ joining $P(at_1^2, 2at_1)$ and $Q(at_2^2, 2at_2)$ subtends a right angle ($90^\circ$) at the vertex $O(0, 0)$ of $y^2 = 4ax$.

**Step 1:** Find the slopes of $OP$ and $OQ$:

$$
m_1 = \frac{2at_1 - 0}{at_1^2 - 0} = \frac{2}{t_1}, \qquad m_2 = \frac{2at_2 - 0}{at_2^2 - 0} = \frac{2}{t_2}
$$

**Step 2:** Apply the perpendicularity condition $m_1 m_2 = -1$ (for $t_1, t_2 \neq 0$):

$$
\left(\frac{2}{t_1}\right)\left(\frac{2}{t_2}\right) = -1 \implies t_1 t_2 = -4
$$

**Step 3:** Substitute $t_1 t_2 = -4$ into the chord equation $2x - y(t_1 + t_2) + 2at_1 t_2 = 0$:

$$
2x - y(t_1 + t_2) + 2a(-4) = 0 \implies 2(x - 4a) - (t_1 + t_2)y = 0
$$

This is of the form $L_1 + \lambda L_2 = 0$, which passes through the intersection of $x - 4a = 0$ and $y = 0$. Therefore, **every chord of $y^2 = 4ax$ that subtends a right angle at the vertex always passes through the fixed point $(4a, 0)$**.

### Example 5: Applying the Chord Formula and Right-Angle Property

On the parabola $y^2 = 8x$, a chord $PQ$ joins points with parameters $t_1 = 2$ and $t_2 = -2$. Find its equation, slope, and length, and verify whether it subtends a right angle at the vertex.

**Idea / Strategy:** Identify $a = 2$ and apply the chord equation, slope, length formula, and the $t_1 t_2 = -4$ criterion.

**Step 1:** Identify $a$ and compute $t_1 + t_2$ and $t_1 t_2$:

$$
4a = 8 \implies a = 2
$$

$$
t_1 + t_2 = 2 + (-2) = 0, \qquad t_1 t_2 = 2(-2) = -4
$$

**Step 2:** Equation and slope:
Substituting into $2x - y(t_1 + t_2) + 2at_1 t_2 = 0$:

$$
2x - y(0) + 2(2)(-4) = 0 \implies 2x - 16 = 0 \implies x = 8
$$

Since $t_1 + t_2 = 0$, the chord is vertical (slope is undefined).

**Step 3:** Length of $PQ$:

$$
PQ = a|t_1 - t_2|\sqrt{(t_1 + t_2)^2 + 4} = 2|2 - (-2)|\sqrt{0^2 + 4} = 2(4)(2) = 16
$$

**Step 4:** Right-angle check at the vertex:
Since $t_1 t_2 = -4$, $\angle POQ = 90^\circ$, and indeed $x = 8 = 4a$ passes through $(4a, 0) = (8, 0)$.

---

## Focal Chords and Their Properties

A **focal chord** is any chord of the parabola $y^2 = 4ax$ that passes through the focus $S(a, 0)$.

### Condition for a Focal Chord: $t_1 t_2 = -1$

Substitute $(x, y) = (a, 0)$ into the chord equation $2x - y(t_1 + t_2) + 2at_1 t_2 = 0$:

$$
2a - 0 \cdot (t_1 + t_2) + 2at_1 t_2 = 0 \implies 2a(1 + t_1 t_2) = 0
$$

Since $a \neq 0$, we obtain the fundamental focal chord condition:

$$
t_1 t_2 = -1 \implies t_2 = -\frac{1}{t_1}
$$

If one endpoint of a focal chord has parameter $t$ ($t \neq 0$), the other endpoint has parameter $-\frac{1}{t}$. Thus, the endpoints of a focal chord can always be written in terms of **one variable** $t$:

$$
P(at^2, 2at) \quad \text{and} \quad Q\left(\frac{a}{t^2}, -\frac{2a}{t}\right)
$$

### Length of a Focal Chord in Terms of $t$

Substitute $t_1 = t$ and $t_2 = -\frac{1}{t}$ into the chord length formula:

$$
\ell_f = a|t_1 - t_2|\sqrt{(t_1 + t_2)^2 + 4} = a\left|t + \frac{1}{t}\right|\sqrt{\left(t - \frac{1}{t}\right)^2 + 4}
$$

Notice that $\left(t - \frac{1}{t}\right)^2 + 4 = t^2 - 2 + \frac{1}{t^2} + 4 = t^2 + 2 + \frac{1}{t^2} = \left(t + \frac{1}{t}\right)^2$. Hence:

$$
\ell_f = a\left|t + \frac{1}{t}\right|\sqrt{\left(t + \frac{1}{t}\right)^2} = a\left(t + \frac{1}{t}\right)^2
$$

### Example 6: Product of Abscissae and Ordinates of Focal Chord Endpoints

If $(x_1, y_1)$ and $(x_2, y_2)$ are the endpoints of a focal chord of the parabola $y^2 = 4ax$, find the values of $x_1 x_2$ and $y_1 y_2$.

**Idea / Strategy:** Express both endpoints using the single-parameter focal chord representation $(at^2, 2at)$ and $\left(\frac{a}{t^2}, -\frac{2a}{t}\right)$, then multiply.

**Step 1:** Write the coordinates of the endpoints:

$$
(x_1, y_1) = (at^2, 2at), \qquad (x_2, y_2) = \left(\frac{a}{t^2}, -\frac{2a}{t}\right)
$$

**Step 2:** Compute $x_1 x_2$:

$$
x_1 x_2 = (at^2)\left(\frac{a}{t^2}\right) = a^2
$$

**Step 3:** Compute $y_1 y_2$:

$$
y_1 y_2 = (2at)\left(-\frac{2a}{t}\right) = -4a^2
$$

These two invariants ($x_1 x_2 = a^2$ and $y_1 y_2 = -4a^2$) are valid for every focal chord of $y^2 = 4ax$.

### Example 7: Finding the Other End and Length of a Focal Chord

Find the length and the other end of the focal chord of the parabola $y^2 = 8x$ passing through $(2, -4)$.

**Idea / Strategy:** Find $a$ and the parameter $t$ of $(2, -4)$, then use $t_2 = -\frac{1}{t}$ for the other end and $\ell_f = a\left(t + \frac{1}{t}\right)^2$ for the length.

**Step 1:** Find $a$ and $t$ for the given point $(2, -4)$:

$$
4a = 8 \implies a = 2
$$

Using $y = 2at$:

$$
2(2)t = -4 \implies 4t = -4 \implies t = -1
$$

(Check $x = at^2 = 2(-1)^2 = 2$, which matches.)

**Step 2:** Find the other endpoint using $t_2 = -\frac{1}{t} = -\frac{1}{-1} = 1$:

$$
\left(\frac{a}{t^2}, -\frac{2a}{t}\right) = \left(\frac{2}{(-1)^2}, -\frac{2(2)}{-1}\right) = (2, 4)
$$

**Step 3:** Compute the length of the focal chord:

$$
\ell_f = a\left(t + \frac{1}{t}\right)^2 = 2(-1 + (-1))^2 = 2(-2)^2 = 8
$$

Notice that $(2, -4)$ and $(2, 4)$ are the ends of the latus rectum, whose length is $4a = 8$.

---

## Length of Chord Intercepted on $y = mx + c$ and Focal Chord at Angle $\alpha$

Sometimes a chord is given by a Cartesian line $y = mx + c$ rather than by parameters $t_1, t_2$.

### Length of Chord Intercepted by $y = mx + c$ on $y^2 = 4ax$

Let the line $y = mx + c$ ($m \neq 0$) intersect the parabola $y^2 = 4ax$ at $A(x_1, y_1)$ and $B(x_2, y_2)$.

**Step 1:** Express the distance $\ell$ in terms of $x_1$ and $x_2$.
Since both points lie on $y = mx + c$, we have $y_2 - y_1 = m(x_2 - x_1)$, so:

$$
\ell^2 = (x_2 - x_1)^2 + (y_2 - y_1)^2 = (x_2 - x_1)^2(1 + m^2)
$$

$$
\ell = |x_1 - x_2|\sqrt{1 + m^2} = \sqrt{(1 + m^2)\left[(x_1 + x_2)^2 - 4x_1 x_2\right]}
$$

**Step 2:** Form the quadratic in $x$ by substituting $y = mx + c$ into $y^2 = 4ax$:

$$
(mx + c)^2 = 4ax \implies m^2 x^2 + 2(mc - 2a)x + c^2 = 0
$$

By Vieta's formulas:

$$
x_1 + x_2 = -\frac{2(mc - 2a)}{m^2}, \qquad x_1 x_2 = \frac{c^2}{m^2}
$$

**Step 3:** Compute $(x_1 + x_2)^2 - 4x_1 x_2$:

$$
(x_1 + x_2)^2 - 4x_1 x_2 = \frac{4(mc - 2a)^2}{m^4} - \frac{4c^2}{m^2} = \frac{4\left(m^2 c^2 - 4amc + 4a^2 - m^2 c^2\right)}{m^4} = \frac{16a(a - cm)}{m^4}
$$

Taking the square root (which requires $a(a - cm) > 0$ for two distinct real intersections):

$$
\ell = \frac{4}{m^2}\sqrt{a(1 + m^2)(a - cm)}
$$

### Length of a Focal Chord Making Angle $\alpha$ with the $x$-axis

If the chord $y = mx + c$ is a focal chord making an angle $\alpha$ ($\alpha \neq 0, \pi$) with the positive $x$-axis, then:
- Its slope is $m = \tan\alpha$.
- It passes through the focus $(a, 0)$, so $0 = ma + c \implies c = -am$.

Substitute $c = -am$ into the chord length formula:

$$
\ell_f = \frac{4}{m^2}\sqrt{a(1 + m^2)\big(a - m(-am)\big)} = \frac{4}{m^2}\sqrt{a^2(1 + m^2)^2} = \frac{4a(1 + m^2)}{m^2}
$$

Now substitute $m = \tan\alpha$:

$$
\ell_f = \frac{4a(1 + \tan^2\alpha)}{\tan^2\alpha} = \frac{4a\sec^2\alpha}{\tan^2\alpha} = \frac{4a}{\sin^2\alpha} = 4a\csc^2\alpha
$$

Notice that since $\csc^2\alpha \ge 1$, the minimum length of any focal chord is $4a$ (achieved when $\alpha = 90^\circ$, i.e., the latus rectum).

### Example 8: Range of $t_1 t_2$ for a Family of Chords (JEE Level)

The line $2(x - a) + cy = 0$ cuts the parabola $y^2 = 8x$ at $P(2t_1^2, 4t_1)$ and $Q(2t_2^2, 4t_2)$. If $a \in [1, 2]$ and $c \in \mathbb{R}$, find the interval to which $t_1 t_2$ belongs.

**Idea / Strategy:** Identify the fixed point on the $x$-axis through which the line always passes, then use the collinearity of $P$, $Q$, and that fixed point (or the chord equation) to express $t_1 t_2$ in terms of $a$.

**Step 1:** Find the fixed point on the line $2(x - a) + cy = 0$.
Regardless of $c \in \mathbb{R}$, setting $y = 0$ gives $2(x - a) = 0 \implies x = a$. Thus, the line always passes through $R(a, 0)$.

**Step 2:** Use collinearity of $P(2t_1^2, 4t_1)$, $Q(2t_2^2, 4t_2)$, and $R(a, 0)$ (equating slopes of $PR$ and $QR$):

$$
\frac{4t_1 - 0}{2t_1^2 - a} = \frac{4t_2 - 0}{2t_2^2 - a}
$$

**Step 3:** Cross-multiply and simplify (with $t_1 \neq t_2$):

$$
4t_1(2t_2^2 - a) = 4t_2(2t_1^2 - a)
$$

$$
2t_1 t_2^2 - at_1 = 2t_1^2 t_2 - at_2
$$

$$
2t_1 t_2(t_2 - t_1) = -a(t_2 - t_1)
$$

Since $P$ and $Q$ are distinct ($t_1 \neq t_2$), divide by $(t_2 - t_1)$:

$$
2t_1 t_2 = -a \implies t_1 t_2 = -\frac{a}{2}
$$

(Alternatively, using the chord equation $2x - y(t_1 + t_2) + 2(2)t_1 t_2 = 0$ passing through $(a, 0)$ gives $2a + 4t_1 t_2 = 0 \implies t_1 t_2 = -\frac{a}{2}$.)

**Step 4:** Find the range of $t_1 t_2$ for $a \in [1, 2]$:

$$
2 \le a \le 4 \implies -4 \le -a \le -2 \implies -2 \le -\frac{a}{2} \le -1
$$

Therefore, $t_1 t_2 \in [-2, -1]$.

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Parametric point on $y^2 = 4ax$ | $(at^2, 2at)$ | $t \in \mathbb{R}$, $a > 0$ |
| Parametric point on $(y - \beta)^2 = 4a(x - \alpha)$ | $(\alpha + at^2, \beta + 2at)$ | $t \in \mathbb{R}$, vertex $(\alpha, \beta)$ |
| Slope of chord joining $t_1, t_2$ | $m = \frac{2}{t_1 + t_2}$ | $t_1 + t_2 \neq 0$ (vertical if $t_1 + t_2 = 0$) |
| Equation of chord joining $t_1, t_2$ | $2x - y(t_1 + t_2) + 2at_1 t_2 = 0$ | $t_1 \neq t_2$ |
| Memory form of chord | $x - y(\text{AM}) + a(\text{GM})^2 = 0$ | $\text{AM} = \frac{t_1 + t_2}{2}$, $\text{GM}^2 = t_1 t_2$ |
| Length of chord joining $t_1, t_2$ | $a|t_1 - t_2|\sqrt{(t_1 + t_2)^2 + 4}$ | $y^2 = 4ax$ |
| Chord subtending $90^\circ$ at vertex | $t_1 t_2 = -4$; passes through $(4a, 0)$ | $t_1, t_2 \neq 0$ |
| Focal chord condition & other end | $t_1 t_2 = -1$; $Q\left(\frac{a}{t^2}, -\frac{2a}{t}\right)$ | $t \neq 0$ |
| Focal chord coordinate products | $x_1 x_2 = a^2$, $y_1 y_2 = -4a^2$ | Endpoints of any focal chord |
| Length of focal chord (parameter $t$) | $\ell_f = a\left(t + \frac{1}{t}\right)^2$ | $t \neq 0$ |
| Length of chord on $y = mx + c$ | $\ell = \frac{4}{m^2}\sqrt{a(1 + m^2)(a - cm)}$ | $m \neq 0$, $a(a - cm) > 0$ |
| Length of focal chord at angle $\alpha$ | $\ell_f = 4a\csc^2\alpha$ | $\alpha \neq 0, \pi$ |

---

## Common Mistakes and JEE Traps

1. **Wrong:** Using $x = at^2$ first to find the parameter $t$ of a point, e.g., $2t^2 = 2 \implies t = 1$ (forgetting $t = -1$).
   **Right:** Always find $t$ from the **linear** coordinate $y = 2at$ (for $y^2 = 4ax$), which gives a unique sign, and then verify with $x = at^2$.

2. **Wrong:** Confusing the focal chord condition ($t_1 t_2 = -1$) with the right-angle-at-vertex chord condition ($t_1 t_2 = -4$).
   **Right:** A focal chord passes through $(a, 0)$ and has $t_1 t_2 = -1$. A chord subtending $90^\circ$ at the vertex $(0, 0)$ passes through $(4a, 0)$ and has $t_1 t_2 = -4$.

3. **Wrong:** Writing the focal chord length as $4a\sec^2\alpha$ for $y^2 = 4ax$ when $\alpha$ is the angle with the $x$-axis.
   **Right:** For $y^2 = 4ax$, the focal chord making angle $\alpha$ with the $x$-axis (the axis of the parabola) has length $4a\csc^2\alpha$. (It becomes $4a\sec^2\alpha$ only if $\alpha$ is measured from the $y$-axis, or for $x^2 = 4ay$.)

4. **Wrong:** Applying $2x - y(t_1 + t_2) + 2at_1 t_2 = 0$ directly to a shifted parabola like $(y - 1)^2 = 16(x - 8)$ without shifting $x$ and $y$.
   **Right:** Replace $x$ by $(x - \alpha)$ and $y$ by $(y - \beta)$ in all standard chord formulas when working with $(y - \beta)^2 = 4a(x - \alpha)$.

---

## Quick Check (Try It Yourself)

1. Find the parameter $t$ of the point $(11, 9)$ on the shifted parabola $(y - 1)^2 = 16(x - 7)$.

<details>
<summary>Show Answer & Explanation</summary>

Comparing $(y - 1)^2 = 16(x - 7)$ with $(y - \beta)^2 = 4a(x - \alpha)$ gives $\alpha = 7$, $\beta = 1$, and $4a = 16 \implies a = 4$.

Using $y = \beta + 2at$:

$$9 = 1 + 2(4)t \implies 8 = 8t \implies t = 1$$

Check with $x = \alpha + at^2$: $7 + 4(1)^2 = 11$, which matches. Thus, $t = 1$.

</details>

2. If $P(4, 4)$ is one endpoint of a focal chord of the parabola $y^2 = 4x$, find the coordinates of the other endpoint $Q$ and the length of $PQ$.

<details>
<summary>Show Answer & Explanation</summary>

For $y^2 = 4x$, $4a = 4 \implies a = 1$.

From $y = 2at$ at $P(4, 4)$: $4 = 2(1)t \implies t = 2$.

For a focal chord, $t_2 = -\frac{1}{t} = -\frac{1}{2}$, so the other endpoint is:

$$Q\left(a t_2^2, 2a t_2\right) = \left(1 \cdot \left(-\frac{1}{2}\right)^2, 2(1)\left(-\frac{1}{2}\right)\right) = \left(\frac{1}{4}, -1\right)$$

The length of the focal chord is:

$$PQ = a\left(t + \frac{1}{t}\right)^2 = 1\left(2 + \frac{1}{2}\right)^2 = \left(\frac{5}{2}\right)^2 = \frac{25}{4}$$

</details>

3. A chord of the parabola $y^2 = 12x$ subtends a right angle at the vertex. If one endpoint has parameter $t_1 = 2$, find the coordinates of the other endpoint and the fixed point through which the chord passes.

<details>
<summary>Show Answer & Explanation</summary>

For $y^2 = 12x$, $4a = 12 \implies a = 3$.

Since the chord subtends a right angle at the vertex, $t_1 t_2 = -4$:

$$2t_2 = -4 \implies t_2 = -2$$

The other endpoint is $(at_2^2, 2at_2) = (3(-2)^2, 2(3)(-2)) = (12, -12)$.

Every chord subtending $90^\circ$ at the vertex passes through $(4a, 0) = (12, 0)$. (Here both endpoints have $x = 12$, so the chord is the vertical line $x = 12$, which passes through $(12, 0)$.)

</details>

