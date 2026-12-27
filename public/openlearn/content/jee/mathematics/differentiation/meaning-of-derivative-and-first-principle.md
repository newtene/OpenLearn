# Meaning of Derivative and First Principle

## Introduction

Calculus is the mathematics of change. Whether we are tracking the velocity of a projectile at a specific instant, the rate at which a chemical reaction proceeds, or the steepness of a curve at a single point, we need a precise way to measure how fast one quantity changes with respect to another.

Think of driving a car from one city to another: your **average speed** over the whole trip is total distance divided by total time, but your **speedometer** tells you how fast you are moving at *this exact instant*. The **derivative** is the mathematical tool that turns average change over an interval into instantaneous change at a point.

**Prerequisites:** Before starting this lesson, you should be comfortable with:
- Functions and their graphs ($y = f(x)$)
- Limits, especially indeterminate forms of type $\frac{0}{0}$ and standard limits such as $\lim_{h \to 0} \frac{\sin h}{h} = 1$ and $\lim_{h \to 0} \frac{a^h - 1}{h} = \ln a$
- Slope of a straight line passing through two points $(x_1, y_1)$ and $(x_2, y_2)$

---

## Average Rate of Change vs. Instantaneous Rate of Change

Suppose $y = f(x)$ is a function. If the input $x$ changes by a small increment $\Delta x$ (so the new input is $x + \Delta x$), the output $y$ changes by a corresponding increment $\Delta y$:

$$
y + \Delta y = f(x + \Delta x)
$$

Subtracting $y = f(x)$ gives the net change in $y$:

$$
\Delta y = f(x + \Delta x) - f(x)
$$

Dividing the change in $y$ by the change in $x$ gives the **average rate of change** of the function over the interval from $x$ to $x + \Delta x$:

$$
\frac{\Delta y}{\Delta x} = \frac{f(x + \Delta x) - f(x)}{\Delta x}
$$

To find the **instantaneous rate of change** right at $x$, we shrink the interval $\Delta x$ closer and closer to $0$. Taking the limit as $\Delta x \to 0$ defines the **derivative** $\frac{dy}{dx}$:

$$
\frac{dy}{dx} = \lim_{\Delta x \to 0} \frac{\Delta y}{\Delta x} = \lim_{\Delta x \to 0} \frac{f(x + \Delta x) - f(x)}{\Delta x}
$$

### Physical Meaning

In physics and applied problems, $\frac{dy}{dx}$ denotes the **instantaneous rate of change** of the function $y = f(x)$ with respect to $x$. For example, if $S$ is displacement and $t$ is time, then $\frac{dS}{dt}$ is the instantaneous velocity at time $t$.

### Geometrical Meaning

On the graph of $y = f(x)$, the ratio $\frac{f(x + \Delta x) - f(x)}{\Delta x}$ is the slope of the **secant line** joining the two points $P(x, f(x))$ and $Q(x + \Delta x, f(x + \Delta x))$.

![Graph of a smooth curve with a straight tangent line touching it at a single point.](content/jee/mathematics/application-of-derivatives-aod/assets/tangent-calculus.webp)
*Figure: Geometrical meaning of the derivative: the tangent line to $y = f(x)$ at a point has slope equal to $\frac{dy}{dx}$.*

![Diagram showing secant lines approaching a tangent line on a curve as the second point approaches the first.](assets/lim-secant.webp)
*Figure: As the increment $\Delta x$ approaches zero, the secant line rotates into the tangent line at the point on the curve.*

As $\Delta x \to 0$, the point $Q$ slides along the curve toward $P$, and the secant line rotates into the **tangent line** at $P$. Therefore, geometrically, $\frac{dy}{dx}$ denotes the **slope of the tangent** at any point $(x, y)$ on the curve $y = f(x)$.

### Example 1: Comparing Average and Instantaneous Rate of Change for a Quadratic

Find the average rate of change of $f(x) = x^2$ on the interval $[x, x + \Delta x]$, and then find its instantaneous rate of change $\frac{dy}{dx}$ at $x = 3$.

**Idea / Strategy:** Compute $\frac{\Delta y}{\Delta x} = \frac{f(x + \Delta x) - f(x)}{\Delta x}$ algebraically, cancel $\Delta x \neq 0$, and then take the limit $\Delta x \to 0$ before substituting $x = 3$.

**Step 1: Compute the change $\Delta y$**

$$
\Delta y = f(x + \Delta x) - f(x) = (x + \Delta x)^2 - x^2 = x^2 + 2x\Delta x + (\Delta x)^2 - x^2 = 2x\Delta x + (\Delta x)^2
$$

**Step 2: Find the average rate of change**

For $\Delta x \neq 0$:

$$
\frac{\Delta y}{\Delta x} = \frac{2x\Delta x + (\Delta x)^2}{\Delta x} = 2x + \Delta x
$$

**Step 3: Take the limit as $\Delta x \to 0$**

$$
\frac{dy}{dx} = \lim_{\Delta x \to 0} (2x + \Delta x) = 2x
$$

**Step 4: Evaluate at $x = 3$**

$$
\left.\frac{dy}{dx}\right|_{x=3} = 2(3) = 6
$$

**Domain / Edge-Case Check:** During Step 2, dividing by $\Delta x$ is valid because $\Delta x \to 0$ means $\Delta x$ approaches $0$ without equalling $0$.

---

## Derivative Notations

If $y = f(x)$, several standard notations are used interchangeably in mathematics and physics:

| Order / Type | Equivalent Symbols | Meaning |
| :--- | :--- | :--- |
| First-order derivative | $\frac{dy}{dx} = Dy = f'(x) = y_1 = y'$ | Derivative of $y = f(x)$ with respect to $x$ |
| Second-order derivative | $f''(x) = \frac{d}{dx}(f'(x)) = \frac{d}{dx}\left(\frac{dy}{dx}\right) = \frac{d^2y}{dx^2} = y_2 = D^2y$ | Derivative of the first derivative with respect to $x$ |
| Derivative at a specific point | $f'(a)$ or $\left.\frac{dy}{dx}\right|_{x=a}$ | Value of $f'(x)$ evaluated at $x = a$ |
| Time derivative (dot notation) | $\dot{S} = \frac{dS}{dt}$, $\dot{\theta} = \frac{d\theta}{dt}$ | Derivative with respect to time $t$ |

In general, $n$-th order derivatives are written as $\frac{d^n y}{dx^n}$, $D^n y$, or $y_n$.

### Example 2: Using Operator Notation $D(y)$

If $D(y)$ denotes the derivative of $y$ with respect to $x$, find:
1. $D(e^\pi)$ and $D(x^e)$
2. $D\left(\frac{1}{\sin x}\right)$
3. $D\left(\frac{\sin 2x}{1 + \cos 2x}\right)$
4. $D\left(\left(\frac{x^a}{x^b}\right)^{a+b} \left(\frac{x^b}{x^c}\right)^{b+c} \left(\frac{x^c}{x^a}\right)^{c+a}\right)$

**Idea / Strategy:** Identify constants carefully (such as $e^\pi$), and simplify algebraic or trigonometric expressions *before* differentiating.

**Part 1:** $e^\pi$ is a constant (it does not depend on $x$), whereas $x^e$ is a power function with constant exponent $e$:

$$
D(e^\pi) = 0, \qquad D(x^e) = e x^{e - 1}
$$

*(Domain check: $x > 0$ for $x^e$ to be real-valued for irrational $e$.)*

**Part 2:** Rewrite $\frac{1}{\sin x} = \csc x$ for $\sin x \neq 0$:

$$
D\left(\frac{1}{\sin x}\right) = D(\csc x) = -\csc x \cot x
$$

**Part 3:** Simplify using double-angle identities $\sin 2x = 2\sin x \cos x$ and $1 + \cos 2x = 2\cos^2 x$ (where $\cos x \neq 0$):

$$
\frac{\sin 2x}{1 + \cos 2x} = \frac{2\sin x \cos x}{2\cos^2 x} = \tan x
$$

Differentiating gives:

$$
D\left(\frac{\sin 2x}{1 + \cos 2x}\right) = D(\tan x) = \sec^2 x
$$

**Part 4:** Simplify the exponent expression first for $x > 0$:

$$
y = (x^{a-b})^{a+b} (x^{b-c})^{b+c} (x^{c-a})^{c+a} = x^{(a^2 - b^2) + (b^2 - c^2) + (c^2 - a^2)} = x^0 = 1
$$

Since $y = 1$ is constant:

$$
\frac{dy}{dx} = 0
$$

### Example 3: Second-Order Derivative and Value at a Point

If $f(x) = b e^{ax} + a e^{bx}$, find $f''(0)$. Also, if $y = x + \sin x$, find $\frac{d^2y}{dx^2}$ and the equation of the tangent to the curve $y_1 = f'(x)$ at $x = \frac{\pi}{3}$.

**Idea / Strategy:** Compute the first derivative, differentiate again to get the second derivative, and then substitute the given point.

**Part 1: Finding $f''(0)$ for $f(x) = b e^{ax} + a e^{bx}$**

Differentiating once with respect to $x$:

$$
f'(x) = a b e^{ax} + a b e^{bx}
$$

Differentiating a second time:

$$
f''(x) = a^2 b e^{ax} + a b^2 e^{bx}
$$

Evaluating at $x = 0$ (using $e^0 = 1$):

$$
f''(0) = a^2 b(1) + a b^2(1) = ab(a + b)
$$

**Part 2: Tangent to $y_1 = f'(x)$ for $y = x + \sin x$**

First, find $f'(x)$ and $f''(x)$:

$$
\frac{dy}{dx} = f'(x) = 1 + \cos x \implies \frac{d^2y}{dx^2} = f''(x) = -\sin x
$$

At $x = \frac{\pi}{3}$, the point on the curve $y_1 = 1 + \cos x$ is:

$$
y_1\left(\frac{\pi}{3}\right) = 1 + \cos\frac{\pi}{3} = 1 + \frac{1}{2} = \frac{3}{2}
$$

So the point of tangency is $\left(\frac{\pi}{3}, \frac{3}{2}\right)$. The slope of the tangent to $y_1 = f'(x)$ at $x = \frac{\pi}{3}$ is:

$$
m = f''\left(\frac{\pi}{3}\right) = -\sin\frac{\pi}{3} = -\frac{\sqrt{3}}{2}
$$

Using point-slope form $y - y_0 = m(x - x_0)$:

$$
y - \frac{3}{2} = -\frac{\sqrt{3}}{2}\left(x - \frac{\pi}{3}\right)
$$

---

## Derivative by First Principle (Delta / Ab-Initio Method)

Finding the value of the limit

$$
f'(x) = \lim_{h \to 0} \frac{f(x + h) - f(x)}{h}
$$

(where we write $h$ in place of $\Delta x$) for various functions is called finding the derivative by **first principle**, also known as the **delta method**, **ab-initio method**, or **fundamental definition of calculus**.

**General 4-Step Workflow:**

```mermaid
flowchart TD
    A["1. Write f(x + h) - f(x)"] --> B["2. Form difference quotient (f(x+h) - f(x)) / h"]
    B --> C["3. Simplify (binomial, algebraic, or trig identities) to cancel h"]
    C --> D["4. Take limit as h approaches 0"]
```

### Example 4: Power Function $f(x) = x^n$ ($n \neq 1$) by First Principle

Find the derivative of $f(x) = x^n$ ($n \neq 1$) using the first principle.

**Idea / Strategy:** Factor out $x^n$ so the numerator becomes $\left(1 + \frac{h}{x}\right)^n - 1$, then apply the binomial expansion for $(1 + u)^n$ as $u = \frac{h}{x} \to 0$.

**Step 1: Set up the first-principle limit**

$$
f'(x) = \lim_{h \to 0} \frac{f(x + h) - f(x)}{h} = \lim_{h \to 0} \frac{(x + h)^n - x^n}{h}
$$

**Step 2: Factor out $x^n$ (for $x \neq 0$)**

$$
f'(x) = \lim_{h \to 0} \frac{x^n \left[\left(1 + \frac{h}{x}\right)^n - 1\right]}{h}
$$

**Step 3: Apply the binomial expansion**

Since $\left|\frac{h}{x}\right| < 1$ as $h \to 0$, expand $\left(1 + \frac{h}{x}\right)^n = 1 + n\frac{h}{x} + \frac{n(n-1)}{2!}\frac{h^2}{x^2} + \cdots$:

$$
f'(x) = \lim_{h \to 0} \frac{x^n \left[1 + \frac{nh}{x} + \frac{n(n-1)h^2}{2!x^2} + \cdots - 1\right]}{h}
$$

Cancel $1 - 1$ and divide every term by $h$:

$$
f'(x) = \lim_{h \to 0} x^n \left[\frac{n}{x} + h\left(\frac{n(n-1)}{2!x^2} + \cdots\right)\right]
$$

**Step 4: Evaluate the limit as $h \to 0$**

All terms containing $h$ vanish as $h \to 0$, leaving:

$$
f'(x) = x^n \left(\frac{n}{x}\right) = n x^{n - 1}
$$

**Domain / Edge-Case Check:** Factoring out $x^n$ and dividing by $x$ assumes $x \neq 0$. At $x = 0$, the formula $n x^{n-1}$ still holds for $n > 1$ (giving $0$), whereas for $n < 1$ the derivative at $x = 0$ is undefined.

### Example 5: Exponential Function $f(x) = a^x$ ($a > 0, a \neq 1$) by First Principle

Find the derivative of $f(x) = a^x$ ($a > 0, a \neq 1$) using the first principle.

**Idea / Strategy:** Factor out $a^x$ using $a^{x+h} = a^x \cdot a^h$, then use the standard exponential limit $\lim_{h \to 0} \frac{a^h - 1}{h} = \ln a$.

**Step 1: Set up the first-principle limit**

$$
f'(x) = \lim_{h \to 0} \frac{f(x + h) - f(x)}{h} = \lim_{h \to 0} \frac{a^{x+h} - a^x}{h}
$$

**Step 2: Factor out $a^x$**

Since $a^x$ does not depend on $h$:

$$
f'(x) = \lim_{h \to 0} a^x \left(\frac{a^h - 1}{h}\right) = a^x \lim_{h \to 0} \frac{a^h - 1}{h}
$$

**Step 3: Apply the standard limit**

Using $\lim_{h \to 0} \frac{a^h - 1}{h} = \ln a$:

$$
f'(x) = a^x \ln a
$$

**Domain / Edge-Case Check:** We require $a > 0$ so that $a^x$ is defined for all $x \in \mathbb{R}$, and $a \neq 1$ (for $a = 1$, $f(x) = 1$ is constant and $f'(x) = 0$, which matches $1^x \ln 1 = 0$). In the special case $a = e$, $\frac{d}{dx}(e^x) = e^x \ln e = e^x$.

### Example 6: Trigonometric Function $f(x) = \sin x$ by First Principle

Find the derivative of $f(x) = \sin x$ using the first principle.

**Idea / Strategy:** Transform the difference $\sin(x+h) - \sin x$ into a product using the sum-to-product identity $\sin C - \sin D = 2\cos\left(\frac{C+D}{2}\right)\sin\left(\frac{C-D}{2}\right)$, then isolate $\frac{\sin(h/2)}{h/2}$.

**Step 1: Set up the first-principle limit**

$$
f'(x) = \lim_{h \to 0} \frac{f(x + h) - f(x)}{h} = \lim_{h \to 0} \frac{\sin(x + h) - \sin x}{h}
$$

**Step 2: Apply the sum-to-product identity**

With $C = x + h$ and $D = x$:

$$
f'(x) = \lim_{h \to 0} \frac{2 \cos\left(x + \frac{h}{2}\right) \sin\left(\frac{h}{2}\right)}{h}
$$

**Step 3: Rearrange to form $\frac{\sin(h/2)}{h/2}$**

Move the factor of $2$ into the denominator as $\frac{h}{2}$:

$$
f'(x) = \lim_{h \to 0} \cos\left(x + \frac{h}{2}\right) \times \frac{\sin\left(\frac{h}{2}\right)}{\frac{h}{2}}
$$

**Step 4: Evaluate the limit as $h \to 0$**

Since $\cos$ is continuous and $\lim_{\theta \to 0} \frac{\sin \theta}{\theta} = 1$ (with $\theta = \frac{h}{2} \to 0$):

$$
f'(x) = \cos(x) \times 1 = \cos x
$$

### Example 7 (JEE Level): Checking Differentiability at $x = 0$ via First Principle

Let $f(x) = x^{1/3} \sin x$. Does $f'(0)$ exist? Find $f'(0^+)$ and $f'(0^-)$ using the first principle.

**Idea / Strategy:** Blindly applying the product rule gives a term with $x^{-2/3}$ that looks undefined at $x = 0$. Instead, test the right-hand derivative $f'(0^+)$ and left-hand derivative $f'(0^-)$ directly from the first-principle definition!

**Step 1: Note why the product rule is misleading at $x = 0$**

For $x \neq 0$, the product rule gives:

$$
f'(x) = x^{1/3} \cos x + \frac{1}{3} x^{-2/3} \sin x = x^{1/3} \cos x + \frac{\sin x}{3 x^{2/3}}
$$

At $x = 0$, the term $\frac{\sin x}{3x^{2/3}}$ appears to have $0$ in the denominator, so $f'(0)$ seems non-defined. We must check the one-sided limits at $x = 0$.

**Step 2: Compute the right-hand derivative $f'(0^+)$**

Since $f(0) = 0$:

$$
f'(0^+) = \lim_{h \to 0^+} \frac{f(0 + h) - f(0)}{h} = \lim_{h \to 0^+} \frac{h^{1/3} \sin h}{h} = \lim_{h \to 0^+} h^{1/3} \left(\frac{\sin h}{h}\right) = 0 \times 1 = 0
$$

**Step 3: Compute the left-hand derivative $f'(0^-)$**

$$
f'(0^-) = \lim_{h \to 0^+} \frac{f(0 - h) - f(0)}{-h} = \lim_{h \to 0^+} \frac{(-h)^{1/3} \sin(-h)}{-h}
$$

Using $\sin(-h) = -\sin h$:

$$
f'(0^-) = \lim_{h \to 0^+} (-h)^{1/3} \left(\frac{\sin h}{h}\right) = 0 \times 1 = 0
$$

**Conclusion:** Since $f'(0^+) = f'(0^-) = 0$, the derivative $f'(0)$ **exists** and equals $0$.

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Average rate of change | $\frac{\Delta y}{\Delta x} = \frac{f(x + \Delta x) - f(x)}{\Delta x}$ | $\Delta x \neq 0$ |
| First principle (derivative) | $\frac{dy}{dx} = f'(x) = \lim_{h \to 0} \frac{f(x + h) - f(x)}{h}$ | Limit must exist and be finite |
| Power function derivative | $\frac{d}{dx}(x^n) = n x^{n-1}$ | $n \neq 1$; $x \neq 0$ if $n < 1$ |
| Exponential derivative | $\frac{d}{dx}(a^x) = a^x \ln a$ | $a > 0, a \neq 1$ |
| Sine derivative | $\frac{d}{dx}(\sin x) = \cos x$ | $x \in \mathbb{R}$ (in radians) |
| Derivative at $x = a$ | $f'(a) = \lim_{h \to 0} \frac{f(a + h) - f(a)}{h}$ | Both $f'(a^+)$ and $f'(a^-)$ exist and are equal |

---

## Common Mistakes and JEE Traps

1. **Treating constants like $e^\pi$ as variables**
   - **Wrong:** $D(e^\pi) = \pi e^{\pi - 1}$ (applying the power rule to a constant!).
   - **Right:** $e^\pi$ has no $x$ in it, so $D(e^\pi) = 0$. Always check which symbol is the variable of differentiation.

2. **Confusing $f'(a)$ with $\frac{d}{dx}[f(a)]$**
   - **Wrong:** Computing $f(a)$ first and then differentiating to get $0$.
   - **Right:** $f'(a)$ means differentiate $f(x)$ *first* to get $f'(x)$, and *then* substitute $x = a$.

3. **Assuming $f'(0)$ does not exist because a formula has $x$ in the denominator**
   - **Wrong:** Looking at $f'(x) = x^{1/3}\cos x + \frac{\sin x}{3x^{2/3}}$ and concluding $f'(0)$ is undefined.
   - **Right:** Always check the first-principle one-sided limits $f'(0^+)$ and $f'(0^-)$ at boundary or cusp-like points; here both equal $0$, so $f'(0) = 0$.

4. **Using degrees instead of radians in $\frac{d}{dx}(\sin x) = \cos x$**
   - **Wrong:** Writing $\frac{d}{dx}(\sin x^\circ) = \cos x^\circ$.
   - **Right:** The limit $\lim_{\theta \to 0} \frac{\sin \theta}{\theta} = 1$ holds only when $\theta$ is in **radians**.

---

## Quick Check (Try It Yourself)

1. For $f(x) = 3x + 5$, find the average rate of change $\frac{\Delta y}{\Delta x}$ over $[x, x + \Delta x]$ and the instantaneous rate of change $\frac{dy}{dx}$.

<details>
<summary>Show Answer & Explanation</summary>

$$
\frac{\Delta y}{\Delta x} = \frac{[3(x + \Delta x) + 5] - (3x + 5)}{\Delta x} = \frac{3\Delta x}{\Delta x} = 3
$$

Taking the limit as $\Delta x \to 0$ gives:

$$
\frac{dy}{dx} = \lim_{\Delta x \to 0} 3 = 3
$$

For a linear function, the average rate of change and instantaneous rate of change are both equal to its constant slope $3$.

</details>

2. Using the first principle result $\frac{d}{dx}(a^x) = a^x \ln a$, find $f'(1)$ for $f(x) = 2^x$.

<details>
<summary>Show Answer & Explanation</summary>

Differentiating $f(x) = 2^x$ gives:

$$
f'(x) = 2^x \ln 2
$$

Evaluating at $x = 1$:

$$
f'(1) = 2^1 \ln 2 = 2\ln 2 = \ln 4
$$

</details>

3. If $y = 5e^{2x}$, find $\frac{d^2y}{dx^2}$ at $x = 0$.

<details>
<summary>Show Answer & Explanation</summary>

First derivative:

$$
\frac{dy}{dx} = 5e^{2x} \times 2 = 10e^{2x}
$$

Second derivative:

$$
\frac{d^2y}{dx^2} = 10e^{2x} \times 2 = 20e^{2x}
$$

At $x = 0$:

$$
\left.\frac{d^2y}{dx^2}\right|_{x=0} = 20e^0 = 20
$$

</details>

