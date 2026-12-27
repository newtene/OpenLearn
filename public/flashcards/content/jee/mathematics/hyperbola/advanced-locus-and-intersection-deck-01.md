---
deckId: "jee-mathematics-hyperbola-advanced-locus-and-intersection-deck-01"
lessonId: "jee-mathematics-hyperbola-advanced-locus-and-intersection"
title: "Advanced Locus and Intersection Problems - Deck 1"
subject: "Mathematics"
chapter: "Hyperbola"
description: "Core concepts, formulas, and derivations covering asymptotes, conjugate hyperbolas, and tangent properties on hyperbolas."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [asymptotes, hyperbola, definitions]
- **Source:** lesson-introduction

**Front:**
What is an asymptote to a hyperbola, and how is the combined equation of the pair of asymptotes related to the standard hyperbola $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$?

**Hint:**
Think of the lines approached by the hyperbola at infinity and how their equation differs from the standard hyperbola equation by a constant.

**Solution:**
**Answer:** An asymptote is a straight line that a hyperbola approaches infinitely closely as a point on the curve moves to infinity. The combined equation of the pair of asymptotes for $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ is $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 0$, which differs from the hyperbola equation only by the constant $1$ (replacing $1$ with $0$).

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [conjugate-hyperbola, asymptotes, definitions]
- **Source:** lesson-asymptotes

**Front:**
What is a conjugate hyperbola, and what structural relationship do a hyperbola $H = 0$, its pair of asymptotes $A = 0$, and its conjugate hyperbola $C = 0$ share regarding constant differences?

**Hint:**
Compare the constant terms in the equations $H = 0$, $A = 0$, and $C = 0$ when expressed in standard form.

**Solution:**
**Answer:** A conjugate hyperbola has its transverse and conjugate axes interchanged with the original hyperbola. If the hyperbola is $H = 0$, its pair of asymptotes is $A = H + \lambda = 0$, and its conjugate hyperbola is $C = H + 2\lambda = 0$, meaning the asymptotes lie exactly midway in constant offset between the hyperbola and its conjugate.

---

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [principal-axes, asymptotes, definitions]
- **Source:** lesson-asymptotes

**Front:**
What geometric role do the angle bisectors of the asymptotes of a hyperbola play with respect to the hyperbola itself?

**Hint:**
Consider the symmetry axes of the standard hyperbola relative to its asymptotes $y = \pm \frac{b}{a}x$.

**Solution:**
**Answer:** The angle bisectors of the two asymptotes are the transverse and conjugate axes (collectively called the principal axes) of the hyperbola.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [asymptotes, equations, formulas]
- **Source:** lesson-asymptotes

**Front:**
Given a general second-degree hyperbola equation $ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0$, what condition must the coefficients satisfy for $ax^2 + 2hxy + by^2 + 2gx + 2fy + (c + \lambda) = 0$ to represent its pair of asymptotes?

**Hint:**
The second-degree homogeneous part remains unchanged for asymptotes; the constant term is adjusted so the determinant vanishes.

**Solution:**
**Answer:** The constant $\lambda$ is chosen such that the discriminant determinant of the combined lines equals zero:
$$\Delta = abc + 2fgh - af^2 - bg^2 - ch^2 = 0$$
where $c$ is replaced by $c + \lambda$.

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [tangent, asymptotes, intercepts, formulas]
- **Source:** lesson-tangent-intercepts

**Front:**
If a tangent at point $P(a\sec\theta, b\tan\theta)$ on $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ intersects the asymptotes at points $Q$ and $R$, what are the coordinates of $Q$ and $R$?

**Hint:**
Substitute the asymptote condition $\frac{y}{b} = \pm \frac{x}{a}$ into the tangent equation $\frac{x}{a}\sec\theta - \frac{y}{b}\tan\theta = 1$.

**Solution:**
**Answer:** The intersection points are:
$$Q \equiv \left(\frac{a}{\sec\theta - \tan\theta}, \frac{b}{\sec\theta - \tan\theta}\right), \quad R \equiv \left(\frac{a}{\sec\theta + \tan\theta}, \frac{-b}{\sec\theta + \tan\theta}\right)$$

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [tangent, asymptotes, product-of-lengths, formulas]
- **Source:** lesson-tangent-intercepts

**Front:**
What is the product of the distances $CQ \cdot CR$ from the centre $C$ of the hyperbola to the intersection points $Q$ and $R$ of any tangent with the asymptotes?

**Hint:**
Compute the distance squared from origin $(0,0)$ to $Q$ and $R$ using the coordinates from the previous card and simplify using $\sec^2\theta - \tan^2\theta = 1$.

**Solution:**
**Answer:**
$$CQ \cdot CR = a^2 + b^2$$
This product is a constant independent of the point of contact $\theta$.

---

## Card 7
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [asymptotes, standard-equation, derivations]
- **Source:** example-1

**Front:**
Outline the derivation steps to find the standard hyperbola equation given its asymptotes $\sqrt{5}x \pm y = 0$ and passing point $(-\sqrt{3}, 3)$.

**Hint:**
Relate the asymptote ratio $\frac{b}{a}$ to $\sqrt{5}$, set $b^2 = 5a^2$, and substitute the given point into $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$.

**Solution:**
**Answer:** 
1. Asymptotes $y = \pm \sqrt{5}x$ imply $\frac{b}{a} = \sqrt{5} \implies b^2 = 5a^2$.
2. Substitute $(-\sqrt{3}, 3)$ into $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ to get $\frac{3}{a^2} - \frac{9}{5a^2} = 1$.
3. Solve for $a^2 = \frac{6}{5}$ and $b^2 = 6$, yielding $5x^2 - y^2 = 6$.

---

## Card 8
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [tangent, asymptotes, product-of-lengths, derivations]
- **Source:** example-3

**Front:**
Derive $CQ \cdot CR = a^2 + b^2$ for the tangent at $P(a\sec\theta, b\tan\theta)$ meeting the asymptotes at $Q$ and $R$.

**Hint:**
Find $CQ^2 = x_Q^2 + y_Q^2$ and $CR^2 = x_R^2 + y_R^2$ using parametric forms and factor $\sec\theta \pm \tan\theta$.

**Solution:**
**Answer:**
1. $Q = \left(\frac{a}{\sec\theta - \tan\theta}, \frac{b}{\sec\theta - \tan\theta}\right)$, so $CQ^2 = \frac{a^2 + b^2}{(\sec\theta - \tan\theta)^2}$.
2. $R = \left(\frac{a}{\sec\theta + \tan\theta}, \frac{-b}{\sec\theta + \tan\theta}\right)$, so $CR^2 = \frac{a^2 + b^2}{(\sec\theta + \tan\theta)^2}$.
3. Multiplying gives $CQ \cdot CR = \frac{a^2 + b^2}{\sec^2\theta - \tan^2\theta} = a^2 + b^2$ since $\sec^2\theta - \tan^2\theta = 1$.

---

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [asymptotes, general-conic, applications]
- **Source:** example-2

**Front:**
How do you find the individual linear equations of the asymptotes from the combined second-degree equation $ax^2 + 2hxy + by^2 + 2gx + 2fy + (c + \lambda) = 0$ after determining $\lambda$?

**Hint:**
Factorise the homogeneous second-degree part and equate the linear factors plus constants to zero.

**Solution:**
**Answer:** 
1. Once $\lambda$ is found, substitute it into the combined equation to get a factorisable second-degree expression.
2. Factor the principal quadratic part $ax^2 + 2hxy + by^2$ into two linear terms $(l_1 x + m_1 y)(l_2 x + m_2 y)$.
3. Write the combined equation as $(l_1 x + m_1 y + p)(l_2 x + m_2 y + q) = 0$ and compare coefficients to find $p$ and $q$.

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [conjugate-hyperbola, applications]
- **Source:** example-2

**Front:**
If the hyperbola is $H = ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0$ and the combined asymptotes equation is $A = H + \lambda = 0$, what is the exact algebraic relation for the conjugate hyperbola $C = 0$?

**Hint:**
Recall that the conjugate hyperbola lies symmetrically opposite to the original hyperbola across the asymptotes.

**Solution:**
**Answer:** 
$$C = H + 2\lambda = 0$$
This is obtained by doubling the constant offset $\lambda$ used to form the asymptotes.

---

## Card 11
- **Type:** application
- **Difficulty:** hard
- **Tags:** [principal-axes, asymptotes, applications]
- **Source:** example-2

**Front:**
Once the two asymptotes $L_1 = 0$ and $L_2 = 0$ of a general hyperbola are known in Cartesian coordinates, how are the equations of the principal axes determined?

**Hint:**
Use the angle bisector formula between two intersecting straight lines.

**Solution:**
**Answer:** The principal axes are the angle bisectors of the asymptotes, given by:
$$\frac{L_1}{\sqrt{a_1^2 + b_1^2}} = \pm \frac{L_2}{\sqrt{a_2^2 + b_2^2}}$$
These two bisectors are mutually perpendicular and intersect at the centre of the hyperbola.

---

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [tangent, midpoint, chord, applications]
- **Source:** lesson-introduction

**Front:**
How does the $T = S_1$ formula simplify finding the chord of a hyperbola when its midpoint is given?

**Hint:**
Substitute the midpoint coordinates $(x_1, y_1)$ into the expression obtained by replacing $x^2 \to x x_1$, $xy \to \frac{x y_1 + y x_1}{2}$, etc.

**Solution:**
**Answer:** The equation $T = S_1$ instantly yields the unique chord of the hyperbola whose midpoint is $(x_1, y_1)$, avoiding the need to parameterize endpoints or solve simultaneous quadratics.

---

## Card 13
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [hyperbola, ellipse, asymptotes, comparisons]
- **Source:** lesson-asymptotes

**Front:**
What is the fundamental geometric difference between an ellipse and a hyperbola regarding the existence of asymptotes?

**Hint:**
Examine whether a conic can approach a straight line without intersecting it as distance from the centre goes to infinity.

**Solution:**
**Answer:** A hyperbola has two real distinct asymptotes that it approaches asymptotically at infinity, whereas an ellipse is a bounded closed curve and possesses no real asymptotes.

---

## Card 14
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [hyperbola, conjugate-hyperbola, comparisons]
- **Source:** lesson-asymptotes

**Front:**
Compare the eccentricity $e$ of a standard hyperbola $H = 0$ and the eccentricity $e'$ of its conjugate hyperbola $C = 0$. What is the relation between $e$ and $e'$?

**Hint:**
Use $b^2 = a^2(e^2 - 1)$ for $H$ and $a^2 = b^2(e'^2 - 1)$ for $C$, then sum their reciprocals squared.

**Solution:**
**Answer:** While $H$ and $C$ share the same asymptotes and centre, their eccentricities satisfy the universal relation:
$$\frac{1}{e^2} + \frac{1}{e'^2} = 1$$

---

## Card 15
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [asymptotes, common-mistakes, traps]
- **Source:** example-2

**Front:**
**Trap:** When finding $\lambda$ for the asymptotes of $ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0$, why is setting $\Delta = 0$ with $c$ replaced by $c + \lambda$ mandatory instead of just dropping the constant term $c$?

**Hint:**
Dropping the constant term $c$ gives a pair of intersecting lines through the origin, not the actual asymptotes which pass through the centre of the hyperbola.

**Solution:**
**Answer:** Setting $\Delta = 0$ for $H + \lambda = 0$ ensures the new conic represents a degenerate pair of straight lines *passing through the true centre* of the hyperbola (which may be shifted from the origin), whereas setting $c = 0$ incorrectly forces the asymptotes through the origin $(0,0)$.

---

## Card 16
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [tangent, asymptotes, common-mistakes, traps]
- **Source:** lesson-tangent-intercepts

**Front:**
**Trap:** When calculating $CQ \cdot CR$ where $Q$ and $R$ are tangent intercepts on the asymptotes, can this product ever be negative for a standard hyperbola?

**Hint:**
Check whether $a^2 + b^2$ can be negative for real $a$ and $b$.

**Solution:**
**Answer:** No. Since $a^2 > 0$ and $b^2 > 0$ for a real standard hyperbola, $CQ \cdot CR = a^2 + b^2$ is strictly positive and never negative.

---

## Card 17
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [asymptotes, conjugate-hyperbola, diagrams]
- **Source:** lesson-asymptotes

**Front:**
Describe the relative geometric orientation of a hyperbola and its conjugate hyperbola with respect to their shared asymptotes as shown in standard coordinate geometry diagrams.

**Hint:**
Think of how the transverse axis of one becomes the conjugate axis of the other, bounded within the four sectors formed by the intersecting asymptotes.

**Solution:**
**Answer:** 
- **Asset:** assets/conjugate-hyperbolas.webp
- The hyperbola and its conjugate occupy vertically and horizontally opposite angular sectors formed by the intersecting asymptotes, sharing the exact same asymptotes as common boundaries.

---

## Card 18
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [hyperbola, centre, foci, directrices, diagrams]
- **Source:** lesson-tangent-intercepts

**Front:**
What key structural elements of a standard hyperbola are displayed alongside its asymptotes in standard geometric diagrams like `assets/hyperbola-asymptotes.webp`?

**Hint:**
Recall the primary locus features of conics: centre, foci, vertices, and directrices.

**Solution:**
**Answer:** 
- **Asset:** assets/hyperbola-asymptotes.webp
- The diagram highlights the hyperbola branches, centre $C$, foci $S, S'$, directrices, and the dashed asymptote lines converging at the centre.

---

## Card 19
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [asymptotes, tangent, JEE-questions, quiz]
- **Source:** ali-3

**Front:**
**Multiple Choice:** If the tangent at any point on $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ meets its asymptotes at $Q$ and $R$, and $C$ is the centre, then $CQ \cdot CR$ equals:
(A) $a^2 - b^2$
(B) $a^2 + b^2$
(C) $2ab$
(D) $\sqrt{a^2 + b^2}$

**Hint:**
Use parametric coordinates $P(a\sec\theta, b\tan\theta)$ and evaluate intersection lengths with $\frac{x}{a} \pm \frac{y}{b} = 0$.

**Solution:**
**Answer:** Option (B).
Detailed steps:
1. Tangent at $(a\sec\theta, b\tan\theta)$ gives $Q, R$ on asymptotes.
2. Distance product simplifies to $\frac{a^2 + b^2}{\sec^2\theta - \tan^2\theta} = a^2 + b^2$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [asymptotes, general-conic, JEE-questions, quiz]
- **Source:** ali-2

**Front:**
**Multiple Choice:** Find the equation of the standard hyperbola passing through $(-\sqrt{3}, 3)$ whose asymptotes are $\sqrt{5}x \pm y = 0$:
(A) $5x^2 - y^2 = 6$
(B) $x^2 - 5y^2 = 6$
(C) $5x^2 - y^2 = 12$
(D) $5y^2 - x^2 = 6$

**Hint:**
Match $\frac{b}{a} = \sqrt{5}$ from the asymptotes, then substitute $(-\sqrt{3}, 3)$ into $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$.

**Solution:**
**Answer:** Option (A).
Detailed steps:
1. $b^2 = 5a^2$ from asymptotes.
2. Substitute $(-\sqrt{3}, 3)$ into $\frac{3}{a^2} - \frac{9}{5a^2} = 1 \implies a^2 = \frac{6}{5}, b^2 = 6$.
3. Conic equation: $5x^2 - y^2 = 6$.
