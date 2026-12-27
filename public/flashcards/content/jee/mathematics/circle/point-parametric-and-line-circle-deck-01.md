---
deckId: "jee-mathematics-circle-point-parametric-and-line-circle-deck-01"
lessonId: "jee-mathematics-circle-point-parametric-and-line-circle"
title: "Position of a Point, Parametric Form, and Line-Circle Interaction"
subject: "Mathematics"
chapter: "Circle"
description: "Comprehensive 20-card deck covering position of a point using S1, greatest and least distances, parametric equations, line-circle intersection conditions via perpendicular distance, and tangency."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [position-of-a-point, s1-notation, geometry]
- **Source:** lesson notes (Position of a Point with Respect to a Circle)

**Front:**
What does the expression $S_1 \equiv x_1^2 + y_1^2 + 2gx_1 + 2fy_1 + c$ represent geometrically when evaluated for a point $(x_1, y_1)$ and a circle $S \equiv x^2 + y^2 + 2gx + 2fy + c = 0$?

**Hint:**
Think about substituting the coordinates of the point into the circle equation and how the resulting sign relates to the distance from the centre.

**Solution:**
**Answer:**
1. $S_1$ is the value obtained by substituting the coordinates $(x_1, y_1)$ into the left-hand side of the circle equation.
2. Geometrically, $S_1 = AC^2 - r^2$, where $AC$ is the distance from the point $A(x_1, y_1)$ to the circle's centre $C$ and $r$ is the radius.
3. Its sign ($< 0$, $= 0$, $> 0$) determines whether the point lies inside, on, or outside the circle.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [position-of-a-point, inequalities, circle-regions]
- **Source:** lesson notes (The S1 Sign Test)

**Front:**
State the exact conditions on $S_1$ for a point $(x_1, y_1)$ to lie (i) inside, (ii) on, and (iii) outside the circle $x^2 + y^2 + 2gx + 2fy + c = 0$.

**Hint:**
Compare the distance from the point to the centre with the radius $r = \sqrt{g^2 + f^2 - c}$.

**Solution:**
**Answer:**
1. **Inside:** $S_1 < 0$ (distance from centre is less than $r$).
2. **On:** $S_1 = 0$ (distance from centre equals $r$).
3. **Outside:** $S_1 > 0$ (distance from centre is greater than $r$).

---

## Card 3
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, s1-notation, leading-coefficient]
- **Source:** lesson notes (Common Mistakes and JEE Traps)

**Front:**
Why can evaluating $S_1$ directly on an unnormalized circle equation like $2x^2 + 2y^2 - 4x + 6y - 1 = 0$ lead to a false position conclusion?

**Hint:**
What assumption about the coefficients of $x^2$ and $y^2$ is required for the sign of $S_1$ to correctly indicate inside/outside?

**Solution:**
**Answer:**
1. The $S_1$ test requires the coefficients of $x^2$ and $y^2$ to both be $+1$.
2. If the leading coefficient is not $+1$ (e.g., $2$), the evaluated value of $S_1$ will be scaled by that factor, potentially distorting comparisons or signs if compared incorrectly.
3. Always divide the entire equation by the leading coefficient of $x^2$ before testing $S_1$.

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [extremal-distance, circle-geometry]
- **Source:** lesson notes (Greatest and Least Distance of a Point from a Circle)

**Front:**
If a point $A(x_1, y_1)$ lies **outside** a circle with centre $C$ and radius $r$, what are formulas for its greatest and least distances from the circle?

**Hint:**
Consider the line segment connecting $A$ through the centre $C$ to the opposite sides of the circumference.

**Solution:**
**Answer:**
1. **Greatest distance:** $AC + r$, where $AC$ is the distance between $A$ and the centre $C$.
2. **Least distance:** $AC - r$.
3. Both distances are measured along the line passing through $A$ and the centre $C$.

---

## Card 5
- **Type:** application
- **Difficulty:** medium
- **Tags:** [distance-calculation, external-point, circle-problems]
- **Source:** Example 1 (Finding the Greatest Distance from an External Point)

**Front:**
Find the greatest distance of the point $P(10, 7)$ from the circle $x^2 + y^2 - 4x - 2y - 20 = 0$.

**Hint:**
First find the centre and radius of the circle, then compute the distance from $P$ to the centre.

**Solution:**
**Answer:**
1. Centre $C = (2, 1)$ and radius $r = \sqrt{(-2)^2 + (-1)^2 - (-20)} = 5$.
2. Distance $CP = \sqrt{(10 - 2)^2 + (7 - 1)^2} = \sqrt{64 + 36} = 10$.
3. Since $CP = 10 > 5$, $P$ is outside, so the greatest distance is $CP + r = 10 + 5 = 15$.

---

## Card 6
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [chord-segments, circle-regions, same-side-test]
- **Source:** Example 2 (Determining Which Region of a Divided Circle Contains a Point)

**Front:**
When a chord divides a circle into a smaller region and a larger region, how do you determine algebraically whether a point inside the circle lies in the larger region?

**Hint:**
Recall which region contains the centre of the circle and use the linear expression test.

**Solution:**
**Answer:**
1. The centre of the circle always lies in the larger region formed by any chord (unless the chord is a diameter).
2. Evaluate the linear expression of the dividing chord line at both the given point and the circle's centre.
3. If the linear expression yields the **same sign** for both points, the point lies on the same side of the chord as the centre, hence in the larger region.

---

## Card 7
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [parametric-form, circle-coordinates]
- **Source:** Parametric Equations of a Circle

**Front:**
What are the parametric equations of a circle with centre $(h, k)$ and radius $r$, and what is the domain of the parameter $\theta$?

**Hint:**
Think of a rotating radius vector of length $r$ making an angle $\theta$ with the horizontal.

**Solution:**
**Answer:**
1. **Parametric equations:** $x = h + r\cos\theta$ and $y = k + r\sin\theta$.
2. **Domain:** $-\pi < \theta \le \pi$ (or $0 \le \theta < 2\pi$).

---

## Card 8
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [parametric-form, trigonometric-identity, proof]
- **Source:** Parametric Equations of a Circle (Derivation)

**Front:**
Show step-by-step how the Cartesian equation $(x - h)^2 + (y - k)^2 = r^2$ leads to the parametric form $x = h + r\cos\theta, y = k + r\sin\theta$.

**Hint:**
Drop a perpendicular from a point $P(x, y)$ on the circle to the horizontal line through centre $C(h, k)$ and use right-triangle trigonometry.

**Solution:**
**Answer:**
1. Let $CP = r$ make an angle $\theta$ with the positive horizontal direction through centre $C(h, k)$.
2. In the right-angled triangle formed by dropping a perpendicular from $P$, the horizontal displacement is $x - h = r\cos\theta$ and the vertical displacement is $y - k = r\sin\theta$.
3. Rearranging gives $x = h + r\cos\theta$ and $y = k + r\sin\theta$, which identically satisfies $(\cos^2\theta + \sin^2\theta) = 1$.

---

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [parametric-equations, completing-the-square]
- **Source:** Example 3 (Writing Parametric Equations from the General Form)

**Front:**
Find the parametric equations of the circle given by $x^2 + y^2 + 4x + 6y + 9 = 0$.

**Hint:**
Complete the square for the $x$ and $y$ terms to find the centre $(h, k)$ and radius $r$.

**Solution:**
**Answer:**
1. Complete the squares: $(x^2 + 4x + 4) + (y^2 + 6y + 9) = 4 \implies (x + 2)^2 + (y + 3)^2 = 2^2$.
2. Centre is $(-2, -3)$ and radius is $2$.
3. Parametric equations are $x = -2 + 2\cos\theta$ and $y = -3 + 2\sin\theta$ for $-\pi < \theta \le \pi$.

---

## Card 10
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [parameter-elimination, trigonometric-identity]
- **Source:** Example 4 (Eliminating the Parameter to Find the Cartesian Equation)

**Front:**
Eliminate the parameter $\theta$ from the equations $x + y = \cos\theta$ and $x - y = \sin\theta$ to find the Cartesian equation of the curve.

**Hint:**
Square both given equations and use the identity $\cos^2\theta + \sin^2\theta = 1$.

**Solution:**
**Answer:**
1. Square both equations: $(x + y)^2 = \cos^2\theta$ and $(x - y)^2 = \sin^2\theta$.
2. Add the two squared equations: $(x + y)^2 + (x - y)^2 = \cos^2\theta + \sin^2\theta$.
3. Simplify: $2(x^2 + y^2) = 1 \implies x^2 + y^2 = \frac{1}{2}$, which represents a circle of radius $\frac{1}{\sqrt{2}}$.

---

## Card 11
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [line-circle, secant, tangent, geometry]
- **Source:** Line and a Circle (Perpendicular Distance Classification)

**Front:**
Let $p$ be the perpendicular distance from the centre of a circle of radius $r$ to a straight line. What are the geometric classifications when (i) $p > r$, (ii) $p = r$, and (iii) $p < r$?

**Hint:**
Compare the shortest distance from the centre to the line against the radius length.

**Solution:**
**Answer:**
1. **$p > r$:** The line passes outside the circle (does not intersect; $0$ common points).
2. **$p = r$:** The line touches the circle as a tangent ($1$ common point).
3. **$p < r$:** The line cuts the circle at two distinct points as a secant ($2$ common points).

---

## Card 12
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [tangency-condition, slope-intercept, circle]
- **Source:** Method 2 (Discriminant Condition for $y = mx + c$ and $x^2 + y^2 = a^2$)

**Front:**
What is the exact condition in terms of $a$, $m$, and $c$ for the line $y = mx + c$ to be a tangent to the circle $x^2 + y^2 = a^2$?

**Hint:**
Set the perpendicular distance from the origin to $y = mx + c$ equal to the radius $a$.

**Solution:**
**Answer:**
1. Perpendicular distance from $(0, 0)$ to $mx - y + c = 0$ is $p = \frac{|c|}{\sqrt{1 + m^2}}$.
2. Equating $p = a$ gives the tangency condition: $c^2 = a^2(1 + m^2)$.
3. Thus, $c = \pm a\sqrt{1 + m^2}$.

---

## Card 13
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [discriminant, quadratic-equation, tangency]
- **Source:** Method 2 (Discriminant Condition Derivation)

**Front:**
Derive the tangency condition $c^2 = a^2(1 + m^2)$ for the line $y = mx + c$ and circle $x^2 + y^2 = a^2$ using the quadratic discriminant method.

**Hint:**
Substitute $y = mx + c$ into $x^2 + y^2 = a^2$ and enforce $D = 0$.

**Solution:**
**Answer:**
1. Substitute $y = mx + c$ into $x^2 + y^2 = a^2$: $x^2 + (mx + c)^2 = a^2 \implies (1 + m^2)x^2 + 2mcx + (c^2 - a^2) = 0$.
2. For tangency, the quadratic must have equal roots, so its discriminant $D = 0$.
3. Compute $D = (2mc)^2 - 4(1 + m^2)(c^2 - a^2) = 0 \implies 4[a^2(1 + m^2) - c^2] = 0 \implies c^2 = a^2(1 + m^2)$.

---

## Card 14
- **Type:** application
- **Difficulty:** medium
- **Tags:** [tangency, perpendicular-distance, absolute-value]
- **Source:** Example 5 (Finding the Condition for Tangency)

**Front:**
Find all values of $\lambda$ for which the line $x + y = \lambda$ touches the circle $x^2 + y^2 - 2x - 2y = 0$.

**Hint:**
Find the centre and radius of the circle, compute the perpendicular distance from the centre to the line, and set $p = r$.

**Solution:**
**Answer:**
1. Circle has centre $C(1, 1)$ and radius $r = \sqrt{(-1)^2 + (-1)^2 - 0} = \sqrt{2}$.
2. Perpendicular distance from $(1, 1)$ to $x + y - \lambda = 0$ is $p = \frac{|1 + 1 - \lambda|}{\sqrt{1^2 + 1^2}} = \frac{|2 - \lambda|}{\sqrt{2}}$.
3. Setting $p = r \implies \frac{|2 - \lambda|}{\sqrt{2}} = \sqrt{2} \implies |2 - \lambda| = 2 \implies 2 - \lambda = \pm 2$, yielding $\lambda = 0$ or $\lambda = 4$.

---

## Card 15
- **Type:** application
- **Difficulty:** easy
- **Tags:** [line-circle-intersection, distance-formula]
- **Source:** Example 6 (Classifying a Line's Intersection with a Circle)

**Front:**
Determine the number of intersection points between the line $(x - 2) + (y + 3) = 0$ and the circle $(x - 2)^2 + (y - 3)^2 = 11$.

**Hint:**
Simplify the line equation, identify the circle's centre and radius, and compare the perpendicular distance $p$ with radius $r$.

**Solution:**
**Answer:**
1. Circle has centre $C(2, 3)$ and radius $r = \sqrt{11}$. Line simplifies to $x + y + 1 = 0$.
2. Perpendicular distance from $C(2, 3)$ to $x + y + 1 = 0$ is $p = \frac{|2 + 3 + 1|}{\sqrt{1^2 + 1^2}} = \frac{6}{\sqrt{2}} = 3\sqrt{2} = \sqrt{18}$.
3. Since $p = \sqrt{18} > \sqrt{11} = r$, the line passes outside and intersects at **0 points**.

---

## Card 16
- **Type:** application
- **Difficulty:** hard
- **Tags:** [secant-condition, inequality, parameter-range]
- **Source:** Example 7 (Parameter Range for a Secant Line)

**Front:**
Find the range of $m$ for which the line $3x - 4y = m$ intersects the circle $x^2 + y^2 = 4x + 8y + 5$ at two distinct points.

**Hint:**
Rewrite the circle in standard form to get centre and radius, then apply the secant condition $0 \le p < r$.

**Solution:**
**Answer:**
1. Standard form of circle: $(x - 2)^2 + (y - 4)^2 = 25 \implies C(2, 4), r = 5$.
2. Perpendicular distance from $(2, 4)$ to $3x - 4y - m = 0$ is $p = \frac{|3(2) - 4(4) - m|}{\sqrt{3^2 + (-4)^2}} = \frac{|m + 10|}{5}$.
3. For two distinct points, $p < r \implies \frac{|m + 10|}{5} < 5 \implies |m + 10| < 25 \implies -35 < m < 15$.

---

## Card 17
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [methods-comparison, discriminant-vs-distance]
- **Source:** Line and a Circle (Method 1 vs Method 2)

**Front:**
Compare the perpendicular distance method and the quadratic discriminant method for determining line-circle intersection. When is each method preferable?

**Hint:**
Consider computational complexity and geometric intuition for general circles versus origin-centred circles in slope-intercept form.

**Solution:**
**Answer:**
1. **Perpendicular distance method ($p$ vs $r$):** Geometrically intuitive, applies directly to **any** circle equation without expanding or shifting, avoiding messy algebra.
2. **Discriminant method ($D$):** Highly efficient for slope-intercept lines $y = mx + c$ interacting with standard circles $x^2 + y^2 = a^2$, directly yielding tangency or secant inequalities in terms of $c$ and $m$.

---

## Card 18
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [absolute-value, tangency-traps, common-mistakes]
- **Source:** Common Mistakes and JEE Traps (Trap 2)

**Front:**
Why is solving $\frac{2 - \lambda}{\sqrt{2}} = \sqrt{2}$ without absolute value bars considered a dangerous trap when finding tangent lines?

**Hint:**
What happens to negative numerators inside perpendicular distance formulas?

**Solution:**
**Answer:**
1. Perpendicular distance involves absolute value: $p = \frac{|2 - \lambda|}{\sqrt{2}}$.
2. Dropping the absolute value assumes $2 - \lambda \ge 0$, which misses the second valid case where $2 - \lambda = -2$.
3. This error results in finding only one tangent ($\lambda = 0$) instead of both ($\lambda = 0$ and $\lambda = 4$).

---

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [visualisation, parametric-circle, angle-parameter]
- **Asset:** assets/parametric-unit-circle.webp
- **Source:** Parametric Equations of a Circle

**Front:**
Referring to the parametric representation of a circle, what role does the angle parameter $\theta$ play in locating point $P(x, y)$ on circumference $(x - h)^2 + (y - k)^2 = r^2$?

**Hint:**
Think of polar coordinates relative to the shifted centre $(h, k)$.

**Solution:**
**Answer:**
1. $\theta$ represents the angle that the radius vector $CP$ makes with the positive horizontal direction through centre $C(h, k)$.
2. As $\theta$ varies from $-\pi$ to $\pi$, $P(h + r\cos\theta, k + r\sin\theta)$ traces out the entire circular circumference counterclockwise.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [practice-mcq, position-of-a-point, test-prep]
- **Source:** Lesson Quiz Adaptation (point-parametric-and-line-circle.quiz.json)

**Front:**
For what value of $k$ does the point $(1, 2)$ lie **on** the circle $x^2 + y^2 - 4x - 6y + k = 0$?

**Hint:**
A point lies on a circle if and only if $S_1 = 0$ when substituting its coordinates into the circle equation.

**Solution:**
**Answer:**
1. Substitute $(x_1, y_1) = (1, 2)$ into $x^2 + y^2 - 4x - 6y + k = 0$.
2. $1^2 + 2^2 - 4(1) - 6(2) + k = 0 \implies 1 + 4 - 4 - 12 + k = 0$.
3. Simplifying gives $-11 + k = 0 \implies k = 11$.
