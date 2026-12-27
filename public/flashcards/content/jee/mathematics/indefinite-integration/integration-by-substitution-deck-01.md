---
deckId: "jee-mathematics-indefinite-integration-integration-by-substitution-deck-01"
lessonId: "jee-mathematics-indefinite-integration-integration-by-substitution"
title: "Integration by Substitution: Core Theory & Basic Substitutions"
subject: "Mathematics"
chapter: "Indefinite Integration"
description: "Covers the fundamental substitution theorem, chain rule connection, power/logarithmic deductions, and basic substitution examples."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [substitution, fundamentals, chain-rule]
- **Source:** integration-by-substitution.md

**Front:** What differentiation rule is integration by substitution (change of independent variable) the exact reverse of?

**Hint:** Think about how composite functions are differentiated in single-variable calculus.

**Solution:**
**Answer:** The Chain Rule
1. Differentiation of a composite function $F(\phi(x))$ yields $F'(\phi(x))\cdot\phi'(x)$ by the Chain Rule.
2. Integration by substitution reverses this process to evaluate integrals of the form $\int f(\phi(x))\phi'(x)\,dx$.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [substitution, theorem, variable-change]
- **Source:** integration-by-substitution.md

**Front:** State the core substitution theorem for evaluating $\int f(\phi(x))\phi'(x)\,dx$ where $\phi$ is differentiable.

**Hint:** Substitute $\phi(x) = t$ and convert the differential expression $\phi'(x)\,dx$ into $dt$.

**Solution:**
**Answer:** Substitution Theorem
1. Let $t = \phi(x)$, so that $dt = \phi'(x)\,dx$.
2. The integral transforms into $\int f(t)\,dt$.
3. If $F(t)$ is an antiderivative of $f(t)$, then $\int f(\phi(x))\phi'(x)\,dx = F(\phi(x)) + C$.

---

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [formula, deductions, power-rule]
- **Source:** integration-by-substitution.md

**Front:** State the standard integral formula for a function's power multiplied by its derivative: $\int [f(x)]^n f'(x)\,dx$ for $n \neq -1$.

**Hint:** Substitute $t = f(x)$ and apply the standard power rule for integration $\int t^n\,dt$.

**Solution:**
**Answer:** $\int [f(x)]^n f'(x)\,dx = \frac{[f(x)]^{n+1}}{n+1} + C \quad (n \neq -1)$
1. Put $t = f(x)$, giving $dt = f'(x)\,dx$.
2. Integrate $\int t^n\,dt = \frac{t^{n+1}}{n+1} + C$.
3. Substitute back $t = f(x)$ to obtain the result.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [formula, logarithmic-integral, deductions]
- **Source:** integration-by-substitution.md

**Front:** State the standard integral formula when the numerator is the exact derivative of the denominator: $\int \frac{f'(x)}{f(x)}\,dx$.

**Hint:** Substitute $t = f(x)$ and integrate $\frac{1}{t}$ with respect to $t$.

**Solution:**
**Answer:** $\int \frac{f'(x)}{f(x)}\,dx = \ln|f(x)| + C \quad (f(x) \neq 0)$
1. Put $t = f(x) \implies dt = f'(x)\,dx$.
2. The integral becomes $\int \frac{dt}{t} = \ln|t| + C$.
3. Replace $t$ with $f(x)$ to get $\ln|f(x)| + C$.

---

## Card 5
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [derivation, chain-rule, proof]
- **Source:** integration-by-substitution.md

**Front:** Outline the proof of the substitution theorem $\int f(\phi(x))\phi'(x)\,dx = F(\phi(x)) + C$ using the Chain Rule.

**Hint:** Let $F(t)$ be an antiderivative of $f(t)$, and differentiate $F(\phi(x)) + C$ with respect to $x$.

**Solution:**
**Answer:** Proof via Chain Rule
1. Let $F'(t) = f(t)$, meaning $F(t)$ is an antiderivative of $f(t)$.
2. Differentiate $F(\phi(x)) + C$ with respect to $x$ using the Chain Rule: $\frac{d}{dx}[F(\phi(x)) + C] = F'(\phi(x))\phi'(x)$.
3. Since $F'(\phi(x)) = f(\phi(x))$, this equals $f(\phi(x))\phi'(x)$, proving $F(\phi(x)) + C$ is the antiderivative.

---

## Card 6
- **Type:** application
- **Difficulty:** easy
- **Tags:** [application, worked-example, logarithmic]
- **Source:** integration-by-substitution.md

**Front:** Evaluate $\int \frac{\ln(x^2)}{x}\,dx$ for $x \neq 0$.

**Hint:** Let $t = \ln(x^2)$ and note that its derivative involves $\frac{1}{x}$.

**Solution:**
**Answer:** $\frac{(\ln(x^2))^2}{4} + C$
1. Let $t = \ln(x^2) \implies \frac{1}{x^2}\cdot 2x\,dx = dt \implies \frac{dx}{x} = \frac{dt}{2}$.
2. Substitute into the integral: $\int \frac{t}{2}\,dt = \frac{t^2}{4} + C$.
3. Substitute back $t = \ln(x^2)$ to get $\frac{(\ln(x^2))^2}{4} + C$.

---

## Card 7
- **Type:** application
- **Difficulty:** easy
- **Tags:** [application, inverse-trig, substitution]
- **Source:** integration-by-substitution.md

**Front:** Evaluate $\int \frac{\sin^{-1} x}{\sqrt{1 - x^2}}\,dx$ for $-1 < x < 1$.

**Hint:** Identify the function whose derivative is $\frac{1}{\sqrt{1-x^2}}$.

**Solution:**
**Answer:** $\frac{(\sin^{-1} x)^2}{2} + C$
1. Let $t = \sin^{-1} x \implies dt = \frac{1}{\sqrt{1-x^2}}\,dx$.
2. The integral becomes $\int t\,dt = \frac{t^2}{2} + C$.
3. Substitute back $t = \sin^{-1} x$ to obtain $\frac{(\sin^{-1} x)^2}{2} + C$.

---

## Card 8
- **Type:** application
- **Difficulty:** easy
- **Tags:** [application, trig-substitution, composition]
- **Source:** integration-by-substitution.md

**Front:** Evaluate $\int \frac{\sin(\tan^{-1} x)}{1 + x^2}\,dx$.

**Hint:** Let $t = \tan^{-1} x$ and check the derivative of $\tan^{-1} x$.

**Solution:**
**Answer:** $-\cos(\tan^{-1} x) + C$
1. Let $t = \tan^{-1} x \implies dt = \frac{1}{1+x^2}\,dx$.
2. The integral reduces to $\int \sin t\,dt = -\cos t + C$.
3. Substitute back $t = \tan^{-1} x$ to yield $-\cos(\tan^{-1} x) + C$.

---

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [application, quadratic, radical]
- **Source:** integration-by-substitution.md

**Front:** Evaluate $\int (4x + 6)\sqrt{2x^2 + 6x + 5}\,dx$.

**Hint:** Check the derivative of the quadratic expression inside the square root.

**Solution:**
**Answer:** $\frac{2}{3}(2x^2 + 6x + 5)^{3/2} + C$
1. Let $t = 2x^2 + 6x + 5 \implies dt = (4x + 6)\,dx$.
2. The integral becomes $\int \sqrt{t}\,dt = \int t^{1/2}\,dt = \frac{2}{3}t^{3/2} + C$.
3. Substitute back $t = 2x^2 + 6x + 5$ to get $\frac{2}{3}(2x^2 + 6x + 5)^{3/2} + C$.

---

## Card 10
- **Type:** application
- **Difficulty:** easy
- **Tags:** [application, rational, logarithmic-form]
- **Source:** integration-by-substitution.md

**Front:** Evaluate $\int \frac{9x^2 + 2}{3x^3 + 2x + 10}\,dx$.

**Hint:** Verify if the numerator is the exact derivative of the denominator polynomial.

**Solution:**
**Answer:** $\ln|3x^3 + 2x + 10| + C$
1. Let $t = 3x^3 + 2x + 10 \implies dt = (9x^2 + 2)\,dx$.
2. The integral transforms into $\int \frac{dt}{t} = \ln|t| + C$.
3. Substitute back $t = 3x^3 + 2x + 10$ to yield $\ln|3x^3 + 2x + 10| + C$.

---

## Card 11
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [comparison, power-rule, logarithmic-rule]
- **Source:** integration-by-substitution.md

**Front:** Compare the integration methods for $\int \frac{f'(x)}{f(x)}\,dx$ versus $\int [f(x)]^n f'(x)\,dx$ when $n = -1$ versus $n \neq -1$.

**Hint:** Consider what antiderivative formula applies when exponent is $-1$ versus other real numbers.

**Solution:**
**Answer:** Logarithmic vs Power Rule
1. When $n = -1$, the integral is $\int [f(x)]^{-1}f'(x)\,dx = \int \frac{f'(x)}{f(x)}\,dx = \ln|f(x)| + C$.
2. When $n \neq -1$, the integral uses the power rule: $\int [f(x)]^n f'(x)\,dx = \frac{[f(x)]^{n+1}}{n+1} + C$.
3. The case $n = -1$ yields a logarithm because $\int t^{-1}\,dt = \ln|t|$, whereas power rule requires $n \neq -1$.

---

## Card 12
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [comparison, substitution, change-of-variable]
- **Source:** integration-by-substitution.md

**Front:** Explain why $\int f(\phi(x))\phi'(x)\,dx$ simplifies evaluation compared to directly integrating $f(\phi(x))$.

**Hint:** Think about isolating the composite inner function and its derivative differential.

**Solution:**
**Answer:** Elimination of Composite Complexity
1. Direct integration of $f(\phi(x))$ is generally impossible without knowing an explicit antiderivative for the composition.
2. Introducing $t = \phi(x)$ absorbs the derivative factor $\phi'(x)\,dx$ into $dt$, converting a complex composite function into the standard integral $\int f(t)\,dt$.

---

## Card 13
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [trap, constant-factor, common-mistake]
- **Source:** integration-by-substitution.md

**Front:** Identify the error: Evaluating $\int \frac{\ln(x^2)}{x}\,dx$ by setting $t = \ln(x^2)$ and writing $\frac{dx}{x} = dt$, leading to $\frac{(\ln(x^2))^2}{2} + C$.

**Hint:** Check the derivative factor when differentiating $t = \ln(x^2)$ with respect to $x$.

**Solution:**
**Answer:** Missing constant factor $\frac{1}{2}$
1. $\frac{d}{dx}(\ln(x^2)) = \frac{1}{x^2}\cdot 2x = \frac{2}{x}$, so $\frac{dx}{x} = \frac{dt}{2}$, not $dt$.
2. The correct integral is $\int \frac{t}{2}\,dt = \frac{t^2}{4} + C$, making the denominator $4$ instead of $2$.

---

## Card 14
- **Type:** trap
- **Difficulty:** easy
- **Tags:** [trap, absolute-value, logarithm]
- **Source:** integration-by-substitution.md

**Front:** Why is writing $\int \frac{f'(x)}{f(x)}\,dx = \ln(f(x)) + C$ considered a potential trap in indefinite integration?

**Hint:** Consider the domain of the natural logarithm function $\ln(u)$ for negative values of $f(x)$.

**Solution:**
**Answer:** Omission of absolute value bars
1. The natural logarithm $\ln(u)$ is only defined for $u > 0$.
2. If $f(x)$ can take negative values on the interval of integration, $\ln(f(x))$ is undefined where $f(x) < 0$.
3. The correct antiderivative is $\ln|f(x)| + C$ to ensure validity wherever $f(x) \neq 0$.

---

## Card 15
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [diagram, flowchart, algorithm]
- **Source:** integration-by-substitution.md

**Front:** According to the substitution flowchart, what is the immediate decision step after encountering an unfamiliar integral $\int g(x)\,dx$?

**Hint:** Look for relationships between parts of the integrand and their derivatives.

**Solution:**
**Answer:** Spotting the inner function and its derivative
1. Ask whether you can spot $\phi(x)$ whose derivative $\phi'(x)$ multiplies $dx$ (either directly or via algebraic/trig rearrangement).
2. If yes, set $t = \phi(x)$ and $dt = \phi'(x)\,dx$.
3. If no, rearrange the expression algebraically or use trigonometric identities before substituting.

---

## Card 16
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [quiz, practice, substitution]
- **Source:** integration-by-substitution.quiz.json

**Front:** Evaluate the integral $\int \frac{(\tan^{-1} x)^3}{1 + x^2}\,dx$ by substitution.

**Hint:** Substitute $t = \tan^{-1} x$ and observe its differential.

**Solution:**
**Answer:** $\frac{(\tan^{-1} x)^4}{4} + C$
1. Let $t = \tan^{-1} x \implies dt = \frac{1}{1 + x^2}\,dx$.
2. The integral becomes $\int t^3\,dt = \frac{t^4}{4} + C$.
3. Substitute back $t = \tan^{-1} x$ to obtain $\frac{(\tan^{-1} x)^4}{4} + C$.

---

## Card 17
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [definition, differential, substitution]
- **Source:** integration-by-substitution.md

**Front:** In the context of substitution, what does the differential relation $dt = \phi'(x)\,dx$ represent geometrically and analytically?

**Hint:** Think of differentials as linear approximations or derivatives expressed in differential notation.

**Solution:**
**Answer:** Differential relationship
1. Analytically, it comes from $\frac{dt}{dx} = \phi'(x)$, linking changes in $x$ to changes in $t$.
2. It allows direct replacement of the variable $x$ and its differential $dx$ in an integral with the new variable $t$ and $dt$.

---

## Card 18
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [formula, chain-rule, composite]
- **Source:** integration-by-substitution.md

**Front:** Express the general chain rule formula for differentiation in terms of $y = F(u)$ where $u = g(x)$, and explain how substitution inverts it.

**Hint:** Write $\frac{dy}{dx} = \frac{dy}{du}\cdot\frac{du}{dx}$ and integrate both sides.

**Solution:**
**Answer:** $\frac{d}{dx}[F(g(x))] = F'(g(x))g'(x)$
1. Chain rule states $\frac{dy}{dx} = \frac{dy}{du}\frac{du}{dx}$.
2. Integrating both sides with respect to $x$ gives $\int \frac{dy}{dx}\,dx = \int F'(g(x))g'(x)\,dx \implies F(g(x)) + C = \int F'(g(x))g'(x)\,dx$.
3. Setting $f = F'$ and $g = \phi$ yields the substitution rule.

---

## Card 19
- **Type:** application
- **Difficulty:** medium
- **Tags:** [application, quadratic, substitution]
- **Source:** integration-by-substitution.md

**Front:** Evaluate $\int \frac{x}{1 + x^2}\,dx$ using substitution.

**Hint:** Let $t = 1 + x^2$ and note the derivative of $x^2$ is $2x$.

**Solution:**
**Answer:** $\frac{1}{2}\ln(1 + x^2) + C$
1. Let $t = 1 + x^2 \implies 2x\,dx = dt \implies x\,dx = \frac{dt}{2}$.
2. Substitute into the integral: $\frac{1}{2}\int \frac{dt}{t} = \frac{1}{2}\ln|t| + C$.
3. Substitute back $t = 1 + x^2$ (and drop absolute value since $1+x^2 > 0$) to get $\frac{1}{2}\ln(1 + x^2) + C$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [quiz, practice, logarithmic]
- **Source:** integration-by-substitution.quiz.json

**Front:** Evaluate $\int \frac{2x}{x^2 + 5}\,dx$.

**Hint:** Check whether the numerator is the derivative of the denominator $x^2 + 5$.

**Solution:**
**Answer:** $\ln(x^2 + 5) + C$
1. Let $t = x^2 + 5 \implies dt = 2x\,dx$.
2. The integral becomes $\int \frac{dt}{t} = \ln|t| + C$.
3. Substitute back $t = x^2 + 5$ to yield $\ln(x^2 + 5) + C$ (since $x^2+5 > 0$).
