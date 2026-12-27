---
deckId: "jee-mathematics-definite-integration-leibniz-rule-differentiation-deck-01"
lessonId: "jee-mathematics-definite-integration-leibniz-rule-differentiation"
title: "Leibniz Rule and Differentiation Under Integral Deck 01"
subject: "Mathematics"
chapter: "Definite Integration"
description: "Master Leibniz rule, variable limits, local extrema of integral-defined functions, and the modified Leibniz theorem for parameter integration."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [leibniz-rule, fundamental-theorem-of-calculus, definitions]
- **Source:** lesson-notes-introduction

**Front:**
What is the fundamental purpose of the Leibniz Rule in definite integration when both limits of integration depend on a variable $x$?

**Hint:**
Think about when finding an explicit antiderivative $f(t)$ is impossible or unnecessary.

**Solution:**
**Answer:** It provides a direct formula to differentiate an integral-defined function $F(x) = \int_{g(x)}^{h(x)} f(t)\,dt$ with respect to $x$ without needing to evaluate the antiderivative explicitly.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [leibniz-rule, formulas, variable-limits]
- **Source:** lesson-notes-variable-limits

**Front:**
State the standard Leibniz Rule formula for differentiating $F(x) = \int_{g(x)}^{h(x)} f(t)\,dt$ with respect to $x$.

**Hint:**
Substitute the upper and lower limits into the integrand and multiply each by the derivative of that limit.

**Solution:**
**Answer:** 
$$\frac{d}{dx}\left(\int_{g(x)}^{h(x)} f(t)\,dt\right) = f(h(x))\cdot h'(x) - f(g(x))\cdot g'(x)$$

---

## Card 3
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [fundamental-theorem-of-calculus, derivations, first-principles]
- **Source:** lesson-notes-intuition-and-proof

**Front:**
Outline the proof of Part 1 of the Fundamental Theorem of Calculus $g'(x) = \frac{d}{dx}\int_a^x f(t)\,dt = f(x)$ using first principles and the Mean Value Theorem for integrals.

**Hint:**
Write out the difference quotient $\frac{g(x+h) - g(x)}{h}$ as an integral over $[x, x+h]$ and apply the mean value theorem.

**Solution:**
**Answer:** 
1. Write the limit definition: $g'(x) = \lim_{h \to 0} \frac{1}{h}\int_x^{x+h} f(t)\,dt$.
2. By the Integral MVT, $\frac{1}{h}\int_x^{x+h} f(t)\,dt = f(c)$ for some $c \in (x, x+h)$.
3. As $h \to 0$, $c \to x$, and by continuity of $f$, $f(c) \to f(x)$.

---

## Card 4
- **Type:** application
- **Difficulty:** easy
- **Tags:** [leibniz-rule, applications, evaluation]
- **Source:** lesson-notes-example-1

**Front:**
If $g(x) = \int_1^{x^3} \ln(1 + t)\,dt$, find $g'(x)$.

**Hint:**
Apply the Leibniz rule where the lower limit is constant $1$ and the upper limit is $x^3$.

**Solution:**
**Answer:** 
1. Lower limit derivative is $0$. Upper limit is $h(x) = x^3$, so $h'(x) = 3x^2$.
2. Substitute $t = x^3$ into the integrand: $\ln(1 + x^3)$.
3. Result: $g'(x) = 3x^2 \ln(1 + x^3)$.

---

## Card 5
- **Type:** application
- **Difficulty:** medium
- **Tags:** [leibniz-rule, chain-rule, exponential-functions]
- **Source:** lesson-notes-example-1

**Front:**
Let $f(x) = 5^{g(x)}$ where $g(x) = \int_2^{x^2} \frac{t}{\ln(1 + t^2)}\,dt$. Find $f'(\sqrt{2})$.

**Hint:**
Use the chain rule for $f'(x) = 5^{g(x)}(\ln 5)g'(x)$, evaluate $g(\sqrt{2})$ first, and compute $g'(\sqrt{2})$.

**Solution:**
**Answer:** 
1. $f'(x) = 5^{g(x)}(\ln 5)g'(x)$ and $g'(x) = \frac{2x^3}{\ln(1+x^4)}$.
2. At $x = \sqrt{2}$, upper limit equals lower limit $2$, so $g(\sqrt{2}) = 0$.
3. $f'(\sqrt{2}) = 5^0(\ln 5) \cdot \frac{2(2\sqrt{2})}{\ln 5} = 4\sqrt{2}$.

---

## Card 6
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [leibniz-rule, domains, inverse-trigonometric-functions]
- **Source:** lesson-notes-example-2

**Front:**
Why must we check that the interval of integration lies within $[-1, 1]$ when differentiating $y = \int_x^{x^2} \cos^{-1}(t^2)\,dt$ at $x = 2^{-1/4}$?

**Hint:**
Consider the domain of the inverse cosine function $\cos^{-1}(u)$.

**Solution:**
**Answer:** 
1. The integrand $\cos^{-1}(t^2)$ is only real and continuous when $-1 \le t^2 \le 1$, i.e., $t \in [-1, 1]$.
2. If the integration limits or intermediate values fall outside this domain, the integral is undefined and differentiation rules do not apply.

---

## Card 7
- **Type:** application
- **Difficulty:** medium
- **Tags:** [leibniz-rule, tangents, slope]
- **Source:** lesson-notes-example-2

**Front:**
Find the slope of the tangent to $y = \int_x^{x^2} \cos^{-1}(t^2)\,dt$ at $x = \frac{1}{2^{1/4}}$.

**Hint:**
Differentiate using Leibniz rule to get $\frac{dy}{dx} = 2x \cos^{-1}(x^4) - \cos^{-1}(x^2)$ and substitute $x = 2^{-1/4}$.

**Solution:**
**Answer:** 
1. $\frac{dy}{dx} = 2x \cos^{-1}(x^4) - \cos^{-1}(x^2)$.
2. At $x = 2^{-1/4}$, $x^2 = \frac{1}{\sqrt{2}}$ ($\cos^{-1} = \frac{\pi}{4}$) and $x^4 = \frac{1}{2}$ ($\cos^{-1} = \frac{\pi}{3}$).
3. Slope = $2^{3/4}\frac{\pi}{3} - \frac{\pi}{4} = \frac{\pi}{12}(4 \cdot 2^{3/4} - 3)$.

---

## Card 8
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [leibniz-rule, proofs, trigonometric-identities]
- **Source:** lesson-notes-example-3

**Front:**
Show that the derivative of $f(x) = \int_0^{\sin^2 x} \sin^{-1}(\sqrt{t})\,dt + \int_0^{\cos^2 x} \cos^{-1}(\sqrt{t})\,dt$ equals zero for all $x$.

**Hint:**
Differentiate both integrals using Leibniz rule and use the derivatives $\frac{d}{dx}(\sin^2 x) = \sin 2x$ and $\frac{d}{dx}(\cos^2 x) = -\sin 2x$.

**Solution:**
**Answer:** 
1. $f'(x) = \sin^{-1}(|\sin x|)\sin 2x + \cos^{-1}(|\cos x|)(-\sin 2x)$.
2. For $x \in [0, \pi/2]$, $\sin^{-1}(\sin x) = x$ and $\cos^{-1}(\cos x) = x$.
3. Thus $f'(x) = x \sin 2x - x \sin 2x = 0$.

---

## Card 9
- **Type:** application
- **Difficulty:** hard
- **Tags:** [double-integrals, product-rule, leibniz-rule]
- **Source:** lesson-notes-example-4

**Front:**
If $\phi(x) = \int_0^x (3t + 4)\left(\int_t^3 f(u)\,du\right)dt$, find an expression for $\phi''(x)$.

**Hint:**
First find $\phi'(x)$ using Leibniz rule on the outer integral, then differentiate $\phi'(x)$ using the product rule.

**Solution:**
**Answer:** 
1. $\phi'(x) = (3x + 4)\int_x^3 f(u)\,du$.
2. Differentiate using product rule: $\phi''(x) = 3\int_x^3 f(u)\,du + (3x + 4)\frac{d}{dx}\int_x^3 f(u)\,du$.
3. Since $\frac{d}{dx}\int_x^3 f(u)\,du = -f(x)$, $\phi''(x) = 3\int_x^3 f(u)\,du - (3x + 4)f(x)$.

---

## Card 10
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [local-extrema, critical-points, definitions]
- **Source:** lesson-notes-local-extrema

**Front:**
What are the three systematic steps to find local extrema of an integral-defined function $f(x) = \int_{g(x)}^{h(x)} \psi(t)\,dt$?

**Hint:**
Think about differentiation, critical points, and sign analysis.

**Solution:**
**Answer:** 
1. Differentiate $f(x)$ using the Leibniz rule to obtain $f'(x)$.
2. Solve $f'(x) = 0$ to find critical points.
3. Construct a sign chart (wavy curve) of $f'(x)$ to test sign changes.

---

## Card 11
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [local-extrema, sign-chart, rules]
- **Source:** lesson-notes-local-extrema

**Front:**
How do you classify a critical point $x = c$ as a local minimum or local maximum using the sign of $f'(x)$?

**Hint:**
Look at how $f'(x)$ transitions across $x = c$ from left to right.

**Solution:**
**Answer:** 
1. **Local minimum:** $f'(x)$ changes from negative to positive ($-\to+$).
2. **Local maximum:** $f'(x)$ changes from positive to negative ($+\to-$).
3. **Neither:** $f'(x)$ does not change sign.

---

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [local-extrema, polynomials, sign-chart]
- **Source:** lesson-notes-example-5

**Front:**
Find all critical points of $f(x) = \int_0^x (t - 1)(t - 2)^2\,dt$ and determine which is the point of minimum.

**Hint:**
Compute $f'(x) = (x - 1)(x - 2)^2$ and examine sign changes across critical points.

**Solution:**
**Answer:** 
1. $f'(x) = (x - 1)(x - 2)^2 = 0 \implies x = 1, 2$.
2. Since $(x-2)^2 \ge 0$, $f'(x)$ only changes sign (from $-$ to $+$) at $x = 1$.
3. Thus $x = 1$ is the unique point of local minimum.

---

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [local-extrema, coordinates, integration]
- **Source:** lesson-notes-example-5

**Front:**
Find the exact $y$-coordinate of the point of minimum for $f(x) = \int_0^x (t - 1)(t - 2)^2\,dt$.

**Hint:**
Evaluate $f(1) = \int_0^1 (t^3 - 5t^2 + 8t - 4)\,dt$.

**Solution:**
**Answer:** 
1. Expand integrand: $t^3 - 5t^2 + 8t - 4$.
2. Integrate from $0$ to $1$: $\left[\frac{t^4}{4} - \frac{5t^3}{3} + 4t^2 - 4t\right]_0^1$.
3. Compute: $\frac{1}{4} - \frac{5}{3} + 4 - 4 = -\frac{17}{12}$, giving $(1, -17/12)$.

---

## Card 14
- **Type:** application
- **Difficulty:** hard
- **Tags:** [local-extrema, quadratic-limits, factorization]
- **Source:** lesson-notes-example-6

**Front:**
Find all points of local maxima for $f(x) = \int_0^{x^2} \frac{t^2 - 5t + 4}{2 + e^t}\,dt$.

**Hint:**
Differentiate with Leibniz rule, factor the numerator completely, and check where $f'(x)$ changes from $+$ to $-$.

**Solution:**
**Answer:** 
1. $f'(x) = \frac{2x(x^4 - 5x^2 + 4)}{2 + e^{x^2}} = \frac{2x(x+2)(x+1)(x-1)(x-2)}{2 + e^{x^2}}$.
2. Critical points are $x = -2, -1, 0, 1, 2$ with alternating signs.
3. Sign changes from $+$ to $-$ occur at $x = -1$ and $x = 1$, which are local maxima.

---

## Card 15
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [modified-leibniz-theorem, parameter-integration, definitions]
- **Source:** lesson-notes-modified-leibniz

**Front:**
What is the Modified Leibniz Theorem (Differentiation Under the Integral Sign) used for?

**Hint:**
Think about integrals where a parameter $b$ appears inside the integrand itself rather than just in the limits.

**Solution:**
**Answer:** 
It allows differentiation of parameter-dependent definite integrals $\int_{g(b)}^{h(b)} f(x, b)\,dx$ with respect to the parameter $b$ by moving the derivative operator inside the integral as a partial derivative $\frac{\partial f}{\partial b}$.

---

## Card 16
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [modified-leibniz-theorem, formulas, partial-derivatives]
- **Source:** lesson-notes-modified-leibniz

**Front:**
State the general Modified Leibniz Theorem formula for $I(b) = \int_{g(b)}^{h(b)} f(x, b)\,dx$.

**Hint:**
Combine the integral of the partial derivative with respect to $b$ and the boundary term contributions from $h(b)$ and $g(b)$.

**Solution:**
**Answer:** 
$$\frac{dI}{db} = \int_{g(b)}^{h(b)} \frac{\partial f(x, b)}{\partial b}\,dx + f(h(b), b)h'(b) - f(g(b), b)g'(b)$$

---

## Card 17
- **Type:** application
- **Difficulty:** hard
- **Tags:** [modified-leibniz-theorem, logarithmic-denominators, evaluation]
- **Source:** lesson-notes-example-7

**Front:**
Evaluate $I(b) = \int_0^1 \frac{x^b - 1}{\ln x}\,dx$ for $b > -1$ using differentiation under the integral sign.

**Hint:**
Differentiate with respect to $b$ to cancel $\ln x$, integrate the resulting simple power in $x$, and then integrate with respect to $b$.

**Solution:**
**Answer:** 
1. $\frac{dI}{db} = \int_0^1 x^b\,dx = \frac{1}{b+1}$.
2. Integrating w.r.t $b$ gives $I(b) = \ln(b+1) + C$.
3. Since $I(0) = 0$, $C = 0$, so $I(b) = \ln(b+1)$.

---

## Card 18
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, chain-rule, leibniz-rule-traps]
- **Source:** lesson-notes-common-mistakes

**Front:**
Identify the error in this statement: "The derivative of $\int_x^{x^2} \tan t\,dt$ with respect to $x$ is $\tan(x^2) - \tan x$."

**Hint:**
Did the upper and lower limits get multiplied by their respective derivatives?

**Solution:**
**Answer:** 
**Answer:** The student forgot to multiply by the derivatives of the limits ($h'(x) = 2x$ and $g'(x) = 1$). The correct derivative is $2x \tan(x^2) - \tan x$.

---

## Card 19
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, sign-charts, local-extrema-traps]
- **Source:** lesson-notes-common-mistakes

**Front:**
Why is concluding that $x = 2$ is a local extremum for $f'(x) = (x - 1)(x - 2)^2$ a common JEE trap?

**Hint:**
Check the multiplicity of the root $x = 2$ and whether $f'(x)$ actually changes sign across $x = 2$.

**Solution:**
**Answer:** 
**Answer:** Because $(x-2)^2 \ge 0$ for all real $x$, $f'(x)$ does not change sign across $x = 2$ (it stays positive on both sides). Thus $x = 2$ is an inflection point/neither max nor min, not an extremum.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-practice, leibniz-rule, derivative-evaluation]
- **Source:** lesson-notes-quick-check

**Front:**
If $F(x) = \int_{x^2}^{x^3} \frac{1}{\ln t}\,dt$ ($x > 1$), find the exact value of $F'(e)$.

**Hint:**
Apply Leibniz rule to get $F'(x) = \frac{x(x-1)}{\ln x}$ and substitute $x = e$.

**Solution:**
**Answer:** 
1. $F'(x) = \frac{1}{\ln(x^3)}(3x^2) - \frac{1}{\ln(x^2)}(2x) = \frac{3x^2}{3\ln x} - \frac{2x}{2\ln x} = \frac{x(x-1)}{\ln x}$.
2. At $x = e$, $\ln e = 1$, so $F'(e) = \frac{e(e-1)}{1} = e(e-1)$.
