# Geometric Highlights and Reflection Properties

## Introduction

Why do hyperbola problems on JEE Advanced so often feel like magic tricks when solved in two lines? Behind those short solutions lies a set of **geometric invariants** properties of tangents, normals, foci, directrices, and asymptotes that stay constant no matter which point on the hyperbola you pick.

Think of a hyperbola as a curved mirror with two focal points. Light aimed at one focus bounces off the outer surface toward the other focus, while the tangent and normal at every point act as the mirror's surface and perpendicular. Once you see how the auxiliary circle, angle bisectors, confocal ellipses, and asymptotes lock together geometrically, you can bypass pages of messy coordinate algebra.

**Prerequisites:** Before starting this lesson, make sure you are comfortable with:
- Standard hyperbola $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$, eccentricity $e = \sqrt{1 + \frac{b^2}{a^2}}$, foci $(\pm ae, 0)$, and directrices $x = \pm \frac{a}{e}$.
- Parametric coordinates $P(a\sec\theta, b\tan\theta)$ and the auxiliary circle $x^2 + y^2 = a^2$.
- Equations of a tangent ($y = mx \pm \sqrt{a^2m^2 - b^2}$ and $\frac{xx_1}{a^2} - \frac{yy_1}{b^2} = 1$) and a normal ($\frac{a^2x}{x_1} + \frac{b^2y}{y_1} = a^2e^2$).
- Director circle $x^2 + y^2 = a^2 - b^2$ and asymptotes $\frac{x}{a} \pm \frac{y}{b} = 0$.

---

## 1. Feet of Perpendiculars from Foci onto Any Tangent

### Intuition and Statement

Take any tangent to the standard hyperbola $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$, and drop perpendiculars from both foci $S(ae, 0)$ and $S'(-ae, 0)$ onto that tangent, meeting it at $P$ and $Q$ respectively. Two remarkable things happen simultaneously:
1. Both feet of perpendiculars $P$ and $Q$ **lie on the auxiliary circle** $x^2 + y^2 = a^2$.
2. The **product of the perpendicular distances** from the foci onto any tangent equals the square of the semi-conjugate axis:

$$
(SP)(S'Q) = b^2
$$

### Step-by-Step Proof

Let any tangent to $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ (with slope $m$, where $a^2m^2 > b^2$) be:

$$
y - mx = \pm\sqrt{a^2m^2 - b^2}
$$

The line through the focus $S(ae, 0)$ (or $S'(-ae, 0)$) perpendicular to this tangent has slope $-\frac{1}{m}$, so its equation is:

$$
y = -\frac{1}{m}(x \mp ae) \implies my + x = \pm ae
$$

To find the locus of the foot of the perpendicular, eliminate $m$ by squaring and adding the two equations:

$$
(y - mx)^2 + (my + x)^2 = (a^2m^2 - b^2) + a^2e^2
$$

Expanding the left-hand side:

$$
(1 + m^2)(x^2 + y^2) = a^2m^2 - b^2 + (a^2 + b^2) = a^2(1 + m^2)
$$

Since $1 + m^2 > 0$, dividing both sides by $1 + m^2$ gives:

$$
x^2 + y^2 = a^2
$$

Thus, both $P$ and $Q$ lie on the auxiliary circle $x^2 + y^2 = a^2$.

Next, compute the perpendicular distances $SP$ and $S'Q$ from $S(ae, 0)$ and $S'(-ae, 0)$ to the tangent $mx - y \pm \sqrt{a^2m^2 - b^2} = 0$:

$$
SP = \frac{\left|mae \pm \sqrt{a^2m^2 - b^2}\right|}{\sqrt{m^2 + 1}}, \qquad S'Q = \frac{\left|-mae \pm \sqrt{a^2m^2 - b^2}\right|}{\sqrt{m^2 + 1}}
$$

Multiplying them together (using $|u + v||u - v| = |u^2 - v^2|$):

$$
(SP)(S'Q) = \frac{\left|a^2m^2e^2 - (a^2m^2 - b^2)\right|}{m^2 + 1} = \frac{\left|a^2m^2(e^2 - 1) + b^2\right|}{m^2 + 1}
$$

Since $a^2(e^2 - 1) = b^2$, this simplifies to:

$$
(SP)(S'Q) = \frac{b^2m^2 + b^2}{m^2 + 1} = b^2
$$

**Domain / Edge-Case Check:** This holds for every real tangent, including vertical tangents at the vertices $(\pm a, 0)$, where $P$ and $Q$ are the vertices themselves (which lie on $x^2 + y^2 = a^2$), and $(SP)(S'Q) = (ae - a)(ae + a) = a^2(e^2 - 1) = b^2$.

### Example 1: Finding the Hyperbola and Director Circle from Foci and a Tangent

Find the equation of the hyperbola having foci $S(2, 1)$ and $S'(10, 1)$ and a straight line $x + y - 9 = 0$ as its tangent. Also, find the equation of its director circle.

**Idea / Strategy:** Because the foci have the same $y$-coordinate, the transverse axis is horizontal and the centre is their midpoint. Use the distance between foci to get $ae$, and use $(SP)(S'Q) = b^2$ with the given tangent to find $b^2$ directly.

1. **Find the orientation and centre:**
   The foci are $S(2, 1)$ and $S'(10, 1)$, so the transverse axis is horizontal along $y = 1$. The centre is the midpoint of $SS'$:

   

$$
C = \left(\frac{2 + 10}{2}, \frac{1 + 1}{2}\right) = (6, 1)
$$

   Thus, the equation of the hyperbola has the shifted standard form:

   

$$
\frac{(x - 6)^2}{a^2} - \frac{(y - 1)^2}{b^2} = 1
$$

2. **Find $b^2$ using the perpendicular-product property:**
   The product of perpendicular distances from the foci $S(2, 1)$ and $S'(10, 1)$ onto the tangent $x + y - 9 = 0$ equals $b^2$:

   

$$
b^2 = \frac{|2 + 1 - 9|}{\sqrt{1^2 + 1^2}} \times \frac{|10 + 1 - 9|}{\sqrt{1^2 + 1^2}} = \left(\frac{6}{\sqrt{2}}\right)\left(\frac{2}{\sqrt{2}}\right) = \frac{12}{2} = 6
$$

3. **Find $a^2$:**
   The distance between the foci is $2ae = 10 - 2 = 8$, so $ae = 4$. Using $a^2 + b^2 = a^2e^2$:

   

$$
a^2 + 6 = 4^2 = 16 \implies a^2 = 10
$$

4. **Write the hyperbola and director circle:**
   The equation of the hyperbola is:

   

$$
\frac{(x - 6)^2}{10} - \frac{(y - 1)^2}{6} = 1
$$

   Since $a^2 > b^2$, the director circle exists and is given by $(x - 6)^2 + (y - 1)^2 = a^2 - b^2$:

   

$$
(x - 6)^2 + (y - 1)^2 = 10 - 6 = 4
$$

---

## 2. Directrix Properties of Tangents and Chords of Contact

### Intuition and Statements

The directrix $x = \frac{a}{e}$ and its corresponding focus $S(ae, 0)$ share two dual right-angle and collinearity properties:
1. **Right-Angle Property:** The segment of any tangent intercepted between the point of contact $P$ and the point $T$ where it meets a directrix subtends a **right angle ($90^\circ$) at the corresponding focus** ($\angle PST = 90^\circ$).
2. **Chord of Contact Property:** The **chord of contact** of tangents drawn from any point $R$ on a directrix always **passes through the corresponding focus**.

### Step-by-Step Proof

Let $P(x_1, y_1)$ be a point on $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$, where $y_1 \neq 0$. The tangent at $P$ is:

$$
\frac{xx_1}{a^2} - \frac{yy_1}{b^2} = 1
$$

1. **Right-angle property:** Let this tangent meet the directrix $x = \frac{a}{e}$ at $T\left(\frac{a}{e}, y_T\right)$. Substituting $x = \frac{a}{e}$ into the tangent equation:

   

$$
\frac{x_1}{ae} - \frac{y_T y_1}{b^2} = 1 \implies y_T = \frac{b^2}{y_1}\left(\frac{x_1}{ae} - 1\right) = \frac{b^2(x_1 - ae)}{ae y_1}
$$

   Now compute the slopes of $SP$ and $ST$, where $S(ae, 0)$:

   

$$
m_{SP} = \frac{y_1}{x_1 - ae}, \qquad m_{ST} = \frac{y_T - 0}{\frac{a}{e} - ae} = \frac{\frac{b^2(x_1 - ae)}{ae y_1}}{\frac{a(1 - e^2)}{e}}
$$

   Since $a^2(1 - e^2) = -b^2$, we have $\frac{a(1 - e^2)}{e} = -\frac{b^2}{ae}$, so:

   

$$
m_{ST} = -\frac{x_1 - ae}{y_1}
$$

   Therefore, $m_{SP} \cdot m_{ST} = \left(\frac{y_1}{x_1 - ae}\right)\left(-\frac{x_1 - ae}{y_1}\right) = -1$, proving $\angle PST = 90^\circ$.

2. **Chord of contact property:** Let $R\left(\frac{a}{e}, k\right)$ be any point on the directrix $x = \frac{a}{e}$. The chord of contact from $R$ is $T = 0$:

   

$$
\frac{x\left(\frac{a}{e}\right)}{a^2} - \frac{yk}{b^2} = 1 \implies \frac{x}{ae} - \frac{yk}{b^2} = 1
$$

   Substituting the focus $S(ae, 0)$ gives $\frac{ae}{ae} - 0 = 1$, which is identically true for every $k \in \mathbb{R}$.

**Domain / Edge-Case Check:** If $P$ is a vertex $(\pm a, 0)$, the tangent is parallel to the directrix and does not intersect it. For $R\left(\frac{a}{e}, 0\right)$ on the directrix, the chord of contact is $x = ae$, which is the latus rectum through $S(ae, 0)$.

### Example 2: Applying the Chord of Contact and Directrix Right-Angle Properties

A tangent to the hyperbola $\frac{x^2}{16} - \frac{y^2}{9} = 1$ at $P\left(5, \frac{9}{4}\right)$ meets the right directrix at $T$. Find the coordinates of $T$ and verify that $PT$ subtends a right angle at the corresponding focus $S$.

**Idea / Strategy:** Find the focus $S$ and right directrix $x = \frac{a}{e}$, write the tangent at $P$, locate $T$, and check the dot product $\overrightarrow{SP} \cdot \overrightarrow{ST} = 0$.

1. **Find $e$, focus $S$, and directrix:**
   Here $a^2 = 16$ and $b^2 = 9$, so $a = 4$, $b = 3$, and:

   

$$
e = \sqrt{1 + \frac{9}{16}} = \frac{5}{4}
$$

   The right focus is $S(ae, 0) = (5, 0)$, and the right directrix is $x = \frac{a}{e} = \frac{16}{5}$.

2. **Find the tangent at $P\left(5, \frac{9}{4}\right)$ and its intersection $T$:**
   Using $\frac{xx_1}{a^2} - \frac{yy_1}{b^2} = 1$:

   

$$
\frac{5x}{16} - \frac{(9/4)y}{9} = 1 \implies \frac{5x}{16} - \frac{y}{4} = 1
$$

   Substitute $x = \frac{16}{5}$ to find $T$:

   

$$
\frac{5}{16}\left(\frac{16}{5}\right) - \frac{y}{4} = 1 \implies 1 - \frac{y}{4} = 1 \implies y = 0
$$

   So $T = \left(\frac{16}{5}, 0\right)$.

3. **Verify $\angle PST = 90^\circ$:**
   Notice $S(5, 0)$ and $P\left(5, \frac{9}{4}\right)$ share the same $x$-coordinate, so $SP$ is vertical, while $S(5, 0)$ and $T\left(\frac{16}{5}, 0\right)$ both lie on the $x$-axis, so $ST$ is horizontal. Hence $\overrightarrow{SP} \perp \overrightarrow{ST}$ and $\angle PST = 90^\circ$.

---

## 3. Angle Bisector Property of Tangent and Normal

### Intuition and Formula

At any point $P$ on the hyperbola $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$, draw the two focal radii $SP$ and $S'P$.
- The **tangent** at $P$ bisects the **internal angle** $\angle S'PS$.
- The **normal** at $P$ bisects the **external angle** between $SP$ and $S'P$ (because the normal is perpendicular to the tangent).

If the tangent at $P$ meets the transverse axis at $Q$ and the normal at $P$ meets the transverse axis at $R$, then by the internal and external angle bisector theorems in $\triangle S'PS$:

$$
\frac{PS'}{PS} = \frac{S'Q}{SQ} = \frac{S'R}{SR}
$$

### Step-by-Step Proof

Let $P(x_1, y_1)$ be on the right branch ($x_1 \ge a$), so $PS = ex_1 - a$ and $PS' = ex_1 + a$.

The normal at $P(x_1, y_1)$ is:

$$
\frac{a^2x}{x_1} + \frac{b^2y}{y_1} = a^2e^2
$$

Setting $y = 0$, the normal meets the transverse axis at $R(x_R, 0)$ where:

$$
x_R = \frac{a^2e^2 x_1}{a^2} = e^2 x_1
$$

Now compute the ratio $\frac{S'R}{SR}$, noting $S'(-ae, 0)$ and $S(ae, 0)$:

$$
S'R = e^2 x_1 - (-ae) = e(ex_1 + a), \qquad SR = e^2 x_1 - ae = e(ex_1 - a)
$$

Therefore:

$$
\frac{S'R}{SR} = \frac{e(ex_1 + a)}{e(ex_1 - a)} = \frac{ex_1 + a}{ex_1 - a} = \frac{PS'}{PS}
$$

By the converse of the external angle bisector theorem in $\triangle S'PS$, $PR$ bisects the external angle at $P$. Since the tangent $PQ$ is perpendicular to the normal $PR$, $PQ$ must bisect the internal angle $\angle S'PS$, which immediately gives $\frac{S'Q}{SQ} = \frac{PS'}{PS}$.

### Example 3: Ratio $SN / SP$ for a Normal on a Rectangular Hyperbola

Normal to a rectangular hyperbola at $P$ meets the transverse axis at $N$. If foci of the hyperbola are $S$ and $S'$, then find the value of $\frac{SN}{SP}$.

**Idea / Strategy:** Use the fact that the normal $PN$ is the external angle bisector of the focal radii $SP$ and $S'P$, then apply the theorem on equal ratios to express $\frac{SN}{SP}$ in terms of $SS'$ and $|SP - S'P|$.

1. **Apply the external angle bisector theorem:**
   Since $PN$ is the external angle bisector of $\angle S'PS$:

   

$$
\frac{SP}{S'P} = \frac{SN}{S'N} \implies \frac{SN}{SP} = \frac{S'N}{S'P}
$$

2. **Use the theorem on equal ratios (componendo/dividendo):**
   Subtracting numerators and denominators of the equal ratios $\frac{SN}{SP} = \frac{S'N}{S'P}$:

   

$$
\frac{SN}{SP} = \frac{SN - S'N}{SP - S'P}
$$

   Taking magnitudes (since $N$ lies outside the segment $S'S$ on the transverse axis, $|SN - S'N| = SS' = 2ae$, and by the focal property $|SP - S'P| = 2a$):

   

$$
\frac{SN}{SP} = \frac{SS'}{|SP - S'P|} = \frac{2ae}{2a} = e
$$

3. **Substitute the eccentricity of a rectangular hyperbola:**
   For any rectangular hyperbola, $b = a$, so $e = \sqrt{1 + \frac{a^2}{a^2}} = \sqrt{2}$. Hence:

   

$$
\frac{SN}{SP} = \sqrt{2}
$$

---

## 4. Reflection Property and Image of Focus in a Tangent

### Intuition and Statements

1. **Reflection Property:** An incoming light ray aimed towards one focus ($S$) is reflected from the outer (convex) surface of the hyperbola **towards (along the line away from) the other focus ($S'$)** and equivalently, a ray emanating from one focus and striking the inner (concave) surface reflects as if it came from the other focus.
   Why? Because the tangent at $P$ bisects the internal angle $\angle S'PS$ (and the normal bisects the external angle), so the angle of incidence equals the angle of reflection.
2. **Image of a Focus in a Tangent:** The reflection (mirror image) $S''$ of one focus $S$ in any tangent to the hyperbola **lies on the line joining the other focus $S'$ and the point of contact $P$**.
   Why? Because the tangent bisects $\angle S'PS$, reflecting the ray $SP$ along the extension of $S'P$, so the image $S''$ of $S$ across the tangent must lie on the line $S'P$! (Moreover, $S'S'' = |S'P - PS| = 2a$ when $P$ is on the branch closer to $S$, wait: since $PS'' = PS$, $S'S'' = S'P - PS'' = 2a$ if $S''$ is between $S'$ and $P$, or $S'P + PS = 2a$? No, $S'P - PS = 2a$ so $S'S'' = S'P - PS = 2a$ wait: $S''$ lies on the line $S'P$, at distance $2a$ from $S'$!)

### Example 4: Finding the Equation of a Reflected Ray

A ray emanating from the point $(5, 0)$ is incident on the hyperbola $9x^2 - 16y^2 = 144$ at the point $P(8, 3\sqrt{3})$. Find the equation of the reflected ray after first reflection.

**Idea / Strategy:** Put the hyperbola in standard form to check if $(5, 0)$ is a focus. If it is, the reflected ray must lie along the line joining the other focus and the point of incidence $P$.

1. **Convert to standard form and find foci:**
   Divide $9x^2 - 16y^2 = 144$ by $144$:

   

$$
\frac{x^2}{16} - \frac{y^2}{9} = 1
$$

   Here $a = 4$ and $b = 3$, so $ae = \sqrt{a^2 + b^2} = \sqrt{16 + 9} = 5$. The foci are $F_1(5, 0)$ and $F_2(-5, 0)$.

   Check that $P(8, 3\sqrt{3})$ lies on the hyperbola:

   

$$
\frac{8^2}{16} - \frac{(3\sqrt{3})^2}{9} = \frac{64}{16} - \frac{27}{9} = 4 - 3 = 1
$$

2. **Apply the reflection property:**
   The incident ray starts at $F_1(5, 0)$ and strikes the hyperbola at $P(8, 3\sqrt{3})$. By the reflection property, the reflected ray travels along the line passing through the other focus $F_2(-5, 0)$ and $P(8, 3\sqrt{3})$ (moving away from $F_2$).

3. **Find the equation of the line through $F_2(-5, 0)$ and $P(8, 3\sqrt{3})$:**

   

$$
y - 0 = \frac{3\sqrt{3} - 0}{8 - (-5)}(x - (-5)) \implies y = \frac{3\sqrt{3}}{13}(x + 5)
$$

   Multiplying by $13$ and rearranging:

   

$$
3\sqrt{3}x - 13y + 15\sqrt{3} = 0
$$

---

## 5. Orthogonal Intersection of Confocal Ellipse and Hyperbola

![Family of confocal ellipses and hyperbolas intersecting orthogonally](assets/confocal-conics.webp)
*Figure: Confocal ellipses and hyperbolas sharing the same foci always intersect at right angles.*

### Intuition and Theorem

Two conics are **confocal** if they share the exact same foci.
- **Theorem:** If an ellipse and a hyperbola are confocal, then they **intersect orthogonally** (their tangents at every point of intersection are perpendicular, i.e., $m_1 m_2 = -1$).
- **Converse:** If a standard ellipse and a standard hyperbola (with aligned axes) intersect orthogonally, then they **must be confocal**.

### Step-by-Step Proof

Let an ellipse $\frac{x^2}{A^2} + \frac{y^2}{B^2} = 1$ ($A > B$) and a hyperbola $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ be confocal, so their focal distances match:

$$
A^2 - B^2 = a^2 + b^2
$$

Let $P(x_1, y_1)$ be a point of intersection. Since $P$ lies on both curves:

$$
\frac{x_1^2}{A^2} + \frac{y_1^2}{B^2} = 1 \quad \text{and} \quad \frac{x_1^2}{a^2} - \frac{y_1^2}{b^2} = 1
$$

Subtracting the two equations:

$$
x_1^2\left(\frac{1}{A^2} - \frac{1}{a^2}\right) + y_1^2\left(\frac{1}{B^2} + \frac{1}{b^2}\right) = 0 \implies x_1^2\left(\frac{a^2 - A^2}{A^2 a^2}\right) + y_1^2\left(\frac{B^2 + b^2}{B^2 b^2}\right) = 0
$$

From $A^2 - B^2 = a^2 + b^2$, we have $a^2 - A^2 = -(B^2 + b^2)$. Substituting this in and dividing by $B^2 + b^2 > 0$:

$$
-\frac{x_1^2}{A^2 a^2} + \frac{y_1^2}{B^2 b^2} = 0 \implies \frac{x_1^2}{A^2 a^2} = \frac{y_1^2}{B^2 b^2}
$$

Now, the slopes of the tangents at $P(x_1, y_1)$ to the ellipse and hyperbola are:

$$
m_1 = -\frac{B^2 x_1}{A^2 y_1}, \qquad m_2 = \frac{b^2 x_1}{a^2 y_1}
$$

Their product is:

$$
m_1 m_2 = -\left(\frac{B^2 b^2}{A^2 a^2}\right)\left(\frac{x_1^2}{y_1^2}\right) = -\left(\frac{B^2 b^2}{A^2 a^2}\right)\left(\frac{A^2 a^2}{B^2 b^2}\right) = -1
$$

Thus, they intersect orthogonally. (Reversing the steps proves the converse!)

### Example 5: Finding $b^2$ for Orthogonal Intersection

If the ellipse $\frac{x^2}{25} + \frac{y^2}{b^2} = 1$ and the hyperbola $\frac{x^2}{7} - \frac{y^2}{9} = 1$ intersect orthogonally, find the value of $b^2$.

**Idea / Strategy:** Orthogonal intersection of a standard ellipse and hyperbola implies they are confocal. Equate $(ae)^2$ for both conics.

1. **Equate the squared semi-focal distances:**
   For the hyperbola $\frac{x^2}{7} - \frac{y^2}{9} = 1$, the foci are on the $x$-axis with $c^2 = 7 + 9 = 16$.
   For the ellipse $\frac{x^2}{25} + \frac{y^2}{b^2} = 1$ to be confocal with this hyperbola, its major axis must also lie along the $x$-axis ($25 > b^2$), giving $c^2 = 25 - b^2$.

2. **Solve for $b^2$:**

   

$$
25 - b^2 = 7 + 9 = 16 \implies b^2 = 9
$$

   Check domain: $b^2 = 9 < 25$, which confirms the major axis is indeed along the $x$-axis.

---

## 6. Highlights on Asymptotes

The asymptotes of $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ are $y = \pm \frac{b}{a}x$. Three high-yield geometric properties follow directly from these lines.

![Hyperbola showing foci, directrices, centre, and dashed asymptotes](assets/hyperbola-asymptotes.webp)
*Figure: A hyperbola with its centre, foci, directrices, and asymptotes.*

### 6.1 Angle Between Asymptotes and Eccentricity

If the angle between the two asymptotes is $2\theta$ (with $\theta$ being the acute angle each asymptote makes with the transverse axis), then $\tan\theta = \frac{b}{a}$. Therefore:

$$
e = \sqrt{1 + \frac{b^2}{a^2}} = \sqrt{1 + \tan^2\theta} = \sec\theta
$$

### Example 6: Angle Between Asymptotes from Eccentricity

If the eccentricity of a hyperbola is $\frac{2}{\sqrt{3}}$, find the acute angle between its asymptotes.

**Idea / Strategy:** Use $e = \sec\theta$ where $2\theta$ is the angle between the asymptotes.

1. **Find $\theta$:**

   

$$
e = \sec\theta \implies \frac{2}{\sqrt{3}} = \sec\theta \implies \cos\theta = \frac{\sqrt{3}}{2} \implies \theta = \frac{\pi}{6}
$$

2. **Find the angle between the asymptotes:**

   

$$
2\theta = 2 \cdot \frac{\pi}{6} = \frac{\pi}{3}
$$

   Since $\frac{\pi}{3} < \frac{\pi}{2}$, the acute angle between the asymptotes is $\frac{\pi}{3}$ (or $60^\circ$).

---

### 6.2 Bisection of Tangent Intercept Between Asymptotes

**Property:** The segment $AB$ of any tangent intercepted between the two asymptotes is **bisected at the point of contact $P$**.

**Proof:** Let $P(a\sec\theta, b\tan\theta)$ be the point of contact. The tangent at $P$ is $\frac{x}{a}\sec\theta - \frac{y}{b}\tan\theta = 1$.
- Intersecting with $y = \frac{b}{a}x$ gives $\frac{x}{a}(\sec\theta - \tan\theta) = 1 \implies A = \bigl(a(\sec\theta + \tan\theta),\, b(\sec\theta + \tan\theta)\bigr)$.
- Intersecting with $y = -\frac{b}{a}x$ gives $\frac{x}{a}(\sec\theta + \tan\theta) = 1 \implies B = \bigl(a(\sec\theta - \tan\theta),\, -b(\sec\theta - \tan\theta)\bigr)$.

The midpoint of $AB$ is:

$$
\left(\frac{a(\sec\theta + \tan\theta) + a(\sec\theta - \tan\theta)}{2},\, \frac{b(\sec\theta + \tan\theta) - b(\sec\theta - \tan\theta)}{2}\right) = (a\sec\theta, b\tan\theta) = P
$$

### Example 7: Finding the Median of $\triangle OAB$

A tangent at $P\left(\frac{\pi}{6}\right)$ to $\frac{x^2}{3} - \frac{y^2}{27} = 1$ intersects its asymptotes at $A$ and $B$. If $O$ is the centre of the hyperbola, find the equation of the median in $\triangle OAB$ through vertex $O$.

**Idea / Strategy:** Since any tangent segment intercepted between the asymptotes is bisected at the point of contact, $P$ is the midpoint of $AB$. Therefore, the median through $O$ is simply the line $OP$.

1. **Find the coordinates of $P$:**
   Here $a = \sqrt{3}$ and $b = \sqrt{27} = 3\sqrt{3}$. At $\theta = \frac{\pi}{6}$:

   $$P\left(\frac{\pi}{6}\right) = \left(\sqrt{3}\sec\frac{\pi}{6},\, 3\sqrt{3}\tan\frac{\pi}{6}\right) = \left(\sqrt{3} \cdot \frac{2}{\sqrt{3}},\, 3\sqrt{3} \cdot \frac{1}{\sqrt{3}}\right) = (2, 3)$$

2. **Write the equation of the median $OP$:**
   Since $P(2, 3)$ is the midpoint of $AB$, the median from $O(0, 0)$ to $AB$ is the line joining $(0, 0)$ and $(2, 3)$:

   $$y = \frac{3}{2}x \implies 3x - 2y = 0$$

---

### 6.3 Constant Area of Triangle Formed by Tangent and Asymptotes

**Property:** The area of $\triangle OAB$ formed by any tangent to $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ and its asymptotes is constant and equals the product of the semi-transverse and semi-conjugate axes:

$$\text{Area}(\triangle OAB) = ab$$

**Proof:** Using $A\bigl(a(\sec\theta + \tan\theta),\, b(\sec\theta + \tan\theta)\bigr)$ and $B\bigl(a(\sec\theta - \tan\theta),\, -b(\sec\theta - \tan\theta)\bigr)$ from above, with $O(0, 0)$:

$$\text{Area}(\triangle OAB) = \frac{1}{2}|x_A y_B - x_B y_A| = \frac{1}{2}\left|-ab(\sec^2\theta - \tan^2\theta) - ab(\sec^2\theta - \tan^2\theta)\right|$$

Since $\sec^2\theta - \tan^2\theta = 1$:

$$\text{Area}(\triangle OAB) = \frac{1}{2}|-ab - ab| = ab$$

---

## Quick Formula Summary

| Concept | Formula / Property | Condition / Domain |
| :--- | :--- | :--- |
| Feet of perpendiculars from foci on tangent | Lie on $x^2 + y^2 = a^2$; $(SP)(S'Q) = b^2$ | Standard hyperbola $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ |
| Tangent segment to directrix | Subtends $90^\circ$ at corresponding focus | Tangent not parallel to directrix |
| Chord of contact from directrix | Passes through corresponding focus | Point lies on $x = \pm \frac{a}{e}$ |
| Angle bisectors at $P$ | Tangent bisects internal $\angle S'PS$; normal bisects external; $\frac{PS'}{PS} = \frac{S'Q}{SQ} = \frac{S'R}{SR}$ | Any point $P$ on hyperbola |
| Reflection property | Ray toward $S$ reflects along line from $S'$ | Outer/inner surface reflection |
| Image of focus in tangent | Image of $S$ lies on line $S'P$ | $P$ is point of contact |
| Orthogonal ellipse & hyperbola | Orthogonal $\iff$ confocal ($A^2 - B^2 = a^2 + b^2$) | Aligned principal axes |
| Asymptote angle & eccentricity | $e = \sec\theta$ (angle between asymptotes $= 2\theta$) | $\tan\theta = \frac{b}{a}$ |
| Tangent intercept on asymptotes | Bisected at $P$; $\text{Area}(\triangle OAB) = ab$ | Any tangent not an asymptote |

---

## Common Mistakes and JEE Traps

- **Mistake 1: Using $a^2 - b^2$ instead of $a^2 + b^2$ for the hyperbola's focal distance.**
  - *Wrong:* In Example 5, writing $c^2 = 7 - 9$ for $\frac{x^2}{7} - \frac{y^2}{9} = 1$.
  - *Right:* For an ellipse $\frac{x^2}{A^2} + \frac{y^2}{B^2} = 1$ ($A > B$), $c^2 = A^2 - B^2$; for a hyperbola $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$, $c^2 = a^2 + b^2$.

- **Mistake 2: Confusing internal vs. external angle bisectors at $P$.**
  - *Wrong:* Assuming the *normal* bisects the internal angle $\angle S'PS$ (that is true for an ellipse, not a hyperbola!).
  - *Right:* On a hyperbola, the **tangent** bisects the internal angle $\angle S'PS$, and the **normal** bisects the external angle.

- **Mistake 3: Forgetting $2\theta$ vs. $\theta$ in $e = \sec\theta$.**
  - *Wrong:* Setting $e = \sec(2\theta)$ when $2\theta$ is the angle between the asymptotes.
  - *Right:* $\theta$ is the half-angle (angle between one asymptote and the transverse axis), so $e = \sec\theta$ gives half the angle between the asymptotes.

---

## Quick Check (Try It Yourself)

1. A tangent to $\frac{x^2}{16} - \frac{y^2}{9} = 1$ is at perpendicular distances $p_1$ and $p_2$ from its two foci. What is the value of $p_1 p_2$?

<details>
<summary>Show Answer & Explanation</summary>

By the perpendicular-product property, the product of perpendicular distances from the two foci onto any tangent is $b^2$. Here $b^2 = 9$, so $p_1 p_2 = 9$.

</details>

2. Find the area of the triangle formed by any tangent to the hyperbola $\frac{x^2}{12} - \frac{y^2}{3} = 1$ and its asymptotes.

<details>
<summary>Show Answer & Explanation</summary>

The area of the triangle formed by any tangent and the asymptotes is constant and equal to $ab$. Here $a = \sqrt{12} = 2\sqrt{3}$ and $b = \sqrt{3}$, so:

$$\text{Area} = ab = (2\sqrt{3})(\sqrt{3}) = 6$$

</details>

3. If the acute angle between the asymptotes of a hyperbola is $90^\circ$, what is its eccentricity?

<details>
<summary>Show Answer & Explanation</summary>

Here $2\theta = 90^\circ$, so $\theta = 45^\circ$. Using $e = \sec\theta$:

$$e = \sec 45^\circ = \sqrt{2}$$

This is a rectangular hyperbola.

</details>

