---
deckId: "jee-mathematics-trigonometric-ratios-identities-allied-angles-periodicity-deck-01"
lessonId: "jee-mathematics-trigonometric-ratios-identities-allied-angles-periodicity"
subject: "Mathematics"
chapter: "Trigonometric Ratios & Identities"
title: "Trigonometric Ratios of Allied Angles and Periodicity - Deck 1: Foundations & Allied Angles"
description: "Core definitions, circular coordinates, ASTC quadrant rules, and allied angle reduction formulas for negative and vertical/horizontal axis angles."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [allied-angles, circular-definition, quadrant-signs]
- **Source:** public/openlearn/content/jee/mathematics/trigonometric-ratios-identities/allied-angles-periodicity.md

**Front:** What are **allied angles** in trigonometry and how are they related to a given angle $\theta$?

**Hint:** Think about angles whose sum or difference with $\theta$ is a multiple of $90^\circ$ or $\frac{\pi}{2}$ radians.

**Solution:**
**Answer:** Allied angles are angles whose sum or difference with a given angle $\theta$ is either $0$ or an integral multiple of $90^\circ$ ($\frac{\pi}{2}$ radians), such as $-\theta$, $90^\circ \pm \theta$, $180^\circ \pm \theta$, $270^\circ \pm \theta$, and $360^\circ \pm \theta$. They allow reducing any real angle to an acute angle between $0^\circ$ and $90^\circ$.

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [circular-definition, unit-circle, coordinates]
- **Source:** public/openlearn/content/jee/mathematics/trigonometric-ratios-identities/allied-angles-periodicity.md
- **Asset:** assets/unit-circle-sine-cosine.webp

**Front:** Using a circle of radius $r$ centered at the origin with a point $P(x, y)$ on the terminal ray at angle $\theta$, what are the circular definitions of $\sin\theta$ and $\cos\theta$?

**Hint:** Relate the coordinates $(x, y)$ and radius vector $r = OP$ to right-triangle ratios.

**Solution:**
**Answer:** The circular definitions are $\sin\theta = \frac{y}{r}$ and $\cos\theta = \frac{x}{r}$. All other trigonometric ratios are derived from these two coordinates and the radius $r > 0$.

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [astc-rule, quadrants, trigonometric-signs]
- **Source:** public/openlearn/content/jee/mathematics/trigonometric-ratios-identities/allied-angles-periodicity.md
- **Asset:** assets/astc-quadrant-signs.webp

**Front:** State the standard memory phrase for positive trigonometric ratios across the four quadrants and identify which ratios are positive in Quadrant II.

**Hint:** Think of the phrase starting with "All Students...".

**Solution:**
**Answer:** The memory phrase is "All Students Take Coffee" (Quadrant I: All positive; Quadrant II: $\sin$ and $\operatorname{cosec}$ positive; Quadrant III: $\tan$ and $\cot$ positive; Quadrant IV: $\cos$ and $\sec$ positive). In Quadrant II, only sine and cosecant are positive.

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [negative-angles, even-odd-functions, allied-angles]
- **Source:** public/openlearn/content/jee/mathematics/trigonometric-ratios-identities/allied-angles-periodicity.md

**Front:** What are the trigonometric ratios of negative angles $(-\theta)$ for sine, cosine, and tangent? Which of these functions are **even** and which are **odd**?

**Hint:** Reflecting $P(x, y)$ across the $x$-axis gives $(x, -y)$. Cosine is even; sine and tangent are odd.

**Solution:**
**Answer:** The formulas are $\sin(-\theta) = -\sin\theta$, $\cos(-\theta) = \cos\theta$, and $\tan(-\theta) = -\tan\theta$. Cosine and secant are **even** functions (absorbing the minus sign), while sine, cosecant, tangent, and cotangent are **odd** functions.

## Card 5
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [negative-angles, proof, coordinate-geometry]
- **Source:** public/openlearn/content/jee/mathematics/trigonometric-ratios-identities/allied-angles-periodicity.md

**Front:** Outline the geometric derivation for $\sin(-\theta) = -\sin\theta$ using circular coordinates.

**Hint:** Consider the point $P(x, y)$ at angle $\theta$ and its reflection $P'(x, -y)$ at angle $-\theta$ across the $x$-axis.

**Solution:**
**Answer:** 
1. Let $P(x, y)$ lie on circle radius $r$ at angle $\theta$, so $\sin\theta = \frac{y}{r}$.
2. Reflecting across the $x$-axis gives $P'(x, -y)$ at angle $-\theta$, with $y$-coordinate $-y$.
3. Applying the circular definition: $\sin(-\theta) = \frac{-y}{r} = -\left(\frac{y}{r}\right) = -\sin\theta$.

## Card 6
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [allied-angles, complementary-angles, 90-minus-theta]
- **Source:** public/openlearn/content/jee/mathematics/trigonometric-ratios-identities/allied-angles-periodicity.md

**Front:** What are the allied angle reduction formulas for $(90^\circ - \theta)$ in terms of co-functions?

**Hint:** These are the standard complementary angle formulas from right-angled triangles.

**Solution:**
**Answer:** 
$\sin(90^\circ - \theta) = \cos\theta$, $\cos(90^\circ - \theta) = \sin\theta$, $\tan(90^\circ - \theta) = \cot\theta$, $\cot(90^\circ - \theta) = \tan\theta$, $\sec(90^\circ - \theta) = \operatorname{cosec}\theta$, and $\operatorname{cosec}(90^\circ - \theta) = \sec\theta$.

## Card 7
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [90-plus-theta, coordinate-geometry, reflection]
- **Source:** public/openlearn/content/jee/mathematics/trigonometric-ratios-identities/allied-angles-periodicity.md

**Front:** Derive $\sin(90^\circ + \theta) = \cos\theta$ and $\cos(90^\circ + \theta) = -\sin\theta$ using coordinate transformations.

**Hint:** Rotate $P(x, y)$ by $90^\circ$ anticlockwise to Quadrant II, yielding coordinates $(-y, x)$.

**Solution:**
**Answer:**
1. A $90^\circ$ anticlockwise rotation maps $P(x, y)$ to $P'(-y, x)$ in Quadrant II at angle $90^\circ + \theta$.
2. Here, the new $x$-coordinate is $-y$ and new $y$-coordinate is $x$, with radius $r$.
3. $\sin(90^\circ + \theta) = \frac{x}{r} = \cos\theta$; $\cos(90^\circ + \theta) = \frac{-y}{r} = -\sin\theta$.

## Card 8
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [allied-angles, 180-minus-theta, quadrant-2]
- **Source:** public/openlearn/content/jee/mathematics/trigonometric-ratios-identities/allied-angles-periodicity.md

**Front:** State the allied angle reduction formulas for $(180^\circ - \theta)$ (Quadrant II).

**Hint:** Sine remains positive in Quadrant II; cosine and tangent become negative.

**Solution:**
**Answer:** 
$\sin(180^\circ - \theta) = \sin\theta$, $\cos(180^\circ - \theta) = -\cos\theta$, and $\tan(180^\circ - \theta) = -\tan\theta$ (with corresponding reciprocals for $\operatorname{cosec}$, $\sec$, and $\cot$).

## Card 9
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [allied-angles, 180-plus-theta, quadrant-3]
- **Source:** public/openlearn/content/jee/mathematics/trigonometric-ratios-identities/allied-angles-periodicity.md

**Front:** State the allied angle reduction formulas for $(180^\circ + \theta)$ (Quadrant III).

**Hint:** In Quadrant III, only tangent and cotangent are positive. Both sine and cosine are negative.

**Solution:**
**Answer:** 
$\sin(180^\circ + \theta) = -\sin\theta$, $\cos(180^\circ + \theta) = -\cos\theta$, and $\tan(180^\circ + \theta) = \tan\theta$.

## Card 10
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [allied-angles, 270-minus-theta, quadrant-3]
- **Source:** public/openlearn/content/jee/mathematics/trigonometric-ratios-identities/allied-angles-periodicity.md

**Front:** What are the trigonometric reduction formulas for $(270^\circ - \theta)$? Do the functions change to their co-functions?

**Hint:** $270^\circ$ is an odd multiple of $90^\circ$ (vertical axis), so co-functions apply, and both $\sin$ and $\cos$ are negative in Quadrant III.

**Solution:**
**Answer:** 
$\sin(270^\circ - \theta) = -\cos\theta$, $\cos(270^\circ - \theta) = -\sin\theta$, and $\tan(270^\circ - \theta) = \cot\theta$. Yes, because the angle is measured from the vertical axis ($270^\circ$), ratios switch to their co-functions.

## Card 11
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [allied-angles, 270-plus-theta, quadrant-4]
- **Source:** public/openlearn/content/jee/mathematics/trigonometric-ratios-identities/allied-angles-periodicity.md

**Front:** State the reduction formulas for $(270^\circ + \theta)$ (Quadrant IV) for sine, cosine, and tangent.

**Hint:** In Quadrant IV, cosine is positive, while sine and tangent are negative; co-functions apply due to $270^\circ$.

**Solution:**
**Answer:** 
$\sin(270^\circ + \theta) = -\cos\theta$, $\cos(270^\circ + \theta) = \sin\theta$, and $\tan(270^\circ + \theta) = -\cot\theta$.

## Card 12
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [allied-angles, 360-minus-theta, quadrant-4]
- **Source:** public/openlearn/content/jee/mathematics/trigonometric-ratios-identities/allied-angles-periodicity.md

**Front:** How do trigonometric ratios of $(360^\circ - \theta)$ relate to those of negative angles $(-\theta)$?

**Hint:** A full rotation of $360^\circ$ brings the terminal ray to the exact same position as $-\theta$ in Quadrant IV.

**Solution:**
**Answer:** 
$\sin(360^\circ - \theta) = -\sin\theta = \sin(-\theta)$, $\cos(360^\circ - \theta) = \cos\theta = \cos(-\theta)$, and $\tan(360^\circ - \theta) = -\tan\theta = \tan(-\theta)$.

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [evaluation, allied-angles, example]
- **Source:** public/openlearn/content/jee/mathematics/trigonometric-ratios-identities/allied-angles-periodicity.md

**Front:** Evaluate $\sin(120^\circ)$ using two different allied angle decompositions ($90^\circ + 30^\circ$ and $180^\circ - 60^\circ$).

**Hint:** Apply co-function rules for $90^\circ+$ and quadrant sign rules for $180^\circ-$.

**Solution:**
**Answer:** 
1. Using $90^\circ + 30^\circ$: $\sin(90^\circ + 30^\circ) = \cos 30^\circ = \frac{\sqrt{3}}{2}$.
2. Using $180^\circ - 60^\circ$: $\sin(180^\circ - 60^\circ) = \sin 60^\circ = \frac{\sqrt{3}}{2}$. Both methods yield $\frac{\sqrt{3}}{2}$.

## Card 14
- **Type:** application
- **Difficulty:** medium
- **Tags:** [evaluation, quadrant-3, allied-angles]
- **Source:** public/openlearn/content/jee/mathematics/trigonometric-ratios-identities/allied-angles-periodicity.md

**Front:** Evaluate $\sin(210^\circ)$ and $\cos(240^\circ)$ by expressing them in terms of $180^\circ + \theta$.

**Hint:** Both angles are in Quadrant III, where sine and cosine are negative.

**Solution:**
**Answer:** 
1. $\sin(210^\circ) = \sin(180^\circ + 30^\circ) = -\sin 30^\circ = -\frac{1}{2}$.
2. $\cos(240^\circ) = \cos(180^\circ + 60^\circ) = -\cos 60^\circ = -\frac{1}{2}$.

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [rule-1, rule-2, horizontal-vs-vertical-axis]
- **Source:** public/openlearn/content/jee/mathematics/trigonometric-ratios-identities/allied-angles-periodicity.md

**Front:** Explain the difference between Rule-1 (Ratio Change) when reducing about horizontal axis multiples ($180^\circ, 360^\circ$) versus vertical axis multiples ($90^\circ, 270^\circ$).

**Hint:** Think about whether the trigonometric ratio changes to its co-function or stays the same.

**Solution:**
**Answer:** 
- **Horizontal axis ($180^\circ \pm \theta, 360^\circ \pm \theta$):** Even multiples of $90^\circ$; the trigonometric ratio remains **unchanged** (sin stays sin, cos stays cos).
- **Vertical axis ($90^\circ \pm \theta, 270^\circ \pm \theta$):** Odd multiples of $90^\circ$; the trigonometric ratio **switches** to its complementary co-function ($\sin \leftrightarrow \cos$, $\tan \leftrightarrow \cot$).

## Card 16
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [sign-rules, original-ratio, quadrant-sign]
- **Source:** public/openlearn/content/jee/mathematics/trigonometric-ratios-identities/allied-angles-periodicity.md

**Front:** When applying Rule-2 for allied angle reduction, should the sign (+ or −) be determined using the **original** trigonometric function or the **converted** co-function? Give an example.

**Hint:** Consider $\cos(90^\circ + \theta)$.

**Solution:**
**Answer:** The sign must always be determined from the **original** trigonometric function in that quadrant. 
Example: For $\cos(90^\circ + \theta)$, the converted ratio is $\sin\theta$, but we assign a minus sign because the original function $\cos$ is negative in Quadrant II, giving $-\sin\theta$ (not $+\sin\theta$).

## Card 17
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistake, sign-error, allied-angles]
- **Source:** public/openlearn/content/jee/mathematics/trigonometric-ratios-identities/allied-angles-periodicity.md

**Front:** Identify the error in the following simplification: $\tan(270^\circ - \theta) = -\cot\theta$. Why is it incorrect?

**Hint:** Check the sign of $\tan$ in Quadrant III ($270^\circ - \theta$).

**Solution:**
**Answer:** 
The error is the minus sign. In Quadrant III ($270^\circ - \theta$), both sine and cosine are negative, making their ratio ($\tan$) **positive**. Therefore, $\tan(270^\circ - \theta) = +\cot\theta$, not $-\cot\theta$.

## Card 18
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [unit-circle, geometry, coordinates, asset]
- **Source:** public/openlearn/content/jee/mathematics/trigonometric-ratios-identities/allied-angles-periodicity.md
- **Asset:** assets/unit-circle-sine-cosine.webp

**Front:** Referring to the unit circle diagram (`assets/unit-circle-sine-cosine.webp`), how do the $x$ and $y$ coordinates of point $P$ represent $\cos\theta$ and $\sin\theta$ when the radius $r = 1$?

**Hint:** Use right-triangle trigonometry on the unit circle where hypotenuse is 1.

**Solution:**
**Answer:** When radius $r = 1$ (unit circle), $\cos\theta = \frac{x}{1} = x$ (the horizontal $x$-coordinate) and $\sin\theta = \frac{y}{1} = y$ (the vertical $y$-coordinate). Thus, any point on the unit circle is given by $(\cos\theta, \sin\theta)$.

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [astc-diagram, quadrants, asset]
- **Source:** public/openlearn/content/jee/mathematics/trigonometric-ratios-identities/allied-angles-periodicity.md
- **Asset:** assets/astc-quadrant-signs.webp

**Front:** Based on the ASTC quadrant sign diagram (`assets/astc-quadrant-signs.webp`), which trigonometric ratios are positive in Quadrant IV, and what are their respective co-ratios?

**Hint:** Quadrant IV corresponds to angle ranges $270^\circ$ to $360^\circ$ (or $-\theta$).

**Solution:**
**Answer:** In Quadrant IV, **cosine** ($\cos\theta$) and **secant** ($\sec\theta$) are positive, while all other ratios are negative. Their respective co-functions (via vertical axis reductions like $270^\circ + \theta$) are sine and cosecant.

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-derivative, allied-angles, evaluation]
- **Source:** public/openlearn/content/jee/mathematics/trigonometric-ratios-identities/allied-angles-periodicity.quiz.json

**Front:** What is the exact evaluated value of $\tan(-120^\circ)$ using allied angle properties?

**Hint:** Use the odd function property $\tan(-\theta) = -\tan\theta$ followed by $180^\circ - 60^\circ$.

**Solution:**
**Answer:** 
1. Use odd function property: $\tan(-120^\circ) = -\tan(120^\circ)$.
2. Express $120^\circ$ as $180^\circ - 60^\circ$: $\tan(180^\circ - 60^\circ) = -\tan 60^\circ = -\sqrt{3}$.
3. Multiply by the outer minus sign: $-(-\sqrt{3}) = \sqrt{3}$.
