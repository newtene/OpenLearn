---
deckId: "jee-mathematics-inverse-trigonometric-functions-negative-reciprocal-and-complementary-properties-deck-01"
lessonId: "jee-mathematics-inverse-trigonometric-functions-negative-reciprocal-and-complementary-properties"
title: "Negative, Reciprocal, and Complementary Angle Properties - Deck 1"
subject: "Mathematics"
chapter: "Inverse Trigonometric Functions"
description: "Master negative argument symmetries, reciprocal argument branches, and complementary angle properties for inverse trigonometric functions."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [inverse-trigonometric-functions, principal-value, domains]
- **Source:** lesson-intro

**Front:** What are the principal-value ranges for $\sin^{-1} x$ and $\cos^{-1} x$, and why do negative arguments behave differently between them?
**Hint:** Think about which quadrants the output angles occupy for positive versus negative inputs.
**Solution:**
**Answer:**
1. $\sin^{-1} x$ has range $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ (4th and 1st quadrants), making it an odd function where $\sin^{-1}(-x) = -\sin^{-1} x$.
2. $\cos^{-1} x$ has range $[0, \pi]$ (2nd and 1st quadrants), so negative inputs yield obtuse angles in the 2nd quadrant, giving $\cos^{-1}(-x) = \pi - \cos^{-1} x$.

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [inverse-trigonometric-functions, domains, secant-cosecant]
- **Source:** lesson-intro

**Front:** State the domains and principal-value ranges of $\sec^{-1} x$ and $\operatorname{cosec}^{-1} x$.
**Hint:** Recall which values are excluded from their ranges due to division by zero in secant and cosecant.
**Solution:**
**Answer:**
1. $\sec^{-1} x$: Domain is $(-\infty, -1] \cup [1, \infty)$; Range is $[0, \pi] - \left\{\frac{\pi}{2}\right\}$.
2. $\operatorname{cosec}^{-1} x$: Domain is $(-\infty, -1] \cup [1, \infty)$; Range is $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right] - \{0\}$.

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [inverse-trigonometric-functions, odd-functions, tangent]
- **Source:** Property-3

**Front:** Why does $\tan^{-1}(-x) = -\tan^{-1} x$ for all $x \in \mathbb{R}$?
**Hint:** Relate the range of $\tan^{-1} x$ to the range of $\sin^{-1} x$.
**Solution:**
**Answer:**
1. The principal range of $\tan^{-1} x$ is $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$, which is symmetric about the origin.
2. Let $\theta = \tan^{-1}(-x)$, so $\tan \theta = -x \implies \tan(-\theta) = x \implies -\theta = \tan^{-1} x \implies \theta = -\tan^{-1} x$.

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [negative-arguments, sine, cosecant, tangent]
- **Source:** Property-3

**Front:** List the three inverse trigonometric functions belonging to the odd-function family under negative arguments, along with their identities.
**Hint:** These are the functions whose principal ranges lie in $[-\pi/2, \pi/2]$ (excluding zero where undefined).
**Solution:**
**Answer:**
1. Sine: $\sin^{-1}(-x) = -\sin^{-1} x$ for $|x| \le 1$.
2. Tangent: $\tan^{-1}(-x) = -\tan^{-1} x$ for $x \in \mathbb{R}$.
3. Cosecant: $\operatorname{cosec}^{-1}(-x) = -\operatorname{cosec}^{-1} x$ for $|x| \ge 1$.

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [negative-arguments, pi-complement, cosine, secant, cotangent]
- **Source:** Property-3

**Front:** List the three inverse trigonometric functions belonging to the $\pi$-complement family under negative arguments, along with their identities.
**Hint:** These functions output obtuse angles in $[0, \pi]$ when the argument is negative.
**Solution:**
**Answer:**
1. Cosine: $\cos^{-1}(-x) = \pi - \cos^{-1} x$ for $|x| \le 1$.
2. Cotangent: $\cot^{-1}(-x) = \pi - \cot^{-1} x$ for $x \in \mathbb{R}$.
3. Secant: $\sec^{-1}(-x) = \pi - \sec^{-1} x$ for $|x| \ge 1$.

## Card 6
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [proofs, negative-arguments, cosine]
- **Source:** Property-3-Proof

**Front:** Outline the step-by-step proof of $\cos^{-1}(-x) = \pi - \cos^{-1} x$ for $|x| \le 1$.
**Hint:** Let $\theta = \cos^{-1}(-x)$, express $\cos \theta = -x$, and use the co-function reduction formula $\cos(\pi - \theta) = -\cos \theta$.
**Solution:**
**Answer:**
1. Let $\theta = \cos^{-1}(-x)$, so $\theta \in [0, \pi]$ and $\cos \theta = -x$.
2. Thus $-\cos \theta = x$, which can be rewritten as $\cos(\pi - \theta) = x$.
3. Since $0 \le \theta \le \pi$, we have $0 \le \pi - \theta \le \pi$, placing $\pi - \theta$ in the principal range of $\cos^{-1}$.
4. Taking $\cos^{-1}$ on both sides yields $\pi - \theta = \cos^{-1} x \implies \theta = \pi - \cos^{-1} x$.

## Card 7
- **Type:** application
- **Difficulty:** easy
- **Tags:** [evaluation, negative-arguments, sine]
- **Source:** Example-1

**Front:** Evaluate $\sin^{-1}\left(-\frac{\sqrt{3}}{2}\right)$ using the negative argument property.
**Hint:** Apply $\sin^{-1}(-x) = -\sin^{-1} x$ first, then find the standard angle whose sine is $\frac{\sqrt{3}}{2}$.
**Solution:**
**Answer:**
1. Using Property 3, $\sin^{-1}\left(-\frac{\sqrt{3}}{2}\right) = -\sin^{-1}\left(\frac{\sqrt{3}}{2}\right)$.
2. Since $\sin\left(\frac{\pi}{3}\right) = \frac{\sqrt{3}}{2}$ and $\frac{\pi}{3} \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$, the result is $-\frac{\pi}{3}$.

## Card 8
- **Type:** application
- **Difficulty:** medium
- **Tags:** [evaluation, multi-term, negative-arguments]
- **Source:** Example-2

**Front:** Evaluate the exact value of $\tan^{-1}(1) + \cos^{-1}\left(-\frac{1}{2}\right) + \sin^{-1}\left(-\frac{1}{2}\right)$.
**Hint:** Convert each term individually using Property 3 before adding the fractions of $\pi$.
**Solution:**
**Answer:**
1. $\tan^{-1}(1) = \frac{\pi}{4}$.
2. $\cos^{-1}\left(-\frac{1}{2}\right) = \pi - \cos^{-1}\left(\frac{1}{2}\right) = \pi - \frac{\pi}{3} = \frac{2\pi}{3}$.
3. $\sin^{-1}\left(-\frac{1}{2}\right) = -\sin^{-1}\left(\frac{1}{2}\right) = -\frac{\pi}{6}$.
4. Sum: $\frac{\pi}{4} + \frac{2\pi}{3} - \frac{\pi}{6} = \frac{\pi}{4} + \frac{\pi}{2} = \frac{3\pi}{4}$.

## Card 9
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [reciprocal-identities, sine, cosecant, cosine, secant]
- **Source:** Property-4

**Front:** Compare the reciprocal argument identities for $(\sin^{-1}, \operatorname{cosec}^{-1})$ and $(\cos^{-1}, \sec^{-1})$ with $(\tan^{-1}, \cot^{-1})$. Do any require sign-dependent cases?
**Hint:** Check whether the principal ranges of the paired functions match across both positive and negative arguments.
**Solution:**
**Answer:**
1. $\sin^{-1}(1/x) = \operatorname{cosec}^{-1} x$ and $\cos^{-1}(1/x) = \sec^{-1} x$ hold uniformly for $|x| \ge 1$ without any case splits because their principal ranges match on both signs.
2. $\tan^{-1}(1/x)$ and $\cot^{-1}(1/x)$ require two cases ($x > 0$ vs $x < 0$) because their principal ranges differ in quadrant placement for negative inputs.

## Card 10
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [reciprocal-identities, tangent, cotangent, sign-dependent]
- **Source:** Property-4

**Front:** State the exact piecewise formula for $\tan^{-1}\left(\frac{1}{x}\right)$ in terms of $\cot^{-1} x$ for both $x > 0$ and $x < 0$.
**Hint:** Remember that for $x < 0$, $\tan^{-1}(1/x)$ is in the 4th quadrant while $\cot^{-1} x$ is in the 2nd quadrant.
**Solution:**
**Answer:**
For $x \ne 0$:
$$
\tan^{-1}\left(\frac{1}{x}\right) = \begin{cases} \cot^{-1} x, & x > 0 \\ -\pi + \cot^{-1} x, & x < 0 \end{cases}
$$

## Card 11
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [proofs, reciprocal-identities, tangent]
- **Source:** Property-4-Proof

**Front:** Outline why $\tan^{-1}\left(\frac{1}{x}\right) = -\pi + \cot^{-1} x$ when $x < 0$.
**Hint:** Let $\theta = \tan^{-1}(1/x) \in (-\pi/2, 0)$, write $\cot \theta = x$, and use $\cot(\pi + \theta) = \cot \theta$.
**Solution:**
**Answer:**
1. Let $\theta = \tan^{-1}\left(\frac{1}{x}\right)$. Since $x < 0$, $\theta \in \left(-\frac{\pi}{2}, 0\right)$.
2. Then $\tan \theta = \frac{1}{x} \implies \cot \theta = x \implies \cot(\pi + \theta) = x$.
3. Since $-\frac{\pi}{2} < \theta < 0$, adding $\pi$ gives $\frac{\pi}{2} < \pi + \theta < \pi$, which lies in $(0, \pi)$ (the range of $\cot^{-1}$).
4. Taking $\cot^{-1}$ gives $\pi + \theta = \cot^{-1} x \implies \theta = -\pi + \cot^{-1} x$.

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [evaluation, reciprocal-identities, cotangent]
- **Source:** Example-4

**Front:** Simplify $\tan^{-1}(-2) + \cot^{-1}\left(-\frac{1}{2}\right)$ using Property 4.
**Hint:** Apply the negative reciprocal identity for $\cot^{-1}(1/x)$ where $x = -2 < 0$.
**Solution:**
**Answer:**
1. Since $x = -2 < 0$, Property 4 gives $\cot^{-1}\left(-\frac{1}{2}\right) = \pi + \tan^{-1}(-2)$.
2. Substitute into the expression: $\tan^{-1}(-2) + \pi + \tan^{-1}(-2) = \pi + 2\tan^{-1}(-2)$.
3. Using Property 3 ($\tan^{-1}(-2) = -\tan^{-1}(2)$), the result is $\pi - 2\tan^{-1}(2)$.

## Card 13
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [complementary-angles, sine, cosine]
- **Source:** Property-5

**Front:** State the complementary angle property connecting $\sin^{-1} x$ and $\cos^{-1} x$, including its valid domain.
**Hint:** This is the inverse counterpart of $\sin(\pi/2 - \theta) = \cos \theta$.
**Solution:**
**Answer:**
1. Identity: $\sin^{-1} x + \cos^{-1} x = \frac{\pi}{2}$.
2. Valid domain: $x \in [-1, 1]$ (i.e., $|x| \le 1$).

## Card 14
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [complementary-angles, tangent, cotangent, secant, cosecant]
- **Source:** Property-5

**Front:** State the complementary angle identities for $(\tan^{-1} x, \cot^{-1} x)$ and $(\sec^{-1} x, \operatorname{cosec}^{-1} x)$ along with their domains.
**Hint:** One pair holds for all real numbers, while the other requires $|x| \ge 1$.
**Solution:**
**Answer:**
1. Tangent-Cotangent: $\tan^{-1} x + \cot^{-1} x = \frac{\pi}{2}$ for $x \in \mathbb{R}$.
2. Secant-Cosecant: $\sec^{-1} x + \operatorname{cosec}^{-1} x = \frac{\pi}{2}$ for $|x| \ge 1$.

## Card 15
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [proofs, complementary-angles, sine, cosine]
- **Source:** Property-5-Proof

**Front:** Outline the proof that $\sin^{-1} x + \cos^{-1} x = \frac{\pi}{2}$ for $|x| \le 1$.
**Hint:** Let $\theta = \sin^{-1} x \in [-\pi/2, \pi/2]$, use $\cos(\pi/2 - \theta) = \sin \theta = x$, and check the range of $\pi/2 - \theta$.
**Solution:**
**Answer:**
1. Let $\theta = \sin^{-1} x$, so $\theta \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ and $\sin \theta = x$.
2. Using $\cos\left(\frac{\pi}{2} - \theta\right) = \sin \theta$, we get $\cos\left(\frac{\pi}{2} - \theta\right) = x$.
3. Since $-\frac{\pi}{2} \le \theta \le \frac{\pi}{2}$, we have $0 \le \frac{\pi}{2} - \theta \le \pi$, which is the principal range of $\cos^{-1}$.
4. Taking $\cos^{-1}$ gives $\frac{\pi}{2} - \theta = \cos^{-1} x \implies \sin^{-1} x + \cos^{-1} x = \frac{\pi}{2}$.

## Card 16
- **Type:** application
- **Difficulty:** medium
- **Tags:** [right-triangle, conversion, trigonometric-ratios]
- **Source:** Right-Triangle-Conversion

**Front:** If $\cos^{-1}\left(\frac{3}{5}\right) = \theta$, evaluate $\sin \theta$ and $\tan \theta$ using a right triangle.
**Hint:** Construct a right triangle with adjacent side 3 and hypotenuse 5. Find the opposite side using Pythagoras theorem.
**Solution:**
**Answer:**
1. $\cos \theta = \frac{\text{Adjacent}}{\text{Hypotenuse}} = \frac{3}{5}$.
2. Opposite side = $\sqrt{5^2 - 3^2} = 4$.
3. Therefore, $\sin \theta = \frac{\text{Opposite}}{\text{Hypotenuse}} = \frac{4}{5}$ and $\tan \theta = \frac{\text{Opposite}}{\text{Adjacent}} = \frac{4}{3}$.

## Card 17
- **Type:** application
- **Difficulty:** hard
- **Tags:** [domain, range, function-analysis]
- **Source:** Example-7

**Front:** Find the domain and range of the function $f(x) = \sin^{-1} x + \cos^{-1} x + \tan^{-1} x$.
**Hint:** Intersect the individual domains first, then use Property 5 to simplify the expression before finding the range.
**Solution:**
**Answer:**
1. Domain: $\sin^{-1} x$ and $\cos^{-1} x$ require $x \in [-1, 1]$. Thus the domain is $D_f = [-1, 1]$.
2. Simplification: By Property 5, $\sin^{-1} x + \cos^{-1} x = \frac{\pi}{2}$ on $[-1, 1]$, so $f(x) = \frac{\pi}{2} + \tan^{-1} x$.
3. Range: As $x$ ranges over $[-1, 1]$, $\tan^{-1} x \in \left[-\frac{\pi}{4}, \frac{\pi}{4}\right]$. Adding $\frac{\pi}{2}$ yields $R_f = \left[\frac{\pi}{4}, \frac{3\pi}{4}\right]$.

## Card 18
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, negative-arguments, cosine]
- **Source:** Common-Mistakes-1

**Front:** Identify the error and correct it: "Since sine is odd, $\cos^{-1}\left(-\frac{1}{2}\right) = -\cos^{-1}\left(\frac{1}{2}\right) = -\frac{\pi}{3}$."
**Hint:** Remember which quadrants $\cos^{-1}$ maps negative inputs into.
**Solution:**
**Answer:**
1. Error: Treating $\cos^{-1}$ as an odd function like $\sin^{-1}$.
2. Correction: $\cos^{-1}$ belongs to the $\pi$-complement family, so negative inputs lie in the 2nd quadrant $(\pi/2, \pi]$.
3. Correct evaluation: $\cos^{-1}\left(-\frac{1}{2}\right) = \pi - \cos^{-1}\left(\frac{1}{2}\right) = \pi - \frac{\pi}{3} = \frac{2\pi}{3}$.

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [visualizations, symmetry, graphs]
- **Source:** Property-3-Figure

**Front:** Describe the graphical symmetry difference between $y = \sin^{-1} x$ and $y = \cos^{-1} x$ on $[-1, 1]$.
**Hint:** Think about point symmetry about the origin versus line or point symmetry about $(0, \pi/2)$.
**Solution:**
**Answer:**
1. $y = \sin^{-1} x$ exhibits point symmetry (odd symmetry) about the origin $(0,0)$, reflecting across the origin as $\sin^{-1}(-x) = -\sin^{-1} x$.
2. $y = \cos^{-1} x$ exhibits rotational/point symmetry about the point $\left(0, \frac{\pi}{2}\right)$, reflecting as $\cos^{-1}(-x) = \pi - \cos^{-1} x$.

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [jee-advanced, equations, complementary-identities]
- **Source:** Example-11-Variant

**Front:** If $bx + \sin^{-1}\{1 - (x-3)^2\} + \cos^{-1}\{1 - (x-3)^2\} = 0$ has a real solution, determine the value of $b$.
**Hint:** Analyze the domain boundaries of inverse sine and cosine for the expression $1 - (x-3)^2$.
**Solution:**
**Answer:**
1. For $\sin^{-1}$ and $\cos^{-1}$ to be defined, $-1 \le 1 - (x-3)^2 \le 1 \implies 0 \le (x-3)^2 \le 2$.
2. For the lower bound condition $-1 \le 1 - (x-3)^2 \implies (x-3)^2 \le 2$, combined with real equation constraints, test critical points. More directly, if the sum equals $\pi/2$ by Property 5, then $bx + \pi/2 = 0$.
3. For $x = 3$, argument is $1 \in [-1,1]$, giving $\sin^{-1}(1) + \cos^{-1}(1) = \frac{\pi}{2}$.
4. Substituting $x = 3$: $3b + \frac{\pi}{2} = 0 \implies b = -\frac{\pi}{6}$.
