# Tangents to an Ellipse and Director Circle

## Introduction

A tangent to a curve is a line that just grazes it at a single point without cutting across it locally. For an ellipse, tangents govern how light or sound waves reflect between the two foci, how a straight line grazes an elliptical orbit, and how we measure the spread of the curve from an outside point.

In JEE Main and JEE Advanced, tangents to an ellipse and its **director circle** are among the highest-yield topics in coordinate geometry because they combine quadratic discriminants, trigonometry, and circle geometry in a single problem.

**Prerequisites:** Before starting this lesson, you should be comfortable with:

- The standard equation of an ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ ($a > b$), its eccentricity $e = \sqrt{1 - \frac{b^2}{a^2}}$, and directrices $x = \pm \frac{a}{e}$.
- Parametric coordinates $(a\cos\theta, b\sin\theta)$ of a point on the ellipse, where $\theta$ is the eccentric angle.
- Basic straight-line and circle equations, including the perpendicular distance from a point to a line.

---

## Intersection of a Line and an Ellipse

**Intuition:** Imagine sliding a straight line of fixed slope $m$ across the coordinate plane toward an ellipse. Far away, the line misses the ellipse completely (zero intersection points). As you slide it closer, it eventually grazes the ellipse at one point (a tangent), and if you push it further in, it slices through the ellipse at two distinct points (a secant).

Algebraically, we find the intersection of the line

$$
y = mx + c
$$

and the standard ellipse

$$
\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1
$$

by substituting $y = mx + c$ into the ellipse equation:

$$
b^2 x^2 + a^2 (mx + c)^2 = a^2 b^2
$$

Expanding and collecting powers of $x$ gives a quadratic equation in $x$:

$$
(a^2 m^2 + b^2)x^2 + 2a^2 cm x + a^2(c^2 - b^2) = 0
$$

Since $a^2 m^2 + b^2 > 0$ for all real $m$, this is always a true quadratic. Its discriminant $D$ determines how many real points of intersection exist:

$$
D = (2a^2 cm)^2 - 4(a^2 m^2 + b^2) \cdot a^2(c^2 - b^2)
$$

$$
D = 4a^4 m^2 c^2 - 4a^2(a^2 m^2 c^2 - a^2 b^2 m^2 + b^2 c^2 - b^4)
$$

$$
D = 4a^2 b^2 (a^2 m^2 + b^2 - c^2)
$$

Because $4a^2 b^2 > 0$, the sign of $D$ depends entirely on $a^2 m^2 + b^2 - c^2$:

| Discriminant Condition | Algebraic Condition | Geometric Meaning |
| :--- | :--- | :--- |
| $D > 0$ | $c^2 < a^2 m^2 + b^2$ | Line intersects the ellipse at **two distinct real points** (secant) |
| $D = 0$ | $c^2 = a^2 m^2 + b^2$ | Line **touches** the ellipse at **one point** (tangent) |
| $D < 0$ | $c^2 > a^2 m^2 + b^2$ | Line does **not intersect** the ellipse at any real point |

### Example 1: Finding the Tangency Parameter

Find the values of $\lambda$ for which the line $y = x + \lambda$ touches the ellipse $9x^2 + 16y^2 = 144$.

**Idea / Strategy:** Convert the ellipse to standard form to identify $a^2$ and $b^2$, match the line to $y = mx + c$, and apply the tangency condition $D = 0$ (i.e., $c^2 = a^2 m^2 + b^2$).

**Step 1: Rewrite the ellipse in standard form.**

Divide $9x^2 + 16y^2 = 144$ by $144$:

$$
\frac{x^2}{16} + \frac{y^2}{9} = 1
$$

Comparing with $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$, we get $a^2 = 16$ and $b^2 = 9$.

**Step 2: Identify $m$ and $c$ from the line.**

Comparing $y = x + \lambda$ with $y = mx + c$, we have $m = 1$ and $c = \lambda$.

**Step 3: Apply the tangency condition $c^2 = a^2 m^2 + b^2$.**

$$
\lambda^2 = 16(1)^2 + 9 = 25
$$

$$
\lambda = \pm 5
$$

Therefore, the line touches the ellipse when $\lambda = 5$ or $\lambda = -5$.

---

## Slope Form of a Tangent

**Intuition:** For any chosen slope $m \in \mathbb{R}$, there are always exactly two parallel lines that graze the ellipse on opposite sides one with a positive $y$-intercept and one with a negative $y$-intercept.

From the tangency condition $D = 0$, we found:

$$
c^2 = a^2 m^2 + b^2 \implies c = \pm\sqrt{a^2 m^2 + b^2}
$$

Substituting this back into $y = mx + c$ gives the **slope form of a tangent** to $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$:

$$
y = mx \pm \sqrt{a^2 m^2 + b^2}
$$

This line is a tangent to the ellipse for **all** $m \in \mathbb{R}$.

**Domain Check (Vertical Tangents):** The slope form covers every finite slope $m \in \mathbb{R}$, but it cannot represent a **vertical tangent** ($m$ undefined). For $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$, the vertical tangents occur at the vertices $(\pm a, 0)$ and have equations $x = \pm a$. Always check for vertical tangents separately when finding tangents from an external point!

### Example 2: Tangents Parallel to a Given Line

Find the equations of the tangents to the ellipse $3x^2 + 4y^2 = 12$ that are parallel to the line $y + 2x = 4$.

**Idea / Strategy:** Parallel lines share the same slope $m$. Put the ellipse in standard form, extract $m$ from the given line, and plug into $y = mx \pm \sqrt{a^2 m^2 + b^2}$.

**Step 1: Put the ellipse in standard form.**

Divide $3x^2 + 4y^2 = 12$ by $12$:

$$
\frac{x^2}{4} + \frac{y^2}{3} = 1
$$

So $a^2 = 4$ and $b^2 = 3$.

**Step 2: Find the slope $m$.**

Rewrite $y + 2x = 4$ as $y = -2x + 4$. Since the tangent is parallel to this line, its slope is $m = -2$.

**Step 3: Substitute into the slope form.**

$$
y = -2x \pm \sqrt{4(-2)^2 + 3} = -2x \pm \sqrt{16 + 3} = -2x \pm \sqrt{19}
$$

Thus, the required tangents are $y = -2x + \sqrt{19}$ and $y = -2x - \sqrt{19}$.

### Example 3: Tangents Perpendicular to a Given Line

Find the equations of the tangents to the ellipse $3x^2 + 4y^2 = 12$ that are perpendicular to the line $y + 2x = 4$.

**Idea / Strategy:** Use $m_1 m_2 = -1$ to find the slope of the perpendicular tangents, then apply the slope form.

**Step 1: Identify $a^2, b^2$, and the slope $m$.**

From $3x^2 + 4y^2 = 12$, we have $\frac{x^2}{4} + \frac{y^2}{3} = 1$, so $a^2 = 4$ and $b^2 = 3$.

The given line $y = -2x + 4$ has slope $-2$. A line perpendicular to it has slope:

$$
m = -\frac{1}{-2} = \frac{1}{2}
$$

**Step 2: Apply the slope form.**

$$
y = \frac{1}{2}x \pm \sqrt{4\left(\frac{1}{2}\right)^2 + 3} = \frac{1}{2}x \pm \sqrt{1 + 3} = \frac{1}{2}x \pm 2
$$

Multiplying through by $2$ gives $x - 2y \pm 4 = 0$.

### Example 4: Tangents from an External Point (Standard Case)

Find the equations of the tangents to the ellipse $9x^2 + 16y^2 = 144$ passing through the point $(2, 3)$.

**Idea / Strategy:** Write the equation of any non-vertical line through $(2, 3)$ in point-slope form $y - 3 = m(x - 2)$, express it as $y = mx + c$, and solve $c^2 = a^2 m^2 + b^2$ for $m$.

**Step 1: Convert the ellipse to standard form.**

$$
\frac{x^2}{16} + \frac{y^2}{9} = 1 \implies a^2 = 16, \quad b^2 = 9
$$

**Step 2: Write the line through $(2, 3)$ and apply $c^2 = a^2 m^2 + b^2$.**

$$
y - 3 = m(x - 2) \implies y = mx + (3 - 2m)
$$

Here $c = 3 - 2m$. Setting $c^2 = a^2 m^2 + b^2$:

$$
(3 - 2m)^2 = 16m^2 + 9
$$

$$
9 - 12m + 4m^2 = 16m^2 + 9
$$

$$
12m^2 + 12m = 0 \implies 12m(m + 1) = 0
$$

So $m = 0$ or $m = -1$.

**Step 3: Substitute $m$ back into $y - 3 = m(x - 2)$.**

- For $m = 0$: $y - 3 = 0 \implies y = 3$.
- For $m = -1$: $y - 3 = -1(x - 2) \implies x + y = 5$.

**Domain Check:** Notice that if you instead substituted $(2, 3)$ into $y = mx \pm \sqrt{16m^2 + 9}$ and squared, you would still get $m = 0, -1$, but plugging those back into the $\pm$ formula would produce four lines, two of which do not pass through $(2, 3)$. Always substitute $m$ back into $y - y_1 = m(x - x_1)$!

### Example 5: Tangents from an External Point (General Quadratic Case)

Find the equations of the tangents to the ellipse $\frac{x^2}{50} + \frac{y^2}{32} = 1$ which pass through the point $(15, -4)$.

**Idea / Strategy:** Set up $y + 4 = m(x - 15)$, isolate $c$, and solve the resulting quadratic in $m$ from $c^2 = a^2 m^2 + b^2$.

**Step 1: Write the line through $(15, -4)$.**

$$
y + 4 = m(x - 15) \implies y = mx - (15m + 4)
$$

Here $a^2 = 50$, $b^2 = 32$, and $c = -(15m + 4)$.

**Step 2: Apply $c^2 = a^2 m^2 + b^2$ and solve for $m$.**

$$
(15m + 4)^2 = 50m^2 + 32
$$

$$
225m^2 + 120m + 16 = 50m^2 + 32
$$

$$
175m^2 + 120m - 16 = 0
$$

Factoring the quadratic:

$$
(5m + 4)(35m - 4) = 0 \implies m = -\frac{4}{5} \quad \text{or} \quad m = \frac{4}{35}
$$

**Step 3: Write the tangent equations using $y + 4 = m(x - 15)$.**

- For $m = -\frac{4}{5}$: $y + 4 = -\frac{4}{5}(x - 15) \implies 4x + 5y = 40$.
- For $m = \frac{4}{35}$: $y + 4 = \frac{4}{35}(x - 15) \implies 4x - 35y = 200$.

### Example 6: Vertical Tangent Edge Case from an External Point

Find the equations of the tangents to the ellipse $3x^2 + 4y^2 = 12$ which pass through the point $(2, 1)$.

**Idea / Strategy:** Use the slope form $y = mx \pm \sqrt{a^2 m^2 + b^2}$ and watch what happens when the $m^2$ term cancels that signals one of the tangents is vertical!

**Step 1: Identify $a^2$ and $b^2$ and substitute $(2, 1)$.**

From $3x^2 + 4y^2 = 12$, we have $\frac{x^2}{4} + \frac{y^2}{3} = 1$, so $a^2 = 4$ and $b^2 = 3$.

The tangent has the form $y = mx \pm \sqrt{4m^2 + 3}$. Passing through $(2, 1)$ gives:

$$
1 = 2m \pm \sqrt{4m^2 + 3} \implies 1 - 2m = \pm\sqrt{4m^2 + 3}
$$

Squaring both sides:

$$
4m^2 - 4m + 1 = 4m^2 + 3 \implies -4m = 2 \implies m = -\frac{1}{2}
$$

**Step 2: Recover the missing vertical tangent.**

Since $(2, 1)$ lies outside the ellipse ($\frac{2^2}{4} + \frac{1^2}{3} = 1 + \frac{1}{3} > 1$), there **must** be two tangents! Why did we only get one value of $m$? Because the $m^2$ terms cancelled ($x_1^2 = a^2 \implies 4 = 4$), meaning the second tangent has an undefined slope it is the vertical line $x = 2$, which touches the ellipse at its vertex $(2, 0)$.

**Step 3: Write both equations.**

- For $m = -\frac{1}{2}$: $y - 1 = -\frac{1}{2}(x - 2) \implies y = -\frac{x}{2} + 2$ (or $x + 2y = 4$).
- Vertical tangent: $x = 2$.

---

## Point Form and Parametric Form of a Tangent

**Intuition:** Instead of specifying a tangent by its slope, we often know the exact point of contact on the ellipse either in Cartesian coordinates $(x_1, y_1)$ or via the eccentric angle $\theta$ as $(a\cos\theta, b\sin\theta)$.

![Geometric construction of a tangent line to an ellipse at a point on the curve](assets/ellipse-tangent.webp)
*Figure: A tangent line grazing an ellipse at a single point of contact.*

### Point Form ($T = 0$)

For the ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$, the equation of the tangent at a point $P(x_1, y_1)$ **on the ellipse** is obtained by the standard replacement rule ($x^2 \to xx_1$, $y^2 \to yy_1$):

$$
T = 0 \implies \frac{xx_1}{a^2} + \frac{yy_1}{b^2} = 1
$$

**Proof (via implicit differentiation):** Differentiating $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ with respect to $x$:

$$
\frac{2x}{a^2} + \frac{2y}{b^2}\frac{dy}{dx} = 0 \implies \left.\frac{dy}{dx}\right|_{(x_1, y_1)} = -\frac{b^2 x_1}{a^2 y_1}
$$

Using point-slope form at $(x_1, y_1)$ (for $y_1 \neq 0$):

$$
y - y_1 = -\frac{b^2 x_1}{a^2 y_1}(x - x_1) \implies \frac{yy_1}{b^2} - \frac{y_1^2}{b^2} = -\frac{xx_1}{a^2} + \frac{x_1^2}{a^2}
$$

$$
\frac{xx_1}{a^2} + \frac{yy_1}{b^2} = \frac{x_1^2}{a^2} + \frac{y_1^2}{b^2} = 1
$$

When $y_1 = 0$, $x_1 = \pm a$, and the formula $\frac{xx_1}{a^2} = 1$ gives $x = \pm a$, which still holds!

### Parametric Form

Substituting $x_1 = a\cos\theta$ and $y_1 = b\sin\theta$ into $T = 0$:

$$
\frac{x(a\cos\theta)}{a^2} + \frac{y(b\sin\theta)}{b^2} = 1 \implies \frac{x\cos\theta}{a} + \frac{y\sin\theta}{b} = 1
$$

Rewriting this in slope-intercept form gives the slope of the tangent at $P(\theta)$:

$$
\text{Slope} = -\frac{b\cos\theta}{a\sin\theta} = -\frac{b}{a}\cot\theta \quad (\theta \neq 0, \pi)
$$

### Example 7: Tangent at a Given Point on the Ellipse

Find the equation of the tangent at the point $(3, 2)$ on the ellipse $x^2 + 4y^2 = 25$.

**Idea / Strategy:** First verify that $(3, 2)$ lies on the ellipse, then directly apply the point form $T = 0$.

**Step 1: Verify the point lies on the ellipse.**

$$
3^2 + 4(2)^2 = 9 + 16 = 25
$$

Since it satisfies the equation, $(3, 2)$ is on the ellipse.

**Step 2: Apply $T = 0$.**

Replacing $x^2 \to x(3)$ and $y^2 \to y(2)$ in $x^2 + 4y^2 = 25$:

$$
x(3) + 4y(2) = 25 \implies 3x + 8y = 25
$$

### Example 8: Common Tangent to an Ellipse and a Circle

The tangent at $P\left(4\cos\theta, \frac{16}{\sqrt{11}}\sin\theta\right)$ to the ellipse $16x^2 + 11y^2 = 256$ is also a tangent to the circle $x^2 + y^2 - 2x - 15 = 0$. Find $\theta$, and also find the equation of the common tangent.

![Diagram showing common tangents shared between a circle and an ellipse](assets/circle-ellipse-tangents.webp)
*Figure: Common tangents touching both a circle and an ellipse simultaneously.*

**Idea / Strategy:** Write the parametric tangent at $P$ to the ellipse. For this line to also touch the circle, the perpendicular distance from the circle's centre to the line must equal the circle's radius ($p = r$).

**Step 1: Write the tangent at $P$ to the ellipse.**

The ellipse is $16x^2 + 11y^2 = 16^2$, or $\frac{x^2}{16} + \frac{y^2}{256/11} = 1$, with $a = 4$ and $b = \frac{16}{\sqrt{11}}$.

Using $T = 0$ at $P\left(4\cos\theta, \frac{16}{\sqrt{11}}\sin\theta\right)$:

$$
16(4\cos\theta)x + 11\left(\frac{16}{\sqrt{11}}\sin\theta\right)y = 256
$$

Dividing through by $16$:

$$
4x\cos\theta + \sqrt{11}y\sin\theta - 16 = 0
$$

**Step 2: Find the centre and radius of the circle.**

Complete the square for $x^2 + y^2 - 2x - 15 = 0$:

$$
(x - 1)^2 + y^2 = 16
$$

So the circle has centre $(1, 0)$ and radius $r = 4$.

**Step 3: Apply the tangency condition $p = r$.**

$$
\frac{|4\cos\theta(1) + \sqrt{11}\sin\theta(0) - 16|}{\sqrt{(4\cos\theta)^2 + (\sqrt{11}\sin\theta)^2}} = 4
$$

Since $\cos\theta \le 1$, we have $4\cos\theta - 16 < 0$, so $|4\cos\theta - 16| = 16 - 4\cos\theta = 4(4 - \cos\theta)$. Dividing both sides by $4$:

$$
4 - \cos\theta = \sqrt{16\cos^2\theta + 11\sin^2\theta}
$$

Using $\sin^2\theta = 1 - \cos^2\theta$:

$$
4 - \cos\theta = \sqrt{5\cos^2\theta + 11}
$$

Squaring both sides (both sides are positive since $4 - \cos\theta \ge 3 > 0$):

$$
16 - 8\cos\theta + \cos^2\theta = 5\cos^2\theta + 11
$$

$$
4\cos^2\theta + 8\cos\theta - 5 = 0
$$

$$
(2\cos\theta - 1)(2\cos\theta + 5) = 0
$$

Since $-1 \le \cos\theta \le 1$, $\cos\theta = -\frac{5}{2}$ is impossible. Therefore:

$$
\cos\theta = \frac{1}{2} \implies \theta = \frac{\pi}{3} \quad \text{or} \quad \theta = \frac{5\pi}{3}
$$

**Step 4: Find the equations of the common tangents.**

For $\theta = \frac{\pi}{3}$ and $\frac{5\pi}{3}$, we have $\cos\theta = \frac{1}{2}$ and $\sin\theta = \pm\frac{\sqrt{3}}{2}$. Substituting into $4x\cos\theta + \sqrt{11}y\sin\theta = 16$:

$$
4x\left(\frac{1}{2}\right) \pm \sqrt{11}y\left(\frac{\sqrt{3}}{2}\right) = 16
$$

$$
2x \pm \frac{\sqrt{33}}{2}y = 16 \implies 4x \pm \sqrt{33}y = 32
$$

Thus, $\theta = \frac{\pi}{3}$ or $\frac{5\pi}{3}$, and the common tangents are $4x + \sqrt{33}y = 32$ and $4x - \sqrt{33}y = 32$.

---

## Pair of Tangents from an External Point

**Intuition:** From any point $P(x_1, y_1)$ strictly outside the ellipse ($S_1 > 0$), you can draw two distinct tangents $PA$ and $PB$ to the ellipse. Instead of finding each line separately and multiplying them together, we can write their combined second-degree equation in one shot.

Let $S \equiv \frac{x^2}{a^2} + \frac{y^2}{b^2} - 1$. For an external point $P(x_1, y_1)$ with $S_1 = \frac{x_1^2}{a^2} + \frac{y_1^2}{b^2} - 1 > 0$ and $T = \frac{xx_1}{a^2} + \frac{yy_1}{b^2} - 1$, the joint equation of the pair of tangents $PA$ and $PB$ is:

$$
SS_1 = T^2
$$

Written out in full:

$$
\left(\frac{x^2}{a^2} + \frac{y^2}{b^2} - 1\right)\left(\frac{x_1^2}{a^2} + \frac{y_1^2}{b^2} - 1\right) = \left(\frac{xx_1}{a^2} + \frac{yy_1}{b^2} - 1\right)^2
$$

**Why this works (Section-ratio proof):** Take any point $Q(x, y)$ on one of the tangents through $P(x_1, y_1)$. A general point on the line $PQ$ dividing $PQ$ in the ratio $k : 1$ has coordinates $\left(\frac{kx + x_1}{k + 1}, \frac{ky + y_1}{k + 1}\right)$. Substituting this into $S = 0$ yields a quadratic in $k$:

$$
Sk^2 + 2Tk + S_1 = 0
$$

Since $PQ$ is tangent to the ellipse, this quadratic has equal roots ($D = 0$), which gives:

$$
(2T)^2 - 4SS_1 = 0 \implies SS_1 = T^2
$$

**Domain Check:** $SS_1 = T^2$ represents two real distinct lines only when $P(x_1, y_1)$ is **outside** the ellipse ($S_1 > 0$). If $S_1 = 0$, it collapses to $T^2 = 0$ (the single tangent repeated); if $S_1 < 0$, no real tangents exist.

### Example 9: Angle Between a Pair of Tangents

Find the angle between the pair of tangents drawn to the ellipse $2x^2 + 3y^2 = 6$ from the point $(-1, 2)$.

**Idea / Strategy:** Form the joint equation $SS_1 = T^2$ and check the coefficients of $x^2$ and $y^2$ (remembering that two lines $Ax^2 + 2Hxy + By^2 + \dots = 0$ are perpendicular if $A + B = 0$).

**Step 1: Compute $S$, $S_1$, and $T$.**

Here $S = 2x^2 + 3y^2 - 6$. At $(-1, 2)$:

$$
S_1 = 2(-1)^2 + 3(2)^2 - 6 = 2 + 12 - 6 = 8 > 0
$$

$$
T = 2x(-1) + 3y(2) - 6 = -2x + 6y - 6
$$

**Step 2: Form $SS_1 = T^2$ and simplify.**

$$
8(2x^2 + 3y^2 - 6) = (-2x + 6y - 6)^2
$$

$$
16x^2 + 24y^2 - 48 = 4x^2 + 36y^2 + 36 - 24xy + 24x - 72y
$$

$$
12x^2 + 24xy - 12y^2 - 24x + 72y - 84 = 0
$$

Dividing by $12$:

$$
x^2 + 2xy - y^2 - 2x + 6y - 7 = 0
$$

**Step 3: Find the angle between the lines.**

Here the coefficient of $x^2$ is $A = 1$ and the coefficient of $y^2$ is $B = -1$. Since:

$$
A + B = 1 + (-1) = 0
$$

the two tangents are perpendicular, so the angle between them is $\frac{\pi}{2}$.

---

## Director Circle of an Ellipse

**Intuition:** Imagine walking around an ellipse while holding a carpenter's square ($90^\circ$ corner) so that both arms of the square always graze the ellipse. What path does the corner trace? Remarkably, it traces a perfect circle concentric with the ellipse!

![An ellipse surrounded by its concentric director circle formed by perpendicular tangents](assets/director-circle.webp)
*Figure: The director circle (Fermat-Apollonius circle) of an ellipse, concentric with the ellipse and having radius sqrt(a^2 + b^2).*

The **director circle** of an ellipse is the locus of the point of intersection of two tangents to the ellipse that meet at right angles ($90^\circ$).

**Derivation:** Let $P(h, k)$ be the intersection of two perpendicular tangents to $\frac{x^2}{a^2} + \frac{y^2}{b^2} - 1 = 0$. The joint equation of the pair of tangents from $P(h, k)$ is $SS_1 = T^2$:

$$
\left(\frac{x^2}{a^2} + \frac{y^2}{b^2} - 1\right)\left(\frac{h^2}{a^2} + \frac{k^2}{b^2} - 1\right) = \left(\frac{hx}{a^2} + \frac{ky}{b^2} - 1\right)^2
$$

Because the two tangents are perpendicular, the sum of the coefficients of $x^2$ and $y^2$ in this second-degree equation must be zero:

$$
\frac{1}{a^2}\left(\frac{h^2}{a^2} + \frac{k^2}{b^2} - 1\right) + \frac{1}{b^2}\left(\frac{h^2}{a^2} + \frac{k^2}{b^2} - 1\right) - \frac{h^2}{a^4} - \frac{k^2}{b^4} = 0
$$

Cancelling $\frac{h^2}{a^4}$ and $\frac{k^2}{b^4}$:

$$
\frac{k^2}{a^2 b^2} - \frac{1}{a^2} + \frac{h^2}{a^2 b^2} - \frac{1}{b^2} = 0
$$

Multiplying through by $a^2 b^2$:

$$
h^2 + k^2 = a^2 + b^2
$$

Replacing $(h, k)$ with $(x, y)$, the equation of the **director circle** is:

$$
x^2 + y^2 = a^2 + b^2
$$

Its centre is $(0, 0)$ (always **concentric** with the ellipse) and its radius is:

$$
R = \sqrt{a^2 + b^2}
$$

**Shifted Ellipse:** For a shifted ellipse $\frac{(x - h)^2}{a^2} + \frac{(y - k)^2}{b^2} = 1$, the director circle is concentric at $(h, k)$ with the same radius $\sqrt{a^2 + b^2}$:

$$
(x - h)^2 + (y - k)^2 = a^2 + b^2
$$

### Example 10: Radius of the Director Circle from Directrices and Eccentricity

If the distance between the directrices of an ellipse is $12$ and its eccentricity is $\frac{1}{3}$, find the radius of the director circle of this ellipse.

**Idea / Strategy:** Use the distance between directrices $\frac{2a}{e} = 12$ to find $a$, then use $b^2 = a^2(1 - e^2)$ to find $b^2$, and finally compute $\sqrt{a^2 + b^2}$.

**Step 1: Find the semi-major axis $a$.**

The directrices of a standard ellipse are $x = \pm\frac{a}{e}$, so the distance between them is $\frac{2a}{e}$:

$$
\frac{2a}{e} = 12
$$

Given $e = \frac{1}{3}$:

$$
\frac{2a}{1/3} = 12 \implies 6a = 12 \implies a = 2
$$

**Step 2: Find $b$ (and $b^2$).**

$$
b = a\sqrt{1 - e^2} = 2\sqrt{1 - \frac{1}{9}} = 2\sqrt{\frac{8}{9}} = \frac{4\sqrt{2}}{3}
$$

So $a^2 = 4$ and $b^2 = \frac{32}{9}$.

**Step 3: Compute the radius of the director circle.**

$$
R = \sqrt{a^2 + b^2} = \sqrt{4 + \frac{32}{9}} = \sqrt{\frac{36 + 32}{9}} = \sqrt{\frac{68}{9}} = \frac{2\sqrt{17}}{3}
$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Line $y = mx + c$ vs. ellipse | $D = 4a^2 b^2(a^2 m^2 + b^2 - c^2)$ | $D > 0$: 2 pts; $D = 0$: tangent; $D < 0$: 0 pts |
| Tangent in slope form | $y = mx \pm \sqrt{a^2 m^2 + b^2}$ | All $m \in \mathbb{R}$ (excludes vertical $x = \pm a$) |
| Tangent in point form | $\frac{xx_1}{a^2} + \frac{yy_1}{b^2} = 1$ ($T = 0$) | $(x_1, y_1)$ lies on the ellipse; slope $-\frac{b^2 x_1}{a^2 y_1}$ |
| Tangent in parametric form | $\frac{x\cos\theta}{a} + \frac{y\sin\theta}{b} = 1$ | $\theta \in [0, 2\pi)$; slope $-\frac{b}{a}\cot\theta$ ($\theta \neq 0, \pi$) |
| Pair of tangents from $(x_1, y_1)$ | $SS_1 = T^2$ | $(x_1, y_1)$ outside ellipse ($S_1 > 0$) |
| Director circle (standard) | $x^2 + y^2 = a^2 + b^2$ | Locus of perpendicular tangents; radius $\sqrt{a^2 + b^2}$ |
| Director circle (shifted) | $(x - h)^2 + (y - k)^2 = a^2 + b^2$ | Centre $(h, k)$, radius $\sqrt{a^2 + b^2}$ |

---

## Common Mistakes and JEE Traps

1. **Extraneous lines when plugging $(x_1, y_1)$ into $y = mx \pm \sqrt{a^2 m^2 + b^2}$:**
   - **Wrong:** Finding $m_1, m_2$ by squaring $y_1 - mx_1 = \pm\sqrt{a^2 m^2 + b^2}$ and then writing $y = m_1 x \pm \sqrt{a^2 m_1^2 + b^2}$ (which gives 4 lines instead of 2).
   - **Right:** Once you find $m_1, m_2$, substitute them back into $y - y_1 = m(x - x_1)$ so both lines are guaranteed to pass through $(x_1, y_1)$.

2. **Missing a vertical tangent when $m^2$ cancels:**
   - **Wrong:** Concluding there is only one tangent from $(x_1, y_1)$ if the quadratic in $m$ collapses to a linear equation (which happens whenever $x_1 = \pm a$).
   - **Right:** Check if $x_1 = \pm a$; if so, the second tangent is the vertical line $x = x_1$.

3. **Using $T = 0$ blindly without checking if the point is on the ellipse:**
   - **Wrong:** Assuming $T = 0$ gives the tangent when $(x_1, y_1)$ is outside the ellipse.
   - **Right:** $T = 0$ is a tangent only when $S_1 = 0$ (point on the ellipse). If $S_1 > 0$, $T = 0$ is the chord of contact, not a tangent.

4. **Forgetting to normalize the ellipse equation before reading $a^2$ and $b^2$:**
   - **Wrong:** Reading $a^2 = 3, b^2 = 4$ directly from $3x^2 + 4y^2 = 12$.
   - **Right:** Divide by $12$ first to get $\frac{x^2}{4} + \frac{y^2}{3} = 1$, so $a^2 = 4$ and $b^2 = 3$.

---

## Quick Check (Try It Yourself)

**Question 1:** Find the equations of the tangents to the ellipse $\frac{x^2}{9} + \frac{y^2}{4} = 1$ which are parallel to the line $2x - y + 5 = 0$.

<details>
<summary>Show Answer & Explanation</summary>

Here $a^2 = 9$ and $b^2 = 4$. The line $2x - y + 5 = 0$ has slope $m = 2$.

Using the slope form $y = mx \pm \sqrt{a^2 m^2 + b^2}$:

$$
y = 2x \pm \sqrt{9(2)^2 + 4} = 2x \pm \sqrt{36 + 4} = 2x \pm 2\sqrt{10}
$$

</details>

**Question 2:** Find the equation of the director circle of the ellipse $\frac{(x - 2)^2}{16} + \frac{(y + 1)^2}{9} = 1$, and state its centre and radius.

<details>
<summary>Show Answer & Explanation</summary>

For the shifted ellipse $\frac{(x - h)^2}{a^2} + \frac{(y - k)^2}{b^2} = 1$ with $(h, k) = (2, -1)$, $a^2 = 16$, and $b^2 = 9$, the director circle is:

$$
(x - 2)^2 + (y + 1)^2 = 16 + 9 = 25
$$

Its centre is $(2, -1)$ and its radius is $\sqrt{25} = 5$.

</details>

**Question 3:** From the point $(3, 4)$, tangents are drawn to the ellipse $\frac{x^2}{16} + \frac{y^2}{9} = 1$. Without finding the individual tangent equations, determine the angle between them.

<details>
<summary>Show Answer & Explanation</summary>

Check if $(3, 4)$ lies on the director circle $x^2 + y^2 = a^2 + b^2 = 16 + 9 = 25$:

$$
3^2 + 4^2 = 9 + 16 = 25
$$

Since $(3, 4)$ lies on the director circle, the tangents drawn from $(3, 4)$ to the ellipse are perpendicular, so the angle between them is $\frac{\pi}{2}$.

</details>

