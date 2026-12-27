---
deckId: "jee-mathematics-area-under-curves-symmetric-area-and-between-two-curves-deck-01"
lessonId: "jee-mathematics-area-under-curves-symmetric-area-and-between-two-curves"
title: "Symmetric Area and Area Between Two Curves - Deck 1"
subject: "Mathematics"
chapter: "Area Under Curves"
description: "Core definitions, algebraic symmetry tests, four-quadrant theorems, and basic enclosed area calculations."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [symmetric-area, definition, basic]
- **Source:** public/openlearn/content/jee/mathematics/area-under-curves/symmetric-area-and-between-two-curves.md

**Front:**
What is the core conceptual advantage of recognizing curve symmetry before evaluating a definite integral for area in JEE problems?

**Hint:**
Think about how symmetry relates the coordinate quadrants and reduces the domain of integration.

**Solution:**
**Answer:** Recognizing symmetry allows us to integrate over a simpler positive quadrant (such as $x \ge 0, y \ge 0$) and multiply the result by a symmetry factor (like $2$ or $4$), eliminating sign errors and reducing calculation labor.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [symmetric-area, formula, x-axis-symmetry]
- **Source:** public/openlearn/content/jee/mathematics/area-under-curves/symmetric-area-and-between-two-curves.md

**Front:**
What is the algebraic test on a curve equation $F(x, y) = 0$ for symmetry about the $x$-axis?

**Hint:**
If a point $(x, y)$ is on the graph, what other point must also satisfy the equation for $x$-axis symmetry?

**Solution:**
**Answer:** Replacing $y$ with $-y$ must leave the equation unchanged. This means all powers of $y$ in $F(x, y) = 0$ must be even.

---

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [symmetric-area, formula, y-axis-symmetry]
- **Source:** public/openlearn/content/jee/mathematics/area-under-curves/symmetric-area-and-between-two-curves.md

**Front:**
What is the algebraic test on a curve equation $F(x, y) = 0$ for symmetry about the $y$-axis?

**Hint:**
Consider replacing $x$ with its negative counterpart.

**Solution:**
**Answer:** Replacing $x$ with $-x$ must leave the equation unchanged, indicating that all powers of $x$ in $F(x, y) = 0$ are even.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [symmetric-area, formula, four-quadrant]
- **Source:** public/openlearn/content/jee/mathematics/area-under-curves/symmetric-area-and-between-two-curves.md

**Front:**
If a closed curve equation contains only even powers of both $x$ and $y$, what is the relation between total area and the first-quadrant area $A_{\text{I}}$?

**Hint:**
Count how many symmetrical quadrants make up the total closed region.

**Solution:**
**Answer:** $\text{Total Area} = 4 \times A_{\text{I}}$, because the curve possesses four-quadrant symmetry across both coordinate axes.

---

## Card 5
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [symmetric-area, derivation, ellipse]
- **Source:** public/openlearn/content/jee/mathematics/area-under-curves/symmetric-area-and-between-two-curves.md

- **Asset:** assets/ellipse-four-quadrant-symmetry.webp

**Front:**
Outline the derivation of the total area bounded by the standard ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ using four-quadrant symmetry.

**Hint:**
Express $y$ in terms of $x$ for the first quadrant and integrate from $0$ to $a$.

**Solution:**
**Answer:** 
1. In the first quadrant, $y = \frac{b}{a}\sqrt{a^2 - x^2}$.
2. The first-quadrant area is $A_{\text{I}} = \int_0^a \frac{b}{a}\sqrt{a^2 - x^2}\,dx = \frac{b}{a}\left[\frac{x}{2}\sqrt{a^2 - x^2} + \frac{a^2}{2}\sin^{-1}\left(\frac{x}{a}\right)\right]_0^a = \frac{\pi ab}{4}$.
3. Multiplying by $4$ gives $\text{Total Area} = 4 \times \frac{\pi ab}{4} = \pi ab$.

---

## Card 6
- **Type:** application
- **Difficulty:** easy
- **Tags:** [symmetric-area, application, ellipse-calculation]
- **Source:** public/openlearn/content/jee/mathematics/area-under-curves/symmetric-area-and-between-two-curves.md

**Front:**
Calculate the total area bounded by the ellipse $\frac{x^2}{9} + \frac{y^2}{4} = 1$.

**Hint:**
Use the standard ellipse area formula $\pi ab$ with $a = 3$ and $b = 2$.

**Solution:**
**Answer:** 
Using $a = 3$ and $b = 2$, $\text{Total Area} = \pi(3)(2) = 6\pi$ sq. units.

---

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [symmetric-area, formula, parametric-form]
- **Source:** public/openlearn/content/jee/mathematics/area-under-curves/symmetric-area-and-between-two-curves.md

**Front:**
How do you find the Cartesian equation and symmetric area for a curve given in parametric form $x = a\cos t$, $y = b\sin t$?

**Hint:**
Square and add $\frac{x}{a}$ and $\frac{y}{b}$ to eliminate $t$.

**Solution:**
**Answer:** 
1. Eliminate $t$ using $\cos^2 t + \sin^2 t = 1$ to get $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$.
2. The curve is an ellipse symmetric in all four quadrants, yielding $\text{Total Area} = \pi ab$.

---

## Card 8
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [symmetric-area, definition, multi-loop]
- **Source:** public/openlearn/content/jee/mathematics/area-under-curves/symmetric-area-and-between-two-curves.md

- **Asset:** assets/lemniscate-two-loops.webp

**Front:**
What determines the number of loops and integration domain for symmetric algebraic curves like $a^2 y^2 = x^2(a^2 - x^2)$?

**Hint:**
Solve for $y^2 \ge 0$ and find real roots where $y = 0$.

**Solution:**
**Answer:** 
1. Setting $y^2 = \frac{x^2(a^2 - x^2)}{a^2} \ge 0$ restricts real $y$ to $x \in [-a, a]$.
2. The roots $x = 0, \pm a$ define two symmetric loops on $[-a, 0]$ and $[0, a]$.

---

## Card 9
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [symmetric-area, derivation, loop-area]
- **Source:** public/openlearn/content/jee/mathematics/area-under-curves/symmetric-area-and-between-two-curves.md

**Front:**
Derive the whole area of both loops of the curve $a^2 y^2 = x^2(a^2 - x^2)$ for $a > 0$.

**Hint:**
Find the area of one loop on $[0, a]$ using substitution $u = a^2 - x^2$, then multiply by $2$.

**Solution:**
**Answer:** 
1. One loop area $= 2 \int_0^a \frac{x}{a}\sqrt{a^2 - x^2}\,dx$.
2. Substitute $u = a^2 - x^2$ to get $\frac{1}{a} \int_0^{a^2} u^{1/2}\,du = \frac{2}{3}a^2$.
3. Total area for both loops $= 2 \times \frac{2}{3}a^2 = \frac{4}{3}a^2$.

---

## Card 10
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [between-curves, comparison, vertical-vs-horizontal]
- **Source:** public/openlearn/content/jee/mathematics/area-under-curves/symmetric-area-and-between-two-curves.md

- **Asset:** assets/area-between-curves.webp

**Front:**
When should you choose a vertical strip ($dx$) versus a horizontal strip ($dy$) when finding the area between two curves?

**Hint:**
Look at whether the upper/lower boundaries or left/right boundaries remain continuous and single-valued.

**Solution:**
**Answer:** 
- Use a vertical strip ($dx$) when the region is bounded cleanly above by $y = f(x)$ and below by $y = g(x)$.
- Use a horizontal strip ($dy$) when the region is bounded on the right by $x = f(y)$ and on the left by $x = g(y)$, avoiding multiple branches.

---

## Card 11
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [between-curves, formula, vertical-strip]
- **Source:** public/openlearn/content/jee/mathematics/area-under-curves/symmetric-area-and-between-two-curves.md

**Front:**
State the standard integral formula for the area between two curves $y = f(x)$ and $y = g(x)$ from $x_1$ to $x_2$, assuming $f(x) \ge g(x)$.

**Hint:**
Integrate the height of a thin vertical rectangular strip.

**Solution:**
**Answer:** 
$A = \int_{x_1}^{x_2} [f(x) - g(x)]\,dx$, where $x_1$ and $x_2$ are the intersection abscissas of the two curves.

---

## Card 12
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [between-curves, formula, horizontal-strip]
- **Source:** public/openlearn/content/jee/mathematics/area-under-curves/symmetric-area-and-between-two-curves.md

**Front:**
State the standard integral formula for the area between two curves $x = f(y)$ (right boundary) and $x = g(y)$ (left boundary) from $y_1$ to $y_2$.

**Hint:**
Integrate the width of a thin horizontal rectangular strip.

**Solution:**
**Answer:** 
$A = \int_{y_1}^{y_2} [f(y) - g(y)]\,dy$, where $y_1$ and $y_2$ are the intersection ordinates.

---

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [between-curves, application, intersecting-parabolas]
- **Source:** public/openlearn/content/jee/mathematics/area-under-curves/symmetric-area-and-between-two-curves.md

**Front:**
Find the area enclosed between the parabolas $y = x^2$ and $y = 2 - x^2$.

**Hint:**
Equate the two equations to find intersection limits $x = \pm 1$, then integrate $(2 - 2x^2)$.

**Solution:**
**Answer:** 
1. Intersection: $x^2 = 2 - x^2 \implies x = \pm 1$.
2. By $y$-axis symmetry: $A = 2 \int_0^1 (2 - 2x^2)\,dx = 4 \left[x - \frac{x^3}{3}\right]_0^1 = \frac{8}{3}$ sq. units.

---

## Card 14
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [between-curves, derivation, standard-parabolas]
- **Source:** public/openlearn/content/jee/mathematics/area-under-curves/symmetric-area-and-between-two-curves.md

**Front:**
Derive the standard JEE result for the area enclosed between $y^2 = 4ax$ and $x^2 = 4by$ ($a > 0, b > 0$).

**Hint:**
Solve simultaneously for the upper intersection limit $x = 4a^{1/3}b^{2/3}$ and integrate upper minus lower curve.

**Solution:**
**Answer:** 
1. Intersection abscissa: $x_2 = 4a^{1/3}b^{2/3}$.
2. Integral: $A = \int_0^{x_2} \left(2\sqrt{ax} - \frac{x^2}{4b}\right)\,dx$.
3. Evaluating gives $\frac{32ab}{3} - \frac{16ab}{3} = \frac{16ab}{3}$ sq. units.

---

## Card 15
- **Type:** application
- **Difficulty:** medium
- **Tags:** [between-curves, application, standard-formula-check]
- **Source:** public/openlearn/content/jee/mathematics/area-under-curves/symmetric-area-and-between-two-curves.md

**Front:**
Calculate the area enclosed between $y^2 = 4x$ and $x^2 = 4y$.

**Hint:**
Use the standard formula $\frac{16ab}{3}$ with $a = 1$ and $b = 1$.

**Solution:**
**Answer:** 
Substituting $a = 1$ and $b = 1$ into $A = \frac{16ab}{3}$ yields $\frac{16}{3}$ sq. units.

---

## Card 16
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [between-curves, trap, crossing-curves]
- **Source:** public/openlearn/content/jee/mathematics/area-under-curves/symmetric-area-and-between-two-curves.md

**Front:**
Why is evaluating $\int_a^b [f(x) - g(x)]\,dx$ directly incorrect if $f(x)$ and $g(x)$ cross at an interior point $x = c \in (a, b)$?

**Hint:**
Consider how signed integrals behave when regions lie above vs. below the relative upper/lower curve ordering.

**Solution:**
**Answer:** 
When curves cross at $x = c$, the difference $f(x) - g(x)$ changes sign, causing the integrals on $[a, c]$ and $[c, b]$ to partially cancel out algebraically rather than accumulating positive area. We must use $\int_a^b |f(x) - g(x)|\,dx$.

---

## Card 17
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [symmetric-area, trap, false-symmetry]
- **Source:** public/openlearn/content/jee/mathematics/area-under-curves/symmetric-area-and-between-two-curves.md

- **Asset:** assets/area-between-curves.webp

**Front:**
What is the primary danger of applying a four-quadrant multiplier ($4 \times A_{\text{I}}$) to a curve like $y = 2 - x^2$?

**Hint:**
Check whether the equation has even powers in both $x$ and $y$.

**Solution:**
**Answer:** 
$y = 2 - x^2$ is linear in $y$ (power 1), so it is not symmetric about the $x$-axis. Multiplying the first-quadrant area by $4$ is wrong because the curve only possesses $y$-axis symmetry (multiply by $2$ instead).

---

## Card 18
- **Type:** diagram
- **Difficulty:** hard
- **Tags:** [between-curves, diagram, shifted-origin]
- **Source:** public/openlearn/content/jee/mathematics/area-under-curves/symmetric-area-and-between-two-curves.md

**Front:**
How does shifting the origin simplify finding the intersection and area common to a displaced circle and parabola, such as $(x+2)^2 + (y+3)^2 = 16$ and $(x+2)^2 = 6(y+3)$?

**Hint:**
Think about substitution of variables like $X = x+2$ and $Y = y+3$.

**Solution:**
**Answer:** 
Substituting $X = x+2$ and $Y = y+3$ transforms the shifted equations into standard centered forms $X^2 + Y^2 = 16$ and $X^2 = 6Y$, eliminating linear offset terms and making intersection and symmetry calculations straightforward.

---

## Card 19
- **Type:** application
- **Difficulty:** hard
- **Tags:** [between-curves, application, minimization]
- **Source:** public/openlearn/content/jee/mathematics/area-under-curves/symmetric-area-and-between-two-curves.md

**Front:**
For the region bounded by $y = x^2 + 2x - 3$ and $y = kx + 1$, what is the expression for the enclosed area in terms of $k$, and what value of $k$ minimizes it?

**Hint:**
Use roots $x_1, x_2$ of $x^2 + (2-k)x - 4 = 0$ to express $A = \frac{[(k-2)^2 + 16]^{3/2}}{6}$.

**Solution:**
**Answer:** 
1. Area formula: $A = \frac{[(k-2)^2 + 16]^{3/2}}{6}$.
2. The area is minimized when the squared term vanishes, giving $k = 2$ and $A_{\min} = \frac{32}{3}$ sq. units.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [between-curves, quiz, practice-mcq]
- **Source:** public/openlearn/content/jee/mathematics/area-under-curves/symmetric-area-and-between-two-curves.md

**Front:**
Find the area enclosed between the lines $y = x$, $y = 0$, and the curve $y = \sqrt{a^2 - x^2}$ in the first quadrant.

**Hint:**
Sketch the quarter circle of radius $a$ and the line $y = x$ ($45^\circ$ line).

**Solution:**
**Answer:** 
1. The line $y = x$ and circle $x^2 + y^2 = a^2$ intersect at $x = \frac{a}{\sqrt{2}}$.
2. The area under the circle from $0$ to $\frac{a}{\sqrt{2}}$ plus the triangle area from $\frac{a}{\sqrt{2}}$ to $a$, or simply noting that the line $y = x$ bisects the first-quadrant quarter circle, gives $\frac{1}{2} \times \left(\frac{1}{4}\pi a^2\right) = \frac{\pi a^2}{8}$ sq. units.
