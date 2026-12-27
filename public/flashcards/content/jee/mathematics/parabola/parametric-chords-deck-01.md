---
deckId: "jee-mathematics-parabola-parametric-chords-deck-01"
lessonId: "jee-mathematics-parabola-parametric-chords"
title: "Parametric Coordinates and Basic Chord Properties"
subject: "Mathematics"
chapter: "Parabola"
description: "Core parametric representations of standard and shifted parabolas, chord equations, slopes, lengths, and vertex properties."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [parametric-coordinates, standard-parabola]
- **Source:** parametric-chords.md
- **Asset:** assets/parts-of-parabola.webp
**Front:** What are the parametric coordinates of a point on the standard parabola $y^2 = 4ax$ ($a > 0$), and what role does the parameter $t$ play geometrically?
**Hint:** Express $x$ and $y$ as quadratic and linear functions of $t$ respectively, and think of $t$ as a mile-marker along the curve.
**Solution:**
**Answer:** The parametric coordinates are $(at^2, 2at)$ for any real number $t \in \mathbb{R}$. Geometrically, $t$ acts as a continuous mile-marker that traces the entire parabola smoothly without requiring $\pm$ square root branches.

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [shifted-parabola, parametric-coordinates]
- **Source:** parametric-chords.md
- **Front:** What are the parametric coordinates for a shifted parabola of the form $(y - \beta)^2 = 4a(x - \alpha)$?
**Hint:** Apply the shift transformation to the standard parametric form $X = at^2$ and $Y = 2at$.
**Solution:**
**Answer:** The parametric coordinates are $(\alpha + at^2, \beta + 2at)$, obtained by shifting the standard vertex $(0,0)$ to $(\alpha, \beta)$ and setting $x - \alpha = at^2$ and $y - \beta = 2at$.

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [parameter-variation, branches]
- **Source:** parametric-chords.md
- **Front:** How do the sign and magnitude of the parameter $t$ determine the position of the point $P(at^2, 2at)$ on the parabola $y^2 = 4ax$?
**Hint:** Examine the sign of $y = 2at$ for $t < 0$, $t = 0$, and $t > 0$.
**Solution:**
**Answer:** 
1. For $t < 0$, $y < 0$ (lower branch).
2. At $t = 0$, $P$ is at the vertex $(0, 0)$.
3. For $t > 0$, $y > 0$ (upper branch, moving toward $+\infty$).

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [parametric-forms, table]
- **Source:** parametric-chords.md
- **Front:** What are the parametric coordinates for the leftward-opening parabola $y^2 = -4ax$ and the upward-opening parabola $x^2 = 4ay$?
**Hint:** Swap $x$ and $y$ or negate the quadratic coordinate depending on the axis of symmetry.
**Solution:**
**Answer:** For $y^2 = -4ax$, the parametric coordinates are $(-at^2, 2at)$. For $x^2 = 4ay$, the parametric coordinates are $(2at, at^2)$.

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [chord-slope, parametric-chords]
- **Source:** parametric-chords.md
- **Asset:** assets/parabola-chord.webp
**Front:** What is the formula for the slope $m$ of the chord joining two points $P(at_1^2, 2at_1)$ and $Q(at_2^2, 2at_2)$ on $y^2 = 4ax$, and what condition makes it vertical?
**Hint:** Use $\frac{y_2 - y_1}{x_2 - x_1}$ and factor the denominator difference of squares.
**Solution:**
**Answer:** 
1. Slope $m = \frac{2}{t_1 + t_2}$.
2. The chord is vertical (infinite slope) when $t_1 + t_2 = 0$ (i.e., $t_2 = -t_1$).

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [chord-equation, parametric-chords]
- **Source:** parametric-chords.md
- **Front:** Write the Cartesian equation of the chord joining points $t_1$ and $t_2$ on $y^2 = 4ax$, and express it in terms of Arithmetic Mean (AM) and Geometric Mean (GM).
**Hint:** Substitute the slope $\frac{2}{t_1 + t_2}$ and point $P$ into the point-slope form.
**Solution:**
**Answer:** 
1. Equation: $2x - y(t_1 + t_2) + 2at_1 t_2 = 0$.
2. Memory form: $x - y(\text{AM}) + a(\text{GM})^2 = 0$, where $\text{AM} = \frac{t_1 + t_2}{2}$ and $(\text{GM})^2 = t_1 t_2$.

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [chord-length, parametric-chords]
- **Source:** parametric-chords.md
- **Front:** What is the length formula for the chord joining two points $P(at_1^2, 2at_1)$ and $Q(at_2^2, 2at_2)$ on the parabola $y^2 = 4ax$?
**Hint:** Apply the distance formula and factor out $a^2(t_1 - t_2)^2$ from both squared terms.
**Solution:**
**Answer:** The chord length is $PQ = a|t_1 - t_2|\sqrt{(t_1 + t_2)^2 + 4}$.

## Card 8
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [intercepted-chord, length]
- **Source:** parametric-chords.md
- **Front:** What is the formula for the length of the chord intercepted by the line $y = mx + c$ on the parabola $y^2 = 4ax$?
**Hint:** Substitute $y = mx + c$ into $y^2 = 4ax$ to get a quadratic in $x$, then use $\ell = |x_1 - x_2|\sqrt{1 + m^2}$.
**Solution:**
**Answer:** The intercepted length is $\ell = \frac{4}{m^2}\sqrt{a(1 + m^2)(a - cm)}$, valid when $m \neq 0$ and $a(a - cm) > 0$.

## Card 9
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [derivation, vertex-right-angle]
- **Source:** parametric-chords.md
- **Front:** Derive the condition for a chord joining $t_1$ and $t_2$ on $y^2 = 4ax$ to subtend a right angle at the vertex $O(0, 0)$, and state the fixed point it passes through.
**Hint:** Find slopes of $OP$ and $OQ$, set their product to $-1$, and substitute into the chord equation.
**Solution:**
**Answer:** 
1. Slopes $m_1 = \frac{2}{t_1}$, $m_2 = \frac{2}{t_2}$. Perpendicularity gives $\frac{4}{t_1 t_2} = -1 \implies t_1 t_2 = -4$.
2. Substituting $2at_1 t_2 = -8a$ into the chord equation gives $2(x - 4a) - (t_1 + t_2)y = 0$, which always passes through $(4a, 0)$.

## Card 10
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [derivation, chord-slope]
- **Source:** parametric-chords.md
- **Front:** Show step-by-step how the slope formula $m = \frac{2}{t_1 + t_2}$ is derived for the chord connecting $P(at_1^2, 2at_1)$ and $Q(at_2^2, 2at_2)$ on $y^2 = 4ax$.
**Hint:** Write $\frac{2at_2 - 2at_1}{at_2^2 - at_1^2}$ and factor the denominator as a difference of squares.
**Solution:**
**Answer:** 
1. $m = \frac{2at_2 - 2at_1}{at_2^2 - at_1^2} = \frac{2a(t_2 - t_1)}{a(t_2 - t_1)(t_2 + t_1)}$.
2. Canceling $a(t_2 - t_1)$ (since $t_1 \neq t_2$) leaves $m = \frac{2}{t_1 + t_2}$.

## Card 11
- **Type:** application
- **Difficulty:** easy
- **Tags:** [parameter-extraction, shifted-parabola]
- **Source:** parametric-chords.md
- **Front:** Find the parameter $t$ of the point $(11, 9)$ on the shifted parabola $(y - 1)^2 = 16(x - 7)$.
**Hint:** Extract $a = 4$, $\beta = 1$, and use the linear coordinate equation $y = \beta + 2at$ first.
**Solution:**
**Answer:** 
1. Here $\beta = 1$, $4a = 16 \implies a = 4$.
2. Using $y = 1 + 2(4)t \implies 9 = 1 + 8t \implies 8 = 8t \implies t = 1$. (Verified by $x = 7 + 4(1)^2 = 11$).

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [chord-properties, calculation]
- **Source:** parametric-chords.md
- **Front:** On the parabola $y^2 = 8x$, a chord joins $t_1 = 2$ and $t_2 = -2$. Find its equation, slope, and length.
**Hint:** Here $a = 2$. Compute $t_1 + t_2$ and $t_1 t_2$ before plugging into formulas.
**Solution:**
**Answer:** 
1. $a = 2$, $t_1 + t_2 = 0$, $t_1 t_2 = -4$.
2. Equation: $2x - y(0) + 2(2)(-4) = 0 \implies x = 8$ (vertical chord, undefined slope).
3. Length: $PQ = 2|2 - (-2)|\sqrt{0^2 + 4} = 2(4)(2) = 16$.

## Card 13
- **Type:** application
- **Difficulty:** easy
- **Tags:** [identifying-parabola, parametric-form]
- **Source:** parametric-chords.md
- **Front:** Given the parametric equations $x - 2 = t^2$ and $y = 2t$, what is the Cartesian equation and type of the curve?
**Hint:** Express $t$ in terms of $y$ and substitute into the equation for $x$.
**Solution:**
**Answer:** 
1. $t = \frac{y}{2}$, so $x - 2 = \left(\frac{y}{2}\right)^2 \implies y^2 = 4(x - 2)$.
2. This is a rightward-opening shifted parabola with vertex $(2, 0)$ and $a = 1$.

## Card 14
- **Type:** application
- **Difficulty:** medium
- **Tags:** [quick-check, shifted-parabola]
- **Source:** parametric-chords.md
- **Front:** (Quick Check 1) Find the parameter $t$ of the point $(11, 9)$ on the parabola $(y - 1)^2 = 16(x - 7)$.
**Hint:** Use $y = \beta + 2at$ with $\beta = 1$ and $a = 4$.
**Solution:**
**Answer:** 
1. Here $\beta = 1$, $4a = 16 \implies a = 4$.
2. $9 = 1 + 2(4)t \implies 8 = 8t \implies t = 1$.

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [comparison, parameters]
- **Source:** parametric-chords.md
- **Front:** Compare how the parameter $t$ is extracted when given a Cartesian point $(x, y)$ on $y^2 = 4ax$: should you start with $x = at^2$ or $y = 2at$? Why?
**Hint:** Consider the presence of square roots or $\pm$ ambiguity when solving for $t$.
**Solution:**
**Answer:** Always start with the linear equation $y = 2at$ to find $t$ uniquely without sign ambiguity. Starting with $x = at^2$ gives $t = \pm\sqrt{x/a}$, requiring an extra check for the correct branch.

## Card 16
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [comparison, chord-types]
- **Source:** parametric-chords.md
- **Front:** Compare how vertical chords (double ordinates) arise in parametric form versus how inclined chords arise.
**Hint:** Look at the sum of parameters $t_1 + t_2$ in the chord slope formula $m = \frac{2}{t_1 + t_2}$.
**Solution:**
**Answer:** 
1. Vertical chords occur when $t_1 + t_2 = 0$ ($t_2 = -t_1$), yielding equal $x$-coordinates ($at_1^2 = at_2^2$) and an infinite slope.
2. Inclined chords occur when $t_1 + t_2 \neq 0$, yielding a finite slope $m = \frac{2}{t_1 + t_2}$.

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, shifted-parabola]
- **Source:** parametric-chords.md
- **Front:** **Trap:** A student applies the standard chord equation $2x - y(t_1 + t_2) + 2at_1 t_2 = 0$ directly to the shifted parabola $(y - 1)^2 = 8(x - 3)$. Explain why this is incorrect and state the correct approach.
**Hint:** Standard chord formulas assume the vertex is at $(0, 0)$. What must be substituted for $x$ and $y$?
**Solution:**
**Answer:** 
1. **Wrong:** Using standard chord coordinates directly on shifted curves.
2. **Right:** Replace $x$ with $(x - \alpha)$ and $y$ with $(y - \beta)$ in all chord formulas, giving $2(x - \alpha) - (y - \beta)(t_1 + t_2) + 2at_1 t_2 = 0$.

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, parameters]
- **Source:** parametric-chords.md
- **Front:** **Trap:** Given $x = 2t^2$ and $y = 4t$, a student concludes the parameter for point $(2, -4)$ is $t = 1$ because $x = 2(1)^2 = 2$. Why is this a trap?
**Hint:** Check whether $t = 1$ satisfies the $y$-coordinate equation.
**Solution:**
**Answer:** 
1. **Wrong:** Solving only the quadratic $x$-equation for $t$, which yields $t = \pm 1$.
2. **Right:** $t = 1$ gives $y = 4(1) = 4 \neq -4$. The correct parameter is $t = -1$ from $y = 4(-1) = -4$. Always verify both coordinates.

## Card 19
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [geometry, diagram-features]
- **Source:** parametric-chords.md
- **Asset:** assets/parts-of-parabola.webp
**Front:** According to the diagram of a parabola, what are the primary fixed geometric lines and points that anchor the coordinate system before introducing parameters?
**Hint:** Look at the symmetry axis, the perpendicular line at the vertex, and the fixed interior point.
**Solution:**
**Answer:** The key geometric features are the axis of symmetry, the directrix, the focus $S(a, 0)$, the vertex $O(0, 0)$, and the latus rectum perpendicular to the axis at the focus.

## Card 20
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [quiz-derived, parametric-equations]
- **Source:** parametric-chords.quiz.json
- **Front:** What are the parametric equations of the shifted parabola $(y + 2)^2 = 12(x - 3)$?
**Hint:** Match with $(y - \beta)^2 = 4a(x - \alpha)$ to find $\alpha = 3$, $\beta = -2$, and $a = 3$.
**Solution:**
**Answer:** 
1. $\alpha = 3$, $\beta = -2$, $4a = 12 \implies a = 3$.
2. $x = \alpha + at^2 = 3 + 3t^2$ and $y = \beta + 2at = -2 + 6t$.
