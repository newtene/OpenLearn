---
deckId: "jee-mathematics-hyperbola-pair-of-tangents-and-chords-deck-01"
lessonId: "jee-mathematics-hyperbola-pair-of-tangents-and-chords"
title: "Pair of Tangents, Director Circle, and Chords - Deck 1"
subject: "Mathematics"
chapter: "Hyperbola"
description: "Comprehensive flashcards covering pair of tangents from an external point, director circle existence and equations, chord of contact, and midpoint chords for standard and rectangular hyperbolas."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [pair-of-tangents, definitions, tangents]
- **Source:** lesson-notes

**Front:**
What does the combined second-degree equation $T^2 = S S_1$ geometrically represent when drawn from an external point $P(x_1, y_1)$ to a hyperbola $S = 0$?

**Hint:**
Think about what happens when you fire two straight lines from a point outside a conic section.

**Solution:**
**Answer:** It represents the **combined pair of tangents** drawn from the external point $P(x_1, y_1)$ to the hyperbola.
1. $S = 0$ is the hyperbola equation $\frac{x^2}{a^2} - \frac{y^2}{b^2} - 1 = 0$.
2. $S_1$ is the value obtained by substituting $(x_1, y_1)$ into $S$.
3. $T = 0$ is the polar or tangent expression evaluated at $(x_1, y_1)$.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [pair-of-tangents, formulas, standard-hyperbola]
- **Source:** lesson-notes

**Front:**
Write down the explicit expanded formula of $T^2 = S S_1$ for the standard hyperbola $\frac{x^2}{a^2} - \frac{y^2}{b^2} - 1 = 0$ with respect to the point $(x_1, y_1)$.

**Hint:**
Substitute $T = \frac{xx_1}{a^2} - \frac{yy_1}{b^2} - 1$, $S = \frac{x^2}{a^2} - \frac{y^2}{b^2} - 1$, and $S_1 = \frac{x_1^2}{a^2} - \frac{y_1^2}{b^2} - 1$ into $T^2 = S S_1$.

**Solution:**
**Answer:** 
$$\left(\frac{xx_1}{a^2} - \frac{yy_1}{b^2} - 1\right)^2 = \left(\frac{x^2}{a^2} - \frac{y^2}{b^2} - 1\right)\left(\frac{x_1^2}{a^2} - \frac{y_1^2}{b^2} - 1\right)$$
1. Left side is $T^2$.
2. Right side is product $S \cdot S_1$.
3. This single equation combines both tangent lines into one second-degree curve.

---

## Card 3
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [pair-of-tangents, derivations, discriminant]
- **Source:** lesson-notes

**Front:**
Outline the key steps in deriving $T^2 = S S_1$ by considering a line passing through $P(x_1, y_1)$ meeting the hyperbola $S = 0$.

**Hint:**
Use point division parameter $\lambda$ for any point on the secant line $PQ$, substitute into $S = 0$, and use the tangency condition (discriminant = 0).

**Solution:**
**Answer:** 
1. Let any point on line $PQ$ dividing $PQ$ in ratio $\lambda:1$ be $R\left(\frac{\lambda x + x_1}{\lambda + 1}, \frac{\lambda y + y_1}{\lambda + 1}\right)$.
2. Substitute $R$ into $S = 0$ to get a quadratic in $\lambda$: $\lambda^2 S + 2\lambda T + S_1 = 0$.
3. For $PQ$ to be tangent, the roots in $\lambda$ must be coincident, so set the discriminant $\Delta = (2T)^2 - 4SS_1 = 0$, yielding $T^2 = SS_1$.

---

## Card 4
- **Type:** application
- **Difficulty:** medium
- **Tags:** [pair-of-tangents, problems, calculations]
- **Source:** lesson-notes

**Front:**
What condition on $S_1$ must be satisfied for two real and distinct tangents to be drawn from $P(x_1, y_1)$ to a hyperbola $S = 0$?

**Hint:**
Examine the quadratic equation in $\lambda$ ($\lambda^2 S + 2\lambda T + S_1 = 0$) and ensure real intersection points exist.

**Solution:**
**Answer:** $S_1 < 0$ (the point $P(x_1, y_1)$ must lie **outside** the hyperbola branches).
1. If $S_1 = 0$, $P$ lies on the hyperbola, so tangents degenerate into a single tangent.
2. If $S_1 > 0$, $P$ lies inside the conjugate region/branches where no real tangents can be drawn.

---

## Card 5
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [director-circle, definitions, loci]
- **Source:** lesson-notes

**Front:**
Define the **director circle** of a conic section, specifically for a hyperbola.

**Hint:**
Think about the geometric locus of the point of intersection of two perpendicular tangents.

**Solution:**
**Answer:** The director circle is the locus of the point of intersection of two **perpendicular tangents** drawn to the hyperbola.
1. The angle between the two tangents is always $90^\circ$.
2. For a standard hyperbola, it is a concentric circle centred at the origin $(0, 0)$.

---

## Card 6
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [director-circle, formulas, standard-hyperbola]
- **Source:** lesson-notes

**Front:**
What is the equation of the director circle for the standard hyperbola $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$? State its existence condition.

**Hint:**
Compare with the ellipse equation $x^2 + y^2 = a^2 + b^2$, noting the sign change for hyperbolas.

**Solution:**
**Answer:** $x^2 + y^2 = a^2 - b^2$, which exists **only when $a > b$**.
1. Equation: $x^2 + y^2 = a^2 - b^2$.
2. Existence condition: $a > b$ (since radius squared must be positive).
3. If $a = b$ (rectangular hyperbola), radius is $0$ (point circle at origin).

---

## Card 7
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [director-circle, derivations, slopes]
- **Source:** lesson-notes

**Front:**
Outline how the director circle equation $x^2 + y^2 = a^2 - b^2$ is derived using the slope form of tangents.

**Hint:**
Start with tangent $y = mx \pm \sqrt{a^2 m^2 - b^2}$ passing through $(h, k)$, form a quadratic in $m$, and use $m_1 m_2 = -1$.

**Solution:**
**Answer:**
1. Tangent of slope $m$ is $y - mx = \pm \sqrt{a^2 m^2 - b^2}$. Passing through $(h, k)$: $(k - mh)^2 = a^2 m^2 - b^2$.
2. Rearrange as quadratic in $m$: $(h^2 - a^2)m^2 - 2hkm + (k^2 + b^2) = 0$.
3. For perpendicular tangents, product of roots $m_1 m_2 = \frac{k^2 + b^2}{h^2 - a^2} = -1 \implies h^2 + k^2 = a^2 - b^2$.

---

## Card 8
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [director-circle, comparison, ellipse]
- **Source:** lesson-notes

**Front:**
Compare the director circle equations and existence conditions for an ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ versus a hyperbola $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$.

**Hint:**
Check the sign between $a^2$ and $b^2$ and whether it ever fails to exist.

**Solution:**
**Answer:**
1. **Ellipse:** $x^2 + y^2 = a^2 + b^2$, always exists for any positive $a, b$.
2. **Hyperbola:** $x^2 + y^2 = a^2 - b^2$, exists **only if $a > b$**.
3. For rectangular hyperbola ($a = b$), hyperbola director circle collapses to the origin $(0,0)$.

---

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [director-circle, problems, calculations]
- **Source:** lesson-notes

**Front:**
Find the equation of the director circle of the hyperbola $9x^2 - 16y^2 = 144$.

**Hint:**
First convert the hyperbola equation into standard form $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$.

**Solution:**
**Answer:** $x^2 + y^2 = 7$.
1. Divide given equation by $144$: $\frac{x^2}{16} - \frac{y^2}{9} = 1$.
2. Here $a^2 = 16$ and $b^2 = 9$. Since $16 > 9$, real director circle exists.
3. Apply formula $x^2 + y^2 = a^2 - b^2 = 16 - 9 = 7$.

---

## Card 10
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [chord-of-contact, definitions, tangents]
- **Source:** lesson-notes

**Front:**
What is the **chord of contact** with respect to an external point $P(x_1, y_1)$ for a hyperbola?

**Hint:**
Consider the line segment connecting the two points of tangency of the tangents drawn from $P$.

**Solution:**
**Answer:** It is the straight line joining the two points of contact ($Q$ and $R$) where the tangents drawn from the external point $P(x_1, y_1)$ touch the hyperbola.
1. Denoted by equation $T = 0$.
2. Exists whenever $P$ is outside the hyperbola ($S_1 < 0$).

---

## Card 11
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [chord-of-contact, formulas, standard-hyperbola]
- **Source:** lesson-notes

**Front:**
What is the equation of the chord of contact for the standard hyperbola $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ with respect to point $(x_1, y_1)$?

**Hint:**
It shares the exact same algebraic form as the tangent equation when $(x_1, y_1)$ is outside the curve.

**Solution:**
**Answer:** 
$$T = 0 \implies \frac{xx_1}{a^2} - \frac{yy_1}{b^2} - 1 = 0$$
1. Formally identical to $T = 0$.
2. For rectangular hyperbola $xy = c^2$, it is $\frac{xy_1 + x_1 y}{2} - c^2 = 0$.

---

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [chord-of-contact, problems, calculations]
- **Source:** lesson-notes

**Front:**
Find the equation of the chord of contact of tangents drawn from $(4, 3)$ to the hyperbola $\frac{x^2}{16} - \frac{y^2}{9} = 1$.

**Hint:**
Substitute $x_1 = 4, y_1 = 3, a^2 = 16, b^2 = 9$ into $T = 0$.

**Solution:**
**Answer:** $3x - 4y = 12$.
1. Apply $T = 0$: $\frac{x(4)}{16} - \frac{y(3)}{9} - 1 = 0$.
2. Simplify fractions: $\frac{x}{4} - \frac{y}{3} = 1$.
3. Multiply by $12$: $3x - 4y = 12$.

---

## Card 13
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [midpoint-chord, definitions, chords]
- **Source:** lesson-notes

**Front:**
What does the equation $T = S_1$ represent when $P(x_1, y_1)$ is a given point inside or between the branches of a hyperbola?

**Hint:**
Think about chords whose geometry is anchored by their middle point rather than endpoints.

**Solution:**
**Answer:** It represents the equation of the **unique chord** of the hyperbola whose **midpoint** is $P(x_1, y_1)$.
1. $T$ is the tangent expression evaluated at $(x_1, y_1)$.
2. $S_1$ is the hyperbola expression evaluated at $(x_1, y_1)$.

---

## Card 14
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [midpoint-chord, formulas, standard-hyperbola]
- **Source:** lesson-notes

**Front:**
Write down the explicit formula for the chord of the standard hyperbola $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ whose midpoint is given as $(x_1, y_1)$.

**Hint:**
Expand $T = S_1$ into $\frac{xx_1}{a^2} - \frac{yy_1}{b^2} - 1 = \frac{x_1^2}{a^2} - \frac{y_1^2}{b^2} - 1$.

**Solution:**
**Answer:** 
$$\frac{xx_1}{a^2} - \frac{yy_1}{b^2} = \frac{x_1^2}{a^2} - \frac{y_1^2}{b^2}$$
1. The $-1$ terms on both sides cancel out.
2. For rectangular hyperbola $xy = c^2$, it is $\frac{xy_1 + x_1 y}{2} = x_1 y_1$.

---

## Card 15
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [midpoint-chord, derivations, slopes]
- **Source:** lesson-notes

**Front:**
Outline the derivation of the midpoint chord formula $T = S_1$ using chord slope $m = \frac{b^2 x_1}{a^2 y_1}$.

**Hint:**
Let endpoints be $(x_2, y_2)$ and $(x_3, y_3)$ with midpoint $(x_1, y_1)$. Subtract hyperbola equations to find chord slope.

**Solution:**
**Answer:**
1. Midpoint relations: $x_2 + x_3 = 2x_1$, $y_2 + y_3 = 2y_1$.
2. Subtracting hyperbola equations at endpoints gives slope $m = \frac{y_2 - y_3}{x_2 - x_3} = \frac{b^2(x_2 + x_3)}{a^2(y_2 + y_3)} = \frac{b^2 x_1}{a^2 y_1}$.
3. Using point-slope form with $(x_1, y_1)$ and simplifying yields $\frac{xx_1}{a^2} - \frac{yy_1}{b^2} = \frac{x_1^2}{a^2} - \frac{y_1^2}{b^2}$.

---

## Card 16
- **Type:** application
- **Difficulty:** medium
- **Tags:** [midpoint-chord, problems, calculations]
- **Source:** lesson-notes

**Front:**
Find the equation of the chord of the hyperbola $\frac{x^2}{9} - \frac{y^2}{4} = 1$ whose midpoint is $(6, 2)$.

**Hint:**
Evaluate $T$ and $S_1$ at $(6, 2)$ using $T = S_1$.

**Solution:**
**Answer:** $4x - 3y = 18$.
1. $T = \frac{6x}{9} - \frac{2y}{4} - 1 = \frac{2x}{3} - \frac{y}{2} - 1$.
2. $S_1 = \frac{36}{9} - \frac{4}{4} - 1 = 4 - 1 - 1 = 2$.
3. Set $T = S_1 \implies \frac{2x}{3} - \frac{y}{2} - 1 = 2 \implies \frac{2x}{3} - \frac{y}{2} = 3 \implies 4x - 3y = 18$.

---

## Card 17
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [formulas, comparison, tangent-vs-chord]
- **Source:** lesson-notes

**Front:**
Compare the geometric meaning and algebraic equations of $T = 0$, $T^2 = S S_1$, and $T = S_1$ for a hyperbola $S = 0$.

**Hint:**
Distinguish between tangent at a point/chord of contact, pair of tangents, and chord with a given midpoint.

**Solution:**
**Answer:**
1. **$T = 0$:** Tangent at $(x_1, y_1)$ (if on curve) or Chord of Contact from $(x_1, y_1)$ (if outside curve).
2. **$T^2 = S S_1$:** Combined pair of tangents drawn from external point $(x_1, y_1)$.
3. **$T = S_1$:** Unique chord of the hyperbola whose midpoint is $(x_1, y_1)$.

---

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [traps, common-mistakes, director-circle]
- **Source:** lesson-notes

**Front:**
What is the most common student error regarding the director circle of a hyperbola in JEE, and what is the correct rule?

**Hint:**
Think about confusing hyperbola with ellipse formulas and forgetting the existence condition $a > b$.

**Solution:**
**Answer:** 
- **Wrong:** Assuming the director circle is $x^2 + y^2 = a^2 + b^2$ (ellipse formula) or that it always exists.
- **Right:** For a hyperbola, the director circle is $x^2 + y^2 = a^2 - b^2$, and it exists **only when $a > b$**. If $a \le b$, no real director circle exists.

---

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [director-circle, visualization, geometry]
- **Source:** lesson-notes

**Front:**
Describe the visual layout and geometric properties of the director circle and perpendicular tangents for a hyperbola when $a > b$.

**Hint:**
Visualize two branches opening left and right, with tangents drawn at $90^\circ$ intersecting on a circle concentric with the origin.

**Solution:**
**Answer:**
1. A circle of radius $\sqrt{a^2 - b^2}$ centered at the origin $(0, 0)$.
2. Any point taken on this circle can be used to draw two tangents to the hyperbola that intersect at exactly $90^\circ$.
3. For a rectangular hyperbola ($a = b$), the radius becomes $0$, meaning perpendicular tangents can only intersect at the origin (which is impossible since tangents cannot pass through the centre).

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [locus, midpoint-chord, advanced-problems]
- **Source:** lesson-notes

**Front:**
Find the locus of the midpoints of chords of the hyperbola $3x^2 - 2y^2 = 6$ that make an angle of $45^\circ$ with the positive $x$-axis.

**Hint:**
Let midpoint be $(h, k)$, write chord equation using $T = S_1$, find its slope in terms of $h, k$, and set $m = \tan 45^\circ = 1$.

**Solution:**
**Answer:** $3x - 2y = 0$.
1. Hyperbola $S \equiv 3x^2 - 2y^2 - 6 = 0$. Chord with midpoint $(h, k)$ is $3hx - 2ky = 3h^2 - 2k^2$.
2. Slope of this chord is $m = \frac{3h}{2k}$.
3. Given angle $45^\circ \implies m = \tan 45^\circ = 1 \implies \frac{3h}{2k} = 1 \implies 3h = 2k$.
4. Replacing $(h, k)$ with $(x, y)$ gives locus $3x - 2y = 0$.
