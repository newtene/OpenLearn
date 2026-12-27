---
deckId: "jee-mathematics-application-of-derivatives-aod-slopes-and-equations-of-tangent-and-normal-deck-01"
lessonId: "jee-mathematics-application-of-derivatives-aod-slopes-and-equations-of-tangent-and-normal"
title: "Slopes and Equations of Tangent and Normal - Deck 1"
subject: "Mathematics"
chapter: "Application of Derivatives (AOD)"
description: "Master geometrical interpretation of derivatives, slope and equations of tangents and normals, parametric curves, implicit differentiation, and special tangent geometries."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [derivative, geometry, tangent]
- **Source:** slopes-and-equations-of-tangent-and-normal.md

**Front:**
What is the precise geometric definition of the tangent line to a smooth curve $y = f(x)$ at a point $P(x_1, y_1)$ on the curve?

**Hint:**
Think of what happens to a secant line connecting two points on the curve as the second point slides toward the first.

**Solution:**
**Answer:**
1. Consider a secant line passing through $P(x_1, y_1)$ and a nearby point $Q$ on the curve $y = f(x)$.
2. As the point $Q$ slides along the curve toward $P$ (so $\delta x \to 0$), the secant line rotates.
3. The limiting position of this secant line as $Q \to P$ is defined as the tangent line touching the curve at $P$.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [slope, tangent, derivative]
- **Source:** slopes-and-equations-of-tangent-and-normal.md

**Front:**
How is the slope of the tangent ($m_T$) to a curve $y = f(x)$ at a point $P(x_1, y_1)$ related to the first derivative and the angle $\theta$ made with the positive $x$-axis?

**Hint:**
Recall the instantaneous rate of change of ordinates and the geometric meaning of slope in trigonometry.

**Solution:**
**Answer:**
1. The slope of the tangent at $P$ is given by evaluating the first derivative at that point: $m_T = \left(\frac{dy}{dx}\right)_{(x_1, y_1)}$.
2. Geometrically, $m_T = \tan\theta$, where $\theta$ is the angle made by the tangent with the positive direction of the $x$-axis measured counterclockwise.
3. Therefore, $\theta = \tan^{-1}\left(\frac{dy}{dx}\right)$.

---

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [normal, slope, perpendicularity]
- **Source:** slopes-and-equations-of-tangent-and-normal.md

**Front:**
What is the relationship between the slope of the tangent ($m_T$) and the slope of the normal ($m_N$) at any point on a smooth curve, assuming the tangent is neither horizontal nor vertical?

**Hint:**
Use the condition for perpendicularity between two straight lines in coordinate geometry.

**Solution:**
**Answer:**
1. The normal to a curve at point $P$ is a straight line perpendicular to the tangent at $P$.
2. For two perpendicular lines, the product of their slopes is $-1$, so $m_T \cdot m_N = -1$.
3. Thus, the slope of the normal is $m_N = -\frac{1}{m_T} = -\frac{1}{\left(\frac{dy}{dx}\right)_P} = -\left(\frac{dx}{dy}\right)_P$.

---

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [tangent, equation, point-slope]
- **Source:** slopes-and-equations-of-tangent-and-normal.md

**Front:**
State the standard point-slope equation of the tangent line to the curve $y = f(x)$ at the point of contact $P(x_1, y_1)$.

**Hint:**
Use the point-slope form of a linear equation where the point is $P(x_1, y_1)$ and the slope is the derivative evaluated at $P$.

**Solution:**
**Answer:**
1. Let $(x, y)$ be any arbitrary point on the tangent line passing through the point of contact $P(x_1, y_1)$.
2. The slope of the tangent line at $P$ is $m = \left(\frac{dy}{dx}\right)_{(x_1, y_1)}$.
3. Applying the point-slope form $y - y_1 = m(x - x_1)$, we substitute $m$:
   $$y - y_1 = \left(\frac{dy}{dx}\right)_{(x_1, y_1)} (x - x_1)$$

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [normal-equation, point-slope, formula]
- **Source:** slopes-and-equations-of-tangent-and-normal.md

**Front:**
State the general point-slope formula for the equation of the normal line to the curve $y = f(x)$ at the foot of normal $P(x_1, y_1)$.

**Hint:**
Use the point $P(x_1, y_1)$ and the negative reciprocal of the derivative at $P$.

**Solution:**
**Answer:**
1. The point is the foot of normal $P(x_1, y_1)$.
2. The slope of the normal is $m_N = -\frac{1}{\left(\frac{dy}{dx}\right)_{(x_1, y_1)}}$.
3. Using the point-slope form $y - y_1 = m_N(x - x_1)$:
   $$y - y_1 = -\frac{1}{\left(\frac{dy}{dx}\right)_{(x_1, y_1)}} (x - x_1)$$

---

## Card 6
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [parametric-curves, derivative, chain-rule]
- **Source:** slopes-and-equations-of-tangent-and-normal.md

**Front:**
How do you derive the formula for the slope of the tangent $\frac{dy}{dx}$ for a parametric curve given by $x = f(t)$ and $y = g(t)$?

**Hint:**
Use the chain rule linking $y$ and $x$ through the parameter $t$.

**Solution:**
**Answer:**
1. Differentiate both $x$ and $y$ with respect to the parameter $t$: compute $\frac{dx}{dt}$ and $\frac{dy}{dt}$.
2. Apply the chain rule quotient: $\frac{dy}{dx} = \frac{dy/dt}{dx/dt}$.
3. This formula holds provided $\frac{dx}{dt} \neq 0$ at the point of evaluation.

---

## Card 7
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [implicit-differentiation, normal-equation, trigonometry]
- **Source:** slopes-and-equations-of-tangent-and-normal.md

**Front:**
Outline the key steps to find the equation of the normal to $\sin y = x \sin\left(\frac{\pi}{3} + y\right)$ at $x = 0$ by expressing $x$ as a function of $y$.

**Hint:**
Instead of differentiating implicitly for $\frac{dy}{dx}$, isolate $x$ to find $\frac{dx}{dy}$, use $\sin(A-B)$ expansion, and convert to $m_N$.

**Solution:**
**Answer:**
1. Substitute $x = 0$ into the curve equation to find the point: $\sin y = 0 \implies y = 0$, giving point $(0, 0)$.
2. Express $x$ explicitly in terms of $y$: $x = \frac{\sin y}{\sin\left(\frac{\pi}{3} + y\right)}$.
3. Differentiate with respect to $y$ using the quotient rule and simplify numerator using $\sin A \cos B - \cos A \sin B = \sin(A-B)$ to get $\frac{dx}{dy} = \frac{\sin(\pi/3)}{\sin^2(\pi/3 + y)}$.
4. Evaluate $\frac{dx}{dy}$ at $(0, 0)$ to get $\frac{2}{\sqrt{3}}$, so $m_N = -\frac{dx}{dy} = -\frac{2}{\sqrt{3}}$, leading to $2x + \sqrt{3}y = 0$.

---

## Card 8
- **Type:** application
- **Difficulty:** easy
- **Tags:** [tangent, angle, derivative]
- **Source:** slopes-and-equations-of-tangent-and-normal.md

**Front:**
If the tangent to a curve $y = f(x)$ at $P(x_1, y_1)$ makes an angle $\theta = \frac{\pi}{3}$ with the positive $x$-axis, what is the exact slope of the normal at $P$?

**Hint:**
First find $\tan\left(\frac{\pi}{3}\right)$ to get $m_T$, then use $m_N = -\frac{1}{m_T}$.

**Solution:**
**Answer:**
1. The slope of the tangent is $m_T = \tan\left(\frac{\pi}{3}\right) = \sqrt{3}$.
2. The slope of the normal is $m_N = -\frac{1}{m_T}$.
3. Substituting $m_T$:
   $$m_N = -\frac{1}{\sqrt{3}}$$

---

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [horizontal-tangent, rational-curve, equation]
- **Source:** slopes-and-equations-of-tangent-and-normal.md

**Front:**
Find the equation of the tangent to the curve $y = x + \frac{4}{x^2}$ that is parallel to the $x$-axis.

**Hint:**
Set the first derivative $\frac{dy}{dx}$ to $0$, solve for $x$, find the corresponding $y$-coordinate, and write the line equation.

**Solution:**
**Answer:**
1. Differentiate the curve: $\frac{dy}{dx} = 1 - \frac{8}{x^3}$ ($x \neq 0$).
2. For a horizontal tangent, set $\frac{dy}{dx} = 0 \implies 1 - \frac{8}{x^3} = 0 \implies x^3 = 8 \implies x = 2$.
3. Find $y$ at $x = 2$: $y = 2 + \frac{4}{2^2} = 2 + 1 = 3$.
4. The equation of the tangent is $y - 3 = 0(x - 2) \implies y = 3$.

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [parametric-curves, slope, limit]
- **Source:** slopes-and-equations-of-tangent-and-normal.md

**Front:**
Find the slope of the tangent to the parametric curve $x = 3t^2 + 1$ and $y = t^3 - 1$ at the point where $x = 1$.

**Hint:**
First find the parameter $t$ corresponding to $x = 1$, then compute $\frac{dy/dt}{dx/dt}$ and take the limiting value.

**Solution:**
**Answer:**
1. Find $t$ when $x = 1$: $3t^2 + 1 = 1 \implies 3t^2 = 0 \implies t = 0$.
2. Compute derivatives: $\frac{dx}{dt} = 6t$ and $\frac{dy}{dt} = 3t^2$.
3. Form the slope: $\frac{dy}{dx} = \frac{3t^2}{6t} = \frac{t}{2}$ (for $t \neq 0$).
4. Taking the limit as $t \to 0$, the slope approaches $0$.

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [implicit-function, horizontal-tangent, exponential]
- **Source:** slopes-and-equations-of-tangent-and-normal.md

**Front:**
Find the point on the implicit curve $y - e^{xy} + x = 0$ where the tangent is horizontal.

**Hint:**
Differentiate implicitly with respect to $x$, set $\frac{dy}{dx} = 0$, and combine with the original curve equation $e^{xy} = x + y$.

**Solution:**
**Answer:**
1. Differentiate implicitly: $\frac{dy}{dx} - e^{xy}\left(x\frac{dy}{dx} + y\right) + 1 = 0$.
2. For a horizontal tangent ($\frac{dy}{dx} = 0$), this simplifies to $1 - y e^{xy} = 0 \implies y e^{xy} = 1$.
3. From the curve, $e^{xy} = x + y$, so substituting gives $y(x + y) = 1$. Testing $x = 0$ yields $y(y) = 1 \implies y = 1$.
4. Checking $(0, 1)$ in $y - e^{xy} + x = 0$: $1 - e^0 + 0 = 0$, which holds. Thus, the point is $(0, 1)$.

---

## Card 12
- **Type:** application
- **Difficulty:** hard
- **Tags:** [parametric-curves, tangent-equation, calculation]
- **Source:** slopes-and-equations-of-tangent-and-normal.md

**Front:**
For the parametric curve $x = \frac{2at^2}{1+t^2}$, $y = \frac{2at^3}{1+t^2}$, what is the slope of the tangent at $t = \frac{1}{2}$?

**Hint:**
Use $\frac{dy}{dx} = \frac{dy/dt}{dx/dt}$, which simplifies to $\frac{1}{2}t(3 + t^2)$, and substitute $t = \frac{1}{2}$.

**Solution:**
**Answer:**
1. Compute $\frac{dx}{dt} = \frac{4at}{(1+t^2)^2}$ and $\frac{dy}{dt} = \frac{2at^2(3+t^2)}{(1+t^2)^2}$.
2. Form the ratio: $\frac{dy}{dx} = \frac{1}{2}t(3 + t^2)$.
3. Substitute $t = \frac{1}{2}$: $m = \frac{1}{2}\left(\frac{1}{2}\right)\left(3 + \frac{1}{4}\right) = \frac{1}{4}\left(\frac{13}{4}\right) = \frac{13}{16}$.

---

## Card 13
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [horizontal-tangent, vertical-tangent, slope]
- **Source:** slopes-and-equations-of-tangent-and-normal.md

**Front:**
Compare the conditions for a horizontal tangent and a vertical tangent on a curve $y = f(x)$ in terms of derivatives.

**Hint:**
Look at the angle $\theta$ with the $x$-axis ($\theta = 0$ vs $\theta = \frac{\pi}{2}$) and how $\frac{dy}{dx}$ and $\frac{dx}{dy}$ behave.

**Solution:**
**Answer:**
1. **Horizontal Tangent:** The tangent is parallel to the $x$-axis ($\theta = 0$), so $\frac{dy}{dx} = 0$, while $\frac{dx}{dy}$ is undefined (or non-zero).
2. **Vertical Tangent:** The tangent is parallel to the $y$-axis ($\theta = \frac{\pi}{2}$), so $\frac{dy}{dx}$ is undefined (goes to infinity), while its reciprocal derivative satisfies $\frac{dx}{dy} = 0$.

---

## Card 14
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [tangent, normal, orthogonality]
- **Source:** slopes-and-equations-of-tangent-and-normal.md

**Front:**
Compare the geometric roles and equations of the tangent line versus the normal line at a given point $P(x_1, y_1)$ on a curve.

**Hint:**
Compare their contact terminology (point of contact vs foot of normal) and their slopes.

**Solution:**
**Answer:**
1. **Tangent Line:** Touches the curve at the **point of contact** $P(x_1, y_1)$ with slope $m_T = \left(\frac{dy}{dx}\right)_P$. Equation: $y - y_1 = m_T(x - x_1)$.
2. **Normal Line:** Passes through the **foot of normal** $P(x_1, y_1)$ perpendicularly to the tangent with slope $m_N = -\frac{1}{m_T}$. Equation: $y - y_1 = m_N(x - x_1)$.

---

## Card 15
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [intercepts, slope, conceptual-trap]
- **Source:** slopes-and-equations-of-tangent-and-normal.md

**Front:**
Explain the common JEE trap regarding a tangent making "equal angles with axes" versus making "equal non-zero intercepts on the axes". What is the slope in each case?

**Hint:**
Write out the line equation for equal intercepts ($\frac{x}{a} + \frac{y}{a} = 1$) vs equal angles ($\theta = 45^\circ$ or $135^\circ$).

**Solution:**
**Answer:**
1. **Equally inclined to axes / Equal angles:** The tangent makes an angle of $45^\circ$ or $135^\circ$ with the positive $x$-axis, so its slope is $m = \tan(45^\circ) \text{ or } \tan(135^\circ) = \pm 1$.
2. **Equal non-zero intercepts ($a$):** The intercept form is $\frac{x}{a} + \frac{y}{a} = 1 \implies x + y = a$, which has slope strictly $m = -1$.
3. **Trap:** Do not assume equal non-zero intercepts implies $\pm 1$; it forces $m = -1$ because slope $+1$ gives intercepts of opposite signs.

---

## Card 16
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [point-of-contact, external-point, trap]
- **Source:** slopes-and-equations-of-tangent-and-normal.md

**Front:**
Why is it a critical error to substitute an arbitrary external point $(x_0, y_0)$ directly into the tangent formula $y - y_0 = f'(x_0)(x - x_0)$ when finding tangents drawn from an external point?

**Hint:**
Check the definition of $(x_1, y_1)$ in the standard tangent equation formula.

**Solution:**
**Answer:**
1. The standard formula $y - y_1 = f'(x_1)(x - x_1)$ requires $P(x_1, y_1)$ to be the **point of contact** which lies *on* the curve.
2. An external point $(x_0, y_0)$ generally does **not** lie on the curve $y = f(x)$.
3. Substituting an external point directly as the point of contact yields an incorrect slope and equation. The correct method is to assume a point of contact $(h, f(h))$, write the tangent there, and force it to pass through $(x_0, y_0)$.

---

## Card 17
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [geometry, visual, tangent]
- **Asset:** assets/tangent-calculus.webp
- **Source:** slopes-and-equations-of-tangent-and-normal.md

**Front:**
Referring to the geometric interpretation diagram (`assets/tangent-calculus.webp`), what does the angle $\theta$ represent in relation to the tangent line at the point of contact?

**Hint:**
Look at how the tangent line is oriented relative to the horizontal coordinate axis.

**Solution:**
**Answer:**
1. The angle $\theta$ is the angle that the tangent line makes with the **positive direction of the $x$-axis** measured in the counterclockwise sense.
2. The trigonometric tangent of this angle gives the instantaneous slope of the curve: $\tan\theta = \frac{dy}{dx}$.

---

## Card 18
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [parabola, visual, tangent]
- **Asset:** assets/parabola-tangent-2-4.webp
- **Source:** slopes-and-equations-of-tangent-and-normal.md

**Front:**
Based on the parabola tangent diagram (`assets/parabola-tangent-2-4.webp`) for $f(x) = x^2$ at the point $(2, 4)$, what is the numerical slope of the tangent line?

**Hint:**
Differentiate $f(x) = x^2$ and evaluate it at $x = 2$.

**Solution:**
**Answer:**
1. Differentiate $f(x) = x^2$ to get $f'(x) = 2x$.
2. Evaluate at the point of contact where $x = 2$: $m = 2(2) = 4$.
3. The numerical slope of the tangent line at $(2, 4)$ is $4$.

---

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [vertical-tangent, visual, derivative]
- **Asset:** assets/vertical-tangent.webp
- **Source:** slopes-and-equations-of-tangent-and-normal.md

**Front:**
What does the vertical tangent diagram (`assets/vertical-tangent.webp`) illustrate about the derivative $\frac{dy}{dx}$ and its reciprocal $\frac{dx}{dy}$ at the point where the tangent is vertical?

**Hint:**
Consider whether the tangent line is parallel to the $x$-axis or the $y$-axis.

**Solution:**
**Answer:**
1. The diagram shows a curve whose tangent line becomes completely vertical (parallel to the $y$-axis).
2. At this point, the slope $\frac{dy}{dx}$ is undefined (tends to infinity), but the reciprocal derivative satisfies $\frac{dx}{dy} = 0$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-rephrase, tangent-intercepts, derivative]
- **Source:** slopes-and-equations-of-tangent-and-normal.quiz.json

**Front:**
If the tangent line to a differentiable curve $y = f(x)$ at some point $P$ forms equal non-zero axial intercepts, what must be the exact value of the derivative $\frac{dy}{dx}$ at $P$?

**Hint:**
Write the equation of a line with equal non-zero intercepts $a$ and determine its slope.

**Solution:**
**Answer:**
1. A line with equal non-zero intercepts $a$ on both coordinate axes has the intercept form equation $\frac{x}{a} + \frac{y}{a} = 1$, which rearranges to $y = -x + a$.
2. The slope of this line is strictly $-1$.
3. Since the derivative at the point of contact equals the slope of the tangent, $\left(\frac{dy}{dx}\right)_P = -1$.
