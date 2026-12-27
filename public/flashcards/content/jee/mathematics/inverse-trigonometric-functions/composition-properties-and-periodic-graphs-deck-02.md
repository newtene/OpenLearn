---
deckId: "jee-mathematics-inverse-trigonometric-functions-composition-properties-and-periodic-graphs-deck-02"
lessonId: "jee-mathematics-inverse-trigonometric-functions-composition-properties-and-periodic-graphs"
title: "Composition Properties and Periodic Graphs Deck 2"
subject: "Mathematics"
chapter: "Inverse Trigonometric Functions"
description: "Covers Property 2 compositions T^-1(T(x)), periodic graphs for sine, cosecant, and evaluating large radian inputs like sin^-1(sin 10)."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [inverse-trigonometry, property-2, periodicity]
- **Source:** lesson-notes-property-2-intuition

**Front:** Why is the composition $T^{-1}(T(x))$ generally **not** equal to $x$ for all real numbers $x$?

**Hint:** Think about the periodicity of trigonometric functions and the restricted principal range of the outer inverse function.

**Solution:**
**Answer:** Because $T(x)$ is periodic, infinitely many input angles yield the same trigonometric value. The outer inverse function $T^{-1}$ must fold every input back into its restricted principal value branch, creating a repeating periodic wave rather than the straight line $y = x$.

---

## Card 2
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [inverse-trigonometry, property-2, sine, piecewise]
- **Source:** lesson-notes-sine-cosecant-theory

**Front:** State the value of $y = \sin^{-1}(\sin x)$ when $x$ lies in the principal branch $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ versus the adjacent branch $\left[\frac{\pi}{2}, \frac{3\pi}{2}\right]$.

**Hint:** On the principal range it equals $x$; on the second interval, use the reduction identity $\sin(\pi - x) = \sin x$.

**Solution:**
**Answer:** 
1. For $x \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$: $\sin^{-1}(\sin x) = x$.
2. For $x \in \left[\frac{\pi}{2}, \frac{3\pi}{2}\right]$: $\sin^{-1}(\sin x) = \pi - x$.

---

## Card 3
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [inverse-trigonometry, parity, sine-arcsine]
- **Source:** lesson-notes-sine-cosecant-theory

**Front:** What are the periodicity and parity (even/odd) of the function $f(x) = \sin^{-1}(\sin x)$?

**Hint:** Check whether $\sin(x + 2\pi) = \sin x$ and whether $f(-x) = -f(x)$.

**Solution:**
**Answer:** 
1. **Periodicity:** $2\pi$ (since $\sin(x + 2\pi) = \sin x$).
2. **Parity:** Odd function, because $\sin^{-1}(\sin(-x)) = \sin^{-1}(-\sin x) = -\sin^{-1}(\sin x)$.

---

## Card 4
- **Type:** application
- **Difficulty:** medium
- **Tags:** [inverse-trigonometry, evaluation, radian-reduction]
- **Source:** lesson-notes-example-4

**Front:** Evaluate $\sin^{-1}(\sin 10)$ step-by-step.

**Hint:** Locate $10$ radians relative to multiples of $\pi$ ($3\pi \approx 9.4248$), noting that $3\pi - 10 \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$.

**Solution:**
**Answer:** 
1. $3\pi \approx 9.4248$, so $3\pi - 10 \approx -0.5752$, which lies in $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$.
2. $\sin(3\pi - 10) = \sin(\pi - 10) = \sin 10$.
3. Therefore, $\sin^{-1}(\sin 10) = \sin^{-1}(\sin(3\pi - 10)) = 3\pi - 10$.

---

## Card 5
- **Type:** application
- **Difficulty:** hard
- **Tags:** [inverse-trigonometry, inequality, quadratic]
- **Source:** lesson-notes-example-5

**Front:** Set up the algebraic simplification for solving $\sin^{-1}(\sin 5) > x^2 - 4x$.

**Hint:** First simplify $\sin^{-1}(\sin 5)$ by using the shift $5 - 2\pi$, where $2\pi \approx 6.2832$.

**Solution:**
**Answer:** 
1. $2\pi \approx 6.2832$, so $5 - 2\pi \approx -1.2832 \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$.
2. $\sin^{-1}(\sin 5) = 5 - 2\pi$.
3. Inequality becomes $x^2 - 4x + (2\pi - 5) < 0$.

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [inverse-trigonometry, property-2, cosine, piecewise]
- **Source:** lesson-notes-cosine-secant-theory

**Front:** State the piecewise definition of $y = \cos^{-1}(\cos x)$ on its fundamental period interval $[-\pi, \pi]$.

**Hint:** Cosine is even, so for negative $x$ in $[-\pi, 0]$, $\cos(-x) = \cos x$.

**Solution:**
**Answer:** 
1. For $x \in [-\pi, 0]$: $\cos^{-1}(\cos x) = -x$.
2. For $x \in [0, \pi]$: $\cos^{-1}(\cos x) = x$.
3. The graph forms a symmetric V-shape (triangle wave) with period $2\pi$.

---

## Card 7
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [inverse-trigonometry, parity, cosine-arccosine]
- **Source:** lesson-notes-cosine-secant-theory

**Front:** What are the periodicity and parity of $f(x) = \cos^{-1}(\cos x)$?

**Hint:** Consider whether $\cos(-x) = \cos x$ implies an even function symmetry around the $y$-axis.

**Solution:**
**Answer:** 
1. **Periodicity:** $2\pi$.
2. **Parity:** Even function, because $\cos^{-1}(\cos(-x)) = \cos^{-1}(\cos x) = f(x)$.

---

## Card 8
- **Type:** application
- **Difficulty:** medium
- **Tags:** [inverse-trigonometry, evaluation, range-check]
- **Source:** lesson-notes-example-6

**Front:** Prove that $\cos^{-1}(\cos(1 + \sin x)) = 1 + \sin x$ for all $x \in \mathbb{R}$.

**Hint:** Find the bounds of the inner expression $1 + \sin x$ and check if it lies entirely within $[0, \pi]$.

**Solution:**
**Answer:** 
1. For all $x \in \mathbb{R}$, $-1 \le \sin x \le 1$.
2. Adding $1$ gives $0 \le 1 + \sin x \le 2$.
3. Since $2 < \pi \approx 3.1416$, the inner angle always lies within the principal range $[0, \pi]$ of $\cos^{-1}$, so it simplifies directly to $1 + \sin x$.

---

## Card 9
- **Type:** application
- **Difficulty:** hard
- **Tags:** [inverse-trigonometry, combination, evaluation]
- **Source:** lesson-notes-example-7

**Front:** Evaluate $\sin^{-1}\left(\sin\frac{23\pi}{5}\right) + \cos^{-1}\left(\cos\frac{23\pi}{5}\right)$ step-by-step.

**Hint:** Reduce $\frac{23\pi}{5}$ separately for sine (principal range $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$) and cosine (principal range $[0, \pi]$).

**Solution:**
**Answer:** 
1. $\sin^{-1}\left(\sin\frac{23\pi}{5}\right) = \sin^{-1}\left(\sin\left(5\pi - \frac{23\pi}{5}\right)\right) = \sin^{-1}\left(\sin\frac{2\pi}{5}\right) = \frac{2\pi}{5}$.
2. $\cos^{-1}\left(\cos\frac{23\pi}{5}\right) = \cos^{-1}\left(\cos\left(\frac{23\pi}{5} - 4\pi\right)\right) = \cos^{-1}\left(\cos\frac{3\pi}{5}\right) = \frac{3\pi}{5}$.
3. Sum = $\frac{2\pi}{5} + \frac{3\pi}{5} = \pi$.

---

## Card 10
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [inverse-trigonometry, common-mistakes, cosecant-secant-holes]
- **Source:** lesson-notes-common-mistakes-2

**Front:** What is the vital domain difference between $y = \operatorname{cosec}^{-1}(\operatorname{cosec} x)$ and $y = \sin^{-1}(\sin x)$?

**Hint:** Think about where cosecant has vertical asymptotes or is undefined.

**Solution:**
**Answer:** While their piecewise formulas and graphs are identical, $\operatorname{cosec}^{-1}(\operatorname{cosec} x)$ has open holes at all integer multiples of $\pi$ ($x = n\pi$) where $\operatorname{cosec} x$ is undefined, whereas $\sin^{-1}(\sin x)$ is defined for all $x \in \mathbb{R}$.

---

## Card 11
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [inverse-trigonometry, property-2, tangent, cotangent]
- **Source:** lesson-notes-tangent-cotangent-theory

**Front:** What is the fundamental period of both $y = \tan^{-1}(\tan x)$ and $y = \cot^{-1}(\cot x)$?

**Hint:** Compare this period with the $2\pi$ period of sine and cosine inverse compositions.

**Solution:**
**Answer:** Both functions have a fundamental period of **$\pi$** (since $\tan(x + \pi) = \tan x$ and $\cot(x + \pi) = \cot x$), unlike sine and cosine compositions which have period $2\pi$.

---

## Card 12
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [inverse-trigonometry, property-2, tangent, piecewise]
- **Source:** lesson-notes-tangent-cotangent-theory

**Front:** State the piecewise definition of $y = \tan^{-1}(\tan x)$ on the interval $\left(\frac{\pi}{2}, \frac{3\pi}{2}\right)$.

**Hint:** Shift the angle back by one period ($\pi$) to land in the principal range $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$.

**Solution:**
**Answer:** For $x \in \left(\frac{\pi}{2}, \frac{3\pi}{2}\right)$, the branch is given by:
$$
\tan^{-1}(\tan x) = x - \pi
$$

---

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [inverse-trigonometry, evaluation, tangent-reduction]
- **Source:** lesson-notes-example-8

**Front:** Evaluate $\tan^{-1}(\tan(-6))$ step-by-step.

**Hint:** Add $2\pi \approx 6.2832$ to $-6$ so that the result lies in $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$.

**Solution:**
**Answer:** 
1. $-6$ radians does not lie in $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right) \approx (-1.57, 1.57)$.
2. Adding $2\pi \approx 6.2832$ gives $2\pi - 6 \approx 0.2832$, which is in the principal range.
3. $\tan(2\pi - 6) = \tan(-6)$, so $\tan^{-1}(\tan(-6)) = 2\pi - 6$.

---

## Card 14
- **Type:** application
- **Difficulty:** medium
- **Tags:** [inverse-trigonometry, evaluation, cotangent-reduction]
- **Source:** lesson-notes-example-9

**Front:** Evaluate $\cot^{-1}(\cot 4)$ step-by-step.

**Hint:** Since $4$ lies in $(\pi, 2\pi)$, subtract $\pi$ to land in the principal range $(0, \pi)$.

**Solution:**
**Answer:** 
1. $4$ radians lies in $(\pi, 2\pi)$ since $\pi \approx 3.1416$.
2. Subtracting $\pi$ gives $4 - \pi \approx 0.8584$, which lies in $(0, \pi)$.
3. $\cot(4 - \pi) = \cot 4$, so $\cot^{-1}(\cot 4) = 4 - \pi$.

---

## Card 15
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [inverse-trigonometry, equation-solving, common-mistakes]
- **Source:** lesson-notes-example-10

**Front:** Why does the equation $\tan^{-1}(\tan 3) = \tan^2 x$ have zero real solutions?

**Hint:** Evaluate the left-hand side first using the branch for $3 \in \left(\frac{\pi}{2}, \frac{3\pi}{2}\right)$.

**Solution:**
**Answer:** 
1. Since $3 \in \left(\frac{\pi}{2}, \frac{3\pi}{2}\right)$, $\tan^{-1}(\tan 3) = 3 - \pi$.
2. Since $\pi \approx 3.1416$, $3 - \pi \approx -0.1416 < 0$.
3. But $\tan^2 x \ge 0$ for all real $x$, making $\tan^2 x = 3 - \pi$ impossible for any real $x$.

---

## Card 16
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [inverse-trigonometry, parity, cotangent]
- **Source:** lesson-notes-tangent-cotangent-theory

**Front:** Is the function $f(x) = \cot^{-1}(\cot x)$ even, odd, or neither? Explain briefly.

**Hint:** Check the symmetry of its principal range $(0, \pi)$ about the origin $0$.

**Solution:**
**Answer:** It is **neither even nor odd**. Its principal range is $(0, \pi)$, which is not symmetric about the origin $0$ (i.e., $-x$ values are outside the principal range).

---

## Card 17
- **Type:** application
- **Difficulty:** hard
- **Tags:** [inverse-trigonometry, multi-statement, evaluation]
- **Source:** lesson-notes-example-11-statement-a

**Front:** Determine whether $\tan^{-1}\left(\tan\frac{47\pi}{7}\right)$ is positive or negative, and find its exact value.

**Hint:** Express $\frac{47\pi}{7}$ as $7\pi - \frac{2\pi}{7}$ and simplify using tangent periodicity.

**Solution:**
**Answer:** 
1. $\frac{47\pi}{7} = 7\pi - \frac{2\pi}{7}$.
2. $\tan\left(7\pi - \frac{2\pi}{7}\right) = \tan\left(-\frac{2\pi}{7}\right)$.
3. Since $-\frac{2\pi}{7} \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$, $\tan^{-1}\left(\tan\frac{47\pi}{7}\right) = -\frac{2\pi}{7}$, which is **negative**.

---

## Card 18
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [inverse-trigonometry, inequality, monotonicity]
- **Source:** lesson-notes-example-11-statement-d

**Front:** Prove whether $\tan^{-1} 2 > \cot^{-1} 2$ without calculating decimal values.

**Hint:** Use the identity $\cot^{-1} 2 = \frac{\pi}{2} - \tan^{-1} 2$ and the strict monotonicity of $\tan^{-1} x$.

**Solution:**
**Answer:** 
1. Since $2 > 1$ and $\tan^{-1} x$ is strictly increasing, $\tan^{-1} 2 > \tan^{-1} 1 = \frac{\pi}{4}$.
2. Using $\cot^{-1} 2 = \frac{\pi}{2} - \tan^{-1} 2$, we get $\cot^{-1} 2 < \frac{\pi}{4}$.
3. Therefore, $\tan^{-1} 2 > \frac{\pi}{4} > \cot^{-1} 2$.

---

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [inverse-trigonometry, periodic-graphs, triangle-wave]
- **Source:** lesson-notes-triangle-wave-figure
- **Asset:** assets/triangle-wave-svg.webp

**Front:** Referring to the periodic triangle-wave graph (`assets/triangle-wave-svg.webp`), what are the slopes of the alternating linear branches for $y = \sin^{-1}(\sin x)$?

**Hint:** Look at the rising and falling segments between $-\frac{3\pi}{2}$ and $\frac{3\pi}{2}$.

**Solution:**
**Answer:** The slopes alternate strictly between **$+1$** and **$-1$** across successive intervals of length $\pi$ (e.g., slope $+1$ on $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ and slope $-1$ on $\left[\frac{\pi}{2}, \frac{3\pi}{2}\right]$).

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [inverse-trigonometry, quiz, property-2]
- **Source:** lesson-notes-quiz-anchor-3

**Front:** [Quiz Anchor] What is the exact value of $\sin^{-1}(\sin 10)$?

**Hint:** Use the periodic reduction $3\pi - 10$ and verify that it falls within $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$.

**Solution:**
**Answer:** 
1. $3\pi \approx 9.4248$, so $3\pi - 10 \approx -0.5752 \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$.
2. $\sin(3\pi - 10) = \sin 10$.
3. Value = $3\pi - 10$.
