---
deckId: "jee-mathematics-limits-existence-and-one-sided-limits-deck-01"
lessonId: "jee-mathematics-limits-existence-and-one-sided-limits"
title: "Limits Introduction and Definition Fundamentals"
subject: "Mathematics"
chapter: "Limits"
description: "Covers the fundamental concept of limits, local behavior vs function value, domain independence, and formal limit definitions."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [limits, introduction, local-behavior]
- **Source:** lesson-intro

**Front:** What fundamental aspect of function study distinguishes calculus from algebra and trigonometry regarding input evaluation?
**Hint:** Think about whether algebra evaluates at a fixed point or studies the neighborhood.
**Solution:**
**Answer:**
1. Algebra and trigonometry evaluate functions at a specific, fixed input.
2. Calculus studies how a function $f(x)$ behaves *near* a point.
3. Limits capture this local neighborhood behavior without requiring evaluation at the exact point.

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [limits, definition, finite-limit]
- **Source:** formal-statement

**Front:** In plain English, what does it mean to say that the limit of $f(x)$ as $x$ approaches $a$ equals $L$, denoted $\lim_{x \to a} f(x) = L$?
**Hint:** Consider how close $f(x)$ gets to $L$ when $x$ gets close to $a$.
**Solution:**
**Answer:**
1. It means we can make the output $f(x)$ as close to $L$ as we like.
2. This is achieved by choosing $x$ sufficiently close to $a$ on either side.
3. Crucially, $x$ is never set equal to $a$ during this process, and $L$ must be a finite number.

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [limits, domain, function-value]
- **Source:** formal-statement

**Front:** Must a function $f(x)$ be defined at $x = a$ for the limit $\lim_{x \to a} f(x)$ to exist and equal $L$?
**Hint:** Recall the two critical conditions built into the definition of a limit regarding the point $a$.
**Solution:**
**Answer:**
1. No, $f(x)$ does not have to be defined at $x = a$.
2. The definition only requires $f(x)$ to be defined on an open interval *around* $a$ (except possibly at $a$ itself).
3. Even if $f(a)$ exists, its value has zero effect on the limit.

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [limits, lhl, left-hand-limit]
- **Source:** lhl-rhl-definitions

**Front:** What is the symbolic definition of the Left Hand Limit (LHL) of $f(x)$ as $x$ approaches $a$ using a small positive displacement $h \to 0$?
**Hint:** Approaching from the left means subtracting a small positive quantity from $a$.
**Solution:**
**Answer:**
1. Symbolically, the left-hand limit is written as $\lim_{x \to a^-} f(x)$.
2. Using $h \to 0$ ($h > 0$), it is expressed as $\lim_{h \to 0} f(a - h)$.
3. This evaluates the function values as $x$ increases toward $a$ from values less than $a$.

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [limits, rhl, right-hand-limit]
- **Source:** lhl-rhl-definitions

**Front:** What is the symbolic definition of the Right Hand Limit (RHL) of $f(x)$ as $x$ approaches $a$ using a small positive displacement $h \to 0$?
**Hint:** Approaching from the right means adding a small positive quantity to $a$.
**Solution:**
**Answer:**
1. Symbolically, the right-hand limit is written as $\lim_{x \to a^+} f(x)$.
2. Using $h \to 0$ ($h > 0$), it is expressed as $\lim_{h \to 0} f(a + h)$.
3. This evaluates the function values as $x$ decreases toward $a$ from values greater than $a$.

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [limits, existence-condition, lhl-rhl]
- **Source:** condition-for-existence

**Front:** What is the necessary and sufficient condition for a two-sided limit $\lim_{x \to a} f(x)$ to exist when $f(x)$ is defined on both sides of $a$?
**Hint:** Both one-sided limits must be related in a specific way and possess a particular numerical property.
**Solution:**
**Answer:**
1. The Left Hand Limit must exist: $\lim_{x \to a^-} f(x)$.
2. The Right Hand Limit must exist: $\lim_{x \to a^+} f(x)$.
3. Both must be equal to each other and equal a finite quantity: $\text{LHL} = \text{RHL} = \text{Finite quantity}$.

## Card 7
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [limits, substitution, one-sided-limits]
- **Source:** lhl-rhl-definitions

**Front:** Using the $h$-substitution method ($h \to 0, h > 0$), how do you set up the evaluation of $\lim_{x \to 2^-} f(x)$ for a piecewise function?
**Hint:** Substitute $x = 2 - h$ into the expression for $f(x)$ and take the limit as $h \to 0$.
**Solution:**
**Answer:**
1. Set $x = 2 - h$, where $h$ is a positive infinitesimal ($h > 0$).
2. Substitute into the limit: $\lim_{x \to 2^-} f(x) = \lim_{h \to 0} f(2 - h)$.
3. Evaluate the resulting algebraic expression as $h$ approaches $0$ from the right.

## Card 8
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [limits, substitution, right-hand-limit]
- **Source:** lhl-rhl-definitions

**Front:** Using the $h$-substitution method ($h \to 0, h > 0$), how do you set up the evaluation of $\lim_{x \to -1^+} f(x)$?
**Hint:** Substitute $x = -1 + h$ where $h > 0$.
**Solution:**
**Answer:**
1. Set $x = -1 + h$, where $h > 0$.
2. Substitute into the limit: $\lim_{x \to -1^+} f(x) = \lim_{h \to 0} f(-1 + h)$.
3. Simplify the expression and take the limit as $h \to 0$.

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [limits, piecewise-functions, discontinuity]
- **Source:** example-1

**Front:** Consider a function $f(x)$ where $f(x) = x$ for $x \in [-1, 0)$ and $f(0) = 1$. What is $\lim_{x \to 0} f(x)$, and how does it relate to $f(0)$?
**Hint:** Check the left and right behaviors near $0$, ignoring the isolated point at $0$.
**Solution:**
**Answer:**
1. As $x \to 0^-$ ($x < 0$), $f(x) = x \to 0$.
2. As $x \to 0^+$ (if defined similarly or continuously approaching), suppose RHL is $0$.
3. Thus $\lim_{x \to 0} f(x) = 0$, which is unequal to $f(0) = 1$. Limit and function value can differ.

## Card 10
- **Type:** application
- **Difficulty:** hard
- **Tags:** [limits, graph-analysis, jump-discontinuity]
- **Source:** example-3

**Front:** In a piecewise graph where $\lim_{x \to 1^-} f(x) = -1$ and $\lim_{x \to 1^+} f(x) = 0$, does $\lim_{x \to 1} f(x)$ exist? Explain why.
**Hint:** Compare the left-hand limit and right-hand limit values at $x = 1$.
**Solution:**
**Answer:**
1. Identify $\text{LHL} = -1$ and $\text{RHL} = 0$.
2. Check the existence condition: $\text{LHL}$ must equal $\text{RHL}$.
3. Since $-1 \neq 0$, the two-sided limit $\lim_{x \to 1} f(x)$ **does not exist** due to a jump discontinuity.

## Card 11
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [limits, domain-endpoints, one-sided-limits]
- **Source:** crucial-rules

**Front:** Contrast the limit requirement for a function defined on **both sides** of $x = a$ versus a function defined **only on one side** (endpoint) of $x = a$.
**Hint:** Do you need both LHL and RHL when the function only exists on a half-interval?
**Solution:**
**Answer:**
1. **Both sides:** Both $\text{LHL}$ and $\text{RHL}$ must exist finitely and be equal for the limit to exist.
2. **One side (endpoint):** Only the single available one-sided limit ($\text{LHL}$ or $\text{RHL}$) is required to exist finitely.
3. Therefore, endpoint limits require only one-sided verification.

## Card 12
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [limits, inequality, limit-vs-value]
- **Source:** common-mistakes

**Front:** Compare the role of $x = a$ in evaluating $\lim_{x \to a} f(x)$ versus evaluating $f(a)$.
**Hint:** Think about whether the limit cares about what happens *at* $x = a$ or *near* $x = a$.
**Solution:**
**Answer:**
1. **Limit ($\lim_{x \to a} f(x)$):** Requires $x \neq a$. It evaluates the target $y$-value as $x$ gets arbitrarily close to $a$ from the neighborhood.
2. **Function value ($f(a)$):** Evaluates the exact output at the precise point $x = a$.
3. They are logically independent; one can exist without the other or have completely different values.

## Card 13
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [limits, common-mistakes, hole-at-point]
- **Source:** common-mistakes

**Front:** **JEE Trap:** A student claims that if a graph has an isolated hole at $x = a$ with a solid dot above it at $y = 1$, the limit $\lim_{x \to a} f(x)$ must equal $1$. Why is this wrong?
**Hint:** Remember the definition of approaching $a$: $x$ is never equal to $a$.
**Solution:**
**Answer:**
1. The solid dot at $y = 1$ defines $f(a) = 1$.
2. The limit depends strictly on the path values as $x$ approaches $a$ ($x \neq a$), which are given by the height of the hole, not the dot.
3. The limit equals the $y$-value of the hole, which could be $0$ or another number, ignoring $f(a)$.

## Card 14
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [limits, infinity, non-existence]
- **Source:** common-mistakes

**Front:** **JEE Trap:** A student evaluates $\lim_{x \to 6^-} f(x) = -\infty$ and concludes "the limit exists and equals $-\infty$." What is the error in this statement?
**Hint:** Is $-\infty$ a finite quantity? What does the definition of limit require for $L$?
**Solution:**
**Answer:**
1. The definition of a limit strictly requires $L$ to be a **finite** number.
2. The symbol $-\infty$ merely describes unbounded downward behavior along a vertical asymptote.
3. Because $-\infty$ is not finite, the limit **does not exist**.

## Card 15
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [limits, flowchart, algorithm]
- **Source:** condition-for-existence

**Front:** According to the limit existence flowchart, what immediate conclusion is drawn if a function is defined on both sides of $a$, but $\text{LHL} \neq \text{RHL}$?
**Hint:** Check the binary branch for equality of one-sided limits.
**Solution:**
**Answer:**
1. Follow the path: Function defined on both sides $\to$ Compute LHL and RHL $\to$ Check if $\text{LHL} = \text{RHL} = \text{finite}$.
2. If $\text{LHL} \neq \text{RHL}$, the condition fails.
3. Conclusion: The limit **does not exist**.

## Card 16
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [limits, practice, mcq-rephrase]
- **Source:** quiz-adaptation

**Front:** Which of the following conditions guarantees that $\lim_{x \to c} g(x)$ exists for a function defined on an open interval containing $c$?
**Options:**\nA) $g(c)$ is defined and equals $5$\nB) $\lim_{x \to c^-} g(x) = \lim_{x \to c^+} g(x) = L \in \mathbb{R}$\nC) $\lim_{x \to c^-} g(x) = \infty$\nD) $g(x)$ is continuous at $c$
**Hint:** Look for the twin requirements of equality and finiteness for one-sided limits.
**Solution:**
**Answer:**
1. Option B states that both one-sided limits are equal to a real finite number $L$.
2. Options A and D impose unnecessary conditions on $g(c)$ or continuity.
3. Option C involves infinity, which is not a finite quantity.
4. **Correct Answer:** B.

## Card 17
- **Type:** application
- **Difficulty:** hard
- **Tags:** [limits, inverse-trig, domain-endpoint]
- **Source:** example-4

**Front:** Why does $\lim_{x \to 1} \cos^{-1}(x)$ evaluate successfully to $0$ even though $\cos^{-1}(x)$ is not defined for $x > 1$?
**Hint:** Consider the domain of $\cos^{-1}(x)$ and the rule for domain endpoints.
**Solution:**
**Answer:**
1. The domain of $\cos^{-1}(x)$ is $[-1, 1]$.
2. At $x = 1$, the function is defined only on the left side ($x \le 1$).
3. By the endpoint rule, the one-sided limit $\lim_{x \to 1^-} \cos^{-1}(x) = 0$ is sufficient to establish existence.

## Card 18
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [limits, summary-table, definition-review]
- **Source:** quick-formula-summary

**Front:** Fill in the blank for the two-sided limit requirement: $\lim_{x \to a} f(x) = L$ requires $f(x)$ to be defined on an open interval about $a$ (except possibly at $a$), $L$ must be finite, and $x$ must satisfy $x$ ___ $a$.
**Hint:** Does $x$ ever equal $a$ in a limit?
**Solution:**
**Answer:**
1. The blank is filled by "$x \neq a$".
2. The limit process strictly evaluates $x$ arbitrarily close to $a$ without ever touching $a$.

## Card 19
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [limits, geometric-application, tangents]
- **Source:** lesson-intro

**Front:** What direct geometric application does the concept of a limit have on the graph of a function $f(x)$?
**Hint:** What foundational calculus object is defined using secant line limits?
**Solution:**
**Answer:**
1. Limits are used to define **tangent lines** to the graphs of functions.
2. This geometric definition of tangent slopes leads directly to the definition of the **derivative**.

## Card 20
- **Type:** application
- **Difficulty:** medium
- **Tags:** [limits, comprehensive, piecewise]
- **Source:** example-5

**Front:** If a piecewise function $f(x)$ has $\lim_{x \to 2^-} f(x) = 3$ and $\lim_{x \to 2^+} f(x) = 3$, what is $\lim_{x \to 2} f(x)$?
**Hint:** Apply the fundamental existence theorem for limits.
**Solution:**
**Answer:**
1. Check LHL: $3$ (finite).
2. Check RHL: $3$ (finite).
3. Since $\text{LHL} = \text{RHL} = 3$, the limit exists and $\lim_{x \to 2} f(x) = 3$.
