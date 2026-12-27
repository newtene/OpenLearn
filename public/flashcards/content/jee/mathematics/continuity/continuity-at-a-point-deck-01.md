---
deckId: "jee-mathematics-continuity-continuity-at-a-point-deck-01"
lessonId: "jee-mathematics-continuity-continuity-at-a-point"
title: "Continuity at a Point: Fundamentals, Definitions, and Classifications"
subject: "Mathematics"
chapter: "Continuity"
description: "Core definitions, limit equivalence, types of discontinuities, and foundational point continuity tests."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [continuity, limits, definitions]
- **Source:** "Intuitive and Formal Definition of Continuity at a Point"

**Front:**
What is the fundamental algebraic condition for a function $f(x)$ to be continuous at a specific domain point $x = a$?

**Hint:**
Think about how the limit of the function as $x$ approaches $a$ must relate to the value of the function right at $x = a$.

**Solution:**
**Answer:** $\lim_{x \to a} f(x) = f(a)$ (provided both exist and are finite quantities).

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [continuity, one-sided-limits, formulas]
- **Source:** "Intuitive and Formal Definition of Continuity at a Point"

**Front:**
Express the continuity condition at $x = a$ using left-hand and right-hand limits with a positive increment $h \to 0^+$.

**Hint:**
Substitute $a - h$ and $a + h$ into the function as $h$ approaches zero from above.

**Solution:**
**Answer:** $\lim_{h \to 0} f(a - h) = \lim_{h \to 0} f(a + h) = f(a) = \text{finite quantity}$.

---

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [domain, isolated-points, continuity]
- **Source:** "Domain Restriction and Isolated Points"

**Fresh Asset Check:** None (No asset referenced in lesson for isolated points).

**Front:**
What is the status of continuity at $x = a$ if $a$ is an isolated point of the function's domain?

**Hint:**
Consider whether you can take limits or approach $a$ from neighboring points within the domain.

**Solution:**
**Answer:** The function is always considered **continuous** at any isolated point of its domain because no limit sequence can approach $a$ from within the domain to create a break.

---

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [piecewise-functions, limits, continuity]
- **Source:** "Example 1: Checking Continuity of a Piecewise Function at $x = 1$"

**Front:**
For a piecewise function defined as $f(x) = \sin(x/2)$ for $x < 1$ and $f(x) = [x]$ for $x \ge 1$, what is the exact value of $f(1)$ and its right-hand limit?

**Hint:**
Evaluate $[x]$ and $\sin(x/2)$ directly at and just above $x = 1$.

**Solution:**
**Answer:** $f(1) = [1] = 1$ and $\lim_{x \to 1^+} f(x) = \lim_{x \to 1^+} [x] = 1$.

---

## Card 5
- **Type:** application
- **Difficulty:** medium
- **Tags:** [piecewise-functions, boundaries, continuity]
- **Source:** "Example 2: Testing Continuity at Multiple Boundary Points"

**Front:**
When testing the continuity of a piecewise function defined by distinct polynomials on open subintervals, why do we only need to test continuity at the boundary transition points?

**Hint:**
Recall what you know about the continuity of polynomial functions on open intervals.

**Solution:**
**Answer:** Polynomial functions are continuous everywhere on $\mathbb{R}$, so a piecewise polynomial function is automatically continuous on each open subinterval; discontinuities can only occur where the definition formula switches (at boundary points).

---

## Card 6
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [discontinuity, graphs, classification]
- **Source:** "Graphical Interpretation and Types of Discontinuity"

**Front:**
What distinguishes a **removable discontinuity** from a **jump discontinuity** in terms of one-sided limits $\text{LHL}$ and $\text{RHL}$?

**Hint:**
Look at whether the left and right limits are equal to each other before comparing them to $f(a)$.

**Solution:**
**Answer:** In a removable discontinuity, $\text{LHL} = \text{RHL}$ (the limit exists finitely, but $\neq f(a)$). In a jump discontinuity, $\text{LHL} \neq \text{RHL}$ (both are finite, but unequal).

---

## Card 7
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, discontinuities, limits]
- **Source:** "Common Mistakes and JEE Traps"

**Front:**
A student calculates $\lim_{x \to a} f(x) = 5$ and concludes that $f(x)$ is continuous at $x = a$ without checking $f(a)$. What major trap have they fallen into?

**Hint:**
Think about what happens if $f(a)$ is defined as $8$ or left undefined.

**Solution:**
**Answer:** They ignored whether $f(a)$ is defined and equals $5$; if $f(a) \neq 5$ or is undefined, the function has a removable discontinuity (or is discontinuous), not continuity.

---

## Card 8
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [products, sandwich-theorem, limits]
- **Source:** "Example 3: Continuity of a Product When One Factor is Disconnected"

**Front:**
Let $f(x) = x$ and $g(x) = \sin(1/x)$ for $x \neq 0$ ($0$ at $x = 0$). Explain why $g(x)$ is discontinuous at $x = 0$ but $\phi(x) = x g(x)$ is continuous at $x = 0$.

**Hint:**
Consider the oscillation of $\sin(1/x)$ as $x \to 0$, and apply the Sandwich Theorem to $x \sin(1/x)$.

**Solution:**
**Answer:** $\lim_{x \to 0} \sin(1/x)$ does not exist due to infinite oscillation (discontinuous). However, for $\phi(x) = x \sin(1/x)$, bounding $-|x| \le x \sin(1/x) \le |x|$ forces the limit to $0$ by the Sandwich Theorem, matching $\phi(0) = 0$.

---

## Card 9
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [taylor-series, limits, expansion]
- **Source:** "Example 4: Finding Unknown Parameters Using Taylor Expansions"

**Front:**
What are the standard Taylor expansions around $x = 0$ for $\sin x$ and $\cos x$ up to terms of degree $4$?

**Hint:**
Recall the alternating sign and factorial denominator patterns for sine and cosine.

**Solution:**
**Answer:** $\sin x = x - \frac{x^3}{6} + \frac{x^5}{120} - \dots$ and $\cos x = 1 - \frac{x^2}{2} + \frac{x^4}{24} - \dots$.

---

## Card 10
- **Type:** application
- **Difficulty:** hard
- **Tags:** [parameters, continuity, limits]
- **Source:** "Example 4: Finding Unknown Parameters Using Taylor Expansions"

**Front:**
In Example 4, when evaluating $\lim_{x \to 0^-} \frac{a(1 - x \sin x) + b \cos x + 5}{x^2} = 3$, why must the constant term of the numerator expansion equal zero?

**Hint:**
What happens to a non-zero constant divided by $x^2$ as $x \to 0$?

**Solution:**
**Answer:** If the constant term were non-zero (e.g., $K$), $\lim_{x \to 0^-} \frac{K}{x^2} = \pm\infty$, making the limit infinite rather than the finite value $3$.

---

## Card 11
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [exponential-limits, indeterminate-forms, continuity]
- **Source:** "Example 4: Finding Unknown Parameters Using Taylor Expansions"

**Front:**
When evaluating $\lim_{x \to 0^+} \left(1 + \frac{cx + dx^3}{x^2}\right)^{1/x} = 3$, what condition on $c$ is required for the limit to yield a finite non-zero exponential form like $e^d$?

**Hint:**
Simplify the exponent fraction inside the base before taking the limit as $x \to 0^+$.

**Solution:**
**Answer:** We rewrite the base as $1 + \frac{c}{x} + dx$. For the limit of $(1 + \text{base})^ {1/x}$ to resolve to $e^d$ rather than exploding, we must have $c = 0$, reducing the base to $1 + dx$.

---

## Card 12
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [discontinuity, classification, limits]
- **Source:** "Graphical Interpretation and Types of Discontinuity"

**Front:**
Define an **infinite discontinuity** at $x = a$ in terms of one-sided limits.

**Hint:**
What happens to the graph's height as $x$ approaches $a$ from either the left or the right?

**Solution:**
**Answer:** An infinite discontinuity occurs when at least one of the one-sided limits ($\text{LHL}$ or $\text{RHL}$) approaches $\infty$ or $-\infty$ (e.g., both branches shoot upward along a vertical asymptote).

---

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [rational-irrational, dirichlet, continuity]
- **Source:** "Example 5: Continuity of a Rational-Irrational Piecewise Function"

**Front:**
Consider $f(x) = x$ for $x \in \mathbb{Q}$ and $-x$ for $x \notin \mathbb{Q}$. Why does the limit $\lim_{x \to a} f(x)$ fail to exist for any non-zero real number $a \neq 0$?

**Hint:**
Every neighborhood of $a$ contains both rational and irrational numbers. What do their respective limits yield?

**Solution:**
**Answer:** Approaching $a$ through rational numbers yields limit $a$, while approaching $a$ through irrational numbers yields limit $-a$. Since $a \neq -a$ for $a \neq 0$, the general limit does not exist.

---

## Card 14
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [isolated-points, common-mistakes, domain]
- **Source:** "Common Mistakes and JEE Traps"

**Front:**
A student claims that if a domain consists of isolated points, we can test continuity using standard LHL and RHL limits. Why is this reasoning incorrect?

**Hint:**
Can you take a limit as $h \to 0$ if there are no adjacent points in the domain?

**Solution:**
**Answer:** LHL and RHL require an open interval around $a$ belonging to the domain so $x$ can approach $a$ continuously from both sides; isolated points have no such neighborhood, making point continuity vacuously true by definition.

---

## Card 15
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [quick-check, jump-discontinuity, formulas]
- **Source:** "Quick Check (Try It Yourself) - Question 1"

**Front:**
If $\text{LHL} = 4$, $\text{RHL} = 4$, and $f(a) = 7$, what specific type of discontinuity is present at $x = a$?

**Hint:**
Compare the existence of the limit with the value of $f(a)$.

**Solution:**
**Answer:** A **removable discontinuity**, because $\lim_{x \to a} f(x) = 4$ exists finitely, but $\lim_{x \to a} f(x) \neq f(a)$ ($4 \neq 7$).

---

## Card 16
- **Type:** application
- **Difficulty:** hard
- **Tags:** [taylor-expansion, coefficients, problem-solving]
- **Source:** "Example 4: Finding Unknown Parameters Using Taylor Expansions"

**Front:**
In Example 4, after establishing $a + b + 5 = 0$ and $-a - b/2 = 3$, what are the exact resulting values of $a$ and $b$?

**Hint:**
Solve the simultaneous linear equations in $a$ and $b$.

**Solution:**
**Answer:** $a = -1$ and $b = -4$.

---

## Card 17
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [flowcharts, continuity-test, algorithm]
- **Source:** "Formal Definition at $x = a$"

**Fresh Asset Check:** None (Mermaid flowchart used in lesson text, no PNG asset in `assets/`).

**Front:**
According to the algorithmic flowchart for testing continuity at $x = a$, what is the very first check performed before evaluating limits?

**Hint:**
Check whether the point $x = a$ belongs to a fundamental set associated with the function.

**Solution:**
**Answer:** Check whether $x = a$ is in the **Domain of $f$**. If not, continuity at $x = a$ cannot be discussed.

---

## Card 18
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-derived, multiple-choice, continuity-tests]
- **Source:** "cap-3 (Quiz Rephrase)"

**Front:**
A function $f(x)$ has left limit $2$, right limit $5$, and $f(a) = 3$. Based on standard discontinuity classification, what graph feature does this represent?

**Hint:**
Review the correspondence between unequal one-sided limits and intermediate function values (Figure 4).

**Solution:**
**Answer:** A **jump discontinuity** where $f(a)$ lies strictly between the unequal left and right limits ($\text{LHL} < f(a) < \text{RHL}$).

---

## Card 19
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [continuity, real-analysis, terminology]
- **Source:** "Introduction"

**Front:**
What is the intuitive visual definition of a continuous function when tracing its graph with a pen on paper?

**Hint:**
Think about what happens to the drawing instrument relative to the paper surface.

**Solution:**
**Answer:** The curve can be drawn smoothly from start to finish **without ever lifting the pen** from the paper.

---

## Card 20
- **Type:** application
- **Difficulty:** hard
- **Tags:** [rational-irrational, limits, continuity]
- **Source:** "Example 5: Continuity of a Rational-Irrational Piecewise Function"

**Front:**
For $f(x) = x$ ($x \in \mathbb{Q}$) and $-x$ ($x \notin \mathbb{Q}$), at which exact real point(s) is $f(x)$ continuous, and why?

**Hint:**
Evaluate the condition $a = -a$ derived from rational and irrational limit sequences.

**Solution:**
**Answer:** Continuous **only at $x = 0$**, because at $x = 0$ both rational and irrational limits converge to $0$, matching $f(0) = 0$. For any $a \neq 0$, the limits disagree.
