---
deckId: "jee-mathematics-application-of-derivatives-aod-errors-and-approximations-deck-01"
lessonId: "jee-mathematics-application-of-derivatives-aod-errors-and-approximations"
title: "Errors and Approximations Using Differentials Deck 1"
subject: "Mathematics"
chapter: "Application of Derivatives (AOD)"
description: "Core concepts of exact errors, linear differentials, linear approximation formulas, basic numerical approximations, and geometric interpretations."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [errors, differentials, definition]
- **Source:** errors-and-approximations.md

**Front:**
What is the exact corresponding error or change $\delta y$ in $y = f(x)$ when the input $x$ changes by a small error $\delta x$?

**Hint:**
Think about the difference between the function evaluated at the perturbed input and the original input.

**Solution:**
**Answer:**
1. The exact error is given by $\delta y = f(x + \delta x) - f(x)$.
2. It represents the exact vertical difference along the curve $y = f(x)$ between $x$ and $x + \delta x$.

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [differentials, tangent, approximation]
- **Source:** errors-and-approximations.md

**Front:**
How is the differential $dy$ of $y = f(x)$ defined in terms of the derivative $f'(x)$ and the input increment $\delta x$?

**Hint:**
It relates the derivative slope to the horizontal shift $\delta x$.

**Solution:**
**Answer:**
1. The differential is defined as $dy = f'(x) \, \delta x$.
2. It represents the linear change along the tangent line rather than the curve.

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [linear-approximation, formula, differentials]
- **Source:** errors-and-approximations.md

**Front:**
State the linear approximation formula for $f(x + \delta x)$ derived from the differential approximation $\delta y \approx dy$.

**Hint:**
Isolate $f(x + \delta x)$ from the relation $f(x + \delta x) - f(x) \approx f'(x) \, \delta x$.

**Solution:**
**Answer:**
1. Start with $\delta y \approx dy \implies f(x + \delta x) - f(x) \approx f'(x) \, \delta x$.
2. Rearranging gives the linear approximation formula: $f(x + \delta x) \approx f(x) + f'(x) \, \delta x$.

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [differential-formula, derivative, rules]
- **Source:** errors-and-approximations.md

**Front:**
If $y = x^n$, what is the differential $dy$ in terms of $x$ and $\delta x$?

**Hint:**
Apply the power rule to find $dy/dx$ first.

**Solution:**
**Answer:**
1. Find the derivative: $\frac{dy}{dx} = n x^{n-1}$.
2. Multiply by $\delta x$: $dy = n x^{n-1} \, \delta x$.

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [square-root, differentials, formula]
- **Source:** errors-and-approximations.md

**Front:**
For $f(x) = \sqrt{x}$, what is the formula for the differential $dy$ corresponding to a small increment $\Delta x$?

**Hint:**
Differentiate $\sqrt{x}$ with respect to $x$.

**Solution:**
**Answer:**
1. Compute the derivative: $f'(x) = \frac{1}{2\sqrt{x}}$.
2. Multiply by $\Delta x$: $dy = \frac{\Delta x}{2\sqrt{x}}$.

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [cube-root, differentials, formula]
- **Source:** errors-and-approximations.md

**Front:**
For $f(x) = x^{1/3}$, what is the exact formula for the differential $dy$ at a base point $x$ with increment $\Delta x$?

**Hint:**
Use the power rule with $n = 1/3$.

**Solution:**
**Answer:**
1. Compute the derivative: $f'(x) = \frac{1}{3} x^{-2/3} = \frac{1}{3x^{2/3}}$.
2. Form the differential: $dy = \frac{\Delta x}{3x^{2/3}}$.

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [reciprocal, differentials, formula]
- **Source:** errors-and-approximations.md

**Front:**
For $f(x) = \frac{1}{x}$, what is the differential $dy$ for a small change $\delta x$ at $x$?

**Hint:**
Rewrite as $x^{-1}$ and apply the power rule.

**Solution:**
**Answer:**
1. Differentiate: $f'(x) = -\frac{1}{x^2}$.
2. Multiply by $\delta x$: $dy = -\frac{\delta x}{x^2}$.

## Card 8
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [trigonometric, differentials, sine]
- **Source:** errors-and-approximations.md

**Front:**
If $y = \sin x$, what is the differential $dy$ in terms of $x$ and $\delta x$?

**Hint:**
Recall the derivative of $\sin x$.

**Solution:**
**Answer:**
1. Differentiate: $\frac{dy}{dx} = \cos x$.
2. Form the differential: $dy = \cos x \, \delta x$.

## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [first-principles, derivative, limits, differentials]
- **Source:** errors-and-approximations.md

**Front:**
Show how the differential relation $dy = f'(x) \, \delta x$ arises from the limit definition of the derivative as $\delta x \to 0$.

**Hint:**
Start with $\lim_{\delta x \to 0} \frac{f(x + \delta x) - f(x)}{\delta x} = f'(x)$.

**Solution:**
**Answer:**
1. By definition, $\lim_{\delta x \to 0} \frac{\delta y}{\delta x} = f'(x)$.
2. For very small $\delta x$, the ratio $\frac{\delta y}{\delta x}$ is approximately equal to $f'(x)$.
3. Multiplying both sides by $\delta x$ yields $\delta y \approx f'(x) \, \delta x$, defining the differential $dy = f'(x) \, \delta x$.

## Card 10
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [linear-approximation, tangent-line, derivation]
- **Source:** errors-and-approximations.md

**Front:**
Briefly derive the linear approximation formula $f(x + \delta x) \approx f(x) + f'(x) \, \delta x$ using the definition of $\delta y$.

**Hint:**
Express $\delta y$ as $f(x + \delta x) - f(x)$ and substitute $\delta y \approx dy$.

**Solution:**
**Answer:**
1. Write the exact change: $\delta y = f(x + \delta x) - f(x)$.
2. Substitute the differential approximation $\delta y \approx f'(x) \, \delta x$.
3. Rearrange to isolate $f(x + \delta x)$: $f(x + \delta x) \approx f(x) + f'(x) \, \delta x$.

## Card 11
- **Type:** application
- **Difficulty:** easy
- **Tags:** [numerical-approximation, square-root, calculation]
- **Source:** errors-and-approximations.md

**Front:**
Using differentials with $x = 25$ and $\Delta x = 0.2$, calculate the approximate value of $\sqrt{25.2}$.

**Hint:**
Use $f(25.2) \approx \sqrt{25} + \frac{\Delta x}{2\sqrt{25}}$.

**Solution:**
**Answer:**
1. Set $f(x) = \sqrt{x}$, $x = 25$, $\Delta x = 0.2$.
2. Evaluate $f(25) = 5$ and $f'(25) = \frac{1}{10} = 0.1$.
3. Compute $dy = 0.1 \times 0.2 = 0.02$.
4. Approximate $\sqrt{25.2} \approx 5 + 0.02 = 5.02$.

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [numerical-approximation, cube-root, calculation]
- **Source:** errors-and-approximations.md

**Front:**
Using differentials with $x = 27$ and $\Delta x = -1$, find the approximate value of $26^{1/3}$.

**Hint:**
Choose $f(x) = x^{1/3}$, compute $f'(27)$, and apply $f(26) \approx f(27) + f'(27)\Delta x$.

**Solution:**
**Answer:**
1. Set $f(x) = x^{1/3}$, $x = 27$, $\Delta x = -1$.
2. Compute $f(27) = 3$ and $f'(27) = \frac{1}{3(27)^{2/3}} = \frac{1}{27}$.
3. Evaluate $dy = \frac{1}{27} \times (-1) = -\frac{1}{27} \approx -0.037$.
4. Approximate $26^{1/3} \approx 3 - 0.037 = 2.963$.

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [numerical-approximation, fourth-root, calculation]
- **Source:** errors-and-approximations.md

**Front:**
Using differentials with $x = 81$ and $\Delta x = -0.5$, find the approximate value of $(80.5)^{1/4}$.

**Hint:**
Note that $81^{1/4} = 3$ and $f'(x) = \frac{1}{4x^{3/4}}$.

**Solution:**
**Answer:**
1. Set $f(x) = x^{1/4}$, $x = 81$, $\Delta x = -0.5$.
2. Compute $f(81) = 3$ and $f'(81) = \frac{1}{4 \times 27} = \frac{1}{108}$.
3. Evaluate $dy = \frac{1}{108} \times (-0.5) = -\frac{1}{216} \approx -0.00463$.
4. Approximate $(80.5)^{1/4} \approx 3 - 0.00463 = 2.99537$.

## Card 14
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [exact-error, differential, comparison]
- **Source:** errors-and-approximations.md

**Front:**
For $y = x^2$ at $x = 3$ with $\delta x = 0.1$, compare the exact error $\delta y$ and the differential $dy$. What is their difference?

**Hint:**
Compute $\delta y = (3.1)^2 - 3^2$ and $dy = 2(3)(0.1)$.

**Solution:**
**Answer:**
1. Exact error $\delta y = 9.61 - 9 = 0.61$.
2. Differential $dy = 6 \times 0.1 = 0.6$.
3. Difference is $|\delta y - dy| = |0.61 - 0.6| = 0.01$.

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [error-analysis, quadratic-function, comparison]
- **Source:** errors-and-approximations.md

**Front:**
For $y = x^2 + 2x$ at $x = 2$ with $\delta x = 0.1$, find the exact error $\delta y$, the differential $dy$, and their difference $\delta y - dy$.

**Hint:**
Evaluate $f(2.1) - f(2)$ for exact error and $f'(2)\delta x$ for differential.

**Solution:**
**Answer:**
1. $f(2) = 8$, $f(2.1) = 8.61 \implies \delta y = 0.61$.
2. $f'(x) = 2x + 2 \implies f'(2) = 6 \implies dy = 6 \times 0.1 = 0.6$.
3. Difference $\delta y - dy = 0.61 - 0.6 = 0.01$.

## Card 16
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, negative-increment, sign-error]
- **Source:** errors-and-approximations.md

**Front:**
Why is it a critical mistake to use $\Delta x = 1$ instead of $\Delta x = -1$ when approximating $26^{1/3}$ starting from $x = 27$?

**Hint:**
Consider how $\Delta x$ is defined from the target value and the base point.

**Solution:**
**Answer:**
1. Increment is defined as $\Delta x = (\text{target value}) - (\text{base point})$.
2. For $26^{1/3}$, target is $26$ and base point is $27$, so $\Delta x = 26 - 27 = -1$.
3. Using $+1$ would approximate $28^{1/3}$ instead of $26^{1/3}$, resulting in a completely wrong direction.

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [approximation-limits, large-increment, error-trap]
- **Source:** errors-and-approximations.md

**Front:**
What happens to the accuracy of the differential approximation $f(x + \Delta x) \approx f(x) + f'(x)\Delta x$ if $\Delta x$ is chosen to be very large (e.g., $\Delta x = 5$)?

**Hint:**
Think about how closely a curve resembles its tangent line far away from the point of tangency.

**Solution:**
**Answer:**
1. Linear approximation relies on the curve being very close to its tangent line locally.
2. For large $\Delta x$, the curve departs significantly from the tangent line due to curvature (second derivative effects).
3. This leads to large approximation errors; $|\Delta x|$ must be small relative to $x$ for high accuracy.

## Card 18
- **Asset:** assets/tangent-line-approximation-svg.webp
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [geometry, curve-tangent-diagram, segments]
- **Source:** errors-and-approximations.md

**Front:**
On the standard curve-tangent diagram for $y = f(x)$ with points $P(x, f(x))$, $Q(x + \delta x, f(x + \delta x))$, and intersection $R$ on the tangent line, what do segments $PS$, $QS$, and $RS$ represent?

**Hint:**
Relate horizontal and vertical steps to $\delta x$, $\delta y$, and $dy$.

**Solution:**
**Answer:**
1. $PS = \delta x$ represents the horizontal increment in $x$.
2. $QS = \delta y$ represents the actual vertical change along the curve.
3. $RS = dy$ represents the vertical change along the tangent line.

## Card 19
- **Type:** diagram
- **Difficulty:** hard
- **Tags:** [curve-tangent-diagram, vertical-gap, geometry]
- **Source:** errors-and-approximations.md

**Front:**
On a curve-tangent diagram for $y = x^2$, let $P$ be at $x = 1$ and $Q$ at $x = 1.2$. Calculate $PS$, $RS$, $QS$, and the vertical gap $QR$ between the curve and the tangent line.

**Hint:**
Use $PS = \delta x$, $RS = f'(1)\delta x$, $QS = f(1.2) - f(1)$, and $QR = |QS - RS|$.

**Solution:**
**Answer:**
1. Horizontal step $PS = \delta x = 1.2 - 1 = 0.2$.
2. Tangent change $RS = dy = f'(1)(0.2) = 2(0.2) = 0.4$.
3. Curve change $QS = \delta y = (1.2)^2 - 1^2 = 1.44 - 1 = 0.44$.
4. Vertical gap $QR = |0.44 - 0.4| = 0.04$ (curve lies above tangent due to upward concavity).

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-derived, linear-approximation, differential-concept]
- **Source:** errors-and-approximations.quiz.json

**Front:**
Which of the following expressions correctly represents the differential $dy$ of a differentiable function $y = f(x)$ corresponding to a small input change $\delta x$, and how does it differ in meaning from the exact error $\delta y$?

**Hint:**
Contrast the linear tangent change with the exact curve increment.

**Solution:**
**Answer:**
1. The differential is given by $dy = f'(x) \, \delta x$.
2. The exact error is $\delta y = f(x + \delta x) - f(x)$.
3. $dy$ measures change along the tangent line as a linear approximation of the exact curved change $\delta y$.
