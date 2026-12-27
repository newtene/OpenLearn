---
deckId: "jee-mathematics-trigonometric-ratios-identities-maxima-minima-trigonometry-deck-02"
lessonId: "jee-mathematics-trigonometric-ratios-identities-maxima-minima-trigonometry"
title: "Maximum and Minimum Values of Trigonometric Expressions - Deck 2"
subject: "Mathematics"
chapter: "Trigonometric Ratios & Identities"
description: "Type-II linear combinations $a\sin x + b\cos x$, auxiliary angle method, proofs, and rational function bounds."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [linear-combination, auxiliary-angle, type-ii]
- **Source:** lesson-type-ii

**Front:**
Why can we not simply evaluate the maximum of $a\sin x + b\cos x$ by taking the maximum of $\sin x$ ($+1$) and $\cos x$ ($+1$) simultaneously?

**Hint:**
Check whether $\sin x = 1$ and $\cos x = 1$ can ever occur at the same angle $x$.

**Solution:**
**Answer:** They cannot occur simultaneously because $\sin^2 x + \cos^2 x = 1$. If $\sin x = 1$, then $\cos x = 0$, and vice versa. Thus, individual maxima do not coincide, necessitating the auxiliary angle method.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [linear-combination, bounds, type-ii]
- **Source:** lesson-type-ii

**Front:**
State the fundamental theorem for the range and extreme values of the linear combination $a\sin x + b\cos x$.

**Hint:**
Involves the square root of the sum of squares of coefficients $a$ and $b$.

**Solution:**
**Answer:** For any real constants $a$ and $b$ (not both zero), $-\sqrt{a^2 + b^2} \le a\sin x + b\cos x \le \sqrt{a^2 + b^2}$. The maximum is $\sqrt{a^2 + b^2}$ and the minimum is $-\sqrt{a^2 + b^2}$.

---

## Card 3
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [auxiliary-angle, proof, linear-combination]
- **Source:** lesson-type-ii

**Front:**
Outline the auxiliary angle proof for bounding $y = a\sin x + b\cos x$.

**Hint:**
Factor out $\sqrt{a^2 + b^2}$ and introduce an angle $\phi$ whose sine and cosine match the scaled coefficients.

**Solution:**
**Answer:** 
1. Factor out $\sqrt{a^2 + b^2}$ to write $y = \sqrt{a^2 + b^2}\left(\frac{a}{\sqrt{a^2 + b^2}}\sin x + \frac{b}{\sqrt{a^2 + b^2}}\cos x\right)$.
2. Define $\sin\phi = \frac{a}{\sqrt{a^2 + b^2}}$ and $\cos\phi = \frac{b}{\sqrt{a^2 + b^2}}$.
3. Using the cosine subtraction formula, $y = \sqrt{a^2 + b^2}\cos(x - \phi)$. Since $\cos(\cdot) \in [-1, 1]$, the range is $[-\sqrt{a^2 + b^2}, \sqrt{a^2 + b^2}]$.

---

## Card 4
- **Type:** application
- **Difficulty:** easy
- **Tags:** [linear-combination, shifting-constant, range]
- **Source:** Example 5

**Front:**
Find the range of $y = 3\sin x + 4\cos x + 5$.

**Hint:**
Calculate $\sqrt{3^2 + 4^2}$ first, then add $5$ to the entire inequality.

**Solution:**
**Answer:** 
1. For $3\sin x + 4\cos x$, $\sqrt{3^2 + 4^2} = 5$, so $-5 \le 3\sin x + 4\cos x \le 5$.
2. Adding $5$ to all parts gives $-5 + 5 \le y \le 5 + 5$, resulting in the range $[0, 10]$.

---

## Card 5
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [homogeneous, double-angle, reduction]
- **Source:** Example 6

**Front:**
How do you convert $3\sin^2 x + 6\cos^2 x - 4\sin x \cos x + 5$ into a Type-II linear expression in $2x$?

**Hint:**
Use $\cos^2 x = \frac{1 + \cos 2x}{2}$ and $2\sin x \cos x = \sin 2x$, splitting $6\cos^2 x$ into $3 + 3\cos^2 x$.

**Solution:**
**Answer:** 
1. Rewrite $6\cos^2 x$ as $3(\sin^2 x + \cos^2 x) + 3\cos^2 x$.
2. Use $\sin^2 x + \cos^2 x = 1$, $\cos^2 x = \frac{1 + \cos 2x}{2}$, and $2\sin x \cos x = \sin 2x$.
3. This yields $\frac{3}{2}\cos 2x - 2\sin 2x + \frac{19}{2}$, which is a standard linear form in angle $2x$.

---

## Card 6
- **Type:** application
- **Difficulty:** medium
- **Tags:** [homogeneous, extreme-values, quadratic]
- **Source:** Example 6

**Front:**
Find the maximum and minimum values of $E = 3\sin^2 x + 6\cos^2 x - 4\sin x \cos x + 5$.

**Hint:**
Use the reduced form $\frac{3}{2}\cos 2x - 2\sin 2x + \frac{19}{2}$ and compute its Type-II amplitude.

**Solution:**
**Answer:** 
1. The amplitude of $\frac{3}{2}\cos 2x - 2\sin 2x$ is $\sqrt{\left(\frac{3}{2}\right)^2 + (-2)^2} = \frac{5}{2}$.
2. Adding the constant $\frac{19}{2}$ gives $E_{\max} = \frac{19}{2} + \frac{5}{2} = 12$ and $E_{\min} = \frac{19}{2} - \frac{5}{2} = 7$.

---

## Card 7
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [shifted-arguments, compound-angle, expansion]
- **Source:** Example 7

**Front:**
How do you find the range of $y = 5\sin\left(x + \frac{\pi}{6}\right) + 3\cos x$ where arguments differ?

**Hint:**
Expand $\sin\left(x + \frac{\pi}{6}\right)$ using $\sin(A+B)$ to merge terms into a common argument $x$.

**Solution:**
**Answer:** 
1. Expand using compound angles: $5\left(\sin x \cos\frac{\pi}{6} + \cos x \sin\frac{\pi}{6}\right) + 3\cos x$.
2. Substitute $\cos\frac{\pi}{6} = \frac{\sqrt{3}}{2}$ and $\sin\frac{\pi}{6} = \frac{1}{2}$ to get $\frac{5\sqrt{3}}{2}\sin x + \frac{11}{2}\cos x$.
3. Compute $\sqrt{\left(\frac{5\sqrt{3}}{2}\right)^2 + \left(\frac{11}{2}\right)^2} = \sqrt{\frac{75+121}{4}} = 7$, giving range $[-7, 7]$.

---

## Card 8
- **Type:** application
- **Difficulty:** hard
- **Tags:** [rational-function, monotonicity, bounds]
- **Source:** Example 8

**Front:**
Find the maximum and minimum values of $y = \frac{17 + (5\sin x + 12\cos x)}{17 - (5\sin x + 12\cos x)}$.

**Hint:**
Let $t = 5\sin x + 12\cos x$, find its bounds, and rewrite $y$ as $-1 + \frac{34}{17-t}$ to check monotonicity.

**Solution:**
**Answer:** 
1. Here $t \in [-13, 13]$. Since $17 - t \ge 4 > 0$, $y$ is well-defined.
2. Rewrite $y = -1 + \frac{34}{17 - t}$. As $t$ increases from $-13$ to $13$, $17-t$ decreases, so $y$ increases monotonically.
3. At $t = 13$, $y_{\max} = \frac{30}{4} = \frac{15}{2}$; at $t = -13$, $y_{\min} = \frac{4}{30} = \frac{2}{15}$.

---

## Card 9
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [coefficients, amplitude, type-ii]
- **Source:** lesson-type-ii

**Front:**
What is the range of $y = \sin x - \sqrt{3}\cos x$?

**Hint:**
Identify $a = 1$ and $b = -\sqrt{3}$, then compute $\sqrt{a^2 + b^2}$.

**Solution:**
**Answer:** The range is $[-2, 2]$. Here $a = 1, b = -\sqrt{3}$, so $\sqrt{1^2 + (-\sqrt{3})^2} = \sqrt{1 + 3} = \sqrt{4} = 2$.

---

## Card 10
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [scaling, linear-combination, comparison]
- **Source:** lesson-type-ii

**Front:**
Compare the ranges of $y = 3\sin x + 4\cos x$ and $y = 6\sin x + 8\cos x$.

**Hint:**
Notice that the second expression is a scalar multiple of the first.

**Solution:**
**Answer:** The range of the first is $[-5, 5]$ (since $\sqrt{3^2+4^2} = 5$), while the range of the second is $[-10, 10]$ (since $\sqrt{6^2+8^2} = 10$). Doubling the coefficients doubles the amplitude.

---

## Card 11
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [differing-arguments, trap, auxiliary-angle]
- **Source:** Example 7

**Front:**
Why is it wrong to apply $\sqrt{a^2 + b^2}$ directly to $5\sin x + 3\cos\left(x + \frac{\pi}{3}\right)$ without expansion?

**Hint:**
The Type-II theorem requires both trigonometric terms to share the exact same argument $x$.

**Solution:**
**Answer:** The formula $\pm\sqrt{a^2 + b^2}$ applies strictly when both sine and cosine share the **same linear argument**. Differing arguments must first be expanded using compound-angle formulas and grouped into a single $\sin x$ and $\cos x$ before computing the resultant amplitude.

---

## Card 12
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [auxiliary-angle, geometry, right-triangle]
- **Source:** lesson-type-ii

**Front:**
In the auxiliary angle representation $\sqrt{a^2 + b^2}\cos(x - \phi)$, what does the angle $\phi$ represent geometrically?

**Hint:**
Think of a right-angled triangle with legs $a$ and $b$.

**Solution:**
**Answer:** $\phi$ is the acute (or directed) angle whose tangent or trigonometric ratios are formed by the coefficients $a$ and $b$, representing the phase shift of the combined wave relative to the standard cosine wave.

---

## Card 13
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [sine-cosine-sum, maximum, values]
- **Source:** lesson-type-ii

**Front:**
What is the maximum value of $y = \sin x + \cos x$?

**Hint:**
Here $a = 1$ and $b = 1$. Compute $\sqrt{1^2 + 1^2}$.

**Solution:**
**Answer:** The maximum value is $\sqrt{2}$ (and the minimum is $-\sqrt{2}$).

---

## Card 14
- **Type:** application
- **Difficulty:** medium
- **Tags:** [amplitude, range, evaluation]
- **Source:** lesson-type-ii

**Front:**
Find the range of $y = 12\sin x - 5\cos x + 10$.

**Hint:**
Compute $\sqrt{12^2 + (-5)^2}$ and then adjust by the constant $10$.

**Solution:**
**Answer:** 
1. $\sqrt{12^2 + (-5)^2} = \sqrt{144 + 25} = \sqrt{169} = 13$.
2. Thus $-13 \le 12\sin x - 5\cos x \le 13$.
3. Adding $10$ gives $-3 \le y \le 23$, so the range is $[-3, 23]$.

---

## Card 15
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [rational-function, bounds, max-min]
- **Source:** Example 8

**Front:**
In Example 8, why is $17 - t$ guaranteed to remain positive for all real $x$?

**Hint:**
Check the maximum possible value of $t = 5\sin x + 12\cos x$.

**Solution:**
**Answer:** The maximum value of $t = 5\sin x + 12\cos x$ is $\sqrt{5^2 + 12^2} = 13$. Therefore, $t \le 13$, which implies $17 - t \ge 17 - 13 = 4 > 0$. The denominator never vanishes, ensuring $y$ is continuous and bounded.

---

## Card 16
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [phase-shift, amplitude, comparison]
- **Source:** Example 7

**Front:**
Does adding a phase shift to $\sin x$ inside a linear combination with $\cos x$ change the final combined amplitude?

**Hint:**
Consider Example 7 where $5\sin\left(x + \frac{\pi}{6}\right) + 3\cos x$ was simplified.

**Solution:**
**Answer:** Expanding a phase-shifted sine into $\sin x$ and $\cos x$ components simply redistributes weights between sine and cosine. The final amplitude is still determined by the square root of the sum of squares of the combined final coefficients of $\sin x$ and $\cos x$.

---

## Card 17
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [coefficients, range, special-angles]
- **Source:** lesson-type-ii

**Front:**
What is the range of $y = \sqrt{3}\sin x + \cos x$?

**Hint:**
Here $a = \sqrt{3}$ and $b = 1$. Compute $\sqrt{(\sqrt{3})^2 + 1^2}$.

**Solution:**
**Answer:** The range is $[-2, 2]$. Since $\sqrt{(\sqrt{3})^2 + 1^2} = \sqrt{3 + 1} = \sqrt{4} = 2$, the expression oscillates between $-2$ and $2$.

---

## Card 18
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [sign-error, coefficients, trap]
- **Source:** lesson-type-ii

**Front:**
What common sign error do students make when computing $\sqrt{a^2 + b^2}$ for $a\sin x - b\cos x$?

**Hint:**
Remember that squaring any real number (positive or negative) yields a positive result.

**Solution:**
**Answer:** Students sometimes mistakenly write $\sqrt{a^2 - b^2}$ when the coefficient has a minus sign. Because $(-b)^2 = b^2$, the formula is always $\sqrt{a^2 + b^2}$ regardless of whether $a$ or $b$ is negative.

---

## Card 19
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [trigonometric-expression, linear-form, type-ii]
- **Source:** lesson-type-ii

**Front:**
What are the necessary structural conditions for an expression to be classified as Type-II ($a\sin x + b\cos x$)?

**Hint:**
Look at the trigonometric functions present and their angle arguments.

**Solution:**
**Answer:** The expression must be a linear sum of sine and cosine terms where both functions share the **exact same linear argument** $x$ (or $ax+b$), and the coefficients $a$ and $b$ are constants.

---

## Card 20
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [quiz, linear-combination, range]
- **Source:** quiz-max-2

**Front:**
[Quiz MCQ Adaptation] What is the range of the expression $y = 3\sin x + 4\cos x + 5$?
(A) $[-5, 5]$
(B) $[0, 10]$
(C) $[-2, 12]$
(D) $[2, 8]$

**Hint:**
Find the maximum and minimum of $3\sin x + 4\cos x$ first using $\sqrt{3^2 + 4^2}$, then add $5$.

**Solution:**
**Answer:** (B) $[0, 10]$ (Note: Option A in the original quiz JSON text was labelled $[2]$ due to a typo in option text, but the correct bounds are $0 \le y \le 10$). Let's verify: $-5 \le 3\sin x + 4\cos x \le 5$, adding $5$ gives $[0, 10]$.
