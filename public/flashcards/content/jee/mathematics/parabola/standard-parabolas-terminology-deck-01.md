---
deckId: "jee-mathematics-parabola-standard-parabolas-terminology-deck-01"
lessonId: "jee-mathematics-parabola-standard-parabolas-terminology"
title: "Standard Parabolas and Terminology - Deck 1"
subject: "Mathematics"
chapter: "Parabola"
description: "Core definitions, derivations, standard equations, latus rectum properties, focal distance formulas, and geometric parameters of standard parabolas."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [parabola, conic-sections, focus, directrix]
- **Source:** lesson-intro

**Front:** What is the geometric definition of a parabola in coordinate geometry, and what is its eccentricity?

**Hint:** Think about the relationship between the distance of any point on the curve from a fixed point and a fixed straight line, and the ratio of those distances.

**Solution:**
**Answer:** A parabola is the locus of a point moving in a plane such that its distance from a fixed point (the focus) is always equal to its perpendicular distance from a fixed straight line (the directrix). Its eccentricity is $e = 1$.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [vertex, axis, tangent-at-vertex, parabola]
- **Source:** lesson-terminology

**Front:** Define the **vertex**, **axis**, and **tangent at the vertex** of a standard parabola.

**Hint:** Consider the turning point of the curve, the line of symmetry passing through the focus, and the line perpendicular to the axis at the turning point.

**Solution:**
**Answer:** 
1. **Vertex:** The point of intersection of the parabola with its axis.
2. **Axis:** The straight line passing through the focus and perpendicular to the directrix, about which the curve is symmetric.
3. **Tangent at the vertex:** The line passing through the vertex perpendicular to the axis.

---

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [latus-rectum, focal-chord, double-ordinate, parabola]
- **Source:** lesson-terminology

**Front:** What is the difference between a **double ordinate**, a **focal chord**, and the **latus rectum** of a parabola?

**Hint:** All three are chords perpendicular to or passing through specific points, but check whether they must pass through the focus or be perpendicular to the axis.

**Solution:**
**Answer:**
1. **Double ordinate:** Any chord perpendicular to the axis of symmetry.
2. **Focal chord:** Any chord that passes through the focus (not necessarily perpendicular to the axis).
3. **Latus rectum:** A focal chord that is specifically perpendicular to the axis of symmetry.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [standard-equation, parabola, coordinates, focus, directrix]
- **Source:** derivation-y2-4ax

**Front:** What is the standard equation of a parabola opening to the right with vertex at the origin, and what are its focus and directrix?

**Hint:** Assume vertex at $(0,0)$, focus at $(a,0)$ with $a > 0$, and directrix at $x = -a$.

**Solution:**
**Answer:** Equation: $y^2 = 4ax$ ($a > 0$). Focus: $(a, 0)$. Directrix: $x + a = 0$ (or $x = -a$).

---

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [four-standard-parabolas, orientation, equations]
- **Source:** four-standard-parabolas

**Front:** List the equations, foci, and directrices for the four standard parabolas with vertex at the origin and parameter $a > 0$.

**Hint:** Consider rightward ($y^2 = 4ax$), leftward ($y^2 = -4ax$), upward ($x^2 = 4ay$), and downward ($x^2 = -4ay$) orientations.

**Solution:**
**Answer:**
1. $y^2 = 4ax$: Focus $(a, 0)$, Directrix $x = -a$.
2. $y^2 = -4ax$: Focus $(-a, 0)$, Directrix $x = a$.
3. $x^2 = 4ay$: Focus $(0, a)$, Directrix $y = -a$.
4. $x^2 = -4ay$: Focus $(0, -a)$, Directrix $y = a$.

---

## Card 6
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [latus-rectum, length, ends, parabola]
- **Source:** terminology-table

**Front:** What is the length of the latus rectum and the coordinates of its two endpoints for the standard parabola $y^2 = 4ax$ ($a > 0$)?

**Hint:** Substitute $x = a$ into the parabola equation and find the corresponding $y$-values.

**Solution:**
**Answer:** Length of latus rectum = $4a$. Endpoints of latus rectum: $(a, 2a)$ and $(a, -2a)$.

---

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [focal-distance, focal-radius, formula, parabola]
- **Source:** focal-distance-section

**Front:** What is the focal distance (focal radius) of any point $P(h, k)$ on the parabola $y^2 = 4ax$ ($a > 0$), and what is its minimum value?

**Hint:** Use the geometric definition $PS = PM$ where $PM$ is the perpendicular distance from $P$ to the directrix $x = -a$.

**Solution:**
**Answer:** Focal distance $PS = |h| + a$ (since $h \ge 0$ for $y^2 = 4ax$). Its minimum value is $a$, which occurs uniquely at the vertex $(0,0)$.

---

## Card 8
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [derivation, standard-equation, parabola, algebraic-steps]
- **Source:** derivation-y2-4ax

## Asset:** assets/parabola-focus-directrix.webp

**Front:** Outline the algebraic derivation of the standard equation $y^2 = 4ax$ starting from the focal-directrix definition $PS = PM$.

**Hint:** Set $S = (a,0)$, $P = (x,y)$, and directrix $x + a = 0$. Square both sides of $\sqrt{(x-a)^2 + y^2} = |x+a|$.

**Solution:**
**Answer:**
1. Distance $PS = \sqrt{(x-a)^2 + y^2}$ and perpendicular distance to $x+a=0$ is $PM = |x+a|$.
2. Equating $PS = PM$ and squaring: $(x-a)^2 + y^2 = (x+a)^2$.
3. Expand: $x^2 - 2ax + a^2 + y^2 = x^2 + 2ax + a^2$.
4. Cancel $x^2$ and $a^2$ to yield $y^2 = 4ax$.

---

## Card 9
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [latus-rectum, derivation, focus-directrix, coordinate-geometry]
- **Source:** example-1

**Front:** How do you derive the focus and directrix from a focus-directrix equation of the form $25[(x-2)^2 + (y-3)^2] = (3x - 4y + 7)^2$?

**Hint:** Divide both sides by $25 = 3^2 + (-4)^2$ and take the square root to match $\sqrt{(x-x_1)^2 + (y-y_1)^2} = \frac{|Ax + By + C|}{\sqrt{A^2 + B^2}}$.

**Solution:**
**Answer:**
1. Divide by $25$: $(x-2)^2 + (y-3)^2 = \left(\frac{3x-4y+7}{5}\right)^2$.
2. Take the square root: $\sqrt{(x-2)^2 + (y-3)^2} = \frac{|3x-4y+7|}{\sqrt{3^2 + (-4)^2}}$.
3. Comparing with $PS = PM$, the focus is $S(2,3)$ and the directrix is $3x - 4y + 7 = 0$.

---

## Card 10
- **Type:** application
- **Difficulty:** easy
- **Tags:** [parameters, y2-16x, latus-rectum, focus]
- **Source:** example-4

**Front:** For the parabola $y^2 = 16x$, find the parameter $a$, the focus, the directrix equation, and the length of the latus rectum.

**Hint:** Compare $y^2 = 16x$ with the standard form $y^2 = 4ax$.

**Solution:**
**Answer:**
1. $4a = 16 \implies a = 4$.
2. Focus: $(4, 0)$.
3. Directrix: $x = -4$ (or $x + 4 = 0$).
4. Length of latus rectum: $4a = 16$.

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [focal-radius, points-on-parabola, y2-12x]
- **Source:** example-2

**Front:** Find the points on the parabola $y^2 = 12x$ whose focal radius is equal to $4$.

**Hint:** Find $a$ from $y^2 = 12x$, use the focal distance formula $|h| + a = 4$, solve for $h$, and find $y$.

**Solution:**
**Answer:**
1. $4a = 12 \implies a = 3$.
2. Focal distance is $|h| + 3 = 4 \implies h = 1$ (since $h \ge 0$).
3. Substitute $x = 1$ into $y^2 = 12(1) = 12 \implies y = \pm 2\sqrt{3}$.
4. Points are $(1, 2\sqrt{3})$ and $(1, -2\sqrt{3})$.

---

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [x2-4ay, parameters, upward-parabola, focus, directrix]
- **Source:** example-6

**Front:** Find the vertex, focus, directrix, and endpoints of the latus rectum for the parabola $x^2 = 4y$.

**Hint:** Compare $x^2 = 4y$ with the upward-opening standard form $x^2 = 4ay$.

**Solution:**
**Answer:**
1. $4a = 4 \implies a = 1$.
2. Vertex: $(0,0)$, Focus: $(0,1)$.
3. Directrix: $y = -1$.
4. Ends of latus rectum: $(\pm 2a, a) = (-2, 1)$ and $(2, 1)$.

---

## Card 13
- **Type:** application
- **Difficulty:** hard
- **Tags:** [latus-rectum, focal-distance, line-distance, JEE-level]
- **Source:** example-1

**Front:** Compute the length of the latus rectum of the parabola given by $25\left[(x - 2)^2 + (y - 3)^2\right] = (3x - 4y + 7)^2$.

**Hint:** Identify the focus $S(2,3)$ and directrix $3x - 4y + 7 = 0$, then compute the perpendicular distance $d$ from $S$ to the directrix and use $\text{LR} = 2d$.

**Solution:**
**Answer:**
1. Focus is $S(2,3)$ and directrix is $3x - 4y + 7 = 0$.
2. Perpendicular distance $d = \frac{|3(2) - 4(3) + 7|}{\sqrt{3^2 + (-4)^2}} = \frac{|6 - 12 + 7|}{5} = \frac{1}{5}$.
3. Length of latus rectum = $2d = 2 \times \frac{1}{5} = \frac{2}{5}$.

---

## Card 14
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [focal-distance, minimum-value, vertex, parabola-properties]
- **Source:** key-notes

**Front:** What is the minimum possible focal distance of a point on the parabola $y^2 = 4ax$ ($a > 0$), and at which point on the parabola is it attained?

**Hint:** Examine the focal distance formula $|h| + a$ where $h \ge 0$.

**Solution:**
**Answer:** The minimum focal distance is $a$, which is attained uniquely at the vertex $(0, 0)$ where $h = 0$.

---

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [focal-radius, existence-of-points, parabola-properties]
- **Source:** example-2-analysis

**Front:** Given a parabola with parameter $a > 0$ and focal radius $r$, what are the conditions on $r$ for the number of points on the parabola to be 2, 1, or 0?

**Hint:** Set $h + a = r$ and recall that $h \ge 0$.

**Solution:**
**Answer:**
1. If $r > a$, there are **two** points on the parabola.
2. If $r = a$, there is **one** point (the vertex).
3. If $r < a$, **no** such point exists on the parabola.

---

## Card 16
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, latus-rectum-coefficient, negative-sign]
- **Source:** common-mistakes

**Front:** **JEE Trap:** A student finds the length of the latus rectum of $y^2 = -x$ to be $4$. Explain why this is incorrect and state the correct length.

**Hint:** Always rewrite in the standard form $y^2 = -4ax$ to correctly identify the coefficient $4a$.

**Solution:**
**Answer:** 
1. **Wrong reasoning:** Taking the coefficient of $x$ directly as $4a = 4$.
2. **Correct approach:** Rewrite $y^2 = -x$ as $y^2 = -4\left(\frac{1}{4}\right)x$, which gives $4a = 1$. Thus, the length of the latus rectum is $1$.

---

## Card 17
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, line-distance, directrix, latus-rectum]
- **Source:** common-mistakes

**Front:** **JEE Trap:** When finding the focus-to-directrix distance for $25[(x-2)^2 + (y-3)^2] = (3x - 4y + 7)^2$, a student computes the numerator $|3(2) - 4(3) + 7| = 1$ and concludes the latus rectum length is $2/25$. What is the error?

**Hint:** Check whether the denominator $\sqrt{A^2 + B^2}$ was included when calculating the perpendicular distance from the focus to the directrix line.

**Solution:**
**Answer:**
1. **Error:** Forgetting to divide by $\sqrt{3^2 + (-4)^2} = 5$ in the perpendicular distance formula.
2. **Correct calculation:** $d = \frac{1}{5}$, so the latus rectum length is $2d = \frac{2}{5}$, not $\frac{2}{25}$.

---

## Card 18
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [diagram, geometric-definition, focus, directrix, vertex]
- **Source:** derivation-y2-4ax
- **Asset:** assets/parabola-focus-directrix.webp

**Front:** Describe the geometric relationship shown in the diagram between the focus $S$, the directrix $L$, the vertex $A$, and any point $P$ on the parabola.

**Hint:** Recall the fundamental property $PS = PM$ where $PM$ is perpendicular to the directrix.

**Solution:**
**Answer:** The diagram illustrates that for any point $P$ on the parabola, the distance from $P$ to the focus $S$ ($PS$) exactly equals the perpendicular distance from $P$ to the directrix line $L$ ($PM$). The vertex $A$ lies midway between the focus and the directrix.

---

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [latus-rectum, diagram-geometry, endpoints, parabola]
- **Source:** terminology-table
- **Asset:** assets/parabola-focus-directrix.webp

**Front:** Based on the geometric setup of a standard parabola $y^2 = 4ax$, what position does the latus rectum occupy relative to the axis and focus?

**Hint:** The latus rectum is a chord passing through the focus. How is it oriented relative to the axis of symmetry?

**Solution:**
**Answer:** The latus rectum is a focal chord passing through the focus $(a, 0)$ perpendicular to the axis of symmetry ($y = 0$). Its length is $4a$, and it spans symmetrically across the axis from $(a, 2a)$ to $(a, -2a)$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-anchor, latus-rectum, endpoints, parabola-parameters]
- **Source:** quiz-adapted-spt-3

**Front:** If the endpoints of the latus rectum of a standard horizontal parabola are given as $(-\frac{1}{4}, \frac{1}{2})$ and $(-\frac{1}{4}, -\frac{1}{2})$, what is its standard equation?

**Hint:** Find $a$ from the length of the latus rectum ($4a = \text{distance between endpoints}$) and determine the opening direction from the $x$-coordinate of the latus rectum.

**Solution:**
**Answer:**
1. Length of latus rectum = $\frac{1}{2} - (-\frac{1}{2}) = 1 \implies 4a = 1 \implies a = \frac{1}{4}$.
2. Since the latus rectum is at $x = -\frac{1}{4}$ (negative $x$-direction), the parabola opens to the left.
3. The standard equation is $y^2 = -4ax \implies y^2 = -4(\frac{1}{4})x \implies y^2 = -x$.
