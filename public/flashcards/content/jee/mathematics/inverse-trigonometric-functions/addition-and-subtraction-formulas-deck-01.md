---
deckId: "jee-mathematics-inverse-trigonometric-functions-addition-and-subtraction-formulas-deck-01"
lessonId: "jee-mathematics-inverse-trigonometric-functions-addition-and-subtraction-formulas"
title: "Addition and Subtraction Formulas for Inverse Trigonometric Functions - Deck 1"
subject: "Mathematics"
chapter: "Inverse Trigonometric Functions"
description: "Covers fundamental tangent addition/subtraction formulas, principal value branch adjustments, and basic numerical applications."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [itf, addition-formulas, fundamentals]
- **Source:** lesson-notes-intro

**Front:**
What is the core purpose of addition and subtraction formulas in inverse trigonometric functions compared to ordinary trigonometry?

**Hint:**
Think about what goes in and what comes out in terms of angles versus trigonometric ratios.

**Solution:**
**Answer:** In ordinary trigonometry, addition formulas combine two angles to produce a single trigonometric ratio. In inverse trigonometric functions, the process is reversed: they combine two inverse trigonometric expressions (representing angles) into a single inverse trigonometric expression.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [itf, principal-ranges, caveats]
- **Source:** lesson-notes-intro

**Front:**
Why must we be extremely careful with the sum of two principal inverse trigonometric angles?

**Hint:**
Consider the restricted range of outputs for $\tan^{-1}$, $\sin^{-1}$, and $\cos^{-1}$.

**Solution:**
**Answer:** Because inverse trigonometric functions have restricted principal value ranges (e.g., $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ for $\tan^{-1}$), the algebraic sum of two principal angles can easily fall outside the principal branch, requiring a $\pi$ adjustment.

---

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [itf, negative-arguments, properties]
- **Source:** lesson-notes-negative-arguments

**Front:**
What is the preliminary step required before applying standard addition formulas like $\tan^{-1} x + \tan^{-1} y$ if $x$ or $y$ is negative?

**Hint:**
Do the standard derivation formulas assume positive or negative inputs?

**Solution:**
**Answer:** We must first apply negative-argument identities (such as $\tan^{-1}(-x) = -\tan^{-1} x$ or $\cos^{-1}(-x) = \pi - \cos^{-1} x$) to convert all arguments to positive values before applying the standard positive-argument formulas.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [itf, tangent-addition, formulas]
- **Source:** lesson-notes-tangent-addition

**Front:**
State the formula for $\tan^{-1} x + \tan^{-1} y$ when $x > 0, y > 0$, and $xy < 1$.

**Hint:**
Recall the algebraic expression for $\tan(\alpha + \beta)$ and its principal range condition.

**Solution:**
**Answer:** For $x > 0, y > 0$ and $xy < 1$:
$$\tan^{-1} x + \tan^{-1} y = \tan^{-1}\left(\frac{x + y}{1 - xy}\right)$$

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [itf, tangent-addition, formulas]
- **Source:** lesson-notes-tangent-addition

**Front:**
State the formula and branch condition for $\tan^{-1} x + \tan^{-1} y$ when $x > 0, y > 0$, and $xy > 1$.

**Hint:**
Where does the sum of the two angles lie when $xy > 1$?

**Solution:**
**Answer:** For $x > 0, y > 0$ and $xy > 1$:
$$\tan^{-1} x + \tan^{-1} y = \pi + \tan^{-1}\left(\frac{x + y}{1 - xy}\right)$$

---

## Card 6
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [itf, tangent-addition, formulas]
- **Source:** lesson-notes-tangent-addition

**Front:**
What is the exact value of $\tan^{-1} x + \tan^{-1} y$ when $x > 0, y > 0$, and $xy = 1$?

**Hint:**
What angle has a tangent of infinity or division by zero in $\frac{x+y}{1-xy}$?

**Solution:**
**Answer:** When $x > 0, y > 0$ and $xy = 1$:
$$\tan^{-1} x + \tan^{-1} y = \frac{\pi}{2}$$

---

## Card 7
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [itf, tangent-subtraction, formulas]
- **Source:** lesson-notes-tangent-subtraction

**Front:**
State the subtraction formula for $\tan^{-1} x - \tan^{-1} y$ when $x > 0, y > 0$.

**Hint:**
Does the difference of two positive acute angles ever exceed the principal branch?

**Solution:**
**Answer:** For $x > 0, y > 0$:
$$\tan^{-1} x - \tan^{-1} y = \tan^{-1}\left(\frac{x - y}{1 + xy}\right)$$
(No $\pi$ adjustment is ever needed for the difference of two positive arctan terms).

---

## Card 8
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [itf, sine-addition, formulas]
- **Source:** lesson-notes-sine-addition

**Front:**
State the addition formula and condition for $\sin^{-1} x + \sin^{-1} y$ when $x > 0, y > 0$ and $x^2 + y^2 \le 1$.

**Hint:**
Use $\sin(\alpha + \beta) = x\sqrt{1-y^2} + y\sqrt{1-x^2}$.

**Solution:**
**Answer:** For $x > 0, y > 0$ and $x^2 + y^2 \le 1$:
$$\sin^{-1} x + \sin^{-1} y = \sin^{-1}\left(x\sqrt{1 - y^2} + y\sqrt{1 - x^2}\right)$$

---

## Card 9
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [itf, sine-addition, formulas]
- **Source:** lesson-notes-sine-addition

**Front:**
State the formula and branch condition for $\sin^{-1} x + \sin^{-1} y$ when $x > 0, y > 0$ and $x^2 + y^2 > 1$.

**Hint:**
When $x^2 + y^2 > 1$, the sum of angles exceeds $\frac{\pi}{2}$. How do we adjust?

**Solution:**
**Answer:** For $x > 0, y > 0$ and $x^2 + y^2 > 1$:
$$\sin^{-1} x + \sin^{-1} y = \pi - \sin^{-1}\left(x\sqrt{1 - y^2} + y\sqrt{1 - x^2}\right)$$

---

## Card 10
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [itf, cosine-addition, formulas]
- **Source:** lesson-notes-cosine-addition

**Front:**
State the addition formula for $\cos^{-1} x + \cos^{-1} y$ when $x > 0, y > 0$.

**Hint:**
Use $\cos(\alpha + \beta) = \cos\alpha\cos\beta - \sin\alpha\sin\beta$.

**Solution:**
**Answer:** For $x > 0, y > 0$:
$$\cos^{-1} x + \cos^{-1} y = \cos^{-1}\left(xy - \sqrt{1 - x^2}\sqrt{1 - y^2}\right)$$

---

## Card 11
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [itf, tangent-addition, derivation]
- **Source:** lesson-notes-tangent-addition

**Front:**
Outline the key derivation steps for $\tan^{-1} x + \tan^{-1} y$ when $x, y > 0$.

**Hint:**
Let $\alpha = \tan^{-1} x$ and $\beta = \tan^{-1} y$, then evaluate $\tan(\alpha + \beta)$.

**Solution:**
**Answer:** 
1. Let $\alpha = \tan^{-1} x$ and $\beta = \tan^{-1} y$.
2. Write $\tan(\alpha + \beta) = \frac{\tan\alpha + \tan\beta}{1 - \tan\alpha\tan\beta} = \frac{x + y}{1 - xy}$.
3. Apply $\tan^{-1}$ to both sides, adjusting by $\pi$ if $xy > 1$ because the sum $\alpha + \beta$ exceeds $\frac{\pi}{2}$.

---

## Card 12
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [itf, sine-addition, derivation]
- **Source:** lesson-notes-sine-addition

**Front:**
Why does the sum $\sin^{-1} x + \sin^{-1} y$ ($x, y > 0$) require $\pi -$ when $x^2 + y^2 > 1$?

**Hint:**
Relate $x^2 + y^2 > 1$ to $\alpha + \beta > \frac{\pi}{2}$ using sine values.

**Solution:**
**Answer:** 
1. Let $\alpha = \sin^{-1} x$ and $\beta = \sin^{-1} y$.
2. $\alpha + \beta \le \frac{\pi}{2} \iff \alpha \le \frac{\pi}{2} - \beta \iff \sin\alpha \le \cos\beta \iff x \le \sqrt{1 - y^2} \iff x^2 + y^2 \le 1$.
3. When $x^2 + y^2 > 1$, $\alpha + \beta \in \left(\frac{\pi}{2}, \pi\right]$, so its principal arcsine representative is $\pi - (\alpha + \beta)$.

---

## Card 13
- **Type:** application
- **Difficulty:** easy
- **Tags:** [itf, evaluation, calculation]
- **Source:** lesson-notes-example-1

**Front:**
Evaluate $\tan^{-1}\left(\frac{1}{2}\right) + \tan^{-1}\left(\frac{1}{3}\right)$.

**Hint:**
Check $xy = \frac{1}{6}$ and apply the standard arctan addition formula.

**Solution:**
**Answer:** 
1. $x = \frac{1}{2}, y = \frac{1}{3} \implies xy = \frac{1}{6} < 1$.
2. $\tan^{-1}\left(\frac{\frac{1}{2} + \frac{1}{3}}{1 - \frac{1}{6}}\right) = \tan^{-1}\left(\frac{5/6}{5/6}\right) = \tan^{-1}(1) = \frac{\pi}{4}$.

---

## Card 14
- **Type:** application
- **Difficulty:** medium
- **Tags:** [itf, evaluation, calculation]
- **Source:** lesson-notes-example-2

**Front:**
Evaluate $\sin^{-1}\left(\frac{5}{13}\right) + \sin^{-1}\left(\frac{3}{5}\right)$.

**Hint:**
Check $x^2 + y^2 = \left(\frac{5}{13}\right)^2 + \left(\frac{3}{5}\right)^2$ against $1$.

**Solution:**
**Answer:** 
1. $x^2 + y^2 = \frac{25}{169} + \frac{9}{25} = \frac{2146}{4225} \le 1$.
2. Apply formula: $\sin^{-1}\left(\frac{5}{13}\cdot\frac{4}{5} + \frac{3}{5}\cdot\frac{12}{13}\right) = \sin^{-1}\left(\frac{20+36}{65}\right) = \sin^{-1}\left(\frac{56}{65}\right)$.

---

## Card 15
- **Type:** application
- **Difficulty:** medium
- **Tags:** [itf, cosine-addition, calculation]
- **Source:** lesson-notes-example-8

**Front:**
Evaluate $\cos^{-1}\left(\frac{4}{5}\right) + \cos^{-1}\left(\frac{12}{13}\right)$.

**Hint:**
Use $\cos^{-1} x + \cos^{-1} y = \cos^{-1}\left(xy - \sqrt{1-x^2}\sqrt{1-y^2}\right)$.

**Solution:**
**Answer:** 
1. $\sqrt{1 - x^2} = \frac{3}{5}$ and $\sqrt{1 - y^2} = \frac{5}{13}$.
2. $\cos^{-1}\left(\frac{4}{5}\cdot\frac{12}{13} - \frac{3}{5}\cdot\frac{5}{13}\right) = \cos^{-1}\left(\frac{48 - 15}{65}\right) = \cos^{-1}\left(\frac{33}{65}\right)$.

---

## Card 16
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [itf, comparison, branch-conditions]
- **Source:** lesson-notes-comparison

**Front:**
Compare the branch condition threshold for $\tan^{-1} x + \tan^{-1} y$ ($xy > 1$) versus $\sin^{-1} x + \sin^{-1} y$ ($x^2 + y^2 > 1$).

**Hint:**
One uses the product of inputs; the other uses the sum of squares of inputs.

**Solution:**
**Answer:** 
- For $\tan^{-1} x + \tan^{-1} y$, the branch threshold is $xy > 1$ (which detects when the angle sum exceeds $\frac{\pi}{2}$).
- For $\sin^{-1} x + \sin^{-1} y$, the threshold is $x^2 + y^2 > 1$ (derived from $x \le \sqrt{1-y^2}$).

---

## Card 17
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [itf, comparison, subtraction]
- **Source:** lesson-notes-comparison

**Front:**
Why does $\tan^{-1} x - \tan^{-1} y$ ($x, y > 0$) never require a $\pi$ adjustment, whereas $\cos^{-1} x - \cos^{-1} y$ requires a sign split based on whether $x < y$ or $x > y$?

**Hint:**
Consider the monotonicity and range of arctan versus arccos.

**Solution:**
**Answer:** 
- $\tan^{-1}$ difference of positive inputs always stays within $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$.
- $\cos^{-1}$ is strictly decreasing, meaning $x > y \implies \cos^{-1} x < \cos^{-1} y$, resulting in a negative difference that requires an explicit sign adjustment.

---

## Card 18
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [itf, common-mistakes, trap]
- **Source:** lesson-notes-traps

**Front:**
Identify the error in this statement: $\tan^{-1}(2) + \tan^{-1}(3) = \tan^{-1}\left(\frac{2+3}{1-6}\right) = \tan^{-1}(-1) = -\frac{\pi}{4}$.

**Hint:**
Can the sum of two positive acute angles be negative?

**Solution:**
**Answer:** 
- **Error:** Forgetting to check that $xy = 6 > 1$.
- **Correct Approach:** Since $xy > 1$, we must add $\pi$: $\pi + \tan^{-1}(-1) = \pi - \frac{\pi}{4} = \frac{3\pi}{4}$.

---

## Card 19
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [itf, principal-ranges, geometry]
- **Asset:** assets/arctan-arccot.webp
- **Source:** lesson-notes-diagram

**Front:**
According to the principal value graphs of $\arctan(x)$ and $\operatorname{arccot}(x)$, what is the range of $\arctan(x)$?

**Hint:**
Recall the open interval bounds for arctan.

**Solution:**
**Answer:** The principal range of $\arctan(x)$ is $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ (exclusive of endpoints).

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [itf, quiz, practice]
- **Source:** lesson-notes-quiz-anchor

**Front:**
What is the value of $\tan^{-1}\left(\frac{1}{2}\right) + \tan^{-1}\left(\frac{1}{5}\right) + \tan^{-1}\left(\frac{1}{8}\right)$?

**Hint:**
Combine the first two terms first ($xy = \frac{1}{10} < 1$), then combine the result with $\tan^{-1}\left(\frac{1}{8}\right)$.

**Solution:**
**Answer:** 
1. $\tan^{-1}\left(\frac{1}{2}\right) + \tan^{-1}\left(\frac{1}{5}\right) = \tan^{-1}\left(\frac{\frac{1}{2}+\frac{1}{5}}{1 - \frac{1}{10}}\right) = \tan^{-1}\left(\frac{7/10}{9/10}\right) = \tan^{-1}\left(\frac{7}{9}\right)$.
2. Now add $\tan^{-1}\left(\frac{1}{8}\right)$: $xy = \frac{7}{72} < 1$.
3. $\tan^{-1}\left(\frac{\frac{7}{9}+\frac{1}{8}}{1 - \frac{7}{72}}\right) = \tan^{-1}\left(\frac{65/72}{65/72}\right) = \tan^{-1}(1) = \frac{\pi}{4}$.
