---
deckId: "jee-mathematics-functions-periodic-functions-and-fundamental-period-deck-02"
lessonId: "jee-mathematics-functions-periodic-functions-and-fundamental-period"
title: "Periodic Functions and Fundamental Periods Deck 2"
subject: "Mathematics"
chapter: "Functions"
description: "LCM rules for combining periodic functions, fractional parts, nested trigonometric compositions, and advanced JEE problems."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [lcm-rule, combining-functions, periodic-functions]
- **Source:** public/openlearn/content/jee/mathematics/functions/periodic-functions-and-fundamental-period.md

**Front:**
What is the standard LCM rule for finding a period of $h(x) = f(x) \pm g(x)$ when $f(x)$ and $g(x)$ have fundamental periods $T_1$ and $T_2$?

**Hint:**
Think about the common multiple of periods required for both functions to repeat simultaneously.

**Solution:**
**Answer:**
1. A period of $h(x) = f(x) \pm g(x)$ is given by $T = \text{LCM}(T_1, T_2)$.
2. This requires the ratio $\frac{T_1}{T_2}$ to be a rational number, and the resulting $T$ is a candidate period that must be checked for smaller fundamental divisors.

---

## Card 2
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [lcm-formula, fractional-periods, rational-ratio]
- **Source:** public/openlearn/content/jee/mathematics/functions/periodic-functions-and-fundamental-period.md

**Front:**
State the formula for finding the least common multiple of two fractions $T_1 = \frac{a}{b}$ and $T_2 = \frac{p}{q}$ in lowest terms.

**Hint:**
Use the LCM of numerators divided by the HCF of denominators.

**Solution:**
**Answer:**
1. $\text{LCM}\left(\frac{a}{b}, \frac{p}{q}\right) = \frac{\text{LCM}(a, p)}{\text{HCF}(b, q)}$.
2. This formula applies when $\frac{a/b}{p/q}$ is a rational number.

---

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [lcm-rule, rational-ratio, periodic-functions]
- **Source:** public/openlearn/content/jee/mathematics/functions/periodic-functions-and-fundamental-period.md

**Front:**
Under what exact condition does the LCM of two periods $T_1$ and $T_2$ exist for the sum of two periodic functions?

**Hint:**
Consider whether irrational ratios like $\frac{2\pi}{1}$ allow a common periodic multiple.

**Solution:**
**Answer:**
1. $\text{LCM}(T_1, T_2)$ exists if and only if the ratio $\frac{T_1}{T_2}$ is a rational number ($\frac{T_1}{T_2} \in \mathbb{Q}$).
2. If $\frac{T_1}{T_2}$ is irrational, no common periodic multiple exists, and the sum function is non-periodic.

---

## Card 4
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [composite-functions, definition-method, trigonometric-nesting]
- **Source:** public/openlearn/content/jee/mathematics/functions/periodic-functions-and-fundamental-period.md

**Front:**
Explain why the fundamental period of $f(x) = \cos(\sin x) + \cos(\cos x)$ is $\frac{\pi}{2}$ rather than $\pi$.

**Hint:**
Test $f(x + \frac{\pi}{2})$ using co-function identities for sine and cosine.

**Solution:**
**Answer:**
1. Substitute $x + \frac{\pi}{2}$: $\cos\left(\sin\left(x + \frac{\pi}{2}\right)\right) + \cos\left(\cos\left(x + \frac{\pi}{2}\right)\right) = \cos(\cos x) + \cos(-\sin x) = f(x)$.
2. Checking candidate $K = \frac{\pi}{2}$ at $x = 0$ gives $1 + \cos 1$, which cannot be attained by any smaller positive $K$.
3. Thus, the fundamental period is $\frac{\pi}{2}$.

---

## Card 5
- **Type:** application
- **Difficulty:** medium
- **Tags:** [lcm-rule, trigonometric-sum, fundamental-period]
- **Source:** public/openlearn/content/jee/mathematics/functions/periodic-functions-and-fundamental-period.md

**Front:**
Find the fundamental period of $f(x) = e^{\ln(\sin x)} + \tan^3 x - \csc(3x - 5)$.

**Hint:**
Find the domain-restricted period of each term and compute their LCM.

**Solution:**
**Answer:**
1. Periods of individual terms: $T_1 = 2\pi$ (for $\sin x$ with $\sin x > 0$), $T_2 = \pi$ (for $\tan^3 x$), $T_3 = \frac{2\pi}{3}$ (for $\csc(3x-5)$).
2. Compute $\text{LCM}\left(2\pi, \pi, \frac{2\pi}{3}\right) = 2\pi$.
3. Verify that $\pi$ fails the domain requirement for the first term, confirming $2\pi$ as the fundamental period.

---

## Card 6
- **Type:** application
- **Difficulty:** medium
- **Tags:** [lcm-formula, fractional-multiples, trigonometric-functions]
- **Source:** public/openlearn/content/jee/mathematics/functions/periodic-functions-and-fundamental-period.md

**Front:**
Find the fundamental period of a function combining terms with periods $\frac{4\pi}{3}$, $6\pi$, and $\frac{3\pi}{2}$.

**Hint:**
Apply the fraction LCM formula $\frac{\text{LCM}(4, 6, 3)}{\text{HCF}(3, 1, 2)}\pi$.

**Solution:**
**Answer:**
1. Numerators: $\text{LCM}(4, 6, 3) = 12$.
2. Denominators: $\text{HCF}(3, 1, 2) = 1$.
3. Resulting period is $\frac{12}{1}\pi = 12\pi$.

---

## Card 7
- **Type:** application
- **Difficulty:** hard
- **Tags:** [quotient-functions, modulus, fundamental-period]
- **Source:** public/openlearn/content/jee/mathematics/functions/periodic-functions-and-fundamental-period.md

**Front:**
Find the fundamental period of $f(x) = \frac{|\sin x + \cos x|}{|\sin x| + |\cos x|}$.

**Hint:**
Find periods of numerator ($\pi$) and denominator ($\frac{\pi}{2}$), take their LCM ($\pi$), and test whether $\frac{\pi}{2}$ works.

**Solution:**
**Answer:**
1. Numerator period $T_1 = \pi$; denominator period $T_2 = \frac{\pi}{2}$. LCM is $\pi$.
2. Test $K = \frac{\pi}{2}$: at $x = \frac{\pi}{4}$, $f(\frac{\pi}{4}) = 1$, but at $x = \frac{3\pi}{4}$, $f(\frac{3\pi}{4}) = 0 \neq 1$.
3. Thus, the fundamental period is $\pi$.

---

## Card 8
- **Type:** application
- **Difficulty:** hard
- **Tags:** [series-summation, cosine-series, fractional-part]
- **Source:** public/openlearn/content/jee/mathematics/functions/periodic-functions-and-fundamental-period.md

**Front:**
Find the fundamental period of $f(x) = e^{\{x\}} + \cos(\pi x) + \cos(2\pi x) + \dots + \cos(n\pi x)$.

**Hint:**
Find periods for $e^{\{x\}}$ ($1$) and each $\cos(k\pi x)$ ($T_k = \frac{2}{k}$), then take the LCM.

**Solution:**
**Answer:**
1. Period of $e^{\{x\}}$ is $1$. Period of $\cos(k\pi x)$ is $\frac{2}{k}$.
2. Taking $\text{LCM}\left(1, 2, 1, \frac{2}{3}, \dots, \frac{2}{n}\right) = \frac{\text{LCM}(1, 2, \dots, 2)}{\text{HCF}(1, 1, 3, \dots, n)} = 2$.
3. Check $K = 1$: $\cos(\pi(x+1)) = -\cos(\pi x) \neq \cos(\pi x)$, so fundamental period is $2$.

---

## Card 9
- **Type:** application
- **Difficulty:** hard
- **Tags:** [greatest-integer, tangent-function, definition-method]
- **Source:** public/openlearn/content/jee/mathematics/functions/periodic-functions-and-fundamental-period.md

**Front:**
Find the fundamental period of $f(x) = \tan\left(\frac{\pi}{2}[x]\right)$, where $[\cdot]$ denotes the greatest integer function.

**Hint:**
Set $\tan\left(\frac{\pi}{2}[x+T]\right) = \tan\left(\frac{\pi}{2}[x]\right)$ and use $\tan A = \tan B \implies A = n\pi + B$.

**Solution:**
**Answer:**
1. $\frac{\pi}{2}[x+T] = n\pi + \frac{\pi}{2}[x] \implies [x+T] = 2n + [x]$.
2. For the smallest positive $T$ taking $n = 1$, $[x+T] = [x] + 2 \implies T = 2$.
3. Hence, the fundamental period is $2$.

---

## Card 10
- **Type:** application
- **Difficulty:** hard
- **Tags:** [composite-functions, greatest-integer, domain-range]
- **Source:** public/openlearn/content/jee/mathematics/functions/periodic-functions-and-fundamental-period.md

**Front:**
Let $f_1(x) = e^{\tan\{x/4\}} + \cos\left(\frac{\pi(1-2[x])}{2}\right) + \sin\left(\frac{\pi[x]}{2}\right)$ have fundamental period $p$. What is $p$?

**Hint:**
Simplify the middle cosine term to $0$ and find the LCM of periods for the remaining terms.

**Solution:**
**Answer:**
1. Middle term $\cos\left(\frac{\pi}{2} - \pi[x]\right) = \sin(\pi[x]) = 0$.
2. First and third terms have period $4$.
3. Thus, fundamental period $p = 4$.

---

## Card 11
- **Type:** application
- **Difficulty:** hard
- **Tags:** [domain-calculation, greatest-integer, square-root]
- **Source:** public/openlearn/content/jee/mathematics/functions/periodic-functions-and-fundamental-period.md

**Front:**
If $p = 4$ is the fundamental period from Card 10, find the domain $[q, r)$ of $y = \sqrt{2p + \frac{p}{2}[x] - [x]^2}$ and evaluate $r - q - 1$.

**Hint:**
Substitute $p = 4$ into $8 + 2[x] - [x]^2 \ge 0$ and solve for $[x]$.

**Solution:**
**Answer:**
1. Inequality becomes $8 + 2[x] - [x]^2 \ge 0 \implies ([x]-4)([x]+2) \le 0 \implies -2 \le [x] \le 4$.
2. This gives $x \in [-2, 5)$, so $q = -2$ and $r = 5$.
3. $r - q - 1 = 5 - (-2) - 1 = 6$.

---

## Card 12
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [lcm-rule, fundamental-period, smaller-period-check]
- **Source:** public/openlearn/content/jee/mathematics/functions/periodic-functions-and-fundamental-period.md

**Front:**
Explain the difference between a calculated LCM period and the fundamental period when combining periodic functions.

**Hint:**
Is $\text{LCM}(T_1, T_2)$ always the smallest positive period?

**Solution:**
**Answer:**
1. $\text{LCM}(T_1, T_2)$ guarantees a common repeating interval, but not necessarily the smallest one.
2. The fundamental period $K$ is the smallest positive divisor of the LCM for which $h(x+K) = h(x)$ holds identically.

---

## Card 13
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [rational-ratio, irrational-ratio, periodic-functions]
- **Source:** public/openlearn/content/jee/mathematics/functions/periodic-functions-and-fundamental-period.md

**Front:**
Compare the behavior of $f(x) + g(x)$ when the ratio of their periods $\frac{T_1}{T_2}$ is rational versus when it is irrational.

**Hint:**
Think about whether alignment of repeating cycles can ever occur in both cases.

**Solution:**
**Answer:**
1. When $\frac{T_1}{T_2} \in \mathbb{Q}$, $\text{LCM}(T_1, T_2)$ exists and the sum function is periodic.
2. When $\frac{T_1}{T_2}$ is irrational, cycles never align periodically, so the sum function is non-periodic (e.g., $\sin x + \sin(\pi x)$).

---

## Card 14
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, lcm-rule, fundamental-period]
- **Source:** public/openlearn/content/jee/mathematics/functions/periodic-functions-and-fundamental-period.md

**Front:**
Identify the error: "The fundamental period of $f(x) = |\sin x| + |\cos x|$ is $\text{LCM}(\pi, \pi) = \pi$."

**Hint:**
Check whether $\frac{\pi}{2}$ satisfies $f(x + \frac{\pi}{2}) = f(x)$.

**Solution:**
**Answer:**
1. **Wrong Reasoning:** Assuming the LCM of individual absolute value periods gives the fundamental period directly without checking symmetry.
2. **Correct Approach:** Although individual periods are $\pi$, the symmetric combination repeats every $\frac{\pi}{2}$. Always test smaller divisors of the LCM.

---

## Card 15
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, domain-restrictions, logarithmic-functions]
- **Source:** public/openlearn/content/jee/mathematics/functions/periodic-functions-and-fundamental-period.md

**Front:**
Identify the error: "In $f(x) = e^{\ln(\sin x)} + \tan^3 x$, since $\ln(\sin x)$ simplifies to $\sin x$, the period is simply $\text{LCM}(2\pi, \pi) = 2\pi$ without worrying about domain."

**Hint:**
What happens to $\ln(\sin x)$ when $\sin x < 0$?

**Solution:**
**Answer:**
1. **Wrong Reasoning:** Ignoring that $\ln(\sin x)$ restricts the domain to $\sin x > 0$.
2. **Correct Approach:** Domain restrictions are critical; if a shift moves the argument outside the domain (e.g., negative sine values), that shift is invalid.

---

## Card 16
- **Type:** application
- **Difficulty:** medium
- **Tags:** [scaling-rule, trigonometric-functions, fundamental-period]
- **Source:** public/openlearn/content/jee/mathematics/functions/periodic-functions-and-fundamental-period.md

**Front:**
What is the fundamental period of $f(x) = \cos\left(\frac{2x}{5} + 3\right)$?

**Hint:**
Use the scaling formula $T' = \frac{T}{|a|}$ where $T = 2\pi$ and $a = \frac{2}{5}$.

**Solution:**
**Answer:**
1. Base period for $\cos x$ is $2\pi$.
2. Applying $T' = \frac{2\pi}{|2/5|}$ gives $2\pi \times \frac{5}{2} = 5\pi$.
3. The horizontal shift $+3$ does not affect the period.

---

## Card 17
- **Type:** application
- **Difficulty:** hard
- **Tags:** [range-calculation, fractional-part, periodic-functions]
- **Source:** public/openlearn/content/jee/mathematics/functions/periodic-functions-and-fundamental-period.md

**Front:**
For $f(x) = \{x/4\}$ on interval $[0, 4)$, what is the range of $f(x)$?

**Hint:**
Note that on $[0, 4)$, $\frac{x}{4}$ ranges from $0$ to $1$ exclusively.

**Solution:**
**Answer:**
1. As $x$ varies from $0$ to $4$, $\frac{x}{4}$ varies from $0$ to $1$.
2. The fractional part of a number between $0$ and $1$ is the number itself.
3. Hence, the range over one period is $[0, 1)$.

---

## Card 18
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [periodic-functions, range, fundamental-period]
- **Source:** public/openlearn/content/jee/mathematics/functions/periodic-functions-and-fundamental-period.md

**Front:**
When finding the range of a periodic function $f(x)$ with fundamental period $T$, what interval of $x$ is sufficient to examine?

**Hint:**
Think about where the function's complete set of output values is generated.

**Solution:**
**Answer:**
1. Evaluating $f(x)$ over any complete interval of length $T$ (such as $[0, T)$ or $[-\frac{T}{2}, \frac{T}{2})$) is sufficient to determine the exact range of the entire periodic function.

---

## Card 19
- **Type:** application
- **Difficulty:** medium
- **Tags:** [trigonometric-functions, fractional-part, periodicity]
- **Source:** public/openlearn/content/jee/mathematics/functions/periodic-functions-and-fundamental-period.md

**Front:**
Find the fundamental period of $f(x) = \sin(\{x\})$, where $\{\cdot\}$ denotes the fractional part function.

**Hint:**
Since $\{x\}$ has period $1$, evaluate $f(x + 1) = \sin(\{x + 1\})$.

**Solution:**
**Answer:**
1. $\{x + 1\} = \{x\}$, so $\sin(\{x + 1\}) = \sin(\{x\}) = f(x)$.
2. Checking $K \in (0, 1)$: at $x = 0$, $\sin(0) = 0$; at $x = K$, $\sin(K) \neq 0$ for $K \in (0, 1)$.
3. Thus, the fundamental period is $1$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-derived, fundamental-period, tangent-greatest-integer]
- **Source:** public/openlearn/content/jee/mathematics/functions/periodic-functions-and-fundamental-period.quiz.json

**Front:**
Based on quiz problem patterns, what is the fundamental period of $f(x) = \tan\left(\frac{\pi}{2}[x]\right)$?

**Hint:**
Use the equation $[x + T] = 2n + [x]$ with $n = 1$.

**Solution:**
**Answer:**
1. Setting $\tan\left(\frac{\pi}{2}[x+T]\right) = \tan\left(\frac{\pi}{2}[x]\right)$ yields $[x+T] = [x] + 2$.
2. The smallest positive real number $T$ satisfying this identically for all $x$ is $T = 2$.
