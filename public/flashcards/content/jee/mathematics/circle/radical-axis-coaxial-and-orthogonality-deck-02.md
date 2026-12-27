---
deckId: "jee-mathematics-circle-radical-axis-coaxial-and-orthogonality-deck-02"
lessonId: "jee-mathematics-circle-radical-axis-coaxial-and-orthogonality"
title: "Orthogonality of Circles"
subject: "Mathematics"
chapter: "Circle"
description: "Explore the orthogonality condition for two circles, angle of intersection, and circles orthogonal to three given circles."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** orthogonality, angle-of-intersection, right-angle
- **Source:** lesson-orthogonality

**Front:** What does it mean geometrically for two intersecting circles to be orthogonal?

**Hint:** Think about the angle between the tangent lines drawn at either point of intersection.

**Solution:**
**Answer:** Two circles are said to be orthogonal if the angle between their tangents at their point of intersection is a right angle ($90^\circ$).

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** orthogonality, condition, standard-form
- **Source:** lesson-orthogonality

**Front:** Given two circles in standard form $S_1 \equiv x^2 + y^2 + 2g_1x + 2f_1y + c_1 = 0$ and $S_2 \equiv x^2 + y^2 + 2g_2x + 2f_2y + c_2 = 0$, what is the exact condition for them to intersect orthogonally?

**Hint:** Relate the distance between their centres $C_1C_2$ to their radii $r_1, r_2$ using Pythagoras' theorem.

**Solution:**
**Answer:** The condition for orthogonality is $2g_1g_2 + 2f_1f_2 = c_1 + c_2$.

## Card 3
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** orthogonality, pythagoras-theorem, derivation
- **Source:** lesson-orthogonality

**Front:** Derive the orthogonality condition $2g_1g_2 + 2f_1f_2 = c_1 + c_2$ using the right-angled triangle formed by the two centres and an intersection point.

**Hint:** In $\triangle C_1PC_2$, $PC_1 = r_1$, $PC_2 = r_2$, and $C_1C_2^2 = r_1^2 + r_2^2$.

**Solution:**
**Answer:** Applying Pythagoras' theorem to $\triangle C_1PC_2$: $(g_1 - g_2)^2 + (f_1 - f_2)^2 = (g_1^2 + f_1^2 - c_1) + (g_2^2 + f_2^2 - c_2)$. Expanding and simplifying cancels the squared terms, yielding $2g_1g_2 + 2f_1f_2 = c_1 + c_2$.

## Card 4
- **Type:** trap
- **Difficulty:** medium
- **Tags:** orthogonality, normalization, trap
- **Source:** lesson-orthogonality

**Front:** What catastrophic error occurs if you apply the orthogonality formula $2g_1g_2 + 2f_1f_2 = c_1 + c_2$ directly to circles whose $x^2$ and $y^2$ coefficients are not $1$?

**Hint:** The radii and centre coordinates formulas depend entirely on leading coefficients being $1$.

**Solution:**
**Answer:** The coefficients $g, f, c$ are only valid when $x^2$ and $y^2$ have coefficient $1$. Failing to normalize first leads to completely incorrect $g, f, c$ values and a wrong orthogonality test.

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** angle-of-intersection, formula, general-circles
- **Source:** lesson-orthogonality

**Front:** What is the formula for the angle of intersection $\theta$ between two intersecting circles with radii $r_1, r_2$ and distance between centres $d = C_1C_2$?

**Hint:** Use the cosine rule in the triangle formed by $r_1, r_2,$ and $d$.

**Solution:**
**Answer:** The angle of intersection $\theta$ is given by $\cos\theta = \frac{r_1^2 + r_2^2 - d^2}{2r_1r_2}$, or equivalently in terms of coefficients: $\cos\theta = \frac{c_1 + c_2 - 2g_1g_2 - 2f_1f_2}{2\sqrt{g_1^2 + f_1^2 - c_1}\sqrt{g_2^2 + f_2^2 - c_2}}$.

## Card 6
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** orthogonality, concentric-circles, comparison
- **Source:** lesson-orthogonality

**Front:** Can two concentric circles intersect orthogonally? Why or why not?

**Hint:** Consider the distance between centres $d = 0$ and the orthogonality condition in terms of radii.

**Solution:**
**Answer:** No. For concentric circles, $d = 0$, so $r_1^2 + r_2^2 = d^2 \implies r_1^2 + r_2^2 = 0$, which is impossible for non-zero real radii.

## Card 7
- **Type:** application
- **Difficulty:** hard
- **Tags:** orthogonality, coaxial-system, property
- **Source:** lesson-orthogonality

**Front:** How does the radical axis of two circles relate to their points of intersection when they intersect orthogonally?

**Hint:** Where does the radical axis lie relative to the two circles?

**Solution:**
**Answer:** When two circles intersect orthogonally, the tangent to one circle at an intersection point passes through the centre of the other circle, and the radical axis passes through the intersection points (or is the common chord).

## Card 8
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** orthogonality, problem-solving, mcq-style
- **Source:** quiz-rco-2

**Front:** If $x^2 + y^2 + 2x + 4y + c = 0$ and $x^2 + y^2 - 4x + 2y + 6 = 0$ intersect orthogonally, find $c$.

**Hint:** Identify $g_1, f_1, c_1$ and $g_2, f_2, c_2$, then apply $2g_1g_2 + 2f_1f_2 = c_1 + c_2$.

**Solution:**
**Answer:** Here $g_1 = 1, f_1 = 2, c_1 = c$ and $g_2 = -2, f_2 = 1, c_2 = 6$. Applying $2(1)(-2) + 2(2)(1) = c + 6 \implies -4 + 4 = c + 6 \implies c = -6$.

## Card 9
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** orthogonality, origin, problem-solving
- **Source:** quiz-rco-5

**Front:** Find the circle passing through $(0, 0)$ and orthogonal to both $x^2 + y^2 - 2x + 4y + 1 = 0$ and $x^2 + y^2 + 4x - 2y + 3 = 0$.

**Hint:** Let the circle be $x^2 + y^2 + 2gx + 2fy + c = 0$. Passing through $(0,0)$ gives $c = 0$. Apply orthogonality twice.

**Solution:**
**Answer:** Setting $c = 0$ and applying orthogonality to both circles gives $-2g + 4f = 1$ and $4g - 2f = 3$. Solving yields $g = 7/6, f = 5/6$, leading to $3x^2 + 3y^2 + 7x + 5y = 0$.

## Card 10
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** orthogonality, radical-centre, problem-solving
- **Source:** quiz-rco-6

**Front:** Find the equation of the circle orthogonal to $x^2 + y^2 = 1$, $x^2 + y^2 - 8x + 15 = 0$, and $x^2 + y^2 + 10y + 24 = 0$.

**Hint:** Find the radical centre of the three circles to use as the centre of the orthogonal circle.

**Solution:**
**Answer:** The radical centre is $(2, -5/2)$. Its radius squared is $r^2 = 2^2 + (-5/2)^2 - 1 = 37/4$. Thus the circle is $(x - 2)^2 + (y + 5/2)^2 = 37/4 \implies x^2 + y^2 - 4x + 5y + 1 = 0$.

## Card 11
- **Type:** definition
- **Difficulty:** medium
- **Tags:** orthogonal-system, coaxal, definition
- **Source:** lesson-orthogonality

**Front:** What is an orthogonal coaxial system?

**Hint:** Think of a system of circles where every circle of one system is orthogonal to every circle of another.

**Solution:**
**Answer:** Two coaxial systems of circles are said to be conjugate or orthogonal systems if every circle in the first system is orthogonal to every circle in the second system.

## Card 12
- **Type:** formula
- **Difficulty:** medium
- **Tags:** orthogonal-circles, radius-relation, property
- **Source:** lesson-orthogonality

**Front:** If two circles of radii $r_1$ and $r_2$ intersect orthogonally, what is the length of their common tangent or the distance between their centres?

**Hint:** Use the right-angled triangle relation $d^2 = r_1^2 + r_2^2$.

**Solution:**
**Answer:** The distance $d$ between their centres satisfies $d = \sqrt{r_1^2 + r_2^2}$.

## Card 13
- **Type:** application
- **Difficulty:** hard
- **Tags:** orthogonality, coaxial-system, locus
- **Source:** lesson-orthogonality

**Front:** What is the locus of the centre of a circle that intersects two fixed non-intersecting circles orthogonally?

**Hint:** The centre must have equal power or lie on a specific radical axis line.

**Solution:**
**Answer:** The locus of the centre is the radical axis of the two fixed circles.

## Card 14
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** intersection, orthogonality, comparison
- **Source:** lesson-orthogonality

**Front:** Compare the condition for two circles to touch each other versus intersecting orthogonally in terms of centre distance $d$.

**Hint:** Touch condition: $d = r_1 \pm r_2$. Orthogonal condition: $d^2 = r_1^2 + r_2^2$.

**Solution:**
**Answer:** Touching circles satisfy $d = |r_1 \pm r_2|$ (collinear tangency), whereas orthogonal circles satisfy $d^2 = r_1^2 + r_2^2$ (forming a right-angled triangle with radii).

## Card 15
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** orthogonality, coaxial, derivation
- **Source:** lesson-orthogonality

**Front:** Prove that if a circle is orthogonal to two given circles $S_1 = 0$ and $S_2 = 0$, it is orthogonal to every circle in the coaxial system generated by $S_1$ and $S_2$.

**Hint:** Use linear combination $S_1 + \lambda S_2 = 0$ and the linearity of the orthogonality condition $2gg_i + 2ff_i = c + c_i$.

**Solution:**
**Answer:** If circle $S = 0$ is orthogonal to $S_1 = 0$ and $S_2 = 0$, then $2gg_1 + 2ff_1 = c + c_1$ and $2gg_2 + 2ff_2 = c + c_2$. Multiplying the second by $\lambda$ and adding gives the orthogonality relation for $S_1 + \lambda S_2 = 0$.

## Card 16
- **Type:** trap
- **Difficulty:** medium
- **Tags:** orthogonality, sign-of-radius, trap
- **Source:** lesson-orthogonality

**Front:** Why must you verify that $g^2 + f^2 - c > 0$ after finding a circle orthogonal to three given circles?

**Hint:** A valid circle equation must have a strictly positive squared radius.

**Solution:**
**Answer:** Solving orthogonality conditions can mathematically yield $g^2 + f^2 - c \le 0$ (a point circle or imaginary circle). You must verify $r^2 > 0$ to ensure a real geometric circle exists.

## Card 17
- **Type:** application
- **Difficulty:** hard
- **Tags:** orthogonality, inversion, transformation
- **Source:** lesson-orthogonality

**Front:** How is orthogonality of circles connected to the geometric transformation of inversion in a circle?

**Hint:** Inversion maps a circle orthogonal to the inversion circle to itself.

**Solution:**
**Answer:** Any circle that intersects the circle of inversion orthogonally is mapped onto itself (its inverse is the circle itself).

## Card 18
- **Type:** formula
- **Difficulty:** medium
- **Tags:** orthogonality, intercept, axis
- **Source:** lesson-orthogonality

**Front:** What is the condition that the circle $x^2 + y^2 + 2gx + 2fy + c = 0$ intersects the $x$-axis orthogonally?

**Hint:** The $x$-axis can be viewed as a degenerate circle of infinite radius ($y = 0$ or $x^2 + 0 \cdot y + \dots = 0$).

**Solution:**
**Answer:** Applying $2g_1g_2 + 2f_1f_2 = c_1 + c_2$ where the $x$-axis has $g_2 = 0, f_2 = 0, c_2 = 0$ (or intercept $2\sqrt{g^2-c} = 2g$ etc.) gives $c = 0$.

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** orthogonality, geometry, visualization
- **Source:** lesson-orthogonality

**Front:** Describe the geometric configuration of two orthogonal circles when drawing tangent lines from the centre of one circle to the other.

**Hint:** Consider the length of the tangent from $C_1$ to circle $S_2 = 0$.

**Solution:**
**Answer:** The length of the tangent drawn from the centre of one circle to the other is exactly equal to the radius of the first circle ($t = r_1$).

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** orthogonality, coefficient-matching, problem-solving
- **Source:** lesson-orthogonality

**Front:** If the circle $x^2 + y^2 - 2kx + 6y - 9 = 0$ is orthogonal to $x^2 + y^2 + 2x - 4y + 3 = 0$, what is the value of $k$?

**Hint:** Identify $g_1 = -k, f_1 = 3, c_1 = -9$ and $g_2 = 1, f_2 = -2, c_2 = 3$, then apply $2g_1g_2 + 2f_1f_2 = c_1 + c_2$.

**Solution:**
**Answer:** $2(-k)(1) + 2(3)(-2) = -9 + 3 \implies -2k - 12 = -6 \implies -2k = 6 \implies k = -3$.
