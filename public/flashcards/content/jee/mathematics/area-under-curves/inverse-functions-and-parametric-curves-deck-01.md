---
deckId: "jee-mathematics-area-under-curves-inverse-functions-and-parametric-curves-deck-01"
lessonId: "jee-mathematics-area-under-curves-inverse-functions-and-parametric-curves"
title: "Inverse Functions and Parametric Curves Deck 01"
subject: "Mathematics"
chapter: "Area Under Curves"
description: "Core concepts, geometric rectangle formulas, parametric area integrals, and worked problems on inverse functions and parametric curves."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [inverse-functions, geometry, reflection]
- **Source:** lesson-intro

**Front:** What is the geometric relationship between the graph of a strictly increasing function $y = f(x)$ and its inverse function $y = g(x) = f^{-1}(x)$ in the Cartesian plane?

**Hint:** Think about symmetry and mirror reflections across a diagonal line.

**Solution:**
**Answer:** The graph of $y = g(x)$ is the **mirror image** (reflection) of the graph of $y = f(x)$ across the diagonal line $y = x$. If point $(a, b)$ lies on $y = f(x)$, then the reflected point $(b, a)$ lies on $y = g(x)$.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [inverse-functions, rectangle-method, integration]
- **Source:** area-bounded-by-inverse-functions

**Front:** State the fundamental rectangle integration formula for $\int_0^b g(x)\,dx$ when $f(0) = 0$, $f(a) = b$, and $g(x) = f^{-1}(x)$ is strictly increasing.

**Hint:** Think of the bounding rectangle formed by the origin and point $(a, b)$ partitioned into two areas.

**Solution:**
**Answer:** The integral is given by:
$$\int_0^b g(x)\,dx = ab - \int_0^a f(x)\,dx$$
This represents the area of the bounding rectangle $OEDF$ of dimensions $a \times b$ minus the area under $f(x)$ from $0$ to $a$.

---

## Card 3
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [inverse-functions, integration-by-parts, substitution]
- **Source:** step-by-step-derivation-via-substitution

**Front:** Outline the substitution and integration by parts steps to prove $\int_0^b g(x)\,dx = ab - \int_0^a f(x)\,dx$ starting with $x = f(u)$.

**Hint:** Set $x = f(u)$, so $dx = f'(u)\,du$, and apply integration by parts to $\int u f'(u)\,du$.

**Solution:**
**Answer:** 
1. Substitute $x = f(u)$, giving $g(x) = u$ and $dx = f'(u)\,du$ with limits $0$ to $a$.
2. Write the integral as $\int_0^a u f'(u)\,du$.
3. Apply integration by parts: $\big[u f(u)\big]_0^a - \int_0^a f(u)\,du$.
4. Evaluate boundary terms to get $ab - \int_0^a f(x)\,dx$.

---

## Card 4
- **Type:** application
- **Difficulty:** medium
- **Tags:** [inverse-functions, polynomials, definite-integrals]
- **Source:** example-1

**Front:** Let $f(x) = 6x^5 + 4x^3 + 2x$ and $g(x) = f^{-1}(x)$. What is the bounding rectangle area used to evaluate $\int_0^{12} g(x)\,dx$?

**Hint:** Find the $x$-value where $f(x) = 12$ and use dimensions $a \times b$.

**Solution:**
**Answer:** 
1. Check $f(1) = 6(1)^5 + 4(1)^3 + 2(1) = 12$, so $a = 1$ and $b = 12$.
2. The bounding rectangle $OEDF$ has width $a = 1$ and height $b = 12$.
3. Rectangle Area = $1 \times 12 = 12$ sq. units.

---

## Card 5
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [inverse-functions, limits, general-formula]
- **Source:** rectangle-table

**Front:** How does the formula for $\int_a^b g(x)\,dx$ modify when $f$ does not pass through the origin, but satisfies $f(a) = c$ and $f(b) = d$?

**Hint:** Consider the difference between two rectangles formed by the upper and lower limits.

**Solution:**
**Answer:** For general limits where $f(a) = c$ and $f(b) = d$, the integral of the inverse function is given by:
$$\int_c^d g(x)\,dx = bd - ac - \int_a^b f(x)\,dx$$
This is the area of the larger rectangle minus the smaller rectangle minus the area under $f(x)$.

---

## Card 6
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [inverse-functions, prerequisites, monotonicity]
- **Source:** example-1-step-1

**Front:** Why must you verify that $f'(x) > 0$ (monotonicity) before applying the rectangle formula for inverse function integrals?

**Hint:** What happens to the uniqueness of the inverse and the definition of a function if a curve is not strictly monotonic?

**Solution:**
**Answer:** 
1. A function must be strictly monotonic (one-to-one) to possess a unique inverse $f^{-1}(x)$ on its domain.
2. If $f(x)$ oscillates, multiple $x$-values map to the same $y$, making $f^{-1}(x)$ multi-valued and invalidating the simple rectangle area partition.

---

## Card 7
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [inverse-functions, visualization, assets]
- **Source:** inverse-reflection-graph
- **Asset:** assets/inverse-reflection-graph.webp

**Front:** According to the lesson notes, what visual feature is depicted in `assets/inverse-reflection-graph.webp`?

**Hint:** Look at the relationship between a function curve, its inverse curve, and the diagonal line.

**Solution:**
**Answer:** The diagram depicts a function $y = f(x)$ and its inverse $y = g(x)$ as mirror images across the diagonal line $y = x$, illustrating point symmetry $(a, b) \leftrightarrow (b, a)$.

---

## Card 8
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [parametric-curves, definition, coordinate-systems]
- **Source:** parametric-form-intuition

**Front:** What is a parametric curve representation in the Cartesian plane, and what role does the parameter $t$ play?

**Hint:** Think of $x$ and $y$ as separate functions of a third independent variable.

**Solution:**
**Answer:** A parametric curve expresses both coordinates as functions of a third variable $t$: $x = x(t)$ and $y = y(t)$. As $t$ varies over an interval, it traces out the locus of points $(x(t), y(t))$ on the plane.

---

## Card 9
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [parametric-curves, vertical-strips, area-formula]
- **Source:** parametric-area-formulas

**Front:** Write down the parametric area formula using vertical strips ($y\,dx$) for a curve given by $x = x(t)$ and $y = y(t)$ from $t = \alpha$ to $t = \beta$.

**Hint:** Substitute $dx = \frac{dx}{dt}\,dt$ into $\int y\,dx$ and adjust the integration limits to $t$.

**Solution:**
**Answer:** The area is given by:
$$A = \left|\int_{\alpha}^{\beta} y(t)\,\frac{dx}{dt}\,dt\right|$$
where $\alpha$ and $\beta$ are the parameter values corresponding to the boundary $x$-limits.

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [parametric-curves, ellipse, symmetry]
- **Source:** example-2

**Front:** For the parametric ellipse $x = 2\cos t$ and $y = 3\sin t$, what Cartesian equation is obtained by eliminating the parameter $t$?

**Hint:** Use the trigonometric identity $\cos^2 t + \sin^2 t = 1$.

**Solution:**
**Answer:** 
1. Express $\cos t = \frac{x}{2}$ and $\sin t = \frac{y}{3}$.
2. Square and add: $\left(\frac{x}{2}\right)^2 + \left(\frac{y}{3}\right)^2 = 1$.
3. Cartesian equation: $\frac{x^2}{4} + \frac{y^2}{9} = 1$.

---

## Card 11
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [parametric-curves, ellipse, total-area]
- **Source:** example-2-steps-3-4

**Front:** Show how four-quadrant symmetry evaluates the total area of the ellipse $\frac{x^2}{4} + \frac{y^2}{9} = 1$ from the first-quadrant integral $\int_0^2 \frac{3}{2}\sqrt{4 - x^2}\,dx$.

**Hint:** Evaluate $\int_0^2 \sqrt{4 - x^2}\,dx$ using the standard circle/ellipse sector formula.

**Solution:**
**Answer:** 
1. First quadrant integral equals $\frac{3}{2} \times \left(\frac{1}{4} \pi (2)^2\right) = \frac{3\pi}{2}$.
2. Due to symmetry across both axes, Total Area = $4 \times \left(\frac{3\pi}{2}\right) = 6\pi$ sq. units.

---

## Card 12
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [parametric-curves, Cartesian-vs-parametric, integration]
- **Source:** example-2-alternative-check

**Front:** Compare direct parametric integration versus Cartesian conversion when finding the area of $x = 2\cos t, y = 3\sin t$. Which steps differ in the setup?

**Hint:** Look at how limits and differentials are handled in $\int y \frac{dx}{dt}\,dt$ vs $\int y\,dx$.

**Solution:**
**Answer:** 
- **Cartesian:** Integrates $y(x) = \frac{3}{2}\sqrt{4 - x^2}$ with $x$-limits $0$ to $2$.
- **Parametric:** Integrates $(3\sin t)(-2\sin t)\,dt = -6\sin^2 t\,dt$ with $t$-limits $\frac{\pi}{2}$ to $0$. Both yield identical results ($6\pi$ total).

---

## Card 13
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [parametric-curves, limits, common-mistakes]
- **Source:** common-mistakes-trap-1

**Front:** What is the critical error when a student writes $\int_0^2 (3\sin t)(-2\sin t)\,dt$ for the parametric ellipse $x = 2\cos t, y = 3\sin t$?

**Hint:** Check whether $0$ and $2$ are $x$-limits or $t$-limits.

**Solution:**
**Answer:** The limits $0$ and $2$ are $x$-coordinates, not parameter $t$ values. Integrating with respect to $t$ requires $t$-limits: when $x = 2$, $t = 0$; when $x = 0$, $t = \frac{\pi}{2}$. Mixing $x$-limits with $dt$ is invalid.

---

## Card 14
- **Type:** application
- **Difficulty:** medium
- **Tags:** [parametric-curves, parabola, line-intersection]
- **Source:** example-3

**Front:** For the parametric curve $x = t^2, y = 2t$ bounded by the line $y = 3x$, what is the Cartesian equation and what are the intersection $x$-limits?

**Hint:** Substitute $t = \frac{y}{2}$ into $x = t^2$ and solve $(3x)^2 = 4x$.

**Solution:**
**Answer:** 
1. Cartesian equation: $y^2 = 4x$.
2. Substituting $y = 3x$ gives $9x^2 = 4x \implies 9x^2 - 4x = 0$.
3. Intersection limits: $x = 0$ and $x = \frac{4}{9}$.

---

## Card 15
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [parabola, line, standard-formula]
- **Source:** example-3-standard-formula

**Front:** State the standard formula for the area bounded between the parabola $y^2 = 4ax$ ($a > 0$) and the line $y = mx$ ($m \neq 0$).

**Hint:** It depends on $a$ and $m$ with a denominator containing $m^3$.

**Solution:**
**Answer:** The enclosed area is given by the standard formula:
$$A = \frac{8a^2}{3m^3}$$
For $y^2 = 4x$ ($a = 1$) and $y = 3x$ ($m = 3$), $A = \frac{8(1)^2}{3(27)} = \frac{8}{81}$ sq. units.

---

## Card 16
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [parametric-curves, ellipse, assets]
- **Source:** ellipse-axes
- **Asset:** assets/ellipse-axes.webp

**Front:** What geometric property of ellipses is highlighted by the visual diagram `assets/ellipse-axes.webp`?

**Hint:** Look at the horizontal and vertical semi-axes and origin symmetry.

**Solution:**
**Answer:** It highlights an ellipse centered at the origin with horizontal semi-axis $a$ and vertical semi-axis $b$, demonstrating axial symmetry across all four quadrants.

---

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [parametric-curves, differentials, common-mistakes]
- **Source:** common-mistakes-trap-2

**Front:** Why is omitting $\frac{dx}{dt}$ when evaluating a parametric area integral $\int y\,dt$ fatal to the calculation?

**Hint:** Dimensional and differential consistency in substitution.

**Solution:**
**Answer:** By the chain rule of integration, $dx = \frac{dx}{dt}\,dt$. Omitting $\frac{dx}{dt}$ treats $t$ as the spatial $x$-coordinate, violating differential scaling and yielding an entirely incorrect area value.

---

## Card 18
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [inverse-functions, quick-check, practice]
- **Source:** quick-check-question-1

**Front:** Let $f(x) = x^3 + x$ and $g(x) = f^{-1}(x)$. Evaluate $\int_0^{10} g(x)\,dx$ using the rectangle formula.

**Hint:** Find $a$ such that $f(a) = 10$, then compute $ab - \int_0^a f(x)\,dx$.

**Solution:**
**Answer:** 
1. Since $f(2) = 2^3 + 2 = 10$, $a = 2$ and $b = 10$. Rectangle area = $2 \times 10 = 20$.
2. $\int_0^2 (x^3 + x)\,dx = \left[\frac{x^4}{4} + \frac{x^2}{2}\right]_0^2 = 4 + 2 = 6$.
3. Integral = $20 - 6 = 14$ sq. units.

---

## Card 19
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [parametric-curves, quick-check, practice]
- **Source:** quick-check-question-2

**Front:** Find the total area bounded by the parametric ellipse $x = 3\cos t$ and $y = 4\sin t$ for $t \in [0, 2\pi]$.

**Hint:** Identify semi-axes $a = 3, b = 4$ and apply the standard ellipse area formula $\pi ab$.

**Solution:**
**Answer:** 
1. Cartesian equation: $\frac{x^2}{9} + \frac{y^2}{16} = 1$, with semi-axes $a = 3, b = 4$.
2. Total Area = $\pi a b = \pi (3)(4) = 12\pi$ sq. units.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [parametric-curves, parabola, quick-check]
- **Source:** quick-check-question-3

**Front:** Find the area bounded by the parametric curve $x = t^2, y = 2t$ and the line $y = 2x$.

**Hint:** Convert to $y^2 = 4x$ ($a = 1$) and $y = 2x$ ($m = 2$), find intersection limits, and integrate.

**Solution:**
**Answer:** 
1. Parabola $y^2 = 4x$ and line $y = 2x$ intersect at $4x^2 = 4x \implies x = 0, 1$.
2. $A = \int_0^1 (2\sqrt{x} - 2x)\,dx = \left[\frac{4}{3}x^{3/2} - x^2\right]_0^1 = \frac{4}{3} - 1 = \frac{1}{3}$ sq. units.
