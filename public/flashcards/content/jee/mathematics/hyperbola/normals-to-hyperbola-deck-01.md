---
deckId: "jee-mathematics-hyperbola-normals-to-hyperbola-deck-01"
lessonId: "jee-mathematics-hyperbola-normals-to-hyperbola"
title: "Normals to a Hyperbola"
subject: "Mathematics"
chapter: "Hyperbola"
description: "Master point, slope, and parametric forms of normals to a hyperbola, along with reflection properties and locus problems."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [hyperbola, normal, geometry]
- **Source:** lesson-intro

**Front:** What is the geometric definition of a normal to a hyperbola at a point $P$?
**Hint:** Think about the relationship between the tangent line at point $P$ and the normal line passing through $P$.
**Solution:**
**Answer:** A normal to a hyperbola at a point $P$ is the straight line passing through $P$ that is strictly perpendicular (at a $90^\circ$ angle) to the tangent line drawn to the hyperbola at $P$.

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [hyperbola, normal, point-form]
- **Source:** point-form-normal

**Front:** What is the equation of the normal to the standard hyperbola $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ at the point $(x_1, y_1)$?
**Hint:** Use the point coordinates and substitute $a^2 + b^2 = a^2 e^2$.
**Solution:**
**Answer:** The point form of the normal is:
$$\frac{a^2 x}{x_1} + \frac{b^2 y}{y_1} = a^2 + b^2 = a^2 e^2$$

## Card 3
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [hyperbola, normal, derivation]
- **Source:** point-form-derivation

**Front:** How do you derive the point form of the normal from the equation of the tangent at $(x_1, y_1)$?
**Hint:** Start with the tangent slope $m_T = \frac{b^2 x_1}{a^2 y_1}$, find the normal slope $m_N = -\frac{1}{m_T}$, and apply point-slope form.
**Solution:**
**Answer:** 
1. Tangent slope is $m_T = \frac{b^2 x_1}{a^2 y_1}$, so normal slope is $m_N = -\frac{a^2 y_1}{b^2 x_1}$.
2. Point-slope form gives $y - y_1 = -\frac{a^2 y_1}{b^2 x_1}(x - x_1)$.
3. Rearranging and dividing by $\frac{y_1}{b^2}$ yields $\frac{a^2 x}{x_1} + \frac{b^2 y}{y_1} = a^2 + b^2$.

## Card 4
- **Type:** application
- **Difficulty:** easy
- **Tags:** [hyperbola, normal, problem-solving]
- **Source:** example-1

**Front:** Find the equation of the normal to $16x^2 - 9y^2 = 144$ at the point $\left(5, \frac{16}{3}\right)$.
**Hint:** Convert to standard form $\frac{x^2}{9} - \frac{y^2}{16} = 1$ to identify $a^2 = 9$ and $b^2 = 16$.
**Solution:**
**Answer:**
1. Here $a^2 = 9$ and $b^2 = 16$, so $a^2 + b^2 = 25$.
2. Using $\frac{a^2 x}{x_1} + \frac{b^2 y}{y_1} = a^2 + b^2$:
$$\frac{9x}{5} + \frac{16y}{\frac{16}{3}} = 25 \implies \frac{9x}{5} + 3y = 25 \implies 9x + 15y = 125$$

## Card 5
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [hyperbola, normal, asymptote, slope]
- **Source:** lesson-intro

**Front:** Why is there a strict restriction on the slope $m$ of a normal to a hyperbola, unlike parabolas or ellipses?
**Hint:** Consider the slopes of the asymptotes of a hyperbola.
**Solution:**
**Answer:** Because tangents to a hyperbola can never be shallower than its asymptotes ($|m_T| > \frac{b}{a}$), their perpendicular normals can never be steeper than $\frac{a}{b}$, restricting the normal slope to a bounded interval.

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [hyperbola, normal, slope-form]
- **Source:** slope-form-normal

**Front:** What is the slope form of the equation of a normal of slope $m$ to the hyperbola $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$?
**Hint:** It involves $m$, $a^2$, $b^2$, and a square root denominator.
**Solution:**
**Answer:** The slope form is:
$$y = mx \mp \frac{m(a^2 + b^2)}{\sqrt{a^2 - m^2 b^2}}$$
where $m \in \left(-\frac{a}{b}, \frac{a}{b}\right)$.

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [hyperbola, normal, feet-of-normal]
- **Source:** slope-form-feet

**Front:** What are the coordinates of the feet of the normals (points of contact) for a normal of slope $m$ on $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$?
**Hint:** Solve for $x_1$ and $y_1$ by substituting $y_1 = -\frac{m b^2}{a^2} x_1$ into the hyperbola equation.
**Solution:**
**Answer:** The feet of the normals are given by:
$$\left(\pm \frac{a^2}{\sqrt{a^2 - m^2 b^2}}, \mp \frac{m b^2}{\sqrt{a^2 - m^2 b^2}}\right)$$

## Card 8
- **Type:** application
- **Difficulty:** medium
- **Tags:** [hyperbola, normal, slope-form-problem]
- **Source:** example-2

**Front:** Find the equations of the normals to the hyperbola $3x^2 - 4y^2 = 12$ having slope $1$.
**Hint:** Rewrite as $\frac{x^2}{4} - \frac{y^2}{3} = 1$ ($a^2 = 4, b^2 = 3$), check if $m = 1$ is valid, and apply slope form.
**Solution:**
**Answer:**
1. Here $a^2 = 4, b^2 = 3$, and $m = 1$ (valid since $1 < \frac{2}{\sqrt{3}}$).
2. Using $y = mx \mp \frac{m(a^2 + b^2)}{\sqrt{a^2 - m^2 b^2}}$:
$$y = 1x \mp \frac{1(4 + 3)}{\sqrt{4 - 1(3)}} = x \mp 7$$
3. Equations are $y = x + 7$ and $y = x - 7$.

## Card 9
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [hyperbola, normal, parametric-form]
- **Source:** parametric-form-normal

**Front:** What is the parametric equation of the normal to $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ at the point $P(a\sec\theta, b\tan\theta)$?
**Hint:** Express using trigonometric ratios $\sec\theta$ and $\tan\theta$, or $\cos\theta$ and $\cot\theta$.
**Solution:**
**Answer:** In trigonometric denominator form:
$$\frac{ax}{\sec\theta} + \frac{by}{\tan\theta} = a^2 + b^2 = a^2 e^2$$
Equivalently: $ax\cos\theta + by\cot\theta = a^2 + b^2$.

## Card 10
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [hyperbola, normal, rectangular-hyperbola]
- **Source:** example-3

**Front:** If the normal at $P(\theta)$ on $x^2 - y^2 = a^2$ meets the curve again at $Q(\phi)$, what is the relation between $\tan\phi$ and $\tan\theta$?
**Hint:** Substitute parametric normal into $x^2 - y^2 = a^2$ and use Vieta's product of roots for $y$.
**Solution:**
**Answer:**
1. Normal at $P(\theta)$ is $\frac{x}{\sec\theta} + \frac{y}{\tan\theta} = 2a$.
2. Substituting $x = \sec\theta(2a - y\cot\theta)$ into $x^2 - y^2 = a^2$ gives a quadratic in $y$.
3. Using product of roots $y_P y_A$:
$$\tan\phi = \tan\theta(4\sec^2\theta - 1)$$

## Card 11
- **Type:** application
- **Difficulty:** hard
- **Tags:** [hyperbola, normal, circle-property]
- **Source:** example-4

**Front:** The tangent and normal at a point on $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ cut the $y$-axis at $A$ and $B$. What special points of the hyperbola lie on the circle with diameter $AB$?
**Hint:** Find $y$-intercepts $A(0, -b\cot\theta)$ and $B\left(0, \frac{a^2 e^2 \tan\theta}{b}\right)$, write the circle equation, and test the foci.
**Solution:**
**Answer:**
1. $A = (0, -b\cot\theta)$ and $B = \left(0, \frac{a^2 e^2 \tan\theta}{b}\right)$.
2. Circle diameter form: $x^2 + (y + b\cot\theta)\left(y - \frac{a^2 e^2 \tan\theta}{b}\right) = 0$.
3. Substituting the foci $(\pm ae, 0)$ satisfies the equation, proving the circle **always passes through the foci**.

## Card 12
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [hyperbola, normal, locus]
- **Source:** example-5

**Front:** How do you set up the locus of midpoints $(h, k)$ for normal chords of $x^2 - y^2 = a^2$?
**Hint:** Write the chord equation with midpoint $(h, k)$ as $T = S_1$, and compare coefficients with the parametric normal.
**Solution:**
**Answer:**
1. Chord with midpoint $(h, k)$ is $hx - ky = h^2 - k^2$.
2. Compare with parametric normal $x\cos\theta + y\cot\theta = 2a$ to express $\sec\theta$ and $\tan\theta$ in terms of $h, k$.
3. Eliminate $\theta$ using $\sec^2\theta - \tan^2\theta = 1$ to obtain $(y^2 - x^2)^3 = 4a^2 x^2 y^2$.

## Card 13
- **Type:** application
- **Difficulty:** hard
- **Tags:** [hyperbola, normal, locus-result]
- **Source:** example-5

**Front:** What is the Cartesian equation for the locus of midpoints of normal chords of the rectangular hyperbola $x^2 - y^2 = a^2$?
**Hint:** Result derived from equating chord $T = S_1$ with the normal line.
**Solution:**
**Answer:** The locus equation is:
$$(y^2 - x^2)^3 = 4a^2 x^2 y^2$$

## Card 14
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [hyperbola, ellipse, normal, comparison]
- **Source:** common-mistakes

**Front:** How does the sign in the point-form equation of a normal differ between an ellipse ($\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$) and a hyperbola ($\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$)?
**Hint:** Recall the signs in point-form tangents vs. normals for both conics.
**Solution:**
**Answer:**
- Ellipse normal: $\frac{a^2 x}{x_1} - \frac{b^2 y}{y_1} = a^2 - b^2$ (minus sign).
- Hyperbola normal: $\frac{a^2 x}{x_1} + \frac{b^2 y}{y_1} = a^2 + b^2 = a^2 e^2$ (plus sign on both terms).

## Card 15
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [hyperbola, normal, trap, domain]
- **Source:** common-mistakes

**Front:** Why does calculating a normal of slope $m = 2$ for the hyperbola $\frac{x^2}{4} - \frac{y^2}{9} = 1$ fail?
**Hint:** Check the discriminant/denominator condition under the slope form radical.
**Solution:**
**Answer:** 
1. Here $a = 2, b = 3$, so real normals only exist for $|m| < \frac{a}{b} = \frac{2}{3}$.
2. Since $m = 2$ violates this condition ($a^2 - m^2 b^2 = 4 - 4(9) = -32 < 0$), **no real normal** of slope $2$ exists.

## Card 16
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [hyperbola, normal, reflection-property]
- **Source:** focal-reflection-property

**Front:** State the optical/reflection property of the normal to a hyperbola regarding focal radii $SP$ and $S'P$.
**Hint:** Think about angle bisectors of the triangle formed by $P$ and the two foci $S, S'$.
**Solution:**
**Answer:** The normal at any point $P$ on a hyperbola bisects the **external angle** between the focal radii $SP$ and $S'P$ (whereas the tangent bisects the internal angle).

## Card 17
- **Type:** application
- **Difficulty:** hard
- **Tags:** [hyperbola, normal, focal-ratio]
- **Source:** example-6

**Front:** If the normal at $P$ on a rectangular hyperbola meets the transverse axis at $N$, what is the ratio $\frac{SN}{SP}$ where $S$ is a focus?
**Hint:** Use the external angle bisector property and the ratio theorem with $SS' = 2ae$ and $e = \sqrt{2}$.
**Solution:**
**Answer:**
1. By the angle bisector theorem, $\frac{SN}{SP} = \frac{S'N}{S'P} = \frac{SN - S'N}{SP - S'P} = \frac{SS'}{|SP - S'P|}$.
2. Since $SS' = 2ae$ and $|SP - S'P| = 2a$, the ratio is $\frac{2ae}{2a} = e$.
3. For a rectangular hyperbola, $e = \sqrt{2}$, so $\frac{SN}{SP} = \sqrt{2}$.

## Card 18
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [hyperbola, normal, geometry, diagram]
- **Source:** lesson-intro

**Front:** What geometric elements are shown alongside a standard hyperbola in standard textbook diagrams of tangents and normals?
**Hint:** Look at the introductory description and asset reference in the lesson.
**Solution:**
**Answer:** Standard diagrams illustrate the hyperbola branches, centre $C$, foci $F_1, F_2$, directrices $D_1, D_2$, asymptotes, and a point $P$ showing both the tangent and perpendicular normal lines.

## Card 19
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [hyperbola, normal, signs, trap]
- **Source:** common-mistakes

**Front:** When using the slope form $y = mx \mp \frac{m(a^2 + b^2)}{\sqrt{a^2 - m^2 b^2}}$, when do you choose the minus sign vs. the plus sign for a positive slope $m > 0$?
**Hint:** Consider which branch of the hyperbola ($x_1 > 0$ vs $x_1 < 0$) has $y_1 < 0$ versus $y_1 > 0$.
**Solution:**
**Answer:** For $m > 0$, the right branch point ($x_1 > 0$) has negative $y_1$, which results in a **negative $y$-intercept**, so the formula uses the **minus sign** ($y = mx - \dots$), while the left branch uses plus.

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [hyperbola, normal, practice]
- **Source:** quiz-adaptation

**Front:** If the normal at eccentric angle $\theta = \frac{\pi}{3}$ on $\frac{x^2}{25} - \frac{y^2}{16} = 1$ is written as $A\sqrt{3}x + By = C\sqrt{3}$, what are $A$ and $B$?
**Hint:** Use parametric normal $5x\cos\left(\frac{\pi}{3}\right) + 4y\cot\left(\frac{\pi}{3}\right) = 41$ and multiply by $\sqrt{3}$.
**Solution:**
**Answer:**
1. Parametric normal gives $5x\left(\frac{1}{2}\right) + 4y\left(\frac{1}{\sqrt{3}}\right) = 41$.
2. Multiply by $2\sqrt{3}$: $5\sqrt{3}x + 8y = 82\sqrt{3}$.
3. Thus $A = 5$ and $B = 8$.
