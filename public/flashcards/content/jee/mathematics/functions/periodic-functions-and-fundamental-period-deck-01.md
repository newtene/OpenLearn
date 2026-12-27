---
deckId: "jee-mathematics-functions-periodic-functions-and-fundamental-period-deck-01"
lessonId: "jee-mathematics-functions-periodic-functions-and-fundamental-period"
title: "Periodic Functions and Fundamental Periods Deck 1"
subject: "Mathematics"
chapter: "Functions"
description: "Core definitions, constant functions, invertibility, standard trigonometric periods, and linear scaling transformations."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [periodic-functions, definition, fundamental-period]
- **Source:** public/openlearn/content/jee/mathematics/functions/periodic-functions-and-fundamental-period.md

**Front:**
What is the precise mathematical definition of a periodic function $f(x)$ with period $T$?

**Hint:**
Think about shifting the independent variable $x$ by a positive real number $T$.

**Solution:**
**Answer:**
1. A function $f(x)$ is periodic if there exists a positive real number $T > 0$ such that $f(x + T) = f(x) = f(x - T)$ for all $x$ in the domain of $f$.
2. The smallest positive real number $T$ satisfying this relation is called the fundamental period.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [periodic-functions, boundary-condition, fundamental-period]
- **Source:** public/openlearn/content/jee/mathematics/functions/periodic-functions-and-fundamental-period.md

**Front:**
State the necessary boundary check property relating $f(0)$, $f(T)$, and $f(-T)$ for a function with period $T$.

**Hint:**
Evaluate the periodic condition at special points like $x = 0$ and $x = -T$.

**Solution:**
**Answer:**
1. Substitute $x = 0$ into $f(x + T) = f(x)$ to get $f(T) = f(0)$.
2. Substitute $x = -T$ into $f(x - T) = f(x)$ to get $f(-T) = f(0)$.
3. Thus, whenever $0, T, -T$ lie in the domain, $f(T) = f(0) = f(-T)$ must hold.

---

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [constant-functions, periodic-functions, fundamental-period]
- **Source:** public/openlearn/content/jee/mathematics/functions/periodic-functions-and-fundamental-period.md

**Front:**
Is a constant function $f(x) = c$ periodic? What is its fundamental period?

**Hint:**
Test whether $f(x + T) = c$ holds for all $T > 0$.

**Solution:**
**Answer:**
1. A constant function satisfies $f(x + T) = c = f(x)$ for every positive real number $T > 0$.
2. Hence, a constant function is always periodic.
3. Because there is no smallest positive real number $T$, its fundamental period is undefined.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [trigonometric-functions, standard-periods, sine-cosine]
- **Source:** public/openlearn/content/jee/mathematics/functions/periodic-functions-and-fundamental-period.md

**Front:**
What are the fundamental periods of odd powers of $\sin x$, $\cos x$, $\sec x$, and $\csc x$?

**Hint:**
Consider standard single-power sine and cosine graphs.

**Solution:**
**Answer:**
1. For odd powers of $\sin x, \cos x, \sec x, \csc x$ (such as $\sin x, \cos^3 x, \csc x$), the fundamental period is $2\pi$.

---

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [trigonometric-functions, standard-periods, even-powers, modulus]
- **Source:** public/openlearn/content/jee/mathematics/functions/periodic-functions-and-fundamental-period.md

**Front:**
What are the fundamental periods of even powers or absolute values of sine and cosine, such as $\sin^2 x$ or $|\cos x|$?

**Hint:**
Squaring or taking the absolute value folds the negative lobes of the graph over the $x$-axis.

**Solution:**
**Answer:**
1. For non-zero even powers or absolute values of sine, cosine, secant, and cosecant (such as $\sin^2 x, \cos^4 x, |\sin x|, |\sec x|$), the fundamental period is $\pi$.

---

## Card 6
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [trigonometric-functions, standard-periods, tangent-cotangent]
- **Source:** public/openlearn/content/jee/mathematics/functions/periodic-functions-and-fundamental-period.md

**Front:**
What is the fundamental period of integral powers of $\tan x$ and $\cot x$ (such as $\tan x$ or $\tan^3 x$)?

**Hint:**
Recall the repeating interval between vertical asymptotes for $\tan x$.

**Solution:**
**Answer:**
1. For non-zero integral powers of $\tan x$ and $\cot x$ (such as $\tan x, \tan^3 x, \cot^4 x$), the fundamental period is $\pi$.

---

## Card 7
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [fractional-part, standard-periods, step-functions]
- **Source:** public/openlearn/content/jee/mathematics/functions/periodic-functions-and-fundamental-period.md

**Front:**
What is the fundamental period of the fractional part function $f(x) = \{x\}$?

**Hint:**
Examine the repeating behavior between consecutive integers.

**Solution:**
**Answer:**
1. The fractional part function is defined as $\{x\} = x - [x]$.
2. Since $\{x + 1\} = x + 1 - [x + 1] = x + 1 - ([x] + 1) = x - [x] = \{x\}$, its fundamental period is $1$.

---

## Card 8
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [sine-cosine, modulus-sum, fundamental-period]
- **Source:** public/openlearn/content/jee/mathematics/functions/periodic-functions-and-fundamental-period.md

**Front:**
What is the fundamental period of $f(x) = |\sin x| + |\cos x|$?

**Hint:**
Test replacing $x$ with $x + \frac{\pi}{2}$ and check if a smaller positive value like $\frac{\pi}{4}$ works.

**Solution:**
**Answer:**
1. Replacing $x$ with $x + \frac{\pi}{2}$ gives $|\cos x| + |-\sin x| = |\sin x| + |\cos x|$.
2. Testing $K = \frac{\pi}{4}$ gives value $\sqrt{2}$ at $x = \frac{\pi}{4}$ versus $1$ at $x = 0$.
3. Thus, the fundamental period is $\frac{\pi}{2}$.

---

## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [scaling-shift, linear-transformation, fundamental-period]
- **Source:** public/openlearn/content/jee/mathematics/functions/periodic-functions-and-fundamental-period.md

**Front:**
Derive the fundamental period $T'$ of $g(x) = f(ax + b)$ given that $f(x)$ has fundamental period $T$ and $a \neq 0$.

**Hint:**
Set up $f(a(x + T') + b) = f(ax + b)$ and use the definition of fundamental period $T$.

**Solution:**
**Answer:**
1. Expand the argument: $f(ax + b + aT') = f(ax + b)$.
2. Substituting $y = ax + b$ yields $f(y + aT') = f(y) = f(y + T)$.
3. Equating $|aT'| = T$ gives $T' = \frac{T}{|a|}$.

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [scaling-rule, trigonometric-functions, unknown-parameter]
- **Source:** public/openlearn/content/jee/mathematics/functions/periodic-functions-and-fundamental-period.md

**Front:**
If the fundamental period of $f(x) = |\sin(ax)| + |\cos(ax)|$ (with $a > 0$) is $\frac{\pi}{12}$, find the value of $a$.

**Hint:**
Use the base period $T = \frac{\pi}{2}$ for $|\sin x| + |\cos x|$ and apply $T' = \frac{T}{a}$.

**Solution:**
**Answer:**
1. The base period is $T = \frac{\pi}{2}$.
2. The scaled period is $T' = \frac{\pi}{2a} = \frac{\pi}{12}$.
3. Solving gives $2a = 12 \implies a = 6$.

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [fractional-part, greatest-integer, shifting]
- **Source:** public/openlearn/content/jee/mathematics/functions/periodic-functions-and-fundamental-period.md

**Front:**
Find the fundamental period of $f(x) = x - [x - b]$, where $b \in \mathbb{R}$ and $[\cdot]$ denotes the greatest integer function.

**Hint:**
Rewrite the expression by adding and subtracting $b$ inside to form the fractional part.

**Solution:**
**Answer:**
1. Rewrite as $f(x) = (x - b) - [x - b] + b = b + \{x - b\}$.
2. Since $\{x\}$ has period $1$, shifting the argument by $-b$ and adding a constant $b$ does not change the period.
3. Hence, the fundamental period is $1$.

---

## Card 12
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [invertibility, periodic-functions, many-one]
- **Source:** public/openlearn/content/jee/mathematics/functions/periodic-functions-and-fundamental-period.md

**Front:**
Why is every non-constant periodic function non-invertible on its full domain?

**Hint:**
Consider the definition of one-to-one (injective) functions versus periodic values $f(x + T) = f(x)$.

**Solution:**
**Answer:**
1. Since $f(x + T) = f(x)$ for $T > 0$, distinct inputs $x$ and $x + T$ yield the exact same output.
2. This makes the function many-one, failing the horizontal line test.
3. Therefore, it cannot be inverted unless its domain is restricted to a single period.

---

## Card 13
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [constant-functions, periodic-functions, invertibility]
- **Source:** public/openlearn/content/jee/mathematics/functions/periodic-functions-and-fundamental-period.md

**Front:**
Compare the periodicity and fundamental period of a constant function $f(x) = c$ with a non-constant periodic function like $f(x) = \sin x$.

**Hint:**
Check what positive values of $T$ satisfy $f(x + T) = f(x)$ in both cases.

**Solution:**
**Answer:**
1. Constant function $f(x) = c$ is periodic for every $T > 0$, so its fundamental period is undefined.
2. $\sin x$ is periodic with a unique smallest positive fundamental period $T = 2\pi$.

---

## Card 14
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, constant-functions, periodicity]
- **Source:** public/openlearn/content/jee/mathematics/functions/periodic-functions-and-fundamental-period.md

**Front:**
Identify the error: "The function $f(x) = 5$ is non-periodic because it has no fundamental period."

**Hint:**
Does $f(x + T) = f(x)$ hold for $T = 1, 2, \pi$? What constitutes periodicity?

**Solution:**
**Answer:**
1. **Wrong Reasoning:** Concluding that lacking a smallest positive period means a function is non-periodic.
2. **Correct Approach:** $f(x + T) = 5 = f(x)$ holds for *every* $T > 0$, so it is periodic; its fundamental period is simply undefined.

---

## Card 15
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [domain-restrictions, simplification, trigonometric-simplification]
- **Source:** public/openlearn/content/jee/mathematics/functions/periodic-functions-and-fundamental-period.md

**Front:**
Why might simplifying $f(x) = \frac{(1+\sin x)(1+\sec x)}{(1+\cos x)(1+\csc x)}$ to $\tan x$ require careful domain awareness?

**Hint:**
Check what values of $x$ make denominators or terms like $\sec x$ and $\csc x$ undefined.

**Solution:**
**Answer:**
1. **Wrong Reasoning:** Blindly cancelling factors without checking initial domains.
2. **Correct Approach:** $\sec x$ requires $\cos x \neq 0$ and $\csc x$ requires $\sin x \neq 0$. Although the simplified expression $\tan x$ has period $\pi$, excluded points must be verified to ensure the period is preserved.

---

## Card 16
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [graphs, sine-cosine, assets]
- **Source:** public/openlearn/content/jee/mathematics/functions/periodic-functions-and-fundamental-period.md
- **Asset:** assets/sine-cosine-period.webp

**Front:**
Based on the graph of $\sin x$ and $\cos x$ over one fundamental period, what is the length of the interval required for the waveform to complete one full cycle?

**Hint:**
Look at the horizontal distance from $0$ to $2\pi$.

**Solution:**
**Answer:**
1. As shown in assets/sine-cosine-period.webp, both sine and cosine complete one full wave oscillation over the interval $[0, 2\pi]$.
2. Hence, their fundamental period is $2\pi$.

---

## Card 17
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [tangent-graph, asymptotes, assets]
- **Source:** public/openlearn/content/jee/mathematics/functions/periodic-functions-and-fundamental-period.md
- **Asset:** assets/tangent-graph-svg.webp

**Front:**
Referring to the tangent graph with vertical asymptotes, what is the repeating interval between consecutive branches of $y = \tan x$?

**Hint:**
Check the distance between successive vertical asymptotes like $x = -\frac{\pi}{2}$ and $x = \frac{\pi}{2}$.

**Solution:**
**Answer:**
1. As shown in assets/tangent-graph-svg.webp, $y = \tan x$ has vertical asymptotes separated by $\pi$ units.
2. Thus, its fundamental period is $\pi$.

---

## Card 18
- **Type:** application
- **Difficulty:** medium
- **Tags:** [trigonometric-simplification, product-to-sum, constant-functions]
- **Source:** public/openlearn/content/jee/mathematics/functions/periodic-functions-and-fundamental-period.md

**Front:**
Determine the periodicity and fundamental period of $f(x) = \cos x \cos(x + 2) - \cos^2(x + 1)$.

**Hint:**
Use product-to-sum and half-angle identities to expand and simplify the expression.

**Solution:**
**Answer:**
1. Apply $2\cos A \cos B = \cos(A+B) + \cos(A-B)$ and $\cos^2\theta = \frac{1+\cos 2\theta}{2}$.
2. The expression simplifies to $f(x) = \frac{1}{2}\cos 2 - \frac{1}{2}$, which is a constant.
3. Therefore, it is periodic with an undefined fundamental period.

---

## Card 19
- **Type:** application
- **Difficulty:** medium
- **Tags:** [algebraic-simplification, tangent-function, domain]
- **Source:** public/openlearn/content/jee/mathematics/functions/periodic-functions-and-fundamental-period.md

**Front:**
Find the fundamental period of $f(x) = \frac{(1 + \sin x)(1 + \sec x)}{(1 + \cos x)(1 + \csc x)}$.

**Hint:**
Express $\sec x$ and $\csc x$ in terms of $\sin x$ and $\cos x$ and factor.

**Solution:**
**Answer:**
1. Rewrite $\sec x = \frac{1}{\cos x}$ and $\csc x = \frac{1}{\sin x}$.
2. Simplify the fraction to obtain $f(x) = \frac{\sin x}{\cos x} = \tan x$.
3. Since $\tan x$ has fundamental period $\pi$, the fundamental period of $f(x)$ is $\pi$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [constant-functions, quiz-derived, periodic-functions]
- **Source:** public/openlearn/content/jee/mathematics/functions/periodic-functions-and-fundamental-period.quiz.json

**Front:**
A student claims that the constant function $f(x) = 7$ has a fundamental period of $0$. Is this correct according to the definition of fundamental period?

**Hint:**
Recall the requirement that fundamental periods must be positive real numbers ($T > 0$).

**Solution:**
**Answer:**
1. No, fundamental periods must be positive real numbers ($T > 0$).
2. For $f(x) = 7$, $f(x+T) = 7 = f(x)$ holds for every $T > 0$, so no unique *smallest* positive number exists.
3. Thus, its fundamental period is undefined, not $0$.
