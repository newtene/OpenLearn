---
deckId: "jee-mathematics-straight-lines-concurrency-axes-family-deck-02"
lessonId: "jee-mathematics-straight-lines-concurrency-axes-family"
title: "Transformation of Axes and Family of Lines"
subject: "Mathematics"
chapter: "Straight Lines"
description: "Mastering translation and rotation of coordinate axes and the family of intersecting straight lines."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [transformation-of-axes, translation, origin-shift]
- **Source:** concurrency-axes-family.md

**Front:** What is the geometric meaning of **shifting the origin** (translation of axes) without rotating the coordinate grid?

**Hint:** Think about keeping the curve fixed while sliding the coordinate system origin $O(0,0)$ to a new point $O'(\alpha, \beta)$.

**Solution:**
**Answer:** It keeps the coordinate axes parallel to their original directions while moving the origin to a new point $(\alpha, \beta)$, changing every point's coordinates by a constant offset.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [translation, formula, shifted-origin]
- **Source:** concurrency-axes-family.md

**Front:** State the coordinate transformation formulas when the origin is shifted to $(\alpha, \beta)$ while axes remain parallel.

**Hint:** Old coordinates are expressed in terms of new coordinates plus the shift.

**Solution:**
**Answer:** 
- Old to new: $x = x' + \alpha$, $y = y' + \beta$
- New to old: $x' = x - \alpha$, $y' = y - \beta$

---

## Card 3
- **Type:** application
- **Difficulty:** easy
- **Tags:** [translation, straight-line, worked-example]
- **Source:** concurrency-axes-family.md

**Front:** Find the new equation of the line $3x - 4y + 7 = 0$ when the origin is shifted to $(1, -2)$ without rotation.

**Hint:** Substitute $x = x' + 1$ and $y = y' - 2$ into the equation.

**Solution:**
**Answer:**
1. Substitute $x = x' + 1$ and $y = y' - 2$.
2. $3(x' + 1) - 4(y' - 2) + 7 = 0 \implies 3x' + 3 - 4y' + 8 + 7 = 0$.
3. Simplifying gives $3x' - 4y' + 18 = 0$.

---

## Card 4
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [rotation-of-axes, definition, anticlockwise]
- **Source:** concurrency-axes-family.md

**Front:** What is the geometric meaning of **rotation of axes** without shifting the origin?

**Hint:** The origin stays fixed at $O(0,0)$ while axes $OX, OY$ are rotated by an angle $\theta$.

**Solution:**
**Answer:** The origin remains fixed while the coordinate axes are rotated through an angle $\theta$ (conventionally anticlockwise) to new positions $OX'$ and $OY'$.

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [rotation-of-axes, formula, projection]
- **Source:** concurrency-axes-family.md

**Front:** State the transformation formulas relating old coordinates $(x, y)$ to new coordinates $(x', y')$ when axes are rotated anticlockwise by angle $\theta$.

**Hint:** Use $\cos\theta$ and $\sin\theta$ projections along the rotated axes.

**Solution:**
**Answer:**
- Old coordinates in terms of new: $x = x'\cos\theta - y'\sin\theta$, $y = x'\sin\theta + y'\cos\theta$
- New coordinates in terms of old: $x' = x\cos\theta + y\sin\theta$, $y' = -x\sin\theta + y\cos\theta$

---

## Card 6
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [rotation-reference-table, memory-aid, axes]
- **Source:** concurrency-axes-family.md

**Front:** How do you read the rotation transformation formulas from the standard $2 \times 2$ Rotation Reference Table?

**Hint:** Rows vs. columns for old and new coordinates.

**Solution:**
**Answer:**
- **Reading across a row** gives new coordinates ($x', y'$): $x' = x\cos\theta + y\sin\theta$ and $y' = -x\sin\theta + y\cos\theta$.
- **Reading down a column** gives old coordinates ($x, y$): $x = x'\cos\theta - y'\sin\theta$ and $y = x'\sin\theta + y'\cos\theta$.

---

## Card 7
- **Type:** application
- **Difficulty:** medium
- **Tags:** [rotation-of-axes, worked-example, point-transformation]
- **Source:** concurrency-axes-family.md

**Front:** If axes are rotated anticlockwise by $30^\circ$, find the new coordinates of $(2, 2\sqrt{3})$.

**Hint:** Use $x' = x\cos 30^\circ + y\sin 30^\circ$ and $y' = -x\sin 30^\circ + y\cos 30^\circ$.

**Solution:**
**Answer:**
1. $\cos 30^\circ = \frac{\sqrt{3}}{2}, \sin 30^\circ = \frac{1}{2}$.
2. $x' = 2\left(\frac{\sqrt{3}}{2}\right) + 2\sqrt{3}\left(\frac{1}{2}\right) = \sqrt{3} + \sqrt{3} = 2\sqrt{3}$.
3. $y' = -2\left(\frac{1}{2}\right) + 2\sqrt{3}\left(\frac{\sqrt{3}}{2}\right) = -1 + 3 = 2$.
4. New coordinates are $(2\sqrt{3}, 2)$.

---

## Card 8
- **Type:** application
- **Difficulty:** hard
- **Tags:** [rotation-of-axes, xy-term, elimination]
- **Source:** concurrency-axes-family.md

**Front:** Through what angle $\theta$ should axes be rotated to eliminate the $xy$-term in the general second-degree equation $ax^2 + 2hxy + by^2 + \dots = 0$?

**Hint:** Substitute rotation formulas, collect the $x'y'$ coefficient, and set it to zero.

**Solution:**
**Answer:**
Setting the $x'y'$ coefficient to zero yields:
$$-2h\sin\theta\cos\theta + (a - b)\cos 2\theta = 0 \implies \tan 2\theta = \frac{2h}{a - b}$$

---

## Card 9
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [rotation-of-axes, angle-derivation, quadratic-form]
- **Source:** concurrency-axes-family.md

**Front:** Derive the condition $\tan 2\theta = \frac{2h}{a - b}$ for eliminating the $xy$-term from $ax^2 + 2hxy + by^2 = 0$.

**Hint:** Expand the rotated substitution terms for $x^2, xy, y^2$.

**Solution:**
**Answer:**
1. Substituting $x = x'\cos\theta - y'\sin\theta, y = x'\sin\theta + y'\cos\theta$ into $2hxy$ gives cross terms in $x'y'$.
2. The coefficient of $2x'y'$ is $h(\cos^2\theta - \sin^2\theta) - (a - b)\sin\theta\cos\theta = h\cos 2\theta - \frac{1}{2}(a - b)\sin 2\theta$.
3. Setting this coefficient to zero gives $h\cos 2\theta = \frac{1}{2}(a - b)\sin 2\theta \implies \tan 2\theta = \frac{2h}{a - b}$.

---

## Card 10
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [family-of-lines, definition, intersection-point]
- **Source:** concurrency-axes-family.md

**Front:** What does the equation $P + \lambda Q = 0$ represent when $P = 0$ and $Q = 0$ are two intersecting straight lines and $\lambda$ is a real parameter?

**Hint:** Think about the intersection point of $P$ and $Q$.

**Solution:**
**Answer:** It represents a **family of straight lines** passing through the point of intersection of $P = 0$ and $Q = 0$ for all real values of $\lambda$.

---

## Card 11
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [family-of-lines, equation-setup, parameter]
- **Source:** concurrency-axes-family.md

**Front:** Given two lines $a_1x + b_1y + c_1 = 0$ and $a_2x + b_2y + c_2 = 0$, write the general equation of the family of lines passing through their intersection.

**Hint:** Combine both linear expressions using parameter $\lambda$.

**Solution:**
**Answer:** 
$$(a_1x + b_1y + c_1) + \lambda(a_2x + b_2y + c_2) = 0$$
where $\lambda \in \mathbb{R}$ is a parameter.

---

## Card 12
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [family-of-lines, exceptional-member, lambda-limit]
- **Source:** concurrency-axes-family.md

**Front:** Which specific line passing through the intersection of $P = 0$ and $Q = 0$ is **not** included in the standard family equation $P + \lambda Q = 0$ for finite real $\lambda$?

**Hint:** Think about what happens to $\lambda$ as the line approaches $Q = 0$.

**Solution:**
**Answer:** The line $Q = 0$ itself is excluded from $P + \lambda Q = 0$ for finite $\lambda$ (it corresponds to $\frac{1}{\lambda} \to 0$ or taking $\mu P + \lambda Q = 0$).

---

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [family-of-lines, perpendicularity, worked-example]
- **Source:** concurrency-axes-family.md

**Front:** Find the line through the intersection of $3x - 2y - 12 = 0$ and $x + 5y + 13 = 0$ that is perpendicular to the first line.

**Hint:** Set up the family equation, group coefficients, and equate slope product to $-1$.

**Solution:**
**Answer:**
1. Family: $(3x - 2y - 12) + \lambda(x + 5y + 13) = 0 \implies (3+\lambda)x - (2-5\lambda)y + (13\lambda-12) = 0$.
2. Slope of family is $\frac{3+\lambda}{2-5\lambda}$. First line slope is $\frac{3}{2}$.
3. Perpendicularity condition: $\frac{3+\lambda}{2-5\lambda} \cdot \frac{3}{2} = -1 \implies \lambda = \frac{13}{7}$.
4. Substituting $\lambda$ gives $2x + 3y + 5 = 0$.

---

## Card 14
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [translation-vs-rotation, transformation-comparison, comparison]
- **Source:** concurrency-axes-family.md

**Front:** Compare the main geometric effects of **translation of axes** versus **rotation of axes** on a coordinate curve.

**Hint:** What happens to the origin and orientation in each case?

**Solution:**
**Answer:**
- **Translation:** Shifts the origin $O(0,0)$ to $(\alpha, \beta)$ while keeping axes **parallel**; changes linear position without altering angles or orientation.
- **Rotation:** Keeps the origin $O(0,0)$ fixed while turning axes by angle $\theta$; changes orientation and introduces cross-terms (like $xy$), but preserves distances from the origin.

---

## Card 15
- **Type:** application
- **Difficulty:** hard
- **Tags:** [family-of-lines, trigonometric-parameter, fixed-point]
- **Source:** concurrency-axes-family.md

**Front:** How do you find the fixed point for a family of lines whose coefficients contain trigonometric parameters like $\sin\theta$ and $\cos\theta$?

**Hint:** Group terms by $\sin\theta$ and $\cos\theta$, then divide by $\cos\theta$ to form $L_1 + \lambda L_2 = 0$.

**Solution:**
**Answer:**
1. Regroup the equation into $A\sin\theta + B\cos\theta = 0$ format (or $L_1\sin\theta + L_2\cos\theta = 0$).
2. Express as $L_1 + \tan\theta L_2 = 0$.
3. Solve the simultaneous intersection $L_1 = 0$ and $L_2 = 0$ to get the fixed point.

---

## Card 16
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [translation, quiz-derivative, coordinates]
- **Source:** concurrency-axes-family.quiz.json

**Front:** If the origin is shifted to $(2, -3)$ without rotation, what are the new coordinates $(x', y')$ of $(5, 1)$?

**Hint:** Use $x' = x - \alpha$ and $y' = y - \beta$.

**Solution:**
**Answer:**
1. $x' = 5 - 2 = 3$.
2. $y' = 1 - (-3) = 4$.
3. The new coordinates are $(3, 4)$.

---

## Card 17
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [rotation-of-axes, quiz-derivative, hyperbola]
- **Source:** concurrency-axes-family.quiz.json

**Front:** When axes are rotated anticlockwise by $45^\circ$ without shifting the origin, what does the equation $x^2 - y^2 = 4$ transform into?

**Hint:** Substitute $x = \frac{x' - y'}{\sqrt{2}}$ and $y = \frac{x' + y'}{\sqrt{2}}$.

**Solution:**
**Answer:**
1. Substituting gives $\frac{(x'-y')^2 - (x'+y')^2}{2} = 4$.
2. $\frac{-4x'y'}{2} = 4 \implies x'y' = -2$.

---

## Card 18
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [family-of-lines, quiz-derivative, intercept-condition]
- **Source:** concurrency-axes-family.quiz.json

**Front:** Find the equation of the line passing through the intersection of $2x + 3y - 4 = 0$ and $x - 5y + 7 = 0$ that has an $x$-intercept of $-4$.

**Hint:** Use family $(2x + 3y - 4) + \lambda(x - 5y + 7) = 0$ and substitute point $(-4, 0)$.

**Solution:**
**Answer:**
1. Substitute $(-4, 0)$: $(-8 - 4) + \lambda(-4 + 7) = 0 \implies 3\lambda = 12 \implies \lambda = 4$.
2. Substituting $\lambda = 4$ gives $(2x + 3y - 4) + 4(x - 5y + 7) = 0 \implies 6x - 17y + 24 = 0$.

---

## Card 19
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [angle-with-a-line, quiz-derivative, 60-degrees]
- **Source:** concurrency-axes-family.quiz.json

**Front:** What are the equations of the straight lines passing through $(1, 2)$ and making $60^\circ$ with $\sqrt{3}x + y = 1$?

**Hint:** Given line slope is $-\sqrt{3}$ and $\tan 60^\circ = \sqrt{3}$. Test upper and lower slope branches.

**Solution:**
**Answer:**
1. Upper sign: $\frac{-\sqrt{3} + \sqrt{3}}{1 - (-3)} = 0 \implies y = 2$.
2. Lower sign: $\frac{-\sqrt{3} - \sqrt{3}}{1 + (-3)} = \sqrt{3} \implies \sqrt{3}x - y + 2 - \sqrt{3} = 0$.

---

## Card 20
- **Type:** application
- **Difficulty:** medium
- **Tags:** [rotation-angle, elimination, worked-example]
- **Source:** concurrency-axes-family.md

**Front:** Through what angle should axes be rotated so that $9x^2 - 2\sqrt{3}xy + 7y^2 = 10$ transforms without an $xy$-term?

**Hint:** Use $\tan 2\theta = \frac{2h}{a - b}$ where $a = 9, h = -\sqrt{3}, b = 7$.

**Solution:**
**Answer:**
1. $\tan 2\theta = \frac{2(-\sqrt{3})}{9 - 7} = \frac{-2\sqrt{3}}{2} = -\sqrt{3}$.
2. Since $\tan 120^\circ = -\sqrt{3}$, $2\theta = 120^\circ \implies \theta = 60^\circ$.
