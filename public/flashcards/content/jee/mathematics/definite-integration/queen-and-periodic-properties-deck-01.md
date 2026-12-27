---
deckId: "jee-mathematics-definite-integration-queen-and-periodic-properties-deck-01"
lessonId: "jee-mathematics-definite-integration-queen-and-periodic-properties"
title: "Queen Property and Periodic Functions Deck 1"
subject: "Mathematics"
chapter: "Definite Integration"
description: "Core concepts, symmetry properties, half-interval reductions, and fundamental periodic integral identities."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [queen-property, symmetry, fundamentals]
- **Source:** queen-and-periodic-properties.md

**Front:** What is the primary operational purpose of Property P-6, commonly known as the Queen Property, when evaluating definite integrals of the form $\int_0^{2a} f(x)\,dx$?
**Hint:** Think about folding an interval in half and pairing mirror-image points.
**Solution:**
**Answer:** 
1. The Queen Property splits the interval $[0, 2a]$ at its midpoint $a$ into $\int_0^a f(x)\,dx + \int_a^{2a} f(x)\,dx$.
2. By substituting $x = 2a - t$ in the second integral, it pairs every point $x$ in $[0, a]$ with its mirror image $2a - x$ in $[a, 2a]$.
3. It allows us to combine the two integrals into a single integral over $[0, a]$: $\int_0^{2a} f(x)\,dx = \int_0^a \bigl(f(x) + f(2a - x)\bigr)\,dx$.

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [queen-property, symmetry, formulas]
- **Source:** queen-and-periodic-properties.md

**Front:** State the standard formula for the Queen Property of definite integrals over $[0, 2a]$.
**Hint:** Express $\int_0^{2a} f(x)\,dx$ as an integral over $[0, a]$ involving $f(x)$ and $f(2a - x)$.
**Solution:**
**Answer:** 
1. The general Queen Property formula is:
$$\int_0^{2a} f(x)\,dx = \int_0^a \bigl(f(x) + f(2a - x)\bigr)\,dx$$
2. It simplifies complex integrals over symmetric limits by folding the upper half of the interval back onto the lower half.

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [queen-property, anti-symmetry, shortcuts]
- **Source:** queen-and-periodic-properties.md

**Front:** What does the Queen Property yield immediately when the integrand satisfies the anti-symmetry condition $f(2a - x) = -f(x)$?
**Hint:** Consider what happens when you sum $f(x)$ and its mirror image $-f(x)$.
**Solution:**
**Answer:** 
1. Substitute $f(2a - x) = -f(x)$ into the Queen Property formula: $\int_0^a \bigl(f(x) - f(x)\bigr)\,dx$.
2. The integrand inside the integral becomes identically zero.
3. Therefore, $\int_0^{2a} f(x)\,dx = 0$.

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [queen-property, symmetry, shortcuts]
- **Source:** queen-and-periodic-properties.md

**Front:** What does the Queen Property yield immediately when the integrand satisfies the symmetry condition $f(2a - x) = f(x)$?
**Hint:** Consider what happens when $f(2a - x)$ is replaced by $f(x)$ in the folded integral.
**Solution:**
**Answer:** 
1. Substitute $f(2a - x) = f(x)$ into the Queen Property formula: $\int_0^a \bigl(f(x) + f(x)\bigr)\,dx$.
2. This simplifies to $2\int_0^a f(x)\,dx$.
3. Thus, the integral over $[0, 2a]$ is reduced to twice the integral over the half-interval $[0, a]$.

## Card 5
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [queen-property, proofs, substitution]
- **Source:** queen-and-periodic-properties.md

**Front:** Outline the step-by-step proof of the Queen Property starting from interval splitting $\int_0^{2a} f(x)\,dx = \int_0^a f(x)\,dx + \int_a^{2a} f(x)\,dx$.
**Hint:** Substitute $x = a + t$ in the second integral, then apply the King Property.
**Solution:**
**Answer:** 
1. Split the interval: $\int_0^{2a} f(x)\,dx = \int_0^a f(x)\,dx + \int_a^{2a} f(x)\,dx$.
2. In the second integral, let $x = a + t$ (so $dx = dt$), changing limits from $[a, 2a]$ to $[0, a]$: $\int_0^a f(a + t)\,dt$.
3. Apply the King Property ($\int_0^a g(t)\,dt = \int_0^a g(a - t)\,dt$) to $f(a + t)$ to get $\int_0^a f(2a - x)\,dx$.
4. Combine to get $\int_0^{2a} f(x)\,dx = \int_0^a f(x)\,dx + \int_0^a f(2a - x)\,dx$.

## Card 6
- **Type:** application
- **Difficulty:** medium
- **Tags:** [queen-property, trigonometry, evaluation]
- **Source:** queen-and-periodic-properties.md

**Front:** Evaluate $\int_0^\pi \cot x \cos^2 x\,dx$ using the Queen Property.
**Hint:** Check $f(\pi - x)$ where $2a = \pi$.
**Solution:**
**Answer:** 
1. Let $f(x) = \cot x \cos^2 x$. Here $2a = \pi$, so $a = \frac{\pi}{2}$.
2. Test $f(\pi - x) = \cot(\pi - x)\cos^2(\pi - x) = (-\cot x)(-\cos x)^2 = -\cot x \cos^2 x = -f(x)$.
3. Since $f(\pi - x) = -f(x)$, by the anti-symmetric Queen Property, the integral evaluates directly to $0$.

## Card 7
- **Type:** application
- **Difficulty:** hard
- **Tags:** [queen-property, half-interval, trigonometric-substitution]
- **Source:** queen-and-periodic-properties.md

**Front:** How do you evaluate $I = \int_0^\pi \frac{dx}{1 + 3\cos^2 x}$ using the Queen Property and half-interval reduction?
**Hint:** Verify that $\cos^2(\pi - x) = \cos^2 x$, reduce the upper limit to $\frac{\pi}{2}$, and divide by $\cos^2 x$.
**Solution:**
**Answer:** 
1. Check symmetry: $f(\pi - x) = \frac{1}{1 + 3(-\cos x)^2} = f(x)$, so $I = 2\int_0^{\pi/2} \frac{dx}{1 + 3\cos^2 x}$.
2. Divide numerator and denominator by $\cos^2 x$ to get $2\int_0^{\pi/2} \frac{\sec^2 x}{4 + \tan^2 x}\,dx$.
3. Substitute $t = \tan x$ and evaluate the limit as $x \to \left(\frac{\pi}{2}\right)^-$ to obtain $\frac{\pi}{2}$.

## Card 8
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [periodic-functions, jack-property, definitions]
- **Source:** queen-and-periodic-properties.md

**Front:** What is the formal mathematical definition of a periodic function $f(x)$ with fundamental period $T > 0$?
**Hint:** What algebraic relation must $f(x+T)$ satisfy for all $x$ in the domain?
**Solution:**
**Answer:** 
1. A function $f(x)$ is periodic with period $T > 0$ if $f(x + T) = f(x)$ for all $x$ in its domain.
2. The smallest positive real number $T$ satisfying this relation is called the fundamental period.

## Card 9
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [periodic-functions, standard-periods, memory-items]
- **Source:** queen-and-periodic-properties.md

**Front:** What are the fundamental periods $T$ of $\sin x$, $\tan x$, $|\sin x|$, and $\{x\}$ (fractional part)?
**Hint:** Recall how frequently each function repeats its complete graph.
**Solution:**
**Answer:** 
1. $\sin x$ and $\cos x$: period $T = 2\pi$.
2. $\tan x$ and $\cot x$: period $T = \pi$.
3. $|\sin x|$ and $|\cos x|$: period $T = \pi$.
4. $\{x\}$ (fractional part): period $T = 1$.

## Card 10
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [periodic-integrals, identity-1, multiple-periods]
- **Source:** queen-and-periodic-properties.md

**Front:** State the periodic integral identity for integrating a function $f(x)$ with period $T$ from $0$ to $nT$, where $n \in \mathbb{I}$.
**Hint:** Tiling a floor of $n$ identical tiles of length $T$.
**Solution:**
**Answer:** 
1. The identity is:
$$\int_0^{nT} f(x)\,dx = n\int_0^T f(x)\,dx, \quad n \in \mathbb{I}$$
2. Integrating over $n$ full periods is equivalent to $n$ times the integral over a single fundamental period $[0, T]$.

## Card 11
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [periodic-integrals, identity-2, shift-invariance]
- **Source:** queen-and-periodic-properties.md

**Front:** State the shift-invariance property of periodic integrals over any single full period $[a, a + T]$.
**Hint:** The starting point $a$ does not change the area under one period.
**Solution:**
**Answer:** 
1. The identity is:
$$\int_a^{a+T} f(t)\,dt = \int_0^T f(t)\,dt$$
2. The integral of a periodic function over any interval of length equal to its period $T$ is independent of the lower limit $a$.

## Card 12
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [periodic-integrals, identity-4, limit-shift]
- **Source:** queen-and-periodic-properties.md

**Front:** State the simultaneous integer-period shift identity for limits $\int_{a+nT}^{b+nT} f(x)\,dx$, where $n \in \mathbb{I}$.
**Hint:** Shifting both limits by an integer number of periods $T$.
**Solution:**
**Answer:** 
1. The identity is:
$$\int_{a+nT}^{b+nT} f(x)\,dx = \int_a^b f(x)\,dx, \quad n \in \mathbb{I}$$
2. Adding an integer multiple of the period $T$ to both limits leaves the definite integral invariant.

## Card 13
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [periodic-integrals, identity-5, integer-bounds]
- **Source:** queen-and-periodic-properties.md

**Front:** State the periodic integration formula for bounds running between integer multiples of the period: $\int_{mT}^{nT} f(x)\,dx$, where $m, n \in \mathbb{I}$.
**Hint:** Difference between $n$ periods and $m$ periods from zero.
**Solution:**
**Answer:** 
1. The identity is:
$$\int_{mT}^{nT} f(x)\,dx = (n - m)\int_0^T f(x)\,dx, \quad n, m \in \mathbb{I}$$
2. Derived by writing $\int_{mT}^{nT} = \int_0^{nT} - \int_0^{mT}$ and applying Identity 1.

## Card 14
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [periodic-integrals, proofs, identity-5]
- **Source:** queen-and-periodic-properties.md

**Front:** Show the step-by-step derivation of the identity $\int_{mT}^{nT} f(x)\,dx = (n - m)\int_0^T f(x)\,dx$ for a $T$-periodic function $f$.
**Hint:** Use interval splitting $\int_a^b = \int_0^b - \int_0^a$ followed by Identity 1.
**Solution:**
**Answer:** 
1. Split the integral: $\int_{mT}^{nT} f(x)\,dx = \int_0^{nT} f(x)\,dx - \int_0^{mT} f(x)\,dx$.
2. Apply the multiple-period identity ($\int_0^{kT} f(x)\,dx = k\int_0^T f(x)\,dx$) to both terms:
$$\int_{mT}^{nT} f(x)\,dx = n\int_0^T f(x)\,dx - m\int_0^T f(x)\,dx$$
3. Factor out $\int_0^T f(x)\,dx$ to get $(n - m)\int_0^T f(x)\,dx$.

## Card 15
- **Type:** application
- **Difficulty:** medium
- **Tags:** [fractional-part, periodic-integrals, evaluation]
- **Source:** queen-and-periodic-properties.md

**Front:** Evaluate $I = \int_{-3}^5 e^{\{x\}}\,dx$, where $\{x\}$ is the fractional part function.
**Hint:** Identify the period of $e^{\{x\}}$ and apply the integer-multiple bounds identity.
**Solution:**
**Answer:** 
1. The function $e^{\{x\}}$ has period $T = 1$. The limits $-3$ and $5$ are integer multiples of $T = 1$.
2. Apply Identity 5 with $m = -3, n = 5$: $I = (5 - (-3))\int_0^1 e^{\{x\}}\,dx = 8\int_0^1 e^x\,dx$.
3. Evaluate $8[e^x]_0^1 = 8(e - 1)$.

## Card 16
- **Type:** application
- **Difficulty:** medium
- **Tags:** [absolute-value, periodic-integrals, cosine]
- **Source:** queen-and-periodic-properties.md

**Front:** Evaluate $I = \int_0^{4\pi} |\cos x|\,dx$ by determining the fundamental period of $|\cos x|$.
**Hint:** What is the fundamental period of $|\cos x|$? Is it $\pi$ or $2\pi$?
**Solution:**
**Answer:** 
1. $|\cos x|$ has fundamental period $T = \pi$ (since $|\cos(x+\pi)| = |-\cos x| = |\cos x|$).
2. Rewrite $4\pi$ as $4T$, so $I = 4\int_0^\pi |\cos x|\,dx$.
3. Split at $\frac{\pi}{2}$: $4\left(\int_0^{\pi/2} \cos x\,dx - \int_{\pi/2}^\pi \cos x\,dx\right) = 4(1 + 1) = 8$.

## Card 17
- **Type:** application
- **Difficulty:** hard
- **Tags:** [remainder-period, absolute-value, sine]
- **Source:** queen-and-periodic-properties.md

**Front:** How do you evaluate $I = \int_0^{16\pi/3} |\sin x|\,dx$ when the upper limit is not an integer multiple of the period $T = \pi$?
**Hint:** Separate $\frac{16\pi}{3}$ into $5\pi + \frac{\pi}{3}$ and split the integral.
**Solution:**
**Answer:** 
1. Write $\frac{16\pi}{3} = 5\pi + \frac{\pi}{3}$ where $T = \pi$.
2. Split into complete periods and remainder: $I = \int_0^{5\pi} |\sin x|\,dx + \int_{5\pi}^{5\pi + \pi/3} |\sin x|\,dx$.
3. Simplify using periodic shift identities: $5\int_0^\pi |\sin x|\,dx + \int_0^{\pi/3} |\sin x|\,dx = 5(2) + \left(1 - \frac{1}{2}\right) = \frac{21}{2}$.

## Card 18
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [greatest-integer, periodic-functions, interval-analysis]
- **Source:** queen-and-periodic-properties.md

**Front:** Outline the method for evaluating $\int_0^{2\pi} [\sin x + \cos x]\,dx$ where $[\cdot]$ is the greatest integer function.
**Hint:** Express $\sin x + \cos x$ as $\sqrt{2}\sin\left(x + \frac{\pi}{4}\right)$ and find where it crosses integers.
**Solution:**
**Answer:** 
1. Rewrite as $\sqrt{2}\sin\left(x + \frac{\pi}{4}\right)$, which has period $2\pi$ and ranges from $-\sqrt{2}$ to $\sqrt{2}$.
2. Determine subintervals of $[0, 2\pi]$ where $[\sin x + \cos x]$ takes constant integer values $\{-2, -1, 0, 1\}$.
3. Integrate each constant value over its corresponding subinterval length and sum the areas to get $-\pi$.

## Card 19
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, periodic-integrals, period-selection]
- **Source:** queen-and-periodic-properties.md

**Front:** What is the common student error when evaluating $\int_0^{4\pi} |\cos x|\,dx$ regarding its period, and what is the correct approach?
**Hint:** Confusing the period of $\cos x$ ($2\pi$) with the period of $|\cos x|$ ($\pi$).
**Solution:**
**Answer:** 
1. **Wrong:** Assuming $|\cos x|$ has period $2\pi$ and writing $\int_0^{4\pi} |\cos x|\,dx = 2\int_0^{2\pi} |\cos x|\,dx$, which makes sign-change analysis inside $[0, 2\pi]$ unnecessarily complicated.
2. **Right:** Recognize that $|\cos x|$ has fundamental period $T = \pi$, so $\int_0^{4\pi} |\cos x|\,dx = 4\int_0^\pi |\cos x|\,dx = 8$.

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-derivative, periodic-properties, evaluation]
- **Source:** queen-and-periodic-properties.md

**Front:** If $f(x)$ is periodic with period $3$ and $\int_0^3 f(x)\,dx = 4$, what is the value of $\int_{-6}^{12} f(x)\,dx$?
**Hint:** Use Identity 5 with $T = 3, m = -2, n = 4$.
**Solution:**
**Answer:** 
1. Identify the lower and upper limits as multiples of $T = 3$: $-6 = -2(3)$ ($m = -2$) and $12 = 4(3)$ ($n = 4$).
2. Apply Identity 5: $\int_{-2T}^{4T} f(x)\,dx = (4 - (-2))\int_0^3 f(x)\,dx = 6\int_0^3 f(x)\,dx$.
3. Substitute $\int_0^3 f(x)\,dx = 4$ to obtain $6 \times 4 = 24$.
