# Evaluation by Substitution and Standard Forms

## Introduction

When you evaluate a definite integral $\int_a^b f(x)\, dx$, the Fundamental Theorem of Calculus tells you to find an antiderivative $F(x)$ and compute $F(b) - F(a)$. In JEE problems, however, the integrand rarely looks like a basic formula from an integration table. Instead, it often hides a composite function, a square root of a quadratic, a product of algebraic and inverse trigonometric terms, or an abstract derivative expression.

Think of substitution and transformation as **translating a problem into a simpler coordinate system**. Just as changing from kilometers to meters requires updating both the formula and the start/end markers, changing the variable of integration from $x$ to $t$ requires updating **three things**: the integrand, the differential $dx$, and most importantly the **limits of integration**.

### Prerequisites
Before diving in, make sure you are comfortable with:
- Basic antiderivatives (power rule, trigonometric, exponential, and inverse trigonometric forms such as $\int \frac{dx}{\sqrt{a^2 - x^2}} = \sin^{-1}\left(\frac{x}{a}\right) + C$ and $\int \frac{dx}{a^2 + x^2} = \frac{1}{a}\tan^{-1}\left(\frac{x}{a}\right) + C$).
- The Fundamental Theorem of Calculus (Part 2): $\int_a^b f(x)\, dx = F(b) - F(a)$ when $f$ is continuous on $[a, b]$ and $F'(x) = f(x)$.
- Indefinite integration by substitution and integration by parts.

---

## Changing Limits Under Substitution in Definite Integrals

### Intuition and Formula

In indefinite integration, after substituting $t = g(x)$, you integrate with respect to $t$ and then substitute $g(x)$ back at the end. In definite integration, you can skip substituting back! Because the definite integral produces a single number, you simply convert the $x$-limits $a$ and $b$ into the corresponding $t$-limits $g(a)$ and $g(b)$.

$$
\int_a^b f(g(x))\, g'(x)\, dx = \int_{g(a)}^{g(b)} f(t)\, dt
$$

### Step-by-Step Proof
1. Suppose $g'(x)$ is continuous on $[a, b]$ and $f$ is continuous on the range of $g$.
2. Let $F$ be an antiderivative of $f$, so $F'(t) = f(t)$.
3. By the chain rule, $\frac{d}{dx}\big[F(g(x))\big] = F'(g(x))\, g'(x) = f(g(x))\, g'(x)$.
4. Applying the Fundamental Theorem of Calculus on $[a, b]$:

$$
\int_a^b f(g(x))\, g'(x)\, dx = \Big[F(g(x))\Big]_a^b = F(g(b)) - F(g(a))
$$

5. Applying the Fundamental Theorem of Calculus to $f(t)$ on $[g(a), g(b)]$:

$$
\int_{g(a)}^{g(b)} f(t)\, dt = \Big[F(t)\Big]_{g(a)}^{g(b)} = F(g(b)) - F(g(a))
$$

Since both sides equal $F(g(b)) - F(g(a))$, the theorem holds.

### Domain and Edge-Case Checks
- **Never mix variables and limits:** Once you replace $dx$ with $dt$, the limits **must** be the $t$-values, not the original $x$-values.
- **Order of limits:** Always put $g(a)$ at the bottom and $g(b)$ at the top, even if $g(a) > g(b)$ (for instance, when a substitution reverses direction).
- **Continuity:** Ensure the substitution $t = g(x)$ is well-defined and continuous across the entire interval $[a, b]$.

---

### Example 1: Evaluating $\int_0^{\pi/4} \sin^5 2x\, dx$ via Linear Substitution (Easy)

**Idea / Strategy:** The argument of $\sin^5$ is $2x$ instead of $x$. Substitute $2x = t$ to transform the limits to $[0, \pi/2]$, then apply Walli's theorem for $\int_0^{\pi/2} \sin^n t\, dt$.

**Step 1: Set up the substitution and differentials.**
Let $2x = t$. Differentiating both sides gives:

$$
2\, dx = dt \implies dx = \frac{dt}{2}
$$

**Step 2: Transform the limits of integration.**
- When $x = 0$, $t = 2(0) = 0$.
- When $x = \frac{\pi}{4}$, $t = 2\left(\frac{\pi}{4}\right) = \frac{\pi}{2}$.

**Step 3: Rewrite and evaluate using Walli's theorem.**

$$
I = \int_0^{\pi/4} \sin^5 2x\, dx = \frac{1}{2} \int_0^{\pi/2} \sin^5 t\, dt
$$

For $n = 5$ (odd), Walli's theorem gives $\int_0^{\pi/2} \sin^5 t\, dt = \frac{4 \cdot 2}{5 \cdot 3 \cdot 1} \cdot 1 = \frac{8}{15}$. Therefore:

$$
I = \frac{1}{2} \left(\frac{8}{15}\right) = \frac{4}{15}
$$

---

### Example 2: Evaluating $\int_0^a \frac{x^2}{\sqrt{a^6 - x^6}}\, dx$ Using Algebraic Substitution (Medium)

**Idea / Strategy:** Notice that $x^6 = (x^3)^2$, and the numerator $x^2\, dx$ is proportional to the derivative of $x^3$. Substituting $x^3 = t$ reduces the integral to the standard inverse-sine form $\int \frac{dt}{\sqrt{A^2 - t^2}}$. Assume $a > 0$.

**Step 1: Set up the substitution.**
Let $x^3 = t$. Differentiating both sides gives:

$$
3x^2\, dx = dt \implies x^2\, dx = \frac{dt}{3}
$$

**Step 2: Transform the limits of integration.**
- When $x = 0$, $t = 0^3 = 0$.
- When $x = a$, $t = a^3$.

**Step 3: Rewrite the integral in terms of $t$.**

$$
I = \int_0^{a^3} \frac{1}{3\sqrt{(a^3)^2 - t^2}}\, dt
$$

**Step 4: Apply the standard antiderivative and evaluate at the new limits.**
Since $a > 0$, we have $a^3 > 0$, and the integrand is continuous on $[0, a^3)$. Using $\int \frac{dt}{\sqrt{A^2 - t^2}} = \sin^{-1}\left(\frac{t}{A}\right) + C$ with $A = a^3$:

$$
I = \frac{1}{3} \left[ \sin^{-1}\left(\frac{t}{a^3}\right) \right]_0^{a^3} = \frac{1}{3} \left( \sin^{-1}(1) - \sin^{-1}(0) \right)
$$

$$
I = \frac{1}{3} \left( \frac{\pi}{2} - 0 \right) = \frac{\pi}{6}
$$

---

### Example 3: Evaluating $\int_\alpha^\beta \frac{dx}{\sqrt{(x - \alpha)(\beta - x)}}$ Using Radical Substitution (Medium)

**Idea / Strategy:** When an integrand contains $\sqrt{(x - \alpha)(\beta - x)}$ with $\beta > \alpha$, substituting $\sqrt{x - \alpha} = t$ clears one linear factor inside the radical and turns $dx$ into $2t\, dt$, canceling the $t$ in the denominator.

**Step 1: Check the domain and set up the substitution.**
For $(x - \alpha)(\beta - x) \ge 0$ with $\beta > \alpha$, we need $x \in [\alpha, \beta]$. Let:

$$
\sqrt{x - \alpha} = t \implies x - \alpha = t^2 \implies x = \alpha + t^2
$$

Differentiating gives:

$$
dx = 2t\, dt
$$

**Step 2: Express the remaining factor $(\beta - x)$ in terms of $t$.**

$$
\beta - x = \beta - (\alpha + t^2) = (\beta - \alpha) - t^2
$$

**Step 3: Transform the limits of integration.**
- When $x = \alpha$, $t = \sqrt{\alpha - \alpha} = 0$.
- When $x = \beta$, $t = \sqrt{\beta - \alpha}$.

**Step 4: Substitute into the integral and simplify.**
For $t \in (0, \sqrt{\beta - \alpha})$, $\sqrt{t^2} = t > 0$, so we can cancel $t$ cleanly:

$$
I = \int_0^{\sqrt{\beta - \alpha}} \frac{2t\, dt}{t\sqrt{(\beta - \alpha) - t^2}} = 2 \int_0^{\sqrt{\beta - \alpha}} \frac{dt}{\sqrt{\left(\sqrt{\beta - \alpha}\right)^2 - t^2}}
$$

**Step 5: Evaluate using the standard inverse-sine form.**

$$
I = 2 \left[ \sin^{-1}\left(\frac{t}{\sqrt{\beta - \alpha}}\right) \right]_0^{\sqrt{\beta - \alpha}} = 2 \left( \sin^{-1}(1) - \sin^{-1}(0) \right) = 2 \left( \frac{\pi}{2} - 0 \right) = \pi
$$

Notice that the final answer $\pi$ is completely independent of $\alpha$ and $\beta$ (as long as $\beta > \alpha$).

---

## Trigonometric Substitutions in Definite Integrals

### Intuition and Standard Forms

When an integrand contains expressions of the form $\sqrt{a^2 - u^2}$, $\sqrt{a^2 + u^2}$, or $\sqrt{u^2 - a^2}$, algebraic substitutions alone may not simplify the radical. Instead, we use right-triangle trigonometry so that a Pythagorean identity collapses the two-term expression under the square root into a single squared trigonometric function.

| Radical / Quadratic Form | Recommended Substitution | Identity Used | Principal Angle Domain |
| :--- | :--- | :--- | :--- |
| $\sqrt{a^2 - u^2}$ | $u = a \sin\theta$ (or $a \cos\theta$) | $1 - \sin^2\theta = \cos^2\theta$ | $\theta \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ |
| $\sqrt{a^2 + u^2}$ or $a^2 + u^2$ | $u = a \tan\theta$ | $1 + \tan^2\theta = \sec^2\theta$ | $\theta \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ |
| $\sqrt{u^2 - a^2}$ | $u = a \sec\theta$ | $\sec^2\theta - 1 = \tan^2\theta$ | $\theta \in \left[0, \frac{\pi}{2}\right) \cup \left(\frac{\pi}{2}, \pi\right]$ |

### Domain Check When Taking Square Roots
Always remember that $\sqrt{\cos^2\theta} = |\cos\theta|$. By restricting $\theta$ to the principal domain $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ for $u = a\sin\theta$, we guarantee $\cos\theta \ge 0$, so $|\cos\theta| = \cos\theta$ without needing extra sign cases.

---

### Example 4: Evaluating $\int_0^a \frac{x^2}{\sqrt{a^6 - x^6}}\, dx$ Using Trigonometric Substitution (Medium)

**Idea / Strategy:** Compare this with Example 2. Instead of stopping at $x^3 = t$, we can directly substitute $x^3 = a^3 \sin\theta$ (assuming $a > 0$) to eliminate the square root immediately.

**Step 1: Set up the trigonometric substitution.**
Let $x^3 = a^3 \sin\theta$. Differentiating both sides gives:

$$
3x^2\, dx = a^3 \cos\theta\, d\theta \implies x^2\, dx = \frac{a^3}{3}\cos\theta\, d\theta
$$

**Step 2: Transform the limits of integration.**
- When $x = 0$, $\sin\theta = 0 \implies \theta = 0$.
- When $x = a$, $\sin\theta = 1 \implies \theta = \frac{\pi}{2}$.

**Step 3: Simplify the radical on $\theta \in [0, \pi/2]$.**
Since $a > 0$ and $\cos\theta \ge 0$ on $\left[0, \frac{\pi}{2}\right]$:

$$
\sqrt{a^6 - x^6} = \sqrt{a^6 - a^6 \sin^2\theta} = a^3 \sqrt{1 - \sin^2\theta} = a^3 \cos\theta
$$

**Step 4: Substitute and integrate.**

$$
I = \int_0^{\pi/2} \frac{\frac{a^3}{3}\cos\theta\, d\theta}{a^3 \cos\theta} = \frac{1}{3} \int_0^{\pi/2} d\theta = \frac{1}{3} \left(\frac{\pi}{2} - 0\right) = \frac{\pi}{6}
$$

Both the algebraic method ($x^3 = t$) and the trigonometric method ($x^3 = a^3 \sin\theta$) yield $\frac{\pi}{6}$.

---

### Example 5: Evaluating $\int_0^\pi \frac{dx}{1 + 3\cos^2 x}$ via Tangent Substitution and Limit Check (Medium)

**Idea / Strategy:** First use symmetry about $x = \frac{\pi}{2}$ to halve the interval to $\left[0, \frac{\pi}{2}\right]$. Then divide numerator and denominator by $\cos^2 x$ and substitute $\tan x = t$. Be careful at $x = \frac{\pi}{2}$, where $\tan x$ is undefined evaluate the upper limit as a one-sided limit $x \to \left(\frac{\pi}{2}\right)^-$.

**Step 1: Apply symmetry on $[0, \pi]$.**
Let $f(x) = \frac{1}{1 + 3\cos^2 x}$. Since $f(\pi - x) = \frac{1}{1 + 3\cos^2(\pi - x)} = \frac{1}{1 + 3\cos^2 x} = f(x)$, we have:

$$
I = \int_0^\pi \frac{dx}{1 + 3\cos^2 x} = 2 \int_0^{\pi/2} \frac{dx}{1 + 3\cos^2 x}
$$

**Step 2: Convert to $\tan x$ and $\sec^2 x$.**
Divide numerator and denominator by $\cos^2 x$ (for $x \in [0, \pi/2)$):

$$
I = 2 \int_0^{\pi/2} \frac{\sec^2 x\, dx}{\sec^2 x + 3} = 2 \int_0^{\pi/2} \frac{\sec^2 x\, dx}{4 + \tan^2 x}
$$

**Step 3: Substitute $\tan x = t$ and handle the upper limit carefully.**
Let $\tan x = t \implies \sec^2 x\, dx = dt$.
- When $x = 0$, $t = \tan 0 = 0$.
- As $x \to \left(\frac{\pi}{2}\right)^-$, $t = \tan x \to +\infty$.

**Step 4: Evaluate the resulting standard integral.**

$$
I = 2 \int_0^\infty \frac{dt}{2^2 + t^2} = 2 \left[ \frac{1}{2} \tan^{-1}\left(\frac{t}{2}\right) \right]_0^\infty = \lim_{t \to \infty} \tan^{-1}\left(\frac{t}{2}\right) - \tan^{-1}(0) = \frac{\pi}{2} - 0 = \frac{\pi}{2}
$$

---

## Integration by Parts in Definite Integrals

### Intuition and Formula

Just as substitution reverses the chain rule, **integration by parts** reverses the product rule. When an integrand is a product of two different function families such as a polynomial times an inverse trigonometric function, or a logarithmic function times a trigonometric function integration by parts lets you shift the derivative onto the simpler factor.

$$
\int_a^b u(x)\, v'(x)\, dx = \Big[u(x)\, v(x)\Big]_a^b - \int_a^b u'(x)\, v(x)\, dx
$$

### Step-by-Step Proof
1. By the product rule for differentiable functions $u$ and $v$:

$$
\frac{d}{dx}\big[u(x)\, v(x)\big] = u'(x)\, v(x) + u(x)\, v'(x)
$$

2. Rearrange to isolate $u(x)\, v'(x)$:

$$
u(x)\, v'(x) = \frac{d}{dx}\big[u(x)\, v(x)\big] - u'(x)\, v(x)
$$

3. Integrate both sides from $a$ to $b$ and apply the Fundamental Theorem of Calculus to the derivative term:

$$
\int_a^b u(x)\, v'(x)\, dx = \Big[u(x)\, v(x)\Big]_a^b - \int_a^b u'(x)\, v(x)\, dx
$$

### Choosing $u$ and $v'$ (ILATE Priority)
Choose $u$ (the function to differentiate) in the order: **I**nverse trigonometric, **L**ogarithmic, **A**lgebraic, **T**rigonometric, **E**xponential.

---

### Example 6: Evaluating $\int_0^\infty (\cot^{-1} x)^2\, dx$ Using Substitution + By Parts (Medium)

**Idea / Strategy:** Direct integration by parts on $(\cot^{-1} x)^2$ is messy because of the square. First substitute $x = \cot\theta$ to convert $(\cot^{-1} x)^2$ into $\theta^2$, then apply integration by parts.

**Step 1: Set up the substitution.**
Let $x = \cot\theta \implies \cot^{-1} x = \theta$ for $\theta \in \left(0, \frac{\pi}{2}\right]$, and:

$$
dx = -\csc^2\theta\, d\theta
$$

**Step 2: Transform the limits of integration.**
- As $x \to 0^+$, $\theta \to \frac{\pi}{2}$.
- As $x \to \infty$, $\theta \to 0^+$.

**Step 3: Rewrite the integral and flip the limits.**

$$
I = \int_{\pi/2}^0 \theta^2 (-\csc^2\theta\, d\theta) = \int_0^{\pi/2} \theta^2 \csc^2\theta\, d\theta
$$

**Step 4: Apply integration by parts.**
Take $u = \theta^2$ and $dv = \csc^2\theta\, d\theta$, so $du = 2\theta\, d\theta$ and $v = -\cot\theta$:

$$
I = \Big[-\theta^2 \cot\theta\Big]_0^{\pi/2} + 2 \int_0^{\pi/2} \theta \cot\theta\, d\theta
$$

At $\theta = \frac{\pi}{2}$, $\cot\frac{\pi}{2} = 0$; as $\theta \to 0^+$, $\theta^2 \cot\theta = \theta \cdot \frac{\theta}{\tan\theta} \to 0 \cdot 1 = 0$. Thus the boundary term vanishes:

$$
I = 2 \int_0^{\pi/2} \theta \cot\theta\, d\theta
$$

**Step 5: Apply integration by parts a second time.**
Take $u = \theta$ and $dv = \cot\theta\, d\theta$, so $du = d\theta$ and $v = \ln(\sin\theta)$:

$$
I = 2 \Big[\theta \ln(\sin\theta)\Big]_0^{\pi/2} - 2 \int_0^{\pi/2} \ln(\sin\theta)\, d\theta
$$

At $\theta = \frac{\pi}{2}$, $\ln(\sin\frac{\pi}{2}) = \ln 1 = 0$; as $\theta \to 0^+$, $\theta \ln(\sin\theta) \to 0$. Using the standard definite integral $\int_0^{\pi/2} \ln(\sin\theta)\, d\theta = -\frac{\pi}{2}\ln 2$:

$$
I = 0 - 2\left(-\frac{\pi}{2}\ln 2\right) = \pi \ln 2
$$

---

### Example 7: Evaluating $\int_0^1 \frac{x \tan^{-1} x}{(1 + x^2)^{3/2}}\, dx$ (JEE Level)

**Idea / Strategy:** The combination of $\tan^{-1} x$ and $(1 + x^2)^{3/2}$ strongly signals the substitution $\tan^{-1} x = t$. Once transformed, the integral becomes a clean product $\int_0^{\pi/4} t \sin t\, dt$, which yields immediately to integration by parts.

**Step 1: Set up the substitution.**
Let $\tan^{-1} x = t$, which means $x = \tan t$. Differentiating gives:

$$
\frac{dx}{1 + x^2} = dt
$$

**Step 2: Transform the limits of integration.**
- When $x = 0$, $t = \tan^{-1}(0) = 0$.
- When $x = 1$, $t = \tan^{-1}(1) = \frac{\pi}{4}$.

**Step 3: Rewrite the denominator and simplify the integrand.**
Split $(1 + x^2)^{3/2} = (1 + x^2)\sqrt{1 + x^2}$. On $t \in \left[0, \frac{\pi}{4}\right]$, $\sec t > 0$, so:

$$
\sqrt{1 + x^2} = \sqrt{1 + \tan^2 t} = \sec t
$$

Substituting $x = \tan t$, $\tan^{-1} x = t$, and $\frac{dx}{1 + x^2} = dt$:

$$
I = \int_0^{\pi/4} \frac{t \tan t}{\sec t}\, dt = \int_0^{\pi/4} t \cdot \frac{\sin t}{\cos t} \cdot \cos t\, dt = \int_0^{\pi/4} t \sin t\, dt
$$

**Step 4: Apply integration by parts.**
Choose $u = t$ and $dv = \sin t\, dt$ (by ILATE: Algebraic before Trigonometric), so $du = dt$ and $v = -\cos t$:

$$
I = \Big[-t \cos t\Big]_0^{\pi/4} - \int_0^{\pi/4} (-\cos t)\, dt
$$

$$
I = \left(-\frac{\pi}{4}\cos\frac{\pi}{4} - 0\right) + \Big[\sin t\Big]_0^{\pi/4}
$$

**Step 5: Compute the final value.**
Since $\cos\frac{\pi}{4} = \sin\frac{\pi}{4} = \frac{1}{\sqrt{2}}$:

$$
I = -\frac{\pi}{4\sqrt{2}} + \frac{1}{\sqrt{2}} = \frac{4 - \pi}{4\sqrt{2}}
$$

---

## Derivative-Based Transformations and Structural Substitutions

### Intuition and Key Patterns

In many JEE problems, the function $f(x)$ is not given explicitly. Instead, you are given geometric information (such as tangent slopes $f'(x) = \tan\theta$ at specific points) or asked to relate one integral to another named constant $A$. Two powerful tools handle these situations:

1. **Exact-Derivative / Self-Referential By Parts:** For integrals of the form $\int_a^b f'(x)\, f''(x)\, dx$, integrating by parts with $u = f'(x)$ and $dv = f''(x)\, dx$ produces the same integral on the right-hand side with a minus sign:

$$
\int_a^b f'(x)\, f''(x)\, dx = \Big[(f'(x))^2\Big]_a^b - \int_a^b f''(x)\, f'(x)\, dx \implies 2\int_a^b f'(x)\, f''(x)\, dx = (f'(b))^2 - (f'(a))^2
$$

2. **Shift-and-Reflect Substitutions:** When two integrals share the same structural form (such as $\frac{e^u}{u + 1}$) but have shifted limits $[a - 1, a]$ versus $[1]$, a linear substitution $t = a - y$ maps $[a - 1, a]$ onto $[1]$, aligns the denominators, and factors out constants like $e^{-a}$.

---

### Example 8: Evaluating $\int_1^3 f'(x)f''(x)\, dx + \int_2^3 f''(x)\, dx$ from Tangent Slopes (JEE Level)

**Idea / Strategy:** Convert the given angles of inclination of tangents into values of $f'(x)$ using $f'(x) = \tan\theta$. Then evaluate the first integral using integration by parts (or substitution $u = f'(x)$) and the second directly via the Fundamental Theorem of Calculus.

**Step 1: Extract $f'(1)$, $f'(2)$, and $f'(3)$ from the tangent angles.**
Since the tangent to $y = f(x)$ makes angles $\frac{\pi}{6}$, $\frac{\pi}{3}$, and $\frac{\pi}{4}$ with the positive $x$-axis at $x = 1, 2, 3$ respectively:

$$
f'(1) = \tan\frac{\pi}{6} = \frac{1}{\sqrt{3}}, \qquad f'(2) = \tan\frac{\pi}{3} = \sqrt{3}, \qquad f'(3) = \tan\frac{\pi}{4} = 1
$$

**Step 2: Evaluate $I_1 = \int_1^3 f'(x)\, f''(x)\, dx$.**
Since $f''(x)$ is continuous, apply integration by parts with $u = f'(x)$ and $dv = f''(x)\, dx$:

$$
I_1 = \Big[f'(x)\, f'(x)\Big]_1^3 - \int_1^3 f''(x)\, f'(x)\, dx = \big(f'(3)\big)^2 - \big(f'(1)\big)^2 - I_1
$$

Rearranging gives:

$$
2I_1 = \big(f'(3)\big)^2 - \big(f'(1)\big)^2 = 1^2 - \left(\frac{1}{\sqrt{3}}\right)^2 = 1 - \frac{1}{3} = \frac{2}{3} \implies I_1 = \frac{1}{3}
$$

**Step 3: Evaluate $I_2 = \int_2^3 f''(x)\, dx$.**
By the Fundamental Theorem of Calculus:

$$
I_2 = \Big[f'(x)\Big]_2^3 = f'(3) - f'(2) = 1 - \sqrt{3}
$$

**Step 4: Add $I_1$ and $I_2$.**

$$
I = I_1 + I_2 = \frac{1}{3} + (1 - \sqrt{3}) = \frac{4}{3} - \sqrt{3}
$$

---

### Example 9: Relating $\int_{a-1}^a \frac{e^{-t}}{t - a - 1}\, dt$ to $A = \int_0^1 \frac{e^t}{1 + t}\, dt$ (JEE Level)

**Idea / Strategy:** The target integral $A$ has limits $[1]$ and $+e^t$ in the numerator, while the given integral has limits $[a - 1, a]$ and $e^{-t}$. Substitute $t = a - y$ so that the exponent flips sign from $-t$ to $+y$ and the limits map cleanly to $[1]$.

**Step 1: Set up the linear substitution.**
Let $I = \int_{a-1}^a \frac{e^{-t}}{t - a - 1}\, dt$. Put:

$$
t = a - y \implies dt = -dy
$$

**Step 2: Transform the limits of integration.**
- When $t = a - 1$, $y = a - (a - 1) = 1$.
- When $t = a$, $y = a - a = 0$.

**Step 3: Transform the integrand.**
- Numerator: $e^{-t} = e^{-(a - y)} = e^{-a} e^y$.
- Denominator: $t - a - 1 = (a - y) - a - 1 = -(y + 1)$.

**Step 4: Substitute and factor out constants.**

$$
I = \int_1^0 \frac{e^{-a} e^y}{-(y + 1)}\, (-dy) = \int_1^0 \frac{e^{-a} e^y}{y + 1}\, dy
$$

Note that the two minus signs (one from the denominator and one from $dt = -dy$) cancel each other, leaving the reversed limits $\int_1^0$. Reversing the limits introduces a single minus sign:

$$
I = -e^{-a} \int_0^1 \frac{e^y}{y + 1}\, dy
$$

**Step 5: Identify $A$.**
Since the definite integral does not depend on the dummy variable ($y$ vs. $t$), $\int_0^1 \frac{e^y}{y + 1}\, dy = A$. Therefore:

$$
I = -A e^{-a}
$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Substitution in Definite Integral | $\int_a^b f(g(x))\, g'(x)\, dx = \int_{g(a)}^{g(b)} f(t)\, dt$ | $g'$ continuous on $[a, b]$; $f$ continuous on range of $g$ |
| Standard Inverse-Sine Form | $\int_0^A \frac{dt}{\sqrt{A^2 - t^2}} = \frac{\pi}{2}$ | $A > 0$ |
| Radical Bridge Integral | $\int_\alpha^\beta \frac{dx}{\sqrt{(x - \alpha)(\beta - x)}} = \pi$ | $\beta > \alpha$ |
| Trig Substitution for $\sqrt{a^2 - u^2}$ | $u = a\sin\theta$, $\sqrt{a^2 - u^2} = a\cos\theta$ | $a > 0$, $\theta \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ |
| Trig Substitution for $a^2 + u^2$ | $u = a\tan\theta$, $du = a\sec^2\theta\, d\theta$ | $a > 0$, $\theta \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ |
| Integration by Parts | $\int_a^b u\, v'\, dx = \big[u v\big]_a^b - \int_a^b u'\, v\, dx$ | $u', v'$ continuous on $[a, b]$ |
| Self-Derivative Integral | $\int_a^b f'(x) f''(x)\, dx = \frac{1}{2}\Big[(f'(b))^2 - (f'(a))^2\Big]$ | $f''$ continuous on $[a, b]$ |

---

## Common Mistakes and JEE Traps

1. **Forgetting to change the limits after substitution**
   - **Wrong:** Writing $\int_0^a \frac{x^2}{\sqrt{a^6 - x^6}}\, dx = \int_0^a \frac{dt}{3\sqrt{a^6 - t^2}}$.
   - **Right:** Immediately convert $x = 0 \to t = 0$ and $x = a \to t = a^3$ to get $\int_0^{a^3} \frac{dt}{3\sqrt{a^6 - t^2}}$.

2. **Dropping absolute value when simplifying $\sqrt{\cos^2\theta}$ or $\sqrt{t^2}$**
   - **Wrong:** Assuming $\sqrt{\cos^2\theta} = \cos\theta$ on $[0, \pi]$.
   - **Right:** Check the sign of $\cos\theta$ on the transformed interval; on $\left[0, \frac{\pi}{2}\right]$, $\cos\theta \ge 0$, whereas on $\left(\frac{\pi}{2}, \pi\right]$, $\cos\theta < 0$.

3. **Evaluating $\tan x$ directly at $x = \frac{\pi}{2}$**
   - **Wrong:** Plugging $\tan\left(\frac{\pi}{2}\right)$ as a finite number after substituting $t = \tan x$.
   - **Right:** Take the one-sided limit $\lim_{x \to (\pi/2)^-} \tan x = +\infty$, which turns $\tan^{-1}(t/2)$ into $\frac{\pi}{2}$.

4. **Sign errors when flipping limits or substituting $t = a - y$**
   - **Wrong:** Dropping the minus sign from $dt = -dy$ or forgetting to reverse $\int_1^0$ back to $-\int_0^1$.
   - **Right:** Track every minus sign explicitly: in $\int_{a-1}^a \frac{e^{-t}}{t - a - 1}\, dt$, the denominator gives $-1$, $dt = -dy$ gives $-1$ (product $+1$), and flipping $\int_1^0$ to $\int_0^1$ gives the final $-1$.

---

## Quick Check (Try It Yourself)

### Question 1
Evaluate $\int_0^{\pi/2} \frac{\sin x \cos x}{\sqrt{1 + \sin^2 x}}\, dx$ by choosing an appropriate substitution.

<details>
<summary>Show Answer & Explanation</summary>

Let $t = 1 + \sin^2 x$. Then $dt = 2\sin x \cos x\, dx \implies \sin x \cos x\, dx = \frac{dt}{2}$.

Transform the limits:
- When $x = 0$, $t = 1 + 0 = 1$.
- When $x = \frac{\pi}{2}$, $t = 1 + 1 = 2$.

Thus:

$$\int_1^2 \frac{dt}{2\sqrt{t}} = \Big[\sqrt{t}\Big]_1^2 = \sqrt{2} - 1$$

</details>

### Question 2
Using the result of Example 3 or an appropriate substitution, evaluate $\int_2^5 \frac{dx}{\sqrt{(x - 2)(5 - x)}}$.

<details>
<summary>Show Answer & Explanation</summary>

Let $\sqrt{x - 2} = t \implies x = 2 + t^2$ and $dx = 2t\, dt$. Also $5 - x = 3 - t^2$.

Transform the limits:
- When $x = 2$, $t = 0$.
- When $x = 5$, $t = \sqrt{3}$.

Then:

$$\int_0^{\sqrt{3}} \frac{2t\, dt}{t\sqrt{3 - t^2}} = 2 \int_0^{\sqrt{3}} \frac{dt}{\sqrt{(\sqrt{3})^2 - t^2}} = 2\left[\sin^{-1}\left(\frac{t}{\sqrt{3}}\right)\right]_0^{\sqrt{3}} = 2\left(\frac{\pi}{2} - 0\right) = \pi$$

</details>

### Question 3
If $f'(1) = 2$ and $f'(4) = 5$ with $f''(x)$ continuous on $[1, 2]$, find $\int_1^4 f'(x)f''(x)\, dx$.

<details>
<summary>Show Answer & Explanation</summary>

Let $u = f'(x)$, so $du = f''(x)\, dx$.

Transform the limits:
- When $x = 1$, $u = f'(1) = 2$.
- When $x = 4$, $u = f'(4) = 5$.

Then:

$$\int_1^4 f'(x)f''(x)\, dx = \int_2^5 u\, du = \left[\frac{u^2}{2}\right]_2^5 = \frac{25 - 4}{2} = \frac{21}{2}$$

</details>

