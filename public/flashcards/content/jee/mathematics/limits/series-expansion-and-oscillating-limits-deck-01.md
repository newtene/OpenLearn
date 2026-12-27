---
deckId: "jee-mathematics-limits-series-expansion-and-oscillating-limits-deck-01"
lessonId: "jee-mathematics-limits-series-expansion-and-oscillating-limits"
title: "Limits Using Series Expansion and Oscillating Functions - Deck 1"
subject: "Mathematics"
chapter: "Limits"
description: "Covers exponential, logarithmic, and trigonometric series expansions and their applications in evaluating indeterminate limit forms."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [limits, series-expansion, maclaurin, introduction]
- **Source:** public/openlearn/content/jee/mathematics/limits/series-expansion-and-oscillating-limits.md

**Front:** What is the primary motivation for using infinite series expansions when evaluating limits of the $\frac{0}{0}$ indeterminate form?

**Hint:** Think about what happens when algebraic factorization and rationalization fail due to cancellation of terms.

**Solution:**
**Answer:** When standard algebraic factorization, rationalization, or basic trigonometric limits fail—especially when higher-degree terms cancel out—series expansions replace transcendental functions near $x = 0$ with polynomials of arbitrarily high degree, exposing the exact leading non-zero term that governs the limit.

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [limits, series-expansion, maclaurin, polynomials]
- **Source:** public/openlearn/content/jee/mathematics/limits/series-expansion-and-oscillating-limits.md

**Front:** How is a function's behavior near $x = 0$ characterized conceptually when using Maclaurin series expansions in limit evaluations?

**Hint:** Think of a high-powered magnifying glass placed at the origin.

**Solution:**
**Answer:** Close enough to zero, a smooth transcendental curve behaves almost identically to a simple polynomial approximation, allowing us to truncate higher-order error terms safely.

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [limits, oscillating-functions, non-existence, limits-at-zero]
- **Source:** public/openlearn/content/jee/mathematics/limits/series-expansion-and-oscillating-limits.md

**Front:** What precise condition causes a function like $\sin\left(\frac{\pi}{x}\right)$ to fail to have a limit as $x \to 0$?

**Hint:** Think about whether the function settles down to a single value or oscillates infinitely often in any neighborhood of $0$.

**Solution:**
**Answer:** A function fails to have a limit as $x \to a$ if it oscillates infinitely often between distinct values in every neighborhood of $a$, meaning it never stays arbitrarily close to any single real number $L$.

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [limits, series-expansion, exponential, maclaurin]
- **Source:** public/openlearn/content/jee/mathematics/limits/series-expansion-and-oscillating-limits.md

**Front:** State the standard Maclaurin series expansion for the natural exponential function $e^x$ valid for all $x \in \mathbb{R}$.

**Hint:** Recall the sum of powers divided by factorials starting from $1$.

**Solution:**
**Answer:** For any real number $x \in \mathbb{R}$:
$$
e^x = 1 + \frac{x}{1!} + \frac{x^2}{2!} + \frac{x^3}{3!} + \dots + \frac{x^n}{n!} + \dots
$$

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [limits, series-expansion, exponential, negative-argument]
- **Source:** public/openlearn/content/jee/mathematics/limits/series-expansion-and-oscillating-limits.md

**Front:** State the series expansion for $e^{-x}$ for any $x \in \mathbb{R}$ derived by substituting $-x$ into the $e^x$ series.

**Hint:** Alternate the signs of the odd powers of $x$.

**Solution:**
**Answer:** Replacing $x$ with $-x$ in the $e^x$ series gives:
$$
e^{-x} = 1 - \frac{x}{1!} + \frac{x^2}{2!} - \frac{x^3}{3!} + \dots + (-1)^n \frac{x^n}{n!} + \dots, \quad x \in \mathbb{R}
$$

## Card 6
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [limits, series-expansion, logarithmic, maclaurin]
- **Source:** public/openlearn/content/jee/mathematics/limits/series-expansion-and-oscillating-limits.md

**Front:** State the series expansion for $\ln(1 + x)$ and specify its valid interval of convergence.

**Hint:** Note whether the denominators are factorials or plain integers, and check the alternating signs.

**Solution:**
**Answer:** For $-1 < x \le 1$:
$$
\ln(1 + x) = x - \frac{x^2}{2} + \frac{x^3}{3} - \frac{x^4}{4} + \dots
$$
*(Note: Denominators are integers $1, 2, 3, \dots$, not factorials).*

## Card 7
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [limits, series-expansion, trigonometric, sine]
- **Source:** public/openlearn/content/jee/mathematics/limits/series-expansion-and-oscillating-limits.md

**Front:** State the Maclaurin series expansion for $\sin x$ when $x$ is measured in radians.

**Hint:** It contains only odd powers of $x$ with alternating signs and factorial denominators.

**Solution:**
**Answer:** For all $x \in \mathbb{R}$:
$$
\sin x = x - \frac{x^3}{3!} + \frac{x^5}{5!} - \frac{x^7}{7!} + \dots
$$

## Card 8
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [limits, series-expansion, trigonometric, cosine]
- **Source:** public/openlearn/content/jee/mathematics/limits/series-expansion-and-oscillating-limits.md

**Front:** State the Maclaurin series expansion for $\cos x$ when $x$ is measured in radians.

**Hint:** It contains only even powers of $x$ starting with $1$.

**Solution:**
**Answer:** For all $x \in \mathbb{R}$:
$$
\cos x = 1 - \frac{x^2}{2!} + \frac{x^4}{4!} - \frac{x^6}{6!} + \dots
$$

## Card 9
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [limits, series-expansion, trigonometric, tangent]
- **Source:** public/openlearn/content/jee/mathematics/limits/series-expansion-and-oscillating-limits.md

**Front:** State the first few terms of the series expansion for $\tan x$ and its interval of convergence.

**Hint:** Begins with $x + \frac{x^3}{3} + \dots$ for $-\frac{\pi}{2} < x < \frac{\pi}{2}$.

**Solution:**
**Answer:** For $-\frac{\pi}{2} < x < \frac{\pi}{2}$:
$$
\tan x = x + \frac{x^3}{3} + \frac{2x^5}{15} + \dots
$$

## Card 10
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [limits, series-expansion, inverse-trigonometric, arctan]
- **Source:** public/openlearn/content/jee/mathematics/limits/series-expansion-and-oscillating-limits.md

**Front:** State the series expansion for $\tan^{-1} x$ and its interval of convergence.

**Hint:** Similar to $\ln(1+x)$ but with alternating signs and odd powers divided by odd integers.

**Solution:**
**Answer:** For $x \in (-1, 1)$:
$$
\tan^{-1} x = x - \frac{x^3}{3} + \frac{x^5}{5} - \frac{x^7}{7} + \dots
$$

## Card 11
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [limits, series-expansion, binomial, general-exponent]
- **Source:** public/openlearn/content/jee/mathematics/limits/series-expansion-and-oscillating-limits.md

**Front:** State the general binomial series expansion for $(1 + x)^n$ where $n \in \mathbb{R}$ and $x \in (-1, 1)$.

**Hint:** Extends the standard binomial theorem to any real exponent using combinations or factorial coefficients.

**Solution:**
**Answer:** For any $n \in \mathbb{R}$ and $x \in (-1, 1)$:
$$
(1 + x)^n = 1 + nx + \frac{n(n - 1)}{2!} x^2 + \frac{n(n - 1)(n - 2)}{3!} x^3 + \dots
$$

## Card 12
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [limits, series-expansion, exponential, evaluation]
- **Source:** public/openlearn/content/jee/mathematics/limits/series-expansion-and-oscillating-limits.md

**Front:** Evaluate $\lim_{x \to 0} \frac{e^x - e^{-x} - 2x}{x - \sin x}$ by substituting series expansions up to $x^3$.

**Hint:** Expand $e^x$, $e^{-x}$, and $\sin x$ to $x^3$ and observe which terms cancel out in the numerator and denominator.

**Solution:**
**Answer:** 
1. Numerator: $\left(1 + x + \frac{x^2}{2} + \frac{x^3}{6}\right) - \left(1 - x + \frac{x^2}{2} - \frac{x^3}{6}\right) - 2x = \frac{x^3}{3} + \dots$
2. Denominator: $x - \left(x - \frac{x^3}{6}\right) = \frac{x^3}{6} + \dots$
3. Ratio: $\lim_{x \to 0} \frac{x^3/3}{x^3/6} = \frac{1/3}{1/6} = 2$.

## Card 13
- **Type:** derivation
- **Difficulty:** easy
- **Tags:** [limits, series-expansion, binomial, application]
- **Source:** public/openlearn/content/jee/mathematics/limits/series-expansion-and-oscillating-limits.md

**Front:** Evaluate $\lim_{x \to 0} \frac{(1 + x)^n - 1 - nx}{x^2}$ using the general binomial expansion.

**Hint:** Substitute the binomial series up to $x^2$ and cancel $1 + nx$.

**Solution:**
**Answer:** 
1. Substitute $(1 + x)^n = 1 + nx + \frac{n(n-1)}{2}x^2 + \dots$
2. Numerator becomes $\frac{n(n-1)}{2}x^2 + \dots$
3. Divide by $x^2$ and take $x \to 0$ to get $\frac{n(n-1)}{2}$.

## Card 14
- **Type:** application
- **Difficulty:** hard
- **Tags:** [limits, series-expansion, trigonometric, higher-order]
- **Source:** public/openlearn/content/jee/mathematics/limits/series-expansion-and-oscillating-limits.md

**Front:** Evaluate $\lim_{x \to 0} \frac{\sin x - x + \frac{x^3}{6}}{x^5}$.

**Hint:** Since the terms up to $x^3$ cancel out, expand $\sin x$ up to the $x^5$ term.

**Solution:**
**Answer:** 
1. Expand $\sin x = x - \frac{x^3}{6} + \frac{x^5}{120} - \dots$
2. Substitute into numerator: $\left(x - \frac{x^3}{6} + \frac{x^5}{120}\right) - x + \frac{x^3}{6} = \frac{x^5}{120} + \dots$
3. Divide by $x^5$: $\lim_{x \to 0} \left(\frac{1}{120} - \dots\right) = \frac{1}{120}$.

## Card 15
- **Type:** application
- **Difficulty:** medium
- **Tags:** [limits, oscillating-functions, proof, counterexample]
- **Source:** public/openlearn/content/jee/mathematics/limits/series-expansion-and-oscillating-limits.md

**Front:** Prove that $\lim_{x \to 0} \sin\left(\frac{\pi}{x}\right)$ does not exist by exhibiting two sequences approaching $0$ with different limiting values.

**Hint:** Test $x_n = \frac{1}{n}$ and $x_n = \frac{2}{4n + 1}$.

**Solution:**
**Answer:** 
1. Along $x_n = \frac{1}{n} \to 0$, $\sin(n\pi) = 0$ for all integers $n$.
2. Along $y_n = \frac{2}{4n + 1} \to 0$, $\sin\left(\frac{\pi}{y_n}\right) = \sin\left(\frac{\pi(4n+1)}{2}\right) = 1$.
3. Since two different sequences approaching $0$ yield limits of $0$ and $1$, the limit does not exist.

## Card 16
- **Type:** application
- **Difficulty:** medium
- **Tags:** [limits, squeeze-play, damped-oscillation, sine]
- **Source:** public/openlearn/content/jee/mathematics/limits/series-expansion-and-oscillating-limits.md

**Front:** Evaluate $\lim_{x \to 0} x^2 \sin\left(\frac{1}{x}\right)$ and state the theorem used.

**Hint:** Bound $\sin\left(\frac{1}{x}\right)$ between $-1$ and $1$, then multiply by $x^2$.

**Solution:**
**Answer:** 
1. Since $-1 \le \sin\left(\frac{1}{x}\right) \le 1$, multiplying by $x^2 \ge 0$ gives $-x^2 \le x^2 \sin\left(\frac{1}{x}\right) \le x^2$.
2. Since $\lim_{x \to 0} (-x^2) = 0 = \lim_{x \to 0} x^2$, by the **Squeeze Play Theorem**, the limit is $0$.

## Card 17
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [limits, series-expansion, trigonometric, symmetry]
- **Source:** public/openlearn/content/jee/mathematics/limits/series-expansion-and-oscillating-limits.md

**Front:** Explain why the series expansion of $\sin x$ contains exclusively odd powers of $x$ while $\cos x$ contains exclusively even powers.

**Hint:** Think about the symmetry properties (even vs odd functions) of sine and cosine.

**Solution:**
**Answer:** 
1. $\sin x$ is an odd function ($\sin(-x) = -\sin x$), so its Maclaurin series must consist entirely of odd powers of $x$.
2. $\cos x$ is an even function ($\cos(-x) = \cos x$), so its Maclaurin series must consist entirely of even powers of $x$.

## Card 18
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [limits, series-expansion, logarithmic, binomial]
- **Source:** public/openlearn/content/jee/mathematics/limits/series-expansion-and-oscillating-limits.md

**Front:** Contrast the denominators and coefficient structures between the series for $\ln(1+x)$ and $\tan^{-1} x$.

**Hint:** Check whether denominators are factorials or plain integers/odd numbers.

**Solution:**
**Answer:** 
1. $\ln(1+x) = x - \frac{x^2}{2} + \frac{x^3}{3} - \dots$ has plain consecutive integer denominators ($1, 2, 3, \dots$).
2. $\tan^{-1} x = x - \frac{x^3}{3} + \frac{x^5}{5} - \dots$ has plain odd integer denominators ($1, 3, 5, \dots$). Neither uses factorials.

## Card 19
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [limits, common-mistakes, series-expansion, truncation]
- **Source:** public/openlearn/content/jee/mathematics/limits/series-expansion-and-oscillating-limits.md

**Front:** What is the critical error when evaluating $\lim_{x \to 0} \frac{\sin x - x + \frac{x^3}{6}}{x^5}$ by approximating $\sin x \approx x$?

**Hint:** Check what happens to the numerator if you only keep the linear term of $\sin x$.

**Solution:**
**Answer:** Approximating $\sin x \approx x$ completely wipes out the $-\frac{x^3}{6}$ and higher terms, leaving $\frac{x - x + x^3/6}{x^5}$ which incorrectly suggests the limit is dominated by lower powers. Because $x$ and $-\frac{x^3}{6}$ cancel out, one must expand $\sin x$ up to $\frac{x^5}{120}$ to find the first non-cancelling term.

## Card 20
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [limits, series-expansion, visualization, assets]
- **Source:** public/openlearn/content/jee/mathematics/limits/series-expansion-and-oscillating-limits.md
- **Asset:** assets/taylor-sin-series-svg.webp

**Front:** What visual phenomenon does the diagram illustrating successive polynomial approximations of $\sin x$ demonstrate near $x = 0$?

**Asset:** assets/taylor-sin-series-svg.webp

**Hint:** Observe how adding higher-degree terms affects the accuracy of the polynomial curve over wider intervals around $0$.

**Solution:**
**Answer:** The diagram shows that successive polynomial terms of the sine series hug the curve $y = \sin x$ more closely over increasingly wide intervals around $x = 0$, illustrating why higher-order expansions are needed for complex indeterminate limits.
