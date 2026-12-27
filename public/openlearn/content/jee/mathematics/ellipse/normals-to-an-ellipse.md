# Normals to an Ellipse

## Introduction

A **normal** to an ellipse at a point $P$ is the straight line passing through $P$ that is perpendicular to the tangent at $P$. If you imagine the tangent at $P$ as a flat ramp just touching the curved track of the ellipse, the normal is the line standing straight up at $90^\circ$ to that ramp.

Normals are central to coordinate geometry for JEE Main and Advanced because they govern **shortest and longest distances** from a point to an ellipse (the segment from a point $C$ to the closest or farthest point on the ellipse lies along a normal), **inscribed and osculating circles**, and **reflection properties** of elliptical mirrors.

**Prerequisites:**
- Standard equation of an ellipse: $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ with $a > b > 0$, where $b^2 = a^2(1 - e^2)$ and $a^2 - b^2 = a^2 e^2$ ($0 < e < 1$).
- Parametric coordinates of any point on the ellipse: $P(\theta) \equiv (a\cos\theta, b\sin\theta)$, where $\theta \in [0, 2\pi)$ is the eccentric angle.
- Equation of the tangent at $P(x_1, y_1)$: $\frac{xx_1}{a^2} + \frac{yy_1}{b^2} = 1$ ($T = 0$).
- Perpendicularity of two non-vertical lines with slopes $m_1$ and $m_2$: $m_1 m_2 = -1$.

---

## 1. Equation of Normal in Point Form

To write the equation of the normal at a known Cartesian point $P(x_1, y_1)$ on the ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$, we use the fact that the normal is perpendicular to the tangent at $P$.

**Formula:**

$$
\frac{a^2 x}{x_1} - \frac{b^2 y}{y_1} = a^2 - b^2
$$

*(Valid when $x_1 \neq 0$ and $y_1 \neq 0$.)*

**Step-by-Step Derivation:**

1. The equation of the tangent to $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ at $P(x_1, y_1)$ is:

   

$$
\frac{xx_1}{a^2} + \frac{yy_1}{b^2} = 1
$$

2. Assuming $y_1 \neq 0$, rewrite this in slope-intercept form to read off the slope of the tangent, $m_T$:

   

$$
m_T = -\frac{b^2 x_1}{a^2 y_1}
$$

3. Since the normal is perpendicular to the tangent, its slope $m_N$ (assuming $x_1 \neq 0$) satisfies $m_N \cdot m_T = -1$:

   

$$
m_N = \frac{a^2 y_1}{b^2 x_1}
$$

4. Using the point-slope form of a line through $P(x_1, y_1)$:

   

$$
y - y_1 = \frac{a^2 y_1}{b^2 x_1}(x - x_1)
$$

5. Cross-multiply and group the $x$ and $y$ terms:

   

$$
b^2 x_1 y - b^2 x_1 y_1 = a^2 y_1 x - a^2 x_1 y_1
$$

   

$$
a^2 y_1 x - b^2 x_1 y = (a^2 - b^2) x_1 y_1
$$

6. Divide both sides by $x_1 y_1$ (since $x_1 \neq 0, y_1 \neq 0$):

   

$$
\frac{a^2 x}{x_1} - \frac{b^2 y}{y_1} = a^2 - b^2
$$

**Domain and Edge-Case Checks:**
- If $y_1 = 0$, the point is a vertex $(\pm a, 0)$, where the tangent is vertical ($x = \pm a$), so the normal is the major axis: $y = 0$.
- If $x_1 = 0$, the point is a minor-axis extremity $(0, \pm b)$, where the tangent is horizontal ($y = \pm b$), so the normal is the minor axis: $x = 0$.

### Example 1: Normal at a Point on a Standard Ellipse

Find the equation of the normal to the ellipse $\frac{x^2}{25} + \frac{y^2}{16} = 1$ at the point $P\left(3, \frac{16}{5}\right)$.

**Idea / Strategy:** Verify that $P$ lies on the ellipse, identify $a^2$ and $b^2$, and substitute $(x_1, y_1)$ directly into the point form of the normal.

**Step 1: Verify $P$ lies on the ellipse.**

$$
\frac{3^2}{25} + \frac{(16/5)^2}{16} = \frac{9}{25} + \frac{256}{25 \times 16} = \frac{9}{25} + \frac{16}{25} = 1
$$

So $P\left(3, \frac{16}{5}\right)$ lies on the ellipse, and $x_1 = 3 \neq 0$, $y_1 = \frac{16}{5} \neq 0$.

**Step 2: Apply the point form of the normal.**

Here $a^2 = 25$ and $b^2 = 16$, so $a^2 - b^2 = 25 - 16 = 9$.

$$
\frac{25x}{3} - \frac{16y}{16/5} = 9
$$

$$
\frac{25x}{3} - 5y = 9
$$

**Step 3: Simplify to standard linear form.**

Multiply through by $3$:

$$
25x - 15y = 27
$$

### Example 2: Normal at an End of a Latus Rectum Passing Through a Minor Axis Extremity

If the normal at an end of a latus rectum of the ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ passes through one extremity of the minor axis, show that the eccentricity of the ellipse is given by $e = \sqrt{\frac{\sqrt{5} - 1}{2}}$.

**Idea / Strategy:** Write the coordinates of an end of the latus rectum in terms of $a, b, e$, write the normal at that point using point form, and substitute the coordinates of the minor-axis extremity $(0, -b)$ (or $(0, b)$ by symmetry).

**Step 1: Identify the coordinates of an end of the latus rectum.**

For the standard ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ ($a > b$), the latus rectum through the focus $S(ae, 0)$ is $x = ae$. Substituting $x = ae$ into the ellipse equation gives $y = \pm \frac{b^2}{a}$. Thus, one end of the latus rectum is:

$$
P\left(ae, \frac{b^2}{a}\right)
$$

**Step 2: Write the equation of the normal at $P$.**

Since $ae \neq 0$ and $\frac{b^2}{a} \neq 0$, apply the point form $\frac{a^2 x}{x_1} - \frac{b^2 y}{y_1} = a^2 - b^2$:

$$
\frac{a^2 x}{ae} - \frac{b^2 y}{b^2 / a} = a^2 - b^2
$$

$$
\frac{ax}{e} - ay = a^2 - b^2
$$

**Step 3: Impose the condition that the normal passes through a minor-axis extremity.**

From the geometry of the first-quadrant point $P\left(ae, \frac{b^2}{a}\right)$, the normal slopes upward to the right and passes through the lower extremity $B'(0, -b)$ of the minor axis. Substituting $x = 0$ and $y = -b$:

$$
0 - a(-b) = a^2 - b^2 \implies ab = a^2 - b^2
$$

*(Note: If $B(0, b)$ were used, we would get $-ab = a^2 - b^2$, which is impossible since $a > b > 0$ makes $a^2 - b^2 > 0$. By symmetry, the normal at $\left(ae, -\frac{b^2}{a}\right)$ passes through $B(0, b)$ and yields the exact same relation $ab = a^2 - b^2$.)*

**Step 4: Express everything in terms of $e$ and solve.**

Recall that $a^2 - b^2 = a^2 e^2$. Substituting this into $ab = a^2 - b^2$:

$$
ab = a^2 e^2 \implies b = a e^2
$$

Square both sides:

$$
b^2 = a^2 e^4
$$

Using $b^2 = a^2(1 - e^2)$:

$$
a^2(1 - e^2) = a^2 e^4
$$

Divide by $a^2 > 0$:

$$
e^4 + e^2 - 1 = 0
$$

This is a quadratic in $e^2$. By the quadratic formula:

$$
e^2 = \frac{-1 \pm \sqrt{1 - 4(1)(-1)}}{2} = \frac{-1 \pm \sqrt{5}}{2}
$$

Since $e^2 > 0$, we reject the negative root and obtain:

$$
e^2 = \frac{\sqrt{5} - 1}{2} \implies e = \sqrt{\frac{\sqrt{5} - 1}{2}}
$$

---

## 2. Equation of Normal in Parametric Form

When working with loci, intersections, or optimization on an ellipse, it is usually much cleaner to represent a point on the ellipse using a single angle parameter $\theta$ rather than two constrained coordinates $(x_1, y_1)$.

![Family of normal lines drawn at points around an ellipse](assets/ellipse-normal-family.webp)
*Figure: Family of normal lines to an ellipse across eccentric angles.*

**Formula:**

$$
\frac{ax}{\cos\theta} - \frac{by}{\sin\theta} = a^2 - b^2
$$

*(Valid when $\cos\theta \neq 0$ and $\sin\theta \neq 0$, i.e., $\theta \neq \frac{n\pi}{2}$ for $n \in \mathbb{Z}$.)*

**Step-by-Step Derivation:**

1. Any point on $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ has parametric coordinates $x_1 = a\cos\theta$, $y_1 = b\sin\theta$.
2. Substitute these into the point form $\frac{a^2 x}{x_1} - \frac{b^2 y}{y_1} = a^2 - b^2$:

   

$$
\frac{a^2 x}{a\cos\theta} - \frac{b^2 y}{b\sin\theta} = a^2 - b^2
$$

3. Cancel $a$ in the first term and $b$ in the second term:

   

$$
\frac{ax}{\cos\theta} - \frac{by}{\sin\theta} = a^2 - b^2
$$

**Domain and Edge-Case Checks:**
- When $\sin\theta = 0$ ($\theta = 0, \pi$), the point is $(\pm a, 0)$ and the normal is $y = 0$.
- When $\cos\theta = 0$ ($\theta = \frac{\pi}{2}, \frac{3\pi}{2}$), the point is $(0, \pm b)$ and the normal is $x = 0$.

### Example 3: Largest Inscribed Circle Centred at $(1, 0)$ in an Ellipse

Find the equation of the largest circle with centre $(1, 0)$ that can be inscribed in the ellipse $x^2 + 4y^2 = 16$.

**Idea / Strategy:** A circle centred at $C(1, 0)$ is as large as possible while remaining inside the ellipse when it touches the ellipse internally at a point $P(a\cos\theta, b\sin\theta)$. At that point of tangency, the radius $CP$ is perpendicular to the common tangent meaning the normal to the ellipse at $P$ passes through $C(1, 0)$.

**Step 1: Write the ellipse in standard form and parametrize $P$.**

Divide $x^2 + 4y^2 = 16$ by $16$:

$$
\frac{x^2}{16} + \frac{y^2}{4} = 1
$$

So $a = 4$ and $b = 2$. Any point on the ellipse is $P(4\cos\theta, 2\sin\theta)$.

**Step 2: Use the condition that $CP$ is normal to the ellipse at $P$.**

The tangent to $x^2 + 4y^2 = 16$ at $P(4\cos\theta, 2\sin\theta)$ is:

$$
4x\cos\theta + 8y\sin\theta = 16 \implies x\cos\theta + 2y\sin\theta = 4
$$

For $\sin\theta \neq 0$, the slope of the tangent is $-\frac{\cos\theta}{2\sin\theta}$. The slope of $CP$, joining $C(1, 0)$ and $P(4\cos\theta, 2\sin\theta)$, is $\frac{2\sin\theta - 0}{4\cos\theta - 1}$.

Since $CP$ is perpendicular to the tangent:

$$
\left(\frac{2\sin\theta}{4\cos\theta - 1}\right)\left(-\frac{\cos\theta}{2\sin\theta}\right) = -1
$$

Cancelling $2\sin\theta$ (with $\sin\theta \neq 0$):

$$
\frac{\cos\theta}{4\cos\theta - 1} = 1 \implies \cos\theta = 4\cos\theta - 1 \implies 3\cos\theta = 1 \implies \cos\theta = \frac{1}{3}
$$

*(Equivalently, substituting $(1, 0)$ into the parametric normal $\frac{4x}{\cos\theta} - \frac{2y}{\sin\theta} = 16 - 4$ gives $\frac{4(1)}{\cos\theta} = 12 \implies \cos\theta = \frac{1}{3}$.)*

**Step 3: Check the $\sin\theta = 0$ edge case and compute the radius $r = CP$.**

If $\sin\theta = 0$, $P$ is a vertex $(\pm 4, 0)$, whose distances from $C(1, 0)$ are $|4 - 1| = 3$ and $|-4 - 1| = 5$.

For $\cos\theta = \frac{1}{3}$, we have $\sin^2\theta = 1 - \frac{1}{9} = \frac{8}{9}$, so:

$$
r^2 = CP^2 = (4\cos\theta - 1)^2 + (2\sin\theta - 0)^2
$$

$$
r^2 = \left(\frac{4}{3} - 1\right)^2 + 4\left(\frac{8}{9}\right) = \frac{1}{9} + \frac{32}{9} = \frac{33}{9} = \frac{11}{3}
$$

Since $r = \sqrt{\frac{11}{3}} \approx 1.915 < 3$, this circle lies strictly inside the ellipse everywhere except at the two symmetric tangent points $\left(\frac{4}{3}, \pm\frac{4\sqrt{2}}{3}\right)$.

**Step 4: Write the equation of the circle.**

$$
(x - 1)^2 + y^2 = \frac{11}{3}
$$

### Example 4: Intersection of Normals at Points of Contact of Perpendicular Tangents

The tangents from $(x_1, y_1)$ to the ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ intersect at right angles. Show that the normals at the points of contact meet on the line $\frac{y}{y_1} = \frac{x}{x_1}$.

**Idea / Strategy:** Parametrize the two points of contact as $P(\alpha)$ and $Q(\beta)$, express their tangent intersection $(x_1, y_1)$ in terms of $\alpha$ and $\beta$, use the perpendicularity of the tangents to relate $\alpha$ and $\beta$, and equate the two normal equations at their intersection $(h, k)$.

**Step 1: Express $(x_1, y_1)$ in terms of $\alpha$ and $\beta$.**

Let the points of contact be $P(a\cos\alpha, b\sin\alpha)$ and $Q(a\cos\beta, b\sin\beta)$, with $\alpha \neq \beta$. The tangents at $P(\alpha)$ and $Q(\beta)$ are:

$$
\frac{x\cos\alpha}{a} + \frac{y\sin\alpha}{b} = 1 \quad \text{and} \quad \frac{x\cos\beta}{a} + \frac{y\sin\beta}{b} = 1
$$

Solving these two equations simultaneously gives their point of intersection $(x_1, y_1)$:

$$
x_1 = \frac{a\cos\left(\frac{\alpha + \beta}{2}\right)}{\cos\left(\frac{\alpha - \beta}{2}\right)}, \qquad y_1 = \frac{b\sin\left(\frac{\alpha + \beta}{2}\right)}{\cos\left(\frac{\alpha - \beta}{2}\right)}
$$

Dividing $y_1$ by $x_1$ (assuming $x_1 \neq 0$, $\cos\left(\frac{\alpha-\beta}{2}\right) \neq 0$):

$$
\frac{y_1}{x_1} = \frac{b}{a}\tan\left(\frac{\alpha + \beta}{2}\right) \implies \tan\left(\frac{\alpha + \beta}{2}\right) = \frac{a y_1}{b x_1}
$$

**Step 2: Apply the perpendicularity condition to the tangents.**

The slopes of the tangents at $P(\alpha)$ and $Q(\beta)$ are $-\frac{b\cos\alpha}{a\sin\alpha}$ and $-\frac{b\cos\beta}{a\sin\beta}$. Since they are perpendicular:

$$
\left(-\frac{b\cos\alpha}{a\sin\alpha}\right)\left(-\frac{b\cos\beta}{a\sin\beta}\right) = -1
$$

$$
\frac{b^2 \cos\alpha\cos\beta}{a^2 \sin\alpha\sin\beta} = -1 \implies -\frac{\cos\alpha\cos\beta}{\sin\alpha\sin\beta} = \frac{a^2}{b^2}
$$

**Step 3: Find the intersection $(h, k)$ of the normals at $P(\alpha)$ and $Q(\beta)$.**

The normal at $P(\alpha)$ is $\frac{ax}{\cos\alpha} - \frac{by}{\sin\alpha} = a^2 - b^2$, and the normal at $Q(\beta)$ is $\frac{ax}{\cos\beta} - \frac{by}{\sin\beta} = a^2 - b^2$.

If both normals intersect at $(h, k)$, then:

$$
\frac{ah}{\cos\alpha} - \frac{bk}{\sin\alpha} = \frac{ah}{\cos\beta} - \frac{bk}{\sin\beta}
$$

Rearrange to group $h$ and $k$:

$$
ah\left(\frac{1}{\cos\alpha} - \frac{1}{\cos\beta}\right) = bk\left(\frac{1}{\sin\alpha} - \frac{1}{\sin\beta}\right)
$$

$$
ah\left(\frac{\cos\beta - \cos\alpha}{\cos\alpha\cos\beta}\right) = bk\left(\frac{\sin\beta - \sin\alpha}{\sin\alpha\sin\beta}\right)
$$

Apply sum-to-product identities:

$$
ah\frac{2\sin\left(\frac{\alpha + \beta}{2}\right)\sin\left(\frac{\alpha - \beta}{2}\right)}{\cos\alpha\cos\beta} = bk\frac{-2\cos\left(\frac{\alpha + \beta}{2}\right)\sin\left(\frac{\alpha - \beta}{2}\right)}{\sin\alpha\sin\beta}
$$

Since $P$ and $Q$ are distinct points, $\sin\left(\frac{\alpha - \beta}{2}\right) \neq 0$, so we can cancel $2\sin\left(\frac{\alpha - \beta}{2}\right)$:

$$
\frac{ah}{bk}\tan\left(\frac{\alpha + \beta}{2}\right) = -\frac{\cos\alpha\cos\beta}{\sin\alpha\sin\beta}
$$

**Step 4: Combine Steps 1, 2, and 3.**

Substitute $-\frac{\cos\alpha\cos\beta}{\sin\alpha\sin\beta} = \frac{a^2}{b^2}$ and $\tan\left(\frac{\alpha + \beta}{2}\right) = \frac{a y_1}{b x_1}$:

$$
\frac{ah}{bk} \cdot \frac{a y_1}{b x_1} = \frac{a^2}{b^2}
$$

Cancel $\frac{a^2}{b^2}$ from both sides:

$$
\frac{h y_1}{k x_1} = 1 \implies \frac{k}{h} = \frac{y_1}{x_1}
$$

Thus, the intersection point $(h, k)$ lies on the line $\frac{y}{y_1} = \frac{x}{x_1}$.

---

## 3. Equation of Normal in Slope Form

If a problem gives you the **slope $m$** of a normal (for instance, a normal parallel or perpendicular to a given line), you can write its equation directly without first finding the point of contact.

**Formula:**

$$
y = mx \pm \frac{(a^2 - b^2)m}{\sqrt{a^2 + b^2 m^2}}, \qquad m \in \mathbb{R}
$$

**Step-by-Step Derivation:**

1. Start from the parametric form of the normal:

   

$$
\frac{ax}{\cos\theta} - \frac{by}{\sin\theta} = a^2 - b^2
$$

2. Solve for $y$ (for $\sin\theta \neq 0$):

   

$$
\frac{by}{\sin\theta} = \frac{ax}{\cos\theta} - (a^2 - b^2)
$$

   

$$
y = \left(\frac{a}{b}\tan\theta\right)x - \frac{a^2 - b^2}{b}\sin\theta
$$

3. Let $m = \frac{a}{b}\tan\theta$ be the slope of the normal. Then:

   

$$
\tan\theta = \frac{bm}{a}
$$

4. From $\tan\theta = \frac{bm}{a}$, construct a reference right triangle with opposite side $bm$ and adjacent side $a$, giving hypotenuse $\sqrt{a^2 + b^2 m^2}$. Depending on the quadrant of $\theta$:

   

$$
\sin\theta = \pm \frac{bm}{\sqrt{a^2 + b^2 m^2}}
$$

5. Substitute $\frac{a}{b}\tan\theta = m$ and $\sin\theta = \pm \frac{bm}{\sqrt{a^2 + b^2 m^2}}$ back into the equation for $y$:

   

$$
y = mx \mp \frac{a^2 - b^2}{b}\left(\frac{bm}{\sqrt{a^2 + b^2 m^2}}\right)
$$

   

$$
y = mx \pm \frac{(a^2 - b^2)m}{\sqrt{a^2 + b^2 m^2}}
$$

**Domain and Edge-Case Checks:**
- Every real slope $m \in \mathbb{R}$ gives **two** parallel normals (one for $+$ and one for $-$), except $m = 0$, where both reduce to the single line $y = 0$ (the major axis).
- A vertical normal ($m$ undefined) is $x = 0$ (the minor axis).

### Example 5: Finding Normals Parallel to a Given Line

Find the equations of the normals to the ellipse $\frac{x^2}{25} + \frac{y^2}{9} = 1$ that are parallel to the line $2x - y + 7 = 0$.

**Idea / Strategy:** Extract the slope $m$ from the given line and plug $a^2$, $b^2$, and $m$ into the slope form of the normal.

**Step 1: Identify $m$, $a^2$, and $b^2$.**

The line $2x - y + 7 = 0$ can be written as $y = 2x + 7$, so its slope is $m = 2$. From the ellipse equation, $a^2 = 25$ and $b^2 = 9$.

**Step 2: Apply the slope form of the normal.**

$$
y = mx \pm \frac{(a^2 - b^2)m}{\sqrt{a^2 + b^2 m^2}}
$$

Substitute $m = 2$, $a^2 = 25$, $b^2 = 9$:

$$
y = 2x \pm \frac{(25 - 9)(2)}{\sqrt{25 + 9(2)^2}} = 2x \pm \frac{32}{\sqrt{25 + 36}} = 2x \pm \frac{32}{\sqrt{61}}
$$

### Example 6: Normal Dividing the Segment Between the Foci

The normal at point $P\left(\frac{\pi}{3}\right)$ on the ellipse $\frac{x^2}{25} + \frac{y^2}{16} = 1$ meets the major axis of the ellipse at $Q$. If $S$ and $S'$ are the foci of the ellipse, find the ratio $SQ : S'Q$.

**Idea / Strategy:** We can find $Q$ directly by writing the parametric normal at $\theta = \frac{\pi}{3}$ and setting $y = 0$, and then compute the distances $SQ$ and $S'Q$ from the foci $(\pm ae, 0)$.

**Step 1: Find the eccentricity and the foci $S$ and $S'$.**

For $\frac{x^2}{25} + \frac{y^2}{16} = 1$, we have $a = 5$ and $b = 4$.

$$
e^2 = 1 - \frac{b^2}{a^2} = 1 - \frac{16}{25} = \frac{9}{25} \implies e = \frac{3}{5}
$$

Thus $ae = 5 \times \frac{3}{5} = 3$, so the foci are $S(3, 0)$ and $S'(-3, 0)$.

**Step 2: Write the equation of the normal at $P\left(\frac{\pi}{3}\right)$ and find $Q$.**

Using the parametric form $\frac{ax}{\cos\theta} - \frac{by}{\sin\theta} = a^2 - b^2$ with $\theta = \frac{\pi}{3}$:

$$
\frac{5x}{\cos(\pi/3)} - \frac{4y}{\sin(\pi/3)} = 25 - 16 = 9
$$

The major axis is $y = 0$. Setting $y = 0$:

$$
\frac{5x}{1/2} = 9 \implies 10x = 9 \implies x = \frac{9}{10}
$$

So $Q \equiv \left(\frac{9}{10}, 0\right)$.

**Step 3: Compute the ratio $SQ : S'Q$.**

Since $S(3, 0)$, $S'(-3, 0)$, and $Q\left(\frac{9}{10}, 0\right)$ all lie on the $x$-axis with $-3 < \frac{9}{10} < 3$:

$$
SQ = 3 - \frac{9}{10} = \frac{21}{10}, \qquad S'Q = \frac{9}{10} - (-3) = \frac{39}{10}
$$

Therefore:

$$
\frac{SQ}{S'Q} = \frac{21/10}{39/10} = \frac{7}{13}
$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Point form of normal at $(x_1, y_1)$ | $\frac{a^2 x}{x_1} - \frac{b^2 y}{y_1} = a^2 - b^2$ | $x_1 \neq 0, \, y_1 \neq 0$ on $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ |
| Parametric form of normal at $P(\theta)$ | $\frac{ax}{\cos\theta} - \frac{by}{\sin\theta} = a^2 - b^2$ | $\theta \neq \frac{n\pi}{2}$ ($n \in \mathbb{Z}$) |
| Slope form of normal | $y = mx \pm \frac{(a^2 - b^2)m}{\sqrt{a^2 + b^2 m^2}}$ | $m \in \mathbb{R}$; vertical normal is $x = 0$ |
| Normals at vertices $(\pm a, 0)$ | $y = 0$ | Major axis ($y_1 = 0$ or $\sin\theta = 0$) |
| Normals at minor-axis ends $(0, \pm b)$ | $x = 0$ | Minor axis ($x_1 = 0$ or $\cos\theta = 0$) |

---

## Common Mistakes and JEE Traps

1. **Wrong sign between the $x$ and $y$ terms in point/parametric form:**
   - **Wrong:** Writing $\frac{a^2 x}{x_1} + \frac{b^2 y}{y_1} = a^2 - b^2$ (confusing it with the tangent's $+$ sign).
   - **Right:** The normal has a **minus** sign: $\frac{a^2 x}{x_1} - \frac{b^2 y}{y_1} = a^2 - b^2$.

2. **Wrong constant on the right-hand side:**
   - **Wrong:** Writing $a^2 + b^2$ or $1$ on the right-hand side of the point or parametric normal.
   - **Right:** For the ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$, the right-hand side is always $a^2 - b^2$ (which equals $a^2 e^2$ when $a > b$).

3. **Dividing by $\sin\theta$ or $y_1$ without checking vertices:**
   - **Wrong:** Cancelling $\sin\theta$ in $\frac{2\sin\theta}{4\cos\theta - 1}$ (as in Example 3) and ignoring the possibility $\sin\theta = 0$.
   - **Right:** Always check $\sin\theta = 0$ (vertices $(\pm a, 0)$) and $\cos\theta = 0$ (minor-axis extremities $(0, \pm b)$) separately when solving normal or minimum/maximum distance problems.

---

## Quick Check (Try It Yourself)

1. Find the equation of the normal to the ellipse $\frac{x^2}{16} + \frac{y^2}{9} = 1$ at the point $P\left(2, \frac{3\sqrt{3}}{2}\right)$.

<details>
<summary>Show Answer & Explanation</summary>

Using the point form $\frac{a^2 x}{x_1} - \frac{b^2 y}{y_1} = a^2 - b^2$ with $a^2 = 16$, $b^2 = 9$, $x_1 = 2$, and $y_1 = \frac{3\sqrt{3}}{2}$:

$$\frac{16x}{2} - \frac{9y}{\frac{3\sqrt{3}}{2}} = 16 - 9$$

$$8x - 2\sqrt{3}y = 7$$

</details>

2. Find the equations of the normals to the ellipse $9x^2 + 25y^2 = 225$ having slope $m = 1$.

<details>
<summary>Show Answer & Explanation</summary>

Divide by $225$ to get the standard form $\frac{x^2}{25} + \frac{y^2}{9} = 1$, so $a^2 = 25$ and $b^2 = 9$. Using the slope form $y = mx \pm \frac{(a^2 - b^2)m}{\sqrt{a^2 + b^2 m^2}}$ with $m = 1$:

$$y = x \pm \frac{(25 - 9)(1)}{\sqrt{25 + 9(1)^2}} = x \pm \frac{16}{\sqrt{34}}$$

</details>

3. If the normal at $P(a\cos\theta, b\sin\theta)$ on $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ passes through the focus $(ae, 0)$ (where $\sin\theta \neq 0$), find $\cos\theta$.

<details>
<summary>Show Answer & Explanation</summary>

Substitute $x = ae$ and $y = 0$ into the parametric normal $\frac{ax}{\cos\theta} - \frac{by}{\sin\theta} = a^2 - b^2$:

$$\frac{a(ae)}{\cos\theta} = a^2 - b^2$$

Since $a^2 - b^2 = a^2 e^2$:

$$\frac{a^2 e}{\cos\theta} = a^2 e^2 \implies \cos\theta = \frac{1}{e}$$

Because $0 < e < 1$, we have $\frac{1}{e} > 1$, which is impossible for a real angle $\theta$. Therefore, no normal at a point with $\sin\theta \neq 0$ can pass through a focus! Only the major axis ($y = 0$, the normal at the vertices $\sin\theta = 0$) passes through the foci.

</details>

