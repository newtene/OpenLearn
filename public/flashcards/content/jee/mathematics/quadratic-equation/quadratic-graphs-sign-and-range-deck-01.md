---
deckId: "jee-mathematics-quadratic-equation-quadratic-graphs-sign-and-range-deck-01"
lessonId: "jee-mathematics-quadratic-equation-quadratic-graphs-sign-and-range"
title: "Graphs, Sign, Extremum, and Range of Quadratic Expressions - Deck 1"
subject: "Mathematics"
chapter: "Quadratic Equation"
description: "Master parabola shapes, vertex coordinates, axis of symmetry, discriminant sign cases, always-positive/negative quadratics, restricted domain ranges, and rational quadratic ranges."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [quadratic-equations, graphs, parabola, vertex]
- **Source:** lesson-notes

**Front:** What is the geometric shape of the graph of a quadratic expression $f(x) = ax^2 + bx + c$ ($a \neq 0$), and what determines its concavity?

**Hint:** Think about U-shaped or inverted U-shaped curves and the sign of the leading coefficient $a$.

**Solution:**
**Answer:** The graph is a parabola. If $a > 0$, the parabola opens concave upwards (U-shape), and if $a < 0$, it opens concave downwards (inverted U-shape).

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [quadratic-equations, vertex-form, formula]
- **Source:** lesson-notes

**Front:** State the vertex form of a quadratic expression $y = ax^2 + bx + c$ ($a \neq 0$) obtained by completing the square.

**Hint:** Isolate $x$ inside a squared binomial and group the remaining constant in terms of the discriminant $D = b^2 - 4ac$.

**Solution:**
**Answer:** The vertex form is $\left(y + \frac{D}{4a}\right) = a\left(x + \frac{b}{2a}\right)^2$, where $D = b^2 - 4ac$.

---

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [quadratic-equations, vertex, axis-of-symmetry]
- **Source:** lesson-notes

**Front:** What are the coordinates of the vertex and the equation of the axis of symmetry for the parabola $y = ax^2 + bx + c$ ($a \neq 0$)?

**Hint:** Use the vertex form where the squared binomial term vanishes.

**Solution:**
**Answer:** The vertex is $\left(-\frac{b}{2a}, -\frac{D}{4a}\right)$ and the axis of symmetry is the vertical line $x = -\frac{b}{2a}$.

---

## Card 4
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [quadratic-equations, intercepts, graph]
- **Source:** lesson-notes

**Front:** How do you find the $y$-intercept and $x$-intercepts of the graph of $y = ax^2 + bx + c$?

**Hint:** Set $x = 0$ for the $y$-intercept and $y = 0$ for the $x$-intercepts.

**Solution:**
**Answer:** The $y$-intercept is $(0, c)$ obtained by setting $x = 0$. The $x$-intercepts are given by the real roots of $ax^2 + bx + c = 0$ obtained by setting $y = 0$.

---

## Card 5
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [quadratic-equations, completing-the-square, derivation]
- **Source:** lesson-notes

**Front:** Outline the steps of completing the square to derive the vertex form $\left(y + \frac{D}{4a}\right) = a\left(x + \frac{b}{2a}\right)^2$ from $y = ax^2 + bx + c$.

**Hint:** Factor out $a$ from the first two terms, add and subtract $\frac{b^2}{4a^2}$, then group and simplify.

**Solution:**
**Answer:** Factor out $a$ to get $y = a\left(x^2 + \frac{b}{a}x\right) + c$. Add and subtract $\frac{b^2}{4a^2}$ inside to form $y = a\left(x + \frac{b}{2a}\right)^2 + c - \frac{b^2}{4a}$, which simplifies to $y = a\left(x + \frac{b}{2a}\right)^2 - \frac{D}{4a}$.

---

## Card 6
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [quadratic-equations, sign-analysis, discriminant]
- **Source:** lesson-notes

**Front:** Explain why the sign of $f(x) = ax^2 + bx + c$ for all real $x$ depends entirely on $a$ when the discriminant $D < 0$.

**Hint:** Consider the vertex form and the fact that squared terms are non-negative.

**Solution:**
**Answer:** When $D < 0$, $-\frac{D}{4a} > 0$ if $a > 0$ (or $< 0$ if $a < 0$). Since $a\left(x + \frac{b}{2a}\right)^2 \ge 0$, the entire expression $f(x)$ keeps the same sign as $a$ for all real $x$ because the curve never intersects the $x$-axis.

---

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [quadratic-equations, always-positive, always-negative]
- **Source:** lesson-notes

**Front:** What algebraic conditions are necessary and sufficient for a quadratic expression $ax^2 + bx + c$ to be (a) always positive, (b) always negative for all $x \in \mathbb{R}$?

**Hint:** Combine concavity ($a > 0$ or $a < 0$) with discriminant conditions ($D < 0$).

**Solution:**
**Answer:** (a) Always positive: $a > 0$ and $D < 0$. (b) Always negative: $a < 0$ and $D < 0$.

---

## Card 8
- **Type:** application
- **Difficulty:** medium
- **Tags:** [quadratic-equations, sign-evaluation, inequalities]
- **Source:** lesson-notes

**Front:** If $a < 0$ and $ax^2 + bx + c = 0$ has no real roots, what can be deduced about the sign of $a - b + c$?

**Hint:** Evaluate the quadratic expression $f(x) = ax^2 + bx + c$ at a suitable value of $x$.

**Solution:**
**Answer:** Since $a < 0$ and $D < 0$, $f(x) < 0$ for all real $x$. Substituting $x = -1$ gives $f(-1) = a(-1)^2 + b(-1) + c = a - b + c < 0$.

---

## Card 9
- **Type:** application
- **Difficulty:** hard
- **Tags:** [quadratic-equations, rational-inequalities, parameter-bounds]
- **Source:** lesson-notes

**Front:** When solving $\left|\frac{x^2 + mx + 1}{x^2 + x + 1}\right| < 3$ for all $x \in \mathbb{R}$, why can we safely clear the denominator without changing inequality signs?

**Hint:** Examine the discriminant and leading coefficient of the denominator $x^2 + x + 1$.

**Solution:**
**Answer:** The denominator $x^2 + x + 1$ has leading coefficient $1 > 0$ and discriminant $D = 1^2 - 4(1)(1) = -3 < 0$, meaning it is strictly positive for all real $x$, allowing safe cross-multiplication.

---

## Card 10
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [quadratic-equations, discriminant-cases, roots]
- **Source:** lesson-notes

**Front:** Compare the sign behavior of $ax^2 + bx + c$ when $a > 0$ and $D > 0$ versus when $a > 0$ and $D < 0$.

**Hint:** Consider whether the parabola crosses the $x$-axis or stays entirely above it.

**Solution:**
**Answer:** When $D > 0$, the parabola crosses the $x$-axis at two distinct roots $\alpha, \beta$, making the expression negative between the roots and positive outside. When $D < 0$, the parabola stays entirely above the $x$-axis, making the expression positive for all real $x$.

---

## Card 11
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [quadratic-equations, common-mistakes, sign-traps]
- **Source:** lesson-notes

**Front:** What is the classic beginner trap when enforcing that a quadratic expression $ax^2 + bx + c$ is strictly positive for all real $x$?

**Hint:** Think about whether the condition $D < 0$ alone is sufficient.

**Solution:**
**Answer:** Forgetting to enforce $a > 0$. Writing only $D < 0$ is incorrect because $a$ could be negative, which would make the quadratic always *negative*, not positive.

---

## Card 12
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [quadratic-equations, parabola, geometry, assets]
- **Asset:** assets/quadratic-key-values.webp
- **Source:** lesson-notes

**Front:** Referring to the parabola diagram in the lesson notes, what geometric feature corresponds to the $y$-intercept $(0, c)$?

**Hint:** Look at where the curve crosses the vertical axis.

**Solution:**
**Answer:** The point where the parabola crosses the vertical $y$-axis when $x = 0$, evaluating to $y = c$.

---

## Card 13
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [quadratic-equations, extremum, vertex]
- **Source:** lesson-notes

**Front:** Where on the graph of $y = ax^2 + bx + c$ ($a \neq 0$) does the quadratic expression attain its extreme (maximum or minimum) value?

**Hint:** Think about the turning point of the U-shaped or inverted U-shaped curve.

**Solution:**
**Answer:** At the vertex of the parabola, $x = -\frac{b}{2a}$, where the extreme value is $-\frac{D}{4a}$.

---

## Card 14
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [quadratic-equations, range, unrestricted-domain]
- **Source:** lesson-notes

**Front:** State the exact range of $f(x) = ax^2 + bx + c$ for $x \in \mathbb{R}$ when (a) $a > 0$, (b) $a < 0$.

**Hint:** Use the minimum/maximum value at the vertex $-\frac{D}{4a}$ and the end behavior as $x \to \pm\infty$.

**Solution:**
**Answer:** (a) If $a > 0$, the range is $\left[-\frac{D}{4a}, \infty\right)$. (b) If $a < 0$, the range is $\left(-\infty, -\frac{D}{4a}\right]$.

---

## Card 15
- **Type:** application
- **Difficulty:** medium
- **Tags:** [quadratic-equations, restricted-domain, range]
- **Source:** lesson-notes

**Front:** How do you determine the range of a quadratic expression $f(x) = ax^2 + bx + c$ on a closed restricted domain $x \in [x_1, x_2]$?

**Hint:** Check whether the vertex $x_v = -\frac{b}{2a}$ falls inside the interval $[x_1, x_2]$.

**Solution:**
**Answer:** Evaluate $f(x_1)$ and $f(x_2)$. If the vertex $x_v = -\frac{b}{2a}$ lies inside $[x_1, x_2]$, also evaluate the vertex value $-\frac{D}{4a}$, then take the minimum and maximum of all evaluated candidate values.

---

## Card 16
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [quadratic-equations, rational-quadratic, range]
- **Source:** lesson-notes

**Front:** Outline the standard algebraic method to find the range of a rational quadratic expression $y = \frac{a_1 x^2 + b_1 x + c_1}{a_2 x^2 + b_2 x + c_2}$ for real $x$.

**Hint:** Cross-multiply, rearrange into a quadratic in $x$, and apply the discriminant condition for real $x$.

**Solution:**
**Answer:** Cross-multiply to form $(a_2 y - a_1)x^2 + (b_2 y - b_1)x + (c_2 y - c_1) = 0$. For real $x$, require $D \ge 0$ (after checking the special linear case when $a_2 y - a_1 = 0$).

---

## Card 17
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [quadratic-equations, rational-quadratic, leading-coefficient-trap]
- **Source:** lesson-notes

**Front:** Why must you test $y = \frac{a_1}{a_2}$ separately when finding the range of $y = \frac{a_1 x^2 + b_1 x + c_1}{a_2 x^2 + b_2 x + c_2}$?

**Hint:** What happens to the $x^2$ coefficient in the cross-multiplied quadratic equation when $y = \frac{a_1}{a_2}$?

**Solution:**
**Answer:** When $y = \frac{a_1}{a_2}$, the coefficient of $x^2$ vanishes, turning the equation in $x$ from quadratic to linear. This value of $y$ must be tested independently to see if it yields a valid real $x$.

---

## Card 18
- **Type:** application
- **Difficulty:** hard
- **Tags:** [quadratic-equations, parameter-range, common-factors]
- **Source:** lesson-notes

**Front:** When determining parameter values for a rational expression to assume all real values, what critical check must be performed at the boundary values of the discriminant inequality?

**Hint:** Check for common linear factors between numerator and denominator that create domain holes.

**Solution:**
**Answer:** Test boundary parameter values by substituting them back into the rational expression to check for common linear factors that cancel out, which can exclude specific $y$-values from being attained (holes in the graph).

---

## Card 19
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [quadratic-equations, range, unrestricted-vs-restricted]
- **Source:** lesson-notes

**Front:** Compare how the range of a quadratic expression differs between an unrestricted domain $x \in \mathbb{R}$ and a restricted domain $x \in [x_1, x_2]$.

**Hint:** Think about whether the parabola's arms extend to infinity or are bounded by interval endpoints.

**Solution:**
**Answer:** On $x \in \mathbb{R}$, the range always extends infinitely in one direction ($\infty$ or $-\infty$) from the vertex. On a closed interval $[x_1, x_2]$, the range is always a finite closed interval bounded by endpoint values and possibly the vertex value.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quadratic-equations, quiz-derived, range-evaluation]
- **Source:** lesson-notes

**Front:** Find the range of $f(x) = x^2 - 5x + 6$ for $x \in \mathbb{R}$.

**Hint:** Compute $a = 1 > 0$, find the discriminant $D = b^2 - 4ac$, and evaluate $f_{\min} = -\frac{D}{4a}$.

**Solution:**
**Answer:** Here $a = 1$, $b = -5$, $c = 6$, and $D = (-5)^2 - 4(1)(6) = 1$. Since $a > 0$, the minimum value is $f_{\min} = -\frac{D}{4a} = -\frac{1}{4}$. The range is $\left[-\frac{1}{4}, \infty\right)$.
