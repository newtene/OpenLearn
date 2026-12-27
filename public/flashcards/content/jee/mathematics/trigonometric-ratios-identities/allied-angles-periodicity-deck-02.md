---
deckId: "jee-mathematics-trigonometric-ratios-identities-allied-angles-periodicity-deck-02"
lessonId: "jee-mathematics-trigonometric-ratios-identities-allied-angles-periodicity"
subject: "Mathematics"
chapter: "Trigonometric Ratios & Identities"
title: "Trigonometric Ratios of Allied Angles and Periodicity - Deck 2: Supplementary Angles & Periodicity"
description: "Supplementary angle cancellation identities, periodic reduction for large degree and radian angles, and JEE trigonometric sign analysis."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [supplementary-angles, definitions, allied-angles]
- **Source:** public/openlearn/content/jee/mathematics/trigonometric-ratios-identities/allied-angles-periodicity.md

**Front:** What defines **supplementary angles** $\alpha$ and $\beta$, and what are their fundamental cosine and tangent sum relationships?

**Hint:** Two angles are supplementary if their sum is $180^\circ$ ($\pi$ radians).

**Solution:**
**Answer:** Two angles $\alpha$ and $\beta$ are supplementary if $\alpha + \beta = 180^\circ$ ($\pi$ radians). Their key sum identities are $\cos\alpha + \cos\beta = 0$ and $\tan\alpha + \tan\beta = 0$ (provided neither is an odd multiple of $90^\circ$).

## Card 2
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [supplementary-angles, proof, cosine-sum]
- **Source:** public/openlearn/content/jee/mathematics/trigonometric-ratios-identities/allied-angles-periodicity.md

**Front:** Prove that if $\alpha + \beta = 180^\circ$, then $\cos\alpha + \cos\beta = 0$.

**Hint:** Write $\alpha = 180^\circ - \beta$ and apply the allied angle formula for $\cos(180^\circ - \beta)$.

**Solution:**
**Answer:**
1. Since $\alpha = 180^\circ - \beta$, substitute into $\cos\alpha$: $\cos(180^\circ - \beta)$.
2. By the allied angle reduction for Quadrant II, $\cos(180^\circ - \beta) = -\cos\beta$.
3. Therefore, $\cos\alpha = -\cos\beta$, which rearranges to $\cos\alpha + \cos\beta = 0$.

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [periodicity, periodic-function, fundamental-period]
- **Source:** public/openlearn/content/jee/mathematics/trigonometric-ratios-identities/allied-angles-periodicity.md

**Front:** What is the formal definition of a **periodic function** $f(x)$ with fundamental period $T > 0$?

**Hint:** $T$ is the smallest positive real number such that $f(x + T) = f(x)$ for all $x$ in the domain.

**Solution:**
**Answer:** A function $f(x)$ is periodic with fundamental period $T > 0$ if $T$ is the smallest positive real number for which $f(x + T) = f(x)$ for all $x$ in the domain of $f$. Consequently, $f(x + nT) = f(x)$ for any integer $n \in \mathbb{Z}$.

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [periodicity, sine-cosine, fundamental-period]
- **Source:** public/openlearn/content/jee/mathematics/trigonometric-ratios-identities/allied-angles-periodicity.md

**Front:** What are the fundamental periods of $\sin x$ ($\cos x$) and $\tan x$ ($\cot x$) respectively? Write their periodicity reduction formulas.

**Hint:** Sine and cosine repeat every $2\pi$ ($360^\circ$); tangent and cotangent repeat every $\pi$ ($180^\circ$).

**Solution:**
**Answer:** 
- For $\sin x$ and $\cos x$, the fundamental period is $2\pi$ ($360^\circ$): $\sin(2n\pi + \theta) = \sin\theta$ and $\cos(2n\pi + \theta) = \cos\theta$ ($n \in \mathbb{Z}$).
- For $\tan x$ and $\cot x$, the fundamental period is $\pi$ ($180^\circ$): $\tan(n\pi + \theta) = \tan\theta$ ($n \in \mathbb{Z}$).

## Card 5
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [tangent-periodicity, proof, half-period]
- **Source:** public/openlearn/content/jee/mathematics/trigonometric-ratios-identities/allied-angles-periodicity.md

**Front:** Explain why the fundamental period of $\tan x$ is $\pi$ instead of $2\pi$.

**Hint:** Express $\tan(\pi + \theta)$ as the ratio of sine and cosine at $\pi + \theta$.

**Solution:**
**Answer:** 
$$\tan(\pi + \theta) = \frac{\sin(\pi + \theta)}{\cos(\pi + \theta)} = \frac{-\sin\theta}{-\cos\theta} = \frac{\sin\theta}{\cos\theta} = \tan\theta$$
Since both numerator and denominator reverse sign when adding $\pi$, their ratio remains unchanged, making $\pi$ the fundamental period.

## Card 6
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [graphs, periodicity, sine-cosine, asset]
- **Source:** public/openlearn/content/jee/mathematics/trigonometric-ratios-identities/allied-angles-periodicity.md
- **Asset:** content/jee/mathematics/functions/assets/sine-cosine-period.webp

**Front:** Referring to the sine and cosine one-period graph (`content/jee/mathematics/functions/assets/sine-cosine-period.webp`), over what interval is one complete wave cycle completed, and what is its range?

**Hint:** Check the horizontal span from $0$ to $2\pi$ and vertical bounds.

**Solution:**
**Answer:** One complete wave cycle of $\sin x$ and $\cos x$ is completed over the interval $[0, 2\pi]$ (length $2\pi$). The range of both functions over this interval (and globally) is $[-1, 1]$.

## Card 7
- **Type:** application
- **Difficulty:** medium
- **Tags:** [radian-reduction, periodicity, example]
- **Source:** public/openlearn/content/jee/mathematics/trigonometric-ratios-identities/allied-angles-periodicity.md

**Front:** Evaluate $\sin\left(\frac{31\pi}{3}\right)$ using periodicity reduction.

**Hint:** Write $\frac{31\pi}{3}$ as a multiple of $2\pi$ plus a remainder. Note that $31 = 10 \times 3 + 1$.

**Solution:**
**Answer:** 
$$\frac{31\pi}{3} = \frac{30\pi + \pi}{3} = 10\pi + \frac{\pi}{3} = 5(2\pi) + \frac{\pi}{3}$$
Since the period of $\sin x$ is $2\pi$:
$$\sin\left(\frac{31\pi}{3}\right) = \sin\left(10\pi + \frac{\pi}{3}\right) = \sin\frac{\pi}{3} = \frac{\sqrt{3}}{2}$$

## Card 8
- **Type:** application
- **Difficulty:** medium
- **Tags:** [degree-reduction, negative-angles, example]
- **Source:** public/openlearn/content/jee/mathematics/trigonometric-ratios-identities/allied-angles-periodicity.md

**Front:** Evaluate $\cos(-1710^\circ)$ using angle periodicity.

**Hint:** Add multiples of $360^\circ$ until the angle lies in $[0^\circ, 360^\circ)$. Note that $5 \times 360^\circ = 1800^\circ$.

**Solution:**
**Answer:** 
$$\cos(-1710^\circ) = \cos(-1710^\circ + 5 \times 360^\circ) = \cos(-1710^\circ + 1800^\circ) = \cos 90^\circ = 0$$

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [tangent-reduction, radian-angles, periodicity]
- **Source:** public/openlearn/content/jee/mathematics/trigonometric-ratios-identities/allied-angles-periodicity.md

**Front:** Evaluate $\tan\left(\frac{19\pi}{3}\right)$.

**Hint:** Use the period $\pi$ for tangent. Write $\frac{19\pi}{3} = 6\pi + \frac{\pi}{3}$.

**Solution:**
**Answer:** 
$$\tan\left(\frac{19\pi}{3}\right) = \tan\left(6\pi + \frac{\pi}{3}\right) = \tan\frac{\pi}{3} = \sqrt{3}$$

## Card 10
- **Type:** application
- **Difficulty:** hard
- **Tags:** [radian-signs, jee-level, sine-ratio]
- **Source:** public/openlearn/content/jee/mathematics/trigonometric-ratios-identities/allied-angles-periodicity.md

**Front:** Determine whether the expression $\frac{\sin 4}{\sin 6}$ is positive or negative (note that $4$ and $6$ are in radians).

**Hint:** Use $1\text{ radian} \approx 57.2^\circ$ to estimate $4^c \approx 228^\circ$ and $6^c \approx 342^\circ$, then find their quadrants.

**Solution:**
**Answer:** 
- $4^c \approx 4 \times 57^\circ = 228^\circ$ (Quadrant III), so $\sin 4 = \sin(180^\circ + 48^\circ) = -\sin 48^\circ < 0$.
- $6^c \approx 6 \times 57^\circ = 342^\circ$ (Quadrant IV), so $\sin 6 = \sin(360^\circ - 18^\circ) = -\sin 18^\circ < 0$.
- Their ratio $\frac{\text{negative}}{\text{negative}} > 0$, so the expression is **positive**.

## Card 11
- **Type:** application
- **Difficulty:** hard
- **Tags:** [summation, supplementary-angles, cosine-series]
- **Source:** public/openlearn/content/jee/mathematics/trigonometric-ratios-identities/allied-angles-periodicity.md

**Front:** Evaluate the trigonometric sum: $\cos 10^\circ + \cos 20^\circ + \cos 30^\circ + \dots + \cos 170^\circ$.

**Hint:** Group terms into supplementary pairs from opposite ends ($\cos 10^\circ + \cos 170^\circ$, etc.) and evaluate the middle term $\cos 90^\circ$.

**Solution:**
**Answer:** 
1. Group pairs: $(\cos 10^\circ + \cos 170^\circ) + (\cos 20^\circ + \cos 160^\circ) + \dots + (\cos 80^\circ + \cos 100^\circ) + \cos 90^\circ$.
2. Each pair sums to $0$ because $\alpha + \beta = 180^\circ \implies \cos\alpha + \cos\beta = 0$.
3. The middle term $\cos 90^\circ = 0$. Total sum = $0$.

## Card 12
- **Type:** application
- **Difficulty:** hard
- **Tags:** [summation, tangent-series, rational-multiples]
- **Source:** public/openlearn/content/jee/mathematics/trigonometric-ratios-identities/allied-angles-periodicity.md

**Front:** Evaluate the sum: $\tan\frac{\pi}{11} + \tan\frac{2\pi}{11} + \tan\frac{4\pi}{11} + \tan\frac{7\pi}{11} + \tan\frac{9\pi}{11} + \tan\frac{10\pi}{11}$.

**Hint:** Pair angles whose numerators sum to $11$, yielding $\pi$ radians.

**Solution:**
**Answer:** 
1. Pair terms: $\left(\tan\frac{\pi}{11} + \tan\frac{10\pi}{11}\right) + \left(\tan\frac{2\pi}{11} + \tan\frac{9\pi}{11}\right) + \left(\tan\frac{4\pi}{11} + \tan\frac{7\pi}{11}\right)$.
2. Each pair sums to $\pi$, so $\tan\alpha + \tan(\pi - \alpha) = 0$.
3. Each bracket equals $0$, so the entire sum is $0$.

## Card 13
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistake, period-drop, odd-multiple-trap]
- **Source:** public/openlearn/content/jee/mathematics/trigonometric-ratios-identities/allied-angles-periodicity.md

**Front:** Explain why writing $\sin\left(\frac{27\pi}{2}\right) = \sin\left(12\pi + \frac{3\pi}{2}\right) = \sin\frac{3\pi}{2}$ is correct, but directly dropping an **odd** multiple of $\pi$ like $\sin(9\pi + \theta) = \sin\theta$ is **incorrect**.

**Hint:** Sine and cosine have fundamental period $2\pi$ (even multiples of $\pi$), not $\pi$.

**Solution:**
**Answer:** 
The fundamental period of $\sin x$ is $2\pi$. You can only directly drop *even* multiples of $\pi$ (like $12\pi$). For odd multiples of $\pi$, write $9\pi + \theta = 8\pi + (\pi + \theta)$, giving $\sin(\pi + \theta) = -\sin\theta$. Directly dropping an odd multiple of $\pi$ misses the sign flip.

## Card 14
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistake, radian-degree-confusion]
- **Source:** public/openlearn/content/jee/mathematics/trigonometric-ratios-identities/allied-angles-periodicity.md

**Front:** What is the critical pitfall when evaluating expressions like $\cos 1$ versus $\cos 1^\circ$?

**Hint:** Check whether the number without a symbol is degrees or radians.

**Solution:**
**Answer:** A number without a degree symbol (like $\cos 1$) is in **radians**, where $1\text{ radian} \approx 57.3^\circ$ (Quadrant I). Treating it as $1^\circ$ completely alters the evaluated quadrant, sign, and numerical value.

## Card 15
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [summary-table, periodicity, domains]
- **Source:** public/openlearn/content/jee/mathematics/trigonometric-ratios-identities/allied-angles-periodicity.md

**Front:** What are the domain restrictions for $\tan x$ and $\cot x$ due to periodicity and division by zero?

**Hint:** Where does $\cos x = 0$ or $\sin x = 0$?

**Solution:**
**Answer:** 
- $\tan x = \frac{\sin x}{\cos x}$ is undefined when $\cos x = 0$, giving domain $\mathbb{R} - \{(2n+1)\frac{\pi}{2} : n \in \mathbb{Z}\}$.
- $\cot x = \frac{\cos x}{\sin x}$ is undefined when $\sin x = 0$, giving domain $\mathbb{R} - \{n\pi : n \in \mathbb{Z}\}$.

## Card 16
- **Type:** application
- **Difficulty:** medium
- **Tags:** [drill, evaluation, multiple-functions]
- **Source:** public/openlearn/content/jee/mathematics/trigonometric-ratios-identities/allied-angles-periodicity.md

**Front:** Evaluate $\operatorname{cosec}(-1410^\circ)$ using period reduction.

**Hint:** Add $4 \times 360^\circ = 1440^\circ$ to $-1410^\circ$.

**Solution:**
**Answer:** 
$$\operatorname{cosec}(-1410^\circ) = \operatorname{cosec}(-1410^\circ + 1440^\circ) = \operatorname{cosec} 30^\circ = 2$$

## Card 17
- **Type:** application
- **Difficulty:** medium
- **Tags:** [drill, cotangent, radian-reduction]
- **Source:** public/openlearn/content/jee/mathematics/trigonometric-ratios-identities/allied-angles-periodicity.md

**Front:** Evaluate $\cot\left(-\frac{15\pi}{4}\right)$ using the period of cotangent.

**Hint:** Add $4\pi = \frac{16\pi}{4}$ (period of cotangent is $\pi$).

**Solution:**
**Answer:** 
$$\cot\left(-\frac{15\pi}{4}\right) = \cot\left(-\frac{15\pi}{4} + 4\pi\right) = \cot\frac{\pi}{4} = 1$$

## Card 18
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-derivative, combined-evaluation]
- **Source:** public/openlearn/content/jee/mathematics/trigonometric-ratios-identities/allied-angles-periodicity.quiz.json

**Front:** Find the exact value of $\operatorname{cosec}(-1410^\circ) + \cot\left(-\frac{15\pi}{4}\right)$.

**Hint:** Use Cards 16 and 17 results and add them.

**Solution:**
**Answer:** 
1. $\operatorname{cosec}(-1410^\circ) = 2$.
2. $\cot\left(-\frac{15\pi}{4}\right) = 1$.
3. Their sum is $2 + 1 = 3$.

## Card 19
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [quiz-derivative, complex-evaluation]
- **Source:** public/openlearn/content/jee/mathematics/trigonometric-ratios-identities/allied-angles-periodicity.quiz.json

**Front:** Evaluate the expression: $\sin\left(\frac{31\pi}{3}\right) \cdot \tan\left(\frac{19\pi}{3}\right) - \cos(-1710^\circ)$.

**Hint:** Compute each term separately: $\sin\left(\frac{31\pi}{3}\right) = \frac{\sqrt{3}}{2}$, $\tan\left(\frac{19\pi}{3}\right) = \sqrt{3}$, $\cos(-1710^\circ) = 0$.

**Solution:**
**Answer:** 
1. First term product: $\frac{\sqrt{3}}{2} \times \sqrt{3} = \frac{3}{2}$.
2. Second term: $\cos(-1710^\circ) = 0$.
3. Difference: $\frac{3}{2} - 0 = \frac{3}{2}$.

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [quiz-derivative, supplementary-sum]
- **Source:** public/openlearn/content/jee/mathematics/trigonometric-ratios-identities/allied-angles-periodicity.quiz.json

**Front:** What is the exact value of $\cos 0^\circ + \cos\frac{\pi}{7} + \cos\frac{2\pi}{7} + \cos\frac{3\pi}{7} + \cos\frac{4\pi}{7} + \cos\frac{5\pi}{7} + \cos\frac{6\pi}{7}$?

**Hint:** Notice that $\cos 0^\circ = 1$ and the remaining six terms form supplementary pairs summing to $0$.

**Solution:**
**Answer:** 
1. Supplementary pairs $\left(\cos\frac{\pi}{7} + \cos\frac{6\pi}{7}\right)$, $\left(\cos\frac{2\pi}{7} + \cos\frac{5\pi}{7}\right)$, and $\left(\cos\frac{3\pi}{7} + \cos\frac{4\pi}{7}\right)$ each equal $0$.
2. The leading term $\cos 0^\circ = 1$.
3. Total sum = $1 + 0 = 1$.
