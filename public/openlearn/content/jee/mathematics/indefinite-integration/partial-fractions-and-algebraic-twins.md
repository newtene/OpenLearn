# Partial Fractions and Algebraic Twins

## Introduction

When you integrate a ratio of two polynomials, such as $\frac{x}{(x-2)(x+5)}$ or $\frac{1}{x^4+5x^2+1}$, basic substitution or integration by parts rarely works directly. Instead, you need a systematic way to break a complicated fraction into a sum of elementary fractions whose antiderivatives are standard logarithms and inverse tangents.

Think of partial fraction decomposition as **running fraction addition in reverse**. Just as $\frac{2}{7(x-2)} + \frac{5}{7(x+5)}$ combines over a common denominator to give $\frac{x}{(x-2)(x+5)}$, partial fractions take the combined expression and split it back into simple pieces you can integrate at sight. When the denominator is a quartic of the form $x^4 + Kx^2 + 1$ that does not factor neatly into linear terms, the **Algebraic Twins** technique steps in splitting the numerator into symmetric pieces $(x^2+1)$ and $(x^2-1)$ so that dividing by $x^2$ unlocks an immediate substitution.

**Prerequisites:**
- Polynomial long division.
- Standard integrals: $\int \frac{dx}{x - a} = \ln|x - a| + C$, $\int \frac{dx}{x^2 + a^2} = \frac{1}{a}\tan^{-1}\left(\frac{x}{a}\right) + C$, and $\int \frac{dx}{x^2 - a^2} = \frac{1}{2a}\ln\left|\frac{x-a}{x+a}\right| + C$.
- Basic trigonometric identities involving $\sin x$, $\cos x$, $\tan x$, and $\sec x$.

---

## Rational Functions: Proper vs. Improper

A **rational function** is defined as the ratio of two polynomials $\frac{P(x)}{Q(x)}$, where $P(x)$ and $Q(x)$ are polynomials in $x$ and $Q(x) \neq 0$.

- If $\deg(P(x)) < \deg(Q(x))$, the rational function is **proper**.
- Otherwise (when $\deg(P(x)) \ge \deg(Q(x))$), it is **improper**.

Before applying partial fractions, **every improper rational function must first be reduced** to a polynomial plus a proper rational function using polynomial long division:

$$
\frac{P(x)}{Q(x)} = T(x) + \frac{P_1(x)}{Q(x)}
$$

where $T(x)$ is a polynomial in $x$ and $\frac{P_1(x)}{Q(x)}$ is a proper rational function ($\deg(P_1) < \deg(Q)$). Integrating $T(x)$ is immediate using the power rule, leaving only the proper fraction $\frac{P_1(x)}{Q(x)}$ to decompose.

```mermaid
flowchart TD
    A["Integrate P(x) / Q(x)"] --> B{"Is deg(P) < deg(Q)?"}
    B -- "No (Improper)" --> C["Perform polynomial long division:<br/>P(x)/Q(x) = T(x) + P1(x)/Q(x)"]
    C --> D["Integrate T(x) directly;<br/>decompose proper fraction P1(x)/Q(x)"]
    B -- "Yes (Proper)" --> E{"What is the form of Q(x)?"}
    D --> E
    E -- "Factors into linear or<br/>irreducible quadratic terms" --> F["Use Partial Fraction<br/>Decomposition Table"]
    E -- "Quartic of form<br/>x^4 + Kx^2 + 1" --> G["Divide by x^2 or use<br/>Algebraic Twins"]
```

---

## Partial Fraction Decomposition

Once you have a proper rational function, factor the denominator $Q(x)$ into linear factors and irreducible quadratic factors (quadratics $x^2 + bx + c$ that cannot be factorized further over the real numbers). Write the integrand as a sum of simpler rational functions according to the structure of $Q(x)$:

| S. No. | Form of the Rational Function | Form of the Partial Fraction |
| :---: | :--- | :--- |
| **1.** | $\dfrac{px^2 + qx + r}{(x - a)(x - b)(x - c)}$ | $\dfrac{A}{x - a} + \dfrac{B}{x - b} + \dfrac{C}{x - c}$ |
| **2.** | $\dfrac{px^2 + qx + r}{(x - a)^2(x - b)}$ | $\dfrac{A}{x - a} + \dfrac{B}{(x - a)^2} + \dfrac{C}{x - b}$ |
| **3.** | $\dfrac{px^2 + qx + r}{(x - a)(x^2 + bx + c)}$ | $\dfrac{A}{x - a} + \dfrac{Bx + C}{x^2 + bx + c}$ |

*(In Row 3, $x^2 + bx + c$ cannot be factorized further over $\mathbb{R}$.)*

**Why these templates work:**
1. Each distinct linear factor $(x - a)$ requires one constant numerator $A$.
2. A repeated linear factor $(x - a)^2$ requires terms for **every power** up to $2$: both $\frac{A}{x-a}$ and $\frac{B}{(x-a)^2}$. Without the $(x-a)$ term, you would not have enough undetermined constants to match every possible numerator $px^2 + qx + r$.
3. An irreducible quadratic factor $x^2 + bx + c$ has degree $2$, so its proper numerator can have degree up to $1$, hence the linear form $Bx + C$.

To find the constants $A, B, C$, clear the denominators by multiplying both sides by $Q(x)$, then either substitute convenient roots of $Q(x)$ or equate coefficients of like powers of $x$.

### Example 1: Distinct Linear Factors in the Denominator

Evaluate $\int \frac{x}{(x-2)(x+5)}\,dx$.

**Idea / Strategy:** The numerator has degree $1$ and the denominator has degree $2$, so the rational function is already proper. Since the denominator consists of two distinct linear factors $(x-2)$ and $(x+5)$, split it into $\frac{A}{x-2} + \frac{B}{x+5}$ and solve for $A$ and $B$.

**Step 1: Set up the partial fraction template.**

$$
\frac{x}{(x-2)(x+5)} = \frac{A}{x-2} + \frac{B}{x+5}
$$

**Step 2: Clear the denominator and solve for $A$ and $B$.**

Multiply both sides by $(x-2)(x+5)$ (valid for $x \neq 2, -5$):

$$
x = A(x+5) + B(x-2)
$$

Expand the right-hand side and group like terms:

$$
x = (A + B)x + (5A - 2B)
$$

Comparing coefficients of $x$ and constant terms on both sides:

$$
A + B = 1, \qquad 5A - 2B = 0
$$

From the second equation, $B = \frac{5}{2}A$. Substituting into the first gives $A + \frac{5}{2}A = 1 \implies \frac{7}{2}A = 1 \implies A = \frac{2}{7}$, and therefore $B = \frac{5}{7}$.

**Step 3: Integrate term by term.**

$$
\int \frac{x}{(x-2)(x+5)}\,dx = \frac{2}{7}\int \frac{dx}{x-2} + \frac{5}{7}\int \frac{dx}{x+5} = \frac{2}{7}\ln|x-2| + \frac{5}{7}\ln|x+5| + C
$$

*(Domain note: valid on any interval not containing $x = 2$ or $x = -5$.)*

### Example 2: Improper Rational Function with a Linear and Irreducible Quadratic Factor

Evaluate $\int \frac{x^4}{(x+2)(x^2+1)}\,dx$.

**Idea / Strategy:** The numerator has degree $4$ while the denominator has degree $3$, so this is an **improper** rational function. First use polynomial long division to extract a linear quotient $T(x)$, then decompose the remaining proper fraction using Row 3 of the partial fraction table.

**Step 1: Expand the denominator and perform polynomial long division.**

$$
(x+2)(x^2+1) = x^3 + 2x^2 + x + 2
$$

Divide $x^4$ by $x^3 + 2x^2 + x + 2$:
1. The leading term of the quotient is $\frac{x^4}{x^3} = x$. Multiply the divisor by $x$ and subtract:
   

$$
x^4 - x(x^3 + 2x^2 + x + 2) = -2x^3 - x^2 - 2x
$$

2. The next term of the quotient is $\frac{-2x^3}{x^3} = -2$. Multiply the divisor by $-2$ and subtract:
   

$$
(-2x^3 - x^2 - 2x) - (-2)(x^3 + 2x^2 + x + 2) = 3x^2 + 4
$$

Since $\deg(3x^2 + 4) = 2 < 3$, long division stops. Thus:

$$
\frac{x^4}{(x+2)(x^2+1)} = (x - 2) + \frac{3x^2 + 4}{(x+2)(x^2+1)}
$$

**Step 2: Decompose the proper rational function.**

Set up the template for a linear factor $(x+2)$ and an irreducible quadratic factor $(x^2+1)$:

$$
\frac{3x^2 + 4}{(x+2)(x^2+1)} = \frac{A}{x+2} + \frac{Bx + C}{x^2+1}
$$

Multiply both sides by $(x+2)(x^2+1)$ (for $x \neq -2$):

$$
3x^2 + 4 = A(x^2 + 1) + (Bx + C)(x + 2)
$$

- Substitute $x = -2$: $3(-2)^2 + 4 = A(4 + 1) \implies 16 = 5A \implies A = \frac{16}{5}$.
- Equate coefficients of $x^2$: $3 = A + B \implies B = 3 - \frac{16}{5} = -\frac{1}{5}$.
- Equate constant terms: $4 = A + 2C \implies 2C = 4 - \frac{16}{5} = \frac{4}{5} \implies C = \frac{2}{5}$.

*(Quick check on the $x$-coefficient: $2B + C = 2\left(-\frac{1}{5}\right) + \frac{2}{5} = 0$, which matches the left-hand side.)*

Substituting $A, B, C$ back gives:

$$
\frac{x^4}{(x+2)(x^2+1)} = (x - 2) + \frac{16}{5(x+2)} + \frac{-\frac{1}{5}x + \frac{2}{5}}{x^2+1}
$$

**Step 3: Integrate each term.**

$$
\int \frac{x^4}{(x+2)(x^2+1)}\,dx = \int (x - 2)\,dx + \frac{16}{5}\int \frac{dx}{x+2} - \frac{1}{5}\int \frac{x}{x^2+1}\,dx + \frac{2}{5}\int \frac{dx}{x^2+1}
$$

Notice that in the third integral, $\frac{d}{dx}(x^2 + 1) = 2x$, so $\int \frac{x}{x^2+1}\,dx = \frac{1}{2}\ln(x^2+1)$. Therefore:

$$
\int \frac{x^4}{(x+2)(x^2+1)}\,dx = \frac{x^2}{2} - 2x + \frac{2}{5}\tan^{-1} x + \frac{16}{5}\ln|x+2| - \frac{1}{10}\ln(x^2+1) + C
$$

*(Domain note: valid for $x \neq -2$; $x^2+1 > 0$ for all real $x$, so no absolute value is needed inside $\ln(x^2+1)$.)*

---

## Integrals of the Form $\int \frac{x^2 \pm 1}{x^4 + Kx^2 + 1}\,dx$ and Algebraic Twins

When the denominator is a symmetric quartic $x^4 + Kx^2 + 1$ (where $K$ is any constant) and the numerator is $x^2 + 1$ or $x^2 - 1$, divide both the numerator and denominator by $x^2$ (for $x \neq 0$):

$$
\int \frac{x^2 + 1}{x^4 + Kx^2 + 1}\,dx = \int \frac{1 + \frac{1}{x^2}}{x^2 + K + \frac{1}{x^2}}\,dx, \qquad \int \frac{x^2 - 1}{x^4 + Kx^2 + 1}\,dx = \int \frac{1 - \frac{1}{x^2}}{x^2 + K + \frac{1}{x^2}}\,dx
$$

**Why this works (completing the square in $x \mp \frac{1}{x}$):**
- Observe the derivatives:
  

$$
\frac{d}{dx}\left(x - \frac{1}{x}\right) = 1 + \frac{1}{x^2}, \qquad \frac{d}{dx}\left(x + \frac{1}{x}\right) = 1 - \frac{1}{x^2}
$$

- Notice how $x^2 + \frac{1}{x^2}$ rewrites in terms of either substitution:
  

$$
x^2 + \frac{1}{x^2} = \left(x - \frac{1}{x}\right)^2 + 2 = \left(x + \frac{1}{x}\right)^2 - 2
$$

So:
- For numerator $x^2 + 1$, substitute $t = x - \frac{1}{x}$ (so $dt = \left(1 + \frac{1}{x^2}\right)dx$) and write $x^2 + K + \frac{1}{x^2} = t^2 + (K + 2)$.
- For numerator $x^2 - 1$, substitute $u = x + \frac{1}{x}$ (so $du = \left(1 - \frac{1}{x^2}\right)dx$) and write $x^2 + K + \frac{1}{x^2} = u^2 + (K - 2)$.

### The Algebraic Twins Identities

What if the numerator is just $x^2$ or a constant like $1$, instead of $x^2 \pm 1$? You can write the integral as a **sum or difference of two related integrals** called **Algebraic Twins** that both fall to the $x^2$-division method:

$$
\int \frac{2x^2}{x^4 + 1}\,dx = \int \frac{x^2 + 1}{x^4 + 1}\,dx + \int \frac{x^2 - 1}{x^4 + 1}\,dx
$$

$$
\int \frac{2}{x^4 + 1}\,dx = \int \frac{x^2 + 1}{x^4 + 1}\,dx - \int \frac{x^2 - 1}{x^4 + 1}\,dx
$$

More generally, for any denominator $x^4 + Kx^2 + 1$, the exact same identities hold:

$$
\frac{2x^2}{x^4 + Kx^2 + 1} = \frac{x^2 + 1}{x^4 + Kx^2 + 1} + \frac{x^2 - 1}{x^4 + Kx^2 + 1}, \qquad \frac{2}{x^4 + Kx^2 + 1} = \frac{x^2 + 1}{x^4 + Kx^2 + 1} - \frac{x^2 - 1}{x^4 + Kx^2 + 1}
$$

### Example 3: Trigonometric Integral Reduced to the $x^2 + 1$ Form

Evaluate $\int \frac{4}{\sin^4 x + \cos^4 x}\,dx$.

**Idea / Strategy:** Convert the trigonometric expression into powers of $\tan x$ and $\sec^2 x$ by dividing numerator and denominator by $\cos^4 x$. Substituting $t = \tan x$ turns the integral directly into $\int \frac{t^2 + 1}{t^4 + 1}\,dt$, which is solved by dividing by $t^2$.

**Step 1: Divide numerator and denominator by $\cos^4 x$.**

Assuming $\cos x \neq 0$ (i.e., $x \neq (2n+1)\frac{\pi}{2}$ for $n \in \mathbb{Z}$):

$$
I = 4\int \frac{1}{\sin^4 x + \cos^4 x}\,dx = 4\int \frac{\sec^4 x}{\tan^4 x + 1}\,dx = 4\int \frac{(\tan^2 x + 1)\sec^2 x}{\tan^4 x + 1}\,dx
$$

**Step 2: Substitute $\tan x = t$.**

Let $\tan x = t \implies \sec^2 x\,dx = dt$:

$$
I = 4\int \frac{t^2 + 1}{t^4 + 1}\,dt
$$

**Step 3: Divide numerator and denominator by $t^2$ ($t \neq 0$) and substitute $z = t - \frac{1}{t}$.**

$$
I = 4\int \frac{1 + \frac{1}{t^2}}{t^2 + \frac{1}{t^2}}\,dt = 4\int \frac{1 + \frac{1}{t^2}}{\left(t - \frac{1}{t}\right)^2 + 2}\,dt
$$

Put $t - \frac{1}{t} = z \implies \left(1 + \frac{1}{t^2}\right)dt = dz$:

$$
I = 4\int \frac{dz}{z^2 + (\sqrt{2})^2} = \frac{4}{\sqrt{2}}\tan^{-1}\left(\frac{z}{\sqrt{2}}\right) + C = 2\sqrt{2}\tan^{-1}\left(\frac{t - \frac{1}{t}}{\sqrt{2}}\right) + C
$$

**Step 4: Back-substitute $t = \tan x$.**

$$
I = 2\sqrt{2}\tan^{-1}\left(\frac{\tan x - \frac{1}{\tan x}}{\sqrt{2}}\right) + C
$$

*(Edge-case check: while dividing by $t^2$ requires $t = \tan x \neq 0$, as $\tan x \to 0$ the argument $\frac{\tan x - \cot x}{\sqrt{2}} \to \pm \infty$ and $\tan^{-1}(\pm\infty) = \pm\frac{\pi}{2}$, matching the antiderivative on each continuous branch between multiples of $\frac{\pi}{2}$.)*

### Example 4: Splitting a Constant Numerator Using Algebraic Twins

Evaluate $\int \frac{1}{x^4 + 5x^2 + 1}\,dx$.

**Idea / Strategy:** The numerator is $1$ and the denominator is $x^4 + 5x^2 + 1$. Multiply and divide by $2$, then use the Algebraic Twins identity $2 = (1 + x^2) + (1 - x^2)$ so that each piece can be integrated by dividing by $x^2$.

**Step 1: Split the integral into Algebraic Twins.**

$$
I = \frac{1}{2}\int \frac{2}{x^4 + 5x^2 + 1}\,dx = \frac{1}{2}\int \frac{1 + x^2}{x^4 + 5x^2 + 1}\,dx + \frac{1}{2}\int \frac{1 - x^2}{x^4 + 5x^2 + 1}\,dx
$$

**Step 2: Divide numerator and denominator of both integrals by $x^2$ ($x \neq 0$).**

$$
I = \frac{1}{2}\int \frac{1 + \frac{1}{x^2}}{x^2 + 5 + \frac{1}{x^2}}\,dx - \frac{1}{2}\int \frac{1 - \frac{1}{x^2}}{x^2 + 5 + \frac{1}{x^2}}\,dx
$$

*(Notice the sign in front of the second integral: $\frac{1 - x^2}{x^2} = -\left(1 - \frac{1}{x^2}\right)$, which matches the derivative of $x + \frac{1}{x}$.)*

**Step 3: Complete the square in each denominator.**

- In the first integral, write $x^2 + 5 + \frac{1}{x^2} = \left(x - \frac{1}{x}\right)^2 + 2 + 5 = \left(x - \frac{1}{x}\right)^2 + 7$.
- In the second integral, write $x^2 + 5 + \frac{1}{x^2} = \left(x + \frac{1}{x}\right)^2 - 2 + 5 = \left(x + \frac{1}{x}\right)^2 + 3$.

$$
I = \frac{1}{2}\int \frac{\left(1 + \frac{1}{x^2}\right)dx}{\left(x - \frac{1}{x}\right)^2 + 7} - \frac{1}{2}\int \frac{\left(1 - \frac{1}{x^2}\right)dx}{\left(x + \frac{1}{x}\right)^2 + 3}
$$

**Step 4: Substitute $t = x - \frac{1}{x}$ and $u = x + \frac{1}{x}$.**

With $dt = \left(1 + \frac{1}{x^2}\right)dx$ and $du = \left(1 - \frac{1}{x^2}\right)dx$:

$$
I = \frac{1}{2}\int \frac{dt}{t^2 + (\sqrt{7})^2} - \frac{1}{2}\int \frac{du}{u^2 + (\sqrt{3})^2} = \frac{1}{2\sqrt{7}}\tan^{-1}\left(\frac{t}{\sqrt{7}}\right) - \frac{1}{2\sqrt{3}}\tan^{-1}\left(\frac{u}{\sqrt{3}}\right) + C
$$

**Step 5: Back-substitute $t$ and $u$.**

$$
I = \frac{1}{2}\left[\frac{1}{\sqrt{7}}\tan^{-1}\left(\frac{x - \frac{1}{x}}{\sqrt{7}}\right) - \frac{1}{\sqrt{3}}\tan^{-1}\left(\frac{x + \frac{1}{x}}{\sqrt{3}}\right)\right] + C
$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| **Improper rational function** | $\dfrac{P(x)}{Q(x)} = T(x) + \dfrac{P_1(x)}{Q(x)}$ | $\deg(P) \ge \deg(Q)$; $\deg(P_1) < \deg(Q)$ |
| **Distinct linear factors** | $\dfrac{px^2+qx+r}{(x-a)(x-b)(x-c)} = \dfrac{A}{x-a} + \dfrac{B}{x-b} + \dfrac{C}{x-c}$ | $a, b, c$ distinct; $x \neq a, b, c$ |
| **Repeated linear factor** | $\dfrac{px^2+qx+r}{(x-a)^2(x-b)} = \dfrac{A}{x-a} + \dfrac{B}{(x-a)^2} + \dfrac{C}{x-b}$ | $a \neq b$; $x \neq a, b$ |
| **Linear + irreducible quadratic** | $\dfrac{px^2+qx+r}{(x-a)(x^2+bx+c)} = \dfrac{A}{x-a} + \dfrac{Bx+C}{x^2+bx+c}$ | $x^2+bx+c$ irreducible ($b^2-4c < 0$) |
| **Algebraic Twin ($2x^2$)** | $\dfrac{2x^2}{x^4+1} = \dfrac{x^2+1}{x^4+1} + \dfrac{x^2-1}{x^4+1}$ | Divide each term by $x^2$ ($x \neq 0$) |
| **Algebraic Twin ($2$)** | $\dfrac{2}{x^4+1} = \dfrac{x^2+1}{x^4+1} - \dfrac{x^2-1}{x^4+1}$ | Divide each term by $x^2$ ($x \neq 0$) |
| **Twin substitutions** | $t = x - \frac{1}{x} \implies dt = \left(1+\frac{1}{x^2}\right)dx$; $u = x + \frac{1}{x} \implies du = \left(1-\frac{1}{x^2}\right)dx$ | $x^2 + \frac{1}{x^2} = t^2 + 2 = u^2 - 2$ |

---

## Common Mistakes and JEE Traps

1. **Skipping polynomial division on improper fractions**
   - **Wrong:** Writing $\frac{x^4}{(x+2)(x^2+1)} = \frac{A}{x+2} + \frac{Bx+C}{x^2+1}$ directly. Because the numerator has degree $4$ and the denominator has degree $3$, no constants $A, B, C$ can satisfy this identity!
   - **Right:** Always check $\deg(P) < \deg(Q)$ first. If $\deg(P) \ge \deg(Q)$, perform long division to extract $T(x)$ before setting up partial fractions.

2. **Missing the lower-power term for repeated linear factors**
   - **Wrong:** Decomposing $\frac{px^2+qx+r}{(x-a)^2(x-b)}$ as $\frac{A}{(x-a)^2} + \frac{B}{x-b}$.
   - **Right:** Include both $\frac{A}{x-a}$ and $\frac{B}{(x-a)^2}$ along with $\frac{C}{x-b}$.

3. **Sign errors when dividing $(1 - x^2)$ by $x^2$ in Algebraic Twins**
   - **Wrong:** Writing $\int \frac{1-x^2}{x^4+Kx^2+1}\,dx = +\int \frac{1-\frac{1}{x^2}}{x^2+K+\frac{1}{x^2}}\,dx$.
   - **Right:** Factor out the minus sign carefully: $\frac{1-x^2}{x^2} = \frac{1}{x^2} - 1 = -\left(1 - \frac{1}{x^2}\right)$, so the integral carries a minus sign in front!

4. **Using the wrong $+2$ vs. $-2$ when completing the square in $x \mp \frac{1}{x}$**
   - **Wrong:** Writing $x^2 + \frac{1}{x^2} = \left(x - \frac{1}{x}\right)^2 - 2$.
   - **Right:** Expand to verify: $\left(x - \frac{1}{x}\right)^2 = x^2 - 2 + \frac{1}{x^2}$, so $x^2 + \frac{1}{x^2} = \left(x - \frac{1}{x}\right)^2 + 2$. Similarly, $x^2 + \frac{1}{x^2} = \left(x + \frac{1}{x}\right)^2 - 2$.

---

## Quick Check (Try It Yourself)

1. Write the partial fraction form (without solving for constants) for $\dfrac{5x^2 - 3x + 2}{(x-4)^2(x^2 + x + 1)}$.

<details>
<summary>Show Answer & Explanation</summary>

Since the degree of the numerator ($2$) is less than the degree of the denominator ($4$), the fraction is proper. The denominator has a repeated linear factor $(x-4)^2$ and an irreducible quadratic factor $x^2 + x + 1$ (discriminant $1^2 - 4(1)(1) = -3 < 0$).

$$\frac{5x^2 - 3x + 2}{(x-4)^2(x^2 + x + 1)} = \frac{A}{x-4} + \frac{B}{(x-4)^2} + \frac{Cx + D}{x^2 + x + 1}$$

</details>

2. Evaluate $\int \frac{x^2 - 1}{x^4 + x^2 + 1}\,dx$.

<details>
<summary>Show Answer & Explanation</summary>

Divide numerator and denominator by $x^2$ ($x \neq 0$):

$$\int \frac{1 - \frac{1}{x^2}}{x^2 + 1 + \frac{1}{x^2}}\,dx = \int \frac{1 - \frac{1}{x^2}}{\left(x + \frac{1}{x}\right)^2 - 1}\,dx$$

Let $u = x + \frac{1}{x}$, so $du = \left(1 - \frac{1}{x^2}\right)dx$:

$$\int \frac{du}{u^2 - 1} = \frac{1}{2}\ln\left|\frac{u - 1}{u + 1}\right| + C = \frac{1}{2}\ln\left|\frac{x + \frac{1}{x} - 1}{x + \frac{1}{x} + 1}\right| + C = \frac{1}{2}\ln\left|\frac{x^2 - x + 1}{x^2 + x + 1}\right| + C$$

</details>

3. Evaluate $\int \frac{x^3}{x^2 - 9}\,dx$.

<details>
<summary>Show Answer & Explanation</summary>

Since $\deg(x^3) = 3 \ge \deg(x^2 - 9) = 2$, perform polynomial division first:

$$\frac{x^3}{x^2 - 9} = x + \frac{9x}{x^2 - 9}$$

Notice that $\frac{d}{dx}(x^2 - 9) = 2x$, or use partial fractions $\frac{9x}{(x-3)(x+3)} = \frac{9/2}{x-3} + \frac{9/2}{x+3}$:

$$\int \frac{x^3}{x^2 - 9}\,dx = \frac{x^2}{2} + \frac{9}{2}\ln|x^2 - 9| + C$$

</details>

