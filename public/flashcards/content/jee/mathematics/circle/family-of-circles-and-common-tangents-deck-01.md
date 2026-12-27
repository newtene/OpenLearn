---
deckId: "jee-mathematics-circle-family-of-circles-and-common-tangents-deck-01"
lessonId: "jee-mathematics-circle-family-of-circles-and-common-tangents"
title: "Family of Circles and Common Tangents - Deck 1"
subject: "Mathematics"
chapter: "Circle"
description: "Core concepts, concentric circles, intersection-based families, and circle-line families with rigorous worked examples."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [family-of-circles, concentric-circles, basics]
- **Source:** lesson-notes-part1

**Front:** What is the fundamental concept behind a "family of circles" in coordinate geometry, and why is it useful compared to solving three simultaneous equations?

**Hint:** Think about how an arbitrary parameter $\lambda$ replaces solving for $g$, $f$, and $c$.

**Solution:**
**Answer:** A family of circles is an infinite set of circles sharing a common geometric property, represented by a single equation containing an arbitrary parameter $\lambda$. Instead of solving three simultaneous equations for $g$, $f$, and $c$ in the general form $x^2 + y^2 + 2gx + 2fy + c = 0$, the family approach allows you to impose a shared property instantly and determine $\lambda$ using just one extra condition.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [concentric-circles, family-of-circles, radius]
- **Source:** lesson-notes-part1

**Front:** Write down the general equation for the family of circles concentric with a given circle $x^2 + y^2 + 2gx + 2fy + c = 0$, and state the condition for it to represent a real circle.

**Hint:** Concentric circles share the exact centre $(-g, -f)$ and differ only in their constant term.

**Solution:**
**Answer:** The family equation is $x^2 + y^2 + 2gx + 2fy + \lambda = 0$, where $\lambda \in \mathbb{R}$ is the parameter. For this to represent a real circle, the radius squared $g^2 + f^2 - \lambda$ must be strictly positive, which means the condition is $\lambda < g^2 + f^2$.

---

## Card 3
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [family-of-circles, intersection, S1-lambda-S2]
- **Source:** lesson-notes-part1

**Front:** Derive why the equation $S_1 + \lambda S_2 = 0$ (where $\lambda \ne -1$) represents the family of circles passing through the intersection points of two circles $S_1 = 0$ and $S_2 = 0$.

**Hint:** Check the coefficients of $x^2$ and $y^2$ and evaluate the expression at an intersection point $P(x_0, y_0)$.

**Solution:**
**Answer:** 
1. Let $S_1 \equiv x^2 + y^2 + 2g_1 x + 2f_1 y + c_1 = 0$ and $S_2 \equiv x^2 + y^2 + 2g_2 x + 2f_2 y + c_2 = 0$.
2. Expanding $S_1 + \lambda S_2 = 0$ yields $(1+\lambda)x^2 + (1+\lambda)y^2 + \dots = 0$. Since $\lambda \ne -1$, coefficients of $x^2$ and $y^2$ are equal and non-zero with no $xy$ term, forming a circle.
3. If $P(x_0, y_0)$ is an intersection point, $S_1(x_0, y_0) = 0$ and $S_2(x_0, y_0) = 0$, so $S_1 + \lambda S_2 = 0 + \lambda(0) = 0$, proving all circles in the family pass through $P$.

---

## Card 4
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [family-of-circles, radical-axis, restrictions]
- **Source:** lesson-notes-part1

**Front:** In the family of circles $S_1 + \lambda S_2 = 0$, why is the restriction $\lambda \ne -1$ mandatory, and what geometric curve does $S_1 - S_2 = 0$ represent?

**Hint:** What happens to the second-degree terms $x^2$ and $y^2$ when $\lambda = -1$?

**Solution:**
**Answer:** When $\lambda = -1$, the equation becomes $S_1 - S_2 = 0$. The $x^2$ and $y^2$ terms cancel out completely, reducing the equation to a linear equation in $x$ and $y$. Therefore, $\lambda = -1$ yields the **radical axis** (the straight line passing through the points of intersection), not a circle.

---

## Card 5
- **Type:** application
- **Difficulty:** medium
- **Tags:** [family-of-circles, common-chord, diameter]
- **Source:** example-1

**Front:** If two circles $S_1 = 0$ and $S_2 = 0$ intersect at $A$ and $B$, how do you set up the family of circles to find the unique circle that has the common chord $AB$ as its diameter?

**Hint:** Use the radical axis $S_1 - S_2 = 0$ as the line of centres, and ensure the centre of $S_1 + \lambda(S_2 - S_1) = 0$ lies on $S_2 - S_1 = 0$.

**Solution:**
**Answer:** 
1. Write the family as $S_1 + \lambda(S_2 - S_1) = 0$, where $S_2 - S_1 = 0$ is the line $AB$ (radical axis).
2. Find the centre coordinates of this family circle in terms of $\lambda$.
3. Since $AB$ is a diameter, the centre must lie on the line $AB$. Substitute the centre into $S_2 - S_1 = 0$ to solve for $\lambda$.

---

## Card 6
- **Type:** application
- **Difficulty:** hard
- **Tags:** [family-of-circles, orthogonality, circle-intersection]
- **Source:** example-2

**Front:** Outline the strategy to find a circle passing through the intersection points of two circles $S_1 = 0$ and $S_2 = 0$ and intersecting a third circle $S_3 = 0$ orthogonally.

**Hint:** Express the family as $S_1 + \lambda(S_2 - S_1) = 0$, extract $g, f, c$, and apply the orthogonality condition with $S_3$.

**Solution:**
**Answer:** 
1. Set up the family of circles through the intersection of $S_1$ and $S_2$ as $S_1 + \lambda(S_2 - S_1) = 0$ and simplify to standard form to find $g_1, f_1, c_1$ in terms of $\lambda$.
2. Extract $g_2, f_2, c_2$ from the orthogonal target circle $S_3 = 0$.
3. Apply the orthogonality condition $2g_1g_2 + 2f_1f_2 = c_1 + c_2$ to solve for $\lambda$.

---

## Card 7
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [circle-line, family-of-circles, intersection]
- **Source:** lesson-notes-part2

**Front:** What does the equation $S + \lambda L = 0$ represent geometrically, where $S = 0$ is a circle and $L = 0$ is a straight line?

**Hint:** Think of a line as a limiting circle of infinite radius intersecting $S = 0$ at two points.

**Solution:**
**Answer:** The equation $S + \lambda L = 0$ represents the **family of circles passing through the two points of intersection** of the circle $S = 0$ and the line $L = 0$ (assuming the line intersects the circle in two real points).

---

## Card 8
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [two-point-form, family-of-circles, diameter-form]
- **Source:** lesson-notes-part2

**Front:** Write the standard formula for the family of circles passing through two fixed points $(x_1, y_1)$ and $(x_2, y_2)$ using the diameter form and the line joining them.

**Hint:** Combine the circle with $AB$ as diameter and the linear equation $L = 0$ of line $AB$.

**Solution:**
**Answer:** The family equation is:
$$(x - x_1)(x - x_2) + (y - y_1)(y - y_2) + \lambda L = 0$$
where $L \equiv (y - y_1)(x_2 - x_1) - (x - x_1)(y_2 - y_1) = 0$ is the equation of the line passing through $(x_1, y_1)$ and $(x_2, y_2)$.

---

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [two-point-form, radius-condition, family-of-circles]
- **Source:** example-3

**Front:** A circle passes through $A(1, 1)$ and $B(0, 3)$ with radius $\sqrt{\frac{5}{2}}$. How do you determine $\lambda$ after setting up the two-point family equation?

**Hint:** Expand the family equation to find $g, f, c$ in terms of $\lambda$, then use $g^2 + f^2 - c = r^2$.

**Solution:**
**Answer:** 
1. Write the family using diameter form and line $AB$: $(x-1)x + (y-1)(y-3) + \lambda(2x + y - 3) = 0$.
2. Collect coefficients to express $g$, $f$, and $c$ as linear functions of $\lambda$.
3. Substitute into $g^2 + f^2 - c = \frac{5}{2}$, solve the resulting quadratic equation in $\lambda$, and obtain the circle(s).

---

## Card 10
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [tangent-family, point-circle, line-contact]
- **Source:** lesson-notes-part2

**Front:** Explain how the point-circle concept is used to construct the family of circles touching a given line $L = 0$ at a specific point $(x_1, y_1)$.

**Hint:** What is the equation of a circle of radius zero centred at $(x_1, y_1)$?

**Solution:**
**Answer:** A circle of zero radius (point circle) at $(x_1, y_1)$ is given by $(x - x_1)^2 + (y - y_1)^2 = 0$, which touches the line $L = 0$ at $(x_1, y_1)$ with multiplicity 2 (tangency). Adding $\lambda L = 0$ to this point circle yields the family $(x - x_1)^2 + (y - y_1)^2 + \lambda L = 0$, representing all circles tangent to $L = 0$ at $(x_1, y_1)$.

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [tangent-family, axis-touch, family-of-circles]
- **Source:** example-4

**Front:** How do you set up the family of circles touching the $x$-axis at the point $(3, 0)$ without needing an arbitrary linear term for the line?

**Hint:** The $x$-axis equation is $y = 0$, and the point of contact is $(3, 0)$.

**Solution:**
**Answer:** Since the $x$-axis is $y = 0$ and the point of contact is $(3, 0)$, substituting into $(x - x_1)^2 + (y - y_1)^2 + \lambda L = 0$ gives:
$$(x - 3)^2 + y^2 + \lambda y = 0$$
This directly models any circle touching $y = 0$ at $(3, 0)$ with a single parameter $\lambda$.

---

## Card 12
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [common-tangents, DCT, TCT, definitions]
- **Source:** lesson-notes-part3

**Front:** What is the difference between Direct Common Tangents (DCT) and Transverse Common Tangents (TCT) to two circles in terms of circle placement and intersection points?

**Hint:** Consider whether the circles lie on the same side or opposite sides of the tangent line.

**Solution:**
**Answer:** 
- **Direct Common Tangents (DCT):** Both circles lie on the same side of the tangent. When extended, they intersect at the external homothetic centre $P$, dividing $C_1C_2$ externally in the ratio $r_1 : r_2$.
- **Transverse Common Tangents (TCT):** The circles lie on opposite sides of the tangent. They intersect at the internal homothetic centre $T$, dividing $C_1C_2$ internally in the ratio $r_1 : r_2$.

---

## Card 13
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [homothetic-centers, section-formula, common-tangents]
- **Source:** lesson-notes-part3

**Front:** Write the coordinate formulas for the external homothetic centre $P$ (DCT intersection) and internal homothetic centre $T$ (TCT intersection) given two circle centres $C_1(x_1, y_1), C_2(x_2, y_2)$ and radii $r_1, r_2$.

**Hint:** Use external division for $P$ ($r_1 - r_2$) and internal division for $T$ ($r_1 + r_2$).

**Solution:**
**Answer:**
- External centre $P$ (DCT intersection, for $r_1 \ne r_2$):
$$P \equiv \left(\frac{r_1 x_2 - r_2 x_1}{r_1 - r_2},\; \frac{r_1 y_2 - r_2 y_1}{r_1 - r_2}\right)$$
- Internal centre $T$ (TCT intersection):
$$T \equiv \left(\frac{r_1 x_2 + r_2 x_1}{r_1 + r_2},\; \frac{r_1 y_2 + r_2 y_1}{r_1 + r_2}\right)$$

---

## Card 14
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [tangent-count, center-distance, five-cases]
- **Source:** lesson-notes-part3

**Front:** Summarize the 5 geometric relative positions of two circles based on the distance between centres $d = |C_1C_2|$ and their radii $r_1, r_2$ (assuming $r_1 \ge r_2$).

**Hint:** Compare $d$ with $r_1 + r_2$, $r_1 - r_2$, and $0$.

**Solution:**
**Answer:**
1. $d > r_1 + r_2$: Completely outside ($4$ tangents: $2$ DCT, $2$ TCT).
2. $d = r_1 + r_2$: Touch externally ($3$ tangents: $2$ DCT, $1$ TCT).
3. $r_1 - r_2 < d < r_1 + r_2$: Intersect at two points ($2$ tangents: $2$ DCT, $0$ TCT).
4. $d = r_1 - r_2$: Touch internally ($1$ tangent: $1$ DCT, $0$ TCT).
5. $d < r_1 - r_2$: One inside the other ($0$ tangents).

---

## Card 15
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [touching-circles, distance-condition, algebra]
- **Source:** example-5

**Front:** Prove the condition for two circles $x^2 + y^2 + 2ax + c^2 = 0$ and $x^2 + y^2 + 2by + c^2 = 0$ to touch each other in terms of $a, b,$ and $c$.

**Hint:** Find centres $C_1(-a, 0), C_2(0, -b)$, radii $\sqrt{a^2-c^2}, \sqrt{b^2-c^2}$, and set $|C_1C_2| = |r_1 \pm r_2|$.

**Solution:**
**Answer:** 
1. $C_1 = (-a, 0), r_1 = \sqrt{a^2-c^2}$ and $C_2 = (0, -b), r_2 = \sqrt{b^2-c^2}$.
2. Distance $d = \sqrt{a^2 + b^2}$.
3. Setting $d = |r_1 \pm r_2|$, squaring twice to eliminate square roots gives:
$$(a^2 + b^2)c^2 = a^2 b^2 \implies \frac{1}{a^2} + \frac{1}{b^2} = \frac{1}{c^2}$$

---

## Card 16
- **Type:** application
- **Difficulty:** hard
- **Tags:** [external-touch, radius-calculation, circle-problem]
- **Source:** example-6

**Front:** A circle $C$ has centre $(1, 1)$ and radius $1$. A variable circle $T$ centred at $(0, y)$ passes through the origin and touches $C$ externally. Find the value of its radius $r_2$.

**Hint:** The centre of $T$ is $(0, y)$ and it passes through $(0, 0)$, so $r_2 = |y|$. Use $|C_1C_2| = r_1 + r_2$.

**Solution:**
**Answer:** 
1. $C_1 = (1, 1), r_1 = 1$. Centre $C_2 = (0, y)$, radius $r_2 = |y|$.
2. For external touch, $\sqrt{(1 - 0)^2 + (1 - y)^2} = 1 + |y|$.
3. For $y > 0$, $1 + (1 - y)^2 = (1 + y)^2 \implies 2 - 2y = 1 + 2y \implies y = \frac{1}{4}$.
4. Thus, the radius of $T$ is $\frac{1}{4}$.

---

## Card 17
- **Type:** application
- **Difficulty:** hard
- **Tags:** [common-tangents, external-division, straight-line]
- **Source:** example-7

**Front:** Outline the steps to find the equation of a direct common tangent to two non-intersecting circles $C_1$ and $C_2$ using the external homothetic centre $P$.

**Hint:** Find $P$ using external division, write the line pencil through $P$, and enforce $p = r_1$.

**Solution:**
**Answer:** 
1. Determine centres $C_1, C_2$ and radii $r_1, r_2$.
2. Compute the external division point $P$ of $C_1C_2$ in ratio $r_1 : r_2$.
3. Write the equation of any line passing through $P$ with slope $m$: $y - y_P = m(x - x_P)$.
4. Apply the perpendicular distance condition from $C_1$ equal to $r_1$ to solve for $m$.

---

## Card 18
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [common-tangents-count, touching-cases, trap]
- **Source:** lesson-notes-part3

**Front:** Why do two externally touching circles have exactly 3 distinct real common tangents instead of 4? Explain which tangents coincide and where.

**Hint:** Look at the transverse common tangents when the distance between centres equals $r_1 + r_2$.

**Solution:**
**Answer:** When two circles touch externally ($|C_1C_2| = r_1 + r_2$), the two direct common tangents remain distinct and real ($2$). However, the two transverse common tangents merge into a single line passing perpendicularly through the exact point of contact. Thus, the total number of distinct real common tangents is $2 + 1 = 3$.

---

## Card 19
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [radical-axis, coefficient-normalization, trap]
- **Source:** common-mistakes

**Front:** What critical algebraic error do students frequently make when finding the radical axis $S_1 - S_2 = 0$ of two circles?

**Hint:** Check the leading coefficients of $x^2$ and $y^2$ in both circle equations.

**Solution:**
**Answer:** Students often subtract $S_2 = 0$ from $S_1 = 0$ directly without ensuring that the coefficients of $x^2$ and $y^2$ are both exactly $1$. If the equations are given as $2x^2 + 2y^2 + \dots = 0$, you must divide the entire equation by $2$ first to normalize the leading coefficients before computing $S_1 - S_2 = 0$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [homothetic-center, transverse-tangents, self-test]
- **Source:** quiz-adaptation-fcc-2

**Front:** Two circles have centres $C_1(0, 0)$ and $C_2(5, 0)$ with radii $r_1 = 2$ and $r_2 = 3$. What are the coordinates of the point $T$ where their transverse common tangents intersect?

**Hint:** Transverse common tangents intersect at the internal homothetic centre $T$, dividing $C_1C_2$ internally in ratio $r_1 : r_2$.

**Solution:**
**Answer:** 
1. The internal division point formula is $T \equiv \left(\frac{r_1 x_2 + r_2 x_1}{r_1 + r_2},\; \frac{r_1 y_2 + r_2 y_1}{r_1 + r_2}\right)$.
2. Substituting $r_1 = 2, r_2 = 3, C_1(0,0), C_2(5,0)$:
$$T \equiv \left(\frac{2(5) + 3(0)}{2 + 3},\; \frac{2(0) + 3(0)}{2 + 3}\right) = (2, 0)$$
3. **Answer:** $(2, 0)$ (Option A).
