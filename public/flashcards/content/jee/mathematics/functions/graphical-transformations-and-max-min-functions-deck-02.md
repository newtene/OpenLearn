---
deckId: "jee-mathematics-functions-graphical-transformations-and-max-min-functions-deck-02"
lessonId: "jee-mathematics-functions-graphical-transformations-and-max-min-functions"
title: "Graphical Transformations and Max Min Functions - Deck 2"
subject: "Mathematics"
chapter: "Functions"
description: "Covers absolute value (modulus) transformations, nested modulus, relation curves, and max/min envelope functions."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [modulus-transformations, absolute-value, graphs]
- **Source:** lesson-2.1

**Front:** What is the rule for obtaining the graph of $y = |f(x)|$ from the graph of $y = f(x)$?
**Hint:** Consider how absolute value affects negative ordinates versus non-negative ordinates.
**Solution:**
**Answer:**
1. Keep the portion of $y = f(x)$ where $f(x) \ge 0$ completely unchanged.
2. Reflect the portion where $f(x) < 0$ across the $x$-axis into the upper half-plane.
3. Erase the original negative portion below the $x$-axis.

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [modulus-transformations, symmetry, even-functions]
- **Source:** lesson-2.2

**Front:** Why is the graph of $y = f(|x|)$ always symmetric about the $y$-axis?
**Hint:** Evaluate $f(|-x|)$ and compare it with $f(|x|)$.
**Solution:**
**Answer:**
1. By definition, $f(|-x|) = f(|x|)$ for all $x$ in the domain.
2. Every positive input $x_0$ and negative input $-x_0$ yield identical outputs.
3. This satisfies the exact condition of an even function, ensuring mirror symmetry across the $y$-axis.

## Card 3
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [modulus-transformations, relation-curves, existence]
- **Source:** lesson-2.3

**Front:** Explain why no part of the curve $|y| = f(x)$ exists in regions where $f(x) < 0$.
**Hint:** Recall the fundamental range property of the absolute value function $|y|$.
**Solution:**
**Answer:**
1. The absolute value of any real number satisfies $|y| \ge 0$.
2. Equating $|y|$ to $f(x)$ requires $f(x) \ge 0$ for real solutions to exist.
3. If $f(x) < 0$, no real $y$ can satisfy the equation, so the graph is undefined there.

## Card 4
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [modulus-transformations, asset-referenced, graphical-comparison]
- **Asset:** assets/abs-value-composition.webp
- **Source:** lesson-2 (Figures)

**Front:** Based on the absolute value composition diagram, how do the graphs of $y = |f(x)|$ and $y = f(|x|)$ differ in their treatment of the left half-plane ($x < 0$)?
**Hint:** One depends on negative $y$-values, the other depends on negative $x$-values.
**Solution:**
**Answer:**
1. $y = |f(x)|$ reflects portions where $y < 0$ upward across the $x$-axis regardless of whether $x$ is positive or negative.
2. $y = f(|x|)$ discards the entire left half ($x < 0$) and replaces it with a reflection of the right half ($x \ge 0$) across the $y$-axis.

## Card 5
- **Type:** application
- **Difficulty:** medium
- **Tags:** [modulus-transformations, nested-modulus, sketching]
- **Source:** Example 3

**Front:** Describe the four key steps used to sketch the nested modulus graph $y = |2 - |x - 1||$.
**Hint:** Build from the inside out: base V-shape, vertical reflection, upward shift, outer absolute value.
**Solution:**
**Answer:**
1. Sketch $y = |x - 1|$ with vertex at $(1, 0)$.
2. Reflect across the $x$-axis to get $y = -|x - 1|$.
3. Shift upward by $2$ units to get $y = 2 - |x - 1|$, with vertex at $(1, 2)$ and $x$-intercepts at $-1$ and $3$.
4. Apply outer modulus to reflect negative portions above the $x$-axis, forming a W-shape.

## Card 6
- **Type:** application
- **Difficulty:** hard
- **Tags:** [exponential-functions, modulus-transformations, sharp-corners]
- **Source:** Example 4

**Front:** Find the exact $x$-intercepts and minimum points of $y = |e^{|x|} - 2|$.
**Hint:** Set the inner expression $e^{|x|} - 2 = 0$ and determine how the minimum at $x = 0$ is affected.
**Solution:**
**Answer:**
1. Set $e^{|x|} - 2 = 0 \implies |x| = \ln 2 \implies x = \pm\ln 2$, giving two $x$-intercepts.
2. Without outer modulus, the inner curve $e^{|x|} - 2$ has a minimum at $(0, -1)$.
3. Applying the outer absolute value reflects $(0, -1)$ upward to $(0, 1)$, which becomes a local peak (sharp corner).

## Card 7
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [relation-curves, linear-equations, modulus]
- **Source:** Example 5

**Front:** Determine the domain and graphical representation of the relation curve $|y| + x + 1 = 0$.
**Hint:** Isolate $|y|$ on one side of the equation.
**Solution:**
**Answer:**
1. Rewrite as $|y| = -x - 1$.
2. Since $|y| \ge 0$, require $-x - 1 \ge 0 \implies x \le -1$.
3. For $x \le -1$, the equation gives two branches: $y = -x - 1$ and $y = x + 1$.
4. The graph consists of two rays originating at $(-1, 0)$ and opening leftward into the second and third quadrants.

## Card 8
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [logarithmic-functions, relation-curves, domain]
- **Source:** Example 6

**Front:** Find the domain of $x$ for which the relation graph $|y| = \ln x$ is valid.
**Hint:** Apply the existence condition for logarithmic arguments and absolute value output.
**Solution:**
**Answer:**
1. For $\ln x$ to be defined, $x > 0$.
2. For $|y| = \ln x$ to have real solutions, we require $\ln x \ge 0$.
3. Solving $\ln x \ge 0$ yields $x \ge 1$.
4. Thus the graph exists only for $x \ge 1$.

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [modulus-transformations, piecewise-functions, symmetry]
- **Source:** Example 7

**Front:** If $y = f(x)$ passes through $(-1, 0)$, $(2, 2)$, and $(4, 0)$, what are the corresponding coordinates on $y = f(|x|)$?
**Hint:** Discard points with negative $x$-coordinates and reflect the remaining points across the $y$-axis.
**Solution:**
**Answer:**
1. Point $(-1, 0)$ has $x < 0$, so it is discarded and replaced by the reflection of $(1, \dots)$ if applicable.
2. Point $(2, 2)$ stays and also reflects to $(-2, 2)$.
3. Point $(4, 0)$ stays and also reflects to $(-4, 0)$.
4. The resulting graph has peaks at $(\pm 2, 2)$ and $x$-intercepts at $(\pm 4, 0)$.

## Card 10
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [modulus-transformations, absolute-value, comparison]
- **Source:** lesson-2.1 & 2.2

**Front:** Compare the transformations $y = |f(x)|$ and $y = f(|x|)$ regarding whether they alter the graph along the $x$-axis or the $y$-axis.
**Hint:** Analyze where the absolute value bars are placed relative to the function name and argument.
**Solution:**
**Answer:**
1. $y = |f(x)|$ applies absolute value to the output, altering the graph vertically (reflecting negative $y$-values across the $x$-axis).
2. $y = f(|x|)$ applies absolute value to the input, altering the graph horizontally (discarding left side and reflecting right side across the $y$-axis).

## Card 11
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [max-min-functions, envelopes, definitions]
- **Source:** lesson-3.1

**Front:** What geometric envelope is represented by $h(x) = \max\{f(x), g(x)\}$ on a coordinate plane?
**Hint:** Think about whether the upper curve or lower curve is selected.
**Solution:**
**Answer:**
1. At each $x$, $\max\{f(x), g(x)\}$ selects whichever function value is greater.
2. Geometrically, it traces the **upper envelope** formed by the two curves.
3. At intersection points where $f(x) = g(x)$, the graph transitions smoothly or with a corner from one curve to the other.

## Card 12
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [max-min-functions, piecewise-definition]
- **Source:** lesson-3.1

**Front:** State the formal piecewise definition for $h(x) = \min\{f(x), g(x)\}$.
**Hint:** Use conditional inequalities comparing $f(x)$ and $g(x)$.
**Solution:**
**Answer:**
1. $h(x) = f(x)$ when $f(x) \le g(x)$.
2. $h(x) = g(x)$ when $g(x) < f(x)$.
3. It traces the lower envelope of the constituent curves.

## Card 13
- **Type:** application
- **Difficulty:** hard
- **Tags:** [max-min-functions, piecewise-sketching]
- **Source:** Example 9

**Front:** Find the explicit piecewise expression for $f(x) = \max\{1 + x, 1 - x, 2\}$ on $\mathbb{R}$.
**Hint:** Find intersection points to partition the domain into intervals: $x < -1$, $[-1, 1]$, and $x > 1$.
**Solution:**
**Answer:**
1. For $x < -1$, $1 - x > 2 > 1 + x$, so $f(x) = 1 - x$.
2. For $-1 \le x \le 1$, both $1+x \le 2$ and $1-x \le 2$, so $f(x) = 2$.
3. For $x > 1$, $1 + x > 2 > 1 - x$, so $f(x) = 1 + x$.
4. $f(x) = 1 - x$ for $x < -1$; $2$ for $-1 \le x \le 1$; $1 + x$ for $x > 1$.

## Card 14
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, modulus-transformations, traps]
- **Source:** Common Mistakes 2

**Front:** Explain the common confusion between $y = |f(x)|$ and $y = f(|x|)$ regarding mirror reflection axes.
**Hint:** One reflects across the $x$-axis, the other across the $y$-axis.
**Solution:**
**Answer:**
**Wrong:** Reflecting the left side across the $y$-axis when asked to sketch $y = |f(x)|$.
**Right:** $y = |f(x)|$ reflects negative $y$-values across the **$x$-axis**, whereas $y = f(|x|)$ reflects the right half across the **$y$-axis**.

## Card 15
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, relation-curves, traps]
- **Source:** Common Mistakes 3

**Front:** What is the critical error when sketching the relation curve $|y| = f(x)$ by reflecting the entire graph of $y = f(x)$ across the $x$-axis?
**Hint:** Check the non-negativity requirement of absolute value.
**Solution:**
**Answer:**
**Wrong:** Reflecting the entire graph of $y = f(x)$ across the $x$-axis without restriction.
**Right:** Since $|y| \ge 0$, no part of the graph can exist where $f(x) < 0$. You must first erase all portions where $f(x) < 0$ before reflecting.

## Card 16
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [max-min-functions, comparison]
- **Source:** lesson-3.1

**Front:** Contrast $\max\{f(x), g(x)\}$ and $\min\{f(x), g(x)\}$ in terms of upper versus lower bounds on a graph.
**Hint:** One stays above both curves wherever they separate, the other stays below.
**Solution:**
**Answer:**
1. $\max\{f(x), g(x)\}$ is never less than either $f(x)$ or $g(x)$, forming the topmost boundary (upper envelope).
2. $\min\{f(x), g(x)\}$ is never greater than either $f(x)$ or $g(x)$, forming the bottommost boundary (lower envelope).

## Card 17
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [modulus-transformations, sharp-corners, calculus]
- **Source:** Example 4

**Front:** How many sharp corners (non-differentiable points) does the graph of $y = |e^{|x|} - 2|$ possess, and where do they occur?
**Hint:** Count the non-differentiable points introduced by the inner modulus and the points where the curve touches the $x$-axis before outer reflection.
**Solution:**
**Answer:**
1. The inner term $e^{|x|} - 2$ has a sharp corner at $x = 0$ due to $|x|$.
2. The curve crosses the $x$-axis at $x = \pm\ln 2$. When the outer modulus reflects the negative trough across the $x$-axis, it creates two sharp corners at $x = -\ln 2$ and $x = \ln 2$.
3. Total sharp corners = $1 + 2 = 3$.

## Card 18
- **Type:** application
- **Difficulty:** medium
- **Tags:** [modulus-transformations, absolute-value, intervals]
- **Source:** Example 8

**Front:** For $f_3(x) = |x + 2| + |x - 3|$, what is the value of the function on the closed interval $[-2, 3]$?
**Hint:** Evaluate the signs of $x + 2$ and $x - 3$ when $x$ lies between $-2$ and $3$.
**Solution:**
**Answer:**
1. For $-2 \le x \le 3$, $x + 2 \ge 0$ so $|x + 2| = x + 2$.
2. For $-2 \le x \le 3$, $x - 3 \le 0$ so $|x - 3| = -(x - 3) = 3 - x$.
3. Summing them: $(x + 2) + (3 - x) = 5$.
4. The function is constant ($y = 5$) on $[-2, 3]$.

## Card 19
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [modulus-transformations, absolute-value, piecewise]
- **Source:** Example 8

**Front:** Derive the slope of $f_3(x) = |x + 2| + |x - 3|$ for $x > 3$.
**Hint:** Remove the absolute value bars since both inner expressions are positive when $x > 3$.
**Solution:**
**Answer:**
1. When $x > 3$, both $x + 2 > 0$ and $x - 3 > 0$.
2. Thus $f_3(x) = (x + 2) + (x - 3) = 2x - 1$.
3. Differentiating with respect to $x$ gives a constant slope of $2$.

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [modulus-transformations, sharp-corners, quiz-derivative]
- **Source:** Question 6 (quiz)

**Front:** How many sharp corners (non-differentiable points) are present on the graph of $y = |e^{|x|} - 2|$?
**Hint:** Consider the sharp corner at $x = 0$ and the two roots where the graph is reflected across the $x$-axis.
**Solution:**
**Answer:**
1. The inner modulus $|x|$ creates a sharp corner at $x = 0$.
2. The roots $x = \pm\ln 2$ where $e^{|x|} - 2 = 0$ become sharp corners when reflected by the outer modulus.
3. **Answer:** $3$ sharp corners.
