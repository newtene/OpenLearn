---
deckId: "jee-mathematics-inverse-trigonometric-functions-multiple-and-submultiple-angle-identities-deck-01"
lessonId: "jee-mathematics-inverse-trigonometric-functions-multiple-and-submultiple-angle-identities"
title: "Multiple and Submultiple Angle Identities - Deck 1"
subject: "Mathematics"
chapter: "Inverse Trigonometric Functions"
description: "Master multiple and submultiple angle identities in inverse trigonometry, principal value branch splits, and JEE problem-solving strategies."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [itf, multiple-angles, principal-branches]
- **Source:** lesson-intro

**Front:** Why do multiple-angle identities in inverse trigonometric functions require piecewise branch splits unlike standard trigonometric identities?

**Hint:** Think about what happens to the range of an angle when it is multiplied by $2$ or $3$.

**Solution:**
**Answer:** When an angle $\theta$ in a principal range is multiplied by $2$ or $3$, the new angle ($2\theta$ or $3\theta$) can step outside the narrow principal corridor of the inverse function. Piecewise branch splits are necessary to add or subtract integer multiples of $\pi$ to bring the angle back into the valid principal value branch.

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [itf, double-angle, tan-inverse]
- **Source:** lesson-section-1

**Front:** What is the standard formula and condition for expressing $2\tan^{-1} x$ in terms of $\sin^{-1}$ when $-1 \le x \le 1$?

**Hint:** Recall the tangent half-angle identity for $\sin 2\theta$ and the principal range of $\sin^{-1}$.

**Solution:**
**Answer:** For $-1 \le x \le 1$, $2\tan^{-1} x = \sin^{-1}\left(\frac{2x}{1+x^2}\right)$. In this interval, the doubled angle $2\theta$ remains within $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$, so no constant offset is required.

## Card 3
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [itf, double-angle, tan-inverse, branch-split]
- **Source:** lesson-section-1

**Front:** What is the formula for $2\tan^{-1} x$ in terms of $\sin^{-1}$ when $x > 1$?

**Hint:** When $x > 1$, $\theta \in \left(\frac{\pi}{4}, \frac{\pi}{2}\right)$, so $2\theta \in \left(\frac{\pi}{2}, \pi\right)$.

**Solution:**
**Answer:** For $x > 1$, $2\tan^{-1} x = \pi - \sin^{-1}\left(\frac{2x}{1+x^2}\right)$. Because $2\theta$ lies in the second quadrant where the sine is positive, we use the reflection $\pi - 2\theta$ to return to the principal range $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$.

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [itf, double-angle, cos-inverse]
- **Source:** lesson-section-1

**Front:** State the piecewise formulas for $2\tan^{-1} x$ in terms of $\cos^{-1}\left(\frac{1-x^2}{1+x^2}\right)$ across different domains of $x$.

**Hint:** Consider whether $x \ge 0$ or $x < 0$ and the principal range $[0, \pi]$ of $\cos^{-1}$.

**Solution:**
**Answer:**
$$2\tan^{-1} x = \begin{cases} \cos^{-1}\left(\dfrac{1-x^2}{1+x^2}\right), & x \ge 0 \\ -\cos^{-1}\left(\dfrac{1-x^2}{1+x^2}\right), & x < 0 \end{cases}$$
For $x < 0$, $2\theta$ is negative, and since $\cos^{-1}$ outputs values in $[0, \pi]$, an explicit negative sign is needed.

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [itf, double-angle, tan-inverse]
- **Source:** lesson-section-1

**Front:** What is the formula for $2\tan^{-1} x$ in terms of $\tan^{-1}\left(\frac{2x}{1-x^2}\right)$ when $x > 1$?

**Hint:** When $x > 1$, $2\theta \in \left(\frac{\pi}{2}, \pi\right)$, which is outside $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$.

**Solution:**
**Answer:** For $x > 1$, $2\tan^{-1} x = \pi + \tan^{-1}\left(\frac{2x}{1-x^2}\right)$. We subtract $\pi$ from the tangent periodicity or add $\pi$ when shifting back into the principal range $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$.

## Card 6
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [itf, worked-example, double-angle]
- **Source:** lesson-example-1

**Front:** Evaluate $\tan\left(2\tan^{-1}\frac{1}{5} - \frac{\pi}{4}\right)$ step-by-step.

**Hint:** First convert $2\tan^{-1}\frac{1}{5}$ into a single $\tan^{-1}$ term, then apply the $\tan(A - B)$ expansion.

**Solution:**
**Answer:** 
1. Since $\left|\frac{1}{5}\right| < 1$, $2\tan^{-1}\frac{1}{5} = \tan^{-1}\left(\frac{2/5}{1 - 1/25}\right) = \tan^{-1}\frac{5}{12}$.
2. Let $\alpha = \tan^{-1}\frac{5}{12}$. We compute $\tan\left(\alpha - \frac{\pi}{4}\right) = \frac{\frac{5}{12} - 1}{1 + \frac{5}{12}} = -\frac{7}{17}$.

## Card 7
- **Type:** application
- **Difficulty:** medium
- **Tags:** [itf, equation-solving, tan-inverse]
- **Source:** lesson-example-2

**Front:** How do you prove that $2\tan^{-1}\frac{1}{3} + \tan^{-1}\frac{1}{7} = \frac{\pi}{4}$?

**Hint:** Express $2\tan^{-1}\frac{1}{3}$ as a single $\tan^{-1}$ term first, then use the sum formula for $\tan^{-1} a + \tan^{-1} b$.

**Solution:**
**Answer:**
1. Since $\left|\frac{1}{3}\right| < 1$, $2\tan^{-1}\frac{1}{3} = \tan^{-1}\left(\frac{2/3}{1 - 1/9}\right) = \tan^{-1}\frac{3}{4}$.
2. Add $\tan^{-1}\frac{1}{7}$: $\tan^{-1}\frac{3}{4} + \tan^{-1}\frac{1}{7} = \tan^{-1}\left(\frac{\frac{3}{4} + \frac{1}{7}}{1 - \frac{3}{28}}\right) = \tan^{-1}(1) = \frac{\pi}{4}$.

## Card 8
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [itf, comparative-analysis, double-angle]
- **Source:** lesson-section-1

**Front:** Compare the domain conditions under which $2\tan^{-1} x$ equals $\sin^{-1}\left(\frac{2x}{1+x^2}\right)$ versus $\tan^{-1}\left(\frac{2x}{1-x^2}\right)$.

**Hint:** Check the strictness of the inequalities at $x = \pm 1$ for both identities.

**Solution:**
**Answer:** 
- For the $\sin^{-1}$ form, the domain is closed: $-1 \le x \le 1$, because $\sin^{-1}$ is continuous and well-defined at $x = \pm 1$.
- For the $\tan^{-1}$ form, the domain is open: $-1 < x < 1$, because $\tan 2\theta$ and $\tan^{-1}\left(\frac{2x}{1-x^2}\right)$ are undefined at $x = \pm 1$ where the denominator $1-x^2$ vanishes.

## Card 9
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [itf, common-mistakes, branch-selection]
- **Source:** lesson-traps

**Front:** What is the common mistake when evaluating $2\tan^{-1}(2)$, and what is the correct value?

**Hint:** Do not blindly substitute into $\tan^{-1}\left(\frac{4}{1-4}\right) = \tan^{-1}\left(-\frac{4}{3}\right)$.

**Solution:**
**Answer:** 
- **Mistake:** Assuming $2\tan^{-1} x = \tan^{-1}\left(\frac{2x}{1-x^2}\right)$ holds for all $x$.
- **Correct Approach:** Since $x = 2 > 1$, use the branch $2\tan^{-1}(2) = \pi + \tan^{-1}\left(\frac{4}{1-4}\right) = \pi - \tan^{-1}\left(\frac{4}{3}\right)$, which correctly yields an angle greater than $\frac{\pi}{2}$.

## Card 10
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [itf, graphs, principal-branches]
- **Source:** lesson-intro

**Front:** What do the graphs of $\sin^{-1} x$, $\cos^{-1} x$, and $\tan^{-1} x$ illustrate regarding principal value branches?

**Hint:** Look at the restricted intervals along the vertical axis ($y$-axis).

**Solution:**
**Answer:** The graphs illustrate that inverse trigonometric functions are restricted to strict principal value ranges on the $y$-axis ($\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ for $\sin^{-1}$, $[0, \pi]$ for $\cos^{-1}$, and $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ for $\tan^{-1}$), which directly dictates where multiple-angle outputs must be mapped.

## Card 11
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [itf, double-angle, sin-inverse]
- **Source:** lesson-section-2

**Front:** What is the formula and domain condition for $2\sin^{-1} x$ when $-\frac{1}{\sqrt{2}} \le x \le \frac{1}{\sqrt{2}}$?

**Hint:** Consider the range of $2\theta$ where $\theta = \sin^{-1} x$.

**Solution:**
**Answer:** For $-\frac{1}{\sqrt{2}} \le x \le \frac{1}{\sqrt{2}}$, $2\sin^{-1} x = \sin^{-1}\left(2x\sqrt{1-x^2}\right)$. In this interval, $2\theta$ lies within $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$, so no boundary correction term is needed.

## Card 12
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [itf, double-angle, sin-inverse, branch-split]
- **Source:** lesson-section-2

**Front:** What is the formula for $2\sin^{-1} x$ when $\frac{1}{\sqrt{2}} < x \le 1$?

**Hint:** When $x > \frac{1}{\sqrt{2}}$, $2\theta \in \left(\frac{\pi}{2}, \pi\right]$, which exceeds the principal sine range.

**Solution:**
**Answer:** For $\frac{1}{\sqrt{2}} < x \le 1$, $2\sin^{-1} x = \pi - \sin^{-1}\left(2x\sqrt{1-x^2}\right)$. The reflection $\pi - 2\theta$ brings the angle back into the principal range $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$.

## Card 13
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [itf, double-angle, cos-inverse]
- **Source:** lesson-section-2

**Front:** State the piecewise formulas for $2\cos^{-1} x$ in terms of $\cos^{-1}(2x^2 - 1)$ for $0 \le x \le 1$ and $-1 \le x < 0$.

**Hint:** $\cos 2\theta = 2x^2 - 1$ with $\theta \in [0, \pi]$, so $2\theta \in [0, 2\pi]$.

**Solution:**
**Answer:**
$$2\cos^{-1} x = \begin{cases} \cos^{-1}(2x^2 - 1), & 0 \le x \le 1 \\ 2\pi - \cos^{-1}(2x^2 - 1), & -1 \le x < 0 \end{cases}$$
For negative $x$, $2\theta \in (\pi, 2\pi]$, so we use $2\pi - 2\theta$ to map into $[0, \pi]$.

## Card 14
- **Type:** application
- **Difficulty:** medium
- **Tags:** [itf, identity-simplification, complementary-angles]
- **Source:** lesson-example-5

**Front:** How do you evaluate $\cos(2\cos^{-1} x + \sin^{-1} x)$ when $x = \frac{1}{5}$ without computing $2\cos^{-1} x$ directly?

**Hint:** Split the angle sum into $\cos^{-1} x + (\cos^{-1} x + \sin^{-1} x)$ and use complementary properties.

**Solution:**
**Answer:**
1. Rewrite the expression as $\cos\left(\cos^{-1} x + (\cos^{-1} x + \sin^{-1} x)\right) = \cos\left(\cos^{-1} x + \frac{\pi}{2}\right)$.
2. Use $\cos\left(\frac{\pi}{2} + \theta\right) = -\sin\theta$ to get $-\sin\left(\cos^{-1}\frac{1}{5}\right) = -\sqrt{1 - \left(\frac{1}{5}\right)^2} = -\frac{2\sqrt{6}}{5}$.

## Card 15
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [itf, triple-angle, sin-inverse]
- **Source:** lesson-section-3

**Front:** What is the formula and middle branch domain for $3\sin^{-1} x$ in terms of $\sin^{-1}(3x - 4x^3)$?

**Hint:** Based on $\sin 3\theta = 3\sin\theta - 4\sin^3\theta$, find where $3\theta$ stays in $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$.

**Solution:**
**Answer:** For $-\frac{1}{2} \le x \le \frac{1}{2}$, $3\sin^{-1} x = \sin^{-1}(3x - 4x^3)$. In this domain, $\theta \in \left[-\frac{\pi}{6}, \frac{\pi}{6}\right]$, ensuring $3\theta \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$.

## Card 16
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [itf, triple-angle, tan-inverse, branch-split]
- **Source:** lesson-section-3

**Front:** What is the formula for $3\tan^{-1} x$ when $x > \frac{1}{\sqrt{3}}$?

**Hint:** When $x > \frac{1}{\sqrt{3}}$, $\theta \in \left(\frac{\pi}{6}, \frac{\pi}{2}\right)$, so $3\theta \in \left(\frac{\pi}{2}, \frac{3\pi}{2}\right)$.

**Solution:**
**Answer:** For $x > \frac{1}{\sqrt{3}}$, $3\tan^{-1} x = \pi + \tan^{-1}\left(\frac{3x - x^3}{1 - 3x^2}\right)$. We add $\pi$ because $3\theta$ falls into the second quadrant where $\tan 3\theta$ is negative or needs shifting back into $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$.

## Card 17
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [itf, submultiple-angles, half-angle]
- **Source:** lesson-section-4

**Front:** Why do half-angle identities like $\cos^{-1}\sqrt{\frac{1+x}{2}} = \frac{1}{2}\cos^{-1} x$ hold for all $x \in [-1, 1]$ without any piecewise branch splits?

**Hint:** Consider the range of $\frac{\theta}{2}$ when $\theta = \cos^{-1} x \in [0, \pi]$.

**Solution:**
**Answer:** When $\theta = \cos^{-1} x \in [0, \pi]$, the half-angle $\frac{\theta}{2}$ strictly lies in $\left[0, \frac{\pi}{2}\right]$. This first-quadrant interval is entirely contained within the principal value ranges of both $\sin^{-1}$ and $\cos^{-1}$, so no angle exceeds bounds and no piecewise adjustments are ever needed.

## Card 18
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [itf, repeated-substitution, tan-inverse]
- **Source:** lesson-example-4

**Front:** If $\tan^{-1} y = 4\tan^{-1} x$ for small $x$, express $y$ as a rational function of $x$ by applying the double-angle formula twice.

**Hint:** Apply $2\tan^{-1} x = \tan^{-1}\left(\frac{2x}{1-x^2}\right)$ successively twice.

**Solution:**
**Answer:**
1. First application: $2(2\tan^{-1} x) = 2\tan^{-1}\left(\frac{2x}{1-x^2}\right)$.
2. Second application: $\tan^{-1}\left(\frac{2\left(\frac{2x}{1-x^2}\right)}{1 - \left(\frac{2x}{1-x^2}\right)^2}\right) = \tan^{-1}\left(\frac{4x(1-x^2)}{x^4 - 6x^2 + 1}\right)$, giving $y = \frac{4x(1-x^2)}{x^4 - 6x^2 + 1}$.

## Card 19
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [itf, equation-solving, extraneous-roots]
- **Source:** lesson-example-3

**Front:** Why must candidate roots obtained by taking $\tan$ on both sides of an inverse trigonometric equation always be verified in the original equation?

**Hint:** Does taking $\tan$ preserve domain restrictions and principal value branch signs?

**Solution:**
**Answer:** Taking $\tan$ or $\sin$ on both sides is not a one-to-one operation across different quadrants. It can introduce extraneous roots or satisfy periodicity conditions without matching the exact principal value ranges, which is why substituting candidate roots back into the original inverse equation is mandatory.

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [itf, multiple-angles, conceptual-quiz]
- **Source:** lesson-quiz

**Front:** For $x \in [-1, 1]$, which of the following expressions is identically equal to $\frac{1}{2}\cos^{-1} x$?
(A) $\cos^{-1}\sqrt{\frac{1-x}{2}}$
(B) $\sin^{-1}\sqrt{\frac{1+x}{2}}$
(C) $\cos^{-1}\sqrt{\frac{1+x}{2}}$
(D) $2\cos^{-1}\sqrt{\frac{1+x}{2}}$

**Hint:** Recall the half-angle substitution $\theta = \cos^{-1} x \in [0, \pi]$ and check which trigonometric ratio yields $\frac{\theta}{2}$.

**Solution:**
**Answer:** **(C)** $\cos^{-1}\sqrt{\frac{1+x}{2}}$. 
Let $\theta = \cos^{-1} x \in [0, \pi]$, so $\frac{\theta}{2} \in \left[0, \frac{\pi}{2}\right]$. Then $\cos^{-1}\sqrt{\frac{1+\cos\theta}{2}} = \cos^{-1}\left(\cos\frac{\theta}{2}\right) = \frac{\theta}{2} = \frac{1}{2}\cos^{-1} x$.
