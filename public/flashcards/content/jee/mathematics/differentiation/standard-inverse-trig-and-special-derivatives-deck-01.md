---
deckId: "jee-mathematics-differentiation-standard-inverse-trig-and-special-derivatives-deck-01"
lessonId: "jee-mathematics-differentiation-standard-inverse-trig-and-special-derivatives"
title: "Standard, Inverse Trigonometric, and Special Function Derivatives Deck 1"
subject: "Mathematics"
chapter: "Differentiation"
description: "Covers standard derivative formulas, first-principle derivations, basic algebraic and trigonometric simplifications, inverse trigonometric derivatives, and special function behaviors."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [derivatives, standard-functions, physical-geometrical-meaning]
- **Source:** lesson:meaning-of-derivative-and-first-principle

**Front:** What are the physical and geometrical meanings of the derivative $\frac{dy}{dx}$ for a function $y = f(x)$?
**Hint:** Think about motion rates and graph tangents.
**Solution:**
**Answer:**
1. **Physical meaning:** The instantaneous rate of change of $y$ with respect to $x$.
2. **Geometrical meaning:** The slope of the tangent line drawn to the curve $y = f(x)$ at any given point $(x, y)$.

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [derivatives, standard-functions, power-rule]
- **Source:** lesson:derivatives-of-standard-functions

**Front:** State the power rule for differentiation and the restriction on $x$ when $n < 1$.
**Hint:** Bring the exponent to the front and reduce it by one.
**Solution:**
**Answer:**
1. Formula: $\frac{d}{dx}(x^n) = n x^{n-1}$.
2. Restriction: $x \ne 0$ when $n < 1$ to avoid division by zero in negative powers.

## Card 3
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [derivatives, first-principle, sine-function]
- **Source:** lesson:derivatives-of-standard-functions

**Front:** Outline the first-principle derivation of $\frac{d}{dx}(\sin x) = \cos x$.
**Hint:** Use the limit definition of the derivative and the trig sum-to-product formula for $\sin(x+h) - \sin x$.
**Solution:**
**Answer:**
1. Apply first principle: $\lim_{h \to 0} \frac{\sin(x+h) - \sin x}{h}$.
2. Use sum-to-product: $\sin(x+h) - \sin x = 2\cos\left(x + \frac{h}{2}\right)\sin\left(\frac{h}{2}\right)$.
3. Separate limits: $\lim_{h \to 0} \cos\left(x + \frac{h}{2}\right) \cdot \lim_{h \to 0} \frac{\sin(h/2)}{h/2} = \cos x \cdot 1 = \cos x$.

## Card 4
- **Type:** application
- **Difficulty:** easy
- **Tags:** [derivatives, standard-functions, constants]
- **Source:** lesson:example-1-constants-vs-power-functions

**Front:** Find $\frac{d}{dx}(e^\pi)$ and $\frac{d}{dx}(x^e)$ for $x > 0$.
**Hint:** Distinguish between fixed constants and variable bases raised to constant exponents.
**Solution:**
**Answer:**
1. $e^\pi$ is a pure constant, so its derivative is $0$.
2. For $x^e$, apply the power rule with $n = e$: $\frac{d}{dx}(x^e) = e x^{e-1}$.

## Card 5
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [derivatives, trig-identities, simplification]
- **Source:** lesson:example-6-combining-trig-and-inverse-trig-simplification

**Front:** Why should you simplify $y = \frac{\sin 2x}{1 + \cos 2x}$ before differentiating, and what does it simplify to?
**Hint:** Use double-angle formulas for sine and cosine.
**Solution:**
**Answer:**
1. Simplifying avoids tedious quotient rule algebra.
2. $\frac{2\sin x \cos x}{2\cos^2 x} = \frac{\sin x}{\cos x} = \tan x$.
3. Thus $y' = \sec^2 x$.

## Card 6
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [derivatives, common-mistakes, trig-co-functions]
- **Source:** lesson:standard-derivative-table

**Front:** What is the sign pattern for derivatives of all "co-" trigonometric functions ($\cos x$, $\cot x$, $\operatorname{cosec} x$)?
**Hint:** Look at the sign in front of $\sin x$, $\operatorname{cosec}^2 x$, and $\operatorname{cosec} x \cot x$.
**Solution:**
**Answer:**
1. Every co-function derivative carries a **negative sign**.
2. Example: $\frac{d}{dx}(\cos x) = -\sin x$, $\frac{d}{dx}(\cot x) = -\operatorname{cosec}^2 x$.

## Card 7
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [derivatives, inverse-trig, standard-formulas]
- **Source:** lesson:inverse-trigonometric-derivative-table

**Front:** State the derivatives and valid domains of $\sin^{-1} x$ and $\tan^{-1} x$.
**Hint:** Think of square root denominators for inverse sine and algebraic denominators for inverse tangent.
**Solution:**
**Answer:**
1. $\frac{d}{dx}(\sin^{-1} x) = \frac{1}{\sqrt{1 - x^2}}$ for $-1 < x < 1$.
2. $\frac{d}{dx}(\tan^{-1} x) = \frac{1}{1 + x^2}$ for $x \in \mathbb{R}$.

## Card 8
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [derivatives, inverse-trig, implicit-differentiation]
- **Source:** lesson:intuition-derivation-and-domain-conditions

**Front:** Derive $\frac{d}{dx}(\sin^{-1} x)$ using implicit differentiation.
**Hint:** Let $y = \sin^{-1} x$, write $\sin y = x$, and differentiate both sides with respect to $x$.
**Solution:**
**Answer:**
1. Let $y = \sin^{-1} x \implies \sin y = x$.
2. Differentiate: $\cos y \frac{dy}{dx} = 1 \implies \frac{dy}{dx} = \frac{1}{\cos y}$.
3. Express $\cos y$ in terms of $x$: $\cos y = \sqrt{1 - \sin^2 y} = \sqrt{1 - x^2}$.
4. Result: $\frac{1}{\sqrt{1 - x^2}}$.

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [derivatives, inverse-trig, algebraic-simplification]
- **Source:** lesson:example-5-simplifying-inverse-trig-sums

**Front:** Evaluate $\frac{dy}{dx}$ for $y = \frac{\sin^{-1} x - \cos^{-1} x}{\tan^{-1} x + \cot^{-1} x}$ where $-1 < x < 1$.
**Hint:** Use fundamental inverse trigonometric identities for the denominator.
**Solution:**
**Answer:**
1. Substitute denominator identity: $\tan^{-1} x + \cot^{-1} x = \frac{\pi}{2}$.
2. Rewrite $y = \frac{2}{\pi}(\sin^{-1} x - \cos^{-1} x)$.
3. Differentiate term by term: $\frac{dy}{dx} = \frac{2}{\pi}\left(\frac{1}{\sqrt{1-x^2}} - \left(-\frac{1}{\sqrt{1-x^2}}\right)\right) = \frac{4}{\pi\sqrt{1-x^2}}$.

## Card 10
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [derivatives, special-functions, modulus-function]
- **Source:** lesson:1-modulus-function

**Front:** What is the geometric reason why $f(x) = |x|$ is non-differentiable at $x = 0$?
**Hint:** Look at the left-hand slope vs right-hand slope at the origin.
**Solution:**
**Answer:**
1. The graph forms a V-shape with a sharp corner at $(0,0)$.
2. Left-hand derivative (slope $-1$) does not equal right-hand derivative (slope $+1$).
3. Thus $f'(0)$ does not exist.

---

## Card 11
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [derivatives, special-functions, signum-function]
- **Source:** lesson:4-signum-function

**Front:** Define the signum function $\operatorname{sgn}(x)$ and state its derivative for $x \ne 0$.
**Hint:** It extracts the sign of $x$ and equals $-1$, $0$, or $1$.
**Solution:**
**Answer:**
1. Definition: $\operatorname{sgn}(x) = 1$ for $x > 0$, $0$ for $x = 0$, and $-1$ for $x < 0$.
2. Derivative for $x \ne 0$: $\frac{d}{dx}(\operatorname{sgn} x) = 0$ because the function is locally constant.

## Card 12
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [derivatives, inverse-trig, secant-derivative]
- **Source:** lesson:inverse-trigonometric-derivative-table

**Front:** What is the derivative of $\sec^{-1} x$, and why is the absolute value term $|x|$ required in the denominator?
**Hint:** Consider the strict monotonicity of $\sec^{-1} x$ on both $(-\infty, -1)$ and $(1, \infty)$.
**Solution:**
**Answer:**
1. Formula: $\frac{d}{dx}(\sec^{-1} x) = \frac{1}{|x|\sqrt{x^2 - 1}}$ for $|x| > 1$.
2. Reason: $\sec^{-1} x$ is strictly increasing on both branches, so its slope must be positive for both $x > 1$ and $x < -1$. The absolute value $|x|$ ensures this.

## Card 13
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [derivatives, special-functions, greatest-integer-vs-fractional-part]
- **Source:** lesson:summary-of-special-function-derivatives

**Front:** Compare the derivatives of $[x]$ and $\{x\}$ for $x \notin \mathbb{I}$, and state where both fail to be differentiable.
**Hint:** Think of horizontal step lines versus linear sawtooth ramps.
**Solution:**
**Answer:**
1. For $x \notin \mathbb{I}$, $\frac{d}{dx}([x]) = 0$ (constant steps) and $\frac{d}{dx}(\{x\}) = 1$ (linear slope $1$).
2. Non-differentiable points: Both $[x]$ and $\{x\}$ have jump discontinuities at every integer $x \in \mathbb{I}$, making them non-differentiable there.

## Card 14
- **Type:** application
- **Difficulty:** medium
- **Tags:** [derivatives, logarithmic-functions, modulus-functions]
- **Source:** lesson:example-9-derivative-of-ln-x

**Front:** Find $\frac{d}{dx}(\ln |x|)$ for $x \ne 0$ by splitting into positive and negative branches.
**Hint:** Use $|x| = x$ for $x > 0$ and $|x| = -x$ for $x < 0$.
**Solution:**
**Answer:**
1. For $x > 0$: $\frac{d}{dx}(\ln x) = \frac{1}{x}$.
2. For $x < 0$: $\frac{d}{dx}(\ln(-x)) = \frac{1}{-x} \cdot (-1) = \frac{1}{x}$.
3. Result: $\frac{1}{x}$ for all $x \ne 0$.

## Card 15
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [derivatives, common-mistakes, constants-vs-variables]
- **Source:** lesson:common-mistakes-and-jee-traps

**Front:** Identify the error: A student claims $\frac{d}{dx}(e^\pi) = \pi e^{\pi - 1}$. What is the correct answer and why?
**Hint:** Check if $\pi$ is a variable or a constant.
**Solution:**
**Answer:**
1. Error: The student wrongly applied the power rule to a pure constant.
2. Correct reasoning: Both $e$ and $\pi$ are fixed numbers, so $e^\pi$ is a constant.
3. Correct answer: $\frac{d}{dx}(e^\pi) = 0$.

## Card 16
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [derivatives, inverse-trig, substitution-method]
- **Source:** lesson:example-8-piecewise-behaviour-of-inverse-trig-compositions

**Front:** For $f(x) = \sin^{-1}\left(\frac{2x}{1 + x^2}\right)$, why does $f'(x)$ equal $-\frac{2}{1+x^2}$ when $x > 1$?
**Hint:** Substitute $x = \tan \theta$ and simplify $\sin^{-1}(\sin 2\theta)$ using the principal range of $\sin^{-1}$.
**Solution:**
**Answer:**
1. Let $x = \tan \theta$, so $\frac{2x}{1+x^2} = \sin 2\theta$.
2. When $x > 1$, $\theta \in (\frac{\pi}{4}, \frac{\pi}{2}) \implies 2\theta \in (\frac{\pi}{2}, \pi)$.
3. $\sin^{-1}(\sin 2\theta) = \pi - 2\theta = \pi - 2\tan^{-1} x$.
4. Differentiating gives $\frac{d}{dx}(\pi - 2\tan^{-1} x) = -\frac{2}{1+x^2}$.

## Card 17
- **Type:** application
- **Difficulty:** hard
- **Tags:** [derivatives, differentiability-check, first-principle]
- **Source:** lesson:example-11-checking-differentiability-when-f-x-appears-undefined

**Front:** If a formal derivative formula appears undefined at $x = 0$ (such as having a denominator term like $x^{2/3}$), what is the correct JEE procedure to test differentiability at $x = 0$?
**Hint:** Never rely solely on the formula domain; evaluate LHD and RHD from first principles.
**Solution:**
**Answer:**
1. Do not immediately conclude non-differentiability from the algebraic formula.
2. Evaluate left-hand derivative (LHD) and right-hand derivative (RHD) directly using the limit definition: $\lim_{h \to 0} \frac{f(0+h) - f(0)}{h}$.
3. If $\text{LHD} = \text{RHD}$, the function is differentiable at $x = 0$.

## Card 18
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [derivatives, logarithmic-functions, base-change]
- **Source:** lesson:standard-derivative-table

**Front:** State the derivative of $\log_a x$ for $a > 0, a \ne 1, x > 0$.
**Hint:** Convert logarithmic base using $\log_a x = \frac{\ln x}{\ln a}$.
**Solution:**
**Answer:**
1. Formula: $\frac{d}{dx}(\log_a x) = \frac{1}{x \ln a} = \frac{1}{x} \log_a e$.
2. When $a = e$, it simplifies to $\frac{1}{x}$.

## Card 19
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [derivatives, inverse-trig, co-functions]
- **Source:** lesson:inverse-trigonometric-derivative-table

**Front:** Compare the derivatives of $\sin^{-1} x$ and $\cos^{-1} x$. Why are they negatives of each other?
**Hint:** Use the identity $\sin^{-1} x + \cos^{-1} x = \frac{\pi}{2}$.
**Solution:**
**Answer:**
1. $\frac{d}{dx}(\sin^{-1} x) = \frac{1}{\sqrt{1-x^2}}$ and $\frac{d}{dx}(\cos^{-1} x) = -\frac{1}{\sqrt{1-x^2}}$.
2. Reason: Since $\sin^{-1} x + \cos^{-1} x = \frac{\pi}{2}$ (a constant), differentiating both sides gives $D(\sin^{-1} x) + D(\cos^{-1} x) = 0 \implies D(\cos^{-1} x) = -D(\sin^{-1} x)$.

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [derivatives, inverse-trig, flashcard-quiz]
- **Source:** lesson:example-5-simplifying-inverse-trig-sums

**Front:** Let $f(x) = \tan^{-1}\left(\frac{3x - x^3}{1 - 3x^2}\right)$ for $-\frac{1}{\sqrt{3}} < x < \frac{1}{\sqrt{3}}$. What is $f'(x)$?
**Hint:** Recognize the triple-angle identity for $\tan 3\theta$ where $x = \tan \theta$.
**Solution:**
**Answer:**
1. Let $x = \tan \theta$, so $\frac{3x - x^3}{1 - 3x^2} = \tan 3\theta$.
2. For the given interval, $f(x) = 3\theta = 3\tan^{-1} x$.
3. Differentiating gives $f'(x) = \frac{3}{1 + x^2}$.
