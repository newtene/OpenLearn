---
deckId: "jee-mathematics-trigonometric-ratios-identities-miscellaneous-jee-problems-deck-02"
lessonId: "jee-mathematics-trigonometric-ratios-identities-miscellaneous-jee-problems"
title: "Miscellaneous JEE Problems - Part 2: Allied Angles & Series"
subject: "Mathematics"
chapter: "Trigonometric Ratios & Identities"
description: "Advanced allied-angle reductions, ratio proportion substitutions, continued cosine products, and telescoping series."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [ratio-proportion, trigonometric-substitution]
- **Source:** Miscellaneous JEE Problems, Section 3

**Front:**
Given $\tan\alpha = \frac{p}{q}$, explain how the ratio proportion substitution allows writing $p = k\sin\alpha$ and $q = k\cos\alpha$, and what is the value of $k$.

**Hint:**
Use $\frac{\sin\alpha}{\cos\alpha} = \frac{p}{q}$ and equate to a constant $k$.

**Solution:**
**Answer:** $\frac{p}{\sin\alpha} = \frac{q}{\cos\alpha} = k$, which gives $p = k\sin\alpha$ and $q = k\cos\alpha$ with $k = \pm\sqrt{p^2 + q^2}$ (choosing the positive sign when $p$ and $\sin\alpha$ share the same sign).

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [cosine-product, angle-doubling]
- **Source:** Miscellaneous JEE Problems, Section 3

**Front:**
State the standard continued cosine product formula for $\cos\theta \cos 2\theta \cos 4\theta \cdots \cos 2^{n-1}\theta$.

**Hint:**
Multiply and divide by $2\sin\theta$ and apply $\sin 2\theta = 2\sin\theta\cos\theta$ repeatedly.

**Solution:**
**Answer:** $\cos\theta \cos 2\theta \cos 4\theta \cdots \cos 2^{n-1}\theta = \frac{\sin(2^n\theta)}{2^n \sin\theta}$.

---

## Card 3
- **Type:** application
- **Difficulty:** medium
- **Tags:** [cosine-product, special-angles]
- **Source:** Miscellaneous JEE Problems, Section 3

**Front:**
Evaluate the exact numerical product $\cos 20^\circ \cos 40^\circ \cos 80^\circ$.

**Hint:**
Use the formula from Card 2 with $\theta = 20^\circ$ and $n = 3$.

**Solution:**
**Answer:** $\frac{1}{8}$.
1. Here $\theta = 20^\circ$ and $n = 3$ ($2^3 = 8$).
2. $\frac{\sin(8 \times 20^\circ)}{8\sin 20^\circ} = \frac{\sin 160^\circ}{8\sin 20^\circ} = \frac{\sin(180^\circ - 20^\circ)}{8\sin 20^\circ} = \frac{\sin 20^\circ}{8\sin 20^\circ} = \frac{1}{8}$.

---

## Card 4
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [ratio-proportion, compound-angle, derivation]
- **Source:** Miscellaneous JEE Problems, Example 6

**Front:**
Outline the key steps to evaluate $\frac{1}{2}(p \operatorname{cosec} 2\theta - q \sec 2\theta)$ given that $\tan 6\theta = \frac{p}{q}$.

**Hint:**
Substitute $p = k\sin 6\theta$ and $q = k\cos 6\theta$, then combine into $\sin(6\theta - 2\theta)$.

**Solution:**
**Answer:** 
1. Set $\frac{p}{\sin 6\theta} = \frac{q}{\cos 6\theta} = k$.
2. Rewrite expression as $\frac{1}{2}\left(\frac{p\cos 2\theta - q\sin 2\theta}{\sin 2\theta \cos 2\theta}\right) = \frac{k\sin(6\theta - 2\theta)}{\sin 4\theta}$.
3. Since $\sin 4\theta = \sin 4\theta$, the expression simplifies to $k = \sqrt{p^2 + q^2}$.

---

## Card 5
- **Type:** application
- **Difficulty:** hard
- **Tags:** [allied-angles, tan-subtraction, reduction]
- **Source:** Miscellaneous JEE Problems, Example 7

**Front:**
Evaluate the numerator reduction $\frac{2\sin 140^\circ \sec 280^\circ}{\sec 220^\circ} + \frac{\sec 340^\circ}{\operatorname{cosec} 20^\circ}$ in terms of basic angles like $20^\circ$ and $80^\circ$.

**Hint:**
Reduce $140^\circ$, $280^\circ$, $220^\circ$, and $340^\circ$ using allied angle formulas ($180^\circ \pm \theta$, $360^\circ \pm \theta$).

**Solution:**
**Answer:** $\tan 20^\circ - \tan 80^\circ$.
1. $\sin 140^\circ = \sin 40^\circ$, $\sec 280^\circ = \sec 80^\circ$, $\sec 220^\circ = -\sec 40^\circ$, giving first term $-\frac{\sin 80^\circ}{\cos 80^\circ} = -\tan 80^\circ$.
2. Second term is $\frac{\sec 340^\circ}{\operatorname{cosec} 20^\circ} = \frac{\sec 20^\circ}{\operatorname{cosec} 20^\circ} = \tan 20^\circ$.
3. Sum is $\tan 20^\circ - \tan 80^\circ$.

---

## Card 6
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [cosecant-difference, cosine-product, derivation]
- **Source:** Miscellaneous JEE Problems, Example 8

**Front:**
Outline how $\operatorname{cosec} 10^\circ + \operatorname{cosec} 50^\circ - \operatorname{cosec} 70^\circ$ evaluates to $6$.

**Hint:**
Convert cosecants to $\frac{1}{\cos(90^\circ - \theta)}$ and use $\cos 20^\circ \cos 40^\circ \cos 80^\circ = \frac{1}{8}$.

**Solution:**
**Answer:** 
1. Express as $\frac{1}{\cos 80^\circ} + \frac{1}{\cos 40^\circ} - \frac{1}{\cos 20^\circ}$.
2. Combine over common denominator $\cos 20^\circ \cos 40^\circ \cos 80^\circ = \frac{1}{8}$.
3. Numerator simplifies via sum-to-product and double-angle formulas to $4\left(1 - \cos 120^\circ\right) = 4\left(\frac{3}{2}\right) = 6$.

---

## Card 7
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [allied-angles, periodicity, quadrant-signs]
- **Source:** Miscellaneous JEE Problems, Example 9(c)

**Front:**
Compare the periodicity reductions used for $\sin(-870^\circ)$ versus $\tan(-855^\circ)$.

**Hint:**
Sine has period $360^\circ$ ($2\pi$), while tangent has period $180^\circ$ ($\pi$).

**Solution:**
**Answer:** 
1. For $\sin(-870^\circ)$, use $360^\circ$ periodicity: $-870^\circ = -2(360^\circ) - 150^\circ$, giving $-\sin(-150^\circ) = \sin 150^\circ = \sin 30^\circ = \frac{1}{2}$.
2. For $\tan(-855^\circ)$, use $180^\circ$ periodicity: $-855^\circ = -5(180^\circ) + 45^\circ$, giving $\tan(45^\circ) = 1$.

---

## Card 8
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [allied-angles, sign-trap, secant-cosecant]
- **Source:** Miscellaneous JEE Problems, Common Mistakes

**Front:**
What is the most common sign error when reducing secant and cosecant in obtuse or reflex quadrants (e.g., $\sec 220^\circ$ or $\operatorname{cosec} 240^\circ$)?

**Hint:**
Remember that $\sec\theta = \frac{1}{\cos\theta}$ and $\operatorname{cosec}\theta = \frac{1}{\sin\theta}$. Their signs depend entirely on $\cos$ and $\sin$ in that quadrant.

**Solution:**
**Answer:** Forgetting that $\sec(180^\circ + \theta) = -\sec\theta$ because cosine is negative in Quadrant III. Students often mistakenly drop negative signs when converting secants/cosecant reciprocals across quadrants.

---

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [matrix-match, compound-angles, quadrant-iv]
- **Source:** Miscellaneous JEE Problems, Example 9(d)

**Front:**
If $\cos\theta = \frac{4}{5}$ for $\theta \in \left(\frac{3\pi}{2}, 2\pi\right)$ and $\cos\phi = \frac{3}{5}$ for $\phi \in \left(0, \frac{\pi}{2}\right)$, what is the exact value of $\cos(\theta - \phi)$?

**Hint:**
Find $\sin\theta$ (negative in QIV) and $\sin\phi$ (positive in QI) before expanding $\cos(\theta - \phi)$.

**Solution:**
**Answer:** $0$.
1. $\sin\theta = -\sqrt{1 - \frac{16}{25}} = -\frac{3}{5}$ (QIV).
2. $\sin\phi = +\sqrt{1 - \frac{9}{25}} = \frac{4}{5}$ (QI).
3. $\cos(\theta - \phi) = \cos\theta\cos\phi + \sin\theta\sin\phi = \left(\frac{4}{5}\right)\left(\frac{3}{5}\right) + \left(-\frac{3}{5}\right)\left(\frac{4}{5}\right) = \frac{12}{25} - \frac{12}{25} = 0$.

---

## Card 10
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [unit-circle, reference-angles, geometry]
- **Source:** Miscellaneous JEE Problems, Section 3

**Front:**
Why does the unit circle symmetry ensure that $\cos(360^\circ - \theta) = \cos\theta$ while $\sin(360^\circ - \theta) = -\sin\theta$?

**Hint:**
Look at the $x$-axis and $y$-axis coordinates of a point reflected across the $x$-axis.

**Solution:**
**Answer:** Reflecting an angle $\theta$ across the $x$-axis into Quadrant IV keeps the $x$-coordinate ($\cos$) identical, so $\cos(360^\circ - \theta) = \cos\theta$, but inverts the vertical $y$-coordinate ($\sin$), so $\sin(360^\circ - \theta) = -\sin\theta$.

---

## Card 11
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-mcq, cosecant-difference]
- **Source:** Miscellaneous JEE Problems, Quiz Q2 (Adapted)

**Front:**
The exact value of $\operatorname{cosec} 10^\circ + \operatorname{cosec} 50^\circ - \operatorname{cosec} 70^\circ$ is:
(A) $3$
(B) $4$
(C) $6$
(D) $8$

**Hint:**
Convert to $\frac{1}{\cos 80^\circ} + \frac{1}{\cos 40^\circ} - \frac{1}{\cos 20^\circ}$ and use the product $\cos 20^\circ \cos 40^\circ \cos 80^\circ = \frac{1}{8}$.

**Solution:**
**Answer:** C ($6$).
1. Taking the common denominator yields $8\left[\cos 20^\circ(\cos 40^\circ + \cos 80^\circ) - \cos 40^\circ \cos 80^\circ\right]$.
2. Simplifying via sum-to-product gives $4(1 - \cos 120^\circ) = 4(1 + \frac{1}{2}) = 6$.

---

## Card 12
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [telescoping-series, supplementary-angles]
- **Source:** Miscellaneous JEE Problems, Section 4

**Front:**
What property of supplementary angles ($\theta$ and $\pi - \theta$) makes series like $\sum_{k=1}^{n-1} \cos\left(\frac{k\pi}{n}\right)$ telescope or sum to zero?

**Hint:**
What is $\cos(\pi - x)$ in terms of $\cos x$?

**Solution:**
**Answer:** $\cos(\pi - x) = -\cos x$. When angles sum to $\pi$ (or $180^\circ$), their cosine values are exact additive inverses, causing symmetric pairs to cancel each other out.

---

## Card 13
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [sum-to-product, half-angle-product]
- **Source:** Miscellaneous JEE Problems, Section 4

**Front:**
State the sum-to-product formula for $\cos A + \cos B$ and explain its role in solving simultaneous angle equations.

**Hint:**
Recall the product of cosine sum and difference halves.

**Solution:**
**Answer:** $\cos A + \cos B = 2\cos\left(\frac{A+B}{2}\right)\cos\left(\frac{A-B}{2}\right)$. It allows transforming sum equations into product equations, enabling ratio division to isolate $\tan\left(\frac{A+B}{2}\right)$.

---

## Card 14
- **Type:** application
- **Difficulty:** hard
- **Tags:** [sum-to-product, half-angle-ratios]
- **Source:** Miscellaneous JEE Problems, Example 11

**Front:**
If $\cos\alpha + \cos\beta = \frac{1}{2}$ and $\sin\alpha + \sin\beta = \frac{1}{3}$, how do you find $\tan\left(\frac{\alpha+\beta}{2}\right)$?

**Hint:**
Apply sum-to-product to both equations and divide the sine sum equation by the cosine sum equation.

**Solution:**
**Answer:** $\frac{2}{3}$.
1. Sum-to-product gives $2\cos\left(\frac{\alpha+\beta}{2}\right)\cos\left(\frac{\alpha-\beta}{2}\right) = \frac{1}{2}$ and $2\sin\left(\frac{\alpha+\beta}{2}\right)\cos\left(\frac{\alpha-\beta}{2}\right) = \frac{1}{3}$.
2. Dividing the second by the first eliminates the cosine difference term, leaving $\tan\left(\frac{\alpha+\beta}{2}\right) = \frac{1/3}{1/2} = \frac{2}{3}$.

---

## Card 15
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [telescoping-products, sine-product]
- **Source:** Miscellaneous JEE Problems, Section 3

**Front:**
What is the general formula for $\sin\theta \sin(60^\circ - \theta)\sin(60^\circ + \theta)$?

**Hint:**
Use $\sin(60^\circ - \theta)\sin(60^\circ + \theta) = \sin^2 60^\circ - \sin^2\theta$.

**Solution:**
**Answer:** $\frac{1}{4}\sin 3\theta$.
1. $\sin^2 60^\circ - \sin^2\theta = \frac{3}{4} - \sin^2\theta$.
2. Multiplying by $\sin\theta$ and using $\sin 3\theta = 3\sin\theta - 4\sin^3\theta$ yields $\frac{1}{4}\sin 3\theta$.

---

## Card 16
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [product-to-sum, double-angle]
- **Source:** Miscellaneous JEE Problems, Section 4

**Front:**
State the product-to-sum identity for $2\cos A \cos B$ and show how it converts products of cosines into individual cosine terms.

**Hint:**
Expand $\cos(A+B) + \cos(A-B)$ using compound angle formulas.

**Solution:**
**Answer:** $2\cos A \cos B = \cos(A+B) + \cos(A-B)$. The $\sin A \sin B$ terms cancel out when adding $\cos(A+B)$ and $\cos(A-B)$, leaving twice the product of cosines.

---

## Card 17
- **Type:** application
- **Difficulty:** hard
- **Tags:** [trigonometric-series, supplementary-cancellation]
- **Source:** Miscellaneous JEE Problems, Example 12(b)

**Front:**
Evaluate the sum $\cos 0^\circ + \cos\frac{\pi}{7} + \cos\frac{2\pi}{7} + \cos\frac{3\pi}{7} + \cos\frac{4\pi}{7} + \cos\frac{5\pi}{7} + \cos\frac{6\pi}{7}$.

**Hint:**
Pair each $\cos\frac{k\pi}{7}$ with $\cos\frac{(7-k)\pi}{7}$.

**Solution:**
**Answer:** $1$.
1. $\cos 0^\circ = 1$.
2. The remaining terms pair up: $\cos\frac{\pi}{7} + \cos\frac{6\pi}{7} = 0$, $\cos\frac{2\pi}{7} + \cos\frac{5\pi}{7} = 0$, and $\cos\frac{3\pi}{7} + \cos\frac{4\pi}{7} = 0$ because $\cos(\pi - x) = -\cos x$.
3. Total sum is $1 + 0 + 0 + 0 = 1$.

---

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [series-summation, angle-gaps, telescoping]
- **Source:** Miscellaneous JEE Problems, Common Mistakes

**Front:**
When evaluating finite cosine series with arithmetic progression angles $\sum_{k=1}^n \cos(a + kd)$, why can't we apply telescoping directly without multiplying by $2\sin\left(\frac{d}{2}\right)$?

**Hint:**
Telescoping requires terms of the form $f(k+1) - f(k)$. Cosines do not subtract into differences directly.

**Solution:**
**Answer:** Cosines are products/sums rather than differences. Multiplying and dividing by $2\sin\left(\frac{d}{2}\right)$ converts each term $2\sin\left(\frac{d}{2}\right)\cos(\text{angle})$ into differences of sines: $\sin\left(\text{angle} + \frac{d}{2}\right) - \sin\left(\text{angle} - \frac{d}{2}\right)$, which telescopes successfully.

---

## Card 19
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [triangle-inequality, angle-sum, geometry]
- **Source:** Miscellaneous JEE Problems, Section 4

**Front:**
In any triangle $ABC$, what is the sum of angles $A + B + C$, and how does it simplify conditional trigonometric identities involving $\tan(A+B)$?

**Hint:**
$A + B + C = \pi$. What is $\tan(\pi - C)$?

**Solution:**
**Answer:** $A + B + C = \pi$ ($180^\circ$). For conditional identities, $\tan(A+B) = \tan(\pi - C) = -\tan C$, which immediately links $A+B$ to $C$ in trigonometric equations.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [quiz-mcq, half-angle-sum]
- **Source:** Miscellaneous JEE Problems, Quiz Q5 (Adapted)

**Front:**
If $\cos\alpha + \cos\beta = \frac{1}{2}$ and $\sin\alpha + \sin\beta = \frac{1}{3}$, what is the value of $\tan\left(\frac{\alpha+\beta}{2}\right)$?
(A) $\frac{3}{2}$
(B) $\frac{2}{3}$
(C) $\frac{1}{6}$
(D) $\frac{5}{6}$

**Hint:**
Divide the sum-to-product equation for sines by the sum-to-product equation for cosines.

**Solution:**
**Answer:** B ($\frac{2}{3}$).
1. $\frac{2\sin\left(\frac{\alpha+\beta}{2}\right)\cos\left(\frac{\alpha-\beta}{2}\right)}{2\cos\left(\frac{\alpha+\beta}{2}\right)\cos\left(\frac{\alpha-\beta}{2}\right)} = \frac{1/3}{1/2}$.
2. This simplifies directly to $\tan\left(\frac{\alpha+\beta}{2}\right) = \frac{2}{3}$.
