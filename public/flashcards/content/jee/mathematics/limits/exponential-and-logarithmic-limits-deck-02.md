---
deckId: "jee-mathematics-limits-exponential-and-logarithmic-limits-deck-02"
lessonId: "jee-mathematics-limits-exponential-and-logarithmic-limits"
title: "Exponential and Logarithmic Limits: One-to-Infinity and Parameter Limits"
subject: "Mathematics"
chapter: "Limits"
description: "Covers $1^\infty$ indeterminate forms, master exponential formulas, parameter evaluation, recognizing non-$1^\infty$ limits, and $x^{2n}$ limits as $n \to \infty$."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [limits, one-to-infinity, indeterminate-forms]
- **Source:** lesson-one-to-infinity

**Front:**
What is the conceptual "tug-of-war" occurring in a $1^\infty$ indeterminate form like $\lim_{x \to a} [f(x)]^{\phi(x)}$?

**Hint:**
Think about what the base is trying to do versus what the exponent is trying to do.

**Solution:**
**Answer:** The base $f(x) \to 1$ tries to pull the overall expression to $1$, while the exponent $\phi(x) \to \infty$ tries to blow it up to $\infty$ or crush it to $0$.

---

## Card 2
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [limits, one-to-infinity, master-formula]
- **Source:** lesson-one-to-infinity

**Front:**
State the master $1^\infty$ formula for evaluating $\lim_{x \to a} [f(x)]^{\phi(x)}$ when $\lim f(x) = 1$ and $\lim \phi(x) = \infty$.

**Hint:**
The result is $e^k$ where $k$ is the limit of the exponent times $(f(x) - 1)$.

**Solution:**
**Answer:** $\lim_{x \to a} [f(x)]^{\phi(x)} = e^k$ where $k = \lim_{x \to a} \phi(x)[f(x) - 1]$.

---

## Card 3
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [limits, one-to-infinity, derivations]
- **Source:** lesson-one-to-infinity

**Front:**
Outline how the expression $[f(x)]^{\phi(x)}$ is rewritten as $e^{\phi(x) \ln f(x)}$ to prove the $1^\infty$ master formula.

**Hint:**
Use logarithmic identity $A^B = e^{B \ln A}$ and let $u = f(x) - 1 \to 0$.

**Solution:**
**Answer:** 
1. Rewrite $[f(x)]^{\phi(x)} = e^{\phi(x) \ln(1 + (f(x) - 1))}$.
2. Multiply and divide by $f(x) - 1$: $e^{\phi(x)(f(x) - 1) \cdot \frac{\ln(1 + u)}{u}}$.
3. Since $\frac{\ln(1+u)}{u} \to 1$ as $u \to 0$, the exponent approaches $\lim \phi(x)[f(x)-1]$.

---

## Card 4
- **Type:** application
- **Difficulty:** easy
- **Tags:** [limits, one-to-infinity, standard-calculation]
- **Source:** lesson-one-to-infinity

**Front:**
Evaluate $\lim_{x \to \infty} \left(\frac{2x^2 - 1}{2x^2 + 3}\right)^{4x^2 + 2}$ using the master $1^\infty$ formula.

**Hint:**
Identify $f(x)$ and $\phi(x)$, compute $f(x) - 1$, and evaluate $k = \lim \phi(x)[f(x) - 1]$.

**Solution:**
**Answer:** 
1. Here $f(x) - 1 = \frac{-4}{2x^2 + 3}$ and $\phi(x) = 4x^2 + 2$.
2. $k = \lim_{x \to \infty} \frac{-16x^2 - 8}{2x^2 + 3} = -8$.
3. Thus the limit is $e^{-8}$.

---

## Card 5
- **Type:** application
- **Difficulty:** medium
- **Tags:** [limits, one-to-infinity, algebraic-manipulation]
- **Source:** lesson-one-to-infinity

**Front:**
Evaluate $\lim_{x \to 0} (1 + 3x)^{2/x}$.

**Hint:**
Apply the $1^\infty$ formula where $f(x) = 1 + 3x$ and $\phi(x) = \frac{2}{x}$.

**Solution:**
**Answer:** 
1. $f(x) - 1 = 3x$ and $\phi(x) = \frac{2}{x}$.
2. $k = \lim_{x \to 0} \frac{2}{x} (3x) = 6$.
3. The limit is $e^6$.

---

## Card 6
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [limits, one-to-infinity, common-mistakes]
- **Source:** lesson-traps

**Front:**
Why is evaluating $\lim_{x \to \infty} \left(\frac{7x^2 + 1}{5x^2 - 1}\right)^{\frac{x^5}{1 - x^3}}$ using the $1^\infty$ formula a fatal error?

**Hint:**
Check the limit of the base $f(x)$ as $x \to \infty$ first.

**Solution:**
**Answer:** The base approaches $\frac{7}{5}$, which is $\neq 1$. Therefore, it is **not** a $1^\infty$ form. It evaluates directly as $\left(\frac{7}{5}\right)^{-\infty} = 0$.

---

## Card 7
- **Type:** application
- **Difficulty:** hard
- **Tags:** [limits, one-to-infinity, trigonometric-quotient]
- **Source:** lesson-one-to-infinity

**Front:**
Evaluate $\lim_{x \to 0} \left(\frac{1 + \tan x}{1 + \sin x}\right)^{\csc x}$ by splitting into numerator and denominator exponential terms.

**Hint:**
Write as $\frac{(1 + \tan x)^{\csc x}}{(1 + \sin x)^{\csc x}}$ and simplify $\csc x = \cot x \cdot \sec x$.

**Solution:**
**Answer:** 
1. Rewrite as $\left[(1 + \tan x)^{\cot x}\right]^{\sec x} \cdot \frac{1}{(1 + \sin x)^{\csc x}}$.
2. As $x \to 0$, inner terms approach $e$, giving $e^{\sec 0} \cdot e^{-1} = e^1 \cdot e^{-1} = 1$.

---

## Card 8
- **Type:** application
- **Difficulty:** hard
- **Tags:** [limits, parameters, unknown-constants]
- **Source:** lesson-one-to-infinity

**Front:**
If $\lim_{x \to \infty} \left(1 + \frac{a}{x} + \frac{b}{x^2}\right)^{2x} = e^2$, what are the possible values of constants $a$ and $b$?

**Hint:**
Apply the $1^\infty$ formula to find $k$ in terms of $a$ and $b$, then equate to $2$.

**Solution:**
**Answer:** 
1. $k = \lim_{x \to \infty} 2x \left(\frac{a}{x} + \frac{b}{x^2}\right) = \lim_{x \to 0} \left(2a + \frac{2b}{x}\right) = 2a$.
2. Equate $e^{2a} = e^2 \implies a = 1$.
3. Constant $b$ vanishes in the limit, so $a = 1$ and $b \in \mathbb{R}$.

---

## Card 9
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [limits, sequence-limits, x-to-2n]
- **Source:** lesson-x2n-limits

**Front:**
What are the three distinct regimes of behavior for $x^{2n}$ as $n \to \infty$ based on the magnitude of $x$?

**Hint:**
Consider $|x| < 1$, $|x| = 1$, and $|x| > 1$.

**Solution:**
**Answer:** 
1. $|x| < 1 \implies x^{2n} \to 0$.
2. $|x| = 1 \implies x^{2n} = 1$.
3. $|x| > 1 \implies x^{2n} \to \infty$.

---

## Card 10
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [limits, piecewise-limits, x-to-2n]
- **Source:** lesson-x2n-limits

**Front:**
Define the piecewise function $h(x) = \lim_{n \to \infty} \frac{x^{2n} f(x) + g(x)}{x^{2n} + 1}$ for the three intervals of $|x|$.

**Hint:**
Divide numerator and denominator by $x^{2n}$ when $|x| > 1$, and substitute $x^{2n} \to 0$ when $|x| < 1$.

**Solution:**
**Answer:** 
- For $|x| < 1$: $h(x) = g(x)$.
- For $|x| = 1$: $h(x) = \frac{f(x) + g(x)}{2}$.
- For $|x| > 1$: $h(x) = f(x)$.

---

## Card 11
- **Type:** application
- **Difficulty:** hard
- **Tags:** [limits, piecewise-limits, evaluation]
- **Source:** lesson-x2n-limits

**Front:**
Given $h(x) = \lim_{n \to \infty} \frac{x^{2n}(3x + 1) + (x^2 - 4)}{x^{2n} + 1}$, find $h(3) + h(0) - 2h(1)$.

**Hint:**
Evaluate $h(3)$ using $|x| > 1$, $h(0)$ using $|x| < 1$, and $h(1)$ using $|x| = 1$.

**Solution:**
**Answer:** 
1. $h(3) = 3(3) + 1 = 10$.
2. $h(0) = 0^2 - 4 = -4$.
3. $h(1) = \frac{(3(1)+1) + (1^2-4)}{2} = \frac{4 - 3}{2} = \frac{1}{2}$.
4. $10 + (-4) - 2(\frac{1}{2}) = 5$.

---

## Card 12
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [limits, one-to-infinity, comparison]
- **Source:** lesson-one-to-infinity

**Front:**
Compare the master $1^\infty$ formula method with taking natural logs ($\ln L = \lim \phi(x) \ln f(x)$). Are they equivalent?

**Hint:**
Consider how $\ln(1+u) \approx u$ relates to $f(x) - 1$.

**Solution:**
**Answer:** Yes, they are completely equivalent. Taking $\ln$ converts exponentiation into multiplication, and using $\ln f(x) = \ln(1 + (f(x)-1)) \approx f(x) - 1$ yields the exact same exponent $k$.

---

## Card 13
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [limits, x-to-2n, common-mistakes]
- **Source:** lesson-traps

**Front:**
What common mistake occurs when evaluating $\lim_{n \to \infty} \frac{x^{2n} f(x)}{x^{2n} + 1}$ at $x = 1$?

**Hint:**
Do not substitute $x^{2n} \to 0$ when $x = 1$.

**Solution:**
**Answer:** Assuming $x^{2n} \to 0$ when $x = 1$. At $x = 1$, $x^{2n} = 1$ for all finite $n$, so the limit must be evaluated at $1$ directly rather than taking the $|x| < 1$ limit.

---

## Card 14
- **Type:** application
- **Difficulty:** medium
- **Tags:** [limits, exponential-limits, limits-at-infinity]
- **Source:** lesson-one-to-infinity

**Front:**
Evaluate $\lim_{x \to \infty} \left(1 + \frac{3}{x}\right)^x$.

**Hint:**
Recognize this as the standard definition of $e$ with a scaled variable $t = \frac{3}{x}$.

**Solution:**
**Answer:** 
1. Let $t = \frac{3}{x}$, so $x = \frac{3}{t}$ and $t \to 0$ as $x \to \infty$.
2. Expression becomes $\lim_{t \to 0} (1 + t)^{3/t} = \left[\lim_{t \to 0} (1 + t)^{1/t}\right]^3 = e^3$.

---

## Card 15
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [limits, generalized-forms, exponential-limits]
- **Source:** lesson-one-to-infinity

**Front:**
State the generalized limit formula for $\lim_{x \to c} [1 + f(x)]^{1/f(x)}$ when $\lim_{x \to c} f(x) = 0$.

**Hint:**
Direct extension of the definition of $e$.

**Solution:**
**Answer:** $\lim_{x \to c} [1 + f(x)]^{1/f(x)} = e$, provided $f(x) \to 0$ and $f(x) \neq 0$ in a punctured neighborhood of $c$.

---

## Card 16
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [limits, growth-rates, exponential-vs-polynomial]
- **Source:** lesson-one-to-infinity

**Front:**
Between $x^n$ and $a^x$ ($a > 1$) as $x \to \infty$, which grows faster and how does it affect limits like $\lim_{x \to \infty} \frac{x^n}{a^x}$?

**Hint:**
Exponential growth eventually dwarfs any polynomial growth.

**Solution:**
**Answer:** Exponential growth $a^x$ grows much faster than any polynomial $x^n$ as $x \to \infty$. Consequently, $\lim_{x \to \infty} \frac{x^n}{a^x} = 0$.

---

## Card 17
- **Type:** application
- **Difficulty:** hard
- **Tags:** [limits, one-to-infinity, algebraic-simplification]
- **Source:** lesson-one-to-infinity

**Front:**
Evaluate $\lim_{x \to 0} (\cos x)^{1/x^2}$ using the $1^\infty$ formula.

**Hint:**
Here $f(x) = \cos x \to 1$ and $\phi(x) = \frac{1}{x^2} \to \infty$. Use $1 - \cos x \approx \frac{x^2}{2}$.

**Solution:**
**Answer:** 
1. $k = \lim_{x \to 0} \frac{1}{x^2}(\cos x - 1) = \lim_{x \to 0} \left(-\frac{1 - \cos x}{x^2}\right) = -\frac{1}{2}$.
2. The limit is $e^{-1/2} = \frac{1}{\sqrt{e}}$.

---

## Card 18
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [limits, logarithms, exponentiation-traps]
- **Source:** lesson-traps

**Front:**
Why is $\lim_{x \to 0^+} x^x = 0^0$ an indeterminate form that requires rewriting as $e^{x \ln x}$?

**Hint:**
Neither $0^0$ nor $\infty^0$ has a fixed algebraic value without limits.

**Solution:**
**Answer:** Direct substitution yields $0^0$, which is undefined. Writing $x^x = e^{x \ln x}$ and evaluating $\lim_{x \to 0^+} x \ln x = 0$ gives $e^0 = 1$.

---

## Card 19
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [limits, one-to-infinity, self-test]
- **Source:** lesson-quiz

**Front:**
[Self-Test] Evaluate $\lim_{x \to \infty} \left(1 + \frac{2}{x}\right)^x$ without intermediate steps.

**Hint:**
Compare with the standard definition $\lim_{x \to \infty} (1 + 1/x)^x = e$.

**Solution:**
**Answer:** $e^2$, by substituting $t = \frac{x}{2}$ or recognizing the exponent scaling factor.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [limits, x-to-2n, self-test]
- **Source:** lesson-quiz

**Front:**
[Self-Test] If $h(x) = \lim_{n \to \infty} \frac{x^{2n}(5) + 2}{x^{2n} + 1}$, what is the value of $h(0.5)$?

**Hint:**
Check whether $|0.5| < 1$, $|0.5| = 1$, or $|0.5| > 1$.

**Solution:**
**Answer:** $2$, because for $|x| < 1$, $x^{2n} \to 0$, leaving $\frac{0 + 2}{0 + 1} = 2$.
