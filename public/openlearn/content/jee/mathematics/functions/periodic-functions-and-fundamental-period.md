# Periodic Functions and Finding Fundamental Periods

## Introduction

Many phenomena in physics and engineering such as alternating currents, sound waves, planetary orbits, and simple harmonic motion repeat their behavior at regular intervals. In mathematics, functions that capture this repeating behavior are called **periodic functions**. In JEE Main and JEE Advanced, periodic functions appear both as standalone period-finding problems and as powerful tools to simplify range, domain, and definite integration questions because if you know a periodic function's behavior on just one interval of length $T$, you know its behavior everywhere.

Before starting this lesson, you should be comfortable with:
- Basic trigonometric functions ($\sin x$, $\cos x$, $\tan x$, $\cot x$, $\sec x$, $\csc x$) and their standard domains and ranges.
- The **greatest integer function** $[x]$ (floor function) and **fractional part function** $\{x\} = x - [x]$.
- Basic function transformations such as $f(ax + b)$.

---

## Definition of Periodic Functions and Fundamental Period

A function $f(x)$ is called **periodic** if there exists a positive real number $T > 0$ such that

![Graphs of sin(x) and cos(x) over one fundamental period from 0 to 2pi](assets/sine-cosine-period.webp)
*Figure: Graphs of $\sin x$ and $\cos x$ over one fundamental period from $0$ to $2\pi$.*

$$
f(x + T) = f(x) = f(x - T)
$$

for all values of $x$ within the domain of $f$.

In plain English, shifting the input $x$ by $T$ units to the right or left produces the exact same output, so the graph of $f(x)$ repeats itself identically over every interval of length $T$.

- **Fundamental Period:** If a **smallest positive** number $T$ satisfies $f(x + T) = f(x)$ for all $x$ in the domain of $f$, then $T$ is called the **fundamental period** (or simply the period) of $f(x)$. Note that if $T$ is a period, then $2T, 3T, \dots, nT$ ($n \in \mathbb{N}$) are also periods.
- **Boundary Check Property:** Whenever $0$, $T$, and $-T$ lie in the domain of $f$, a period $T$ must satisfy

$$
f(T) = f(0) = f(-T)
$$

This is a quick necessary condition often used to test candidate values of $T$.

### Constant Functions and Invertibility

1. **Constant Functions:** Every constant function $f(x) = c$ satisfies $f(x + T) = c = f(x)$ for **every** positive real number $T > 0$. Because there is no smallest positive real number, a constant function is **always periodic, with its fundamental period undefined**.
2. **Non-Invertibility of Periodic Functions:** Every periodic function is **non-invertible** (on its full domain). Since $f(x + T) = f(x)$ with $T > 0$, two distinct inputs $x$ and $x + T$ produce the same output, which means $f$ is **many-one** (not one-one) and therefore cannot have an inverse unless its domain is restricted.

### Example 1: Checking Periodicity and Invertibility of a Constant Function

**Problem:** Determine whether $f(x) = \cos x \cos(x + 2) - \cos^2(x + 1)$ is periodic, find its fundamental period if it exists, and state whether it is invertible on $\mathbb{R}$.

**Idea / Strategy:** Simplify the trigonometric expression first to see if it reduces to a constant function.

1. Apply the product-to-sum identity $2\cos A \cos B = \cos(A+B) + \cos(A-B)$ and the half-angle identity $\cos^2 \theta = \frac{1 + \cos 2\theta}{2}$:

$$
f(x) = \frac{1}{2}\left[\cos(2x + 2) + \cos 2\right] - \frac{1}{2}\left[\cos(2x + 2) + 1\right]
$$

2. Cancel the $\frac{1}{2}\cos(2x+2)$ terms:

$$
f(x) = \frac{1}{2}\cos 2 - \frac{1}{2}
$$

3. Since $\frac{1}{2}\cos 2 - \frac{1}{2}$ is independent of $x$, $f(x)$ is a **constant function**.
4. Therefore, $f(x)$ is **periodic**, its **fundamental period is undefined**, and it is **non-invertible**.

---

## Standard Periods of Trigonometric Functions, Powers, and Moduli

Knowing the fundamental periods of standard building-block functions lets you read off periods of complex expressions quickly.

![Graph of the tangent function y = tan(x) showing vertical asymptotes and pi-periodicity](assets/tangent-graph-svg.webp)
*Figure: Graph of $y = \tan x$ showing its repeating branches with fundamental period $\pi$.*

| Function Family | Examples | Fundamental Period |
| :--- | :--- | :--- |
| Odd powers of $\sin, \cos, \sec, \csc$ | $\sin x, \cos^3 x, \sec^5 x, \csc x$ | $2\pi$ |
| Non-zero even powers or modulus of $\sin, \cos, \sec, \csc$ | $\sin^2 x, \cos^4 x, \lvert\sin x\rvert, \lvert\sec x\rvert$ | $\pi$ |
| Non-zero integral powers of $\tan, \cot$ | $\tan x, \tan^2 x, \tan^3 x, \cot^4 x$ | $\pi$ |
| Fractional part function | $\{x\} = x - [x]$ | $1$ |
| Symmetric modulus sum of sine and cosine | $\lvert\sin x\rvert + \lvert\cos x\rvert$ | $\frac{\pi}{2}$ |

**Why does $|\sin x| + |\cos x|$ have period $\frac{\pi}{2}$?**
Replacing $x$ with $x + \frac{\pi}{2}$ gives

$$
\left|\sin\left(x + \frac{\pi}{2}\right)\right| + \left|\cos\left(x + \frac{\pi}{2}\right)\right| = |\cos x| + |-\sin x| = |\sin x| + |\cos x|
$$

Testing $K = \frac{\pi}{4}$: at $x = 0$, the value is $0 + 1 = 1$, whereas at $x = \frac{\pi}{4}$, the value is $\frac{1}{\sqrt{2}} + \frac{1}{\sqrt{2}} = \sqrt{2} \neq 1$. Thus $\frac{\pi}{2}$ is the smallest positive period.

### Example 2: Simplifying Before Finding the Period

**Problem:** Find the fundamental period of

$$
f(x) = \frac{(1 + \sin x)(1 + \sec x)}{(1 + \cos x)(1 + \csc x)}
$$

**Idea / Strategy:** Algebraic and trigonometric simplification often collapses a complicated ratio into a single standard periodic function just remember to respect domain restrictions.

1. Rewrite $\sec x = \frac{1}{\cos x}$ and $\csc x = \frac{1}{\sin x}$ (for $\cos x \neq 0, -1$ and $\sin x \neq 0, -1$):

$$
f(x) = \frac{(1 + \sin x)\left(1 + \frac{1}{\cos x}\right)}{(1 + \cos x)\left(1 + \frac{1}{\sin x}\right)} = \frac{(1 + \sin x)\left(\frac{\cos x + 1}{\cos x}\right)}{(1 + \cos x)\left(\frac{\sin x + 1}{\sin x}\right)}
$$

2. Cancel the common non-zero factors $(1 + \sin x)$ and $(1 + \cos x)$:

$$
f(x) = \frac{\sin x}{\cos x} = \tan x
$$

3. Since $\tan x$ has fundamental period $\pi$ (and the excluded points $\sin x = -1$, $\cos x = -1$ repeat every $2\pi$, while $\sin x = 0$, $\cos x = 0$ repeat every $\pi$, preserving the $\pi$-periodicity of the domain), the fundamental period of $f(x)$ is $\pi$.

---

## Scaling and Shifting: Period of $f(ax + b)$

**Theorem:** If $f(x)$ is periodic with fundamental period $T$, then for any real constants $a \neq 0$ and $b$, the function $g(x) = f(ax + b)$ is periodic with fundamental period

![Periodic sawtooth waveform illustrating repeating linear segments similar to the fractional part function](assets/sawtooth-wave-svg.webp)
*Figure: A periodic sawtooth wave illustrating repeating linear segments analogous to the fractional part function $\{x\}$.*

$$
T' = \frac{T}{|a|}
$$

**Intuition:** Adding $b$ shifts the graph horizontally without stretching it, so $b$ does not change the period. Multiplying $x$ by $a$ compresses (if $|a| > 1$) or stretches (if $0 < |a| < 1$) the horizontal axis by a factor of $|a|$, dividing the period by $|a|$.

**Step-by-Step Proof:**
Let $f(x + T) = f(x)$ for all $x$ in the domain of $f$, and suppose $T'$ is the period of $f(ax + b)$, so that

$$
f\left[a(x + T') + b\right] = f(ax + b)
$$

1. Expand the argument on the left-hand side:

$$
f(ax + b + aT') = f(ax + b)
$$

2. Substitute $y = ax + b$:

$$
f(y + aT') = f(y) = f(y + T)
$$

3. Since $T$ is the smallest positive period of $f$, we require $|aT'| = T$, which gives

$$
T' = \frac{T}{|a|}
$$

### Example 3: Shifting Inside the Greatest Integer Function

**Problem:** Find the fundamental period of $f(x) = x - [x - b]$, where $b \in \mathbb{R}$ and $[\cdot]$ denotes the greatest integer function.

**Idea / Strategy:** Express $f(x)$ in terms of the fractional part function $\{u\} = u - [u]$.

1. Add and subtract $b$ to match the argument inside the greatest integer bracket:

$$
f(x) = (x - b) - [x - b] + b
$$

2. Using the identity $u - [u] = \{u\}$ with $u = x - b$:

$$
f(x) = b + \{x - b\}
$$

3. Since $\{x\}$ has fundamental period $1$, $\{x - b\} = \{1 \cdot x - b\}$ has period $\frac{1}{|1|} = 1$. Adding the constant $b$ shifts the graph vertically and does not affect the period.
4. Hence, the fundamental period of $f(x)$ is $1$.

### Example 4: Finding an Unknown Scaling Parameter

**Problem:** If the fundamental period of $f(x) = |\sin(ax)| + |\cos(ax)|$ (with $a > 0$) is $\frac{\pi}{12}$, find the value of $a$.

**Idea / Strategy:** Use the base period of $|\sin x| + |\cos x|$ and apply the $\frac{T}{|a|}$ scaling rule.

1. Let $g(x) = |\sin x| + |\cos x|$. Its fundamental period is $T = \frac{\pi}{2}$.
2. Since $f(x) = g(ax)$, the fundamental period of $f(x)$ is

$$
T' = \frac{T}{|a|} = \frac{\pi / 2}{a}
$$

3. Equating this to the given period $\frac{\pi}{12}$:

$$
\frac{\pi}{2a} = \frac{\pi}{12} \implies 2a = 12 \implies a = 6
$$

---

## Combining Periodic Functions: The LCM Rule

Suppose $f(x)$ and $g(x)$ are periodic functions with fundamental periods $T_1$ and $T_2$ respectively. Then a period (not necessarily the fundamental period) of $h(x) = f(x) \pm g(x)$ (or $f(x) \cdot g(x)$, $f(x)/g(x)$) is given by

$$
T = \text{LCM}(T_1, T_2)
$$

subject to three critical rules:

1. **Rational Ratio Condition:** $\text{LCM}(T_1, T_2)$ exists **if and only if** the ratio $\frac{T_1}{T_2}$ is a **rational number**. If $\frac{T_1}{T_2}$ is irrational, no common multiple exists.
2. **LCM of Fractions Formula:** If $T_1 = \frac{a}{b}$ and $T_2 = \frac{p}{q}$ (in lowest terms, or common-factor-free rational multiples of $\pi$), then

$$
\text{LCM}\left(\frac{a}{b}, \frac{p}{q}\right) = \frac{\text{LCM}(a, p)}{\text{HCF}(b, q)}
$$

3. **Check for a Smaller Period $K$:** The LCM gives a guaranteed period, **not always the fundamental period**. If there exists a positive number $K < \text{LCM}(T_1, T_2)$ (such as a divisor of the LCM) for which $h(x + K) = h(x)$ for all $x$ in the domain, then $K$ is the fundamental period.

### Example 5: Sum and Difference of Three Trigonometric Terms

**Problem:** Find the fundamental period of $f(x) = e^{\ln(\sin x)} + \tan^3 x - \csc(3x - 5)$.

**Idea / Strategy:** Simplify each term (checking its domain), find each term's period, and take the LCM.

1. For $\ln(\sin x)$ to be defined, we must have $\sin x > 0$. On this domain, $e^{\ln(\sin x)} = \sin x$, whose period is $T_1 = 2\pi$.
2. $\tan^3 x$ is an odd/integral power of $\tan x$, so its period is $T_2 = \pi$.
3. $\csc(3x - 5)$ has base period $2\pi$, so by the $f(ax+b)$ rule, its period is $T_3 = \frac{2\pi}{|3|} = \frac{2\pi}{3}$.
4. Compute the LCM of $T_1, T_2, T_3$:

$$
T = \text{LCM}\left(\frac{2\pi}{1}, \frac{\pi}{1}, \frac{2\pi}{3}\right) = \frac{\text{LCM}(2, 1, 2)}{\text{HCF}(1, 1, 3)}\pi = \frac{2}{1}\pi = 2\pi
$$

5. Could $\pi$ be a period? No, because $\sin(x + \pi) = -\sin x$, which is negative whenever $\sin x > 0$, so $x + \pi$ is not even in the domain of $e^{\ln(\sin x)}$. Thus, the fundamental period is $2\pi$.

### Example 6: LCM of Fractional Multiples of $\pi$

**Problem:** Find the fundamental period of a function $f(x)$ formed by combining terms with periods corresponding to $\sin\left(\frac{3x}{2}\right)$, $\cos\left(\frac{x}{3}\right)$, and $\tan\left(\frac{2x}{3}\right)$.

**Idea / Strategy:** Compute each individual period using $T/|a|$, then apply the fraction LCM formula.

1. Individual periods:
   - For $\sin\left(\frac{3x}{2}\right)$: $T_1 = \frac{2\pi}{3/2} = \frac{4\pi}{3}$.
   - For $\cos\left(\frac{x}{3}\right)$: $T_2 = \frac{2\pi}{1/3} = 6\pi = \frac{6\pi}{1}$.
   - For $\tan\left(\frac{2x}{3}\right)$: $T_3 = \frac{\pi}{2/3} = \frac{3\pi}{2}$.
2. Apply $\text{LCM}\left(\frac{a}{b}, \frac{p}{q}, \frac{r}{s}\right) = \frac{\text{LCM}(a, p, r)}{\text{HCF}(b, q, s)}$:

$$
T = \frac{\text{LCM}(4, 6, 3)}{\text{HCF}(3, 1, 2)}\pi = \frac{12}{1}\pi = 12\pi
$$

3. Hence, the period is $12\pi$.

### Example 7: Quotient of Modulus Trigonometric Functions

**Problem:** Find the fundamental period of

$$
f(x) = \frac{|\sin x + \cos x|}{|\sin x| + |\cos x|}
$$

**Idea / Strategy:** Find the periods of the numerator and denominator separately, take their LCM, and verify that no smaller period exists.

1. Numerator: $|\sin x + \cos x| = \sqrt{2}\left|\sin\left(x + \frac{\pi}{4}\right)\right|$, which has fundamental period $T_1 = \pi$.
2. Denominator: $|\sin x| + |\cos x|$ has fundamental period $T_2 = \frac{\pi}{2}$.
3. Taking the LCM:

$$
\text{LCM}\left(\pi, \frac{\pi}{2}\right) = \pi
$$

4. Check whether $K = \frac{\pi}{2}$ could be a period:
   - At $x = \frac{\pi}{4}$: $f\left(\frac{\pi}{4}\right) = \frac{|\frac{1}{\sqrt{2}} + \frac{1}{\sqrt{2}}|}{\frac{1}{\sqrt{2}} + \frac{1}{\sqrt{2}}} = 1$.
   - At $x = \frac{\pi}{4} + \frac{\pi}{2} = \frac{3\pi}{4}$: $f\left(\frac{3\pi}{4}\right) = \frac{|\frac{1}{\sqrt{2}} - \frac{1}{\sqrt{2}}|}{\frac{1}{\sqrt{2}} + \frac{1}{\sqrt{2}}} = 0 \neq 1$.
5. Since $f(x + \pi) = f(x)$ and $\frac{\pi}{2}$ fails, the fundamental period is $\pi$.

### Example 8: Combining Exponential Fractional Part and $n$ Cosine Terms

**Problem:** Find the fundamental period of

$$
f(x) = e^{x - [x]} + \cos(\pi x) + \cos(2\pi x) + \dots + \cos(n\pi x)
$$

where $n \in \mathbb{N}$ and $[\cdot]$ denotes the greatest integer function.

**Idea / Strategy:** Recognize $x - [x] = \{x\}$, find the period of each term, and take the LCM.

1. Since $x - [x] = \{x\}$ has period $1$, the composite term $e^{\{x\}}$ also has fundamental period $T_0 = 1$.
2. For the cosine terms:
   - $\cos(\pi x)$ has period $T_1 = \frac{2\pi}{\pi} = 2$.
   - $\cos(2\pi x)$ has period $T_2 = \frac{2\pi}{2\pi} = 1$.
   - In general, $\cos(k\pi x)$ has period $T_k = \frac{2}{k}$ for $k = 1, 2, \dots, n$.
3. Take the LCM of all periods:

$$
T = \text{LCM}\left(1, 2, 1, \frac{2}{3}, \dots, \frac{2}{n}\right) = \frac{\text{LCM}(1, 2, 2, \dots, 2)}{\text{HCF}(1, 1, 1, 3, \dots, n)} = \frac{2}{1} = 2
$$

4. Note that $K = 1$ is not a period because $\cos(\pi(x + 1)) = -\cos(\pi x) \neq \cos(\pi x)$. Therefore, the fundamental period is $2$.

---

## Composite Functions, Greatest Integer, and Definition-Based Periodicity

When a function involves nested compositions like $\cos(\sin x)$ or greatest integer expressions like $\tan\left(\frac{\pi}{2}[x]\right)$, the LCM rule alone may not apply or may give a non-fundamental period. In these cases:
- Use the **definition directly**: solve $f(x + T) = f(x)$ for the smallest $T > 0$.
- Test **specific values** (like $x = 0$) to narrow down candidate $T$, then verify for all $x$.
- For **range** of a periodic function, you only need to analyze $f(x)$ over **one complete period** $[0, T)$.

### Example 9: Tangent of a Greatest Integer Expression

**Problem:** Find the fundamental period of $f(x) = \tan\left(\frac{\pi}{2}[x]\right)$, where $[\cdot]$ denotes the greatest integer function.

**Idea / Strategy:** Apply the periodicity equation $f(x + T) = f(x)$ using the $\pi$-periodicity of $\tan \theta$.

1. Set $f(x + T) = f(x)$:

$$
\tan\left(\frac{\pi}{2}[x + T]\right) = \tan\left(\frac{\pi}{2}[x]\right)
$$

2. Since $\tan A = \tan B \iff A = n\pi + B$ ($n \in \mathbb{Z}$):

$$
\frac{\pi}{2}[x + T] = n\pi + \frac{\pi}{2}[x] \implies [x + T] = 2n + [x]
$$

3. For the smallest positive $T$ that holds for all $x$ in the domain, take $n = 1$:

$$
[x + T] = [x] + 2
$$

4. Using the property $[x + m] = [x] + m$ for integers $m$, this holds identically when $T = 2$. (Note that when $[x]$ is odd, $\frac{\pi}{2}[x]$ is an odd multiple of $\frac{\pi}{2}$ where $\tan$ is undefined, and this exclusion also repeats every $2$ units.)
5. Thus, the fundamental period is $2$.

### Example 10: Nested Trigonometric Composition (Checking Smaller $K$)

**Problem:** Find the fundamental period of $f(x) = \cos(\sin x) + \cos(\cos x)$.

**Idea / Strategy:** Although $\cos(\sin x)$ and $\cos(\cos x)$ each have period $\pi$, their symmetric combination repeats faster! Use $f(x + T) = f(x)$ at $x = 0$ to find a candidate $T < \pi$, then verify it for all $x$.

1. Suppose $f(x)$ is periodic with period $T > 0$:

$$
\cos(\sin(x + T)) + \cos(\cos(x + T)) = \cos(\sin x) + \cos(\cos x)
$$

2. Put $x = 0$:

$$
\cos(\sin T) + \cos(\cos T) = \cos(0) + \cos(1) = \cos\left(\cos\frac{\pi}{2}\right) + \cos\left(\sin\frac{\pi}{2}\right)
$$

3. Comparing the terms suggests $T = \frac{\pi}{2}$.
4. Verify $T = \frac{\pi}{2}$ for all $x \in \mathbb{R}$:

$$
f\left(x + \frac{\pi}{2}\right) = \cos\left(\sin\left(x + \frac{\pi}{2}\right)\right) + \cos\left(\cos\left(x + \frac{\pi}{2}\right)\right) = \cos(\cos x) + \cos(-\sin x) = \cos(\sin x) + \cos(\cos x) = f(x)
$$

5. Could any $T \in \left(0, \frac{\pi}{2}\right)$ work? At $x = 0$, $\cos(\sin T) + \cos(\cos T) = 1 + \cos 1$. Since $\cos u$ is strictly decreasing on $[1]$ and $\sin T, \cos T \in (0, 1)$ for $T \in (0, \pi/2)$, both $\cos(\sin T) < 1$ and $\cos(\cos T)$ cannot reach $1$ unless $\sin T = 0$ or $\cos T = 0$. The smallest positive solution is $T = \frac{\pi}{2}$.
6. Hence, the fundamental period is $\frac{\pi}{2}$.

### Example 11: JEE Multi-Part Problem on Composite GIF/Fractional-Part Period and Domain

**Problem:** Given the function

$$
f_1(x) = e^{\tan\left\{\frac{x}{4}\right\}} + \cos\left(\pi \frac{1 - 2[x]}{2}\right) + \sin\left(\frac{\pi[x]}{2}\right)
$$

whose fundamental period is $p$, and $y = \sqrt{2p + \frac{p}{2}[x] - [x]^2}$ with domain $[q, r)$ (where $\{\cdot\}$ and $[\cdot]$ denote the fractional part and greatest integer functions respectively):
1. Determine whether $p$ is irrational, prime, composite, or neither prime nor composite.
2. Find the value of $r - q - 1$.

**Idea / Strategy:** Simplify each term of $f_1(x)$ first especially the middle cosine term to find $p$, then solve the square-root domain inequality for $[x]$.

1. **Analyze the three terms of $f_1(x)$:**
   - First term: $\left\{\frac{x}{4}\right\}$ has period $\frac{1}{1/4} = 4$, so $e^{\tan\{x/4\}}$ has period $4$ (note $\left\{\frac{x}{4}\right\} \in [0, 1)$, so $\tan\left\{\frac{x}{4}\right\}$ is always defined since $1 < \frac{\pi}{2}$).
   - Second term:

$$
\cos\left(\pi \frac{1 - 2[x]}{2}\right) = \cos\left(\frac{\pi}{2} - \pi[x]\right) = \sin(\pi[x]) = 0 \quad \forall x \in \mathbb{R}
$$

because $[x]$ is always an integer.
   - Third term: $\sin\left(\frac{\pi[x]}{2}\right)$ repeats when $\frac{\pi[x+T]}{2} = \frac{\pi[x]}{2} + 2\pi$, i.e., $[x+T] = [x] + 4$, which gives period $4$.
2. Therefore, the fundamental period of $f_1(x)$ is $p = 4$, which is a **composite number**.
3. **Find the domain of $y$:** Substitute $p = 4$ into $y = \sqrt{2p + \frac{p}{2}[x] - [x]^2}$:

$$
y = \sqrt{8 + 2[x] - [x]^2}
$$

4. For $y$ to be real, the expression inside the square root must be non-negative:

$$
8 + 2[x] - [x]^2 \ge 0 \implies [x]^2 - 2[x] - 8 \le 0 \implies ([x] - 4)([x] + 2) \le 0
$$

5. Thus $-2 \le [x] \le 4$. Since $[x]$ is an integer, $[x] \in \{-2, -1, 0, 1, 2, 3, 4\}$, which corresponds to

$$
-2 \le x < 5 \implies x \in [-2, 5)
$$

6. Comparing with $[q, r)$, we get $q = -2$ and $r = 5$, so

$$
r - q - 1 = 5 - (-2) - 1 = 6
$$

### Example 12: JEE Level   Period and Range of a Composite GIF/Fractional-Part Function

**Problem:** If the range of the function

$$f(x) = \left\{\frac{x}{4}\right\} + \cos\left(\pi \frac{1 - 2[x]}{2}\right) + \sin\left(\frac{\pi[x]}{2}\right)$$

is $\left[\frac{\alpha}{4}, \frac{\beta}{4}\right) \cup \left[\frac{\gamma}{4}, \frac{\delta}{4}\right) \cup \left[\frac{2\gamma + 1}{4}, \frac{\delta}{2}\right)$, find the value of $\alpha^2 + \beta^2 + \gamma^2 + \delta^2$.

**Idea / Strategy:** Find the fundamental period of $f(x)$ first, then evaluate $f(x)$ piecewise on one period $[0, 4)$ and take the union of the resulting intervals.

1. As shown in Example 11:
   - Period of $\left\{\frac{x}{4}\right\}$ is $4$.
   - $\cos\left(\pi\frac{1 - 2[x]}{2}\right) = 0$ for all $x \in \mathbb{R}$.
   - Period of $\sin\left(\frac{\pi[x]}{2}\right)$ is $4$.
   - Hence, $f(x)$ is periodic with fundamental period $4$, and its range over $\mathbb{R}$ equals its range over $[0, 4)$.
2. Break $[0, 4)$ into unit intervals where $[x]$ is constant (note that on $[0, 4)$, $\left\{\frac{x}{4}\right\} = \frac{x}{4}$):

| Interval for $x$ | $[x]$ | $\sin\left(\frac{\pi[x]}{2}\right)$ | Formula for $f(x)$ | Output Interval |
| :--- | :---: | :---: | :--- | :--- |
| $[0, 1)$ | $0$ | $0$ | $\frac{x}{4}$ | $\left[0, \frac{1}{4}\right)$ |
| $[1, 2)$ | $1$ | $1$ | $\frac{x}{4} + 1$ | $\left[\frac{5}{4}, \frac{3}{2}\right)$ |
| $[2, 3)$ | $2$ | $0$ | $\frac{x}{4}$ | $\left[\frac{2}{4}, \frac{3}{4}\right)$ |
| $[3, 4)$ | $3$ | $-1$ | $\frac{x}{4} - 1$ | $\left[-\frac{1}{4}, 0\right)$ |

3. Taking the union of all four intervals (and merging $\left[-\frac{1}{4}, 0\right) \cup \left[0, \frac{1}{4}\right) = \left[-\frac{1}{4}, \frac{1}{4}\right)$):

$$\text{Range} = \left[-\frac{1}{4}, \frac{1}{4}\right) \cup \left[\frac{2}{4}, \frac{3}{4}\right) \cup \left[\frac{5}{4}, \frac{3}{2}\right)$$

4. Matching with $\left[\frac{\alpha}{4}, \frac{\beta}{4}\right) \cup \left[\frac{\gamma}{4}, \frac{\delta}{4}\right) \cup \left[\frac{2\gamma + 1}{4}, \frac{\delta}{2}\right)$ gives $\alpha = -1$, $\beta = 1$, $\gamma = 2$, and $\delta = 3$ (and indeed $\frac{2\gamma + 1}{4} = \frac{5}{4}$ and $\frac{\delta}{2} = \frac{3}{2}$).
5. Therefore:

$$\alpha^2 + \beta^2 + \gamma^2 + \delta^2 = (-1)^2 + 1^2 + 2^2 + 3^2 = 1 + 1 + 4 + 9 = 15$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Definition of periodic function | $f(x + T) = f(x) = f(x - T)$ | $T > 0$, $\forall x \in \text{Domain}(f)$ |
| Boundary check | $f(T) = f(0) = f(-T)$ | $0, T, -T \in \text{Domain}(f)$ |
| Odd powers of $\sin, \cos, \sec, \csc$ | $T = 2\pi$ | Standard trig domains |
| Even powers or modulus of $\sin, \cos, \sec, \csc$ | $T = \pi$ | Non-zero even power |
| Integral powers of $\tan, \cot$ | $T = \pi$ | Non-zero integral power |
| Linear scaling and shift $f(ax + b)$ | $T' = \frac{T}{\lvert a \rvert}$ | $a \neq 0$ |
| Fractional part $\{x\}$ | $T = 1$ | $x \in \mathbb{R}$ |
| Sum / difference $f(x) \pm g(x)$ | $T = \text{LCM}(T_1, T_2)$ | $\frac{T_1}{T_2} \in \mathbb{Q}$; check smaller $K$ |
| LCM of fractions | $\text{LCM}\left(\frac{a}{b}, \frac{p}{q}\right) = \frac{\text{LCM}(a, p)}{\text{HCF}(b, q)}$ | Fractions in lowest terms |
| Constant function $f(x) = c$ | Periodic, fundamental period undefined | $x \in \mathbb{R}$ |
| Invertibility of periodic functions | Never invertible on full periodic domain | Many-one function |

---

## Common Mistakes and JEE Traps

1. **Assuming the LCM is always the fundamental period:**
   - **Wrong:** Writing that the fundamental period of $\cos(\sin x) + \cos(\cos x)$ is $\text{LCM}(\pi, \pi) = \pi$.
   - **Right:** $\text{LCM}(T_1, T_2)$ is only *a* period; always check whether a smaller $K$ (like $\frac{\pi}{2}$ here) satisfies $f(x + K) = f(x)$.
2. **Ignoring domain restrictions when simplifying:**
   - **Wrong:** Treating $e^{\ln(\sin x)}$ as $\sin x$ everywhere and concluding $\pi$ could work in combinations, or cancelling $(1 + \sin x)$ without checking if the domain loses periodicity.
   - **Right:** $e^{\ln(\sin x)}$ is defined only when $\sin x > 0$; always check that $x + T$ stays inside the domain of $f$.
3. **Saying a constant function is non-periodic:**
   - **Wrong:** Claiming $f(x) = 5$ is not periodic because it has no fundamental period.
   - **Right:** Every constant function is **periodic**, and its **fundamental period is undefined** because no smallest positive $T$ exists.
4. **Taking $\text{LCM}$ when $\frac{T_1}{T_2}$ is irrational:**
   - **Wrong:** Trying to find a common period for two periodic functions whose period ratio is irrational (e.g., $2\pi$ and $1$).
   - **Right:** $\text{LCM}(T_1, T_2)$ is defined only when $\frac{T_1}{T_2}$ is rational.

---

## Quick Check (Try It Yourself)

1. Find the fundamental period of $f(x) = \sin\left(\frac{3x}{2}\right) + \cos\left(\frac{x}{3}\right) + \tan\left(\frac{2x}{3}\right)$.

<details>
<summary>Show Answer & Explanation</summary>

The individual periods are $T_1 = \frac{2\pi}{3/2} = \frac{4\pi}{3}$, $T_2 = \frac{2\pi}{1/3} = 6\pi$, and $T_3 = \frac{\pi}{2/3} = \frac{3\pi}{2}$. Taking their LCM:

$$T = \frac{\text{LCM}(4, 6, 3)}{\text{HCF}(3, 1, 2)}\pi = \frac{12}{1}\pi = 12\pi$$

</details>

2. Find the fundamental period of $f(x) = |\sin(4x)| + |\cos(4x)|$.

<details>
<summary>Show Answer & Explanation</summary>

Since $g(x) = |\sin x| + |\cos x|$ has fundamental period $\frac{\pi}{2}$, scaling $x$ by $4$ gives

$$T = \frac{\pi / 2}{|4|} = \frac{\pi}{8}$$

</details>

3. Is the function $f(x) = \cos x \cos(x + 2) - \cos^2(x + 1)$ invertible on $\mathbb{R}$? What is its fundamental period?

<details>
<summary>Show Answer & Explanation</summary>

Simplifying gives $f(x) = \frac{1}{2}\cos 2 - \frac{1}{2}$, which is a constant function. Therefore, it is **not invertible** (it is many-one), and it is **periodic with its fundamental period undefined**.

</details>

