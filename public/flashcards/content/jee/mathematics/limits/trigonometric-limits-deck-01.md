---
deckId: "jee-mathematics-limits-trigonometric-limits-deck-01"
lessonId: "jee-mathematics-limits-trigonometric-limits"
title: "Limits of Trigonometric Functions"
subject: "Mathematics"
chapter: "Limits"
description: "Core definitions, standard trigonometric limits, geometric proofs, and fundamental limit evaluations."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [limits, trigonometric-limits, foundations]
- **Source:** lesson-intro

**Front:** Why does direct substitution of $x = 0$ fail for evaluating $\lim_{x \to 0} \frac{\sin x}{x}$?

**Hint:** Think about what happens to the numerator and denominator separately at $x = 0$, and what classification that result belongs to.

**Solution:**
**Answer:** Direct substitution yields $\frac{\sin 0}{0} = \frac{0}{0}$, which is an undefined indeterminate form that provides no information about the actual limit value.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [limits, trigonometric-limits, radian-measure]
- **Source:** lesson-radians

**Front:** Why must the angle $x$ be measured strictly in radians for the standard limit $\lim_{x \to 0} \frac{\sin x}{x} = 1$ to hold?

**Hint:** Consider how the arc length of a circle is defined relative to the radius.

**Solution:**
**Answer:** The arc length of a unit circle is equal to the angle $x$ only when $x$ is measured in radians. In degrees, the arc length formula introduces an extra factor of $\frac{\pi}{180}$.

---

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [limits, trigonometric-limits, degree-conversion]
- **Source:** lesson-radians

**Front:** What is the value of $\lim_{x \to 0} \frac{\sin(x^\circ)}{x}$ when $x$ is measured in degrees?

**Hint:** Convert $x^\circ$ into radians using the conversion factor before evaluating the limit.

**Solution:**
**Answer:** $\frac{\pi}{180}$. 
1. Convert degrees to radians: $x^\circ = \frac{\pi x}{180}$ radians.
2. Substitute into the limit: $\lim_{x \to 0} \frac{\sin(\pi x / 180)}{x}$.
3. Balance the denominator: $\lim_{x \to 0} \frac{\sin(\pi x / 180)}{\pi x / 180} \cdot \frac{\pi}{180} = 1 \cdot \frac{\pi}{180} = \frac{\pi}{180}$.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [limits, trigonometric-limits, standard-formulas]
- **Source:** lesson-four-limits

**Front:** State the four fundamental standard trigonometric limits as $x \to 0$ for $\sin x$, $\tan x$, $\sin^{-1} x$, and $\tan^{-1} x$ divided by $x$.

**Hint:** All four of these foundational limits evaluate to the exact same numerical constant.

**Solution:**
**Answer:** 
$$
\lim_{x \to 0} \frac{\sin x}{x} = 1, \quad \lim_{x \to 0} \frac{\tan x}{x} = 1, \quad \lim_{x \to 0} \frac{\sin^{-1} x}{x} = 1, \quad \lim_{x \to 0} \frac{\tan^{-1} x}{x} = 1
$$

---

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [limits, trigonometric-limits, reciprocal-limits]
- **Source:** lesson-four-limits

**Front:** What are the limit values for the reciprocal forms $\lim_{x \to 0} \frac{x}{\sin x}$, $\lim_{x \to 0} \frac{x}{\tan x}$, $\lim_{x \to 0} \frac{x}{\sin^{-1} x}$, and $\lim_{x \to 0} \frac{x}{\tan^{-1} x}$?

**Hint:** Apply the algebra of limits (quotient rule) to the standard limits.

**Solution:**
**Answer:** Each of these reciprocal limits evaluates to $1$. By the quotient rule of limits, if $\lim \frac{f(x)}{x} = L \neq 0$, then $\lim \frac{x}{f(x)} = \frac{1}{L} = 1$.

---

## Card 6
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [limits, trigonometric-limits, squeeze-theorem, proofs]
- **Source:** lesson-derivations

**Front:** Outline the geometric area inequality used on the unit circle in the Squeeze Play Theorem proof for $\lim_{x \to 0} \frac{\sin x}{x} = 1$ for acute $x \in \left(0, \frac{\pi}{2}\right)$.

**Hint:** Compare the area of the inner inscribed triangle, the circular sector, and the outer right triangle.

**Solution:**
**Answer:** 
1. Area of inner triangle $\le$ Area of circular sector $\le$ Area of outer right triangle.
2. $\frac{1}{2} \sin x \cos x \le \frac{1}{2} x \le \frac{1}{2} \tan x$.
3. Dividing by $\frac{1}{2}\sin x$ and taking reciprocals gives $\cos x \le \frac{\sin x}{x} \le 1$.
4. Taking limits as $x \to 0^+$ yields $1 \le \lim \frac{\sin x}{x} \le 1$, so by the Squeeze Theorem the limit is $1$.

---

## Card 7
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [limits, trigonometric-limits, tangent-proof]
- **Source:** lesson-derivations

**Front:** Show how to derive $\lim_{x \to 0} \frac{\tan x}{x} = 1$ using the standard limit for $\sin x$.

**Hint:** Write $\tan x$ as a ratio of $\sin x$ and $\cos x$, then apply the product rule.

**Solution:**
**Answer:** 
1. Rewrite $\frac{\tan x}{x} = \frac{\sin x}{x} \cdot \frac{1}{\cos x}$.
2. Apply the product rule for limits: $\lim_{x \to 0} \left(\frac{\sin x}{x}\right) \cdot \lim_{x \to 0} \left(\frac{1}{\cos x}\right)$.
3. Substitute known values: $1 \cdot \frac{1}{\cos 0} = 1 \cdot 1 = 1$.

---

## Card 8
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [limits, trigonometric-limits, inverse-trig]
- **Source:** lesson-derivations

**Front:** Prove $\lim_{x \to 0} \frac{\sin^{-1} x}{x} = 1$ using a substitution of variables.

**Hint:** Let $\theta = \sin^{-1} x$ and determine what $\theta$ approaches as $x \to 0$.

**Solution:**
**Answer:** 
1. Let $\theta = \sin^{-1} x$, which implies $x = \sin \theta$.
2. As $x \to 0$, $\theta \to 0$ since $\sin^{-1}(0) = 0$.
3. Substitute into the limit: $\lim_{\theta \to 0} \frac{\theta}{\sin \theta}$.
4. Since $\lim_{\theta \to 0} \frac{\sin \theta}{\theta} = 1$, its reciprocal is also $1$.

---

## Card 9
- **Asset:** assets/sinc-function-graph.webp
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [limits, trigonometric-limits, graphs, visualization]
- **Source:** lesson-four-limits

**Front:** What graphical feature does the function $f(x) = \frac{\sin x}{x}$ exhibit at $x = 0$ as shown in the graph?

**Hint:** Look at the removable discontinuity (hole) versus the limiting height from both sides.

**Solution:**
**Answer:** There is an open circle (removable discontinuity) at $(0, 1)$, but the curve smoothly approaches a height of $1$ from both the left and right sides as $x \to 0$.

---

## Card 10
- **Asset:** assets/limit-sin-x-over-x-unit-circle.webp
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [limits, trigonometric-limits, unit-circle, geometry]
- **Source:** lesson-four-limits

**Front:** In the unit circle geometric construction, what do the vertical segment of height $\sin x$ and the arc length $x$ represent for small angles?

**Hint:** Think about how straight-line drop height compares to curved perimeter distance.

**Solution:**
**Answer:** The vertical drop represents $\sin x$, while the arc length on the unit circle represents $x$ in radians. For small angles, these two lengths become nearly identical, making their ratio approach $1$.

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [limits, trigonometric-limits, problem-solving]
- **Source:** lesson-example-1

**Front:** Evaluate $\lim_{x \to 0} \frac{x^3 \cot x}{1 - \cos x}$.

**Hint:** Convert $\cot x$ to $\frac{\cos x}{\sin x}$ and multiply numerator and denominator by $(1 + \cos x)$.

**Solution:**
**Answer:** $2$.
1. Rewrite expression: $\lim_{x \to 0} \frac{x^3 \cos x}{\sin x (1 - \cos x)}$.
2. Rationalize denominator: $\frac{x^3 \cos x (1 + \cos x)}{\sin x (1 - \cos^2 x)} = \frac{x^3 \cos x (1 + \cos x)}{\sin x \sin^2 x}$.
3. Group terms: $\left(\frac{x}{\sin x}\right)^3 \cos x (1 + \cos x)$.
4. Evaluate limit: $(1)^3 \cdot 1 \cdot (1 + 1) = 2$.

---

## Card 12
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [limits, trigonometric-limits, generalized-form]
- **Source:** lesson-generalized-form

**Front:** State the generalized trigonometric limit form for $\sin(f(x))$ when $\lim_{x \to a} f(x) = 0$.

**Hint:** Replace the variable $x$ in the standard limit with an algebraic or transcendental function $f(x)$.

**Solution:**
**Answer:** If $\lim_{x \to a} f(x) = 0$ and $f(x) \neq 0$ in a punctured neighborhood of $a$, then:
$$
\lim_{x \to a} \frac{\sin(f(x))}{f(x)} = 1
$$

---

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [limits, trigonometric-limits, logarithmic-argument]
- **Source:** lesson-example-2

**Front:** Evaluate $\lim_{x \to 1} \frac{\sin(\ln x)}{\ln x}$.

**Hint:** Check what the inner function $f(x) = \ln x$ approaches as $x \to 1$.

**Solution:**
**Answer:** $1$.
1. Let $f(x) = \ln x$. As $x \to 1$, $\lim_{x \to 1} \ln x = \ln 1 = 0$.
2. Since the inner function approaches $0$, apply the generalized limit form $\lim_{x \to a} \frac{\sin(f(x))}{f(x)} = 1$, which evaluates to $1$.

---

## Card 14
- **Type:** application
- **Difficulty:** hard
- **Tags:** [limits, trigonometric-limits, sum-to-product]
- **Source:** lesson-example-3

**Front:** Evaluate $\lim_{x \to 0} \frac{(2 + x)\sin(2 + x) - 2\sin 2}{x}$.

**Hint:** Expand the numerator and use the sum-to-product trigonometric identity for $\sin C - \sin D$.

**Solution:**
**Answer:** $2\cos 2 + \sin 2$.
1. Rewrite numerator: $2(\sin(2+x) - \sin 2) + x\sin(2+x)$.
2. Apply $\sin C - \sin D = 2\cos\left(\frac{C+D}{2}\right)\sin\left(\frac{C-D}{2}\right)$ to get $2 \cdot 2\cos\left(2 + \frac{x}{2}\right)\sin\left(\frac{x}{2}\right)$.
3. Divide by $x$ and take limits: $2\cos(2) \cdot 1 + \sin(2) = 2\cos 2 + \sin 2$.

---

## Card 15
- **Type:** application
- **Difficulty:** hard
- **Tags:** [limits, trigonometric-limits, limits-at-infinity]
- **Source:** lesson-example-4

**Front:** Evaluate $\lim_{n \to \infty} \frac{\sin(a/n)}{\tan(b/(n+1))}$ given $b \neq 0$.

**Hint:** Multiply and divide by the respective arguments $\frac{a}{n}$ and $\frac{b}{n+1}$ to match the generalized standard limits.

**Solution:**
**Answer:** $\frac{a}{b}$.
1. Separate into standard forms: $\left(\frac{\sin(a/n)}{a/n}\right) \left(\frac{b/(n+1)}{\tan(b/(n+1))}\right) \cdot \frac{a(n+1)}{nb}$.
2. As $n \to \infty$, the trigonometric ratios approach $1$.
3. The algebraic factor $\frac{a}{b}\left(1 + \frac{1}{n}\right)$ approaches $\frac{a}{b}$.

---

## Card 16
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [limits, trigonometric-limits, error-analysis]
- **Source:** lesson-traps

**Front:** Compare the correct evaluation of $\lim_{x \to 0} \frac{\sin(3x)}{x}$ with the common error of treating it as $\lim_{x \to 0} \frac{\sin x}{x}$.

**Hint:** Remember that the argument of $\sin$ must match the denominator exactly.

**Solution:**
**Answer:** 
- **Wrong:** Ignoring the coefficient $3$ and writing $1$.
- **Right:** Balance the denominator: $\lim_{x \to 0} \frac{\sin(3x)}{3x} \cdot 3 = 1 \cdot 3 = 3$.

---

## Card 17
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [limits, trigonometric-limits, infinity-vs-zero]
- **Source:** lesson-traps

**Front:** Contrast the limits $\lim_{x \to 0} \frac{\sin x}{x}$ and $\lim_{x \to \infty} \frac{\sin x}{x}$. Why do they yield completely different results?

**Hint:** Check where the input variable $x$ is tending in each case.

**Solution:**
**Answer:** 
- As $x \to 0$, both numerator and denominator tend to $0$ ($\frac{0}{0}$ form), yielding limit $1$.
- As $x \to \infty$, the numerator is bounded ($-1 \le \sin x \le 1$) while the denominator grows without bound ($x \to \infty$), yielding limit $0$ by the Squeeze Theorem.

---

## Card 18
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [limits, trigonometric-limits, common-mistakes]
- **Source:** lesson-traps

**Front:** What is the most common mistake when evaluating limits involving $1 - \cos x$, and how should $1 - \cos x$ be handled algebraically?

**Hint:** Think about half-angle formulas or rationalizing conjugate factors.

**Solution:**
**Answer:** 
- **Trap:** Treating $\lim_{x \to 0} \frac{1 - \cos x}{x}$ as $1$ or ignoring the $1 - \cos x$ term.
- **Correction:** Use the half-angle identity $1 - \cos x = 2\sin^2(x/2)$ or multiply by $(1 + \cos x)$ to convert it into $\sin^2 x$.

---

## Card 19
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [limits, trigonometric-limits, domain-traps]
- **Source:** lesson-traps

**Front:** Why is evaluating $\lim_{x \to \pi} \frac{\sin x}{x - \pi}$ straightforward despite looking like an indeterminate form?

**Hint:** Use a simple linear substitution $h = x - \pi$.

**Solution:**
**Answer:** Let $h = x - \pi$. As $x \to \pi$, $h \to 0$. Substituting $x = \pi + h$ gives $\lim_{h \to 0} \frac{\sin(\pi + h)}{h} = \lim_{h \to 0} \frac{-\sin h}{h} = -1$. Direct substitution after substitution avoids false assumptions.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [limits, trigonometric-limits, self-assessment]
- **Source:** lesson-quiz-anchor

**Front:** Evaluate $\lim_{x \to 0} \frac{\tan^{-1}(3x)}{\sin^{-1}(4x)}$ using standard limit techniques.

**Hint:** Multiply and divide by $3x$ and $4x$ to match the standard inverse trigonometric limits.

**Solution:**
**Answer:** $\frac{3}{4}$.
1. Rewrite expression: $\lim_{x \to 0} \left(\frac{\tan^{-1}(3x)}{3x}\right) \left(\frac{4x}{\sin^{-1}(4x)}\right) \cdot \frac{3x}{4x}$.
2. Both standard inverse trigonometric ratios approach $1$ as $x \to 0$.
3. The remaining ratio $\frac{3x}{4x}$ simplifies to $\frac{3}{4}$.
