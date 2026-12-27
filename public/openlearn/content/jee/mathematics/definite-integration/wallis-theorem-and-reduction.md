# Walli's Theorem and Reduction Formulae

## Introduction

Evaluating definite integrals of high powers of sine and cosine such as $\int_0^{\pi/2} \cos^6 x \, dx$ or $\int_0^{\pi/2} \sin^4 x \cos^6 x \, dx$ by standard trigonometric identities (like repeated half-angle or product-to-sum conversions) quickly becomes slow and error-prone. **Reduction formulae** solve this by expressing an integral with power $n$ in terms of the same integral with a smaller power $n - 2$, allowing you to step down until you hit a trivial base integral. **Walli's Theorem** takes that step-down chain and packages it into a single, fast product formula for integrals over $[0, \pi/2]$.

**Prerequisites:** You should be comfortable with integration by parts, basic trigonometric substitutions, and definite integral symmetry properties:

- Even/odd symmetry: $\int_{-a}^{a} f(x)\,dx = 2\int_{0}^{a} f(x)\,dx$ when $f(-x) = f(x)$, and $0$ when $f(-x) = -f(x)$.
- Reflection property on $[0, a]$: $\int_{0}^{a} f(x)\,dx = \int_{0}^{a} f(a - x)\,dx$.

---

## Reduction Formula for $\int_0^{\pi/2} \sin^n x \, dx$

Instead of expanding $\sin^n x$ into multiple angles, we peel off one $\sin x$ factor and apply **integration by parts**. Because $\sin x$ and $\cos x$ are reflections of each other across $x = \frac{\pi}{4}$ on $\left[0, \frac{\pi}{2}\right]$, the boundary term vanishes at both limits and the remaining integral splits into $I_{n-2}$ and $I_n$.

![Graph of sine and cosine functions over one period](content/jee/mathematics/functions/assets/sine-cosine-period.webp)
*Figure: Graph of $\sin x$ and $\cos x$ over one full period, illustrating their symmetry on $[0, \pi/2]$.*

Let

$$
I_n = \int_0^{\pi/2} \sin^n x \, dx
$$

Then for $n \ge 2$:

$$
I_n = \left(\frac{n - 1}{n}\right) I_{n - 2}
$$

Applying this repeatedly until the index reaches $0$ or $1$ gives the chain:

$$
I_n = \left(\frac{n - 1}{n}\right)\left(\frac{n - 3}{n - 2}\right)\left(\frac{n - 5}{n - 4}\right) \cdots (I_0 \text{ or } I_1)
$$

where the base values are:

- For even $n$: $I_0 = \int_0^{\pi/2} 1 \, dx = \frac{\pi}{2}$
- For odd $n$: $I_1 = \int_0^{\pi/2} \sin x \, dx = \big[-\cos x\big]_0^{\pi/2} = 1$

Furthermore, by replacing $x$ with $\frac{\pi}{2} - x$, we have the fundamental equality:

$$
\int_0^{\pi/2} \sin^n x \, dx = \int_0^{\pi/2} \cos^n x \, dx
$$

### Example 1: Deriving the Reduction Formula for $\int_0^{\pi/2} \sin^n x \, dx$

**Idea / Strategy:** Split $\sin^n x = \sin^{n-1} x \cdot \sin x$, integrate by parts with $u = \sin^{n-1} x$ and $dv = \sin x \, dx$, then rewrite $\cos^2 x = 1 - \sin^2 x$ to solve for $I_n$ algebraically.

Given:

$$
I_n = \int_0^{\pi/2} \sin^n x \, dx = \int_0^{\pi/2} \sin^{n-1} x \cdot \sin x \, dx
$$

Choose $u = \sin^{n-1} x$ and $dv = \sin x \, dx$, so $du = (n-1)\sin^{n-2} x \cos x \, dx$ and $v = -\cos x$. Applying integration by parts:

$$
I_n = \Big[-\sin^{n-1} x \cos x\Big]_0^{\pi/2} + (n - 1)\int_0^{\pi/2} \sin^{n-2} x \cos^2 x \, dx
$$

Check the boundary term at both limits (assuming $n > 1$ so $\sin^{n-1} 0 = 0$):
- At $x = \frac{\pi}{2}$: $\cos(\pi/2) = 0$, so the term is $0$.
- At $x = 0$: $\sin^{n-1}(0) = 0$, so the term is $0$.

Thus the boundary term vanishes. Substitute $\cos^2 x = 1 - \sin^2 x$:

$$
I_n = (n - 1)\int_0^{\pi/2} \sin^{n-2} x (1 - \sin^2 x) \, dx
$$

$$
I_n = (n - 1)\int_0^{\pi/2} \sin^{n-2} x \, dx - (n - 1)\int_0^{\pi/2} \sin^n x \, dx
$$

Recognize the two integrals as $I_{n-2}$ and $I_n$:

$$
I_n = (n - 1)I_{n-2} - (n - 1)I_n
$$

Move $(n - 1)I_n$ to the left-hand side:

$$
I_n + (n - 1)I_n = (n - 1)I_{n-2}
$$

$$
n I_n = (n - 1)I_{n-2}
$$

$$
I_n = \left(\frac{n - 1}{n}\right) I_{n-2}
$$

---

## Walli's Theorem for Single Powers: $\int_0^{\pi/2} \sin^n x \, dx$ and $\int_0^{\pi/2} \cos^n x \, dx$

Walli's Theorem writes out the entire reduction chain in one line so you never have to step through $I_{n-2}, I_{n-4}, \dots$ one by one.

$$
\int_0^{\pi/2} \sin^n x \, dx = \int_0^{\pi/2} \cos^n x \, dx = \frac{(n - 1)(n - 3)\cdots(1 \text{ or } 2)}{n(n - 2)\cdots(1 \text{ or } 2)} \cdot K
$$

where the factor $K$ depends on the parity of $n$:

$$
K = \begin{cases} \dfrac{\pi}{2} & \text{if } n \text{ is even} \\ 1 & \text{if } n \text{ is odd} \end{cases}
$$

| Parity of $n$ | Numerator stops at | Denominator stops at | Factor $K$ |
| :--- | :--- | :--- | :--- |
| $n$ is even | $1$ | $2$ | $\dfrac{\pi}{2}$ |
| $n$ is odd | $2$ | $1$ | $1$ |

**Important:** Walli's Theorem applies directly **only** when the limits of integration are $0$ to $\frac{\pi}{2}$ and the argument is $x$ (or a dummy variable $t$). If the limits or angle differ (such as $\sin^5(2x)$ on $[0, \pi/4]$), use a substitution first.

### Example 2: Direct Application   Evaluating $\int_0^{\pi/2} \cos^6 x \, dx$

**Idea / Strategy:** The limits are $0$ to $\frac{\pi}{2}$ and the exponent is $n = 6$ (even), so apply Walli's Theorem directly with $K = \frac{\pi}{2}$.

Here $n = 6$, which is even, so $K = \frac{\pi}{2}$:

$$
\int_0^{\pi/2} \cos^6 x \, dx = \frac{5 \times 3 \times 1}{6 \times 4 \times 2} \times \frac{\pi}{2}
$$

Simplify the fraction:

$$
= \frac{15}{48} \times \frac{\pi}{2} = \frac{5}{16} \times \frac{\pi}{2} = \frac{5\pi}{32}
$$

### Example 3: Substitution to Standard Limits   Evaluating $\int_0^{\pi/4} \sin^5(2x) \, dx$

**Idea / Strategy:** Walli's Theorem requires limits from $0$ to $\frac{\pi}{2}$ and a single angle variable. Substitute $2x = t$ to transform both the integrand and the limits simultaneously.

Let $2x = t$, so $2 \, dx = dt$, or $dx = \frac{dt}{2}$.

Update the limits of integration:
- When $x = 0$, $t = 2(0) = 0$.
- When $x = \frac{\pi}{4}$, $t = 2\left(\frac{\pi}{4}\right) = \frac{\pi}{2}$.

Substitute into the integral:

$$
\int_0^{\pi/4} \sin^5(2x) \, dx = \int_0^{\pi/2} \sin^5 t \, \frac{dt}{2} = \frac{1}{2}\int_0^{\pi/2} \sin^5 t \, dt
$$

Now apply Walli's Theorem with $n = 5$ (odd), so $K = 1$:

$$
= \frac{1}{2} \left[\frac{4 \times 2}{5 \times 3 \times 1} \times 1\right]
$$

$$
= \frac{1}{2} \times \frac{8}{15} = \frac{4}{15}
$$

---

## Walli's Theorem for Products: $\int_0^{\pi/2} \sin^n x \cos^m x \, dx$

When both $\sin^n x$ and $\cos^m x$ appear together on $\left[0, \frac{\pi}{2}\right]$, Walli's Theorem combines the odd-decrement chains of $(n - 1)$ and $(m - 1)$ in the numerator, and steps down from $(m + n)$ in the denominator:

$$
\int_0^{\pi/2} \sin^n x \cos^m x \, dx = \frac{\big[(n - 1)(n - 3)(n - 5)\cdots(1 \text{ or } 2)\big]\big[(m - 1)(m - 3)\cdots(1 \text{ or } 2)\big]}{(m + n)(m + n - 2)(m + n - 4)\cdots(1 \text{ or } 2)} \cdot K
$$

where $m, n \in \mathbb{N}$ and:

$$
K = \begin{cases} \dfrac{\pi}{2} & \text{if both } m \text{ and } n \text{ are even} \\ 1 & \text{otherwise} \end{cases}
$$

| $n$ | $m$ | $m + n$ | Factor $K$ |
| :--- | :--- | :--- | :--- |
| Even | Even | Even | $\dfrac{\pi}{2}$ |
| Even | Odd | Odd | $1$ |
| Odd | Even | Odd | $1$ |
| Odd | Odd | Even | $1$ |

### Example 4: Double-Angle Expansion   Evaluating $\int_0^{\pi/2} \sin^4(2x) \, dx$

**Idea / Strategy:** The limits are already $0$ to $\frac{\pi}{2}$, but the angle is $2x$. Rewrite $\sin(2x) = 2\sin x \cos x$ to convert the integrand into a product of $\sin^n x$ and $\cos^m x$, then apply Walli's product formula.

Using $\sin(2x) = 2\sin x \cos x$:

$$
\int_0^{\pi/2} \sin^4(2x) \, dx = \int_0^{\pi/2} (2\sin x \cos x)^4 \, dx = 16\int_0^{\pi/2} \sin^4 x \cos^4 x \, dx
$$

Apply Walli's Theorem for products with $n = 4$ and $m = 4$ (both even), so $m + n = 8$ and $K = \frac{\pi}{2}$:

$$
= 16 \left[\frac{(3 \times 1)(3 \times 1)}{8 \times 6 \times 4 \times 2} \times \frac{\pi}{2}\right]
$$

Compute the fraction:

$$
= 16 \times \frac{9}{384} \times \frac{\pi}{2} = \frac{16 \times 9}{768}\pi = \frac{9}{48}\pi = \frac{3\pi}{16}
$$

### Example 5: Symmetric Limits and Even-Function Reduction   Evaluating $\int_{-\pi/2}^{\pi/2} \sin^4 x \cos^6 x \, dx$

**Idea / Strategy:** The limits are $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ instead of $\left[0, \frac{\pi}{2}\right]$. First check whether the integrand is even or odd to fold the interval to $\left[0, \frac{\pi}{2}\right]$, then apply Walli's product formula.

Let $f(x) = \sin^4 x \cos^6 x$. Check $f(-x)$:

$$
f(-x) = \big(\sin(-x)\big)^4 \big(\cos(-x)\big)^6 = (-\sin x)^4 (\cos x)^6 = \sin^4 x \cos^6 x = f(x)
$$

Since $f(x)$ is an even function, fold the symmetric interval:

$$
I = \int_{-\pi/2}^{\pi/2} \sin^4 x \cos^6 x \, dx = 2\int_0^{\pi/2} \sin^4 x \cos^6 x \, dx
$$

Now apply Walli's Theorem with $n = 4$ and $m = 6$ (both even), so $m + n = 10$ and $K = \frac{\pi}{2}$:

$$
I = 2 \times \frac{(3 \times 1)(5 \times 3 \times 1)}{10 \times 8 \times 6 \times 4 \times 2} \times \frac{\pi}{2}
$$

Cancel the $2$ in front with the $\frac{1}{2}$ in $\frac{\pi}{2}$, and simplify:

$$
I = \frac{3 \times 15}{10 \times 8 \times 6 \times 4 \times 2}\pi = \frac{45}{3840}\pi = \frac{3\pi}{256}
$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Reduction Formula for $I_n$ | $I_n = \left(\dfrac{n - 1}{n}\right) I_{n - 2}$ | $I_n = \int_0^{\pi/2} \sin^n x \, dx = \int_0^{\pi/2} \cos^n x \, dx$, $n \ge 2$ |
| Base Values for Reduction | $I_0 = \dfrac{\pi}{2}$, $I_1 = 1$ | Used to terminate even ($I_0$) and odd ($I_1$) chains |
| Walli's Theorem (Single Power) | $\dfrac{(n - 1)(n - 3)\cdots(1 \text{ or } 2)}{n(n - 2)\cdots(1 \text{ or } 2)} \cdot K$ | Limits $0$ to $\frac{\pi}{2}$; $K = \frac{\pi}{2}$ if $n$ even, $K = 1$ if $n$ odd |
| Walli's Theorem (Product) | $\dfrac{\big[(n - 1)(n - 3)\cdots\big]\big[(m - 1)(m - 3)\cdots\big]}{(m + n)(m + n - 2)\cdots} \cdot K$ | Limits $0$ to $\frac{\pi}{2}$, $m, n \in \mathbb{N}$; $K = \frac{\pi}{2}$ iff both $m, n$ even, else $K = 1$ |

---

## Common Mistakes and JEE Traps

1. **Multiplying by $\frac{\pi}{2}$ whenever $m + n$ is even**
   - **Wrong:** For $\int_0^{\pi/2} \sin^3 x \cos^3 x \, dx$, seeing $m + n = 6$ (even) and setting $K = \frac{\pi}{2}$.
   - **Right:** Check $m$ and $n$ individually. Here both $m = 3$ and $n = 3$ are odd (not both even), so $K = 1$.

2. **Applying Walli's Theorem directly when limits are not $0$ to $\frac{\pi}{2}$**
   - **Wrong:** Writing $\int_0^{\pi/4} \sin^5(2x) \, dx = \frac{4 \times 2}{5 \times 3 \times 1} = \frac{8}{15}$ without substituting $t = 2x$.
   - **Right:** Substitute $t = 2x$ so $dx = \frac{dt}{2}$ and limits become $0$ to $\frac{\pi}{2}$, giving $\frac{1}{2} \cdot \frac{8}{15} = \frac{4}{15}$.

3. **Forgetting to check parity on $[-\pi/2, \pi/2]$ before applying Walli's Theorem**
   - **Wrong:** Automatically writing $\int_{-\pi/2}^{\pi/2} f(x) \, dx = 2\int_0^{\pi/2} f(x) \, dx$ for any $\sin^n x \cos^m x$.
   - **Right:** Only even powers of $\sin x$ make $\sin^n x \cos^m x$ an even function. If $n$ is odd, $\sin^n x \cos^m x$ is odd, so the integral over $[-\pi/2, \pi/2]$ is immediately $0$.

---

## Quick Check (Try It Yourself)

1. Evaluate $\int_0^{\pi/2} \sin^7 x \, dx$.

<details>
<summary>Show Answer & Explanation</summary>

Here $n = 7$ is odd, so $K = 1$. Applying Walli's Theorem:

$$
\int_0^{\pi/2} \sin^7 x \, dx = \frac{6 \times 4 \times 2}{7 \times 5 \times 3 \times 1} \times 1 = \frac{48}{105} = \frac{16}{35}
$$

</details>

2. Evaluate $\int_0^{\pi/2} \sin^3 x \cos^4 x \, dx$.

<details>
<summary>Show Answer & Explanation</summary>

Here $n = 3$ (odd) and $m = 4$ (even). Since $m$ and $n$ are not both even, $K = 1$. With $m + n = 7$:

$$
\int_0^{\pi/2} \sin^3 x \cos^4 x \, dx = \frac{(2)(3 \times 1)}{7 \times 5 \times 3 \times 1} \times 1 = \frac{6}{105} = \frac{2}{35}
$$

</details>

3. Evaluate $\int_{-\pi/2}^{\pi/2} \sin^3 x \cos^4 x \, dx$.

<details>
<summary>Show Answer & Explanation</summary>

Let $f(x) = \sin^3 x \cos^4 x$. Then:

$$
f(-x) = (-\sin x)^3 (\cos x)^4 = -\sin^3 x \cos^4 x = -f(x)
$$

Because $f(x)$ is an odd function integrated over the symmetric interval $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$, the integral is $0$.

</details>

