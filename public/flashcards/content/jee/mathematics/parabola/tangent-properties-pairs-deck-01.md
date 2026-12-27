---
deckId: "jee-mathematics-parabola-tangent-properties-pairs-deck-01"
lessonId: "jee-mathematics-parabola-tangent-properties-pairs"
title: "Properties of Tangents and Pair of Tangents - Deck 1"
subject: "Mathematics"
chapter: "Parabola"
description: "Master intersection of tangents, locus problems, focus reflection properties, director circle, and combined equation of pair of tangents."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [parabola, tangents, intersection, parameters]
- **Source:** tangent-properties-pairs.md

**Front:**
What are the parametric coordinates of the point of intersection of two distinct tangents drawn to the parabola $y^2 = 4ax$ at points $Q(t_1)$ and $R(t_2)$ where $t_1 \neq t_2$?

**Hint:**
Think of how the $x$-coordinate relates to the product of parameters and the $y$-coordinate relates to their sum.

**Solution:**
**Answer:**
1. The tangent at $t_1$ is $t_1 y = x + at_1^2$ and at $t_2$ is $t_2 y = x + at_2^2$.
2. Subtracting the equations eliminates $x$ to give $y = a(t_1 + t_2)$.
3. Substituting $y$ back yields $x = at_1 t_2$.
4. Thus, the point of intersection is $(at_1 t_2, a(t_1 + t_2))$.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [parabola, director-circle, directrix, perpendicular-tangents]
- **Source:** tangent-properties-pairs.md

**Front:**
What is the director circle of the standard parabola $y^2 = 4ax$?

**Hint:**
The director circle is the locus of the intersection of perpendicular tangents. For a parabola, this locus degenerates into a straight line.

**Solution:**
**Answer:**
1. The equation representing the combined pair of tangents from $(x_1, y_1)$ is $SS_1 = T^2$.
2. For two tangents to be perpendicular, the sum of the coefficients of $x^2$ and $y^2$ in $SS_1 = T^2$ must equal zero.
3. This yields $x_1 + a = 0$.
4. Thus, the director circle of $y^2 = 4ax$ is its directrix, $x + a = 0$.

---

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [parabola, focus, tangent-at-vertex, perpendicular]
- **Source:** tangent-properties-pairs.md

**Front:**
Where does the foot of the perpendicular drawn from the focus $S(a, 0)$ onto any tangent of the parabola $y^2 = 4ax$ always lie?

**Hint:**
Consider the tangent at the vertex of the parabola $y^2 = 4ax$.

**Solution:**
**Answer:**
1. Let the tangent be $ty = x + at^2$ and the focus be $(a, 0)$.
2. The line passing through $(a, 0)$ perpendicular to the tangent has slope $-t$.
3. Solving the perpendicular line equation with the tangent equation eliminates $x$ entirely ($x = 0$).
4. Thus, the foot of the perpendicular always lies on the tangent at the vertex ($x = 0$).

---

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [parabola, pair-of-tangents, combined-equation]
- **Source:** tangent-properties-pairs.md

**Front:**
State the formula for the combined equation of the pair of tangents drawn from an external point $P(x_1, y_1)$ to a conic (such as a parabola $S = 0$).

**Hint:**
It involves the expression for the curve $S$, the point substitution $S_1$, and the polar line $T$.

**Solution:**
**Answer:**
1. Let $S = y^2 - 4ax = 0$ represent the parabola.
2. Let $S_1 = y_1^2 - 4ax_1$ and $T = yy_1 - 2a(x + x_1)$.
3. Requiring discriminant of the chord line parameter quadratic to be zero gives the pair of tangents equation.
4. The formula is $SS_1 = T^2$, valid when $S_1 > 0$.

---

## Card 5
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [parabola, tangent-intersection, parameters]
- **Source:** tangent-properties-pairs.md

**Front:**
Briefly derive the $x$-coordinate of the intersection point of tangents at $Q(at_1^2, 2at_1)$ and $R(at_2^2, 2at_2)$ on $y^2 = 4ax$.

**Hint:**
Write the two tangent equations, subtract them to find $y$, and substitute $y$ back into either equation.

**Solution:**
**Answer:**
1. Tangents are $t_1 y = x + at_1^2$ and $t_2 y = x + at_2^2$.
2. Subtracting gives $(t_1 - t_2)y = a(t_1^2 - t_2^2) \implies y = a(t_1 + t_2)$ for $t_1 \neq t_2$.
3. Substitute $y$ into the first equation: $t_1 \cdot a(t_1 + t_2) = x + at_1^2$.
4. Simplifying gives $at_1^2 + at_1 t_2 = x + at_1^2 \implies x = at_1 t_2$.

---

## Card 6
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [parabola, focus, directrix, reflection-property]
- **Source:** tangent-properties-pairs.md

**Front:**
Prove that the reflection (image) of the focus $S(a, 0)$ in any tangent of the parabola $y^2 = 4ax$ lies on the directrix $x + a = 0$.

**Hint:**
Use the property about the foot of the perpendicular from the focus onto the tangent and midpoint formulas.

**Solution:**
**Answer:**
1. Let $M(x_M, y_M)$ be the foot of the perpendicular from focus $S(a, 0)$ onto a tangent. $M$ lies on the tangent at vertex $x = 0$, so $x_M = 0$.
2. Let $S'(x', y')$ be the image of $S$ in the tangent. Then $M$ is the midpoint of segment $SS'$.
3. Applying midpoint formula for $x$-coordinate: $0 = \frac{a + x'}{2} \implies x' = -a$.
4. Since $x' = -a$ satisfies the directrix equation $x + a = 0$, the image always lies on the directrix.

---

## Card 7
- **Type:** application
- **Difficulty:** medium
- **Tags:** [parabola, locus, ordinates-ratio]
- **Source:** tangent-properties-pairs.md

**Front:**
Find the locus of the point of intersection of two tangents to $y^2 = 4x$ whose ordinates of points of contact are in the constant ratio $4:1$.

**Hint:**
Use $t_1 = 4t_2$, and substitute into $h = t_1 t_2$ and $k = t_1 + t_2$.

**Solution:**
**Answer:**
1. Here $a = 1$. The ordinates are $2t_1$ and $2t_2$, so $\frac{2t_1}{2t_2} = 4 \implies t_1 = 4t_2$.
2. Intersection point $(h, k)$ satisfies $h = t_1 t_2 = 4t_2^2$ and $k = t_1 + t_2 = 5t_2$.
3. Eliminating $t_2 = \frac{k}{5}$ gives $h = 4\left(\frac{k}{5}\right)^2 \implies 25h = 4k^2$.
4. Replacing $(h, k)$ with $(x, y)$, the locus is $y^2 = \frac{25}{4}x$.

---

## Card 8
- **Type:** application
- **Difficulty:** medium
- **Tags:** [parabola, chord-passing-through-point, locus]
- **Source:** tangent-properties-pairs.md

**Front:**
$TP$ and $TQ$ are tangents to $y^2 = 8x$ at $P$ and $Q$. If chord $PQ$ passes through $(-2, 3)$, what is the form of the locus of $T(h, k)$?

**Hint:**
Write the equation of chord $PQ$ in terms of parameters $t_1, t_2$, substitute $T(h, k)$ relations, and impose passage through $(-2, 3)$.

**Solution:**
**Answer:**
1. Here $a = 2$. Intersection $T(h, k)$ gives $t_1 t_2 = \frac{h}{2}$ and $t_1 + t_2 = \frac{k}{2}$.
2. Chord $PQ$ equation is $2x - y(t_1 + t_2) + 4t_1 t_2 = 0$.
3. Substituting $(-2, 3)$ gives $2(-2) - 3\left(\frac{k}{2}\right) + 4\left(\frac{h}{2}\right) = 0$.
4. Simplifying yields the linear locus $4x - 3y - 8 = 0$.

---

## Card 9
- **Type:** application
- **Difficulty:** hard
- **Tags:** [parabola, focus, latus-rectum, reflection]
- **Source:** tangent-properties-pairs.md

**Front:**
Let $y = 3x - 8$ be the tangent at $(7, 13)$ to a parabola with focus $S(-1, -1)$. What is the length of its latus rectum $\ell$?

**Hint:**
Reflect $S(-1, -1)$ across the tangent to get a point on the directrix, then find the directrix equation.

**Solution:**
**Answer:**
1. Reflecting $S(-1, -1)$ in $3x - y - 8 = 0$ gives $S'(5, -3)$ on the directrix.
2. The line $PS'$ connecting $P(7, 13)$ and $S'(5, -3)$ is perpendicular to the directrix with slope $m = \frac{16}{2} = 8$.
3. The directrix has slope $-\frac{1}{8}$ and passes through $S'(5, -3)$, yielding $x + 8y + 19 = 0$.
4. Latus rectum $\ell = 2 \times \frac{|-1 - 8 + 19|}{\sqrt{65}} = \frac{20}{\sqrt{65}}$.

---

## Card 10
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [parabola, circles, focal-length, focal-chord]
- **Source:** tangent-properties-pairs.md

**Front:**
Compare the geometric tangency property of a circle drawn with a **focal length** as diameter versus a circle drawn with a **focal chord** as diameter on a parabola.

**Hint:**
One touches the tangent at the vertex; the other touches the directrix.

**Solution:**
**Answer:**
1. **Focal Length Diameter:** The circle described on any focal distance $SP$ as diameter touches the **tangent at the vertex**.
2. **Focal Chord Diameter:** The circle described on any focal chord $PQ$ as diameter touches the **directrix**.
3. Both are key tangent-circle contact properties used to simplify locus and tangency problems in JEE.

---

## Card 11
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [parabola, triangle-areas, tangents, inscribed-triangle]
- **Source:** tangent-properties-pairs.md

**Front:**
What is the ratio of the area of a triangle formed by three points $P, Q, R$ on a parabola to the area of the triangle formed by the tangents at those three points?

**Hint:**
Express both determinant area formulas in parametric coordinates $t_1, t_2, t_3$.

**Solution:**
**Answer:**
1. Area of inscribed triangle $\Delta PQR$ is $a^2 |(t_1 - t_2)(t_2 - t_3)(t_3 - t_1)|$.
2. Area of circumscribed tangent triangle $\Delta ABC$ is $\frac{a^2}{2} |(t_1 - t_2)(t_2 - t_3)(t_3 - t_1)|$.
3. Comparing the two, $\text{Area}(\Delta PQR) = 2 \cdot \text{Area}(\Delta ABC)$.
4. Thus, the ratio $\text{Area}(\Delta PQR) : \text{Area}(\Delta ABC)$ is $2 : 1$.

---

## Card 12
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [parabola, traps, circles, vertex-tangent, directrix]
- **Source:** tangent-properties-pairs.md

**Front:**
**Trap:** A student claims that the circle drawn with a focal chord as diameter touches the tangent at the vertex. Is this correct? Why or why not?

**Hint:**
Review the circle touch properties: focal length vs focal chord.

**Solution:**
**Answer:**
1. **Incorrect.**
2. A circle drawn on a **focal length** ($SP$) as diameter touches the **tangent at the vertex**.
3. A circle drawn on a **focal chord** ($PQ$) as diameter touches the **directrix**.
4. Mixing up these two standard contact lines is a common beginner error in JEE coordinate geometry.

---

## Card 13
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [parabola, traps, pair-of-tangents, discriminant]
- **Source:** tangent-properties-pairs.md

**Front:**
**Trap:** Can the combined equation $SS_1 = T^2$ be used to find the pair of tangents from any arbitrary point $(x_1, y_1)$ inside the parabola ($S_1 < 0$)? Explain.

**Hint:**
Consider whether real tangents can be drawn from an interior point of a conic.

**Solution:**
**Answer:**
1. **No.**
2. Real tangents can only be drawn from an external point where $S_1 > 0$.
3. If $S_1 < 0$ (interior point), no real tangents exist, and $SS_1 = T^2$ produces imaginary or degenerate lines that do not represent real tangent geometry.
4. Always verify $S_1 > 0$ before applying $SS_1 = T^2$.

---

## Card 14
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [parabola, asset, tangent, normal, geometry]
- **Asset:** assets/parabola-tangent-normal.webp
- **Source:** tangent-properties-pairs.md

**Front:**
Referring to the visual diagram of a parabola with its tangent and normal, what is the geometric significance of the tangent line touching the curve at a single point of contact?

**Hint:**
Consider the slope of the curve and reflection of light rays from the focus.

**Solution:**
**Answer:**
1. The tangent line touches the parabola at exactly one point of contact $P(at^2, 2at)$ with slope $\frac{1}{t}$.
2. It acts as the local linear approximation of the curve.
3. In reflection properties, any ray parallel to the axis hitting the parabola reflects through the focus, with the tangent bisecting the angle between the focal distance and the axis line.

---

## Card 15
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [parabola, asset, focus, directrix, geometry]
- **Asset:** assets/parabola-focus-directrix-svg.webp
- **Source:** tangent-properties-pairs.md

**Front:**
Based on the focus-directrix diagram, what angle does the segment of any tangent between its point of contact and the directrix subtend at the focus $S$?

**Hint:**
Check the slopes of the line joining the focus to the point of contact and the focus to the point on the directrix.

**Solution:**
**Answer:**
1. The segment subtends a **right angle** ($90^\circ$) at the focus.
2. If $P$ is the point of contact and $K$ is the intersection of the tangent with the directrix, then $\angle PSK = 90^\circ$.
3. This is proven by showing that the product of slopes $m_{SP} \cdot m_{SK} = -1$.

---

## Card 16
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [parabola, quiz, intersection, tangents]
- **Source:** tangent-properties-pairs.quiz.json

**Front:**
(Quiz Adaptation) If two tangents are drawn to $y^2 = 4ax$ at parameters $t_1$ and $t_2$ ($t_1 \neq t_2$), what is their intersection point $(x, y)$?

**Hint:**
Recall the parametric intersection formulas derived by solving the two tangent equations.

**Solution:**
**Answer:**
1. Solving $t_1 y = x + at_1^2$ and $t_2 y = x + at_2^2$ simultaneously gives $y = a(t_1 + t_2)$ and $x = at_1 t_2$.
2. Therefore, the point of intersection is $(at_1 t_2, a(t_1 + t_2))$.

---

## Card 17
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [parabola, quiz, director-circle, directrix]
- **Source:** tangent-properties-pairs.quiz.json

**Front:**
(Quiz Adaptation) What is the angle between the pair of tangents drawn from the point $(-a, 2a)$ to the parabola $y^2 = 4ax$?

**Hint:**
Check the $x$-coordinate of the given point against the standard equations of the parabola's directrix and director circle.

**Solution:**
**Answer:**
1. The point $(-a, 2a)$ has abscissa $x = -a$, which lies on the directrix $x = -a$.
2. Since the directrix is the director circle of the parabola, tangents drawn from any point on it are perpendicular.
3. Therefore, the angle between the tangents is $\frac{\pi}{2}$ ($90^\circ$).

---

## Card 18
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [parabola, quiz, focal-chord, circle, directrix]
- **Source:** tangent-properties-pairs.quiz.json

**Front:**
(Quiz Adaptation) Circles drawn with any focal chord of the parabola $y^2 - 4x - y - 4 = 0$ as diameter always touch which fixed line?

**Hint:**
Complete the square to find the parabola's standard form and identify its directrix.

**Solution:**
**Answer:**
1. Completing the square gives $\left(y - \frac{1}{2}\right)^2 = 4\left(x + \frac{17}{16}\right)$, so $a = 1$.
2. A circle on any focal chord as diameter always touches the directrix of the parabola.
3. The directrix is $x + \frac{17}{16} = -1 \implies 16x + 33 = 0$.

---

## Card 19
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [parabola, quiz, vertex-tangent, focus]
- **Source:** tangent-properties-pairs.quiz.json

**Front:**
(Quiz Adaptation) If $y + x = 0$ is the tangent at the vertex and $y - x = 0$ is the axis of a parabola, and $y = 2x + 3$ is a tangent with focus $(a, b)$, what is $6(a + b)$?

**Hint:**
Find the foot of the perpendicular from the focus on the given tangent by intersecting it with the tangent at the vertex.

**Solution:**
**Answer:**
1. Intersection of $y = 2x + 3$ and vertex tangent $y + x = 0$ gives foot $(-1, 1)$.
2. The focal axis line is $y = x$. The line through $(-1, 1)$ perpendicular to $y = 2x + 3$ meets $y = x$ at focus $\left(\frac{1}{3}, \frac{1}{3}\right)$.
3. Thus $a = \frac{1}{3}, b = \frac{1}{3}$, so $6(a + b) = 6\left(\frac{2}{3}\right) = 4$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [parabola, quiz, latus-rectum, reflection]
- **Source:** tangent-properties-pairs.quiz.json

**Front:**
(Quiz Adaptation) Let $y = 3x - 8$ be the tangent at $(7, 13)$ to a parabola with focus $(-1, -1)$. What is the greatest integer value $[\ell^2]$ of the squared latus rectum?

**Hint:**
Reflect the focus in the tangent to find a point on the directrix, determine the directrix slope, and calculate $\ell$.

**Solution:**
**Answer:**
1. Image of focus $(-1, -1)$ in $3x - y - 8 = 0$ is $(5, -3)$ on the directrix.
2. Line connecting $(7, 13)$ and $(5, -3)$ is perpendicular to directrix with slope $8$, so directrix slope is $-\frac{1}{8}$ and equation is $x + 8y + 19 = 0$.
3. Latus rectum $\ell = \frac{20}{\sqrt{65}} \implies \ell^2 = \frac{400}{65} \approx 6.15$.
4. Thus $[\ell^2] = 6$.

---
