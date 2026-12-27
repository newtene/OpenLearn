---
deckId: "jee-mathematics-trigonometric-ratios-identities-basic-ratios-identities-deck-01"
lessonId: "jee-mathematics-trigonometric-ratios-identities-basic-ratios-identities"
title: "Trigonometric Ratios, Basic Identities, and Circular Functions"
subject: "Mathematics"
chapter: "Trigonometric Ratios & Identities"
description: "Master right-angled triangle definitions, fundamental Pythagorean and reciprocal identities, conjugate forms, and quadrant signs for circular functions."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [t-ratios, right-triangle, definitions]
- **Source:** lesson notes (Right-Angled Triangle Definitions)
- **Asset:** content/jee/physics/mathematics-in-physics/assets/right-triangle-t-ratios.webp

**Front:**
In a right-angled triangle where $\theta$ is an acute angle, define $\sin\theta$, $\cos\theta$, and $\tan\theta$ in terms of the perpendicular ($p$), base ($b$), and hypotenuse ($h$).

**Hint:**
Think of the ratios as opposite-over-hypotenuse, adjacent-over-hypotenuse, and opposite-over-adjacent.

**Solution:**
**Answer:**
1. Identify the sides relative to $\theta$: $p$ is opposite, $b$ is adjacent, $h$ is the hypotenuse.
2. $\sin\theta = \frac{p}{h}$ (perpendicular / hypotenuse).
3. $\cos\theta = \frac{b}{h}$ (base / hypotenuse).
4. $\tan\theta = \frac{p}{b}$ (perpendicular / base).

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [t-ratios, reciprocals, definitions]
- **Source:** lesson notes (Right-Angled Triangle Definitions)

**Front:**
State the definitions of the reciprocal trigonometric ratios $\operatorname{cosec}\theta$, $\sec\theta$, and $\cot\theta$ in terms of $p$, $b$, and $h$.

**Hint:**
These are simply the inverse ratios of sine, cosine, and tangent.

**Solution:**
**Answer:**
1. $\operatorname{cosec}\theta = \frac{1}{\sin\theta} = \frac{h}{p}$ (hypotenuse / perpendicular).
2. $\sec\theta = \frac{1}{\cos\theta} = \frac{h}{b}$ (hypotenuse / base).
3. $\cot\theta = \frac{1}{\tan\theta} = \frac{b}{p}$ (base / perpendicular).

---

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [identities, quotient-relations, fundamental]
- **Source:** lesson notes (Basic Trigonometric Identities)

**Front:**
What are the quotient relation formulas expressing $\tan\theta$ and $\cot\theta$ in terms of $\sin\theta$ and $\cos\theta$?

**Hint:**
Divide $\sin\theta = \frac{p}{h}$ by $\cos\theta = \frac{b}{h}$.

**Solution:**
**Answer:**
1. $\tan\theta = \frac{\sin\theta}{\cos\theta}$ (valid for $\cos\theta \neq 0$).
2. $\cot\theta = \frac{\cos\theta}{\sin\theta}$ (valid for $\sin\theta \neq 0$).
3. These follow directly from substituting $\frac{p}{h}$ and $\frac{b}{h}$.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [identities, pythagorean, fundamental]
- **Source:** lesson notes (Pythagorean Identities)

**Front:**
State the three fundamental Pythagorean trigonometric identities.

**Hint:**
They arise by dividing the right triangle relation $p^2 + b^2 = h^2$ by $h^2$, $b^2$, and $p^2$ respectively.

**Solution:**
**Answer:**
1. $\sin^2\theta + \cos^2\theta = 1$
2. $\sec^2\theta - \tan^2\theta = 1$ (for $\cos\theta \neq 0$)
3. $\operatorname{cosec}^2\theta - \cot^2\theta = 1$ (for $\sin\theta \neq 0$)

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [identities, conjugate-forms, jee-favorite]
- **Source:** lesson notes (Conjugate Forms)

**Front:**
Using the algebraic identity $a^2 - b^2 = (a-b)(a+b)$, express $\sec\theta + \tan\theta$ in terms of its conjugate expression $\sec\theta - \tan\theta$.

**Hint:**
Start from $\sec^2\theta - \tan^2\theta = 1$ and factor the difference of squares.

**Solution:**
**Answer:**
1. Write $\sec^2\theta - \tan^2\theta = 1$.
2. Factor as $(\sec\theta - \tan\theta)(\sec\theta + \tan\theta) = 1$.
3. Divide to get $\sec\theta + \tan\theta = \frac{1}{\sec\theta - \tan\theta}$ (and vice versa).

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [identities, conjugate-forms, cosec-cot]
- **Source:** lesson notes (Conjugate Forms)

**Front:**
State the conjugate relation linking $\operatorname{cosec}\theta + \cot\theta$ and $\operatorname{cosec}\theta - \cot\theta$.

**Hint:**
Apply difference of squares to the Pythagorean identity $\operatorname{cosec}^2\theta - \cot^2\theta = 1$.

**Solution:**
**Answer:**
1. Start with $\operatorname{cosec}^2\theta - \cot^2\theta = 1$.
2. Factor into $(\operatorname{cosec}\theta - \cot\theta)(\operatorname{cosec}\theta + \cot\theta) = 1$.
3. Conclude that $\operatorname{cosec}\theta + \cot\theta = \frac{1}{\operatorname{cosec}\theta - \cot\theta}$.

---

## Card 7
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [derivation, pythagorean, proof]
- **Source:** lesson notes (Pythagorean Identities 2)

**Front:**
Show how dividing $p^2 + b^2 = h^2$ by $b^2$ yields the identity $\sec^2\theta - \tan^2\theta = 1$.

**Hint:**
Divide every term in $p^2 + b^2 = h^2$ by $b^2$ and match with $\tan\theta$ and $\sec\theta$.

**Solution:**
**Answer:**
1. Start with Pythagorean relation $p^2 + b^2 = h^2$.
2. Divide both sides by $b^2$: $\frac{p^2}{b^2} + \frac{b^2}{b^2} = \frac{h^2}{b^2}$.
3. Rewrite using T-ratios: $\left(\frac{p}{b}\right)^2 + 1 = \left(\frac{h}{b}\right)^2$.
4. Substitute $\tan\theta = \frac{p}{b}$ and $\sec\theta = \frac{h}{b}$ to get $\tan^2\theta + 1 = \sec^2\theta$, i.e., $\sec^2\theta - \tan^2\theta = 1$.

---

## Card 8
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [derivation, rationalization, identity]
- **Source:** Example 2 (Rationalizing with a Pythagorean Identity)

**Front:**
Outline the derivation step to prove $\sqrt{\frac{1 - \cos\theta}{1 + \cos\theta}} = \operatorname{cosec}\theta - \cot\theta$ for acute angles.

**Hint:**
Multiply numerator and denominator inside the square root by $(1 - \cos\theta)$.

**Solution:**
**Answer:**
1. Multiply numerator and denominator by $(1 - \cos\theta)$ to get $\sqrt{\frac{(1 - \cos\theta)^2}{1 - \cos^2\theta}}$.
2. Use $\sin^2\theta = 1 - \cos^2\theta$ in the denominator to obtain $\sqrt{\frac{(1 - \cos\theta)^2}{\sin^2\theta}}$.
3. Simplify square root for $\sin\theta > 0$: $\frac{1 - \cos\theta}{\sin\theta}$.
4. Split fraction into $\frac{1}{\sin\theta} - \frac{\cos\theta}{\sin\theta} = \operatorname{cosec}\theta - \cot\theta$.

---

## Card 9
- **Type:** application
- **Difficulty:** easy
- **Tags:** [application, right-triangle, numerical]
- **Source:** Example 1 (Finding All Six T-Ratios)

**Front:**
If $\sin\theta = \frac{5}{13}$ for an acute angle $\theta$, find the value of $\cos\theta$ and $\tan\theta$.

**Hint:**
Use $p = 5k$, $h = 13k$, and find base $b = \sqrt{13^2 - 5^2}k$.

**Solution:**
**Answer:**
1. Let $p = 5$ and $h = 13$. By Pythagorean theorem, $b = \sqrt{13^2 - 5^2} = \sqrt{169 - 25} = \sqrt{144} = 12$.
2. $\cos\theta = \frac{b}{h} = \frac{12}{13}$.
3. $\tan\theta = \frac{p}{b} = \frac{5}{12}$.

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [application, quadrants, signs]
- **Source:** Example 3 (Quadrant signs & evaluation)

**Front:**
If $\cos x = -\frac{3}{5}$ and $x$ lies in the third quadrant, what is the value of $\sin x$?

**Hint:**
Use $\sin^2 x = 1 - \cos^2 x$ and remember that sine is negative in Quadrant III.

**Solution:**
**Answer:**
1. $\sin^2 x = 1 - \left(-\frac{3}{5}\right)^2 = 1 - \frac{9}{25} = \frac{16}{25}$.
2. $\sin x = \pm\frac{4}{5}$.
3. Since $x$ is in Quadrant III where sine is negative, $\sin x = -\frac{4}{5}$.

---

## Card 11
- **Type:** application
- **Difficulty:** hard
- **Tags:** [application, jee-problem, conjugate-system]
- **Source:** Example 6 (Conjugate sum and difference)

**Front:**
If $\operatorname{cosec}\theta + \cot\theta = 5$, find the value of $\sin\theta$.

**Hint:**
Find $\operatorname{cosec}\theta - \cot\theta$ first, then add or subtract the two equations.

**Solution:**
**Answer:**
1. Given $\operatorname{cosec}\theta + \cot\theta = 5$, so $\operatorname{cosec}\theta - \cot\theta = \frac{1}{5}$.
2. Adding both equations gives $2\operatorname{cosec}\theta = 5 + \frac{1}{5} = \frac{26}{5}$, so $\operatorname{cosec}\theta = \frac{13}{5}$.
3. Therefore, $\sin\theta = \frac{1}{\operatorname{cosec}\theta} = \frac{5}{13}$.

---

## Card 12
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [comparison, domain, range, t-ratios]
- **Source:** lesson notes (Introduction / Bounds)

**Front:**
Compare the permissible ranges of real values for $\sin\theta$ / $\cos\theta$ versus $\sec\theta$ / $\operatorname{cosec}\theta$ for real angles $\theta$.

**Hint:**
Consider whether hypotenuse $h$ is always greater than or equal to perpendicular $p$ or base $b$.

**Solution:**
**Answer:**
1. For sine and cosine, since $h \geq p$ and $h \geq b$, $-1 \leq \sin\theta \leq 1$ and $-1 \leq \cos\theta \leq 1$.
2. For secant and cosecant, since $\sec\theta = \frac{h}{b}$ and $h \geq b$, $|\sec\theta| \geq 1$ (i.e., $\sec\theta \geq 1$ or $\sec\theta \leq -1$).
3. Similarly, $|\operatorname{cosec}\theta| \geq 1$. Secant and cosecant can never lie between $-1$ and $1$ (except at $\pm 1$).

---

## Card 13
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [comparison, quadrants, all-silver-tea-cups]
- **Source:** lesson notes (Circular Functions & Quadrants)

**Front:**
Compare the signs of $\tan\theta$ in Quadrant II versus Quadrant III.

**Hint:**
$\tan\theta = \frac{\sin\theta}{\cos\theta}$. Check signs of sine and cosine in QII and QIII.

**Solution:**
**Answer:**
1. In Quadrant II, sine is positive (+), cosine is negative (-), so $\tan\theta = \frac{+}{-} = -$ (negative).
2. In Quadrant III, both sine and cosine are negative (- and -), so $\tan\theta = \frac{-}{-} = +$ (positive).
3. Thus, tangent is negative in QII and positive in QIII.

---

## Card 14
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [trap, square-root, absolute-value]
- **Source:** lesson notes & Example 2

**Front:**
Why is $\sqrt{\sin^2\theta}$ not always equal to $\sin\theta$ when $\theta$ can take any real angle, and how does it affect trigonometric simplifications?

**Hint:**
Recall the definition of principal square root for negative numbers or negative trigonometric values.

**Solution:**
**Answer:**
1. By definition, $\sqrt{x^2} = |x|$ for any real number $x$.
2. When $\theta$ lies in a quadrant where $\sin\theta < 0$ (e.g., QIII or QIV), $\sqrt{\sin^2\theta} = |\sin\theta| = -\sin\theta$.
3. **Trap:** Forgetting the absolute value leads to sign errors when extracting square roots of trigonometric squares outside the first quadrant.

---

## Card 15
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [trap, division-by-zero, domain-restrictions]
- **Source:** lesson notes (Identity Domains)

**Front:**
What is the primary logical trap when simplifying $\frac{\sin\theta \cot\theta}{\cos\theta}$ to $1$, and when does it fail?

**Hint:**
Check where $\cos\theta$ or $\sin\theta$ might be zero in the original expression versus the simplified form.

**Solution:**
**Answer:**
1. $\cot\theta = \frac{\cos\theta}{\sin\theta}$, so the original expression requires $\sin\theta \neq 0$ and $\cos\theta \neq 0$ ($n\pi$ and $\frac{\pi}{2} + n\pi$ are undefined).
2. **Trap:** The simplified form $1$ appears valid for all $\theta$, but it misses the restricted points where denominators in the original expression were zero.
3. Identities only hold for *permissible* values where both sides are defined.

---

## Card 16
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [diagram, right-triangle, asset-reference]
- **Source:** lesson notes (Right-Angled Triangle Definitions)
- **Asset:** content/jee/physics/mathematics-in-physics/assets/right-triangle-t-ratios.webp

**Front:**
Referencing `content/jee/physics/mathematics-in-physics/assets/right-triangle-t-ratios.webp`, explain how the angle $\theta$ determines which side is designated as "opposite" versus "adjacent".

**Hint:**
Look at where $\theta$ is situated relative to the two legs of the right triangle.

**Solution:**
**Answer:**
1. The side directly facing (across from) angle $\theta$ is the opposite side (perpendicular $p$).
2. The side next to $\theta$ that forms the angle along with the hypotenuse is the adjacent side (base $b$).
3. The hypotenuse $h$ is always opposite the right angle ($90^\circ$) and remains fixed regardless of which acute angle is chosen.

---

## Card 17
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [quiz, mcq, pythagorean]
- **Source:** quiz question bri-2 (rephrased)

**Front:**
Which of the following expressions is identically equal to $1 + \cot^2\theta$ for all permissible $\theta$?

**Hint:**
Recall the three Pythagorean identities involving cosecant and cotangent.

**Solution:**
**Answer:**
1. Recall the identity $\operatorname{cosec}^2\theta - \cot^2\theta = 1$.
2. Rearranging gives $\operatorname{cosec}^2\theta = 1 + \cot^2\theta$.
3. Therefore, $1 + \cot^2\theta$ equals $\operatorname{cosec}^2\theta$ (for $\theta \neq n\pi$).

---

## Card 18
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz, mcq, evaluation]
- **Source:** quiz question bri-4 (rephrased)

**Front:**
If $\cot\theta = -\frac{5}{12}$ and $\theta$ lies in the second quadrant, determine the value of $\sec\theta$.

**Hint:**
Use $\sec^2\theta = 1 + \tan^2\theta$ and apply the correct sign for secant in Quadrant II.

**Solution:**
**Answer:**
1. $\tan\theta = \frac{1}{\cot\theta} = -\frac{12}{5}$.
2. $\sec^2\theta = 1 + \tan^2\theta = 1 + \left(-\frac{12}{5}\right)^2 = 1 + \frac{144}{25} = \frac{169}{25}$.
3. $\sec\theta = \pm\frac{13}{5}$. Since cosine (and thus secant) is negative in Quadrant II, $\sec\theta = -\frac{13}{5}$.

---

## Card 19
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [quiz, mcq, simplification]
- **Source:** quiz question bri-5 (rephrased)

**Front:**
Simplify the trigonometric expression $\frac{\tan\theta + \sec\theta - 1}{\tan\theta - \sec\theta + 1}$.

**Hint:**
Substitute $1 = \sec^2\theta - \tan^2\theta$ in the numerator and factor out $(\sec\theta + \tan\theta)$.

**Solution:**
**Answer:**
1. Replace $1$ in the numerator with $\sec^2\theta - \tan^2\theta$:
   $\frac{(\tan\theta + \sec\theta) - (\sec^2\theta - \tan^2\theta)}{\tan\theta - \sec\theta + 1}$
2. Factor the numerator: $\frac{(\sec\theta + \tan\theta)[1 - (\sec\theta - \tan\theta)]}{\tan\theta - \sec\theta + 1} = \frac{(\sec\theta + \tan\theta)(1 - \sec\theta + \tan\theta)}{\tan\theta - \sec\theta + 1}$.
3. Cancel the common binomial term to get $\sec\theta + \tan\theta = \frac{1 + \sin\theta}{\cos\theta}$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz, mcq, triangle-ratios]
- **Source:** quiz question bri-1 (rephrased)

**Front:**
In a right-angled triangle, if $\tan\theta = \frac{8}{15}$ for an acute angle $\theta$, what is the exact value of $\sin\theta$?

**Hint:**
Construct a right triangle with perpendicular $8k$ and base $15k$, then find the hypotenuse $h$.

**Solution:**
**Answer:**
1. Given $\tan\theta = \frac{p}{b} = \frac{8}{15}$. Let $p = 8k$ and $b = 15k$ ($k > 0$).
2. By Pythagorean theorem, $h = \sqrt{(8k)^2 + (15k)^2} = \sqrt{64k^2 + 225k^2} = \sqrt{289k^2} = 17k$.
3. Therefore, $\sin\theta = \frac{p}{h} = \frac{8}{17}$.
