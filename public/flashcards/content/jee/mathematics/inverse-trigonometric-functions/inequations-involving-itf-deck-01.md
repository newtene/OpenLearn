---
deckId: "jee-mathematics-inverse-trigonometric-functions-inequations-involving-itf-deck-01"
lessonId: "jee-mathematics-inverse-trigonometric-functions-inequations-involving-itf"
title: "Inequations Involving Inverse Trigonometric Functions - Deck 1"
subject: "Mathematics"
chapter: "Inverse Trigonometric Functions"
description: "Comprehensive mastery deck on fundamental monotonicity rules, domain restrictions, reduction formulas, quadratic inequalities, and greatest integer bounds for inverse trigonometric inequations."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [itf, inequations, basics, domain]
- **Source:** lesson-intro

**Front:**
What is the fundamental difference in output nature between solving an equation versus solving an inequation involving inverse trigonometric functions (I.T.F.)?

**Hint:**
Consider whether you obtain discrete isolated points or continuous sets of real numbers.

**Solution:**
**Answer:** Solving an ITF equation yields specific isolated values of $x$ (points), whereas solving an inequation yields an entire interval of valid real values (regions or continuous domains).

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [itf, inequations, monotonicity, sin-inverse]
- **Source:** lesson-monotonicity

**Front:**
State the monotonicity property of $\sin^{-1} x$ on its domain $[-1, 1]$ in terms of an inequality implication for $x, y \in [-1, 1]$.

**Hint:**
Does a larger input correspond to a larger angle for $\sin^{-1} x$?

**Solution:**
**Answer:** For any $x, y \in [-1, 1]$, $x > y \iff \sin^{-1} x > \sin^{-1} y$. The function $\sin^{-1} x$ is strictly increasing, so applying or removing it preserves the inequality sign.

---

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [itf, inequations, monotonicity, cos-inverse]
- **Source:** lesson-monotonicity

**Front:**
State the monotonicity property of $\cos^{-1} x$ on its domain $[-1, 1]$ in terms of an inequality implication for $x, y \in [-1, 1]$.

**Hint:**
Recall the graph of $y = \cos^{-1} x$ sloping downwards from $x = -1$ to $x = 1$.

**Solution:**
**Answer:** For any $x, y \in [-1, 1]$, $x > y \iff \cos^{-1} x < \cos^{-1} y$. The function $\cos^{-1} x$ is strictly decreasing, so applying or removing it flips the inequality sign.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [itf, inequations, monotonicity, tan-cot]
- **Source:** lesson-monotonicity-tan-cot

**Front:**
Compare the monotonicity behaviors of $\tan^{-1} x$ and $\cot^{-1} x$ over their respective domains $x \in \mathbb{R}$.

**Hint:**
One is strictly increasing across all real numbers while the other is strictly decreasing.

**Solution:**
**Answer:** 
1. $\tan^{-1} x$ is strictly increasing: $x > y \iff \tan^{-1} x > \tan^{-1} y$.
2. $\cot^{-1} x$ is strictly decreasing: $x > y \iff \cot^{-1} x < \cot^{-1} y$.

---

## Card 5
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [itf, inequations, derivation, cos-inverse]
- **Source:** lesson-monotonicity-derivation

**Front:**
Derive why applying $\cos^{-1}$ to an inequality $x > y$ reverses the inequality sign, using the complementary identity $\sin^{-1} x + \cos^{-1} x = \frac{\pi}{2}$.

**Hint:**
Express $\cos^{-1} x$ in terms of $\sin^{-1} x$ and use the fact that $\sin^{-1}$ is strictly increasing.

**Solution:**
**Answer:** 
1. We know $\cos^{-1} x = \frac{\pi}{2} - \sin^{-1} x$.
2. Since $x > y$, because $\sin^{-1}$ is strictly increasing, we have $\sin^{-1} x > \sin^{-1} y$.
3. Multiplying by $-1$ reverses the inequality: $-\sin^{-1} x < -\sin^{-1} y$.
4. Adding $\frac{\pi}{2}$ gives $\frac{\pi}{2} - \sin^{-1} x < \frac{\pi}{2} - \sin^{-1} y \implies \cos^{-1} x < \cos^{-1} y$.

---

## Card 6
- **Type:** application
- **Difficulty:** easy
- **Tags:** [itf, inequations, problem-solving, sin-inverse]
- **Source:** quiz-iti-2

**Front:**
Find the complete solution set of the inequality $\sin^{-1} x > \frac{\pi}{6}$.

**Hint:**
Apply $\sin$ to both sides and remember to intersect with the domain of $\sin^{-1} x$.

**Solution:**
**Answer:** 
1. Domain condition for $\sin^{-1} x$: $x \in [-1, 1]$.
2. Applying strictly increasing $\sin$ preserves the sign: $x > \sin\left(\frac{\pi}{6}\right) = \frac{1}{2}$.
3. Intersecting $x > \frac{1}{2}$ with $[-1, 1]$ yields $x \in \left(\frac{1}{2}, 1\right]$.

---

## Card 7
- **Type:** application
- **Difficulty:** medium
- **Tags:** [itf, inequations, cot-inverse, natural-numbers]
- **Source:** lesson-example-3

**Front:**
Find the maximum value of $n \in \mathbb{N}$ satisfying the inequality $\cot^{-1}\left(\frac{n}{\pi}\right) > \frac{\pi}{6}$.

**Hint:**
Apply $\cot$ to both sides. Remember that $\cot^{-1}$ is strictly decreasing.

**Solution:**
**Answer:** 
1. Applying decreasing $\cot$ flips the inequality: $\frac{n}{\pi} < \cot\left(\frac{\pi}{6}\right) = \sqrt{3}$.
2. Multiplying by $\pi$ gives $n < \pi\sqrt{3} \approx 5.44$.
3. Since $n \in \mathbb{N}$, the maximum integer satisfying this is $n = 5$.

---

## Card 8
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [itf, inequations, comparison, domain-check]
- **Source:** quick-check-1

**Front:**
Solve the inequality $\cos^{-1}(2x - 1) > \frac{\pi}{3}$ and state its valid domain constraint.

**Hint:**
First enforce $-1 \le 2x - 1 \le 1$, then apply $\cos$ (remembering to flip the sign).

**Solution:**
**Answer:** 
1. Domain: $-1 \le 2x - 1 \le 1 \implies 0 \le 2x \le 2 \implies x \in [0, 1]$.
2. Applying $\cos$ flips the inequality: $2x - 1 < \cos\left(\frac{\pi}{3}\right) = \frac{1}{2} \implies 2x < \frac{3}{2} \implies x < \frac{3}{4}$.
3. Intersecting with $[0, 1]$ gives $x \in \left[0, \frac{3}{4}\right)$.

---

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [itf, inequations, tan-inverse, quadratics]
- **Source:** quick-check-2

**Front:**
Find the complete solution set of $\tan^{-1}(x^2 - 3x) \le \frac{\pi}{4}$.

**Hint:**
The domain of $\tan^{-1}$ is $\mathbb{R}$. Apply $\tan$ (preserving inequality) to get a quadratic inequality.

**Solution:**
**Answer:** 
1. Since $\tan^{-1}$ is increasing on $\mathbb{R}$, $x^2 - 3x \le \tan\left(\frac{\pi}{4}\right) = 1 \implies x^2 - 3x - 1 \le 0$.
2. Roots of $x^2 - 3x - 1 = 0$ are $\frac{3 \pm \sqrt{13}}{2}$.
3. Solution set: $x \in \left[\frac{3 - \sqrt{13}}{2},\, \frac{3 + \sqrt{13}}{2}\right]$.

---

## Card 10
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [itf, reduction, sin-inverse-sin]
- **Source:** lesson-example-1

**Front:**
How do you simplify $\sin^{-1}(\sin \theta)$ when $\theta \in \left(\frac{\pi}{2}, \pi\right)$?

**Hint:**
Use the supplementary sine property $\sin(\pi - \theta) = \sin \theta$ and check if $\pi - \theta$ lies in $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$.

**Solution:**
**Answer:** 
When $\theta \in \left(\frac{\pi}{2}, \pi\right)$, we have $\pi - \theta \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right]$. Since $\sin(\pi - \theta) = \sin \theta$, it follows that $\sin^{-1}(\sin \theta) = \pi - \theta$.

---

## Card 11
- **Type:** application
- **Difficulty:** hard
- **Tags:** [itf, quadratic, sin-inverse-sin, constants]
- **Source:** lesson-example-2

**Front:**
Find the complete solution set of $\sin^{-1}(\sin 5) > x^2 - 4x$.

**Hint:**
First evaluate $\sin^{-1}(\sin 5)$ by shifting $5$ by $2\pi$ into the principal range $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$.

**Solution:**
**Answer:** 
1. $\sin^{-1}(\sin 5) = \sin^{-1}(\sin(5 - 2\pi)) = 5 - 2\pi$ (since $5 - 2\pi \approx -1.283$).
2. Inequality becomes $x^2 - 4x + (2\pi - 5) < 0$.
3. Roots are $x = 2 \pm \sqrt{9 - 2\pi}$. Solution set: $x \in \left(2 - \sqrt{9 - 2\pi},\, 2 + \sqrt{9 - 2\pi}\right)$.

---

## Card 12
- **Type:** application
- **Difficulty:** hard
- **Tags:** [itf, greatest-integer, cot-inverse, bounds]
- **Source:** lesson-example-4

**Front:**
Find the complete solution set of $[\cot^{-1} x]^2 - 6[\cot^{-1} x] + 9 \le 0$, where $[\cdot]$ is the greatest integer function.

**Hint:**
Factor the quadratic as a perfect square to find $[\cot^{-1} x]$, then convert to an inequality for $\cot^{-1} x$.

**Solution:**
**Answer:** 
1. $([\cot^{-1} x] - 3)^2 \le 0 \implies [\cot^{-1} x] = 3 \implies 3 \le \cot^{-1} x < 4$.
2. Principal range of $\cot^{-1} x$ is $(0, \pi)$, where $\pi \approx 3.1416 < 4$, so this simplifies to $3 \le \cot^{-1} x < \pi$.
3. Applying decreasing $\cot$ gives $x \in (-\infty, \cot 3]$.

---

## Card 13
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [itf, sin-cos-inequality, positive-integers]
- **Source:** quick-check-3

**Front:**
Set up the equivalent algebraic inequality for $n$ when solving $\sin^{-1}\left(\frac{n}{5}\right) < \cos^{-1}\left(\frac{n}{5}\right)$ for positive integers $n$.

**Hint:**
Express $\cos^{-1}\left(\frac{n}{5}\right)$ in terms of $\sin^{-1}\left(\frac{n}{5}\right)$ using complementary angles.

**Solution:**
**Answer:** 
1. Substitute $\cos^{-1} y = \frac{\pi}{2} - \sin^{-1} y$: $\sin^{-1}\left(\frac{n}{5}\right) < \frac{\pi}{2} - \sin^{-1}\left(\frac{n}{5}\right)$.
2. Simplify to $2\sin^{-1}\left(\frac{n}{5}\right) < \frac{\pi}{2} \implies \sin^{-1}\left(\frac{n}{5}\right) < \frac{\pi}{4}$.
3. Apply $\sin$: $\frac{n}{5} < \frac{1}{\sqrt{2}} \implies n < \frac{5}{\sqrt{2}} \approx 3.535$.

---

## Card 14
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [itf, traps, monotonicity, decreasing-functions]
- **Source:** lesson-traps

**Front:**
What is the most common student error when solving inequalities involving $\cos^{-1} x$ or $\cot^{-1} x$, and how do you avoid it?

**Hint:**
Think about what happens to inequality signs when applying a strictly decreasing function.

**Solution:**
**Answer:** 
*Trap:* Keeping the inequality sign unchanged (e.g., writing $\cot^{-1} x > \theta \implies x > \cot \theta$).
*Correction:* Since $\cos^{-1}$ and $\cot^{-1}$ are strictly decreasing, applying $\cos$ or $\cot$ **flips** the inequality sign: $\cot^{-1} x > \theta \implies x < \cot \theta$.

---

## Card 15
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [itf, traps, reduction, angle-bounds]
- **Source:** lesson-traps

**Front:**
Why is $\sin^{-1}(\sin 5) \neq 5$? Explain the trap and state the correct evaluation.

**Hint:**
Check whether $5$ radians falls inside the principal range $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$.

**Solution:**
**Answer:** 
*Trap:* Assuming $\sin^{-1}(\sin \theta) = \theta$ for all real $\theta$.
*Correction:* $\sin^{-1}(\sin \theta) = \theta$ holds **only** for $\theta \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$. Since $5 \notin \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ ($\approx [-1.57, 1.57]$), we use $\sin(5 - 2\pi) = \sin 5$ where $5 - 2\pi \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$, giving $\sin^{-1}(\sin 5) = 5 - 2\pi$.

---

## Card 16
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [itf, graphs, monotonicity, visual-intuition]
- **Source:** lesson-monotonicity-graphs

**Asset:** assets/arcsin-arccos-pi-axis.webp

**Front:**
Based on the graphical behaviors of $y = \sin^{-1} x$ and $y = \cos^{-1} x$ on $[-1, 1]$, explain why an increase in $x$ produces opposite directional results for the two inverse functions.

**Hint:**
Observe the tangent slopes or general upward/downward trends of the two curves from left to right.

**Solution:**
**Answer:** 
1. The graph of $y = \sin^{-1} x$ rises monotonically from $\left(-1, -\frac{\pi}{2}\right)$ to $\left(1, \frac{\pi}{2}\right)$ (positive slope), so higher $x$ gives a higher angle.
2. The graph of $y = \cos^{-1} x$ falls monotonically from $(-1, \pi)$ to $(1, 0)$ (negative slope), so higher $x$ gives a lower angle.

---

## Card 17
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [itf, graphs, arctan, arccot]
- **Source:** lesson-monotonicity-graphs

**Asset:** assets/arctan-arccot.webp

**Front:**
Referencing the graphs of $\tan^{-1} x$ and $\cot^{-1} x$ over $\mathbb{R}$, what are their horizontal asymptotes as $x \to \infty$ and $x \to -\infty$?

**Hint:**
Look at the boundary values approached by the curves at extreme ends of the real axis.

**Solution:**
**Answer:** 
1. For $y = \tan^{-1} x$: as $x \to \infty$, $y \to \frac{\pi}{2}$; as $x \to -\infty$, $y \to -\frac{\pi}{2}$.
2. For $y = \cot^{-1} x$: as $x \to \infty$, $y \to 0^+$; as $x \to -\infty$, $y \to \pi^-$.

---

## Card 18
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [itf, quiz, reduction, polynomial-bounds]
- **Source:** quiz-iti-4

**Front:**
Find the solution set of $\pi - \sin^{-1}\left(\sin\left(\frac{2x^2 + 3}{x^2 + 1}\right)\right) \le 3$.

**Hint:**
Express $\frac{2x^2 + 3}{x^2 + 1}$ as $2 + \frac{1}{x^2 + 1}$ to bound its range into $\left(\frac{\pi}{2}, \pi\right)$.

**Solution:**
**Answer:** 
1. $\frac{2x^2 + 3}{x^2 + 1} = 2 + \frac{1}{x^2 + 1} \in (2, 3]$.
2. Since $\theta \in \left(\frac{\pi}{2}, \pi\right)$, $\sin^{-1}(\sin \theta) = \pi - \theta$.
3. The inequality simplifies to $\frac{2x^2 + 3}{x^2 + 1} \le 3 \implies 2x^2 + 3 \le 3x^2 + 3 \implies x^2 \ge 0$, which is true for all $x \in \mathbb{R}$.

---

## Card 19
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [itf, quiz, greatest-integer, range-intersection]
- **Source:** quiz-iti-6

**Front:**
Why does the upper bound condition $3 \le \cot^{-1} x < 4$ collapse to $3 \le \cot^{-1} x < \pi$ when solving $[\cot^{-1} x]^2 - 6[\cot^{-1} x] + 9 \le 0$?

**Hint:**
Check the principal range of $\cot^{-1} x$ and compare $4$ with $\pi$.

**Solution:**
**Answer:** 
1. The principal range of $\cot^{-1} x$ is $(0, \pi)$.
2. Since $\pi \approx 3.1416$, $\cot^{-1} x$ can never exceed or equal $4$.
3. Therefore, the upper bound $4$ is restricted by the intrinsic range limit $\pi$, yielding $3 \le \cot^{-1} x < \pi$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [itf, quiz, natural-numbers, cot-inequality]
- **Source:** quiz-iti-3

**Front:**
Summarize the key steps to find the maximum natural number $n$ satisfying $\cot^{-1}\left(\frac{n}{\pi}\right) > \frac{\pi}{6}$.

**Hint:**
Apply the decreasing nature of $\cot^{-1}$, solve for $n$, and test integer bounds near $\pi\sqrt{3}$.

**Solution:**
**Answer:** 
1. Apply $\cot$ on both sides and reverse the inequality: $\frac{n}{\pi} < \cot\left(\frac{\pi}{6}\right) = \sqrt{3}$.
2. Obtain $n < \pi\sqrt{3} \approx 5.44$.
3. Since $n \in \mathbb{N}$, choose the largest integer strictly less than $5.44$, which is $n = 5$.
