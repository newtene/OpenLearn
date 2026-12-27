---
deckId: "jee-mathematics-ellipse-geometric-and-reflection-properties-deck-02"
lessonId: "jee-mathematics-ellipse-geometric-and-reflection-properties"
title: "Ellipse Geometric Highlights: Tangent Directrix Property and Reflection Laws"
subject: "Mathematics"
chapter: "Ellipse"
description: "Master tangent-directrix right-angle properties, focal ray reflection laws, angle bisector theorems with normals, and common JEE traps."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [tangent, directrix, focus, right-angle]
- **Source:** geometric-and-reflection-properties.md

**Front:**
State Property V regarding the segment connecting the point of contact $P(\theta)$ on an ellipse to the intersection $Q$ with the directrix.

**Hint:**
Think about what angle $PQ$ subtends at the corresponding focus $F(ae, 0)$.

**Solution:**
**Answer:**
1. **Tangent-Directrix Property:** If a tangent is drawn at any non-vertex point $P(\theta)$ on the ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ ($a > b$) and extended to meet the corresponding directrix $x = \frac{a}{e}$ at $Q$, then the segment $PQ$ subtends a **right angle** ($90^\circ$) at the corresponding focus $F(ae, 0)$.
2. That is, $\angle PFQ = 90^\circ$.

## Card 2
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [tangent, directrix, slope, right-angle]
- **Source:** geometric-and-reflection-properties.md

**Front:**
Outline how the slopes of $PF$ and $FQ$ are multiplied to prove $\angle PFQ = 90^\circ$ for a tangent at $P(\theta)$ and directrix point $Q$.

**Hint:**
Find coordinates of $P(a\cos\theta, b\sin\theta)$, $F(ae, 0)$, and $Q\left(\frac{a}{e}, \frac{b}{\sin\theta}(1 - \frac{\cos\theta}{e})\right)$, then compute $m_1 m_2$.

**Solution:**
**Answer:**
1. Compute the slope of $PF$: $m_1 = \frac{b\sin\theta}{a(\cos\theta - e)}$.
2. Compute the slope of $FQ$: $m_2 = \frac{b(e - \cos\theta)}{a\sin\theta(1 - e^2)}$.
3. Multiply them: $m_1 m_2 = -\frac{b^2}{a^2(1 - e^2)}$. Since $b^2 = a^2(1 - e^2)$, $m_1 m_2 = -1$, proving $PF \perp FQ$.

## Card 3
- **Type:** application
- **Difficulty:** medium
- **Tags:** [tangent, directrix, focus, slopes]
- **Source:** geometric-and-reflection-properties.md

**Front:**
A tangent at $P$ to an ellipse meets the directrix $x = \frac{a}{e}$ at $Q$. If $P = (4, 3)$, $Q = (8, 1)$, and the focus $F$ lies on the $x$-axis at $(k, 0)$, find the possible values of $k$.

**Hint:**
Use $m_{PF} \cdot m_{QF} = -1$ from Property V.

**Solution:**
**Answer:**
1. Let $F = (k, 0)$. Slopes are $m_{PF} = \frac{3}{4 - k}$ and $m_{QF} = \frac{1}{8 - k}$.
2. By Property V, $\frac{3}{(4 - k)(8 - k)} = -1 \implies (4 - k)(8 - k) = -3$.
3. Expand to $k^2 - 12k + 35 = 0 \implies (k - 5)(k - 7) = 0$, giving $k = 5$ or $k = 7$.

## Card 4
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [reflection-property, foci, ray-tracing, whispering-gallery]
- **Source:** geometric-and-reflection-properties.md

**Front:**
State the Optical/Acoustic Reflection Property of an ellipse.

**Hint:**
What happens to a ray originating from one focus when it hits any point on the ellipse?

**Solution:**
**Answer:**
1. **Reflection Property:** Any ray of light or sound emanating from one focus $S$ of an ellipse reflects off the curve at any point $P$ and passes **directly through the other focus $S'$**.
2. This is the geometric principle behind whispering galleries and elliptical reflectors.

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [reflection-property, normal, angle-bisector]
- **Source:** geometric-and-reflection-properties.md

**Front:**
How does the **normal** at any point $P$ on an ellipse relate to the focal distances $PS$ and $PS'$?

**Hint:**
Think about angle bisectors of $\triangle SPS'$.

**Solution:**
**Answer:**
1. The **normal** at point $P$ on an ellipse **bisects the interior angle $\angle SPS'$** formed by the focal radii $PS$ and $PS'$.
2. Conversely, the **tangent** at $P$ bisects the **exterior angle** between $PS$ and $PS'$ extended.

## Card 6
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [reflection-property, image-focus, collinearity]
- **Source:** geometric-and-reflection-properties.md

**Front:**
Explain how reflecting focus $S$ across the tangent at $P$ to obtain $S''$ proves that $S', P, S''$ are collinear.

**Hint:**
Use the triangle inequality for shortest path on the tangent line and uniqueness of the tangent point on the ellipse.

**Solution:**
**Answer:**
1. Let $S''$ be the reflection of $S$ in the tangent at $P$, so $PS = PS''$ and the tangent is the perpendicular bisector of $SS''$.
2. For any other point $R$ on the tangent, $S'R + RS = S'R + RS'' \ge S'S''$.
3. Since $P$ is the unique point on the tangent that also touches the ellipse (where $S'P + PS = 2a$), $P$ minimizes this distance sum, forcing $S', P, S''$ to be strictly collinear.

## Card 7
- **Type:** application
- **Difficulty:** medium
- **Tags:** [reflection-property, reflected-ray, equation]
- **Source:** geometric-and-reflection-properties.md

**Front:**
A ray emanating from focus $S(3, 0)$ of the ellipse $\frac{x^2}{25} + \frac{y^2}{16} = 1$ strikes the ellipse at $P(0, 4)$. Find the equation of the reflected ray.

**Hint:**
Identify the other focus $S'(-3, 0)$ and use the two-point form for line $PS'$.

**Solution:**
**Answer:**
1. Here $a = 5, b = 4, e = \frac{3}{5}$, so the foci are $S(3, 0)$ and $S'(-3, 0)$.
2. By the Reflection Property, the ray reflecting at $P(0, 4)$ passes through the other focus $S'(-3, 0)$.
3. Equation of the line through $(0, 4)$ and $(-3, 0)$ in intercept form is $\frac{x}{-3} + \frac{y}{4} = 1 \implies 4x - 3y + 12 = 0$.

## Card 8
- **Type:** application
- **Difficulty:** hard
- **Tags:** [normal, angle-bisector, focal-ratio, coordinates]
- **Source:** geometric-and-reflection-properties.md

**Front:**
The normal at $P\left(\theta = \frac{\pi}{3}\right)$ on the ellipse $\frac{x^2}{25} + \frac{y^2}{16} = 1$ meets the major axis at $Q$. If $S(3, 0)$ and $S'(-3, 0)$ are the foci, what is the ratio $SQ : S'Q$?

**Hint:**
Use the Angle Bisector Theorem with $SQ : S'Q = SP : S'P$, where $SP = a - ex_1$ and $S'P = a + ex_1$.

**Solution:**
**Answer:**
1. Here $a = 5, b = 4, e = \frac{3}{5}$. Point $P = \left(5\cos\frac{\pi}{3}, 4\sin\frac{\pi}{3}\right) = \left(\frac{5}{2}, 2\sqrt{3}\right)$, so $x_1 = \frac{5}{2}$.
2. Focal distances: $SP = a - ex_1 = 5 - \frac{3}{5}\left(\frac{5}{2}\right) = \frac{7}{2}$, and $S'P = 5 + \frac{3}{2} = \frac{13}{2}$.
3. By the Reflection Property, normal $PQ$ bisects $\angle SPS'$, so $\frac{SQ}{S'Q} = \frac{SP}{S'P} = \frac{7/2}{13/2} = 7 : 13$.

## Card 9
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [tangent, normal, angle-bisectors, reflection]
- **Source:** geometric-and-reflection-properties.md

**Front:**
Compare the roles of the tangent and the normal at a point $P$ on an ellipse with respect to the focal radii $PS$ and $PS'$.

**Hint:**
One bisects the interior angle and the other bisects the exterior angle.

**Solution:**
**Answer:**
1. **Normal at $P$:** Bisects the **interior angle** $\angle SPS'$ between the two focal radii. This governs the path of reflected rays passing from one focus to the other.
2. **Tangent at $P$:** Bisects the **exterior angle** formed by one focal radius and the other focal radius extended. It acts as the mirror surface reflecting light from $S$ to $S'$.

## Card 10
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [reflection-property, normal, tangent, common-mistakes]
- **Source:** geometric-and-reflection-properties.md

**Front:**
A student solves a JEE optics problem by setting the *tangent* line as the angle bisector of $\angle SPS'$. Why is this a trap, and what should they have used instead?

**Hint:**
Check which line bisects the interior angle vs. the exterior angle.

**Solution:**
**Answer:**
1. **The Trap:** The tangent line bisects the *exterior* angle between $PS$ and $S'P$ extended, not the interior angle $\angle SPS'$.
2. **The Correction:** To find where the normal meets the major axis or to apply internal angle bisector theorems on $\triangle SPS'$, you must use the **normal** (which bisects $\angle SPS'$), whereas for reflection ray tracing off the mirror surface, the tangent acts as the reflector plane.

## Card 11
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [reflection-property, asset-reference, optics]
- **Source:** geometric-and-reflection-properties.md

**Front:**
Which asset figure illustrates the Reflection Property of an ellipse, and what key optical path does it depict?

**Hint:**
Check the asset referenced in the Reflection Property section.

**Solution:**
**Answer:**
1. The asset is `assets/ellipse-reflex.webp`.
2. It depicts a ray originating from one focus $S$ striking the ellipse wall at $P$ and reflecting cleanly toward the other focus $S'$.

## Card 12
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [directrix, focus, asset-reference]
- **Source:** geometric-and-reflection-properties.md

**Front:**
What does the asset `assets/ellipse-directrix-focus-svg.webp` illustrate regarding the geometry of an ellipse?

**Hint:**
Check Property III and its accompanying figure caption.

**Solution:**
**Answer:**
1. It illustrates the geometric relationship between the focus and directrix of an ellipse.
2. It visually supports the duality where chords of contact from directrix points pass through the focus, and tangents at focal chord endpoints intersect on the directrix.

## Card 13
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [tangent, foci, asset-reference]
- **Source:** geometric-and-reflection-properties.md

**Front:**
What does the asset `assets/ellipse-tangent-svg.webp` represent in relation to ellipse tangents and foci?

**Hint:**
Check Property IV and its figure caption.

**Solution:**
**Answer:**
1. It illustrates a tangent to an ellipse and its geometric relation to the foci.
2. It visually highlights the construction where perpendiculars from both foci onto the tangent have their feet lying on the auxiliary circle.

## Card 14
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [focal-distances, eccentricity, coordinates]
- **Source:** geometric-and-reflection-properties.md

**Front:**
State the formulas for the focal distances $SP$ and $S'P$ of any point $P(x_1, y_1)$ on the standard ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ ($a > b$).

**Hint:**
Recall the focus-directrix property $SP = e \cdot PM$.

**Solution:**
**Answer:**
1. For focus $S(ae, 0)$ and point $P(x_1, y_1)$ on the ellipse:
$$
SP = a - ex_1, \quad S'P = a + ex_1.
$$
2. Their sum is constant: $SP + S'P = 2a$ (the definition of an ellipse).

## Card 15
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [whispering-gallery, ellipse, reflection]
- **Source:** geometric-and-reflection-properties.md

**Front:**
Explain why whispering galleries (circular rooms with elliptical domes) allow a person at one focus to clearly hear a whisper from someone at the other focus.

**Hint:**
Relate this to the Reflection Property of ellipses.

**Solution:**
**Answer:**
1. Sound waves emitted from one focus $S$ radiate in all directions and strike the elliptical ceiling.
2. By the Reflection Property of ellipses, every sound ray reflecting off the elliptical boundary is redirected precisely to the other focus $S'$.
3. This focuses the sound energy constructively at $S'$ with minimal loss, making whispers clearly audible across the room.

## Card 16
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-derivative, tangent, directrix, slope]
- **Source:** geometric-and-reflection-properties.md

**Front:**
The tangent at a non-vertex point $P(\theta)$ on $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ ($a > b$) meets the directrix $x = \frac{a}{e}$ at $Q$. What is the angle subtended by $PQ$ at the corresponding focus $F(ae, 0)$?

**Hint:**
Recall Property V.

**Solution:**
**Answer:**
1. By Property V, the segment $PQ$ subtends a right angle at the corresponding focus $F(ae, 0)$.
2. Therefore, $\angle PFQ = 90^\circ$.

## Card 17
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [auxiliary-circle, director-circle, ellipse, comparison]
- **Source:** geometric-and-reflection-properties.md

**Front:**
Compare the auxiliary circle and the director circle of an ellipse in terms of their definitions and equations for $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$.

**Hint:**
Auxiliary circle is based on the major axis diameter; director circle is the locus of perpendicular tangents.

**Solution:**
**Answer:**
1. **Auxiliary Circle:** Has equation $x^2 + y^2 = a^2$, centered at the origin with radius $a$. It is the locus of feet of focal perpendiculars to tangents and is used for parametric scaling.
2. **Director Circle:** Has equation $x^2 + y^2 = a^2 + b^2$, centered at the origin with radius $\sqrt{a^2 + b^2}$. It is the locus of the point of intersection of mutually perpendicular tangents to the ellipse.

## Card 18
- **Type:** application
- **Difficulty:** medium
- **Tags:** [reflection-property, angle-bisector, ratio]
- **Source:** geometric-and-reflection-properties.md

**Front:**
A ray from focus $S(4, 0)$ of $\frac{x^2}{25} + \frac{y^2}{9} = 1$ reflects off the ellipse at $P$ where $x_P = 2$. If the normal at $P$ meets the major axis at $Q$, find the ratio $SQ : S'Q$.

**Hint:**
Use $a = 5, e = \frac{4}{5}$, find $SP = a - ex_P$ and $S'P = a + ex_P$, and apply the Angle Bisector Theorem.

**Solution:**
**Answer:**
1. Here $a = 5, e = \frac{4}{5}$, so $ex_P = \frac{4}{5}(2) = \frac{8}{5}$.
2. Focal distances are $SP = 5 - \frac{8}{5} = \frac{17}{5}$ and $S'P = 5 + \frac{8}{5} = \frac{33}{5}$.
3. By the Reflection Property and Angle Bisector Theorem, $\frac{SQ}{S'Q} = \frac{SP}{S'P} = \frac{17/25}{33/25} = 17 : 33$.

## Card 19
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [quiz-derivative, focal-perpendiculars, product]
- **Source:** geometric-and-reflection-properties.md

**Front:**
If $p_1$ and $p_2$ are the lengths of the perpendiculars from the foci of $\frac{x^2}{64} + \frac{y^2}{36} = 1$ onto any tangent, what is the exact value of $p_1 p_2$?

**Hint:**
Identify $b^2$ from the ellipse equation and apply Property IV.

**Solution:**
**Answer:**
1. From $\frac{x^2}{64} + \frac{y^2}{36} = 1$, we have $b^2 = 36$.
2. By Property IV, the product of the focal perpendiculars onto any tangent is $p_1 p_2 = b^2 = 36$.

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-derivative, reflection, ray-tracing]
- **Source:** geometric-and-reflection-properties.md

**Front:**
In an ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$, if a ray starts at focus $S$ and strikes the ellipse at $P$, what geometric line at point $P$ bisects the angle $\angle SPS'$?

**Hint:**
Distinguish between tangent and normal bisecting interior vs exterior angles.

**Solution:**
**Answer:**
1. The **normal** at point $P$ bisects the interior angle $\angle SPS'$.
2. (Note: The tangent at $P$ bisects the exterior angle between $PS$ and $S'P$ extended).
