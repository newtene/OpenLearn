---
deckId: "jee-mathematics-trigonometric-ratios-identities-miscellaneous-jee-problems-deck-01"
lessonId: "jee-mathematics-trigonometric-ratios-identities-miscellaneous-jee-problems"
title: "Miscellaneous JEE Problems - Part 1: AM-GM & Exponentials"
subject: "Mathematics"
chapter: "Trigonometric Ratios & Identities"
description: "Mastering exponential trigonometric inequalities and sixth-power reductions using AM-GM and double-angle formulas."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [am-gm, inequalities, exponentials]
- **Source:** Miscellaneous JEE Problems, Section 1

**Front:**
What is the standard AM-GM inequality condition for two positive real numbers $a, b > 0$, and why is it particularly useful when trigonometric terms appear in exponents?

**Hint:**
Think about the relationship between arithmetic and geometric means and how exponential bases like $2^u$ interact with products.

**Solution:**
**Answer:** For $a, b > 0$, $\frac{a+b}{2} \ge \sqrt{ab}$ with equality iff $a = b$. Exponential bases such as $2^{\sin x}$ and $2^{\cos x}$ are strictly positive for all real $x$, allowing AM-GM to convert sums of exponentials into products that combine trigonometric angles in the exponent ($\sin x + \cos x$).

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [boundedness, linear-combination, sine-cosine]
- **Source:** Miscellaneous JEE Problems, Section 1

**Front:**
State the fundamental boundedness interval for any linear combination $a\sin x + b\cos x$ where $a$ and $b$ are real numbers.

**Hint:**
Recall the harmonic auxiliary angle form $R\sin(x + \alpha)$. What is the range of $\sin(\cdot)$?

**Solution:**
**Answer:** $-\sqrt{a^2 + b^2} \le a\sin x + b\cos x \le \sqrt{a^2 + b^2}$, where the expression can be rewritten as $\sqrt{a^2 + b^2}\sin(x + \alpha)$ with $\tan\alpha = \frac{b}{a}$.

---

## Card 3
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [am-gm, exponential-inequality, derivation]
- **Source:** Miscellaneous JEE Problems, Example 1

**Front:**
Outline the step-by-step proof that $2^{\sin x} + 2^{\cos x} \ge 2^{1 - \frac{1}{\sqrt{2}}}$ for all real $x$.

**Hint:**
Apply AM-GM to $2^{\sin x}$ and $2^{\cos x}$, then minimize the resulting exponent $\sin x + \cos x$.

**Solution:**
**Answer:** 
1. By AM-GM, $\frac{2^{\sin x} + 2^{\cos x}}{2} \ge \sqrt{2^{\sin x} \cdot 2^{\cos x}} = 2^{\frac{\sin x + \cos x}{2}}$.
2. Express $\sin x + \cos x = \sqrt{2}\sin\left(x + \frac{\pi}{4}\right)$, whose minimum value over $\mathbb{R}$ is $-\sqrt{2}$.
3. Since $2^t$ is increasing, $2^{\frac{\sin x + \cos x}{2}} \ge 2^{-\frac{1}{\sqrt{2}}}$, yielding $2^{\sin x} + 2^{\cos x} \ge 2 \cdot 2^{-\frac{1}{\sqrt{2}}} = 2^{1 - \frac{1}{\sqrt{2}}}$.

---

## Card 4
- **Type:** application
- **Difficulty:** medium
- **Tags:** [am-gm, practice, minimum-value]
- **Source:** Miscellaneous JEE Problems, Quick Check 1

**Front:**
Find the minimum value of $3^{\sin x} + 3^{\cos x}$ for $x \in \mathbb{R}$.

**Hint:**
Follow the exact same AM-GM workflow as the base-2 exponential inequality.

**Solution:**
**Answer:** $2 \cdot 3^{-\frac{1}{\sqrt{2}}}$ (or $3^{1 - \frac{1}{\sqrt{2}}}$).
1. Apply AM-GM: $\frac{3^{\sin x} + 3^{\cos x}}{2} \ge 3^{\frac{\sin x + \cos x}{2}}$.
2. The minimum of $\sin x + \cos x$ is $-\sqrt{2}$.
3. Therefore, the minimum sum is $2 \cdot 3^{-\frac{1}{\sqrt{2}}}$.

---

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [algebraic-identity, sixth-powers, sum-of-cubes]
- **Source:** Miscellaneous JEE Problems, Section 1

**Front:**
Express $\sin^6 x + \cos^6 x$ in terms of $\sin 2x$ using the sum-of-cubes factorization.

**Hint:**
Treat $a = \sin^2 x$ and $b = \cos^2 x$ in $a^3 + b^3 = (a+b)(a^2 - ab + b^2)$.

**Solution:**
**Answer:** $\sin^6 x + \cos^6 x = 1 - \frac{3}{4}\sin^2 2x$.
1. Note $\sin^2 x + \cos^2 x = 1$.
2. $\sin^4 x - \sin^2 x \cos^2 x + \cos^4 x = (\sin^2 x + \cos^2 x)^2 - 3\sin^2 x \cos^2 x = 1 - 3\left(\frac{\sin 2x}{2}\right)^2 = 1 - \frac{3}{4}\sin^2 2x$.

---

## Card 6
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [maximum-value, reciprocal-expression, derivation]
- **Source:** Miscellaneous JEE Problems, Example 2

**Front:**
Derive the maximum value of $y = \frac{1}{\sin^6 x + \cos^6 x}$ for real $x$.

**Hint:**
Substitute the simplified denominator from Card 5 and find the extreme value of $0 \le \sin^2 2x \le 1$.

**Solution:**
**Answer:** $4$.
1. Substitute $\sin^6 x + \cos^6 x = 1 - \frac{3}{4}\sin^2 2x = \frac{4 - 3\sin^2 2x}{4}$.
2. Thus $y = \frac{4}{4 - 3\sin^2 2x}$.
3. Since $0 \le \sin^2 2x \le 1$, the denominator is minimized at $\sin^2 2x = 1$, giving $y_{\max} = \frac{4}{4-3} = 4$.

---

## Card 7
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [sixth-power, fourth-power, range-comparison]
- **Source:** Miscellaneous JEE Problems, Example 10 & Quick Check 2

**Front:**
Compare the ranges of $f_1(x) = \sin^4 x + \cos^4 x$ and $f_2(x) = \sin^6 x + \cos^6 x$.

**Hint:**
Recall $f_1(x) = 1 - \frac{1}{2}\sin^2 2x$ and $f_2(x) = 1 - \frac{3}{4}\sin^2 2x$, noting $0 \le \sin^2 2x \le 1$.

**Solution:**
**Answer:** Range of $f_1$ is $\left[\frac{1}{2}, 1\right]$ and range of $f_2$ is $\left[\frac{1}{4}, 1\right]$.
1. For $f_1$: $1 - \frac{1}{2}\sin^2 2x \in [1 - \frac{1}{2}, 1] = [\frac{1}{2}, 1]$.
2. For $f_2$: $1 - \frac{3}{4}\sin^2 2x \in [1 - \frac{3}{4}, 1] = [\frac{1}{4}, 1]$.

---

## Card 8
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [am-gm, domain-trap, equality-condition]
- **Source:** Miscellaneous JEE Problems, Common Mistakes

**Front:**
Why can't we conclude that $2^{\sin x} + 2^{\cos x} \ge 2$ simply by substituting $\sin x + \cos x \ge -1$, and what is the exact equality condition?

**Hint:**
Check if $\sin x = \cos x$ and $\sin x + \cos x = -\sqrt{2}$ can happen simultaneously.

**Solution:**
**Answer:** AM-GM equality requires $2^{\sin x} = 2^{\cos x} \implies \sin x = \cos x$, which occurs at $x = \frac{\pi}{4}, \frac{5\pi}{4}, \dots$. At $x = \frac{5\pi}{4}$, $\sin x + \cos x = -\sqrt{2}$ (not $-1$), so the true minimum is $2^{1 - \frac{1}{\sqrt{2}}}$, not $2^{1 - 1/2} = \sqrt{2}$.

---

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [exponentials, minimization, am-gm]
- **Source:** Miscellaneous JEE Problems, Section 1

**Front:**
Find the minimum value of $a^{\sin x} + a^{\cos x}$ for $a > 1$ and $x \in \mathbb{R}$.

**Hint:**
Apply AM-GM and use the monotonicity of $f(t) = a^t$.

**Solution:**
**Answer:** $2a^{-\frac{1}{\sqrt{2}}}$.
1. AM-GM gives $\frac{a^{\sin x} + a^{\cos x}}{2} \ge a^{\frac{\sin x + \cos x}{2}}$.
2. Minimizing the exponent gives $-\frac{1}{\sqrt{2}}$.
3. Multiplying by $2$ yields the minimum $2a^{-\frac{1}{\sqrt{2}}}$.

---

## Card 10
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [unit-circle, quadrants, allied-angles]
- **Source:** Miscellaneous JEE Problems, Section 3

**Front:**
Explain how unit circle coordinates across the four quadrants determine the sign of $\sin(180^\circ + \theta)$ and $\cos(360^\circ - \theta)$.

**Hint:**
Think of ASTC (All Silver Tea Cups) and the $x$-coordinate ($\cos$) vs $y$-coordinate ($\sin$).

**Solution:**
**Answer:** 
1. In quadrant III ($180^\circ + \theta$), both $x$ and $y$ are negative, so $\sin(180^\circ + \theta) = -\sin\theta$ and $\cos(180^\circ + \theta) = -\cos\theta$.
2. In quadrant IV ($360^\circ - \theta$), $x$ is positive and $y$ is negative, so $\cos(360^\circ - \theta) = +\cos\theta$ and $\sin(360^\circ - \theta) = -\sin\theta$.

---

## Card 11
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-mcq, am-gm, exponentials]
- **Source:** Miscellaneous JEE Problems, Quiz Q1 (Adapted)

**Front:**
If $E = 5^{\sin x} + 5^{\cos x}$ for $x \in \mathbb{R}$, which of the following represents its strict lower bound?
(A) $5^{1 - \frac{1}{\sqrt{2}}}$
(B) $2 \cdot 5^{-\frac{1}{\sqrt{2}}}$
(C) $2$
(D) $5^{\sqrt{2}}$

**Hint:**
Apply AM-GM and evaluate the minimum of $\sin x + \cos x$.

**Solution:**
**Answer:** B ($2 \cdot 5^{-\frac{1}{\sqrt{2}}}$).
1. AM-GM gives $5^{\sin x} + 5^{\cos x} \ge 2 \cdot 5^{\frac{\sin x + \cos x}{2}}$.
2. Min exponent is $-\frac{\sqrt{2}}{2} = -\frac{1}{\sqrt{2}}$, so the bound is $2 \cdot 5^{-\frac{1}{\sqrt{2}}}$.

---

## Card 12
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [convexity, second-derivative, secant]
- **Source:** Miscellaneous JEE Problems, Section 5

**Front:**
What mathematical condition defines a strictly convex function $f(x)$ on an interval, and why is $f(x) = \sec x$ strictly convex on $\left(0, \frac{\pi}{2}\right)$?

**Hint:**
Check the sign of $f''(x)$.

**Solution:**
**Answer:** A function is strictly convex if $f''(x) > 0$ on the interval, meaning its tangent lines lie entirely below the graph. For $f(x) = \sec x$, $f''(x) = \sec x(\tan^2 x + \sec^2 x) > 0$ for all $x \in \left(0, \frac{\pi}{2}\right)$.

---

## Card 13
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [jensens-inequality, convexity, secant]
- **Source:** Miscellaneous JEE Problems, Section 5

**Front:**
State the Jensen's inequality midpoint property for the strictly convex function $f(x) = \sec x$ on $\left(0, \frac{\pi}{2}\right)$.

**Hint:**
Average the function values vs evaluating the function at the average angle.

**Solution:**
**Answer:** $\frac{\sec x_1 + \sec x_2}{2} \ge \sec\left(\frac{x_1 + x_2}{2}\right)$ for any $x_1, x_2 \in \left(0, \frac{\pi}{2}\right)$, with equality iff $x_1 = x_2$.

---

## Card 14
- **Type:** application
- **Difficulty:** hard
- **Tags:** [convexity, minimization, secant]
- **Source:** Miscellaneous JEE Problems, Example 13(c)

**Front:**
Using secant convexity, find the minimum value of $\sec 2A + \sec 2B$ given that $A + B$ is constant and $A, B \in \left(0, \frac{\pi}{4}\right)$.

**Hint:**
Note that $2A, 2B \in \left(0, \frac{\pi}{2}\right)$ and apply $\frac{\sec 2A + \sec 2B}{2} \ge \sec(A+B)$.

**Solution:**
**Answer:** $2\sec(A + B)$.
1. By secant convexity, $\frac{\sec 2A + \sec 2B}{2} \ge \sec\left(\frac{2A + 2B}{2}\right) = \sec(A+B)$.
2. Multiplying by $2$ gives $\sec 2A + \sec 2B \ge 2\sec(A + B)$.

---

## Card 15
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [symmetric-combinations, identities]
- **Source:** Miscellaneous JEE Problems, Section 2

**Front:**
Write down the fundamental algebraic bridge connecting $(\sin x + \cos x)^2$, $(\sin x - \cos x)^2$, and $\sin 2x$.

**Hint:**
Expand $(A \pm B)^2$ where $A = \sin x$ and $B = \cos x$.

**Solution:**
**Answer:** $(\sin x \pm \cos x)^2 = \sin^2 x + \cos^2 x \pm 2\sin x \cos x = 1 \pm \sin 2x$.

---

## Card 16
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [triple-angle, linearization, cubic-powers]
- **Source:** Miscellaneous JEE Problems, Section 2

**Front:**
State the cubic linearization formulas for $4\sin^3 x$ and $4\cos^3 x$ in terms of single and triple angles.

**Hint:**
Use $\sin 3x = 3\sin x - 4\sin^3 x$ and $\cos 3x = 4\cos^3 x - 3\cos x$.

**Solution:**
**Answer:** 
1. $4\sin^3 x = 3\sin x - \sin 3x$
2. $4\cos^3 x = 3\cos x + \cos 3x$

---

## Card 17
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [cubic-triple-angle, derivation, reduction]
- **Source:** Miscellaneous JEE Problems, Example 4

**Front:**
Outline the key steps to evaluate $\sin^3 x \cos 3x + \cos^3 x \sin 3x = \frac{3}{8}$ to find $8\sin 4x$.

**Hint:**
Multiply the equation by $4$ and substitute $4\sin^3 x$ and $4\cos^3 x$.

**Solution:**
**Answer:** 
1. Multiply by $4$: $(4\sin^3 x)\cos 3x + (4\cos^3 x)\sin 3x = \frac{3}{2}$.
2. Substitute linearization formulas: $(3\sin x - \sin 3x)\cos 3x + (3\cos x + \cos 3x)\sin 3x = \frac{3}{2}$.
3. Expand and cancel $-\sin 3x \cos 3x + \cos 3x \sin 3x$ to get $3(\sin x \cos 3x + \cos x \sin 3x) = 3\sin 4x = \frac{3}{2} \implies \sin 4x = \frac{1}{2} \implies 8\sin 4x = 4$.

---

## Card 18
- **Type:** application
- **Difficulty:** medium
- **Tags:** [logarithmic-system, simultaneous-equations]
- **Source:** Miscellaneous JEE Problems, Example 3

**Front:**
If $\log_{10} \sin x + \log_{10} \cos x = -1$, what is the numerical value of $\sin 2x$?

**Hint:**
Combine logarithms into $\log_{10}(\sin x \cos x) = \log_{10}\left(\frac{\sin 2x}{2}\right) = -1$.

**Solution:**
**Answer:** $\frac{2}{5}$ (or $0.4$).
1. $\log_{10}(\sin x \cos x) = -1 \implies \sin x \cos x = 10^{-1} = \frac{1}{10}$.
2. Since $\sin 2x = 2\sin x \cos x$, we have $\sin 2x = 2 \times \frac{1}{10} = \frac{1}{5}$.

---

## Card 19
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [logarithms, domain-check, extraneous-roots]
- **Source:** Miscellaneous JEE Problems, Common Mistakes

**Front:**
In solving logarithmic trigonometric systems like $\log_{10} \sin x + \log_{10} \cos x = -1$, what essential domain check must be performed on $x$?

**Hint:**
What are the domain requirements for the argument of $\log_{10}$?

**Solution:**
**Answer:** Both arguments must be strictly positive: $\sin x > 0$ and $\cos x > 0$. This restricts valid solutions to Quadrant I ($0 < x < \frac{\pi}{2}$ plus periodic shifts), ensuring that $\sin x + \cos x > 0$ and preventing invalid negative or zero logarithmic arguments.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-mcq, logarithmic-trigonometry]
- **Source:** Miscellaneous JEE Problems, Quiz Q3 (Adapted)

**Front:**
If $\log_{10}\sin x + \log_{10}\cos x = -1$ and $\log_{10}(\sin x + \cos x) = \frac{\log_{10} n - 1}{2}$, what is the value of $n$?
(A) $4$
(B) $6$
(C) $12$
(D) $24$

**Hint:**
Square the second log equation to get $(\sin x + \cos x)^2 = 1 + \sin 2x = \frac{n}{10}$.

**Solution:**
**Answer:** C ($12$).
1. $\sin 2x = \frac{1}{5}$ from the first equation.
2. Second equation gives $1 + \sin 2x = \frac{n}{10} \implies 1 + \frac{1}{5} = \frac{n}{10} \implies \frac{6}{5} = \frac{n}{10} \implies n = 12$.
