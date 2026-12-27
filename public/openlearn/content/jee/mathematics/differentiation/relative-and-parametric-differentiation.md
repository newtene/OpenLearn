# Differentiation with Respect to Another Function and Parametric Form

## Introduction

In basic calculus, you almost always differentiate a function $y = f(x)$ with respect to the independent variable $x$. However, in physics, geometry, and JEE Mathematics, two variables $y$ and $z$ (or $x$ and $y$) often depend on a **common third variable**, or you may want to know how fast one function changes directly compared to another function.

Think of two runners on a track whose positions at time $t$ are $x(t)$ and $y(t)$. Instead of asking how fast runner $y$ moves per second, you might ask: *how many meters does runner $y$ cover for every meter runner $x$ covers?* That ratio of rates is the core idea behind both **differentiation with respect to another function** and **parametric differentiation**.

**Prerequisites:** You should be comfortable with standard derivatives (polynomials, trigonometric, inverse trigonometric, exponential, and logarithmic functions), the Chain Rule, Product Rule, Quotient Rule, and logarithmic differentiation.

---

## Derivative of a Function with Respect to Another Function

Suppose $y = f(x)$ and $z = g(x)$ are both differentiable functions of $x$, with $g'(x) \neq 0$. We want to find $\frac{dy}{dz}$, the derivative of $f(x)$ with respect to $g(x)$.

![Diagram illustrating the Chain Rule connecting nested functions and their derivatives](assets/chain-rule.webp)
*Figure: The Chain Rule links the rate of change between two functions through their common independent variable.*

### Formula and Derivation

By the Chain Rule, we can link the rate of change of $y$ with respect to $z$ through the common variable $x$:

$$
\frac{dy}{dz} = \frac{dy}{dx} \cdot \frac{dx}{dz}
$$

Since $z = g(x)$ is differentiable and $g'(x) \neq 0$, we have $\frac{dx}{dz} = \frac{1}{dz/dx} = \frac{1}{g'(x)}$. Substituting this gives:

$$
\frac{dy}{dz} = \frac{f'(x)}{g'(x)}
$$

In words:

$$
\text{Differential coefficient of } f(x) \text{ w.r.t. } g(x) = \frac{\text{Derivative of } f(x) \text{ w.r.t. } x}{\text{Derivative of } g(x) \text{ w.r.t. } x}
$$

### Example 1: Differentiating $\sin x$ with Respect to $x^3$

Differentiate $\sin x$ with respect to $x^3$.

**Idea / Strategy:** Let $y = \sin x$ and $z = x^3$. Differentiate both separately with respect to $x$, then take their ratio $\frac{dy}{dz} = \frac{dy/dx}{dz/dx}$.

**Step 1:** Differentiate $y$ with respect to $x$.

$$
\frac{dy}{dx} = \frac{d}{dx}(\sin x) = \cos x
$$

**Step 2:** Differentiate $z$ with respect to $x$.

$$
\frac{dz}{dx} = \frac{d}{dx}(x^3) = 3x^2
$$

**Step 3:** Divide $\frac{dy}{dx}$ by $\frac{dz}{dx}$ (valid for $x \neq 0$ so the denominator is non-zero).

$$
\frac{d(\sin x)}{d(x^3)} = \frac{\cos x}{3x^2}
$$

### Example 2: Differentiating $x^x$ with Respect to $\cos x$

Find the differentiation of $x^x$ with respect to $\cos x$.

**Idea / Strategy:** Since $x^x$ has a variable in both the base and the exponent, use logarithmic differentiation to find $\frac{d}{dx}(x^x)$ first (requiring $x > 0$), then divide by $\frac{d}{dx}(\cos x)$.

**Step 1:** Let $y = x^x$ ($x > 0$). Take the natural logarithm on both sides.

$$
\ln y = x \ln x
$$

**Step 2:** Differentiate both sides with respect to $x$ using the Product Rule.

$$
\frac{1}{y}\frac{dy}{dx} = (1)\ln x + x\left(\frac{1}{x}\right) = \ln x + 1
$$

$$
\frac{dy}{dx} = x^x(\ln x + 1)
$$

**Step 3:** Let $z = \cos x$ and differentiate with respect to $x$.

$$
\frac{dz}{dx} = -\sin x
$$

**Step 4:** Form the ratio (valid for $x > 0$ and $\sin x \neq 0$, i.e., $x \neq n\pi$ for positive integers $n$).

$$
\frac{d(x^x)}{d(\cos x)} = \frac{x^x(\ln x + 1)}{-\sin x} = -\frac{x^x(\ln x + 1)}{\sin x}
$$

### Example 3: Differentiating $\sin^{-1} x$ with Respect to $e^x$

Differentiate $\sin^{-1} x$ with respect to $e^x$.

**Idea / Strategy:** Compute the standard derivatives of $\sin^{-1} x$ and $e^x$ with respect to $x$ on the open interval $(-1, 1)$, then divide.

**Step 1:** Differentiate $y = \sin^{-1} x$ with respect to $x$ (for $-1 < x < 1$).

$$
\frac{dy}{dx} = \frac{1}{\sqrt{1 - x^2}}
$$

**Step 2:** Differentiate $z = e^x$ with respect to $x$.

$$
\frac{dz}{dx} = e^x
$$

**Step 3:** Divide $\frac{dy}{dx}$ by $\frac{dz}{dx}$ (since $e^x > 0$ everywhere, the denominator never vanishes).

$$
\frac{d(\sin^{-1} x)}{d(e^x)} = \frac{\frac{1}{\sqrt{1 - x^2}}}{e^x} = \frac{1}{e^x\sqrt{1 - x^2}}, \quad -1 < x < 1
$$

### Example 4: Differentiating $e^{\sin^{-1} x}$ with Respect to $e^{-\cos^{-1} x}$

Differentiate $e^{\sin^{-1} x}$ with respect to $e^{-\cos^{-1} x}$.

**Idea / Strategy:** You can either differentiate both functions with respect to $x$ and simplify using $\sin^{-1} x + \cos^{-1} x = \frac{\pi}{2}$, or substitute the identity *before* differentiating to turn the problem into differentiating a constant multiple of $z$.

#### Method 1: Direct Ratio of Derivatives

**Step 1:** For $-1 < x < 1$, differentiate $y = e^{\sin^{-1} x}$ with respect to $x$.

$$
\frac{dy}{dx} = e^{\sin^{-1} x} \cdot \frac{1}{\sqrt{1 - x^2}}
$$

**Step 2:** Differentiate $z = e^{-\cos^{-1} x}$ with respect to $x$.

$$
\frac{dz}{dx} = e^{-\cos^{-1} x} \cdot \left(-\left(-\frac{1}{\sqrt{1 - x^2}}\right)\right) = \frac{e^{-\cos^{-1} x}}{\sqrt{1 - x^2}}
$$

**Step 3:** Divide $\frac{dy}{dx}$ by $\frac{dz}{dx}$. The $\frac{1}{\sqrt{1 - x^2}}$ factors cancel cleanly:

$$
\frac{d\left(e^{\sin^{-1} x}\right)}{d\left(e^{-\cos^{-1} x}\right)} = \frac{e^{\sin^{-1} x}}{e^{-\cos^{-1} x}} = e^{\sin^{-1} x + \cos^{-1} x}
$$

**Step 4:** Apply the inverse trigonometric identity $\sin^{-1} x + \cos^{-1} x = \frac{\pi}{2}$ for $x \in [-1, 1]$.

$$
\frac{d\left(e^{\sin^{-1} x}\right)}{d\left(e^{-\cos^{-1} x}\right)} = e^{\pi/2}
$$

#### Method 2: Algebraic Simplification First (Alternate Method)

Using $\sin^{-1} x = \frac{\pi}{2} - \cos^{-1} x$, rewrite the numerator function directly in terms of $e^{-\cos^{-1} x}$:

$$
e^{\sin^{-1} x} = e^{\frac{\pi}{2} - \cos^{-1} x} = e^{\pi/2} \cdot e^{-\cos^{-1} x}
$$

Since $e^{\pi/2}$ is a constant, differentiating with respect to $e^{-\cos^{-1} x}$ gives:

$$
\frac{d\left(e^{\pi/2} \cdot e^{-\cos^{-1} x}\right)}{d\left(e^{-\cos^{-1} x}\right)} = e^{\pi/2} \cdot 1 = e^{\pi/2}
$$

### Example 5: Composite Functions Evaluated at a Point (JEE Level)

Differentiate $f(\tan x)$ with respect to $g(\sec x)$ at $x = \frac{\pi}{4}$, given that $f'(1) = 3$ and $g'(\sqrt{2}) = 4$.

**Idea / Strategy:** Apply the Chain Rule to both $f(\tan x)$ and $g(\sec x)$ with respect to $x$, take their ratio, and substitute $x = \frac{\pi}{4}$ at the end.

**Step 1:** Differentiate $y = f(\tan x)$ with respect to $x$.

$$
\frac{dy}{dx} = f'(\tan x) \cdot \frac{d}{dx}(\tan x) = f'(\tan x)\sec^2 x
$$

**Step 2:** Differentiate $z = g(\sec x)$ with respect to $x$.

$$
\frac{dz}{dx} = g'(\sec x) \cdot \frac{d}{dx}(\sec x) = g'(\sec x)\sec x \tan x
$$

**Step 3:** Divide to get the general derivative.

$$
\frac{d(f(\tan x))}{d(g(\sec x))} = \frac{f'(\tan x)\sec^2 x}{g'(\sec x)\sec x \tan x}
$$

**Step 4:** Evaluate at $x = \frac{\pi}{4}$. We know $\tan\frac{\pi}{4} = 1$, $\sec\frac{\pi}{4} = \sqrt{2}$, and $\sec^2\frac{\pi}{4} = 2$:

$$
\left.\frac{d(f(\tan x))}{d(g(\sec x))}\right|_{x = \pi/4} = \frac{f'\left(\tan\frac{\pi}{4}\right)\sec^2\frac{\pi}{4}}{g'\left(\sec\frac{\pi}{4}\right)\sec\frac{\pi}{4}\tan\frac{\pi}{4}} = \frac{f'(1) \cdot 2}{g'(\sqrt{2}) \cdot \sqrt{2} \cdot 1}
$$

**Step 5:** Substitute $f'(1) = 3$ and $g'(\sqrt{2}) = 4$.

$$
\frac{3 \cdot 2}{4 \cdot \sqrt{2}} = \frac{6}{4\sqrt{2}} = \frac{3}{2\sqrt{2}}
$$

---

## Parametric Differentiation

Often a curve in the $xy$-plane is described not by a single equation $y = F(x)$, but by expressing both $x$ and $y$ as functions of a third variable $t$ (called the **parameter**):

![A parametric curve shown with its tangent and normal lines at a point](assets/parametric-tangent.webp)
*Figure: Geometrically, the parametric derivative dy/dx gives the slope of the tangent line to a curve defined by x = f(t) and y = g(t).*

$$
x = f(t), \quad y = g(t)
$$

### Formula and Derivation

If $f(t)$ and $g(t)$ are differentiable with respect to $t$ and $f'(t) \neq 0$, then by the Chain Rule:

$$
\frac{dy}{dt} = \frac{dy}{dx} \cdot \frac{dx}{dt}
$$

Dividing both sides by $\frac{dx}{dt} = f'(t) \neq 0$ yields the **parametric derivative formula**:

$$
\frac{dy}{dx} = \frac{dy/dt}{dx/dt} = \frac{g'(t)}{f'(t)}
$$

Notice that this is the exact same structural idea as differentiating $y$ with respect to $x$ when both are functions of $t$.

### Example 6: Rational Parametric Form

If $x = \frac{1 - t^2}{1 + t^2}$ and $y = \frac{2at}{1 + t^2}$, find $\frac{dy}{dx}$.

**Idea / Strategy:** Differentiate both $x$ and $y$ with respect to $t$ using the Quotient Rule, then divide $\frac{dy}{dt}$ by $\frac{dx}{dt}$ (for $t \neq 0$).

**Step 1:** Differentiate $x$ with respect to $t$.

$$
\frac{dx}{dt} = \frac{(1 + t^2)(0 - 2t) - (1 - t^2)(0 + 2t)}{(1 + t^2)^2} = \frac{-2t - 2t^3 - 2t + 2t^3}{(1 + t^2)^2} = \frac{-4t}{(1 + t^2)^2}
$$

**Step 2:** Differentiate $y$ with respect to $t$.

$$
\frac{dy}{dt} = \frac{(1 + t^2)(2a) - 2at(2t)}{(1 + t^2)^2} = \frac{2a + 2at^2 - 4at^2}{(1 + t^2)^2} = \frac{2a(1 - t^2)}{(1 + t^2)^2}
$$

**Step 3:** Compute $\frac{dy}{dx}$ for $t \neq 0$ (since $\frac{dx}{dt} = 0$ at $t = 0$).

$$
\frac{dy}{dx} = \frac{dy/dt}{dx/dt} = \frac{\frac{2a(1 - t^2)}{(1 + t^2)^2}}{\frac{-4t}{(1 + t^2)^2}} = \frac{2a(1 - t^2)}{-4t} = \frac{a(t^2 - 1)}{2t}
$$

### Example 7: Implicitly Defined Parametric Equations (JEE Level)

If $\tan y = \frac{2t}{1 - t^2}$ and $\sin x = \frac{2t}{1 + t^2}$, find $\frac{dy}{dx}$.

**Idea / Strategy:** Differentiate each given equation implicitly with respect to $t$, express $\sec^2 y$ and $\cos x$ back in terms of $t$, and then take the ratio $\frac{dy/dt}{dx/dt}$.

**Step 1:** Differentiate $\tan y = \frac{2t}{1 - t^2}$ with respect to $t$ (for $t \neq \pm 1$).

$$
\sec^2 y \frac{dy}{dt} = \frac{(1 - t^2)(2) - 2t(-2t)}{(1 - t^2)^2} = \frac{2 - 2t^2 + 4t^2}{(1 - t^2)^2} = \frac{2(1 + t^2)}{(1 - t^2)^2}
$$

**Step 2:** Replace $\sec^2 y$ with $1 + \tan^2 y$ to express $\frac{dy}{dt}$ purely in terms of $t$.

$$
1 + \tan^2 y = 1 + \left(\frac{2t}{1 - t^2}\right)^2 = \frac{(1 - t^2)^2 + 4t^2}{(1 - t^2)^2} = \frac{(1 + t^2)^2}{(1 - t^2)^2}
$$

Therefore:

$$
\frac{dy}{dt} = \frac{2(1 + t^2)}{(1 - t^2)^2} \cdot \frac{(1 - t^2)^2}{(1 + t^2)^2} = \frac{2}{1 + t^2}
$$

**Step 3:** Differentiate $\sin x = \frac{2t}{1 + t^2}$ with respect to $t$.

$$
\cos x \frac{dx}{dt} = \frac{(1 + t^2)(2) - 2t(2t)}{(1 + t^2)^2} = \frac{2 + 2t^2 - 4t^2}{(1 + t^2)^2} = \frac{2(1 - t^2)}{(1 + t^2)^2}
$$

**Step 4:** Express $\cos x = \sqrt{1 - \sin^2 x}$ for the principal range where $\cos x > 0$ (and $|t| < 1$ so $1 - t^2 > 0$).

$$
\cos x = \sqrt{1 - \left(\frac{2t}{1 + t^2}\right)^2} = \sqrt{\frac{(1 + t^2)^2 - 4t^2}{(1 + t^2)^2}} = \sqrt{\frac{(1 - t^2)^2}{(1 + t^2)^2}} = \frac{1 - t^2}{1 + t^2}
$$

Dividing by $\cos x$ gives:

$$
\frac{dx}{dt} = \frac{2(1 - t^2)}{(1 + t^2)^2} \cdot \frac{1 + t^2}{1 - t^2} = \frac{2}{1 + t^2}
$$

**Step 5:** Take the ratio $\frac{dy}{dx}$.

$$
\frac{dy}{dx} = \frac{dy/dt}{dx/dt} = \frac{\frac{2}{1 + t^2}}{\frac{2}{1 + t^2}} = 1
$$

*(Note: If $1 - t^2 < 0$, i.e. $|t| > 1$, then $\sqrt{(1-t^2)^2} = t^2 - 1$, which flips the sign of $\cos x$ if $\cos x > 0$ is maintained.)*

---

## Second-Order Parametric Derivatives

Once you find $\frac{dy}{dx}$ as a function of $t$, say $\frac{dy}{dx} = h(t)$, a very common mistake is to write $\frac{d^2y}{dx^2} = \frac{d^2y/dt^2}{d^2x/dt^2}$. **That is wrong!**

### Formula and Derivation

By definition, the second-order derivative $\frac{d^2y}{dx^2}$ is the derivative of $\frac{dy}{dx}$ **with respect to $x$**, not with respect to $t$:

$$
\frac{d^2y}{dx^2} = \frac{d}{dx}\left(\frac{dy}{dx}\right)
$$

Applying the Chain Rule to differentiate with respect to $t$ first:

$$
\frac{d^2y}{dx^2} = \frac{d}{dt}\left(\frac{dy}{dx}\right) \cdot \frac{dt}{dx} = \frac{\frac{d}{dt}\left(\frac{dy}{dx}\right)}{\frac{dx}{dt}}
$$

Alternatively, if you can write $\frac{dy}{dx}$ in terms of $y$ (or $x$) alone, you can differentiate implicitly with respect to $x$.

### Example 8: Second-Order Derivative of a Parametric Parabola

If $x = at^2$ and $y = 2at$ ($a \neq 0$), find $\frac{d^2y}{dx^2}$.

![Diagram of a parabola with a tangent and normal line at a point](content/jee/mathematics/parabola/assets/parabola-tangent-normal.webp)
*Figure: A parabola with its tangent line, illustrating how the slope dy/dx changes along the curve as measured by d^2y/dx^2.*

**Idea / Strategy:** First find $\frac{dy}{dx}$ as a function of $t$. Then either differentiate $\frac{dy}{dx}$ with respect to $t$ and divide by $\frac{dx}{dt}$, or rewrite $\frac{dy}{dx}$ in terms of $y$ and differentiate implicitly with respect to $x$.

#### Method 1: Parametric Chain Rule

**Step 1:** Find $\frac{dx}{dt}$ and $\frac{dy}{dt}$.

$$
\frac{dx}{dt} = 2at, \quad \frac{dy}{dt} = 2a
$$

**Step 2:** Compute $\frac{dy}{dx}$ (for $t \neq 0$).

$$
\frac{dy}{dx} = \frac{dy/dt}{dx/dt} = \frac{2a}{2at} = \frac{1}{t}
$$

**Step 3:** Differentiate $\frac{dy}{dx}$ with respect to $t$, then multiply by $\frac{dt}{dx} = \frac{1}{2at}$.

$$
\frac{d^2y}{dx^2} = \frac{d}{dt}\left(\frac{1}{t}\right) \cdot \frac{1}{dx/dt} = \left(-\frac{1}{t^2}\right) \cdot \frac{1}{2at} = -\frac{1}{2at^3}
$$

#### Method 2: Implicit Differentiation via $y$

From Step 2, since $y = 2at$, we have $t = \frac{y}{2a}$, so:

$$
\frac{dy}{dx} = \frac{2a}{y} \implies y\frac{dy}{dx} = 2a
$$

Differentiating both sides with respect to $x$ using the Product Rule:

$$
y\frac{d^2y}{dx^2} + \left(\frac{dy}{dx}\right)^2 = 0
$$

$$
\frac{d^2y}{dx^2} = -\frac{(dy/dx)^2}{y} = -\frac{(1/t)^2}{2at} = -\frac{1}{2at^3}
$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Derivative of $f(x)$ w.r.t. $g(x)$ | $\frac{dy}{dz} = \frac{f'(x)}{g'(x)}$ | $f, g$ differentiable; $g'(x) \neq 0$ |
| Parametric First Derivative | $\frac{dy}{dx} = \frac{dy/dt}{dx/dt} = \frac{g'(t)}{f'(t)}$ | $x = f(t), y = g(t)$ differentiable; $f'(t) \neq 0$ |
| Parametric Second Derivative | $\frac{d^2y}{dx^2} = \frac{\frac{d}{dt}\left(\frac{dy}{dx}\right)}{\frac{dx}{dt}}$ | $f'(t) \neq 0$ and $\frac{dy}{dx}$ differentiable w.r.t. $t$ |

---

## Common Mistakes and JEE Traps

| Mistake | Wrong Approach | Correct Approach |
| :--- | :--- | :--- |
| **Parametric second derivative** | $\frac{d^2y}{dx^2} = \frac{d^2y/dt^2}{d^2x/dt^2}$ | $\frac{d^2y}{dx^2} = \frac{\frac{d}{dt}(dy/dx)}{dx/dt}$ (always multiply by $\frac{dt}{dx}$!) |
| **Forgetting $\frac{dt}{dx}$ in $\frac{d^2y}{dx^2}$** | Differentiating $\frac{dy}{dx}$ w.r.t. $t$ and stopping there | Divide by $\frac{dx}{dt}$ after differentiating w.r.t. $t$ |
| **Ignoring domain / sign of $\sqrt{(\dots)^2}$** | Writing $\sqrt{(1-t^2)^2} = 1 - t^2$ for all $t$ | Check the sign: $\sqrt{(1-t^2)^2} = \lvert 1 - t^2 \rvert$, which equals $1 - t^2$ only when $\lvert t \rvert \le 1$ |
| **Treating $g(x)$ as a constant** | Differentiating $f(x)$ w.r.t. $x$ instead of $g(x)$ | Always divide by $g'(x)$ when differentiating $f(x)$ w.r.t. $g(x)$ |

---

## Quick Check (Try It Yourself)

### Question 1
Differentiate $\ln x$ with respect to $\sqrt{x}$ for $x > 0$.

<details>
<summary>Show Answer & Explanation</summary>

Let $y = \ln x$ and $z = \sqrt{x}$. Then $\frac{dy}{dx} = \frac{1}{x}$ and $\frac{dz}{dx} = \frac{1}{2\sqrt{x}}$.

$$
\frac{dy}{dz} = \frac{1/x}{1/(2\sqrt{x})} = \frac{2\sqrt{x}}{x} = \frac{2}{\sqrt{x}}
$$

</details>

### Question 2
If $x = a\cos t$ and $y = b\sin t$, find $\frac{dy}{dx}$ at $t = \frac{\pi}{4}$ (for $a \neq 0$).

<details>
<summary>Show Answer & Explanation</summary>

We have $\frac{dx}{dt} = -a\sin t$ and $\frac{dy}{dt} = b\cos t$.

$$
\frac{dy}{dx} = \frac{b\cos t}{-a\sin t} = -\frac{b}{a}\cot t
$$

At $t = \frac{\pi}{4}$, $\cot\frac{\pi}{4} = 1$, so:

$$
\left.\frac{dy}{dx}\right|_{t = \pi/4} = -\frac{b}{a}
$$

</details>

### Question 3
If $x = t^2$ and $y = t^3$, find $\frac{d^2y}{dx^2}$ at $t = 1$.

<details>
<summary>Show Answer & Explanation</summary>

First, $\frac{dx}{dt} = 2t$ and $\frac{dy}{dt} = 3t^2$, so for $t \neq 0$:

$$\frac{dy}{dx} = \frac{3t^2}{2t} = \frac{3}{2}t$$

Now differentiate $\frac{dy}{dx}$ with respect to $t$ and divide by $\frac{dx}{dt}$:

$$\frac{d^2y}{dx^2} = \frac{\frac{d}{dt}\left(\frac{3}{2}t\right)}{2t} = \frac{3/2}{2t} = \frac{3}{4t}$$

At $t = 1$, $\frac{d^2y}{dx^2} = \frac{3}{4}$.

</details>

