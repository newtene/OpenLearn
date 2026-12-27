---
deckId: "jee-mathematics-circle-power-of-point-and-chords-deck-01"
lessonId: "jee-mathematics-circle-power-of-point-and-chords"
title: "Power of a Point and Secant-Chord Theorems"
subject: "Mathematics"
chapter: "Circle"
description: "Covers the definition of power of a point, position of points relative to circles, and internal/external secant-chord theorems with step-by-step proofs."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [power-of-point, circle, geometry]
- **Source:** lesson notes (Power of a Point section)
- **Asset:** assets/power-of-point.webp

**Front:**
What is the geometric and algebraic definition of the **power of a point** $P(x_1, y_1)$ with respect to a circle $S \equiv x^2 + y^2 + 2gx + 2fy + c = 0$?

**Hint:**
Think about what happens when you substitute the coordinates of $P$ into the left-hand side of the circle equation, and how it relates to the distance from the centre minus the radius squared.

**Solution:**
**Answer:**
1. Algebraically, the power of point $P$ is $S_1 = x_1^2 + y_1^2 + 2gx_1 + 2fy_1 + c$.
2. Geometrically, it equals $CP^2 - R^2$, where $C$ is the centre and $R$ is the radius.
3. For any secant line through $P$ intersecting the circle at $A$ and $B$, the product of signed lengths $PA \cdot PB$ is constant and equals $S_1$.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [power-of-point, position, circle]
- **Source:** lesson notes (Power of a Point section)

**Front:**
How does the sign of $S_1$ (the power of a point) determine the relative position of a point $P(x_1, y_1)$ with respect to a circle $S = 0$?

**Hint:**
Compare the distance from $P$ to the circle's centre ($CP$) with the circle's radius ($R$).

**Solution:**
**Answer:**
1. If $S_1 > 0$, then $CP > R$, so $P$ lies **outside** the circle.
2. If $S_1 = 0$, then $CP = R$, so $P$ lies **on** the circle.
3. If $S_1 < 0$, then $CP < R$, so $P$ lies **inside** the circle.

---

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [secant-theorem, tangent, power-of-point]
- **Source:** lesson notes (Internal and External Secant-Chord Theorem)
- **Asset:** assets/power-of-point.webp

**Front:**
State the relationship between a tangent segment $PT$ and two secant segments $PAB$ and $PCD$ drawn from an external point $P$ to a circle.

**Hint:**
Relate all products of secant segments and the tangent segment square to the power of point $S_1$.

**Solution:**
**Answer:**
1. For any secant $PAB$ from an external point $P$, $PA \cdot PB = PT^2 = S_1$.
2. If two secants $PAB$ and $PCD$ are drawn from $P$, then $PA \cdot PB = PC \cdot PD$.
3. Thus, all secants and the tangent from an external point satisfy $PA \cdot PB = PC \cdot PD = PT^2 = S_1$.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [intersecting-chords, internal-point, circle]
- **Source:** lesson notes (Internal and External Secant-Chord Theorem)
- **Asset:** assets/chord-chord-power-of-point.webp

**Front:**
What relation holds between the segments of two chords $AB$ and $CD$ that intersect each other at an internal point $P$ inside a circle?

**Hint:**
Consider the triangles formed by joining the endpoints of the chords to create similar triangles.

**Solution:**
**Answer:**
1. When two chords $AB$ and $CD$ intersect internally at $P$, the rectangles formed by their segments are equal in area.
2. The exact formula is $PA \cdot PB = PC \cdot PD$.
3. Here, lengths are measured from the intersection point $P$ along each chord.

---

## Card 5
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [proof, secant-theorem, pythagoras]
- **Source:** lesson notes (Step-by-Step Proof for External Point Case)

**Front:**
Outline the key steps in proving that $PA \cdot PB = PT^2$ for an external point $P$ with secant $PAB$ and tangent $PT$.

**Hint:**
Drop a perpendicular from the circle's centre $O$ to chord $AB$, use the Pythagoras theorem in $\triangle ODP$ and $\triangle ODA$, and recall $OA = OT = R$.

**Solution:**
**Answer:**
1. Drop $OD \perp AB$, so $AD = DB$. Then $PA \cdot PB = (PD - AD)(PD + AD) = PD^2 - AD^2$.
2. In right $\triangle ODP$, $PD^2 = OP^2 - OD^2$, giving $PA \cdot PB = OP^2 - (OD^2 + AD^2)$.
3. In right $\triangle ODA$, $OD^2 + AD^2 = OA^2 = R^2$, so $PA \cdot PB = OP^2 - R^2 = OP^2 - OT^2 = PT^2$.

---

## Card 6
- **Type:** application
- **Difficulty:** medium
- **Tags:** [problem-solving, secants, power-of-point]
- **Source:** lesson notes (Example 3)

**Front:**
Chords $AB$ and $CD$ of a circle intersect externally when produced at point $P$. If $AB = 6\text{ cm}$, $PB = 2\text{ cm}$, and $PD = 2.5\text{ cm}$, what is the length of $CD$?

**Hint:**
Remember that $PA$ must be measured from $P$, so $PA = AB + PB$. Then apply $PA \cdot PB = PC \cdot PD$.

**Solution:**
**Answer:**
1. Calculate $PA = AB + PB = 6 + 2 = 8\text{ cm}$.
2. Apply power of a point: $PA \cdot PB = PC \cdot PD \implies 8 \times 2 = PC \times 2.5$.
3. Solve for $PC = 16 / 2.5 = 6.4\text{ cm}$, then find $CD = PC - PD = 6.4 - 2.5 = 3.9\text{ cm}$.

---

## Card 7
- **Type:** application
- **Difficulty:** hard
- **Tags:** [geometry, trigonometry, circle, jee-level]
- **Source:** lesson notes (Example 2)

**Front:**
Secants $PBA$ and $PDC$ meet at an external point $P$. Given $BP = 8$, $AB = 10$, $CD = 7$, and $\angle APC = 60^\circ$, what is the area of the circle?

**Hint:**
Find $PC$ using $PC(PC + CD) = PB(PA)$, then recognize $\triangle ACP$ as a special right-angled triangle where chord $AD$ is a diameter.

**Solution:**
**Answer:**
1. $PA = 8 + 10 = 18$, and $PD = PC + 7$. By power of a point, $PC(PC + 7) = 8 \times 18 = 144 \implies PC = 9$.
2. In $\triangle ACP$, $CP = 9$, $AP = 18$, and $\angle APC = 60^\circ$. Since $CP = AP/2$, $\angle ACP = 90^\circ$.
3. Thus $\angle ACD = 90^\circ$, making $AD$ a diameter. $AC = 9\sqrt{3}$, $AD = \sqrt{(9\sqrt{3})^2 + 7^2} = 2\sqrt{73}$, radius $R = \sqrt{73}$, so $\text{Area} = 73\pi$.

---

## Card 8
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [internal-vs-external, power-of-point, theorems]
- **Source:** lesson notes (Internal and External Secant-Chord Theorem summary)

**Front:**
Compare the secant-chord product formulas when point $P$ is **external** versus when point $P$ is **internal** to the circle.

**Hint:**
Consider whether chords are extended outside the circle or intersect strictly within the circular boundary.

**Solution:**
**Answer:**
1. **External point ($P$ outside):** Secants from $P$ meeting the circle at $(A, B)$ and $(C, D)$ satisfy $PA \cdot PB = PC \cdot PD = PT^2 = S_1 > 0$.
2. **Internal point ($P$ inside):** Chords $AB$ and $CD$ intersecting at $P$ satisfy $PA \cdot PB = PC \cdot PD$, where $S_1 < 0$ (though lengths are positive magnitudes).
3. The underlying constant product principle applies uniformly, but segment directions differ relative to $P$.

---

## Card 9
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, segment-length, power-of-point]
- **Source:** lesson notes (Common Mistakes & JEE Traps #2)

**Front:**
What is the classic error when applying $PA \cdot PB$ for an external secant $PAB$ where segment lengths $AB$ and $PB$ are given?

**Hint:**
Check whether $PA$ is the whole secant length from $P$ or just the inner segment $AB$.

**Solution:**
**Answer:**
1. **Wrong:** Using $AB \cdot PB$ instead of $PA \cdot PB$ in the power formula.
2. **Right:** Both distances in $PA \cdot PB$ must be measured from the external point $P$.
3. Therefore, $PA = AB + PB$ must be used (e.g., if $AB = 6$ and $PB = 2$, then $PA = 8$, so $PA \cdot PB = 16$).

---

## Card 10
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [midpoint, chord, chord-equation]
- **Source:** lesson notes (Equation of a Chord with Given Middle Point)
- **Asset:** assets/chord-perpendicular-bisector-svg.webp

**Front:**
What algebraic equation represents the chord of a circle $S = 0$ whose middle point is given as $M(x_1, y_1)$?

**Hint:**
It uses both the tangent-like operator $T$ and the power $S_1$ in a famous relation.

**Solution:**
**Answer:**
1. The equation of the chord with given midpoint $M(x_1, y_1)$ is $T = S_1$.
2. Written out fully: $xx_1 + yy_1 + g(x + x_1) + f(y + y_1) + c = x_1^2 + y_1^2 + 2gx_1 + 2fy_1 + c$.
3. Condition for existence: $M(x_1, y_1)$ must lie strictly inside the circle ($S_1 < 0$).

---

## Card 11
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [proof, midpoint-chord, slope]
- **Source:** lesson notes (Step-by-Step Proof for Chord with Midpoint)

**Front:**
Outline the derivation of the chord equation $T = S_1$ given midpoint $M(x_1, y_1)$ and circle centre $C(-g, -f)$.

**Hint:**
Use the property that the radius vector $CM$ is perpendicular to chord $AB$, find the slope of $CM$, write the point-slope equation of chord $AB$ through $M$, and simplify.

**Solution:**
**Answer:**
1. Centre $C(-g, -f)$ and midpoint $M(x_1, y_1)$ give slope of $CM$ as $\frac{y_1 + f}{x_1 + g}$.
2. Perpendicular chord slope is $-\frac{x_1 + g}{y_1 + f}$, so the chord equation through $M$ is $(x - x_1)(x_1 + g) + (y - y_1)(y_1 + f) = 0$.
3. Expanding and adding $gx_1 + fy_1 + c$ to both sides yields $T = S_1$.

---

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [chord-equation, midpoint, problem-solving]
- **Source:** lesson notes (Example 4)

**Front:**
Find the equation of the chord of the circle $x^2 + y^2 + 2x - 2y - 4 = 0$ whose middle point is $(0, 0)$.

**Hint:**
First verify $(0, 0)$ is inside the circle by checking $S_1 < 0$, then apply $T = S_1$.

**Solution:**
**Answer:**
1. Check $S_1$ at $(0, 0)$: $S_1 = 0 + 0 + 0 - 0 - 4 = -4 < 0$ (valid interior midpoint).
2. Compute $T$ at $(0, 0)$: $T = x(0) + y(0) + (x + 0) - (y + 0) - 4 = x - y - 4$.
3. Set $T = S_1 \implies x - y - 4 = -4 \implies x - y = 0$.

---

## Card 13
- **Type:** application
- **Difficulty:** hard
- **Tags:** [locus, diameter-form, chord, jee-level]
- **Source:** lesson notes (Example 5)

**Front:**
A variable chord is drawn through the origin to the circle $x^2 + y^2 - 2ax = 0$. What is the locus of the centre of the circle drawn on this chord as diameter?

**Hint:**
Let $(h, k)$ be the midpoint of the chord (which is the centre of the diameter circle), write the chord equation using $T = S_1$, and use the fact that it passes through $(0, 0)$.

**Solution:**
**Answer:**
1. Let midpoint be $(h, k)$. The chord equation using $T = S_1$ for $x^2 + y^2 - 2ax = 0$ is $hx + ky - a(x + h) = h^2 + k^2 - 2ah$.
2. Since the chord passes through $(0, 0)$, substitute $x = 0, y = 0 \implies -ah = h^2 + k^2 - 2ah$.
3. Simplifying gives $h^2 + k^2 - ah = 0$, so replacing $(h, k)$ with $(x, y)$ yields the locus $x^2 + y^2 - ax = 0$.

---

## Card 14
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [chord-properties, center-distance, geometry]
- **Source:** lesson notes (Geometric Properties of the Bisected Chord)

**Front:**
Among all chords of a circle passing through an interior point $M$, which chord has the **shortest length** and which has the **maximum distance** from the centre?

**Hint:**
Think about the perpendicular distance from the circle's centre to chords passing through $M$.

**Solution:**
**Answer:**
1. The **shortest chord** passing through an interior point $M$ is uniquely the chord whose middle point is $M$.
2. This same chord also has the **maximum perpendicular distance** from the centre $C$ (equal to $CM$).
3. Any other chord through $M$ has a shorter perpendicular distance from $C$, making it longer ($2\sqrt{R^2 - d^2}$).

---

## Card 15
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, chord-equation, t-equals-s1]
- **Source:** lesson notes (Common Mistakes & JEE Traps #1)

**Front:**
What is the most common confusion between the equations $T = 0$ and $T = S_1$ in circle geometry?

**Hint:**
Consider whether you are given an external point for tangents/chord of contact or an internal point as the midpoint of a chord.

**Solution:**
**Answer:**
1. **Wrong:** Using $T = 0$ when given the midpoint of a chord, or $T = S_1$ when finding the chord of contact from an external point.
2. **Right:** Midpoint $M(x_1, y_1)$ lies **inside** ($S_1 < 0$) and gives chord equation $T = S_1$. External point $P(x_1, y_1)$ lies **outside** ($S_1 \ge 0$) and gives chord of contact $T = 0$.

---

## Card 16
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [chord-of-contact, tangents, circle]
- **Source:** lesson notes (Chord of Contact section)

**Front:**
What is the equation of the **chord of contact** $T_1T_2$ formed by joining the points of contact of tangents drawn from an external point $P(x_1, y_1)$ to the circle $S = 0$?

**Hint:**
It is expressed simply in terms of the tangent-like operator $T$.

**Solution:**
**Answer:**
1. The equation of the chord of contact is $T = 0$.
2. Written out fully: $xx_1 + yy_1 + g(x + x_1) + f(y + y_1) + c = 0$.
3. Existence condition: $P(x_1, y_1)$ must not lie inside the circle ($S_1 \ge 0$).

---

## Card 17
- **Type:** application
- **Difficulty:** medium
- **Tags:** [chord-of-contact, problem-solving, circle]
- **Source:** lesson notes (Example 6)

**Front:**
Find the equation of the chord of contact of the tangents drawn from $(0, 1)$ to the circle $x^2 + y^2 - 2x + 4y = 0$.

**Hint:**
Confirm that $(0, 1)$ lies outside the circle ($S_1 > 0$), then write $T = 0$.

**Solution:**
**Answer:**
1. Check $S_1$ at $(0, 1)$: $S_1 = 0^2 + 1^2 - 2(0) + 4(1) = 5 > 0$ (valid exterior point).
2. Write $T = 0$ at $(0, 1)$: $x(0) + y(1) - (x + 0) + 2(y + 1) = 0$.
3. Simplify: $-x + 3y + 2 = 0 \implies x - 3y - 2 = 0$.

---

## Card 18
- **Type:** application
- **Difficulty:** hard
- **Tags:** [geometry, square, chord-of-contact, centre]
- **Source:** lesson notes (Example 7)

**Front:**
If the chord of contact of tangents drawn from $(\alpha, \beta)$ to the circle $x^2 + y^2 = a^2$ subtends a right angle at the centre, what relation holds between $\alpha, \beta,$ and $a$?

**Hint:**
Use the properties of quadrilateral $OQPR$ where $O$ is the centre and $Q, R$ are points of contact.

**Solution:**
**Answer:**
1. Since $\angle QOR = 90^\circ$ and tangents at $Q, R$ are perpendicular to radii, quadrilateral $OQPR$ has three right angles and adjacent equal sides $OQ = OR = a$, making it a square.
2. Therefore, tangent length $PQ = OQ = a$, so $PQ^2 = a^2$.
3. Since $PQ^2 = S_1 = \alpha^2 + \beta^2 - a^2$, we get $\alpha^2 + \beta^2 - a^2 = a^2 \implies \alpha^2 + \beta^2 = 2a^2$.

---

## Card 19
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [chord-length, area, tangents, triangle]
- **Source:** lesson notes (Key Formulas for $\triangle PT_1T_2$)

**Front:**
Give the formulas for the **length of the chord of contact** $T_1T_2$ and the **area of $\triangle PT_1T_2$** in terms of radius $R$ and tangent length $L = \sqrt{S_1}$.

**Hint:**
Use right triangle trigonometry in $\triangle PT_1O$ where $\sin\theta = \frac{R}{\sqrt{R^2 + L^2}}$ and $PT_1 = L$.

**Solution:**
**Answer:**
1. Length of chord of contact: $T_1T_2 = \dfrac{2LR}{\sqrt{R^2 + L^2}}$.
2. Area of $\triangle PT_1T_2$: $\text{Area} = \dfrac{RL^3}{R^2 + L^2}$.
3. These formulas follow directly from $2L\sin\theta$ and $L^2\sin\theta\cos\theta$ in $\triangle PT_1O$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-card, review, tangents]
- **Source:** lesson quiz (adapted from lesson notes Quick Check #2)

**Front:**
Tangents are drawn from $P(4, 3)$ to the circle $x^2 + y^2 = 9$. What is the exact length of their chord of contact $T_1T_2$?

**Hint:**
Find radius $R = 3$, calculate tangent length $L = \sqrt{4^2 + 3^2 - 9} = 4$, and plug into the chord of contact length formula.

**Solution:**
**Answer:**
1. Here $R = 3$, and $L = \sqrt{4^2 + 3^2 - 9} = \sqrt{16} = 4$.
2. Formula: $T_1T_2 = \dfrac{2LR}{\sqrt{R^2 + L^2}}$.
3. Substituting values: $T_1T_2 = \dfrac{2(4)(3)}{\sqrt{3^2 + 4^2}} = \dfrac{24}{5} = 4.8$.

---
