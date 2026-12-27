---
deckId: "jee-mathematics-definite-integration-substitution-and-evaluation-deck-01"
lessonId: "jee-mathematics-definite-integration-substitution-and-evaluation"
title: "Evaluation by Substitution and Standard Forms - Deck 1"
subject: "Mathematics"
chapter: "Definite Integration"
description: "Core definitions, fundamental substitution rules, trigonometric transformations, and standard forms in definite integrals."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [substitution, limits, fundamentals]
- **Source:** lesson-intro

**Front:** 
What are the three essential components that must be simultaneously transformed when applying a substitution $t = g(x)$ to a definite integral $\int_a^b f(g(x))g'(x)\, dx$?

**Hint:**
Think about what parts make up the integral expression and its boundaries.

**Solution:**
**Answer:**
1. The integrand expression $f(g(x))g'(x)$ transformed into $f(t)$.
2. The differential element $g'(x)\, dx$ transformed into $dt$.
3. The lower limit $x = a$ and upper limit $x = b$ transformed into new $t$-limits $g(a)$ and $g(b)$.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [substitution, theorem, limits]
- **Source:** changing-limits-under-substitution-in-definite-integrals

**Front:**
State the formal substitution formula for definite integrals when substituting $t = g(x)$ with continuous derivative $g'(x)$ on $[a, b]$.

**Hint:**
Relate the integral of the composite function with respect to $x$ to the integral with respect to $t$ using the new limits.

**Solution:**
**Answer:**
$$
\int_a^b f(g(x))\, g'(x)\, dx = \int_{g(a)}^{g(b)} f(t)\, dt
$$
where the new lower limit is $g(a)$ and the new upper limit is $g(b)$.

---

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [substitution, back-substitution, limits]
- **Source:** changing-limits-under-substitution-in-definite-integrals

**Front:**
Why is back-substitution (converting back to the original variable $x$ before applying limits) generally unnecessary and discouraged when evaluating definite integrals by substitution?

**Hint:**
Consider the computation steps and the Fundamental Theorem of Calculus.

**Solution:**
**Answer:**
1. Definite integrals evaluate to a single numerical value rather than an algebraic function of $x$.
2. Converting the limits of integration alongside the variable eliminates the need to substitute $x$ back into the antiderivative.
3. It directly evaluates $F(g(b)) - F(g(a))$, preventing algebraic errors and saving computational time.

---

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [trigonometric-substitution, sine, range]
- **Source:** trigonometric-substitutions-in-definite-integrals

**Front:**
When evaluating integrals containing $\sqrt{a^2 - x^2}$, what standard trigonometric substitution is used, and what domain restriction applies to the substitution angle $\theta$?

**Hint:**
Think of the Pythagorean identity $1 - \sin^2\theta = \cos^2\theta$ and bijectivity of sine.

**Solution:**
**Answer:**
1. Substitution: $x = a\sin\theta$ (or $x = a\cos\theta$), with $dx = a\cos\theta\, d\theta$.
2. Angle restriction: $\theta \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ to ensure the sine function is strictly monotonic and invertible.
3. Simplification: $\sqrt{a^2 - x^2} = a\cos\theta$ (since $\cos\theta \ge 0$ in this interval).

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [trigonometric-substitution, tangent, limits]
- **Source:** trigonometric-substitutions-in-definite-integrals

**Front:**
What standard substitution is appropriate for integrals containing $a^2 + x^2$, and how do the integration limits $x = 0$ to $x = a$ transform under this substitution?

**Hint:**
Use the identity $1 + \tan^2\theta = \sec^2\theta$.

**Solution:**
**Answer:**
1. Substitution: $x = a\tan\theta$, so $dx = a\sec^2\theta\, d\theta$ and $a^2 + x^2 = a^2\sec^2\theta$.
2. Lower limit: When $x = 0$, $\theta = \tan^{-1}(0) = 0$.
3. Upper limit: When $x = a$, $\theta = \tan^{-1}(1) = \frac{\pi}{4}$.

---

## Card 6
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [proof, chain-rule, ftc]
- **Source:** changing-limits-under-substitution-in-definite-integrals

**Front:**
Outline the 3-step proof of the definite integral substitution formula using the chain rule and the Fundamental Theorem of Calculus.

**Hint:**
Let $F$ be the antiderivative of $f$, and consider $\frac{d}{dx}[F(g(x))]$.

**Solution:**
**Answer:**
1. Let $F$ be an antiderivative of $f$, so $F'(t) = f(t)$.
2. By the chain rule, $\frac{d}{dx}[F(g(x))] = F'(g(x))g'(x) = f(g(x))g'(x)$.
3. Integrating from $a$ to $b$ and applying FTC yields $\int_a^b f(g(x))g'(x)\, dx = F(g(b)) - F(g(a)) = \int_{g(a)}^{g(b)} f(t)\, dt$.

---

## Card 7
- **Type:** application
- **Difficulty:** medium
- **Tags:** [substitution, scaling, sine]
- **Source:** quick-check-substitution

**Front:**
Evaluate the transformed limits and integral for $\int_0^{\pi/4} \sin^5(2x)\, dx$ under the substitution $t = 2x$.

**Hint:**
Find $dx$ in terms of $dt$ and evaluate the upper limit for $x = \pi/4$.

**Solution:**
**Answer:**
1. Substitution: $t = 2x \implies dt = 2\, dx \implies dx = \frac{dt}{2}$.
2. Limits: $x = 0 \implies t = 0$; $x = \frac{\pi}{4} \implies t = \frac{\pi}{2}$.
3. Result: $\frac{1}{2} \int_0^{\pi/2} \sin^5 t\, dt$.

---

## Card 8
- **Type:** application
- **Difficulty:** medium
- **Tags:** [algebraic-substitution, inverse-trig, integration]
- **Source:** standard-forms-algebraic

**Front:**
Evaluate $\int_0^a \frac{x^2}{\sqrt{a^6 - x^6}}\, dx$ for $a > 0$ using an appropriate algebraic substitution.

**Hint:**
Notice the powers of $x$: $x^6 = (x^3)^2$ and $x^2\, dx$ is proportional to the derivative of $x^3$.

**Solution:**
**Answer:**
1. Substitute $t = x^3 \implies dt = 3x^2\, dx \implies x^2\, dx = \frac{dt}{3}$.
2. Limits: $x = 0 \implies t = 0$; $x = a \implies t = a^3$.
3. Integral becomes $\frac{1}{3}\int_0^{a^3} \frac{dt}{\sqrt{(a^3)^2 - t^2}} = \frac{1}{3}\left[\sin^{-1}\left(\frac{t}{a^3}\right)\right]_0^{a^3} = \frac{1}{3}\left(\frac{\pi}{2}\right) = \frac{\pi}{6}$.

---

## Card 9
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [indefinite-vs-definite, substitution]
- **Source:** core-concepts

**Front:**
Compare how variable substitution is handled at the final step between an indefinite integral and a definite integral.

**Hint:**
What happens to the variable of integration and integration constants in each case?

**Solution:**
**Answer:**
1. Indefinite Integral: Must substitute back the original variable in terms of $x$ and add the constant of integration $+ C$.
2. Definite Integral: Evaluated using the transformed numerical limits $g(a)$ and $g(b)$; no back-substitution and no $+ C$ needed.

---

## Card 10
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [trap, limits, domain, even-powers]
- **Source:** common-mistakes-and-jee-traps

**Front:**
JEE Trap: When substituting $x = a\tan\theta$ or $x = a\sec\theta$ in a definite integral with symmetric limits $[-a, a]$, what critical pitfall must be avoided regarding the square root simplification?

**Hint:**
Check what $\sqrt{x^2}$ or $\sqrt{\sec^2\theta}$ equals across negative and positive intervals.

**Solution:**
**Answer:**
1. $\sqrt{x^2} = |x|$, not always $x$.
2. When the domain spans negative and positive values (e.g., $[-a, a]$), trigonometric substitution ranges must be split into sub-intervals where the radical simplification $\sqrt{a^2\sec^2\theta} = a|\sec\theta|$ is signed correctly.
3. Failing to account for absolute value branches leads to sign errors.

---

## Card 11
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [visualization, substitution, coordinate-mapping]
- **Source:** lesson-intro

**Front:**
Explain how coordinate mapping in definite integral substitution resembles changing units of measurement on a number line.

**Hint:**
Think about scaling factor and interval endpoints.

**Solution:**
**Answer:**
1. The original interval $[a, b]$ on the $x$-axis is mapped monotonically via $t = g(x)$ to the new interval $[g(a), g(b)]$ on the $t$-axis.
2. The differential $g'(x)\, dx$ acts as the local scaling factor (Jacobian) stretching or compressing lengths.

---

## Card 12
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-derived, square-root, standard-form]
- **Source:** quiz-item-sub-3

**Front:**
Evaluate $\int_\alpha^\beta \frac{dx}{\sqrt{(x - \alpha)(\beta - x)}}$ for $\beta > \alpha$.

**Hint:**
Complete the square or use the substitution $\sqrt{x - \alpha} = t$.

**Solution:**
**Answer:**
1. Let $\sqrt{x - \alpha} = t \implies x = \alpha + t^2$, $dx = 2t\, dt$, and $\beta - x = (\beta - \alpha) - t^2$.
2. Limits: $x = \alpha \implies t = 0$; $x = \beta \implies t = \sqrt{\beta - \alpha}$.
3. Integral evaluates to $2\int_0^{\sqrt{\beta - \alpha}} \frac{dt}{\sqrt{(\beta - \alpha) - t^2}} = 2\left[\sin^{-1}\left(\frac{t}{\sqrt{\beta - \alpha}}\right)\right]_0^{\sqrt{\beta - \alpha}} = 2\left(\frac{\pi}{2}\right) = \pi$.

---

## Card 13
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [standard-forms, log-forms, denominators]
- **Source:** quick-formula-summary

**Front:**
Give the standard integral formula and integration result for $\int \frac{dx}{x^2 - a^2}$ and state its logarithmic form.

**Hint:**
Use partial fraction decomposition: $\frac{1}{x^2 - a^2} = \frac{1}{2a}\left(\frac{1}{x-a} - \frac{1}{x+a}\right)$.

**Solution:**
**Answer:**
1. Formula: $\int \frac{dx}{x^2 - a^2} = \frac{1}{2a}\ln\left|\frac{x - a}{x + a}\right| + C$.
2. This standard logarithmic form is crucial for evaluating rational integrands with quadratic denominators.

---

## Card 14
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [standard-forms, inverse-trig, radicals]
- **Source:** quick-formula-summary

**Front:**
State the standard integration formula for $\int \frac{dx}{\sqrt{x^2 + a^2}}$ (often called the logarithmic standard form for square roots).

**Hint:**
Recall the hyperbolic substitution $x = a\sinh t$ or the logarithmic antiderivative formula.

**Solution:**
**Answer:**
$$
\int \frac{dx}{\sqrt{x^2 + a^2}} = \ln\left|x + \sqrt{x^2 + a^2}\right| + C
$$

---

## Card 15
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [integration-by-parts, definite-integral, formula]
- **Source:** integration-by-parts-in-definite-integrals

**Front:**
State the integration by parts formula for a definite integral $\int_a^b u(x)v'(x)\, dx$.

**Hint:**
Apply the product rule for differentiation and integrate both sides from $a$ to $b$.

**Solution:**
**Answer:**
$$
\int_a^b u(x)\, v'(x)\, dx = \Big[u(x)v(x)\Big]_a^b - \int_a^b v(x)\, u'(x)\, dx
$$
or compactly:
$$
\int_a^b u\, dv = [uv]_a^b - \int_a^b v\, du
$$

---

## Card 16
- **Type:** application
- **Difficulty:** hard
- **Tags:** [integration-by-parts, inverse-trig, evaluation]
- **Source:** quiz-item-sub-4

**Front:**
Set up the substitution for evaluating $\int_0^1 \frac{x \tan^{-1} x}{(1 + x^2)^{3/2}}\, dx$.

**Hint:**
Let $t = \tan^{-1} x$, so $x = \tan t$ and $1 + x^2 = \sec^2 t$.

**Solution:**
**Answer:**
1. Substitution: $t = \tan^{-1} x \implies x = \tan t$, $dx = (1 + x^2)dt = \sec^2 t\, dt$, and $\sqrt{1+x^2} = \sec t$.
2. Limits: $x = 0 \implies t = 0$; $x = 1 \implies t = \frac{\pi}{4}$.
3. Transformed integral: $\int_0^{\pi/4} \frac{\tan t \cdot t}{\sec^3 t} \sec^2 t\, dt = \int_0^{\pi/4} t \sin t\, dt$.

---

## Card 17
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [substitution-vs-parts, strategy]
- **Source:** lesson-intro

**Front:**
When given a definite integral containing both an algebraic polynomial and a transcendental function (like $\ln x$ or $\tan^{-1} x$), how do you decide whether to use substitution or integration by parts?

**Hint:**
Look for inner function derivatives vs. product structures.

**Solution:**
**Answer:**
1. Use Substitution when the integrand contains a composite function whose inner derivative (or a constant multiple of it) is present as a factor.
2. Use Integration by Parts when the integrand is a product of two distinct families of functions (e.g., algebraic $\times$ logarithmic or algebraic $\times$ inverse trigonometric) where no direct derivative factor is present.

---

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [trap, non-monotonic, substitution]
- **Source:** common-mistakes-and-jee-traps

**Front:**
JEE Trap: What error occurs if the substitution function $t = g(x)$ is not strictly monotonic (one-to-one) on the interval $[a, b]$?

**Hint:**
Consider what happens when multiple $x$ values map to the same $t$ value, or how the inverse mapping behaves.

**Solution:**
**Answer:**
1. A non-monotonic substitution maps different sub-intervals of $[a, b]$ to overlapping $t$ intervals, causing double-counting or cancellation of integral areas.
2. The substitution must be strictly monotonic (one-to-one) over the integration domain so that the inverse mapping $x = g^{-1}(t)$ is uniquely defined.

---

## Card 19
- **Type:** application
- **Difficulty:** hard
- **Tags:** [derivative-transformations, calculus, derivatives]
- **Source:** quiz-item-sub-5

**Front:**
If $f'(1) = \frac{1}{\sqrt{3}}$, $f'(2) = \sqrt{3}$, and $f'(3) = 1$, evaluate $\int_1^3 f'(x)f''(x)\, dx$ using direct substitution.

**Hint:**
Let $u = f'(x) \implies du = f''(x)\, dx$. Change the limits from $x$-values to $f'(x)$ values.

**Solution:**
**Answer:**
1. Substitution: Let $u = f'(x) \implies du = f''(x)\, dx$.
2. Limits: $x = 1 \implies u = f'(1) = \frac{1}{\sqrt{3}}$; $x = 3 \implies u = f'(3) = 1$.
3. Integral evaluates to $\int_{1/\sqrt{3}}^1 u\, du = \left[\frac{u^2}{2}\right]_{1/\sqrt{3}}^1 = \frac{1}{2}\left(1 - \frac{1}{3}\right) = \frac{1}{3}$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [quiz-derived, exponential, substitution-scaling]
- **Source:** quiz-item-sub-6

**Front:**
Let $A = \int_0^1 \frac{e^t}{1 + t}\, dt$. Using the linear substitution $t = a - y$, evaluate $\int_{a-1}^a \frac{e^{-t}}{t - a - 1}\, dt$ in terms of $A$ and $a$.

**Hint:**
Substitute $t = a - y$, so $dt = -dy$ and adjust the integration limits accordingly.

**Solution:**
**Answer:**
1. Let $t = a - y \implies dt = -dy$. Limits: $t = a - 1 \implies y = 1$; $t = a \implies y = 0$.
2. Denominator: $t - a - 1 = (a - y) - a - 1 = -(y + 1)$. Numerator: $e^{-t} = e^{-(a-y)} = e^{-a}e^y$.
3. Integral becomes $\int_1^0 \frac{e^{-a}e^y}{-(y+1)}(-dy) = -e^{-a}\int_0^1 \frac{e^y}{y+1}\, dy = -A e^{-a}$.
