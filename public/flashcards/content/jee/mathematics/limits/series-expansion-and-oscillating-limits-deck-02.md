---
deckId: "jee-mathematics-limits-series-expansion-and-oscillating-limits-deck-02"
lessonId: "jee-mathematics-limits-series-expansion-and-oscillating-limits"
title: "Limits Using Series Expansion and Oscillating Functions - Deck 2"
subject: "Mathematics"
chapter: "Limits"
description: "Covers inverse trigonometric series, binomial approximations, oscillating limits, and advanced limit evaluations using series expansions."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [limits, series-expansion, inverse-trigonometric, convergence]
- **Source:** public/openlearn/content/jee/mathematics/limits/series-expansion-and-oscillating-limits.md

**Front:** What is the domain of validity (interval of convergence) for the Maclaurin series expansion of $\tan^{-1} x$?

**Hint:** Think about the bounds where the arctangent power series converges safely.

**Solution:**
**Answer:** The series expansion for $\tan^{-1} x$ converges strictly on the interval $x \in (-1, 1)$.

## Card 2
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [limits, oscillating-functions, squeeze-play, damped]
- **Source:** public/openlearn/content/jee/mathematics/limits/series-expansion-and-oscillating-limits.md

**Front:** How does multiplying an oscillating function like $\sin\left(\frac{1}{x}\right)$ by $x^n$ (where $n \ge 1$) affect its limit as $x \to 0$?

**Hint:** Think about amplitude modulation and the Squeeze Play Theorem.

**Solution:**
**Answer:** Multiplying by $x^n$ (for $n \ge 1$) dampens the amplitude of the unbounded oscillation toward zero as $x \to 0$, forcing the product limit to evaluate to zero via the Squeeze Play Theorem.

## Card 3
- **Type:** definition
- **Difficulty:** hard
- **Tags:** [limits, series-expansion, binomial, general-exponent]
- **Source:** public/openlearn/content/jee/mathematics/limits/series-expansion-and-oscillating-limits.md

**Front:** Under what conditions on the exponent $n$ does the general binomial series expansion for $(1 + x)^n$ terminate after a finite number of terms?

**Hint:** Compare positive integers versus fractional or negative real exponents.

**Solution:**
**Answer:** The general binomial series terminates after $n+1$ terms if and only if $n$ is a non-negative integer. For all other real or fractional exponents $n \in \mathbb{R}$, the series is infinite.

## Card 4
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [limits, series-expansion, inverse-trigonometric, arcsin]
- **Source:** public/openlearn/content/jee/mathematics/limits/series-expansion-and-oscillating-limits.md

**Front:** State the first two non-zero terms of the Maclaurin series expansion for $\sin^{-1} x$ on $(-1, 1)$.

**Hint:** Starts with $x + \frac{1^2}{3!}x^3 + \dots$

**Solution:**
**Answer:** For $x \in (-1, 1)$:
$$
\sin^{-1} x = x + \frac{1^2}{3!} x^3 + \frac{1^2 \cdot 3^2}{5!} x^5 + \dots
$$

## Card 5
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [limits, series-expansion, inverse-trigonometric, secant]
- **Source:** public/openlearn/content/jee/mathematics/limits/series-expansion-and-oscillating-limits.md

**Front:** State the series expansion formula as printed in standard references for $\sec^{-1} x$ (or $\sec x$) and its domain.

**Hint:** Begins with $1 + \frac{x^2}{2!} + \frac{5x^4}{4!} + \dots$

**Solution:**
**Answer:** As printed in the coaching formula notes:
$$
\sec^{-1} x = 1 + \frac{x^2}{2!} + \frac{5x^4}{4!} + \frac{61x^6}{6!} + \dots, \quad x \in (-\infty, -1) \cup (1, \infty)
$$

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [limits, series-expansion, binomial, approximation]
- **Source:** public/openlearn/content/jee/mathematics/limits/series-expansion-and-oscillating-limits.md

**Front:** What is the linear approximation of $(1 + x)^n$ for small $x$ derived from the general binomial series?

**Hint:** Keep only the constant and linear terms of $(1+x)^n$.

**Solution:**
**Answer:** For small $x$ where $|x| \ll 1$:
$$
(1 + x)^n \approx 1 + nx
$$

## Card 7
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [limits, series-expansion, exponential, arbitrary-base]
- **Source:** public/openlearn/content/jee/mathematics/limits/series-expansion-and-oscillating-limits.md

**Front:** State the general exponential series expansion for $a^x$ where $a > 0$ and $a \neq 1$.

**Hint:** Includes $(\ln a)$ powers divided by factorials: $1 + \frac{x \ln a}{1!} + \frac{x^2 (\ln a)^2}{2!} + \dots$

**Solution:**
**Answer:** For any $a > 0, a \neq 1$ and $x \in \mathbb{R}$:
$$
a^x = 1 + \frac{x \ln a}{1!} + \frac{x^2 (\ln a)^2}{2!} + \frac{x^3 (\ln a)^3}{3!} + \dots
$$

## Card 8
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [limits, series-expansion, logarithmic, domain]
- **Source:** public/openlearn/content/jee/mathematics/limits/series-expansion-and-oscillating-limits.md

**Front:** What is the exact range of $x$ for which the logarithmic series expansion $\ln(1+x) = x - \frac{x^2}{2} + \frac{x^3}{3} - \dots$ converges?

**Hint:** Check the strict inequality on the left and inclusive on the right.

**Solution:**
**Answer:** The logarithmic series converges for $-1 < x \le 1$.

## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [limits, series-expansion, inverse-trigonometric, limit-evaluation]
- **Source:** public/openlearn/content/jee/mathematics/limits/series-expansion-and-oscillating-limits.md

**Front:** Evaluate $\lim_{x \to 0} \frac{\tan^{-1} x - x}{x^3}$ using the series expansion of $\tan^{-1} x$.

**Hint:** Substitute $\tan^{-1} x = x - \frac{x^3}{3} + \frac{x^5}{5} - \dots$

**Solution:**
**Answer:** 
1. Substitute $\tan^{-1} x = x - \frac{x^3}{3} + \frac{x^5}{5} - \dots$
2. Numerator: $\left(x - \frac{x^3}{3} + \frac{x^5}{5}\right) - x = -\frac{x^3}{3} + \frac{x^5}{5} - \dots$
3. Divide by $x^3$ and take $x \to 0$ to get $-\frac{1}{3}$.

## Card 10
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [limits, series-expansion, trigonometric, limit-evaluation]
- **Source:** public/openlearn/content/jee/mathematics/limits/series-expansion-and-oscillating-limits.md

**Front:** Evaluate $\lim_{x \to 0} \frac{x - \sin x}{x^3}$ using the sine series expansion.

**Hint:** Expand $\sin x = x - \frac{x^3}{3!} + \dots$

**Solution:**
**Answer:** 
1. Numerator becomes $x - \left(x - \frac{x^3}{6} + \frac{x^5}{120}\right) = \frac{x^3}{6} - \frac{x^5}{120} + \dots$
2. Divide by $x^3$: $\lim_{x \to 0} \left(\frac{1}{6} - \frac{x^2}{120}\right) = \frac{1}{6}$.

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [limits, squeeze-play, damped-oscillation, sine]
- **Source:** public/openlearn/content/jee/mathematics/limits/series-expansion-and-oscillating-limits.md

**Front:** Evaluate $\lim_{x \to 0} x \sin\left(\frac{1}{x}\right)$ and justify using the Squeeze Play Theorem.

**Hint:** Bound $\sin\left(\frac{1}{x}\right)$ between $-1$ and $1$, then multiply by $|x|$.

**Solution:**
**Answer:** 
1. Since $-1 \le \sin\left(\frac{1}{x}\right) \le 1$, multiplying by $|x| \ge 0$ gives $-|x| \le x \sin\left(\frac{1}{x}\right) \le |x|$.
2. Since $\lim_{x \to 0} (-|x|) = 0 = \lim_{x \to 0} |x|$, by the Squeeze Play Theorem, the limit is $0$.

## Card 12
- **Type:** application
- **Difficulty:** hard
- **Tags:** [limits, series-expansion, exponential, indeterminate-form]
- **Source:** public/openlearn/content/jee/mathematics/limits/series-expansion-and-oscillating-limits.md

**Front:** Evaluate $\lim_{x \to 0} \frac{e^{x^2} - 1 - x^2}{x^4}$ using the series expansion of $e^u$.

**Hint:** Substitute $u = x^2$ into the standard $e^u$ series.

**Solution:**
**Answer:** 
1. Substitute $u = x^2$ into $e^u = 1 + u + \frac{u^2}{2} + \dots$ to get $e^{x^2} = 1 + x^2 + \frac{x^4}{2} + \dots$
2. Numerator becomes $\left(1 + x^2 + \frac{x^4}{2}\right) - 1 - x^2 = \frac{x^4}{2} + \dots$
3. Dividing by $x^4$ gives $\frac{1}{2}$.

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [limits, oscillating-functions, sequences, non-existence]
- **Source:** public/openlearn/content/jee/mathematics/limits/series-expansion-and-oscillating-limits.md

**Front:** Prove that $\lim_{x \to 0} \cos\left(\frac{\pi}{x}\right)$ does not exist by testing two sequences.

**Hint:** Use $x_n = \frac{1}{2n}$ and $x_n = \frac{1}{2n+1}$.

**Solution:**
**Answer:** 
1. Along $x_n = \frac{1}{2n} \to 0$, $\cos(2n\pi) = 1$.
2. Along $y_n = \frac{1}{2n+1} \to 0$, $\cos((2n+1)\pi) = -1$.
3. Since two sequences approaching $0$ yield $1$ and $-1$, the limit does not exist.

## Card 14
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [limits, series-expansion, exponential, logarithmic]
- **Source:** public/openlearn/content/jee/mathematics/limits/series-expansion-and-oscillating-limits.md

**Front:** Contrast the sign patterns in the series expansions for $e^x$ and $e^{-x}$ versus $\ln(1+x)$.

**Hint:** Check whether all signs are positive or if they alternate.

**Solution:**
**Answer:** 
1. $e^x$ has all positive terms ($1 + x + \frac{x^2}{2!} + \dots$).
2. $e^{-x}$ has alternating signs on odd powers ($1 - x + \frac{x^2}{2!} - \dots$).
3. $\ln(1+x)$ has alternating signs starting with positive $x$ ($x - \frac{x^2}{2} + \frac{x^3}{3} - \dots$).

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [limits, series-expansion, trigonometric, sine-tangent]
- **Source:** public/openlearn/content/jee/mathematics/limits/series-expansion-and-oscillating-limits.md

**Front:** Compare the leading terms and degree progressions of the series expansions for $\sin x$ and $\tan x$.

**Hint:** Both start with $x$, but examine their third-degree coefficients.

**Solution:**
**Answer:** 
1. $\sin x = x - \frac{x^3}{3!} + \dots$ has a third-degree coefficient of $-\frac{1}{6}$.
2. $\tan x = x + \frac{x^3}{3} + \dots$ has a third-degree coefficient of $+\frac{1}{3}$. Both are odd functions containing only odd powers.

## Card 16
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [limits, oscillating-functions, damping, comparison]
- **Source:** public/openlearn/content/jee/mathematics/limits/series-expansion-and-oscillating-limits.md

**Front:** Explain the difference in limit behavior as $x \to 0$ between $\sin\left(\frac{1}{x}\right)$ and $x \sin\left(\frac{1}{x}\right)$.

**Hint:** Consider whether amplitude damping makes the function approach a single value.

**Solution:**
**Answer:** 
1. $\sin(1/x)$ oscillates infinitely between $-1$ and $1$ without damping, so its limit does not exist.
2. $x \sin(1/x)$ has its oscillation amplitude bounded by $|x|$, which shrinks to $0$ as $x \to 0$, making its limit exist and equal $0$.

## Card 17
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [limits, common-mistakes, series-expansion, denominators]
- **Source:** public/openlearn/content/jee/mathematics/limits/series-expansion-and-oscillating-limits.md

**Front:** What is the common mistake regarding denominators when writing the series expansion for $\ln(1+x)$ versus $e^x$?

**Hint:** Do not mix up factorials with plain integers.

**Solution:**
**Answer:** A common mistake is writing factorial denominators for $\ln(1+x)$ (e.g., $\frac{x^2}{2!}$) or integer denominators for $e^x$ (e.g., $\frac{x^2}{2}$). In reality, $\ln(1+x)$ uses plain integers ($2, 3, 4, \dots$) while $e^x$ uses factorials ($2!, 3!, 4!, \dots$).

## Card 18
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [limits, common-mistakes, oscillating-limits, sampling]
- **Source:** public/openlearn/content/jee/mathematics/limits/series-expansion-and-oscillating-limits.md

**Front:** Why is testing only sequence points like $x_n = \frac{1}{n}$ a dangerous trap when evaluating limits of trigonometric functions involving reciprocals of $x$?

**Hint:** Think about whether zeroes of a function represent its general behavior everywhere near the origin.

**Solution:**
**Answer:** Testing only $x_n = \frac{1}{n}$ gives $\sin(n\pi) = 0$, which creates the false impression that the limit is $0$. Oscillating functions frequently take the value $0$ along specific sequences while hitting $1$ or $-1$ along other sequences arbitrarily close to $0$.

## Card 19
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [limits, oscillating-functions, visualization, assets]
- **Source:** public/openlearn/content/jee/mathematics/limits/series-expansion-and-oscillating-limits.md
- **Asset:** assets/sin-reciprocal-oscillation-svg.webp

**Front:** What does the graph of $\sin\left(\frac{1}{x}\right)$ near $x = 0$ illustrate about infinite oscillation?

**Asset:** assets/sin-reciprocal-oscillation-svg.webp

**Hint:** Observe how densely packed the waves become as $x$ approaches the origin.

**Solution:**
**Answer:** The graph illustrates that as $x \to 0$, the frequency of oscillation becomes infinitely high between $-1$ and $1$, confirming visually why no single limiting value can be approached.

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [limits, series-expansion, mcq, review]
- **Source:** public/openlearn/content/jee/mathematics/limits/series-expansion-and-oscillating-limits.quiz.json

**Front:** What is the value of $\lim_{x \to 0} \frac{\ln(1 + x) - x}{x^2}$?

**Hint:** Use the series expansion $\ln(1+x) = x - \frac{x^2}{2} + \frac{x^3}{3} - \dots$

**Solution:**
**Answer:** 
1. Substitute $\ln(1+x) = x - \frac{x^2}{2} + \frac{x^3}{3} - \dots$
2. Numerator: $\left(x - \frac{x^2}{2} + \frac{x^3}{3}\right) - x = -\frac{x^2}{2} + \frac{x^3}{3} - \dots$
3. Divide by $x^2$ and take $x \to 0$ to get $-\frac{1}{2}$.
