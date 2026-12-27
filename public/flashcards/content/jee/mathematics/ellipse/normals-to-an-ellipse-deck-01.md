---
deckId: "jee-mathematics-ellipse-normals-to-an-ellipse-deck-01"
lessonId: "jee-mathematics-ellipse-normals-to-an-ellipse"
title: "Normals to an Ellipse: Point and Parametric Forms"
subject: "Mathematics"
chapter: "Ellipse"
description: "Master the definition of normals, point form equations, parametric coordinates, and standard normal derivations for ellipses."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [geometry, normals, definition]
- **Source:** public/openlearn/content/jee/mathematics/ellipse/normals-to-an-ellipse.md

**Front:**
What is the geometric definition of a normal line to an ellipse at a point $P$?

**Hint:**
Think about the relationship between the tangent line at $P$ and the perpendicularity condition in coordinate geometry.

**Solution:**
**Answer:** A normal to an ellipse at a point $P$ is the straight line passing through $P$ that is perpendicular ($90^\circ$) to the tangent line at $P$.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [normals, point-form, equation]
- **Source:** public/openlearn/content/jee/mathematics/ellipse/normals-to-an-ellipse.md

**Front:**
What is the equation of the normal to the standard ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ at the point $P(x_1, y_1)$?

**Hint:**
It involves $a^2 x / x_1$ and $b^2 y / y_1$ with a minus sign and $a^2 - b^2$ on the right side.

**Solution:**
**Answer:** $\frac{a^2 x}{x_1} - \frac{b^2 y}{y_1} = a^2 - b^2$, valid when $x_1 \neq 0$ and $y_1 \neq 0$.

---

## Card 3
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [normals, derivation, slope]
- **Source:** public/openlearn/content/jee/mathematics/ellipse/normals-to-an-ellipse.md

**Front:**
Starting from the tangent equation $\frac{xx_1}{a^2} + \frac{yy_1}{b^2} = 1$, outline the steps to derive the point form of the normal at $P(x_1, y_1)$.

**Hint:**
Find the slope of the tangent, take its negative reciprocal for the normal slope, and apply the point-slope formula.

**Solution:**
**Answer:** 
1. Rewrite tangent slope $m_T = -\frac{b^2 x_1}{a^2 y_1}$.
2. Normal slope $m_N = -\frac{1}{m_T} = \frac{a^2 y_1}{b^2 x_1}$.
3. Apply point-slope form $y - y_1 = m_N(x - x_1)$ and cross-multiply to obtain $\frac{a^2 x}{x_1} - \frac{b^2 y}{y_1} = a^2 - b^2$.

---

## Card 4
- **Type:** application
- **Difficulty:** easy
- **Tags:** [normals, point-form, calculation]
- **Source:** public/openlearn/content/jee/mathematics/ellipse/normals-to-an-ellipse.md

**Front:**
Find the equation of the normal to the ellipse $\frac{x^2}{25} + \frac{y^2}{16} = 1$ at the point $P\left(3, \frac{16}{5}\right)$.

**Hint:**
Substitute $a^2 = 25$, $b^2 = 16$, $x_1 = 3$, and $y_1 = \frac{16}{5}$ into the point form formula.

**Solution:**
**Answer:** 
1. Substitute into $\frac{25x}{3} - \frac{16y}{16/5} = 25 - 16$.
2. Simplify to $\frac{25x}{3} - 5y = 9$.
3. Multiply by $3$ to get $25x - 15y = 27$.

---

## Card 5
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [tangent, normal, comparison]
- **Source:** public/openlearn/content/jee/mathematics/ellipse/normals-to-an-ellipse.md

**Front:**
Compare the algebraic sign between the $x$ and $y$ terms in the point form of the tangent versus the point form of the normal for $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$.

**Hint:**
Look at $\frac{xx_1}{a^2} + \frac{yy_1}{b^2} = 1$ vs $\frac{a^2 x}{x_1} - \frac{b^2 y}{y_1} = a^2 - b^2$.

**Solution:**
**Answer:** 
1. Tangent uses a **plus** sign: $\frac{xx_1}{a^2} + \frac{yy_1}{b^2} = 1$.
2. Normal uses a **minus** sign: $\frac{a^2 x}{x_1} - \frac{b^2 y}{y_1} = a^2 - b^2$.

---

## Card 6
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [vertices, edge-cases, trap]
- **Source:** public/openlearn/content/jee/mathematics/ellipse/normals-to-an-ellipse.md

**Front:**
Why does the point form equation $\frac{a^2 x}{x_1} - \frac{b^2 y}{y_1} = a^2 - b^2$ fail when $y_1 = 0$, and what is the normal in that case?

**Hint:**
$y_1 = 0$ corresponds to a vertex on the major axis where division by zero occurs.

**Solution:**
**Answer:** 
1. Division by $y_1 = 0$ is undefined.
2. When $y_1 = 0$, $P$ is a vertex $(\pm a, 0)$, the tangent is vertical ($x = \pm a$), and the normal is the major axis: $y = 0$.

---

## Card 7
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [parametric, normals, equation]
- **Source:** public/openlearn/content/jee/mathematics/ellipse/normals-to-an-ellipse.md

**Front:**
What is the equation of the normal to $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ in terms of the eccentric angle parameter $\theta$?

**Hint:**
Substitute $x_1 = a\cos\theta$ and $y_1 = b\sin\theta$ into the point form.

**Solution:**
**Answer:** $\frac{ax}{\cos\theta} - \frac{by}{\sin\theta} = a^2 - b^2$, valid for $\theta \neq \frac{n\pi}{2}$ ($n \in \mathbb{Z}$).

---

## Card 8
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [parametric, derivation, normals]
- **Source:** public/openlearn/content/jee/mathematics/ellipse/normals-to-an-ellipse.md

**Front:**
Derive the parametric normal equation $\frac{ax}{\cos\theta} - \frac{by}{\sin\theta} = a^2 - b^2$ from the point form.

**Hint:**
Use $x_1 = a\cos\theta$ and $y_1 = b\sin\theta$ and simplify the denominators.

**Solution:**
**Answer:** 
1. Start with $\frac{a^2 x}{a\cos\theta} - \frac{b^2 y}{b\sin\theta} = a^2 - b^2$.
2. Cancel one power of $a$ and $b$ from the first and second terms respectively to get $\frac{ax}{\cos\theta} - \frac{by}{\sin\theta} = a^2 - b^2$.

---

## Card 9
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [eccentric-angle, parameter, definition]
- **Source:** public/openlearn/content/jee/mathematics/ellipse/normals-to-an-ellipse.md

**Front:**
What are the parametric coordinates of a general point $P$ on the ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ in terms of eccentric angle $\theta$?

**Hint:**
It involves $a\cos\theta$ and $b\sin\theta$.

**Solution:**
**Answer:** $P(\theta) \equiv (a\cos\theta, b\sin\theta)$, where $\theta \in [0, 2\pi)$.

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [parametric, calculation, normals]
- **Source:** public/openlearn/content/jee/mathematics/ellipse/normals-to-an-ellipse.md

**Front:**
Find the equation of the normal to the ellipse $\frac{x^2}{16} + \frac{y^2}{9} = 1$ at the point where $\theta = \frac{\pi}{3}$.

**Hint:**
Here $a = 4$, $b = 3$, $a^2 - b^2 = 7$. Substitute $\cos(\pi/3) = \frac{1}{2}$ and $\sin(\pi/3) = \frac{\sqrt{3}}{2}$.

**Solution:**
**Answer:** 
1. Use $\frac{4x}{\cos(\pi/3)} - \frac{3y}{\sin(\pi/3)} = 7$.
2. Substitute values: $\frac{4x}{1/2} - \frac{3y}{\sqrt{3}/2} = 7$.
3. Simplify to $8x - 2\sqrt{3}y = 7$.

---

## Card 11
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [point-form, parametric-form, comparison]
- **Source:** public/openlearn/content/jee/mathematics/ellipse/normals-to-an-ellipse.md

**Front:**
When is it preferable to use the parametric form of the normal rather than the point form in JEE problems?

**Hint:**
Think about problems involving loci, multiple points on the ellipse, or angles.

**Solution:**
**Answer:** The parametric form uses a single variable $\theta$ instead of two coordinates $(x_1, y_1)$ constrained by the ellipse equation, making it much easier for handling loci, multiple points of contact, and trigonometric reductions.

---

## Card 12
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [edge-cases, trigonometric, trap]
- **Source:** public/openlearn/content/jee/mathematics/ellipse/normals-to-an-ellipse.md

**Front:**
What happens to the parametric normal equation $\frac{ax}{\cos\theta} - \frac{by}{\sin\theta} = a^2 - b^2$ when $\theta = \frac{\pi}{2}$?

**Hint:**
$\sin(\pi/2) = 1$ and $\cos(\pi/2) = 0$, leading to division by $\cos\theta$.

**Solution:**
**Answer:** 
1. Division by $\cos(\pi/2) = 0$ is undefined.
2. When $\theta = \frac{\pi}{2}$, the point is $(0, b)$ (minor-axis extremity), where the tangent is horizontal ($y = b$), so the normal is the minor axis: $x = 0$.

---

## Card 13
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [diagram, normals, family]
- **Source:** public/openlearn/content/jee/mathematics/ellipse/normals-to-an-ellipse.md
- **Asset:** assets/ellipse-normal-family.webp

**Front:**
Inspect the normal family diagram (`assets/ellipse-normal-family.webp`). Do normal lines pass through the center of a non-circular ellipse?

**Hint:**
Examine the convergence of normals near the center and principal axes.

**Solution:**
**Answer:** No, except along the major and minor axes (symmetry axes), normals to an ellipse do not pass through the center; they envelope an astroid-like evolute curve.

---

## Card 14
- **Type:** application
- **Difficulty:** hard
- **Tags:** [latus-rectum, eccentricity, derivation]
- **Source:** public/openlearn/content/jee/mathematics/ellipse/normals-to-an-ellipse.md

**Front:**
If the normal at an end of a latus rectum of $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ ($a > b$) passes through an extremity of the minor axis, what equation does the eccentricity $e$ satisfy?

**Hint:**
Use latus rectum end $P(ae, b^2/a)$, write its normal, substitute minor axis end $(0, -b)$, and use $b^2 = a^2(1 - e^2)$.

**Solution:**
**Answer:** 
1. Normal equation at $P$: $\frac{ax}{e} - ay = a^2 - b^2$.
2. Passing through $(0, -b)$ gives $ab = a^2 - b^2 = a^2 e^2 \implies b = ae^2$.
3. Squaring and substituting $b^2 = a^2(1 - e^2)$ yields $e^4 + e^2 - 1 = 0$.

---

## Card 15
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [eccentricity, latus-rectum, definition]
- **Source:** public/openlearn/content/jee/mathematics/ellipse/normals-to-an-ellipse.md

**Front:**
What are the coordinates of the ends of the latus rectum in the first and fourth quadrants for the standard ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ ($a > b$)?

**Hint:**
The $x$-coordinate is the focus abscissa $ae$, and $y$ is found by substituting $x = ae$.

**Solution:**
**Answer:** $\left(ae, \pm\frac{b^2}{a}\right)$.

---

## Card 16
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz, point-form, practice]
- **Source:** public/openlearn/content/jee/mathematics/ellipse/normals-to-an-ellipse.quiz.json

**Front:**
What is the equation of the normal to $\frac{x^2}{16} + \frac{y^2}{7} = 1$ at $P\left(2, \frac{\sqrt{21}}{2}\right)$?

**Hint:**
Use $\frac{a^2 x}{x_1} - \frac{b^2 y}{y_1} = a^2 - b^2$ with $a^2 = 16, b^2 = 7$.

**Solution:**
**Answer:** 
1. $\frac{16x}{2} - \frac{7y}{\sqrt{21}/2} = 16 - 7 = 9$.
2. Simplifies to $8x - \frac{14}{\sqrt{21}}y = 9 \implies 8x - \frac{2\sqrt{21}}{3}y = 9$.

---

## Card 17
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [focus, major-axis, definition]
- **Source:** public/openlearn/content/jee/mathematics/ellipse/normals-to-an-ellipse.md

**Front:**
What are the coordinates of the foci $S$ and $S'$ for the standard ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ ($a > b$)?

**Hint:**
Distance from center to each focus along the major axis is $ae$.

**Solution:**
**Answer:** $S(ae, 0)$ and $S'(-ae, 0)$, where $e = \sqrt{1 - \frac{b^2}{a^2}}$.

---

## Card 18
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [concentric, circle, inscribed]
- **Source:** public/openlearn/content/jee/mathematics/ellipse/normals-to-an-ellipse.md

**Front:**
When finding the largest inscribed circle centered at $(1, 0)$ inside $\frac{x^2}{16} + \frac{y^2}{4} = 1$, why must the radius vector from $(1, 0)$ to the point of contact $P$ be a normal to the ellipse?

**Hint:**
Think about the tangent plane/line at the point of contact between a circle and an enclosing curve.

**Solution:**
**Answer:** 
1. At the point of contact $P$, the circle and ellipse share a common tangent.
2. The radius of a circle is always perpendicular to its tangent at the point of contact.
3. Therefore, the line joining the circle's center $(1, 0)$ to $P$ must be perpendicular to the tangent at $P$, which defines the normal to the ellipse at $P$.

---

## Card 19
- **Type:** application
- **Difficulty:** medium
- **Tags:** [foci, distance, ratio]
- **Source:** public/openlearn/content/jee/mathematics/ellipse/normals-to-an-ellipse.md

**Front:**
If the normal at $P\left(\frac{\pi}{3}\right)$ on $\frac{x^2}{25} + \frac{y^2}{16} = 1$ meets the major axis at $Q$, what is the $x$-coordinate of $Q$?

**Hint:**
Use the parametric normal equation with $\theta = \frac{\pi}{3}$ and set $y = 0$.

**Solution:**
**Answer:** 
1. $\frac{5x}{\cos(\pi/3)} - \frac{4y}{\sin(\pi/3)} = 25 - 16 = 9$.
2. Set $y = 0 \implies \frac{5x}{1/2} = 9 \implies 10x = 9 \implies x = \frac{9}{10}$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [quiz, orthogonal, tangents]
- **Source:** public/openlearn/content/jee/mathematics/ellipse/normals-to-an-ellipse.quiz.json

**Front:**
Perpendicular tangents are drawn from $(3, 4)$ to $\frac{x^2}{16} + \frac{y^2}{9} = 1$ touching at $P$ and $Q$. The normals at $P$ and $Q$ intersect at $(h, k)$. What relation holds between $h$ and $k$?

**Hint:**
Use the locus property of normals at points of contact of perpendicular tangents from $(x_1, y_1)$.

**Solution:**
**Answer:** 
1. The point $(3, 4)$ lies on the director circle $x^2 + y^2 = 16 + 9 = 25$.
2. The normals at the points of contact of perpendicular tangents from $(x_1, y_1)$ intersect on the line $\frac{y}{y_1} = \frac{x}{x_1}$.
3. Substituting $(x_1, y_1) = (3, 4)$ gives $\frac{k}{4} = \frac{h}{3} \implies 4h = 3k$.
