---
deckId: "jee-mathematics-straight-lines-pair-of-straight-lines-deck-01"
lessonId: "jee-mathematics-straight-lines-pair-of-straight-lines"
title: "Pair of Straight Lines and Homogenization - Deck 1"
subject: "Mathematics"
chapter: "Straight Lines"
description: "Core definitions, homogeneous equations through origin, slope relations, angle formulas, and perpendicular lines."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [homogeneous-equation, origin, straight-lines]
- **Source:** lesson-notes-sec-1

**Front:**
What defines a homogeneous second-degree equation in $x$ and $y$, and why does it always represent lines passing through the origin?

**Hint:**
Examine the degree of each term and what happens when you substitute $(0, 0)$.

**Solution:**
**Answer:**
1. Every term in $ax^2 + 2hxy + by^2 = 0$ is of degree 2.
2. Substituting $(x, y) = (0, 0)$ satisfies the equation identically ($0 = 0$).
3. Thus, any locus represented by a homogeneous second-degree equation necessarily passes through the origin.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [slopes, quadratic-equation, vieta]
- **Source:** lesson-notes-sec-1

**Front:**
For the homogeneous equation $ax^2 + 2hxy + by^2 = 0$ with $b \neq 0$, what are the sum ($m_1 + m_2$) and product ($m_1 m_2$) of the slopes of the two lines?

**Hint:**
Divide the equation by $x^2$ and let $m = \frac{y}{x}$ to form a quadratic in $m$.

**Solution:**
**Answer:**
1. Dividing by $x^2$ yields $bm^2 + 2hm + a = 0$.
2. By Vieta's formulas, the sum of roots is $m_1 + m_2 = -\frac{2h}{b}$.
3. The product of roots is $m_1 m_2 = \frac{a}{b}$.

---

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [discriminant, nature-of-lines, real-imaginary]
- **Source:** lesson-notes-sec-1

**Front:**
What determines whether the two lines represented by $ax^2 + 2hxy + by^2 = 0$ are real and distinct, real and coincident, or imaginary?

**Hint:**
Look at the discriminant of the quadratic equation in slope $m$.

**Solution:**
**Answer:**
1. The quadratic in slope is $bm^2 + 2hm + a = 0$, with discriminant $4(h^2 - ab)$.
2. If $h^2 - ab > 0$, the lines are real and distinct.
3. If $h^2 - ab = 0$, the lines are real and coincident.
4. If $h^2 - ab < 0$, the lines are imaginary (intersecting only at $(0, 0)$).

---

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [angle-between-lines, acute-angle, formula]
- **Source:** lesson-notes-sec-1

**Front:**
Write the formula for the acute angle $\theta$ between the pair of lines given by $ax^2 + 2hxy + by^2 = 0$.

**Hint:**
Express $\tan\theta = \left|\frac{m_1 - m_2}{1 + m_1 m_2}\right|$ in terms of $a, h, b$.

**Solution:**
**Answer:**
1. We know $\tan\theta = \left|\frac{\sqrt{(m_1 + m_2)^2 - 4m_1 m_2}}{1 + m_1 m_2}\right|$.
2. Substitute $m_1 + m_2 = -\frac{2h}{b}$ and $m_1 m_2 = \frac{a}{b}$.
3. Simplifying gives $\tan\theta = \left|\frac{2\sqrt{h^2 - ab}}{a + b}\right|$.

---

## Card 5
- **Type:** application
- **Difficulty:** easy
- **Tags:** [perpendicular-lines, condition, coefficients]
- **Source:** lesson-notes-sec-1

**Front:**
What is the necessary and sufficient condition for the pair of lines $ax^2 + 2hxy + by^2 = 0$ to be perpendicular to each other?

**Hint:**
Set the angle $\theta = 90^\circ$ in the angle formula or use $m_1 m_2 = -1$.

**Solution:**
**Answer:**
1. For perpendicular lines, $\tan\theta \to \infty$, which occurs when the denominator $a + b = 0$.
2. Alternatively, using $m_1 m_2 = \frac{a}{b} = -1$ gives $a = -b$, i.e., $a + b = 0$.
3. Condition: $\text{coeff. of } x^2 + \text{coeff. of } y^2 = 0$.

---

## Card 6
- **Type:** application
- **Difficulty:** easy
- **Tags:** [coincident-lines, condition, discriminant]
- **Source:** lesson-notes-sec-1

**Front:**
What is the condition for the pair of lines given by $ax^2 + 2hxy + by^2 = 0$ to be coincident (identical)?

**Hint:**
Consider when the acute angle $\theta = 0^\circ$ or when the two slope roots are equal.

**Solution:**
**Answer:**
1. The angle between them is zero when $\sqrt{h^2 - ab} = 0$.
2. This implies $h^2 - ab = 0$, or $h^2 = ab$.
3. When $h^2 = ab$, the two linear factors are identical.

---

## Card 7
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [equal-inclination, axes, slope-sum]
- **Source:** lesson-notes-sec-1

**Front:**
What condition on the coefficients $a, h, b$ ensures that the pair of lines $ax^2 + 2hxy + by^2 = 0$ is equally inclined to the $x$-axis?

**Hint:**
Equal inclination means the angles made with the $x$-axis sum to $180^\circ$ or have opposite slopes ($m_1 + m_2 = 0$).

**Solution:**
**Answer:**
1. Being equally inclined to the $x$-axis means $m_1 + m_2 = 0$.
2. Since $m_1 + m_2 = -\frac{2h}{b}$, this requires $h = 0$ (assuming $b \neq 0$).
3. Condition: $\text{coeff. of } xy = 0$ ($h = 0$), meaning the equation reduces to $ax^2 + by^2 = 0$.

---

## Card 8
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [derivation, slopes, quadratic]
- **Source:** lesson-notes-sec-1

**Front:**
Outline the derivation showing that $ax^2 + 2hxy + by^2 = 0$ represents two lines through the origin.

**Hint:**
Divide by $x^2$, substitute $m = \frac{y}{x}$, and solve the resulting quadratic in $m$.

**Solution:**
**Answer:**
1. Divide $ax^2 + 2hxy + by^2 = 0$ by $x^2$ ($x \neq 0$) to get $b\left(\frac{y}{x}\right)^2 + 2h\left(\frac{y}{x}\right) + a = 0$.
2. Let $m = \frac{y}{x}$ be the slope, yielding $bm^2 + 2hm + a = 0$.
3. Solving for $m$ gives two real/complex values $m_1, m_2$, producing two linear equations $y - m_1 x = 0$ and $y - m_2 x = 0$.

---

## Card 9
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [perpendicular-pair, origin, coefficient-swap]
- **Source:** lesson-notes-sec-2

**Front:**
What is the combined equation of the pair of lines passing through the origin and perpendicular to the lines given by $ax^2 + 2hxy + by^2 = 0$?

**Hint:**
Replace slopes $m$ with $-\frac{1}{m}$ or use coefficient transformations.

**Solution:**
**Answer:**
1. If original lines have slopes $m_1, m_2$, perpendicular lines have slopes $-\frac{1}{m_1}, -\frac{1}{m_2}$.
2. Replacing $x$ and $y$ or transforming the quadratic yields $bx^2 - 2hxy + ay^2 = 0$.
3. Rule: Swap coefficients of $x^2$ and $y^2$, and reverse the sign of the $xy$ term.

---

## Card 10
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [product-of-perpendiculars, point, formula]
- **Source:** lesson-notes-sec-2

**Front:**
State the formula for the product of the perpendicular distances $p_1 p_2$ from a point $(x_1, y_1)$ to the pair of lines $ax^2 + 2hxy + by^2 = 0$.

**Hint:**
Write the product of perpendicular point-to-line distances and use the expansion $ax_1^2 + 2hx_1 y_1 + by_1^2$.

**Solution:**
**Answer:**
1. Distance formula product: $p_1 p_2 = \frac{|y_1 - m_1 x_1|}{\sqrt{1+m_1^2}} \cdot \frac{|y_1 - m_2 x_1|}{\sqrt{1+m_2^2}}$.
2. Expressing via quadratic factors yields $p_1 p_2 = \frac{|ax_1^2 + 2hx_1 y_1 + by_1^2|}{\sqrt{(a - b)^2 + 4h^2}}$.

---

## Card 11
- **Type:** application
- **Difficulty:** easy
- **Tags:** [product-of-perpendiculars, origin, point]
- **Source:** lesson-notes-sec-2

**Front:**
What does the product of perpendicular distances formula simplify to when the point is the origin $(0, 0)$?

**Hint:**
Substitute $x_1 = 0, y_1 = 0$ into the general point-to-line perpendicular product formula.

**Solution:**
**Answer:**
1. Substitute $(x_1, y_1) = (0, 0)$ into $p_1 p_2 = \frac{|ax_1^2 + 2hx_1 y_1 + by_1^2|}{\sqrt{(a - b)^2 + 4h^2}}$.
2. The numerator becomes $0$, so the product of perpendiculars from the origin to a homogeneous pair is $0$.
3. (Note: For a general non-homogeneous pair $ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0$, the product from the origin is $\frac{|c|}{\sqrt{(a - b)^2 + 4h^2}}$).

---

## Card 12
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [angle-bisectors, definition, locus]
- **Source:** lesson-notes-sec-3

**Front:**
What is the geometric definition of the angle bisectors of two intersecting lines, and how are they represented combined?

**Hint:**
The locus of points equidistant from both lines: $\frac{|y - m_1 x|}{\sqrt{1+m_1^2}} = \frac{|y - m_2 x|}{\sqrt{1+m_2^2}}$.

**Solution:**
**Answer:**
1. Angle bisectors are the locus of points whose perpendicular distances to both lines are equal.
2. Squaring and simplifying the distance equality yields a combined second-degree homogeneous equation in $x$ and $y$.
3. The two bisectors are always mutually perpendicular.

---

## Card 13
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [angle-bisectors, formula, coefficients]
- **Source:** lesson-notes-sec-3

**Front:**
What is the combined equation of the angle bisectors for the pair of lines $ax^2 + 2hxy + by^2 = 0$?

**Hint:**
Use the standard coefficient form $\frac{x^2 - y^2}{?_1} = \frac{xy}{?_2}$.

**Solution:**
**Answer:**
1. Combined equation: $\frac{x^2 - y^2}{a - b} = \frac{xy}{h}$.
2. Valid when $a \neq b$ and $h \neq 0$.
3. If $a = b$, bisectors are $x^2 - y^2 = 0$; if $h = 0$, bisectors are $xy = 0$ (coordinate axes).

---

## Card 14
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [angle-bisectors, orthogonality, trap]
- **Source:** lesson-notes-sec-3

**Front:**
True or False: The two angle bisectors of a pair of straight lines through the origin are always perpendicular to each other, regardless of the angle between the original lines.

**Hint:**
Check the sum of coefficients of $x^2$ and $y^2$ in the angle bisector equation $\frac{x^2 - y^2}{a - b} = \frac{xy}{h}$.

**Solution:**
**Answer:**
1. **True.**
2. Rewriting $\frac{x^2 - y^2}{a - b} = \frac{xy}{h}$ as $hx^2 - (a - b)xy - hy^2 = 0$, the sum of $x^2$ and $y^2$ coefficients is $h + (-h) = 0$.
3. Since $A + B = 0$, the angle bisectors are always mutually orthogonal.

---

## Card 15
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [general-equation, second-degree, conic]
- **Source:** lesson-notes-sec-4

**Front:**
What is the general second-degree equation in two variables, and under what condition does it represent a pair of straight lines?

**Hint:**
It includes linear terms $2gx + 2fy + c$, and its determinant condition involves $\Delta = 0$.

**Solution:**
**Answer:**
1. Equation: $ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0$.
2. It represents a pair of straight lines if and only if the discriminant determinant $\Delta = 0$, where $\Delta = abc + 2fgh - af^2 - bg^2 - ch^2$.

---

## Card 16
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [general-equation, determinant, delta]
- **Source:** lesson-notes-sec-4

**Front:**
Express the condition $\Delta = 0$ for the general second-degree equation to represent lines as a $3 \times 3$ determinant.

**Hint:**
Arrange the coefficients of $x^2, xy, x$ in row 1, etc., symmetrically with $h, g, f$.

**Solution:**
**Answer:**
1. Determinant form:
   $$\begin{vmatrix} a & h & g \\ h & b & f \\ g & f & c \end{vmatrix} = 0$$
2. Expanding this determinant yields $abc + 2fgh - af^2 - bg^2 - ch^2 = 0$.

---

## Card 17
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [parallel-lines, condition, general-equation]
- **Source:** lesson-notes-sec-4

**Front:**
What are the conditions for the general second-degree equation $ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0$ to represent a pair of **parallel** straight lines?

**Hint:**
Parallel lines require $\Delta = 0$ and identical slope components ($h^2 = ab$).

**Solution:**
**Answer:**
1. The general equation must degenerate into lines: $\Delta = 0$.
2. The lines must be parallel, which requires the second-degree part to form a perfect square: $h^2 = ab$.
3. Additionally, $bg^2 = af^2$ must hold.

---

## Card 18
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [homogenization, curve, line]
- **Source:** lesson-notes-sec-4

**Front:**
What is **homogenization** in coordinate geometry, and how is it used to find the pair of lines joining the origin to the intersection points of a line and a curve?

**Hint:**
Make a second-degree curve homogeneous using a linear equation set equal to $1$ (e.g., $lx + my = 1$).

**Solution:**
**Answer:**
1. Homogenization combines a degree-2 curve equation and a degree-1 line equation ($lx + my = 1$) into a homogeneous degree-2 equation.
2. Multiply linear terms by $(lx + my)^n$ to match degrees.
3. The resulting $ax^2 + 2hxy + by^2 = 0$ represents the two straight lines connecting the origin to the intersection points.

---

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [diagram, angle-bisector, assets]
- **Source:** lesson-notes-sec-3
- **Asset:** assets/angle-bisector.webp

**Front:**
Referring to the visual asset `assets/angle-bisector.webp`, what does an angle bisector represent geometrically between two intersecting lines?

**Hint:**
Look at how the bisector divides the angle between two rays.

**Solution:**
**Answer:**
1. The angle bisector divides the angle between two intersecting lines into two equal halves.
2. Every point on the bisector is equidistant from both lines.
3. The two angle bisectors are always perpendicular to each other.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [practice-mcq, perpendicularity, problem]
- **Source:** lesson-notes-quiz

**Front:**
If the equation $kx^2 + 6xy - 3y^2 = 0$ represents a pair of perpendicular straight lines through the origin, what is the value of $k$?

**Hint:**
Use the perpendicularity condition for a homogeneous second-degree equation.

**Solution:**
**Answer:**
1. Condition for perpendicular lines: $a + b = 0$.
2. Here $a = k$ and $b = -3$.
3. Thus $k + (-3) = 0 \implies k = 3$.
