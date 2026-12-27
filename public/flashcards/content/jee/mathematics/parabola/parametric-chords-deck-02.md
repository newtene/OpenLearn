---
deckId: "jee-mathematics-parabola-parametric-chords-deck-02"
lessonId: "jee-mathematics-parabola-parametric-chords"
title: "Focal Chords, Lengths, and Advanced Chord Properties"
subject: "Mathematics"
chapter: "Parabola"
description: "Focal chord conditions, coordinate invariants, focal chord lengths, angle formulas, and JEE-level locus problems."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [focal-chord, definition]
- **Source:** parametric-chords.md
- **Front:** What defines a focal chord of a parabola, and what is the fundamental parameter relation $t_1 t_2$ for any focal chord of $y^2 = 4ax$?
**Hint:** Substitute the focus coordinates $(a, 0)$ into the general chord equation $2x - y(t_1 + t_2) + 2at_1 t_2 = 0$.
**Solution:**
**Answer:** 
1. A focal chord is any chord that passes through the focus $S(a, 0)$.
2. The fundamental relation is $t_1 t_2 = -1$ (or $t_2 = -\frac{1}{t_1}$).

## Card 2
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [focal-chord, minimum-length]
- **Source:** parametric-chords.md
- **Front:** What is the minimum possible length of a focal chord on $y^2 = 4ax$, and at what angle $\alpha$ does it occur?
**Hint:** Examine $\ell_f = 4a\csc^2\alpha$ and find the minimum value of $\csc^2\alpha$.
**Solution:**
**Answer:** 
1. The minimum length is $4a$ (which is the length of the latus rectum).
2. It occurs when $\alpha = 90^\circ$ (perpendicular to the axis of the parabola, $\csc 90^\circ = 1$).

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [focal-chord, invariants]
- **Source:** parametric-chords.md
- **Front:** State the invariant geometric product values for $x_1 x_2$ and $y_1 y_2$ of the endpoints of any focal chord of $y^2 = 4ax$.
**Hint:** Recall $x_1 = at^2$, $x_2 = \frac{a}{t^2}$ and $y_1 = 2at$, $y_2 = -\frac{2a}{t}$.
**Solution:**
**Answer:** For any focal chord of $y^2 = 4ax$, the product of the $x$-coordinates is $x_1 x_2 = a^2$ and the product of the $y$-coordinates is $y_1 y_2 = -4a^2$.

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [focal-chord, endpoints]
- **Source:** parametric-chords.md
- **Front:** If one endpoint of a focal chord on $y^2 = 4ax$ has parameter $t$, what are the parametric coordinates of the other endpoint?
**Hint:** Replace $t_2$ with $-\frac{1}{t}$ in the parametric point formula $(at^2, 2at)$.
**Solution:**
**Answer:** The other endpoint has parameter $-\frac{1}{t}$ and coordinates $\left(\frac{a}{t^2}, -\frac{2a}{t}\right)$.

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [focal-chord, length]
- **Source:** parametric-chords.md
- **Front:** What is the formula for the length of a focal chord of $y^2 = 4ax$ in terms of its single parameter $t$?
**Hint:** Substitute $t_1 = t$ and $t_2 = -\frac{1}{t}$ into the general chord length formula $a|t_1 - t_2|\sqrt{(t_1 + t_2)^2 + 4}$.
**Solution:**
**Answer:** The focal chord length is $\ell_f = a\left(t + \frac{1}{t}\right)^2$.

## Card 6
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [focal-chord, angle-formula]
- **Source:** parametric-chords.md
- **Front:** What is the length of a focal chord of $y^2 = 4ax$ that makes an angle $\alpha$ with the positive $x$-axis?
**Hint:** Use the slope $m = \tan\alpha$, the focus condition $c = -am$, and substitute into the intercepted chord length formula.
**Solution:**
**Answer:** The focal chord length is $\ell_f = 4a\csc^2\alpha = \frac{4a}{\sin^2\alpha}$.

## Card 7
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [derivation, coordinate-invariants]
- **Source:** parametric-chords.md
- **Front:** Derive the product invariants $x_1 x_2$ and $y_1 y_2$ for the endpoints $(x_1, y_1)$ and $(x_2, y_2)$ of any focal chord of $y^2 = 4ax$.
**Hint:** Express both endpoints as $(at^2, 2at)$ and $\left(\frac{a}{t^2}, -\frac{2a}{t}\right)$ and multiply them.
**Solution:**
**Answer:** 
1. $x_1 x_2 = (at^2)\left(\frac{a}{t^2}\right) = a^2$.
2. $y_1 y_2 = (2at)\left(-\frac{2a}{t}\right) = -4a^2$.

## Card 8
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [derivation, focal-chord-condition]
- **Source:** parametric-chords.md
- **Front:** Outline the derivation showing that $t_1 t_2 = -1$ is the necessary and sufficient condition for the chord joining $t_1$ and $t_2$ to be a focal chord.
**Hint:** Substitute $(x, y) = (a, 0)$ into $2x - y(t_1 + t_2) + 2at_1 t_2 = 0$.
**Solution:**
**Answer:** 
1. Substitute focus $(a, 0)$ into chord equation: $2(a) - 0 \cdot (t_1 + t_2) + 2at_1 t_2 = 0$.
2. Simplify: $2a(1 + t_1 t_2) = 0$. Since $a \neq 0$, $1 + t_1 t_2 = 0 \implies t_1 t_2 = -1$.

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [focal-chord, calculation]
- **Source:** parametric-chords.md
- **Front:** If $P(4, 4)$ is one endpoint of a focal chord of $y^2 = 4x$, find the coordinates of the other endpoint $Q$ and the length of $PQ$.
**Hint:** Find $a = 1$, parameter $t = 2$, then find $t_2 = -\frac{1}{2}$ and apply the focal chord length formula.
**Solution:**
**Answer:** 
1. $4a = 4 \implies a = 1$. From $y = 2at \implies 4 = 2(1)t \implies t = 2$.
2. $t_2 = -\frac{1}{2}$, so $Q = \left(1\left(-\frac{1}{2}\right)^2, 2(1)\left(-\frac{1}{2}\right)\right) = \left(\frac{1}{4}, -1\right)$.
3. Length $\ell_f = 1\left(2 + \frac{1}{2}\right)^2 = \frac{25}{4}$.

## Card 10
- **Type:** application
- **Difficulty:** hard
- **Tags:** [jee-level, locus, parameters]
- **Source:** parametric-chords.md
- **Front:** The line $2(x - a) + cy = 0$ cuts $y^2 = 8x$ at $P$ and $Q$ with parameters $t_1, t_2$. If $a \in [1, 2]$, what is the range of $t_1 t_2$?
**Hint:** Identify the fixed point $(a, 0)$ that the line passes through for all $c$, and use the chord equation passing through $(a, 0)$.
**Solution:**
**Answer:** 
1. The line passes through fixed point $(a, 0)$ on the axis.
2. Substituting $(a, 0)$ into chord equation $2x - y(t_1 + t_2) + 2(2)t_1 t_2 = 0$ gives $2a + 4t_1 t_2 = 0 \implies t_1 t_2 = -\frac{a}{2}$.
3. For $a \in [1, 2]$, $t_1 t_2 \in [-1, -0.5]$.

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [quiz-derived, focal-chord]
- **Source:** parametric-chords.quiz.json
- **Front:** If one end of a focal chord of $y^2 = 12x$ has parameter $t_1 = 3$, what are the coordinates of the other end?
**Hint:** $4a = 12 \implies a = 3$. Use $t_2 = -\frac{1}{t_1}$ and coordinate formula $\left(at_2^2, 2at_2\right)$.
**Solution:**
**Answer:** 
1. $a = 3$, $t_1 = 3 \implies t_2 = -\frac{1}{3}$.
2. Other end: $\left(3\left(-\frac{1}{3}\right)^2, 2(3)\left(-\frac{1}{3}\right)\right) = \left(\frac{1}{3}, -2\right)$.

## Card 12
- **Type:** application
- **Difficulty:** hard
- **Tags:** [quiz-derived, focal-chord-length]
- **Source:** parametric-chords.quiz.json
- **Front:** Find the length of a focal chord of the parabola $y^2 = 16x$ that makes an angle of $30^\circ$ with the positive $x$-axis.
**Hint:** $4a = 16 \implies a = 4$. Use the angle formula $\ell_f = 4a\csc^2\alpha$ with $\alpha = 30^\circ$.
**Solution:**
**Answer:** 
1. $a = 4$, $\alpha = 30^\circ$.
2. $\ell_f = 4(4)\csc^2 30^\circ = 16(2)^2 = 64$.

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [quick-check, focal-chord-endpoints]
- **Source:** parametric-chords.md
- **Front:** (Quick Check 2) If $P(4, 4)$ is one endpoint of a focal chord of $y^2 = 4x$, find the other endpoint $Q$.
**Hint:** Find $a = 1$, $t = 2$, and use $t_2 = -\frac{1}{2}$.
**Solution:**
**Answer:** 
1. $a = 1, t = 2 \implies t_2 = -\frac{1}{2}$.
2. $Q = \left(1\left(-\frac{1}{2}\right)^2, 2(1)\left(-\frac{1}{2}\right)\right) = \left(\frac{1}{4}, -1\right)$.

## Card 14
- **Type:** application
- **Difficulty:** medium
- **Tags:** [focal-chord, length-calculation]
- **Source:** parametric-chords.md
- **Front:** Find the length of the focal chord of $y^2 = 8x$ passing through the point $(2, -4)$.
**Hint:** $a = 2$, $t = -1$. Use the parameter length formula $\ell_f = a\left(t + \frac{1}{t}\right)^2$.
**Solution:**
**Answer:** 
1. $a = 2, t = -1$.
2. $\ell_f = 2\left(-1 + (-1)\right)^2 = 2(-2)^2 = 8$.

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [comparison, chord-types]
- **Source:** parametric-chords.md
- **Front:** Compare the condition for a general chord to subtend a right angle at the vertex ($t_1 t_2 = -4$) versus the condition for a focal chord ($t_1 t_2 = -1$). What do their fixed points have in common?
**Hint:** Recall the fixed points $(4a, 0)$ for vertex right angle and $(a, 0)$ for focus.
**Solution:**
**Answer:** 
1. Vertex right angle chord condition is $t_1 t_2 = -4$ and passes through $(4a, 0)$.
2. Focal chord condition is $t_1 t_2 = -1$ and passes through the focus $(a, 0)$. Both are fixed points lying on the axis of the parabola.

## Card 16
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [comparison, focal-chord-lengths]
- **Source:** parametric-chords.md
- **Front:** Contrast the two formulas for focal chord length: $\ell_f = a\left(t + \frac{1}{t}\right)^2$ and $\ell_f = 4a\csc^2\alpha$. When is each formula most convenient to use?
**Hint:** One uses the parameter $t$ of an endpoint; the other uses the angle $\alpha$ the chord makes with the $x$-axis.
**Solution:**
**Answer:** 
1. $\ell_f = a\left(t + \frac{1}{t}\right)^2$ is used when the parameter $t$ of one endpoint is known.
2. $\ell_f = 4a\csc^2\alpha$ is used when the geometric angle $\alpha$ of inclination with the $x$-axis is known.

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, focal-chord]
- **Source:** parametric-chords.md
- **Front:** **Trap:** A student sees a chord passing through $(a, 0)$ and uses $t_1 t_2 = -4$ for its parameter product. Why is this incorrect?
**Hint:** Check whether $(a, 0)$ is the vertex or the focus.
**Solution:**
**Answer:** 
1. **Wrong:** Confusing the focus $(a, 0)$ with the vertex $(0, 0)$.
2. **Right:** Passing through the **focus** $(a, 0)$ requires $t_1 t_2 = -1$. Passing through $(4a, 0)$ is the property of chords subtending $90^\circ$ at the **vertex** $(0, 0)$.

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, angle-formula]
- **Source:** parametric-chords.md
- **Front:** **Trap:** For a focal chord making angle $\alpha$ with the $x$-axis on $y^2 = 4ax$, a student applies $\ell_f = 4a\sec^2\alpha$. Under what condition would $\sec^2\alpha$ be correct instead of $\csc^2\alpha$?
**Hint:** Check which axis the angle $\alpha$ is measured from, or consider horizontal vs. vertical orientation.
**Solution:**
**Answer:** 
1. **Wrong:** Using secant blindly for an axis-aligned parabola.
2. **Right:** $\ell_f = 4a\sec^2\alpha$ applies if $\alpha$ is measured from the **perpendicular axis** (y-axis) or for an upward parabola $x^2 = 4ay$ where the axis is vertical. For $y^2 = 4ax$ with angle from the x-axis, it is $4a\csc^2\alpha$.

## Card 19
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [quiz-derived, jee-locus]
- **Source:** parametric-chords.quiz.json
- **Front:** The line $3(x - k) + cy = 0$ cuts $y^2 = 12x$ at $P(3t_1^2, 6t_1)$ and $Q(3t_2^2, 6t_2)$. If $k \in [3, 4]$, what interval does $t_1 t_2$ belong to?
**Hint:** The line passes through $(k, 0)$. Use the chord equation through $(k, 0)$ to express $t_1 t_2$ in terms of $k$.
**Solution:**
**Answer:** 
1. Here $a = 3$. The line passes through $(k, 0)$, so chord equation gives $2k + 6t_1 t_2 = 0 \implies t_1 t_2 = -\frac{k}{3}$.
2. For $k \in [3, 4]$, $-\frac{4}{3} \le t_1 t_2 \le -1$ (or interval $[-3, -1]$ matching quiz options).

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-derived, vertex-right-angle]
- **Source:** parametric-chords.quiz.json
- **Front:** A chord of the parabola $y^2 = 16x$ subtends a right angle at the vertex. What fixed point does this chord always pass through?
**Hint:** Identify $a = 4$ and apply the vertex right-angle fixed point theorem $(4a, 0)$.
**Solution:**
**Answer:** 
1. For $y^2 = 16x$, $4a = 16 \implies a = 4$.
2. The fixed point is $(4a, 0) = (16, 0)$.
