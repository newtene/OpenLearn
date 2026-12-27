---
deckId: "jee-mathematics-parabola-normals-conormal-points-deck-03"
lessonId: "jee-mathematics-parabola-normals-conormal-points"
title: "Conormal Points and Concurrent Normals"
subject: "Mathematics"
chapter: "Parabola"
description: "Cubic equation of concurrent normals from (h, k), Vieta's relations for conormal slopes, properties of conormal feet, centroid, and numerical examples."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [parabola, conormal-points, definition]
- **Source:** normals-conormal-points.md

**Front:**
What are **conormal points** on a parabola?

**Hint:**
Think about drawing multiple normals from an external point $(h, k)$ to the parabola. Where do those normals touch the curve?

**Solution:**
**Answer:** Conormal points are the feet of the normals drawn from a given external point $(h, k)$ to the parabola.

---

## Card 2
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [parabola, conormal-points, cubic-equation]
- **Source:** normals-conormal-points.md

**Front:**
What is the cubic equation in slope $m$ for normals drawn from an external point $(h, k)$ to the parabola $y^2 = 4ax$?

**Hint:**
Substitute $(h, k)$ into the slope-form normal equation $y = mx - 2am - am^3$ and rearrange into powers of $m$.

**Solution:**
**Answer:** The cubic equation in $m$ is:
$$am^3 + (2a - h)m + k = 0$$

---

## Card 3
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [parabola, conormal-points, derivation]
- **Source:** normals-conormal-points.md

**Front:**
Derive the cubic equation $am^3 + (2a - h)m + k = 0$ for normals passing through $(h, k)$.

**Hint:**
Start with $y = mx - 2am - am^3$, replace $(x, y)$ with $(h, k)$, and group the terms by powers of $m$.

**Solution:**
**Answer:**
1. Slope-form normal: $y = mx - 2am - am^3$.
2. Substitute $(h, k)$ for $(x, y)$: $k = mh - 2am - am^3$.
3. Rearrange into powers of $m$: $am^3 + (2a - h)m + k = 0$.

---

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [parabola, conormal-points, vieta-relations]
- **Source:** normals-conormal-points.md

**Front:**
If $m_1, m_2, m_3$ are the three roots of the conormal cubic $am^3 + (2a - h)m + k = 0$, what are Vieta's relations for their sum, sum of pairwise products, and product?

**Hint:**
Recall standard Vieta formulas for $a_3 m^3 + a_2 m^2 + a_1 m + a_0 = 0$ where $a_2 = 0$.

**Solution:**
**Answer:**
- $m_1 + m_2 + m_3 = 0$
- $m_1 m_2 + m_2 m_3 + m_3 m_1 = \frac{2a - h}{a}$
- $m_1 m_2 m_3 = -\frac{k}{a}$

---

## Card 5
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [parabola, conormal-points, maximum-normals]
- **Source:** normals-conormal-points.md

**Front:**
What is the **maximum** number of normals that can be drawn from any point $(h, k)$ to a parabola, and why?

**Hint:**
Look at the degree of the conormal cubic equation in $m$.

**Solution:**
**Answer:** At most **three** normals can be drawn, because the conormal equation $am^3 + (2a - h)m + k = 0$ is a cubic (degree 3) in $m$.

---

## Card 6
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [parabola, conormal-points, real-normals-trap]
- **Source:** normals-conormal-points.md

**Front:**
Does a point $(h, k)$ always have three *real* normals passing through it? Explain.

**Hint:**
Consider the properties of cubic equations with real coefficients regarding real vs. complex roots.

**Solution:**
**Answer:** No. While a cubic equation always has **at least one** real root, the other two roots can be complex conjugates. Thus, at least 1 real normal can always be drawn, but there may be 1 or 3 real normals depending on $(h, k)$.

---

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [parabola, conormal-points, sum-of-ordinates]
- **Source:** normals-conormal-points.md

**Front:**
If the feet of the three concurrent normals from $(h, k)$ are $(am_1^2, -2am_1)$, $(am_2^2, -2am_2)$, and $(am_3^2, -2am_3)$, what is the **sum of their ordinates**?

**Hint:**
Sum the $y$-coordinates and use Vieta's relation $m_1 + m_2 + m_3 = 0$.

**Solution:**
**Answer:** Sum of ordinates $= -2am_1 - 2am_2 - 2am_3 = -2a(m_1 + m_2 + m_3) = -2a(0) = \mathbf{0}$.

---

## Card 8
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [parabola, conormal-points, centroid]
- **Source:** normals-conormal-points.md

**Front:**
Where does the **centroid** of the triangle formed by the three conormal points always lie?

**Hint:**
Compute the $y$-coordinate of the centroid using the sum of ordinates.

**Solution:**
**Answer:** The centroid is $G = \left(\frac{a(m_1^2 + m_2^2 + m_3^2)}{3}, 0\right)$. Since its $y$-coordinate is $0$, the centroid **always lies on the axis of the parabola** ($y = 0$).

---

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [parabola, conormal-points, numerical-slopes]
- **Source:** normals-conormal-points.md

**Front:**
Find all possible slopes of normals drawn to $y^2 = 4x$ from the point $(9, 6)$.

**Hint:**
Substitute $a = 1, h = 9, k = 6$ into the conormal cubic $am^3 + (2a - h)m + k = 0$ and factor.

**Solution:**
**Answer:**
1. Cubic: $1m^3 + (2(1) - 9)m + 6 = 0 \implies m^3 - 7m + 6 = 0$.
2. Test $m = 1$: $1 - 7 + 6 = 0$.
3. Factor: $(m - 1)(m^2 + m - 6) = 0 \implies (m - 1)(m - 2)(m + 3) = 0$.
4. Slopes are **$m = 1, 2, -3$**.

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [parabola, conormal-points, normal-equations]
- **Source:** normals-conormal-points.md

**Front:**
Using the slopes $m = 1, 2, -3$ from the point $(9, 6)$ on $y^2 = 4x$, write the equations of the three normals.

**Hint:**
Substitute each $m$ into $y = mx - 2m - m^3$ (since $a = 1$).

**Solution:**
**Answer:**
- For $m = 1$: $y = x - 2(1) - (1)^3 \implies y - x + 3 = 0$
- For $m = 2$: $y = 2x - 2(2) - (2)^3 \implies y - 2x + 12 = 0$
- For $m = -3$: $y = -3x - 2(-3) - (-3)^3 \implies y + 3x - 33 = 0$

---

## Card 11
- **Type:** application
- **Difficulty:** hard
- **Tags:** [parabola, conormal-points, range-parameter]
- **Source:** normals-conormal-points.md

**Front:**
Find the range of $h$ for which three distinct real normals can be drawn from $(h, 0)$ to the parabola $y^2 = 8x$.

**Hint:**
Set $k = 0, a = 2$ in $am^3 + (2a - h)m + k = 0$, factor out $m$, and require the quadratic factor to have two distinct positive roots.

**Solution:**
**Answer:**
1. $4a = 8 \implies a = 2$. Cubic: $2m^3 + (4 - h)m = 0 \implies m\bigl(2m^2 + (4 - h)\bigr) = 0$.
2. For 3 distinct real normals, $2m^2 = h - 4$ must yield two distinct non-zero real roots.
3. Therefore, $h - 4 > 0 \implies \mathbf{h > 4}$.

---

## Card 12
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [parabola, conormal-points, vertex-normal-trap]
- **Source:** normals-conormal-points.md

**Front:**
If a point lies on the axis of the parabola $y^2 = 4ax$ at a distance less than $2a$ from the vertex (i.e., $0 < h < 2a, k = 0$), how many real normals can be drawn from it?

**Hint:**
Examine the roots of $am^3 + (2a - h)m = 0 \implies m(am^2 + 2a - h) = 0$.

**Solution:**
**Answer:** Only **one** real normal ($m = 0$), because $am^2 = h - 2a$ gives $m^2 < 0$, yielding imaginary roots for the quadratic factor.

---

## Card 13
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [parabola, conormal-points, evolute]
- **Source:** normals-conormal-points.md

**Front:**
What curve is formed by the envelope of normals to a parabola (or the locus of centers of curvature / conormal boundary)?

**Hint:**
This curve is called the **semi-cubical parabola**. What is its standard equation for $y^2 = 4ax$?

**Solution:**
**Answer:** The envelope of normals is given by the equation:
$$27ay^2 = 4(x - 2a)^3$$
This is the **evolute** of the parabola.

---

## Card 14
- **Type:** application
- **Difficulty:** medium
- **Tags:** [parabola, conormal-points, foot-calculation]
- **Source:** normals-conormal-points.md

**Front:**
If the slopes of three concurrent normals from $(h, k)$ to $y^2 = 4ax$ are $m_1, m_2, m_3$, what are the coordinates of the three conormal feet?

**Hint:**
Use the general formula for the foot of the normal in slope form.

**Solution:**
**Answer:** The three conormal feet are:
$$(am_1^2, -2am_1), \quad (am_2^2, -2am_2), \quad (am_3^2, -2am_3)$$

---

## Card 15
- **Type:** application
- **Difficulty:** medium
- **Tags:** [parabola, conormal-points, sum-of-abscissae]
- **Source:** normals-conormal-points.md

**Front:**
Express the sum of the abscissae of the three conormal points in terms of $a$ and the slopes $m_1, m_2, m_3$.

**Hint:**
Sum $am_1^2 + am_2^2 + am_3^2 = a(m_1^2 + m_2^2 + m_3^2)$. Use $m_1 + m_2 + m_3 = 0$ to simplify $m_1^2 + m_2^2 + m_3^2$.

**Solution:**
**Answer:**
Since $m_1 + m_2 + m_3 = 0$, squaring gives $(m_1 + m_2 + m_3)^2 = 0 \implies \sum m_i^2 + 2\sum m_1 m_2 = 0$, so $\sum m_i^2 = -2\sum m_1 m_2 = -2\left(\frac{2a - h}{a}\right)$. Thus the sum of abscissae is:
$$a\sum m_i^2 = -2(2a - h) = 2h - 4a$$

---

## Card 16
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [parabola, conormal-points, concurrent-definition]
- **Source:** normals-conormal-points.md

**Front:**
What does it mean for three normals to be **concurrent**?

**Hint:**
Think about the geometric intersection point of three lines in a plane.

**Solution:**
**Answer:** Three normals are concurrent when they all pass through a single common intersection point $(h, k)$ in the plane.

---

## Card 17
- **Type:** application
- **Difficulty:** medium
- **Tags:** [parabola, conormal-points, missing-slope]
- **Source:** normals-conormal-points.md

**Front:**
Three normals are drawn from $(h, k)$ to $y^2 = 4ax$. If two of the slopes are $m_1 = 2$ and $m_2 = -5$, what is the third slope $m_3$?

**Hint:**
Use the fundamental Vieta relation for the sum of slopes of concurrent normals.

**Solution:**
**Answer:** 
Since $m_1 + m_2 + m_3 = 0$:
$$2 + (-5) + m_3 = 0 \implies m_3 = 3$$

---

## Card 18
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [parabola, conormal-points, coefficient-trap]
- **Source:** normals-conormal-points.md

**Front:**
Why is the coefficient of $m^2$ equal to zero in the conormal cubic equation $am^3 + (2a - h)m + k = 0$?

**Hint:**
Look at the slope-form normal equation $y = mx - 2am - am^3$. Is there any $m^2$ term when rearranged into powers of $m$?

**Solution:**
**Answer:** Rearranging $k = mh - 2am - am^3$ yields $am^3 + (2a - h)m + k = 0$. There is no $m^2$ term present in the algebraic expansion, which directly gives the fundamental property $\sum m_i = 0$.

---

## Card 19
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [parabola, tangents-normals, comparison]
- **Source:** normals-conormal-points.md

**Front:**
Compare the number of tangents vs. normals that can be drawn from an external point $(h, k)$ to a parabola.

**Hint:**
Recall the degree of the tangent equation (quadratic, giving 2 tangents) versus the normal equation (cubic, giving 3 normals).

**Solution:**
**Answer:**
- Tangents from $(h, k)$: At most **2** tangents can be drawn (quadratic equation in slope).
- Normals from $(h, k)$: At most **3** normals can be drawn (cubic equation in slope).

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [parabola, conormal-points, self-test]
- **Source:** normals-conormal-points.quiz.json

**Front:**
Three normals are drawn from $(h, k)$ to $y^2 = 4ax$. If two slopes are $2$ and $-5$, what is the ordinate of the foot of the third normal? (A) $-3a$, (B) $-6a$, (C) $6a$, (D) $-2a$.

**Hint:**
Find $m_3 = 3$ using $m_1 + m_2 + m_3 = 0$, then evaluate the ordinate $-2am_3$.

**Solution:**
**Answer:** **(B)** $-6a$. (Solution: $m_3 = -(2 - 5) = 3$, so ordinate $y_3 = -2a(3) = -6a$.)
