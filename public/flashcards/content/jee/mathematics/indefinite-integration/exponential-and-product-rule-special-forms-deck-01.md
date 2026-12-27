---
deckId: "jee-mathematics-indefinite-integration-exponential-and-product-rule-special-forms-deck-01"
lessonId: "jee-mathematics-indefinite-integration-exponential-and-product-rule-special-forms"
title: "Exponential and Product-Rule Special Forms Deck 1"
subject: "Mathematics"
chapter: "Indefinite Integration"
description: "Covers fundamental exponential forms, derivative splitting, algebraic manipulation of rational expressions with exponentials, and basic cyclic product-rule integrations."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [integration, exponentials, definition]
- **Source:** public/openlearn/content/jee/mathematics/indefinite-integration/exponential-and-product-rule-special-forms.md
- **Asset:** content/jee/mathematics/fundamentals-of-mathematics-fom/assets/exp-graph.webp

**Front:** What is the fundamental property of the natural exponential function $y = e^x$ that makes it unique under differentiation and integration?
**Hint:** Think about how its derivative behaves relative to the function itself.
**Solution:**
**Answer:** The derivative of $e^x$ with respect to $x$ is equal to itself: $\frac{d}{dx}(e^x) = e^x$. Consequently, $\int e^x \, dx = e^x + C$, forming the cornerstone of exponential integration patterns.

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [integration, formula, exponentials]
- **Source:** public/openlearn/content/jee/mathematics/indefinite-integration/exponential-and-product-rule-special-forms.md

**Front:** State the standard integration formula for the exponential product form containing a function and its derivative.
**Hint:** It involves $e^x$, $f(x)$, and $f'(x)$.
**Solution:**
**Answer:** $\int e^x [f(x) + f'(x)] \, dx = e^x f(x) + C$. This formula collapses the integral instantly whenever the integrand can be expressed as the sum of a function and its derivative multiplied by $e^x$.

## Card 3
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [integration, derivation, exponentials]
- **Source:** public/openlearn/content/jee/mathematics/indefinite-integration/exponential-and-product-rule-special-forms.md

**Front:** Outline the integration-by-parts derivation steps that prove $\int e^x [f(x) + f'(x)] \, dx = e^x f(x) + C$.
**Hint:** Split into two integrals and apply integration by parts to the first term $\int e^x f(x) \, dx$.
**Solution:**
**Answer:** 
1. Split into $I = \int e^x f(x) \, dx + \int e^x f'(x) \, dx$.
2. Apply integration by parts on $\int e^x f(x) \, dx$ with $f(x)$ as first function and $e^x$ as second: $f(x)e^x - \int f'(x)e^x \, dx$.
3. Substitute back into $I$ to get $(e^x f(x) - \int e^x f'(x) \, dx) + \int e^x f'(x) \, dx = e^x f(x) + C$.

## Card 4
- **Type:** application
- **Difficulty:** easy
- **Tags:** [integration, application, trig]
- **Source:** public/openlearn/content/jee/mathematics/indefinite-integration/exponential-and-product-rule-special-forms.md

**Front:** Evaluate $\int e^x (\sin x + \cos x) \, dx$.
**Hint:** Identify $f(x) = \sin x$ and check its derivative.
**Solution:**
**Answer:** 
1. Let $f(x) = \sin x$, so $f'(x) = \cos x$.
2. The integrand matches $e^x [f(x) + f'(x)]$.
3. **Answer:** $e^x \sin x + C$.

## Card 5
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [integration, comparison, product-rule]
- **Source:** public/openlearn/content/jee/mathematics/indefinite-integration/exponential-and-product-rule-special-forms.md

**Front:** Compare the algebraic product rule form $\int [f(x) + x f'(x)] \, dx$ with the exponential product rule form $\int e^x [f(x) + f'(x)] \, dx$. What do both share in common?
**Hint:** Look at how the derivative operator relates to the result in both cases.
**Solution:**
**Answer:** 
1. Both are reverse-engineered product rules representing $\int \frac{d}{dx}[P(x)] \, dx = P(x) + C$.
2. The algebraic form differentiates $x f(x)$ to get $f(x) + x f'(x)$.
3. The exponential form differentiates $e^x f(x)$ to get $e^x [f(x) + f'(x)]$.

## Card 6
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [integration, traps, exponentials]
- **Source:** public/openlearn/content/jee/mathematics/indefinite-integration/exponential-and-product-rule-special-forms.md

**Front:** A student claims that $\int e^x f(x) f'(x) \, dx = e^x [f(x)]^2 + C$. Explain why this is incorrect and what the product rule actually requires.
**Hint:** Check the derivative of $e^x [f(x)]^2$ using the product and chain rules.
**Solution:**
**Answer:** 
1. Differentiating $e^x [f(x)]^2$ gives $e^x [f(x)]^2 + 2 e^x f(x) f'(x)$, which does not match the integrand.
2. The standard form requires an additive sum $f(x) + f'(x)$, not a product $f(x)f'(x)$.
3. **Answer:** The formula requires $e^x [f(x) + f'(x)]$, leading to $e^x f(x) + C$.

## Card 7
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [integration, formula, algebraic]
- **Source:** public/openlearn/content/jee/mathematics/indefinite-integration/exponential-and-product-rule-special-forms.md

**Front:** State the standard integration formula for the linear polynomial product form $\int [f(x) + x f'(x)] \, dx$.
**Hint:** Think about the product rule for $x \cdot f(x)$.
**Solution:**
**Answer:** $\int [f(x) + x f'(x)] \, dx = x f(x) + C$. Differentiating $x f(x)$ yields $f(x) \cdot 1 + x f'(x)$.

## Card 8
- **Type:** application
- **Difficulty:** easy
- **Tags:** [integration, application, algebraic]
- **Source:** public/openlearn/content/jee/mathematics/indefinite-integration/exponential-and-product-rule-special-forms.md

**Front:** Evaluate $\int (\cos x - x \sin x) \, dx$ using product-rule recognition.
**Hint:** Identify $f(x) = \cos x$ and check $f'(x)$.
**Solution:**
**Answer:** 
1. Let $f(x) = \cos x$, so $f'(x) = -\sin x$.
2. The integrand is $f(x) + x f'(x) = \cos x - x \sin x$.
3. **Answer:** $x \cos x + C$.

## Card 9
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [integration, definition, ilate]
- **Source:** public/openlearn/content/jee/mathematics/indefinite-integration/exponential-and-product-rule-special-forms.md

**Front:** Why does standard ILATE priority sometimes fail or become tedious for exponential-trigonometric products like $\int e^{ax} \sin(bx) \, dx$?
**Hint:** Think about what happens when you integrate by parts once versus twice.
**Solution:**
**Answer:** 
1. ILATE places exponential (E) after trigonometric (T). 
2. Integrating by parts once converts $\sin$ to $\cos$, and a second integration brings back $\sin$ with a negative coefficient.
3. This creates a cyclic equation rather than terminating immediately, requiring algebraic solving for the integral.

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [integration, application, rational-functions]
- **Source:** public/openlearn/content/jee/mathematics/indefinite-integration/exponential-and-product-rule-special-forms.md

**Front:** Evaluate $\int e^x \left(\frac{2x^2 + x^3}{x}\right) dx$ for $x \ne 0$.
**Hint:** Simplify the rational expression inside the integrand first.
**Solution:**
**Answer:** 
1. Divide numerator by $x$: $\frac{2x^2 + x^3}{x} = 2x + x^2 = x^2 + 2x$.
2. Let $f(x) = x^2$, so $f'(x) = 2x$.
3. **Answer:** $e^x x^2 + C$.

## Card 11
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [integration, formula, general-exponential]
- **Source:** public/openlearn/content/jee/mathematics/indefinite-integration/exponential-and-product-rule-special-forms.md

**Front:** State the generalized exponential integration formula for $\int e^{g(x)} [g'(x) f(x) + f'(x)] \, dx$.
**Hint:** Use the chain rule for differentiating $e^{g(x)} f(x)$.
**Solution:**
**Answer:** $\int e^{g(x)} [g'(x) f(x) + f'(x)] \, dx = e^{g(x)} f(x) + C$. Differentiating $e^{g(x)} f(x)$ gives $e^{g(x)} g'(x) f(x) + e^{g(x)} f'(x)$.

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [integration, application, chain-rule]
- **Source:** public/openlearn/content/jee/mathematics/indefinite-integration/exponential-and-product-rule-special-forms.md

**Front:** Evaluate $\int e^{2x} (2 \sin x + \cos x) \, dx$.
**Hint:** Match with the generalized form where $g(x) = 2x$ and $f(x) = \sin x$.
**Solution:**
**Answer:** 
1. Let $g(x) = 2x \implies g'(x) = 2$, and $f(x) = \sin x \implies f'(x) = \cos x$.
2. The integrand is $e^{2x} [2 \sin x + \cos x] = e^{g(x)} [g'(x) f(x) + f'(x)]$.
3. **Answer:** $e^{2x} \sin x + C$.

## Card 13
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [integration, derivation, cyclic]
- **Source:** public/openlearn/content/jee/mathematics/indefinite-integration/exponential-and-product-rule-special-forms.md

**Front:** Derive the cyclic reduction formula for $I = \int e^{ax} \cos(bx) \, dx$ using integration by parts twice.
**Hint:** Integrate by parts twice, treating $e^{ax}$ as the second function or vice versa, and solve algebraically for $I$.
**Solution:**
**Answer:** 
1. $I = \cos(bx) \frac{e^{ax}}{a} + \frac{b}{a} \int e^{ax} \sin(bx) \, dx$.
2. Integrating the second term again: $\frac{b}{a} \left[ \sin(bx)\frac{e^{ax}}{a} - \frac{b}{a}\int e^{ax}\cos(bx)\,dx \right]$.
3. Rearranging gives $I(1 + \frac{b^2}{a^2}) = \frac{e^{ax}}{a^2}(a\cos bx + b\sin bx)$, leading to $I = \frac{e^{ax}}{a^2+b^2}(a\cos bx + b\sin bx) + C$.

## Card 14
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [integration, comparison, cyclic-formulas]
- **Source:** public/openlearn/content/jee/mathematics/indefinite-integration/exponential-and-product-rule-special-forms.md

**Front:** Compare the result of $\int e^{ax} \cos(bx) \, dx$ and $\int e^{ax} \sin(bx) \, dx$. How do their numerator coefficients differ?
**Hint:** Look at the signs and placement of $a$ and $b$ inside the trigonometric bracket.
**Solution:**
**Answer:** 
1. For $\cos(bx)$, numerator is $(a \cos bx + b \sin bx)$.
2. For $\sin(bx)$, numerator is $(a \sin bx - b \cos bx)$.
3. Both share the same denominator $a^2 + b^2$ and multiplier $\frac{e^{ax}}{a^2+b^2}$.

## Card 15
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [integration, diagram, flowchart]
- **Source:** public/openlearn/content/jee/mathematics/indefinite-integration/exponential-and-product-rule-special-forms.md

**Front:** According to the decision flowchart for exponential integrands, what is the immediate next step after confirming the presence of $e^x$ or $e^{g(x)}$ with a sum or fraction?
**Hint:** Check whether you can split the expression into $f(x) + f'(x)$ or $g'(x)f(x) + f'(x)$.
**Solution:**
**Answer:** 
1. Inspect the integrand to see if it can be split into $f(x) + f'(x)$ or $g'(x)f(x) + f'(x)$.
2. If yes, evaluate directly as $e^x f(x) + C$ or $e^{g(x)} f(x) + C$.
3. If no, test for cyclic exponential-trigonometric forms.

## Card 16
- **Type:** application
- **Difficulty:** medium
- **Tags:** [integration, application, substitution]
- **Source:** public/openlearn/content/jee/mathematics/indefinite-integration/exponential-and-product-rule-special-forms.md

**Front:** Evaluate $\int e^{x^2} x(2x^2 + 3) \, dx$.
**Hint:** Substitute $u = x^2$ or look for $g(x) = x^2$ and $g'(x) = 2x$.
**Solution:**
**Answer:** 
1. Let $u = x^2 \implies du = 2x \, dx$. The integral becomes $\frac{1}{2} \int e^u (2u + 3) \, du$.
2. Rewrite $2u + 3 = (2u + 1) + 2$ or adjust $f(u)$: with $f(u) = u + 1$, $f'(u) = 1$, wait, let's match $e^u [f(u) + f'(u)]$.
3. **Answer:** $\frac{1}{2} e^{x^2} (2x^2 + 1) + C$ (or equivalent expansion).

## Card 17
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [integration, traps, domain]
- **Source:** public/openlearn/content/jee/mathematics/indefinite-integration/exponential-and-product-rule-special-forms.md

**Front:** When evaluating $\int e^x \left(\frac{1}{x} - \frac{1}{x^2}\right) dx$, a student writes $e^x \left(\frac{1}{x}\right) + C$ for all $x \in \mathbb{R}$. Why is stating "for all $x \in \mathbb{R}$" a domain trap?
**Hint:** Look at the denominator in $\frac{1}{x}$ and $\frac{1}{x^2}$.
**Solution:**
**Answer:** 
1. The expression $\frac{1}{x}$ is undefined at $x = 0$.
2. Therefore, the antiderivative is valid only on disjoint intervals where $x \neq 0$, namely $(-\infty, 0)$ or $(0, \infty)$.
3. **Answer:** Domain restriction $x \neq 0$ must be specified.

## Card 18
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [integration, formula, reduction]
- **Source:** public/openlearn/content/jee/mathematics/indefinite-integration/exponential-and-product-rule-special-forms.md

**Front:** State the recurrence relation / reduction formula for $I_n = \int x^n e^{ax} \, dx$.
**Hint:** Use integration by parts taking $x^n$ as the first function.
**Solution:**
**Answer:** $I_n = \frac{x^n e^{ax}}{a} - \frac{n}{a} I_{n-1} = \frac{x^n e^{ax}}{a} - \frac{n}{a} \int x^{n-1} e^{ax} \, dx$.

## Card 19
- **Type:** application
- **Difficulty:** medium
- **Tags:** [integration, application, polynomials]
- **Source:** public/openlearn/content/jee/mathematics/indefinite-integration/exponential-and-product-rule-special-forms.md

**Front:** Evaluate $\int (x^2 + 3x + 1) e^x \, dx$ without doing tabular integration by parts three separate times.
**Hint:** Group terms or differentiate a trial polynomial of degree 2 multiplied by $e^x$.
**Solution:**
**Answer:** 
1. Let $I = \int e^x [ (x^2 + 3x + 1) ] \, dx$. Trial solution $f(x) = Ax^2 + Bx + C$.
2. Differentiating $e^x (Ax^2 + Bx + C)$ gives $e^x [Ax^2 + (2A+B)x + (B+C)]$.
3. Equating coefficients: $A = 1, 2A+B = 3 \implies B = 1, B+C = 1 \implies C = 0$.
4. **Answer:** $e^x (x^2 + x) + C$.

## Card 20
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [integration, quiz, review]
- **Source:** public/openlearn/content/jee/mathematics/indefinite-integration/exponential-and-product-rule-special-forms.quiz.json

**Front:** (Based on OpenLearn Quiz `exp-1`) Evaluate $\int e^x (\tan x + \sec^2 x) \, dx$.
**Hint:** Identify $f(x) = \tan x$ and its derivative.
**Solution:**
**Answer:** 
1. Let $f(x) = \tan x$, so $f'(x) = \sec^2 x$.
2. The integrand matches $e^x [f(x) + f'(x)]$.
3. **Answer:** $e^x \tan x + C$.
