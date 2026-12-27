---
deckId: "jee-mathematics-indefinite-integration-exponential-and-product-rule-special-forms-deck-02"
lessonId: "jee-mathematics-indefinite-integration-exponential-and-product-rule-special-forms"
title: "Exponential and Product-Rule Special Forms Deck 2"
subject: "Mathematics"
chapter: "Indefinite Integration"
description: "Covers advanced rational-exponential decompositions, trigonometric-exponential fractions, double-angle identities, multi-stage reductions, and JEE-level integration challenges."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [integration, definitions, advanced-forms]
- **Source:** public/openlearn/content/jee/mathematics/indefinite-integration/exponential-and-product-rule-special-forms.md

**Front:** What is the core strategy for evaluating integrals of the form $\int e^x \left[ \frac{P(x)}{Q(x)} \right] dx$ where $Q(x)$ is a squared quadratic like $(1 + x^2)^2$ or $(x + 1)^2$?
**Hint:** Use partial fractions or algebraic numerator adjustments to force $f(x) + f'(x)$.
**Solution:**
**Answer:** 
1. Rewrite the numerator by adding and subtracting terms or expanding squares to decouple the fraction into distinct partial fractions of the form $f(x)$ and $f'(x)$.
2. Once split into $f(x) + f'(x)$, apply $\int e^x [f(x) + f'(x)] \, dx = e^x f(x) + C$.

## Card 2
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [integration, formula, trig-identities]
- **Source:** public/openlearn/content/jee/mathematics/indefinite-integration/exponential-and-product-rule-special-forms.md

**Front:** State the half-angle trigonometric identities for $\sin 2x$ and $1 - \cos 2x$ used in reducing trigonometric-exponential integrals.
**Hint:** Express them in terms of single-angle functions $\sin x$ and $\cos x$.
**Solution:**
**Answer:** 
1. $\sin 2x = 2 \sin x \cos x$
2. $1 - \cos 2x = 2 \sin^2 x$
3. $1 + \cos 2x = 2 \cos^2 x$

## Card 3
- **Type:** application
- **Difficulty:** medium
- **Tags:** [integration, application, fractions]
- **Source:** public/openlearn/content/jee/mathematics/indefinite-integration/exponential-and-product-rule-special-forms.md

**Front:** Evaluate $\int e^x \left(\frac{x}{(x + 1)^2}\right) dx$ for $x \neq -1$.
**Hint:** Rewrite the numerator $x$ as $(x + 1) - 1$.
**Solution:**
**Answer:** 
1. $\frac{x}{(x+1)^2} = \frac{(x+1) - 1}{(x+1)^2} = \frac{1}{x+1} - \frac{1}{(x+1)^2}$.
2. Let $f(x) = \frac{1}{x+1}$, so $f'(x) = -\frac{1}{(x+1)^2}$.
3. **Answer:** $\frac{e^x}{x+1} + C$.

## Card 4
- **Type:** application
- **Difficulty:** medium
- **Tags:** [integration, application, trig-reduction]
- **Source:** public/openlearn/content/jee/mathematics/indefinite-integration/exponential-and-product-rule-special-forms.md

**Front:** Evaluate $\int e^x \left(\frac{\sin 2x - 2}{1 - \cos 2x}\right) dx$ for $x \neq n\pi$.
**Hint:** Expand using $\sin 2x = 2\sin x \cos x$ and $1 - \cos 2x = 2\sin^2 x$.
**Solution:**
**Answer:** 
1. The integrand simplifies to $\frac{2\sin x \cos x - 2}{2\sin^2 x} = \cot x - \csc^2 x$.
2. Let $f(x) = \cot x$, so $f'(x) = -\csc^2 x$.
3. **Answer:** $e^x \cot x + C$.

## Card 5
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [integration, derivation, rational-expansion]
- **Source:** public/openlearn/content/jee/mathematics/indefinite-integration/exponential-and-product-rule-special-forms.md

**Front:** Show how the squared rational term $\left(\frac{1 - x}{1 + x^2}\right)^2$ expands and splits into $f(x) + f'(x)$ for use with $e^x$.
**Hint:** Expand numerator $(1-x)^2 = 1 - 2x + x^2$ and group $1 + x^2$.
**Solution:**
**Answer:** 
1. $\left(\frac{1 - x}{1 + x^2}\right)^2 = \frac{1 - 2x + x^2}{(1+x^2)^2} = \frac{(1+x^2) - 2x}{(1+x^2)^2} = \frac{1}{1+x^2} - \frac{2x}{(1+x^2)^2}$.
2. Let $f(x) = \frac{1}{1+x^2}$, whose derivative is $-\frac{2x}{(1+x^2)^2} = f'(x)$.
3. Thus the integral yields $\frac{e^x}{1+x^2} + C$.

## Card 6
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [integration, comparison, substitution-vs-by-parts]
- **Source:** public/openlearn/content/jee/mathematics/indefinite-integration/exponential-and-product-rule-special-forms.md

**Front:** Compare evaluating $\int e^{3x} \cos(2x) \, dx$ using double integration by parts versus using the direct formula $I = \frac{e^{ax}}{a^2+b^2}(a \cos bx + b \sin bx)$. Why is the formula preferred in JEE?
**Hint:** Time efficiency and reduction of algebraic sign errors.
**Solution:**
**Answer:** 
1. Double integration by parts takes multiple steps of bookkeeping with signs and constants.
2. The direct formula instantly yields the result by plugging $a = 3, b = 2$, saving critical exam time and preventing arithmetic errors.

## Card 7
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [integration, traps, sign-errors]
- **Source:** public/openlearn/content/jee/mathematics/indefinite-integration/exponential-and-product-rule-special-forms.md

**Front:** When evaluating $\int e^{3x} \sin(2x) \, dx$, students often mix up the sign between the sine and cosine terms in the numerator. What is the correct numerator structure?
**Hint:** Recall the order of terms in integration by parts for sine versus cosine.
**Solution:**
**Answer:** 
1. For $\int e^{ax} \sin(bx) \, dx$, the numerator is $(a \sin bx - b \cos bx)$, NOT $+$.
2. **Answer:** $\frac{e^{ax}}{a^2 + b^2} (a \sin bx - b \cos bx) + C$.

## Card 8
- **Type:** application
- **Difficulty:** hard
- **Tags:** [integration, application, complex-decomposition]
- **Source:** public/openlearn/content/jee/mathematics/indefinite-integration/exponential-and-product-rule-special-forms.md

**Front:** Outline the strategy to evaluate $\int e^x \left(\frac{x + 2}{(x + 3)^2}\right) dx$.
**Hint:** Adjust the numerator to match $(x + 3)$.
**Solution:**
**Answer:** 
1. Write $x + 2 = (x + 3) - 1$.
2. Split fraction into $\frac{1}{x+3} - \frac{1}{(x+3)^2}$.
3. Let $f(x) = \frac{1}{x+3}$ and $f'(x) = -\frac{1}{(x+3)^2}$.
4. **Answer:** $\frac{e^x}{x+3} + C$.

## Card 9
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [integration, formula, half-angle-identity]
- **Source:** public/openlearn/content/jee/mathematics/indefinite-integration/exponential-and-product-rule-special-forms.md

**Front:** State how $\frac{1 + \sin x}{1 + \cos x}$ can be decomposed into $f(x) + f'(x)$ using half-angle identities.
**Hint:** Use $1 + \cos x = 2\cos^2\frac{x}{2}$ and $\sin x = 2\sin\frac{x}{2}\cos\frac{x}{2}$.
**Solution:**
**Answer:** 
1. $\frac{1 + \sin x}{1 + \cos x} = \frac{1}{2}\sec^2\left(\frac{x}{2}\right) + \tan\left(\frac{x}{2}\right)$.
2. Let $f(x) = \tan\left(\frac{x}{2}\right)$, so $f'(x) = \frac{1}{2}\sec^2\left(\frac{x}{2}\right)$.
3. **Answer:** $\int e^x \left[\tan\left(\frac{x}{2}\right) + \frac{1}{2}\sec^2\left(\frac{x}{2}\right)\right] dx = e^x \tan\left(\frac{x}{2}\right) + C$.

## Card 10
- **Type:** application
- **Difficulty:** hard
- **Tags:** [integration, application, jee-level]
- **Source:** public/openlearn/content/jee/mathematics/indefinite-integration/exponential-and-product-rule-special-forms.md

**Front:** Outline the multi-stage decomposition for evaluating $\int e^x \left(\frac{x^4 + 2}{(1 + x^2)^{5/2}}\right) dx$.
**Hint:** Express $x^4 + 2$ in terms of $(1 + x^2)^2$ and lower the denominator power.
**Solution:**
**Answer:** 
1. Rewrite numerator $x^4 + 2 = (1 + x^2)^2 + (1 - 2x^2)$.
2. Split into $\frac{(1+x^2)^2}{(1+x^2)^{5/2}} + \frac{1 - 2x^2}{(1+x^2)^{5/2}} = \frac{1}{(1+x^2)^{1/2}} + \frac{1 - 2x^2}{(1+x^2)^{5/2}}$.
3. Further decompose using derivative patterns of $f(x) = \frac{x}{(1+x^2)^{3/2}}$ or similar rational functions.

## Card 11
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [integration, definition, undetermined-coefficients]
- **Source:** public/openlearn/content/jee/mathematics/indefinite-integration/exponential-and-product-rule-special-forms.md

**Front:** What is the method of **Undetermined Coefficients** when finding integrals like $\int e^{ax} P(x) \, dx$ where $P(x)$ is a polynomial of degree $n$?
**Hint:** Assume a trial integral form of the same degree polynomial multiplied by $e^{ax}$.
**Solution:**
**Answer:** 
1. Assume the antiderivative has the form $Q(x) e^{ax}$ where $Q(x)$ is a polynomial of the same degree $n$ with unknown coefficients.
2. Differentiate both sides with respect to $x$ and equate coefficients of powers of $x$ with the original integrand $P(x) e^{ax}$ to solve for the coefficients.

## Card 12
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [integration, formula, hyperbolic-exponentials]
- **Source:** public/openlearn/content/jee/mathematics/indefinite-integration/exponential-and-product-rule-special-forms.md

**Front:** Express hyperbolic functions $\sinh(ax)$ and $\cosh(ax)$ in terms of exponentials for integration purposes.
**Hint:** Recall the definitions of hyperbolic sine and cosine using $e^{ax}$ and $e^{-ax}$.
**Solution:**
**Answer:** 
1. $\sinh(ax) = \frac{e^{ax} - e^{-ax}}{2}$
2. $\cosh(ax) = \frac{e^{ax} + e^{-ax}}{2}$
3. Integrals involving hyperbolic functions can thus be converted directly into standard exponential integrals.

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [integration, application, hyperbolic]
- **Source:** public/openlearn/content/jee/mathematics/indefinite-integration/exponential-and-product-rule-special-forms.md

**Front:** Evaluate $\int e^{2x} \cosh(x) \, dx$.
**Hint:** Replace $\cosh(x)$ with $\frac{e^x + e^{-x}}{2}$ and expand.
**Solution:**
**Answer:** 
1. $\int e^{2x} \left(\frac{e^x + e^{-x}}{2}\right) dx = \frac{1}{2} \int (e^{3x} + e^x) \, dx$.
2. Integrate term by term: $\frac{1}{2} \left( \frac{e^{3x}}{3} + e^x \right) + C$.
3. **Answer:** $\frac{e^{3x}}{6} + \frac{e^x}{2} + C$.

## Card 14
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [integration, comparison, log-vs-exp]
- **Source:** public/openlearn/content/jee/mathematics/indefinite-integration/exponential-and-product-rule-special-forms.md

**Front:** Compare the integration structures of $\int e^x [f(x) + f'(x)] \, dx$ versus $\int [f(x) + x f'(x)] \, dx$. How do the multipliers $e^x$ and $x$ affect the final answer?
**Hint:** Look at the presence of $e^x$ versus $x$ in the evaluated product.
**Solution:**
**Answer:** 
1. The exponential form yields $e^x f(x) + C$, keeping the exponential factor intact alongside $f(x)$.
2. The polynomial form yields $x f(x) + C$, multiplying $f(x)$ by $x$ rather than an exponential.

## Card 15
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [integration, diagram, flowchart-step]
- **Source:** public/openlearn/content/jee/mathematics/indefinite-integration/exponential-and-product-rule-special-forms.md

**Front:** In the flowchart for exponential integrals, what path is taken if the integrand contains $e^x$ paired with $\sin(bx)$ or $\cos(bx)$ instead of a polynomial sum $f(x) + f'(x)$?
**Hint:** Look at branch E in the flowchart.
**Solution:**
**Answer:** 
1. The flowchart directs to cyclic forms: Method I (Integration by parts twice) or Method II (Undetermined coefficients / standard cyclic formula).

## Card 16
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [integration, traps, constant-of-integration]
- **Source:** public/openlearn/content/jee/mathematics/indefinite-integration/exponential-and-product-rule-special-forms.md

**Front:** When splitting an integral like $\int e^x \left(\frac{1}{1-x} + \frac{1}{(1-x)^2}\right) dx$, a student forgets the chain rule sign when identifying $f'(x)$. Let $f(x) = \frac{1}{1-x}$. What is $f'(x)$?
**Hint:** Differentiate $(1-x)^{-1}$ with respect to $x$.
**Solution:**
**Answer:** 
1. $\frac{d}{dx}[(1-x)^{-1}] = -1(1-x)^{-2}(-1) = \frac{1}{(1-x)^2}$.
2. The sign is positive because the inner derivative of $(1-x)$ is $-1$, which cancels the negative from the power rule.
3. **Answer:** $f'(x) = \frac{1}{(1-x)^2}$.

## Card 17
- **Type:** application
- **Difficulty:** hard
- **Tags:** [integration, application, parametric-exponentials]
- **Source:** public/openlearn/content/jee/mathematics/indefinite-integration/exponential-and-product-rule-special-forms.md

**Front:** Evaluate $\int e^{3x} \cos(2x) \, dx$.
**Hint:** Use the cyclic formula with $a = 3$ and $b = 2$.
**Solution:**
**Answer:** 
1. Formula: $\frac{e^{ax}}{a^2+b^2}(a \cos bx + b \sin bx) + C$.
2. Substitute $a = 3, b = 2 \implies a^2+b^2 = 9 + 4 = 13$.
3. **Answer:** $\frac{e^{3x}}{13}(3 \cos 2x + 2 \sin 2x) + C$.

## Card 18
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [integration, formula, generalized-cyclic]
- **Source:** public/openlearn/content/jee/mathematics/indefinite-integration/exponential-and-product-rule-special-forms.md

**Front:** State the general formula for $\int e^{ax} \sin(bx) \, dx$.
**Hint:** Recall denominator $a^2+b^2$ and numerator sign order.
**Solution:**
**Answer:** $\int e^{ax} \sin(bx) \, dx = \frac{e^{ax}}{a^2 + b^2} (a \sin bx - b \cos bx) + C$.

## Card 19
- **Type:** application
- **Difficulty:** medium
- **Tags:** [integration, application, review]
- **Source:** public/openlearn/content/jee/mathematics/indefinite-integration/exponential-and-product-rule-special-forms.md

**Front:** Evaluate $\int e^x \left(\frac{1 + x \ln x}{x}\right) dx$.
**Hint:** Split the fraction into $\frac{1}{x} + \ln x$.
**Solution:**
**Answer:** 
1. Rewrite as $\int e^x \left(\frac{1}{x} + \ln x\right) dx$.
2. Let $f(x) = \ln x$, so $f'(x) = \frac{1}{x}$.
3. **Answer:** $e^x \ln x + C$.

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [integration, quiz, review]
- **Source:** public/openlearn/content/jee/mathematics/indefinite-integration/exponential-and-product-rule-special-forms.quiz.json

**Front:** (Based on OpenLearn Quiz `exp-4`) Evaluate $\int e^{2x} (2\sin x + \cos x) \, dx$.
**Hint:** Match with $\int e^{g(x)} [g'(x) f(x) + f'(x)] \, dx$.
**Solution:**
**Answer:** 
1. Let $g(x) = 2x \implies g'(x) = 2$, and $f(x) = \sin x \implies f'(x) = \cos x$.
2. The integrand matches $e^{2x}[2\sin x + \cos x]$.
3. **Answer:** $e^{2x} \sin x + C$.
