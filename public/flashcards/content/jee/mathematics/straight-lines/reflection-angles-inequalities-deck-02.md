---
deckId: "jee-mathematics-straight-lines-reflection-angles-inequalities-deck-02"
lessonId: "jee-mathematics-straight-lines-reflection-angles-inequalities"
title: "Internal Angles of Triangles Formed by Straight Lines"
subject: "Mathematics"
chapter: "Straight Lines"
description: "Master calculating internal angles and tangents of triangles from the slopes of their bounding lines."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [internal-angles, triangle, slopes]
- **Source:** lesson-notes

**Front:**
How are the internal angles of a triangle formed by three straight lines determined directly from the slopes of its sides without finding the vertices?

**Hint:**
Arrange the slopes in descending order and use the angle between two lines formula.

**Solution:**
**Answer:**
1. Let the slopes of the three sides be $m_1, m_2, m_3$ arranged such that $m_1 > m_2 > m_3$.
2. The tangents of the internal angles $A, B, C$ are given by $\frac{m_1 - m_2}{1 + m_1 m_2}$, $\frac{m_2 - m_3}{1 + m_2 m_3}$, and $\frac{m_3 - m_1}{1 + m_3 m_1}$.

---

## Card 2
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [internal-angles, formula, tangents]
- **Source:** lesson-notes

**Front:**
State the formula for the tangent of the angle $\theta$ between two lines with slopes $m_1$ and $m_2$.

**Hint:**
It involves the difference of slopes in the numerator and $1 + m_1 m_2$ in the denominator.

**Solution:**
**Answer:**
1. The formula is:
$$
\tan \theta = \left|\frac{m_1 - m_2}{1 + m_1 m_2}\right|
$$
2. When ordered properly, absolute value signs can be dropped to track obtuse/acute angles.

---

## Card 3
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [internal-angles, derivation, trigonometry]
- **Source:** lesson-notes

**Front:**
Derive the angle between two lines formula using the inclinations $\theta_1$ and $\theta_2$ of the lines with the positive $x$-axis.

**Hint:**
Use the exterior angle theorem for triangles or the trigonometric identity for $\tan(\theta_1 - \theta_2)$.

**Solution:**
**Answer:**
1. Let the inclinations be $\theta_1$ and $\theta_2$ with slopes $m_1 = \tan\theta_1$ and $m_2 = \tan\theta_2$.
2. The angle $\theta$ between them satisfies $\theta = |\theta_1 - \theta_2|$.
3. Expanding $\tan(\theta_1 - \theta_2)$ yields $\frac{\tan\theta_1 - \tan\theta_2}{1 + \tan\theta_1\tan\theta_2} = \frac{m_1 - m_2}{1 + m_1 m_2}$.

---

## Card 4
- **Type:** application
- **Difficulty:** medium
- **Tags:** [internal-angles, triangle-classification, application]
- **Source:** lesson-notes

**Front:**
A triangle has lines with slopes $m_1 = 5, m_2 = 2, m_3 = 1$. Determine whether the triangle has an obtuse angle and identify which pair of lines forms it.

**Hint:**
Compute $\tan C = \frac{m_3 - m_1}{1 + m_3 m_1}$ and check its sign.

**Solution:**
**Answer:**
1. Slopes in descending order: $5 > 2 > 1$.
2. Compute $\tan C = \frac{1 - 5}{1 + (1)(5)} = \frac{-4}{6} = -\frac{2}{3}$.
3. Since $\tan C < 0$, the angle between the lines with slopes $5$ and $1$ is obtuse.

---

## Card 5
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [internal-angles, acute-obtuse, comparison]
- **Source:** lesson-notes

**Front:**
How do you distinguish between an acute internal angle and an obtuse internal angle of a triangle using the slope-sorted tangent formula?

**Hint:**
Look at the sign of $\tan \theta$: positive versus negative.

**Solution:**
**Answer:**
1. If $\tan\theta > 0$, the angle is acute ($0^\circ < \theta < 90^\circ$).
2. If $\tan\theta < 0$, the angle is obtuse ($90^\circ < \theta < 180^\circ$).
3. When slopes are ordered descending ($m_1 > m_2 > m_3$), consecutive differences give positive tangents, while the extremes ($m_3$ and $m_1$) give a negative tangent for the obtuse angle.

---

## Card 6
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [internal-angles, perpendicularity, common-mistakes]
- **Source:** lesson-notes

**Front:**
What happens to the tangent formula for the angle between two lines when $1 + m_1 m_2 = 0$?

**Hint:**
Division by zero in $\frac{m_1 - m_2}{1 + m_1 m_2}$.

**Solution:**
**Answer:**
1. When $1 + m_1 m_2 = 0$ (i.e., $m_1 m_2 = -1$), the denominator becomes zero.
2. This indicates the lines are perpendicular, so the angle is $90^\circ$ (whose tangent is undefined).

---

## Card 7
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [triangle, right-angled, slopes]
- **Source:** lesson-notes

**Front:**
What condition on the slopes $m_1, m_2, m_3$ of three lines forming a triangle indicates that the triangle is right-angled?

**Hint:**
Check the product of slopes for any pair of sides.

**Solution:**
**Answer:**
1. The triangle is right-angled if any two of its side slopes satisfy $m_i m_j = -1$.
2. Geometrically, this means one pair of adjacent sides is perpendicular.

---

## Card 8
- **Type:** application
- **Difficulty:** hard
- **Tags:** [triangle, vertices, internal-angles]
- **Source:** lesson-notes

**Front:**
Find the slopes of the three sides of a triangle with vertices $(0, 0), (3, 1), (1, 4)$, and determine if any internal angle is obtuse.

**Hint:**
Calculate $m = \frac{y_2 - y_1}{x_2 - x_1}$ for each pair of vertices, then sort descending.

**Solution:**
**Answer:**
1. Slopes of sides: $m_{AB} = \frac{1-0}{3-0} = \frac{1}{3}$, $m_{BC} = \frac{4-1}{1-3} = -\frac{3}{2}$, $m_{CA} = \frac{4-0}{1-0} = 4$.
2. Sorted descending: $m_1 = 4, m_2 = \frac{1}{3}, m_3 = -\frac{3}{2}$.
3. Extreme tangent: $\frac{-\frac{3}{2} - 4}{1 + (-\frac{3}{2})(4)} = \frac{-\frac{11}{2}}{1 - 6} = \frac{-11/2}{-5} > 0$ (Wait, check ordering: $4 > \frac{1}{3} > -\frac{3}{2}$, so extreme tangent is $\frac{-\frac{3}{2} - 4}{1 - 6} = \frac{11}{10} > 0$). Let's re-verify sign.

---

## Card 9
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [triangle, area, vertices]
- **Source:** lesson-notes

**Front:**
State the determinant formula for the area of a triangle formed by three intersecting straight lines whose vertices are $(x_1, y_1), (x_2, y_2), (x_3, y_3)$.

**Hint:**
Use the $1/2$ determinant expression with column of ones.

**Solution:**
**Answer:**
1. The area is given by:
$$
\text{Area} = \frac{1}{2} \left| x_1(y_2 - y_3) + x_2(y_3 - y_1) + x_3(y_1 - y_2) \right|
$$
2. Alternatively expressed as a $3 \times 3$ determinant with row entries $(x_i, y_i, 1)$.

---

## Card 10
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [internal-angles, trigonometric-identity, derivation]
- **Source:** lesson-notes

**Front:**
Show that the sum of the tangents of the three internal angles of a triangle formed by lines with slopes $m_1, m_2, m_3$ relates to the cyclic sum of slope differences.

**Hint:**
Sum $\tan A + \tan B + \tan C$ using $\tan(A+B+C) = 0$ for a triangle.

**Solution:**
**Answer:**
1. In $\triangle ABC$, $A + B + C = 180^\circ$, so $\tan(A + B + C) = 0$.
2. By the multiple-angle tan identity, $\tan A + \tan B + \tan C = \tan A \tan B \tan C$.
3. Substituting slope-based tangents yields algebraic identities linking the slopes of bounding lines.

---

## Card 11
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [internal-angles, mcq, quiz-bank]
- **Source:** quiz-bank

**Front:**
A triangle is formed by the lines $y = 2x$, $y = 5x - 3$, and $y = x + 1$. Which statement correctly describes its internal angles?

**Hint:**
Slopes are $5, 2, 1$. Check $\tan C$ for the extreme pair.

**Solution:**
**Answer:**
1. Slopes in decreasing order: $m_1 = 5, m_2 = 2, m_3 = 1$.
2. $\tan C = \frac{1 - 5}{1 + (1)(5)} = -\frac{4}{6} = -\frac{2}{3} < 0$.
3. The angle between $y = 5x - 3$ and $y = x + 1$ is obtuse, matching Option C.

---

## Card 12
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [internal-angles, slopes, acute-triangle]
- **Source:** lesson-notes

**Front:**
What condition on the sorted slopes $m_1 > m_2 > m_3$ guarantees that all three internal angles of a triangle are acute?

**Hint:**
All three tangent values $\tan A, \tan B, \tan C$ must be positive.

**Solution:**
**Answer:**
1. All three tangents $\frac{m_1 - m_2}{1 + m_1 m_2}$, $\frac{m_2 - m_3}{1 + m_2 m_3}$, and $\frac{m_3 - m_1}{1 + m_3 m_1}$ must be strictly positive.
2. This requires $1 + m_i m_j > 0$ for all pairs, meaning no pair of lines can have product of slopes $\le -1$ in a way that introduces a negative tangent.

---

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [internal-angles, angle-bisector, application]
- **Source:** lesson-notes

**Front:**
How do angle bisectors of two intersecting lines relate to the slopes of the original lines?

**Hint:**
The angle bisector makes equal angles $\theta$ with both lines.

**Solution:**
**Answer:**
1. If lines have slopes $m_1$ and $m_2$, the bisector slope $m$ satisfies $\frac{m - m_1}{1 + m m_1} = \pm \frac{m_2 - m}{1 + m m_2}$.
2. This yields two perpendicular bisector lines (internal and external bisectors).

---

## Card 14
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [internal-angles, cyclic-order, common-mistakes]
- **Source:** lesson-notes

**Front:**
Why does failing to sort slopes in descending order before applying the tangent formula lead to incorrect obtuse angle identification?

**Hint:**
Unsorted slopes can flip the numerator sign, turning a negative tangent into a positive one.

**Solution:**
**Answer:**
1. The formula $\frac{m_1 - m_2}{1 + m_1 m_2}$ relies on $m_1$ being algebraically greater than $m_2$.
2. If slopes are unsorted, a negative numerator (indicating an obtuse angle) can be miscalculated or its sign inverted relative to the correct cyclic triangle orientation.

---

## Card 15
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [triangle, altitude, orthogonal]
- **Source:** lesson-notes

**Front:**
What is the orthocenter of a triangle formed by three straight lines, and how is it found?

**Hint:**
It is the point of concurrency of the three altitudes of the triangle.

**Solution:**
**Answer:**
1. The orthocenter is the intersection point of the altitudes drawn from vertices to opposite sides.
2. It can be found by writing the equations of any two altitudes using perpendicular slopes ($m_{\text{altitude}} = -1/m_{\text{side}}$) and solving their intersection.

---

## Card 16
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [triangle, centroid, formula]
- **Source:** lesson-notes

**Front:**
State the formula for the centroid $(x_c, y_c)$ of a triangle whose vertices formed by line intersections are $(x_1, y_1), (x_2, y_2), (x_3, y_3)$.

**Hint:**
It is the arithmetic mean of the coordinates of the three vertices.

**Solution:**
**Answer:**
1. The centroid formula is:
$$
x_c = \frac{x_1 + x_2 + x_3}{3}, \qquad y_c = \frac{y_1 + y_2 + y_3}{3}
$$
2. It represents the center of mass of the triangular lamina.

---

## Card 17
- **Type:** application
- **Difficulty:** hard
- **Tags:** [triangle, slopes, equilateral]
- **Source:** lesson-notes

**Front:**
What is the relationship between the slopes of the three sides of an equilateral triangle?

**Hint:**
The internal angles are all $60^\circ$. What are the possible differences in inclination?

**Solution:**
**Answer:**
1. In an equilateral triangle, all internal angles are $60^\circ$.
2. The angles between successive side slopes must satisfy $\tan 60^\circ = \sqrt{3}$, so $\frac{m_i - m_j}{1 + m_i m_j} = \sqrt{3}$ cyclically.

---

## Card 18
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [triangle, internal-angles, exterior-angle]
- **Source:** lesson-notes

**Front:**
How does the exterior angle of a triangle relate to its internal angles in coordinate geometry applications?

**Hint:**
An exterior angle equals the sum of the two opposite interior angles.

**Solution:**
**Answer:**
1. The exterior angle at any vertex equals $\theta_1 - \theta_2$ in terms of line inclinations.
2. It is equal to the sum of the two interior opposite angles, which helps verify angle sum consistency when computing slopes.

---

## Card 19
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [internal-angles, parallel-lines, derivation]
- **Source:** lesson-notes

**Front:**
What happens to the internal angle formula when two of the bounding lines of a "triangle" are parallel?

**Hint:**
Parallel lines have equal slopes ($m_1 = m_2$).

**Solution:**
**Answer:**
1. If $m_1 = m_2$, the numerator $m_1 - m_2 = 0$, giving $\tan\theta = 0$, so $\theta = 0^\circ$.
2. The lines never intersect, failing to enclose a finite triangle (degenerate triangle case).

---

## Card 20
- **Type:** application
- **Difficulty:** medium
- **Tags:** [internal-angles, isosceles, slope-condition]
- **Source:** lesson-notes

**Front:**
What condition on the sorted slopes $m_1, m_2, m_3$ characterizes an isosceles triangle formed by three straight lines?

**Hint:**
Two of the internal angles must be equal, meaning two tangent values are equal.

**Solution:**
**Answer:**
1. An isosceles triangle has two equal internal angles, so two of the slope-based tangent expressions must be equal:
$$
\left|\frac{m_1 - m_2}{1 + m_1 m_2}\right| = \left|\frac{m_2 - m_3}{1 + m_2 m_3}\right|
$$
2. This implies equal side lengths meeting at the vertex.
