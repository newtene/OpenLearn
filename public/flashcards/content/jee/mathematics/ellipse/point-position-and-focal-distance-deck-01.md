---
deckId: "jee-mathematics-ellipse-point-position-and-focal-distance-deck-01"
lessonId: "jee-mathematics-ellipse-point-position-and-focal-distance"
title: "Position of a Point and Focal Distances Deck 1"
subject: "Mathematics"
chapter: "Ellipse"
description: "Comprehensive flashcards covering position of points relative to standard and shifted ellipses, focal distance formulas for horizontal and vertical ellipses, derivations, applications, comparison tables, common traps, and conceptual checks."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [ellipse, coordinate-geometry, position, definition]
- **Source:** lesson-intro

**Front:**
What does the expression $S_1 = \frac{x_1^2}{a^2} + \frac{y_1^2}{b^2} - 1$ represent geometrically when evaluated at any arbitrary point $P(x_1, y_1)$ in the Cartesian plane with respect to the standard ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$?

**Hint:**
Think of substituting the point into the left side of the standard ellipse equation after bringing all terms to one side.

**Solution:**
**Answer:** It evaluates whether the point $P(x_1, y_1)$ lies inside, on, or outside the boundary of the ellipse. Specifically:
1. $S_1 < 0$ indicates $P$ is strictly inside.
2. $S_1 = 0$ indicates $P$ lies on the ellipse.
3. $S_1 > 0$ indicates $P$ lies strictly outside.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [ellipse, standard-form, position, formula]
- **Source:** position-table

**Front:**
State the exact algebraic condition in terms of $S_1$ for a point $P(x_1, y_1)$ to lie **outside** a standard horizontal ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$.

**Hint:**
When moving radially outward from the origin past the boundary, what happens to the sum of squared coordinate ratios?

**Solution:**
**Answer:** 
1. Condition: $\frac{x_1^2}{a^2} + \frac{y_1^2}{b^2} > 1$ or equivalently $S_1 > 0$.
2. This occurs because the coordinate distances from the centre exceed the semi-axis proportions required for boundary points.

---

## Card 3
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [ellipse, shifted-ellipse, position, formula]
- **Source:** shifted-ellipse-section

**Front:**
How is the position testing expression $S_1$ modified for a **shifted ellipse** given by $\frac{(x - h)^2}{a^2} + \frac{(y - k)^2}{b^2} = 1$ with centre $(h, k)$ at a given point $P(x_1, y_1)$?

**Hint:**
Translate the coordinate system so that the centre of the ellipse aligns with the origin before testing.

**Solution:**
**Answer:** 
1. Substitute $(x_1, y_1)$ into the shifted form: $S_1 = \frac{(x_1 - h)^2}{a^2} + \frac{(y_1 - k)^2}{b^2} - 1$.
2. $S_1 < 0 \implies$ inside; $S_1 = 0 \implies$ on; $S_1 > 0 \implies$ outside.

---

## Card 4
- **Type:** application
- **Difficulty:** easy
- **Tags:** [ellipse, position, numerical, problem-solving]
- **Source:** example-1

**Front:**
Determine the position of the point $(2, 6)$ with respect to the ellipse $x^2 + 5y^2 = 20$.

**Hint:**
Rewrite the ellipse equation in standard $S = 0$ form with negative constant on the left.

**Solution:**
**Answer:** 
1. Rewrite as $S \equiv x^2 + 5y^2 - 20 = 0$.
2. Substitute $(2, 6)$: $S_1 = (2)^2 + 5(6)^2 - 20 = 4 + 180 - 20 = 164$.
3. Since $S_1 = 164 > 0$, the point lies **outside** the ellipse.

---

## Card 5
- **Type:** application
- **Difficulty:** medium
- **Tags:** [ellipse, shifted-ellipse, numerical, problem-solving]
- **Source:** example-2

**Front:**
Determine the position of the point $(-4, 1)$ with respect to the shifted ellipse $9(x - 2)^2 + 4(y + 1)^2 = 36$.

**Hint:**
Divide both sides by $36$ to obtain the standard shifted ellipse format before substituting coordinates.

**Solution:**
**Answer:** 
1. Divide by $36$: $\frac{(x - 2)^2}{4} + \frac{(y + 1)^2}{9} - 1 = 0$.
2. Substitute $(-4, 1)$: $S_1 = \frac{(-4 - 2)^2}{4} + \frac{(1 + 1)^2}{9} - 1 = \frac{36}{4} + \frac{4}{9} - 1 = 9 + \frac{4}{9} - 1 = \frac{76}{9}$.
3. Since $S_1 > 0$, the point lies **outside** the ellipse.

---

## Card 6
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [ellipse, focal-distance, focal-radius, definition]
- **Source:** focal-distances-intro

**Front:**
What is the geometric definition of the **focal distance** (or focal radius) of a point $P(x_1, y_1)$ lying on an ellipse?

**Hint:**
Consider the two fixed internal points that define the ellipse.

**Solution:**
**Answer:** 
1. It is the straight-line distance from any point $P$ on the curve of the ellipse to either of its two foci ($F_1$ or $F_2$).
2. Denoted mathematically as $PF_1$ and $PF_2$.

---

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [ellipse, focal-distance, horizontal-ellipse, formula]
- **Source:** horizontal-ellipse-focal-distance

**Front:**
For a standard horizontal ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ ($a > b$) with eccentricity $e$, what are the exact algebraic formulas for the focal distances $PF_1$ (from focus $F_1(ae, 0)$) and $PF_2$ (from focus $F_2(-ae, 0)$) for any point $P(x_1, y_1)$ on the ellipse?

**Hint:**
Use the focus-directrix property $PF = e \cdot PM$ where directrices are $x = \pm \frac{a}{e}$.

**Solution:**
**Answer:** 
1. $PF_1 = a - ex_1$ (distance from positive $x$-axis focus $F_1$).
2. $PF_2 = a + ex_1$ (distance from negative $x$-axis focus $F_2$).

---

## Card 8
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [ellipse, focal-distance, proof, horizontal-ellipse]
- **Source:** horizontal-ellipse-proof

**Front:**
Outline the step-by-step derivation of the focal distance formula $PF_1 = a - ex_1$ for a point $P(x_1, y_1)$ on the horizontal ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ ($a > b$).

**Hint:**
Start with the focus-directrix definition $PF_1 = e \cdot PM_1$ using the right-hand directrix $x = \frac{a}{e}$.

**Solution:**
**Answer:** 
1. The right directrix is $x = \frac{a}{e}$, so the perpendicular distance from $P(x_1, y_1)$ to it is $PM_1 = \frac{a}{e} - x_1$.
2. By conic definition, $PF_1 = e \cdot PM_1$.
3. Substituting $PM_1$ gives $PF_1 = e\left(\frac{a}{e} - x_1\right) = a - ex_1$.

---

## Card 9
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [ellipse, focal-distance, vertical-ellipse, formula]
- **Source:** vertical-ellipse-focal-distance

**Front:**
For a standard vertical ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ ($a < b$) with eccentricity $e = \sqrt{1 - \frac{a^2}{b^2}}$, what are the focal distances $PF_1$ (from focus $F_1(0, be)$) and $PF_2$ (from focus $F_2(0, -be)$) for a point $P(x_1, y_1)$ on the ellipse?

**Hint:**
The major axis is vertical, so directrices are horizontal lines $y = \pm \frac{b}{e}$.

**Solution:**
**Answer:** 
1. $PF_1 = b - ey_1$ (from the positive $y$-axis focus $F_1(0, be)$).
2. $PF_2 = b + ey_1$ (from the negative $y$-axis focus $F_2(0, -be)$).

---

## Card 10
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [ellipse, string-property, derivation, sum-of-focal-distances]
- **Source:** sum-of-focal-distances-proof

**Front:**
Prove that the sum of the focal distances $PF_1 + PF_2$ for any point $P(x_1, y_1)$ on a horizontal ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ ($a > b$) is constant and equal to $2a$.

**Hint:**
Add the individual focal distance formulas $PF_1 = a - ex_1$ and $PF_2 = a + ex_1$.

**Solution:**
**Answer:** 
1. From horizontal ellipse formulas: $PF_1 = a - ex_1$ and $PF_2 = a + ex_1$.
2. Sum them up: $PF_1 + PF_2 = (a - ex_1) + (a + ex_1)$.
3. The $-ex_1$ and $+ex_1$ terms cancel out, leaving $PF_1 + PF_2 = 2a$ (length of major axis).

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [ellipse, focal-distance, horizontal-ellipse, numerical]
- **Source:** example-3

**Front:**
Find the focal distance from the focus on the negative $x$-axis of a point on the ellipse $\frac{x^2}{49} + \frac{y^2}{36} = 1$ whose abscissa is $x_1 = 4$.

**Hint:**
First find $a = 7$ and eccentricity $e = \frac{\sqrt{13}}{7}$, then use the negative focus distance formula $PF_2 = a + ex_1$.

**Solution:**
**Answer:** 
1. Here $a = 7$, $b = 6$. Eccentricity $e = \sqrt{1 - \frac{36}{49}} = \frac{\sqrt{13}}{7}$.
2. For the negative $x$-axis focus, $PF_2 = a + ex_1$.
3. Substitute $x_1 = 4$: $PF_2 = 7 + \left(\frac{\sqrt{13}}{7}\right)(4) = 7 + \frac{4\sqrt{13}}{7} = \frac{49 + 4\sqrt{13}}{7}$.

---

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [ellipse, focal-distance, vertical-ellipse, numerical]
- **Source:** example-4

**Front:**
Find the focal distance from the focus on the positive $y$-axis of a point on the vertical ellipse $\frac{x^2}{16} + \frac{y^2}{25} = 1$ whose ordinate is $y_1 = 1$.

**Hint:**
Identify that $a < b$, find $b = 5$ and $e = \frac{3}{5}$, then apply the positive $y$-axis focus formula $PF_1 = b - ey_1$.

**Solution:**
**Answer:** 
1. Here $a = 4$, $b = 5$ ($a < b$). Eccentricity $e = \sqrt{1 - \frac{16}{25}} = \frac{3}{5}$.
2. For the positive $y$-axis focus $F_1(0, be)$, use $PF_1 = b - ey_1$.
3. Substitute $y_1 = 1$: $PF_1 = 5 - \left(\frac{3}{5}\right)(1) = 5 - \frac{3}{5} = \frac{22}{5}$.

---

## Card 13
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [ellipse, horizontal-vs-vertical, focal-distance, comparison]
- **Source:** comparison-table

**Front:**
Compare the focal distance formulas for a point $P(x_1, y_1)$ on a horizontal ellipse ($a > b$) versus a vertical ellipse ($a < b$). How do the formulas differ in terms of coordinates and semi-axis lengths?

**Hint:**
Consider whether the major axis lies along the $x$-axis or the $y$-axis.

**Solution:**
**Answer:** 
1. **Horizontal Ellipse ($a > b$):** Uses semi-major axis $a$ and abscissa $x_1$, yielding $PF_{1,2} = a \mp ex_1$.
2. **Vertical Ellipse ($a < b$):** Uses semi-major axis $b$ and ordinate $y_1$, yielding $PF_{1,2} = b \mp ey_1$.

---

## Card 14
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [ellipse, circle, position, comparison]
- **Source:** geometric-analogy

**Front:**
How does testing the position of a point $P(x_1, y_1)$ using $S_1$ for an ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} - 1 = 0$ conceptually parallel testing a point with respect to a circle $x^2 + y^2 - r^2 = 0$?

**Hint:**
Think about the geometric meaning of radial distance compared to semi-axes.

**Solution:**
**Answer:** 
1. Both rely on substituting the point's coordinates into the left side of the standard equation equated to zero ($S = 0$).
2. For a circle, $x_1^2 + y_1^2 - r^2 < 0$ means inside (distance to centre $< r$).
3. For an ellipse, weighted coordinate sums $S_1 < 0$ mean inside the bounding oval.

---

## Card 15
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [ellipse, position, common-mistakes, trap]
- **Source:** common-mistakes-1

**Front:**
**JEE Trap:** A student evaluates the position of $(2, 6)$ on $20 - x^2 - 5y^2 = 0$ by substituting coordinates and getting a negative value, concluding it is inside. Why is this reasoning flawed?

**Hint:**
Check the signs of the squared terms and the constant term in the standard position testing format.

**Solution:**
**Answer:** 
1. The position test requires $S \equiv 0$ with **positive coefficients** on squared terms and the constant on the left as negative (e.g., $x^2 + 5y^2 - 20 = 0$).
2. If coefficients are negative, the sign inequality reverses. Always normalize to positive squared terms first.

---

## Card 16
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [ellipse, focal-distance, signs, trap]
- **Source:** common-mistakes-2

**Front:**
**JEE Trap:** A student uses $PF_1 = a - ex_1$ to calculate the distance of a point $P$ from the negative $x$-axis focus $(-ae, 0)$ for a horizontal ellipse. What is the correct formula and why?

**Hint:**
Points with positive $x_1$ are closer to the right focus and farther from the left focus.

**Solution:**
**Answer:** 
1. The formula $a - ex_1$ applies only to the positive focus $F_1(ae, 0)$.
2. For the negative focus $F_2(-ae, 0)$, the correct distance is $PF_2 = a + ex_1$, because a positive abscissa $x_1$ increases the distance to the left focus.

---

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [ellipse, domain, focal-distance, trap]
- **Source:** common-mistakes-4

**Front:**
**JEE Trap:** Can the focal distance formulas $PF_1 = a \mp ex_1$ be applied to any arbitrary point $(x_1, y_1)$ located anywhere in the Cartesian plane? Explain.

**Hint:**
Recall the derivation using the focus-directrix property and the restriction on $P$.

**Solution:**
**Answer:** 
1. **No.** These formulas hold **strictly** for points $P(x_1, y_1)$ that lie **on** the ellipse curve.
2. For an arbitrary point not on the curve, the standard coordinate distance formula $\sqrt{(x_1 - x_2)^2 + (y_1 - y_2)^2}$ must be used instead.

---

## Card 18
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [ellipse, focal-distance, directrix, geometry]
- **Source:** diagram-reference

**Front:**
In the geometric diagram relating an ellipse, a point $P$ on it, a focus $F$, and its corresponding directrix $M$, what fundamental constant ratio defines the distance relationship $PF / PM$?

**Hint:**
This ratio lies strictly between 0 and 1 for all ellipses.

**Solution:**
**Answer:** 
1. The ratio is the **eccentricity ($e$)** of the ellipse.
2. Mathematically, $PF = e \cdot PM$, which is the defining focus-directrix property of all conic sections with eccentricity $0 < e < 1$.

---

## Card 19
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [ellipse, parameter, range, inequality, quiz-derived]
- **Source:** custom-quiz-anchor

**Front:**
If the point $(k, 2)$ lies strictly inside the standard ellipse $\frac{x^2}{16} + \frac{y^2}{9} = 1$, find the exact range of real values for parameter $k$.

**Hint:**
Set up the inequality $S_1 < 0$ by substituting $x_1 = k$ and $y_1 = 2$, then solve for $k^2$.

**Solution:**
**Answer:** 
1. Condition for inside: $\frac{k^2}{16} + \frac{2^2}{9} < 1 \implies \frac{k^2}{16} + \frac{4}{9} < 1$.
2. $\frac{k^2}{16} < 1 - \frac{4}{9} = \frac{5}{9} \implies k^2 < \frac{80}{9}$.
3. Taking square roots gives the range: $k \in \left(-\frac{4\sqrt{5}}{3}, \frac{4\sqrt{5}}{3}\right)$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [ellipse, focal-distance, vertical-ellipse, quiz-derived]
- **Source:** custom-quiz-anchor-2

**Front:**
A point $P$ lies on the vertical ellipse $\frac{x^2}{9} + \frac{y^2}{25} = 1$ with ordinate $y_1 = -2$. Compute its exact focal distance from the focus located on the negative $y$-axis.

**Hint:**
Identify $b = 5$, $e = \frac{4}{5}$, and use the negative $y$-axis focus formula $PF_2 = b + ey_1$.

**Solution:**
**Answer:** 
1. Here $a = 3$, $b = 5$ ($a < b$), and eccentricity $e = \sqrt{1 - \frac{9}{25}} = \frac{4}{5}$.
2. The negative $y$-axis focus formula is $PF_2 = b + ey_1$.
3. Substitute $y_1 = -2$: $PF_2 = 5 + \left(\frac{4}{5}\right)(-2) = 5 - \frac{8}{5} = \frac{17}{5}$.
