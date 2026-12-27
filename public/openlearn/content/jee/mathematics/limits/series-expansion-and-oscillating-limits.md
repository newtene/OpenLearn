# Limits Using Series Expansion and Oscillating Functions

## Introduction

When evaluating limits of the $\frac{0}{0}$ indeterminate form, standard algebraic factorization, rationalization, and basic trigonometric identities often fall short especially when multiple functions like $e^x$, $\sin x$, and polynomials are combined in a way that causes lower-degree terms to cancel out. **Series expansions** solve this problem by replacing transcendental functions near $x = 0$ with polynomials of arbitrarily high degree, revealing the exact leading non-zero term that governs the limit.

Think of a series expansion like a high-powered magnifying glass placed at $x = 0$: close enough to zero, a smooth curve such as $\sin x$ or $e^x$ behaves almost identically to a simple polynomial. On the other hand, some functions like $\sin\left(\frac{\pi}{x}\right)$ oscillate infinitely many times as $x$ approaches $0$. No matter how far you zoom in, the curve never flattens out toward a single value, so its limit does not exist.

**Prerequisites:** Before diving in, you should be comfortable with:
- Left-hand and right-hand limits and the definition of limit existence
- Elementary limits such as $\lim_{x \to 0} \frac{\sin x}{x} = 1$, $\lim_{x \to 0} \frac{e^x - 1}{x} = 1$, and $\lim_{x \to 0} \frac{\ln(1+x)}{x} = 1$
- Factorial notation ($n! = n(n-1)\cdots 1$) and the Squeeze Play (Sandwich) Theorem

---

## Exponential and Logarithmic Series Expansions

Near $x = 0$, exponential and logarithmic functions can be represented as infinite power series. Remembering these expansions allows you to cancel $1$, $x$, or higher powers cleanly in $\frac{0}{0}$ forms.

### 1. Exponential Series ($a^x$ and $e^x$)

For any base $a > 0$ with $a \neq 1$, and any real number $x \in \mathbb{R}$:

$$
a^x = 1 + \frac{x \ln a}{1!} + \frac{x^2 (\ln a)^2}{2!} + \frac{x^3 (\ln a)^3}{3!} + \dots, \quad x \in \mathbb{R}, \; a > 0, \; a \neq 1
$$

Setting $a = e$ (so $\ln e = 1$) gives the standard natural exponential expansion:

$$
e^x = 1 + \frac{x}{1!} + \frac{x^2}{2!} + \frac{x^3}{3!} + \dots, \quad x \in \mathbb{R}
$$

Replacing $x$ with $-x$ in the $e^x$ series immediately yields:

$$
e^{-x} = 1 - \frac{x}{1!} + \frac{x^2}{2!} - \frac{x^3}{3!} + \dots, \quad x \in \mathbb{R}
$$

### 2. Logarithmic Series ($\ln(1 + x)$)

For $-1 < x \le 1$, the natural logarithm of $1 + x$ expands as an alternating series (note that the denominators are integers $1, 2, 3, 4, \dots$, **not** factorials):

$$
\ln(1 + x) = x - \frac{x^2}{2} + \frac{x^3}{3} - \frac{x^4}{4} + \dots, \quad -1 < x \le 1
$$

### Example 1: Evaluating an Exponential-Trigonometric Indeterminate Form (Medium)

Evaluate:

$$
\lim_{x \to 0} \frac{e^x - e^{-x} - 2x}{x - \sin x}
$$

**Idea / Strategy:** Direct substitution gives $\frac{1 - 1 - 0}{0 - 0} = \frac{0}{0}$. Because $e^x - e^{-x}$ cancels the constant and $x^2$ terms, and $x - \sin x$ cancels the $x$ term, expand $e^x$, $e^{-x}$, and $\sin x$ up to the $x^3$ term (the first surviving power).

**Step 1: Write the series expansions near $x = 0$.**

$$
e^x = 1 + x + \frac{x^2}{2!} + \frac{x^3}{3!} + \dots
$$

$$
e^{-x} = 1 - x + \frac{x^2}{2!} - \frac{x^3}{3!} + \dots
$$

$$
\sin x = x - \frac{x^3}{3!} + \frac{x^5}{5!} - \dots
$$

**Step 2: Substitute into the numerator and denominator.**

$$
\lim_{x \to 0} \frac{\left(1 + x + \frac{x^2}{2!} + \frac{x^3}{3!} + \dots\right) - \left(1 - x + \frac{x^2}{2!} - \frac{x^3}{3!} + \dots\right) - 2x}{x - \left(x - \frac{x^3}{3!} + \frac{x^5}{5!} - \dots\right)}
$$

**Step 3: Simplify by cancelling matching terms.**

In the numerator, $(1 - 1) = 0$, $(x - (-x) - 2x) = 0$, and $\left(\frac{x^2}{2!} - \frac{x^2}{2!}\right) = 0$, leaving:

$$
\text{Numerator} = 2 \cdot \frac{x^3}{6} + 2 \cdot \frac{x^5}{5!} + \dots = \frac{x^3}{3} + \frac{x^5}{60} + \dots
$$

In the denominator, $x - x = 0$, leaving:

$$
\text{Denominator} = \frac{x^3}{6} - \frac{x^5}{5!} + \dots = \frac{x^3}{6} - \frac{x^5}{120} + \dots
$$

**Step 4: Factor out $x^3$ and evaluate the limit.**

$$
\lim_{x \to 0} \frac{x^3\left(\frac{1}{3} + \frac{1}{60}x^2 + \dots\right)}{x^3\left(\frac{1}{6} - \frac{1}{120}x^2 + \dots\right)} = \frac{1/3}{1/6} = 2
$$

---

## Trigonometric Series Expansions

Trigonometric functions also have clean polynomial approximations around $x = 0$ (where $x$ is always measured in **radians**). Notice that $\sin x$ and $\tan x$ are odd functions (only odd powers of $x$), while $\cos x$ is an even function (only even powers of $x$).

![Graph of sin(x) compared with its odd-degree polynomial approximations near x = 0](assets/taylor-sin-series-svg.webp)
*Figure: Successive polynomial terms of the sine series hug the curve y = sin(x) more closely over wider intervals around x = 0.*

### 3. Sine Series ($\sin x$)

$$
\sin x = x - \frac{x^3}{3!} + \frac{x^5}{5!} - \frac{x^7}{7!} + \dots, \quad x \in \mathbb{R}
$$

### 4. Cosine Series ($\cos x$)

$$
\cos x = 1 - \frac{x^2}{2!} + \frac{x^4}{4!} - \frac{x^6}{6!} + \dots, \quad x \in \mathbb{R}
$$

### 5. Tangent Series ($\tan x$)

$$
\tan x = x + \frac{x^3}{3} + \frac{2x^5}{15} + \dots, \quad -\frac{\pi}{2} < x < \frac{\pi}{2}
$$

### Example 2: Cancelling Lower-Order Terms in a Sine Limit (JEE Level)

Evaluate:

$$
\lim_{x \to 0} \frac{\sin x - x + \frac{x^3}{6}}{x^5}
$$

**Idea / Strategy:** Direct substitution gives $\frac{0}{0}$, and the denominator is $x^5$. Since $-x + \frac{x^3}{6}$ is designed to cancel the first two terms of $\sin x$, we must expand $\sin x$ up to at least the $x^5$ term.

**Step 1: Expand $\sin x$ up to $x^5$ (and beyond).**

$$
\sin x = x - \frac{x^3}{3!} + \frac{x^5}{5!} - \frac{x^7}{7!} + \dots
$$

Note that $3! = 6$ and $5! = 120$.

**Step 2: Substitute into the limit expression.**

$$
\lim_{x \to 0} \frac{\left(x - \frac{x^3}{6} + \frac{x^5}{120} - \frac{x^7}{7!} + \dots\right) - x + \frac{x^3}{6}}{x^5}
$$

**Step 3: Cancel terms and divide by $x^5$.**

The $x$ and $-\frac{x^3}{6}$ terms cancel completely:

$$
\lim_{x \to 0} \frac{\frac{x^5}{120} - \frac{x^7}{7!} + \dots}{x^5} = \lim_{x \to 0} \left(\frac{1}{120} - \frac{x^2}{7!} + \dots\right) = \frac{1}{120}
$$

---

## Inverse Trigonometric and Binomial Series Expansions

Inverse trigonometric functions and fractional powers $(1 + x)^n$ frequently appear in JEE limit problems. Because their derivatives grow rapidly, knowing the first few terms saves substantial time.

### 6. Inverse Tangent Series ($\tan^{-1} x$)

$$
\tan^{-1} x = x - \frac{x^3}{3} + \frac{x^5}{5} - \frac{x^7}{7} + \dots, \quad x \in (-1, 1)
$$

### 7. Inverse Sine Series ($\sin^{-1} x$)

$$
\sin^{-1} x = x + \frac{1^2}{3!} x^3 + \frac{1^2 \cdot 3^2}{5!} x^5 + \frac{1^2 \cdot 3^2 \cdot 5^2}{7!} x^7 + \dots, \quad x \in (-1, 1)
$$

### 8. Inverse Secant Series ($\sec^{-1} x$)

As printed in the standard coaching formula list:

$$
\sec^{-1} x = 1 + \frac{x^2}{2!} + \frac{5x^4}{4!} + \frac{61x^6}{6!} + \dots, \quad x \in (-\infty, -1) \cup (1, \infty)
$$

*(Note: In standard calculus references, this power series actually represents $\sec x$ on $(-\pi/2, \pi/2)$; it is included here exactly as printed in the reference text.)*

### 9. General Binomial Series ($(1 + x)^n$)

For any real exponent $n \in \mathbb{R}$ and $x \in (-1, 1)$:

$$
(1 + x)^n = 1 + nx + \frac{n(n - 1)}{2!} x^2 + \dots, \quad n \in \mathbb{R}, \; x \in (-1, 1)
$$

### Example 3: Applying the Binomial Expansion in a Limit (Easy)

Using the general binomial expansion, evaluate:

$$
\lim_{x \to 0} \frac{(1 + x)^n - 1 - nx}{x^2}
$$

**Idea / Strategy:** Direct substitution gives $\frac{1 - 1 - 0}{0} = \frac{0}{0}$. Expanding $(1 + x)^n$ up to the $x^2$ term cancels $1$ and $nx$, exposing the $x^2$ coefficient.

**Step 1: Expand $(1 + x)^n$ for $x \in (-1, 1)$.**

$$
(1 + x)^n = 1 + nx + \frac{n(n - 1)}{2!} x^2 + \dots
$$

**Step 2: Substitute and simplify.**

$$
\lim_{x \to 0} \frac{\left(1 + nx + \frac{n(n - 1)}{2!} x^2 + \dots\right) - 1 - nx}{x^2} = \lim_{x \to 0} \left(\frac{n(n - 1)}{2} + \dots\right) = \frac{n(n - 1)}{2}
$$

---

## Oscillating Functions and Non-Existence of Limits

Not every function approaches a single finite value near a point even if it stays bounded! When a function **oscillates infinitely often** between distinct values in every neighborhood of $x = a$, the limit fails to exist.

![Graph of sin(1/x) showing rapid oscillations between -1 and 1 as x approaches 0](assets/sin-reciprocal-oscillation-svg.webp)
*Figure: Like sin(pi/x), the function sin(1/x) oscillates infinitely often between -1 and 1 near x = 0, so the limit at x = 0 does not exist.*

### Example 4: Infinite Oscillation Near Zero (Easy–Medium)

Evaluate:

$$
\lim_{x \to 0} \sin\left(\frac{\pi}{x}\right)
$$

**Idea / Strategy:** Check whether $f(x) = \sin\left(\frac{\pi}{x}\right)$ approaches a single fixed number as $x \to 0$. Be careful not to rely on a single sequence of sample points!

**Step 1: Test sample values of the form $x = \frac{1}{n}$.**

Notice that $f(x) = \sin\left(\frac{\pi}{x}\right)$ is undefined at $x = 0$. Evaluating at $x = 1, \frac{1}{2}, 0.1, 0.01$:

$$
f(1) = \sin \pi = 0, \quad f\left(\frac{1}{2}\right) = \sin 2\pi = 0, \quad f(0.1) = \sin 10\pi = 0, \quad f(0.01) = \sin 100\pi = 0
$$

In general, $f\left(\frac{1}{n}\right) = \sin(n\pi) = 0$ for every non-zero integer $n$. Based only on this, one might be tempted to guess that the limit is $0$ **but that guess is wrong**.

**Step 2: Find points near $0$ where $f(x) = 1$ (and $-1$).**

We get $\sin\left(\frac{\pi}{x}\right) = 1$ whenever:

$$
\frac{\pi}{x} = \frac{\pi}{2} + 2n\pi \implies \frac{1}{x} = \frac{4n + 1}{2} \implies x = \frac{2}{4n + 1}
$$

As $n \to \infty$, $x = \frac{2}{4n + 1} \to 0$, yet $f(x) = 1$ at all of these infinitely many points. Similarly, $\sin\left(\frac{\pi}{x}\right) = -1$ at $x = \frac{2}{4n + 3} \to 0$.

**Step 3: Conclude.**

Because the values of $\sin\left(\frac{\pi}{x}\right)$ oscillate between $-1$ and $1$ infinitely often as $x$ approaches $0$, they do not approach any fixed number $L$. Therefore:

$$
\lim_{x \to 0} \sin\left(\frac{\pi}{x}\right) \text{ does not exist.}
$$

### Example 5: Damped Oscillation via the Squeeze Play Theorem (Easy)

Contrast Example 4 with:

1. $\lim_{x \to 0} x \sin\left(\frac{1}{x}\right)$
2. $\lim_{x \to 0} x^2 \sin\left(\frac{1}{x}\right)$

**Idea / Strategy:** Even though $\sin\left(\frac{1}{x}\right)$ oscillates infinitely between $-1$ and $1$ as $x \to 0$, multiplying by $x$ or $x^2$ damps the amplitude of the oscillation to $0$, allowing us to apply the Squeeze Play Theorem.

**Part 1:** Since $-1 \le \sin\left(\frac{1}{x}\right) \le 1$ for all $x \neq 0$:

$$
-|x| \le x \sin\left(\frac{1}{x}\right) \le |x|
$$

Since $\lim_{x \to 0} (-|x|) = 0$ and $\lim_{x \to 0} |x| = 0$, by the Squeeze Play Theorem:

$$
\lim_{x \to 0} x \sin\left(\frac{1}{x}\right) = 0
$$

**Part 2:** Similarly, multiplying $-1 \le \sin\left(\frac{1}{x}\right) \le 1$ by $x^2 \ge 0$:

$$
-x^2 \le x^2 \sin\left(\frac{1}{x}\right) \le x^2
$$

Since $\lim_{x \to 0} (-x^2) = 0 = \lim_{x \to 0} x^2$, by the Squeeze Play Theorem:

$$
\lim_{x \to 0} x^2 \sin\left(\frac{1}{x}\right) = 0
$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Exponential ($a^x$) | $1 + \frac{x \ln a}{1!} + \frac{x^2 (\ln a)^2}{2!} + \frac{x^3 (\ln a)^3}{3!} + \dots$ | $x \in \mathbb{R}, \; a > 0, \; a \neq 1$ |
| Natural Exponential ($e^x$) | $1 + \frac{x}{1!} + \frac{x^2}{2!} + \frac{x^3}{3!} + \dots$ | $x \in \mathbb{R}$ |
| Natural Logarithm ($\ln(1+x)$) | $x - \frac{x^2}{2} + \frac{x^3}{3} - \frac{x^4}{4} + \dots$ | $-1 < x \le 1$ |
| Sine ($\sin x$) | $x - \frac{x^3}{3!} + \frac{x^5}{5!} - \frac{x^7}{7!} + \dots$ | $x \in \mathbb{R}$ |
| Cosine ($\cos x$) | $1 - \frac{x^2}{2!} + \frac{x^4}{4!} - \frac{x^6}{6!} + \dots$ | $x \in \mathbb{R}$ |
| Tangent ($\tan x$) | $x + \frac{x^3}{3} + \frac{2x^5}{15} + \dots$ | $-\frac{\pi}{2} < x < \frac{\pi}{2}$ |
| Inverse Tangent ($\tan^{-1} x$) | $x - \frac{x^3}{3} + \frac{x^5}{5} - \frac{x^7}{7} + \dots$ | $x \in (-1, 1)$ |
| Inverse Sine ($\sin^{-1} x$) | $x + \frac{1^2}{3!}x^3 + \frac{1^2 \cdot 3^2}{5!}x^5 + \frac{1^2 \cdot 3^2 \cdot 5^2}{7!}x^7 + \dots$ | $x \in (-1, 1)$ |
| Inverse Secant ($\sec^{-1} x$, as printed) | $1 + \frac{x^2}{2!} + \frac{5x^4}{4!} + \frac{61x^6}{6!} + \dots$ | $x \in (-\infty, -1) \cup (1, \infty)$ |
| General Binomial ($(1+x)^n$) | $1 + nx + \frac{n(n-1)}{2!}x^2 + \dots$ | $n \in \mathbb{R}, \; x \in (-1, 1)$ |

---

## Common Mistakes and JEE Traps

1. **Stopping the series expansion too early**
   - **Wrong:** Expanding $\sin x \approx x$ in $\lim_{x \to 0} \frac{\sin x - x + \frac{x^3}{6}}{x^5}$ and concluding the numerator is $0$.
   - **Right:** Expand until the first non-cancelling term appears. Here, both $x$ and $-\frac{x^3}{6}$ cancel, so you must expand $\sin x$ up to $\frac{x^5}{5!} = \frac{x^5}{120}$.

2. **Confusing factorials in $\ln(1+x)$ and $\tan^{-1} x$**
   - **Wrong:** Writing $\ln(1 + x) = x - \frac{x^2}{2!} + \frac{x^3}{3!} - \dots$ or $\tan^{-1} x = x - \frac{x^3}{3!} + \dots$
   - **Right:** $\ln(1+x)$ uses plain integers ($2, 3, 4, \dots$) and $\tan^{-1} x$ uses plain odd integers ($3, 5, 7, \dots$), **not** factorials.

3. **Guessing an oscillating limit from one sequence of points**
   - **Wrong:** Seeing $\sin(n\pi) = 0$ for $x = 1, 0.1, 0.01$ and concluding $\lim_{x \to 0} \sin\left(\frac{\pi}{x}\right) = 0$.
   - **Right:** Check if another sequence approaching $0$ gives a different value. Since $\sin\left(\frac{\pi}{x}\right) = 1$ along $x = \frac{2}{4n+1} \to 0$, the limit does not exist.

---

## Quick Check (Try It Yourself)

1. Evaluate $\lim_{x \to 0} \frac{\tan x - x}{x^3}$ using the series expansion of $\tan x$.

<details>
<summary>Show Answer & Explanation</summary>

Using $\tan x = x + \frac{x^3}{3} + \frac{2x^5}{15} + \dots$ for $x \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$:

$$
\lim_{x \to 0} \frac{\left(x + \frac{x^3}{3} + \frac{2x^5}{15} + \dots\right) - x}{x^3} = \lim_{x \to 0} \left(\frac{1}{3} + \frac{2x^2}{15} + \dots\right) = \frac{1}{3}
$$

</details>

2. Evaluate $\lim_{x \to 0} \frac{\ln(1 + x) - x}{x^2}$.

<details>
<summary>Show Answer & Explanation</summary>

Using $\ln(1 + x) = x - \frac{x^2}{2} + \frac{x^3}{3} - \dots$ for $-1 < x \le 1$:

$$
\lim_{x \to 0} \frac{\left(x - \frac{x^2}{2} + \frac{x^3}{3} - \dots\right) - x}{x^2} = \lim_{x \to 0} \left(-\frac{1}{2} + \frac{x}{3} - \dots\right) = -\frac{1}{2}
$$

</details>

3. Does $\lim_{x \to 0} \cos\left(\frac{\pi}{x}\right)$ exist? Justify your answer by comparing two sequences approaching $0$.

<details>
<summary>Show Answer & Explanation</summary>

No, the limit does not exist. Along the sequence $x_n = \frac{1}{2n} \to 0$, $\cos\left(\frac{\pi}{x_n}\right) = \cos(2n\pi) = 1$. Along the sequence $y_n = \frac{1}{2n + 1} \to 0$, $\cos\left(\frac{\pi}{y_n}\right) = \cos((2n+1)\pi) = -1$. Because the function oscillates infinitely between $1$ and $-1$ near $x = 0$, it does not approach a single finite limit.

</details>

