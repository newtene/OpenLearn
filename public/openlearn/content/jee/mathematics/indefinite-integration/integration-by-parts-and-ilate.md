# Integration by Parts and the ILATE Rule

## Introduction

In differential calculus, the product rule gives us a clean way to differentiate the product of two functions. In integral calculus, however, the integral of a product is **not** the product of the integrals. **Integration by Parts (IBP)** is the exact counterpart of the product rule for integration it lets us trade a difficult integral of a product for a simpler one.

Think of it like trading chores: if you have a product of two functions where one becomes simpler when differentiated (like $x^2$ or $\ln x$) and the other stays manageable when integrated (like $e^x$ or $\cos 2x$), integration by parts transfers the derivative onto the first function and the integral onto the second.

**Prerequisites:**
- Standard integration formulae (powers, exponentials, trigonometric functions, and $\int \tan x \, dx$, $\int \sec x \, dx$)
- Product rule of differentiation: $\frac{d}{dx}[f(x)g(x)] = f(x)g'(x) + g(x)f'(x)$
- Basic substitution method for integration

---

## Integration by Parts Formula and Proof

If $u$ and $v$ are two differentiable functions of $x$, commonly designated as the **first function** ($I$) and **second function** ($II$) respectively, then:

![Geometric interpretation of integration by parts showing a rectangle split into two complementary areas](assets/integration-by-parts-areas.webp)
*Figure: Geometric view of integration by parts: the total rectangular area is partitioned into two complementary integral regions.*

$$
\int u v \, dx = u \int v \, dx - \int \left[ \frac{du}{dx} \int v \, dx \right] dx
$$

Equivalently, writing $f(x)$ as the first function ($I$) and $g(x)$ as the second function ($II$):

$$
\int f(x) g(x) \, dx = f(x) \int g(x) \, dx - \int f'(x) \left( \int g(x) \, dx \right) dx
$$

In words:

$$
\text{Integral of product} = (\text{1st function}) \times (\text{integral of 2nd}) - \int (\text{derivative of 1st}) \times (\text{integral of 2nd}) \, dx
$$

### Proof from the Product Rule

Start with the product rule for two differentiable functions $f(x)$ and $g(x)$:

$$
\frac{d}{dx}\left[f(x) g(x)\right] = f(x) g'(x) + g(x) f'(x)
$$

Integrate both sides with respect to $x$:

$$
f(x) g(x) = \int f(x) g'(x) \, dx + \int g(x) f'(x) \, dx
$$

Rearranging terms gives:

$$
\int f(x) g'(x) \, dx = f(x) g(x) - \int g(x) f'(x) \, dx
$$

Here, $f(x)$ is the first function ($I$) and $g'(x)$ is the second function ($II$). Setting $u = f(x)$ and $v = g'(x)$ (so that $\int v \, dx = g(x)$) directly yields the integration by parts formula.

### Example 1: Simplifying Before Integrating ($\int e^{\ln x + x} \, dx$)

**Idea / Strategy:** Use exponent laws and the identity $e^{\ln x} = x$ (valid for $x > 0$) to rewrite the integrand as a simple algebraic-times-exponential product, then apply integration by parts with $x$ as the first function.

**Solution:**

For $x > 0$, simplify the integrand:

$$
I = \int e^{\ln x + x} \, dx = \int e^{\ln x} \cdot e^x \, dx = \int x e^x \, dx
$$

Take $u = x$ as the first function ($I$) and $v = e^x$ as the second function ($II$):

$$
I = x \int e^x \, dx - \int \left[ \frac{d}{dx}(x) \int e^x \, dx \right] dx
$$

$$
I = x e^x - \int (1) e^x \, dx
$$

$$
I = x e^x - e^x + C
$$

**Domain check:** Since $\ln x$ is in the original integrand, the result holds for $x > 0$.

### Example 2: Polynomial Times Trigonometric Function ($\int x \cos 2x \, dx$)

**Idea / Strategy:** Choose $x$ as the first function ($I$) so its derivative becomes $1$, and $\cos 2x$ as the second function ($II$) since it is easily integrable.

**Solution:**

$$
I = \int x \cos 2x \, dx
$$

Applying integration by parts with $u = x$ ($I$) and $v = \cos 2x$ ($II$):

$$
I = x \int \cos 2x \, dx - \int \left[ \frac{d}{dx}(x) \int \cos 2x \, dx \right] dx
$$

Since $\int \cos 2x \, dx = \frac{\sin 2x}{2}$ and $\frac{d}{dx}(x) = 1$:

$$
I = \frac{x \sin 2x}{2} - \int 1 \cdot \frac{\sin 2x}{2} \, dx
$$

$$
I = \frac{x \sin 2x}{2} - \frac{1}{2} \left( -\frac{\cos 2x}{2} \right) + C
$$

$$
I = \frac{x \sin 2x}{2} + \frac{\cos 2x}{4} + C
$$

### Example 3: Repeated Integration by Parts ($\int x^2 e^x \, dx$)

**Idea / Strategy:** Each application of integration by parts with $x^n$ as the first function reduces the power of $x$ by $1$. Apply integration by parts twice to reduce $x^2$ down to a constant.

**Solution:**

Take $u = x^2$ ($I$) and $v = e^x$ ($II$):

$$
I = \int x^2 e^x \, dx = x^2 (e^x) - \int 2x e^x \, dx
$$

$$
I = x^2 e^x - 2 \int x e^x \, dx
$$

Now apply integration by parts again to $\int x e^x \, dx$, taking $x$ as ($I$) and $e^x$ as ($II$):

$$
I = x^2 e^x - 2 \left[ x e^x - \int (1) e^x \, dx \right]
$$

$$
I = x^2 e^x - 2 \left[ x e^x - e^x \right] + C
$$

$$
I = x^2 e^x - 2x e^x + 2e^x + C
$$

---

## Selection Rules and the ILATE Preference Order

When applying integration by parts, choosing which factor is $u$ ($I$) and which is $v$ ($II$) is critical. Both $\int v \, dx$ and $\int \left[ \frac{du}{dx} \int v \, dx \right] dx$ must be simple to integrate.

We follow three standard selection rules:

1. **Non-directly integrable function first:** If one of the functions in the product is not directly integrable (such as $\ln x$, $\sin^{-1} x$, $\cos^{-1} x$, $\tan^{-1} x$, etc.), take it as the **first function** ($I$) and the remaining function as the **second function** ($II$). For example, in $\int x \tan^{-1} x \, dx$, $\tan^{-1} x$ is the first function and $x$ is the second function.
2. **Unity ($1$) as second function when alone:** If there is no other function present, take **unity ($1$)** as the second function ($II$). For example, in $\int \tan^{-1} x \, dx$, write it as $\int \tan^{-1} x \cdot 1 \, dx$, taking $\tan^{-1} x$ as ($I$) and $1$ as ($II$).
3. **The ILATE Preference Order:** When both functions are directly integrable, choose the first function ($I$) so that differentiating it makes the resulting integral simpler. Always pick the function that appears **further to the left** in the word **ILATE** as the first function ($I$):

| Letter | Function Type | Examples | Priority |
| :--- | :--- | :--- | :--- |
| **I** | Inverse trigonometric | $\sin^{-1} x$, $\cos^{-1} x$, $\tan^{-1} x$ | Highest (choose as $I$ first) |
| **L** | Logarithmic | $\ln x$, $\ln(2x+3)$ | 2nd |
| **A** | Algebraic | $x$, $x^4$, $2x+3$, $1$ | 3rd |
| **T** | Trigonometric | $\sin x$, $\cos 2x$, $\sec^2 x$ | 4th |
| **E** | Exponential | $e^x$, $e^{ax}$ | Lowest (choose as $II$ last) |

For example, in $\int x \sin x \, dx$, $x$ is Algebraic (**A**) and $\sin x$ is Trigonometric (**T**). Since **A** comes before **T** in ILATE, $x$ is chosen as the first function ($I$) and $\sin x$ as the second function ($II$).

### Example 4: Power Function Times Logarithm ($\int x^4 \ln x \, dx$)

**Idea / Strategy:** In ILATE, Logarithmic (**L**) comes before Algebraic (**A**), and $\ln x$ is not directly integrable. Take $\ln x$ as the first function ($I$) and $x^4$ as the second function ($II$).

**Solution:**

For $x > 0$:

$$
I = \int x^4 \ln x \, dx
$$

Taking $u = \ln x$ ($I$) and $v = x^4$ ($II$):

$$
I = \ln x \int x^4 \, dx - \int \left[ \frac{d(\ln x)}{dx} \int x^4 \, dx \right] dx
$$

$$
I = \ln x \cdot \frac{x^5}{5} - \int \frac{1}{x} \cdot \frac{x^5}{5} \, dx
$$

$$
I = \frac{x^5}{5} \ln x - \frac{1}{5} \int x^4 \, dx
$$

$$
I = \frac{x^5}{5} \ln x - \frac{x^5}{25} + C
$$

### Example 5: Shifted Linear Factor Times Logarithm ($\int (2x+3)\ln(2x+3) \, dx$)

**Idea / Strategy:** By ILATE, take $\ln(2x+3)$ (**L**) as the first function ($I$) and $(2x+3)$ (**A**) as the second function ($II$). Pay close attention to the chain rule when differentiating $\ln(2x+3)$ and integrating $(2x+3)$.

**Solution:**

For $2x + 3 > 0$ (i.e., $x > -\frac{3}{2}$):

$$
I = \int (2x+3)\ln(2x+3) \, dx
$$

Taking $u = \ln(2x+3)$ ($I$) and $v = 2x+3$ ($II$):

$$
I = \ln(2x+3) \int (2x+3) \, dx - \int \left[ \frac{d}{dx}\ln(2x+3) \int (2x+3) \, dx \right] dx
$$

Note that $\int (2x+3) \, dx = \frac{(2x+3)^2}{2 \cdot 2} = \frac{(2x+3)^2}{4}$ and $\frac{d}{dx}\ln(2x+3) = \frac{2}{2x+3}$:

$$
I = \frac{(2x+3)^2}{4} \ln(2x+3) - \int \frac{2}{2x+3} \cdot \frac{(2x+3)^2}{4} \, dx
$$

$$
I = \frac{(2x+3)^2}{4} \ln(2x+3) - \int \frac{2x+3}{2} \, dx
$$

$$
I = \frac{(2x+3)^2}{4} \ln(2x+3) - \frac{1}{2} \cdot \frac{(2x+3)^2}{4} + C
$$

$$
I = \frac{(2x+3)^2}{4} \ln(2x+3) - \frac{(2x+3)^2}{8} + C
$$

---

## Standalone Inverse and Logarithmic Functions (Two Methods)

When a function like $\sin^{-1} x$ or $\ln x$ appears by itself inside an integral, there are two clean ways to evaluate it:
- **Method 1 (Unity as second function):** Multiply by $1$ (an algebraic function) and apply integration by parts directly.
- **Method 2 (Substitution first):** Substitute $t = \sin^{-1} x$ or $t = \ln x$ to convert the integrand into a standard Algebraic $\times$ Trigonometric or Algebraic $\times$ Exponential integral, then apply integration by parts.

### Example 6: Integrating $\sin^{-1} x$ by Two Methods ($\int \sin^{-1} x \, dx$)

**Idea / Strategy:** For $x \in (-1, 1)$, either introduce $1$ as the second function ($II$) and handle the resulting $\frac{x}{\sqrt{1-x^2}}$ via substitution, or substitute $\sin^{-1} x = t$ up front.

**Solution   Method 1 (Unity as Second Function):**

Write $1$ as an algebraic function and take $\sin^{-1} x$ ($I$) as the first function and $1$ ($II$) as the second function:

$$
I = \int \sin^{-1} x \cdot 1 \, dx = (\sin^{-1} x)(x) - \int \frac{1}{\sqrt{1-x^2}} \cdot x \, dx
$$

To evaluate $\int \frac{x}{\sqrt{1-x^2}} \, dx$, substitute $1 - x^2 = t$, so $-2x \, dx = dt \implies x \, dx = -\frac{dt}{2}$:

$$
I = x \sin^{-1} x + \frac{1}{2} \int \frac{dt}{\sqrt{t}} = x \sin^{-1} x + \frac{1}{2} \cdot \frac{t^{1/2}}{1/2} + C
$$

$$
I = x \sin^{-1} x + \sqrt{1-x^2} + C
$$

**Solution   Method 2 (Substitution Followed by IBP):**

Let $\sin^{-1} x = t$. Then $x = \sin t$ and $dx = \cos t \, dt$ (with $t \in (-\frac{\pi}{2}, \frac{\pi}{2})$, so $\cos t = \sqrt{1-x^2} > 0$):

$$
I = \int t \cos t \, dt
$$

Take $t$ (**A**) as the first function ($I$) and $\cos t$ (**T**) as the second function ($II$):

$$
I = t \sin t - \int (1) \sin t \, dt = t \sin t + \cos t + C
$$

Substituting back $t = \sin^{-1} x$, $\sin t = x$, and $\cos t = \sqrt{1-x^2}$:

$$
I = x \sin^{-1} x + \sqrt{1-x^2} + C
$$

### Example 7: Integrating $\ln x$ by Two Methods ($\int \ln x \, dx$)

**Idea / Strategy:** For $x > 0$, either multiply by $1$ as the second function or substitute $\ln x = t$ to turn the integral into $\int t e^t \, dt$.

**Solution   Method 1 (Unity as Second Function):**

Take $\ln x$ ($I$) as the first function and $1$ ($II$) as the second function:

$$
I = \int \ln x \cdot 1 \, dx = (\ln x)(x) - \int \frac{1}{x} \cdot x \, dx
$$

$$
I = x \ln x - \int 1 \, dx = x \ln x - x + C
$$

**Solution   Method 2 (Substitution Followed by IBP):**

Put $\ln x = t$, so $x = e^t$ and $dx = e^t \, dt$:

$$
I = \int t e^t \, dt
$$

Take $t$ (**A**) as the first function ($I$) and $e^t$ (**E**) as the second function ($II$):

$$
I = t e^t - \int e^t \, dt = t e^t - e^t + C
$$

Substituting back $t = \ln x$ and $e^t = x$:

$$
I = x \ln x - x + C
$$

---

## Combining Substitution and Trigonometric Manipulation with IBP (JEE Level)

In JEE Main and Advanced problems, integration by parts rarely appears in its bare form. Instead, you often need to **substitute** (to clear square roots) or **rewrite trigonometric fractions** (using conjugate multiplication) before the ILATE structure becomes visible.

### Example 8: Trigonometric Function with a Square-Root Argument ($\int \cos\sqrt{x} \, dx$)

**Idea / Strategy:** The $\sqrt{x}$ inside $\cos\sqrt{x}$ blocks direct integration. Substitute $\sqrt{x} = t$ to convert $dx$ into $2t \, dt$, producing an Algebraic $\times$ Trigonometric product $2t \cos t$.

**Solution:**

For $x > 0$, let $\sqrt{x} = t$. Differentiating gives $\frac{1}{2\sqrt{x}} \, dx = dt$, so $dx = 2\sqrt{x} \, dt = 2t \, dt$.

$$
I = \int \cos\sqrt{x} \, dx = \int \cos t \cdot 2t \, dt = 2 \int t \cos t \, dt
$$

Taking $t$ (**A**) as the first function ($I$) and $\cos t$ (**T**) as the second function ($II$):

$$
I = 2 \left[ t \int \cos t \, dt - \int \left( \frac{dt}{dt} \int \cos t \, dt \right) dt \right]
$$

$$
I = 2 \left[ t \sin t - \int 1 \cdot \sin t \, dt \right]
$$

$$
I = 2 \left[ t \sin t + \cos t \right] + C
$$

Substituting back $t = \sqrt{x}$:

$$
I = 2 \left[ \sqrt{x} \sin\sqrt{x} + \cos\sqrt{x} \right] + C
$$

### Example 9: Rational Trigonometric Expression ($\int \frac{x}{1+\sin x} \, dx$)

**Idea / Strategy:** Multiply the numerator and denominator by the conjugate $(1 - \sin x)$ to convert the denominator $1 - \sin^2 x$ into $\cos^2 x$. This splits the integrand into two standard algebraic-times-trigonometric products: $x \sec^2 x$ and $x \sec x \tan x$.

**Solution:**

Assuming $1 + \sin x \neq 0$ and $\cos x \neq 0$:

$$
I = \int \frac{x}{1+\sin x} \, dx = \int \frac{x(1-\sin x)}{(1+\sin x)(1-\sin x)} \, dx = \int \frac{x(1-\sin x)}{1-\sin^2 x} \, dx
$$

$$
I = \int \frac{x(1-\sin x)}{\cos^2 x} \, dx = \int x \sec^2 x \, dx - \int x \sec x \tan x \, dx
$$

Apply integration by parts to both integrals, taking $x$ (**A**) as the first function ($I$) in each:

$$
I = \left[ x \int \sec^2 x \, dx - \int \left( \frac{dx}{dx} \int \sec^2 x \, dx \right) dx \right] - \left[ x \int \sec x \tan x \, dx - \int \left( \frac{dx}{dx} \int \sec x \tan x \, dx \right) dx \right]
$$

$$
I = \left[ x \tan x - \int \tan x \, dx \right] - \left[ x \sec x - \int \sec x \, dx \right]
$$

$$
I = \left[ x \tan x - \ln|\sec x| \right] - \left[ x \sec x - \ln|\sec x + \tan x| \right] + C
$$

Combine the algebraic and logarithmic terms:

$$
I = x(\tan x - \sec x) + \ln\left| \frac{\sec x + \tan x}{\sec x} \right| + C
$$

Since $\tan x - \sec x = \frac{\sin x - 1}{\cos x} = -\frac{1 - \sin x}{\cos x}$ and $\frac{\sec x + \tan x}{\sec x} = 1 + \sin x$:

$$
I = -\frac{x(1-\sin x)}{\cos x} + \ln|1 + \sin x| + C
$$

---

## Quick Formula Summary

| Concept | Formula / Rule | Condition / Domain |
| :--- | :--- | :--- |
| **Integration by Parts** | $\int u v \, dx = u \int v \, dx - \int \left[ \frac{du}{dx} \int v \, dx \right] dx$ | $u, v$ are differentiable functions |
| **ILATE Priority Order** | **I**nverse $\to$ **L**ogarithmic $\to$ **A**lgebraic $\to$ **T**rigonometric $\to$ **E**xponential | Leftmost function is chosen as first ($u$) |
| **Standalone $\ln x$** | $\int \ln x \, dx = x \ln x - x + C$ | $x > 0$ |
| **Standalone $\sin^{-1} x$** | $\int \sin^{-1} x \, dx = x \sin^{-1} x + \sqrt{1-x^2} + C$ | $x \in (-1, 1)$ |

---

## Common Mistakes and JEE Traps

1. **Integrating the product term-by-term:**
   - **Wrong:** $\int x \cos 2x \, dx = \left(\int x \, dx\right)\left(\int \cos 2x \, dx\right)$
   - **Right:** Always apply the IBP formula: $x \int \cos 2x \, dx - \int (1) \left(\int \cos 2x \, dx\right) dx$.

2. **Choosing the wrong first function against ILATE:**
   - **Wrong:** In $\int x^4 \ln x \, dx$, taking $x^4$ as $I$ and $\ln x$ as $II$ leaves you stuck trying to integrate $\ln x$ inside the formula.
   - **Right:** Choose $\ln x$ (**L**) as $I$ and $x^4$ (**A**) as $II$ so $\frac{d}{dx}(\ln x) = \frac{1}{x}$ cancels with $x^5$.

3. **Forgetting the chain rule factor inside the second integral:**
   - **Wrong:** In $\int (2x+3)\ln(2x+3) \, dx$, writing $\frac{d}{dx}\ln(2x+3) = \frac{1}{2x+3}$ or $\int (2x+3) \, dx = \frac{(2x+3)^2}{2}$.
   - **Right:** Include the inner derivative $2$: $\frac{d}{dx}\ln(2x+3) = \frac{2}{2x+3}$ and $\int (2x+3) \, dx = \frac{(2x+3)^2}{4}$.

4. **Sign errors during repeated IBP:**
   - **Wrong:** Forgetting to distribute the minus sign in $x^2 e^x - 2\left[x e^x - e^x\right]$ and writing $x^2 e^x - 2x e^x - 2e^x + C$.
   - **Right:** Distribute carefully to get $x^2 e^x - 2x e^x + 2e^x + C$.

---

## Quick Check (Try It Yourself)

1. Evaluate $\int x \sin x \, dx$.

<details>
<summary>Show Answer & Explanation</summary>

By ILATE, take $u = x$ (**A**) as the first function and $v = \sin x$ (**T**) as the second function:

$$\int x \sin x \, dx = x \int \sin x \, dx - \int \left[ \frac{d}{dx}(x) \int \sin x \, dx \right] dx$$

$$= -x \cos x - \int (1)(-\cos x) \, dx = -x \cos x + \sin x + C$$

</details>

2. Evaluate $\int \tan^{-1} x \, dx$.

<details>
<summary>Show Answer & Explanation</summary>

Take $\tan^{-1} x$ (**I**) as the first function and unity $1$ (**A**) as the second function:

$$\int \tan^{-1} x \cdot 1 \, dx = (\tan^{-1} x)(x) - \int \frac{1}{1+x^2} \cdot x \, dx$$

Substitute $1 + x^2 = t \implies 2x \, dx = dt$:

$$= x \tan^{-1} x - \frac{1}{2} \int \frac{dt}{t} = x \tan^{-1} x - \frac{1}{2} \ln(1+x^2) + C$$

</details>

3. Evaluate $\int x \sec^2 x \, dx$.

<details>
<summary>Show Answer & Explanation</summary>

By ILATE, take $u = x$ (**A**) as the first function and $v = \sec^2 x$ (**T**) as the second function:

$$
\int x \sec^2 x \, dx = x \tan x - \int (1)\tan x \, dx = x \tan x - \ln|\sec x| + C
$$

</details>

