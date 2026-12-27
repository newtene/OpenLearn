---
deckId: "jee-physics-motion-in-one-dimension-differential-calculus-for-kinematics-deck-02"
lessonId: "jee-physics-motion-in-one-dimension-differential-calculus-for-kinematics"
title: "Differential Calculus for Kinematics Deck 2"
subject: "Physics"
chapter: "Motion In One Dimension"
description: "Advanced differentiation rules (sum, product, quotient, chain rule) and kinematic applications."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [sum-rule, algebra-of-derivatives]
- **Source:** notes-sec-5

**Front:** State the sum and subtraction rule for derivatives of functions combined by addition or subtraction.
**Hint:** How do you differentiate $f(x) \pm g(x)$?
**Solution:**
**Answer:** The derivative of a sum or difference is the sum or difference of their individual derivatives: $\frac{d}{dx}[f(x) \pm g(x)] = f'(x) \pm g'(x)$.

---

## Card 2
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [product-rule, derivatives]
- **Source:** notes-sec-5

**Front:** State the product rule formula for finding the derivative of the product of two functions $f(x)$ and $g(x)$.
**Hint:** Differentiate one function at a time while keeping the other constant, then add the terms.
**Solution:**
**Answer:** $\frac{d}{dx}[f(x)g(x)] = g(x)f'(x) + f(x)g'(x)$ (the derivative of the first times the second, plus the first times the derivative of the second).

---

## Card 3
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [quotient-rule, derivatives]
- **Source:** notes-sec-5

**Front:** State the quotient rule formula for differentiating a rational function $\frac{f(x)}{g(x)}$.
**Hint:** Watch the order of subtraction in the numerator and square the denominator.
**Solution:**
**Answer:** $\frac{d}{dx}\left[\frac{f(x)}{g(x)}\right] = \frac{g(x)f'(x) - f(x)g'(x)}{[g(x)]^2}$, where $g(x) \neq 0$.

---

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [chain-rule, composite-functions]
- **Source:** notes-sec-5

**Front:** State the chain rule formula for differentiating a composite (nested) function $f(g(x))$.
**Hint:** Think of peeling an onion: differentiate the outer function first, then multiply by the derivative of the inner function.
**Solution:**
**Answer:** $\frac{d}{dx}[f(g(x))] = g'(x) \cdot f'(g(x))$, expressed as the product of the inner derivative and the outer derivative evaluated at the inner function.

---

## Card 5
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [product-rule, exponential, algebra]
- **Source:** notes-sec-5-ex3

**Front:** Derive $\frac{dy}{dx}$ for $y = x e^x$ using the product rule step-by-step.
**Hint:** Let $f(x) = x$ and $g(x) = e^x$, then apply the product rule formula.
**Solution:**
**Answer:** 
1. Set $f(x) = x$ and $g(x) = e^x$, so $f'(x) = 1$ and $g'(x) = e^x$.
2. Apply product rule: $\frac{dy}{dx} = e^x(1) + x(e^x)$.
3. Factor out $e^x$ to get $e^x(1 + x)$.

---

## Card 6
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [quotient-rule, trigonometry]
- **Source:** notes-sec-5-ex4

**Front:** Show step-by-step how to differentiate $y = \frac{x^2}{\sin x}$ using the quotient rule.
**Hint:** Let $f(x) = x^2$ and $g(x) = \sin x$.
**Solution:**
**Answer:** 
1. Identify $f(x) = x^2$, $f'(x) = 2x$ and $g(x) = \sin x$, $g'(x) = \cos x$.
2. Substitute into quotient rule formula: $\frac{\sin x(2x) - x^2(\cos x)}{(\sin x)^2}$.
3. Simplify to $\frac{2x\sin x - x^2\cos x}{\sin^2 x}$.

---

## Card 7
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [chain-rule, trigonometric]
- **Source:** notes-sec-5-ex4

**Front:** Derive the derivative of $y = c \sin(ax + b)$ with respect to $x$ using the chain rule.
**Hint:** The outer function is $\sin(\dots)$ and the inner function is $ax + b$.
**Solution:**
**Answer:** 
1. Keep constant $c$ multiplier; outer derivative of $\sin(\dots)$ is $\cos(ax + b)$.
2. Inner derivative of $(ax + b)$ with respect to $x$ is $a$.
3. Multiply them together: $\frac{dy}{dx} = c \cos(ax + b) \cdot a = ac \cos(ax + b)$.

---

## Card 8
- **Type:** application
- **Difficulty:** medium
- **Tags:** [kinematics, velocity-time, radicals]
- **Source:** notes-sec-5-ex3

**Front:** Find the instantaneous velocity $\frac{dx}{dt}$ if a particle's position is given by $x = \sqrt{t} + \frac{1}{\sqrt{t}} + 1$.
**Hint:** Express terms as $t^{1/2}$ and $t^{-1/2}$ before differentiating.
**Solution:**
**Answer:** 
1. Rewrite as $x = t^{1/2} + t^{-1/2} + 1$.
2. Differentiate term by term: $\frac{1}{2}t^{-1/2} - \frac{1}{2}t^{-3/2} + 0$.
3. Factor to $\frac{1}{2\sqrt{t}}\left(1 - \frac{1}{t}\right)$.

---

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [kinematics, harmonic-motion, chain-rule]
- **Source:** notes-sec-7

**Front:** A particle position is given by $x = 3\sin(2t + 5)$. Calculate its instantaneous velocity $v(t) = \frac{dx}{dt}$.
**Hint:** Apply the chain rule with inner function $2t + 5$.
**Solution:**
**Answer:** 
1. Differentiate position with respect to time $t$: $\frac{dx}{dt} = 3 \frac{d}{dt}[\sin(2t + 5)]$.
2. Apply chain rule: $3 \cos(2t + 5) \cdot \frac{d}{dt}(2t + 5) = 3 \cos(2t + 5) \cdot 2$.
3. Result: $v(t) = 6\cos(2t + 5)$.

---

## Card 10
- **Type:** application
- **Difficulty:** hard
- **Tags:** [polynomials, fractional-exponents]
- **Source:** notes-sec-7

**Front:** Find $\frac{dy}{dx}$ for $y = 4x^{3/2} - \frac{5}{x^2} + 9$.
**Hint:** Convert $\frac{5}{x^2}$ to $5x^{-2}$ and apply power rule.
**Solution:**
**Answer:** 
1. Rewrite as $y = 4x^{3/2} - 5x^{-2} + 9$.
2. Differentiate term by term: $4\left(\frac{3}{2}\right)x^{1/2} - 5(-2)x^{-3} + 0$.
3. Simplify to $6\sqrt{x} + \frac{10}{x^3}$.

---

## Card 11
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [flowchart, rules-of-differentiation, visual]
- **Asset:** content/jee/mathematics/application-of-derivatives-aod/assets/tangent-calculus.webp
- **Source:** notes-sec-5

**Front:** What geometric concept does the tangent line touch on a kinematic curve, and how does its slope relate to derivatives?
**Hint:** Refer to tangent line representation.
**Solution:**
**Answer:** As illustrated in `content/jee/mathematics/application-of-derivatives-aod/assets/tangent-calculus.webp`, the tangent line touches the curve at a single point $x_0$, and its slope $\frac{dy}{dx}$ represents the exact instantaneous rate of change at that precise instant.

---

## Card 12
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [product-rule, sum-rule, comparison]
- **Source:** notes-sec-5

**Front:** Contrast the algebraic structure of the sum rule versus the product rule when differentiating combinations of functions.
**Hint:** Does the derivative of a product equal the product of individual derivatives?
**Solution:**
**Answer:** The sum rule splits differentiation across terms linearly ($\frac{d}{dx}[f+g] = f'+g'$). The product rule incorporates cross-terms ($\frac{d}{dx}[fg] = g f' + f g'$), meaning the derivative of a product is NOT simply the product of their derivatives.

---

## Card 13
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, quotient-rule]
- **Source:** notes-sec-8

**Front:** Identify and correct the common JEE trap of taking the derivative of a fraction as the ratio of derivatives ($\frac{f'}{g'}$).
**Hint:** What is the correct numerator structure in the quotient rule?
**Solution:**
**Answer:** 
- **Wrong:** $\frac{d}{dx}\left(\frac{f}{g}\right) = \frac{f'}{g'}$.
- **Right:** You must use the quotient rule: $\frac{g f' - f g'}{g^2}$.

---

## Card 14
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, chain-rule]
- **Source:** notes-sec-8

**Front:** What is the most frequent error when applying the chain rule to composite functions like $\sin(ax + b)$?
**Hint:** Look at what happens to the inner linear coefficient $a$.
**Solution:**
**Answer:** 
- **Wrong:** $\frac{d}{dx}[\sin(ax + b)] = \cos(ax + b)$ (forgetting to multiply by the inner derivative $a$).
- **Right:** Multiply by the derivative of the inner function, yielding $a\cos(ax + b)$.

---

## Card 15
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [composite-functions, chain-rule]
- **Source:** notes-sec-5

**Front:** What is the structural definition of a composite function that necessitates using the chain rule in calculus?
**Hint:** When one function is plugged inside another function.
**Solution:**
**Answer:** A composite function is formed when an inner function $g(x)$ is substituted into the argument of an outer function $f(u)$, written as $f(g(x))$, requiring nested differentiation from outside to inside.

---

## Card 16
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [trigonometric-derivatives, secant]
- **Source:** notes-sec-4

**Front:** State the derivative of $y = \sec x$ with respect to $x$.
**Hint:** The result is a product of two standard trigonometric functions.
**Solution:**
**Answer:** $\frac{d}{dx}(\sec x) = \sec x \tan x$.

---

## Card 17
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [trigonometric-derivatives, cosecant]
- **Source:** notes-sec-4

**Front:** State the derivative of $y = \operatorname{cosec} x$ with respect to $x$.
**Hint:** Remember the negative sign for co-functions.
**Solution:**
**Answer:** $\frac{d}{dx}(\operatorname{cosec} x) = -\operatorname{cosec} x \cot x$.

---

## Card 18
- **Type:** application
- **Difficulty:** hard
- **Tags:** [kinematics, velocity, acceleration-preview]
- **Source:** notes-sec-3

**Front:** If a particle's position is $x(t) = t^3 - 6t^2 + 9t$, at what time $t$ is its instantaneous velocity zero?
**Hint:** Differentiate $x(t)$ to find $v(t)$, then set $v(t) = 0$ and solve for $t$.
**Solution:**
**Answer:** 
1. Find velocity $v(t) = \frac{dx}{dt} = 3t^2 - 12t + 9$.
2. Set $v(t) = 0 \implies 3(t^2 - 4t + 3) = 0 \implies 3(t - 1)(t - 3) = 0$.
3. Solve for $t$: $t = 1\text{ s}$ and $t = 3\text{ s}$.

---

## Card 19
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [average-vs-instantaneous, physics-quantities]
- **Source:** notes-sec-3

**Front:** Compare the mathematical operators used for average velocity versus instantaneous velocity in one-dimensional kinematics.
**Hint:** Delta ($\Delta$) versus differential ($d$).
**Solution:**
**Answer:** Average velocity uses finite difference operators ($\Delta r / \Delta t$) across a macroscopic time interval, whereas instantaneous velocity uses infinitesimal differential operators ($dr / dt$) representing the limit as $\Delta t \to 0$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [practice-quiz, chain-rule]
- **Source:** quiz-dck-6

**Front:** If $y = c \sin(ax + b)$ where $a, b, c$ are constants, what is the exact derivative $\frac{dy}{dx}$?
**Hint:** Apply the chain rule multiplying outer and inner derivatives.
**Solution:**
**Answer:** 
1. Differentiate outer sine function to cosine keeping argument: $c \cos(ax + b)$.
2. Multiply by derivative of inner argument $(ax + b)$ which is $a$.
3. Result: $ac \cos(ax + b)$.
