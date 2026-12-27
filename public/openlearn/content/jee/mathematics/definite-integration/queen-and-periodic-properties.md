# Queen Property and Periodic Functions

## Introduction

Evaluating definite integrals over symmetric or repeating intervals can quickly become tedious if you try to find an antiderivative directly especially when the integrand involves absolute values, greatest integer functions, or fractional part functions. Two high-leverage tools in JEE Calculus, the **Queen Property** and the **Jack (Periodic) Property**, allow you to fold an interval in half or collapse dozens of repeating cycles into a single fundamental period.

Think of the Queen Property like folding a sheet of paper in half: instead of integrating across $[0, 2a]$, you fold $[a, 2a]$ back onto $[0, a]$ and pair $f(x)$ with $f(2a - x)$. Think of the Periodic Property like tiling a floor: if a pattern repeats every $T$ units, you only need to measure the area of **one tile** and multiply by the number of tiles.

**Prerequisites:**
- Basic definite integration and the Fundamental Theorem of Calculus
- Splitting integrals at points of discontinuity or sign change ($\int_a^b f(x)\,dx = \int_a^c f(x)\,dx + \int_c^b f(x)\,dx$)
- The King Property: $\int_0^a f(x)\,dx = \int_0^a f(a - x)\,dx$
- Familiarity with $\{x\}$ (fractional part) and $[x]$ (greatest integer function)

---

## Property P-6: The Queen Property

### Intuition and Formula

When integrating a function from $0$ to $2a$, we can split the interval at its midpoint $a$ and reflect the second half $[a, 2a]$ onto $[0, a]$. This pairs every point $x \in [0, a]$ with its mirror image $2a - x \in [a, 2a]$:

$$
\int_0^{2a} f(x)\,dx = \int_0^a f(x)\,dx + \int_0^a f(2a - x)\,dx
$$

This immediately gives two powerful symmetry shortcuts:

$$
\int_0^{2a} f(x)\,dx = \begin{cases} 0 & \text{if } f(2a - x) = -f(x) \\ 2\int_0^a f(x)\,dx & \text{if } f(2a - x) = f(x) \end{cases}
$$

### Step-by-Step Proof

Start by splitting the integral at $x = a$:

$$
\int_0^{2a} f(x)\,dx = \int_0^a f(x)\,dx + \int_a^{2a} f(x)\,dx
$$

In the second integral $\int_a^{2a} f(x)\,dx$, substitute $x = a + t$, so $dx = dt$. When $x = a$, $t = 0$; when $x = 2a$, $t = a$:

$$
\int_a^{2a} f(x)\,dx = \int_0^a f(a + t)\,dt
$$

Now apply the King Property ($\int_0^a g(t)\,dt = \int_0^a g(a - t)\,dt$) to $g(t) = f(a + t)$:

$$
\int_0^a f(a + t)\,dt = \int_0^a f\bigl(a + (a - t)\bigr)\,dt = \int_0^a f(2a - t)\,dt = \int_0^a f(2a - x)\,dx
$$

Substituting this back into the split integral yields:

$$
\int_0^{2a} f(x)\,dx = \int_0^a f(x)\,dx + \int_0^a f(2a - x)\,dx
$$

From here:
- If $f(2a - x) = -f(x)$, the two integrals cancel to $0$.
- If $f(2a - x) = f(x)$, the two integrals are identical, giving $2\int_0^a f(x)\,dx$.

### Example 1: Trigonometric Cancellation via Queen Property

Evaluate:

$$
I = \int_0^\pi \cot x \cos^2 x\,dx
$$

**Idea / Strategy:** The upper limit is $\pi$ (so $2a = \pi$, meaning $a = \frac{\pi}{2}$). Test $f(\pi - x)$ using the Queen Property to see if the integrand flips sign.

**Step 1: Define $f(x)$ and evaluate $f(\pi - x)$.**

Let $f(x) = \cot x \cos^2 x$. Replacing $x$ with $\pi - x$:

$$
f(\pi - x) = \cot(\pi - x)\cos^2(\pi - x)
$$

Using $\cot(\pi - x) = -\cot x$ and $\cos(\pi - x) = -\cos x$:

$$
f(\pi - x) = (-\cot x)(-\cos x)^2 = -\cot x \cos^2 x = -f(x)
$$

**Step 2: Apply the Queen Property.**

Since $f(\pi - x) = -f(x)$, the integral over $[0, \pi]$ vanishes:

$$
I = \int_0^\pi \cot x \cos^2 x\,dx = 0
$$

### Example 2: Half-Interval Reduction and Substitution

Evaluate:

$$
I = \int_0^\pi \frac{dx}{1 + 3\cos^2 x}
$$

**Idea / Strategy:** Here $2a = \pi$. Since $\cos^2(\pi - x) = \cos^2 x$, the integrand is symmetric about $x = \frac{\pi}{2}$. Use the Queen Property to halve the interval to $\left[0, \frac{\pi}{2}\right]$, then divide numerator and denominator by $\cos^2 x$ to convert into $\tan x$.

**Step 1: Apply the Queen Property.**

Let $f(x) = \frac{1}{1 + 3\cos^2 x}$. Check $f(\pi - x)$:

$$
f(\pi - x) = \frac{1}{1 + 3\cos^2(\pi - x)} = \frac{1}{1 + 3(-\cos x)^2} = \frac{1}{1 + 3\cos^2 x} = f(x)
$$

Since $f(\pi - x) = f(x)$:

$$
I = 2\int_0^{\pi/2} \frac{dx}{1 + 3\cos^2 x}
$$

**Step 2: Divide numerator and denominator by $\cos^2 x$.**

For $x \in \left[0, \frac{\pi}{2}\right)$, $\cos x \neq 0$, so:

$$
I = 2\int_0^{\pi/2} \frac{\sec^2 x}{\sec^2 x + 3}\,dx = 2\int_0^{\pi/2} \frac{\sec^2 x}{(1 + \tan^2 x) + 3}\,dx = 2\int_0^{\pi/2} \frac{\sec^2 x}{4 + \tan^2 x}\,dx
$$

**Step 3: Substitute $t = \tan x$ and handle the upper limit carefully.**

Let $t = \tan x$, so $dt = \sec^2 x\,dx$. Using $\int \frac{dt}{2^2 + t^2} = \frac{1}{2}\tan^{-1}\left(\frac{t}{2}\right)$:

$$
I = 2 \cdot \frac{1}{2}\left[\tan^{-1}\left(\frac{\tan x}{2}\right)\right]_0^{\pi/2} = \left[\tan^{-1}\left(\frac{\tan x}{2}\right)\right]_0^{\pi/2}
$$

Because $\tan\left(\frac{\pi}{2}\right)$ is undefined, we evaluate the upper limit as a left-hand limit as $x \to \left(\frac{\pi}{2}\right)^-$:

$$
I = \lim_{x \to (\pi/2)^-} \tan^{-1}\left(\frac{\tan x}{2}\right) - \tan^{-1}\left(\frac{\tan 0}{2}\right) = \frac{\pi}{2} - 0 = \frac{\pi}{2}
$$

---

## Property P-7: Periodic Functions (Jack Property)

![Graphs of sin(x) and cos(x) over one complete period from 0 to 2pi](content/jee/mathematics/functions/assets/sine-cosine-period.webp)
*Figure: One complete period (0 to 2pi) of sin(x) and cos(x), illustrating periodic repetition and symmetry.*

### Standard Periodic Functions and Periods

A function $f(x)$ is **periodic with period $T$** ($T > 0$) if:

$$
f(T + x) = f(x) \quad \text{for all } x \text{ in the domain of } f
$$

For JEE problems, memorize these standard periods:

| Function | Period $T$ |
| :--- | :--- |
| $\sin x$, $\cos x$ | $2\pi$ |
| $\tan x$, $\cot x$, $\|\sin x\|$, $\|\cos x\|$, $\sin^2 x$ | $\pi$ |
| $\{x\}$, $x - [x]$, $e^{\{x\}}$ | $1$ |

### The Five Periodic Integral Identities

If $f(x)$ is periodic with period $T$, and $m, n \in \mathbb{I}$ (integers), while $a, b \in \mathbb{R}$:

1. **Multiple periods from $0$:**

$$
\int_0^{nT} f(x)\,dx = n\int_0^T f(x)\,dx, \quad n \in \mathbb{I}
$$

2. **Shift invariance over one full period (independent of $a$):**

$$
\int_a^{T+a} f(t)\,dt = \int_0^T f(t)\,dt
$$

3. **Shifted multiple periods:**

$$
\int_a^{a+nT} f(x)\,dx = \int_0^{nT} f(x)\,dx = n\int_0^T f(x)\,dx
$$

4. **Simultaneous integer-period shift of both limits:**

$$
\int_{a+nT}^{b+nT} f(x)\,dx = \int_a^b f(x)\,dx, \quad n \in \mathbb{I}
$$

5. **Integer-multiple bounds $[mT, nT]$:**

$$
\int_{mT}^{nT} f(x)\,dx = (n - m)\int_0^T f(x)\,dx, \quad n, m \in \mathbb{I}
$$

### Step-by-Step Proof of Identity 5

Using the interval-splitting property ($\int_a^b = \int_0^b - \int_0^a$):

$$
\int_{mT}^{nT} f(x)\,dx = \int_0^{nT} f(x)\,dx - \int_0^{mT} f(x)\,dx
$$

Applying Identity 1 ($\int_0^{kT} f(x)\,dx = k\int_0^T f(x)\,dx$) to both terms:

$$
\int_{mT}^{nT} f(x)\,dx = n\int_0^T f(x)\,dx - m\int_0^T f(x)\,dx = (n - m)\int_0^T f(x)\,dx
$$

### Example 3: Exponential of Fractional Part over Integer Limits

Evaluate:

$$
I = \int_{-3}^5 e^{\{x\}}\,dx
$$

where $\{x\}$ denotes the fractional part function.

**Idea / Strategy:** Since $\{x\}$ has period $T = 1$, $e^{\{x\}}$ also has period $T = 1$. Both limits $-3$ and $5$ are integer multiples of $T = 1$, so Identity 5 applies directly.

**Step 1: Apply Identity 5 with $T = 1$, $m = -3$, $n = 5$.**

$$
I = \bigl(5 - (-3)\bigr)\int_0^1 e^{\{x\}}\,dx = 8\int_0^1 e^{\{x\}}\,dx
$$

**Step 2: Simplify $\{x\}$ on $[0, 1)$.**

For $x \in [0, 1)$, $[x] = 0$, so $\{x\} = x - [x] = x$:

$$
I = 8\int_0^1 e^x\,dx = 8\left[e^x\right]_0^1 = 8(e^1 - e^0) = 8(e - 1)
$$

### Example 4: Absolute Value of Cosine over Multiple Periods

Evaluate:

$$
I = \int_0^{4\pi} |\cos x|\,dx
$$

**Idea / Strategy:** $|\cos x|$ is periodic with period $T = \pi$ (not $2\pi$). Here $4\pi = 4T$, so use Identity 1 with $n = 4$ and split $[0, \pi]$ at $\frac{\pi}{2}$ where $\cos x$ changes sign.

**Step 1: Collapse to one period $[0, \pi]$.**

$$
I = 4\int_0^\pi |\cos x|\,dx
$$

**Step 2: Remove the absolute value by splitting at $x = \frac{\pi}{2}$.**

On $\left[0, \frac{\pi}{2}\right]$, $\cos x \ge 0$, so $|\cos x| = \cos x$. On $\left[\frac{\pi}{2}, \pi\right]$, $\cos x \le 0$, so $|\cos x| = -\cos x$:

$$
I = 4\left(\int_0^{\pi/2} \cos x\,dx - \int_{\pi/2}^\pi \cos x\,dx\right)
$$

**Step 3: Integrate and evaluate.**

$$
I = 4\left(\left[\sin x\right]_0^{\pi/2} - \left[\sin x\right]_{\pi/2}^\pi\right) = 4\bigl((1 - 0) - (0 - 1)\bigr) = 4(1 + 1) = 8
$$

### Example 5: Partial Period Remainder with Absolute Sine

Evaluate:

$$
I = \int_0^{16\pi/3} |\sin x|\,dx
$$

**Idea / Strategy:** $|\sin x|$ has period $T = \pi$. Since $\frac{16\pi}{3}$ is not an integer multiple of $\pi$, write $\frac{16\pi}{3} = 5\pi + \frac{\pi}{3}$ and split the integral into $5$ complete periods plus one leftover interval.

**Step 1: Split at $5\pi$ and shift the remainder.**

$$
I = \int_0^{5\pi} |\sin x|\,dx + \int_{5\pi}^{5\pi + \pi/3} |\sin x|\,dx
$$

By Identity 1 on $[0, 5\pi]$ and Identity 4 (with $n = 5$, $T = \pi$) on $\left[5\pi, 5\pi + \frac{\pi}{3}\right]$:

$$
I = 5\int_0^\pi |\sin x|\,dx + \int_0^{\pi/3} |\sin x|\,dx
$$

**Step 2: Evaluate both integrals.**

On $[0, \pi]$ (and hence also on $\left[0, \frac{\pi}{3}\right]$), $\sin x \ge 0$, so $|\sin x| = \sin x$:

$$
I = 5\left[-\cos x\right]_0^\pi + \left[-\cos x\right]_0^{\pi/3}
$$

$$
I = 5\bigl(-\cos\pi - (-\cos 0)\bigr) + \left(-\cos\frac{\pi}{3} - (-\cos 0)\right) = 5(1 + 1) + \left(-\frac{1}{2} + 1\right) = 10 + \frac{1}{2} = \frac{21}{2}
$$

### Example 6: Greatest Integer of Sum of Sine and Cosine

Evaluate:

$$
I = \int_0^{2n\pi} [\sin x + \cos x]\,dx, \quad n \in \mathbb{I}
$$

where $[.]$ denotes the greatest integer function.

**Idea / Strategy:** Since $\sin x + \cos x$ has period $T = 2\pi$, the function $[\sin x + \cos x]$ also has period $2\pi$. Reduce $[0, 2n\pi]$ to $n$ times the integral over $[0, 2\pi]$, then write $\sin x + \cos x = \sqrt{2}\sin\left(x + \frac{\pi}{4}\right)$ to find every subinterval where $[\sin x + \cos x]$ takes a constant integer value.

**Step 1: Apply Identity 1 with $T = 2\pi$.**

$$
I = n\int_0^{2\pi} [\sin x + \cos x]\,dx
$$

**Step 2: Determine the piecewise values of $[\sin x + \cos x]$ on $[0, 2\pi]$.**

Note that $\sin x + \cos x = \sqrt{2}\sin\left(x + \frac{\pi}{4}\right) \in [-\sqrt{2}, \sqrt{2}]$, so $[\sin x + \cos x]$ can only take values in $\{-2, -1, 0, 1\}$. The boundary points occur where $\sin x + \cos x \in \{-1, 0, 1\}$:
- $\sin x + \cos x = 1$ at $x = 0, \frac{\pi}{2}, 2\pi$
- $\sin x + \cos x = 0$ at $x = \frac{3\pi}{4}, \frac{7\pi}{4}$
- $\sin x + \cos x = -1$ at $x = \pi, \frac{3\pi}{2}$

| Subinterval of $[0, 2\pi]$ | Range of $\sin x + \cos x$ | $[\sin x + \cos x]$ | Subinterval Length | Contribution to $\int_0^{2\pi}$ |
| :--- | :--- | :--- | :--- | :--- |
| $\left[0, \frac{\pi}{2}\right]$ | $[1, \sqrt{2}]$ | $1$ | $\frac{\pi}{2}$ | $1 \cdot \frac{\pi}{2} = \frac{\pi}{2}$ |
| $\left(\frac{\pi}{2}, \frac{3\pi}{4}\right]$ | $[0, 1)$ | $0$ | $\frac{\pi}{4}$ | $0$ |
| $\left(\frac{3\pi}{4}, \pi\right]$ | $[-1, 0)$ | $-1$ | $\frac{\pi}{4}$ | $(-1)\cdot\frac{\pi}{4} = -\frac{\pi}{4}$ |
| $\left(\pi, \frac{3\pi}{2}\right)$ | $[-\sqrt{2}, -1)$ | $-2$ | $\frac{\pi}{2}$ | $(-2)\cdot\frac{\pi}{2} = -\pi$ |
| $\left[\frac{3\pi}{2}, \frac{7\pi}{4}\right)$ | $[-1, 0)$ | $-1$ | $\frac{\pi}{4}$ | $(-1)\cdot\frac{\pi}{4} = -\frac{\pi}{4}$ |
| $\left[\frac{7\pi}{4}, 2\pi\right)$ | $[0, 1)$ | $0$ | $\frac{\pi}{4}$ | $0$ |

*(At the single endpoint $x = 2\pi$, the integrand is $1$, which does not affect the integral.)*

**Step 3: Sum the contributions and multiply by $n$.**

$$
\int_0^{2\pi} [\sin x + \cos x]\,dx = \frac{\pi}{2} + 0 - \frac{\pi}{4} - \pi - \frac{\pi}{4} + 0 = -\pi
$$

Therefore:

$$
I = n(-\pi) = -n\pi
$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Queen Property (General) | $\int_0^{2a} f(x)\,dx = \int_0^a \bigl(f(x) + f(2a - x)\bigr)\,dx$ | $f$ integrable on $[0, 2a]$ |
| Queen Property (Anti-symmetric) | $\int_0^{2a} f(x)\,dx = 0$ | $f(2a - x) = -f(x)$ |
| Queen Property (Symmetric) | $\int_0^{2a} f(x)\,dx = 2\int_0^a f(x)\,dx$ | $f(2a - x) = f(x)$ |
| Periodic: $[0, nT]$ | $\int_0^{nT} f(x)\,dx = n\int_0^T f(x)\,dx$ | $f(x+T)=f(x)$, $n \in \mathbb{I}$ |
| Periodic: $[a, a+T]$ | $\int_a^{a+T} f(t)\,dt = \int_0^T f(t)\,dt$ | Independent of $a \in \mathbb{R}$ |
| Periodic: $[a, a+nT]$ | $\int_a^{a+nT} f(x)\,dx = n\int_0^T f(x)\,dx$ | $n \in \mathbb{I}$, $a \in \mathbb{R}$ |
| Periodic: $[a+nT, b+nT]$ | $\int_{a+nT}^{b+nT} f(x)\,dx = \int_a^b f(x)\,dx$ | $n \in \mathbb{I}$, $a, b \in \mathbb{R}$ |
| Periodic: $[mT, nT]$ | $\int_{mT}^{nT} f(x)\,dx = (n - m)\int_0^T f(x)\,dx$ | $m, n \in \mathbb{I}$ |

---

## Common Mistakes and JEE Traps

1. **Using $2\pi$ as the period of $|\sin x|$ or $|\cos x|$:**
   - **Wrong:** $\int_0^{4\pi} |\cos x|\,dx = 2\int_0^{2\pi} |\cos x|\,dx$ (extra work, easy to miss a sign flip inside $[0, 2\pi]$).
   - **Right:** $|\cos x|$ and $|\sin x|$ have fundamental period $T = \pi$, so $\int_0^{4\pi} |\cos x|\,dx = 4\int_0^\pi |\cos x|\,dx = 8$.

2. **Plugging in $x = \frac{\pi}{2}$ directly after substituting $t = \tan x$:**
   - **Wrong:** Writing $\tan\left(\frac{\pi}{2}\right)$ as a number or forgetting that $\cos x = 0$ at $x = \frac{\pi}{2}$.
   - **Right:** Always evaluate the upper bound as a one-sided limit $\lim_{x \to (\pi/2)^-} \tan^{-1}\left(\frac{\tan x}{2}\right) = \frac{\pi}{2}$ (and apply Queen Property *before* dividing by $\cos^2 x$, because $\cos x = 0$ at the midpoint of $[0, \pi]$).

3. **Confusing Queen Property ($[0, 2a]$) with Even/Odd Property ($[-a, a]$):**
   - **Wrong:** Checking $f(-x) = \pm f(x)$ for $\int_0^{2a} f(x)\,dx$.
   - **Right:** On $[0, 2a]$, symmetry is about $x = a$, so you must check **$f(2a - x)$**, not $f(-x)$.

4. **Applying $\int_0^{nT} f(x)\,dx = n\int_0^T f(x)\,dx$ when $n$ is not an integer:**
   - **Wrong:** Writing $\int_0^{16\pi/3} |\sin x|\,dx = \frac{16}{3}\int_0^\pi |\sin x|\,dx$.
   - **Right:** Separate the integer part of periods first: $\frac{16\pi}{3} = 5\pi + \frac{\pi}{3}$, then use $5\int_0^\pi |\sin x|\,dx + \int_0^{\pi/3} |\sin x|\,dx$.

---

## Quick Check (Try It Yourself)

### Question 1
Evaluate $\int_0^\pi \frac{\sin x}{1 + \cos^2 x}\,dx$ using the Queen Property.

<details>
<summary>Show Answer & Explanation</summary>

Let $f(x) = \frac{\sin x}{1 + \cos^2 x}$. Since $\sin(\pi - x) = \sin x$ and $\cos^2(\pi - x) = \cos^2 x$, we have $f(\pi - x) = f(x)$. By the Queen Property:

$$
I = 2\int_0^{\pi/2} \frac{\sin x}{1 + \cos^2 x}\,dx
$$

Put $t = \cos x$, so $dt = -\sin x\,dx$. As $x$ goes from $0$ to $\frac{\pi}{2}$, $t$ goes from $1$ to $0$:

$$
I = 2\int_1^0 \frac{-dt}{1 + t^2} = 2\int_0^1 \frac{dt}{1 + t^2} = 2\left[\tan^{-1} t\right]_0^1 = 2\left(\frac{\pi}{4} - 0\right) = \frac{\pi}{2}
$$

</details>

### Question 2
Evaluate $\int_{-2}^{7} \{x\}\,dx$, where $\{x\}$ is the fractional part function.

<details>
<summary>Show Answer & Explanation</summary>

The fractional part function $\{x\}$ has period $T = 1$. Since $m = -2$ and $n = 7$ are integers, Identity 5 gives:

$$
\int_{-2}^{7} \{x\}\,dx = \bigl(7 - (-2)\bigr)\int_0^1 \{x\}\,dx = 9\int_0^1 x\,dx = 9\left[\frac{x^2}{2}\right]_0^1 = \frac{9}{2}
$$

</details>

### Question 3
Evaluate $\int_0^{10\pi} |\cos x|\,dx$.

<details>
<summary>Show Answer & Explanation</summary>

Since $|\cos x|$ has period $T = \pi$ and $10\pi = 10T$:

$$
\int_0^{10\pi} |\cos x|\,dx = 10\int_0^\pi |\cos x|\,dx = 10 \cdot 2 = 20
$$

(From Example 4, $\int_0^\pi |\cos x|\,dx = \int_0^{\pi/2} \cos x\,dx - \int_{\pi/2}^\pi \cos x\,dx = 1 + 1 = 2$.)

</details>

