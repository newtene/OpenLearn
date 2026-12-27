---
deckId: "jee-mathematics-continuity-continuity-in-an-interval-and-algebra-deck-01"
lessonId: "jee-mathematics-continuity-continuity-in-an-interval-and-algebra"
title: "Continuity in Intervals & Algebra of Continuous Functions - Deck 1"
subject: "Mathematics"
chapter: "Continuity"
description: "Core flashcards covering continuity on open and closed intervals, right and left continuity, standard functions in their domains, algebra of continuous functions, and composite function continuity."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [intervals, open-interval, continuity]
- **Source:** lesson-notes

**Front:** What is the formal definition of continuity of a function $f(x)$ on an open interval $(a, b)$?

**Hint:** Think about what condition must hold at every interior point $c$ of the interval without worrying about endpoints.

**Solution:**
**Answer:** A function $f(x)$ is continuous on $(a, b)$ if it is continuous at every single point $c \in (a, b)$, meaning $\lim_{x \to c^-} f(x) = \lim_{x \to c^+} f(x) = f(c) = \text{finite quantity}$ for all $c \in (a, b)$.

---

## Card 2
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [intervals, closed-interval, endpoints]
- **Source:** lesson-notes

**Front:** What three conditions must be satisfied for a function $f(x)$ to be continuous on a closed interval $[a, b]$?

**Hint:** Consider what happens at interior points as well as right at the left and right boundaries $x = a$ and $x = b$.

**Solution:**
**Answer:** 1) $f$ is continuous on the open interval $(a, b)$; 2) $f$ is right-continuous at $x = a$ ($\lim_{x \to a^+} f(x) = f(a)$); 3) $f$ is left-continuous at $x = b$ ($\lim_{x \to b^-} f(x) = f(b)$).

---

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [closed-interval, left-endpoint, right-continuity]
- **Source:** lesson-notes

**Front:** At the left endpoint $x = a$ of a closed interval $[a, b]$, what specific one-sided limit condition defines right-continuity?

**Hint:** Since values of $x < a$ are outside the interval, which direction must $x$ approach $a$ from?

**Solution:**
**Answer:** $\lim_{x \to a^+} f(x) = f(a) = \text{finite quantity}$, meaning $x$ approaches $a$ from within the interval $[a, b]$.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [closed-interval, right-endpoint, left-continuity]
- **Source:** lesson-notes

**Front:** At the right endpoint $x = b$ of a closed interval $[a, b]$, what specific one-sided limit condition defines left-continuity?

**Hint:** Since values of $x > b$ are outside the interval, which direction must $x$ approach $b$ from?

**Solution:**
**Answer:** $\lim_{x \to b^-} f(x) = f(b) = \text{finite quantity}$, meaning $x$ approaches $b$ from within the interval $[a, b]$.

---

## Card 5
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [interval-continuity, geometry, closed-interval]
- **Source:** lesson-notes
- **Asset:** assets/closed-interval-range.webp

**Front:** When visualizing a continuous function on a closed interval $[a, b]$ as shown in the diagram, why are one-sided limits sufficient at the exact endpoints $x = a$ and $x = b$?

**Hint:** The graph does not exist outside the domain $[a, b]$.

**Solution:**
**Answer:** Because the function domain terminates at $a$ and $b$, no two-sided neighborhood exists outside the interval, so continuity at the boundaries is defined entirely by approaching from the interior side.

---

## Card 6
- **Type:** application
- **Difficulty:** medium
- **Tags:** [piecewise-function, interval-continuity, endpoints]
- **Source:** lesson-notes

**Front:** For $f(x) = 2x + 3$ on $-2 \le x < 0$ and $x^2 + 3$ on $0 \le x < 3$, how do you verify right-continuity at the left boundary $x = -2$?

**Hint:** Compute the right-hand limit as $x \to -2^+$ and compare it to $f(-2)$.

**Solution:**
**Answer:** $\lim_{x \to -2^+} (2x + 3) = 2(-2) + 3 = -1$, and $f(-2) = -1$. Since limit equals function value, $f$ is right-continuous at $x = -2$.

---

## Card 7
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [standard-functions, domain, continuity]
- **Source:** lesson-notes

**Front:** What is the fundamental property of standard elementary functions (polynomials, trigonometric, exponential, and logarithmic functions) regarding continuity?

**Hint:** Do you ever need to check limits from scratch for a polynomial or exponential?

**Solution:**
**Answer:** Every standard elementary function is continuous at every single point belonging to its natural domain.

---

## Card 8
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [domains, trigonometric-functions, tangent]
- **Source:** lesson-notes

**Front:** Contrast the domains of continuity for $\sin x$ versus $\tan x$. Why are they different?

**Hint:** Think about where the denominator of $\tan x = \frac{\sin x}{\cos x}$ vanishes.

**Solution:**
**Answer:** $\sin x$ is continuous on all of $\mathbb{R}$ because its domain is $\mathbb{R}$. $\tan x$ is continuous on $\mathbb{R} - \left\{(2n+1)\frac{\pi}{2} : n \in \mathbb{Z}\right\}$ because it is undefined where $\cos x = 0$.

---

## Card 9
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [domains, logarithmic-functions, exponential-functions]
- **Source:** lesson-notes

**Front:** Compare the domain of continuity for $e^x$ versus $\ln x$.

**Hint:** What are the valid input ranges for exponential vs logarithmic functions?

**Solution:**
**Answer:** $e^x$ is continuous on all of $\mathbb{R}$ (domain is $(-\infty, \infty)$), whereas $\ln x$ is continuous only on $(0, \infty)$ because negative numbers and zero are outside its domain.

---

## Card 10
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [algebra-of-continuity, sum-rule, difference-rule]
- **Source:** lesson-notes

**Front:** State the sum and difference rules in the algebra of continuous functions at $x = c$.

**Hint:** If $f$ and $c$ are continuous, what happens to their linear combination?

**Solution:**
**Answer:** If $f(x)$ and $g(x)$ are continuous at $x = c$, then $F(x) = f(x) \pm g(x)$ is continuous at $x = c$, with $\lim_{x \to c} [f(x) \pm g(x)] = f(c) \pm g(c)$.

---

## Card 11
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [algebra-of-continuity, scalar-multiple, product-rule]
- **Source:** lesson-notes

**Front:** State the scalar multiple and product rules for continuous functions at $x = c$.

**Hint:** Multiplying by a constant $K$ or by another continuous function $g(x)$.

**Solution:**
**Answer:** If $f(x)$ and $g(x)$ are continuous at $x = c$ and $K \in \mathbb{R}$, then $K f(x)$ and $f(x)g(x)$ are continuous at $x = c$, with values $K f(c)$ and $f(c)g(c)$ respectively.

---

## Card 12
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [algebra-of-continuity, quotient-rule, denominator]
- **Source:** lesson-notes

**Front:** What is the crucial requirement for the quotient rule of continuous functions when combining $f(x)$ and $g(x)$ at $x = c$?

**Hint:** Division by zero is undefined.

**Solution:**
**Answer:** $\frac{f(x)}{g(x)}$ is continuous at $x = c$ provided that both $f$ and $g$ are continuous at $x = c$ **and** $g(c) \neq 0$.

---

## Card 13
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [proof, limit-laws, algebra-of-continuity]
- **Source:** lesson-notes

**Front:** Outline the step-by-step derivation proving that the product of two continuous functions $f(x)g(x)$ is continuous at $x = c$.

**Hint:** Use the limit product law $\lim (fg) = (\lim f)(\lim g)$.

**Solution:**
**Answer:** Since $f$ and $g$ are continuous at $c$, $\lim_{x \to c} f(x) = f(c)$ and $\lim_{x \to c} g(x) = g(c)$. By the limit product law: $\lim_{x \to c} [f(x)g(x)] = (\lim f)(\lim g) = f(c)g(c)$, matching the function value at $c$.

---

## Card 14
- **Type:** application
- **Difficulty:** medium
- **Tags:** [rational-functions, domain-analysis, continuity]
- **Source:** lesson-notes

**Front:** Determine the set of points where the rational function $h(x) = \frac{x^2 + 1}{x^2 - 5x + 6}$ is continuous.

**Hint:** Find where the denominator polynomial equals zero.

**Solution:**
**Answer:** Set denominator $x^2 - 5x + 6 = 0 \implies (x - 2)(x - 3) = 0 \implies x = 2, 3$. Since numerator and denominator are continuous everywhere, $h(x)$ is continuous on $\mathbb{R} - \{2, 3\}$.

---

## Card 15
- **Type:** application
- **Difficulty:** hard
- **Tags:** [composite-functions, domain-restriction, continuity]
- **Source:** lesson-notes

**Front:** If $f(x) = \frac{x+1}{x-1}$ and $g(x) = \frac{1}{x-2}$, why is the composite function $(f \circ g)(x)$ discontinuous at $x = 3$?

**Hint:** Evaluate $g(3)$ and check if it lands in the forbidden domain of $f$.

**Solution:**
**Answer:** At $x = 3$, $g(3) = \frac{1}{3-2} = 1$. Since $f(u)$ is undefined at $u = 1$, $g(3)$ falls outside the domain of $f$, making $f(g(3))$ undefined and discontinuous at $x = 3$.

---

## Card 16
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [algebraic-cancellation, composite-continuity, common-mistakes]
- **Source:** lesson-notes

**Front:** When simplifying $(f \circ g)(x)$ for $f(x) = \frac{x+1}{x-1}$ and $g(x) = \frac{1}{x-2}$ to $\frac{x-1}{3-x}$, why must $x = 2$ still be excluded from the domain of continuity?

**Hint:** Algebraic cancellation does not restore points where the inner function is undefined.

**Solution:**
**Answer:** Although algebraic cancellation removes $x-2$ from the denominator of the simplified fraction, $x = 2$ is outside the domain of the inner function $g(x) = \frac{1}{x-2}$, so $g(2)$ does not exist.

---

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [piecewise-functions, polynomial-branches, junction-points]
- **Source:** lesson-notes

**Front:** Why is it a trap to assume a piecewise function constructed entirely from polynomial formulas is continuous everywhere on $\mathbb{R}$?

**Hint:** Polynomials are continuous on their open intervals, but what happens across boundaries?

**Solution:**
**Answer:** Each polynomial branch is continuous only on its open interval. A junction point where branches meet can have a jump or break unless LHL equals RHL and function value explicitly at that junction.

---

## Card 18
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [endpoint-continuity, interval-types, limits]
- **Source:** lesson-notes

**Front:** Compare how continuity is verified at an interior point $c \in (a, b)$ versus an endpoint $a$ of a closed interval $[a, b]$.

**Hint:** Two-sided limit vs one-sided limit.

**Solution:**
**Answer:** At an interior point $c$, continuity requires a two-sided limit matching the function value ($\lim_{x \to c} f(x) = f(c)$). At the left endpoint $a$ of $[a, b]$, it requires only a right-hand limit matching $f(a)$ ($\lim_{x \to a^+} f(x) = f(a)$).

---

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [jump-discontinuity, piecewise-graph, visual-analysis]
- **Source:** lesson-notes
- **Asset:** assets/jump-discontinuity.webp

**Front:** Looking at the jump discontinuity graph in the lesson, what algebraic condition fails at the junction point $x = -2$ for the four-branch function?

**Hint:** Compare left-hand limit and right-hand limit at $x = -2$.

**Solution:**
**Answer:** $\lim_{x \to -2^-} f(x) = 1$ while $\lim_{x \to -2^+} f(x) = -1$. Because the left-hand limit does not equal the right-hand limit, the limit does not exist at $x = -2$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [closed-interval, multiple-choice, practice]
- **Source:** lesson-notes

**Front:** A function $f(x)$ is defined on $[1, 5]$. Which condition is NOT required for $f(x)$ to be continuous on $[1, 5]$?

**Hint:** Check whether continuity at endpoints requires two-sided limits or one-sided limits.

**Solution:**
**Answer:** $\lim_{x \to 1^-} f(x) = f(1)$ is NOT required because $x < 1$ lies outside the closed interval $[1, 5]$; only right-continuity at $1$ ($\lim_{x \to 1^+} f(x) = f(1)$) is needed.
