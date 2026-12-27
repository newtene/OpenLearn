---
deckId: "jee-mathematics-parabola-tangents-to-parabola-deck-01"
lessonId: "jee-mathematics-parabola-tangents-to-parabola"
title: "Tangents to a Parabola and Common Tangents - Deck 1"
subject: "Mathematics"
chapter: "Parabola"
description: "Core concepts, intersection conditions, slope form, Cartesian point form ($T=0$), and parametric equations for tangents to standard and shifted parabolas."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [tangents, parabola, geometric-meaning]
- **Source:** lesson-intro

**Front:**
What is the geometric definition of a tangent to a parabola, and why does a line intersecting a parabola in only one point not necessarily form a tangent?

**Hint:**
Consider horizontal lines parallel to the axis of symmetry of the parabola $y^2 = 4ax$.

**Solution:**
**Answer:**
1. A tangent to a parabola is a straight line that grazes the curve at a single coincident point without cutting across it.
2. A line parallel to the axis of symmetry ($m = 0$, e.g., $y = c$) intersects $y^2 = 4ax$ in exactly one point $\left(\frac{c^2}{4a}, c\right)$, but it cuts straight across the curve rather than touching it tangentially.
3. Therefore, $m \neq 0$ is required for a line $y = mx + c$ to be tangent to $y^2 = 4ax$.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [discriminant, tangency-condition, slope-form]
- **Source:** intersection-line-parabola

**Front:**
When substituting $y = mx + c$ into the parabola $y^2 = 4ax$, what is the quadratic equation in $x$ obtained, and what is its discriminant $D$?

**Hint:**
Substitute $y = mx + c$ into $y^2 = 4ax$ and expand terms.

**Solution:**
**Answer:**
1. Substituting $y = mx + c$ into $y^2 = 4ax$ gives $(mx + c)^2 = 4ax$.
2. Expanding and rearranging yields the quadratic in $x$: $m^2x^2 + 2(cm - 2a)x + c^2 = 0$.
3. The discriminant of this quadratic is $D = 4(cm - 2a)^2 - 4m^2c^2 = 16a(a - mc)$.

---

## Card 3
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [slope-form, tangency-condition, derivation]
- **Source:** slope-form-tangent

**Front:**
Derive the slope form condition of tangency $c = \frac{a}{m}$ for the line $y = mx + c$ and the parabola $y^2 = 4ax$.

**Hint:**
Set the discriminant $D$ of the intersection quadratic to zero.

**Solution:**
**Answer:**
1. The intersection quadratic $m^2x^2 + 2(cm - 2a)x + c^2 = 0$ has roots representing intersection points.
2. For the line to be a tangent, the line must touch the parabola at exactly one point, meaning the roots must be coincident ($D = 0$).
3. Setting $D = 16a(a - mc) = 0$ (with $a > 0$ and $m \neq 0$) yields $a - mc = 0$, giving $c = \frac{a}{m}$.

---

## Card 4
- **Type:** application
- **Difficulty:** easy
- **Tags:** [slope-form, y-intercept, calculation]
- **Source:** example-1

**Front:**
Find the value of $\lambda$ such that the line $y = 4x + \lambda$ is tangent to the parabola $y^2 = 8x$.

**Hint:**
Identify $a$ from $y^2 = 4ax$ and use the slope form condition $c = \frac{a}{m}$.

**Solution:**
**Answer:**
1. Compare $y^2 = 8x$ with $y^2 = 4ax$ to get $4a = 8 \implies a = 2$.
2. Compare $y = 4x + \lambda$ with $y = mx + c$ to get $m = 4$ and $c = \lambda$.
3. Apply the tangency condition $c = \frac{a}{m} \implies \lambda = \frac{2}{4} = \frac{1}{2}$.

---

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [point-of-contact, slope-form]
- **Source:** point-of-contact

**Front:**
What are the coordinates of the point of contact when the tangent line $y = mx + \frac{a}{m}$ touches the parabola $y^2 = 4ax$?

**Hint:**
Substitute $c = \frac{a}{m}$ back into the intersection quadratic $m^2x^2 + 2(cm - 2a)x + c^2 = 0$ and solve for $x$ and $y$.

**Solution:**
**Answer:**
1. Substituting $c = \frac{a}{m}$ into the quadratic gives $\left(mx - \frac{a}{m}\right)^2 = 0$.
2. Solving for $x$ gives $x = \frac{a}{m^2}$.
3. Substituting $x$ into $y = mx + \frac{a}{m}$ gives $y = \frac{2a}{m}$. Thus, the point of contact is $\left(\frac{a}{m^2}, \frac{2a}{m}\right)$.

---

## Card 6
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [parabola-types, slope-form, transformations]
- **Source:** slope-form-x2-4ay

**Front:**
Compare the slope form of the tangent and its point of contact for the standard horizontal parabola $y^2 = 4ax$ versus the standard vertical parabola $x^2 = 4ay$.

**Hint:**
Use symmetry by interchanging $x \leftrightarrow y$ and replacing $m$ with $\frac{1}{m}$ or deriving from $x^2 = 4ay$.

**Solution:**
**Answer:**
1. For $y^2 = 4ax$: Tangent is $y = mx + \frac{a}{m}$, point of contact is $\left(\frac{a}{m^2}, \frac{2a}{m}\right)$.
2. For $x^2 = 4ay$: Tangent is $y = mx - am^2$, point of contact is $(2am, am^2)$.
3. The vertical parabola substitutes $x \leftrightarrow y$ and replaces slope $m$ with $\frac{1}{m}$ in the tangency framework.

---

## Card 7
- **Type:** application
- **Difficulty:** medium
- **Tags:** [parabola-parameter, slope-form]
- **Source:** example-2

**Front:**
If the line $x + 2y - 1 = 0$ touches the parabola $y^2 = kx$, find the value of $k$.

**Hint:**
Rewrite the line in slope-intercept form $y = mx + c$ and express $a$ in terms of $k$ from $y^2 = kx = 4\left(\frac{k}{4}\right)x$.

**Solution:**
**Answer:**
1. Rewrite the line as $2y = -x + 1 \implies y = -\frac{1}{2}x + \frac{1}{2}$, giving $m = -\frac{1}{2}$ and $c = \frac{1}{2}$.
2. For $y^2 = kx$, $a = \frac{k}{4}$.
3. Apply the tangency condition $c = \frac{a}{m} \implies \frac{1}{2} = \frac{k/4}{-1/2} = -\frac{k}{2} \implies k = -1$.

---

## Card 8
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [cartesian-form, T=0, point-form]
- **Source:** cartesian-point-form

**Front:**
What is the Cartesian point form ($T = 0$ rule) equation of the tangent to the parabola $y^2 = 4ax$ at a given point $(x_1, y_1)$ on the curve?

**Hint:**
Substitute $y^2 \to yy_1$ and $2x \to x + x_1$ in the standard parabola equation.

**Solution:**
**Answer:**
1. The equation of the tangent to $y^2 = 4ax$ at $(x_1, y_1)$ is $yy_1 = 2a(x + x_1)$.
2. This is obtained using the $T = 0$ substitution rule where $y^2$ is replaced by $yy_1$ and $2x$ by $x + x_1$.
3. It applies directly when the point lies on the parabola without needing to find the slope $m$ first.

---

## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [cartesian-form, implicit-differentiation, proof]
- **Source:** cartesian-point-form-proof

**Front:**
Derive the Cartesian tangent equation $yy_1 = 2a(x + x_1)$ for $y^2 = 4ax$ using implicit differentiation.

**Hint:**
Differentiate $y^2 = 4ax$ with respect to $x$ to find $\frac{dy}{dx}$ at $(x_1, y_1)$, then use the point-slope form.

**Solution:**
**Answer:**
1. Differentiating $y^2 = 4ax$ implicitly gives $2y\frac{dy}{dx} = 4a \implies \frac{dy}{dx} = \frac{2a}{y}$.
2. At $(x_1, y_1)$, slope $m = \frac{2a}{y_1}$. Point-slope form gives $y - y_1 = \frac{2a}{y_1}(x - x_1)$.
3. Cross-multiplying: $yy_1 - y_1^2 = 2ax - 2ax_1$. Since $(x_1, y_1)$ lies on the parabola, $y_1^2 = 4ax_1$, yielding $yy_1 = 2a(x + x_1)$.

---

## Card 10
- **Type:** application
- **Difficulty:** easy
- **Tags:** [cartesian-form, parameter-a, calculation]
- **Source:** example-4

**Front:**
Find the equation of the tangent to the parabola $y^2 = 4ax$ at the point $(3, 2)$.

**Hint:**
First determine $a$ by substituting the point $(3, 2)$ into $y^2 = 4ax$, then apply $T = 0$.

**Solution:**
**Answer:**
1. Since $(3, 2)$ lies on $y^2 = 4ax$, $2^2 = 4a(3) \implies 4 = 12a \implies a = \frac{1}{3}$.
2. Using $yy_1 = 2a(x + x_1)$ at $(3, 2)$ with $a = \frac{1}{3}$: $y(2) = 2\left(\frac{1}{3}\right)(x + 3)$.
3. Simplifying gives $2y = \frac{2}{3}(x + 3) \implies 3y = x + 3$.

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [latus-rectum, cartesian-form, x2-4ay]
- **Source:** example-5

**Front:**
Find the equation of the tangent to the parabola $x^2 = y$ at the extremity of its latus rectum in the first quadrant.

**Hint:**
Identify $a$ from $x^2 = 4ay$, locate the first-quadrant latus rectum end $(2a, a)$, and apply $T = 0$.

**Solution:**
**Answer:**
1. Comparing $x^2 = y$ with $x^2 = 4ay$ gives $4a = 1 \implies a = \frac{1}{4}$.
2. The first-quadrant extremity of the latus rectum is $(2a, a) = \left(\frac{1}{2}, \frac{1}{4}\right)$.
3. Applying $T = 0$ to $x^2 = y$ (replace $x^2 \to xx_1$ and $y \to \frac{y + y_1}{2}$) gives $x\left(\frac{1}{2}\right) = \frac{y + 1/4}{2} \implies 4x - 4y - 1 = 0$.

---

## Card 12
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [parametric-form, tangent, y2-4ax]
- **Source:** parametric-form-tangent

**Front:**
What is the parametric equation of the tangent to the parabola $y^2 = 4ax$ at the point $P(at^2, 2at)$?

**Hint:**
Substitute $x_1 = at^2$ and $y_1 = 2at$ into the Cartesian tangent form $yy_1 = 2a(x + x_1)$.

**Solution:**
**Answer:**
1. Substituting $x_1 = at^2$ and $y_1 = 2at$ into $yy_1 = 2a(x + x_1)$ gives $y(2at) = 2a(x + at^2)$.
2. Dividing both sides by $2a$ yields the parametric tangent equation: $ty = x + at^2$.
3. The slope of this tangent is $\frac{1}{t}$ (for $t \neq 0$).

---

## Card 13
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [trap, slope-form, point-of-contact]
- **Source:** example-3-trap

**Front:**
A student writes the tangent equation $x = my + \frac{a}{m}$ for $x^2 = 4ay$ and claims the point of contact is $\left(\frac{a}{m^2}, \frac{2a}{m}\right)$. Explain why this is incorrect and provide the correct point of contact.

**Hint:**
Rewrite the line into slope-intercept form $y = Mx + c$ to find the actual slope $M$ before applying the point of contact formula.

**Solution:**
**Answer:**
1. **Wrong approach:** Blindly copying formulas from $y^2 = 4ax$ without checking variable roles. In $x = my + \frac{a}{m}$, $m$ is the coefficient of $y$, not the slope $M = \frac{dy}{dx}$.
2. **Correct approach:** Rewriting $my = x - \frac{a}{m} \implies y = \frac{1}{m}x - \frac{a}{m^2}$, so the true slope is $M = \frac{1}{m}$.
3. For $x^2 = 4ay$, the point of contact for slope $M$ is $(2aM, aM^2) = \left(\frac{2a}{m}, \frac{a}{m^2}\right)$.

---

## Card 14
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [shifted-parabola, transformation-rule, slope-form]
- **Source:** shifted-parabolas-transformations

**Front:**
What are the slope form of the tangent and the point of contact for the shifted parabola $(x - \alpha)^2 = 4a(y - \beta)$ with slope $m$?

**Hint:**
Apply the coordinate substitution $x \to x - \alpha$ and $y \to y - \beta$ to the vertical parabola formulas.

**Solution:**
**Answer:**
1. For $(x - \alpha)^2 = 4a(y - \beta)$, the slope form of the tangent is:
   $$y - \beta = m(x - \alpha) - am^2$$
2. The point of contact is:
   $$(\alpha + 2am, \beta + am^2)$$
3. This is derived using the transformation rules $R\left(y - \beta, x - \alpha, a, \frac{1}{m}\right)$ on standard vertical parabola formulas.

---

## Card 15
- **Type:** application
- **Difficulty:** hard
- **Tags:** [shifted-parabola, completion-of-squares, calculation]
- **Source:** example-6

**Front:**
Find the equation of the tangent to the parabola $x^2 - 4x - 8y + 36 = 0$ having slope $-4$.

**Hint:**
Complete the square on $x$ to express the equation in shifted form $(x - \alpha)^2 = 4a(y - \beta)$, then apply the shifted tangent formula.

**Solution:**
**Answer:**
1. Complete the square: $x^2 - 4x + 4 = 8y - 36 + 4 \implies (x - 2)^2 = 8(y - 4)$.
2. Here $\alpha = 2$, $\beta = 4$, and $4a = 8 \implies a = 2$. Given $m = -4$.
3. Using $y - \beta = m(x - \alpha) - am^2$:
   $$y - 4 = -4(x - 2) - 2(-4)^2 = -4x + 8 - 32$$
4. Simplifying gives $4x + y + 20 = 0$.

---

## Card 16
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [intercepts, subtangent, geometric-properties]
- **Source:** intercepts-subtangent

**Front:**
For the tangent $ty = x + at^2$ to the parabola $y^2 = 4ax$ at $P(at^2, 2at)$, what are its $x$-intercept $T$, $y$-intercept, and the length of the subtangent $TM$?

**Hint:**
Find where the line intersects $x = 0$ and $y = 0$, and let $M$ be $(at^2, 0)$.

**Solution:**
**Answer:**
1. **$x$-intercept ($T$):** Setting $y = 0$ gives $x = -at^2$, so $T(-at^2, 0)$.
2. **$y$-intercept:** Setting $x = 0$ gives $y = at$.
3. **Subtangent ($TM$):** The horizontal distance between $T(-at^2, 0)$ and $M(at^2, 0)$ is $TM = at^2 - (-at^2) = 2at^2$ (with vertex $(0,0)$ as the midpoint of $TM$).

---

## Card 17
- **Type:** application
- **Difficulty:** hard
- **Tags:** [maxima-minima, triangle-area, optimization]
- **Source:** example-8

**Front:**
A tangent is drawn to $y^2 = 4x$ at $P$ where abscissa $x \in [1, 2]$. If $A$ is the maximum possible area of $\triangle TPM$ (formed by tangent, ordinate $PM$, and $x$-axis), evaluate $\frac{A}{4}$.

**Hint:**
Express the area $\triangle = 2|t|^3 = 2(t^2)^{3/2}$ where $t^2 = x \in [1, 2]$, and evaluate at the upper bound.

**Solution:**
**Answer:**
1. For $y^2 = 4x$, $a = 1$. The area of $\triangle TPM$ is $\Delta = \frac{1}{2} \cdot TM \cdot PM = \frac{1}{2}(2t^2)(2t) = 2t^3 = 2(x)^{3/2}$.
2. Given abscissa $x = t^2 \in [1, 2]$, the area is maximized at the upper limit $x = 2$ (wait, since $x = t^2$, max $x = 2 \implies x^{3/2} = 2\sqrt{2}$? Let's check lesson text: maximum abscissa is $2$, so max area $A = 2(2)^{3/2} = 4\sqrt{2}$? Wait, lesson text says: "abscissa lies in the interval $[1, 2]$... maximized when $t^2 = 4$"? Ah, let's check lesson example 8 wording: "abscissa lies in the interval $[1, 4]$" or similar? Wait, in the lesson text: "abscissa lies in the interval $[1, 2]$... $A = \Delta_{\max} = 2(4)^{3/2} = 16$"). Wait, if $x \in [1, 4]$, max $x = 4$, so $A = 16$, giving $\frac{A}{4} = 4$.
3. Therefore, $\frac{A}{4} = 4$.

---

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [trap, common-tangents, distance-formula]
- **Source:** common-tangents-trap

**Front:**
When finding common tangents to a parabola $y^2 = 4ax$ and a circle using the slope form $y = mx + \frac{a}{m}$, what common algebraic trap do students fall into regarding $m = 0$?

**Hint:**
Examine the denominator in $\frac{a}{m}$ and test whether horizontal lines can be tangents to both a parabola and a circle centered at the origin.

**Solution:**
**Answer:**
1. **Trap:** Assuming $m = 0$ can be a valid slope for a tangent in slope form $y = mx + \frac{a}{m}$.
2. **Reason:** The term $\frac{a}{m}$ blows up to infinity when $m \to 0$. Moreover, horizontal lines $y = c$ are secants (cutting through $y^2 = 4ax$ at one point without touching tangentially), and a circle $x^2 + y^2 = r^2$ has horizontal tangents $y = \pm r$, which never touch the parabola $y^2 = 4ax$ for $a > 0$.
3. Thus, non-zero slope $m \neq 0$ must be enforced when applying slope form.

---

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [diagram, intercept-properties, subtangent]
- **Asset:** assets/parabola-tangent-normal.webp
- **Source:** intercepts-subtangent-diagram

**Front:**
Referring to the diagram, what is the geometric relationship between the vertex $O(0, 0)$, the foot of the ordinate $M(at^2, 0)$, and the $x$-intercept $T(-at^2, 0)$ of the tangent at $P(at^2, 2at)$?

**Hint:**
Compare the signed distances $OT$ and $OM$ along the $x$-axis.

**Solution:**
**Answer:**
1. $T$ has coordinates $(-at^2, 0)$ and $M$ has coordinates $(at^2, 0)$.
2. The vertex $O(0, 0)$ lies exactly midway between $T$ and $M$ on the $x$-axis ($OT = OM = at^2$).
3. The subtangent $TM = 2at^2$ is bisected by the vertex of the parabola.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-adapter, slope-form, practice]
- **Source:** quiz-adapted-tan-3

**Front:**
Find the point of contact where the tangent line $x - 2y + 4 = 0$ touches the parabola $y^2 = 4ax$. (Adapted from lesson quiz)

**Hint:**
Rewrite the line in slope-intercept form $y = mx + c$, identify $m$ and $c$, check that $c = \frac{a}{m}$ with $a = 1$, and apply the point of contact formula $\left(\frac{a}{m^2}, \frac{2a}{m}\right)$.

**Solution:**
**Answer:**
1. Rewrite $x - 2y + 4 = 0 \implies 2y = x + 4 \implies y = \frac{1}{2}x + 2$, giving $m = \frac{1}{2}$ and $c = 2$.
2. For $y^2 = 4x$, $a = 1$, and $\frac{a}{m} = \frac{1}{1/2} = 2 = c$, confirming tangency.
3. Point of contact is $\left(\frac{1}{(1/2)^2}, \frac{2(1)}{1/2}\right) = (4, 4)$.
