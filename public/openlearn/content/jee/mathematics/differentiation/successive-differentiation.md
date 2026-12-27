## Introduction

In calculus, taking the derivative of a function $y = f(x)$ gives us a new function, $\frac{dy}{dx}$, which represents the instantaneous rate of change or the slope of the tangent at any point on the curve. Often, knowing how fast a quantity is changing is only half the story we also need to know how fast *that rate of change itself* is changing. Differentiating a function repeatedly is called **successive differentiation**, and the resulting derivatives are **higher-order derivatives**.

Think of it like motion: if $f(x)$ describes position, the first derivative $f'(x)$ is velocity (how fast position changes), and the second derivative $f''(x)$ is acceleration (how fast velocity changes). In JEE Mathematics, higher-order derivatives appear in curve analysis, tangent problems, proving differential equations, and evaluating function values using hidden invariants.

Before starting this lesson, make sure you are comfortable with:
- Standard derivatives (polynomial, exponential, logarithmic, trigonometric, and inverse trigonometric functions)
- Product Rule, Quotient Rule, and Chain Rule
- Logarithmic and implicit differentiation

---

## Successive Differentiation and Derivative Notations

When a function $y = f(x)$ is differentiable, its first derivative $\frac{dy}{dx}$ is itself a function of $x$. If this new function is also differentiable, we can differentiate it again with respect to $x$ to obtain the **second-order derivative**. Continuing this process $n$ times yields the **$n$th-order derivative**.

Because mathematicians use different conventions depending on the context, you must recognize all standard notations for successive derivatives:

| Order | Leibniz Notation | Differential Operator | Prime Notation | Subscript Notation |
| :--- | :--- | :--- | :--- | :--- |
| First Derivative | $\frac{dy}{dx}$ | $Dy$ | $f'(x)$ or $y'$ | $y_1$ |
| Second Derivative | $\frac{d^2y}{dx^2}$ | $D^2y$ | $f''(x)$ or $y''$ | $y_2$ |
| $n$th Derivative | $\frac{d^n y}{dx^n}$ | $D^n y$ | $f^{(n)}(x)$ | $y_n$ |

By definition, the second derivative is:

$$
f''(x) = \frac{d}{dx}\left(f'(x)\right) = \frac{d}{dx}\left(\frac{dy}{dx}\right) = \frac{d^2y}{dx^2}
$$

Notice the placement of the exponent $2$ in Leibniz notation: $\frac{d^2y}{dx^2}$ means $\left(\frac{d}{dx}\right)^2 y$ (applying the differentiation operator twice), **not** $\left(\frac{dy}{dx}\right)^2$.

### Example 1: Second Derivative of an Exponential Sum at $x = 0$

If $f(x) = b e^{ax} + a e^{bx}$, find $f''(0)$.

**Idea / Strategy:** Apply the Chain Rule twice to each exponential term, then substitute $x = 0$ and factor the result.

**Step 1:** Find the first derivative $f'(x)$ using $\frac{d}{dx}(e^{kx}) = k e^{kx}$:

$$
f'(x) = b \left(a e^{ax}\right) + a \left(b e^{bx}\right) = ab e^{ax} + ab e^{bx}
$$

**Step 2:** Differentiate $f'(x)$ with respect to $x$ to find $f''(x)$:

$$
f''(x) = ab \left(a e^{ax}\right) + ab \left(b e^{bx}\right) = a^2 b e^{ax} + a b^2 e^{bx}
$$

**Step 3:** Evaluate at $x = 0$ (using $e^0 = 1$):

$$
f''(0) = a^2 b (1) + a b^2 (1) = a^2 b + a b^2 = ab(a + b)
$$

### Example 2: Successive Derivatives of $y = \log |x|$

For $y = \log |x|$ (natural logarithm, $x \neq 0$), find:
(i) $\frac{dy}{dx}$
(ii) $\frac{d^2y}{dx^2}$

![Graph of the natural logarithm function and its derivative 1/x](assets/logarithm-derivative.webp)
*Figure: Graph of the natural logarithm function illustrating its derivative behavior for positive x.*

**Idea / Strategy:** Split the absolute value $|x|$ into two cases ($x > 0$ and $x < 0$) so we can differentiate cleanly without ambiguity, and check whether both branches yield the same formula.

**Domain check:** Since $\log |x|$ is only defined when $|x| > 0$, the domain is $x \neq 0$.

**Case 1 ($x > 0$):** Here $|x| = x$, so $y = \log x$. Differentiating with respect to $x$:

$$
\frac{dy}{dx} = \frac{1}{x}
$$

**Case 2 ($x < 0$):** Here $|x| = -x$, so $y = \log(-x)$. By the Chain Rule:

$$
\frac{dy}{dx} = \frac{1}{-x} \times \frac{d}{dx}(-x) = \frac{1}{-x} \times (-1) = \frac{1}{x}
$$

**Part (i):** In both cases ($x > 0$ and $x < 0$), we get the exact same expression:

$$
\frac{dy}{dx} = \frac{1}{x}, \quad x \neq 0
$$

**Part (ii):** Differentiating $\frac{dy}{dx} = x^{-1}$ with respect to $x$:

$$
\frac{d^2y}{dx^2} = \frac{d}{dx}\left(x^{-1}\right) = -1 \cdot x^{-2} = -\frac{1}{x^2}, \quad x \neq 0
$$

### Example 3: Finding $\frac{d^2y}{dx^2}$ and the Tangent to $y = f'(x)$

If $y = f(x) = x + \sin x$, find:
(i) $\frac{d^2y}{dx^2}$
(ii) the equation of the tangent to the curve $y = f'(x)$ at $x = \frac{\pi}{3}$.

![Diagram showing a smooth curve and its tangent line at a point](assets/tangent-line-to-curve.webp)
*Figure: Geometric interpretation of the derivative as the slope of the tangent line at a point on a curve.*

**Idea / Strategy:** First compute $f'(x)$ and $f''(x)$. Be careful in part (ii): the tangent is drawn to the **derivative curve** $y = f'(x)$, not the original curve $y = f(x)$. Therefore, the $y$-coordinate of the point of tangency is $f'\left(\frac{\pi}{3}\right)$, and the slope of that tangent is $f''\left(\frac{\pi}{3}\right)$.

**Part (i):** Differentiate $y = x + \sin x$ with respect to $x$:

$$
\frac{dy}{dx} = f'(x) = 1 + \cos x
$$

Differentiate again to get the second derivative:

$$
\frac{d^2y}{dx^2} = f''(x) = -\sin x
$$

**Part (ii):** We want the tangent to the curve $y = f'(x) = 1 + \cos x$ at $x = \frac{\pi}{3}$.

1. **Find the point of tangency:** At $x = \frac{\pi}{3}$,

$$
y = f'\left(\frac{\pi}{3}\right) = 1 + \cos\frac{\pi}{3} = 1 + \frac{1}{2} = \frac{3}{2}
$$

So the point on the curve $y = f'(x)$ is $\left(\frac{\pi}{3}, \frac{3}{2}\right)$.

2. **Find the slope of the tangent:** The slope of the tangent to $y = f'(x)$ is $\frac{d}{dx}(f'(x)) = f''(x) = -\sin x$. At $x = \frac{\pi}{3}$:

$$
m = f''\left(\frac{\pi}{3}\right) = -\sin\frac{\pi}{3} = -\frac{\sqrt{3}}{2}
$$

3. **Write the equation of the tangent** using the point-slope form $y - y_0 = m(x - x_0)$:

$$
y - \frac{3}{2} = -\frac{\sqrt{3}}{2}\left(x - \frac{\pi}{3}\right)
$$

---

## Higher-Order Derivatives Using Logarithmic and Chain Rules

When a function has a variable in both the base and the exponent such as $y = u(x)^{v(x)}$ or is a composition of functions $g(x) = f(h(x))$, finding the second derivative directly can become messy. Two clean strategies keep the algebra under control:

1. **Logarithmic Differentiation:** Take $\log$ on both sides to bring the exponent down, differentiate once to express $\frac{dy}{dx}$ in terms of $y$ and $x$, and then apply the Product Rule to find $\frac{d^2y}{dx^2}$.
2. **Repeated Chain Rule:** For $g(x) = f(h(x))$, first apply the Chain Rule:

$$
g'(x) = f'(h(x)) \cdot h'(x)
$$

Then differentiate $g'(x)$ using the **Product Rule** and the **Chain Rule** together:

$$
g''(x) = \frac{d}{dx}\left[f'(h(x))\right] \cdot h'(x) + f'(h(x)) \cdot h''(x)
$$

$$
g''(x) = f''(h(x)) \left(h'(x)\right)^2 + f'(h(x)) h''(x)
$$

### Example 4: Proving $\frac{d^2y}{dx^2} = 0$ at $x = 1$ for $y = \left(\frac{1}{x}\right)^x$

If $y = \left(\frac{1}{x}\right)^x$, prove that $\frac{d^2y}{dx^2}$ at $x = 1$ is $0$.

**Idea / Strategy:** Because both the base $\frac{1}{x}$ and the exponent $x$ depend on $x$, take the natural logarithm on both sides before differentiating.

**Domain check:** For $\left(\frac{1}{x}\right)^x$ to be a smooth real-valued function for logarithmic differentiation, we require $x > 0$.

**Step 1:** Take the natural logarithm on both sides:

$$
\log y = \log\left[\left(\frac{1}{x}\right)^x\right] = x \log\left(\frac{1}{x}\right) = -x \log x
$$

**Step 2:** Differentiate both sides with respect to $x$ using the Product Rule on the right-hand side:

$$
\frac{1}{y}\frac{dy}{dx} = -\left(1 \cdot \log x + x \cdot \frac{1}{x}\right) = -(1 + \log x)
$$

Multiply both sides by $y$:

$$
\frac{dy}{dx} = -y(1 + \log x)
$$

**Step 3:** Differentiate again with respect to $x$ using the Product Rule:

$$
\frac{d^2y}{dx^2} = -\frac{dy}{dx}(1 + \log x) - y\left(0 + \frac{1}{x}\right)
$$

Substitute $\frac{dy}{dx} = -y(1 + \log x)$ into this expression:

$$
\frac{d^2y}{dx^2} = -\left[-y(1 + \log x)\right](1 + \log x) - \frac{y}{x} = y(1 + \log x)^2 - \frac{y}{x}
$$

**Step 4:** Evaluate at $x = 1$. First, find $y$ at $x = 1$:

$$
y(1) = \left(\frac{1}{1}\right)^1 = 1
$$

Now substitute $x = 1$, $y = 1$, and $\log 1 = 0$:

$$
\left.\frac{d^2y}{dx^2}\right|_{x=1} = 1 \cdot (1 + \log 1)^2 - 1 \cdot \frac{1}{1} = 1(1)^2 - 1 = 1 - 1 = 0
$$

Hence proved.

### Example 5: Second Derivative of a Composite Function $g(x) = f(e^x)$

If $f(x)$ is a polynomial in $x$, find the second derivative of $g(x) = f(e^x)$:
(A) $f''(e^x) e^x + f'(e^x)$
(B) $f''(e^x) e^{2x} + f'(e^x) e^{2x}$
(C) $f''(e^x) e^{2x}$
(D) $f''(e^x) e^{2x} + f'(e^x) e^x$

**Idea / Strategy:** Apply the Chain Rule to find $g'(x)$, then apply the Product Rule together with the Chain Rule to find $g''(x)$.

**Step 1:** Differentiate $g(x) = f(e^x)$ using the Chain Rule:

$$
g'(x) = f'(e^x) \cdot \frac{d}{dx}(e^x) = f'(e^x) e^x
$$

**Step 2:** Differentiate $g'(x) = f'(e^x) e^x$ using the Product Rule:

$$
g''(x) = \left[\frac{d}{dx} f'(e^x)\right] e^x + f'(e^x) \left[\frac{d}{dx} e^x\right]
$$

By the Chain Rule, $\frac{d}{dx} f'(e^x) = f''(e^x) \cdot e^x$. Substituting this back:

$$
g''(x) = \left(f''(e^x) e^x\right) e^x + f'(e^x) e^x = f''(e^x) e^{2x} + f'(e^x) e^x
$$

Therefore, the correct option is **(D)**.

---

## Forming Differential Relations from Higher-Order Derivatives

In many JEE problems, you are not asked for $y''$ by itself you are asked to prove a **differential relation** (an equation linking $x$, $y$, $\frac{dy}{dx}$, and $\frac{d^2y}{dx^2}$) or to use coupled derivative equations to find a hidden constant.

Two key techniques make these problems effortless:

1. **Clear radicals or denominators before the second differentiation:** If $\frac{dy}{dx}$ contains a square root like $\frac{1}{\sqrt{1 - x^2}}$, do not differentiate the fraction directly with the Quotient Rule. Instead, cross-multiply to get $\sqrt{1 - x^2}\frac{dy}{dx} = 1$, and *then* differentiate both sides.
2. **Look for symmetric invariants:** If you are given coupled equations like $f'(x) = g(x)$ and $g'(x) = -f(x)$, test differentiating $f^2(x) + g^2(x)$. Often the derivative simplifies to $0$, proving that $f^2(x) + g^2(x)$ is constant for all $x$.

### Example 6: Differential Relation for $y = \sin^{-1} x$

If $y = \sin^{-1} x$, show that $(1 - x^2)\frac{d^2y}{dx^2} - x\frac{dy}{dx} = 0$.

**Idea / Strategy:** Differentiate once to get $\frac{dy}{dx}$, cross-multiply to clear the denominator $\sqrt{1 - x^2}$, and then differentiate a second time using the Product Rule.

**Domain check:** The derivative of $\sin^{-1} x$ exists on $-1 < x < 1$ (since $\sqrt{1 - x^2}$ cannot be zero in the denominator).

**Step 1:** Differentiate $y = \sin^{-1} x$ with respect to $x$:

$$
\frac{dy}{dx} = \frac{1}{\sqrt{1 - x^2}}
$$

**Step 2:** Cross-multiply to clear the fraction:

$$
\sqrt{1 - x^2} \frac{dy}{dx} = 1
$$

**Step 3:** Differentiate both sides with respect to $x$ using the Product Rule on the left-hand side:

$$
\frac{d}{dx}\left(\sqrt{1 - x^2}\frac{dy}{dx}\right) = \frac{d}{dx}(1)
$$

$$
\sqrt{1 - x^2} \frac{d^2y}{dx^2} + \frac{dy}{dx} \cdot \frac{d}{dx}\left(\sqrt{1 - x^2}\right) = 0
$$

Compute $\frac{d}{dx}\left(\sqrt{1 - x^2}\right) = \frac{-2x}{2\sqrt{1 - x^2}} = -\frac{x}{\sqrt{1 - x^2}}$:

$$
\sqrt{1 - x^2} \frac{d^2y}{dx^2} - \frac{x}{\sqrt{1 - x^2}} \frac{dy}{dx} = 0
$$

**Step 4:** Multiply the entire equation by $\sqrt{1 - x^2}$ (valid for $-1 < x < 1$):

$$
(1 - x^2)\frac{d^2y}{dx^2} - x\frac{dy}{dx} = 0
$$

Hence proved.

### Example 7: Using Coupled First-Order Relations to Evaluate $f^2(10) + g^2(10)$

If $f'(x) = g(x)$ and $g'(x) = -f(x)$ for all real $x$, and $f(5) = 2 = f'(5)$, then $f^2(10) + g^2(10)$ is:
(A) $2$
(B) $4$
(C) $8$
(D) None of these

**Idea / Strategy:** Differentiate the expression $f^2(x) + g^2(x)$ using the Chain Rule. If its derivative is identically $0$, then $f^2(x) + g^2(x)$ must be constant for all real $x$.

**Step 1:** Differentiate $f^2(x) + g^2(x)$ with respect to $x$:

$$
\frac{d}{dx}\left[f^2(x) + g^2(x)\right] = 2f(x)f'(x) + 2g(x)g'(x)
$$

**Step 2:** Substitute $f'(x) = g(x)$ and $g'(x) = -f(x)$:

$$
\frac{d}{dx}\left[f^2(x) + g^2(x)\right] = 2f(x)g(x) + 2g(x)\left(-f(x)\right) = 2f(x)g(x) - 2g(x)f(x) = 0
$$

Since the derivative is $0$ for all real $x$, $f^2(x) + g^2(x)$ is a constant function:

$$
f^2(x) + g^2(x) = \text{constant}
$$

**Step 3:** Use the given values at $x = 5$ to find this constant. We are given $f(5) = 2$ and $f'(5) = 2$. Since $g(x) = f'(x)$, we have $g(5) = f'(5) = 2$. Thus:

$$
f^2(5) + g^2(5) = 2^2 + 2^2 = 4 + 4 = 8
$$

**Step 4:** Because $f^2(x) + g^2(x)$ is constant everywhere, its value at $x = 10$ is the same as at $x = 5$:

$$
f^2(10) + g^2(10) = 8
$$

Therefore, the correct option is **(C)**.

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Second Derivative | $\frac{d^2y}{dx^2} = \frac{d}{dx}\left(\frac{dy}{dx}\right) = f''(x) = y_2 = D^2y$ | $f'(x)$ is differentiable |
| $n$th Derivative | $\frac{d^n y}{dx^n} = D^n y = y_n$ | $f$ is $n$-times differentiable |
| Derivative of $\log \|x\|$ | $\frac{d}{dx}(\log \|x\|) = \frac{1}{x}, \quad \frac{d^2}{dx^2}(\log \|x\|) = -\frac{1}{x^2}$ | $x \neq 0$ |
| Second Derivative of $f(h(x))$ | $\frac{d^2}{dx^2}[f(h(x))] = f''(h(x))(h'(x))^2 + f'(h(x))h''(x)$ | $h$ and $f$ twice differentiable |
| Differential Equation of $\sin^{-1} x$ | $(1 - x^2)\frac{d^2y}{dx^2} - x\frac{dy}{dx} = 0$ | $-1 < x < 1$ |

---

## Common Mistakes and JEE Traps

| Common Mistake (Wrong) | Correct Approach (Right) |
| :--- | :--- |
| Confusing $\frac{d^2y}{dx^2}$ with $\left(\frac{dy}{dx}\right)^2$. | $\frac{d^2y}{dx^2}$ is the derivative of $\frac{dy}{dx}$, whereas $\left(\frac{dy}{dx}\right)^2$ is the square of the first derivative. |
| Differentiating $g'(x) = f'(e^x)e^x$ as $f''(e^x)e^{2x}$ (forgetting the Product Rule). | Always apply the Product Rule to $f'(e^x) \cdot e^x$, giving $f''(e^x)e^{2x} + f'(e^x)e^x$. |
| Writing $\frac{d}{dx}(\log \|x\|) = \frac{1}{\|x\|}$ for $x < 0$. | For $x < 0$, $\log \|x\| = \log(-x)$, whose derivative is $\frac{1}{-x}(-1) = \frac{1}{x}$, valid for all $x \neq 0$. |
| Finding the tangent to $y = f(x)$ instead of $y = f'(x)$ in questions asking for the tangent to the derivative curve. | Check which curve is specified: for $y = f'(x)$ at $x = a$, the point is $(a, f'(a))$ and the slope is $f''(a)$. |

---

## Quick Check (Try It Yourself)

1. If $y = e^{3x} + e^{-2x}$, find $\frac{d^2y}{dx^2}$ at $x = 0$.

<details>
<summary>Show Answer & Explanation</summary>

Differentiating once gives:

$$\frac{dy}{dx} = 3e^{3x} - 2e^{-2x}$$

Differentiating a second time gives:

$$\frac{d^2y}{dx^2} = 9e^{3x} + 4e^{-2x}$$

Substituting $x = 0$:

$$\left.\frac{d^2y}{dx^2}\right|_{x=0} = 9(1) + 4(1) = 13$$

</details>

2. If $y = \cos^{-1} x$ for $-1 < x < 1$, show that $(1 - x^2)\frac{d^2y}{dx^2} - x\frac{dy}{dx} = 0$.

<details>
<summary>Show Answer & Explanation</summary>

First, differentiate $y = \cos^{-1} x$:

$$\frac{dy}{dx} = -\frac{1}{\sqrt{1 - x^2}} \implies \sqrt{1 - x^2}\frac{dy}{dx} = -1$$

Differentiating both sides with respect to $x$ using the Product Rule:

$$\sqrt{1 - x^2}\frac{d^2y}{dx^2} - \frac{x}{\sqrt{1 - x^2}}\frac{dy}{dx} = 0$$

Multiplying by $\sqrt{1 - x^2}$ (since $-1 < x < 1$) gives:

$$(1 - x^2)\frac{d^2y}{dx^2} - x\frac{dy}{dx} = 0$$

</details>

3. If $h(x) = f(x^2)$ where $f$ is twice differentiable, express $h''(x)$ in terms of $f'$ and $f''$.

<details>
<summary>Show Answer & Explanation</summary>

By the Chain Rule:

$$h'(x) = f'(x^2) \cdot 2x = 2x f'(x^2)$$

Differentiating again using the Product Rule and Chain Rule:

$$h''(x) = 2 f'(x^2) + 2x \left[f''(x^2) \cdot 2x\right] = 2 f'(x^2) + 4x^2 f''(x^2)$$

</details>

