# Exponential and Product-Rule Special Forms

## Introduction

When you integrate a product of two functions, standard **Integration by Parts** (using the **ILATE** priority order) can sometimes feel like a tug-of-war: you integrate one part, differentiate the other, and hope the new integral is simpler. However, in JEE Main and JEE Advanced, many integrals look intimidating at first glance combining exponentials, fractions, and trigonometry yet collapse in two lines if you recognize a **hidden cancellation**.

Think of these special forms as **reverse-engineered product rules**. Just as differentiating $e^x f(x)$ or $x f(x)$ produces a two-term sum via the product rule, any integral whose integrand matches that two-term sum immediately snaps back to the original product. Similarly, when $e^{ax}$ is paired with $\sin(bx)$ or $\cos(bx)$, neither factor disappears upon differentiation instead, integrating by parts twice brings the original integral back in a **cycle**, allowing you to solve for it algebraically.

Before diving in, make sure you are comfortable with:
- Basic derivatives of algebraic, trigonometric, inverse trigonometric, and logarithmic functions.
- The **Integration by Parts** formula: $\int u \, v \, dx = u \int v \, dx - \int \left( \frac{du}{dx} \int v \, dx \right) dx$.
- Standard trigonometric identities (such as $\sin 2x = 2\sin x \cos x$, $1 - \cos 2x = 2\sin^2 x$, and $1 + \cos x = 2\cos^2 \frac{x}{2}$).

```mermaid
flowchart TD
    A["Inspect the Integrand"] --> B{"Contains e^x or e^g(x)?"}
    B -- "Yes, with sum/fraction" --> C{"Can you split into f(x) + f'(x) or g'(x)f(x) + f'(x)?"}
    C -- "Yes" --> D["Use e^x f(x) + C or e^g(x) f(x) + C"]
    B -- "Yes, with sin(bx) or cos(bx)" --> E["Use Cyclic Forms: Method I (By Parts twice) or Method II (Undetermined Coefficients)"]
    B -- "No exponential" --> F{"Can you write as f(x) + x f'(x)?"}
    F -- "Yes" --> G["Use x f(x) + C"]
```

---

## The Classic Exponential Form: $\int e^x [f(x) + f'(x)]\,dx$

![Graph of the exponential function y = e^x showing its curve passing through (0, 1) and (1, e)](content/jee/mathematics/fundamentals-of-mathematics-fom/assets/exp-graph.webp)
*Figure: The natural exponential function y = e^x equals its own derivative everywhere, which is why e^x[f(x) + f'(x)] collapses cleanly to e^x f(x).*

### Intuition and Formula

Because $\frac{d}{dx}(e^x) = e^x$, differentiating a product $e^x f(x)$ gives:

$$
\frac{d}{dx}\left[e^x f(x)\right] = e^x f(x) + e^x f'(x) = e^x \left[f(x) + f'(x)\right]
$$

Whenever you see $e^x$ multiplied by a messy expression $g(x)$, try to split $g(x)$ into two parts a function $f(x)$ and its exact derivative $f'(x)$. Once you spot that pair, the integral is simply:

$$
\int e^x \left[f(x) + f'(x)\right] dx = e^x f(x) + C
$$

### Step-by-Step Proof

Let $I = \int e^x \left[f(x) + f'(x)\right] dx$. Split the integral into two parts:

$$
I = \int e^x f(x)\,dx + \int e^x f'(x)\,dx
$$

Integrate the **first** integral on the right-hand side by parts, taking $f(x)$ as the first function and $e^x$ as the second function:

$$
\int e^x f(x)\,dx = f(x) \int e^x\,dx - \int \left[f'(x) \int e^x\,dx\right] dx = e^x f(x) - \int e^x f'(x)\,dx
$$

Substitute this back into $I$:

$$
I = \left[e^x f(x) - \int e^x f'(x)\,dx\right] + \int e^x f'(x)\,dx = e^x f(x) + C
$$

The remaining integrals cancel out completely, leaving $e^x f(x) + C$.

---

### Example 1: Direct Recognition with Trigonometric Functions (Easy)

Evaluate $\int e^x (\sin x + \cos x)\,dx$.

**Idea / Strategy:** Look at the two terms inside the parentheses. Check whether one is the derivative of the other.

Let $f(x) = \sin x$. Differentiating gives:

$$
f'(x) = \cos x
$$

The integrand is already in the exact form $e^x [f(x) + f'(x)]$:

$$
\int e^x (\underbrace{\sin x}_{f(x)} + \underbrace{\cos x}_{f'(x)})\,dx = e^x \sin x + C
$$

**Domain check:** Defined for all $x \in \mathbb{R}$.

---

### Example 2: Simplifying a Rational Expression First (Easy)

Evaluate $\int e^x \left(\frac{2x^2 + x^3}{x}\right) dx$.

**Idea / Strategy:** Simplify the algebraic fraction before looking for $f(x)$ and $f'(x)$.

For $x \ne 0$, divide each term in the numerator by $x$:

$$
\frac{2x^2 + x^3}{x} = 2x + x^2
$$

Now check the two terms: if $f(x) = x^2$, then $f'(x) = 2x$. Rewriting the integral:

$$
\int e^x (\underbrace{x^2}_{f(x)} + \underbrace{2x}_{f'(x)})\,dx = e^x x^2 + C
$$

**Domain check:** Valid for $x \in \mathbb{R} \setminus \{0\}$.

---

### Example 3: Splitting the Numerator by Adding and Subtracting (Medium)

Evaluate $\int \frac{x e^x}{(1 + x)^2}\,dx$.

**Idea / Strategy:** The denominator has $(1 + x)^2$. Force $(1 + x)$ to appear in the numerator by writing $x = (x + 1) - 1$, then split into two fractions.

Rewrite the numerator:

$$
\int e^x \left(\frac{x}{(x + 1)^2}\right) dx = \int e^x \left(\frac{(x + 1) - 1}{(x + 1)^2}\right) dx = \int e^x \left(\frac{1}{x + 1} + \frac{-1}{(x + 1)^2}\right) dx
$$

Let $f(x) = \frac{1}{x + 1}$. Its derivative is:

$$
f'(x) = \frac{d}{dx}(x + 1)^{-1} = -\frac{1}{(x + 1)^2}
$$

This matches $e^x [f(x) + f'(x)]$! Therefore:

$$
\int \frac{x e^x}{(1 + x)^2}\,dx = \frac{e^x}{1 + x} + C
$$

**Domain check:** Valid for $x \ne -1$.

---

### Example 4: Using Double-Angle Trigonometric Identities (Medium)

Evaluate $\int e^x \left(\frac{\sin 2x - 2}{1 - \cos 2x}\right) dx$.

**Idea / Strategy:** Convert $\sin 2x$ and $1 - \cos 2x$ into single-angle functions of $x$, then split the fraction.

Using $\sin 2x = 2\sin x \cos x$ and $1 - \cos 2x = 2\sin^2 x$ (for $\sin x \ne 0$):

$$
\frac{\sin 2x - 2}{1 - \cos 2x} = \frac{2\sin x \cos x - 2}{2\sin^2 x} = \frac{2\sin x \cos x}{2\sin^2 x} - \frac{2}{2\sin^2 x} = \cot x - \csc^2 x
$$

Now set $f(x) = \cot x$. Its derivative is $f'(x) = -\csc^2 x$. Thus:

$$
\int e^x \left(\cot x + (-\csc^2 x)\right) dx = e^x \cot x + C
$$

**Domain check:** Valid where $\sin x \ne 0$, i.e., $x \ne n\pi$ for $n \in \mathbb{Z}$.

---

### Example 5: Expanding a Squared Rational Term (Medium)

Evaluate $\int e^x \left(\frac{1 - x}{1 + x^2}\right)^2 dx$.

**Idea / Strategy:** Expand $(1 - x)^2$ in the numerator and group $1 + x^2$ together so it cancels one factor of $(1 + x^2)$ in the denominator.

Expand the squared expression:

$$
\left(\frac{1 - x}{1 + x^2}\right)^2 = \frac{1 - 2x + x^2}{(1 + x^2)^2} = \frac{(1 + x^2) - 2x}{(1 + x^2)^2} = \frac{1}{1 + x^2} - \frac{2x}{(1 + x^2)^2}
$$

Let $f(x) = \frac{1}{1 + x^2}$. Differentiating using the chain rule gives:

$$
f'(x) = -\frac{2x}{(1 + x^2)^2}
$$

Substituting back into the integral:

$$
\int e^x \left(\frac{1}{1 + x^2} + \left(-\frac{2x}{(1 + x^2)^2}\right)\right) dx = \frac{e^x}{1 + x^2} + C
$$

**Domain check:** Since $1 + x^2 \ge 1 > 0$, this is valid for all $x \in \mathbb{R}$.

---

### Example 6: Multi-Stage Decomposition (JEE Level)

Evaluate $\int e^x \left(\frac{x^4 + 2}{(1 + x^2)^{5/2}}\right) dx$.

**Idea / Strategy:** Express the numerator $x^4 + 2$ in terms of $(1 + x^2)^2$ to lower the power of $(1 + x^2)$ in the denominator, then apply the $f(x) + f'(x)$ pattern twice (by adding and subtracting an intermediate term).

Notice that $(1 + x^2)^2 = x^4 + 2x^2 + 1$. So we can rewrite $x^4 + 2$ as:

$$
x^4 + 2 = (1 + x^2)^2 + (1 - 2x^2)
$$

Divide by $(1 + x^2)^{5/2}$:

$$
\frac{x^4 + 2}{(1 + x^2)^{5/2}} = \frac{(1 + x^2)^2}{(1 + x^2)^{5/2}} + \frac{1 - 2x^2}{(1 + x^2)^{5/2}} = \frac{1}{(1 + x^2)^{1/2}} + \frac{1 - 2x^2}{(1 + x^2)^{5/2}}
$$

Now check the derivatives of the building blocks:
- If $f_1(x) = \frac{1}{(1 + x^2)^{1/2}}$, then $f_1'(x) = -\frac{x}{(1 + x^2)^{3/2}}$.
- If $f_2(x) = \frac{x}{(1 + x^2)^{3/2}}$, then by the quotient rule:

$$
f_2'(x) = \frac{(1 + x^2)^{3/2}(1) - x \cdot \frac{3}{2}(1 + x^2)^{1/2}(2x)}{(1 + x^2)^3} = \frac{(1 + x^2) - 3x^2}{(1 + x^2)^{5/2}} = \frac{1 - 2x^2}{(1 + x^2)^{5/2}}
$$

Aha! If we add and subtract $\frac{x}{(1 + x^2)^{3/2}}$, our integrand splits into two exact $f(x) + f'(x)$ pairs:

$$
\int e^x \left[ \left(\frac{1}{(1 + x^2)^{1/2}} - \frac{x}{(1 + x^2)^{3/2}}\right) + \left(\frac{x}{(1 + x^2)^{3/2}} + \frac{1 - 2x^2}{(1 + x^2)^{5/2}}\right) \right] dx
$$

Integrating both pairs gives:

$$
I = \frac{e^x}{(1 + x^2)^{1/2}} + \frac{x e^x}{(1 + x^2)^{3/2}} + C = \frac{e^x(1 + x^2 + x)}{(1 + x^2)^{3/2}} + C
$$

**Domain check:** Since $1 + x^2 > 0$, the integral is valid for all $x \in \mathbb{R}$.

---

## Generalized Exponential Form: $\int e^{g(x)} \left[g'(x) f(x) + f'(x)\right] dx$

### Intuition and Formula

What if the exponent is not just $x$, but a differentiable function $g(x)$? By the chain rule, differentiating $e^{g(x)} f(x)$ gives:

$$
\frac{d}{dx}\left[e^{g(x)} f(x)\right] = e^{g(x)} g'(x) f(x) + e^{g(x)} f'(x) = e^{g(x)} \left[g'(x) f(x) + f'(x)\right]
$$

Reading this in reverse gives the generalized exponential rule:

$$
\int e^{g(x)} \left[g'(x) f(x) + f'(x)\right] dx = e^{g(x)} f(x) + C
$$

### Step-by-Step Proof

Let $I = \int e^{g(x)} \left[g'(x) f(x) + f'(x)\right] dx$. Split into two integrals:

$$
I = \int e^{g(x)} g'(x) f(x)\,dx + \int e^{g(x)} f'(x)\,dx
$$

Integrate the first integral by parts, taking $f(x)$ as the first function and $e^{g(x)} g'(x)$ as the second function. Note that $\int e^{g(x)} g'(x)\,dx = e^{g(x)}$ (by substituting $t = g(x)$):

$$
\int e^{g(x)} g'(x) f(x)\,dx = f(x) e^{g(x)} - \int f'(x) e^{g(x)}\,dx
$$

Substituting this back into $I$:

$$
I = e^{g(x)} f(x) - \int f'(x) e^{g(x)}\,dx + \int e^{g(x)} f'(x)\,dx = e^{g(x)} f(x) + C
$$

---

## Product-Rule Form: $\int \left[f(x) + x f'(x)\right] dx$

### Intuition and Formula

Sometimes there is no exponential function at all just a sum that looks suspiciously like the product rule applied to $x \cdot f(x)$:

$$
\frac{d}{dx}\left[x f(x)\right] = 1 \cdot f(x) + x f'(x) = f(x) + x f'(x)
$$

Whenever an integrand can be written as a function $f(x)$ plus $x$ times its derivative $f'(x)$, you can integrate it immediately:

$$
\int \left[f(x) + x f'(x)\right] dx = x f(x) + C
$$

### Step-by-Step Proof

Let $I = \int \left[f(x) + x f'(x)\right] dx = \int f(x) \cdot 1\,dx + \int x f'(x)\,dx$.

Integrate the first integral by parts, taking $f(x)$ as the first function and $1$ as the second function:

$$
\int f(x) \cdot 1\,dx = f(x) \cdot x - \int f'(x) \cdot x\,dx
$$

Substitute this back into $I$:

$$
I = \left[x f(x) - \int x f'(x)\,dx\right] + \int x f'(x)\,dx = x f(x) + C
$$

---

### Example 7: Direct Trigonometric Product-Rule Form (Easy)

Evaluate $\int (\sin x + x \cos x)\,dx$.

**Idea / Strategy:** Check whether the coefficient of $x$ is the derivative of the other term.

Let $f(x) = \sin x$. Then $f'(x) = \cos x$. The integrand is $\underbrace{\sin x}_{f(x)} + x \underbrace{\cos x}_{f'(x)}$, so:

$$
\int (\sin x + x \cos x)\,dx = x \sin x + C
$$

**Domain check:** Valid for all $x \in \mathbb{R}$.

---

### Example 8: Logarithmic Product-Rule Form (Medium)

Evaluate $\int \left(\ln(\ln x^2) + \frac{2}{\ln x^2}\right) dx$.

**Idea / Strategy:** Test $f(x) = \ln(\ln x^2)$ and compute $x f'(x)$ using the chain rule.

For $\ln x^2 > 0$ (i.e., $|x| > 1$), let $f(x) = \ln(\ln x^2)$. Differentiating:

$$
f'(x) = \frac{1}{\ln x^2} \cdot \frac{1}{x^2} \cdot 2x = \frac{2}{x \ln x^2}
$$

Multiplying by $x$ gives $x f'(x) = \frac{2}{\ln x^2}$, which is the exact second term! Thus:

$$
\int \left(\ln(\ln x^2) + \frac{2}{\ln x^2}\right) dx = \int \left[f(x) + x f'(x)\right] dx = x \ln(\ln x^2) + C
$$

**Domain check:** Requires $x^2 > 0$ and $\ln x^2 > 0$, so $|x| > 1$.

---

### Example 9: Combining Product-Rule and Generalized Exponential Forms (JEE Level)

Evaluate $\int e^{\tan^{-1} x} \left(\frac{1 + x + x^2}{1 + x^2}\right) dx$.

**Idea / Strategy:** Split $\frac{1 + x + x^2}{1 + x^2}$ into $\frac{1 + x^2}{1 + x^2} + \frac{x}{1 + x^2}$ so that $e^{\tan^{-1} x}$ appears alone in the first term and multiplied by $x \cdot \frac{1}{1+x^2}$ in the second term.

Rewrite the integrand:

$$
\int e^{\tan^{-1} x} \left(1 + \frac{x}{1 + x^2}\right) dx = \int \left[e^{\tan^{-1} x} + x \cdot \left(\frac{e^{\tan^{-1} x}}{1 + x^2}\right)\right] dx
$$

Let $f(x) = e^{\tan^{-1} x}$. By the chain rule:

$$
f'(x) = e^{\tan^{-1} x} \cdot \frac{1}{1 + x^2}
$$

The integrand is in the exact form $f(x) + x f'(x)$! Therefore:

$$
\int e^{\tan^{-1} x} \left(\frac{1 + x + x^2}{1 + x^2}\right) dx = x e^{\tan^{-1} x} + C
$$

*(Note: You can also view this via the generalized exponential form $e^{g(x)}[g'(x)F(x) + F'(x)]$ with $g(x) = \tan^{-1} x$ and $F(x) = x$, since $g'(x)F(x) + F'(x) = \frac{x}{1+x^2} + 1$!)*

**Domain check:** Valid for all $x \in \mathbb{R}$.

---

### Example 10: Half-Angle Trigonometric Transformation (JEE Level)

Evaluate $\int \frac{x + \sin x}{1 + \cos x}\,dx$.

**Idea / Strategy:** Use the half-angle identity $1 + \cos x = 2\cos^2 \frac{x}{2}$ and $\sin x = 2\sin\frac{x}{2}\cos\frac{x}{2}$ to split the fraction into $f(x) + x f'(x)$.

For $\cos \frac{x}{2} \ne 0$, rewrite the integrand:

$$
\frac{x + \sin x}{1 + \cos x} = \frac{x + 2\sin\frac{x}{2}\cos\frac{x}{2}}{2\cos^2\frac{x}{2}} = x \cdot \frac{1}{2}\sec^2\frac{x}{2} + \tan\frac{x}{2}
$$

Let $f(x) = \tan\frac{x}{2}$. Then $f'(x) = \frac{1}{2}\sec^2\frac{x}{2}$. The integrand is $f(x) + x f'(x)$, so:

$$
\int \frac{x + \sin x}{1 + \cos x}\,dx = x \tan\frac{x}{2} + C
$$

**Domain check:** Valid where $1 + \cos x \ne 0$, i.e., $x \ne (2n + 1)\pi$ for $n \in \mathbb{Z}$.

---

## Cyclic Exponential-Trigonometric Forms: $\int e^{ax} \sin(bx)\,dx$ and $\int e^{ax} \cos(bx)\,dx$

![Plot of a damped sinusoidal wave of the form e^(ax) sin(bx) showing oscillations enclosed by an exponential envelope](assets/damped-oscillation-plot.webp)
*Figure: Products of exponential and trigonometric functions, such as e^(ax) sin(bx), model damped oscillations whose antiderivatives combine both sine and cosine terms.*

### Intuition and Standard Results

When you integrate $e^{ax} \sin(bx)$ or $e^{ax} \cos(bx)$, neither factor simplifies to a constant when differentiated. Instead, differentiating $\sin(bx)$ gives $\cos(bx)$, and differentiating again returns $\sin(bx)$. Because of this two-step cycle, integrating by parts **twice** brings back the original integral $I$, allowing you to solve for $I$ like an algebraic equation.

The two standard results are:

$$
\int e^{ax} \sin(bx)\,dx = \frac{e^{ax}}{a^2 + b^2} \left(a \sin bx - b \cos bx\right) + C = \frac{e^{ax}}{\sqrt{a^2 + b^2}} \sin\left(bx - \tan^{-1}\frac{b}{a}\right) + C
$$

$$
\int e^{ax} \cos(bx)\,dx = \frac{e^{ax}}{a^2 + b^2} \left(a \cos bx + b \sin bx\right) + C = \frac{e^{ax}}{\sqrt{a^2 + b^2}} \cos\left(bx - \tan^{-1}\frac{b}{a}\right) + C
$$

*(Assuming $a^2 + b^2 \ne 0$, and $a \ne 0$ for the $\tan^{-1}(b/a)$ form.)*

### Method I: Repeated Integration by Parts (Proof)

Let $I = \int e^{ax} \sin(bx)\,dx$. Integrate by parts taking $e^{ax}$ as the first function and $\sin(bx)$ as the second function:

$$
I = e^{ax}\left(-\frac{\cos bx}{b}\right) - \int a e^{ax}\left(-\frac{\cos bx}{b}\right) dx = -\frac{e^{ax} \cos bx}{b} + \frac{a}{b} \int e^{ax} \cos(bx)\,dx
$$

Integrate the second term by parts again, keeping the same choice ($e^{ax}$ as the first function and $\cos(bx)$ as the second function):

$$
I = -\frac{e^{ax} \cos bx}{b} + \frac{a}{b} \left[ \frac{e^{ax} \sin bx}{b} - \int \frac{a}{b} e^{ax} \sin(bx)\,dx \right]
$$

Notice that $\int e^{ax} \sin(bx)\,dx$ is just $I$:

$$
I = -\frac{e^{ax} \cos bx}{b} + \frac{a e^{ax} \sin bx}{b^2} - \frac{a^2}{b^2} I
$$

Move $-\frac{a^2}{b^2} I$ to the left-hand side:

$$
\left(1 + \frac{a^2}{b^2}\right) I = \frac{e^{ax}}{b^2} (a \sin bx - b \cos bx) + C_1
$$

Multiply both sides by $\frac{b^2}{a^2 + b^2}$:

$$
I = \frac{e^{ax}}{a^2 + b^2} (a \sin bx - b \cos bx) + C
$$

Similarly, integrating $\int e^{ax} \cos(bx)\,dx$ by parts twice yields $\frac{e^{ax}}{a^2 + b^2}(a \cos bx + b \sin bx) + C$.

---

### Example 11: Cyclic Integration by Parts (Easy)

Evaluate $I = \int e^x \sin x\,dx$.

**Idea / Strategy:** Apply integration by parts twice (keeping the trigonometric function as the first function and $e^x$ as the second function) until $-I$ appears.

First application (taking $\sin x$ as first function, $e^x$ as second):

$$
I = \sin x \cdot e^x - \int \cos x \cdot e^x\,dx
$$

Second application on $\int e^x \cos x\,dx$ (taking $\cos x$ as first function, $e^x$ as second):

$$
I = e^x \sin x - \left[ \cos x \cdot e^x - \int (-\sin x) e^x\,dx \right]
$$

$$
I = e^x \sin x - e^x \cos x - \int e^x \sin x\,dx = e^x \sin x - e^x \cos x - I
$$

Add $I$ to both sides:

$$
2I = e^x (\sin x - \cos x) + C_1 \implies I = \frac{1}{2} e^x (\sin x - \cos x) + C
$$

**Domain check:** Valid for all $x \in \mathbb{R}$.

---

### Method II: Undetermined Coefficients (Differentiation Method)

Instead of integrating by parts twice, you can assume the antiderivative has the form:

$$
\int e^{ax} \cos(bx)\,dx = e^{ax} (A \cos bx + B \sin bx) + C
$$

Differentiate both sides with respect to $x$, then equate the coefficients of $\cos bx$ and $\sin bx$ on both sides to solve a simple $2 \times 2$ linear system for $A$ and $B$.

---

### Example 12: Finding Constants via Method II (Medium)

If $\int e^{2x} \cos 3x\,dx = e^{2x} (A \cos 3x + B \sin 3x) + C$, find $A$ and $B$.

**Idea / Strategy:** Differentiate both sides with respect to $x$ and compare coefficients of $e^{2x} \cos 3x$ and $e^{2x} \sin 3x$.

Differentiating both sides:

$$
e^{2x} \cos 3x = e^{2x}(-3A \sin 3x + 3B \cos 3x) + 2e^{2x}(A \cos 3x + B \sin 3x)
$$

Group the $\cos 3x$ and $\sin 3x$ terms:

$$
e^{2x} \cos 3x = e^{2x} \left[(2A + 3B)\cos 3x + (2B - 3A)\sin 3x\right]
$$

Equating coefficients on both sides (since $e^{2x} \ne 0$):

$$
2A + 3B = 1
$$

$$
2B - 3A = 0 \implies B = \frac{3}{2} A
$$

Substitute $B = \frac{3}{2} A$ into the first equation:

$$
2A + 3\left(\frac{3}{2} A\right) = 1 \implies \frac{13}{2} A = 1 \implies A = \frac{2}{13}
$$

Then $B = \frac{3}{2} \cdot \frac{2}{13} = \frac{3}{13}$.

**Domain check:** Valid for all $x \in \mathbb{R}$.

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Classic Exponential Form | $\int e^x [f(x) + f'(x)]\,dx = e^x f(x) + C$ | $f$ differentiable on the domain |
| Generalized Exponential Form | $\int e^{g(x)} [g'(x) f(x) + f'(x)]\,dx = e^{g(x)} f(x) + C$ | $f, g$ differentiable on the domain |
| Product-Rule Form | $\int [f(x) + x f'(x)]\,dx = x f(x) + C$ | $f$ differentiable on the domain |
| Cyclic Exponential-Sine | $\int e^{ax} \sin(bx)\,dx = \frac{e^{ax}}{a^2 + b^2}(a \sin bx - b \cos bx) + C$ | $a^2 + b^2 \ne 0$ |
| Cyclic Exponential-Cosine | $\int e^{ax} \cos(bx)\,dx = \frac{e^{ax}}{a^2 + b^2}(a \cos bx + b \sin bx) + C$ | $a^2 + b^2 \ne 0$ |

---

## Common Mistakes and JEE Traps

1. **Switching the choices of First and Second functions mid-way in Cyclic Integration:**
   - **Wrong:** Choosing $e^{ax}$ as the first function in step 1, then choosing $\cos(bx)$ as the first function in step 2. This reverses your first step and gives the useless identity $I = I$.
   - **Right:** Keep the same function type as the first function in **both** applications of integration by parts.

2. **Forgetting the $g'(x)$ factor in the Generalized Exponential Form:**
   - **Wrong:** Writing $\int e^{2x} [f(x) + f'(x)]\,dx = e^{2x} f(x) + C$.
   - **Right:** The factor multiplying $f(x)$ must be $g'(x)$, so for $e^{2x}$, you need $\int e^{2x} [2f(x) + f'(x)]\,dx = e^{2x} f(x) + C$.

3. **Missing a minus sign in $f'(x)$:**
   - **Wrong:** Seeing $\int e^x (\cos x + \sin x)\,dx$ and picking $f(x) = \cos x$ while ignoring that $\frac{d}{dx}(\cos x) = -\sin x$.
   - **Right:** Always verify the exact sign of $f'(x)$ by differentiating your candidate $f(x)$ before writing the answer.

---

## Quick Check (Try It Yourself)

1. Evaluate $\int e^x \left(\frac{1}{x} - \frac{1}{x^2}\right) dx$ for $x \ne 0$.

<details>
<summary>Show Answer & Explanation</summary>

Let $f(x) = \frac{1}{x}$. Then $f'(x) = -\frac{1}{x^2}$.

The integrand is in the exact form $e^x [f(x) + f'(x)]$, so:

$$
\int e^x \left(\frac{1}{x} - \frac{1}{x^2}\right) dx = \frac{e^x}{x} + C
$$

</details>

2. Evaluate $\int (\ln x + 1)\,dx$ for $x > 0$ using the product-rule special form.

<details>
<summary>Show Answer & Explanation</summary>

Rewrite $1$ as $x \cdot \frac{1}{x}$:

$$
\int \left(\ln x + x \cdot \frac{1}{x}\right) dx
$$

With $f(x) = \ln x$, we have $f'(x) = \frac{1}{x}$. Using $\int [f(x) + x f'(x)]\,dx = x f(x) + C$:

$$
\int (\ln x + 1)\,dx = x \ln x + C
$$

</details>

3. Evaluate $\int e^{3x} \sin(4x)\,dx$.

<details>
<summary>Show Answer & Explanation</summary>

Using $\int e^{ax} \sin(bx)\,dx = \frac{e^{ax}}{a^2 + b^2}(a\sin bx - b\cos bx) + C$ with $a = 3$ and $b = 4$:

$$
\int e^{3x} \sin(4x)\,dx = \frac{e^{3x}}{3^2 + 4^2}(3\sin 4x - 4\cos 4x) + C = \frac{e^{3x}}{25}(3\sin 4x - 4\cos 4x) + C
$$

</details>

