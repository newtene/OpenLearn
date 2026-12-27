---
deckId: "jee-mathematics-ellipse-chord-of-contact-and-midpoint-chords-deck-01"
lessonId: "jee-mathematics-ellipse-chord-of-contact-and-midpoint-chords"
title: "Chord of Contact, Midpoint Chords, and Focal Chord Properties Deck 1"
subject: "Mathematics"
chapter: "Ellipse"
description: "Master definitions, formulas, derivations, applications, comparisons, traps, diagrams, and quiz items on chord of contact, midpoint chords, and focal chord harmonic mean properties."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [ellipse, chord-of-contact, tangents]
- **Source:** lesson-introduction

**Front:**
What is the geometric definition of the chord of contact when tangents are drawn from an external point $P(x_1, y_1)$ to an ellipse?

**Hint:**
Think about the points where the two tangent lines touch the boundary of the ellipse.

**Solution:**
**Answer:** The chord of contact is the straight line segment joining the two points of tangency $A$ and $B$ where the tangents drawn from the external point $P(x_1, y_1)$ touch the ellipse.
1. External point $P$ lies outside the ellipse ($S_1 > 0$).
2. Two distinct tangents $PA$ and $PB$ are drawn.
3. The chord of contact is the line $AB$ connecting the contact points.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [ellipse, chord-of-contact, formula]
- **Source:** section-1

**Front:**
What is the standard algebraic equation for the chord of contact of the ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ with respect to an external point $P(x_1, y_1)$?

**Hint:**
Use the shorthand tangency notation $T = 0$ by substituting $x^2 \to xx_1$ and $y^2 \to yy_1$.

**Solution:**
**Answer:** $\frac{xx_1}{a^2} + \frac{yy_1}{b^2} = 1$ (or in shorthand notation, $T = 0$).
1. Substitute $x^2 \to xx_1$ and $y^2 \to yy_1$ in the ellipse equation.
2. The resulting linear equation represents the chord joining the two contact points.
3. This formula applies whenever the point $P(x_1, y_1)$ is external to the ellipse ($S_1 > 0$).

---

## Card 3
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [ellipse, chord-of-contact, proof]
- **Source:** section-1

**Front:**
How do we prove that the chord of contact passing through points of tangency $A(x', y')$ and $B(x'', y'')$ satisfies $T = 0$?

**Hint:**
Write the tangent equations at $A$ and $B$, note that both pass through $P(x_1, y_1)$, and observe which linear equation both points satisfy.

**Solution:**
**Answer:** By showing that both contact points satisfy a single linear equation passing through $P(x_1, y_1)$.
1. Tangent at $A(x', y')$ is $\frac{xx'}{a^2} + \frac{yy'}{b^2} = 1$; tangent at $B(x'', y'')$ is $\frac{xx''}{a^2} + \frac{yy''}{b^2} = 1$.
2. Both pass through $P(x_1, y_1)$, so $\frac{x_1 x'}{a^2} + \frac{y_1 y'}{b^2} = 1$ and $\frac{x_1 x''}{a^2} + \frac{y_1 y''}{b^2} = 1$.
3. Since $A$ and $B$ both satisfy $\frac{xx_1}{a^2} + \frac{yy_1}{b^2} = 1$ and two points determine a unique line, this is line $AB$.

---

## Card 4
- **Type:** application
- **Difficulty:** easy
- **Tags:** [ellipse, chord-of-contact, calculation]
- **Source:** example-1

**Front:**
Find the equation of the chord of contact of tangents drawn from the point $(-2, 2)$ to the ellipse $x^2 + 2y^2 = 6$.

**Hint:**
First check $S_1 > 0$, then apply $T = 0$ with $(x_1, y_1) = (-2, 2)$.

**Solution:**
**Answer:** $x - 2y + 3 = 0$.
1. Verify position: $S_1 = (-2)^2 + 2(2)^2 - 6 = 4 + 8 - 6 = 6 > 0$ (external point).
2. Apply $T = 0$: $x(-2) + 2y(2) - 6 = 0$.
3. Simplify: $-2x + 4y - 6 = 0 \implies x - 2y + 3 = 0$.

---

## Card 5
- **Type:** application
- **Difficulty:** medium
- **Tags:** [ellipse, pole, polar, chord-of-contact]
- **Source:** example-2

**Front:**
If the line $x + 2y = 4$ intersects the ellipse $\frac{x^2}{25} + \frac{y^2}{16} = 1$ at $P$ and $Q$, what is the pole (point of intersection of tangents at $P$ and $Q$)?

**Hint:**
Let the pole be $(h, k)$, write its chord of contact as $\frac{hx}{25} + \frac{ky}{16} = 1$, and compare coefficients with $\frac{x}{4} + \frac{y}{2} = 1$.

**Solution:**
**Answer:** $\left(\frac{25}{4}, 8\right)$.
1. Chord of contact of $R(h, k)$ is $\frac{hx}{25} + \frac{ky}{16} = 1$.
2. Normalize given line $x + 2y = 4$ to $\frac{x}{4} + \frac{y}{2} = 1$.
3. Compare coefficients: $\frac{h}{25} = \frac{1}{4} \implies h = \frac{25}{4}$, and $\frac{k}{16} = \frac{1}{2} \implies k = 8$.

---

## Card 6
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [ellipse, midpoint-chord, definition]
- **Source:** section-2

**Front:**
What is a midpoint chord of an ellipse, and what condition must its midpoint $P(x_1, y_1)$ satisfy for a real chord to exist?

**Hint:**
A chord is bisected at $P$. Think about whether $P$ must lie inside, on, or outside the ellipse.

**Solution:**
**Answer:** A midpoint chord is the unique chord of an ellipse whose exact midpoint is given by $P(x_1, y_1)$. For a real chord to exist, $P$ must lie strictly inside the ellipse ($S_1 < 0$).
1. The point $P(x_1, y_1)$ bisects the chord segment.
2. If $P$ lies outside ($S_1 > 0$), no real chord has $P$ as its midpoint.
3. If $P$ is inside ($S_1 < 0$), a unique real chord passes through $P$ with $P$ as its midpoint.

---

## Card 7
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [ellipse, midpoint-chord, formula]
- **Source:** section-2

**Front:**
What is the standard algebraic equation of the chord of the ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ whose midpoint is $(x_1, y_1)$?

**Hint:**
Use the shorthand relation involving $T$ and $S_1$.

**Solution:**
**Answer:** $T = S_1$, i.e., $\frac{xx_1}{a^2} + \frac{yy_1}{b^2} = \frac{x_1^2}{a^2} + \frac{y_1^2}{b^2}$.
1. Substitute $x^2 \to xx_1$ and $y^2 \to yy_1$ on the left side to get $T$.
2. Evaluate the ellipse expression at $(x_1, y_1)$ to get $S_1$.
3. Equate $T = S_1$ to obtain the line equation.

---

## Card 8
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [ellipse, midpoint-chord, proof]
- **Source:** section-2

**Front:**
Outline the derivation of the midpoint chord equation $T = S_1$ starting from endpoints $A(x', y')$ and $B(x'', y'')$ with midpoint $(x_1, y_1)$.

**Hint:**
Write ellipse equations at $A$ and $B$, subtract them, use $x'+x'' = 2x_1$ and $y'+y'' = 2y_1$ for the slope, and apply point-slope form.

**Solution:**
**Answer:** Subtracting ellipse equations at endpoints and using midpoint relations yields the slope $m = -\frac{b^2 x_1}{a^2 y_1}$.
1. $\frac{(x')^2-(x'')^2}{a^2} + \frac{(y')^2-(y'')^2}{b^2} = 0 \implies \frac{x'-x''}{y'-y''} = -\frac{b^2(x'+x'')}{a^2(y'+y'')}$.
2. Substitute $x'+x'' = 2x_1$ and $y'+y'' = 2y_1$ to get slope $m = -\frac{b^2 x_1}{a^2 y_1}$.
3. Using point-slope form through $(x_1, y_1)$ and rearranging gives $T = S_1$.

---

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [ellipse, midpoint-chord, calculation]
- **Source:** example-4

**Front:**
Find the algebraic equation of the line given by the midpoint formula $T = S_1$ for the ellipse $4x^2 + 5y^2 = 20$ with midpoint $(2, -1)$, and check whether a real chord exists.

**Hint:**
Compute $T$ and $S_1$, equate them, and check if $S_1 < 0$.

**Solution:**
**Answer:** Algebraic line is $8x - 5y = 21$, but no real chord exists because $S_1 = 1 > 0$.
1. $T = 4x(2) + 5y(-1) - 20 = 8x - 5y - 20$.
2. $S_1 = 4(2)^2 + 5(-1)^2 - 20 = 1$. Setting $T = S_1$ gives $8x - 5y = 21$.
3. Since $S_1 = 1 > 0$, the point is outside, so no real chord is bisected at $(2, -1)$.

---

## Card 10
- **Type:** application
- **Difficulty:** hard
- **Tags:** [ellipse, midpoint-chord, locus]
- **Source:** example-5

**Front:**
What is the locus of the midpoints of focal chords of the ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ passing through the focus $(ae, 0)$?

**Hint:**
Let midpoint be $(h, k)$, write $T = S_1$, and substitute $x = ae, y = 0$.

**Solution:**
**Answer:** $\frac{x^2}{a^2} + \frac{y^2}{b^2} = \frac{ex}{a}$.
1. Midpoint chord equation is $\frac{xh}{a^2} + \frac{yk}{b^2} = \frac{h^2}{a^2} + \frac{k^2}{b^2}$.
2. Substitute focus $(ae, 0)$: $\frac{(ae)h}{a^2} = \frac{h^2}{a^2} + \frac{k^2}{b^2} \implies \frac{eh}{a} = \frac{h^2}{a^2} + \frac{k^2}{b^2}$.
3. Replace $(h, k)$ with $(x, y)$ to get $\frac{x^2}{a^2} + \frac{y^2}{b^2} = \frac{ex}{a}$.

---

## Card 11
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [ellipse, chord-of-contact, midpoint-chord, comparison]
- **Source:** common-mistakes

**Front:**
Compare the conditions and formulas for the chord of contact ($T = 0$) versus the midpoint chord ($T = S_1$).

**Hint:**
Consider the location of the point $(x_1, y_1)$ relative to the ellipse in both cases.

**Solution:**
**Answer:** Chord of contact uses $T = 0$ when $(x_1, y_1)$ is **outside** ($S_1 > 0$), whereas midpoint chord uses $T = S_1$ when $(x_1, y_1)$ is **inside** ($S_1 < 0$).
1. **Chord of Contact ($T = 0$):** Point is external ($S_1 > 0$); line connects points of tangency.
2. **Midpoint Chord ($T = S_1$):** Point is internal ($S_1 < 0$); point is the exact midpoint of the chord.
3. Both use the $T$ expression, but midpoint chord includes $S_1$ on the right-hand side.

---

## Card 12
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [ellipse, midpoint-chord, domain-trap]
- **Source:** common-mistakes

**Front:**
Why can blindly applying the midpoint formula $T = S_1$ to an external point lead to a false conclusion in JEE problems?

**Hint:**
Check what happens algebraically versus geometrically when $S_1 > 0$.

**Solution:**
**Answer:** Algebraic line $T = S_1$ can always be computed, but if $S_1 > 0$ (external point), the line does not intersect the ellipse in real points (discriminant $< 0$).
1. Formula $T = S_1$ yields a valid algebraic linear equation for any point.
2. Geometrically, a point outside the ellipse cannot be the midpoint of any real secant chord.
3. Always verify $S_1 < 0$ before concluding a real midpoint chord exists.

---

## Card 13
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [ellipse, focal-chord, harmonic-mean]
- **Source:** section-3

**Front:**
What is a focal chord of an ellipse, and how does a focus divide it into two segments?

**Hint:**
A chord passes through a specific fixed point inside the ellipse.

**Solution:**
**Answer:** A focal chord is any chord passing through one of the foci of the ellipse. The focus $F_1$ divides the chord into two distinct segments, $AF_1$ and $BF_1$.
1. Chord connects two points $A$ and $B$ on the ellipse.
2. Line segment passes through focus $F_1(ae, 0)$ or $F_2(-ae, 0)$.
3. Focus splits the chord into segments $AF_1$ and $BF_1$.

---

## Card 14
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [ellipse, focal-chord, harmonic-mean, formula]
- **Source:** section-3

**Front:**
State the harmonic mean property connecting the segments $AF_1$ and $BF_1$ of any focal chord to the semi-latus rectum $\frac{b^2}{a}$.

**Hint:**
Express either in terms of harmonic mean or sum of reciprocals.

**Solution:**
**Answer:** $\frac{2(AF_1)(BF_1)}{AF_1 + BF_1} = \frac{b^2}{a}$, or equivalently $\frac{1}{AF_1} + \frac{1}{BF_1} = \frac{2a}{b^2}$.
1. Harmonic mean of segments equals the semi-latus rectum.
2. Sum of reciprocals of focal segments equals $\frac{2a}{b^2}$.
3. This relation holds constant regardless of the slope or tilt of the focal chord.

---

## Card 15
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [ellipse, focal-chord, proof]
- **Source:** section-3

**Front:**
How do focal distances $AF_1 = a(1 - e\cos\theta_1)$ and eccentric angle relations ($\tan\frac{\theta_1}{2}\tan\frac{\theta_2}{2} = \frac{e-1}{e+1}$) lead to $\frac{1}{AF_1} + \frac{1}{BF_1} = \frac{2a}{b^2}$?

**Hint:**
Substitute half-angle cosine identities into focal distances and simplify using $t_1 t_2$.

**Solution:**
**Answer:** Expressing focal distances via half-angle parameters and substituting $t_1 t_2 = \frac{e-1}{e+1}$ cancels angle dependencies.
1. $AF_1 = a(1 - e\cos\theta_1) = \frac{a(1+e)t_1(t_1-t_2)}{1+t_1^2}$.
2. Summing reciprocals $\frac{1}{AF_1} + \frac{1}{BF_1}$ eliminates $t_1 - t_2$.
3. Substituting $t_1 t_2 = \frac{e-1}{e+1}$ yields $\frac{2}{a(1-e^2)} = \frac{2a}{b^2}$.

---

## Card 16
- **Type:** application
- **Difficulty:** easy
- **Tags:** [ellipse, focal-chord, calculation]
- **Source:** example-7

**Front:**
For the ellipse $\frac{x^2}{25} + \frac{y^2}{16} = 1$, a focal chord passes through focus $F_1$. If segment $AF_1 = 2$, find the length of the other segment $BF_1$.

**Hint:**
Find semi-latus rectum $\frac{b^2}{a}$ and use $\frac{1}{AF_1} + \frac{1}{BF_1} = \frac{2a}{b^2}$.

**Solution:**
**Answer:** $BF_1 = 8$.
1. Here $a = 5$ and $b^2 = 16$, so semi-latus rectum $\frac{b^2}{a} = \frac{16}{5}$.
2. $\frac{1}{AF_1} + \frac{1}{BF_1} = \frac{2(5)}{16} = \frac{5}{8}$.
3. Substituting $AF_1 = 2$: $\frac{1}{2} + \frac{1}{BF_1} = \frac{5}{8} \implies \frac{1}{BF_1} = \frac{1}{8} \implies BF_1 = 8$.

---

## Card 17
- **Type:** application
- **Difficulty:** hard
- **Tags:** [ellipse, focal-chord, minimum-length]
- **Source:** example-8

**Front:**
Prove that the minimum possible length of any focal chord of the ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ ($a > b$) is $\frac{2b^2}{a}$ (the length of the latus rectum).

**Hint:**
Use total length $AB = AF_1 + BF_1$ along with the AM-HM inequality.

**Solution:**
**Answer:** By AM $\ge$ HM on segments $AF_1$ and $BF_1$, $AB \ge \frac{2(\text{semi-latus rectum})}{1} = \frac{2b^2}{a}$.
1. Total length of focal chord is $AB = AF_1 + BF_1$.
2. By AM $\ge$ HM: $\frac{AF_1 + BF_1}{2} \ge \frac{2(AF_1)(BF_1)}{AF_1 + BF_1} = \frac{b^2}{a}$.
3. Therefore, $AB \ge \frac{2b^2}{a}$, with equality holding when $AB$ is the latus rectum.

---

## Card 18
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [ellipse, chord-of-contact, visualization, asset]
- **Source:** section-1
- **Asset:** assets/ellipse-pole-polar.webp

**Front:**
Referring to `assets/ellipse-pole-polar.webp`, describe the geometric configuration of an external pole $P$, its two tangents $PA$ and $PB$, and the resulting chord of contact $AB$.

**Hint:**
Look at how the external point relates to the two points of tangency on the ellipse curve.

**Solution:**
**Answer:** $P$ is an external point ($S_1 > 0$) from which two tangent lines touch the ellipse at $A$ and $B$; joining $A$ and $B$ gives the chord of contact represented algebraically by $T = 0$.
1. External point $P$ lies outside the ellipse boundary.
2. Two tangent lines $PA$ and $PB$ meet the ellipse at contact points $A$ and $B$.
3. The chord segment $AB$ is the chord of contact given by $T = 0$.

---

## Card 19
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [ellipse, focal-chord, trap]
- **Source:** common-mistakes

**Front:**
What common mistake do students make regarding the harmonic mean of focal chord segments and the length of the latus rectum?

**Hint:**
Check whether the harmonic mean equals the full latus rectum $\frac{2b^2}{a}$ or the semi-latus rectum $\frac{b^2}{a}$.

**Solution:**
**Answer:** Confusing the semi-latus rectum ($\frac{b^2}{a}$) with the full latus rectum ($\frac{2b^2}{a}$) in the harmonic mean formula.
1. **Wrong:** $\frac{2(AF_1)(BF_1)}{AF_1 + BF_1} = \frac{2b^2}{a}$.
2. **Right:** The harmonic mean of the segments equals the **semi-latus rectum** $\frac{b^2}{a}$.
3. The minimum length of the focal chord itself is the full latus rectum $\frac{2b^2}{a}$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [ellipse, chord-of-contact, focal-chord, quiz-rephrase]
- **Source:** quiz-adapted

**Front:**
A focal chord $AB$ of the ellipse $\frac{x^2}{16} + \frac{y^2}{12} = 1$ passes through focus $F_1$. If segment $AF_1 = 4$, what is the exact length of the other segment $BF_1$?

**Hint:**
Compute $a = 4, b^2 = 12$, find semi-latus rectum $\frac{b^2}{a} = 3$, and apply $\frac{1}{AF_1} + \frac{1}{BF_1} = \frac{2a}{b^2}$.

**Solution:**
**Answer:** $2.4$ (or $\frac{12}{5}$).
1. Here $a = 4$ and $b^2 = 12$, so semi-latus rectum $\frac{b^2}{a} = \frac{12}{4} = 3$.
2. Harmonic mean relation: $\frac{1}{AF_1} + \frac{1}{BF_1} = \frac{2(4)}{12} = \frac{2}{3}$.
3. Substituting $AF_1 = 4$: $\frac{1}{4} + \frac{1}{BF_1} = \frac{2}{3} \implies \frac{1}{BF_1} = \frac{2}{3} - \frac{1}{4} = \frac{5}{12} \implies BF_1 = \frac{12}{5} = 2.4$.
