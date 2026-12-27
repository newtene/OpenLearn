---
deckId: "jee-mathematics-area-under-curves-area-under-single-curve-and-axes-deck-01"
lessonId: "jee-mathematics-area-under-curves-area-under-single-curve-and-axes"
title: "Area Under Curves and Coordinate Axes - Deck 1"
subject: "Mathematics"
chapter: "Area Under Curves"
description: "Comprehensive flashcards covering vertical strips, positive curves above x-axis, definite integration setup, and worked examples."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [area-under-curves, definite-integrals, geometry]
- **Source:** lesson-intro

**Front:** What is the fundamental geometric concept behind using a definite integral to find the area under a curve?
**Hint:** Think about approximating a curved region by summing infinitely many simple geometric shapes with vanishingly small widths.
**Solution:**
**Answer:**
1. Slicing the region into infinitely many thin rectangular strips parallel to one of the coordinate axes.
2. Approximating the area of each tiny strip as height $\times$ width (e.g., $y \, dx$).
3. Taking the limit as the width approaches zero, which yields the definite integral $\int_a^b y \, dx$.

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [area-under-curves, x-axis, positive-curve]
- **Source:** case-a

**Front:** State the exact definite integral formula for finding the area bounded by a continuous curve $y = f(x)$, the $x$-axis, and the ordinates $x = a$ and $x = b$ ($b > a$), given that $f(x) \ge 0$ everywhere on $[a, b]$.
**Hint:** The curve lies entirely on or above the $x$-axis, so strip heights are non-negative.
**Solution:**
**Answer:**
1. Let $y = f(x) \ge 0$ for all $x \in [a, b]$.
2. A vertical strip at position $x$ has area $dA = y \, dx$.
3. Summing these strips from $x = a$ to $x = b$ gives $A = \int_{a}^{b} y \, dx = \int_{a}^{b} f(x) \, dx$.

## Card 3
- **Type:** application
- **Difficulty:** easy
- **Tags:** [area-under-curves, trigonometry, definite-integrals]
- **Source:** example-1

**Front:** Set up the definite integral to compute the area bounded by $y = \sec^2 x$, the $x$-axis, and the vertical lines $x = \frac{\pi}{6}$ and $x = \frac{\pi}{3}$.
**Hint:** Verify that $\sec^2 x$ is positive on this interval, then apply the standard vertical strip integral formula.
**Solution:**
**Answer:**
1. Check sign: On $\left[\frac{\pi}{6}, \frac{\pi}{3}\right]$, $\cos x > 0 \implies \sec^2 x > 0$, so no sign changes occur.
2. Set up integral: $A = \int_{\pi/6}^{\pi/3} \sec^2 x \, dx$.
3. Evaluate antiderivative: $[\tan x]_{\pi/6}^{\pi/3} = \sqrt{3} - \frac{1}{\sqrt{3}} = \frac{2}{\sqrt{3}}$ sq. units.

## Card 4
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [area-under-curves, infinitesimal-strips, calculus]
- **Source:** case-a-derivation

**Front:** Derive the expression for the infinitesimal area $dA$ of a vertical strip of thickness $dx$ under a continuous curve $y = f(x)$.
**Hint:** Treat the curved top of the thin strip as a straight line segment when $dx \to 0$.
**Solution:**
**Answer:**
1. Consider a strip located at coordinate $x$ with infinitesimal width $dx$.
2. The height of the curve at this point is $y = f(x)$.
3. As $dx \to 0$, the top edge of the strip becomes flat, forming a rectangle of height $y$ and width $dx$, giving $dA = y \, dx$.

## Card 5
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [area-under-curves, signed-area, absolute-value]
- **Source:** case-b

**Front:** Contrast the geometric area bounded below the $x$-axis with the raw value of the definite integral $\int_{a}^{b} f(x) \, dx$ when $f(x) \le 0$ on $[a, b]$.
**Hint:** Definite integrals respect sign, but physical areas must always be non-negative quantities.
**Solution:**
**Answer:**
1. When $f(x) \le 0$ on $[a, b]$, every strip height $y$ is negative, making the definite integral $\int_a^b f(x) \, dx$ negative.
2. Raw definite integration yields *signed* area, whereas geometric area must be positive.
3. Therefore, the geometric area requires an absolute value or negative sign: $A = \left| \int_{a}^{b} y \, dx \right| = -\int_{a}^{b} f(x) \, dx$.

## Card 6
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [area-under-curves, x-intercepts, common-mistakes]
- **Source:** trap-1

**Front:** Explain why integrating $\int_a^b f(x) \, dx$ directly across an interval where $f(x)$ changes sign gives incorrect geometric area.
**Hint:** Positive regions and negative regions cancel each other out in the definite integral sum.
**Solution:**
**Answer:**
1. The definite integral calculates net signed area, subtracting portions below the $x$-axis from portions above.
2. This cancellation leads to an underestimate of the true total physical surface area.
3. The interval must be split at all $x$-intercepts and absolute values taken for each separate piece.

## Card 7
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [area-under-curves, flowchart, algorithm]
- **Source:** introduction-flowchart

**Asset:** content/jee/mathematics/definite-integration/assets/integral-region.webp
**Front:** Explain the geometric role of the bounding ordinates $x = a$ and $x = b$ in the definite integral formula for area under a curve.
**Hint:** They define the left and right walls of the slicing interval.
**Solution:**
**Answer:**
1. The vertical lines $x = a$ and $x = b$ act as boundary limits that truncate the region horizontally.
2. They specify the exact lower and upper limits of integration in $\int_a^b y \, dx$.
3. Without these ordinates, the integral would represent an indefinite antiderivative family rather than a bounded finite area.

## Card 8
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [area-under-curves, multiple-choice, review]
- **Source:** quiz-q1-variant

**Front:** If a continuous function $f(x)$ is negative across the entire interval $[2, 5]$, which expression gives the correct area bounded by $y = f(x)$ and the $x$-axis between $x = 2$ and $x = 5$?
**Hint:** Remember that geometric area cannot be negative.
**Solution:**
**Answer:**
1. Since $f(x) \le 0$ on $[2, 5]$, the integral $\int_2^5 f(x) \, dx$ evaluates to a negative number.
2. To convert this signed result into a valid geometric area, take the absolute value.
3. Correct expression: $\left| \int_{2}^{5} f(x) \, dx \right|$ or $-\int_{2}^{5} f(x) \, dx$.

## Card 9
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [area-under-curves, y-axis, horizontal-strips]
- **Source:** section-2-intro

**Front:** When is it advantageous to use horizontal strips of thickness $dy$ along the $y$-axis instead of vertical strips along the $x$-axis?
**Hint:** Look at how the curve's equation is structured or how the region is bounded horizontally.
**Solution:**
**Answer:**
1. When the curve is more naturally expressed as an explicit function of $y$, i.e., $x = g(y)$.
2. When the region is bounded by the $y$-axis and two horizontal lines (ordinates) $y = c$ and $y = d$.
3. This avoids having to invert complex functions into multiple branches of $y = f(x)$.

## Card 10
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [area-under-curves, y-axis, horizontal-strips]
- **Source:** section-2-formula

**Front:** State the formula for the area of a region bounded by a curve $x = g(y)$, the $y$-axis, and the horizontal lines $y = c$ and $y = d$ ($d > c$).
**Hint:** The strip width is $dy$ and its length is the horizontal distance from the $y$-axis.
**Solution:**
**Answer:**
1. A horizontal strip at height $y$ has thickness $dy$ and length $|x| = |g(y)|$.
2. The infinitesimal area is $dA = |g(y)| \, dy$.
3. Integrating from $y = c$ to $y = d$ yields $A = \int_{c}^{d} |g(y)| \, dy$.

## Card 11
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [area-under-curves, Riemann-sums, limit-definition]
- **Source:** riemann-sum-derivation

**Front:** Outline how the Riemann sum limit leads to the definite integral formula for area under a curve $y = f(x)$ on $[a, b]$.
**Hint:** Divide $[a, b]$ into $n$ subintervals of width $\Delta x$, form rectangular approximations, and take the limit as $n \to \infty$.
**Solution:**
**Answer:**
1. Divide interval $[a, b]$ into $n$ subintervals of width $\Delta x_i$.
2. Construct inscribed rectangles of height $f(x_i^*)$ and width $\Delta x_i$, giving total approximate area $\sum_{i=1}^n f(x_i^*) \Delta x_i$.
3. Taking the limit as max $\Delta x_i \to 0$ and $n \to \infty$ converts the Riemann sum into the definite integral $\int_a^b f(x) \, dx$.

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [area-under-curves, parabolas, intercepts]
- **Source:** example-2

**Front:** Outline the first two steps to find the area bounded by the parabola $y = 4 + 3x - x^2$ and the $x$-axis.
**Hint:** Find where the parabola intersects the axes and determine whether it opens upward or downward.
**Solution:**
**Answer:**
1. Find $x$-intercepts by setting $y = 0 \implies x^2 - 3x - 4 = 0 \implies (x-4)(x+1) = 0 \implies x = -1, 4$.
2. Determine orientation: The coefficient of $x^2$ is $-1 < 0$, so the parabola opens downward and lies entirely above the $x$-axis on $[-1, 4]$.

## Card 13
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [area-under-curves, vertical-vs-horizontal, strip-choice]
- **Source:** strip-comparison

**Front:** Compare the role of $dx$ versus $dy$ in area integration regarding the orientation of the approximating rectangular strips.
**Hint:** Consider whether the strip is standing vertically or lying horizontally.
**Solution:**
**Answer:**
1. $dx$ corresponds to vertical strips of height $y = f(x)$ and infinitesimal width $dx$, integrated along the $x$-axis.
2. $dy$ corresponds to horizontal strips of length $x = g(y)$ and infinitesimal height $dy$, integrated along the $y$-axis.
3. The choice depends on which axis provides simpler limits and single-valued functional expressions.

## Card 14
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [area-under-curves, coordinate-axes, boundary-traps]
- **Source:** example-2-trap

**Front:** When a problem asks for the area bounded by a curve and *both* coordinate axes, why must you be careful with curves that span both sides of the $y$-axis (like $y = 4 + 3x - x^2$ with roots at $x = -1$ and $x = 4$)?
**Hint:** The $y$-axis splits the region under the parabola into two separate sections on either side of $x = 0$.
**Solution:**
**Answer:**
1. The $y$-axis ($x = 0$) acts as an internal vertical boundary dividing the region into $[-1, 0]$ and $[0, 4]$.
2. Integrating blindly from the left root $(-1)$ to the right root $(4)$ computes the *entire* arch under the $x$-axis, ignoring the $y$-axis constraint.
3. You must evaluate the specific region bounded by the $y$-axis as requested (often choosing the larger or specified sub-region).

## Card 15
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [area-under-curves, net-signed-area, geometric-area]
- **Source:** signed-vs-geometric

**Front:** What is the fundamental distinction between "net signed area" given by a raw definite integral and "total geometric area"?
**Hint:** Areas above and below the axis have opposite signs in integration.
**Solution:**
**Answer:**
1. Net signed area counts areas above the $x$-axis as positive and areas below the $x$-axis as negative, allowing cancellation.
2. Total geometric area treats all physical surface regions as strictly positive quantities.
3. To obtain geometric area when a curve crosses the axis, one must integrate absolute values or split at roots.

## Card 16
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [area-under-curves, piecewise-functions, modulus]
- **Source:** modulus-integration-formula

**Front:** State the general integration strategy for finding the area bounded by a piecewise or modulus function $y = |f(x)|$ between $x = a$ and $x = b$.
**Hint:** Locate the corner points or zeros where the inner expression changes sign.
**Solution:**
**Answer:**
1. Find all points $c_1, c_2, \dots$ in $(a, b)$ where $f(x) = 0$ or the definition of the function changes.
2. Split the interval $[a, b]$ into subintervals $[a, c_1]$, $[c_1, c_2]$, etc.
3. Remove the absolute value on each subinterval according to the sign of $f(x)$, and sum the integrals: $A = \sum \left| \int_{s_i}^{s_{i+1}} f(x) \, dx \right|$.

## Card 17
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [area-under-curves, practice, evaluation]
- **Source:** quick-check-1-variant

**Front:** Evaluate the area bounded by $y = 3x^2$, the $x$-axis, and the lines $x = 0$ and $x = 2$.
**Hint:** Integrate $3x^2$ directly from $0$ to $2$ since $3x^2 \ge 0$.
**Solution:**
**Answer:**
1. Set up integral: $A = \int_{0}^{2} 3x^2 \, dx$.
2. Find antiderivative: $[x^3]_0^2$.
3. Evaluate limits: $2^3 - 0^3 = 8$ sq. units.

## Card 18
- **Type:** application
- **Difficulty:** hard
- **Tags:** [area-under-curves, curve-crossing, absolute-values]
- **Source:** case-c-application

**Front:** A continuous curve crosses the $x$-axis at $x = 2$ within the interval $[0, 5]$. If $\int_0^2 f(x) \, dx = -5$ and $\int_2^5 f(x) \, dx = 12$, what is the total geometric area?
**Hint:** Do not add the integrals directly; account for the sign inversion below the axis.
**Solution:**
**Answer:**
1. Because the curve crosses the axis at $x = 2$, the region is split into two parts: below the axis on $[0, 2]$ and above on $[2, 5]$.
2. Area of first part = $|-5| = 5$.
3. Area of second part = $|12| = 12$. Total Area = $5 + 12 = 17$ sq. units.

## Card 19
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [area-under-curves, limits-of-integration, order]
- **Source:** integral-limits-trap

**Front:** What happens to the sign of a definite integral $\int_a^b f(x) \, dx$ if you inadvertently swap the lower and upper limits to $\int_b^a f(x) \, dx$, and how does this affect area calculations?
**Hint:** Reversing limits multiplies the integral by $-1$.
**Solution:**
**Answer:**
1. By the reversal property of definite integrals, $\int_b^a f(x) \, dx = -\int_a^b f(x) \, dx$.
2. If computing an area where $f(x) \ge 0$, swapping limits would yield a negative result.
3. Always place the smaller limit at the bottom and larger limit at the top, or ensure absolute values/signs are correctly maintained.

## Card 20
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [area-under-curves, summary, checklist]
- **Source:** lesson-summary

**Front:** What are the three essential preliminary steps before evaluating any definite integral for finding the area under a curve and coordinate axes?
**Hint:** Think about sketching, finding intercepts, and choosing strip orientation.
**Solution:**
**Answer:**
1. Sketch a rough graph of the curve to visualize the region and identify boundaries.
2. Find all intersection points with the coordinate axes ($x$-intercepts and $y$-intercepts).
3. Determine whether the region requires splitting due to axis crossings or changing curve definitions.
