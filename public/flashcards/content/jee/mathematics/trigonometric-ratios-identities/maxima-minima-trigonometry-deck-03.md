---
deckId: "jee-mathematics-trigonometric-ratios-identities-maxima-minima-trigonometry-deck-03"
lessonId: "jee-mathematics-trigonometric-ratios-identities-maxima-minima-trigonometry"
title: "Maximum and Minimum Values of Trigonometric Expressions - Deck 3"
subject: "Mathematics"
chapter: "Trigonometric Ratios & Identities"
description: "Type-III quadratics in sine/cosine, completing the square, vertex boundary analysis, and Type-IV reciprocal pairs."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [quadratic, type-iii, sine, cosine]
- **Source:** lesson-type-iii

**Front:**
What is the defining characteristic of Type-III trigonometric expressions in maxima/minima problems?

**Hint:**
Think about polynomial degree in terms of $\sin x$ or $\cos x$, or expressions with differing arguments that can be reduced to a single ratio quadratic.

**Solution:**
**Answer:** They are quadratic expressions in $\sin x$ or $\cos x$ (or expressions containing differing arguments like $\cos 2x$ and $\sin x$ that can be converted into a quadratic in a single trigonometric ratio).

---

## Card 2
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [completing-the-square, vertex, range]
- **Source:** lesson-type-iii

**Front:**
When completing the square for a quadratic $A(u - h)^2 + k$ where $u \in [-1, 1]$, what are the two possible cases depending on the vertex $h$?

**Hint:**
Consider whether the vertex $h$ lies inside or outside the closed interval $[-1, 1]$.

**Solution:**
**Answer:** 
1. **If $h \in [-1, 1]$:** The minimum is $k$ (at $u = h$), and the maximum occurs at the endpoint ($-1$ or $1$) farther from $h$.
2. **If $h \notin [-1, 1]$:** The quadratic is strictly monotonic on $[-1, 1]$, so both extreme values occur at the endpoints $u = -1$ and $u = 1$.

---

## Card 3
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [differing-arguments, double-angle, completing-the-square]
- **Source:** Example 9

**Front:**
Outline how to find the maximum value of $y = \cos 2x + 3\sin x$.

**Hint:**
Substitute $\cos 2x = 1 - 2\sin^2 x$ to obtain a quadratic in $\sin x$, then complete the square.

**Solution:**
**Answer:** 
1. Substitute $\cos 2x = 1 - 2\sin^2 x$ to get $y = 1 - 2\sin^2 x + 3\sin x$.
2. Complete the square: $y = \frac{17}{8} - 2\left(\sin x - \frac{3}{4}\right)^2$.
3. Since $\frac{3}{4} \in [-1, 1]$, the maximum occurs when the squared term is $0$, giving $y_{\max} = \frac{17}{8}$.

---

## Card 4
- **Type:** application
- **Difficulty:** medium
- **Tags:** [vertex-outside, endpoints, quadratic]
- **Source:** Example 10

**Front:**
Find the range of $y = \sin^2 x - 20\cos x + 1$.

**Hint:**
Convert $\sin^2 x$ to $1 - \cos^2 x$, complete the square in $\cos x$, and evaluate at endpoints.

**Solution:**
**Answer:** 
1. Rewrite as $y = 2 - (\cos^2 x + 20\cos x) = 102 - (\cos x + 10)^2$.
2. Since $\cos x \in [-1, 1]$, $\cos x + 10 \in [3, 11]$.
3. The minimum of $(\cos x + 10)^2$ is $3^2 = 9$ (at $\cos x = -1$) and maximum is $11^2 = 121$ (at $\cos x = 1$).
4. Thus $y_{\max} = 102 - 9 = 93$? Wait, let's re-verify: at $\cos x = -1$, $102 - (-1+10)^2 = 102 - 81 = 21$. At $\cos x = 1$, $102 - (1+10)^2 = 102 - 121 = -19$. Range is $[-19, 21]$.

---

## Card 5
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [vertex-outside, trap, completing-the-square]
- **Source:** Example 11

**Front:**
Why is it a trap to set $y = (\cos x - 2)^2 + 9$ to a minimum value of $9$ by setting $\cos x = 2$?

**Hint:**
Check the fundamental bounds of the cosine function.

**Solution:**
**Answer:** $\cos x = 2$ is impossible because cosine is strictly bounded within $[-1, 1]$. The closest valid value to $2$ in $[-1, 1]$ is $\cos x = 1$, which gives the true minimum $y_{\min} = (1 - 2)^2 + 9 = 10$.

---

## Card 6
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [reciprocal-pairs, type-iv, tan-cot]
- **Source:** lesson-type-iv

**Front:**
What is the standard minimum value of $a^2\tan^2\theta + b^2\cot^2\theta$ for positive constants $a, b$, and how is it derived?

**Hint:**
Write the expression as $(a\tan\theta - b\cot\theta)^2 + 2ab$.

**Solution:**
**Answer:** The minimum value is $2ab$. It is derived by completing the square: $a^2\tan^2\theta + b^2\cot^2\theta = (a\tan\theta - b\cot\theta)^2 + 2ab \ge 2ab$, with equality when $a\tan\theta = b\cot\theta$.

---

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [sec-cosec, type-iv, minimum-value]
- **Source:** lesson-type-iv

**Front:**
What is the minimum value of $a^2\sec^2\theta + b^2\operatorname{cosec}^2\theta$ for $a, b > 0$?

**Hint:**
Convert $\sec^2\theta$ to $1 + \tan^2\theta$ and $\operatorname{cosec}^2\theta$ to $1 + \cot^2\theta$.

**Solution:**
**Answer:** The minimum value is $(a + b)^2$. Expanding yields $a^2 + b^2 + a^2\tan^2\theta + b^2\cot^2\theta = (a + b)^2 + (a\tan\theta - b\cot\theta)^2 \ge (a + b)^2$.

---

## Card 8
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [achievability-check, reciprocal-pairs, trap]
- **Source:** Example 14

**Front:**
Why must we always check achievability when applying the $2ab$ minimum formula to reciprocal trigonometric expressions?

**Hint:**
Consider whether the required value of $\tan^2\theta$ or $\sin^2\theta$ falls within its valid domain.

**Solution:**
**Answer:** If setting the squared difference to zero requires $\sin^2\theta > 1$ or $\cos^2\theta > 1$, the algebraic minimum $2ab$ is unreachable for real angles $\theta$. We must verify that the equality condition yields a valid trigonometric ratio ($\le 1$).

---

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [secant-cosine, reciprocal, minimum]
- **Source:** Example 14

**Front:**
Find the minimum value of $y = 8\sec^2\theta + 18\cos^2\theta$.

**Hint:**
Rewrite as $(2\sqrt{2}\sec\theta - 3\sqrt{2}\cos\theta)^2 + 24$ and check if $\cos^2\theta = \frac{2}{3}$ is valid.

**Solution:**
**Answer:** 
1. $y = (2\sqrt{2}\sec\theta - 3\sqrt{2}\cos\theta)^2 + 2(2\sqrt{2})(3\sqrt{2}) = (2\sqrt{2}\sec\theta - 3\sqrt{2}\cos\theta)^2 + 24$.
2. Equality occurs when $2\sqrt{2}\sec\theta = 3\sqrt{2}\cos\theta \implies \cos^2\theta = \frac{2}{3}$.
3. Since $\frac{2}{3} \in (0, 1]$, the minimum is achievable and equals $24$.

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [sine-cosecant, reciprocal, minimum]
- **Source:** Example 15

**Front:**
Find the minimum value of $y = 4\sin^2\theta + \operatorname{cosec}^2\theta$.

**Hint:**
Form the square $(2\sin\theta - \operatorname{cosec}\theta)^2 + 4$ and check the equality condition.

**Solution:**
**Answer:** 
1. Rewrite as $(2\sin\theta - \operatorname{cosec}\theta)^2 + 2(2)(1) = (2\sin\theta - \operatorname{cosec}\theta)^2 + 4$.
2. Setting $2\sin\theta = \operatorname{cosec}\theta$ gives $\sin^2\theta = \frac{1}{2}$.
3. Since $\frac{1}{2} \in (0, 1]$, the minimum is achievable and equals $4$.

---

## Card 11
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [tan-cot, sec-cosec, comparison]
- **Source:** lesson-type-iv

**Front:**
Compare the minimum value formulas for $a^2\tan^2\theta + b^2\cot^2\theta$ and $a^2\sec^2\theta + b^2\operatorname{cosec}^2\theta$.

**Hint:**
Recall their respective minimums: $2ab$ vs $(a+b)^2$.

**Solution:**
**Answer:** 
1. For $\tan/\cot$, the minimum is $2ab$.
2. For $\sec/\operatorname{cosec}$, converting via Pythagorean identities adds constant terms $a^2 + b^2$, bringing the minimum to $(a^2 + b^2) + 2ab = (a + b)^2$.

---

## Card 12
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [quadratic, minimum-value, completion]
- **Source:** Example 11

**Front:**
What is the minimum value of $y = \cos^2 x - 4\cos x + 13$?

**Hint:**
Complete the square to $(\cos x - 2)^2 + 9$ and evaluate at the closest valid $\cos x \in [-1, 1]$.

**Solution:**
**Answer:** The minimum value is $10$. Completing the square gives $(\cos x - 2)^2 + 9$. The vertex $\cos x = 2$ is out of range, so the minimum on $[-1, 1]$ occurs at $\cos x = 1$, giving $(1-2)^2 + 9 = 10$.

---

## Card 13
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [sign-error, type-iv, trap]
- **Source:** lesson-type-iv

**Front:**
Why is it incorrect to write $a^2\tan^2\theta + b^2\cot^2\theta = (a\tan\theta + b\cot\theta)^2 - 2ab$ to deduce a minimum of $-2ab$?

**Hint:**
Check if $a\tan\theta + b\cot\theta = 0$ has any real solutions for positive $a, b$.

**Solution:**
**Answer:** Setting $a\tan\theta + b\cot\theta = 0$ requires $\tan^2\theta = -\frac{b}{a}$, which is negative and has no real solutions for positive $a, b$. The correct expansion uses $(a\tan\theta - b\cot\theta)^2 + 2ab \ge 2ab$.

---

## Card 14
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [monotonicity, quadratic, endpoints]
- **Source:** lesson-type-iii

**Front:**
Why do the extreme values of a quadratic in $\sin x$ (when the vertex lies outside $[-1, 1]$) always occur at the endpoints $\sin x = -1$ and $\sin x = 1$?

**Hint:**
Think about the shape of a parabola and its monotonicity on a restricted interval.

**Solution:**
**Answer:** A parabola $A(u-h)^2 + k$ is strictly monotonic (either strictly increasing or strictly decreasing) on any interval that does not contain its vertex $h$. Thus, on the restricted domain $[-1, 1]$, the function takes its extremes exclusively at the boundary endpoints.

---

## Card 15
- **Type:** application
- **Difficulty:** medium
- **Tags:** [quadratic, sine, range]
- **Source:** Quick Check 2

**Front:**
Find the maximum and minimum values of $y = \sin^2 x + 4\sin x + 7$.

**Hint:**
Complete the square in $\sin x$ and evaluate on $\sin x \in [-1, 1]$.

**Solution:**
**Answer:** 
1. Complete the square: $y = (\sin x + 2)^2 + 3$.
2. For $\sin x \in [-1, 1]$, $\sin x + 2 \in [1, 3]$, so $(\sin x + 2)^2 \in [1, 9]$.
3. Adding $3$ gives $y_{\min} = 1 + 3 = 4$ (at $\sin x = -1$) and $y_{\max} = 9 + 3 = 12$ (at $\sin x = 1$).

---

## Card 16
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [reciprocal-pairs, sec-cosec, numbers]
- **Source:** Quick Check 3

**Front:**
What is the minimum value of $y = 9\sec^2\theta + 16\operatorname{cosec}^2\theta$?

**Hint:**
Identify $a = 3$ and $b = 4$ for the formula $(a + b)^2$.

**Solution:**
**Answer:** The minimum value is $49$. Using $a = 3$ and $b = 4$ in $(a + b)^2$, we get $(3 + 4)^2 = 7^2 = 49$.

---

## Card 17
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [achievability, sec-cosec, failure]
- **Source:** lesson-type-iv

**Front:**
What happens if you attempt to find the minimum of $\sin^2\theta + 36\operatorname{cosec}^2\theta$ using the direct formula without checking achievability?

**Hint:**
Calculate $(a+b)^2$ or $2ab$ and test whether $\sin^2\theta$ equals the required ratio.

**Solution:**
**Answer:** 
1. Here $a = 1, b = 6$, so $(a+b)^2 = 49$ (or $2ab = 12$).
2. The equality condition requires $\tan^2\theta = \frac{b}{a} = 6$, which is valid. But for the direct form $a^2\sin^2\theta + b^2\operatorname{cosec}^2\theta$, equality requires $\sin^2\theta = 6$, which is impossible since $\sin^2\theta \le 1$. (Thus one must be careful with forms).

---

## Card 18
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [vertex-location, quadratic, comparison]
- **Source:** lesson-type-iii

**Front:**
Compare how extrema are found when the vertex $h$ of a quadratic in $\sin x$ is $h = \frac{1}{2}$ versus $h = 2$.

**Hint:**
Check whether each $h$ value lies within $[-1, 1]$.

**Solution:**
**Answer:** 
1. When $h = \frac{1}{2} \in [-1, 1]$, the minimum is the vertex value $k$, and the maximum occurs at the endpoint farther from $\frac{1}{2}$.
2. When $h = 2 \notin [-1, 1]$, the vertex is outside the domain, so the function is monotonic on $[-1, 1]$ and both extremes occur at the endpoints.

---

## Card 19
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [flowchart, classification, methods]
- **Source:** lesson-intro

**Front:**
According to the lesson flowchart (`flowchart TD`), what method is recommended when an expression is a linear combination $a\sin x + b\cos x$?

**Hint:**
Look at the second decision branch in the flowchart.

**Solution:**
**Answer:** Type-II: Use $\pm\sqrt{a^2 + b^2}$ (the auxiliary angle / amplitude method).

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [quiz, secant, minimum, reciprocal]
- **Source:** quiz-max-6

**Front:**
[Quiz MCQ Adaptation] What is the minimum value of $y = 8\sec^2\theta + 18\cos^2\theta$?
(A) $18$
(B) $24$
(C) $26$
(D) $52$

**Hint:**
Rewrite as $(2\sqrt{2}\sec\theta - 3\sqrt{2}\cos\theta)^2 + 24$ and verify equality achievability.

**Solution:**
**Answer:** (B) $24$. Rewriting gives $(2\sqrt{2}\sec\theta - 3\sqrt{2}\cos\theta)^2 + 24$. Equality requires $\cos^2\theta = \frac{2}{3} \in (0, 1]$, which is valid, leaving a minimum of $24$.
