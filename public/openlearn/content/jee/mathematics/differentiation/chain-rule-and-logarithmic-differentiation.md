# Chain Rule and Logarithmic Differentiation

## Introduction

In calculus, real-world and JEE-level functions are rarely simple, single-layer expressions like $\sin x$ or $x^3$. Instead, functions are built by **nesting** one function inside another such as $\tan^{-1}(\log(\sin(x^2)))$ or by multiplying many factors together, or by raising a function of $x$ to a power that also depends on $x$, such as $x^x$ or $[f(x)]^{g(x)}$.

Standard differentiation formulas only tell us how to differentiate basic building blocks one at a time. To handle nested functions, we need the **Chain Rule**, which works like a set of interlocking gears: if gear $y$ turns at a certain rate relative to gear $u$, and gear $u$ turns at a certain rate relative to gear $x$, then the overall rate of change of $y$ with respect to $x$ is the product of the individual rates. When a function is a large product, quotient, or has a variable exponent $[f(x)]^{g(x)}$, taking a logarithm first **Logarithmic Differentiation** turns multiplication into addition and exponents into simple products before we differentiate.

**Prerequisites:** Before starting this lesson, you should be comfortable with:
- Derivatives of standard functions ($x^n$, $e^x$, $\ln x$, $\sin x$, $\cos x$, $\tan x$, $\tan^{-1} x$).
- The Product Rule and Quotient Rule.
- Basic logarithm properties: $\ln(ab) = \ln a + \ln b$, $\ln(a/b) = \ln a - \ln b$, and $\ln(a^b) = b\ln a$.

---

## The Chain Rule

When one function is substituted inside another, we get a **composite function** $y = f(g(x))$. The **Chain Rule** tells us how to differentiate this composite function by peeling it layer by layer, from the outside in.

![Diagram illustrating the chain rule for composite functions](assets/chain-rule.webp)
*Figure: Visualizing how the Chain Rule links the rate of change of an outer function and an inner function.*

### Formula and Step-by-Step Proof

If $y = f(u)$ is differentiable with respect to $u$, and $u = g(x)$ is differentiable with respect to $x$, then the composite function $y = f(g(x))$ is differentiable with respect to $x$, and:

$$
\frac{dy}{dx} = \frac{dy}{du} \cdot \frac{du}{dx} = f'(u) \cdot g'(x) = f'(g(x)) \cdot g'(x)
$$

**Proof (using increments):**
Let $\Delta x$ be a small non-zero change in $x$. Since $u = g(x)$ is differentiable, it is also continuous, so a small change $\Delta x$ produces a corresponding change $\Delta u = g(x + \Delta x) - g(x)$ such that $\Delta u \to 0$ as $\Delta x \to 0$. Similarly, $\Delta u$ produces a change $\Delta y = f(u + \Delta u) - f(u)$.

Assuming $\Delta u \neq 0$, we can multiply and divide the average rate of change $\frac{\Delta y}{\Delta x}$ by $\Delta u$:

$$
\frac{\Delta y}{\Delta x} = \frac{\Delta y}{\Delta u} \cdot \frac{\Delta u}{\Delta x}
$$

Taking the limit as $\Delta x \to 0$ (which implies $\Delta u \to 0$):

$$
\frac{dy}{dx} = \lim_{\Delta x \to 0} \frac{\Delta y}{\Delta x} = \left(\lim_{\Delta u \to 0} \frac{\Delta y}{\Delta u}\right) \cdot \left(\lim_{\Delta x \to 0} \frac{\Delta u}{\Delta x}\right) = \frac{dy}{du} \cdot \frac{du}{dx} = f'(g(x)) \cdot g'(x)
$$

### Extension to Arbitrary Chains

The Chain Rule extends naturally to **any number of nested layers**. For example, if $y = f(u)$, $u = g(v)$, and $v = h(x)$, then:

$$
\frac{dy}{dx} = \frac{dy}{du} \cdot \frac{du}{dv} \cdot \frac{dv}{dx}
$$

```mermaid
flowchart LR
    A["Input: x"] -->|"dv/dx"| B["Inner: v = h(x)"]
    B -->|"du/dv"| C["Middle: u = g(v)"]
    C -->|"dy/du"| D["Outer: y = f(u)"]
```

In general, for a chain of $k$ functions, differentiate the outermost function (keeping everything inside untouched), multiply by the derivative of the next inner layer, and continue until you reach $x$.

---

### Example 1: Differentiating a Trigonometric-Logarithmic Composite Function

Find $\frac{d}{dx}\left[\tan(\log x)\right]$ (where $\log x$ denotes the natural logarithm $\log_e x$).

**Idea / Strategy:** Identify the outer function $\tan(u)$ and the inner function $u = \log x$, then apply the two-layer Chain Rule.

**Domain / Edge-Case Check:** For $\log x$ to be defined in $\mathbb{R}$, we require $x > 0$. Additionally, for $\tan(\log x)$ to be defined and differentiable, $\log x \neq (2k + 1)\frac{\pi}{2}$ for any integer $k$.

**Step 1:** Let $y = \tan u$, where $u = \log x$.

**Step 2:** Differentiate the outer function with respect to $u$ and the inner function with respect to $x$:

$$
\frac{dy}{du} = \sec^2 u, \qquad \frac{du}{dx} = \frac{1}{x}
$$

**Step 3:** Multiply using the Chain Rule and substitute $u = \log x$ back:

$$
\frac{d}{dx}\left[\tan(\log x)\right] = \sec^2(\log x) \cdot \frac{1}{x} = \frac{\sec^2(\log x)}{x}
$$

---

### Example 2: Differentiating a Sine of a Quadratic Function

Find $\frac{d}{dx}\left[\sin(x^2)\right]$.

**Idea / Strategy:** Treat $\sin(u)$ as the outer layer and $u = x^2$ as the inner layer.

**Domain / Edge-Case Check:** Both $u = x^2$ and $\sin u$ are differentiable for all $x \in \mathbb{R}$, so the derivative exists everywhere on $\mathbb{R}$.

**Step 1:** Let $y = \sin u$ with $u = x^2$.

**Step 2:** Differentiate each layer:

$$
\frac{dy}{du} = \cos u, \qquad \frac{du}{dx} = 2x
$$

**Step 3:** Multiply the derivatives and substitute $u = x^2$:

$$
\frac{d}{dx}\left[\sin(x^2)\right] = \cos(x^2) \cdot 2x = 2x\cos(x^2)
$$

---

### Example 3: Differentiating a Three-Layer Composite Function

Find $\frac{d}{dx}\left[\log(\sin x^2)\right]$.

**Idea / Strategy:** Peel three nested layers from outside to inside: $\log(\cdot) \to \sin(\cdot) \to x^2$.

**Domain / Edge-Case Check:** For $\log(\sin x^2)$ to be real-valued and differentiable, the argument of the logarithm must be strictly positive, so $\sin(x^2) > 0$.

**Step 1:** Set $y = \log u$, where $u = \sin v$ and $v = x^2$.

**Step 2:** Differentiate each layer with respect to its variable:

$$
\frac{dy}{du} = \frac{1}{u}, \qquad \frac{du}{dv} = \cos v, \qquad \frac{dv}{dx} = 2x
$$

**Step 3:** Multiply all three derivatives using the extended Chain Rule:

$$
\frac{dy}{dx} = \frac{dy}{du} \cdot \frac{du}{dv} \cdot \frac{dv}{dx} = \frac{1}{\sin x^2} \cdot \cos(x^2) \cdot 2x = 2x\cot(x^2)
$$

---

### Example 4: Differentiating a Four-Layer Inverse Trigonometric Composite Function

Find $\frac{d}{dx}\left[\tan^{-1}(\log \sin x^2)\right]$.

**Idea / Strategy:** Notice that the inner three layers match Example 3! Introduce one more outer layer $\tan^{-1}(\cdot)$ and chain all four derivatives together.

**Domain / Edge-Case Check:** We still require $\sin(x^2) > 0$ so that $\log(\sin x^2)$ is defined. Since $\frac{d}{dw}(\tan^{-1} w) = \frac{1}{1 + w^2}$ for all $w \in \mathbb{R}$, no extra restriction is introduced by $\tan^{-1}$.

**Step 1:** Identify the four layers from outside to inside:
1. $y = \tan^{-1}(w)$ with $\frac{dy}{dw} = \frac{1}{1 + w^2}$
2. $w = \log u$ with $\frac{dw}{du} = \frac{1}{u}$
3. $u = \sin v$ with $\frac{du}{dv} = \cos v$
4. $v = x^2$ with $\frac{dv}{dx} = 2x$

**Step 2:** Multiply all four derivatives together and substitute back $w = \log \sin x^2$, $u = \sin x^2$, and $v = x^2$:

$$
\frac{d}{dx}\left[\tan^{-1}(\log \sin x^2)\right] = \frac{1}{1 + (\log \sin x^2)^2} \cdot \frac{1}{\sin x^2} \cdot \cos(x^2) \cdot 2x
$$

**Step 3:** Write in compact form:

$$
\frac{d}{dx}\left[\tan^{-1}(\log \sin x^2)\right] = \frac{2x\cot(x^2)}{1 + (\log \sin x^2)^2}
$$

---

## Logarithmic Differentiation

Suppose you need to differentiate a product of ten terms, a messy fraction of powers and roots, or an expression where **both the base and the exponent contain $x$**, such as $y = [f(x)]^{g(x)}$. The standard Power Rule $\frac{d}{dx}(x^n) = nx^{n-1}$ fails because the exponent is not constant, and the Exponential Rule $\frac{d}{dx}(a^x) = a^x \ln a$ fails because the base is not constant.

![Graphs of logarithmic functions including the natural logarithm](content/jee/mathematics/fundamentals-of-mathematics-fom/assets/log-functions-unity.webp)
*Figure: Graphs of logarithmic functions, including the natural logarithm used to turn products and variable powers into sums and products.*

### When to Use It and Derivation

According to our source, **Logarithmic Differentiation** is convenient whenever we want to differentiate:
1. A function that is the **product or quotient of a number of functions**.
2. A function of the form $y = [f(x)]^{g(x)}$, where $f$ and $g$ are both derivable functions (with $f(x) > 0$).

**Step-by-step derivation for $y = [f(x)]^{g(x)}$:**

**Step 1:** Take the natural logarithm on both sides (assuming $f(x) > 0$, so $y > 0$):

$$
\ln y = \ln\left([f(x)]^{g(x)}\right) = g(x) \cdot \ln f(x)
$$

**Step 2:** Differentiate both sides with respect to $x$. On the left-hand side, use the Chain Rule on $\ln y$; on the right-hand side, use the Product Rule and Chain Rule:

$$
\frac{1}{y}\frac{dy}{dx} = g'(x)\ln f(x) + g(x) \cdot \frac{f'(x)}{f(x)}
$$

**Step 3:** Multiply both sides by $y = [f(x)]^{g(x)}$:

$$
\frac{dy}{dx} = [f(x)]^{g(x)}\left[g'(x)\ln f(x) + g(x)\frac{f'(x)}{f(x)}\right]
$$

For a product/quotient like $y = \frac{u_1(x) u_2(x)}{v_1(x) v_2(x)}$, taking $\ln$ gives $\ln y = \ln u_1 + \ln u_2 - \ln v_1 - \ln v_2$, so differentiating yields:

$$
\frac{1}{y}\frac{dy}{dx} = \frac{u_1'}{u_1} + \frac{u_2'}{u_2} - \frac{v_1'}{v_1} - \frac{v_2'}{v_2}
$$

---

### Example 5: Differentiating $x^x$ Using Logarithmic Differentiation

Find $\frac{d}{dx}(x^x)$ for $x > 0$.

**Idea / Strategy:** Both the base $x$ and exponent $x$ vary, so take $\ln$ on both sides first to bring the exponent down.

**Domain / Edge-Case Check:** We require $x > 0$ so that $\ln x$ is real-valued and $x^x$ is well-defined and differentiable.

**Step 1:** Let $y = x^x$. Take the natural logarithm of both sides:

$$
\ln y = \ln(x^x) = x\ln x
$$

**Step 2:** Differentiate both sides with respect to $x$ using the Chain Rule on the left and the Product Rule on the right:

$$
\frac{1}{y}\frac{dy}{dx} = 1 \cdot \ln x + x \cdot \frac{1}{x} = \ln x + 1
$$

**Step 3:** Multiply by $y = x^x$:

$$
\frac{dy}{dx} = x^x(\ln x + 1)
$$

---

### Example 6: Finding the Equation of a Tangent Line Using Slope and Point

Find the equation of the tangent to a curve at $x = 1$ given that at $x = 1$ the $y$-coordinate is $y = 1 + 1 = 2$ and the slope of the tangent at $x = 1$ is $m = 1 + e$.

**Idea / Strategy:** The derivative $\frac{dy}{dx}$ evaluated at a point gives the slope $m$ of the tangent line at that point. Once we have the point $(x_1, y_1)$ and slope $m$, we use the point-slope form of a line.

**Step 1:** Identify the point of tangency and the slope:
- At $x_1 = 1$, we have $y_1 = 1 + 1 = 2$, so the point is $(1, 2)$.
- The slope of the tangent at $x = 1$ is $m = 1 + e$.

**Step 2:** Apply the point-slope form $y - y_1 = m(x - x_1)$:

$$
y - 2 = (1 + e)(x - 1)
$$

**Step 3:** Expand the right-hand side and isolate $y$:

$$
y - 2 = x - 1 + ex - e
$$

$$
y = x - 1 + 2 + ex - e
$$

$$
y = x(1 + e) + (1 - e)
$$

---

### Example 7: Differentiating a Product of $n$ Linear Factors at $x = 0$

If $f(x) = (x+1)(x+2)(x+3)\dots(x+n)$, then $f'(0)$ is equal to:
(A) $n!$
(B) $\frac{n(n+1)}{2}$
(C) $(n!)(\ln n!)$
(D) $n!\left(1 + \frac{1}{2} + \frac{1}{3} + \frac{1}{4} + \dots + \frac{1}{n}\right)$

**Idea / Strategy:** Multiplying $n$ brackets directly is tedious, and the $n$-fold Product Rule is cumbersome. Taking the natural logarithm converts the $n$-term product into a simple sum of $n$ logarithms.

**Domain / Edge-Case Check:** Near $x = 0$ (specifically for $x > -1$), every factor $(x + k)$ for $k = 1, 2, \dots, n$ is strictly positive, so $\ln f(x)$ is well-defined and differentiable at $x = 0$.

**Step 1:** Take the natural logarithm of both sides:

$$
\ln(f(x)) = \ln(x+1) + \ln(x+2) + \ln(x+3) + \dots + \ln(x+n)
$$

**Step 2:** Differentiate both sides with respect to $x$ using the Chain Rule on $\ln(f(x))$:

$$
\frac{f'(x)}{f(x)} = \frac{1}{x+1} + \frac{1}{x+2} + \frac{1}{x+3} + \dots + \frac{1}{x+n}
$$

**Step 3:** Substitute $x = 0$. First compute $f(0)$:

$$
f(0) = (1)(2)(3)\dots(n) = n!
$$

**Step 4:** Multiply both sides by $f(0) = n!$:

$$
f'(0) = n!\left(1 + \frac{1}{2} + \frac{1}{3} + \dots + \frac{1}{n}\right)
$$

Hence, the correct option is **(D)**.

---

### Example 8: Differentiating an Infinite Power Tower

If $y = (\sin x)^{(\sin x)^{(\sin x)\dots\infty}}$, find $\frac{dy}{dx}$.

**Idea / Strategy:** An infinite power tower repeats itself, so the exponent above the base $\sin x$ is identical to $y$ itself. Rewrite the infinite expression as $y = (\sin x)^y$ and then apply Logarithmic Differentiation.

**Domain / Edge-Case Check:** We require $\sin x > 0$ so that $\ln(\sin x)$ is defined, and $1 - y\ln(\sin x) \neq 0$ for $\frac{dy}{dx}$ to be finite.

**Step 1:** Use the self-similarity of the infinite tower to rewrite:

$$
y = (\sin x)^y
$$

**Step 2:** Take the natural logarithm on both sides:

$$
\ln y = y\ln(\sin x)
$$

**Step 3:** Differentiate both sides with respect to $x$, using the Chain Rule on $\ln y$ and the Product Rule + Chain Rule on $y\ln(\sin x)$:

$$
\frac{1}{y}\frac{dy}{dx} = \frac{dy}{dx}\ln(\sin x) + y \cdot \frac{\cos x}{\sin x}
$$

$$
\frac{1}{y}\frac{dy}{dx} = \frac{dy}{dx}\ln(\sin x) + y\cot x
$$

**Step 4:** Group all $\frac{dy}{dx}$ terms on the left-hand side:

$$
\frac{dy}{dx}\left(\frac{1}{y} - \ln(\sin x)\right) = y\cot x
$$

$$
\frac{dy}{dx}\left(\frac{1 - y\ln(\sin x)}{y}\right) = y\cot x
$$

**Step 5:** Solve for $\frac{dy}{dx}$:

$$
\frac{dy}{dx} = \frac{y^2\cot x}{1 - y\ln(\sin x)}
$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Two-layer Chain Rule | $\frac{dy}{dx} = \frac{dy}{du} \cdot \frac{du}{dx} = f'(g(x))g'(x)$ | $g$ differentiable at $x$; $f$ differentiable at $g(x)$ |
| Multi-layer Chain Rule | $\frac{dy}{dx} = \frac{dy}{du} \cdot \frac{du}{dv} \cdot \frac{dv}{dx}$ | Each function differentiable at its respective point |
| Derivative of $\ln y$ w.r.t. $x$ | $\frac{d}{dx}(\ln y) = \frac{1}{y}\frac{dy}{dx}$ | $y > 0$ and $y$ differentiable |
| Variable-base, variable-power | $\frac{d}{dx}\left([f(x)]^{g(x)}\right) = [f(x)]^{g(x)}\left[g'(x)\ln f(x) + g(x)\frac{f'(x)}{f(x)}\right]$ | $f(x) > 0$; $f, g$ differentiable |
| Derivative of $x^x$ | $\frac{d}{dx}(x^x) = x^x(\ln x + 1)$ | $x > 0$ |

---

## Common Mistakes and JEE Traps

| Mistake (Wrong) | Why It Is Wrong | Correct Approach |
| :--- | :--- | :--- |
| $\frac{d}{dx}[\sin(x^2)] = \cos(x^2)$ | Forgot to multiply by the derivative of the inner function $x^2$. | Multiply by $\frac{d}{dx}(x^2) = 2x$ to get $2x\cos(x^2)$. |
| $\frac{d}{dx}(x^x) = x \cdot x^{x-1} = x^x$ | Treated the variable exponent $x$ as a constant in the Power Rule. | Take $\ln$ first: $\ln y = x\ln x \Rightarrow \frac{dy}{dx} = x^x(\ln x + 1)$. |
| $\frac{d}{dx}\left[\ln f(x)\right] = \frac{1}{f(x)}$ | Stopped after differentiating $\ln(\cdot)$ without chaining $f'(x)$. | Always chain the inner derivative: $\frac{f'(x)}{f(x)}$. |
| Applying $\ln y$ when $y$ is a sum, e.g., $y = x^x + (\sin x)^x$ | $\ln(A + B) \neq \ln A + \ln B$; taking $\ln$ of a sum does not split it. | Let $u = x^x$ and $v = (\sin x)^x$, differentiate each separately via $\ln$, then add $\frac{dy}{dx} = \frac{du}{dx} + \frac{dv}{dx}$. |

---

## Quick Check (Try It Yourself)

1. Find $\frac{d}{dx}\left[\cos(\ln x)\right]$ for $x > 0$.

<details>
<summary>Show Answer & Explanation</summary>

Apply the Chain Rule with outer function $\cos u$ and inner function $u = \ln x$:

$$\frac{d}{dx}\left[\cos(\ln x)\right] = -\sin(\ln x) \cdot \frac{d}{dx}(\ln x) = -\frac{\sin(\ln x)}{x}$$

</details>

2. Find $\frac{dy}{dx}$ for $y = \left(\frac{1}{x}\right)^x$ ($x > 0$) and evaluate $\frac{dy}{dx}$ at $x = 1$.

<details>
<summary>Show Answer & Explanation</summary>

Take the natural logarithm on both sides:

$$\ln y = x\ln\left(\frac{1}{x}\right) = -x\ln x$$

Differentiate both sides with respect to $x$:

$$\frac{1}{y}\frac{dy}{dx} = -(1 \cdot \ln x + x \cdot \frac{1}{x}) = -(1 + \ln x)$$

$$\frac{dy}{dx} = -y(1 + \ln x) = -\left(\frac{1}{x}\right)^x (1 + \ln x)$$

At $x = 1$, $y = 1^1 = 1$ and $\ln 1 = 0$, so:

$$\left.\frac{dy}{dx}\right|_{x=1} = -1(1 + 0) = -1$$

</details>

3. Using Logarithmic Differentiation, find $\frac{d}{dx}\left[(x+1)(x+2)(x+3)\right]$ at $x = 0$.

<details>
<summary>Show Answer & Explanation</summary>

Let $f(x) = (x+1)(x+2)(x+3)$. Taking the natural logarithm near $x = 0$:

$$\ln f(x) = \ln(x+1) + \ln(x+2) + \ln(x+3)$$

Differentiating both sides with respect to $x$:

$$\frac{f'(x)}{f(x)} = \frac{1}{x+1} + \frac{1}{x+2} + \frac{1}{x+3}$$

At $x = 0$, $f(0) = 1 \cdot 2 \cdot 3 = 6$, so:

$$
f'(0) = 6\left(1 + \frac{1}{2} + \frac{1}{3}\right) = 6\left(\frac{11}{6}\right) = 11
$$

</details>

