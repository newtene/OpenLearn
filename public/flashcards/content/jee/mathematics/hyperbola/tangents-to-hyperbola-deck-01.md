---
deckId: "jee-mathematics-hyperbola-tangents-to-hyperbola-deck-01"
lessonId: "jee-mathematics-hyperbola-tangents-to-hyperbola"
title: "Line Intersection and Tangents to a Hyperbola"
subject: "Mathematics"
chapter: "Hyperbola"
description: "Master line-hyperbola intersection, conditions of tangency, point/slope/parametric forms, and common tangents."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [hyperbola, line-intersection, secant]
- **Source:** tangents-to-hyperbola.md

**Front:** What is the geometric meaning of the discriminant $D$ when a straight line $y = mx + c$ intersects the standard hyperbola $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$?

**Hint:** Consider the roots of the quadratic equation formed by substituting $y = mx + c$ into the hyperbola equation.

**Solution:**
**Answer:** The discriminant $D = 4a^2b^2(b^2 + c^2 - a^2m^2)$ determines the number of intersection points: (1) $D > 0$ yields two distinct real points (secant), (2) $D = 0$ yields one repeated point (tangent), and (3) $D < 0$ yields no real points.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [hyperbola, condition-of-tangency]
- **Source:** tangents-to-hyperbola.md

**Front:** State the algebraic condition for the line $y = mx + c$ to touch the standard hyperbola $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$.

**Hint:** Set the discriminant $D$ of the resulting quadratic in $x$ equal to zero.

**Solution:**
**Answer:** The condition of tangency is $c^2 = a^2m^2 - b^2$, which arises directly from setting the quadratic discriminant $D = 0$.

---

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [hyperbola, eccentricity, auxiliary-elements]
- **Source:** tangents-to-hyperbola.md

**Front:** What is the eccentricity formula for a standard hyperbola $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$?

**Hint:** Relate the semi-major axis $a$, semi-minor axis $b$, and focal distance $c$ or eccentricity $e$.

**Solution:**
**Answer:** The eccentricity is given by $e = \sqrt{1 + \frac{b^2}{a^2}}$, where $b^2 = a^2(e^2 - 1)$.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [hyperbola, condition-of-tangency, slope-form]
- **Source:** tangents-to-hyperbola.md

**Front:** What is the slope-form equation of a tangent to the hyperbola $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ for a given slope $m$?

**Hint:** Substitute $c = \pm\sqrt{a^2m^2 - b^2}$ into the slope-intercept line equation $y = mx + c$.

**Solution:**
**Answer:** The slope-form equation is $y = mx \pm \sqrt{a^2m^2 - b^2}$.

---

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [hyperbola, point-form, tangent]
- **Source:** tangents-to-hyperbola.md

**Front:** What is the equation of the tangent to $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ at a given point $(x_1, y_1)$ lying on the curve?

**Hint:** Apply the replacement rule: $x^2 \to xx_1$ and $y^2 \to yy_1$.

**Solution:**
**Answer:** The point-form equation is $\frac{xx_1}{a^2} - \frac{yy_1}{b^2} = 1$.

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [hyperbola, parametric-form, tangent]
- **Source:** tangents-to-hyperbola.md

**Front:** What is the parametric form of the tangent to $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ at the point with eccentric angle $\theta$, where $P(\theta) \equiv (a\sec\theta, b\tan\theta)$?

**Hint:** Substitute $x_1 = a\sec\theta$ and $y_1 = b\tan\theta$ into the point-form tangent equation.

**Solution:**
**Answer:** The parametric form is $\frac{x}{a}\sec\theta - \frac{y}{b}\tan\theta = 1$.

---

## Card 7
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [hyperbola, quadratic-equation, discriminant]
- **Source:** tangents-to-hyperbola.md

**Front:** Outline the algebraic steps to derive the line-hyperbola intersection quadratic equation in $x$ for $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ and $y = mx + c$.

**Hint:** Substitute $y = mx + c$ into the hyperbola equation, multiply by $a^2b^2$, and group powers of $x$.

**Solution:**
**Answer:** 
1. Substitute $y = mx + c$ into $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$.
2. Multiply by $a^2b^2$ to clear denominators: $b^2x^2 - a^2(m^2x^2 + 2mcx + c^2) = a^2b^2$.
3. Collect terms in $x^2$, $x$, and constant: $(b^2 - a^2m^2)x^2 - 2a^2mcx - a^2(b^2 + c^2) = 0$.

---

## Card 8
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [hyperbola, point-form, implicit-differentiation]
- **Source:** tangents-to-hyperbola.md

**Front:** How is the point-form tangent equation $\frac{xx_1}{a^2} - \frac{yy_1}{b^2} = 1$ derived using implicit differentiation?

**Hint:** Differentiate $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ with respect to $x$, evaluate $\frac{dy}{dx}$ at $(x_1, y_1)$, and write the point-slope form.

**Solution:**
**Answer:** 
1. Differentiate implicitly: $\frac{2x}{a^2} - \frac{2y}{b^2}\frac{dy}{dx} = 0 \implies \frac{dy}{dx} = \frac{b^2x}{a^2y}$.
2. At $(x_1, y_1)$, slope $m = \frac{b^2x_1}{a^2y_1}$.
3. Write tangent: $y - y_1 = \frac{b^2x_1}{a^2y_1}(x - x_1)$, which simplifies using $\frac{x_1^2}{a^2} - \frac{y_1^2}{b^2} = 1$ to $\frac{xx_1}{a^2} - \frac{yy_1}{b^2} = 1$.

---

## Card 9
- **Type:** application
- **Difficulty:** easy
- **Tags:** [hyperbola, tangent-slope, example]
- **Source:** tangents-to-hyperbola.md

**Front:** Find the equations of the tangents to the hyperbola $x^2 - 4y^2 = 36$ having slope $m = -1$.

**Hint:** Convert to standard form, identify $a^2$ and $b^2$, and use $c = \pm\sqrt{a^2m^2 - b^2}$.

**Solution:**
**Answer:** 
1. Standard form: $\frac{x^2}{36} - \frac{y^2}{9} = 1 \implies a^2 = 36, b^2 = 9$.
2. Intercept: $c = \pm\sqrt{36(-1)^2 - 9} = \pm\sqrt{27} = \pm 3\sqrt{3}$.
3. Tangents: $y = -x \pm 3\sqrt{3} \implies x + y \pm 3\sqrt{3} = 0$.

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [hyperbola, point-form, example]
- **Source:** tangents-to-hyperbola.md

**Front:** Find the equation of the tangent to $16x^2 - 9y^2 = 144$ at the point $\left(5, \frac{16}{3}\right)$.

**Hint:** Express the hyperbola in standard form, verify the point lies on it, and apply point form.

**Solution:**
**Answer:** 
1. Standard form: $\frac{x^2}{9} - \frac{y^2}{16} = 1 \implies a^2 = 9, b^2 = 16$.
2. Point form: $\frac{5x}{9} - \frac{y(16/3)}{16} = 1 \implies \frac{5x}{9} - \frac{y}{3} = 1$.
3. Multiply by $9$: $5x - 3y = 9$.

---

## Card 11
- **Type:** application
- **Difficulty:** hard
- **Tags:** [hyperbola, normal-form, tangent]
- **Source:** tangents-to-hyperbola.md

**Front:** Prove that the line $x\cos\alpha + y\sin\alpha = p$ touches the hyperbola $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ if $a^2\cos^2\alpha - b^2\sin^2\alpha = p^2$.

**Hint:** Convert the normal line equation to slope-intercept form and apply $c^2 = a^2m^2 - b^2$.

**Solution:**
**Answer:** 
1. For $\sin\alpha \neq 0$, rewrite as $y = -x\cot\alpha + p\csc\alpha$, so $m = -\cot\alpha, c = p\csc\alpha$.
2. Condition $c^2 = a^2m^2 - b^2$ gives $p^2\csc^2\alpha = a^2\cot^2\alpha - b^2$.
3. Multiply by $\sin^2\alpha$ to get $p^2 = a^2\cos^2\alpha - b^2\sin^2\alpha$ (which also holds for vertical tangents when $\sin\alpha = 0$).

---

## Card 12
- **Type:** application
- **Difficulty:** hard
- **Tags:** [hyperbola, circle, common-tangents]
- **Source:** tangents-to-hyperbola.md

**Front:** Find the common tangents to the hyperbola $9x^2 - 16y^2 = 144$ and the circle $x^2 + y^2 = 9$.

**Hint:** Write the slope-form tangent for both curves with slope $m$ and equate their $y$-intercepts.

**Solution:**
**Answer:** 
1. Hyperbola tangent: $y = mx \pm \sqrt{16m^2 - 9}$. Circle tangent: $y = mx \pm 3\sqrt{1 + m^2}$.
2. Equate intercepts: $16m^2 - 9 = 9(1 + m^2) \implies 7m^2 = 18 \implies m = \pm \frac{3\sqrt{2}}{\sqrt{7}}$.
3. Compute $c = \pm \frac{15}{\sqrt{7}}$, yielding four common tangents: $y = \pm \frac{3\sqrt{2}}{\sqrt{7}}x \pm \frac{15}{\sqrt{7}}$.

---

## Card 13
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [hyperbola, ellipse, tangency-condition]
- **Source:** tangents-to-hyperbola.md

**Front:** How do the tangency conditions for the ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ and the hyperbola $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ differ for the line $y = mx + c$?

**Hint:** Compare the sign of the constant term associated with $b^2$ in $c^2 = a^2m^2 \pm b^2$.

**Solution:**
**Answer:** For the ellipse, the condition is $c^2 = a^2m^2 + b^2$, whereas for the hyperbola, it is $c^2 = a^2m^2 - b^2$ (due to the negative sign in the standard hyperbola equation).

---

## Card 14
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [hyperbola, asymptotes, slope-domain]
- **Source:** tangents-to-hyperbola.md

**Front:** What is the geometric relationship between the slope restriction $|m| > \frac{b}{a}$ for hyperbola tangents and the asymptotes $y = \pm\frac{b}{a}x$?

**Hint:** Compare the slopes of the asymptotes with the allowable slopes for real tangents.

**Solution:**
**Answer:** The asymptote slopes $\pm\frac{b}{a}$ act as boundary slopes; real finite tangents can only exist for slopes strictly steeper than the asymptotes ($|m| > \frac{b}{a}$), while lines with $|m| < \frac{b}{a}$ never touch the hyperbola.

---

## Card 15
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [hyperbola, common-mistakes, slope-restriction]
- **Source:** tangents-to-hyperbola.md

**Front:** A student claims that any slope $m \in \mathbb{R}$ can form a tangent to the hyperbola $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$. Why is this incorrect?

**Hint:** Check what happens to the slope-form radical $\sqrt{a^2m^2 - b^2}$ when $|m| < \frac{b}{a}$.

**Solution:**
**Answer:** This is incorrect because real tangents require $|m| > \frac{b}{a}$. If $|m| < \frac{b}{a}$, then $a^2m^2 - b^2 < 0$, making the intercept imaginary and no real tangent exists.

---

## Card 16
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [hyperbola, sign-error, common-tangents]
- **Source:** tangents-to-hyperbola.md

**Front:** When solving for common tangents between a hyperbola and a circle, why is writing only $y = mx + \sqrt{a^2m^2 - b^2}$ an incomplete solution?

**Hint:** Consider all sign combinations for the $\pm$ in both the slope-form tangent and the circle tangent.

**Solution:**
**Answer:** Omitting the negative signs misses symmetric parallel tangent branches; both $\pm$ choices in the slope-form expressions generate four distinct common tangents (two per quadrant pair).

---

## Card 17
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [hyperbola, geometry, branches, asymptotes]
- **Asset:** assets/hyperbola-asymptotes.webp
- **Source:** tangents-to-hyperbola.md

**Front:** Based on the standard hyperbola geometry diagram, how do the asymptotes constrain where tangent lines can touch the two separate branches?

**Hint:** Observe the angular wedge between the asymptotes where the hyperbola branches lie.

**Solution:**
**Answer:** The hyperbola branches lie entirely within the vertical regions bounded by the asymptotes $y = \pm\frac{b}{a}x$, meaning all valid tangent lines must have slopes outside the asymptote slope bounds ($|m| > \frac{b}{a}$).

---

## Card 18
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [hyperbola, tangent-line, point-of-contact]
- **Asset:** assets/hyperbola-tangent.webp
- **Source:** tangents-to-hyperbola.md

**Front:** Referring to the tangent line diagram for a hyperbola branch, what does the point of contact represent algebraically?

**Hint:** It is the unique point where the secant limit collapses to a single intersection.

**Solution:**
**Answer:** The point of contact is the unique point $(x_1, y_1)$ where the line intersects the hyperbola with multiplicity 2 (corresponding to $D = 0$).

---

## Card 19
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [hyperbola, mcq, tangent-equation]
- **Source:** tangents-to-hyperbola.quiz.json

**Front:** What are the equations of the tangents to the hyperbola $x^2 - 4y^2 = 36$ having slope $m = -1$?

**Hint:** Use $a^2 = 36, b^2 = 9, m = -1$ in $y = mx \pm \sqrt{a^2m^2 - b^2}$.

**Solution:**
**Answer:** $x + y \pm 3\sqrt{3} = 0$. (Using $c = \pm\sqrt{36(-1)^2 - 9} = \pm 3\sqrt{3}$).

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [hyperbola, mcq, common-tangents]
- **Source:** tangents-to-hyperbola.quiz.json

**Front:** Which of the following represents a valid common tangent to the hyperbola $9x^2 - 16y^2 = 144$ and the circle $x^2 + y^2 = 9$?

**Hint:** Equate intercepts of slope-form tangents to find $m = \pm 3\sqrt{\frac{2}{7}}$ and $c = \pm\frac{15}{\sqrt{7}}$.

**Solution:**
**Answer:** $y = 3\sqrt{\frac{2}{7}}x + \frac{15}{\sqrt{7}}$.

---
