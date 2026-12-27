# Integration by Substitution

## Introduction

In differentiation, the **Chain Rule** tells us how to differentiate a composite function: $\frac{d}{dx} F(\phi(x)) = F'(\phi(x))\phi'(x)$. **Integration by substitution** (also called the **change of independent variable**) is the exact reverse of the Chain Rule. Whenever an integrand looks messy in terms of $x$, a clever substitution can collapse it into one of the basic standard integrals you already know.

Think of substitution like changing currencies before doing arithmetic: if you have prices in a complicated foreign unit, converting everything to a familiar unit makes the calculation effortless, and at the very end you convert back.

### Prerequisites
Before starting this lesson, make sure you are comfortable with:
- Standard indefinite integral formulas ($\int x^n\,dx$, $\int \frac{1}{x}\,dx$, $\int \sin x\,dx$, $\int \cos x\,dx$, $\int \sec^2 x\,dx$, $\int \operatorname{cosec} x\,dx$)
- Basic differentiation rules (Product Rule, Chain Rule, derivatives of inverse trigonometric and logarithmic functions)
- Fundamental trigonometric identities ($\sin 2x$, $\cos 2x$, $\sin(A-B)$, $1 + \tan^2 x = \sec^2 x$)

---

## Substitution (Change of Independent Variable)

### The Core Theorem
If $\phi(x)$ is a continuous differentiable function, then to evaluate an integral of the form

$$
I = \int f(\phi(x))\,\phi'(x)\,dx
$$

we substitute $\phi(x) = t$. Differentiating both sides with respect to $x$ gives $\frac{dt}{dx} = \phi'(x)$, which we write in differential form as $\phi'(x)\,dx = dt$. Replacing $\phi(x)$ with $t$ and $\phi'(x)\,dx$ with $dt$ transforms the integral into a simpler integral in $t$:

$$
I = \int f(t)\,dt
$$

If $\int f(t)\,dt = F(t) + C$, then substituting back $t = \phi(x)$ gives the final answer:

$$
\int f(\phi(x))\,\phi'(x)\,dx = F(\phi(x)) + C
$$

**Proof (via the Chain Rule):**
Let $F(t)$ be an antiderivative of $f(t)$, so $F'(t) = f(t)$. Differentiating $F(\phi(x)) + C$ with respect to $x$ using the Chain Rule gives:

$$
\frac{d}{dx}\big[F(\phi(x)) + C\big] = F'(\phi(x))\,\phi'(x) = f(\phi(x))\,\phi'(x)
$$

By definition of the indefinite integral, $F(\phi(x)) + C$ is the antiderivative of $f(\phi(x))\,\phi'(x)$.

### Fundamental Deductions
Two high-frequency patterns appear constantly in JEE problems:

1. **Power of a function times its derivative ($n \neq -1$):**

$$
\int [f(x)]^n f'(x)\,dx = \frac{[f(x)]^{n+1}}{n+1} + C \quad (n \neq -1)
$$

*Derivation:* Put $f(x) = t \implies f'(x)\,dx = dt$. Then $\int t^n\,dt = \frac{t^{n+1}}{n+1} + C = \frac{[f(x)]^{n+1}}{n+1} + C$.

2. **Derivative divided by a function ($n = 1$) or its power ($n \neq 1$):**

$$
\int \frac{f'(x)}{f(x)}\,dx = \ln|f(x)| + C \quad (f(x) \neq 0)
$$

$$
\int \frac{f'(x)}{[f(x)]^n}\,dx = \frac{[f(x)]^{1-n}}{1-n} + C \quad (n \neq 1,\ f(x) \neq 0)
$$

*Derivation:* Put $f(x) = t \implies f'(x)\,dx = dt$. For $n = 1$, $\int \frac{dt}{t} = \ln|t| + C = \ln|f(x)| + C$. For $n \neq 1$, $\int t^{-n}\,dt = \frac{t^{1-n}}{1-n} + C$.

```mermaid
flowchart TD
    A["Given Integral: ∫ g(x) dx"] --> B{"Can you spot φ(x) whose derivative φ'(x) multiplies dx?"}
    B -- "Yes (Direct Observation)" --> C["Set t = φ(x), dt = φ'(x) dx"]
    B -- "No (Hidden Form)" --> D["Rearrange algebraically or using trig identities"]
    D --> C
    C --> E["Evaluate simpler integral ∫ f(t) dt = F(t) + C"]
    E --> F["Substitute back t = φ(x) to get F(φ(x)) + C"]
```

---

### Example 1: Integrating $\frac{\ln(x^2)}{x}$ (Easy)
Evaluate $\int \frac{\ln(x^2)}{x}\,dx$.

**Idea / Strategy:** Look for a function whose derivative is present in the integrand. The derivative of $\ln(x^2)$ is $\frac{2}{x}$, which is a constant multiple of $\frac{1}{x}$.

**Step 1:** Let $t = \ln(x^2)$ (valid for $x \neq 0$).

**Step 2:** Differentiate both sides with respect to $x$:

$$
\frac{1}{x^2} \cdot 2x\,dx = dt \implies \frac{2\,dx}{x} = dt \implies \frac{dx}{x} = \frac{dt}{2}
$$

**Step 3:** Substitute into the integral and integrate:

$$
\int \frac{\ln(x^2)}{x}\,dx = \int \frac{t}{2}\,dt = \frac{1}{2} \cdot \frac{t^2}{2} + C = \frac{t^2}{4} + C
$$

**Step 4:** Substitute back $t = \ln(x^2)$:

$$
I = \frac{(\ln(x^2))^2}{4} + C \quad (x \neq 0)
$$

---

### Example 2: Integrating $\frac{\sin^{-1} x}{\sqrt{1 - x^2}}$ (Easy)
Evaluate $\int \frac{\sin^{-1} x}{\sqrt{1 - x^2}}\,dx$.

**Idea / Strategy:** The derivative of $\sin^{-1} x$ is $\frac{1}{\sqrt{1-x^2}}$, which appears directly as a factor in the integrand.

**Step 1:** Let $t = \sin^{-1} x$ (domain: $x \in (-1, 1)$).

**Step 2:** Differentiate to find $dt$:

$$
\frac{1}{\sqrt{1 - x^2}}\,dx = dt
$$

**Step 3:** Rewrite the integral in terms of $t$ and integrate:

$$
\int t\,dt = \frac{t^2}{2} + C
$$

**Step 4:** Replace $t$ with $\sin^{-1} x$:

$$
I = \frac{(\sin^{-1} x)^2}{2} + C \quad (-1 < x < 1)
$$

---

### Example 3: Integrating $\frac{\sin(\tan^{-1} x)}{1 + x^2}$ (Easy)
Evaluate $\int \frac{\sin(\tan^{-1} x)}{1 + x^2}\,dx$.

**Idea / Strategy:** Notice that $\tan^{-1} x$ sits inside the sine function, and its derivative $\frac{1}{1+x^2}$ is multiplying $dx$.

**Step 1:** Put $t = \tan^{-1} x$ (valid for all $x \in \mathbb{R}$).

**Step 2:** Differentiate:

$$
\frac{1}{1 + x^2}\,dx = dt
$$

**Step 3:** Substitute and integrate:

$$
\int \sin t\,dt = -\cos t + C
$$

**Step 4:** Substitute back $t = \tan^{-1} x$:

$$
I = -\cos(\tan^{-1} x) + C
$$

---

### Example 4: Integrating $(4x + 6)\sqrt{2x^2 + 6x + 5}$ (Medium)
Evaluate $\int (4x + 6)\sqrt{2x^2 + 6x + 5}\,dx$.

**Idea / Strategy:** Check the derivative of the quadratic expression inside the square root: $\frac{d}{dx}(2x^2 + 6x + 5) = 4x + 6$, which is the exact linear factor outside the root.

**Step 1:** Check the domain: For $2x^2 + 6x + 5$, the discriminant is $\Delta = 6^2 - 4(2)(5) = 36 - 40 = -4 < 0$ and the leading coefficient is $2 > 0$, so $2x^2 + 6x + 5 > 0$ for all $x \in \mathbb{R}$.

**Step 2:** Let $t = 2x^2 + 6x + 5$. Then:

$$
(4x + 6)\,dx = dt
$$

**Step 3:** Substitute into the integral:

$$
\int \sqrt{t}\,dt = \int t^{1/2}\,dt = \frac{t^{3/2}}{3/2} + C = \frac{2}{3}t^{3/2} + C
$$

**Step 4:** Substitute back $t = 2x^2 + 6x + 5$:

$$
I = \frac{2}{3}(2x^2 + 6x + 5)^{3/2} + C
$$

---

### Example 5: Integrating $\frac{9x^2 + 2}{3x^3 + 2x + 10}$ (Easy)
Evaluate $\int \frac{9x^2 + 2}{3x^3 + 2x + 10}\,dx$.

**Idea / Strategy:** This is a direct application of the fundamental deduction $\int \frac{f'(x)}{f(x)}\,dx = \ln|f(x)| + C$, since the numerator is the exact derivative of the denominator.

**Step 1:** Put $t = 3x^3 + 2x + 10$ (assuming $3x^3 + 2x + 10 \neq 0$).

**Step 2:** Differentiate:

$$
(9x^2 + 2)\,dx = dt
$$

**Step 3:** Integrate:

$$
\int \frac{dt}{t} = \ln|t| + C
$$

**Step 4:** Substitute back:

$$
I = \ln|3x^3 + 2x + 10| + C
$$

---

## Rearranging Expressions to Create Substitution-Ready Forms

Often, the derivative $\phi'(x)$ is not immediately visible. In such cases, you must **rearrange the integrand** either algebraically (splitting powers, dividing numerator and denominator by $x^2$) or trigonometrically (using double-angle identities) until a clean $\phi'(x)\,dx$ term emerges.

---

### Example 6: Integrating $\frac{\sqrt{\tan x}}{\sin 2x}$ (Medium)
Evaluate $\int \frac{\sqrt{\tan x}}{\sin 2x}\,dx$.

**Idea / Strategy:** Express $\sin 2x$ in terms of $\tan x$ so that the entire integrand uses $\tan x$ and $\sec^2 x$, making $t = \tan x$ an immediate substitution.

**Step 1:** Use the identity $\sin 2x = \frac{2\tan x}{1 + \tan^2 x}$ (where $\tan x > 0$ and $\cos x \neq 0$):

$$
I = \int \frac{\sqrt{\tan x}}{\frac{2\tan x}{1 + \tan^2 x}}\,dx = \int \frac{\sqrt{\tan x}(1 + \tan^2 x)}{2\tan x}\,dx
$$

**Step 2:** Replace $1 + \tan^2 x$ with $\sec^2 x$ and simplify $\frac{\sqrt{\tan x}}{\tan x} = \frac{1}{\sqrt{\tan x}}$:

$$
I = \frac{1}{2} \int \frac{\sec^2 x}{\sqrt{\tan x}}\,dx
$$

**Step 3:** Put $t = \tan x \implies \sec^2 x\,dx = dt$:

$$
I = \frac{1}{2} \int t^{-1/2}\,dt = \frac{1}{2} \cdot \frac{t^{1/2}}{1/2} + C = \sqrt{t} + C
$$

**Step 4:** Substitute back $t = \tan x$:

$$
I = \sqrt{\tan x} + C \quad (\tan x > 0)
$$

---

### Example 7: Integrating $\frac{2x^3}{1 + x^2}$ (Medium)
Evaluate $\int \frac{2x^3}{1 + x^2}\,dx$.

**Idea / Strategy:** Split $2x^3$ as $x^2 \cdot (2x)$. Substituting $t = 1 + x^2$ captures $2x\,dx = dt$, while the remaining $x^2$ can be written in terms of $t$ as $t - 1$.

**Step 1:** Put $t = 1 + x^2$ (note $t \ge 1 > 0$ for all $x \in \mathbb{R}$). Then:

$$
2x\,dx = dt \quad \text{and} \quad x^2 = t - 1
$$

**Step 2:** Rewrite the integral:

$$
I = \int \frac{x^2 \cdot 2x\,dx}{1 + x^2} = \int \frac{t - 1}{t}\,dt = \int \left(1 - \frac{1}{t}\right)dt
$$

**Step 3:** Integrate term by term:

$$
I = t - \ln|t| + C
$$

**Step 4:** Substitute back $t = 1 + x^2$ (since $1 + x^2 > 0$, absolute value bars are optional):

$$
I = (1 + x^2) - \ln(1 + x^2) + C
$$

---

### Example 8: Integrating $\frac{x^2 - 1}{(x^4 + 3x^2 + 1)\tan^{-1}\left(x + \frac{1}{x}\right)}$ (JEE Level)
Evaluate $\int \frac{x^2 - 1}{(x^4 + 3x^2 + 1)\tan^{-1}\left(x + \frac{1}{x}\right)}\,dx$.

**Idea / Strategy:** The presence of $x + \frac{1}{x}$ inside $\tan^{-1}$ and $x^2 - 1$ in the numerator is a classic JEE signal: divide both numerator and denominator by $x^2$ ($x \neq 0$) to create $1 - \frac{1}{x^2}$, which is the derivative of $x + \frac{1}{x}$.

**Step 1:** Divide numerator and denominator by $x^2$ ($x \neq 0$):

$$
I = \int \frac{\left(1 - \frac{1}{x^2}\right)dx}{\left(x^2 + 3 + \frac{1}{x^2}\right)\tan^{-1}\left(x + \frac{1}{x}\right)}
$$

**Step 2:** Complete the square in the algebraic factor of the denominator using $x^2 + \frac{1}{x^2} = \left(x + \frac{1}{x}\right)^2 - 2$:

$$
x^2 + 3 + \frac{1}{x^2} = \left(x + \frac{1}{x}\right)^2 + 1
$$

So the integral becomes:

$$
I = \int \frac{\left(1 - \frac{1}{x^2}\right)dx}{\left[\left(x + \frac{1}{x}\right)^2 + 1\right]\tan^{-1}\left(x + \frac{1}{x}\right)}
$$

**Step 3:** First substitution: Let $t = x + \frac{1}{x}$. Differentiating gives $\left(1 - \frac{1}{x^2}\right)dx = dt$:

$$
I = \int \frac{dt}{(t^2 + 1)\tan^{-1} t}
$$

**Step 4:** Second substitution: Let $u = \tan^{-1} t$. Differentiating gives $\frac{dt}{t^2 + 1} = du$:

$$
I = \int \frac{du}{u} = \ln|u| + C
$$

**Step 5:** Substitute back $u = \tan^{-1} t$ and then $t = x + \frac{1}{x}$:

$$
I = \ln\left|\tan^{-1}\left(x + \frac{1}{x}\right)\right| + C \quad (x \neq 0)
$$

---

## Substitutions Involving Trigonometric Functions

### Deriving the Standard Integrals of $\cot x$, $\tan x$, $\sec x$, and $\operatorname{cosec} x$
Every basic trigonometric ratio other than $\sin x$ and $\cos x$ is integrated using substitution:

![Graph of the secant function and its antiderivative](assets/integral-of-secant.webp)
*Figure: Graph of the secant function (red) and its antiderivative (blue), illustrating the logarithmic integral derived via substitution.*

1. **Integral of $\cot x$:** Write $\cot x = \frac{\cos x}{\sin x}$ and put $t = \sin x \implies dt = \cos x\,dx$:

$$
\int \cot x\,dx = \int \frac{\cos x}{\sin x}\,dx = \ln|\sin x| + C \quad (\sin x \neq 0)
$$

2. **Integral of $\tan x$:** Write $\tan x = \frac{\sin x}{\cos x}$ and put $t = \cos x \implies dt = -\sin x\,dx$:

$$
\int \tan x\,dx = -\int \frac{-\sin x}{\cos x}\,dx = -\ln|\cos x| + C = \ln|\sec x| + C \quad (\cos x \neq 0)
$$

3. **Integral of $\sec x$:** Multiply and divide by $(\sec x + \tan x)$:

$$
\int \sec x\,dx = \int \frac{\sec x(\sec x + \tan x)}{\sec x + \tan x}\,dx = \int \frac{\sec^2 x + \sec x \tan x}{\sec x + \tan x}\,dx
$$

Since $\frac{d}{dx}(\sec x + \tan x) = \sec x \tan x + \sec^2 x$, putting $t = \sec x + \tan x$ gives:

$$
\int \sec x\,dx = \ln|\sec x + \tan x| + C = \ln\left|\tan\left(\frac{\pi}{4} + \frac{x}{2}\right)\right| + C \quad (\cos x \neq 0)
$$

*(Equivalence check: $\sec x + \tan x = \frac{1 + \sin x}{\cos x} = \frac{(\cos \frac{x}{2} + \sin \frac{x}{2})^2}{\cos^2 \frac{x}{2} - \sin^2 \frac{x}{2}} = \frac{\cos \frac{x}{2} + \sin \frac{x}{2}}{\cos \frac{x}{2} - \sin \frac{x}{2}} = \tan\left(\frac{\pi}{4} + \frac{x}{2}\right)$.)*

4. **Integral of $\operatorname{cosec} x$:** Multiply and divide by $(\cot x - \operatorname{cosec} x)$:

$$
\int \operatorname{cosec} x\,dx = \int \frac{\operatorname{cosec} x(\cot x - \operatorname{cosec} x)}{\cot x - \operatorname{cosec} x}\,dx
$$

Since $\frac{d}{dx}(\cot x - \operatorname{cosec} x) = -\operatorname{cosec}^2 x + \operatorname{cosec} x \cot x = \operatorname{cosec} x(\cot x - \operatorname{cosec} x)$, putting $t = \cot x - \operatorname{cosec} x$ gives:

$$
\int \operatorname{cosec} x\,dx = \ln|\cot x - \operatorname{cosec} x| + C = \ln\left|\tan\frac{x}{2}\right| + C = -\ln|\operatorname{cosec} x + \cot x| + C \quad (\sin x \neq 0)
$$

*(Equivalence check: $\operatorname{cosec} x - \cot x = \frac{1 - \cos x}{\sin x} = \frac{2\sin^2(x/2)}{2\sin(x/2)\cos(x/2)} = \tan\frac{x}{2}$.)*

### Integrating $\frac{1}{\sin(x+a)\sin(x+b)}$
To integrate $\int \frac{dx}{\sin(x+a)\sin(x+b)}$ (where $b - a \neq k\pi$ for any integer $k$):

**Step 1:** Multiply and divide by $\sin(b - a)$, a non-zero constant, and rewrite $(b - a)$ as $(x + b) - (x + a)$:

$$
I = \frac{1}{\sin(b - a)} \int \frac{\sin\big((x+b) - (x+a)\big)}{\sin(x+a)\sin(x+b)}\,dx
$$

**Step 2:** Expand the numerator using $\sin(A - B) = \sin A \cos B - \cos A \sin B$:

$$
I = \frac{1}{\sin(b - a)} \int \frac{\sin(x+b)\cos(x+a) - \cos(x+b)\sin(x+a)}{\sin(x+a)\sin(x+b)}\,dx
$$

**Step 3:** Split into two fractions and integrate using $\int \cot u\,du = \ln|\sin u| + C$:

$$
I = \frac{1}{\sin(b - a)} \int \big(\cot(x+a) - \cot(x+b)\big)\,dx = \frac{1}{\sin(b - a)} \ln\left|\frac{\sin(x+a)}{\sin(x+b)}\right| + C
$$

---

### Example 9: Integrating $\frac{\cos^3 x}{\sin^2 x + \sin x}$ (Medium)
Evaluate $\int \frac{\cos^3 x}{\sin^2 x + \sin x}\,dx$.

**Idea / Strategy:** Factor $\sin x$ out of the denominator and split $\cos^3 x = \cos^2 x \cdot \cos x = (1 - \sin^2 x)\cos x$ so that $t = \sin x$ simplifies the integrand to a rational function.

**Step 1:** Rewrite the integrand (for $\sin x \neq 0, -1$):

$$
I = \int \frac{(1 - \sin^2 x)\cos x}{\sin x(1 + \sin x)}\,dx = \int \frac{(1 - \sin x)(1 + \sin x)\cos x}{\sin x(1 + \sin x)}\,dx = \int \frac{1 - \sin x}{\sin x}\cos x\,dx
$$

**Step 2:** Put $t = \sin x \implies \cos x\,dx = dt$:

$$
I = \int \frac{1 - t}{t}\,dt = \int \left(\frac{1}{t} - 1\right)dt = \ln|t| - t + C
$$

**Step 3:** Substitute back $t = \sin x$:

$$
I = \ln|\sin x| - \sin x + C
$$

---

### Example 10: Integrating $\frac{e^{2x}(1 + 2x)}{\sin(x e^{2x})}$ (Medium)
Evaluate $\int \frac{e^{2x}(1 + 2x)}{\sin(x e^{2x})}\,dx$.

**Idea / Strategy:** Differentiate the argument inside the sine function: $\frac{d}{dx}(x e^{2x}) = e^{2x}(1 + 2x)$, which matches the numerator.

**Step 1:** Put $t = x e^{2x}$. Using the Product Rule:

$$
(e^{2x} + 2x e^{2x})\,dx = dt \implies e^{2x}(1 + 2x)\,dx = dt
$$

**Step 2:** Substitute into the integral:

$$
I = \int \frac{dt}{\sin t} = \int \operatorname{cosec} t\,dt = \ln\left|\tan\frac{t}{2}\right| + C
$$

**Step 3:** Substitute back $t = x e^{2x}$:

$$
I = \ln\left|\tan\left(\frac{x e^{2x}}{2}\right)\right| + C \quad (\sin(xe^{2x}) \neq 0)
$$

---

### Example 11: Integrating $\frac{\cos 2x}{\cos x}$ (Easy)
Evaluate $\int \frac{\cos 2x}{\cos x}\,dx$.

**Idea / Strategy:** Use the double-angle identity $\cos 2x = 2\cos^2 x - 1$ to eliminate $\cos 2x$ and split the fraction into standard integrals.

**Step 1:** Rewrite the numerator (for $\cos x \neq 0$):

$$
I = \int \frac{2\cos^2 x - 1}{\cos x}\,dx = \int (2\cos x - \sec x)\,dx
$$

**Step 2:** Integrate term by term using the standard result for $\int \sec x\,dx$:

$$
I = 2\sin x - \ln|\sec x + \tan x| + C
$$

---

### Example 12: Integrating $\operatorname{cosec} x \ln(\cot x - \operatorname{cosec} x)$ (Medium)
Evaluate $\int \operatorname{cosec} x \ln(\cot x - \operatorname{cosec} x)\,dx$.

**Idea / Strategy:** Recall that $\frac{d}{dx}\ln(\cot x - \operatorname{cosec} x) = \operatorname{cosec} x$, so substituting the entire logarithmic term immediately reduces the integral to $\int t\,dt$.

**Step 1:** Put $t = \ln(\cot x - \operatorname{cosec} x)$ (valid where $\cot x - \operatorname{cosec} x > 0$).

**Step 2:** Differentiate using the Chain Rule:

$$
\frac{1}{\cot x - \operatorname{cosec} x}\big(-\operatorname{cosec}^2 x + \operatorname{cosec} x \cot x\big)\,dx = dt
$$

Factor $\operatorname{cosec} x$ in the numerator:

$$
\frac{\operatorname{cosec} x(\cot x - \operatorname{cosec} x)}{\cot x - \operatorname{cosec} x}\,dx = dt \implies \operatorname{cosec} x\,dx = dt
$$

**Step 3:** Substitute and integrate:

$$
I = \int t\,dt = \frac{t^2}{2} + C
$$

**Step 4:** Substitute back $t = \ln(\cot x - \operatorname{cosec} x)$:

$$
I = \frac{\big(\ln(\cot x - \operatorname{cosec} x)\big)^2}{2} + C
$$

---

### Example 13: Integrating $\frac{1}{\sin(x+5)\sin(x+8)}$ (JEE Level)
Evaluate $\int \frac{dx}{\sin(x + 5)\sin(x + 8)}$.

**Idea / Strategy:** Both factors in the denominator are sines of linear shifts of $x$. Multiply and divide by $\sin(8 - 5) = \sin 3$ so the numerator becomes $\sin\big((x+8) - (x+5)\big)$, splitting the integrand into a difference of cotangents.

**Step 1:** Multiply and divide by $\sin(8 - 5)$:

$$
I = \frac{1}{\sin(8 - 5)} \int \frac{\sin(8 - 5)}{\sin(x + 5)\sin(x + 8)}\,dx = \frac{1}{\sin 3} \int \frac{\sin\big((x + 8) - (x + 5)\big)}{\sin(x + 5)\sin(x + 8)}\,dx
$$

**Step 2:** Expand $\sin\big((x+8) - (x+5)\big)$:

$$
I = \frac{1}{\sin 3} \int \frac{\sin(x + 8)\cos(x + 5) - \cos(x + 8)\sin(x + 5)}{\sin(x + 5)\sin(x + 8)}\,dx
$$

**Step 3:** Split into two terms:

$$
I = \frac{1}{\sin 3} \int \big(\cot(x + 5) - \cot(x + 8)\big)\,dx
$$

**Step 4:** Integrate using $\int \cot u\,du = \ln|\sin u| + C$:

$$
I = \frac{1}{\sin 3}\big(\ln|\sin(x + 5)| - \ln|\sin(x + 8)|\big) + C = \frac{1}{\sin 3}\ln\left|\frac{\sin(x + 5)}{\sin(x + 8)}\right| + C
$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Substitution Rule | $\int f(\phi(x))\phi'(x)\,dx = \int f(t)\,dt$ | $t = \phi(x)$ differentiable, $dt = \phi'(x)\,dx$ |
| Power Deduction | $\int [f(x)]^n f'(x)\,dx = \frac{[f(x)]^{n+1}}{n+1} + C$ | $n \neq -1$ |
| Logarithmic Deduction | $\int \frac{f'(x)}{f(x)}\,dx = \ln\|f(x)\| + C$ | $f(x) \neq 0$ |
| Integral of $\cot x$ | $\int \cot x\,dx = \ln\|\sin x\| + C$ | $\sin x \neq 0$ |
| Integral of $\tan x$ | $\int \tan x\,dx = -\ln\|\cos x\| + C = \ln\|\sec x\| + C$ | $\cos x \neq 0$ |
| Integral of $\sec x$ | $\int \sec x\,dx = \ln\|\sec x + \tan x\| + C = \ln\left\|\tan\left(\frac{\pi}{4} + \frac{x}{2}\right)\right\| + C$ | $\cos x \neq 0$ |
| Integral of $\operatorname{cosec} x$ | $\int \operatorname{cosec} x\,dx = \ln\|\cot x - \operatorname{cosec} x\| + C = \ln\left\|\tan\frac{x}{2}\right\| + C$ | $\sin x \neq 0$ |
| Product of Shifted Sines | $\int \frac{dx}{\sin(x+a)\sin(x+b)} = \frac{1}{\sin(b-a)}\ln\left\|\frac{\sin(x+a)}{\sin(x+b)}\right\| + C$ | $b - a \neq k\pi,\ k \in \mathbb{Z}$ |

---

## Common Mistakes and JEE Traps

1. **Forgetting to adjust constants when differentiating $t = \phi(x)$:**
   - **Wrong:** In $\int \frac{\ln(x^2)}{x}\,dx$, setting $t = \ln(x^2)$ and writing $\frac{dx}{x} = dt$, giving $\frac{(\ln(x^2))^2}{2} + C$.
   - **Right:** $\frac{d}{dx}(\ln(x^2)) = \frac{2}{x}$, so $\frac{dx}{x} = \frac{dt}{2}$, giving $\frac{(\ln(x^2))^2}{4} + C$.

2. **Omitting the $\frac{1}{2}$ in $\int t\,dt$ or misreading $\int \frac{dt}{t}$:**
   - **Wrong:** Writing $\int \frac{\sin^{-1} x}{\sqrt{1-x^2}}\,dx = (\sin^{-1} x)^2 + C$.
   - **Right:** $\int t\,dt = \frac{t^2}{2} + C = \frac{(\sin^{-1} x)^2}{2} + C$.

3. **Dropping absolute value bars inside $\ln$:**
   - **Wrong:** Writing $\int \cot x\,dx = \ln(\sin x) + C$ without domain restrictions.
   - **Right:** Always write $\ln|\sin x| + C$ so the antiderivative remains valid on intervals where $\sin x < 0$.

4. **Missing the sign in $\int \operatorname{cosec} x\,dx$:**
   - **Wrong:** Writing $\int \operatorname{cosec} x\,dx = \ln|\operatorname{cosec} x + \cot x| + C$.
   - **Right:** $\frac{d}{dx}(\operatorname{cosec} x + \cot x) = -\operatorname{cosec} x(\operatorname{cosec} x + \cot x)$, so $\int \operatorname{cosec} x\,dx = -\ln|\operatorname{cosec} x + \cot x| + C = \ln|\cot x - \operatorname{cosec} x| + C = \ln\left|\tan\frac{x}{2}\right| + C$.

---

## Quick Check (Try It Yourself)

1. Evaluate $\int \frac{(\tan^{-1} x)^3}{1 + x^2}\,dx$.

<details>
<summary>Show Answer & Explanation</summary>

Let $t = \tan^{-1} x$. Differentiating gives $\frac{dx}{1 + x^2} = dt$.

$$\int \frac{(\tan^{-1} x)^3}{1 + x^2}\,dx = \int t^3\,dt = \frac{t^4}{4} + C = \frac{(\tan^{-1} x)^4}{4} + C$$

</details>

2. Evaluate $\int \frac{x}{1 + x^2}\,dx$.

<details>
<summary>Show Answer & Explanation</summary>

Let $t = 1 + x^2$, so $2x\,dx = dt \implies x\,dx = \frac{dt}{2}$.

$$\int \frac{x}{1 + x^2}\,dx = \frac{1}{2}\int \frac{dt}{t} = \frac{1}{2}\ln|t| + C = \frac{1}{2}\ln(1 + x^2) + C$$

</details>

3. Evaluate $\int \frac{dx}{\sin(x + 2)\sin(x + 7)}$.

<details>
<summary>Show Answer & Explanation</summary>

Multiply and divide by $\sin(7 - 2) = \sin 5$:

$$I = \frac{1}{\sin 5}\int \frac{\sin\big((x+7) - (x+2)\big)}{\sin(x+2)\sin(x+7)}\,dx = \frac{1}{\sin 5}\int \big(\cot(x+2) - \cot(x+7)\big)\,dx$$

Integrating each cotangent term gives:

$$I = \frac{1}{\sin 5}\ln\left|\frac{\sin(x+2)}{\sin(x+7)}\right| + C$$

</details>

