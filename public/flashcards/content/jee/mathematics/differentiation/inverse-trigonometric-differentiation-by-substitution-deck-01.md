---
deckId: "jee-mathematics-differentiation-inverse-trigonometric-differentiation-by-substitution-deck-01"
lessonId: "jee-mathematics-differentiation-inverse-trigonometric-differentiation-by-substitution"
title: "Inverse Trigonometric Differentiation by Substitution - Master Deck"
subject: "Mathematics"
chapter: "Differentiation"
description: "Comprehensive mastery deck covering standard substitutions, principal value branch splitting, piecewise derivatives, and advanced trigonometric reduction techniques."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [substitution, basics, rationale]
- **Source:** lesson-intro

**Front:**
What is the primary motivation for using trigonometric substitution when differentiating inverse trigonometric functions?

**Hint:**
Think about what happens when you differentiate a complex inverse trig function directly via the chain rule versus simplifying the inner expression first.

**Solution:**
**Answer:**
1. Direct differentiation of nested inverse trig functions often produces complex algebraic fractions, nested square roots, and cumbersome chain rules.
2. Trigonometric substitution replaces $x$ with a trigonometric function of $\theta$ to collapse the inner expression into a single standard trig ratio.
3. The inverse function cancels the trig function, leaving a simple linear or algebraic expression whose derivative can be found in one or two steps.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [substitutions, radicals, sum-of-squares]
- **Source:** standard-substitutions-1

**Front:**
Which standard substitution is used to eliminate square roots or rational terms of the form $x^2 + a^2$ or $\sqrt{x^2 + a^2}$?

**Hint:**
Recall the Pythagorean identity involving $\tan\theta$ and $\sec\theta$.

**Solution:**
**Answer:**
1. Put $x = a\tan\theta$ or $x = a\cot\theta$.
2. **Why it works:** $a^2\tan^2\theta + a^2 = a^2\sec^2\theta$, which directly eliminates the square root or denominator via the identity $1 + \tan^2\theta = \sec^2\theta$.
3. The parameter range is typically chosen as $\theta \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ for tangent substitution.

---

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [substitutions, radicals, difference-of-squares]
- **Source:** standard-substitutions-2

**Front:**
Which standard substitution is used for expressions containing $x^2 - a^2$ or $\sqrt{x^2 - a^2}$ where $|x| \ge a$?

**Hint:**
Think of the secant identity $\sec^2\theta - 1 = \tan^2\theta$.

**Solution:**
**Answer:**
1. Put $x = a\sec\theta$ or $x = a\text{cosec}\theta$.
2. **Why it works:** $a^2\sec^2\theta - a^2 = a^2\tan^2\theta$, which simplifies the square root to $a|\tan\theta|$.
3. This substitution is valid when $|x| \ge a$, ensuring real values for the secant function.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [substitutions, radicals, difference-from-constant]
- **Source:** standard-substitutions-3

**Front:**
Which standard substitution is used for expressions containing $a^2 - x^2$ or $\sqrt{a^2 - x^2}$ where $|x| \le a$?

**Hint:**
Recall the fundamental Pythagorean identity $1 - \sin^2\theta = \cos^2\theta$.

**Solution:**
**Answer:**
1. Put $x = a\sin\theta$ or $x = a\cos\theta$.
2. **Why it works:** $a^2 - a^2\sin^2\theta = a^2\cos^2\theta$, which simplifies the square root to $a|\cos\theta|$.
3. This substitution requires $|x| \le a$ so that $\sin\theta$ or $\cos\theta$ remains within $[-1, 1]$.

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [substitutions, double-angle, binomial-radicals]
- **Source:** standard-substitutions-4

**Front:**
What standard substitution should be used when **both** $\sqrt{a+x}$ and $\sqrt{a-x}$ appear in the same expression for $|x| \le a$?

**Hint:**
Think of the half-angle or double-angle formulas involving $1 + \cos 2\theta$ and $1 - \cos 2\theta$.

**Solution:**
**Answer:**
1. Put $x = a\cos 2\theta$ (or $x = a\cos\theta$).
2. **Why it works:** $a + a\cos 2\theta = 2a\cos^2\theta$ and $a - a\cos 2\theta = 2a\sin^2\theta$.
3. Both radicals simplify simultaneously into single trigonometric terms with squared factors.

---

## Card 6
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [derivation, arctan, double-angle]
- **Source:** example-1

**Front:**
Derive $\frac{dy}{dx}$ for $y = \cos^{-1}\left(\frac{1-x^2}{1+x^2}\right)$ when $x \in (0, 1)$ using substitution.

**Hint:**
Let $x = \tan\theta$ and use the double-angle formula for $\cos 2\theta$ in terms of $\tan\theta$.

**Solution:**
**Answer:**
1. Let $x = \tan\theta$, so $\theta = \tan^{-1} x$. For $x \in (0, 1)$, $0 < \theta < \frac{\pi}{4}$.
2. Substitute into the function: $y = \cos^{-1}\left(\frac{1-\tan^2\theta}{1+\tan^2\theta}\right) = \cos^{-1}(\cos 2\theta)$.
3. Since $0 < \theta < \frac{\pi}{4}$, $0 < 2\theta < \frac{\pi}{2}$, so $\cos^{-1}(\cos 2\theta) = 2\theta = 2\tan^{-1} x$.
4. Differentiating gives $\frac{dy}{dx} = \frac{2}{1+x^2}$.

---

## Card 7
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [principal-value, range, arcsin]
- **Source:** principal-value-ranges

**Front:**
State the exact principal value restriction for $u$ under which $\sin^{-1}(\sin u) = u$ holds true.

**Hint:**
Recall the defined range of the inverse sine function, $\sin^{-1} x \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$.

**Solution:**
**Answer:**
1. $\sin^{-1}(\sin u) = u$ holds **only** when $u \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$.
2. If $u$ falls outside this interval, periodicity and graph symmetry must be used to map $u$ into the principal range before simplification.
3. Failing to check this interval leads to incorrect constant slopes or sign errors in piecewise derivatives.

---

## Card 8
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [principal-value, range, arccos]
- **Source:** principal-value-ranges

**Front:**
State the exact principal value restriction for $u$ under which $\cos^{-1}(\cos u) = u$ holds true.

**Hint:**
Recall the defined range of the inverse cosine function, $\cos^{-1} x \in [0, \pi]$.

**Solution:**
**Answer:**
1. $\cos^{-1}(\cos u) = u$ holds **only** when $u \in [0, \pi]$.
2. For angles outside $[0, \pi]$ (such as when $u \in [\pi, 2\pi]$), the relation becomes $2\pi - u$ or $-u$ depending on the quadrant.
3. Always verify the domain of $x$ to determine the corresponding interval for $u = 2\theta$ or $3\theta$.

---

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [piecewise, arcsin, domain-splitting]
- **Source:** example-2

**Front:**
For $f(x) = \sin^{-1}\left(\frac{2x}{1+x^2}\right)$, what is the simplified algebraic form of $f(x)$ when $x > 1$?

**Hint:**
Let $x = \tan\theta$ with $\theta \in \left(0, \frac{\pi}{2}\right)$ and examine the range of $2\theta$.

**Solution:**
**Answer:**
1. Let $x = \tan\theta$. For $x > 1$, $\theta \in \left(\frac{\pi}{4}, \frac{\pi}{2}\right)$, which means $2\theta \in \left(\frac{\pi}{2}, \pi\right)$.
2. In this second quadrant interval, $\sin^{-1}(\sin 2\theta) = \pi - 2\theta$.
3. Substituting back gives $f(x) = \pi - 2\tan^{-1} x$.

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [piecewise, derivative, arcsin]
- **Source:** example-2

**Front:**
Find $\frac{dy}{dx}$ for $f(x) = \sin^{-1}\left(\frac{2x}{1+x^2}\right)$ in the region where $x > 1$.

**Hint:**
Differentiate the simplified branch expression $f(x) = \pi - 2\tan^{-1} x$.

**Solution:**
**Answer:**
1. For $x > 1$, the function simplifies to $f(x) = \pi - 2\tan^{-1} x$ (derived from the branch $2\theta \in \left(\frac{\pi}{2}, \pi\right)$).
2. Differentiating $\pi$ gives $0$.
3. Differentiating $-2\tan^{-1} x$ gives $-\frac{2}{1+x^2}$.

---

## Card 11
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [non-differentiability, boundary-points, arcsin]
- **Source:** example-2

**Front:**
Does the derivative $f'(1)$ exist for $f(x) = \sin^{-1}\left(\frac{2x}{1+x^2}\right)$? Justify briefly.

**Hint:**
Check and compare the left-hand derivative $f'(1^-)$ and right-hand derivative $f'(1^+)$.

**Solution:**
**Answer:**
1. No, $f'(1)$ does not exist.
2. For $-1 < x < 1$, $f'(x) = \frac{2}{1+x^2}$, giving $f'(1^-) = \frac{2}{1+1} = +1$.
3. For $x > 1$, $f'(x) = -\frac{2}{1+x^2}$, giving $f'(1^+) = -\frac{2}{1+1} = -1$.
4. Since $f'(1^-) \ne f'(1^+)$, the function is not differentiable at $x = 1$.

---

## Card 12
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [derivation, nested-radicals, cotangent]
- **Source:** example-3

**Front:**
Outline the substitution strategy to simplify $y = \sin^2\left(\cot^{-1}\sqrt{\frac{1+x}{1-x}}\right)$ for $x \in (-1, 1)$.

**Hint:**
Use Standard Substitution 4 by putting $x = \cos 2\theta$ to eliminate both $\sqrt{1+x}$ and $\sqrt{1-x}$.

**Solution:**
**Answer:**
1. Let $x = \cos 2\theta$ with $\theta \in \left(0, \frac{\pi}{2}\right)$.
2. Then $1+x = 2\cos^2\theta$ and $1-x = 2\sin^2\theta$, so the radical becomes $\sqrt{\cot^2\theta} = \cot\theta$.
3. The expression collapses to $\sin^2(\cot^{-1}(\cot\theta)) = \sin^2\theta = \frac{1-x}{2}$.
4. Differentiating gives $\frac{dy}{dx} = -\frac{1}{2}$.

---

## Card 13
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [substitutions, rational-products, intervals]
- **Source:** standard-substitutions-5

**Front:**
Which standard substitution is used for expressions containing $\sqrt{(x-a)(b-x)}$ or $\sqrt{\frac{x-a}{b-x}}$ where $a < x < b$?

**Hint:**
Express $x$ as a weighted average of trigonometric squares involving $a$ and $b$.

**Solution:**
**Answer:**
1. Put $x = a\cos^2\theta + b\sin^2\theta$ (or $x = a + (b-a)\sin^2\theta$).
2. **Why it works:** $x - a = (b-a)\sin^2\theta$ and $b - x = (b-a)\cos^2\theta$.
3. This choice turns both linear factors under the radical into perfect squares, simplifying the expression to trigonometric ratios.

---

## Card 14
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [substitutions, secant-tangent, intervals]
- **Source:** standard-substitutions-6

**Front:**
Which standard substitution is used for expressions containing $\sqrt{(x-a)(x-b)}$ or $\sqrt{\frac{x-a}{x-b}}$ where $x > b > a$?

**Hint:**
Use a secant-tangent combination that utilizes $\sec^2\theta - 1 = \tan^2\theta$.

**Solution:**
**Answer:**
1. Put $x = a\sec^2\theta - b\tan^2\theta$ or similar linear secant-tangent forms.
2. **Why it works:** This substitution exploits $\sec^2\theta - 1 = \tan^2\theta$ to convert both linear factors into proportional squares of trigonometric functions.
3. It is designed specifically for domains where $x$ lies outside the interval $[a, b]$.

---

## Card 15
- **Type:** application
- **Difficulty:** hard
- **Tags:** [triple-angle, rational-arcsin, substitution]
- **Source:** example-4

**Front:**
How can the rational fraction $\frac{3x^4+6x^2-1}{(x^2+1)^3}$ be rewritten to reveal a triple-angle substitution?

**Hint:**
Express the numerator in powers of $(x^2+1)$ by adding and subtracting constants.

**Solution:**
**Answer:**
1. Notice that $3(x^2+1)^2 - 4 = 3(x^4 + 2x^2 + 1) - 4 = 3x^4 + 6x^2 - 1$.
2. Divide term by term by $(x^2+1)^3$ to obtain:
   $$\frac{3}{x^2+1} - \frac{4}{(x^2+1)^3}$$
3. Setting $\frac{1}{x^2+1} = \sin\theta$ transforms this into $3\sin\theta - 4\sin^3\theta = \sin 3\theta$.

---

## Card 16
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [diagram, principal-ranges, visual]
- **Source:** principal-value-ranges

**Asset:** assets/inverse-trig-principal-ranges.webp

**Front:**
Referring to the principal value ranges shown in the diagram, why is the graph of $y = \sin^{-1}(\sin x)$ a periodic sawtooth wave rather than a straight line $y = x$ for all real $x$?

**Hint:**
Consider the definition of $\sin^{-1} x$ as a function restricted to a one-to-one output interval.

**Solution:**
**Answer:**
1. The function $\sin^{-1} x$ is defined strictly with output range $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ to make it invertible.
2. For $\sin^{-1}(\sin x)$ to return an angle whose sine is $\sin x$, the output must always lie within $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$.
3. Thus, outside this fundamental interval, the graph folds back linearly (forming triangular sawtooth segments), matching piecewise linear branches like $\pi - x$ or $x - \pi$.

---

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [traps, domain-checking, radicals]
- **Source:** common-mistakes

**Front:**
What common error occurs when simplifying $\sqrt{\cot^2\theta}$ during inverse trigonometric substitutions, and how do you avoid it?

**Hint:**
Remember the property $\sqrt{u^2} = |u|$.

**Solution:**
**Answer:**
1. **Wrong:** Writing $\sqrt{\cot^2\theta} = \cot\theta$ unconditionally without checking the sign of $\cot\theta$ in the given interval of $\theta$.
2. **Right:** Always determine the exact quadrant and sign of the trigonometric ratio in the specified interval of $\theta$.
3. If $\cot\theta < 0$, $\sqrt{\cot^2\theta} = -\cot\theta$; only drop the square root directly when $\theta$ is restricted to a domain where the ratio is positive.

---

## Card 18
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [substitutions, bracket-substitution, rationalization]
- **Source:** standard-substitutions-7

**Front:**
What substitution strategy is recommended for algebraic expressions containing powers of $(\sqrt{x^2+a^2} \pm x)$ or $(x \pm \sqrt{x^2-a^2})$?

**Hint:**
Instead of trigonometric ratios, try substituting the entire radical bracket equal to a single variable $t$.

**Solution:**
**Answer:**
1. Put the entire binomial bracket equal to $t$ (e.g., let $t = \sqrt{x^2+a^2} \pm x$).
2. **Why it works:** Differentiating or rationalizing $t$ yields a clean algebraic relation between $\frac{dt}{dx}$ and $\frac{t}{\sqrt{x^2 \pm a^2}}$, completely avoiding high-power chain rules and heavy trigonometric expansions.
3. This is particularly effective for logarithmic or high-degree inverse algebraic derivatives.

---

## Card 19
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz, derivative-evaluation, arcsin]
- **Source:** quiz-adaptation-itsb-3

**Front:**
If $f(x) = \sin^{-1}\left(\frac{2x}{1+x^2}\right)$, what is the exact value of $f'(3)$?

**Hint:**
First determine which domain interval $x = 3$ belongs to, and write down the appropriate simplified branch of $f(x)$.

**Solution:**
**Answer:**
1. Since $3 > 1$, $f(x)$ corresponds to the branch $f(x) = \pi - 2\tan^{-1} x$.
2. On this interval, the derivative is $f'(x) = -\frac{2}{1+x^2}$.
3. Substituting $x = 3$ gives $f'(3) = -\frac{2}{1+3^2} = -\frac{2}{10} = -\frac{1}{5}$.

---

## Card 20
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [comparison, direct-vs-substitution, efficiency]
- **Source:** comparison-methods

**Front:**
Compare direct chain-rule differentiation vs. substitution-based differentiation for $y = \tan^{-1}\left(\frac{3x - x^3}{1 - 3x^2}\right)$. Which is more efficient and why?

**Hint:**
Consider the triple-angle identity for $\tan 3\theta$ when $x = \tan\theta$.

**Solution:**
**Answer:**
1. **Direct chain rule:** Requires applying $\frac{d}{dx}(\tan^{-1} u) = \frac{1}{1+u^2} \cdot \frac{du}{dx}$ where $u$ is a cubic rational function, leading to massive polynomial expansion and tedious quotient rule algebra.
2. **Substitution ($x = \tan\theta$):** The inner expression becomes $\frac{3\tan\theta - \tan^3\theta}{1 - 3\tan^2\theta} = \tan 3\theta$.
3. Thus $y = \tan^{-1}(\tan 3\theta) = 3\theta = 3\tan^{-1} x$, whose derivative is instantly $\frac{3}{1+x^2}$. Substitution is vastly more efficient.
