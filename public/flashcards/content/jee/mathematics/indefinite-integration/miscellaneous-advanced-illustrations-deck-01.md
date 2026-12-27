---
deckId: "jee-mathematics-indefinite-integration-miscellaneous-advanced-illustrations-deck-01"
lessonId: "jee-mathematics-indefinite-integration-miscellaneous-advanced-illustrations"
title: "Miscellaneous Advanced JEE Illustrations - Deck 1"
subject: "Mathematics"
chapter: "Indefinite Integration"
description: "Advanced techniques including power extraction with cot x, algebraic twins, and linear-over-quadratic splitting for complex indefinite integrals."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** ["indefinite-integration", "miscellaneous", "power-extraction"]
- **Source:** miscellaneous-advanced-illustrations.md

**Front:** What is the primary indicator that an integrand containing fractional powers of $\sin x$ and $\cos x$ requires the power-extraction method using $\cot x$ or $\tan x$?
**Hint:** Look at what happens when neither $\sin x$ nor $\cos x$ has its derivative cleanly isolated in the denominator.
**Solution:**
**Answer:** When an integrand contains expressions like $(\sin^m x + \cos^m x)^k$ where direct substitution fails because neither derivative is isolated, factoring out $\sin^m x$ or $\cos^m x$ creates a derivative term (such as $\operatorname{cosec}^2 x$) multiplied by a power of $\cot x$.

## Card 2
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** ["indefinite-integration", "inverse-tangent", "geometry"]
- **Source:** miscellaneous-advanced-illustrations.md
- **Asset:** assets/arctan-curve.webp

**Front:** What standard transcendental function appears repeatedly as the antiderivative after evaluating integrals involving symmetric tangent substitutions and algebraic twins?
**Hint:** It is the inverse circular function whose graph passes through the origin with slope 1 at $x = 0$.
**Solution:**
**Answer:** The inverse tangent function $\tan^{-1}(x)$ (or $\arctan x$), whose antiderivative and transformed variable forms frequently resolve quadratic denominators.

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** ["indefinite-integration", "trigonometric-identities", "power-extraction"]
- **Source:** miscellaneous-advanced-illustrations.md

**Front:** When factoring $\sin^m x$ out of $(\sin^m x + \cos^m x)^k$, how does the expression rewrite in terms of cotangent?
**Hint:** Factor $\sin^m x$ out of the binomial raised to power $k$.
**Solution:**
**Answer:** $(\sin^m x + \cos^m x)^k = \left[\sin^m x (1 + \cot^m x)\right]^k = \sin^{mk} x (1 + \cot^m x)^k$.

## Card 4
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** ["indefinite-integration", "power-extraction", "substitution"]
- **Source:** miscellaneous-advanced-illustrations.md

**Front:** In evaluating $\int \frac{\sqrt{\sin x}}{\cos^{9/2} x}\,dx$, what substitution reduces the integral after rewriting as $\int \sqrt{\tan x}\,\sec^4 x\,dx$?
**Hint:** Split $\sec^4 x$ into $(1 + \tan^2 x)\sec^2 x$.
**Solution:**
**Answer:** Let $\tan x = t$, so $\sec^2 x\,dx = dt$. The integral becomes $\int \sqrt{t}(1 + t^2)\,dt = \int (t^{1/2} + t^{5/2})\,dt$, which evaluates to $\frac{2}{3}\tan^{3/2} x + \frac{2}{7}\tan^{7/2} x + C$.

## Card 5
- **Type:** application
- **Difficulty:** medium
- **Tags:** ["indefinite-integration", "power-extraction", "cotangent"]
- **Source:** miscellaneous-advanced-illustrations.md

**Front:** How do you evaluate $I = \int \frac{\cos^4 x}{\sin^3 x (\sin^5 x + \cos^5 x)^{3/5}}\,dx$ by extracting $\sin^5 x$?
**Hint:** Express the denominator fractional power as $\sin^3 x (1 + \cot^5 x)^{3/5}$ and substitute $1 + \cot^5 x = t$.
**Solution:**
**Answer:** 
1. Factor $\sin^5 x$ out to get $\sin^3 x(1 + \cot^5 x)^{3/5}$.
2. Rewrite the remaining trigonometric term as $\frac{\cos^4 x}{\sin^6 x} = \cot^4 x \operatorname{cosec}^2 x$.
3. Substitute $1 + \cot^5 x = t \implies \cot^4 x \operatorname{cosec}^2 x\,dx = -\frac{dt}{5}$.
4. Integrate $-\frac{1}{5}\int t^{-3/5}\,dt = -\frac{1}{2}(1 + \cot^5 x)^{2/5} + C$.

## Card 6
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** ["indefinite-integration", "algebraic-twins", "substitution"]
- **Source:** miscellaneous-advanced-illustrations.md

**Front:** When applying the algebraic twin method to $\int \frac{1 + 1/p^2}{p^2 + 1/p^2 + a}\,dp$, what substitution is used for the numerator $1 + 1/p^2$?
**Hint:** Complete the square in the denominator as $(p - 1/p)^2 + \text{constant}$.
**Solution:**
**Answer:** Substitute $p - \frac{1}{p} = k$, which gives $\left(1 + \frac{1}{p^2}\right)dp = dk$ and transforms the denominator into $k^2 + (a+2)$.

## Card 7
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** ["indefinite-integration", "algebraic-twins", "quartic-denominator"]
- **Source:** miscellaneous-advanced-illustrations.md

**Front:** Outline the steps to evaluate $\int \frac{4}{\sin^4 x + \cos^4 x}\,dx$ using algebraic twins.
**Hint:** Divide numerator and denominator by $\cos^4 x$, substitute $\tan x = t$, then divide by $t^2$.
**Solution:**
**Answer:**
1. Divide numerator and denominator by $\cos^4 x$ to get $4\int \frac{(\tan^2 x + 1)\sec^2 x}{1 + \tan^4 x}\,dx$.
2. Put $\tan x = t \implies 4\int \frac{1 + t^2}{1 + t^4}\,dt$.
3. Divide by $t^2$ to obtain $4\int \frac{1 + 1/t^2}{(t - 1/t)^2 + 2}\,dt$.
4. Substitute $t - 1/t = z$ to get $2\sqrt{2}\tan^{-1}\left(\frac{\tan x - \cot x}{\sqrt{2}}\right) + C$.

## Card 8
- **Type:** formula
- **Difficulty:** medium
- **Tags:** ["indefinite-integration", "algebraic-twins", "splitting"]
- **Source:** miscellaneous-advanced-illustrations.md

**Front:** How is the numerator $1$ split when evaluating $\int \frac{1}{x^4 + 5x^2 + 1}\,dx$ using algebraic twins?
**Hint:** Express $1$ as half the sum of $(1 + x^2)$ and $(1 - x^2)$.
**Solution:**
**Answer:** $1 = \frac{1}{2}\left[(1 + x^2) + (1 - x^2)\right]$, which allows splitting the integral into two symmetric parts with numerators $1 + x^2$ and $1 - x^2$.

## Card 9
- **Type:** application
- **Difficulty:** hard
- **Tags:** ["indefinite-integration", "algebraic-twins", "partial-fractions"]
- **Source:** miscellaneous-advanced-illustrations.md

**Front:** What are the resulting inverse tangent terms after splitting $\int \frac{1}{x^4 + 5x^2 + 1}\,dx$ into twin integrals?
**Hint:** Complete the square with $(x - 1/x)^2 + 7$ and $(x + 1/x)^2 + 3$.
**Solution:**
**Answer:**
$\frac{1}{2\sqrt{7}}\tan^{-1}\left(\frac{x - 1/x}{\sqrt{7}}\right) - \frac{1}{2\sqrt{3}}\tan^{-1}\left(\frac{x + 1/x}{\sqrt{3}}\right) + C$.

## Card 10
- **Type:** trap
- **Difficulty:** hard
- **Tags:** ["indefinite-integration", "trigonometric-integrals", "common-mistakes"]
- **Source:** miscellaneous-advanced-illustrations.md

**Front:** What is a common mistake when evaluating $\int \frac{dx}{\cos^6 x + \sin^6 x}$ after dividing by $\cos^6 x$ and substituting $\tan x = p$?
**Hint:** Failing to factor $1 + p^6$ correctly into $(1 + p^2)(p^4 - p^2 + 1)$.
**Solution:**
**Answer:** Forgetting to cancel the $(1 + p^2)$ term from numerator and denominator, which leads to an intractable sixth-degree polynomial denominator instead of the clean quadratic $p^4 - p^2 + 1$.

## Card 11
- **Type:** definition
- **Difficulty:** medium
- **Tags:** ["indefinite-integration", "linear-over-quadratic", "substitution"]
- **Source:** miscellaneous-advanced-illustrations.md

**Front:** What substitution transforms $\int \frac{2\sin 2x - \cos x}{6 - \cos^2 x - 4\sin x}\,dx$ into a rational algebraic integral?
**Hint:** Use the identity $\sin 2x = 2\sin x\cos x$ and $\cos^2 x = 1 - \sin^2 x$.
**Solution:**
**Answer:** Substitute $\sin x = t$, so that $\cos x\,dx = dt$. The integral becomes $\int \frac{4t - 1}{t^2 - 4t + 5}\,dt$.

## Card 12
- **Type:** formula
- **Difficulty:** medium
- **Tags:** ["indefinite-integration", "linear-over-quadratic", "splitting"]
- **Source:** miscellaneous-advanced-illustrations.md

**Front:** In linear-over-quadratic splitting of $\int \frac{pt + q}{at^2 + bt + c}\,dt$, how do you express the linear numerator $pt + q$?
**Hint:** Express it as $\lambda \times (\text{derivative of denominator}) + \mu$.
**Solution:**
**Answer:** $pt + q = \lambda(2at + b) + \mu$, where $\lambda = \frac{p}{2a}$ and $\mu = q - \frac{pb}{2a}$.

## Card 13
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** ["indefinite-integration", "linear-over-quadratic", "coefficients"]
- **Source:** miscellaneous-advanced-illustrations.md

**Front:** For the integral $\int \frac{4t - 1}{t^2 - 4t + 5}\,dt$, what are the values of $\lambda$ and $\mu$ in $4t - 1 = \lambda(2t - 4) + \mu$?
**Hint:** Match coefficients of $t$ and constant terms on both sides.
**Solution:**
**Answer:** $2\lambda = 4 \implies \lambda = 2$; $-4\lambda + \mu = -1 \implies -8 + \mu = -1 \implies \mu = 7$. Thus $\lambda = 2, \mu = 7$.

## Card 14
- **Type:** application
- **Difficulty:** hard
- **Tags:** ["indefinite-integration", "linear-over-quadratic", "evaluation"]
- **Source:** miscellaneous-advanced-illustrations.md

**Front:** What is the complete evaluated form of $\int \frac{4t - 1}{t^2 - 4t + 5}\,dt$ after splitting?
**Hint:** The first part gives a logarithmic term and the second gives an inverse tangent term.
**Solution:**
**Answer:** $2\ln|t^2 - 4t + 5| + 7\tan^{-1}(t - 2) + C$. Replacing $t = \sin x$ yields $2\ln|\sin^2 x - 4\sin x + 5| + 7\tan^{-1}(\sin x - 2) + C$.

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** ["indefinite-integration", "radicals", "trigonometric-substitution"]
- **Source:** miscellaneous-advanced-illustrations.md

**Front:** Why is $x = a\cos 2\theta$ the ideal substitution for integrands containing $\sqrt{\frac{a - x}{a + x}}$?
**Hint:** Use the half-angle trigonometric identity for $1 - \cos 2\theta$ and $1 + \cos 2\theta$.
**Solution:**
**Answer:** Because $\frac{a - a\cos 2\theta}{a + a\cos 2\theta} = \frac{1 - \cos 2\theta}{1 + \cos 2\theta} = \frac{2\sin^2\theta}{2\cos^2\theta} = \tan^2\theta$, which simplifies cleanly to $\tan\theta$ under the radical.

## Card 16
- **Type:** definition
- **Difficulty:** easy
- **Tags:** ["indefinite-integration", "inverse-trigonometry", "domain"]
- **Source:** miscellaneous-advanced-illustrations.md

**Front:** What is the principal domain of $\sin^{-1}(x)$ where $\sin^{-1}(\sin\theta) = \theta$ holds identically?
**Hint:** The interval spanning from negative half-pi to positive half-pi.
**Solution:**
**Answer:** $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$.

## Card 17
- **Type:** formula
- **Difficulty:** medium
- **Tags:** ["indefinite-integration", "trigonometric-identities", "tangent-difference"]
- **Source:** miscellaneous-advanced-illustrations.md

**Front:** State the trigonometric expansion identity for $\tan\left(\frac{\pi}{4} - x\right)$ in terms of $\tan x$.
**Hint:** Use $\tan(A - B) = \frac{\tan A - \tan B}{1 + \tan A \tan B}$ with $A = \pi/4$.
**Solution:**
**Answer:** $\tan\left(\frac{\pi}{4} - x\right) = \frac{1 - \tan x}{1 + \tan x}$.

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** ["indefinite-integration", "absolute-value", "logarithm-domain"]
- **Source:** miscellaneous-advanced-illustrations.md

**Front:** Why must absolute value bars be included inside logarithmic antiderivatives such as $\ln|at^2 + bt + c|$?
**Hint:** Logarithms are only defined for strictly positive real numbers.
**Solution:**
**Answer:** Because the argument of a logarithm must be strictly positive, and algebraic expressions can take negative values unless enclosed in absolute value bars (unless the quadratic is proved strictly positive, e.g., $t^2 - 4t + 5 > 0$).

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** ["indefinite-integration", "arcsine", "principal-domain"]
- **Source:** miscellaneous-advanced-illustrations.md
- **Asset:** assets/arcsin-curve.webp

**Front:** What key feature does the graph of $y = \arcsin(x)$ exhibit at its endpoints $x = -1$ and $x = 1$?
**Hint:** Look at the tangents at the boundary of the domain.
**Solution:**
**Answer:** The tangent lines become vertical (slope approaches infinity) as $x$ approaches $-1$ and $1$.

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** ["indefinite-integration", "multiple-choice", "advanced-integral"]
- **Source:** miscellaneous-advanced-illustrations.md

**Front:** If $\int \frac{dx}{\cos^6 x + \sin^6 x} = \tan^{-1}(f(x)) + C$, what is $f(x)$ in terms of trigonometric functions?
**Hint:** Divide by $\cos^6 x$, substitute $\tan x = p$, reduce, and substitute $p - 1/p = k$.
**Solution:**
**Answer:** $f(x) = \tan x - \cot x$ (or equivalently $-2\cot 2x$).
