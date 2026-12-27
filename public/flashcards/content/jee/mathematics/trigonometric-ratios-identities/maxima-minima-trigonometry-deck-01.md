---
deckId: "jee-mathematics-trigonometric-ratios-identities-maxima-minima-trigonometry-deck-01"
lessonId: "jee-mathematics-trigonometric-ratios-identities-maxima-minima-trigonometry"
title: "Maximum and Minimum Values of Trigonometric Expressions - Deck 1"
subject: "Mathematics"
chapter: "Trigonometric Ratios & Identities"
description: "Core definitions, Type-I boundedness of trigonometric ratios, domain checks, and squared ratio bounds."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [boundedness, sine, cosine, unit-circle]
- **Source:** lesson-intro
- **Asset:** assets/unit-circle-six-trig.webp

**Front:**
What is the geometric justification on the unit circle for why $\sin x$ and $\cos x$ are strictly bounded within $[-1, 1]$?

**Hint:**
Think about what coordinates $\sin x$ and $\cos x$ represent on a circle of radius 1 centered at the origin.

**Solution:**
**Answer:** On the unit circle of radius 1, $\cos x$ represents the $x$-coordinate and $\sin x$ represents the $y$-coordinate of a point. Since any point on the unit circle lies at a distance of exactly 1 from the origin, neither coordinate can ever exceed $1$ in magnitude, bounding both functions strictly within $[-1, 1]$.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [domain, range, tangent, cotangent]
- **Source:** lesson-type-i

**Front:**
What are the respective ranges of $\tan x$ and $\cot x$ over their natural domains in $\mathbb{R}$?

**Hint:**
Consider the ratio of sine and cosine or the behavior of slopes of lines passing through the origin.

**Solution:**
**Answer:** Both $\tan x$ and $\cot x$ have the range $(-\infty, \infty)$ (all real numbers). While $\sin x$ and $\cos x$ are bounded, the division by $\cos x$ (or $\sin x$) as it approaches zero causes the ratio to grow without bound in both positive and negative directions.

---

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [secant, cosecant, range, domain]
- **Source:** lesson-type-i

**Front:**
What is the range of $\sec x$ and $\operatorname{cosec} x$ for all real $x$ where they are defined?

**Hint:**
Recall that secant is the reciprocal of cosine, which is bounded between $-1$ and $1$.

**Solution:**
**Answer:** The range of both $\sec x$ and $\operatorname{cosec} x$ is $(-\infty, -1] \cup [1, \infty)$ (or equivalently, $\mathbb{R} \setminus (-1, 1)$). Because $|\cos x| \le 1$, its reciprocal $|\sec x| = \frac{1}{|\cos x|} \ge 1$.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [scaling, boundedness, sine, range]
- **Source:** lesson-type-i

**Front:**
If $k$ is a positive real constant, what is the range of $y = k\sin(ax + b)$ where $a \neq 0$?

**Hint:**
Linear shifts of the argument $ax + b$ span all real numbers, and multiplying by $k$ scales the vertical bounds.

**Solution:**
**Answer:** The range is $[-k, k]$. The linear inner argument $ax + b$ does not affect the vertical span of the sine wave; only the multiplier $k$ scales the standard $[-1, 1]$ bounds symmetrically.

---

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [squares, secant, range]
- **Source:** lesson-type-i

**Front:**
What is the range of $y = 3\sec^2 x$ for all valid $x$?

**Hint:**
Use the fundamental bound for squared secant: $\sec^2 x \ge 1$ wherever $\cos x \neq 0$.

**Solution:**
**Answer:** The range is $[3, \infty)$. Since $\sec^2 x \ge 1$ for all $x$ in its domain ($\cos x \neq 0$), multiplying by $3$ yields $3\sec^2 x \ge 3$.

---

## Card 6
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [power-reduction, fourth-powers, identity]
- **Source:** Example 2

**Front:**
Derive the range of $y = \cos^4 x - \sin^4 x$ using algebraic factorization and double-angle reduction.

**Hint:**
Factor the difference of fourth powers into $(a^2 + b^2)(a^2 - b^2)$ and apply basic Pythagorean and double-angle identities.

**Solution:**
**Answer:** 
1. Factor the expression: $\cos^4 x - \sin^4 x = (\cos^2 x + \sin^2 x)(\cos^2 x - \sin^2 x)$.
2. Since $\cos^2 x + \sin^2 x = 1$ and $\cos^2 x - \sin^2 x = \cos 2x$, the expression simplifies to $\cos 2x$.
3. As $x$ varies over $\mathbb{R}$, $\cos 2x$ covers $[-1, 1]$. Thus, the range is $[-1, 1]$.

---

## Card 7
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [domain, cancellation, tangent, trap]
- **Source:** Example 3

**Front:**
Why is the range of $y = 4\tan x \cos x$ equal to $(-4, 4)$ rather than the closed interval $[-4, 4]$?

**Hint:**
Examine the domain restriction introduced by $\tan x = \frac{\sin x}{\cos x}$ before cancellation.

**Solution:**
**Answer:** 
1. Simplifying $4\left(\frac{\sin x}{\cos x}\right)\cos x$ gives $4\sin x$, but $\tan x$ requires $\cos x \neq 0$ (i.e., $x \neq (2n+1)\frac{\pi}{2}$).
2. The extreme values $\pm 4$ occur only when $\sin x = \pm 1$, which happens precisely when $\cos x = 0$.
3. Since these points are excluded from the domain, $\pm 4$ are never reached, giving the open interval $(-4, 4)$.

---

## Card 8
- **Type:** application
- **Difficulty:** easy
- **Tags:** [shifted-argument, tangent-squared, range]
- **Source:** Example 4

**Front:**
What is the range of $y = \tan^2\left(x - \frac{\pi}{4}\right)$?

**Hint:**
Consider the set of all possible values for the tangent function when squared.

**Solution:**
**Answer:** The range is $[0, \infty)$. The inner argument $x - \frac{\pi}{4}$ spans all real numbers, so $\tan\left(x - \frac{\pi}{4}\right)$ takes all real values in $(-\infty, \infty)$. Squaring a real number yields all non-negative values $[0, \infty)$.

---

## Card 9
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [even-powers, sine, cosine, range]
- **Source:** lesson-type-i

**Front:**
What is the range of $y = \sin^{2n} x$ where $n$ is a positive integer?

**Hint:**
Sine values lie in $[-1, 1]$; raising them to an even power confines the output to non-negative numbers.

**Solution:**
**Answer:** The range is $[0, 1]$. Since $-1 \le \sin x \le 1$, raising to an even power $2n$ bounds the result between $0$ (when $\sin x = 0$) and $1$ (when $\sin x = \pm 1$).

---

## Card 10
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [comparison, odd-powers, even-powers, range]
- **Source:** lesson-type-i

**Front:**
Compare the ranges of $y = \sin^3 x$ and $y = \sin^4 x$ over $\mathbb{R}$.

**Hint:**
Consider how odd powers preserve negative numbers while even powers make everything non-negative.

**Solution:**
**Answer:** 
1. For $y = \sin^3 x$, since $-1 \le \sin x \le 1$ and odd powers preserve sign, the range is $[-1, 1]$.
2. For $y = \sin^4 x$, even powers eliminate negative values, so the range is $[0, 1]$.

---

## Card 11
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [argument-stretching, periodicity, sine]
- **Source:** lesson-type-i

**Front:**
Does changing the frequency parameter $a$ in $\sin(ax)$ alter the vertical range of the function? Explain why.

**Hint:**
Think about whether stretching a wave horizontally changes its peak height.

**Solution:**
**Answer:** No, it does not. Changing $a$ compresses or stretches the wave horizontally along the $x$-axis (modifying the period to $\frac{2\pi}{|a|}$), but the $y$-coordinates of the unit circle points remain bounded between $-1$ and $1$.

---

## Card 12
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [reciprocal, cosecant-squared, bounds]
- **Source:** lesson-type-i

**Front:**
What is the range of $y = 5\operatorname{cosec}^2 x$ for all $x$ where it is defined?

**Hint:**
Use the fundamental property $\operatorname{cosec}^2 x \ge 1$ where $\sin x \neq 0$.

**Solution:**
**Answer:** The range is $[5, \infty)$. Since $\operatorname{cosec}^2 x = \frac{1}{\sin^2 x} \ge 1$ for all $\sin x \neq 0$, multiplying by $5$ gives $5\operatorname{cosec}^2 x \ge 5$.

---

## Card 13
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [difference-of-squares, cosine-identity]
- **Source:** lesson-type-i

**Front:**
Find the range of $y = \cos^6 x + \sin^6 x$ by expressing it in terms of $\sin^2 2x$.

**Hint:**
Use the identity $a^3 + b^3 = (a+b)(a^2 - ab + b^2)$ with $a = \cos^2 x$ and $b = \sin^2 x$.

**Solution:**
**Answer:** 
1. $\cos^6 x + \sin^6 x = (\cos^2 x + \sin^2 x)(\cos^4 x - \sin^2 x\cos^2 x + \sin^4 x)$.
2. Since $\cos^2 x + \sin^2 x = 1$, rewrite the second factor as $(\cos^2 x + \sin^2 x)^2 - 3\sin^2 x\cos^2 x = 1 - \frac{3}{4}\sin^2 2x$.
3. Since $0 \le \sin^2 2x \le 1$, $1 - \frac{3}{4}(1) \le y \le 1 - 0$, giving the range $\left[\frac{1}{4}, 1\right]$.

---

## Card 14
- **Type:** application
- **Difficulty:** easy
- **Tags:** [cotangent-squared, range]
- **Source:** lesson-type-i

**Front:**
What is the range of $y = 7\cot^2 x$ where $\sin x \neq 0$?

**Hint:**
Squared trigonometric ratios like $\cot^2 x$ have a minimum value of $0$ and no upper bound.

**Solution:**
**Answer:** The range is $[0, \infty)$. Since $\cot^2 x \ge 0$ for all valid $x$, multiplying by $7$ preserves the non-negative lower bound while remaining unbounded above.

---

## Card 15
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [domain, secant, trap]
- **Source:** lesson-type-i

**Front:**
Why is it incorrect to state that $\frac{1}{\sec x}$ has a range of $(-\infty, \infty)$?

**Hint:**
Relate secant to cosine and check what values cosine can never take.

**Solution:**
**Answer:** $\frac{1}{\sec x} = \cos x$. Since $\cos x$ is strictly bounded within $[-1, 1]$, its range cannot be all real numbers $(-\infty, \infty)$; it is strictly confined to $[-1, 1]$.

---

## Card 16
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [comparison, sine, cosine, ranges]
- **Source:** lesson-type-i

**Front:**
Compare the ranges of $y = |\sin x|$ and $y = |\cos x|$ over $\mathbb{R}$.

**Hint:**
Taking the absolute value of a quantity bounded in $[-1, 1]$ folds negative values to positive.

**Solution:**
**Answer:** Both functions have the exact same range, $[0, 1]$. Taking the absolute value of numbers in $[-1, 1]$ maps all negative values to their positive counterparts, leaving $[0, 1]$.

---

## Card 17
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [linear-argument, sine, range]
- **Source:** Example 1

**Front:**
What is the range of $y = \sqrt{2}\sin\left(3x - \frac{\pi}{4}\right)$?

**Hint:**
Identify the amplitude multiplier in front of the sine function.

**Solution:**
**Answer:** The range is $[-\sqrt{2}, \sqrt{2}]$. The inner linear argument $3x - \frac{\pi}{4}$ covers all real numbers, so the sine term oscillates between $-1$ and $1$, which when multiplied by $\sqrt{2}$ yields $[-\sqrt{2}, \sqrt{2}]$.

---

## Card 18
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [periodicity, boundedness, trigonometry]
- **Source:** lesson-intro

**Front:**
How does the periodicity of trigonometric functions differ from their boundedness? Give a brief contrast.

**Hint:**
One refers to repeating patterns along the horizontal axis, the other to vertical limits.

**Solution:**
**Answer:** Periodicity describes horizontal repetition (e.g., $\sin(x + 2\pi) = \sin x$), meaning the function repeats its values at regular intervals along the $x$-axis. Boundedness describes vertical limits (e.g., $-1 \le \sin x \le 1$), restricting how high or low the function values can go along the $y$-axis.

---

## Card 19
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [unit-circle, geometry, sine, cosine]
- **Source:** lesson-intro
- **Asset:** assets/unit-circle-six-trig.webp

**Front:**
According to the unit circle diagram (`assets/unit-circle-six-trig.webp`), what geometric segments represent $\sin x$ and $\cos x$ for a given angle $x$?

**Hint:**
Look at the right-angled triangle formed by the radius vector on the unit circle.

**Solution:**
**Answer:** $\cos x$ is represented by the horizontal adjacent leg along the $x$-axis, and $\sin x$ is represented by the vertical opposite leg along the $y$-axis of the unit circle.

---

## Card 20
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [quiz, tangent, domain, range]
- **Source:** quiz-max-1

**Front:**
[Quiz MCQ Adaptation] Which of the following correctly describes the range of $y = 4\tan x \cos x$?
(A) $[-4, 4]$
(B) $(-4, 4)$
(C) $[0, 4]$
(D) $(-\infty, \infty)$

**Hint:**
Simplify $\tan x \cos x$ first, but pay close attention to where $\cos x = 0$.

**Solution:**
**Answer:** (B) $(-4, 4)$. Simplifying gives $4\sin x$, but since $\cos x \neq 0$ for $\tan x$ to be defined, $\sin x$ can never equal $\pm 1$. Thus the extreme values $\pm 4$ are excluded from the range.
