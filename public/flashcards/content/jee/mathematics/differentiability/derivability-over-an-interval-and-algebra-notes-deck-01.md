---
deckId: "jee-mathematics-differentiability-derivability-over-an-interval-and-algebra-notes-deck-01"
lessonId: "jee-mathematics-differentiability-derivability-over-an-interval-and-algebra-notes"
title: "Derivability Over an Interval and Non-Differentiable Combinations Deck 1"
subject: "Mathematics"
chapter: "Differentiability"
description: "Flashcards covering derivability on open and closed intervals, algebra of differentiable functions, and non-differentiable combinations."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [intervals, open-interval, differentiability]
- **Source:** notes

**Front:** What is the formal definition of a function $f(x)$ being differentiable over an open interval $(a, b)$?

**Hint:** Think about what condition must hold at every single interior point inside the open interval.

**Solution:**
**Answer:** A function $f(x)$ is differentiable over $(a, b)$ if it is differentiable at **every** point $c \in (a, b)$.
1. For every interior point $c$, both one-sided limits $Lf'(c)$ and $Rf'(c)$ must exist and be finite.
2. Mathematically, $Lf'(c) = Rf'(c) = \text{finite}$ for all $c \in (a, b)$.
3. Geometrically, every interior point must possess a unique, non-vertical tangent line.

## Card 2
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [intervals, closed-interval, endpoints]
- **Source:** notes

**Front:** What are the three required conditions for a function $f(x)$ to be differentiable over a closed interval $[a, b]$?

**Hint:** Consider interior points and what happens uniquely at the two boundaries $a$ and $b$.

**Solution:**
**Answer:** A function $f(x)$ is differentiable over $[a, b]$ if:
1. $f(x)$ is differentiable at every interior point $c \in (a, b)$.
2. The right-hand derivative at the left endpoint exists and is finite: $Rf'(a) = \lim_{h \to 0^+} \frac{f(a+h)-f(a)}{h} < \infty$.
3. The left-hand derivative at the right endpoint exists and is finite: $Lf'(b) = \lim_{h \to 0^+} \frac{f(b-h)-f(b)}{-h} < \infty$.

## Card 3
- **Type:** definition
- **Difficulty:** hard
- **Tags:** [algebra, product-rule, non-differentiable]
- **Source:** notes

**Front:** How can the product of a differentiable function $f(x)$ and a non-differentiable function $g(x)$ still be differentiable at $x = a$?

**Hint:** Look at what value $f(a)$ must take to nullify the corner of $g(x)$ in the difference quotient limit.

**Solution:**
**Answer:** When $f(a) = 0$ and $g(x)$ is continuous or bounded near $x = a$.
1. The factor $f(x)$ approaches zero fast enough at $x = a$.
2. This pulls the difference quotient limit to zero from both the left and right sides.
3. Classic example: $f(x) = x$ (differentiable, $f(0)=0$) and $g(x) = |x|$ (non-differentiable at $0$) yield $h(x) = x|x|$, which is differentiable at $x = 0$.

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [derivatives, limits, left-hand-derivative, right-hand-derivative]
- **Source:** notes

**Front:** Write the limit formulas for the left-hand derivative $Lf'(c)$ and right-hand derivative $Rf'(c)$ at an interior point $c$.

**Hint:** Use a positive increment $h \to 0^+$ approaching $c$ from below and above.

**Solution:**
**Answer:** The one-sided derivative formulas are:
1. Left-hand derivative: 
$$Lf'(c) = \lim_{h \to 0^+} \frac{f(c - h) - f(c)}{-h}$$
2. Right-hand derivative: 
$$Rf'(c) = \lim_{h \to 0^+} \frac{f(c + h) - f(c)}{h}$$
3. Differentiability requires $Lf'(c) = Rf'(c)$ and both must be finite real numbers.

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [endpoints, right-hand-derivative, closed-interval]
- **Source:** notes

**Front:** What is the exact formula and direction for testing differentiability at the left endpoint $x = a$ of a closed interval $[a, b]$?

**Hint:** You cannot approach $a$ from the left because points to the left are outside $[a, b]$.

**Solution:**
**Answer:** We compute the right-hand derivative at $x = a$:
1. Formula: 
$$Rf'(a) = \lim_{h \to 0^+} \frac{f(a + h) - f(a)}{h}$$
2. Direction: $h$ approaches $0$ from the positive side only, moving rightward into the interval.
3. Condition: This limit must exist and be a finite number.

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [endpoints, left-hand-derivative, closed-interval]
- **Source:** notes

**Front:** What is the exact formula and direction for testing differentiability at the right endpoint $x = b$ of a closed interval $[a, b]$?

**Hint:** You cannot approach $b$ from the right because points to the right are outside $[a, b]$.

**Solution:**
**Answer:** We compute the left-hand derivative at $x = b$:
1. Formula: 
$$Lf'(b) = \lim_{h \to 0^+} \frac{f(b - h) - f(b)}{-h}$$
2. Direction: $h$ approaches $0$ from the positive side, moving leftward from $b$ inside the interval.
3. Condition: This limit must exist and be a finite number.

## Card 7
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [algebra, sum, product, differentiability]
- **Source:** notes

**Front:** If both $f(x)$ and $g(x)$ are differentiable at $x = a$, what can be stated about the combinations $f(x) \pm g(x)$ and $f(x)g(x)$ at $x = a$?

**Hint:** Standard algebraic operations preserve differentiability when individual components are smooth.

**Solution:**
**Answer:** They are always differentiable at $x = a$.
1. Sum/Difference rule: $(f \pm g)'(a) = f'(a) \pm g'(a)$ (always exists and is finite).
2. Product rule: $(fg)'(a) = f'(a)g(a) + f(a)g'(a)$ (always exists and is finite).
3. No exceptions occur when both constituent functions are differentiable at the point.

## Card 8
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [algebra, quotient, differentiability]
- **Source:** notes

**Front:** Under what exact condition is the quotient $\frac{f(x)}{g(x)}$ guaranteed to be differentiable at $x = a$, assuming $f$ and $g$ are differentiable at $x = a$?

**Hint:** Look at the denominator value at $x = a$.

**Solution:**
**Answer:** The quotient is differentiable at $x = a$ provided:
1. $g(a) \neq 0$.
2. Formula: 
$$\left(\frac{f}{g}\right)'(a) = \frac{f'(a)g(a) - f(a)g'(a)}{[g(a)]^2}$$
3. If $g(a) = 0$, the function is undefined at $x = a$, hence neither continuous nor differentiable there.

## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [derivation, endpoints, vertical-tangent]
- **Source:** notes

**Front:** Derive the right-hand derivative $Rf'(0)$ for $f(x) = x^{2/3}$ to test its differentiability at the left endpoint $x = 0$.

**Hint:** Substitute $f(0) = 0$ into the $Rf'(0)$ limit definition with $h \to 0^+$.

**Solution:**
**Answer:** Derivation of $Rf'(0)$:
1. Limit setup: 
$$Rf'(0) = \lim_{h \to 0^+} \frac{(0 + h)^{2/3} - 0}{h}$$
2. Simplify the exponent fraction: 
$$\lim_{h \to 0^+} \frac{h^{2/3}}{h} = \lim_{h \to 0^+} \frac{1}{h^{1/3}}$$
3. Evaluate limit: As $h \to 0^+$, $\frac{1}{h^{1/3}} \to +\infty$.
4. Conclusion: Since the limit is infinite (vertical tangent at origin), $f(x) = x^{2/3}$ is not differentiable at $x = 0$.

## Card 10
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [derivation, sandwich-theorem, derivative-continuity]
- **Source:** notes

**Front:** Derive $f'(0)$ for $f(x) = x^2 \sin(1/x)$ (for $x \neq 0$) and $f(0) = 0$ using the derivative limit definition.

**Hint:** Set up the difference quotient at $x = 0$ and use the Sandwich Theorem.

**Solution:**
**Answer:** Derivation of $f'(0)$:
1. Difference quotient at $x = 0$: 
$$f'(0) = \lim_{h \to 0} \frac{h^2 \sin(1/h) - 0}{h}$$
2. Cancel $h$: 
$$f'(0) = \lim_{h \to 0} h \sin\left(\frac{1}{h}\right)$$
3. Apply Sandwich Theorem: Since $-|h| \le h\sin(1/h) \le |h|$ and $\lim_{h \to 0} |h| = 0$, the limit is $0$.
4. Conclusion: $f'(0) = 0$, so $f(x)$ is differentiable at $x = 0$.

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [intervals, application, differentiability-test]
- **Source:** notes

**Front:** Test whether $f(x) = x^{2/3}$ is differentiable on the closed interval $[1, 2]$.

**Hint:** Check interior differentiability on $(1, 2)$ and endpoint one-sided derivatives at $x=1$ and $x=2$.

**Solution:**
**Answer:** Test results for $[1, 2]$:
1. Interior derivative: For $x \in (1, 2)$, $f'(x) = \frac{2}{3x^{1/3}}$, which is finite everywhere in $(1, 2)$.
2. Left endpoint ($x = 1$): $Rf'(1) = \frac{2}{3(1)^{1/3}} = \frac{2}{3}$ (finite).
3. Right endpoint ($x = 2$): $Lf'(2) = \frac{2}{3(2)^{1/3}}$ (finite).
4. Conclusion: Since interior points are differentiable and both endpoint one-sided derivatives are finite, $f(x)$ is differentiable on $[1, 2]$.

## Card 12
- **Type:** application
- **Difficulty:** hard
- **Tags:** [piecewise, exponential, points-of-non-differentiability]
- **Source:** notes

**Front:** How many points of non-differentiability does $f(x) = e^{-|x|}$ (-5 < x < 0), $-e^{-|x-1|} + e^{-1} + 1$ ($0 \le x < 2$), and $e^{-|x-2|}$ ($2 \le x < 4$) have on $(-5, 4)$?

**Hint:** Remove modulus bars per sub-interval and test continuity and one-sided derivatives at boundary points $x = 0, 1, 2$.

**Solution:**
**Answer:** Exactly 3 points of non-differentiability.
1. Continuity: $f(x)$ is continuous at $x = 0, 1, 2$ (LHL = RHL = value).
2. At $x = 0$: $Lf'(0) = 1 \neq -e^{-1} = Rf'(0)$ (non-differentiable).
3. At $x = 1$: $Lf'(1) = -1 \neq 1 = Rf'(1)$ (non-differentiable).
4. At $x = 2$: $Lf'(2) = e^{-1} \neq -1 = Rf'(2)$ (non-differentiable). Total = 3 points ($x = 0, 1, 2$).

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [implicit-functions, application, non-differentiability]
- **Source:** notes

**Front:** If $2x + 3|y| = 4y$, find the number of points where $y = f(x)$ is non-differentiable.

**Hint:** Split into cases for $y \ge 0$ and $y < 0$ to write $y$ explicitly as a function of $x$.

**Solution:**
**Answer:** Exactly 1 point of non-differentiability.
1. Case $y \ge 0$: $2x + 3y = 4y \implies y = 2x$ (valid for $x \ge 0$).
2. Case $y < 0$: $2x - 3y = 4y \implies y = \frac{2x}{7}$ (valid for $x < 0$).
3. Piecewise form: $f(x) = 2x$ ($x \ge 0$) and $\frac{2x}{7}$ ($x < 0$).
4. At $x = 0$, $f$ is continuous, but $Lf'(0) = \frac{2}{7} \neq 2 = Rf'(0)$, yielding 1 point of non-differentiability at $x = 0$.

## Card 14
- **Type:** application
- **Difficulty:** hard
- **Tags:** [greatest-integer, fractional-part, simplification]
- **Source:** notes

**Front:** How many points of non-differentiability does $g(x) = [x^2]\{\cos^2 4x\} + \{x^2\}[\cos^2 4x] + x^2\sin^2 4x + [x^2][\cos^2 4x] + \{x^2\}\{\cos^2 4x\}$ have in $(-50, 50)$?

**Hint:** Group terms using the identity $u = [u] + \{u\}$ before counting any jump points.

**Solution:**
**Answer:** Exactly 0 points of non-differentiability.
1. Grouping: Factor $[x^2] + \{x^2\} = x^2$ and $[\cos^2 4x] + \{\cos^2 4x\} = 1$.
2. Simplification: $g(x) = x^2(\cos^2 4x + \sin^2 4x) = x^2$.
3. Since $g(x) = x^2$ is a smooth polynomial, it is differentiable everywhere in $(-50, 50)$.
4. Total non-differentiable points = $0$.

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [open-interval, closed-interval, comparison]
- **Source:** notes

**Front:** What is the primary difference in requirements when testing differentiability over an open interval $(a, b)$ versus a closed interval $[a, b]$?

**Hint:** Think about what checking the boundaries requires.

**Solution:**
**Answer:** Endpoint inclusion and one-sided derivative checks.
1. Open interval $(a, b)$: Only interior points $c \in (a, b)$ are tested; no endpoints exist, so no one-sided endpoint limits are needed.
2. Closed interval $[a, b]$: Requires interior differentiability on $(a, b)$ **plus** finite right-hand derivative at $x = a$ and finite left-hand derivative at $x = b$.

## Card 16
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [differentiability, derivative-continuity, comparison]
- **Source:** notes
- **Asset:** assets/x2-sin-1-over-x.webp

**Front:** Compare differentiability of $f(x)$ at $x = a$ with the continuity of its derivative function $f'(x)$ at $x = a$. Does differentiability imply continuity of $f'(x)$?

**Hint:** Recall $f(x) = x^2\sin(1/x)$ at $x = 0$.

**Solution:**
**Answer:** Differentiability at $x = a$ **does not** imply $f'(x)$ is continuous at $x = a$.
1. Differentiability requires the limit of the difference quotient to exist at $x = a$ (giving $f'(a)$).
2. Continuity of $f'(x)$ at $x = a$ requires $\lim_{x \to a} f'(x) = f'(a)$.
3. Counterexample: $x^2\sin(1/x)$ is differentiable at $0$ ($f'(0)=0$), but $f'(x) = 2x\sin(1/x) - \cos(1/x)$ oscillates with no limit as $x \to 0$.

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [traps, closed-interval, endpoints, misconceptions]
- **Source:** notes

**Front:** Identify and correct the misconception: "If $f(x)$ is continuous on $[a, b]$ and differentiable on $(a, b)$, then $f(x)$ is automatically differentiable on $[a, b]$."

**Hint:** What happens at the endpoints $x = a$ and $x = b$ for functions like $\sqrt{1-x^2}$?

**Solution:**
**Answer:** False — endpoint one-sided derivatives must also be tested.
1. Correction: Continuity on $[a, b]$ and differentiability on $(a, b)$ are necessary but **not sufficient**.
2. You must also verify that $Rf'(a)$ and $Lf'(b)$ exist and are finite.
3. Example: $\sqrt{1-x^2}$ is continuous on $[-1, 1]$ and differentiable on $(-1, 1)$, but $Rf'(-1) \to +\infty$, making it non-differentiable on $[-1, 1]$.

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [traps, product-rule, non-differentiable-functions]
- **Source:** notes

**Front:** Identify and correct the misconception: "If both $f(x)$ and $g(x)$ are non-differentiable at $x = a$, their product $f(x)g(x)$ must be non-differentiable at $x = a$."

**Hint:** Consider what happens when you multiply $|x|$ by $-|x|$ or similar functions.

**Solution:**
**Answer:** False — non-differentiable factors can combine to produce a differentiable product.
1. Correction: Algebraic combinations of non-differentiable functions can smooth out corners or cancel singularities.
2. Example: Let $f(x) = |x|$ and $g(x) = -|x|$, both non-differentiable at $x = 0$.
3. Their product is $h(x) = -|x|^2 = -x^2$, which is a smooth polynomial and differentiable at $x = 0$ with $h'(0) = 0$.

## Card 19
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [diagram, tangent-line, open-interval, geometry]
- **Source:** notes
- **Asset:** content/jee/mathematics/application-of-derivatives-aod/assets/derivative-tangent.webp

**Front:** What geometric property must every interior point $c$ in an open interval $(a, b)$ possess for a function to be differentiable on $(a, b)$?

**Hint:** Look at the tangent line visual representation in the lesson.

**Solution:**
**Answer:** Existence of a unique, non-vertical tangent line.
1. At every interior point $c$, the left and right slopes must match: $Lf'(c) = Rf'(c)$.
2. The tangent line cannot be vertical (slope cannot be $\pm\infty$).
3. There can be no breaks, sharp corners, cusps, or jumps anywhere in $(a, b)$.

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz, review, closed-interval, derivatives]
- **Source:** quiz

**Front:** For a function $f(x)$ defined on $[a, b]$, why are one-sided derivatives checked at the boundaries $a$ and $b$ rather than standard two-sided limits?

**Hint:** Consider the domain boundaries of the interval $[a, b]$.

**Solution:**
**Answer:** Because points outside $[a, b]$ do not belong to the domain of the function.
1. At the left endpoint $x = a$, no points exist in $[a, b]$ to the left of $a$, so only right-hand approach ($Rf'(a)$) is possible.
2. At the right endpoint $x = b$, no points exist in $[a, b]$ to the right of $b$, so only left-hand approach ($Lf'(b)$) is possible.
3. Two-sided limits require approaching from both directions within the domain.
