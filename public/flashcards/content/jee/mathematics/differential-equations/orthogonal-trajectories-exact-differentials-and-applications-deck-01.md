---
deckId: "jee-mathematics-differential-equations-orthogonal-trajectories-exact-differentials-and-applications-deck-01"
lessonId: "jee-mathematics-differential-equations-orthogonal-trajectories-exact-differentials-and-applications"
title: "Orthogonal Trajectories and Exact Differentials Deck 1"
subject: "Mathematics"
chapter: "Differential Equations"
description: "Core concepts of orthogonal trajectories in Cartesian and polar coordinates, exact differentials, and curve recovery."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [orthogonal-trajectories, geometry, definitions]
- **Source:** lesson notes / Section: Trajectories and Orthogonal Trajectories

**Front:** What is an orthogonal trajectory of a given family of curves?

**Hint:** Think about the angle of intersection between the two intersecting curves at any point.

**Solution:**
**Answer:** An orthogonal trajectory is a curve that cuts every member of a given family of curves at a right angle ($90^\circ$) at each point of intersection.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [cartesian-form, slope, substitution]
- **Source:** lesson notes / Section: Working Rule for Finding Orthogonal Trajectories

**Front:** In Cartesian coordinates, what substitution is made for $\frac{dy}{dx}$ in the differential equation of a curve family to obtain its orthogonal trajectories?

**Hint:** Use the condition for perpendicular slopes $m_1 m_2 = -1$.

**Solution:**
**Answer:** Replace $\frac{dy}{dx}$ with $-\frac{1}{dy/dx}$ or equivalently $-\frac{dx}{dy}$.

---

## Card 3
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [polar-form, coordinates, substitution]
- **Source:** lesson notes / Section: Working Rule for Finding Orthogonal Trajectories

**Front:** In polar coordinates, what substitution is made for $\frac{dr}{d\theta}$ in the differential equation of a curve family to find its orthogonal trajectories?

**Hint:** Relate polar slope $\frac{r\,d\theta}{dr}$ to orthogonal perpendicularity.

**Solution:**
**Answer:** Replace $\frac{dr}{d\theta}$ with $-r^2 \frac{d\theta}{dr}$.

---

## Card 4
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [self-orthogonal, symmetry, curves]
- **Source:** lesson notes / Section: Self-Orthogonal Families

**Front:** When is a family of curves said to be **self-orthogonal**?

**Hint:** Consider what happens to the differential equation of the family when the orthogonality substitution is applied.

**Solution:**
**Answer:** A family is self-orthogonal if every member intersects every other member of the same family at $90^\circ$, meaning its differential equation remains **identical** after replacing $\frac{dy}{dx}$ with $-\frac{dx}{dy}$.

---

## Card 5
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [exact-differentials, product-rule, integrals]
- **Source:** lesson notes / Section: Twelve Exact Differentials to Remember

**Front:** Express $x\,dy + y\,dx$ as an exact differential $d(u(x, y))$ and state its derivation from elementary calculus.

**Hint:** Apply the standard product rule for differentiation of a product of two variables.

**Solution:**
**Answer:** 
1. By the product rule of differentiation, $d(xy) = x\,dy + y\,dx$.
2. Therefore, $x\,dy + y\,dx = d(xy)$, which integrates directly to $xy + C$.

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [exact-differentials, quotient-rule, fractions]
- **Source:** lesson notes / Section: Twelve Exact Differentials to Remember

**Front:** What exact differential is equal to $\frac{x\,dy - y\,dx}{x^2}$ for $x \neq 0$?

**Hint:** Use the quotient rule for $\frac{y}{x}$.

**Solution:**
**Answer:** 
1. By the quotient rule, $d\left(\frac{y}{x}\right) = \frac{x\,dy - y\,dx}{x^2}$.
2. Hence, $\frac{x\,dy - y\,dx}{x^2} = d\left(\frac{y}{x}\right)$.

---

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [exact-differentials, inverse-tangent, geometry]
- **Source:** lesson notes / Section: Twelve Exact Differentials to Remember

**Front:** What exact differential is equal to $\frac{x\,dy - y\,dx}{x^2 + y^2}$ for $x \neq 0$?

**Hint:** Recall the derivative of $\tan^{-1}\left(\frac{y}{x}\right)$ with respect to $x$ and $y$.

**Solution:**
**Answer:** 
1. Consider $u = \tan^{-1}\left(\frac{y}{x}\right)$.
2. Differentiating gives $du = \frac{1}{1 + (y/x)^2} \cdot \frac{x\,dy - y\,dx}{x^2} = \frac{x\,dy - y\,dx}{x^2 + y^2}$.
3. Thus, $\frac{x\,dy - y\,dx}{x^2 + y^2} = d\left(\tan^{-1}\frac{y}{x}\right)$.

---

## Card 8
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [exact-differentials, radial, logarithms]
- **Source:** lesson notes / Section: Twelve Exact Differentials to Remember

**Front:** What exact differential is equal to $\frac{x\,dx + y\,dy}{x^2 + y^2}$ for $(x, y) \neq (0, 0)$?

**Hint:** Think of polar radius $r = \sqrt{x^2 + y^2}$ and its logarithmic derivative.

**Solution:**
**Answer:** 
1. Let $r = \sqrt{x^2 + y^2}$, so $r^2 = x^2 + y^2$ and $2r\,dr = 2x\,dx + 2y\,dy$.
2. Thus $\frac{x\,dx + y\,dy}{x^2 + y^2} = \frac{r\,dr}{r^2} = \frac{dr}{r} = d(\ln r) = d\left(\ln\sqrt{x^2 + y^2}\right)$.

---

## Card 9
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [exact-differentials, exponential, quotient]
- **Source:** lesson notes / Section: Twelve Exact Differentials to Remember

**Front:** What exact differential is equal to $\frac{y e^x\,dx - e^x\,dy}{y^2}$ for $y \neq 0$?

**Hint:** Apply the quotient rule to the ratio $\frac{e^x}{y}$.

**Solution:**
**Answer:** 
1. By the quotient rule, $d\left(\frac{e^x}{y}\right) = \frac{y \cdot d(e^x) - e^x \cdot dy}{y^2} = \frac{y e^x\,dx - e^x\,dy}{y^2}$.
2. Hence, $\frac{y e^x\,dx - e^x\,dy}{y^2} = d\left(\frac{e^x}{y}\right)$.

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [orthogonal-trajectories, parabolas, parameters]
- **Source:** lesson notes / Example 1

**Front:** In finding the orthogonal trajectories of the family of ellipses $x^2 + 2y^2 - y = c$, the differential equation obtained after substituting $-\frac{dx}{dy}$ is $\frac{dy}{dx} = \frac{4y - 1}{2x}$. How is this integrated?

**Hint:** Separate variables $x$ and $y$ on opposite sides of the equation.

**Solution:**
**Answer:** 
1. Separate variables: $\frac{dy}{4y - 1} = \frac{dx}{2x}$.
2. Integrate both sides: $\frac{1}{4}\ln|4y - 1| = \frac{1}{2}\ln|x| + \frac{1}{2}\ln a$.
3. Exponentiating yields the parabola family $y = \frac{a^2}{4}x^2 + \frac{1}{4}$.

---

## Card 11
- **Type:** application
- **Difficulty:** hard
- **Tags:** [self-orthogonal, confocal-conics, differentiation]
- **Source:** lesson notes / Example 2

**Front:** When proving that the confocal conic family $\frac{x^2}{1 + \lambda} + \frac{y^2}{4 + \lambda} = 1$ is self-orthogonal, what intermediate differential relation is reached before applying the substitution?

**Hint:** Eliminate the parameter $\lambda$ using logarithmic or algebraic grouping of $x + y\frac{dy}{dx}$.

**Solution:**
**Answer:** 
1. Differentiating and eliminating $\lambda$ yields $\left(x + y\frac{dy}{dx}\right)\left(x - y\frac{dx}{dy}\right) = -3$.
2. Replacing $\frac{dy}{dx}$ with $-\frac{dx}{dy}$ leaves this exact algebraic relation unchanged, proving self-orthogonality.

---

## Card 12
- **Type:** application
- **Difficulty:** hard
- **Tags:** [exact-differentials, trigonometric, substitution]
- **Source:** lesson notes / Example 3

**Front:** How do you solve the differential equation $\frac{y + \sin x \cos^2(xy)}{\cos^2(xy)}\,dx + \left(\frac{x}{\cos^2(xy)} + \sin y\right)dy = 0$?

**Hint:** Split the fractions and recognize $y\,dx + x\,dy = d(xy)$ paired with $\sec^2(xy)$.

**Solution:**
**Answer:** 
1. Group terms as $\frac{y\,dx + x\,dy}{\cos^2(xy)} + \sin x\,dx + \sin y\,dy = 0$.
2. Use $\frac{1}{\cos^2(xy)} = \sec^2(xy)$ and $d(xy)$ to get $\sec^2(xy)\,d(xy) + \sin x\,dx + \sin y\,dy = 0$.
3. Integrate to obtain $\tan(xy) - \cos x - \cos y = c$.

---

## Card 13
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [exact-differentials, quotient-rule, signs]
- **Source:** lesson notes / Twelve Exact Differentials table

**Front:** Compare $\frac{x\,dy - y\,dx}{x^2}$ and $\frac{y\,dx - x\,dy}{y^2}$. What exact differentials do they represent?

**Hint:** Check the numerator and denominator variables for each quotient rule.

**Solution:**
**Answer:** 
1. $\frac{x\,dy - y\,dx}{x^2} = d\left(\frac{y}{x}\right)$ (numerator differentiates $y$ over $x$).
2. $\frac{y\,dx - x\,dy}{y^2} = d\left(\frac{x}{y}\right)$ (numerator differentiates $x$ over $y$).

---

## Card 14
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [exact-differentials, inverse-tangent, symmetry]
- **Source:** lesson notes / Twelve Exact Differentials table

**Front:** What is the difference in exact differential representation between $\frac{x\,dy - y\,dx}{x^2 + y^2}$ and $\frac{y\,dx - x\,dy}{x^2 + y^2}$?

**Hint:** Note which variable $x$ or $y$ appears inside the $\tan^{-1}$ argument.

**Solution:**
**Answer:** 
1. $\frac{x\,dy - y\,dx}{x^2 + y^2} = d\left(\tan^{-1}\frac{y}{x}\right)$ (for $x \neq 0$).
2. $\frac{y\,dx - x\,dy}{x^2 + y^2} = d\left(\tan^{-1}\frac{x}{y}\right)$ (for $y \neq 0$).

---

## Card 15
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, parameters, orthogonal-trajectories]
- **Source:** lesson notes / Common Mistakes and JEE Traps (Trap 1)

**Front:** Why is it incorrect to substitute $-\frac{dx}{dy}$ for $\frac{dy}{dx}$ while the arbitrary parameter $c$ is still present in the differential equation?

**Hint:** Think about what defines the differential equation of a specific family of curves.

**Solution:**
**Answer:** 
1. The differential equation representing a family must be free of the arbitrary parameter $c$.
2. Substituting $-\frac{dx}{dy}$ prematurely leaves $c$ in the new DE, failing to properly describe the orthogonal curve family. Always eliminate $c$ first.

---

## Card 16
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, exact-differentials, signs]
- **Source:** lesson notes / Common Mistakes and JEE Traps (Trap 3)

**Front:** What is the common sign error when writing the exact differential for $\frac{x\,dy + y\,dx}{x^2 y^2}$?

**Hint:** Take the derivative of $\frac{1}{xy}$ using the chain or quotient rule.

**Solution:**
**Answer:** 
1. $\frac{d}{d(xy)}\left(\frac{1}{xy}\right) = -\frac{1}{(xy)^2}$.
2. Therefore, $\frac{x\,dy + y\,dx}{x^2 y^2} = d\left(-\frac{1}{xy}\right)$, requiring a minus sign which is often forgotten.

---

## Card 17
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [polar-transformation, exact-differentials, substitution]
- **Source:** lesson notes / Example 4

**Front:** When transforming the differential equation $\frac{x\,dx + y\,dy}{y\,dx - x\,dy} = \frac{(x^2 + y^2)^2}{x^2}$ to polar coordinates, what do $x\,dx + y\,dy$ and $y\,dx - x\,dy$ become?

**Hint:** Use $x = r\cos\theta$ and $y = r\sin\theta$, so $x^2 + y^2 = r^2$.

**Solution:**
**Answer:** 
1. $x\,dx + y\,dy = r\,dr$.
2. Since $x\,dy - y\,dx = r^2\,d\theta$, we have $y\,dx - x\,dy = -r^2\,d\theta$.

---

## Card 18
- **Type:** application
- **Difficulty:** hard
- **Tags:** [curve-recovery, extrema, second-order-de]
- **Source:** lesson notes / Example 5

**Front:** For a curve $y = f(x)$ satisfying $\frac{d^2y}{dx^2} = 6x - 4$ with a local minimum of $5$ at $x = 1$, how do you find the integration constant for $\frac{dy}{dx}$?

**Hint:** Apply Fermat's theorem at the local extremum point.

**Solution:**
**Answer:** 
1. Integrating $\frac{d^2y}{dx^2}$ gives $\frac{dy}{dx} = 3x^2 - 4x + A$.
2. Since $f(x)$ has a local minimum at $x = 1$ and is differentiable, $\left.\frac{dy}{dx}\right|_{x=1} = 0$.
3. Substituting $x = 1$ yields $3(1) - 4(1) + A = 0 \implies A = 1$.

---

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [orthogonal-trajectories, geometry, visual-intuition]
- **Source:** lesson notes / Section: Trajectories and Orthogonal Trajectories & Example 2

**Front:** Describe the geometric relationship between the confocal ellipses and hyperbolas represented by $\frac{x^2}{1 + \lambda} + \frac{y^2}{4 + \lambda} = 1$ as illustrated in standard coordinate geometry.

**Hint:** Consider how elliptic and hyperbolic coordinate grids intersect.

**Solution:**
**Answer:** 
1. Confocal ellipses and hyperbolas form a classic **self-orthogonal** family of curves.
2. At every intersection point in the $xy$-plane, the tangent to an ellipse is strictly perpendicular to the tangent of the intersecting hyperbola ($90^\circ$ angle).

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [integral-equations, leibniz-rule, differential-equations]
- **Source:** lesson notes / Example 6

**Front:** To solve the integral equation $x \int_0^x y(t)\,dt = (x + 1) \int_0^x t y(t)\,dt$ for $x > 0$, what is the first step regarding differentiation?

**Hint:** Apply the product rule and Fundamental Theorem of Calculus to both sides of the equation with respect to $x$.

**Solution:**
**Answer:** 
1. Differentiate both sides with respect to $x$ using $\frac{d}{dx}\int_0^x g(t)\,dt = g(x)$.
2. The product rule yields $x y(x) + \int_0^x y(t)\,dt = (x+1)xy(x) + \int_0^x ty(t)\,dt$.
3. Simplifying leads to $\int_0^x y(t)\,dt = x^2 y(x) + \int_0^x t y(t)\,dt$, ready for a second differentiation.
