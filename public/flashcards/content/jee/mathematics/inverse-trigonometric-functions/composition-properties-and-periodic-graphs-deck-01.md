---
deckId: "jee-mathematics-inverse-trigonometric-functions-composition-properties-and-periodic-graphs-deck-01"
lessonId: "jee-mathematics-inverse-trigonometric-functions-composition-properties-and-periodic-graphs"
title: "Composition Properties and Periodic Graphs Deck 1"
subject: "Mathematics"
chapter: "Inverse Trigonometric Functions"
description: "Covers Property 1 identities T(T^-1(x)), domains, aperiodicity, mixed compositions using right-triangle relations, and foundational principles."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [inverse-trigonometry, composition, property-1]
- **Source:** lesson-notes-introduction

**Front:** What is the primary condition under which a trigonometric function and its inverse cancel each other as $T(T^{-1}(x)) = x$?

**Hint:** Think about the domain where the inner inverse function is defined and produces a valid principal angle.

**Solution:**
**Answer:** The composition $T(T^{-1}(x)) = x$ holds if and only if $x$ belongs to the restricted domain (range of values) of the inner inverse trigonometric function $T^{-1}(x)$. Outside this domain, the expression is undefined.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [inverse-trigonometry, property-1, sine, cosine]
- **Source:** lesson-notes-property-1-table

**Front:** State the exact domains for which $\sin(\sin^{-1} x) = x$ and $\cos(\cos^{-1} x) = x$ hold true.

**Hint:** Both sine and cosine inverse functions share the exact same closed interval domain.

**Solution:**
**Answer:** Both identities hold strictly for $x \in [-1, 1]$. For any $x$ outside this interval, $\sin^{-1} x$ and $\cos^{-1} x$ are undefined, making the composition invalid.

---

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [inverse-trigonometry, property-1, tangent, cotangent]
- **Source:** lesson-notes-property-1-table

**Front:** State the domains for which $\tan(\tan^{-1} x) = x$ and $\cot(\cot^{-1} x) = x$ hold true.

**Hint:** Consider the range of real numbers that can be produced as slopes or cotangent ratios.

**Solution:**
**Answer:** Both identities hold for all real numbers $x \in \mathbb{R}$. Consequently, their graphs form the entire straight line $y = x$ without any gaps.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [inverse-trigonometry, property-1, secant, cosecant]
- **Source:** lesson-notes-property-1-table

**Front:** What is the domain restriction for $\sec(\sec^{-1} x) = x$ and $\operatorname{cosec}(\operatorname{cosec}^{-1} x) = x$?

**Hint:** Think about the magnitudes of secant and cosecant values for real angles.

**Solution:**
**Answer:** The identities hold for $|x| \ge 1$, which can be written in interval notation as $x \in (-\infty, -1] \cup [1, \infty)$. The open interval $(-1, 1)$ is excluded.

---

## Card 5
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [inverse-trigonometry, periodicity, property-1]
- **Source:** lesson-notes-property-1-intuition

**Front:** Are functions of the form $f(x) = T(T^{-1}(x))$ periodic or aperiodic? Justify briefly.

**Hint:** Look at the graph of $y = \sin(\sin^{-1} x)$ versus a repeating trigonometric wave.

**Solution:**
**Answer:** They are completely **aperiodic**. Because their domain is restricted to a finite interval or disjoint rays (e.g., $[-1, 1]$ or $|x| \ge 1$), the graph is merely a finite segment or two rays of the straight line $y = x$, which never repeats.

---

## Card 6
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [inverse-trigonometry, property-1, proof]
- **Source:** lesson-notes-step-by-step-derivation

**Front:** Outline the step-by-step derivation for Property 1, specifically showing why $\sin(\sin^{-1} x) = x$ for $x \in [-1, 1]$.

**Hint:** Let the inner inverse expression equal an angle $\theta$, apply the definition of inverse sine, and substitute back.

**Solution:**
**Answer:** 
1. Let $\theta = \sin^{-1} x$ for $x \in [-1, 1]$.
2. By definition of $\sin^{-1}$, $\theta \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ is the unique angle satisfying $\sin \theta = x$.
3. Substituting $\theta = \sin^{-1} x$ into $\sin \theta = x$ directly yields $\sin(\sin^{-1} x) = x$.

---

## Card 7
- **Type:** application
- **Difficulty:** medium
- **Tags:** [inverse-trigonometry, evaluation, mixed-composition]
- **Source:** lesson-notes-example-1

**Front:** Evaluate $\sin\left(\cos^{-1}\left(\frac{3}{5}\right)\right)$ step-by-step.

**Hint:** Set $\theta = \cos^{-1}\left(\frac{3}{5}\right)$, identify its quadrant, and use the Pythagorean identity $\sin \theta = \sqrt{1 - \cos^2 \theta}$.

**Solution:**
**Answer:** 
1. Let $\theta = \cos^{-1}\left(\frac{3}{5}\right) \in \left(0, \frac{\pi}{2}\right)$.
2. Thus $\cos \theta = \frac{3}{5}$ with $\sin \theta > 0$.
3. $\sin \theta = \sqrt{1 - \left(\frac{3}{5}\right)^2} = \sqrt{1 - \frac{9}{25}} = \frac{4}{5}$.
4. Value = $\frac{4}{5}$.

---

## Card 8
- **Type:** application
- **Difficulty:** medium
- **Tags:** [inverse-trigonometry, evaluation, mixed-composition]
- **Source:** lesson-notes-example-2

**Front:** Evaluate $\cos\left(\tan^{-1}\left(\frac{3}{4}\right)\right)$ step-by-step.

**Hint:** Let $\theta = \tan^{-1}\left(\frac{3}{4}\right)$ and use $\sec^2 \theta = 1 + \tan^2 \theta$.

**Solution:**
**Answer:** 
1. Let $\theta = \tan^{-1}\left(\frac{3}{4}\right) \in \left(0, \frac{\pi}{2}\right)$, so $\tan \theta = \frac{3}{4}$.
2. Using $\cos \theta = \frac{1}{\sqrt{1 + \tan^2 \theta}}$:
3. $\cos \theta = \frac{1}{\sqrt{1 + \frac{9}{16}}} = \frac{1}{\sqrt{25/16}} = \frac{4}{5}$.
4. Value = $\frac{4}{5}$.

---

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [inverse-trigonometry, evaluation, allied-angles]
- **Source:** lesson-notes-example-3

**Front:** Evaluate $\sin\left(\frac{\pi}{2} - \sin^{-1}\left(-\frac{1}{2}\right)\right)$ step-by-step.

**Hint:** First evaluate the inner inverse sine principal value, then apply standard trigonometric reduction.

**Solution:**
**Answer:** 
1. $\sin^{-1}\left(-\frac{1}{2}\right) = -\frac{\pi}{6}$ since $-\frac{\pi}{6} \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$.
2. Substitute into expression: $\sin\left(\frac{\pi}{2} - \left(-\frac{\pi}{6}\right)\right) = \sin\left(\frac{2\pi}{3}\right)$.
3. $\sin\left(\frac{2\pi}{3}\right) = \sin\left(\pi - \frac{\pi}{3}\right) = \sin\left(\frac{\pi}{3}\right) = \frac{\sqrt{3}}{2}$.

---

## Card 10
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [inverse-trigonometry, common-mistakes, domain-restriction]
- **Source:** lesson-notes-common-mistakes-4

**Front:** What is the common student error regarding the domain of $y = \sin(\sin^{-1} x)$ when sketching its graph?

**Hint:** Think about whether the line $y = x$ extends infinitely in both directions.

**Solution:**
**Answer:** Students often incorrectly sketch $y = \sin(\sin^{-1} x)$ as the infinite line $y = x$ for all $x \in \mathbb{R}$. The correct graph is only the finite segment of $y = x$ restricted strictly to $x \in [-1, 1]$.

---

## Card 11
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [inverse-trigonometry, mixed-composition, right-triangle]
- **Source:** lesson-notes-evaluating-mixed-expressions

**Front:** Explain the general strategy for evaluating mixed outer/inner compositions of the form $T_1(T_2^{-1}(x))$ when $T_1 \neq T_2$.

**Hint:** Treat the inner inverse function as an acute or principal angle $\theta$ and construct a reference right-angled triangle.

**Solution:**
**Answer:** 
1. Set $\theta = T_2^{-1}(x)$ and determine its principal quadrant based on the sign of $x$.
2. Write the ratio corresponding to $T_2(\theta) = x$ using a right-angled triangle or Pythagorean identity.
3. Compute the required outer trigonometric ratio $T_1(\theta)$ for that triangle and quadrant.

---

## Card 12
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [inverse-trigonometry, triangle-identity, secant-cosecant]
- **Source:** lesson-notes-evaluating-mixed-expressions

**Front:** Express $\sin(\sec^{-1} x)$ in terms of $x$ for $|x| \ge 1$.

**Hint:** Let $\theta = \sec^{-1} x$, so $\sec \theta = x$, which implies $\cos \theta = \frac{1}{x}$. Then find $\sin \theta$.

**Solution:**
**Answer:** 
1. Let $\theta = \sec^{-1} x$. Then $\cos \theta = \frac{1}{x}$.
2. $\sin \theta = \sqrt{1 - \cos^2 \theta} = \sqrt{1 - \frac{1}{x^2}} = \frac{\sqrt{x^2 - 1}}{|x|}$.
3. For $x \ge 1$, this is $\frac{\sqrt{x^2 - 1}}{x}$; for $x \le -1$, it accounts for the quadrant sign.

---

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [inverse-trigonometry, evaluation, tangent-arcsine]
- **Source:** lesson-notes-evaluating-mixed-expressions

**Front:** Evaluate $\tan\left(\sin^{-1}\left(\frac{3}{5}\right)\right)$.

**Hint:** Let $\theta = \sin^{-1}\left(\frac{3}{5}\right)$, so $\sin \theta = \frac{3}{5}$ and $\cos \theta = \frac{4}{5}$, then compute $\tan \theta = \frac{\sin \theta}{\cos \theta}$.

**Solution:**
**Answer:** 
1. Let $\theta = \sin^{-1}\left(\frac{3}{5}\right) \in \left(0, \frac{\pi}{2}\right)$, so $\sin \theta = \frac{3}{5}$.
2. $\cos \theta = \sqrt{1 - \left(\frac{3}{5}\right)^2} = \frac{4}{5}$.
3. $\tan \theta = \frac{\sin \theta}{\cos \theta} = \frac{3/5}{4/5} = \frac{3}{4}$.

---

## Card 14
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [inverse-trigonometry, half-angle, trigonometric-identities]
- **Source:** lesson-notes-evaluating-mixed-expressions

**Front:** Derive $\cos\left(2 \sin^{-1} x\right)$ in terms of $x$ for $x \in [-1, 1]$.

**Hint:** Use the double angle identity $\cos(2\theta) = 1 - 2\sin^2 \theta$ where $\theta = \sin^{-1} x$.

**Solution:**
**Answer:** 
1. Let $\theta = \sin^{-1} x$, so $\sin \theta = x$.
2. Using $\cos(2\theta) = 1 - 2\sin^2 \theta$:
3. $\cos(2\sin^{-1} x) = 1 - 2x^2$ for $x \in [-1, 1]$.

---

## Card 15
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [inverse-trigonometry, domain, range]
- **Source:** lesson-notes-prerequisites

**Front:** What is the principal value branch (range) of $\operatorname{cosec}^{-1} x$?

**Hint:** It closely mirrors the range of $\sin^{-1} x$, but excludes one specific undefined point.

**Solution:**
**Answer:** The principal range of $\operatorname{cosec}^{-1} x$ is $\left[-\frac{\pi}{2}, 0\right) \cup \left(0, \frac{\pi}{2}\right]$, where $0$ is excluded because cosecant is undefined at angle $0$.

---

## Card 16
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [inverse-trigonometry, domain, range]
- **Source:** lesson-notes-prerequisites

**Front:** What is the principal value branch (range) of $\sec^{-1} x$?

**Hint:** It mirrors the range of $\cos^{-1} x$, excluding the angle where cosine equals zero.

**Solution:**
**Answer:** The principal range of $\sec^{-1} x$ is $\left[0, \frac{\pi}{2}\right) \cup \left(\frac{\pi}{2}, \pi\right]$, where $\frac{\pi}{2}$ is excluded because secant is undefined at $\frac{\pi}{2}$.

---

## Card 17
- **Type:** application
- **Difficulty:** hard
- **Tags:** [inverse-trigonometry, expression-simplification, composite]
- **Source:** lesson-notes-evaluating-mixed-expressions

**Front:** Simplify $\cos\left(2 \tan^{-1} x\right)$ for any real $x$.

**Hint:** Use the double-angle identity in terms of tangent: $\cos(2\theta) = \frac{1 - \tan^2 \theta}{1 + \tan^2 \theta}$.

**Solution:**
**Answer:** 
1. Let $\theta = \tan^{-1} x$, so $\tan \theta = x$.
2. Substitute into $\cos(2\theta) = \frac{1 - \tan^2 \theta}{1 + \tan^2 \theta}$:
3. $\cos(2\tan^{-1} x) = \frac{1 - x^2}{1 + x^2}$ for all $x \in \mathbb{R}$.

---

## Card 18
- **Type:** application
- **Difficulty:** hard
- **Tags:** [inverse-trigonometry, expression-simplification, composite]
- **Source:** lesson-notes-evaluating-mixed-expressions

**Front:** Simplify $\sin\left(2 \tan^{-1} x\right)$ for any real $x$.

**Hint:** Use the sine double-angle formula in terms of tangent: $\sin(2\theta) = \frac{2\tan \theta}{1 + \tan^2 \theta}$.

**Solution:**
**Answer:** 
1. Let $\theta = \tan^{-1} x$, so $\tan \theta = x$.
2. Substitute into $\sin(2\theta) = \frac{2\tan \theta}{1 + \tan^2 \theta}$:
3. $\sin(2\tan^{-1} x) = \frac{2x}{1 + x^2}$ for all $x \in \mathbb{R}$.

---

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [inverse-trigonometry, reflection-symmetry, arccos]
- **Source:** lesson-notes-property-1-figure
- **Asset:** assets/arccos-cos-identity-svg.webp

**Front:** Referring to the reflection symmetry graph of $\cos x$ and $\arccos x$ (`assets/arccos-cos-identity-svg.webp`), across which line are their graphs symmetric?

**Hint:** The inverse of a function is obtained by reflecting its graph across the line $y = x$.

**Solution:**
**Answer:** Their graphs are symmetric across the identity line **$y = x$**, which is the fundamental geometric property of inverse functions on their restricted domains.

---

## Card 20
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [inverse-trigonometry, quiz, property-1]
- **Source:** lesson-notes-quiz-anchor-1

**Front:** [Quiz Anchor] If $x \in [-1, 1]$, what is the exact value of $\sin(\sin^{-1} x) + \cos(\cos^{-1} x)$?

**Hint:** Apply Property 1 directly to both terms.

**Solution:**
**Answer:** 
1. By Property 1, $\sin(\sin^{-1} x) = x$ for $x \in [-1, 1]$.
2. Similarly, $\cos(\cos^{-1} x) = x$ for $x \in [-1, 1]$.
3. Sum = $x + x = 2x$.
