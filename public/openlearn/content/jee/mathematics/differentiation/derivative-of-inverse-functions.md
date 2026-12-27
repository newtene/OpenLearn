# Derivative of Inverse Functions

## Introduction

In calculus, many functions are easy to differentiate directly, even when finding an explicit formula for their inverse is difficult or impossible. For example, $f(x) = x + e^x$ or $f(x) = x^3 + x^5$ cannot be inverted using elementary algebra to write $x$ explicitly in terms of $y$. Yet in JEE problems, you are frequently asked to find the slope or derivative of the inverse function $g(x) = f^{-1}(x)$ at a specific point.

![Graph of a function y = f(x) and its inverse reflected across the line y = x](content/jee/mathematics/functions/assets/inverse-reflection.webp)
*Figure: Geometric relationship between a function and its inverse: reflecting the curve across the line y = x swaps the coordinates (x, y) and (y, x).*

Think of a function $f$ and its inverse $g = f^{-1}$ as two sides of the same mirror:
- If $f$ maps $x \mapsto y$, then $g$ maps $y \mapsto x$.
- Geometrically, swapping $x$ and $y$ reflects the graph across the line $y = x$, which turns a slope of $\frac{\text{rise}}{\text{run}} = \frac{dy}{dx}$ into the reciprocal slope $\frac{\text{run}}{\text{rise}} = \frac{dx}{dy}$.

**Prerequisites:** Before starting this lesson, you should be comfortable with:
- One-to-one (injective) functions and inverse functions $g(x) = f^{-1}(x)$
- The **Chain Rule** for differentiating composite functions: $\frac{d}{dx}[f(g(x))] = f'(g(x)) \cdot g'(x)$
- Derivatives of standard algebraic, exponential, and trigonometric functions

---

## Evaluating an Inverse Function Without Finding Its Formula

Before differentiating an inverse function at a point $y_0$, you almost always need to find the corresponding input $x_0$ such that $f(x_0) = y_0$. Instead of trying to solve for $f^{-1}(x)$ in general, use the defining property of an inverse function:

$$
g(y_0) = f^{-1}(y_0) = k \iff f(k) = y_0
$$

Once you set $f(k) = y_0$, you can solve for $k$ by inspection, factoring, or monotonicity (checking that $f'(x) > 0$ or $f'(x) < 0$ everywhere so the solution $k$ is unique).

### Example 1: Finding $g(4)$ for a Cubic Polynomial

Let $g(x) = f^{-1}(x)$ where $f(x) = x^3 + 3x$. Find $f^{-1}(4)$ (or $g(4)$).

**Idea / Strategy:** Do not attempt to invert the cubic equation in general. Set $g(4) = k$, rewrite it as $f(k) = 4$, and solve for $k$.

**Step 1: Translate the inverse expression into the original function.**
Let:

$$
g(4) = f^{-1}(4) = k
$$

Applying $f$ to both sides gives:

$$
f(k) = 4
$$

**Step 2: Substitute $f(k) = k^3 + 3k$ and solve.**

$$
k^3 + 3k = 4 \implies k^3 + 3k - 4 = 0
$$

By inspection, $k = 1$ satisfies $1^3 + 3(1) - 4 = 0$. Factoring out $(k - 1)$:

$$
(k - 1)(k^2 + k + 4) = 0
$$

**Step 3: Check uniqueness.**
For the quadratic factor $k^2 + k + 4$, the discriminant is $\Delta = 1^2 - 4(1)(4) = -15 < 0$, so $k^2 + k + 4 > 0$ for all real $k$. (Equivalently, $f'(x) = 3x^2 + 3 > 0$ for all $x \in \mathbb{R}$, so $f$ is strictly increasing and invertible.)

Hence, $k = 1$ is the unique real solution, giving:

$$
g(4) = 1
$$

### Example 2: Finding $f^{-1}(1)$ for a Mixed Algebraic-Exponential Function

Let $g(x) = f^{-1}(x)$ where $f(x) = x + e^x$. Find $f^{-1}(1)$.

**Idea / Strategy:** Since $x + e^x = y$ cannot be solved algebraically for $x$, set $f^{-1}(1) = k$ and solve $f(k) = 1$ by inspection and monotonicity.

**Step 1: Set up the inverse equation.**
Let:

$$
g(1) = f^{-1}(1) = k \implies f(k) = 1
$$

**Step 2: Substitute $f(k) = k + e^k$.**

$$
k + e^k = 1
$$

Testing $k = 0$:

$$
0 + e^0 = 0 + 1 = 1
$$

**Step 3: Verify uniqueness.**
Since $f'(x) = 1 + e^x > 0$ for all $x \in \mathbb{R}$, $f$ is strictly increasing on $\mathbb{R}$, so $k = 0$ is the only solution.

Therefore:

$$
g(1) = 0 \quad \text{and} \quad f^{-1}(1) = 0
$$

---

## Derivative of an Inverse Function: Theorem, Proof, and Reciprocal Slope

Suppose $f$ and $g$ are inverse functions defined by $y = f(x)$ and $x = g(y)$, as shown in the mapping diagram below:

![Graph of an inverse function and its tangent line showing the reciprocal slope relationship](assets/derivative-of-inverse-tangent-svg.webp)
*Figure: Visualizing the derivative of an inverse function: reflecting the tangent line across y = x produces a tangent whose slope is the reciprocal 1 / f'(x).*

```mermaid
flowchart LR
    X(("x")) -->|"f: y = f(x)"| Y(("y"))
    Y -->|"g = f⁻¹: x = g(y)"| X
```

**Theorem:** If the inverse functions $f$ and $g$ are defined by $y = f(x)$ and $x = g(y)$, and if $f'(x)$ exists and $f'(x) \neq 0$, then:

$$
g'(y) = \frac{1}{f'(x)}
$$

In Leibniz notation, if $\frac{dy}{dx}$ exists and $\frac{dy}{dx} \neq 0$, then:

$$
\frac{dx}{dy} = \frac{1}{\frac{dy}{dx}} \qquad \text{or equivalently} \qquad \frac{dy}{dx} \cdot \frac{dx}{dy} = 1
$$

### Step-by-Step Proof Using the Chain Rule

Start from the inverse identity $g(x) = f^{-1}(x)$, which means:

$$
f(g(x)) = x
$$

Differentiate both sides with respect to $x$ using the Chain Rule:

$$
f'(g(x)) \cdot g'(x) = 1
$$

Provided $f'(g(x)) \neq 0$, divide both sides by $f'(g(x))$ (or $g'(x)$):

$$
g'(x) = \frac{1}{f'(g(x))} \qquad \text{and} \qquad f'(g(x)) = \frac{1}{g'(x)}
$$

Replacing $x$ with $f(x)$ in the identity $g(f(x)) = x$ and differentiating gives the most useful working form for JEE problems:

$$
g'(f(x)) \cdot f'(x) = 1 \implies g'(f(x)) = \frac{1}{f'(x)}
$$

### Example 3: Derivative of the Inverse of a Polynomial

If $y = f(x) = x^3 + x^5$ and $g$ is the inverse of $f$, find $g'(2)$.

**Idea / Strategy:** Use $g'(y) = \frac{dx}{dy} = \frac{1}{\frac{dy}{dx}}$, find the unique $x$ corresponding to $y = 2$, and evaluate $\frac{1}{f'(x)}$ at that $x$.

**Method 1 (Using Leibniz Notation $\frac{dx}{dy} = \frac{1}{dy/dx}$):**

**Step 1: Differentiate $y = f(x)$ with respect to $x$.**

$$
\frac{dy}{dx} = 3x^2 + 5x^4
$$

Thus, for $f'(x) \neq 0$:

$$
g'(y) = \frac{dx}{dy} = \frac{1}{3x^2 + 5x^4}
$$

**Step 2: Find $x$ when $y = 2$.**

$$
2 = x^3 + x^5
$$

By inspection, $x = 1$ gives $1^3 + 1^5 = 2$. Since $f'(x) = 3x^2 + 5x^4 \ge 0$ (and strictly positive for $x \neq 0$), $f$ is strictly increasing on $\mathbb{R}$, so $x = 1$ is unique.

**Step 3: Evaluate $g'(2)$.**

$$
g'(2) = \left.\frac{dx}{dy}\right|_{\substack{x = 1 \\ y = 2}} = \frac{1}{3(1)^2 + 5(1)^4} = \frac{1}{3 + 5} = \frac{1}{8}
$$

**Method 2 (Using Composite Differentiation $(g \circ f)(x) = x$):**

Differentiating $g(f(x)) = x$ with respect to $x$ gives:

$$
g'(f(x)) \cdot f'(x) = 1
$$

When $f(x) = 2$, we have $x = 1$. Substituting $x = 1$:

$$
g'(2) \cdot f'(1) = 1
$$

Since $f'(1) = 3(1)^2 + 5(1)^4 = 8$:

$$
g'(2) = \frac{1}{8}
$$

### Example 4: Inverse Derivative of a Composite Exponential Function (JEE Main Style)

Let $f(x) = \exp(x^3 + x^2 + x)$ for any real number $x$ and let $g$ be the inverse function for $f$. The value of $g'(e^3)$ is:
- (A) $\frac{1}{6e^3}$
- (B) $\frac{1}{6}$
- (C) $\frac{1}{34e^{39}}$
- (D) $6$

**Idea / Strategy:** Differentiate $y = e^{x^3 + x^2 + x}$ using the Chain Rule, set $y = e^3$ to find the corresponding $x$, and then compute $g'(e^3) = \frac{1}{f'(x)}$.

**Step 1: Compute $\frac{dy}{dx}$ and express $g'(y)$.**

$$
y = e^{x^3 + x^2 + x}
$$

$$
\frac{dy}{dx} = e^{x^3 + x^2 + x} (3x^2 + 2x + 1)
$$

Note that $3x^2 + 2x + 1 = 3\left(x + \frac{1}{3}\right)^2 + \frac{2}{3} > 0$ for all $x \in \mathbb{R}$, and $e^{x^3 + x^2 + x} > 0$, so $\frac{dy}{dx} > 0$ everywhere. Hence $f$ is strictly increasing and invertible on $\mathbb{R}$, and:

$$
g'(y) = \frac{dx}{dy} = \frac{1}{e^{x^3 + x^2 + x}(3x^2 + 2x + 1)}
$$

**Step 2: Find $x$ when $y = e^3$.**

$$
e^{x^3 + x^2 + x} = e^3 \implies x^3 + x^2 + x = 3 \implies x^3 + x^2 + x - 3 = 0
$$

Testing $x = 1$: $1 + 1 + 1 - 3 = 0$. Factoring out $(x - 1)$:

$$
(x - 1)(x^2 + 2x + 3) = 0
$$

Since $x^2 + 2x + 3 = (x + 1)^2 + 2 > 0$ for all real $x$, the unique real solution is $x = 1$.

**Step 3: Evaluate $g'(e^3)$.**

$$
g'(e^3) = \frac{1}{e^{1^3 + 1^2 + 1}(3(1)^2 + 2(1) + 1)} = \frac{1}{6e^3}
$$

**Correct Answer:** **(A)**

### Example 5: Inverse Derivative of $x \sin x$ on a Restricted Domain (JEE Advanced Style)

Let $f(x) = x \sin x$ for all $x \in (0, \pi)$, and let $g$ be the inverse of $f$ in $\left(0, \frac{\pi}{2}\right)$. Then $(\sqrt{3}\pi + 6)g'\left(\frac{\pi}{12}\right)$ is equal to:
- (A) $6$
- (B) $12$
- (C) $4$
- (D) $3$

**Idea / Strategy:** Find the angle $x \in \left(0, \frac{\pi}{2}\right)$ where $x \sin x = \frac{\pi}{12}$, compute $f'(x)$ using the Product Rule, and apply $g'(f(x)) = \frac{1}{f'(x)}$.

**Step 1: Verify $f$ is invertible on $\left(0, \frac{\pi}{2}\right)$ and find $x$ for $f(x) = \frac{\pi}{12}$.**
Using the Product Rule:

$$
f'(x) = x \cos x + \sin x
$$

For $x \in \left(0, \frac{\pi}{2}\right)$, both $\sin x > 0$ and $\cos x > 0$, so $f'(x) > 0$. Thus $f$ is strictly increasing on $\left(0, \frac{\pi}{2}\right)$ and has a well-defined inverse $g$.

We need $x \sin x = \frac{\pi}{12}$. Testing the standard angle $x = \frac{\pi}{6} \in \left(0, \frac{\pi}{2}\right)$:

$$
f\left(\frac{\pi}{6}\right) = \frac{\pi}{6} \sin\left(\frac{\pi}{6}\right) = \frac{\pi}{6} \cdot \frac{1}{2} = \frac{\pi}{12}
$$

Therefore, when $y = \frac{\pi}{12}$, the unique corresponding input is $x = \frac{\pi}{6}$.

**Step 2: Apply the inverse derivative formula.**

$$
g'(f(x)) = \frac{1}{f'(x)} \implies g'\left(\frac{\pi}{12}\right) = \frac{1}{f'\left(\frac{\pi}{6}\right)}
$$

**Step 3: Compute $f'\left(\frac{\pi}{6}\right)$.**

$$
f'\left(\frac{\pi}{6}\right) = \frac{\pi}{6} \cos\left(\frac{\pi}{6}\right) + \sin\left(\frac{\pi}{6}\right) = \frac{\pi}{6} \cdot \frac{\sqrt{3}}{2} + \frac{1}{2} = \frac{\sqrt{3}\pi + 6}{12}
$$

**Step 4: Find $(\sqrt{3}\pi + 6)g'\left(\frac{\pi}{12}\right)$.**

$$
g'\left(\frac{\pi}{12}\right) = \frac{12}{\sqrt{3}\pi + 6}
$$

Multiplying both sides by $(\sqrt{3}\pi + 6)$:

$$
(\sqrt{3}\pi + 6)g'\left(\frac{\pi}{12}\right) = 12
$$

**Correct Answer:** **(B)**

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Inverse value relation | $g(y_0) = f^{-1}(y_0) = k \iff f(k) = y_0$ | $f$ is one-to-one on its domain |
| Derivative of inverse (functional form) | $g'(f(x)) = \frac{1}{f'(x)}$ | $f'(x)$ exists and $f'(x) \neq 0$ |
| Derivative of inverse at $y = f(x)$ | $g'(y) = \frac{1}{f'(x)} = \frac{1}{f'(g(y))}$ | $f'(g(y)) \neq 0$ |
| Leibniz reciprocal form | $\frac{dx}{dy} = \frac{1}{\frac{dy}{dx}}$ | $\frac{dy}{dx}$ exists and $\frac{dy}{dx} \neq 0$ |
| Product of slopes | $\frac{dy}{dx} \cdot \frac{dx}{dy} = 1$ | Both derivatives exist and are nonzero |

---

## Common Mistakes and JEE Traps

| Trap / Wrong Approach | Why It Fails | Correct Approach |
| :--- | :--- | :--- |
| Evaluating $\frac{1}{f'(y_0)}$ instead of $\frac{1}{f'(x_0)}$ | The argument of $g'$ is $y_0 = f(x_0)$, NOT $x_0$. Plugging $y_0$ into $f'$ evaluates the slope at the wrong point. | Always solve $f(x_0) = y_0$ first, then compute $g'(y_0) = \frac{1}{f'(x_0)}$. |
| Ignoring $f'(x_0) = 0$ | If $f'(x_0) = 0$, the tangent to $y = f(x)$ is horizontal, so the tangent to $x = g(y)$ is vertical and $g'(y_0)$ does not exist. | Check that $f'(x_0) \neq 0$ before taking the reciprocal. |
| Assuming a function is invertible on its full domain | A function like $f(x) = x \sin x$ on $(0, \pi)$ is not one-to-one on the whole interval, so $f^{-1}$ only exists on a monotonic sub-interval like $\left(0, \frac{\pi}{2}\right)$. | Restrict $x$ to the specified invertible interval when solving $f(x_0) = y_0$. |

---

## Quick Check (Try It Yourself)

### Question 1
Let $f(x) = x^5 + 2x$ and $g(x) = f^{-1}(x)$. Find $g(3)$.

<details>
<summary>Show Answer & Explanation</summary>

Set $g(3) = k$, which means $f(k) = 3$:

$$
k^5 + 2k = 3
$$

By inspection, $k = 1$ satisfies $1^5 + 2(1) = 3$. Since $f'(x) = 5x^4 + 2 > 0$ for all $x \in \mathbb{R}$, $f$ is strictly increasing and $k = 1$ is unique. Thus, $g(3) = 1$.

</details>

### Question 2
Let $f(x) = x^3 + 2x + 1$ and $g = f^{-1}$. Find $g'(4)$.

<details>
<summary>Show Answer & Explanation</summary>

First find $x$ such that $f(x) = 4$:

$$
x^3 + 2x + 1 = 4 \implies x^3 + 2x - 3 = 0 \implies (x - 1)(x^2 + x + 3) = 0
$$

Since $x^2 + x + 3 > 0$ for all real $x$, the unique solution is $x = 1$.

Next, $f'(x) = 3x^2 + 2$, so $f'(1) = 3(1)^2 + 2 = 5$.

Using $g'(f(x)) = \frac{1}{f'(x)}$:

$$
g'(4) = \frac{1}{f'(1)} = \frac{1}{5}
$$

</details>

### Question 3
Let $f(x) = x + \sin x$ for $x \in \mathbb{R}$ and $g = f^{-1}$. Find $g'\left(\frac{\pi}{2} + 1\right)$.

<details>
<summary>Show Answer & Explanation</summary>

First find $x$ such that $f(x) = \frac{\pi}{2} + 1$:

$$
x + \sin x = \frac{\pi}{2} + 1
$$

Testing $x = \frac{\pi}{2}$ gives $\frac{\pi}{2} + \sin\left(\frac{\pi}{2}\right) = \frac{\pi}{2} + 1$. Since $f'(x) = 1 + \cos x \ge 0$ (and equals $0$ only at isolated points), $f$ is strictly increasing on $\mathbb{R}$, so $x = \frac{\pi}{2}$ is unique.

Evaluating the derivative at $x = \frac{\pi}{2}$:

$$
f'\left(\frac{\pi}{2}\right) = 1 + \cos\left(\frac{\pi}{2}\right) = 1 + 0 = 1 \neq 0
$$

Therefore:

$$
g'\left(\frac{\pi}{2} + 1\right) = \frac{1}{f'\left(\frac{\pi}{2}\right)} = 1
$$

</details>

