# Auxiliary Circle, Parametric Form, and Chords

## Introduction

When you work with an ellipse in Cartesian form, $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$, every point $(x, y)$ is tied to a square-root constraint $y = \pm b\sqrt{1 - \frac{x^2}{a^2}}$. Squaring and substituting this into line equations quickly turns simple geometry problems into messy algebra.

**Parametric form** solves this by describing every point on the ellipse using a single angle $\theta$, called the **eccentric angle**, via a circle that wraps around the ellipse the **auxiliary circle**. Think of an ellipse as a circle of radius $a$ that has been uniformly squashed vertically by a factor of $\frac{b}{a}$. Every point on the ellipse has a "shadow" partner directly above or below it on the circle, and chords between two points on the ellipse behave just like trigonometric identities on that circle.

**Prerequisites:**
- Standard equation of an ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ ($a > b$), foci $(\pm ae, 0)$, and eccentricity relation $b^2 = a^2(1 - e^2)$
- Shifted ellipse $\frac{(x-h)^2}{a^2} + \frac{(y-k)^2}{b^2} = 1$ with centre $(h, k)$
- Basic trigonometric identities (sum-to-product, half-angle formulas, and componendo-dividendo)

---

## Auxiliary Circle, Corresponding Points, and Eccentric Angle

For a standard ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ with $a > b$, the **auxiliary circle** is the circle drawn with the major axis of the ellipse as its diameter.

![An ellipse inscribed inside its auxiliary circle constructed on the major axis](assets/auxiliary-circle.webp)
*Figure: An ellipse and its auxiliary circle constructed on the major axis as diameter, illustrating how points on the ellipse correspond vertically to points on the circle.*

Since the major axis runs from $(-a, 0)$ to $(a, 0)$ with centre $(0, 0)$ and length $2a$, the radius of the auxiliary circle is $a$, and its equation is:

$$
x^2 + y^2 = a^2
$$

Now pick any point $Q$ on this auxiliary circle, and drop a perpendicular $QN$ to the $x$-axis (the major axis), where $N$ lies on the $x$-axis. Suppose this vertical line $QN$ meets the ellipse at $P$ (on the same side of the $x$-axis as $Q$, so $QP$ produced is perpendicular to the $x$-axis). Then:
- $P$ and $Q$ are called **corresponding points** on the ellipse and the auxiliary circle, respectively.
- The angle $\theta$ that the radius $OQ$ makes with the positive $x$-axis is called the **eccentric angle** of the point $P$ on the ellipse, where $0 \le \theta < 2\pi$.

**Important:** The eccentric angle $\theta$ is the angle of $OQ$ on the *auxiliary circle*, **not** the angle that $OP$ makes with the $x$-axis! Only at the four vertices ($\theta = 0, \frac{\pi}{2}, \pi, \frac{3\pi}{2}$) do those two angles coincide.

### Ordinate Ratio and Coordinates of Corresponding Points

Because $Q$ lies on the circle $x^2 + y^2 = a^2$ at angle $\theta$, its coordinates are:

$$
Q(\theta) \equiv (a\cos\theta, a\sin\theta)
$$

Since $P$ lies on the same vertical line $x = a\cos\theta$ as $Q$, $P$ has the same $x$-coordinate $x = a\cos\theta$. Substituting $x = a\cos\theta$ into the ellipse equation $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$:

$$
\frac{a^2\cos^2\theta}{a^2} + \frac{y^2}{b^2} = 1 \implies \cos^2\theta + \frac{y^2}{b^2} = 1 \implies \frac{y^2}{b^2} = 1 - \cos^2\theta = \sin^2\theta
$$

Taking the square root with the same sign as $\sin\theta$ (because $P$ and $Q$ lie on the same side of the $x$-axis), we get $y = b\sin\theta$. Thus:

$$
P(\theta) \equiv (a\cos\theta, b\sin\theta)
$$

Comparing the vertical distances (ordinates) $l(PN) = |b\sin\theta|$ and $l(QN) = |a\sin\theta|$ for $\sin\theta \neq 0$:

$$
\frac{l(PN)}{l(QN)} = \frac{b}{a} = \frac{\text{Semi-minor axis}}{\text{Semi-major axis}}
$$

This constant ratio $\frac{b}{a}$ holds for every vertical slice of the ellipse, which also leads to a useful area property: if $X, Y, Z$ are three points on the ellipse and $P, Q, R$ are their corresponding points on the auxiliary circle, then:

$$
\frac{\text{Area of } \triangle XYZ}{\text{Area of } \triangle PQR} = \frac{b}{a}
$$

*(Proof check via determinants: factoring $a$ and $b$ out of the first two columns of the area determinant $\frac{1}{2}\begin{vmatrix} a\cos\alpha & b\sin\alpha & 1 \\ a\cos\beta & b\sin\beta & 1 \\ a\cos\gamma & b\sin\gamma & 1 \end{vmatrix}$ gives $ab$, whereas the auxiliary circle triangle gives $a^2$, so the ratio is $\frac{ab}{a^2} = \frac{b}{a}$.)*

### Example 1: Finding a Corresponding Point and Ordinate Ratio (Easy)

Find the equation of the auxiliary circle of the ellipse $\frac{x^2}{25} + \frac{y^2}{9} = 1$. If a point $P$ on the ellipse in the first quadrant has $x$-coordinate $3$, find the coordinates of $P$, its corresponding point $Q$ on the auxiliary circle, and verify the ordinate ratio $\frac{l(PN)}{l(QN)}$.

**Idea / Strategy:** Identify $a$ and $b$ from the standard ellipse equation, write the auxiliary circle $x^2 + y^2 = a^2$, and use $x = 3$ in both equations (with $y > 0$ for the first quadrant).

**Step 1:** Identify $a$ and $b$.
Comparing $\frac{x^2}{25} + \frac{y^2}{9} = 1$ with $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ gives $a^2 = 25 \implies a = 5$ and $b^2 = 9 \implies b = 3$ (since $a > b > 0$).

**Step 2:** Write the auxiliary circle equation.

$$
x^2 + y^2 = a^2 \implies x^2 + y^2 = 25
$$

**Step 3:** Find $P$ and $Q$ at $x = 3$ in the first quadrant ($y > 0$).
For $P$ on the ellipse:

$$
\frac{3^2}{25} + \frac{y_P^2}{9} = 1 \implies \frac{y_P^2}{9} = 1 - \frac{9}{25} = \frac{16}{25} \implies y_P = \frac{12}{5}
$$

So $P \equiv \left(3, \frac{12}{5}\right)$.

For $Q$ on the auxiliary circle:

$$
3^2 + y_Q^2 = 25 \implies y_Q^2 = 16 \implies y_Q = 4
$$

So $Q \equiv (3, 4)$.

**Step 4:** Verify the ordinate ratio.
Here $N \equiv (3, 0)$, so $l(PN) = \frac{12}{5}$ and $l(QN) = 4$.

$$
\frac{l(PN)}{l(QN)} = \frac{12/5}{4} = \frac{3}{5} = \frac{b}{a}
$$

### Example 2: Auxiliary Circle of a Shifted Ellipse (Medium)

Find the equation of the auxiliary circle of the ellipse having foci $S(2, 3)$ and $S'(5, 7)$ and eccentricity $e = \frac{3}{4}$.

**Idea / Strategy:** The auxiliary circle of any ellipse has the same centre as the ellipse and a radius equal to the semi-major axis $a$. Use the midpoint of the foci to find the centre $(h, k)$, and use the distance between the foci $SS' = 2ae$ to find $a$.

**Step 1:** Find the centre $C(h, k)$ of the ellipse.
The centre of an ellipse is the midpoint of the line segment joining its two foci $S(2, 3)$ and $S'(5, 7)$:

$$
h = \frac{2 + 5}{2} = \frac{7}{2}, \quad k = \frac{3 + 7}{2} = 5
$$

Thus, the centre is $C \equiv \left(\frac{7}{2}, 5\right)$.

**Step 2:** Find the distance between the foci $SS'$.

$$
SS' = \sqrt{(5 - 2)^2 + (7 - 3)^2} = \sqrt{3^2 + 4^2} = \sqrt{9 + 16} = \sqrt{25} = 5
$$

**Step 3:** Determine the semi-major axis $a$.
For any ellipse, the distance between the foci is $2ae$. Given $e = \frac{3}{4}$ (note that $0 < \frac{3}{4} < 1$, valid for an ellipse):

$$
2ae = 5 \implies 2a\left(\frac{3}{4}\right) = 5 \implies \frac{3a}{2} = 5 \implies a = \frac{10}{3}
$$

**Step 4:** Write the equation of the auxiliary circle.
The circle with centre $\left(\frac{7}{2}, 5\right)$ and radius $a = \frac{10}{3}$ is:

$$
\left(x - \frac{7}{2}\right)^2 + (y - 5)^2 = \left(\frac{10}{3}\right)^2 = \frac{100}{9}
$$

### Example 3: Triangle Area Ratio Using Corresponding Points (JEE Level)

A triangle $XYZ$ is inscribed in the ellipse $\frac{x^2}{16} + \frac{y^2}{9} = 1$ such that the corresponding points $P, Q, R$ on its auxiliary circle form an equilateral triangle. Find the area of $\triangle XYZ$.

**Idea / Strategy:** An equilateral triangle inscribed in a circle of radius $a$ has a fixed area. Use the area ratio $\frac{\text{Area}(\triangle XYZ)}{\text{Area}(\triangle PQR)} = \frac{b}{a}$ to find the area of $\triangle XYZ$ without needing the individual coordinates of $X, Y, Z$.

**Step 1:** Identify $a$ and $b$.
From $\frac{x^2}{16} + \frac{y^2}{9} = 1$, we have $a = 4$ and $b = 3$ ($a > b$).

**Step 2:** Find the area of the equilateral triangle $PQR$ inscribed in the auxiliary circle $x^2 + y^2 = 16$ (radius $R = a = 4$).
For an equilateral triangle inscribed in a circle of radius $a$, the side length is $s = \sqrt{3}a$, or using the central angle $\frac{2\pi}{3}$ between vertices:

$$
\text{Area}(\triangle PQR) = 3 \times \frac{1}{2} a^2 \sin\left(\frac{2\pi}{3}\right) = \frac{3\sqrt{3}}{4} a^2 = \frac{3\sqrt{3}}{4}(16) = 12\sqrt{3}
$$

**Step 3:** Apply the ellipse-to-auxiliary-circle area ratio.

$$
\frac{\text{Area}(\triangle XYZ)}{\text{Area}(\triangle PQR)} = \frac{b}{a} = \frac{3}{4}
$$

$$
\text{Area}(\triangle XYZ) = \frac{3}{4} \times 12\sqrt{3} = 9\sqrt{3}\text{ sq. units}
$$

---

## Parametric Representation of Standard and Shifted Ellipses

Instead of working with a constrained pair $(x, y)$ satisfying a quadratic equation, we can represent every point on an ellipse using a single parameter $\theta \in [0, 2\pi)$.

### Standard Ellipse

For the standard ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$:

$$
x = a\cos\theta, \quad y = b\sin\theta \quad (0 \le \theta < 2\pi)
$$

**Verification:** Substituting $x = a\cos\theta$ and $y = b\sin\theta$ into the ellipse equation gives $\frac{a^2\cos^2\theta}{a^2} + \frac{b^2\sin^2\theta}{b^2} = \cos^2\theta + \sin^2\theta = 1$, which holds identically for all $\theta$.

Here:
- $P(\theta) \equiv (a\cos\theta, b\sin\theta)$ is on the ellipse.
- $Q(\theta) \equiv (a\cos\theta, a\sin\theta)$ is the corresponding point on the auxiliary circle $x^2 + y^2 = a^2$.

### Shifted Ellipse

When the ellipse is translated so that its centre is at $(h, k)$ with axes parallel to the coordinate axes:

$$
\frac{(x - h)^2}{a^2} + \frac{(y - k)^2}{b^2} = 1
$$

Letting $X = x - h$ and $Y = y - k$, the equation becomes $\frac{X^2}{a^2} + \frac{Y^2}{b^2} = 1$, so $X = a\cos\theta$ and $Y = b\sin\theta$. Thus, the **parametric equations** of the shifted ellipse are:

$$
x = h + a\cos\theta, \quad y = k + b\sin\theta \quad (0 \le \theta < 2\pi)
$$

And its **auxiliary circle** (centred at $(h, k)$ with radius equal to the semi-major axis) is:
- $(x - h)^2 + (y - k)^2 = a^2$ when $a > b$ (horizontal major axis)
- $(x - h)^2 + (y - k)^2 = b^2$ when $b > a$ (vertical major axis)

### Example 4: Finding Eccentric Angle and Coordinates on a Standard Ellipse (Easy)

Find the eccentric angle $\theta \in [0, 2\pi)$ of the point $P\left(-2, \frac{3\sqrt{3}}{2}\right)$ on the ellipse $\frac{x^2}{16} + \frac{y^2}{9} = 1$.

**Idea / Strategy:** Equate $(x, y)$ to $(a\cos\theta, b\sin\theta)$ and check the signs of both $\cos\theta$ and $\sin\theta$ to place $\theta$ in the correct quadrant.

**Step 1:** Identify $a$ and $b$.
Here $a^2 = 16 \implies a = 4$ and $b^2 = 9 \implies b = 3$.

**Step 2:** Set up the parametric equations.

$$
x = 4\cos\theta = -2 \implies \cos\theta = -\frac{1}{2}
$$

$$
y = 3\sin\theta = \frac{3\sqrt{3}}{2} \implies \sin\theta = \frac{\sqrt{3}}{2}
$$

**Step 3:** Determine $\theta \in [0, 2\pi)$.
Since $\cos\theta < 0$ and $\sin\theta > 0$, $\theta$ lies in the second quadrant. The unique angle in $[0, 2\pi)$ with $\cos\theta = -\frac{1}{2}$ and $\sin\theta = \frac{\sqrt{3}}{2}$ is:

$$
\theta = \pi - \frac{\pi}{3} = \frac{2\pi}{3}
$$

### Example 5: Parametric Form and Auxiliary Circle of a Shifted Ellipse (Medium)

Write the parametric equations and the equation of the auxiliary circle for the shifted ellipse:

$$
9(x - 2)^2 + 4(y + 1)^2 = 36
$$

**Idea / Strategy:** Divide by $36$ to put the equation in standard shifted form $\frac{(x-h)^2}{a^2} + \frac{(y-k)^2}{b^2} = 1$, identify $(h, k)$, $a$, and $b$, and check which axis is the major axis before writing the auxiliary circle.

**Step 1:** Convert to standard shifted form.
Dividing both sides by $36$:

$$
\frac{(x - 2)^2}{4} + \frac{(y + 1)^2}{9} = 1
$$

Here, the centre is $(h, k) = (2, -1)$, $a^2 = 4 \implies a = 2$, and $b^2 = 9 \implies b = 3$.

**Step 2:** Write the parametric equations.

$$
x = 2 + 2\cos\theta, \quad y = -1 + 3\sin\theta \quad (0 \le \theta < 2\pi)
$$

**Step 3:** Write the auxiliary circle.
Notice that $b = 3 > a = 2$, so the major axis is vertical and has semi-major length $b = 3$. The auxiliary circle is described on the major axis as diameter:

$$
(x - 2)^2 + (y + 1)^2 = b^2 = 9
$$

---

## Equation of a Chord Joining Two Points $P(\alpha)$ and $Q(\beta)$

Let $P(\alpha) \equiv (a\cos\alpha, b\sin\alpha)$ and $Q(\beta) \equiv (a\cos\beta, b\sin\beta)$ be two distinct points ($\alpha \neq \beta$, $\alpha - \beta \neq 2n\pi$) on the ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$.

### Theorem & Step-by-Step Proof

The equation of the chord joining $P(\alpha)$ and $Q(\beta)$ is:

$$
\frac{x}{a}\cos\left(\frac{\alpha + \beta}{2}\right) + \frac{y}{b}\sin\left(\frac{\alpha + \beta}{2}\right) = \cos\left(\frac{\alpha - \beta}{2}\right)
$$

**Proof:**

**Step 1:** Find the slope $m$ of $PQ$.

$$
m = \frac{b\sin\beta - b\sin\alpha}{a\cos\beta - a\cos\alpha} = \frac{b}{a} \cdot \frac{2\cos\left(\frac{\alpha + \beta}{2}\right)\sin\left(\frac{\beta - \alpha}{2}\right)}{-2\sin\left(\frac{\alpha + \beta}{2}\right)\sin\left(\frac{\beta - \alpha}{2}\right)}
$$

Since $\alpha$ and $\beta$ represent distinct points on $[0, 2\pi)$, $\sin\left(\frac{\beta - \alpha}{2}\right) \neq 0$, so we can cancel it:

$$
m = -\frac{b\cos\left(\frac{\alpha + \beta}{2}\right)}{a\sin\left(\frac{\alpha + \beta}{2}\right)}
$$

*(Edge case: if $\sin\left(\frac{\alpha + \beta}{2}\right) = 0$, the chord is vertical and the final cosine-sine form below still holds!)*

**Step 2:** Write the point-slope form through $P(a\cos\alpha, b\sin\alpha)$.

$$
y - b\sin\alpha = -\frac{b\cos\left(\frac{\alpha + \beta}{2}\right)}{a\sin\left(\frac{\alpha + \beta}{2}\right)}(x - a\cos\alpha)
$$

**Step 3:** Divide by $b$ and multiply by $\sin\left(\frac{\alpha + \beta}{2}\right)$.

$$
\frac{y}{b}\sin\left(\frac{\alpha + \beta}{2}\right) - \sin\alpha\sin\left(\frac{\alpha + \beta}{2}\right) = -\frac{x}{a}\cos\left(\frac{\alpha + \beta}{2}\right) + \cos\alpha\cos\left(\frac{\alpha + \beta}{2}\right)
$$

**Step 4:** Group the $x, y$ terms on the left and apply $\cos(A - B) = \cos A\cos B + \sin A\sin B$ on the right.

$$
\frac{x}{a}\cos\left(\frac{\alpha + \beta}{2}\right) + \frac{y}{b}\sin\left(\frac{\alpha + \beta}{2}\right) = \cos\alpha\cos\left(\frac{\alpha + \beta}{2}\right) + \sin\alpha\sin\left(\frac{\alpha + \beta}{2}\right)
$$

$$
\frac{x}{a}\cos\left(\frac{\alpha + \beta}{2}\right) + \frac{y}{b}\sin\left(\frac{\alpha + \beta}{2}\right) = \cos\left(\alpha - \frac{\alpha + \beta}{2}\right) = \cos\left(\frac{\alpha - \beta}{2}\right)
$$

Notice what happens if $\beta \to \alpha$: $\cos\left(\frac{\alpha - \beta}{2}\right) \to \cos 0 = 1$, and the chord becomes the tangent $\frac{x}{a}\cos\alpha + \frac{y}{b}\sin\alpha = 1$.

### Example 6: Equation of a Chord from Eccentric Angles (Medium)

Find the equation of the chord of the ellipse $\frac{x^2}{4} + \frac{y^2}{2} = 1$ joining the two points $P(\alpha)$ and $Q(\beta)$ whose eccentric angles are $\alpha = \frac{\pi}{6}$ and $\beta = \frac{2\pi}{3}$.

**Idea / Strategy:** Identify $a$ and $b$ from the ellipse equation, compute $\frac{\alpha+\beta}{2}$ and $\frac{\alpha-\beta}{2}$, evaluate the trigonometric values, and substitute into the chord formula.

**Step 1:** Identify the parameters.
From $\frac{x^2}{4} + \frac{y^2}{2} = 1$, we have $a = 2$ and $b = \sqrt{2}$. Also $\alpha = \frac{\pi}{6}$ and $\beta = \frac{2\pi}{3}$.

**Step 2:** Compute the half-sum and half-difference of the angles.

$$
\frac{\alpha + \beta}{2} = \frac{\frac{\pi}{6} + \frac{2\pi}{3}}{2} = \frac{5\pi}{12}
$$

$$
\frac{\alpha - \beta}{2} = \frac{\frac{\pi}{6} - \frac{2\pi}{3}}{2} = \frac{-\frac{\pi}{2}}{2} = -\frac{\pi}{4}
$$

**Step 3:** Evaluate the trigonometric functions.
Using $\frac{5\pi}{12} = \frac{\pi}{4} + \frac{\pi}{6}$ (or $75^\circ$):

$$
\cos\left(\frac{5\pi}{12}\right) = \frac{\sqrt{3} - 1}{2\sqrt{2}}, \quad \sin\left(\frac{5\pi}{12}\right) = \frac{\sqrt{3} + 1}{2\sqrt{2}}, \quad \cos\left(-\frac{\pi}{4}\right) = \frac{1}{\sqrt{2}}
$$

**Step 4:** Substitute into the chord equation.

$$
\frac{x}{2}\cos\left(\frac{5\pi}{12}\right) + \frac{y}{\sqrt{2}}\sin\left(\frac{5\pi}{12}\right) = \cos\left(-\frac{\pi}{4}\right)
$$

$$
\frac{x}{2}\left(\frac{\sqrt{3} - 1}{2\sqrt{2}}\right) + \frac{y}{\sqrt{2}}\left(\frac{\sqrt{3} + 1}{2\sqrt{2}}\right) = \frac{1}{\sqrt{2}}
$$

Multiplying both sides by $4\sqrt{2}$:

$$
x(\sqrt{3} - 1) + y\sqrt{2}(\sqrt{3} + 1) = 4
$$

### Example 7: Chord Passing Through a Given Point on the Major Axis (JEE Level)

If the chord joining $P(\alpha)$ and $Q(\beta)$ on the ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ passes through the point $(d, 0)$ on the major axis (with $d \neq 0$ and $|d| < a$), express $\tan\left(\frac{\alpha}{2}\right)\tan\left(\frac{\beta}{2}\right)$ in terms of $a$ and $d$.

**Idea / Strategy:** Substitute $(x, y) = (d, 0)$ into the chord equation, isolate $\frac{d}{a}$, and apply componendo and dividendo to convert the cosine ratio into a product of half-angle tangents.

**Step 1:** Substitute $(x, y) = (d, 0)$ into the chord equation.

$$
\frac{d}{a}\cos\left(\frac{\alpha + \beta}{2}\right) + 0 = \cos\left(\frac{\alpha - \beta}{2}\right) \implies \frac{d}{a} = \frac{\cos\left(\frac{\alpha - \beta}{2}\right)}{\cos\left(\frac{\alpha + \beta}{2}\right)}
$$

*(Domain check: $\cos\left(\frac{\alpha+\beta}{2}\right) \neq 0$ because $d \neq 0$; if $\cos\left(\frac{\alpha+\beta}{2}\right) = 0$, the chord passes through $(0, 0)$ and is a diameter.)*

**Step 2:** Apply componendo and dividendo: $\frac{d - a}{d + a} = \frac{\text{Num} - \text{Den}}{\text{Num} + \text{Den}}$.

$$
\frac{d - a}{d + a} = \frac{\cos\left(\frac{\alpha - \beta}{2}\right) - \cos\left(\frac{\alpha + \beta}{2}\right)}{\cos\left(\frac{\alpha - \beta}{2}\right) + \cos\left(\frac{\alpha + \beta}{2}\right)}
$$

**Step 3:** Simplify using $\cos(A - B) - \cos(A + B) = 2\sin A\sin B$ and $\cos(A - B) + \cos(A + B) = 2\cos A\cos B$:

$$
\frac{d - a}{d + a} = \frac{2\sin\left(\frac{\alpha}{2}\right)\sin\left(\frac{\beta}{2}\right)}{2\cos\left(\frac{\alpha}{2}\right)\cos\left(\frac{\beta}{2}\right)} = \tan\left(\frac{\alpha}{2}\right)\tan\left(\frac{\beta}{2}\right)
$$

---

## Focal Chord Condition

A **focal chord** of an ellipse is a chord that passes through a focus. Setting $d = ae$ in the result of Example 7 immediately gives the focal chord condition for the focus $S(ae, 0)$.

### Theorem & Derivation

If the chord joining $P(\alpha)$ and $Q(\beta)$ on $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ ($a > b$) passes through the focus $S(ae, 0)$, then:

$$
\tan\left(\frac{\alpha}{2}\right)\tan\left(\frac{\beta}{2}\right) = \frac{e - 1}{e + 1}
$$

**Proof:**
Substituting $(x, y) = (ae, 0)$ into $\frac{x}{a}\cos\left(\frac{\alpha + \beta}{2}\right) + \frac{y}{b}\sin\left(\frac{\alpha + \beta}{2}\right) = \cos\left(\frac{\alpha - \beta}{2}\right)$:

$$
e\cos\left(\frac{\alpha + \beta}{2}\right) = \cos\left(\frac{\alpha - \beta}{2}\right) \implies e = \frac{\cos\left(\frac{\alpha - \beta}{2}\right)}{\cos\left(\frac{\alpha + \beta}{2}\right)}
$$

Applying componendo and dividendo:

$$
\frac{e - 1}{e + 1} = \frac{\cos\left(\frac{\alpha - \beta}{2}\right) - \cos\left(\frac{\alpha + \beta}{2}\right)}{\cos\left(\frac{\alpha - \beta}{2}\right) + \cos\left(\frac{\alpha + \beta}{2}\right)} = \frac{2\sin\left(\frac{\alpha}{2}\right)\sin\left(\frac{\beta}{2}\right)}{2\cos\left(\frac{\alpha}{2}\right)\cos\left(\frac{\beta}{2}\right)} = \tan\left(\frac{\alpha}{2}\right)\tan\left(\frac{\beta}{2}\right)
$$

**Note on the second focus $S'(-ae, 0)$:** If the chord passes through $(-ae, 0)$ instead, replacing $e$ with $-e$ gives:

$$
\tan\left(\frac{\alpha}{2}\right)\tan\left(\frac{\beta}{2}\right) = \frac{-e - 1}{-e + 1} = \frac{e + 1}{e - 1}
$$

Notice also that since $0 < e < 1$, $\frac{e - 1}{e + 1}$ is always **negative**, which means $\tan\left(\frac{\alpha}{2}\right)$ and $\tan\left(\frac{\beta}{2}\right)$ have opposite signs confirming geometrically that one endpoint lies above the major axis and the other below it (except when the chord is the major axis itself).

### Example 8: Eccentricity from Focal Chord Eccentric Angles (Medium)

Find the eccentricity of the ellipse if the chord joining two points $P, Q$ whose eccentric angles are $-\frac{\pi}{3}$ and $\frac{\pi}{2}$ passes through the focus.

**Idea / Strategy:** Apply the focal chord condition $\tan\left(\frac{\alpha}{2}\right)\tan\left(\frac{\beta}{2}\right) = \frac{e - 1}{e + 1}$ directly with $\alpha = -\frac{\pi}{3}$ and $\beta = \frac{\pi}{2}$, then solve for $e$ and verify $0 < e < 1$.

**Step 1:** Substitute $\alpha = -\frac{\pi}{3}$ and $\beta = \frac{\pi}{2}$ into the focal chord condition.

$$\tan\left(\frac{-\pi/3}{2}\right)\tan\left(\frac{\pi/2}{2}\right) = \frac{e - 1}{e + 1}$$

$$\tan\left(-\frac{\pi}{6}\right)\tan\left(\frac{\pi}{4}\right) = \frac{e - 1}{e + 1}$$

**Step 2:** Evaluate the trigonometric values.

$$\left(-\frac{1}{\sqrt{3}}\right)(1) = \frac{e - 1}{e + 1} \implies \frac{e - 1}{e + 1} = -\frac{1}{\sqrt{3}}$$

**Step 3:** Solve for $e$.
Cross-multiplying:

$$\sqrt{3}(e - 1) = -(e + 1)$$

$$\sqrt{3}e - \sqrt{3} = -e - 1$$

$$e(\sqrt{3} + 1) = \sqrt{3} - 1 \implies e = \frac{\sqrt{3} - 1}{\sqrt{3} + 1}$$

*(Check: $\frac{\sqrt{3} - 1}{\sqrt{3} + 1} = 2 - \sqrt{3} \approx 0.268$, which satisfies $0 < e < 1$.)*

### Example 9: Finding the Other Endpoint of a Focal Chord (JEE Level)

For the ellipse $\frac{x^2}{25} + \frac{y^2}{16} = 1$, a focal chord passing through the focus on the positive $x$-axis has one endpoint $P$ with eccentric angle $\alpha = \frac{\pi}{3}$. Find the eccentric angle $\beta \in [0, 2\pi)$ of the other endpoint $Q$.

**Idea / Strategy:** First compute the eccentricity $e$ from $a^2$ and $b^2$, then use $\tan\left(\frac{\alpha}{2}\right)\tan\left(\frac{\beta}{2}\right) = \frac{e - 1}{e + 1}$ to solve for $\tan\left(\frac{\beta}{2}\right)$ and find $\beta \in [0, 2\pi)$.

**Step 1:** Find the eccentricity $e$.
From $\frac{x^2}{25} + \frac{y^2}{16} = 1$, $a^2 = 25$ and $b^2 = 16$. Using $b^2 = a^2(1 - e^2)$:

$$e = \sqrt{1 - \frac{b^2}{a^2}} = \sqrt{1 - \frac{16}{25}} = \sqrt{\frac{9}{25}} = \frac{3}{5}$$

**Step 2:** Apply the focal chord condition for the positive $x$-axis focus $(ae, 0)$.

$$\tan\left(\frac{\alpha}{2}\right)\tan\left(\frac{\beta}{2}\right) = \frac{e - 1}{e + 1}$$

Substitute $\alpha = \frac{\pi}{3}$ and $e = \frac{3}{5}$:

$$\tan\left(\frac{\pi}{6}\right)\tan\left(\frac{\beta}{2}\right) = \frac{\frac{3}{5} - 1}{\frac{3}{5} + 1} = \frac{-2/5}{8/5} = -\frac{1}{4}$$

**Step 3:** Solve for $\tan\left(\frac{\beta}{2}\right)$ and find $\beta$.

$$\frac{1}{\sqrt{3}}\tan\left(\frac{\beta}{2}\right) = -\frac{1}{4} \implies \tan\left(\frac{\beta}{2}\right) = -\frac{\sqrt{3}}{4}$$

Since $\beta \in [0, 2\pi)$, we have $\frac{\beta}{2} \in [0, \pi)$. Because $\tan\left(\frac{\beta}{2}\right) < 0$, $\frac{\beta}{2}$ lies in the second quadrant:

$$\frac{\beta}{2} = \pi - \tan^{-1}\left(\frac{\sqrt{3}}{4}\right) \implies \beta = 2\pi - 2\tan^{-1}\left(\frac{\sqrt{3}}{4}\right)$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
|---|---|---|
| Auxiliary circle (standard) | $x^2 + y^2 = a^2$ | $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$, $a > b$ |
| Auxiliary circle (shifted) | $(x - h)^2 + (y - k)^2 = a^2$ | $\frac{(x-h)^2}{a^2} + \frac{(y-k)^2}{b^2} = 1$, $a > b$ |
| Corresponding points | $P(a\cos\theta, b\sin\theta)$ and $Q(a\cos\theta, a\sin\theta)$ | $0 \le \theta < 2\pi$, $a > b$ |
| Ordinate ratio | $\frac{l(PN)}{l(QN)} = \frac{b}{a}$ | $PN \perp$ major axis, $\sin\theta \neq 0$ |
| Triangle area ratio | $\frac{\text{Area}(\triangle XYZ)}{\text{Area}(\triangle PQR)} = \frac{b}{a}$ | $P, Q, R$ correspond to $X, Y, Z$ |
| Parametric form (standard) | $x = a\cos\theta$, $y = b\sin\theta$ | $0 \le \theta < 2\pi$ |
| Parametric form (shifted) | $x = h + a\cos\theta$, $y = k + b\sin\theta$ | Centre $(h, k)$, $0 \le \theta < 2\pi$ |
| Chord joining $P(\alpha), Q(\beta)$ | $\frac{x}{a}\cos\left(\frac{\alpha+\beta}{2}\right) + \frac{y}{b}\sin\left(\frac{\alpha+\beta}{2}\right) = \cos\left(\frac{\alpha-\beta}{2}\right)$ | $\alpha \neq \beta \pmod{2\pi}$ |
| Focal chord through $(ae, 0)$ | $\tan\left(\frac{\alpha}{2}\right)\tan\left(\frac{\beta}{2}\right) = \frac{e - 1}{e + 1}$ | $0 < e < 1$, $a > b$ |

---

## Common Mistakes and JEE Traps

| Common Mistake (Wrong) | Correct Approach (Right) |
|---|---|
| Treating the eccentric angle $\theta$ as the angle $\angle AOP$ that $OP$ makes with the $x$-axis, and writing $\tan\theta = \frac{y}{x}$. | $\theta$ is the angle $\angle AOQ$ on the **auxiliary circle**. For $P(x, y)$ on the ellipse, $\cos\theta = \frac{x}{a}$ and $\sin\theta = \frac{y}{b}$, so $\tan\theta = \frac{ay}{bx}$. |
| Always writing the auxiliary circle of a shifted ellipse as $(x - h)^2 + (y - k)^2 = a^2$ without checking $a$ vs $b$. | The auxiliary circle is always described on the **major axis** as diameter. Its radius squared is $a^2$ if $a > b$, and $b^2$ if $b > a$. |
| Writing $\tan\left(\frac{\alpha}{2}\right)\tan\left(\frac{\beta}{2}\right) = \frac{1 - e}{1 + e}$ for a chord through $(ae, 0)$. | For $(ae, 0)$, the product is $\frac{e - 1}{e + 1}$ (negative, since $0 < e < 1$). Writing $\frac{1 - e}{1 + e}$ flips the sign and gives $e < 0$ when solving for $e$. |
| Mixing up $\frac{\alpha + \beta}{2}$ and $\frac{\alpha - \beta}{2}$ in the chord equation. | Both terms on the **left** ($x$ and $y$) use $\frac{\alpha + \beta}{2}$; the constant on the **right** uses $\cos\left(\frac{\alpha - \beta}{2}\right)$ (check: setting $\alpha = \beta$ must give $\cos 0 = 1$). |

---

## Quick Check (Try It Yourself)

1. A point $P$ lies on the ellipse $\frac{x^2}{36} + \frac{y^2}{16} = 1$ with eccentric angle $\theta = \frac{5\pi}{6}$. Find the coordinates of $P$ and its corresponding point $Q$ on the auxiliary circle.

<details>
<summary>Show Answer & Explanation</summary>

Here $a = 6$ and $b = 4$, with $\cos\left(\frac{5\pi}{6}\right) = -\frac{\sqrt{3}}{2}$ and $\sin\left(\frac{5\pi}{6}\right) = \frac{1}{2}$.

- Coordinates of $P$ on the ellipse:

$$P \equiv (a\cos\theta, b\sin\theta) = \left(6\left(-\frac{\sqrt{3}}{2}\right), 4\left(\frac{1}{2}\right)\right) = (-3\sqrt{3}, 2)$$

- Coordinates of $Q$ on the auxiliary circle:

$$Q \equiv (a\cos\theta, a\sin\theta) = \left(6\left(-\frac{\sqrt{3}}{2}\right), 6\left(\frac{1}{2}\right)\right) = (-3\sqrt{3}, 3)$$

</details>

2. Find the equation of the chord joining the points with eccentric angles $\alpha = 0$ and $\beta = \frac{\pi}{2}$ on the ellipse $\frac{x^2}{9} + \frac{y^2}{4} = 1$.

<details>
<summary>Show Answer & Explanation</summary>

Here $a = 3$, $b = 2$, $\frac{\alpha + \beta}{2} = \frac{\pi}{4}$, and $\frac{\alpha - \beta}{2} = -\frac{\pi}{4}$.

Substituting into $\frac{x}{a}\cos\left(\frac{\alpha + \beta}{2}\right) + \frac{y}{b}\sin\left(\frac{\alpha + \beta}{2}\right) = \cos\left(\frac{\alpha - \beta}{2}\right)$:

$$\frac{x}{3}\cos\left(\frac{\pi}{4}\right) + \frac{y}{2}\sin\left(\frac{\pi}{4}\right) = \cos\left(-\frac{\pi}{4}\right)$$

$$\frac{x}{3} \cdot \frac{1}{\sqrt{2}} + \frac{y}{2} \cdot \frac{1}{\sqrt{2}} = \frac{1}{\sqrt{2}} \implies \frac{x}{3} + \frac{y}{2} = 1 \implies 2x + 3y = 6$$

</details>

3. If a chord joining two points on an ellipse with eccentric angles $\alpha = -\frac{\pi}{2}$ and $\beta = \frac{\pi}{3}$ passes through the focus $(ae, 0)$, find the eccentricity $e$ of the ellipse.

<details>
<summary>Show Answer & Explanation</summary>

Using the focal chord condition $\tan\left(\frac{\alpha}{2}\right)\tan\left(\frac{\beta}{2}\right) = \frac{e - 1}{e + 1}$:

$$\tan\left(-\frac{\pi}{4}\right)\tan\left(\frac{\pi}{6}\right) = \frac{e - 1}{e + 1}$$

$$(-1)\left(\frac{1}{\sqrt{3}}\right) = \frac{e - 1}{e + 1} \implies \frac{e - 1}{e + 1} = -\frac{1}{\sqrt{3}}$$

Cross-multiplying gives $\sqrt{3}(e - 1) = -(e + 1)$, so:

$$e(\sqrt{3} + 1) = \sqrt{3} - 1 \implies e = \frac{\sqrt{3} - 1}{\sqrt{3} + 1}$$

</details>

