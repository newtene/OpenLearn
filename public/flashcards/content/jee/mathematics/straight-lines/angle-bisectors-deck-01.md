---
deckId: "jee-mathematics-straight-lines-angle-bisectors-deck-01"
lessonId: "jee-mathematics-straight-lines-angle-bisectors"
title: "Angle Bisectors: Definitions & Combined Equations"
subject: "Mathematics"
chapter: "Straight Lines"
description: "Master the geometric definition of angle bisectors, the combined equation derivation using perpendicular distances, and finding both bisector equations."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [geometry, angle-bisector, definition]
- **Source:** angle-bisectors.md

**Front:** What is the geometric definition of an angle bisector of two intersecting straight lines?

**Hint:** Think about the locus of a point moving such that it maintains equal angular separation from both lines.

**Solution:**
**Answer:** An angle bisector is the locus of all points in the plane that are equidistant from both intersecting straight lines.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [geometry, bisectors, perpendicularity]
- **Source:** angle-bisectors.md

**Front:** How many angle bisectors exist for any pair of intersecting straight lines, and what is their relative orientation?

**Hint:** Consider the four angular regions formed at an intersection of two non-perpendicular lines.

**Solution:**
**Answer:** There are always exactly two angle bisectors corresponding to the two pairs of vertically opposite angles, and these two bisectors are always mutually perpendicular ($m_1 m_2 = -1$).

---

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [prerequisites, slopes, angle-between-lines]
- **Source:** angle-bisectors.md

**Front:** What are the slopes of two straight lines given in general form as $a_1 x + b_1 y + c_1 = 0$ and $a_2 x + b_2 y + c_2 = 0$?

**Hint:** Express $y$ in terms of $x$ for the general linear equation $ax + by + c = 0$.

**Solution:**
**Answer:** The slopes are $m_1 = -\frac{a_1}{b_1}$ and $m_2 = -\frac{a_2}{b_2}$, provided $b_1 \neq 0$ and $b_2 \neq 0$.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [perpendicular-distance, formula]
- **Source:** angle-bisectors.md

**Front:** What is the formula for the perpendicular distance from a point $(x_1, y_1)$ to the straight line $ax + by + c = 0$?

**Hint:** Substitute the point coordinates into the linear expression and divide by a radical involving coefficients of $x$ and $y$.

**Solution:**
**Answer:** The perpendicular distance is given by $d = \frac{|ax_1 + by_1 + c|}{\sqrt{a^2 + b^2}}$.

---

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [combined-equation, angle-bisectors, formula]
- **Source:** angle-bisectors.md

**Front:** Write the combined equation of the two angle bisectors for lines $L_1: a_1 x + b_1 y + c_1 = 0$ and $L_2: a_2 x + b_2 y + c_2 = 0$.

**Hint:** Equate the normalized perpendicular distance expressions from point $(x, y)$ to both lines with a $\pm$ sign.

**Solution:**
**Answer:** $\frac{a_1 x + b_1 y + c_1}{\sqrt{a_1^2 + b_1^2}} = \pm \frac{a_2 x + b_2 y + c_2}{\sqrt{a_2^2 + b_2^2}}$

---

## Card 6
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [derivation, locus, perpendicular-distance]
- **Source:** angle-bisectors.md

**Front:** Outline the step-by-step derivation of the combined angle bisector equation starting from the distance equality condition.

**Hint:** Set up the locus condition where perpendicular distance to $L_1$ equals perpendicular distance to $L_2$, then remove absolute bars.

**Solution:**
**Answer:** 
1. Let $P(x,y)$ be any point on an angle bisector.
2. Equate perpendicular distances: $\frac{|a_1 x + b_1 y + c_1|}{\sqrt{a_1^2 + b_1^2}} = \frac{|a_2 x + b_2 y + c_2|}{\sqrt{a_2^2 + b_2^2}}$.
3. Removing the absolute value bars introduces $\pm$ on one side, yielding $\frac{a_1 x + b_1 y + c_1}{\sqrt{a_1^2 + b_1^2}} = \pm \frac{a_2 x + b_2 y + c_2}{\sqrt{a_2^2 + b_2^2}}$.

---

## Card 7
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [derivation, perpendicularity, slopes]
- **Source:** angle-bisectors.md

**Front:** How do you prove that the two angle bisectors obtained from $\frac{a_1 x + b_1 y + c_1}{\sqrt{a_1^2 + b_1^2}} = \pm \frac{a_2 x + b_2 y + c_2}{\sqrt{a_2^2 + b_2^2}}$ are perpendicular to each other?

**Hint:** Consider the coefficients of $x$ and $y$ in the two linear equations formed by taking the $+$ and $-$ signs.

**Solution:**
**Answer:** 
1. Let $A_1 = \frac{a_1}{\sqrt{a_1^2+b_1^2}} \mp \frac{a_2}{\sqrt{a_2^2+b_2^2}}$ be the coefficient of $x$ for the two bisectors.
2. The product of their $x$-coefficient and $y$-coefficient matrices or direct slope multiplication yields $m_1 m_2 = -1$.
3. Therefore, the two angle bisectors are always perpendicular.

---

## Card 8
- **Type:** application
- **Difficulty:** medium
- **Tags:** [application, calculation, straight-lines]
- **Source:** angle-bisectors.md

**Front:** Find the normalizing denominators $\sqrt{a^2 + b^2}$ for the lines $4x + 3y - 6 = 0$ and $5x + 12y + 9 = 0$.

**Hint:** Compute the square root of the sum of squares of coefficients of $x$ and $y$ for each line.

**Solution:**
**Answer:** For $4x + 3y - 6 = 0$, $\sqrt{4^2 + 3^2} = 5$. For $5x + 12y + 9 = 0$, $\sqrt{5^2 + 12^2} = 13$.

---

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [application, angle-bisectors, calculation]
- **Source:** angle-bisectors.md

**Front:** Given lines $4x + 3y - 6 = 0$ and $5x + 12y + 9 = 0$, what are the simplified equations of the two angle bisectors?

**Hint:** Use $\frac{4x+3y-6}{5} = \pm \frac{5x+12y+9}{13}$ and cross-multiply for $+$ and $-$ cases.

**Solution:**
**Answer:** Taking the $+$ sign gives $9x - 7y - 41 = 0$, and taking the $-$ sign gives $7x + 9y - 3 = 0$.

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [application, verification, perpendicularity]
- **Source:** angle-bisectors.md

**Front:** Verify whether the two bisectors $9x - 7y - 41 = 0$ and $7x + 9y - 3 = 0$ are perpendicular.

**Hint:** Check if the product of their slopes equals $-1$.

**Solution:**
**Answer:** Slope of first bisector is $\frac{9}{7}$; slope of second bisector is $-\frac{7}{9}$. Their product is $\left(\frac{9}{7}\right)\left(-\frac{7}{9}\right) = -1$, verifying they are perpendicular.

---

## Card 11
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [comparison, acute-obtuse, angle-bisectors]
- **Source:** angle-bisectors.md

**Front:** Contrast acute angle bisectors and obtuse angle bisectors in terms of the angle they subtend with the given lines.

**Hint:** Consider half of the acute angle versus half of the obtuse angle between two intersecting lines.

**Solution:**
**Answer:** An acute angle bisector bisects the pair of vertically opposite acute angles ($\text{angle} < 90^\circ$), whereas an obtuse angle bisector bisects the pair of vertically opposite obtuse angles ($\text{angle} > 90^\circ$).

---

## Card 12
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [comparison, methods, identification]
- **Source:** angle-bisectors.md

**Front:** What are the three standard methods used in coordinate geometry to distinguish between the acute and obtuse angle bisectors?

**Hint:** Think about angle $\phi$ with a line, constant sign rule with $c_1, c_2 > 0$, and perpendicular distance comparison.

**Solution:**
**Answer:** 
1. The $\tan\phi < 1$ angle test between a bisector and a line.
2. The constant-sign ($c_1, c_2 > 0$) and $a_1 a_2 + b_1 b_2$ rule.
3. The perpendicular distance comparison test $|p|$ vs $|q|$ from a point on one line.

---

## Card 13
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [trap, common-mistakes, constant-signs]
- **Source:** angle-bisectors.md

**Front:** Why must both constant terms $c_1$ and $c_2$ be made positive before applying the $a_1 a_2 + b_1 b_2$ rule for acute/obtuse bisectors?

**Hint:** The algebraic sign of the constant term dictates which half-plane the origin or test point lies in relative to the line.

**Solution:**
**Answer:** Making $c_1 > 0$ and $c_2 > 0$ ensures that the algebraic signs of $ax + by + c$ consistently reflect orientation relative to the origin, which is required for the $a_1 a_2 + b_1 b_2$ sign table to hold validly.

---

## Card 14
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [trap, absolute-value, sign-convention]
- **Source:** angle-bisectors.md

**Front:** What common error occurs when expanding $\frac{a_1 x + b_1 y + c_1}{\sqrt{a_1^2 + b_1^2}} = \pm \frac{a_2 x + b_2 y + c_2}{\sqrt{a_2^2 + b_2^2}}$ without distributing the negative sign across the entire second expression for the $-$ case?

**Hint:** Failing to distribute the minus sign alters coefficients incorrectly, yielding wrong line equations.

**Solution:**
**Answer:** Failing to distribute the negative sign to all terms in the right-hand side numerator during the $-$ case leads to incorrect linear coefficients, resulting in completely wrong bisector equations.

---

## Card 15
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [diagram, visualization, asset, angle-bisectors]
- **Asset:** assets/angle-bisector.webp
- **Source:** angle-bisectors.md

**Front:** Based on the lesson diagram, what does the perpendicular distance from any point on an angle bisector to both lines represent geometrically?

**Hint:** Look at the visual representation of point $P$ and its orthogonal drops onto lines $L_1$ and $L_2$.

**Solution:**
**Answer:** It represents equal line segments ($|PM_1| = |PM_2|$) confirming that the angle bisector is the locus of points equidistant from both intersecting lines.

---

## Card 16
- **Type:** application
- **Difficulty:** medium
- **Tags:** [application, tan-phi-test, angle-bisectors]
- **Source:** angle-bisectors.md

**Front:** For lines $4x + 3y - 6 = 0$ and bisector $9x - 7y - 41 = 0$, what is the computed value of $\tan\phi$, and what does it imply about the bisector?

**Hint:** Use $\tan\phi = \left|\frac{m_1 - m_b}{1 + m_1 m_b}\right|$ where $m_1 = -\frac{4}{3}$ and $m_b = \frac{9}{7}$.

**Solution:**
**Answer:** $\tan\phi = \frac{11}{3} > 1$, which implies $\phi > 45^\circ$, meaning this bisector is the **obtuse angle bisector**.

---

## Card 17
- **Type:** application
- **Difficulty:** hard
- **Tags:** [application, equally-inclined, straight-lines]
- **Source:** angle-bisectors.md

**Front:** How do you find the equations of straight lines passing through a given point $(x_0, y_0)$ that are equally inclined to two given intersecting lines?

**Hint:** Lines equally inclined to two intersecting lines are parallel to their angle bisectors.

**Solution:**
**Answer:** 
1. Find the two angle bisectors of the given lines.
2. Write the equations of lines passing through $(x_0, y_0)$ with slopes equal to the slopes of the respective angle bisectors.

---

## Card 18
- **Type:** application
- **Difficulty:** hard
- **Tags:** [application, origin-containing-angle, calculation]
- **Source:** angle-bisectors.md

**Front:** How do you determine which angle bisector contains the origin $(0, 0)$ for two given lines $L_1 = 0$ and $L_2 = 0$?

**Hint:** Check the sign of $L_1(0,0) \cdot L_2(0,0)$ or use the positive constant rule with the appropriate sign.

**Solution:**
**Answer:** Rewrite both equations with positive constant terms ($c_1 > 0, c_2 > 0$); the bisector containing the origin is given by taking the **$+$ sign** in the normalized combined equation.

---

## Card 19
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [quiz, practice, angle-bisectors]
- **Source:** angle-bisectors.quiz.json

**Front:** What are the equations of the two angle bisectors of $3x - 4y + 7 = 0$ and $12x + 5y - 2 = 0$?

**Hint:** Normalize with denominators $5$ and $13$, then take $\pm$ combinations.

**Solution:**
**Answer:** $21x + 77y - 101 = 0$ and $11x - 3y + 9 = 0$. (Derived via $\frac{3x-4y+7}{5} = \pm \frac{12x+5y-2}{13}$).

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [quiz, advanced, equally-inclined-lines]
- **Source:** angle-bisectors.quiz.json

**Front:** What are the equations of the straight lines passing through $(2, 3)$ equally inclined to $3x - 4y + 5 = 0$ and $5x + 12y - 1 = 0$?

**Hint:** Find the angle bisectors first, then write lines through $(2, 3)$ parallel to those bisectors.

**Solution:**
**Answer:** $x - 8y + 22 = 0$ and $8x + y - 19 = 0$. (Found by taking bisectors $x - 8y + 5 = 0$ and $16x + 2y + 15 = 0$ and passing them through $(2, 3)$).
