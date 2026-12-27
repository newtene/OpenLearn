---
deckId: "jee-mathematics-parabola-chords-reflection-property-deck-01"
lessonId: "jee-mathematics-parabola-chords-reflection-property"
title: "Chord of Contact, Midpoint Chords, and Reflection Property Deck 1"
subject: "Mathematics"
chapter: "Parabola"
description: "Covers chord of contact equations, midpoint chords, slope relations, and reflection property applications."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [chord-of-contact, tangents, geometry]
- **Source:** lesson

**Front:**
What is the chord of contact of a point with respect to a parabola?

**Hint:**
Think of the line joining the two points where the drawn tangents touch the curve.

**Solution:**
**Answer:** The chord of contact is the straight line segment joining the two points of contact on the parabola of tangents drawn from a given external point.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [chord-of-contact, equation, standard-parabola]
- **Source:** lesson

**Front:**
What is the algebraic equation of the chord of contact of a point $(x_1, y_1)$ with respect to the standard parabola $y^2 = 4ax$?

**Hint:**
It has the exact same symbolic form as the tangent equation $T = 0$.

**Solution:**
**Answer:** The equation is given by $T = 0$, which evaluates to $$yy_1 = 2a(x + x_1)$$.

---

## Card 3
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [chord-of-contact, proof, tangency]
- **Source:** lesson

**Front:**
Briefly outline why the chord of contact passing through $P(x', y')$ and $Q(x'', y'')$ satisfies $yy_1 = 2a(x + x_1)$ when tangents from $(x_1, y_1)$ touch at $P$ and $Q$.

**Hint:**
Write down the tangent at $P$, note that it passes through $(x_1, y_1)$, do the same for $Q$, and see what linear equation both points satisfy.

**Solution:**
**Answer:** 
1. The tangent at $P(x', y')$ is $yy' = 2a(x + x')$, passing through $(x_1, y_1) \implies y_1y' = 2a(x_1 + x')$.
2. The tangent at $Q(x'', y'')$ passing through $(x_1, y_1)$ gives $y_1y'' = 2a(x_1 + x'')$.
3. Both $P$ and $Q$ satisfy the linear equation $yy_1 = 2a(x + x_1)$, which uniquely defines the line $PQ$.

---

## Card 4
- **Type:** application
- **Difficulty:** easy
- **Tags:** [chord-of-contact, problem-solving, tangent-intersection]
- **Source:** lesson

**Front:**
If the line $x - y - 1 = 0$ is the chord of contact of a point $T(h, k)$ with respect to $y^2 = 8x$, what is the equation of the chord of contact in terms of $h$ and $k$?

**Hint:**
Identify $2a$ from $y^2 = 8x$ and apply $T = 0$.

**Solution:**
**Answer:** 
1. For $y^2 = 8x$, $4a = 8 \implies 2a = 4$.
2. The chord of contact from $T(h, k)$ is $yk = 4(x + h) \implies 4x - ky + 4h = 0$.

---

## Card 5
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [tangent, chord-of-contact, equations]
- **Source:** lesson

**Front:**
Compare the geometrical meaning and algebraic condition of $T = 0$ when $(x_1, y_1)$ lies *on* the parabola versus when it lies *outside* the parabola.

**Hint:**
Consider whether tangents can be drawn from the point.

**Solution:**
**Answer:** 
1. **On the curve ($S_1 = 0$):** $T = 0$ represents the unique tangent line at $(x_1, y_1)$.
2. **Outside the curve ($S_1 > 0$):** $T = 0$ represents the chord of contact joining the points of contact of the two real tangents drawn from $(x_1, y_1)$.

---

## Card 6
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [domain-check, chord-of-contact, external-point]
- **Source:** lesson

**Front:**
What is the crucial domain condition for a point $(x_1, y_1)$ so that real tangents and a real chord of contact can be drawn to $y^2 = 4ax$?

**Hint:**
Check the relative position of the point using $S_1 = y_1^2 - 4ax_1$.

**Solution:**
**Answer:** The point $(x_1, y_1)$ must lie strictly **outside** the parabola, meaning $S_1 = y_1^2 - 4ax_1 > 0$. If $S_1 \le 0$, real tangents from the point do not exist.

---

## Card 7
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [midpoint-chord, definition, geometry]
- **Source:** lesson

**Front:**
What is a midpoint chord of a parabola, and what notation is used for its equation?

**Hint:**
Think of a chord whose exact midpoint coordinates are specified.

**Solution:**
**Answer:** A midpoint chord is a chord whose midpoint $(h, k)$ is given. Its equation is concisely represented by the relation $$T = S_1$$.

---

## Card 8
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [midpoint-chord, equation, standard-parabola]
- **Source:** lesson

**Front:**
Write the expanded equation of the chord of $y^2 = 4ax$ whose midpoint is given by $(h, k)$.

**Hint:**
Expand $ky - 2a(x + h) = k^2 - 4ah$.

**Solution:**
**Answer:** The expanded equation is $$ky - 2a(x + h) = k^2 - 4ah$$, or rearranging terms: $$2ax - ky + (k^2 - 4ah) = 0$$.

---

## Card 9
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [midpoint-chord, slope, proof]
- **Source:** lesson

**Front:**
Derive the slope $m$ of a chord of $y^2 = 4ax$ whose midpoint has $y$-coordinate $k$.

**Hint:**
Let endpoints be $(x_1, y_1)$ and $(x_2, y_2)$, subtract their parabola equations, and use $y_1 + y_2 = 2k$.

**Solution:**
**Answer:** 
1. $y_1^2 - y_2^2 = 4a(x_1 - x_2) \implies \frac{y_1 - y_2}{x_1 - x_2} = \frac{4a}{y_1 + y_2}$.
2. Since midpoint $y$-coordinate is $k$, $y_1 + y_2 = 2k$.
3. Therefore, slope $m = \frac{4a}{2k} = \frac{2a}{k}$.

---

## Card 10
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [midpoint-chord, slope, property]
- **Source:** lesson

**Front:**
Does the slope of a chord in $y^2 = 4ax$ depend on the $x$-coordinate $h$ of its midpoint $(h, k)$? Explain.

**Hint:**
Recall the formula $m = \frac{2a}{k}$.

**Solution:**
**Answer:** No, the slope depends **only** on the $y$-coordinate $k$ of its midpoint ($m = \frac{2a}{k}$ for $k \neq 0$). Consequently, all parallel chords of a parabola have their midpoints lying on a horizontal line $y = k$.

---

## Card 11
- **Type:** application
- **Difficulty:** easy
- **Tags:** [midpoint-chord, calculation, standard-parabola]
- **Source:** lesson

**Front:**
Find the equation of the chord of the parabola $y^2 = 8x$ whose midpoint is $(2, -3)$.

**Hint:**
Use $2a = 4$ and apply $T = S_1$ with $(h, k) = (2, -3)$.

**Solution:**
**Answer:** 
1. $T = S_1 \implies y(-3) - 4(x + 2) = (-3)^2 - 8(2)$.
2. $-3y - 4x - 8 = 9 - 16 = -7 \implies 4x + 3y + 1 = 0$.

---

## Card 12
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [chord-of-contact, midpoint-chord, comparison]
- **Source:** lesson

**Front:**
Compare the algebraic equations used for (a) the chord of contact from an external point $(x_1, y_1)$, and (b) the chord with a given midpoint $(h, k)$.

**Hint:**
One uses $T = 0$, the other uses $T = S_1$.

**Solution:**
**Answer:** 
1. **Chord of contact:** Uses $T = 0 \implies yy_1 = 2a(x + x_1)$ (derived from points of contact).
2. **Midpoint chord:** Uses $T = S_1 \implies ky - 2a(x + h) = k^2 - 4ah$ (derived from midpoint condition).

---

## Card 13
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [midpoint-chord, domain, internal-point]
- **Source:** lesson

**Front:**
What is the geometric restriction on the location of point $(h, k)$ for it to be the midpoint of a *real* chord of $y^2 = 4ax$?

**Hint:**
Check the sign of $S_1 = k^2 - 4ah$.

**Solution:**
**Answer:** The midpoint $(h, k)$ must lie strictly **inside** the parabola, i.e., $S_1 = k^2 - 4ah < 0$. If $S_1 \ge 0$, no real chord can be bisected at $(h, k)$.

---

## Card 14
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [geometric-property, axis, tangent-intersection]
- **Source:** lesson

**Front:**
What is the geometric orientation of the line joining the midpoint $M$ of any chord $PQ$ and the intersection $T$ of the tangents at $P$ and $Q$?

**Hint:**
Compare the $y$-coordinates of $M$ and $T$ in parametric form.

**Solution:**
**Answer:** The line joining the midpoint $M$ and the tangent intersection $T$ is always **parallel to the axis** of the parabola (both share the same $y$-coordinate $a(t_1 + t_2)$).

---

## Card 15
- **Type:** application
- **Difficulty:** medium
- **Tags:** [axis-slope, chord, tangents]
- **Source:** lesson

**Front:**
A parabola passes through $(1, 2)$ and $(3, 4)$, and the tangents at these points intersect at $(-6, 8)$. What is the slope of the axis of this parabola?

**Hint:**
Find the midpoint $M$ of the chord and use the property that line $MT$ is parallel to the axis.

**Solution:**
**Answer:** 
1. Midpoint $M = \left(\frac{1 + 3}{2}, \frac{2 + 4}{2}\right) = (2, 3)$.
2. Slope of axis = slope of line joining $M(2, 3)$ and $T(-6, 8)$: $m = \frac{8 - 3}{-6 - 2} = -\frac{5}{8}$.

---

## Card 16
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [focal-chord, circle, directrix]
- **Source:** lesson

**Front:**
What geometrical property connects the circle described on any focal chord of a parabola as diameter with the directrix?

**Hint:**
Think about tangency.

**Solution:**
**Answer:** The circle described on any focal chord of a parabola as diameter **touches the directrix** of the parabola.

---

## Card 17
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [reflection-property, parabolic-mirror, physics]
- **Source:** lesson

**Front:**
State the optical reflection property of a parabolic mirror regarding incident rays parallel to its axis.

**Hint:**
Where do parallel incoming rays converge after reflection?

**Solution:**
**Answer:** Any incoming light ray parallel to the axis of a parabola is reflected so that it passes through the **focus** (and conversely, a ray from the focus reflects parallel to the axis).

---

## Card 18
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [reflection-property, normal, proof]
- **Source:** lesson

**Front:**
In terms of angle bisectors, what role does the normal at any point $P$ on a parabola play with respect to the focal radius $SP$ and the line through $P$ parallel to the axis?

**Hint:**
Prove $\triangle SPT$ is isosceles where $T$ is the tangent x-intercept.

**Solution:**
**Answer:** The **normal** at point $P$ **bisects the angle** between the focal radius $SP$ and the line through $P$ parallel to the axis (perpendicular to the directrix).

---

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [reflection-property, asset, mirror]
- **Asset:** assets/parabola-reflection.webp
- **Source:** lesson

**Front:**
Refer to the reflection property diagram. Why do parallel satellite or headlight signals concentrate at the focus?

**Hint:**
Check the angle bisector property of the normal.

**Solution:**
**Answer:** Because the tangent and normal geometry ensures equal angles of incidence and reflection relative to the normal at every point, all parallel rays reflect directly toward the focal point.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-anchor, midpoint-chord, slope]
- **Source:** lesson

**Front:**
Find the slope of the chord of the parabola $y^2 = 16x$ whose midpoint is $(5, 4)$.

**Hint:**
Use $2a = 8$ and the midpoint slope formula $m = \frac{2a}{k}$.

**Solution:**
**Answer:** 
1. For $y^2 = 16x$, $4a = 16 \implies 2a = 8$.
2. Midpoint $y$-coordinate $k = 4$.
3. Slope $m = \frac{2a}{k} = \frac{8}{4} = 2$.
