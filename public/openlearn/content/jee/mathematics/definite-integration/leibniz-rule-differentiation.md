# Leibniz Rule and Differentiation Under Integral

## Introduction

In definite integration, you normally integrate a function over fixed numerical limits $[a, b]$ to get a constant number. However, in JEE Main and Advanced problems, you frequently encounter functions defined *as* definite integrals whose upper or lower limits depend on $x$, such as:

$$
F(x) = \int_{g(x)}^{h(x)} f(t)\,dt
$$

Attempting to find an antiderivative of $f(t)$ first is often impossible in elementary terms (for example, $\frac{t}{\ln(1 + t^2)}$ or $\cos^{-1}(t^2)$) and completely unnecessary when you only need $F'(x)$, the slope of a tangent, or the points of local maxima and minima.

Think of $F(x) = \int_a^x f(t)\,dt$ as the accumulated area under $y = f(t)$ from $a$ up to a moving right boundary $x$. When $x$ nudges forward by a tiny amount $h$, the extra area gained is a thin vertical strip of width $h$ and height $f(x)$, so the rate at which area accumulates with respect to $x$ is simply $f(x)$. The **Leibniz rule** generalizes this idea to cases where *both* boundaries move as functions of $x$, and the **modified Leibniz theorem** handles cases where a parameter sits *inside* the integrand itself.

**Prerequisites:**
- Basic differentiation rules (chain rule, product rule, and derivatives of inverse trigonometric and logarithmic functions).
- The Fundamental Theorem of Calculus (antiderivatives and evaluating definite integrals).
- Wavy curve / sign-chart method for identifying local maxima and minima.

---

## Leibniz Rule for Variable Limits

![Geometric interpretation of differentiating an integral with a variable upper limit](content/jee/mathematics/area-under-curves/assets/ftc-geometric.webp)
*Figure: Geometric view of the Fundamental Theorem of Calculus: as the upper limit shifts by a small increment, the change in accumulated area equals the thin vertical strip of height f(x).*

### Intuition and Proof

By Part 1 of the **Fundamental Theorem of Calculus**, if $f$ is continuous on $[a, b]$, then the area function

$$
g(x) = \int_a^x f(t)\,dt \quad (a \le x \le b)
$$

is continuous on $[a, b]$, differentiable on $(a, b)$, and satisfies $g'(x) = f(x)$. To prove this, we write the derivative from first principles:

$$
g'(x) = \lim_{h \to 0} \frac{g(x + h) - g(x)}{h} = \lim_{h \to 0} \frac{1}{h} \left(\int_a^{x+h} f(t)\,dt - \int_a^x f(t)\,dt\right) = \lim_{h \to 0} \frac{1}{h} \int_x^{x+h} f(t)\,dt
$$

By the Mean Value Theorem for integrals, there exists a number $c$ between $x$ and $x + h$ such that $\frac{1}{h}\int_x^{x+h} f(t)\,dt = f(c)$. As $h \to 0$, $c \to x$, and because $f$ is continuous at $x$, $f(c) \to f(x)$, giving $g'(x) = f(x)$.

Now suppose **both limits** are differentiable functions of $x$:

$$
F(x) = \int_{g(x)}^{h(x)} f(t)\,dt
$$

If $P(t)$ is an antiderivative of $f(t)$ (so $P'(t) = f(t)$), then by Part 2 of the Fundamental Theorem of Calculus:

$$
F(x) = P(h(x)) - P(g(x))
$$

Differentiating both sides with respect to $x$ using the chain rule gives the **Leibniz Rule**:

$$
\frac{d}{dx} \left( \int_{g(x)}^{h(x)} f(t)\,dt \right) = f(h(x))\,h'(x) - f(g(x))\,g'(x)
$$

Notice that the integrand $f(t)$ must be independent of $x$ and continuous on the interval between $g(x)$ and $h(x)$, while $g(x)$ and $h(x)$ must be differentiable at $x$.

### Example 1: Differentiating an Exponential of an Integral

If $f(x) = 5^{g(x)}$ and $g(x) = \int_2^{x^2} \frac{t}{\ln(1 + t^2)}\,dt$, find the value of $f'(\sqrt{2})$.

**Idea / Strategy:** Apply the chain rule to $f(x) = 5^{g(x)}$ first, then use the Leibniz rule to compute $g'(x)$. Notice that at $x = \sqrt{2}$, the upper limit equals the lower limit, making $g(\sqrt{2}) = 0$.

1. **Differentiate $f(x)$ using the chain rule:**

   

$$
f'(x) = 5^{g(x)} (\ln 5)\,g'(x)
$$

2. **Check the domain and differentiate $g(x)$ using the Leibniz rule:**
   For $t \ge 2$, $1 + t^2 \ge 5 > 1$, so $\ln(1 + t^2) > 0$ and the integrand $\frac{t}{\ln(1 + t^2)}$ is continuous. The lower limit $2$ is constant (derivative $0$) and the upper limit is $x^2$ (derivative $2x$):

   

$$
g'(x) = \frac{x^2}{\ln(1 + (x^2)^2)} \cdot \frac{d}{dx}(x^2) - 0 = \frac{2x^3}{\ln(1 + x^4)}
$$

3. **Substitute $g'(x)$ into $f'(x)$ and evaluate at $x = \sqrt{2}$:**

   

$$
f'(x) = 5^{g(x)} (\ln 5) \cdot \frac{2x^3}{\ln(1 + x^4)}
$$

   At $x = \sqrt{2}$, the upper limit is $(\sqrt{2})^2 = 2$, so:

   

$$
g(\sqrt{2}) = \int_2^2 \frac{t}{\ln(1 + t^2)}\,dt = 0
$$

   Also, $(\sqrt{2})^3 = 2\sqrt{2}$ and $(\sqrt{2})^4 = 4$, so:

   

$$
f'(\sqrt{2}) = 5^0 (\ln 5) \cdot \frac{2(2\sqrt{2})}{\ln(1 + 4)} = 1 \cdot (\ln 5) \cdot \frac{4\sqrt{2}}{\ln 5} = 4\sqrt{2}
$$

### Example 2: Slope of the Tangent to an Integral-Defined Curve

Find the slope of the tangent to the curve $y = \int_x^{x^2} \cos^{-1}(t^2)\,dt$ at $x = \frac{1}{2^{1/4}}$.

**Idea / Strategy:** The slope of the tangent at a point is $\frac{dy}{dx}$ evaluated at that $x$-value. Use the Leibniz rule with both variable limits $g(x) = x$ and $h(x) = x^2$.

1. **Check the domain:**
   The integrand $\cos^{-1}(t^2)$ is defined and continuous when $t^2 \le 1$, i.e., $t \in [-1, 1]$. At $x = 2^{-1/4}$, both $x = 2^{-1/4}$ and $x^2 = 2^{-1/2}$ lie strictly in $(0, 1)$, so the entire interval of integration lies inside $[-1, 1]$.

2. **Apply the Leibniz rule:**

   

$$
\frac{dy}{dx} = \frac{d}{dx} \int_x^{x^2} \cos^{-1}(t^2)\,dt = \cos^{-1}\!\left((x^2)^2\right) \cdot \frac{d}{dx}(x^2) - \cos^{-1}(x^2) \cdot \frac{d}{dx}(x)
$$

   

$$
\frac{dy}{dx} = 2x \cos^{-1}(x^4) - \cos^{-1}(x^2)
$$

3. **Evaluate at $x = \frac{1}{2^{1/4}}$:**
   Compute the powers of $x$ first:
   - $x^2 = \frac{1}{2^{1/2}} = \frac{1}{\sqrt{2}}$, so $\cos^{-1}(x^2) = \cos^{-1}\!\left(\frac{1}{\sqrt{2}}\right) = \frac{\pi}{4}$.
   - $x^4 = \frac{1}{2}$, so $\cos^{-1}(x^4) = \cos^{-1}\!\left(\frac{1}{2}\right) = \frac{\pi}{3}$.
   - $2x = \frac{2}{2^{1/4}} = 2^{3/4}$.

   Substituting these values:

   

$$
\left(\frac{dy}{dx}\right)_{x = 2^{-1/4}} = 2^{3/4} \cdot \frac{\pi}{3} - \frac{\pi}{4} = \frac{\pi}{12}\left(4 \cdot 2^{3/4} - 3\right)
$$

### Example 3: Proving a Sum of Two Integrals Has Zero Derivative

If $f(x) = \int_0^{\sin^2 x} \sin^{-1}(\sqrt{t})\,dt + \int_0^{\cos^2 x} \cos^{-1}(\sqrt{t})\,dt$, prove that $f'(x) = 0$ for all $x \in \mathbb{R}$.

**Idea / Strategy:** Apply the Leibniz rule to each integral separately. Because $\sin^2 x + \cos^2 x = 1$, their derivatives with respect to $x$ are $\sin 2x$ and $-\sin 2x$, which allows the two terms to cancel.

1. **Check the domain:**
   For any $x \in \mathbb{R}$, we have $0 \le \sin^2 x \le 1$ and $0 \le \cos^2 x \le 1$. For $t \in [1]$, $\sqrt{t} \in [1]$, so both $\sin^{-1}(\sqrt{t})$ and $\cos^{-1}(\sqrt{t})$ are well-defined and continuous.

2. **Differentiate both integrals using the Leibniz rule:**

   

$$
f'(x) = \sin^{-1}\!\left(\sqrt{\sin^2 x}\right) \cdot \frac{d}{dx}(\sin^2 x) + \cos^{-1}\!\left(\sqrt{\cos^2 x}\right) \cdot \frac{d}{dx}(\cos^2 x)
$$

   Since $\frac{d}{dx}(\sin^2 x) = 2\sin x \cos x = \sin 2x$ and $\frac{d}{dx}(\cos^2 x) = -2\cos x \sin x = -\sin 2x$:

   

$$
f'(x) = \sin^{-1}(|\sin x|) \sin 2x - \cos^{-1}(|\cos x|) \sin 2x
$$

3. **Simplify the inverse trigonometric terms:**
   For $x \in \left[0, \frac{\pi}{2}\right]$, $|\sin x| = \sin x$ and $|\cos x| = \cos x$, so $\sin^{-1}(\sin x) = x$ and $\cos^{-1}(\cos x) = x$, giving:

   

$$
f'(x) = x \sin 2x - x \sin 2x = 0
$$

   More generally, for any $x \in \mathbb{R}$, let $\alpha \in \left[0, \frac{\pi}{2}\right]$ be the acute reference angle such that $|\sin x| = \sin \alpha$ and $|\cos x| = \cos \alpha$. Then $\sin^{-1}(|\sin x|) = \alpha$ and $\cos^{-1}(|\cos x|) = \alpha$, so:

   

$$
f'(x) = \alpha \sin 2x - \alpha \sin 2x = 0 \quad \forall x \in \mathbb{R}
$$

### Example 4: Differentiating a Nested (Double-Integral) Function

If $f$ is a continuous function, $\phi(x) = \int_0^x (3t + 4)\left(\int_t^3 f(u)\,du\right)dt$, and $\int_0^3 f(x)\,dx = 3$, find $\phi'(0)$ and $\phi''(3)$.

**Idea / Strategy:** Treat the entire expression $(3t + 4)\int_t^3 f(u)\,du$ as a single function of $t$ when computing $\phi'(x)$. Then apply the product rule and the Leibniz rule a second time to get $\phi''(x)$.

1. **Find $\phi'(x)$:**
   Since the outer integrand depends only on $t$ (not on $x$), the Leibniz rule gives:

   

$$
\phi'(x) = (3x + 4) \int_x^3 f(u)\,du
$$

2. **Compute $\phi'(0)$:**
   Substitute $x = 0$ and use the given value $\int_0^3 f(u)\,du = 3$:

   

$$
\phi'(0) = (3(0) + 4) \int_0^3 f(u)\,du = 4 \cdot 3 = 12
$$

3. **Find $\phi''(x)$ using the product rule and Leibniz rule:**

   

$$
\phi''(x) = 3 \int_x^3 f(u)\,du + (3x + 4)\,\frac{d}{dx}\left(\int_x^3 f(u)\,du\right)
$$

   Since the upper limit $3$ is constant and the lower limit is $x$:

   

$$
\frac{d}{dx}\left(\int_x^3 f(u)\,du\right) = f(3) \cdot 0 - f(x) \cdot 1 = -f(x)
$$

   Therefore:

   

$$
\phi''(x) = 3 \int_x^3 f(u)\,du - (3x + 4)f(x)
$$

4. **Compute $\phi''(3)$:**
   At $x = 3$, $\int_3^3 f(u)\,du = 0$, so:

   

$$
\phi''(3) = 3(0) - (3(3) + 4)f(3) = -13 f(3)
$$

---

## Finding Local Extrema of Integral-Defined Functions

To find the points of local maxima and local minima of an integral-defined function $f(x) = \int_{g(x)}^{h(x)} \psi(t)\,dt$, follow this systematic three-step procedure:

1. **Differentiate:** Compute $f'(x)$ using the Leibniz rule.
2. **Find critical points:** Solve $f'(x) = 0$ (and check any points where $f'(x)$ is undefined).
3. **Analyze the sign of $f'(x)$:** Build a sign chart (wavy curve) across the critical points:
   - If $f'(x)$ changes from **negative to positive** at $x = c$, then $x = c$ is a **local minimum**.
   - If $f'(x)$ changes from **positive to negative** at $x = c$, then $x = c$ is a **local maximum**.
   - If $f'(x)$ does not change sign at $x = c$, then $x = c$ is neither a local maximum nor a local minimum.

If the question asks for the *point* $(c, f(c))$ of minimum or maximum, integrate the original integrand over $[g(c), h(c)]$ to find $f(c)$.

### Example 5: Point of Minimum of a Polynomial Integral

Let $f(x) = \int_0^x (t - 1)(t - 2)^2\,dt$. Find the point of minimum of $f(x)$.

**Idea / Strategy:** Differentiate $f(x)$ directly with the Leibniz rule, use a sign chart to see where $f'(x)$ changes from negative to positive, and then integrate from $0$ to that critical $x$-value to find the $y$-coordinate.

1. **Differentiate $f(x)$:**

   

$$
f'(x) = (x - 1)(x - 2)^2
$$

2. **Find critical points and build the sign chart:**
   Setting $f'(x) = 0$ gives $x = 1$ and $x = 2$. Because $(x - 2)^2 \ge 0$ for all $x \in \mathbb{R}$, the factor $(x - 2)^2$ does not flip the sign of $f'(x)$ across $x = 2$.

   | Interval | Sign of $(x - 1)$ | Sign of $(x - 2)^2$ | Sign of $f'(x)$ | Behavior of $f(x)$ |
   |---|---|---|---|---|
   | $(-\infty, 1)$ | $-$ | $+$ | $-$ | Decreasing |
   | $(1, 2)$ | $+$ | $+$ | $+$ | Increasing |
   | $(2, \infty)$ | $+$ | $+$ | $+$ | Increasing |

   Since $f'(x)$ changes sign from $-$ to $+$ at $x = 1$, $x = 1$ is the point of minimum (while $x = 2$ is neither a maximum nor a minimum).

3. **Compute $f(1)$:**

   

$$
f(1) = \int_0^1 (t - 1)(t - 2)^2\,dt = \int_0^1 (t - 1)(t^2 - 4t + 4)\,dt = \int_0^1 (t^3 - 5t^2 + 8t - 4)\,dt
$$

   

$$
f(1) = \left[\frac{t^4}{4} - \frac{5t^3}{3} + 4t^2 - 4t\right]_0^1 = \frac{1}{4} - \frac{5}{3} + 4 - 4 = \frac{3 - 20}{12} = -\frac{17}{12}
$$

   Hence, $\left(1, -\frac{17}{12}\right)$ is the point of minimum.

### Example 6: Maxima and Minima with a Quadratic Upper Limit

Find the points of maxima and minima of $f(x) = \int_0^{x^2} \frac{t^2 - 5t + 4}{2 + e^t}\,dt$.

**Idea / Strategy:** Differentiate using the Leibniz rule, factor the numerator completely into linear factors, and note that the exponential denominator $2 + e^{x^2}$ is always positive, so it never affects the sign of $f'(x)$.

1. **Differentiate $f(x)$ using the Leibniz rule:**

   

$$
f'(x) = \frac{(x^2)^2 - 5x^2 + 4}{2 + e^{x^2}} \cdot 2x - 0 = \frac{2x(x^4 - 5x^2 + 4)}{2 + e^{x^2}}
$$

2. **Factor the numerator:**
   Note that $x^4 - 5x^2 + 4 = (x^2 - 1)(x^2 - 4) = (x - 1)(x + 1)(x - 2)(x + 2)$. Thus:

   

$$
f'(x) = \frac{2x(x + 2)(x + 1)(x - 1)(x - 2)}{2 + e^{x^2}}
$$

3. **Build the sign chart of $f'(x)$:**
   Since $2 + e^{x^2} > 0$ for all $x \in \mathbb{R}$, the roots of $f'(x) = 0$ are $x = -2, -1, 0, 1, 2$, all with multiplicity $1$ (so the sign alternates across every root).

   | Interval | Sign of $f'(x)$ | Behavior of $f(x)$ |
   |---|---|---|
   | $(-\infty, -2)$ | $-$ | Decreasing |
   | $(-2, -1)$ | $+$ | Increasing |
   | $(-1, 0)$ | $-$ | Decreasing |
   | $(0, 1)$ | $+$ | Increasing |
   | $(1, 2)$ | $-$ | Decreasing |
   | $(2, \infty)$ | $+$ | Increasing |

4. **Identify maxima and minima:**
   - $f'(x)$ changes from $+$ to $-$ at $x = -1$ and $x = 1$, so the **points of local maxima** are $x = -1, 1$.
   - $f'(x)$ changes from $-$ to $+$ at $x = -2, 0, 2$, so the **points of local minima** are $x = -2, 0, 2$.

---

## Modified Leibniz Theorem (Differentiation Under the Integral Sign)

### Intuition and Formula

Sometimes the variable of differentiation is not in the limits, or not *only* in the limits, but appears as a **parameter** $b$ inside the integrand:

$$
I(b) = \int_{g(b)}^{h(b)} f(x, b)\,dx
$$

If $f(x, b)$ and its partial derivative $\frac{\partial f(x, b)}{\partial b}$ are continuous, and $g(b), h(b)$ are differentiable, the **Modified Leibniz Theorem** states:

$$
\frac{dI}{db} = \int_{g(b)}^{h(b)} \frac{\partial f(x, b)}{\partial b}\,dx + f(h(b), b)\,h'(b) - f(g(b), b)\,g'(b)
$$

In the most common JEE case where the limits $a$ and $c$ are **constants** (independent of $b$), the boundary terms vanish ($h'(b) = g'(b) = 0$), leaving:

$$
\frac{d}{db} \int_a^c f(x, b)\,dx = \int_a^c \frac{\partial f(x, b)}{\partial b}\,dx
$$

**Why this works so well:** Differentiating with respect to $b$ treats $x$ as a constant. Often this cancels an awkward factor in the denominator (such as $\ln x$), turning an impossible integral into a standard one. After integrating with respect to $x$, you integrate the result with respect to $b$ and find the constant of integration $C$ by plugging in a convenient value of $b$ (such as $b = 0$).

### Example 7: Evaluating an Integral with a Parameter in the Exponent

Evaluate $I(b) = \int_0^1 \frac{x^b - 1}{\ln x}\,dx$ for $b > -1$, where $b$ is a parameter.

**Idea / Strategy:** The denominator $\ln x$ prevents direct integration. Differentiating $I(b)$ with respect to $b$ (treating $x$ as constant) brings down $\ln x$ from $x^b$, cancelling the denominator cleanly.

1. **Differentiate $I(b)$ with respect to $b$ using the Modified Leibniz Theorem:**
   Since the limits $0$ and $1$ are constants, the boundary terms are $0$:

   

$$
\frac{dI(b)}{db} = \int_0^1 \frac{\partial}{\partial b}\left(\frac{x^b - 1}{\ln x}\right)dx + 0 - 0
$$

   Because $\frac{\partial}{\partial b}(x^b) = x^b \ln x$:

   

$$
\frac{dI(b)}{db} = \int_0^1 \frac{x^b \ln x}{\ln x}\,dx = \int_0^1 x^b\,dx
$$

2. **Evaluate the definite integral in $x$:**
   For $b > -1$:

   

$$
\frac{dI(b)}{db} = \left[\frac{x^{b+1}}{b + 1}\right]_0^1 = \frac{1}{b + 1}
$$

3. **Integrate with respect to $b$:**

   

$$
I(b) = \int \frac{1}{b + 1}\,db = \ln(b + 1) + C
$$

4. **Determine the constant $C$:**
   Substitute $b = 0$ into the original integral:

   

$$
I(0) = \int_0^1 \frac{x^0 - 1}{\ln x}\,dx = \int_0^1 0\,dx = 0
$$

   Comparing with $I(0) = \ln(0 + 1) + C = 0 + C$, we get $C = 0$.

   Therefore:

   

$$
I(b) = \int_0^1 \frac{x^b - 1}{\ln x}\,dx = \ln(b + 1)
$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
|---|---|---|
| Fundamental Theorem of Calculus (Part 1) | $\frac{d}{dx}\int_a^x f(t)\,dt = f(x)$ | $f$ continuous on $[a, b]$, $a \le x \le b$ |
| Leibniz Rule (Variable Limits) | $\frac{d}{dx}\int_{g(x)}^{h(x)} f(t)\,dt = f(h(x))h'(x) - f(g(x))g'(x)$ | $f$ continuous; $g, h$ differentiable; $f$ independent of $x$ |
| Modified Leibniz Theorem (General) | $\frac{d}{db}\int_{g(b)}^{h(b)} f(x, b)\,dx = \int_{g(b)}^{h(b)} \frac{\partial f}{\partial b}\,dx + f(h(b), b)h'(b) - f(g(b), b)g'(b)$ | $f, \frac{\partial f}{\partial b}$ continuous; $g, h$ differentiable |
| Modified Leibniz Theorem (Constant Limits) | $\frac{d}{db}\int_a^c f(x, b)\,dx = \int_a^c \frac{\partial f(x, b)}{\partial b}\,dx$ | $a, c$ independent of $b$; $f, \frac{\partial f}{\partial b}$ continuous |

---

## Common Mistakes and JEE Traps

1. **Forgetting to multiply by $h'(x)$ and $g'(x)$**
   - **Wrong:** $\frac{d}{dx}\int_x^{x^2} \tan t\,dt = \tan(x^2) - \tan x$
   - **Right:** $\frac{d}{dx}\int_x^{x^2} \tan t\,dt = 2x \tan(x^2) - \tan x$

2. **Treating an even-power root as a sign-change point**
   - **Wrong:** Concluding $x = 2$ is a local extremum for $f'(x) = (x - 1)(x - 2)^2$ simply because $f'(2) = 0$.
   - **Right:** Check the sign on both sides of $x = 2$. Since $(x - 2)^2 \ge 0$, $f'(x)$ stays positive on both sides of $2$, so $x = 2$ is not an extremum.

3. **Applying the simple Leibniz rule when the integrand depends on $x$**
   - **Wrong:** Differentiating $\int_0^1 \frac{x^b - 1}{\ln x}\,dx$ with respect to $b$ by plugging $1$ and $0$ into the integrand to get $0$.
   - **Right:** Here $b$ is a parameter inside the integrand, so you must use the **Modified Leibniz Theorem** and differentiate partially with respect to $b$ inside the integral.

4. **Forgetting the constant of integration $C$ in parameter differentiation**
   - **Wrong:** Writing $\frac{dI}{db} = \frac{1}{b + 1} \implies I(b) = \ln(b + 1)$ without checking a boundary value.
   - **Right:** Always write $I(b) = \ln(b + 1) + C$ and evaluate $I(b_0)$ at a known value (like $b = 0$) to solve for $C$.

---

## Quick Check (Try It Yourself)

1. If $F(x) = \int_{x^2}^{x^3} \frac{1}{\ln t}\,dt$ ($x > 1$), find $F'(e)$.

<details>
<summary>Show Answer & Explanation</summary>

Apply the Leibniz rule:

$$F'(x) = \frac{1}{\ln(x^3)} \cdot 3x^2 - \frac{1}{\ln(x^2)} \cdot 2x = \frac{3x^2}{3\ln x} - \frac{2x}{2\ln x} = \frac{x^2 - x}{\ln x} = \frac{x(x - 1)}{\ln x}$$

Substitute $x = e$ (using $\ln e = 1$):

$$F'(e) = \frac{e(e - 1)}{\ln e} = e(e - 1)$$

</details>

2. Find all critical points of $f(x) = \int_0^{x^2} (t - 1)(t - 4)\,dt$ and classify each as a local maximum or local minimum.

<details>
<summary>Show Answer & Explanation</summary>

Differentiate using the Leibniz rule:

$$f'(x) = (x^2 - 1)(x^2 - 4) \cdot 2x = 2x(x + 2)(x + 1)(x - 1)(x - 2)$$

The critical points are $x = -2, -1, 0, 1, 2$, all with multiplicity $1$. Using the sign chart from left to right:
- Sign of $f'(x)$ on $(-\infty, -2)$ is $-$, on $(-2, -1)$ is $+$, on $(-1, 0)$ is $-$, on $(0, 1)$ is $+$, on $(1, 2)$ is $-$, and on $(2, \infty)$ is $+$.

Therefore:
- **Local maxima** (sign changes $+$ to $-$): $x = -1, 1$.
- **Local minima** (sign changes $-$ to $+$): $x = -2, 0, 2$.

</details>

3. Using the Modified Leibniz Theorem, evaluate $I(a) = \int_0^1 \frac{x^a - x^2}{\ln x}\,dx$ for $a > -1$.

<details>
<summary>Show Answer & Explanation</summary>

Differentiate with respect to $a$ under the integral sign (the limits $0$ and $1$ are constants):

$$\frac{dI(a)}{da} = \int_0^1 \frac{x^a \ln x}{\ln x}\,dx = \int_0^1 x^a\,dx = \left[\frac{x^{a+1}}{a + 1}\right]_0^1 = \frac{1}{a + 1}$$

Integrate with respect to $a$:

$$I(a) = \ln(a + 1) + C$$

At $a = 2$, the numerator $x^2 - x^2 = 0$, so $I(2) = 0$. Thus:

$$0 = \ln(2 + 1) + C \implies C = -\ln 3$$

Hence:

$$I(a) = \ln(a + 1) - \ln 3 = \ln\!\left(\frac{a + 1}{3}\right)$$

</details>

