# Power of a Point, Chord Equations, and Pair of Tangents

## Introduction

In coordinate geometry of circles, many JEE problems ask you to connect a point $P(x_1, y_1)$ to a circle $S = 0$ without explicitly solving for intersection points. Whether you are finding the product of secant segments through $P$, writing the equation of a chord bisected at $M$, or finding the combined equation of two tangents from $P$, a single algebraic expression the **power of a point** $S_1$ and a single linear expression the **tangent-like operator** $T$ unlock almost everything.

Think of $S_1$ as a geometric "distance-squared surplus" relative to the circle: it measures how far outside (or inside) a point sits compared to the radius. Meanwhile, $T = 0$ acts like a universal line generator: depending on where $(x_1, y_1)$ lies, it gives the tangent (on the circle), the chord of contact (outside the circle), or when paired with $S_1$ as $T = S_1$ the chord bisected at $(x_1, y_1)$ (inside the circle).

**Prerequisites:**
- General equation of a circle: $S \equiv x^2 + y^2 + 2gx + 2fy + c = 0$, with centre $C(-g, -f)$ and radius $R = \sqrt{g^2 + f^2 - c}$.
- Diameter form of a circle: $(x - x_1)(x - x_2) + (y - y_1)(y - y_2) = 0$.
- Perpendicular from the centre of a circle to a chord bisects the chord, and a tangent is perpendicular to the radius at the point of contact.

---

## Power of a Point

Given a circle $S \equiv x^2 + y^2 + 2gx + 2fy + c = 0$ and a point $P(x_1, y_1)$, we define the **power of point $P$** with respect to the circle as:

![Diagram illustrating the power of a point theorem with a tangent and secants from an external point](assets/power-of-point.webp)
*Figure: Power of an external point: the product of secant segments equals the square of the tangent length.*

$$
S_1 = x_1^2 + y_1^2 + 2gx_1 + 2fy_1 + c
$$

In plain English, $S_1$ is simply what you get by plugging the coordinates of $P(x_1, y_1)$ into the left-hand side of the circle's equation. Because $x_1^2 + y_1^2 + 2gx_1 + 2fy_1 + c = (x_1 + g)^2 + (y_1 + f)^2 - (g^2 + f^2 - c) = CP^2 - R^2$, the sign of $S_1$ immediately tells you the position of $P$ relative to the circle:

| Condition on $S_1$ | Geometric Meaning ($CP$ vs $R$) | Position of $P(x_1, y_1)$ |
| :--- | :--- | :--- |
| $S_1 > 0$ | $CP > R$ | $P$ lies **outside** the circle |
| $S_1 = 0$ | $CP = R$ | $P$ lies **on** the circle |
| $S_1 < 0$ | $CP < R$ | $P$ lies **inside** the circle |

### Internal and External Secant-Chord Theorem

Suppose a line through a point $P$ intersects a circle in two points $A$ and $B$. For all such lines through $P$, the product $(PA)(PB)$ is constant:

![Two intersecting chords inside a circle illustrating the intersecting chords theorem](assets/chord-chord-power-of-point.webp)
*Figure: Intersecting chords inside a circle satisfy the constant product relation.*

- **When $P$ lies outside the circle:** If two secants $PAB$ and $PCD$ and a tangent $PT$ are drawn from $P$, then:

$$
PT^2 = (PA)(PB) = (PC)(PD) = S_1
$$

- **When $P$ lies inside the circle:** If two chords $AB$ and $CD$ intersect at $P$, then:

$$
PA \cdot PB = PC \cdot PD
$$

#### Step-by-Step Proof (External Point Case)

1. Consider a secant $PAB$ to a circle with centre $O$ and radius $R$, and let $PT$ be a tangent segment from $P$ to the circle.
2. Draw $OD \perp AB$, and join $OP$, $OT$, and $OA$.
3. Since the perpendicular from the centre bisects the chord, $AD = DB$.
4. Express $PA \times PB$ in terms of $PD$ and $AD$:

$$
PA \times PB = (PD - AD)(PD + DB) = (PD - AD)(PD + AD) = PD^2 - AD^2
$$

5. By the Pythagoras Theorem in $\triangle ODP$, $OP^2 = OD^2 + PD^2$, so $PD^2 = OP^2 - OD^2$. Substituting this in:

$$
PA \times PB = (OP^2 - OD^2) - AD^2 = OP^2 - (OD^2 + AD^2)
$$

6. By the Pythagoras Theorem in $\triangle ODA$, $OD^2 + AD^2 = OA^2$. Since $OA = OT = R$ (radii of the same circle):

$$
PA \times PB = OP^2 - OA^2 = OP^2 - OT^2
$$

7. Finally, since $\angle OTP = 90^\circ$, $\triangle OTP$ gives $OP^2 = OT^2 + PT^2$, so:

$$
PA \times PB = PT^2
$$

Notice that $OP^2 - R^2$ is precisely $S_1$, which connects the geometric product $(PA)(PB)$ directly to the algebraic expression $S_1$.

### Example 1: Intersecting Chords and Secants Combined

In a circle, points $R$ and $M$ trisect chord $PS$ so that $PR = RM = MS$. Chord $TQ$ intersects $PS$ at $M$, and point $U$ is the midpoint of $PQ$, with $TM = 2$ and $MQ = 8$. Find $PU$.

**Idea / Strategy:** Use the internal power of a point at $M$ to find the equal segments $PR = RM = MS$, then use the external power of a point at $P$ (treating $PQ$ as a chord/secant where $U$ is its midpoint? Wait if $U$ is on the circle and $PQ$ is a secant, let's follow the exact configuration: $U$ is on the circle with $PQ = 2PU$, so $PU$ and $PQ$ are segments on the secant from $P$).

1. Apply the power of point $M$ inside the circle to chords $PS$ and $TQ$:

$$
(MR)(MS) = (MT)(MQ)
$$

2. Since $RM = MS$, substitute $MT = 2$ and $MQ = 8$:

$$
MR^2 = (2)(8) = 16 \implies MR = 4
$$

3. Because $PR = RM = MS$, we get:

$$
PR = 4 \quad \text{and} \quad PS = 3(MR) = 12
$$

4. Since $U$ is the midpoint of $PQ$, we have $PQ = 2PU$. Applying the power of point $P$ to secants $PUQ$ and $PRS$:

$$
(PU)(PQ) = (PR)(PS)
$$

5. Substitute $PQ = 2PU$, $PR = 4$, and $PS = 12$:

$$
(PU)(2PU) = 4(12) \implies 2PU^2 = 48 \implies PU^2 = 24 \implies PU = 2\sqrt{6}
$$

*(Domain check: Lengths must be positive, so $MR = 4 > 0$ and $PU = 2\sqrt{6} > 0$.)*

### Example 2: Power of a Point with a $30^\circ$-$60^\circ$-$90^\circ$ Triangle (JEE Level)

In a circle, secants $PBA$ and $PDC$ meet outside the circle at $P$. Given $BP = 8$, $AB = 10$, $CD = 7$, and $\angle APC = 60^\circ$, find the area of the circle.

**Idea / Strategy:** First find $PC$ using the power of point $P$. Then look for special triangle geometry using $\angle APC = 60^\circ$ to locate a right angle and hence a diameter.

1. Apply the power of point $P$:

$$
(PC)(PD) = (PB)(PA)
$$

2. Here $PA = PB + BA = 8 + 10 = 18$, and $PD = PC + CD = PC + 7$:

$$
PC(PC + 7) = 8 \times 18 = 144
$$

$$
PC^2 + 7PC - 144 = 0 \implies (PC + 16)(PC - 9) = 0
$$

3. Since $PC > 0$, we must have $PC = 9$.

4. Now examine $\triangle ACP$: we have $CP = 9$, $AP = 18$, and $\angle APC = 60^\circ$. Since $CP = \frac{AP}{2}$ and the included angle is $60^\circ$, the sides adjacent to $60^\circ$ are in the exact $1 : 2$ ratio of a $30^\circ$-$60^\circ$-$90^\circ$ triangle with the right angle at $C$:

$$
\angle ACP = 90^\circ \implies \angle ACD = 90^\circ
$$

5. Since $\angle ACD = 90^\circ$ is an inscribed angle subtending chord $AD$, $AD$ must be a **diameter** of the circle.

6. From the $30^\circ$-$60^\circ$-$90^\circ$ triangle $\triangle ACP$, $AC = CP\sqrt{3} = 9\sqrt{3}$. By the Pythagoras Theorem in right $\triangle ACD$:

$$
AD = \sqrt{AC^2 + CD^2} = \sqrt{(9\sqrt{3})^2 + 7^2} = \sqrt{243 + 49} = \sqrt{292} = 2\sqrt{73}
$$

7. Therefore, the radius is $R = \frac{AD}{2} = \sqrt{73}$, and the area of the circle is:

$$
\text{Area} = \pi R^2 = \pi (\sqrt{73})^2 = 73\pi
$$

### Example 3: Finding a Chord Segment from External Secants

Chords $AB$ and $CD$ of a circle intersect each other at an external point $P$ when produced. If $AB = 6\text{ cm}$, $PB = 2\text{ cm}$, and $PD = 2.5\text{ cm}$, find $CD$.

**Idea / Strategy:** Use $PA \cdot PB = PC \cdot PD$ carefully, remembering that $PA = PB + AB$.

1. Compute $PA = AB + PB = 6 + 2 = 8\text{ cm}$.
2. Apply the power of point $P$:

$$
PA \cdot PB = PC \cdot PD \implies 8 \times 2 = PC \times 2.5
$$

$$
PC = \frac{16}{2.5} = \frac{32}{5} = 6.4\text{ cm}
$$

3. Subtract $PD$ to obtain $CD$:

$$
CD = PC - PD = 6.4 - 2.5 = 3.9\text{ cm}
$$

---

## Equation of a Chord with Given Middle Point

If $M(x_1, y_1)$ is the middle point of a chord $AB$ of the circle $S \equiv x^2 + y^2 + 2gx + 2fy + c = 0$, then the equation of the chord is:

![A circle with a chord and the perpendicular line from the centre bisecting it](assets/chord-perpendicular-bisector-svg.webp)
*Figure: The line joining the centre of a circle to the midpoint of a chord is perpendicular to the chord.*

$$
T = S_1
$$

Written out in full:

$$
xx_1 + yy_1 + g(x + x_1) + f(y + y_1) + c = x_1^2 + y_1^2 + 2gx_1 + 2fy_1 + c
$$

**Condition for existence:** $M(x_1, y_1)$ must lie strictly **inside** the circle, i.e., $S_1 < 0$ (otherwise, if $S_1 = 0$, the "chord" degenerates to a single point, and if $S_1 > 0$, no real chord has $M$ as its midpoint).

#### Step-by-Step Proof

1. Let $C(-g, -f)$ be the centre of the circle $S = 0$.
2. Since $M(x_1, y_1)$ is the midpoint of chord $AB$, the line $CM$ is perpendicular to $AB$.
3. The slope of $CM$ is $m_{CM} = \frac{y_1 + f}{x_1 + g}$ (assuming $x_1 + g \neq 0$; the vertical case follows identically).
4. Therefore, the chord $AB$ passes through $M(x_1, y_1)$ and has slope $-\frac{x_1 + g}{y_1 + f}$:

$$
(x - x_1)(x_1 + g) + (y - y_1)(y_1 + f) = 0
$$

5. Expand and group terms:

$$
xx_1 + yy_1 + gx + fy - (x_1^2 + y_1^2 + gx_1 + fy_1) = 0
$$

6. Add $gx_1 + fy_1 + c$ to both sides:

$$
xx_1 + yy_1 + g(x + x_1) + f(y + y_1) + c = x_1^2 + y_1^2 + 2gx_1 + 2fy_1 + c
$$

This is exactly $T = S_1$.

### Geometric Properties of the Bisected Chord

For any interior point $M$ of a circle:
1. **Shortest chord property:** Among all chords of the circle passing through $M$, the **shortest chord** is the one whose middle point is $M$.
2. **Maximum distance property:** Among all chords passing through $M$, the chord at the **maximum perpendicular distance** from the centre $C$ is the chord whose middle point is $M$ (its distance from $C$ is $CM$, whereas any other chord through $M$ has perpendicular distance $d < CM$, making it longer via $2\sqrt{R^2 - d^2}$).

### Example 4: Finding the Chord Bisected at $(0, 0)$

Find the equation of the chord of the circle $x^2 + y^2 + 2x - 2y - 4 = 0$ whose middle point is $(0, 0)$.

**Idea / Strategy:** Check that $(0, 0)$ lies inside the circle ($S_1 < 0$), then apply $T = S_1$ (and verify with the perpendicular-slope method).

**Method 1 ($T = S_1$):**
1. Here $S \equiv x^2 + y^2 + 2x - 2y - 4 = 0$ and $M(x_1, y_1) = (0, 0)$.
2. Compute $S_1$:

$$
S_1 = 0^2 + 0^2 + 2(0) - 2(0) - 4 = -4 < 0
$$

Since $S_1 < 0$, $(0, 0)$ lies inside the circle and a real chord exists.

3. Compute $T$ at $(0, 0)$:

$$
T \equiv x(0) + y(0) + (x + 0) - (y + 0) - 4 = x - y - 4
$$

4. Set $T = S_1$:

$$
x - y - 4 = -4 \implies x - y = 0
$$

**Method 2 (Perpendicular to $CM$):**
1. The centre of the circle is $C(-1, 1)$ and $M(0, 0)$.
2. Slope of $CM$ is $\frac{0 - 1}{0 - (-1)} = -1$.
3. Since the chord is perpendicular to $CM$, its slope is $1$. Passing through $(0, 0)$, its equation is $y - 0 = 1(x - 0)$, or $x - y = 0$.

### Example 5: Locus of the Centre of a Circle on a Variable Chord as Diameter (JEE Level)

A variable chord is drawn through the origin to the circle $x^2 + y^2 - 2ax = 0$. Find the locus of the centre of the circle drawn on this chord as diameter.

**Idea / Strategy:** The centre of the circle drawn on a chord as diameter is simply the **midpoint** of that chord! Write the chord equation using $T = S_1$ in terms of its midpoint $(h, k)$, then impose the condition that the chord passes through $(0, 0)$.

1. Let $(h, k)$ be the midpoint of the variable chord (which is also the centre of the circle on this chord as diameter).
2. Using $T = S_1$ for $S \equiv x^2 + y^2 - 2ax = 0$:

$$
hx + ky - a(x + h) = h^2 + k^2 - 2ah
$$

3. Since this chord passes through the origin $(0, 0)$, substitute $x = 0, y = 0$:

$$
0 + 0 - a(0 + h) = h^2 + k^2 - 2ah
$$

$$
-ah = h^2 + k^2 - 2ah \implies h^2 + k^2 - ah = 0
$$

4. Replacing $(h, k)$ with $(x, y)$, the required locus is:

$$
x^2 + y^2 - ax = 0
$$

---

## Chord of Contact

If two tangents $PT_1$ and $PT_2$ are drawn from an external point $P(x_1, y_1)$ to the circle $S \equiv x^2 + y^2 + 2gx + 2fy + c = 0$, the line segment $T_1T_2$ joining their points of contact is called the **chord of contact** of $P$ with respect to the circle. Its equation is:

$$
T = 0
$$

Written out in full:

$$
xx_1 + yy_1 + g(x + x_1) + f(y + y_1) + c = 0
$$

**Existence Condition:** The chord of contact exists **only if $P(x_1, y_1)$ is not inside the circle**, i.e., $S_1 \ge 0$. (If $P$ lies on the circle, $T = 0$ reduces to the tangent at $P$; if $P$ lies inside, no real tangents can be drawn from $P$.)

#### Step-by-Step Proof

1. Let the points of contact be $T_1(x', y')$ and $T_2(x'', y'')$.
2. The equation of the tangent at $T_1(x', y')$ is $xx' + yy' + g(x + x') + f(y + y') + c = 0$.
3. Since this tangent passes through $P(x_1, y_1)$:

$$
x_1x' + y_1y' + g(x_1 + x') + f(y_1 + y') + c = 0
$$

4. Similarly, since the tangent at $T_2(x'', y'')$ passes through $P(x_1, y_1)$:

$$
x_1x'' + y_1y'' + g(x_1 + x'') + f(y_1 + y'') + c = 0
$$

5. Both $(x', y')$ and $(x'', y'')$ satisfy the linear equation $xx_1 + yy_1 + g(x + x_1) + f(y + y_1) + c = 0$, which is $T = 0$. Hence $T = 0$ is the line $T_1T_2$.

### Key Formulas for $\triangle PT_1T_2$

Let $R$ be the radius of the circle, $L = \sqrt{S_1}$ be the length of each tangent ($PT_1 = PT_2 = L$), and let $\angle T_1PO = \theta$ (so the angle between the pair of tangents is $2\theta$). In right $\triangle PT_1O$:
- $PT_1 = L$, $OT_1 = R$, and $PO = \sqrt{R^2 + L^2}$.
- $\sin\theta = \frac{R}{\sqrt{R^2 + L^2}}$, $\cos\theta = \frac{L}{\sqrt{R^2 + L^2}}$, and $\tan\theta = \frac{R}{L}$.

From these ratios, we immediately get four essential JEE formulas:

### Length of the Chord of Contact $T_1T_2$

Because $PO$ is perpendicular to $T_1T_2$ and bisects it at $M$, $T_1T_2 = 2 T_1M = 2 L \sin\theta$:

$$
T_1T_2 = \frac{2LR}{\sqrt{R^2 + L^2}}
$$

### Area of $\triangle PT_1T_2$

Using $\text{Area} = \frac{1}{2}(PT_1)(PT_2)\sin(2\theta) = \frac{1}{2} L^2 (2\sin\theta\cos\theta) = L^2 \sin\theta\cos\theta$:

$$
\text{Area}(\triangle PT_1T_2) = \frac{RL^3}{R^2 + L^2}
$$

### Tangent of the Angle Between the Pair of Tangents

Using $\tan(2\theta) = \frac{2\tan\theta}{1 - \tan^2\theta}$ with $\tan\theta = \frac{R}{L}$:

$$
\tan(2\theta) = \frac{2RL}{L^2 - R^2}
$$

*(Note: When $L = R$, the denominator is $0$, meaning $2\theta = 90^\circ$ the tangents are perpendicular, so $P$ lies on the director circle. When $L < R$, $\tan(2\theta) < 0$, meaning the angle $2\theta$ between the tangents is obtuse.)*

### Circumcircle of $\triangle PT_1T_2$

Since $\angle OT_1P = \angle OT_2P = 90^\circ$, the four points $O, T_1, P, T_2$ are concyclic on the circle with $OP$ as **diameter**, where $O(-g, -f)$ is the centre and $P(x_1, y_1)$ is the external point:

$$
(x - x_1)(x + g) + (y - y_1)(y + f) = 0
$$

### Example 6: Equation of a Chord of Contact

Find the equation of the chord of contact of the tangents drawn from $(0, 1)$ to the circle $x^2 + y^2 - 2x + 4y = 0$.

**Idea / Strategy:** Verify that $P(0, 1)$ is not inside the circle ($S_1 \ge 0$), then write $T = 0$.

1. Here $S \equiv x^2 + y^2 - 2x + 4y = 0$ and $P(x_1, y_1) = (0, 1)$.
2. Check $S_1$:

$$
S_1 = 0^2 + 1^2 - 2(0) + 4(1) = 5 > 0
$$

Since $S_1 > 0$, $P$ lies outside the circle and the chord of contact exists.

3. Write $T = 0$ at $(0, 1)$:

$$
x(0) + y(1) - (x + 0) + 2(y + 1) = 0
$$

$$
-x + 3y + 2 = 0 \implies x - 3y - 2 = 0
$$

### Example 7: Chord of Contact Subtending a Right Angle at the Centre

If the chord of contact of the tangents drawn from $(\alpha, \beta)$ to the circle $x^2 + y^2 = a^2$ subtends a right angle at the centre, prove that $\alpha^2 + \beta^2 = 2a^2$.

**Idea / Strategy:** Use the geometry of quadrilateral $OQPR$ (where $O$ is the centre, $Q$ and $R$ are the points of contact, and $P(\alpha, \beta)$ is the external point).

1. Given $\angle QOR = \frac{\pi}{2}$. Since $PQ$ and $PR$ are tangents, $\angle OQP = \angle ORP = \frac{\pi}{2}$.
2. In quadrilateral $OQPR$, three angles are $\frac{\pi}{2}$, so the fourth angle $\angle QPR = \frac{\pi}{2}$ as well.
3. Since $OQ = OR = a$ (radii) and all angles are $90^\circ$, $OQPR$ is a **square**.
4. Therefore, the tangent length equals the radius: $PQ = OQ$, so $PQ^2 = OQ^2$.
5. Using $PQ^2 = S_1 = \alpha^2 + \beta^2 - a^2$ and $OQ^2 = a^2$:

$$
\alpha^2 + \beta^2 - a^2 = a^2 \implies \alpha^2 + \beta^2 = 2a^2
$$

### Example 8: Circumcircle of $\triangle PAB$ (JEE Main Level)

Tangents drawn from the point $P(1, 8)$ to the circle $x^2 + y^2 - 6x - 4y - 11 = 0$ touch the circle at the points $A$ and $B$. Find the equation of the circumcircle of $\triangle PAB$.

**Idea / Strategy:** Since $\angle OAP = \angle OBP = 90^\circ$, the circumcircle of $\triangle PAB$ has $OP$ as its diameter, where $O$ is the centre of the given circle.

1. For $x^2 + y^2 - 6x - 4y - 11 = 0$, we have $g = -3$ and $f = -2$, so the centre is $O(3, 2)$.
2. The circumcircle of $\triangle PAB$ is the circle on diameter joining $P(1, 8)$ and $O(3, 2)$:

$$
(x - 1)(x - 3) + (y - 8)(y - 2) = 0
$$

3. Expand and simplify:

$$
(x^2 - 4x + 3) + (y^2 - 10y + 16) = 0
$$

$$
x^2 + y^2 - 4x - 10y + 19 = 0
$$

### Example 9: Locus of Midpoint of Chord of Contact (JEE Level)

Find the locus of the midpoint of the chord of contact of tangents drawn from points lying on the straight line $4x - 5y = 20$ to the circle $x^2 + y^2 = 9$.

**Idea / Strategy:** Write the same line in two ways: once as a chord with midpoint $(h, k)$ using $T = S_1$, and once as the chord of contact from a point on $4x - 5y = 20$ using $T = 0$. Since both equations represent the same line, compare coefficients!

1. Let the midpoint of the chord of contact be $(h, k)$. By $T = S_1$ for $x^2 + y^2 = 9$, its equation is:

$$hx + ky = h^2 + k^2 \quad \text{--- (i)}$$

2. Any point on the line $4x - 5y = 20$ can be written as $\left(x_1, \frac{4x_1 - 20}{5}\right)$.
3. The chord of contact from this point to $x^2 + y^2 = 9$ is $T = 0$:

$$x_1 x + \left(\frac{4x_1 - 20}{5}\right) y = 9 \implies 5x_1 x + (4x_1 - 20)y = 45 \quad \text{--- (ii)}$$

4. Since (i) and (ii) represent the same line, their coefficients are proportional:

$$\frac{5x_1}{h} = \frac{4x_1 - 20}{k} = \frac{45}{h^2 + k^2}$$

5. From the first and third ratios:

$$x_1 = \frac{9h}{h^2 + k^2}$$

6. From the second and third ratios:

$$4x_1 - 20 = \frac{45k}{h^2 + k^2} \implies x_1 = \frac{45k + 20(h^2 + k^2)}{4(h^2 + k^2)}$$

7. Equate the two expressions for $x_1$:

$$\frac{9h}{h^2 + k^2} = \frac{45k + 20(h^2 + k^2)}{4(h^2 + k^2)}$$

8. Multiply through by $4(h^2 + k^2)$ (note $(h, k) \neq (0, 0)$):

$$36h = 45k + 20(h^2 + k^2) \implies 20(h^2 + k^2) - 36h + 45k = 0$$

9. Replacing $(h, k)$ with $(x, y)$, the required locus is:

$$20(x^2 + y^2) - 36x + 45y = 0$$

---

## Pair of Tangents from a Point

The combined (joint) equation of the pair of tangents drawn from an external point $P(x_1, y_1)$ to the circle $S \equiv x^2 + y^2 + 2gx + 2fy + c = 0$ is:

$$SS_1 = T^2$$

where:
- $S \equiv x^2 + y^2 + 2gx + 2fy + c$
- $S_1 \equiv x_1^2 + y_1^2 + 2gx_1 + 2fy_1 + c$
- $T \equiv xx_1 + yy_1 + g(x + x_1) + f(y + y_1) + c$

**Domain:** Real tangents exist only when $P$ lies outside the circle ($S_1 > 0$).

#### Step-by-Step Proof (via Section Formula / Quadratic Discriminant)

1. Let $Q(x, y)$ be any point on either tangent drawn from $P(x_1, y_1)$ to the circle $S = 0$.
2. Any point on the line segment $PQ$ dividing it in the ratio $\lambda : 1$ has coordinates $\left(\frac{\lambda x + x_1}{\lambda + 1}, \frac{\lambda y + y_1}{\lambda + 1}\right)$.
3. Substitute this point into $S = 0$ and multiply by $(\lambda + 1)^2$:

$$\lambda^2 S + 2\lambda T + S_1 = 0$$

4. Since the line $PQ$ is **tangent** to the circle, it touches the circle at exactly one point, so this quadratic in $\lambda$ must have equal roots ($\Delta = 0$):

$$(2T)^2 - 4(S)(S_1) = 0 \implies SS_1 = T^2$$

### Example 10: Finding the Joint Equation of a Pair of Tangents

Find the equation of the pair of tangents drawn to the circle $x^2 + y^2 + 4x - 6y + 9 = 0$ from the point $(2, 1)$.

**Idea / Strategy:** Compute $S_1$ (to confirm the point lies outside) and $T$, then substitute into $SS_1 = T^2$ and simplify.

1. Here $S \equiv x^2 + y^2 + 4x - 6y + 9$ and $P(2, 1)$.
2. Compute $S_1$:

$$S_1 = 2^2 + 1^2 + 4(2) - 6(1) + 9 = 4 + 1 + 8 - 6 + 9 = 16 > 0$$

Clearly $P(2, 1)$ lies outside the circle.

3. Compute $T$ at $(2, 1)$:

$$T \equiv 2x + 1y + 2(x + 2) - 3(y + 1) + 9 = 4x - 2y + 10 = 2(2x - y + 5)$$

4. Apply $SS_1 = T^2$:

$$16(x^2 + y^2 + 4x - 6y + 9) = [2(2x - y + 5)]^2 = 4(2x - y + 5)^2$$

5. Divide both sides by $4$:

$$4(x^2 + y^2 + 4x - 6y + 9) = 4x^2 + y^2 + 25 - 4xy + 20x - 10y$$

$$4x^2 + 4y^2 + 16x - 24y + 36 = 4x^2 + y^2 - 4xy + 20x - 10y + 25$$

6. Collect all terms on one side:

$$3y^2 + 4xy - 4x - 14y + 11 = 0$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| **Power of a Point $P(x_1, y_1)$** | $S_1 = x_1^2 + y_1^2 + 2gx_1 + 2fy_1 + c$ | $> 0$ outside, $= 0$ on, $< 0$ inside |
| **Secant-Tangent / Chord Product** | $PT^2 = PA \cdot PB = PC \cdot PD = S_1$ (outside); $PA \cdot PB = PC \cdot PD$ (inside) | $P$ is intersection of secants/chords |
| **Chord with Midpoint $M(x_1, y_1)$** | $T = S_1$ | $S_1 < 0$ ($M$ strictly inside circle) |
| **Chord of Contact $T_1T_2$** | $T = 0$ | $S_1 \ge 0$ ($P$ not inside circle) |
| **Length of Chord of Contact** | $T_1T_2 = \dfrac{2LR}{\sqrt{R^2 + L^2}}$ | $L = \sqrt{S_1} > 0$, $R =$ radius |
| **Area of $\triangle PT_1T_2$** | $\text{Area} = \dfrac{RL^3}{R^2 + L^2}$ | $L = \sqrt{S_1} > 0$ |
| **Angle $2\theta$ Between Tangents** | $\tan(2\theta) = \dfrac{2RL}{L^2 - R^2}$ | $L \neq R$ ($2\theta = 90^\circ$ when $L = R$) |
| **Circumcircle of $\triangle PT_1T_2$** | $(x - x_1)(x + g) + (y - y_1)(y + f) = 0$ | $O(-g, -f)$ and $P(x_1, y_1)$ as diameter |
| **Pair of Tangents from $P(x_1, y_1)$** | $SS_1 = T^2$ | $S_1 > 0$ ($P$ outside circle) |

---

## Common Mistakes and JEE Traps

1. **Confusing $T = 0$ and $T = S_1$:**
   - **Wrong:** Writing $T = 0$ when given the midpoint $M(x_1, y_1)$ of a chord, or $T = S_1$ for the chord of contact.
   - **Right:** Check the position of $(x_1, y_1)$! Midpoint of a chord lies **inside** ($S_1 < 0$) and gives $T = S_1$; external point for chord of contact lies **outside** ($S_1 > 0$) and gives $T = 0$.
2. **Writing $PA \cdot PB$ using $AB$ instead of $PA$:**
   - **Wrong:** In an external secant $PAB$ where $PB = 2$ and $AB = 6$, writing $PA \cdot PB = 6 \times 2$.
   - **Right:** Both distances must be measured **from $P$**! Here $PA = PB + AB = 2 + 6 = 8$, so $PA \cdot PB = 8 \times 2 = 16$.
3. **Forgetting the $x^2 + y^2$ coefficient check before computing $S_1$ or $T$:**
   - **Wrong:** Plugging $(x_1, y_1)$ directly into $2x^2 + 2y^2 - 4x + 8y - 5 = 0$ to claim $L = \sqrt{S_1}$.
   - **Right:** Always normalize the circle equation so the coefficients of $x^2$ and $y^2$ are both $1$ before computing $S_1$ for tangent length or power of a point.
4. **Assuming $T = 0$ always represents a chord of contact:**
   - **Wrong:** Calling $T = 0$ the chord of contact when $P(x_1, y_1)$ lies inside the circle ($S_1 < 0$).
   - **Right:** A chord of contact exists only when $P$ is **not inside** the circle ($S_1 \ge 0$).

---

## Quick Check (Try It Yourself)

### Question 1
Find the equation of the chord of the circle $x^2 + y^2 - 4x + 6y - 12 = 0$ whose middle point is $(1, -1)$.

<details>
<summary>Show Answer & Explanation</summary>

Here $S \equiv x^2 + y^2 - 4x + 6y - 12 = 0$ and $M(1, -1)$.

First check $S_1$:

$$S_1 = 1^2 + (-1)^2 - 4(1) + 6(-1) - 12 = 1 + 1 - 4 - 6 - 12 = -20 < 0$$

Now compute $T$:

$$T \equiv x(1) + y(-1) - 2(x + 1) + 3(y - 1) - 12 = -x + 2y - 17$$

Setting $T = S_1$:

$$-x + 2y - 17 = -20 \implies x - 2y - 3 = 0$$

</details>

### Question 2
Tangents are drawn from $P(4, 3)$ to the circle $x^2 + y^2 = 9$. Find the length of the chord of contact and the area of $\triangle PT_1T_2$.

<details>
<summary>Show Answer & Explanation</summary>

For $x^2 + y^2 = 9$, the radius is $R = 3$. For $P(4, 3)$:

$$L = \sqrt{S_1} = \sqrt{4^2 + 3^2 - 9} = \sqrt{16} = 4$$

Length of the chord of contact:

$$T_1T_2 = \frac{2LR}{\sqrt{R^2 + L^2}} = \frac{2(4)(3)}{\sqrt{3^2 + 4^2}} = \frac{24}{5} = 4.8$$

Area of $\triangle PT_1T_2$:

$$\text{Area} = \frac{RL^3}{R^2 + L^2} = \frac{3 \times 4^3}{3^2 + 4^2} = \frac{192}{25} = 7.68\text{ sq. units}$$

</details>

### Question 3
A secant through an external point $P$ meets a circle at $A$ and $B$ such that $PA = 4$ and $AB = 5$. What is the length of the tangent $PT$ from $P$ to the circle?

<details>
<summary>Show Answer & Explanation</summary>

Since $P, A, B$ lie in order along the secant, $PB = PA + AB = 4 + 5 = 9$.

By the Power of a Point theorem:

$$PT^2 = (PA)(PB) = 4 \times 9 = 36 \implies PT = 6$$

</details>

