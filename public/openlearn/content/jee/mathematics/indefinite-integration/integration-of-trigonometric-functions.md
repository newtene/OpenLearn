# Integration of Trigonometric Functions

## Introduction

Trigonometric functions appear everywhere in calculus from oscillatory motion and alternating currents to finding areas under periodic curves and solving differential equations. Unlike algebraic polynomials, products and rational combinations of $\sin x$ and $\cos x$ rarely have obvious antiderivatives at first glance.

The central idea behind integrating trigonometric functions is **strategic transformation**: using trigonometric identities or targeted substitutions ($\cos x = t$, $\sin x = t$, $\tan x = t$, or $\tan \frac{x}{2} = t$) to turn a tangled trigonometric expression into a simple polynomial or rational function in $t$ that you already know how to integrate.

**Prerequisites:** Before starting, make sure you are comfortable with:
- Standard trigonometric integrals: $\int \sin x\,dx = -\cos x + C$, $\int \cos x\,dx = \sin x + C$, $\int \sec^2 x\,dx = \tan x + C$, $\int \tan x\,dx = \ln|\sec x| + C$, $\int \sec x\,dx = \ln|\sec x + \tan x| + C$.
- Standard algebraic integrals: $\int \frac{dx}{a^2 + x^2} = \frac{1}{a}\tan^{-1}\left(\frac{x}{a}\right) + C$ and $\int \frac{dx}{a^2 - x^2} = \frac{1}{2a}\ln\left|\frac{a+x}{a-x}\right| + C$.
- Pythagorean and multiple-angle identities: $\sin^2 x + \cos^2 x = 1$, $1 + \tan^2 x = \sec^2 x$, $\sin 2x = 2\sin x\cos x$, $\cos 2x = 1 - 2\sin^2 x = 2\cos^2 x - 1$.

```mermaid
flowchart TD
    A["Trigonometric Integral"] --> B{"Form of Integrand"}
    B -->|"sin^m(x) cos^n(x)"| C{"m, n in N or m+n negative even?"}
    C -->|"One odd"| D["Substitute for even-powered term"]
    C -->|"Both odd"| E["Substitute either sin x = t or cos x = t"]
    C -->|"Both even"| F["Use multiple-angle cosine identities"]
    C -->|"m + n = negative even integer"| G["Divide by cos^k(x) and put tan x = t"]
    B -->|"1 / (a sin^2 x + b sin x cos x + c cos^2 x)"| H["Divide Nr and Dr by cos^2(x), put tan x = t"]
    B -->|"1 / (a + b sin x + c cos x)"| I["Use half-angle formulas, put tan(x/2) = t"]
    B -->|"(p sin x + q cos x + r) / (a sin x + b cos x + c)"| J["Nr = l(Dr) + m(d/dx Dr) + n"]
```

---

## 1. Integrals of the Form $\int \sin^m x \cos^n x\,dx$

When integrating products of powers of sine and cosine, the exponent parity (odd vs. even) and the sum $m + n$ tell us immediately which substitution or identity will work.

### Case I: When $m, n \in \mathbb{N}$ (Natural Numbers)

1. **If one of $m$ or $n$ is odd:** Substitute $t$ for the term with the **even** power. Why? Because you can peel off one factor from the odd power to pair with $dx$ as $dt$, and convert the remaining even power using $\sin^2 x + \cos^2 x = 1$.
2. **If both $m$ and $n$ are odd:** Substitute **either** $\sin x = t$ or $\cos x = t$ (typically substituting for the higher power keeps the algebra shorter).
3. **If both $m$ and $n$ are even:** Neither $\sin x\,dx$ nor $\cos x\,dx$ can be isolated cleanly. Instead, convert the integrand into cosines of multiple angles using:

![Graph comparing cos(x) and cos^2(x) = 0.5(1 + cos(2x))](assets/cosine-squared-identity-svg.webp)
*Figure: Visualizing the power-reduction identity cos^2(x) = (1 + cos(2x))/2 used when integrating even powers of sine and cosine.*

$$
\sin^2 x = \frac{1 - \cos 2x}{2}, \qquad \cos^2 x = \frac{1 + \cos 2x}{2}
$$

$$
\cos 3\theta = 4\cos^3\theta - 3\cos\theta \implies \cos^3\theta = \frac{\cos 3\theta + 3\cos\theta}{4}
$$

### Case II: When $m + n$ is a Negative Even Integer

If $m + n = -2k$ where $k \in \mathbb{N}$ (for example, $m + n = -2, -4, -6$), divide both numerator and denominator by $\cos^{-(m+n)} x$ (or rewrite the integrand as $\tan^m x \sec^{-(m+n)} x$). Since $-(m+n) = 2k$ is a positive even integer, you can peel off $\sec^2 x\,dx$ and rewrite the remaining $\sec^{2k-2} x = (1 + \tan^2 x)^{k-1}$, making **$\tan x = t$** the ideal substitution.

**Domain Note:** Dividing by $\cos x$ assumes $\cos x \neq 0$, i.e., $x \neq (2r + 1)\frac{\pi}{2}$ for $r \in \mathbb{Z}$.

### Example 1: Both Powers Odd ($\int \sin^3 x \cos^5 x\,dx$)

**Idea / Strategy:** Both exponents ($m = 3$ and $n = 5$) are odd natural numbers, so we can substitute either $\cos x = t$ or $\sin x = t$. Substituting $\cos x = t$ (the higher power) keeps the polynomial expansion shorter.

**Method 1 (Substitute $\cos x = t$):**

Let $\cos x = t$, so $-\sin x\,dx = dt$, or $\sin x\,dx = -dt$. Rewrite $\sin^3 x = \sin^2 x \cdot \sin x = (1 - \cos^2 x)\sin x$:

$$
I = \int \sin^3 x \cos^5 x\,dx = -\int (1 - t^2) t^5\,dt
$$

$$
I = \int (t^7 - t^5)\,dt = \frac{t^8}{8} - \frac{t^6}{6} + C
$$

Substituting back $t = \cos x$:

$$
I = \frac{\cos^8 x}{8} - \frac{\cos^6 x}{6} + C
$$

**Alternate Method (Substitute $\sin x = t$):**

Let $\sin x = t$, so $\cos x\,dx = dt$. Rewrite $\cos^5 x = (\cos^2 x)^2 \cos x = (1 - \sin^2 x)^2 \cos x$:

$$
I = \int t^3 (1 - t^2)^2\,dt = \int (t^3 - 2t^5 + t^7)\,dt
$$

$$
I = \frac{t^4}{4} - \frac{2t^6}{6} + \frac{t^8}{8} + C = \frac{\sin^4 x}{4} - \frac{\sin^6 x}{3} + \frac{\sin^8 x}{8} + C
$$

*(Both answers are valid and differ only by a constant!)*

---

### Example 2: Both Powers Even ($\int \sin^2 x \cos^4 x\,dx$)

**Idea / Strategy:** Both $m = 2$ and $n = 4$ are even natural numbers. Substitution will not work directly, so we reduce the powers using $\sin^2 x = \frac{1 - \cos 2x}{2}$ and $\cos^2 x = \frac{1 + \cos 2x}{2}$.

$$
I = \int \sin^2 x \cos^4 x\,dx = \int \left(\frac{1 - \cos 2x}{2}\right) \left(\frac{1 + \cos 2x}{2}\right)^2 dx
$$

Expand the square:

$$
I = \frac{1}{8} \int (1 - \cos 2x)(\cos^2 2x + 2\cos 2x + 1)\,dx
$$

$$
I = \frac{1}{8} \int \left(\cos^2 2x + 2\cos 2x + 1 - \cos^3 2x - 2\cos^2 2x - \cos 2x\right) dx
$$

Combine like terms:

$$
I = \frac{1}{8} \int \left(-\cos^3 2x - \cos^2 2x + \cos 2x + 1\right) dx
$$

Now apply the multiple-angle reductions $\cos^3 2x = \frac{\cos 6x + 3\cos 2x}{4}$ and $\cos^2 2x = \frac{1 + \cos 4x}{2}$:

$$
I = -\frac{1}{8} \int \left(\frac{\cos 6x + 3\cos 2x}{4} + \frac{1 + \cos 4x}{2} - \cos 2x - 1\right) dx
$$

Integrate term by term:

$$
I = -\frac{1}{32}\left[\frac{\sin 6x}{6} + \frac{3\sin 2x}{2}\right] - \frac{1}{16}x - \frac{\sin 4x}{64} + \frac{\sin 2x}{16} + \frac{x}{8} + C
$$

Combine the $\sin 2x$ and $x$ terms ($-\frac{3}{64} + \frac{4}{64} = \frac{1}{64}$, and $-\frac{1}{16} + \frac{2}{16} = \frac{1}{16}$):

$$
I = -\frac{\sin 6x}{192} - \frac{\sin 4x}{64} + \frac{\sin 2x}{64} + \frac{x}{16} + C
$$

---

### Example 3: Negative Even Sum of Exponents ($\int \frac{\sqrt{\sin x}}{\cos^{9/2} x}\,dx$)

**Idea / Strategy:** Rewrite the integrand in the form $\sin^m x \cos^n x$: here $m = \frac{1}{2}$ and $n = -\frac{9}{2}$. Since $m + n = \frac{1}{2} - \frac{9}{2} = -4$ is a **negative even integer**, we divide numerator and denominator by $\cos^4 x$ and substitute $\tan x = t$.

**Domain Check:** $\sqrt{\sin x}$ requires $\sin x \ge 0$, and $\cos^{9/2} x$ in the denominator requires $\cos x > 0$, so $x$ lies in the first quadrant intervals $(2k\pi, 2k\pi + \frac{\pi}{2})$ for $k \in \mathbb{Z}$.

$$
I = \int \frac{\sin^{1/2} x}{\cos^{9/2} x}\,dx = \int \frac{\sin^{1/2} x}{\cos^{1/2} x} \cdot \frac{1}{\cos^4 x}\,dx = \int \sqrt{\tan x}\sec^4 x\,dx
$$

Split $\sec^4 x = (1 + \tan^2 x)\sec^2 x$:

$$
I = \int \sqrt{\tan x}(1 + \tan^2 x)\sec^2 x\,dx
$$

Put $\tan x = t \implies \sec^2 x\,dx = dt$:

$$
I = \int \sqrt{t}(1 + t^2)\,dt = \int \left(t^{1/2} + t^{5/2}\right) dt
$$

$$
I = \frac{2}{3}t^{3/2} + \frac{2}{7}t^{7/2} + C = \frac{2}{3}\tan^{3/2} x + \frac{2}{7}\tan^{7/2} x + C
$$

---

## 2. Integrals of the Form $\int \frac{dx}{a + b\sin^2 x}$, $\int \frac{dx}{a + b\cos^2 x}$, and $\int \frac{dx}{a\sin^2 x + b\sin x\cos x + c\cos^2 x}$

Notice that every term in the denominator is either a constant (which equals $a(\sin^2 x + \cos^2 x)$) or a degree-2 homogeneous expression in $\sin x$ and $\cos x$.

**Proof / Derivation of the Method:**
Divide both the numerator and denominator by $\cos^2 x$ (for $\cos x \neq 0$):
- The numerator $dx$ becomes $\sec^2 x\,dx$.
- In the denominator, $\frac{\sin^2 x}{\cos^2 x} = \tan^2 x$, $\frac{\sin x\cos x}{\cos^2 x} = \tan x$, $\frac{\cos^2 x}{\cos^2 x} = 1$, and any constant $a$ becomes $a\sec^2 x = a(1 + \tan^2 x)$.

Substituting $\tan x = t$ gives $\sec^2 x\,dx = dt$, reducing the integral to a standard rational form:

$$
\int \frac{dt}{At^2 + Bt + C}
$$

which is solved by completing the square!

### Example 4: Constant Plus $\sin^2 x$ ($\int \frac{dx}{2 + \sin^2 x}$)

**Idea / Strategy:** Divide numerator and denominator by $\cos^2 x$, replace $\sec^2 x$ in the denominator with $1 + \tan^2 x$, and substitute $\tan x = t$.

$$
I = \int \frac{dx}{2 + \sin^2 x} = \int \frac{\sec^2 x\,dx}{2\sec^2 x + \tan^2 x} = \int \frac{\sec^2 x\,dx}{2(1 + \tan^2 x) + \tan^2 x} = \int \frac{\sec^2 x\,dx}{2 + 3\tan^2 x}
$$

Let $\sqrt{3}\tan x = t$, so $\sqrt{3}\sec^2 x\,dx = dt$, i.e., $\sec^2 x\,dx = \frac{dt}{\sqrt{3}}$:

$$
I = \frac{1}{\sqrt{3}} \int \frac{dt}{2 + t^2} = \frac{1}{\sqrt{3}} \int \frac{dt}{(\sqrt{2})^2 + t^2}
$$

Using $\int \frac{dt}{a^2 + t^2} = \frac{1}{a}\tan^{-1}\left(\frac{t}{a}\right) + C$:

$$
I = \frac{1}{\sqrt{3}} \cdot \frac{1}{\sqrt{2}} \tan^{-1}\left(\frac{t}{\sqrt{2}}\right) + C = \frac{1}{\sqrt{6}} \tan^{-1}\left(\frac{\sqrt{3}\tan x}{\sqrt{2}}\right) + C
$$

---

### Example 5: Squared Linear Combination ($\int \frac{dx}{(2\sin x + 3\cos x)^2}$)

**Idea / Strategy:** Expanding $(2\sin x + 3\cos x)^2$ gives $4\sin^2 x + 12\sin x\cos x + 9\cos^2 x$, which is homogeneous of degree 2 in $\sin x$ and $\cos x$. Divide numerator and denominator by $\cos^2 x$ and put $\tan x = t$.

$$
I = \int \frac{dx}{4\sin^2 x + 12\sin x\cos x + 9\cos^2 x} = \int \frac{\sec^2 x\,dx}{4\tan^2 x + 12\tan x + 9} = \int \frac{\sec^2 x\,dx}{(2\tan x + 3)^2}
$$

Let $2\tan x + 3 = t$, so $2\sec^2 x\,dx = dt$:

$$
I = \frac{1}{2} \int \frac{dt}{t^2} = -\frac{1}{2t} + C = -\frac{1}{2(2\tan x + 3)} + C
$$

*(Note: This result holds wherever $2\sin x + 3\cos x \neq 0$ and $\cos x \neq 0$.)*

---

## 3. Integrals of the Form $\int \frac{dx}{a + b\sin x}$, $\int \frac{dx}{a + b\cos x}$, and $\int \frac{dx}{a + b\sin x + c\cos x}$

Here the denominator is **linear** (degree 1) in $\sin x$ and $\cos x$, so dividing by $\cos^2 x$ will not work. Instead, we convert $\sin x$ and $\cos x$ into tangents of the half-angle $\frac{x}{2}$.

![Geometric interpretation of the tangent half-angle substitution t = tan(phi/2) on the unit circle](assets/weierstrass-substitution-svg.webp)
*Figure: Geometric meaning of the half-angle substitution t = tan(x/2) on the unit circle, which converts sin x and cos x into rational functions of t.*

**Proof / Derivation of the Half-Angle Substitution:**
Recall the double-angle identities applied to $\theta = \frac{x}{2}$:

$$
\sin x = \frac{2\tan(x/2)}{1 + \tan^2(x/2)}, \qquad \cos x = \frac{1 - \tan^2(x/2)}{1 + \tan^2(x/2)}
$$

Let $\tan\frac{x}{2} = t$. Then $x = 2\tan^{-1} t$, and differentiating both sides gives:

$$
dx = \frac{2\,dt}{1 + t^2}
$$

Substituting $\sin x = \frac{2t}{1+t^2}$, $\cos x = \frac{1-t^2}{1+t^2}$, and $dx = \frac{2\,dt}{1+t^2}$ clears the $1 + t^2$ factors and turns the integral into a quadratic rational integral $\int \frac{2\,dt}{At^2 + Bt + C}$.

**Domain Note:** $\tan(x/2)$ is undefined when $x = (2k+1)\pi$ for $k \in \mathbb{Z}$.

### Example 6: Double-Angle Variation ($\int \frac{dx}{3 + 4\sin 2x}$)

**Idea / Strategy:** Because the argument is $2x$ instead of $x$, the "half-angle" of $2x$ is simply $x$! Express $\sin 2x = \frac{2\tan x}{1 + \tan^2 x}$ and substitute $\tan x = t$.

$$
I = \int \frac{dx}{3 + 4\left(\frac{2\tan x}{1 + \tan^2 x}\right)} = \int \frac{(1 + \tan^2 x)\,dx}{3 + 3\tan^2 x + 8\tan x} = \int \frac{\sec^2 x\,dx}{3\tan^2 x + 8\tan x + 3}
$$

Let $\tan x = t \implies \sec^2 x\,dx = dt$:

$$
I = \int \frac{dt}{3t^2 + 8t + 3} = \frac{1}{3} \int \frac{dt}{t^2 + \frac{8}{3}t + 1}
$$

Complete the square in the denominator: $t^2 + \frac{8}{3}t + 1 = \left(t + \frac{4}{3}\right)^2 - \frac{16}{9} + 1 = \left(t + \frac{4}{3}\right)^2 - \left(\frac{\sqrt{7}}{3}\right)^2$.

$$
I = \frac{1}{3} \int \frac{dt}{\left(t + \frac{4}{3}\right)^2 - \left(\frac{\sqrt{7}}{3}\right)^2}
$$

Using $\int \frac{dt}{u^2 - a^2} = \frac{1}{2a}\ln\left|\frac{u - a}{u + a}\right| + C$:

$$
I = \frac{1}{3} \cdot \frac{1}{2\left(\frac{\sqrt{7}}{3}\right)} \ln\left|\frac{t + \frac{4}{3} - \frac{\sqrt{7}}{3}}{t + \frac{4}{3} + \frac{\sqrt{7}}{3}}\right| + C = \frac{1}{2\sqrt{7}} \ln\left|\frac{\tan x + \frac{4}{3} - \frac{\sqrt{7}}{3}}{\tan x + \frac{4}{3} + \frac{\sqrt{7}}{3}}\right| + C
$$

---

### Example 7: Standard Half-Angle Substitution ($\int \frac{dx}{3\sin x + 4\cos x}$)

**Idea / Strategy:** The denominator is linear in $\sin x$ and $\cos x$. Convert both to $\tan(x/2)$ and substitute $\tan\frac{x}{2} = t$.

$$
I = \int \frac{dx}{3\left(\frac{2\tan(x/2)}{1 + \tan^2(x/2)}\right) + 4\left(\frac{1 - \tan^2(x/2)}{1 + \tan^2(x/2)}\right)} = \int \frac{\sec^2(x/2)\,dx}{4 + 6\tan(x/2) - 4\tan^2(x/2)}
$$

Let $\tan\frac{x}{2} = t$, so $\frac{1}{2}\sec^2\left(\frac{x}{2}\right) dx = dt$, i.e., $\sec^2\left(\frac{x}{2}\right) dx = 2\,dt$:

$$
I = \int \frac{2\,dt}{4 + 6t - 4t^2} = \frac{1}{2} \int \frac{dt}{1 - \left(t^2 - \frac{3}{2}t\right)}
$$

Complete the square: $1 - \left(t^2 - \frac{3}{2}t\right) = 1 + \frac{9}{16} - \left(t - \frac{3}{4}\right)^2 = \left(\frac{5}{4}\right)^2 - \left(t - \frac{3}{4}\right)^2$.

$$
I = \frac{1}{2} \int \frac{dt}{\left(\frac{5}{4}\right)^2 - \left(t - \frac{3}{4}\right)^2}
$$

Using $\int \frac{dt}{a^2 - u^2} = \frac{1}{2a}\ln\left|\frac{a + u}{a - u}\right| + C$:

$$
I = \frac{1}{2} \cdot \frac{1}{2\left(\frac{5}{4}\right)} \ln\left|\frac{\frac{5}{4} + \left(t - \frac{3}{4}\right)}{\frac{5}{4} - \left(t - \frac{3}{4}\right)}\right| + C = \frac{1}{5} \ln\left|\frac{t + \frac{1}{2}}{2 - t}\right| + C
$$

Multiply numerator and denominator inside the logarithm by $2$ and substitute $t = \tan\frac{x}{2}$:

$$
I = \frac{1}{5} \ln\left|\frac{1 + 2\tan(x/2)}{4 - 2\tan(x/2)}\right| + C
$$

---

## 4. Integrals of the Form $\int \frac{p\sin x + q\cos x + r}{a\sin x + b\cos x + c}\,dx$

When a linear combination of $\sin x$, $\cos x$, and a constant appears in **both** the numerator and the denominator, the $\tan(x/2)$ substitution directly would create a complicated degree-2 over degree-2 rational function. Instead, we decompose the numerator into three clean pieces:

$$
\text{Numerator} = l(\text{Denominator}) + m\frac{d}{dx}(\text{Denominator}) + n
$$

**Why this works:**
- The $l(\text{Denominator})$ piece cancels the denominator, leaving $\int l\,dx = lx$.
- The $m\frac{d}{dx}(\text{Denominator})$ piece is of the form $\int \frac{f'(x)}{f(x)}\,dx$, which integrates immediately to $m\ln|\text{Denominator}|$.
- The constant $n$ piece leaves $n \int \frac{dx}{a\sin x + b\cos x + c}$, which we already know how to solve using $\tan\frac{x}{2} = t$!

### Example 8: Linear Ratio of $\sin\theta$ and $\cos\theta$ ($\int \frac{2 + 3\cos\theta}{\sin\theta + 2\cos\theta + 3}\,d\theta$)

**Idea / Strategy:** Express the numerator $N_r = 2 + 3\cos\theta$ as $l(D_r) + m\frac{d}{d\theta}(D_r) + n$, solve the linear system for $l, m, n$, and evaluate the third integral via $\tan\frac{\theta}{2} = t$.

Write:

$$
2 + 3\cos\theta = l(\sin\theta + 2\cos\theta + 3) + m(\cos\theta - 2\sin\theta) + n
$$

Comparing coefficients of $\sin\theta$, $\cos\theta$, and constant terms on both sides:
1. Coefficient of $\sin\theta$: $l - 2m = 0 \implies l = 2m$
2. Coefficient of $\cos\theta$: $2l + m = 3 \implies 4m + m = 3 \implies m = \frac{3}{5}$, so $l = \frac{6}{5}$
3. Constant term: $3l + n = 2 \implies 3\left(\frac{6}{5}\right) + n = 2 \implies n = 2 - \frac{18}{5} = -\frac{8}{5}$

Thus, the integral splits into three parts:

$$
I = \int \frac{6}{5}\,d\theta + \frac{3}{5} \int \frac{\cos\theta - 2\sin\theta}{\sin\theta + 2\cos\theta + 3}\,d\theta - \frac{8}{5} \int \frac{d\theta}{\sin\theta + 2\cos\theta + 3}
$$

$$
I = \frac{6}{5}\theta + \frac{3}{5}\ln|\sin\theta + 2\cos\theta + 3| - \frac{8}{5} I_3
$$

where $I_3 = \int \frac{d\theta}{\sin\theta + 2\cos\theta + 3}$.

To evaluate $I_3$, put $\tan\frac{\theta}{2} = t$, so $\sec^2\left(\frac{\theta}{2}\right) d\theta = 2\,dt$, $\sin\theta = \frac{2t}{1+t^2}$, and $\cos\theta = \frac{1-t^2}{1+t^2}$:

$$
I_3 = \int \frac{2\,dt}{2t + 2(1 - t^2) + 3(1 + t^2)} = 2\int \frac{dt}{t^2 + 2t + 5} = 2\int \frac{dt}{(t + 1)^2 + 2^2}
$$

$$
I_3 = 2 \cdot \frac{1}{2}\tan^{-1}\left(\frac{t + 1}{2}\right) = \tan^{-1}\left(\frac{\tan(\theta/2) + 1}{2}\right)
$$

Substituting $I_3$ back into $I$:

$$
I = \frac{6}{5}\theta + \frac{3}{5}\ln|\sin\theta + 2\cos\theta + 3| - \frac{8}{5}\tan^{-1}\left(\frac{\tan(\theta/2) + 1}{2}\right) + C
$$

---

## Quick Formula Summary

| Concept | Formula / Substitution | Condition / Domain |
| :--- | :--- | :--- |
| $\int \sin^m x \cos^n x\,dx$ (one odd) | Substitute $t$ for the even-powered term | $m, n \in \mathbb{N}$, at least one odd |
| $\int \sin^m x \cos^n x\,dx$ (both odd) | Substitute $\sin x = t$ or $\cos x = t$ | $m, n \in \mathbb{N}$, both odd |
| $\int \sin^m x \cos^n x\,dx$ (both even) | $\sin^2 x = \frac{1-\cos 2x}{2}$, $\cos^2 x = \frac{1+\cos 2x}{2}$ | $m, n \in \mathbb{N}$, both even |
| $\int \sin^m x \cos^n x\,dx$ ($m+n$ neg. even) | Divide by $\cos^{-(m+n)} x$, put $\tan x = t$ | $m+n = -2k$ ($k \in \mathbb{N}$), $\cos x \neq 0$ |
| $\int \frac{dx}{a\sin^2 x + b\sin x\cos x + c\cos^2 x}$ | Divide $N_r, D_r$ by $\cos^2 x$, put $\tan x = t$ | $\cos x \neq 0$, $D_r \neq 0$ |
| $\int \frac{dx}{a + b\sin x + c\cos x}$ | Put $\tan\frac{x}{2} = t$; $\sin x = \frac{2t}{1+t^2}$, $\cos x = \frac{1-t^2}{1+t^2}$, $dx = \frac{2\,dt}{1+t^2}$ | $x \neq (2k+1)\pi$, $D_r \neq 0$ |
| $\int \frac{p\sin x + q\cos x + r}{a\sin x + b\cos x + c}\,dx$ | $N_r = l(D_r) + m\frac{d}{dx}(D_r) + n$ | $D_r \neq 0$ |

---

## Common Mistakes and JEE Traps

1. **Wrong:** Using $\tan\frac{x}{2} = t$ for $\int \frac{dx}{2 + \sin^2 x}$ or $\int \frac{dx}{(2\sin x + 3\cos x)^2}$.
   **Right:** Check the degree of the denominator first! Because the denominator is degree 2 in $\sin x$ and $\cos x$, dividing by $\cos^2 x$ and setting $\tan x = t$ gives a simple quadratic in $t$, whereas $\tan(x/2) = t$ produces a messy degree-4 denominator.
2. **Wrong:** Substituting $\sin x = t$ when *both* $m$ and $n$ are even (e.g., $\int \sin^2 x \cos^4 x\,dx$).
   **Right:** Setting $\sin x = t$ leaves $\cos^3 x\,dt = (1-t^2)^{3/2}\,dt$, introducing an awkward square root. Always use multiple-angle cosine identities when both $m$ and $n$ are even.
3. **Wrong:** Forgetting to replace $a$ with $a(1 + \tan^2 x)$ when dividing $\frac{dx}{a + b\sin^2 x}$ by $\cos^2 x$.
   **Right:** $\frac{a}{\cos^2 x} = a\sec^2 x = a(1 + \tan^2 x)$. Leaving $a$ as just $a$ instead of $a(1+t^2)$ is a classic exam slip-up.
4. **Wrong:** Forgetting the factor of $2$ in $dx = \frac{2\,dt}{1+t^2}$ when substituting $\tan\frac{x}{2} = t$.
   **Right:** Since $\frac{d}{dx}\left(\tan\frac{x}{2}\right) = \frac{1}{2}\sec^2\left(\frac{x}{2}\right)$, we always get $\sec^2\left(\frac{x}{2}\right) dx = 2\,dt$.

---

## Quick Check (Try It Yourself)

### Question 1
Evaluate $\int \frac{dx}{1 + 3\cos^2 x}$.

<details>
<summary>Show Answer & Explanation</summary>

Divide numerator and denominator by $\cos^2 x$:

$$
I = \int \frac{\sec^2 x\,dx}{\sec^2 x + 3} = \int \frac{\sec^2 x\,dx}{(1 + \tan^2 x) + 3} = \int \frac{\sec^2 x\,dx}{4 + \tan^2 x}
$$

Let $\tan x = t \implies \sec^2 x\,dx = dt$:

$$
I = \int \frac{dt}{2^2 + t^2} = \frac{1}{2}\tan^{-1}\left(\frac{t}{2}\right) + C = \frac{1}{2}\tan^{-1}\left(\frac{\tan x}{2}\right) + C
$$

</details>

### Question 2
Evaluate $\int \frac{dx}{1 + \sin x + \cos x}$.

<details>
<summary>Show Answer & Explanation</summary>

Put $\tan\frac{x}{2} = t$, so $\sin x = \frac{2t}{1+t^2}$, $\cos x = \frac{1-t^2}{1+t^2}$, and $dx = \frac{2\,dt}{1+t^2}$:

$$
I = \int \frac{2\,dt}{(1 + t^2) + 2t + (1 - t^2)} = \int \frac{2\,dt}{2 + 2t} = \int \frac{dt}{1 + t}
$$

$$
I = \ln|1 + t| + C = \ln\left|1 + \tan\frac{x}{2}\right| + C
$$

</details>

### Question 3
Evaluate $\int \frac{\cos^3 x}{\sin^5 x}\,dx$.

<details>
<summary>Show Answer & Explanation</summary>

Here $m = -5$ and $n = 3$, so $m + n = -2$ (a negative even integer). Divide numerator and denominator by $\cos^2 x$ (or rewrite directly in terms of $\cot x$ and $\csc x$; using the $\tan x = t$ rule, divide by $\cos^{-(-2)} x = \cos^2 x$):

Alternatively, notice $n = 3$ is odd, or use $m + n = -2$ with $\tan x = t$:

$$I = \int \frac{\cos^3 x}{\sin^5 x}\,dx = \int \cot^3 x \csc^2 x\,dx$$

Wait even faster! With $\cot x = u \implies -\csc^2 x\,dx = du$:

$$I = -\int u^3\,du = -\frac{u^4}{4} + C = -\frac{\cot^4 x}{4} + C$$

*(Using $\tan x = t$ also works: $\int \frac{\sec^2 x\,dx}{\tan^5 x} = \int t^{-5}\,dt = -\frac{1}{4t^4} + C = -\frac{1}{4}\cot^4 x + C$.)*

</details>

