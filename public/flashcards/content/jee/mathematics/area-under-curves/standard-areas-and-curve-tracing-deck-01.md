---
deckId: "jee-mathematics-area-under-curves-standard-areas-and-curve-tracing-deck-01"
lessonId: "jee-mathematics-area-under-curves-standard-areas-and-curve-tracing"
title: "Standard Areas and Curve Tracing Deck 1"
subject: "Mathematics"
chapter: "Area Under Curves"
description: "Standard areas between intersecting parabolas, curve tracing symmetries, loop areas, and asymptotic regions."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [curve-tracing, symmetry, basics]
- **Source:** public/openlearn/content/jee/mathematics/area-under-curves/standard-areas-and-curve-tracing.md

**Front:**
What is the geometric significance of curve tracing before setting up a definite integral for area under curves in JEE problems?

**Hint:**
Think about what happens if you try to integrate blindly across unknown asymptotes, multiple loops, or incorrect upper/lower bounds.

**Solution:**
**Answer:** Curve tracing acts as a roadmap that identifies symmetry, axis intercepts, vertical asymptotes, and domains, allowing you to correctly establish integration limits and reduce full-region integrals to single-quadrant calculations multiplied by symmetry factors.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [standard-areas, parabolas, formula]
- **Source:** public/openlearn/content/jee/mathematics/area-under-curves/standard-areas-and-curve-tracing.md

**Front:**
What is the standard area $A$ enclosed between the two perpendicular parabolas $y^2 = 4ax$ and $x^2 = 4by$ where $a > 0$ and $b > 0$?

**Hint:**
The intersection point in the first quadrant is found by substituting $y$ from the first equation into the second equation.

**Solution:**
**Answer:** 
$$
A = \frac{16ab}{3}\text{ sq. units}
$$

---

## Card 3
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [standard-areas, intersection, derivation]
- **Source:** public/openlearn/content/jee/mathematics/area-under-curves/standard-areas-and-curve-tracing.md

**Front:**
In the derivation of the area between $y^2 = 4ax$ and $x^2 = 4by$, what is the non-zero $x$-coordinate of their intersection point in the first quadrant?

**Hint:**
Substitute $y = 2\sqrt{a}\,x^{1/2}$ into $x^2 = 4by$ and solve $x^4 = 64a b^2 x$.

**Solution:**
**Answer:** 
$$
x = 4a^{1/3}b^{2/3}
$$

---

## Card 4
- **Type:** application
- **Difficulty:** easy
- **Tags:** [standard-areas, computation, easy]
- **Source:** public/openlearn/content/jee/mathematics/area-under-curves/standard-areas-and-curve-tracing.md

**Front:**
Find the area bounded by the parabolas $y^2 = \frac{1}{4}x$ and $x^2 = 4y$.

**Hint:**
Match the equations to $y^2 = 4ax$ and $x^2 = 4by$ to find $a$ and $b$, then apply $\frac{16ab}{3}$.

**Solution:**
**Answer:** 
1. Identify parameters: $4a = \frac{1}{4} \implies a = \frac{1}{16}$, and $4b = 4 \implies b = 1$.
2. Compute area: $A = \frac{16(1/16)(1)}{3} = \frac{1}{3}$ sq. units.

---

## Card 5
- **Type:** application
- **Difficulty:** medium
- **Tags:** [standard-areas, origin-shift, application]
- **Source:** public/openlearn/content/jee/mathematics/area-under-curves/standard-areas-and-curve-tracing.md

**Front:**
Find the area enclosed between the shifted parabolas $y^2 = 4(x - 2)$ and $(x - 2)^2 = 16y$.

**Hint:**
Use the substitution $X = x - 2$ and $Y = y$ to shift the origin before identifying $a$ and $b$.

**Solution:**
**Answer:** 
1. Substituting $X = x - 2$ gives $Y^2 = 4X$ ($a = 1$) and $X^2 = 16Y$ ($b = 4$).
2. Area is invariant under origin shift: $A = \frac{16(1)(4)}{3} = \frac{64}{3}$ sq. units.

---

## Card 6
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [curve-tracing, symmetry, x-axis]
- **Source:** public/openlearn/content/jee/mathematics/area-under-curves/standard-areas-and-curve-tracing.md

**Front:**
What condition on an algebraic equation $F(x, y) = 0$ guarantees that the curve is symmetrical about the $x$-axis?

**Hint:**
Reflecting a point across the $x$-axis replaces $y$ with $-y$.

**Solution:**
**Answer:** All powers of $y$ in the equation $F(x, y) = 0$ must be even (i.e., replacing $y$ with $-y$ leaves the equation completely unaltered).

---

## Card 7
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [curve-tracing, symmetry, y-axis]
- **Source:** public/openlearn/content/jee/mathematics/area-under-curves/standard-areas-and-curve-tracing.md

**Front:**
What condition on an equation $F(x, y) = 0$ ensures symmetry about the $y$-axis, and what is the shortcut for finding its total area?

**Hint:**
Reflecting across the $y$-axis replaces $x$ with $-x$.

**Solution:**
**Answer:** All powers of $x$ must be even ($F(-x, y) = F(x, y)$). The shortcut is to compute the area to the right of the $y$-axis and multiply by $2$.

---

## Card 8
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [curve-tracing, symmetry, line-y-equals-x]
- **Source:** public/openlearn/content/jee/mathematics/area-under-curves/standard-areas-and-curve-tracing.md

**Front:**
If an equation $F(x, y) = 0$ remains unchanged when $x$ and $y$ are interchanged, what symmetry does the curve possess?

**Hint:**
Swapping coordinates $(x, y) \to (y, x)$ is a reflection across the line $y = x$.

**Solution:**
**Answer:** The curve is symmetrical about the line $y = x$, and the total area can be computed by finding the area on one side of $y = x$ and multiplying by $2$.

---

## Card 9
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [curve-tracing, symmetry, opposite-quadrants]
- **Source:** public/openlearn/content/jee/mathematics/area-under-curves/standard-areas-and-curve-tracing.md

**Front:**
What symmetry is indicated when an equation $F(x, y) = 0$ is unaltered upon replacing both $x$ by $-x$ and $y$ by $-y$?

**Hint:**
Consider which quadrants share the same signs when both coordinates are negated simultaneously.

**Solution:**
**Answer:** Symmetry in opposite quadrants (e.g., Quadrant I and Quadrant III), allowing the area to be computed as $2 \times (\text{Area in one quadrant})$.

---

## Card 10
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [curve-tracing, tangents, calculus]
- **Source:** public/openlearn/content/jee/mathematics/area-under-curves/standard-areas-and-curve-tracing.md

**Front:**
How do you locate horizontal tangents when tracing a curve for area calculations?

**Hint:**
A horizontal tangent means the tangent line is parallel to the $x$-axis. What is the derivative $\frac{dy}{dx}$ there?

**Solution:**
**Answer:** Compute $\frac{dy}{dx}$ and solve $\frac{dy}{dx} = 0$ to find the points where the curve has horizontal tangents, marking its local extrema (maximum and minimum heights).

---

## Card 11
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [loops, curve-tracing, lemniscate]
- **Source:** public/openlearn/content/jee/mathematics/area-under-curves/standard-areas-and-curve-tracing.md

**Front:**
What is the area of **one loop** and the **total area** of the curve $a^2 y^2 = x^2 (a^2 - x^2)$ ($a > 0$)?

**Hint:**
The curve has two symmetric loops on $[-a, 0]$ and $[0, a]$. Integrate $2y\,dx$ from $0$ to $a$ for one loop.

**Solution:**
**Answer:** 
- Area of one loop = $\frac{2a^2}{3}$ sq. units.
- Total area (two loops) = $\frac{4a^2}{3}$ sq. units.

---

## Card 12
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [loops, integration, derivation]
- **Source:** public/openlearn/content/jee/mathematics/area-under-curves/standard-areas-and-curve-tracing.md

**Front:**
To evaluate the area of one loop of $a^2 y^2 = x^2 (a^2 - x^2)$, the integral evaluated is $2 \int_0^a \frac{x}{a}\sqrt{a^2 - x^2}\,dx$. What substitution evaluates this integral cleanly?

**Hint:**
Let $u$ equal the expression inside the square root.

**Solution:**
**Answer:** Let $u = a^2 - x^2$, so $du = -2x\,dx$. The integral transforms into $-\frac{1}{a} \int u^{1/2}\,du$, yielding $-\frac{2}{3a}(a^2 - x^2)^{3/2}$ evaluated from $0$ to $a$.

---

## Card 13
- **Type:** application
- **Difficulty:** hard
- **Tags:** [asymptotes, area, curve-tracing]
- **Source:** public/openlearn/content/jee/mathematics/area-under-curves/standard-areas-and-curve-tracing.md

**Front:**
What is the total area included between the curve $x^2 y^2 = a^2 (y^2 - x^2)$ ($a > 0$) and its vertical asymptotes?

**Hint:**
Find the vertical asymptotes by solving for $y^2 = \frac{a^2 x^2}{a^2 - x^2}$, then evaluate $4 \int_0^a \frac{ax}{\sqrt{a^2 - x^2}}\,dx$.

**Solution:**
**Answer:** 
1. Asymptotes are $x = a$ and $x = -a$ where denominator vanishes.
2. Total area across all four quadrants is $4 \int_0^a \frac{ax}{\sqrt{a^2 - x^2}}\,dx = 4a[-\sqrt{a^2 - x^2}]_0^a = 4a^2$ sq. units.

---

## Card 14
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [comparison, loops, asymptotes]
- **Source:** public/openlearn/content/jee/mathematics/area-under-curves/standard-areas-and-curve-tracing.md

**Front:**
Compare the domain of $x$ for the closed loop curve $a^2 y^2 = x^2 (a^2 - x^2)$ versus the asymptotic curve $x^2 y^2 = a^2 (y^2 - x^2)$.

**Hint:**
Look at how $y^2$ is expressed in terms of $x$ for both equations.

**Solution:**
**Answer:** 
- For $a^2 y^2 = x^2(a^2 - x^2)$, $y^2 = \frac{x^2(a^2 - x^2)}{a^2}$, so $x \in [-a, a]$ (closed bounded domain).
- For $x^2 y^2 = a^2(y^2 - x^2)$, $y^2 = \frac{a^2 x^2}{a^2 - x^2}$, so $x \in (-a, a)$ with open boundaries at $x = \pm a$ (vertical asymptotes).

---

## Card 15
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [traps, common-mistakes, loops]
- **Source:** public/openlearn/content/jee/mathematics/area-under-curves/standard-areas-and-curve-tracing.md

**Front:**
What is a common trap when calculating the area of the curve $a^2 y^2 = x^2 (a^2 - x^2)$ after integrating between $0$ and $a$?

**Hint:**
Does $\int_0^a y\,dx$ give the whole loop or just a portion of it?

**Solution:**
**Answer:** Forgetting that $\int_0^a y\,dx$ only computes the first-quadrant area. You must multiply by $2$ to get the area of **one complete loop** ($x \in [0, a]$), and by $4$ (or $2 \times 2$) if computing the total area of both symmetric loops.

---

## Card 16
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [traps, standard-areas, parameters]
- **Source:** public/openlearn/content/jee/mathematics/area-under-curves/standard-areas-and-curve-tracing.md

**Front:**
Why is it incorrect to directly substitute the coefficient of $x$ in $y^2 = \frac{1}{4}x$ as $a = \frac{1}{4}$ when applying $\frac{16ab}{3}$?

**Hint:**
Recall the standard parabola equation form $y^2 = 4ax$.

**Solution:**
**Answer:** The standard form is $y^2 = 4ax$, so you must equate $4a = \frac{1}{4}$, which yields $a = \frac{1}{16}$, not $\frac{1}{4}$. Confusing the coefficient with $a$ leads to a factor-of-4 error.

---

## Card 17
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [diagram, symmetry, asset]
- **Asset:** assets/lemniscate-two-loops.webp
- **Source:** public/openlearn/content/jee/mathematics/area-under-curves/standard-areas-and-curve-tracing.md

**Front:**
Referring to the curve tracing diagram of the Lemniscate of Gerono (or similar symmetric loops), how does the presence of even powers of both $x$ and $y$ simplify area integration?

**Hint:**
Check how many quadrants the curve occupies when both $x$ and $y$ are squared.

**Solution:**
**Answer:** Even powers of both variables mean the figure is identical in all four quadrants, allowing you to compute the area of just one quadrant (or one loop) and multiply by the total number of symmetric parts.

---

## Card 18
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [diagram, standard-areas, asset]
- **Asset:** assets/area-between-two-curves.webp
- **Source:** public/openlearn/content/jee/mathematics/area-under-curves/standard-areas-and-curve-tracing.md

**Front:**
In the diagram of the area between two intersecting curves, what does the integrand $\left(y_{\text{upper}} - y_{\text{lower}}\circ\right)$ geometrically represent at any slice $x$?

**Hint:**
Think of vertical strip slicing between the two intersecting graphs.

**Solution:**
**Answer:** It represents the vertical height (length) of the infinitesimal strip enclosed between the upper curve and the lower curve at coordinate $x$.

---

## Card 19
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz, practice, standard-areas]
- **Source:** public/openlearn/content/jee/mathematics/area-under-curves/standard-areas-and-curve-tracing.quiz.json

**Front:**
[Quiz Practice] If two perpendicular parabolas are given by $y^2 = 8x$ and $x^2 = 12y$, what is the exact area of the lens-shaped region enclosed between them?

**Hint:**
Determine $a$ and $b$ from $4a = 8$ and $4b = 12$, then use $A = \frac{16ab}{3}$.

**Solution:**
**Answer:** 
1. Parameters: $a = 2$, $b = 3$.
2. Area $A = \frac{16(2)(3)}{3} = 32$ sq. units.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [quiz, practice, curve-tracing]
- **Source:** public/openlearn/content/jee/mathematics/area-under-curves/standard-areas-and-curve-tracing.quiz.json

**Front:**
[Quiz Practice] What is the total area enclosed by the curve $4y^2 = x^2(4 - x^2)$?

**Hint:**
Compare with $a^2 y^2 = x^2(a^2 - x^2)$ where $a^2 = 4 \implies a = 2$, and recall that the total area of both loops is $\frac{4a^2}{3}$.

**Solution:**
**Answer:** 
1. Here $a = 2$.
2. Total area for both symmetric loops is $\frac{4(2^2)}{3} = \frac{16}{3}$ sq. units.
