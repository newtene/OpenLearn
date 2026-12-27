---
deckId: "jee-mathematics-area-under-curves-shifting-of-origin-in-area-deck-01"
lessonId: "jee-mathematics-area-under-curves-shifting-of-origin-in-area"
title: "Shifting of Origin for Area Simplification - Deck 1"
subject: "Mathematics"
chapter: "Area Under Curves"
description: "Core definitions, translation formulas, invariance proof, standard parabolic areas, and applications of shifting origin in area calculations."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [translation, origin, coordinate-geometry]
- **Source:** shifting-of-origin-in-area.md

**Front:** What is coordinate translation (shifting of origin) in two-dimensional analytical geometry, and how are old coordinates $(x, y)$ related to new coordinates $(X, Y)$ when the origin is moved to $(h, k)$ with axes kept parallel?

**Hint:** Think about moving the reference point without tilting or rotating the axes.

**Solution:**
**Answer:** Translation of axes is a rigid shift of the coordinate system from $(0, 0)$ to a new reference point $(h, k)$ without rotating the axes. The coordinate transformation equations are given by $x = X + h$ and $y = Y + k$ (equivalently, $X = x - h$ and $Y = y - k$).

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [area-invariance, translation, integral-calculus]
- **Source:** shifting-of-origin-in-area.md

**Front:** Why does the area enclosed between two curves remain completely invariant under a pure translation of coordinates $(X = x - h, Y = y - k)$?

**Hint:** Examine how infinitesimal differential areas $dx\,dy$ transform under linear shifts.

**Solution:**
**Answer:** Under translation, $dx = d(X + h) = dX$ and $dy = d(Y + k) = dY$, meaning infinitesimal area strips $dx\,dy$ preserve exact width and height. Furthermore, vertical distances between curves $f(x) - g(x)$ become $F(X) - G(X)$, leaving total enclosed area unchanged.

---

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [completing-the-square, conics, centre-identification]
- **Source:** shifting-of-origin-in-area.md

**Front:** How do you identify the shift parameters $(h, k)$ for a general second-degree equation like $x^2 + y^2 + 4x + 6y - 3 = 0$?

**Hint:** Group the $x$ and $y$ terms and complete the square for both variables.

**Solution:**
**Answer:** Group terms as $(x^2 + 4x) + (y^2 + 6y) = 3$. Completing the squares gives $(x + 2)^2 + (y + 3)^2 = 16$. Setting $x + 2 = 0$ and $y + 3 = 0$ yields the new origin $(h, k) = (-2, -3)$.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [parabola, standard-form, vertex]
- **Source:** shifting-of-origin-in-area.md

**Front:** What is the equation of a parabola whose vertex is shifted from the origin to $(h, k)$ and opens symmetrically along the vertical axis?

**Hint:** Replace $x$ with $X = x - h$ and $y$ with $Y = y - k$ in the standard vertical parabola equation.

**Solution:**
**Answer:** The standard vertical parabola equation is $X^2 = 4bY$, where $X = x - h$ and $Y = y - k$. In terms of original coordinates, it is written as $(x - h)^2 = 4b(y - k)$.

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [parabola, intersection, area-formula]
- **Source:** shifting-of-origin-in-area.md

**Front:** State the standard formula for the area enclosed between two perpendicular parabolas $Y^2 = 4aX$ and $X^2 = 4bY$ centred at the origin ($a > 0, b > 0$).

**Hint:** Solve for intersection points by substituting $Y = X^2/(4b)$ into $Y^2 = 4aX$ and integrate.

**Solution:**
**Answer:** The area enclosed between the perpendicular parabolas $Y^2 = 4aX$ and $X^2 = 4bY$ is given by $A = \frac{16ab}{3}$ square units.

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [circle, integration, standard-integral]
- **Source:** shifting-of-origin-in-area.md

**Front:** State the standard antiderivative formula for $\int \sqrt{a^2 - t^2}\, dt$ used when integrating circular arcs in a shifted coordinate system.

**Hint:** This formula combines an algebraic triangular term and an inverse trigonometric term.

**Solution:**
**Answer:** $\int \sqrt{a^2 - t^2}\, dt = \frac{t}{2}\sqrt{a^2 - t^2} + \frac{a^2}{2}\sin^{-1}\left(\frac{t}{a}\right) + C$, valid for $\lvert t \rvert \le a$ where $a > 0$.

---

## Card 7
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [intersection, parabolas, definite-integral]
- **Source:** shifting-of-origin-in-area.md

**Front:** Outline the derivation steps to find the intersection abscissa $X_0$ between the standard parabolas $Y^2 = 4aX$ and $X^2 = 4bY$.

**Hint:** Express $Y$ from the second equation and substitute into the first equation.

**Solution:**
**Answer:** 
1. From $X^2 = 4bY$, isolate $Y = \frac{X^2}{4b}$.
2. Substitute into $Y^2 = 4aX$ to get $\left(\frac{X^2}{4b}\right)^2 = 4aX$.
3. Simplify to $\frac{X^4}{16b^2} = 4aX \implies X(X^3 - 64ab^2) = 0$, giving non-zero upper limit $X_0 = 4a^{1/3}b^{2/3}$.

---

## Card 8
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [definite-integral, perpendicular-parabolas, area-derivation]
- **Source:** shifting-of-origin-in-area.md

**Front:** Complete the definite integration step for $A = \int_{0}^{X_0} \left(2\sqrt{a}\,X^{1/2} - \frac{X^2}{4b}\right) dX$ where $X_0 = 4a^{1/3}b^{2/3}$ to derive $A = \frac{16ab}{3}$.

**Hint:** Integrate term-by-term and substitute $X_0^{3/2} = 8a^{1/2}b$ and $X_0^3 = 64ab^2$.

**Solution:**
**Answer:**
1. Antiderivative: $\left[\frac{4\sqrt{a}}{3}X^{3/2} - \frac{X^3}{12b}\right]_0^{X_0}$.
2. Substitute $X_0^{3/2} = 8a^{1/2}b$: first term becomes $\frac{4\sqrt{a}}{3}(8a^{1/2}b) = \frac{32ab}{3}$.
3. Substitute $X_0^3 = 64ab^2$: second term becomes $\frac{64ab^2}{12b} = \frac{16ab}{3}$.
4. Subtract: $\frac{32ab}{3} - \frac{16ab}{3} = \frac{16ab}{3}$.

---

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [translated-parabolas, problem-solving, area]
- **Source:** shifting-of-origin-in-area.md

**Front:** Find the area enclosed between the shifted parabolas $y^2 = 4(x - 2)$ and $(x - 2)^2 = 16y$ using the shifting of origin technique.

**Hint:** Identify the common vertex $(2, 0)$ and apply parameters $a = 1, b = 4$ to the standard area formula.

**Solution:**
**Answer:**
1. Shift origin to $(2, 0)$ via $X = x - 2, Y = y$, yielding $Y^2 = 4X$ ($a = 1$) and $X^2 = 16Y$ ($b = 4$).
2. Apply standard area formula $A = \frac{16ab}{3}$.
3. Compute $A = \frac{16(1)(4)}{3} = \frac{64}{3}$ sq. units.

---

## Card 10
- **Type:** application
- **Difficulty:** hard
- **Tags:** [circle, parabola, common-area, split-integral]
- **Source:** shifting-of-origin-in-area.md

**Front:** For the common area between $X^2 + Y^2 = 16$ and $X^2 = 6Y$ in the shifted frame, why must the integral be split into two regions along the $Y$-axis ($0 \le Y \le 2$ and $2 \le Y \le 4$)?

**Hint:** Look at which curve forms the right boundary ($X$) for different intervals of $Y$.

**Solution:**
**Answer:** 
1. For $0 \le Y \le 2$, the right boundary is the parabola $X = \sqrt{6Y}$.
2. For $2 \le Y \le 4$, the right boundary switches to the circle $X = \sqrt{16 - Y^2}$.
3. Because the bounding function changes at the intersection $Y = 2$, the integral must be split at $Y = 2$.

---

## Card 11
- **Type:** application
- **Difficulty:** hard
- **Tags:** [ellipse, parabola, intersection, integration]
- **Source:** shifting-of-origin-in-area.md

**Front:** When finding the common area between $4Y^2 = 3X$ and $\frac{X^2}{4} + Y^2 = 1$, why is the intersection root $X = -4$ rejected?

**Hint:** Check the domain constraints imposed by the parabola equation $4Y^2 = 3X$.

**Solution:**
**Answer:** Since $4Y^2 \ge 0$ for any real $Y$, the parabola equation $4Y^2 = 3X$ requires $3X \ge 0$, which means $X$ must be non-negative ($X \ge 0$). Therefore, the root $X = -4$ is extraneous and rejected, leaving $X = 1$.

---

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [quick-check, parabolas, shifting-origin]
- **Source:** shifting-of-origin-in-area.md

**Front:** Find the area enclosed between $(y - 3)^2 = 8(x - 1)$ and $(x - 1)^2 = 8(y - 3)$.

**Hint:** Shift origin to $(1, 3)$ and identify parameters $a$ and $b$ for the standard formula.

**Solution:**
**Answer:**
1. Shift origin to $(1, 3)$ to get $Y^2 = 8X$ ($4a = 8 \implies a = 2$) and $X^2 = 8Y$ ($4b = 8 \implies b = 2$).
2. Apply $A = \frac{16ab}{3}$.
3. $A = \frac{16(2)(2)}{3} = \frac{64}{3}$ sq. units.

---

## Card 13
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [direct-integration, shifted-integration, efficiency]
- **Source:** shifting-of-origin-in-area.md

**Front:** Compare solving the area of $(x - 2)^2 = 16y$ and $y^2 = 4(x - 2)$ with direct substitution versus shifting the origin. Which is more efficient and why?

**Hint:** Consider how bulky expansion and square roots with linear terms are avoided.

**Solution:**
**Answer:** Direct substitution without shifting requires expanding terms and handling radical expressions with offsets like $\sqrt{x - 2}$, introducing complex algebra and error risks. Shifting the origin maps the equations to clean standard forms $X^2 = 16Y$ and $Y^2 = 4X$, making intersection points and integration trivial.

---

## Card 14
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [symmetry, horizontal-vs-vertical, integration-axis]
- **Source:** shifting-of-origin-in-area.md

**Front:** In Example 2 (circle $X^2 + Y^2 = 16$ and parabola $X^2 = 6Y$), why is integration performed with respect to $Y$ (horizontal strips) rather than $X$ (vertical strips)?

**Hint:** Check whether $X$ or $Y$ appears symmetrically and how many function definitions are needed for each choice.

**Solution:**
**Answer:** $X$ appears only as $X^2$ in both equations, making both curves symmetric about the $Y$-axis. Integrating horizontally with respect to $Y$ allows us to consider only the right half ($X \ge 0$) and split smoothly at $Y = 2$, whereas integrating along $X$ would require messy top/bottom square root functions for both circle and parabola arcs.

---

## Card 15
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [vertex-coordinates, sign-convention, common-mistake]
- **Source:** shifting-of-origin-in-area.md

**Front:** What is the most common sign error when students identify the new origin $(h, k)$ from an equation like $(x + 2)^2 + (y + 3)^2 = 16$?

**Hint:** Look at how the shift parameters are defined inside the squared binomials.

**Solution:**
**Answer:** **Wrong:** Setting $(h, k) = (2, 3)$ by ignoring the plus signs. 
**Right:** Set each binomial factor to zero: $x + 2 = 0 \implies x = -2$ and $y + 3 = 0 \implies y = -3$, giving the correct shifted origin $(-2, -3)$.

---

## Card 16
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [symmetry-multiplier, integration, area-omission]
- **Source:** shifting-of-origin-in-area.md

**Front:** Why do students frequently miscalculate the final area when utilizing symmetry (e.g., integrating only for $X \ge 0$ or $Y \ge 0$)?

**Hint:** What algebraic operation on the evaluated integral is forgotten when computing full symmetric regions?

**Solution:**
**Answer:** **Wrong:** Integrating only the positive half-plane and reporting that single value as the total area.
**Right:** When symmetry about a coordinate axis is used to restrict the integration domain to one side ($X \ge 0$ or $Y \ge 0$), the resulting integral computes only half the region and **must be multiplied by $2$** to obtain the total area.

---

## Card 17
- **Asset:** assets/axis-translation.webp
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [translation, axes, diagram-analysis]
- **Source:** shifting-of-origin-in-area.md

**Front:** According to the diagram `assets/axis-translation.webp`, what geometric property is preserved when moving the coordinate frame from origin $O(0,0)$ to the new origin $O'(h,k)$?

**Hint:** Inspect the relative orientation and scale of the shifted coordinate axes in the figure.

**Solution:**
**Answer:** The diagram illustrates that the new axes remain strictly parallel to the original $x$- and $y$-axes with no rotation or scaling, preserving all linear lengths, angles, and enclosed areas.

---

## Card 18
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [quiz-derivative, invariance, concept-check]
- **Source:** shifting-of-origin-in-area.quiz.json

**Front:** When the origin is shifted from $(0, 0)$ to $(h, k)$ without rotating axes, how does the area enclosed between two intersecting curves change?

**Hint:** Recall the infinitesimal area element transformation $dx\,dy = dX\,dY$.

**Solution:**
**Answer:** **Answer: A** (It remains invariant / unchanged). The transformation is a pure translation, so differential area elements and relative vertical distances between curves are completely unaffected.

---

## Card 19
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-derivative, intersection, shifted-frame]
- **Source:** shifting-of-origin-in-area.quiz.json

**Front:** In the shifted frame $(1, 1)$ for $4(y^2 - 2y) = 3x - 7$ and $(x^2 - 2x) + 4(y^2 - 2y) = -1$, what are the transformed equations and their intersection points in $(X, Y)$ coordinates?

**Hint:** Substitute $X = x - 1$ and $Y = y - 1$, then solve $4Y^2 = 3X$ and $\frac{X^2}{4} + Y^2 = 1$.

**Solution:**
**Answer:** **Answer: A** ($\left(1, \pm\frac{\sqrt{3}}{2}\right)$). The transformed equations are $4Y^2 = 3X$ and $\frac{X^2}{4} + Y^2 = 1$; substituting $Y^2 = \frac{3}{4}X$ yields $X = 1$ and $Y = \pm\frac{\sqrt{3}}{2}$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [quiz-derivative, final-evaluation, common-area]
- **Source:** shifting-of-origin-in-area.quiz.json

**Front:** What is the exact evaluated area common to the circle $x^2 + y^2 + 4x + 6y - 3 = 0$ and the parabola $x^2 + 4x = 6y + 14$?

**Hint:** Shift origin to $(-2, -3)$, split the integral along $Y$ at $Y = 2$, and apply symmetry.

**Solution:**
**Answer:** **Answer: C** ($\frac{4\sqrt{3}}{3} + \frac{16\pi}{3}$ sq. units). Evaluating $2\left[\int_0^2 \sqrt{6Y}\,dY + \int_2^4 \sqrt{16 - Y^2}\,dY\right]$ gives $2\left(\frac{8\sqrt{3}}{3} + \frac{8\pi}{3} - 2\sqrt{3}\right) = \frac{4\sqrt{3}}{3} + \frac{16\pi}{3}$.
