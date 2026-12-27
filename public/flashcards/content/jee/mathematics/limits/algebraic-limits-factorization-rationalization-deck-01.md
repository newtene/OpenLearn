---
deckId: "jee-mathematics-limits-algebraic-limits-factorization-rationalization-deck-01"
lessonId: "jee-mathematics-limits-algebraic-limits-factorization-rationalization"
title: "Algebraic Limits by Factorization and Rationalization Deck 1"
subject: "Mathematics"
chapter: "Limits"
description: "Comprehensive 20-card flashcard deck covering definitions, power factorization identities, standard power limits, polynomial factorization, single and double rationalization, indeterminate forms, traps, and worked examples."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [limits, indeterminate-forms, removable-discontinuity]
- **Source:** lesson notes introduction

**Front:** What does encountering an indeterminate form like $\frac{0}{0}$ when evaluating $\lim_{x \to a} f(x)$ geometrically signify about the function's graph?

**Hint:** Think about what happens at $x = a$ versus points arbitrarily close to $a$ when a pinhole exists on an otherwise continuous curve.

**Solution:**
**Answer:** It indicates a removable discontinuity (a hole) at $x = a$ where the function value is undefined or displaced, but the limit still exists because the curve approaches a consistent finite height from both sides.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [limits, domain, punctured-neighborhood]
- **Source:** lesson notes introduction

**Front:** Why is the condition $x \ne a$ strictly valid and crucial when manipulating algebraic expressions inside a limit $\lim_{x \to a} f(x)$?

**Hint:** Consider the definition of a limit and whether evaluating $\lim_{x \to a}$ ever requires substituting $x = a$ during the intermediate simplification steps.

**Solution:**
**Answer:** By definition, a limit $\lim_{x \to a} f(x)$ examines values of $x$ arbitrarily close to $a$ while strictly keeping $x \ne a$, allowing us to divide out and cancel common zero factors like $(x - a)$ without dividing by zero.

---

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [limits, indeterminate-forms, algebraic-manipulation]
- **Source:** Example 3 / lesson notes

**Front:** What foundational algebraic transformation must be performed before evaluating an indeterminate difference like $\lim_{x \to a} [f(x) - g(x)]$ that yields $\infty - \infty$?

**Hint:** Never evaluate individual terms separately when they diverge to infinity. Think about bringing them under a common denominator.

**Solution:**
**Answer:** Combine the separate terms into a single rational fraction over a common denominator to convert the $\infty - \infty$ form into a standard $\frac{0}{0}$ or $\frac{\infty}{\infty}$ form before attempting factorization or cancellation.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [factorization, power-identities, algebra]
- **Source:** Important Factor Identities (1)

**Front:** State the general algebraic expansion formula for the difference of $n$-th powers, $x^n - a^n$, for any natural number $n \in \mathbb{N}$.

**Hint:** It starts with $(x - a)$ multiplied by a descending power polynomial in $x$ and ascending power polynomial in $a$.

**Solution:**
**Answer:** $x^n - a^n = (x - a)\left(x^{n-1} + a x^{n-2} + a^2 x^{n-3} + \dots + a^{n-1}\right)$

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [factorization, power-identities, algebra]
- **Source:** Important Factor Identities (2)

**Front:** Under what exact condition on $n$ is $(x + a)$ guaranteed to be a factor of $x^n + a^n$, and what is the corresponding expansion?

**Hint:** Test substitution of $x = -a$ for even versus odd powers of $n$.

**Solution:**
**Answer:** $(x + a)$ is a factor of $x^n + a^n$ **if and only if $n$ is an odd natural number**, expanding as:
$$x^n + a^n = (x + a)\left(x^{n-1} - a x^{n-2} + a^2 x^{n-3} - \dots + a^{n-1}\right)$$

---

## Card 6
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [limits, standard-limits, power-formula]
- **Source:** Standard Power Limit Result

**Front:** State the standard algebraic limit formula for $\lim_{x \to a} \frac{x^n - a^n}{x - a}$ where $n \in \mathbb{N}$.

**Hint:** Substitute the $n$-term polynomial expansion of $x^n - a^n$ divided by $(x - a)$ and take the limit as $x \to a$.

**Solution:**
**Answer:** $\lim_{x \to a} \frac{x^n - a^n}{x - a} = n a^{n-1}$

---

## Card 7
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [rationalization, radicals, conjugates]
- **Source:** Single and Double Rationalization

**Front:** What algebraic identity forms the theoretical backbone of rationalization when dealing with square-root differences like $\sqrt{P} - \sqrt{Q}$?

**Hint:** Think about multiplying by the conjugate binomial.

**Solution:**
**Answer:** The difference-of-squares identity: $(\sqrt{P} - \sqrt{Q})(\sqrt{P} + \sqrt{Q}) = P - Q$

---

## Card 8
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [factorization, telescoping-sum, proof]
- **Source:** Important Factor Identities (1) proof

**Front:** Outline the algebraic verification showing why multiplying $(x - a)$ by $\sum_{k=0}^{n-1} a^k x^{n-1-k}$ yields $x^n - a^n$.

**Hint:** Distribute $(x - a)$ across the sum and observe how intermediate terms interact.

**Solution:**
**Answer:** 
1. Distribute $x$ and $-a$: $(x^n + a x^{n-1} + \dots + a^{n-1}x) - (a x^{n-1} + a^2 x^{n-2} + \dots + a^n)$.
2. Notice that every intermediate product cancels in telescoping pairs.
3. Only the first positive term $x^n$ and the final negative term $a^n$ survive, yielding $x^n - a^n$.

---

## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [limits, standard-limits, derivation]
- **Source:** Standard Power Limit Result derivation

**Front:** Show the step-by-step evaluation of $\lim_{x \to a} \frac{x^n - a^n}{x - a}$ using the $n$-term polynomial expansion.

**Hint:** Divide $x^n - a^n$ by $(x - a)$ for $x \ne a$ and evaluate each term as $x \to a$.

**Solution:**
**Answer:**
1. For $x \ne a$, $\frac{x^n - a^n}{x - a} = x^{n-1} + a x^{n-2} + a^2 x^{n-3} + \dots + a^{n-1}$ ($n$ terms).
2. Take the limit: $\lim_{x \to a} \left(x^{n-1} + a x^{n-2} + \dots + a^{n-1}\right)$.
3. Each of the $n$ terms approaches $a^{n-1}$, giving $a^{n-1} + a^{n-1} + \dots + a^{n-1} = n a^{n-1}$.

---

## Card 10
- **Type:** application
- **Difficulty:** easy
- **Tags:** [limits, factorization, power-limit]
- **Source:** Example 1

**Front:** Evaluate $\lim_{x \to 2} \frac{x^5 - 32}{x - 2}$ using either polynomial factorization or the standard power limit formula.

**Hint:** Express $32$ as $2^5$ and apply $n a^{n-1}$ with $n=5, a=2$.

**Solution:**
**Answer:** 
1. Recognize $32 = 2^5$ so the limit is $\lim_{x \to 2} \frac{x^5 - 2^5}{x - 2}$.
2. Apply the power limit formula $n a^{n-1}$ with $n = 5$ and $a = 2$.
3. Calculation: $5(2)^4 = 5(16) = 80$.

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [limits, odd-power-sum, factorization]
- **Source:** Example 2

**Front:** Evaluate $\lim_{x \to -a} \frac{x^5 + a^5}{x + a}$ for $a \ne 0$.

**Hint:** Use the odd-power sum expansion for $n=5$ to factor the numerator.

**Solution:**
**Answer:**
1. Factor numerator: $x^5 + a^5 = (x + a)(x^4 - a x^3 + a^2 x^2 - a^3 x + a^4)$.
2. Cancel $(x + a)$ for $x \ne -a$.
3. Substitute $x = -a$: $(-a)^4 - a(-a)^3 + a^2(-a)^2 - a^3(-a) + a^4 = 5a^4$.

---

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [limits, rationalization, single-rationalization]
- **Source:** Example 4

**Front:** Evaluate $\lim_{x \to 0} \frac{\sqrt{1 + x} - 1}{x}$.

**Hint:** Multiply numerator and denominator by the conjugate $(\sqrt{1 + x} + 1)$.

**Solution:**
**Answer:**
1. Multiply by conjugate: $\frac{(1 + x - 1)}{x(\sqrt{1 + x} + 1)} = \frac{x}{x(\sqrt{1 + x} + 1)}$.
2. Cancel $x$ for $x \ne 0$: $\lim_{x \to 0} \frac{1}{\sqrt{1 + x} + 1}$.
3. Evaluate at $x = 0$: $\frac{1}{\sqrt{1} + 1} = \frac{1}{2}$.

---

## Card 13
- **Type:** application
- **Difficulty:** hard
- **Tags:** [limits, double-rationalization, radicals]
- **Source:** Example 5

**Front:** Evaluate $\lim_{x \to 1} \frac{4 - \sqrt{15x + 1}}{2 - \sqrt{3x + 1}}$.

**Hint:** Apply double rationalization by multiplying by both conjugate factors $(4 + \sqrt{15x + 1})$ and $(2 + \sqrt{3x + 1})$.

**Solution:**
**Answer:**
1. Multiply by both conjugates to get $\frac{16 - (15x + 1)}{4 - (3x + 1)} \cdot \frac{2 + \sqrt{3x + 1}}{4 + \sqrt{15x + 1}} = \frac{15(1 - x)}{3(1 - x)} \cdot \frac{2 + \sqrt{3x + 1}}{4 + \sqrt{15x + 1}}$.
2. Cancel $(1 - x)$ to leave $5 \cdot \frac{2 + \sqrt{3x + 1}}{4 + \sqrt{15x + 1}}$.
3. Substitute $x = 1$: $5 \cdot \frac{2 + 2}{4 + 4} = 5 \cdot \frac{4}{8} = \frac{5}{2}$.

---

## Card 14
- **Type:** application
- **Difficulty:** hard
- **Tags:** [limits, algebraic-fractions, indeterminate-forms]
- **Source:** Example 3

**Front:** Evaluate $\lim_{x \to 2} \left[\frac{1}{x - 2} - \frac{2(2x - 3)}{x^3 - 3x^2 + 2x}\right]$.

**Hint:** Factor the cubic denominator $x(x - 1)(x - 2)$ and combine the terms over a common denominator before canceling.

**Solution:**
**Answer:**
1. Factor denominator into $x(x - 1)(x - 2)$ and combine fractions: $\frac{x(x - 1) - 2(2x - 3)}{x(x - 1)(x - 2)}$.
2. Simplify numerator to $x^2 - 5x + 6 = (x - 2)(x - 3)$.
3. Cancel $(x - 2)$ and evaluate $\lim_{x \to 2} \frac{x - 3}{x(x - 1)} = \frac{2 - 3}{2(1)} = -\frac{1}{2}$.

---

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [factorization, power-identities, even-vs-odd]
- **Source:** Common Mistakes table

**Front:** Compare the factorizability of $x^n - a^n$ versus $x^n + a^n$ with respect to $(x - a)$ and $(x + a)$ for any natural number $n$.

**Hint:** Check signs when substituting $x = a$ versus $x = -a$.

**Solution:**
**Answer:**
- $x^n - a^n$ is **always** divisible by $(x - a)$ for all $n \in \mathbb{N}$.
- $x^n + a^n$ is divisible by $(x + a)$ **only when $n$ is an odd natural number** (it has no linear real factors of the form $(x + a)$ when $n$ is even).

---

## Card 16
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [rationalization, single-vs-double, radicals]
- **Source:** Single and Double Rationalization section

**Front:** Contrast single rationalization with double rationalization in terms of when each is required and how conjugates are applied.

**Hint:** Look at whether radicals appear in only one part of the fraction or both numerator and denominator.

**Solution:**
**Answer:**
- **Single Rationalization:** Used when a radical difference appears in only the numerator or only the denominator; multiply by one conjugate pair.
- **Double Rationalization:** Required when **both** numerator and denominator contain radical differences yielding $\frac{0}{0}$; both conjugate pairs must be multiplied simultaneously to expose and cancel the common factor.

---

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [limits, infinity-minus-infinity, common-mistakes]
- **Source:** Common Mistakes table

**Front:** Why is it incorrect to evaluate $\lim_{x \to 2} \left[\frac{1}{x - 2} - \frac{2(2x - 3)}{x^3 - 3x^2 + 2x}\right]$ by taking the limit of each term separately?

**Hint:** What indeterminate form do the individual terms produce as $x \to 2$?

**Solution:**
**Answer:** Each term individually approaches $\infty$, resulting in the illegal arithmetic form $\infty - \infty$. Limits do not distribute across subtraction when individual limits do not exist as finite real numbers; they must be combined algebraically first.

---

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [factorization, even-power-sum, traps]
- **Source:** Common Mistakes table

**Front:** What error occurs if someone attempts to factor $x^4 + a^4$ as $(x + a)(x^3 - a x^2 + a^2 x - a^3)$ using the odd-power expansion formula?

**Hint:** Expand the proposed factorization and compare it to $x^4 + a^4$.

**Solution:**
**Answer:** Multiplying $(x + a)(x^3 - a x^2 + a^2 x - a^3)$ yields $x^4 - a^4$, not $x^4 + a^4$. Since $n = 4$ is even, $x^4 + a^4$ cannot be factored into real linear factors using $(x + a)$.

---

## Card 19
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [discontinuity, removable-discontinuity, geometry]
- **Source:** Introduction / Figure asset

**Front:** Describe what a removable discontinuity graph (`content/jee/mathematics/continuity/assets/removable-discontinuity.webp`) illustrates regarding why a $\frac{0}{0}$ limit can evaluate to a finite real number $L$.

**Hint:** Consider the difference between the curve's height approaching a point and the function's actual value at that point.

**Solution:**
**Answer:** It shows a smooth curve with an open hole at $x = a$ where the function value is missing or displaced, yet the curve's height smoothly approaches the exact same finite limit $L$ from both the left and right sides.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [limits, double-rationalization, quadratic-radicals]
- **Source:** Example 6 / Quiz alg-6

**Front:** Evaluate the advanced double-rationalization limit: $\lim_{x \to 1} \frac{\sqrt{x^2 + 8} - \sqrt{10 - x^2}}{\sqrt{x^2 + 3} - \sqrt{5 - x^2}}$

**Hint:** Multiply numerator and denominator by both conjugate pairs $(\sqrt{x^2 + 8} + \sqrt{10 - x^2})$ and $(\sqrt{x^2 + 3} + \sqrt{5 - x^2})$.

**Solution:**
**Answer:**
1. Multiplying by both conjugates gives $\frac{(x^2 + 8 - 10 + x^2)}{(x^2 + 3 - 5 + x^2)} \cdot \frac{\sqrt{x^2 + 3} + \sqrt{5 - x^2}}{\sqrt{x^2 + 8} + \sqrt{10 - x^2}} = \frac{2x^2 - 2}{2x^2 - 2} \cdot \frac{\sqrt{x^2 + 3} + \sqrt{5 - x^2}}{\sqrt{x^2 + 8} + \sqrt{10 - x^2}}$.
2. Cancel $2x^2 - 2$ for $x \ne 1$.
3. Substitute $x = 1$: $\frac{\sqrt{1+3} + \sqrt{5-1}}{\sqrt{1+8} + \sqrt{10-1}} = \frac{2 + 2}{3 + 3} = \frac{4}{6} = \frac{2}{3}$.
