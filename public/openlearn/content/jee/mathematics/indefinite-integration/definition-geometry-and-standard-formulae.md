# Definition, Geometrical Interpretation, and Standard Formulae

## Introduction

In differential calculus, you start with a function $F(x)$ and find its rate of change, $F'(x) = f(x)$. **Indefinite integration** runs that movie in reverse: given a derivative $f(x)$, can you recover the original function $F(x)$?

Think of it like knowing the exact speed of a car at every instant and trying to reconstruct its position. Knowing the speed tells you how fast the position changes, so you can trace the exact *shape* of the position-time graph but unless you know where the car started, the entire graph could be shifted up or down by any fixed distance. That unknown vertical shift is the **constant of integration** $C$, and it is the reason an indefinite integral represents not just one function, but an entire **family of curves**.

**Prerequisites:** Basic differentiation rules (power rule, exponential, logarithmic, and trigonometric derivatives), basic algebraic expansion, and standard trigonometric identities (double-angle, triple-angle, and $\tan(A+B)$).

---

## Definition: Primitive, Antiderivative, and Indefinite Integral

If $f$ and $F$ are functions of $x$ such that

![Diagram showing the inverse relationship between differentiation and integration](assets/integral-and-derivative-svg.webp)
*Figure: Differentiation and indefinite integration act as inverse operations: differentiating a primitive recovers the integrand.*

$$
F'(x) = f(x)
$$

then $F$ is called a **primitive**, **antiderivative**, or **integral** of $f(x)$ with respect to $x$. Symbolically, we write:

$$
\int f(x)\,dx = F(x) + C \iff \frac{d}{dx}\{F(x) + C\} = f(x)
$$

where:
- $\int$ is the **integral sign**,
- $f(x)$ is the **integrand**,
- $dx$ indicates the variable of integration is $x$, and
- $C$ is an arbitrary real constant called the **constant of integration**.

**Why is $+ C$ mandatory?** Because the derivative of any constant $C$ is $0$:

$$
\frac{d}{dx}\{F(x) + C\} = F'(x) + 0 = f(x)
$$

So if $F(x)$ is one antiderivative of $f(x)$, then $F(x) + C$ is also an antiderivative for *every* real number $C$.

### Example 1: Finding an Antiderivative Two Ways

Evaluate $\int (x + 5)^2\,dx$.

**Idea / Strategy:** You can either expand $(x+5)^2$ into a polynomial and integrate term-by-term, or treat $(x+5)$ as a linear expression and apply the power rule directly. Let us verify both methods give equivalent families of functions.

**Method 1 (Algebraic Expansion):**

Expand $(x + 5)^2 = x^2 + 10x + 25$:

$$
\int (x + 5)^2\,dx = \int (x^2 + 10x + 25)\,dx
$$

Integrating each term using $\int x^n\,dx = \frac{x^{n+1}}{n+1} + C$ ($n \neq -1$):

$$
= \frac{x^3}{3} + \frac{10x^2}{2} + 25x + C = \frac{x^3}{3} + 5x^2 + 25x + C
$$

**Method 2 (Direct Power Rule on Linear Expression):**

Since the derivative of $x + 5$ is $1$, we can integrate $(x + 5)^2$ directly:

$$
\int (x + 5)^2\,dx = \frac{(x + 5)^3}{3} + C_1
$$

Expanding $\frac{(x + 5)^3}{3}$:

$$
= \frac{x^3 + 15x^2 + 75x + 125}{3} + C_1 = \frac{x^3}{3} + 5x^2 + 25x + \left(\frac{125}{3} + C_1\right)
$$

**Check:** Notice both answers have the exact same $x$-terms and differ only by the constant $\frac{125}{3}$, which is absorbed into the arbitrary constant $C = \frac{125}{3} + C_1$.

---

### Example 2: Splitting a Rational Expression Before Integrating

Evaluate $\int \frac{x^4 + 1}{x^3}\,dx$.

**Idea / Strategy:** There is no "quotient rule" for integration! Whenever the denominator is a single term (monomial), split the fraction into separate power terms first.

**Domain Check:** The integrand is defined for $x \neq 0$.

Split the numerator over $x^3$:

$$
\int \frac{x^4 + 1}{x^3}\,dx = \int \left(\frac{x^4}{x^3} + \frac{1}{x^3}\right)\,dx = \int \left(x^1 + x^{-3}\right)\,dx
$$

Apply the power rule $\int x^n\,dx = \frac{x^{n+1}}{n+1} + C$ ($n \neq -1$) to each term:

$$
= \frac{x^2}{2} + \frac{x^{-3+1}}{-3+1} + C = \frac{x^2}{2} + \frac{x^{-2}}{-2} + C = \frac{x^2}{2} - \frac{1}{2x^2} + C
$$

---

## Geometrical Interpretation of Indefinite Integral

Geometrically, the equation

![Family of antiderivative curves shifted vertically by different constants of integration C](assets/constant-of-integration-family.webp)
*Figure: A family of antiderivative curves F(x) + C shifted vertically along the y-axis, all sharing parallel tangents at any fixed x.*

$$
y = \int f(x)\,dx = F(x) + C
$$

represents a **family of curves**. Assigning different numerical values to $C$ gives different members of this family, and every member can be obtained by shifting any one curve **parallel to itself along the $y$-axis** (vertically up or down).

### Illustration with $f(x) = 2x$

Let $f(x) = 2x$. Then:

$$
\int 2x\,dx = x^2 + C
$$

Each member $y = x^2 + C$ is a parabola with its axis along the $y$-axis:
- $C = 0 \implies y = x^2$
- $C = 1 \implies y = x^2 + 1$, $C = 2 \implies y = x^2 + 2$, $C = 3 \implies y = x^2 + 3$
- $C = -1 \implies y = x^2 - 1$, $C = -2 \implies y = x^2 - 2$, $C = -3 \implies y = x^2 - 3$

Now suppose a vertical line $x = a$ ($a \in \mathbb{R}$) intersects these parabolas at points $P_0, P_1, P_2, P_3, P_{-1}, P_{-2}, P_{-3}$ respectively. At every one of these intersection points, the slope of the tangent is:

$$
\left.\frac{dy}{dx}\right|_{x = a} = 2a
$$

Because all these tangents have the exact same slope $2a$, the **tangents to all the curves $y = F(x) + C$ ($C \in \mathbb{R}$) at their points of intersection with the vertical line $x = a$ ($a \in \mathbb{R}$) are parallel**.

### Example 3: Tangent Slopes Across a Family of Curves

A family of curves is given by $y = \int (3x^2 - 4)\,dx$. Find the equation of the curve in this family that passes through $(1, 2)$, and determine the slope of the tangent to *every* curve in this family at $x = 2$.

**Idea / Strategy:** First integrate $3x^2 - 4$ to get the family $y = F(x) + C$. Use the point $(1, 2)$ to pin down $C$, and use $y' = f(x)$ to find the common tangent slope at $x = 2$.

**Step 1: Find the family of curves.**

$$
y = \int (3x^2 - 4)\,dx = 3\left(\frac{x^3}{3}\right) - 4x + C = x^3 - 4x + C
$$

**Step 2: Find the specific member passing through $(1, 2)$.**

Substitute $x = 1$ and $y = 2$:

$$
2 = (1)^3 - 4(1) + C \implies 2 = -3 + C \implies C = 5
$$

So the required curve is $y = x^3 - 4x + 5$.

**Step 3: Find the slope of the tangent at $x = 2$ for any curve in the family.**

At $x = 2$, $\frac{dy}{dx} = 3(2)^2 - 4 = 12 - 4 = 8$, independent of $C$. Thus, all curves in the family have parallel tangents of slope $8$ along the line $x = 2$.

---

## Standard Formulae and Linear Extension

Every standard differentiation formula reverses into a standard integration formula. Moreover, **if $x$ is replaced by a linear expression $(Ax + B)$ ($A \neq 0$), the standard result remains true provided we divide the result by $A$ (the coefficient of $x$)**.

### Proof of the Linear Extension Rule

Suppose $\int f(x)\,dx = g(x) + C$, which means $g'(x) = f(x)$. Consider $\frac{g(Ax + B)}{A} + C$ where $A \neq 0$. Differentiating with respect to $x$ by the chain rule:

$$
\frac{d}{dx}\left\{\frac{g(Ax + B)}{A} + C\right\} = \frac{1}{A} \cdot g'(Ax + B) \cdot \frac{d}{dx}(Ax + B) = \frac{1}{A} \cdot f(Ax + B) \cdot A = f(Ax + B)
$$

Therefore:

$$
\int f(Ax + B)\,dx = \frac{g(Ax + B)}{A} + C
$$

In particular, for the power rule:

$$
\int (Ax + B)^n\,dx = \frac{(Ax + B)^{n+1}}{(n + 1)A} + C, \quad n \neq -1, \; A \neq 0
$$

### Standard Formulae (i)–(x)

1. **Power of a linear function:** $\int (ax + b)^n\,dx = \frac{(ax + b)^{n+1}}{a(n + 1)} + C$, provided $n \neq -1$ and $a \neq 0$.
2. **Reciprocal of a linear function:** $\int \frac{dx}{ax + b} = \frac{1}{a}\ln|ax + b| + C$, provided $ax + b \neq 0$ and $a \neq 0$.
3. **Natural exponential:** $\int e^{ax + b}\,dx = \frac{1}{a}e^{ax + b} + C$, provided $a \neq 0$.
4. **General exponential:** $\int a^{px + q}\,dx = \frac{a^{px + q}}{p\ln a} + C$, provided $a > 0$, $a \neq 1$, and $p \neq 0$.
5. **Sine:** $\int \sin(ax + b)\,dx = -\frac{1}{a}\cos(ax + b) + C$, provided $a \neq 0$.
6. **Cosine:** $\int \cos(ax + b)\,dx = \frac{1}{a}\sin(ax + b) + C$, provided $a \neq 0$.
7. **Tangent:** $\int \tan(ax + b)\,dx = \frac{1}{a}\ln|\sec(ax + b)| + C$, provided $\cos(ax + b) \neq 0$ and $a \neq 0$.
8. **Cotangent:** $\int \cot(ax + b)\,dx = \frac{1}{a}\ln|\sin(ax + b)| + C$, provided $\sin(ax + b) \neq 0$ and $a \neq 0$.
9. **Secant squared:** $\int \sec^2(ax + b)\,dx = \frac{1}{a}\tan(ax + b) + C$, provided $\cos(ax + b) \neq 0$ and $a \neq 0$.
10. **Cosecant squared:** $\int \operatorname{cosec}^2(ax + b)\,dx = -\frac{1}{a}\cot(ax + b) + C$, provided $\sin(ax + b) \neq 0$ and $a \neq 0$.

### Example 4: Direct Linear-Extension Integrals (Logarithmic & Exponential)

Evaluate: (i) $\int \frac{dx}{8x + 3}$ and (ii) $\int e^{8x + 9}\,dx$.

**Idea / Strategy:** Both integrands have a linear expression in $x$ ($8x + 3$ and $8x + 9$). Apply formulae (ii) and (iii) directly and divide by the coefficient of $x$, which is $8$.

**(i)** Domain check: $8x + 3 \neq 0 \implies x \neq -\frac{3}{8}$. Using $\int \frac{dx}{ax+b} = \frac{1}{a}\ln|ax+b| + C$ with $a = 8, b = 3$:

$$
\int \frac{dx}{8x + 3} = \frac{1}{8}\ln|8x + 3| + C
$$

**(ii)** Using $\int e^{ax+b}\,dx = \frac{1}{a}e^{ax+b} + C$ with $a = 8, b = 9$:

$$
\int e^{8x + 9}\,dx = \frac{e^{8x + 9}}{8} + C
$$

---

### Example 5: Direct Linear-Extension Integrals (Trigonometric)

Evaluate: (i) $\int \cos(6 + 2x)\,dx$ and (ii) $\int \sec^2(6 - 5x)\,dx$.

**Idea / Strategy:** Identify the coefficient of $x$ carefully especially its sign! In $6 + 2x$, the coefficient of $x$ is $+2$; in $6 - 5x$, the coefficient of $x$ is $-5$.

**(i)** Using $\int \cos(ax + b)\,dx = \frac{1}{a}\sin(ax + b) + C$ with $a = 2, b = 6$:

$$
\int \cos(6 + 2x)\,dx = \frac{\sin(6 + 2x)}{2} + C
$$

**(ii)** Domain check: $\cos(6 - 5x) \neq 0$. Using $\int \sec^2(ax + b)\,dx = \frac{1}{a}\tan(ax + b) + C$ with $a = -5, b = 6$:

$$
\int \sec^2(6 - 5x)\,dx = \frac{\tan(6 - 5x)}{-5} + C = -\frac{1}{5}\tan(6 - 5x) + C
$$

---

### Example 6: Integrating $\cos^2 x$ Using a Double-Angle Identity

Evaluate $\int \cos^2 x\,dx$.

**Idea / Strategy:** We do not have a standard formula for $\cos^2 x$ directly (do *not* apply the power rule to $\cos x$!). Instead, reduce the power from $2$ to $1$ using $\cos 2x = 2\cos^2 x - 1 \implies \cos^2 x = \frac{1 + \cos 2x}{2}$.

Rewrite the integrand:

$$
\int \cos^2 x\,dx = \int \frac{1 + \cos 2x}{2}\,dx = \frac{1}{2}\int 1\,dx + \frac{1}{2}\int \cos 2x\,dx
$$

Apply $\int \cos(2x)\,dx = \frac{\sin 2x}{2} + C$:

$$
= \frac{x}{2} + \frac{1}{2}\left(\frac{\sin 2x}{2}\right) + C = \frac{x}{2} + \frac{\sin 2x}{4} + C
$$

---

### Example 7: Integrating $\cos^3 x$ Using a Triple-Angle Identity

Evaluate $\int \cos^3 x\,dx$.

**Idea / Strategy:** Convert $\cos^3 x$ into a linear combination of first-power cosines using the triple-angle identity $\cos 3x = 4\cos^3 x - 3\cos x$.

Rearranging the identity gives $\cos^3 x = \frac{3\cos x + \cos 3x}{4}$:

$$
\int \cos^3 x\,dx = \int \frac{3\cos x + \cos 3x}{4}\,dx = \frac{3}{4}\int \cos x\,dx + \frac{1}{4}\int \cos 3x\,dx
$$

Integrate each term using formula (vi):

$$
= \frac{3\sin x}{4} + \frac{1}{4}\left(\frac{\sin 3x}{3}\right) + C = \frac{3\sin x}{4} + \frac{\sin 3x}{12} + C
$$

---

### Example 8: Integrating $\sin^4 x$ (JEE Level)

Evaluate $\int \sin^4 x\,dx$.

**Idea / Strategy:** Reduce the fourth power in two stages using the half-angle identity $\sin^2 \theta = \frac{1 - \cos 2\theta}{2}$ first, and then $\cos^2 \theta = \frac{1 + \cos 2\theta}{2}$ for the resulting $\cos^2 2x$ term.

**Step 1: Rewrite $\sin^4 x = (\sin^2 x)^2$.**

$$
\int \sin^4 x\,dx = \int \left(\frac{1 - \cos 2x}{2}\right)^2\,dx = \int \frac{1 + \cos^2 2x - 2\cos 2x}{4}\,dx
$$

**Step 2: Split into three integrals and reduce $\cos^2 2x$.**

$$
= \int \frac{1}{4}\,dx + \int \frac{\cos^2 2x}{4}\,dx - \frac{2}{4}\int \cos 2x\,dx
$$

Use $\cos^2 2x = \frac{1 + \cos 4x}{2}$ in the middle term:

$$
= \int \frac{1}{4}\,dx + \int \frac{1 + \cos 4x}{2 \cdot 4}\,dx - \frac{1}{2}\int \cos 2x\,dx
$$

**Step 3: Integrate term-by-term.**

$$
= \frac{x}{4} + \frac{1}{8}x + \frac{1}{8}\cdot\frac{\sin 4x}{4} - \frac{1}{2}\cdot\frac{\sin 2x}{2} + C
$$

Combine the $x$-terms ($\frac{1}{4} + \frac{1}{8} = \frac{3}{8}$):

$$
= \frac{3}{8}x + \frac{1}{32}\sin 4x - \frac{1}{4}\sin 2x + C
$$

---

### Example 9: Integrating $\tan 3x \tan 2x \tan x$ and $\tan^3 x$ (JEE Level)

Evaluate: (i) $\int \tan 3x \tan 2x \tan x\,dx$ and (ii) $\int \tan^3 x\,dx$.

**Idea / Strategy:** Products and higher powers of $\tan$ cannot be integrated directly with standard formulae. For $\tan 3x \tan 2x \tan x$, use $3x = x + 2x$ and the $\tan(A+B)$ identity to turn the *product* into a *sum/difference*. For $\tan^3 x$, use $\tan^2 x = \sec^2 x - 1$ to separate a $\tan x \sec^2 x$ term.

**(i) Evaluating $\int \tan 3x \tan 2x \tan x\,dx$:**

Start from $3x = x + 2x$ and take $\tan$ on both sides:

$$
\tan 3x = \tan(x + 2x) = \frac{\tan x + \tan 2x}{1 - \tan x \tan 2x}
$$

Cross-multiply:

$$
\tan 3x - \tan x \tan 2x \tan 3x = \tan x + \tan 2x
$$

Rearrange to isolate the product:

$$
\tan 3x \tan 2x \tan x = \tan 3x - \tan 2x - \tan x
$$

Now integrate using formula (vii), $\int \tan(ax)\,dx = \frac{1}{a}\ln|\sec(ax)| + C$:

$$
\int \tan 3x \tan 2x \tan x\,dx = \int (\tan 3x - \tan 2x - \tan x)\,dx
$$

$$
= \frac{\ln|\sec 3x|}{3} - \frac{\ln|\sec 2x|}{2} - \ln|\sec x| + C
$$

**(ii) Evaluating $\int \tan^3 x\,dx$:**

Domain check: $\cos x \neq 0$. Write $\tan^3 x = \tan x \cdot \tan^2 x = \tan x(\sec^2 x - 1)$:

$$
\int \tan^3 x\,dx = \int \tan x \sec^2 x\,dx - \int \tan x\,dx
$$

Notice that $\frac{d}{dx}\left(\frac{1}{2}\tan^2 x\right) = \tan x \sec^2 x$. Using this for the first integral and formula (vii) for the second:

$$
= \frac{1}{2}\tan^2 x - \ln|\sec x| + C
$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Definition of Indefinite Integral | $\int f(x)\,dx = F(x) + C$ | $F'(x) = f(x)$, $C \in \mathbb{R}$ |
| Linear Extension Rule | $\int f(Ax + B)\,dx = \frac{g(Ax + B)}{A} + C$ | $\int f(x)\,dx = g(x) + C$, $A \neq 0$ |
| Power of Linear Function | $\int (ax + b)^n\,dx = \frac{(ax + b)^{n+1}}{a(n+1)} + C$ | $n \neq -1$, $a \neq 0$ |
| Reciprocal of Linear Function | $\int \frac{dx}{ax + b} = \frac{1}{a}\ln|ax + b| + C$ | $ax + b \neq 0$, $a \neq 0$ |
| Natural Exponential | $\int e^{ax + b}\,dx = \frac{1}{a}e^{ax + b} + C$ | $a \neq 0$ |
| General Exponential | $\int a^{px + q}\,dx = \frac{a^{px + q}}{p\ln a} + C$ | $a > 0$, $a \neq 1$, $p \neq 0$ |
| Sine of Linear Function | $\int \sin(ax + b)\,dx = -\frac{1}{a}\cos(ax + b) + C$ | $a \neq 0$ |
| Cosine of Linear Function | $\int \cos(ax + b)\,dx = \frac{1}{a}\sin(ax + b) + C$ | $a \neq 0$ |
| Tangent of Linear Function | $\int \tan(ax + b)\,dx = \frac{1}{a}\ln|\sec(ax + b)| + C$ | $\cos(ax + b) \neq 0$, $a \neq 0$ |
| Cotangent of Linear Function | $\int \cot(ax + b)\,dx = \frac{1}{a}\ln|\sin(ax + b)| + C$ | $\sin(ax + b) \neq 0$, $a \neq 0$ |
| Secant Squared | $\int \sec^2(ax + b)\,dx = \frac{1}{a}\tan(ax + b) + C$ | $\cos(ax + b) \neq 0$, $a \neq 0$ |
| Cosecant Squared | $\int \operatorname{cosec}^2(ax + b)\,dx = -\frac{1}{a}\cot(ax + b) + C$ | $\sin(ax + b) \neq 0$, $a \neq 0$ |

---

## Common Mistakes and JEE Traps

| Trap | Wrong Approach | Correct Approach |
| :--- | :--- | :--- |
| Applying the power rule to $\cos^2 x$ or $\sin^4 x$ | Writing $\int \cos^2 x\,dx = \frac{\cos^3 x}{3} + C$ | The power rule $\int (ax+b)^n\,dx$ only works for **linear** inner functions. Use trig identities: $\cos^2 x = \frac{1 + \cos 2x}{2}$. |
| Forgetting to divide by the coefficient of $x$ (or missing its sign) | Writing $\int \sec^2(6 - 5x)\,dx = \tan(6 - 5x) + C$ or $\frac{1}{5}\tan(6 - 5x) + C$ | The coefficient of $x$ is $-5$, so divide by $-5$: $-\frac{1}{5}\tan(6 - 5x) + C$. |
| Dropping the absolute value in $\ln$ | Writing $\int \frac{dx}{8x + 3} = \frac{1}{8}\ln(8x + 3) + C$ | Always use absolute value: $\frac{1}{8}\ln|8x + 3| + C$, valid for both $8x+3 > 0$ and $8x+3 < 0$. |
| Confusing $\frac{d}{dx}\cos x$ and $\int \cos x\,dx$ | Writing $\int \cos x\,dx = -\sin x + C$ | Remember $\frac{d}{dx}(\sin x) = +\cos x$, so $\int \cos x\,dx = +\sin x + C$ and $\int \sin x\,dx = -\cos x + C$. |

---

## Quick Check (Try It Yourself)

1. Evaluate $\int (3x - 4)^5\,dx$.

<details>
<summary>Show Answer & Explanation</summary>

Using the linear power rule $\int (ax + b)^n\,dx = \frac{(ax + b)^{n+1}}{a(n+1)} + C$ with $a = 3$, $b = -4$, and $n = 5$:

$$
\int (3x - 4)^5\,dx = \frac{(3x - 4)^6}{3 \cdot 6} + C = \frac{(3x - 4)^6}{18} + C
$$

</details>

2. Evaluate $\int \sin^2(2x + 1)\,dx$.

<details>
<summary>Show Answer & Explanation</summary>

Use the identity $\sin^2 \theta = \frac{1 - \cos 2\theta}{2}$ with $\theta = 2x + 1$ (so $2\theta = 4x + 2$):

$$
\int \sin^2(2x + 1)\,dx = \int \frac{1 - \cos(4x + 2)}{2}\,dx = \frac{x}{2} - \frac{1}{2}\cdot\frac{\sin(4x + 2)}{4} + C = \frac{x}{2} - \frac{\sin(4x + 2)}{8} + C
$$

</details>

3. A family of curves is defined by $y = \int (3x^2 - 4x + 1)\,dx$. What is the slope of the tangent to *any* curve in this family at the point where it intersects the vertical line $x = 2$?

<details>
<summary>Show Answer & Explanation</summary>

Since $y = F(x) + C$ where $F'(x) = 3x^2 - 4x + 1$, the derivative at $x = 2$ is independent of $C$:

$$
\left.\frac{dy}{dx}\right|_{x = 2} = 3(2)^2 - 4(2) + 1 = 12 - 8 + 1 = 5
$$

Every curve in the family has a parallel tangent of slope $5$ at $x = 2$.

</details>

