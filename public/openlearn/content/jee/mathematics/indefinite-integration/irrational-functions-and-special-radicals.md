# Irrational Functions and Special Radical Integrals

## Introduction

When you first meet an integral containing a square root like $\int \frac{dx}{(x-1)\sqrt{x^2+x+1}}$ or $\int \sqrt{x^2+2x+5}\,dx$ standard power rules and basic substitutions seem to hit a wall. The square root acts like a locked box: you cannot easily split the numerator or apply partial fractions while the variable is trapped inside a radical.

The core idea of this lesson is **algebraic and trigonometric unlocking**. By choosing the right substitution setting a linear radical equal to $t^2$, inverting a linear or variable factor via $1/t$, or replacing $x$ with a trigonometric function you convert an unfamiliar irrational integral into a clean rational function or a standard trigonometric integral that you already know how to solve.

**Prerequisites:**
- Standard integrals of rational and trigonometric functions (especially $\int \frac{du}{u^2 + a^2}$ and $\int \frac{du}{\sqrt{u^2 \pm a^2}}$)
- Completing the square for quadratic expressions $ax^2 + bx + c$
- Integration by parts ($\int u\,v\,dx = u\int v\,dx - \int \left(\frac{du}{dx}\int v\,dx\right)dx$)

```mermaid
flowchart TD
    A["Irrational / Radical Integral"] --> B{"What is inside the radical?"}
    B -->|"Linear: sqrt(px + q)"| C["Put px + q = t^2"]
    B -->|"Quadratic with linear factor outside: (ax+b)sqrt(px^2+qx+r)"| D["Put ax + b = 1/t"]
    B -->|"Pure quadratics: (ax^2+b)sqrt(px^2+q)"| E["Put x = 1/t"]
    B -->|"Standalone sqrt(x^2 +/- a^2) or sqrt(a^2 - x^2)"| F["Integration by Parts (take 1 as 2nd function) or Trig Substitution"]
    B -->|"Power factor: x^n(1 + x^n)^(1/n)"| G["Factor x^n out and put 1 + 1/x^n = t^n"]
```

---

## Integration of Irrational Functions (Algebraic Substitutions)

### Type 1: Linear Radical in the Denominator

Consider integrals of the forms:

$$
\int \frac{dx}{(ax+b)\sqrt{px+q}} \quad \text{and} \quad \int \frac{dx}{(ax^2+bx+c)\sqrt{px+q}}
$$

**Intuition:** The only obstacle to partial fractions is $\sqrt{px+q}$. Setting $px+q = t^2$ eliminates the square root completely (since $\sqrt{px+q} = t$ for $t > 0$) and expresses $x$ and $dx$ as simple polynomials in $t$:

$$
px + q = t^2 \implies x = \frac{t^2 - q}{p}, \quad dx = \frac{2t}{p}\,dt
$$

This turns the entire integrand into a rational function of $t$.

### Example 1: Evaluating $\int \frac{x+2}{(x^2+3x+3)\sqrt{x+1}}\,dx$ (JEE Level)

**Idea / Strategy:** The radical contains a linear expression $x+1$, while the factor outside is quadratic. Substitute $x+1 = t^2$ to rationalize the integrand, then look for a symmetric $t^2 + \frac{1}{t^2}$ structure.

**Step 1: Substitute $x+1 = t^2$ (with $x > -1$, $t = \sqrt{x+1} > 0$).**

Differentiating both sides gives:

$$
dx = 2t\,dt \quad \text{and} \quad x = t^2 - 1
$$

**Step 2: Rewrite the numerator and denominator in terms of $t$.**

- Numerator: $x + 2 = (t^2 - 1) + 2 = t^2 + 1$
- Quadratic factor:

$$
x^2 + 3x + 3 = (t^2 - 1)^2 + 3(t^2 - 1) + 3 = (t^4 - 2t^2 + 1) + 3t^2 - 3 + 3 = t^4 + t^2 + 1
$$

Substituting everything into the integral $I$:

$$
I = \int \frac{t^2 + 1}{(t^4 + t^2 + 1)t} \cdot 2t\,dt = 2\int \frac{t^2 + 1}{t^4 + t^2 + 1}\,dt
$$

**Step 3: Divide numerator and denominator by $t^2$ (since $t \neq 0$ for $x > -1$).**

$$
I = 2\int \frac{1 + \frac{1}{t^2}}{t^2 + 1 + \frac{1}{t^2}}\,dt
$$

Notice that $\left(t - \frac{1}{t}\right)^2 = t^2 - 2 + \frac{1}{t^2}$, so $t^2 + 1 + \frac{1}{t^2} = \left(t - \frac{1}{t}\right)^2 + 3$:

$$
I = 2\int \frac{1 + \frac{1}{t^2}}{\left(t - \frac{1}{t}\right)^2 + (\sqrt{3})^2}\,dt
$$

**Step 4: Substitute $u = t - \frac{1}{t}$.**

Then $du = \left(1 + \frac{1}{t^2}\right)dt$, and the integral becomes standard:

$$
I = 2\int \frac{du}{u^2 + (\sqrt{3})^2} = \frac{2}{\sqrt{3}}\tan^{-1}\left(\frac{u}{\sqrt{3}}\right) + C
$$

**Step 5: Back-substitute $u = t - \frac{1}{t} = \frac{t^2 - 1}{t}$ and $t = \sqrt{x+1}$.**

$$
I = \frac{2}{\sqrt{3}}\tan^{-1}\left(\frac{t^2 - 1}{\sqrt{3}t}\right) + C = \frac{2}{\sqrt{3}}\tan^{-1}\left(\frac{x}{\sqrt{3(x+1)}}\right) + C
$$

**Domain check:** The integrand is defined for $x > -1$ (so $\sqrt{x+1} > 0$ and $x^2+3x+3 = (x+\frac{3}{2})^2 + \frac{3}{4} > 0$ everywhere).

---

### Type 2: Linear Factor Outside a Quadratic Radical

Consider an integral of the form:

$$
\int \frac{dx}{(ax+b)\sqrt{px^2+qx+r}}
$$

**Intuition:** Here the quadratic is trapped inside the square root, so setting $px^2+qx+r = t^2$ would make $dx$ messy. Instead, invert the linear factor outside by putting $ax+b = \frac{1}{t}$. Because $dx = -\frac{1}{a t^2}\,dt$, the $\frac{1}{t^2}$ factor cancels neatly with a $t$ from $\frac{1}{ax+b}$ and another $t$ pulled out of $\sqrt{px^2+qx+r}$.

### Example 2: Evaluating $\int \frac{dx}{(x-1)\sqrt{x^2+x+1}}$ (Medium)

**Idea / Strategy:** A linear factor $(x-1)$ sits outside the quadratic radical $\sqrt{x^2+x+1}$. Use the reciprocal substitution $x - 1 = \frac{1}{t}$.

**Step 1: Substitute $x - 1 = \frac{1}{t}$.**

Then $x = 1 + \frac{1}{t}$ and $dx = -\frac{1}{t^2}\,dt$.

**Step 2: Simplify the expression inside the radical.**

$$
x^2 + x + 1 = \left(\frac{1}{t} + 1\right)^2 + \left(\frac{1}{t} + 1\right) + 1 = \frac{1}{t^2} + \frac{2}{t} + 1 + \frac{1}{t} + 2 = \frac{3t^2 + 3t + 1}{t^2}
$$

Assuming $x > 1$ so that $t > 0$ and $\sqrt{t^2} = t$:

$$
I = \int \frac{-\frac{1}{t^2}\,dt}{\frac{1}{t} \cdot \frac{\sqrt{3t^2 + 3t + 1}}{t}} = -\int \frac{dt}{\sqrt{3t^2 + 3t + 1}}
$$

*(Note: If $x < 1$, then $t < 0$ and $\sqrt{t^2} = -t$, which flips the overall sign to $+$.)*

**Step 3: Factor out $3$ and complete the square.**

$$
3t^2 + 3t + 1 = 3\left(t^2 + t + \frac{1}{3}\right) = 3\left[\left(t + \frac{1}{2}\right)^2 + \frac{1}{3} - \frac{1}{4}\right] = 3\left[\left(t + \frac{1}{2}\right)^2 + \frac{1}{12}\right]
$$

So:

$$
I = -\frac{1}{\sqrt{3}}\int \frac{dt}{\sqrt{\left(t + \frac{1}{2}\right)^2 + \frac{1}{12}}}
$$

**Step 4: Apply $\int \frac{du}{\sqrt{u^2 + k^2}} = \ln\left|u + \sqrt{u^2 + k^2}\right| + C$ and back-substitute $t = \frac{1}{x-1}$.**

$$
I = -\frac{1}{\sqrt{3}}\ln\left|\left(t + \frac{1}{2}\right) + \sqrt{\left(t + \frac{1}{2}\right)^2 + \frac{1}{12}}\right| + C
$$

$$
I = -\frac{1}{\sqrt{3}}\ln\left|\left(\frac{1}{x-1} + \frac{1}{2}\right) + \sqrt{\left(\frac{1}{x-1} + \frac{1}{2}\right)^2 + \frac{1}{12}}\right| + C
$$

---

### Type 3: Pure Quadratic Factor Outside a Pure Quadratic Radical

Consider an integral of the form:

$$
\int \frac{dx}{(ax^2+b)\sqrt{px^2+q}}
$$

**Intuition:** Both the factor outside and the expression inside the radical contain only $x^2$ and constants (no linear $x$ term). Putting $x = \frac{1}{t}$ creates a $t\,dt$ in the numerator, which lets you substitute $t^2 = u$ and reduce the integral to Type 1 (linear radical).

### Example 3: Evaluating $\int \frac{dx}{(1+x^2)\sqrt{1-x^2}}$ (JEE Level)

**Idea / Strategy:** Both $(1+x^2)$ and $(1-x^2)$ are pure quadratics. Put $x = \frac{1}{t}$, then $t^2 = u$, and finally rationalize the resulting linear radical.

**Step 1: Substitute $x = \frac{1}{t}$ (for $x \in (0, 1)$, so $t > 1$).**

Then $dx = -\frac{1}{t^2}\,dt$, and:

$$
I = \int \frac{-\frac{1}{t^2}\,dt}{\left(1 + \frac{1}{t^2}\right)\sqrt{1 - \frac{1}{t^2}}} = -\int \frac{t\,dt}{(t^2 + 1)\sqrt{t^2 - 1}}
$$

**Step 2: Substitute $t^2 = u \implies 2t\,dt = du$.**

$$
I = -\frac{1}{2}\int \frac{du}{(u + 1)\sqrt{u - 1}}
$$

This is now a Type 1 integral with both $P = u+1$ and $Q = u-1$ linear.

**Step 3: Substitute $u - 1 = z^2 \implies du = 2z\,dz$ and $u + 1 = z^2 + 2$.**

$$
I = -\frac{1}{2}\int \frac{2z\,dz}{(z^2 + 2)z} = -\int \frac{dz}{z^2 + (\sqrt{2})^2} = -\frac{1}{\sqrt{2}}\tan^{-1}\left(\frac{z}{\sqrt{2}}\right) + C
$$

**Step 4: Back-substitute $z = \sqrt{u-1} = \sqrt{t^2-1} = \sqrt{\frac{1}{x^2}-1} = \frac{\sqrt{1-x^2}}{x}$ (for $x > 0$).**

$$
I = -\frac{1}{\sqrt{2}}\tan^{-1}\left(\frac{\sqrt{1 - x^2}}{\sqrt{2}\,x}\right) + C
$$

**Domain check:** The integrand is defined for $|x| < 1$. At $x = 0$, the substitution $x = 1/t$ has a removable singularity in the antiderivative: as $x \to 0^+$, $\tan^{-1}\left(\frac{\sqrt{1-x^2}}{\sqrt{2}x}\right) \to \frac{\pi}{2}$.

---

## Integrals of Some More Types (Standard Radical Integrals)

The three standard integrals below appear constantly when integrating square roots of quadratics:

1. $\int \sqrt{x^2 - a^2}\,dx = \frac{x}{2}\sqrt{x^2 - a^2} - \frac{a^2}{2}\ln\left|x + \sqrt{x^2 - a^2}\right| + C$
2. $\int \sqrt{x^2 + a^2}\,dx = \frac{x}{2}\sqrt{x^2 + a^2} + \frac{a^2}{2}\ln\left|x + \sqrt{x^2 + a^2}\right| + C$
3. $\int \sqrt{a^2 - x^2}\,dx = \frac{x}{2}\sqrt{a^2 - x^2} + \frac{a^2}{2}\sin^{-1}\left(\frac{x}{a}\right) + C$

### Method 1: Derivation via Integration by Parts (Taking $1$ as the Second Function)

Let $I = \int \sqrt{x^2 - a^2}\,dx = \int \sqrt{x^2 - a^2} \cdot 1\,dx$.

Take $u = \sqrt{x^2 - a^2}$ (first function) and $v = 1$ (second function):

$$
I = x\sqrt{x^2 - a^2} - \int x \cdot \frac{1}{2\sqrt{x^2 - a^2}} \cdot 2x\,dx = x\sqrt{x^2 - a^2} - \int \frac{x^2}{\sqrt{x^2 - a^2}}\,dx
$$

Rewrite $x^2$ as $(x^2 - a^2) + a^2$:

$$
I = x\sqrt{x^2 - a^2} - \int \frac{(x^2 - a^2) + a^2}{\sqrt{x^2 - a^2}}\,dx = x\sqrt{x^2 - a^2} - \int \sqrt{x^2 - a^2}\,dx - a^2\int \frac{dx}{\sqrt{x^2 - a^2}}
$$

Notice that the middle integral is $I$ itself! Moving $-I$ to the left-hand side:

$$
2I = x\sqrt{x^2 - a^2} - a^2\ln\left|x + \sqrt{x^2 - a^2}\right| + 2C
$$

$$
I = \frac{x}{2}\sqrt{x^2 - a^2} - \frac{a^2}{2}\ln\left|x + \sqrt{x^2 - a^2}\right| + C
$$

Applying the exact same technique (taking $1$ as the second function and splitting $x^2 = (x^2 + a^2) - a^2$ or $-x^2 = (a^2 - x^2) - a^2$) gives formulas (2) and (3).

### Method 2: Alternative Trigonometric Substitutions

Each of the three radicals corresponds to a Pythagorean identity via a right triangle:

![Right triangle for tangent trigonometric substitution](assets/trig-sub-tangent.webp)
*Figure: Right triangle representing the tangent substitution for integrals involving the square root of a^2 + x^2.*

![Right triangle for secant trigonometric substitution](assets/trig-sub-secant.webp)
*Figure: Right triangle representing the secant substitution for integrals involving the square root of x^2 - a^2.*

![Right triangle showing trigonometric substitution x = a sin theta with opposite side x, hypotenuse a, and adjacent side sqrt(a^2 - x^2)](assets/trig-sub-sin.webp)
*Figure: Geometric right-triangle construction for the trigonometric substitution x = a sin(theta), used for integrals involving sqrt(a^2 - x^2).*

| Radical | Trigonometric Substitution | Identity Used | Resulting Integral |
| :--- | :--- | :--- | :--- |
| $\sqrt{x^2 - a^2}$ | $x = a\sec\theta$ | $\sec^2\theta - 1 = \tan^2\theta$ | $a^2\int \tan^2\theta\sec\theta\,d\theta$ |
| $\sqrt{x^2 + a^2}$ | $x = a\tan\theta$ | $\tan^2\theta + 1 = \sec^2\theta$ | $a^2\int \sec^3\theta\,d\theta$ |
| $\sqrt{a^2 - x^2}$ | $x = a\sin\theta$ | $1 - \sin^2\theta = \cos^2\theta$ | $a^2\int \cos^2\theta\,d\theta$ |

### Example 4: Evaluating $\int \sqrt{x^2+2x+5}\,dx$ (Easy)

**Idea / Strategy:** Complete the square inside the radical to put it into the standard form $\sqrt{y^2 + a^2}$.

**Step 1: Complete the square.**

$$
x^2 + 2x + 5 = (x + 1)^2 + 4 = (x + 1)^2 + 2^2
$$

**Step 2: Substitute $y = x + 1 \implies dy = dx$.**

$$
\int \sqrt{x^2 + 2x + 5}\,dx = \int \sqrt{y^2 + 2^2}\,dy
$$

**Step 3: Apply formula (2) with $a = 2$.**

$$
= \frac{1}{2}y\sqrt{y^2 + 4} + \frac{4}{2}\ln\left|y + \sqrt{y^2 + 4}\right| + C
$$

**Step 4: Back-substitute $y = x + 1$.**

$$
= \frac{1}{2}(x + 1)\sqrt{x^2 + 2x + 5} + 2\ln\left|x + 1 + \sqrt{x^2 + 2x + 5}\right| + C
$$

**Domain check:** Since $x^2 + 2x + 5 = (x+1)^2 + 4 \ge 4 > 0$, this holds for all $x \in \mathbb{R}$.

---

### Example 5: Evaluating $\int \sqrt{3-2x-x^2}\,dx$ (Easy / Medium)

**Idea / Strategy:** Factor out $-1$ from the $x^2$ and $x$ terms, complete the square to get $a^2 - y^2$, and apply formula (3).

**Step 1: Complete the square.**

$$
3 - 2x - x^2 = 3 - (x^2 + 2x) = 3 - \left[(x + 1)^2 - 1\right] = 4 - (x + 1)^2
$$

**Step 2: Substitute $y = x + 1 \implies dy = dx$.**

$$
\int \sqrt{3 - 2x - x^2}\,dx = \int \sqrt{4 - y^2}\,dy
$$

**Step 3: Apply formula (3) with $a = 2$.**

$$
= \frac{1}{2}y\sqrt{4 - y^2} + \frac{4}{2}\sin^{-1}\left(\frac{y}{2}\right) + C
$$

**Step 4: Back-substitute $y = x + 1$.**

$$
= \frac{1}{2}(x + 1)\sqrt{3 - 2x - x^2} + 2\sin^{-1}\left(\frac{x + 1}{2}\right) + C
$$

**Domain check:** Requires $3 - 2x - x^2 \ge 0$, i.e., $(x+1)^2 \le 4$, so $x \in [-3, 1]$.

---

## Manipulating Integrands: The $1 + \frac{1}{x^n} = t^n$ Substitution

When an integral has a power $x^n$ inside a binomial $(1+x^n)$ raised to a fractional or integer power, factoring out $x^n$ from the bracket often creates the exact derivative of $1 + x^{-n}$ outside:

1. $\int \frac{dx}{x(x^n + 1)}$, $n \in \mathbb{N}$: take $x^n$ common and put $1 + x^{-n} = t$.
2. $\int \frac{dx}{x^2(x^n + 1)^{\frac{n-1}{n}}}$, $n \in \mathbb{N}$: take $x^n$ common and put $1 + x^{-n} = t^n$.
3. $\int \frac{dx}{x^n(1 + x^n)^{1/n}}$: take $x^n$ common and put $1 + x^{-n} = t^n$.

### Example 6: Evaluating $\int \frac{dx}{x^n(1+x^n)^{1/n}}$ (JEE Level)

**Idea / Strategy:** Pull $x^n$ out of $(1+x^n)^{1/n}$ to get $x^{n+1}$ in the denominator, then substitute $1 + \frac{1}{x^n} = t^n$.

**Step 1: Factor $x^n$ out of $(1 + x^n)^{1/n}$.**

Since $(x^n)^{1/n} = x$ (for $x > 0$):

$$
I = \int \frac{dx}{x^n \cdot x \left(1 + \frac{1}{x^n}\right)^{1/n}} = \int \frac{dx}{x^{n+1}\left(1 + \frac{1}{x^n}\right)^{1/n}}
$$

**Step 2: Substitute $1 + \frac{1}{x^n} = t^n$.**

Differentiating both sides:

$$
-\frac{n}{x^{n+1}}\,dx = n t^{n-1}\,dt \implies \frac{dx}{x^{n+1}} = -t^{n-1}\,dt
$$

**Step 3: Transform and integrate.**

$$
I = -\int \frac{t^{n-1}\,dt}{t} = -\int t^{n-2}\,dt
$$

For $n \neq 1$:

$$
I = -\frac{t^{n-1}}{n - 1} + C
$$

**Step 4: Back-substitute $t = \left(1 + \frac{1}{x^n}\right)^{1/n}$.**

$$
I = -\frac{1}{n - 1}\left(1 + \frac{1}{x^n}\right)^{\frac{n-1}{n}} + C
$$

*(Edge-case check: If $n = 1$, the integral becomes $\int \frac{dx}{x(1+x)} = \ln\left|\frac{x}{1+x}\right| + C$, which matches $-\int t^{-1}\,dt = -\ln|t| + C$.)*

---

## Quick Formula Summary

| Concept | Formula / Substitution | Condition / Domain |
| :--- | :--- | :--- |
| Linear radical denominator | Put $px + q = t^2$ | $px + q > 0$ |
| Linear factor outside quadratic radical | Put $ax + b = \frac{1}{t}$ | $ax + b \neq 0$, $px^2+qx+r > 0$ |
| Pure quadratic factors | Put $x = \frac{1}{t}$ | $x \neq 0$, $px^2+q > 0$ |
| $\int \sqrt{x^2 - a^2}\,dx$ | $\frac{x}{2}\sqrt{x^2 - a^2} - \frac{a^2}{2}\ln\left|x + \sqrt{x^2 - a^2}\right| + C$ | $\|x\| \ge a$ (or $x = a\sec\theta$) |
| $\int \sqrt{x^2 + a^2}\,dx$ | $\frac{x}{2}\sqrt{x^2 + a^2} + \frac{a^2}{2}\ln\left|x + \sqrt{x^2 + a^2}\right| + C$ | All $x \in \mathbb{R}$ (or $x = a\tan\theta$) |
| $\int \sqrt{a^2 - x^2}\,dx$ | $\frac{x}{2}\sqrt{a^2 - x^2} + \frac{a^2}{2}\sin^{-1}\left(\frac{x}{a}\right) + C$ | $\|x\| \le a$ (or $x = a\sin\theta$) |
| $\int \frac{dx}{x^n(1+x^n)^{1/n}}$ | Factor $x^n$ out; put $1 + \frac{1}{x^n} = t^n \implies -\frac{1}{n-1}\left(1 + \frac{1}{x^n}\right)^{\frac{n-1}{n}} + C$ | $n \neq 1$, $x > 0$ |

---

## Common Mistakes and JEE Traps

1. **Wrong sign in $\int \sqrt{x^2 - a^2}\,dx$ vs $\int \sqrt{x^2 + a^2}\,dx$:**
   - **Wrong:** Writing $+\frac{a^2}{2}\ln\left|x + \sqrt{x^2 - a^2}\right|$ for $\int \sqrt{x^2 - a^2}\,dx$.
   - **Right:** $\int \sqrt{x^2 - a^2}\,dx$ has a **minus** sign before $\frac{a^2}{2}\ln\left|x + \sqrt{x^2 - a^2}\right|$, whereas $\int \sqrt{x^2 + a^2}\,dx$ has a **plus** sign.
2. **Forgetting the $\frac{1}{2}$ and $\frac{a^2}{2}$ factors when completing the square:**
   - **Wrong:** Writing $\int \sqrt{3 - 2x - x^2}\,dx = (x+1)\sqrt{3-2x-x^2} + 4\sin^{-1}\left(\frac{x+1}{2}\right) + C$.
   - **Right:** Always include the $\frac{1}{2}$ in front of both terms: $\frac{1}{2}(x+1)\sqrt{3-2x-x^2} + 2\sin^{-1}\left(\frac{x+1}{2}\right) + C$.
3. **Dropping $dx$ or sign of $\sqrt{t^2}$ in $x = 1/t$ substitutions:**
   - **Wrong:** Replacing $\sqrt{1 - \frac{1}{t^2}}$ with $\frac{\sqrt{t^2-1}}{t}$ without noting $t > 0$ (i.e., $x > 0$).
   - **Right:** Keep track of $\sqrt{t^2} = |t|$; for $x < 0$, $t < 0$ so $\sqrt{t^2} = -t$.

---

## Quick Check (Try It Yourself)

1. Evaluate $\int \frac{dx}{(x+1)\sqrt{x+2}}$.

<details>
<summary>Show Answer & Explanation</summary>

Put $x + 2 = t^2 \implies dx = 2t\,dt$ and $x + 1 = t^2 - 1$.

$$
I = \int \frac{2t\,dt}{(t^2 - 1)t} = \int \frac{2\,dt}{t^2 - 1} = \ln\left|\frac{t - 1}{t + 1}\right| + C = \ln\left|\frac{\sqrt{x+2} - 1}{\sqrt{x+2} + 1}\right| + C
$$

</details>

2. Evaluate $\int \sqrt{x^2 - 4x + 13}\,dx$.

<details>
<summary>Show Answer & Explanation</summary>

Complete the square: $x^2 - 4x + 13 = (x - 2)^2 + 9 = (x - 2)^2 + 3^2$.

Applying $\int \sqrt{y^2 + a^2}\,dy$ with $y = x - 2$ and $a = 3$:

$$
I = \frac{1}{2}(x - 2)\sqrt{x^2 - 4x + 13} + \frac{9}{2}\ln\left|x - 2 + \sqrt{x^2 - 4x + 13}\right| + C
$$

</details>

3. Which substitution simplifies $\int \frac{dx}{(x^2+4)\sqrt{x^2+9}}$?

<details>
<summary>Show Answer & Explanation</summary>

Put $x = \frac{1}{t}$ (since both the factor outside and the expression inside the radical are pure quadratics of the form $ax^2 + b$ and $px^2 + q$). This yields $-\int \frac{t\,dt}{(1 + 4t^2)\sqrt{1 + 9t^2}}$, after which $t^2 = u$ reduces it to a linear radical.

</details>

