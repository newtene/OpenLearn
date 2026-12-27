---
deckId: "jee-mathematics-ellipse-tangents-and-director-circle-deck-01"
lessonId: "jee-mathematics-ellipse-tangents-and-director-circle"
title: "Tangents to an Ellipse and Director Circle - Deck 1"
subject: "Mathematics"
chapter: "Ellipse"
description: "Line-ellipse intersection, slope form tangents, point and parametric forms, pair of tangents, and director circle properties."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [ellipse, tangent, secant, intersection]
- **Source:** tangents-and-director-circle.md

**Front:**
What is the geometric definition and intersection condition of a tangent line to an ellipse?

**Hint:**
Consider the number of points where a straight line grazes or cuts an ellipse.

**Solution:**
**Answer:** A tangent to an ellipse is a straight line that touches the curve at exactly one unique real point without crossing into its interior locally. Algebraically, when a line intersects an ellipse, the discriminant of the resulting quadratic equation is zero ($D = 0$).

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [tangency-condition, slope-form, ellipse]
- **Source:** tangents-and-director-circle.md

**Front:**
State the algebraic condition for the line $y = mx + c$ to be a tangent to the standard ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$.

**Hint:**
Relate the $y$-intercept $c$, slope $m$, and semi-axes $a, b$ derived from setting the discriminant of the intersection quadratic to zero.

**Solution:**
**Answer:** 
$$ c^2 = a^2 m^2 + b^2 \quad \text{or} \quad c = \pm\sqrt{a^2 m^2 + b^2} $$

---

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [slope-form, tangent, ellipse]
- **Source:** tangents-and-director-circle.md

**Front:**
Write down the slope form equation of a tangent to the ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ in terms of slope $m$.

**Hint:**
Substitute the condition for $c$ into the general line equation $y = mx + c$.

**Solution:**
**Answer:** 
$$ y = mx \pm \sqrt{a^2 m^2 + b^2} $$

---

## Card 4
- **Type:** application
- **Difficulty:** medium
- **Tags:** [tangent, parameter, calculation]
- **Source:** tangents-and-director-circle.md

**Front:**
Find the values of $\lambda$ for which the line $y = x + \lambda$ touches the ellipse $9x^2 + 16y^2 = 144$.

**Hint:**
First reduce the ellipse equation to standard form to find $a^2$ and $b^2$, then apply $c^2 = a^2 m^2 + b^2$.

**Solution:**
**Answer:** 
1. Standard form: $\frac{x^2}{16} + \frac{y^2}{9} = 1 \implies a^2 = 16, b^2 = 9$.
2. Here $m = 1$ and $c = \lambda$.
3. Applying $c^2 = a^2 m^2 + b^2$: $\lambda^2 = 16(1)^2 + 9 = 25 \implies \lambda = \pm 5$.

---

## Card 5
- **Type:** application
- **Difficulty:** medium
- **Tags:** [parallel-tangents, slope-form, ellipse]
- **Source:** tangents-and-director-circle.md

**Front:**
Find the equations of the tangents to the ellipse $3x^2 + 4y^2 = 12$ that are parallel to the line $y + 2x = 4$.

**Hint:**
Determine the slope $m$ from the given parallel line, put the ellipse in standard form, and use the slope form.

**Solution:**
**Answer:** 
1. Standard ellipse form: $\frac{x^2}{4} + \frac{y^2}{3} = 1 \implies a^2 = 4, b^2 = 3$.
2. Given line $y = -2x + 4$ has slope $m = -2$.
3. Slope form: $y = -2x \pm \sqrt{4(-2)^2 + 3} = -2x \pm \sqrt{19}$.

---

## Card 6
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [discriminant, quadratic, tangency]
- **Source:** tangents-and-director-circle.md

**Front:**
Derive the discriminant condition $D = 4a^2 b^2(a^2 m^2 + b^2 - c^2)$ for the intersection of $y = mx + c$ and $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$.

**Hint:**
Substitute $y = mx + c$ into the ellipse equation, collect powers of $x$ into a quadratic $Ax^2 + Bx + C = 0$, and evaluate $B^2 - 4AC$.

**Solution:**
**Answer:** 
1. Substitution yields $(a^2 m^2 + b^2)x^2 + 2a^2 cm x + a^2(c^2 - b^2) = 0$.
2. Discriminant $D = (2a^2 cm)^2 - 4(a^2 m^2 + b^2)a^2(c^2 - b^2)$.
3. Factor out $4a^2$: $D = 4a^2 \left[ a^2 c^2 m^2 - (a^2 m^2 + b^2)(c^2 - b^2) \right] = 4a^2 b^2 (a^2 m^2 + b^2 - c^2)$.

---

## Card 7
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [point-form, T=0, tangent]
- **Source:** tangents-and-director-circle.md

**Front:**
What is the point form equation ($T = 0$) of a tangent at a point $(x_1, y_1)$ on the ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$?

**Hint:**
Use the standard algebraic replacement rule for second-degree curves ($x^2 \to xx_1$, $y^2 \to yy_1$).

**Solution:**
**Answer:** 
$$ \frac{xx_1}{a^2} + \frac{yy_1}{b^2} = 1 $$

---

## Card 8
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [parametric-form, eccentric-angle, tangent]
- **Source:** tangents-and-director-circle.md

**Front:**
Write the parametric form equation of the tangent to $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ at eccentric angle $\theta$.

**Hint:**
Substitute parametric coordinates $x_1 = a\cos\theta$ and $y_1 = b\sin\theta$ into the point form equation $T = 0$.

**Solution:**
**Answer:** 
$$ \frac{x\cos\theta}{a} + \frac{y\sin\theta}{b} = 1 $$

---

## Card 9
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [parametric-form, slope, tangent]
- **Source:** tangents-and-director-circle.md

**Front:**
What is the slope of the tangent line $\frac{x\cos\theta}{a} + \frac{y\sin\theta}{b} = 1$ in terms of eccentric angle $\theta$?

**Hint:**
Rearrange the parametric tangent equation into slope-intercept form $y = m_1x + c_1$.

**Solution:**
**Answer:** 
$$ m = -\frac{b}{a}\cot\theta $$

---

## Card 10
- **Type:** application
- **Difficulty:** hard
- **Tags:** [common-tangent, ellipse, circle]
- **Source:** tangents-and-director-circle.md

**Front:**
Outline the strategy for finding a common tangent between an ellipse and a circle using perpendicular distance.

**Hint:**
Express the ellipse tangent in parametric or slope form, and apply the condition that the perpendicular distance from the circle's centre to the line equals the circle's radius ($p = r$).

**Solution:**
**Answer:** 
1. Write the tangent equation to the ellipse in parametric form.
2. Find the centre $(h_c, k_c)$ and radius $r$ of the circle.
3. Set the perpendicular distance formula from the centre to the tangent line equal to $r$ to solve for the parameter $\theta$ or $m$.

---

## Card 11
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [pair-of-tangents, joint-equation, external-point]
- **Source:** tangents-and-director-circle.md

**Front:**
What does the joint equation $SS_1 = T^2$ represent when $(x_1, y_1)$ is an external point to the ellipse $S = 0$?

**Hint:**
Think about combining two distinct straight lines passing through an external point and touching a conic.

**Solution:**
**Answer:** It represents the combined equation of the **pair of tangents** drawn from the external point $(x_1, y_1)$ to the ellipse, valid when $S_1 > 0$.

---

## Card 12
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [director-circle, locus, perpendicular-tangents]
- **Source:** tangents-and-director-circle.md

**Front:**
What is the equation and radius of the director circle of the standard ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$?

**Hint:**
The director circle is the locus of points of intersection of perpendicular tangents. Think of Pythagoras-like combination of semi-axes.

**Solution:**
**Answer:** 
Equation: $x^2 + y^2 = a^2 + b^2$. 
Radius: $R = \sqrt{a^2 + b^2}$.

---

## Card 13
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [director-circle, orthogonal-tangents, derivation]
- **Source:** tangents-and-director-circle.md

**Front:**
Briefly explain how the director circle equation $x^2 + y^2 = a^2 + b^2$ is derived from the joint equation of tangents $SS_1 = T^2$.

**Hint:**
Expand $SS_1 = T^2$ into a second-degree homogeneous form and use the perpendicularity condition for joint lines ($A + B = 0$).

**Solution:**
**Answer:** 
1. Write the joint equation of tangents from $P(h, k)$ as $SS_1 = T^2$.
2. For the two tangents to be perpendicular, the sum of coefficients of $x^2$ and $y^2$ must equal zero ($A + B = 0$).
3. Simplifying the resulting relation yields $h^2 + k^2 = a^2 + b^2$, giving the director circle locus.

---

## Card 14
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [intersection, discriminant, comparative-geometry]
- **Source:** tangents-and-director-circle.md

**Front:**
Compare the geometric meaning of the three discriminant conditions ($D > 0$, $D = 0$, $D < 0$) for a line intersecting an ellipse.

**Hint:**
Relate each inequality to the number of real intersection points between the line and the ellipse.

**Solution:**
**Answer:** 
1. $D > 0$ ($c^2 < a^2 m^2 + b^2$): Secant line intersecting at **two distinct real points**.
2. $D = 0$ ($c^2 = a^2 m^2 + b^2$): Tangent line touching at **exactly one point**.
3. $D < 0$ ($c^2 > a^2 m^2 + b^2$): Non-intersecting line with **zero real points**.

---

## Card 15
- **Type:** application
- **Difficulty:** medium
- **Tags:** [director-circle, radius, eccentricity]
- **Source:** tangents-and-director-circle.md

**Front:**
If the distance between directrices of an ellipse is $12$ and $e = \frac{1}{3}$, find the radius of its director circle.

**Hint:**
Use directrix distance $\frac{2a}{e} = 12$ to find $a$, then calculate $b^2 = a^2(1 - e^2)$, and finally compute $\sqrt{a^2 + b^2}$.

**Solution:**
**Answer:** 
1. $\frac{2a}{1/3} = 12 \implies 6a = 12 \implies a = 2$.
2. $b^2 = a^2(1 - e^2) = 4\left(1 - \frac{1}{9}\right) = \frac{32}{9}$.
3. Radius $R = \sqrt{a^2 + b^2} = \sqrt{4 + \frac{32}{9}} = \sqrt{\frac{68}{9}} = \frac{2\sqrt{17}}{3}$.

---

## Card 16
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [T=0, point-form, chord-of-contact]
- **Source:** tangents-and-director-circle.md

**Front:**
Compare the geometric significance of $T = 0$ when the point $(x_1, y_1)$ lies on the ellipse versus when it lies outside the ellipse.

**Hint:**
Check the condition $S_1 = 0$ versus $S_1 > 0$.

**Solution:**
**Answer:** 
1. When $(x_1, y_1)$ lies **on** the ellipse ($S_1 = 0$), $T = 0$ represents the **tangent** at that point.
2. When $(x_1, y_1)$ lies **outside** the ellipse ($S_1 > 0$), $T = 0$ represents the **chord of contact** joining the two points of tangency.

---

## Card 17
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [external-point, extraneous-solutions, slope-form]
- **Source:** tangents-and-director-circle.md

**Front:**
What is the major trap when finding tangents from an external point using the slope form $y - y_1 = m(x - x_1)$ and squaring both sides?

**Hint:**
Consider what happens to the $\pm$ sign and number of resultant lines when you substitute solved slopes back into the equation.

**Solution:**
**Answer:** Squaring both sides of $y_1 - mx_1 = \pm\sqrt{a^2 m^2 + b^2}$ can introduce extraneous solutions or generate four lines instead of two if you blindly use $\pm$ in the slope form. Always substitute the solved valid $m$ values back into $y - y_1 = m(x - x_1)$.

---

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [vertical-tangent, slope-form, edge-case]
- **Source:** tangents-and-director-circle.md

**Front:**
Why does the slope-form tangency equation sometimes yield only one tangent from an external point when two are expected, and how do you catch the missing one?

**Hint:**
Check what happens to the $m^2$ coefficient in the quadratic when the external point's abscissa equals $a$.

**Solution:**
**Answer:** When the $m^2$ terms cancel out (occurring when $x_1 = \pm a$), the quadratic in $m$ collapses to linear, yielding only one finite slope. The second tangent is the **vertical tangent** $x = x_1$, which has an undefined slope and must be checked separately.

---

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [director-circle, geometry, perpendicular-tangents]
- **Asset:** assets/director-circle.webp
- **Source:** tangents-and-director-circle.md

**Front:**
Describe how the geometric locus of the intersection of perpendicular tangents forms the concentric director circle shown in the diagram.

**Hint:**
Observe the right-angled corner of the bounding square moving around the ellipse.

**Solution:**
**Answer:** As a right-angled corner formed by two orthogonal tangents slides around the ellipse, its vertex traces out a circle concentric with the ellipse with radius $\sqrt{a^2 + b^2}$, known as the director circle.

---

## Card 20
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [director-circle, radius, standard-ellipse]
- **Source:** tangents-and-director-circle.md

**Front:**
Find the radius of the director circle of the ellipse $9x^2 + 25y^2 = 225$.

**Hint:**
Rewrite the ellipse equation in standard form $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ to identify $a^2$ and $b^2$, then apply $\sqrt{a^2 + b^2}$.

**Solution:**
**Answer:** 
1. Divide by $225$: $\frac{x^2}{25} + \frac{y^2}{9} = 1 \implies a^2 = 25, b^2 = 9$.
2. Director circle radius $R = \sqrt{a^2 + b^2} = \sqrt{25 + 9} = \sqrt{34}$.

---
