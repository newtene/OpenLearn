## Introduction

Imagine driving a car on a highway trip. If you cover $120\text{ km}$ in $2\text{ hours}$, your overall average speed is $60\text{ km/h}$. Yet at any given moment along the way, your car's speedometer might read $85\text{ km/h}$ while overtaking a truck, or $0\text{ km/h}$ at a toll booth. Kinematics the study of how objects move needs a mathematical tool that can capture both the big-picture change over an interval and the exact rate of change at a single instant.

That tool is **differential calculus**. In physics, quantities like position, momentum, and electric charge rarely change at a constant pace. Differentiation lets you zoom in on an arbitrarily tiny time interval to find **instantaneous velocity**, **instantaneous force**, and **instantaneous electric current**, as well as analyze the slopes of motion graphs.

**Prerequisites:** You should be comfortable with basic algebra (laws of exponents such as $x^{-n} = \frac{1}{x^n}$ and $\sqrt{x} = x^{1/2}$), standard trigonometric functions ($\sin x, \cos x, \tan x$), and the idea of the slope of a straight line.

---

## Average Rate of Change vs. Instantaneous Rate of Change

Suppose a quantity $y$ depends on another quantity $x$. Whenever $x$ changes, $y$ changes too. Depending on whether we look at a finite interval or a single point, we define two distinct rates of change.

### Average Rate of Change (Over an Interval)

Before jumping into formulas, think about a curve $y = f(x)$ plotted on a graph. If you pick two points on the curve $(x_1, y_1)$ and $(x_2, y_2)$ and connect them with a straight line (called a **secant**), the steepness of that line tells you how much $y$ changed per unit change in $x$ across that entire interval.

![Secant line intersecting a curve at two points representing average rate of change](assets/secant-calculus.webp)
*Figure: A secant line connecting two points on a curve illustrates the average rate of change over an interval.*

The **average rate of change** of $y$ with respect to $x$ over the interval $\Delta x = x_2 - x_1$ is defined as:

$$
\text{Average rate of change} = \frac{\Delta y}{\Delta x} = \frac{y_2 - y_1}{x_2 - x_1}
$$

Geometrically, $\frac{\Delta y}{\Delta x}$ is equal to $\tan\theta$, the **slope of the secant line** joining the two points on the $y$-$x$ graph.

### Instantaneous Rate of Change (At an Instant)

What if you want to know the rate of change right at a single value $x = x_0$, rather than averaged over a wide interval? Imagine sliding the second point $(x_2, y_2)$ closer and closer to the first point $(x_1, y_1)$. As the interval $\Delta x$ shrinks toward zero ($\Delta x \to 0$), the secant line rotates until it just grazes the curve at a single point, becoming the **tangent** to the curve.

![Tangent line touching a curve at a single point representing the derivative](content/jee/mathematics/application-of-derivatives-aod/assets/tangent-calculus.webp)
*Figure: The slope of the tangent line at a point gives the instantaneous rate of change (derivative) at that point.*

![Sequence of secant lines approaching a tangent line as the interval shrinks](content/jee/mathematics/differentiation/assets/lim-secant.webp)
*Figure: As the interval shrinks toward zero, the secant line approaches the tangent line at the point.*

The **instantaneous rate of change** of $y$ with respect to (w.r.t.) $x$ at a given instant is written as $\frac{dy}{dx}$, which is also known as the **differentiation** (or derivative) of $y$ with respect to $x$:

$$
\frac{dy}{dx} = \lim_{\Delta x \to 0} \frac{\Delta y}{\Delta x}
$$

Geometrically, $\frac{dy}{dx}$ at a point on a $y$-$x$ graph equals $\tan\theta$, the **slope of the tangent** drawn to the curve at that point.

- If $\frac{dy}{dx}$ is positive, then $y$ increases as $x$ increases.
- If $\frac{dy}{dx}$ is negative, then $y$ decreases as $x$ increases.

---

## Physics Applications: Average vs. Instantaneous Quantities

In physics, the same distinction between "over an interval" ($\Delta$) and "at an instant" ($d$) appears across mechanics and electricity. Whenever a physical quantity is defined as a rate of change with respect to time $t$, replacing $\frac{\Delta}{\Delta t}$ with $\frac{d}{dt}$ takes you from the average value to the instantaneous value.

| Physical Quantity | Average (Over Interval $\Delta t$) | Instantaneous (At Instant $t$) |
| :--- | :--- | :--- |
| **Current** | $\langle I \rangle = \frac{\Delta q}{\Delta t}$ | $I = \frac{dq}{dt}$ |
| **Force** | $\langle F \rangle = \frac{\Delta P}{\Delta t}$ | $F = \frac{dP}{dt}$ |
| **Velocity** | $\langle v \rangle = \frac{\Delta r}{\Delta t}$ | $v = \frac{dr}{dt}$ |

Here, $q$ represents electric charge, $P$ represents momentum, and $r$ represents position. Notice how in kinematics specifically, if a particle moves along the $x$-axis, its average velocity is $\langle v \rangle = \frac{\Delta x}{\Delta t} = \frac{x_f - x_i}{t_f - t_i}$ and its instantaneous velocity is $v = \frac{dx}{dt}$.

---

## Standard Derivatives of Commonly Used Functions

Rather than computing $\lim_{\Delta x \to 0} \frac{\Delta y}{\Delta x}$ from scratch every time, physicists use a set of standard derivative results. Think of these as your fundamental toolkit once you memorize these ten results, you can differentiate almost any function that appears in kinematics.

| Function $y$ | Derivative $\frac{dy}{dx}$ | Notes / Intuition |
| :--- | :--- | :--- |
| $y = \text{constant}$ | $\frac{dy}{dx} = 0$ | A constant never changes, so its rate of change is zero. |
| $y = x^n$ | $\frac{dy}{dx} = n x^{n-1}$ | **Power rule:** Bring the exponent $n$ down in front, then reduce the exponent by $1$. |
| $y = e^x$ | $\frac{dy}{dx} = e^x$ | The exponential function is its own derivative. |
| $y = \ln x$ | $\frac{dy}{dx} = \frac{1}{x}$ | Natural logarithm ($\log_e x$). |
| $y = \sin x$ | $\frac{dy}{dx} = \cos x$ | Rate of change of $\sin x$ is $\cos x$. |
| $y = \cos x$ | $\frac{dy}{dx} = -\sin x$ | Note the minus sign! |
| $y = \tan x$ | $\frac{dy}{dx} = \sec^2 x$ | Always positive where defined. |
| $y = \cot x$ | $\frac{dy}{dx} = -\operatorname{cosec}^2 x$ | Note the minus sign. |
| $y = \sec x$ | $\frac{dy}{dx} = \sec x \tan x$ | Product of $\sec x$ and $\tan x$. |
| $y = \operatorname{cosec} x$ | $\frac{dy}{dx} = -\operatorname{cosec} x \cot x$ | Note the minus sign. |

---

## Methods of Differentiation

Real kinematics equations rarely consist of a single isolated term like $x^3$ or $\sin x$. Instead, they combine multiple functions through addition, multiplication, division, or nesting. Let us denote $y = f(x)$ and write its derivative as $\frac{dy}{dx} = f'(x)$.

```mermaid
flowchart TD
    A["Need to differentiate y"] --> B{"How are functions combined?"}
    B -->|"f(x) +/- g(x)"| C["Sum/Subtraction Rule: f'(x) +/- g'(x)"]
    B -->|"f(x) * g(x)"| D["Product Rule: g(x)f'(x) + f(x)g'(x)"]
    B -->|"f(x) / g(x)"| E["Quotient Rule: [g(x)f'(x) - f(x)g'(x)] / [g(x)]^2"]
    B -->|"f(g(x)) (nested)"| F["Chain Rule: g'(x) * f'(g(x))"]
```

### Sum or Subtraction Rule

If a function is the sum or difference of two functions, you can differentiate each term separately and keep the sign between them:

$$
y = f(x) \pm g(x) \implies \frac{dy}{dx} = f'(x) \pm g'(x)
$$

### Product Rule

When two functions are multiplied together, the derivative is **not** simply $f'(x) g'(x)$. Instead, you differentiate one function at a time while holding the other constant, and add the two terms:

$$
y = f(x) g(x) \implies \frac{dy}{dx} = g(x) f'(x) + f(x) g'(x)
$$

### Quotient Rule

When one function is divided by another, we use the quotient rule. Be careful with the order of subtraction in the numerator the denominator $g(x)$ multiplies the derivative of the numerator $f'(x)$ first:

$$
y = \frac{f(x)}{g(x)} \implies \frac{dy}{dx} = \frac{g(x) f'(x) - f(x) g'(x)}{[g(x)]^2}
$$

### Chain Rule

When one function is nested inside another written $f\{g(x)\}$, such as $\sin(ax + b)$ imagine peeling an onion from the outside in. First differentiate the outer function $f$ leaving the inside $g(x)$ untouched, then multiply by the derivative of the inner function $g'(x)$:

$$
y = f\{g(x)\} \implies \frac{dy}{dx} = g'(x) f'\{g(x)\}
$$

---

## Progressive Worked Examples

### Example 1: Power Rule with Negative and Fractional Exponents

Find $\frac{dy}{dx}$ for:
1. $y = 3x^{-2}$
2. $y = x^{3/4}$
3. $y = \frac{1}{x}$

**Idea / Strategy:** Rewrite roots or reciprocals in the form $x^n$, then apply the power rule $\frac{d}{dx}(x^n) = n x^{n-1}$ while keeping any constant multiplier outside.

**Part 1:** $y = 3x^{-2}$

$$
\frac{dy}{dx} = 3 \frac{d}{dx}(x^{-2}) = 3(-2) x^{-2-1} = -6x^{-3} = -\frac{6}{x^3}
$$

**Part 2:** $y = x^{3/4}$

$$
\frac{dy}{dx} = \frac{d}{dx}(x^{3/4}) = \frac{3}{4} x^{\frac{3}{4} - 1} = \frac{3}{4} x^{-1/4}
$$

**Part 3:** $y = \frac{1}{x} = x^{-1}$

$$
\frac{dy}{dx} = \frac{d}{dx}\left(\frac{1}{x}\right) = \frac{d}{dx}(x^{-1}) = (-1) x^{-1-1} = -x^{-2} = -\frac{1}{x^2}
$$

---

### Example 2: Roots, Sums, and Mixed Power Terms

Find $\frac{dy}{dx}$ when:
1. $y = \sqrt{x}$
2. $y = x^5 + x^4 + 7$
3. $y = x^2 + 4x^{-1/2} - 3x^{-2}$

**Idea / Strategy:** Convert $\sqrt{x}$ to $x^{1/2}$, and for multi-term expressions, apply the Sum/Subtraction rule to differentiate each term one by one. Remember that the derivative of any standalone constant is $0$.

**Part 1:** $y = \sqrt{x}$

$$
\frac{dy}{dx} = \frac{d}{dx}(\sqrt{x}) = \frac{d}{dx}(x^{1/2}) = \frac{1}{2} x^{\frac{1}{2}-1} = \frac{1}{2} x^{-1/2} = \frac{1}{2\sqrt{x}}
$$

**Part 2:** $y = x^5 + x^4 + 7$

$$
\frac{dy}{dx} = \frac{d}{dx}(x^5) + \frac{d}{dx}(x^4) + \frac{d}{dx}(7) = 5x^4 + 4x^3 + 0 = 5x^4 + 4x^3
$$

**Part 3:** $y = x^2 + 4x^{-1/2} - 3x^{-2}$

$$
\frac{dy}{dx} = \frac{d}{dx}(x^2) + \frac{d}{dx}(4x^{-1/2}) - \frac{d}{dx}(3x^{-2})
$$

Pull out the constant coefficients and apply the power rule to each term:

$$
\frac{dy}{dx} = \frac{d}{dx}(x^2) + 4\frac{d}{dx}(x^{-1/2}) - 3\frac{d}{dx}(x^{-2}) = 2x + 4\left(-\frac{1}{2}\right)x^{-3/2} - 3(-2)x^{-3}
$$

$$
\frac{dy}{dx} = 2x - 2x^{-3/2} + 6x^{-3}
$$

---

### Example 3: Rate of Change of Position with Respect to Time

Find the value of $\frac{dx}{dt}$ if $x = \sqrt{t} + \frac{1}{\sqrt{t}} + 1$.

**Idea / Strategy:** Here the independent variable is time $t$ instead of $x$. Rewrite each term as a power of $t$, differentiate term by term using the power rule, and factor the final expression cleanly.

Rewrite the expression using fractional and negative exponents:

$$
x = t^{1/2} + t^{-1/2} + 1
$$

Differentiate with respect to $t$:

$$
\frac{dx}{dt} = \frac{d}{dt}\left(t^{1/2} + t^{-1/2} + 1\right)
$$

$$
\frac{dx}{dt} = \frac{1}{2} t^{\frac{1}{2}-1} + \left(-\frac{1}{2}\right) t^{-\frac{1}{2}-1} + 0 = \frac{1}{2} t^{-1/2} - \frac{1}{2} t^{-3/2}
$$

Express with positive exponents and factor out $\frac{1}{2\sqrt{t}}$:

$$
\frac{dx}{dt} = \frac{1}{2\sqrt{t}} - \frac{1}{2 t^{3/2}} = \frac{1}{2\sqrt{t}}\left(1 - \frac{1}{t}\right)
$$

---

### Example 4: Quotient Rule and Chain Rule in Action

Find $\frac{dy}{dx}$ when:
1. $y = \frac{x^2}{\sin x}$
2. $y = c \sin(ax + b)$, where $a, b, c$ are constants.

**Idea / Strategy:** For Part 1, use the Quotient rule with $f(x) = x^2$ and $g(x) = \sin x$. For Part 2, recognize the nested function $(ax + b)$ inside $\sin(\dots)$ and apply the Chain rule.

**Part 1:** $y = \frac{x^2}{\sin x}$

Using the Quotient rule $\frac{dy}{dx} = \frac{g(x) f'(x) - f(x) g'(x)}{[g(x)]^2}$:

$$
\frac{dy}{dx} = \frac{\sin x \frac{d}{dx}(x^2) - x^2 \frac{d}{dx}(\sin x)}{(\sin x)^2}
$$

$$
\frac{dy}{dx} = \frac{2x \sin x - x^2 \cos x}{(\sin x)^2}
$$

**Part 2:** $y = c \sin(ax + b)$

Using the Chain rule, differentiate the outer sine function to $\cos(ax + b)$ (keeping the constant $c$ in front), and multiply by the derivative of the inner expression $\frac{d}{dx}(ax + b) = a$:

$$
\frac{dy}{dx} = [c \cos(ax + b)][a] = ac \cos(ax + b)
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning/Units |
| :--- | :--- | :--- |
| Average rate of change | $\frac{\Delta y}{\Delta x} = \frac{y_2 - y_1}{x_2 - x_1}$ | Slope of the secant line over an interval; units of $\frac{[y]}{[x]}$ |
| Instantaneous rate of change | $\frac{dy}{dx} = \lim_{\Delta x \to 0} \frac{\Delta y}{\Delta x}$ | Slope of the tangent line at a point; units of $\frac{[y]}{[x]}$ |
| Average velocity | $\langle v \rangle = \frac{\Delta r}{\Delta t}$ | Displacement divided by time interval ($\text{m/s}$) |
| Instantaneous velocity | $v = \frac{dr}{dt}$ | Derivative of position w.r.t. time ($\text{m/s}$) |
| Average current | $\langle I \rangle = \frac{\Delta q}{\Delta t}$ | Charge transferred per unit time interval ($\text{A}$ or $\text{C/s}$) |
| Instantaneous current | $I = \frac{dq}{dt}$ | Derivative of charge w.r.t. time ($\text{A}$ or $\text{C/s}$) |
| Average force | $\langle F \rangle = \frac{\Delta P}{\Delta t}$ | Change in momentum per unit time interval ($\text{N}$ or $\text{kg}\cdot\text{m/s}^2$) |
| Instantaneous force | $F = \frac{dP}{dt}$ | Derivative of momentum w.r.t. time ($\text{N}$) |
| Power rule | $\frac{d}{dx}(x^n) = n x^{n-1}$ | Derivative of any power of $x$ |
| Product rule | $\frac{d}{dx}[f(x)g(x)] = g(x)f'(x) + f(x)g'(x)$ | Derivative of a product of two functions |
| Quotient rule | $\frac{d}{dx}\left[\frac{f(x)}{g(x)}\right] = \frac{g(x)f'(x) - f(x)g'(x)}{[g(x)]^2}$ | Derivative of a ratio of two functions |
| Chain rule | $\frac{d}{dx}[f\{g(x)\}] = g'(x) f'\{g(x)\}$ | Derivative of a composite (nested) function |

---

## Common Mistakes and JEE Traps

1. **Treating the derivative of a product or quotient as the product or quotient of derivatives:**
   - **Wrong:** $\frac{d}{dx}\left(\frac{x^2}{\sin x}\right) = \frac{2x}{\cos x}$
   - **Right:** You must apply the Quotient rule: $\frac{2x \sin x - x^2 \cos x}{\sin^2 x}$.

2. **Forgetting the inner derivative in the Chain rule:**
   - **Wrong:** $\frac{d}{dx}[\sin(ax + b)] = \cos(ax + b)$
   - **Right:** Multiply by the derivative of the inner function $(ax + b)$, giving $a\cos(ax + b)$.

3. **Adding instead of subtracting in negative exponents:**
   - **Wrong:** $\frac{d}{dx}(x^{-2}) = -2x^{-1}$
   - **Right:** Subtract $1$ from the exponent: $-2 - 1 = -3$, so $\frac{d}{dx}(x^{-2}) = -2x^{-3}$.

4. **Sign errors on trigonometric derivatives:**
   - **Wrong:** $\frac{d}{dx}(\cos x) = \sin x$ or $\frac{d}{dx}(\cot x) = \operatorname{cosec}^2 x$
   - **Right:** Derivatives of functions starting with "co" ($\cos x, \cot x, \operatorname{cosec} x$) carry a **negative** sign: $-\sin x$, $-\operatorname{cosec}^2 x$, and $-\operatorname{cosec} x \cot x$.

---

## Quick Check (Try It Yourself)

**Question 1:** Find $\frac{dy}{dx}$ if $y = 4x^{3/2} - \frac{5}{x^2} + 9$.

<details>
<summary>Show Answer & Explanation</summary>

Rewrite the second term using a negative exponent:

$$
y = 4x^{3/2} - 5x^{-2} + 9
$$

Apply the Sum/Subtraction rule and the Power rule to each term:

$$
\frac{dy}{dx} = 4\left(\frac{3}{2}\right)x^{\frac{3}{2}-1} - 5(-2)x^{-2-1} + 0 = 6x^{1/2} + 10x^{-3} = 6\sqrt{x} + \frac{10}{x^3}
$$

</details>

**Question 2:** If the position of a particle is given by $x = 3\sin(2t + 5)$, find its instantaneous velocity $v = \frac{dx}{dt}$.

<details>
<summary>Show Answer & Explanation</summary>

Use the Chain rule with outer function $3\sin(\dots)$ and inner function $2t + 5$:

$$
v = \frac{dx}{dt} = 3\cos(2t + 5) \times \frac{d}{dt}(2t + 5) = 3\cos(2t + 5) \times 2 = 6\cos(2t + 5)
$$

</details>

**Question 3:** Differentiate $y = x e^x$ with respect to $x$.

<details>
<summary>Show Answer & Explanation</summary>

Apply the Product rule with $f(x) = x$ and $g(x) = e^x$:

$$
\frac{dy}{dx} = e^x \frac{d}{dx}(x) + x \frac{d}{dx}(e^x) = e^x(1) + x(e^x) = e^x(1 + x)
$$

</details>

