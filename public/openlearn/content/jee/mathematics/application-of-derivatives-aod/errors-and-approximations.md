# Errors and Approximations Using Differentials

## Introduction

In physics, engineering, and everyday numerical calculations, we often need to know two things: how much a small error in a measurement affects a calculated result, and how to estimate messy values like $26^{1/3}$ or $\sqrt{25.2}$ without a calculator. Differentials give us a fast, accurate way to answer both questions by replacing a curved function with its straight tangent line near a convenient known point.

Think of zooming in very closely on a smooth curve: the closer you zoom in, the straighter the curve looks, until it is almost indistinguishable from its tangent line. Before diving in, you should be comfortable with basic differentiation rules (especially the power rule) and the idea that $f'(x)$ gives the slope of the tangent to $y = f(x)$ at $x$.

---

## Error ($\delta y$) and Differential ($dy$)

Suppose $y = f(x)$ is a differentiable function. If there is a small change or error $\delta x$ (also written $\Delta x$) in the input $x$, then the **actual corresponding error** (or exact change) in $y$ is:

$$
\delta y = f(x + \delta x) - f(x)
$$

From the first-principles definition of the derivative, we know that as the step size shrinks to zero:

$$
\lim_{\delta x \to 0} \frac{f(x + \delta x) - f(x)}{\delta x} = \frac{dy}{dx} = f'(x)
$$

This tells us that for very small values of $\delta x$, the difference quotient $\frac{\delta y}{\delta x}$ is close to $f'(x)$. We therefore define the **differential** of $y$ at the point $x$, corresponding to the increment $\delta x$, as:

$$
dy = f'(x) \, \delta x
$$

In many practical situations, evaluating the exact change $\delta y$ directly is difficult or tedious, whereas evaluating the differential $dy$ is simple because it only requires differentiating $f(x)$ at a convenient point $x$ and multiplying by $\delta x$. Thus, for small $\delta x$:

$$
\delta y \approx dy \implies f(x + \delta x) - f(x) \approx f'(x) \, \delta x
$$

Rearranging gives the **linear approximation formula**:

$$
f(x + \delta x) \approx f(x) + f'(x) \, \delta x
$$

```mermaid
flowchart TD
    A["Identify the target expression f(x + delta_x)"] --> B["Choose a convenient nearby x where f(x) and f'(x) are exact"]
    B --> C["Compute the increment delta_x = target - x (keep the sign!)"]
    C --> D["Find f'(x) and evaluate dy = f'(x) * delta_x"]
    D --> E["Approximate f(x + delta_x) ≈ f(x) + dy"]
```

### Example 1: Comparing Exact Error ($\delta y$) and Differential ($dy$)

For the function $y = x^2$, find the exact error $\delta y$ and the differential $dy$ when $x = 3$ and $\delta x = 0.1$.

**Idea / Strategy:** Compute $\delta y$ directly from $f(x + \delta x) - f(x)$, and compute $dy$ from $f'(x) \, \delta x$, then compare the two values.

1. **Identify the function and values:** Here $f(x) = x^2$, $x = 3$, and $\delta x = 0.1$.
2. **Compute the exact error $\delta y$:**

$$
\delta y = f(3 + 0.1) - f(3) = (3.1)^2 - 3^2 = 9.61 - 9 = 0.61
$$

3. **Compute the derivative $f'(x)$ and differential $dy$:**

$$
f'(x) = 2x \implies f'(3) = 2(3) = 6
$$

$$
dy = f'(3) \, \delta x = 6 \times 0.1 = 0.6
$$

4. **Check domain and accuracy:** $f(x) = x^2$ is differentiable everywhere on $\mathbb{R}$. The difference between the exact change and the differential is $|\delta y - dy| = |0.61 - 0.6| = 0.01$, showing how closely $dy$ approximates $\delta y$ for small $\delta x$.

### Example 2: Approximating $26^{1/3}$ Using Differentials

Find the approximate value of $26^{1/3}$.

**Idea / Strategy:** Choose $f(x) = x^{1/3}$ and pick the nearest perfect cube $x = 27$ so that $f(x)$ and $f'(x)$ are easy to evaluate, with $\Delta x = -1$.

1. **Set up the function and base point:** Let $y = f(x) = x^{1/3}$. Take $x = 27$ and $\Delta x = -1$, so $x + \Delta x = 26$.
2. **Write the exact change $\Delta y$:**

$$
\Delta y = (x + \Delta x)^{1/3} - x^{1/3} = 26^{1/3} - 27^{1/3} = 26^{1/3} - 3
$$

3. **Differentiate $y = x^{1/3}$:**

$$
\frac{dy}{dx} = \frac{1}{3} x^{-2/3} = \frac{1}{3 x^{2/3}}
$$

4. **Evaluate $dy$ at $x = 27$ with $\Delta x = -1$:** Note that $x = 27 \neq 0$, so $f'(27)$ is well-defined.

$$
dy = \left(\frac{dy}{dx}\right)_{x=27} \Delta x = \frac{1}{3 \times (27)^{2/3}} \times (-1) = \frac{1}{3 \times 9} \times (-1) = -\frac{1}{27} \approx -0.037
$$

5. **Approximate $26^{1/3}$ using $\Delta y \approx dy$:**

$$
26^{1/3} - 3 \approx -0.037 \implies 26^{1/3} \approx 3 - 0.037 = 2.963
$$

### Example 3: Approximating $\sqrt{25.2}$ Using Differentials

Find the approximate value of $\sqrt{25.2}$.

**Idea / Strategy:** Choose $f(x) = \sqrt{x}$ and split $25.2 = 25 + 0.2$ so that $x = 25$ is a perfect square and $\Delta x = 0.2$ is small.

1. **Set up the function and base point:** Let $f(x) = \sqrt{x}$, with $x = 25$ and $\Delta x = 0.2$.
2. **Differentiate $f(x)$:** For $x > 0$,

$$
f'(x) = \frac{1}{2\sqrt{x}}
$$

3. **Apply the differential approximation $f(x + \Delta x) - f(x) \approx f'(x) \, \Delta x$:**

$$
f(25.2) - f(25) \approx \frac{\Delta x}{2\sqrt{x}} = \frac{0.2}{2\sqrt{25}}
$$

4. **Simplify and solve for $f(25.2)$:**

$$
f(25.2) - \sqrt{25} \approx \frac{0.2}{10} = 0.02 \implies f(25.2) \approx 5 + 0.02 = 5.02
$$

### Example 4: Approximating $(80.5)^{1/4}$ Using Differentials (JEE Level)

Find the approximate value of $(80.5)^{1/4}$.

**Idea / Strategy:** Use $f(x) = x^{1/4}$ with the nearest fourth power $x = 81 = 3^4$ and negative increment $\Delta x = -0.5$.

1. **Set up the function and base point:** Let $f(x) = x^{1/4}$, $x = 81$, and $\Delta x = -0.5$ so that $x + \Delta x = 80.5$.
2. **Evaluate $f(81)$ and $f'(x)$:**

$$
f(81) = 81^{1/4} = 3
$$

For $x > 0$,

$$
f'(x) = \frac{1}{4} x^{-3/4} = \frac{1}{4 x^{3/4}}
$$

3. **Evaluate $f'(81)$ and the differential $dy$:**

$$
f'(81) = \frac{1}{4 \times (81)^{3/4}} = \frac{1}{4 \times 3^3} = \frac{1}{108}
$$

$$
dy = f'(81) \, \Delta x = \frac{1}{108} \times (-0.5) = -\frac{1}{216} \approx -0.00463
$$

4. **Combine to get the approximation:**

$$
(80.5)^{1/4} \approx 3 - 0.00463 = 2.99537
$$

---

## Geometric Interpretation on the Curve-Tangent Diagram

To see why $dy$ approximates $\delta y$, consider two nearby points on the curve $y = f(x)$:

![Graph showing a curve and its tangent line approximating the function value near a point of tangency](assets/tangent-line-approximation-svg.webp)
*Figure: Geometric view of tangent line approximation: near the point of tangency, the tangent line closely tracks the curve.*

- $P(x, f(x))$ is the starting point on the curve.
- $Q(x + \delta x, f(x + \delta x))$ is the nearby point on the curve after shifting $x$ by $\delta x$.

Draw the tangent line to the curve at $P$. Let the vertical line through $Q$ intersect the tangent line at $R$ and the horizontal line through $P$ at $S$. This forms a right-angled triangle $\triangle PSR$ with $\angle PSR = 90^\circ$.

| Segment on Diagram | Mathematical Expression | Geometric Meaning |
|---|---|---|
| $PS$ | $\delta x$ | Horizontal change in $x$ |
| $QS$ | $\delta y = f(x + \delta x) - f(x)$ | Actual vertical change along the curve |
| $RS$ | $dy = f'(x) \, \delta x$ | Vertical change along the tangent line |

Why does $RS = dy$? Because the slope of the tangent line $PR$ at $P$ is $f'(x)$, and in right triangle $\triangle PSR$:

$$
\text{Slope of } PR = \frac{RS}{PS} \implies f'(x) = \frac{RS}{\delta x} \implies RS = f'(x) \, \delta x = dy
$$

As $\delta x \to 0$, the point $Q$ slides closer to $P$, the curve hugs the tangent line tightly, and the gap $QR = |\delta y - dy|$ shrinks much faster than $\delta x$.

### Example 5: Measuring $PS$, $QS$, and $RS$ on a Curve-Tangent Diagram

On the curve $y = f(x) = x^2$, let $P$ be at $x = 1$ and $Q$ be at $x + \delta x = 1.2$. Find the lengths $PS$, $RS$, $QS$, and the approximation gap $QR$.

**Idea / Strategy:** Use the geometric identifications $PS = \delta x$, $RS = dy$, and $QS = \delta y$, then subtract $RS$ from $QS$ to find $QR$.

1. **Find $PS$:**

$$
PS = \delta x = 1.2 - 1 = 0.2
$$

2. **Find $RS$ (the differential $dy$):** First compute $f'(x) = 2x$, so $f'(1) = 2$.

$$
RS = dy = f'(1) \, \delta x = 2 \times 0.2 = 0.4
$$

3. **Find $QS$ (the exact change $\delta y$):**

$$
QS = \delta y = f(1.2) - f(1) = (1.2)^2 - 1^2 = 1.44 - 1 = 0.44
$$

4. **Find the vertical gap $QR$ between the curve and the tangent:**

$$
QR = |QS - RS| = |0.44 - 0.4| = 0.04
$$

Notice that $y = x^2$ is concave upward, so the curve lies above its tangent line and $QS > RS$ ($\delta y > dy$).

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
|---|---|---|
| Exact error / change in $y$ | $\delta y = f(x + \delta x) - f(x)$ | $x$ and $x + \delta x$ in domain of $f$ |
| Differential of $y$ | $dy = f'(x) \, \delta x$ | $f$ differentiable at $x$ |
| Linear approximation | $f(x + \delta x) \approx f(x) + f'(x) \, \delta x$ | Valid for small $|\delta x|$ |
| Curve-tangent segments | $PS = \delta x$, $QS = \delta y$, $RS = dy$ | $P(x, f(x))$, $Q(x + \delta x, f(x + \delta x))$, $R$ on tangent |

---

## Common Mistakes and JEE Traps

| Common Mistake (Wrong) | Correct Approach (Right) |
|---|---|
| Dropping the minus sign when $\Delta x < 0$, e.g., taking $\Delta x = 1$ instead of $\Delta x = -1$ for $26^{1/3}$ from $x = 27$. | Always compute $\Delta x = (\text{target}) - x$ with its sign, so $\Delta x = 26 - 27 = -1$ and $dy$ is subtracted from $f(27)$. |
| Assuming $dy$ equals $\delta y$ for any $\Delta x$, even large ones like $\Delta x = 5$. | $dy \approx \delta y$ only holds when $|\Delta x|$ is small relative to $x$; choose $x$ as close as possible to the target. |
| Confusing $QS$ and $RS$ on the curve-tangent diagram. | $QS$ reaches the **curve** ($QS = \delta y$), while $RS$ reaches the **tangent line** ($RS = dy$). |
| Differentiating with respect to $\Delta x$ instead of evaluating $f'(x)$ at the chosen base point $x$. | Differentiate $f(x)$ first, plug in the clean base point $x$ (such as $25$ or $27$), and only then multiply by $\Delta x$. |

---

## Quick Check (Try It Yourself)

1. Use differentials to approximate $\sqrt{49.7}$ by taking $x = 49$ and $\Delta x = 0.7$.

<details>
<summary>Show Answer & Explanation</summary>

Let $f(x) = \sqrt{x}$, with $x = 49$ and $\Delta x = 0.7$. Then $f(49) = 7$ and $f'(x) = \frac{1}{2\sqrt{x}}$, so:

$$
f'(49) = \frac{1}{2\sqrt{49}} = \frac{1}{14}
$$

Using $dy = f'(49) \, \Delta x$:

$$
dy = \frac{0.7}{14} = 0.05
$$

Therefore:

$$
\sqrt{49.7} \approx 7 + 0.05 = 7.05
$$

</details>

2. For $y = x^3$, find the differential $dy$ and the exact error $\delta y$ at $x = 2$ when $\delta x = 0.01$.

<details>
<summary>Show Answer & Explanation</summary>

Here $f(x) = x^3$, so $f'(x) = 3x^2$. At $x = 2$, $f'(2) = 3(2)^2 = 12$.

The differential is:

$$
dy = f'(2) \, \delta x = 12 \times 0.01 = 0.12
$$

The exact error is:

$$
\delta y = (2.01)^3 - 2^3 = 8.120601 - 8 = 0.120601
$$

Thus $dy = 0.12$ and $\delta y = 0.120601$, differing by only $0.000601$.

</details>

3. On a curve-tangent diagram for $y = f(x)$, $P$ is at $x = 4$ and $Q$ is at $x = 4.1$. If $f(4) = 2$, $f'(4) = 0.25$, and $f(4.1) = 2.0248$, find the lengths $PS$, $RS$, and $QS$.

<details>
<summary>Show Answer & Explanation</summary>

Using the geometric definitions on the curve-tangent diagram:

- Horizontal step: $PS = \delta x = 4.1 - 4 = 0.1$
- Tangent vertical change: $RS = dy = f'(4) \, \delta x = 0.25 \times 0.1 = 0.025$
- Curve vertical change: $QS = \delta y = f(4.1) - f(4) = 2.0248 - 2 = 0.0248$

</details>

