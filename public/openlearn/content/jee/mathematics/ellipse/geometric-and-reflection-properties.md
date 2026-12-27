# Geometric Highlights and Reflection Property of Ellipse

## Introduction

Why do whispering galleries let you hear a whisper from across a grand hall, and why do elliptical reflectors focus light or sound from one point cleanly onto another? The answer lies in a handful of remarkable geometric symmetries hidden inside the standard ellipse equation

$$
\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1 \quad (a > b).
$$

In JEE Main and JEE Advanced, questions on ellipses frequently test these geometric shortcuts rather than brute-force coordinate algebra. Knowing that the feet of perpendiculars from the foci onto any tangent lie on the auxiliary circle, or that the normal bisects the angle between the focal radii, can turn a two-page calculation into a three-line solution.

**Prerequisites:** Before starting this lesson, make sure you are comfortable with:
- Standard ellipse parameters: foci $S(ae, 0)$ and $S'(-ae, 0)$, directrices $x = \pm \frac{a}{e}$, eccentricity $b^2 = a^2(1 - e^2)$, and focal distances $SP = a - ex_1$, $S'P = a + ex_1$.
- Auxiliary circle $x^2 + y^2 = a^2$ and eccentric angle $\theta$: $P(a\cos\theta, b\sin\theta)$ on the ellipse corresponds to $Q(a\cos\theta, a\sin\theta)$ on the auxiliary circle.
- Equations of tangent and normal in point form ($T = 0$), slope form ($y = mx \pm \sqrt{a^2m^2 + b^2}$), and parametric form ($\frac{x\cos\theta}{a} + \frac{y\sin\theta}{b} = 1$).

---

## Property I: Area Ratio of Inscribed Triangles

![An ellipse inscribed inside its auxiliary circle showing corresponding points](assets/auxiliary-circle.webp)
*Figure: An ellipse alongside its auxiliary circle, illustrating how corresponding points share the same eccentric angle.*

### Intuition and Formula

An ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ ($a > b$) can be viewed as its auxiliary circle $x^2 + y^2 = a^2$ compressed vertically by a constant factor $\frac{b}{a}$. Because every $y$-coordinate is scaled by $\frac{b}{a}$ while every $x$-coordinate stays unchanged, any triangle inscribed in the ellipse has its area scaled by the exact same factor $\frac{b}{a}$ relative to the triangle formed by its corresponding points on the auxiliary circle.

$$
\frac{\text{Area of } \triangle XYZ}{\text{Area of } \triangle PQR} = \frac{b}{a}
$$

where $X, Y, Z$ lie on the ellipse and $P, Q, R$ are their corresponding points on the auxiliary circle.

### Step-by-Step Proof

Let the three points on the ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ ($a > b$) be:

$$
X(a\cos\alpha, b\sin\alpha), \quad Y(a\cos\beta, b\sin\beta), \quad Z(a\cos\gamma, b\sin\gamma).
$$

Their corresponding points on the auxiliary circle $x^2 + y^2 = a^2$ share the same eccentric angles $\alpha, \beta, \gamma$:

$$
P(a\cos\alpha, a\sin\alpha), \quad Q(a\cos\beta, a\sin\beta), \quad R(a\cos\gamma, a\sin\gamma).
$$

Using the determinant formula for the area of a triangle:

$$
\frac{\text{Area of } \triangle XYZ}{\text{Area of } \triangle PQR} = \frac{\left| \frac{1}{2} \begin{vmatrix} a\cos\alpha & b\sin\alpha & 1 \\ a\cos\beta & b\sin\beta & 1 \\ a\cos\gamma & b\sin\gamma & 1 \end{vmatrix} \right|}{\left| \frac{1}{2} \begin{vmatrix} a\cos\alpha & a\sin\alpha & 1 \\ a\cos\beta & a\sin\beta & 1 \\ a\cos\gamma & a\sin\gamma & 1 \end{vmatrix} \right|}
$$

Factor $a$ from the first column and $b$ (numerator) or $a$ (denominator) from the second column:

$$
\frac{\text{Area of } \triangle XYZ}{\text{Area of } \triangle PQR} = \frac{ab \left| \begin{vmatrix} \cos\alpha & \sin\alpha & 1 \\ \cos\beta & \sin\beta & 1 \\ \cos\gamma & \sin\gamma & 1 \end{vmatrix} \right|}{a^2 \left| \begin{vmatrix} \cos\alpha & \sin\alpha & 1 \\ \cos\beta & \sin\beta & 1 \\ \cos\gamma & \sin\gamma & 1 \end{vmatrix} \right|} = \frac{b}{a}.
$$

**Domain / Edge-Case Check:** This holds provided $X, Y, Z$ are distinct (not collinear), so the determinant is nonzero. If $b > a$ (vertical ellipse), the auxiliary circle is $x^2 + y^2 = b^2$ and the ratio becomes $\frac{a}{b}$.

### Example 1: Finding Triangle Area Using the Auxiliary Circle (Easy)

**Problem:** Three points $X, Y, Z$ on the ellipse $\frac{x^2}{25} + \frac{y^2}{9} = 1$ have corresponding points $P, Q, R$ on its auxiliary circle. If the area of $\triangle PQR$ is $20\text{ sq. units}$, find the area of $\triangle XYZ$.

**Idea / Strategy:** Identify $a$ and $b$ from the standard ellipse equation, verify $a > b$, and apply Property I directly.

**Solution:**
1. Comparing $\frac{x^2}{25} + \frac{y^2}{9} = 1$ with $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$, we get $a = 5$ and $b = 3$ (with $a > b$).
2. By Property I:

$$
\frac{\text{Area of } \triangle XYZ}{\text{Area of } \triangle PQR} = \frac{b}{a} = \frac{3}{5}.
$$

3. Substitute $\text{Area of } \triangle PQR = 20$:

$$
\text{Area of } \triangle XYZ = \frac{3}{5} \times 20 = 12\text{ sq. units.}
$$

### Example 2: Maximum Area of an Inscribed Triangle (Medium)

**Problem:** Find the maximum possible area of a triangle inscribed in the ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ ($a > b$).

**Idea / Strategy:** Since $\text{Area}(\triangle XYZ) = \frac{b}{a}\,\text{Area}(\triangle PQR)$, maximizing $\text{Area}(\triangle XYZ)$ is equivalent to maximizing $\text{Area}(\triangle PQR)$ on the auxiliary circle $x^2 + y^2 = a^2$.

**Solution:**
1. For a circle of radius $a$, the inscribed triangle of maximum area is an equilateral triangle.
2. Each side of an equilateral triangle inscribed in a circle of radius $a$ has length $\sqrt{3}\,a$, so its area is:

$$
\text{Max Area}(\triangle PQR) = \frac{\sqrt{3}}{4}(\sqrt{3}\,a)^2 = \frac{3\sqrt{3}}{4}a^2.
$$

3. Multiply by $\frac{b}{a}$ using Property I:

$$
\text{Max Area}(\triangle XYZ) = \frac{b}{a} \cdot \frac{3\sqrt{3}}{4}a^2 = \frac{3\sqrt{3}}{4}ab.
$$

### Example 3: Locus of a Point Inside an Isosceles Triangle (JEE Level)

**Problem:** $ABC$ is an isosceles triangle with its base $BC$ twice its altitude. A point $P$ moves within the triangle such that the square of its distance from $BC$ is half the area of the rectangle contained by its distances from the two sides $AB$ and $AC$. Show that the locus of $P$ is an ellipse with eccentricity $\sqrt{\frac{2}{3}}$ passing through $B$ and $C$.

**Idea / Strategy:** Place the triangle symmetrically on coordinate axes with $BC$ along the $x$-axis and the altitude along the $y$-axis. Express the perpendicular distances from $P(x, y)$ to $BC$, $AB$, and $AC$, keeping careful track of signs since $P$ lies inside $\triangle ABC$.

**Solution:**
1. Set the midpoint of $BC$ at the origin $O(0, 0)$. Let the altitude $OA = h$, so $BC = 2h$. Then the vertices are $B(-h, 0)$, $C(h, 0)$, and $A(0, h)$.
2. Write the equations of the two equal sides:
   - Side $AB$: $\frac{x}{-h} + \frac{y}{h} = 1 \implies x - y + h = 0$.
   - Side $AC$: $\frac{x}{h} + \frac{y}{h} = 1 \implies x + y - h = 0$.
3. Let $P(x, y)$ be any point inside $\triangle ABC$. Its perpendicular distances to $BC$, $AB$, and $AC$ are:

$$
d_{BC} = y, \quad d_{AB} = \frac{|x - y + h|}{\sqrt{2}}, \quad d_{AC} = \frac{|x + y - h|}{\sqrt{2}}.
$$

4. Since $P$ lies inside $\triangle ABC$, we have $y > 0$, $x - y + h > 0$, and $x + y - h < 0$. Therefore:

$$
d_{AB} \cdot d_{AC} = \frac{(x - y + h)(-(x + y - h))}{2} = \frac{(y - h)^2 - x^2}{2}.
$$

5. Apply the given condition $d_{BC}^2 = \frac{1}{2} d_{AB} \cdot d_{AC}$:

$$
y^2 = \frac{1}{2} \cdot \frac{(y - h)^2 - x^2}{2} \implies 4y^2 = (y - h)^2 - x^2
$$

$$
x^2 + 3y^2 + 2hy - h^2 = 0.
$$

6. Complete the square in $y$:

$$
x^2 + 3\left(y + \frac{h}{3}\right)^2 = h^2 + \frac{h^2}{3} = \frac{4h^2}{3}
$$

$$
\frac{x^2}{\frac{4h^2}{3}} + \frac{\left(y + \frac{h}{3}\right)^2}{\frac{4h^2}{9}} = 1.
$$

7. This is a shifted ellipse with $a^2 = \frac{4h^2}{3}$ and $b^2 = \frac{4h^2}{9}$ ($a > b$). Its eccentricity is:

$$
e = \sqrt{1 - \frac{b^2}{a^2}} = \sqrt{1 - \frac{4h^2 / 9}{4h^2 / 3}} = \sqrt{1 - \frac{1}{3}} = \sqrt{\frac{2}{3}}.
$$

8. **Check vertices $B$ and $C$:** Substituting $(\pm h, 0)$ into $x^2 + 3y^2 + 2hy - h^2 = 0$ gives $h^2 + 0 + 0 - h^2 = 0$, confirming the ellipse passes through $B$ and $C$.

---

## Property II: Circle on Focal Distance as Diameter

### Intuition and Formula

Take any point $P$ on the ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ ($a > b$) and draw a circle using the focal distance $PS$ as its diameter. Remarkably, this circle always **touches the auxiliary circle internally**.

If $O$ is the center of the ellipse, $Q$ is the midpoint of $PS$ (the center of the focal-distance circle), and $R$ is the point of contact with the auxiliary circle $x^2 + y^2 = a^2$, then:

$$
PQ = QS, \quad O, Q, R \text{ are collinear, and } OQ + QR = a.
$$

### Step-by-Step Proof

1. Let $P(a\cos\theta, b\sin\theta)$ be a point on the ellipse, and let $S(ae, 0)$ be the focus.
2. The focal distance is $PS = a - ae\cos\theta$, so the radius of the circle with diameter $PS$ is:

$$
r = \frac{PS}{2} = \frac{a(1 - e\cos\theta)}{2}.
$$

3. The center $Q$ of this circle is the midpoint of $PS$:

$$
Q = \left(\frac{a\cos\theta + ae}{2}, \frac{b\sin\theta}{2}\right).
$$

4. Compute the distance $OQ$ from the origin $O(0, 0)$:

$$
OQ^2 = \frac{a^2(\cos\theta + e)^2 + b^2\sin^2\theta}{4}.
$$

5. Substitute $b^2 = a^2(1 - e^2)$ and $\sin^2\theta = 1 - \cos^2\theta$:

$$
4\,OQ^2 = a^2\left(\cos^2\theta + 2e\cos\theta + e^2 + (1 - e^2)(1 - \cos^2\theta)\right)
$$

$$
4\,OQ^2 = a^2\left(1 + 2e\cos\theta + e^2\cos^2\theta\right) = a^2(1 + e\cos\theta)^2.
$$

6. Since $0 < e < 1$, $1 + e\cos\theta > 0$, so:

$$
OQ = \frac{a(1 + e\cos\theta)}{2}.
$$

7. Now compare the distance between centers $OQ$ with the difference of radii $(a - r)$:

$$
a - r = a - \frac{a(1 - e\cos\theta)}{2} = \frac{a(1 + e\cos\theta)}{2} = OQ.
$$

Since $OQ = a - r$, the circle on $PS$ as diameter touches the auxiliary circle $x^2 + y^2 = a^2$ internally, and $O, Q, R$ are collinear.

### Example 4: Radius of the Focal-Distance Circle (Easy)

**Problem:** A point $P$ on the ellipse $\frac{x^2}{25} + \frac{y^2}{16} = 1$ has abscissa $3$. Find the distance between the center of the ellipse and the center of the circle drawn on $PS$ as diameter (where $S$ is the focus on the positive $x$-axis).

**Idea / Strategy:** Use the focal distance $PS = a - ex_1$ and Property II ($OQ = a - \frac{PS}{2}$).

**Solution:**
1. Here $a = 5$, $b = 4$, so $e = \sqrt{1 - \frac{16}{25}} = \frac{3}{5}$.
2. Focal distance $PS = a - ex_1 = 5 - \frac{3}{5}(3) = \frac{16}{5}$.
3. Radius of the focal-distance circle is $r = \frac{PS}{2} = \frac{8}{5}$.
4. By Property II, the distance between the centers is:

$$
OQ = a - r = 5 - \frac{8}{5} = \frac{17}{5}.
$$

### Example 5: Foot of Perpendicular on Tangent of Auxiliary Circle (JEE Level)

**Problem:** $Q$ is a point on the auxiliary circle of an ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$. $P$ is the corresponding point on the ellipse. $N$ is the foot of the perpendicular from focus $S$ to the tangent of the auxiliary circle at $Q$. Which of the following is always true?
(A) $SP = SN$
(B) $SP = PQ$
(C) $PN = SP$
(D) $NQ = SP$

**Idea / Strategy:** Write the parametric coordinates of $P$ and $Q$, write the equation of the tangent to the auxiliary circle at $Q$, and compute the perpendicular distance $SN$ from $S(ae, 0)$ to this tangent. Compare it with $SP = a - ae\cos\theta$.

**Solution:**
1. Let $P = (a\cos\theta, b\sin\theta)$ on the ellipse, so $Q = (a\cos\theta, a\sin\theta)$ on the auxiliary circle $x^2 + y^2 = a^2$, and $S = (ae, 0)$.
2. The equation of the tangent to the auxiliary circle $x^2 + y^2 = a^2$ at $Q(a\cos\theta, a\sin\theta)$ is:

$$
x(a\cos\theta) + y(a\sin\theta) = a^2 \implies x\cos\theta + y\sin\theta - a = 0.
$$

3. The perpendicular distance $SN$ from $S(ae, 0)$ to this tangent is:

$$
SN = \frac{|ae\cos\theta + 0 - a|}{\sqrt{\cos^2\theta + \sin^2\theta}} = |a(e\cos\theta - 1)| = a(1 - e\cos\theta) \quad (\text{since } 0 < e < 1).
$$

4. Recall the focal distance of $P$:

$$
SP = a - ex_P = a - ae\cos\theta = a(1 - e\cos\theta).
$$

5. Therefore, $SP = SN$, which is option **(A)**.

---

## Property III: Chord of Contact from Directrix and Focal Tangents

![Ellipse showing focus and directrix relationship](assets/ellipse-directrix-focus-svg.webp)
*Figure: Geometric relationship between the focus and directrix of an ellipse.*

### Intuition and Formula

There is a clean duality between the **focus** and the **directrix**:
1. The **chord of contact** of tangents drawn from any point on a directrix passes through the **corresponding focus**.
2. Conversely, the **tangents at the endpoints of any focal chord** intersect on the **corresponding directrix**.

### Step-by-Step Proof

Let the ellipse be $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ ($a > b$) with focus $S(ae, 0)$ and corresponding directrix $x = \frac{a}{e}$.

1. Take any point $P\left(\frac{a}{e}, y_1\right)$ on the directrix $x = \frac{a}{e}$.
2. The equation of the chord of contact $AB$ from $P$ to the ellipse is $T = 0$:

$$
\frac{x \cdot (a/e)}{a^2} + \frac{y \cdot y_1}{b^2} = 1 \implies \frac{x}{ae} + \frac{y y_1}{b^2} = 1.
$$

3. Substitute the focus $S(ae, 0)$ into this equation:

$$
\frac{ae}{ae} + \frac{0 \cdot y_1}{b^2} = 1 + 0 = 1.
$$

Since $S(ae, 0)$ satisfies the equation for every $y_1$, the chord of contact always passes through $S$.

4. **Converse:** If $AB$ is a focal chord passing through $S(ae, 0)$ and the tangents at $A$ and $B$ meet at $R(h, k)$, then $AB$ is the chord of contact of $R$, so $\frac{hx}{a^2} + \frac{ky}{b^2} = 1$ passes through $(ae, 0)$:

$$
\frac{h(ae)}{a^2} + 0 = 1 \implies h = \frac{a}{e}.
$$

Thus, $R$ lies on the directrix $x = \frac{a}{e}$.

### Example 6: Locus of Intersection of Tangents at Focal Chord Endpoints (Easy)

**Problem:** Find the locus of the point of intersection of tangents at the endpoints of any focal chord of the ellipse $\frac{x^2}{16} + \frac{y^2}{9} = 1$.

**Idea / Strategy:** By Property III, the locus of the intersection of tangents at the endpoints of any focal chord is the directrix corresponding to that focus.

**Solution:**
1. From $\frac{x^2}{16} + \frac{y^2}{9} = 1$, we have $a = 4$ and $b = 3$ ($a > b$).
2. Compute the eccentricity:

$$
e = \sqrt{1 - \frac{b^2}{a^2}} = \sqrt{1 - \frac{9}{16}} = \frac{\sqrt{7}}{4}.
$$

3. The equations of the directrices are:

$$
x = \pm \frac{a}{e} = \pm \frac{4}{\sqrt{7}/4} = \pm \frac{16}{\sqrt{7}}.
$$

Hence, the required locus is $x = \pm \frac{16}{\sqrt{7}}$.

### Example 7: Chord of Contact from a Point on the Directrix (Medium)

**Problem:** Tangents are drawn from the point $P(5, 3)$ to the ellipse $\frac{x^2}{20} + \frac{y^2}{16} = 1$. Verify that the chord of contact passes through a focus and find its equation.

**Idea / Strategy:** Check whether $P(5, 3)$ lies on a directrix $x = \pm \frac{a}{e}$, write $T = 0$, and verify the focus satisfies it.

**Solution:**
1. Here $a^2 = 20, b^2 = 16$, so $e = \sqrt{1 - \frac{16}{20}} = \frac{1}{\sqrt{5}}$.
2. The directrices are $x = \pm \frac{a}{e} = \pm \frac{2\sqrt{5}}{1/\sqrt{5}} = \pm 10$? Wait let us check: $\frac{a}{e} = 10$, whereas $x_P = 5 \ne \pm 10$!
3. Therefore, $P(5, 3)$ does **not** lie on the directrix, and its chord of contact $\frac{5x}{20} + \frac{3y}{16} = 1$ does **not** pass through the focus $(2, 0)$ (since $\frac{5(2)}{20} = \frac{1}{2} \ne 1$).
4. Instead, if $P$ is on the directrix at $(10, 3)$, then $T = 0$ gives:

$$
\frac{10x}{20} + \frac{3y}{16} = 1 \implies \frac{x}{2} + \frac{3y}{16} = 1,
$$

which passes directly through the focus $S(ae, 0) = (2, 0)$.

---

## Property IV: Feet of Perpendiculars from Foci to Any Tangent

![Construction of a tangent to an ellipse using its foci](assets/ellipse-tangent-svg.webp)
*Figure: Tangent to an ellipse and its geometric relation to the foci.*

### Intuition and Formula

Drop perpendiculars from both foci $S_1(ae, 0)$ and $S_2(-ae, 0)$ onto any tangent to the ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ ($a > b$). Two striking facts hold simultaneously:
1. Both **feet of the perpendiculars** $F_1$ and $F_2$ always lie on the **auxiliary circle** $x^2 + y^2 = a^2$.
2. The **product of the lengths** of these two perpendiculars is constant and equals the square of the semi-minor axis:

$$
S_1F_1 \cdot S_2F_2 = b^2.
$$

### Step-by-Step Proof

Let any tangent to the ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ have slope $m$, so its equation is:

$$
y - mx = \pm\sqrt{a^2m^2 + b^2}.
$$

**Part 1 (Locus of the foot of perpendicular):**
Let $F(h, k)$ be the foot of the perpendicular from $S_1(ae, 0)$ to the tangent.
- Since $F(h, k)$ lies on the tangent:

$$
k - mh = \pm\sqrt{a^2m^2 + b^2}.
$$

- Since $S_1F$ is perpendicular to the tangent (slope $-\frac{1}{m}$):

$$
\frac{k - 0}{h - ae} = -\frac{1}{m} \implies mk + h = ae.
$$

Square and add both equations:

$$
(k - mh)^2 + (mk + h)^2 = (a^2m^2 + b^2) + a^2e^2
$$

$$
(1 + m^2)(h^2 + k^2) = a^2m^2 + (b^2 + a^2e^2).
$$

Using $b^2 + a^2e^2 = a^2$:

$$
(1 + m^2)(h^2 + k^2) = a^2(1 + m^2) \implies h^2 + k^2 = a^2.
$$

Thus $F_1$ (and similarly $F_2$) lies on the auxiliary circle $x^2 + y^2 = a^2$.

**Part 2 (Product of perpendiculars):**
The perpendicular distances from $S_1(ae, 0)$ and $S_2(-ae, 0)$ to $mx - y \pm \sqrt{a^2m^2 + b^2} = 0$ are:

$$
S_1F_1 = \frac{|mae \pm \sqrt{a^2m^2 + b^2}|}{\sqrt{1 + m^2}}, \quad S_2F_2 = \frac{|-mae \pm \sqrt{a^2m^2 + b^2}|}{\sqrt{1 + m^2}}.
$$

Multiplying them together (using $|A + B||A - B| = |A^2 - B^2|$):

$$
S_1F_1 \cdot S_2F_2 = \frac{|(a^2m^2 + b^2) - m^2a^2e^2|}{1 + m^2} = \frac{m^2(a^2 - a^2e^2) + b^2}{1 + m^2}.
$$

Since $a^2 - a^2e^2 = b^2$:

$$
S_1F_1 \cdot S_2F_2 = \frac{b^2(1 + m^2)}{1 + m^2} = b^2.
$$

**Domain / Edge-Case Check:** For a vertical tangent ($x = \pm a$, where $m \to \infty$), the perpendiculars from $(\pm ae, 0)$ have lengths $a - ae$ and $a + ae$, and their product is $a^2(1 - e^2) = b^2$. The feet of perpendiculars are $(\pm a, 0)$, which still lie on $x^2 + y^2 = a^2$.

### Example 8: Minimum Sum of Focal Perpendiculars (Medium)

**Problem:** If $F_1$ and $F_2$ are the feet of the perpendiculars from the foci $S_1$ and $S_2$, respectively, of the ellipse $\frac{x^2}{25} + \frac{y^2}{16} = 1$ on the tangent at any point $P$ on the ellipse, prove that $S_1F_1 + S_2F_2 \ge 8$.

**Idea / Strategy:** Use Property IV ($S_1F_1 \cdot S_2F_2 = b^2$) and apply the $\text{AM} \ge \text{GM}$ inequality to the positive lengths $S_1F_1$ and $S_2F_2$.

**Solution:**
1. Comparing $\frac{x^2}{25} + \frac{y^2}{16} = 1$ with $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$, we have $b^2 = 16$.
2. By Property IV, the product of perpendiculars from the two foci onto any tangent is:

$$
(S_1F_1)(S_2F_2) = b^2 = 16.
$$

3. Since lengths $S_1F_1 > 0$ and $S_2F_2 > 0$, apply $\text{AM} \ge \text{GM}$:

$$
\frac{S_1F_1 + S_2F_2}{2} \ge \sqrt{(S_1F_1)(S_2F_2)} = \sqrt{16} = 4
$$

$$
S_1F_1 + S_2F_2 \ge 8.
$$

Equality holds when $S_1F_1 = S_2F_2 = 4$, which occurs when the tangent is parallel to the major axis ($y = \pm 4$).

### Example 9: Finding the Equation of a Tangent Using Feet of Perpendiculars (JEE Level)

**Problem:** A tangent to the ellipse $\frac{x^2}{9} + \frac{y^2}{4} = 1$ is at a distance of $1$ unit from one focus. Find the distance of the same tangent from the other focus, and find the product of the two distances.

**Idea / Strategy:** Use Property IV directly; no need to find the equation of the tangent first.

**Solution:**
1. Here $a^2 = 9, b^2 = 4$.
2. Let the distances from the two foci be $p_1$ and $p_2$, with $p_1 = 1$.
3. By Property IV:

$$
p_1 p_2 = b^2 = 4 \implies 1 \cdot p_2 = 4 \implies p_2 = 4.
$$

4. **Check feasibility:** Can a tangent have perpendicular distance $4$ from one focus? Since $p_1 + p_2 = 5$, and the maximum focal perpendicular is $a + ae = 3 + \sqrt{5} \approx 5.236 > 4$, this configuration is geometrically valid.

---

## Property V: Tangent Segment Between Contact Point and Directrix

### Intuition and Formula

Draw the tangent to the ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ ($a > b$) at a point $P(\theta)$, and extend it until it meets the corresponding directrix $x = \frac{a}{e}$ at $Q$. The segment $PQ$ always subtends a **right angle** at the corresponding focus $F(ae, 0)$:

$$
\angle PFQ = 90^\circ.
$$

### Step-by-Step Proof

1. Let $P(\theta) = (a\cos\theta, b\sin\theta)$ on the ellipse, and let $F = (ae, 0)$ be the focus.
2. The tangent at $P(\theta)$ is:

$$
\frac{x\cos\theta}{a} + \frac{y\sin\theta}{b} = 1.
$$

3. To find $Q$, substitute $x = \frac{a}{e}$ into the tangent equation (assuming $\sin\theta \ne 0$, i.e., $P$ is not a vertex):

$$
\frac{\cos\theta}{e} + \frac{y\sin\theta}{b} = 1 \implies y = \frac{b}{\sin\theta}\left(1 - \frac{\cos\theta}{e}\right).
$$

So:

$$
Q = \left(\frac{a}{e}, \frac{b}{\sin\theta}\left(1 - \frac{\cos\theta}{e}\right)\right).
$$

4. Compute the slope of $PF$:

$$
m_1 = \frac{b\sin\theta - 0}{a\cos\theta - ae} = \frac{b\sin\theta}{a(\cos\theta - e)}.
$$

5. Compute the slope of $FQ$:

$$
m_2 = \frac{\frac{b}{\sin\theta}\left(1 - \frac{\cos\theta}{e}\right) - 0}{\frac{a}{e} - ae} = \frac{\frac{b(e - \cos\theta)}{e\sin\theta}}{\frac{a(1 - e^2)}{e}} = \frac{b(e - \cos\theta)}{a\sin\theta(1 - e^2)}.
$$

6. Multiply $m_1$ and $m_2$:

$$
m_1 m_2 = \frac{b\sin\theta}{a(\cos\theta - e)} \cdot \frac{b(e - \cos\theta)}{a\sin\theta(1 - e^2)} = -\frac{b^2}{a^2(1 - e^2)}.
$$

7. Since $b^2 = a^2(1 - e^2)$, we get $m_1 m_2 = -1$. Hence $PF \perp FQ$, so $\angle PFQ = 90^\circ$.

**Domain / Edge-Case Check:** When $\sin\theta = 0$, $P$ is a vertex $(\pm a, 0)$ and the tangent $x = \pm a$ is parallel to the directrix $x = \pm \frac{a}{e}$ (so $Q$ does not exist in the finite plane).

### Example 10: Finding the Focus Using Property V (Medium)

**Problem:** A tangent at $P$ to an ellipse meets the directrix $x = \frac{a}{e}$ at $Q$. If $P = (4, 3)$ and $Q = (8, 1)$, and the focus $F$ lies on the $x$-axis, find the coordinates of $F$.

**Idea / Strategy:** Since $F(k, 0)$ lies on the $x$-axis and $\angle PFQ = 90^\circ$ by Property V, the slopes of $PF$ and $QF$ satisfy $m_{PF} \cdot m_{QF} = -1$.

**Solution:**
1. Let $F = (k, 0)$.
2. Slope of $PF$: $m_{PF} = \frac{3 - 0}{4 - k} = \frac{3}{4 - k}$.
3. Slope of $QF$: $m_{QF} = \frac{1 - 0}{8 - k} = \frac{1}{8 - k}$.
4. By Property V, $m_{PF} \cdot m_{QF} = -1$:

$$
\frac{3}{(4 - k)(8 - k)} = -1 \implies (4 - k)(8 - k) = -3
$$

$$
k^2 - 12k + 32 = -3 \implies k^2 - 12k + 35 = 0 \implies (k - 5)(k - 7) = 0.
$$

5. Since $F(ae, 0)$ lies between the center and the directrix $x = 8$, and $4 < k < 8$ holds for both $k = 5$ and $k = 7$ (with $a > ae$, let us check: the tangent at $(4, 3)$ has $x_P = 4 < 8$, and $F$ is inside the ellipse, so $k = 5$ or $7$ depending on $a$). Both $(5, 0)$ and $(7, 0)$ satisfy the right-angle condition.

---

## Reflection Property of an Ellipse

![Reflection property of an ellipse between its two foci](assets/ellipse-reflex.webp)
*Figure: A ray originating from one focus of an ellipse reflects off the curve directly toward the other focus.*

### Intuition and Formula

Imagine the inside of an ellipse as a curved mirror. If a ray of light (or sound wave) starts at one focus $S$ and hits the ellipse at any point $P$, it reflects and travels **directly through the other focus $S'$**.

In geometric terms:
- The **normal at $P$** bisects the interior angle $\angle SPS'$.
- The **tangent at $P$** bisects the exterior angle between $SP$ and $S'P$.
- If $S''$ is the **image (reflection) of focus $S$ in the tangent at $P$**, then $S'$, $P$, and $S''$ are **collinear**, and $S'S'' = S'P + PS = 2a$.

### Step-by-Step Proof (via Reflection Image)

1. Let $P$ be any point on the ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ ($a > b$) with foci $S$ and $S'$.
2. Reflect $S$ across the tangent line at $P$ to get $S''$. By the definition of reflection, the tangent is the perpendicular bisector of $SS''$, so $PS = PS''$ and the tangent bisects $\angle SPS''$.
3. For any other point $R$ on the tangent, $S'R + RS = S'R + RS'' \ge S'S''$ by the triangle inequality, with equality only when $R$ lies on $S'S''$.
4. Because $P$ is the unique point on the tangent that also lies on the ellipse (and every point outside the ellipse has $S'R + RS > 2a$), $P$ minimizes $S'R + RS$ along the tangent. Therefore $P$ must lie on the segment $S'S''$, meaning $S', P, S''$ are collinear.
5. Since $S', P, S''$ are collinear and the tangent makes equal angles with $PS$ and $PS''$, the tangent makes equal angles with $PS$ and $S'P$ extended. Consequently, the **normal** (perpendicular to the tangent) bisects the interior angle $\angle SPS'$.

### Example 11: Normal Dividing the Major Axis (Angle Bisector Theorem) (JEE Level)

**Problem:** The normal at point $P\left(\frac{\pi}{3}\right)$ on the ellipse $\frac{x^2}{25} + \frac{y^2}{16} = 1$ meets the major axis of the ellipse at $Q$. If $S$ and $S'$ are the foci of the given ellipse, find the ratio $SQ : S'Q$.

**Idea / Strategy:** Use the Reflection Property: the normal at $P$ bisects $\angle SPS'$. In $\triangle SPS'$, apply the internal Angle Bisector Theorem to relate $SQ : S'Q$ to $SP : S'P$, then compute $SP$ and $S'P$ using $a \mp ex_1$.

**Solution:**
1. For the ellipse $\frac{x^2}{25} + \frac{y^2}{16} = 1$, we have $a = 5$ and $b = 4$.
2. Compute the eccentricity:

$$
e^2 = 1 - \frac{16}{25} = \frac{9}{25} \implies e = \frac{3}{5}.
$$

3. The foci are $S(ae, 0) = (3, 0)$ and $S'(-ae, 0) = (-3, 0)$.
4. The coordinates of $P\left(\frac{\pi}{3}\right)$ are:

$$
P = \left(5\cos\frac{\pi}{3}, 4\sin\frac{\pi}{3}\right) = \left(\frac{5}{2}, 2\sqrt{3}\right).
$$

5. By the Reflection Property, the normal $PQ$ at $P$ bisects $\angle SPS'$. Applying the Angle Bisector Theorem in $\triangle SPS'$:

$$
\frac{SQ}{S'Q} = \frac{SP}{S'P}.
$$

6. Compute the focal distances $SP$ and $S'P$:

$$
SP = a - ex_P = 5 - \frac{3}{5}\left(\frac{5}{2}\right) = 5 - \frac{3}{2} = \frac{7}{2},
$$

$$
S'P = a + ex_P = 5 + \frac{3}{5}\left(\frac{5}{2}\right) = 5 + \frac{3}{2} = \frac{13}{2}.
$$

7. Therefore, the required ratio is:

$$
SQ : S'Q = \frac{7/2}{13/2} = 7 : 13.
$$

### Example 12: Finding the Reflected Ray Equation (Medium)

**Problem:** A ray emanating from the focus $S(3, 0)$ of the ellipse $\frac{x^2}{25} + \frac{y^2}{16} = 1$ strikes the ellipse at $P(0, 4)$. Find the equation of the reflected ray.

**Idea / Strategy:** By the Reflection Property, any ray from focus $S$ reflects off the ellipse at $P$ and passes through the other focus $S'$. Simply find $S'$ and write the two-point equation of line $PS'$.

**Solution:**
1. Here $a = 5, b = 4 \implies e = \frac{3}{5}$, so the other focus is $S'(-3, 0)$.
2. The reflected ray passes through $P(0, 4)$ and $S'(-3, 0)$.
3. Using the intercept form of a line:

$$
\frac{x}{-3} + \frac{y}{4} = 1 \implies 4x - 3y + 12 = 0.
$$

---

## Quick Formula Summary

| Concept | Formula / Result | Condition / Domain |
| :--- | :--- | :--- |
| **Property I (Area Ratio)** | $\frac{\text{Area}(\triangle XYZ)}{\text{Area}(\triangle PQR)} = \frac{b}{a}$ | $\frac{x^2}{a^2}+\frac{y^2}{b^2}=1,\ a > b$; $P,Q,R$ on $x^2+y^2=a^2$ |
| **Property II (Focal Circle)** | Circle on diameter $PS$ touches $x^2+y^2=a^2$ internally | $OQ = a - \frac{PS}{2}$; $O, Q, R$ collinear |
| **Property III (Directrix-Focus)** | Chord of contact from directrix passes through focus | Tangents at focal chord ends meet on directrix |
| **Property IV (Focal Perpendiculars)** | $F_1, F_2 \in (x^2+y^2=a^2)$ and $S_1F_1 \cdot S_2F_2 = b^2$ | Any tangent to $\frac{x^2}{a^2}+\frac{y^2}{b^2}=1,\ a > b$ |
| **Property V (Tangent-Directrix)** | $\angle PFQ = 90^\circ$ | $P(\theta)$ not a vertex ($\sin\theta \ne 0$); $Q$ on $x=\frac{a}{e}$ |
| **Reflection Property** | Normal bisects $\angle SPS'$; $S', P, S''$ collinear | $S''$ is reflection of $S$ in tangent at $P$ |

---

## Common Mistakes and JEE Traps

1. **Wrong vs. Right   Area Ratio Order:**
   - *Wrong:* Writing $\frac{\text{Area}(\triangle XYZ)}{\text{Area}(\triangle PQR)} = \frac{a}{b}$ when $a > b$.
   - *Right:* Since the ellipse lies *inside* the auxiliary circle $x^2 + y^2 = a^2$, its area is smaller, so the ratio is $\frac{b}{a} < 1$.

2. **Wrong vs. Right   Angle Bisector in Reflection:**
   - *Wrong:* Assuming the *tangent* bisects the interior angle $\angle SPS'$.
   - *Right:* The **normal** bisects the interior angle $\angle SPS'$, while the **tangent** bisects the exterior angle.

3. **Wrong vs. Right   Product vs. Sum of Focal Perpendiculars:**
   - *Wrong:* Confusing $S_1F_1 \cdot S_2F_2 = b^2$ with $S_1F_1 + S_2F_2 = 2b$.
   - *Right:* The **product** is constant ($b^2$). The **sum** is not constant; by $\text{AM} \ge \text{GM}$, $S_1F_1 + S_2F_2 \ge 2b$.

---

## Quick Check (Try It Yourself)

1. For the ellipse $\frac{x^2}{36} + \frac{y^2}{16} = 1$, a triangle inscribed in the auxiliary circle has area $18\text{ sq. units}$. Find the area of the corresponding triangle inscribed in the ellipse.

<details>
<summary>Show Answer & Explanation</summary>

Here $a = 6$ and $b = 4$ ($a > b$). By Property I:

$$
\text{Area}(\triangle XYZ) = \frac{b}{a} \times \text{Area}(\triangle PQR) = \frac{4}{6} \times 18 = 12\text{ sq. units.}
$$

</details>

2. Find the minimum value of $p_1 + p_2$, where $p_1$ and $p_2$ are the lengths of the perpendiculars from the two foci of $\frac{x^2}{49} + \frac{y^2}{25} = 1$ onto any tangent.

<details>
<summary>Show Answer & Explanation</summary>

Here $b^2 = 25$. By Property IV, $p_1 p_2 = b^2 = 25$. By $\text{AM} \ge \text{GM}$:

$$
\frac{p_1 + p_2}{2} \ge \sqrt{p_1 p_2} = \sqrt{25} = 5 \implies p_1 + p_2 \ge 10.
$$

So the minimum value is $10$.

</details>

3. A ray from the focus $S(4, 0)$ of $\frac{x^2}{25} + \frac{y^2}{9} = 1$ reflects off the ellipse at $P\left(5\cos\theta, 3\sin\theta\right)$ and passes through the other focus $S'$. If the normal at $P$ meets the major axis at $Q$ and $x_P = 2$, find the ratio $SQ : S'Q$.

<details>
<summary>Show Answer & Explanation</summary>

Here $a = 5, b = 3$, so $e = \frac{4}{5}$. Since the normal bisects $\angle SPS'$, by the Angle Bisector Theorem:

$$
\frac{SQ}{S'Q} = \frac{SP}{S'P} = \frac{a - ex_P}{a + ex_P} = \frac{5 - \frac{4}{5}(2)}{5 + \frac{4}{5}(2)} = \frac{25 - 8}{25 + 8} = \frac{17}{33}.
$$

So $SQ : S'Q = 17 : 33$.

</details>

