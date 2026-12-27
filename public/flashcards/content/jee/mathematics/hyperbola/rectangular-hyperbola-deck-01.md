---
deckId: "jee-mathematics-hyperbola-rectangular-hyperbola-deck-01"
lessonId: "jee-mathematics-hyperbola-rectangular-hyperbola"
title: "Rectangular Hyperbola Definitions Parameters and Axis Rotation"
subject: "Mathematics"
chapter: "Hyperbola"
description: "Core definitions, eccentricity, axis rotation, structural parameters, and coordinate transformations for rectangular and equilateral hyperbolas."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [rectangular-hyperbola, equilateral-hyperbola, eccentricity, asymptotes]
- **Source:** lesson

**Front:**
What defines a rectangular hyperbola (or equilateral hyperbola) in terms of its axes and eccentricity?

**Hint:**
Compare the lengths of the transverse and conjugate axes, and recall the standard eccentricity formula.

**Solution:**
**Answer:** A hyperbola is a rectangular (equilateral) hyperbola if its transverse axis equals its conjugate axis ($b = a$). Substituting $b = a$ into $e = \sqrt{1 + \frac{b^2}{a^2}}$ yields $e = \sqrt{2}$, and its asymptotes become perpendicular ($90^\circ$ apart).

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [rectangular-hyperbola, rotation-of-axes, standard-form]
- **Source:** lesson

**Front:**
When the coordinate axes are rotated by $-45^\circ$ ($\theta = -\frac{\pi}{4}$) about the origin for the standard rectangular hyperbola $x^2 - y^2 = a^2$, what is the resulting equation?

**Hint:**
Substitute the coordinate transformation formulas for rotation by $-\frac{\pi}{4}$ into $x^2 - y^2 = a^2$.

**Solution:**
**Answer:** Setting $x = \frac{X + Y}{\sqrt{2}}$ and $y = \frac{-X + Y}{\sqrt{2}}$ in $x^2 - y^2 = a^2$ gives $2XY = a^2$. Substituting $c^2 = \frac{a^2}{2}$, the transformed equation is $xy = c^2$.

---

## Card 3
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [rectangular-hyperbola, conjugate-eccentricity, asymptotes]
- **Source:** lesson

**Front:**
Prove that the conjugate hyperbola of a rectangular hyperbola is also a rectangular hyperbola with the same eccentricity $e = \sqrt{2}$.

**Hint:**
Interchange the transverse and conjugate axes ($a$ and $b$) and check the resulting eccentricity $e_2$.

**Solution:**
**Answer:** 
1. For a rectangular hyperbola, $b = a$, giving $e_1 = \sqrt{2}$.
2. Its conjugate hyperbola swaps $a$ and $b$, so its semi-axes are $b$ and $a$.
3. Since $b = a$, the conjugate hyperbola also has $a' = b$ and $b' = a$, yielding $e_2 = \sqrt{1 + \frac{a^2}{b^2}} = \sqrt{1 + \frac{b^2}{a^2}} = \sqrt{2}$.

---

## Card 4
- **Type:** application
- **Difficulty:** medium
- **Tags:** [rectangular-hyperbola, coordinate-transformation, axis-rotation]
- **Source:** lesson

**Front:**
Find the transformed equation of the rectangular hyperbola $x^2 - y^2 = 32$ when the coordinate axes are rotated by $-\frac{\pi}{4}$ about the origin.

**Hint:**
Identify $a^2 = 32$ and use the relation $c^2 = \frac{a^2}{2}$ for the rotated form $xy = c^2$.

**Solution:**
**Answer:** 
1. Comparing $x^2 - y^2 = 32$ with $x^2 - y^2 = a^2$ gives $a^2 = 32$.
2. Under a rotation of $-\frac{\pi}{4}$, the new equation is $xy = \frac{a^2}{2}$.
3. Substituting $a^2 = 32$ gives $xy = 16$ (where $c = 4$).

---

## Card 5
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [rectangular-hyperbola, auxiliary-circle, director-circle]
- **Source:** lesson

**Front:**
What are the equations of the auxiliary circle and the director circle for the rotated rectangular hyperbola $xy = c^2$?

**Hint:**
Relate $a^2$ and $b^2$ of $x^2 - y^2 = a^2$ to $c$ using $a = \sqrt{2}c$, then write auxiliary and director circle equations.

**Solution:**
**Answer:** 
1. Auxiliary circle: $x^2 + y^2 = a^2 \implies x^2 + y^2 = 2c^2$ (since $a^2 = 2c^2$).
2. Director circle: $x^2 + y^2 = a^2 - b^2 = a^2 - a^2 = 0$, which represents a single point at the origin $(0, 0)$ (the intersection of the perpendicular asymptotes).

---

## Card 6
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [rectangular-hyperbola, vertices, common-mistakes]
- **Source:** lesson

**Front:**
Why is it incorrect to assume the vertices of $xy = c^2$ are $(\pm c, 0)$ or $(\pm\sqrt{2}c, 0)$, and what are the actual vertices?

**Hint:**
Remember that the transverse axis of $xy = c^2$ is the line $y = x$, not the $x$-axis.

**Solution:**
**Answer:** 
1. The transverse axis of $xy = c^2$ lies along the line $y = x$ (rotated by $45^\circ$), not the coordinate axes.
2. Substituting $y = x$ into $xy = c^2$ gives $x^2 = c^2 \implies x = \pm c$.
3. Thus, the actual vertices are $(\pm c, \pm c)$, not $(\pm c, 0)$.

---

## Card 7
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [rectangular-hyperbola, geometry, asymptotes, assets]
- **Source:** lesson
- **Asset:** assets/conjugate-hyperbolas.webp

**Front:**
According to the asset `assets/conjugate-hyperbolas.webp`, what shared geometric feature do a rectangular hyperbola and its conjugate possess?

**Hint:**
Examine the lines passing through the origin that bound both hyperbolic branches.

**Solution:**
**Answer:** As shown in `assets/conjugate-hyperbolas.webp`, both the rectangular hyperbola $x^2 - y^2 = a^2$ and its conjugate hyperbola $y^2 - x^2 = a^2$ share the exact same pair of mutually perpendicular asymptotes, $y = x$ and $y = -x$.

---

## Card 8
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [rectangular-hyperbola, eccentricity, asymptotes, quiz]
- **Source:** lesson

**Front:**
A hyperbola has equal transverse and conjugate axes. What is the angle between its asymptotes?

**Options:**
A) $30^\circ$
B) $60^\circ$
C) $90^\circ$
D) $120^\circ$

**Hint:**
Equating transverse and conjugate axes gives a rectangular hyperbola with $e = \sqrt{2} = \sec\theta$.

**Solution:**
**Answer:** C) $90^\circ$. For an equilateral/rectangular hyperbola, $b = a$, eccentricity $e = \sqrt{2}$, and the semi-vertical angle of the asymptotes $\theta = \sec^{-1}(\sqrt{2}) = 45^\circ$, making the total angle between asymptotes $2\theta = 90^\circ$.

---

## Card 9
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [rectangular-hyperbola, parameters, foci, directrices]
- **Source:** lesson

**Front:**
What are the coordinates of the foci and the equations of the directrices for the rectangular hyperbola $xy = c^2$ ($c > 0$)?

**Hint:**
The foci lie at distance $ae = 2c$ from the origin along the transverse axis $y = x$, and directrices are perpendicular to $y = x$ at distance $\frac{a}{e} = c$.

**Solution:**
**Answer:** 
1. Foci: $(\pm c\sqrt{2}, \pm c\sqrt{2})$ (at distance $2c$ along $y = x$).
2. Directrices: $x + y = \pm \sqrt{2}c$ (perpendicular to $y = x$ at distance $c$ from $(0, 0)$).

---

## Card 10
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [rectangular-hyperbola, negative-c, quadrants]
- **Source:** lesson

**Front:**
How do the geometric parameters of the rectangular hyperbola $xy = -c^2$ differ from $xy = c^2$?

**Hint:**
Check which quadrants the branches occupy and how the transverse axis orientation changes.

**Solution:**
**Answer:** 
1. For $xy = -c^2$, the branches lie in the 2nd and 4th quadrants.
2. The transverse axis is $y = -x$ (instead of $y = x$).
3. Vertices are $(\pm c, \mp c)$ and foci are $(\pm c\sqrt{2}, \mp c\sqrt{2})$, while directrices are $x - y = \pm \sqrt{2}c$.

---

## Card 11
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [rectangular-hyperbola, parameters, derivation, axes]
- **Source:** lesson

**Front:**
Derive the equations of the directrices $x + y = \pm \sqrt{2}c$ for the rectangular hyperbola $xy = c^2$.

**Hint:**
Use the directrix distance formula $\frac{a}{e}$ measured along the transverse axis $y = x$ from the centre $(0, 0)$.

**Solution:**
**Answer:** 
1. For $xy = c^2$, $a = \sqrt{2}c$ and $e = \sqrt{2}$. The distance from centre to each directrix is $\frac{a}{e} = \frac{\sqrt{2}c}{\sqrt{2}} = c$.
2. Directrices are perpendicular to the transverse axis $y = x$, so their equations are of the form $x + y = k$.
3. The distance from $(0, 0)$ to $x + y = k$ is $\frac{|k|}{\sqrt{1^2 + 1^2}} = \frac{|k|}{\sqrt{2}} = c \implies k = \pm \sqrt{2}c$, yielding $x + y = \pm \sqrt{2}c$.

---

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [rectangular-hyperbola, parameters, calculation]
- **Source:** lesson

**Front:**
Find the length of the latus rectum and the auxiliary circle equation for the rectangular hyperbola $xy = 32$.

**Hint:**
Identify $c^2 = 32$ (so $c = 4 \sqrt{2}$), then use formulas $2\sqrt{2}c$ and $x^2 + y^2 = 2c^2$.

**Solution:**
**Answer:** 
1. Here $c^2 = 32$, so $c = 4\sqrt{2}$.
2. Length of latus rectum $= 2\sqrt{2}c = 2\sqrt{2}(4\sqrt{2}) = 16$.
3. Auxiliary circle $= x^2 + y^2 = 2c^2 = 2(32) = 64$.

---

## Card 13
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [rectangular-hyperbola, parametric-coordinates, point-form]
- **Source:** lesson

**Front:**
What is the parametric representation of a point on the rectangular hyperbola $xy = c^2$, and why is $t \neq 0$?

**Hint:**
Check the product of Cartesian coordinates $x$ and $y$ and the asymptotes $x = 0, y = 0$.

**Solution:**
**Answer:** 
1. Parametric coordinates: $x = ct$, $y = \frac{c}{t}$ for $t \in \mathbb{R} - \{0\}$.
2. It satisfies $xy = (ct)\left(\frac{c}{t}\right) = c^2$.
3. $t \neq 0$ because the hyperbola never touches the coordinate axes (asymptotes $x = 0$ and $y = 0$).

---

## Card 14
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [rectangular-hyperbola, chord, parametric-form]
- **Source:** lesson

**Front:**
What is the equation of the chord joining two parametric points $P(t_1)$ and $Q(t_2)$ on the rectangular hyperbola $xy = c^2$?

**Hint:**
Compute the slope between $\left(ct_1, \frac{c}{t_1}\right)$ and $\left(ct_2, \frac{c}{t_2}\right)$ and use point-slope form.

**Solution:**
**Answer:** 
1. Slope $m = \frac{\frac{c}{t_2} - \frac{c}{t_1}}{ct_2 - ct_1} = -\frac{1}{t_1 t_2}$.
2. Using point-slope form at $P$: $y - \frac{c}{t_1} = -\frac{1}{t_1 t_2}(x - ct_1)$.
3. Simplifying yields $x + t_1 t_2 y = c(t_1 + t_2)$.

---

## Card 15
- **Type:** application
- **Difficulty:** medium
- **Tags:** [rectangular-hyperbola, chord, mid-point]
- **Source:** lesson

**Front:**
Find the equation of the chord of the hyperbola $xy = 36$ whose mid-point is $(3, 4)$.

**Hint:**
Use the $T = S_1$ formula for chords with a given mid-point $(h, k)$, which gives $kx + hy = 2hk$.

**Solution:**
**Answer:** 
1. Using $kx + hy = 2hk$ with $(h, k) = (3, 4)$ and $c^2 = 36$:
2. $4x + 3y = 2(3)(4) = 24$.
3. Thus, the chord equation is $4x + 3y = 24$.

---

## Card 16
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [rectangular-hyperbola, circle-intersection, vieta, parameters]
- **Source:** lesson

**Front:**
If a circle intersects the rectangular hyperbola $xy = c^2$ at four points $t_1, t_2, t_3, t_4$, prove that $t_1 t_2 t_3 t_4 = 1$.

**Hint:**
Substitute $x = ct$ and $y = \frac{c}{t}$ into the general circle equation, clear denominators to get a quartic in $t$, and apply Vieta's formulas.

**Solution:**
**Answer:** 
1. Substituting $x = ct, y = \frac{c}{t}$ into $x^2 + y^2 + 2gx + 2fy + k = 0$ gives $c^2 t^2 + \frac{c^2}{t^2} + 2gct + \frac{2fc}{t} + k = 0$.
2. Multiplying by $t^2$ yields the quartic $c^2 t^4 + 2gct^3 + kt^2 + 2fct + c^2 = 0$.
3. By Vieta's formulas, the product of roots $t_1 t_2 t_3 t_4 = \frac{c^2}{c^2} = 1$.

---

## Card 17
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [rectangular-hyperbola, concyclic, conormal, products]
- **Source:** lesson

**Front:**
Compare the product of parameters for four concyclic points on $xy = c^2$ versus four co-normal points on $xy = c^2$.

**Hint:**
Recall the quartic equations obtained from circle intersection ($t_1 t_2 t_3 t_4 = 1$) versus normal concurrency ($xt^3 - yt = c(t^4 - 1)$).

**Solution:**
**Answer:** 
1. **Concyclic points (Circle intersection):** $t_1 t_2 t_3 t_4 = 1$ (derived from the quartic $c^2 t^4 + \dots + c^2 = 0$).
2. **Co-normal points (Concurrent normals from $(h, k)$):** $t_1 t_2 t_3 t_4 = -1$ (derived from the normal quartic $ct^4 - ht^3 + kt - c = 0$).

---

## Card 18
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [rectangular-hyperbola, slope, tangents, normals]
- **Source:** lesson

**Front:**
What is a common misconception regarding the slopes of tangents and normals to the rectangular hyperbola $xy = c^2$, and what are the correct facts?

**Hint:**
Differentiate $xy = c^2$ to find $\frac{dy}{dx}$ in terms of parametric $t$ or coordinates $(x, y)$.

**Solution:**
**Answer:** 
1. **Misconception:** Assuming tangents can have positive slopes or normals can have negative slopes.
2. **Fact:** For $xy = c^2$, tangent slope is $m_T = -\frac{1}{t^2} < 0$ (always negative), while normal slope is $m_N = t^2 > 0$ (always positive).

---

## Card 19
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [rectangular-hyperbola, properties, axes, assets]
- **Source:** lesson
- **Asset:** assets/hyperbola-asymptotes.webp

**Front:**
According to `assets/hyperbola-asymptotes.webp`, what is the relationship between the centre $C$, the foci $F_1, F_2$, and the directrices of a rectangular hyperbola?

**Hint:**
Check the geometric symmetry of foci and directrices relative to the centre $C$.

**Solution:**
**Answer:** As illustrated in `assets/hyperbola-asymptotes.webp`, the centre $C$ is the midpoint of the segment joining the two foci $F_1$ and $F_2$, and the directrices lie symmetrically on opposite sides of $C$ perpendicular to the transverse axis at distance $\frac{a}{e}$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [rectangular-hyperbola, chord, mid-point, quiz]
- **Source:** lesson

**Front:**
What is the equation of the chord of the rectangular hyperbola $xy = 16$ that is bisected at the point $(5, 6)$?

**Options:**
A) $5x + 6y = 60$
B) $6x + 5y = 30$
C) $6x + 5y = 60$
D) $3x + 2y = 32$

**Hint:**
Apply $kx + hy = 2hk$ with $(h, k) = (5, 6)$.

**Solution:**
**Answer:** C) $6x + 5y = 60$. Using the mid-point chord formula $kx + hy = 2hk$ for $xy = c^2$, we substitute $h = 5, k = 6$ to get $6x + 5y = 2(5)(6) = 60$.
