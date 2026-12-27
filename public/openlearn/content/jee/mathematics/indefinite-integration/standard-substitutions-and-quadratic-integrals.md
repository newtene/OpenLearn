# Standard Substitutions and Quadratic Integrals

## Introduction

Many integrals in JEE Main and Advanced look intimidating at first glance because they contain square roots such as $\sqrt{a^2 - x^2}$ or quadratic denominators like $ax^2 + bx + c$. The good news is that almost all of them reduce to a handful of **standard forms** once you apply the right substitution or complete the square.

Think of a trigonometric substitution as changing your coordinate lens. A square root like $\sqrt{a^2 - x^2}$ refuses to split algebraically, because $\sqrt{a^2 - x^2} \neq a - x$. However, if you view $x$ as a leg of a right triangle with hypotenuse $a$ by setting $x = a\sin\theta$ the Pythagorean identity $\sin^2\theta + \cos^2\theta = 1$ collapses the two-term expression $a^2 - x^2$ into a single squared term $a^2\cos^2\theta$, and the square root disappears completely.

**Prerequisites:** You should be comfortable with basic antiderivatives, the chain rule and $u$-substitution, fundamental trigonometric identities ($\sin^2\theta + \cos^2\theta = 1$ and $1 + \tan^2\theta = \sec^2\theta$), and completing the square on a quadratic polynomial.

---

## Standard Trigonometric and Algebraic Substitutions

When an integrand contains a quadratic radical or a specific rational combination of linear factors, choosing the right substitution eliminates the square root immediately.

| Expression in Integrand | Standard Substitution | Key Identity Used |
|---|---|---|
| $\frac{1}{a^2+x^2}$ or $\sqrt{a^2+x^2}$ | $x = a\tan\theta$ or $x = a\cot\theta$ | $1 + \tan^2\theta = \sec^2\theta$ |
| $\frac{1}{a^2-x^2}$ or $\sqrt{a^2-x^2}$ | $x = a\sin\theta$ or $x = a\cos\theta$ | $1 - \sin^2\theta = \cos^2\theta$ |
| $\frac{1}{x^2-a^2}$ or $\sqrt{x^2-a^2}$ | $x = a\sec\theta$ or $x = a\csc\theta$ | $\sec^2\theta - 1 = \tan^2\theta$ |
| $\sqrt{\frac{a-x}{a+x}}$ | $x = a\cos 2\theta$ | $\frac{1-\cos 2\theta}{1+\cos 2\theta} = \tan^2\theta$ |
| $\sqrt{\frac{x-\alpha}{\beta-x}}$ or $\sqrt{(x-\alpha)(\beta-x)}$ | $x = \alpha\cos^2\theta + \beta\sin^2\theta$ | $x - \alpha = (\beta-\alpha)\sin^2\theta$, $\beta - x = (\beta-\alpha)\cos^2\theta$ |
| $\sqrt{\frac{x-\alpha}{x-\beta}}$ or $\sqrt{(x-\alpha)(x-\beta)}$ | $x = \alpha\sec^2\theta - \beta\tan^2\theta$ | $\sec^2\theta - \tan^2\theta = 1$ |
| $\frac{dx}{\sqrt{(x-\alpha)(x-\beta)}}$ | $x - \alpha = t^2$ or $x - \beta = t^2$ | Rationalizes one linear factor directly |

```mermaid
flowchart TD
    A["Identify the radical or quadratic form"] --> B{"Single sum/difference of squares?"}
    B -- "a^2 + x^2" --> C["Put x = a tan(theta) or a cot(theta)"]
    B -- "a^2 - x^2" --> D["Put x = a sin(theta) or a cos(theta)"]
    B -- "x^2 - a^2" --> E["Put x = a sec(theta) or a csc(theta)"]
    B -- "No, two linear factors" --> F{"Quotient or product form?"}
    F -- "sqrt((a-x)/(a+x))" --> G["Put x = a cos(2 theta)"]
    F -- "sqrt((x-alpha)(beta-x)) or quotient" --> H["Put x = alpha cos^2(theta) + beta sin^2(theta)"]
    F -- "sqrt((x-alpha)(x-beta)) or quotient" --> I["Put x = alpha sec^2(theta) - beta tan^2(theta), or x - alpha = t^2"]
```

### Case 1: Expressions with $a^2 - x^2$

For $\sqrt{a^2 - x^2}$ to be real, we need $|x| \le a$ (with $a > 0$). Setting $x = a\sin\theta$ for $\theta \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ ensures $\cos\theta \ge 0$, so:

![Right triangle illustrating the trigonometric substitution x = a sin theta for sqrt(a^2 - x^2).](assets/trig-sub-sin.webp)
*Figure: Right-triangle geometry for x = a sin(theta), showing why the adjacent side equals sqrt(a^2 - x^2).*

$$
\sqrt{a^2 - x^2} = \sqrt{a^2(1 - \sin^2\theta)} = a\cos\theta
$$

and $dx = a\cos\theta\,d\theta$. Alternatively, $x = a\cos\theta$ with $\theta \in [0, \pi]$ gives $\sin\theta \ge 0$ and $\sqrt{a^2 - x^2} = a\sin\theta$.

### Case 2: Expressions with $a^2 + x^2$

Since $a^2 + x^2 > 0$ for all real $x$ (when $a > 0$), setting $x = a\tan\theta$ with $\theta \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ guarantees $\sec\theta > 0$, so:

![Right triangle illustrating the trigonometric substitution x = a tan theta for sqrt(a^2 + x^2).](assets/trig-sub-tangent.webp)
*Figure: Right-triangle geometry for x = a tan(theta), showing why the hypotenuse equals sqrt(a^2 + x^2).*

$$
\sqrt{a^2 + x^2} = \sqrt{a^2(1 + \tan^2\theta)} = a\sec\theta
$$

and $dx = a\sec^2\theta\,d\theta$. Using $x = a\cot\theta$ works similarly whenever a negative sign in $dx = -a\csc^2\theta\,d\theta$ simplifies the numerator.

### Case 3: Expressions with $x^2 - a^2$

For $\sqrt{x^2 - a^2}$ to be real, we require $|x| \ge a$. Setting $x = a\sec\theta$ with $\theta \in \left[0, \frac{\pi}{2}\right) \cup \left[\pi, \frac{3\pi}{2}\right)$ ensures $\tan\theta \ge 0$, so:

![Right triangle illustrating the trigonometric substitution x = a sec theta for sqrt(x^2 - a^2).](assets/trig-sub-secant.webp)
*Figure: Right-triangle geometry for x = a sec(theta), showing why the opposite side equals sqrt(x^2 - a^2).*

$$
\sqrt{x^2 - a^2} = \sqrt{a^2(\sec^2\theta - 1)} = a\tan\theta
$$

and $dx = a\sec\theta\tan\theta\,d\theta$.

### Fractional and Two-Root Substitutions

1. **For $\sqrt{\frac{a-x}{a+x}}$ (domain $-a < x \le a$):** Put $x = a\cos 2\theta$. Then $dx = -2a\sin 2\theta\,d\theta$ and

$$
\sqrt{\frac{a - a\cos 2\theta}{a + a\cos 2\theta}} = \sqrt{\frac{2\sin^2\theta}{2\cos^2\theta}} = |\tan\theta|
$$

2. **For $\sqrt{\frac{x-\alpha}{\beta-x}}$ or $\sqrt{(x-\alpha)(\beta-x)}$ (assuming $\alpha < \beta$ and $\alpha \le x \le \beta$):** Put $x = \alpha\cos^2\theta + \beta\sin^2\theta$. Using $\cos^2\theta + \sin^2\theta = 1$, we get:

$$
x - \alpha = \alpha(\cos^2\theta - 1) + \beta\sin^2\theta = (\beta - \alpha)\sin^2\theta
$$

$$
\beta - x = \beta(1 - \sin^2\theta) - \alpha\cos^2\theta = (\beta - \alpha)\cos^2\theta
$$

Differentiating gives $dx = 2(\beta - \alpha)\sin\theta\cos\theta\,d\theta$. Both radicals collapse into clean powers of $\sin\theta$ and $\cos\theta$.

3. **For $\sqrt{\frac{x-\alpha}{x-\beta}}$ or $\sqrt{(x-\alpha)(x-\beta)}$:** Put $x = \alpha\sec^2\theta - \beta\tan^2\theta$. Using $\sec^2\theta - \tan^2\theta = 1$:

$$
x - \alpha = (\alpha - \beta)\tan^2\theta, \qquad x - \beta = (\alpha - \beta)\sec^2\theta
$$

Alternatively, for $\int \frac{dx}{\sqrt{(x-\alpha)(x-\beta)}}$, substituting $x - \alpha = t^2$ (so $dx = 2t\,dt$) turns the integral into $\int \frac{2\,dt}{\sqrt{t^2 + (\alpha - \beta)}}$, which is a standard quadratic form.

---

### Example 1: Rationalizing a Quotient Radical Using Double-Angle Cosine

Evaluate:

$$
I = \int \sqrt{\frac{1-x}{1+x}} \cdot \frac{1}{x}\,dx
$$

**Idea / Strategy:** The integrand contains $\sqrt{\frac{1-x}{1+x}}$, which matches $\sqrt{\frac{a-x}{a+x}}$ with $a = 1$. Substituting $x = \cos 2\theta$ removes the square root immediately.

**Step 1: Check domain and substitute.**
For the square root and $\frac{1}{x}$ to be defined, we need $-1 < x \le 1$ and $x \neq 0$. Put $x = \cos 2\theta$ with $2\theta \in (0, \pi)$, so $\theta \in \left(0, \frac{\pi}{2}\right)$ and $\tan\theta > 0$. Then:

$$
dx = -2\sin 2\theta\,d\theta = -4\sin\theta\cos\theta\,d\theta
$$

**Step 2: Simplify the integrand.**

$$
\sqrt{\frac{1-x}{1+x}} = \sqrt{\frac{1-\cos 2\theta}{1+\cos 2\theta}} = \sqrt{\frac{2\sin^2\theta}{2\cos^2\theta}} = \tan\theta
$$

Substitute into $I$:

$$
I = \int \tan\theta \cdot \frac{-4\sin\theta\cos\theta}{\cos 2\theta}\,d\theta = \int \frac{-4\sin^2\theta}{\cos 2\theta}\,d\theta
$$

**Step 3: Express $2\sin^2\theta$ as $1 - \cos 2\theta$ and integrate.**

$$
I = -2\int \frac{1 - \cos 2\theta}{\cos 2\theta}\,d\theta = -2\int (\sec 2\theta - 1)\,d\theta
$$

$$
I = -2\left(\frac{1}{2}\ln|\sec 2\theta + \tan 2\theta| - \theta\right) + C = -\ln|\sec 2\theta + \tan 2\theta| + 2\theta + C
$$

**Step 4: Back-substitute in terms of $x$.**
Since $\cos 2\theta = x$, we have $2\theta = \cos^{-1} x$, $\sec 2\theta = \frac{1}{x}$, and $\tan 2\theta = \frac{\sqrt{1-x^2}}{x}$ (for $2\theta \in (0, \pi/2)$, or matching the sign of $\sec 2\theta$ via absolute value):

$$
I = -\ln\left|\frac{1 + \sqrt{1-x^2}}{x}\right| + \cos^{-1} x + C
$$

*(Note: Using the half-angle identity $\cos\theta = \sqrt{\frac{1+x}{2}}$ or setting $x = \cos\theta$ directly yields equivalent forms such as $-2\ln\left|\frac{1+\sqrt{1-x}}{\sqrt{x}}\right| + 2\cos^{-1}\sqrt{x} + C$ on $(0, 1]$.)*

---

### Example 2: Integrating a Two-Root Product Between Two Bounds

Evaluate (assuming $a < x < b$):

$$
I = \int \frac{dx}{\sqrt{(x-a)(b-x)}}
$$

**Idea / Strategy:** The denominator has the product $(x-a)(b-x)$, which is positive between $a$ and $b$. Use the two-bound substitution $x = a\cos^2\theta + b\sin^2\theta$.

**Step 1: Substitute and compute $dx$.**
Let $x = a\cos^2\theta + b\sin^2\theta$ with $\theta \in \left(0, \frac{\pi}{2}\right)$. Differentiating with respect to $\theta$:

$$
dx = (-2a\cos\theta\sin\theta + 2b\sin\theta\cos\theta)\,d\theta = 2(b - a)\sin\theta\cos\theta\,d\theta
$$

**Step 2: Simplify the radical.**

$$
x - a = a(\cos^2\theta - 1) + b\sin^2\theta = (b - a)\sin^2\theta
$$

$$
b - x = b(1 - \sin^2\theta) - a\cos^2\theta = (b - a)\cos^2\theta
$$

Since $b > a$ and $\sin\theta, \cos\theta > 0$ on $\left(0, \frac{\pi}{2}\right)$:

$$
\sqrt{(x-a)(b-x)} = \sqrt{(b-a)^2\sin^2\theta\cos^2\theta} = (b-a)\sin\theta\cos\theta
$$

**Step 3: Integrate and back-substitute.**

$$
I = \int \frac{2(b-a)\sin\theta\cos\theta\,d\theta}{(b-a)\sin\theta\cos\theta} = \int 2\,d\theta = 2\theta + C
$$

From $x - a = (b-a)\sin^2\theta$, we get $\sin\theta = \sqrt{\frac{x-a}{b-a}}$, so:

$$
I = 2\sin^{-1}\sqrt{\frac{x-a}{b-a}} + C
$$

---

### Example 3: JEE-Level Radical with Inverse Trigonometric Factor

Evaluate:

$$
I = \int \sqrt{\frac{3-x}{3+x}} \sin^{-1}\left(\frac{1}{\sqrt{6}}\sqrt{3-x}\right)\,dx
$$

**Idea / Strategy:** The factor $\sqrt{\frac{3-x}{3+x}}$ matches $\sqrt{\frac{a-x}{a+x}}$ with $a = 3$. Substituting $x = 3\cos 2\theta$ simplifies both the outer radical and the expression inside $\sin^{-1}$.

**Step 1: Substitute $x = 3\cos 2\theta$.**
For $-3 < x \le 3$, let $x = 3\cos 2\theta$ with $\theta \in \left[0, \frac{\pi}{2}\right)$. Then:

$$
dx = -6\sin 2\theta\,d\theta
$$

Also:

$$
3 - x = 3(1 - \cos 2\theta) = 6\sin^2\theta \implies \frac{1}{\sqrt{6}}\sqrt{3-x} = \sin\theta
$$

and

$$
\sqrt{\frac{3-x}{3+x}} = \sqrt{\frac{6\sin^2\theta}{6\cos^2\theta}} = \tan\theta = \frac{\sin\theta}{\cos\theta}
$$

**Step 2: Simplify the integral.**

$$
I = \int \frac{\sin\theta}{\cos\theta} \cdot \sin^{-1}(\sin\theta) \cdot (-6\sin 2\theta)\,d\theta
$$

Since $\theta \in \left[0, \frac{\pi}{2}\right)$, $\sin^{-1}(\sin\theta) = \theta$. Writing $\sin 2\theta = 2\sin\theta\cos\theta$:

$$
I = -6\int \frac{\sin\theta}{\cos\theta} \cdot \theta \cdot (2\sin\theta\cos\theta)\,d\theta = -6\int \theta(2\sin^2\theta)\,d\theta
$$

**Step 3: Use $2\sin^2\theta = 1 - \cos 2\theta$ and integrate by parts.**

$$
I = -6\int \theta(1 - \cos 2\theta)\,d\theta = -6\left[\frac{\theta^2}{2} - \int \theta\cos 2\theta\,d\theta\right]
$$

For $\int \theta\cos 2\theta\,d\theta$, apply integration by parts with $u = \theta$ and $dv = \cos 2\theta\,d\theta$:

$$
\int \theta\cos 2\theta\,d\theta = \theta\left(\frac{\sin 2\theta}{2}\right) - \int 1 \cdot \frac{\sin 2\theta}{2}\,d\theta = \frac{\theta\sin 2\theta}{2} + \frac{\cos 2\theta}{4}
$$

Multiplying by $-6$ gives:

$$
I = -3\theta^2 + 6\left(\frac{\theta\sin 2\theta}{2} + \frac{\cos 2\theta}{4}\right) + C
$$

**Step 4: Back-substitute in terms of $x$.**
From $x = 3\cos 2\theta$, we have $2\theta = \cos^{-1}\left(\frac{x}{3}\right)$, so $\theta = \frac{1}{2}\cos^{-1}\left(\frac{x}{3}\right)$, $\cos 2\theta = \frac{x}{3}$, and $\sin 2\theta = \frac{\sqrt{9-x^2}}{3}$. Substituting these in:

$$
I = \frac{1}{4}\left[-3\left(\cos^{-1}\left(\frac{x}{3}\right)\right)^2 + 2\sqrt{9-x^2}\,\cos^{-1}\left(\frac{x}{3}\right) + 2x\right] + C
$$

---

## The Six Standard Quadratic Integrals

Every quadratic integral whether rational or involving a square root eventually lands on one of the six standard formulae below. Here $a > 0$ is a positive constant.

![Graphs of arcsin(x), arccos(x), and arctan(x) with the vertical axis in multiples of pi.](content/jee/mathematics/differentiation/assets/inverse-trig-principal-ranges.webp)
*Figure: Principal branches of arcsin(x) and arctan(x), which appear in the standard quadratic integral formulae.*

### Formula 1: $\int \frac{dx}{a^2 + x^2}$

$$
\int \frac{dx}{a^2 + x^2} = \frac{1}{a}\tan^{-1}\left(\frac{x}{a}\right) + C
$$

**Proof:** Put $x = a\tan\theta$, so $dx = a\sec^2\theta\,d\theta$:

$$
\int \frac{a\sec^2\theta\,d\theta}{a^2 + a^2\tan^2\theta} = \frac{1}{a}\int d\theta = \frac{1}{a}\theta + C = \frac{1}{a}\tan^{-1}\left(\frac{x}{a}\right) + C
$$

### Formula 2: $\int \frac{dx}{\sqrt{x^2 + a^2}}$

$$
\int \frac{dx}{\sqrt{x^2 + a^2}} = \ln\left|x + \sqrt{x^2 + a^2}\right| + C
$$

**Proof:** Put $x = a\tan\theta$, so $dx = a\sec^2\theta\,d\theta$ and $\sqrt{x^2 + a^2} = a\sec\theta$:

$$
\int \frac{a\sec^2\theta\,d\theta}{a\sec\theta} = \int \sec\theta\,d\theta = \ln|\sec\theta + \tan\theta| + C_1
$$

Since $\tan\theta = \frac{x}{a}$ and $\sec\theta = \sqrt{1 + \frac{x^2}{a^2}} = \frac{\sqrt{x^2+a^2}}{a}$:

$$
I = \ln\left|\frac{x + \sqrt{x^2+a^2}}{a}\right| + C_1 = \ln\left|x + \sqrt{x^2+a^2}\right| + C
$$

where $C = C_1 - \ln a$.

### Formula 3: $\int \frac{dx}{a^2 - x^2}$

$$
\int \frac{dx}{a^2 - x^2} = \frac{1}{2a}\ln\left|\frac{a+x}{a-x}\right| + C
$$

**Proof:** Factor $a^2 - x^2 = (a-x)(a+x)$ and split into partial fractions:

$$
\int \frac{dx}{(a-x)(a+x)} = \frac{1}{2a}\int \left(\frac{1}{a-x} + \frac{1}{a+x}\right)dx = \frac{1}{2a}\left(-\ln|a-x| + \ln|a+x|\right) + C = \frac{1}{2a}\ln\left|\frac{a+x}{a-x}\right| + C
$$

*(Note: $|a-x| = |x-a|$, so $\ln\left|\frac{x+a}{x-a}\right|$ is identical.)*

### Formula 4: $\int \frac{dx}{\sqrt{a^2 - x^2}}$

$$
\int \frac{dx}{\sqrt{a^2 - x^2}} = \sin^{-1}\left(\frac{x}{a}\right) + C \qquad (|x| < a)
$$

**Proof:** Put $x = a\sin\theta$ with $\theta \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$. Then $dx = a\cos\theta\,d\theta$ and $\sqrt{a^2-x^2} = a\cos\theta$:

$$
\int \frac{a\cos\theta\,d\theta}{a\cos\theta} = \int d\theta = \theta + C = \sin^{-1}\left(\frac{x}{a}\right) + C
$$

### Formula 5: $\int \frac{dx}{\sqrt{x^2 - a^2}}$

$$
\int \frac{dx}{\sqrt{x^2 - a^2}} = \ln\left|x + \sqrt{x^2 - a^2}\right| + C \qquad (|x| > a)
$$

**Proof:** Put $x = a\sec\theta$, so $dx = a\sec\theta\tan\theta\,d\theta$ and $\sqrt{x^2-a^2} = a\tan\theta$ (on the principal branch):

$$
\int \frac{a\sec\theta\tan\theta\,d\theta}{a\tan\theta} = \int \sec\theta\,d\theta = \ln|\sec\theta + \tan\theta| + C_1 = \ln\left|\frac{x + \sqrt{x^2-a^2}}{a}\right| + C_1 = \ln\left|x + \sqrt{x^2-a^2}\right| + C
$$

### Formula 6: $\int \frac{dx}{x^2 - a^2}$

$$
\int \frac{dx}{x^2 - a^2} = \frac{1}{2a}\ln\left|\frac{x-a}{x+a}\right| + C \qquad (|x| \neq a)
$$

**Proof:** Factor $x^2 - a^2 = (x-a)(x+a)$ and split into partial fractions:

$$
\int \frac{dx}{(x-a)(x+a)} = \frac{1}{2a}\int \left(\frac{1}{x-a} - \frac{1}{x+a}\right)dx = \frac{1}{2a}\ln\left|\frac{x-a}{x+a}\right| + C
$$

---

### Example 4: Trigonometric Substitution into a Standard Quadratic Form

Evaluate:

$$
I = \int \frac{\sin x}{\cos^2 x - 36}\,dx
$$

**Idea / Strategy:** The numerator $\sin x\,dx$ is (up to a sign) the derivative of $\cos x$. Substituting $t = \cos x$ turns the integrand into $\frac{-1}{t^2 - 6^2}$, matching Formula 6.

**Step 1: Substitute $t = \cos x$.**
Let $\cos x = t$, so $-\sin x\,dx = dt$. Then:

$$
I = \int \frac{-dt}{t^2 - 6^2}
$$

**Step 2: Apply Formula 6 with $a = 6$.**

$$
I = -\frac{1}{2 \cdot 6}\ln\left|\frac{t - 6}{t + 6}\right| + C = -\frac{1}{12}\ln\left|\frac{\cos x - 6}{\cos x + 6}\right| + C
$$

**Domain check:** Since $-1 \le \cos x \le 1$, $\cos x - 6 < 0$ and $\cos x + 6 > 0$ everywhere, so the denominator never vanishes.

---

## Completing the Square: $\int \frac{dx}{ax^2+bx+c}$ and $\int \frac{dx}{\sqrt{ax^2+bx+c}}$

When the denominator contains a general quadratic $ax^2 + bx + c$ ($a \neq 0$), it is not yet in pure $u^2 \pm k^2$ form because of the linear $bx$ term. The strategy is always:

1. **Factor out $a$** (or $\sqrt{|a|}$ if inside a square root) so the coefficient of $x^2$ becomes $1$ (or $-1$ if $a < 0$ inside a square root).
2. **Complete the square** on $x^2 + \frac{b}{a}x + \frac{c}{a} = \left(x + \frac{b}{2a}\right)^2 + \left(\frac{c}{a} - \frac{b^2}{4a^2}\right)$.
3. **Apply** one of the six standard quadratic formulae with $u = x + \frac{b}{2a}$ ($du = dx$).

---

### Example 5: Completing the Square with Sum of Squares

Evaluate:

$$
I = \int \frac{dx}{3x^2 + 6x + 15}
$$

**Idea / Strategy:** Factor out $3$ from the denominator, complete the square, and apply Formula 1.

**Step 1: Factor out $3$ and complete the square.**

$$
3x^2 + 6x + 15 = 3(x^2 + 2x + 5) = 3\left[(x+1)^2 + 4\right] = 3\left[(x+1)^2 + 2^2\right]
$$

**Step 2: Apply Formula 1 with $u = x+1$ and $a = 2$.**

$$
I = \frac{1}{3}\int \frac{dx}{(x+1)^2 + 2^2} = \frac{1}{3} \cdot \frac{1}{2}\tan^{-1}\left(\frac{x+1}{2}\right) + C = \frac{1}{6}\tan^{-1}\left(\frac{x+1}{2}\right) + C
$$

---

### Example 6: Completing the Square Inside a Square Root

Evaluate:

$$
I = \int \frac{dx}{\sqrt{x^2 - 5x}}
$$

**Idea / Strategy:** Complete the square inside the radical by adding and subtracting $\left(\frac{5}{2}\right)^2$, then apply Formula 5.

**Step 1: Complete the square.**
For the square root to be defined and nonzero, we need $x^2 - 5x > 0$, i.e., $x \in (-\infty, 0) \cup (5, \infty)$. Rewrite:

$$
x^2 - 5x = \left(x - \frac{5}{2}\right)^2 - \left(\frac{5}{2}\right)^2
$$

**Step 2: Apply Formula 5 with $u = x - \frac{5}{2}$ and $a = \frac{5}{2}$.**

$$
I = \int \frac{dx}{\sqrt{\left(x - \frac{5}{2}\right)^2 - \left(\frac{5}{2}\right)^2}} = \ln\left|\left(x - \frac{5}{2}\right) + \sqrt{\left(x - \frac{5}{2}\right)^2 - \left(\frac{5}{2}\right)^2}\right| + C
$$

Simplifying the radical back to $\sqrt{x^2 - 5x}$:

$$
I = \ln\left|\left(x - \frac{5}{2}\right) + \sqrt{x^2 - 5x}\right| + C
$$

---

### Example 7: Completing the Square with a Factorable Quadratic

Evaluate:

$$
I = \int \frac{dx}{2x^2 + x - 1}
$$

**Idea / Strategy:** Factor out $2$, complete the square to obtain a difference of squares, and apply Formula 6.

**Step 1: Factor out $2$ and complete the square.**

$$
I = \frac{1}{2}\int \frac{dx}{x^2 + \frac{x}{2} - \frac{1}{2}} = \frac{1}{2}\int \frac{dx}{\left(x^2 + \frac{x}{2} + \frac{1}{16}\right) - \frac{1}{16} - \frac{1}{2}}
$$

$$
I = \frac{1}{2}\int \frac{dx}{\left(x + \frac{1}{4}\right)^2 - \frac{9}{16}} = \frac{1}{2}\int \frac{dx}{\left(x + \frac{1}{4}\right)^2 - \left(\frac{3}{4}\right)^2}
$$

**Step 2: Apply Formula 6 with $u = x + \frac{1}{4}$ and $a = \frac{3}{4}$ (for $x \neq \frac{1}{2}, -1$).**

$$
I = \frac{1}{2} \cdot \frac{1}{2\left(\frac{3}{4}\right)}\ln\left|\frac{x + \frac{1}{4} - \frac{3}{4}}{x + \frac{1}{4} + \frac{3}{4}}\right| + C = \frac{1}{3}\ln\left|\frac{x - \frac{1}{2}}{x + 1}\right| + C = \frac{1}{3}\ln\left|\frac{2x - 1}{2(x + 1)}\right| + C
$$

*(Note: $\frac{1}{3}\ln\left|\frac{2x-1}{2(x+1)}\right|$ differs from $\frac{1}{3}\ln\left|\frac{2x-1}{x+1}\right|$ only by the constant $-\frac{1}{3}\ln 2$, which can be absorbed into $C$.)*

---

### Example 8: Substitution Followed by Completing the Square (JEE Level)

Evaluate:

$$
I = \int \frac{2x}{\sqrt{x^4 + 2x^2 + 4}}\,dx
$$

**Idea / Strategy:** The numerator $2x\,dx$ is the exact derivative of $x^2$, while the expression inside the square root is a quadratic in $x^2$. Substitute $t = x^2$ first, then complete the square.

**Step 1: Substitute $t = x^2$.**
Let $t = x^2$, so $dt = 2x\,dx$. The integral becomes:

$$
I = \int \frac{dt}{\sqrt{t^2 + 2t + 4}}
$$

**Step 2: Complete the square and apply Formula 2.**
Since $t^2 + 2t + 4 = (t+1)^2 + 3 = (t+1)^2 + (\sqrt{3})^2 > 0$ for all $t$:

$$
I = \int \frac{dt}{\sqrt{(t+1)^2 + (\sqrt{3})^2}} = \ln\left|(t+1) + \sqrt{(t+1)^2 + 3}\right| + C
$$

**Step 3: Back-substitute $t = x^2$.**

$$
I = \ln\left|(x^2 + 1) + \sqrt{x^4 + 2x^2 + 4}\right| + C
$$

---

## Linear-Over-Quadratic Integrals: $\int \frac{px+q}{ax^2+bx+c}\,dx$ and $\int \frac{px+q}{\sqrt{ax^2+bx+c}}\,dx$

When the numerator is a linear expression $px + q$ ($p \neq 0$) instead of a constant, we cannot complete the square directly on the denominator and stop. Instead, we split $px + q$ into two pieces:

$$
px + q = l\left(\frac{d}{dx}(ax^2 + bx + c)\right) + m = l(2ax + b) + m
$$

Equating coefficients of $x$ and the constant term gives:

$$
2al = p \implies l = \frac{p}{2a}, \qquad bl + m = q \implies m = q - \frac{bp}{2a}
$$

Why does this work so cleanly? Because it splits the integral into two parts:
- **First part ($l$-term):** $\int \frac{2ax+b}{ax^2+bx+c}\,dx = \ln|ax^2+bx+c| + C_1$ (or $\int \frac{2ax+b}{\sqrt{ax^2+bx+c}}\,dx = 2\sqrt{ax^2+bx+c} + C_1$), solved immediately by substituting $t = ax^2+bx+c$.
- **Second part ($m$-term):** $m\int \frac{dx}{ax^2+bx+c}$ (or $m\int \frac{dx}{\sqrt{ax^2+bx+c}}$), solved by completing the square!

---

### Example 9: Splitting Linear Over Quadratic

Evaluate:

$$
I = \int \frac{3x + 2}{4x^2 + 4x + 5}\,dx
$$

**Idea / Strategy:** Express the numerator $3x + 2$ as $l\frac{d}{dx}(4x^2 + 4x + 5) + m$, split into two integrals, and evaluate each separately.

**Step 1: Find $l$ and $m$.**

$$
3x + 2 = l(8x + 4) + m = 8lx + (4l + m)
$$

Comparing coefficients of $x$ and constants:

$$
8l = 3 \implies l = \frac{3}{8}, \qquad 4l + m = 2 \implies m = 2 - 4\left(\frac{3}{8}\right) = \frac{1}{2}
$$

**Step 2: Split the integral.**

$$
I = \frac{3}{8}\int \frac{8x + 4}{4x^2 + 4x + 5}\,dx + \frac{1}{2}\int \frac{dx}{4x^2 + 4x + 5}
$$

**Step 3: Evaluate both parts.**
For the first integral, let $u = 4x^2 + 4x + 5$ (always positive since discriminant $16 - 80 < 0$), so $du = (8x+4)\,dx$:

$$
\frac{3}{8}\int \frac{8x+4}{4x^2+4x+5}\,dx = \frac{3}{8}\ln(4x^2 + 4x + 5)
$$

For the second integral, factor out $4$ and complete the square:

$$
\frac{1}{2}\int \frac{dx}{4\left(x^2 + x + \frac{5}{4}\right)} = \frac{1}{8}\int \frac{dx}{\left(x + \frac{1}{2}\right)^2 + 1^2} = \frac{1}{8}\tan^{-1}\left(x + \frac{1}{2}\right)
$$

Combining both parts:

$$
I = \frac{3}{8}\ln(4x^2 + 4x + 5) + \frac{1}{8}\tan^{-1}\left(x + \frac{1}{2}\right) + C
$$

---

### Example 10: Splitting Linear Over Square Root of Quadratic

Evaluate:

$$
I = \int \frac{2x + 3}{\sqrt{x^2 + 2x + 5}}\,dx
$$

**Idea / Strategy:** Express $2x + 3 = l\frac{d}{dx}(x^2 + 2x + 5) + m$, then integrate the $l$-part using $u = x^2 + 2x + 5$ and the $m$-part by completing the square.

**Step 1: Find $l$ and $m$.**

$$
2x + 3 = l(2x + 2) + m \implies l = 1, \quad 2l + m = 3 \implies m = 1
$$

**Step 2: Split and evaluate.**

$$
I = \int \frac{2x + 2}{\sqrt{x^2 + 2x + 5}}\,dx + \int \frac{dx}{\sqrt{(x+1)^2 + 2^2}}
$$

Using $\int \frac{du}{\sqrt{u}} = 2\sqrt{u}$ for the first integral and Formula 2 for the second:

$$
I = 2\sqrt{x^2 + 2x + 5} + \ln\left|(x+1) + \sqrt{x^2 + 2x + 5}\right| + C
$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
|---|---|---|
| Standard Sum of Squares | $\int \frac{dx}{a^2+x^2} = \frac{1}{a}\tan^{-1}\left(\frac{x}{a}\right) + C$ | $a > 0$, $x \in \mathbb{R}$ |
| Standard Difference ($a^2 - x^2$) | $\int \frac{dx}{a^2-x^2} = \frac{1}{2a}\ln\left\|\frac{a+x}{a-x}\right\| + C$ | $a > 0$, $x \neq \pm a$ |
| Standard Difference ($x^2 - a^2$) | $\int \frac{dx}{x^2-a^2} = \frac{1}{2a}\ln\left\|\frac{x-a}{x+a}\right\| + C$ | $a > 0$, $x \neq \pm a$ |
| Radical $\sqrt{a^2 - x^2}$ | $\int \frac{dx}{\sqrt{a^2-x^2}} = \sin^{-1}\left(\frac{x}{a}\right) + C$ | $a > 0$, $|x| < a$ |
| Radical $\sqrt{x^2 + a^2}$ | $\int \frac{dx}{\sqrt{x^2+a^2}} = \ln\left\|x + \sqrt{x^2+a^2}\right\| + C$ | $a > 0$, $x \in \mathbb{R}$ |
| Radical $\sqrt{x^2 - a^2}$ | $\int \frac{dx}{\sqrt{x^2-a^2}} = \ln\left\|x + \sqrt{x^2-a^2}\right\| + C$ | $a > 0$, $|x| > a$ |
| Linear Over Quadratic Split | $px+q = l(2ax+b) + m$, $l = \frac{p}{2a}$, $m = q - \frac{bp}{2a}$ | $a \neq 0$ |

---

## Common Mistakes and JEE Traps

1. **Swapping the numerator and denominator in the $\ln$ formulae:**
   - **Wrong:** $\int \frac{dx}{a^2 - x^2} = \frac{1}{2a}\ln\left|\frac{a-x}{a+x}\right| + C$.
   - **Right:** $\int \frac{dx}{a^2 - x^2} = \frac{1}{2a}\ln\left|\frac{a+x}{a-x}\right| + C$, whereas $\int \frac{dx}{x^2 - a^2} = \frac{1}{2a}\ln\left|\frac{x-a}{x+a}\right| + C$. Quick check: at $x = 0$, $\frac{1}{a^2-x^2} > 0$, and the derivative of $\ln\left(\frac{a+x}{a-x}\right)$ at $x=0$ is $\frac{2}{a} > 0$.

2. **Forgetting to factor out the leading coefficient $a$ before completing the square:**
   - **Wrong:** Writing $4x^2 + 4x + 5 = (2x+1)^2 + 4$ and then quoting $\frac{1}{2}\tan^{-1}\left(\frac{2x+1}{2}\right)$ without dividing by the coefficient of $x$ (which is $2$).
   - **Right:** Either factor out $4$ first ($4\left[\left(x+\frac{1}{2}\right)^2 + 1^2\right]$, giving $\frac{1}{4}\tan^{-1}\left(x+\frac{1}{2}\right)$) or remember to divide by $2$ when using $u = 2x+1$.

3. **Dropping absolute values inside logarithms:**
   - **Wrong:** Writing $\ln(x - a)$ when integrating $\frac{1}{x-a}$ for all $x \neq a$.
   - **Right:** Always keep $\ln|\cdot|$ unless the argument is strictly positive everywhere (like $4x^2 + 4x + 5 > 0$).

---

## Quick Check (Try It Yourself)

1. Evaluate $\int \frac{dx}{x^2 + 6x + 13}$.

<details>
<summary>Show Answer & Explanation</summary>

Complete the square: $x^2 + 6x + 13 = (x+3)^2 + 2^2$. Applying Formula 1 with $u = x+3$ and $a = 2$:

$$
\int \frac{dx}{(x+3)^2 + 2^2} = \frac{1}{2}\tan^{-1}\left(\frac{x+3}{2}\right) + C
$$

</details>

2. Evaluate $\int \frac{e^x}{\sqrt{e^{2x} - 9}}\,dx$ for $e^x > 3$.

<details>
<summary>Show Answer & Explanation</summary>

Let $t = e^x$, so $dt = e^x\,dx$. The integral becomes:

$$
\int \frac{dt}{\sqrt{t^2 - 3^2}} = \ln\left|t + \sqrt{t^2 - 9}\right| + C = \ln\left(e^x + \sqrt{e^{2x} - 9}\right) + C
$$

</details>

3. Evaluate $\int \frac{4x + 1}{2x^2 + x + 1}\,dx$.

<details>
<summary>Show Answer & Explanation</summary>

Write $4x + 1 = l(4x + 1) + m$. Here $l = 1$ and $m = 0$ immediately! Substituting $u = 2x^2 + x + 1$ ($du = (4x+1)\,dx$):

$$
\int \frac{4x+1}{2x^2+x+1}\,dx = \ln(2x^2 + x + 1) + C
$$

*(Since $2x^2 + x + 1 > 0$ for all $x \in \mathbb{R}$, no absolute value is needed.)*

</details>

