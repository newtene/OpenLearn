## Introduction

Advanced JEE problems in indefinite integration rarely test a single formula in isolation. Instead, they combine two or three standard techniques such as trigonometric manipulation, algebraic twin splitting, linear-over-quadratic decomposition, and integration by parts inside a single integral. Recognizing which substitution unlocks the hidden structure of an integrand is the key skill that turns a seemingly intractable expression into a two-line standard integral.

Think of these multi-step integrals like a combination lock: a standard formula is the final click, but you must first rotate the outer ring (a trigonometric identity or power-factoring step) before the inner ring (a clean $u$-substitution or integration by parts) lines up.

### Prerequisites

Before diving into these miscellaneous illustrations, you should be comfortable with:

- Basic substitution: $\int f(g(x))g'(x)\,dx = \int f(t)\,dt$
- Standard integrals of $\frac{1}{t^2 + a^2}$, $\frac{1}{t}$, and $t^n$
- Integration by parts (ILATE rule): $\int u\,v\,dx = u\int v\,dx - \int \left(\frac{du}{dx}\int v\,dx\right)dx$
- Core trigonometric identities: $\sin 2x = 2\sin x\cos x$, $1 - \cos 2\theta = 2\sin^2\theta$, $1 + \cos 2\theta = 2\cos^2\theta$, and $\tan\left(\frac{\pi}{4} - x\right) = \frac{1 - \tan x}{1 + \tan x}$

```mermaid
flowchart TD
    A["Inspect the Integrand"] --> B{"Fractional power of sin^m x + cos^m x?"}
    B -- Yes --> C["Factor out sin^m x or cos^m x to form cot x or tan x"]
    B -- No --> D{"Even powers sin^6 x + cos^6 x or x^4 + ax^2 + 1?"}
    D -- Yes --> E["Substitute tan x = p, divide by p^2, use Algebraic Twins"]
    D -- No --> F{"Rational in sin x, cos x with linear numerator?"}
    F -- Yes --> G["Substitute sin x = t, split Linear / Quadratic"]
    F -- No --> H{"Radical sqrt((a - x)/(a + x))?"}
    H -- Yes --> I["Substitute x = a cos(2 theta), then ILATE"]
    H -- No --> J["Symmetric tan x + 1/tan x form with tan(pi/4 - x)"]
```

---

## 1. Power-Extraction Method Using $\cot x$ (or $\tan x$)

When an integrand contains a fractional power of $\sin^m x + \cos^m x$ alongside powers of $\sin x$ and $\cos x$ in the denominator, direct substitution fails because neither $\sin x$ nor $\cos x$ has its derivative cleanly isolated.

**How the method works:**
Factor $\sin^m x$ (or $\cos^m x$) out of $(\sin^m x + \cos^m x)^k$:

$$
(\sin^m x + \cos^m x)^k = \sin^{mk} x (1 + \cot^m x)^k
$$

Combine the extracted $\sin^{mk} x$ with the remaining $\sin x$ and $\cos x$ powers outside. If the remaining expression simplifies to $\cot^{m-1} x \operatorname{cosec}^2 x\,dx$, then substituting $1 + \cot^m x = t$ gives:

$$
m\cot^{m-1} x (-\operatorname{cosec}^2 x)\,dx = dt \implies \cot^{m-1} x \operatorname{cosec}^2 x\,dx = -\frac{dt}{m}
$$

This reduces the entire integral to a simple power rule $\int t^{-k}\,dt$.

### Example 1: Negative Even Exponent Sum ($m + n = -4$)

**Idea / Strategy:** Express the integrand in the form $\sin^m x \cos^n x$. Since $m + n = \frac{1}{2} - \frac{9}{2} = -4$ (a negative even integer), divide the numerator and denominator by $\cos^4 x$ and substitute $\tan x = t$.

Evaluate:

$$
I = \int \frac{\sqrt{\sin x}}{\cos^{9/2} x}\,dx
$$

**Step 1: Rewrite exponents and divide by $\cos^4 x$.**

$$
I = \int \frac{\sin^{1/2} x}{\cos^{1/2} x \cdot \cos^4 x}\,dx = \int \sqrt{\tan x}\,\sec^4 x\,dx
$$

**Step 2: Split $\sec^4 x = (1 + \tan^2 x)\sec^2 x$ and substitute $\tan x = t$.**

Let $\tan x = t$, so $\sec^2 x\,dx = dt$ (valid for $\tan x \ge 0$ and $\cos x \neq 0$):

$$
I = \int \sqrt{t}\,(1 + t^2)\,dt = \int \left(t^{1/2} + t^{5/2}\right)dt
$$

**Step 3: Integrate and back-substitute.**

$$
I = \frac{2}{3}t^{3/2} + \frac{2}{7}t^{7/2} + C = \frac{2}{3}\tan^{3/2} x + \frac{2}{7}\tan^{7/2} x + C
$$

### Example 2: Fractional Power of $(\sin^5 x + \cos^5 x)$

**Idea / Strategy:** Factor $\sin^5 x$ out of $(\sin^5 x + \cos^5 x)^{3/5}$ to extract $\sin^3 x$, turning the remaining trigonometric factor into $\cot^4 x \operatorname{cosec}^2 x$, which is proportional to the derivative of $1 + \cot^5 x$.

Evaluate:

$$
I = \int \frac{\cos^4 x}{\sin^3 x (\sin^5 x + \cos^5 x)^{3/5}}\,dx
$$

**Step 1: Extract $\sin^5 x$ from the fractional power.**

$$
(\sin^5 x + \cos^5 x)^{3/5} = \left[\sin^5 x \left(1 + \cot^5 x\right)\right]^{3/5} = \sin^3 x \left(1 + \cot^5 x\right)^{3/5}
$$

Substitute this back into the integral:

$$
I = \int \frac{\cos^4 x}{\sin^3 x \cdot \sin^3 x \left(1 + \cot^5 x\right)^{3/5}}\,dx = \int \frac{\cos^4 x}{\sin^6 x \left(1 + \cot^5 x\right)^{3/5}}\,dx
$$

**Step 2: Rewrite $\frac{\cos^4 x}{\sin^6 x}$ in terms of $\cot x$ and $\operatorname{cosec}^2 x$.**

$$
\frac{\cos^4 x}{\sin^6 x} = \frac{\cos^4 x}{\sin^4 x} \cdot \frac{1}{\sin^2 x} = \cot^4 x \operatorname{cosec}^2 x
$$

Thus:

$$
I = \int \frac{\cot^4 x \operatorname{cosec}^2 x}{\left(1 + \cot^5 x\right)^{3/5}}\,dx
$$

**Step 3: Substitute $1 + \cot^5 x = t$.**

Differentiating both sides gives:

$$
5\cot^4 x (-\operatorname{cosec}^2 x)\,dx = dt \implies \cot^4 x \operatorname{cosec}^2 x\,dx = -\frac{dt}{5}
$$

**Step 4: Integrate with respect to $t$ and back-substitute.**

Valid where $\sin x \neq 0$ and $\sin^5 x + \cos^5 x \neq 0$:

$$
I = -\frac{1}{5} \int t^{-3/5}\,dt = -\frac{1}{5} \cdot \frac{t^{2/5}}{2/5} + C = -\frac{1}{2}t^{2/5} + C
$$

$$
I = -\frac{1}{2}\left(1 + \cot^5 x\right)^{2/5} + C
$$

---

## 2. The $\tan x = p$ Substitution and Algebraic Twins

Integrals of the form $\int \frac{dx}{\cos^{2k} x + \sin^{2k} x}$ become rational functions when you divide numerator and denominator by $\cos^{2k} x$ and substitute $\tan x = p$. Often, the resulting rational function has a quartic denominator $p^4 + ap^2 + 1$.

![Graph of the inverse tangent function y = arctan(x)](assets/arctan-curve.webp)
*Figure: Graph of y = arctan(x), which appears repeatedly as the antiderivative after Algebraic Twin and symmetric tangent substitutions.*

**How Algebraic Twins work:**
To integrate $\frac{p^2 + 1}{p^4 + ap^2 + 1}$ or $\frac{p^2 - 1}{p^4 + ap^2 + 1}$, divide both numerator and denominator by $p^2$ ($p \neq 0$):

$$
\int \frac{1 + \frac{1}{p^2}}{p^2 + \frac{1}{p^2} + a}\,dp \quad \text{and} \quad \int \frac{1 - \frac{1}{p^2}}{p^2 + \frac{1}{p^2} + a}\,dp
$$

Use the two matching identities:

- For numerator $1 + \frac{1}{p^2}$: write $p^2 + \frac{1}{p^2} = \left(p - \frac{1}{p}\right)^2 + 2$, and substitute $p - \frac{1}{p} = k \implies \left(1 + \frac{1}{p^2}\right)dp = dk$.
- For numerator $1 - \frac{1}{p^2}$: write $p^2 + \frac{1}{p^2} = \left(p + \frac{1}{p}\right)^2 - 2$, and substitute $p + \frac{1}{p} = u \implies \left(1 - \frac{1}{p^2}\right)dp = du$.

When the numerator is $2p^2$ or $2$, split it as a sum or difference of the **Algebraic Twins** $(p^2 + 1)$ and $(p^2 - 1)$:

$$
2p^2 = (p^2 + 1) + (p^2 - 1), \qquad 2 = (p^2 + 1) - (p^2 - 1)
$$

### Example 3: Fourth-Power Trigonometric Sum

**Idea / Strategy:** Divide numerator and denominator by $\cos^4 x$, substitute $\tan x = t$, and then divide by $t^2$ to apply the $t - \frac{1}{t} = z$ substitution.

Evaluate:

$$
I = \int \frac{4}{\sin^4 x + \cos^4 x}\,dx
$$

**Step 1: Divide by $\cos^4 x$ and substitute $\tan x = t$.**

$$
I = 4\int \frac{\sec^4 x}{1 + \tan^4 x}\,dx = 4\int \frac{(\tan^2 x + 1)\sec^2 x}{\tan^4 x + 1}\,dx
$$

Put $\tan x = t \implies \sec^2 x\,dx = dt$:

$$
I = 4\int \frac{1 + t^2}{1 + t^4}\,dt
$$

**Step 2: Divide numerator and denominator by $t^2$ ($t \neq 0$).**

$$
I = 4\int \frac{1 + \frac{1}{t^2}}{t^2 + \frac{1}{t^2}}\,dt = 4\int \frac{1 + \frac{1}{t^2}}{\left(t - \frac{1}{t}\right)^2 + 2}\,dt
$$

**Step 3: Substitute $t - \frac{1}{t} = z$.**

Here $\left(1 + \frac{1}{t^2}\right)dt = dz$:

$$
I = 4\int \frac{dz}{z^2 + (\sqrt{2})^2} = \frac{4}{\sqrt{2}}\tan^{-1}\left(\frac{z}{\sqrt{2}}\right) + C = 2\sqrt{2}\tan^{-1}\left(\frac{\tan x - \frac{1}{\tan x}}{\sqrt{2}}\right) + C
$$

### Example 4: Pure Algebraic Twin Splitting

**Idea / Strategy:** Rewrite $1 = \frac{1}{2}\left[(1 + x^2) + (1 - x^2)\right]$, split into two integrals, divide each by $x^2$, and complete the square with opposite signs.

Evaluate:

$$
I = \int \frac{1}{x^4 + 5x^2 + 1}\,dx
$$

**Step 1: Split the numerator using algebraic twins.**

$$
I = \frac{1}{2}\int \frac{2}{x^4 + 5x^2 + 1}\,dx = \frac{1}{2}\int \frac{1 + x^2}{x^4 + 5x^2 + 1}\,dx + \frac{1}{2}\int \frac{1 - x^2}{x^4 + 5x^2 + 1}\,dx
$$

**Step 2: Divide numerator and denominator by $x^2$ ($x \neq 0$).**

$$
I = \frac{1}{2}\int \frac{1 + \frac{1}{x^2}}{x^2 + 5 + \frac{1}{x^2}}\,dx - \frac{1}{2}\int \frac{1 - \frac{1}{x^2}}{x^2 + 5 + \frac{1}{x^2}}\,dx
$$

**Step 3: Complete the square for each twin.**

$$
I = \frac{1}{2}\int \frac{1 + \frac{1}{x^2}}{\left(x - \frac{1}{x}\right)^2 + 7}\,dx - \frac{1}{2}\int \frac{1 - \frac{1}{x^2}}{\left(x + \frac{1}{x}\right)^2 + 3}\,dx
$$

Put $t = x - \frac{1}{x}$ in the first integral and $u = x + \frac{1}{x}$ in the second:

$$
I = \frac{1}{2}\int \frac{dt}{t^2 + (\sqrt{7})^2} - \frac{1}{2}\int \frac{du}{u^2 + (\sqrt{3})^2}
$$

$$
I = \frac{1}{2\sqrt{7}}\tan^{-1}\left(\frac{x - \frac{1}{x}}{\sqrt{7}}\right) - \frac{1}{2\sqrt{3}}\tan^{-1}\left(\frac{x + \frac{1}{x}}{\sqrt{3}}\right) + C
$$

### Example 5: Sixth-Power Trigonometric Sum (Multiple Correct Options)

**Idea / Strategy:** Divide numerator and denominator by $\cos^6 x$, substitute $\tan x = p$, cancel $(1 + p^2)$ using $1 + p^6 = (1 + p^2)(p^4 - p^2 + 1)$, and then divide by $p^2$ to substitute $p - \frac{1}{p} = k$.

The integral $\int \frac{dx}{\cos^6 x + \sin^6 x}$ is equal to:
(A) $\ln|\tan x - \cot x| + C$
(B) $\ln|\cot x - \tan x| + C$
(C) $\tan^{-1}(\tan x - \cot x) + C$
(D) $\tan^{-1}(-2\cot 2x) + C$

**Step 1: Divide numerator and denominator by $\cos^6 x$.**

$$
I = \int \frac{\sec^6 x}{1 + \tan^6 x}\,dx = \int \frac{(1 + \tan^2 x)^2 \sec^2 x}{1 + \tan^6 x}\,dx
$$

**Step 2: Substitute $\tan x = p$, so $\sec^2 x\,dx = dp$.**

$$
I = \int \frac{(1 + p^2)^2}{1 + p^6}\,dp
$$

Factor $1 + p^6 = (1 + p^2)(p^4 - p^2 + 1)$ and cancel $(1 + p^2)$:

$$
I = \int \frac{1 + p^2}{p^4 - p^2 + 1}\,dp
$$

**Step 3: Divide by $p^2$ ($p \neq 0$, i.e., $\tan x \neq 0$) and complete the square.**

$$
I = \int \frac{1 + \frac{1}{p^2}}{p^2 + \frac{1}{p^2} - 1}\,dp = \int \frac{1 + \frac{1}{p^2}}{\left(p - \frac{1}{p}\right)^2 + 1}\,dp
$$

**Step 4: Substitute $p - \frac{1}{p} = k$, so $\left(1 + \frac{1}{p^2}\right)dp = dk$.**

$$
I = \int \frac{dk}{k^2 + 1} = \tan^{-1}(k) + C = \tan^{-1}\left(p - \frac{1}{p}\right) + C
$$

Replacing $p = \tan x$ gives:

$$
I = \tan^{-1}(\tan x - \cot x) + C
$$

This matches option **(C)**.

**Step 5: Check trigonometric equivalence for option (D).**

$$
\tan x - \cot x = \frac{\sin x}{\cos x} - \frac{\cos x}{\sin x} = \frac{\sin^2 x - \cos^2 x}{\sin x \cos x} = \frac{-\cos 2x}{\frac{1}{2}\sin 2x} = -2\cot 2x
$$

Therefore:

$$
I = \tan^{-1}(-2\cot 2x) + C
$$

This also matches option **(D)**, so the correct options are **(C, D)**.

---

## 3. Substitution $\sin x = t$ with Linear-over-Quadratic Splitting

When an integrand is a rational function of $\sin x$ and $\cos x$ where every term in the numerator has a single $\cos x$ factor (or can be rewritten using $\sin 2x = 2\sin x\cos x$), substituting $\sin x = t$ ($\cos x\,dx = dt$) turns the integral into $\int \frac{pt + q}{at^2 + bt + c}\,dt$.

**How Linear-over-Quadratic Splitting works:**
Express the linear numerator as a multiple of the derivative of the quadratic denominator plus a constant:

$$
pt + q = \lambda \frac{d}{dt}(at^2 + bt + c) + \mu = \lambda(2at + b) + \mu
$$

Comparing coefficients of $t$ and the constant term uniquely determines $\lambda$ and $\mu$:

$$
\int \frac{pt + q}{at^2 + bt + c}\,dt = \lambda \int \frac{2at + b}{at^2 + bt + c}\,dt + \mu \int \frac{dt}{at^2 + bt + c}
$$

The first integral gives $\lambda \ln|at^2 + bt + c|$, and the second is evaluated by completing the square in the denominator.

### Example 6: Completing the Square for a Quadratic Denominator

**Idea / Strategy:** Factor out the leading coefficient $3$ and complete the square to match $\int \frac{dx}{u^2 + a^2} = \frac{1}{a}\tan^{-1}\left(\frac{u}{a}\right) + C$.

Evaluate:

$$
I = \int \frac{dx}{3x^2 + 6x + 15}
$$

**Step 1: Factor out $3$ and complete the square.**

$$
I = \frac{1}{3}\int \frac{dx}{x^2 + 2x + 5} = \frac{1}{3}\int \frac{dx}{(x + 1)^2 + 2^2}
$$

**Step 2: Apply the standard $\tan^{-1}$ formula.**

$$
I = \frac{1}{3} \cdot \frac{1}{2}\tan^{-1}\left(\frac{x + 1}{2}\right) + C = \frac{1}{6}\tan^{-1}\left(\frac{x + 1}{2}\right) + C
$$

### Example 7: Converting $\sin 2x$ and $\cos^2 x$ to $\sin x = t$

**Idea / Strategy:** Rewrite $\sin 2x = 2\sin x\cos x$ to pull out $\cos x\,dx$, convert $\cos^2 x = 1 - \sin^2 x$ in the denominator, substitute $\sin x = t$, and split the linear numerator over the quadratic denominator.

Evaluate:

$$
I = \int \frac{2\sin 2x - \cos x}{6 - \cos^2 x - 4\sin x}\,dx
$$

**Step 1: Express the numerator and denominator in terms of $\sin x$ and $\cos x\,dx$.**

$$
I = \int \frac{(4\sin x - 1)\cos x}{6 - (1 - \sin^2 x) - 4\sin x}\,dx = \int \frac{(4\sin x - 1)\cos x}{\sin^2 x - 4\sin x + 5}\,dx
$$

**Step 2: Substitute $\sin x = t$, so $\cos x\,dx = dt$.**

$$
I = \int \frac{4t - 1}{t^2 - 4t + 5}\,dt
$$

Notice that $t^2 - 4t + 5 = (t - 2)^2 + 1 \ge 1 > 0$ for all real $t$, so the denominator never vanishes.

**Step 3: Split the numerator using $4t - 1 = \lambda(2t - 4) + \mu$.**

Comparing coefficients of $t$ and constants:

$$
2\lambda = 4 \implies \lambda = 2
$$

$$
-4\lambda + \mu = -1 \implies -8 + \mu = -1 \implies \mu = 7
$$

**Step 4: Integrate both parts and back-substitute $t = \sin x$.**

$$
I = \int \frac{2(2t - 4) + 7}{t^2 - 4t + 5}\,dt = 2\int \frac{2t - 4}{t^2 - 4t + 5}\,dt + 7\int \frac{dt}{(t - 2)^2 + 1^2}
$$

$$
I = 2\ln|t^2 - 4t + 5| + 7\tan^{-1}(t - 2) + C
$$

$$
I = 2\ln|\sin^2 x - 4\sin x + 5| + 7\tan^{-1}(\sin x - 2) + C
$$

---

## 4. Rationalizing $\sqrt{\frac{a - x}{a + x}}$ and Integration by Parts

For radicals of the form $\sqrt{\frac{a - x}{a + x}}$ (with $-a < x \le a$), the standard trigonometric substitution is $x = a\cos 2\theta$. Why? Because:

![Graph of the inverse sine function y = arcsin(x) on its principal domain (-1, 1)](assets/arcsin-curve.webp)
*Figure: Graph of y = arcsin(x) showing the principal branch [-pi/2, pi/2], where sin^-1(sin theta) simplifies directly to theta.*

$$
\frac{a - a\cos 2\theta}{a + a\cos 2\theta} = \frac{1 - \cos 2\theta}{1 + \cos 2\theta} = \frac{2\sin^2\theta}{2\cos^2\theta} = \tan^2\theta
$$

When $\theta \in [0, \pi/2)$, the square root simplifies cleanly to $\tan\theta$, and $dx = -2a\sin 2\theta\,d\theta$ cancels the $\cos\theta$ in the denominator. If an inverse trigonometric function remains, **Integration by Parts (ILATE)** handles the resulting product $\theta \cdot (\text{trig function})$.

### Example 8: Integration by Parts on $\sin^{-1} x$

**Idea / Strategy:** Since $\sin^{-1} x$ has no elementary antiderivative by inspection, take $\sin^{-1} x$ as the first function ($I$) and $1$ as the second function ($II$) in ILATE.

Evaluate:

$$
I = \int \sin^{-1} x\,dx
$$

**Step 1: Apply integration by parts with $u = \sin^{-1} x$ and $v = 1$.**

$$
I = \int \sin^{-1} x \cdot 1\,dx = \sin^{-1} x \int 1\,dx - \int \left(\frac{d}{dx}(\sin^{-1} x) \int 1\,dx\right)dx
$$

$$
I = x\sin^{-1} x - \int \frac{x}{\sqrt{1 - x^2}}\,dx
$$

**Step 2: Evaluate the remaining integral via $1 - x^2 = t$ ($-2x\,dx = dt$).**

$$
I = x\sin^{-1} x + \frac{1}{2}\int t^{-1/2}\,dt = x\sin^{-1} x + \sqrt{1 - x^2} + C
$$

### Example 9: Combining $x = 3\cos 2\theta$ with Integration by Parts

**Idea / Strategy:** Substitute $x = 3\cos 2\theta$ to simplify both $\sqrt{\frac{3 - x}{3 + x}}$ and the argument of $\sin^{-1}$, then integrate $\theta(1 - \cos 2\theta)$ by parts.

The value of $\int \sqrt{\frac{3 - x}{3 + x}}\sin^{-1}\left(\frac{1}{6}\sqrt{3 - x}\right)dx$ is equal to:
(A) $\frac{1}{4}\left\{-3\left(\cos^{-1}\left(\frac{x}{3}\right)\right)^2 + 2\sqrt{9 - x^2}\cos^{-1}\left(\frac{x}{3}\right) + 2x\right\} + C$
(B) $\frac{1}{4}\left\{-3\left(\cos^{-1}\left(\frac{x}{3}\right)\right)^2 + 2\sqrt{9 - x^2}\sin^{-1}\left(\frac{x}{3}\right) + 2x\right\} + C$
(C) $\frac{1}{4}\left\{-3\left(\sin^{-1}\left(\frac{x}{3}\right)\right)^2 + 2\sqrt{9 - x^2}\sin^{-1}\left(\frac{x}{3}\right) + 2x\right\} + C$
(D) none of these

**Step 1: Apply the substitution $x = 3\cos 2\theta$.**

Domain check: For $\sqrt{\frac{3 - x}{3 + x}}$ to be real and defined, $-3 < x \le 3$, so $\theta \in [0, \pi/2)$. Differentiating gives $dx = -6\sin 2\theta\,d\theta$.

$$
I = \int \sqrt{\frac{3 - 3\cos 2\theta}{3 + 3\cos 2\theta}} \sin^{-1}\left(\frac{1}{6}\sqrt{3 - 3\cos 2\theta}\right)(-6\sin 2\theta)\,d\theta
$$

Note on the coaching module's simplification: under $x = 3\cos 2\theta$, we have $\sqrt{3 - 3\cos 2\theta} = \sqrt{6}\sin\theta$, so the intended inner argument simplifying to $\sin\theta$ corresponds to $\frac{1}{\sqrt{6}}\sqrt{3 - x}$ (printed as $\frac{1}{6}\sqrt{3 - x}$ in the source problem). Following the source's simplification $\sin^{-1}(\sin\theta) = \theta$ for $\theta \in [0, \pi/2)$:

$$
I = \int \frac{\sin\theta}{\cos\theta} \cdot \theta \cdot (-6\sin 2\theta)\,d\theta
$$

**Step 2: Expand $\sin 2\theta = 2\sin\theta\cos\theta$ and cancel $\cos\theta$.**

$$
I = \int \frac{\sin\theta}{\cos\theta} \cdot \theta \cdot (-12\sin\theta\cos\theta)\,d\theta = -6\int \theta(2\sin^2\theta)\,d\theta = -6\int \theta(1 - \cos 2\theta)\,d\theta
$$

**Step 3: Integrate by parts.**

$$
I = -6\left\{\frac{\theta^2}{2} - \int \theta\cos 2\theta\,d\theta\right\} + C
$$

For $\int \theta\cos 2\theta\,d\theta$, take $\theta$ as first function and $\cos 2\theta$ as second:

$$
\int \theta\cos 2\theta\,d\theta = \theta\frac{\sin 2\theta}{2} - \int 1 \cdot \frac{\sin 2\theta}{2}\,d\theta = \frac{\theta\sin 2\theta}{2} + \frac{\cos 2\theta}{4}
$$

Substituting this back:

$$
I = -6\left\{\frac{\theta^2}{2} - \frac{\theta\sin 2\theta}{2} - \frac{\cos 2\theta}{4}\right\} + C = -3\theta^2 + 6\left\{\frac{\theta\sin 2\theta}{2} + \frac{\cos 2\theta}{4}\right\} + C
$$

**Step 4: Back-substitute in terms of $x$.**

Since $\cos 2\theta = \frac{x}{3}$, we have $\theta = \frac{1}{2}\cos^{-1}\left(\frac{x}{3}\right)$ and $\sin 2\theta = \sqrt{1 - \frac{x^2}{9}} = \frac{\sqrt{9 - x^2}}{3}$:

$$
I = -3\left(\frac{1}{2}\cos^{-1}\left(\frac{x}{3}\right)\right)^2 + 3\left(\frac{1}{2}\cos^{-1}\left(\frac{x}{3}\right)\right)\left(\frac{\sqrt{9 - x^2}}{3}\right) + \frac{6}{4}\left(\frac{x}{3}\right) + C
$$

$$
I = -\frac{3}{4}\left(\cos^{-1}\left(\frac{x}{3}\right)\right)^2 + \frac{1}{2}\sqrt{9 - x^2}\cos^{-1}\left(\frac{x}{3}\right) + \frac{x}{2} + C
$$

Factoring out $\frac{1}{4}$:

$$
I = \frac{1}{4}\left\{-3\left(\cos^{-1}\left(\frac{x}{3}\right)\right)^2 + 2\sqrt{9 - x^2}\cos^{-1}\left(\frac{x}{3}\right) + 2x\right\} + C
$$

This matches option **(A)**.

---

## 5. Symmetric $\tan x + \frac{1}{\tan x}$ Radical Substitution

When an integrand contains $\tan\left(\frac{\pi}{4} - x\right)$ alongside $\cos^2 x$ and a symmetric polynomial/radical in $\tan x$, use:

![Unit circle showing sine and cosine coordinates at standard angles](assets/unit-circle-angles.webp)
*Figure: Unit circle reference for trigonometric ratios and angle shifts such as tan(pi/4 - x).*

$$
\tan\left(\frac{\pi}{4} - x\right) = \frac{1 - \tan x}{1 + \tan x} = \frac{1 - \tan^2 x}{(1 + \tan x)^2}
$$

Why multiply numerator and denominator by $(1 + \tan x)$? Because:
1. $1 - \tan^2 x$, when divided by $\tan^2 x$, becomes $-\left(1 - \frac{1}{\tan^2 x}\right)$, which pairs with $\sec^2 x\,dx$ to give the exact differential of $\tan x + 1 + \frac{1}{\tan x}$.
2. $(1 + \tan x)^2$, when divided by $\tan x$, becomes $\tan x + 2 + \frac{1}{\tan x} = \left(\tan x + 1 + \frac{1}{\tan x}\right) + 1$.

### Example 10: Dividing by $\cos^2 x$ to Unlock $\tan x$ Substitution

**Idea / Strategy:** Expand $(2\sin x + 3\cos x)^2$, divide numerator and denominator by $\cos^2 x$, and substitute $2\tan x + 3 = t$.

Evaluate:

$$
I = \int \frac{dx}{(2\sin x + 3\cos x)^2}
$$

**Step 1: Expand the denominator and divide by $\cos^2 x$ ($\cos x \neq 0$).**

$$
I = \int \frac{dx}{4\sin^2 x + 12\sin x\cos x + 9\cos^2 x} = \int \frac{\sec^2 x\,dx}{4\tan^2 x + 12\tan x + 9} = \int \frac{\sec^2 x\,dx}{(2\tan x + 3)^2}
$$

**Step 2: Substitute $2\tan x + 3 = t$, so $2\sec^2 x\,dx = dt$.**

$$
I = \frac{1}{2}\int \frac{dt}{t^2} = -\frac{1}{2t} + C = -\frac{1}{2(2\tan x + 3)} + C
$$

### Example 11: Evaluating $\int \frac{\tan\left(\frac{\pi}{4} - x\right)}{\cos^2 x \sqrt{\tan^3 x + \tan^2 x + \tan x}}\,dx$

**Idea / Strategy:** Rewrite $\tan\left(\frac{\pi}{4} - x\right) = \frac{1 - \tan^2 x}{(1 + \tan x)^2}$, factor $\tan x$ out of the radical, divide numerator and denominator by $\tan^2 x$, and substitute $y = \sqrt{\tan x + 1 + \frac{1}{\tan x}}$.

Evaluate:

$$I = \int \frac{\tan\left(\frac{\pi}{4} - x\right)}{\cos^2 x \sqrt{\tan^3 x + \tan^2 x + \tan x}}\,dx$$

**Step 1: Rewrite $\tan\left(\frac{\pi}{4} - x\right)$ and convert $\frac{1}{\cos^2 x} = \sec^2 x$.**

$$I = \int \frac{(1 - \tan^2 x)\sec^2 x}{(1 + \tan x)^2 \sqrt{\tan^3 x + \tan^2 x + \tan x}}\,dx$$

**Step 2: Factor $\tan x$ out of the square root (assuming $\tan x > 0$).**

$$\sqrt{\tan^3 x + \tan^2 x + \tan x} = \tan x \sqrt{\tan x + 1 + \frac{1}{\tan x}}$$

Now divide both numerator and denominator by $\tan^2 x$:

$$I = \int \frac{-\left(1 - \frac{1}{\tan^2 x}\right)\sec^2 x}{\left(\tan x + 2 + \frac{1}{\tan x}\right)\sqrt{\tan x + 1 + \frac{1}{\tan x}}}\,dx$$

**Step 3: Substitute $y = \sqrt{\tan x + 1 + \frac{1}{\tan x}}$.**

Squaring both sides gives:

$$y^2 = \tan x + 1 + \frac{1}{\tan x} \implies \tan x + 2 + \frac{1}{\tan x} = y^2 + 1$$

Differentiating $y^2$ with respect to $x$:

$$2y\,dy = \left(\sec^2 x - \frac{1}{\tan^2 x}\sec^2 x\right)dx = \left(1 - \frac{1}{\tan^2 x}\right)\sec^2 x\,dx$$

**Step 4: Substitute into $I$, cancel $y$, and integrate.**

$$I = \int \frac{-2y\,dy}{(y^2 + 1)y} = -2\int \frac{dy}{1 + y^2} = -2\tan^{-1}(y) + C$$

$$I = -2\tan^{-1}\left(\sqrt{\tan x + 1 + \frac{1}{\tan x}}\right) + C$$

---

## Quick Formula Summary

| Concept | Formula / Transformation | Condition / Domain |
| :--- | :--- | :--- |
| Power extraction ($\cot x$) | $(\sin^m x + \cos^m x)^k = \sin^{mk} x (1 + \cot^m x)^k$ | $\sin x \neq 0$, $1 + \cot^m x \neq 0$ |
| Algebraic Twins | $\frac{2p^2}{p^4 + ap^2 + 1} = \frac{p^2 + 1}{p^4 + ap^2 + 1} + \frac{p^2 - 1}{p^4 + ap^2 + 1}$ | Divide by $p^2$ ($p \neq 0$); use $p \mp \frac{1}{p}$ |
| Linear / Quadratic | $pt + q = \lambda(2at + b) + \mu$ | $at^2 + bt + c \neq 0$ |
| Radical $\sqrt{\frac{a - x}{a + x}}$ | Put $x = a\cos 2\theta \implies \sqrt{\frac{a - x}{a + x}} = \tan\theta$ | $-a < x \le a$, $\theta \in [0, \pi/2)$ |
| Symmetric $\tan x + \frac{1}{\tan x}$ | $\tan\left(\frac{\pi}{4} - x\right) = \frac{1 - \tan^2 x}{(1 + \tan x)^2}$ | $\cos x \neq 0$, $\tan x > 0$, $\tan x \neq -1$ |

---

## Common Mistakes and JEE Traps

| Trap | Wrong Approach | Right Approach |
| :--- | :--- | :--- |
| **Wrong twin sign when completing the square** | Writing $p^2 + \frac{1}{p^2} - 1 = \left(p + \frac{1}{p}\right)^2 + 1$ when the numerator is $1 + \frac{1}{p^2}$ | Match the numerator's derivative: for $1 + \frac{1}{p^2}$, use $\left(p - \frac{1}{p}\right)^2 + 2 - 1 = \left(p - \frac{1}{p}\right)^2 + 1$ |
| **Missing equivalent trig forms in multiple-choice** | Stopping at $\tan^{-1}(\tan x - \cot x) + C$ and missing option (D) | Always check $\tan x - \cot x = -2\cot 2x$ so you catch all equivalent JEE options |
| **Forgetting the chain factor in $x = 3\cos 2\theta$** | Writing $dx = -3\sin 2\theta\,d\theta$ | Differentiate $2\theta$ properly: $dx = -6\sin 2\theta\,d\theta$ |
| **Dropping the $\tan x$ factor from $\sqrt{\tan^3 x + \tan^2 x + \tan x}$** | Dividing $\tan^3 x + \tan^2 x + \tan x$ by $\tan x$ without keeping $\tan x$ outside the root | Factor $\tan^2 x$ inside the root as $\tan x$ outside, then combine with $\frac{1}{\tan^2 x}$ from the numerator |

---

## Quick Check (Try It Yourself)

### Question 1
Evaluate $\int \frac{dx}{\sin^4 x + \cos^4 x}$ using the $\tan x = t$ substitution.

<details>
<summary>Show Answer & Explanation</summary>

Divide numerator and denominator by $\cos^4 x$ and put $\tan x = t$ ($\sec^2 x\,dx = dt$):

$$I = \int \frac{1 + t^2}{1 + t^4}\,dt = \int \frac{1 + \frac{1}{t^2}}{\left(t - \frac{1}{t}\right)^2 + 2}\,dt$$

Let $t - \frac{1}{t} = z$, so $\left(1 + \frac{1}{t^2}\right)dt = dz$:

$$I = \int \frac{dz}{z^2 + (\sqrt{2})^2} = \frac{1}{\sqrt{2}}\tan^{-1}\left(\frac{\tan x - \cot x}{\sqrt{2}}\right) + C$$

</details>

### Question 2
Express $4t - 1$ in the form $\lambda \frac{d}{dt}(t^2 - 4t + 5) + \mu$ and find $\lambda$ and $\mu$.

<details>
<summary>Show Answer & Explanation</summary>

Since $\frac{d}{dt}(t^2 - 4t + 5) = 2t - 4$, we set:

$$4t - 1 = \lambda(2t - 4) + \mu$$

Comparing coefficients of $t$ gives $2\lambda = 4 \implies \lambda = 2$. Comparing constant terms gives $-4(2) + \mu = -1 \implies \mu = 7$.

</details>

### Question 3
If $y = \sqrt{\tan x + 1 + \frac{1}{\tan x}}$, find $2y\,dy$ in terms of $\tan x$ and $\sec^2 x\,dx$.

<details>
<summary>Show Answer & Explanation</summary>

Squaring both sides gives $y^2 = \tan x + 1 + \frac{1}{\tan x}$. Differentiating with respect to $x$:

$$2y\,dy = \left(\sec^2 x - \frac{\sec^2 x}{\tan^2 x}\right)dx = \left(1 - \frac{1}{\tan^2 x}\right)\sec^2 x\,dx$$

</details>

