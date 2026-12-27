---
deckId: "jee-mathematics-application-of-derivatives-aod-special-tangents-second-degree-and-parametric-curves-deck-01"
lessonId: "jee-mathematics-application-of-derivatives-aod-special-tangents-second-degree-and-parametric-curves"
title: "Special Tangents, Second-Degree Curves, and Parametric Curves - Deck 1"
subject: "Mathematics"
chapter: "Application of Derivatives (AOD)"
description: "Master second-degree tangents via T = 0, parametric curve derivatives, and re-intersecting tangents for JEE."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [second-degree-curves, t-equals-zero, tangents]
- **Source:** lesson-1

**Front:** What is the condition for a point $(x_1, y_1)$ to allow the application of the $T = 0$ replacement rule to find the tangent of a general second-degree curve $S = 0$?

**Hint:** Think about whether the point must be inside, outside, or on the boundary of the conic.

**Solution:**
**Answer:** The point $(x_1, y_1)$ must lie **on** the curve, meaning $S(x_1, y_1) = 0$. If $S(x_1, y_1) \ne 0$, $T = 0$ yields the chord of contact or polar line, not the tangent.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [second-degree-curves, replacement-rules, t-equals-zero]
- **Source:** lesson-1

**Front:** In the $T = 0$ method for second-degree curves $ax^2 + by^2 + 2hxy + 2gx + 2fy + c = 0$, what term replaces $x^2$ when finding the tangent at $(x_1, y_1)$?

**Hint:** Think of splitting the squared coordinate into two linear variables, one evaluated at the point of contact.

**Solution:**
**Answer:** $x^2$ is replaced by $xx_1$. Similarly, $y^2$ is replaced by $yy_1$.

---

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [second-degree-curves, replacement-rules, t-equals-zero]
- **Source:** lesson-1

**Front:** What is the correct $T = 0$ replacement for the cross-term $2xy$ (or $xy$) in a general second-degree curve equation?

**Hint:** Distribute the coordinates symmetrically between the point of contact and the variable point.

**Solution:**
**Answer:** $2xy \to xy_1 + yx_1$ (or $xy \to \frac{xy_1 + yx_1}{2}$).

---

## Card 4
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [implicit-differentiation, t-equals-zero, tangents]
- **Source:** lesson-1

**Front:** Outline the implicit differentiation steps used to derive the slope $\left(\frac{dy}{dx}\right)$ at $(x_1, y_1)$ for $ax^2 + by^2 + 2hxy + 2gx + 2fy + c = 0$.

**Hint:** Differentiate every term with respect to $x$, group the $\frac{dy}{dx}$ terms together, and evaluate at $(x_1, y_1)$.

**Solution:**
**Answer:** 
1. Differentiate $S = 0$ term by term: $2ax + 2by y' + 2h(xy' + y) + 2g + 2fy' = 0$.
2. Group terms containing $y'$: $(2hx_1 + 2by_1 + 2f)y' = -(2ax_1 + 2hy_1 + 2g)$.
3. Solve for $y'$: $\left(\frac{dy}{dx}\right)_{(x_1, y_1)} = -\frac{ax_1 + hy_1 + g}{hx_1 + by_1 + f}$.

---

## Card 5
- **Type:** application
- **Difficulty:** medium
- **Tags:** [circles, t-equals-zero, problem-solving]
- **Source:** lesson-1

**Front:** Find the equation of the tangent to $x^2 + y^2 - 3x + 10y - 15 = 0$ at the point $(4, -11)$.

**Hint:** Substitute $(4, -11)$ into $S = 0$ to verify it lies on the curve, then apply $T = 0$ replacements.

**Solution:**
**Answer:** 
1. Verify point: $4^2 + (-11)^2 - 3(4) + 10(-11) - 15 = 16 + 121 - 12 - 110 - 15 = 0$.
2. Apply $T = 0$: $4x - 11y - \frac{3}{2}(x + 4) + 5(y - 11) - 15 = 0$.
3. Simplify: $\frac{5}{2}x - 6y - 76 = 0 \implies 5x - 12y - 152 = 0$.

---

## Card 6
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [parametric-curves, tangents, derivatives]
- **Source:** lesson-3

**Front:** Given a curve defined parametrically by $x = f(t)$ and $y = g(t)$, what is the fundamental chain rule formula for the slope of the tangent $\frac{dy}{dx}$?

**Hint:** Express $\frac{dy}{dx}$ as the ratio of derivatives with respect to the parameter $t$.

**Solution:**
**Answer:** $\frac{dy}{dx} = \frac{dy/dt}{dx/dt} = \frac{g'(t)}{f'(t)}$, provided $f'(t) \neq 0$.

---

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [parametric-curves, normal-equations, slopes]
- **Source:** lesson-3

**Front:** If a parametric curve $x = f(t), y = g(t)$ has tangent slope $m = \frac{dy}{dx}$ at parameter $t = t_0$, what is the equation of the normal line at $t_0$?

**Hint:** Use the point $(f(t_0), g(t_0))$ and the perpendicular slope $-\frac{1}{m}$.

**Solution:**
**Answer:** $(y - g(t_0))\left(\frac{dy}{dx}\right)_{t_0} + (x - f(t_0)) = 0$, valid when $\left(\frac{dy}{dx}\right)_{t_0} \ne 0$.

---

## Card 8
- **Type:** application
- **Difficulty:** easy
- **Tags:** [parametric-curves, slopes, calculus]
- **Source:** lesson-3

**Front:** Find the slope of the tangent to the curve $x = 3t^2 + 1$, $y = t^3 - 1$ at $x = 1$.

**Hint:** Find the parameter $t$ corresponding to $x = 1$, then compute $\frac{dy}{dx} = \frac{dy/dt}{dx/dt}$.

**Solution:**
**Answer:** 
1. Solve $3t^2 + 1 = 1 \implies t = 0$.
2. Compute derivatives: $\frac{dx}{dt} = 6t$, $\frac{dy}{dt} = 3t^2 \implies \frac{dy}{dx} = \frac{t}{2}$.
3. At $t = 0$, slope = $0$.

---

## Card 9
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [parametric-curves, re-intersecting-tangents, algebra]
- **Source:** lesson-2

**Front:** When the tangent at parameter $t_1$ on $x = 4t^2 + 3, y = 8t^3 - 1$ re-intersects the curve at parameter $t_2$, how is the slope of the tangent equated to the chord slope?

**Hint:** Equate the derivative $\frac{dy}{dx}$ at $t_1$ to the coordinate difference ratio $\frac{y_2 - y_1}{x_2 - x_1}$.

**Solution:**
**Answer:**
1. Derivative at $t_1$: $\frac{dy}{dx} = \frac{24t_1^2}{8t_1} = 3t_1$.
2. Chord slope between $P(t_1)$ and $Q(t_2)$: $\frac{8(t_1^3 - t_2^3)}{4(t_1^2 - t_2^2)} = 3t_1$.
3. Factor out $(t_1 - t_2)$ to get the condition $t_1^2 + t_1 t_2 - 2t_2^2 = 0$.

---

## Card 10
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [tangents, external-points, chord-of-contact]
- **Source:** lesson-2

**Front:** Compare what $T = 0$ produces when $(x_1, y_1)$ lies *on* a conic versus when $(x_1, y_1)$ lies *outside* the conic.

**Hint:** Think about geometric loci: point of contact vs chord of contact.

**Solution:**
**Answer:** 
1. Point on conic ($S(x_1, y_1) = 0$): $T = 0$ represents the **tangent** at $(x_1, y_1)$.
2. Point outside conic ($S(x_1, y_1) > 0$): $T = 0$ represents the **chord of contact** joining the points of tangency of the two tangents drawn from $(x_1, y_1)$.

---

## Card 11
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, linear-terms, t-equals-zero]
- **Source:** lesson-1

**Front:** Why is replacing $-3x$ with $-3(x + x_1)$ in the $T = 0$ equation for $x^2 + y^2 - 3x + 10y - 15 = 0$ incorrect?

**Hint:** Check the coefficient of $x$ in the general second-degree equation $2gx$.

**Solution:**
**Answer:** 
1. The general linear term is $2gx$, so $x$ replaces with $\frac{x + x_1}{2}$, making $2gx \to g(x + x_1)$.
2. For $-3x$, $2g = -3 \implies g = -3/2$, so the correct replacement is $-\frac{3}{2}(x + x_1)$, not $-3(x + x_1)$.

---

## Card 12
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [parametric-curves, derivatives, reciprocal-error]
- **Source:** lesson-3

**Front:** What common error do students make when computing $\frac{dy}{dx}$ for parametric curves $x = f(t), y = g(t)$?

**Hint:** Check whether $\frac{dx/dt}{dy/dt}$ or $\frac{dy/dt}{dx/dt}$ is the correct derivative.

**Solution:**
**Answer:** Students often invert the ratio and compute $\frac{dx/dt}{dy/dt}$, which gives $\frac{dx}{dy}$ (the reciprocal) instead of $\frac{dy}{dx}$. The correct numerator is always $\frac{dy}{dt}$.

---

## Card 13
- **Type:** application
- **Difficulty:** hard
- **Tags:** [parametric-curves, tangents, normals]
- **Source:** lesson-3

**Front:** Find the equation of the tangent to $x = \frac{2at^2}{1 + t^2}$, $y = \frac{2at^3}{1 + t^2}$ at $t = \frac{1}{2}$.

**Hint:** Compute $\frac{dx}{dt}$ and $\frac{dy}{dt}$ using the quotient rule, find $\frac{dy}{dx}$ at $t = \frac{1}{2}$, and use point-slope form.

**Solution:**
**Answer:** 
1. Point at $t = 1/2$: $\left(\frac{2a}{5}, \frac{a}{5}\right)$.
2. Slope $\frac{dy}{dx} = \frac{1}{2}t(3 + t^2) = \frac{13}{16}$.
3. Tangent equation: $y - \frac{a}{5} = \frac{13}{16}\left(x - \frac{2a}{5}\right) \implies 13x - 16y = 2a$.

---

## Card 14
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [visuals, circles, tangents]
- **Asset:** assets/tangent-to-circle.webp
- **Source:** lesson-1

**Front:** What geometric property is illustrated by a tangent line touching a circle at a single point of contact $P(x_1, y_1)$ in implicit coordinate geometry?

**Hint:** Consider the angle between the radius vector to $P$ and the tangent line.

**Solution:**
**Answer:** The tangent line is strictly perpendicular to the radius drawn from the center of the circle to the point of contact $P(x_1, y_1)$, and it intersects the circle at exactly one unique point.

---

## Card 15
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [visuals, tangents, external-points]
- **Asset:** assets/tangent-from-exterior-point.webp
- **Source:** lesson-2

**Front:** In the geometric setup of tangents drawn from an external point $Q(x_2, y_2)$ to a curve, how does the slope of the secant line $PQ$ relate to the derivative at $P(x_1, y_1)$?

**Hint:** The line passing through an external point and the point of tangency is the tangent itself.

**Solution:**
**Answer:** The secant line $PQ$ is precisely the tangent line at $P$, so its coordinate slope $\frac{y_2 - y_1}{x_2 - x_1}$ must equal the derivative $\left(\frac{dy}{dx}\right)_{(x_1, y_1)}$.

---

## Card 16
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [visuals, parametric-curves, normals]
- **Asset:** assets/parametric-curve-tangent-normal.webp
- **Source:** lesson-3

**Front:** When visualizing a parametric curve $x = f(t), y = g(t)$, what is the geometric relationship between the tangent line and the normal line at any parameter $t = t_0$?

**Hint:** Look at the product of their slopes in orthogonal coordinates.

**Solution:**
**Answer:** The tangent line and the normal line are mutually perpendicular at the point of contact $(f(t_0), g(t_0))$, so the product of their slopes equals $-1$ (when neither is vertical or horizontal).

---

## Card 17
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [practice, second-degree-curves, t-equals-zero]
- **Source:** lesson-1

**Front:** Using $T = 0$, what is the equation of the tangent to $x^2 + xy + y^2 - 3 = 0$ at $(1, 1)$?

**Hint:** Replace $x^2 \to xx_1$, $xy \to \frac{xy_1 + yx_1}{2}$, and $y^2 \to yy_1$.

**Solution:**
**Answer:** 
1. Verify $(1, 1)$ satisfies $1^2 + 1(1) + 1^2 - 3 = 0$.
2. Apply $T = 0$: $x(1) + \frac{x(1) + y(1)}{2} + y(1) - 3 = 0$.
3. Simplify: $\frac{3}{2}x + \frac{3}{2}y = 3 \implies x + y = 2$.

---

## Card 18
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [practice, parametric-curves, re-intersecting-tangents]
- **Source:** lesson-2

**Front:** If the tangent at parameter $t_1$ on $x = 4t^2 + 3, y = 8t^3 - 1$ re-intersects the curve at $t_2$, what is the relationship between $t_2$ and $t_1$?

**Hint:** Equate the tangent slope $3t_1$ to the chord slope and simplify the cubic factor.

**Solution:**
**Answer:** 
1. Slope equation yields $t_1^2 + t_1 t_2 - 2t_2^2 = 0$.
2. Factor as $(t_1 - t_2)(t_1 + 2t_2) = 0$.
3. Reject $t_1 = t_2$ to get $t_2 = -\frac{t_1}{2}$.

---

## Card 19
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [practice, parametric-curves, normals]
- **Source:** lesson-3

**Front:** What is the equation of the normal to $x = \frac{2at^2}{1 + t^2}$, $y = \frac{2at^3}{1 + t^2}$ at $t = \frac{1}{2}$?

**Hint:** Use the tangent slope $\frac{13}{16}$ to form the orthogonal normal equation.

**Solution:**
**Answer:** 
1. Point is $\left(\frac{2a}{5}, \frac{a}{5}\right)$ and tangent slope is $\frac{13}{16}$.
2. Form normal: $13\left(y - \frac{a}{5}\right) + 16\left(x - \frac{2a}{5}\right) = 0$.
3. Simplify: $16x + 13y = 9a$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [practice, normal-lines, pairs-of-lines]
- **Source:** lesson-2

**Front:** In which quadrant does the normal to $x^2 + 2xy - 3y^2 = 0$ at $(1, 1)$ meet the curve again?

**Hint:** Factorize the conic into two lines, find the normal at $(1, 1)$, and intersect it with the other line.

**Solution:**
**Answer:** 
1. Conic factors into $(x - y)(x + 3y) = 0$. Normal at $(1, 1)$ is $x + y = 2$.
2. Intersect $x + y = 2$ with $x + 3y = 0$ to get $(3, -1)$.
3. Since $x = 3 > 0$ and $y = -1 < 0$, the point lies in the **fourth quadrant**.
