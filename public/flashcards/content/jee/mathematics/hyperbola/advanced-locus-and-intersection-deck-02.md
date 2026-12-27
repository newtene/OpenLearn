---
deckId: "jee-mathematics-hyperbola-advanced-locus-and-intersection-deck-02"
lessonId: "jee-mathematics-hyperbola-advanced-locus-and-intersection"
title: "Advanced Locus and Intersection Problems - Deck 2"
subject: "Mathematics"
chapter: "Hyperbola"
description: "Intersection of conics, Vieta's formulas in rectangular hyperbolas, normal chord loci, and circle-hyperbola intersection problems."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [rectangular-hyperbola, parametric-coordinates, definitions]
- **Source:** lesson-introduction

**Front:**
What are the standard parametric coordinates of a point on the rectangular hyperbola $xy = c^2$, and how are they used in intersection problems?

**Hint:**
Think of parameter $t$ such that $x = ct$ and $y = \frac{c}{t}$ identically satisfy $xy = c^2$.

**Solution:**
**Answer:** The parametric coordinates on $xy = c^2$ are $\left(ct, \frac{c}{t}\right)$ where $t \neq 0$ is a real parameter. They simplify intersection problems with lines and circles because substituting them reduces bivariate equations into a single univariate polynomial in $t$.

---

## Card 2
- **Type:** definition
- **Difficulty:** hard
- **Tags:** [locus, normal-chords, definitions]
- **Source:** lesson-introduction

**Front:**
What is a normal chord of a hyperbola, and what does finding the locus of its midpoint entail in advanced coordinate geometry?

**Hint:**
A normal chord is a chord that is simultaneously normal to the hyperbola at one of its endpoints. Its midpoint locus requires expressing the chord equation in terms of midpoint $(h, k)$ and matching parameters.

**Solution:**
**Answer:** A normal chord is a line segment connecting two points on a hyperbola (or a point and its normal intersection) such that the line is normal to the curve at at least one of its endpoints. Finding its midpoint locus involves writing the chord with given midpoint $(h, k)$ using $T = S_1$, comparing it with the normal equation, and eliminating parameters.

---

## Card 3
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [vieta-formulas, rectangular-hyperbola, formulas]
- **Source:** ali-1

**Front:**
When a circle intersects the rectangular hyperbola $xy = c^2$ at four points with parameters $t_1, t_2, t_3, t_4$, what is the product of the parameters $t_1 t_2 t_3 t_4$?

**Hint:**
Substitute $x = ct$ and $y = \frac{c}{t}$ into the general circle equation $x^2 + y^2 + 2gx + 2fy + k = 0$ to form a quartic in $t$, then apply Vieta's relations.

**Solution:**
**Answer:**
$$t_1 t_2 t_3 t_4 = 1$$
This follows directly from the ratio of the constant term to the leading coefficient in the resulting quartic equation in $t$.

---

## Card 4
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [midpoint-locus, circle, hyperbola, formulas]
- **Source:** ali-4

**Front:**
If chords of the circle $x^2 + y^2 = a^2$ touch the hyperbola $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$, what is the locus of their midpoint $(h, k)$?

**Hint:**
Write the chord of $x^2 + y^2 = a^2$ with midpoint $(h, k)$ as $hx + ky = h^2 + k^2$, put it in slope-intercept form, and apply the hyperbola tangency condition $c^2 = a^2 m^2 - b^2$.

**Solution:**
**Answer:** The locus of the midpoint is:
$$(x^2 + y^2)^2 = a^2 x^2 - b^2 y^2$$

---

## Card 5
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [normal-chords, rectangular-hyperbola, locus, formulas]
- **Source:** ali-5

**Front:**
What is the locus of the midpoint of normal chords of the rectangular hyperbola $x^2 - y^2 = a^2$?

**Hint:**
Express the chord with midpoint $(h, k)$ and compare with the normal equation $x\cos\theta + y\cot\theta = 2a$ (or parameter form), then eliminate $\theta$.

**Solution:**
**Answer:** The locus of the midpoint of normal chords of $x^2 - y^2 = a^2$ is:
$$(y^2 - x^2)^3 = 4a^2 x^2 y^2$$

---

## Card 6
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [centroid, circle, hyperbola, formulas]
- **Source:** ali-6

**Front:**
If a circle with centre $(h, k)$ cuts $x^2 - y^2 = 9a^2$ at four points $P, Q, R, S$, what relation do the sum of their $x$-coordinates satisfy by Vieta's formulas?

**Hint:**
Eliminate $y$ between $(x - h)^2 + (y - k)^2 = r^2$ and $x^2 - y^2 = 9a^2$ to obtain a quartic in $x$.

**Solution:**
**Answer:** The sum of the $x$-coordinates of the four intersection points satisfies:
$$x_1 + x_2 + x_3 + x_4 = 2h$$
Similarly, the sum of their $y$-coordinates satisfies $y_1 + y_2 + y_3 + y_4 = 2k$.

---

## Card 7
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [vieta-formulas, rectangular-hyperbola, derivations]
- **Source:** ali-1

**Front:**
Outline the derivation of $t_1 t_2 t_3 t_4 = 1$ when a circle cuts $xy = c^2$ at four parametric points.

**Hint:**
Substitute $x = ct, y = \frac{c}{t}$ into $x^2 + y^2 + 2gx + 2fy + k = 0$ and clear denominators by multiplying by $t^2$.

**Solution:**
**Answer:**
1. Substitute $x = ct, y = \frac{c}{t}$ into circle equation: $c^2 t^2 + \frac{c^2}{t^2} + 2gct + \frac{2fc}{t} + k = 0$.
2. Multiply by $t^2$ to get a quartic: $c^2 t^4 + 2gct^3 + kt^2 + 2fct + c^2 = 0$.
3. By Vieta's formula for the product of roots, $t_1 t_2 t_3 t_4 = \frac{\text{constant term}}{\text{leading coefficient}} = \frac{c^2}{c^2} = 1$.

---

## Card 8
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [midpoint-locus, circle, hyperbola, derivations]
- **Source:** ali-4

**Front:**
Outline the derivation of the midpoint locus $(x^2 + y^2)^2 = a^2 x^2 - b^2 y^2$ for chords of $x^2 + y^2 = a^2$ touching $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$.

**Hint:**
Use $T = S_1$ for the circle chord, convert to $y = mx + c$ form, and apply the hyperbola tangency condition $c^2 = a^2 m^2 - b^2$.

**Solution:**
**Answer:**
1. Chord of $x^2 + y^2 = a^2$ with midpoint $(h, k)$ is $hx + ky = h^2 + k^2$, or $y = -\frac{h}{k}x + \frac{h^2+k^2}{k}$.
2. Condition that $y = mx + c$ touches $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ is $c^2 = a^2 m^2 - b^2$.
3. Substitute $m = -\frac{h}{k}$ and $c = \frac{h^2+k^2}{k}$ to get $\left(\frac{h^2+k^2}{k}\right)^2 = a^2\frac{h^2}{k^2} - b^2$, which simplifies to $(x^2+y^2)^2 = a^2 x^2 - b^2 y^2$.

---

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [rectangular-hyperbola, vieta-formulas, applications]
- **Source:** ali-1

**Front:**
How are Vieta's formulas applied when solving intersection problems between a circle and a rectangular hyperbola $xy = c^2$?

**Hint:**
Instead of finding individual intersection points (which requires solving a quartic equation explicitly), use symmetric functions of roots such as sum and product of parameters $t_i$.

**Solution:**
**Answer:** Vieta's formulas allow properties like centroids, orthocentres, or chord concurrency of intersection points to be expressed directly in terms of the coefficients of the quartic equation without needing to solve for $t_1, t_2, t_3, t_4$ explicitly.

---

## Card 10
- **Type:** application
- **Difficulty:** hard
- **Tags:** [centroid, circle, hyperbola, applications]
- **Source:** ali-6

**Front:**
In the problem where a circle with centre $(h, k)$ cuts $x^2 - y^2 = 9a^2$ at four points $P, Q, R, S$, how do you find the locus of the centroid of $\triangle PQR$?

**Hint:**
Use the coordinate sum $x_1 + x_2 + x_3 + x_4 = 2h$ to express the fourth point $S(x_4, y_4)$ in terms of the centroid $(\alpha, \beta)$ of $\triangle PQR$, then substitute $S$ into the hyperbola equation.

**Solution:**
**Answer:** 
1. Let centroid of $\triangle PQR$ be $(\alpha, \beta)$, so $3\alpha = x_1+x_2+x_3 = 2h - x_4 \implies x_4 = 2h - 3\alpha$.
2. Similarly, $y_4 = 2k - 3\beta$.
3. Since $S(x_4, y_4)$ lies on $x^2 - y^2 = 9a^2$, substitute $x_4, y_4$ to get the shifted locus $\left(x - \frac{2h}{3}\right)^2 - \left(y - \frac{2k}{3}\right)^2 = a^2$.

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [tangency, chord-locus, applications]
- **Source:** ali-4

**Front:**
What is the general strategy for finding the locus of the midpoint of a chord of Conic 1 that touches Conic 2?

**Hint:**
Step 1: Write the chord of Conic 1 in terms of midpoint $(h, k)$ using $T = S_1$. Step 2: Extract slope $m$ and y-intercept $c$. Step 3: Apply the condition that $y = mx + c$ is a tangent to Conic 2.

**Solution:**
**Answer:** 
1. Use $T = S_1$ on the first conic with midpoint $(h, k)$.
2. Express the resulting line in slope-intercept form $y = mx + c$.
3. Eliminate $m$ and $c$ using the known condition of tangency for the second conic, and replace $(h, k)$ with $(x, y)$.

---

## Card 12
- **Type:** application
- **Difficulty:** hard
- **Tags:** [normal-chords, locus, applications]
- **Source:** ali-5

**Front:**
Why does finding the midpoint locus of normal chords often lead to higher-degree algebraic curves (such as cubic or sextic equations)?

**Hint:**
Normal equations involve trigonometric functions like $\sec\theta$ and $\tan\theta$, whose elimination via $\sec^2\theta - \tan^2\theta = 1$ generates cubic powers in coordinate differences.

**Solution:**
**Answer:** Because normal conditions involve trigonometric parameters or third-degree slope relations, eliminating parameters or matching midpoint coordinates inherently produces higher-degree algebraic equations (e.g., degree 6 in coordinates, like $(y^2 - x^2)^3 = 4a^2 x^2 y^2$).

---

## Card 13
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [rectangular-hyperbola, standard-hyperbola, comparisons]
- **Source:** lesson-introduction

**Front:**
Compare the algebraic complexity of intersection problems involving standard hyperbolas $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ versus rectangular hyperbolas $xy = c^2$. Why is $xy = c^2$ often preferred in parametric locus problems?

**Hint:**
Rectangular hyperbola $xy = c^2$ uses a single rational parameter $t$, whereas standard hyperbolas involve trigonometric functions like $\sec\theta$ and $\tan\theta$.

**Solution:**
**Answer:** $xy = c^2$ uses a rational parameter $t$ where $x = ct, y = \frac{c}{t}$, making algebraic elimination and Vieta's formulas much simpler than trigonometric parameters $\sec\theta, \tan\theta$ used in standard hyperbolas.

---

## Card 14
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [circle, hyperbola, intersection, comparisons]
- **Source:** ali-1, ali-6

**Front:**
Compare the number of intersection points between a general circle and a hyperbola with the intersection points between a line and a hyperbola.

**Hint:**
Degree of circle is 2, degree of hyperbola is 2. Degree of line is 1.

**Solution:**
**Answer:** A line and a hyperbola intersect in at most 2 points (or 1 if asymptotic/tangent), whereas a circle and a hyperbola intersect in at **four** points (since combining their equations yields a quartic fourth-degree polynomial).

---

## Card 15
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [vieta-formulas, common-mistakes, traps]
- **Source:** ali-1

**Front:**
**Trap:** When setting up a quartic equation in $t$ by substituting $x = ct, y = \frac{c}{t}$ into a circle equation, what common error do students make with the coefficient of $t^4$?

**Hint:**
Check what happens when clearing denominators by multiplying the entire rational equation by $t^2$.

**Solution:**
**Answer:** Students sometimes forget that terms like $x^2$ contribute $c^2 t^2$, which when multiplied by $t^2$ (from clearing $\frac{c^2}{t^2}$) gives $c^2 t^4$. Missing terms or incorrect degree expansions lead to wrong coefficient ratios in Vieta's formulas.

---

## Card 16
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [midpoint-locus, common-mistakes, traps]
- **Source:** ali-4

**Front:**
**Trap:** When applying the tangency condition $c^2 = a^2 m^2 - b^2$ for a hyperbola, why must you be extremely careful with the sign of $-b^2$ compared to the ellipse condition $c^2 = a^2 m^2 + b^2$?

**Hint:**
Ellipse and hyperbola have opposite signs in their standard equations and tangency conditions.

**Solution:**
**Answer:** Mixing up the ellipse tangency condition ($+b^2$) with the hyperbola tangency condition ($-b^2$) is a frequent error that ruins the entire locus equation. For a hyperbola $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$, the tangency condition is $c^2 = a^2 m^2 - b^2$.

---

## Card 17
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [hyperbola, asymptotes, geometry, diagrams]
- **Source:** lesson-introduction

**Front:**
In advanced hyperbola diagrams, why are asymptotes and auxiliary circles crucial visual aids for intersection and tangency problems?

**Hint:**
Asymptotes bound the branches of the hyperbola and provide directional limits, while auxiliary circles link standard coordinates to eccentric angles.

**Solution:**
**Answer:** Asymptotes establish the directional bounds and asymptotic angles of the hyperbola, helping verify whether intersection chords lie within specific branches or cross between them.

---

## Card 18
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [rectangular-hyperbola, intersection, diagrams]
- **Source:** ali-1

**Front:**
When a circle intersects a rectangular hyperbola at four distinct points, what does the geometric configuration of the four intersection points typically look like on a standard Cartesian plot?

**Hint:**
Consider how four points on branches of $xy = c^2$ can be intercepted symmetrically by a circular arc.

**Solution:**
**Answer:** The four points lie distributed across different quadrants (or branches) of the rectangular hyperbola, with their parametric values $t_1, t_2, t_3, t_4$ multiplying to $1$.

---

## Card 19
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [rectangular-hyperbola, circle, JEE-questions, quiz]
- **Source:** ali-1

**Front:**
**Multiple Choice:** If a circle intersects the rectangular hyperbola $xy = c^2$ in four points with parameters $t_1, t_2, t_3, t_4$, what is $t_1 t_2 t_3 t_4$?
(A) $1$
(B) $-1$
(C) $c^2$
(D) $0$

**Hint:**
Form the quartic in $t$ by substituting $x = ct, y = \frac{c}{t}$ into the circle equation.

**Solution:**
**Answer:** Option (A).
Detailed steps:
1. Substitute $x = ct, y = \frac{c}{t}$ into $x^2 + y^2 + 2gx + 2fy + k = 0$.
2. Multiply by $t^2$ to get $c^2 t^4 + 2gct^3 + kt^2 + 2fct + c^2 = 0$.
3. Product of roots $t_1 t_2 t_3 t_4 = \frac{c^2}{c^2} = 1$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [centroid, circle, hyperbola, JEE-questions, quiz]
- **Source:** ali-6

**Front:**
**Multiple Choice:** A circle with centre $(h, k)$ cuts $x^2 - y^2 = 9a^2$ at four points $P, Q, R, S$. What is the locus of the centroid of $\triangle PQR$?
(A) $\left(x - \frac{2h}{3}\right)^2 - \left(y - \frac{2k}{3}\right)^2 = a^2$
(B) $\left(x - \frac{2h}{3}\right)^2 + \left(y - \frac{2k}{3}\right)^2 = a^2$
(C) $\left(x - \frac{h}{3}\right)^2 - \left(y - \frac{k}{3}\right)^2 = 9a^2$
(D) $(x - 2h)^2 - (y - 2k)^2 = 9a^2$

**Hint:**
Use $x_1+x_2+x_3+x_4 = 2h$ to express the fourth point $S$ in terms of the centroid $(\alpha, \beta)$ of $\triangle PQR$.

**Solution:**
**Answer:** Option (A).
Detailed steps:
1. Sum of $x$-coordinates is $2h$, so $x_4 = 2h - 3\alpha$. Similarly $y_4 = 2k - 3\beta$.
2. Substituting $S(x_4, y_4)$ into $x^2 - y^2 = 9a^2$ yields $(2h - 3\alpha)^2 - (2k - 3\beta)^2 = 9a^2$.
3. Dividing by $9$ gives $\left(x - \frac{2h}{3}\right)^2 - \left(y - \frac{2k}{3}\right)^2 = a^2$.
