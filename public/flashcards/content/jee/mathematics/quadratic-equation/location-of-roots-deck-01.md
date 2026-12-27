---
deckId: "jee-mathematics-quadratic-equation-location-of-roots-deck-01"
lessonId: "jee-mathematics-quadratic-equation-location-of-roots"
title: "Location of Roots in Intervals Deck 1"
subject: "Mathematics"
chapter: "Quadratic Equation"
description: "Comprehensive flashcard deck covering basic principles, Case 1 (both roots greater than x0), Case 2 (both roots less than x0), Case 3 (number between roots), Case 4 (both roots in interval), Case 5 (exactly one root in interval), common traps, and worked examples."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [location-of-roots, parabola, fundamentals]
- **Source:** location-of-roots.md

**Front:** What is the primary purpose of studying "location of roots" in quadratic equations instead of solving for the roots directly?

**Hint:** Think about what happens when parameters are inside coefficients and how radical expressions complicate inequalities.

**Solution:**
**Answer:** Location of roots allows us to determine the position of roots relative to given real numbers (or intervals) without explicitly computing the roots via the quadratic formula, avoiding messy radical inequalities and complex algebraic expansions by translating conditions into geometric properties of the parabola $y = ax^2 + bx + c$.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [location-of-roots, case-1, greater-than-x0]
- **Source:** location-of-roots.md

**Front:** For an upward-opening parabola $f(x) = ax^2 + bx + c$ ($a > 0$), what are the three necessary and sufficient conditions for both roots to be strictly greater than a real number $x_0$?

**Hint:** Consider the existence of real roots, the sign of the function at $x_0$, and the position of the axis of symmetry relative to $x_0$.

**Solution:**
**Answer:** The three conditions are:
1. $D = b^2 - 4ac \ge 0$ (real roots exist)
2. $f(x_0) > 0$ (parabola is above $x$-axis at $x_0$)
3. $-\frac{b}{2a} > x_0$ (vertex lies to the right of $x_0$)

---

## Card 3
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [location-of-roots, vertex-condition, logic]
- **Source:** location-of-roots.md

**Front:** Why is the vertex condition $-\frac{b}{2a} > x_0$ strictly necessary alongside $D \ge 0$ and $f(x_0) > 0$ when ensuring both roots exceed $x_0$ for $a > 0$?

**Hint:** Imagine a parabola that satisfies $D \ge 0$ and $f(x_0 > 0)$ but has its vertex to the left of $x_0$. Where would the roots be?

**Solution:**
**Answer:** Without $-\frac{b}{2a} > x_0$, a parabola could satisfy $D \ge 0$ and $f(x_0) > 0$ while having both its roots situated entirely to the *left* of $x_0$. The vertex condition ensures the axis of symmetry is shifted to the right of $x_0$, trapping both roots on the right side.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [location-of-roots, case-2, less-than-x0]
- **Source:** location-of-roots.md

**Front:** For $f(x) = ax^2 + bx + c$ with $a > 0$, what are the conditions for both roots to be strictly less than $x_0$?

**Hint:** It is the mirror image of Case 1 ($\alpha, \beta > x_0$). Only one inequality direction changes.

**Solution:**
**Answer:** The conditions are:
1. $D = b^2 - 4ac \ge 0$
2. $f(x_0) > 0$
3. $-\frac{b}{2a} < x_0$ (vertex lies to the left of $x_0$)

---

## Card 5
- **Type:** application
- **Difficulty:** medium
- **Tags:** [location-of-roots, positive-roots, example]
- **Source:** location-of-roots.md

**Front:** Find all real values of $m$ for which both roots of $x^2 - (m - 3)x + m = 0$ are positive.

**Hint:** "Both roots positive" means both roots are greater than $x_0 = 0$. Apply Case 1 with $a = 1$.

**Solution:**
**Answer:** 
1. $D \ge 0 \implies (m - 1)(m - 9) \ge 0 \implies m \in (-\infty, 1] \cup [9, \infty)$.
2. $f(0) > 0 \implies m > 0$.
3. $-\frac{b}{2a} > 0 \implies \frac{m - 3}{2} > 0 \implies m > 3$.
Intersecting these gives $m \in [9, \infty)$.

---

## Card 6
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [location-of-roots, case-3, between-roots]
- **Source:** location-of-roots.md

**Front:** For $f(x) = ax^2 + bx + c$ with $a > 0$, what is the single necessary and sufficient condition for a real number $x_0$ to lie strictly between the two roots ($\alpha < x_0 < \beta$)?

**Hint:** Think about the graph of an upward-opening parabola dipping below the $x$-axis at $x_0$.

**Solution:**
**Answer:** The sole condition is $f(x_0) < 0$. (The continuity of the polynomial and $a > 0$ automatically guarantee $D > 0$ and $\alpha < x_0 < \beta$ without needing separate discriminant or vertex checks.)

---

## Card 7
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [location-of-roots, case-3, rationale]
- **Source:** location-of-roots.md

**Front:** Why does $f(x_0) < 0$ alone suffice when $a > 0$ to guarantee that $x_0$ lies strictly between two distinct real roots?

**Hint:** Consider limits at infinity and the Intermediate Value Theorem for continuous functions.

**Solution:**
**Answer:** Since $a > 0$, $f(x) \to +\infty$ as $x \to \pm\infty$. If $f(x_0) < 0$, the curve must start above the $x$-axis on the left, cross downwards below zero at $x_0$, and rise back above zero on the right. This forces two distinct $x$-intercepts (one on each side of $x_0$), ensuring $D > 0$ and $\alpha < x_0 < \beta$.

---

## Card 8
- **Type:** application
- **Difficulty:** easy
- **Tags:** [location-of-roots, opposite-signs, example]
- **Source:** location-of-roots.md

**Front:** Find all real values of $m$ for which one root of $x^2 - (m - 3)x + m = 0$ is positive and the other is negative.

**Hint:** "One root positive and one root negative" means $0$ lies strictly between the roots ($\alpha < 0 < \beta$).

**Solution:**
**Answer:** Apply Case 3 with $x_0 = 0$:
$$f(0) < 0 \implies m < 0$$
Thus, $m \in (-\infty, 0)$.

---

## Card 9
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [location-of-roots, negative-leading-coefficient, trap]
- **Source:** location-of-roots.md

**Front:** What critical mistake occurs if you blindly apply the rule $f(x_0) < 0$ for a number between the roots when the leading coefficient $a$ is negative ($a < 0$)?

**Hint:** Sketch a downward-opening parabola where $f(x_0) < 0$. Where are the roots relative to $x_0$?

**Solution:**
**Answer:** When $a < 0$, the parabola opens downwards. If $f(x_0) < 0$, $x_0$ actually lies *outside* the roots (either to the left of $\alpha$ or right of $\beta$). For $a < 0$, the correct condition for $x_0$ to lie between the roots is $f(x_0) > 0$ (or use $a \cdot f(x_0) < 0$).

---

## Card 10
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [location-of-roots, case-4, interval-roots]
- **Source:** location-of-roots.md

**Front:** For $f(x) = ax^2 + bx + c$ ($a > 0$), what are the four necessary and sufficient conditions for both roots to lie strictly inside the open interval $(x_1, x_2)$?

**Hint:** Think of the parabola staying above zero at both endpoints $x_1, x_2$, having a positive discriminant, and placing the vertex between $x_1$ and $x_2$.

**Solution:**
**Answer:** The four conditions are:
1. $D > 0$ (or $D \ge 0$ if equal roots are permitted)
2. $f(x_1) > 0$
3. $f(x_2) > 0$
4. $x_1 < -\frac{b}{2a} < x_2$

---

## Card 11
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [location-of-roots, two-point-interval, comparison]
- **Source:** location-of-roots.md

**Front:** Compare the conditions for $x_1 < \alpha < x_2 < \beta$ (one root in $(x_1, x_2)$ and one outside) versus both roots inside $(x_1, x_2)$ ($x_1 < \alpha < \beta < x_2$).

**Hint:** Look at whether the endpoints $x_1, x_2$ are inside or outside the valley of the parabola.

**Solution:**
**Answer:** 
- **Both roots inside $(x_1, x_2)$:** Requires $D > 0$, $f(x_1) > 0$, $f(x_2) > 0$, and $x_1 < -\frac{b}{2a} < x_2$ (parabola is above the axis at endpoints, vertex inside).
- **One root in $(x_1, x_2)$ (Case 5):** Requires $f(x_1) \cdot f(x_2) < 0$ (one endpoint inside the valley and one outside, plus boundary checks).

---

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [location-of-roots, interval-between, example]
- **Source:** location-of-roots.md

**Front:** Find the values of $k$ for which one root of $x^2 - (k + 1)x + k^2 + k - 8 = 0$ exceeds $2$ and the other is less than $2$.

**Hint:** This means $x_0 = 2$ lies strictly between the roots. Use Case 3.

**Solution:**
**Answer:** 
With $a = 1 > 0$ and $x_0 = 2$, we need $f(2) < 0$:
$$4 - 2(k + 1) + k^2 + k - 8 < 0 \implies k^2 - k - 6 < 0$$
$$(k - 3)(k + 2) < 0 \implies k \in (-2, 3)$$

---

## Card 13
- **Type:** application
- **Difficulty:** hard
- **Tags:** [location-of-roots, two-endpoints, example]
- **Source:** location-of-roots.md

**Front:** If $\alpha, \beta$ are the roots of $x^2 - 2p(x - 4) - 15 = 0$ such that $\alpha < 1$ and $\beta > 2$, find the range of $p$.

**Hint:** Rewrite $f(x) = x^2 - 2px + (8p - 15)$. Here $\alpha < 1 < 2 < \beta$. What must be the signs of $f(1)$ and $f(2)$?

**Solution:**
**Answer:** 
Since $1$ and $2$ both lie strictly between the roots ($\alpha < 1 < 2 < \beta$), both $f(1) < 0$ and $f(2) < 0$:
1. $f(1) = 1 + 6p - 15 < 0 \implies p < \frac{7}{3}$.
2. $f(2) = 4 + 4p - 15 < 0 \implies p < \frac{11}{4}$.
Intersecting these gives $p \in \left(-\infty, \frac{7}{3}\right)$.

---

## Card 14
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [location-of-roots, case-5, exact-one-root]
- **Source:** location-of-roots.md

**Front:** What is the primary condition for **exactly one** root of $f(x) = ax^2 + bx + c = 0$ to lie in the open interval $(x_1, x_2)$, and what crucial edge-case check must always accompany it?

**Hint:** One endpoint must give a negative $f$-value and the other positive. What about when $f(x_1) = 0$ or $f(x_2) = 0$?

**Solution:**
**Answer:** 
Primary condition: $f(x_1) \cdot f(x_2) < 0$.
Crucial edge-case check: Test parameter values where $f(x_1) = 0$ or $f(x_2) = 0$ separately in the original quadratic equation to determine if the second root falls inside $(x_1, x_2)$.

---

## Card 15
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [location-of-roots, endpoint-trap, trap]
- **Source:** location-of-roots.md

**Front:** In examining Case 5 (exactly one root in $(x_1, x_2)$), why can relying solely on $f(x_1) \cdot f(x_2) < 0$ lead to missing valid parameter values or including invalid ones?

**Hint:** Consider what happens when one root lands exactly on $x_1$ or $x_2$.

**Solution:**
**Answer:** If $f(x_1) = 0$, one root is exactly $\alpha = x_1$. If the second root $\beta$ lies inside $(x_1, x_2)$, then *exactly one root* is in $(x_1, x_2)$, but $f(x_1) \cdot f(x_2) = 0$ (not strictly $< 0$), so $f(x_1) \cdot f(x_2) < 0$ would miss this value unless boundary values are tested explicitly.

---

## Card 16
- **Type:** application
- **Difficulty:** hard
- **Tags:** [location-of-roots, exactly-one-root, example]
- **Source:** location-of-roots.md

**Front:** Find all real values of $a$ for which exactly one root of $x^2 - (a + 1)x + 2a = 0$ lies in the open interval $(0, 3)$.

**Hint:** Use $f(0)f(3) < 0$ and then test $a = 0$ and $a = 3$ (or $6$) in the original equation.

**Solution:**
**Answer:** 
1. $f(0)f(3) < 0 \implies 2a(6 - a) < 0 \implies a \in (-\infty, 0) \cup (6, \infty)$.
2. Test $a = 0$: equation is $x^2 - x = 0 \implies x = 0, 1$. Since $1 \in (0, 3)$, $a = 0$ is included.
3. Test $a = 6$: equation is $x^2 - 7x + 12 = 0 \implies x = 3, 4$. Neither is in $(0, 3)$, so $a = 6$ is excluded.
Result: $a \in (-\infty, 0] \cup (6, \infty)$.

---

## Card 17
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [location-of-roots, terminology, summary]
- **Source:** location-of-roots.md

**Front:** What are the five standard cases categorized under "location of roots" in quadratic equations?

**Hint:** Think of positions relative to a single number $x_0$ (3 cases) and relative to an interval $(x_1, x_2)$ (2 cases).

**Solution:**
**Answer:** 
1. Both roots greater than $x_0$ ($\alpha, \beta > x_0$).
2. Both roots less than $x_0$ ($\alpha, \beta < x_0$).
3. A number $x_0$ lies between the roots ($\alpha < x_0 < \beta$).
4. Both roots lie inside the interval $(x_1, x_2)$.
5. Exactly one root lies in the interval $(x_1, x_2)$.

---

## Card 18
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [location-of-roots, geometry, visualization]
- **Source:** location-of-roots.md

**Front:** Visually, what does the inequality $f(x_0) > 0$ together with $-\frac{b}{2a} > x_0$ guarantee about an upward-opening parabola ($a > 0$) with $D \ge 0$?

**Hint:** Picture a U-shaped curve intersecting the $x$-axis twice, where the lowest point is to the right of $x_0$ and the height at $x_0$ is positive.

**Solution:**
**Answer:** It guarantees that the entire curve at $x = x_0$ and to the left of $x_0$ remains strictly above the $x$-axis, and since the vertex (turning point) lies to the right of $x_0$, both $x$-intercepts (roots) must lie entirely to the right of $x_0$.

---

## Card 19
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [location-of-roots, discriminant-omission, trap]
- **Source:** location-of-roots.md

**Front:** Why must you always include the discriminant condition $D \ge 0$ (or $D > 0$) when finding parameters for Case 1 ($\alpha, \beta > x_0$) or Case 4 (roots inside interval)?

**Hint:** What happens if the parabola floats entirely above the $x$-axis?

**Solution:**
**Answer:** If $D < 0$, the quadratic equation has no real roots at all. Checking only $f(x_0) > 0$ and vertex conditions could inadvertently admit parameter ranges where the parabola never intersects the $x$-axis, resulting in a false solution set.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [location-of-roots, practice, mock-mcq]
- **Source:** location-of-roots.md

**Front:** For $f(x) = x^2 - 6x + k = 0$, what is the range of $k$ for which both roots are strictly greater than $1$?

**Hint:** Apply Case 1 with $a = 1, x_0 = 1$: check $D \ge 0$, $f(1) > 0$, and $-\frac{b}{2a} > 1$.

**Solution:**
**Answer:** 
1. $D \ge 0 \implies 36 - 4k \ge 0 \implies k \le 9$.
2. $f(1) > 0 \implies 1 - 6 + k > 0 \implies k > 5$.
3. $-\frac{b}{2a} = 3 > 1$ (always true).
Intersecting these gives $k \in (5, 9]$.
